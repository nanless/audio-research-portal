---
title: "Embedding Propagation Physics in Neural Operators for Multi-Source Sound Localization Across Microphone Arrays"
date: 2026-12-15
draft: false
tags: [声源定位, 神经算子, 语音, 麦克风阵列]
categories: [论文速递]
description: "固定阵列模型跨设备需重训，几何核神经算子把远场延迟放进无参数转向核而只学习聚合，在 1 ° 网格上报告 2.78 ° 并泛化到未见阵列与真实录音，代价是对漫射噪声、低信噪比与三传声器更敏感且逐对计算更重。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20261"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "传播物理如何让一个学习型定位器跨阵列工作"
paper_digest_original_title: "Embedding Propagation Physics in Neural Operators for Multi-Source Sound Localization Across Microphone Arrays"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20261v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20261v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20261v1.pdf"
paper_digest_version_manifest_sha256: "36cea53a0b24e44ab4f9bb7a77037d600e0ad7aaa95d29d63b2e8b85520f97a7"
paper_digest_primary_task: "声源定位"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"method","id":"method.neural-operator","label":"神经算子"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.microphone-array","label":"麦克风阵列"}]
paper_digest_primary_method: "神经算子"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "固定阵列模型跨设备需重训，几何核神经算子把远场延迟放进无参数转向核而只学习聚合，在 1 ° 网格上报告 2.78 ° 并泛化到未见阵列与真实录音，代价是对漫射噪声、低信噪比与三传声器更敏感且逐对计算更重。"
paper_digest_reader_sections: [{"heading":"小孔径混响下固定阵列为何难以跨设备复用","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"无参数转向核与共享聚合如何构成跨阵列算子","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"相位对齐、注意力与方位傅里叶层各自解决何种不定性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"白色与漫射噪声、推理开销与配对显著性如何界定适用边界","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"三声源外推与未知声源数下的计数精度","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"坐标失配、混合子阵列与复现选型的前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["College of Intelligent Equipment, Shandong University of Science and Technology, Taian, 271000, Shandong, China"],"name":"Mingchen Wang"},{"affiliations":["College of Electrical Engineering, Henan University of Technology, Zhengzhou, 450001, China"],"name":"Bo Zhang"},{"affiliations":["College of Resources and Environment, University of Chinese Academy of Sciences, Beijing, 100049, China"],"name":"Zhiyuan Fu"},{"affiliations":["Department of Mathematics and Statistics, Texas Tech University, Lubbock, TX, 79409, USA"],"name":"Shuo Zhang"}]
paper_digest_abstract_sha256: "6186de92fd20dd1b444449d4c6b1ba554c5204c07a18c4f7adf4275717b2b733"
paper_digest_sidecars: {"citation.bib":{"sha256":"a004b8c29efe9e48b4e96b4ed5add5fb9a89cf24a8567a2a4b9fe20678dae555","url":"/audio-research-portal/client/papers/2026-12-15/2612-20261/citation.bib"},"citation.json":{"sha256":"77f905967b84b0ac18eb99ffebd8d9aa7b94a1b883c8ba6f0a29874506edf3a9","url":"/audio-research-portal/client/papers/2026-12-15/2612-20261/citation.json"},"citation.ris":{"sha256":"4e6b82fffca723ad68760ff906bebc4944a7b341de956cbad862da4a0e6fb940","url":"/audio-research-portal/client/papers/2026-12-15/2612-20261/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3e4b55c9e0ddf2e0a445c6ca5f8522c9b4989587dd7caa8248e0f44ad002ff79","url":"/audio-research-portal/client/papers/2026-12-15/2612-20261/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "02a56bed4bb3f4ea3540ff9e47974af08b38ef9174d01e72f420bb2306aea19a"
paper_digest_api_reader_plan_sha256: "1fd2d90f73b9fbff6829985c6d7ae9870500816c538332010b9335dfca448780"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9d404dc8e5634a4bfabc8dd18cc7865e6dda793f3e66dde5759f7c324112fe9a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7606315c80eee1b49e0fb4d5eb471f8c14d23ed23d377b0f1bb4c902d3f4424c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e2fc335c7207e7c8e435fd2dfbcf7e295878e4d24a633bc705b2a742bb173d81"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9505edffab11a82b7c7ff6bc559220a652676ac4894a7f916444491d6f30b302"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 传播物理如何让一个学习型定位器跨阵列工作

> 英文题目：*[Embedding Propagation Physics in Neural Operators for Multi-Source Sound Localization Across Microphone Arrays](https://arxiv.org/abs/2612.20261v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[神经算子](/audio-research-portal/papers/?concept=method.neural-operator)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel) → [麦克风阵列](/audio-research-portal/papers/?concept=setting.microphone-array)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.5/10 | 技术严谨 7.8/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Mingchen Wang：College of Intelligent Equipment, Shandong University of Science and Technology, Taian, 271000, Shandong, China
- Bo Zhang：College of Electrical Engineering, Henan University of Technology, Zhengzhou, 450001, China
- Zhiyuan Fu：College of Resources and Environment, University of Chinese Academy of Sciences, Beijing, 100049, China
- Shuo Zhang：Department of Mathematics and Statistics, Texas Tech University, Lubbock, TX, 79409, USA

## 📌 核心摘要

**问题与瓶颈：** 任务是多声源波达方向（direction-of-arrival，DOA）估计，输入为平面阵列录音的短时傅里叶变换集合与已知麦克风坐标，输出为方位圆 \(\mathbb{S}^1\) 上的方向场，其峰值给出声源方位角，实验中源数 \(K\) 已知。经典估计器如 SRP-PHAT 与子空间方法只需坐标即可用于任意阵列，但在混响、多说话人与 3–7 cm 小孔径下精度下降快。学习型定位器在混响中更鲁棒，但输入层固定通道数与顺序，网络记忆特定几何的相位模式，换阵列须重训。近期阵列无关方法或回归成对相位差后再用非学习搜索定方向，或用集合网络汇聚对特征，而远场时延可由坐标闭式给出，本应直接约束相位到方向的映射。仿真训练为混响 \(T_{60}\) 为 0.2–0.7 s、信噪比为 10–30 dB、每场景 1 s LibriSpeech 语音，训练阵列为 4 或 6 麦克风的圆形与随机阵。

**核心思路与方法架构：** 实质增量是把传播物理放入无参数转向核，只学习对齐后特征在对、帧与方向上的汇聚，保留端到端输出方向场。对每对算相位变换（phase transform，PHAT）互谱 \(C_p\) 与基线 \(d_p\)，对查询方向单位向量 \(u(\theta)\) 算时延 \(\tau_p(\theta)=d_p^{\top}u(\theta)/c\) 与核 \(\kappa_p(f;\theta)=e^{-i2\pi f\tau_p(\theta)}\)，得对齐谱 \(\tilde{C}_p=\kappa_p C_p\)，在真方向上直接路径分量变为全频段实正数，求和实部即退化为 SRP-PHAT。坐标另一入口是二维对描述子 \(g_p(\theta)=(\|d_p\|,d_p^{\top}u(\theta))/d_0\)，其中声速 \(c=343\) m/s，\(d_0=0.1\) m。共享提升把实部、虚部与 \(g_p\) 映射到 \(D=192\) 维，经跨对注意力与对均值、方向条件帧权重、\(W=64\)、\(L=3\) 层与 \(N=24\) 个模式的周期傅里叶层耦合全圆方向，解码为每方向的对数几率 \(\ell(\theta)\)。训练在 \(Q_{tr}=120\) 的 3°网格上拟合包裹高斯热图，宽度 \(\sigma=4°\)，宽目标 \(\sigma=8°\) 在 20°间隔中点仍达 0.46 而窄目标降至 0.04。每场景做坐标与源角联合旋转，并以 1/2 概率独立反转每对。推理在任意均匀网格求值，取至少 \(\delta_{\min}=8°\) 间隔的 \(K\) 个主峰并做三点抛物拟合，总参数量为 0.91M，核本身无参数。

**关键实验与核心代价：** 同一训练模型在 5°网格上分布内 MAE 为 2.97±0.08°，在 1°网格上为 2.78±0.03°，后者在可比行中最低，中位误差在 1°网格上为 1.03°，同样最低。9 种未见阵列均值上为 3.42±0.13°，与 SRP-DNN 持平，略高于 IPDnet 的 3.33±0.11°，而集合与算子基线为 10.60–12.06°，约为 4 倍。近源、高噪、强混响与少麦克风时退化明显，20–30°间隔上为 5.71°，10–15 dB 上为 4.87°，\(T_{60}\) 为 0.6–0.7 s 上为 4.01°，圆形阵 \(M=3\) 上为 4.40°而 \(M=8\) 上为 1.59°且为最好。扩散噪声在训练信噪比范围使 GKNO 上升 0.49°，在 0–10 dB 上为 11.93°而基线为 9.12°与 7.38°。真实 RealMAN 上 3854 个窗与 1500 个双说话人混合零样本迁移，在均匀圆子阵上显著优于 IPDnet，在混合子阵上落后于 SRP-DNN。主导代价是提升的 \(\mathcal{O}(PTQFD)\) 计算，帧分块以约束内存，原文称 \(M\le 8\) 时约为 IPDnet 的 3 倍，具体毫秒与 GFLOPs 数值在本次摘录缺表中不引用。

**适用边界与深读导览：** 结论成立于中等以上信噪比、\(M\ge 4\)、位置与采样同步准确的平面远场条件，未覆盖仰角与球面阵训练。在仰角超 45°、三源超训练范围计数、中心通道存在整样本定时切换时误差明显上升，重对齐可使混合子阵从 17.13°降至 13.14°。值得深读的是无参数核如何让不同阵列特征可比而算子框架本身为何不够，替换为学习对齐使分布内增加 0.52°、未见阵列增加 0.93°，逐点层替代傅里叶层使细网格误差升至 4.70°，以及窄目标、注意力与傅里叶层各自在分布内精度与跨阵列迁移中的分工。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ShuoZHANG-BOT/GKNO> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/Audio-WestlakeU/RealMAN> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 小孔径混响下固定阵列为何难以跨设备复用

声音源定位要估计混响房间中静态远场声源的方位角，为语音增强、说话人分离标注、机器人听觉与智能眼镜等前端提供方向信息。不同设备的传声器数量、间距与排布差异很大，若每个阵列都要重新训练，部署代价很高。训练仅见过圆形与随机排布的模型，在三维房间、混响时间 0.2 s 到 0.7 s、信噪比 10 dB 到 30 dB 条件下，能否直接用于从未见过的眼镜框或六边形阵列，是本文要回答的问题。

经典估计仅需传声器坐标即可适用于任意阵列，广义互相关相位变换与延时求和波束形成按传播延迟对齐通道，子空间方法依赖协方差结构，但在小孔径下混响与双说话人同时出现时会出现合并峰或虚假峰。学习型估计在混响中更稳健，却把通道数与顺序固定在输入层，学到的是特定几何的相位模式。近年跨阵列做法分两路，一路回归每对传声器的直接路径相位差再用未训练的网格搜索找方向，另一路用集合网络汇聚成对特征却要从数据中重新学习相位与几何如何决定方向。两路都没有把推理时已知的几何以闭式物理直接放进模型，而远场下任意候选方向的成对延迟可由坐标直接算出。

#### 相位对齐与分阶段汇聚

模型先对每对传声器计算相位变换互谱，只保留通道间相位而丢弃声源幅度谱，基线向量为两坐标之差。对查询方向上的单位向量，远场平面波的到达时差由基线投影除以声速得到，几何核据此生成复指数旋转因子并乘到互谱上。若声源恰在查询方向，直接路径分量在各频率、各传声器对上变为实数且为正，不同阵列的几何相关相位模式由此变为可比的平坦表示。对旋转后的阵列求和前先做该对齐，是延时求和波束形成已有的线性思想，本文将其作为无参数核保留。

对齐后的成对频谱与二维成对描述子一起经共享的两层感知机提升为特征向量，描述子记录基线长度与投影延迟并以 0.1 m 归一。同一帧同方向的成对特征先经单层多头自注意力比较优劣，再按经验测度求均值得到帧级表示，传声器失效时只需屏蔽对应传声器对。帧级表示按方向相关权重做加权平均，权重由零初始化向量经层归一化内积并以双曲正切限幅得到，训练初值为均匀平均，上限防止塌缩到单帧。汇聚后的圆周向量场经线性投影与三层周期傅里叶层耦合各方向，抑制旁瓣与反射虚假峰后由逐点解码器输出每个方向的对数几率值。

#### 性质要求与网格解耦

有物理意义的算子应满足 4 条性质，排列顺序无关、可变传声器数、阵列旋转等变、任意角分辨率可查。成对注意力等变而均值不变，故与成对列举顺序无关并接受任意不少于 2 个的传声器数。旋转阵列时核与描述子在旋转后网格的对应方向取值不变，傅里叶层与解码器只依赖网格序列而与绝对角度无关，因此旋转后查询网格同步旋转时严格等变，固定网格下按间距整数倍旋转时成立。全部可学习参数均不依赖查询点数，同一模型可在不同网格上求值。

本文把多声源方位估计写成算子学习，输入是各通道短时傅里叶变换集合 \(X\) 与坐标集合 \(r\)，输出是方位圆 \(S^{1}\) 上的方向场，每个方向一个对数几率值。训练目标为环绕距离下的窄高斯热图，宽度取 4 °并在间隔 3 °的 120 点网格上求和二元交叉熵。较宽的 8 °目标会使相隔 20 °的两源在中点仍有 0.46 的取值而合并为单峰，较窄的 4 °目标在中点降至 0.04 而保留谷底。推理时在 72 点或 360 点均匀网格上求值，取全局最大与至少间隔 8 °的最大局部峰并做三点抛物线精修，声源数 \(K\) 已知时取相应个数的峰。训练网格与评估网格由此解耦，更密查询可在不重训下提升精度。

### 无参数转向核与共享聚合如何构成跨阵列算子

几何核神经算子的流程可按 1 s 语音直观跟踪。16 kHz 采样下 512 点汉恩窗与 256 点步长得到 \(T = 61\) 帧，保留 \(F = 256\) 个频点。以 \(M = 4\) 为例，传声器对数 \(P = 6\)，查询方向数 \(Q = 360\) 时对齐特征为 \(P \times T \times Q \times D\) 结构，其中 \(D = 192\) 为提升维度。不同尺寸阵列经填充与掩码可共享一批处理，失效传声器只需屏蔽相关对。下段示意先给出全景，再拆解各阶段张量变化与参数冻结边界。

![原论文 Figure 1：Overview of GKNO. (a) The model maps the recording and the microphone coordinates of an arbitrary…](/audio-research-portal/images/papers/2612.20261/figure-1-41afec7e9fc13313.png)

*论文图 1：几何核神经算子全景，从任意阵列经相位变换与转向核到方向场峰值解码（原论文 Figure 1）。*

示意上路从左到右依次为不同阵列、成对相位变换、几何核、成对聚合、帧汇聚、傅里叶层、方向场与 \(K\) 个峰解码。中路显示无参数核如何把随频率线性变化的测量相位在真方向 \(\theta^{\star}\) 处拉平为零相位，偏离真方向时仍保留斜率。下路显示可学习部分按 \(P \times T \times Q \times D\) 到 \(T \times Q \times D\) 再到 \(Q \times D\) 最后到 \(Q\) 的汇聚顺序，傅里叶层在圆周上耦合方向以抑制旁瓣与反射造成的虚假峰。

具体计算先对每对求相位变换互谱 \(C_{p}\) 与基线向量 \(d_{p}\)，只保留通道间相位而丢弃声源幅度谱，互谱为复数而坐标为二维实向量。转向核按延迟 \(\tau_{p}\) 补偿相位，其中声速 \(c = 343\) m/s，查询方向单位向量与基线内积除以声速即得延迟。对齐谱连同二维描述子经共享感知机提升为 \(D\) 维向量，再经跨对注意力与对内平均得到每帧每方向特征，经方向相关的帧加权平均得到 \(Q \times D\) 场，最后经 \(W = 64\) 宽、\(L = 3\) 层、\(N = 24\) 模的周期傅里叶层与逐点解码器输出对数几率。训练在 \(Q_{tr} = 120\) 上用包裹高斯热图与二值交叉熵，推理在任意 \(Q\) 上取全局最大与至少间隔 \(\delta_{min} = 8 °\) 的次大峰并做三点抛物线拟合，等于 8 ° 时保留，不足则舍去。

### 相位对齐、注意力与方位傅里叶层各自解决何种不定性

原始通道间相位随阵列几何变化而不可比，成对数量随 \(M\) 变化，双说话人时同一帧对不同方向的可信度不同，方向场还需在近距离声源间保持波谷。三个困难分别由转向核、成对积分与方向条件帧加权加方位傅里叶层承担。转向核无参数而聚合部分可学习，冻结边界清晰，坐标只经延迟影响相位。下图用三个实测场景展示场、帧权重与注意力在成功与失败时呈现何种形态，为理解各模块分工提供直观依据。

![原论文 Figure 4：Three test scenes. Top: predicted field (blue), ground truth (dotted), and estimates (triangles).](/audio-research-portal/images/papers/2612.20261/figure-3-b8be5da007c1b16d.png)

*论文图 3：三场景的方向场、帧权重与成对注意力的成功与失败对照（原论文 Figure 4）。*

左列为间隔 126 ° 的六传声器场景，方向场在真值虚线处各有一个窄峰，误差分别为 0.4 ° 与 1.6 °，帧权重在各自真方向附近集中于少数帧。中列为间隔 23 °、信噪比 12.5 dB 的近距离对，场呈一强一弱双响应，在 \(K\) 已知时仍能以 0.5 ° 与 1.8 ° 恢复两源，说明窄目标已逼近分辨率极限。右列为间隔 25 °、四传声器、混响时间 0.70 s、信噪比 10.5 dB 的失败场景，场找到一源而在 114 ° 处放出虚假第二峰，恰为低信噪比、强混响与少传声器的叠加条件。

转向核无参数，仅是坐标经延迟作用于信号的唯一通道，使直接路径分量在真方向处变为全频带实正数，不同阵列的特征由此可比。若把该核换成可学习的对齐，原文消融显示未见阵列平均误差上升约 0.93 °，眼镜框阵列恶化更明显，说明跨几何迁移主要来自固定物理而非算子框架本身。提升后的向量经单层多头自注意力比较成对可靠性，再做对内平均，对顺序不变且可接受任意 \(P\)。帧权重按 \(w_{t}\) 在 \(\left[e^{-2} , e^{2}\right]\) 内有界加权，零初始化时退为均匀平均，避免坍缩到单帧。方位傅里叶层用离散傅里叶变换在 \(N\) 个低模上做谱乘再加逐点线性与激活，全局耦合方向，\(Q\) 从 36 到 720 均可查询而不引入与网格绑定的参数。

### 白色与漫射噪声、推理开销与配对显著性如何界定适用边界

评测用镜像法仿真混响场景，每场景含一或两个说话人，声源数 \(K\) 已知，房间 4 m 到 9 m 见方，混响时间 0.2 s 到 0.7 s，信噪比 10 dB 到 30 dB，1 s 朗读语音来自公开语料，训练用开发集说话人，验证与测试用测试集的不交叠说话人。训练只用 4 与 6 传声器的圆形与随机阵列，半径 3 cm 到 7 cm，测试含同分布集与 9 种未见排布，每集 1,500 个场景。所有学习型方法同数据、同预算、3 个种子训练，固定网格方法恒在 \(Q = 72\) 上评估，算子方法可在 \(Q = 360\) 上查询。误差为最优排列匹配后的平均绝对方位误差，括号内为中位数，\(\pm\) 为跨种子标准差，方向场在 \(Q = 72\) 为 5 ° 间隔，在 \(Q = 360\) 为 1 ° 间隔。

#### 噪声场类型与低信噪比的代价

为区分传感器白噪声与空间相关漫射噪声，原文在相同场景上分别加白噪声与球面漫射场，并在训练见过的 10 dB 到 30 dB 与未见过的 0 dB 到 10 dB 两档下对比三强方法。漫射场在近距离传声器间低频相干强，白色场则在传声器间不相关，两组测试除噪声场外场景、混响与说话人划分完全相同。下表保留四列数值与中位数括号，列头单位与原文一致，数值精度与 \(\pm\) 保留原样，可直接读出哪种噪声让哪种方法退化更多。

| Method | SNR 10–30 dB White | SNR 10–30 dB Diffuse | SNR 0–10 dB White | SNR 0–10 dB Diffuse |
| --- | --- | --- | --- | --- |
| IPDnet | 2.94±0.04 (1.51) | 3.02±0.06 (1.56) | 9.22±0.95 (3.18) | 9.12±0.98 (3.30) |
| SRP-DNN | 3.09±0.10 (1.32) | 3.29±0.10 (1.38) | 6.37±0.15 (2.42) | 7.38±0.11 (2.85) |
| GKNO (ours) | 2.64±0.03 (0.99) | 3.21±0.06 (1.01) | 9.96±0.15 (2.83) | 11.93±0.49 (3.24) |

表中可见，在 10 dB 到 30 dB 白噪声下几何核神经算子平均误差为 2.64 °，优于 IPDnet 的 2.94 ° 与 SRP-DNN 的 3.09 °，中位数 0.99 ° 也是三者最低。换为漫射噪声后，该算子组均值升至 3.21 °，表 5 组均值差为 0.57 °（原文正文与表 22 另按场景配对差值报告 GKNO 增量为 +0.49 °，95% 置信区间 [+0.27 °, +0.73 °]，与组均值直接相减的 0.57 ° 属不同统计口径），而 IPDnet 增量约 0.08 ° 与 SRP-DNN 增量约 0.20 °，说明相位变换丢幅度后等权平均对低频强相关的漫射场更敏感。在 0 dB 到 10 dB 未见区间，三者均大幅恶化，该算子达 9.96 ° 与 11.93 °，为三者最高，表明干净大阵列下最优的模型在噪声主导频带未加权时代价最大。配对差值显示白噪声下该算子显著优于 IPDnet，与 IPDnet 及 SRP-DNN 在漫射下的差异区间包含零，但中位数仍占优，62% 场景中该算子误差更低。

#### 五组条件拆分与传声器数的规律

下图按声源间隔、混响时间、信噪比、声源距离与传声器数五组条件拆分同分布误差，并对比是否使用窄目标的同一算子与两强方法。横轴分别为角度区间、秒、分贝、米与传声器数，纵轴均为平均绝对误差，单位为 °，最右子图区分圆形实线与随机虚线，有助于定位近源难分、低信噪比与少传声器三类短板。图例中方形为该算子，灰色三角虚线为未用窄目标的同一算子，圆形为 IPDnet，菱形为 SRP-DNN。

![原论文 Figure 2：MAE by source separation, T60, SNR, and source distance on the in-distribution test set, and by…](/audio-research-portal/images/papers/2612.20261/figure-2-cf132acbb53356b0.png)

*论文图 2：五组声学与阵列条件下四种方法的平均误差曲线，区分圆形与随机排布（原论文 Figure 2）。*

子图（a）显示间隔 20 ° 到 30 ° 时菱形标记的 SRP-DNN 最高，方形标记的几何核神经算子居中而圆形标记的 IPDnet 最低，与正文报告的 5.71 °、10.35 ° 与 4.24 ° 的排序一致，间隔大于 60 ° 后三线收敛。未用窄目标的虚线在该区间达 8.72 °，说明宽目标在中点处仍高达 0.46 而窄目标降至 0.04，谷底深浅直接决定近源能否分成两个峰。子图（c）显示信噪比 25 dB 到 30 dB 时方形最低而 10 dB 到 15 dB 时方形最高，子图（b）显示混响 0.6 s 到 0.7 s 时方形亦处高位，子图（d）显示距离由 1 m 增至 3 m 时三线同步上升。

子图（e）显示传声器数从 3 增至 8 时方形下降最快，在 \(M = 8\) 处达最低，而 \(M = 3\) 到 4 时方形高于另两线，说明多对平均与注意力需要足够多的几何样本才能稳定判断可靠性。圆形阵列整体低于随机阵列，三传声器仅 3 对时该算子在随机排布上退化最明显。结合正文可知，该算子在干净信号与多传声器时最准，在噪声、强混响与少传声器时相对落后，指向保留幅度信息的对特征与小阵列训练。

#### 推理开销与阵列规模的代价

精度之外的代价是逐对逐帧逐方向的前向计算量。下表给出 1 s 片段在 \(Q = 360\) 下的参数量、浮点运算量、延迟与峰值显存，区分 \(M = 4\)、\(M = 8\) 与 \(M = 16\) 三档，延迟为单样本半精度在特定 GPU 上的中位数，CPU 结果见正文，可据此判断实时性与显存是否满足部署。测试批量为 1，半精度取 50 次运行中位数，16 传声器用大圆阵列，其余档用对应规模阵列，显存为峰值占用。

|  | Params | 𝑀=4 | GFLOPs 𝑀=8 | 𝑀=16 | Latency (ms) 𝑀=4 | Latency (ms) 𝑀=8 | Latency (ms) 𝑀=16 | Memory (MiB) 𝑀=8 | Memory (MiB) 𝑀=16 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IPDnet | 0.77M | 31.8 | 74.1 | 159 | 3.6 | 6.8 | 13.0 | 599 | 1250 |
| SRP-DNN | 0.86M | 13.5 | 63.1 | 270 | 2.5 | 2.7 | 7.9 | 292 | 1209 |
| GKNO | 0.91M | 75.2 | 361.3 | 1734 | 12.1 | 23.4 | 118.7 | 295 | 1210 |

表中可见，几何核神经算子参数量 0.91M 与 IPDnet 的 0.77M 及 SRP-DNN 的 0.86M 同量级，但浮点运算量随对数二次增长，在 \(M = 8\) 时为 361.3 GFLOPs，约为 IPDnet 的 74.1 GFLOPs 的数倍，延迟 23.4 ms 对 6.8 ms，仍远快于实时。在 \(M = 16\) 时运算量达 1734 GFLOPs，延迟 118.7 ms，为 8 倍实时，显存 1210 MiB 与另两方法相当。查询降至 \(Q = 120\) 可减约 3 倍运算而精度变为 2.89 °，为大阵列下的实用选择。CPU 上四传声器时与 IPDnet 相当，六传声器时约慢 1 倍而仍接近实时，内存随对数增长但分块处理可 bound 住帧维度。

### 三声源外推与未知声源数下的计数精度

算子输出的是圆周上的场而非固定轨数，解码器可按需取 \(K\) 个峰，因此训练只见一或两个声源的模型可尝试解码三个声源。下组实验用同仿真器与测试说话人新生成一、二、三声源各 500 场景的集合，所有模型均未训练过三声源，声源数已知与未知两种条件下分别评估，阈值在验证集上选取且限定 \(K\) 为 1 或 2。检索式做法在此表现为固定网格搜索找相位差对应的方向，融合式算子则表现为学习聚合对齐特征后直接输出场，两者对未见声源数的行为差异值得对照。

#### 已知声源数时的三源误差

下表在声源数已知时比较一、二、三源的平均误差、三源中位数与 10 ° 内准确率，破折号表示该结构无法输出三个估计，百分号保留原精度，可读出外推时哪种方法的窄峰仍保持有效。所有数值保留 2 位小数与百分号原样，不做四舍五入。

|  | 𝐾=1 MAE | 𝐾=2 MAE | 𝐾=3 MAE | 𝐾=3 median | 𝐾=3 Acc@10◦ |
| --- | --- | --- | --- | --- | --- |
| IPDnet | 1.92 | 3.30 | – | – | – |
| SRP-DNN | 1.27 | 3.99 | 11.67 | 3.02 | 77.5% |
| GKNO | 1.55 | 3.25 | 8.82 | 1.65 | 83.7% |

表中可见，三源时几何核神经算子平均误差为 8.82 °，中位数仅 1.65 °，10 ° 内准确率为 83.7%，均优于 SRP-DNN 的 11.67 °、3.02 ° 与 77.5%。平均误差远大于中位数说明误差由少数大错主导，场多数时候仍给出正确窄峰。IPDnet 在该列为破折号，因其架构限定至多两个输出，无法参与三源比较。单源与双源列显示该算子分别为 1.55 ° 与 3.25 °，与 IPDnet 的 1.92 °、3.30 ° 及 SRP-DNN 的 1.27 °、3.99 ° 同量级，说明外推未牺牲原有区间。

#### 未知声源数时的计数与检测

声源数未知时每个候选方向需有分数，几何核神经算子用分离峰处的场值，SRP-DNN 用投影比，IPDnet 用轨活动分数，阈值在验证集上确定。下表给出每种真值 \(K\) 下的计数准确率、\(K\) 不大于 2 时的总体准确率，以及 10 ° 容差内的精确率、召回率与综合分数，可判断弱峰是否常被漏计。

|  | 𝐾=1 | 𝐾=2 | 𝐾=3 | 𝐾≤2 | Prec./Rec. | F1 |
| --- | --- | --- | --- | --- | --- | --- |
| SRP-DNN | 99.8% | 91.4% | 42.0% | 95.6% | 0.93/0.83 | 0.88 |
| IPDnet | 99.0% | 96.5% | 0.0% | 97.8% | 0.95/0.78 | 0.86 |
| GKNO | 96.3% | 90.7% | 41.3% | 93.5% | 0.97/0.86 | 0.91 |

表中可见，无方法能可靠数出训练范围外的三源，IPDnet 三源计数准确率为 0.0%，几何核神经算子与 SRP-DNN 约 41.3% 与 42.0%，其余多被计为两个。几何核神经算子精确率为 0.97 与综合分数为 0.91，为三者最高，说明其峰很少虚假，召回率为 0.86 亦最高，但一源与二源计数 96.3% 与 90.7% 略低于 SRP-DNN 的 99.8% 与 91.4% 及 IPDnet 的 99.0% 与 96.5%。按源加权的平均误差与按样本合并的胜率在此分歧，中位数与胜率更能反映典型场景，而平均误差易被三源中少数大错拉高，原文因此同时报告两种口径并用自助区间与符号秩检验互补判断。

### 坐标失配、混合子阵列与复现选型的前提

几何核精确对齐相位的前提是坐标与时钟准确，原文在同分布集上加高斯坐标误差并随机移除一个传声器。5 mm 误差下几何核神经算子为 7.15°，略高于 SRP-DNN 的 6.10°与 IPDnet 的 6.85°，20 mm 下三者均超 30°而不可用。移除一个传声器时该算子为 4.74°，成对集合缩小后无需重训即可推理。低信噪比、强混响、三传声器与漫射场是明确短板，相位变换等权平均使噪声频带以全权重进入汇聚，未来需引入幅度或信噪比加权的互谱，并用更少传声器训练，大阵列可用稀疏注意力降代价。

#### 噪声场与信号长度之外的边界

除加性白噪声外，原文在相同场景上对比球面漫射噪声，其在低频近距传声器间具有强相关性。在 10 dB 到 30 dB 下，原文表 22 按场景配对差值报告漫射使该算子误差上升 0.49°（95% 置信区间 [+0.27°, +0.73°]），而表 5 报告的组均值分别为白噪声 2.64° 与漫射 3.21°（组均值差 0.57°），中位数仍最低。在 0 dB 到 10 dB 未见区间内该算子为 11.93°，落后于两个基线方法，漫射进一步拉大差距。相干门控加权曾被作为扩展验证，每对按帧平均相位变换幅度估计相干并经两层感知机重加权，零初始化保证训练初值等同原模型，结果总体无差异，低信噪比与强混响处亦在噪声范围内，说明提升器已能折扣非相干频带，缺失的是被归一化丢掉的幅度信息。

真实录音用 17 个场景的 32 通道阵列截取 7 个子阵，取官方噪声录音的居中 1 s 并只保留直达参考有效占比不小于 70% 的窗，共 3,854 个窗，双说话人则按同场景不同说话人至少间隔 20°混合 1,500 个混合。单说话人时该算子中位数在六个子阵最低，归一化音乐算法在五个子阵中位数更低 0.04°到 0.23°。含中心传声器与不规则混合子阵上该算子平均误差达 17.13°与 13.08°，仿真拷贝无此现象。追踪发现 12 个场景中心通道相对环形存在 48 kHz 下一个样本的跳变，稳定 5 场景加中心仅增 1.4°，跳变 12 场景增 10.5°，重对齐后从 17.13°降至 13.14°，使用前应先校验通道同步。近源高仰角超 45°时水平投影缩短延迟，误差亦显著上升。

#### 代价与复现核查

算子代价集中在成对、帧与查询方向的三重求值，浮点运算大致随传声器对数增长，大传声器数下跨对注意力使增速略快。在 1 s 片段与 360 点查询下，8 传声器时为 361.3 GFLOPs，延迟 23.4 ms，峰值内存 295 MiB，约为 IPDnet 延迟的 3 倍到 3.5 倍，仍远快于实时。16 传声器时达 1734 GFLOPs，延迟 118.7 ms，仍约为 8 倍实时。CPU 上 4 传声器与该基线方法相当，6 传声器则慢约 1 倍。将查询从 360 点降至 120 点可减约 3 倍运算，误差仅从 2.78°升至 2.89°，为大阵列的实用折中。

复现需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。论文正文给出几何核神经算子与真实录音集的链接，第三方检查显示可访问，但归属未确认，不等同于作者已开源的确认，配置与训练模型按正文表述将在发表时提供。仿真依赖公开语料与房间模拟器，训练与验证场景数、房间尺寸、混响与信噪比范围、阵列半径与旋转增强均已披露。部署选型上，五传声器以上干净信号优先用该算子，低信噪比、强混响或仅三传声器时 IPDnet 或 SRP-DNN 更稳，大阵列注意查询点数与注意力规模的延迟权衡，试听时对照环形均匀子阵与混合子阵的差异，不臆测未给出的听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 采样，512 点汉恩窗，256 点步长，每 1 s 共 61 帧，保留 256 个频点，声速 343 m/s，归一化距离 0.1 m，训练网格 120 方向间隔 3 °，评估网格 72 方向间隔 5 ° 与 360 方向间隔 1 °，目标宽度 4 °，解码最小间隔 8 °，等于 8 ° 时保留，否则舍去
- **训练与评测数据**：40,000 个训练场景，2,000 个验证场景，每测试集 1,500 个场景，房间 4 m 至 9 m，混响时间 0.2 s 至 0.7 s，信噪比 10 dB 至 30 dB，1 s 公开朗读语音，开发集说话人训练，测试集不交叠说话人验证与测试，训练仅 4 与 6 传声器圆形与随机阵列，半径 3 cm 至 7 cm，真实集 3,854 个窗与 1,500 个双人混合
- **算力与训练耗时**：GPU 为 NVIDIA RTX PRO 6000 Blackwell，单样本半精度测延迟与显存，CPU 为 Intel Xeon w9-3595X，8 线程单精度测延迟，训练 20 轮，批量 4 场景，部分方法有效批量 128，3 个种子选验证平均误差最优
- **核心超参数与配置**：优化器 AdamW，权重衰减 0.0001，学习率 0.001，圆形与球面卷积网络用 0.0001，500 步预热后余弦调度，提升维度 192，4 注意力头，傅里叶宽 64，3 层，24 模，总参数量 0.91M，目标宽度 4 °，训练网格 120，每场景独立旋转与每对独立 1/2 概率反转增强
- **推理速度与部署开销**：Q 为 360 时 8 传声器延迟 23.4 ms，浮点运算量 361.3 GFLOPs，峰值显存 295 MiB，16 传声器延迟 118.7 ms，运算量 1734 GFLOPs，显存 1210 MiB，查询降至 120 方向精度 2.89 °，CPU 4 传声器 186 ms，6 传声器 810 ms
- **开源产物与协议状态**：论文正文给出算子代码与真实录音集链接，第三方检查显示可访问，但归属未确认，不等同于作者已开源的确认，仿真依赖公开语料与房间模拟器，配置与训练模型按正文表述将在发表时提供，演示需按原文子阵划分自行组织试听，不臆测网址
- **附录与补充材料要点**：所给材料包含附录，附录 A 给出旋转等变与排列不变的证明与反转对合条件，附录 B 给出旋转误差、内部场与注意力、三声源、相干加权、超参、仿真拷贝与配对检验，附录 C 给出数据、阵列、基线、训练配置与统计检验的完整说明

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.20261v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：1°网格分布内 MAE 2.78±0.03°为可比行最低且种子标准差最小，中位误差 1.03°同样最低，典型场景精度占优。

- 核心优势：9 种未见阵列均值 3.42±0.13°与 SRP-DNN 持平，较 DeepSets 等 10.60–12.06°约 4 倍优势，RealMAN 均匀圆子阵显著优于 IPDnet 0.9–3.1°。

- 核心优势：无参数转向核使对齐特征跨阵列可比，替换为学习对齐分布内增加 0.52°、未见阵列增加 0.93°，因果证据直接。

- 主要短板：低 SNR 强混响扩散噪声与少麦下落后于基线，10–15 dB 为 4.87°对 3.75°与 3.45°，0–10 dB 扩散为 11.93°对 9.12°与 7.38°，M=3 为 4.40°。

- 主要短板：RealMAN 混合子阵落后于 SRP-DNN 1.1–7.1°，4 麦 3cm+中心达 17.13°，中心通道存在整样本定时切换需先验证同步。

- 主要短板：计算量约为 IPDnet 3 倍，大阵列需稀疏注意力；重标记不变默认不成立，单场景平均变化 0.86°，14–15% 场景超 1°。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
