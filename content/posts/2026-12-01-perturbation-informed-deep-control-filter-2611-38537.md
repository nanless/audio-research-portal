---
title: "Perturbation-Informed Deep Control Filter Generation for Active Noise Control in Hearables"
date: 2026-12-01
draft: false
tags: [主动降噪, 端到端学习, 信号处理, 单通道]
categories: [论文速递]
description: "针对耳机声路径与噪声谱同时变化时固定滤波器失配而自适应收敛慢的问题，扰动感知生成方法用两个缩放版本的稳健滤波器采集参考误差观测并由网络直接生成 512 抽头滤波器，在实测人耳路径上约 1 秒内恢复到 27 dB 附近，代价是每次变化需 500 ms 采集加一次前向推理且结论仅限 8 kHz 单通道仿真与降噪量指标。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38537"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用两次带降噪的扰动观测直接生成耳机降噪滤波器"
paper_digest_original_title: "Perturbation-Informed Deep Control Filter Generation for Active Noise Control in Hearables"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38537v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38537v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38537v1.pdf"
paper_digest_primary_task: "主动降噪"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.active-noise-control","label":"主动降噪"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"setting","id":"setting.single-channel","label":"单通道"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对耳机声路径与噪声谱同时变化时固定滤波器失配而自适应收敛慢的问题，扰动感知生成方法用两个缩放版本的稳健滤波器采集参考误差观测并由网络直接生成 512 抽头滤波器，在实测人耳路径上约 1 秒内恢复到 27 dB 附近，代价是每次变化需 500 ms 采集加一次前向推理且结论仅限 8 kHz 单通道仿真与降噪量指标。"
paper_digest_reader_sections: [{"heading":"耳机降噪为何同时怕噪声变化与佩戴人耳差异","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两次带降噪扰动加一次直接生成的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从两段波形到 512 抽头滤波器的编码解码路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无目标系数的对数残差训练与事件触发更新门限","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"动态路径与动态噪声下的快速恢复与稳态降噪量","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉声路径特征与去掉扰动后降噪量下降多少","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与选型代价","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Boxiang Wang"},{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Zhengding Luo"},{"affiliations":["School of Artificial Intelligence, Northwestern Polytechnical University, China"],"name":"Dongyuan Shi"},{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Junwei Ji"},{"affiliations":["School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore"],"name":"Woon-Seng Gan"}]
paper_digest_abstract_sha256: "61bd767089b80cb2ee761b215b068fe91685f8060e89f2189df6eff591297116"
paper_digest_sidecars: {"citation.bib":{"sha256":"aa7c6b4ce3041e1bb808b164bbb538ce038a2818d361825b370391593554895f","url":"/audio-research-portal/client/papers/2026-12-01/2611-38537/citation.bib"},"citation.json":{"sha256":"ad90e09aaa5379107616134bf9fb1fdb76b643fbc45a6c8e62b3f039abb93ea2","url":"/audio-research-portal/client/papers/2026-12-01/2611-38537/citation.json"},"citation.ris":{"sha256":"7183454da269f6d98cea126021e7fde59a3226080daa202cf1516f30d4369aba","url":"/audio-research-portal/client/papers/2026-12-01/2611-38537/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"82c2cdaee950c53f15f37b190dbecbf9ac025b448156c540bec1e851f16b4d61","url":"/audio-research-portal/client/papers/2026-12-01/2611-38537/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6941a918a33be4fdf2dd32d7be81ea2d20e2bb10d861eb256db21befc0cf54f8"
paper_digest_api_reader_plan_sha256: "aadfbac4a527a342f1469d840ad6186210dd8700599a61746f268f41431885d5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f30cbbcf1f790081ba887931235b5e3f93ed00048dc782fa277634fb8e42eb25"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "3ea511dc2b775eeced03a119d635a5ce9ad21ae191852753bbed547cb4d534af"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3548e053198c9f5f4b7922379bd579ecb1bb721e8b2c283007b30b6e54120fe4"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a017167422142c4eaff4751adc6a30758229ce5f24bc35a53502e4d1d840b5b7"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用两次带降噪的扰动观测直接生成耳机降噪滤波器

> 英文题目：*[Perturbation-Informed Deep Control Filter Generation for Active Noise Control in Hearables](https://arxiv.org/abs/2611.38537v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[主动降噪](/audio-research-portal/papers/?concept=task.active-noise-control)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[单通道](/audio-research-portal/papers/?concept=setting.single-channel)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Boxiang Wang：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore
- Zhengding Luo：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore
- Dongyuan Shi：School of Artificial Intelligence, Northwestern Polytechnical University, China
- Junwei Ji：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore
- Woon-Seng Gan：School of Electrical and Electronic Engineering, Nanyang Technological University, Singapore

## 📌 核心摘要

**问题与瓶颈：** 单通道前馈主动降噪 (active noise control, ANC) 以参考麦克风信号为输入，经控制滤波器生成次级声源信号，在误差麦克风处与初级路径 (primary path) 传来的扰动相消，残差为评价对象。耳机类设备同时面临噪声谱变化与声学路径变化，声源方向、佩戴贴合与个体耳解剖均会改变初级路径与次级路径 (secondary path) 及最优滤波器。迭代自适应路线如滤波-x最小均方 (filtered-x least mean square, FxLMS) 收敛慢、跟踪差且有发散风险，固定滤波器响应快但失配即退化，既有学习型滤波器选择或子滤波器重组仅依赖参考信号，无法感知路径变化且受限于预设库或基，单组参考-误差观测更无法唯一分离两条路径。

**核心思路与方法架构：** 与最接近的子滤波器重组基线相比，PI-CFG 保留鲁棒预设计滤波器而改用深度网络直接生成，不再局限于库内选择或基线性组合。系统以 8 kHz 采样运行实时控制器，协处理器按帧监测条件，启动或检出变化时依次加载 wA 与 wB 各 250 ms 采集微扰观测，再由生成器一次输出 512 抽头因果有限冲激响应 (finite impulse response, FIR) 滤波器并部署。观测经联合峰值归一化后作 512 点短时傅里叶变换 (short-time Fourier transform, STFT)，跳点为 128 点，估计参考-误差传递函数与参考功率谱密度 (power spectral density, PSD) 并拼接为路径与频谱特征。上述特征分别送入声学路径编码器与频率编码器，再经 1×1 卷积融合与 6 个空洞残差块解码出单边谱并经共轭对称与快速傅里叶逆变换 (inverse fast Fourier transform, IFFT) 得到时域系数。wA 与 wB 固定不作为输入而隐式学习，训练以 0.5 s 区间归一化残差能量的对数为无监督损失，从而直击路径不可辨识根因。

**关键实验与核心代价：** 主评测采用 Hearpiece 实测声学路径，以同侧耳甲腔麦克风为参考、外驱动器为次级源、耳内麦克风为误差传感器，在 17 / 4 / 4 名受试者划分对应 14,616 / 3,480 / 3,480 种声学条件及 870 种 KEMAR 条件下测试，训练噪声含带限白噪声与 UrbanSound8K 真实录音，另以 ESC-50 未见录音评估，测试传感器信噪比为 30 dB，指标为降噪量 (noise reduction, NR)，数值越高越好。在 4 名未见人类受试者路径与 6 种噪声平均的稳态评测中，PI-CFG 平均 NR 为 25.97 dB，高于同条件无微扰变体的 23.79 dB 与仅参考谱变体的 10.71 dB。在 KEMAR 跨域上 PI-CFG 为 23.73 dB，高于对应无微扰变体的 18.69 dB 与仅参考谱变体的 5.39 dB。动态路径每 10 s 切换一次时，PI-CFG 在启动与每次切换后 1 s 内恢复至约 27 dB，微扰采集期间仍保持约 10 dB 衰减，论文未报告人工主观听测，仅用 NR 客观指标。关键消融显示去除路径特征平均下降 15.26 dB 与 18.34 dB，取消微扰平均下降 2.18 dB 与 5.04 dB，改用解析解平均下降 3.96 dB 与 3.59 dB，单次生成仅需 0.33 M 参数与 83.62 M MACs，事件触发避免频繁再生。

**适用边界与深读导览：** 结论成立前提为单通道前馈结构、8 kHz 采样、50 - 2000 Hz 低频目标、上述 Hearpiece 采集几何与仿真传感器噪声，未覆盖多通道、高频、真实佩戴运动与硬件实时测量。KEMAR 泛化仍限于同一 Hearpiece 装置下的假头域偏移，真实人耳长期佩戴漂移与强非平稳噪声下的触发阈值稳定性未经验证。深读可对照下方方法概述理解式 4 微扰辨识推导与 β 权衡，查阅生成器编码解码结构与式 11 与式 12 双阈值检测，并在实验结果表中核对稳态 NR 与消融退化。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Wang-Boxiang/PI-CFG> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 耳机降噪为何同时怕噪声变化与佩戴人耳差异

耳机主动降噪可看成单通道前馈对消，参考传声器拾取噪声，控制器经次级源发声，误差传声器处希望直达干扰与对消声相消。初级路径刻画噪声到误差的传播，次级路径刻画扬声器到误差的传播，控制滤波器需要同时匹配两者与当前噪声谱。佩戴松紧、声源方向与每个人耳形不同都会改变两条路径，固定系数很快失配。

残差在频域的形成是理解失配的起点，误差等于初级路径减去次级路径与控制滤波器乘积后再乘以参考谱。该式中 \(X(\omega)\) 为参考，\(P(\omega)\) 与 \(S(\omega)\) 为两条路径，\(W(\omega)\) 为控制滤波器，\(E(\omega)\) 为残差。理想滤波器应等于初级路径除以次级路径，且只在参考功率谱大于零的频率集合上有定义。

\[E(\omega)=\left[P(\omega)-S(\omega)W(\omega)\right]X(\omega).\]

该式的直觉是相消条件而非能量最小化的花招，括号内为零则残差为零。当参考在某频点无能量时该频点滤波器取值不影响残差，优化问题天然欠定。若次级路径幅值很小，理想滤波器增益会很大，实际因果有限长滤波器只能逼近。输出直接决定误差，也决定后续以残差能量为目标的梯度方向。

已有路线各有明确代价。自适应滤波逐样迭代更新，收敛需要数秒且步长需经验整定，路径突变后跟踪慢。选择式固定滤波器从库中挑选，生成式固定滤波器重组子滤波器，都被限制在预设库或基底张成的子空间。仅用参考谱的方法能感知噪声谱变化，却无法区分路径变化，在新受试者与新佩戴下必然失配。

### 两次带降噪扰动加一次直接生成的总体流程

新方法的增量在于观测方式与输出空间。保留一个跨条件稳健的预设计滤波器，用其缩放版本做两次短时采集，采集期间仍保持降噪而非静音或单增益。网络输入为两次参考误差估计出的传递函数与功率谱，直接输出 512 抽头因果有限长滤波器，不做显式路径建模，不做在线逐系数迭代，不受子滤波器库限制。

下图导读建议沿 3 类线型看分工，黑色为采样率实时通路，绿色为帧率监测与事件触发虚线，橙色框为协处理器。重点看滤波器开关如何按 1 到 2 再到 3 装载，以及扰动观测如何进入生成器再回装到实时控制器。

![原论文 Fig. 1：Block diagram of PI-CFG. The real-time controller applies the control filter at the sampling rate,…](/audio-research-portal/images/papers/2611.38537/figure-1-7000052739fdf3ed.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：声域与实时控制器加协处理器分工：滤波器开关按序装载两个扰动滤波器并生成新滤波器（原论文 Fig. 1）。*

像素显示上半为声域，参考信号一路经初级路径成干扰，另一路经控制滤波与次级路径成对消声，两者在求和点相减后进入误差传声器。下半实时控制器只做一次滤波，协处理器含帧缓存、变化检测器、扰动模块与生成器。开关先装 \(\mathbf{w}_{A}\) 采集阶段 A，再装 \(\mathbf{w}_{B}\) 采集阶段 B，最后装生成结果，箭头闭环完整。

单次观测无法唯一分离两条路径是需要扰动的原因，参考到误差的传递函数等于初级路径减去次级路径与当前滤波器乘积。一个方程解两个未知必然模糊，换一个已知滤波器再测一次即可联立求解。把两次方程代入理想滤波器定义，可得只用两次传递函数与两次已知滤波器表示的最优解。

\[W_{\mathrm{opt}}(\omega)=\frac{H_{A}(\omega)W_{B}(\omega)-H_{B}(\omega)W_{A}(\omega)}{H_{A}(\omega)-H_{B}(\omega)},\;\omega\in\Omega_{x}.\]

该式的直觉是差分消元，分子分母都含两次传递函数之差，分母非零要求两次滤波器不同。当扰动因子接近 1 时分母很小，估计噪声会被放大，可辨识性变弱。当某频点参考无能量时该式无定义，对应只在有激励频段可辨识。网络并不直接套用该分式，而是以它为动机学习从含噪估计到滤波器的映射，分母接近零的脆弱性由训练中的噪声与正则隐式缓解。

### 从两段波形到 512 抽头滤波器的编码解码路径

信号规格先定量。采样率 8 kHz 下 1 秒对应 8,000 个采样点，教学例子按此折算。扰动采集每段 250 ms 对应 2,000 个采样点，两段共 500 ms。短时傅里叶变换取 512 点窗与 128 点跳跃，单边谱为 257 个频点。路径相关特征为两段传递函数实部虚部共 4 × 257，谱特征为两段功率谱共 2 × 257，滤波器固定故不作为输入。

下图导读建议从左到右看三栏，左栏为数据预处理，中栏为双编码器，右栏为解码器。注意中栏两路输出维度标注与右栏拼接后的通道数变化，以及残差块重复六次与空洞率的含义。

[![原论文 Fig. 2：Architecture of the deep control filter generator, which maps the perturbed observations to a…](https://arxiv.org/html/2611.38537v1/Figures/Fig2.png)](https://arxiv.org/html/2611.38537v1/Figures/Fig2.png)

*论文图 2：生成器结构：左右预处理得传递函数与功率谱，中部双编码器融合，右侧解码经逆变换得滤波器（原论文 Fig. 2）。*

像素显示左栏阶段 A 与阶段 B 波形经联合峰值归一化后分两路做短时傅里叶变换，分别求功率谱与传递函数。中栏频率编码器由 3 层一维卷积加归一化与激活构成，输出 \(\mathbf{F}_{f}\) 为 91 × 257，声路径编码器由单层同类结构构成，输出 \(\mathbf{F}_{p}\) 亦为 91 × 257。右栏先以 1 × 1 卷积融合拼接后的 182 × 257，再经空洞率为 1、2、4、8、16、32 的 6 个残差块，最后分实部虚部分支经逆变换得滤波器。

传递函数估计采用互谱除以自谱的最小二乘形式，分子为误差谱与参考共轭的帧累加，分母为参考能量累加。该估计在平稳段近似无偏，噪声与有限帧数会带来方差。功率谱估计为各帧能量平均，反映当前噪声在各频点的激励强度。两者共同决定哪些频点值得用力，哪些频点估计不可信。

\[\widehat{H}_{q}[k]=\frac{\sum\nolimits_{m}E_{q}[k,m]X_{q}^{*}[k,m]}{\sum\nolimits_{m}|X_{q}[k,m]|^{2}},\qquad q\in\{A,B\}.\]

该式的直觉是按能量加权的平均，参考能量大的帧主导估计，能量为零的频点分母为零需实际规避。当帧数很少或信噪比低时估计起伏大，直接套解析分式会放大误差。极端下若两段估计几乎相同，分母差很小，解析解不稳定。生成器把 4 通道复数信息与 2 通道谱信息一起编码，用卷积感受野融合邻频相关性，再由大空洞残差块兼顾窄峰与宽带形状，输出经共轭对称扩展保证时域实值因果。

### 无目标系数的对数残差训练与事件触发更新门限

训练不使用目标滤波器系数做监督，属于无监督的端到端残差最小化。对每个训练样本，网络根据采集段估计的特征生成滤波器，再把该滤波器作用于同一声学条件下另一段独立信号，计算 0.5 秒区间内残差能量相对干扰能量的对数。稳健初值 \(\mathbf{w}_{0}\) 则在训练前按多条件归一化残差能量和最小求得，覆盖 50 Hz 到 2,000 Hz 宽带噪声。扰动取为固定缩放 \(\mathbf{w}_{B}=0.875\mathbf{w}_{0}\)，经验证集网格搜索选定。

损失取对数归一化能量的直觉值得讲清，分子为使用生成滤波器后的残差能量，分母为不做控制时的干扰能量，比值越小降噪量越大。对数压缩大动态范围，避免个别高能量样本主导梯度。归一化消除不同噪声电平的影响，使网络关注相对衰减而非绝对电平。极端下若残差为零则损失趋向负无穷，实际因果与噪声限制使其有下界。

\[\mathcal{L}=\log\frac{\sum\nolimits_{n\in\mathcal{I}_{\rm tr}}e^{2}(n)}{\sum\nolimits_{n\in\mathcal{I}_{\rm tr}}d^{2}(n)}.\]

该损失的梯度经由仿真中的次级路径与滤波卷积回传，驱动生成器调整频谱形状。分母与采集段无关，只起归一化作用。输出经逆变换的 512 个抽头全部可导，一次前向加一次仿真滤波即完成一次更新。训练传感器信噪比在 20 dB 到 40 dB 均匀采样，优化器为 AdamW，学习率 2×10-4 余弦衰减，权重衰减 5×10-4，批大小 32，共 146,160 步。

在线运行时不逐帧更新，只在检测到变化时重生成。降噪退化指标比较当前误差与参考功率比相对部署后标称值的对数差，谱变化指标比较归一化幅度谱的平均绝对差，取值在 0 到 1 之间。任一指标超过 6 dB 或 0.5 并持续 128 ms 即触发两段采集与一次生成，随后更新标称功率与标称谱。这种机制避免频繁打断稳态降噪，代价是突变检测本身有约百毫秒级延迟。

### 动态路径与动态噪声下的快速恢复与稳态降噪量

评测协议与公平性前提需要先交代。声路径来自 Hearpiece 实测，单通道取同侧耳甲腔为参考、外侧驱动器为次级源、耳内为误差。训练、验证与测试按 17 人、4 人、4 人划分，对应 14,616 个、3,480 个与 3,480 个条件，每个条件由受试者、左右耳、佩戴与声源方向组合定义。870 个 KEMAR 条件只做人到假人域偏移测试。测试传感器信噪比固定 30 dB，降噪量定义为干扰能量除以残差能量的对数。基线步长取保持稳定的最大值，自适应方法在路径变化实验中沿用初始次级路径模型。

下表为实现与训练及基线设置的精简摘选，保留采样、路径抽头、扰动与检测门限四行，原文完整 Table 2（本精简表未列出）还含优化器与各基线步长细节。

| Item | Setting |
| --- | --- |
| Sampling frequency | 8 kHz |
| Primary / secondary path | 512 / 256 taps |
| Perturbed observation | β=0.875, Tobs=250 ms |
| Detection | τE=6 dB, τX=0.5, Tp=128 ms |

该表固定了可比性的关键量纲，8 kHz 与 512、256 抽头决定仿真带宽与混响长度，250 ms 两段采集与 0.875 缩放决定可辨识性与采集期降噪的权衡，6 dB、0.5 与 128 ms 决定触发灵敏度。后续曲线的横轴均为 0 秒到 40 秒，路径或噪声每 10 秒切换一次，纵轴为每 0.25 秒平均的降噪量，黑色曲线为用真实路径离线计算的因果维纳解，仅作理想参考。

\[\mathrm{NR}=10\log_{10}\frac{\sum\nolimits_{n\in\mathcal{I}_{\rm eval}}d^{2}(n)}{\sum\nolimits_{n\in\mathcal{I}_{\rm eval}}e^{2}(n)},\]

该式的直觉是能量比的对数表达，分子为评价区间干扰能量，分母为残差能量，比值越大降噪越深。评价区间取生成滤波器装载后的 2 秒稳态段，避开采集段的过渡。极端下若完全对消则分母为零而指标趋向无穷，实际受因果与测量噪声限制。人工听测缺失是重要前提，全部结论基于该能量比，未报告 MOS 或 ABX，也未报告方差与置信区间。

[![原论文 Fig. 3：Noise reduction performance under unseen acoustic path changes occurring every 10 s with fixed…](https://arxiv.org/html/2611.38537v1/Figures/Fig3.png)](https://arxiv.org/html/2611.38537v1/Figures/Fig3.png)

*论文图 3：声路径每 10 秒变化下的误差波形与每 0.25 秒平均降噪量随时间变化（原论文 Fig. 3）。*

路径变化像素显示红色曲线在启动与每次拟合、方向、受试者变化后先短暂跌到 10 dB 附近，对应两段扰动采集，随后 1 秒内回到 27 dB 附近贴近黑色理想线。蓝色滤波-X 最小均方与黄色混合方法爬升需数秒，棕色在线次级路径建模方法更慢，紫色与绿色固定组合方法基本停留在 9 dB 到 16 dB。采集期仍有约 10 dB 衰减，优于置零或单增益的五阶段方案。

[![原论文 Fig. 4：Noise reduction performance under noise changes occurring every 10 s with a fixed unseen acoustic…](https://arxiv.org/html/2611.38537v1/Figures/Fig4.png)](https://arxiv.org/html/2611.38537v1/Figures/Fig4.png)

*论文图 4：固定声路径下噪声每 10 秒切换时的误差波形与平均降噪量随时间变化（原论文 Fig. 4）。*

噪声变化像素显示固定路径下 4 段噪声依次切换，红色曲线每次跌落后 1 秒内回到 25 dB 到 29 dB，紧贴黑色理想线。即使次级路径模型匹配，蓝色与黄色自适应方法每次切换后仍需数秒爬升。紫色固定组合在未见路径下仅得约数 dB 到十余 dB，说明仅重组预设子滤波器无法补偿路径失配。该组省略在线建模与空间频率方法，因路径固定无需更新或空间适配。

### 去掉声路径特征与去掉扰动后降噪量下降多少

稳态数值按 6 种噪声平均，含 3 个窄带与发动机怠速、钻孔、吸尘器 3 类真实录音。人类未见受试者子集与 KEMAR 子集分两表展示，每表行为解析解、仅参考谱、无扰动与完整方法，列为各噪声与平均值。解析解用两段估计按分式求因果维纳滤波器，不用网络。两变体均从零重新训练，其他设置相同。

下表为人类未见受试者子集，完整方法平均 25.97 dB，高于解析解 22.01 dB。原文完整 Table 3（本精简表未列出）的 KEMAR 部分见下一表。

| Method | 0.4–0.6 kHz | 0.9–1.3 kHz | 1.1–1.5 kHz | Engine idling | Drilling | Vacuum cleaner | Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Analytical solution | 26.59 | 23.07 | 22.94 | 20.46 | 18.24 | 20.74 | 22.01 |
| PI-CFG (ref. only) | 10.62 | 11.36 | 10.33 | 10.90 | 10.41 | 10.61 | 10.71 |
| PI-CFG (𝐰B=𝐰A) | 22.90 | 23.72 | 23.68 | 24.40 | 23.56 | 24.45 | 23.79 |
| PI-CFG | 26.73 | 26.10 | 26.19 | 25.87 | 24.84 | 26.07 | 25.97 |

在所展示的人类子表内逐列核对，完整方法在 0.4–0.6 kHz 得 26.73 dB，0.9–1.3 kHz 得 26.10 dB，1.1–1.5 kHz 得 26.19 dB，发动机怠速得 25.87 dB，钻孔得 24.84 dB，吸尘器得 26.07 dB，六列与平均列均高于同表解析解、无扰动与仅参考谱三行。仅用参考谱平均仅 10.71 dB，下降 15.26 dB，证明仅靠参考谱无法表征路径变化。两段同用 \(\mathbf{w}_{A}\) 平均 23.79 dB，下降 2.18 dB，说明扰动带来可辨识性增益。

下表为 KEMAR 域偏移子集，完整方法平均 23.73 dB，解析解平均 20.14 dB。人类部分见上一表，两表合在一起才构成原文完整 Table 3。

| Method | 0.4–0.6 kHz | 0.9–1.3 kHz | 1.1–1.5 kHz | Engine idling | Drilling | Vacuum cleaner | Avg. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Analytical solution | 22.45 | 22.65 | 23.22 | 17.89 | 15.91 | 18.73 | 20.14 |
| PI-CFG (ref. only) | 2.92 | 6.98 | 8.02 | 4.90 | 5.35 | 4.17 | 5.39 |
| PI-CFG (𝐰B=𝐰A) | 18.22 | 18.57 | 21.47 | 17.81 | 18.08 | 18.00 | 18.69 |
| PI-CFG | 24.63 | 24.66 | 25.61 | 22.57 | 22.02 | 22.86 | 23.73 |

在所展示的 KEMAR 子表内逐列核对，完整方法六列分别为 24.63 dB、24.66 dB、25.61 dB、22.57 dB、22.02 dB 与 22.86 dB，同样每列高于同表其他三行。仅参考谱平均仅 5.39 dB，下降 18.34 dB，无扰动平均 18.69 dB，下降 5.04 dB，扰动增益在域偏移下更大。解析解比完整方法低 3.96 dB 与 3.59 dB，说明学习映射对有限含噪估计更稳健。未胜出项是绝对值本身，KEMAR 平均比人类低约 2 dB，钻孔与发动机等低频真实噪声低于窄带噪声。

### 适用边界、复现前提与选型代价

假设边界首先是单通道与低频带宽。全部仿真在 8 kHz、50 Hz 到 2,000 Hz 范围内完成，初级 512 抽头与次级 256 抽头为仿真设定，不代表全频带耳机。方法要求变化可被检测器捕捉，若路径缓慢漂移未触发门限则不会更新，若噪声谱在采集 500 ms 内再次突变则估计混叠。扰动因子 0.875 是验证集网格搜索结果，偏离该值会改变可辨识性与采集期降噪的权衡。

未验证的部署条件包括真实人戴实时闭环、扬声器非线性、风噪与大声压饱和，以及多通道与多参考传声器扩展。评测为数值仿真叠加 30 dB 传感器噪声，无主观听测与神经代理听感指标，也无跨芯片实时性与功耗测量。0.33 M 参数与 83.62 M 次乘加仅为每次生成的理论量，协处理器帧率调度与内存搬运开销原文未披露。

复现需要区分三件事，代码、权重与系统可运行性。原文写代码将公开并给出链接，该第三方链接本次检查可用，但标注为第三方提及，不能等同于作者资源已公开。权重下载、训练脚本与 Hearpiece 路径许可状态原文未披露，UrbanSound8K 与 ESC-50 需按各自许可获取。按披露超参可重训生成器，但 146,160 步的随机种子、数据划分细节与检测器标称更新逻辑需以公开代码为准。

工程选型上，若场景以噪声谱切换为主且路径稳定，固定组合加自适应微调可能已够，引入两段采集反而增加中断。若佩戴与人耳差异大且要求切换后 1 秒内恢复，该方法用 500 ms 可控衰减换取快速重生成，比数秒收敛的自适应更合适。部署时应先在目标耳机上校准检测门限与持续时间，再评估采集期约 10 dB 是否满足舒适性，避免为追求平均降噪而忽视切换瞬态。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 8 kHz，初级路径 512 抽头，次级路径 256 抽头，控制滤波器 512 抽头，512 点短时傅里叶变换，128 点跳跃，扰动采集每段 250 ms，检测持续 128 ms，原文未披露端到端延迟与 RTF 实测值
- **训练与评测数据**：Hearpiece 实测路径，同侧耳甲腔传声器为参考，外侧驱动器为次级源，耳内传声器为误差，17 人训练对应 14,616 个条件，4 人验证对应 3,480 个条件，4 人测试对应 3,480 个条件，870 个 KEMAR 条件仅做域偏移测试，训练噪声为带限白噪声加 UrbanSound8K，评测加入 ESC-50 未见真实录音
- **算力与训练耗时**：原文未披露 GPU 型号与数量，仅披露批大小 32 与 146,160 个训练步，推理侧为实时控制器加协处理器分工但无硬件实测
- **核心超参数与配置**：扰动因子 0.875，检测门限 6 dB 与 0.5，AdamW 优化器，学习率 2×10-4 余弦衰减，权重衰减 5×10-4，传感器信噪比训练在 20 dB 到 40 dB 均匀采样，测试为 30 dB，网络 0.33 M 参数，每次生成 83.62 M 次乘加
- **推理速度与部署开销**：每次变化需两段各 250 ms 观测加一次网络前向，采集期间仍有约 10 dB 衰减，生成后约 1 秒内达到稳态，原文未披露 RTF 与显存占用
- **开源产物与协议状态**：原文写代码将公开并给出仓库链接，该第三方链接本次检查返回可用，但来源标注为第三方提及，不能等同于作者资源已公开，权重与数据下载状态原文未披露
- **附录与补充材料要点**：原文未披露附录证明，关键细节在正文给出，失效案例为仅用参考谱与无扰动变体在 KEMAR 上下降更大，解析解对照因有限含噪估计而低于学习生成器

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38537v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：基于双微扰观测的路径可辨识推导完整，式4给出分母非零条件并直击单观测不可分离根因。

- 核心优势：在未见人类与KEMAR跨域稳态评测中平均NR达25.97与23.73dB且三组直接消融退化清晰可核对。

- 主要短板：全部评测为实测路径仿真而非真机闭环，且宣称实时却无RTF延迟与硬件规格实测支撑。

- 主要短板：动态切换曲线仅文字约值无逐点数值，且稳态仅报均值无方差与统计检验支撑。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
