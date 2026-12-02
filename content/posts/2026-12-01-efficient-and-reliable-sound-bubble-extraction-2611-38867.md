---
title: "Efficient and Reliable Sound Bubble Extraction for Hearables"
date: 2026-12-01
draft: false
tags: [目标说话人提取, 对比学习, 语音, 多通道]
categories: [论文速递]
description: "针对耳机按半径保留近处语音而抑制远处语音时计算量大与偶发选错会打断对话的问题，本文提出仅需 0.13 M 参数与 1.05 GMACs/s 的半径条件网络与双半径对比训练，在实录混合上将两类失败率降至 0.50% 与 1.00% 并大幅提升抑制比，代价是仿真失败率仍超 15% 且结论依赖特定 8 麦克风阵列与实录重混数据。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38867"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "轻量因果声气泡提取如何兼顾连续半径选择与耳机算力"
paper_digest_original_title: "Efficient and Reliable Sound Bubble Extraction for Hearables"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38867v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38867v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38867v1.pdf"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.multichannel","label":"多通道"}]
paper_digest_primary_method: "对比学习"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对耳机按半径保留近处语音而抑制远处语音时计算量大与偶发选错会打断对话的问题，本文提出仅需 0.13 M 参数与 1.05 GMACs/s 的半径条件网络与双半径对比训练，在实录混合上将两类失败率降至 0.50% 与 1.00% 并大幅提升抑制比，代价是仿真失败率仍超 15% 且结论依赖特定 8 麦克风阵列与实录重混数据。"
paper_digest_reader_sections: [{"heading":"鸡尾酒会中按距离保留近处语音为何难以兼顾开销与可靠","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"轻量因果网络与连续半径查询构成的耳机提取流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"空间特征编码与压缩频带建模如何支撑目标重建","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双半径配对对比与尾部加权如何强化半径选择","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"实录与仿真混合上平均质量与失败率如何变化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"损失特征与训练数据消融及半径扫描揭示何种归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与耳机选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Southern University of Science and Technology, Shenzhen, China"],"name":"Shulin He"},{"affiliations":["Southern University of Science and Technology, Shenzhen, China"],"name":"Tongtao Ling"},{"affiliations":["Southern University of Science and Technology, Shenzhen, China","Inner Mongolia University, Hohhot, China"],"name":"Pengjie Shen"},{"affiliations":["Southern University of Science and Technology, Shenzhen, China"],"name":"Yuxuan Ma"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei, Shenzhen, China"],"name":"Yue Qiao"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei, Shenzhen, China"],"name":"Fan Fan"},{"affiliations":["Southern University of Science and Technology, Shenzhen, China"],"name":"Zhong-Qiu Wang"}]
paper_digest_abstract_sha256: "cf7af41878a1fc4bab96b01281a52fe3958031bbbad267fd2cafbf6b5d5d1e2a"
paper_digest_sidecars: {"citation.bib":{"sha256":"51b7cc64a271f8670a17582e5964a98b15c7aa41259923022ad1841ae0913c1a","url":"/audio-research-portal/client/papers/2026-12-01/2611-38867/citation.bib"},"citation.json":{"sha256":"76b973de721aadea69b791cafacb1a86ddbec6b7cc63263d8315d782d29c0570","url":"/audio-research-portal/client/papers/2026-12-01/2611-38867/citation.json"},"citation.ris":{"sha256":"2bfd79f8f89b553f8b08e965b32bb595039921d062375c60770afa83de8be43d","url":"/audio-research-portal/client/papers/2026-12-01/2611-38867/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e770109e1326ed59901bb0cb6d261c9f39a74752958d1bf30ce01757a7558896","url":"/audio-research-portal/client/papers/2026-12-01/2611-38867/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cd7e651259ed13f74044c617c0485e8d7c02d4f78464f32b5efe857a461a14cf"
paper_digest_api_reader_plan_sha256: "2d7e549a82df9711c6da213c276eeba5062daa8a03ec96fc7f9c4b4cef36187c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e48938cce6a37c596e7c10a4de93af02f70f3c466311d8366bdcd01eb6da5831"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "e6fa2be3db3442999ac989cb92b803b0f90f8d4a6fa83e118a55ea993761754a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "adf77830b67770367391fde60997a29ebd89cf871062eb0c6f0858aac8c84456"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "418aae05e4149d98a448e12eaca551cfe860ad30bf8f5d04b65b330d6908faf7"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 轻量因果声气泡提取如何兼顾连续半径选择与耳机算力

> 英文题目：*[Efficient and Reliable Sound Bubble Extraction for Hearables](https://arxiv.org/abs/2611.38867v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 6.7/10 | 影响力 5.3/10 | 开源 1.5/10 | 可复现 5.6/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Shulin He：Southern University of Science and Technology, Shenzhen, China
- Tongtao Ling：Southern University of Science and Technology, Shenzhen, China
- Pengjie Shen：Southern University of Science and Technology, Shenzhen, China；Inner Mongolia University, Hohhot, China
- Yuxuan Ma：Southern University of Science and Technology, Shenzhen, China
- Yue Qiao：Institute of Media Technology and Experience Design, Huawei, Shenzhen, China
- Fan Fan：Institute of Media Technology and Experience Design, Huawei, Shenzhen, China
- Zhong-Qiu Wang：Southern University of Science and Technology, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 日常鸡尾酒会场景要求按空间半径保留附近说话人并抑制半径外语音，输入为头戴设备采集的 8 通道混合语音与连续半径查询，输出为半径内目标在参考麦克风处的直达声。按说话人身份或方向选择目标语音的路线无法表达距离选择，而半径条件提取的代表实现依赖时频网格网络，复现的 8 麦克风基线需要 8.24 GMACs/s，远超耳戴设备预算。更关键的是偶发选择错误会误抑制半径内语音或残留半径外语音，直接打断对话连续性，而平均指标难以暴露尾部风险，根因是轻量因果模型容量有限且单半径监督未约束选择随半径的变化，距离边界附近区分不足。

**核心思路与方法架构：** 本文以半径条件 TF-SkiMNet 替换重型主干并引入半径对对比训练，推理侧不增加开销。16 kHz 波形经 320 点短时傅里叶变换、20 ms 平方根汉恩窗与 10 ms 跳长得到 161 个频点的复谱，同步提取参考通道幅度、7 对通道间相位差正余弦与 13 对通道间电平差等空间特征。4 路特征经因果时间卷积编码相加后，与经 2 层线性映射的归一化半径嵌入在每个时频点相加，再经等效矩形带宽固定矩阵将 161 个频带压缩为 30 个低频带加 54 个映射带，送入 6 个处理块。每个处理块以局部频谱卷积、帧内双向长短时记忆网络与因果时间卷积刻画时频模式，前 5 个块后接跨频带共享权重的因果子带长短时记忆网络捕捉长时依赖，通道数与隐层均为 22，总参数量为 0.13 M。重建分支以限幅在负 1 到 1 的复数掩码作用于参考谱后逆变换输出波形，语音活动检测分支提供帧级监督，投影分支仅用于训练并在推理时移除，全程因果支持流式推理，除用预训练单通道模型去噪得到单通道参考外，原文未说明主网络冻结与否，同一混合的双半径监督与对比损失直接约束输出应相同或相异，从而强化距离边界。

**关键实验与核心代价：** 在 4 种干扰组合的仿真与实录混合上，仿真查询 1 m、1.5 m 和 2 m，实录查询 1 m，目标存在报告尺度不变信号失真比提升值（SI-SDRi，越高越好 ↑）与宽带感知语音质量评估（PESQ-WB，越高越好 ↑），目标缺失报告能量抑制比（ESR，越高越好 ↑），另报告 FSI 与 FESR（分别低于 6 dB 和 15 dB 的失败率，均越低越好 ↓）。实录上完整系统 M3 平均 SI-SDRi 为 12.50 dB，高于轻量基线 M1 的 11.83 dB，ESR 为 68.53 dB，高于 M1 的 36.89 dB，FESR 为 1.00%，低于 M1 的 8.00%，FSI 为 0.50%，低于 M1 的 1.00%，开销为 0.13 M 参数与 1.05 GMACs/s，低于 M1 的 1.09 GMACs/s。仿真上 M3 的 SI-SDRi 为 9.18 dB，与 M1 的 9.22 dB 可比，ESR 为 57.14 dB，高于 M1 的 32.76 dB，但 PESQ-WB 为 1.94，略低于 M1 的 2.00。半径扫描显示仿真 PESQ-WB 为 2.90，高于 M1 的 2.77，实录扩展短时客观可懂度（eSTOI，越高越好 ↑）为 0.742，高于 M1 的 0.379，实录 ESR 为 50.57 dB，高于 M1 的 33.45 dB，实录 PESQ-WB 为 1.64，高于 M1 的 1.29，全文未提供人工主观平均意见分（MOS，越高越好 ↑）。消融显示加入语音活动检测将实录 FSI 从 7.50% 变为 1.75%，但仿真 FESR 从 18.00% 变为 29.00%，加入尾部损失后者回到 16.00%，再加入半径对对比训练将仿真 SI-SDRi 从 8.40 dB 恢复为 9.18 dB 并将实录 FSI 从 2.00% 变为 0.50%，移除等效矩形带宽压缩则开销升至 1.87 GMACs/s 且实录 FESR 升至 12.00%。

**适用边界与深读导览：** 上述结论成立于至多 1 个半径内目标、查询半径在 0.8 m 到 2 m、8 麦克风双耳杯阵列与 16 kHz 采样的条件下，训练依赖英语 LibriSpeech 仿真与 10 名佩戴者中 5 人实录的重混，未覆盖半径内多说话人、移动说话人、超过 1.2 s 强混响与其他语种设备的泛化，单仿真训练在实录上 SI-SDRi 仅 1.22 dB 即提示域失配风险。欲深究复数掩码重建与对比损失公式可查下文方法概述和架构与细节详述，消融与半径扫描完整数字可查下文实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://heshulin.github.io/rc-tf-skimnet-demo/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://heshulin.github.io/rc-tf-skimnet-demo/#recording-protocol> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 鸡尾酒会中按距离保留近处语音为何难以兼顾开销与可靠

在多人同时说话的鸡尾酒会场景中，听者需要从混响、噪声与竞争说话人中聚焦目标语音。已有目标语音提取多依赖说话人身份或方向线索，前者需要注册目标音色，后者保留特定角度。这两种线索都无法直接实现日常常见需求，即保留近处一定半径内语音，同时抑制半径外远处语音。距离线索与身份方向存在本质差异，同一方向可能同时存在近处目标与远处干扰，仅靠指向无法区分远近。

声气泡任务将半径作为连续查询条件，模型输入多通道混合与半径值，输出半径内说话人的直接路径语音。先前工作以时频网格网络为骨干，支持离散与连续半径控制，但复现的 8 通道实现需要 8.24 GMACs/s，远超典型头戴设备的处理预算。轻量化不仅是压缩参数量，还需保持因果实时结构，使耳机端能够逐帧输出而不依赖未来信息。

可靠性是另一核心矛盾。系统可能错误抑制半径内语音，也可能残留半径外语音，即使偶发错误也会打断对话连续性。因此平均信噪比提升不足以保证体验，必须同时降低低分样本比例。形式上，记耳机记录为 8 通道信号，查询为 \(d\)，距离为 \(r_{k}\) 的说话人集合为满足距离不大于查询的子集。原文假设目标至多为一位，目标定义为该子集内说话人在 0 号参考麦克风处的直接路径之和，模型记为对混合与半径的映射。

本文提出半径条件时频跳跃记忆网络，在 16 kHz 采样下以 0.13 M 参数与 1.05 GMACs/s 实现连续半径提取，并提出半径配对对比训练，在不增加推理开销前提下强化半径选择。评测同时覆盖仿真混合与头戴原型实录混合，指标包括目标存在时的信噪比改善与感知质量，以及目标缺席时的能量抑制比与两类失败率，从而检验平均性能与可靠性的联合改进。

### 轻量因果网络与连续半径查询构成的耳机提取流程

与轻量网格基线相比，新网络保留因果实时骨架，但替换重型建模模块。基线在相似量级下将隐通道与循环隐尺寸设为 23，新网络设为 22，使参数量同为 0.13 M，计算量为 1.05 GMACs/s 与 1.09 GMACs/s，具备可比性。实质增量有三处，一是引入通道间幅度差与相位差等空间特征，二是加入连续半径嵌入并在每个时频点相加，三是用固定等效矩形带宽映射压缩频带，并以分频带因果长短期记忆替代全局时间记忆且跨频带共享权重。

信号规格决定端到端形状。以 1 秒 16 kHz 参考为例，波形含 16,000 个采样点。320 点短时傅里叶变换采用 20 ms 平方根汉恩窗与 10 ms 跳跃，得到约 100 帧与 161 个频带。8 通道混合经变换后形成多通道复谱，分别导出实虚部、参考幅度与多对幅度差相位差特征。半径查询经归一化映射到 0 到 1 区间，再经两层线性分别得到 16 维与 22 维嵌入。原型硬件将 8 个麦克风置于左右耳罩，每罩含中心与圆周 3 个麦克风，圆半径为 2.8 cm，0 号为参考，下文原图展示该硬件与控制界面。

[![原论文 Figure 1：Prototype device and web-based control interface.](https://arxiv.org/html/2611.38867v1/headset_complete.png)](https://arxiv.org/html/2611.38867v1/headset_complete.png)

*论文图 1：头戴 8 麦克风原型实物与网页半径控制界面，展示部署链路与连续查询交互方式（原论文 Figure 1）。*

原图左侧为俯视实物，白色头戴左右耳罩外侧各可见 4 个绿色麦克风小板，多彩排线汇入麦克风接口板，再经黑色线缆连接银色 Raspberry Pi 5 硬件盒，另有充电宝与有线耳机。右侧为网页控制界面，上方显示运行状态，中间收听半径显示为 1.0 m 并提供 1.0 m、1.5 m 与 2.0 m 三档按钮，下方为播放音量与启动停止控件。该图说明评测与演示均在真实头戴链路上完成，半径查询为用户可调的连续变量，而非仿真中的固定几何。

3 套系统配置澄清公平比较前提。全部系统使用 6 个处理块与相同短时傅里叶变换设置，半径范围均为 0.8 m 至 2.0 m。M1 为网格基线，采用频率轴 3 倍下采样再转置恢复的压缩方式与基础损失。M2 为新网络仅用重建损失，用于验证架构本身。M3 为同架构加语音活动检测、尾部损失与配对对比的完整训练，用于验证训练策略。隐通道与循环隐尺寸的微调使三者在参数量与计算量上处于同一量级。

| System | C | H | Frequency Compression | Loss |
| --- | --- | --- | --- | --- |
| M1: TF-GridNet[15] | 23 | 23 | Factor 3 | ℒBASE |
| M2: RC-TF-SkiMNet | 22 | 22 | ERB | ℒSEP |
| M3: RC-TF-SkiMNet | 22 | 22 | ERB | ℒFULL |

该配置表表明，性能差异并非来自参数量碾压，而是来自频带压缩方式与损失设计。M1 与 M2 在计算量上仅相差 0.04 GMACs/s，M2 与 M3 架构完全相同，推理开销一致。因此后续平均质量与失败率的变化可归因于等效矩形带宽压缩、空间特征利用与训练目标，而非单纯增大模型。推理时投影分支被移除，对比训练不带来任何额外计算。

### 空间特征编码与压缩频带建模如何支撑目标重建

输入端将声学与查询解耦编码。记时帧为时间索引，频带为频率索引，通道为麦克风索引，复谱为对应系数。实虚部保留多通道相位结构，参考幅度突出目标通道能量，幅度差取对数幅度比，相位差取相位角之差并取正弦余弦以避免角度跳变。相位差对集合含 7 对跨左右耳罩组合，幅度差在此基础上再增 6 对。半径经减 0.8 除 1.2 归一化，保证 0.8 m 对应 0，2.0 m 对应 1，使不同查询处于同一数值范围。

4 路声学特征各经因果时间卷积、层归一化与参数化修正线性单元，得到 22 通道隐表示后直接相加，避免通道维度膨胀。半径嵌入经两层线性与非线性得到 22 维向量，在每个时频点与声学融合特征相加，从而全局调制选择行为。随后固定三角矩阵将 161 个频带中保留 30 个低频带，其余映射为 54 个压缩带，总带数降至 84，大幅减少后续循环建模的频带数。该压缩矩阵固定不变，无需学习。

[![原论文 Figure 2：Architecture of RC-TF-SkiMNet.](https://arxiv.org/html/2611.38867v1/rc_tfskim_network.svg)](https://arxiv.org/html/2611.38867v1/rc_tfskim_network.svg)

*论文图 2：半径条件网络三段结构，声学与半径编码融合后经压缩建模与三分支输出（原论文 Figure 2）。*

原图将流程分为输入处理、骨干与输出处理三栏。左侧半径经半径编码器，混合经实虚部、幅度、幅度差与相位差四编码器，相加后送入骨干。中间先经等效矩形带宽压缩，再交替堆叠时频跳跃记忆块与子带时间模块，最后一个块输出共享特征。右侧 3 分支并行，顶部重建分支结合参考谱经转置恢复分辨率并预测复数掩膜，掩膜实虚部经双曲正切限于负 1 到 1 之间，乘到参考谱逆变换得波形。中间语音活动检测分支沿频率平均后逐帧输出有声分数，底部投影分支沿时间频率平均后经两层线性与归一化得单位向量，仅用于训练。

麦克风几何是空间特征的物理基础。左右耳罩各 4 个麦克风的布局决定幅度差与相位差对远近与方向的敏感性，头影效应使左右耳信号存在系统性差异，混响与佩戴偏移又会扰动理想相位。下图给出左右圆阵的编号与间距，为理解 7 对相位差与 13 对幅度差的选取提供依据，也为后续消融中移除某类特征导致失败率上升埋下伏笔。

[![原论文 Figure 3：Microphone-array geometry of left and right earcups.](https://arxiv.org/html/2611.38867v1/microphone_layout.svg)](https://arxiv.org/html/2611.38867v1/microphone_layout.svg)

*论文图 3：左右耳罩各 4 麦克风圆阵编号与 2.8 cm 半径及 120 度夹角几何（原论文 Figure 3）。*

原图左右各一圆，虚线圆半径标注为 2.8 cm。左侧圆心为蓝色 0 号参考麦克风，顶部为 1 号，左下为 2 号，右下为 3 号，1 号与 3 号之间夹角标注为 120 度。右侧圆心为 4 号，左侧为 7 号，右上为 6 号，下方为 5 号，4 号与 6 号之间同样标注 120 度。该对称布局使跨耳罩对能够捕捉双耳差异，耳罩内对捕捉局部曲率，共同支撑距离相关的细微电平与相位变化。

### 双半径配对对比与尾部加权如何强化半径选择

训练需同时解决重建保真、帧级有声判别、半径敏感性与难例加权。每个主查询先用波形与频谱损失监督波形，随后对同一混合的第二半径引入配对监督与特征对比，最后对主查询中最差 1/4 按条件风险价值加权。投影分支在推理时丢弃，因此配对对比不增加运行计算。以下按重建、配对对比、尾部加权与总目标的顺序展开。

\[\mathcal{L}_{\mathrm{SEP}}=\mathcal{L}_{\mathrm{SNR}}+\mathcal{L}_{\mathrm{RI}}+\mathcal{L}_{\mathrm{MAG}},\]

该式为单查询分离损失，由时域负信噪比、功率压缩实虚部 L1 与功率压缩幅度 L1 相加而成，压缩指数为 0.3 并按参考输入压缩幅度归一化。物理直觉是时域项保持整体能量与相位对齐，频域两项在压缩域均衡大小声差异，避免大能量频带主导梯度。当估计完全正确时三项均趋小，完全错误或静音误输出时损失显著增大。输出波形与掩膜经可微短时逆变换与谱运算连接，使梯度可回传至编码器、骨干与解码器，驱动掩膜向保留目标与抑制干扰方向更新。

#### 双半径配对与特征对比

同一混合的目标仅在半径跨过说话人时变化，据此构造主查询 \(d\) 与第二查询 \(d'\) 的配对。若两者选择集合相同则为正对，包括同选同一说话人与同选空，若一有目标一无目标则为负对。共享投影头将共享特征沿时间频率平均为单个嵌入，经层归一化、两层 64 维线性与单位化得向量，对余弦相似度施加对比约束。该设计直接监督选择应如何随半径改变，而非仅监督单个半径的波形。

\[\mathcal{L}_{\mathrm{RPCT}}(d,d^{\prime})=\begin{cases}1-c,&\mathcal{I}(d)=\mathcal{I}(d^{\prime}),\\ [\max(0,c-\mu)]^{2},&\mathcal{I}(d)\neq\mathcal{I}(d^{\prime}),\end{cases}\]

该式以余弦相似度 \(c\) 为核心，正对损失为 1 减 \(c\)，负对损失为超过边际 \(\mu\) 部分的平方，边际取 0.2。正对要求两向量趋于同向，相似度趋 1 时损失趋 0，反向时损失最大。负对在相似度不大于 0.2 时不惩罚，避免过度推远已分离的特征，仅当两者仍相似时施加二次惩罚。投影向量参与对比的梯度经共享特征回传，促使骨干在不同半径下产生可区分的表征，而推理时该分支移除，不影响掩膜路径。

[![原论文 Figure 4：Illustration of RPCT.](https://arxiv.org/html/2611.38867v1/paired_radius_relation.svg)](https://arxiv.org/html/2611.38867v1/paired_radius_relation.svg)

*论文图 4：双半径配对对比示意，同选为正对要求相似，一出一空为负对要求区分（原论文 Figure 4）。*

原图左右并列两组同心圆。左侧负对画小半径与大半径，黑点为头戴，白圈说话人位于两圆之间，标注一为静音一为语音，要求余弦不大于边际。右侧正对画中等与更大半径，白圈同时位于两圆之内，标注同选同一语音，要求余弦趋 1。该图直观表明，正负划分不依赖内容相似度，而依赖半径包含关系是否改变目标集合，这正是距离选择区别于说话人选择的本质。

#### 尾部加权与总目标构成

难例加权需先量化主查询质量。对目标存在查询用改善量，对目标缺席查询用能量抑制比，两者均以分贝表示。前者为估计与目标的尺度不变失真比减去输入与目标的对应值，后者为输入能量与估计能量比的对数，极小量取 0.00000001 防止除零。随后在每组内取最差 25% 样本平均惩罚，阈值分别取 6 dB 与 15 dB，与失败率定义对齐。

\[q_{d}=\begin{cases}\operatorname{SI-SDR}(\hat{y}_{d},y_{d})-\operatorname{SI-SDR}(x_{0},y_{d}),&y_{d}\neq\mathbf{0},\\[3.0pt] 10\log_{10}\!\bigl[(\|x_{0}\|_{2}^{2}+\epsilon)/(\|\hat{y}_{d}\|_{2}^{2}+\epsilon)\bigr],&y_{d}=\mathbf{0}.\end{cases}\]

该式分两种情况给出分数。当目标非零时，改善量为正表示提取优于未处理，负值表示损伤目标或引入干扰。当目标为零向量时，抑制比越大表示残留越小，理想空输出对应较大分贝。极端上，若目标存在但模型输出静音，改善量为大的负数，惩罚经对数指数函数放大。若目标缺席但模型原样透传，抑制比接近 0 dB，同样触发大惩罚。这些分数经尾部平均后加权入总损失，迫使模型关注低分长尾，而非仅优化均值。

\[\mathcal{L}_{\mathrm{FULL}}=\mathcal{L}_{\mathrm{SEP}}+\lambda_{v}\mathcal{L}_{\mathrm{VAD}}+\lambda_{a}\mathcal{T}_{a}+\lambda_{n}\mathcal{T}_{n}+\lambda_{p}\mathcal{L}_{\mathrm{RPCT}},\]

该式为总损失，由分离损失、语音活动检测损失、两组尾部损失与配对对比损失加权相加，权重分别为 0.1、0.05、0.05 与 0.25。语音活动检测为帧级二元交叉熵，促使共享特征区分有无目标帧。尾部两项分别对应目标存在与缺席组，对比项仅用于仿真混合。基线的基础损失在目标存在时用负波形信噪比，缺席时用波形平均绝对值乘 50，缺乏活动与对比监督。所有可学习参数在联合目标下更新，推理仅保留重建与活动路径。

### 实录与仿真混合上平均质量与失败率如何变化

评测分仿真与实录两类数据。仿真以干净语音经头影模拟与镜像法房间脉冲响应生成，混响时间 80% 在 0.3 s 至 0.8 s，余下在 0.8 s 至 1.2 s，噪声取双通道录制直接加至左右耳罩，半数混合含耳层噪声。训练用 20,000 个场景，验证用 2,000 个不同场景，测试每类 500 个混合另加 100 个单说话人用于半径扫描。实录以头戴原型采集 10 位佩戴者单人语音，5 位用于训练重混，5 位用于测试。查询半径在仿真为 1 m、1.5 m 与 2 m，实录为 1 m，4 种测试条件各含 100 个混合，目标存在时报告平均改善量与宽带感知质量，缺席时报告平均抑制比，另以改善量低于 6 dB 与抑制比低于 15 dB 定义失败率。

主结果表在相近参数量与计算量下比较 M1 至 M3，区分仿真与实录两行，列出平均性能三列与失败率两列。加粗为每类数据中三者最优，需结合方向箭头判断，改善量、感知质量与抑制比越高越好，失败率越低越好。该表是判断轻量架构与完整训练是否同时提升均值与可靠性的核心证据。

| System | #params (M) | Compute (GMACs/s) | Data | Average Performance SI-SDRi (dB)↑ | Average Performance PESQ- WB↑ | Average Performance ESR (dB)↑ | Failure Rate FSI (%)↓ | Failure Rate FESR (%)↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M1 | 0.13 | 1.09 | Sim. | 9.22 | 2.00 | 32.76 | 17.00 | 24.00 |
| M1 | 0.13 | 1.09 | Rec. | 11.83 | 2.15 | 36.89 | 1.00 | 8.00 |
| M2 | 0.13 | 1.05 | Sim. | 9.04 | 1.96 | 52.80 | 16.50 | 18.00 |
| M2 | 0.13 | 1.05 | Rec. | 11.49 | 2.15 | 68.85 | 7.50 | 3.00 |
| M3 | 0.13 | 1.05 | Sim. | 9.18 | 1.94 | 57.14 | 15.75 | 16.00 |
| M3 | 0.13 | 1.05 | Rec. | 12.50 | 2.16 | 68.53 | 0.50 | 1.00 |

在实录混合上，完整系统 M3 将信噪比改善从基线 M1 的 11.83 dB 提升至 12.50 dB，感知质量从 2.15 微升至 2.16，抑制比从 36.89 dB 大幅升至 68.53 dB，目标存在失败率从 1.00% 降至 0.50%，缺席失败率从 8.00% 降至 1.00%。仅重建的 M2 虽抑制比已达 68.85 dB，但实录失败率升至 7.50%，说明高平均抑制不等于可靠保留。仿真侧 M3 抑制比达 57.14 dB，两类失败率分别为 15.75% 与 16.00%，均低于 M1 的 17.00% 与 24.00%，但感知质量略低于 M1，表明均值与可靠之间存在权衡。

结论成立依赖特定前提与代价。公平性上三者参数量同为 0.13 M，计算量为 1.05 GMACs/s 与 1.09 GMACs/s，差异可忽略。局限在于未报告人工听测与方差置信区间，感知质量均为客观估计，仿真失败率仍高于 15%，说明仿真声场与实录仍有差距。完整训练未增加推理计算，但训练需双半径前向与额外分支，尾部统计与对比仅在训练生效。

### 损失特征与训练数据消融及半径扫描揭示何种归因

消融从 M2 起逐步叠加语音活动检测、尾部损失与配对对比，并分别移除等效矩形带宽压缩、幅度差相位差特征，以及仅用仿真训练的变体。指标聚焦仿真改善量与缺席失败率，实录改善量与两类失败率，共 5 列。该设计可分离每项训练对均值与长尾的贡献，也可检验频带压缩与空间特征在低算力下的必要性。

| System | Simulated SI-SDRi (dB)↑ | Simulated FESR (%)↓ | Recorded SI-SDRi (dB)↑ | Recorded FSI (%)↓ | Recorded FESR (%)↓ |
| --- | --- | --- | --- | --- | --- |
| Losses |  |  |  |  |  |
| Separation (M2) | 9.04 | 18.00 | 11.49 | 7.50 | 3.00 |
| + VAD | 9.62 | 29.00 | 12.52 | 1.75 | 1.00 |
| + Tail losses | 8.40 | 16.00 | 12.47 | 2.00 | 1.00 |
| + RPCT (M3) | 9.18 | 16.00 | 12.50 | 0.50 | 1.00 |
| Features (removed from M3) |  |  |  |  |  |
| − ERB | 8.99 | 17.00 | 11.93 | 3.25 | 12.00 |
| − ILD and IPD | 9.03 | 30.00 | 11.66 | 3.25 | 0.00 |
| − IPD | 9.60 | 21.00 | 12.32 | 1.25 | 0.00 |
| − ILD | 8.48 | 30.00 | 11.18 | 4.75 | 2.00 |
| Training data (M3 variant) |  |  |  |  |  |
| Simulation only | 10.36 | 21.00 | 1.22 | 77.50 | 9.00 |

逐步叠加显示三者互补。加语音活动检测后实录失败率从 7.50% 降至 1.75%，实录改善量从 11.49 dB 升至 12.52 dB，但仿真缺席失败率从 18.00% 升至 29.00%。加尾部损失后该失败率回落至 16.00%，代价是仿真改善量降至 8.40 dB。加配对对比后仿真改善量恢复至 9.18 dB，实录失败率进一步降至 0.50%，其余保持稳定。移除压缩后计算量升至 1.87 GMACs/s，实录缺席失败率升至 12.00%。同时移除两类空间特征后仿真缺席失败率达 30.00%，单独移除幅度差影响更大。仅仿真训练时仿真改善量达 10.36 dB，但实录改善量跌至 1.22 dB，失败率高达 77.50%，证明实录重混不可或缺。

半径扫描进一步检验连续选择能力。每类数据取 100 个单说话人混合，在 1.0 m 至 2.0 m 以 0.2 m 步进查询。仿真声源距 0.5 m 至 2.5 m，实录固定于 1.75 m。半径内查询平均感知质量与扩展短时客观可懂度，半径外查询平均抑制比。该协议迫使模型在包含与排除同一说话人的边界处改变输出，最能暴露误保留与误抑制。

| System | Simulated PESQ-WB↑ | Simulated eSTOI↑ | Simulated ESR (dB)↑ | Recorded PESQ-WB↑ | Recorded eSTOI↑ | Recorded ESR (dB)↑ |
| --- | --- | --- | --- | --- | --- | --- |
| M1 | 2.77 | 0.894 | 24.92 | 1.29 | 0.379 | 33.45 |
| M3 | 2.90 | 0.916 | 47.92 | 1.64 | 0.742 | 50.57 |

完整系统在两类数据上全面优于基线。仿真感知质量从 2.77 升至 2.90，可懂度从 0.894 升至 0.916，抑制比从 24.92 dB 升至 47.92 dB。实录提升更显著，可懂度从 0.379 升至 0.742，抑制比从 33.45 dB 升至 50.57 dB，感知质量从 1.29 升至 1.64。该表未列出方差与人工听感，且实录仅固定距离单点，未覆盖移动与多目标，结论限于所测半径与距离组合。

### 假设边界复现前提与耳机选型建议

上述结论依赖多项假设。目标至多一位的设定简化了正负对划分，多目标同时位于半径内外时对比逻辑与参考定义不再适用。半径限定于 0.8 m 至 2.0 m，外推更近或更远未经验证。8 麦克风几何、参考通道选择与耳层噪声添加方式均与原型绑定，更换阵列或噪声场需重新训练。仿真混响与能量比范围覆盖有限，实录仅 10 位佩戴者各分 5 位训练测试，人数与场景多样性有限。

部署条件亦未完全验证。原文仅报告参数量与每秒乘加数，未给出 Raspberry Pi 5 上的实时率、首包延迟、显存与功耗，流式缓存与分块策略也未量化。评测无人工平均意见分与成对比较，宽带感知质量与可懂度为客观估计，与听感的一致性未知。仿真失败率仍在 15% 以上，说明最难样本尚未解决，尾部阈值与边际的选择对该长尾敏感。

复现需区分三件事。代码与权重原文未披露是否公开，不可视为已开源。录音原文称将发布并给出采集说明页，但本次未提供可下载数据，不可直接复跑。系统不可开箱运行，需按 16 kHz、320 点变换、6 个处理块、隐通道 22、压缩带 84、投影 64 维、边际 0.2、尾部比例 0.25 与多组权重自行实现。论文给出试听页链接，可对照基线与完整系统的保留与抑制现象，但不宜据此推断未测场景的听感。

工程选型上，若耳机需连续可调的近场保留，宜保留幅度差与相位差联合输入与等效矩形带宽压缩，前者保障选择可靠，后者将计算量控制在 1.05 GMACs/s 量级。若追求更低失败率，应联合使用活动监督、尾部加权与配对对比，并混入实录重混数据，纯仿真训练在实录上会严重失效。若场景扩展至多目标或可穿戴形态变化，需重新定义目标集合与采集数据，不可直接沿用当前阈值与边际。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 采样，320 点短时傅里叶变换，20 ms 平方根汉恩窗，10 ms 跳跃，161 个频带经固定映射压缩至 84 带，半径查询 0.8 m 至 2.0 m，8 通道输入，延迟与实时率原文未披露
- **训练与评测数据**：LibriSpeech 训练干净子集训练，开发干净验证，测试干净测试，20,000 个训练场景，2,000 个验证场景，测试 500 个混合加 100 个单人混合，WHAM! 双通道噪声半数混合耳层添加，COMSOL 头影与镜像法房间脉冲响应，混响多数 0.3 s 至 0.8 s，头戴原型 10 位采集 5 位训练重混 5 位测试
- **算力与训练耗时**：训练所用 GPU 型号数量与步数耗时原文未披露，推理原型为头戴 8 麦克风阵列连接 Raspberry Pi 5 硬件盒，计算量 1.05 GMACs/s，参数量 0.13 M
- **核心超参数与配置**：6 个处理块，隐通道 22，循环隐尺寸 22，半径嵌入 16 维，投影 64 维，卷积核 5，压缩指数 0.3，边际 0.2，尾部比例 0.25，阈值 6 dB 与 15 dB，权重 0.1 与 0.05 与 0.25，优化器原文未披露
- **推理速度与部署开销**：0.13 M 参数，1.05 GMACs/s，基线 1.09 GMACs/s，移除压缩后 1.87 GMACs/s，投影分支仅训练零推理开销，实时率延迟显存原文未披露
- **开源产物与协议状态**：代码与权重原文未说明公开，录音原文称将发布但未给出下载，试听页与采集说明页为论文提及的第三方链接，不代表作者资源已开源，系统不可直接运行
- **附录与补充材料要点**：原文未披露附录，失效案例体现在仿真失败率仍超 15% 与仅仿真训练在实录上崩溃，许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38867v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：半径嵌入与ILD/IPD空间特征结合的轻量因果架构完整自洽，投影分支训练后移除使推理不增加开销。

- 核心优势：同开销M1基线对比与九行逐步叠加及移除式直接消融覆盖仿真与实录，实录FSI降至0.50%且ESR大幅领先。

- 主要短板：全文未安排人工主观听测，仅以PESQ-WB与eSTOI等客观代理指标评价听感，未验证与人工MOS的一致性。

- 主要短板：宣称实时流式因果架构却未报告实测RTF、前瞻延迟与测试硬件规格，仅以GMACs参数量替代部署实测。

- 主要短板：未披露学习率、优化器、批量大小、训练轮数与硬件时长等关键复现配置，复现所需训练细节缺失较多。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
