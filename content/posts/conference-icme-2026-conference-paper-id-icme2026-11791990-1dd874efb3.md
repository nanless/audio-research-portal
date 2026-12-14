---
title: "AudioMoG: Guiding Audio Generation with Mixture-of-Guidance"
date: 2026-12-14
draft: false
description: "以并行与分层两类混合引导复用条件引导与自引导的互补方向，在同等函数求值次数下系统性优于单一引导，代价是每步需多次模型前向与手工调节三个引导强度。"
tags: ["扩散模型", "音乐生成", "文本到音频生成", "视频到声音生成"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混合引导如何同时改善音频生成的保真与对齐"
paper_digest_original_title: "AudioMoG: Guiding Audio Generation with Mixture-of-Guidance"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791990"
paper_digest_workbench_source_sha256: "d7d7cd410ecfa0b26ae8212df9f94b13ea3e67b156aa62315fafb437fd951896"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791990"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2509.23727v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "文本到音频生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以并行与分层两类混合引导复用条件引导与自引导的互补方向，在同等函数求值次数下系统性优于单一引导，代价是每步需多次模型前向与手工调节三个引导强度。"
paper_digest_reader_sections: [{"heading":"文本与视频条件音频生成的质量与多样性矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"混合引导总体框架：并行叠加与分层精炼","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"弱坏模型构造与二维玩具中的机制直觉","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据构成、参数边界与推理代价对齐","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同等开销下的跨任务生成质量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、部署缺口与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University, Beijing, China","Shengshu AI, Beijing, China","University of Science and Technology of China, Hefei, China"],"name":"Junyou Wang"},{"affiliations":["Tsinghua University, Beijing, China","Shengshu AI, Beijing, China"],"name":"Zehua Chen"},{"affiliations":["Tsinghua University, Beijing, China","Shengshu AI, Beijing, China"],"name":"Binjie Yuan"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Kaiwen Zheng"},{"affiliations":["Tsinghua University, Beijing, China","Shengshu AI, Beijing, China","University of Science and Technology of China, Hefei, China"],"name":"Chang Li"},{"affiliations":["Tsinghua University, Beijing, China","Shengshu AI, Beijing, China"],"name":"Yuxuan Jiang"},{"affiliations":["Tsinghua University, Beijing, China","Shengshu AI, Beijing, China"],"name":"Jun Zhu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"3be6544786a861606271c549295e03818d431f16977b5734c038e715eacea1a6","url":"/audio-research-portal/client/papers/2026-12-14/conference-1dd874efb383519efd1f2ac4/citation.bib"},"citation.json":{"sha256":"c69afe0d88ecc3f511b461bb6c5eeb3912fc54b21379eae15c95cbd5a3ec0cb8","url":"/audio-research-portal/client/papers/2026-12-14/conference-1dd874efb383519efd1f2ac4/citation.json"},"citation.ris":{"sha256":"c64b90535ac7e50f1b848d2146a0edb635e10e5a984b8d6e7868366c926cd917","url":"/audio-research-portal/client/papers/2026-12-14/conference-1dd874efb383519efd1f2ac4/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f82561ea4655dc0a314e54e5725475daf4c90e54438ad1592f57e9a2fa555835","url":"/audio-research-portal/client/papers/2026-12-14/conference-1dd874efb383519efd1f2ac4/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791990"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791990"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791990"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791990"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2509.23727v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5347312efeec5bb6a08ad29862732a353f9efd5b2e299317c5150abb554c7615"
paper_digest_api_reader_plan_sha256: "4d8293a22844b5eb403e7378295d6193c41e1639e968617c6430ce8506f794d5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e4fa820ecd4e0b3853c4338441d9e41c13126c8959bdeef02f3b4f8e9f9290ef"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9a152d60b447ab4b041426960910b37bc663961822a016180d9dd202cea94fba"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ac71e8aa829c2660178439f2723b043cf526b5e6801ae1fb38a6ee7cb675353b"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d9f2aa2e6df736cdb67ad30646882fc49635f0f2b3e387fcc5923b6d40fe5497"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.text-to-audio","label":"文本到音频生成"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "8ae998385b5bd15728774c99a25150d21405297f7c641f6ca1f516d13576e28a"
paper_digest_publication_view_derivation_sha256: "c0a26e3a58b1a23ca5bd8e9b0b569f05fb0036b797f1003e5d73e2b6c11ad5fb"
paper_digest_publication_view_article_sha256: "c7a812d4c48f4323b9da4d39d7e3fffda40545288ba8149201e9624eaf080717"
---

# 📄 混合引导如何同时改善音频生成的保真与对齐

> 英文题目：*AudioMoG: Guiding Audio Generation with Mixture-of-Guidance*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791990`
> DOI：`10.1109/icme66108.2026.11791990`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791990) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2509.23727v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Junyou Wang：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China；University of Science and Technology of China, Hefei, China
- Zehua Chen：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China
- Binjie Yuan：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China
- Kaiwen Zheng：Tsinghua University, Beijing, China
- Chang Li：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China；University of Science and Technology of China, Hefei, China
- Yuxuan Jiang：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China
- Jun Zhu：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 文本到音频生成以自然语言提示为输入，视频到音频生成以视频特征为输入，两者均在压缩隐空间中以潜在扩散模型建模后再解码为波形。广泛采用的无分类器引导通过放大条件与无条件预测之差来增强条件对齐，但论文指出其将分数校正与条件对齐放大纠缠在一起，难以独立控制质量与多样性。自助引导改用弱模型与强模型之差来隔离与模型能力相关的校正方向，却对弱模型选择敏感，在音频生成中直接应用不及无分类器引导。如何同时保留条件感知与模型感知的增益并协调其相互作用，成为免重训采样改进的关键瓶颈。

**核心思路与方法架构：** 混合引导的核心直觉是将多种引导信号与其交互项联合加权以累积各自优势，仅在采样时替换噪声预测器而不改变扩散主干与训练目标。文本分支用 FLAN-T5 编码提示，视频分支用 CLIP 特征微调同一模型，变分自编码器基于 Oobleck 框架在 16 kHz 下训练，扩散骨干为 Diffusion Transformer。并行引导在每步并行加权条件方向与模型差异方向，分层引导则先对好模型与坏模型分别做无分类器引导，再以第三尺度做自助引导，并引入无条件坏版本作为交叉项以平衡两侧校正。好模型训练 1 M 步而坏模型同架构仅训练 0.1 M 步或取早期检查点，推理为离线方式并使用 DPM++ 2M SDE 迭代，分层在 w2 = 1 时退化为并行形式。

**关键实验与核心代价：** 在 VGGSound 测试集上以相同推理预算对比，弗雷歇音频距离（Fréchet Audio Distance， FAD）↓ 由 CFG-only 的 0.73 降低至 MoG-HG 的 0.68，低于最强可比基线；同期时间对齐准确率（Align Accuracy， AA）↑ 由 CFG-only 的 85.8 提升至 MoG-HG 的 86.6，高于基线，语义对齐指标 IBS 也由 32.8 提升至 33.1。上述 V2A 主表对比沿同一表头定位同一指标列，评测设置与聚合方式一致，HG 在质量与时序对齐上同时占优且优于并行变体。代价以函数评估次数对齐，T2A 主结果 NFE 为 400，其中 CFG 对应 200 个采样步而 HG 对应 100 个采样步，PG 取 NFE 为 300，原文未报告墙钟时延或实时因子（Real-Time Factor， RTF）↓。

**适用边界与深读导览：** 结论成立依赖于存在合适的弱模型、三个引导尺度经调参平衡保真度与多样性，以及 DiT 隐扩散与特定采样器的组合，未覆盖流式实时、低资源语言、长音频规划与终端部署，演示页试听仅供对照而不替代定量结论。值得深读的是条件与模型信号纠缠分解如何解释无条件模型变好反而削弱校正的推测、分层用额外交叉项实现累积增益的机制，以及 NFE 预算相同时步数与单步评估次数互换下的性能权衡。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 文本与视频条件音频生成的质量与多样性矛盾

文本到音频与视频到音频任务均先将波形或梅尔频谱压缩为小尺度隐变量，再以文本嵌入或编码后视频特征为条件学习隐变量生成。训练时前向过程从干净隐变量 \(z_{0}\) 加噪得到 \(z_{t}\)，噪声预测器以拟合加入的高斯噪声为目标。采样时则从标准高斯先验 \(p(z_{T})\) 出发，经条件反向转移 \(p_{\theta}(z_{s} \mid z_{t}, c)\) 逐次去噪至 \(z_{0}\) 再解码为波形。前者解决分数估计问题，后者决定最终听感，两者方向不可混淆。

广泛使用的条件引导在训练时以概率 \(p_{uncond} = 0.1\) 将条件 \(c\) 随机替换为空条件 \(\emptyset\)，从而同时学到条件预测器与无条件预测器。推理时以强度 \(w \ge 1\) 放大两者之差，\(w\) 越大样本越贴合文本。原文分数分解表明该方向纠缠两项，一是弱强对比带来的分数修正，用于消除分散的离群点，二是条件对齐放大，会压缩分布并降低多样性。无条件模型越充分，修正信号越弱，质量与多样性难以独立控制。

自引导改用同一条件下的弱版本与强版本之差进行外推，弱模型可取更小尺寸或更少训练的同一网络，条件 \(c\) 也可替换为 \(\emptyset\)。由于弱强均带条件，对比方向主要隔离出分数估计误差修正，不再额外推动条件服从，因而在分形二维玩具实验中能去除离群点而不减少分支。但前提是弱模型退化方向与真实估计误差对齐，否则对比无法提供有效方向。近期文本到音频探索发现自引导对弱模型选择敏感，客观指标不及条件引导。

本工作不含检索模块，无需区分检索召回与融合排序。融合在此仅指多个引导信号在每一步采样中的加权叠加，而非跨库检索。评测口径亦需区分，距离类指标是在嵌入空间比较生成分布与参考分布，属于数据集级统计，并非逐样本打分再平均。类别后验与余弦相似类指标则是先对每条样本计算再在测试集上平均。比较不同函数评估次数时次数增加而占比仍可能下降，同一增量不可重复归因。

### 混合引导总体框架：并行叠加与分层精炼

下图给出从文本到波形的完整流程与 4 种引导的退化关系，上排为可执行的生成链路，下排为 4 种信号组合的几何示意，阅读时可先看文字输入如何进入扩散模型，再看引导回路在何处介入。

[![原论文 Figure 1：Overall framework of our proposed AudioMoG, which illustrates the mechanism of AudioMoG and its…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/c05df5fa1f31/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/c05df5fa1f31/figure-1.png)

*论文图 1：混合引导总体框架：文本经潜在扩散与变分自编码器生成波形，下方对比分层、并行、条件与自引导四种信号组合（原论文 Figure 1）。*

上排以 “Bird is singing while wind blows the window” 为例，虚线框文本箭头指向 LDMs 方块，LDMs 下方画出 Guidance 自循环，表示每个去噪步都要调用多次预测器组合，随后箭头经 VAE 解码为右侧波形。下排从左至右为分层引导、并行引导、条件引导与自引导，橙色横箭头表示条件方向，紫色竖箭头表示弱强修正方向。分层引导以浅紫大框同时包住上下两条横箭头与一条竖箭头，含义是强弱两侧都先做条件对齐，再做一次纵向修正。

并行引导在每一步直接叠加 2 个方向，第一项以 \(w_{1}\) 加权条件预测器与无条件预测器之差，强化与 \(c\) 的服从，第二项以 \(w_{2}\) 加权强条件预测器与弱条件预测器之差，将样本推离离散区域而不继续压缩条件。当 \(w_{2} = 0\) 时该式退化为仅条件引导，当 \(w_{1} = 0\) 时退化为仅自引导。两项同处一步隐含假设两者方向兼容，但过强条件仍可能导致模式坍缩。

分层引导改为两阶段结构，先对强模型与弱模型各自做一次条件引导，得到 \(\epsilon_{CFG}\) 与 \(\epsilon_{badCFG}\)，再以 \(w_{3}\) 放大两者之差。相比并行引导新增交叉项为无条件坏版本 \(\epsilon_{\theta bad}(z_{t},t)\)，使坏模型也被精炼，修正更对称。当 \(w_{2} = 1\) 时分层式精确退化为并行式因此分层表达能力更广。代价是每步需 4 次前向原文通过减半步数使函数求值次数与仅条件引导对齐。

### 弱坏模型构造与二维玩具中的机制直觉

下图用容量受限的小去噪器在分形二维分布上可视化 6 种采样行为，树枝状支撑模拟真实数据流形的低维各向异性与层级细节，黑色散点为模型采样，浅橙为真值分支，可对照离散点与丢失分支判断机制。

[![原论文 Figure 2：Illustration of guidance methods on the fractal-like 2D distribution from \[16\].](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/c05df5fa1f31/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/c05df5fa1f31/figure-2.png)

*论文图 2：分形二维分布上的六组采样对比：真值、无引导、条件引导、自引导、并行引导与分层引导的离散点与模式保持差异（原论文 Figure 2）。*

子图 (a) 为橙色类真值右上树枝浓密而左下灰色为另一类。子图 (b) 无引导在枝外产生大量灰色离散点。子图 (c) 条件引导取 \(w = 3\) 且无条件模型已充分训练仍难以消除离散，大片橙色真值裸露。子图 (d) 自引导取 \(w = 3\) 黑色散点紧贴橙色枝干且分支保留完整。子图 (e) 并行引导取 \(w_{1} = 2\)、\(w_{2} = 2\) 出现类似条件引导的模式丢失。子图 (f) 分层引导取 \(w_{1} = w_{2} = 1.5\)、\(w_{3} = 2\) 离散基本消失且分支覆盖更可控。例外必须单列并行并非在所有条件下全面劣化。

以 1 秒音频为例端到端跟踪张量输入为 16 kHz 单声道 16,000 个采样点，经下采样比 640 的变分自编码器压缩为约 25 帧隐变量每帧通道 64。文本经 FLAN-T5 编码为 768 维条件词元视频则用 CLIP 特征并将条件词元扩至 1024 维，经交叉注意力注入 24 层扩散变换器。反向采样中每步的噪声预测 \(\epsilon_{\theta}(z_{t},t,c)\) 被混合引导替换再按均值方差公式更新至 \(z_{s}\) 最终解码为波形。帧率等未披露项不补数值仅按已披露下采样比推算。

坏版本无需专用设计与好模型同架构但仅训练 0.1 M 次迭代而好模型训练 1 M 次迭代，或直接取早期检查点。视频到音频则由 2 M 次迭代文本到音频模型微调好模型微调 1.3 M 次迭代坏模型微调 0.3 M 次迭代。训练时条件丢弃保持 \(p_{uncond} = 0.1\) 推理时预测器冻结引导强度手工调节且不产生梯度更新。分层结构因同时精炼坏模型对弱模型退化方式的敏感性低于直接自引导。

### 数据构成、参数边界与推理代价对齐

训练数据覆盖音频事件、音效库、视频音频与音乐标签共十个来源小时数从 100 小时级到数千小时级不等，训练时统一切分为 10 秒片段并重采样至 16 kHz，评测固定在 AudioCaps 与 VGGSound 测试集，保证跨任务口径一致。

| Dataset | Hours (h) | Source |
| --- | --- | --- |
| AudioCaps | 109 | [31] |
| AudioSet | 5800 | [28] |
| BBC Sound Effects Library | 300 | link |
| Clotho v2 | 152 | [30] |
| VGGSound | 550 | [40] |
| FreeSound | 6246 | link |
| FSD50k | 108 | [29] |
| FMA | 900 | [49] |
| MSD | 7333 | [50] |
| MTT | 200 | [51] |

上表列出原文用于训练的十个数据集及其小时数包含 AudioCaps 109 小时、AudioSet 5800 小时、Clotho v2 152 小时、VGGSound 550 小时、FreeSound 6246 小时、FSD50k 108 小时以及音乐侧 FMA 900 小时、MSD 7333 小时与 MTT 200 小时另有 BBC 音效库 300 小时，来源标注保留原文编号与链接写法。

#### 模型结构与采样配置

基模型采用扩散变换器 24 层 24 头结构嵌入维度 1536 内部词元维度 64 文本条件词元维度 768 全局时长条件维度 1536 视频条件词元维度 1024 与全局条件 2048。压缩网络采用变分自编码器将波形压缩至隐空间扩散过程在隐空间学习由标准高斯噪声生成音频隐变量。优化器为 AdamW 学习率 \(5\times 10^{-5}\) 每卡批大小 8 好模型训练 1,000,000 轮坏模型同配置训练 100,000 轮条件丢弃率 \(p_{uncond} = 0.1\)。音频推理采用 DPM++ 2M SDE 图像采用二阶 Heun 采样。引导强度在文本到音频取并行 \(w_{1} = 4.6\)、\(w_{2} = 0.2\) 分层 \(w_{1} = 4.0\)、\(w_{2} = 3.3\)、\(w_{3} = 1.2\) 仅条件引导取 \(w = 7\)。

#### 强弱模型分工与退化关系

混合引导无需重训扩散主干训练阶段只得到强弱两个噪声预测器推理阶段冻结两者并按权重组合输出不更新任何权重。坏版本与好版本网络结构相同仅迭代数更少或直接取早期检查点避免专用设计与敏感选择。梯度仅存在于训练时的均方误差 \(\|\epsilon - \epsilon_{\theta}(z_{t},t,c)\|^{2}\) 回传采样时的组合系数不参与反向传播。若将 \(w_{2} = 0\) 并行引导退化为仅条件引导若将分层中 \(w_{2} = 1\) 则退化为并行引导相等时的动作已在原文证明中给出。分层新增无条件坏版本交叉项使好坏两路先各自对齐条件再做弱强对比。分层每步 4 次前向并行每步 3 次前向仅条件引导每步 2 次前向。为保证相同推理速度原文取分层与仅条件引导函数求值次数同为 400 对应 100 步对 200 步并行取 300 因继续增加步数反而轻微下降。图像生成固定 16 步并保持单引导相同速度先用 8192 个样本确定强度再用 50000 个样本估计距离。

### 同等开销下的跨任务生成质量对比

评测协议先讲公平性客观指标方向为 FAD 越低越好、KL 越低越好、IS 越高越好、FD 越低越好、CLAP 越高越好视频额外用 IBS 越高越好与时间对齐准确率 AA 越高越好图像用 FID 越低越好与 FDDINOv2 越低越好。主观评测随机取 AudioCaps 测试集 20 条样本每组含 AudioLDM、AudioLDM 2、仅条件引导、分层引导与真值并随机打乱顺序由 20 名听众按 1 分至 5 分评价整体质量 OVL 与文本相关性 REL。神经代理分数与人工听感需严格区分缺人工或背离时须指出。

基座模型以每卡批量 8 训练 1 M 次迭代优化器为 AdamW 优化器学习率为 \(5 \times 10^{-5}\) 条件丢弃概率为 0.1 坏模型沿用相同配置仅训练 0.1 M 次迭代推理采用 DPM++ 2M SDE 求解器。为保证相同推理速度文本到音频主结果固定函数求值次数为 400 对应仅条件引导 200 步与分层引导 100 步并行引导取 300 且继续增加会轻微下降。上述口径使质量增益来自引导结构而非额外计算。

#### 文本到音频与音乐的 FAD 改进

下表为按原文逐字引文整理的四个任务精简对比列为任务、指标、对照基线与分层策略，数值与引文完全一致对照基线在文本到音频、视频到音频、文本到音乐为仅条件引导在图像为仅自引导，表头箭头保留方向含义。

| 任务 | 指标 | 对照基线（T2A/V2A/T2M 为 CFG-only，图像为 AG-only） | 混合引导分层策略 |
| --- | --- | --- | --- |
| 文本到音频 | FAD ↓ | 1.76 | 1.38 |
| 视频到音频 | FAD ↓ | 0.73 | 0.68 |
| 文本到音乐 | FAD ↓ | 2.36 | 1.92 |
| 图像 | FID ↓ | 1.60 | 1.47 |

表后解释覆盖关键对照分层引导相对仅条件引导将文本到音频的 FAD 从 1.76 降至 1.38、将视频到音频的 FAD 从 0.73 降至 0.68、将文本到音乐的 FAD 从 2.36 降至 1.92，相对仅自引导将图像的 FID 从 1.60 降至 1.47。主观上分层引导 OVL 为 3.64 ± 0.48 高于仅条件引导 3.20 ± 0.51 与真值 3.23 ± 0.58，REL 为 3.90 ± 0.54 高于仅条件引导 3.40 ± 0.59 与真值 3.43 ± 0.62 样本量仅 20 组 20 人置信区间重叠需谨慎解读。未胜出项是部分 FD 与 CLAP 在并行与分层间互有高低并非每列均为最优。分层在相同推理速度下实现上述增益并行虽也优于单引导但整体弱于分层说明结构化组合避免了方向冲突。

强度选择上文本到音频并行引导取 w1 为 4.6、w2 为 0.2 分层引导取 w1 为 4.0、w2 为 3.3、w3 为 1.2 仅条件引导最优取 w 为 7。文本到音乐沿用相同函数求值次数 400 仅条件引导仍以 w 为 7 最优并行引导取 w1 为 2.0、w2 为 0.2 分层引导取 w1 为 1.6、w2 为 1.6、w3 为 1.2。两类任务均在各自最优强度下比较避免以非最优强度夸大差距。

#### 图像分布距离的完整对照

下表为条件 ImageNet 512 生成的完整结果含仅条件引导、仅自引导、并行与分层 4 种可运行策略方向均为越低越好。

| Model | FID ↓ | FDDINOv2 ↓ |
| --- | --- | --- |
| CFG-only | 2.40 | 96.90 |
| AG-only | 1.60 | 57.35 |
| MoG-PG | 1.60 | 53.01 |
| MoG-HG | 1.47 | 49.92 |

表后解释需逐组比较分层引导 FID 为 1.47 低于并行 1.60、自引导 1.60 与仅条件引导 2.40，FDDINOv2 为 49.92 低于并行 53.01、自引导 57.35 与仅条件引导 96.90。在该子表同组同列范围内分层同时取得两列最低且为唯一最优，并行与自引导在 FID 同为 1.60 并列第二且均高于分层的 1.47，并行在 FDDINOv2 以 53.01 低于自引导的 57.35 但仍高于分层的 49.92。此处最优声明仅限本表且指分层引导，不可将此表指标用于其他任务的最优判断。图像实验固定 16 步二阶采样并保持单引导相同速度先以 8192 个样本网格搜索强度再以 50000 个样本估计距离保证比较条件一致。

文本到音乐在 MusicCaps 数据集上固定函数求值次数为 400 分层引导不仅优于仅条件引导更在全部指标上取得最优表明混合引导跨模态有效。该任务同样采用相同变分自编码器与扩散主干评价数据集与函数求值次数口径明确结论方向与文本到音频主结果一致。

#### 视频到音频真值行的口径说明

下表为 VGGSound 测试集客观指标表的精简展示仅含表头与真值行，真值 IBS 为 32.9，AA 为 83.6%，其余四列以 / 表示无分布距离定义。

| Model | FAD ↓ | KL ↓ | IS ↑ | FD ↓ | IBS ↑ | AA ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| GT | / | / | / | / | 32.9 | 83.6 |

表后解释须说明删去项原文完整视频到音频表还包含多种基线与 3 种引导策略行本表未列出故不据此称同组最优。正文数字表明分层在 FAD、KL、IS、FD、IBS 与 AA 六项均优于仅条件引导其中 FAD 从 0.73 降至 0.68，AA 从 85.8% 升至 86.6%，IBS 从 32.8 升至 33.1。此处为百分点提升 0.8 不可与相对百分比混淆。视频模型由文本到音频模型微调得到好模型微调 1,300,000 轮坏模型微调 300,000 轮条件维度已适配视觉嵌入。在相同引导强度下固定函数求值次数并行与分层均优于单一引导分层又优于并行进一步验证分层结构的优势。

视频指标中 IBS 以共享多模态空间余弦相似度衡量语义对齐时间对齐准确率以分类器区分正确对齐、时间平移与错配视频音频对的准确率衡量时间同步。分层在六项上同时占优说明频谱清晰度提升未以牺牲时间同步为代价跨模态一致性与时间保真度得以兼顾，单一指标领先不足以断言整体最优时需看多指标一致性。

#### 计算预算稳健性的曲线证据

下图比较分层与仅条件引导在函数求值次数为 100、200、300、400 下的最优配置表现横轴为函数求值次数纵轴分别为 FAD 与 IS 红色为条件引导橙色为分层引导。

[![原论文 Figure 3：Performance comparison of HG and CFG-only under different NFEs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/c05df5fa1f31/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/c05df5fa1f31/figure-3.png)

*论文图 3：不同函数求值次数下分层引导与仅条件引导的 FAD 与 IS 曲线对比（原论文 Figure 3）。*

左子图 FAD 越低越好橙色分层曲线在 100 处约 1.99 显著低于红色约 2.40 在 200 处约 1.52 对 2.01 在 400 处约 1.38 对 1.76 全程未被反超。右子图 IS 越高越好橙色在 100 处约 13.08 对 13.02 在 400 处约 13.58 对 13.46 同样全程占优。两组曲线均随函数求值次数增加而改善说明分层在严格预算下仍保持优势且更高预算解锁更高上限。音频采用 DPM++ 求解器而图像采用 Heun 采样器不同采样器下均保持稳健不同预算下均取各自最优强度保证比较公平。

#### 频谱案例中的说话人与事件时序

下图三行分别对应火车汽笛伴嘶嘶噪声、倒水加喇叭加男子说话、枪声爆炸加多人说话加水声风声雷声 3 段提示列为条件引导、并行引导与分层引导生成的频谱。说话人分离标注指辨认何人在何时说话此处中行是一位成年男子在倒水与喇叭背景中说话末行是多位男子在爆炸混响中说话。

[![原论文 Figure 7：More T2A results comparing the spectrograms of the generated samples with different guidance…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/bfec1399e305/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/bfec1399e305/figure-7.png)

> **图片来源：** 原论文 PDF 第 14 页 Figure 7（出版显示裁切）。

*论文图 7：三种文本提示下条件引导、并行引导与分层引导生成频谱的谐波清晰度与时间对齐差异（原论文 Figure 7）。*

首行中并行与分层出现多条明亮水平谐波堆叠条件引导则弥散偏噪说明条件放大过度时谐波组织能力下降。第二行中分层右侧高亮说话能量团的起始与持续时间更集中条件引导低频拖尾更重。第三行多事件并发时分层仍保留瞬态竖线边缘与高频泛音分辨率与时间保真度优于条件引导。该图为定性案例不能替代分布距离与听测时频亮度差异亦受渲染范围影响。

### 假设边界、部署缺口与复现前提

#### 假设与结构性局限

方法假设高斯先验与已训练变分自编码器充分压缩波形分数修正方向可由少训弱模型近似三个引导强度经手工调参固定未提供自适应准则。当训练数据质量次优或弱模型退化与真实误差不对齐时并行叠加可能冲突分层虽更稳健但仍需调参。等价性证明要求 \(w_{3} \notin \{0, 1\}\) 在取 0 或 1 时退化为单一引导极值声明须限定子图、曲线与条件。分层结构先对强弱两路分别做条件引导再做弱强对比并引入无条件弱预测作为交叉项两路方向干扰仍可能带来模式坍缩或语义漂移。

仅条件引导的改进方向混杂分数修正与条件对齐放大两部分无条件模型因任务难度与丢弃概率而相对欠训练训练充分后修正信号减弱则难以消除离群。弱引导以同条件弱模型隔离修正方向而不损失多样性但退化方式与真实误差不对齐时对比方向无意义需额外引导源补强。二维玩具分布中无引导产生散布离群充分训练无条件模型下仅条件引导仍残留离散而分层引导消除离群并保留可控对齐并行则出现类似仅条件引导的模式丢失。

#### 未验证条件与工程取舍

未验证的部署条件包括流式分块、前瞻延迟、长时一致性、实时因子与显存占用原文仅以函数评估次数对齐推理代价而未披露硬件型号与耗时数量。主观评价仅抽取 20 条样本并由 20 名听众打分最小步长为 1 分方差较大且分层引导均值反超真值提示可能存在偏好偏移。音乐与图像泛化仅在音乐评测集与 512 分辨率图像集上验证未覆盖多语种、采样率外推与长曲结构保持。音频与图像分别采用不同二阶采样器跨采样器与跨步数比较须固定评估次数而非采样步数否则公平性难以保证。

工程选型上若追求最低每步开销应选仅条件引导并取 \(w = 7\) 若追求同等函数评估次数下最高保真应选分层引导并接受每步 4 次前向。若计算极度受限可考虑并行引导以 300 次评估为折中但继续加步可能轻微下降。复现须固定采样器、步数与强度分层文本到音频取 \(w_{1} = 4.0\)、\(w_{2} = 3.3\)、\(w_{3} = 1.2\) 并行取 \(w_{1} = 4.6\)、\(w_{2} = 0.2\) 否则跨次数比较将失去公平性。分层以 100 步对应 400 次评估与仅条件引导 200 步对齐并行则以相同步数对应 300 次评估阈值相等时的动作须按原文评估次数口径执行。

复现前提需区分三件事代码是否开源、权重是否提供下载、系统是否可直接运行。本次未收到可用性验证通过的资源绑定不得声称已公开。原文提及演示页地址可对照同一文本比较仅条件引导与分层引导的谐波清晰度与事件对齐不编造听感或网址可达性。所给材料可见附录已给出玩具配置、压缩网络、主观界面与许可细节缺失的硬件与延迟信息需自行补测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，训练与评测均切分为 10 秒片段，单声道波形，变分自编码器下采样比 640，隐变量通道 64，文本编码采用 FLAN-T5，视频特征采用 CLIP，音频推理采用 DPM++ 2M SDE，图像采用 Heun 二阶采样 16 步，函数求值次数以 400 与 300 对齐，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练混合 AudioCaps 109 h、AudioSet 5800 h、BBC 音效库 300 h、Clotho v2 152 h、VGGSound 550 h、FreeSound 6246 h、FSD50k 108 h、FMA 900 h、MSD 7333 h 与 MTT 200 h，评测为 AudioCaps 测试集约 1K 条 10 秒音频、VGGSound 测试集约 15K 条 10 秒音视频、MusicCaps 与 ImageNet 512，语种分布原文未披露
- **算力与训练耗时**：优化器 AdamW，学习率 5e-5，每卡批大小 8，基模型训练 1 M 次迭代，坏模型同配置训练 0.1 M 次迭代，视频到音频由 2 M 次迭代文本到音频模型微调，好模型 1.3 M 次迭代，坏模型 0.3 M 次迭代，GPU 型号与数量及整批耗时原文未披露
- **核心超参数与配置**：条件丢弃概率 puncond = 0.1，扩散骨干为 24 层 24 头嵌入维度 1536 的扩散变换器，条件词元维度 768，文本到音频中并行引导 w1 = 4.6、w2 = 0.2，分层引导 w1 = 4.0、w2 = 3.3、w3 = 1.2，仅条件引导 w = 7，视频到音频中并行引导 w1 = 2.7、w2 = 0.15，分层引导 w1 = 2.7、w2 = 2.5、w3 = 1.2，NFE 取 400 与 300
- **推理速度与部署开销**：分层引导每步需 4 次模型前向，仅条件引导每步需 2 次前向，为对齐代价将步数减半至 100 步对 200 步使 NFE 同为 400，并行引导取 NFE 为 300，RTF、延迟、吞吐与显存原文未披露
- **开源产物与协议状态**：本次未收到可用性验证通过的作者资源绑定，代码、权重与数据均不能声称已公开，原文提及演示页地址但未验证可达，是否可直接运行原文未披露
- **附录与补充材料要点**：所见附录覆盖分层等价性证明、引导强度扫描、文本到音乐基线与结果、图像生成结果、二维玩具数据与多层感知机配置、压缩网络与主客观评测细节、视频到音频数据与基线、相关工作、更多频谱样例、社会影响与许可，所给材料未见缺失章节之外的额外附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：V2A 上 MoG-HG 六项指标均为可比生成方法最优，FAD 由 0.73 降至 0.68 且 AA 由 85.8 升至 86.6 同步改善质量与时序对齐。

- 核心优势：T2A 上 MoG-HG 的 FAD 由 1.76 降至 1.38 且在同 NFE 预算下跨文本到音乐与图像生成均保持优势并附无引导与 AG-only 直接消融对照。

- 主要短板：T2A 主表 MoG-HG 的 FD 为 18.87 劣于 MoG-PG 的 18.50 且 KL 与 CLAP 仅与 CFG-only 持平，MoG-PG 在 KL 与 CLAP 上逆向于 CFG-only，不能称全指标最优。

- 主要短板：主观仅 20 样本且均值±浮动未定义标准差或置信区间，V2A 时间对齐依赖分类器定义的 AA 而无人工验证，图 3 不同 NFE 趋势未列逐点数值。

- 主要短板：分层每步需 4 次评估而并行需 3 次，在相同 NFE 下以减少步数换质量且三尺度仍需调参，原文未报告墙钟时延或实时因子实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
