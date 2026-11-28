---
title: "BEAT TRACKING FOR REAL-TIME HUMAN-COMPUTER LIVE IMPROVISATION"
date: 2026-11-27
draft: false
description: "针对现场即兴需要低延迟 MIDI 拍点追踪的问题，本文在 3 s 与 5 s 流式流程中系统比较多类非神经方法，发现多数方法平均速度误差可低至 0.083 s，但 F1 仅 0.2 量级且定位不稳，而加长窗口反而增加计算并降低对齐精度。"
tags: ["评测协议", "信号处理", "节拍跟踪"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "实时人机即兴中的 MIDI 拍点追踪：速度易准而定位难稳"
paper_digest_original_title: "BEAT TRACKING FOR REAL-TIME HUMAN-COMPUTER LIVE IMPROVISATION"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24025598"
paper_digest_workbench_source_sha256: "a612fc38ed8712fd69db086001fb946e5f9a7853eeb28dd6d648a68bd3035c05"
paper_digest_workbench_record_url: "https://zenodo.org/records/24025598"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24025598/files/Paper_272.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "节拍跟踪"
paper_digest_score: 5.5
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对现场即兴需要低延迟 MIDI 拍点追踪的问题，本文在 3 s 与 5 s 流式流程中系统比较多类非神经方法，发现多数方法平均速度误差可低至 0.083 s，但 F1 仅 0.2 量级且定位不稳，而加长窗口反而增加计算并降低对齐精度。"
paper_digest_reader_sections: [{"heading":"离线拍点追踪为何难以直接搬到现场人机即兴演奏","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"面向 MIDI 流的模块化实时评测流程与五类方法总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从音符起始到拍点序列的三类周期估计与对齐机制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"速度估计尚可但拍点对齐不稳：主结果表的跨行趋势","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"连续性与平均速度误差揭示的另一面：次要指标与窗口消融","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与现场选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Digital and Cognitive Musicology Lab (EPFL), Lausanne, Switzerland"],"name":"MONNET, Joris"},{"affiliations":["Hochschule f¨ur Musik und Theater Felix Mendelssohn Bartholdy, Leipzig, Germany"],"name":"WOLLNY, Michael"},{"affiliations":["Digital and Cognitive Musicology Lab (EPFL), Lausanne, Switzerland"],"name":"ROHRMEIER, Martin"}]
paper_digest_abstract_sha256: "6ac2b8942c7b200a07dc631d63a45dcab22566c4ec8c0ed5cf58effbff872c4a"
paper_digest_sidecars: {"citation.bib":{"sha256":"5de46419353a02f2482b747fe8ece4ada031e3e6893880013b6c41f90e3e340b","url":"/audio-research-portal/client/papers/2026-11-27/conference-1780fd3ca8da04ce17bdda4b/citation.bib"},"citation.json":{"sha256":"731ef8388dd30d775573a3cfb922606b62e8e98c16f5c3be18437518f204e810","url":"/audio-research-portal/client/papers/2026-11-27/conference-1780fd3ca8da04ce17bdda4b/citation.json"},"citation.ris":{"sha256":"3f2716079cc63becbc036f5306cb3b516aa7f9272c60f31b12c0e0984afe477d","url":"/audio-research-portal/client/papers/2026-11-27/conference-1780fd3ca8da04ce17bdda4b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"21b9a3a5a531424682d1b028ae97a01181a9d17689d79d7c3d366c46662dbc39","url":"/audio-research-portal/client/papers/2026-11-27/conference-1780fd3ca8da04ce17bdda4b/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24025598"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24025598"
paper_digest_conference_doi: "10.5281/zenodo.24025598"
paper_digest_conference_record_url: "https://zenodo.org/records/24025598"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24025598/files/Paper_272.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "58a360004f2752f1d715407e82949d8070090800b21d5cc05f295c35dbf332b8"
paper_digest_api_reader_plan_sha256: "cddd5acbe886572c337c7a10a0ef5a7f483376ecd816ef54aefa8537f4bfe2d4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cf46e7cefd7c774cb850b38d581821d25d8ff0fb611bdb39303d3126c92f2979"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6446333986960527095e937d566c1d8ac8016d6cd9882ef717f1bdac559d8bfd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "996ea643b7e4264802dbf71050ea5eb3a8b8aa42c4c93e7ff2682ede8d8f3241"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "349cbc3e9e034d9f07b1bf5017102931e4b07e7923eb3dd4096b97d667af2103"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"task","id":"task.beat-tracking","label":"节拍跟踪"}]
paper_digest_primary_method: "信号处理"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 实时人机即兴中的 MIDI 拍点追踪：速度易准而定位难稳

> 英文题目：*BEAT TRACKING FOR REAL-TIME HUMAN-COMPUTER LIVE IMPROVISATION*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24025598`
> DOI：`10.5281/zenodo.24025598`
> Track：SMC 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://zenodo.org/records/24025598) · [官方 PDF](https://zenodo.org/api/records/24025598/files/Paper_272.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 5.2/10 | 技术严谨 6.6/10 | 实验充分 6.0/10 | 清晰度 5.7/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 3.9/10 | 工程/实践 4.4/10

排名：后50% | 文档类型：方法研究

## 👥 作者与机构

- MONNET, Joris：Digital and Cognitive Musicology Lab (EPFL), Lausanne, Switzerland
- WOLLNY, Michael：Hochschule f¨ur Musik und Theater Felix Mendelssohn Bartholdy, Leipzig, Germany
- ROHRMEIER, Martin：Digital and Cognitive Musicology Lab (EPFL), Lausanne, Switzerland

## 📌 核心摘要

**问题与瓶颈：** 节拍跟踪（beat tracking）需从演奏信号估计潜在周期脉冲与拍点时刻，输出包括速度与拍点序列。现有主流离线方法依赖完整乐曲的未来上下文做平滑与回溯，在人机合奏即兴系统 LARS 所需的增量低延迟条件下失效。论文聚焦 MIDI 输入，直接给出音符 onset 时刻、音高与力度，虽避免音频 onset 检测误差，但表情化 timing、速度起伏、变拍子与复节奏仍破坏周期性假设。稀疏织体下的切分与爵士即兴中的微 timing 偏移使自相关峰值模糊，导致八度错误与相位漂移。因此需要在流式约束下同时保证速度估计与拍点对齐稳定，而非仅离线平均准确。

**核心思路与方法架构：** 与最接近的离线基线相比，本文增量在于保留经典非神经估计子、改用 3 s 与 5 s 滑动窗口的模块化流式管线做统一实时评测，未引入神经模型训练。单条 MIDI 流被切分为滑动窗口，重叠与步长未说明，窗口内 onset 被编码为离散脉冲串 s[n]，归一化自相关 R[τ] 在时滞 τ 上搜索显著峰值得到周期 T，再由 Tempo = 60·fs /（T·H）换算为速度，其中 fs 为采样率，H 为跳长，T 以帧为单位。同一脉冲表示复用于快速傅里叶变换频域周期检测、香农熵周期性判断与动态规划对齐，参考周期 Tref 由平均 onset 间隔得到，转移惩罚 P（τ）约束偏离，递推累积分数 A（n）回溯得到拍点序列 B。局部主脉冲 PLP 方法则用加窗正弦核计算多候选频率的局部周期性并加权聚合，再对 PLP[n] 做自相关求主峰换算速度。全流程无训练与梯度更新，所有参数为固定信号处理算子，按流式增量输出，不使用完整乐曲未来上下文。该设计直击离线依赖未来上下文的根因，用短窗局部周期性替代全局平滑，以可控延迟换取响应性。

**关键实验与核心代价：** 在 ±50 ms 容差与 ASAP 及 126 首扩展爵士集上，Ellis 方法 3 s 窗 F1 为 0.35，高于 PLP 方法 3 s 窗的 0.05，而 Cemgil 分数分别为 0.29 与 0.07，表明速度相近时对齐精度差异明显。IOI/Vel 方法 3 s 窗 Cemgil 为 0.38，高于 Oscillator 方法 3 s 窗的 0.29，但 Goto 分别为 94.82% 与 9.66%，说明连续长段稳定与单点对齐并不一致。平均速度误差 µTEE 方面，Oscillator 方法 3 s 窗为 0.083 s，低于 PLP 方法 3 s 窗的 0.259 s，而 Ellis 方法 3 s 窗为 0.125 s，证实多数方法速度估计可用而拍点定位失效。连续性上 PLP 方法 3 s 窗 AMLc 为 14.40%，高于 Ellis 方法 3 s 窗的 7.24%，但其 F1 与 Cemgil 最低，形成结构保持与精确定位的背离。窗口消融显示 Naive IOI 方法 F1 从 3 s 窗的 0.24 降为 5 s 窗的 0.20，且原文定性指出 5 s 窗计算更耗时，3 s 窗为精度与延迟的更好折中；本文未开展人工主观听测，均为客观对齐指标。

**适用边界与深读导览：** 结论仅在 MIDI 钢琴、古典加短爵士、中度变速条件下成立，未覆盖音频输入、自由即兴、复节奏与非西方节拍及真实舞台部署延迟。地面真值分别来自 ASAP 自动对齐与爵士开头重复音估计后外推，均含容差调整，不等同人工逐拍标注。未与神经节拍跟踪基线对比，实时性无 RTF 或毫秒级延迟实测，5 s 窗更耗时的说法无具体数值。需深究公式推导可查下方方法概述和架构对应小节，需核对多指标背离可查实验结果表格与 Single Beat Comparison 讨论。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离线拍点追踪为何难以直接搬到现场人机即兴演奏

拍点是音乐时间组织的基础脉冲，其上通过节拍层级组织强弱关系，感知过程受到文化与认知因素影响。拍点归纳同时包含速度估计与拍点定位两个子任务，前者回答平均有多快，后者回答每一拍具体落在何时。节拍层级组织强拍与弱拍，不同方法可瞄准节拍、小节线或更细分层，本文聚焦与现场同步直接相关的拍点层。本文动机来自名为 LARS 的现场人机即兴系统，该系统在 MIDI 域内工作，直接读取音符起始时间、力度与音高，期望以较低计算开销实现可靠同步。

离线方法可以利用整首乐曲的未来信息修正预测，而实时系统只能依据到达当前时刻为止的增量信息，在严格延迟约束下输出估计。缺少全局上下文的过程模型只能持续评估并修正预测，对噪声输入、极端速度变化与层级混淆更为敏感，在爵士与自由即兴中尤为明显。现场演奏带有表情性速度变化、微时值偏差、结构反复以及拍号切换，爵士与自由即兴中的切分与复节奏进一步破坏周期性假设。已有音频方法多依赖频谱通量等特征与较大计算量，难以直接搬到 MIDI 交互场景。

从输入输出看，系统输入为不断到达的 MIDI 事件流，输出为拍点时刻序列与瞬时速度。评测采用 3 s 与 5 s 两种滑动窗口，只允许窗口内历史信息参与决策，容差取标注拍点周围 ± 50 ms。关键在于区分两种能力，速度均值正确不等于拍点时刻对齐，短窗口有利于降低延迟但可能丢失节拍上下文，长窗口则增加计算时间。

现有评测范式容易高估交互性能，F 测度等阈值指标只要落入容差即算正确，可能把速度正确但存在系统性偏移的预测记为高分。本文在古典与爵士钢琴数据上系统比较音符间时长、起始驱动、频域与局部脉冲等多类非神经方法，明确不引入神经网络，以检验轻量规则在真实实时约束下能否维持稳定定位，并揭示指标与交互需求之间的落差。实验覆盖古典与爵士钢琴数据，并以线性变速与加减速轮廓扩充至 126 首，以模拟表情性速度起伏，更贴近真实演奏的时间变化。

### 面向 MIDI 流的模块化实时评测流程与五类方法总览

与最近的离线音频做法相比，本文改动不在于提出全新神经结构，而在于把多类传统方法统一装入模块化流式流程，并限定为 MIDI 符号输入。保留的是音符起始、自相关、傅里叶周期估计与动态规划等成熟算子，替换的是离线全局优化与音频特征前端，去除对未来上下文的依赖。评测限定 3 s 与 5 s 滑动窗口，容差为 ± 50 ms，目标是在可比延迟下检验对齐稳定性，而非单纯刷新速度数值。

信号规格方面，原文未披露具体的采样率、跳长、帧率与特征维度，也未给出张量形状、码本大小或通道数。公式中出现采样率 \(f_{s}\) 与跳长 \(H\) ，但仅用于把帧数换算为秒与每分钟拍数，未报告实际取值。MIDI 本身没有固定采样率，起始脉冲序列的帧划分完全取决于实现选择的帧率，因此 1 秒样本对应的帧数无法从原文推算，解读时只能保留符号关系而不虚构维度。

以 1 秒 MIDI 片段为例，端到端流程可按顺序追踪。第一步收集该秒内全部音符起始时刻 \(t_{n}\) ，连同力度与时值信息进入编码。第二步按帧量化为 0 与 1 组成的起始脉冲序列，1 秒长度对应的帧数为 \(f_{s}\) 除以 \(H\) ，具体数值原文未披露。第三步经自相关或傅里叶变换估计周期 \(T\) ，再换算为速度。第四步经动态规划回溯得到拍点时刻序列，并输出平均拍间间隔。分支在第三步汇合，不同方法共享前后处理，只更换周期估计子模块。

训练与参数方面，本文方法均为无需训练的信号处理规则，不存在优化器、学习率与梯度更新，也就没有冻结与更新的边界划分。作者明确说明不使用神经模型，理由是计算开销大、数据需求高，且在自由爵士等小众风格上容易过拟合。推理以滑动窗口方式推进，新窗口覆盖旧历史并丢弃窗外信息，5 s 窗口的计算时间长于 3 s 窗口，但原文未披露具体的实时率、首拍延迟与显存占用。

### 从音符起始到拍点序列的三类周期估计与对齐机制

音符间时长类方法从起始间隔分布中寻找反复出现的周期，分为全对组合与前向差分两种定义，前者计算任意两音符时间差的绝对值，后者只计算有序对的时间差。扩展版本引入时值与力度，假设响亮且绵长的音符更可能落在强拍，计算效率很高。1 秒内若有十余个音符，全对组合会产生上百个间隔样本，直方图峰值对应拍与小节周期，但在切分密集或织体稀疏时峰值会被装饰音淹没。

#### 音符间时长与起始脉冲的周期估计

起始驱动方法把每一帧有无起始编码为 0 与 1 组成的脉冲序列 \(s[n]\) ，再计算归一化自相关 \(R[\tau]\) 。自相关在延迟等于拍长整数倍处出现峰值，第一个显著峰给出周期 \(T\) ，速度按 60 乘以 \(f_{s}\) 再除以 \(T\) 与 \(H\) 的乘积得到。该方法对稳定节奏反应灵敏且适合实时，但当起始大量落在弱拍或拍间位置时，自相关峰会偏移到半拍或切分位置，导致节拍层级混淆。

频域方法对起始序列做离散傅里叶变换，在频域寻找与拍频对应的谱峰，并以自相关加强周期判断。香农熵衡量频谱能量分散程度，能量集中于少数谱线时熵低，意味着周期性强。动态规划进一步引入参考周期 \(T_{ref}\) ，取平均音符间时长作为先验，对偏离先验的候选间隔施加对数惩罚，再以累积分数递推选择最优拍点路径，回溯后得到拍点时刻、周期与相位，对渐快渐慢有一定容忍。

#### 频域周期、动态规划与局部脉冲的权衡

主导局部脉冲方法对每个候选脉冲频率生成正弦核，与起始序列做局部相关得到脉冲响应，再经加权求和形成脉冲曲线，对其做自相关并取主峰换算为速度。该曲线能跟随局部速度变化，但峰值宽而平，精确定位能力弱。振荡器与 Ellis 动态规划方法强调连续时间自适应，前者在 3 s 与 5 s 窗口下速度误差均较小，后者在主结果中对齐更稳。作者未训练任何神经权重，未来轻量在端模型可能纳入，但本次不在评测范围内。

### 速度估计尚可但拍点对齐不稳：主结果表的跨行趋势

#### 公平性前提与主结果窗口效应

评测使用两套 MIDI 钢琴数据，一套为 ASAP 数据集，包含 236 首乐谱与 1,066 场演奏，涵盖节拍器式与表情化演奏，拍点标注经自动对齐得到。另一套为与钢琴家合作录制的 14 首爵士小品，以开头重复音估计初速再外推拍点并做容差调整。为模拟速度变化，原文以 50%、66%、150% 与 200% 线性变速并加入加速减速包络，扩充至 126 首。所有模型均以 3 s 与 5 s 滑动窗口运行，容差为 ± 50 ms，F1、P 分数、Cemgil 与 Goto 越高越好，平均速度误差越低越好。

下表摘选原文主结果表中音符间时长系列的前 8 行，用于观察窗口长度与力度时值扩展的影响，列保留模型、窗口、F1、P 分数、Cemgil 与 Goto 准确度。选择该子集是因为音符间时长变体数量多且对比清晰，便于在不引入过多模型的前提下说明窗口效应与特征扩展的代价，完整表的其余模型行在后文结合文字结论补充。

| Model | , SW | , F1 | , P | g , Cemgil |  Goto % |
| --- | --- | --- | --- | --- | --- |
| Naive IOI | 3 | 0.24 | 0.36 | 0.24 | 93.84 |
| Naive IOI | 5 | 0.20 | 0.34 | 0.21 | 65.41 |
| IOI | 3 | 0.24 | 0.35 | 0.24 | 92.72 |
| IOI | 5 | 0.19 | 0.35 | 0.19 | 65.69 |
| IOI/Dur | 3 | 0.18 | 0.28 | 0.20 | 5.18 |
| IOI/Dur | 5 | 0.16 | 0.31 | 0.18 | 8.82 |
| IOI/Vel | 3 | 0.25 | 0.38 | 0.26 | 94.82 |
| IOI/Vel | 5 | 0.21 | 0.36 | 0.21 | 79.83 |

在所展示的 8 行子集中，3 s 窗口的 F1 与 P 分数普遍高于 5 s 窗口，表明更短的上下文有利于减少累积漂移。原文完整 Table 1（本精简表未列出）还包含起始、振荡器、Ellis 与 PLP 等行，因此此处不基于子集宣称全局最优。子集内部可见，加入力度信息的 3 s 变体取得相对较高的 F1 与 Cemgil，而进一步加入时值的变体 Goto 准确度从 94.82% 量级跌至 5.18% 量级，说明时值扩展在该流式实现中并未带来稳定收益，反而破坏了周期判断。

#### 单拍对比直方图的系统性偏移

为了理解阈值指标掩盖的系统性偏差，原文提出单拍对比可视化，把每个标注拍前后半拍归一化为 -1 到 1 区间，目标拍位于 0 处，统计预测拍落入各相对位置的次数。该图以巴赫赋格 BWV 848 片段为例展示 PLP 模型的失效形态，下文结合像素中的坐标轴、峰位与计数解释其与主表低分之间的对应关系。

[![原论文 Figure 1：Single Beat Comparison (Poor Performance)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/566b4c4b5118/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/566b4c4b5118/figure-1.png)

*论文图 1：PLP 在巴赫赋格片段上的单拍误差直方图，横轴为归一化拍内位置，纵轴为计数，最高峰明显偏离目标拍（原论文 Figure 1）。*

像素显示标题为 PLP 模型在 Lee01M 演奏的巴赫赋格 BWV 848 上的结果，横轴从 -1.00 到 1.00，纵轴为 0 到 14 的计数。最高柱位于 0.50 附近，高度约 15 次，其次在 -0.53、0.00 与 1.00 附近形成高度约 11 到 13 次的峰群，最左侧 -1.00 处亦有高度约 6 次的峰。由于横轴 1.0 对应半拍时长，0.50 即 1/4 拍，在 4/4 拍中相当于十六分音符延迟，与正文描述的 1/4 拍后偏移一致，多峰并存同时揭示了半拍层级混淆。

### 连续性与平均速度误差揭示的另一面：次要指标与窗口消融

#### 连续性与速度误差的分离现象

次要指标从连续性与平均速度两个角度补充主表，严格连续性 CMLc 要求维持正确的节拍层级，宽松连续性 AMLc 允许半速或倍速等音乐上相关的层级解释，平均速度误差 µTEE 只比较预测拍间平均间隔与标注拍间平均间隔的绝对差，单位为 s。该视角能区分偶尔找回拍点与全曲稳定跟踪的差异，也能把速度正确但定位不准的情况分离出来，方向为前两者越高越好，后者越低越好。

下表为原文次要指标表的完整呈现，保留全部模型在 3 s 与 5 s 窗口下的严格连续性、宽松连续性与平均速度误差，便于对照主表的 F1 与 Goto 结论，观察速度与定位分离的现象。该表行数较多但列数仅 5 列，阅读时可先关注振荡器与 PLP 两端，再比较音符间时长变体之间的差异，窗口效应在该表中不如主表单调，需要逐行核对而非笼统归纳。

| Model | SW | CMLc % | AMLc % | µTEE (s) |
| --- | --- | --- | --- | --- |
| Naive IOI | 3 | 2.54 | 6.33 | 0.107 |
| Naive IOI | 5 | 3.26 | 6.61 | 0.102 |
| IOI | 3 | 2.69 | 4.83 | 0.087 |
| IOI | 5 | 4.72 | 9.51 | 0.109 |
| IOI/Dur | 3 | 2.09 | 4.24 | 0.094 |
| IOI/Dur | 5 | 3.35 | 6.65 | 0.111 |
| IOI/Vel | 3 | 4.30 | 9.26 | 0.107 |
| IOI/Vel | 5 | 3.51 | 6.71 | 0.109 |
| IOI/Vel/Dur | 3 | 2.98 | 6.83 | 0.108 |
| IOI/Vel/Dur | 5 | 2.36 | 4.97 | 0.100 |
| Onset | 3 | 2.11 | 5.09 | 0.102 |
| Onset | 5 | 2.25 | 5.27 | 0.100 |
| Oscillator | 3 | 2.89 | 6.20 | 0.083 |
| Oscillator | 5 | 5.36 | 7.97 | 0.083 |
| Ellis | 3 | 3.76 | 7.24 | 0.125 |
| Ellis | 5 | 3.53 | 6.75 | 0.151 |
| PLP | 3 | 7.23 | 14.40 | 0.259 |
| PLP | 5 | 8.66 | 15.42 | 0.568 |

在所展示的完整次要表中，PLP 在 5 s 窗口下取得 8.66% 的 CMLc 与 15.42% 的 AMLc，为同列最高，但其 µTEE 高达 0.568 s，为同列最差，形成连续性高而定位差的反差。振荡器在 3 s 与 5 s 窗口下 µTEE 均为 0.083 s，为并列最低，Ellis 的 µTEE 为 0.125 s 与 0.151 s，定位更稳但速度略逊。窗口加长并未单调改善连续性，多数模型 F1 下降而连续性小幅波动，说明更长历史同时引入更多漂移机会。

#### 窗口消融中的负结果与缺失项

消融层面，力度扩展在简单节奏上提升 Goto 鲁棒性，但时值扩展在多数窗口下同时拉低 F1 与连续性，属于明确的负结果。原文未报告方差、置信区间与听众规模，也未进行人工听测，所有结论均来自符号对齐代理指标，未验证真实舞台延迟与多乐器串音下的表现。神经方法、不同容差与更极端变速下的对比同样缺失，因此选型时不宜把此处数值直接外推到自由即兴全场景。

### 假设边界、复现前提与现场选型建议

本文结论成立的前提较为具体，输入限定为干净的 MIDI 钢琴，曲目集中于古典与爵士风格，速度变化以线性拉伸与加速减速包络模拟，未覆盖变拍号、复节奏与非西方节拍的系统性考验。标注本身经自动方法或初速外推得到，带有容差调整，并非逐拍人工校对，因此极端表情化段落的真值本身存在不确定性。周期性先验在切分与稀疏织体下容易失效，这是所有传统方法共有的边界。

未验证的部署条件包括真实人机即兴中的端到端延迟、输出抖动与演奏者相互适应的闭环影响，原文仅比较 3 s 与 5 s 窗口的计算时间相对长短，未给出实时率、首拍延迟与显存占用。爵士自由即兴、多声部交织与现场 MIDI 抖动均不在定量范围内，听感层面的 MOS 与偏好测试完全缺失，神经代理指标也未使用，因此无法从听觉自然度角度佐证可用性。

复现核对需要区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。依据本次收到的证据，原文未披露代码仓库、模型权重或数据下载链接，附录亦未披露实现细节与许可信息。训练数据方面，ASAP 的规模与划分已有描述，但爵士小品的 14 首原始录音与 126 首扩充版本的获取方式不明，他人难以逐行复刻表内数值，选型时应按原文窗口与容差重新实现评测流程。

工程选型上，若追求定位与速度的平衡，可优先考虑振荡器与 Ellis 类动态规划方法，并默认采用 3 s 窗口以兼顾精度与计算量。节奏简单且资源受限时，带力度加权的音符间时长方法可作为低成本备选，但应避免叠加时值扩展。PLP 更适合离线分析整体结构，不宜直接用于需要精确同步的现场跟随。原文配图可作为调试对照，观察预测是否系统性落在半拍或 1/4 拍位置，再决定是否增加相位校正。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 MIDI 符号事件，原文未披露采样率与跳长具体取值，滑动窗口为 3 s 与 5 s，容差为 ± 50 ms，原文未披露帧率与实时率
- **训练与评测数据**：ASAP 数据集含 236 首乐谱与 1,066 场古典钢琴演奏，另有 14 首爵士小品经 50%、66%、150% 与 200% 线性变速扩充至 126 首，标注经自动对齐或初速外推得到
- **算力与训练耗时**：原文未披露硬件型号与数量，无模型训练阶段，推理仅定性说明 5 s 窗口计算时间长于 3 s 窗口
- **核心超参数与配置**：无优化器与学习率等训练超参，方法为规则与信号处理，涉及自相关峰选择与动态规划惩罚等，但原文未披露具体取值
- **推理速度与部署开销**：原文未披露实时率、首拍延迟、吞吐与显存占用，仅说明 5 s 窗口计算时间长于 3 s 窗口
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开状态与获取方式，无法确认可直接运行的系统
- **附录与补充材料要点**：原文未设独立附录章节，参考文献覆盖节拍感知与动态规划等基础工作，未披露补充证明或许可限制

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.5/10** | 创新 5.2/10 | 技术严谨 6.6/10 | 实验充分 6.0/10 | 清晰度 5.7/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 3.9/10 | 工程/实践 4.4/10
- 排名：后50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24025598`
- 会议来源：[官方记录](https://zenodo.org/records/24025598) · [官方 PDF](https://zenodo.org/api/records/24025598/files/Paper_272.pdf/content)
- DOI：`10.5281/zenodo.24025598`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一滑动窗口管线统一复现多类经典估计子并给出自相关、FFT熵与动态规划完整公式推导。

- 核心优势：在ASAP公开集与126首扩展爵士集上以±50ms容差同时报告F1、Cemgil、Goto与µTEE多指标背离。

- 核心优势：新提平均速度误差µTEE与半拍归一化Single Beat Comparison分离速度估计与拍点定位失效模式。

- 主要短板：宣称实时流式低延迟却仅定性称5s窗口更耗时，未给出RTF、前瞻、帧延迟及硬件规格实测。

- 主要短板：地面真值依赖ASAP自动对齐与爵士开头重复音外推，且缺神经基线、统计检验与分数据集具体数值。

- 主要短板：方法节容差为10%到20%或±70ms而结果统一用±50ms，且µTEE均值对象表述含混并误标PLP文献编号。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
