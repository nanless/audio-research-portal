---
title: "A Controlled Benchmark of NeuralSound and Moises for Two-Stem Music Source Separation"
date: 2026-12-11
draft: false
tags: [音乐源分离, 评测协议, 统计分析, 音乐]
categories: [论文速递]
description: "在 MUSDB18-HQ 全部 50 首的两路人声伴奏受控对照中，NeuralSound 以人声正 0.51 dB 与伴奏正 0.96 dB 的配对 SI-SDR 中值优势及更优的 CLAP 嵌入距离领先 Moises，但 A 计权梅尔距离与无声段残留无显著差异且存在个别大幅反例，听感优势未经验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.13797"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "受控对照下的双轨音乐分离评测，NeuralSound 与 Moises 的客观差异与边界"
paper_digest_original_title: "A Controlled Benchmark of NeuralSound and Moises for Two-Stem Music Source Separation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.13797v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.13797v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.13797v1.pdf"
paper_digest_primary_task: "音乐源分离"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-separation","label":"音乐源分离"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"signal","id":"signal.music","label":"音乐"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "在 MUSDB18-HQ 全部 50 首的两路人声伴奏受控对照中，NeuralSound 以人声正 0.51 dB 与伴奏正 0.96 dB 的配对 SI-SDR 中值优势及更优的 CLAP 嵌入距离领先 Moises，但 A 计权梅尔距离与无声段残留无显著差异且存在个别大幅反例，听感优势未经验证。"
paper_digest_reader_sections: [{"heading":"商用双轨分离服务为何难以直接比较，人声与伴奏保真度如何界定","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"50 首全曲对照评测流水线，输入配置与对齐核查","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"能量比与频谱距离家族，尺度不变分解与全局聚合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"嵌入分布距离、静音残留与混合一致性，配对统计口径","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主能量比指标小幅领先但逐曲分化明显，人声 0.51 dB 与伴奏 0.96 dB","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"频谱与嵌入指标分歧，混合一致性与挑战赛聚合的补充证据","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"版本时点与训练来源未审计下的适用边界，复现与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["NeuralSound LLC"],"name":"Anik Ekka"},{"affiliations":["NeuralSound LLC"],"name":"Tashin Ahamed"}]
paper_digest_abstract_sha256: "e186e38cbe4f763e09b595194cbaa05f5c6bcad43d99f8b6ab3c1da92ee9c9f5"
paper_digest_sidecars: {"citation.bib":{"sha256":"87da1d443b6b6aa597fddd734bc276948d847c31e063656fabe2a27443eef3f7","url":"/audio-research-portal/client/papers/2026-12-11/2612-13797/citation.bib"},"citation.json":{"sha256":"8b064ee01495ee642924f708f8b8f754623630e60ddfcb81582574c57ddb7c7b","url":"/audio-research-portal/client/papers/2026-12-11/2612-13797/citation.json"},"citation.ris":{"sha256":"88031baba3d7a8f6e7b9551f78755b5efd4b9b5008120aaea86c65b4826eed16","url":"/audio-research-portal/client/papers/2026-12-11/2612-13797/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"115c365e8a2a9827c6d3954f3f861e688c5dd0cda5b614388c9688dadb91c3b0","url":"/audio-research-portal/client/papers/2026-12-11/2612-13797/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "76caae4a5a2de6115211ae0cd6ddf78baa86378204fd2927e76a238d932c5bf6"
paper_digest_api_reader_plan_sha256: "0662d404f9df9955b1c6e13756f36c6cc7026966c40caef249cb624f3283010d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c88c78447bdff8d4cc164e13c5d80aafa31d6dd820030f42f0d93c1db37145b4"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "93b29de0c1b7485b215dc5a70e2cc6e98178e9ada0dc454022fae4c0dfa17e7d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6617edffb425d35a4059019cbbe1d60886ee632b28523c9f50dbf70aa57227c5"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "176d199cbd73e959790dafcb64b1d3f4ae8b39ad30629b0377508c226f13f043"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 受控对照下的双轨音乐分离评测，NeuralSound 与 Moises 的客观差异与边界

> 英文题目：*[A Controlled Benchmark of NeuralSound and Moises for Two-Stem Music Source Separation](https://arxiv.org/abs/2612.13797v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.0/10** | 创新 5.2/10 | 技术严谨 7.4/10 | 实验充分 6.3/10 | 清晰度 6.9/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Anik Ekka：NeuralSound LLC
- Tashin Ahamed：NeuralSound LLC

## 📌 核心摘要

**问题与瓶颈：** 双茎音乐源分离需从 44.1 kHz 立体声混合中同时恢复人声与伴奏，其中伴奏由鼓、低音与其它乐器叠加构成。已发表架构常在 MUSDB18-HQ 等公开数据上报告分数，但商用云端服务的内部架构、训练数据、预处理与导出管线多不公开，模型级结果无法等同部署输出质量。缺乏相同输入与统一评分下的受控比较，使得差异来源、跨曲目稳定性与多族指标是否一致都难以判断。

**核心思路与方法架构：** 核心洞察是固定输入与评分、只比较服务交付的波形输出，并用配对统计揭示一致与分歧，从而绕开不可审计的黑盒内部。第一步将 50 首原始 mixture.wav 不做信号改动地送入 NeuralSound 与 Moises，两服务各返回人声与伴奏两个 44.1 kHz 波形，属冻结黑盒离线全曲推断，不做任何训练或微调。第二步对双茎之和与原混合做互相关对齐后拼接双通道计算尺度不变信号失真比（scale-invariant signal-to-distortion ratio，SI-SDR，越高越好 ↑）系列与全局 SDR，museval 以 1 s 窗取曲目内中位数得到 BSS Eval 系列。第三步计算多分辨率与 A 加权梅尔谱距离，并将信号转为 48 kHz 单声道、以 10 s 窗 1 s 跳步提取 LAION-CLAP 音乐嵌入后计算单曲与全库两级弗雷歇音频距离。第四步以曲目为单元做配对中位数差、10000 次自举百分位区间与 Holm 校正 Wilcoxon 检验，目标静音残留与混合一致性作为诊断补充，直接检验部署差异而非架构因果。

**关键实验与核心代价：** 在 50 首 MUSDB18-HQ 测试集双茎任务上，以 Moises 为最强可比基线，人声 SI-SDR 中位数 NeuralSound 为 12.51 dB，高于 Moises 的 11.81 dB，配对中位数差为 +0.51 dB，95% CI 为 [0.31, 0.67]，39/50 首偏向 NeuralSound；伴奏 SI-SDR 中位数 18.37 dB，高于 Moises 的 17.66 dB，配对差为 +0.96 dB，95% CI 为 [0.70, 1.31]，43/50 首偏向 NeuralSound。BSS Eval SDR 配对差人声为 +1.03 dB，伴奏为 +1.12 dB，方向与主指标一致；基于 CLAP 的弗雷歇音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）单曲中位数人声 0.189 对 0.261、全库级 0.100 对 0.159，伴奏单曲中位数 0.086 对 0.191、全库级 0.047 对 0.131，均低于 Moises 而偏向 NeuralSound。代价与分歧同样明确，A 加权梅尔谱距离两茎均无显著差异，无人声段人声残留 27 对 23 首亦无显著差异，个别曲目 Moises 反超最多约 6.4 dB，且无平均意见分（mean opinion score，MOS，越高越好 ↑）类听测，混合一致性 -34.722 dB 对 -26.953 dB 虽 50/50 占优亦不能等同目标保真度提升。

**适用边界与深读导览：** 结论仅在 50 首曲目、双茎任务及 2026 年 11 月 21 日采集的网页端输出与统一评分流程下成立，不覆盖四茎或六茎、其它风格、大规模真实录音与后续版本更新，且双方训练集与测试集重叠无法排除。服务工作流、内部模型与导出精度并未对齐，数值差异不宜解读为架构因果，感知偏好仍需随机双盲等响听测检验。建议对照单曲差异排序与谱距离、静音残留、混合一致性分歧细读误差来源与统计族划分，重点核查能量比指标一致而感知代理指标分歧时的权衡机制。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/neuralsound407/Benchmark-of-NeuralSound-and-Moises-> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 商用双轨分离服务为何难以直接比较，人声与伴奏保真度如何界定

音乐源分离的目标是从已混音录音中恢复组成声源，两路人声伴奏任务把混合 \(x\) 分解为人声估计 \(\hat{s}_{v}\) 与伴奏估计 \(\hat{s}_{a}\)，分别逼近人声参考 \(s_{v}\) 与伴奏参考 \(s_{a}\)。本篇的伴奏参考由鼓、低音与其它器乐 3 路波形相加构成，评测只关心整曲双路输出是否接近参考，不考核鼓或低音等单路乐器的独立精度。这种界定决定了后续所有重建、干扰与伪影度量都以两路为单位计算。

公开数据集与评测活动已让研究模型可以在相同条件下比较，MUSDB18-HQ 测试集提供了广泛使用的混合与孤立声源参考。然而商用云端分离服务往往不公开内部架构、训练数据、预处理链与上线模型版本，研究者无法独立控制这些环节。因此本篇可测量的对象是记录完整操作流程下服务交付的音频输出，而不是隔离后的神经网络结构本身，性能差异也可能来自处理与导出流程的不同。

为此研究在同一时点采集的版本输出上比较 NeuralSound 音乐分离网页服务与 Moises 网页服务，使用 MUSDB18-HQ 测试集全部 50 首歌曲的原始混合作为相同输入。两家配置指向同一语义目标，NeuralSound 请求人声与器乐两路，Moises 高级账户请求纯人声分离并导出人声与其它两路。研究提出五个问题，分别考察人声重建保真度、伴奏重建保真度、干扰与伪影揭示的误差结构、逐曲一致性与统计稳健性，以及信号、频谱与嵌入三类度量是否给出一致结论。

贡献在于完整测试集的配对逐曲报告、多度量家族的互补对照，以及对分歧指标、例外歌曲与有效性威胁的细致讨论。由于作者隶属 NeuralSound LLC 并运营被评测服务之一，论文在摘要、贡献与利益冲突节明确披露商业关联，并邀请独立验证，提供免费测试额度与代码结果仓库链接。摘要已预告主要发现，即 NeuralSound 在多数客观指标上小幅领先，但听感优势未经验证，分歧与反例同样重要。

### 50 首全曲对照评测流水线，输入配置与对齐核查

数据集采用 MUSDB18-HQ 测试集全部 50 首歌曲，均为 44.1 kHz 立体声无压缩 WAV 文件。每首的人声参考直接取自附带的人声音轨，伴奏参考由鼓、低音与其它 3 路相加得到。两家服务接收的都是数据集原始混合，未做任何信号级修改，仅为追踪将文件名改为 mixture_tNN.wav。这种构造保证输入与参考计算完全恒定，输出精度与内部流程则未被匹配或公开。

两家服务均于 2026 年 11 月 21 日经由 Chrome 浏览器付费账户访问，导出均为 44.1 kHz 立体声 24 位 PCM 的 WAV 文件。NeuralSound 选择音乐分离中的人声与器乐两路，Moises 高级账户选择分离人声并导出人声与其它两路，其上传曾触发默认 4 路流程，后明确请求纯人声分离再导出。实验共完成 100 次服务歌曲评测，每家 50 首且每首产出两路，下载波形均未做增强或剪辑，个别重提任务与重命名均经校验码确认内容不变，管理事件记入 run_log.csv。

以 1 秒立体声片段为例，输入为 44.1 kHz 采样下的左右两声道共 88,200 个采样点，按顺序送入云端黑盒服务并返回两路立体声估计，时长与输入一致。评分时先将左右声道拼接做波形级主分析，再按 1 秒窗取中值得到 BSS Eval 系列与 1 秒中值 SI-SDR。频谱分支用多分辨率短时傅里叶变换计算距离，嵌入分支则重采样至 48 kHz 单声道并按 10 秒窗与 1 秒跳距抽取 LAION-CLAP 音乐嵌入。原文未披露各模块内部张量维度与码本结构，此处仅追踪采样率、声道与窗长变化，不虚构维度。

时间对齐对每对服务歌曲输出求两路估计之和与输入混合的互相关，在正负 1 秒内检测恒定延迟，100 对全部记录为零采样延迟，无需移位、截断或补零。除嵌入流程所需的重采样与单声道转换外，评测直接使用原始导出波形。本研究不训练任何模型，仅运行冻结的商用服务并执行评分脚本，推理以整曲离线方式经网页完成，原文未披露分块流式、前瞻窗口、采样步数、延迟、实时率与显存开销，结论只适用于采集时点的部署版本。

### 能量比与频谱距离家族，尺度不变分解与全局聚合

信号与频谱度量构成第一组证据，全部以参考 \(s\) 与估计 \(\hat{s}\) 的波形误差为起点，主分析将立体声两声道拼接后统一计算。未处理混合直接作为每路目标的基线估计，用以确认分离是否带来增益。BSS Eval v4 经由 museval 以 1 秒窗计算后再在曲内取中值，另有 1 秒窗中值 SI-SDR 与整轨全局指标并行报告，避免单一聚合掩盖局部误差。独立的 nussl 计算提供交叉核对，并给出 SD-SDR、信噪比与分声道输出。

\[\mathrm{SI\text{-}SDR}=10\log_{10}\left(\frac{\|\alpha s\|_{2}^{2}}{\|\hat{s}-\alpha s\|_{2}^{2}}\right).\]

上式定义尺度不变信号失真比，目标是消除整体增益差异后衡量波形重建精度。其中 \(s\) 为参考源，\(\hat{s}\) 为估计源，\(\alpha\) 为估计在参考上的投影系数，满足 \(\alpha = \langle \hat{s} , s \rangle / \| s \|_{2}^{2}\)，分子为目标能量而分母为残差能量。物理直觉是先按最小二乘对齐幅度再计信噪比，整体放大或缩小不改变分值。当估计与对齐后参考完全一致时分母趋零而分值趋向无穷大，当估计被噪声主导时分值为负，混合基线的人声分值即落在负区。该分值直接驱动逐曲排序与配对差异，是后续中值差异与秩检验的输入。

全局信号失真比与 BSS Eval 分解从不同聚合视角补充同一误差。全局指标在整轨能量上计算，不做尺度归一化，更接近挑战赛沿用的宽泛定义。1 秒窗中值与曲内中值则抑制长曲中个别爆音段的过度影响，nussl 的分声道 SI-SDR、SD-SDR 与信噪比用于验证主实现是否存在实现偏差。频谱距离由 auraloss 给出，包含多分辨率短时傅里叶损失与 A 计权梅尔尺度配置，后者使用 1,024、2,048 与 8,192 3 种傅里叶点数与 128 个梅尔带。论文明确将其作为互补测量，而非听感的直接代理。

\[\mathrm{SDR}_{\mathrm{global}}=10\log_{10}\left(\frac{\|s\|_{2}^{2}}{\|s-\hat{s}\|_{2}^{2}}\right),\]

上式为整轨全局信噪比形式，分子 \(\| s \|_{2}^{2}\) 为参考总能量，分母 \(\| s - \hat{s} \|_{2}^{2}\) 为未做尺度对齐的原始误差能量。与尺度不变版本相比，它对整体增益误差更敏感，导出响度差异会直接拉低分值。当估计等于参考时分母为零而分值趋高，当估计退化为混合时分值回到基线水平。该指标与 BSS Eval 的干扰与伪影分解共同决定误差归因，前者看总量，后者试图区分残留伴奏与新增伪影，但分解本身不支持唯一的因果解释。

### 嵌入分布距离、静音残留与混合一致性，配对统计口径

嵌入与诊断测量构成第二组证据，用于检验信号能量比之外的分布相似性与结构一致性。弗雷歇音频距离经由 fadtk 以 LAION-CLAP 音乐嵌入模型计算，流程统一转换为 48 kHz 单声道，并以 10 秒窗与 1 秒跳距抽取嵌入。评测分两层，一是在每首内比较估计窗与对应参考窗的分布，二是在全库层面汇集 50 首的全部估计与全部参考再算距离。由于高度重叠的窗口并非独立观测，且单曲协方差估计可能噪声较大，论文要求谨慎解读，尤其是单曲层面的数值。

两项诊断检查分别考察静音段残留与双路求和能否还原混合。目标静音残留统计目标参考能量低于平均混合帧能量负 60 dB 的 1 秒帧内输出的归一化能量，用以捕捉无声段的泄漏。伴奏侧仅在含至少 3 秒清唱段落的 32 首歌曲上计算，人声侧则覆盖全部曲目。混合一致性考察输入与两路估计之和的失配，数值越低表示两路之和越接近原始混合，但本身并不证明任一路分离更准。

\[E_{\mathrm{mix}}=10\log_{10}\frac{\|x-\hat{s}_{v}-\hat{s}_{a}\|_{2}^{2}}{\|x\|_{2}^{2}},\]

上式定义混合一致性误差，其中 \(x\) 为输入混合，\(\hat{s}_{v}\) 与 \(\hat{s}_{a}\) 分别为人声与伴奏估计，分子为求和残差能量而分母为混合总能量并取对数。直觉是检验分离系统是否守恒，理想无损求和时分子趋零而分值趋向负无穷。若两路各自存在大小相等方向相反的误差，求和仍可抵消而分值偏低，因此低误差不能等同于高保真。该量按每首一次计算，直接比较两家在 50 首上的守恒能力，不参与单路保真度的排序。

配对统计以歌曲为基本单元，而非重叠片段。每个指标与每路目标报告 NeuralSound 减去 Moises 的逐曲配对差异中值、经由 10,000 次歌曲重采样的 95% 百分位自助区间，以及 SciPy 实现的双侧威尔科克森符号秩检验经 Holm 校正后的 \(p_{H}\) 值。主要度量按每指标两路目标构成校正族，补充的 19 项比较构成另一族，并非对所有报告指标的一次性全族校正。只有当区间不含零且校正后 \(p\) 值小于 0.05 时才称差异得到统计支持。全库层面的弗雷歇音频距离采用 50 首配对自助 1,000 次重采样，逐曲比较与不确定区间不得与采样点或窗口级精度混淆。

### 主能量比指标小幅领先但逐曲分化明显，人声 0.51 dB 与伴奏 0.96 dB

评测协议的公平性建立在相同输入与相同计分流程上，全部 50 首均以原始混合输入并以同一参考计算，主表同时列出未处理混合作为基线。两种服务在 100 个歌曲声部组合中的 99 个上超越基线，对应 200 项比较中有 198 项成立，唯一共同失效是 My Own 的伴奏，两家均低于混合。nussl 独立复算与主实现的最大绝对偏差为 \(9.4 \times 10^{-7}\) dB，PR 的 Oh No 存在已知数据集不一致，一首 Moises 人声的 BSS Eval 干扰与伪影为不可定义值使对应配对样本为 \(n = 49\)，这些情形均予保留并记录。

#### 中值水平与配对差异

下表汇总主要能量比指标在 50 首上的中值与四分位距，单位均为 dB 且越高越好。左侧为人声的尺度不变分解与全局、BSS Eval 系列，右侧为伴奏对应列，混合列展示基线水平。阅读时先看人声与伴奏各自的 NeuralSound 与 Moises 中值差距，再注意伴奏 BSS Eval 干扰项是唯一方向相反的格子，以及 Moises 人声两格样本为 49 的标记。

|  | Vocals | Vocals | Vocals | Accompaniment | Accompaniment | Accompaniment |
| --- | --- | --- | --- | --- | --- | --- |
| Metric | NeuralSound | Moises | Mixture | NeuralSound | Moises | Mixture |
| SI-SDR | 12.51 [9.38, 14.33] | 11.81 [8.82, 13.70] | −5.73 [−8.52, −3.95] | 18.37 [15.80, 19.95] | 17.66 [15.16, 18.80] | 5.72 [3.96, 8.52] |
| SI-SIR | 33.04 [27.93, 37.65] | 31.39 [26.94, 35.42] | −5.73 [−8.52, −3.95] | 31.72 [28.17, 36.82] | 31.75 [27.64, 35.55] | 5.72 [3.96, 8.55] |
| SI-SAR | 12.55 [9.42, 14.39] | 11.87 [8.87, 13.79] | 61.55 [59.29, 63.17] | 18.85 [16.23, 20.05] | 17.94 [15.66, 18.91] | 67.28 [66.26, 68.78] |
| Global SDR | 12.75 [9.85, 14.49] | 12.07 [9.35, 13.89] | −5.73 [−8.54, −3.96] | 18.44 [15.90, 19.99] | 17.73 [15.29, 18.86] | 5.73 [3.96, 8.54] |
| BSSEval SDR | 12.59 [9.81, 14.89] | 11.67 [8.64, 14.24] | −5.25 [−7.72, −3.58] | 18.50 [15.71, 20.52] | 17.34 [15.12, 19.41] | 5.26 [3.58, 7.72] |
| BSSEval SIR | 27.95 [23.07, 31.05] | 25.76 [21.21, 29.07]† | −5.25 [−7.51, −3.42] | 27.64 [23.67, 30.95] | 28.08 [24.46, 31.38] | 5.25 [3.57, 7.73] |
| BSSEval SAR | 12.51 [9.69, 14.93] | 11.63 [8.29, 14.06]† | 67.89 [67.13, 69.12] | 19.01 [16.38, 20.45] | 17.57 [15.61, 19.66] | 67.89 [67.13, 69.12] |

人声中值上 NeuralSound 以 12.51 dB 对 11.81 dB 领先，伴奏以 18.37 dB 对 17.66 dB 领先，其它能量比总量指标方向一致。伴奏 BSS Eval 干扰项出现例外，NeuralSound 为 27.64 dB 而 Moises 为 28.08 dB，提示干扰分解在伴奏侧并未拉开差距。混合基线人声为负值而伴奏为正值，反映伴奏能量在混合中占优。表中 Moises 人声干扰与伪影两格因一首不可定义值而基于 49 首计算，解读时需与 50 首的其它格区分。

下表给出配对检验的核心结论，每格为 NeuralSound 减去 Moises 的逐曲差异中值与 95% 自助区间，附胜负计数与 Holm 校正后 \(p_{H}\) 值。正负号直接表示 NeuralSound 是否占优，区间是否含零与 \(p\) 值是否小于 0.05 共同决定是否称统计支持。注意人声与伴奏各自构成独立校正族，补充表另成一族，不可跨表混用显著性口径。

| Stem | Metric | n | Δ [95% CI] | W/L | pH |
| --- | --- | --- | --- | --- | --- |
| Voc. | SI-SDR | 50 | +0.51 [+0.31, +0.67] | 39/11 | 0.005 |
| Voc. | SI-SIR | 50 | +1.77 [+1.30, +2.06] | 43/7 | <0.001 |
| Voc. | SI-SAR | 50 | +0.48 [+0.30, +0.65] | 39/11 | 0.006 |
| Voc. | Global SDR | 50 | +0.45 [+0.29, +0.64] | 39/11 | 0.004 |
| Voc. | BSSEval SDR | 50 | +1.03 [+0.73, +1.14] | 44/6 | <0.001 |
| Voc. | BSSEval SIR | 49 | +1.62 [+1.33, +1.85] | 44/5 | <0.001 |
| Voc. | BSSEval SAR | 49 | +0.90 [+0.73, +1.13] | 46/3 | <0.001 |
| Voc. | SI-SDR (1-s med.) | 50 | +0.71 [+0.59, +0.86] | 43/7 | <0.001 |
| Acc. | SI-SDR | 50 | +0.96 [+0.70, +1.31] | 43/7 | <0.001 |
| Acc. | SI-SIR | 50 | +0.91 [+0.68, +1.33] | 37/13 | 0.013 |
| Acc. | SI-SAR | 50 | +1.02 [+0.77, +1.33] | 45/5 | <0.001 |
| Acc. | Global SDR | 50 | +0.92 [+0.67, +1.28] | 44/6 | <0.001 |
| Acc. | BSSEval SDR | 50 | +1.12 [+0.79, +1.27] | 46/4 | <0.001 |
| Acc. | BSSEval SIR | 50 | +0.32 [−0.19, +0.74] | 29/21 | 0.723 |
| Acc. | BSSEval SAR | 50 | +1.08 [+0.90, +1.33] | 49/1 | <0.001 |
| Acc. | SI-SDR (1-s med.) | 50 | +1.58 [+1.30, +1.99] | 48/2 | <0.001 |

人声 SI-SDR 配对差异为正 0.51 dB，区间为正 0.31 dB 至正 0.67 dB，在 50 首中 39 首更高，\(p_{H} = 0.005\)。伴奏差异为正 0.96 dB，区间为正 0.70 dB 至正 1.31 dB，在 43 首上更高。BSS Eval 总失真差异更大，人声正 1.03 dB 而伴奏正 1.12 dB，胜负比分别达 44 比 6 与 46 比 4。唯一的例外是伴奏 BSS Eval 干扰项，差异仅正 0.32 dB 且区间包含零，\(p_{H} = 0.723\)，不能称有支持的差异。1 秒窗中值差异在两路上均更显著，伴奏达正 1.58 dB 且胜负为 48 比 2。

#### 逐曲分化与例外曲目

下图将每首的 SI-SDR 配对差异按大小排序，蓝色为 NeuralSound 更高而橙色为 Moises 更高，虚线标出中值差异。左面板为人声并标注 39 比 50，右面板为伴奏并标注 43 比 50，纵轴为 dB 差异而横轴为按差异排序的歌曲。观察时先看虚线高度，再看两端极值是否对称。

[![原论文 Fig. 1：Per-song SI-SDR difference (NeuralSound - Moises), sorted.](https://arxiv.org/html/2612.13797v1/paired_diff.svg)](https://arxiv.org/html/2612.13797v1/paired_diff.svg)

*论文图 1：按差异排序的逐曲配对差异条形，虚线标示中值优势与胜负分布（原论文 Fig. 1）。*

排序条形显示多数歌曲偏向正向但分布并不均匀，人声左端有两根显著负向长条，对应 Moises 大幅领先的曲目，右端正向长条相对较短而数量更多。伴奏右端出现一根突出的正向高条，左端负向条较短且数量较少，中值虚线在人声约为正 0.51 dB 而在伴奏约为正 0.96 dB。这种形态说明平均优势来自多数歌曲的小幅累积，而非每首一致领先，个别反向大胜会显著影响均值。

下图以散点对照两家在每首的绝对 SI-SDR，横轴为 Moises 分值而纵轴为 NeuralSound 分值，对角线上方表示 NeuralSound 占优。左面板为人声而右面板为伴奏，图中标注了正文中讨论的例外曲目。阅读时先看点云整体位于对角线哪一侧，再定位远离对角线的离群点。

[![原论文 Fig. 2：Per-song SI-SDR of NeuralSound versus Moises.](https://arxiv.org/html/2612.13797v1/scatter.svg)](https://arxiv.org/html/2612.13797v1/scatter.svg)

*论文图 2：两家逐曲绝对分值散点对照，对角线上方偏向一方并标注例外曲目（原论文 Fig. 2）。*

点云整体略偏对角线上方，与配对中值方向一致，但人声左下有两个明显偏离的橙色点，分别对应 Happy Daze 与 Resurrection，前者 Moises 为 7.20 dB 而 NeuralSound 为 0.84 dB，后者 Moises 为 4.41 dB 而 NeuralSound 为负 1.10 dB。人声中上部蓝色点对应 The English Actor，NeuralSound 为 10.64 dB 而 Moises 为 6.15 dB，伴奏侧同曲亦以 14.07 dB 对 10.07 dB 领先。右下 My Own 伴奏点位于低分区且两家均表现不佳，与共同低于基线的记录吻合。

### 频谱与嵌入指标分歧，混合一致性与挑战赛聚合的补充证据

补充度量检验主结论在信号、频谱与嵌入视角下是否一致，全部 19 项补充比较经 Holm 校正并以配对优势表示，下降型指标已翻转符号使正值恒表示 NeuralSound 占优。均值条形提供紧凑总览，但推断仍以配对中值分析为准，非配对误差条的重叠不能等同于无配对差异。挑战赛聚合与全库嵌入距离进一步考察不同聚合定义下的稳健性。

#### 频谱、残留与嵌入距离的分歧

下表列出经由参考实现计算的补充指标中值，包含 nussl 分声道与尺度相关版本、信噪比、多分辨率短时傅里叶距离、A 计权梅尔距离、目标静音残留、CLAP 音乐嵌入距离与混合一致性。箭头向下表示越低越好，优势列已统一符号，胜负计数与校正后 \(p_{H}\) 值沿用配对口径。伴奏静音残留仅基于 32 首含清唱段落的歌曲，混合一致性按每首一次计算。

| Metric | Stem | NeuralSound | Moises | Mixture | Adv. [95% CI] | W/L | pH |
| --- | --- | --- | --- | --- | --- | --- | --- |
| SI-SDR, per-channel (nussl) | Voc. | 12.518 | 11.843 | −5.739 | +0.510 [+0.315, +0.661] | 39/11 | 0.039 |
| SI-SDR, per-channel (nussl) | Acc. | 18.374 | 17.664 | 5.730 | +0.960 [+0.697, +1.310] | 44/6 | <0.001 |
| SD-SDR (nussl) | Voc. | 12.329 | 11.661 | −5.739 | +0.583 [+0.364, +0.712] | 40/10 | 0.039 |
| SD-SDR (nussl) | Acc. | 18.319 | 17.568 | 5.730 | +1.047 [+0.754, +1.375] | 44/6 | <0.001 |
| SNR (nussl) | Voc. | 12.752 | 12.116 | −5.732 | +0.451 [+0.297, +0.636] | 39/11 | 0.039 |
| SNR (nussl) | Acc. | 18.436 | 17.736 | 5.732 | +0.917 [+0.665, +1.286] | 43/7 | <0.001 |
| SI-SIR, per-channel (nussl) | Voc. | 33.142 | 31.397 | −5.739 | +1.775 [+1.362, +2.045] | 42/8 | <0.001 |
| SI-SIR, per-channel (nussl) | Acc. | 31.721 | 31.749 | 5.730 | +0.897 [+0.674, +1.334] | 37/13 | 0.065 |
| SI-SAR, per-channel (nussl) | Voc. | 12.549 | 11.934 | 66.784 | +0.480 [+0.303, +0.648] | 39/11 | 0.039 |
| SI-SAR, per-channel (nussl) | Acc. | 18.875 | 17.942 | 72.496 | +1.041 [+0.790, +1.332] | 45/5 | <0.001 |
| MR-STFT distance↓ | Voc. | 1.230 | 1.255 | 4.269 | +0.022 [+0.005, +0.035] | 35/15 | 0.796 |
| MR-STFT distance↓ | Acc. | 0.838 | 0.928 | 0.847 | +0.086 [+0.060, +0.106] | 41/9 | <0.001 |
| Mel MR-STFT, A-wtd.↓ | Voc. | 1.021 | 1.032 | 3.843 | +0.002 [−0.023, +0.029] | 25/25 | 0.945 |
| Mel MR-STFT, A-wtd.↓ | Acc. | 0.346 | 0.350 | 1.194 | +0.017 [−0.002, +0.035] | 30/20 | 0.202 |
| Target-silent residual↓ | Voc. | −53.272 | −50.880 | 0.000 | +0.512 [−4.979, +4.478] | 27/23 | 0.945 |
| Target-silent residual↓ | Acc. | −0.211 | 1.520 | 0.000 | +3.262 [+1.405, +8.003] | 28/4 | <0.001 |
| FAD (CLAP-music)↓ | Voc. | 0.189 | 0.261 | 0.914 | +0.065 [+0.044, +0.078] | 38/12 | <0.001 |
| FAD (CLAP-music)↓ | Acc. | 0.086 | 0.191 | 0.301 | +0.085 [+0.067, +0.120] | 47/3 | <0.001 |
| Mixture consistency↓ | Both | −34.722 | −26.953 | – | +7.263 [+6.745, +7.930] | 50/0 | <0.001 |

独立复算的 nussl 分声道结果与主实现趋势一致，CLAP 嵌入距离在两路上均偏向 NeuralSound，人声为 0.189 对 0.261 且 38 比 12，伴奏为 0.086 对 0.191 且 47 比 3。混合一致性为负 34.722 dB 对负 26.953 dB，优势正 7.263 dB 且 50 比 0。然而 A 计权梅尔距离两路均不显著，人声胜负为 25 比 25 且 \(p_{H} = 0.945\)，伴奏 \(p_{H} = 0.202\)。人声无声段残留亦无显著优势，胜负为 27 比 23，分声道伴奏干扰 \(p_{H} = 0.065\) 同样未达支持阈值。多分辨率距离在伴奏上给 Moises 的误差高于混合，提示频谱相似性不等于分离质量。

下表给出挑战赛风格的整轨聚合与全库嵌入距离，上半为均值全局失真、SiSEC 中值与相对混合提升，下半为数据集级弗雷歇音频距离。uSDR 为各曲全局失真的均值，cSDR 为各曲 1 秒 BSS Eval 中值再取中值，SI-SDRi 为相对混合的中值提升。全库距离越低越好，混合列展示未分离时的分布距离。

| Stem | System | uSDR | cSDR | SI-SDRi |
| --- | --- | --- | --- | --- |
| Vocals | NeuralSound | 12.20 | 12.59 | 18.08 |
| Vocals | Moises | 11.92 | 11.67 | 18.25 |
| Accomp. | NeuralSound | 17.95 | 18.50 | 12.19 |
| Accomp. | Moises | 17.01 | 17.34 | 11.30 |
| Mean | NeuralSound | 15.08 | 15.55 | 15.13 |
| Mean | Moises | 14.46 | 14.50 | 14.77 |
| Stem |  | NeuralSound | Moises | Mixture |
| Vocals | FAD | 0.100 | 0.159 | 0.670 |
| Accomp. | FAD | 0.047 | 0.131 | 0.195 |

聚合分值整体偏向 NeuralSound，均值 uSDR 为 15.08 dB 对 14.46 dB，cSDR 为 15.55 dB 对 14.50 dB。全库嵌入距离亦偏向 NeuralSound，人声为 0.100 对 0.159，伴奏为 0.047 对 0.131。唯一的反向是人声相对混合提升的中值，Moises 为 18.25 dB 而 NeuralSound 为 18.08 dB，论文指出这是各自分布单独聚合的结果，配对中值仍为 NeuralSound 正 0.51 dB。跨研究比较此类聚合必须统一聚合定义与评测流程，不可直接对标。

#### 均值视角与挑战赛聚合

下图展示主要指标在 50 首上的均值与 95% 均值自助区间，单位为 dB 且越高越好，Moises 人声干扰与伪影基于 49 首。蓝色为 NeuralSound 而橙色为 Moises，误差条为非配对区间。观察时先比较同组两根柱高，再看区间是否大幅重叠，但重叠不否定配对差异。

[![原论文 Fig. 3：Mean of each primary metric over the 50 songs (dB, higher is better), with 95% bootstrap confidence…](https://arxiv.org/html/2612.13797v1/means_primary.svg)](https://arxiv.org/html/2612.13797v1/means_primary.svg)

*论文图 3：主要指标的跨曲均值与均值自助区间，非配对误差条仅作总览（原论文 Fig. 3）。*

均值视角下 NeuralSound 在除伴奏 BSS Eval 干扰外的所有主指标上更高，与配对结论基本一致。人声均值 SI-SDR 为 11.72 dB 对 11.50 dB，差异仅正 0.22 dB，小于配对中值正 0.51 dB，原因是 Moises 在两首上的大幅领先在均值中权重更大。伴奏均值差异正 0.96 dB，与中值吻合。伴奏干扰项均值为 27.62 dB 对 28.20 dB，是唯一反向的柱形，与配对不显著的判断呼应。

下图展示补充指标的均值与 95% 均值自助区间，上升型越高越好而下降型越低越好。左上三组为尺度相关失真、信噪比与分声道尺度不变干扰，右上为嵌入距离，左下为梅尔与多分辨率频谱距离，右下为静音残留与混合一致性。伴奏静音残留仅用 32 首，混合一致性按双路求和一次计算。

[![原论文 Fig. 4：Mean of each additional metric with 95% bootstrap confidence intervals of the mean (\\uparrow higher…](https://arxiv.org/html/2612.13797v1/means_extra.svg)](https://arxiv.org/html/2612.13797v1/means_extra.svg)

*论文图 4：补充指标的跨曲均值与区间，涵盖嵌入距离、频谱距离与一致性诊断（原论文 Fig. 4）。*

均值上 NeuralSound 在嵌入距离与混合一致性上优势明显，人声嵌入为 0.218 对 0.280，伴奏为 0.098 对 0.196，混合一致性为负 33.6 dB 对负 26.5 dB。梅尔距离几乎持平，人声为 1.116 对 1.105 且名义上偏向 Moises，与配对不显著一致。目标静音残留的均值受少数近静音输出的极低分贝值主导，论文明确要求以补充表的中值配对结果为准，不宜仅看均值柱形。

### 版本时点与训练来源未审计下的适用边界，复现与选型建议

结论的适用边界首先来自训练来源与服务级混杂。两家商用系统的训练清单均不可审计，无法排除训练材料与 MUSDB18-HQ 测试曲目的重叠，因而无法主张泛化能力，也不宜与独立训练的开源模型做数值对标。输入与计分流程虽保持恒定，但输出精度、服务工作流、预处理与内部模型配置并未匹配或完全公开，差异可能来自模型之外的链路。云端模型可随时更新而不另行通知，本次观测仅描述 2026 年 11 月 21 日采集的输出版本。

任务与度量覆盖同样受限。结论只适用于 50 首测试录音的两路人声伴奏任务，不涉及 4 路或 6 路、其它风格规模或真实录音条件的稳健性。研究未做听众偏好或可闻性实验，信号与嵌入指标可能偏离人类判断，已有听音研究表明指标与感知的对应依赖声源类型，CLAP 距离不应视为人声听感的替代，A 计权梅尔距离的不显著更提示克制。Holm 校正采用分族而非全指标统一校正，重叠 CLAP 窗口与有限曲目也会影响嵌入距离的不确定性，尤其在单曲层面。

复现核对需区分代码仓库、权重下载与系统可运行性。论文列出了复现包应包含的评分与对齐脚本、精确度量参数、依赖版本与提交哈希、逐曲指标与运行日志及图表生成代码，也提及了存放代码与结果的仓库链接，但其当前是否公开可用尚无法确认。两家分离能力当时经由网页付费账户实现，模型权重尚无法确认公开可用，尚无法确认提供可下载权重或本地可运行模型。独立复现需使用存档输出与完整记录的分析环境，官方录音需向数据集维护方获取，项目不再分发受版权保护的歌曲或服务输出。

工程选型上，若在相同两路任务与相似曲风分布下追求客观能量比与嵌入分布的最优，本次条件下 NeuralSound 的小幅而持续的优势可作为参考，但需接受逐曲分化与个别大比分反例的存在。若材料接近 Moises 占优的曲目类型或更看重听感偏好，则不应直接外推，应组织随机双盲、响度匹配并设锚点与参考的听音实验。试听时应重点对照静音段残留、伴奏泄漏与伪影三类现象，并以配对中值与区间而非单首极值为决策依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测信号为 44.1 kHz 立体声 WAV，导出为 24 位 PCM，嵌入分支重采样至 48 kHz 单声道，BSS Eval 与 SI-SDR 采用一秒窗中值聚合，频谱分支使用 1,024、2,048 与 8,192 点傅里叶变换与 128 个梅尔带，嵌入分支使用 10 秒窗与一秒跳距，原文未披露内部模型采样率与延迟实时率
- **训练与评测数据**：评测数据为 MUSDB18-HQ 测试集全部 50 首歌曲，人声参考取自附带音轨，伴奏参考由鼓、低音与其它三路相加构成，混合为原始波形仅改文件名，无模型训练阶段，训练集清单双方均未公开
- **算力与训练耗时**：无模型训练过程，两家服务于 2026 年 11 月 21 日经由 Chrome 浏览器付费账户访问，本地评分脚本的硬件型号与耗时原文未披露，独立复算使用 nussl、museval、auraloss 与 fadtk 参考实现
- **核心超参数与配置**：无训练优化器与学习率等超参，度量参数为 museval 一秒窗曲内中值，A 计权梅尔多分辨率短时傅里叶损失，目标静音判定为低于平均混合帧能量负 60 dB 的一秒帧，配对统计为 10,000 次歌曲自助与 Holm 分族校正，全库嵌入距离为 1,000 次配对自助
- **推理速度与部署开销**：云端网页离线整曲推理，导出为 44.1 kHz 立体声 WAV，原文未披露实时率、首音延迟、吞吐与显存开销，混合一致性中值分别为负 34.722 dB 与负 26.953 dB，版本依赖于采集时点
- **开源产物与协议状态**：论文称代码与评测结果在 GitHub 仓库提供，复现包应含评分对齐脚本、度量参数、依赖版本与提交哈希、逐曲指标与运行日志及图表代码，官方录音需向数据集维护方获取且不分发版权歌曲与服务输出，另提供免费测试额度供独立验证
- **附录与补充材料要点**：附录与正文细化有效性威胁，包括 PR 的 Oh No 数据集不一致、My Own 共同低于基线、一首 Moises 人声 BSS Eval 不可定义值致样本为 49、均值与中值分歧的解释、挑战赛聚合定义差异以及无听音实验与训练重叠无法排除的声明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.13797v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：人声 SI-SDR 中位数 12.51 对 11.81 dB 配对差 +0.51 dB CI[0.31,0.67]，伴奏 18.37 对 17.66 dB 差 +0.96 dB，均经 Holm 校正显著。

- 核心优势：固定相同混合与统一评分管线，以曲目为单元做 10000 次自举与 Wilcoxon 检验，并经 nussl 独立复算最大偏差 9.4e-07 dB 交叉核对。

- 核心优势：BSS Eval SDR 配对差人声 +1.03 dB 伴奏 +1.12 dB 及单曲与全库级 CLAP-FAD 均偏向 NeuralSound，与主能量比指标方向一致。

- 主要短板：A 加权梅尔谱距离两茎均无显著差异 pH0.945/0.202，无人声段残留 27 对 23 首无差异，且全文无 MOS 类真人听测不支持听感结论。

- 主要短板：双方训练集重叠无法审计且服务流程版本限于 2026 年 11 月 21 日采集，结论仅限 50 首双茎任务，开发者自评存在商业利益与单一对手偏向。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
