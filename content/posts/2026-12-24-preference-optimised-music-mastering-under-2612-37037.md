---
title: "Preference-Optimised Music Mastering under Degradation Chains"
date: 2026-12-24
draft: false
tags: [音乐后期制作, 音频修复, 偏好优化, 流匹配, 数据增强]
categories: [论文速递]
description: "PRISM 用有序长退化链、直通对与一次性离线偏好优化，把退化音乐潜表示输送到参考母带，在合成链和预测质量上明显获益，但真实音频的听感优势仍受预测器、响度与听测规模限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.37037"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "退化链上的偏好优化音乐母带与修复"
paper_digest_original_title: "Preference-Optimised Music Mastering under Degradation Chains"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.37037v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.37037v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.37037v1.pdf"
paper_digest_version_manifest_sha256: "52da9f451b70ab29e5046e8b61731875992ce4654550d3adbd0477561f1c19b9"
paper_digest_primary_task: "音乐后期制作"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-post-production","label":"音乐后期制作"},{"facet":"task","id":"task.audio-restoration","label":"音频修复"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.augmentation","label":"数据增强"}]
paper_digest_primary_method: "偏好优化"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "PRISM 用有序长退化链、直通对与一次性离线偏好优化，把退化音乐潜表示输送到参考母带，在合成链和预测质量上明显获益，但真实音频的听感优势仍受预测器、响度与听测规模限制。"
paper_digest_reader_sections: [{"heading":"退化链的累积、顺序与直通判断决定任务边界","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"PRISM 以链式合成语料和潜空间输送统一修复与母带","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"44.1 kHz 立体声如何变成 645 × 64 潜表示","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"整流流监督、一次性偏好优化与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"预测质量、信号保真与人工听测的证据分层","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"语料、指令与探测实验各自隔离了什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"真实音频证据、听测规模与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Venice, Italy"],"name":"Ambuj Mehrish"},{"affiliations":["Singapore University of Technology and Design, Singapore"],"name":"Abhinaba Roy"},{"affiliations":["Singapore University of Technology and Design, Singapore"],"name":"Dorien Herremans"}]
paper_digest_abstract_sha256: "d008fa5577240b7a30bad737767bdc10e74b0a88446e48dc3a5cdd01be7fc035"
paper_digest_sidecars: {"citation.bib":{"sha256":"51b168cc1b167a2a6e445f2cc4557ce975dd59654fc7b3d001edd287055d8390","url":"/audio-research-portal/client/papers/2026-12-24/2612-37037/citation.bib"},"citation.json":{"sha256":"02738226f47cf03619a874ec11c068723966f282bca9409843845a93d1273a3c","url":"/audio-research-portal/client/papers/2026-12-24/2612-37037/citation.json"},"citation.ris":{"sha256":"00b8da3314fec48fe795fa6c8bfb42baa5fca9588cb0a99a9500c1f3ac589bef","url":"/audio-research-portal/client/papers/2026-12-24/2612-37037/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c2e80ad6191385d19ab0df7f8e1a7d5c40c75947890f2f6945388890531a31db","url":"/audio-research-portal/client/papers/2026-12-24/2612-37037/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "aca8d396b449565b384697ddf475f2200f3f444f7b5ca3c8c783102fc2308e6d"
paper_digest_api_reader_plan_sha256: "7d03419e39b876a1d3f98156c69500d38dc6c3dcabcc4b53a8e8b0223c424344"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4f43889ec5ca8071883511d619f338a756c5bb316a346e15c29bdee93a68af54"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "03e6b98325849d640326fc3cc8f69ad68275e4343bc18f8a32f692901f5640da"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f96d438101fdc3db019511cd5ff4aaa6591037a0dd0419782aacf531d19ab71d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c639e917ad48de7a61ce3f59a727aeb396c5d8c4ff57aa5143110f4d85c8ee75"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 退化链上的偏好优化音乐母带与修复

> 英文题目：*[Preference-Optimised Music Mastering under Degradation Chains](https://arxiv.org/abs/2612.37037v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production)；[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[数据增强](/audio-research-portal/papers/?concept=method.augmentation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 7.0/10 | 清晰度 7.1/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 7.2/10 | 工程/实践 4.8/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Ambuj Mehrish：University of Venice, Italy
- Abhinaba Roy：Singapore University of Technology and Design, Singapore
- Dorien Herremans：Singapore University of Technology and Design, Singapore

## 📌 核心摘要

**问题与瓶颈：** 音乐经录制、回录、编码和分发后，噪声、混响、动态压缩、削波与频带限制会按次序累积，而测试时既未知退化链，也没有可供人工检查的干净参考。SonicMaster 的合成语料对每段干净音乐只配置 1 至 3 个独立退化，平均 1.6 个，模型可用逐个纠错的方式适应；真实链条会同时包含多个阶段，而且只贴近参考母带并不保证成品制作质量，重新处理已经完成母带的输入还会破坏保留性。

**核心思路与架构：** PRISM 沿用 SonicMaster 的整流流（rectified flow）多模态扩散 Transformer 主干并从其公开检查点初始化，首要改动是用 24 类退化构成 1 至 8 层、均值 4.8 层的有序链；其中 70% 的退化样本来自 6 个生产场景，并以全体样本 15% 的直通（pass-through）对教模型何时不处理。30 秒、44.1 kHz 立体声片段先由冻结的 Oobleck 自编码器编码为 \(645\times64\) 潜变量，冻结的 FLAN-T5 指令嵌入引导模型预测从退化潜变量到参考潜变量的速度，推理时从退化潜变量做 20 步 Euler 积分再解码。监督之后只做一轮离线母带偏好优化（mastering preference optimisation, MPO）：每个输入以 \(K=5\)、\(\tau=0.2\) 的扰动起点生成候选，按预测制作质量（production quality, PQ）与参考梅尔频谱结构相似性（mel-SSIM）组内标准化后的等权和排序，取最高与最低候选组成固定偏好对，再以 \(\beta=2000\) 的偏好项和胜者锚项更新策略。

**关键证据与代价：** 在 COMPOUND test 的 1,289 条退化样本上，PRISM 把 mel-SSIM 从 0.5833 提高到 0.6949（+0.1116），SonicMaster 为 0.5854（+0.0021）；在 261 条已母带输入上，PRISM 的直通 mel-SSIM 为 0.9770，高于 SonicMaster 的 0.8172，但低于不处理时的 1.0000。WILD 的 574 首真实低制作质量曲目中，预测 PQ 从 5.364 升至 5.873（+0.509），79.3% 的曲目改善，SonicMaster 为 5.450（+0.086）。同一 COMPOUND test 上，对数谱距离（log-spectral distance, LSD ↓）从 24.171 降到 13.213，基于预训练音频神经网络（PANNs）的 Fréchet 距离（FD ↓）从 11.234 降到 2.519，说明增益不只是逐谱系数贴合。代价是直通保留性下降；10 名有混音或母带经验的听者在 10 条合成链上给 PRISM 85.0% 的选择，但在 5 条 WILD 项上 PRISM 与 SonicMaster 同为 42.0%，真实录音上的预测增益尚缺充分听感验证。

**适用边界与深读导览：** WILD 的主要结果依赖 Audiobox PQ，而同一预测器还参与参考母带筛选、MPO 候选排序和最终评分；改用纯 mel-SSIM 偏好可保留部分增益，却不能消除同源问题。结论只对本文 24 类退化库、1 至 8 个有序退化及含直通样本的训练分布成立；对库外退化、更复杂或未知的真实退化链、只修复链中个别故障以及严重度指令是否影响干预强度，原文未作验证，链顺序与直通对也仅有固定测试子集的比较而尚无重新训练消融，且未与 Matchering、ITO-Master 等参考曲目驱动系统比较。此外，WILD 偏重实验、氛围与噪声流派，粗糙音色可能是有意制作选择，574 首真实录音上的预测分数尚缺充分听感验证。深读时应优先核对语料与 MPO 的贡献拆分、保真度与直通保留性的取舍，以及预测分数与实际听感之间的差距。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 退化链的累积、顺序与直通判断决定任务边界

音乐在制作、重录和分发中会连续经过均衡、动态处理、换能器重录、房间混响、磁带转录、有损编码与限幅等环节，多个退化可同时出现，先后顺序也会改变后果。原文举例说，先限幅再做有损编码，解码可能产生高于原上限的采样间峰值，因此最终母带要另设真峰值上限；编码先丢掉高频后，后级均衡只能处理尚存的频段。于是任务可写成：给定退化音频 \(x=D(y^\star)\) 和自然语言指令 \(c\)，模型输出 \(\hat y=M(x,c)\)，既要接近参考母带 \(y^\star\)，又要具备较高制作质量；其中 \(D\) 是隐藏的有序退化链，也是需要从数据中学习的待推断过程。

数据层面很难大规模收集同一音乐的真实退化版与参考版，所以成对监督依赖合成退化。已有 SonicMaster 语料给每条干净片段配 4 个单体退化、2 个二联退化和 1 个三联退化，单个样本最多 3 种；逐项修正局部伪影即可在这类数据上取得好成绩，但多条退化互相遮蔽时，模型还需要学会纠正顺序。新任务把链拉长到 1 至 8 种、平均 4.8 种，覆盖 24 种退化，并包含输入直接取参考母带的直通对；这类样本要求模型先判断是否需要处理，再决定处理方式。

制作质量本身是独立目标，输出贴近参考只保证内容保真。无参考质量预测器可以评估完成度；若直接把它的分数作为优化目标，模型容易迎合预测器分数而偏离听者感知。偏好优化仅使用候选的相对排序，从排序结果直接更新策略，因而可把预测制作质量与对参考的梅尔频谱结构相似度（mel-SSIM）组合成排序依据。排序器仍可能被过度利用，需要冻结参考策略并用优选样本锚项限制漂移；这一风险继续在真实音频与人工听测中检查。

任务还带有明确的统计边界：参考母带只要求 Audiobox 制作质量（PQ）≥ 7.5，这是筛选代理，专业母带认证另属评价范围；真实发行集 WILD 作为参考未知的数据，只报告预测分数；人工听测提供补充证据，覆盖规模有限。后文因此把证据分成合成链上的参考保真与保持、真实发行上的预测增益以及小规模听测三类，分别讨论。

### PRISM 以链式合成语料和潜空间输送统一修复与母带

#### 保留什么，替换什么

PRISM 保留 SonicMaster 的多模态扩散 Transformer（MM-DiT）骨架、冻结的 Oobleck 自编码器与冻结的 FLAN-T5-large 指令编码器，直接在潜变量层学习从退化到参考母带的速度场；均衡器、压缩器或编解码器参数由数据驱动隐式处理。实质增量有三项：用有序长退化链取代至多 3 种的随机组合；加入直通对教保持；在监督模型后追加一次离线母带偏好优化（MPO）。PRISM 的推理只用一条输入音频和一条指令；参考曲目检索与推理时多输出融合均在流程之外，候选生成与排序只出现在离线偏好优化阶段。

新合成器从 24 种退化中取 1 至 8 种、平均 4.8 种；这 24 种分为 15 种混音与母带问题、5 种重录退化和 4 种传输与分发伪影。其中 8 种为 SonicMaster 之外新增：背景噪声、电源哼声、自动增益控制、有损编码伪影、短时掉音、抖晃、谐波饱和与过限幅。70% 样本按 6 种制作场景排列，如手机在演出现场录音、笔记本电脑隔房间录音、磁带转录、低码率网络抓取、业余母带与通话采集；其余 30% 随机组合 1 至 5 种，并按“混音与母带→重录→传输与分发” 排序。场景链会跨阶段打乱顺序，例如磁带转录先加抖晃再加噪声与哼声，网络抓取先编码、带限，再做过度压缩、过限幅与数字削波。

#### 直通对、严重度与指令库

每条链共享一个严重度潜变量 \(s\sim\mathrm{Beta}(2,2)\)，各参数按直接、反向或与严重度无关的映射取值，并叠加幅度 0.15 的独立扰动；反向参数的例子是背景噪声信噪比从 35 dB 降到 5 dB、编码码率从 192 kbps 降到 32 kbps。抽样后还要通过质量控制：参考片段均方根（RMS）需 > −45 dBFS，差值信号相对参考母带至少 −35 dB，且未受影响的帧不得超过 98%；全部条件满足才保留。直通对占全部样本的 15%，它们绕过上述会将其全部拒掉的质量检查。

指令来自一次性离线生成的固定库，按场景或退化类型、三个严重度段和措辞风格索引；轻度为 \(s<0.34\)，中度为 \(0.34\le s<0.67\)，重度为 \(s\ge0.67\)，每条样本取一条工程师式指令与一条听者式自由描述。完整场景链用场景级句子，随机链通常只点名一到两种实际退化；超出指令库覆盖范围的链会从语料移除。固定库让语料可以离线重建，也便于比较同一指令在不同音频上的作用。

### 44.1 kHz 立体声如何变成 645 × 64 潜表示

#### 30 秒片段与潜变量形状

原文所有训练与成对评测都使用 30 秒、44.1 kHz 的立体声片段，即 \(C=2\) 个通道、每通道 \(T_s=1{,}323{,}000\) 个采样；输入张量是一段 2 通道原始波形，随后由自编码器形成潜变量。645 帧的定义限于这一 30 秒片段，论文对 1 秒输入的编码长度与自编码器下采样倍率均未披露，因此应按原文口径追踪 30 秒形状。

具体样本先从参考母带取 30 秒立体声 \(y^\star\)，经有序退化后得 \(x=D(y^\star)\)。冻结的 Oobleck 自编码器把两者分别压成 \(z_{\mathrm{deg}}\) 与 \(z^\star\)，形状都是 \(645\times64\)，其中 645 个声学标记、每个 64 维。指令 \(c\) 由冻结的 FLAN-T5-large 转为标记序列，既作为联合注意力序列输入，也在按掩码池化后提供全局调制；摘录时长也以学习嵌入进入全局调制。MM-DiT 含 6 个联合块和 18 个单流块，8 个注意力头、每头 128 维，联合注意力宽度 1024。网络输出的速度场与监督目标同形，即驱动 \(645\times64\) 潜张量从退化端移向参考端。

#### 插值方向、时间条件与推理反转

整流流的训练样本沿直线插值 \(x_u=(1-u)z_{\mathrm{deg}}+u z^\star\)，目标速度为 \(v^\star=z^\star-z_{\mathrm{deg}}\)，损失是 \(\mathbb E\lVert v_\theta(x_u,1-u,c)-v^\star\rVert_2^2\)。这里插值参数 \(u\) 从 0 的退化端走向 1 的参考端，网络读到的时间条件是 \(1-u\)；直通对的速度目标为 0，教网络在需要保持时输出近零速度。论文从均匀分布与偏向退化端的 \(p(u)\propto1-u\) 采样，具体混合比例未披露；起点始终用 \(z_{\mathrm{deg}}\) 锚定，生成轨迹从原曲潜表示出发。

推理时直接沿速度场积分：从 \(z_{\mathrm{deg}}\) 按网络时间 1 起步，向时间 0 做 20 步均匀 Euler 积分，引导系数取 1.0，再交给自编码器解码。训练沿 \(u\) 从退化端走向参考端，推理从网络时间 1 向 0 反向积分，两套时间方向分别对应训练目标和采样步骤。超过 30 秒（>30 s）的音频按连续 30 秒片段处理；跨片缓存与流式重叠的处理方式未在原文描述。继承来的参考音频条件分支在推理时置零，参考母带信息从推理条件中移除；指令标记与池化向量提供文本条件。

### 整流流监督、一次性偏好优化与冻结边界

#### 监督阶段与参考条件

监督阶段最小化上面的整流流速度误差。真实成对母带数据缺少，监督依赖合成链和 SonicMaster 语料；每条直通对的目标速度精确为 0。MM-DiT 继承了一个音频条件分支，监督训练时向它喂入参考母带的前三分之一，并以 0.75 概率整支路丢弃；偏好优化和所有评测阶段，该支路都输入零。这个安排把参考信息限定在监督阶段，推理链路依靠退化音频与指令完成。

论文称主模型从公开的 SonicMaster 检查点开始，先在已发布语料上训练 10 轮，再在并集语料上以约 192,000 条样本训练 14,000 步；有效批大小 128，学习率 \(2\times10^{-5}\)，预热 200 步，优化器为 AdamW，使用 4 块 NVIDIA A100 GPU。并集包含 JamendoMaxCaps 上的新合成链和 SonicMaster 语料；原文对总训练时长与模型参数量均未给出。

#### 一次性离线偏好优化

监督模型记为 \(\pi_0\)。母带偏好优化以候选的相对排序直接更新策略：从同一退化输入生成 \(K=5\) 个候选，起点加噪 \(z_{\mathrm{deg}}+\tau\epsilon_k\)，其中 \(\tau=0.2\)、\(\epsilon_k\) 为各向同性正态扰动，再用 \(\pi_0\) 积分并解码。每个候选的分数是 Audiobox 预测制作质量与对参考 mel-SSIM 在候选集内做 z 分数后的等权平均；最高分作胜者、最低分作败者，所有候选对均保留。下图概述这一离线流程。

![原论文 Figure 1：Overview of PRISM. (a) Rectified flow from zdeg to z⋆in a frozen autoencoder latent space,…](/audio-research-portal/images/papers/2612.37037/figure-1-d0e8e20c9eed78b8.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 1）

*论文图 1：离线母带偏好优化：5 个扰动候选按预测制作质量与参考相似度打分，最高与最低组成固定对（原论文 Figure 1）。*

图中展示候选筛选与策略更新：每个输入只从扰动起点采样一次，5 个候选经两个评分分支后取最高与最低，固定成 10,000 组偏好对；策略由 \(\pi_0\) 初始化并可训练，参考策略 \(\pi_{\mathrm{ref}}=\pi_0\) 冻结，最终得到 PRISM。图中标注的 \(\beta=2000\) 同时约束相对偏好项与冻结参考的差值。

对候选 \(z\) 定义 \(L(z;\theta)=\lVert v_\theta(x_u,1-u,c)-(z-z_{\mathrm{deg}})\rVert_2^2\)，再令 \(\Delta_\theta=L(z_w;\theta)-L(z_l;\theta)\)，\(\Delta_{\mathrm{ref}}\) 为冻结参考的同一差值；训练目标为 \(-\log\sigma[-\beta(\Delta_\theta-\Delta_{\mathrm{ref}})/2]+L(z_w;\theta)\)。第一项奖励相对胜者与败者的偏好，第二项是优选样本锚，防止靠把败者变差来刷相对分；冻结参考则限制每步离初始策略过远。

实现时从 27,013 条自有语料池选 10,000 条生成固定对，其中直通对 455 条（4.5%），然后训练 2,500 步、4 轮，学习率 \(5\times10^{-6}\)，每块 GPU 批大小 4、有效批大小 16，音频条件分支置零。固定对训练减轻对排序预测器的过度利用，残余风险在离线设定下仍需监控。

### 预测质量、信号保真与人工听测的证据分层

#### 评测协议与数据划分

评测先把问题拆开：成对集合看纠正与保持，WILD 看无参考预测制作质量；所有信号指标都在单声道平均后的 44.1 kHz 波形上计算，成对指标与从同一潜表示解出的参考比较，从而排除自编码器重构误差，直通输入因此可得到 mel-SSIM 1.0000。mel-SSIM 使用 128 带功率梅尔谱、2048 点快速傅里叶变换（FFT）与 Hann 窗、512 点步长，转成相对峰值 dB、下限 −80 dB 后再缩放到 [0, 1]；对数谱距离（LSD）与梅尔谱 KL 散度补充频带形状和长期能量分布，预训练音频神经网络（PANNs）后验 KL 看识别表征，Fréchet 距离（FD）与 CLAP-FAD（CLAP 嵌入的 Fréchet 音频距离）看输出分布。这些设置固定了跨系统比较口径。

训练集是 JamendoMaxCaps 新合成链与已发布 SonicMaster 语料的并集，新语料按艺人不相交划分；若已发布语料某行的源曲目落入新验证或测试划分，就从训练中删除。已发布语料缺少艺人标识，跨语料的同艺人重叠仍可能存在。下表列出五个评测集及参考信息。

| set | degradations | degradations per example | examples degraded | examples pass-through | reference master |
| --- | --- | --- | --- | --- | --- |
| SONICMASTER-val | released corpus | 1–3 | 3,500 | – | ✓ |
| SONICMASTER-test | released corpus | 1–3 | 7,000 | – | ✓ |
| COMPOUND-val | compound chains, ours | 1–8 (4.8) | 1,253 | 229 | ✓ |
| COMPOUND-test | compound chains, ours | 1–8 | 1,289 | 261 | ✓ |
| WILD | real, not synthesised | unknown | 574 | – | – |

表中 COMPOUND 验证与测试分别有 1,253 和 1,289 条退化样本，另有 229 和 261 条直通样本；两个 SonicMaster 划分是 3,500 与 7,000 条，WILD 是 574 条无参考真实发行。参考母带入池要求 Audiobox PQ ≥ 7.5；WILD 则先在居中的 60 秒片段上以 PQ ≤ 5.5 初筛，再换另一段 30 秒评分，所以个别评分可高于 5.5，且要求艺人不在参考池中，并保留原始流派构成。

分布指标在有限样本下有偏差，原文只按其排序解读；WILD 的 Audiobox PQ 与“改善曲目占比” 来自学习预测器，听者评分另见人工听测。第一场听测使用原始响度刺激，试验集合只含三套系统输出，参考与未处理输入留在该实验之外。

#### 主结果、指标一致性与保持代价

在 WILD 的 574 首真实发行上，未处理输入的平均 Audiobox PQ 为 5.364，PRISM 达到 5.873，提升 +0.509，并使 79.3% 的曲目分数上升；SonicMaster 为 5.450、提升 +0.086、改善 52.8%，AudioSR 为 5.448、提升 +0.084、改善 64.1%。固定数字信号处理预置只提升 +0.005、改善 46.7%；Text2FX 反而下降 0.389、改善 29.4%，LLM2Fx 下降 0.067、改善 32.1%。PRISM 去掉 MPO 时为 5.807（+0.443），改善 76.7%；只在 SonicMaster 语料上继续训练的同一架构为 5.687（+0.323），改善 68.1%。这组数把总增益拆成旧语料继续训练、新链语料和偏好优化三部分；各行训练步数不同，差值应结合步数解读。

在成对链上，COMPOUND 验证集 PRISM 的 mel-SSIM 增益为 +0.1229，SonicMaster 为 +0.0051；PRISM 对已母带输入的直通保持为 0.9779，SonicMaster 为 0.8214。COMPOUND 测试集对应为 PRISM +0.1116、SonicMaster +0.0021，保持 0.9770 对 0.8172。Text2FX 与 LLM2Fx 等文本参数法在验证集的 mel-SSIM 增益均为负，说明把文本参数预测器直接套到复合链，会在少修之外改动已经良好的音频。

保真指标上，PRISM 在 COMPOUND 测试集把 LSD 从 24.171 降到 13.213，把 mel-KL 从 0.5219 降到 0.1383，把 PANNs KL 从 0.3903 降到 0.1597，把 FD 从 11.234 降到 2.519，CLAP-FAD 为 0.0304；在表列系统中，它是唯一同时改善全部五项指标的系统。AudioSR 虽然把 LSD 降到 18.774、FD 降到 9.177，mel-KL 为 0.5257（较输入 +0.0039），CLAP-FAD 为 0.1748；SonicMaster 的 FD 为 9.428、CLAP-FAD 为 0.1290，LSD 为 25.000（较输入 +0.829）。各指标考察频谱误差、长期音色平衡和嵌入分布的不同侧面，需要并列解读。

偏好优化自身的增益与代价分开看：在原始响度条件下，去 MPO 的 PRISM 为 5.807，PRISM 为 5.873，改善比例从 76.7% 升到 79.3%；COMPOUND 测试的 mel-SSIM 只小幅增加 +0.0014，纠正指标保持稳定。代价落在保持：验证直通从 0.9843 降到 0.9779，测试从 0.9835 降到 0.9770；25 个检查点的验证 mel-SSIM 始终在 0.7175 至 0.7187，而保持分随步数单调下降。由此观察到的是一组质量—保持权衡，纠正能力在偏好优化中保持稳定。

#### 增益随输入质量变化

总体均值可能掩盖输入质量差异：同一模型面对已经很干净的母带与劣化严重的录音，增益空间不同。下面左图按 6 种合成场景与随机链列出 mel-SSIM，黑刻度是退化输入本身；右图按 WILD 的预测输入质量分箱，给出平均 PQ 增益，零线对应无变化。两图共同检验模型是否只在低质量输入上获益。

![原论文 Figure 2：Gain by input quality. (a) COMPOUND validation, scenarios and random chains.](/audio-research-portal/images/papers/2612.37037/figure-2-dcf896506fc58de0.png)

*论文图 2：输入质量分箱与场景增益：合成退化按场景列出，真实发行按预测制作质量分箱（原论文 Figure 2）。*

子图(a) 中，PRISM 的蓝点在手机演出、隔房笔记本、通话采集、业余母带、磁带、随机链和网络抓取七行都位于退化输入黑刻度右侧，低质量场景右移更大；原文报告手机演出输入 0.451、PRISM 增益 +0.190，隔房笔记本 0.489、+0.166，通话采集 0.494、+0.184，而较高的随机链 0.696 只有 +0.063。子图(b) 中，PRISM 实线从最低质量箱的 +0.916 降到最高质量箱的 +0.259，五个分箱的改善比例都至少为 74%，且每个箱中 PRISM 实线都高于去 MPO 的蓝色虚线。SonicMaster 的灰色点线在输入质量 > 5.5 后落到零线以下，说明它在较好母带上平均变为负增益；这条曲线属于预测器分数，听测结论另见。

听测之外，响度是最容易造成预测偏差的变量。下表把每个输出匹配到输入的综合响度后再计算成对 PQ 差与 95% 自助置信区间，同时列出在成对比较中首系统更高的曲目占比；这也能区分预测改善与简单响度提升。

| comparison | PQ difference | tracks improved |
| --- | --- | --- |
| PRISM −SonicMaster | +0.345 [0.307, 0.385] | 80% |
| PRISM w/o MPO −SonicMaster | +0.289 [0.252, 0.326] | 76% |
| MPO, original ranking | +0.056 [0.051, 0.062] | 87% |
| MPO, mel-SSIM agrees (2,778 pairs) | +0.044 [0.040, 0.049] | 88% |
| MPO, mel-SSIM only (10,000 pairs) | +0.025 [0.021, 0.029] | 71% |

匹配响度后，PRISM 相对 SonicMaster 的配对 PQ 差仍有 +0.345，95% 区间 [0.307, 0.385]，80% 曲目更高；去 MPO 的 PRISM 相对 SonicMaster 为 +0.289、76%，说明主体优势在偏好优化前已存在。完整偏好优化的 PRISM 相对去 MPO 版本为 +0.056、87%；只用 2,778 对两排序一致的样本训练仍有 +0.044，全部 10,000 对改用 mel-SSIM 排序仍有 +0.025、71%，因此 Audiobox 排序是增益的重要来源，同时增益还保留其他来源。

纯响度解释仍显不足。PRISM 只把响度提高 1.0 LU、把峰响比从 10.5 提到 11.2 dB，SonicMaster 则提高 5.0 LU、把峰响比降到 8.4 dB；PRISM 逐曲增益与响度变化的相关系数为 \(\rho=-0.27\)（n=574）。这削弱纯响度解释，真实听感证据仍由听测承担。

#### 人工听测能支持到哪一步

盲听听测把三套系统放在同一首输入上三选一，选项顺序按曲目随机；听者必须从三套输出中选一套，随机命中率为 33.3%。下表给出 10 位有混音或母带经验的听者对 15 首曲目、共 150 次判断的分布；括号内为同时重采样听者与曲目的 95% 百分位区间。

| subset | judgements | chosen as best (% of judgements) AudioSR | chosen as best (% of judgements) SonicMaster | chosen as best (% of judgements) PRISM | PRISM modal |
| --- | --- | --- | --- | --- | --- |
| COMPOUND test | 10 × 10 = 100 | 7.0 [0, 18] | 8.0 [0, 21] | 85.0 [68, 97] | 10/10 |
| WILD | 5 × 10 = 50 | 16.0 [0, 40] | 42.0 [18, 70] | 42.0 [16, 68] | 2/5 |
| all items | 15 × 10 = 150 | 10.0 [1, 23] | 19.3 [7, 35] | 70.7 [53, 87] | 12/15 |

合成链的 10 首上，PRISM 获 85.0% 选择，95% 区间 [68, 97]，AudioSR 为 7.0%，SonicMaster 为 8.0%，且 PRISM 在 10 首中全部是众数；真实发行的 5 首上，PRISM 与 SonicMaster 同为 42.0%，两者的区间都覆盖 33.3%，5 首的样本量有限，结论停留在系统间比较。第一场听测的刺激使用原始响度，而 SonicMaster 在 WILD 上多加 5.0 LU，它胜出的两首正是比 PRISM 响 1.7 LU 和 2.5 LU 的样本；听测设计只比较三套系统输出，与未处理输入的对照留在该实验之外。

为判断偏好优化是否可闻，第二场听测只比较 PRISM 与去 MPO 版本，并把所有片段归一到 −23 LUFS。9 位听者给出 135 次判断，PRISM 获 51.1%、95% 区间 [37, 65]，去 MPO 为 48.9%、[35, 63]，所有子集区间均覆盖 50% 的机会水平；合成链正好 50.0% 对 50.0%，WILD 为 53.3% 对 46.7%。这说明在这 15 首上，偏好优化带来的预测增益在听感上保持中性，统计结果与可听收益为零的假设一致。

### 语料、指令与探测实验各自隔离了什么

#### 语料与深度的隔离

为区分新链语料与继续训练本身，消融都从同一 SonicMaster 检查点开始，只换训练语料；下表保留 WILD、COMPOUND 验证集与 SonicMaster 验证集的结果。各行训练步数不同，比较时应计入算力差异，同时观察迁移方向与原有域保持。

| training corpus | WILD PQ | COMPOUND val mel-SSIM | COMPOUND val pass-through | SONICMASTER val mel-SSIM |
| --- | --- | --- | --- | --- |
| none (input) | 5.364 | 0.5955 | 1.0000 | 0.6466 |
| SONICMASTER only | 5.687+0.323 | 0.5967+0.0013 | 0.8015 | 0.7739+0.127 |
| COMPOUND† | 5.866+0.502 | 0.7230+0.1276 | 0.9822 | 0.7581+0.112 |
| severity per type | 5.881+0.517 | 0.7205+0.1250 | 0.9804 | – |
| union of both | 5.807+0.443 | 0.7177+0.1222 | 0.9843 | 0.7734+0.127 |

只训 SonicMaster 语料的同一架构在 COMPOUND 验证集仅提升 +0.0013，直通保持 0.8015，而并集模型提升 +0.1222、保持 0.9843；两者在 SonicMaster 验证集分别为 +0.127 与 +0.127，说明并集训练在获得新域提升的同时保持原域表现。WILD 上只训旧语料为 +0.323，并集为 +0.443，差 +0.120。带 15% SonicMaster 复训的 COMPOUND 行把新验证推高到 +0.1276、WILD 推到 +0.502，但 SonicMaster 验证只有 +0.112；并集用 +0.1222 换来原域 +0.127，体现一部分权衡。

固定深度分析取 COMPOUND 验证与测试中的 738 条随机链，单退化到五退化每层并集相对只训旧语料的优势都在 +0.072 至 +0.078，深度一已有 +0.078；限制到 SonicMaster 也有的退化类型，深度一至四为 +0.068 至 +0.081，深度五只有 6 条，证据有限。把输入 mel-SSIM 固定后，每增加一种退化，并集模型增益反而略降 −0.0053（95% 置信区间 [−0.0081, −0.0024]），旧语料模型为 −0.0052（[−0.0092, −0.0014]），所以“越深增益越大” 主要反映输入更差，模型相对优势在各深度保持稳定。

场景顺序方面，在跨随机链阶段顺序的 466 条测试场景上 PRISM 增益为 +0.132（[0.125, 0.139]），在遵循阶段顺序的 456 条上为 +0.133（[0.126, 0.140]），顺序差异较小；要分离顺序效应，还需固定类型、严重度与深度后重训。这些重训留待后续，现有证据支持组合语料设计整体有益，逐项归因仍待实验。

#### 指令控制与逐退化选择性

指令实验比较两件事：在退化输入上换错指令会损失多少增益，以及在已经母带的输入上换错指令会增加多少偏离。下表同时列出不同语料与模型；占比只在增益为正且有实际幅度时给出，这能区分“是否动手” 的控制与“修哪一种” 的控制。

| model | corpus | gain | degraded input sensitivity | degraded input share of gain | mastered input sensitivity |
| --- | --- | --- | --- | --- | --- |
| Text2FX | COMPOUND | −0.2036 | +0.0009 | – | −0.0550 |
| LLM2Fx | COMPOUND | −0.0067 | +0.0020 | – | +0.0341 |
| SonicMaster | COMPOUND | +0.0051 | +0.0010 | – | −0.0275 |
| SONICMASTER-only | COMPOUND | +0.0013 | +0.0022 | – | −0.0350 |
| PRISM w/o MPO | COMPOUND | +0.1222 | +0.0024 | 2.0% | +0.0264 |
| PRISM | COMPOUND | +0.1229 | +0.0021 | 1.7% | +0.0324 |
| SonicMaster | SONICMASTER | +0.1212 | +0.0699 | 57.7% | – |
| PRISM | SONICMASTER | +0.1251 | +0.0488 | 39.0% | – |

在 COMPOUND 退化输入上，PRISM 换错指令只损失 +0.0021 的增益，占 +0.1229 的 1.7%；去 MPO 的 PRISM 为 +0.0024，占 2.0%，Text2FX 只变 +0.0009。反过来，在已母带输入上，PRISM 对错指令的偏离增加 +0.0324，去 MPO 为 +0.0264，说明指令至少能帮助判断是否保持；Text2FX 为 −0.0550，SonicMaster 为 −0.0275，只在 SonicMaster 语料训练的 PRISM 为 −0.0350，这些模型在错指令下偏离反而减小，呈现出与 PRISM 不同的指令使用方式。LLM2Fx 的 +0.0341 主要因为正确指令下它保持原始输入不变。

在 SonicMaster 语料上，PRISM 换错指令损失 +0.0488，占其 +0.1251 增益的 39.0%；SonicMaster 损失 +0.0699，占 +0.1212 的 57.7%，比复合链更依赖文字命名。指令点名与实际优先修复仍需分开检验。原文把 15 种退化映射到高频滚降、谱质心、峰值因子和 RMS 四个描述量，在 1,721 组配对中，被点名退化的中位修复比例为 0.483，未点名者为 0.478；点名更高 742 对、未点名更高 726 对，另有 253 对并列。排除并列后，PRISM 在 50.5% 的对里优先修点名项，监督模型为 50.2%，SonicMaster 为 50.7%，都接近随机。把无分类器引导系数从 1.5 增到 5.0，点名与未点名的中位修复比例一起从 0.452 降到 0.209，选择性仍接近随机；由于新链指令只点一到两种退化，低敏感度也可能部分是构造所致。

#### 隐藏状态探测与统计口径

探测实验冻结模型，在每个块对 645 个音频标记的状态做时间平均，再用线性多标签逻辑回归预测 SonicMaster 的五组退化：均衡、动态、混响、幅度与立体声；每组基础率不同，所以报告 \(\mathrm{cAP}=(AP-\pi)/(1-\pi)\)，先在五组上计算平均精度（AP）并做机会校正，得到 cAP，再做五组等权宏平均，保持多标签口径。S13 块、插值参数 0 的退化端，PRISM 在自有链测试集上组平均精度（mAP）为 0.925、cAP 为 0.89；SonicMaster 在其自有测试集为 0.982 与 0.97。跨语料时，PRISM 探针读 SonicMaster 测试集得 mAP 0.764、cAP 0.64；SonicMaster 探针读链测试集得 0.599 与 0.38，其中立体声的 AP 0.130 仅略高于基础率 0.113，原文用 20,000 次随机排序检验认为与机会无异。

探测沿插值路径从退化端 t=0 到参考端 t=1 时，到参考端的各探针读数都回落到基础率附近；这说明可读信息主要随退化进入。边界也要一并看：探针说明信息可被线性读出，模型是否使用这些信息仍需干预检验；每一对比较同时改变权重与探针训练语料，且每条探针只用 1 个随机种子，误差范围未评估；时间平均覆盖的是退化是否存在，具体出现时刻留待更细粒度分析；另有 5 种新退化在五组标签之外。

### 真实音频证据、听测规模与复现边界

#### 真实音频与听测限制

最重要的证据缺口在真实音频。Audiobox PQ 既用于筛选参考母带（PQ ≥ 7.5），又用于给偏好优化排序，还被当成 WILD 的评判指标，因此 WILD 的 +0.509 与训练和排序存在部分共享，独立性有限；用 mel-SSIM 单排序仍提升 +0.025，说明排序器之外仍有作用。第一场听测在真实发行上只有 5 首，PRISM 与 SonicMaster 同为 42.0%，尚不足以验证听感优势；且听测未匹配响度、未含未处理输入，10 位听者里还有两份 15 题答案完全相同的响应，原文无法区分这是一人重复提交还是巧合，保留后 PRISM 总体为 70.7%，删去一份为 69.6%。

第二场听测虽将片段归一到 −23 LUFS 并打乱顺序，却只比较 PRISM 与去 MPO 版本，且 95% 区间跨过 50%，所以最多说明偏好优化的预测增益在听感上保持中性，尚不足以证明其可听收益。WILD 也不按流派过滤：33% 为实验、27% 为电子、25% 为氛围，且标签重叠，粗粝制作在部分流派可能是有意选择；预测质量提高是否改善作品取决于艺术家意图。已发布 SonicMaster 语料缺少艺人标识，跨语料同艺人泄漏仍无法完全排除。

#### 复现与部署前提

部署边界同样明确：模型处理 30 秒片段，超过 30 秒按连续切片；原文给出的部署参数限于片段长度与连续切片，流式缓存、前瞻窗口、实时率、时延、显存与参数量均未披露，1 秒输入稳定映射到 645 帧潜空间的方法也未说明。评测范围限于纠正与完成，创意性母带选择在范围之外，基于参考曲目的母带方法也未比较；链顺序、直通对和针对单一故障的选择性控制都留待重训消融。现有结果因此支持复合退化链训练与离线偏好优化在固定测试条件下的作用，向实时广播、交互式修音或未经筛选真实作品的外推仍需新实验。

复现资源需按三层区分。论文称代码、退化分类配置、指令库、检查点与逐轨输出将在发表时公开，JamendoMaxCaps、SonicMaster 语料与检查点、Stable Audio Open 自编码器、FLAN-T5 与 Audiobox Aesthetics 是文中引用的依赖；当前可确认的是这些依赖与发表时公开计划，代码、权重与数据的实际开放状态尚待核实。原文未披露模型参数量、总训练小时数、推理硬件占用与演示链接；复现时应把固定指令库、30 秒切片、20 步积分和冻结检查点视为最低配置，它们属于实现细节。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 30 秒、44.1 kHz 立体声；Oobleck 冻结自编码器潜表示为 645×64；推理由退化端按网络时间 1 向 0 做 20 步 Euler 积分，引导系数 1.0；超过 30 秒拆成连续片段。帧率、码率、实时率与前瞻延迟原文未披露。
- **训练与评测数据**：训练集为 JamendoMaxCaps 新合成链与已发布 SonicMaster 语料的并集，约 192,000 条；新链覆盖 24 种退化、1 至 8 种、平均 4.8 种，70% 来自六种制作场景，30% 随机组合 1 至 5 种，直通对占 15%；参考母带入池要求 Audiobox PQ ≥ 7.5，WILD 初筛为居中 60 秒片段 PQ ≤ 5.5 后再用另一段 30 秒评分。
- **算力与训练耗时**：监督训练与偏好优化共使用 4 块 NVIDIA A100 GPU；监督主模型在并集语料上训练 14,000 步，有效批大小 128；偏好优化 2,500 步，有效批大小 16。原文未披露总训练小时数或模型参数量。
- **核心超参数与配置**：冻结 Oobleck 自编码器与 FLAN-T5-large；MM-DiT 含 6 个联合块、18 个单流块、8 个注意力头、每头 128 维、联合宽度 1024；监督学习率 2×10^-5，预热 200 步，AdamW；MPO 取 K=5、τ=0.2、β=2000、10,000 组固定对，学习率 5×10^-6，训练 4 轮。
- **推理速度与部署开销**：每段使用 20 步 Euler 积分，引导系数 1.0，先编码再解码 30 秒片段；长度 &gt;30 秒按连续片段处理。原文未报告实时率、单向时延、吞吐、显存占用或参数量。
- **开源产物与协议状态**：论文承诺在发表时公开代码、退化分类配置、指令库、检查点和逐轨输出；当前未确认到这些作者资源可用，故不能认定已经公开。JamendoMaxCaps、SonicMaster 语料与检查点等是论文引用的依赖，未说明可直接运行的一键系统。
- **附录与补充材料要点**：所给材料含附录 A–Q，补充了严重度映射、24 种退化及参数范围、六种场景顺序、语料质量控制、架构与调度、指标设置、偏好对细节、检查点权衡、探针与听测细节、额外分析及限制。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.37037v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 COMPOUND test 的 1,289 条退化样本上把 mel-SSIM 由 0.5833 提升至 0.6949（+0.1116），而 SonicMaster 仅提升 +0.0021。

- 核心优势：五项配对保真指标均优于退化输入，PANNs FD 由 11.234 降至 2.519；WILD 的预测 PQ 由 5.364 升至 5.873、79.3% 曲目改善。

- 核心优势：在既有 MM-DiT 上构建 24 类、1 至 8 层有序退化链并提供 15% 直通对，再以固定候选对执行单轮离线 MPO，方案设计完整。

- 主要短板：WILD 的 Audiobox PQ 同时参与参考筛选、MPO 候选排序和终评，5 条 WILD 盲听中 PRISM 与 SonicMaster 同为 42.0%，真实录音上的质量提升仍缺独立听感验证。

- 主要短板：PRISM 在关键直通子集上为 0.9770，低于不处理输入的 1.0000 和静态 DSP 的 0.9865，且 MPO 相对未做时还由 0.9835 降至 0.9770。

- 主要短板：旧语料对照训练步数不等，顺序与直通对未做重新训练消融，并缺 Matchering、ITO-Master 等参考曲目驱动基线，削弱贡献归因和外推。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
