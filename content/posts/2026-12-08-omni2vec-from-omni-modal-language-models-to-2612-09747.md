---
title: "Omni2Vec: From Omni-Modal Language Models to Unified Embeddings"
date: 2026-12-08
draft: false
tags: [统一多模态检索, 对比学习, LoRA, 多模态学习]
categories: [论文速递]
description: "针对任意模态间检索中语义相关与输出模态要求经常冲突的问题，Omni2Vec 用多正例对比学习把 Qwen2.5-Omni 转成统一嵌入器并用固定判别方向校准查询，在 MMEB-V3 190 个任务上以约 3,000,000 次公开数据训练得到 54.7 分的总分领先同规模公开对比，并在 OmniSET 上把模态条件检索从 0.70% 提升到 77.64%，代价是图像与视频仍落后更大规模模型且强校准会损伤语义排序。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.09747"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Omni2Vec 把全模态大模型转成统一检索向量"
paper_digest_original_title: "Omni2Vec: From Omni-Modal Language Models to Unified Embeddings"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.09747v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.09747v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.09747v1.pdf"
paper_digest_primary_task: "统一多模态检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "对比学习"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对任意模态间检索中语义相关与输出模态要求经常冲突的问题，Omni2Vec 用多正例对比学习把 Qwen2.5-Omni 转成统一嵌入器并用固定判别方向校准查询，在 MMEB-V3 190 个任务上以约 3,000,000 次公开数据训练得到 54.7 分的总分领先同规模公开对比，并在 OmniSET 上把模态条件检索从 0.70% 提升到 77.64%，代价是图像与视频仍落后更大规模模型且强校准会损伤语义排序。"
paper_digest_reader_sections: [{"heading":"语义相关为何会取回错误模态","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Omni2Vec 把全模态大模型转成统一检索器的整体链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"掩码池化与多正例对比如何处理假负例","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"固定判别方向的查询校准怎样控制输出模态","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"190 个任务上的公开数据对比与规模变化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态依从与视觉预算的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Eastern Institute of Technology, Ningbo","Shanghai Jiao Tong University"],"name":"Xuan Lu"},{"affiliations":["Eastern Institute of Technology, Ningbo"],"name":"Haohang Huang"},{"affiliations":["Tongji University"],"name":"Qiang Li"},{"affiliations":["Independent Researcher"],"name":"Weixiong Lin"},{"affiliations":["Eastern Institute of Technology, Ningbo"],"name":"Anhao Zhao"},{"affiliations":["Eastern Institute of Technology, Ningbo","Shanghai Jiao Tong University"],"name":"Junlong Tong"},{"affiliations":["University of British Columbia"],"name":"Yuxuan Zhang"},{"affiliations":["Google AI Research"],"name":"Rui Meng"},{"affiliations":["Eastern Institute of Technology, Ningbo"],"name":"Xiaoyu Shen"}]
paper_digest_abstract_sha256: "3dc124a9e84d3a463092a06261e02a70e6b9bd26a7b03f0db4281ac22f572dbb"
paper_digest_sidecars: {"citation.bib":{"sha256":"793870a44c455f3821f7aeac11b1d7210b7216e75bd479cd9997f36db5c3fc6d","url":"/audio-research-portal/client/papers/2026-12-08/2612-09747/citation.bib"},"citation.json":{"sha256":"cdd12ba5d55545efe5ff21029d2e319b0279fedda8a699a12bc5ca61fc61eaff","url":"/audio-research-portal/client/papers/2026-12-08/2612-09747/citation.json"},"citation.ris":{"sha256":"5f01a9d52c9619f4b58b08dfc9eac26439de9019568c6581fa56cb1cd39d7c1a","url":"/audio-research-portal/client/papers/2026-12-08/2612-09747/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"727886ce1bf59042870375705c084350b26e020df5ba4d78c63399193b22d4bd","url":"/audio-research-portal/client/papers/2026-12-08/2612-09747/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "30b4c497a265db977d443ac1eb92b48b47051e1e6e2d419d2f3211589e83c9ae"
paper_digest_api_reader_plan_sha256: "e738624f99e3208030f5cf31e4385caf66715eb3a3c2d752101c87175701316c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "70d9a2c7ca32413d1b50379221ec43306785cc18aaae11687e096cfd551be333"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "b038e12e4f38fe7305f4843fbb6aeddc53adc06df94710769b7223c7699d9da2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2657940b85a153e35df30e711afed78a4dab72cf4da9daf0fc0757b1663e87c5"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "245299b8f464581e3630798f5a141a6e47c1d117a6e66933e5980cbee438cf14"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Omni2Vec 把全模态大模型转成统一检索向量

> 英文题目：*[Omni2Vec: From Omni-Modal Language Models to Unified Embeddings](https://arxiv.org/abs/2612.09747v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 8.0/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 8.2/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Xuan Lu：Eastern Institute of Technology, Ningbo；Shanghai Jiao Tong University
- Haohang Huang：Eastern Institute of Technology, Ningbo
- Qiang Li：Tongji University
- Weixiong Lin：Independent Researcher
- Anhao Zhao：Eastern Institute of Technology, Ningbo
- Junlong Tong：Eastern Institute of Technology, Ningbo；Shanghai Jiao Tong University
- Yuxuan Zhang：University of British Columbia
- Rui Meng：Google AI Research
- Xiaoyu Shen：Eastern Institute of Technology, Ningbo

## 📌 核心摘要

**问题与瓶颈：** 任意到任意检索要求查询与候选均可为文本、图像、视频或音频，模型需将其映射到同一指令感知向量空间并以内积排序。已有视觉语言嵌入多限于图文，面对动作标签对应多段视频、同页多问题、同一工具被多请求调用等异构相关定义时，单正例对比会把有效匹配误作负例。跨模态检索还要求语义相关与模态依从同时成立，而同模态批量内比较无法监督公共模态偏置，导致语义对齐模型难以按指令返回指定模态。

**核心思路与方法架构：** 与最接近的 VLM2Vec 范式相比，增量在于将起点换为全模态大模型 Qwen2.5-Omni 的 Thinker 组件并保留其视觉与音频前端。音频重采样至 16 kHz，视觉与指令词元一同进入冻结的语言骨干得到隐状态序列，再经掩码均值池化与 L2 归一化得到查询或候选向量。语言骨干冻结并仅更新秩为 16 的 LoRA 适配器，查询与候选共享同一编码器。训练采用任务标识与目标身份感知的多正例对比目标配合源内同质全局批量，推理阶段以固定线性判别分析方向对查询做残差校准而不改动候选索引。

**关键实验与核心代价：** 在 MMEB-V3 的 190 个任务上，Omni2Vec 7B 总体得分为 54.7，高于同表可比规模基线中的 Omni2Vec 3B 的 52.6 与 AuroLA-Omni 7B 的 48.2。分家族上 7B 在音频以 53.5 高于 AuroLA-Omni 7B 的 50.5，原文报告高出 3.0 分，在文本以 43.4 高于 Qwen3-VL-Embedding 8B 的 42.4，原文报告高出 1.0 分，在视觉文档以 77.8 高于 E5-Omni 7B 的 75.4，原文报告高出 2.4 分，但在图像与视频分别以 67.4 与 49.6 低于 Qwen3-VL-Embedding 8B 的 72.1 与 58.6。在 OmniSET 上固定 LDA 校准达到 Mod@1 为 99.42% 与 Joint@1 为 77.64%，原文报告较冻结基线提高 76.94 个百分点并超过最强同骨干后处理基线 39.48% 达 38.16 个百分点，与元数据过滤上界 83.75% 的差距原文报告为 6.11 个百分点。视频受控实验中 KL 蒸馏将 Video18 从 44.37 提高到 47.64，原文报告提高 3.27 分。代价是校准强度从 0.7 增至 0.9 时目标内语义准确率从 78.51% 降至 75.87%。

**适用边界与深读导览：** 结论成立于约 317 万次公开数据曝光、8 帧与约 100 万像素视觉预算及冻结索引检索条件下，未覆盖数亿级专有或合成数据与 64 帧推理等更大规模设置。视频时序定位与改写指令泛化仍不稳定，混合骨干音频大幅下降提示跨预训练接口需要额外对齐。公式与批量构造可查第 3 章，规模、视觉预算、蒸馏与校准分析可查第 5 章及附录 D 的分数据集表。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/EIT-NLP/Omni2Vec> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/TIGER-Lab/MMEB-Leaderboard> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/Tencent/WeMM-Embedding/blob/main/mmeb_v3_eval/README.md> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语义相关为何会取回错误模态

通用检索把查询与候选分别编码成共享空间中的向量，再按内积排序。随着智能体应用兴起，检索对象从图文扩展到视频、音频、视觉文档、工具描述、界面轨迹与对话记忆，查询常常同时提出语义要求与输出模态要求，例如要求返回展示同一事件的视频而非描述同一事件的音频。

为建立直观认识，请先看问题示意，图中上半部分展示仅做语义匹配时可能取回错误模态，下半部分展示按指令取回指定模态的 4 组示例，箭头标明查询加指令到结果的对应关系。该示意有助于区分语义相关与模态依从两个要求，也是后文校准方法的动机来源，初学者可沿左侧查询与中间指令汇合后再排序的路径阅读。

[![原论文 Figure 1：Retrieving content in the requested modality.](https://arxiv.org/html/2612.09747v1/introduction.png)](https://arxiv.org/html/2612.09747v1/introduction.png)

*论文图 1：语义匹配与模态依从冲突示意及按指令取回指定模态的四组示例（原论文 Figure 1）。*

像素显示上半部分用狗吠音频加取回图像的指令，经过已有嵌入仍返回红色波形并标注模态错误但语义对。下半部分分四行，音频到图像返回两张吠叫的狗，图像到音频返回两段小提琴声音，图像到文本返回红色巴士描述，文本到视频返回切菜片段，每行右侧均有绿色对号，表示语义与模态同时满足。

输入可定义为内容加指令，查询与候选都可能包含文本、图像、视频、音频或其组合，输出是共享空间中的单位向量。已有路线的物理瓶颈在于，同批候选若模态相同，给它们加同一模态偏置不会改变归一化后的概率，因此对比学习本身几乎不提供模态偏好的直接监督，语义对齐好的模型仍会把语义相近但模态不符的候选排在前面。

### Omni2Vec 把全模态大模型转成统一检索器的整体链路

与最近的视觉语言基线相比，实质增量是把起点从视觉语言模型换成全模态大模型，并保留其视觉与音频前端。编码器采用 Qwen2.5-Omni 的思考组件，3B 输出 2,048 维，7B 输出 3,584 维，视觉与音频编码器冻结，只在语言骨干的注意力与前馈投影上加秩为 16 的低秩适配器，查询与候选共享同一套参数。信号规格为最大 4,096 词元，图像动态缩放上限为 1,003,520 像素，视频最多 8 帧共享同一预算，音频统一重采样到 16 kHz。

训练混合覆盖 8 个检索族，约 3,000,000 次查询正例暴露，全部来自公开数据集。下表按族给出暴露占比与来源，有助于核对后文规模讨论的数据口径，比例为查询正例计数而非去重后的媒体资产数。

| Family | Exposure share | Public data sources |
| --- | --- | --- |
| Image | 27.1% | MMEB image training collection [19]. |
| Video | 16.9% | MSR-VTT [53], MSVD [3], DiDeMo [14], LLaVA-Hound [57], and Something-Something V2 [11]. |
| Visual documents | 15.8% | PixMo-Docs [6, 55], ColPali training set [9], and VisRAG in-domain training data [56]. |
| Audio | 8.8% | AudioCaps [22], AVE [44], Clotho [7], Speech-COCO [13], FSD50K [10], NSynth [8], Speech Commands [47], and UrbanSound8K [40]. |
| Text | 13.1% | BGE-M3 training data [5], Promptriever [49], and the MS MARCO component of InF-IR [63]. |
| Tools | 9.6% | ToolRet [41] and Tool-REX [30] training sets. |
| GUI | 3.8% | AutoWebGLM [23], WebArena [62], and WebLINX [28]. |
| Memory | 4.9% | EvoTrain-180K [35], converted into query–evidence retrieval pairs. |
| Total | 100.0% | Eight retrieval families. |

表中图像占 27.1%，视频占 16.9%，视觉文档占 15.8%，文本占 13.1%，工具占 9.6%，音频占 8.8%，记忆占 4.9%，界面轨迹占 3.8%。以 1 秒音频为例，16 kHz 对应 16,000 个采样点，先经冻结的音频前端变成特征序列，再与指令词元拼接进入语言骨干，得到长度为 L、维度为 D 的隐状态，最后做掩码平均与归一化，得到一个 D 维单位向量，原文未披露音频前端输出的具体帧率。

为理解整体数据流，请看架构总览，左侧为查询与指令输入，中间为冻结前端加可训练语言骨干与共享嵌入空间，右侧为指令读取器加固定判别方向与冻结候选索引，底部三栏分别对应统一表示、多正例学习与公开混合。箭头走向是理解冻结与可训练边界的关键。

[![原论文 Figure 2：Overview of Omni2Vec. Multi-positive contrastive training builds a shared omni-modal retrieval…](https://arxiv.org/html/2612.09747v1/framework.png)](https://arxiv.org/html/2612.09747v1/framework.png)

*论文图 2：统一编码加多正例训练再加查询校准的完整链路与冻结索引关系（原论文 Figure 2）。*

像素显示查询示例为弹吉他的人加取回视频的指令，进入标注火焰的语言骨干与标注雪花的冻结前端，经过均值池化加归一化落入包含 4 类符号的球形空间。下方指令单独进入只编码文本的读取器，选出视频方向后与查询向量做残差融合，再与冻结的候选库做内积得到前列结果，底部同时展示已知正例与其他候选的分组方式。

### 掩码池化与多正例对比如何处理假负例

池化的计算目标是把变长隐状态压缩成定长单位向量，关键符号为长度 L、维度 D、掩码 \(a\) 与隐状态 \(H\)。该设计把指令词元与视觉或音频位置一视同仁地纳入平均，不设模态专用池化头，查询与候选共用同一函数。

\[\begin{aligned} \displaystyle\bar{h}_{\theta}(x,u) \displaystyle=\frac{\sum_{\ell=1}^{L}a_{\ell}H_{\theta,\ell}(x,u)}{\sum_{\ell=1}^{L}a_{\ell}}, \\ \displaystyle f_{\theta}(x,u) \displaystyle=\frac{\bar{h}_{\theta}(x,u)}{\lVert\bar{h}_{\theta}(x,u)\rVert_{2}}. \end{aligned}\]

上式先按掩码求加权平均再做除法归一化，直觉是让所有非填充位置共同决定语义重心，归一化后内积即余弦相似度，可直接用于排序与预计算。若序列仅剩一个有效位置，平均退化为该位置本身，若掩码全零则无定义，实际靠填充屏蔽与有效性检查避免。输出的单位向量进入后文的相似度计算，其梯度会回传到语言骨干的低秩参数，而冻结的前端不更新。

数据层面把异构标注统一成查询、正例与可选显式负例，并用来源限额控制暴露。图像按类分组每轮每类至多取一个且每源上限为 20,000，文档问答每页只选一个问题，文本混合中 320,000 条里有 80,000 条带来源负例。目标身份由语义目标决定而非模态决定，例如同一动作标签的不同视频共享身份，同一视频的不同问题可能对应不同答案。

\[\mathcal{L}_{\mathrm{MP}}=-\frac{1}{|\mathcal{V}|}\sum_{i\in\mathcal{V}}\log\frac{\sum_{j\in\mathcal{P}_{i}}\exp(z_{ij})}{\sum_{j\in\mathcal{C}_{i}}\exp(z_{ij})}.\]

该损失的分子汇集同一查询的全部有效正例，分母汇集同一任务的全部相容候选，\(z\) 为查询与候选内积除以 0.02 后的对数几率，\(V\) 为有效查询集合。当每个查询只有一个正例时退化为常规单正例对比，有多个重复目标时则最大化其概率总和。温度很小时分布尖锐，假负例惩罚更重，温度很大时区分度下降。分子分母都来自跨设备收集的候选，梯度可经可微收集流到远端编码器，填充项被屏蔽，损失按全局有效查询数平均。

### 固定判别方向的查询校准怎样控制输出模态

校准要解决的是混合候选池中的模态选择，编码器与候选向量都冻结，只动查询。先用 20,886 个去重训练候选估计 4 个模态的均值与池化协方差，做收缩后再求线性判别方向，并按目标与非目标的均值分数差做缩放，使每个方向在训练数据上的目标减非目标均值差为 1。该缩放统一的是分数间隔而非向量范数，方向保持不变。指令读取器把指令单独编码成向量，经非仿射层归一化加线性分类选出预测的目标模态。

\[\begin{aligned} \displaystyle\widehat{m}_{i} \displaystyle=\arg\max_{m\in\mathcal{M}}p_{\psi}(m\mid u_{i}), \\ \displaystyle\widetilde{q}_{i} \displaystyle=\operatorname{norm}\left(q_{i}+\alpha w_{\widehat{m}_{i}}\right). \end{aligned}\]

上式先取分类概率最大的模态，再把对应方向按共享强度 \(\alpha\) 加到原查询上后重新归一化，原文开发集选定 \(\alpha = 0.7\)。直觉是把查询沿着能区分目标模态的线性方向推动一步，强度为零时退化为普通检索，强度很大时模态信号压倒语义。输出的校准查询仍是单位向量，可直接复用原有内积索引，不改候选、不做模态过滤，普通无模态要求的查询仍用原向量。

\[\begin{aligned} \displaystyle s(i,j\mid u_{i}) \displaystyle=\widetilde{q}_{i}^{\top}d_{j} \\ \displaystyle=\frac{q_{i}^{\top}d_{j}+\alpha w_{\widehat{m}_{i}}^{\top}d_{j}}{Z_{i}}, \end{aligned}\]

展开后可见排序分数等于原相似度加缩放后的判别分数再除以与候选无关的归一化因子 \(Z\)，因此排序等价于在原分上加一项线性模态分。同一模态内不同候选的该项仍有差异，所以校准既改变跨模态偏好，也会扰动目标模态内的语义顺序。\(Z\) 只与查询有关，不影响同一查询下候选的相对顺序，梯度不更新任何参数，推理时只需一次方向加法与一次归一化。

### 190 个任务上的公开数据对比与规模变化

评测以 MMEB-V3 190 个任务为主，含 37 个图像、18 个视频、24 个视觉文档、11 个音频、53 个文本与 47 个智能体任务，其中工具、界面与记忆合并为智能体。图像、视频、音频与智能体用 Hit@1，文本与视觉文档用 nDCG@5，总分按任务数加权平均。公平性口径限定为公开数据与可比规模，部分视觉语言基线不支持音频，其总分把缺失模态计为零，通用列则只在可用任务上平均，附录另有更大规模语料的对照。

主结果对比了 12 组基线配置与两个 Omni2Vec 规模，下表保留了各模态列与通用列和总分列，教学时应先看列方向与缺失符号，再比较同列数值。

| Model | Image | Video | VisDoc | Audio | Text | Agent | Common∗ | All |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| # of Datasets → | 37 | 18 | 24 | 11 | 53 | 47 | 179 | 190 |
| Qwen3-VL-Embedding (2B) | 69.5 | 55.9 | 70.6 | - | 39.2 | 39.3 | 51.4 | 48.4 |
| Qwen3-VL-Embedding (8B) | 72.1 | 58.6 | 70.9 | - | 42.4 | 38.4 | 53.0 | 49.9 |
| VLM2Vec-Qwen2VL (7B) | 63.6 | 33.8 | 32.6 | - | 22.2 | 19.7 | 32.7 | 30.8 |
| VLM2Vec-V2.0 (2B) | 63.3 | 34.7 | 68.6 | - | 24.5 | 28.7 | 40.6 | 38.2 |
| GME (7B) | 55.2 | 38.4 | 75.2 | - | 37.1 | 35.6 | 45.7 | 43.0 |
| WAVE (7B) | 41.5 | 43.1 | 42.8 | 31.8 | 13.7 | 11.3 | 26.0 | 26.0 |
| Omni-Embed-Nemotron (3B) | 43.4 | 41.4 | 71.1 | 36.5 | 39.2 | 36.5 | 43.5 | 43.5 |
| LCO-Embedding-Omni (7B) | 49.6 | 48.4 | 68.7 | 43.2 | 32.4 | 27.8 | 41.3 | 41.3 |
| E5-Omni (3B) | 63.5 | 48.9 | 73.5 | 30.8 | 26.7 | 36.9 | 44.6 | 44.6 |
| E5-Omni (7B) | 70.5 | 50.8 | 75.4 | 43.0 | 26.9 | 36.7 | 47.1 | 47.1 |
| AuroLA-Omni (3B) | 63.8 | 48.9 | 69.2 | 46.8 | 35.2 | 36.5 | 47.3 | 47.3 |
| AuroLA-Omni (7B) | 66.3 | 52.0 | 69.7 | 50.5 | 36.5 | 34.1 | 48.2 | 48.2 |
| Omni2Vec (3B) | 66.6 | 46.8 | 75.0 | 49.8 | 41.7 | 45.2 | 52.6 | 52.6 |
| Omni2Vec (7B) | 67.4 | 49.6 | 77.8 | 53.5 | 43.4 | 47.9 | 54.7 | 54.7 |

在该表所示范围内，Omni2Vec 7B 总分 54.7% 居首，3B 以 52.6% 居次，音频 53.5%、文本 43.4%、智能体 47.9% 均为同表最优，视觉文档 77.8% 领先同表第 2 名 2.4 个百分点。未胜出项同样明确，图像 67.4% 与视频 49.6% 均低于 Qwen3-VL-Embedding 8B 的 72.1% 与 58.6%，视频差距更大。3B 的音频分数为 49.8%，在同表排第三，位于 Omni2Vec 7B 的 53.5% 和 AuroLA-Omni 7B 的 50.5% 之后。智能体分数为 45.2%，仅次于 Omni2Vec 7B 的 47.9%，排第二。

为观察规模变化，请看随训练步数变化的曲线，横轴为对数刻度的优化步数，纵轴为 190 个任务的平均分，另两面板为公共尺度下的平均训练损失。早期快速上升后增益放缓是判断数据与模型权衡的关键。

[![原论文 Figure 3：Downstream performance and training dynamics.](https://arxiv.org/html/2612.09747v1/fig/scaling.png)](https://arxiv.org/html/2612.09747v1/fig/scaling.png)

*论文图 3：两种规模随训练步数变化的下游分数与训练损失曲线（原论文 Figure 3）。*

像素显示左图 7B 全程在 3B 之上，1,000 步到 10,000 步分别从 42.43 升到 50.38 与从 44.88 升到 51.25，后续近 39,498 步再升 2.18 与 3.44 到 52.56 与 54.69。中图损失从约 3.5 骤降到 0.3 附近，右图放大 5,000 步后仍在 0.15 到 0.50 间波动，7B 在 99 个窗口中有 78 个更低，说明延长训练仍带来损失下降与分数提升，但单位更新的回报递减。

### 模态依从与视觉预算的消融证据

OmniSET 用 202 组跨 4 模态的等价内容构造 12 个有向关系，共 2,424 个查询，每个查询的候选池混合多模态。Mod@1 只看首位是否符合要求的目标模态，Joint@1 要求模态与语义身份同时正确，WT@1 把每个方法的排序限制在目标模态内再算语义首位正确率，用于分离模态选择与语义保持。该诊断没有人工听测参与，均为自动检索正确率，同一内容在不同关系下复用相同候选池，原始与改写指令共享内容但分别评测。这种设计使语义正确但模态错误的候选被记为失败，从而暴露纯语义匹配的不足。

后处理对比共享冻结的 Omni2Vec 骨干，下表按预训练模型、冻结基线、后处理基线与校准变体分组，最后一行为元数据硬过滤的上界。读表时注意前两组的方向数不同，12 个方向与 6 个方向的汇总不可直接跨组比较总量。冻结基线在混合池中几乎完全偏向语义相近但模态不符的候选，目标条件映射与查询库划分在此基础上引入指令路由，但仍保留原始索引与内积检索。

| Method | Mod@1 | Joint@1 |
| --- | --- | --- |
| Pretrained Models: T/I/V/A (12 directions) |  |  |
| WAVE (7B) [43] | 7.76 | 7.59 |
| Omni-Embed-Nemotron (3B) [54] | 0.04 | 0.04 |
| LCO-Embedding-Omni (7B) [50] | 15.47 | 14.32 |
| E5-Omni (3B) [4] | 11.55 | 10.81 |
| E5-Omni (7B) [4] | 8.00 | 7.34 |
| AuroLA-Omni (3B) [51] | 13.16 | 11.43 |
| AuroLA-Omni (7B) [51] | 8.00 | 7.18 |
| Pretrained Models: T/I/V (6 directions) |  |  |
| VLM2Vec (Qwen2-VL-7B) [19] | 3.88 | 3.71 |
| VLM2Vec-V2 (2B) [33] | 1.57 | 1.24 |
| Qwen3-VL-Embedding (2B) [27] | 6.52 | 6.02 |
| Qwen3-VL-Embedding (8B) [27] | 5.28 | 4.79 |
| GME (7B) [58] | 5.12 | 4.54 |
| Post-hoc Baselines on Frozen Omni2Vec: T/I/V/A |  |  |
| GR-CLIP [25] | 0.54 | 0.54 |
| Procrustes (Global) [37] | 10.52 | 9.69 |
| Procrustes (TC) | 39.81 | 29.66 |
| OLS (Global) [37] | 29.21 | 20.21 |
| OLS (TC) | 65.18 | 39.48 |
| QB-Norm: IS (Global) [2] | 0.37 | 0.37 |
| QB-Norm: DIS (Global) | 0.58 | 0.50 |
| QB-Norm: IS (TC) | 1.61 | 1.61 |
| QB-Norm: DIS (TC) | 0.70 | 0.62 |
| Omni2Vec Variants: T/I/V/A |  |  |
| Frozen Base | 0.83 | 0.70 |
| Fixed LDA + Dev-selected Strength (Ours) | 99.42 | 77.64 |
| Metadata-assisted Reference: T/I/V/A |  |  |
| Keyword + Hard Filtering | 100.00 | 83.75 |

像素对应的数值为冻结基线仅 0.83% 的 Mod@1 与 0.70% 的 Joint@1，固定判别方向加 0.7 强度后达到 99.42% 的 Mod@1 与 77.64% 的 Joint@1，相对冻结基线提升 76.94 个百分点。最强的目标条件最小二乘基线为 39.48% 的 Joint@1，本文方法高出 38.16 个百分点。与 83.75% 的硬过滤上界相比，差距从 83.05 个百分点收窄到 6.11 个百分点，说明不改索引也能接近显式过滤的效果，同时保留标准内积检索流程。

#### 视觉输入预算的敏感性

视频预算分析固定用 Omni2Vec 7B，参考设置为 8 帧加 1,003,520 像素。为保证不同配置可比，本节最大长度统一设为 8,192，而主评测用 2,048，因此 8 帧 1M 参考在本节为 49.70%，与主表的 49.60% 有 0.10 个百分点的评测条件差异。处理器保留视觉词元，实际输入长度随帧数与像素预算变化，同一预算在帧数与分辨率之间的分配方式直接影响时序覆盖与单帧细节。

| Task | 8 frames 1M | 8 frames 4M | 32 frames 1M | 32 frames 4M |
| --- | --- | --- | --- | --- |
| Action classification (5) | 60.09 | 60.49 | 58.86 | 65.95 |
| Video retrieval (5) | 43.61 | 39.93 | 47.55 | 46.37 |
| Video QA (5) | 58.31 | 57.04 | 58.35 | 58.20 |
| Temporal grounding (3) | 28.18 | 25.40 | 28.34 | 23.07 |
| All video tasks (18) | 49.70 | 47.97 | 50.49 | 51.21 |

表中 8 帧下把像素从 1M 加到 4M 反而从 49.70% 降到 47.97%，32 帧下同样加像素则从 50.49% 升到 51.21%，说明分辨率收益依赖帧数。动作分类在 32 帧 4M 下比参考高 5.86 个百分点，但仅加分辨率几乎无增益。视频检索在 32 帧 1M 下高 3.94 个百分点，表明同等像素分散到更多帧更有利于覆盖。视频问答在两端配置间总体稳定，但单个数据集分化明显。时序定位下降 5.11 个百分点，主要来自单个数据集 16.25 个百分点的大幅回落，而另两个数据集分别提升 0.41 与 0.50 个百分点。

图像把预算从 1M 经 2M 加到 4M 时，37 个任务平均从 67.33% 经 66.14% 降到 65.61%，下降主要由文档问答驱动，其中文档问答从 70.90% 降到 38.30%，信息图问答从 54.40% 降到 29.30%。视觉文档检索同期几乎不变，依次为 73.68%、73.79% 与 73.69%，文档问答与文档检索的差异在此显现，面向检索的页面表示对分辨率更不敏感，维多雷文档问答仅从 57.49% 变到 57.95%。

#### 蒸馏目标与校准强度的取舍

在相同视频预算下，教师为 WeMM-Embedding 9B，用 8 帧与约 1M 像素达到 64.26% 的总体命中率，相对 Omni2Vec 7B 的 49.70% 高 14.56 个百分点。从已训练检查点继续 128 步对照中，755 个训练查询复用相同候选与预算，单正对比为 49.73%，加入相对分布对齐为 49.83%，仅高 0.10 个百分点。从基座用 400,000 对视频文本训练一个周期时，数据顺序、在批候选与优化计划完全一致，单正对比、仅用分布对齐与两者等权混合形成可比对照。

判别方向在训练候选上估计，共用 20,886 个去重候选并排除评测候选，均值按 4 种模态计算，池化协方差经收缩处理，收缩系数为 0.1，嵌入维度为 3,584。未缩放方向经逆协方差乘均值差得到，再按目标与其余类的均值分离度归一，使每类方向在训练数据上具有单位分离度。指令阅读器对指令文本单独编码，经无仿射层归一化与四分类线性层预测目标模态，用逆频加权交叉熵训练，全批量为 70 条指令，最多 300 步，每 25 步评测并按开发集交叉熵选点。

轻量适配对照显示，仅用查询表示的残差适配把原始指令下的联合正确率从 0.70% 提升到 29.50%，目标内正确率保持 83.58%。加入指令表示后联合正确率进一步到 49.46%，目标内正确率为 83.90%。改写指令下两者分别回落到 25.48% 与 35.20%，而目标内正确率仍在 82.85% 与 83.53% 以上。联合正确率变化远大于目标内正确率，说明指令相关的模态选择仍是难点，这也促使后续采用训练导出的判别方向进行显式校准。

分组柱状汇总了上述可比对照在分类、检索、问答、时序定位与总体 5 组指标上的结果，3 种颜色自左向右依次为单正对比、混合目标与仅用分布对齐。该导读为理解总体 3.27 个百分点增量的来源提供位置指引，柱高差异同时反映任务绝对难度与目标带来的相对增益，其中分类与时序定位的绝对高度差异最大，检索与问答居中。

[![原论文 Figure 4：Training objectives under a fixed video budget.](https://arxiv.org/html/2612.09747v1/kl_training_objectives.svg)](https://arxiv.org/html/2612.09747v1/kl_training_objectives.svg)

*论文图 4：固定视频预算下三种训练目标在分类检索问答定位与总体命中率上的分组对比（原论文 Figure 4）。*

分组对比显示仅用相对分布对齐在 5 组均为最高，分类从 55.71% 经 57.02% 升至 57.65%，检索从 39.52% 经 41.36% 升至 42.89%，问答从 49.47% 经 52.91% 升至 54.56%，时序定位从 25.07% 经 26.89% 升至 27.35%，总体从 44.37% 经 46.50% 升至 47.64%，提升 3.27 个百分点并超过混合目标 1.14 个百分点。增益不限于检索，18 个任务中有 15 个获益，问答平均提升约 5.1 个百分点，检索提升约 3.37 个百分点。教师在其训练批内首位即命中标注正例的比例达 99.18%，其相对排序仍为学生提供有效监督。

校准强度在 0 到 0.9 间以 0.1 步长扫描，最终配置经源内开发集选为 0.7。冻结基线目标内正确率为 83.75%，联合正确率仅 0.70%，差距达 83.05 个百分点。随强度增大，模态依从持续上升，联合正确率先升后降，目标内正确率在 0.1 处微升至 83.99% 后回落。从 0.5 到 0.6，联合正确率从 65.10% 升到 77.31%，目标内正确率从 81.68% 降到 79.99%。从 0.6 到 0.7，联合正确率小幅增加 0.33 个百分点，目标内正确率下降 1.48 个百分点。

从 0.7 到 0.9，模态依从从 99.42% 升到 99.92%，但联合正确率从 77.64% 降到 75.83%，目标内正确率从 78.51% 降到 75.87%。在 0.7 处两者差距收窄到 0.87 个百分点，在 0.9 处仅 0.04 个百分点，但后者目标内正确率比冻结基线低 7.88 个百分点。结果区分了成功的模态选择与语义保持，说明评估条件检索需要同时报告联合正确率与目标内正确率。

### 结论成立的前提代价与复现边界

总分领先的前提是限定在公开数据与可比规模内，附录更大规模对照显示视频与图像仍有明显差距，且视频在相同帧数与像素预算下仍落后，说明更广的视频覆盖与更强的时序监督是主要短板。混合主干把非音频任务做到基本持平，但音频大幅落后，提示分开预训练的音频编码器与语言骨干仅靠投影加适配难以完全对齐，需要额外的音频语言对齐对照才能确认。阅读时需把主表内同管线测得的分数与附录跨数据规模对照并列看待，前者支撑可比规模下的领先判断，后者提示扩大视频覆盖仍是后续重点。

代价集中在三处，一是训练仍在继续获益但后期单位更新回报递减，二是提高分辨率或帧数并非单调获益，文档问答与时序定位可能受损，三是校准强度推高模态依从的同时会侵蚀目标内语义排序，联合指标先升后降，因此部署时需按来源内开发集另选强度而非盲目加大。评测未报告方差与置信区间，无人工听测，均为自动指标，失效案例与长尾分布讨论有限。具体而言，文档问答对分辨率变化更为敏感，而视觉文档检索相对平稳，时序定位在高帧高像素组合下波动明显。

复现方面，训练数据配方、日志、中间检查点与权重按原文说法全部发布，但本次仅核验到论文提及的第三方可访问链接，未确认作者资源的长期可运行状态。按披露的超参数与 8 卡批量可在公开数据上重走流程，推理只需冻结索引加一次查询变换，延迟与显存等工程指标原文未披露，选型时应先在目标模态分布与帧像素预算下复测再决定是否采用校准。使用时应先核对数据许可与处理脚本版本，再在自有分布上复测关键指标。

从执行过程看，训练侧以来源内同质批量组织比较，多正例目标容纳共享类别或同一媒体等合法重复，避免把有效匹配误作负例；校准侧冻结编码器与候选索引，先由训练候选估计线性判别方向并按目标与其余类的均值分离做缩放，再由指令读器选定目标模态方向，以共享强度做残差更新，从而在不改索引的条件下兼顾语义相关与模态依从。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频统一重采样到 16 kHz，图像最大 1,003,520 像素，视频最多 8 帧共享同一像素预算，最大序列长度 4,096 词元，原文未披露每秒帧率与声学窗长
- **训练与评测数据**：八个检索族约 3,000,000 次查询正例训练暴露，含图像视频视觉文档音频文本工具界面轨迹与记忆，均来自公开数据集，OmniSET 仅用于评测与校准统计
- **算力与训练耗时**：8 张 NVIDIA H100，3B 与 7B 各 49,498 次优化更新，全局批量 64，每设备批量 8，无梯度累积，训练耗时原文未披露
- **核心超参数与配置**：AdamW 峰值学习率 1×10-5，1,000 步预热后线性衰减，对比温度 0.02，LoRA 秩 16 缩放 64 丢弃 0.1，语言骨干可训练约 40,400,000 参数，校准强度 0.7
- **推理速度与部署开销**：查询与候选独立编码并用内积检索，候选索引冻结可预计算，视觉预算与帧数影响输入长度，原文未披露延迟吞吐显存与 RTF
- **开源产物与协议状态**：原文声称发布数据配方训练日志中间检查点权重与评测结果，本次仅核验到论文提及的第三方可访问链接，未确认作者仓库的持续可运行状态
- **附录与补充材料要点**：附录给出八族数据源构造采样与验证规则，按族损失曲线，20,886 个训练候选估计的判别方向，指令读取器训练与 3,604 条来源内开发集选参，以及更大规模语料对比

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.09747v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在190任务MMEB-V3上总体54.7领先同表可比规模基线，并在音频文本视觉文档智能体四个家族同时领先。

- 核心优势：固定LDA校准在OmniSET上Joint@1达77.64%，较冻结基线提升76.94个百分点并大幅超越OLS等同骨干后处理基线。

- 核心优势：提出任务身份感知多正例对比与源内同质全局批量，系统性容纳异构相关定义下的多正例匹配关系。

- 主要短板：图像67.4与视频49.6仍低于Qwen3-VL-Embedding 8B的72.1与58.6，在第 5.4 节的 8 帧、约 100 万像素、最大序列长度 8,192 的同预算对照中，视频平均 Hit@1 为 49.70%，比 WeMM 9B 的 64.26% 低 14.56 个百分点。

- 主要短板：校准强度从0.7增至0.9时目标内语义准确率从78.51%降至75.87%，接近饱和的模态依从扰动目标内排序。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
