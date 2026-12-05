---
title: "MotionRelay: Real-Time Generation and Continuous Execution of Long-Horizon Humanoid Motions"
date: 2026-12-04
draft: false
tags: [机器人技能学习与适配, 音乐驱动演奏动作生成, 流匹配, 一致性模型与少步蒸馏]
categories: [论文速递]
description: "MotionRelay 以执行对齐接力锁定已承诺帧并补偿延迟，结合随机前缀延续训练与四步轨迹蒸馏，在仿真中将边界跳变降至 0.107 与 1.52 并保持质量，代价是部分接触指标非最优且仅在 Unitree G1 上验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05191"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "接力式实时生成与执行如何实现长时程人形运动的平滑过渡"
paper_digest_original_title: "MotionRelay: Real-Time Generation and Continuous Execution of Long-Horizon Humanoid Motions"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05191v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05191v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05191v1.pdf"
paper_digest_primary_task: "机器人技能学习与适配"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.robot-skill-learning-adaptation","label":"机器人技能学习与适配"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "MotionRelay 以执行对齐接力锁定已承诺帧并补偿延迟，结合随机前缀延续训练与四步轨迹蒸馏，在仿真中将边界跳变降至 0.107 与 1.52 并保持质量，代价是部分接触指标非最优且仅在 Unitree G1 上验证。"
paper_digest_reader_sections: [{"heading":"长时程人形运动为何需要边生成边执行而非整段离线合成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MotionRelay 全景：生成器与跟踪器围绕共享缓冲的异步接力","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"执行对齐接力如何做到不改写已承诺帧且补偿生成延迟","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"连贯延续训练与四步蒸馏如何兼顾长时程稳定与低延迟","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多模态质量与低延迟效率在统一跟踪下能否同时成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"接力三件套与延续训练各自贡献了多少连续性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"真机部署延迟假设边界与复现核对","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Key Laboratory of Intelligent Information Processing Institute of Computing Technology (ICT), Chinese Academy of Sciences (CAS)","University of Chinese Academy of Sciences","Noetix Robotics"],"name":"Yuwei Gui"},{"affiliations":["University of Chinese Academy of Sciences","Noetix Robotics"],"name":"Shuai Yuan"},{"affiliations":["Noetix Robotics"],"name":"Siyuan Meng"},{"affiliations":["Noetix Robotics"],"name":"Wenhao Cui"},{"affiliations":["Key Laboratory of Intelligent Information Processing Institute of Computing Technology (ICT), Chinese Academy of Sciences (CAS)"],"name":"Ruibing Hou"},{"affiliations":["University of Chinese Academy of Sciences"],"name":"Bingpeng Ma"},{"affiliations":["Key Laboratory of Intelligent Information Processing Institute of Computing Technology (ICT), Chinese Academy of Sciences (CAS)","University of Chinese Academy of Sciences"],"name":"Shiguang Shan"}]
paper_digest_abstract_sha256: "27ee09b76d3e733810601e0c771c7fe42f8c653e38dbe49303906fee89af6aa7"
paper_digest_sidecars: {"citation.bib":{"sha256":"9961c10b2f3b36899adca8f9dc33a2b1bab74455c81c26545feb2f6b8a512c38","url":"/audio-research-portal/client/papers/2026-12-04/2612-05191/citation.bib"},"citation.json":{"sha256":"258273908ebaa722e54a3dce9ac05aa18b4cb9156247ba2d7a72cdd4cc067693","url":"/audio-research-portal/client/papers/2026-12-04/2612-05191/citation.json"},"citation.ris":{"sha256":"785182b57e4cd400053635477807656684190d2a4939b5b7b7edfa486825df1b","url":"/audio-research-portal/client/papers/2026-12-04/2612-05191/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0135d9fa672ac072c4aaf898b9d18a2b76d1eecddcba13aa5ea91934fdd7695d","url":"/audio-research-portal/client/papers/2026-12-04/2612-05191/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "dfa42affc1fc29b764e03ea1f3b7f95617f0ee90878835dc0367b1dc1458b5bd"
paper_digest_api_reader_plan_sha256: "32d0ad87813a662d475c7538ae5eb4b7302b265c6169ecb0159ffb9f81aeb6c7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5ddd9823209f3d241f3ddc739e7e829a2740d388c8a667d9792f9b3e164fccf6"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "7733cc21250e9572fda79dfc700f65e6077fd934b9ceaafe131d87190bca99ef"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ed85a0e4ec79080977a2163af18f75c09175fe61436eef4e2f6598027a19f90f"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cecf55d4d5421e6aad565426420e24303dafac861c58ce9aa37a92957f314fb8"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 接力式实时生成与执行如何实现长时程人形运动的平滑过渡

> 英文题目：*[MotionRelay: Real-Time Generation and Continuous Execution of Long-Horizon Humanoid Motions](https://arxiv.org/abs/2612.05191v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[机器人技能学习与适配](/audio-research-portal/papers/?concept=task.robot-skill-learning-adaptation)；[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 6.5/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 8.3/10


## 👥 作者与机构

- Yuwei Gui：Key Laboratory of Intelligent Information Processing Institute of Computing Technology (ICT), Chinese Academy of Sciences (CAS)；University of Chinese Academy of Sciences；Noetix Robotics
- Shuai Yuan：University of Chinese Academy of Sciences；Noetix Robotics
- Siyuan Meng：Noetix Robotics
- Wenhao Cui：Noetix Robotics
- Ruibing Hou：Key Laboratory of Intelligent Information Processing Institute of Computing Technology (ICT), Chinese Academy of Sciences (CAS)
- Bingpeng Ma：University of Chinese Academy of Sciences
- Shiguang Shan：Key Laboratory of Intelligent Information Processing Institute of Computing Technology (ICT), Chinese Academy of Sciences (CAS)；University of Chinese Academy of Sciences

## 📌 核心摘要

**问题与瓶颈：** 本文处理文本与音乐到 Unitree G1 全身运动的实时生成与执行，输入为自然语言描述或 50 Hz 音乐音频特征，输出为 50 Hz 下 125 维机器人运动参考，包含根位置、根朝向、29 个关节角与 29 个非根连杆位置。常规离线管线需合成完整长轨迹后才开始跟踪，长序列导致启动延迟，且运动中无法响应新指令。在线并行管线在跟踪首段时异步生成后续段，但每段须在执行缓冲耗尽前到达，并与已提交帧保持时间对齐与运动连贯。已有流式自回归与扩散方法单段延迟较高，易造成缓冲饥饿，而重叠窗混合可能改写已提交帧，引入物理不连续。

**核心思路与方法架构：** 与离线整轨生成加事后混合基线相比，本文保留分块生成加共享参考缓冲的跟踪结构，增量在于执行对齐中继在每次生成前锁定已提交前缀并以其为条件重生成。生成器每次输出 250 帧新块，对应 5 s，历史为 250 帧，块间重叠 50 帧，运动经时域变分自编码器压缩为 64 维隐变量并保持帧对应，条件流匹配 Transformer 以历史与文本或音乐条件预测速度场，经 4 步欧拉积分与解码得到新块。生成请求时刻已提交的 30 帧前缀被强制写回新块前 30 帧，到达后按执行耗时对齐插入并丢弃已流逝帧，随后在 12 帧窗口内对根位移与关节角做三次 Hermite 插值、对根朝向做球面线性插值。训练侧随机前缀长度在 0 至 30 均匀采样，并以 0.25 概率用单步速度估计的自预测历史替代真值历史，变分自编码器在生成训练与蒸馏阶段冻结，教师在蒸馏阶段冻结，学生由教师初始化后更新。

**关键实验与核心代价：** 在 HumanML3D 文本划分与 FineDance 音乐划分的 G1 运动表示上，使用同一 MimicLite 跟踪策略比较，本文 4 步学生文本 FID 为 4.61，低于 Kimodo 的 28.46，R@3 为 74.83 %，高于 Kimodo 的 52.87 %，音乐 FID-K 为 40.05，低于 LODGE 的 91.04，BeatAlign 为 0.4257，高于 GENMO 的 0.4016。执行连续性上，相对 Delay-Aligned，完整执行对齐中继在文本条件下将根速度不连续从 1.894 m/s 变为 0.107 m/s，将过渡急动从 51.71 变为 1.52，在音乐条件下将对应两项从 2.525 m/s 变为 0.159 m/s、从 101.13 变为 3.23。推理效率上，相对 50 步教师，4 步学生在文本延迟上从 0.8276 s 变为 0.1170 s，在音乐延迟上从 2.4365 s 变为 0.1913 s，均在 0.6 s 提交窗口内，原文报告为 7.1 倍与 12.7 倍加速。关键消融显示，去掉随机前缀训练后 28 个 60 s 音乐序列中跌倒计数从 4/28 变为 28/28，代价是音乐学生 MPJPE 为 104.22 mm，高于教师的 74.05 mm，文本接触滑动上 GENMO 为 0.246 m/s，低于本文的 0.335 m/s，音乐 FID-G 为 2.68，差于 LODGE 的 1.55。

**适用边界与深读导览：** 结论成立依赖 G1 本体与 50 Hz 控制、30 帧提交前缀对应的 0.6 s 生成预算及 MimicLite 跟踪策略，硬件验证仅覆盖该平台，未覆盖其他关节配置与执行器极限下的重定向与跟踪表现。长时音乐表演为分钟级连续跟踪的定性演示，未在真机上报告定量跟踪误差，生成延迟超过预算时的摇杆接管会中断连续性，长程曲线未给出具体数值。需深究前缀约束形式、延迟补偿更新与轨迹监督损失可查阅下方方法概述和架构，需核对基线划分与消融数值可查阅下方实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长时程人形运动为何需要边生成边执行而非整段离线合成

近年来文本与音乐驱动的人形运动生成结合全身跟踪，已能表现多样行为。常规离线做法先合成整段参考轨迹再开始跟踪，对长时程表演意味着显著等待，运动开始前无法响应新指令，执行中途也难以切换目标。尤其音乐长达数十秒时，等待与僵化更为突出。这类流程把生成与执行截然分开，难以兼顾即时启动与中途交互，限制了连续表演的实用性。

在线思路试图第一段就绪即开始执行，后续片段与跟踪并行生成。跟踪器以 50 Hz 固定频率持续消耗缓冲区中的未来参考，新片段必须在缓冲耗尽前补足，且与已执行历史自然衔接并体现当前指令。由于合成需要时间，新片段到达时执行时间轴已经前移，若不做时间补偿就会错位。缓冲阈值触发新的生成请求，生成与跟踪因此形成闭环，任何一次超时都会直接表现为卡顿或跳变。这形成双重约束：跨片段边界的运动连贯，以及缓冲永不枯竭的不间断执行，二者在时间轴上相互耦合。

#### 已有路线的短板

已有路线各顾一端。流式自回归与扩散模型改善长时程连贯，但逐个解码与多步去噪带来每片段延迟，容易造成缓冲欠载。执行侧重叠窗混合方法在新旧参考分歧大时会改写已承诺执行的帧，相当于篡改即将执行的未来，引发物理跳变。仅做延迟补偿而不保护已承诺帧，同样无法消除边界不连续，说明生成延迟与执行约束需要协同设计。

#### 三个部件的分工与配合

MotionRelay 把任务定义为自然语言与音乐条件下的实时长时程生成与连续执行协同。输入为文本描述或音乐音频，输出为 Unitree G1 可执行的逐帧参考并由跟踪策略转为关节动作。生成侧以 250 帧历史生成 250 帧新片段，相邻片段重叠 50 帧，控制频率为 50 Hz。执行与生成通过共享时间索引参考缓冲衔接，跟踪器持续取用未来参考，生成器在剩余缓冲低于阈值时被触发，从而实现边播边产。

参考运动采用 125 维逐帧特征，其中根部位置占 3 维，根部朝向占 6 维，关节角占 29 维，其余 87 维为 29 个非根部连杆的三维位置。时间变分自编码器把序列压缩为 64 维隐特征并保持帧级对应，流匹配变换器以双向注意力捕捉段内依赖，历史与条件分别通过交叉注意与逐层调制注入，触地相关高度特征则叠加到历史标识上，为后续约束提供触地信息。

执行对齐中继负责协调异步更新。在每次生成请求时刻，已有部分未来参考成为不可改写的已承诺帧，系统将其取出作为长度为 30 帧的已知前缀，并强制新片段前 30 帧与之完全一致。生成耗时对应执行前移，系统丢弃已流逝帧并把新运动拼接到执行时间轴的对应位置，仅在已承诺前缀之后做融合。该调度要求生成耗时不超过前缀长度，从而保证到达时仍有未执行的已承诺帧可供锚定。融合窗口长度为 12 帧，用于平滑根部位移速度与过渡急动，从而不扰动已承诺帧的取值与时刻。

从时间轴看，生成请求时刻与生成完成时刻之间跟踪器仍在前移，二者差值对应流逝的控制帧数。新片段按请求时刻索引，若整段直接写入缓冲就会与当前执行错位。执行对齐中继在生成耗时不超过 30 帧的调度条件下，保留旧缓冲中的已承诺部分，跳过已流逝帧并保留剩余已承诺参考，仅把对应执行时刻之后的新运动写入时间轴，从而补偿延迟而不扰动正在执行的帧。

局部融合只在已承诺前缀之后长度为 12 帧的过渡窗内进行。根部位置与关节角依据相邻帧估计的端点切线做三次埃尔米特插值，端点切线由相邻帧位移估计并按窗口长度缩放得到，根部朝向则在单位四元数上做球面线性插值并采用平滑步进权重。插值起点取已承诺前缀的最后一帧，终点取新生成运动中融合窗的最后一帧，从而在保留已承诺取值的同时抑制根部速度突变与关节急动。

面向可变前缀的连续生成训练解决长时程外推的稳定性。训练时前缀长度在 0 到 30 帧之间随机采样，噪声前缀隐特征被干净对应替换且不计入速度匹配损失，使训练与推理的约束方式一致。同时相邻两段联合训练，第二段历史以一定概率取自第一段的单步预测而非真实值，迫使模型适应自身误差。过渡窗内的速度、加速度与急动约束以及足部触地约束进一步抑制漂移、穿地与滑动，保持长时程连贯。

为约束过渡与触地，训练在已知前缀之后的前 12 帧内比对速度、加速度与急动与真实运动的差异，并对高阶动态赋予更大权重。足部约束借助足底碰撞球经正向运动学计算位置与离地间隙，依据真实触地标签惩罚穿地、触地高度偏离与持续触地期间的水平滑动。穿地损失在有效帧上平均，触地高度与滑动损失在对应触地样本上平均。两类约束与随机前缀、预测历史配合，使模型在自身误差下仍能保持连贯与稳定。

轨迹引导蒸馏解决多步积分的延迟瓶颈。教师模型采用 50 步欧拉采样，学生仅用 4 步并继承教师权重，二者共享相同噪声、历史、条件与已知前缀。监督同时约束最终隐特征与中间积分状态，中间状态通过对教师采样轨迹线性插值对齐，使少步路径贴近教师条件采样轨迹。相比直接把教师采样压缩为 4 步，端点加轨迹的联合监督更好地保留了条件一致性与分布贴合度。蒸馏后文本与音乐生成的单片段延迟分别降至 0.1170 s 与 0.1913 s，落在 0.6 s 已承诺前缀窗口之内，满足缓冲耗尽前补足的要求。

#### 仿真与真机要回答的问题

仿真侧在文本与音乐条件下检验异步执行的平滑性与稳定性，比较离线基准与多种异步变体，观察根部位移速度跳变与过渡急动在边界处的变化，同时记录生成质量与跟踪误差是否接近离线水平。完整执行对齐中继把文本与音乐条件下的边界不连续大幅压低，生成质量与跟踪精度保持在离线附近，体现了前缀约束改善跟踪而局部融合平滑过渡的互补作用。消融显示仅保留延迟补偿时连续性改善有限，加入前缀约束后质量回升，加入融合后跳变下降，三者缺一不可。

真机侧在 Unitree G1 上验证连续执行能力，生成器运行于外部计算机，跟踪策略运行于机载端并通过局域网传输参考。文本指令可在运动中途下达并实现鞠躬、握手、慢跑、踢腿以及行走转向等多段行为的平滑切换，音乐驱动则以整分钟音频片段检验不间断全身跟踪。两段约 1 分钟音频的舞蹈试验进一步验证了跨分钟尺度的不间断跟踪。若新片段未能按时到达，系统切换至手柄控制的步态策略作为安全兜底，保证实验过程不中断并为长时间表演留出余量。

### MotionRelay 全景：生成器与跟踪器围绕共享缓冲的异步接力

MotionRelay 由执行对齐接力、延续感知生成与轨迹引导蒸馏三部分组成。核心是共享的时间索引参考缓冲，生成器异步合成未来片段，跟踪器以 50 Hz 持续取用并执行。当剩余缓冲视界低于阈值即触发新请求，生成期间跟踪不暂停，因此新片段必须同时满足已承诺帧不变与时间轴对齐。

\[\hat{\mathbf{X}}=G_{\theta}(\boldsymbol{\epsilon},\mathbf{c},\mathbf{H},\mathbf{P}),\]

该式定义分块自回归生成：以噪声 \(\boldsymbol{\epsilon}\) 为起点，在条件 \(\mathbf{c}\)、历史 \(\mathbf{H}\) 与已知前缀 \(\mathbf{P}\) 下生成长度为 \(L\) 的片段 \(\hat{\mathbf{X}}\)。历史提供时间上下文，前缀指定必须原样保留的未来帧。若前缀长度为零则退化为普通条件生成，若历史为空则失去上下文而易漂移。输出经解码成为缓冲新区段，直接决定后续跟踪目标，误差会沿自回归链累积，故需专门训练抑制漂移。

下方总览图把三部分放在同一时间轴上，建议先看上方面板双通道联合训练的数据流，再看左下蒸馏的采样对应，最后看右下异步执行闭环中缓冲区的 3 段划分与回路方向。

[![原论文 Figure 2：Overview of MotionRelay.](https://arxiv.org/html/2612.05191v1/framework3.0.png)](https://arxiv.org/html/2612.05191v1/framework3.0.png)

*论文图 1：三组件协作总览：双通道延续训练、少步蒸馏与异步生成执行闭环的数据流向（原论文 Figure 2）。*

图中显示上方面板以 0 至 450 帧时间轴组织两遍生成，第一遍输出 0 至 250 帧并截取末尾 50 帧重叠作为第二遍历史，其中 75% 来自真值、25% 来自自预测，随机前缀约束体现在第二遍首部绿色块。左下板以双向箭头标出中间轨迹与端点双重监督，右下板明确区分历史、前缀与新运动三色缓冲，并以箭头闭合生成器到跟踪器再到执行的回路，与正文 3 组件划分一致。

跟踪侧每步按观测与参考取动作，潜在运动经时序变分自编码器压缩至每帧 64 维再由流匹配变换器合成。文本经冻结 T5 编码器注入，音乐经 35 维帧对齐特征注入，接地高度特征提供支撑信息。推理时以潜在修复保留前缀并用欧拉积分步进解码，学生模型仅需 4 步即可输出 250 帧片段。

### 执行对齐接力如何做到不改写已承诺帧且补偿生成延迟

在请求时刻已有部分未来帧承诺给执行器，不可随意改写，否则跟踪目标突变。接力在发起生成前锁定长度为 \(L_{p}\) 的已承诺前缀作为硬约束，生成器必须原样延续该段，历史仅提供上下文而不决定未来取值，从而把执行约束前置到生成条件中。该设计避免事后混合篡改已承诺内容，为后续对齐提供锚点。

\[\mathbf{P}=\mathbf{X}_{\mathrm{old}}^{\mathrm{ref}}[t_{s}:t_{s}+L_{p}].\]

该式从旧缓冲截取自 \(t_{s}\) 起长 \(L_{p}\) 的片段作为前缀。\(L_{p}\) 在实验中取 30 帧，对应 50 Hz 下 0.6 s 窗口。若 \(L_{p}\) 为零则退化为无约束延续，易在边界处分叉；若过大则压缩新运动空间并增加等待。截取的前缀经替换强制写入新片段前 \(L_{p}\) 帧，保证数值与旧缓冲逐帧一致，为后续对齐提供锚点。

下方接力示意左半对比仅延迟对齐与完整接力的轨迹分叉，右半以 3 条横带展示请求时缓冲、生成片段与更新后缓冲的对应，建议重点看跳过已执行帧与保留前缀后的混合位置。

[![原论文 Figure 3：Illustration of Execution-Aligned Relay (EAR).](https://arxiv.org/html/2612.05191v1/EAR3.0.png)](https://arxiv.org/html/2612.05191v1/EAR3.0.png)

*论文图 2：接力机制对比：仅延迟对齐的错位与保留前缀加局部混合的平滑过渡及缓冲更新（原论文 Figure 3）。*

图中左上仅延迟对齐的新轨迹自中间偏离旧轨迹，虚线显示生成期间跟踪已前移而直接拼接造成错位；左下完整接力以绿色承诺段延续后再经浅色混合带过渡到新运动。右半明确标出 \(L_{p}\) 为 30 帧，生成片段前 \(\delta\) 帧被跳过，前缀保留后接 12 帧混合窗，跟踪器时间轴自请求 \(t_{s}\) 到更新 \(t_{e}\) 连续推进，与公式的跳过与保留逻辑一致。

\[\mathbf{X}^{\mathrm{ref}}[t]=\begin{cases}\mathbf{X}_{\mathrm{old}}^{\mathrm{ref}}[t],&t<t_{e},\\ \hat{\mathbf{X}}[t-t_{s}],&t_{e}\leq t<t_{s}+L,\end{cases}\]

该式给出更新规则：早于完成时刻 \(t_{e}\) 沿用旧缓冲，之后拼接自 \(t_{s}\) 起索引的新片段。\(\delta = t_{e} - t_{s}\) 为生成耗时对应的控制帧数，调度要求 \(\delta \le L_{p}\)，否则承诺窗口耗尽而欠载。若 \(\delta\) 为零则无需跳过，若接近 \(L_{p}\) 则几乎耗尽安全余量。新运动经 12 帧局部混合后写入，根位置与关节角用三次埃尔米特插值、根朝向用球面线性插值加平滑权重，抑制根速度跳变与过渡抖动。

### 连贯延续训练与四步蒸馏如何兼顾长时程稳定与低延迟

为支撑可变长度前缀，延续感知生成在训练中从 0 至 30 帧均匀采样前缀长度，将噪声前缀替换为干净对应并排除在速度匹配损失外，使训练与推理的前缀条件一致。相邻片段重叠 50 帧联合训练，并在前缀后 12 帧内监督速度、加速度与加加速度差异，辅以足部接地高度与滑动惩罚，抑制垂直漂移与穿透。

\[\mathbf{H}^{(2)}=\begin{cases}\operatorname{Hist}\left(\operatorname{sg}(\hat{\mathbf{X}}^{(1)})\right),&\text{with probability }\rho,\\[6.0pt] \operatorname{Hist}(\mathbf{X}^{(1)}),&\text{with probability }1-\rho,\end{cases}\]

该式定义第二片段历史的构造：以概率 \(\rho\) 取自第一片段的自预测并截断梯度，否则取自真值。\(\rho\) 在实验中取 0.25，训练以单步速度评估近似预测以节省开销。若 \(\rho\) 为零则训练与推理的自回归历史分布失配，误差沿长链放大；若为 1 则早期噪声历史主导而训练不稳。该混合历史迫使第二片段在含噪条件下仍保持延续，输出直接作为下一轮历史，形成跨片段的鲁棒链。

即使延续稳定，50 步欧拉积分仍超出 0.6 s 承诺窗口。轨迹引导蒸馏以教师权重初始化学生并冻结教师，共享噪声、历史、条件与前缀，仅用 4 步重走采样。仅监督端点会放任中间偏离教师轨迹，因此同时约束中间状态，使少步积分仍贴合教师条件采样路径。

\[\displaystyle\mathcal{L}_{\mathrm{TGD}}={}\underbrace{\left\|\mathbf{Z}_{1}^{S}-\operatorname{sg}(\mathbf{Z}_{1}^{T})\right\|_{\mathcal{M}}^{2}}_{\text{Endpoint supervision}}+\frac{\lambda_{\mathrm{traj}}}{|\mathcal{T}|}\underbrace{\sum_{\tau\in\mathcal{T}}\left\|\mathbf{Z}_{\tau}^{S}-\operatorname{sg}(\widetilde{\mathbf{Z}}_{\tau}^{T})\right\|_{\mathcal{M}}^{2}}_{\text{Trajectory supervision}}.\]

该损失由端点项与轨迹项组成，\(\mathbf{Z}_{1}^{S}\) 与 \(\mathbf{Z}_{1}^{T}\) 为学生与教师终点潜在，\(\mathcal{T}\) 为学生中间时刻集合，\(\tilde{\mathbf{Z}}_{\tau}^{T}\) 为教师轨迹在对应时刻的线性插值，掩模排除填充与已知前缀。权重取端点 1.0、轨迹 0.1。若轨迹权重为零则退化为端点蒸馏，中间发散而质量回落。学生输出经冻结解码器还原为 125 维参考，实测文本延迟由 0.8276 s 降至 0.1170 s，音乐由 2.4365 s 降至 0.1913 s，均落入承诺窗口内。

### 多模态质量与低延迟效率在统一跟踪下能否同时成立

评测统一在 Unitree G1 125 维表示与同一跟踪器下进行，文本用 HumanML3D 划分 19,842 / 1,238 / 3,766，音乐经重定向后 466 / 15 / 53，平均时长 7.46 s 与 48.77 s。方向为 FID 越低越好，匹配分数越低越好，R@3 与节拍对齐越高越好，滑动、接地、跟踪误差与跌倒率越低越好。下表为文本条件主结果，含 4 类基线与实际可运行的学生策略。

| Method | FID↓ | Match↓ | R@3↑ | C-Slide↓ | Ground↓ | MPJPE↓ | Fall∗↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GENMO [15] + GMR | 61.35 | 1.27 | 48.54 | 0.246 | 3.34 | 39.91 | 4.83 |
| TextOp [41] | 44.05 | 1.27 | 37.87 | 0.447 | 2.51 | 29.39 | 3.51 |
| Kimodo [31] | 28.46 | 1.24 | 52.87 | 0.405 | 1.36 | 27.81 | 4.28 |
| OMG-DiT [11] | 76.51 | 1.35 | 26.90 | 0.664 | 5.29 | 126.83 | 32.66 |
| Ours (Student-4) | 4.61 | 1.10 | 74.83 | 0.335 | 1.68 | 29.30 | 3.24 |

精简表内学生模型在 FID 4.61、匹配分数 1.10、R@3 74.83% 与跌倒率 3.24% 四列上为同组最优，较次优基线拉开明显差距；但在滑动速度、接地误差与跟踪误差上并非最优，个别基线在接触与接地指标上更低，说明质量与物理接触存在权衡。原文完整 Table 2（本精简表未列出）另含音乐条件子表，其数值不在本表断言范围内。下表转向少步效率对比。

| Method | R@3↑ | FID↓ | MPJPE↓ | Lat.↓ |
| --- | --- | --- | --- | --- |
| Teacher-50 | 73.87 | 4.37 | 30.04 | 0.8276 |
| Teacher-4 | 70.66 | 12.40 | 28.00 | 0.1177 |
| Endpoint-only-4 | 65.93 | 4.66 | 26.94 | 0.1109 |
| Ours (Student-4) | 74.83 | 4.61 | 29.30 | 0.1170 |

少步对比显示直接将教师采样压缩至 4 步会使文本 FID 由 4.37 升至 12.40，质量明显退化，端点蒸馏部分挽回而轨迹引导蒸馏恢复至 4.61 并保持 R@3 74.83% 最优，延迟由 0.8276 s 降至 0.1170 s，约 7.1 倍加速。原文完整 Table 3（本精简表未列出）的音乐子表报告由 2.4365 s 降至 0.1913 s，约 12.7 倍加速，均落入 0.6 s 承诺窗口。下方长时程曲线进一步检验 60 s 外推是否漂移，建议对照三子图纵轴与图例走向。

[![原论文 Figure 5：Long-horizon motion stability.](https://arxiv.org/html/2612.05191v1/fig/long_horizon.png)](https://arxiv.org/html/2612.05191v1/fig/long_horizon.png)

*论文图 4：60 秒外推稳定性：几何误差接地误差与跟踪误差随时间的三组变化趋势（原论文 Figure 5）。*

三子图横轴均为 0 至 60 s，每 5 s 一窗。图（a）中无延续训练的变体由约 4 升至约 37，远高于教师与学生维持的 5 以下区间；OMG-DiT 在 10 附近波动而未发散。图（b）中该变体升至约 0.45 m，OMG-DiT 升至约 0.33 m，而教师与学生始终贴近零线。图（c）中两者均升至 350 mm 以上，教师稳定在 90 mm 以内，学生先升后稳在约 150 mm，低于两基线但高于教师，表明蒸馏保留大部分长时程稳定性，剩余差距来自少步近似。

### 接力三件套与延续训练各自贡献了多少连续性

连续性消融固定 4 步学生与同一跟踪器，对比离线参考与 4 种异步变体，指标含质量跟踪与边界连续性，方向均为越低越好的连续性指标越小越平滑。下表为文本条件精简子集，聚焦语义召回、跟踪误差与两项边界跳变，音乐子表见后段说明。

| Configuration | Quality & Tracking R@3↑ | Quality & Tracking MPJPE↓ | Continuity Root Δv↓ | Continuity Trans. Jerk↓ |
| --- | --- | --- | --- | --- |
| Offline Oracle | 74.91 | 29.34 | – | – |
| Naive Async | 73.55 | 30.60 | 1.807 | 49.64 |
| Delay-Aligned | 73.18 | 30.63 | 1.894 | 51.71 |
| Delay + Prefix | 74.64 | 29.82 | 2.438 | 26.49 |
| Delay + Blend | 74.35 | 30.45 | 0.108 | 1.81 |
| Full EAR | 74.83 | 29.83 | 0.107 | 1.52 |

仅延迟对齐几乎无改善，根速度跳变由 1.807 升至 1.894，过渡抖动由 49.64 升至 51.71。加入前缀后语义召回由 73.18% 回升至 74.64%，但边界仍高达 2.438 与 26.49。加入混合后两项分别降至 0.108 与 1.81，完整接力进一步降至 0.107 与 1.52，接近离线参考的跟踪水平。原文完整 Table 1（本精简表未列出）的音乐子表报告由 2.525 降至 0.159 与由 101.13 降至 3.23，趋势一致。下表转向延续训练消融。

| Configuration | FID-G↓ | Ground↓ | Body Jerk↓ | MPJPE↓ | Fall∗↓ |
| --- | --- | --- | --- | --- | --- |
| Full Model | 2.7381 | 0.0305 | 380.41 | 87.20 | 4/28 |
| w/o Random Prefix | 13.3939 | 0.1436 | 2045.19 | 303.49 | 28/28 |
| w/o Cross-Chunk & Pred. History | 2.4496 | 0.0374 | 444.02 | 123.28 | 7/28 |
| w/o Transition & Physical | 2.5653 | 0.0578 | 395.64 | 95.01 | 5/28 |

完整模型跌倒为 4 / 28，去掉随机前缀后跌倒升至 28 / 28，几何分布误差由 2.7381 升至 13.3939，接地误差由 0.0305 m 升至 0.1436 m，抖动与跟踪误差同步恶化，说明前缀约束不可或缺。去掉跨片段预测历史后几何误差略降至 2.4496，但接地、抖动、跟踪与跌倒均变差，表明该项牺牲少许分布贴合换取物理稳定。去掉过渡与物理正则后接地误差升至 0.0578 m，跌倒增至 5 / 28，三项互补。

### 真机部署延迟假设边界与复现核对

真机采用外部工作站生成与机载跟踪分工，工作站为 Intel Core i9-14900HX 加 RTX 4070 Laptop GPU，机载为 Jetson Orin NX 并用加速推理，经局域网传输参考。触发阈值与 30 帧承诺窗口不变，超时则切换至摇杆控制的步行策略。下表为异步执行中的生成与端到端延迟，单位均为 s。

| Metric | Text | Music |
| --- | --- | --- |
| Generation (mean) | 0.0901 | 0.1374 |
| Generation (max) | 0.1049 | 0.1486 |
| End-to-end (mean) | 0.1109 | 0.1637 |
| End-to-end (max) | 0.1313 | 0.1837 |

表中文本生成均值 0.0901 s、最大 0.1049 s，音乐均值 0.1374 s、最大 0.1486 s，端到端均值 0.1109 s 与 0.1637 s，最大 0.1313 s 与 0.1837 s，均在 0.6 s 窗口内且未观察到超时缺口，满足接力调度。下方真机组图按行为与曲目组织，建议先看上半文本多阶段移动再看下半两首 1 分钟音乐的连续全身动作，注意跨更新的姿态衔接。

[![原论文 Figure 4：Real-world deployment on Unitree G1.](https://arxiv.org/html/2612.05191v1/real_world.png)](https://arxiv.org/html/2612.05191v1/real_world.png)

*论文图 3：真机连续执行组图：文本多阶段行为与两首 1 分钟音乐舞蹈的姿态衔接（原论文 Figure 4）。*

图中上半展示鞠躬、握手、慢跑、踢腿与向前走后左转、走后折返等多阶段指令，机器人姿态完整无跌倒；下半两首曲目各以 6 帧连续展示 1 分钟舞蹈，全身幅度大且衔接自然。局限在于硬件仅验证 Unitree G1，更换平台需重做重定向与跟踪适配；评测未含人工听测，仅用代理指标与跟踪误差；代码与权重原文未披露，复现需按附录重训变分自编码器、教师与学生，并注意通用与适配跟踪器的区分使用。附录详述混合插值、过渡正则与指标定义，可作复现核对。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：HumanML3D 重定向后 24,846 条文本运动序列按 19,842 / 1,238 / 3,766 划分平均 7.46 s FineDance 切分 565 片后保留 534 条音乐运动序列按 466 / 15 / 53 划分平均 48.77 s 控制频率 50 Hz 经特权策略跟踪清洗
- **算力与训练耗时**：4 张 NVIDIA GeForce RTX 4090 GPU 变分自编码器约 1.11 小时教师约 37.88 小时学生约 3.61 小时真机工作站 Intel Core i9-14900HX 加 RTX 4070 Laptop GPU 机载 Jetson Orin NX
- **核心超参数与配置**：生成片段 250 帧历史 250 帧前缀 30 帧混合窗 12 帧重叠 50 帧优化器 AdamW 批量 384 变分自编码器学习率 0.0001 教师 0.00003 蒸馏批量 64 学习率 0.000001 端点权重 1.0 轨迹权重 0.1 历史采样概率 0.25 前缀均匀采样 0 至 30
- **推理速度与部署开销**：文本教师 0.8276 s 学生 0.1170 s 约 7.1 倍加速音乐教师 2.4365 s 学生 0.1913 s 约 12.7 倍加速真机文本生成均值 0.0901 s 音乐 0.1374 s 端到端均值 0.1109 s 与 0.1637 s 均在 0.6 s 窗口内
- **开源产物与协议状态**：原文未披露代码权重数据与演示的公开状态未说明可直接运行的系统按来源未确认处理不视为已公开
- **附录与补充材料要点**：附录给出 125 维运动表示变分自编码器损失混合插值过渡与物理正则模型配置跟踪策略区分指标定义与真机延迟兜底未提供失效以外的额外消融

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.05191v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：文本FID为4.61远低于Kimodo的28.46且R@3达74.83%，音乐FID-K为40.05远低于LODGE的91.04，跨双模态一致领先代表性强基线。

- 核心优势：完整EAR将文本根速度不连续从1.894m/s降至0.107m/s、过渡急动从51.71降至1.52，音乐对应两项同样数量级下降并接近离线Oracle。

- 核心优势：4步学生相对50步教师实现7.1倍与12.7倍加速且延迟均在0.6s提交窗口内，文本FID4.61与音乐FID-K40.05基本保持教师水平。

- 主要短板：真机仅为文本多动作与两段1min音乐的定性演示，未报告机载跟踪MPJPE与跌倒统计，长程稳定性曲线未给出具体数值与不确定性。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
