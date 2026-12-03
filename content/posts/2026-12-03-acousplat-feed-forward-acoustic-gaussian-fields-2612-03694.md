---
title: "AcouSplat: Feed-Forward Acoustic Gaussian Fields for Novel-View Binaural Synthesis"
date: 2026-12-03
draft: false
tags: [空间音频生成, 信号处理, 多模态学习, 音视频]
categories: [论文速递]
description: "AcouSplat 从深度构建表面对齐的高斯场并以四类查询形成场景码，再经幅度域传递函数合成目标双耳信号，在三套基准上改善幅度与左右声级误差，但感知与包络增益有限且真实场景中几何对齐收益很小。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.03694"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "前馈声学高斯场如何支持新视角双耳合成"
paper_digest_original_title: "AcouSplat: Feed-Forward Acoustic Gaussian Fields for Novel-View Binaural Synthesis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.03694v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.03694v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.03694v1.pdf"
paper_digest_primary_task: "空间音频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.spatial-audio-generation","label":"空间音频生成"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "AcouSplat 从深度构建表面对齐的高斯场并以四类查询形成场景码，再经幅度域传递函数合成目标双耳信号，在三套基准上改善幅度与左右声级误差，但感知与包络增益有限且真实场景中几何对齐收益很小。"
paper_digest_reader_sections: [{"heading":"新视角双耳合成要在稀疏观测下补足空间线索","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AcouSplat 如何一次建场并跨听者位置复用","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"平面高斯建场与四类空间查询如何形成场景码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"幅度域解码器与训练目标如何把观测变为目标双耳信号","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三套基准上的幅度与声级误差对比在何种口径下成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"几何条件与解码器部件的受控对比揭示何种分工","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Koç University"],"name":"Hakan Çapuk"},{"affiliations":["EPFL"],"name":"Andrew Bond"},{"affiliations":["UCLA"],"name":"Oğuz Kağan Hitit"},{"affiliations":["Koç University"],"name":"Gizem Çeliker"},{"affiliations":["Hacettepe University"],"name":"Erkut Erdem"},{"affiliations":["Koç University"],"name":"Aykut Erdem"}]
paper_digest_abstract_sha256: "ad60f56ca18bf8275bb98e1210b4468dde09fa23571cec562dd1ad40a251410c"
paper_digest_sidecars: {"citation.bib":{"sha256":"dcae1c2977516cad08467dd937130442017cecb28c121242f4754ee68a258023","url":"/audio-research-portal/client/papers/2026-12-03/2612-03694/citation.bib"},"citation.json":{"sha256":"d6e118fa4c2b89d0fbe8189be27e08421d00e320c66b0216eb937ed9b107da58","url":"/audio-research-portal/client/papers/2026-12-03/2612-03694/citation.json"},"citation.ris":{"sha256":"b4aea4043988d0c09ead2a8054efd8a0bcc89546c3e83d619c63123a5127caba","url":"/audio-research-portal/client/papers/2026-12-03/2612-03694/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3b5f07bb2dc432b60b06fc66f594582022c89f46ad264a30d6570fe3855a95c1","url":"/audio-research-portal/client/papers/2026-12-03/2612-03694/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "416af1ec42e85a98ba65120113f81509806ac862a29d0e354f080dcf97d608f8"
paper_digest_api_reader_plan_sha256: "5ae469adca4afb93e625e1a75147e4e5fdabd1bb120041bd6a0c25650406b480"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9635cdb18e5a1f00c2ff78e774b61112e8716ede1dda6e948172ec79783073e1"
paper_digest_api_reader_source_table_count: 8
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "94cba1609a77dd90742f55c042d188b97b7223683058cfcd320d127d75e4b56d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "62e942ac99584aef6130b8d02332dbac43f88600a9e36ff3ef84a140a909acb7"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8a1a5ad2a47d42edce97095ad7eaf5bc3cdda2de053ca88ea7671b63ab8591a8"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 前馈声学高斯场如何支持新视角双耳合成

> 英文题目：*[AcouSplat: Feed-Forward Acoustic Gaussian Fields for Novel-View Binaural Synthesis](https://arxiv.org/abs/2612.03694v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.2/10 | 实验充分 7.2/10 | 清晰度 6.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Hakan Çapuk：Koç University
- Andrew Bond：EPFL
- Oğuz Kağan Hitit：UCLA
- Gizem Çeliker：Koç University
- Erkut Erdem：Hacettepe University
- Aykut Erdem：Koç University

## 📌 核心摘要

**问题与瓶颈：** 新视角声学合成以观测录音与场景视觉为输入，预测未见听者位姿处的双耳信号，位姿以源位置与接收位置及右、上、前轴在统一米制场景坐标中表示，观测可以是参考位双耳录音、源邻近单声道录音或干声单声道信号。听者移动时到达双耳的电平、混响与左右平衡随声源与表面相对关系变化，要求表示既保留内容又编码空间关系并跨位姿复用。现有高斯类方法对每个场景单独优化高斯参数，无法前馈复用，而不同方法在架构、训练与合成上的差异使几何贡献难以评估。仅用相对位姿或手工深度统计时，模型无法检验遮挡计算是否真正对应声学场景，也难以刻画直达衰减与近端表面对双耳差的影响。

**核心思路与方法架构：** 与最近的逐场景优化高斯基线相比，AcouSplat 改为几何固定而声学属性前馈预测，保留表面片的平面高斯形状，只训练预测声学隐向量与不透明度的网络，所得声场与目标听者无关而可跨查询复用。以深度图分块反投影拟合平面基元并由多层感知机输出 16 维隐向量与 8 通道不透明度为例，几何一经构建即冻结，仅预测网络与解码器更新，整段离线处理而不作流式因果约束。查询对同一场景码汇聚四类描述，直达路径按射线与平面交点计算足迹并合成对数透射，源与听者周围作双半径面积加权池化，听者周围六个半轴作方向池化，RWAVS 另以墙基元固定不透明度构成 32 方向与 6 半径的可见性图。场景码条件解码器先作频域均衡，再以多抽头非负卷积传递函数在约 400 ms 内扩散能量并以 FiLM 调制的残差增益作有界校正，只预测幅度谱而由 Griffin-Lim 或源相位重建波形，直接回应遮挡与方向布局对幅度与双耳电平的主导作用。

**关键实验与核心代价：** 在 SoundSpaces-NVAS 的 8,376 个样本上，幅度谱距离 MAG 从 ViGAS 的 0.1585 变为 0.1549 而低于对照，左右能量比误差 LRE 从 0.792 变为 0.739 而低于对照，但包络误差 ENV 为 0.0899 而高于 ViGAS 的 0.0802，感知指标 DPAM 为 0.1230 而高于 ViGAS 的 0.1009。在 Replay-NVAS 的 315 个目标上，源邻近输入下高斯场 MAG 为 0.1346 而低于接收器标识的 0.1369 与先前基线最优的 0.1552，LRE 为 0.498 而低于位姿条件的 0.521，ENV 与 DPAM 则以接收器标识更低。在 RWAVS 按环境类型平均后，高斯场加可见性查询 MAG 为 0.3340 而低于先前基线 VGG-NVAS 的 0.3782，LRE 为 0.855 而高于位姿条件的 0.849，ENV 为 0.1409 而高于 ViGAS 的 0.1408。消融显示去掉时频增益后 MAG 从 0.1573 变为 0.1782，固定属性后 LRE 从 0.776 变为 0.839；代价为 K=40 抽头约 400 ms 扩散与每场景 1,593–2,344 个基元，训练为 60k、20k 与每场景 4k 步，RWAVS 仍按场景单独训练。未做人工主观 MOS 听测，仅以单声道下混的 CDPAM 实现报告 DPAM，且该指标不直接评价双耳空间线索，主客观存在背离。

**适用边界与深读导览：** 结论在合成环境中较为一致，场景对齐高斯场在四项指标上均低于位姿、深度与错配场景条件，而在真实录音中收益集中于双耳电平或仅 1% 以内的幅度差异，RWAVS 对齐与错配场 MAG 为 0.3340 与 0.3338 而基本相当。当前公式不显式建模耳间时间差，幅度改善未一致转化为感知收益，且 RWAVS 按场景单独训练，跨场景泛化未经验证。项目页可对照可视化与合成示例，深究基元与查询公式可查方法架构，深究受控比较与消融可查实验结果，深究优化与重建可查细节详述。

## 🔗 开源与复现资源

- 论文所列链接：<https://cyberiada.github.io/AcouSplat/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 新视角双耳合成要在稀疏观测下补足空间线索

新视角声学合成要求在未到过的听者位置与朝向下生成双耳音频。听者移动时，直达声电平、混响尾巴与左右耳差异都会变化，模型既要保留语音内容，又要刻画声源、墙面与听者相对几何。输入因此包括一段观测音频与视觉观测，输出为目标配置下的左耳与右耳波形，配置记为源位置、接收位置与右、上、前三轴构成的元组。

已有路线各有短板。早期视觉条件方法依赖图像与相对位姿特征，神经场方法多为每场景单独优化，难以跨听者位置复用。高斯类方法中，音频引导与纯音频方案同样逐场景优化高斯参数，显式几何的作用未被隔离。由于架构、训练与合成机制同时变化，直接比较不同方法无法判断增益究竟来自几何还是解码器。

AcouSplat 把问题拆成可复用表达与条件合成两部分。几何来自深度，声学属性由网络一次前馈预测，不再逐场景优化高斯参数。同一声场可被不同源与听者配置反复查询，再经幅度域解码器把观测音频变换为目标双耳幅度。相位则沿用观测相位或源相位重建，不显式建模到达时间差。

为分离几何贡献，作者在同一解码器、同一目标与同一波形重建下比较姿态描述子、手工深度特征与高斯场条件，并用错配场景的场做对照。错配对照保留源与听者配置与查询运算，只把几何换成另一场景，从而检验性能是否依赖场与声学场景的对应关系。这一设计是理解后文全部消融的前提。

### AcouSplat 如何一次建场并跨听者位置复用

全流程分 3 段。第一段由深度划分面片并反投影拟合平面基元，共享网络一次预测全部基元的声学隐向量与多通道不透明度，几何此后固定。第二段针对给定源与听者配置做直达路径透射、源端与听者端邻域池化、听者朝向的方向池化，以及仅在 RWAVS 使用的源可见性查询，输出与姿态描述子拼接成场景码。第三段以场景码控制幅度域传递函数与有界增益，把观测幅度变为目标双耳幅度。

下图给出 3 段之间的数据走向，左侧建场一次完成，中间按配置查询，右侧解码逐帧作用于频谱，有助于对照后文张量形状与条件注入位置。

[![原论文 Figure 2：Overview of AcouSplat. (a) Planar Gaussians are built from depth, and a shared MLP predicts…](https://arxiv.org/html/2612.03694v1/arch_v7_eq_cropped.png)](https://arxiv.org/html/2612.03694v1/arch_v7_eq_cropped.png)

*论文图 1：AcouSplat 三段结构：建场、按源与听者配置查询、幅度域解码合成双耳信号（原论文 Figure 2）。*

上图左侧显示几何来自深度而属性经学习得到，中间 4 个查询分支汇入场景码，右侧均衡、卷积传递函数与条件卷积依次作用。训练仅更新属性预测、查询编码与解码器，基元位置、朝向与尺度保持固定，因此同一声场可在不同听者位姿下复用。

不同数据集的实例化差异较大，下表先明确输入与几何来源，避免把跨数据集数字直接对比。SoundSpaces-NVAS 用单张 RGB-D 与参考双耳录音，Replay-NVAS 用单片段多视图重建与近源单声道录音，RWAVS 用 48 个训练帧重建与干声源信号。训练方式前两者跨场景共享，后者按场景单独训练，相位重建也分为快速 Griffin-Lim 与源相位逆变换两类。

|  | SoundSpaces-NVAS | Replay-NVAS | RWAVS |
| --- | --- | --- | --- |
| Observed audio | Binaural reference recording | Mono source-proximal recording | Dry mono source signal |
| Geometry | One RGB-D view | VGGT reconstruction from all views of one clip | VGGT reconstruction from 48 training frames |
| Appearance | CNN patch features | Mean primitive colour | Mean primitive colour |
| Source position | Bounding-box estimate | Triangulated from reference views | Provided |
| Configurations | Reference and target | Target | Target |
| Network training | Across scenes | Across scenes | Per scene |
| Phase reconstruction | Fast Griffin-Lim | Fast Griffin-Lim | Source phase |

上表说明几何均来自深度而非逐场景优化位置，声学属性才由网络前馈预测。源位置在 RWAVS 直接给定，在另两套数据中分别由边框估计与多视图三角化得到。属性预测的输入包括基元中心、法向、切向尺度、厚度、有效深度比例与外观特征，输出为声学隐向量与 8 通道不透明度，其数学形式如下。

\[(\mathbf{a}_{k},\boldsymbol{\alpha}_{k})=\mathrm{MLP}\big(\boldsymbol{\mu}_{k},\mathbf{n}_{k},\sigma_{k,1},\sigma_{k,2},\sigma_{k,\perp},\nu_{k},\boldsymbol{\phi}_{k}\big),\]

该式把几何与外观映射为可学习的声学描述子，不透明度经 S 型函数限制在 0 与 1 之间，初始偏置使衰减较小。通道不与固定频带绑定，而是由合成目标驱动。几何固定而预测器可训练，是本文与逐场景优化高斯参数方法的实质增量。

### 平面高斯建场与四类空间查询如何形成场景码

#### 表面基元的几何固定与属性预测

基元构建先按面片取点求均值得到中心，再由协方差特征向量得到两个切向与法向，特征值开方得到切向尺度与厚度。SoundSpaces-NVAS 按 8×8 像素面片划分 256×256 深度图，最多 1,024 个候选，至少 16 个有效像素才保留，说话人框向外扩 4 个像素后剔除。Replay-NVAS 与 RWAVS 用前馈多视图重建，经置信度过滤与体素融合分别得到中位数 1,978 个与 6,645 个基元。厚度仅作输入特征，真正参与渲染的是平面圆盘。

属性预测在 Replay-NVAS 与 RWAVS 用三层宽度 64 的网络输出 16 维隐向量与 8 通道不透明度对数几率，SoundSpaces-NVAS 则先用轻量卷积提取 32×32 外观网格再与几何拼接。几何一旦建成不再更新，只有预测网络参与训练。查询代价在固定方向与半径下随基元数线性增长。

#### 直达透射与端点池化的物理直觉

直达查询刻画源与听者之间被表面遮挡的程度。线段与基元平面求交得到脚点，再按切向高斯计算覆盖系数，直径展宽因子取 1.25，近乎平行或交点超出线段则置零。多基元按可学习不透明度做合成，取对数透射作为 8 维特征。

\[\log T_{i}(\mathbf{s},\mathbf{p})=\sum_{k}\log\big(1-\alpha_{k,i}\,\gamma_{k}(\mathbf{s},\mathbf{p})\big),\]

该式为沿直达路径的累积衰减，单项小于 1，取对数后为负值，遮挡越多绝对值越大。为数值稳定，乘积项上限钳制在 0.999。若全部不透明度趋近零，则透射趋近 1，对数趋近零，解码器退化为仅依赖姿态。若遮挡严重，则透射趋近零，对数趋近很大的负数，提示解码器压低直达能量并增强混响成分。

端点池化在源与听者周围各取 1 m 与 2 m 半径，按面积加权平均隐向量并附加表面总量项。即使直达路径通畅，附近墙面仍会影响早期反射与混响，因此需要这两组共 4 个 17 维描述子。下图以 Replay-NVAS 为例显示参与池化与直达路径的基元分布。

[![原论文 Figure E.2：Figure E.2: Field construction and querying on Replay-NVAS in two test scenes.](https://arxiv.org/html/2612.03694v1/supp_field_replaynvas_cropped.png)](https://arxiv.org/html/2612.03694v1/supp_field_replaynvas_cropped.png)

*论文图 4：Replay-NVAS 两场景的高斯场与单配置查询示例，突出源附近与听者附近基元（原论文 Figure E.2）。*

上图左侧为单片段 4 个视角，中间为过滤融合后的高斯场，右侧在稠密重建上高亮被查询的基元。黄色集中在三角化说话人周围，浅蓝色集中在目标听者周围，深蓝色沿虚线直达路径分布，与公式直觉一致。天花板为显示清晰已被省略。

#### 方向池化与源可见性查询

方向池化解释左右耳差异。它按听者坐标系 6 个半轴分别加权，权重偏好面积大、朝向听者且距离近的表面，形式如下。

\[w_{k}^{\mathbf{o}}=\max\big(0,\mathbf{d}_{k}^{\top}\mathbf{o}\big)^{2}\,\frac{A_{k}\,|\mathbf{n}_{k}^{\top}\mathbf{d}_{k}|}{\|\boldsymbol{\mu}_{k}-\mathbf{p}\|^{2}+\delta^{2}}.\]

该式中方向截断保证只计入朝向半轴的表面，法向点积强调正对听者的面片，分母中的距离平方使远处贡献衰减。若声源偏向一侧，同侧方向池化将获得更大能量，从而驱动左右声级比变化。若各方向表面分布对称，则 6 路输出相近，解码器主要依赖直达与端点特征。

源可见性查询只在 RWAVS 使用。它按法向接近水平、高度 1 m 至 2.2 m、距源水平距离大于 0.5 m 选出墙基元，固定不透明度取 0.5。在听者水平面布置 32 个方向乘 6 个半径的极坐标探针，计算听者到探针与探针到源的两段透射并除以距离平方，取对数后与直达值一起经网络编码为 64 维向量。该分支不用学习属性，只用固定几何探测遮挡格局。

### 幅度域解码器与训练目标如何把观测变为目标双耳信号

#### 从 1 秒观测到目标幅度的张量路径

以 16 kHz、1 s 输入为例，波形约 16,000 个采样，经 512 点 FFT、400 采样 Hamming 窗、160 采样步长得到 257 个频点与约 100 帧的双耳幅度。单声道输入复制到双耳。先做逐频点均衡，再经 40 抽头非负卷积传递函数跨帧扩散能量，跨度约 400 ms，RWAVS 因 22.05 kHz 与 128 采样步长对应约 232 ms。抽头由场景码在 129 个粗频点预测再线性插值到 257 点，经软正函数保证非负，初始接近恒等滤波。

\[X_{e}(f,t)=\sum_{\tau=0}^{K-1}h_{e,\tau}(f;\mathbf{c})\,\bar{S}_{e}(f,t-\tau),\quad h_{e,\tau}\geq 0.\]

该式是幅度域混响近似，当前帧输出为过去 40 帧观测幅度的加权和。若只有零抽头为 1，其余趋近零，则退化为均衡后的直接拷贝。若多抽头显著大于零，则能量向后拖尾，模拟混响。由于只用幅度相加，它不能表示相位相消，瞬态容易被平滑，这是后文定性例子中瞬态丢失的来源。

随后残差网络在半频分辨率上预测每耳对数增益，经上采样与有界非线性调制幅度。

\[|\hat{Y}_{e}(f,t)|=e^{\,g_{\max}\tanh Z_{e}(f,t)}\,X_{e}(f,t).\]

该式中最大增益取 2.5，对应约正负 21.7 dB 的有界调节。若预测为零，则输出保持传递函数结果。若预测趋向正负极限，则按指数放大或压缩细节。网络以场景码经特征调制控制，输入还包括对数幅度、耳间对数幅度比与频率坐标。初始化使整体接近均衡拷贝，避免训练初期大幅偏离。

#### 损失、相位重建与训练边界

训练目标在预测幅度上计算双耳平均绝对误差，再加左右声级比误差与辅助损失。左右声级比取两耳能量比的对数，单位为 dB，仅 SoundSpaces-NVAS 另加目标混响能量包络辅助损失，权重取 0.005，左右声级权重取 0.02。优化器为 AdamW，权重衰减取 10-4，梯度裁剪范数为 1.0。SoundSpaces-NVAS 训练 60 k 步，分析用变体为 30 k 步，Replay-NVAS 为 20 k 步，RWAVS 每场景为 4 k 步。

波形重建与训练解耦。SoundSpaces-NVAS 与 Replay-NVAS 用 50 次快速 Griffin-Lim，分别以参考双耳相位与近源相位复制到双耳初始化。RWAVS 把预测幅度与源相位结合后逆变换，不做迭代。所有同数据集对照共用同一种重建，因此幅度与声级差异可归因于条件与解码器。到达时间差未显式建模。参考融合分支另行训练，不使用高斯场，直接加权多路参考幅度。

### 三套基准上的幅度与声级误差对比在何种口径下成立

#### 评测口径与公平性核查

4 个指标均为越低越好。幅度谱距离为双耳平均绝对幅度误差之和，左右声级比误差为预测与真值耳间能量比之差的绝对值，单位为 dB，能量包络误差为 Hilbert 包络均方根误差之和，感知指标用 CDPAM 在单声道下混后计算，不直接评价双耳空间线索。SoundSpaces-NVAS 平均 8,376 个样本，Replay-NVAS 平均 315 个目标且因官方选取缺少 SC-1093 而只覆盖 6 个测试场景，RWAVS 先按片段平均再按场景与 4 类环境等权平均。

公平性方面，同一数据集共用样本与指标实现。Replay-NVAS 中 AV-Cloud、VGG-NVAS、ViGAS 与改编的 AV-NeRF 在官方评测中使用以真值为参考的正负 200 采样 GCC-PHAT 对齐，而 AcouSplat 与融合模型不用该对齐。附录显示去掉对齐最多使幅度增加 2.0%，包络增加 1.3%，感知增加 0.6%，基线间排序不变，因此主表沿用官方对齐分数仍具可比性，但阅读时应记住该不对称。下图先看定性现象，再读定量主表。

[![原论文 Figure 3：Examples of binaural synthesis on two Replay-NVAS test targets.](https://arxiv.org/html/2612.03694v1/audio_qual_stix_cropped.png)](https://arxiv.org/html/2612.03694v1/audio_qual_stix_cropped.png)

*论文图 2：两组 Replay-NVAS 目标的左右耳幅度谱与双耳波形对比，反映频谱与声级差异（原论文 Figure 3）。*

上图 2 例中 AcouSplat 的频谱结构与左右电平更贴近真值，第一例中对照方法或平滑过度或电平偏低，第二例中对照方法或高估后段能量或衰减起始段。定性图只展示两个目标，不能代替统计结论，主表的数值对比才是依据。

#### SoundSpaces-NVAS 与 Replay-NVAS 主结果

下表为 SoundSpaces-NVAS 结果，数值越低越好。AcouSplat 幅度由 0.1585 降至 0.1549，左右声级由 0.792 dB 降至 0.739 dB，为参评学习方法中最低。但包络 0.0899 高于 ViGAS 的 0.0802，感知 0.1230 高于 ViGAS 的 0.1009，因此领先限于幅度重建与声级准确性。

| Method | MAG↓ | LRE↓ | ENV↓ | DPAM↓ |
| --- | --- | --- | --- | --- |
| Copy source | 0.2198 | 1.495 | 0.1079 | 0.1406 |
| DSP [8] | 0.3455 | 2.883 | 0.1618 | 0.2523 |
| TF Estimator + NN [8] | 0.2308 | 1.910 | 0.1027 | 0.2504 |
| ViGAS [8] | 0.1585 | 0.792 | 0.0802 | 0.1009 |
| Ours (Gaussian field) | 0.1549 | 0.739 | 0.0899 | 0.1230 |

上表同时列出直接复制与信号处理基线，幅度与声级均明显高于学习方法，说明任务并非简单拷贝可解。ViGAS 在包络与感知占优，提示幅度改善未一致转化为感知改善。

下表为 Replay-NVAS 按可用接收录音分组的结果。源附近输入组中，高斯场幅度 0.1346，低于 AV-Cloud 的 0.1552，左右声级 0.498 dB，低于 AV-NeRF 的 0.681 dB。若以已学习基线最优值为分母，幅度相对降低约 13.3%，声级相对降低约 26.9%。接收者标识变体包络 0.0414 与感知 0.1675 为该组最低，高斯场包络 0.0417 略高，感知 0.1750 略高。单接收融合幅度 0.1310 优于单参考 ViGAS 的 0.1461，但感知 0.1949 差于 ViGAS 的 0.1448。五接收融合四项均优于参考平均，幅度由 0.1248 降至 0.1103，相对降低约 11.6%。

| Method | MAG↓ | LRE↓ | ENV↓ | DPAM↓ |
| --- | --- | --- | --- | --- |
| Input: Source-proximal recording |  |  |  |  |
| Copy (per-receiver EQ) | 0.1713 | 0.533 | 0.0458 | 0.5775 |
| AV-NeRF [20] | 0.1592 | 0.681 | 0.0450 | 0.2348 |
| AV-Cloud [11] | 0.1552 | 0.715 | 0.0453 | 0.2670 |
| VGG-NVAS [29] | 0.1683 | 1.226 | 0.0480 | 0.2828 |
| Ours (receiver ID) | 0.1369 | 0.522 | 0.0414 | 0.1675 |
| Ours (Gaussian field) | 0.1346 | 0.498 | 0.0417 | 0.1750 |
| Input: Recordings of other receivers |  |  |  |  |
| – One receiver recording |  |  |  |  |
| ViGAS [8] | 0.1461 | 0.694 | 0.0414 | 0.1448 |
| Ours (reference fusion) | 0.1310 | 0.540 | 0.0399 | 0.1949 |
| – Five receiver recordings |  |  |  |  |
| Reference mean | 0.1248 | 0.610 | 0.0394 | 0.2486 |
| Ours (reference fusion) | 0.1103 | 0.505 | 0.0380 | 0.1651 |

上表需按组阅读，不能把五接收融合与单接收学习方法直接比较。复制经逐接收均衡后感知高达 0.5775，说明未经建模的直接缩放感知很差。接收者标识的优势可能包含固定接收特性的记忆，不等同于几何理解。

#### RWAVS 主结果

下表为 RWAVS 按场景单独训练后的结果，3 个信号处理参考中后两者可访问真值目标能量，属于事后参考而非可运行策略。AcouSplat 高斯场加可见性幅度为 0.3340，优于 VGG-NVAS 的 0.3782。左右声级 0.855 dB 优于 VGG-NVAS 的 0.882 dB，但差于同系列姿态变体的 0.849 dB。包络 0.1409 略高于 ViGAS 的 0.1408，相差 0.0001。感知 0.2587 略优于姿态变体的 0.2589。

| Method | MAG↓ | LRE↓ | ENV↓ | DPAM↓ |
| --- | --- | --- | --- | --- |
| Mono-Mono [20] | 1.5885 | 1.318 | 0.445 | 0.7573 |
| Mono-Energy† [20] | 0.6125 | 1.318 | 0.160 | 0.5380 |
| Stereo-Energy† [20] | 0.6076 | 0.000 | 0.159 | 0.5367 |
| ViGAS [8] | 0.3826 | 0.952 | 0.1408 | 0.2791 |
| AV-NeRF [20] | 0.3887 | 0.920 | 0.1445 | 0.4202 |
| AV-Cloud [11] | 0.3799 | 0.956 | 0.1447 | 0.2836 |
| VGG-NVAS [29] | 0.3782 | 0.882 | 0.1421 | 0.2754 |
| Ours (pose) | 0.3368 | 0.849 | 0.1413 | 0.2589 |
| Ours (Gaussian field + visibility query) | 0.3340 | 0.855 | 0.1409 | 0.2587 |

上表表明 RWAVS 领先主要在幅度，声级与包络并未同时最优。单声道复制幅度高达 1.5885，说明干声到双耳远场映射必须建模。由于每场景单独训练且源与场固定，网络可能把场查询当作额外空间编码，这是后文错配对照接近对齐性能的重要背景。

### 几何条件与解码器部件的受控对比揭示何种分工

#### 同一解码器下的场景条件对比

下三表均在同解码器、同目标与同波形重建下重训，只改变场景条件。SoundSpaces-NVAS 对齐场四项最低，幅度 0.1573，姿态为 0.1618，相对降低约 2.8%，声级由 0.873 dB 降至 0.776 dB，相对降低约 11.1%。手工深度特征居中，错配场景场回到 0.1619 与 0.873 dB，与姿态基本一致，说明合成环境中增益依赖场与场景的对应。

| Scene encoding | MAG↓ | LRE↓ | ENV↓ | DPAM↓ |
| --- | --- | --- | --- | --- |
| Pose descriptor | 0.1618 | 0.873 | 0.0920 | 0.1327 |
| Depth features | 0.1590 | 0.812 | 0.0910 | 0.1274 |
| Gaussian field | 0.1573 | 0.776 | 0.0904 | 0.1240 |
| Gaussian field, mismatched scene | 0.1619 | 0.873 | 0.0922 | 0.1330 |

上表支持几何在合成环境中的价值，但注意该分析用 30 k 步训练，绝对值与主表 60 k 步不可直接对比。深度特征虽用同一深度观测手工统计空闲与占据，但仍不及学习场，提示可学习不透明度与池化有额外作用。

Replay-NVAS 对齐场幅度 0.1346，姿态为 0.1358，声级由 0.521 dB 降至 0.498 dB，包络由 0.0418 微降至 0.0417。错配场幅度升至 0.1377，声级升至 0.540 dB，但感知 0.1702 反而优于对齐场的 0.1750 与姿态的 0.1722。因此增益集中在声级，感知并未同步改善。

| Scene encoding | MAG↓ | LRE↓ | ENV↓ | DPAM↓ |
| --- | --- | --- | --- | --- |
| Pose descriptor | 0.1358 | 0.521 | 0.0418 | 0.1722 |
| Gaussian field | 0.1346 | 0.498 | 0.0417 | 0.1750 |
| Gaussian field, mismatched scene | 0.1377 | 0.540 | 0.0418 | 0.1702 |

上表说明真实公寓中几何帮助较小，且缺少人工听测，神经代理感知的背离不能判为听感结论。接收者标识在主表中包络与感知更优，进一步说明固定接收特性本身就有预测力。

RWAVS 各变体幅度均在 1% 以内。对齐高斯场为 0.3358，姿态为 0.3368，加入可见性后为 0.3340。错配场为 0.3350，加入可见性的错配为 0.3338，反而略低于对齐的 0.3340。仅可见性对齐为 0.3345，错配为 0.3351。附录按环境拆分显示仅可见性对齐在 4 类中幅度均略低且在 13 个场景中 10 个占优，但总体仅约 0.2%，不能证明学习属性捕获了场景声学。

| Scene encoding | MAG↓ | LRE↓ | ENV↓ | DPAM↓ |
| --- | --- | --- | --- | --- |
| Pose descriptor | 0.3368 | 0.849 | 0.1413 | 0.2589 |
| Gaussian field | 0.3358 | 0.861 | 0.1416 | 0.2587 |
| Gaussian field, mismatched scene | 0.3350 | 0.855 | 0.1415 | 0.2576 |
| Gaussian field + visibility query | 0.3340 | 0.855 | 0.1409 | 0.2587 |
| mismatched scene | 0.3338 | 0.848 | 0.1410 | 0.2579 |
| Visibility query only | 0.3345 | 0.853 | 0.1409 | 0.2580 |
| mismatched scene | 0.3351 | 0.848 | 0.1413 | 0.2584 |

上表是关键负结果。在每场景单独训练下，对齐与错配几乎相同，作者解释为网络可能把确定性随位姿变化的查询当作空间编码，而非声学解释。跨场景共享的 SoundSpaces-NVAS 与 Replay-NVAS 提供互补证据，但 RWAVS 若要检验跨场景泛化，需留出场景训练，而该数据集仅 13 个场景，留出后训练量不足，原文未做。

#### 解码器与场部件的消融分工

下表固定其他部分，只移除一类部件并重训。去掉残差增益后三数据集幅度分别升至 0.1782、0.1465、0.3717，相对完整模型增加约 13.3%、8.8%、11.3%。去掉卷积传递函数至单抽头后幅度分别升至 0.1614、0.1390、0.3578，相对增加约 2.6%、3.3%、7.1%。因此幅度主要由解码器 2 级结构承担。

| Method | SoundSpaces-NVAS MAG↓ | SoundSpaces-NVAS LRE↓ | Replay-NVAS MAG↓ | Replay-NVAS LRE↓ | RWAVS MAG↓ | RWAVS LRE↓ |
| --- | --- | --- | --- | --- | --- | --- |
| AcouSplat (full model) | 0.1573 | 0.776 | 0.1346 | 0.498 | 0.3340 | 0.855 |
| w/o learned attributes | 0.1600 | 0.839 | 0.1344 | 0.515 | 0.3368 | 0.865 |
| w/o directional pooling | 0.1579 | 0.795 | 0.1339 | 0.525 | 0.3349 | 0.852 |
| w/o CTF | 0.1614 | 0.773 | 0.1390 | 0.521 | 0.3578 | 0.846 |
| w/o time-frequency gain | 0.1782 | 1.036 | 0.1465 | 0.526 | 0.3717 | 0.839 |
| Pose descriptor only | 0.1618 | 0.873 | 0.1358 | 0.521 | 0.3368 | 0.849 |

上表中场部件主要影响声级。固定属性使 SoundSpaces-NVAS 声级由 0.776 dB 升至 0.839 dB，Replay-NVAS 由 0.498 dB 升至 0.515 dB。去掉方向池化使两者分别升至 0.795 dB 与 0.525 dB。RWAVS 固定属性后幅度为 0.3368，与仅姿态相同，方向池化移除后幅度微升至 0.3349。注意固定属性同时置零隐向量并把不透明度置 0.5，未分离两者各自贡献。总体上，幅度靠解码器，声级靠可学习场与方向查询。

### 假设边界、复现核对与选型建议

结论成立依赖 4 个前提。第一，领先口径限于幅度与左右声级，SoundSpaces-NVAS 包络与感知、Replay-NVAS 单参考感知、RWAVS 包络均非最优，且感知为单声道下混的神经代理，未做人工听测。第二，公平性依赖同样本同指标实现，但部分基线在官方评测中用了真值参考的时间对齐，而本文方法不用，附录显示影响较小但仍不对称。第三，RWAVS 为每场景单独训练，场查询可被当作位置编码，错配对照接近对齐，不能外推为跨场景几何泛化。第四，模型只预测幅度，不建模到达时间差，混响相位相消与瞬态细节天然受限。

复现核对应区分三件事。数据方面，3 套划分、采样率、窗长步长与聚合方式均已披露，Replay-NVAS 评测实际覆盖 6 个测试场景，RWAVS 按 4 类等权平均，这些细节决定数字可比性。训练方面，优化器、学习率、批大小、步数、损失权重与参数量已披露，几何重建用单视图深度或前馈多视图重建，查询阈值与半径固定。公开物方面，原文仅给出项目页链接，未明确代码、权重与数据的可下载状态，因此不能写成已开源可直接运行，复现需按附录基线配方与重建步骤自行搭建。

工程选型上，若目标是合成环境中新视角幅度与声级，表面对齐可学习场加方向池化值得采用，并保留 2 级幅度解码。若为固定接收的真实公寓，接收者标识或参考融合可能更直接，高斯场的声级增益虽存在但幅度增益微弱。若为每场景单独拟合的真实房间，源可见性查询有约 0.2% 量级的小幅幅度改善，但对齐与错配差异极小，不宜夸大为场景理解。需要听感保证或瞬态保真时，应另行引入相位合成与人工听测，因为当前幅度改善并不一致带来感知改善。试听页可对照频谱能量与左右平衡现象，但不应据此虚构听感排名。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：SoundSpaces-NVAS 与 Replay-NVAS 为 16 kHz、1 s 片段，512 点 FFT、400 采样窗、160 采样步长，CTF 40 抽头约 400 ms；RWAVS 为 22.05 kHz、1 s 片段，512 点 FFT、512 采样 Hann 窗、128 采样步长，CTF 跨度约 232 ms；仅预测幅度，相位另行重建，原文未披露 RTF 与延迟。
- **训练与评测数据**：SoundSpaces-NVAS 为合成多视角 RGB-D 与双耳房间脉冲响应卷积 LibSpeech 单说话人语音，8,376 个 1 s 样本覆盖 8 个测试环境，训练与测试环境不重叠；Replay-NVAS 为约 37 小时公寓实录 8 个视点，按 28 个训练场景 6 个验证场景 7 个测试场景划分，评测 315 个 1 s 目标；RWAVS 为 13 个真实场景分办公室住宅公寓与户外四类，每场景单独训练并在保留位姿评测居中 1 s 片段。
- **算力与训练耗时**：每模型在单块 NVIDIA A40 上训练，SoundSpaces-NVAS 60 k 步约 1.5 小时，Replay-NVAS 20 k 步约 28 分钟，RWAVS 每场景 4 k 步约 15 分钟，参考融合模型约 50 分钟，均不含几何重建与评测耗时。
- **核心超参数与配置**：AdamW 学习率 3×10-4、权重衰减 10-4、线性预热后余弦衰减至零、梯度裁剪范数 1.0；批大小 16、12、16，预热 500、500、200 步；左右声级权重 0.02，仅 SoundSpaces-NVAS 用辅助包络损失权重 0.005；声学隐向量 16 维、不透明度 8 通道，场景码 128 维，CTF 40 抽头，有界增益约正负 21.7 dB。
- **推理速度与部署开销**：查询代价随基元数线性增长，参数量 2.35M 与 1.74M 与 1.78M，接收者标识模型 0.37M，融合模型 0.35M；原文未披露 RTF、首包延迟、吞吐与显存占用。
- **开源产物与协议状态**：原文给出项目页链接，未在正文与附录中明确说明代码权重数据与演示是否公开可下载，附录仅说明基线复现与评测细节，不能据此认定作者资源当前可用。
- **附录与补充材料要点**：附录给出三数据集属性预测、场景码维度、解码器初始化、波形重建、融合模型、基线适配、目标时间对齐影响、RWAVS 按环境类型拆分与每场景训练解释、场构建参数与可视化，以及 MAG LRE ENV DPAM 定义与聚合方式。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.03694v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：几何固定而声学属性前馈预测，平面高斯场与目标听者无关可跨位姿复用查询。

- 核心优势：在三项公开基准上以共享解码器对照检验几何贡献并附直接组件消融与错配场对照。

- 主要短板：未显式建模耳间时间差且仅以单声道下混CDPAM报告感知代理，无真人MOS盲测支撑。

- 主要短板：RWAVS对齐与错配场MAG基本相当且各变体差异在1%以内，跨场景泛化未经验证。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
