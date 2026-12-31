---
title: "Flow-Based Target Speaker Extraction with Positive and Negative Enrollments"
date: 2026-12-30
draft: false
tags: [目标说话人提取, 流匹配, 单通道, 语音]
categories: [论文速递]
description: "在只能取得含目标和不含目标的两段嘈杂多说话人注册录音时，单步流匹配通过混合比抖动、双数据空间优化和偏斜说话人采样，在四类条件下把 SI-SNRi 较 Xu 等人基线提高 2.32–2.41 dB，但在两类两说话人混合条件下 SNRi 低 0.65 dB，且没有人工听测、实时延迟或作者开源证据。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45974"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "正负注册条件下的单步流匹配目标说话人提取"
paper_digest_original_title: "Flow-Based Target Speaker Extraction with Positive and Negative Enrollments"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45974v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45974v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45974v1.pdf"
paper_digest_version_manifest_sha256: "0843499d28bfa0941a719e58d5e1fce59aec8f9e5ca2b734e01a34d0a77912ee"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"setting","id":"setting.single-channel","label":"单通道"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在只能取得含目标和不含目标的两段嘈杂多说话人注册录音时，单步流匹配通过混合比抖动、双数据空间优化和偏斜说话人采样，在四类条件下把 SI-SNRi 较 Xu 等人基线提高 2.32–2.41 dB，但在两类两说话人混合条件下 SNRi 低 0.65 dB，且没有人工听测、实时延迟或作者开源证据。"
paper_digest_reader_sections: [{"heading":"正负注册下的目标识别与单步重建为何互相牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从正负注册、混合比坐标到一次流更新的端到端路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"线性流轨迹、混合比抖动与双数据空间监督","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、偏斜说话人采样与优化配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"四类说话人组合下的定量比较与收益边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融能隔离的贡献、非单调采样比例与统计边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、部署缺口与复现门槛","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of AI, University of Seoul, Seoul, South Korea"],"name":"GaRam Lee"},{"affiliations":["Department of AI, University of Seoul, Seoul, South Korea"],"name":"Jiseong Woo"},{"affiliations":["Department of AI, University of Seoul, Seoul, South Korea"],"name":"Jaehyun Ahn"},{"affiliations":["Department of AI, University of Seoul, Seoul, South Korea"],"name":"Heeseung Kim"}]
paper_digest_abstract_sha256: "e183204203c66e0ce6617eea9cefff79fe9c63a638b4ad7408a134f861795a28"
paper_digest_sidecars: {"citation.bib":{"sha256":"f436310829446b2930b3984f108887c3098997b593ea20bf72b90be49a3dc65a","url":"/audio-research-portal/client/papers/2026-12-30/2612-45974/citation.bib"},"citation.json":{"sha256":"c56e5a3d3c84e6a4808af43aad72789caa9f469bda6cc5b624509cc6ef4081e0","url":"/audio-research-portal/client/papers/2026-12-30/2612-45974/citation.json"},"citation.ris":{"sha256":"ef190bab503b9da730d28ef91f6ca67709627ff6d2577b7152d56959e772cf3e","url":"/audio-research-portal/client/papers/2026-12-30/2612-45974/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a34672cb1dda358685b345ab712425e1128bddde8d6daebf32010602dcf16269","url":"/audio-research-portal/client/papers/2026-12-30/2612-45974/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2a72d76a4c3a89f65cda44478cd1263547ca23adf5bbc5f53bc20e959f3c0983"
paper_digest_api_reader_plan_sha256: "584416c3d036e3753bdd540c1f3a5bf71873f281d1c57093c74f9a1ec8aaa2c3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f0e76c63d48fb8500bec2f1da1b28e0816fb23bec9461cd61c22cae4d6f55506"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5b75ce6a2821a2b78bcb0ce4c4b08bde9b744104cae3b42241fcb2ee5701651e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d4c6201034dfbcec26fd90ea5157eb30c524fee9daadc2b6b36624907b9c55c7"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a7da96dcc59e001a5c1ad4d41a4f3d3f8bc7726f810eb00661912a3672c97cbf"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 正负注册条件下的单步流匹配目标说话人提取

> 英文题目：*[Flow-Based Target Speaker Extraction with Positive and Negative Enrollments](https://arxiv.org/abs/2612.45974v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究条件**：[单通道](/audio-research-portal/papers/?concept=setting.single-channel)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.1/10 | 技术严谨 7.0/10 | 实验充分 6.9/10 | 清晰度 6.9/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.0/10


## 👥 作者与机构

- GaRam Lee：Department of AI, University of Seoul, Seoul, South Korea
- Jiseong Woo：Department of AI, University of Seoul, Seoul, South Korea
- Jaehyun Ahn：Department of AI, University of Seoul, Seoul, South Korea
- Heeseung Kim：Department of AI, University of Seoul, Seoul, South Korea

## 📌 核心摘要

**问题与瓶颈：** 目标说话人提取从包含干扰语音和背景噪声的混合波形 \(y=s+b\) 中恢复目标语音 \(s\)。常用方案假设可获得干净的纯目标注册录音，但在带噪多说话人环境中这一假设难以满足。正/负注册（PN Enrollment）改为比较两段带噪录音：正注册含目标及干扰，负注册只含相应干扰；已有 PN 条件方法以判别式路线为主，生成式 TSE 在该条件下尚未展开，而强重叠与背景干扰也会使直接估计目标或时频掩膜变得困难。

**核心思路与架构：** 论文把单步流匹配 TSE 扩展到 PN 注册，沿用 AD-FlowTSE 的混合到目标流路径。正、负注册经冻结的孪生 TFGridNet 编码器和冻结的编码器融合模块形成融合表示，再由可训练线性适配器与位置嵌入变成解码条件；解码器为 8 层的 UDiT，通过交叉注意力读取该条件。训练时以目标与背景均方根算得的真实混合比为 Oracle 坐标，把混合置于背景到目标线性路径的中间点；推理时由单独训练并在解码器训练中冻结的混合比预测器，从混合波形的 ECAPA-TDNN 说话人特征与融合注册表示估计坐标，再用一次函数评估（NFE）重建目标谱，经逆短时傅里叶变换后乘以估计混合比恢复原幅度。

**关键机制与证据：** 混合比抖动（MR-Jitter）在不改变混合谱的情况下扰动训练坐标，并按新的剩余区间重设目标速度；双数据空间优化（DualDSO）同时约束一步端点和随机采样的中间流段；分布偏斜说话人采样（DSSS）把 921 名训练说话人分为 200 人与 721 人两组，使小组说话人的重复暴露约为大组的 3.61 倍。四个混合/正注册说话人数条件各有 5,000 条固定 6 s 测试混合，相对 Xu et al. [7]，论文报告 SI-SNRi 提高 2.32–2.41 dB，STOI 提高 0.078–0.110，DNSMOS-OVRL 提高 0.31–0.33。负结果是 SNRi 在两个二说话人混合条件下均比基线低 0.65 dB，PESQ 在前两条件低于基线、后两条件表值相同，原文称差异在 0.03 内；消融显示三类组件均有贡献，但推理仍只有一次 NFE，且论文未报告混合比预测误差、参数量或实测时延。

**适用边界与深读导览：** 上述结论只在 LibriSpeech test-clean 与 WHAM! 噪声构造的四类说话人组合、测试噪声信噪比 [−2.5, 2.5] dB、固定 6 s 混合和 3 s 注册条件下成立；训练使用 3 s 混合却直接评测 6 s 混合，原文未说明长度适配方式。方法依赖正、负注册可比较且混合比预测偏差可控，若目标线索被干扰或噪声淹没、注册与混合的说话人关系更复杂、真实混合比与预测值偏差较大，或声学域、混响、语种及流式约束超出本文设定，单步更新与幅度重缩放可能累积误差；这些退化场景未单独评测。论文也未覆盖真实录音、人工 MOS 听测，DNSMOS-OVRL 只是神经预测指标；公开材料仅有音频样例页，没有代码、权重或新数据集声明。深读可重点核查估计混合比误差如何同时传导到流坐标与幅度重缩放，以及单次 NFE 在真实时延、吞吐和部署成本上的成立条件。

## 🔗 开源与复现资源

- 第三方资源：<https://flow-pntse.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 正负注册下的目标识别与单步重建为何互相牵制

#### 正负注册、角色采样与条件融合

目标说话人提取（TSE）要从含干扰说话人和背景噪声的混合波形中恢复目标语音。若仍要求一段仅含目标的干净参考，在真实嘈杂多说话人录音中往往较为稀缺。正、负注册条件改为提供两段嘈杂录音：正注册 \(x_p\) 含目标、干扰和背景，负注册 \(x_n\) 由对应干扰与背景组成；比较两者即可识别目标，并以这两段录音替代干净单说话人参考。这里的比较发生在特征层：两段注册录音直接进入联合编码和注意力交互，由此形成目标条件。

系统的输入是混合波形 \(y\)、正注册 \(x_p\)、负注册 \(x_n\)，输出是估计的目标波形 \(\hat{s}\)。已有正负注册方法多采用判别式估计，直接回归目标或时频掩膜；当重叠严重或背景很强时，估计可能压制目标分量。生成式流匹配在常规干净注册的 TSE 中已有进展，正负注册设定下的生成式方案则由本文展开。本文沿用背景到目标的线性流路径，把混合波形放在由混合比决定的中间位置，再用一次网络评估走到目标端。

另一难点是目标来自多说话人之间的关系。说话人池很大时，均匀抽样让同一说话人在目标、干扰和注册角色中反复出现的概率较低，模型难以积累这些关系；若只反复抽少数说话人，多样性随之下降。因此需要重新分配角色抽样概率，在保留大池说话人覆盖的同时提高小池说话人的复现率，本文的偏斜抽样正是围绕这一权衡展开。

注册信息的融合有明确的计算顺序。正、负注册先由共享权重的预训练 TFGridNet 编码器分别得到稠密时频表示 \(E_{pos}\) 和 \(E_{neg}\)；融合模块先加入可学习的片段嵌入，再沿时间维拼接，并通过两层全频带自注意力建模两段录音之间的一致性。随后只保留与正注册对应的部分，得到 \(E_{fused}\)，再经可训练的线性适配器和位置嵌入变成解码条件 \(H_{PN}\)，通过交叉注意力送入速度网络。负注册通过注意力向保留的正注册表示提供关于干扰说话人的信息，并帮助判别与目标有关的说话人。

#### 线性流路径与一步推理

混合比与线性轨迹的关系决定了更新长度。设目标、背景和混合波形分别为 \(s\)、\(b\) 和 \(y=s+b\)，则 \(\tau_0=\mathrm{RMS}(s)/[\mathrm{RMS}(s)+\mathrm{RMS}(b)]\)：分子是目标的均方根，分母是两个分量均方根之和。将两者缩放为 \(\tilde s=s/\tau_0\)、\(\tilde b=b/(1-\tau_0)\) 后，短时傅里叶变换的线性性给出 \(Y=(1-\tau_0)B+\tau_0S\)，即混合谱恰位于从背景谱 \(B\) 到目标谱 \(S\) 的直线 \(X_\tau=(1-\tau)B+\tau S\) 上。目标速度场为 \(S-B\)；解码器接收区间起点和终点，输出该区间的有限更新速度，因此从混合点到终点的一步位移等于剩余长度乘以预测速度。训练时直接对这一次有限更新施加监督，把生成过程保持在单步路径上。

推理阶段使用混合波形、正负注册及其条件表示。单独预训练的混合比预测器将混合波形的 ECAPA-TDNN 说话人特征与冻结的 \(E_{fused}\) 合并，估计 \(\hat{\tau}_0\)，并在解码器训练期间保持冻结。一步生成先计算 \(\hat S=Y+(1-\hat{\tau}_0)v_\theta(Y,H_{PN},\hat{\tau}_0,1)\)，得到重缩放目标谱；再执行逆短时傅里叶变换，并乘以 \(\hat{\tau}_0\)，恢复原尺度的目标波形。这里 \(\hat{\tau}_0\) 同时决定解码器看到的起点、剩余更新长度和最终缩放；末端缩放同样必要：仅用估计坐标完成谱更新时，输出幅度还取决于乘以 \(\hat{\tau}_0\) 的步骤。

#### 训练扰动与双重落点约束

训练时通过扰动和落点监督补足一步误差。MR-Jitter 在把坐标送入解码器前，对真实 \(\tau_0\) 加上零均值扰动并截断到 \([10^{-3},1-10^{-3}]\)：低于下限时取 \(10^{-3}\)，高于上限时取 \(1-10^{-3}\)，恰好位于边界时保持原值；受扰坐标记为 \(\tilde{\tau}_0\)。混合谱 \(Y\) 维持原值，同时把目标速度改为 \((S-Y)/(1-\tilde{\tau}_0)\)，使受扰坐标仍指向同一端点。这样解码器学到的是在起点坐标有所偏差时仍能覆盖剩余区间的更新能力，兼顾未受扰坐标下的瞬时速度拟合。

DualDSO 则分别检查一步末态和中间流区间，两项误差各自使用对应的归一化方式。端点项先对每个样本计算 \(Y+(1-\tilde{\tau}_0)v_\theta(\cdot)-S\) 在所有时频单元上的平方误差，并除以时频单元数得到均方值，再在批内按权重合并；权重带停止梯度，分母由该均方值加上小常数 \(10^{-3}\) 构成。轨迹项在随机采样的 2 个流坐标之间比较实际有限更新与端点差，同样先按所有时频单元取均方，再对批内样本求平均；轨迹项直接对归一化后的平方误差取批内平均，端点项的分母包含该样本均方误差与小常数之和，并带停止梯度权重。两项相加后，前者直接约束推理所用的那一步，后者使同一有限更新规则在轨迹各处都成立。

### 从正负注册、混合比坐标到一次流更新的端到端路径

整体方法由 3 条支路在解码器汇合。混合波形经短时傅里叶变换（STFT）得到混合谱；正、负注册录音经共享编码器与融合模块得到条件序列；混合比支路在训练时用干净目标和背景计算 Oracle 混合比，在推理时改由预训练预测器估计。解码器随后从混合谱当前位置沿背景到目标方向做一次谱更新，最后经逆短时傅里叶变换和标量缩放恢复波形。

![原论文 Figure 1：An overview of the proposed one-step flow framework conditioned on Positive and Negative…](/audio-research-portal/images/papers/2612.45974/figure-1-fc244f203ef7d733.png)

*论文图 1：正负注册编码、混合比预测与一步流解码器的整体架构及训练和推理分支（原论文 Figure 1）。*

框图把训练与推理的坐标来源分开，也标出冻结部件、可训练适配层和反向拼接跳跃连接。正、负注册先进入共享的注册编码与融合单元，形成的条件序列作用于右侧多层解码器；解码器同时读取混合谱和流坐标，输出一次区间速度。训练路径使用 Oracle 混合比并施加抖动，推理路径使用预测的混合比；两条路径在谱更新、逆变换和最后乘法缩放处汇合。

#### 用一秒切段追踪张量去向

形状说明取一段 1 s 混合波形及其注册录音作为教学例子；该切段的样本数记作 \(T\)，并以此涵盖实际采样率与声道设置。实际训练混合与注册均为 3 s，评测混合为 6 s、注册为 3 s，1 s 只用于解释张量流向。STFT 设置为 510 点变换、510 点窗长和 128 点帧移；帧数与频点数分别记作 \(N_T\) 和 \(F\)。把实部与虚部并列表示为两条通道时，混合谱可记作形状 \(2\times F\times N_T\) 的实数张量。

正、负注册分别经权重共享的 TFGridNet 编码器得到稠密时频表示 \(E_p\) 与 \(E_n\)，其通道数在此以符号维度表示。融合模块先加可学习的段嵌入，再按时间拼接，经两层全频带自注意力交互，最后截回正注册部分，得到 \(E_{\mathrm{fused}}\)；负注册信息已经由注意力进入保留的表示。随后一个可训练线性适配器和位置嵌入把 \(E_{\mathrm{fused}}\) 变成解码器条件序列 \(H_{PN}\)，其时间步与通道维度同样以符号表示。基础编码器与融合模块冻结，适配器与位置嵌入可训练；整个流程保持在连续时频表示上。

#### 混合比支路与一次更新后的形状

推理时，另一个预训练并冻结的混合比预测器读取混合波形的 ECAPA-TDNN 说话人特征和冻结的注册表示 \(E_{\mathrm{fused}}\)，输出标量 \(\hat{\tau}_0\)；训练解码器时该预测器保持冻结。混合谱支路保留 \(2\times F\times N_T\) 的形状，经输入投影进入 UDiT。解码器用交叉注意力从所有块读取 \(H_{PN}\) 的键和值，并把标量流坐标作为条件；框图画出 4 个输入块、1 个中间块、4 个输出块，以及从后段回接前段的反向拼接跳跃连接。

一次训练或推理调用中，解码器输出与混合谱同形状的速度张量，再算得重标目标谱 \(\hat{S}=Y+(1-\hat{\tau}_0)v_\theta(Y,H_{PN},\hat{\tau}_0,1)\)。该谱经逆短时傅里叶变换回到时间波形，再乘以标量 \(\hat{\tau}_0\)，得到原尺度的目标估计 \(\hat{s}\)。因此 1 s 教学切段的具体样本数保留为 \(T\)，同时可在符号层面看到“波形 \(T\) → 时频张量 → 同形状速度 → 逆变换回时间域” 的闭合路径。

### 线性流轨迹、混合比抖动与双数据空间监督

#### 背景到目标的线性路径

令目标波形为 \(s\)、背景为 \(b\)，混合为 \(y=s+b\)。均方根（RMS）都取自波形，Oracle 混合比定义为无量纲量 \(\tau_0=\mathrm{RMS}(s)/[\mathrm{RMS}(s)+\mathrm{RMS}(b)]\)。再把波形重标为 \(\tilde{s}=s/\tau_0\) 与 \(\tilde{b}=b/(1-\tau_0)\)，并把对应 STFT 谱记为 \(S\)、\(B\)，混合谱为 \(Y\)。STFT 的线性使 \(Y=(1-\tau_0)B+\tau_0 S\)，于是定义路径 \(X_\tau=(1-\tau)B+\tau S\)，其中 \(\tau\in[0,1]\)。

这条路径从 \(\tau=0\) 的背景端走向 \(\tau=1\) 的目标端，混合谱位于 \(\tau=\tau_0\)。当 \(\tau_0\) 接近 1 时目标占主导，剩余更新长度 \(1-\tau_0\) 很短；接近 0 时背景占主导，需要跨越的区间更长。解码器接收 \(X\)、\(H_{PN}\) 以及起止坐标 \(\tau_a\)、\(\tau_b\)，输出有限区间速度。混合到目标的主转换取 \(\tau_a=\tau_0\)、\(\tau_b=1\)，所以一次更新长度直接受混合比控制。

#### MR-Jitter 只扰动坐标

训练时把坐标扰动为 \(\tilde{\tau}_0=\operatorname{clip}(\tau_0+\eta,10^{-3},1-10^{-3})\)，其中 \(\eta\sim\mathcal{N}(0,\sigma^2)\)，标准差取 0.25。若 \(\tau_0+\eta\) 小于下界 \(10^{-3}\)，就取 \(10^{-3}\)；若大于上界 \(1-10^{-3}\)，就取该上界；等于边界或落在两界之间时保持原值。MR-Jitter 只改变送给解码器的坐标，混合谱 \(Y\) 保持原值。因为更新长度变成 \(1-\tilde{\tau}_0\)，训练目标速度相应改为 \((S-Y)/(1-\tilde{\tau}_0)\)，让一次乘法仍能落到同一端点 \(S\)；当 \(\tilde{\tau}_0=\tau_0\) 时，该速度回到 \(S-B\)。

这种扰动让训练经历与推理相近的坐标偏差，同时保持待还原混合谱固定。若只在理想 Oracle 坐标上训练，解码器容易依赖精确步长；引入受扰样本后，模型能够学习在预测有偏时调整一次更新，从而具备纠错能力。

#### DualDSO 监督落点与中间区间

端点项直接比较一次更新后的谱与目标：\(e_{\mathrm{end}}=Y+(1-\tilde{\tau}_0)v_\theta(Y,H_{PN},\tilde{\tau}_0,1)-S\)。若一次时频张量含 \(C_T\) 个元素，误差先按 \(C_T\) 归一化为平方 \(\ell_2\) 范数，再进入端点损失。端点项按误差相关权重加权，权重经 \(\operatorname{sg}(\cdot)\) 停止梯度，并设数值常数 \(c_0=10^{-3}\)。

除最终落点外，中间流区间也需要约束，因此再采样中间区间。具体从 \(\mathcal{N}(-0.4,1)\) 各取 \(z_1,z_2\)，经 \(\operatorname{sigmoid}(\cdot)\) 后，把较小值记为 \(\tau_a\)、较大值记为 \(\tau_b\)，并计算 \(e_{\mathrm{traj}}=X_{\tau_a}+(\tau_b-\tau_a)v_\theta(X_{\tau_a},H_{PN},\tau_a,\tau_b)-X_{\tau_b}\)。轨迹项使用按 \(C_T\) 归一化的平方 \(\ell_2\) 误差并采用常规批内平均；端点项另行采用自适应加权。总目标是端点项与轨迹项之和。

端点项监督推理真正执行的那次混合到目标更新，轨迹项则约束同一有限更新规则在多个区间上的行为。区间采样始终沿从小坐标到大坐标的方向推进，也就是由背景端走向目标端；整个监督围绕背景到目标的单向有限更新展开。

### 冻结边界、偏斜说话人采样与优化配置

#### 哪些模块冻结，哪些模块更新

预训练的权重共享 TFGridNet 注册编码器和编码器融合模块保持冻结；混合比预测器先按 AD-FlowTSE 单独预训练，训练解码器时也冻结。可训练部分是生成 \(H_{PN}\) 的线性适配器、位置嵌入，以及 UDiT 解码器。梯度更新集中于这些可训练部分，训练目标集中于如何把已固定的条件和混合谱映射为有限区间速度。

#### DSSS 如何提高重复暴露

训练池共有 921 名说话人，DSSS 将其固定划分为 200 名的小子集和 721 名的大子集。每条训练样本先以概率 0.5 选一个子集，再从该子集抽取全部目标、干扰和注册说话人。两个子集被选中的总概率相同，但小池单名说话人的抽样概率为 \(0.5/200\)，大池单名说话人为 \(0.5/721\)，两者之比为 \(721/200=3.605\)，即小池说话人约多出现 3.61 次。这样既提高少数说话人在不同角色间重复出现的频率，又让一半样本继续来自 721 人的大池以保留多样性；这种分组依据抽样概率控制复现率，课程学习则按难度排序，两者机制不同。

训练说话人的边际分布随小池权重而偏斜，小池说话人获得系统性更高权重。

#### 优化设置与数据边界

训练使用 3 s 混合和 3 s 正、负注册录音，WHAM! 噪声的信噪比在 \([-3, 3]\) dB 内均匀采样。短时傅里叶变换为 510 点变换、510 点窗长和 128 点帧移。优化器为 AdamW，训练 150 轮，学习率 \(5\times10^{-5}\)，全局批大小 8；UDiT 隐藏维度 512、8 个注意力头、8 层。MR-Jitter 标准差为 0.25。训练按验证损失选择最低的检查点。

数据方面，训练集采用 LibriSpeech 的 train-clean-360，验证集为 dev-clean，测试集为 test-clean，并配用 WHAM! 的噪声划分。模型先按 3 s 混合和 3 s 正、负注册完成训练，再直接用于评测时的 6 s 混合；模型完成 3 s 训练后直接用于 6 s 评测混合，时长切换保持模型参数固定。这样可以把训练所见的时间尺度与最终测试条件分开，使评测混合的构造细节与解码器参数分离。

评测比较 2/2、2/3、3/2 和 3/3 4 种混合与注册说话人数组合。在混合和正注册中，2 人条件含目标与 1 名干扰说话人，3 人条件含目标与 2 名干扰说话人；负注册由对应的干扰说话人组成。每个条件有 5,000 条固定的 6 s LibriSpeech test-clean 混合及 3 s 注册，WHAM! 噪声信噪比取 \([-2.5, 2.5]\) dB。报告 SNRi、SI-SNRi、PESQ、STOI 和 DNSMOS-OVRL，以分别检查干扰抑制、语音质量与可懂度。

### 四类说话人组合下的定量比较与收益边界

#### 评测协议与统计口径

评测使用 LibriSpeech 的 test-clean 并叠加 WHAM! 噪声。每种条件包含 5,000 条固定的 6 s 混合和 3 s 注册，噪声信噪比在 \([-2.5, 2.5]\) dB 内均匀采样。4 种组合记作“混合说话人数/正注册说话人数”：2/2、2/3、3/2 和 3/3。混合与正注册中的 2、3 分别表示目标加 1 个或 2 个干扰说话人，负注册由相应干扰构成。训练后的模型直接用于 6 s 评测混合，时长设置沿用上述训练与测试边界。

指标为信噪比改善（SNRi）和尺度不变信噪比改善（SI-SNRi），单位均为 dB；另有语音质量感知评估（PESQ）、短时客观可懂度（STOI）和 DNSMOS 总体分（DNSMOS-OVRL）。这些指标均以数值更高为方向，量纲与含义各不相同。评测采用客观指标，DNSMOS-OVRL 属于非侵入式客观神经代理分数，其与听众主观评分属于不同测量。表中带 † 的 TCE 与 Xu 等人结果取自原论文，原报告标准差已换算成 95% 置信区间；4 个条件按列分别报告，评价保持条件级别，20,000 条条件样本不以单一总分合并。

下表按 4 种组合并列 3 种方法。每个单元先列均值，括号内为原文给出的 95% 置信区间信息；这里保留原文直接以括号表示区间的写法。不同列对应不同说话人条件，排序需按列判断。

| dard deviations converted to 95% CI. Method | Metric | 2 Speakers in Mixture 2 Spks in Enroll | 3 Spks in Enroll | 3 Speakers in Mixture 2 Spks in Enroll | 3 Spks in Enroll |
| --- | --- | --- | --- | --- | --- |
|  | SNRi | 8.48(.06) | 7.84(.07) | 8.47(.07) | 8.57(.06) |
|  | SI-SNRi | 6.67(.10) | 5.57(.12) | 6.63(.10) | 5.13(.11) |
| TCE [13]† | PESQ | 1.91(.01) | 1.80(.01) | 1.91(.01) | 1.53(.01) |
|  | STOI | 0.682(.003) | 0.650(.004) | 0.682(.003) | 0.551(.004) |
|  | DNS | 1.85(.01) | 1.84(.01) | 1.85(.01) | 1.65(.01) |
|  | SNRi | 10.14(.07) | 9.93(.08) | 10.42(.07) | 10.37(.07) |
|  | SI-SNRi | 8.85(.10) | 8.54(.11) | 8.42(.10) | 8.29(.11) |
| Xu et al. [7]† | PESQ | 2.07(.01) | 2.06(.01) | 1.79(.01) | 1.78(.01) |
|  | STOI | 0.758(.003) | 0.749(.003) | 0.668(.003) | 0.665(.004) |
|  | DNS | 2.14(.01) | 2.13(.01) | 1.93(.01) | 1.92(.01) |
|  | SNRi | 9.49(.08) | 9.28(.08) | 11.48(.07) | 11.37(.07) |
|  | SI-SNRi | 11.25(.12) | 10.95(.13) | 10.80(.13) | 10.61(.14) |
| Ours | PESQ | 2.05(.01) | 2.03(.01) | 1.79(.01) | 1.78(.01) |
|  | STOI | 0.836(.003) | 0.829(.003) | 0.778(.003) | 0.772(.003) |
|  | DNS | 2.47(.01) | 2.45(.01) | 2.25(.01) | 2.23(.01) |

先看相对 Xu 等人的基线。4 个条件的 SI-SNRi 分别为 11.25、10.95、10.80、10.61 dB，对应基线为 8.85、8.54、8.42、8.29 dB；逐列相减为 2.40、2.41、2.38、2.32 dB，构成原文报告的 2.32–2.41 dB 增益。例如 3/3 条件下 \(10.61-8.29=2.32\) dB。STOI 的四个差值在 0.078–0.110 之间，DNSMOS-OVRL 提高 0.31–0.33；PESQ 差值依次为 −0.02、−0.03、0 和 0，幅度均在 0.03 以内，其中两项持平。

#### 指标差异与另一基线

SNRi 的增益随条件变化。在 2/2 与 2/3 个条件，本文方法为 9.49 和 9.28 dB，Xu 等人为 10.14 和 9.93 dB，均低 0.65 dB；在 3/2 与 3/3 条件则为 11.48、11.37 dB，较基线的 10.42、10.37 dB 高 1.06、1.00 dB。SI-SNRi 与 SNRi 的方向因此不同，两指标需分别解读。

相对 TCE，本文方法在 4 个条件的 SNRi、SI-SNRi、STOI 和 DNSMOS-OVRL 均更高；PESQ 在 2/2、2/3、3/3 条件分别为 2.05、2.03、1.78，高于 TCE 的 1.91、1.80、1.53，但在 3/2 条件为 1.79，低于 TCE 的 1.91。原文对整体收益的解释集中在其他指标，并将 PESQ 概括为与最接近的基线大体相当。

主表在各方法两两比较处提供点估计与 95% 置信区间，差值是否达到统计显著还需相应检验。由此可稳妥观察逐条件点估计的收益模式、PESQ 的持平或小幅波动，以及 SNRi 在两类两说话人混合条件下的回退。

### 消融能隔离的贡献、非单调采样比例与统计边界

#### MR-Jitter 与 DualDSO 的对照

以下消融固定在 3/3 个条件，每种配置 \(N=5,000\)。固定 DualDSO 和 200:721 采样时，MR-Jitter 标准差取 0、0.25、0.5。标准差为 0 时，SI-SNRi 为 5.32 dB、SNRi 为 8.94 dB、PESQ 为 1.48、STOI 为 0.659、DNSMOS-OVRL 为 1.83；取 0.25 时分别变为 10.61 dB、11.37 dB、1.78、0.772、2.23；取 0.5 时为 10.47 dB、11.27 dB、1.76、0.769、2.20。原文称 0.25 相对 0 与 0.5 的改善在 \(p<0.01\) 下显著，且 0.5 相对 0.25 在列出的指标上均回落。

固定 MR-Jitter 标准差 0.25 和 200:721 采样后，DualDSO 关闭时 SI-SNRi 为 10.33 dB、SNRi 为 11.17 dB、PESQ 为 1.74、STOI 为 0.763、DNSMOS-OVRL 为 2.17；开启后分别提高到 10.61 dB、11.37 dB、1.78、0.772、2.23。原文报告这一开启与关闭的差异在所有列出的指标上均达到 \(p<0.01\)。端点监督直接约束一次更新落点，轨迹项约束采样区间，因此这组对照表明有限更新监督相对于只学速度的额外作用；两项监督各自承担不同约束。

#### 偏斜比例并非越高越好

固定 MR-Jitter 标准差 0.25 和 DualDSO，比较 0:921、100:821、200:721、300:621、460:461 5 种划分。由均匀的 0:921 改为 200:721，SI-SNRi 从 10.39 dB 增到 10.61 dB，原文报告该差异 \(p<0.01\)；SNRi 从 11.26 增到 11.37 dB，PESQ 从 1.75 增到 1.78，STOI 从 0.764 增到 0.772，DNSMOS-OVRL 从 2.18 增到 2.23。但 100:821 的 SI-SNRi 为 10.29 dB，低于均匀采样，显示性能随划分比例呈非单调变化，小池尺寸需结合具体比例判断。

在上述 5 种比例中，200:721 在 SNRi、SI-SNRi 和 STOI 上居首；300:621 的 PESQ 为 1.79、DNSMOS-OVRL 为 2.25，略高于 200:721 的 1.78 和 2.23，各指标最优比例存在差异。460:461 的 SI-SNRi 为 10.50 dB，低于 200:721，也低于 300:621 的 10.57 dB。这些数值对应 3/3 条件和上述固定配置，排序范围以此为界。

这些对照每次主要改变一个部件，并在 3/3 个条件、5,000 条评测混合上报告，能够较好隔离 MR-Jitter、DualDSO 与 DSSS 的边际作用。3 种因素的完整交互实验以及另外 3 种条件下的同类消融留待进一步研究。置信区间刻画单次训练结果的区间，多随机初始化方差需要另行报告；显著性结论以文中明确给出的 \(p<0.01\) 为限。

### 适用边界、部署缺口与复现门槛

#### 证据覆盖范围与部署缺口

现有结果集中于 LibriSpeech 与 WHAM! 噪声上的 6 s 混合、3 s 注册和四类说话人数组合，训练混合仅 3 s，随后直接评测 6 s 混合。原文没有评测混响、未知说话人数或明显更长的录音，也没有人工听测，因此可以讨论 SI-SNRi、STOI、PESQ 和 DNSMOS-OVRL 的变化，却不能据此给出自然听感或主观偏好的结论。

解码器只需一次函数评估，不等于整套系统已经实时低延迟。推理前还需混合比预测器前向和 ECAPA-TDNN 特征，且原文未披露因果流式、分块缓存、前瞻窗口、RTF、TTFA、吞吐、显存或参数量。全序列条件化能否直接改成流式分块必须另行验证，不能把“单步” 直接写成“可实时部署”。

混合比是另一个假设边界。推理估计的 \(\hat{\tau}_0\) 同时影响起始坐标、更新长度和最后幅度缩放；MR-Jitter 只训练解码器对坐标扰动的稳健性，并未给出预测器误差的系统上界。原文只说明训练抖动坐标被裁剪，没有说明推理端是否裁剪 \(\hat{\tau}_0\)，也没有处理均方根分母接近 0 的静音边界或域外噪声条件。

#### 复现条件与工程取舍

所给材料只确认原论文提到的第三方音频样例页面本次可访问；没有作者代码仓库、模型权重下载或可直接运行系统的说明。作者脚注另称使用过已发表模型的官方检查点，并未能从零复现后来在代码托管平台发布的变体，这不等于公开了本文模型。训练所需数据集、部分超参数和网络宽度已给出，但总参数量、可训练参数量、硬件型号与训练时长均缺失，精确复算成本仍不明确。

工程选型时，SI-SNRi、STOI 和 DNSMOS-OVRL 的 4 条件收益是主要正面证据；PESQ 并非一致改善，SNRi 在两类两说话人混合条件下还低于 Xu 等人基线。DSSS 会改变训练说话人的权重，可能影响不同说话人的误差分布，原文未做按说话人或群体的公平性分析。若部署重点是延迟、极短或极长录音、混响场景或主观听感，当前证据仍不足，应先复测真实硬件耗时并补做人工听测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、声道、码率、因果流式方式、前瞻窗口、RTF 或延迟；STFT 为 510 点变换、510 点窗长、128 点帧移，并把实部和虚部拼接；训练混合与注册各 3 s，评测混合 6 s、注册 3 s；训练噪声信噪比在 [-3, 3] dB、评测在 [-2.5, 2.5] dB 内均匀采样。
- **训练与评测数据**：训练用 LibriSpeech train-clean-360，验证与测试用 dev-clean 和 test-clean，并叠加 WHAM! 噪声；训练混合及正、负注册均 3 s，噪声信噪比在 [-3, 3] dB 内均匀采样；评测每种条件使用 5,000 条 6 s 混合和 3 s 注册，噪声信噪比在 [-2.5, 2.5] dB 内均匀采样。
- **算力与训练耗时**：原文未披露 GPU/TPU 型号、数量、训练耗时或显存；只给出 150 个训练轮次和全局批大小 8，不能据此还原实际计算成本。
- **核心超参数与配置**：优化器 AdamW，学习率 0.00005，全局批大小 8，训练 150 轮；UDiT 隐藏维度 512、8 个注意力头、8 层；MR-Jitter 标准差 0.25；抖动坐标低于 0.001 截到 0.001，高于 0.999 截到 0.999，等于或介于区间内保持原值；端点稳定常数 0.001；DSSS 将 921 名说话人分为 200 与 721 两组，两组各以概率 0.5 选中；选择验证损失最低的检查点，并列时动作原文未说明；原文未设置或未披露温度参数。
- **推理速度与部署开销**：推理时混合比预测器与 UDiT 各需前向，解码器为单次函数评估，不进行多步迭代；原文未披露参数量、RTF、TTFA、延迟、吞吐、显存或实际硬件耗时，不能把单次评估等同于已验证的实时低延迟。
- **开源产物与协议状态**：所给材料仅确认原论文提到的第三方音频样例页面本次可访问；未提供作者代码仓库、模型权重下载或可直接运行系统说明，不能据此认定作者已经开源。
- **附录与补充材料要点**：所给材料未见附录；训练和评测设置见正文第 3 节，主比较与消融数值见正文及表格。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.45974v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：四类说话人条件各有 5000 条测试混合，SI-SNRi 较 Xu 提高 2.32–2.41 dB、STOI 提高 0.078–0.110、DNSMOS-OVRL 提高 0.31–0.33。

- 核心优势：3/3 条件直接消融显示 MR-Jitter 使 SI-SNRi 由 5.32 升至 10.61 dB，DualDSO 由 10.33 升至 10.61 dB，DSSS 由 10.39 升至 10.61 dB。

- 核心优势：将单步流匹配与 PN 正负注册融合条件结合，并给出 MR-Jitter、DualDSO 和 DSSS 的明确公式及训练冻结边界。

- 主要短板：SNRi 在 2/2 与 2/3 条件均比 Xu 低 0.65 dB，PESQ 前两条件更低且后两条件仅持平，因此不能宣称全指标领先。

- 主要短板：仅有单一合成基准与窄 SNR，DNSMOS 为神经代理且无人耳 MOS，也未报告混合比预测误差。

- 主要短板：仅有单次 NFE 的算法断言，未给参数量、FLOPs、吞吐或端到端时延实测，无法量化部署成本。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
