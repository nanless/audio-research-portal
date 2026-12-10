---
title: "Repurposing Microcontroller Graphics Engines for Deep Learning Inference"
date: 2026-12-09
draft: false
tags: [音频分类, 编译与语义保持变换, 高效推理, 端侧运行]
categories: [论文速递]
description: "针对带屏微控制器图形引擎长期闲置而单核争用问题，本文以绘图混合查找缩放实现卷积激活池化并用成本模型加混合整数线性规划做整模型分工，在八模型四板上取得 1.16× 至 1.47× 加速与 1.17× 至 1.30× 节能，代价是小核大核取舍留守与 1 点精度预算内外推风险。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10988"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "闲置图形引擎如何分担微控制器推理"
paper_digest_original_title: "Repurposing Microcontroller Graphics Engines for Deep Learning Inference"
paper_digest_arxiv_version: 2
paper_digest_arxiv_versioned_id: "2612.10988v2"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10988v2"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10988v2.pdf"
paper_digest_primary_task: "音频分类"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"method","id":"method.compiler-design","label":"编译与语义保持变换"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"setting","id":"setting.on-device","label":"端侧运行"}]
paper_digest_primary_method: "编译与语义保持变换"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对带屏微控制器图形引擎长期闲置而单核争用问题，本文以绘图混合查找缩放实现卷积激活池化并用成本模型加混合整数线性规划做整模型分工，在八模型四板上取得 1.16× 至 1.47× 加速与 1.17× 至 1.30× 节能，代价是小核大核取舍留守与 1 点精度预算内外推风险。"
paper_digest_reader_sections: [{"heading":"单核微控制器上感知推理争用与闲置图形引擎的机会","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"一次画像加逐模型规划与芯片上交替执行的全系统","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"绘图原语能力矩阵与张量图像表示","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"卷积池化到混合查表的映射与舍入饱和误差","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"联合选层布局电源的成本模型与精度有界搜索","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"八模型四板实测的延迟能量与占用收益及瓶颈","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"技术消融时钟比显示共存与智能眼镜流水线增益","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与工程选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["National University of Singapore"],"name":"Savitha Viswanadh Kandala"},{"affiliations":["National University of Singapore"],"name":"Rajashekar Reddy Chinthalapani"},{"affiliations":["National University of Singapore"],"name":"Supun Kuruppu"},{"affiliations":["National University of Singapore"],"name":"Aditya Anirudh Jonnalagadda"},{"affiliations":["National University of Singapore"],"name":"Ambuj Varshney"}]
paper_digest_abstract_sha256: "3e7ab2f4d4d2b4e592d78c930cbdd4c2c9724619f427013f2b6d5521d7f0b2c6"
paper_digest_sidecars: {"citation.bib":{"sha256":"392d1f045e2c5b434bcbc44c177e190b2732e82f6ed6fdde7217b647c5bd222e","url":"/audio-research-portal/client/papers/2026-12-09/2612-10988/citation.bib"},"citation.json":{"sha256":"c83eaaa7cd10b7ed688d1e10f96e0b46ddbff95020e9882720473f02f3bbff41","url":"/audio-research-portal/client/papers/2026-12-09/2612-10988/citation.json"},"citation.ris":{"sha256":"f5d791f0db43677dc7e307af5dee79d14741c10881f10ea4b8709e3943de74d5","url":"/audio-research-portal/client/papers/2026-12-09/2612-10988/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"752b1912f48e999181b82ca62a6d3d844a8a3ff9cc823eddad603423e8be624a","url":"/audio-research-portal/client/papers/2026-12-09/2612-10988/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a9ec408bed1385d0adc95c84fc7ed4fc197bb12b0d6b6e220867219068fa4406"
paper_digest_api_reader_plan_sha256: "aafa238e9b63ba0527bc1e672226841e0689d99db775499b7b5a1725557a55a5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cdd4d182f3d70d03fbc052b85f144a49c5a5e4cc7faff1d88a976e499e95773a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "469824d8aca60b845c8fa4f4ceec44a800bf70a85ea77cdf27082a6b08a3e1f1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e6c79c1a9967e19a3cd048d696d3c0fabbda5d06bcc218ae5833c55b2b4d2732"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "80dac2ee032b1a442995d5552f6d37a42d8b6d9b36c42b41a2df811b88f3b132"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 闲置图形引擎如何分担微控制器推理

> 英文题目：*[Repurposing Microcontroller Graphics Engines for Deep Learning Inference](https://arxiv.org/abs/2612.10988v2)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[编译与语义保持变换](/audio-research-portal/papers/?concept=method.compiler-design)
- **研究条件**：[端侧运行](/audio-research-portal/papers/?concept=setting.on-device)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 8.2/10


## 👥 作者与机构

- Savitha Viswanadh Kandala：National University of Singapore
- Rajashekar Reddy Chinthalapani：National University of Singapore
- Supun Kuruppu：National University of Singapore
- Aditya Anirudh Jonnalagadda：National University of Singapore
- Ambuj Varshney：National University of Singapore

## 📌 核心摘要

**问题与瓶颈：** 智能手表、智能眼镜与恒温器等设备需在微控制器上同时完成传感、射频与深度学习推理，单核争用严重，一次推理可占据中央处理单元数十至数百毫秒，而传感与射频事件每数毫秒至数十毫秒出现一次。显示链路中的图形引擎负责拷贝、混合与缩放图像，但屏幕多数时间关闭或静止，论文引用智能手表屏幕仅约 2% 时间活跃，图形引擎长期闲置。现有路线或依赖更快中央处理单元与单指令多数据扩展仍共享同一核心，或增加第二微控制器、射频核心与神经网络处理器等专用硬件。更根本的困难在于绘图运算作用于无符号 8 位颜色通道并带饱和与固定舍入，而量化层需要有符号权重与更宽中间和，直接映射还会引入数据整理、命令提交、存储争用与电源切换开销。

**核心思路与方法架构：** 本文保留 CMSIS-NN 6.0.0 与 ESP32 上 ESP-NN 1.5.0 内核作为基线与回退，增量在于把图形引擎绘图操作作为算子并以编译器做整模型协同规划。张量按空间位置映射为像素、按通道映射为灰度或 RGBA 颜色分量，有符号值搬入无符号像素域。深度卷积对每个滤波器位置读取移位视图，以常色混合乘以 8 位权重幅值并累加到正负两幅累加图，中央处理单元再做相减、偏置校正与重定量；无常乘引擎以透明度混合链近似加权平均。激活经 256 项颜色查找实现，平均池化经双线性下采样实现，最大池化经饱和减法构造。编译器基于单次实测的耗时与功耗建立代价模型，联合选择层变体、缓冲位置、图形引擎开关与中央处理单元睡眠深度，生成在微控制器上交替运行的 C 代码。

**关键实验与核心代价：** 在 4 块开发板与 8 个传感模型上，相对同一编译器产生的单指令多数据优化中央处理单元执行，图形引擎分流使推理快 1.16× 至 1.47×，能量低 1.17× 至 1.30×，中央处理单元繁忙时间缩减 1.28× 至 1.80×，均为按开发板平均的几何均值区间。其中 Apollo4 上 MNIST 几乎整模型卸载，实测快 4.6× 且能量低 2.4×；STM32 双引擎协同平均快 1.21×。智能眼镜管线中图形引擎直接写神经网络处理器输入缓冲并流水，在 RA8P1 上吞吐提高 5.2×，神经网络处理器繁忙占比从 18.5% 升至 99%，中央处理单元繁忙从每帧 6.5 ms 降至 0.05 ms，计入等待功耗后每帧能量在 96 MHz 下低 4.8× 而在 1 GHz 下低 2.1×。代价方面，每次调用有固定提交开销，同域访问共享静态随机存取存储时图形引擎减速 2% 至 59%，分域后不足 0.5%。

**适用边界与深读导览：** 结论成立依赖于每输出仅累加少量乘积，实测卸载层最多累加 49 个乘积、中位 9 个，点卷积与全连接因累加数百乘积仍保留在中央处理单元；调用需足够大以摊销开销，数据分置不同存储域，睡眠需保持图形引擎时钟。近似计划需在校准输入上满足分类精度 1 个百分点、无标签时 99% 预测一致且分类器另需 95% 一致，ESP32 上 Gaze 以 1.05% 输出方差略超 1% 预算。当卸载无收益时编译器保留中央处理单元计划，全基准无计划慢于中央处理单元执行而最差多耗 0.4% 能量。深读时可沿整模型联合规划如何抵消层间转换与供电开销这一线索，核查逐层贪心与固定算子映射为何失效，以及中央处理单元与图形引擎时钟比如何移动盈亏平衡点。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/VIS-WA/gfxc> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单核微控制器上感知推理争用与闲置图形引擎的机会

日常设备越来越需要在端侧理解所感知的内容，智能手表识别手势，智能眼镜发现行人，恒温器感知有人进入，这些功能常落在同一颗微控制器上，它同时负责读取传感器，维持无线链路并刷新显示。单核上感知，无线与推理竞争同一个处理器，无线与感知事件每数毫秒至数十毫秒出现一次，而单次推理可占据处理器数十毫秒至数百毫秒，只能在事件间隙调度。

更快的处理器与单指令多数据扩展能缩短推理，但任务仍共享同一核心，频繁推理挤占休眠。加第二颗微控制器，无线核心或神经网络加速器能分担，却触及功耗面积与成本上限。本文的切入点是许多带屏微控制器已付费集成的图形引擎，它原本负责拷贝，混合与缩放图像，让处理器不必亲自绘图。

按设计方称谓，它或为像素管线加速器，或为 2.5 维 GPU，本文统称图形引擎。显示多数时间静态或关闭，智能手表日常仅约 2% 时间点亮屏幕，运动手表黑屏时仍在感知，图形引擎长期闲置而处理器仍被推理与系统任务占据。研究问题因此是闲置图形引擎能否分担推理，以及何时分担才真正划算。

关键观察是绘图原语已具备深度学习所需的算术，混合两幅图像即按比例缩放再相加，对应加权求和，颜色查找对每个值施加函数，图像缩放对邻域取平均。作者归纳三重挑战，其一是图形能力不等于使用成本，整理数据与提交命令需要处理器参与，共享静态随机存储器带来争用，电源切换改变等待功耗。其二是绘图按无符号 8 位通道饱和舍入，而量化层需要有符号权重与更宽中间和，映射需额外步骤并改变输出。其三是选择跨层耦合，图像驻留可省转换，缓冲位置影响争用，整模型分工需联合决定，最优随开发板，模型与目标而变。

### 一次画像加逐模型规划与芯片上交替执行的全系统

系统由两部分构成，一是带图形引擎的微控制器，二是编译器。编译器对每块开发板做一次画像，度量时钟，命令开销，内存访问与功耗并建成成本模型。对每个模型，规划器在延迟，单周期能量或处理器占用三目标中按给定目标选择方案，有界模式附带精度检查，超差即退回。生成的 C 代码在微控制器上运行，处理器与图形引擎按分块轮流交替并在行带上重叠。

[![原论文 Figure 3.：Typical architecture of an MCU with a graphics engine (GE).](https://arxiv.org/html/2612.10988v2/arch.svg)](https://arxiv.org/html/2612.10988v2/arch.svg)

*论文图 3：处理器与图形引擎共享总线和内存的命令提交架构与休眠并行示意（原论文 Figure 3）。*

典型架构中处理器与图形引擎同为总线主设备，共享总线互连与共享静态随机存储器，显示控制器亦从中取数。处理器将命令列表写入共享区并启动图形引擎，图形引擎自行取表，读输入写输出，完成后以中断通知。期间处理器可感知，计算或休眠。紧耦合存储器对处理器最快，但图形引擎访问缓慢或不可达，因此数据布局需将双方常用区分置。

为判断调用是否值得，需先看实测画像。下表给出四块开发板上五个引擎的时钟，命令与存储功耗总览，统一在 96 MHz 下对比，ESP32 处为 90 MHz，单次混合按每颜色通道一次乘累加折算。

|  | Apollo4 | RA8P1 | ESP32-P4 | STM32- NC | STM32- D2D |
| --- | --- | --- | --- | --- | --- |
| MMAC/s, GE/CPU | 371/10 | 102/39 | 81/12 | 144/29 | 121/29 |
| MAC speed-up, GE/CPU | 36× | 2.6× | 6.8× | 5.0× | 4.2× |

上表是 4 块芯片上 5 个引擎的实测画像，覆盖时钟控制，内存与功耗三组。最大时钟从 192 MHz 至 1000 MHz，图形引擎多运行于半速总线，提交开销中图形引擎侧为 1.4 微秒至 8 微秒，处理器侧在 RA8P1 与 STM32 上高达 92 微秒至 240 微秒。单 MAC 混合比优化库快 2.6× 至 36×，节能 2.6× 至 10.7×，但忙时增加约 5 毫瓦至 23 毫瓦，闲置仍有约 1 毫瓦至 9 毫瓦，关断再开需 0.2 微秒至 300 微秒，仅 Apollo4 与 RA8P1 可在图形引擎运行时进入深睡。

### 绘图原语能力矩阵与张量图像表示

在映射前需把张量表示为图像，模型层间传递的多维数组按空间或采样位置对应像素，按通道值对应 8 位颜色。单通道可用灰度图，四通道可打包为 RGBA 由图形引擎并行处理。有符号 8 位张量加 128 偏置进入无符号像素域，零点同量平移，偏置或查找表吸收偏移。数据变换阶段的裁剪，填充，缩放与颜色转换分别对应拷贝，填充，缩放与格式转换。

混合是核心计算目标，方程对源像素 \(S\) 与目的像素 \(D\) 按因子 \(S_f\) 与 \(D_f\) 加权再取最小值钳位。颜色归一化至 [0，1] 区间，\(S\) 与 \(D\) 为归一化颜色，\(S_f\) 与 \(D_f\) 取零，一，常数颜色 \(C\) 或透明度等，\(F\) 为写回结果，\(v\) 以 255\(v\) 存为整数。不同因子选择给出拷贝，填充，常数乘加，相加，调制与透明混合。

\[F=\min\bigl(1,\ S\cdot S_{f}+D\cdot D_{f}\bigr).\]

物理直觉是混合即逐像素缩放相加，天然对应加权求和与平均。极端取值为 \(S_f\) 取 1 且 \(D_f\) 取 0 时退化为拷贝，双 1 时为饱和相加，\(S_f\) 取 \(C\) 时为乘累加，透明时为加权平均，超出 [0，1] 即钳位。下游按因子能力分流，常数色混合支撑精确卷积，相加支撑逐元和，调制支撑逐元积，查找支撑激活，双线性支撑平均池化，饱和减经组合支撑最大池化。

能否卸载取决于引擎是否支持所需原语，下表列出各引擎支持情况与深度学习用途，覆盖拷贝，填充，混合，调制，查找与采样三档引擎的差异。常数色混合与透明混合的取舍是后续精度分野的关键。

| Drawing operation | Computes | Apollo4 | RA8P1 | ESP32 | STM32-NC | STM32-D2D | DL use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Constant-colour blend | F=D+C⋅S | ✓ | ✓a | × | ✓ | × | Convolution |
| Additive blend | F=D+S | ✓ | ✓ | × | ✓ | × | Elem. sum |
| Alpha blending | F=αS+(1−α)D | ✓ | ∘ | ✓ | ✓ | ✓ | Approx. conv. |
| Colour lookup | F=T[S] | ✓ | ✓ | ✓ | ✓ | ∘ | Activations |

上表说明常数混合对应精确卷积，透明混合对应近似卷积，查找对应激活，采样与滤波对应缩放与池化。三档 3 级引擎中 Apollo4 与 STM32-NC 及 RA8P1 支持常数色路径，ESP32 与 STM32-D2D 仅支持透明混合，需用多步链近似求和。调制在 RA8P1 缺失而 STM32-D2D 部分支持，点采样在 ESP32 与 STM32-D2D 缺失，双线性在 STM32-D2D 缺失，这些缺口直接决定分块与回退到处理器的边界。

### 卷积池化到混合查表的映射与舍入饱和误差

#### 移位视图与正负累加器

乘累加层以卷积为代表，每个输出组合局部窗口与滤波器权重。对权重 \(w_k\) 记偏移 \((i,j)\) 与输入通道 \(m\)，移位视图 \(x_k\) 为该偏移处的输入通道读数。单位步长时图形引擎按移位首地址原地读取，无需拷贝，边缘按零点填充边框，步长 \(s\) 时拆为 \(s×s\) 个每 \(s\) 像素取一的子图。常数 \(c_k\) 存权重幅度 \(|w_k|\) 缩放至 8 位，正负权重分别累加至图像 \(P\) 与 \(N\)。

\[P=\min\Bigl(255,\sum_{k:\,w_{k}>0}b_{k}\Bigr),\qquad N=\min\Bigl(255,\sum_{k:\,w_{k}<0}b_{k}\Bigr),\]

直觉是多次混合即逐输出位置的通道求和，正负分离避开无符号表示的符号难题。极端上求和项 \(K\) 较小时远离 255 无饱和，\(K\) 增大或常数取大时先饱和者丢信息，放大常数提升权重分辨率却加速饱和，需按输出通道折中。下游由处理器计算 \(P-N\)，再做偏置，零点校正与重定标至输出尺度，饱和与舍入误差在此汇入。

#### 近似链与池化激活实例

为看清四阶段如何衔接，下图以简化行人检测管线为例，从相机帧经数据变换，乘累加，逐元到池化，最终由全连接给出有人与无人，虚线箭头标出绘图原语的落点。

[![原论文 Figure 4.：A simplified person-detection pipeline mapped to drawing operations.](https://arxiv.org/html/2612.10988v2/pipeline_v3.png)](https://arxiv.org/html/2612.10988v2/pipeline_v3.png)

*论文图 4：行人检测四阶段落到拷贝缩放混合查找与互补加法的映射实例（原论文 Figure 4）。*

实例中拷贝，缩放与颜色转换将 RGB 帧变为 64×64 灰度，3×3 深度卷积读九个移位视图 \(x_k\)，各以常数 \(c_k\) 混入 \(P\) 或 \(N\)，处理器合并重定标。颜色查找以 256 表实现 SiLU 等激活，2×2 最大池化经互补加法与成对取大由四视图归约。全连接分类器留守处理器，展示了图形引擎与处理器在像素与张量间的分工与汇合。

ESP32 与 STM32-D2D 无常数乘，需用透明链近似。目标是对幅度 \(|w_k|\) 求加权平均，首视图先拷贝至目的，后续视图 \(x_k\) 以占比 \(\alpha_k\) 混入，\(\alpha_k\) 为当前权重占截至当前权重和之比，分母为 \(\sum_{j\leq k}|w_j|\)。\(S\) 与 \(D\) 仍为源与目的归一化颜色，\(\alpha_k\) 与中间结果均按 8 位舍入。

\[\alpha_{k}=\frac{|w_{k}|}{\sum_{j\leq k}|w_{j}|},\]

直觉是每次混入按权重占比更新平均，终态即多视图的加权平均，处理器再按权重和放大并合并正负两路。极端上权重悬殊时 \(\alpha_k\) 或极小或接近 1，8 位系数与 8 位中间平均带来系统性精度损失，STM32-D2D 截断更添偏置。下游与常数路径同为处理器合并，但误差更大，评估中透明链均方根误差达 2 至 12 步，远高于 3 级引擎的 1 至 2 步。

### 联合选层布局电源的成本模型与精度有界搜索

#### 方案空间与成本模型

方案定义每层的实现变体，处理器核或图形引擎步序列，含张量图像转换，缓冲置于紧耦合存储器或共享静态随机存储器，图形引擎与存储体的关断时机及处理器休眠深度。仅具命令列表的引擎可按输出行分块，使处理器准备下一块的同时图形引擎计算当前块，其余引擎逐命令提交，处理器全程忙碌。分块记录一次复用多次，跨层图像驻留可省一次转换。

成本模型按板一次画像，按工作量缩放最近测量，叠加提交，转换，共享区减速，电源切换与唤醒开销，能量覆盖整输入周期含等待。混合整数线性规划联合选择变体，位置与电源，约束为内存不超限且预测在输入周期内完成，且不差于纯处理器基线。逐层独立选型忽略转换与常开功耗，整模型规划为此付出建模代价，却是节能的关键。

#### 精度有界搜索与偏置校正

舍入误差需偏置校正，单次混合丢掉小数 \(e_k\)，\(e_k\) 在 [0，1) 区间，\(p_k\) 为整数步长的精确乘积，图形引擎累加取整部分。目标是求 \(e_k\) 在均匀假设下的方差，为多项独立求和的均方根估计铺垫，校准输入来自数据集或随机生成，随机仅查数值一致不证应用精度。

\[\operatorname{Var}(e_{k})=\int_{0}^{1}\Bigl(e-\tfrac{1}{2}\Bigr)^{2}\,de=\frac{1}{12}.\]

直觉是均匀分布下均值 1／2 可经偏置去除，方差为 1／12，\(K\) 项独立相加得 \(K/12\)，\(K\) 取 48 时约两步，与随机输入仿真相符。极端上 \(K\) 增至 128 时未校正误差近 \(K/2\) 步，校正后仍线性增长，透明链因 8 位平均与系数舍入更大。下游按输出通道在校准集上估计均值并经偏置去除。

规划器提供精确与有界两档，精确仅允复现处理器输出的变体，有界亦允近似变体，但整模型在校准集上须满足分类 1 个百分点内或无标签时 99% 预测一致，分类器另需 95% 一致。每次候选经位精确仿真检验，失败仅排除该近似组合而非全部更少或更多近似。从精确方案出发反复提更便宜且未排除的候选，通过即更新最优，20 次搜索与 200 次同解，每个模型编译耗时秒至 29 分钟。

### 八模型四板实测的延迟能量与占用收益及瓶颈

#### 评测协议与规划对象

评测用四块开发板上的五个引擎，处理器与图形引擎多运行于 96 MHz，ESP32 处为 90 MHz，另有高时钟对用于时钟比实验。基线为同一编译器生成的纯处理器执行，Apollo4，RA8P1 与 STM32 用 CMSIS-NN 6.0.0，ESP32 用 ESP-NN 1.5.0，均启用单指令多数据扩展。延迟与处理器占用以片上计数器度量，能量交替度量至少五次，成本模型平均绝对误差为延迟 1.0%，能量 2.8%，处理器占用 1.5%。

下表是规划对象，8 个模型覆盖视觉、音频与运动，计算量从 0.06 M MACs 到 140 M MACs，权重从 4.0 KB 到 1.9 MB。三视觉模型含裁剪，缩放与颜色转换预处理，YOLOv5n 以 160×160 RGB 输入达 140 M，YAMNet 与 MiniResNet 以对数梅尔谱输入，HAR 以加速度三轴输入。

| Model | Task | Data | Input | MACs | Weights |
| --- | --- | --- | --- | --- | --- |
| VWW (Banbury et al., 2021) | person | COCO (Lin et al., 2014) | 320×240 RGB | 7.5 M | 219 KB |
| PD (David et al., 2021) | person | COCO | 320×240 RGB | 7.2 M | 219 KB |
| Gaze (Bonazzi et al., 2023) | gaze | – | 160×120 grey | 5.3 M | 87 KB |
| YOLOv5n (Jocher and Ultralytics, 2022) | objects | COCO | 160×160 RGB | 140 M | 1.9 MB |
| MNIST | digits | MNIST (LeCun et al., 1998) | 28×28 grey | 0.29 M | 9.2 KB |
| YAMNet (Google, 2020) | sounds | ESC-10 (Piczak, 2015) | 64×96 log-mel | 24 M | 139 KB |
| MiniResNet (STMicroelectronics, 2025b) | sounds | ESC-10 | 64×50 log-mel | 27 M | 442 KB |
| HAR | activity | UCI-HAR (Anguita et al., 2013) | 128×3 accel. | 0.06 M | 4.0 KB |

上表列出 8 行，VWW 为 320×240 RGB 7.5 M 219 KB，PD 为 320×240 RGB 7.2 M 219 KB，Gaze 为 160×120 灰度 5.3 M 87 KB，YOLOv5n 为 160×160 RGB 140 M 1.9 MB，MNIST 为 28×28 灰度 0.29 M 9.2 KB，YAMNet 为 64×96 对数梅尔 24 M 139 KB，MiniResNet 为 64×50 对数梅尔 27 M 442 KB，HAR 为 128×3 加速度 0.06 M 4.0 KB。YOLOv5n 放不进 RA8P1 片内且未跑 STM32，Gaze 权重随机仅测时间与能量，缺席以交叉标记。

#### 板均收益与瓶颈诊断

下图展示各模型能量计划的实测延迟与能量，以及处理器占用计划的处理器忙时，均相对纯处理器归一且越低越好，柱体位于 1 即保留纯处理器，几何均值汇总各板，交叉为未运行。颜色区分开发板，网纹区分指标。

[![原论文 Figure 6.：Measured latency and energy of each model’s energy plan, and CPU busy time of its CPU-busy plan,…](https://arxiv.org/html/2612.10988v2/e2_models.png)](https://arxiv.org/html/2612.10988v2/e2_models.png)

*论文图 6：四板八模型能量计划延迟能量与占用计划忙时相对纯处理器的归一对比（原论文 Figure 6）。*

板均推理加速 1.16× 至 1.47×，能量降低 1.17× 至 1.30×，处理器忙时缩短 1.28× 至 1.80×。Apollo4 因处理器单指令多数据最慢而收益最大，MNIST 近全层卸载达 4.6× 更快与 2.4× 节能，YOLOv5n 仅 1.07×。HAR 在三板上 3 毫秒内完成而保留纯处理器，无方案慢于纯处理器，最差仅多 0.4% 能量。ESP32 上 Gaze 略超输出误差界 1.05% 对 1% 输出方差，需如实指出。

为避免只看图形，下表汇总三目标的板均区间与极端实例，基线均为纯处理器单指令多数据执行，策略为实际可运行的能量计划与处理器占用计划，能量含整周期等待。

| 优化目标 | 对比基线 | 可运行策略 | 板均收益区间 |
| --- | --- | --- | --- |
| 延迟 | 纯处理器执行 | 能量计划 | 1.16× to 1.47× 更快 |
| 能量 | 纯处理器执行 | 能量计划 | 1.17× to 1.30× 更低 |
| 处理器忙时 | 纯处理器执行 | 处理器占用计划 | 1.28× to 1.80× 更短 |
| 极端实例 | 纯处理器执行 | 能量计划 | MNIST 在 Apollo4 上 4.6× 更快与 2.4× 节能 |

上表收益受两因素约束，一是可卸载层占纯处理器时间的比例，MNIST 与 HAR 近全可卸而六大模型仅一成至三分之二，逐点卷积留守处理器使加速紧贴该比例。二是占空比，板间待机功耗不受卸载影响，10% 占空比下 Apollo4 仍省 16% 总能量，RA8P1 与 ESP32 因待机功耗高而可忽略。图形引擎步内处理器打包提交合并占 59% 至 84%，仅 RA8P1 与 STM32 大幅重叠，其余为空闲可睡。

### 技术消融时钟比显示共存与智能眼镜流水线增益

#### 逐项技术与目标冲突

下图四面板纵轴各异，不可统称归一化越低越好。图例中网纹斜线填充柱体为预测值 predicted，菱形标记为实测值 measured，水平虚线为 1.0 基线，颜色与符号区分开发板，导读后逐面板按像素判读。

[![原论文 Figure 8.：(a) Energy of the energy plan as each compiler technique is added, normalised to CPU-only…](https://arxiv.org/html/2612.10988v2/e11_panels_col2x2.svg)](https://arxiv.org/html/2612.10988v2/e11_panels_col2x2.svg)

*论文图 8：消融精度目标冲突与时钟比四面板预测实测与基线虚线对比（原论文 Figure 8）。*

四个面板纵轴含义不同，(a) 为 Energy (× CPU-only) 能量归一化值，越低越好，低于 1.0 虚线表示节能，(b) 为 Accuracy drop (pt) 绝对精度下降百分点，灰带为校准集 1 个百分点预算，黑线为中位，(c) 为 Energy (μJ) 绝对能量微焦，柱为预测值 predicted，菱形为实测值 measured，(d) 为 Speed-up per MAC (×) 加速比，越高越好，高于 1.0 虚线表示优于纯处理器，低于虚线则处理器更快。

消融显示 Apollo4 上仅卸载不布局反增能量，VWW 为 1.05×，PD 为 1.08×，YAMNet 为 1.35×，因共享区拖慢处理器读数。加数据布局后回落至纯处理器上下，再关闲置存储体降至 0.79× 与 0.74×。RA8P1 与 ESP32 本就节能，后续增益小。Apollo4 闲置不关机增能约一半，RA8P1 与 ESP32 不足 2%。VWW 在 Apollo4 上整模型规划仅卸一半层而节能 1.34×，逐层独立与全卸均差于纯处理器。

深度卷积 37 层中 Apollo4 全胜，RA8P1 近全胜，STM32 约半数，ESP32 约 1/4，时钟比翻倍加速减半，RA8P1 处理器 2 倍于图形引擎即不值。VWW 在 Apollo4 上延迟计划卸 12 层对能量计划卸 6 层，仅快约 5% 却多约 1/4 能量，空闲最优卸 14 层多约三分之一能量。每个附加卸载层都让图形引擎与共享内存常开，而处理器仍需准备合并数据。

#### 显示共存与智能眼镜流水线

显示共存时图形引擎逐命令列表执行，模型列表过长拖帧，过短增开销。手表界面绘制需 2 至 4 毫秒，30 帧每秒剩约 30 毫秒，所有图形引擎步骤均在窗内，高帧率大卷积可分块。RA8P1 相机显示原型以 35 帧每秒绘制界面与预览，检测亦 35 赫兹，相机帧写一次，图形引擎读同一帧绘界面并备输入。

当界面到期，调度器在当前列表结束后优先界面，模型用约 1 毫秒小列表。界面保持 35 帧每秒且每帧逾期 4.3 毫秒内，与纯处理器一致，推理达标而纯处理器仅 32 赫兹，处理器占用从 99.6% 降至 79%，单次能量降 13%，共享时推理长 11% 仍快于纯处理器，96 MHz 闪烁源于内存慢而非图形引擎。智能眼镜场景在 RA8P1 与 STM32 上验证，每帧裁剪缩放转换直写神经网络加速器输入，准备与推理重叠。

RA8P1 在 96 MHz 下处理器准备时神经网络加速器忙 18.5%，图形引擎准备时忙 99%，准备快 5× 以上，流水线达 5.2× 帧每秒，处理器空闲 96% 而非几乎全忙。不含等待的作业能耗降约 3×，含等待帧能耗在 96 MHz 降 4.8×，在 1 GHz 降 2.1×，低时钟图形引擎路径反超高时钟处理器路径，STM32 同趋势达 2.4×。

### 假设边界复现核对与工程选型建议

假设边界首先是调用规模，列表需足够大以盖住提交开销，数据分置不同存储区以避争用，紧耦合存储器对图形引擎缓慢或不可达，布局错误可吞掉全部加速。深睡仅 Apollo4 与 RA8P1 可在图形引擎运行时进入，另两板只能等待中断且需保持时钟。数值上可卸载层求和项中位为 9，最大为 49，逐点卷积与全连接因数百项留守处理器，透明链误差显著大于常数路径。

精度预算在校准集上强制，测试集外推有风险，MiniResNet 在 RA8P1 上校准丢 0.5 个百分点而测试丢 3.7 个百分点，中位丢 0.3 个百分点但尾部需留裕量。未验证范围包括高帧率下大卷积的分块粒度，相机，图形引擎与显示控制器共享内存时的饥饿，低占空比下高待机功耗板的节能可忽略性。Gaze 权重随机只证时间能量不证精度，YOLOv5n 缺两板结果，ESP32 上 Gaze 超界 0.05 个百分点。

复现核对需区分三件事，论文称编译器在所给地址公开，具体分支与构建说明以仓库页为准。权重数据来自公开集但 Gaze 例外，测试集划分与校准集分离是精度可比的前提。能量表在 Apollo4 测芯片 1.8 伏，RA8P1 测微控制器 3.3 伏，另两板测整板，跨板绝对值不可直接对比，相对比值与几何均值才可比。成本模型误差与编译耗时主机相关，20 次搜索结论需在同输入周期与内存约束下重规划。

工程选型上处理器单指令多数据越弱，深度小核占比越高，图形引擎收益越大，Apollo4 与 MNIST 即典型。能量目标宜少卸，延迟或空闲目标多卸但增能，VWW 在 Apollo4 上延迟计划卸 12 层对能量计划卸 6 层，仅快约 5% 却多约 1/4 能量，空闲最优卸 14 层多约三分之一能量。有神经网络加速器时优先用图形引擎做裁剪缩放转换并直写输入缓冲，以准备重叠推理。训练计入图形引擎算术可回补约 3 个百分点损失，常规 MobileNet 在 VWW 上的回补即例证，是否重训取决于精度裕量与部署成本。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧步长，音频以 64×96 与 64×50 对数梅尔谱输入，视觉以 320×240 与 160×160 等 RGB 或灰度输入，加速度以 128×3 输入
- **训练与评测数据**：评测用 COCO 与 MNIST 与 ESC-10 与 UCI-HAR，8 个 INT8 模型含视觉音频运动，校准集调参测试集分离，Gaze 权重随机仅测时间能量
- **算力与训练耗时**：四开发板为 Ambiq Apollo4 Plus EVB 与 ESP32-P4 FireBeetle 2 与 Renesas EK-RA8P1 与 ST NUCLEO-N657X0-Q，能量以 Nordic Power Profiler Kit II 与 Joulescope JS320 度量，编译主机为 Intel Xeon E5-2620 v3
- **核心超参数与配置**：INT8 量化与 CMSIS-NN 6.0.0 与 ESP-NN 1.5.0 单指令多数据核，混合整数线性规划联合选层变体缓冲与电源，精度容限 1 个百分点或 99% 一致，20 次有界搜索，时钟多为 96 MHz
- **推理速度与部署开销**：板均延迟加速 1.16× 至 1.47×，能量降低 1.17× 至 1.30×，处理器忙时缩短 1.28× 至 1.80×，图形引擎忙时增加约 5 毫瓦至 23 毫瓦，关断再开 0.2 微秒至 300 微秒，智能眼镜流水线达 5.2× 帧每秒
- **开源产物与协议状态**：论文给出编译器仓库链接，但尚未确认公开可用，模型数据来自公开数据集，具体分支与运行说明以原文与仓库页面为准
- **附录与补充材料要点**：附录给出时钟树与五组时钟对，单原语时间能量对比，透明链加权平均构造，舍入方差与饱和策略，有界搜索算法，预测实测散点，图形引擎步时长与 30 帧每秒窗口，逐模型编译耗时秒至 29 分钟

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.10988v2)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：在 4 板 8 模型几何均值上相对同编译器 SIMD 优化 CPU 实测延迟加速 1.16×至 1.47×、节能 1.17×至 1.30×、CPU 繁忙缩减 1.28×至 1.80×，Apollo4 上 MNIST 达 4.6×加速与 2.4×节能。

- 核心优势：无需可编程着色器，仅用绘图混合、颜色查找与缩放实现卷积激活池化，并以混合整数线性规划联合选择层变体、缓冲位置与睡眠深度的整模型协同规划。

- 核心优势：RA8P1 上图形引擎直写神经网络处理器输入缓冲并流水使管线吞吐提高 5.2×，CPU 每帧 6.5 ms 降至 0.05 ms，NPU 繁忙从 18.5% 升至 99%，并有 35fps 界面下 35 Hz 检测原型。

- 主要短板：VWW 延迟目标计划在 Apollo4 上约 0.8×能量反而多耗约 25%，Gaze 在 ESP32 上以 1.05% 输出方差略超 1% 预算仍被报告，并非全指标最优。

- 主要短板：YOLOv5n 在 RA8P1 上放不下且未在 STM32 上运行，Gaze 采用随机权重仅测时间与能量，限制大模型跨板结论的完整性。

- 主要短板：能量在 Apollo4 与 RA8P1 测芯片或微控制器供电而在 ESP32 与 STM32 测整板供电故跨板不宜直接对比，且延迟最优对比与时钟比扫描多为预测值。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
