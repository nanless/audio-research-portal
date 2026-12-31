---
title: "Don't Care About Encoders: Encoder-Agnostic Class-Incremental Cross-Modal Retrieval"
date: 2026-12-30
draft: false
tags: [音频检索, Adapter, 持续学习, 知识蒸馏]
categories: [论文速递]
description: "DCAE 用冻结骨干上的轻量适配器与固定单纯形类原型，在新增类别和更换音频或视觉编码器时保持新查询对历史图库的可检索性；主结果在多个评测上领先，但依赖回放数据，且实时音频部署、温度与若干复现细节未披露。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.46634"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "固定类锚点下的跨模态类增量检索"
paper_digest_original_title: "Don't Care About Encoders: Encoder-Agnostic Class-Incremental Cross-Modal Retrieval"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.46634v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.46634v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.46634v1.pdf"
paper_digest_version_manifest_sha256: "e1a3e7c59f2059ecebf7f78605403d7f2c89eb2a1706f730ba81ad37d13c374b"
paper_digest_primary_task: "音频检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.continual","label":"持续学习"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "Adapter"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "DCAE 用冻结骨干上的轻量适配器与固定单纯形类原型，在新增类别和更换音频或视觉编码器时保持新查询对历史图库的可检索性；主结果在多个评测上领先，但依赖回放数据，且实时音频部署、温度与若干复现细节未披露。"
paper_digest_reader_sections: [{"heading":"编码器换代之后，为何不能直接拿旧图库检索","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"固定类锚点把异构编码器放进同一几何空间","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一段 10 秒音频如何变成可检索向量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果在哪些数据集成立，又在哪项指标退出领先","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"回放预算、批量大小与参照上界如何改变判断","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"容量、冻结骨干与回放共同限制可部署范围","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Andrei Radu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Niccolò Biondi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ana Neacşu Nicolae"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Nicu Sebe"}]
paper_digest_abstract_sha256: "3bd1983321c7c049d10071785b7154e2f18d079feaf6125df654e19e8835d37c"
paper_digest_sidecars: {"citation.bib":{"sha256":"deefc0097395e468cff6e02d60ab0e1d7ddd7076b29ffb69ba66f271cc09f9cc","url":"/audio-research-portal/client/papers/2026-12-30/2612-46634/citation.bib"},"citation.json":{"sha256":"0682e554c199e906df697665b76596f8e6049c3efb2626bb6fdcdf603897c74a","url":"/audio-research-portal/client/papers/2026-12-30/2612-46634/citation.json"},"citation.ris":{"sha256":"cffb0a68aefe57cfc5c199d4abc947d7ede406b0f5f257f12421c8de2e413e99","url":"/audio-research-portal/client/papers/2026-12-30/2612-46634/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a646980e28317479d7b7e0426605487791b5a85b18d6e3207925ed9d759e4df1","url":"/audio-research-portal/client/papers/2026-12-30/2612-46634/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b566dc1f129d80b5ea285448ad3a62e07f29b9c253325f94b637bd9076ec10a4"
paper_digest_api_reader_plan_sha256: "ac39ab539cb1e3ff5f6aab8f45e517b99fa5ac06e707e255448705c47ce3c3b4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5e4b15f73d321b4c8cdb33f0821ea893c65ffec5a4c74a35eb91f897c2fa9807"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "59bc68ec9c677d9d516d3c7e75016ac685ddcd752ce7a5b9215c4a60b5cf97a4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5d40ad61e037894c41f4048af3a7e22f5095078447758c15ef23cc16b57a2a65"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b63c7676ad88433aa1ef2c278e7d30556b5a9e81808df75ee4474e3b288a95f9"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 固定类锚点下的跨模态类增量检索

> 英文题目：*[Don't Care About Encoders: Encoder-Agnostic Class-Incremental Cross-Modal Retrieval](https://arxiv.org/abs/2612.46634v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[持续学习](/audio-research-portal/papers/?concept=method.continual)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.3/10 | 技术严谨 7.1/10 | 实验充分 7.5/10 | 清晰度 5.6/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Andrei Radu：机构信息未能从 arXiv PDF 文本可靠映射
- Niccolò Biondi：机构信息未能从 arXiv PDF 文本可靠映射
- Ana Neacşu Nicolae：机构信息未能从 arXiv PDF 文本可靠映射
- Nicu Sebe：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 现实跨模态检索系统需要在新类别持续加入时扩充索引，也可能分别升级音频、图像或文本骨干。类增量学习（class-incremental learning, CIL）方法通常假定编码器固定，而既有后向兼容训练多面向单模态；若每次升级都重新编码历史图库，成本会随图库规模增长，并可能需要重新访问原始内容。仅保持类别可分或让当前两个模态彼此对齐仍不够，因为表示坐标可以整体旋转：新查询必须能直接检索旧版本编码器留下的嵌入。DCAE 因而同时处理类别增量、跨模态检索和编码器版本替换，并把兼容性落实到新查询与固定旧图库之间的距离关系。

**核心思路与架构：** DCAE 冻结预训练骨干，在每个模态上训练一个带残差连接和 \(\ell_2\) 归一化的轻量适配器，将不同版本、不同维度的骨干特征映射到同一单位球面空间。固定的单形等角紧框架（simplex equiangular tight frame, simplex-ETF）类原型提供跨模态、跨版本的共同坐标；新类只占用尚未分配的原型。分类交叉熵负责判别，原型对齐损失把表示拉向对应锚点，关系匹配损失保持适配器输出与骨干特征之间的样本间距离结构，回放样本还通过监督对比蒸馏与更换编码器前保存的停止梯度目标保持一致。推理时丢弃分类头，只以当前骨干和适配器编码查询，并与未重编码的历史图库按余弦距离排序。

**关键实验与核心代价：** 主实验在 AVE-CI、VGGSound-CI 和类增量 MSCOCO 协议上报告 FA、AA、AC 与 ACA。AVE-CI 上，DCAE 的音频到图像、图像到音频 FA 分别为 77.47 和 84.29，均高于最强最终准确率基线 NC Terminus 的 68.38 和 73.08；VGGSound-CI 上两个方向 FA 为 67.35 和 64.25，分别高于 64.36 和 61.33，AC 为 1.00 和 0.93，高于原文所列基线最高值 0.79 和 0.82。MSCOCO 上 DCAE 两方向 FA 为 50.88 和 52.24，在 FA、AC、ACA 上领先被评估方法，但 OrthAlign 的平均准确率更高，分别为 35.52 和 34.31，对 DCAE 的 27.59 和 27.87，其 AC 与 ACA 均为 0.00。消融显示固定原型参考和后续蒸馏关系到兼容性指标，完整目标在两方向取得最高 AC，但完整模型并非每个消融指标都最高；最佳结果仍依赖回放训练样本。

**适用边界与深读导览：** 这些结果建立在冻结骨干、固定原型、满足 \(K\le d+1\) 的原型容量、有限回放以及 10 秒左右音视频样本之上，不等于任意超大规模类别集合或任意新编码器都能免重编码。命题给出的是类条件期望余弦距离下的充分条件，并不证明逐对兼容或检索准确率；AC、ACA 也只是经验兼容性汇总。原文没有给出在线查询时延、吞吐或图库存储 I/O 的实测结果，主表数值与组件消融表中的同一完整模型也存在未解释差异。深读时应重点核查固定几何与骨干结构保持之间的取舍、回放需求、跨表数值口径，以及类级兼容性是否真正延伸到实例级检索。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/andrei-radu/dcae> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 编码器换代之后，为何不能直接拿旧图库检索

#### 部署矛盾与类增量

已上线检索系统需要保留并继续使用历史图库向量。用户可能用今天的一段声音查询过去存入的图像或视频图库，而编码器已经从 CLIP、CLAP 换成 SigLIP、M2D-CLAP 或 ImageBind。新表示即使保持判别力，坐标旋转、尺度变化或模态间相对位置变化也会改变向量匹配关系。逐个重编码图库会随规模增长，并要求重新访问原始内容；在只保存旧向量的部署方式中，这一成本构成持续障碍。

论文把场景定为有监督类增量跨模态检索：任务 \(t\) 只引入与前序任务不相交的类别，同时任一模态的预训练编码器可在不同阶段异步替换。理想条件是对任意同类查询与历史图库项，余弦距离保持或下降；对异类对，余弦距离保持或上升，而且要对所有模态对成立。逐对满足过于严格，分析因而转向按类别对分别取期望的类别条件距离。这个松弛针对几何兼容性，首位累计匹配率（CMC@1）仍需由实验度量。

#### 三条轴线的联合要求

现有路线各自覆盖一部分。持续跨模态检索处理遗忘，编码器替换由另一类工作处理；兼容表示主要面向单模态，强调新查询匹配旧向量；跨模态对齐让当前音频与图像可比，历史图库的可匹配性另需维护。正交对齐、升级映射等方法各有适用边界。单纯形等角紧框架（Simplex-ETF）分类目标可以固定类中心，跨版本样本关系仍需由其他目标维持。论文同时处理跨模态、类增量和编码器替换三个轴。

对音频方向而言，关键对象是片段级表示，方法直接处理编码器特征。AVE-CI 与 VGGSound-CI 都使用约 10 秒的音视频片段，冻结的音频编码器先产生特征，再交给适配器。训练从这些特征和标签出发；回放数据取自训练集，历史图库保留为检索索引。工程目标是把升级后的音频查询或图像查询放进同一单位球面，并以余弦距离排序历史图库。

### 固定类锚点把异构编码器放进同一几何空间

#### 共享单位球面上的固定类锚点

DCAE 为整个学习序列分配固定原型。原型 \(\mu_y\) 是单位向量，异类原型内积为 \(-1/(K-1)\)，其中 \(K\) 是原型容量，并受 \(K\le d+1\) 约束；当 \(K=d+1\) 时等号成立，仍可构造单纯形。新类到达时只领取一个空闲原型，已分配原型和旧类别绑定保持固定。共享维度取最大骨干维度，即 ImageBind 的 1024；AVE-CI、VGGSound-CI 与 MSCOCO 的主容量分别为 28、100 和 80。

骨干编码器全部冻结，适配器承担从异构特征到共享空间的映射。输入特征维度小于或等于共享维度时，按需补零到 1024，然后经过两层省略偏置项的 GELU 激活多层感知器（MLP），与补零后的输入做残差相加，最后按行做 L2 归一化。分类头在训练时接收归一化表示并产生分类分数，推理时丢弃。编码器一旦替换，就新建适配器，旧适配器参数随之弃用。

#### 把任务序列画成一条时间线

下面的示意图把历史图库、任务 \(s\) 与任务 \(t\) 放在同一时间线上。沿着冻结骨干、可训练适配器和底部箭头阅读，可以区分当前查询被重新编码与历史图库保留原向量这两条路径。

![原论文 Figure 1：DCAE supports cross-modal retrieval across class increments and encoder replacements.](/audio-research-portal/images/papers/2612.46634/figure-1-d604e6aab04e0eed.png)

*论文图 1：冻结骨干与可训练适配器在任务序列中换代，查询映射到共享空间后与旧图库比较（原论文 Figure 1）。*

雪花标记冻结骨干，火焰标记可训练适配器，底部红蓝箭头把早期图库向量保留下来供后续查询比较。图左侧 Gallery 与任务 \(s\) 之间、以及任务 \(t\) 右侧的虚线表示时间线上还省略了多个类增量步骤（任务 \(s\) 与任务 \(t\) 在图中相邻）；任务 \(t\) 时视觉骨干换成另一种预训练模型，音频骨干也可异步换到另一模型。替换发生后，新适配器只改变进入共享空间的映射，固定类原型保持原样，旧图库沿用原向量。

#### 训练顺序与查询路径的分离

训练前，系统先用替换前一步的编码器和适配器计算回放样本目标，并以停止梯度方式固定，任务训练期间保持常量。随后若计划替换某模态编码器，就更换骨干并新建适配器；当 \(t=1\) 或计划替换该分支时执行这一动作，其余情况沿用现有组合。分配新类原型后，新样本与回放样本一起参与交叉熵、ETF 对齐和关系匹配；监督对比蒸馏使用带旧目标的回放样本。第一任务只有当前任务样本，该项从略；回放批含同类正样本时再计算该项。

推理路径只走当前查询一侧：输入模态经过冻结骨干和训练好的适配器，得到单位向量，再与历史版本存入的图库向量按余弦距离排序。两条模态分支分别编码，在共享空间直接比较；分类器得分服务于训练目标，推理时弃用。历史图库沿用旧向量，回放样本限定在训练阶段，查询集合独立于回放记忆。

### 一段 10 秒音频如何变成可检索向量

#### 逐层张量形状与结果去向

取 AVE-CI 中一个 10 秒视频的音频分支作为贯穿样本。原文未给出采样率、帧长和帧率；分析从预计算后的特征开始，并以该矩阵为起点。冻结音频编码器把该片段映射为一行浮点特征，批量中 \(n\) 个样本组成矩阵 \(H\)，其列数等于该骨干的原生维度 \(d_{m,t}\)，逐骨干的具体数值原文保留空白。若 \(d_{m,t}<1024\)，矩阵按列补零到 1024，记作补零特征。

补零后的批量矩阵仍为 \(n\) 行、1024 列。两层多层感知器产生同样大小的残差矩阵，残差与补零输入逐元素相加，再对每一行除以该行 L2 范数，得到 \(n\) 行、1024 列的单位向量矩阵。每一行就是该音频片段在共享空间中的表示；标签是整数，固定原型集合是 \(K\) 行、1024 列的固定矩阵。音频与图像两条分支各自完成这一步，只有损失计算和共享原型把它们联系起来。梯度只流向适配器和分类头，冻结骨干与固定原型保持原值，回放目标也保持常量。

#### 四项约束如何改变单位球面几何

ETF 对齐项约束当前表示靠近所属原型。若把类均值写成沿所属原型的对齐分量与正交偏移之和，记对齐量为 \(\alpha_y\)、偏移为 \(b_y\)、类内变化为 \(\rho_y\)，则单位范数恒等式给出 \(\alpha_y^2+\|b_y\|_2^2+\rho_y=1\)。对齐量越大，留给偏移和类内分散的空间越小；期望的到原型平方距离可化为 \(2-2\alpha_y\)，因此最小化它推动 \(\alpha_y\) 上升，检索准确率仍由训练后排序表现度量。单独推高 \(\alpha_y\) 会带来类内塌缩风险，关系匹配因此承担保留同类内部差异的作用。

关系匹配项比较骨干特征与适配器输出的成对欧氏距离矩阵，约束适配器保持样本之间的相对关系，从而保留部分类内变化与类间结构。监督对比蒸馏从回放样本中取同类正对，让当前表示与上一步的固定目标更接近；分母包含同批其他回放样本，温度 \(\tau>0\)，原文未给出温度数值。四个标量损失按权重相加：分类交叉熵区分当前出现的类，ETF 负责锚定，关系匹配负责保留结构，蒸馏负责跨任务一致；监督对比蒸馏作用于回放样本。

兼容性分析关心类别条件期望距离。若查询原型对齐量从旧步到新步保持或提高，且图库的原型对齐为正值或零，对齐增益会缩短同类期望距离、增大异类期望距离；正交偏移的符号和大小可能抵消它。因此论文给出的“同类距离上界小于或等于零、异类距离下界大于或等于零” 是充分条件；逐查询对表现由实验统计。若所有相关偏移均为零，保持或提高对齐即可满足条件；存在偏移时，更大的 \(K\) 会降低界限对偏移的容忍度。理论与实验的统计口径分开：前者按类别对取期望，后者把查询样本汇总为 CMC@1。

### 主结果在哪些数据集成立，又在哪项指标退出领先

#### 评测协议先限定结论范围

AVE-CI 含 4,134 个约 10 秒视频、共 28 类，按 4 个任务每任务 7 类；SigLIP 在第 2 任务起替换 CLIP，M2D-CLAP 从第 3 任务起替换 CLAP，ImageBind 在第 4 任务同时替换视觉与音频分支。VGGSound-CI 含接近 60,000 个 10 秒视频、100 类、10 个任务，三类替换分别发生在第 4、第 7 和第 9 任务。MSCOCO 先只保留单类别图像，再将 80 类分为 4 个任务、每任务 20 类；前两任务用 CLIP 图像编码器与 CLAP 文本编码器，后两任务改用 ImageBind。所有任务均编码完整查询与图库集合，评估范围覆盖全部任务。

两张主结果表取 3 次独立运行的平均值；原文将 ± 作为误差项报告，其统计定义尚待说明。FA 是最后任务的 CMC@1，AA 是平均准确率，AC 是平均兼容性，ACA 是其扩展；AC 取 0 到 1 之间的数值，FA、AA 与 ACA 以数十计，原表保留现有数值尺度。CMC@1 先对每个查询将图库按余弦距离排序，取最高排名项判定是否同类，再按参与评估的查询总数求比例；兼容性理论按类别对取期望。AC 与 ACA 从兼容矩阵的相应版本格提取，概括多版本格上的兼容性；查询级比例与类别对期望分别使用各自分母。逐类求值后平均与合并全部查询会给出有差异的统计量，两者均应明确报告。

所有方法使用相同划分、替换顺序和回放预算，并针对新场景做过适配；误差项定义与部分基线的大幅波动限定了结论范围。训练与检索的数据用途分别处理：回放记忆从训练集抽取，查询与图库集合用于检索。

发生编码器替换时，先由替换前的编码器与适配器为回放样本生成目标并停止梯度，再初始化新适配器，之后以当前编码器和适配器计算输出并更新适配器与分类头。推理时分类头被丢弃，检索按当前查询向量与相应历史图库向量的余弦距离排序；兼容矩阵逐格记录不同查询版本与图库版本的组合，各版本分数分别保留。跨模态检索实验以 CMC@1 为指标，人工听测、听众意见、主观平均分与感知质量比较位于本文评测范围之外。

下面列出原文对三类数据集主结果的连续结论句，表格摘录带数值或最高项的汇总；逐项均值比较仍应回到主结果表。

| 数据集 | 原文结论句 |
| --- | --- |
| AVE-CI | On AVE-CI, DCAE improves mean final accuracy over NC Terminus by 9.09 percentage points for audio-to-image retrieval and 11.21 points for image-to-audio retrieval. |
| VGGSound-CI | On VGGSound-CI, DCAE achieves AC values of 1.00 and 0.93, compared with the highest baseline values of 0.79 and 0.82, respectively. |
| MSCOCO-CI | On MSCOCO-CI, DCAE achieves the highest FA, AC and ACA for both Image-to-Text and Text-to-Image. However, OrthAlign achieves the highest AA in both directions, but without retaining any compatibility, showing decreasing accuracy as tasks progress. |

这组结论句给出汇总，逐项比较用于判读。AVE-CI 的领先来自主结果均值；VGGSound-CI 的 AC 差距与基线可见数值相符；MSCOCO-CI 的 AA 由 OrthAlign 最高。因此主结果领先覆盖 FA、AC、ACA 等指标，且具体项目依数据集而异；跨查询对的兼容性由专门分析给出。

#### 主结果与退出项

在 AVE-CI 中，音频到图像 FA 为 DCAE 77.47 ± 0.62、NC Terminus 68.38 ± 4.30；图像到音频为 DCAE 84.29 ± 1.34、NC Terminus 73.08 ± 5.04。对应的 9.09 与 11.21 个百分点差值在原文中直接说明。DCAE 的 AA、AC 和 ACA 均值也高于该主表中其他被评估方法，例如音频到图像 ACA 为 30.95 ± 4.61，NPT 为 23.14 ± 7.25。与此同时，DCAE 的 ACA 误差范围仍不小，XBT、AV-CIL 等在部分兼容性指标上接近零或波动很大，因此判读需同时查看 FA 与兼容性指标。

在 VGGSound-CI 中，DCAE 音频到图像 FA 67.35 ± 0.69、图像到音频 FA 64.25 ± 0.98；NC Terminus 分别为 64.36±7.28 和 61.33 ± 4.92。DCAE 的 AC 为 1.00±0.00 与 0.93 ± 0.08，原文所称最高基线 AC 为 0.79 和 0.82。兼容性改善比单看最后任务命中率更明显；NC Terminus 的音频到图像 FA 误差接近 7.28，基线间差异的稳定性需结合误差解读。

在 MSCOCO-CI 中，DCAE 图像到文本 FA 50.88 ± 0.22、文本到图像 FA 52.24 ± 1.05，2 个方向的 FA、AC 和 ACA 均值均为该主表最高：AC 分别为 1.00±0.00 与 0.94 ± 0.10，ACA 为 27.24±1.64 与 25.21 ± 1.98。AA 的排序另有例外：OrthAlign 在 2 个方向分别为 35.52±0.00 与 34.31 ± 0.00，高于 DCAE 的 27.59±1.15 与 27.87 ± 0.99；OrthAlign 的 AC 为 0.00 ± 0.00。该差异说明当前平均准确率与跨版本兼容性分别考察不同目标，判读系统表现时需并列报告。

#### 兼容矩阵中的旧新编码器配对

汇总指标之外，下面两张热图按相同顺序列出四档查询与图库编码器。看格子时先确认行是当前查询编码器、列是产生历史图库向量的编码器，再观察升级后的行对更早列的命中。

![原论文 Figure 8：Result of DCAE (ours) on AVE-CI](/audio-research-portal/images/papers/2612.46634/figure-7-ce501d59d5aaf07d.png)

*论文图 7：DCAE 在 AVE-CI 的兼容矩阵：行是查询编码器，列是历史图库编码器，格内为 CMC@1 数值（原论文 Figure 8）。*

DCAE 的音频到图像子图中，行 ImageBind、列 CLIP & CLAP 的数值为 31.66，行 SigLIP & M2D-CLAP、列 SigLIP & CLAP 为 37.80；图像到音频子图对应位置分别为 33.58 与 46.23。最后一列与最后一行的交点即 ImageBind 对 ImageBind，2 个方向分别为 76.95 与 85.83。右上三角的 0.00 对应协议中后续图库版本的预留空位；已有图库的检索结果位于已生成列。

下面给出同实验设置、同编码器排列的 NC Terminus 兼容矩阵（原文 Figure 12 标为 Result of Yang et al. [34]；原文参考文献 [34] 即 NC Terminus），比较时逐格对齐查询行与历史图库列。

![原论文 Figure 12：Result of Yang et al. \[34\] on AVE-CI](/audio-research-portal/images/papers/2612.46634/figure-11-1d775b0ee6694b53.png)

*论文图 11：NC Terminus 在 AVE-CI 的兼容矩阵，与 DCAE 采用相同的查询与历史图库编码器排列（原论文 Figure 12）。*

NC Terminus 的音频到图像子图中，行 ImageBind、列 CLIP & CLAP 为 16.88，行 SigLIP & M2D-CLAP、列 SigLIP & CLAP 为 30.60；其最后一格为 69.31。图像到音频子图对应前两项为 13.63 与 49.33，最后一格为 77.19。与 DCAE 逐格相比，多数已生成的旧图库配对更低，同时有一处例外：图像到音频中，SigLIP & M2D-CLAP 查询对 SigLIP & CLAP 图库时，NC Terminus 的 49.33 高于 DCAE 的 46.23。DCAE 的兼容矩阵优势覆盖多数已生成单元，例外单元由这里列出的数字记录。

这些热图展示跨版本单元的相对位置；误差信息由三次运行的主表均值提供。各训练项的单独作用由专门消融分析，热图承担版本配对展示。

### 回放预算、批量大小与参照上界如何改变判断

#### 回放预算的收益与存储代价

回放使用少量训练样本，历史图库继续作为检索索引。下表比较无回放、固定 100 或 500 个样本，以及按任务数据 10% 设置预算时，XBT 与 DCAE 在 AVE-CI 上的 FA 和 AC。各项在同一预算行内比较；跨行组合数字会改变比较条件。

| Replay buffer | Audio-to-Image FA ↑ | AC ↑ | Image-to-Audio FA ↑ | AC ↑ |
| --- | --- | --- | --- | --- |
| XBT |  |  |  |  |
| None | 18.82 | 0.33 | 17.21 | 0.50 |
| 100 examples | 18.36 | 0.33 | 16.58 | 0.33 |
| 500 examples | 17.68 | 0.50 | 19.39 | 0.50 |
| 10% of data† | 17.37 | 1.00 | 15.09 | 0.83 |
| DCAE (ours) |  |  |  |  |
| None | 38.11 | 0.66 | 43.70 | 0.50 |
| 100 examples | 73.36 | 0.83 | 76.82 | 1.00 |
| 500 examples | 76.03 | 1.00 | 84.52 | 1.00 |
| 10% of data† | 76.95 | 0.83 | 85.83 | 0.83 |

DCAE 无回放时 FA 为 38.11 与 43.70，AC 为 0.66 与 0.50；保留 100 个样本后升至 73.36 与 76.82，说明蒸馏目标和回放样本对跨版本兼容性很关键。预算从 100 增到 500 时，FA 进一步升至 76.03 与 84.52，AC 达到 1.00 与 1.00。

原文正文称 10% 回放已达到 AC 等于 1.00 并随预算保持，而所给表中 DCAE 的 10% 行两方向均为 0.83；正文与表在这一点存在差异，原文未说明来源。另，10% 行的 76.95 与 85.83 和主表的 77.47±0.62 与 84.29±1.34 存在数值差异；原文用同一 † 标签指代设置，差异来源同样尚待说明。

#### 批量大小与指标的关系

监督对比蒸馏依赖批内同类正样本，因此批量大小会改变正对数量和分母组成。下表给出 4、16、32、64 4 种批量大小的 FA 与 AC，其中 64 是其余实验所用设置。

| Batch size | Audio-to-Image FA ↑ | AC ↑ | Image-to-Audio FA ↑ | AC ↑ |
| --- | --- | --- | --- | --- |
| 4 | 75.09 | 0.83 | 84.09 | 1.00 |
| 16 | 76.58 | 1.00 | 83.85 | 0.66 |
| 32 | 75.18 | 1.00 | 87.77 | 0.83 |
| 64† | 76.95 | 0.83 | 85.83 | 0.83 |

表中 FA 与 AC 随批量大小起伏。音频到图像的 16 与 32 批量均报告 AC 为 1.00，FA 在 32 时只有 75.18；图像到音频在 32 时的 FA 为 87.77，高于 4、16 与 64，AC 仍为 0.83，而 4 的 AC 为 1.00。单格结果用于判读的维度有限；同一行同时包含准确率和兼容性，二者可能朝反方向变化，表内照录报告数值。

#### 增量训练之外的参照

DCAE 的固定原型容量、关系匹配与蒸馏各有作用，原文的部分组件表在特定条件下比较。附录的类别集中度统计显示，完整目标下 7 个首任务类的集中度从任务 1 到任务 2 均提高，而只保留交叉熵与 ETF 时均降低；原文同时提醒，集中度提高与原型对齐提高、兼容性条件满足分别度量。该分析将关系匹配与蒸馏合并处理，二者的分别作用需参考单独消融。

下面是增量训练之外的参照，可用来观察零样本与训练后命中率；它与类增量、编码器替换和图库兼容性的评测协议分开，宜作为协议外参照。

| Method Retrieval | Zero-shot CMC@1 | Train CMC@1 |
| --- | --- | --- |
| Audio-to-Image | 5.05 | 34.37 |
| CLIP & CLAP |  |  |
| Image-to-Audio | 7.66 | 66.42 |
| Audio-to-Image | 0.94 | 72.17 |
| SigLIP & M2D-CLAP |  |  |
| Image-to-Audio | 2.89 | 78.22 |
| Audio-to-Image | 67.15 | 76.52 |
| ImageBind |  |  |
| Image-to-Audio | 80.72 | 80.17 |

CLIP & CLAP 在 AVE 的零样本 CMC@1 为 5.05 与 7.66，训练后为 34.37 与 66.42；SigLIP & M2D-CLAP 从 0.94 与 2.89 升到 72.17 与 78.22；ImageBind 的零样本值已为 67.15 与 80.72，训练后为 76.52 与 80.17，图像到音频反而略降，因此各分支的训练后变化方向有差异。DCAE 主结果 AVE-CI 的均值 77.47 与 84.29 又高过该参照中 ImageBind 的训练值，原文未解释这一交叉；该表承担增量训练之外的参照角色，严格上界需按同一协议构造。

### 容量、冻结骨干与回放共同限制可部署范围

#### 几何容量与冻结表示的边界

固定原型要求 \(K\le d+1\)，所以类别扩展到成千上万时，共享维度需要同步增大，单纯形才能保有等角性质；扩大 \(K\) 的同时应相应提高 \(d\)。冻结骨干也有代价：适配器只能重排预训练特征中已有的信息，骨干更新带来的信息补充位于该设计之外。关系匹配希望保留骨干结构，ETF 希望靠近类原型，两者对表示可塑性的要求存在权衡；骨干越弱，这种矛盾越明显。

回放消除了历史图库重编码需求，同时要求保存有界训练样本。无回放时 DCAE 的 AVE-CI FA 明显下降，说明回放在当前结果中影响很大。存储限制或隐私要求都会构成部署约束；图库本身作为检索索引保留，训练样本留存仍是回放方案的前提。

#### 复现、开源与实时性证据

开源状态需要分开判断。论文列出的项目地址在现有材料中归为第三方链接；这证明论文提到该链接，作者代码的开放状态仍需依据作者资源确认。权重下载、可直接运行脚本和完整预处理流程属于尚待披露的信息。公开数据集的获取与再分发状态原文未展开。

温度具体值、最终蒸馏权重、逐骨干原生特征维度等属于复现缺口，应依据原文披露补齐；常见取值仅作为外部假设。评测围绕约 10 秒片段和类别级 CMC@1；实例级 R@10 见于附录，人工听感或现场音频质量位于本文评测范围之外。

实时部署同样需要实测。原文未提供采样率、分块长度、前瞻窗口、缓存策略、实时因子（RTF）、首包时延或显存实测；推理只走当前查询并保留旧图库，编码器前端与特征预处理的成本仍需测量。基线也经过面向新协议的适配，误差项定义尚待说明；现有证据支持方法可行性与类级检索兼容性的判断。复杂现场音频、持续流式查询或大规模图库上的生产表现需要额外验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧率、码率、前瞻窗口、延迟或 RTF。AVE-CI 约 11.5 小时、每段约 10 秒；VGGSound-CI 每段 10 秒。音频由冻结编码器先提取并保存特征，再进入适配器。
- **训练与评测数据**：AVE-CI：4,134 个约 10 秒视频，约 11.5 小时，28 类、4 个任务各 7 类；VGGSound-CI：接近 60,000 个 10 秒视频，100 类、10 个任务，每类 50 个验证与 50 个测试样本；两者另从训练划分抽 10% 作验证。MSCOCO 2014 保留单类别图像，80 类分为 4 个任务、每任务 20 类，并用第一条字幕。
- **算力与训练耗时**：训练在单张 NVIDIA RTX A6000（48 GB 显存）上进行，骨干特征预计算后保存到磁盘；完整流程 AVE-CI 约 1.25 小时、VGGSound-CI 约 3 小时。每个任务最多训练 250 轮，验证损失连续超过 25 轮无改善即早停。
- **核心超参数与配置**：Adam 优化器，学习率 0.0001，批量大小 64，共享维度 d=1024；原型容量 K 分别为 28、100、80，并满足 K≤d+1。适配器为两层无偏置、GELU 激活的多层感知器加残差连接与 L2 归一化；更换编码器时新建适配器。主实验采用 ETF 权重 100、关系匹配权重 1.0；温度 τ 的具体值和监督对比蒸馏权重的最终取值原文未明确披露。
- **推理速度与部署开销**：推理只使用冻结骨干和适配器，分类头丢弃；当前查询与历史图库按余弦距离排序，不重编码旧图库。原文未披露 RTF、时延、吞吐、适配器参数量或显存占用，也没有实时流式播放、分块缓存或前瞻窗口评测。
- **开源产物与协议状态**：论文列出项目地址 <https://github.com/andrei-radu/dcae>；该链接目前可访问，但现有证据不能确认它是作者维护的资源，也不能确认代码、权重、可直接运行脚本或预处理流程已公开。公开数据的再分发状态原文未说明。
- **附录与补充材料要点**：附录给出符号表、三项设定比较、逐类兼容性证明、类别集中度分析、数据集与训练实现，以及部分损失权重（如 ETF、关系匹配权重）、回放预算、批量大小、原型顶点数和实例级 R@10 分析（监督对比蒸馏权重最终取值仍未给出）。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.46634v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将跨模态检索、类增量与编码器替换三轴统一到固定 simplex-ETF 原型和残差适配器框架，并给出类条件距离层面的可分析充分条件。

- 核心优势：在 AVE-CI 与 VGGSound-CI 两方向 FA、AA、AC、ACA 领先所列方法，在 MSCOCO-CI 的 FA、AC、ACA 领先但 AA 非最高，覆盖三个公开协议。

- 核心优势：报告组件叠加、损失权重、回放预算、原型顶点数、批次大小及实例级指标，能核对兼容性收益与准确率代价。

- 主要短板：MSCOCO-CI 两方向 AA 为 27.59 与 27.87，低于 OrthAlign 的 35.52 与 34.31，且完整模型依赖回放样本，不能宣称全指标最优。

- 主要短板：命题 4.1 仅是类条件期望余弦距离下的充分条件，未逐类验证查询对齐与图库对齐假设，AC 和 ACA 也不能反向证明该命题。

- 主要短板：同一完整 DCAE 在表 1 与叠加/附录表中的 FA、AA、ACA 数值不同，原文未解释运行次数、回放设置或汇总口径差异。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
