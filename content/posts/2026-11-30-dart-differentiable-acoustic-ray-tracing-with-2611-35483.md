---
title: "DART: Differentiable Acoustic Ray Tracing with Gaussian Beams for Underwater Sound Propagation and Inversion"
date: 2026-11-30
draft: false
tags: [声传播场预测, 声学系统参数估计, 信号处理, 物理声学与声信号机理]
categories: [论文速递]
description: "针对水下声场环境导数与正演不一致且逐点扰动代价随网格增长的问题，DART 以 GPU 常驻可微帽形束与高斯束实现二维与三维传播及反向，在匹配输入下与 BELLHOP 系列达到 0.09 dB 至 1.16 dB 均方根差异并以数倍正演代价求解上万节点梯度，但局部线性范围与流体海底等假设限制其外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.35483"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可微分水下声束追踪与环境灵敏度反演"
paper_digest_original_title: "DART: Differentiable Acoustic Ray Tracing with Gaussian Beams for Underwater Sound Propagation and Inversion"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.35483v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.35483v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.35483v1.pdf"
paper_digest_primary_task: "声传播场预测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.acoustic-propagation-prediction","label":"声传播场预测"},{"facet":"task","id":"task.acoustic-parameter-estimation","label":"声学系统参数估计"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"scientific_topic","id":"scientific_topic.physical-acoustics","label":"物理声学与声信号机理"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对水下声场环境导数与正演不一致且逐点扰动代价随网格增长的问题，DART 以 GPU 常驻可微帽形束与高斯束实现二维与三维传播及反向，在匹配输入下与 BELLHOP 系列达到 0.09 dB 至 1.16 dB 均方根差异并以数倍正演代价求解上万节点梯度，但局部线性范围与流体海底等假设限制其外推。"
paper_digest_reader_sections: [{"heading":"水下声场反演为何需要与正演一致的环境导数","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DART 如何把帽形束与高斯束做成 GPU 常驻可微程序","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"接收投影与波束权重如何决定单个接收点的贡献","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"稀疏累加与分块伴随如何把反向内存控制在一块之内","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"匹配输入下声场差异与正演代价的具体口径","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"灵敏度核的线性范围与合成反演的参数恢复","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Mechanical Engineering, The University of British Columbia, Vancouver, British Columbia V6T 1Z4, Canada"],"name":"Indu kant Deo"},{"affiliations":["Independent researcher, Bangalore, Karnataka 560103, India"],"name":"Tushar Kant Deo"},{"affiliations":["Department of Mechanical Engineering, The University of British Columbia, Vancouver, British Columbia V6T 1Z4, Canada"],"name":"Akash Venkateshwaran"},{"affiliations":["Department of Mechanical Engineering, The University of British Columbia, Vancouver, British Columbia V6T 1Z4, Canada"],"name":"Rajeev K. Jaiman"}]
paper_digest_abstract_sha256: "540ba3de9d63a91f66f9940837fac4b14c36770ef1214c06b85b4a9533a55586"
paper_digest_sidecars: {"citation.bib":{"sha256":"8d9b66c2eb90232d3e34a554378b47a12eb5dc59d6c883f6363aefe5b789342f","url":"/audio-research-portal/client/papers/2026-11-30/2611-35483/citation.bib"},"citation.json":{"sha256":"98032a35a69f5df66e832f80b9951573ed9f5003e41aa6d845c1d9f10c625f53","url":"/audio-research-portal/client/papers/2026-11-30/2611-35483/citation.json"},"citation.ris":{"sha256":"a2eaf841202396765873255c9311d50ab048f3e6b85f77d7f3e2df6760adaae7","url":"/audio-research-portal/client/papers/2026-11-30/2611-35483/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ce6a3504b4bc7bff3759de5d5b94ede25260ec7fd990bd0218010754702ee420","url":"/audio-research-portal/client/papers/2026-11-30/2611-35483/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "81e6c57018f8535ef17d2dffb321fc3d562fa22f91064552ac141bce980ea383"
paper_digest_api_reader_plan_sha256: "d27c1202ae267b4ecca2dbbb4c7726d4190e991e98d97580b6e8190a25804399"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d77a91a2b336ccc4f4de257df9c24a709612fc95a3424f1b4a3de693c7a302ba"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "77261036efd5bc344bb34666bbf8e3d18d04a1c50e421ebecfca8801231afa34"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5ba64fb561911098c8f922cd03f4cac7251b28d72150fd570d72d698bb98ef67"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f252fc37a7cf991463b7a631656ba2e30b1bed78a9149701f2737ddd674dacb8"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 可微分水下声束追踪与环境灵敏度反演

> 英文题目：*[DART: Differentiable Acoustic Ray Tracing with Gaussian Beams for Underwater Sound Propagation and Inversion](https://arxiv.org/abs/2611.35483v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声传播场预测](/audio-research-portal/papers/?concept=task.acoustic-propagation-prediction)；[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **科学主题**：[物理声学与声信号机理](/audio-research-portal/papers/?concept=scientific_topic.physical-acoustics)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 8.4/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.1/10


## 👥 作者与机构

- Indu kant Deo：Department of Mechanical Engineering, The University of British Columbia, Vancouver, British Columbia V6T 1Z4, Canada
- Tushar Kant Deo：Independent researcher, Bangalore, Karnataka 560103, India
- Akash Venkateshwaran：Department of Mechanical Engineering, The University of British Columbia, Vancouver, British Columbia V6T 1Z4, Canada
- Rajeev K. Jaiman：Department of Mechanical Engineering, The University of British Columbia, Vancouver, British Columbia V6T 1Z4, Canada

## 📌 核心摘要

**问题与瓶颈：** 舰船辐射噪声在海洋中传播后决定海洋生物的声暴露，声源不变时声速结构、海底地形与底质变化仍会改变接收场。环境反演与不确定性评估需要与前向模型一致的环境导数，而对网格化地形逐节点扰动求导的代价随网格规模增长。射线轨迹、边界接触、声速结点跨越、焦散相位与波束支撑等离散选择会随扰动跳变，使声场呈分段光滑，单靠前向场吻合不能证明导数可用。

**核心思路与方法架构：** 与最接近的前向微分二维半高斯波束示踪相比，DART 保留 Porter 几何帽形波束与高斯波束物理模型，改为在 JAX 上实现二维与三维可微求解器并做 GPU 常驻批处理。三维支持离面折射与耦合 2×2 动态矩阵，单条波束从源位置、频率与发射角出发沿弧长积分位置、慢度、旅行时与动态量，在声速结点施加弱界面跳变，在海面与海底施加镜面反射与平面元跳变并累积反射幅度与相位，再按接收段投影与法向偏移计算半宽与权重并累加为传输损失 (transmission loss, TL)。反向对同一离散步骤、事件位置与影响函数求导，稀疏累加定制伴随仅重放有贡献的波束接收对并按轨迹分块重算，大规模三维核按方位分块求和并保留块间干涉。

**关键实验与核心代价：** 在与单核 BELLHOP 的匹配输入对比中，二维评估采用相同表格化声速剖面、结点界面与海底面元，并仅统计 TL 低于 150 dB 的受照接收点，指标为均方根 TL 差异、中值绝对差异与 1 dB 以内占比。Munk 算例使用 999 波束 50 Hz 帽形波束在 501,501 个接收点上获得 0.51 dB 均方根差异、中值绝对差异 0.023 dB 与 99.4% 占比，Dickins 算例使用 4672 波束 230 Hz 高斯波束在 601,601 个接收点上获得 1.16 dB、中值绝对差异 0.049 dB 与 92.5% 占比，显示二维差异控制在分贝级以内。三维匹配输入相对 BELLHOP3D 的均方根 TL 差异分别为 Munk 切片 0.11 dB、Munk 海山 0.26 dB 与双海山 0.09 dB，且 1 dB 以内占比均不低于 99.6%。25,921 个地形节点的三维梯度代价相当于 5.9 次前向求解，10 个频率共享轨迹时总代价相当于 2.0 次至 2.5 次单频求解，稀疏累加仅计算 1% 至 4% 的稠密波束接收对。本文无人工主观听测，全部为 TL 物理误差与导数核验，不涉及 MOS 与 UTMOS 等听感代理指标。

**适用边界与深读导览：** 结论在固定事件序列与固定层、面元及支撑选择的局部线性范围内成立，米级海底扰动可预测而开阔水域与声速结点切向射线处一阶预测会失效，且验证仅用合成观测，未与水听器实测对比。求解器假设流体海底与三维深度剖面，受双精度与边界微分显存限制。需深究事件定位、宽度下限与伴随分块可查阅下文方法与实现对应小节，需核对发射扇、Nx2D 近似与反演不确定性可查阅下文实验对应小节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 水下声场反演为何需要与正演一致的环境导数

远洋船舶辐射噪声会影响依赖声音进行通信、导航与猎物探测的海洋动物。随着航运活动增强，若干海域的水下噪声呈上升趋势，国际海事组织也发布了鼓励通过设计、维护与操作降噪的自愿指南。要评估降噪措施，需要预测声源发出的声音如何在海洋中传播，而接收声场同时取决于声源与环境，即使声源不变，海洋条件变化也会改变噪声暴露。

声速结构、测深与海底特性通过折射、反射与几何扩展塑造声场。常用正演手段包括射线与高斯束追踪、抛物方程与简正波，不同频率、距离、环境复杂度与数值分辨率对应不同计算代价。单次预测可行并不意味着反演可行，环境反演与不确定性量化往往需要跨越大量环境重复求解，逐个扰动网格节点估计灵敏度会使求解次数随网格规模增长，而正演场一致也不能保证导数一致。

本文讨论的输入输出可以概括为已知点源位置、频率与环境参数集合，输出接收网格上的声压与传输损失。环境参数集合包含声速数组、边界特性、源位置与频率，传输损失以距源一米处均匀无耗水体中的声压为基准，正演与反演都围绕该量展开，其定义为

\[\mathrm{TL}=-20\log_{10}\!\left(\frac{|p|}{|p_{0}|}\right)=-10\log_{10}\!\left(\frac{|p|^{2}}{|p_{0}|^{2}}\right).\]

该式把复声压幅度比转化为对数域能量衰减，负号使无衰减时为零，随距离与吸收增大而增大。极端情形下声压趋零会使对数发散，相干零点附近微小相位差即可造成数分贝差异，这解释了后文均方根差异大于中位差异的现象。传输损失场进一步经窗口平均或逐点比较构成标量目标，其对环境参数的梯度经链式法则回传，成为识别敏感海底区域与声速深度的基础。

对波束求解器求导的困难在于扰动会移动边界面接触点与声速折点穿越位置，改变施加状态更新的地点，焦散相位跳变与波束支撑内是否包含接收点的判断也会影响合成场。离散选择一旦切换，计算场呈分段光滑，局部导数只在固定事件序列与固定层、面元与支撑选择下成立。DART 的目标正是在离散层面显式区分事件位置与界面跳变，使灵敏度跟随正演轨迹与波束动力学，并用有限扰动检验其可预测范围。

### DART 如何把帽形束与高斯束做成 GPU 常驻可微程序

与最近的并行 BELLHOP 与 BELLHOP3D 相比，DART 保留了 Porter 的几何帽形束与高斯束物理内核、点源扩展、流体海底反射与压力释放海面，替换的是执行与求导方式。整个从波束发射到传输损失的计算被实现为单个 GPU 常驻 JAX 程序，波束按批并行追踪，反向采用离散伴随，事件位置、界面跳变、波束扩展与接收点贡献均参与求导，并以稀疏伴随与轨迹重算控制反向内存。本工作无神经网络训练阶段，不存在冻结与更新边界，梯度均指离散声学计算对环境参数的导数。

以二维 Munk 帽形束为例贯穿数据流更直观。输入为源深 1,000 m、频率 50 Hz、张角正负 20.3 度内 999 个发射角、步长 50 m 与环境参数集合。每条射线维护包含水平距离、深度、慢度分量、2 对动力学变量、走时、上下边界计数与反射对数幅度相位的 13 维状态，轨迹数组按步数、波束数、状态维排列供累加直接使用。接收网格覆盖距离 0 km 至 100 km 共 1,001 列与深度至 5,000 m 共 501 层，合计 501,501 个接收点，每段轨迹只括定若干距离列并分组评估深度，避免稠密配对。原文未披露音频采样率与神经特征维度，三维状态为 20 维，含位置、慢度、框架角、动力学矩阵列、走时与反射计数。

下面的架构示意把正向声学计算与反向灵敏度回传画在同一张图上，建议先沿箭头看清从环境输入到标量目标的主路径，再对照事件着陆与 GPU 调度两个子图理解可微分的实现位置。图中上中下三部分分别对应方程与梯度、事件更新与执行调度，阅读时可把稀疏累加与重算的标注与后文表格对照。

[![原论文 Figure 1：DART beam tracing. (a) Acoustic equations and reverse differentiation.](https://arxiv.org/html/2611.35483v1/diffjax_uw_solver_event_aware_1.svg)](https://arxiv.org/html/2611.35483v1/diffjax_uw_solver_event_aware_1.svg)

*论文图 1：从环境输入到标量目标的正反向流程与事件着陆及稀疏调度的实现位置（原论文 Figure 1）。*

图中上部从左至右依次为环境与源接收输入、射线束追踪、接收累加、接收场与传输损失以及标量目标，虚线箭头把标量目标的梯度送回环境。中部左侧画出声速折点穿越与海底反射的接受路径与试探路径，圆圈标出接触点并注明方向连续而曲率与波束状态跳变。右侧画出按块推进的波束扇、固定块重算与按距离筛选再按轮次累加的稀疏策略，强调反向重放同一活跃轮次以保证压力与梯度一致。

射线路径是全部灵敏度的骨架，其计算目标是在给定声速场中推进位置、慢度与走时，为波束扩展与接收贡献提供插值基线。记弧长为 \(s\)，位置为 \(\mathbf{x}\)，慢度为 \(\bm{\sigma}\)，声速为 \(c\)，源点处走时为零，初始慢度由发射方向与源点声速决定，控制方程为

\[\frac{d\mathbf{x}}{ds}=c\bm{\sigma},\qquad\frac{d\bm{\sigma}}{ds}=-\frac{\nabla c}{c^{2}},\qquad\frac{d\tau}{ds}=\frac{1}{c}.\]

该组方程的物理直觉是慢度沿负声速梯度偏转，声速越低走时累积越快，射线向低速区弯曲。极端情形下均匀介质退化为直线，声速梯度间断则需额外跳变，否则曲率突变无法由光滑积分捕捉。输出的位置与走时决定接收投影与相位，慢度决定反射与折点判断，其伴随向量在反向中逐块回传，把接收残差分配到声速、测深与海底参数。

### 接收投影与波束权重如何决定单个接收点的贡献

选定一条波束段后，接收点贡献取决于沿段投影与法向偏离两个几何量。沿段偏移决定在段起点与终点状态之间按比例插值波束宽度与走时，法向偏移决定高斯或帽形影响函数的权重，超出支撑则贡献为零。允许投影参数落在零到一之外对应外推，此时走时保持在端点，这种保守外推在稀疏调度中用深度界保留候选，避免漏掉边界附近的真实贡献。

下面的接收几何示意用一小段轨迹与浅蓝色支撑区讲清上述两个偏移，建议先找到深蓝色箭头表示的选定段与起终点，再看橙色接收点到段的垂向距离与沿段投影，最后注意虚线外延与零影响标记如何界定支撑边界，阅读时可对照影响函数截断的文字说明。

[![原论文 Figure 2：Receiver geometry for a selected beam segment.](https://arxiv.org/html/2611.35483v1/diffbeam_receiver_influence.svg)](https://arxiv.org/html/2611.35483v1/diffbeam_receiver_influence.svg)

*论文图 2：单段波束的沿段投影与法向偏离决定插值与权重的几何关系（原论文 Figure 2）。*

图中横轴为距离，纵轴为深度，浅蓝色条带为波束支撑，深蓝色实线为选定段并标出段长，灰色虚线为段外延。橙色圆点为接收点，沿段箭头与法向箭头分别标出两个偏移，超出段末的接收点以外延投影参与判断，远离条带的空心点标为零影响。该图说明权重随法向距离高斯衰减而相位随插值走时线性变化，支撑截断与外推共同决定稀疏累加的候选集合。

单个波束段在圆柱距离处的复贡献综合了几何扩展、发射角、段起点声速、累积反射幅度相位、焦散计数与走时相位。记柱面距离为 \(\varrho\)，发射角为 \(\alpha_{j}\)，段起点声速为 \(c_{i}\)，累积幅度为 \(|\mathcal{A}_{j}|\)，相位为 \(\phi_{j}\)，焦散计数为 \(K_{j}\)，法向权重为 \(\Phi\)，其合成形式为

\[\begin{gathered}p_{j}(R,z)=\varrho^{-1/2}a_{j}\Phi(n_{i})e^{i\phi_{j}}i^{K_{j}}e^{-i\omega\tau_{\ast}},\\ a_{j}=C_{\Phi}\sqrt{|\cos\alpha_{j}|}\sqrt{\frac{c_{i}}{|q_{g,\ast}|}}\,|\mathcal{A}_{j}|,\end{gathered}\]

该式的直觉是幅度随波束管宽度平方根反比衰减，相位随频率乘走时快速旋转，反射幅度相位与焦散计数叠加干涉形成影区与会聚区。极端情形下波束宽度趋零会使幅度发散，数值通过最小宽度下限压住奇异，但其导数在精确焦散点仍奇异，原文因此在导数校验中排除精确节点。最小宽度采用以国际单位数值为准的经验公式，缺失该约定曾使二维高斯束差异显著增大，说明宽度约定与轨迹同等重要。输出的复贡献按相干求和得复声压，按非相干按能量求和得平均声强，分别用于相干场校验与反演观测。

### 稀疏累加与分块伴随如何把反向内存控制在一块之内

稠密评估每段轨迹对全部接收深度的贡献会产生大量零权重中间量，反向更会保留它们。稀疏调度先按距离括定接收列，二维按距离、三维按方位弧，再按保守深度界保留候选并计入外推，按深度分组装入固定大小组别，分轮累加。每轨迹块含 64 步，每接收组含至多 32 个深度，轮容量按期望条目取 2 的幂次，容量只限每轮工作量而不截断声场。下表汇总了稀疏累加、免循环查找、整程序加速、编译缓存、宽带共享与方位分块的实测效果。

| Component | Implementation | Measured result |
| --- | --- | --- |
| Receiver accumulation | Sparse scheduler, Sec. III.3 | Evaluates 1–4% of the dense beam–receiver pairs. Maximum TL differences from an uncut reference are below 10−9 dB for Munk (999 hat beams) and Dickins (181 Gaussian beams). |
| Tabulated lookups | Loop-free sorted search | 10.9× speedup for GPU tracing relative to the same program with iterative binary search. |
| GPU execution | Full solver on the GPU | 1.0–10.8× speedup across tested forward schedules and gradients relative to the same JAX program on 16 CPU cores. |
| Compilation | Persistent compilation cache | Cold-start Munk solve reduced from 15.5 to 11.5 s. |
| Broadband prediction | One trajectory trace shared across frequencies | Ten frequencies evaluated at the cost of 2.0–2.5 single-frequency forward solves. |
| Three-dimensional kernels | Azimuthal blocking, Eq. (24) | A 40,000-node kernel computed on a GPU with 8 GB of memory. |

表中稀疏调度仅评估稠密配对的 1% 至 4%，与无截断参考的传输损失差异低于极小量级，免循环排序查找带来 10.9 倍追踪加速，宽带共享使 10 个频率的代价降至 2.0 倍至 2.5 倍单频求解。正演按块推进，遇全波束失活提前退出，编译迭代每次推进四步并用 CUDA 图降低开销，宽带共享轨迹仅支持正演。下面的四面板示意完整刻画了从距离括定到按轮累加的稀疏流程，建议按字母顺序观察距离列选择、深度界保留、分组打包与按轮求和 4 个步骤，并注意掩码填充与自定义伴随重放的标注。

[![原论文 Figure 3：Sparse beam–receiver accumulation. (a) Range brackets select receiver columns.](https://arxiv.org/html/2611.35483v1/sparse_accumulation_diagram.svg)](https://arxiv.org/html/2611.35483v1/sparse_accumulation_diagram.svg)

*论文图 3：按距离括列按深度定界分组打包再按轮累加的稀疏调度流程（原论文 Figure 3）。*

图中面板 a 用深蓝色段与绿色点标出距离括号与外推点，面板 b 用浅绿候选与白底跳过区分深度支撑并注明三维按方位弧括定，面板 c 用青色格与灰色掩码位示意固定大小分组，面板 d 用两轮分组累加到接收场并用橙色虚线标出自定义伴随重放同一活跃轮次。标量目标对环境参数的梯度需要把接收残差经轨迹步与发射映射回传，记发射映射为 \(\Psi\)，单步推进为 \(\mathcal{S}\)，标量目标为 \(\mathcal{J}\)，伴随向量为 \(\bm{\lambda}\)，前向按步推进而伴随按逆序回传，其参数梯度形式为

\[\nabla_{\bm{\theta}}\mathcal{J}=\left(\frac{\partial g}{\partial\bm{\theta}}\right)^{\!\mathsf{T}}+\sum_{k=1}^{N_{s}}\left(\frac{\partial\mathcal{S}}{\partial\bm{\theta}}\right)^{\!\mathsf{T}}\bm{\lambda}^{k}+\left(\frac{\partial\Psi}{\partial\bm{\theta}}\right)^{\!\mathsf{T}}\bm{\lambda}^{0}.\]

该式的统计直觉是单次反向即可得到标量目标对全部参数的梯度，计算量与正演同量级而与参数个数无关。极端情形下若离散选择切换，梯度在切换点跳变或无定义，固定事件序列假设失效，有限扰动检验即用于界定其线性范围。输出的梯度经方位分块求和保持块间干涉，大规模海底核通过固定全场并逐块微分在有限显存上完成数万节点核的计算，分块求和场与全扇区差异优于极小量级。

### 匹配输入下声场差异与正演代价的具体口径

#### 离散设置与匹配差异口径

评测公平性建立在匹配输入上，两套代码采用相同发射扇、张角、步长与海底面元，声速剖面与折点界面也保持一致。环境涵盖二维 Munk 与 Dickins、3 个三维情形与对应 Nx2D 近似，海底均按流体半空间处理，衰减以每波长分贝为单位，吸收在匹配比较中关闭。下表列出各情形的模式、频率、源深、张角、追踪扇与标称步长，是理解接收规模与耗时的前提。

| Case | Mode | f (Hz) | zs (m) | α (deg) | β (deg) | fan | ds (m) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Munk | 2-D, hat | 50 | 1000 | ±20.3 | – | 999 | 50 |
| Dickins | 2-D, Gaussian | 230 | 18 | ±45 | – | 4672 | 5 |
| Munk slice | 3-D, Gaussian | 50 | 1000 | ±20.3 | ±2 | 501×51 | 100 |
| Munk bump | 3-D, hat | 50 | 1000 | −14.66 to 20 | 0–360 | 200×143 | 100 |
| Double seamount | 3-D, Gaussian | 100 | 250 | ±80 | ±90 | 100×113 | 20 |
| Munk slice | Nx2D, Gaussian | 50 | 1000 | ±20.3 | – | 501 | 100 |
| Munk bump | Nx2D, hat | 50 | 1000 | −14.66 to 20 | – | 200 | 100 |
| Double seamount | Nx2D, Gaussian | 100 | 250 | ±80 | – | 100 | 20 |
| Inversion data | 3-D, incoherent | 100 | 250 | ±80 | ±90 | 200×226 | 10 |

表中二维 Munk 为 50 Hz 源深 1,000 m 共 999 个波束，三维双海山为 100 Hz 源深 250 m 共 100 × 113 个波束，反演数据扇更密并采用 10 m 步长。接收网格在二维为距离 0 km 至 100 km 共 1,001 列，Munk 深度至 5,000 m 共 501 层，三维大切片达 1,003,002 个接收点。在此离散下，下表给出照亮声场上的均方根差异、中位绝对差异与 1 dB 内占比，是主结果的核心证据。

| Case | Beams | Receivers | RMS (dB) | Median (dB) | ≤1 dB |
| --- | --- | --- | --- | --- | --- |
| Munk, 2-D, hat, 50 Hz | 999 | 501,501 | 0.51 | 0.023 | 99.4% |
| Dickins, 2-D, Gaussian, 230 Hz | 4,672 | 601,601 | 1.16 | 0.049 | 92.5% |
| Munk slice, 3-D, Gaussian | 25,551 | 1,003,002 | 0.11 | 0.006 | 99.8% |
| Munk bump, 3-D, hat | 28,600 | 36,036 | 0.26 | 0.003 | 99.6% |
| Double seamount, 3-D, Gaussian | 11,300 | 1,082,221 | 0.09 | 0.010 | 99.9% |

表中二维 Munk 与 Dickins 的均方根差异分别为 0.51 dB 与 1.16 dB，中位绝对差异仅 0.023 dB 与 0.049 dB，1 dB 内占比为 99.4% 与 92.5%，较大均方根来自表面到达与干涉零点等局部残差。3 个三维情形的均方根差异为 0.11 dB、0.26 dB 与 0.09 dB，占比均不低于 99.6%，最大网格含约 1,100,000 个接收点。本文未安排人工听测，差异均为数值传输损失差异。发射扇加密试验显示各自场随波束数持续变化，而两求解器在相同扇下差异稳定，说明一致性是在固定离散下的实现一致而非收敛到稳定场。原文 Table 4 进一步报告 Nx2D 在匹配数值约定与海底离散后差异明显下降，平坦切片降至 0.11 dB，而双海山全扇仍受跨方位反射规则影响，参考 Nx2D 与全三维差异达 4 dB 量级。

#### 剖线细节与正演耗时

下面的距离剖线把二维 Dickins 的差异定位到具体深度与距离，建议先看横轴 0 km 至 100 km 与纵轴传输损失的对应关系，再对比虚线本工作与实线参考在 3 个深度的重合程度，最后读每面板标注的中位差异与 1 dB 内占比，判断残差是全局偏置还是局部干涉所致。

[![原论文 Figure 6：Dickins range profiles at 20, 250, and 1000 m: DART (dashed) and BELLHOP (solid).](https://arxiv.org/html/2611.35483v1/fid_dickins_slices.svg)](https://arxiv.org/html/2611.35483v1/fid_dickins_slices.svg)

*论文图 6：三个深度上本工作与参考的传输损失距离剖线及差异统计（原论文 Figure 6）。*

图中三行分别对应 20 m、250 m 与 1,000 m 深度，横轴均为距离，纵轴均为传输损失，两条曲线在大部分距离上重合，仅在 60 km 附近表层与 20 km 附近深层出现可见偏离。面板标注的中位差异为 0.25 dB、0.04 dB 与 0.06 dB，占比为 61%、94% 与 90%，与主表一致。正演耗时方面，Munk 在 GPU 上为 0.65 s 对单核参考 1.14 s，Dickins 为 10.8 s 对 7.6 s，三维大切片与双海山分别快 5.7 倍与 10.6 倍，较小三维网格慢 1.4 倍，梯度代价为 3.3 倍至 5.9 倍正演求解，未胜出的二维与小三维情形说明加速比与规模强相关。

### 灵敏度核的线性范围与合成反演的参数恢复

#### 海底与声速核及其线性范围

灵敏度核把窗口平均相干强度的传输损失对每个环境参数求导，取值即单位参数变化引起的分贝变化，有限扰动通过重算场检验一阶预测的可用距离。双海山在 400 m 深度取阴影窗与开阔水窗各 9 × 11 个接收点，对 40,000 个海底深度求核并按 14 个方位块计算，每核耗时 30 s 至 60 s。阴影窗峰值达每米 0.36 dB 且位于背源侧翼，开阔水窗峰值约三分之一并沿触底路径分布，代表性步长下与中心差分相对一致达 \(10^{-8}\) 至 \(10^{-7}\) 量级。

高斯型海底扰动检验显示阴影窗正负 1 m 内一阶预测误差在 8% 以内，3 m 至 10 m 时升至 12% 至 53%，30 m 下陷趋于饱和，开阔水窗预测不足 0.015 dB 而重算达 0.4 dB。Munk 切片声速核在 3.4 km 至 3.8 km 下转折点最强，整体平移仅每米每秒 0.15 dB，高斯声速异常甚至使重算方向与局部预测相反。下表给出合成反演的六参数先验均值、标准差、真值与边界，是理解参数可辨识性的前提。

|  | s1 | s2 | c0 (m s-1) | g (s-1) | cp (m s-1) | αp (dB/λ) |
| --- | --- | --- | --- | --- | --- | --- |
| Prior mean | 1.00 | 1.00 | 1500 | 0 | 1650 | 0.50 |
| Prior s.d. | 0.15 | 0.15 | 5 | 0.02 | 75 | 0.25 |
| Truth | 0.85 | 1.12 | 1494 | 0.017 | 1720 | 0.30 |
| Bounds | 0.3–1.7 | 0.3–1.7 | 1460–1540 | ±0.05 | 1550–1950 | 0.02–1.5 |

从先验与真值的关系看，地形尺度与海底声速真值均偏离先验均值约 1 倍先验标准差以内，而表层声速与梯度真值接近先验中心，说明反演需在弱偏置下分辨小幅环境差异。边界对地形尺度与衰减约束较宽，对表层声速与海底声速约束相对紧致，这决定了不同参数在优化中的可动范围。结合后文失配下降与区间覆盖结果，该表为判断何者易被声场约束、何者长期欠定提供了基准。

#### 六参数合成反演与模型误差修正

表中地形尺度先验为 1.00 加减 0.15，真值为 0.85 与 1.12，表层声速先验为 1,500 m s-1 加减 5 m s-1，真值为 1,494 m s-1，海底声速与衰减亦有明确边界。观测为 100 Hz 非相干传输损失加 1 dB 高斯噪声，在正负 90 度内 13 个方位、3 个深度与 29 个距离上筛选约 790 个接收点，粗扇与匹配扇分别用 100 × 113 与 200 × 226 个波束计算六列雅可比，耗时 16 s 与 74 s。声速列在面元边缘处一致性有限，粗扇个别方位因舍入改变反射面元。

以先验归一化坐标最小化柯西稳健目标加二次正则，有阻尼高斯牛顿经 4 次接受步把中位失配从 1.12 dB 降至 0.71 dB，接近纯噪声 0.67 dB，全场 163,000 个接收点的中位误差从 0.96 dB 降至 0.18 dB，再以粗估计初始化匹配模型降至 0.03 dB 且 97.8% 在 1 dB 内。5 个参数落在真值 0.3 倍先验标准差内而表层声速未被分辨，仅用独立误差的 2 倍局部区间只能覆盖 2 至 4 个真值，计入 48 组先验抽样的模型误差均值与协方差后粗模型 5 个参数落在 2 倍区间内而声速梯度仍偏 2.7 倍，说明场拟合先于参数完全恢复。

### 假设边界、复现前提与工程选型建议

结论成立依赖若干明确假设，三维仅支持随深度变化的声速剖面，海底按流体半空间处理，弹性与横向声速变化不在公式与校验范围内。最小波束宽度、三维列旋转、反射法线投影等数值约定必须与参考一致才能复现分贝级一致，改变任一约定即可引入数分贝残差。局部导数固定事件序列与支撑选择，跨越折点相切、海底面元切换或相干零点时一阶预测迅速失效，需对每个窗口做有限扰动检验。

所有反演基于合成 BELLHOP3D 观测加高斯噪声，未与水听器实测对比，真实海洋内波、粗糙散射与时变声速的影响未经验证。粗到精的场误差可大幅下降，但表层声速与声速梯度仍难分辨，局部协方差只描述拟合点曲率，不能代表多峰后验或标定覆盖，不计模型误差会低估不确定性。双精度在便携 GPU 上仅为单精度的六十 1/4，边界伴随随波束与节点乘积增长，大核需方位分块才能装入有限显存。

复现核对需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文仅说明数据可向通信作者合理索取，基准环境为规定解析基准与合成观测，未给出可直接运行的代码仓库、预训练权重下载或一键复现脚本，本次亦未收到可用资源绑定，因此应视为代码与系统当前不可直接运行。复现应锁定声学工具箱 2026 年 8 月 29 日版本、编译选项、JAX 与 CUDA 版本、双精度与步长扇设置，并排除编译时间统计口径差异。

工程选型上，相干场对发射扇与面元几何敏感，定量对比宜用非相干或窗口平均量并先做扇加密试验。解释性制图可用海底核定位背源侧翼与触底路径，反演宜从粗扇稳健拟合起步再初始化精细模型，并用先验抽样估计模型误差协方差。本文无试听演示页，读者可对照原文距离剖线与三维阴影图观察影区填充与零点敏感现象，不宜臆测听感。未来可探索光滑环境表示、三维 Cerveny 束与弹性海底，并以实测数据校准后验覆盖。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与编码码率，声学频率为 50 Hz、100 Hz 与 230 Hz，标称步长为 5 m、10 m、20 m、50 m 与 100 m，接收网格按距离与深度或方位划分，未披露前瞻延迟与 RTF。
- **训练与评测数据**：无神经网络训练阶段，评测采用 Munk 声速剖面、Dickins 海山、Munk 切片、Munk 凸起与双海山基准环境及合成 BELLHOP 与 BELLHOP3D 声场，观测为加 1 dB 高斯噪声的合成传输损失。
- **算力与训练耗时**：求解器在 8 GB NVIDIA RTX 2000 Ada 便携 GPU 上以双精度运行，驱动 573.24，WSL2，JAX 0.11.2，CUDA 12.8，反演与参考运行使用 Intel Core Ultra 7 165H，参考代码以 GNU Fortran 13.3.0 单核编译运行。
- **核心超参数与配置**：无学习率与批大小，每轨迹块含 64 步，每接收组至多 32 个深度，轮容量取 2 的幂次，反演采用有界阻尼高斯牛顿，柯西尺度 1 dB，观测标准差 1 dB，先验归一化坐标加二次正则。
- **推理速度与部署开销**：二维 Munk 正演 0.65 s 对单核参考 1.14 s，三维大切片与双海山分别快 5.7 倍与 10.6 倍，梯度代价为 3.3 倍至 5.9 倍正演求解，10 个频率共享轨迹代价为 2.0 倍至 2.5 倍单频求解，大核需方位分块以适配显存。
- **开源产物与协议状态**：原文仅说明数据可向通信作者合理索取，未给出可直接运行的代码仓库与权重下载，本次亦未收到可用资源绑定，应视为代码与系统当前不可直接运行。
- **附录与补充材料要点**：原文未披露独立附录，关键数值约定、反射规则、宽度下限、稀疏调度与分块求导细节均在正文第二至第四节，失效模式与未验证范围在结论中说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.35483v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：五组匹配输入下二维差异0.51与1.16dB、三维0.09至0.26dB且1dB以内占比均超92.5%的大规模受照统计。

- 核心优势：25921地形节点梯度仅相当于5.9次前向求解，正反向导数一致至1.7×10⁻¹³并经中心差分独立核验。

- 核心优势：在JAX上实现二维与三维可微波束求解并做稀疏累加定制伴随与方位分块，保留块间干涉且仅算1%至4%稠密对。

- 主要短板：验证仅用合成观测未与水听器实测对比，且假设流体海底与仅随深度变化剖面限制外推应用。

- 主要短板：导数仅在固定事件序列局部线性成立，开阔水窗与声速结点切向射线处一阶预测会失效或反向。

- 主要短板：未提供代码仓库、权重与数据集下载链接，数据仅可向通讯作者索取而无可验证官方URL。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
