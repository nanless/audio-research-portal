---
title: "Axis-aware spatiotemporal foundation modeling for distributed acoustic sensing"
date: 2026-12-30
draft: false
tags: [音频事件检测, 音频分类, 音频修复, 自监督学习, Transformer]
categories: [论文速递]
description: "把时间与沿光纤距离分开建模，再用物理坐标和跨轴融合连接，可让无标签 DAS 预训练编码器在一个采集条件标注下跨仪器提升事件定位，并复用到分割、分类和去噪；代价是收益依赖目标采集的无标签记录进入预训练，物理坐标不能恢复被标距长度平均抹去的信息，训练细节与运行延迟仍披露不足。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.46518"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "轴向感知的 DASFM 如何跨采集条件复用表示"
paper_digest_original_title: "Axis-aware spatiotemporal foundation modeling for distributed acoustic sensing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.46518v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.46518v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.46518v1.pdf"
paper_digest_version_manifest_sha256: "e19d3679db47579a6dfe23050f078b0d137979bc41c4fecd9d2f367afe85e285"
paper_digest_primary_task: "音频事件检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.event-detection","label":"音频事件检测"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.audio-restoration","label":"音频修复"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"method","id":"method.transformer","label":"Transformer"}]
paper_digest_primary_method: "自监督学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "把时间与沿光纤距离分开建模，再用物理坐标和跨轴融合连接，可让无标签 DAS 预训练编码器在一个采集条件标注下跨仪器提升事件定位，并复用到分割、分类和去噪；代价是收益依赖目标采集的无标签记录进入预训练，物理坐标不能恢复被标距长度平均抹去的信息，训练细节与运行延迟仍披露不足。"
paper_digest_reader_sections: [{"heading":"时间轴与沿光纤距离轴为何不能当作普通图像两轴","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"分开建模时间与距离，再用跨轴融合交换信息","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四视图窗口、令牌网格与掩码重建路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"掩码预训练、任务头替换与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"四类下游指标显示共享编码器的收益与饱和点","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨采集迁移的收益来自标签迁移、目标无标签暴露还是部件","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"物理坐标不能恢复被平均掉的信息，复现仍需训练细节与资源","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["State Key Laboratory of Ocean Sensing & Ocean College, Zhejiang University, Zhoushan 316021, China"],"name":"Jintao Li"},{"affiliations":["State Key Laboratory of Ocean Sensing & Ocean College, Zhejiang University, Zhoushan 316021, China","College of Information Science and Electronic Engineering, Zhejiang University, Hangzhou, China"],"name":"Weichang Li"}]
paper_digest_abstract_sha256: "aa15dc8075f503b289d8b543f5b874edb2ea039e9eb2c90061e78f5008c94031"
paper_digest_sidecars: {"citation.bib":{"sha256":"24632e90e06de9ff4a4ff37fe729e5c8c373166734385354b1d9761092066b42","url":"/audio-research-portal/client/papers/2026-12-30/2612-46518/citation.bib"},"citation.json":{"sha256":"8f5c2907bde60ef3981732cb5e0abc460a85617205e3a6631285f71733da3fc2","url":"/audio-research-portal/client/papers/2026-12-30/2612-46518/citation.json"},"citation.ris":{"sha256":"1434a93c196d9c0402b084814fd14495fb81530ec71eea6bf7a8604877a29f27","url":"/audio-research-portal/client/papers/2026-12-30/2612-46518/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f770ddefc7a51b12326c533e1737ba4c1796daad3d2865333319af18e2dee010","url":"/audio-research-portal/client/papers/2026-12-30/2612-46518/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4b40577647918affe4dc9d5c18e5af986efac22bd54e57191d025c25fcefb2d8"
paper_digest_api_reader_plan_sha256: "0f79d258b782cc4e173dfd5ed1d9df215f3f63ecb2ace5ffac59f45a50430d2e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b75a759de9d31b602c2a4382356a0e6f9c51c23e690a652122c54fecf95c544d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "91dd4a4e199a18f66776f9b250bc0f827bde411364726c120ae2eaef8ba3f485"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ba34192be9ab198d4f78fec03acdc77b10620bf90d69dcedb03ab094a25d5734"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "20353a7c6904015d0e539b80e1ce6e749175783ecb77fc0163ddbab4f0336b68"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 轴向感知的 DASFM 如何跨采集条件复用表示

> 英文题目：*[Axis-aware spatiotemporal foundation modeling for distributed acoustic sensing](https://arxiv.org/abs/2612.46518v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)；[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.1/10 | 技术严谨 7.2/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Jintao Li：State Key Laboratory of Ocean Sensing & Ocean College, Zhejiang University, Zhoushan 316021, China
- Weichang Li：State Key Laboratory of Ocean Sensing & Ocean College, Zhejiang University, Zhoushan 316021, China；College of Information Science and Electronic Engineering, Zhejiang University, Hangzhou, China

## 📌 核心摘要

**问题与瓶颈：** 分布式声学传感（distributed acoustic sensing，DAS）把通信或观测光纤变成覆盖数公里至数十公里的密集应变阵列。其记录一轴为时间、一轴为沿纤距离，二者具有不同的物理含义；把窗口当作普通图像时，采样率或通道间距的变化会被误读为单纯的索引尺度变化，而传播结构所对应的实际时间间隔和空间距离并未保持不变。与此同时，不同部署的标距长度（gauge length）、通道间距、仪器响应和噪声各异，专家标注通常只覆盖少数采集条件，因此需要先利用无标注记录学习可复用的表示。

**核心思路与方法架构：** DASFM 保留掩码重建式自监督预训练，但将空间注意力与时间注意力分开建模，并用物理坐标旋转编码把相对位移锚定到秒和米，再以双向跨轴摘要注意力和 8 个可学习寄存器词元连接两个轴。输入整理为 4 个频带对齐视图，切成矩形图像块；预训练遮挡 75% 的图像块，以可学习掩码词元替代其嵌入，仅在被遮挡位置计算重建误差。下游可将预训练编码器接入稠密检测头、渐进式分割解码器、池化分类头和波形解码器，分别处理事件范围定位、鲸声轨迹分割、微震分类和信号去噪；比较模型在每项任务中使用相同任务头。

**关键实验与核心代价：** 在舟山同一海缆的受控主动源实验中，只用 Source 条件标注训练并直接迁移时，同时改变标距长度与通道间距的目标上，DASFM 的 F1@50 为 76.26%，Faster R-CNN 为 44.59%，原文报告高 31.67 个百分点；更换仪器及采样设置的目标上为 59.46% 对 36.02%，原文报告高 23.44 个百分点。在未进入预训练的 FORGE 跨年微震分类中，2019 年 F1 为 92.04%，高于 ResNet-50 的 80.42%；在合成干净地震波叠加实测 FORGE 噪声的去噪中，原始幅度信噪比增益为 13.776 dB，高于随机初始化 DASFM 的 13.141 dB。单块参数量为 DASFM 4.668 M、MAE 3.152 M；训练窗口尺寸下二者单块计算量接近，长输入下轴分解注意力的计算量低于整幅注意力，但启用缩放点积注意力后，大输入下 DASFM 的峰值显存仍高于 MAE。

**适用边界与深读导览：** 舟山五种采集条件的无标签记录都进入预训练，因此跨条件实验检验的是标注稀缺条件下的迁移，而不是完全未见过目标采集设置的零样本泛化；更换仪器的目标还与次日采集同时变化，不能单独归因于仪器。FORGE 分类与去噪数据未进入预训练，提供了预训练语料外的检验，但去噪的干净参考来自 Marmousi2 模拟波形而非现场同步干净记录。深读应重点判断跨轴融合与物理坐标各自带来的收益、MAE 与 DASFM 参数和注意力结构差异的影响，以及结论向曲线光纤、不同耦合和现场去噪外推的程度。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 时间轴与沿光纤距离轴为何不能当作普通图像两轴

分布式声学传感（DAS）把一段光纤变成沿距离密集采样的传感阵列，记录窗口的横向是时间样本，纵向是沿光纤距离或通道。两轴具有不同量纲，这是它与普通图像的核心差别：时间轴描述单个位置的波形演化与频率，距离轴描述空间孔径、相干性与波数。论文用表观速度关系 \(v=f/k\) 说明，其中 \(f\) 单位为 Hz，\(k\) 为沿光纤波数、单位为周期每米；采样率或通道间距变化会把同一波场映射成不同的阵列图案。按索引缩放窗口时，传播同相轴的斜率会随之改变，隐含表观速度也同步改变。

这类记录适合做基础表示学习：连续采集产生大量无标注窗口，专家标注却稀缺；通道间距、标距长度、仪器响应、耦合与背景噪声都会变化，使一个部署上训练的检测器往往需要重新适配。输入通常是四通道对齐视图，包含基带以及三个按采集带宽选择的滤波视图，形状为 \(C\times T\times S\)，其中 \(C=4\) 是视图通道，\(T\) 与 \(S\) 是时间样本数和传感通道数；输出随任务变成事件时间—距离框、鲸类发声轨迹、窗口级事件判别或恢复后的振幅。

先前的 DAS 自监督工作多采用遮住部分输入、再从可见上下文恢复的掩码重建思路，也已用于地震监测和事件分类；同一编码器跨电缆、采样配置和多种输出类型的复用仍缺少系统证据。这里的问题有两层：模型既需保留时间与距离各自的物理身份，又需学习二者如何共同决定传播方向与走时；评测则要让观测现象保持可比，同时改变采集条件。舟山同一海底电缆的主动源实验提供了受控比较；其中第二台仪器在次日采集，仪器、日期与观测条件一起变化，论文按整体条件测试。

### 分开建模时间与距离，再用跨轴融合交换信息

#### 分轴注意与物理坐标

方法的核心在于让距离轴和时间轴各自拥有参数与位置尺度，再显式交换两轴摘要。每个窗口先切成非重叠矩形块并投影为保留网格位置的令牌；普通索引式位置编码记录相隔几个块，DASFM 则借用旋转位置编码（RoPE），把令牌的物理时间（秒）和沿光纤距离（米）送入旋转变换。对于同一轴上的令牌 \(i,j\)，注意分数中的位置项取决于物理坐标差 \(c_{a,j}-c_{a,i}\)，从而反映实际时间或距离；空间块宽固定时，通道间距加倍会让一步令牌对应的距离加倍，物理编码据此区分两次采集，索引编码则给出相同位置变换。

编码器块先做空间注意，再做时间注意：前者在同一时间位置汇总沿距离的关系，后者在同一距离位置汇总时间演化。两步都是带残差更新的序列变换，输出保持 \(N_t\times N_s\times D\) 的网格，因此各轴位置继续一一对应。分开参数反映了时间与距离的物理差异；时空耦合一部分由顺序更新传递，另一部分由专门的跨轴融合补足，模型由此学习两者共同决定的结构。

跨轴融合从时间注意后的网格取两类摘要：空间平均保留每个时间位置得到时间摘要，时间平均保留每个空间位置得到空间摘要，二者降到 128 维后通过双向交叉注意互相查询，再投影、广播并经门控加回网格。这里的融合指摘要之间的信息交换。可学习标量门初始为 0.1，使新信息先以较小权重进入原路径。另有 8 个寄存器令牌参加交叉注意，其平均更新也门控广播回网格，最后接前馈残差。

#### 预训练到任务头的执行方向

训练与执行路径需要分开理解：预训练把遮挡块的令牌替换成可学习掩码令牌，完整时间—距离网格一次通过编码器，再由线性重建头预测每个被遮块在四个视图中的数值。该过程属于一次前向补全；下游任务在可观测输入上直接前向推理，反向采样指从模型分布逐步生成样本，二者属于不同操作。下游适配把重建头换成检测、分割、分类或波形解码头，编码器输出继续作为共享特征。

![原论文 Figure 1：Axis-aware foundation modeling of DAS records.](/audio-research-portal/images/papers/2612.46518/figure-1-235dff11aa583466.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 1）

*论文图 1：掩码预训练得到 DASFM 编码器后，经四类任务头适配定位、分割、分类与去噪（原论文 Figure 1）。*

图中左侧的海洋与陆地记录经过掩码输入、DASFM 编码器和重建头得到重建；同一预训练编码器在右侧连接四类任务头，分别输出时间—距离框、鲸类发声轨迹、事件或噪声判别以及波形。共享部分位于编码器，任务差异集中在预测头与适配数据；后文先冻结或微调同一编码器，再比较各任务输出，正是沿这条路径组织实验。

### 四视图窗口、令牌网格与掩码重建路径

#### 四视图到令牌网格

单个输入窗口是四通道对齐张量 \(X\in\mathbb{R}^{4\times T\times S}\)。四个视图由基带信号加三个滤波频带组成，带宽较窄时也可重复某一选定频带；它们让模型同时看到不同频谱分量，并保持相同的时间—距离坐标。输入先按稳健幅度尺度归一化，再切成 \(P_t\times P_s=16\times16\) 的非重叠块；每块的四个视图一起投影成一个维度 \(D=512\) 的令牌，编码器因此共享同一套时空特征。

以舟山来源条件作 1 秒跟踪示例，采样率 \(f_s=1500\) Hz，时间样本数 \(T=1500\)，通道间距 \(\Delta x=2\) m；空间通道数 \(S\) 由所用窗口决定。零基块索引 \(i,j\) 的物理坐标为 \(t_i=iP_t/f_s\) 与 \(x_j=jP_s\Delta x\)，令牌数相应写为 \(N_t=T/16\)、\(N_s=S/16\)，实际取值随窗口对齐方式确定。来源条件下相邻时间块相隔 \(16/1500\) s，相邻空间块相隔 32 m。这些坐标进入旋转变换，时间旋转周期覆盖 0.01–30 s，空间周期覆盖 1–10,000 m。

令牌网格经过 12 个编码器块，每块隐藏维 512、分轴注意 8 头、前馈隐藏维 2048，跨轴摘要 128 维且用 4 头；各块保持网格位置与四视图块的对应。输出经最终层归一化和线性层，每个令牌预测对应块的四视图数值，再拼回 \(4\times T\times S\)；可见位置保留原观测，被遮位置由预测填充。编码器输出直接接线性重建头。

#### 掩码位置与重建输出

预训练随机遮住 75% 的块，随机块遮罩与结构化轴遮罩的概率分别为 0.9 与 0.1；结构化轴遮罩会遮住一个时间行和一个空间列，再补足到规定比例。被选中的块嵌入由可学习掩码令牌替换，损失只在被遮位置计算，目标就是观测值本身。模型借助跨越遮挡缺口的可见内容恢复传播同相轴和局部事件；已见块在完成图中保留原值，学习目标集中在缺失区域。

在海洋、地震与受控源三类记录上，75% 遮挡后只留下稀疏可见块，重建质量要看被遮区是否补回结构。下面的例子展示 DASFM 与按普通图像方式处理的掩码自编码器（MAE）在同一遮罩下的输出差异。

![原论文 Figure 2：Reference inputs, inputs with 75% of patches masked, and completed reconstructions are shown for…](/audio-research-portal/images/papers/2612.46518/figure-2-9fad0128e8b4fde0.png)

*论文图 2：三类预训练来源记录在 75% 掩码下的参考、掩码输入及 DASFM 与 MAE 完成重建（原论文 Figure 2）。*

三行依次为海洋观测倡议（OOI）海洋记录的 8–25 Hz 视图、Ridgecrest 地震记录和舟山受控源记录；每行从左到右是参考、75% 掩码输入、DASFM 与 MAE 完成重建。完成图保留可见块原值，差异集中在被遮区域；DASFM 面板中的同相条带和局部分量更连贯，MAE 也能恢复主要结构，局部则更模糊。这组图用于说明预训练来源上的补全行为，后续下游指标另按各自任务评估。

### 掩码预训练、任务头替换与冻结边界

#### 预训练与适配路径

预训练语料包括 OOI 南北两条海底电缆的连续海洋观测、约 14,000 个 Ridgecrest DAS 窗口，以及舟山全部 5 种采集条件下的主动源记录；这些窗口没有人工标签，既含鲸类发声、地震波和受控源响应，也含背景噪声与 Ridgecrest 中的交通信号。地热研究前沿观测站（FORGE）的微震分类记录和去噪所用数据排除在预训练之外；舟山和 OOI 记录同时进入预训练与部分下游评测，这些任务评估同一来源或采集族内适配后的作用。FORGE 分类与含 FORGE 噪声的去噪构造则提供相对独立的检验。

超参数边界在附录中给出：四视图、16×16 块、12 个编码器块、512 维特征、分轴注意 8 头、前馈隐藏维 2048、跨轴摘要 128 维与 4 头、标量门初值 0.1；掩码比例为 75%，随机与结构化遮罩概率分别为 0.9 和 0.1，重建头是线性层。被遮块全部计入损失，反向梯度更新编码器与重建头；数据增强包括极性反转、空间反转、增益扰动、弱加性噪声和稀疏通道损坏，并只在保留任务标签时使用，时间轴与空间轴保持各自身份。

下游适配时去掉重建头：事件定位接稠密检测头预测事件热图、框偏移与定位质量；鲸类发声分割接渐进解码器输出时间—距离前景概率；微震分类对编码表示做池化后输出窗口级判别；去噪接波形解码器。分类决策阈值在 2022 验证集上选取，然后在 2019 数据上保持同一阈值；去噪目标由原始幅度均方误差与共享自动增益控制（AGC）域均方误差相加，λ 权重、优化器、学习率、批大小、预训练步数、随机种子、训练硬件和训练耗时原文未披露。共享增益由参考信号局部均方根计算并在求梯度时固定，网络仍输出去归一化的原始振幅。

#### 基线与冻结边界

比较边界也按模型来源区分。主表中的 Scratch 列表示同架构、随机初始化且未预训练的版本；MAE 在同一语料和同一预训练流程下，把 DAS 窗口当普通二维图像处理；无融合变体去掉跨轴交换，索引 RoPE 变体把物理坐标换成块索引。相同任务中的编码器比较使用相同预测头。事件定位的 10% 标注实验还区分冻结编码器的仅头部适配与只更新最后两个块的 Last2 变体；ImageNet 初始化的 Faster R-CNN 使用全量微调，属于不同适配制度下的工程参考。

### 四类下游指标显示共享编码器的收益与饱和点

#### 评测口径与主表

评测按任务分别报告：舟山事件定位、鲸类发声轨迹分割、FORGE 微震分类和含噪合成去噪各有指标，四组指标均为越高越好。事件定位联合考察检测与框贴合，F1@30 要求预测框与人工标注框的交并比（IoU）满足 \(\ge 0.30\)，F1@50 要求 \(\ge 0.50\)，达到阈值才计为匹配，后者更严格；鲸类任务先把重叠窗口预测合并，再与人工栅格轨迹比较，轨迹点召回要求在 \(\pm 0.08\) s 与 \(\pm 3\) 通道邻域内命中，耐受像素 F1 另计时间—距离支持区。微震指标取 2022 验证集选定并固定的决策阈值下所得 F1，2019 年数据含 156 个事件；去噪在同一批 75 个实现上计算从含噪输入到预测的 SNR 增益，单位为 dB，并另算由参考派生的共享 AGC 结果。

这些指标基于人工框、人工轨迹、人工事件标签、模拟参考波形和记录噪声，属于客观任务指标，与主观听感评分分开。局部定位的来源条件训练集与验证集为 953 和 167 个样本，其余采集条件在迁移时只作无标签评估；全数据定位把 5 种条件汇总后划分。分割任务按文件划分后再切窗，训练与测试按文件分离，窗口互斥；去噪是 75 个配对实现的总体比较。原文给出点估计与相对次优的差值，跨样本置信区间或显著性检验另行报告时再据此判断小差异的稳定性。

下表保留论文主结果表的全部原始行与列，依次覆盖舟山全标签事件定位、鲸类发声轨迹分割、微震事件分类和地震信号去噪。F1 与召回率按百分比计，SNR 增益按 dB 计；括号内是该组最优值相对同组次优值的差，100 分制指标用百分点，SNR 用 dB。各任务使用的模型列分别对应，表中比较限定在各自组内。

| Zhoushan event localization, full-data training Metric | Zhoushan event localization, full-data training DASFM | MAE |  | Scratch | Faster R-CNN |
| --- | --- | --- | --- | --- | --- |
| F1@30 | 97.51 (+0.26) | 95.24 |  | 96.31 | 97.25 |
| F1@50 | 95.24 (+2.68) | 90.11 |  | 91.24 | 92.56 |
| Whale-call trajectory segmentation |  |  |  |  |  |
| Metric | DASFM | MAE | Scratch | U-Net | DeepLabV3 |
| Trajectory-point recall | 86.42 (+6.29) | 76.08 | 76.52 | 80.13 | 60.69 |
| Tolerant pixel F1 | 79.41 (+2.64) | 74.67 | 73.38 | 76.77 | 70.40 |
| Microseismic event classification |  |  |  |  |  |
| Metric | DASFM | MAE |  | Scratch | ResNet-50 |
| 2022 F1 | 98.65 (+0.87) | 87.56 |  | 76.33 | 97.78 |
| 2019 F1 | 92.04 (+11.62) | 34.87 |  | 37.67 | 80.42 |
| Seismic signal denoising |  |  |  |  |  |
| Metric | DASFM | MAE |  | Scratch | U-Net |
| Raw ∆SNR | 13.776 (+0.635) | 12.922 |  | 13.141 | 9.895 |
| AGC ∆SNR | 21.577 (+0.451) | 21.024 |  | 21.126 | 20.197 |

按展示表逐组看，DASFM 在每组列出的最高值旁都有括号边际；这一结论对应表中列出的模型与设置。舟山全标签定位中，DASFM 的 F1@50 为 95.24%，比表内次优 Faster R-CNN 的 92.56% 高 2.68 个百分点，F1@30 的领先为 0.26 个百分点；MAE 与随机初始化版本更低，分别对应预训练方式与随机初始化的差异。鲸类轨迹分割中，DASFM 轨迹点召回 86.42% 高于 U-Net 的 80.13%，耐受像素 F1 79.41% 高于 U-Net 的 76.77%，优势同时出现在局部命中与像素支持区。

微震分类给出清楚的饱和对照：2022 测试上 DASFM 98.65% 与 ResNet-50 97.78% 只差 0.87 个百分点，到了 2019 年跨年 F1 则为 92.04% 对 80.42%，差 11.62 个百分点；MAE 和随机初始化版本在 2019 年分别仅 34.87% 与 37.67%。同一 2022 测试集上接近的分数，在跨年记录上呈现明显分化。去噪原始幅度 ∆SNR 为 13.776 dB，高于随机初始化版本的 13.141 dB 和 MAE 的 12.922 dB；AGC 域为 21.577 dB，高于随机初始化版本的 21.126 dB 和 MAE 的 21.024 dB。差距较温和，AGC 域显示收益同时覆盖弱振幅区；这些数值是 75 个实现的平均水平。

#### 单窗口去噪残差

主表给出总体均值，下面这个选定 Marmousi2 含噪算例把同一物理区间的预测减参考残差显示出来。读图时看四列共同颜色尺度与各自 RMSE 标注，单案例用于展示误差结构。

![原论文 Figure 5：Seismic signal recovery in recorded noise.](/audio-research-portal/images/papers/2612.46518/figure-5-2dfceacb18eaa959.png)

*论文图 5：选定去噪窗口经共享自动增益控制后的预测减参考残差对照（原论文 Figure 5）。*

四列都保留了相干残差条纹，说明模型对参考的恢复仍有局部误差；DASFM 列的 RMSE 标为 0.263，MAE 为 0.288，随机初始化版本为 0.279，U-Net 为 0.300，数值越小表示与参考越近。这里显示的是 0.760–1.100 s 与 350–500 m 的放大区间，并且是共享参考派生 AGC 后的残差；范围限于该算例与显示区间。

### 跨采集迁移的收益来自标签迁移、目标无标签暴露还是部件

#### 标注迁移协议

舟山实验在同一条海底电缆和同一类船载电火花震源上改变采样条件。作为训练来源的条件是仪器 A、采样率 1500 Hz、标距长度 16 m、通道间距 2 m；其余四个目标分别为：只改通道间距到 5 m、只改标距长度到 8 m、同时改为标距长度 10 m 与间距 5 m，以及改用仪器 B、采样率 1550 Hz 并同时改变标距长度和间距。最后一组在次日采集，仪器、采样率、仪器响应、背景噪声与海况一起变化，论文按整体条件测试。

迁移时只用来源条件的标签训练检测器，来源条件有 953 个训练和 167 个验证样本；四个目标条件的全部样本直接用于评估，目标上保持同一模型与阈值。5 个条件的无标签记录都进入了预训练，因此其性质是目标采集已有无标签观测、专家框只来自一个条件的迁移。MAE 也看过同一批无标签记录，可用于检验收益是否来自目标暴露；它把记录当普通图像，物理轴编码的作用则由 DASFM 与索引变体的对照检验。

#### 同仪器变化与仪器变化

下表按原始采集目标逐组列出 F1@30、F1@50 与平均框 IoU，F1 以百分比计，IoU 在 0–1 尺度；所有模型都在来源条件训练后直接评测，目标组只作评估。列出的模型有 DASFM、无跨轴融合、索引式 RoPE、MAE 与 Faster R-CNN。

| Target | Model | F1@30 | F1@50 | Mean box IoU |
| --- | --- | --- | --- | --- |
| Spacing | DASFM | 90.95 | 77.67 | 0.5832 |
| Spacing | No fusion | 91.53 | 71.37 | 0.5659 |
| Spacing | Index RoPE | 89.02 | 72.26 | 0.5513 |
| Spacing | MAE | 87.98 | 63.14 | 0.4971 |
| Spacing | Faster R-CNN | 83.61 | 60.66 | 0.4764 |
| Gauge | DASFM | 98.28 | 93.86 | 0.7613 |
| Gauge | No fusion | 95.76 | 91.27 | 0.7392 |
| Gauge | Index RoPE | 96.10 | 91.84 | 0.7448 |
| Gauge | MAE | 92.70 | 88.42 | 0.7090 |
| Gauge | Faster R-CNN | 91.67 | 87.75 | 0.7269 |
| Gauge + spacing | DASFM | 88.73 | 76.26 | 0.5642 |
| Gauge + spacing | No fusion | 62.61 | 52.17 | 0.4300 |
| Gauge + spacing | Index RoPE | 86.52 | 75.18 | 0.5044 |
| Gauge + spacing | MAE | 52.73 | 36.36 | 0.3282 |
| Gauge + spacing | Faster R-CNN | 73.68 | 44.59 | 0.4223 |

在同类仪器的三个目标中，只改间距时 DASFM 的 F1@50 为 77.67%，高于无融合变体的 71.37% 和 MAE 的 63.14%；较宽松的 F1@30 上，无融合变体以 91.53% 略高于 DASFM 的 90.95%，这一组在两个阈值上各有领先者。只改标距长度时 DASFM 的 F1@50 为 93.86%，在表中最高；两个设置同时改变时降到 76.26%，仍比 Faster R-CNN 的 44.59% 高 31.67 个百分点，比 MAE 的 36.36% 高 39.90 个百分点。无融合变体在组合变化下为 52.17%，说明间距与标距一起变时，跨轴交互对较严格框贴合的作用明显上升。

仪器条件同时改变标距长度、通道间距、仪器、采集日与采样率；下表列出该目标上的直接迁移结果，F1 单位仍为百分比，平均框 IoU 为 0–1。

| Model | F1@30 | F1@50 | Mean box IoU |
| --- | --- | --- | --- |
| DASFM | 86.49 | 59.46 | 0.5172 |
| No fusion | 57.94 | 37.38 | 0.3746 |
| Index RoPE | 69.40 | 38.25 | 0.3974 |
| MAE | 33.68 | 12.83 | 0.2727 |
| Faster R-CNN | 61.02 | 36.02 | 0.4112 |

DASFM 在仪器条件上的 F1@50 为 59.46%，高于 Faster R-CNN 的 36.02% 达 23.44 个百分点，也高于 MAE 的 12.83%；F1@30 为 86.49%，比无融合变体的 57.94% 高 28.55 个百分点，比索引式 RoPE 的 69.40% 高 17.09 个百分点。与同仪器组合条件相比，DASFM 的 F1@50 从 76.26% 下降 16.80 个百分点，索引式 RoPE 从 75.18% 下降 36.93 个百分点；两者的 F1@30 分别下降 2.24 和 17.12 个百分点。两个组合条件的采样坐标接近，而仪器与日期同时变化，原文据此认为物理坐标有助于抵抗这种联合变化；该证据对应整体设计比较，仪器响应、海况与通道耦合各自贡献多少仍待拆分。

#### 部件与整体对照

下面的四联图把原始事件外观、全标签结果、跨采集迁移与部件对照放在一起；柱图展示分组差异，具体读数以上面的表和主结果表为准。

![原论文 Figure 3：Event localization under controlled changes in acquisition settings on one submarine cable.](/audio-research-portal/images/papers/2612.46518/figure-3-012f2d6983d5a67a.png)

*论文图 3：舟山五种采集条件下的原始事件、全标签结果、跨采集泛化与部件对照（原论文 Figure 3）。*

a 行显示 5 个条件的原始事件与绿色人工框，各处使用独立局部坐标和幅度缩放，比较条件难度时宜依据指标。b 是汇总全标签时的柱形对照，c 把来源条件训练的模型直接放到四个目标，d 再去掉跨轴融合或换成索引式 RoPE。图中可直观看出的模式是：b 的四柱差距较小，c 在间距与标距同时变化、以及仪器变化时差距扩大；d 中无跨轴融合在两个组合条件上都明显下降，而索引式位置编码的明显下降主要出现在仪器条件。这与上面的表和主结果表一致，图本身提供点估计的直观展示。

部件消融能隔离设计选择的贡献：无融合变体改变模型容量与信息流，索引 RoPE 变体只改位置编码，两者都复用同一预训练语料和相同流程；原表给出点估计，多随机种子方差、置信区间或显著性检验另作判断。所有目标条件在预训练中已作为无标签数据出现，仪器组同时更换仪器与采集日；这些设计支持物理轴结构有助于迁移的方向性结论，跨完全不同电缆、不同站点和不同仪器时的适用范围仍需后续数据检验。

### 物理坐标不能恢复被平均掉的信息，复现仍需训练细节与资源

#### 物理与部署边界

现有物理坐标把采样率和通道间距变成时间、距离尺度；标距长度平均、电缆弯曲几何和方向灵敏度仍待纳入位置编码。论文指出，把通道间距重采样到标距长度的一半可以统一二者比例，而沿光纤的平均效应与已被衰减的信息仍需单独处理；几何上沿弯曲光纤的距离也只部分描述传感位置在实际空间中的排布。耦合、仪器响应和局部噪声可能要求在目标数据上适配，物理坐标编码的适用范围因此要结合具体采集系统判断。

证据覆盖也有明确边界：舟山全部 5 种采集条件参与了无标签预训练，仪器组还与采集日共同变化；OOI 与舟山记录同时进入预训练和部分下游任务，因此这些结果证明的是已暴露记录族内的适配与跨年阈值复用。FORGE 分类和以 FORGE 噪声构造的去噪数据排除在预训练之外，是较独立的检验；去噪参考来自 Marmousi2 模拟，噪声是记录片段，实际含噪地震信号上的现场验证仍待开展。微震阈值由 2022 验证集选定后固定到 2019，这一规则保留，目前只有一个跨年对，且 2019 只有 156 个事件。

#### 单块资源与复现状态

原文给出单个编码器块的推理资源对照，属于单块结果，完整模型的端到端时延、训练时间和实时吞吐需另行测量。测量在 NVIDIA A100 上用批大小 8、BF16 精度完成；下表输入维度按时间样本×通道排列，计算量 GFLOPs 与峰值显存 MiB 都是越低越好，并分别给出未启用和启用缩放点积注意（SDPA）的结果。

| Input size | Model | GFLOPs ↓ | Peak GPU memory (MiB) ↓ Without SDPA | Peak GPU memory (MiB) ↓ With SDPA |
| --- | --- | --- | --- | --- |
| 1024×256 | DASFM | 70.40 | 159.37 | 159.37 |
|  | MAE | 68.80 | 726.46 | 141.27 |
| 2048×512 | DASFM | 286.28 | 715.69 | 555.69 |
|  | MAE | 481.22 | 10523.21 | 501.27 |
| 2048×1024 | DASFM | 576.34 | 1403.81 | 1083.81 |
|  | MAE | 1512.15 | 41503.21 | 981.27 |

一个 DASFM 块有 4.668 M 参数，MAE 块有 3.152 M，参数增加 48.1%。在 1024×256 输入上，DASFM 的 70.40 GFLOPs 高于 MAE 的 68.80 GFLOPs；到 2048×512 和 2048×1024 时，分别为 286.28 对 481.22、576.34 对 1512.15，输入越长差距越明显。未启用 SDPA 时，DASFM 峰值显存在三个尺寸都明显低于 MAE，例如 2048×512 为 715.69 MiB 对 10523.21 MiB；启用 SDPA 后两者接近，表中 DASFM 的 159.37、555.69、1083.81 MiB 都略高于 MAE 的 141.27、501.27、981.27 MiB。轴向注意的计算量优势随输入长度扩大，端到端时延仍需按输入长度、注意实现和完整模型测量。

原文未披露预训练和下游适配的优化器、学习率、批大小、训练步数、随机种子、训练硬件及总耗时，实时因子、首包延迟与完整系统吞吐也未给出。论文称代码、预训练权重和舟山定位数据计划在发表时公开；本轮来源核对未确认这些作者资源的当前可用状态。OOI、Ridgecrest 与 FORGE 原始数据由原发布方提供，其当前可访问性仍待核验。复现至少需要数据版本、采集元数据、四个视图滤波频带的选择规则、任务头与决策阈值，以及原文尚未披露的优化配置；现有证据确认轴向建模方向有效，跨未见电缆与真实部署的收益仍待后续验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：DAS 不是音频码流，原文未披露码率、帧率或 RTF。舟山五种采集中，来源、通道间距、标距及标距与间距组合四组使用的采样率为 1500 Hz，仪器组为 1550 Hz；去噪算例时间间隔为 1 ms（1000 Hz），通道间距为 1.25 m。鲸类发声显示使用 15–30 Hz 滤波；鲸类轨迹评测窗口为 1024×256，步长为 256 个时间样本与 64 个通道。OOI、Ridgecrest 等预训练记录的采样率原文未逐项披露。
- **训练与评测数据**：预训练语料为 OOI 南北海底电缆连续记录、约 14,000 个 Ridgecrest 窗口和舟山全部五种采集条件，全部不使用标注；FORGE 分类数据与去噪数据排除在预训练外。下游包括舟山事件定位、OOI 鲸类发声轨迹分割、FORGE 2022 到 2019 的微震分类，以及 Marmousi2 模拟信号叠加 FORGE 记录噪声的去噪。
- **算力与训练耗时**：原文未披露预训练和下游适配的 GPU 或 TPU 型号、数量、训练步数与耗时。推理资源只在 NVIDIA A100、批大小 8、BF16 精度下测量单个编码器块，不能当作完整系统开销。
- **核心超参数与配置**：四视图输入、16×16 非重叠块、12 个编码器块、512 维特征、分轴注意 8 头、前馈隐藏维 2048；跨轴摘要 128 维、4 头、标量门初值 0.1，另有 8 个寄存器令牌。遮罩比例 75%，随机与结构化轴遮罩概率为 0.9 与 0.1；RoPE 时间周期为 0.01–30 s、距离周期为 1–10,000 m。F1@30 要求交并比 ≥0.30，F1@50 要求 ≥0.50。优化器、学习率、批大小、去噪 λ 权重与分类决策阈值数值原文未披露。
- **推理速度与部署开销**：原文未给出 RTF、端到端延迟、首包延迟或完整模型吞吐。单个编码器块在 NVIDIA A100、批大小 8、BF16 下：1024×256 输入为 70.40 GFLOPs，峰值显存 159.37 MiB；2048×512 为 286.28 GFLOPs，显存 715.69 MiB（未启用 SDPA）或 555.69 MiB（启用）；2048×1024 为 576.34 GFLOPs，显存 1403.81 MiB（未启用）或 1083.81 MiB（启用）。
- **开源产物与协议状态**：原文称代码、预训练权重和舟山定位数据计划在发表时公开，但目前尚未确认这些作者资源公开可用，因而不能视为可直接获取或运行。OOI、Ridgecrest 与 Utah FORGE 原始数据由原发布方提供，但这些数据当前是否可访问尚无法确认。复现还缺少优化配置、训练硬件与资源版本信息。
- **附录与补充材料要点**：附录给出遮罩采样概率、8 个寄存器令牌与融合门细节、舟山五种采集条件、鲸类轨迹评测窗口与耐受范围、FORGE 样本规模、去噪 75 个实现和完整记录推理结果，以及单个编码器块在 A100 上的计算量与峰值显存对照；正文和附录均未给优化器、学习率、批大小、训练步数与训练耗时。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.46518v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：物理坐标旋转编码、轴分离注意力和跨轴融合共同服务采集参数迁移，Index RoPE 与 No fusion 消融在两个多参数变化目标上均出现明显 F1@50 下降。

- 核心优势：舟山单采集条件标注迁移、未进入预训练的 FORGE 跨年微震分类及 OOI 鲸声分割构成跨采集、跨年份和多任务证据链，其中 FORGE 2019 F1 为 92.04%，高于 ResNet-50 的 80.42%。

- 核心优势：长输入下轴分解注意力使单编码块 FLOPs 低于整幅注意力 MAE，去噪任务在原始幅度和共享 AGC 两个评价域也高于同语料 MAE 与随机初始化版本。

- 主要短板：可见结果主要是单次点估计，缺随机种子、重复运行、置信区间或显著性检验，因而 1.08 个百分点等较小差距的稳定性无法判断。

- 主要短板：MAE 与 DASFM 的注意力结构和单块参数量并不相等（4.668 M 对 3.152 M），且 Instrument 目标同时改变仪器、日期和采集参数，部分比较不能纯净归因于单一机制。

- 主要短板：资源结果只覆盖单个编码块且启用 SDPA 后大输入显存仍高于 MAE，未提供整模型端到端延迟、吞吐、RTF 或目标设备部署实测，尚不足以支撑实际部署效率结论。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
