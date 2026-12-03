---
title: "EchoChat: An Intelligent Audio SoC Featuring an Ultra-Low Latency, Low-Power Keyword Spotting Accelerator"
date: 2026-12-02
draft: false
tags: [关键词检测, 语音交互, 硬件系统设计与验证, 信号处理]
categories: [论文速递]
description: "针对物联网常开唤醒对延迟、功耗与面积的苛刻约束，EchoChat 以 4 kHz 采样下的 MFCC 加向量量化与动态时间规整替代深度网络，并以全流水特征提取与对角简化匹配加速器实现 2.98 ms 与 28.33 μW，后布局仿真与 300 条现场指令验证了低延迟小面积优势，也付出了多词任务精度下降与未流片验证的代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01391"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不用深度网络做唤醒：EchoChat 以模板匹配实现超低延迟关键词识别"
paper_digest_original_title: "EchoChat: An Intelligent Audio SoC Featuring an Ultra-Low Latency, Low-Power Keyword Spotting Accelerator"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01391v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01391v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01391v1.pdf"
paper_digest_primary_task: "关键词检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.keyword-detection","label":"关键词检测"},{"facet":"task","id":"task.speech-interaction","label":"语音交互"},{"facet":"method","id":"method.hardware-system-design","label":"硬件系统设计与验证"},{"facet":"method","id":"method.signal-processing","label":"信号处理"}]
paper_digest_primary_method: "硬件系统设计与验证"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对物联网常开唤醒对延迟、功耗与面积的苛刻约束，EchoChat 以 4 kHz 采样下的 MFCC 加向量量化与动态时间规整替代深度网络，并以全流水特征提取与对角简化匹配加速器实现 2.98 ms 与 28.33 μW，后布局仿真与 300 条现场指令验证了低延迟小面积优势，也付出了多词任务精度下降与未流片验证的代价。"
paper_digest_reader_sections: [{"heading":"常开语音唤醒为何在延迟功耗与面积上难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"回放示例匹配与两级识别框架如何组织语音到唤醒的通路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"特征提取链路的三处算法手术如何换来存储与速度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"加速器流水与稀疏近似如何把 1 秒语音压成 32 组 13 维向量","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"优化前后耗时存储精度与芯片指标在何种前提下成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界代价与可复现性核查及选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China","State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China","School of Intelligent Software and Engineering, Nanjing University, Suzhou, 215163, Jiangsu, China"],"name":"Huihong Liang"},{"affiliations":["College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China","State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China"],"name":"Longtao Huang"},{"affiliations":["College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China","State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China"],"name":"Zhiyi Zeng"},{"affiliations":["College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China","State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China"],"name":"Youquan Wang"},{"affiliations":["College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China","State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China"],"name":"Dongxuan Jia"},{"affiliations":["College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China","State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China"],"name":"Shida Zhong"},{"affiliations":["School of Intelligent Software and Engineering, Nanjing University, Suzhou, 215163, Jiangsu, China"],"name":"Luping Xiang"},{"affiliations":["School of Intelligent Software and Engineering, Nanjing University, Suzhou, 215163, Jiangsu, China"],"name":"Kun Yang"},{"affiliations":["College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China","State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China"],"name":"Tao Yuan"}]
paper_digest_abstract_sha256: "0a0a77cd502dd010360dec320baf3c1427ca8d0880039c72154948733ab5a0e0"
paper_digest_sidecars: {"citation.bib":{"sha256":"dc6be171e40d5c5c8839e3d4b3a28b4be26ffe25991e03d9fddf96e52fbb0ab5","url":"/audio-research-portal/client/papers/2026-12-02/2612-01391/citation.bib"},"citation.json":{"sha256":"0d52e13d2fdb47da2dea8d5bb5f24d1b3ece5ce4ae8a9782e04150b5d6e6e4b5","url":"/audio-research-portal/client/papers/2026-12-02/2612-01391/citation.json"},"citation.ris":{"sha256":"7bceeaa0b32577c70ec12a84ef5c9311ba0891280f49f0b2fee11e56721411e1","url":"/audio-research-portal/client/papers/2026-12-02/2612-01391/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2cf5ea0d54ae535d1841726ec6d3acae22442c17445b3f6678fa759d5b8f4ffc","url":"/audio-research-portal/client/papers/2026-12-02/2612-01391/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4e12a41951188920bcbfe333bfc915a6400d497f9448008d6815b76d06359984"
paper_digest_api_reader_plan_sha256: "970a2a20a8b72ddf5b6b052b082b6b1f244134cbcad2763fb7f869e4af3b13b8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7d4b63f9350297a72fa5c2250466e22fbc13ac62ee5df9d87a1f22e1d28e32ac"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "c2c01c60dc157ceb9b6f144c7c1dbe56efd2d932cb6c166cda4cec01a7805a17"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ed5b7179ca75bf06130838cf600e3045a59085feee7ea09019ddecc081194823"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fd512d03478f75ff572dc22fec77e9e34c19d2647dcb315e960681e1a28e676e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 不用深度网络做唤醒：EchoChat 以模板匹配实现超低延迟关键词识别

> 英文题目：*[EchoChat: An Intelligent Audio SoC Featuring an Ultra-Low Latency, Low-Power Keyword Spotting Accelerator](https://arxiv.org/abs/2612.01391v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[关键词检测](/audio-research-portal/papers/?concept=task.keyword-detection)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction)
- **研究方法**：[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.2/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Huihong Liang：College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China；State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China；School of Intelligent Software and Engineering, Nanjing University, Suzhou, 215163, Jiangsu, China
- Longtao Huang：College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China；State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China
- Zhiyi Zeng：College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China；State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China
- Youquan Wang：College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China；State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China
- Dongxuan Jia：College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China；State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China
- Shida Zhong：College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China；State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China
- Luping Xiang：School of Intelligent Software and Engineering, Nanjing University, Suzhou, 215163, Jiangsu, China
- Kun Yang：School of Intelligent Software and Engineering, Nanjing University, Suzhou, 215163, Jiangsu, China
- Tao Yuan：College of Electronics and Information Engineering, Shenzhen University, Shenzhen, 518060, Guangdong, China；State Key Laboratory of Radio Frequency Heterogeneous Integration (Shenzhen University), Shenzhen, 518060, Guangdong, China

## 📌 核心摘要

**问题与瓶颈：** 面向物联网常开语音交互，系统输入为模拟前端采集的连续语音，输出为检出特定词后的唤醒或命令触发信号，要求在数十毫秒内响应并长期维持微瓦级功耗。主流深度神经网络路线以大量参数与乘加运算换取精度，导致推理延迟、功耗与片上存储同步膨胀，难以装入 MCU 级 SoC。原文引述的近期工作仍受 100 ms、29.5 ms、16 ms 级延迟或 3.6 kB 至 105 kB 片上存储的牵制，低延迟与小面积难以兼得。

**核心思路与方法架构：** 与最接近的深度基线相比，本文保留梅尔频率倒谱系数（mel frequency cepstral coefficient, MFCC）特征提取，舍弃深度分类器，改用基于示例查询（Query-by-Example, QbE）的矢量量化（vector quantization, VQ）加动态时间规整（dynamic time warping, DTW）模板分类器，并以硬件友好的简化与整数化重构全链路。沿单条 1 s 输入追踪，16 kHz 语音经 4 倍抽取变为 4 kHz 约 4000 点，划分为 32 帧 × 128 点，经 128 点快速傅里叶变换利用共轭对称取 32 × 65 功率谱，再经 20 通道梅尔滤波与 20 × 13 离散余弦变换得到 32 × 13 维 MFCC 向量，直接与片上模板做欧氏距离累加判别。MFCC 窗、旋转因子与滤波器系数离线预计算并量化为 int8，DTW 改为等长对角直连，特征提取单元做 7 级流水，梅尔滤波只算非零系数，加速器以 400 kHz 流式运行并作为 RISC-V 协处理器，SoC 以 50 MHz 承担控制与音频输入输出。

**关键实验与核心代价：** 在 E203 RISC-V 上处理 1 s 语音的总耗时从 65713.65 ms 变为 1168.12 ms，降幅为原文报告的 98.2%，其中特征提取降 98.23%，模板分类降 94.67%，梅尔滤波单级降 99.7%。处理 1 s 输入的估计内存从 5896.6 kB 变为 100.6 kB，降幅为原文报告的 98.3%，模板分类内存从约 5184 kB 变为约 4 kB。在 Google Speech Commands Dataset 的 7 关键词、3 关键词与二分类任务上，以原文 Accuracy 为指标，最强可比基线 DTW fp32 分别为 86.8%、93.4% 与 92.9%，int8 量化版本对应为 86.1%、93.3% 与 93.2%，其中 7 关键词从 86.8% 变为 86.1% 有所降低，二分类从 92.9% 变为 93.2% 略有升高，绝对差距在 0.7% 以内。硬件友好的 DTW Lite fp32 在 7 关键词上为 77.4%，低于 DTW fp32 基线的 86.8%。40 nm 后版图仿真显示加速器延迟为 2.98 ms，功耗为 28.33 µW，核面积为 0.28 mm2，在表 5 所列 6 项中归一化面积最小且延迟第二低，仅高于采用近传感混合信号的 0.21 ms 一项。SoC 处理 1 s 音频仅需 0.4 ms，低于独立 E203 的约 1.2 s，FPGA 上 7 命令平均识别准确率为 84.3%，噪声误触发率低于 3.5%，命令识别段仅需 0.003 s。主导代价是快速傅里叶变换占 93.54% 功耗与 87.88% 标准单元面积，且模板路线精度低于同表深度方法。

**适用边界与深读导览：** 结论成立依赖 4 kHz 窄带输入、固定 32 帧等长模板假设与有限关键词集合，对角路径放弃了对语速伸缩的规整能力，精度阈值与码本依赖离线拟合。能效为 0.8 V、125 °C、SS 角下后版图仿真值，未经流片实测，SoC 面积在正文与表 6 为 1.34 mm2 而在表 4 合计为 1.06 mm2，原文如此报告，存在字面口径出入，原文未解释。FPGA 验证仅用 300 条自采样本，覆盖家庭与机械手控制场景，未覆盖强混响与远场部署。欲深究预加重到倒谱的公式链与流水时序，可查阅下方方法概述与架构，欲核对精度回落与版图分解，可查阅实验结果两表及相邻说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 常开语音唤醒为何在延迟功耗与面积上难以兼得

物联网中的语音交互多为全时在线，关键词识别需要在连续音频中发现特定词语并给出唤醒信号。输入是麦克风采集的连续波形，输出是是否唤醒与具体哪一条指令，中间要求在毫秒级完成特征提取与分类。典型载体包括智能音箱与虚拟助手，部署形态常涉及手机、可穿戴设备与车载终端。由于设备长期在线且靠近传感器，延迟直接决定交互跟手程度，功耗决定电池与散热可行性，面积决定能否放入微控制器级芯片。

#### 从声音到唤醒的两阶段管线

通用关键词识别管线从模拟前端开始，经过低噪声放大、滤波与模数转换得到数字语音，可选的语音活动检测利用能量与过零率筛除非语音片段。特征提取随后完成预加重、分帧加窗、快速傅里叶变换、梅尔滤波、对数压缩与离散余弦变换，将波形变为紧凑的倒谱向量。关键词分类再对照模板或网络模型给出唤醒判决。本文把语音活动检测作为通用管线的一部分加以说明，加速器本身聚焦于特征提取与关键词分类通路，以保持数据通路规整并控制开销。

在本设计中，特征提取采用梅尔频率倒谱系数方法，每帧取 128 个采样点，经过 20 组梅尔三角滤波后输出 13 维系数。模板分类采用向量量化加动态时间规整，前者用聚类方法把训练语音的倒谱特征归纳为各关键词的码本模板，后者计算输入序列与模板之间的累积距离并与预设阈值比较。距离最小且低于阈值的类别即为命中结果，否则保持待机并等待下一段输入。这种两段式分工把可变语速与口音差异交给模板匹配处理，为后续降采样与硬件简化留下空间。

#### 资源瓶颈与模板路线的取舍

已有路线多用深度网络提升识别率，但参数量与片上存储随之膨胀。原文列举的 5 个对照点很具代表性：TCAD 2020 年工作以 10 个词 93% 为目标，功耗 8.2 μW，面积 0.2 mm2，但延迟达 100 ms；JSSC 2023 年工作以 2 个词 97.8% 为目标，功耗仅 0.8 μW，但延迟 29.5 ms 且需 3.6 kB 存储；JSSC 2024 年工作以 5 个词 92.8% 为目标，功耗 1.48 μW，但需 18 kB 存储且延迟 16 ms。

另两条路线说明了另一端的代价。TCASI 2021 年工作用近传感器混合信号处理，将网络阶段延迟压到 0.21 ms，3 个词正确率 95.2%，但面积达 4.38 mm2，功耗达 122.3 μW；VLSI 2019 年工作以 10 个词 87.9% 为目标，延迟与功耗分别为 16 ms 与 18.3 μW，但需 105 kB 片上静态随机存储器。这些数字共同指向同一物理瓶颈：深度网络的矩阵运算与代价矩阵存储难以同时满足小面积与超低延迟。

EchoChat 因此选择另一条技术路线：不用深度网络做分类器，而用梅尔频率倒谱系数做特征提取，用向量量化加动态时间规整做模板分类。优化分为算法与硬件两个层面，算法层面通过数据降采样、算法简化与离线参数预存降低计算量与存储，硬件层面利用流水线、稀疏跳零、近似对数与对角简化提升吞吐。整机作为 E203 RISC-V 的协处理器，配合音频输入输出接口构成面向语音交互的系统芯片。原文在 40 nm 工艺下以后布局仿真给出功耗、性能与面积指标，并在现场可编程门阵列上搭建包含麦克风、播放器与机械手的完整验证平台。

### 回放示例匹配与两级识别框架如何组织语音到唤醒的通路

从任务定义看，系统输入为 1 秒左右的语音片段，输出为距离值与门限比较后的唤醒判决。若最小距离小于阈值则判定为对应关键词并触发反馈，否则保持待机。特征提取负责把波形变为紧凑且具区分度的向量，模板分类负责把输入向量与各关键词模板比较。向量量化离线从大数据中为每个关键词学出代表性码本，动态时间规整在线计算输入与模板的累积距离。

#### 从声音到特征再到距离的总体走向

为建立整体印象，可先看算法模型框图左侧自上而下的特征链路，以及下方特征与模板汇合到判决菱形的回路，注意无有效帧回睡眠与检出关键词后唤醒的两条不同去向。

[![原论文 Figure 2：Architecture of the KWS algorithm model.](https://arxiv.org/html/2612.01391v1/Figure_Algorithm.svg)](https://arxiv.org/html/2612.01391v1/Figure_Algorithm.svg)

*论文图 2：关键词识别算法模型框图，左侧为特征提取链路，下方为模板分类与唤醒判决回路（原论文 Figure 2）。*

像素显示左侧浅绿纵列依次为预加重与成帧加窗、语音活动检测、提取有效帧、128 点快速傅里叶变换、功率谱、梅尔滤波器组、对数压缩与离散余弦变换，箭头单向向下。下方模板分类框内左侧为特征、右侧为来自向量量化的模板，中间以双向动态时间规整连接，向上汇入关键词判决菱形。右侧紫色为语音输入与反馈输出，上方白色横箭头表示语音进入特征提取，中间白色箭头表示无有效帧时返回睡眠。

#### 完整动态时间规整的递推含义

完整动态时间规整要解决语速与口音带来的时间伸缩问题。它允许两条序列以不同速率对齐，目标是找到累积距离最小的对齐路径。式中 a 的第 i 帧与 b 的第 j 帧先算欧氏距离，再加上左方、上方与左上方 3 个前驱累积距离中的最小值，逐格递推至矩阵右下角即为整体距离。

\[D(i,j)=d(a_{i},b_{j})+\min\begin{cases}D(i-1,j),\\ D(i,j-1),\\ D(i-1,j-1)\end{cases}\]

该递推的统计直觉是动态规划下的最优对齐：每一步只允许插入、删除或同步推进，因此三者取最小即保留当前最省的走法。若两条语音内容与节奏完全一致，对角线累积最小，距离接近零；若内容无关或节奏错位，局部距离逐格累加，总距离显著增大。下游直接以该总距离与阈值比较，多关键词时取最小距离者，阈值上下即决定唤醒与否。训练侧则通过调整阈值分布与码本拟合来收紧类内距离、拉开类间距离，门限学习本质上是对该距离统计量的校准。

### 特征提取链路的三处算法手术如何换来存储与速度

特征提取的起点是 4 kHz 采样与 128 点成帧。1 秒语音共 4,000 个采样点，切分为 32 帧，每帧 128 点。原文比较了 96 kHz、16 kHz、8 kHz 与 4 kHz 的存储需求，96 kHz 下梅尔频率倒谱计算需 1 MB 以上内存，超出多数边缘处理器的 256 kB 与 64 kB 上限，8 kHz 约需 113 kB，4 kHz 约需 61 kB。低于 2 kHz 则语音信息损失过大，因此选定 4 kHz，并对 16 kHz 输入做 4 比 1 抽取滤波以适配不同前端。

链路内部依次为预加重、分帧、加窗、语音活动检测、快速傅里叶变换、功率谱、梅尔滤波、对数压缩与离散余弦变换。预加重以 0.97 系数提升高频，128 点变换将时域转为频域，对称性使功率谱只需保留前 65 个频点，20 组三角滤波器按人耳感知加权，离散余弦变换取前 13 阶倒谱系数。原文明确加速器内未实现语音活动检测，因为过零率计算、阈值控制与有效帧筛选会破坏全流水规则数据通路的规整性。

简化手术主要砍掉两处昂贵结构。一是取消 50% 重叠成帧与一阶二阶差分动态特征，只保留静态特征，使帧数与特征维度减半以上。二是把动态时间规整的代价矩阵与回溯路径砍掉，改为固定对角线逐帧相加。原始 32 帧输入与模板逐帧比较需 416 行 416 列矩阵，约 680 kB 乃至 5,184 kB 量级，优化后只需对两个 32 行 13 列矩阵做对应行欧氏距离求和，复杂度由平方级降为线性级。

离线参数优化负责消除运行时三角函数与矩阵生成。采样率与帧长固定后，汉明窗系数、梅尔权重、旋转因子与余弦矩阵均为常量，可预存并直接查表。多数浮点变量集中在负 1.0 到 1.0 之间且具稀疏性，原文将预加重、快速傅里叶变换与离散余弦变换参数量化为 8 位整数，存储下降约 75%，并配以缩放因子补偿精度。对数则以多级前导零计数近似实现，避免浮点对数单元。

对角简化后的距离形式极为硬件友好。它不再搜索路径，只要求输入与模板等长并逐帧对齐求和，控制逻辑与缓存需求大幅下降。式中 K 为帧数，a 的第 i 帧与 b 的第 i 帧算欧氏距离后直接累加，总和即为类别距离。

\[D=\sum_{i=0}^{K-1}d(a_{i},b_{i})\]

该式的物理含义是强制同步比较：假设说话节奏已由截断补零与能量起始对齐大致拉齐，则无需弹性对齐。若两序列等长且内容一致，每项局部距离都很小，总和接近零；若关键词不同或起始仍错位，误差逐帧累积，总和偏大。极端情况下帧数不等即无法直接应用，必须先定长处理。下游将该总和送入阈值判决，多关键词取最小者，阈值学习与码本训练共同决定边界。该路径省掉了矩阵存储与回溯，但也放弃了对语速变化的鲁棒性，这是后文 7 词任务精度下降的主要来源。

### 加速器流水与稀疏近似如何把 1 秒语音压成 32 组 13 维向量

为理解硬件全貌，可沿主机接口进入特征提取单元再进入模板分类单元的方向阅读框图，注意中间环形数据流与右侧处理单元阵列的并行结构，以及奇偶滤波分组与模板存储器的位置。

[![原论文 Figure 5：Detailed architecture of KWS accelerator.](https://arxiv.org/html/2612.01391v1/Figure_KWS_Accelerator.svg)](https://arxiv.org/html/2612.01391v1/Figure_KWS_Accelerator.svg)

*论文图 5：关键词识别加速器细节架构，含主机接口、特征提取单元与模板分类单元的数据走向（原论文 Figure 5）。*

像素显示最左侧为主机接口，内含写入、空闲与读出三态有限状态机，以及写地址映射、读地址映射与中断控制。中间大灰框为特征提取单元，左上为成帧一、预加重与加窗，中部为快速傅里叶变换与功率谱，右下为梅尔滤波，右上为对数、成帧二与离散余弦变换，箭头呈顺时针环形。右侧蓝框为模板分类单元，顶部为数据输入，内部自上而下为缓存、控制逻辑、处理单元阵列、模板存储器、地址控制器与计数器。

以 1 秒 4 kHz 语音为例，张量维度变化清晰可追踪。成帧后为 32 帧 128 点，记为 32 行 128 列。128 点变换利用共轭对称只保留 65 个频点，变为 32 行 65 列。65 列经 20 组梅尔滤波矩阵变为 32 行 20 列。对数不改变形状，离散余弦变换经 20 行 13 列矩阵变为 32 行 13 列，即最终每帧 13 维特征。离散余弦变换按每点 13 周期流式计算，每帧约 19 乘 13 加 13 周期，避免缓存整块多帧矩阵。

电路级优化集中在四点。快速傅里叶变换采用 7 级流水的按时间抽取结构，分左右半部经 128 点、64 点、32 点与 8 点层级直至 4 点与 2 点蝴蝶单元，旋转因子存于系数存储器，结果经倒序重排输出 42 位复数。对数采用分级前导零计数，将 32 位输入分组计数后相减得到 8 位近似值。梅尔滤波只存 20 行 65 列中的非零系数及其边界，奇偶两组交替输出并缩放。预加重以乘 31 右移 5 位近似乘 0.97，加窗系数放大为 10 位有符号整数后右移 7 位保证精度。

模板分类单元同时保留完整版与精简版。完整版用可配置处理单元阵列做前向累加，灵活但控制复杂、缓冲大。精简版只做缩放、相减、平方与累加的二范数对角计算，40 nm、50 MHz 与 0.8 V 下对比显示面积仅 0.002 mm2，下降 84.2%，功耗仅 2.6 μW，下降 99.2%。主机接口基于先进高性能总线，处理器配置寄存器后无需阻塞等待，中断与地址映射保证数据流连续。系统芯片侧以 E203 RISC-V 做控制与调度，加速器做协处理器，音频输入输出经集成电路间声音接口与编解码器对接，外设含通用异步收发器、通用输入输出与集成电路间总线。

### 优化前后耗时存储精度与芯片指标在何种前提下成立

评测公平性需先说清 3 类口径。算法耗时在 50 MHz E203 上以 1 秒语音实测，精度在 65,000 条公开指令集上以 Python 模型评测，硬件功耗、性能与面积为 40 nm 后布局仿真而非流片实测。精度表中的 fp32 与 int8 指运算字长，86.8% 一类为识别指标，阈值按模板分布动态调整并取最近 2 个码本距离平均。现场原型为另一套 300 条自录指令，含英文唤醒、中文家电与机械手指令、鸭叫与环境噪声。

#### 算法耗时与存储的变化

下表为精简后的耗时对比，展示了变换最重的快速傅里叶变换、原最耗时的梅尔滤波、模板匹配与总量，单位见表头毫秒，原文完整 Table 1（本精简表未列出）另含分帧、预加重、加窗、语音活动检测、有效帧提取、功率谱、对数与离散余弦变换各列。

| Algorithm Stage | FE EVF | FE Mel | TC DTW | Total |
| --- | --- | --- | --- | --- |
| Before Optimization (ms) | 3.3 | 63201.87 | 65.34 | 65713.65 |
| After Optimization (ms) | 3.3 | 192.2 | 3.48 | 1168.12 |

优化前处理 1 秒语音在边缘处理器上需约 65,713.65 ms，其中梅尔滤波单项达 63,201.87 ms，因运行时生成 20 组 65 点三角滤波而最重。优化后总量降至 1,168.12 ms，梅尔滤波降至 192.2 ms，降幅最显著，快速傅里叶变换因复数浮点乘加成为新的最重项，动态时间规整仅需 3.48 ms。正文给出特征提取下降 98.23%，模板分类下降 94.67%，总量下降 98.2%，存储由 5,896.6 kB 降至 100.6 kB，模板分类由 5,184 kB 降至 4 kB。需注意本精简表未列出 Improvement 行，逐列降幅不单独复述。

#### 识别精度与硬件开销的比较

下表为 3 类任务下完整版与精简版在两种字长下的识别指标，第四列为识别正确率类指标，第五列为原文标注的宏平均值，末列为相对同任务完整版浮点结果的差值。

| Task | Method | Precision | Accuracy | ΔAcca |
| --- | --- | --- | --- | --- |
| 7 keywords | DTW | fp32 | 86.8% | – |
| 7 keywords | DTW Lite | fp32 | 77.4% | -9.4% |
| 3 keywords | DTW | fp32 | 93.4% | – |
| 3 keywords | DTW | int8 | 93.3% | -0.1% |
| Binary task | DTW | fp32 | 92.9% | – |
| Binary task | DTW | int8 | 93.2% | +0.3% |

7 词任务中完整版浮点为 86.8%，整数量化为 86.1%，差值仅负 0.7 个百分点，说明量化损失有限。精简版浮点降至 77.4%，整数为 76.8%，差值达负 10.0 个百分点，3 词与二分类任务的精简版损失分别为负 6.4 与负 4.0 个百分点左右。可见字长不是主要矛盾，对角简化才是精度下降主因，且词表越大、语速差异越重要时损失越大。该精度低于部分深度网络对照，但换来的是可在微控制器级存储内运行。

下表为加速器后布局仿真的延迟、功耗与面积分解，展示了成帧一、快速傅里叶变换、梅尔滤波、离散余弦变换、动态时间规整与总量，原文完整 Table 3（本精简表未列出）另含预加重、加窗、功率谱、对数、成帧二与主机接口各列。

| Circuit Stage | FEU Framing-1 | FEU FFT | FEU Melb | FEU DCT | TCU DTW | Totald |
| --- | --- | --- | --- | --- | --- | --- |
| Latency (periods) | 506 | 353 | 3 | 247 | 13 | 1192 |
| Power (μW) | 0.31 | 26.5 | 0.36 | 0.72 | 0.03 | 28.33 |
| Area (μm2)c | 10590.88 | 201391.82 | 5318.11 | 4534.89 | 1891.71 | 229161.06 |

总量为 1,192 周期，按 400 kHz 折算 2.98 ms，功耗 28.33 μW，标准单元面积 229,161.06 μm2。成帧一占 506 周期，主要来自主机写入重组，快速傅里叶变换占 353 周期与 26.5 μW，离散余弦变换占 247 周期，精简后动态时间规整仅 13 周期与 0.03 μW。为看清占比，可结合饼图理解模块不均衡性，注意左中右三饼分别为延迟、面积与功耗分解，最右为动静态功耗柱。

[![原论文 Figure 11：Detailed PPA breakdown of the KWS accelerator.](https://arxiv.org/html/2612.01391v1/Figure_PPA_Breakdown.png)](https://arxiv.org/html/2612.01391v1/Figure_PPA_Breakdown.png)

*论文图 11：加速器延迟、面积与功耗按模块分解饼图及动静态功耗柱状分解（原论文 Figure 11）。*

像素显示延迟饼中成帧一占 42.45%，快速傅里叶变换占 29.61%，离散余弦变换占 20.72%，成帧二占 5.29%。面积饼与功耗饼中快速傅里叶变换分别占 87.88% 与 93.54%，为绝对主导。最右柱状显示动态功耗占 95.85%，漏电占 4.15%，说明时钟门控与电源门控仍有优化空间，但整体已被变换单元主导。系统芯片在 50 MHz 下为 12.4 mW 与 1.06 mm2 单元面积，核心 1.34 mm2，其中加速器 0.29 mm2，处理器逻辑仅 0.02 mm2 而存储达 0.62 mm2。

#### 与已有芯片及原型系统的实测表现

下表为与已有关键词识别芯片的横向比较，展示了片上静态随机存储器、功耗、面积与延迟，电压、频率、工艺与算法行在原文完整 Table 5（本精简表未列出细节时）可进一步核对，仅基于本精简表展示列做判断。

|  | TCAD’20 [4] | JSSC’23 [26] | JSSC’24 [33] | TCASI’21 [19] | VLSI’19 [11] | Our acceleratorc |
| --- | --- | --- | --- | --- | --- | --- |
| On-Chip SRAM (kB) | 74.13 | 3.6 | 18 | 0.625 | 105 | – |
| Power (μW) | 8.2 | 0.8 | 1.48 | 122.3 | 18.3 | 28.33 |
| Area (mm2)a | 0.2 | 0.24 | 0.8 | 4.38 | 2.56 | 0.28 |
| Latency (ms) | 100 | 29.5 | 16 | 0.21 | 16 | 2.98 |

本加速器无片上静态随机存储器，面积 0.28 mm2，归一化面积为 1，在展示的 5 组对照中最小，约为 JSSC 2024 年 0.8 mm2 的三分之一。延迟 2.98 ms 仅次于 TCASI 2021 年的 0.21 ms，后者依赖近传感器混合信号计算，频率归一后原文称比 JSSC 2024 年快 54 倍、比 TCAD 2020 年快 21 倍。功耗 28.33 μW 高于 0.8 μW 至 18.3 μW 的 3 组深度网络芯片，但仅为 122.3 μW 的 1/4，且工艺与电压条件并不相同，只能做宽泛比较。系统芯片侧以 128 kB 处理器存储实现 0.4 ms 延迟，在物联网音频系统芯片对照中延迟与面积占优，但同样受工艺与应用差异限制。

原型系统在 Artix-7 现场可编程门阵列上实现，逻辑单元 23,779，加速器占 11,287，数字信号处理单元 45 个。300 条现场指令平均正确率 84.3%，其中 Hi EchoChat 为 86.7%，鸭叫为 93.3%，噪声误触发率低于 3.5%。1 秒语音采集平均 1.04 s，识别仅 0.003 s，1 秒语音反馈平均 1.15 s。需要强调该平均正确率来自小规模自录集，无置信区间与听众规模标注，且与公开集精度口径不同，不可直接等同。

### 边界代价与可复现性核查及选型建议

假设边界首先是工艺与测量口径。加速器与系统芯片结果均为后布局仿真，条件为 0.8 V、125 ℃ 与慢工艺角，未经流片实测，电压温度漂移与后端布线偏差可能改变功耗与时序。40 nm 属于较旧工艺，与 16 nm、22 nm、28 nm 与 65 nm 对照的比较只能看趋势，归一化面积虽做特征尺寸平方归一，但未归一电压频率与存储配置。语音活动检测未进入加速器流水，实际连续音频中的静音筛选收益未在硬件延迟中体现。

未验证的部署范围包括噪声、远场与多人干扰。公开集评测经截断补零与能量起始对齐，并加入小地板值避免低能量帧对数不稳定，真实连续语音的起始偏差可能更大。精简版放弃时间弹性，7 词任务下降约 10.0 个百分点，说明词表扩大或语速差异显著时需谨慎采用对角路径。现场 300 条指令覆盖中英文、动物叫声与噪声，但样本量小且无方差报告，鸭叫高达 93.3% 可能与频谱独特性有关，不代表通用指令集表现。

复现核对需区分三件事。代码与权重均未披露下载信息，本次核验亦无可用作者资源，因此算法阈值学习、码本训练与硬件描述语言实现均无法直接运行。数据方面公开指令集可自行获取，但自录 300 条现场集与录制距离、信噪比未完整披露。系统方面现场可编程门阵列布局与印刷电路板照片已给出，资源利用率表可供对照综合规模，但音频编解码器型号与驱动时序需自行适配。

工程选型上，若目标是微控制器级常开唤醒且词表较小，该方案以无片上静态随机存储器换来小面积与毫秒级延迟，适合作为主处理器协处理器。若词表增至 7 词以上或语速变化大，应保留完整动态时间规整或引入声学活动检测与跳帧策略，并评估 8 位量化在新词表下的阈值重调。若追求最低功耗而非最低延迟，0.8 μW 量级的深度可分离卷积方案仍具优势，只是要接受近 30 ms 延迟与额外存储。任何立项对比都应固定采样率、帧长、词表、阈值策略与测量角落，并同时报告公开集精度与现场小样本表现，避免以单点延迟或单点功耗代替系统权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 4 kHz，帧长 128 点，无重叠成帧，1 秒约 32 帧，每帧 13 维梅尔频率倒谱系数，加速器 400 kHz，系统 50 MHz，原文未披露信噪比与麦克风距离
- **训练与评测数据**：算法精度评测采用 Google Speech Commands Dataset，共 65,000 条 1 秒音频，30 个词类，另做 7 词、3 词与二分类子任务，现场原型用 300 条自录指令含中英文、鸭叫与噪声
- **算力与训练耗时**：边缘处理器评测在 xc7a100tfgg484-2 现场可编程门阵列上运行 50 MHz E203 RISC-V，加速器与系统芯片以 40 nm CMOS 后布局仿真，条件为 0.8 V、125 ℃ 与慢工艺角
- **核心超参数与配置**：预加重系数 0.97，128 点傅里叶变换，20 组梅尔滤波器，13 阶倒谱，汉明窗与三角滤波及旋转因子离线预存并以 8 位整数量化，模板经 k 均值聚类，距离取最近 2 个码本平均
- **推理速度与部署开销**：加速器每帧 1,192 周期，1 秒语音 2.98 ms，28.33 μW，标准单元 0.23 mm2，核心 0.28 mm2，系统芯片 12.4 mW，1.06 mm2 单元，1.34 mm2 核心，现场识别约 0.003 s
- **开源产物与协议状态**：原文未披露代码、权重、数据脚本与演示页面的公开下载信息，按本次核验无可用作者资源，不视为已开源
- **附录与补充材料要点**：原文无独立附录，许可与失效分析散见正文，含向量量化可扩展性说明、时钟与电源门控及现场误触发率低于 3.5% 的记录

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.01391v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：在GSCD三任务上保留DTW fp32基准并设DTW Lite与int8直接消融，量化差距仅-0.7至0.3个百分点可核对。

- 核心优势：40nm后版图归一化面积6项最小延迟2.98ms第二低，E203总耗时与内存分别下降98.2%与98.3%可核对。

- 核心优势：给出MFCC全链路公式与7级流水稀疏梅尔滤波及DTW Lite硬件实现，32×13维度与1192周期时序可核对。

- 主要短板：SoC面积正文与表6记为1.34mm2而表4合计为1.06mm2，原文未解释存在字面口径出入。

- 主要短板：DTW Lite在7关键词上77.4%较DTW fp32基线86.8%回落9.4个百分点，对角路径放弃语速伸缩规整能力。

- 主要短板：FPGA验证仅300条自采样本且录制距离信噪比说话人划分未说明，未覆盖强混响远场且跨工艺对比未归一化。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
