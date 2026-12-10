---
title: "Pikaia Chord: Strictly Causal Cross-Architecture Stereo Transformers for Full-Duplex Turn-Taking"
date: 2026-12-09
draft: false
tags: [轮次切换, 模型集成, Transformer, 严格因果, 流式处理]
categories: [论文速递]
description: "论文解决严格因果条件下区分话轮保持与真正让渡、区分附和声与真正打断的问题，方法是用 93.88M 参数的三检查点 25 Hz 立体声变换器做对数几率融合加 32 毫秒提交器，在 TurnBench v1 测试集上取得打断第一与话轮结束第二，代价是中位延迟上升与多重触发及较大的集成体积。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10640"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "严格因果双通道全双工话轮检测：三检查点跨架构融合与 32 毫秒提交"
paper_digest_original_title: "Pikaia Chord: Strictly Causal Cross-Architecture Stereo Transformers for Full-Duplex Turn-Taking"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10640v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10640v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10640v1.pdf"
paper_digest_primary_task: "轮次切换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"method","id":"method.model-ensemble","label":"模型集成"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"setting","id":"setting.causal","label":"严格因果"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "模型集成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文解决严格因果条件下区分话轮保持与真正让渡、区分附和声与真正打断的问题，方法是用 93.88M 参数的三检查点 25 Hz 立体声变换器做对数几率融合加 32 毫秒提交器，在 TurnBench v1 测试集上取得打断第一与话轮结束第二，代价是中位延迟上升与多重触发及较大的集成体积。"
paper_digest_reader_sections: [{"heading":"全双工话轮为何不能只靠静音时长与单通道语音活动","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"48 kHz 到 32 毫秒提交的端到端因果流程与实质增量","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"因果声学前端、双架构变换器与对数几率融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"事后附和重标注、跨度目标与泄漏边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"官方测试排名、延迟与误报约束下的得失","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"集成方式、重采样稳定性与前缀因果审计","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"计分多重触发、集成体积与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Pikaia AI"],"name":"Xuanxuan Lin"}]
paper_digest_abstract_sha256: "321c7ab798f577b284ed6af8a6391efc25bc6be4448b239a47ce3406db0be0f2"
paper_digest_sidecars: {"citation.bib":{"sha256":"251024ab45338c9d90a1f91fc7fd2f40b9682b54a8fe37bfe8f0c6989ccdcd76","url":"/audio-research-portal/client/papers/2026-12-09/2612-10640/citation.bib"},"citation.json":{"sha256":"5184353af91ac483dfa629c5903dab230fa936846137a3d6cd56fdb5a398aad7","url":"/audio-research-portal/client/papers/2026-12-09/2612-10640/citation.json"},"citation.ris":{"sha256":"5ac14f240756da6cad94303a5831579e494e2142fc4078686ab19f151f42fa6f","url":"/audio-research-portal/client/papers/2026-12-09/2612-10640/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"49ac8e14c3a609649da015b3bb9c77625ccd37462552dd2e9216a412a3f646de","url":"/audio-research-portal/client/papers/2026-12-09/2612-10640/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5971d6436b0ba15150820ba06ae3dc6b1f3bb12584dafe9342c94653c759dfe8"
paper_digest_api_reader_plan_sha256: "9d0004e38b7ac8f0f0c6fdbe34ca023106084be984614218b6aae59804dc15e1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "636d16ebbb1ca6c6a8a0234cf97e3ff047f1fa1f81da484750403427acd414a1"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "ceeefddf9f512de478f4558ffc4126feba5d8cdb025c46746a73c6bff6a42273"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4058a9c259a34d6193746c91b244d70a01ad877e9165e8bf93e4e579b35b3481"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "bdb51ccca028c5ba4b99578002a888f0d628873fcd6e7f33b3613252126ff232"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 严格因果双通道全双工话轮检测：三检查点跨架构融合与 32 毫秒提交

> 英文题目：*[Pikaia Chord: Strictly Causal Cross-Architecture Stereo Transformers for Full-Duplex Turn-Taking](https://arxiv.org/abs/2612.10640v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination) → [模型集成](/audio-research-portal/papers/?concept=method.model-ensemble)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[严格因果](/audio-research-portal/papers/?concept=setting.causal)；[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 8.0/10 | 清晰度 6.6/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.1/10


## 👥 作者与机构

- Xuanxuan Lin：Pikaia AI

## 📌 核心摘要

**问题与瓶颈：** 口语对话轮次管理需要从双通道录音判断说话人何时让出话轮与听者何时抢占话轮，输入为 48 kHz 隔离立体声，输出为严格因果时间戳，即时刻 t 的判定只能使用 t 及之前音频。固定静音阈值与半双工语音活动检测把话轮内停顿误判为结束，又把 yeah 与 mhm 类短促应答当作抢话，而文本级联路线引入识别延迟并丢失韵律与跨通道重叠线索。TurnBench v1 把上述现象形式化为轮次结束与打断两项检测任务，并在 15% 误报率上限下按召回率排名，要求不打断中间停顿且不把伴随性应答误报为打断。

**核心思路与方法架构：** 与此前单骨干提交相比，实质增量是用 3 个检查点跨架构集成替代单一预测器并在对数几率空间融合，同时保留因果声学前端与 32 ms 提交时钟。48 kHz 立体声经 8 阶因果 Butterworth 低通与 3 倍抽取得到 16 kHz 流，再按 20 ms 跳长提取 50 Hz 下每通道 86 维特征并因果下采样至 25 Hz。表示同时送入 10 层旋转位置编码模型与 2 个 10 层 SwiGLU ALiBi 模型，合计 93.88 M 预测器参数，输出每说话人 14 个概率并按权重融合，冻结的 Silero VAD 6.3 权重提供 32 ms 原生时钟，提交引擎读取最新完整 40 ms 帧，保证零前视并在流关闭时仅在精确时长处触发结束事件。

**关键实验与核心代价：** 在 116 个对话官方 Test 集上，打断任务召回率 0.991 高于 Kuroko 的 0.989，误报率 0.073 低于对方的 0.074，但中位延迟 568 ms 高于对方的 557 ms。轮次结束任务召回率 0.981 低于 Kuroko 的 0.983，误报率 0.066 高于对方的 0.065，中位延迟 634 ms 高于对方的 619 ms，而低分位延迟低 35 ms 与高尾 90 分位低 141 ms。相对此前 Pikaia-Duplex Pro v6，轮次结束召回率从 0.927 变为 0.981，误报率从 0.090 变为 0.066，中位延迟从 385 ms 变为 634 ms，打断召回率从 0.965 变为 0.991，误报率从 0.051 变为 0.073，中位延迟从 380 ms 变为 568 ms。38 个对话 Dev 消融显示，关闭确认分支使轮次结束从 98.58% @ 7.53% 变为 96.22% @ 6.96%，仍有 553 个命中的正窗产生多次触发，整文件批量因果推理实时系数约为 0.025，但该值含输入输出与多配置解码，未度量 32 ms 在线服务延迟。

**适用边界与深读导览：** 结论仅在英语双人隔离录音与 TurnBench v1 允许多次触发的计分下成立，未覆盖单通道混合、混响多人、非英语与闭环人机交互中智能体语音改变用户时序的情形。值得细读的权衡是原始神经分离度很高而提交器仍依赖多候选与确认分支维持召回，由此带来的事件多发与延迟代价需要在阈值无关评测与单动作控制下重新审视。

## 🔗 开源与复现资源

- 论文所列链接：<https://theagenticdatacompany.com/open-yap-1k/license> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/otoearth/otoSpeech-full-duplex-turn-104h> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/otoearth/otoSpeech-full-duplex-turn-104h/blob/main/LICENSE.md> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/SesameAILabs/turnbench/blob/main/results/leaderboard-test.json> — 链接可访问（HTTP 200）

- 论文所列链接：<https://turnbench.sesame.com> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 全双工话轮为何不能只靠静音时长与单通道语音活动

日常对话中说话人会在句中停顿但保留话轮，听者也会发出嗯、对、是这类短促附和而不抢话轮。若系统只用固定静音门限或半双工语音活动判断，就会把句中停顿误判为结束而抢话，也会把附和误判为打断。研究生初学时容易把静音等同于让渡，原文首先纠正这一直觉，强调韵律、句法与双通道重叠才是协调信号。

文本级联路线把语音先转写再判断话轮，会引入识别解码延迟，并丢失细粒度的韵律与跨通道重叠线索。声学未来语音活动预测曾证明不依赖文本也能预测话轮转移与附和，但只预测未来有声与否还不够区分抢话与附和。论文要解决的是纯音频、严格因果条件下的两类显式判决。

TurnBench v1 把问题形式化为两项任务。话轮结束检测要求在说话人真正让出话轮时触发，且在句中停顿处不触发。打断检测要求在听者趁对方持有话轮而夺取话轮时触发，且在附和处不触发。输入是隔离的 48 kHz 立体声连续对话，每个上报时刻 \(t\) 只允许使用小于等于 \(t\) 的音频，排序按测试集召回率，误报率上限为 15%。

已有路线各有缺口。紧凑纯音频模型参数小、延迟低，但难以建模长上下文与双通道交互。语音语言模型路线联合识别与状态，延迟与文本依赖较重。立体声连续流路线更接近本题，如 Kuroko 用约 14.9M 参数单主干加 32 ms 检测与多候选解码。Pikaia Chord 的核心问题是在此严格因果与双任务约束下，如何用更大跨架构集成换取更高召回，同时如实交代多重触发与延迟代价。

### 48 kHz 到 32 毫秒提交的端到端因果流程与实质增量

与作者此前提交 Pikaia-Duplex Pro v6 相比，Pikaia Chord 共享零个预测主干权重，改动集中在四处。第一是事后附和重标注配合训练发行数据，第二是 93.88M 参数的三检查点跨架构集成，第三是 48 kHz 到 16 kHz 再到 32 ms 的严格因果提交流程，第四是在允许每窗多次触发的 v1 计分下做诊断记账。理解全文可抓住这条主线。

下面以 1 秒立体声输入贯穿流程。每通道 1 秒在 48 kHz 下为 48,000 个采样点，先经共用因果滤波降至 16 kHz 得到 16,000 点。声学前端以 20 ms 跳长输出 50 Hz 特征，即每秒 50 帧。下采样至 25 Hz 后每秒 25 个神经帧，每帧 40 ms。集成输出每说话人 14 个概率，再由 32 ms 提交时钟读取并触发话轮结束与打断事件。

下图是原文给出的端到端流程，阅读时先看左右分叉再看汇合。左侧为 48 kHz 双通道输入，中部上方为神经分支，下方为语音活动检测分支，右侧为提交器。两分支吃同一因果 16 kHz 流，提交器负责把不同帧率对齐且不引入未来信息。

![原论文 Figure 1：End-to-end strictly causal streaming pipeline of Pikaia Chord.](/audio-research-portal/images/papers/2612.10640/figure-1-0387461db63af3f8.png)

*论文图 1：端到端严格因果流程：共用因果滤波流分出神经分支与语音活动检测分支再汇入提交器（原论文 Figure 1）。*

该图的关键是两条支路都不向前看。神经分支为 25 Hz，语音活动检测分支为 32 ms 原生时钟，提交器按映射关系取最近已完成的神经帧。图中标注的 86 维因果特征、14 头每说话人、多候选与文件尾处理，分别对应后文前端、集成与解码器。像素中未出现任何未来帧箭头，与零前瞻文字说明一致。

时钟对齐的目标是让每个 32 ms 节拍 \(k\) 只读已完成的 40 ms 神经帧 \(j\)。记节拍可用音频上限为 32 ms 乘 \(k+1\)，神经帧完成时刻为 40 ms 乘 \(j+1\)，要求前者不小于后者。\(k=0\) 时尚无完整神经帧，原文用中性默认值填充，这是严格因果的边界处理。

\[j(k)=\left\lfloor\frac{4(k+1)}{5}\right\rfloor-1,\]

该式的统计直觉是向下取整实现保守读取，40 ms 与 32 ms 的最小公倍关系决定了 0 到 32 ms 的神经滞后。当 \(k\) 增大时，\(j(k)\) 单调非减且永不超前。若把映射改为向上取整或直接插值，就会引入未来 40 ms 信息而破坏因果。输出的 \(j\) 直接决定解码器此刻能看到哪个概率帧，进而驱动候选开启、确认与打断分支的状态更新。

### 因果声学前端、双架构变换器与对数几率融合

标准多相重采样使用对称有限冲激响应滤波，会引入未来前瞻。原文在最终推理与第 4 阶段和第 5 阶段特征准备中改用单向零初态 8 阶巴特沃斯低通无限冲激响应滤波，截止频率为 7,400 Hz，以 float64 计算再转 FP32，之后做相位零点 3 倍抽取。每个 16 kHz 输出点 \(m\) 只依赖小于等于 \(3m\) 的 48 kHz 输入，群延迟只把能量向后推移。

声学前端在因果 16 kHz 流上每通道计算 86 维 50 Hz 特征。80 维为因果对数梅尔谱，窗长 25 ms 即 400 点，右补零至 512 点做傅里叶变换，左补 80 点保证第 \(i\) 帧只读区间内样本。另有 6 维能量与跨通道线索，刻画当前能量、相对 3.0 秒因果最大值的起伏、高低频倾斜、能量一阶差分、双通道能量差与高频相对能量。

\[\begin{aligned} \displaystyle\bigl( \displaystyle 0.10\,E,\;\;0.15\,C_{-12,0}(E-M_{150}),\;\;0.20\,C_{-10,10}(H-L), \\ \displaystyle 0.25\,C_{-8,8}(\Delta E),\;\;0.15\,C_{-12,12}(E_{s}-E_{o}),\;\;0.10\,(H-E)\bigr). \end{aligned}\]

该式的物理直觉是把绝对能量与相对变化解耦。第一项保留整体响度，第二项用裁剪突出相对近期最大值的跌落，第三项用高低频差刻画清浊与通道特性，第四项捕捉能量跳变，第五项比较说话人与对方能量，第六项反映高频占比。裁剪函数 \(C\) 把极端差值限幅，避免爆音主导梯度。若能量持续平稳，差分与相对项趋近于零，模型更依赖长时保持概率而非瞬时静音。输出的 6 维与 80 维梅尔谱拼接成 86 维，直接送入下采样主干。

#### 双架构主干与 25 Hz 立体声建模

两类架构都把 50 Hz 严格因果下采样至 25 Hz，每帧对应最新 16 kHz 样本区间，并在一次分批前向中对称输出双说话人各 14 个概率。输出覆盖有声、话轮声明、附和、保持、4 个自身未来有声跨度、4 个对方未来有声跨度、话轮结束事件与打断事件。张量记为 \((B,2,14,T_{25})\)，其中 \(B\) 为 batch，2 为说话人，14 为头数。

下表是两类架构的规格对照，阅读时重点比较参数量、位置编码、融合方式与训练目标。左侧为旋转位置编码家族，右侧为带线性偏置与门控的家族。两者下采样、融合与注意力窗设计不同，构成互补归纳偏置。

| Property | PikaiaStereoRoPE (Stage 5b) | PikaiaStereoTB (Stage 4b & Stage 3b) |
| --- | --- | --- |
| Exact parameters | 27,315,470 (27.32M) | 33,284,110 (33.28M) per checkpoint |
| Ensemble weight / step | 0.45 (EMA step 1,000) | 0.30 (S4b, step 400) + 0.25 (S3b, step 300) |
| Backbone (10 layers) | Pre-LN RoPE [4], d=512,8H,dff=1536, GELU | RMSNorm [21] ALiBi [6] SwiGLU [5], d=512,8H,dff=1344 |
| Causal attention window | W=1000 (40.0s max; 50%-overlap window, 20–40s steady context) | W=500 (20.0s/layer, 199.6s 10-layer attention lookback; 499-frame carry streaming) |

表中 RoPE 模型为 27,315,470 参数，集成权重为 0.45。两份 ALiBi 模型各为 33,284,110 参数，权重分别为 0.30 与 0.25，三者合计 93.88M 参数且不含语音活动检测权重。RoPE 用 40.0 秒窗与起始加权帧损失，ALiBi 用多尺度因果空洞卷积与跨度级目标。输入归一化一侧用固定训练统计量，另一侧用可学习线性投影，这是概率尺度差异的来源之一。

不同检查点因架构与帧级或跨度级目标不同，概率尺度差异很大。原文报告负暂停下 \(1-p_{hold}\) 的 90 分位从 0.076 跨到 0.706，若直接线性平均会被高尺度分支主导。作者因此在对数几率空间加权融合，先裁剪至 \(10^{-5}\) 到 \(1-10^{-5}\) 再取对数几率。

\[p_{\mathrm{ens}}=\sigma\!\Bigl(0.45\,\operatorname{logit}(\tilde{p}_{\mathrm{RoPE\text{-}S5b}})+0.30\,\operatorname{logit}(\tilde{p}_{\mathrm{ALiBi\text{-}S4b}})+0.25\,\operatorname{logit}(\tilde{p}_{\mathrm{ALiBi\text{-}S3b}})\Bigr),\]

该式的统计直觉是把概率映射到无界实数轴再做线性组合，等价于在几率层面投票而非在概率层面平均。当某个分支输出 0.99 而另一分支输出 0.60 时，线性平均仍偏高，对数几率融合对极端确信更敏感但受权重约束。若三者都输出 0.5，对数几率为零，融合仍为 0.5。若某分支饱和至裁剪边界，其对数几率约为正负 11.51，不会溢出。融合后的 \(p_{ens}\) 经逻辑函数压回 0 到 1，直接驱动 32 ms 解码器的保持、声明与事件头阈值。

### 事后附和重标注、跨度目标与泄漏边界

训练只用两份英语立体声对话语料。OpenYap-1K 为无脚本双通道对话，缓存内训练与开发子集共 1,465 个对话、906.4 h。第 3 阶段用 v2 标注，第 4 阶段与第 5 阶段用下述 v3 重标注。otoSpeech Turn 104h 为 TurnBench 训练发行，子集含 206 个训练对话与 26 个验证对话，作者记录训练时长为 51.5 h。开发集与测试集不进入梯度与归一化统计。

朴素能量切分会把嗯、是这类短附和当成话轮声明，导致模型在句中停顿误报结束、在附和处误报打断。因标注可离线计算而不违反推理因果，作者对第 4 阶段与第 5 阶段采用双侧自隔离事后规则。先以 160 ms 间隙合并语音段，最短 80 ms。若上游掩膜中附和占比不小于 0.35 且时长不大于 1.50 秒，则判为附和，避免把以附和词开头的长话轮误杀。

另一条规则要求双侧隔离且对方持有话轮。自身段不长于 1.00 秒，前后各空出至少 1.00 秒，对方在开始前 2.00 秒内活跃并在结束后 1.00 秒内延续或恢复。修正后的双侧条件避免把停顿后短收尾误判为附和。剩余段判为话轮声明，再派生保持、结束事件、打断事件与 8 维未来语音活动目标，其中打断起始取前 0.60 秒，训练时跨度可扩展至 27 帧与 45 帧。

训练目标随阶段变化。第 5 阶段用 0 到 1.2 秒起始加权二元交叉熵并给附和正样本加权。第 4 阶段用跨度最大值、起始平滑最大值与暂停跨度最小值等跨度级目标，并做梅尔泄漏增强。优化层面每轮内用指数滑动平均检查点，按 oto 验证与内部开发验证的复合损失选择，oto 权重在不同子阶段取 0.55 至 0.75。跨轮则用 38 个开发对话比较架构与解码器并锁定工作点，这是后文需要警惕的调参复用。

泄漏记账明确 4 条边界。梯度隔离成立，但历史跨阶段特征缓存可能复用，因此只对最终推理与第 4 阶段和第 5 阶段准备路径验证纯无限冲激响应执行。内部 OpenYap 切分误用加盐哈希按会话编号取模而非说话人无关切分，第 3 阶段记录 1,438 个训练对话而第 4 阶段记录 1,447 个，不能排除两者验证重叠。oto 只用单标注人，测试集 116 个对话的参考标注完全不可见，最终推理直接跑原始 48 kHz 文件。

### 官方测试排名、延迟与误报约束下的得失

评测协议是理解结论的前提。开发集为 38 个对话、438.45 min，测试集为 116 个对话、1,371.93 min，测试参考标注不公开。排名按测试集召回率，误报率高于 15% 即失去资格。延迟报告触发相对参考时刻的分位，含中位与高尾。作者同时报告 v1 允许每正窗多次触发时的开发集首配数，以及关闭确认分支后的重解码，这是判断 headline 召回是否虚高的关键。

下表为 2026 年 12 月 2 日官方快照，含两项任务的排名、召回率、误报率与中位延迟。阅读时先看作者行与最接近对手行，再看此前提交行，最后看开发集行与测试集行的漂移。同一快照内比较才有意义，不可把开发集数直接当测试最优证据。

| System | End-of-Turn (EOT, 30 systems) Rk | End-of-Turn (EOT, 30 systems) Rec. | End-of-Turn (EOT, 30 systems) FPR | End-of-Turn (EOT, 30 systems) p50 | Interruption (INT, 31 systems) Rk | Interruption (INT, 31 systems) Rec. | Interruption (INT, 31 systems) FPR | Interruption (INT, 31 systems) p50 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pikaia Chord (Ours, Test) | #2 | 0.981 | 0.066 | 634 | #1 | 0.991 | 0.073 | 568 |
| Kuroko [19] | #1 | 0.983 | 0.065 | 619 | #2 | 0.989 | 0.074 | 557 |
| OpenYap Turn [18] | #3 | 0.978 | 0.077 | 298 | #6 | 0.983 | 0.075 | 602 |
| Pikaia-Duplex Pro v6 (C2) (prior Pikaia) | #12 | 0.927 | 0.090 | 385 | #12 | 0.965 | 0.051 | 380 |
| Pikaia Chord Official Dev (38 convs) | — | 0.986 | 0.075 | 644 | — | 0.997 | 0.069 | 561 |

表中 Pikaia Chord 在测试集打断任务排名 31 个系统第 1，召回率为 0.991，误报率为 0.073，中位延迟为 568 ms。在话轮结束任务排名 30 个系统第 2，召回率为 0.981，误报率为 0.066，中位延迟为 634 ms。两任务误报率均低于 7.5%，不到 15% 上限的一半。相对此前提交，话轮结束召回率提升 5.4 个百分点而误报率下降 2.4 个百分点，打断召回率提升 2.6 个百分点而误报率上升 2.2 个百分点。

#### 与最强对手及延迟分布的细读

与同快照 Kuroko 相比，打断任务作者以 0.991 对 0.989 在召回率与误报率同时占优，中位延迟高 11 ms。话轮结束任务作者落后 0.002 召回率，中位延迟高 15 ms，但低分位低 35 ms 而高尾低 141 ms。OpenYap Turn 话轮结束中位延迟仅 298 ms 但召回率与误报率组合不及作者，说明低延迟不等于同等约束下最优。任何跨表混用延迟分位的笼统最优断言都不成立。

开发集到测试集的漂移不大但方向不同。话轮结束误报率从 0.075 降至 0.066，召回率从 0.986 降至 0.981。打断误报率从 0.069 升至 0.073，召回率从 0.997 降至 0.991。触发率上话轮结束每分钟从 27.82 升至 28.88，打断从 13.84 升至 15.38，而打断按会话中位反而下降，说明上尾会话拉高了均值。缺少人工听测，结论只在 TurnBench 自动计分口径下成立。

下图与下表把 headline 召回拆到解码器分支。图为开发集话轮结束消融条形图，横轴为召回率，条旁标注误报率与中位延迟。表为同集成下重解码的分支消融，含首配计数与事件量。阅读时注意首配数不等于净移除效应，因为多分支可覆盖同一窗口。

![原论文 Figure 2：Selected TurnBench Dev EOT decoder ablations (all on the same 38-conversation Dev split and neural…](/audio-research-portal/images/papers/2612.10640/figure-2-85f0bf5662ac30b8.png)

*论文图 2：开发集话轮结束解码器消融条形图：关闭确认与移除文件尾事件的召回变化（原论文 Figure 2）。*

图中从上到下召回率依次为 98.58%、98.58%、97.53%、96.22%、94.91%。去掉早期让渡分支后召回率与误报率不变，中位延迟从 644 ms 升至 661 ms，低分位增加约 90 ms。移除精确文件尾事件损失 20 个尾轮真正例，关闭候选确认降至 96.22% 且误报率降至 6.96%。两者同关则降至 94.91%，与表 3 最后一组开发集重解码一致。

下表是对应的数字版本，阅读时重点看真正例与误报数的净变化，而非只看召回率小数。早期让渡分支移除后真正例与误报数均为零变化，但多触发正窗从 1,480 降至 1,415。关闭确认后总事件从 12,198 降至 7,450，每分钟从 27.82 降至 16.99，误报率降 0.56 个百分点而召回率降 2.36 个百分点。

| Variant | Task | Recall (TP) | FPR (FP) | p10/p50/p90 (ms) | Events (/min) | Δ vs. Primary |
| --- | --- | --- | --- | --- | --- | --- |
| Primary (Pikaia Chord) | EOT | 0.9858 (1,877) | 0.0753 (80) | 170 / 644 / 1,202 | 12,198 (27.82) | Baseline |
| Drop armed_neural (r7) | EOT | 0.9858 (1,877) | 0.0753 (80) | 259 / 661 / 1,217 | 11,606 (26.47) | 0 TP, 0 FP, +17ms p50 |
| Stream-only (drop EOF) | EOT | 0.9753 (1,857) | 0.0753 (80) | 171 / 642 / 1,180 | 12,166 (27.75) | −20 TP (−1.05pp) |
| Confirmation disabled (confirm=0) | EOT | 0.9622 (1,832) | 0.0696 (74) | 209 / 649 / 1,196 | 7,450 (16.99) | −45 TP (−2.36pp), −6 FP |
| Primary (Pikaia Chord) | INT | 0.9971 (346) | 0.0686 (256) | 327 / 561 / 1,274 | 6,066 (13.84) | Baseline |
| Drop claim_rise (r3) | INT | 0.9914 (344) | 0.0670 (250) | 330 / 563 / 1,279 | 4,829 (11.01) | −2 TP (−0.58pp), −6 FP |

表中打断分支的效应较小。去掉上升分支损失 2 个真正例并减少 6 个误报，召回率从 0.9971 降至 0.9914。低误报参考在打断上保持真正例不变而减少 22 个误报，中位延迟增加 23 ms。持续分支首配真正例为零，原文明确未单独重解码而不推断净效应。首配统计中确认分支占 4,813 次触发但仅 100 个首配真正例，说明大量触发为同一窗内重复，这是 v1 计分下必须披露的代价。

### 集成方式、重采样稳定性与前缀因果审计

集成消融在同轮同 576 候选话轮结束搜索下比较 5 种融合，覆盖 6.5%、7.5% 与 8.0% 三档训练误报预算。比较对象含单 RoPE、双模型对数几率、三模型线性平均、三模型对数几率与按头特化加权。延迟列为 5 折样本外中位，另有 500 次半分稳定性。阅读时按预算分档看，不可跨预算直接比绝对召回率。

下表摘选三档预算下的代表行，完整 15 行对比见原文完整 Table 4，本精简表未列出的行与列不参与最优断言。重点是三模型对数几率是否为所选规则，以及它相对线性平均与单模型的延迟与最坏折误报变化。

| Budget | Ensemble Variant | 5F-OOF Rec. @ FPR | OOF FN / FP | 5F-OOF p50 | Worst-Fold FPR | 500H Rec. @ FPR (p95) |
| --- | --- | --- | --- | --- | --- | --- |
| fpr6p5 | stage5b_solo (RoPE only) | 98.21% @ 6.96% | 34 / 74 | 663.0 ms | 9.27% | 97.87% @ 6.85% (10.23%) |
| fpr6p5 | ens_logit_543 (log-odds) | 98.27% @ 6.77% | 33 / 72 | 655.0 ms | 8.29% | 98.01% @ 6.82% (9.94%) |
| fpr6p5 | ens_spec (head-specialized) | 98.16% @ 6.77% | 35 / 72 | 658.0 ms | 8.84% | 97.94% @ 6.78% (9.92%) |
| fpr7p5 | ens_logit_543 (log-odds) | 98.37% @ 7.24% | 31 / 77 | 636.0 ms | 10.73% | 98.37% @ 7.80% (11.30%) |
| fpr8p0 | ens_logit_543 (log-odds) | 98.53% @ 8.00% | 28 / 85 | 635.0 ms | 11.22% | 98.47% @ 8.21% (11.57%) |

在 6.5% 预算下，所选三模型对数几率与线性平均同为 33 个漏检与 72 个误报，但最坏折误报率从 8.84% 降至 8.29%，样本外中位低 3 ms。在 7.5% 预算下，它比线性平均多 2 个漏检但少 5 个误报，中位最低为 636.0 ms。在 8.0% 预算下，它在错误数上优于线性平均，与单 RoPE 同为 28 个漏检与 85 个误报但中位低 24 ms。按头特化在 8.0% 下误报略低，但在低预算下漏检更多，因此未被选中。

重采样显示候选族在开发集内稳定，但不代表说话人无关泛化。最终训练折中位选择器下，500 次 19 对 19 随机半分无一超过 15% 误报阈值，话轮结束 95 分位误报率为 11.43%，打断为 10.71%。但 38 个开发对话仅含 26 位说话人，多数验证对话与训练对话共享说话人，且 5 个对话话轮结束误报率超 15%，最高达 40.0%。历史纯语音活动规则基线漏检更多，但候选网格与文件尾处理不同，只能视为历史系统比较而非单因素消融。

因果审计用零尾排除法检验截断前缀与整文件推理是否一致。取 3 个开发对话各做 4 个嵌套截断，共 12 个切点，比较截至最后完整 32 ms 节拍的全部常规流事件。文件尾事件严格落在截断时刻，不向前回填，这是审计能成立的语义前提。

下表为 12 切点的累计核对，阅读时先看失配列是否为零，再看语音活动差异与概率漂移量级。最大概率漂移在 1e-7 量级，40.032 秒切点为零，符合浮点重算预期而非因果泄漏。

| Cut Point tcut (s) | Last 32 ms Tick | Max VAD Diff | Max FP32 Diff | Checked Entries (3 Convs) | Mismatches |
| --- | --- | --- | --- | --- | --- |
| 200.000 (40 s aligned) | 200.000 s | 0.0 | 5.96×10−7 | 548 (230 + 239 + 79) | 0 |
| 137.370 (arbitrary) | 137.344 s | 0.0 | 5.96×10−7 | 410 (195 + 171 + 44) | 0 |
| 72.011 (non-aligned) | 72.000 s | 0.0 | 7.15×10−7 | 212 (83 + 106 + 23) | 0 |
| 40.032 (single window) | 40.032 s | 0.0 | 0.0 | 137 (54 + 75 + 8) | 0 |
| Total (12 cuts) | Zero tail excl. | 0.0 (exact) | ≤7.16×10−7 | 1,307 | 0 |

表中累计核对 1,307 个常规流事件条目，失配为零，语音活动差异精确为零，FP32 最大漂移不超过 7.16×10-7。四个切点覆盖 40 秒对齐、任意小数与非对齐情形，三个评估档均纳入比较。若任一切点出现回填或失配，严格因果主张即不成立。当前结果只覆盖所测 3 个对话与 12 切点，不是对全部 38 个开发对话的形式化证明。

### 计分多重触发、集成体积与复现边界

第一个边界来自 TurnBench v1 计分本身。提交工作点含候选确认分支，在开发集产生 12,198 个话轮结束事件中的 4,813 个。关闭确认后召回率降 2.36 个百分点至 96.22%，但 1,832 个已匹配正窗中仍有 553 个触发两次以上，说明多候选与早期让渡路径仍会重复触发。严格每暂停只允许一次动作的控制器与逐帧概率的无阈值评估仍是未来工作，汇总召回率不可直接等同于可部署动作数。

第二个边界是集成体积与在线服务未知项。三变换器共 93.88M 预测参数外加语音活动检测权重，整文件批量实时率约 0.025，但未测每步 32 ms 在线服务的 95 分位延迟与增量缓存内存，也未与等参数单架构集成比较。需要低内存或低延迟选型时，紧凑单主干仍可能是更优权衡，原文明确把同预算单主干训练留作未来工作。

第三个边界是语言、通道与闭环范围。训练与评估均为英语双说话人隔离录音，不自动迁移到单通道混合、混响多人房间、非英语或智能体自身发声会改变用户时机的闭环交互。单标注人、梅尔泄漏增强未重算全部能量线索、内部切分用加盐哈希等问题，也限制了对标注噪声与说话人泛化的外推。按会话尾部方差已有实例，个别会话误报率远高于均值。

复现需要区分三件事。本文训练得到的模型权重与推理代码尚无法确认公开可用，读者当前无法直接获取运行。数据需门控获取且不重分发，OpenYap-1K 需数据使用协议，otoSpeech 需研究许可。报告给出的是不可逆聚合指标、消融与结构规格，可用于复现流程与诊断口径，但不能直接复刻权重。工程选型上若追求打断召回与误报平衡，该集成有测试集证据，若追求极低延迟或单机部署，应先验证在线延迟并考虑更小主干与关闭确认分支的低误报工作点。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 双通道输入，因果 8 阶巴特沃斯低通 7,400 Hz 后 3 倍抽取至 16 kHz，50 Hz 声学前端与 25 Hz 神经帧，32 ms 提交时钟，零前瞻
- **训练与评测数据**：OpenYap-1K 缓存 1,465 个对话共 906.4 h，加 otoSpeech Turn 104h 子集 206 个训练对话与 26 个验证对话，排除 TurnBench 开发集与测试集梯度与归一化
- **算力与训练耗时**：原文未披露训练用 GPU 型号与数量，推理记录为 Python 3.11.13、PyTorch 2.7.1 加 cu128、SciPy 1.17.1，允许 TF32 关闭
- **核心超参数与配置**：RoPE 权重 0.45 与 ALiBi 两检查点权重 0.30 加 0.25，对数几率裁剪 1e-5，10 层 512 维 8 头，注意力窗 1,000 与 500 帧
- **推理速度与部署开销**：整文件批量因果推理实时率约 0.025，开发集 656.3 s 处理 438.45 min，测试集 2,014.0 s 处理 1,371.93 min，未测单步在线延迟
- **开源产物与协议状态**：训练语料为门控获取不重分发，模型权重与推理代码及原始预测文件当前未公开，仅发布聚合指标与结构说明
- **附录与补充材料要点**：原文无独立附录，正文内含泄漏记账、前缀因果审计、重采样稳定性与 Oracle 可分性诊断及失效会话说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.10640v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：打断任务 116 对话 Test 以召回 0.991 误报 0.073 双超 Kuroko 的 0.989 与 0.074 位列 31 系统第 1 名。

- 核心优势：轮次结束低分位延迟比 Kuroko 低 35 ms 且高尾 90 分位低 141 ms，展现尾延迟优势但中位与召回未胜出。

- 核心优势：12 切分累计 1307 个常规流事件零失配且 VAD 差分零漂移，验证零前视严格因果链路。

- 主要短板：轮次结束召回 0.981 低于 Kuroko 的 0.983 且误报 0.066 高于 0.065，中位延迟 634 ms 高于 619 ms 未全面领先。

- 主要短板：相对此前提交打断误报从 0.051 升至 0.073 中位延迟从 380 ms 升至 568 ms，且批量实时系数约 0.025 未度量 32 ms 在线服务延迟。

- 主要短板：Dev 仅 38 个对话却 26 个说话人与训练重叠且 5 个对话轮次结束误报率超 15% 最高达 40.0% 尾部方差大。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
