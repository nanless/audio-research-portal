---
title: "Beyond Dry References: Learning Relative Audio Effects Representations via Contrastive Distance Learning"
date: 2026-12-15
draft: false
description: "以有序对相对距离替代干声绝对编码，双分支对比学习在四类风格迁移上占优，检索与迁移背离揭示单一指标不足。"
tags: ["注意力机制", "对比学习", "音乐", "音乐后期制作"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "超越干声参考的相对效果表示学习"
paper_digest_original_title: "Beyond Dry References: Learning Relative Audio Effects Representations via Contrastive Distance Learning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-318"
paper_digest_workbench_source_sha256: "6f9bbeac867fc90564e31c242b9be259993d3e8c6035180a29dcdd0e5a48547e"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_318.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1YY96l19gr1lTSvo-IA71xxMp2SY5ZeQ6&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐后期制作"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以有序对相对距离替代干声绝对编码，双分支对比学习在四类风格迁移上占优，检索与迁移背离揭示单一指标不足。"
paper_digest_reader_sections: [{"heading":"干录音假设为何在真实制作中难以成立","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"相对距离对比学习与双分支总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"孪生主干、交叉注意力与差分门控融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨段采样依据、效果链与联合损失","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"风格迁移主结果与三种推理时优化配置","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融中检索与迁移的背离","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Galaxy Audio Effect Team, Tencent Music Entertainment"],"name":"Xinlu Liu"},{"affiliations":["Galaxy Audio Effect Team, Tencent Music Entertainment"],"name":"Huibin Lin"},{"affiliations":["Independent Researcher"],"name":"Weixing Wei"},{"affiliations":["Galaxy Audio Effect Team, Tencent Music Entertainment"],"name":"Zhenhai Yan"}]
paper_digest_abstract_sha256: "d68deceefe291ea6b5d68f7f2f06acb0e4919064cd08118567bbcc0f4f50225b"
paper_digest_sidecars: {"citation.bib":{"sha256":"56f0cd11197659cd7e5ed6370226a835c9e7f85245ddfe4522b20d128147a244","url":"/audio-research-portal/client/papers/2026-12-15/conference-778582bee9e029b4100fec62/citation.bib"},"citation.json":{"sha256":"bc577f0e03c7270a10aef1a553cf5aee2753237990bc710e22572b4056d213d8","url":"/audio-research-portal/client/papers/2026-12-15/conference-778582bee9e029b4100fec62/citation.json"},"citation.ris":{"sha256":"22541e09ef9558731f152ed016ecef1ae0606b9aac0f312b5df9fda879131ddf","url":"/audio-research-portal/client/papers/2026-12-15/conference-778582bee9e029b4100fec62/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0eaecdc17c74db71472244d5eea9ff43669a3b083b65979308c1852cb969168a","url":"/audio-research-portal/client/papers/2026-12-15/conference-778582bee9e029b4100fec62/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-318"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_318.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1YY96l19gr1lTSvo-IA71xxMp2SY5ZeQ6&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "43d61691d668296f6053845935231810a5786acd15a63270f98bfffa971b0a19"
paper_digest_api_reader_plan_sha256: "765db2e4dee6ae9ed3435901f8b22eb9e718c7eb88a3ac9d3a5612f239d43857"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "08d9bb0180c45446cca2aea7bded04342e99e94b9a7dc03d1c36583239e8abf3"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "76e78f73e6ac25d73aceebc45e19260a48fc8e3a568cd1ec4be2c8311f613453"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4453cd2c60a22341b9080bfa34da4b374196cfb0fb99b41e18ed531479ccecf4"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4ab914c25fe2b008376829c531c87411100941b7b5b662978c870dafc54986c1"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-post-production","label":"音乐后期制作"}]
paper_digest_primary_method: "对比学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "76263085fcd23a67d5aa6fd2a24ed6c8c49670aa05204377fa7d001dc66354c8"
paper_digest_publication_view_derivation_sha256: "85d64b3ce6bd13a13458d44375f36cb42eb20ede98e44de11292481b8197c77e"
paper_digest_publication_view_article_sha256: "78f1060ec13900dd5b48e784cdac74aeb1b9533dc4925e79fccc733d10171cb3"
---

# 📄 超越干声参考的相对效果表示学习

> 英文题目：*Beyond Dry References: Learning Relative Audio Effects Representations via Contrastive Distance Learning*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-318`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_318.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1YY96l19gr1lTSvo-IA71xxMp2SY5ZeQ6&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Xinlu Liu：Galaxy Audio Effect Team, Tencent Music Entertainment
- Huibin Lin：Galaxy Audio Effect Team, Tencent Music Entertainment
- Weixing Wei：Independent Researcher
- Zhenhai Yan：Galaxy Audio Effect Team, Tencent Music Entertainment

## 📌 核心摘要

**问题与瓶颈：** 智能音乐制作需要对均衡、压缩、混响与延迟等音频效果（Fx，指制作链中的处理变换）建模，任务输入为有序对 (x, Fx(x'; θ))，输出为刻画相对变换的嵌入以驱动风格迁移。现有主流路线学习绝对单输入编码 E(x) → z，依赖干声或近似干声基线，并以 Fx-Normalization 将带效果音频归一化到公共基线。该假设在物理上难以成立，因为每段录音必然携带麦克风、房间声学与前级处理痕迹，归一化只能近似并引入系统误差。数据层面迫使训练局限于 MUSDB18 与 MoisesDB 等干声多轨集，内容规模受限，且单输入范式仅支持效果叠加的单向建模，无法表示去混响等效果削减方向。

**核心思路与方法架构：** 与最接近的 Fx-Encoder++ 基线相比，RelFx（相对效果距离学习框架，用于从非干声对中推断共享变换）保留对数梅尔前端与 8 效果链，仅将绝对单输入改为双分支相对变换编码。沿一条 10 秒立体声 44.1 kHz 样本追踪，张量流为对数梅尔谱经权重共享的 6 级卷积骨干，在第 3 级 256 通道与第 5 级 1024 通道处经双向交叉注意力交换特征，再经全局池化得到 2048 维 eref 与 eproc。基础门控融合以可学习门 g 平衡差分项与绝对项，而反对称变体仅保留门控差分项并以相加输入保证门对输入顺序不变，投影经 2 层 MLP 到 128 维并做 L2 归一化，基座用 ReLU，双向变体用奇函数 tanh 以保持符号反转。训练使用同乐段内相邻非重叠片段对并以不同曲目构造正例，联合 NT-Xent 对比损失、间隔三元组损失与参数回归损失优化，推理则以嵌入损失梯度优化可微 DSP 链参数，全程为离线批量处理，未说明流式或冻结范围。

**关键实验与核心代价：** 在 MUSDB18 上每类乐器 100 个样本、以中值多分辨率 STFT 损失 Ld（越低越好 ↓）为指标时，RelFx（Standard）Avg 列报告为 1.388，Fx-Encoder++ 为 1.601，前者低于后者，原文报告该对照下平均相对改进为 13.3%，分乐器为鼓 16.7%、贝斯 16.2%、人声 12.5% 与 Other 7.9%。同训于 MoisesDB 数据时 RelFx Avg 列为 1.449，仍低于同条件下 Fx-Encoder++ 的 1.601，原文报告该对照下平均相对改进为 9.5%，说明收益不完全来自新增内部数据，两组改进不可互换归因。同一协议下 RelFx（Self-ref）为 1.399，略高于 Standard 的 1.388，而 Oracle 参考条件为 1.316 但因使用真值对而不可直接比较。消融显示完整模型 Ld 为 1.399，w/o cross-seg sampling 为 1.876，前者低于后者，而检索 R@1 下完整模型为 67.3，w/o cross-seg sampling 为 69.6，前者低于后者，检索提升但迁移大幅退化，作者解释为内容捷径，属作者推测而非独立因果验证。反对称变体 Bi-dir. Avg 为 1.389，与基座相当，且在鼓与人声子集上交换输入顺序的余弦相似度为 -0.998，接近理想 -1.0，而基座为 0.277，组合性质为 0.842 对 0.770。训练代价为 200 轮、4× NVIDIA L20 GPU 与有效批量 768，推理侧每样本 7 次随机重启至多 200 次迭代并早停，原文未测 RTF 或时延。

**适用边界与深读导览：** 结论成立前提是评测侧仍用 Fx-Normalization 对齐既有协议，而表示训练本身无需干声或归一化，覆盖 1 至 8 效果链的混合与分轨条件。论文明确承认未分离混合物内声源级效果，且未覆盖未见链顺序与真实制作链，内部 185.9 h 授权数据未开放，评测仅用 Ld 与 R@K 而无人工主观听测。演示页 <https://relative-fx.github.io> 可对照试听变换方向与基线差异，但本文不据此虚构听感。值得深读的是跨片段采样与动态调度如何抑制内容捷径、为何检索与迁移指标背离，以及有偏置线性层下符号反转如何近似保持。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 干录音假设为何在真实制作中难以成立

音频效果表示学习支撑自动混音与风格迁移等智能音乐制作任务，传统做法学习单信号绝对状态 \(E(x)\) 到 \(z\) 的映射，要求全库共享一致的效果基线即干声。本文把问题改写为相对变换编码，编码器输入为有序对 \((x, Fx(x'; θ))\)，其中 \(x\) 为参考片段，\(x'\) 为来源片段，\(θ\) 为已知效果变换，\(Fx(x'; θ)\) 为加效果后来源片段，输出 \(z\) 为 128 维归一化向量，后续送入对比损失并在评测中驱动可微效果链优化。前级处理痕迹使绝对基线难以统一，相对距离转而比较从当前声音到目标声音的变化，因而更贴近实际制作中的调整逻辑。

#### 绝对基线的困难与相对视角的来源

干声假设难以成立有三重原因。第一，真正未加工音频几乎不存在，每段录音都携带传声器、房间声学与前级处理痕迹，以效果归一化近似干声会引入系统误差。第二，对干声或近干声的依赖把训练局限于 MUSDB18 与 MoisesDB 等多轨数据，歌曲数量有限，制约数据驱动对比学习。第三，绝对单输入范式只支持向参考叠加效果的单向建模，描述静态信号状态，无法表示混响去除或效果消除等逆向变换。

混音工程师很少只用绝对状态思考，更多比较从当前声音到目标声音的相对距离。本文据此提出 RelFx，对一般含效果音频直接学习相对距离，\(x\) 与 \(x'\) 取自同一乐段相邻且不重叠片段，无需干声或归一化，特殊情形取 \(x' = x\) 即波形对齐。训练时正例为不同内容施加同一 \(θ\)，负例采用独立采样配置，从构造上迫使表示摆脱内容捷径。同一乐段相邻片段内容相近而波形并不重合，既保留音乐上下文关联，又避免逐采样点对齐带来的内容捷径。

#### 跨内容一致性的距离表述与使用边界

学习目标用嵌入空间距离 \(d(·, ·)\) 表述，同一变换在不同音乐内容上应满足 \(d(z_{a}(θ), z_{b}(θ))\) 远小于 \(d(z_{a}(θ), z_{c}(θ'))\)，其中 \(θ ≠ θ'\) 且观测内容不同。评测据此检验同一变换跨内容的一致性，作为内容鲁棒性的证据。训练期有序对均为从参考指向加效果的前向，交换顺序的反向关系留待反对称变体单独评估，而非训练期反向采样。该距离约束只要求同变换相近而异变换远离，不预设绝对状态的数值中心。

该表述把效果建模从静态状态比较转为变换比较，同一 \(θ\) 在不同歌曲与乐段上应得到相近嵌入，不同 \(θ\) 则应拉开距离。表示训练因此可使用含效果的一般音频集合，不必要求干声多轨，而评测阶段为对齐已有协议才在目标侧使用归一化，两阶段的数据要求并不相同。训练音频包括 6,447 条混音轨与 MoisesDB 中 2,585 条分轨，分别对应 2,681 首歌曲共 185.9 小时与 240 首歌曲共 156.4 小时，采样为 10 秒立体声片段并按歌曲编号划分训练与验证。

双分支编码器为该目标提供结构支撑，两路共享权重以保证同一表示空间，并在中层交换对方中间特征以显式比较差异。前端沿用已有协议，将两路输入转为对数梅尔频谱，傅里叶点数为 2048 且跳长为 512，取 64 个梅尔滤波器组并归一化至负 1 到 1。主干为 6 级卷积结构，通道数为 64、128、256、512、1024 与 2048，在第 3 级与第 5 级后插入双向交叉注意力，以残差系数 0.1 保留主干特征。融合阶段以可学习门控平衡相对变化与已加工信号自身信息，投影后得到 128 维归一化表示用于对比与回归。

### 相对距离对比学习与双分支总览

RelFx 采用双分支孪生编码器加交叉注意力与差分门控融合，从参考片段与内容相关加效果片段推断共享变换。每个训练项采样两条不同音轨 \(q ∈ {a, b}\)，每轨取一对非重叠片段 \((x_{q}, x'_{q})\) 与一个效果配置 \(θ\)，编码 \(z_{q}(θ) = E(x_{q}, Fx(x'_{q}; θ))\)，\((z_{a}(θ), z_{b}(θ))\) 为正例，负例使用不同配置 \(θ'\)。全混音时两轨来自不同歌曲，MoisesDB 时可为同歌不同分轨。

要看清正例如何在不同内容上共享同一变换、负例如何采用独立配置，以及跨段采样如何实现内容与效果解耦，可对照下方对比学习框架示意中三行输入与吸引排斥箭头。

[![原论文 Figure 1：Illustration of our contrastive learning framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0ccea87ef81a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0ccea87ef81a/figure-1.png)

*论文图 1：对比学习框架示意：相同变换在不同内容上吸引，不同配置相互排斥（原论文 Figure 1）。*

该示意自上而下排列三组有序对。最上行 \(A\) 与浅蓝 \(Fx(A', θ_{2})\)，中行 \(A\) 与橙色 \(Fx(A', θ_{1})\)，下行浅橙 \(B\) 与深橙 \(Fx(B', θ_{1})\)，每组各经一个梯形编码器得到右侧竖条嵌入。中行与下行共享 \(θ_{1}\) 但内容为 \(A\) 与 \(B\)，二者之间绿色双向箭头标注吸引。上行配置为 \(θ_{2}\)，与另两组之间红色双向箭头标注排斥，颜色区分效果配置而非内容本身。

同一观测内 \((x_{q}, x'_{q})\) 取自一个结构段如主歌的相邻不重叠片段，保留相关音乐语境但无逐采样对齐，既保留波形变化又共享内容，正例观测则来自独立采样音轨。这种跨段采样在观测内抑制内容捷径，在观测间保留效果一致性，全混音片段的主歌副歌由音乐结构分析确定，后续相似度分析为该选择提供依据。

### 孪生主干、交叉注意力与差分门控融合

#### 前端、主干与交互

为兼容评测协议，前端沿用 Fx-Encoder++ 设计，两路输入均经短时傅里叶变换转对数梅尔谱，参数为点数 2048 与跳长 512，64 个梅尔滤波器覆盖 50–18,000 Hz，对数压缩后归一化至负 1 至 1。主干为 CNN14 风格 6 卷积阶段，通道维度为 64、128、256、512、1,024、2,048，两分支共享全部权重，保证两信号处于同一表示空间。

要追踪信号自频谱经两分支汇合为 128 维向量的完整路径，可对照下方架构图中虚线框内外模块与自上而下箭头，重点看卷积块、交叉注意力块与融合投影的先后关系。

[![原论文 Figure 2：RelFx architecture. Weight-shared CNN branches exchange features through bidirectional…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2159baef628a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2159baef628a/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页，本文讨论 Figure 2（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：双分支孪生架构：权重共享卷积经双向交叉注意力后差分门控融合（原论文 Figure 2）。*

该架构顶部为两路频谱入口，浅蓝虚线框内左右各三块蓝色卷积块，中间由两块橙色交叉注意力块上下交替连接，体现双向特征交换。框外下方左右各一路全局池化汇入深蓝差分门控融合，再经白色投影头输出底部标注的 128 维向量供对比学习，所有箭头均自上而下，左右对称对应权重共享结构。

#### 一秒贯穿例子与双融合变体

教学例子取 1 秒 44.1 kHz 立体声片段，约 44,100 个采样点每通道，按跳长 512 估算每秒约 86 帧，原文未披露边界补帧与取整方式，帧数以实现为准。两路各得约 86 × 64 对数梅尔时频图，经 6 阶段通道扩张，在第 3 阶段 256 通道与第 5 阶段 1,024 通道后各经一次 4 头 4 倍空间池化、残差系数 0.1 的双向交叉注意力，全局池化后得两路 2,048 维向量，原文未披露各阶段时频下采样倍数与池化后空间尺寸。

基础融合以可学习门控平衡相对变化与绝对信号，差分项捕捉效果引起变化，绝对项保留加效果信号内容音色，门控由拼接经 S 状函数得到，随效果类型自适应加权。双向兼容变体把门控输入改为逐元相加使门控对输入顺序不变，仅保留差分项，交换两分支嵌入即变号，构造上反对称。投影为两层多层感知机至 128 维并做归一化，基础用整流线性单元，双向变体改用奇函数双曲正切保持变号，但线性偏置与归一化使最终反对称仅为近似，需实测验证。

### 跨段采样依据、效果链与联合损失

#### 数据、效果链与采样

表示训练使用两类音频。一为授权内部混音 6,447 轨，共 2,681 首，185.9 h。二为 MoisesDB 2,585 个分轨，共 240 首，156.4 h。训练采样 10 秒立体声片段，采样率 44.1 kHz，与数字信号处理链及评测协议一致，全混音片段取自主歌与副歌并经结构分析定位。训练与验证按歌曲编号以 85% 与 15% 划分，固定划分种子为 42，MoisesDB 采样要求不低于 70% 非静音帧，稀疏区丢弃，相等时按保留处理。

效果链沿用 Fx-Encoder++ 的 8 顺序效果，含均衡、失真、多段压缩、增益、立体声展宽、限幅、延迟与混响，共 72 个连续参数与 8 个二值激活开关。每批随机打乱效果顺序，每效果以动态概率激活，每轮结束按该效果参数回归损失均值重归一化，残差大者下轮采样更频繁。全部概率钳位于 0.3 至 0.8 内，初值均匀，全程更新，相等取边界值，避免单效果主导并保持多样性。

#### 相似度证据与联合损失

为理解为何取同段相邻而非跨段或跨歌，可看下方内容相似度精简表，同段相邻与主歌副歌子条件的均值、中值与高相似占比差异直接支撑采样选择。

| Cond. | Pairing Strategy | #Pairs | Mean | Median | ≥0.9 (%) |
| --- | --- | --- | --- | --- | --- |
| A | Same song, same section, adjacent clips | 6,980 | 0.938 | 0.960 | 82.61 |
|  | – verse only | 1,788 | 0.956 | 0.965 | 94.57 |
|  | – chorus only | 3,015 | 0.954 | 0.967 | 91.34 |

本精简表保留表头与 3 行数据。条件 A 同歌同段相邻片段共 6,980 对，均值 0.938，中值 0.960，不低于 0.9 占比 82.61%。主歌子集 1,788 对，均值 0.956，中值 0.965，占比 94.57%。副歌子集 3,015 对，均值 0.954，中值 0.967，占比 91.34%。三行说明近段内容相近但保留波形变化。正文另报同段非相邻均值不低于 0.918、跨段 0.783 至 0.838、跨歌 0.684，原文完整 Table 1 本精简表未列出，共同支持同段近段采样兼顾变化与相关。

联合损失由对比项、三元组项与参数回归项组成，权重分别取 0.5、0.5 与 0.3，温度系数取 0.15，间隔取 0.3，全消融固定。对数几率以余弦相似度除以温度系数得到，改进型归一化指数交叉熵把正对数几率在分母计两次，三元组以余弦距离显式间隔对抗内容匹配负例，参数回归仅在激活效果上计算掩蔽均方误差并加权二值交叉熵。优化用 AdamW，共 200 轮，有效批量 768，前端与效果链无可训参数，编码器、融合、投影与辅助头参与更新。

### 风格迁移主结果与三种推理时优化配置

#### 评测协议与推理时优化流程

主任务为嵌入引导的效果风格迁移，沿用 Fx-Encoder++ 设定，以参考音频目标效果指导可微效果链梯度优化，从干净源信号恢复参考处理。每样本 7 次随机重启，用 Adam 学习率 0.01 余弦退火，最多 200 次迭代，早停耐心 50 次，保留嵌入损失最低的重启。报告 MUSDB18 上每乐器 100 样本的中值多分辨率短时傅里叶变换损失，越低越好，每方法样本相同。这些样本仅为对齐协议做效果归一化，表示训练本身无需归一化。检索作为辅助，以 500 候选按余弦相似度排序，报告不同 K 下召回，主指标仍为上述损失。

要区分单输入与双输入在优化时嵌入如何参与梯度回传，可对照下方左右 2 流程与下方配置表，重点看可微数字信号处理的位置与有序对组合。

[![原论文 Figure 3：ITO pipelines for Fx style transfer. Both paradigms optimize the effect-chain parameters θ of a…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0ccea87ef81a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0ccea87ef81a/figure-3.png)

*论文图 3：推理时优化流程：单输入与双输入编码器经嵌入损失优化可微效果参数（原论文 Figure 3）。*

左半单输入流程中第一个输入经可微数字信号处理再经单输入编码器得到待优化嵌入，第二个输入直接经另一单输入编码器得到参考嵌入，下方嵌入损失以红色虚线梯度回传至可微链，下方仅列一种标准配置。右半双输入流程中第一与经可微链的第二输入共入双输入编码器得到待优化嵌入，第三与第四输入共入另一同结构编码器得到参考嵌入，同样回传优化，两侧嵌入均为 128 维。

右半下方三行分别定义自参考为候选对对照双处理参考对，标准为源与候选对对照源与处理对，Oracle 为源与候选对照真值源与处理对。其中 Oracle 用真值对作目标，属 Oracle 参考条件不可直接比较。自参考以处理后参考构造恒等目标，标准以源为共享锚点，三者有序对不可互换。

#### 跨乐器主表与条件区分

下表为中值损失按鼓、贝斯、人声、其他与平均列出，需严格区分训练数据源与推理配置，平均相对改进不可跨条件混用。

| Model | Drums | Bass | Vocals | Other | Avg |
| --- | --- | --- | --- | --- | --- |
| CLAP [22] | 1.730 | 1.390 | 1.792 | 1.662 | 1.644 |
| VGGish [23] | 1.919 | 1.617 | 1.818 | 1.780 | 1.784 |
| AFx-Rep [7] | 1.551 | 1.434 | 1.589 | 1.492 | 1.517 |
| Fx-Encoder++ [1] | 1.684 | 1.445 | 1.693 | 1.583 | 1.601 |
| RelFx (MoisesDB) | 1.559 | 1.202 | 1.600 | 1.436 | 1.449 |
| RelFx (Self-ref) | 1.385 | 1.269 | 1.538 | 1.404 | 1.399 |
| RelFx (Standard) | 1.403 | 1.211 | 1.482 | 1.458 | 1.388 |
| RelFx (Bi-dir.) | 1.522 | 1.204 | 1.430 | 1.400 | 1.389 |
| RelFx (Oracle)† | 1.355 | 1.169 | 1.415 | 1.326 | 1.316 |

非 Oracle 参考中标准配置平均为 1.388，对照 Fx-Encoder++ 的 1.601，平均相对改进 13.3%，分乐器为鼓 1.403 对照 1.684 改进 16.7%、贝斯 1.211 对照 1.445 改进 16.2%、人声 1.482 对照 1.693 改进 12.5%、其他 1.458 对照 1.583 改进 7.9%，4 类一致占优。同训于 MoisesDB 的 RelFx 平均为 1.449，对照同一 1.601 平均相对改进 9.5%，说明增益并非仅靠新增训练数据，前者对应标准配置，后者对应同数据条件，二者不可混同。

其余对照中，自参考平均 1.399 略高于标准的 1.388，Oracle 参考平均 1.316 最好但不可直接比较，双向变体平均 1.389 与基础相当。通用表示 CLAP 平均 1.644 与 VGGish 平均 1.784 最差，AFx-Rep 平均 1.517 在鼓 1.551 具竞争力但人声与其他落后。此处损失先对每乐器 100 样本取中值再跨 4 类取宏平均，不同于逐样本合并，检索则在不同效果数量上跨乐器平均召回，二者口径不同。

### 消融中检索与迁移的背离

消融同时报告混合级检索与风格迁移，前者在 1 至 8 效果链上跨四乐器平均召回，越高越好，后者在自参考推理配置下跨四乐器平均中值损失，越低越好，原文以后者更能反映真实性能。所有消融均训练 200 轮且条件相同，仅去除指定组件。检索按余弦相似度排序，融合则由差分门控产生嵌入，二者分工不同，前者为排序度量，后者为表示构造。

下表逐行给出完整模型与 5 种去除配置的 R@1、R@5、R@10 与损失，可直接比较检索上升而迁移下降的背离组。

| Configuration | R@1↑ | R@5↑ | R@10↑ | Ld ↓ |
| --- | --- | --- | --- | --- |
| Full model | 67.3 | 79.2 | 83.7 | 1.399 |
| w/o cross-attention | 65.6 | 78.2 | 82.8 | 1.392 |
| w/o cross-seg sampling | 69.6 | 80.2 | 83.9 | 1.876 |
| w/o param regression | 70.4 | 81.7 | 85.5 | 1.437 |
| w/o dynamic Fx prob | 71.7 | 79.8 | 83.3 | 1.465 |
| Single-branch | 46.1 | 62.6 | 68.8 | 1.457 |

完整模型 R@1 为 67.3，R@5 为 79.2，R@10 为 83.7，损失为 1.399。去除交叉注意力后为 65.6、78.2、82.8 与 1.392，R@1 下降 1.7 个百分点而损失略优。去除跨段采样后为 69.6、80.2、83.9 与 1.876，R@1 上升 2.3 个百分点但损失恶化约 34%。去除参数回归后为 70.4、81.7、85.5 与 1.437，去除动态概率后为 71.7、79.8、83.3 与 1.465，单分支为 46.1、62.6、68.8 与 1.457。

三组去除跨段采样、参数回归与动态调度均出现检索上升而迁移下降，说明检索准确率单独不足以作为效果表示的唯一度量。交叉注意力利于粗粒度检索但对迁移非必需，动态调度通过加权欠学习效果保证均衡估计，单分支退回绝对编码范式，R@1 下降 21.2 个百分点且损失上升 4.1%，证实双分支相对建模优势。缺失对照在于未单独分离门控中相对项与绝对项的贡献。

### 假设边界、未验证条件与复现前提

RelFx 建模整体变换，不分离混合中各声源各自效果，未验证部署条件包括未见链顺序与真实制作链，原文明确留待未来工作。乐器层面虽在 MUSDB18 四类上报告风格迁移，但跨乐器系统鲁棒性留待未来，歌曲划分已按编号不重叠。评测未含人工听测的 MOS（主观评分）与听众数置信区间，仅以中值损失与检索召回为据，失效案例与方差未展开。所给材料未见附录，复现与核查以正文披露的协议与数值为准。

表示学习阶段以有序对为输入学习跨内容一致的变换距离，训练共进行 200 轮，有效批量为 768，优化器采用 AdamW 并配合预热与余弦退火，效果链包含 8 类效果与 72 个连续参数及 8 个开关，激活概率钳制在 0.3 至 0.8 之间，对比温度为 0.15 而三元组间隔为 0.3，推理阶段则固定编码器并以嵌入损失优化可微效果链参数，两阶段分工不同。

#### 双向编码的反对称与组合一致性

方向感知方面，在同一划分与同一余弦指标下，RelFx 基础模型交换输入顺序余弦为正，双向变体在鼓与人声子集上反对称余弦均为负 0.998，平均亦为负 0.998，明显区别于基础模型在同一划分与同一指标下的正 0.273、正 0.281 与平均正 0.277。组合一致性上，在同一划分与同一余弦指标下，双向变体在鼓上为 0.849，在人声上为 0.834，平均为 0.842，高于基础模型在同一划分下的 0.798、0.742 与平均 0.770。损失越低越好，双向变体平均损失为 1.389，与基础标准配置的 1.388 相当，结构约束未牺牲精度。

训练期均为前向有序对，反向仅作结构评估，不做反向采样训练。该评估在 MUSDB18 鼓与人声子集上各取 100 组三元组，分别检验交换顺序是否变号与两段变换相加是否接近直接变换。双向变体以差分项变号与门控不变实现反对称构造，并以奇函数投影保持变号性质经归一化基本保留，最终嵌入仍接近负 1，而基础模型不具该约束故呈正相关。训练目标学习跨内容一致的变换距离，推理方向则用嵌入损失优化可微效果链参数，两者分工不同，不可混淆。

#### 复现边界与逐组取舍

在同一划分与同一中值损失指标下，RelFx 标准配置对 Fx-Encoder++ 逐组比较，鼓为 1.403 对 1.684，贝斯为 1.211 对 1.445，人声为 1.482 对 1.693，其他为 1.458 对 1.583，平均为 1.388 对 1.601，四组均占优且平均相对改进为 13.3%。同为 MoisesDB 训练时，RelFx 对 Fx-Encoder++ 平均为 1.449 对 1.601，相对改进为 9.5%，说明增益不只来自新增混合音频。自行参考与标准参考的平均分别为 1.399 与 1.388，Oracle / 理论上限条件为 1.316，仅作不可比的上限参照。

复现前提上，表示训练无需干声，可用含效果音频，评测为对齐协议才用归一化。风格迁移以中值多分辨率频谱损失为据越低越好，每类乐器取 100 个样本并以 7 次随机重启取最优，检索则以余弦相似度在 500 个候选中取前列命中为据越高越好，两类指标不可互换。原文给出示例与代码网址，实际可达性与代码权重数据覆盖以实际页面为准。所给材料未见附录，缺失超参不可按惯例补。

综合看，相对距离建模更贴近从当前声音到目标声音的工程思维，在标准 Fx-Encoder++ MUSDB18 协议下四类风格迁移一致占优，同数据条件仍有 9.5% 平均改进，完整数据下标准配置达 13.3%。反对称变体以近似变号统一双向变换，为加效果与去效果提供同一方向感知表示。选型上重迁移选基础或双向均可，重粗检索需权衡跨段采样与辅助损失的取舍，融合阶段的门控取舍与检索阶段的余弦排序作用不同，部署前应在真实链与主观听感上补测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 44.1 kHz，10 秒立体声片段，短时傅里叶变换点数 2048，跳长 512，64 个梅尔滤波器覆盖 50–18,000 Hz，对数压缩归一化至负 1 至 1，码率与前瞻延迟及实时系数原文未披露
- **训练与评测数据**：训练用授权内部混音 6,447 轨共 2,681 首 185.9 h 与 MoisesDB 2,585 个分轨共 240 首 156.4 h，全混音取主歌副歌结构段，歌曲编号 85 百分之与 15 百分之划分种子 42，MoisesDB 要求不低于 70 百分之非静音帧，评测用 MUSDB18 每乐器 100 样本
- **算力与训练耗时**：训练用 4 张 NVIDIA L20，每卡批量 48 累积 4 步有效批量 768，共 200 轮，推理时优化硬件原文未披露，优化用 Adam 学习率 0.01 余弦退火最多 200 次迭代早停耐心 50 次每样本 7 重启
- **核心超参数与配置**：优化器 AdamW 学习率 0.0005 权重衰减 0.00001，10 轮线性预热余弦退火至 0.000001，对比温度 0.15 三元组间隔 0.3 权重 0.5 与 0.5 及 0.3，交叉注意力 4 头 4 倍池化残差 0.1，主干通道 64 至 2,048，投影 128 维，概率钳位 0.3 至 0.8
- **推理速度与部署开销**：嵌入为 128 维归一化向量，推理时每样本 7 重启最多 200 次迭代早停 50 次保留最低损失，实时系数延迟吞吐显存与参数量原文未披露
- **开源产物与协议状态**：原文给出示例与代码网址，实际可达性与代码权重数据覆盖以实际页面为准，原文未披露可直接运行条件
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：RelFx(Standard)在 MUSDB18 四子组 Ld 均低于 Fx-Encoder++，Avg1.388 对 1.601 平均改进 13.3%，同数据 MoisesDB 对照 1.449 对 1.601 仍改进 9.5% 证明收益不完全来自新增数据。

- 核心优势：反对称 Bi-dir.变体 Avg1.389 与基座 1.388 基本持平，鼓与人声交换顺序余弦 -0.998 接近理想 -1.0 远优于基座 0.277，组合 0.842 对 0.770 且人声等子集更优。

- 主要短板：完整模型检索 R@1 为 67.3 低于 w/o cross-seg sampling 的 69.6 等多个消融，而迁移 Ld1.399 远优于 1.876，且 w/o cross-attention 的 Ld1.392 略优于完整的 1.399，内容捷径解释属作者推测；未分离声源级效果、未覆盖未见链顺序与真实制作链、无人工主观听测且未报告置信区间。

- 主要短板：内部 185.9h 授权数据未开放且论文未提及模型权重，未发现可验证官方 HTTPS 资源 URL，限制完整复现，仅演示页提及音频示例与代码可得声明。

- 主要短板：全程为离线批量处理未说明流式或冻结范围，推理每样本 7 次随机重启至多 200 次迭代早停开销大，原文未测 RTF 或时延与硬件规格。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
