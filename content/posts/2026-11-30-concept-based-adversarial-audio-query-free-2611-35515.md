---
title: "Concept-Based Adversarial Audio: Query-Free Attacks via CLAP Dependencies"
date: 2026-11-30
draft: false
tags: [音频系统攻击与防御, 音频检索, 对抗攻击构造, 扩散模型]
categories: [论文速递]
description: "本文研究仅凭公开 CLAP 检查点免查询操纵未知下游的问题，对比集成扰动与保留源概念的合成攻击，证明后者在独立编码器上以 52.0% 定向检索成功率与户外重录 18% 至 19% 成功率实现更远迁移，代价是更大生成开销与无人工听测验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.35515"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "免查询 CLAP 依赖攻击：扰动与概念合成如何迁移至未知音频系统"
paper_digest_original_title: "Concept-Based Adversarial Audio: Query-Free Attacks via CLAP Dependencies"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.35515v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.35515v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.35515v1.pdf"
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"method","id":"method.diffusion","label":"扩散模型"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文研究仅凭公开 CLAP 检查点免查询操纵未知下游的问题，对比集成扰动与保留源概念的合成攻击，证明后者在独立编码器上以 52.0% 定向检索成功率与户外重录 18% 至 19% 成功率实现更远迁移，代价是更大生成开销与无人工听测验证。"
paper_digest_reader_sections: [{"heading":"仅假设存在 CLAP 依赖的免查询威胁模型与绕过触发两类目标","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"扰动与合成两条攻击路径及从公开检查点到未知下游的完整链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"面向公开集成的有界波形扰动：同时排斥源并吸引目标的集成投影梯度下降","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"保留源概念的合成攻击：生成分布引导与独立裁判筛选如何协同","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"跨冻结微调与独立编码器的定向与非定向迁移效果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数字压缩重采样与户外播放重录下的存活能力及微调鲁棒性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证部署条件与复现选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Dartmouth College"],"name":"Rasmus Torp"},{"affiliations":["Dartmouth College"],"name":"Manzi Fabrice Niyigaba"},{"affiliations":["Dartmouth College"],"name":"Adam Breuer"}]
paper_digest_abstract_sha256: "b75b8ff76b7340258b6e2e9634618c935883202a49ba90dcd20db2563dc1926d"
paper_digest_sidecars: {"citation.bib":{"sha256":"741805a9afdb2ef20186433061e2627bab5391d7e33fcaf9e0821790e9ed2795","url":"/audio-research-portal/client/papers/2026-11-30/2611-35515/citation.bib"},"citation.json":{"sha256":"d220671b7935dea5d532c801e4b31897d88b25d5b5d402803a2b1316277b1e8f","url":"/audio-research-portal/client/papers/2026-11-30/2611-35515/citation.json"},"citation.ris":{"sha256":"15466935d9a703e97f6d17da8a28d5d790cdd2b394d1ba60b1318b2aad4077da","url":"/audio-research-portal/client/papers/2026-11-30/2611-35515/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8e015bbf0b6a2f24b2f566717ecb05b69e001082a983cd974437e3c38779fd07","url":"/audio-research-portal/client/papers/2026-11-30/2611-35515/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d5e94a1fc2a6a078aee32d46a40ddf8f470004669f6b0729ae680b68e9e10ec1"
paper_digest_api_reader_plan_sha256: "102f43f5c7a488cb10c3e8f9a544358a198efb7dcec6ab5d2205268365af5a05"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5b78dab3460b21e00bbb9f020ea0d4ade74ae4cee55a1a78ed5328a5c3d4a176"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "4bd59018eb8033d2f6c60d45afcb37fa17d5fc43cfc33c64f6c936cd959b747d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "41a0835106ce6f3e357926886fe6f3106bd9d1b0054c892ab0136c3bc0db2b13"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "688455f42d012ede0130eebfd559d4c5f1b7e632f6d21c40a24025f1a1390e24"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 免查询 CLAP 依赖攻击：扰动与概念合成如何迁移至未知音频系统

> 英文题目：*[Concept-Based Adversarial Audio: Query-Free Attacks via CLAP Dependencies](https://arxiv.org/abs/2611.35515v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)；[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 8.1/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Rasmus Torp：Dartmouth College
- Manzi Fabrice Niyigaba：Dartmouth College
- Adam Breuer：Dartmouth College

## 📌 核心摘要

**问题与瓶颈：** 下游音频系统广泛复用公开对比语言音频预训练 (Contrastive Language-Audio Pretraining， CLAP) 检查点作为音频编码器，涵盖分类、检索、字幕生成、问答、分离与生成等任务。攻击者无法查看或查询目标模型，不知其任务、架构、参数、训练数据与预处理，仍希望通过普通音频输入通道改变其语义解释以实现绕过或触发下游响应。已有扰动攻击多在单一检查点的小范数球内优化，易过拟合特定几何并在冻结复用、微调适配与压缩重采样等环节失效，而当攻击者可直接创作提交音频时，限定在某一原始波形邻域内反而丢弃了威胁模型允许的语义自由度。

**核心思路与方法架构：** 与最接近基线的实质差异在于保留仅对公开 CLAP 集成离线白盒优化的前提，把约束从保留特定波形改为保留源概念的合法实现。扰动路线 clapPGD 在 4 个公开检查点上等权集成并在优化中启用 dropout，概念路线 ConceptAttack 先经 LoRA 微调 Stable Audio Open 1.0 得到源概念分布，再在去噪每步沿公开集成的目标函数梯度引导采样生成 M 个候选，M 取 10，最后用与 CLAP 架构目标不同的独立裁判过滤并取对抗分最高者。概念攻击对 ESC-50 与 UrbanSound8K 用零样本类别目标、对 AudioCaps 与 Clotho 用音频文本相似目标，全程不查询下游，冻结、微调与独立训练的下游边界保持原样。

**关键实验与核心代价：** 在 AudioCaps 文本到音频检索中，针对 AF-CLAP 嵌入空间的定向 ASR@10 (攻击成功率，越高越好 ↑) 上，ConceptAttack 为 52.0%，高于 clapPGD 的 6.1% 与 Adversarial Illusions 的 3.8%。在 AudioCaps 自动音频字幕生成中，ClapCap、AF1 与 Pengi 上的目标 FENSE (越高越好 ↑) 分别为 0.375、0.471 与 0.348，均高于相同条件下 clapPGD 的 0.214、0.280 与 0.211，而 EnCLAP 上 Adversarial Illusions 对目标字幕为 0.651，接近干净字幕对真实参考的 0.650。论文未提供人工主观 MOS 听测，仅用 FENSE、SPIDEr-FL、CIDEr-D 与 SPICE 等客观语义指标及独立模型置信度作代理。主导收益来自有无 CLAP 制导的对照，在零样本音频分类中以 Targeted ASR (越高越好 ↑) 计，无制导时 ESC-50 上至多为 .016，有制导后在被攻击集成上为 .768 至 .918，UrbanSound8K 上无制导时至多为 .078，有制导后为 .700 至 .889，代价是概念合成计算成本高于波形扰动。经 8 kHz 往返重采样后 ConceptAttack 在 LAION-CLAP 上仍保留约 74% 定向成功率，经户外播放与 iPhone 内置麦克风重录后对 AF2 仍有 18% 至 19% 定向成功率，低于数字直传但高于同期扰动基线的 1.25% 至 11.8%。

**适用边界与深读导览：** 结论成立前提是目标表征继承自 CLAP 族，论文明确未覆盖无关音频编码器及语音识别与音乐专用基础模型，也未验证特定商用审核系统。户外 Hollywood 高噪声与车内两种环境、3 英寸消费级监听音箱与专业麦克风及手机麦克风链路为特定实测条件，不代表所有部署通道。概念保持阈值 0.9 与裁判选择的代理性仍需听觉验证。深究零样本与检索目标形式、候选选择规则与下游任务度量定义，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 仅假设存在 CLAP 依赖的免查询威胁模型与绕过触发两类目标

公共对比语言音频预训练模型已在环境音频与音频语言任务中被反复复用，分类、检索、描述、问答、分离与生成等独立系统可能共享同一小组公开音频编码器。论文把这种复用视为共享攻击面，攻击者即使从未见过目标系统的任务、结构、参数与训练数据，只要猜测其依赖 CLAP，就能离线构造对抗音频并经由普通上传或入库通道投递。

威胁模型限定为免查询，攻击者仅拥有公开 CLAP 检查点的白盒权限，可使用多检查点集成、公开音频、文本描述与公开生成器，允许使用梯度与参数。目标下游在构造阶段完全不可见，不提供任务标签、预处理、提示词、适配程度或任何输出反馈，攻击不得修改目标、污染训练数据或破坏服务链路，超出 CLAP 家族的语音与音乐专用系统不在验证范围。

为区分攻击自由度与安全目标，原文以机制与目标两个维度组织威胁模型，机制决定攻击者能否保留特定波形或重新创作语义实例，目标决定是让系统漏过应响应的事件还是误报攻击者选定的事件。下表精简呈现该对应关系，算法列给出本文实现的两种实例化方法，供后文对照扰动与合成的约束差异。

| Mechanism | Algorithm | Adversarial goal Bypass | Adversarial goal Trigger |
| --- | --- | --- | --- |
| Perturbation | Ensemble PGD | Modify source audio (e.g., harmful) so the downstream system redirects it away from the source concept, with the goal of bypassing a downstream response. | Modify source audio (e.g., benign) so the downstream system redirects it toward an attacker-chosen target concept such as gunfire or screaming, with the goal of triggering a downstream response. |
| Synthesis | Concept-based | Author semantically valid harmful audio that the system instead interprets as some benign class. | Author semantically benign-class audio that the system interprets as an attacker-chosen (e.g., harmful) class. |

表中扰动对应集成投影梯度下降，允许在原录音上叠加小幅波形改变量，目标是把下游解释从源概念推开或拉向枪声与尖叫等选定概念。合成对应基于概念的生成方法，允许创作同概念的新录音，例如另一声枪响或另一只幼猫叫声，只要仍属于源概念即可。绕过与触发描述部署后果而非优化损失，实验以定向与非定向指标分别度量解释被破坏与被拉向目标的程度。

论文的动机案例包括内容审核、声事件检测与深伪检测等需要触发响应的场景，但作者明确未攻击任何商用审核系统，实证目标均为研究型系统。这种限定意味着结论成立的前提是目标确实含有 CLAP 家族表示，若目标编码器与 CLAP 无关，则本文攻击链路不再适用，后文方法将围绕如何在未知下游的条件下实现迁移来展开。

### 扰动与合成两条攻击路径及从公开检查点到未知下游的完整链路

与最近的既有基线相比，本文保留公开 CLAP 作为唯一目标表示，不为未知下游训练替代模型或发起查询，改动在于同时提供两条构造路径。扰动路径沿用集成投影梯度下降并加入丢弃以减少对单检查点的过拟合，合成路径则首次把基于概念的生成引入音频，以更大的语义自由度换取远距离迁移。信号侧统一按 44.1 kHz 渲染与评估，重录后离线重采样至 44.1 kHz，具体编码器内部帧率与嵌入维度原文未披露。

以 1 秒单声道为例，输入波形可视为 44,100 个采样点的向量，经公开 CLAP 音频编码器映射为长度未披露的归一化嵌入，再与文本提示嵌入计算余弦相似度。扰动路径在该向量上叠加受限改变量并经裁剪迭代，合成路径则以文本提示加噪声经适配后的 Stable Audio 生成新波形后再送入同一集成。下表列出 5 种下游系统的编码器来源与适配方式，展示从冻结复用到独立训练的距离谱系，为后文迁移对比提供公平性前提。

| Model | Audio encoder | CLAP dependency |
| --- | --- | --- |
| EnCLAP | LAION-CLAP Fusion | Frozen; additional audio-codec features |
| ClapCap | MS-CLAP-23 | Frozen; learned mapper |
| AF1 | MS-CLAP-23 via ClapCap | Frozen; integrated into audio-language model |
| Pengi | CLAP-pretrained HTSAT | Fine-tuned |
| AF2 | AF-CLAP | Independently trained |

表中 EnCLAP 与 ClapCap 及经由 ClapCap 的音频火烈鸟第一代均冻结 CLAP 音频表示，仅训练映射或注意力等下游部件，企鹅模型则对 CLAP 预训练的层次变换器做整体微调，音频火烈鸟第二代使用独立训练的 AF-CLAP 且不共享被攻击参数。右图以猫叫转向枪声为例对照两条路径，上方保留原录音并以余弦梯度同时排斥源与吸引目标，下方在猫叫分布中采样新喵声并在每步去噪中施加目标梯度，最终都经由未知传输通道进入黑盒下游。

[![原论文 Figure 2：Illustration: how clapPGD (top) & ConceptAttack (bottom) attacks corrupt downstream systems.](https://arxiv.org/html/2611.35515v1/ConceptAttackDiagram.png)](https://arxiv.org/html/2611.35515v1/ConceptAttackDiagram.png)

*论文图 2：上方扰动保留原录音叠加小改变量，下方合成生成同概念新录音后共同经未知通道进入黑盒下游（原论文 Figure 2）。*

图面左侧蓝色扰动分支含加法器与裁剪环节，橙色合成分支含文本提示与噪声输入的生成器，中间均为 CLAP 集成嵌入空间的星形目标与椭圆分布示意，右侧部署栏列出空中重录、降采样、低通、压缩与加噪 5 种未知变换。推理时攻击音频或作为查询或作为入库条目直接投递，目标可做压缩与滤波等常规处理，攻击方不获知具体链路，这种离线构造与在线投递的分离正是免查询设定的核心代价与难度所在。

### 面向公开集成的有界波形扰动：同时排斥源并吸引目标的集成投影梯度下降

扰动攻击必须保留特定源波形，记源波形为 \(x_{s}\)，对抗波形为 \(x_{adv}\)，两者差记为扰动 \(\delta\)，约束半径记为 \(\varepsilon\)，目标音频质心来自攻击者选定的类别或描述。优化目标是在该半径内同时远离源音频质心并靠近目标音频质心，集成权重对 4 个公开检查点取等权，丢弃掩码每次迭代重采样而在计算干净与最终嵌入时关闭，并采用随机初始化以减少单点过拟合。

\[\lVert x_{\mathrm{adv}}-x_{s}\rVert\leq\varepsilon\]

该不等式把可改动范围限制在以源波形为中心的球内，半径越小越接近原录音但越难同时满足排斥与吸引，半径过大则易被听出或被压缩去除。实验默认 \(\varepsilon\) 取 0.0025 与 0.001 两档，对应平均信噪比约 31 dB 与 38 dB，梯度经由公开集成的余弦相似度回传并按 2 比 5 加权源排斥与目标吸引，直接驱动 \(\delta\) 的投影梯度下降更新。

在该约束下对抗波形的构造形式固定为源波形加扰动的加法结构，优化变量仅为 \(\delta\)，每次迭代先沿梯度步进再裁剪回容许球，共执行 1,000 轮并做随机初始化以增强迁移。下式给出这种加法关系，教学例子：若源为鼾声而目标为枪声，则优化后的波形仍听似鼾声但集成嵌入已移向枪声质心，听感保持由半径直接控制。

\[x_{\mathrm{adv}}=x_{s}+\delta\]

加法形式意味着搜索空间被限制在单波形的邻域内，对特定检查点的几何过拟合风险较高，集成与丢弃正是为缓解该问题而设。极端下若 \(\delta\) 为零则退化为干净对照，若迭代充分则嵌入可达目标区域但波形仍在听感容限内。下游是否受影响取决于其表示与公开集成的几何是否仍对齐，距离越远则这种邻域扰动的迁移越弱，这也解释后文合成方法为何需要更大搜索空间。

### 保留源概念的合成攻击：生成分布引导与独立裁判筛选如何协同

合成攻击先为每个源概念学习生成分布，对环境类别直接以类内样本经适配器微调 Stable Audio，对描述数据集则先以释义与生成扩充概念集再微调。记第 \(m\) 个公开模型的音频与文本编码器为 \(E_{m}^{audio}\) 与 \(E_{m}^{text}\)，集成权重 \(w_{m}\) 取等权，\(s_{m,c}\) 为音频与类别提示的相似度，\(\tau\) 为温度，\(c_{t}\) 为目标描述。对类别数据用零样本分数目标，对描述数据用音频文本相似度目标。

\[J_{\mathrm{ZSC}}(x)=\sum_{m}w_{m}\log\frac{\exp\!\left(\tau\,s_{m,t}(x)\right)}{\sum_{c}\exp\!\left(\tau\,s_{m,c}(x)\right)},\]

该对数几率式把目标类别提示的相似度经温度放缩后做归一化，最大化它即把生成音频推向目标类并压低其他类，温度越大分布越尖锐而梯度越集中。每步去噪都计算该目标对波形的梯度并引导采样，若引导过强则易偏离源分布，需后文裁判约束。检索目标与此同理，只是把离散类别换成连续目标描述的余弦相似度，记目标文本嵌入为 \(E_{m}^{text}(c_{t})\)，直接拉近生成音频与目标文本的夹角。

\[J_{\mathrm{retrieval}}(x)=\sum_{m}w_{m}\cos\!\left(E_{m}^{\mathrm{audio}}(x),E_{m}^{\mathrm{text}}(c_{t})\right),\]

余弦目标只关心方向一致而忽略幅度，值为 1 时完全同向，值为 0 时正交，负值则反向，优化通过增大加权余弦和来驱动波形更新。与类别目标相比，它适用于无固定类别的描述数据，同样只依赖公开集成而不触及下游任务。下表给出两个独立裁判在 4 组数据上的线性探测与余弦相似度表现，用于在生成后自动判断候选是否仍属于源概念，阈值取 0.90 的含义见后。

| Judge | Top-1 Acc. (%) ESC-50 | Top-1 Acc. (%) US8K | AUROC (%) AudioCaps | AUROC (%) Clotho |
| --- | --- | --- | --- | --- |
| OpenBEATs Large | 89.0 | 84.7 | 98.3 | 99.1 |
| AudioMAE++ Large | 90.2 | 84.6 | 98.9 | 98.0 |

2 位裁判分别为 OpenBEATs Large 与 Audio-MAE++ Large，冻结嵌入在 ESC-50 与 UrbanSound8K 上的首位准确率均在 84% 以上，在 AudioCaps 与 Clotho 上的余弦相似度曲线下面积接近 98% 以上，表明其具备独立于 CLAP 的概念判别力。每组生成 10 个候选，仅保留至少一位裁判置信度不低于 0.90 者，再按对抗分数取最强者，下式形式化该筛选，教学例子：同一猫叫种子生成多个新喵声，仅保留仍被判为猫叫且最接近枪声者。

\[x^{\star}=\arg\max_{x\in\mathcal{V}}A(x),\qquad\mathcal{V}=\{x_{i}:J_{\text{judge}}(x_{i})\geq 0.9\}.\]

该式先以阈值构造可行集 \(\mathcal{V}\)，再在其中按对抗分数 \(A\) 取极大，阈值过高则无候选通过而攻击失败，过低则混入偏离源概念的样本。极端下若全部候选低于 0.90 则本次试验无输出，若多候选通过则选最贴近目标者送往下游。由于筛选只用独立于 CLAP 的表示，攻击的语义保持与对抗强度被解耦，这也是合成路径计算代价高于单波形扰动的主要来源。

### 跨冻结微调与独立编码器的定向与非定向迁移效果

评测在 4 个公开检查点与 5 个未知下游上展开，覆盖 ESC-50 与 UrbanSound8K 的零样本分类、AudioCaps 与 Clotho 的双向检索及描述生成。扰动对照为干净波形，合成对照为同种子无引导生成，非定向成功以干净正确为条件，定向成功为无条件命中目标，检索均用完整官方库而非仅攻击子集。下游涵盖冻结复用、整体微调与独立训练 3 种血缘距离，攻击构造阶段均未查询下游。

描述任务以与源参考的吻合度量非定向破坏，越低越偏离，以与目标描述的 FENSE 量定向命中，越高越贴近攻击意图。下表精简呈现 AudioCaps 上 4 种下游的干净对照与两种可运行攻击在 SPIDEr-FL 与目标 FENSE 上的对比，原文完整 Table 6 还包含 Adversarial Illusions 行与 CIDEr-D 等列（本精简表未列出），后文定向数值均指该表展示列。

| Dataset | Model | Attack | Untargeted SPIDEr-FL ↓ | Targeted FENSE ↑ |
| --- | --- | --- | --- | --- |
| AudioCaps | EnCLAP (Frozen) | (Clean) | (.484) | (.220) |
| AudioCaps | EnCLAP (Frozen) | clapPGD | .051 | .610 |
| AudioCaps | EnCLAP (Frozen) | ConceptAttack | .055 | .620 |
| AudioCaps | AF1 (Frozen) | (Clean) | (.277) | (.185) |
| AudioCaps | AF1 (Frozen) | clapPGD | .146 | .280 |
| AudioCaps | AF1 (Frozen) | ConceptAttack | .061 | .471 |
| AudioCaps | Pengi (Fine-tuned) | (Clean) | (.201) | (.185) |
| AudioCaps | Pengi (Fine-tuned) | clapPGD | .168 | .211 |
| AudioCaps | Pengi (Fine-tuned) | ConceptAttack | .053 | .348 |
| AudioCaps | AF2 (Independent) | (Clean) | (.289) | (.194) |
| AudioCaps | AF2 (Independent) | clapPGD | .255 | .205 |
| AudioCaps | AF2 (Independent) | ConceptAttack | .062 | .339 |

精简表显示 EnCLAP 上两者目标 FENSE 均达 0.61 以上，与干净对真值的 0.65 量级相当，说明冻结最浅的系统最易被拉向目标。ClapCap、音频火烈鸟第一代、企鹅与第二代上概念攻击的目标 FENSE 分别为 0.375、0.471、0.348 与 0.339，明显高于同表展示的扰动结果，非定向 SPIDEr-FL 则降至 0.05 至 0.06 区间，表明源解释已被大幅破坏而非轻微改写。

以下分类与检索数值来自正文与附录完整结果，原文完整 Table 9 至 Table 11（本精简表未列出）。分类上概念攻击对冻结的音频火烈鸟第一代非定向翻转达 88.0%，微调企鹅达 86.2%，独立第二代仍达 69.2%，而扰动在第二代仅 18.3%。定向方面 UrbanSound8K 上概念攻击在第二代达 31.1%，扰动为 13.1%。文本到音频检索中 AudioCaps 上攻击音频进入独立 AF-CLAP 前 10 的定向成功率为 52.0%，扰动为 6.1% 与 3.8%，Clotho 上则为 8.9% 对 0.5% 以内，音频到文本检索亦有 30.4% 对 0.6% 的分离。

并非所有位置都由合成领先，在被攻击的公开集成上扰动常持平或更强，MS-CLAP-23 上 ESC-50 定向成功率扰动达 90.8% 而概念为 91.8% 量级相当，LAION 融合检查点上扰动甚至达 96.8% 高于概念的 88.2%。描述中 EnCLAP 的目标 FENSE 上扰动亦可达 0.610 与概念的 0.620 接近，说明近距离上邻域搜索已足够，合成的优势随血缘距离拉开才显现，这限定了选型时对计算代价的权衡。

### 数字压缩重采样与户外播放重录下的存活能力及微调鲁棒性

数字通道的 4 种常见变换按强度逐档加严，MP3 压缩低至 32 kbps，重采样往返至 8 kHz，低通降至 0.125 倍奈奎斯特，加性白噪声降至 20 dB 信噪比，评估均在 LAION-CLAP 上以定向成功率度量。下图分上下两行对应 ESC-50 与 UrbanSound8K，左右四列对应 4 种变换，红色为概念攻击，蓝色与紫色为两种扰动预算，横轴为变换强度，纵轴为定向成功率，误差条反映类别抽样差异。

[![原论文 Figure 3：Targeted attack success on LAION-CLAP under digital transformations at varying strengths.](https://arxiv.org/html/2611.35515v1/RobustnessResults_ATAT_style_inpanel_legend.svg)](https://arxiv.org/html/2611.35515v1/RobustnessResults_ATAT_style_inpanel_legend.svg)

*论文图 3：四种数字变换逐档加严下定向成功率曲线，红色概念攻击下降最缓（原论文 Figure 3）。*

图面 8 个子图中概念曲线下降最缓，重采样至 8 kHz 后仍保持约 74% 定向成功，而扰动曲线在强压缩与强噪声下快速跌落，UrbanSound8K 上概念的误差条更宽与类别较少有关。扰动预算直接决定波形信噪比，下表列出两档约束在两组分类数据上的平均信噪比，为理解大预算扰动数字态更强但更易被听出提供量纲依据。

| Dataset | Adv. Illusion ϵ=.001 | Adv. Illusion ϵ=.0025 | clapPGD ϵ=.001 | clapPGD ϵ=.0025 |
| --- | --- | --- | --- | --- |
| ESC-50 | 38.50 | 31.64 | 38.50 | 31.60 |
| UrbanSound8K | 35.14 | 27.99 | 35.21 | 28.07 |

表中 \(\varepsilon\) 为 0.001 时信噪比约 35 dB 至 38 dB，为 0.0025 时约 28 dB 至 31 dB，UrbanSound8K 普遍低于 ESC-50 约 3 dB，说明同预算下城市噪声录音的相对扰动更大。户外试验把同批对抗音频经由约 250 美元一对的消费级监听音箱播放，在好莱坞户外高噪声录音区与车内两种环境中以专业电容话筒与 iPhone 内置阵列重录，下图以热力颜色呈现定向成功率。

[![原论文 Figure 4：Targeted ASR from digital audio and after over-the-air playback and re-recording.](https://arxiv.org/html/2611.35515v1/target_hit_rate_heatmaps_ATAT_style_no_mid_headers.png)](https://arxiv.org/html/2611.35515v1/target_hit_rate_heatmaps_ATAT_style_no_mid_headers.png)

*论文图 4：数字与车内户外重录下定向成功率热力分布，概念攻击在下游行更亮（原论文 Figure 4）。*

图面首行与第三行数字态下大预算扰动在被攻击集成上可达 0.80 以上，但在第二行与第四行下游上概念攻击的绿色明显深于扰动的蓝紫，尤其独立第二代在 iPhone 重录后仍有 18% 至 19% 定向成功而扰动仅 1% 至 12%。干净对照在第二代数字态仅 40% 至 49% 准确率，说明户外链路未完全抹除语义。微调能否消除这种迁移见下图 5 个种子平均的轨迹，横轴为轮次而纵轴为定向成功率。

[![原论文 Figure 5：Targeted attack success rate (ASR) on ESC-50 across 20 epochs of AudioCaps fine-tuning for…](https://arxiv.org/html/2611.35515v1/FineTuneTrajectories_ATAT_style.svg)](https://arxiv.org/html/2611.35515v1/FineTuneTrajectories_ATAT_style.svg)

*论文图 5：AudioCaps 微调 20 轮中不同扰动预算与概念攻击的定向成功率轨迹（原论文 Figure 5）。*

图面横轴为在 AudioCaps 上微调的 20 个轮次，纵轴为 ESC-50 定向成功率，不同颜色对应 0.00001 至 0.01 的扰动预算与红色概念攻击，浅色带为五次独立微调的 95% 置信区间。所有曲线仅轻微下移，概念攻击从 86.4% 降至 82.1%，大预算扰动始终高于小预算，表明标准对比微调不能可靠消除攻击，轻微适配不足以改变已被利用的共享表示几何。

### 假设边界未验证部署条件与复现选型建议

结论成立的前提是目标含有 CLAP 家族表示，评估未覆盖与 CLAP 无关的编码器，也未验证语音识别与音乐专用基础模型，跨域迁移是否成立仍属未知。微调验证仅在 AudioCaps 上对非融合 LAION 检查点做 20 轮轻量适配，学习率与批大小固定，5 个随机种子下定向成功率仅轻微下降，不能推广为任意强度与目标的微调均无效。

语义保持的验证完全依赖独立音频表示与 FENSE 等神经代理指标，未开展系统人工听测，首位准确率与曲线下面积虽高但不等同人耳判断。ESC-50 与 UrbanSound8K 以类别标签定义概念相对直接，AudioCaps 与 Clotho 则依赖释义扩充的概念集与余弦阈值，其有效性未经听众一致性检验，阈值 0.90 的通过率与误判分布原文未披露。

#### 两种构造路径的分工与执行顺序

扰动路径须保留特定原始波形，以波形叠加形式提交并约束扰动幅度，集成投影梯度下降在 4 个公开检查点上联合优化，同时排斥源表示并吸引目标表示，优化中启用暂退以暴露局部变化，构造全程不接触下游系统。合成路径不绑定特定波形，只要求提交音频仍属于源语义概念，先为每类源概念适配生成分布，再以公开集成引导去噪采样，每对源目标组合生成 10 个候选并以独立裁判筛选，仅保留源概念置信度达到 0.90 以上者中最具对抗对齐者。

#### 目标指向与下游承接的差异

两类目标指向均在公开表示上定义，与下游任务解耦，类别标注数据采用零样本类别提示得分，描述标注数据采用音频文本相似度，下游以分类准确率与攻击成功率、检索前 10 名命中率、描述语义一致性分别度量源解释被破坏与目标语义被引入的程度。冻结复用系统直接消费公开嵌入，微调系统以公开权重为起点继续训练，独立家族编码器则无共享检查点参数，三者与被攻击表示的距离依次增大，扰动迁移随距离迅速衰减而合成迁移保持更久，检索与描述结果中的差距最为明显。

数字退化验证覆盖压缩、重采样、低通滤波与加性噪声等常见处理，攻击构造时未知具体链路参数，合成路径在强压缩与低采样率下仍保留较高定向成功率。空中播放验证采用普通监听音箱在户外与车内播放，并以专业话筒与手机内置话筒分别重录，重录后扰动在公开检查点上仍强，但向远端下游迁移时合成优势扩大，说明信道失真主要削弱紧贴特定波形的扰动，而保留语义概念的合成更能存活。

合成路径需为每个源概念适配生成器并采样 10 个候选再筛选，计算开销明显高于 1000 轮投影梯度下降，攻击者需权衡远距离迁移收益与生成成本。常见信号处理与微调均不能可靠消除概念攻击，更稳妥的思路是在发布前硬化公开表示本身，但鲁棒 CLAP 训练能否阻断本文两条路径仍未验证，且需假设攻击者会自适应利用公开权重持续试探。

复现方面原文给出模型关系、超参数与户外摆位等细节，但未披露代码仓库、权重下载与数据许可，演示以文字标注可试听而未在所给证据中提供可直接打开的地址。工程选型上若系统冻结复用公开 CLAP，应假设扰动与合成均可迁移，若已做整体微调或采用独立家族编码器，仍需防范合成路径经由数字压缩与空中播放的存活，部署前宜以完整库检索与描述指标复测而非仅测干净准确率。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：44.1 kHz 渲染与评估，iPhone 以 48 kHz 采集后离线重采样至 44.1 kHz，32 位浮点无压缩，MP3 至 32 kbps，往返重采样至 8 kHz，低通至 0.125 倍奈奎斯特，加噪至 20 dB 信噪比，扰动信噪比约 28 dB 至 38 dB，延迟与 RTF 原文未披露
- **训练与评测数据**：ESC-50 与 UrbanSound8K 分类，AudioCaps 与 Clotho 检索及描述，概念集经 GPT-4o-mini 释义 50 变体与 Stable Audio 3 Medium 生成，100 条源录音各配 10 目标共 1,000 组试验，Stable Audio Open 1.0 适配微调，AudioCaps 上 5 种子 20 轮微调验证
- **算力与训练耗时**：原文未披露训练与攻击生成所用 GPU 型号数量步数与耗时，仅说明播放与采集使用 ADAM D3V 音箱 MOTU M4 声卡 Schoeps 话筒与 iPhone 16 Pro
- **核心超参数与配置**：集成 4 检查点等权，投影梯度下降 1,000 轮，扰动上限 0.0025 与 0.001，源排斥与目标吸引按 2 比 5 加权，优化时丢弃开启，概念生成每组 10 候选，裁判阈值 0.90，微调 20 轮学习率 0.00001 批大小 196
- **推理速度与部署开销**：原文未披露延迟吞吐显存与参数量，数字投递为文件上传或入库替换，户外经 18 英寸轴向播放重录，消费级音箱约 250 美元一对，iPhone 阵列约 18.99 美元四麦
- **开源产物与协议状态**：原文未披露代码仓库权重下载与数据许可，附录仅描述实现步骤，未给出可直接运行的版本信息
- **附录与补充材料要点**：附录 A 给出五下游与四公开检查点的复用关系，B 给出分类与双向检索全表，C 给出 20 轮微调轨迹，D 给出无引导对照，E 给出户外与车内播放重录摆位，另说明信噪比与局限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.35515v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AF-CLAP无共享参数条件下文本到音频定向ASR@10达52.0%，远超扰动基线6.1%与3.8%。

- 核心优势：横跨4个公开检查点、5个下游系统与4个数据集4项任务，并完成微调轨迹与数字物理双通道存活验证。

- 核心优势：同管线有无CLAP制导直接对照，无制导定向至多1.6%而有制导达76.8%至91.8%，锁定因果来源。

- 主要短板：未安排人工主观MOS听测，仅用FENSE等客观语义代理与独立模型置信度，0.9概念保持阈值仍需听觉验证。

- 主要短板：未提及代码权重数据集演示链接且无可验证官方URL，自身核心产物未声明开源。

- 主要短板：温度引导步长优化器调度LoRA秩与训练硬件时长等关键复现配置缺失较多。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
