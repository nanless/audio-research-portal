---
title: "SONATINE: Spatial Audio Understanding via Tool-Integrated Reasoning in Audio LLMs"
date: 2026-12-09
draft: false
tags: [音频问答, 声源定位, 工具增强与约束解码, 可验证奖励强化学习]
categories: [论文速递]
description: "针对单通道音频大语言模型缺失通道间线索且全段估计易被干扰源主导的问题，SONATINE 让模型只听 W 单声道并以时间窗为参数调用外部空间工具，在 SO-Bench 上以约 52 倍更少的空间问答样本超越 Spatial-Omni-7B，尤其在重度重叠下领先约 9 个百分点，代价是多轮推理增加延迟与上下文开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10637"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SONATINE 以时间窗为参数的外化空间测量与工具推理"
paper_digest_original_title: "SONATINE: Spatial Audio Understanding via Tool-Integrated Reasoning in Audio LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10637v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10637v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10637v1.pdf"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对单通道音频大语言模型缺失通道间线索且全段估计易被干扰源主导的问题，SONATINE 让模型只听 W 单声道并以时间窗为参数调用外部空间工具，在 SO-Bench 上以约 52 倍更少的空间问答样本超越 Spatial-Omni-7B，尤其在重度重叠下领先约 9 个百分点，代价是多轮推理增加延迟与上下文开销。"
paper_digest_reader_sections: [{"heading":"单通道语义听觉与多通道空间测量的结构矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SONATINE 的听测分离与多轮工具循环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四种空间工具的时频证据与实现细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"SONATINE-15k 构造与两阶段策略优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"SO-Bench 总体得分与六通道迁移表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"通用音频理解的保持情况","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"窗口监督消融与重度重叠下的鲁棒性","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现核对与工程选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Electrical and Computer Engineering, Seoul National University"],"name":"Donghun Kang"},{"affiliations":["Department of Electrical and Computer Engineering, Seoul National University"],"name":"Che Hyun Lee"},{"affiliations":["Department of Electrical and Computer Engineering, Seoul National University"],"name":"Sangkwon Park"},{"affiliations":["Interdisciplinary Program in Artificial Intelligence, Seoul National University"],"name":"Youngho Cho"},{"affiliations":["Department of Electrical and Computer Engineering, Seoul National University"],"name":"Jiheum Yeom"},{"affiliations":["Interdisciplinary Program in Artificial Intelligence, Seoul National University"],"name":"Junho Kim"},{"affiliations":["Department of Artificial Intelligence, University of Seoul"],"name":"Heeseung Kim"},{"affiliations":["Department of Electrical and Computer Engineering, Seoul National University","Interdisciplinary Program in Artificial Intelligence, Seoul National University","AIIS, ASRI, INMC, and ISRC, Seoul National University"],"name":"Sungroh Yoon"}]
paper_digest_abstract_sha256: "d0fcfd88609bb8c698dcfd742dd6fbb005115c4e4acae4b45da56e86bd4a36b6"
paper_digest_sidecars: {"citation.bib":{"sha256":"77f028d294cf3b7e473796891dec394170a8e0836e6419d4f5dd768e46c3f794","url":"/audio-research-portal/client/papers/2026-12-09/2612-10637/citation.bib"},"citation.json":{"sha256":"1364b5f64c37c9eb155e713bfd8c7c005d6664e6daf414534f52439489fa7ef5","url":"/audio-research-portal/client/papers/2026-12-09/2612-10637/citation.json"},"citation.ris":{"sha256":"674ff6739216874dbd5db5047c1ecbca1d425b53048b6b072e9c18e34ad2e1f5","url":"/audio-research-portal/client/papers/2026-12-09/2612-10637/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"96b537b3e0ba087ce28968a762c476411e0396c647b754bb2bb8c0ceb3bc268e","url":"/audio-research-portal/client/papers/2026-12-09/2612-10637/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5d13e8f4720c134128965e72f044333901ad6350def77bd0dbb7ca08b617bc95"
paper_digest_api_reader_plan_sha256: "f524f2a5e125a7daa9631e111c0bc825eb6bd0f15dc997a240ab7ffce9bf2055"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4c94d2dcd1859bd390bade71c5fe145687b30da3e137b25733007953ebeda0d5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "1623899dae008b51c497c3d6697db22b835006b66285d5d3853136594da3c9fc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "50958b9c5f326f7a1e6d242fa998382c4882b8841af5f5d65ce137e1cac52b97"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a4a7875391a044031d281e85388e910b389dbd2fbe4e0ea243751173f6370b03"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SONATINE 以时间窗为参数的外化空间测量与工具推理

> 英文题目：*[SONATINE: Spatial Audio Understanding via Tool-Integrated Reasoning in Audio LLMs](https://arxiv.org/abs/2612.10637v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.4/10 | 实验充分 8.1/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Donghun Kang：Department of Electrical and Computer Engineering, Seoul National University
- Che Hyun Lee：Department of Electrical and Computer Engineering, Seoul National University
- Sangkwon Park：Department of Electrical and Computer Engineering, Seoul National University
- Youngho Cho：Interdisciplinary Program in Artificial Intelligence, Seoul National University
- Jiheum Yeom：Department of Electrical and Computer Engineering, Seoul National University
- Junho Kim：Interdisciplinary Program in Artificial Intelligence, Seoul National University
- Heeseung Kim：Department of Artificial Intelligence, University of Seoul
- Sungroh Yoon：Department of Electrical and Computer Engineering, Seoul National University；Interdisciplinary Program in Artificial Intelligence, Seoul National University；AIIS, ASRI, INMC, and ISRC, Seoul National University

## 📌 核心摘要

**问题与瓶颈：** 空间音频理解要求在四通道一阶 Ambisonics（First-Order Ambisonics，FOA）录音上回答声源方向、距离、运动与空间关系问题，其中 W 为全向单声道通道，X、Y、Z 为方向分量。主流通用音频大语言模型仅接收单通道，无法直接利用通道间空间线索，而既有 FOA 路线把稠密多通道特征送入模型并训练空间编码器，可能以损伤通用音频理解为代价换取空间能力。空间测量也可外置为信号处理估计器，直接利用多通道物理关系计算方向等量并以文本提供给未改动的模型，但估计器对其输入窗内所有活动声源一视同仁，若在全录音上固定执行，持续存在的干扰源会污染目标测量。只有在目标清晰可闻且重叠有限的目标信息窗内才能得到可靠测量，因此可靠测量的关键是按问题自适应选择窗。

**核心思路与方法架构：** SONATINE 与最接近基线的实质差异是保留音频大语言模型原生单通道接口与权重通路不变，把多通道空间测量外置为 4 种可调用工具，并把时间窗作为每次调用的显式参数交由模型按问题与单声道听感选择。沿单条样本看，模型接收问题文本与单通道 W，先生成文本推理再发出工具调用，指定工具名与起止秒数及可选方位角与俯仰角。执行器在该窗内访问全部多通道信号，经短时傅里叶变换与伪强度向量等后端计算后返回结构化测量或聚焦指定方向的单声道裁剪音频，该观察拼入上下文后模型可继续调用直至在调用预算内给出置于 `<answer>` 中的短句答案。工具集包括基于伪强度向量投票的方向估计、逐点重复估计的轨迹、转向超心形波束加后滤波的空间裁剪与卷积加 Conformer 距离回归器，7B 训练冻结音频编码器与投影并全量更新思考语言模型，30B 则冻结基座与路由并只更新秩为 16 的低秩适配器，直击全窗测量混入干扰的根因。

**关键实验与核心代价：** 在 7,877 个问题的 SO-Bench 上，SONATINE 30B 经监督微调加组相对策略优化（Group Relative Policy Optimization，GRPO）后总分 60.78% 高于主要基线 Spatial-Omni-7B 的 57.47%，其中 7B 监督微调以约 52× 更少的空间问答轨迹实现 60.36% 高于 57.47%。仅提示闭源模型的跨越同样明显，Gemini 3.8 Flash 直接空间估计从 27.02% 提升到 73.86%，总分从 23.88% 提升到 40.55%。重叠分析显示差距在重度重叠下扩大，直接空间估计中 SONATINE 7B 在重度重叠桶取得 61.60% 高于 Spatial-Omni-7B 的 52.53%，而窗监督消融中目标信息窗在重度重叠下为 58.32% 高于全录音窗的 50.97%，首次调用落入参考窗比例从 43.07% 提升到 72.64%。通用能力保持上 MMAU 总分 SONATINE 7B 为 74.61% 高于 Spatial-Omni-7B 的 62.81%，接近未适配主干的 76.61%，以上均为问答准确率类指标，未涉及人工主观听测，代价是论文明确承认多轮工具调用增加推理延迟与上下文长度但未给出 RTF 或延迟实测，距离回归器本身含 38.72M 参数并在 199,250 个单源窗上训练。

**适用边界与深读导览：** 结论成立依赖方位角在 [-180°, 180°]、俯仰角在 [-90°, 90°] 的坐标定义，以及伪强度向量在直达声占优时频占优的假设，距离分支依赖训练与测试房间不相交划分与 EasyCom 房间体积 126 m3 与混响时间 0.645 s 推导的临界距离 0.797 m。未覆盖场景包括强混响与多源持续重叠下方向投票仍可能分裂、`speech_content` 类仅 18 条轨迹导致训练覆盖薄、六通道后端依赖实测阵列传递函数而无显式麦克风坐标，以及多轮调用在实时与端侧部署下的开销未经验证。深读应沿目标信息窗如何把语义听辨与空间测量解耦这条线索，核查窗选择在重度重叠下带来增益而在无重叠时增益收窄的现象，以及外置工具替换实现即可跨格式迁移的机制与边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 单通道语义听觉与多通道空间测量的结构矛盾

通用音频大语言模型通常只接受单通道输入，因而无法直接利用通道间的空间线索。一阶 Ambisonics 格式用 4 个通道记录声场，其中 W 通道是全景单声道混合，X 、Y 、Z 分别记录前后、左右与上下方向的变化。方位角描述水平方向，仰角描述垂直方向，距离描述远近。要回答声源在哪里、有多远或如何运动，模型必须获得跨通道的测量证据，而仅听 W 通道无法区分来自不同方向但频谱相似的声音。

#### 内化表示的代价

已有工作把空间信息内化到模型内部，例如从多通道频谱、强度向量或空间协方差中学习密集特征，再训练空间编码器或联合微调整个下游模型。这条路线以 Spatial-Omni-7B 为代表，它在 SO-Dataset 上使用约 787,000 个空间问答样本训练，并新增独立空间通道。这种改动可能改变原有的音频语言行为，需要大量空间标注，并把测量能力与特定录音格式绑定，更换阵列时往往需要重新设计输入结构并学习新的空间表示。

SONATINE 把语义听觉与空间测量分开。音频大语言模型通过原有接口只接收问题与 W 通道，全部 4 个通道的测量交由外部空间工具完成。模型在推理中交替产生文字推断与工具调用，每次调用需同时给出工具名与时间窗，工具在该窗内读取完整录音并返回结构化测量或指向性增强音频，观测结果写回上下文后再决定下一步，直至证据充足作答。四个工具分工覆盖方向估计、轨迹估计、指向性增强与距离估计，共用同一套参数与返回格式。模型可在有限调用次数内多次调用并累积观测，再综合全部证据作答。

#### 外化估计与窗口选择

把测量外化为固定信号处理流程同样不可靠，因为估计器会对输入窗内所有激活声源求平均。论文以狗吠与电视声为例，若对整段录音估计方向，持续存在的电视声会主导结果，只有当窗口内目标清晰可闻且重叠较少时，估计才准确。作者把这类窗口称为目标信息窗口，并用源重叠率刻画拥挤程度，即目标激活时间内与其他声源重叠的时间占比，分为无重叠、部分重叠与重度重叠三档。因此模型需结合问题与 W 通道可听内容，主动选择目标清晰且干扰较小的时段作为工具参数，只有满足该条件的测量才能作为可靠证据。

论文把任务形式化为给定 FOA 录音 \(\mathbf{A}\) 与自然语言问题 \(q\) 作答，评测使用 SO-Bench 的 7,877 道开放问答，覆盖 16 种任务并归为非空间感知、直接空间估计、空间定位与关系理解、复杂空间语义四类。每类取任务内无加权平均，总分取 16 个任务的无加权平均，分数越高越好。为学会这种选择行为，作者构建包含 14,990 条完整轨迹的 SONATINE-15k 数据集，用于监督微调，随后辅以分组相对策略优化进一步打磨工具使用策略。这一设置既检验直接测向测距，也检验把多次测量融入语义推理的能力，为比较内化对照方法与工具策略提供了统一口径。

### SONATINE 的听测分离与多轮工具循环

总览图把框架分为三部分，理解其对应关系有助于跟随后续张量与调用流程。左上展示单声道输入与冻结编码器的分离，右上展示三步调用轨迹，左下展示狗叫与电视声在 10 秒内的交错，右下对比不同窗口的估计结果。下面结合像素中的箭头、窗口与数值说明该循环如何运转。

[![原论文 Figure 1：Overview of the SONATINE framework.](https://arxiv.org/html/2612.10637v1/figure_1_v4.svg)](https://arxiv.org/html/2612.10637v1/figure_1_v4.svg)

*论文图 1：工具循环总览，单声道听觉与多通道测量分离，狗叫与电视声对比不同窗口结果（原论文 Figure 1）。*

图中模型只听到 W 单声道，编码器标注为冻结，语言模型标注为可调，且明确不新增空间模块。问题为狗在哪里，模型第一次选择 3.2 秒至 4.0 秒调用方向估计得到 plus 80 度，第二次换至 6.5 秒至 7.1 秒验证得到 plus 79 度，2 次一致后回答左侧 plus 80 度。下方时间轴显示狗在 plus 80 度间歇吠叫而电视在 minus 75 度持续存在，选窗避开了重叠段。若对整段估计则得到 minus 75 度，恰为干扰源方向，说明窗口选择决定了测量归属。

在第 \(i\) 步交互中，策略根据问题 \(q\) 、单声道 \(W\) 、工具集 \(\mathcal{T}\) 与历史推理 \(r\) 、动作 \(a\) 、观测 \(o\) 生成新的推理与动作。若动作为非终止，则必须同时给出工具编号 \(k_{i}\) 、时间窗 \(\tau_{i}\) 与可选参数 \(\boldsymbol{\eta}_{i}\) 。若为终止动作则直接输出答案。时间窗记为起止秒数区间，调用预算内可多次累积观测后再作答。

\[(r_{i},a_{i})\sim\pi_{\theta}\!\left(\cdot\mid r_{\lt i},a_{\lt i},o_{\lt i},q,W,\mathcal{T}\right),\qquad a_{i}=(k_{i},\tau_{i},\bm{\eta}_{i}),\quad\tau_{i}=[t_{i}^{\mathrm{start}},t_{i}^{\mathrm{end}}].\]

该式的物理直觉是把语义听觉与空间测量解耦，语言模型负责何时测、测哪里与测什么，信号处理负责具体计算。若窗口过长则混入电视等干扰，若过短则证据不足，极端下投票分散或候选翻转。记多通道录音为 \(\mathbf{A}\) ，窗内片段为 \(\mathbf{A}|_{\tau_{i}}\) ，工具映射为 \(T_{k_{i}}\) ，输出为 \(o_{i}\) 。观测仅汇总窗内时频证据，与窗外信号无关，因此选窗即选择证据总体。

\[o_{i}=T_{k_{i}}\!\left(\mathbf{A}|_{\tau_{i}};\bm{\eta}_{i}\right),\]

该式的统计直觉是观测仅汇总窗内时频证据，与窗外信号无关，因此选窗即选择证据总体。方向工具返回至多 3 个候选及其投票份额与扩散分数，轨迹工具返回随时间的主导方向序列，裁剪工具返回增强目标方向的单声道音频与能量比，距离工具返回米制数值。多次调用可验证一致性或补充不同声源的证据，开放权重模型的单题上限为 8 次回复，闭源提示上限为 4 轮工具加 1 轮答案。

### 四种空间工具的时频证据与实现细节

四个工具共享相同的时间窗参数与输出字段，更换录音格式时只需替换后端实现。方向估计对每个时频格计算伪强度向量，轨迹估计在窗内逐点重复该过程，裁剪利用波束与掩蔽提取目标方向音频，距离在 FOA 端用学习回归器，在 6 通道端用无学习物理公式。记 \(W_{f,t}\) 、\(X_{f,t}\) 、\(Y_{f,t}\) 、\(Z_{f,t}\) 为短时傅里叶变换系数，\(\mathbf{V}_{f,t}\) 为后三者构成的向量，\(\mathbf{I}_{f,t}\) 为伪强度向量。

\[\mathbf{I}_{f,t}=\operatorname{Re}\!\left\{W_{f,t}^{*}\mathbf{V}_{f,t}\right\},\qquad\mathbf{V}_{f,t}=[X_{f,t},Y_{f,t},Z_{f,t}]^{\top}.\]

该式的物理直觉是通道间的互谱关系指向主导声能的来波方向，取实部可抑制混响虚部的影响。若声场为理想单点源，所有时频格的方向一致，投票集中且扩散分数低。若为扩散场或多源重叠，各格方向分散求和相消，扩散分数趋高。下游把每个格的方向按能量突起加权投票，权重高者主导直方图峰值，峰值位置即方位角与仰角的估计，掩蔽与波束也复用该方向。

FOA 方向后端采用 256 点汉恩窗与 128 点跳跃并使用全部频带，能量取 W 与方向分量的平均功率，方位角与仰角由象限敏感反正切求得。为强调直达声突起，权重比较当前能量与前 4 帧同频最大能量，以对数比截断到 0 至 1 之间，全零时退回均匀投票。加权方向累入 5 度乘 5 度球面直方图并做 3 乘 3 平滑，按峰值取至多 3 个候选并在 25 度邻域抑制后于 20 度内加权精化，扩散分数为归一化强度和的补数。

距离在 FOA 端为 38.72M 参数的卷积与 Conformer 回归器，含 4 个残差卷积块与 8 层 8 头 Conformer ，在 199,250 个单声源窗上训练 30 轮并以 1 m 内准确率选点。6 通道端直接对原始阵列信号操作，采用 768 点窗与 384 点跳跃以匹配 1,020 个方向的阵列传递函数，用归一化匹配滤波得分投票并复用相同直方图流程。距离则先减去各向同性扩散场的方向响应底，再由平均直达占比换算直达混响比并按临界距离公式求得，房间体积取 126 立方米，混响时间取 0.645 秒，得临界距离 0.797 m ，全程未拟合评测标签。

### SONATINE-15k 构造与两阶段策略优化

SONATINE-15k 共含 14,990 条完整轨迹，来自 14,394 个不同 FOA 录音，覆盖 16 种任务。其中 11,990 条含至少一次工具调用，其余 3,000 条为无需空间信息的检测与计数任务。目标条件调用的窗口按自适应放置规则构造，先在预设范围取持续时长，再在目标激活段内优先选择独占拉伸，否则选择平均并发非目标数最小的位置，时长跨样本变化以避免学到固定长度。通过可靠性与一致性校验且答案与真值一致的轨迹才被保留，再由语言模型合成推理文本。

有监督微调在全部 14,990 条轨迹上进行 2 轮，只对助理轮的推理、序列化调用与最终答案计算交叉熵，系统与用户消息及工具观测均被掩除。Qwen2.5-Omni-7B 端冻结音频编码器与投影，全参数微调思考语言模型，优化器为 AdamW ，学习率为 \(1\times10^{-5}\) ，经 5% 线性预热后余弦衰减，全局批量为 64 。Qwen3-Omni-30B-A3B 端采用秩为 16 的低秩适配，作用于注意力与专家投影及词头，学习率为 \(1\times10^{-4}\) ，其余参数冻结，推理前将适配权重合并。

由有监督检查点出发再做分组相对策略优化，统一上限为 200 步或 24 小时，每步采样 32 题，每题生成 8 条可执行轨迹，单次更新批量为 256 条且不重复使用。单条至多 7 轮交互、768 个新词与 10,240 上下文，采样温度为 1.0 ，核采样参数为 0.9 与前 50 截断，相对系数为零。奖励只看最终答案区间，数值任务采用带零罚地板与衰减尺度的有界函数，记误差为 \(e\) ，地板为 \(f\) ，尺度为 \(\tau\) 。

\[\rho(e;f,\tau)=\frac{1}{1+\max(e-f,0)/\tau},\]

该函数的统计直觉是在容差内不惩罚小误差，超出后按相对超差平滑衰减到零，避免不同量纲任务的梯度量级失衡。例如方位角取 5 度地板与 7.5 度尺度，仰角取 5 度与 4.5 度，距离取 0 与 0.5 m ，起始时间取 0.1 秒与 0.25 秒，关系与标签任务只抽取主张再二值比对，不可解析或异常得零并截断到 0 至 1 之间。评测时开放权重模型贪心解码，每轮至多 768 新词与 16,384 上下文，闭源模型经原生函数调用实现相同工具接口，解码温度均为 0 。

### SO-Bench 总体得分与六通道迁移表现

评测协议把 16 个任务分为四类并取无加权平均，通用模型只听 W 通道且无工具，内化基线使用各自学习的空间表示，SONATINE 使用统一工具接口。所有分数均为百分比，越高越好。主表包含 7 个通用模型、3 个内化基线与 6 个 SONATINE 变体，下面先看 SO-Bench 总表。

| Model | Non-Spatial Perception | Direct Spatial Estimation | Complex Spatial- Semantic | Overall |
| --- | --- | --- | --- | --- |
| Qwen2.5-Omni 7B | 20.47 | 33.73 | 13.20 | 27.20 |
| Spatial-Omni-7B | 57.83 | 78.01 | 32.58 | 57.47 |
| Gemini 3.8 Flash | 25.48 | 73.86 | 26.67 | 40.55 |
| SONATINE 7B (SFT) | 62.62 | 74.14 | 42.26 | 60.36 |
| SONATINE 7B (SFT + GRPO) | 62.17 | 75.36 | 42.90 | 60.65 |

主表显示开放权重通用模型总体仅为 22.35% 至 27.47% ，说明单通道输入缺乏跨通道线索。SONATINE 7B 有监督总体达 60.36% ，超出同骨干的 Spatial-Omni-7B 的 57.47% 约 2.89 个百分点，30B 有监督为 59.41% ，继续优化后分别达 60.65% 与 60.78% 。闭源提示同样有效，Gemini 3.8 Flash 由 23.88% 升至 40.55% ，其中直接空间估计提升 46.84 个百分点，说明外化测量无需改动权重即可带来空间能力。

跨格式评测在 EasyCom 的 6 通道头戴阵列录音上构造 350 题，每类 70 题，含单人方位角误差、左右关系准确率、顺序条件方位角误差、位置条件转录错误率与单人距离误差。FOA 训练的策略保持参数、提示与输出字段不变，仅替换后端为直接操作 6 通道的实现，内化基线则把 6 通道近似转换为 FOA 后输入。下面对比该表中的 5 列指标。

| Method | Single-speaker azimuth MAE (∘) ↓ | Left–right accuracy (%) ↑ | Order-conditioned azimuth MAE (∘) ↓ | Location-conditioned WER (%) ↓ | Single-speaker distance MAE (m) ↓ |
| --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-7B (base) | 21.7 | 50.0 | 35.7 | 63.7 | 1.177 |
| JAEGER | 22.8 | 50.0 | 32.7 | 99.9 | 1.106 |
| Spatial-Omni-7B | 85.9 | 48.6 | 83.7 | 78.2 | 0.387 |
| SONATINE 7B (SFT + GRPO) | 10.1 | 60.0 | 28.5 | 61.6 | 0.329 |

该表显示 SONATINE 7B 在 5 项上均为最优，单人方位角误差为 10.1 度，左右准确率为 60.0% ，顺序条件方位角误差为 28.5 度，位置条件错误率为 61.6% ，距离误差为 0.329 m 。相比之下 Spatial-Omni-7B 在两项方位角上分别达 85.9 度与 83.7 度，检查发现其在 140 个方位角预测中有 94 个恰为 minus 100 度，与目标相关系数接近零，呈坍缩而非跟踪。单声道基线虽在前端附近误差较小，但左右准确率仅 50.0% ，并未真正分辨方向。

### 通用音频理解的保持情况

为检验空间适配是否损伤原有语义能力，作者在 MMAU 的 1,000 题与 MMAU-Pro 的 3,356 题单音频闭式子集上统一用前 20 秒单声道无工具评测，排除立体声空间题。总体取声音、音乐与语音三域的无加权平均，准确率越高越好。下面先看分域数字表，再看总体条形图。

| Method | MMAU Overall | MMAU-Pro Overall |
| --- | --- | --- |
| Base Audio LLM (Qwen2.5-Omni-7B) | 76.61 | 59.08 |
| Spatial-Omni-7B | 62.81 | 43.59 |
| SONATINE 7B (SFT) | 74.51 | 55.88 |
| SONATINE 7B (SFT + GRPO) | 74.61 | 56.50 |

分域表显示未适配的 Qwen2.5-Omni-7B 在 MMAU 总体为 76.61% ，在 MMAU-Pro 总体为 59.08% 。SONATINE 7B 有监督分别为 74.51% 与 55.88% ，继续优化后为 74.61% 与 56.50% ，在声音、音乐与语音三域均高于 Spatial-Omni-7B 的 62.81% 与 43.59% ，也高于 JAEGER 的 39.10% 与 32.43% 。两阶段结果接近，说明策略优化未引入额外遗忘，保留原生输入通道与紧凑适配集是关键。

条形图把上述总体数字可视化，深色为未适配基线，青绿色为 SONATINE 两阶段，灰色为两个内化基线，横轴为总体准确率。左侧为 MMAU ，右侧为 MMAU-Pro ，每组 5 条由上到下依次为基线、有监督、继续优化、Spatial-Omni 与 JAEGER ，数值直接标在条端，下面结合像素中的条长说明排序。

![原论文 Figure 2：Overall retention on MMAU and MMAU-Pro.](/audio-research-portal/images/papers/2612.10637/figure-2-4a8c8eb3420b6768.png)

*论文图 2：通用音频理解保持率条形图，比较基线与空间适配模型在两套基准的总体准确率（原论文 Figure 2）。*

图中基线条最长，SONATINE 两条紧随其后且长度接近，在 MMAU 均为约 74.5% ，在 MMAU-Pro 分别为 55.9% 与 56.5% 。Spatial-Omni 明显更短，约为 62.8% 与 43.6% ，JAEGER 最短，约为 39.1% 与 32.4% 。排序在两基准上一致，且 SONATINE 与基线的差距远小于内化基线，支持外化设计更少干扰原有语义行为的判断，但仍未完全恢复基线水平。

### 窗口监督消融与重度重叠下的鲁棒性

为验证自适应选窗的因果作用，作者固定 Qwen2.5-Omni-7B 与 2,977 条直接估计轨迹，只改变窗口监督，比较全录音、高能量与目标信息三档。高能量窗取 W 通道 0.1 秒帧平均能量最高的连续段，且与目标信息窗长度预算相同，仅位置不同。评测用 2,791 道直接估计题，按重叠率分为无、部分与重度三桶，另以首轮落在参考窗内的比例度量是否学到选窗行为。

| Setting | Containment (%) | Direct estimation task Overall | Source overlap None | Source overlap Heavy |
| --- | --- | --- | --- | --- |
| Full recording | 43.07 | 71.35 | 82.02 | 50.97 |
| High-energy window | 54.54 | 71.71 | 82.30 | 52.85 |
| Target-informative window | 72.64 | 72.31 | 79.65 | 58.32 |
| Spatial-Omni-7B | – | 78.01 | 92.16 | 52.53 |
| SONATINE 7B (SFT+GRPO) | 80.62 | 75.36 | 82.27 | 61.60 |

该表显示目标信息监督总体为 72.31% ，高于全录音的 71.35% 与高能量的 71.71% ，优势在重度重叠下扩大到 58.32% ，分别领先 7.35 与 5.47 个百分点。首轮包含率为 72.64% ，分别领先 29.57 与 18.10 个百分点，说明监督确实教会了选窗。记模型所选窗为 \(I\) ，参考最小重叠窗为 \(R\) ，以交集时长占比度量包含率。

\[\operatorname{Containment}(I,R)=\frac{|I\cap R|}{|I|},\]

该式的统计直觉是只看首轮在参考窗内的比例，避免后续验证窗稀释评价。值为 1 表示完全落在目标独占段内，为 0 表示完全错开。构造窗与参考窗的平均包含率达 0.9768 ，远高于随机放置的 0.4994 ，说明构造规则接近理想最小重叠。下图以时钟声为例展示重度重叠下的两步验证，下面结合像素中的标注与表格数值说明其过程。

[![原论文 Figure 3：Case study of adaptive window selection under heavy source overlap.](https://arxiv.org/html/2612.10637v1/appendix_case_study.svg)](https://arxiv.org/html/2612.10637v1/appendix_case_study.svg)

*论文图 3：重度重叠下时钟方位角的两步嵌套验证案例，首窗选独占前缀后窄窗复测（原论文 Figure 3）。*

图中时钟从 0.004 秒持续到 19.05 秒，重叠率达 87.3% ，仅开头约 2 秒为独占。模型首轮选择 0.0 秒至 2.0 秒，得到方位角 56.2 度，扩散分数为 0.80 ，投票份额仅 0.27 ，显示证据弥散。随后在嵌套的 0.0 秒至 1.5 秒复测得 57.7 度，2 次一致后输出 56.2 度，与真值 58.4 度相差 2.2 度。第二轮特意用更窄窗验证而非重复同一观测，体现了互补证据的策略。

主模型在全量数据上首轮包含率达 79.98% ，继续优化后为 80.62% ，表明已稳定选择目标信息窗。直接空间估计总体上 SONATINE 7B 继续优化后为 75.36% ，低于 Spatial-Omni-7B 的 78.01% 约 2.65 个百分点，但在重度重叠下以 61.60% 反超 52.53% 约 9.07 个百分点。这一交叉说明平均数掩盖了拥挤场景的差异，选窗的价值恰在干扰最强时显现，也是论文最有力的鲁棒性证据。

### 适用边界、复现核对与工程选型建议

上述结论成立依赖若干前提。数据效率的 52 倍比较针对 Spatial-Omni-7B 的约 787,000 个空间问答样本估计与 SONATINE-15k 的 14,990 条轨迹，但距离回归器另用 199,250 个单声源窗训练，其标量标签成本较低且模型仅 38.72M 参数。监督微调在全部轨迹上进行 2 个轮次，策略优化每步采样 32 个问题并展开 8 条可执行轨迹，7B 到达 200 步共用 6,400 个问题实例，30B 受 24 小时限制止于 150 步共用 4,800 个问题实例。

#### 统计口径与跨格式边界

SO-Bench 总分是 16 个任务无加权平均，先在任务内平均，再在类别内与全部任务上取无加权平均。speech_content 在训练中仅 18 条，count_sources 在评测中仅 34 题，平均数对小样本任务敏感。跨格式结论基于 EasyCom 的 350 道问题，每类任务 70 道，共 5 类，房间体积与混响时间作为先验代入临界距离公式，未使用评测标签拟合，但阵列传递函数与混响时间仍需事先已知。

未验证的范围同样明确。推理需多轮生成与工具执行，作者自述会增加延迟与上下文长度，但原文未披露延迟、实时率与显存的具体数值。通用保持只在单声道前 20 秒与闭式选择题上验证，覆盖 MMAU 的 1,000 题与 MMAU-Pro 的 3,356 题单音频子集，未覆盖长时、多音频或开放生成。闭源提示评测时间为 2026 年 9 月 23 日，接口行为可能随版本变化。Spatial-Omni 对比使用 Hugging Face 修订版 6e1adab 的检查点，与后续手稿修订值可能不一致。

#### 复现细节与工程选型

复现时应区分三件事。训练数据方面，SONATINE-15k 由 SO-Dataset 训练划分构造，取自 14,394 段独立录音，含 11,990 条带工具调用轨迹与 3,000 条无工具轨迹，房间划分不重叠，附录给出窗口、奖励与评分细节。计算方面，7B 在 4 张 H100 上到达 200 步，30B 在 8 张 H100 上受 24 小时限制止于 150 步，有监督与策略优化的学习率与冻结边界均已公开。本次未发现可验证的作者代码、权重与数据链接，复现需按附录自行实现四工具与评分器，不能默认资源可直接下载运行。

工程选型上，若已有单通道音频大语言模型且需快速获得空间能力，优先考虑外化工具而非新增空间编码器，尤其在重叠严重、录音格式多变或需保留通用语义时。工具策略保持原有单声道输入通路，只在选定窗内调用信号处理后端，因而通用音频理解下降较小。若追求无重叠下的极限测向精度，内化对照方法在直接估计平均数上仍有约 2.65 个百分点的领先，可权衡延迟与精度的要求。试听与案例对照时，建议先听 W 单声道判断目标可闻段，再检查首轮窗口是否落在独占段，并观察扩散分数与投票份额是否支持二次验证，避免只看最终角度而忽略证据质量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：FOA 为 4 通道声场记录，模型听 W 单声道，工具读全通道。FOA 方向用 256 点汉恩窗与 128 点跳跃，裁剪用 512 点窗与 256 点跳跃，6 通道用 768 点窗与 384 点跳跃，语言模型输入重采样到 16 kHz，阵列端操作原始 48 kHz 信号。
- **训练与评测数据**：SONATINE-15k 共 14,990 条轨迹，来自 14,394 个 FOA 录音，覆盖 16 种任务，其中 11,990 条含工具调用。SO-Bench 评测含 7,877 题，MMAU 取 1,000 题，MMAU-Pro 取 3,356 题单音频闭式题，EasyCom 迁移评测含 350 题。
- **算力与训练耗时**：Qwen2.5-Omni-7B 在 4 张 H100 上训练至 200 步，Qwen3-Omni-30B-A3B 在 8 张 H100 上受 24 小时限制训练至 150 步，音频编码器与投影在训练中保持冻结。
- **核心超参数与配置**：有监督微调 2 轮，全局批量 64，7B 全参数学习率为 1e-5 经预热余弦衰减，30B 用秩 16 低秩适配学习率为 1e-4。策略优化每步 32 题每题 8 条轨迹，温度 1.0，相对系数为零，奖励截断到 0 至 1 之间。
- **推理速度与部署开销**：开放权重模型贪心解码，每轮至多 768 新词与 16,384 上下文，单题至多 8 次回复，闭源提示至多 4 轮工具加 1 轮答案。论文指出多轮调用增加延迟与上下文长度，原文未披露延迟与显存数值。
- **开源产物与协议状态**：本次未发现可验证的作者代码与权重下载链接，原文未披露公开仓库地址，复现需按附录自行实现工具后端与评分流程。
- **附录与补充材料要点**：附录给出四工具前后端实现，距离回归器结构与训练细节，轨迹构造的自适应放置规则，奖励与评测指标对照，重叠分桶与包含率定义，以及时钟案例的完整两步轨迹。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10637v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SO-Bench 总分 60.78% 高于同主干 Spatial-Omni-7B 的 57.47%，重度重叠下以 61.60% 高于 52.53% 达 9.07 个百分点。

- 核心优势：MMAU 总分 74.61% 高于内化基线 62.81% 并接近未适配主干 76.61%，首调落入参考窗比例从 43.07% 提升到 72.64%。

- 主要短板：直接空间估计子项最高为基线 78.01%，SONATINE 30B 的 75.66% 与 7B 的 75.36% 均落后，未实现全面领先。

- 主要短板：论文承认多轮工具调用增加推理延迟与上下文长度但未给出 RTF 或延迟实测，实时部署开销未经验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
