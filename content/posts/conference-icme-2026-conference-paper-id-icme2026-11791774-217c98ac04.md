---
title: "DUAP: Dual-task Universal Adversarial Perturbations Against Voice Control Systems"
date: 2026-12-14
draft: false
description: "语音控制系统要求内容与身份同时通过，本文用正交梯度证据与三项联合优化做出可迁移的通用扰动，在五套自动语音识别与六套说话人识别上实现双成功并以心理声学掩蔽控制音质代价。"
tags: ["对抗攻击构造", "语音识别", "音频系统攻击与防御", "说话人识别"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双任务通用扰动如何同时骗过语音识别与说话人识别"
paper_digest_original_title: "DUAP: Dual-task Universal Adversarial Perturbations Against Voice Control Systems"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791774"
paper_digest_workbench_source_sha256: "50f898369d34a1bd58b8b1b955681af43620ffbfb55f57a4de2952d53e547367"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791774"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2601.12786v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "语音控制系统要求内容与身份同时通过，本文用正交梯度证据与三项联合优化做出可迁移的通用扰动，在五套自动语音识别与六套说话人识别上实现双成功并以心理声学掩蔽控制音质代价。"
paper_digest_reader_sections: [{"heading":"语音控制为何要求内容与身份同时通过","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一扰动如何走完三路损失再回到波形","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"目标转写、动态归一化集成与心理声学掩蔽的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双任务成功率与音质代价的公平对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"损失缺失、预算主导与两个权重的扫描","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Beijing University of Posts and Telecommunications, China"],"name":"Suyang Sun"},{"affiliations":["Beijing University of Posts and Telecommunications, China"],"name":"Weifei Jin"},{"affiliations":["National University of Singapore, Singapore"],"name":"Yuxin Cao"},{"affiliations":["University of New South Wales, Australia"],"name":"Wei Song"},{"affiliations":["Beijing University of Posts and Telecommunications, China"],"name":"Jie Hao"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"c1c0d57f035e2ce5256621f6c01918dbe594c958177fcc74f7868a5bf6aa1230","url":"/audio-research-portal/client/papers/2026-12-14/conference-217c98ac04af91d67dcf66ba/citation.bib"},"citation.json":{"sha256":"f5259bc674ef2d30a8888c6290dfbeff148059c7de8501e5b2fed267078249fb","url":"/audio-research-portal/client/papers/2026-12-14/conference-217c98ac04af91d67dcf66ba/citation.json"},"citation.ris":{"sha256":"ac32279f1c7337427b01372008a32324bd5bd9eb4d7a19c34d814946b7796e4e","url":"/audio-research-portal/client/papers/2026-12-14/conference-217c98ac04af91d67dcf66ba/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"125da11364073ce72e71d90ee1f0b88c30fa6a4fbecf5170a43ae378980ae999","url":"/audio-research-portal/client/papers/2026-12-14/conference-217c98ac04af91d67dcf66ba/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791774"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791774"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791774"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791774"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2601.12786v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "91fb8fe740543e8b0ebd26434d3dd5b9f7b2986c5e55ef69ebfd78ee2cee736f"
paper_digest_api_reader_plan_sha256: "cdff286b429278756a8ed69fadf8ca74a6429015124f87f7e7baca9d156036f0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d2ca53ee2938fe035f83af4865ec929608c3f9a81ccadee78926f98419a4b61a"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ec865f5e6c31ae19ced6a417c5a43bcbf9c0fffe298bbef603d9c5019dcbabb2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c87fea44504eeaac6673fb362473f46b4a898a006ac6fdd835e5027ff077f472"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cd9fb4096ef711cbca72bbaaeb2a1917f4b3264ecfa27eca60bc38a0a6afad86"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"task","id":"task.speaker-identification","label":"说话人识别"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 双任务通用扰动如何同时骗过语音识别与说话人识别

> 英文题目：*DUAP: Dual-task Universal Adversarial Perturbations Against Voice Control Systems*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791774`
> DOI：`10.1109/icme66108.2026.11791774`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791774) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.12786v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)；[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.0/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Suyang Sun：Beijing University of Posts and Telecommunications, China
- Weifei Jin：Beijing University of Posts and Telecommunications, China
- Yuxin Cao：National University of Singapore, Singapore
- Wei Song：University of New South Wales, Australia
- Jie Hao：Beijing University of Posts and Telecommunications, China

## 📌 核心摘要

**问题与瓶颈：** 语音控制系统 (Voice Control Systems, VCS) 以语音为输入，只有当自动语音识别 (Automatic Speech Recognition, ASR) 正确转写指令内容，且说话人识别 (Speaker Recognition, SR) 通过身份校验时才会执行命令。已有对抗攻击多为单任务通用对抗扰动 (Universal Adversarial Perturbations, UAP)，即用同一段固定噪声叠加到任意语音上，或只能破坏转写，或只能冒充身份，在另一关会被拦截。根本困难在于两类模型关注的声学线索不同，ASR 侧重语言内容而抑制音色变化，SR 侧重身份嵌入而忽略音素变化，联合优化是否互相冲突在事先并不清楚。

**核心思路与方法架构：** 与最接近的单任务通用扰动相比，DUAP 保留单扰动叠加形式，增量在于把目标化 ASR 破坏、面向迁移的 SR 集成与听觉掩蔽约束放在同一目标中联合优化。沿一条待攻击语音看，输入与扰动相加得到对抗音频 x_adv = x + δ，δ 为全部样本共享的唯一可训练变量，替代 ASR 与 SR 模型据优化对象推断为冻结打分器，原文未说明采样率与帧长。x_adv 一路送入替代 ASR，以目标转写 y* 的联结时序分类 (Connectionist Temporal Classification, CTC) 或交叉熵损失最小化其负对数似然，将语言表示拉向目标语义。一路送入 K 个异构 SR 替代模型，每个模型计算归一化嵌入与登录质心原型的点积相似度分 (对数几率)，再经动态归一化集成 (Dynamic Normalized Ensemble, DNE) 平衡梯度后取平均，驱使样本被判为目标说话人 s*。心理声学模块计算干净语音的频变掩蔽阈值，仅惩罚超过阈值的短时傅里叶变换幅度，使高能量扰动藏于可听阈下。最终以加权和经带 ℓ∞ 球投影的梯度更新迭代求解，推理时直接叠加，无需针对每条语音重新优化。

**关键实验与核心代价：** 在 150 条 LibriSpeech test-clean 语音的 ASR 评测中，以攻击成功率 (Success Rate of Attack for ASR, SRoA-ASR) 为指标时，Tencent 商用接口上 DUAP 为 0.840，高于 AdvDDoS 的 0.180。在同一划分与指标下，Alibaba 接口上 DUAP 为 0.842，高于 AdvDDoS 的 0.544，但两方法在目标函数、集成与掩蔽上多条件同变，只能报告联合差异。在 800 条 VCTK 非目标语音的说话人闭集辨认 (Closed-Set Identification, CSI) 评测中，以 SRoA-SR 为指标时，WavLM 模型上 DUAP 为 1.000，高于 Hanina 等方法的 0.048。在可感知质量上，以信噪比 (Signal-to-Noise Ratio, SNR) 与平均意见分 (Mean Opinion Score, MOS) 为指标时，表 II 中 DUAP 为 -6.96 dB 与 1.63，高于同具 ASR 破坏能力的 Zong 等方法的 -21.83 dB 与 0.85，其中 MOS 经 NISQA 模型估计得到，论文未提供人工听测。主导代价来自 ASR 破坏，去掉 ASR 损失后 SNR 为 3.296 dB，而去掉听觉掩蔽后 SNR 为 -7.037 dB 且表 III 中 SRoA-ASR 仅从 0.856 变为 0.860，说明掩蔽以不足 0.005 的攻击波动换得质量改善。

**适用边界与深读导览：** 结论成立前提是数字域直接叠加、CSI 与英文朗读语音，SR 登录集为含目标在内 81 个说话人各 5 条，评测限 80 个非目标说话人各 10 条，未覆盖开集拒识、说话人确认、重叠语音、远场混响与空中播放。扰动上限、步长步数、批量硬件与目标文本说话人细节缺失，商用接口版本限 2025 年 11 月快照，防御与实时性代价也未实测。值得细读的是梯度余弦集中于零附近的统计能否推广到未见结构，以及归一化集成缺单因素消融时如何在高能量需求下同时保住跨模型冒充与可听质量。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Susuyyyy1/DUAP> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音控制为何要求内容与身份同时通过

#### 系统串联与单任务瓶颈

现代语音控制系统把两道检查串在一起。自动语音识别（Automatic Speech Recognition， ASR）负责把语音内容转写为可执行文本，说话人识别（Speaker Recognition， SR）负责判断当前说话人的身份，只有转写内容正确且身份验证通过，指令才会被执行。本文把攻击目标定为同时破坏这两道检查，既让转写偏离原始内容，又让任意非目标说话人的语音被判定为预先指定的目标说话人。

单任务攻击在这里存在结构性瓶颈。只破坏转写的扰动无法冒充目标身份，系统会在身份环节拦截，只冒充身份的扰动无法改变转写结果，系统会在语义环节拦截。原文用三类说话人识别协议区分场景，说话人确认判断某条语音是否属于声称的身份，闭集辨认必须在已注册的多位说话人中选出一位，开集辨认还允许拒绝未知说话人，本文评测采用闭集辨认，要求把非目标说话人的语音都归到目标名下。

从信号直觉看，两类模型关注的特征子集不同。自动语音识别更看重音素与语义内容并抑制说话人差异，说话人识别更看重音色等身份嵌入并忽略音素变化。原文据此提出两者操作在高维输入空间中近似不重叠，因此同一个扰动有可能同时操纵两套特征而不产生严重干扰，这一判断需要用梯度几何来验证。

落到求解分工，统一目标由三部分构成。转写部分在本地替代模型上采用目标转写优化，以稳定的目标短语对齐代替不稳定的误差增大方向，从而得到更具迁移性的梯度。身份部分面向多个异构说话人识别模型，用动态归一化集成按运行均值与标准差归一化各模型损失，避免量级大的模型主导更新。听觉部分计算干净语音的频变掩蔽阈值，只惩罚短时傅里叶域中超过阈值的扰动能量。三者加权后在 \(ℓ∞\) 球内迭代更新，兼顾内容破坏、身份冒充与不可感知。

#### 特征正交与评测口径

为验证上述直觉，原文计算通用扰动 \(δ\) 上两类损失梯度的余弦相似度分布。分布尖锐集中在零附近，说明自动语音识别与说话人识别的优化方向在高维输入空间中近似正交，不存在固有冲突。这一经验观察只说明联合优化在方向上可行，并不保证任意语音与任意目标组合下都无干扰，后续仍需用统一目标函数联合求解。

在优化层面，本文把双任务通用攻击写成约束优化问题。记任意输入语音为 \(x\)，通用扰动为 \(δ\)，对抗语音为 \(x + δ\)，目标文本为 \(y^{*}\)，目标说话人为 \(s^{*}\)，在给定输入的条件下独立假设下联合概率写成两项乘积并受 \(ℓ∞\) 范数上界 \(ϵ\) 约束。直接最大化联合概率数值不稳定，实际转为最小化负对数似然损失，分别对应转写对齐、身份对齐与听觉掩蔽三部分加权求和。

评测口径直接决定结论含义。自动语音识别攻击成功率定义为字符错误率（Character Error Rate， CER）相对原始转写至少为 0.5 的样本占比，达到 0.5 即算成功。说话人识别攻击成功率定义为在闭集辨认下被判为目标说话人的样本占比，分母是全部对抗样本数而非词数或说话人数。两者都是按样本合并统计，而非先按说话人宏平均再平均，比较时须在同一划分与同一指标下理解。

感知保真用信噪比（Signal-to-Noise Ratio， SNR）与平均意见分（Mean Opinion Score， MOS）衡量，前者量化扰动能量相对干净信号的比例，后者经由神经网络语音质量评估模型估计，分值在 1 至 5 之间，分值越高表示听感越好。该口径只反映数字域叠加后的客观能量与代理听感，不涉及真人听测，解读时不应超出其适用范围。

### 同一扰动如何走完三路损失再回到波形

先看端到端数据流，贯穿全文的样本是一段任意内容的干净语音波形 \(x\)。攻击方只维护一个与输入相加的通用扰动 \(δ\)，部署时对任何新语音都执行 \(x_{adv}=x+δ\)，不存在针对每条语音重新求解的过程。原文未披露采样率与帧长步长，因此无法把 1 秒换算为具体采样点数或帧数，张量形状与特征维度也未逐层给出，这里只追踪分支归属与汇合点。

下图是本文的攻击场景总览，左侧干净语音与扰动相加得到对抗语音，右侧同一波形同时送入内容分支与身份分支，一个分支显示内容被破坏，另一分支显示被识别为目标说话人。这张图把双检查串行的执行前提讲清楚了，任何只满足一侧的扰动都会被另一侧拦截。

[![原论文 Figure 1：Illustration of our attack scenario.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-1.png)

*论文图 1：攻击场景示意：干净语音叠加同一扰动后同时误导内容识别与身份判定（原论文 Figure 1）。*

该场景图对应的方法含义是单扰动双目标。训练阶段的方向是从 3 路损失反向求梯度来修改 \(δ\)，部署阶段的方向是把已冻结的 \(δ\) 正向加到新语音上，两者不要混淆。图中对抗语音节点是训练与部署的交汇点，训练时它由当前 \(δ\) 生成并产生梯度，部署时它由冻结 \(δ\) 生成并直接送入黑盒接口。

另一张图给出联合优化的可行性证据，横轴为余弦相似度，范围从 \(-0.3\) 至 \(0.3\)，纵轴为概率密度，范围从 0 至 25。蓝色直方条在 0 附近形成超过 20 的尖峰，两侧迅速衰减，蓝色虚线标在 0 处。该分布说明两任务相对扰动的梯度方向高度集中在正交附近，既不同向增强也不反向抵消，因此加权求和不会陷入持续的梯度冲突。

[![原论文 Figure 2：Distribution of cosine similarity between ASR and SR gradients.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-2.png)

*论文图 2：两任务扰动梯度余弦相似度分布，峰值集中在零附近支持联合优化（原论文 Figure 2）。*

该分布图的教学要点是把可行性从直觉变为可检验的几何陈述。自动语音识别损失 \(L_{ASR}\) 与说话人识别损失 \(L_{SR}\) 各自对 \(δ\) 求导，若余弦长期接近 1 则需要权衡取舍，若长期接近 \(-1\) 则难以兼顾，集中在 0 意味着两者近似解耦。原文正是基于这一观察才敢用一个 \(δ\) 同时优化目标转写 \(y^{*}\) 与目标说话人 \(s^{*}\)，后续三项损失的设计都是为了在不破坏正交性的前提下提升迁移与隐蔽性。

### 目标转写、动态归一化集成与心理声学掩蔽的分工

3 路目标各有明确分工。自动语音识别分支采用目标式优化，强迫替代模型的预测向指定目标文本 \(y^{*}\) 对齐，损失形式为负对数似然的期望。变量类型上，\(x\) 为服从语音分布的随机输入，\(θ_{ASR}\) 为冻结的替代模型参数，\(δ\) 为唯一可训练变量，输出是语言表征向目标语义空间的偏移。目标式比无目标最大化更稳定，梯度方向更一致，因此在未知商用接口上迁移更好。

说话人识别分支要解决跨模型尺度不一致。每个替代模型先为注册集每位说话人计算质心原型向量 \(p_{k,j}\)，对抗语音的归一化嵌入记为 \(e_{k}(x_{adv})\)，两者内积得到相似度对数几率 \(z_{k,j}\)，再经交叉熵得到第 \(k\) 个模型的原始损失。不同结构如时延神经网络与 Transformer 的损失量级与收敛速度不同，直接相加会导致某个模型主导梯度。

下图是完整的优化框架，左侧干净语音与扰动相加得到 \(x_{adv}\)，中部分 3 路展开，上方目标转写与替代自动语音识别得到预测转写与识别损失，中间多个说话人识别模型经归一化相似度与滑动均值方差得到识别损失，右侧心理声学模块由掩蔽阈值得到隐蔽损失，三者加权后经投影梯度下降回到 \(δ\)。图中箭头构成闭环，检索与融合的区别在这里很清楚，原型向量是检索得到的注册表征，而多模型损失是融合时的加权平均。

[![原论文 Figure 3：Overview of the proposed dual-task universal adversarial attack framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-3.png)

*论文图 3：双任务通用扰动优化框架：三路损失汇合后经投影梯度下降更新同一扰动（原论文 Figure 3）。*

该框架图把动态归一化集成的关键算子讲透了。对第 \(k\) 个模型维护滑动均值 \(μ_{k}\) 与二阶矩，用指数滑动平均更新并估计即时标准差，再把原始损失减均值除标准差得到归一化损失，低于历史均值时经非负截断置零，最后在 \(K\) 个模型上平均。结果去向是每个模型的梯度贡献被拉到可比尺度，避免单一嵌入空间绑架整体扰动，这也是后文在异构模型上保持近乎完美迁移的直接原因。

心理声学分支处理预算矛盾。破坏强健的自动语音识别需要较大扰动能量，仅靠 \(ℓ_{∞}\) 范数约束难以保证听感，原文引入随时间帧 \(t\) 与频率仓 \(f\) 变化的掩蔽阈值 \(T(t,f)\)，只在扰动短时傅里叶幅度超过阈值的部分计入惩罚。直觉是语音中高能量成分会掩蔽附近的噪声，把能量藏在听觉阈值之下。最终目标是三项加权和并满足 \(\|δ\|_{∞} ≤ ϵ\)，用投影梯度下降迭代更新并投影回范数球内。

### 双任务成功率与音质代价的公平对比

评测协议先讲公平性前提。扰动只在替代模型上优化，自动语音识别替代为 Whisper-small，说话人识别替代为 ECAPA-TDNN 与 WavLM 与 ResNet34，评测时面对未见过的 DeepSpeech2 与三家商用接口以及未见过的 X-vector 与 i-vector 与 HuBERT。优化使用 LibriSpeech 训练集中的 500 个片段，评测使用测试集中的 150 个样本，保证优化与评测语音不重叠且攻击方无法接触商用系统内部参数。

说话人识别的数据划分需要单独说明。注册集取自 VCTK 数据集，包含目标在内的 81 位说话人各提供 5 条语音并取质心作为原型，评测集由 80 位非目标说话人各提供 10 条语音共 800 条语音构成。指标方面，自动语音识别成功率指相对原文转写的字符错误率（CER）不低于 0.5 的占比，说话人识别成功率指在闭集辨认下被判为目标说话人的占比，音质以信噪比（SNR）与经由 NISQA 模型估计的平均意见分（MOS）衡量，分值范围为 1 至 5 且越高越好。

#### 商用接口迁移与跨任务对照

下表聚焦商用接口的可迁移表现，行列取自原文连续结果句中的腾讯与阿里两处接口，行为 AdvDDoS 与 DUAP 两个可运行策略，数值保留一位小数与百分号且与来源逐字一致。此处仅呈现有逐字引文支撑的子集，完整主表还包含更多模型与基线但此处不重复展开。

| 方法 | 腾讯成功率 | 阿里成功率 |
| --- | --- | --- |
| AdvDDoS | 18.0% | 54.4% |
| DUAP | 84.0% | 84.2% |

在同一接口与同一指标下写明双方模型名与数值，腾讯接口上 AdvDDoS 为 18.0% 而 DUAP 为 84.0%，阿里接口上 AdvDDoS 为 54.4% 而 DUAP 为 84.2%，分母均为该接口上的对抗样本总数，不能跨接口相减或平均。原文把这一增益归因于目标式优化在替代模型上产生更稳健的对抗特征，而非单一超参的作用，同一增量在后文不再重复归因。

跨任务泛化是本文的核心论据。原文报告只做说话人识别的方法在自动语音识别上几乎为 0，只做自动语音识别的方法在说话人识别上恰为 0，而本文方法在替代模型 Whisper-small 与未见过的 DeepSpeech2 上均达到 100% 量级，并在六个说话人识别模型上保持超过 99.9% 的成功率。异构模型上的对照显示既有方法在 WavLM 与 HuBERT 等结构上会跌至 5% 以下，说明单任务扰动难以同时撼动两类特征子空间。

隐蔽性结论的前提是攻击能力不对等。能有效破坏自动语音识别的方法中，本文信噪比为 \(-6.96\) dB 且平均意见分为 1.632，优于只做自动语音识别的两个基线所报告的 \(-21.8\) dB 与 \(-10.2\) dB 量级。只做说话人识别的基线信噪比更高，但其自动语音识别成功率不足 5%，说明小预算不足以撼动强健的识别模型。本文用更大预算解决更难的转写破坏，再用心理声学掩蔽把高能量藏在听觉阈值之下，这就是代价与补偿手段的对应关系。

### 损失缺失、预算主导与两个权重的扫描

消融先看每个损失能否被隔离。原文固定其他条件，只去掉一项损失并观察双任务成功率与音质的变化，这种单因素缺失可以把各自贡献分开。若同时改变多个因素则只能报告联合差异，本文每次只去掉一个损失，因此可以将性能变化归因到被去掉的那一项，而不作多因素同变的单项外推。三项损失分工不同，识别损失把所有输入推向目标文本语义空间，说话人损失用集成与动态归一化把扰动推向目标说话人质心，心理声学损失只在超过掩蔽阈值时施加惩罚。

#### 损失分工与预算归属

下表为原文完整消融表，包含表头共 5 行 5 列，数值保留 3 位小数且不自行四舍五入。行为 4 种变体，列为自动语音识别成功率、说话人识别成功率、信噪比与平均意见分，成功率越大越好，信噪比越大表示扰动相对越小，平均意见分越大表示代理预测音质越好。

| Variant | SRoA-ASR | SRoA-SR | SNR | MOS |
| --- | --- | --- | --- | --- |
| w/o LASR | 0.236 | 0.821 | 3.296 | 2.399 |
| w/o LSR | 0.500 | 0.259 | -3.016 | 1.313 |
| w/o Lpsy | 0.860 | 1.000 | -7.037 | 1.625 |
| DUAP | 0.856 | 0.999 | -6.964 | 1.632 |

去掉识别损失后自动语音识别成功率为 0.236，去掉说话人损失后说话人成功率为 0.259，说明各自任务都依赖各自损失。去掉识别损失时信噪比高达 3.296 dB，去掉说话人损失时信噪比为 \(-3.016\) dB，对比说明破坏强健识别模型主导了扰动预算。去掉心理声学损失时信噪比降至 \(-7.037\) dB 而成功率仅提升不足 0.5 个百分点，完整方法以 0.856 与 0.999 的成功率换回 \(-6.964\) dB 与 1.632 分，代价极小而听感收益明确。

#### 权重扫描与听感权衡

下图扫描两个权重，左右为两个子图，横轴分别为 \(λ_{1}\) 与 \(λ_{2}\)，纵轴左侧为成功率且范围从 0.75 至 1.00，右侧为平均意见分。图例中蓝色实线圆点为自动语音识别成功率，橙色虚线方块为说话人识别成功率，浅蓝柱为平均意见分。优化采用 Adam 且学习率为 0.001，最终取 \(λ_{1}\) 为 5 与 \(λ_{2}\) 为 0.003 以兼顾双任务与听感。

[![原论文 Figure 4：Impact of hyperparameters λ1 and λ2. in Table III.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/9003e7161ee5/figure-4.png)

*论文图 4：权重系数对双任务成功率与音质代理分的影响，左右子图分别扫描两个系数（原论文 Figure 4）。*

该超参图的极值必须按子图与曲线指明条件。左子图中说话人成功率的橙色虚线在 \(λ_{1}\) 为 5 与 10 时处于顶部平台并趋于饱和，蓝色实线也在该处取得高点，右子图中音质浅蓝柱在 \(λ_{2}\) 为 0.01 时最高但对应蓝色实线的自动语音识别成功率已跌至最低附近。原文据此选择 \(λ_{1}\) 为 5 以兼顾双成功率与音质，选择 \(λ_{2}\) 为 0.003 以在保持攻击性能的同时获得可接受的代理音质分，这一选择是权衡而非全面高于所有配置。所给材料未见附录。

### 假设边界、未验证条件与复现前提

#### 假设与评测形态的边界

方法假设需要如实交代。条件独立假设把联合概率写成两项乘积，梯度正交是余弦相似度集中在零附近的经验分布而非理论保证，掩蔽阈值依赖干净语音的心理声学模型且只惩罚短时傅里叶域中超出阈值的部分。记掩蔽阈值为 \(T(t, f)\)，扰动谱幅度为 \(Xδ(t, f)\)，仅当幅度超出阈值时计入损失。闭集辨认是本文唯一的身份判定形态，说话人确认与开集辨认下的拒绝能力均未评测，攻击目标文本与目标说话人固定为单点，未展示多目标或开放词汇下的稳定性。

数据与模型划分决定结论外推范围。通用扰动用 LibriSpeech 训练集子集的 500 个片段优化，在测试集子集的 150 个样本上评测转写破坏。说话人识别用 VCTK 数据集，注册集为 81 位说话人各 5 条语音并包含目标，评测集为 80 位非目标说话人各 10 条共 800 条语音。替代模型为 Whisper-small 与 ECAPA-TDNN 等三者组合，未见模型与三家商用接口为黑盒快照，随版本更新可能漂移。

判定口径决定成功含义。转写破坏以相对原始转写的字符错误率至少 0.5 为成功，说话人识别以闭集辨认下判为目标说话人为成功，两者分母不同而不可比。信噪比（SNR）衡量扰动能量相对干净信号的比例，MOS（平均意见分）经由 NISQA 估计且取值在 1 至 5 分之间，分值越高表示质量越好。

外推范围受模型清单限制。说话人识别以 ECAPA-TDNN 等三者为替代，在 X-vector、i-vector 与 HuBERT 上评测迁移，涵盖时延神经网络、卷积与自注意力等不同结构。转写破坏以 Whisper-small 为替代，在 DeepSpeech2 与腾讯、阿里巴巴与科大讯飞三家商用接口上评测，均为特定时间快照而非长期保证。

#### 部署信道与复现前提

部署条件存在多处未验证。评测为数字域直接相加，未验证扬声器播放与麦克风采集的空中信道、混响、编解码与实时流式分块，延迟与吞吐等工程指标也未披露。音质只有信噪比与 MOS（平均意见分），缺少真人听测的听众规模与置信区间，不能推断人耳在安静或嘈杂环境下的可察觉性。所给材料未见附录，无法从附录补核额外对照。

权重选择本身也是边界。增大 \(λ1\) 会逐步提升说话人识别成功率并在 5 附近饱和，增大 \(λ2\) 会加强心理声学约束从而提升听感但明显拉低转写破坏成功率。本文取 \(λ1\) 为 5 与 \(λ2\) 为 0.003 以兼顾双成功率与听感，该组合之外的预算与阈值搭配效果未在所给材料中展开，不能外推为全局最优。

工程选型上，本文用一次优化的通用扰动换取部署时的零优化开销，代价是训练阶段要在多个替代模型与掩蔽计算上反复迭代。若目标是单任务或小预算场景，专用单任务对照方法可能更省预算，但会失去跨任务能力。复现前提是代码当前可用且说明覆盖安装与推理与微调，权重是否单独提供下载与系统能否一键运行需以仓库自述为准，本文未披露随机种子与完整训练步数，复现时应固定替代模型版本与上述两个权重再对比双成功率与音质代理分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、通道数与扰动时长，短时傅里叶变换分帧与掩蔽阈值按时频索引计算但未给出具体帧率，前瞻延迟与 RTF 未披露。
- **训练与评测数据**：扰动优化用 LibriSpeech 训练干净子集 500 个片段，自动语音识别评测用测试干净子集 150 个样本，说话人识别用 VCTK 数据集并以 81 位说话人各 5 条语音做注册质心，评测用 80 位非目标说话人各 10 条共 800 条语音。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与整批耗时，仅说明优化器采用 Adam 且学习率为 0.001，推理侧为通用扰动直接相加无需专用硬件说明。
- **核心超参数与配置**：平衡权重取 λ1 为 5 且 λ2 为 0.003，优化器为 Adam 且学习率为 0.001，替代自动语音识别为 Whisper-small，替代说话人识别为 ECAPA-TDNN 与 WavLM 与 ResNet34，扰动受 ℓ∞ 范数上界 ϵ 约束并经投影梯度下降更新。
- **推理速度与部署开销**：原文未披露 RTF 与延迟与显存，部署方式为同一扰动与任意输入相加，无逐条重新优化开销，未给出单条时延与吞吐数值。
- **开源产物与协议状态**：作者资源当前可用，已公开代码仓库并配有完整说明，覆盖安装与推理与微调能力，可直接获取源码。
- **附录与补充材料要点**：所给材料未见附录，未披露额外超参与证明细节。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 WavLM、HuBERT 等五路未见 SR 结构上 SRoA-SR 达 1.000，远超 Hanina 等方法不足 0.05 的跨结构泛化水平。

- 核心优势：在 Tencent 与 Alibaba 商用黑盒上 SRoA-ASR 达 0.840 与 0.842，显著高于 AdvDDoS 的 0.180 与 0.544，且 SNR 与 MOS 优于 Zong 等方法。

- 主要短板：在 Tencent 商用接口上 SRoA-ASR 为 0.840，低于 Zong 等方法的 1.000，并非每列原始成功率最高。

- 主要短板：MOS 经 NISQA 模型估计而无人工听众与置信区间，且 DNE 与目标化策略均无单因素消融不能隔离增量。

- 主要短板：优化器写作 PGD 而设置写作 Adam 未解释衔接，且 epsilon 上限、步长、批量步数与掩蔽阈值细节缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
