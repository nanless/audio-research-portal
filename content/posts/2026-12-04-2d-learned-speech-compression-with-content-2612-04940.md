---
title: "2D Learned Speech Compression with Content-Adaptive Time-Frequency Modeling"
date: 2026-12-04
draft: false
tags: [语音编码, 神经编解码与离散单元, 状态空间模型, 时频分析]
categories: [论文速递]
description: "针对一维序列编码难以兼顾频率结构与多采样率复用的问题， CA2D 把复数短时傅里叶变换谱建模为二维时频场并复用学习型图像压缩与内容自适应排序，在仅 69M 参数下以约 800 bps 实现可比 1 kbps 级基线的主客观质量并以约 789 bps 逼近 6,000 bps 全频带基线，代价是统一模型仍按率失真折中点分别训练且未验证通用音频与流式实时部署。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.04940"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "二维时频场如何实现统一多采样率的极低码率语音压缩"
paper_digest_original_title: "2D Learned Speech Compression with Content-Adaptive Time-Frequency Modeling"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.04940v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.04940v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.04940v1.pdf"
paper_digest_primary_task: "语音编码"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-coding","label":"语音编码"},{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"method","id":"method.time-frequency","label":"时频分析"}]
paper_digest_primary_method: "神经编解码与离散单元"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对一维序列编码难以兼顾频率结构与多采样率复用的问题， CA2D 把复数短时傅里叶变换谱建模为二维时频场并复用学习型图像压缩与内容自适应排序，在仅 69M 参数下以约 800 bps 实现可比 1 kbps 级基线的主客观质量并以约 789 bps 逼近 6,000 bps 全频带基线，代价是统一模型仍按率失真折中点分别训练且未验证通用音频与流式实时部署。"
paper_digest_reader_sections: [{"heading":"一维序列建模为何在多采样率与极低码率下受限","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把语音看作时频场的二维压缩框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"内容自适应排序与可靠熵跳过如何省码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练与率失真目标如何组织","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多采样率与多时长的客观与主观证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"熵跳过与排序策略的消融诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["School of Information Science and Electronic Engineering, Shanghai Jiao Tong University"],"name":"Yuhan Liu"},{"affiliations":["School of Information Science and Electronic Engineering, Shanghai Jiao Tong University"],"name":"Jun Xu"},{"affiliations":["School of Information Science and Electronic Engineering, Shanghai Jiao Tong University"],"name":"Fengxi Zhang"},{"affiliations":["School of Information Science and Electronic Engineering, Shanghai Jiao Tong University"],"name":"Zhengxue Cheng"},{"affiliations":["School of Information Science and Electronic Engineering, Shanghai Jiao Tong University"],"name":"Li Song"}]
paper_digest_abstract_sha256: "1e665ed86efbcd361d1d4cce912c7b35e81d12f0c71b1caa60d86926435ab2fb"
paper_digest_sidecars: {"citation.bib":{"sha256":"20dc14f13be2dda64cd90f7de3a90014843324afd101b425d7146d4d49e5d696","url":"/audio-research-portal/client/papers/2026-12-04/2612-04940/citation.bib"},"citation.json":{"sha256":"e8ae95e3572b10aaf6020460a875e996b87aafceb0bfe30313fc58a4333ae086","url":"/audio-research-portal/client/papers/2026-12-04/2612-04940/citation.json"},"citation.ris":{"sha256":"bf0eef1a000b30074772ba60fc7aa89ef4c503fd21fa003d85f4752ebf2c1517","url":"/audio-research-portal/client/papers/2026-12-04/2612-04940/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"92010be90523cde869d190fd497d436fd3a5cd7e4d129f442a08891007335d42","url":"/audio-research-portal/client/papers/2026-12-04/2612-04940/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "340133a689006745e9835bec7010aa699bcf061dc38c407b3dd42a7629079d73"
paper_digest_api_reader_plan_sha256: "4cbeb74b57fbcaa12f32f73e9d48d7c244a4eb19dd8d7f424ca1a831fafeb36c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0705304c80d3e2716af52ac6076982e251fb244f571b40dd7775ae3cccae2908"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "100ac2b0943532b2da535f9157831b0784b31649941a0d59173672d5534f6583"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e4309cffdcf127d89bb10bb77fedc3213939873306918bb00ee3f38f916d875b"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ecadc524a6778405a74b9c2ae70cbcf87496a1ff2e9138216ab1b2d3e7f4da98"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 二维时频场如何实现统一多采样率的极低码率语音压缩

> 英文题目：*[2D Learned Speech Compression with Content-Adaptive Time-Frequency Modeling](https://arxiv.org/abs/2612.04940v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.9/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yuhan Liu：School of Information Science and Electronic Engineering, Shanghai Jiao Tong University
- Jun Xu：School of Information Science and Electronic Engineering, Shanghai Jiao Tong University
- Fengxi Zhang：School of Information Science and Electronic Engineering, Shanghai Jiao Tong University
- Zhengxue Cheng：School of Information Science and Electronic Engineering, Shanghai Jiao Tong University
- Li Song：School of Information Science and Electronic Engineering, Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 现有神经音频编解码器多把语音表示为一维时序隐序列，输入为某一采样率下的波形，输出为重建波形与码流，频率被折叠进表示维度而非保留为独立空间轴。该路线存在两处失效因果，一是采样率变化改变频谱分辨率与波形时序建模的耦合关系，通常需要调整帧率、下采样率或重新训练，二是时频能量分布高度非均匀且频率长度随采样率变化，固定光栅扫描施加人为排序偏置，难以反映内容相关的依赖结构。低码率下基于不确定性的熵跳过进一步带来不可靠的码率估计，论文观察到部分样本出现数倍的码率尖峰。

**核心思路与方法架构：** 与最接近的一维波形基线相比，实质增量是保留可学习变换与高斯超先验熵建模，改动是将复数短时傅里叶变换的三通道场作为二维空间场并直接套用可学习图像压缩范式。波形经 Hann 窗短时傅里叶变换得到 \(X \in \mathbb{R}^{3 \times F \times T}\) 的对数幅度、实部与虚部三通道场，分析变换 \(y = g_a(X)\) 得到隐变量，量化 \(\hat{y} = Q(y)\) 后由熵模型预测每个元素的高斯参数 \((\mu, \sigma)\) 并算术编码，合成变换 \(\hat{X} = g_s(\hat{y})\) 后经逆短时傅里叶变换恢复波形。同一套分析、熵模型与合成参数共享于原生 16 kHz、24 kHz 与 48 kHz，短时傅里叶变换点数与跳长按采样率同比例调整以保持约 31.3 Hz 频间隔与 10 ms 帧间隔，采样率仅改变频率轴分辨率。变换主干采用卷积局部变换加内容自适应 Mamba 块，可训练码本按相似度分组并生成置换 \(\pi_k\) 对隐序列重排，Mamba 处理后再逆置换恢复空间排布。全似然训练始终计算全部位置的似然，跳过仅在构造码流时省略残差，且跳过在基模型收敛后才启用，11 路独立算术流合并为单码流。

**关键实验与核心代价：** 在 8 866 条 LibriTTS 全量 16 kHz 测试集上，69M 参数的 CA2D 在约 0.5 kbps 达到约 2.2 感知语音质量（PESQ，越高越好 ↑）与约 4.0 客观语音质量指标（ViSQOL-S，越高越好 ↑），在约 1 kbps 达到约 2.6 PESQ 与约 4.3 ViSQOL-S。在相近或低 17-20% 码率下，CA2D 在 PESQ、ViSQOL-S 及谱与韵律指标上高于 MagiCodec，并达到或超过 159M 参数、1040 bps 的 BigCodec，832 bps 的 CA2D 在基频指标上超过约 3.6 倍码率的 DAC。在 48 kHz，978 bps 的 CA2D 取得 4.154 音频模式客观质量（ViSQOL-A，越高越好 ↑）与 52.91 综合质量评分（2f-model，越高越好 ↑），高于 3-7.5 kbps 的全部 FlowDec 工作点并接近 6000 bps 的 MDCTCodec。10 人 MUSHRA 主观听测与客观指标方向一致，16 kHz 下 CA2D 以 837.6 bps 取得 92.50 分，高于 BigCodec 的 89.67 分并接近隐参考的 92.42 分，48 kHz 下 789 bps 的 CA2D 取得 93.39 分，高于 6000 bps FlowDec 的 90.25 分。跳过训练在最低码率带来约 0.10 PESQ 增益，约 98% 隐元素被跳过，推理开关跳过仅引起约 1% 码率变化，多流合并将固定开销从约 138 bps 降至约 3.14 bps。

**适用边界与深读导览：** 结论成立前提是语音域内离线重建，训练仅用 LibriTTS 的 16 kHz 与 24 kHz 及 VCTK 的 48 kHz，每个率失真折中系数对应一个跨采样率共享模型而非跨码率统一模型，评测依赖裁剪至 \(1.28 \times n - 0.01\) s 以适配 128 倍下采样，未覆盖通用音频、噪声混响条件，也未验证实时流式实现。跨采样率的 BigCodec 与 MagiCodec 结果仅为强制编码的压力测试参照，不作为推荐工作点。深究似然梯度解释、置换构造与码流合并可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/datasets/badayvedat/VCTK> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 一维序列建模为何在多采样率与极低码率下受限

神经音频编码长期采用一维时间序列建模，将波形映射为按时间排序的隐表示并结合残差向量量化与对抗训练， SoundStream 、 EnCodec 、 DAC 与 BigCodec 均属这一范式。该范式把频率折叠为表示相关维度而非独立空间轴，时间先验固定了感受野与下采样结构。采样率变化往往需要调整帧率、下采样倍数或重新训练，否则难以复用同一套参数。

频域方法引入变换域表示以改善频率可扩展性， MDCTCodec 、 FreqCodec 、 MelCap 与 UniSRCodec 通过短时傅里叶变换、离散余弦变换或梅尔变换获取谱特征。但多数方法仅把频谱作为输入变换或前端表示，频率轴长度被前端固定并与单一采样率绑定，跨采样率仍需分支或重训。 UniSRCodec 虽使用二维分词器，其频率维度仍不随输入采样率变化，无法把采样率视为分辨率属性。

本文要解决的核心矛盾是极低码率与原生多采样率统一。输入为 16 kHz 、 24 kHz 或 48 kHz 原生波形，输出为每秒数百比特的实际算术编码码流与重建波形，要求同一套分析变换、熵模型与合成变换在无采样率相关分支下工作。评价需兼顾波形、频谱与韵律稳定性，尤其基频轨迹在极低码率下易失真，直接影响感知自然度。

公平比较要求区分客观代理与人工听测。 16 kHz 评价采用 LSD （谱失真）、 MCD （倒谱失真）、 PESQ （感知语音质量）、 ViSQOL-S （语音模式质量）、基频相关与均方根误差、 STOI 与 ESTOI （可懂度），其中 LSD 、 MCD 与基频均方根误差越低越好，其余越高越好。 24 kHz 与 48 kHz 另用高频 LSD 、 ViSQOL-A （音频模式质量）、 PEAQ-ODG 与 2fmodel ，且 ViSQOL-S 与 ViSQOL-A 因评分模型与内部采样率不同不可直接比较。跨采样率强行编码的波形基线仅作压力参考，不视为推荐工作点。

### 把语音看作时频场的二维压缩框架

CA2D 把复数短时傅里叶变换谱视为二维时频空间场。给定采样率为 fs 的波形 x ，先计算复谱并组织为 3 通道场 X ，通道分别为对数幅度、实部与虚部，频率与时间保留为显式空间轴。3 通道是同一复谱的耦合分量，对数幅度突出感知结构，实部与虚部携带相位信息，重建需联合波形、对抗与表示级目标，而非图像式逐点失真。

为使采样率仅改变频率轴分辨率，短时傅里叶变换参数随采样率等比缩放，保持约 31.3 Hz 频率间隔与 10 ms 帧移。下表列出 LSD 、 LSD-HF 与 MCD 评价共用的分窗配置，三档采样率对应不同傅里叶点数与跳长，但物理间隔一致，这是二维建模可共享权重的物理基础。

| Sampling rate | nfft | Window length | Hop length |
| --- | --- | --- | --- |
| 16 kHz | 512 | 512 | 160 |
| 24 kHz | 768 | 768 | 240 |
| 48 kHz | 1536 | 1536 | 480 |

以 1 秒输入为具体例子， 16 kHz 1 秒约 16,000 个采样点，按跳长 160 划分约得 100 帧，频率长度约 256 ，形成 3 通道二维场。 48 kHz 1 秒约 48,000 个采样点，按跳长 480 同样约得 100 帧，频率长度增至约 768 ，时间长度仅与时长有关。这种设计把采样率吸收为频谱分辨率，同一套卷积变换与熵模型可在三档原生速率下复用相同参数。

下图对比一维序列范式与二维时频建模的差异，左侧显示固定长度感受野难以适应采样率变化，中间显示频率轴可扩展而时间分辨率可伸缩，右侧给出统一模型在 3 个采样率下的码率节省与主观偏好结论，阅读时可先看箭头指向的主路径与汇合位置。

[![原论文 Figure 1：From 1D sequence compression to 2D time-frequency learning.](https://arxiv.org/html/2612.04940v1/teasor.png)](https://arxiv.org/html/2612.04940v1/teasor.png)

*论文图 1：一维序列与二维时频建模对比及多采样率统一压缩的码率节省示意（原论文 Figure 1）。*

图中左侧一维范式在 16 kHz 与 24 kHz 下感受野长度固定，采样相关的时域特征需循环建模。中间二维场随采样率沿频率轴扩展， 16 kHz 与 24 kHz 共享低频结构，高频部分自然延伸。右侧条形标注 BigCodec 1040 bps 对 CA2D 837 bps 约下降 20% ， MimiCodec 1100 bps 对 864 bps 约下降 21% ， FlowDec 6000 bps 对 789 bps 约下降 86% ，底部注明单一模型覆盖三档采样率并在听测中更受偏好。

### 内容自适应排序与可靠熵跳过如何省码

时频隐变量具有不对称轴与非均匀能量分布，时间轴描述一维信号演化，频率轴描述频谱且长度随采样率变化，不同频带对感知贡献差异显著。固定光栅扫描施加人为顺序偏置，对所有区域施加相同邻域，难以反映内容相关依赖。内容自适应组织因此按隐变量内容而非固定轴遍历决定顺序，并在频率分辨率变化下保持有效。

具体实现沿用 CMIC 架构，卷积完成局部空间变换，内容自适应 Mamba 块建模长程依赖。对隐表示 Y ，可训练码本按相似度把元素划入内容相关组，分配决定第 k 个 Mamba 块的置换，块内对重排序列处理后再经逆置换恢复空间排布。这种重排使依赖建模跟随特征结构，而非固定频率优先或时间优先遍历。

\[R_{\mathrm{skip}}=-\sum_{n}(1-s_{n})\log_{2}p_{\hat{y}_{n}}(\hat{y}_{n}\mid\mu_{n},\sigma_{n}).\]

该式定义掩码似然下的跳过码率估计， yn 为隐元素， μn 与 σn 为超先验预测的高斯均值与尺度，残差为 yn 减 μn ，当 σn 不大于阈值时省略残差。统计直觉是小尺度表示高置信，可用均值代替传输。极端下若 σn 持续偏小而残差增大，掩码会同时移除该位置的率与似然监督，使均值失去向真值靠拢的梯度，熵模型低估不确定性并在多采样率联合训练中引发数倍码率尖峰，解码端虽无需传输掩码但被迫承受不稳定估计。

\[\frac{\partial[-\log p(y_{n}\mid\mu_{n},\sigma_{n})]}{\partial\mu_{n}}=\frac{\mu_{n}-y_{n}}{\sigma_{n}^{2}},\qquad\frac{\partial[-\log p(y_{n}\mid\mu_{n},\sigma_{n})]}{\partial\sigma_{n}}=\frac{1}{\sigma_{n}}-\frac{(y_{n}-\mu_{n})^{2}}{\sigma_{n}^{3}}.\]

该组偏导揭示条件高斯似然同时监督均值与尺度，对均值的导数为残差除以方差，提供把均值拉向真值的力，对尺度的导数在尺度等于残差绝对值时为零，构成尺度自适应条件。掩码似然一旦屏蔽跳过位置，两项梯度同时缺失，小尺度可在残差增大时存活，造成概率建模与实际传输脱节。下游表现为隐变量与均值边际分布错位，联合密度偏离对角线，残差分布变宽，跳过决策依据的预测不确定性不再可靠。

\[R_{y}=-\sum_{n}\log_{2}p_{\hat{y}_{n}}(\hat{y}_{n}\mid\mu_{n},\sigma_{n}).\]

该式将全似然用于所有位置的率估计，跳过仅在构造实际码流时省略残差并以均值重建，不影响概率模型监督。数学上保持隐变量与均值对齐，极端大残差仍能获得梯度并修正尺度，推理时开启或关闭跳过仅改变约 1% 码率而质量基本不变。工程上另将 CompressAI 中 11 路独立算术流通用的每流 32 比特长度头合并为单流 8 比特头，对 2.55 s 、 16 kHz 片段将约 138 bps 固定开销降至约 3.14 bps ，约占 1 kbps 码流的 13.8% 降为可忽略，且不改动概率模型与自回归依赖。

### 两阶段训练与率失真目标如何组织

训练分两阶段，先在 LibriTTS 上以 16 kHz 预训练 400k 次迭代，为二维分析变换与熵模型提供稳定初值，再在原生 16 kHz 、 24 kHz 与 48 kHz 上联合训练 90k 次迭代。每个训练循环包含各采样率等量小批量并随机排序，低采样率因显存允许更大批量而获得更多样本级曝光，等效对低频施加更大损失权重，参数更新量在各速率间保持可比。同一率失真折中点共用一套参数，不同折中点仍需分别训练。

\[\mathcal{L}=R+\lambda D+\lambda_{\mathrm{ortho}}L_{\mathrm{ortho}},\]

该式为学习型压缩的率失真目标， R 为估计隐码率， D 为重建目标， Lortho 为内容自适应表示的正交正则， λ 与 λortho 控制折中。统计直觉是以比特换失真，正交项约束码本分组不坍缩。极端下 λ 过小会放任码率膨胀， λ 过大会过度压缩并损伤基频与频谱细节。优化时该目标驱动分析变换、熵模型与合成变换联合更新，码率梯度经熵模型回传，失真梯度经合成与判别器回传。

\[D=\lambda_{t}\mathcal{L}_{t}+\lambda_{f}\mathcal{L}_{f}+\lambda_{\mathrm{adv}}\mathcal{L}_{\mathrm{adv}}+\lambda_{\mathrm{feat}}\mathcal{L}_{\mathrm{feat}},\]

该式展开重建目标为时域 L1 、多尺度对数幅度与梅尔谱损失、对抗损失与特征匹配损失的加权和，权重取 1.0 、 1.0 、 1/9 与 100/9 。时域项保波形对齐，频谱项保感知结构，对抗与特征项提升自然度。极端下若对抗权重过高易引入伪影，过低则重建偏平滑。该组合经多尺度短时傅里叶变换判别器适配至目标采样率，为合成变换提供细粒度监督。

熵跳过采用先泛化后跳过策略，待基模型收敛后再微调 30k 次迭代，开启与关闭跳过的两个变体共享相同初值、预算与数据配置，仅跳过开关不同。优化器为 Adam ，生成器与判别器学习率均为 3×10-4 ，动量参数为 0.5 与 0.9 。这种隔离使消融比较只反映跳过训练本身，而非额外微调带来的增益。

### 多采样率与多时长的客观与主观证据

评测协议需先看公平性。 16 kHz 全测试集为 LibriTTS 裁剪后的 8,866 条可变长语音，裁剪至 1.28n － 0.01 s 以兼容最高 128 倍时域下采样，所有模型采用相同裁剪。多采样率与多时长均用 1,000 条固定时长片段，时长覆盖 2.55 s 至 7.67 s 且同源截断。 CA2D 与 ECC 上报实际算术编码长度，其余基线用报告码率。

#### 16 kHz 低码率率失真

下表为依据原文结果句整理的多采样率摘要，码率保留原文 bps 与 kbps 写法，客观栏保留 PESQ 与 ViSQOL-S 、 ViSQOL-A 与 2fmodel ，主观栏保留 MUSHRA 分数，完整多指标曲线见附图与原文附表。

| 采样率 | 码率 | 客观质量 | 主观听测 |
| --- | --- | --- | --- |
| 16 kHz | 837.6 bps | 约 0.5 kbps 处约 2.2 PESQ 和 4.0 ViSQOL-S ，约 1 kbps 处约 2.6 PESQ 和 4.3 ViSQOL-S | 92.50 ，隐藏参考 92.42 ，BigCodec 89.67 |
| 24 kHz | 853.5 bps | 494–1022 bps 范围内低于 1600 bps 的多工作点上多数指标领先 | 91.92 ，MimiCodec 75.22 ，DAC 63.33 |
| 48 kHz | 978 bps ，789 bps | 4.154 ViSQOL-A ，52.91 2fmodel ，接近 6000 bps 的 MDCTCodec | 93.39 ，MDCTCodec 94.53 ，FlowDec 90.25 |

该摘要表明 CA2D 在约 800 bps 量级达到与 1 kbps 级基线相当或更优的质量， 16 kHz 处 837.6 bps 的 92.50 分与隐藏参考 92.42 分基本持平并高于 BigCodec 的 89.67 分。 48 kHz 处 978 bps 的 4.154 ViSQOL-A 与 52.91 2fmodel 超过 FlowDec 在 3–7.5 kbps 范围的全部工作点，并以约六分之一码率接近 MDCTCodec 在 6000 bps 的水平。需注意 ViSQOL-S 与 ViSQOL-A 采用不同评分模型，不可跨采样率直接比较数值大小。

下图为 16 kHz 全测试集的率失真与率质量曲线，横轴均为每秒比特数，纵轴分列 ViSQOL-S 、 PESQ 、 STOI 、 ESTOI 、 LSD 、 MCD 、基频相关与基频均方根误差，红色为 CA2D ，绿色为 ECC ，粉色为 DAC ，可先看红色曲线在低码率段的相对位置。

[![原论文 Figure 4：Rate–distortion/quality curves on the full 16 kHz test set.](https://arxiv.org/html/2612.04940v1/all16k_2row.png)](https://arxiv.org/html/2612.04940v1/all16k_2row.png)

*论文图 4：16 kHz 全测试集上八项客观指标随码率变化的率失真曲线（原论文 Figure 4）。*

图中曲线显示在约 500 bps 至 1,000 bps 区间，红色 CA2D 在 ViSQOL-S 、 STOI 、 ESTOI 、 MCD 与基频指标上处于最优侧，与绿色 ECC 交替领先。 PESQ 上 ECC 略占优，红色略低但差距随码率收窄。 DAC 粉色曲线在多数面板明显偏离最优侧， FocalCodec 蓝色仅覆盖低码率两点。原文指出在相当或低 17–20% 码率下 CA2D 优于 MagiCodec 并在多数指标上达到或超过 BigCodec 与 FocalCodec ，基频增益最显著，但 PESQ 未全面领先构成例外。

#### 频率轴多采样率扩展

下图为 24 kHz 与 48 kHz 的率质量曲线，上行 24 kHz 横轴线性，下行 48 kHz 横轴对数并以浅红阴影标出 CA2D 码率范围，纵轴为 ViSQOL-A 、 STOI 与 2fmodel ，红色仍为 CA2D ，可重点看红色在低码率阴影内的纵向位置。

[![原论文 Figure 5：Rate–quality curves of CA2D and baselines at 24 kHz (top) and 48 kHz (bottom).](https://arxiv.org/html/2612.04940v1/24k_48k.png)](https://arxiv.org/html/2612.04940v1/24k_48k.png)

*论文图 5：24 kHz 与 48 kHz 下三项质量指标随码率变化及低码率阴影区（原论文 Figure 5）。*

图中曲线显示 24 kHz 上行红色 CA2D 在 494–1022 bps 内高于粉色 DAC 与蓝色 EnCodec ，与绿色 WavTokenizer 接近并在 STOI 与 2fmodel 上占优。 48 kHz 下行红色集中于 500 bps 至 1,000 bps 阴影， ViSQOL-A 约 3.8 至 4.1 ， STOI 约 0.86 至 0.90 ， 2fmodel 约 44 至 53 ，而紫色 MDCTCodec 与蓝色 FlowDec 需至 3,000 bps 以上才进入相近纵向区间。原文强调 BigCodec 与 MagiCodec 在此轴客观分数尚可但主观严重失真，不应视为有效工作点。

#### 主观听测与时长稳定性

下图为三档采样率的 MUSHRA 气泡图，横轴为每秒比特数，纵轴为听测分数，气泡大小正比于参数量，灰色虚线为隐藏参考，红色为 CA2D ，可先对比红色与虚线的纵向距离及与其他颜色的横向码率差距。

[![原论文 Figure 7：MUSHRA listening test results. Bubble size: parameter count; dashed line: hidden reference.](https://arxiv.org/html/2612.04940v1/fig_mushra_bubbles.png)](https://arxiv.org/html/2612.04940v1/fig_mushra_bubbles.png)

*论文图 7：三档采样率下主观听测分数随码率与参数量变化的气泡图（原论文 Figure 7）。*

图中气泡显示 16 kHz 左图中红色 CA2D 约 92 分紧贴 92.42 参考线，紫色 ECC 相近，蓝色 BigCodec 略低，橙色 MagiCodec 约 83 分，绿色与棕色明显偏低。 24 kHz 中图红色约 92 分远高于绿色 MimiCodec 约 75 分与其他基线。 48 kHz 右图红色约 93 分接近 96.36 参考线，与 6000 bps 的 MDCTCodec 相近并高于 FlowDec 。时长维度上原文以 2.55 s 至 7.67 s 同源截断评估， CA2D 实测码率稳定，感知指标随长度仅轻微变化。该听测仅 10 名听众每采样率评 4 条 2.55 s 样本，方差与置信区间原文未报告。

### 熵跳过与排序策略的消融诊断

消融分两路隔离贡献，一路比较跳过训练开启与关闭但共享相同基模型与 30k 次微调预算，一路比较内容自适应组织与固定顺序且均关闭熵跳过以避免干扰。前者看训练阶段监督是否充分，后者看排序策略在频率维度较大时的码率效率。推理时开关跳过仅改变是否写残差，不改变已学分布。

下表为 16 kHz 3 个工作点推理时开关跳过的对比，列出开关状态、跳过比例、实测码率、 PESQ 、 ViSQOL-S 与 STOI ，完整 LSD 、 MCD 与 ESTOI 见原文完整 Table A2 ，本精简表未列出其余列，阅读时可先对比同码率下开启与关闭的质量差异。

| Skip | Skip ratio | Bitrate | PESQ↑ | ViSQOL-S↑ | STOI↑ |
| --- | --- | --- | --- | --- | --- |
| ON | 98.58% | 704 | 2.468 | 4.176 | 0.922 |
| OFF | 0 | 712 | 2.474 | 4.180 | 0.922 |
| ON | 98.31% | 832 | 2.584 | 4.248 | 0.929 |
| OFF | 0 | 838 | 2.588 | 4.250 | 0.929 |
| ON | 98.07% | 1000 | 2.683 | 4.337 | 0.935 |
| OFF | 0 | 1006 | 2.689 | 4.337 | 0.935 |

表中开启跳过时跳过比例达 98.58% 、 98.31% 与 98.07% ，对应码率 704 、 832 与 1000 ，关闭时码率仅增至 712 、 838 与 1006 ，增幅约 1% ， PESQ 与 ViSQOL-S 几乎不变。这说明推理开关不改变隐均值对齐，差异来自训练阶段掩码与全似然之别。原文图示消融进一步显示开启跳过训练在各工作点提升约 0.10 PESQ 与相应 ViSQOL ，码率基本不变，表明省下的冗余残差容量被用于降低重建失真。

下表为 ECC 复现上掩码似然与全似然训练的诊断，列出训练模式、推理开关、码率、 PESQ 、 ViSQOL-S 与基频均方根误差，完整 LSD 、 MCD 、基频相关与可懂度见原文完整 Table A1 ，本精简表未列出其余列，可重点看掩码关闭跳过时的码率尖峰。

| Training mode | Skip at inference | Bitrate | PESQ ↑ | ViSQOL-S ↑ | F0 RMSE ↓ |
| --- | --- | --- | --- | --- | --- |
| Masked-likelihood | ON | 3033 | 3.303 | 4.542 | 79.4 |
| Masked-likelihood | OFF | 23225 | 3.258 | 4.516 | 80.6 |
| Full-likelihood (ours) | ON | 3023 | 3.328 | 4.562 | 84.6 |
| Full-likelihood (ours) | OFF | 3029 | 3.329 | 4.563 | 84.4 |

表中掩码训练开启跳过时码率为 3033 ，关闭跳过时激增至 23225 且质量下降，而全似然训练开启与关闭时码率稳定在 3023 与 3029 且质量持平，证明缺陷源于 ECC 式掩码本身而非 CA2D 架构。内容自适应组织在 48 kHz 的对比中，固定频率优先在 819 bps 得 3.967 ViSQOL-A 与 0.876 STOI ，自适应在更低 724 bps 得 3.900 ViSQOL-A 与 0.879 STOI ，以少约 95 bps 实现相当质量，在 852 bps 进一步升至 4.011 与 0.890 ，支持按特征结构组织优于固定遍历的动机。

### 假设边界与复现选型建议

该结论成立依赖语音假设与受控时长。训练用 LibriTTS 覆盖 16 kHz 与 24 kHz ， VCTK 覆盖 48 kHz ，评测集中于 2.55 s 至 7.67 s 朗读语音，未验证通用音频、音乐或强噪声场景。统一指同一率失真折中点内跨采样率共享参数，不同折中点仍需分别训练。短时傅里叶变换窗长与跳长按采样率等比缩放是共享权重的前提，偏离该物理间隔可能破坏对齐。

复现需核对三件事，代码与权重原文未披露是否公开与下载地址，系统是否可直接运行亦未说明。数据划分可复现， LibriTTS 官方划分与第三方 badayvedat 数据集的 VCTK 划分在附录给出，但所给链接本次暂时不可达，仅证明提及不证明已开源。客观配置披露充分，短时傅里叶变换参数、基频估计算法与 ViSQOL 模式均有说明。主观仅 10 名听众每采样率评 4 条样本，无方差与置信区间，参数量、乘加数与推理显存在正文未列具体数值，延迟、吞吐与实时因子原文未披露。

选型上若需单一紧凑模型覆盖多原生采样率并在极低码率保持感知质量， CA2D 的二维场与可靠熵跳过值得参考，尤其 48 kHz 下以不足 1 kbps 逼近 6 kbps 全频带基线。若应用要求流式实时、低延迟或通用音频，原文未验证相应部署，不宜直接套用。复现时应先对齐短时傅里叶变换物理间隔与实际码流测量口径，再核查掩码与全似然实现，避免沿用掩码监督导致的多采样率码率失稳。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 、 24 kHz 与 48 kHz 原生输入，傅里叶点数 510 、 766 与 1534 ，跳长 160 、 240 与 480 ， Hann 窗，频率间隔约 31.3 Hz ，帧移 10 ms ，评价分窗点数 512 、 768 与 1536 ，延迟与实时因子原文未披露
- **训练与评测数据**：LibriTTS 用于 16 kHz 与 24 kHz ， VCTK 用于 48 kHz ， 16 kHz 全测试集为裁剪后 8,866 条，原始 9,957 条，多采样率与多时长均用 1,000 条固定时长片段，时长 2.55 s 至 7.67 s ，第三方 VCTK 链接本次暂时不可达
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅说明两阶段迭代数与批量按显存调整，推理硬件原文未披露
- **核心超参数与配置**：Adam 学习率 3×10-4 ，动量参数 0.5 与 0.9 ，率失真权重 λ 取 0.08 、 0.15 、 0.2 与 0.3 ，正交权重 0.1 ，重建权重 1.0 、 1.0 、 1/9 与 100/9 ，预训练 400k 次，联合 90k 次，微调 30k 次
- **推理速度与部署开销**：参数量 69M ，码率以实际算术编码长度测量， 11 路流合并为单流后开销约 3.14 bps ，延迟、吞吐、实时因子与显存原文未披露具体数值
- **开源产物与协议状态**：原文未披露代码是否公开、权重是否提供下载与系统是否可直接运行，附录仅说明评价配置与数据划分
- **附录与补充材料要点**：附录给出掩码与全似然诊断、跳过开关三工作点、数据集裁剪、短时傅里叶变换配置、全部基线工作点与完整率失真数值，指出 ViSQOL 双模式不可比与强行编码仅作压力参考

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.04940v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一套分析熵模型合成参数共享于16/24/48kHz并保持物理频时间隔，采样率仅改变频率分辨率。

- 核心优势：69M CA2D以约0.8kbps达到或超过159M BigCodec，48kHz以978bps超越3-7.5kbps全部FlowDec工作点。

- 核心优势：以ECC复现对照隔离训练掩码与推理开关因果，关闭跳过码率暴涨7.6倍而全似然完全消除失效。

- 主要短板：每种采样率MUSHRA仅4条2.55s样本共10名听众，未报告置信区间方差与统计检验。

- 主要短板：结论限于离线语音重建，未验证实时流式实现且输入需裁剪至特定时长以适配128倍下采样。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
