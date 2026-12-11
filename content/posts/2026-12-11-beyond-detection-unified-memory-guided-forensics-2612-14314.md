---
title: "Beyond Detection: Unified Memory-Guided Forensics for Localising, Attributing, and Discovering Audio-Visual Forgeries"
date: 2026-12-11
draft: false
tags: [视频伪造检测与溯源, 伪造片段定位, 聚类与类别匹配, 多模态学习, 基准测试]
categories: [论文速递]
description: "针对音视频伪造只判真假不够、证据分散且未知操纵无法组织的问题，论文用分模态层级记忆统一检测与时空定位、归因与开放世界发现，在 LAV-DF 上 AP@0.95 达到 69.21 对比最强基线 45.84，而代价是归因与发现都依赖定位质量且冻结编码器可能漏掉细微痕迹。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14314"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "记忆如何把检测、定位、归因与新家族发现连成同一取证流程"
paper_digest_original_title: "Beyond Detection: Unified Memory-Guided Forensics for Localising, Attributing, and Discovering Audio-Visual Forgeries"
paper_digest_arxiv_version: 2
paper_digest_arxiv_versioned_id: "2612.14314v2"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14314v2"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14314v2.pdf"
paper_digest_primary_task: "视频伪造检测与溯源"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-forgery-detection-attribution","label":"视频伪造检测与溯源"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"},{"facet":"method","id":"method.clustering","label":"聚类与类别匹配"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "聚类与类别匹配"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音视频伪造只判真假不够、证据分散且未知操纵无法组织的问题，论文用分模态层级记忆统一检测与时空定位、归因与开放世界发现，在 LAV-DF 上 AP@0.95 达到 69.21 对比最强基线 45.84，而代价是归因与发现都依赖定位质量且冻结编码器可能漏掉细微痕迹。"
paper_digest_reader_sections: [{"heading":"只判真假不够，取证要回答何时、何处与来自何源","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结特征上的双树记忆，读出后再做跨模态耦合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"星形细化、取证门控与测试时家族发现","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练、冻结边界与阈值化解码","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"严格阈值下边界更准，远离人脸与语音时优势扩大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"记忆、门控与跨模态各自贡献的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"依赖定位质量、冻结特征与有限开放集验证","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tharindu Fernando"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Clinton Fookes"}]
paper_digest_abstract_sha256: "e9ad4400d8032717cd4ad3b9d2d74f9d3f39e8a72e8b435d49f5d3703ef7ae30"
paper_digest_sidecars: {"citation.bib":{"sha256":"58aec0f1196f472fc9f6fe30e06069b4a4f2f30f688de2afdb25af5bded4a9df","url":"/audio-research-portal/client/papers/2026-12-11/2612-14314/citation.bib"},"citation.json":{"sha256":"90f1f185c43891f37cafd62ef06656b8ca32bd1e517bee6407b15abe1eeac486","url":"/audio-research-portal/client/papers/2026-12-11/2612-14314/citation.json"},"citation.ris":{"sha256":"33e2f20b2d56119d8ecea19b75e7dbf9423de5835facc99d42f9c0a1a4f83465","url":"/audio-research-portal/client/papers/2026-12-11/2612-14314/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"436f9fc06408f704271aeead961ed04e848e31599aa8e797f4f8ccd878543c61","url":"/audio-research-portal/client/papers/2026-12-11/2612-14314/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3ba4d91faa4550d93486daa7e60f476011aefb5f536745f1bc2d3a23fd6d1dd4"
paper_digest_api_reader_plan_sha256: "4b4d9a3c014c43b3918325f3f9ca488792b47716f3e60cd752c53b82c5eec39b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1692f956d248d1cb14edefaed9114ba6d45c7d950b021fd7a761a69bbfeab131"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "d598bd0f48fd078c92e75387f8aecd3aa36ee71277cc4d2e6b664933d33b9f31"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ef4f15d89a44f705897d29933579a602e26153a55e8f7675f3254ed0447b884d"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5265c5b9fa5750625f68255bda15d128d07ec6961edffb16b0b5fde632a53696"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 记忆如何把检测、定位、归因与新家族发现连成同一取证流程

> 英文题目：*[Beyond Detection: Unified Memory-Guided Forensics for Localising, Attributing, and Discovering Audio-Visual Forgeries](https://arxiv.org/abs/2612.14314v2)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 8.1/10 | 技术严谨 7.0/10 | 实验充分 8.4/10 | 清晰度 6.8/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Tharindu Fernando：机构信息未能在本次解析中与作者逐人可靠绑定
- Clinton Fookes：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 音视频伪造取证不仅要判断整段真假，还需给出时间区间、空间区域与来源归属，并能指出证据依据。现有路线多为单目标模型，检测、时间定位、空间定位与归因各自学习表征，证据分散且缺乏统一机制。常用基准多提供文件级标签或集中于人脸与语音，强检测分数可能来自压缩痕迹、生成器指纹或数据集捷径，难以区分真实取证线索。定位需要跨生成器泛化又随观察演化，发现需要分类体系自身扩展，归因则需要稳定的生成器特异证据，单一表征难以同时满足。

**核心思路与方法架构：** 与最接近的多任务基线相比，本文增量在于用双层记忆组织取证证据并分离演化策略，同时保留冻结音视频特征空间。一段待检片段经冻结的 CLIP ViT-L/14 得到 768 维逐帧视觉特征，经冻结的 Wav2Vec2 XLS-R-300M 得到 1024 维音频特征，记为 T 帧矩阵。查询经投影后与各模态独立的父子原型树做余弦匹配，父节点代表操纵家族，子节点代表族内证据模式，每家族固定 40 个子模式，星形图网络先让父节点融合子节点信息再参与匹配，读出向量投影到 256 维共享空间并经跨模态注意力交换后送入时间头与条件化解码空间头。已知家族证据在训练期经取证一致性门控演化，综合表征相容、定位可靠与跨模态一致，测试期已知父节点冻结，仅允许未见证据以分配、吸收或新生方式扩展发现集并受数量与合并约束，生成器归因则查询固定质心库而不改变其参考。

**关键实验与核心代价：** 在 LAV-DF 上平均精度 AP@0.95 从最强基线 AuViRe 的 45.84 提高到本文方法的 69.21，在 AV-Deepfake1M 上从 12.13 提高到 38.95，在 DDL 上从 9.82 提高到 28.68，严格阈值下差距拉大。FOCAL 上差距随证据远离人脸先验而增大，叙事音频 AP@0.75 从 70.2 提高到 84.8，身份拼接对照误报率从 41.5% 降低到 11.2%，真实拼接对照从 18.5% 降低到 5.4%。冻结归因库在无归因损失与生成器标签监督下达到 90.8% 的生成器归因准确率，高于训练分类器的 79.6% 与孪生验证的 85.8%，未见生成器被路由到正确家族的比例为 96.5% 至 97.8%，完整留出家族的开放集分类率 OSCR 为 0.75 及以上。消融显示去掉记忆后 DDL 上 AP@0.75 从 95.45 降低到 62.82，改用均值池化读出后 OSCR 从 0.82 降低到 0.54。本工作以定位与归因指标为主，原文未提供 RTF 或延迟吞吐实测。

**适用边界与深读导览：** 结论依赖准确的时间定位与记忆检索支撑归因与发现，定位误差会向下游传播，冻结编码器稳定可复用但可能遗漏其他编码器可捕捉的痕迹。开放集评测限于 DDL 的少数家族与生成器留出，未覆盖更大生成器池与长期部署流，FOCAL 以受控编辑与匹配对照诊断捷径依赖，不代表野外部署分布。值得细看的是已知家族证据演化与稳定归因参考如何分工，又如何在无标签条件下以分类体系扩展承接未见证据并保持边界精度。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/decart-ai/Lucy-Edit-1.1-Dev> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/knightyxp/VideoCoF> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen2-VL-7B-Instruct> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只判真假不够，取证要回答何时、何处与来自何源

实际伪造很少占据整个视频，可能是几秒的人脸改动、一个短语的声音克隆，也可能是真假素材重新组合以改变事件含义。分析人员需要的不是一个文件级真假分数，而是操纵是否发生、在帧内出现在哪个区域、在时间轴上延续多久、由哪类方法产生，以及支撑结论的证据是什么。缺少定位与来源说明的判断，只能提供有限的取证价值。

已有工作把检测、时间定位、空间定位与来源归因拆成各自独立任务，学到的表示也只服务于单一目标。一些系统能给出时间段，另一些能给出像素掩膜，还有一些能判断生成器，但它们之间没有共同机制把判断与证据联系起来。评测同样强化了这种割裂，多数基准只给文件级标签或粗糙区域标注，无法区分高分究竟来自伪造痕迹、压缩痕迹、生成器指纹还是数据集捷径。

更隐蔽的风险是证据位置带来的捷径。多数定位基准把痕迹集中在人脸或语音信号，模型只要盯住可预测的小区域就能取得高分。论文指出，拼接痕迹、语义不一致等线索可能被误用，而现有指标只衡量定位是否准确，不回答定位是否基于预期的取证证据。这就提出可识别性要求，也就是改变证据位置与性质后，判断是否仍然成立。

为此，论文把框架与基准联合设计。框架侧要求同一记忆证据同时支撑检测、时间定位、空间定位与归因，未知证据还能形成新家族而不破坏已验证结构。基准侧要求操纵远离常规人脸与声音先验，并用配对对照分离合成、拼接与内容改变三类影响。两者的共同目标是让定位更准，同时让高分更可解释。

在执行过程上，音频与视觉各维护一棵两层原型树，父节点对应操纵家族，子节点刻画家族内部更细证据。查询先经星形图精炼再比对父节点，读出用于检测与时间定位，并为空间定位与归因提供条件。训练时按操纵类型路由并以证据相容、定位可靠与跨模态一致共同设门，已知家族只精炼不增删。部署时已知结构冻结，不熟悉证据经三向规则归入已知、并入已发现或新建家族，容量超限则合并或淘汰，从而把证据演化与类目演化分开。

### 冻结特征上的双树记忆，读出后再做跨模态耦合

方法先把表示固定下来。视觉帧由冻结的 CLIP ViT-L/14 编码为 768 维，音频由冻结的 Wav2Vec2 XLS-R-300M 编码为 1,024 维，记为每一模态在 \(T\) 个时间步上的特征矩阵。冻结的好处是特征可缓存复用，后续所有任务共享同一稳定空间。每个模态维护一棵两层原型树，父节点代表操纵家族，子节点代表家族内部的细分证据模式，原型本身是不参与梯度的缓存，学习的是投影、图细化与读出参数。

以 1 秒片段为例，教学上可设该片段对应 \(T\) 个时间步。每一帧查询向量 \(z\) 先投影为 \(\zeta\)，再与细化后的父原型比较，胜出家族与其子模式共同生成宽度为 \(D\) 的读出 \(r\)，同时返回胜出家族、最高相似度与次优家族构成的检索描述符。读出序列经轻量跨模态注意力交换信息后，分别送入时间头与空间读出器，归因则用记忆条件化后的证据查询固定的生成器质心库。

下式给出统一读算子的目标，读出用于检测与时间定位，描述符用于家族排序与开放集发现，空间定位则保留补丁级冻结嵌入并以读出为条件。

\[(r,a)=\mathcal{R}(z;\mathcal{T}^{m}),\qquad r\in\mathbb{R}^{D},\]

该读算子是训练与部署共用的入口，但结构变化权限不同。训练时标签把证据路由到已知家族，只在固定子库内部做取证一致性细化。测试时所有学习参数与已知父节点冻结，只允许新建或吸收已发现父节点，查询则在已知与已发现的并集上竞争。这种分离使已知证据演化与分类体系扩张走两条不同路径。

下图对照了碎片式旧路线与本文路线。左侧输入视频分叉到检测、时间、空间与归因四个孤立分支，未知操纵无法组织。右侧同一示例视频先经冻结编码器，再经视觉与音频两棵记忆树，最后同时给出时间段、像素掩膜、家族与生成器判断与整段真假分数，导引段强调这种关联正是后文要拆解的机制。

![原论文 Figure 1：Overview of conventional and proposed multimodal forensics.](/audio-research-portal/images/papers/2612.14314/figure-7-1988a36c97e72086.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 7：碎片式取证与统一记忆式取证对照，右侧展示层级记忆如何输出关联的时间、空间与归因证据（原论文 Figure 1）。*

从像素看，右侧用示例人脸条带表示输入，上方时间轴用橙色条带标出已识别伪造段，下方左侧给出伪造像素掩膜，右侧给出伪造音频段，右下归因框示例写出视觉家族与生成器，底部检测框给出伪造分数。两棵记忆树之间标出跨模态联系，已知家族与开放世界发现用不同底色区分，虚线表示取证门控细化只作用于已知部分。

### 星形细化、取证门控与测试时家族发现

父原型在比较前要先吸收其子节点的证据。每个家族与其固定的 \(K\) 个子原型构成星形图，父节点为中心，边连向每个子节点并保留自环。节点先经投影初始化，边特征由两端点拼接、差值与逐元乘积构成，再做多层残差门控消息传递。边更新同时考虑两端点与上一层边状态，门控按邻居做通道级归一化，节点更新为门控聚合与残差保留的加权和。原文取 \(K\) 为 40，细化使父表示更贴近已观察到的子类型。

训练时的写入不是均匀吸收。查询按操纵类型标签路由到对应父节点，真内容路由到真家族，再找到最兼容的子模式。门控同时看三件事，分别是与该子模式的表示兼容性、该样本自身的时间定位损失、配对音视频证据之间的不一致度。定位越准、跨模态越一致、表示越兼容，写入强度越大，含糊证据则几乎不改变已知家族。单模态时跨模态不一致度置零，使该因子保持中性。

下式为取证一致性门控的计算目标，其中 \(\tau_{r}\) 为兼容阈值，\(T_{r}\)、\(T_{loc}\) 与 \(T_{cm}\) 分别控制三项的敏感度，\(\ell_{loc}^{m}\) 为定位损失，\(d_{cm}\) 为跨模态分歧。

\[\begin{aligned} \displaystyle g^{m}(z) \displaystyle=\sigma\!\left(\frac{\cos(\pi(z^{m}),\tilde{q}^{m}_{c,k^{\star}})-\tau_{r}}{T_{r}}\right)\exp\!\left(-\frac{\ell_{\mathrm{loc}}^{m}(z)}{T_{\mathrm{loc}}}\right) \\ \displaystyle\times\exp\!\left(-\frac{d_{\mathrm{cm}}(z)}{T_{\mathrm{cm}}}\right). \end{aligned}\]

选中子模式按门控强度做梯度无关的滑动平均更新，父节点随后跟踪其子节点均值，子节点数量不变。原文取最大更新率为 0.30，兼容阈值为 0.40，三项温度分别为 0.30、0.35 与 0.25。这种设计防止无约束更新使原型漂离家族，也为归因保留更稳定的参照。重放损失进一步要求抽样的子原型仍能被判回所属父节点，以约束投影与图参数。

部署时的任务从证据演化变为分类体系演化。定位器先给出每帧伪造掩膜，只在预测为伪造的帧上平均池化得到查询。若没有预测伪造帧则跳过该片段。查询分别计算与最近已知父节点和最近已发现父节点的相似度，再按两个阈值做三分支决策，分别是直接归入已知、吸收进已发现家族或新建已发现家族。新建时父子均由当前查询初始化，使标准读出可立即使用。

下式为该三分支规则，其中 \(s_{kn}\) 与 \(s_{dc}\) 为已知与已发现侧的最大相似度，\(\theta_{kn}\) 与 \(\theta_{dc}\) 为对应阈值，原文均取 0.35。

\[\begin{cases}\text{assign to known }c&s_{\text{kn}}\geq\theta_{\text{kn}}\\[2.0pt] \text{absorb into discovered }c&s_{\text{kn}}<\theta_{\text{kn}}\wedge s_{\text{dc}}\geq\theta_{\text{dc}}\\[2.0pt] \text{spawn discovered parent}&\text{otherwise.}\end{cases}\]

发现过程有界且因果。已发现父节点上限 \(P_{max}\) 为 32，超限时若最相似对超过 0.92 则合并，否则逐出最久未用者，真家族不参与合并或逐出。由于只依赖定位器自身预测，发现的召回受定位质量限制，定位漏检的操纵无法形成新家族。

### 三阶段训练、冻结边界与阈值化解码

训练分三个阶段展开。第一阶段把冻结的视觉与音频编码器在训练集上运行一次并缓存逐帧特征，后续阶段只在固定表示上操作，避免重复编码开销。第二阶段初始化记忆，已知家族的定位原型按操纵类型分组，对伪造池化特征做聚类播种，每个家族固定保留一组证据模式，生成器质心则按生成器分组聚类得到并此后保持固定。第三阶段分别优化时间与空间两条定位通路，归因投影从对应定位监督中间接学习，不使用生成器标签与归因损失。

#### 时间监督与空间监督分工

时间通路的监督只针对检测与时间定位。每帧同时预测伪造对数几率、起始对数几率与结束对数几率，分别用掩膜二元交叉熵对照时间标注计算，片段级检测项取自最大帧对数几率，另有重放项约束子原型始终归属于所属父原型。填充帧不计入任何时间损失项。目标中不设不变性约束，也不设归因损失，归因比较的是记忆条件化证据与固定质心在同一隐空间中的相似度。

下式为时间通路总目标，其中 \(\lambda_{b}\)、\(\lambda_{c}\) 与 \(\lambda_{r}\) 分别加权边界、片段级与重放损失，原文取 1.0、0.5 与 0.1。帧级项负责逐帧真伪判断，起始与结束项显式约束边界位置，片段级项从最可疑帧汇聚整段判决，重放项则在投影与图细化参数更新时保持子原型与所属家族的对应关系，防止已知家族证据结构漂移。

\[\mathcal{L}=\mathcal{L}_{\text{frame}}+\lambda_{b}\big(\mathcal{L}_{\text{start}}+\mathcal{L}_{\text{end}}\big)+\lambda_{c}\mathcal{L}_{\text{clip}}+\lambda_{r}\mathcal{L}_{\text{replay}},\]

空间通路独立于时间通路训练。冻结补丁特征以固定记忆读出为条件，经共享投影与轻量卷积解码器输出像素级操纵对数几率，上采样至帧分辨率后阈值化得到二值掩膜。监督采用二元交叉熵与 Dice 损失联合约束像素分类准确性与掩膜重叠度。该优化只更新投影与空间解码器，视觉编码器、记忆读出与生成器质心缓存均保持固定，同样不使用归因损失。

#### 批量更新顺序与优化配置

每批数据按先优化后记忆更新的顺序处理。先反向传播时间目标并更新可训练参数，再关闭梯度用同一批数据做取证一致性门控细化，门控综合证据相容性、对应定位损失与跨模态一致性，单模态观测将其跨模态分歧置零。原型缓存只经梯度无关更新演化，每批一次且位于优化步之后，从不经反向传播修改。热身 \(E_{w}\) 个轮次后进入巩固阶段，投影、图细化、融合与读出模块冻结或用大幅降低的学习率更新，以减少后期漂移。

优化器为 AdamW 并做梯度范数裁剪，定位网络与记忆主干使用独立学习率组。原文取基础学习率 2×10−4、权重衰减 10−4、批量大小 8、融合维度 \(D = 256\)，训练 20 个轮次并以验证集时间交并比与 F1 最优的检查点为准。损失权重取 \(\lambda_{b} = 1.0\)、\(\lambda_{c} = 0.5\) 与 \(\lambda_{r} = 0.1\)，每次重放至多采样 64 个子原型。已知家族证据模式数取 \(K = 40\)，最大更新率 \(\alpha = 0.30\)，相容阈值与温度分别取 0.40、0.30、0.35 与 0.25。

推理时时间头输出逐帧概率，超过阈值 \(\theta\) 的连续段合并为候选区间并受最小持续时间约束，评测平均精度与平均召回时改用起始与结束峰值生成候选并按平均帧概率排序。归因与发现所用的池化只看阈值化解码判为伪造的帧，不需要真值掩膜。跨模态耦合仅在双模态齐备时启用，单模态时读出直接通过，避免在无证据处虚构跨模态影响。

### 严格阈值下边界更准，远离人脸与语音时优势扩大

评测覆盖 LAV-DF、AV-Deepfake1M、DDL 与自建 FOCAL。时间定位按时间交并比报告平均精度与平均召回，视频级检测用曲线下面积与平均精度，归因用准确率，开放集用开放集分类率、归一化互信息与调整兰德指数。所有基线用相同数据划分重新训练并用同一指标实现复评，AV-Deepfake1M 因测试标签未公开而用官方 57,340 个视频验证集作最终评测。视频级检测在这些基准上已接近饱和，最强方法超过 99.8 的曲线下面积，因此区分度主要来自定位、归因与发现。

#### 严格时间交并比下的定位

下表为 LAV-DF 时间伪造定位，精简展示平均精度在 0.5、0.75 与 0.95 处及召回在 100 个候选处，表前说明其公平性前提是同一划分与同一指标实现。

| Method | AP @0.5 | AP @0.75 | AP @0.95 | AR @100 |
| --- | --- | --- | --- | --- |
| UMMAFormer [55] | 98.52 | 95.83 | 38.25 | 94.36 |
| AuViRe [28] | 98.52 | 96.14 | 45.84 | 95.01 |
| Proposed (ours) | 99.44 | 98.73 | 69.21 | 97.54 |

在所展示的四列中，本方法均为最高，AP@0.95 达到 69.21，对比次优基线 AuViRe 的 45.84，AP@0.75 达到 98.73，对比 96.14。宽松阈值下差距较小，严格阈值下差距拉大，说明改进主要来自边界更准而非仅检出更多片段。下表为 AV-Deepfake1M，精简展示平均精度与 50 个候选召回，同样保留主要基线与可运行策略。

| Method | AP @0.5 | AP @0.75 | AP @0.9 | AP @0.95 | AR @50 |
| --- | --- | --- | --- | --- | --- |
| DiMoDif [27] | 86.90 | 75.87 | 28.74 | 5.48 | 81.50 |
| AuViRe [28] | 96.24 | 90.51 | 42.85 | 12.13 | 86.02 |
| Proposed (ours) | 98.62 | 96.32 | 65.74 | 38.95 | 94.35 |

在所展示的六列中，本方法均为最高，AP@0.95 达到 38.95，对比 AuViRe 的 12.13，AP@0.9 达到 65.74，对比 42.85。早期基线在严格阈值下几乎失效，UMMAFormer 仅为 1.74，BA-TFD 系列接近于零。下表为 DDL，列选择与上表一致，便于观察跨数据集趋势。

| Method | AP @0.5 | AP @0.75 | AP @0.9 | AP @0.95 | AR @50 |
| --- | --- | --- | --- | --- | --- |
| DiMoDif [27] | 84.29 | 72.62 | 26.25 | 3.80 | 78.59 |
| AuViRe [28] | 93.35 | 89.13 | 40.50 | 9.82 | 85.78 |
| Ours | 97.22 | 95.45 | 52.76 | 28.68 | 92.52 |

在所展示的六列中，本方法均为最高，AP@0.95 达到 28.68，对比 AuViRe 的 9.82，AP@0.75 达到 95.45，对比 89.13。三个数据集共同显示阈值越严格相对优势越大，但 DDL 严格阈值绝对值仍明显低于 LAV-DF，说明长尾操纵与复杂场景下的精确边界仍是难点。

#### 细粒度基准与对照

下表为 FOCAL 结果，上半为 AP@0.75，下半为配对对照上的误报率，误报定义为任一预测操纵的片段比例。FOCAL 含 900 个伪造片段，像素编辑、重组与单词拼接各 300 个，每个伪造只改一个模态并配有保留处理链但移除目标操纵的对照。

|  | DiMoDif [27] | AuViRe [28] | Ours |
| --- | --- | --- | --- |
| AP@0.75 ↑ |  |  |  |
| Face-region | 71.3 | 84.8 | 92.3 |
| Off-face | 68.1 | 75.3 | 87.5 |
| Narr. audio | 62.6 | 70.2 | 84.8 |
| Control FPR (%) ↓ |  |  |  |
| Identity-splice | 49.3 | 41.5 | 11.2 |
| Real-splice | 24.8 | 18.5 | 5.4 |

在所展示的全部行中，本方法均为最优。面部区域 AP@0.75 为 92.3，对比 AuViRe 的 84.8 与 DiMoDif 的 71.3，离面区域为 87.5，对比 75.3，叙事音频为 84.8，对比 70.2，优势随证据远离常规人脸与语音先验而扩大。对照误报率越低越好，本方法在身份拼接上为 11.2%，对比 41.5%，在真实拼接上为 5.4%，对比 18.5%，说明对合成与拼接加工痕迹的依赖更小。像素级空间定位上，本方法在面部区域交并比为 0.83，离面为 0.78，均高于所报告的 TruFor 与 DeCLIP，归因整体准确率为 90.8%，其中视觉为 87.5%，音频为 94.1%。

### 记忆、门控与跨模态各自贡献的消融证据

消融在 DDL 上进行，报告时间 AP@0.75 与 AP@0.95、归因准确率与以交换家族为留出对象的开放集分类率。每个配置从完整模型移除一个机制，短横表示该指标未评测。表前说明聚焦受影响最直接的指标，而非对每种配置重复全部指标。

| Configuration | Temp. AP @.75 | Temp. AP @.95 | Attr. acc | OS OSCR |
| --- | --- | --- | --- | --- |
| Full model | 95.45 | 28.68 | 90.83 | 0.82 |
| No Memory§ | 62.82 | 18.63 | – | – |
| mean-pool read (no star-graph) | 75.14 | 23.32 | 74.88 | 0.54 |
| ungated EMA | 79.42 | 24.82 | 76.25 | 0.68 |
| shared tree (not per-modality) | – | – | 81.50 | – |
| no cross-modal coupling | 83.91 | 26.74 | – | – |

在所展示行列中，完整模型时间 AP@0.75 为 95.45，AP@0.95 为 28.68，归因为 90.83%，开放集分类率为 0.82。移除记忆后时间 AP@0.75 降至 62.82，说明层级记忆是定位提升的主要来源。在相同冻结特征上，UMMAFormer 仅为 54.52，表明增益不只来自更强编码器。均值池化替代星形图读出后降至 75.14，且开放集分类率降至 0.54，说明显式读取局部结构同时影响定位与新家族组织。

门控策略影响下游行为。无门控滑动平均使归因降至 76.25%，开放集分类率降至 0.68，仅用兼容性门控为 77.83% 与 0.71，均不及完整取证门控。原文完整 Table 4（本精简表未列出）还报告去掉跨模态一致性与仅用兼容性之外的配置，以及重放缺失后长期细化归因降至 80.72% 的情况，共同指向定位可靠性与跨模态一致性对防止原型漂移的作用。

表示分离假设得到支持。把分模态树换成单一共享树后，归因降至 81.50%，强制用定位表示直接做归因降至 83.66%，均低于 90.8% 的完整模型。去掉跨模态耦合后多模态 AP@0.75 降至 83.91，说明检索后交换信息确有贡献，但单模态时该模块按设计不生效。消融未覆盖的代价是方差与置信区间缺失，且部分配置只评测子集指标，不能外推到所有阈值与数据集。

### 依赖定位质量、冻结特征与有限开放集验证

框架的耦合既是优点也是脆弱点。归因查询只在定位器判为伪造的帧上池化，发现查询同样来自预测伪造帧的平均池化，因此定位漏检或误检会直接传导到归因与新家族形成。检索错误也会改变条件化证据，使固定质心库收到有偏查询。论文明确报告发现召回受定位器限制，但未给出定位误差如何定量传导到归因与开放集指标的分解。

冻结编码器提供稳定可复用的特征空间，但也可能错过更强或部分适配编码器能捕捉的痕迹。音频归因显著高于视觉，论文未分离这种差异来自编码器、数据还是生成器本身。开放集验证限于 DDL 的交换、重演与讲述头家族，未知生成器路由到正确家族的比例为 96.5% 至 97.8%，整家族留出时开放集分类率为 0.75 及以上，但更大生成器池、更多留出家族与更长部署流仍未验证。

复现需要区分三件事。第一是代码是否开源，第二是权重是否提供下载，第三是系统是否可直接运行，原文均未披露这三者的状态，补充材料侧重算法、基准构建与分析细节。文中出现的外部链接均为第三方编辑与模型工具，不代表作者资源已公开。FOCAL 时长从约 4 秒到数分钟、中位 10 秒，重组 track 最长，稀疏亚秒级操纵藏于长片段的设计会放大时间定位难度，复现时需保持按源视频与说话人 disjoint 的划分。

工程选型上，若任务以严格边界为准，应保留层级记忆与星形图读出并启用取证门控与重放。若任务以生成器归因为主，应保留记忆条件化证据加固定质心的分离设计，不宜把归因压缩到定位原型上。若部署中可能遇到未知家族，应启用有界发现并接受其依赖定位质量的前提，同时用身份拼接与真实拼接类对照检验模型是否只记住了合成或拼接加工痕迹。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：时间标注网格为 20 ms，融合与读出宽度 D 为 256，原文未披露采样率、帧长与步长、码率与通道数等信号规格。
- **训练与评测数据**：训练与评测使用 LAV-DF、AV-Deepfake1M、DDL 与自建 FOCAL，其中 AV-Deepfake1M 训练用 74,614 个视频、内部验证用 7,387 个视频、官方 57,340 个视频验证集作最终评测，FOCAL 含 900 个伪造片段并配对照。
- **算力与训练耗时**：原文未披露训练所用 GPU 或 TPU 型号与数量、训练耗时与推理硬件，仅给出批量大小为 8 与 20 个训练轮次等设置。
- **核心超参数与配置**：优化器为 AdamW 并做梯度范数裁剪，基础学习率为 0.0002，权重衰减为 0.0001，融合维度为 256，损失权重为 1.0、0.5 与 0.1，每家族子原型数为 40，发现上限为 32。
- **推理速度与部署开销**：原文未披露 RTF、首帧延迟、吞吐与显存开销，仅披露阈值分段、起始与结束峰值排序、最小持续时间约束与发现合并阈值等推理规则。
- **开源产物与协议状态**：原文未披露本方法代码、权重与可直接运行系统的公开状态，文中链接均为第三方编辑与模型工具，不代表作者资源已公开。
- **附录与补充材料要点**：补充材料给出星形图细化全过程、训练与测试记忆更新伪代码、FOCAL 三条构建链与对照设计、空间定位与归因开放集细则及失效讨论。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.14314v2)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三公开集严格 AP@0.95 全面超越最强基线 AuViRe，LAV-DF 从 45.84 提升至 69.21 且 AV-Deepfake1M 从 12.13 提升至 38.95。

- 核心优势：FOCAL 叙事音频 AP@0.75 从 70.2 提升至 84.8 且身份拼接误报从 41.5% 降至 11.2%，以匹配对照验证降低捷径依赖。

- 核心优势：无归因损失下冻结质心库达 90.8% 归因准确率超越分类器 79.6%，未见生成器正确路由 96.5%-97.8% 且 OSCR 达 0.75 以上。

- 主要短板：所有 AP 与 AR 均为单次重训重评且未报告置信区间与统计检验，严格阈值大幅领先的偶然性无法排除。

- 主要短板：归因与发现依赖定位器伪造支撑与记忆检索，定位误差向下游传播且无预测伪造帧片段被直接跳过。

- 主要短板：原文未提供 RTF 或延迟吞吐实测，开放集仅限 DDL 少数家族留出且 FOCAL 受控编辑不代表野外部署分布。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
