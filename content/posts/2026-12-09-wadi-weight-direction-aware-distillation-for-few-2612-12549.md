---
title: "WaDi: Weight Direction-aware Distillation for Few-step Visual Generation"
date: 2026-12-09
draft: false
tags: [视频生成, 音视频生成, 知识蒸馏, 扩散模型]
categories: [论文速递]
description: "论文发现由多步教师到一步或四步学生的权重变化几乎全部集中在方向上，据此提出只学习低秩旋转角度的适配器 LoRaD 并融入变分分数蒸馏得到 WaDi，在 COCO 一步图像与 Wan2.1 四步视频上以约 10% 与约 20% 可训练参数取得同期最优总分，代价是训练期需重构完整旋转矩阵而显存高于同规模低秩适配。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12549"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只转方向不改范数的扩散蒸馏：WaDi 与低秩旋转适配器"
paper_digest_original_title: "WaDi: Weight Direction-aware Distillation for Few-step Visual Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12549v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12549v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12549v1.pdf"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.diffusion","label":"扩散模型"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文发现由多步教师到一步或四步学生的权重变化几乎全部集中在方向上，据此提出只学习低秩旋转角度的适配器 LoRaD 并融入变分分数蒸馏得到 WaDi，在 COCO 一步图像与 Wan2.1 四步视频上以约 10% 与约 20% 可训练参数取得同期最优总分，代价是训练期需重构完整旋转矩阵而显存高于同规模低秩适配。"
paper_digest_reader_sections: [{"heading":"多步扩散太慢，一步与四步蒸馏卡在哪里","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"变分分数蒸馏的三模型分工与权重方向蒸馏总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"低秩旋转只转方向不改范数，参数如何做到更少","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"一步图像与四步视频的最优总分在何种口径下成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"适配器类型、秩配置与收敛速度的归因","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"显存代价、未验证范围与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lei Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dong Xiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Senmao Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yunlong Xi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yudong Zhu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ming-Ming Cheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yaxing Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jian Yang"}]
paper_digest_abstract_sha256: "a771f6dcdab9300a933b993e8a4403fc19faaa0d30502fffd7cb50202cf21d9b"
paper_digest_sidecars: {"citation.bib":{"sha256":"359957a5e1328a85ee8befe101a6fdd48ffc34b4a03160fb25b3c383d78a68ba","url":"/audio-research-portal/client/papers/2026-12-09/2612-12549/citation.bib"},"citation.json":{"sha256":"227baef3df4c264f72f7037732121ac9004506da0a30b3a69fa0bd7fc52758da","url":"/audio-research-portal/client/papers/2026-12-09/2612-12549/citation.json"},"citation.ris":{"sha256":"55b0208eeb06be2cc42e3f072622cfa6b3ea55f8f8df79318fb618a868996e9f","url":"/audio-research-portal/client/papers/2026-12-09/2612-12549/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"45996cf03b35e675bd4b57d1af113f0a6fe048b8007a4b614ff9f4e40497835f","url":"/audio-research-portal/client/papers/2026-12-09/2612-12549/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a8d92fbefc9471896ac5d81680c018dc7de3e5e59b90418e750118898ff4f171"
paper_digest_api_reader_plan_sha256: "e0166d371073c1f4407b1ab5ba754fe7bc1db440dbbac7197fe4badc4fdba415"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c1d9b1d8b98f07f13f34d533b4dcfab7ce755f35cfc245aee885e52b8e8dd382"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "d864a7fd2c005f3524e432dae969e7a73f91fc6e9b7f22e3a8ab14a9ac9ae4a9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0e24b5ea436f2fdc566d3adcd0129c324fbfab973d24114be98bb622519d2635"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fecea84072c6fdaa30ff79b47a38ef8975874e165a17ec83012af6940e9ef687"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 只转方向不改范数的扩散蒸馏：WaDi 与低秩旋转适配器

> 英文题目：*[WaDi: Weight Direction-aware Distillation for Few-step Visual Generation](https://arxiv.org/abs/2612.12549v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)；[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 8.1/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 3.8/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Lei Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Dong Xiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Senmao Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Yunlong Xi：机构信息未能在本次解析中与作者逐人可靠绑定
- Yudong Zhu：机构信息未能在本次解析中与作者逐人可靠绑定
- Ming-Ming Cheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Yaxing Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Jian Yang：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 扩散模型依赖数十步迭代去噪以生成高保真图像与视频，单步或 4 步推理虽可大幅提速却常伴随质量崩塌。本文以文本到图像与文本到视频为对象，输入为文本提示与高斯噪声，输出为单步图像或 4 步视频，教师为 SD 1.5、SD 2.1、PixArt-α、Wan2.1 与 MiniMax-H3-33B 等多步模型。现有蒸馏多采用全量微调或低秩适配同时更新权重范数与方向，耦合优化使训练缓慢且参数开销大。作者将权重按列分解为范数向量与方向矩阵后发现，蒸馏中方向变化远超范数变化且呈低秩结构，而替换范数对生成影响很小、替换方向则严重退化，表明方向是蒸馏的关键因素。

**核心思路与方法架构：** 与变分分数蒸馏加低秩适配基线相比，实质增量是将可学习更新限制在预训练权重的正交旋转上，并以低秩角度矩阵参数化，冻结原始范数以解耦优化。沿单条提示追踪，提示与初始噪声输入少步生成器，经 U-Net 或 DiT 前向得到隐变量，再经解码器输出图像或视频片段，冻结教师与可训练伪造模型对加噪隐变量打分并回传梯度。低秩方向旋转将偶数维空间拆为多个二维子空间并施加 2×2 旋转，角度矩阵分解为两个低秩因子，学生取大秩而伪造模型取小秩并交替优化。LoRaD 仅作用于线性层的前馈、时间嵌入投影、投影层与 Q、K、V、输出层，卷积层保持冻结，初始化取零旋转以保证起始等同于教师。

**关键实验与核心代价：** 在 COCO 2014 零样本评测中，SD 1.5 骨干下 WaDi 的 FID 为 10.79，低于同表 DMD 的 11.49，CLIP 分数为 0.31，与 DMD 的 0.32 基本持平。在 Wan2.1-1.3B 双向 4 步评测中，WaDi 的 VBench Total 分数为 84.62，Quality 分数为 85.80，同列最高，但 Semantic 分数为 79.87，低于 AnyFlow 的 81.20。在 MiniMax-H3-33B 的 VideoGen-Eval 4 步评测中，WaDi 的 Total 分数为 83.25，为同表最高，但动态程度为 66.67，低于 FastH3 的 77.00。主导消融显示秩从 256 增至 512 时 FID 回升且 Total 回落，呈现过拟合。代价方面，SD 1.5 蒸馏耗时为 2.1 个 A100 天，推理延迟与同类单步方法一致，但前向重构使内存高于 LoRA。

**适用边界与深读导览：** 结论成立依赖于学生以教师权重初始化且冻结原始范数、LoRaD 仅旋转线性层偶数维权重的设定，对卷积层、奇数维或需大幅改变范数的场景未经验证，在语义对齐、动态程度与 HPSv2 平均分等维度上未取得领先。下文值得重点核查的是方向主导假设在因果视频与音视频联合蒸馏中是否依然成立，以及学生与伪造模型的秩配置如何共同决定保真度与多样性的权衡。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/gudaochangsheng/WaDi> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多步扩散太慢，一步与四步蒸馏卡在哪里

#### 蒸馏任务与生成设置

扩散模型依靠几十步迭代去噪才能得到高质量图像与视频，部署时计算量与等待时间都很高。近期工作把几十步教师压缩为一步图像生成器或四步视频生成器，常用做法是全量微调或低秩适配器同时更新全部权重。这类耦合更新把范数与方向绑在一起优化，在实践中收敛偏慢且容易不稳定，也给有限参数预算带来额外负担。

从任务定义看，输入是文本提示 \(\boldsymbol{c}\) 与初始高斯噪声 \(\boldsymbol{z}_{\mathrm{init}}\)，输出是潜空间解码后的图像或视频 \(\boldsymbol{z}_{0}\)。图像取去噪步数 \(K = 1\)，视频取 \(K = 4\)，视频又分双向一次看清全序列与因果按块先后生成两种设置。学生与教师共享 U-Net 或 DiT 结构并以教师权重初始化，蒸馏目标是让极少步的输出分布贴近教师分布，评测沿用 COCO、VBench 与 VideoGen-Eval 的既定提示与采样步数。

#### 权重体检与因果验证

论文先对权重本身做体检，把每个权重矩阵拆为列范数与归一化方向两部分。对 SD 1.5 与 PixArt-α 等骨干而言，由多步教师到一步学生的范数平均变化仅为 0.1% 量级，标准差约为 0.2%，而方向平均变化达到 2.2%，标准差约为 2.1%，分别约为范数的 22 倍与 10 倍。对教师与学生差的方向残差矩阵做奇异值分解，保留前 30% 奇异值即可保留约 93% 能量，说明方向变化是结构化的低秩变化。

仅看统计还不够，论文做了替换干预来验证因果。把一步模型的范数换回多步教师的范数，生成质量几乎不变，DMD2 上 FID 只上升 0.7，CLIP 分数不变。把方向换回教师的方向，生成质量急剧恶化，DMD2 上 FID 上升 241.3，CLIP 下降 0.18。视频侧在 Wan2.1 与 MiniMax-H3 上同样观察到方向主导的变化，说明这不是某个图像骨干的偶然现象，而是蒸馏中更具共性的结构特征。

#### 耦合更新的不足与旋转思路

已有全量微调与低秩适配器的问题在于，它们用同一组增量同时改变范数与方向。既然实测中范数几乎不动而方向大幅转动，耦合更新就给优化增加了不必要的自由度。论文据此提出只在方向子空间内学习的思路，冻结原始范数，只学习旋转角度，从而把参数量与优化焦点都放在真正变化的部分。低秩旋转仅作用于线性层，覆盖前馈层、时间投影层、投影层与注意力中的查询、键、值及输出层，卷积层不在主要路径内。

在变分分数蒸馏框架下，教师模型保持冻结以提供真实分布，辅助分数模型跟踪学生分布，学生生成器负责极少步采样，三者分工明确。低秩旋转以零矩阵初始化低秩因子中的前者并以 Xavier 初始化后者，使训练起点不旋转教师方向，保持与教师一致。图像蒸馏使用 JourneyDB 中 1.4M 条提示，视频蒸馏使用 VidProM 中 32K 条提示，优化器采用 AdamW，图像与视频的分类器无关引导系数分别取 1.5 与 5.0，从而保证比较条件一致。

### 变分分数蒸馏的三模型分工与权重方向蒸馏总览

变分分数蒸馏维护三个角色，预训练扩散模型作为真实模型 \(\epsilon_{\psi}\) 保持冻结，可训练伪模型 \(\epsilon_{\phi}\) 用于拟合学生当前输出分布，少步生成器 \(G_{\lambda}\) 负责由噪声一次或分次合成样本。训练时交替更新伪模型与生成器，伪模型用均方误差学习加噪样本的噪声，生成器沿真实模型与伪模型之差的方向调整输出。

生成器更新的计算目标可写为真实分数与伪分数之差加权后对生成参数求导的形式，其中 \(\omega(t)\) 为随时间变化的权重，\(t\) 为扩散时刻，\(\boldsymbol{c}\) 为文本条件。

\[\begin{aligned} \displaystyle\nabla_{\lambda}\mathcal{L}_{{\text{vsd}}} \displaystyle=\mathbb{E}_{t,\epsilon,\boldsymbol{c}}\Bigl[\omega(t)\left(\epsilon_{\psi}(\boldsymbol{z}_{t},\boldsymbol{c},t)\right. \\ \displaystyle\left.-\,\epsilon_{\phi}(\boldsymbol{z}_{t},\boldsymbol{c},t)\right)\frac{\partial G_{\lambda}(\boldsymbol{z}_{\mathrm{init}},\boldsymbol{c})}{\partial\lambda}\Bigr], \end{aligned}\]

该式的物理直觉是把两个分数模型的差看作分布差异的指针，差值大说明学生在该噪声水平下偏离真实分布较远，生成器就沿指针方向多走一步。极端情形下若伪模型已完全跟踪学生分布而真实模型与之重合，括号内为零则梯度消失，训练达到不动点。若伪模型滞后太多，指针就会系统性偏置，生成器会被推向错误方向，因此伪模型需要足够容量紧跟学生。梯度经由生成样本 \(\boldsymbol{z}_{0}\) 回传，直接改变生成器的权重方向。

WaDi 把上述思想限定在方向子空间内，生成器使用大秩角度矩阵 \(\Theta^{l}\) 以充分贴近教师分布，伪模型使用小秩角度矩阵 \(\Theta^{s}\) 以跟踪学生分布。两者都在冻结预训练权重的基础上只旋转方向，交替优化 \(\lambda_{\Theta^{l}}\) 与 \(\phi_{\Theta^{s}}\)。其生成器目标只是把原生成器参数替换为方向旋转后的参数，伪模型目标同样只是均方误差中的参数替换。

\[\begin{aligned} \displaystyle\nabla_{\lambda_{\Theta^{l}}}\mathcal{L}_{\mathrm{wadi}} \displaystyle=\mathbb{E}_{t,\epsilon,\boldsymbol{c}}\Bigl[\omega(t)\bigl(\epsilon_{\psi}(\boldsymbol{z}_{t},\boldsymbol{c},t) \\ \displaystyle-\,\epsilon_{\phi_{\Theta^{s}}}(\boldsymbol{z}_{t},\boldsymbol{c},t)\bigr)\,\frac{\partial G_{\lambda_{\Theta^{l}}}(\boldsymbol{z}_{\mathrm{init}},\boldsymbol{c})}{\partial\lambda_{\Theta^{l}}}\Bigr]. \end{aligned}\]

该式与上一式形式一致，只是求导对象变为旋转角度对应的低秩因子。当学生秩取得较大而伪模型秩取得较小时，学生有足够自由度逼近教师，伪模型则起到平滑跟踪作用。若伪模型秩过小，跟踪会欠拟合而指针抖动。若学生秩过大，则容易记住训练提示而泛化变差。下游更新只改变角度矩阵 \(A\) 与 \(B\)，冻结的原始权重不参与梯度更新。

下图左侧展示如何由冻结权重切分奇偶行并施加可学习旋转，右侧展示生成器合成图像或视频后分别送入伪模型与真实模型计算两类损失的闭环，图中蓝色为冻结部分，黄色为可训练部分。

[![原论文 Fig. 5：(Left) Detailed architecture of the Low-rank Rotation of weight Direction (LoRaD) module.](https://arxiv.org/html/2612.12549v1/DKD-cropped1.png)](https://arxiv.org/html/2612.12549v1/DKD-cropped1.png)

*论文图 5：左为低秩旋转适配器切分奇偶行并学习旋转角，右为三模型变分蒸馏流程（原论文 Fig. 5）。*

从图中可见，预训练权重 \(W\) 先按行奇偶拆为 \(W_{\mathrm{odd}}\) 与 \(W_{\mathrm{even}}\)，角度矩阵经低秩分解后生成余弦与正弦系数，再与奇偶行逐元素组合得到旋转后权重 \(W_{\mathrm{ro}}\)。右侧流程中生成器输出加噪后同时走伪模型分支的均方误差与真实模型分支的分布差异损失，前者让伪模型跟上学生，后者推动学生靠近真实分布。这种分工使方向调整始终围绕分布对齐展开。

### 低秩旋转只转方向不改范数，参数如何做到更少

#### 二维旋转到分块对角旋转

LoRaD 的起点是保持向量长度不变的旋转。对二维向量 \(\alpha \in \mathbb{R}^{2}\)，用 \(2 \times 2\) 正交矩阵同时改变两个分量的相对比例而不改变整体长度。推广到偶数维 \(d\) 时，对权重矩阵 \(W \in \mathbb{R}^{d \times k}\) 的每一列施加由 \(d/2\) 个独立二元旋转组成的分块对角矩阵，不同列拥有各自的角度集合。这种构造天然保持每一对坐标的平方和不变，因此整体列范数不变。

由于分块矩阵高度稀疏，矩阵乘法可化为逐元素乘加。对第 \(i\) 列而言，输出的奇偶位置分别是原奇偶行的余弦加权与交叉正弦加权之和。实现上把 \(d\) 维空间拆为 \(d/2\) 个子空间并行旋转，避免显式构造大矩阵。

\[\begin{aligned} \displaystyle W_{\text{ro}}^{\text{odd}} \displaystyle=\cos(\Theta)\odot W_{\text{odd}}-\sin(\Theta)\odot W_{\text{even}}, \\ \displaystyle W_{\text{ro}}^{\text{even}} \displaystyle=\sin(\Theta)\odot W_{\text{odd}}+\cos(\Theta)\odot W_{\text{even}}, \end{aligned}\]

该式的直觉是把每一对奇偶行看作平面上的一个向量，\(\Theta\) 给出该平面需要转动的角度，余弦项保留原有投影，正弦项引入正交分量。当角度为零时余弦为 1 而正弦为 0，输出退化为原始权重，保证初始化时学生与教师完全一致。当角度趋于 90 度时原方向几乎被正交方向取代，对应大幅语义改变。输出直接替换线性层权重参与前向计算，梯度只回传给角度矩阵。

#### 角度矩阵为何还能再做低秩分解

直接学习 \(\Theta \in \mathbb{R}^{\frac{d}{2} \times k}\) 仍需约一半原始权重量的参数。观察到方向残差本身低秩，论文把角度矩阵进一步分解为两个薄矩阵之积，用秩 \(r\) 控制容量。

\[\Theta=AB,\]

其中 \(A \in \mathbb{R}^{\frac{d}{2} \times r}\) 与 \(B \in \mathbb{R}^{r \times k}\) 为可学习因子，\(r\) 远小于 \(d/2\) 与 \(k\)。该分解的直觉是所有列的旋转角度共享 \(r\) 个隐模式，\(A\) 给出模式基而 \(B\) 给出每列的组合系数。极端情形下 \(r = 1\) 时所有列只能按同一模式缩放旋转，表达能力受限。\(r\) 过大时则逼近全秩，失去正则效果且参数回升。下游训练只更新 \(A\) 与 \(B\)，冻结权重始终不动。

把分解代入并行旋转即得最终前向形式，余弦与正弦都逐元素作用于低秩乘积之上。

\[\begin{aligned} \displaystyle W_{\text{ro}}^{\text{odd}} \displaystyle=\cos(AB)\odot W_{\text{odd}}-\sin(AB)\odot W_{\text{even}}, \\ \displaystyle W_{\text{ro}}^{\text{even}} \displaystyle=\sin(AB)\odot W_{\text{odd}}+\cos(AB)\odot W_{\text{even}}. \end{aligned}\]

该式保持了范数不变性，因为对每一对奇偶元素仍满足 \(\cos^{2} + \sin^{2} = 1\) 的长度守恒。当 \(A\) 初始化为零而 \(B\) 随机初始化时乘积为零，模型起始即为教师本身，训练由零旋转逐渐展开。若两矩阵都随机初始化，起始即引入大角度扰动，论文报告 FID 由 10.79 恶化至 18.41。输出的旋转权重无缝替换原线性层权重，推理时可提前融合而不增加延迟。

#### 只作用于线性层的取舍与实质增量

与最近既有基线相比，WaDi 保留教师结构与权重初始化，替换的是更新方式。全量微调同时更新范数与方向，低秩适配器以加性增量间接改变归一化方向，而 LoRaD 直接参数化正交旋转并冻结范数。信号规格上图像侧学生秩为 256 或 128 而伪模型秩为 32，视频侧学生秩为 256 而伪模型秩为 128。LoRaD 仅施加于前馈层、时间嵌入投影层与注意力投影等线性层，未施加于卷积层。把旋转扩展到卷积层会使可训练参数由 83.8M 增至 174.89M 且 FID 由 10.79 恶化至 16.42，因此线性层已足以承载方向变化。推理时旋转矩阵融合进权重，延迟与一步基线一致。

### 一步图像与四步视频的最优总分在何种口径下成立

#### 评测口径与公平性前提

图像在 COCO 2014 零样本 30,000 张与 COCO 2017 5,000 张上评测，以 FID 衡量保真度与多样性，CLIP 分数衡量图文对齐，精确率与召回率分别衡量质量与覆盖。视频在 Wan2.1 上用 946 组扩展提示每组生成 5 条视频，报告总分、质量分与语义分，总分为前两者按 0.8 与 0.2 加权。MiniMax-H3 在 VideoGen-Eval 387 条提示上评测视觉、语义、音频质量与音画同步。为公平起见，图像侧统一用 1,400,000 条提示复现部分基线，视频侧复现 DMD2 时保留原始对抗损失。

下表为 SD 1.5 组一步方法的精简子集，列出方法名、FID 与 CLIP 分数，完整表还包含 SD 2.1 与 PixArt-α 两组以及精确率、召回率与训练数据等列。

| Method | FID ↓ | CLIP ↑ |
| --- | --- | --- |
| LCM-LoRA≀ [36] | 77.73 | 0.24 |
| InstaFlow [37] | 13.10 | 0.28 |
| UFOGen [38] | 12.78 | - |
| DMD [39] | 11.49 | 0.32 |
| DMD2∗ [40] | 12.96 | 0.30 |
| SiD-LSG∗ [17] | 14.27 | 0.30 |
| PCM [19] | 17.91 | 0.29 |
| Hyper-SD≀ [14] | 22.90 | 0.31 |
| YOSO≀ [16] | 23.68 | 0.29 |
| WaDi | 10.79 | 0.31 |

在所示 SD 1.5 行中，WaDi 的 FID 为 10.79，低于 DMD 的 11.49 与 DMD2 复现结果的 12.96，也低于表中 LCM-LoRA 的 77.73 与 Hyper-SD 的 22.90 等行，CLIP 为 0.31，与 DMD 的 0.32 接近。原文完整 Table I（本精简表未列出）进一步显示 WaDi 在 SD 2.1 上 FID 为 12.34，在 PixArt-α 上为 18.99，均为对应骨干下所列一步方法中最低，且召回率居首。代价是 WaDi 仍未超越多步教师本身，SD 1.5 教师 25×2 步的 FID 为 8.78，说明少步蒸馏仍有保真度差距。

下图左侧为 SD 1.5 方法在狐狸宇航员、狮身猫与影院柯基等提示下的对比，右侧为 SD 2.1 方法在阅读犬与人像等提示下的对比，同一行对应同一提示的不同方法输出。

[![原论文 Fig. 6：Qualitative comparison with other methods, where ∗ indicates our reproduced results.](https://arxiv.org/html/2612.12549v1/compared_method-cropped.png)](https://arxiv.org/html/2612.12549v1/compared_method-cropped.png)

*论文图 6：不同一步方法在狐狸宇航员与阅读犬等提示下的图像对比（原论文 Fig. 6）。*

从图中可见，WaDi 在狐狸宇航员的面部结构与宇航服细节上保持更完整，在狮身猫的皮肤褶皱与眼睛形态上畸变更少，在影院柯基的爆米花杯与座椅关系上更符合提示。右侧阅读犬场景中 WaDi 的书本透视与犬爪位置更自然，人像的雀斑与项链等细节保留更充分。这类定性对比与 FID 与召回率的定量优势方向一致，但定性图只展示少数提示，不能替代整体分布指标。

#### 四步视频的双向与因果结果

下表为双向视频扩散模型的精简子集，列出方法名、总分、质量分与语义分，完整表还包含因果模型多行以及可训练参数与 A100 天数等列。

| Method | Total ↑ | Quality ↑ | Semantic ↑ |
| --- | --- | --- | --- |
| DMD2∗ [40] | 84.26 | 85.67 | 78.61 |
| rCM≀ [58] | 82.79 | 84.02 | 77.91 |
| ADV≀ [80] | 81.78 | 82.64 | 78.35 |
| AnyFlow≀ [15] | 84.46 | 85.27 | 81.20 |
| SMD≀ [57] | 84.24 | 85.56 | 78.98 |
| DMAD≀ [66] | 83.66 | 85.10 | 77.89 |
| WaDi | 84.62 | 85.80 | 79.87 |

在所示双向行中，WaDi 总分为 84.62，质量分为 85.80，语义分为 79.87，总分与质量分高于表中 AnyFlow 的 84.46 与 85.27，也高于 DMD2 复现结果的 84.26。WaDi 仅用 262.5M 可训练参数与 16K 训练提示，花费 2.7 个 A100 天，而多数基线需数十万提示与十余天。原文完整 Table II（本精简表未列出）显示因果设置下以 14B 教师蒸馏的 WaDi 总分为 84.64，同样居首，但语义分 80.70 略低于 Causal Forcing 的 81.00，说明总分最优并不意味着每个子维度都最优。

下图为 MiniMax-H3 上追飞盘、筑巢、包饺子与夜市四组提示的 4 帧对比，每组自上而下分别为 DMAD、SMD、PDMD、FastH3 与 WaDi，红色框标出基线的问题区域。

[![原论文 Fig. 7：Qualitative comparison with other methods (MiniMax-H3).](https://arxiv.org/html/2612.12549v1/compare_video_h3.png)](https://arxiv.org/html/2612.12549v1/compare_video_h3.png)

*论文图 7：MiniMax-H3 上四步视频在追飞盘与包饺子等场景的帧间一致性对比（原论文 Fig. 7）。*

从图中可见，WaDi 在追飞盘中保持飞盘与犬嘴的接触关系而不丢失物体，在筑巢中保持四只鸟的数量与位置稳定，在包饺子中保持人物上衣颜色与动作连贯，在夜市多人物场景中减少人物消失与错位。基线行中红色框多指向物体丢失、人物闪烁或身份突变，WaDi 行未见同类大幅跳变，表明四步生成已具备可用的主体一致性与运动连贯性。

#### 三十三 B 音画模型的扩展结果

下表为 MiniMax-H3 33B 蒸馏的精简子集，列出方法名、总分、质量分、无数据监督标记与 A100 天数，完整表还包含动态程度、语义分与音频质量等列。

| Method | Total ↑ | Quality ↑ | Data-free | A100 days |
| --- | --- | --- | --- | --- |
| DMAD≀ [66] | 82.57 | 82.73 | ✗ | 38.8 |
| SMD≀ [57] | 83.00 | 83.19 | ✓ | 24.3 |
| PDMD ≀ [20] | 83.06 | 83.45 | ✓ | 46.6 |
| FastH3≀ [21] | 83.13 | 83.66 | ✓ | 105.5 |
| WaDi | 83.25 | 83.56 | ✓ | 26.6 |

在所示行中，WaDi 以 1.10B 可训练参数取得总分 83.25，高于 PDMD 的 83.06 与 SMD 的 83.00，质量分为 83.56，且标注为无需真实或离线生成视频监督，花费 26.6 个 A100 天。原文完整 Table III（本精简表未列出）显示 WaDi 在动态程度 66.67 与语义分 82.02 上并未领先，FastH3 在动态程度上达 77.00，PDD 在语义分上达 83.25，因此总分最优是以部分子维度让步换来的。8 步方法中 FastH3 总分 83.13 仍低于 WaDi 的 4 步总分，说明步数并非决定总分的唯一因素。

### 适配器类型、秩配置与收敛速度的归因

#### 方向建模方式决定参数效率

下表比较同一变分蒸馏损失下不同适配器的精简子集，列出评价指标、低秩适配器、全量微调与低秩旋转的数值，完整表还包含 DoRA 及其范数冻结变体等列。

| Metric | LoRA | FT | LoRaD |
| --- | --- | --- | --- |
| FID | 25.27 | 23.30 | 20.86 |
| Total | 84.06 | 84.26 | 84.62 |
| Semantic | 78.25 | 78.61 | 79.87 |
| DM | 0.83/0.22 | 2.21/0.24 | 2.89/0.26 |

在所示列中，图像侧 LoRaD 以 83.8M 参数取得 FID 20.86，低于全量微调的 23.30 与低秩适配器的 25.27，CLIP 为 0.31。视频侧 LoRaD 总分为 84.62，高于全量微调的 84.26 与低秩适配器的 84.06。权重变化行显示 LoRaD 的方向均值在图像与视频上分别为 2.89% 与 0.26%，高于所列对照，且范数保持不变。原文完整 Table IV（本精简表未列出）显示 DoRA 系列方向变化更小，表明加性更新经重归一化后仍不如直接旋转能放大方向调整。

#### 秩过大过小都会损害生成质量

下表为秩配置的精简子集，列出设置编号、图像 FID、视频总分与视频质量分，完整表还包含学生与伪模型各自秩数与参数量以及 CLIP 与语义分等列。

| Setting | Image FID | Video Total | Video Quality |
| --- | --- | --- | --- |
| A | 13.64 | 84.06 | 85.45 |
| B | 13.16 | 84.42 | 85.89 |
| C | 10.79 | 84.62 | 85.80 |
| D | 12.75 | 83.91 | 85.14 |
| E | 17.53 | 84.30 | 85.34 |
| F | 16.98 | 84.08 | 85.11 |

从所示列可见，学生秩由 64 增至 256 时图像 FID 由 13.64 降至 10.79，视频总分由 84.06 升至 84.62。继续增至 512 时图像 FID 回升至 12.75，视频总分回落至 83.91，说明超过阈值后容量过大导致过拟合。伪模型秩偏离 32 或 128 的设置 E 与 F 同样使 FID 升至 17.53 与 16.98，表明伪模型容量也需与学生匹配。原文完整 Table V（本精简表未列出）给出每档对应的参数量，设置 C 对应图像学生 83.80M 与视频学生 262.5M，为权衡后的推荐配置。

下图左为 FID 随训练迭代下降曲线，右为 CLIP 随训练迭代上升曲线，横轴为训练迭代数，纵轴分别为 FID 越低越好与 CLIP 越高越好，4 条曲线分别为复现的 SwiftBrush、SiD-LSG、DMD2 与 WaDi。

[![原论文 Fig. 10：Convergence analysis of WaDi and other methods. ∗ indicates our reproduced results.](https://arxiv.org/html/2612.12549v1/slx-cropped.svg)](https://arxiv.org/html/2612.12549v1/slx-cropped.svg)

*论文图 10：WaDi 与复现基线随训练迭代变化的 FID 下降与 CLIP 上升曲线（原论文 Fig. 10）。*

从图中可见，WaDi 在约 800 次迭代后 FID 已降至 50 以下并在 3,000 次迭代时保持最低，CLIP 在 800 次迭代后超过 0.25 并在终点达到约 0.30 以上。复现基线在早期下降或上升更快，但中后期趋于平坦而被 WaDi 超过，表明方向约束在初期不改变起点而在中后期提供更稳定的改进方向。该曲线只覆盖 3,000 次迭代内的行为，不能外推至更长训练或更大数据规模。

### 显存代价、未验证范围与工程选型建议

#### 训练代价与显存权衡

WaDi 的主要代价不在推理而在训练显存。给定权重矩阵 \(W \in \mathbb{R}^{d \times k}\)，全量微调需保存权重与梯度约 2 倍参数量，低秩适配器只需保存低秩因子，而低秩旋转在前向重构完整旋转矩阵时需保存 \(d \times k + d \times r + 2 \times r \times k\) 量级的中间量。原文报告低秩适配器与低秩旋转分别占用全量微调约 7% 与 12% 显存，具体为 1,259 MB 与 2,021 MB 对 17,397 MB，推理延迟同为 0.11 s。若显存极度受限，低秩旋转并非最省显存的选择，未来需研究不显式构造完整矩阵的旋转策略。

只作用于线性层是兼顾效果与参数量的取舍。低秩旋转覆盖前馈层、时间投影层、投影层与注意力中的查询、键、值及输出层，已能复现正文结果。若再扩展到卷积层，可训练参数由 83.80M 翻倍至 174.89M，FID 反而由 10.79 恶化至 16.42。初始化同样关键，低秩因子取零矩阵与 Xavier 初始化的组合在起点保持教师方向，FID 为 10.79，若两侧都用 Xavier 初始化则恶化至 18.41。秩配置上设置 C 在图像与视频上取得较好权衡，继续增大秩反而下降，说明容量并非越大越好。

#### 适用边界与评测局限

假设边界同样需要明确。权重分析基于 U-Net 与 DiT 的线性层，未把卷积层纳入主要路径。评测覆盖 COCO、VBench 与 VideoGen-Eval，但未报告方差与置信区间，人工评测仅以 57 名大学志愿者的 44 道选择题呈现偏好比例，未披露人数对应的置信区间。语义分在 Wan2.1 因果设置与 MiniMax-H3 动态程度上均未领先，说明方向旋转对语义一致性的提升有限。

下游验证的执行方式比较集中，除图像定制外均以一步模型直接替换原多步 U-Net，对照方法采用 50 步 DDIM 采样。ControlNet 与 Reversion 的加速分别达到 86.26% 与 88.89%，ScaleCrafter 则用于可变分辨率生成。图像定制中采用先验保持损失权重取 1.0，类别图像取 200 张，全量微调学习率取 5e-6 训练 800 步，低秩适配器与低秩旋转学习率取 1e-4 训练 1500 步且秩取 64。这些设置说明加速收益成立，但关系泛化与高分辨率的系统性指标仍不充分。

#### 复现要点与工程取舍

复现核对方面，代码仓库当前可用，说明文档覆盖安装、推理与微调，可直接运行仓库脚本。权重是否提供下载与系统能否一键运行需以仓库当前页面为准，原文未给出在线演示地址，因此不宜虚构演示页效果。训练数据为公开的 JourneyDB 与 VidProM，评测提示经过改写，复现时应保持相同的提示改写与采样步数，否则 FID 与总分不具可比性。图像取 30k 与 5k 随机采样，视频在 VBench 取 946 条扩展提示各生成 5 条视频，在 VideoGen-Eval 取 387 条提示，总分按质量与语义以 0.8 与 0.2 加权。

工程上若目标是一步图像或四步视频且参数预算约为 10% 至 20%，推荐采用设置 C 的秩配置并冻结范数。学生秩在 SD 1.5 与 SD 2.1 上取 256，在 PixArt-α 上取 128，辅助模型秩分别取 32 与 128。若首要约束是训练显存而非参数量，则需在低秩适配器与低秩旋转之间权衡，前者更省显存而后者生成质量更高。训练效率上一步蒸馏仅需 2.1 个 A100 天，推理耗时与同类一步方法同为 0.11 s，教师多步耗时则超过 1 s，适合计算受限环境下的快速验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：图像为潜空间一步生成，视频为 4 步生成；视频因果蒸馏按块自回归并使用键值缓存，原文未披露采样率与帧率等信号细节。
- **训练与评测数据**：图像用 JourneyDB 中 1,400,000 条文本提示训练，无真实图像监督；视频用 VidProM 中 32,000 条提示，Wan2.1 双向与因果各训练 2,000 与 3,000 次迭代，MiniMax-H3 训练 2,000 次迭代；评测为 COCO 2014 零样本 30,000 张与 COCO 2017 5,000 张，VBench 946 组扩展提示每组 5 条视频，VideoGen-Eval 387 条提示。
- **算力与训练耗时**：原文以 A100 天数报告训练代价，推理延迟在 NVIDIA A40 上以批量 1 测得，使用 PyTorch 2.4.0 与 Diffusers 0.25.0，原文未披露具体卡数与显存配置。
- **核心超参数与配置**：优化器为 AdamW，图像学生与伪模型学习率分别为 1e-4 与 1e-2，视频分别为 1e-4 与 2e-5；图像学生秩为 256 或 128，伪模型秩为 32，视频学生与伪模型秩分别为 256 与 128；图像批量 128 训练 2 轮，视频批量 8 或 16。
- **推理速度与部署开销**：SD 1.5 与 SD 2.1 上一步推理均为 0.11 s，PixArt-α 上为 0.05 s；SD 1.5 蒸馏花费 2.1 个 A100 天，Wan2.1 双向为 2.7 天，MiniMax-H3 为 26.6 天；推理时旋转矩阵已融合，延迟与全量微调一致。
- **开源产物与协议状态**：作者资源当前可用，已公开代码仓库地址，说明文档完整，覆盖安装、推理与微调能力，可直接运行仓库脚本复现主要流程。
- **附录与补充材料要点**：附录给出范数与方向均值方差定义、更多权重分析可视化、伪代码算法 1 与算法 2、下游任务设置、HPSv2 与 COCO 2017 补充结果、秩与初始化补充消融及 57 人主观评测细节。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12549v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SD1.5 上 WaDi 以 83.80M 可训练参数实现 FID10.79 低于 DMD11.49 且 Precision0.62 保持均衡。

- 核心优势：Wan2.1 双向 4 步 Total84.62 与 Quality85.80 同列最高，MiniMax-H3 Total83.25 同表最高且仅训约 10%-20% 参数。

- 核心优势：以正交旋转冻结范数仅优化方向，角度矩阵低秩分解并给出逐元素运算推导与零旋转初始化保证。

- 主要短板：Wan 语义 79.87 低于 AnyFlow81.20，MiniMax 动态 66.67 低于 FastH3 的 77.00，HPSv2 平均 26.20 低于 Hyper-SD27.31，未全面领先。

- 主要短板：57 人 44 题偏好问卷未报告均值与置信区间且视频无人工评测，收敛与数据效率曲线未给具体数值。

- 主要短板：LoRaD 前向重构内存 2021 MB 高于 LoRA1259 MB，卷积层被排除且方向主导在该类层无直接证据。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
