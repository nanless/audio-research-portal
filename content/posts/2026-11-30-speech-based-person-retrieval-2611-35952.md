---
title: "Speech-based Person Retrieval"
date: 2026-11-30
draft: false
tags: [统一多模态检索, 多模态学习, 对比学习, 数据集]
categories: [论文速递]
description: "论文提出口语行人检索任务并构建 Speech-PEDES 数据集与渐进式语音行人对齐方法，在 6,156 条真人语音测试中以 63.42% 的 R-1 领先转写级联与通用模型，代价是两阶段训练与 150 个候选的重排计算且未覆盖自发口语与强噪声远场。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.35952"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "口语描述直接检索行人"
paper_digest_original_title: "Speech-based Person Retrieval"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.35952v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.35952v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.35952v1.pdf"
paper_digest_primary_task: "统一多模态检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文提出口语行人检索任务并构建 Speech-PEDES 数据集与渐进式语音行人对齐方法，在 6,156 条真人语音测试中以 63.42% 的 R-1 领先转写级联与通用模型，代价是两阶段训练与 150 个候选的重排计算且未覆盖自发口语与强噪声远场。"
paper_digest_reader_sections: [{"heading":"口语行人检索为何需要绕开转写与粗粒度匹配","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"渐进式双粒度框架与数据构造流程总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"身份感知适应与稀疏语音片段局部对齐的实现细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"端到端直接检索在多类基线对比中取得全面领先的前提与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与超参数如何证明全局局部互补与重排代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science and Technology, Soochow University, Suzhou, China"],"name":"Ji Yucheng"},{"affiliations":["School of Computer Science and Technology, Soochow University, Suzhou, China"],"name":"Li Yang"},{"affiliations":["School of Computer Science and Technology, Soochow University, Suzhou, China"],"name":"Tang Yueqiao"},{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China"],"name":"Bai Yang"},{"affiliations":["School of Computer Science and Technology, Soochow University, Suzhou, China"],"name":"Zhou Xinyu"},{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China"],"name":"Ye Mang"},{"affiliations":["School of Computer Science and Technology, Soochow University, Suzhou, China"],"name":"Cao Min"}]
paper_digest_abstract_sha256: "666ca46f78f74b97fc76ae12f637030550808d5ce3ec60e44e06e35c9933b8b8"
paper_digest_sidecars: {"citation.bib":{"sha256":"7ed2423528cb5de286ea36248339cc10927b6ad86155bba12e93d07047c53a32","url":"/audio-research-portal/client/papers/2026-11-30/2611-35952/citation.bib"},"citation.json":{"sha256":"6f695abdd769d29bfa5fd721f85246b6d461fd651312fe36b600c78fceb15703","url":"/audio-research-portal/client/papers/2026-11-30/2611-35952/citation.json"},"citation.ris":{"sha256":"2742af7da0b18d4617348ade83524d6ad6c4580fbd0da82822befc9aa592f3b7","url":"/audio-research-portal/client/papers/2026-11-30/2611-35952/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3091c866791647c5aef442eae8ab23616d5cb62e5e5bc89d7ecadf75e026b476","url":"/audio-research-portal/client/papers/2026-11-30/2611-35952/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b3fada8b45e2a5957268c65f640a5c5a0410e67805dd657ccd2da4acfbd539d0"
paper_digest_api_reader_plan_sha256: "589f5de2d36efe9a03f32b6f2e184b43b816ab2a59372cbf3a2d49458771ee68"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "068003a8731e9c186d76bc6efcb0d2d9c2dc245d74b4f140609f648f8ca85902"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "2f64348adcd1f9472039b89da822b8ceca9125020425ca23dd958f3f364932b2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "61866d49391edd53fb8e2b19735f8032b15fb7ba16dfdbded24eb87f57a330b0"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3bae390c8cbd258d3829b8205e9a5296a10e6a9a82d10ee7cbe2113fed117a89"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 口语描述直接检索行人

> 英文题目：*[Speech-based Person Retrieval](https://arxiv.org/abs/2611.35952v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Ji Yucheng：School of Computer Science and Technology, Soochow University, Suzhou, China
- Li Yang：School of Computer Science and Technology, Soochow University, Suzhou, China
- Tang Yueqiao：School of Computer Science and Technology, Soochow University, Suzhou, China
- Bai Yang：School of Computer Science, Wuhan University, Wuhan, China
- Zhou Xinyu：School of Computer Science and Technology, Soochow University, Suzhou, China
- Ye Mang：School of Computer Science, Wuhan University, Wuhan, China
- Cao Min：School of Computer Science and Technology, Soochow University, Suzhou, China

## 📌 核心摘要

**问题与瓶颈：** 语音行人检索以口语化外观描述为查询，直接从大规模行人图库中返回同一身份图像，输入为连续语音，输出为排序后的候选图像列表。现有主流路线存在结构性失配，基于图像的行人重识别要求查询图像可得，基于文本的行人检索要求规范文本可得，而口语查询更自然却难以直接利用。级联方案先经自动语音识别转写再做文本检索，转写错误会改写衣着颜色等细粒度属性并向下游传播，通用语音图像检索则只关注粗粒度场景语义，难以区分外观相近的个体。根本困难有两点，一是缺乏配对语音图像行人数据，二是口语中与外观无关的音色、噪声、停顿纠缠，且判别性线索压缩在边界模糊、时长随语速变化的短语音片段中，难以定位与对齐。

**核心思路与方法架构：** 与最接近的级联基线相比，渐进式语音行人对齐 Pro-SPA 保留预训练全模态主干 WAVE-7B 的表征能力，改动在于以端到端语音图像对齐替代中间转写，并以身份级对比与局部细粒度对齐替代单一样本对比。以 16 kHz 语音为例，信号经 128 通道对数梅尔谱变换后由语音编码器转为语音词元序列，拼接提示 Represent the visible appearance of the pedestrian described in the speech 与结束符后送入共享 Thinker，取所有 L 层结束符隐状态均值并做 ℓ2 归一化得到全局语音表征，图像分支对 224×224 图像取 64 个视觉词元并以对应图像提示做同样处理，两者余弦相似度即全局匹配分。身份感知语音适配 ISA 仅更新每层查询、键、值投影上的 LoRA 参数，以身份感知对比目标将同身份语音图像对拉近，从而剥离说话人变化。局部语音片段对齐 LSSA 冻结 ISA 后，将末层语音隐状态沿时间自适应平均池化为 32 个片段特征，与图像区域特征经线性映射至 512 维后并行做多头自注意力与双向多头交叉注意力，再以双向一致性加权聚合得到局部匹配分，推理时双粒度分数校准 DGSC 先以全局分取前 150 个候选，再对两路分数做查询内 Z 分数归一化后等权相加重排，将成对局部计算限制在候选集内。

**关键实验与核心代价：** 在 Speech-PEDES 测试集的 3,074 张图像与 6,156 条人工录音查询上，以 R-1、R-5、R-10 与 mAP（均越高越好 ↑）衡量，Pro-SPA 的 R-1 为 63.42，高于最强级联基线 RDE 的 61.61，R-5 为 81.90，高于 RDE 的 79.99，R-10 为 88.37，高于 RDE 的 85.66，mAP 为 55.21，高于 RDE 的 55.07 与 MRA 的 55.13，同时远高于通用语音图像方法 FaST-VGSCTF 的 R-1 33.89 与 mAP 32.03，以及最强零样本全模态模型 e5-omni-7B 的 R-1 27.21。关键消融显示，仅 ISA 的 M1 R-1 为 54.01，仅 LSSA 无 ISA 预训练的 M2 R-1 为 39.38，两者结合无重排的 M3 R-1 为 57.63，完整 Pro-SPA R-1 为 63.42，表明全局与局部互补且校准带来增益。代价方面，LSSA 训练取 128 个难负样本时最优，推理候选数取 150 以平衡精度与局部交叉注意力开销，在单张 GPU 上全部 6,156 条查询端到端耗时 151.7 s，少于仅转写阶段 Whisper 的 559.7 s、wav2vec 2.0 的 256.6 s、HuBERT 的 245.5 s 与 Moonshine 的 1780.7 s，避免了级联转写延迟。

**适用边界与深读导览：** 结论成立前提是查询基于预定义行人描述文本朗读或受控合成，语音总体质量较高，测试查询为英语人工录音，未覆盖自发口述的自我纠正与不完整表达，也未覆盖强背景噪声、多人重叠与远场混响等复杂声学条件。论文提供可播放语音示例与检索过程演示页，可对照试听自然停顿与语速变化下的表现，未提供人工听感 MOS 对比，因本任务以检索排序为目标而以 DNSMOS（语音质量代理指标，越高越好 ↑）仅用于数据集质量分析。欲深究身份感知对比目标推导可查方法概述中公式 3 至公式 5，欲核对局部聚合与分数校准细节可查公式 8 至公式 14，欲复现超参、难负样本与候选数选择可查细节详述与实验结果中消融表。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Flame-Chasers/Speech-Based-Person-Retrieval> — 链接可访问（HTTP 200）

- 论文所列链接：<https://anonymous.4open.science/r/SPR-0365/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 口语行人检索为何需要绕开转写与粗粒度匹配

在智能视频监控中，行人检索需要从大规模图库中找到目标行人。基于图像的行人重识别需要目标图像作为查询，基于文本的行人检索则需要规范的文字描述。在实际部署中，这两类查询往往难以获得，而口语描述更为自然便捷。已有做法先将语音转写为文本再检索，但人工转写增加交互延迟，自动语音识别错误会扭曲颜色与衣着等细粒度属性，导致后续匹配直接失败。通用语音图像检索则面向自然场景的粗粒度语义，难以区分外貌相似的行人。

为建立直观印象，请按箭头顺序阅读总览图。左上展示转写级联流程与属性错误，中间对比通用场景匹配，右上呈现直接口语行人匹配。下半部分揭示连续语音中线索稀疏与语速差异，上方标注语速与停顿噪声，下方汇总数据规模与质量评估，便于把握任务动机与数据基础，并为后续方法与实验讨论奠定背景。该图将转写误差与直接匹配并置，意在说明误差一旦进入文本阶段便难以纠正。

[![原论文 Figure 1：Overview of the proposed SPR paradigm and dataset.](https://arxiv.org/html/2611.35952v1/intro2.png)](https://arxiv.org/html/2611.35952v1/intro2.png)

*论文图 1：三类检索范式与连续语音难点及数据规模总览（原论文 Figure 1）。*

像素显示左上框中灰色连帽衫被误转为绿色，红色框标记错误结果，绿色对钩标记目标图像。中间框以草地上的狗为例，仅需区分狗、汽车与湖泊 3 类场景。右上框并列 4 张行人图像，仅目标被绿色选中。下方面板对比语速较快的说话人甲与较慢的说话人乙，红色虚线框标注起止不确定，绿色虚线框标注停顿与噪声。左下汇总 12,003 个身份、 37,128 张图像、 74,282 条语音、 912 名说话人与 13 个国家和地区。

录制阶段招募 623 名志愿者覆盖 13 个国家和地区，平台以 Whisper 转写计算词错误率分层校验，直接保留词错误率不高于 20% 的样本，拒收高于 30% 的样本，中间段再以语义相似度不低于 0.75 筛选。另从 GLOBE 取 289 名参考音色并以 F5-TTS 合成高保真语音，补充语速扰动与停顿词以贴近真实口语，为后续建模提供可靠语音图像对。

论文归纳两个核心困难。其一是缺乏成对语音图像数据，已有行人数据集仅含图像或图文对，通用语音图像数据集面向自然场景，无法提供细粒度身份监督。其二是语音语义提取与跨模态对齐困难，音色、背景噪声与停顿属于外观无关变化，关键线索常压缩在短时片段中，边界模糊且时长随语速变化，缺乏词级切分使定位更加困难。测试集仅保留真人录制语音，以保证评估贴近真实部署条件。

### 渐进式双粒度框架与数据构造流程总览

#### 查询模态与整体分工

与最近既有路线相比，本文改动集中在查询模态与对齐粒度。通用语音图像检索沿用双编码器粗匹配，难以捕捉衣着细节。两阶段级联依赖 Whisper 转写加文本行人检索，误差逐级放大。本文提出直接端到端渐进式语音行人对齐，包含身份感知语音适应、局部语音片段对齐与双粒度分数校准三部分。主干为 WAVE-7B 模型，语音重采样至 16 kHz 并转为 128 通道对数梅尔谱，图像缩至 224×224 尺寸，局部统一为 32 个语音段、 64 个图像区域与 512 维特征。该分工使全局语义负责跨说话人稳定，局部细节负责区分相似身份，校准环节负责统一量纲。直接对齐避免转写环节，使声学变化不再经由文本误差放大。

#### 数据流与分数融合

以 1 秒口语查询为例，数据流按序号推进。第一步将 1 秒波形重采样至 16 kHz 并提取 128 通道对数梅尔谱，原文未披露帧移与每秒帧数。第二步语音编码器输出语音 token 序列，附加面向行人的系统消息与结束符构成完整输入。第三步共享思考模块逐层处理并平均结束符隐状态，经 ℓ2 归一得到全局向量。第四步冻结主干后将末层语音隐状态自适应平均池化为 32 段，图像分支保留 64 个区域特征并映射至 512 维。第五步经注意力精炼与一致性聚合得到局部向量，最终在 150 个候选中融合双分数重排。推理期先以全局分数快速筛选，再以局部证据精修排序，将成对交互限制在候选集内。

阅读方法总览图时，请沿左侧至右侧追踪主路径。上方为身份感知适应分支，中间为局部对齐分支，右侧为双粒度校准分支。注意黄色编码器、橙色共享模块与绿色一致性框的汇合位置，以及全局分数筛选与局部分数重排的箭头走向，这有助于理解三模块如何分工协作，并为张量形状变化提供空间参照。这种布局强调先粗筛后精排，局部交互仅发生在候选集内，从而控制计算开销。

[![原论文 Figure 4：Overview of Pro-SPA. Identity-aware Speech Adaptation (ISA) uses visual identity supervision to…](https://arxiv.org/html/2611.35952v1/method.png)](https://arxiv.org/html/2611.35952v1/method.png)

*论文图 4：渐进式三模块架构与全局局部双分数融合流程（原论文 Figure 4）。*

像素显示左上语音与图像分别经音频编码器与图像编码器接入系统消息与结束符，再送入共享模块多层处理并引出全局向量与全局分数，右侧矩阵以绿色标记同身份正样本。左下自适应平均池化后分出多头自注意力与双向跨注意力两路，经投影相加得到精炼特征，绿色虚线框内经哈达玛积得到一致性矩阵并输出聚合权重。右侧先取前 Kg 个候选，再对全局与局部分数分别做查询内标准化并等权相加。为量化该融合，记候选集为 𝒞i ，分支分数为 Sb ，均值与标准差为 μi 与 σi ，稳定常数为 ϵ 。

\[\widetilde{S}_{b}(s_{i},v_{j})=\frac{S_{b}(s_{i},v_{j})-\mu_{i}^{(b)}}{\sigma_{i}^{(b)}+\epsilon},\quad v_{j}\in\mathcal{C}_{i},\]

该式将同一查询下候选集内的两路分数分别减均值除标准差，实现尺度对齐。直觉在于全局与局部分数分布形态不同，直接相加会被量纲主导，查询内标准化使两者在零附近可比。极端情形下，若某路分数在候选中几乎恒定，标准差趋零，分母加 ϵ 避免爆炸，此时该路贡献趋于零而不扰动排序。若 Kg 过小，统计量估计不稳，重排收益受限。融合后的等权和驱动最终降序，训练期不参与梯度更新，仅在推理期改变候选顺序，使全局身份对应与细粒度证据互补。候选数为 150 时精度与耗时达到实用折中。

### 身份感知适应与稀疏语音片段局部对齐的实现细节

#### 全局语义与身份监督

身份感知适应旨在剥离音色与噪声等外观无关变化。语音查询 si 经音频编码器得到 token 序列，附加系统消息 Ts 与结束符构成 Xis ，图像 vj 类似构成 Xjv ，两者送入共享思考模块。取各层结束符隐状态平均并做 ℓ2 归一，得到全局向量 gis 与 gjv ，余弦相似度即全局分数。第一阶段仅更新查询键值投影中的低秩适配参数，秩为 128 ，缩放因子为 256 ，丢弃率为 0.05 ，训练 5 个轮次，批大小为 32 ，学习率为 2×10−5 。第二阶段冻结编码器、思考模块与全局头，仅从零训练局部参数，以保留已学到的说话人无关表示。

为避免单正样本将同身份其他样本误作负样本，身份感知对比目标将批内同身份语音图像对均视为正例。记批大小为 B ，温度为 τ ，第 i 条查询的同身份图像集为 Pi ，全局分数简记为 Si,j 。分母遍历批内全部图像，分子对正集取平均对数几率，另一方向对称定义，最终取双向均值。该设计迫使模型跨越说话人变化抽取外观语义，使衣着颜色等稳定线索主导相似度。

\[\mathcal{L}_{\text{ICC}}^{s\to v}=-\frac{1}{B}\sum_{i=1}^{B}\frac{1}{|P_{i}|}\sum_{j\in P_{i}}\log\frac{\exp(S_{i,j}/\tau)}{\sum_{k=1}^{B}\exp(S_{i,k}/\tau)},\]

#### 局部分段与一致性聚合

该损失的统计直觉是以身份为监督的柔性分组，而非以配对为监督的硬性一对一。同一身份的多条语音与多张图像互为正例，模型无法依赖特定音色记忆配对，只能保留跨样本稳定的衣着与属性信息。极端下，若温度 τ 趋零，分布趋于独热，困难样本梯度剧增，易受噪声主导。若批内同身份样本过少，正集退化为单例，方法退回实例级对比。优化时正例对的相似度被推高，负例被压低，梯度经全局头回传至低秩适配参数，逐步形成说话人无关的全局外观表示。

局部对齐在冻结主干后进行，不依赖词级切分。末层语音隐状态沿时间自适应平均池化为 m 个片段，默认 m 为 32 ，图像保留 n 个区域特征，默认 n 为 64 ，经线性映射至 d 为 512 维得到 Fs 与 Fv 。两路并行施加多头自注意力与双向跨注意力，再经投影与残差相加得到精炼特征。为强调互支持单元，对双向注意力图按头平均得到 Ws 与 Wv ，其哈达玛积定义一致性矩阵 Wr ，反映第 k 个语音段与第 l 个图像区域的相互注意强度。

\[W^{r}=W^{s}\odot(W^{v})^{\top}.\]

该乘积的物理直觉是双向互证，仅当语音指向图像且图像回指语音时得分才高，单向高响应会被抑制，从而过滤背景与停顿等无关单元。若某行或某列全为零，对应权重经全局归一后趋零，该单元在加权求和中被忽略。若注意力均匀分布，权重退化为平均池化，细粒度优势消失。所得权重 αk 与 βl 分别聚合语音与图像精炼特征，再与最大池化响应相加并经层归一得到局部向量，其余弦相似度即局部分数，并以 128 个困难负样本与批内负样本共同驱动对比训练。困难样本来自全局分数筛选的同批图库，有助于聚焦易混淆身份。

### 端到端直接检索在多类基线对比中取得全面领先的前提与代价

#### 评测协议与公平性核查

评测沿用 CUHK-PEDES 划分，训练集含 34,054 张图像、 11,003 个身份与 68,126 条语音查询，测试集含 3,074 张图像、 1,000 个身份与 6,156 条语音查询，且测试集仅由真人录制语音构成，保证评估贴近真实。指标为 R-1 、 R-5 、 R-10 与平均精度均值，方向均为越高越好。所有基线均用公开代码或检查点复现，通用模型直接在 Speech-PEDES 上检索，两阶段方法统一经 Whisper 转写后接文本检索。训练与测试身份不重叠，查询与图库图像来自同一行人分布，评估时每条语音独立检索，避免跨查询信息泄露。需要区分的是，本文未报告人工听测的平均意见分，语音质量仅以 DNSMOS 等神经代理评估，未给出方差与置信区间。

为理解数据规模与描述密度优势，下表精简对比通用语音图像集与本文数据集，仅保留语音条数、时长与形容词密度等关键列。选择该子集是为了突出行人描述的名词块与形容词优势，完整信号质量与说话人列见原文完整 Table 1 ，本精简表未列出其余列，阅读时不应据此推断未展示列的排序。

| Dataset | Speech | Duration | #Words | #Adj. | #NCs. | DNSMOS P.835 ↑ OVRL |
| --- | --- | --- | --- | --- | --- | --- |
| SpokenCOCO [21] | 605,495 | 4.12 | 10.45 | 0.76 | 3.27 | 2.94 |
| SpeechCOCO [18] | 616,767 | 3.53 | 10.46 | 0.76 | 3.27 | 3.25 |
| Speech-PEDES (Ours) | 74,282 | 8.56 | 23.58 | 4.67 | 6.89 | 3.29 |

精简表显示 Speech-PEDES 含 74,282 条语音与 37,128 张图像，覆盖 12,003 个身份，平均时长为 8.56 秒，平均词数为 23.58 ，形容词为 4.67 ，名词块为 6.89 ，均高于通用场景集。语音整体感知质量为 3.29 ，信号质量为 3.54 ，背景质量为 4.11 ， 95.09% 的样本整体分不低于 3.0 ，表明内容保真与自然度经过分层校验。说话人达 912 名，覆盖 13 个国家和地区，男性占 62% ，女性占 38% ，年龄跨 10 岁至 70 岁，为鲁棒性评估提供基础。

#### 主表趋势与可视化证据

在明确协议后，主结果表精简呈现最具代表性的通用模型、最强两阶段基线与本文方法，保留 R-1 至平均精度均值四列。选择该子集是为了兼顾粗粒度与级联两类路线，完整九行两阶段对比见原文完整 Table 10 ，本精简表未列出其余行，极值判断仅针对当前展示子表。

| Method | R-1 | R-5 | R-10 | mAP |
| --- | --- | --- | --- | --- |
| FaST-VGSCTF [39] | 33.89 | 58.22 | 68.37 | 32.03 |
| RDE [40] | 61.61 | 79.99 | 85.66 | 55.07 |
| GA-DMS [79] | 60.92 | 79.27 | 84.86 | 55.02 |
| Pro-SPA (Ours) | 63.42 | 81.90 | 88.37 | 55.21 |

展示子表内本文方法在四列均为最高， R-1 为 63.42% ， R-5 为 81.90% ， R-10 为 88.37% ，平均精度均值为 55.21% 。相比通用模型中最优的 33.89% ，提升约 29.53 个百分点，说明粗粒度模型难以分辨相似行人。相比 2 阶段中最强的 RDE 方法 61.61% 与 55.07% ，本文在 R-1 领先 1.81 个百分点，在平均精度均值仅领先 0.14 个百分点，优势集中在首位命中。该差距在首位命中上更为明显，说明直接语音表示对细粒度颜色与携带物更为敏感。代价是需两阶段训练与 150 个候选的重排计算，且未报告方差，微弱的平均精度均值领先是否稳定仍需谨慎看待，测试也未覆盖自发纠错与多人重叠等情形。

为直观对比基线与本文方法的检索行为，请观察左右两栏的排序与热力分布。左侧关注前 5 名中绿色正确与红色错误的分布，右侧关注基线与本文方法在衣着与携带物区域的热力集中程度，红色越深表示关注越强，这有助于判断细粒度线索是否被定位，并为分数融合的必要性提供直观依据。热力越集中于描述提及的衣物区域，说明局部证据被有效利用。

[![原论文 Figure 5：Visualization of retrieval rankings and cross-modal attention maps.](https://arxiv.org/html/2611.35952v1/rank-and-attention.png)](https://arxiv.org/html/2611.35952v1/rank-and-attention.png)

*论文图 5：基线与本文方法排序对比及衣着区域注意力差异（原论文 Figure 5）。*

像素显示左上口语查询要求蓝色粉色 T 恤与绿色背包，基线前 5 名全为红色错误，本文方法 5 名全为绿色正确。左下红色上衣黑色长裤查询同样呈现类似反转，仅第 4 名仍为红色。右侧 2 例中，基线热力散布于腿部与背景，本文方法热力集中于灰色毛衣、红色手袋与斜挎包等描述区域。需要强调的是，该可视化仅展示 4 组成功案例，不能证明全部查询均有同等改善，失败案例在正文未系统披露。

### 消融与超参数如何证明全局局部互补与重排代价

为剥离三模块各自贡献，消融固定主干与评估流程，仅开关身份感知适应、局部对齐与双粒度校准。下表精简展示基线、单模块与渐进组合共 5 行，保留 R-1 与平均精度均值两列以聚焦首位命中与整体排序，完整 R-5 与 R-10 见原文完整 Table 3 ，本精简表未列出其余列。

| Methods | ISA | LSSA | DGSC | R-1 | mAP |
| --- | --- | --- | --- | --- | --- |
| Baseline |  |  |  | 9.29 | 8.90 |
| M1 | ✓ |  |  | 54.01 | 47.13 |
| M3 | ✓ | ✓ |  | 57.63 | 49.99 |
| Pro-SPA (Ours) | ✓ | ✓ | ✓ | 63.42 | 55.21 |

零样本 WAVE 基线 R-1 仅为 9.29% ，平均精度均值为 8.90% ，说明通用全模态模型未经领域适配难以胜任细粒度任务。单独训练身份感知适应后 R-1 升至 54.01% ，单独训练局部对齐为 39.38% ，两者结合达 57.63% ，表明全局与局部捕获互补线索。加入双粒度校准后进一步升至 63.42% 与 55.21% ，其中 R-1 提升 5.79 个百分点，验证查询内标准化融合的有效性，而非简单相加的 57.63% 所能达到。其中双粒度校准带来的增益大于两路简单相加，说明量纲统一对排序至关重要。

为权衡困难负样本数与候选集大小，请对照双纵轴阅读超参数曲线。左侧纵轴为 R-1 ，右侧纵轴为平均精度均值或重排耗时，横轴分别为困难负样本数与候选集大小，蓝色柱表示每查询重排毫秒数，绿色与橙色折线分别表示两项指标走势，虚线峰值与柱高共同指示效率边界，阅读时请先看折线升降再看柱高增长。该分析表明困难样本与候选规模需联合权衡，任一维度过大都会带来噪声或耗时。

[![原论文 Figure 12：Ablation of hyperparameters K_h and K_g.](https://arxiv.org/html/2611.35952v1/Hyper-Parameter.svg)](https://arxiv.org/html/2611.35952v1/Hyper-Parameter.svg)

*论文图 12：困难负样本数与候选集大小对精度与耗时的权衡（原论文 Figure 12）。*

像素显示困难负样本数从 0 增至 128 时， R-1 与平均精度均值同步攀升并在 128 处达峰，增至 160 后略有回落，提示过多困难样本可能引入噪声梯度。候选集从 0 增至 50 时性能跃升最明显， 150 后趋于平稳，而重排耗时从 0 毫秒升至 23.77 毫秒， 250 时达 38.14 毫秒。本文取 128 与 150 以平衡精度与效率，语音段数 m 取 32 的依据见正文文字， m 为 48 时因过度切分导致 R-1 回落，该趋势未在当前图中展示。该取值在附录超参数表中亦有记录，与训练轮次与优化器设置相互配合。

### 假设边界复现核对与工程选型建议

数据集基于预设描述录制与合成，虽插入语气词与变速扰动，仍未覆盖自发描述中的自我纠正、表述中断与自由措辞。整体语音质量偏高，对重背景噪声、多人重叠与远场混响等复杂声学条件覆盖不足。测试集 6,156 条查询均为真人录制，虽保证真实性，但训练集中合成语音占比与真实分布的匹配程度未充分论证，跨设备与跨信道泛化仍属未知。附录指出自发口语与远场混响尚未纳入，未来需采集更具挑战的真实声学条件。

在受控扰动下，本文方法表现出相对稳定。高斯白噪声 30% 查询受扰时， R-1 下降 1.45 个百分点，而最强两阶段基线下降 6.92 个百分点。环境噪声同比例下分别下降 0.64 与 1.42 个百分点。说话人替换 30% 时，本文方法下降 0.28 个百分点，而单正样本对比目标下降 1.77 个百分点。这些证据均来自信噪比为 0 至 20 dB 的人工加噪与声音替换，信噪比写法保留原文整组形式，未在真实远场或重叠语音中验证。上述信噪比区间覆盖轻度至中度干扰，重度遮蔽下的表现仍有待进一步检验。

为量化直接检索相对转写级联的延迟优势，下表对比 4 种语音识别模型仅转写阶段耗时与本文端到端全量检索耗时，测试硬件为单卡，查询批大小为 1 ，指标为总秒数与相对倍率。该子集保留最快、常用与最慢三档，完整四行见原文完整 Table 12 ，本精简表未列出其余两行，阅读时仅在展示子表内比较相对快慢。

| Model | Total Time (s) ↓ | Rel. Time ↓ |
| --- | --- | --- |
| Moonshine [24] | 1780.7 | 11.74× |
| Whisper [41] | 559.7 | 3.69× |
| Pro-SPA (Ours) | 151.7 | 1.00× |

在单张 A40 上，本文方法完成 6,156 条查询检索共需 151.7 秒，相对倍率为 1.00× 。仅转写阶段， Whisper 需 559.7 秒为 3.69× ， Moonshine 需 1,780.7 秒为 11.74× ，均未计入后续文本检索耗时。训练代价为第一阶段 8 张 A40 共 5 个轮次，第二阶段 2 张 A40 共 10 个轮次，推理期重排 150 个候选约增加 23.77 毫秒。精度与延迟的权衡表明，候选集继续增大至 250 时性能几乎不变而耗时升至 38.14 毫秒，因此 150 为实用折中。

复现核对方面，论文正文给出公开代码库与匿名仓库两个链接，本次第三方检查显示两者均可访问，但第三方可达不等同于作者长期维护，原文未披露随机种子与完整环境配置，附录虽补充超参数与平台截图，但未提供一键运行脚本说明。演示方面，匿名仓库含可播放语音样例与分步走查视频，建议对照基线错误案例试听颜色词误识别与停顿影响，不臆测未提供的听感。选型上，若查询必为规范文本且环境安静，两阶段仍可用，若涉及口语变体与噪声，直接端到端更稳妥，但需承担局部重排的额外计算。建议复现时先核对语音采样率与图像尺寸，再比对候选规模与困难负样本数是否一致。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音重采样至 16 kHz 并转为 128 通道对数梅尔谱，原文未披露帧移，图像缩至 224×224 ，局部为 32 个语音段与 64 个图像区域并映射至 512 维，推理重排前 150 个候选，训练困难负样本为 128 个
- **训练与评测数据**：训练集含 34,054 张图像、 11,003 个身份与 68,126 条语音查询，测试集含 3,074 张图像、 1,000 个身份与 6,156 条语音查询且仅为真人录制，另有 912 名说话人覆盖 13 个国家和地区，合成部分取自 289 名参考音色
- **算力与训练耗时**：第一阶段用 8 张 A40 训练 5 个轮次，第二阶段用 2 张 A40 训练 10 个轮次，精度为 bf16 ，推理在单张 A40 上以批大小 1 完成全量测试
- **核心超参数与配置**：优化器为 AdamW ，第一阶段学习率为 2×10−5 ，权重衰减为 0 ，预热 160 步，第二阶段学习率为 10−4 ，权重衰减为 10−4 ，温度分别为 0.01 与 0.07 ，低秩适配秩为 128 ，注意力头数为 8
- **推理速度与部署开销**：端到端检索 6,156 条查询共需 151.7 秒，相对倍率为 1.00× ，重排 150 个候选约需 23.77 毫秒， 250 个候选约需 38.14 毫秒，转写阶段 Whisper 需 559.7 秒， Moonshine 需 1,780.7 秒
- **开源产物与协议状态**：论文正文给出公开代码库与匿名仓库两个链接，本次第三方检查显示均可访问，但第三方可达不等同于作者长期维护，原文未披露运行环境与一键脚本，附录含平台截图与演示视频
- **附录与补充材料要点**：附录含训练超参数表、录制平台流程、语速与属性误差分析、候选语音合成模型对比、四种语音识别转写对比、噪声与说话人鲁棒性、负采样与聚合消融及多组注意力与排序可视化，并声明局限于预设描述与较高语音质量

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.35952v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Pro-SPA在3074张图像与6156条人工录音查询上R-1达63.42，超越最强级联RDE的61.61并远高于通用语音图像方法的33.89。

- 核心优势：直接消融显示仅ISA的M1为54.01，去ISA的M2退化至39.38，双分支M3为57.63，完整校准后达63.42，验证全局局部互补因果。

- 核心优势：以WER阈值20%与30%加语义相似度0.75的分层校验构建37128图74282语音配对数据，测试仅用人录保证真实评估。

- 主要短板：结论限于预定义描述朗读或受控合成英语查询，未覆盖自发口述自我纠正与强背景噪声多人重叠远场混响条件。

- 主要短板：mAP仅55.21略高于MRA的55.13与RDE的55.07且全文无统计显著性检验，单数据集评估无跨库跨语种泛化验证。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
