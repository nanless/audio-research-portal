---
title: "Who Says What? Controlling Speaker Assignment in Joint Audio-Video Generation"
date: 2026-12-11
draft: false
tags: [音视频生成, 生成模型, 基准测试, 注意力机制]
categories: [论文速递]
description: "针对联合音视频生成中指定说话人常被场景先验覆盖的问题，论文以冻结采样下的视觉说话状态参考与对比剧本引导联合约束角色，在 LTX 上将整剧本依从相对提升 75% 并将双重赋值满足提高至 3.3 倍，在 MOVA 上将逐句依从提升 4.3 个百分点，代价是约五成至近八成的额外生成耗时与 MOVA 转写精度的轻微下降。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14429"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "谁在说话：冻结采样下视觉与文本联合控制对话角色"
paper_digest_original_title: "Who Says What? Controlling Speaker Assignment in Joint Audio-Video Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14429v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14429v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14429v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.generative","label":"生成模型"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.attention","label":"注意力机制"}]
paper_digest_primary_method: "生成模型"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对联合音视频生成中指定说话人常被场景先验覆盖的问题，论文以冻结采样下的视觉说话状态参考与对比剧本引导联合约束角色，在 LTX 上将整剧本依从相对提升 75% 并将双重赋值满足提高至 3.3 倍，在 MOVA 上将逐句依从提升 4.3 个百分点，代价是约五成至近八成的额外生成耗时与 MOVA 转写精度的轻微下降。"
paper_digest_reader_sections: [{"heading":"多人对话生成中指定谁说话为何难以落实","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结生成器下视觉参考与对比剧本如何联合改写采样","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"面部状态编辑与时空局部约束如何保留自然运动","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"注意力读数与词数划分两种参考排期","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"配对剧本下整剧本依从与双重赋值满足的定量提升","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"部件互补、状态有效性与推理开销","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Indiana University Bloomington"],"name":"Yu Wang"},{"affiliations":["Indiana University Bloomington"],"name":"Juhyung Ha"},{"affiliations":["Indiana University Bloomington"],"name":"Frangil M Ramirez"},{"affiliations":["Indiana University Bloomington"],"name":"Chaoqi Zhang"},{"affiliations":["State University of New York at Stony Brook"],"name":"Manikya Venkata Gnaneswar Villuri"},{"affiliations":["Indiana University Bloomington"],"name":"David J. Crandall"}]
paper_digest_abstract_sha256: "c643fa25685845f4da3bb9d8fd4ed05597ffcba3c6316ea14a21bc56f5cfe4b5"
paper_digest_sidecars: {"citation.bib":{"sha256":"b54788d334fe1235dac97f7836b379e46b3276c6c3c69cfb67dca8e85cde06c3","url":"/audio-research-portal/client/papers/2026-12-11/2612-14429/citation.bib"},"citation.json":{"sha256":"bbb649fc55b43d09489284ce42093501eea4e19ffbeb7581369c8172cd35ce8d","url":"/audio-research-portal/client/papers/2026-12-11/2612-14429/citation.json"},"citation.ris":{"sha256":"d2be2d67b145d4cc83e553ec98f471f97e2507943e282a83aa40c6c555da0c1a","url":"/audio-research-portal/client/papers/2026-12-11/2612-14429/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0f7b7941ec072d8d74d4a691e28202e960ee206b75d40bbe513aef14c782ea34","url":"/audio-research-portal/client/papers/2026-12-11/2612-14429/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "de6cb8d1952b161ae4043bd1dcd3ad408819629c9fe2785f3686bd766182f306"
paper_digest_api_reader_plan_sha256: "1fe188bd6c7818b79e3417afddfcff987f49608f06edc3ab506b18493069db40"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c0f651da76c91ef13abe02a441e1ff30f9fc4f98acfb151293f7f26a5f98c772"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "fc667feee4d83100e82c19cdb015b15253834cdaa890c3970e75a5e4862afaa8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4741ef2ca2c7cfa109e8fda1cc79957b458657a48a0969b25b270ffd61d9db02"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e9538423cb37da26ef33737de2aafc7a781dcac23dd83cdd4cd77659c40bd96d"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 谁在说话：冻结采样下视觉与文本联合控制对话角色

> 英文题目：*[Who Says What? Controlling Speaker Assignment in Joint Audio-Video Generation](https://arxiv.org/abs/2612.14429v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 6.4/10 | 工程/实践 5.3/10


## 👥 作者与机构

- Yu Wang：Indiana University Bloomington
- Juhyung Ha：Indiana University Bloomington
- Frangil M Ramirez：Indiana University Bloomington
- Chaoqi Zhang：Indiana University Bloomington
- Manikya Venkata Gnaneswar Villuri：State University of New York at Stony Brook
- David J. Crandall：Indiana University Bloomington

## 📌 核心摘要

**问题与瓶颈：** 联合音视频生成可根据一张多人首帧与指明每句说话人的脚本同时合成语音与画面，但常把台词分给错误的人，即使脚本已用外貌、位置或可见关系写清应由谁说，模型仍可能让一人主导对话，或在角色互换后给出几乎相同的分配。输入为包含多人的静态首帧与有序脚本，输出为数秒视频与音频，模型需自主生成音色、表情、时机与自然运动并保证每句由指定人物单独说出，现有原生生成的场景先验会压过显式指派，导致视频看似合理却不是用户要求的对话。

**核心思路与方法架构：** 与最接近的原生冻结生成相比，实质增量是在采样中用视觉与文本同时强化同一指派，不做任务训练，不提供目标语音、驾驶视频或时间戳。沿单条样本看，首帧先经人脸检测与 Gemma 3 把描述对应到人脸，再用 LivePortrait 为每句生成编辑参考图，张开指定说话人嘴部并闭合其余人物嘴部，保留外貌、姿态与排布，仅保留脸部邻域潜变量并按较小噪声水平送入生成过程，时序位置编码置于该句参考时刻附近窗口内供生成内容读取。文本侧构造保留原词但重排说话人的对比脚本，在同一潜状态下计算请求脚本与对比脚本的干净潜变量预测差，再以系数加回带视觉参考的预测，LTX 在第一阶段前 7 步取系数为 2，其余置 0，MOVA 另保留原生负提示与 5 倍无分类器引导。参考时刻在 LTX 由音频到文本注意力估计，取达到峰值一半以上的音频区间中点并固定，失败则回退到按词数划分，MOVA 直接按词数比例划分，24 帧每秒下 5 秒片段含 121 帧而 10 秒片段含 241 帧。

**关键实验与核心代价：** 在全部 864 个图文测试输入与 3024 句对话上，本文方法在原文指标 Whole-script adherence（整脚本依从，越高越好）上为 27.1%，高于最强可比基线原生 LTX-2.3 的 15.5%，对应原文报告的相对提升 75%。同一设置下原文指标 Both assignments satisfied（成对双指派全对，越高越好）在 384 个脚本对上本文方法为 12.0%，高于原生 LTX-2.3 的 3.6%，达到原生的 3.3 倍，而原文指标 Per-line speaker adherence（逐句说话人依从，越高越好）本文方法为 52.1%，高于原生的 41.5%。在 MOVA 全部 864 个输出上，原文指标 Mean WER（词错率，越低越好）本文方法为 0.251，高于原生 MOVA 的 0.196，构成可核对的转录代价，而原文指标 Exact transcript（精确转录，越高越好）在 LTX 上本文方法为 90.5%，与原生的 91.0% 基本持平。运动与同步代价很小，AMT 运动平滑度本文方法为 0.9946，对原生为 0.9947，DEVIL 运动动态为 0.203，对 0.201，可比的 1270 句上 SyncNet 平均绝对偏移为 188.8 ms，对 188.3 ms。联合条件在 LTX 每片段用 23 次模型前向，比纯文本多 5 次，中位成对耗时开销在 12% 至 26% 之间。人工核验显示自动判定的确认率在 LTX 为 95.7% 至 98.7%，在 MOVA 为 91.4% 至 96.0%。

**适用边界与深读导览：** 结论成立依赖首帧人物可见可定位、描述能唯一指向人脸、生成器自带语音与口型能力，不覆盖说话人出画、场外音、遮挡致可见证据不足仍计入分母、额外人物闯入或三人长对话等失效场景，MOVA 上词错率上升与感知缺陷增多也限制直接迁移。下文值得细看的是视觉说话态与文本对比在双方各自误判同一句时如何联合纠正，以及注意力自读定时与固定词数调度在整脚本与双指派指标上的分工与耗时权衡。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多人对话生成中指定谁说话为何难以落实

联合音频视频生成器以一张包含多人的首帧图像与一份按自然语言描述指定说话人的剧本为输入，同时合成语音与可见运动，模型可自行决定音色、表情、时机与身体动作。令人意外的是，即使剧本明确要求 2 人轮流发言，生成结果仍可能由一人主导对话。当把同一段对白的说话人安排互换后，原生模型仍可能给出几乎相同的说话人分配，画面与声音各自可信，却不是用户要求的对话。

论文假设这类错误主要源于模型学到的场景先验压过了显式的说话人指定，生成器更倾向于延续看似合理的场景，而非严格执行谁说哪一句。为了区分只是生成一段合理对话与真正响应指定安排，评测采用配对剧本设计。同一张首帧与同一段对白被使用两次，仅改变每句台词的归属，要求两次生成各自完全符合各自的安排，只有两次都满足才算通过双重赋值检验。

下面的基准示意有助于一次看清输入构造与评分流程，左侧展示首帧如何搭配两段对白并通过交换说话人形成四个图像剧本输入，中间给出 960 个主要输入按发言轮次与场景来源的构成，右侧概括从生成视频到逐句比对的评分链路。理解这张示意的左右对应关系，是理解后文全部依从性指标分母与分子定义的前提。

[![原论文 Figure 3：Benchmark inputs and evaluation.](https://arxiv.org/html/2612.14429v1/fig_benchmark.png)](https://arxiv.org/html/2612.14429v1/fig_benchmark.png)

*论文图 2：配对剧本基准构成与逐句评分链路：输入组合、轮次分布与依从指标（原论文 Figure 3）。*

基准共包含 240 张首帧，其中 120 张来自真实视频，120 张为生成图像，2 人场景 200 张，3 人场景 40 张。每张首帧搭配两段对白，分别对应 3 句的 5 秒片段与 4 句的 10 秒片段，每段对白再通过交换说话人形成两个剧本，由此得到 960 个主要输入，另有 120 个改写描述与单句重排输入，总计 1,080 个。测试集按来源族划分得到 864 个输入，包含 3,024 个对白行，评分时以自动转写与可见说话证据逐句比对，区分整剧本依从、逐句说话人依从、双重赋值满足与精确转写。

### 冻结生成器下视觉参考与对比剧本如何联合改写采样

#### 对比差值与联合预测的计算目标

与最近的原生联合生成流程相比，本文方法不做任何任务训练，也不提供目标语音、驾驶视频或人工时间戳，而是冻结生成器，仅在采样阶段叠加两类条件。视觉参考由首帧自动编辑得到，文本对比通过重排说话人构造反事实剧本。在 LTX 上使用 22B 蒸馏模型与 8 加 3 的两阶段更新，在 MOVA 上保留 360p 配置与 50 次更新，视频均为 24 fps，分别包含 121 帧或 241 帧，以对应 5 秒与 10 秒片段。

对比引导的计算目标是抽取谁在说话这一因素对预测的影响，排除对白内容本身的干扰。记 \(y_k\) 为第 \(k\) 次更新时的音视频联合隐状态，\(t_k\) 为从噪声到清晰数据的归一化流动时间，\(c^+\) 与 \(c^-\) 分别编码请求剧本与仅更换说话人的反剧本，\(m\) 区分视频与音频分支。\(D_{\theta}^{m}\) 表示冻结参数下的清晰隐变量预测，\(\varnothing\) 表示仅保留首帧而不附加视觉参考，以避免参考图像与反剧本冲突。

\[\begin{aligned} \displaystyle\Delta_{k,\varnothing}^{m} \displaystyle=D_{\theta}^{m}(y_{k},t_{k};c^{+},\varnothing) \\ \displaystyle-D_{\theta}^{m}(y_{k},t_{k};c^{-},\varnothing). \end{aligned}\]

两路无参考预测之差只在说话人安排不同时显现，若模型对指定不敏感，差值接近于零，对比引导便几乎不起作用。若差值在某些隐维度上幅值较大，说明请求与反事实剧本在此处分歧明显，放大该差值即可把采样推向请求的一侧。下一步联合条件的目标是把这一差值加回到带有视觉参考的请求预测上，系数 \(\lambda_k\) 同时作用于视频与音频分支，以统一增强文本侧的角色信号。

\[\widetilde{D}_{k}^{m}=D_{\theta}^{m}(y_{k},t_{k};c^{+},\mathcal{R}_{k})+\lambda_{k}\Delta_{k,\varnothing}^{m}.\]

#### 3 路预测汇合与注意力排期的图示对应

合并预测以带有参考的请求预测为基座，再叠加按强度缩放的剧本差值，当 \(\lambda_k\) 取零时即退化为仅视觉参考的预测，取较大值时文本对比主导方向，采样器据此更新音视频隐变量而不改动首帧与参考输入。在 LTX 上对比强度在第一阶段前 7 次更新取 2，其余取 0。下图左侧对应同一状态下的 3 路预测如何汇成最终更新，右侧对应音频到文本注意力如何读出每句台词的出现区间并固定参考时刻，理解左右两栏的箭头走向是理解后文时空约束的前提。

[![原论文 Figure 2：Training-free speaker control, illustrated for an A, A, B script.](https://arxiv.org/html/2612.14429v1/fig_method.png)](https://arxiv.org/html/2612.14429v1/fig_method.png)

*论文图 1：免训练说话人控制流程：三路预测汇合与注意力读出的参考排期（原论文 Figure 2）。*

左侧 3 路预测共享同一隐状态，右上公式中的基座来自请求剧本加视觉参考，对比项来自无参考的两路剧本之差，原始首帧条件始终保留。右侧热图按行归一化后取达到峰值一半以上的音频口令区间，方框标出区间，虚线标出中点 \(\tau_j\)，下方阴影窗口表示生成内容可读取对应面部口令的时间范围。一旦读出满足顺序、无重叠且互不相同的有效区间，参考时刻即被固定并用于剩余全部更新，否则沿用词数划分的备用时刻。

### 面部状态编辑与时空局部约束如何保留自然运动

视觉参考首先需要把剧本中的自然语言描述对应到首帧中的具体人脸，流程使用人脸检测器定位候选面孔，再由 Gemma 3 完成描述与面孔的关联。随后 LivePortrait 将指定说话人的嘴部打开，同时将其余人物的嘴部闭合，并保留各自的外观、姿态与空间排布。同一角色在不同台词复用同一张编辑图像，但仅在各自台词时段生效，从而把谁说谁听的可见状态与文本指定联系起来，而音色与动态口型仍由生成器自由合成。

参考图像不能直接替换输出帧，否则会锁定全场景姿态，因此只编码完整参考图并保留说话人与其余人物面部邻域的隐口令。构造输入时的目标是在保留口型线索的同时注入少量噪声，使其随采样进程逐渐清晰。记 \(r_j\) 为保留的清晰参考隐变量，\(\sigma_k\) 为 \(1 - t_k\) 的噪声水平，\(\eta\) 取 1 / 4，\(\epsilon_j\) 为阶段内固定的标准高斯噪声，参考口令接受与该低噪声水平一致的时间步条件。

\[r_{j,k}=(1-\eta\sigma_{k})r_{j}+\eta\sigma_{k}\epsilon_{j},\]

该加噪形式的统计直觉是参考始终比正在生成的视频更清晰，因为其噪声系数仅为生成噪声的 1/4，且随 \(t_k\) 增大而减小。采样初期参考仍带噪，避免过早强加细节，采样后期趋于清晰，提供稳定的说话与倾听状态。若噪声完全为零，参考可能过度主导外观，若噪声过大则口型线索被淹没。参考特征通过对生成视频与音频的注意力不断演化，而非静态粘贴，从而在引导说话活动的同时保留自然运动的自由度。

时空约束进一步限制参考的作用范围，保留的面部口令保持原始空间坐标，以附加条件方式参与注意力，而不替换任何输出帧。每条参考依据其参考时刻 \(\tau_j\) 设置时间位置编码，生成侧的视频与音频口令仅在该时刻附近的窗口内可读取对应参考。在 LTX 上该窗口为最接近 \(\tau_j\) 的三个时间位置，在 MOVA 上为按词数划分的台词区间。反向参考口令也只关注同窗口内的生成内容，而生成视频与音频之间的原始注意力保持不变，避免破坏音画同步结构。

### 注意力读数与词数划分两种参考排期

剧本只给出台词顺序，并不给出每句话在 5 秒或 10 秒片段中的实际出现时间，也没有任何人工时间戳或预生成草稿可用。LTX 与 MOVA 因此采用两种不同的排期策略，前者从生成过程中浮现的语音反推时机，后者按词数比例预先划分区间。两种策略都把每句台词的参考时刻固定为某视频时间网格点，并在剩余采样中保持不变，在有效读出出现之前仅使用首帧与对比引导推进生成。

在 LTX 上排期的计算目标是估计每句台词在输出片段时间轴 \(u\) 上的活跃区间，该轴区别于采样的流动时间 \(t_k\)。记 \(\mathcal{T}_j\) 为第 \(j\) 句台词的文本口令下标集合，\(A^{(k)}(u, q)\) 为第 \(k\) 次更新时选定层与头中位于片段时刻 \(u\) 的音频口令对文本口令 \(q\) 的注意力权重。实现中读取第 25 层第 30 头，从第四次更新之前开始尝试读出，避免过早的不稳定注意力误导排期。

\[s_{j}^{(k)}(u)=\sum_{q\in\mathcal{T}_{j}}A^{(k)}(u,q),\]

按词求和后的分数在台词实际发声时段形成峰值，取达到峰值一半以上的连续音频口令构成候选区间，其中点经取整得到 \(\tau_j\)。只有当所有区间长度为正、顺序与剧本一致且互不重叠并映射到不同参考帧时，才一次性激活并固定全部参考时刻，否则继续等待，至第一阶段结束仍无效则退回词数划分。MOVA 的合并预测则需同时保留原生无条件引导，目标是在 5 倍原生引导基础上再叠加说话人对比，记 \(c_{\mathrm{neg}}\) 为原生负向提示，区别于更换说话人的反剧本 \(c^-\)。

\[\begin{aligned} \displaystyle\widetilde{D}_{k}^{m}={} \displaystyle D_{\theta}^{m}(y_{k},t_{k};c_{\mathrm{neg}},\mathcal{R}_{k}) \\ \displaystyle+5\big[D_{\theta}^{m}(y_{k},t_{k};c^{+},\mathcal{R}_{k}) \\ \displaystyle-D_{\theta}^{m}(y_{k},t_{k};c_{\mathrm{neg}},\mathcal{R}_{k})\big] \\ \displaystyle+\lambda_{k}\Delta_{k,\varnothing}^{m}. \end{aligned}\]

该式的物理含义是原生引导负责整体质量与文本依从，对比项单独负责说话人指向，当 \(\lambda_k\) 为零时即退化为原生 MOVA 引导。在 MOVA 上 \(\lambda_k\) 在前 44 次更新取 2，后 6 次取 0，参考在全部 50 次更新中可用。在 LTX 上激活后的参考持续至第二阶段，参考隐变量在第一阶段末解码为图像再重新编码。两主干均非自回归逐帧生成，而是一次生成整段 5 秒或 10 秒片段，LTX 共 11 次采样更新，每片段共 23 次模型前向，其中包含注意力读出所需的额外开销。

### 配对剧本下整剧本依从与双重赋值满足的定量提升

#### 整剧本依从的主对比与词语角色分离

评测公平性建立在相同的 864 个测试图像剧本输入之上，整剧本依从与精确转写按 864 个视频计算，逐句说话人依从按其中 3,024 个对白行计算，双重赋值满足按 384 个剧本对计算，所有指标均为百分比且越高越好。联合条件与其消融共享原生 LTX 的初始音视频噪声，MOVA 两侧使用匹配随机种子并沿用相同的冻结评分器。评分器以 Whisper 提供转写与词时间，以人脸与身体线索跟踪首帧人物并用 TalkNet 判定每句的说话人，辅以嘴动检查，缺乏可见证据的行仍计入分母但不算成功，从而把词语正确与角色正确分开度量。

| Method | Whole-script | Per-line speaker | Both assign. | Exact transcr. |
| --- | --- | --- | --- | --- |
| MOVA-360p | 1.5 | 32.8 | 0.0 | 26.9 |
| Ovi | 0.0 | 15.6 | 0.0 | 68.2 |
| LTX-2.3 | 15.5 | 41.5 | 3.6 | 91.0 |
| Ours (on LTX-2.3) | 27.1 | 52.1 | 12.0 | 90.5 |

跨行趋势表明词语正确不等于角色正确，原生 LTX 在 91.0% 的视频中逐词复现对白，但要求每句均由指定角色单独说出时仅剩 15.5%，同一图像与对白的两种安排同时满足时仅 3.6%，对应 384 对中的 14 对，而 MOVA 与 Ovi 均为 0 对。联合条件将整剧本依从提升至 27.1%，相对增幅为 75%，双重满足提升至 12.0%，约为原生的 3.3 倍。为了直观理解配对检验的严格程度，下图展示一个 3 人测试图像在两种安排下的生成结果，其中 C 没有台词，每列帧取自对应台词时间中点，问号表示可见证据不足。

[![原论文 Figure 4：Comparison with joint audio–video generators.](https://arxiv.org/html/2612.14429v1/fig_baselines.png)](https://arxiv.org/html/2612.14429v1/fig_baselines.png)

*论文图 3：三人对话在两种说话人安排下的逐句归属对比：仅联合条件通过双重检验（原论文 Figure 4）。*

在左侧安排与右侧互换安排下，原生 MOVA、Ovi 与 LTX 均至少错配一句，或因他人加入而判定为多人参与，或因证据不足而无法确认。联合条件在两侧的四句台词中均被判定为指定角色单独说话，且转写保持正确。该示例也说明评分器记录行内多人参与为失败，即使并非同时说话，从而对保持倾听者沉默提出了明确要求。

#### 向 MOVA 迁移的子集稳定性与词语代价

说话人控制向第二主干的迁移在相同的 864 个测试输入上检验，MOVA 侧采用词数划分从第一次更新即提供参考，并保留原生引导系数。四个子集分别覆盖全部 3,024 行、5 秒的 1,296 行、10 秒的 1,728 行与 3 人场景的 448 行，增益以取整前差值按百分点计算，以考察不同时长与人数下的稳定性。

| Test subset | MOVA | Ours (on MOVA) | Gain |
| --- | --- | --- | --- |
| All test inputs | 32.8 | 37.1 | +4.3 |
| 5 s | 35.1 | 40.0 | +4.9 |
| 10 s | 31.0 | 35.0 | +3.9 |
| Three-person scenes | 20.8 | 25.4 | +4.7 |

全量上逐句依从从 32.8% 提升至 37.1%，增加 4.3 个百分点，相对增幅为 13.2%，且在 5 秒、10 秒与 3 人场景分别提升 4.9、3.9 与 4.7 个百分点，全部台词均由指定角色单独说出的视频从 24 个增至 32 个。代价是精确转写率下降 4.7 个百分点，整剧本依从下降 0.2 个百分点，说明在 MOVA 上角色增益伴随词语保真度的轻微损失，这也是后文需要结合人工检验与同步指标一起权衡的原因。

### 部件互补、状态有效性与推理开销

#### 去除任一条件与替换参考排期的影响

消融在与主表相同的测试输入、初始噪声与评分器下进行，每次仅去除或替换一个部件，以分离视觉参考与对比剧本各自的贡献。比较项包括去掉视觉参考、去掉对比引导、将编辑参考退化为未编辑首帧，以及将注意力排期替换为固定词数排期，所有数值为百分比且越高越好，精确转写用于检验词语保真是否被破坏。

| Variant | Whole-script | Per-line speaker | Both assign. | Exact transcr. |
| --- | --- | --- | --- | --- |
| Ours (full) | 27.1 | 52.1 | 12.0 | 90.5 |
| w/o visual references | 26.0 | 51.4 | 10.4 | 90.5 |
| w/o contrastive script guidance | 17.4 | 44.8 | 5.2 | 90.4 |
| references w/o speaking states | 23.5 | 49.5 | 8.9 | 89.8 |
| word-count reference schedule | 24.0 | 50.2 | 8.6 | 90.3 |

去掉任一条件都会降低三项依从指标，去掉视觉参考后整剧本依从仅从 27.1% 降至 26.0%，去掉对比引导则大幅降至 17.4%，说明文本对比是主要驱动而视觉参考提供关键补充。用未编辑首帧替代编辑参考会损失 3.6 个百分点，双重满足减少 12 对，证明描绘说话与倾听状态本身具有价值。用词数排期替代注意力排期会损失 3.1 个百分点，双重满足减少 13 对，证明从生成中读出的时机优于静态比例划分，而各变体的精确转写均保持在 90% 左右。

下图给出仅联合条件完整通过的一个测试剧本，三行共用同一图像、剧本与初始噪声，便于直接归因。首行去掉视觉参考时倾听者在第二句加入，次行去掉对比引导时 2 人在每句均有参与，第三行为联合条件的正确归属，图中多人标记表示行内多人参与而非同时说话。观察三行在第二句与第三句的标签差异，是理解互补如何同时纠正错位与多余参与的关键。

[![原论文 Figure 6：Joint conditioning resolves shared errors.](https://arxiv.org/html/2612.14429v1/fig_components.png)](https://arxiv.org/html/2612.14429v1/fig_components.png)

*论文图 5：陶艺双人对话中仅联合条件同时纠正倾听者加入与整句错配的逐句说话归属（原论文 Figure 6）。*

该例为陶艺作坊中的双人对话，三行图像共用同一首帧与台词，仅条件组合不同。首行在第二句出现倾听者加入，次行在三句均出现 2 人同时参与，只有第三行每句仅由指定人物发声而另一人保持倾听姿态。逐句对照可见，视觉参考有助于压住多余参与，对比引导有助于找回被淹没的指定说话人，两者叠加才实现整段剧本的完整依从。

#### 共享错误的修复与额外前向代价

联合条件在 17 个输入上实现了任一单独部件均失败而组合成功，覆盖 16 个来源族，其中 13 个是两部件各自转写完全正确却错配至少一句公共台词。配对计数显示联合相对原生新增 105 例成功而仅引入 15 例失败，视觉参考纠正了 52 处他人加入与 25 处错人代说。推理开销在匹配输入与相同分辨率下以中位数比较，LTX 计时从参考就绪至文件导出，MOVA 计时从预处理后至解码结束，纯文本对照用于分离视觉分支代价。

| Backbone, duration, GPU | Native | Text only | Ours |
| --- | --- | --- | --- |
| LTX, 10 s, H100 | 102.0 | 128.2 | 159.3 |
| MOVA, 10 s, H100 | 824.6 | 1114.6 | 1459.6 |

联合条件在 LTX 10 秒片段上中位数为 159.3 秒，约为原生的 1.55 倍，在 MOVA 上为 1,459.6 秒，约为原生的 1.78 倍。相对纯文本对照，联合分别多用 24% 与 31% 的时间，在 LTX 上对应 23 次模型前向与 11 次采样更新，比纯文本多 5 次前向，配对墙钟开销中位数在不同显卡与时长组为 12% 至 26%。MOVA 在 431 个 10 秒输入上经音视频解码计时为原生的 1.77 倍，说明角色控制的代价是可度量的额外采样与注意力计算。

### 假设边界、未验证条件与复现核对

#### 生成自由度与可见证据的边界

方法的隐含假设是增强指定可以压制场景先验，但生成器仍决定构图与运动，指定说话人可能在说话时离开画面，未出现在首帧的人物可能进入并抢占台词，即使要求固定机位或保留原班人马仍可能出现额外人物。部分片段因人物离帧或唇动与音频不匹配而缺乏可见证据，人工观看有时可凭声音辨认说话人，但自动评分仍将其计入分母而不算成功。另有片段显示在屏人物在画外对白期间张嘴，这些情况被单独报告同步指标而不混入依从分子。

在未验证的部署条件方面，运动与同步的自动化度量显示 LTX 上变化极小，AMT 平滑度为 0.9946 对 0.9947，DEVIL 动态为 0.203 对 0.201，在 1,270 个双方可测行上 SyncNet 平均绝对偏移为 188.8 ms 对 188.3 ms。MOVA 上归因覆盖率为 72.2% 对 73.2%，平均词错误率为 0.251 对 0.196。人工核验在 130 个视频的 455 行上，2 位标注者对是否通过的一致率为 95.2%，自动通过行的确认率为 LTX 95.7% 至 98.7%，MOVA 91.4% 至 96.0%。感知缺陷率在 LTX 上相近，在 MOVA 上联合条件更高，头部与身体运动偏好多为无明显差异。

#### 复现前提与工程选型

复现核对需要区分三件事，原文未提供可验证的公开代码、权重下载与可直接运行系统的说明，基准声明将公开但未给出可确认的获取方式，因此复现应以原文披露的冻结配置、匹配噪声与种子、来源族划分与冻结评分器为准。实验均在单张 H100 上完成，相对时间以配对中位数报告。伦理方面，联合音视频生成可被用于伪造误导信息，且依据静态图像合成声音可能依赖对性别与种族的观感并强化刻板印象，原文明确将其列为超出范围但重要的未来工作。

工程选型上，若以整剧本依从为首要目标且能接受约五成额外耗时，联合条件是更稳妥的选择，尤其在轮流发言与 3 人场景中相对增益超过 2 倍。若算力受限，纯文本引导保留了大部分增益且无需视觉分支，适合快速验证。对 MOVA 需权衡逐句增益与转写损失，重要对白应另做词语校验。描述方式上外观与位置描述的绝对增益更明显，性别词样本仅 16 个不宜外推，全部部署都不需要人工时间戳，这是该方法相对需供音或定时指令方案的实际优势。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频为 24 fps，5 秒片段含 121 帧，10 秒片段含 241 帧，音频采样率与声道数原文未披露，参考时刻按视频时间网格固定，LTX 参考窗口为 3 个时间位置，MOVA 按词数区间划分
- **训练与评测数据**：240 张首帧含 120 张真实视频帧与 120 张生成图像，200 张两人场景与 40 张三人场景，60 段对白形成 960 个主要输入与 120 个附加输入共 1,080 个，按来源族划分 216 个开发与 864 个测试，测试含 192 张图像与 3,024 行
- **算力与训练耗时**：单张 H100 完成全部视频生成，LTX 使用 22B 蒸馏模型以 BF16 运行 8 加 3 次更新，MOVA 使用 360p 检查点运行 50 次更新，计时均在 H100 上以配对中位数报告
- **核心超参数与配置**：参考噪声系数为 1 / 4，对比强度在 LTX 第一阶段前 7 次更新取 2 其余取 0，在 MOVA 前 44 次更新取 2 后 6 次取 0，MOVA 原生引导系数为 5，LTX 注意力读出为第 25 层第 30 头且半峰区间定中点
- **推理速度与部署开销**：LTX 10 秒联合为 159.3 秒约为原生 1.55 倍，MOVA 10 秒联合为 1,459.6 秒约为原生 1.78 倍，LTX 每片段 23 次前向与 11 次更新，相对纯文本多 12% 至 26%，MOVA 相对纯文本多 31%
- **开源产物与协议状态**：原文未提供可验证的公开代码、权重下载与可直接运行系统的说明，基准声明将公开但未给出可确认的获取方式，复现需依据原文配置与匹配种子自行实现
- **附录与补充材料要点**：附录给出两主干的引导排期与注意力连接细节，MOVA 的完整预测式与词数区间定义，附加的说话人与转写度量，配对计时方法，以及人工核验与感知质量的补充统计与失效示例

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.14429v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LTX 整脚本依从 27.1% 对比原生 15.5% 相对提升 75%，双指派 12.0% 对比 3.6% 达 3.3 倍，精确转录 90.5% 基本持平 91.0%。

- 核心优势：直接消融去掉任一分支均降低三项依从，17 个双方分支失败输入上联合新增全对，其中 13 个为转录全对但误判同一句的联合纠正。

- 核心优势：运动同步代价极小，AMT 为 0.9946 对原生 0.9947，SyncNet 平均绝对偏移 188.8 ms 对 188.3 ms，LTX 自动通过人工确认率 95.7% 至 98.7%。

- 主要短板：MOVA 上平均 WER 从 0.196 升至 0.251，精确转录下降 4.7 个百分点，人工感知缺陷率从 45.0% 升至 65.0% 构成可核对的迁移代价。

- 主要短板：绝对依从仍然偏低，LTX 整脚本仅 27.1% 且双指派仅 12.0%，三人场景逐句仅 25.4%，MOVA 逐句仅 37.1% 限制直接实用。

- 主要短板：人物接地依赖检测与 Gemma 3 对描述的理解，出画遮挡与额外人物闯入仍失效，注意力 8 步无有效读出需回退词数调度且联合比原生慢 1.55 至 1.78 倍。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
