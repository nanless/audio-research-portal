---
title: "Measurement-Driven Acoustic Holography via Virtual-Plane Transmission Mapping"
date: 2026-12-22
draft: false
tags: [声学系统参数估计, 声场重建, 信号处理, 多通道]
categories: [论文速递]
description: "该方法把换能器到目标点的传声矩阵拆成一次测量的换能器到虚拟平面矩阵与实时计算的平面到点矩阵，在复杂反射体上比数值模型更接近实测声场，但测量耗时较长且绑定固定配置。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.32400"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用虚拟平面测量重建声全息传声矩阵"
paper_digest_original_title: "Measurement-Driven Acoustic Holography via Virtual-Plane Transmission Mapping"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.32400v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.32400v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.32400v1.pdf"
paper_digest_version_manifest_sha256: "d4352d765489019901f782aa4b52a96d65d7f00112d07416e1bd5e59121aebd1"
paper_digest_primary_task: "声学系统参数估计"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.acoustic-parameter-estimation","label":"声学系统参数估计"},{"facet":"task","id":"task.sound-field","label":"声场重建"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"setting","id":"setting.multichannel","label":"多通道"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "该方法把换能器到目标点的传声矩阵拆成一次测量的换能器到虚拟平面矩阵与实时计算的平面到点矩阵，在复杂反射体上比数值模型更接近实测声场，但测量耗时较长且绑定固定配置。"
paper_digest_reader_sections: [{"heading":"模型误差与连续悬浮需求为何迫使传声矩阵改用实测","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"虚拟平面把传声矩阵拆成一次测量与实时计算","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"换能器到虚拟平面矩阵用 Hadamard 编码与最小二乘求得","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"平面到点矩阵由衍射计算，运行阶段再求换能器激励","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"复现实验的硬件、测量时序与公开状态","index":5,"kind":"reproduction","roleLabel":"复现核对"},{"heading":"复杂反射体上的悬浮演示与声场一致性比较","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"Hadamard 编码、逐个激活与虚拟平面尺寸的消融","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定散射配置、测量耗时与未验证部署条件","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science, University College London, London, UK","AcoustoFab Ltd, London, UK"],"name":"Fei Huang"},{"affiliations":["Department of Computer Science, University College London, London, UK","AcoustoFab Ltd, London, UK"],"name":"Hongyi Chen"},{"affiliations":["Department of Computer Science, University College London, London, UK","AcoustoFab Ltd, London, UK"],"name":"Ryuji Hirayama"}]
paper_digest_abstract_sha256: "38b4350de0a9571800428427a4ab844d08c1b89011562f06dd4b3e5e82a102d0"
paper_digest_sidecars: {"citation.bib":{"sha256":"dbc18591d634cb5f4cbb6e41e8d07617071b48490b358a18e95ec0cb2dcb8c8c","url":"/audio-research-portal/client/papers/2026-12-22/2612-32400/citation.bib"},"citation.json":{"sha256":"7bbf85e350acd53dae41b99ece96b46c8d9f24ed2bbb39ac67c0cd3f66038707","url":"/audio-research-portal/client/papers/2026-12-22/2612-32400/citation.json"},"citation.ris":{"sha256":"e5ab6d14665db2853ad4e1cba8abedb94f60554d2ad45f0119662442e740cc30","url":"/audio-research-portal/client/papers/2026-12-22/2612-32400/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"59ad86f7982ca0d50a91587bbec0f68c6d18680a736ece8c1f98ce2e5cf28404","url":"/audio-research-portal/client/papers/2026-12-22/2612-32400/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "46d7e7a90c90112fb54ed6c8b27789856a0f4115ccaabde21033df8e9994a1bb"
paper_digest_api_reader_plan_sha256: "2fb6f3114afd9f11138cc517e029875d676dbdca1c6003b706f75e72ccf7a695"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "732ced91bab415e640efcb038f0cab1dc3901b9e1443e01df2b0eeab9b3f3a51"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "04688b82a6c1ee36e36ef6d97bda5a25e7c79bccf12c709949fe6aad2b1d0463"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ace02ee9d702095e3df3b82e5f146e46d1f2cc0ea8f9550697cc570ce534889c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用虚拟平面测量重建声全息传声矩阵

> 英文题目：*[Measurement-Driven Acoustic Holography via Virtual-Plane Transmission Mapping](https://arxiv.org/abs/2612.32400v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation)；[声场重建](/audio-research-portal/papers/?concept=task.sound-field)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.0/10** | 创新 6.8/10 | 技术严谨 6.0/10 | 实验充分 5.8/10 | 清晰度 5.5/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Fei Huang：Department of Computer Science, University College London, London, UK；AcoustoFab Ltd, London, UK
- Hongyi Chen：Department of Computer Science, University College London, London, UK；AcoustoFab Ltd, London, UK
- Ryuji Hirayama：Department of Computer Science, University College London, London, UK；AcoustoFab Ltd, London, UK

## 📌 核心摘要

**问题与瓶颈：** 声全息要把 16×16 相控阵换能器（PAT）的 256 路复激励（每路幅度与相位）转成目标控制点的复声压，以形成可悬浮或移动微小物体的声阱，核心算子是透射矩阵 \(E\)。活塞模型或边界元（BEM）等模型驱动方法必须知道换能器响应、阵列几何以及散射体网格和材料，硬件偏差与未知散射体会令 \(E\) 偏离真实传播，造成声阱变弱、偏移或悬浮失败。数字孪生反馈仍依赖计算模型，波动量整形需要发射与探测分时，不适合连续悬浮；逐换能器、逐控制点测量全体积矩阵则代价过高。

**核心思路与方法架构：** 作者把 \(E\) 拆成换能器到虚拟平面的矩阵 \(K\) 与平面到控制点的矩阵 \(L\)，令 \(E=LK\)；\(K\) 对每个装置只测一次并固定，运行期按目标位置重算 \(L\)，流程不训练神经网络。测量时在距 PAT 60 mm 处放置边长 120 mm、30×30（900 个 4 mm×4 mm 网格）的虚拟平面，用 256 个 Hadamard 图案依次驱动 256 个换能器并记录复声压，以普通最小二乘求 \(K\)。先以吸声泡沫隔断散射测入射分量，再移除泡沫测总场并相减得到散射分量，分别得到 \(K^i\) 与 \(K^s\)；\(L\) 由瑞利–索末菲衍射和虚拟平面法向的符号取定，最终 \(E=E^i+E^s\)，再交给用于计算声辐射势的 Gor'kov 势求解器生成声阱。

**关键实验与核心代价：** 在 16×16 PAT、虚拟平面 30×30、目标声阱位于 \((0,0,0.08)\) m 的同一测试中，作者以麦克风在测试平面测得的声压为真值，将数值模型驱动的 BEM 方法 [15] 作为最强可比基线，与本文重建矩阵生成的全息图比较；原文指标为 RMS（均方根误差，归一化声场下越低表示模拟与实测越接近）。对孔板、平面散射体和兔子模型，本文的 RMS 分别低于 [15]：0.1471 对 0.1707、0.1725 对 0.1749、0.1667 对 0.1880，其中平面一项很接近且未报告重复或置信区间。真实测量中，Hadamard 编码相对逐换能器激活的 Uniform 反射场 RMS 为 913.90 对 1872.08（更低），Random 反射场为 339.69 对 507.67（更低，原文最后一行仅标 Random），但 Uniform 入射场为 336.299 对 334.683（更高）。原文另称 Hadamard 编码可提高信噪比（SNR），但未给出可逐字核对的 SNR 数值；原文报告逐换能器激活测量总时间约 129 分钟。论文还展示孔板上方 \(z=0.11\) m 的悬浮、狮子/南瓜/海绵、双 PAT 等场景，但未给实时时延、声阱刚度、成功率或位置误差。

**适用边界与深读导览：** 结论适用于散射体与装置固定、声场近似线性传播的配置，移动或形变散射体必须重测；作者也承认测量耗时。比较还使用同一套本文矩阵计算两种全息图的模拟场，未独立检验 [15] 的自洽误差。深读时应重点核查单虚拟平面与吸声近似能否支撑所分解的入射/散射传播、公共矩阵比较是否公平，以及“实时”控制是否有可测的更新率与延迟证据。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 模型误差与连续悬浮需求为何迫使传声矩阵改用实测

声悬浮需要在空中指定控制点产生足够的声压和梯度，因此先把换能器激励与目标声压写成线性关系 \( \eta=E\tau \)。其中 \(\eta\) 是 \(P\) 个控制点上的复声压，\(\tau\) 是 \(T\) 个换能器的复激励，\(E\) 是 \(P\times T\) 的传声矩阵。模型驱动方法用活塞模型或边界元法（BEM）计算 \(E\)，依赖换能器响应、阵列几何和散射体网格。实际装置中的响应偏差、几何公差、介质不均匀和未知散射体，会让模拟场偏离实测场，进而造成陷阱变弱、位置偏移或悬浮失败。

已有修正思路各有前提。数字孪生优化和热像仪闭环测量仍要围绕一个计算模型修正全息图，未必显式包含未知物体的散射；波前动量整形通过发射与感知交替来适应环境，但声悬浮需要连续发射来维持物体位置，不能频繁切换。逐个激活每个换能器并扫描所有控制点虽可直接测 \(E\)，但控制点事先不固定，体积扫描代价很高，原文称可能要数天。

本文把问题改写成“先测一次装置，再实时算目标”。在换能器阵列与散射体之间放一个虚拟平面，把不可建模的硬件误差和散射影响压进换能器到虚拟平面的测量矩阵；目标位置变化时，只重算虚拟平面到控制点的衍射矩阵。这样不需要训练神经网络，也不需要为每个目标点重新做体积扫描，但代价是测量矩阵绑定固定装置配置。

### 虚拟平面把传声矩阵拆成一次测量与实时计算

虚拟平面与阵列平行，离散成 \(V=900\) 个网格。设换能器到虚拟平面的矩阵为 \(K\)，虚拟平面到控制点的矩阵为 \(L\)，则换能器到目标的传声矩阵由两者相乘得到。对单阵列加底部散射体的配置，论文把入射和散射分开写为 \(E^{i}=L^{i}K^{i}\)、\(E^{s}=L^{s}K^{s}\)，总矩阵为 \(E=E^{i}+E^{s}\)。\(K\) 每个装置配置测量一次，\(L\) 在运行阶段按目标位置实时计算。

原文处理的是连续超声场，没有把信号切成 1 秒音频帧，因此不能套用语音中的采样点序列、帧率或码率张量。按论文给出的规模，阵列有 \(T=256\) 个换能器，虚拟平面有 \(V=900\) 个网格；若只取一个目标控制点 \(P=1\)，则 \(K\) 是 \(900\times 256\)，\(L\) 是 \(1\times 900\)，\(E=LK\) 是 \(1\times 256\)。运行时的输入是目标点坐标，输出是 256 维复激励向量 \(\tau\)，再由现场可编程门阵列（FPGA）驱动换能器。

与最近的数值基线相比，本文保留用 Rayleigh–Sommerfeld 衍射计算虚拟平面到目标点的传播，以及用简化 Gor’kov 势求解器求换能器激励；真正替换的是原先由活塞模型或 BEM 给出的整段传声矩阵。也就是说，增量集中在 \(K\) 的实测获取和 \(E\) 的合成方式，而不是重新设计目标势场优化器。

![原论文 Figure 1：Overview of the experimental setup and the fundamental concepts of the measurement-driven approach.](/audio-research-portal/images/papers/2612.32400/figure-1-aac05dfa68d386af.png)

*论文图 1：测量驱动的声全息流程：虚拟平面测量、Hadamard 编码求解与入射、散射矩阵合成（原论文 Figure 1）。*

A 部分给出测量与悬浮装置：吸声体用于隔离入射波，虚拟平面位于阵列和散射体之间。B 部分把 Hadamard 编码图案、虚拟平面复声压测量和矩阵求解串起来。C 部分用箭头表示 \(K^{i}\)、\(L^{i}\)、\(K^{s}\)、\(L^{s}\) 的合成，最终得到入射与散射相加的总传声矩阵。

### 换能器到虚拟平面矩阵用 Hadamard 编码与最小二乘求得

测量阶段把每个编码图案 \(h\) 的换能器激励记为 \(\tau^{(h)}\)，把虚拟平面上 \(V\) 个网格的复声压记为 \(\eta^{(h)}\)，线性关系为 \(K\tau=\eta\)。论文使用 \(256\times 256\) 的 Hadamard 矩阵，每一行作为一种发射图案，共 \(H=256\) 种；因此 \(\tau\) 的每一列是 \(T=256\) 维复激励，\(\eta\) 的每一列是 \(V=900\) 维复声压。堆叠后得到 \(K\) 的 \(900\times 256\) 个未知元素，并用普通最小二乘（OLS）逐行求解。

入射矩阵的测量要先在麦克风与散射体之间放吸声泡沫，隔离散射贡献，测到入射声压 \(\eta^{i}\)；移走吸声体后测总声压 \(\eta^{t}\)，再用 \(\eta^{t}-\eta^{i}\) 得到散射声压并解出 \(K^{s}\)。对虚拟平面上的第 \(v\) 行，求解目标可写成 \( \min_{K_v}\sum_h\|K_v\tau^{(h)}-\eta_v^{(h)}\|_2^2 \)。这是闭式最小二乘，不是梯度训练；得到的 \(K^{i}\) 和 \(K^{s}\) 在运行阶段保持固定。

论文选择 Hadamard 编码的原因是单个换能器全功率发射时声压仍较低，逐个测量容易受环境噪声影响；编码图案能提高信噪比（SNR）。作者强调这里恢复的是稠密的一对一传声矩阵，不是压缩感知中的稀疏、低秩或对角矩阵，所以实际使用与换能器数相同的图案数，使系统成为确定方程。

### 平面到点矩阵由衍射计算，运行阶段再求换能器激励

虚拟平面到控制点的矩阵 \(L\) 按 Rayleigh–Sommerfeld 衍射公式计算。虚拟平面被当作一个平面孔径，每个网格的复声压向目标点传播，矩阵元素由网格到点的距离、网格法向与传播方向的夹角、波长、网格面积以及传播方向的相位符号决定。对入射项 \(L^{i}\)，法向从换能器一侧指向散射体一侧；对散射项 \(L^{s}\)，法向反过来从散射体一侧指向换能器一侧。最终 \(L\) 是 \(P\times V\) 的复矩阵。

运行阶段先由目标控制点坐标算出 \(L^{i}\) 和 \(L^{s}\)，再合成 \(E=L^{i}K^{i}+L^{s}K^{s}\)，最后针对目标声场或 Gor’kov 势求解换能器复激励 \(\tau\)。若 \(P=1\)，\(L\) 是 \(1\times 900\)，\(K\) 是 \(900\times 256\)，两者相乘时对 900 个虚拟网格求和，得到 \(1\times 256\) 的 \(E\)；\(E\) 的每一列对应一个换能器，每一行对应一个控制点。求出的相位和幅度再送到 FPGA。

这里没有模型训练阶段，也没有反向传播或参数微调。\(K^{i}\) 和 \(K^{s}\) 是测量后由 OLS 冻结的矩阵，\(L\) 随目标位置变化，\(\tau\) 随目标声场变化。运行中保持连续超声发射，不靠麦克风实时反馈来修正；论文称在测量和预计算完成后可实时控制，但没有给出 RTF、TTFA、单次求解时延或显存占用，因此“实时” 只能按原文的定性说法理解。

### 复现实验的硬件、测量时序与公开状态

#### 实验阵列与驱动配置

实验阵列由 \(16\times 16\) 个 Murata MA40S4S 换能器组成，工作频率 40 kHz，换能器直径 1 cm，约 1.2 个波长。单阵列加散射体时，阵列位于散射体基板上方 151 mm，朝下并与基板平行，两者中心沿竖直 z 轴对齐；双阵列时两个阵列相对放置，间距 234 mm，中心沿竖直方向对齐；单阵列产生焦点时朝上。单阵列实验驱动电压为 20 V 峰峰值，双阵列实验为 12 V。控制板使用 Waveshare CoreEP4CE10 FPGA，通过 USB FT245 异步 FIFO 接口从 CPU 接收相位和幅度更新。

#### 虚拟平面与测量过程

测量使用校准的 Brüel & Kjær 4138-A-015 麦克风和 PicoScope 4262 示波器，麦克风安装在三维扫描系统上，数据通过 PicoScope SDK 读取。虚拟平面为边长 120 mm 的正方形，与阵列和散射体基板平行，中心与阵列中心沿竖直 z 轴对齐，离散为 \(30\times 30\) 共 900 个网格，每格 4 mm×4 mm，约半个波长。单阵列配置中虚拟平面距阵列 60 mm；双阵列配置中两个虚拟平面分别距对应阵列 54 mm。

单阵列加散射体测量时，先在基板与虚拟平面之间放置近似吸收率为 1 的吸声泡沫，隔离换能器直接入射，测得入射复声压；移去泡沫后再测包含散射的总复声压，并从总场中减去入射分量，得到散射分量。散射体测量覆盖基板以及兔子、海绵、南瓜、狮子、孔板五类物体，每次将一个物体放在基板中心。测量设置两组激活图案：Hadamard 编码组共发射 256 种图案，逐个激活组按换能器编号顺序每次只开启一个换能器；两组对每个配置各约需 129 分钟。

#### 编码激活与矩阵求解

Hadamard 矩阵为 \(256\times 256\)，每一行作为独立图案，并按换能器编号一一映射到阵列单元。逐个开启换能器时，单个换能器即使在满能力驱动下产生的声压也较低，环境噪声更容易进入测量；编码激活同时驱动多个单元，可提高测量信噪比。由于目标是恢复稠密的逐换能器到逐网格传声矩阵，而不是稀疏、低秩或对角矩阵，编码图案数与换能器数相同，以构造确定方程组，再用普通最小二乘求解。

验证时使用均匀图案与随机图案两种测试激励：前者在全部换能器上取相同幅度和相位，后者随机生成各换能器的幅度和相位。数值模拟先用活塞模型产生虚拟平面的复声压作为基准，再分别由 Hadamard 编码矩阵和逐个激活矩阵重建测试场；逐个激活时虚拟平面上单点复声压本身就是对应矩阵元素，不需要解线性系统。两组重建结果与活塞模型一致，说明线性求解在理想条件下没有引入额外偏差。

在含基板反射体的单阵列配置中，实测比较还分别采集编码激活与逐个激活所得的入射、散射传声矩阵，以及虚拟平面上的真实入射和散射复声压，共分六批测量。两种方式对入射场的重建接近，而编码激活对散射场的重建更准确，说明在较弱散射信号和环境噪声并存时，多单元同时编码能降低逐点测量误差。该验证仍只改变激活方式，未改变虚拟平面位置、网格尺寸或求解目标。

#### 平面到点传播与虚拟平面设计

平面到点矩阵按 Rayleigh–Sommerfeld 衍射公式由目标点位置实时计算，虚拟平面被视为平面孔径；计算入射分量和散射分量时，虚拟平面的法向分别取换能器一侧指向散射体一侧、以及相反方向，以区分两种传播来源。验证时先用活塞模型计算距离阵列 6 cm 的初始虚拟平面场，再计算另一平行平面上的基准场，并用 Rayleigh–Sommerfeld 公式从初始平面传播过去；在均匀和随机测试图案下，传播所得幅度和相位都与活塞模型基准接近。

虚拟平面的尺寸与网格分辨率会同时影响成陷阱质量和测量时间。固定平面边长时，增加网格数会提高全息质量；固定单格尺寸时，增大平面面积对质量只有小幅改善，却显著增加测量时间。因此实验采用边长 120 mm、900 个网格的配置，在测量耗时和结果质量之间取平衡。虚拟平面也不能任意靠近阵列：距离过近时，多次反射与谐波效应会给麦克风带来额外噪声，降低传声矩阵精度；实际距离结合散射体位置以及麦克风和扫描设备的能力选定。

一次测量通常只采集一个虚拟平面，但已测平面可以借助 Rayleigh–Sommerfeld 公式传播到与其平行的其他高度，再由传播后的平面计算换能器到平面矩阵并生成全息。这样得到的陷阱幅度和 Gor’kov 势会与直接测量平面略有差异，但仍保持可用质量。该操作提供调整虚拟平面位置的灵活性，同时不改变已经测得的换能器和环境散射信息。

#### 计算实现与对比验证

计算在 Alienware m16 R2 笔记本上完成，配置为 Intel Core Ultra7、32 GB 内存和 NVIDIA GeForce RTX 4060 Laptop GPU；算法用 C++ 与 OpenCL 实现，预计算阶段使用 Eigen 3.4.0 求解换能器到虚拟平面矩阵。运行时只需根据目标控制点重算平面到点矩阵，并与每个配置测量一次得到的换能器到平面矩阵相乘，随后求解换能器激励；因此耗时集中在一次性测量和预计算，实时阶段不重复扫描工作体积。

在与基于边界元模型的模型驱动方法比较时，实验采用 \(16\times 16\) 阵列（\(T=256\)）和孔板、平面散射体、三维打印兔子 3 种已知几何反射体，虚拟平面采用与实验一致的 120 mm 边长和 \(30\times 30\) 网格（\(V=900\)），陷阱设在 \((0,0,0.08)\) m。两套方法生成的全息分别由阵列发射，实测测试平面声压作为基准；归一化声场幅值后，以实测场与由传声矩阵计算的模拟场之间的均方根误差评价一致性。所给结果中，测量驱动方法在 3 种反射体上的误差均低于模型驱动方法，说明其优势来自对硬件偏差和散射的实测编码，而不只是改变全息求解器。

所给材料未见代码、权重、数据或演示页面的公开说明，不能据此认定系统已开源或可直接运行。上述实验与验证覆盖单阵列、双阵列、多种散射体、孔板上方液滴操作及与基于边界元模型的比较，用于说明该流程能够在不建立完整环境网格的情况下把实测硬件响应和散射贡献纳入传声矩阵。

### 复杂反射体上的悬浮演示与声场一致性比较

#### 悬浮演示

主要实验先在单阵列加散射体配置下检查入射场、复杂反射体悬浮和双阵列扩展。图 2 汇总了无反射体、48 孔板、狮子、南瓜、海绵、液滴操作和上下双阵列等场景。

![原论文 Figure 2：Main results of our measurement-driven method.](/audio-research-portal/images/papers/2612.32400/figure-2-a1b9589ed3cdf3f0.png)

*论文图 2：主要实验结果：无反射体、48 孔板、复杂反射体、液滴操作与双阵列配置（原论文 Figure 2）。*

在 A 部分，无反射体时只看到入射场，声场呈沿中心轴分布的亮斑。B 部分以 48 孔板为反射体，实验照片显示小颗粒悬浮在孔板上方，右侧蓝色曲线给出沿 \(z\) 方向的 Gor’kov 势；论文正文报告陷阱初始位置在 \(z=0.11\) m，势能在该陷阱位置最小。C 部分的狮子、南瓜和海绵分别代表带活动关节的 3D 打印结构、软硬混合材料和吸声多孔材料，三组照片都显示颗粒悬浮，旁边给出对应声场。

D 部分是液滴在 48 孔板上方操作的 4 帧代表画面，画面用青色圈标出液滴位置，注射器针头位于液滴附近；这里只展示代表帧，不能从静态图推断连续运动速度或成功率。E 部分把配置扩展到上下两个阵列，两个虚拟平面分别测量，声场和实验照片表明该方法也能用于双阵列配置。上述演示支持“能在这些静态反射体附近形成陷阱” 的判断，但没有给出重复次数、统计显著性或多物体同时操作结果。

#### 声场一致性比较

定量比较采用单阵列加底部反射体的配置，阵列有 \(T=256\) 个换能器，虚拟平面有 \(V=900\) 个网格，目标陷阱在 \((0,0,0.08)\) m。比较 3 种反射体：48 孔板、平面反射体和 3D 打印兔子。两种全息图分别由数值 BEM 和测量驱动矩阵生成；作者用麦克风在测试平面上测得真实声压作为 Measured，又用同一传声矩阵计算理论声压作为 Simulated，并明确该矩阵来自测量驱动方法，以便让两组理论结果可比。

![原论文 Figure 3：Comparison with the numerical model-based state-of-the-arts \[15\], part 1.](/audio-research-portal/images/papers/2612.32400/figure-3-16a1140c2fd3a8a5.png)

*论文图 3：三种反射体下测量驱动方法与既有数值方法的模拟、实测声场及 Gor’kov 势对照（原论文 Figure 3）。*

每个反射体条件左侧是 2×2 声场图：上排为测量驱动方法，下排为 Hirayama 等（2022）的数值方法；每排左为模拟、右为实测。右侧是沿 \(z\) 方向的 Gor’kov 势曲线，蓝色为测量驱动方法，橙色为 Hirayama 等（2022），目标 \(z=0.080\) m 用黄色区间标出。3 条子图中的两条曲线都随 \(z\) 振荡，峰谷位置和幅度存在可见差异，并非逐点重合。

图注把模拟与实测声场的一致性写成声场幅度归一化到 0 到 1 后的均方根（RMS）误差，数值越低表示两者越接近。48 孔板条件下，测量驱动方法的 RMS 为 0.1471，Hirayama 等（2022）为 0.1707；平面条件下为 0.1725 对 0.1749；兔子条件下为 0.1667 对 0.1880。三个展示条件中测量驱动方法的 RMS 都低于对比方法，但原文没有报告重复次数、方差、置信区间或显著性检验，因此只能读成这些测试条件下的单次数值对比。

还需要注意比较协议的含义：两组 Simulated 场都用同一个测量驱动矩阵计算，Measured 场则是各自全息图驱动下的实际声压。这个设计让两组全息图在同一预测标准下比较，但不能把 0.1471 等数值直接解释成两套传声矩阵各自独立预测的绝对误差。图注使用 RMS，正文前文一处使用 RMSE；本文按图注称 RMS。

### Hadamard 编码、逐个激活与虚拟平面尺寸的消融

激活模式的验证先在数值模拟中用 Uniform 和 Random 两种测试图案比较 Hadamard 编码与逐个激活，论文称两者理论上得到相同结果。真实实验中，每个测试图案采六批测量，包括编码和逐个激活各两批用于解入射、散射矩阵，以及两批真实入射、散射复声压。按扩展图注，Uniform 入射的 RMS 为 Hadamard 336.299、逐个激活 334.683；Uniform 反射为 913.90 对 1872.08；Random 入射为 1105.73 对 1245.92；Random 反射为 339.69 对 507.67。Uniform 入射项中逐个激活数值更低，其余三项 Hadamard 更低，说明编码并非在所有测试项都占优，但散射项的改善更明显。

虚拟平面设计也有权衡。固定网格边长时，增加网格数量会改善目标全息质量；固定网格边长时，扩大虚拟平面面积对全息质量提升较小，却显著增加测量时间。论文最终选择 120 mm 边长和 900 个网格，并把网格边长取为约半个波长。扩展图还显示，网格边长继续缩小会趋向更小的 Gor’kov 势，但改善很小，计算时间却上升，因此作者没有采用更细网格。

平面到点矩阵的验证用活塞模型生成真值：先在距阵列 6 cm 的虚拟平面取场，再传播到距阵列 3 cm 的平行平面，并与 Rayleigh–Sommerfeld 矩阵传播结果比较；Uniform 和 Random 图案下两者都很接近。扩展图还测试了把已测虚拟平面传播到其他平行平面，传播后的平面仍能产生目标陷阱，但幅度和 Gor’kov 势与原平面略有差异，论文称质量仍可接受。

### 固定散射配置、测量耗时与未验证部署条件

最直接的边界是装置配置固定。\(K^{i}\) 和 \(K^{s}\) 记录了换能器、虚拟平面和散射体之间的实际传播，一旦散射体移动、变形或换成新物体，原矩阵不再描述新场景，需要重新测量或另找更新办法。论文演示了液滴在固定孔板上方移动，但没有验证散射体本身运动、强时变介质或多散射体同时变化时的表现。

测量耗时是另一项代价。每个配置要发射多种图案并扫描虚拟网格点，吸声体隔离入射波时还把吸收率近似取为 1。作者把缩短测量时间、降采样、更高效采集策略和引入其他传感器列为未来方向。运行阶段的矩阵乘法本身不重测，但前提是配置没有变化。

部署条件也未被完整验证。实验依靠三维扫描麦克风逐点测量，虚拟平面位置、阵列距离和吸声隔离都会影响结果；论文没有给出 RTF、TTFA、端到端延迟、功耗或长期稳定性数据，也没有报告多次重复实验的方差。所给材料未见代码、权重或数据公开说明，因此复现需要自行搭建阵列、扫描平台和控制软件。

综合来看，证据最强的是：在静态复杂反射体附近，测量得到的传声矩阵能把模拟与实测声场拉近，并支持固体颗粒和液滴悬浮；证据较弱的是动态环境适应、统计显著性和在线延迟。对音频与声学方向的研究生，这篇工作的可迁移点是先把不可精确建模的传播段用一次测量吸收，再用物理衍射模型处理随目标变化的短段，但必须把测量成本、配置绑定和闭环缺失写进方法适用条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：超声连续波 40 kHz；换能器直径 1 cm（约 1.2 个波长）；虚拟平面网格 4 mm×4 mm（约半波长）；原文未披露音频帧率、码率、前瞻延迟或 RTF；单配置测量约 129 分钟。
- **训练与评测数据**：无模型训练阶段；实验在 40 kHz、16×16 换能器阵列上进行，测试反射体包括 48 孔板、平面、三维打印兔子、狮子、南瓜和海绵；没有训练集/测试集划分。
- **算力与训练耗时**：无模型训练；实验计算在 Alienware m16 R2 笔记本（Intel Core Ultra7、32 GB 内存、NVIDIA GeForce RTX 4060 Laptop GPU）上完成，C++/OpenCL；控制使用 Waveshare CoreEP4CE10 FPGA，测量使用 PicoScope 4262 示波器和 Brüel & Kjær 4138-A-015 麦克风。
- **核心超参数与配置**：无神经网络优化器、学习率或批大小；阵列 16×16，换能器 40 kHz、直径 1 cm；虚拟平面边长 120 mm、30×30 网格、每格 4 mm×4 mm；Hadamard 图案数 256；单阵列驱动 20 V 峰峰值，双阵列 12 V；单阵列距基板 151 mm，双阵列间距 234 mm。
- **推理速度与部署开销**：运行阶段只重算平面到点矩阵、合成传声矩阵并求解换能器激励；换能器到虚拟平面矩阵每个配置测量一次。原文称实时，但未给 RTF、TTFA、单次求解时延或显存；示例规模 \(T=256\)、\(V=900\)，传声矩阵为 \(P\times 256\)。
- **开源产物与协议状态**：所给材料未见代码、权重、数据或演示页面的公开说明，不能据此认定已公开或可直接运行。
- **附录与补充材料要点**：所给材料未见独立附录；正文补充了激活模式验证、平面到点传播验证和虚拟平面设计等扩展实验。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.32400v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将全矩阵拆为虚拟平面矩阵 K 与平面到目标矩阵 L，并以 256 路 Hadamard 编码和 OLS 在 900 个平面网格上重建 K，形成固定配置下可复用的测量流程。

- 核心优势：在孔板、平面散射体和兔子三类主比较中，本文 RMS 均低于 BEM 基线，分别为 0.1471 对 0.1707、0.1725 对 0.1749、0.1667 对 0.1880，但平面项仅微幅胜出。

- 核心优势：真实测量中 Hadamard 在 Uniform 反射 913.90 对 1872.08、Random 入射 1105.73 对 1245.92 及末行 339.69 对 507.67 中更低，体现了编码采集在多数条件下的优势。

- 主要短板：两种全息图的模拟场均采用本文矩阵计算，未对称检验 [15] 自身预测误差，且没有重复测量、方差或置信区间，平面散射体的 0.1725 对 0.1749 不足以证明稳定优势。

- 主要短板：Hadamard 优势并非覆盖全部子集：Uniform 入射分量为 336.299，高于逐换能器激活的 334.683，且原文未给出可核对 SNR 数值，不能据此作全条件更优的结论。

- 主要短板：预计算后的“实时”控制没有更新率、端到端延迟、吞吐量或连续运行实测，液滴与粒子移动也缺少成功率、速度及轨迹误差，工程性能仍停留在定性展示。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
