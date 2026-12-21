---
title: "A Competitive Mean Absolute Error Does Not Demonstrate Localization: Control Protocol and Benchmarks for Sensor-Agnostic Underwater Acoustic Localization With Prior-Data Fitted Networks"
date: 2026-12-21
draft: false
tags: [声源追踪, 基准设计, 基准测试, 模型评估, 注意力机制]
categories: [论文速递]
description: "论文指出竞争性的平均绝对误差不能证明水声模型真的使用声学信号，提出输入扰动、撤去重复轨迹重训与分区留出基准，并用带空间前端和掩码联合读出的先验数据拟合网络证明声学依赖、次序不变性及对新布放和新环境的泛化，但其证据仍局限于模拟声道、缺少阵元间到达时差，且深水误差高于最强循环模型、真实海试与部署代价尚未验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.31029"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "竞争性平均绝对误差不能证明定位：水声传感器无关定位的控制协议与先验数据拟合网络基准"
paper_digest_original_title: "A Competitive Mean Absolute Error Does Not Demonstrate Localization: Control Protocol and Benchmarks for Sensor-Agnostic Underwater Acoustic Localization With Prior-Data Fitted Networks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.31029v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.31029v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.31029v1.pdf"
paper_digest_version_manifest_sha256: "9f48a99abb28c5996d6a7c5ab1472355def3dc390b3314fde02ab9b43fc8492b"
paper_digest_primary_task: "声源追踪"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.source-tracking","label":"声源追踪"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"method","id":"method.attention","label":"注意力机制"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文指出竞争性的平均绝对误差不能证明水声模型真的使用声学信号，提出输入扰动、撤去重复轨迹重训与分区留出基准，并用带空间前端和掩码联合读出的先验数据拟合网络证明声学依赖、次序不变性及对新布放和新环境的泛化，但其证据仍局限于模拟声道、缺少阵元间到达时差，且深水误差高于最强循环模型、真实海试与部署代价尚未验证。"
paper_digest_reader_sections: [{"heading":"被动水声定位为何会被轨迹捷径而非声学误差左右","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把布放视作任务：上下文条件与 PFN 的联合掩码读出","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"空间前端如何解除水听器数量与次序约束并贯穿一次前向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"评测协议与输入侧、数据侧控制如何识别捷径","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"B1 与 B2 上区域误差、深度反转及泛化代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"诊断曲线显示传感器缺失、定位点稀疏与目标漂移下的边界","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"空间前端消融：前三个部件必要，池化方式取决于上下文形状","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论的适用边界、复现前提与工程选型","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Information Processing and Telecommunications Center, ETSI Telecomunicación, Universidad Politécnica de"],"name":"Fernando Fernández Salvador"},{"affiliations":["Autonomous Learning Robots, Karlsruhe Institute of Technology, Karlsruhe, Germany"],"name":"Philipp Dahlinger"},{"affiliations":["Information Processing and Telecommunications Center, ETSI Telecomunicación, Universidad Politécnica de"],"name":"Juan Parras"},{"affiliations":["Autonomous Learning Robots, Karlsruhe Institute of Technology, Karlsruhe, Germany"],"name":"Gerhard Neumann"}]
paper_digest_abstract_sha256: "85b81d57ff3587f8d2ff7f7c46a1b2486f294ed6681669c6aa5b81f04b6102f1"
paper_digest_sidecars: {"citation.bib":{"sha256":"69b8c65094205d06eeb2a0f392899e3047c3f440750e641c7d9b6343ac79d454","url":"/audio-research-portal/client/papers/2026-12-21/2612-31029/citation.bib"},"citation.json":{"sha256":"be55d555b92f6224c8ee524ce28a2d3ddd527b1e3066602d47ca9f63775f125c","url":"/audio-research-portal/client/papers/2026-12-21/2612-31029/citation.json"},"citation.ris":{"sha256":"b833170c9170387d61ed0f88160839d513367f8ceb6b4f408f5ed0dbfa9f577a","url":"/audio-research-portal/client/papers/2026-12-21/2612-31029/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3632e17604006f7803a8001a52d854f2710ba913a64802c23e6e45e22a1e7530","url":"/audio-research-portal/client/papers/2026-12-21/2612-31029/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "fbb22ef89506a9d6c400638cbff05bb7741c4f5a73b9ca971e2adf7246af3b11"
paper_digest_api_reader_plan_sha256: "daf8ac416fa1fb72ae3dbdabbb7e9f236809f8aa0617b206a1936acbeb927a5a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3790f1ed8553643f5e0f49eff29302b54a44889f50586be5c4089699a43e665b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7538d9b0ec5beb56384c42d6a99d9821b671a42e6cde4c37bf17fcdab7a7a0ee"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1fefac95506482a8caf31ad51ef6b02c4fbe5228d0577dc42eab5e708173f05f"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "82546ef025e11990520561b0ab1b479d4a455f28152a1bce433ed5202328e8eb"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 竞争性平均绝对误差不能证明定位：水声传感器无关定位的控制协议与先验数据拟合网络基准

> 英文题目：*[A Competitive Mean Absolute Error Does Not Demonstrate Localization: Control Protocol and Benchmarks for Sensor-Agnostic Underwater Acoustic Localization With Prior-Data Fitted Networks](https://arxiv.org/abs/2612.31029v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源追踪](/audio-research-portal/papers/?concept=task.source-tracking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.4/10 | 实验充分 7.5/10 | 清晰度 8.0/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Fernando Fernández Salvador：Information Processing and Telecommunications Center, ETSI Telecomunicación, Universidad Politécnica de
- Philipp Dahlinger：Autonomous Learning Robots, Karlsruhe Institute of Technology, Karlsruhe, Germany
- Juan Parras：Information Processing and Telecommunications Center, ETSI Telecomunicación, Universidad Politécnica de
- Gerhard Neumann：Autonomous Learning Robots, Karlsruhe Institute of Technology, Karlsruhe, Germany

## 📌 核心摘要

**问题与瓶颈：** 被动水声定位只利用水听器接收声源发出的声音来估计其位置，不主动发射询问信号或依赖应答器；现场阵列的布局和数量会随部署而变。已有学习式方法主要报告平均绝对误差（MAE，单位 m，越低越好），但模拟器允许模型靠重复轨迹或从上下文延续轨迹取得低误差，而不读取声学。常规神经过程（Neural Processes）还把固定数量的水听器测量拼成一个定长输入，换布局或编号便无法直接使用。

**核心思路与方法架构：** 论文用输入侧控制检验噪声、置零和顺序扰动后的误差比，再用撤掉跨部署重复轨迹后的重训 A/B 排除单纯的分布外解释。空间前端把每个水听器的声学切片单独投影为词元，加入以米计的绝对位置傅里叶编码，经跨水听器注意力和注意力池化得到与顺序无关、维度不随水听器数变化的表示。Prior-Data Fitted Network（PFN）将上下文词元与目标词元放入同一个 6 层 Transformer，用掩码阻止目标查询其他目标，单次前向给出预测分布。模型在两种上下文制度下训练：前缀制度取同一轨迹开头，校准制度取同部署另一条轨迹；推理时不更新参数。

**关键实验与核心代价：** 在故意让各部署共享轨迹的开发集诊断中，S-AttnCNP 的 MAE 为 20.99 ± 0.43 m，低于 RecCNP 的 23.25 ± 1.61 m；原文称二者相差约 11%，这是以较低的 S-AttnCNP 为基数（即 RecCNP 的 23.25 m 相对 20.99 m 高出约 11%，并非以 RecCNP 为基线的降幅）。但前者的噪声比 23.60、顺序比 1.00，后者的噪声比 1.01、顺序比 10.41，说明相近误差可来自相反机制。加入空间前端后，循环模型 S-RecCNP 的误差降至 13.98 ± 1.19 m，低于 RecCNP 的 23.25 ± 1.61 m，原文报告降幅约 40%，但顺序比仍为 9.93。消融中完整空间前端为 20.99 ± 0.43 m，去掉逐传感器词元化、绝对位置编码和跨传感器注意力后分别升至 107.83 ± 2.96 m、170.08 ± 6.95 m 和 64.82 ± 1.01 m，换成均值池化则为 20.76 ± 0.67 m，落在种子波动内。在留出部署的插值/外推基准 B1 上，PFN 的 MAE 为 22.66 ± 0.64 m，低于 S-RecCNP 的 24.29 ± 2.28 m，差距仍在后者种子波动内，顺序比为 1.00 对 6.43；按水域环境留出的 B2 前缀制度中，PFN 的 25.55 ± 0.17 m 高于 S-RecCNP 的 25.04 ± 1.42 m 且二者相近，而浅水区 PFN 的 20.58 m 低于 S-RecCNP 的 23.46 m，深水区反转为 30.26 m 高于 26.52 m，汇总值掩盖了交叉。B2 校准制度下 PFN 为 20.06 ± 0.82 m，低于 S-AttnCNP 的 25.89 ± 0.71 m；潜在变量模型因后验到先验的推断差距而变差。数据侧控制的主要代价是每个模型额外重训一次；输入侧控制冻结模型，仅在同一轨迹与上下文上扰动后重算 MAE，PFN 推理也为单次前向且不更新参数。

**适用边界与深读导览：** 全部结果来自仿真信道，且每个水听器记录以其自身直达波对齐，传感器间到达时差并未保留，因此这里的“使用声学”指的是利用各传感器的幅度与多径结构，而非经典时差三角定位。水听器位置在基准中已知，阵列校准误差与实测数据尚未覆盖；循环模型对上下文时间顺序的依赖还预期在源运动偏离训练轨迹时退化，潜在变量在上下文不能确定轨迹时表现欠佳。PFN 相对最强循环模型的优势主要在于不依赖上下文顺序，并不表现为总体 MAE 的稳定领先。深读时可先核对控制协议与基准留出逻辑，再看消融、深浅水交叉和潜在变量负结果，避免只用汇总 MAE 判断机制。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/FernandoFS96/sensor-agnostic-localization> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 被动水声定位为何会被轨迹捷径而非声学误差左右

自主水下航行器或岸基站点在没有卫星定位时，需要仅靠被动接收声信号确定声源位置；系统依赖声源自身发声，无需询问信号或应答器回复。经典阵列处理假定水听器位置与阵列几何已知且固定，而实际布放中水听器会漂移、回收并在不同构型中重新下放，每次布放都形成一套新传感器布局。把全部水听器记录按固定数量和固定编号拼接的监督模型会绑定这一布局；水听器数量或次序改变时，输入对应关系随之改变。

神经过程把每次布放视作一个任务：先用一段时间内已测得的声源位置作上下文，再对后续未标注点作预测，因此原则上可迁移到未见布放。验证的关键在于区分声学定位与捷径。一个模型即使完全不用声学记录，也可能从上下文的已知位置外推整条轨迹，或认出所有布放共享的轨迹；这两种捷径都能压低留出集上的平均绝对误差（MAE），而同一模拟器产生的留出集仍保留捷径。保持竞争性的 MAE 因此需要配合直接检查：扰动声学输入，并在撤去可记忆轨迹后重训，观察误差由什么支撑。

任务的空间形态可由一次布放中的阵列与源轨迹说明：阵列位置在布放之间改变，每个布放还有自己的源运动路径；任务要求模型从声学信息定位，记住固定几何或单一路径难以迁移。

![原论文 Figure 3：The task. (a) Four deployments drawn from one of the datasets, on shared axes: both the array…](/audio-research-portal/images/papers/2612.31029/figure-3-676ec6a1ccb89e9a.png)

*论文图 3：随布放变化的十个水听器组成的阵列与各自源轨迹，右部突出单条 50 点样条（原论文 Figure 3）。*

图中每个布放用橙色水听器点位和蓝色源轨迹表示；右侧进一步把一条轨迹按 50 个采样点展开，并叠放来自 6 个布放的轨迹作对照。轨迹是穿过随机路点的三次 Hermite 样条，刻意做得曲折，使单凭少量已知点外推后续位置与读取声学信息成为两种不同的解法。

### 把布放视作任务：上下文条件与 PFN 的联合掩码读出

形式化地说，一个布放是一套水听器布置、所在环境及其中声源轨迹的集合。上下文集合 \(\mathcal C=\{(x_i,y_i)\}\)含声学特征 \(x_i\) 与该点已知源位置 \(y_i\)，目标集合 \(\mathcal T=\{x_j\}\) 只含待预测点的声学特征，模型要给出相应位置。所有确定性模型都在模拟器抽出的布放任务上最大化目标位置在给定上下文下的预测对数似然；潜变量模型再加一项 KL 正则。这里的工作方式是在当前输入内通过注意力从上下文读取条件，无需先从训练集检索相似轨迹再与当前记录融合。

每个声学样本由 10 个水听器各 201 个频域采样组成，频率覆盖 10–20 kHz、间隔 50 Hz，信噪比为 10 dB，合并后每点 2,010 维。每个水听器的记录以其自身直达声到达为参考，因此保留了各传感器的幅度与多径结构；传感器之间的到达时差则被对齐消去。后文的声学依赖因而指幅度与多径信息，经典三角定位所用的阵元间到达时差另属一类信号。

先验数据拟合网络（PFN）把上下文与目标放进同一序列，由一个变换器一次读出全部目标。

![原论文 Figure 1：The PFN’s joint readout. (a) Points 1-3 are context and points 4-5 targets.](/audio-research-portal/images/papers/2612.31029/figure-1-81e75a9604d8f650.png)

*论文图 1：PFN 联合读出结构：上下文与目标标记同入变换器，目标只可见上下文键（原论文 Figure 1）。*

图左侧给出一般的 3 个上下文标记与 2 个目标标记示例：上下文标记 \(c_i\) 把声学嵌入与已知位置嵌入相加，目标标记则把声学嵌入与一个可学习向量相加；高斯预测头只读目标标记。右侧掩码作用于键：查询可以读取上下文键，目标键在掩码中关闭，目标对自身也关闭。上下文之间可双向交互，每个目标独立地从上下文得到预测，目标之间保持信息隔离。实际评测序列是 10 个上下文加 40 个目标，PFN 含 6 个变换器块。

### 空间前端如何解除水听器数量与次序约束并贯穿一次前向

平面神经过程把 \(S\) 个水听器的声学轨迹直接拼成固定向量，绑定传感器数量和排列。空间前端作了四项替换：每个水听器经同一个共享投影形成独立标记；给标记加入以米为单位的水听器绝对位置傅里叶编码；让传感器标记之间做跨传感器注意力；最后用注意力池化汇成一个与排列无关、维数不随 \(S\) 改变的向量交给原解码器。绝对位置信息告诉网络每条记录在何处获得。该前端由所有带空间前缀的模型和 PFN 共用。

拼接位置编码与声学切片时，两者的尺度相差约两个数量级，标准差约为 \(5\times10^{-3}\) 与 0.7；直接相加时位置特征会压过声学特征，模型甚至退化为预测常量。作者只用训练集估计一个全局声学标准差来缩放声学部分，从而保留不同水听器之间的幅度比；逐传感器层归一化会抹去这种跨传感器比例，因此采用全局缩放。

把一次包含 50 个点的行程走完，端到端形状可这样追踪：任一源点送入 10 个水听器各 201 个频域值，即一个 10×201 的声学切片；共享投影把它变为 10 个传感器标记，每个再与三维水听器位置 \(\mathbf p_s\in\mathbb{R}^3\) 的傅里叶编码相加，经跨传感器注意力和池化得到一个 \(d\) 维声学向量。50 个源点各形成一个 \(d\) 维向量；其中 10 个上下文点再与已知源位置嵌入相加，40 个目标点与可学习向量相加，组成长度 50 的序列。6 块变换器在掩码下一次输出 40 个预测分布；投影宽度 \(d\) 的具体数值原文未披露。

评测常用两种语境。前缀语境取同一行程前 10 点作上下文、后 40 点作目标；校准语境取同一布放中另一条行程作上下文，目标自身路径作为独立参考。循环模型只在前缀语境训练，PFN 与 S-AttnCNP 两种都训练。训练时的似然目标可并行计算；对潜变量模型，训练可用含目标位置的后验潜变量作教师强制式输入，测试只给仅看上下文的先验潜变量，两个阶段的信息集不同。推理一次前向输出，无需逐点自回归，也不把已预测目标喂回输入；对 PFN，掩码还保证各目标相互独立。硬件、实时率与端到端时延原文未披露。

### 评测协议与输入侧、数据侧控制如何识别捷径

#### 评测公平性

模型在每套数据上分别从头训练，验证布放选检查点，训练与测试布放互斥；B1 只改变水听器布局而固定声学信道，B2 只改变传播环境而固定阵列，因此一次只检验一个因子。每个留出布放抽 6 条行程，取前 10 个已知位置为上下文、后 40 点为预测目标，误差以米计且越低越好；总体与各区域误差都报告。开发集每次评测更换行程，在 3 个训练种子和 3 个评测种子上共得 \(n=9\) 次评测；B1、B2 固定行程，只对 3 个训练种子取均值与离散度。验证与测试两半合并计分，单用测试半区时误差变化不超过 0.3 m。

三套数据家族的布放数、轨迹数及留出因子如下；表中每点特征列保留原文的 2010 写法，每布放轨迹列说明每条布放含多少条源轨迹。

| Family | Used for | Deploy. | Traj./d. | Feat. | Held out |
| --- | --- | --- | --- | --- | --- |
| random_task shared | development: controls, ablation | 200 | 400 | 2010 | layout |
| random_task distinct | development: A/B second arm | 200 | 400 | 2010 | layout |
| pfn10kd | B1 | 10 000 | 3 | 2010 | layout, at scale |
| pathD | B2 | 4 000 | 6 | 2010 | environment (pinned array) |

共享变体让开发集所有布放复用同一组 400 条轨迹，专门保留可被记忆的捷径；独立变体让每个布放拥有自己的 400 条轨迹。B1 用 10,000 个布放检验新布局，B2 用 4,000 个布放检验新环境并固定阵列。表中 2010 对应每点 201 个频域记录与 10 个水听器，正文按 2,010 维表述。

#### 输入与次序控制

输入侧控制把目标点的声学特征替换为同总体标准差的随机扰动或置零，上下文及其声学、位置保持不变；次序控制随机打乱行程点的输入次序。比值定义为受扰后的 MAE 除以原 MAE，两者单位相同，故比值为无量纲。原文规定：比值等于 1.0 表示改变该输入对预测的作用可忽略；比值接近 1 表示模型基本未利用该输入，高于 1 表示模型使用了该输入。数值大小还与分布偏移程度有关，受扰输入可能超出训练分布，受扰误差甚至可能超过常量预测。

共享开发集上，S-AttnCNP 的 MAE 为 20.99±0.43 m，RecCNP 为 23.25±1.61 m，二者相差约 11%；S-AttnCNP 加噪比值为 23.60、次序比值为 1.00，RecCNP 加噪与置零比值均约 1.01、次序比值为 10.41。相近 MAE 下出现相反机制，单看 MAE 需要配合控制才能区分。

#### 撤去重复轨迹的对照实验

数据侧对照回应“扰动只测分布外稳健性” 的质疑：保持布放数、布局种子、划分和训练配方不变，只把共享轨迹改成每布放自有轨迹并重新训练。若模型靠声学，两个分支应相近；若靠记忆路径，撤去重复路径后会变差。结果如下。

| Model | Trajectories | MAE [m] | interp. | extrap. | noise | order |
| --- | --- | --- | --- | --- | --- | --- |
| S-AttnCNP | shared | 20.99 ± 0.43 | 18.56 | 23.41 | 23.60 | 1.00 |
|  | own | 20.31 ± 0.68 | 18.82 | 21.81 | 22.82 | 1.00 |
| RecCNP | shared | 23.25 ± 1.61 | 23.15 | 23.36 | 1.01 | 10.41 |
|  | own | 53.90 ± 3.89 | 55.41 | 52.39 | 1.06 | 4.57 |
| S-RecCNP | shared | 13.98 ± 1.19 | 12.26 | 15.71 | 23.31 | 9.93 |
|  | own | 14.02 ± 1.61 | 12.87 | 15.18 | 23.58 | 9.75 |

S-AttnCNP 从 20.99 m 变为 20.31 m，差异在种子波动内，说明它对共享路径依赖较少；RecCNP 从 23.25 m 增至 53.90 m，且噪声比值仍约 1，说明它失去可认路径后仍主要依赖轨迹外推，声学使用有限；S-RecCNP 从 13.98 m 变为 14.02 m，表面稳定，但次序比值在共享与自有两臂分别为 9.93 与 9.75，说明其部分精度来自上下文顺序外推。声学控制、数据控制与次序控制合看，才能区分这些机制。

### B1 与 B2 上区域误差、深度反转及泛化代价

在 B1 上，所有带空间前端的模型都使用声学；S-RecCNP 的加噪比值为 11.96，打乱次序比值为 6.43，即误差增加约 543%，而 PFN 的加噪比值为 15.36、次序比值为 1.00，次序无关由集合编码从结构上保证。前缀语境训练时，PFN 的 22.66±0.64 m 与 S-RecCNP 的 24.29±2.28 m 在种子波动内接近；校准语境训练使 PFN 降至 19.63±0.46 m，同期 S-AttnCNP 为 28.47±0.91 m，PFN 低约 31%。

B2 中前缀语境下 PFN 为 25.55±0.17 m，S-RecCNP 为 25.04±1.42 m，总体只差约半米且在 S-RecCNP 的种子离散内；按水深拆开后发生交叉：浅水 PFN 20.58 m 优于 S-RecCNP 23.46 m，深水 PFN 30.26 m 劣于 S-RecCNP 26.52 m。PFN 从浅到深的误差倍数为 1.47 倍，S-RecCNP 为 1.13 倍；校准语境把 PFN 总体降到 20.06±0.82 m、深度倍数降到 1.30 倍，并比同语境的 S-AttnCNP 的 25.89±0.71 m 低约 23%。总体列按全部留出布放汇总；原文未给出各区部署数，浅区与深区的等权宏平均属于另一种统计量，区域并报时需按留出权重理解总体。

PFN 相对 S-AttnCNP 的优势可归到联合读出：二者共用空间前端、数据、划分和训练配方，都由完整变换器块构成，PFN 参数量 122 万，仅比 S-AttnCNP 的 112 万高 9%，容量接近。

柱图把两套基准、两种语境与三个模型并排展示，便于看到校准语境的作用及各模型覆盖情况。

![原论文 Figure 6：B1 and B2 for models trained in each context regime, all evaluated with a prefix context.](/audio-research-portal/images/papers/2612.31029/figure-5-93368c5ea1728ea7.png)

*论文图 5：B1 与 B2 上各模型在前缀、校准两种训练语境下的区域平均绝对误差（原论文 Figure 6）。*

两面板纵轴均为区域 MAE，单位米，越低越好；B1、B2 中 PFN 与 S-AttnCNP 的蓝色前缀柱都高于橙色校准柱，且 B2 降幅更大，而 S-RecCNP 只显示前缀柱，因为原表仅报告其前缀语境结果。柱上数字取一位小数，与正文及原表的 2 位小数说明相互补充，舍入差按同一结果理解。

### 诊断曲线显示传感器缺失、定位点稀疏与目标漂移下的边界

为观察误差在何种运行条件下恶化，作者在 B1 前缀语境下改变阵列、上下文和目标位置，模型保持不变。四组曲线分别是水听器缺失、上下文已知位置数、阵列到最近训练阵列的距离以及目标在上下文之后的漂移。

![原论文 Figure D.7：Figure D.7: B1 diagnostics, prefix regime: (a) hydrophones removed from the ten-element array,…](/audio-research-portal/images/papers/2612.31029/figure-6-17ab865ca9876bff.png)

*论文图 6：B1 前缀语境下的水听器缺失、上下文点稀疏、阵列位移与目标漂移四条诊断曲线（原论文 Figure D.7）。*

四个面板的横轴分别是缺失水听器数、上下文中位置点数、到最近训练阵列中心的距离（米）以及目标距上下文的点数分段；纵轴均为 MAE（米），越低越好，误差棒为标准差。四个模型由线型与颜色区分，条件都是同一 B1 前缀语境。

水听器缺失面板中，缺失 0 到 6 个时所有曲线仍给出位置；前 1–2 个缺失时误差上升较缓，超过 4 个后明显变陡。PFN 从完整阵列到缺失 6 个时误差增至 3 倍以上，而 S-RecCNP 相对增幅最小。上下文定位点从 10 减到 1 时每个模型都变差；原文报告 PFN 相对 S-RecCNP 的优势在单点时最大，在 5 点时 S-RecCNP 略优，而 PFN 相对 S-AttnCNP 的优势变化不大。

阵列位移面板按到最近训练阵列中心的距离分成 8 个分位区间，所有模型的误差随距离上升，且大部分增幅落在最远的三分之一。漂移面板把上下文后的目标每 10 点分一组；两个循环模型只在离上下文最近的 1–10 点组领先，之后 PFN 更稳，S-RecLNP 到最后一组时误差约增至 9 倍。这与循环模型依赖上下文次序、从末几个已知位置外推路径的机制一致；短程优势与长程泛化是两个问题。

### 空间前端消融：前三个部件必要，池化方式取决于上下文形状

#### 空间部件消融

消融在共享开发集的 S-AttnCNP 上进行，划分与前一组控制相同，\(n=9\)。共享变体保留重复轨迹，可能让某些消融受益，因此结果对应这一条件。

| Variant | MAE [m] | interp. | extrap. | n |
| --- | --- | --- | --- | --- |
| full | 20.99 ± 0.43 | 18.56 | 23.41 | 9 |
| no tokenize | 107.83 ± 2.96 | 103.28 | 112.38 | 9 |
| no position | 170.08 ± 6.95 | 175.68 | 164.49 | 9 |
| no attention | 64.82 ± 1.01 | 63.29 | 66.35 | 9 |
| mean pool | 20.76 ± 0.67 | 18.28 | 23.23 | 9 |

完整前端 MAE 为 20.99±0.43 m。去掉逐传感器标记化后升至 107.83±2.96 m，约为 5 倍；去掉绝对位置傅里叶编码升至 170.08±6.95 m，约为 8 倍；去掉跨传感器注意力升至 64.82±1.01 m，约为 3 倍；仅把注意力池化换成均值池化时为 20.76±0.67 m，与完整模型在种子噪声内相同。

共享轨迹会压低某些消融的误差，上述代价对应共享变体；独立轨迹条件下的代价可能不同。原文特别指出，去位置编码的变体在加噪时只从约 170 m 升到 190 m，可能仍部分依赖共享路径；共享路径贡献的误差改善会低估去掉该部件的损失。去标记化的变体则确实使用声学，因为加噪后误差达 314 m，超过始终预测上下文质心所得的 233 m。

#### 池化选择与潜变量

均值池化在连续前缀上下文上与注意力池化打平，在未按训练方式布置的上下文上则更好：上下文点散布在整条行程时，均值池化为 41.3 m、完整模型为 56.3 m；只有一个较晚位置点时分别为 30.4 m 与 46.4 m。作者保留注意力池化，因为所有报告结果都由连续前缀或校准上下文产生，此时两者并列，且各模型共用同一前端以隔离后端差异。

潜变量模型落后主要来自训练与推理可用信息不一致。以前缀路径为例，S-AttnLNP 从只看上下文的先验潜变量解码为 50.47±4.05 m，而从含目标位置的后验解码为 17.62±0.56 m，先验误差是后验的 2.86 倍；平面 AttnLNP 为 138.37±5.03 m 对 47.57±5.75 m，先验误差是后验的 2.91 倍，无潜变量的确定性模型两列相等。上下文只给 50 个点中的约 10 个已知位置，后验可借目标补足轨迹信息，先验只有这些上下文信息。KL 项稳定在非零区间，测试以分布均值解码，验证选择也沿先验路径；综合这些检查，原因更支持上下文约束不足这一解释。

### 结论的适用边界、复现前提与工程选型

#### 控制的适用范围

控制结果说明声学被使用，并把所用信息定位到幅度与多径一类特征。各水听器已按自身直达声对齐，阵元间到达时差已从特征中消去；加噪比值高因此支持模型依赖幅度与多径，基于到达时差的几何定位属于另一类问题。全部数据来自同一距离无关声道的模拟器。阵列位置和源轨迹样条是生成器自由度；若生成器另开捷径，同样需要另外的控制。基准把校准水听器坐标当作已知，未知水听器位置留作后续因子。输入侧的加噪与置零替换目标点的声学，上下文及其声学、位置保持不变；次序控制则把同一组点以随机次序馈入。比值接近 1 表示该输入基本未利用，明显高于 1 表示模型依赖它；由于扰动可能落在训练分布之外，比值还需与撤去重复轨迹后的重训相对照：若重训后误差升高而噪声比仍近 1，说明模型继续依赖轨迹。

#### 误差优势的边界与区域差异

PFN 的优势有明确边界：B1 与 B2 的总体差距常落在种子离散内；B2 深水半区反而是 S-RecCNP 更好，PFN 在浅水领先。循环模型在离上下文最近的目标上更强，其优势依赖训练样条的运动结构；源运动偏离训练样条时可能失效，这是机制与漂移曲线给出的预期，尚待新运动分布验证。总体汇总会掩盖浅水与深水的交叉，区域报告把这种异质性显出来；原文未给各区部署数，总体仍按留出权重理解。附录的分带重训表明，只在各自水带训练时，深水对各结构约难 1.25 倍；另一水带的帮助并不对称，深水部署对 PFN 的浅水误差帮助更大，浅水部署则对 S-RecCNP 的深水误差帮助更大。因此总体差距落在种子波动内时，两个模型在各水深的表现仍可不同。

#### 复现条件、资源证据与工程选择

复现时需固定按布放划分、三类模拟条件、B1 内外插与外推的质心凸包定义，以及 B2 以 74.2 m 为界的浅深标签；训练还需保留一次性全局声学缩放，否则位置编码尺度会压住声学。评估保留前缀与校准两种上下文制度，并说明开发集每次抽取不同轨迹、B1 与 B2 重复使用同一轨迹而仅以三个训练种子形成重复，否则均值与标准差的分母会混在一起。论文声明代码、模拟器、模型、脚本和数据划分公开于项目仓库，链接当前可达且由第三方索引；该链接支持项目可访问，作者开源状态及单独提供的权重仍需另行确认。硬件、训练耗时、实时率及端到端延迟不在原文披露范围内，因此这里展示的是离线批量定位证据，流式部署性能需另行测试。

若工程目标是保持对传感器数量与次序的无关性并避免目标间信息串扰，PFN 的集合上下文与只读上下文掩码更合适；若任务高度依赖最近的轨迹外推，循环模型可能有短程优势，同时需要接受次序控制审计。恢复潜变量路线则需要先缩小训练后验与测试先验的信息差。最低限度应同时报告原 MAE、加噪与置零及乱序比值、撤去捷径后的重训结果和分区误差；这些控制用于区分声学定位能力与捷径。协议成本主要在数据侧重训：两项输入侧消融复用检查点，数据侧每模型增加一次重训。下一步应把协议用于实测数据及保留阵元间到达时差的信号模型，使阵列几何可由声学观测，并以偏离训练运动的新轨迹检验循环模型的次序依赖。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露时域采样率、帧率、码率、RTF 或前瞻延迟；声学输入是 10–20 kHz、50 Hz 间隔的 201 个频域采样乘 10 个水听器，共 2,010 维每点，信噪比 10 dB，各水听器记录按自身直达声到达对齐，不保留阵元间到达时差。
- **训练与评测数据**：开发集共享与独立两个变体各 200 个布放、每布放 400 条轨迹；B1 有 10,000 个布放、每布放 3 条轨迹，留出 1,000 个内插与 1,000 个外推布放；B2 有 4,000 个布放、每布放 6 条轨迹并留出 800 个新环境。均按布放划分，源轨迹为三次 Hermite 样条。
- **算力与训练耗时**：原文未披露 GPU、TPU 型号与数量、训练步数或整批耗时；各数据集分别从头训练，验证布放选检查点，未报告单条推理硬件耗时。
- **核心超参数与配置**：PFN 为 6 个变换器块；评测前缀语境为 10 个上下文点与 40 个目标点；空间前端以全局声学标准差缩放并以注意力池化汇总；目标为条件对数似然最大化，潜变量模型另有 KL 正则；优化器、学习率、批大小、层宽与温度原文未披露。
- **推理速度与部署开销**：PFN 与 S-AttnCNP 参数量约 122 万与 112 万，PFN 高 9%；推理是一次非自回归前向并行输出 40 个目标，原文未披露 RTF、首个结果时延、吞吐量、显存或单条时延。
- **开源产物与协议状态**：论文声明代码、模拟器、模型、训练评估脚本与数据划分公开于 GitHub 仓库 FernandoFS96/sensor-agnostic-localization；该链接当前可达但属第三方索引，不能据此确认作者已开源，权重是否单独提供原文未说明。
- **附录与补充材料要点**：附录 A 至 D 给出空间前端部件消融、潜变量先验与后验读出差距、B2 按水深分带训练，以及 B1 的水听器缺失、上下文定位点稀疏、阵列位移与目标漂移诊断。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.31029v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：共享/自有轨迹两臂中，S-AttnCNP 的噪声比 23.60、顺序比 1.00，而 RecCNP 为 1.01 与 10.41，直接区分了声学使用与轨迹捷径。

- 核心优势：空间前端直接消融显示去掉逐传感器词元化、绝对位置编码、跨传感器注意力后 MAE 分别升至 107.83、170.08 和 64.82 m，均远差于完整 20.99 m。

- 核心优势：B1/B2 按未见部署或环境留出并分区报告；PFN 顺序比 1.00 而 S-RecCNP 为 6.43/6.24，且 B2 浅水 20.58 优于 23.46、深水 30.26 差于 26.52，机制与边界并列呈现。

- 主要短板：B1 与 B2 前缀制度下 PFN 对 S-RecCNP 的总体 MAE 差都在后者种子波动内，B2 深水还反转为 30.26 对 26.52 m，不能支持总体定位精度领先。

- 主要短板：全部结果来自仿真且各水听器以自身直达波对齐，阵元间到达时差被抹去，未知位置校准与不同运动源尚未覆盖，外部适用性有限。

- 主要短板：可见正文未给优化器、学习率、批量、训练步数、隐藏维度、注意力头数与训练硬件等关键训练配置，完整复现依赖仓库补充。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-21 音频研究日报](/audio-research-portal/posts/2026-12-21/)
