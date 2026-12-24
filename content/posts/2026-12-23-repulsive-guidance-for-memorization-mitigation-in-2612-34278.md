---
title: "Repulsive Guidance for Memorization Mitigation in Text-to-Music Diffusion Models"
date: 2026-12-23
draft: false
tags: [音乐生成, 扩散模型, 主观评测, 离线推理]
categories: [论文速递]
description: "在 Tango 的 MusicBench 实验中，推理期双轨迹排斥引导通过早期推离与累计风险选样降低训练音频相似度，大体保留保真度，但带来约 1.78 倍整批耗时，且相似度收益幅度有限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.34278"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "排斥引导如何缓解文本到音乐扩散模型的记忆化"
paper_digest_original_title: "Repulsive Guidance for Memorization Mitigation in Text-to-Music Diffusion Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.34278v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.34278v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.34278v1.pdf"
paper_digest_version_manifest_sha256: "26862006a7b603f9080a3e3d084188e6de3af4dfcde68e0ea993fedd5d44ce8f"
paper_digest_primary_task: "音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"setting","id":"setting.offline-inference","label":"离线推理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 5.6
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在 Tango 的 MusicBench 实验中，推理期双轨迹排斥引导通过早期推离与累计风险选样降低训练音频相似度，大体保留保真度，但带来约 1.78 倍整批耗时，且相似度收益幅度有限。"
paper_digest_reader_sections: [{"heading":"文本到音乐扩散模型为何会在保真与记忆化之间受困","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"排斥引导怎样用双轨迹采样改变去噪路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"距离归一化、分轨迹排斥与风险选样的具体规则","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主干训练与推理期干预各自改变什么","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果、风险代理检验与听测一致性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"排斥强度、应用时长与示例频谱的消融边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"计算开销、判定边界与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["AI Graduate School, Gwangju Institute of Science and Technology, Gwangju 61005, Republic of Korea"],"name":"Taehyeon Kim"},{"affiliations":["AI Graduate School, Gwangju Institute of Science and Technology, Gwangju 61005, Republic of Korea"],"name":"Hangyeol Lee"},{"affiliations":["AI Graduate School, Gwangju Institute of Science and Technology, Gwangju 61005, Republic of Korea"],"name":"Chang Wook Ahn"},{"affiliations":["Convergence of AI, Chonnam National University, Gwangju 61186, Republic of Korea"],"name":"Man-Je Kim"}]
paper_digest_abstract_sha256: "ce31648cdb948142e881930a2cfe15ed4c2fa220315dd10fe9b28ef71c091039"
paper_digest_sidecars: {"citation.bib":{"sha256":"72c900e0c46930180f77f048d89abc4f507c75fa361324aabc9be96d650636ac","url":"/audio-research-portal/client/papers/2026-12-23/2612-34278/citation.bib"},"citation.json":{"sha256":"74cefc6adebb4370d04d75804c22aed9a993459e0270e6d3ced664ab5c1653ad","url":"/audio-research-portal/client/papers/2026-12-23/2612-34278/citation.json"},"citation.ris":{"sha256":"1740ff9cbbc978817edd2338f1ac0445703e3502510af1fd797a3a9b19224b7d","url":"/audio-research-portal/client/papers/2026-12-23/2612-34278/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c078dffb814be3862a5d6cb8102604de19d55173bb9b25cf6a7986d039f9a798","url":"/audio-research-portal/client/papers/2026-12-23/2612-34278/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c85dc1a362dcc0818647f8f91f17744de40513fa39c512cfc65568769c8d59b4"
paper_digest_api_reader_plan_sha256: "57f800c1adf8a7c2c70c542c64aa19dc5b7a33e72f96f3af966782f517822972"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d7f6b18c6ce5bec4dc4ddc6908699b5da455a3281735d014e75d073677072595"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c1e2de46370e4fd45d73bc5bc19d17ac3159396657952fe23a6a7e52213d2bed"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4b651a7737cca99ff9dd251fc2e9bf4619281b93bc2bcc05e2048ba29ea74e86"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "92e243c45ca51494005d33032a71599d8d519c9f0016fece87b20099d690443c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 排斥引导如何缓解文本到音乐扩散模型的记忆化

> 英文题目：*[Repulsive Guidance for Memorization Mitigation in Text-to-Music Diffusion Models](https://arxiv.org/abs/2612.34278v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究条件**：[离线推理](/audio-research-portal/papers/?concept=setting.offline-inference)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.6/10** | 创新 6.2/10 | 技术严谨 4.6/10 | 实验充分 6.3/10 | 清晰度 5.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.0/10 | 工程/实践 5.0/10
>
> DOI：`10.3390/math14091512`


## 👥 作者与机构

- Taehyeon Kim：AI Graduate School, Gwangju Institute of Science and Technology, Gwangju 61005, Republic of Korea
- Hangyeol Lee：AI Graduate School, Gwangju Institute of Science and Technology, Gwangju 61005, Republic of Korea
- Chang Wook Ahn：AI Graduate School, Gwangju Institute of Science and Technology, Gwangju 61005, Republic of Korea
- Man-Je Kim：Convergence of AI, Chonnam National University, Gwangju 61186, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 文本到音乐潜空间扩散模型接收文本提示，先将目标音频压缩到低维潜在表示，再从高斯噪声逐步去噪并解码为音乐波形。无分类器引导（classifier-free guidance，CFG）通过放大有条件与无条件噪声预测之差增强提示贴合，但过强条件方向会把采样轨迹推向训练样本附近，形成复制训练音频的风险。训练时清理数据或重新训练代价高；推理时方案则要么每一步检索训练集并访问数据，要么反转 CFG 条件方向而可能损害保真度，音乐的长时和声与节奏结构还会使复制在听感上更明显。

**核心思路与方法架构：** 论文提出排斥引导（Repulsive Guidance，RG），不修改训练模型，也不反转原 CFG。对同一文本提示，从两个独立高斯潜变量出发并行去噪：在 200 个时间步中，用两条潜变量之间的欧氏距离构造归一化排斥向量，并在早期步骤按各自的转换点 \(\tau_k\) 以相反符号和强度 \(\lambda\) 加入预测噪声，再按去噪扩散概率模型（Denoising Diffusion Probabilistic Model，DDPM）更新。全程累计每条轨迹的 CFG 范数作为风险启发式分数，最后选择累计值较小的潜变量解码。论文未写出 DDPM 反向步的显式公式，也未给出稳定性小常数的取值及生成波形的采样率。

**关键实验与核心代价：** 在 MusicBench 的 1K 与 Full 上，原文以 Tango 为骨干、200 步采样，用基于对比语言—音频预训练（Contrastive Language–Audio Pretraining，CLAP）嵌入的余弦相似度（SIMAvg、SIM90，越低越好）和 Fréchet 音频距离（Fréchet Audio Distance，FAD；表中列 FDpann、FDvgg，越低越好）评测，比较无缓解 Tango、RT、WR、RNA、OG 及 RG 消融。1K 与 Full 下，RG（\(\lambda=1.0\)）的 SIMAvg 分别为 0.5279、0.4564，低于无缓解 Tango 的 0.5345、0.4589，也低于同列最佳非 RG 缓解方法（1K 为 RNA 的 0.5341，Full 为 WR 的 0.4578）；但其 SIM90 分别为 0.1521、0.0421，虽低于无缓解的 0.1592、0.0432，却高于 RT 的 0.0238、0.0151 与 OG 的 0.1479、0.0395，极端近重复抑制不占优。同表消融中，\(\lambda=1.0\) 的 SIMAvg 略低于 \(\lambda=0.0\) 的 0.5283（1K）和 0.4578（Full），说明排斥项提供额外收益。保真度上，1K 下 RG 的 FDpann 为 41.81，高于无缓解的 41.41，FDvgg 为 4.32，低于 4.41；Full 下 FDpann、FDvgg 分别为 28.05、2.59，低于 28.44、2.65。每批推理时间从 18.2340 s 增至 32.4546 s，每批内存从 6521.4 MB 增至 7913.7 MB，原文报告相对开销为 1.78× 与 1.21×。

**适用边界与深读导览：** 结论只在 Tango 骨干、MusicBench 的 1K 与 Full、200 步采样及 \(w=3.0\)、\(\lambda=1.0\) 的主配置下得到验证；跨到其他音乐模型、音效、拟音、环境声或真实版权数据仍属未实测的展望，原文也未给出生成波形采样率、稳定性小常数或 DDPM 反向步显式公式。若复制风险主要出现在晚期去噪、评价更看重 SIM90 所刻画的极端近重复，或部署要求低延迟与显存，RG 的优势可能收窄：表内其 SIM90 仍高于 RT 与 OG，1K 上 FDpann 高于无缓解基线，且每批计算需 1.78× 时间与 1.21× 内存。人工听测仅 12 个样本、11 名参与者，小差距桶在 ΔSIM 与 ΔFDpann 上一致率为 33%（1/3）、在 ΔFDvgg 上为 0%（0/3），且每桶样本很少、原文未给置信区间，不能据此断言大样本主观质量。读者可按需查阅下方长文围绕双轨迹排斥向量与正负号如何作用于 DDPM 更新、累计 CFG 范数风险代理的适用时段、SIM90 不占优与 1K FDpann 回升成因，以及共享计算或提前停止能否抵消 1.78× 时间与 1.21× 内存开销展开的推导与证据。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 文本到音乐扩散模型为何会在保真与记忆化之间受困

文本到音乐生成希望把自然语言描述变成可听音乐；训练集中受版权保护或独特的片段可能在采样时被近似复现。潜空间扩散先把波形 \(x\in\mathbb{R}^{N}\) 经编码器 \(E\) 压成潜变量 \(z\)，在低维空间完成扩散，再由解码器 \(D\) 还原为音频。该结构降低长音频计算量，记忆化问题仍需另行处理。原文强调，数据规模有限、数据重复或采样动力学偏向某些模式时，近似复制会更频繁，属于系统性行为。

#### 引导与记忆化机制

训练阶段，前向加噪把 \(z_0\) 逐步变成 \(z_T\)，网络 \(\epsilon_\theta\) 根据带噪潜变量与时间步预测噪声，目标是最小化预测噪声与真实噪声的平方误差。逆向采样则从 \(z_T\) 逐步回到 \(z_0\)。为增强文本条件，无分类器引导（CFG）同时计算无条件噪声 \(\varepsilon_u\) 和条件噪声 \(\varepsilon_c\)，再令 \(\hat{\varepsilon}_t=\varepsilon_u+w(\varepsilon_c-\varepsilon_u)\)，其中 \(w\) 为引导尺度。\(\varepsilon_c-\varepsilon_u\) 可看成把轨迹推向文本相关模式的力；\(w\) 较大时提示词依从性更强，轨迹也更集中，可能落入记忆化吸引域。

更具体地说，前向加噪在任意步数 \(t\) 给出条件分布 \(q(z_t\mid z_0)=\mathcal{N}(\sqrt{\bar{\alpha}_t}z_0,(1-\bar{\alpha}_t)I)\)，其中 \(\bar{\alpha}_t\) 由逐步保留系数累乘得到。这个分布只描述训练时的带噪输入生成，提示词条件与排斥策略在后续采样阶段进入。训练完成后，反向采样从 \(z_T\) 逐步退回；每一步的噪声预测决定下一潜变量，同一提示词下不同起始噪声仍可能被引导到相同高概率模式。因此，RG 的轨迹选择属于推理期干预，模型参数在训练后保持固定。

现有推理期方法有两条路线。轨迹级方法直接改动去噪方向：有的需在每步检索训练集近邻，成本随数据规模上升；反向引导（OG）反转 CFG 方向来避开吸引域，可能破坏原提示方向与音质。提示级方法通过随机替换词元、重复词或添加数字扰动输入，也会间接改变轨迹，并在保真与记忆化风险之间取舍。训练期数据整理或混合增广可缓解该问题，却要求重训或改数据。本文要回答的是：在采样阶段保持主干、原 CFG 方向与文本提示，能否让两条采样轨迹受控分开，并选出较安全的一条？

#### 评价指标与判读边界

该问题在音乐上更棘手，因为长程和声、节奏和音色让近似片段更容易被听出；原文没有披露采样率、时长等具体信号规格。评价分为两层：Fréchet 距离（FD）类指标衡量分布层面的保真，CLAP 相似度衡量与训练集的重合风险。两者属于自动嵌入指标，人工听感另由听测检验，法律意义上的复制判断则超出实验范围。具体而言，FDpann 使用 PANNs 嵌入，FDvgg 使用 VGGish 嵌入，数值越低表示生成分布越接近真实音频；CLAP 余弦相似度给出 SIMAvg 与 SIM90。

具体而言，SIMAvg 是在全部训练样本上取平均相似度，SIM90 是生成样本中与训练集相似度高于 0.9 的比例，两者均为越低表示风险越小。FD 衡量生成分布与真实音频分布在嵌入空间的整体距离，数值下降只说明分布更接近真实数据；SIMAvg 反映广泛的分布重合，SIM90 强调超过阈值的极端近重复。两者应联合判读：平均相似度下降对应总体重合减弱，近重复仍需结合 SIM90；有限配对听测提供补充证据。

### 排斥引导怎样用双轨迹采样改变去噪路径

排斥引导（RG）不新增可训练网络，它在同一文本提示下从两个独立高斯噪声潜变量 \(z_T^{(1)}\) 与 \(z_T^{(2)}\) 出发，沿扩散逆向步 \(t=T,T-1,\ldots,1\) 并行去噪。每一步先分别得到两条轨迹的条件项 \(\Delta\varepsilon_t^{(k)}=\varepsilon_{c,t}^{(k)}-\varepsilon_{u,t}^{(k)}\)，再根据两条潜变量之间的距离构造归一化排斥向量，并按轨迹编号与早期步条件施加相反符号的推力。两条轨迹各自累计 CFG 范数，最后选择累计风险较低的一条解码；全过程无需最近邻训练样本检索。

![原论文 Figure 2：Overview of the proposed repulsive guidance (RG).](/audio-research-portal/images/papers/2612.34278/figure-2-b6a4d5a29481413b.png)

*论文图 2：双轨迹排斥引导总览：用轨迹距离生成排斥向量，累计 CFG 幅度并选择低风险潜变量输出（原论文 Figure 2）。*

总览图分为三部分：左侧 (a) 展示从 \(t=T\) 到 \(t=0\) 的两条并行路径及最终筛选；中间 (b) 以两条潜变量之距 \(D_t\) 生成排斥向量 \(g_t\)，再分别以 \(-\lambda\) 与 \(+\lambda\) 施加到两个噪声估计；右侧 (c) 比较累计分数 \(s^{(1)}\) 与 \(s^{(2)}\) 并取较小者，再输出 \(z_0^{(k)}\)。图中的‘非记忆化’表示目标区域，属于示意标签；具体效果由统计指标衡量。

按一条文本提示追踪数据去向：提示先形成条件表示；在时间步 \(t\)，每条轨迹的潜变量 \(z_t^{(k)}\) 与时间步送入噪声预测网络，输出与 \(z_t^{(k)}\) 同形状的 \(\varepsilon_c^{(k)}\)、\(\varepsilon_u^{(k)}\)。因此 \(\Delta\varepsilon_t^{(k)}\)、排斥向量 \(g_t\)、调整后的 \(\hat{\varepsilon}_t^{(k)}\) 都是潜变量大小的向量，更新后得到 \(z_{t-1}^{(k)}\)。最后被选中的 \(z_0^{(k^*)}\) 经音频解码器变成波形 \(x\)。原文给出的设置止于 \(T=200\) 等；潜变量维度、采样率、声道数、帧长、码率与生成时长均属未披露项，具体换算留空。

相对无缓解采样，RG 保留主干噪声网络、CFG 条件项与去噪扩散概率模型（DDPM）的逆向更新；新增的是第二条并行轨迹、早期排斥项和末尾风险选样。与 OG 不同，RG 的 \(w\Delta\varepsilon\) 保持原方向；与检索式方法相比，RG 每步计算量与训练集大小无关。代价是两条轨迹需并行评估噪声网络，内存与整批耗时高于单轨迹。

### 距离归一化、分轨迹排斥与风险选样的具体规则

先看排斥方向。第 \(t\) 步两条潜变量的欧式距离定义为 \(D_t=\|z_t^{(2)}-z_t^{(1)}\|_2\)，方向向量取 \(g_t=(z_t^{(2)}-z_t^{(1)})/(D_t+\epsilon)\)，其中 \(\epsilon\) 是防止除零的小常数。\(g_t\) 从轨迹 1 指向轨迹 2；沿该方向给轨迹 1 负值、给轨迹 2 正值，两者被推远。若两条轨迹恰好重合，分子为零，公式给出的向量为零，分离动作在该退化点失效；实际从独立高斯噪声出发，严格重合的概率极低。

排斥强度由标量 \(\beta_k\) 调制：当 \(t>\tau_k\) 时，\(\beta_k=(-1)^k\lambda\)；其余情形即 \(t\le\tau_k\) 时，\(\beta_k=0\)。逆向去噪中 \(t\) 从 200 递减，大于阈值对应较早、噪声较大的去噪步，阈值处及以后停止施加。于是 \(k=1\) 得 \(-\lambda\)，\(k=2\) 得 \(+\lambda\)。论文把 \(\tau_k\) 解释为该轨迹的过渡点，取 CFG 范数的第一个局部极小值，并在采样过程中在线检测；也可用静态公式替代。这里 \(\lambda\) 属于控制推力的标量，与网络参数分开，原文未报告其物理单位。

调整后的噪声估计为 \(\hat{\varepsilon}_t^{(k)}=\varepsilon_{u,t}^{(k)}+w\Delta\varepsilon_t^{(k)}+\beta_k g_t\)。前两项保持文本提示的 CFG 主方向，第三项被作者作为早期排斥项，意在把两条轨迹推开（但按标准 DDPM 减去噪声预测的符号，实际更新方向仍需核对反向步公式与实验，不能仅凭该项名称断定），再由 DDPM 从 \(z_t^{(k)}\) 更新到 \(z_{t-1}^{(k)}\)。排斥项在噪声估计空间中相加，改变下一步潜变量；文本提示本身保持原输入，\(w\) 仍由原提示引导控制。

风险选样使用 CFG 条件项本身的二范数。每条轨迹在全部 \(T\) 步累计 \(s^{(k)}=\sum_{t=1}^{T}\|\Delta\varepsilon_t^{(k)}\|_2\)，结束后取 \(k^*=\arg\min_k s^{(k)}\) 并输出 \(z_0^{(k^*)}\)。其直觉是：模型越被拉向某个记忆化模式，条件与无条件预测之差往往越大，因此累计幅度可作为无需训练数据的代理指标。两分数相等时的选样动作，原文未说明。

### 主干训练与推理期干预各自改变什么

RG 属于推理期干预，主干之外无新增可训练权重，也没有额外的损失项或数据增广。原文只在推理采样时启用排斥与选样。作为底座，Tango 主干在 MusicBench 上训练：优化器为 AdamW，学习率 \(4.5\times 10^{-5}\)，批大小 24，训练 40 轮，使用 4 张 NVIDIA A100 GPU；评测另设 1K 子集和完整约 53K 对数据两档。

条件分支沿用 Tango 的文本条件设计，原文在相关工作中提到 Tango 用冻结的指令微调 FLAN-T5 编码器取代 CLAP；RG 本身不改条件编码器，主干哪些参数冻结或更新由 Tango 的训练决定。风险分数只用于推理选样，梯度计算留在主干训练中；\(\lambda\)、\(\tau_k\) 和选样规则均为手工设置。因而训练发生在主干，缓解策略在采样阶段改变数值路径。

反向采样开始前，两条轨迹 \(z_t^{(1)}\) 与 \(z_t^{(2)}\) 分别从独立高斯噪声初始化，风险分数 \(s^{(k)}\) 置零。每一步先计算两条轨迹各自的 \(\Delta\varepsilon_t^{(k)}=\varepsilon_t^{(k,c)}-\varepsilon_t^{(k,u)}\)，再由两者潜变量差求距离 \(D_t=\lVert z_t^{(2)}-z_t^{(1)}\rVert_2\) 和归一化方向 \(g_t=(z_t^{(2)}-z_t^{(1)})/(D_t+\epsilon)\)。当 \(t>\tau_k\) 时，按轨迹编号给 \(g_t\) 乘相反符号的 \(\lambda\)；否则该步不加排斥。随后把条件引导项与排斥项写入噪声预测，按 DDPM 更新潜变量，并累加该步 CFG 范数。采样结束后比较 \(s^{(1)}\) 与 \(s^{(2)}\)，取较小者。

推理配置为单张 A100、200 个去噪步、CFG 引导尺度 \(w=3.0\)；主实验取 \(\lambda=1.0\)，并用 \(\lambda=0.0\) 表示只做风险选样、不加显式排斥，敏感度还扫描到 3.0。每个配置用不同随机种子重复 10 次。采样是整段离线生成，原文未报告流式分块、缓存、实时因子或单样本时延，整批耗时与交互式延迟需要分开看待。

### 主结果、风险代理检验与听测一致性

评测在 MusicBench（由 MusicCaps 扩展并加入音乐控制信号、丰富描述与文本—音频增广）的 1K 子集和完整集上进行，底座为出现记忆化的 Tango。保真指标 FDpann 与 FDvgg 分别用 PANNs 和 VGGish 嵌入计算 Fréchet 距离，数值越低越好；安全指标用对比语言—音频预训练（CLAP）的余弦相似度，SIMAvg 越低表示与训练音频的平均重合越小，SIM90 是生成样本中相似度高于 0.9 的比例，分母为生成样本，等于 0.9 不计入。两类指标衡量对象不同，人工 MOS 另属听测。对照包括无缓解、提示级 RT（随机词元替换与添加）、WR（描述词重复）、RNA（随机数字添加）、OG 以及 RG 的两个强度。所有主结果均以不同随机种子 10 次运行的均值±标准差报告，1K 与完整集的绝对值并列展示，跨档比较以各自基线为参照。

#### 主结果如何分配收益与代价

在 1K 设置下，无缓解的 FDpann 为 41.41 ± 0.41、FDvgg 为 4.41 ± 0.37、SIMAvg 为 0.5345 ± 0.0025、SIM90 为 0.1592 ± 0.0155。RT 虽把 SIM90 降到 0.0238 ± 0.0049，却将两个 FD 推高到 51.25±0.60 与 6.19 ± 0.30，且 SIMAvg 升到 0.5372 ± 0.0021，属于以大幅保真损失换尾端相似度的下降。WR 与 RNA 的 FD 分别为 41.35 ± 0.42、4.40±0.41 和 41.18 ± 0.57、4.42 ± 0.34，SIMAvg 为 0.5348±0.0026 与 0.5341 ± 0.0032，变化幅度小且指标间有升有降。

OG 把 SIM90 降到 0.1479 ± 0.0188，却让 SIMAvg 升到 0.5355 ± 0.0041，FDvgg 为 4.43 ± 0.41，显示反向引导抑制极端近复制的同时扩大平均重合。RG 在 \(\lambda=0.0\) 时为 FDpann 41.87 ± 0.47、FDvgg 4.22 ± 0.16、SIMAvg 0.5283 ± 0.0036、SIM90 0.1584 ± 0.0146；在 \(\lambda=1.0\) 时为 41.81 ± 0.62、4.32 ± 0.31、0.5279 ± 0.0032、0.1521 ± 0.0094。数值上 SIMAvg 低于无缓解，FDpann 略差、FDvgg 略好，SIM90 也略降；这些差值相对标准差较小，原文未给配对检验或置信区间，宜作描述性比较。

在完整数据集上，无缓解的四个值为 28.44 ± 0.37、2.65 ± 0.20、0.4589 ± 0.0010、0.0432 ± 0.0038，且它在两种规模都报告了最高的 SIM90。RT 再次以 39.84±0.72 与 5.01±0.22 的较高 FD 换取 0.0151±0.0020 的低 SIM90，SIMAvg 却为 0.4734 ± 0.0026。WR 与 RNA 的 FD 分别为 28.85 ± 0.28、2.75±0.20 和 28.68 ± 0.21、2.77 ± 0.24，均高于无缓解；SIMAvg 为 0.4578±0.0026 与 0.4588 ± 0.0024，SIM90 为 0.0414±0.0056 与 0.0426 ± 0.0035。

OG 在完整集上的 FD 为 28.68±0.32 与 2.81 ± 0.20，SIMAvg 为 0.4604 ± 0.0019，SIM90 为 0.0395 ± 0.0055，仍呈现尾端下降但平均重合与部分保真代价上升。RG 在 \(\lambda=0.0\) 为 FDpann 28.14 ± 0.27、FDvgg 2.63 ± 0.20、SIMAvg 0.4578 ± 0.0023、SIM90 0.0415 ± 0.0035；在 \(\lambda=1.0\) 为 28.05 ± 0.36、2.59 ± 0.12、0.4564 ± 0.0019、0.0421 ± 0.0037。RG 的 \(\lambda=1.0\) 在两个数据规模都给出所列表行中最低的 SIMAvg，完整集的 FD 也低于无缓解，但 SIM90 在部分设置仍有更低值；\(\lambda=1.0\) 相对 0.0 的增量同样落在种子波动范围内，体现为轻度降低总体重合；该证据不足以支持完全消除近复制，适用范围仍受数据规模、模型与随机种子限制。

#### 每步 CFG 范数是否与相似度同步上升

为检验风险代理，原文生成 \(N=100\) 条音频，记录 \(T=200\) 个去噪步中每步的 \(\|\Delta\varepsilon_t\|_2\)，并计算它与 1000 条训练样本的 SIMAvg 之间的 Pearson 相关系数；每个时间步单独估相关，\(p<0.05\) 的点被标出。这个检验考察相关性，复制因果关系需另行论证。

![原论文 Figure 3：Per-step Pearson correlation between CFG magnitude ∥∆εt∥2 and similarity SIMAvg to training data.](/audio-research-portal/images/papers/2612.34278/figure-3-db7717709b3adcb7.png)

*论文图 3：各去噪步 CFG 范数与训练集平均相似度的 Pearson 相关：早期正相关并标出 p<0.05（原论文 Figure 3）。*

横轴把去噪步从 200 递减到 0，左侧为高噪声的早期步。相关系数在接近 200 到约 150 的区间多次为正，红点所标的 \(p<0.05\) 也主要集中在此；中间段降到接近零，约 100 到 70 附近出现小幅负值，末段又回升到约 0.1 以下，终点仍为正值。因而‘CFG 幅度越大、相似度越高’主要在早期成立，并非全采样过程都强相关；把全 200 步直接求和作为风险分数是原文的工程选择，其统计稳健性仍受 100 条生成样本、单一模型和数据设置限制。

#### 听测一致性说明了什么

人类听测采用成对 A/B 任务：12 对音频、11 名参与者，分别选择更接近参考的输出与感知质量更高的输出，再把多数偏好和指标排序比较。以下列出按 ΔSIM 绝对差分的三档；原文完整 Table 2 还包含 ΔFDpann 与 ΔFDvgg 的分档，本表只承载 ΔSIM 部分。

| Margin (∆SIM ∈[0.0014, 0.1977]) | Agreement | Human consensus |
| --- | --- | --- |
| Large (>0.09) | 100% (3/3) | Strong |
| Medium (0.03–0.09) | 50% (3/6) | Moderate |
| Small (<0.03) | 33% (1/3) | Weak |

表中大差档 \(>0.09\) 的一致率为 100%（3/3），被原文标为强一致；中差档 0.03–0.09 为 50%（3/6），按 \(\ge 50\%\) 标为中等；小差档 \(&lt;0.03\) 为 33%（1/3），低于 50% 标为弱。原文给强一致阈值 \(&gt;70\%\)、中等 \(\ge 50\%\)、弱 \(<50\%\)。方向合理，但每档只含 3、6、3 对，总计 12 对，且未报告参与者间一致性统计或置信区间；该结果说明大差值样本上 CLAP 排序与多数偏好一致，小差值与其他音乐片段的推广仍需更多配对。

### 排斥强度、应用时长与示例频谱的消融边界

#### 排斥强度、表内选样与定性频谱

主表已给出最直接的消融：\(\lambda=0.0\) 保留双轨迹风险选样但没有显式排斥，\(\lambda=1.0\) 再加入排斥项。两种设置的 FD 都接近无缓解，说明风险选样本身未造成大幅失真；加入排斥后 SIMAvg 在 1K 从 0.5283 降到 0.5279、在完整集从 0.4578 降到 0.4564，方向一致。原文进一步扫描 \(\lambda\in\{0.0,1.0,2.0,3.0\}\)，报告 1K 数据上 SIMAvg 与 SIM90 都在 1.0 处达到最小值，继续增大 \(\lambda\) 反而使两者上升，解释为过强排斥破坏去噪稳定性。

定量之外，原文用相同提示下的频谱成对示例观察两条轨迹是否分开：粉色边框为 \(\lambda=0.0\)，蓝色边框为 \(\lambda=1.0\)，左半为 1K 数据、右半为完整集。

![原论文 Figure 5：Examples of generated spectrogram pairs under different repulsive scales λ.](/audio-research-portal/images/papers/2612.34278/figure-4-3968b7b730b19c2e.png)

*论文图 4：相同提示下 λ=0.0 与 λ=1.0 的成对生成频谱，分别展示 1K 与完整数据规模（原论文 Figure 5）。*

在左侧 1K 与右侧完整集两组中，每列上下两幅频谱对应同一次设置下的成对输出。\(\lambda=0.0\) 时上下两幅的频带结构较接近；\(\lambda=1.0\) 时上下在低频持续带、瞬态位置和高频纹理上呈现更大的形态差异。频谱示例支持‘排斥使两轨迹输出更不一样’的机制方向；其证据是少量定性样本，定量结论由 SIMAvg 与 SIM90 的分布统计承担。

#### 静态过渡点与延长排斥的权衡

为考察排斥持续多久，原文采用静态过渡点 \(\tau_{\mathrm{static}}=T\times(1-r_t)\)，其中应用时间比例 \(r_t\in\{0.1,0.3,0.5,0.7,0.9\}\)。因去噪步 \(t\) 从 200 递减且仅在 \(t>\tau\) 时施加排斥，\(r_t\) 越大表示排斥覆盖的早期步越多。下面在 1K 数据上比较 OG、RG 与无干预基线；原文称完整数据集趋势相同。

![原论文 Figure 6：Comparison of RG and OG on MusicBench (1K) across application time rates rt.](/audio-research-portal/images/papers/2612.34278/figure-5-76edd6a8db6fb9fb.png)

*论文图 5：静态应用比例下 RG 与 OG 的保真与安全权衡（1K 数据）（原论文 Figure 6）。*

子图 (a) 以 FDvgg 为横轴、SIMAvg 为纵轴，左下角标出理想方向；OG 橙色三角随干预增强向右下延伸，以保真变差换取相似度下降，RG 绿色圆点靠近基线蓝色星形。子图 (b) 中 OG 的 FDpann 随 \(r_t\) 从 0.1 增至 0.9 总体上升，RG 则贴近基线虚线；子图 (c) 中 OG 的 FDvgg 明显高于基线并在高 \(r_t\) 有局部波动，RG 基本平稳；子图 (d) 中 OG 的 SIMAvg 逐步下降，RG 近乎水平且只略低于基线。这里的比较条件是 1K 数据；子图 (b) 的上升属于总体趋势，低相似度也伴随高 FD 代价。

### 计算开销、判定边界与复现前提

#### 计算与访问数据的代价

代价首先体现在采样并行度。原文在 MusicBench 1K 上以 10 次运行给出每批耗时：无缓解为 18.2340±0.0571 秒，RT、WR、RNA、OG 分别在约 18.26–18.58 秒，RG 为 32.4546±0.0736 秒；每批内存从无缓解的 6521.4±0.1 MB 增到 7913.7±0.2 MB。相对值为耗时 1.78 倍（+77.99%）、内存 1.21 倍（+21.35%）。这些数值对应每批耗时，单条音频时延、实时因子或流式延迟在原文中未给出。

从执行顺序看，开销在每一步都出现：先分别预测两条轨迹的无条件与条件噪声，再求各自的 CFG 差与范数、两条潜变量的距离和归一化排斥方向，最后分别做 DDPM 更新并记录风险。排斥方向作为噪声预测中的轨迹间作用进入更新；两条候选音频各自解码，最终以风险分数选一条，未做拼接或波形融合。训练集检索对应文中未纳入实验的 AMG 类做法。相对耗时与内存的倍数以无缓解采样为分母。共享计算、早停和缩短排斥时段属于原文提出的优化方向，实测收益尚未给出。

开销来自同时维护两条轨迹并各自预测条件与无条件噪声，换来的是不检索训练集、不重训主干的常数因子增加。与逐时间步在训练集中搜近邻的反记忆化引导（AMG）相比，RG 的计算量不随数据集大小增长；原文因训练数据访问与计算成本未纳入需每步检索的 AMG。数据访问减少带来工程便利，风险降低幅度仍有限：SIMAvg 降幅温和，SIM90 在部分设置改进较小，人工听测只覆盖部分配对，完全排除模仿片段尚无证据。

#### 证据边界与复现条件

复现时有几个证据缺口需要按原文保留。MusicBench 数据在论文的数据可用性声明中指到原文献，原文未给出可直接核验的作者代码、训练权重或演示链接；论文未说明两套数据规模是否分别重训同一主干，未给潜变量维度、音频采样率、时长、码率、参数量、训练时长与单样本延迟，所给材料也未见附录。因此可复现的核心是算法步骤、公开数据引用与超参，完整可运行系统仍需补充实现细节。

实验边界还来自评测规模。主表报告的是 10 个随机种子下的均值与标准差；音频对听测只有 12 组样本和 11 名参与者，而且只对部分方法配对比较，听测证据覆盖有限，主表全部配置的人耳验证仍需补充。风险分数 \(s^{(k)}\) 只用于在两条采样路径之间排序，属于启发式代理；法律意义上的复制判断需独立评估。失败提示、不同提示分布下的误伤率与长音频段结果在原文中均为空白，需独立复核。

适用边界也由实验限定：证据来自 Tango 与 MusicBench 的整段离线采样，音效、拟音或环境声任务属于原文讨论的可移植方向，结果留待后续。要把 RG 用于生产，还需另行验证人耳音质、长音频生成、不同提示和训练集规模下的误伤率、并行实现成本以及法律合规标准。

综合这些边界，RG 适合定位为采样阶段的辅助缓解组件；其保证范围限于两条候选轨迹间的相对风险排序，两条路径都偏高时缺乏额外兜底。原文列出的共享计算、风险差明确时提前停止以及只在早期步骤启用等设想，需要结合并行资源、提示分布和真实误伤率做独立验证，现有主表提供的是初步依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露 MusicBench 与 Tango 的采样率、帧长或帧率、码率、声道数、潜变量维度、生成时长与前瞻延迟；仅说明在潜空间扩散，逆向去噪步数 T=200，CFG 指南尺度 w=3.0。RG 为整段离线生成，未报告流式分块、实时因子或单样本时延。
- **训练与评测数据**：MusicBench 由 MusicCaps 扩展并加入音乐控制信号、扩充描述与文本—音频增广，规模约 53K 对；实验用 1K 子集与完整集两档。原文未披露生成音频时长、训练与验证的具体划分方式。
- **算力与训练耗时**：主干用 4 张 NVIDIA A100 GPU 训练 40 轮；推理在单张 A100 GPU 上完成，每配置重复 10 个随机种子。原文未报告参数量、训练总耗时或单样本绝对延迟。
- **核心超参数与配置**：AdamW 优化器，学习率 0.000045，批大小 24，训练 40 轮；推理去噪 200 步，CFG 尺度 3.0；主设置排斥强度 λ=1.0，消融含 λ=0.0、2.0、3.0；静态调度应用比例取 0.1、0.3、0.5、0.7、0.9。
- **推理速度与部署开销**：MusicBench 1K 上每批耗时：无缓解 18.2340±0.0571 秒，RG 32.4546±0.0736 秒；每批内存：6521.4±0.1 MB 对 7913.7±0.2 MB。相对开销为耗时 1.78 倍（+77.99%）、内存 1.21 倍（+21.35%）；这是整批数据，不是单条音频时延。
- **开源产物与协议状态**：论文的数据可用性声明将数据指向文献[4]；原文未给出可直接核验的作者代码、预训练权重或演示链接，不能据此认定系统已公开或可直接运行。
- **附录与补充材料要点**：所给材料未见附录；正文未披露潜变量维度、音频采样率、声道数、码率、参数量、训练时长、实时因子及并列风险分数的选择规则。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.34278v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在公开 MusicBench 1K 与 Full 上以 10 个随机种子给出主结果，RG 的 SIMAvg 在两规模均为表内最低且 Full 的两种 FD 也最低。

- 核心优势：提出无需重训、无需推理时访问训练数据的双轨迹排斥引导，同时保留原 CFG 条件方向，与需检索的 AMG 和反转方向的 OG 有清晰区别。

- 核心优势：保留 λ=0.0 与 λ=1.0 的直接消融，并报告 1.78× 每批时间与 1.21× 每批内存代价，结果同时披露 SIM90 与 1K FDpann 未占优。

- 主要短板：g_t 由轨迹 1 指向轨迹 2 而 β 符号相反，按标准 DDPM 减去噪声预测会使两轨迹相向移动，且未写反向步公式，核心排斥方向无法定论。

- 主要短板：全 200 步累计 CFG 范数风险分数仅由早期步正相关支撑，主表缺显著性检验且听测仅 12 对、11 人，小差距桶一致性很弱。

- 主要短板：原文含实时与部署措辞，但只报告每批时间与显存，未给单条时延、RTF、流式首包或算法前瞻，无法支撑实时部署声明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
