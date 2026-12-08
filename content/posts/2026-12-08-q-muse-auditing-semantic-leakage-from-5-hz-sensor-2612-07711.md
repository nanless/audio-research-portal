---
title: "Q-MUSE: Auditing Semantic Leakage from 5 Hz Sensor Interfaces with Measurement-Aware Uncertainty"
date: 2026-12-08
draft: false
tags: [音频隐私攻击与防御, 说话人识别, 不确定性估计与校准, 模型融合]
categories: [论文速递]
description: "论文针对 5 Hz 极低采样下多对一映射带来的标签歧义问题提出 Q-MUSE, 用五量子比特仿真电路的玻恩熵与证据缺失量融合为不确定性反馈并经验证集控制器对经典专家做守卫修正, 在九任务固定划分主榜上取得 HARSense 97.30% 与 HTAD 60.48% 等首位结果, 代价是全部量子输出来自经典状态向量仿真且高准确率不保证校准与最弱类召回."
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07711"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "5 Hz 传感器为何仍泄露语义与测量不确定性如何守卫修正"
paper_digest_original_title: "Q-MUSE: Auditing Semantic Leakage from 5 Hz Sensor Interfaces with Measurement-Aware Uncertainty"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07711v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07711v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07711v1.pdf"
paper_digest_primary_task: "音频隐私攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.privacy-attack-defense","label":"音频隐私攻击与防御"},{"facet":"task","id":"task.speaker-identification","label":"说话人识别"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"},{"facet":"method","id":"method.model-combination","label":"模型融合"}]
paper_digest_primary_method: "不确定性估计与校准"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对 5 Hz 极低采样下多对一映射带来的标签歧义问题提出 Q-MUSE, 用五量子比特仿真电路的玻恩熵与证据缺失量融合为不确定性反馈并经验证集控制器对经典专家做守卫修正, 在九任务固定划分主榜上取得 HARSense 97.30% 与 HTAD 60.48% 等首位结果, 代价是全部量子输出来自经典状态向量仿真且高准确率不保证校准与最弱类召回."
paper_digest_reader_sections: [{"heading":"5 Hz 传感器为何仍会泄露语义与多对一映射带来的不确定性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Q-MUSE 六阶段审计流程与双路径特征漏斗总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"五量子比特测量塔如何把不确定性转成守卫修正","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"九任务主榜显示的泄露规模与校准代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"冻结表示的噪声容忍度与源端防御的隐私效用表现","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与工程选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["George Mason University, Fairfax, Virginia, United States"],"name":"Tarikul Islam Tamiti"},{"affiliations":["George Mason University, Fairfax, Virginia, United States"],"name":"Sajid Fardin Dipto"},{"affiliations":["Rajshahi University of Engineering and Technology, Rajshahi, Bangladesh"],"name":"Jannat Jahan Pretosi"},{"affiliations":["Rajshahi University of Engineering and Technology, Rajshahi, Bangladesh"],"name":"Hridoy Kundu"},{"affiliations":["George Mason University, Fairfax, Virginia, United States"],"name":"Anomadarshi Barua"}]
paper_digest_abstract_sha256: "c2c8ec3bf025922b819bebaeb805d6eb396974e36ec3caf03103b1fdc73adfb9"
paper_digest_sidecars: {"citation.bib":{"sha256":"4a1e5daa34c7af3a9bb52af09c3b3f8b7adc29353e76fdf1aa3c05564d374586","url":"/audio-research-portal/client/papers/2026-12-08/2612-07711/citation.bib"},"citation.json":{"sha256":"c770448ef2aafe8ce5c4c48476990d82db50dc5ca29c4cf43893b520c778fa18","url":"/audio-research-portal/client/papers/2026-12-08/2612-07711/citation.json"},"citation.ris":{"sha256":"5b0d7c7a2fc948e1d030fd9eace73c9128637beb204597ddc3af8df220d89fd4","url":"/audio-research-portal/client/papers/2026-12-08/2612-07711/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ec644ea75aa5a2fc67163582fb6586d3ee29063dd585b7a0e8e6510aeeeebf92","url":"/audio-research-portal/client/papers/2026-12-08/2612-07711/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9405bfe780f3934a4849bb8ab0c9f1e829094e1143e970c47b18aa15feec4678"
paper_digest_api_reader_plan_sha256: "f7d87ebace7ac6e95bd0be2488f971f041b4d062c01f41ccae14015fa2da3386"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "de8909050aed8ca620db371ed6acf09ddeb3ea6da6352caa8cbdf8a7e642b2b7"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "5cf59d9cd28afa62cdf4d1ef6a08b9380fc7c29c070805b0e487041e8f7b9b72"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "796ad374b3b5ee2d7fa4d67ffbcd04f23b2b46565c3f83a2fd4c5564fab7ee50"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7abe12fa1b1ba68211e555f152587224a70a21f98507bce2c52c87db7b17b111"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 5 Hz 传感器为何仍泄露语义与测量不确定性如何守卫修正

> 英文题目：*[Q-MUSE: Auditing Semantic Leakage from 5 Hz Sensor Interfaces with Measurement-Aware Uncertainty](https://arxiv.org/abs/2612.07711v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频隐私攻击与防御](/audio-research-portal/papers/?concept=task.privacy-attack-defense)；[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.3/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.3/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Tarikul Islam Tamiti：George Mason University, Fairfax, Virginia, United States
- Sajid Fardin Dipto：George Mason University, Fairfax, Virginia, United States
- Jannat Jahan Pretosi：Rajshahi University of Engineering and Technology, Rajshahi, Bangladesh
- Hridoy Kundu：Rajshahi University of Engineering and Technology, Rajshahi, Bangladesh
- Anomadarshi Barua：George Mason University, Fairfax, Virginia, United States

## 📌 核心摘要

**问题与瓶颈：** 智能手机与嵌入式系统把运动传感器默认采样率压到 5 Hz 以阻断振动窃听，但降采样抹掉细节的同时是否还留下可判读的语义包络，仍缺少系统审计。既有 Watch the Rhythm 工作用暂停节律 Pause Rhythm 与强度节律 Intensity Rhythm 特征加随机森林 Random Forest，在 5 Hz 上做数字与场景推断，却把输入映射为固定点表示，没有为多对一模糊设置专门的不确定性反馈。论文用近邻错配率 ENN 与邻域标签熵 EH 量化这种模糊，原文表 1 显示 6 组任务在 5 Hz 的两项指标均高于 20 Hz，说明同一 5 Hz 观测常对应多个原始标签。若无守卫校正，分类器会在证据不足时给出过度自信的错误标签，这是本文要解决的根因。

**核心思路与方法架构：** 与最接近的随机森林基线相比，Q-MUSE 的增量是保留经典专家判断，再用量子测量不确定性做验证后校正，而非替换特征或分类器本身。单条 3 s 窗口在 5 Hz 下为三轴加速度 15 × 3 观测，音频包络迹在算法中记为 15 个值而附录中记为 16 个值，原文如此报告，系统先经抗混叠滤波与降采样，再从 80 个物理特征或 518 个包络特征中经训练集互信息筛选出 20 个特征 X20 与 5 个特征 X5。5 个特征经标准化与有界旋转角 \(\theta_j = \pi \tanh(\tilde{x}_j/2)\) 编码进双层五量子比特电路，经可学习缩放偏置、\(R_y\) 与 \(R_z\) 旋转及方向相反的 CNOT 环产生纠缠态 \(|\psi(\boldsymbol{\theta})\rangle\)，再输出 31 维测量向量，其中包含玻恩熵 \(H_B\) 与单比特混合度 \(m_j\) 构成的测量不确定性 \(u_M\)。手动塔把 20 维特征映射为 16 维表示，测量塔把 31 维测量映射为另一 16 维表示，两者拼接后经证据狄利克雷头 Evidential Dirichlet head 得到类别证据与证据空缺 \(u_E\)，并以 \((u_E+u_M)/2\) 作为联合不确定性。参数与预算匹配的经典对照 C-core 与验证集冻结的控制器只在验证支持不少于 2 例且不确定性越过阈值的不一致类别对上才用次级专家替换锚点，否则保留锚点，测试前全部冻结。

**关键实验与核心代价：** 在参与者或说话人无关的固定划分上，HARSense 的 Top-1 准确率从随机森林基线的 91.89% 提高到 Q-MUSE 的 97.30%，HTAD 从卷积网络基线的 48.81% 提高到 60.48%，TAPS 性别从逻辑回归基线的 72.09% 提高到 85.50%，均明确高于同表可比基线。口语内容上 AudioMNIST 数字从 47.15% 的随机森林基线提高到 47.20%，Speech Commands 从 46.11% 的卷积基线提高到 46.33%，幅度微弱但方向仍为高于，TAPS 说话人与卷积网络并列为 47.50%。在 AudioMNIST 数字的 5 Hz 对比中，Q-MUSE 的 47.20% 高于 Watch the Rhythm 暂停与强度特征加随机森林的 34.19%，在 50 Hz 与 200 Hz 上也分别报告为 71.06% 与 85.29%，均高于对照的 57.91% 与 78.92%。代价侧独立仿真显示单窗口中位延迟为 10.86 ms 至 17.24 ms，毛能量为 1.456 J 至 2.285 J，而独立 Q-core 能耗约为 C-core 的 4.28 倍至 4.63 倍，且高准确率并不保证校准，例如 TAPS 性别准确率为 85.50% 但错误检测 AUROC 仅为 0.430。论文未提供可核对的人工听测 MOS 与神经代理 UTMOS 或 DNSMOS 对比，因任务为分类审计而非波形生成，原文也未声称听感优势。

**适用边界与深读导览：** 上述结论仅在离线推断、固定划分与经典状态向量仿真下成立，不涉及在线分割、跨设备迁移、转录重建与量子硬件加速，EmoWear 效价仅为单参与者内试次划分，二值性别标签沿用数据集元数据，不支持人群级推断。2 比特量化与高斯噪声可压低部分泄露但残留依然明显，防御需结合量化、滤波、访问控制与重训练攻击者评估，而非仅靠降采样。需深究旋转编码与纠缠测量细节可查阅方法概述和架构中的五比特电路与双塔融合，需核对跨采样率、噪声、互补性与防御全貌可查阅实验结果中的主表、防御表与附录 B 的平衡准确率汇总，主表 Top-1 与概率汇总表 Top-1 口径不同，不可直接比较。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 5 Hz 传感器为何仍会泄露语义与多对一映射带来的不确定性

在智能手机与嵌入式系统中, 运动传感器与加速度计曾被用作侧信道载体, 语音振动可被加速度计捕获并还原出语音相关信息. 为阻断此类窃听, 安卓 12 把运动传感器限制在 200 Hz, 应用如需更高采样须显式声明高采样权限, 厂商还可进一步降低默认档位. 原文列出常用四档约为 5 Hz, 15 Hz, 50 Hz 与 100 Hz 至 200 Hz. 已有工作 Watch the Rhythm 首次表明即使降至 5 Hz, 攻击者仍能做数字分类与场景识别等语义推断. 该工作使用随机森林结合暂停节律与强度节律特征检测包络, 但未处理极低采样下的不确定性, 未做系统的特征排序, 也未在活动与情感等非语音任务上验证泛化性.

为建立降采样后保留何种信息的直觉, 先看同一段加速度在 200 Hz, 50 Hz 与 5 Hz 下的波形与频谱对照. 阅读时注意横轴时间范围, 纵轴传感器单位与频谱频率上限的差异, 该对照经过抗混叠低通滤波, 可直接回答 5 Hz 是只剩噪声还是仍有可利用的粗结构.

[![原论文 Figure 1.：5 Hz retains the segment’s coarse level, direction changes, and low-frequency energy pattern.](https://arxiv.org/html/2612.07711v1/figures/waveform_spectrogram_features_bold_axes.png)](https://arxiv.org/html/2612.07711v1/figures/waveform_spectrogram_features_bold_axes.png)

*论文图 1：同一段加速度在 200 Hz, 50 Hz 与 5 Hz 下的波形与频谱对照（原论文 Figure 1）。*

原图上排为同一段 HARSense 加速度计 z 轴数据, 左为 200 Hz 插值波形, 中为 50 Hz 实测波形, 均为蓝色连续曲线, 横轴为时间 0 秒至 3 秒, 纵轴为传感器单位. 右为 5 Hz 保留样本, 红色火柴梗加圆点, 幅度明显偏置. 下排为对应频谱图, 横轴为时间, 纵轴为频率, 前两列为 0 Hz 至 25 Hz, 右列仅为 0 Hz 至 2.5 Hz. 5 Hz 数据无法表示 2.5 Hz 以上能量, 也无法恢复 50 Hz 与 200 Hz 中的尖锐起伏, 但仍保留整段的粗电平, 包络起伏, 方向变化与低频能量分布. 这正是安全问题的起点, 多个不同的高速信号在 5 Hz 下看起来几乎相同, 形成多对一映射, 带来标签歧义与信息损失.

为度量这种标签歧义随采样率的变化, 原文引入最近邻失配率与邻域标签熵两个指标. 下表对比 5 Hz 与 20 Hz 在 6 个任务上的取值, 箭头向下表示数值越小越好, 可直接读出每一行在低采样下是否更模糊.

| Task | ENN at 5 Hz ↓ | ENN at 20 Hz ↓ | EH at 5 Hz↓ | EH at 20 Hz↓ |
| --- | --- | --- | --- | --- |
| HARSense | 27.03 | 24.32 | 20.44 | 16.59 |
| HTAD | 72.68 | 65.78 | 29.40 | 23.05 |
| AudioMNIST digit | 69.15 | 64.00 | 42.21 | 38.23 |
| AudioMNIST speaker | 64.50 | 61.90 | 41.69 | 40.26 |
| AudioMNIST gender | 40.20 | 39.50 | 57.71 | 53.48 |
| TAPS speaker | 67.50 | 63.00 | 40.97 | 38.89 |

表中最近邻失配率指测试样本与最近训练邻居标签不一致的百分比, 邻域标签熵指 5 个近邻标签分布的归一化熵再平均, 数值越大表示局部标签越杂. 六行任务的失配率与标签熵在 5 Hz 下均高于 20 Hz, 例如 HARSense 为 27.03% 相比 24.32% 与 20.44% 相比 16.59%, HTAD 为 72.68% 相比 65.78% 与 29.40% 相比 23.05%, 音频数字与说话人等任务亦同向. 威胁模型假定不可信应用只能看到 5 Hz 运动, 喉部振动或麦克风包络, 不重建原始波形, 只做活动, 内容, 闭集身份, 性别与情感效价的语义推断, 攻击者可离线训练但不能触碰预留标签, 不能改划分, 也不能在受害者身上微调.

### Q-MUSE 六阶段审计流程与双路径特征漏斗总览

Q-MUSE 把审计组织为 6 个阶段, 依次为采集暴露的传感器流, 抗混叠滤波并降采样至 5 Hz, 提取确定性特征, 仅用训练集做特征选择, 用量子测量变换 5 维特征并与 20 维经典路径融合, 最后输出类别概率与不确定性. 加速度路径针对 HARSense, HTAD 与 EmoWear, 从 3 秒非重叠窗提取 80 个物理特征, 包括轴统计 36 个, 幅值 12 个, 动力学 12 个, 交叉耦合 8 个与粗节律 12 个, 再按固定配额选出 20 个. 音频包络路径针对 AudioMNIST, TAPS 与 Speech Commands, 先求希尔伯特包络并重采样至 5 Hz, 从低速率包络构造 518 个特征, 包括直接轨迹 16 个, 插值 80 个, 调制图 240 个, 节律 26 个与高级描述 156 个, 再按互信息逐级压缩为 80 个, 20 个与 5 个.

下图为全文架构总览, 建议沿从左到右的四栏阅读数据如何分流, 在何处汇合, 控制器又在何时冻结. 第一栏注意两条路径的漏斗数字差异, 第三栏注意手工塔与测量塔的维度对称, 第四栏注意验证与测试的冻结边界.

[![原论文 Figure 3.：Q-MUSE overall architecture; classical experts, a dual-tower Q-core, C-core, and Q-MUSE controller.](https://arxiv.org/html/2612.07711v1/q_muse_overall_pipeline_v13.svg)](https://arxiv.org/html/2612.07711v1/q_muse_overall_pipeline_v13.svg)

*论文图 3：Q-MUSE 四栏架构总览与双塔融合及验证控制器流程（原论文 Figure 3）。*

原图分为四栏. 第一栏区分加速度路径与音频包络路径, 分别标注 80 到 20 到 5 与 518 到 80 到 20 到 5 的漏斗. 第二栏为任务接口, 强调一次只做一个任务, 特征选择只用训练数据, 输出公共的 20 维与 5 维接口. 第三栏为双塔量子核, 手工塔把 20 维经 20 到 32 到 16 的前馈分支变为 16 维手工表示, 测量路由把 5 维经角度编码送入五量子比特双层电路, 得到 31 个期望值再投影为 16 维测量表示, 两者拼接为 32 维送入证据头. 下方为参数量与训练预算完全匹配的经典对照核, 仅把量子电路换成 40 参数经典映射. 第四栏为仅用验证集拟合的控制器, 在测试前冻结, 输出预测标签, 前列概率与不确定性分数.

以 HARSense 为例, 3 秒窗在 5 Hz 下为 15 点乘 3 轴, 经物理提取得到 80 维, 筛选保留 20 维, 其中 z 最小值, z 加加速度均值绝对值, 幅值范围, z 四分位与幅值标准差等 5 维送入 5 个量子比特. 量子电路输出 31 维测量坐标, 经测量塔变为 16 维, 与手工塔 16 维融合. 经典专家直接用 20 维或原始 5 Hz 序列, 控制器只用冻结的验证集概率与不确定性决定保留经典专家还是切换到量子核, 测试标签只用于计分, 不参与选择.

### 五量子比特测量塔如何把不确定性转成守卫修正

#### 角度编码与双层重上传电路

编码阶段的计算目标是把第 j 个入选特征的原始值变为有界旋转角. 记训练均值与标准差标准化后的值为波浪线变量, 可学习缩放与偏置分别记为 s 与 b, 旋转角记为 theta, 层内附加相位记为 phi. 双层数据重上传意味着同一组 theta 在两层中被不同的缩放再次使用, 层间再用环形受控非门耦合不同量子比特的编码特征. 下式为第一步的有界非线性压缩.

\[\theta_{j}=\pi\tanh(\tilde{x}_{j}/2),\qquad j\in\{1,\ldots,5\}.\]

该式用双曲正切把无界标准化值压缩到负一到一, 再乘以圆周率得到负圆周率到圆周率的旋转角. 当输入接近零时近似线性, 保留小扰动的相对大小, 当输入绝对值很大时趋于饱和, 避免异常大特征主导旋转. 标准化保证不同量纲的加速度统计与包络描述子在同一尺度进入电路, 饱和则限制了离群窗的影响. 得到的 theta 直接驱动后续 Ry 与 Rz 门, 进而决定五量子比特态在 32 个基态上的概率分布, 最终影响玻恩熵与混合度的取值, 并经测量塔进入融合头参与梯度更新.

#### 玻恩熵不确定性与守卫修正门

电路阶段的计算目标是从量子态直接读出与输入有关的测量不确定性. 记基态概率为 p, 单量子比特约化布洛赫向量长度导出混合度 m, 归一化玻恩熵记为 HB, 融合后的测量不确定性记为 uM, 证据缺失导致的不确定性记为 uE. 电路为两层结构, 每层先做带缩放的 Ry 与 Rz 旋转, 再做环形受控非门, 两层环方向相反以减少顺序偏置, 重复旋转与纠缠带来非线性与跨特征交互. 下式给出混合度, 熵与融合不确定性的定义.

\[\begin{aligned} \displaystyle m_{j}=\tfrac{1}{2}(1-\|\boldsymbol{r}_{j}\|_{2}^{2}),\,\,H_{B} \displaystyle=-\frac{\sum_{z\in\{0,1\}^{5}}p_{z}\log p_{z}}{\log 2^{5}}, \\ \displaystyle u_{M} \displaystyle=\tfrac{1}{2}H_{B}+\tfrac{1}{5}\sum_{j=1}^{5}m_{j}. \end{aligned}\]

HB 度量 32 个基态概率的分散程度, 当概率集中于一个基态时接近零, 当均匀摊开时接近一, 对应 5 Hz 观测在多对一映射下的模糊程度. m 反映第 j 个量子比特与其他比特的纠缠关联, 完全纯态时为零, 最大混合时为二分之一. uM 取二分之一 HB 加上 5 个 m 的平均, 把全局分散与局部分混合折中为标量. 该标量与证据头的 uE 含义不同, uE 表示缺乏类别证据, uM 表示测量分布本身的铺展, 两者平均为组合不确定性, 既进入证据头的校准, 也作为控制器的切换依据, 经验证集选择的阈值影响最终保留或修正的验证外决策.

控制器的计算目标是在不重训任何专家的前提下, 只用冻结的验证集概率决定是否用次级专家修正主专家. 记主专家为 a, 次级专家为 b, 在验证样本上的预测类别为帽 y, 不确定性阈值为 tau, 方向为小于等于或大于, 分歧类别对为 ca 与 cb. 搜索只在验证预测与标签上进行, 且要求至少两个验证样本支撑, 保留主专家恒为候选. 下式为守卫门.

\[g_{i}=\mathbf{1}\!\left[\widehat{y}_{a,i}=c_{a},\,\widehat{y}_{b,i}=c_{b}\right]\mathbf{1}\!\left[u_{M,i}\,\diamond\,\tau\right],\diamond\in\{\leq,>\},\]

该示性函数仅当 2 个条件同时成立才为一, 一是两专家给出验证阶段选定的分歧类别对, 二是当前样本的测量不确定性落在阈值的指定一侧. 若阈值极低或极高, 门几乎恒开或恒关, 分别退化为总是修正或总是保留, 验证选择会避开这两种平凡解. 当验证样本少于 100 时只允许一个守卫修正, 否则改用拼接对数概率与不确定性量的多项逻辑回归做融合. 以 HARSense 为例, 若随机森林判为走路而量子核判为上楼且报告高不确定, 而验证显示高不确定下的此类分歧确能纠错, 测试时同类分歧即被切换, 否则保留原判, 规则在测试前冻结.

### 九任务主榜显示的泄露规模与校准代价

#### 主榜准确率与概率质量

评测采用划分安全流程, 训练集决定特征选择并拟合经典专家, 量子核与经典对照核, 验证集做检查点选择, 校准与控制器拟合, 所有部件在测试前冻结. 主结果用种子 42, 另做 10 种子稳定性试验但固定划分与特征. HARSense 按被试划分, 训练 191 个窗, 验证 48 个, 测试 37 个, HTAD 按用户划分, AudioMNIST 数字按说话人划分, 说话人按重复划分, TAPS 说话人按句子划分, 命令词按官方说话人哈希划分, EmoWear 按刺激试验划分. 量子核与对照核容量匹配为 2,968 加 33 乘类别数, 优化器, 批大小与损失完全相同. 指标中首位准确率, 宏平均 F1 与错误检测面积越大越好, 负对数似然与期望校准误差越小越好.

下表为身体活动与情感效价在固定划分下的首位准确率, 对比随机森林, 卷积网络, 逻辑回归, 多层感知机与完整 Q-MUSE. 阅读时注意每列箭头向上表示越大越好, 重点看 Q-MUSE 是否在三行中均居首以及领先幅度在小样本与大样本任务上的差异.

| Task | RF ↑ | CNN ↑ | LR ↑ | MLP ↑ | Q-MUSE ↑ |
| --- | --- | --- | --- | --- | --- |
| HARSense | 91.89 | 45.95 | 81.08 | 72.97 | 97.30 |
| HTAD | 33.42 | 48.81 | 38.73 | 32.96 | 60.48 |
| EmoWear valence | 47.54 | 46.61 | 46.72 | 46.71 | 48.36 |

表中 HARSense 上 Q-MUSE 达 97.30%, 高于随机森林 91.89%, 逻辑回归 81.08% 与多层感知机 72.97%, HTAD 上达 60.48%, 高于卷积网络 48.81% 与其他基线, EmoWear 效价达 48.36%, 略高于 46% 至 47% 区间的基线. 原文完整 Table 6 (本精简表未列出) 报告语音内容结果为音频数字 47.20% 与命令词 46.33%, 均居首位. 原文完整 Table 7 (本精简表未列出) 报告说话人与性别结果为音频说话人 41.90%, 音频性别 65.90%, 喉部说话人 47.50% 与喉部性别 85.50%, 亦居首位. 需注意原文 Table 12 (本精简表未列出) 中部分任务的首位准确率与上述主榜数值不一致, 例如音频数字记为 42.10% 而非 47.20%, 原文如此报告, 存在字面出入, 原文未解释. 10 种子试验显示 HARSense 上 Q-MUSE 为 97.30% 加减 0.03%, 波动远小于基线, HTAD 上为 60.48% 加减 1.32%, 仍居首位. 概率质量上高准确率不保证校准, HARSense 错误检测面积达 0.917 而 TAPS 性别仅 0.430, EmoWear 负对数似然达 6.458, 说明泄露存在但可靠性随任务而变.

#### 与已有方法的同条件对比及类别细节

下表在 AudioMNIST 上用暂停与强度节律特征复现已有方法, 对比 5 Hz, 50 Hz 与 200 Hz 三档采样. 阅读时注意三列均为首位准确率且越大越好, 重点看同采样下 Q-MUSE 相对已有方法的增量是否随采样率保持.

| Model | 5 Hz ↑ | 50 Hz ↑ | 200 Hz ↑ |
| --- | --- | --- | --- |
| Watch the Rhythm | 34.19 | 57.91 | 78.92 |
| Q-MUSE | 47.20 | 71.06 | 85.29 |

Q-MUSE 在 5 Hz 下为 47.20%, 高于已有方法的 34.19%, 在 50 Hz 下为 71.06% 相比 57.91%, 在 200 Hz 下为 85.29% 相比 78.92%. 这表明在相同特征起点下, 不确定性反馈带来了一致增益, 且采样率越高绝对准确率越高. 不同采样率的留一被试试验亦显示 HARSense 从 1 Hz 的 75.55% 升至 20 Hz 的 91.92%, HTAD 从 55.78% 升至 60.29%, 1 Hz 仍具可辨信息, 但提升并非严格单调.

为看错误集中在哪些类别, 下图给出九任务的行归一化混淆矩阵, 对角越深表示该类召回越高. 阅读时先看每块的行列标签与右侧 0 至 1 色条, 再看对角亮块与偏离对角的亮点, 特别注意小样本类别与易混活动对.

[![原论文 Figure 4.：Class-specific prediction performance across the nine evaluation tasks.Grid of row-normalized…](https://arxiv.org/html/2612.07711v1/figures/q_muse_confusion_matrices_large_fonts_v2.png)](https://arxiv.org/html/2612.07711v1/figures/q_muse_confusion_matrices_large_fonts_v2.png)

*论文图 4：九任务行归一化混淆矩阵与类别召回分布（原论文 Figure 4）。*

原图上排五块为 HARSense, HTAD, 音频数字, 音频说话人与音频性别, 下排四块为喉部说话人, 喉部性别, 命令词与情感效价, 右侧色条为行归一化召回. HARSense 近乎对角, 仅下楼类为 50% 与 50% 分摊到跑步, 其余 5 类均为 100%. HTAD 混淆明显, 吃薯片类 45% 误为刷牙, 洗手类仅 41% 正确并有 31% 误为看电视. 音频数字与说话人矩阵整体偏浅且分散, 说明 10 类间误差摊开. 性别二分类更易读, 喉部性别对角为女性 98% 与男性 73%, 音频性别为女性 59% 与男性 29% 伴随交叉误判. 命令词中上类达 73%, 下类达 61%, 其余类在 26% 至 49% 间. 情感效价中负类达 88%, 中性类仅 7% 正确而 59% 误为负类, 正类为 51%. 附录的每类最小中位最大召回进一步点出最弱类, 例如 HTAD 拖地仅 1.9%, 喉部说话人有 0% 类, 中性效价仅 7.3%.

### 冻结表示的噪声容忍度与源端防御的隐私效用表现

#### 单路输入消融与精度扰动

需区分完整 Q-MUSE 与冻结的量子核单体, 后者只测表示本身的敏感性, 不代表可部署策略. 噪声试验在特征空间加高斯扰动, 信噪比定义为表示能量与噪声能量比值的对数, 从 20 dB 扫到 80 dB, 模型与手工路径均冻结, 只看精度是否漂移. 精度试验则对 5 路标准化输入做保留小数或加均匀随机扰动, 量化试验把输入裁剪到训练集 1 至 99 百分位再做 2 至 8 比特均匀量化.

下图为逐个移除 5 个电路输入时的准确率损失热图, 正值表示移除后变差, 负值表示反而变好, 颜色越红损失越大, 越蓝增益越大. 阅读时横看各任务依赖哪一路, 纵看同一路在不同任务上的作用是否一致, 特别注意深红与深蓝两个极端格.

[![原论文 Figure 6.：Frozen circuit-input ablation across tasks.](https://arxiv.org/html/2612.07711v1/figures/q_muse_ablation_heatmap_large_fonts.png)](https://arxiv.org/html/2612.07711v1/figures/q_muse_ablation_heatmap_large_fonts.png)

*论文图 6：逐路移除电路输入时的准确率损失热图（原论文 Figure 6）。*

原图横轴为移除的第 1 至第 5 路输入, 纵轴为九任务, 右侧色条为百分点. 喉部说话人移除第 1 路损失达 19.0 个百分点, 为全场峰值, 音频数字移除第 3 路损失 8.4 个百分点, 音频性别移除第 5 路损失 8.9 个百分点, 命令词移除第 1 路损失 6.6 个百分点, HTAD 第 5 路损失 5.6 个百分点. 亦存在例外, 喉部性别移除第 4 路为负 21.5 个百分点, 表示移除后反而提升, HARSense 移除后两路亦为负值, 故不能说全面变差. 原文 Table 15 与 Table 16 (本精简表未列出) 显示保留 2 位小数与 3 位小数几乎无变化, 半宽 0.5 的强随机扰动才使音频说话人从 35.50% 跌至 28.92%. 原文 Figure 7 (本文未展示) 的 2 至 8 比特量化显示喉部说话人与情感任务在 4 比特恢复, 音频说话人需 8 比特回到 35.50%.

#### 源端量化与噪声防御

下表为在参与者维度重训攻击者后的源端防御结果, 泄露为细粒度活动准确率的参与者均值加减标准差, 效用为粗运动准确率, 两者越大越好但含义相反. 阅读时注意无防御行提供基准, 再看 8 比特, 4 比特, 2 比特的单调性与高斯噪声三档的变化是否单调.

| Defense | HARSense leak. | HARSense util. | HTAD leak. | HTAD util. |
| --- | --- | --- | --- | --- |
| None | 83.39 ± 13.99 | 100.00 | 59.89 ± 8.69 | 85.91 |
| Quantize 8-bit | 82.87 ± 15.36 | 100.00 | 59.44 ± 8.85 | 85.73 |
| Quantize 4-bit | 77.82 ± 13.11 | 97.10 | 57.96 ± 7.46 | 83.00 |
| Quantize 2-bit | 69.49 ± 17.40 | 96.28 | 48.36 ± 4.88 | 78.99 |
| Noise 0.05 SD | 79.36 ± 15.18 | 100.00 | 54.62 ± 3.88 | 85.40 |
| Noise 0.10 SD | 80.31 ± 15.27 | 99.32 | 56.16 ± 2.63 | 84.74 |
| Noise 0.25 SD | 78.50 ± 13.74 | 94.78 | 53.04 ± 1.84 | 82.87 |

无防御时 HARSense 泄露为 83.39% 加减 13.99% 且粗运动效用为 100.00%, HTAD 泄露为 59.89% 加减 8.69% 且效用为 85.91%. 8 比特量化几乎无影响, 2 比特量化把泄露降至 69.49% 与 48.36%, 代价是效用降至 96.28% 与 78.99%. 高斯噪声效果小且非单调, 0.25 倍标准差噪声下泄露为 78.50% 与 53.04%. 这说明仅靠降采样不能保证隐私, 需结合量化, 滤波与访问控制, 并针对重训后的自适应攻击评估. 附录新一轮九任务平衡准确率试验原文 Table 19 至 Table 22 (本精简表未列出) 显示量子映射仅在喉部与命令词任务上居首, 汇总区间多含零, 且经典树模型在汇总上仍领先, 故不支持一般性量子优势断言.

### 假设边界复现核对与工程选型建议

结论成立依赖多项边界. 所有量子电路输出来自复数状态向量仿真, 未度量真实硬件运行时间, 能耗与加速比, 不得引申为硬件优势. 评估只做离线推断, 不含在线切分, 跨设备迁移, 转写与重建. 多数任务为闭集分类, 身份按重复或句子划分而非按身份划分, EmoWear 实为单名被试内的 38 个刺激试验而非 38 名说话人, 性别标签继承自数据集元数据, 不代表性别多样性, 不得用于就业, 健康, 门禁或身份核验等高风险决策. 高准确率任务亦可能校准差, 低准确率任务仍有残余泄露.

复现须严格保持冻结顺序, 训练定特征, 验证定阈值与融合权重, 测试只计分. 主结果用种子 42, 附录给出 10 种子与留一被试等账本文件, 容量与预算表列出两核均为 2,968 加 33 乘类别数, 优化器为 AdamW, 批 64, 学习率 5 乘 10 的负 4 次方. 附录提及 Zenodo 代码库与两条主命令, 本次未收到经确认可用的作者资源, 故不做可用性断言. 原文说明其中两套语音集经三星手机加速度计以约 60 dB 声压重采, 其余为原始加速度采集, 本文亦不做可达性断言.

工程上不应把低采样当作隐私保证. 若需保留粗运动功能, 可考虑 2 比特量化配合小噪声并做参与者维度重训评估, 注意 1 比特虽进一步降泄露但效用与公平性需另测, 且附录显示 3 比特有时差于 2 比特, 噪声有时反升泄露. 部署应叠加源端滤波, 最小化采集, 本地聚合与访问控制, 对每种防御都重训攻击者并报告均值加减标准差与区间. 由于无试听页, 无法做听感对照, 应以混淆矩阵与每类最小召回补足首位准确率的盲区, 优先保障最弱类的可用性与安全性.

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 5 Hz 主评估另含 1 Hz 至 200 Hz 对比, 物理窗 3 秒非重叠 15 点乘 3 轴, 音频包络轨迹 16 点序列, 喉部通道 8 kHz 源经包络降采样, 抗混叠低通后处理, 五路电路输入经 1 至 99 百分位裁剪做 2 至 8 比特量化, 噪声以 20 dB 至 80 dB 表示域信噪比
- **训练与评测数据**：六语料九任务 HARSense 276 个窗训练 191 个验证 48 个测试 37 个按被试划分, HTAD 1,098 个窗 352 个 369 个 377 个按用户划分, AudioMNIST 数字 10,000 个按说话人划分说话人 5,000 个按重复划分性别 5,000 个按说话人划分, TAPS 1,000 句按句子或说话人划分, Speech Commands 6,000 个按官方说话人哈希划分, EmoWear 758 个窗按刺激试验划分, 含英语与韩语
- **算力与训练耗时**：AMD Ryzen 9 7950X3D 16 核 32 线程 95.1 GiB 内存 Python 3.11.17 PyTorch 2.5.1 CUDA 12.4 scikit-learn 1.5.2 XGBoost 3.2.0 以 FP32 神经计算与 complex64 状态向量仿真运行无量子硬件
- **核心超参数与配置**：AdamW 批 64 学习率 0.0005 权重衰减 0.0001 丢弃 0.15 梯度范数裁剪 1.0 至多 45 轮验证负对数似然耐心 8 容差 0.000001 期望狄利克雷交叉熵加 0.01 权重退火, 两核同为 2,968 加 33 乘类别数, 控制器小验证用单守卫门大验证用三折多项回归
- **推理速度与部署开销**：任务均值中位延迟 10.86 ms 至 17.24 ms 均值 95 分位延迟 13.39 ms 至 20.66 ms 单窗总能耗估计 1.456 J 至 2.285 J 独立量子核约为经典对照核 4.28 倍至 4.63 倍批 32 吞吐 989 窗每秒至 2,249 窗每秒
- **开源产物与协议状态**：原文未给出经确认可直接运行的公开代码权重与数据下载, 附录描述的归档结构与训练命令在本次证据中未获可用确认, 不视为已公开, 评测依赖公开语料与固定划分账本
- **附录与补充材料要点**：附录给出 80 与 518 维特征字典与索引映射, 容量预算与训练协议, 九任务划分与分组标识, 逐类最小中位最大召回, 冻结精度扰动与自适应防御补充试验, 伦理边界强调闭集单被试与继承性别标签不得用于高风险决策

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.07711v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在9个固定参与者或说话人无关划分上对比4类基线，HARSense从91.89%提升至97.30%等三项提升明显且附带Watch the Rhythm跨采样率对照。

- 核心优势：采用参数与预算完全匹配的C-core对照与验证集冻结控制器，训练与推断严格分离且标准化均值方差仅用训练集估计。

- 核心优势：提供冻结Q-core五输入留一消融与十种子稳定性及重训练自适应防御，量化单特征最高19个百分点损失与任务依赖性。

- 主要短板：主表Top-1与表12概率汇总Top-1在多个任务上相差5至22个百分点且算法记15值与附录记16值矛盾原文未解释。

- 主要短板：高准确率不保证校准与单调收益，TAPS性别85.50%但错误检测AUROC仅0.430且最佳单比特以52.00%反超完整32.00%。

- 主要短板：控制器在验证例数不足100时仅凭不少于2例支持学习阈值门且附录B新协议pooled汇总区间包含零泛化受限。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
