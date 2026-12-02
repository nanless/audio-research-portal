---
title: "BrainPhone: A Passive Side-Channel Attack for Speech and Identity Inference Using Consumer BCI Headsets"
date: 2026-12-01
draft: false
tags: [言语神经解码, CNN, 信号处理, 脑信号, 隐私保护]
categories: [论文速递]
description: "论文追问无麦克风权限的普通应用能否仅凭消费级脑电头环的原始脑电流被动读出佩戴者说出与听到的数字并识别性别与身份，提出覆盖任意电极集的四阶段 BrainPhone 流程，在 20 名参与者 14 通道 128 Hz 数据上以左额 4 电极取得说数字 87.85% 与听数字 86.20% 等结果，代价是实验室单日单设备十类数字与肌电混杂等边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38468"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "被动脑电侧信道 BrainPhone：用消费级头环读出所说所听数字与身份"
paper_digest_original_title: "BrainPhone: A Passive Side-Channel Attack for Speech and Identity Inference Using Consumer BCI Headsets"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38468v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38468v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38468v1.pdf"
paper_digest_primary_task: "言语神经解码"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.neural-speech-decoding","label":"言语神经解码"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.neural","label":"脑信号"},{"facet":"research_focus","id":"research_focus.privacy","label":"隐私保护"}]
paper_digest_primary_method: "CNN"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文追问无麦克风权限的普通应用能否仅凭消费级脑电头环的原始脑电流被动读出佩戴者说出与听到的数字并识别性别与身份，提出覆盖任意电极集的四阶段 BrainPhone 流程，在 20 名参与者 14 通道 128 Hz 数据上以左额 4 电极取得说数字 87.85% 与听数字 86.20% 等结果，代价是实验室单日单设备十类数字与肌电混杂等边界。"
paper_digest_reader_sections: [{"heading":"无提示脑电直流为何能绕过麦克风防线并泄露所说所听","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"BrainPhone 四阶段流程与 1 秒脑电的张量变形记","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"频带分解与逐点向量如何把短窗变成可投票样本","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"检测器与分类器如何用几分钟记录完成训练与自定阈值","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"四电极为何反超全阵列且说听两侧同时泄露","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"电极缩减与连续检测的代价：少通道是否更安全","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"实验室边界、肌电争议与可复现的防御选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Independent Researcher"],"name":"Anuradha Mandal"},{"affiliations":["Texas A&M University, College Station"],"name":"Cagri Arisoy"},{"affiliations":["Texas A&M University, College Station"],"name":"Sonjoy Kumar Paul"},{"affiliations":["Texas A&M University, College Station"],"name":"Nitesh Saxena"}]
paper_digest_abstract_sha256: "d6eb6f7318e2138d8949b1267be3441f6f86f957383cda62a18df7df097dd326"
paper_digest_sidecars: {"citation.bib":{"sha256":"a34a6ee64da0e06b1cfcf08c9e0d72c58f83847df99fd6dbd5d35ff6db4d4290","url":"/audio-research-portal/client/papers/2026-12-01/2611-38468/citation.bib"},"citation.json":{"sha256":"557eddb374311ed9dbdbe7a3227bd4ab8adc72c223c3fb078864996934c4a2e0","url":"/audio-research-portal/client/papers/2026-12-01/2611-38468/citation.json"},"citation.ris":{"sha256":"48c61c32a07d555e1d66c5c5d336324cd8d66424ac8fe30aa3986f4005d5b018","url":"/audio-research-portal/client/papers/2026-12-01/2611-38468/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f6ec4f095826afb445b8e7452124e992bac73f2f88c45e8b2a0a7344243403ff","url":"/audio-research-portal/client/papers/2026-12-01/2611-38468/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a9b2cac84bc61b1a2153b9134235f4d4bdc014d043883bf1177a6e09532c1a15"
paper_digest_api_reader_plan_sha256: "95b3b66a8581225ffe5c0d15313d19f68a27f2ff8333fb24962fc1102bc7aef3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9f7521566ebd69e0f76315b6ea431c3329d3cc5275fd12000b3dfe50d63aeeae"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "691bf4bc71753e49c331004013b785814e13ecb4532baf3437ca6dc4113aac0c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "eff5d6615694bdc59f40c7d60b2881be0da56c5a7f7aa8b2859f57551edaed51"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "51b486bcfc1a7e832d795ddac5b053baceb662ca8260ce45addbe807e3282749"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 被动脑电侧信道 BrainPhone：用消费级头环读出所说所听数字与身份

> 英文题目：*[BrainPhone: A Passive Side-Channel Attack for Speech and Identity Inference Using Consumer BCI Headsets](https://arxiv.org/abs/2611.38468v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[言语神经解码](/audio-research-portal/papers/?concept=task.neural-speech-decoding)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[脑信号](/audio-research-portal/papers/?concept=signal.neural)
- **研究重点**：[隐私保护](/audio-research-portal/papers/?concept=research_focus.privacy)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 7.6/10 | 技术严谨 5.3/10 | 实验充分 6.1/10 | 清晰度 6.6/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Anuradha Mandal：Independent Researcher
- Cagri Arisoy：Texas A&M University, College Station
- Sonjoy Kumar Paul：Texas A&M University, College Station
- Nitesh Saxena：Texas A&M University, College Station

## 📌 核心摘要

**问题与瓶颈：** 受害者佩戴消费级脑机接口 (brain-computer interface, BCI) 头戴设备并通过无线链路持续向第三方应用发送原始脑电图 (electroencephalogram, EEG) 流，在 Emotiv Epoc X 实例中为 14 通道采样且无运行时权限弹窗与录制指示，而麦克风与摄像头均受此类控制保护。攻击者在无音频权限条件下，期望从该神经流中恢复受害者说出或听到的 10 个数字以及性别与身份，以获取个人识别码与验证码等符号秘密。已有脑电攻击依赖主动视觉探针或等待键盘输入，而言语解码研究依赖高密度阵列、受控伪迹处理与已知刺激时间，无法回答被动监听者如何从数小时原始流中找到数秒敏感语音，以及仅有前额少数电极时泄漏是否仍然存在。

**核心思路与方法架构：** BrainPhone 的直觉是言语泄漏集中于左额言语区上方的时频模式而非全头平均，故所有阶段均定义在任意电极集合上并仅用带限幅度流解码。沿单条输入追踪，14 通道原始流被分解为 delta 0.1–4 Hz、theta 4–8 Hz、alpha 8–12 Hz、beta 12–30 Hz 与 gamma 30–40 Hz 共 5 个频段，形成全阵列 70 维而左前 4 电极 20 维的时间序列并按被试与记录做 z-score 归一化。轻量语音事件检测器 EEGNet 以 1 s 窗与重叠滑动扫描无时间戳流，经平滑与阈值形成事件，每个事件截取口语 119 采样约 0.93 s 与听觉 61 采样约 0.48 s 的固定段，每个采样点的各频段瞬时幅度构成特征向量，送入随机森林按电极拓扑划分子集分类并经窗内多数投票得到数字、性别与身份，全程可在手机端从原始流直接计算。

**关键实验与核心代价：** 在 20 名参与者的 Emotiv Epoc X 数据上，采用 80%/20% 留出集划分并按留出特征向量汇总统计的评测设置下，以原文指标名 Acc. 计，左前 4 电极 AF3、F7、F3 与 FC5 的口语数字结果为 87.85%，高于左半球 7 电极最强可比基线的 84.95%，听觉数字结果为 86.20%，高于前额 8 电极最强可比基线的 85.08%，十折交叉验证排序一致且相差 1–2 个百分点，随机猜测均为 10%。同一 4 电极同时以 94.97% 推断说话时穿戴者性别，以 90.89% 在 20 人中识别身份，听觉身份为 83.42% 而对方嗓音性别为 93.27%，作者提示该精度下 4 位个人识别码完整恢复概率为 60% 而 6 位代码为 46%，但明确标注误差不太可能独立而仅具指示性。关键消融显示增加枕区与右半球电极反而引入无关活动而拉低判别力，单电极 AF3 仍保留 72.24% 口语精度，主导工程代价在检测端：在无分割连续流上全阵列以 69.5% 精度召回 77.2% 话语，平均起始误差为 0.37 s 且每分钟 5.6 次误报，4 电极降至 65.4% 精度召回 67.3% 话语，而分类器又无拒绝类。

**适用边界与深读导览：** 结论仅在静坐单任务、单日单设备与 10 个数字词汇条件下成立，未覆盖行走咀嚼与并发负载，未测量无约束语音下的误数字率，口语结果未排除肌电混叠而听觉结果被用作认知泄漏证据。深究带限表示、拓扑子集划分与投票解码细节可查阅下文方法概述和架构，核对分电极与分任务数值及检测误报权衡可查阅下文实验结果。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 无提示脑电直流为何能绕过麦克风防线并泄露所说所听

消费级脑机接口已从临床工具变为游戏冥想与办公外设，Emotiv Epoc X 这类 14 通道无线头环通过 10-20 系统的 AF3 至 AF4 等位置以 128 Hz 连续输出原始脑电。在手机平台上麦克风与摄像头处在运行时权限与录制指示灯之后，而配对一次的头环脑电流可被第三方应用持续读取，应用商店审计未发现针对原始流的逐应用限制，另有研究显示部分商店应用还面临空中窃取风险。用户在数小时佩戴中会说出与听到 PIN 码、验证码、会议口令与支付信息，EEG 耳机与 AR 头显的整日佩戴进一步放大了暴露面。

威胁设定中受害者将头环经 Bluetooth 与手机、电脑或 AR 头显配对并运行陪伴应用，攻击者仅控制收到原始脑电流的普通应用，没有系统漏洞、协议破解与麦克风权限。其目标分为两类，一是语音推断，恢复说出或听到的数字序列，二是画像，获知佩戴者性别并在 20 人中重识别以实现跟踪与定向欺诈。通路包括本地木马化脑游戏或健康应用直接配对记录、Web Bluetooth 网页在一次配对同意后免安装读取、上传原始脑电的云后端被攻破或作恶，以及附近攻击者空中捕获，BrainPhone 对哪条通路送来数据流保持不敏感。

不直接用麦克风恰是攻击的关键，脑电通道绕过了围绕音频建立的运行时提示、持续指示灯与企业禁用麦克风策略。配对同意一次之后再无采样提示，而数据量极小，14 通道至多 16 位 128 Hz 约为 3.5 kB/s，每小时约 13 MB，最优的 4 电极不足每小时 4 MB，约为未压缩 16 kHz 音频的十分之一。检测器仅约 5,000 参数，分类器为随机森林，均可在手机端运行，只需传回检测窗或解码数字。更重要的是麦克风在安静时无信号，而脑电即使在倾听与沉默时仍携带可识别佩戴者的生理结构。

已有工作只给出部分答案，主动攻击需在攻击时刻出示银行与数字图片诱发 P300，首猜正确约 20%，隐藏至 13.3 ms 的阈下探针可削减猜测熵，被动 PEEP 在打字时解码按键相关活动，逐数字真阳性率为 31% 至 48%。脑机接口文献用高密度研究设备在伪影控制与合作被试下证明想象、公开与感知语音可解码，脑电生物识别更达到 97% 至 98% 认证准确率。本文追问的是普通应用在无音频、无外部时间戳、仅靠消费级稀疏头环与短时诱导记录时，能否被动、持续、自定时地读出 10 个均衡数字并同时泄露性别与身份。

### BrainPhone 四阶段流程与 1 秒脑电的张量变形记

与需要视觉探针或等待打字的既有攻击相比，BrainPhone 的增量是完全被动的持久监视加自定时。流程含 4 个阶段，一是按任意电极集 E 的预处理与频带分解，二是连续流中的语音事件检测，三是检测窗的逐点特征表示，四是感知电极拓扑的分类与多数投票解码。每个阶段都以 E 为参数，同一套流程可实例化为 14 通道全阵列、左半球 7 电极、额叶 8 电极、左额 4 电极 AF3、F7、F3、FC5 与单电极 AF3，分别近似研究型设备与低价前额带。核心假设是位置重于数量，左额下回含言语产出的 Broca 区信息最集中，其余通道更多引入噪声。

以 1 秒输入贯穿张量变化最为直观，1 秒 14 通道 128 Hz 输入为 14 行 128 列采样点，经过板载 0.16-43 Hz 与 50/60 Hz 陷波后，再经零相位带通分解为 delta 0.1-4 Hz、theta 4-8 Hz、alpha 8-12 Hz、beta 12-30 Hz 与 gamma 30-40 Hz，得到 5 乘以电极数的带限时间序列，全阵列为 70 维，仍保持每秒 128 帧。每名参与者每会话按维做 z 归一化以去除解剖、阻抗与佩戴差异。检测以 1.0 秒 128 采样点滑窗、75% 重叠即步进 32 点约 0.25 秒扫描，平滑后高于阈值的运行合并为事件。分类段取定长，说任务 119 采样点约 0.93 秒，听任务 61 采样点约 0.48 秒，窗内每个采样点成为一个向量，全阵列 70 维，4 电极 20 维，单电极 5 维，再经窗内多数投票得到窗标签，多个窗拼接即为 PIN 序列。

下图导引右侧四步与左侧日常风险的对应关系，左侧用银行通话与头显会议两个例子点出高价值时刻，银行场景标注社会安全号后 4 位 7 1 8 2，会议场景标注会议码 4 0 1 9 7 8。中部区分本地木马应用与云端泄露两条外传路径，红色实线与虚线分别表示本地外传与云端泄露。右侧纵向四框为连续脑电流、神经信号处理、机器学习分类与 3 类输出，输出同时包括说出或听到的数字、性别与身份，箭头自上而下贯穿。

[![原论文 Figure 2：High-level overview of the BrainPhone neuro-attack framework.](https://arxiv.org/html/2611.38468v1/attack-framework-overview.png)](https://arxiv.org/html/2611.38468v1/attack-framework-overview.png)

*论文图 2：BrainPhone 攻击总览：日常使用经本地或云端通路泄露连续脑电流并依次完成检测与分类（原论文 Figure 2）。*

该图说明防御必须落在原始流与应用边界之间，而非音频链路上。攻击在一次诱导 setup 后不再打扰佩戴者，语音助手式短时朗读即可同时提供语音与间隙样本以训练检测器并选定平滑窗与阈值，性别与身份甚至无需该步骤，只需已知账户下的存档脑电。操作系统已知的 VoIP 通话、拨号器或银行应用前台、会议口令提示等上下文可进一步把长时记录压缩到数秒代码交换期，良性慢状态应用几乎无感。这种把检测找时刻、分类读内容、画像定归属分开的设计，使长时原始流的搜索与解码都可在端侧完成。

### 频带分解与逐点向量如何把短窗变成可投票样本

输入为头环原生采样率的多通道流，Epoc X 为 14 通道 128 Hz，板载 5 阶 sinc 与陷波之后有效带宽 0.16-43 Hz。方法对每通道做零相位带通，得到 5 个经典频带，全阵列即每时刻 70 维，4 电极 20 维，单电极 5 维，仍保持原始采样率。每名参与者每会话按维 z 归一化，去除个体与会话幅值差异，留下哪一频带、在何处活跃的空谱模式。这种表示满足威胁模型的 3 个约束，可在受害者手机上由一组滤波器组算出，适配检测器给出的短窗，并能从几分钟记录中学习。

#### 瞬时幅值向量与拓扑子集

每个检测窗或标注窗贡献固定长度片段，说 119 个向量，听 61 个向量，2,000 个说数字共 238,000 个向量，20,000 个听刺激共约 1,200,000 个向量。未采用窗级带功率、谱熵或独立成分等汇总统计，理由是无需额外窗启发式、手机端代价低、短记录的每个采样点都可参与训练，且窗内可投票吸收单点误差。同一向量服务 3 个目标，仅标签不同。分类器为随机森林，以应对带限样本的非高斯重尾分布，说任务 100 棵树最大深度 20，听任务深度 25。全局用 14 电极，左侧用 7 个左半球位点，前额用 8 个额部位点，左额交集用 AF3、F7、F3、FC5，单传感器仅用 AF3，性别与身份复用左额 4 电极。

下图导引静息与说话在原始波形上的肉眼差异，图中自左至右为基线与 Eight、Five、Zero、Nine、Seven 共 6 列，纵轴自上而下为 AF3、F7、F3、FC5、T7、P7、O1、O2、P8、T8、FC6、F4、F8 与 AF4 共 14 通道。需对比最左平坦基线与右侧各数字列的节律性幅值增大，并注意爆发是否跨多通道同步出现。

[![原论文 Figure 4：Raw 14-channel EEG during rest (left) and five spoken digits.](https://arxiv.org/html/2611.38468v1/time-domain.png)](https://arxiv.org/html/2611.38468v1/time-domain.png)

*论文图 4：静息与 5 个说数字的 14 通道原始波形：说话时出现宽带节律性幅值增大（原论文 Figure 4）。*

像素显示基线段各通道近乎直线，仅尾部轻微漂移，而 5 个数字段均出现明显波动，F3、FC5、T8、FC6 等中部与下部通道振荡最密，AF3 与 AF4 等前极则呈宽缓隆起。Zero 列中部可见陡峭尖波，Seven 列顶部 AF3 隆起突出，说明语音在消费级脑电中留下宽带爆发而非单带变化，且间隙肉眼可辨。这为 1 秒窗区分语音与间隙提供了物理基础，也预示额部位点承载主要差异，与后文左额最优的排序相互印证。

#### 宽带爆发与额区能量集中

下图导引频域与空间分布的联合证据，下方为多通道对数功率谱密度随频率变化曲线，横轴为频率，纵轴为 10 乘以 log10 微伏平方每赫兹，整体随频率衰减。上方 4 个头皮地形图分别对应 6.0 Hz、10.0 Hz、25.0 Hz 与 34.0 Hz，右侧色标由蓝到红表示功率由低到高。需观察高频地形是否比低频更集中于额区，以及谱线在 25 Hz 与 34 Hz 处的分散程度。

[![原论文 Figure 6：Channel spectra (traces) and scalp distribution of power at 6, 10, 25, and 34 Hz (theta, alpha,…](https://arxiv.org/html/2611.38468v1/digit0_spectra.png)](https://arxiv.org/html/2611.38468v1/digit0_spectra.png)

*论文图 6：说数字会话的通道谱与头皮功率分布：25 Hz 与 34 Hz 能量集中于额区（原论文 Figure 6）。*

像素显示 6.0 Hz 时额前已偏暖，10.0 Hz 双额仍有暖区，25.0 Hz 与 34.0 Hz 则在左右额出现深红斑块，枕区偏冷，说明 beta 与 gamma 功率向额区集中。下方谱线在低频分层清晰，高频仍保持数分贝差异，事件相关谱扰动在 FC5 处呈现跨 delta 至 gamma 的宽带功率突发，而非局限于单一节律。这解释了为何仅用 0.5-45 Hz 宽带结构即可检测语音，也指明驱动层噪声应优先加在左额通道与 beta、gamma 频带。

### 检测器与分类器如何用几分钟记录完成训练与自定阈值

语音事件检测器为面向小样本脑电的紧凑卷积网络 EEGNet，在 0.5-45 Hz 带通信号上做二分类。正例为训练记录中标注话语起始的 1.0 秒定长窗即 128 采样点，负例为同组话语间隙中央的等长窗，两类来自同一行为状态且仅相隔约 1 秒，而非任务前静息，因此难度高于区分工作与休息。窗长取能装入约 1.1 秒间隙的最长值且永不补零，避免填充尾部泄露标签。攻击时以 75% 重叠滑动，对逐窗分数平滑后高于阈值的运行合并为事件。几分钟记录同时含语音与间隙，故平滑窗、阈值与合并间隔均在训练半段选定，对照用基于通道带统计的梯度提升树验证可分性并非依赖单一架构。

数字、性别与身份分类器共用上述逐点向量，对 20 名参与者混合后的向量训练单一模型，而非每人一模型，攻击者持有的是包含各佩戴者 setup 记录的混合模型，这对身份任务本就必要。向量已按参与者与记录 z 归一化，随机森林各 100 棵树，说深度 20，听深度 25，经 10 折交叉验证选定。评估采用 80% 与 20% 训练测试划分与 10 折交叉验证两种方式，指标按特征向量计算真阳性率、假阳性率、宏精确率、召回率、F 值与准确率，试验级决策为窗内多数投票。随机猜测为数字 10%，性别 50%，20 人身份 5%，准确率越高越好，假阳性率越低越好。

公平性核查围绕三点展开，一是数据划分按向量混合但检测另做试次不交叠与按人前半训练后半测试，预切分与非切分难度递增，全阵列、左额 4 电极与 AF3 单电极三档对比。二是听任务标签为数字而非说话人，10 种嗓音的声学变异必须被泛化，且听窗仅约 0.48 秒，决策样本少于说的约 0.93 秒。三是非切分按时间重叠 IoU >= 0.3 匹配为命中，报告精确率、召回率、平均起始误差与每分钟误报，全程只用脑电与提示时间戳，未采集任何音频。参与者为 20 人，8 名女性与 12 名男性，说共 2,000 次，听共 20,000 次，性别在说任务取 8 名女性与 8 名男性平衡，听任务经 5 名女性与 5 名男性说话人天然平衡。

### 四电极为何反超全阵列且说听两侧同时泄露

评测协议的公平前提是混合向量上的双重验证与方向明确的指标，文中数字除特别说明均为保留划分，10 折与保留结果相差 1 至 2 个百分点且排序一致。结果均为分类器准确率而非人工听测，缺少 MOS（平均意见分）或 ABX 等主观试听，神经代理指标亦未使用，因此不能直接等同于人耳可懂度。方向上准确率、真阳性率越高越好，假阳性率越低越好，随机猜测线为数字 10%，性别 50%，身份 5%。下文先看说与听的数字识别，再看画像属性，检测的连续流表现留待下一节结合曲线剖析。

#### 说出与听到的数字识别

下表为说数字的精简结果，保留模型名、10 折准确率与保留划分的真阳性率、假阳性率、准确率，5 种电极配置行全部展示，方向为准确率越高越好。本表比较同一保留划分下全部可比配置，说任务窗口更长且含产出动作，听任务窗口更短且嗓音多变，两者难度不同而分表呈现，数字不直接对比。

| Model | 10-fold cross-validation Acc. | 80%/20% held-out split TPR | 80%/20% held-out split FPR | 80%/20% held-out split Acc. |
| --- | --- | --- | --- | --- |
| global-spoken (14) | 75.43 | 0.743 | 0.029 | 74.26 |
| left-spoken (7) | 86.01 | 0.850 | 0.017 | 84.95 |
| front-spoken (8) | 83.92 | 0.820 | 0.020 | 81.97 |
| left-front-spoken (4) | 88.94 | 0.879 | 0.014 | 87.85 |
| onesensor-spoken (1) | 73.69 | 0.722 | 0.031 | 72.24 |

该展示表的保留准确率列逐格核对可见排序成立，全 14 电极 74.26% 已为随机猜测的 7.4 倍却是最弱的多电极配置，左半球 7 电极升至 84.95%，额叶 8 电极 81.97%，左额 4 电极 AF3、F7、F3、FC5 达到 87.85% 为 8.8 倍，单电极 AF3 仍有 72.24%，仅比全阵列低约 2 个百分点。最优 4 电极的真阳性率 0.879，假阳性率 0.014，相当于某一数字的向量被误判为特定另一数字约 70 次之 1。作者据此推算若错误独立，4 位 PIN 整串恢复概率为 \(0.8785^{4}\) 约 60%，6 位一次性码约 46%，真码落在一次替换邻域即 55 候选而非 1,000,000 中的概率为 84%，但同一记录段内误差不太可能独立，故仅为示意搜索空间坍缩量级。

下表为听数字的对应精简结果，行列选择与上表一致，仍展示全部 4 种多电极配置，听窗更短且说话人多变，比较时需注意任务难度并不相同。

| Model | 10-fold cross-validation Acc. | 80%/20% held-out split TPR | 80%/20% held-out split FPR | 80%/20% held-out split Acc. |
| --- | --- | --- | --- | --- |
| global-listen (14) | 72.96 | 0.717 | 0.031 | 71.73 |
| left-listen (7) | 84.68 | 0.828 | 0.019 | 82.83 |
| front-listen (8) | 86.97 | 0.851 | 0.017 | 85.08 |
| left-front-listen (4) | 87.85 | 0.862 | 0.015 | 86.20 |

该展示表的保留准确率列同样逐格成立，全阵列 71.73%，左半球 82.83%，额叶 85.08%，左额 4 电极 86.20% 为 8.6 倍，仅比说低 1.65 个百分点。两点使该数字含金量更高，每数字由 10 名不同嗓音说出且标签为数字，分类器须跨声学变异识别，听窗约 0.48 秒仅为说窗约 0.93 秒的一半。额叶反超左半球与说任务相反，符合理解更双侧的组织，但交集 4 电极对两任务仍最优。含义是攻击者不必等待受害者开口，通话中被读出的验证码与会议中宣布的口令几乎同等泄露，而受害者对倾听侧最少设防。

#### 画像属性与身份追踪

下表为同一左额 4 电极的性别与身份精简结果，保留 10 折准确率与保留划分的真阳性率、假阳性率、准确率，4 行全部展示，性别随机线 50%，身份随机线 5%。

| Model | 10-fold cross-validation Acc. | 80%/20% held-out split TPR | 80%/20% held-out split FPR | 80%/20% held-out split Acc. |
| --- | --- | --- | --- | --- |
| gender-spoken | 94.96 | 0.950 | 0.050 | 94.97 |
| gender-listen | 94.16 | 0.933 | 0.067 | 93.27 |
| user-spoken | 91.25 | 0.909 | 0.005 | 90.89 |
| user-listen | 83.68 | 0.834 | 0.009 | 83.42 |

该展示表显示佩戴者性别在说脑电下达 94.97%，为二分类随机线的 1.9 倍，10 折 94.96% 与保留几乎一致，听脑电下说话人性别达 93.27%，说明倾听者脑电可泄露对话另一方的属性。身份在说脑电下 20 分类达 90.89%，为随机线的 18.2 倍，特定他人误归约 200 次之 1，听脑电下 83.42% 为 16.7 倍，与生物识别文献 97% 至 98% 的量级呼应。对攻击者身份最便利，仅需已知账户下的存档脑电，无需检测器且在沉默倾听时仍有效，同一数据流同时泄露内容、人口属性与归属，未胜出项是听身份明显低于说身份，提示感知响应的个体差异弱于产出加反馈。

### 电极缩减与连续检测的代价：少通道是否更安全

把电极子集视为消融维度时，结论是通道数减少并不单调降低泄露，位置决定暴露。全阵列在说与听上均为最弱，左额 4 电极在两任务同时最优，单电极 AF3 保留大部分泄露，额叶与左半球的相对优劣在说听之间翻转。这种非单调性否定了少电极更安全的直觉，也对应低价前额带的真实风险。检测维度同样做三档消融，全阵列、左额 4 电极与 AF3 单电极，预切分与非切分难度递增，梯度提升树作为架构对照。

#### 无时间戳长流中的召回与误报

下图导引非切分评估的可视化逻辑，图中为一名参与者 P4 说话会话后半段 60 秒，检测器仅在前半段训练。横轴为后半段时间，纵轴为说话概率，蓝色为平滑后逐窗概率，灰色条带为标注话语，红色虚线为训练半段选定的 0.45 阈值，顶部橙色为阈值上运行合并后的检测事件。阅读时沿时间观察概率是否随每段话语升降，以及橙色事件与灰色条带的重合与错位。

[![原论文 Figure 3：Detector output over 60 s of the held-out second half of one participant’s recording (P4); the…](https://arxiv.org/html/2611.38468v1/detector-trace.svg)](https://arxiv.org/html/2611.38468v1/detector-trace.svg)

*论文图 3：参与者 P4 后半段 60 秒检测概率：平滑概率跟随标注话语起伏并越过阈值形成事件（原论文 Figure 3）。*

像素显示蓝色曲线呈约 10 余个周期起伏，每个灰带内多出现 0.7 至 0.9 的峰，间隙回落至 0.2 以下，红色 0.45 阈值横贯中部，顶部橙色短条几乎每个灰带对应一条，仅个别处合并或漏检。这说明概率已跟随话语节律，对该段阈值化即可逐个恢复话语，无需外部时间戳。个别峰形矮宽与间隙抬升预示了后文每分钟数次误报的来源，长时工作时需靠通话与应用前台等上下文门控过滤。

#### 预切分与非切分的数量对比

下表为检测的完整结果，预切分报告 EEGNet 与提升树在保留划分的准确率（单位为 %）及括号内 5 折均值与标准差（单位为 %），非切分报告每人检测器在后半段的精确率与召回率（单位为 %）、平均起始误差（单位为 s）与每分钟误报（单位为次/分钟），3 种电极列全部展示。阅读时先看预切分两行确认可分性是否成立，再看非切分三行对比精确率与召回率的同步变化，以及起始误差与误报随电极减少的走向，由此判断检测器能否在无时间戳条件下给出可用候选窗。

| Setting | Metric | All 14 | AF3, F7, F3, FC5 | AF3 |
| --- | --- | --- | --- | --- |
| Pre-segmented | EEGNet acc. (%) | 88.57 (86.0 ± 1.2) | 84.55 (82.1 ± 1.1) | 82.08 (80.8 ± 1.0) |
|  | Boosted-tree acc. (%) | 81.56 (82.9 ± 1.5) | 81.69 (81.0 ± 1.3) | 78.70 (78.1 ± 1.0) |
| Unsegmented | Precision / recall (%) | 69.5 / 77.2 | 65.4 / 67.3 | 71.6 / 75.5 |
|  | Mean onset error (s) | 0.37 | 0.38 | 0.34 |
|  | False alarms / min | 5.6 | 5.8 | 4.9 |

预切分中 EEGNet 以 88.57% 区分 1 秒语音窗与话语间隙，5 折 86.0% ± 1.2%，提升树 81.56% 证明可分性不系于单一架构，4 电极 84.55% 与单电极 82.08% 仅下降数个百分点。非切分中全阵列以 69.5% 精确率召回 77.2%，平均起始误差 0.37 秒，61 分钟保留记录上每分钟 5.6 次误报，4 电极 65.4% 与 67.3%，单电极 71.6% 与 75.5% 反超 4 电极，构成该节的例外，绝不可写为全面高于。PIN 为连续爆发，抓住四分之三起始已足以给出候选窗。代价是负类取自同组间隙而非任务前静息已属偏难，行走、咀嚼与并发负荷未测量，误报在运动中必上升，且框架无拒绝类，日常对话的非数字语音将被强制判为数字，误数字率未测量。

### 实验室边界、肌电争议与可复现的防御选型

实验室条件构成首要边界，参与者静坐单任务，同日完成全部记录，未测量行走、打字、咀嚼与并发认知负荷，检测误报在运动中将上升，耳机隔日重戴的稳健性亦未验证。单设备评估限制外推，仅用 Emotiv Epoc X，4 电极结果提示可迁移至覆盖左额的 5 通道 Insight 与单电极 MindWave，单电极说数字 72.24% 支持该推测，但采样率、电极材质与板载滤波跨厂商不同。词汇仅为 10 个数字，26 字母或开放词汇面临更大标签空间与更低准确率，双数字词与连续语音还将考验切分，框架对每窗强制输出数字，在仅含数字的诱导数据上未能量化日常对话的误数字率。

信号归属需诚实面对肌电争议，构音的面部与下颌肌电比皮层脑电大数个量级且被额电极优先拾取，公开语音脑电史多次出现神经效应被肌电解释的先例，作者亦不声称说任务为纯神经，左额说模型几乎必然受益于肌电成分，对攻击者这无关紧要。关键证据在听任务，无构音的同一 4 电极仍达数字 86.20% 与说话人性别 93.27%，说明通道携带超越肌电的认知信息， definitive 归因需同步面部肌电记录，留待未来工作。这种说听互补使防御不能以去除肌电为借口。

复现前提是三件不同事，代码是否开源、权重是否提供下载、系统是否可直接运行，本文均未满足。原文未给出下载链接，记录存于加密机构服务器且不公开原始记录，仅计划公开分析流程与去标识聚合特征，本次核验亦未发现可用公开资源。附录给出单被试原始波形、FC5 谱扰动、6 Hz、10 Hz、25 Hz 与 34 Hz 地形图及 20 名参与者与 10 名说话人的人口划分，可用于核对电极与划分，但不足以一键复现。评估细节已披露采样率、窗长、树数与深度、划分与 IoU >= 0.3 匹配，可作为复刻起点。

工程选型应把防线前移至原始流与应用边界，作者提出四项未实证的对策。一是语义权限而非原始访问，系统与驱动只暴露专注度等派生信号，原始脑电需单独授权与指示灯，措辞落在推断层面。二是上下文最小化，通话中、麦克风开启或密码框聚焦时暂停或重降采样第三方脑电流，数秒暂停即可同时拿掉分类窗与检测线索。三是驱动层噪声，重点加在左额通道与 beta、gamma 频带，在保留粗带功率趋势下打散单点分类，效用与隐私权衡待测。四是登记卫生，边录脑电边说指定内容的诱导需经系统对话框明示，与说话人注册流程对齐，但不能阻止性别与身份推断，须与前三项互补。在耳机日常化之前关闭该缺口，比事后追补成本更低。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Emotiv Epoc X 14 通道 128 Hz 板载 5 阶 sinc 滤波有效带宽 0.16-43 Hz 与 50/60 Hz 陷波 5 频带为 delta 0.1-4 Hz theta 4-8 Hz alpha 8-12 Hz beta 12-30 Hz gamma 30-40 Hz 说窗 119 采样点约 0.93 秒听窗 61 采样点约 0.48 秒检测窗 1.0 秒 128 采样点 75% 重叠原文未披露延迟与 RTF
- **训练与评测数据**：20 名参与者含 8 名女性与 12 名男性 13 名 25-34 岁 6 名 35-44 岁 1 名 45 岁以上说任务每人 100 次共 2,000 次听任务每人 1,000 次共 20,000 次听刺激来自 10 名录制说话人含 5 名女性与 5 名男性仅记录脑电与提示时间戳未采集音频
- **算力与训练耗时**：原文未披露 GPU 型号数量训练步数与耗时仅说明检测器约 5,000 参数与随机森林可在手机端运行
- **核心超参数与配置**：EEGNet 二分类 1.0 秒窗 0.5-45 Hz 带通随机森林 100 棵树最大深度说任务 20 听任务 25 十折交叉验证与 80% / 20% 划分逐参与者逐记录 z 归一化窗内多数投票 IoU &gt;= 0.3 匹配
- **推理速度与部署开销**：14 通道约 3.5 kB/s 每小时约 13 MB 四电极不足每小时 4 MB 检测器约 5,000 参数随机森林推理开销可忽略只需传回检测窗或数字原文未披露 RTF 延迟与显存
- **开源产物与协议状态**：原文未给出代码权重或数据下载链接说明记录存于加密机构服务器不公开原始记录仅计划公开分析流程与去标识聚合特征本次核验未发现可用公开资源
- **附录与补充材料要点**：附录展示单名参与者静息与 5 个说数字原始波形 FC5 事件相关谱扰动与 6 Hz 10 Hz 25 Hz 34 Hz 地形图 beta 与 gamma 额区集中另附 20 名参与者年龄性别与 10 名说话人性别划分

<details>
<summary>📎 论文与评分元数据</summary>

排名：后50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38468v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：左前4电极口语87.85%听觉86.20%远超10%随机猜测，十折与留出排序一致且性别94.97%身份90.89%同步泄漏。

- 核心优势：嵌套电极直接消融证明位置重于数量，单电极AF3仍保留72.24%且检测器经梯度提升树对照与无分割77.2%召回验证。

- 核心优势：全管线定义在任意电极集合上，检测器以1s窗75%重叠滑动解决无时间戳定位问题，可实例化于14通道至单电极设备。

- 主要短板：数字按混合特征向量划分致同窗119或61采样向量分属训练测试，可能抬高87.85%与86.20%精度，检测器试次不交叠而数字未采用。

- 主要短板：口语结果几乎肯定含肌电成分却未做面部EMG同步记录，单日单设备静坐单任务且框架无拒绝类，日常误数字率未测量。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
