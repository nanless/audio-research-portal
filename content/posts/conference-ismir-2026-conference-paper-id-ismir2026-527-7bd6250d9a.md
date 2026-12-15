---
title: "Music Inpainting with Similarity-Guided Latent Diffusion"
date: 2026-12-14
draft: false
description: "长缺口需兼顾结构重复与生成适应，SimDPS 以检索辅助引导冻结扩散先验，在通用音乐客观指标与两类主观听测中提升可信度，但收益依赖匹配质量且对引导强度敏感。"
tags: ["扩散模型", "检索增强", "主观评测", "音频补全与局部重绘"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "相似性检索如何引导扩散模型补全长音乐缺口"
paper_digest_original_title: "Music Inpainting with Similarity-Guided Latent Diffusion"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-527"
paper_digest_workbench_source_sha256: "3458c2dc15379aa78f8116e748588ef5b9d49ab24df5b937c31e9ad714807a39"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_527.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1SRkpEA_lYYi_cyZVC1XcnZGH0EKMsU96&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频补全与局部重绘"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "长缺口需兼顾结构重复与生成适应，SimDPS 以检索辅助引导冻结扩散先验，在通用音乐客观指标与两类主观听测中提升可信度，但收益依赖匹配质量且对引导强度敏感。"
paper_digest_reader_sections: [{"heading":"长缺口为何同时考验结构记忆与局部连贯","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"相似性引导扩散后验采样的整体数据走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"观测与辅助约束如何按不确定性加权相加","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"上下文检索与多候选频谱融合的执行细节","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"通用音乐潜空间评测的协议、客观数字与主观分布","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"钢琴波形评测的引导强度消融与失效情形","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署差距与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland","Acoustics and Audio Group, University of Edinburgh, United Kingdom"],"name":"Sean Turland"},{"affiliations":["Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland"],"name":"Eloi Moliner"},{"affiliations":["Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland"],"name":"Vesa Välimäki"}]
paper_digest_abstract_sha256: "e7b7ea0ef6744467ff96b4ceec45b30847a13260c4c74d2ac9a1c4110056d74a"
paper_digest_sidecars: {"citation.bib":{"sha256":"f12672024f737be93ac1f7921cb043b73fa3e1f12d869d27035c0ab315e70cb4","url":"/audio-research-portal/client/papers/2026-12-14/conference-7bd6250d9a3908f2e733e565/citation.bib"},"citation.json":{"sha256":"7c2f1bf0d0fb1ab805a93d816899a374e0e59b5aa6a7b0a5c92510211d0ee8bc","url":"/audio-research-portal/client/papers/2026-12-14/conference-7bd6250d9a3908f2e733e565/citation.json"},"citation.ris":{"sha256":"89189742cdc103ef3274b6caeb23c4630fa9d17b2007cec8f818ac920cc1c255","url":"/audio-research-portal/client/papers/2026-12-14/conference-7bd6250d9a3908f2e733e565/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"69488064ffe1dce25ec858246e9fd1f6b443e08821a7ffbeb000353fab3d1f7d","url":"/audio-research-portal/client/papers/2026-12-14/conference-7bd6250d9a3908f2e733e565/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-527"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_527.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1SRkpEA_lYYi_cyZVC1XcnZGH0EKMsU96&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "02c09f8dccdddb0d9f2d4e04144959ec17f60a57df133135525729117a208b9b"
paper_digest_api_reader_plan_sha256: "b034fbb2b3bd422135e8dd51a85f27f72dffae5b84006f0fe6004ff4b64f5dd9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5778816877831bb24b9f44650e55c23553ae8b9fe84919132dfe677e949d1e7e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "044cb835e06108ca10879823b38b2bda3232890791889b268e66a2fee7c8f908"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0c2a753e3149e2c217416feadd55c0362e58e996613b9dc8f0326f925a7a60ac"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"task","id":"task.audio-inpainting","label":"音频补全与局部重绘"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b05b7eaf81fa657262e805a97d4252a974dc57e0843ad2d69ddc0a6c5b402e4f"
paper_digest_publication_view_derivation_sha256: "8e2ee61c6409edefd1710bce07f151edcadf9b821602d768d428cb7ce8ccd908"
paper_digest_publication_view_article_sha256: "e42a0f844cb1b1d83f28e95c97646da7e1bccb6bbb749506fa1dafada8e35ebe"
---

# 📄 相似性检索如何引导扩散模型补全长音乐缺口

> 英文题目：*Music Inpainting with Similarity-Guided Latent Diffusion*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-527`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_527.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1SRkpEA_lYYi_cyZVC1XcnZGH0EKMsU96&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) → [音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.9/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Sean Turland：Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland；Acoustics and Audio Group, University of Edinburgh, United Kingdom
- Eloi Moliner：Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland
- Vesa Välimäki：Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland

## 📌 核心摘要

**问题与瓶颈：** 音频补全与局部重绘（audio inpainting，指利用可观测上下文补回缺失时段信号）本文聚焦长间隙情形，输入为被二值时域掩膜遮挡的观测，输出为补全后的完整表示。单通道波形时特征维为 1，潜空间表示时为多通道，缺失可达数秒，例如 15 s 片段中 5 s 间隙或 6 s 钢琴片段中 2 s 中央间隙，缺失区可能覆盖完整乐句或副歌动机。经典自回归与时频稀疏方法依赖平稳性假设，只能处理毫秒级连续性，无法维持跨秒级结构。自相似检索虽能复制同曲目重复段落，但在无近似匹配时无法变形适配。扩散模型（diffusion model，指学习数据分布先验并经概率流逐步去噪采样的生成模型）的无引导后验采样将似然约束仅放在观测行，缺失区落在掩膜零空间，仅靠先验网络间接关联，因而易出现局部平滑但旋律与节奏漂移的身份偏离，论文指出长于 300 ms 后可靠性下降。

**核心思路与方法架构：** 与最接近的无引导扩散后验采样相比，实质增量是增加一路基于自相似检索的辅助观测，并将其不确定性与观测不确定性联合计入修正似然后验，实现免训练即插式引导。沿一条通用音乐样本看，波形先经时间率为 25 Hz、64 通道自编码器压缩为潜序列，掩膜将对应 5 s 的中间潜帧置零，检索在同一潜空间以加权平方弗罗贝尼乌斯距离比较缺口两侧约 1.0 s 上下文，从同曲掩膜外剩余部分挑出单候选或前 15 候选，与观测窗等长，重叠掩膜区间的候选位置丢弃。单候选以观测损失与辅助损失联合引导去噪轨迹，两项权重分别由 ωY = 0.5 与 ω˜X = 0.3 调节。多候选则在噪声水平满足 σ(τ) ≥ σmulti 时启用，其中 σmulti = 0.5，低于则移除，融合改用低频谱幅度距离，仅比较经截止频率 fc = 1.6 Hz 低通后的幅度谱宏观结构，推理后期关闭多候选引导，交由冻结的预训练扩散先验细化高频细节，全程无需微调，属需完整前后文的整段修复。

**关键实验与核心代价：** 在 MUSDB18-HQ 测试集 500 个 15 s 片段、每段在内部随机放置 5 s 间隙的条件下，MFCC 距离（越低越好 ↓）从 DPS 的 105.6 ± 41.7 变为 SimDPS-Multi 的 97.8 ± 50.9，低于基线。同一划分下色度余弦相似度（越高越好 ↑）从 DPS 的 0.928 ± 0.055 变为 SimDPS-Multi 的 0.942 ± 0.050，高于基线。同一划分下边界误差（越低越好 ↓）从 DPS 的 1.98 ± 0.75 变为 SimDPS-Multi 的 1.70 ± 0.56，低于基线。同一划分下对比语言-音频预训练（CLAP）余弦相似度（越高越好 ↑）从 DPS 的 0.823 ± 0.087 变为 SimDPS-Multi 的 0.843 ± 0.088，高于基线。同一划分下单候选 SimDPS-Solo 的 MFCC 距离为 103.8 ± 58.2，低于 DPS 的 105.6 ± 41.7。同一划分下该单候选值仍高于 SimDPS-Multi 的 97.8 ± 50.9，但两者同时改变候选数、损失形式、权重与早期门控，只能报告联合差异。人工多刺激听测评价感知合理性，未采用 UTMOS 等神经代理指标，通用音乐 23 名听众、钢琴 16 名有效听众，推理代价为潜空间 100 步与波形 50 步扩散采样加检索开销，论文未实测延迟与吞吐。

**适用边界与深读导览：** 结论成立依赖同曲目剩余部分存在可用重复或风格相近上下文，以及离线可获取完整前后文，跨曲目检索、强无重复音乐或流式低延迟场景未经验证。论文脚注提供代码与试听示例页面，可对照同一缺口下直接复制与扩散重建的衔接差异理解边界行为。值得细查的是单候选精确贴合与多候选低频流形约束之间的取舍，以及波形域引导强度由宽松转向严格时在中等匹配与差匹配样本上的分化表现，主观 p 值均来自 Wilcoxon 符号秩 pairwise 比较。

## 🔗 开源与复现资源

- 论文所列链接：<https://s-turland.github.io/SimDPSInpainting/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.5281/zenodo.3338373> → <https://zenodo.org/records/3338373> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长缺口为何同时考验结构记忆与局部连贯

音频修复要把缺失片段补成听感可信的内容，本文聚焦数秒级长缺口。此时缺口可能覆盖完整乐句或副歌动机，仅靠局部连续无法维持长程音乐连贯。形式上，待重建干净表示记为 \(X\)，观测记为 \(Y\)，二值对角掩膜算子记为 \(M\)，高斯观测噪声记为 \(E\)，满足 \(Y\) 等于 \(M\) 作用于 \(X\) 与噪声之和。掩膜在缺失区间内取 0，其余取 1，长度为 \(L\) 的紧凑缺口落在 \(M\) 的零空间，问题本身不适定，必须引入先验或结构假设。

单通道波形下特征维数 \(C\) 为 1，潜空间自编码表示下 \(C\) 为多通道，时间位置数为 \(N\)。现有路线分为两类。相似性检索利用音乐重复性，在同一首曲目其余部分寻找上下文匹配的候选并直接复制，风格一致性强，但属于确定性替换，一旦没有足够接近的匹配就无法按局部细节调整。生成式路线从扩散先验采样新内容，能与周围音频融合，但在缺口变长时容易出现身份漂移，局部平滑却丢失旋律或节奏位置。

扩散模型区分训练时间方向与反向采样。训练时间方向从干净数据向高斯噪声加噪，学习分数网络 \(s_{\theta}\)。反向采样从噪声 \(X_{T}\) 出发，沿概率流常微分方程逐步去噪至 \(X_{0}\)。特威迪公式把分数与给定含噪状态下干净样本的最小均方误差估计联系起来，因而分数网络可视为高斯去噪器。扩散后验采样把先验分数与似然分数相加，似然仅定义在观测行上，缺失区只能经由网络学到的相关性间接约束，缺口大于 300 ms 时约束明显变弱。

为此，本文提出相似性引导扩散后验采样 SimDPS。检索给出辅助表示 \(\tilde{X}\)，在 \(M\) 零空间提供非零分量，再与观测组合成合成测量 \(\tilde{Y}\)，以非均匀协方差引导反向轨迹。该框架不依赖特定域，可适配于波形或潜空间预训练扩散模型。单候选版本记为 SimDPS-Solo，多候选版本记为 SimDPS-Multi，后续在通用音乐与钢琴两类设置中检验其前提与代价。

### 相似性引导扩散后验采样的整体数据走向

SimDPS 把检索与融合放在同一反向采样环路。左侧以观测 \(Y\) 为参照，在语料 \(S\) 中检索上下文匹配的候选，形成辅助引导 \(\tilde{X}\)。右侧扩散主链维持从 \(X_{T}\) 经 \(X_{\tau}\) 至 \(X_{0}\) 的迭代状态。中间三个分数项分别约束观测一致性、先验合理性与缺失区辅助一致性，三者相加决定由 \(X_{\tau}\) 到 \(X_{\tau-1}\) 的更新方向，最终解码为完整波形，全程无需微调预训练模型。

为看清 3 路分数在何处汇合以及检索结果以何种形态进入采样，可先浏览框架示意的左右分工与中间加法节点的连接关系。左侧检索支路从观测与语料出发，右侧扩散主链自上而下推进，中间分数框的箭头走向决定了信息汇合点，理解该走向后再读文字细节会更顺畅。注意红色状态链与橙色分数框的颜色区分，以及绿色检索框与蓝色观测框的位置关系。

[![原论文 Figure 1：Diagram of the proposed SimDPS framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53f476998493/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53f476998493/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 1（完整原页）。

*论文图 1：相似性检索与三路分数融合的扩散修复流程，左侧检索产生辅助引导，右侧扩散链经加法节点迭代更新（原论文 Figure 1）。*

框架示意顶部左侧为带中间细线缺口的蓝色波形，经向下箭头变为两段蓝色潜表示，对应观测 \(Y\) 的可见部分。黄色圆柱表示来源语料 \(S\)，蓝色圆框 \(Y\) 向下进入绿色检索框，框内标有代价符号，再向下得到蓝色辅助框 \(\tilde{X}\)，下方配绿色条块示意其潜特征。中部两个橙色框分别给出观测似然分数与辅助似然分数的梯度形式，中间小橙框为先验分数模型，三者箭头汇入白色加法圆，再向右推动红色扩散状态链。右侧红色圆自上而下为 \(X_{T}\)、\(X_{\tau}\)、\(X_{\tau-1}\) 至 \(X_{0}\)，旁边红色条块表示潜状态，底部红色波形为补全结果。

【教学例子】取 1 s 输入按原文规格换算形态。潜空间时间率为 25 Hz，通道数为 64，则 1 s 对应 25 帧，单窗口张量为 25 × 64。15 s 评测片段对应 375 帧，其中 5 s 缺口对应 125 帧，检索上下文约 1.0 s 对应约 25 帧参与加权距离。波形分支在 44.1 kHz 单声道下 1 s 对应 44,100 个采样点，检索前重采样至 12 kHz 以提速。潜分支推理共 100 步，波形分支共 50 步，生成时潜分支多生成 5 s 再丢弃，以避开模型偏好以静音收尾的偏差。

### 观测与辅助约束如何按不确定性加权相加

合成测量把两类信息放在互补子空间。观测部分为 \(M\) 保留的 \(Y\)，缺失部分为 \(I-M\) 投影的 \(\tilde{X}\)，组合为 \(\tilde{Y}\)。在替代模型中，\(\tilde{Y}\) 等于真值 \(X\) 加非各向同性高斯误差，观测行方差由 \(\sigma_{Y}\) 控制，缺失行方差由 \(\sigma_{\tilde{X}}\) 控制。对数似然因此分解为观测项与辅助项之和，分别对应两个弗罗贝尼乌斯范数损失，可经由自动微分对 \(X_{\tau}\) 求梯度。

关键在于梯度经由分数网络 \(s_{\theta}\) 反向传播，不局限于 \(M\) 的值域，因而在 \(M\) 零空间也产生非零分量，直接推动缺失区内容。先验分数保持生成合理性，观测似然分数牵引可见部分与 \(Y\) 一致，辅助似然分数牵引缺失区去噪估计 \(\hat{X}_{0}\) 靠近 \(\tilde{X}\)。三者相加构成修正后验分数，驱动采样轨迹向同时满足观测与检索提示的解移动，输出进入下一步扩散状态。

有效方差按梯度范数自适应定标。原文取 \(\sigma_{Y}\) 与观测损失梯度范数相关，比例由 \(\omega_{Y}\) 调节，\(\sigma_{\tilde{X}}\) 同理以 \(\omega_{\tilde{X}}\) 调节。潜分支取 \(\omega_{Y}\) 为 0.5，SimDPS-Solo 取 \(\omega_{\tilde{X}}\) 为 0.3，SimDPS-Multi 取 \(\omega_{\tilde{X}}\) 为 0.1。任一权重设为 0 即关闭对应约束，这种显式开关使消融能隔离观测与辅助各自的贡献，多因素同变时只报告联合差异，不把同一增量重复归因。

主干分数来自冻结预训练模型。通用音乐分支仅使用 ACE-Step 1.5 的波形变分自编码器与扩散基座检查点，以无提示方式作无条件扩散模型，流匹配学到的速度场按原文换算为分数估计。钢琴分支使用波形域 MR-CQTdiff 分数模型，全程不训练新扩散权重，只在推理时增加引导项，因而属于训练无关的外挂式融合，而非重新训练生成器。

### 上下文检索与多候选频谱融合的执行细节

检索与融合是两个不同步骤，检索负责找候选，融合负责定权重。候选表示语料 \(S\) 中某条在起始位置的定长窗口，重叠掩膜区的位置直接丢弃。相似性代价在上下文上累加域相关距离，单最佳候选取最小代价位置，相似性分数定义为 1 除以 1 加最优代价。时间权重在缺口边界取 1，向上下文两端线性衰减至 0，强调紧邻缺口的对齐。

潜域检索沿时间轴穷举，因分辨率仅约 25 Hz 而保持高效，采用单一加权平方弗罗贝尼乌斯距离比较观测与候选上下文。波形域逐采样穷举代价过高，采用两阶段做法，先在低时间分辨率初筛，再在小窗内以缺口边界采样级连续误差局部精修。波形特征取短时傅里叶变换配 0.75 s 上下文保短程连续，色度图配 5.0 s 上下文保长程和声连贯，两者均用长度为 1,024、步长为 256 的汉恩窗预处理。

多候选融合不直接平均波形，而是加权频谱损失。取前 15 个候选构成离散加权经验分布，权重为相似性分数经柔性最大归一化所得，原文未披露温度参数，此处不按惯例补充。损失为各候选频谱距离的加权和，单候选直接用弗罗贝尼乌斯范数，多候选改用频谱损失以避免冲突梯度。映射时先沿时间维傅里叶变换，再以截止频率 \(f_{c}\) 为 1.6 Hz 的低通滤波器保留宏观结构，比较幅度谱差异。

融合只在推理早期生效，这是阈值控制的执行路径。当扩散噪声水平 \(\sigma(\tau)\) ≥ 0.5 时保留多候选引导，等号成立时仍保留，仅当低于 0.5 时移除，后期交由预训练先验独立精修高频细节。该设计把多候选信号当作集成搜索正则项，引导生成落向候选定义的低频流形。波形钢琴实验初期测试发现多候选无效，因而省略 SimDPS-Multi，只保留严格与宽松两种单候选强度。

辅助表示与观测分处互补子空间是融合成立的前提，观测似然只约束掩膜外已见行，辅助似然只在掩膜内零空间提供非零分量，两者相加构成合成测量的对数似然。这种相加只改变推理阶段的后验引导方向，不改变分数模型的训练目标，训练仍学习无条件先验。有效方差按梯度范数定标，权重 \(\omega_{Y}\) 与 \(\omega_{\tilde{X}}\) 分别控制两路强度，任一路置零即关闭对应约束而不影响另一路。同一套合成似然可接入潜域或波形域预训练模型，只要检索域与生成域一致即可保持时间对齐。单候选直接以加权平方距离形成辅助项，多候选则经频谱幅度比较形成集成约束，两者都不修改已学先验参数。

### 通用音乐潜空间评测的协议、客观数字与主观分布

#### 评测协议与指标分工

客观评测取 MUSDB18-HQ 测试划分中 500 个 15 s 片段，每段内部随机放置 5 s 缺口，检索语料为同一首曲目掩膜区间之外的其余部分，因而属于同曲检索前提。比较 6 种条件，潜插值作低位参照，直接复制最高分检索段记为 Latent-Sim，未引导扩散记为 DPS，监督修复模块记为 RePaint，两种提案为 SimDPS-Solo 与 SimDPS-Multi。6 项指标中，梅尔倒谱系数距离、节奏相关、色度相似与边界误差只算缺口内或边界窗，音乐基础模型距离与 CLAP 相似则在整段上计算，以同时看到重建区与上下文。

为区分按样本合并的分布与跨样本平均的差异，可先查看潜空间主观评分的小提琴分布，留意各曲目子图与最右聚合子图的形状变化。客观平均把 500 个样本先按样本算分再平均，容易掩盖按样本的离散，而小提琴按样本展示完整分布，两者结合才能判断收益是普遍还是仅来自少数样本，聚合子图则为宏平均视角。

[![原论文 Figure 2：Subjective evaluation of latent-space methods on general music.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b432be54f856/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b432be54f856/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 2（完整原页）。

*论文图 2：通用音乐潜空间主观可信度的小提琴分布，按曲目子图与总体聚合展示七种条件的评分差异（原论文 Figure 2）。*

潜空间主观示意包含多个按曲目划分的子图与最右 All songs 聚合子图，纵轴为 0 至 100 分，标注由 Bad、Poor、Fair、Good 至 Excl.。横向并列 7 种条件，蓝色潜插值集中于底部，粉色 RePaint 亦偏低，橙色 DPS 居中，绿色 Latent-Sim、浅紫 SimDPS-Solo 与深橙 SimDPS-Multi 在多数子图中上移，浅棕 Original 集中于顶部。在 Electro-Rock 与 Metal 等匹配良好子图中，绿色小提琴已高企，提案与其接近，而在匹配较弱子图中分布差异拉大，聚合子图则把这种按样本的离散压缩为总体趋势。

#### 客观数字与分布对应的解读

梅尔倒谱系数距离越低越好，SimDPS-Multi 为 97.8 ± 50.9，SimDPS-Solo 为 103.8 ± 58.2，DPS 为 105.6 ± 41.7，Latent-Sim 为 112.1 ± 64.7，潜插值为 135.5 ± 53.3，RePaint 为 194.3 ± 85.7。色度相似越高越好，SimDPS-Multi 为 0.942 ± 0.050，SimDPS-Solo 为 0.936 ± 0.053，Latent-Sim 为 0.934 ± 0.056，DPS 为 0.928 ± 0.055，潜插值为 0.924 ± 0.054，RePaint 为 0.887 ± 0.078。节奏相关越高越好，SimDPS-Multi 为 0.75 ± 0.13，SimDPS-Solo 为 0.73 ± 0.13，DPS 为 0.72 ± 0.13，潜插值与 Latent-Sim 均为 0.70，标准差分别为 0.12 与 0.17，RePaint 为 0.58 ± 0.18。边界误差越低越好，SimDPS-Multi 为 1.70 ± 0.56，SimDPS-Solo 为 1.72 ± 0.61，DPS 为 1.98 ± 0.75，潜插值为 2.57 ± 1.69，RePaint 为 2.82 ± 1.43，Latent-Sim 为 2.84 ± 1.67。音乐基础模型距离越低越好，SimDPS-Multi 为 14.42 ± 1.34，SimDPS-Solo 为 14.46 ± 1.33，DPS 为 15.19 ± 1.32，RePaint 为 16.18 ± 1.39，Latent-Sim 为 17.13 ± 2.32，潜插值为 18.75 ± 1.76。CLAP 相似越高越好，SimDPS-Multi 为 0.843 ± 0.088，Latent-Sim 为 0.842 ± 0.092，SimDPS-Solo 为 0.841 ± 0.090，DPS 为 0.823 ± 0.087，RePaint 为 0.626 ± 0.140，潜插值为 0.610 ± 0.116。总体上 SimDPS-Multi 在六项上均居首，RePaint 因 15 s 上下文偏离全曲训练条件而垫底或接近垫底，Latent-Sim 在边界与音乐基础模型上标准差明显偏大，DPS 标准差最小但在色度与节奏上不及检索复制。

主观听测采用网页多刺激协议，23 位志愿者评价 6 首多风格曲目的可信度，以掩膜片段为上下文参照，区别于神经代理指标。CLAP 相似与音乐基础模型距离属于神经代理，反映语义与结构距离，而人工评分直接反映听感可信，两者背离时以人工为准。当最佳匹配已高度连贯时，Latent-Sim 已很好，SimDPS-Solo 与其接近且未明显退化，而 SimDPS-Multi 可能有害。在 Reggae 与 Pop 中，多候选相对直接复制显著提升（p < 0.01 与 p ＝ 0.02），Folk 提升较弱（p ＝ 0.12），Country 则为例外，多候选与未引导 DPS 相当，单候选更优，说明平均最优不等于逐样本最优。

### 钢琴波形评测的引导强度消融与失效情形

波形评测用 6 s 钢琴片段配 2 s 中央缺口，17 位志愿者中 1 位因不可靠作答被剔除，最终按 16 位分析。比较线性预测编码、低位参照，未引导 DPS，直接复制 Sim，以及 SimDPS-Relaxed 与 SimDPS-Strict 两种强度。采样离散为 50 步，最大时间为 8，最小时间为负 5 次方指数，随机强度为 10，观测权重为 0.3，严格辅助权重为 0.15，宽松辅助权重为 0.04。检索重采样至 12 kHz，短时傅里叶变换上下文为 0.75 s，色度图上下文为 5.0 s，多候选因初期测试无效而省略。

为检验引导强度在波形先验下是否同样成立，可继续查看钢琴六首子图与聚合子图中小提琴随引导强度移动的规律。注意比较严格与宽松引导在匹配良好、中等与较差条件下的相对位置，以及聚合子图的总体排序。同时留意直接复制条件作为匹配质量代理的作用，以及未引导条件在多数子图中的偏低位置，这有助于理解强度选择的代价。

[![原论文 Figure 3：Subjective evaluation of waveform-domain methods on piano music.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/271aeaddfe27/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/271aeaddfe27/figure-3.png)

*论文图 3：钢琴波形域主观可信度的小提琴分布，按六首子图与总体聚合展示不同引导强度的评分差异（原论文 Figure 3）。*

波形钢琴示意自左至右为 Piano-1 至 Piano-6 共 6 首子图，最右为 All songs 聚合子图，纵轴同样为 0 至 100 分。横向 6 种条件中，蓝色线性预测编码集中于 Bad 至 Poor，深黄未引导 DPS 居中偏低，绿色直接复制 Sim 随匹配质量起伏，棕色宽松引导与粉色严格引导在其间移动，浅棕 Original 集中于 Excellent。在 Piano-1 子图中粉色与绿色同样高企，在 Piano-6 子图中深黄与棕色反超绿色与粉色但整体仍偏低，聚合子图显示粉色严格引导均值最高。

按匹配质量拆分时，直接复制是有效代理。匹配高度连贯的 Piano-1 中，SimDPS-Strict 与 Sim 持平。匹配中等的 Piano-2 与 Piano-3 中，严格引导显著优于 Sim（均 p ＝ 0.02），Piano-4 提升不显著（p ＝ 0.2）。匹配较差时严格引导无一致优势。宽松引导通常优于 DPS 但低于或等于 Sim。Piano-6 为主要例外，DPS 与宽松引导反超 Sim 与严格引导，但各方法评分仍偏低。总体严格引导均值最高，未引导 DPS 普遍偏低，印证引导必要性，强度消融表明波形域对辅助权重更敏感。

### 假设边界、部署差距与复现前提

#### 逐样本表现差异

在通用音乐主观评价中，结论需要逐首成立，不能把平均趋势直接当作每一首的结论。当最佳匹配本身已经连贯时，直接复制已经很强，金属与电子摇滚两首即属此类，单候选版本紧贴直接复制且未明显退化，而多候选版本反而可能带来损失。匹配较弱时多候选的稳健性开始显现，雷鬼与流行相对直接复制均有显著改善，其中雷鬼对应 \(p \lt  0.01\)，流行对应 \(p = 0.02\)，民谣对应 \(p = 0.12\) 而改善较为有限。乡村则构成例外，多候选仅与未引导扩散相当，反而是单候选版本更好，说明合并趋势不能直接套用到每一首。

钢琴分支同样需要逐首核对，以直接复制成绩作为匹配质量的参照。钢琴第一首匹配高度连贯时，严格约束版本与直接复制持平。第二首与第三首属于中等匹配，严格约束版本显著优于直接复制，两首均对应 \(p = 0.02\)，第四首也有改善但对应 \(p = 0.2\) 而未达到显著水平，说明扩散可以在中等匹配上修正局部细节。匹配较差时严格约束不再有稳定增益，第六首甚至出现未引导扩散与宽松约束版本超过直接复制与严格约束版本的情形，只是各方法评分仍然偏低，平均最高不等于逐首最优。

#### 推理分工与适用条件

检索与生成的分工在于补足观测缺失的子空间。观测似然只约束已观测位置，缺口位于掩膜零空间而只能经由分数模型间接约束，辅助表示则在该子空间提供非零分量。观测与辅助按各自不确定性加权，权重设为 0 即可关闭对应约束，便于按需退化为纯观测或纯先验。多候选版本保留排序靠前的前 15 个候选，经由低频谱损失汇聚成集成引导，截止频率为 1.6 Hz，仅在噪声水平大于等于 0.5 的早期阶段生效，后期交由预训练先验打磨高频细节。波形分支另设严格约束与宽松约束两档，辅助权重分别为 0.15 与 0.04，观测权重为 0.3。

评价条件限定了结论边界。客观与主观均以同曲剩余部分作检索语料，通用音乐用 500 个 15 s 片段并在内部随机放置 5 s 缺口，检索上下文约 1.0 s，钢琴用 6 s 片段并在中央放置 2 s 缺口。监督对照在 15 s 上下文下全面走低，论文将其归因于偏离全曲训练条件，提示监督模型对长度敏感。波形域省略多候选，潜分支阈值与权重组合也未穷举，变长缺口、跨曲检索、更大风格跨度与实时流式下的表现仍待检验，强度选择仍依赖经验。

#### 推理代价与复现说明

工程选型上，全部主干冻结，无模型微调与解码器额外训练，代价集中在推理。潜分支走 100 步二阶随机采样并作穷举检索，波形分支走 50 步二阶随机采样并作由粗到精的两阶段精修，潜分支另有多生成 5 s 再丢弃的开销，用以避开结尾易出现静音或收尾材料的偏置。检索穷举在 25 Hz 潜空间可行，在波形高采样率下必须降采样与分阶段，波形检索重采样至 12 kHz，短时傅里叶变换上下文为 0.75 s 而色度图上下文为 5.0 s，汉恩窗长度为 1,024 而步长为 256，直接复制的边界不连续仍需生成来弥合。

复现信息需要如实说明不确定部分。论文正文提到了演示页地址、数据集存档地址与所用基座检查点名称，尚无法确认作者代码与相关模型文件当前是否公开可用。钢琴主干训练分两阶段共 180,000 步与 320,000 步，硬件型号、耗时、显存与实时系数原文未披露，所给材料未见附录。主观为 23 位志愿者与 17 位志愿者中排除 1 位后的结果，客观仅报告均值与标准差，推广到新语料与新缺口长度时应重新校准权重与阈值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：潜空间时间率为 25 Hz 通道数为 64，评测用 15 s 片段配 5 s 内部缺口，上下文约 1.0 s，截止频率为 1.6 Hz，多候选阈值为 0.5，波形主干为 44.1 kHz 单声道 6 s 训练段，评测用 6 s 片段配 2 s 中央缺口，检索重采样至 12 kHz，短时傅里叶变换上下文为 0.75 s 色度图上下文为 5.0 s，汉恩窗长度为 1,024 步长为 256，码率与实时系数原文未披露
- **训练与评测数据**：本工作无新扩散训练阶段，全程冻结预训练模型并作推理引导，通用音乐分支使用 ACE-Step 1.5 自编码器与基座扩散模型，钢琴分支使用在 MAESTRO 上先 180,000 步全量训练再 320,000 步优质量子集训练的波形模型，评测用 MUSDB18-HQ 测试划分 500 个片段与 6 首主观曲目及 6 首钢琴曲目，训练集规模与语种细节原文未详述
- **算力与训练耗时**：原文未披露训练与推理所用 GPU 型号数量与耗时，也未披露单条时延与显存占用，仅给出钢琴主干训练步数与采样步数，无法据此推算整批耗时
- **核心超参数与配置**：潜分支推理 100 步，参数为 20 与 0.001 与 7 与随机强度为 10，观测权重为 0.5，单候选辅助权重为 0.3，多候选辅助权重为 0.1，多候选保留前 15 个并仅在噪声水平大于等于 0.5 时生效，波形分支推理 50 步，最大时间为 8 最小时间为负 5 次方指数，随机强度为 10，观测权重为 0.3，严格辅助权重为 0.15 宽松辅助权重为 0.04，无新优化器与学习率
- **推理速度与部署开销**：潜分支 100 步二阶随机采样加穷举检索，波形分支 50 步二阶随机采样加两阶段由粗到精检索，潜分支多生成 5 s 再丢弃，检索语料为同曲剩余部分，实时系数与显存原文未披露
- **开源产物与协议状态**：论文正文提到了演示页地址与数据集存档地址，尚无法确认作者代码当前是否公开可用，尚无法确认相关模型文件当前是否公开可用，说明文档覆盖范围原文未详述
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SimDPS-Multi 在 MUSDB18-HQ 500 段 5 秒间隙上 MFCC 距离 97.8±50.9 优于 DPS 的 105.6±41.7 且六项客观指标均最优。

- 核心优势：增加检索辅助观测的修正似然实现免训练即插式引导，兼容潜空间与波形域两种预训练扩散主干。

- 主要短板：SimDPS-Solo 与 Multi 同时改变候选数、损失形式、权重与早期门控，只能报告联合差异无法单归因候选数。

- 主要短板：高相干样本上多候选反而有害，Country 与 Piano-6 为例外，Folk p=0.12 与 Piano-4 p=0.2 未达显著，主观仅 23 人与 16 人且未报置信区间。

- 主要短板：推理需潜空间 100 步与波形 50 步加检索开销而无延迟吞吐实测，且依赖同曲剩余部分与离线完整前后文。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
