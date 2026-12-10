---
title: "StreamScribe: Streaming Audio-Visual Dense Video Captioning for Long Videos"
date: 2026-12-09
draft: false
tags: [音频字幕生成, 音视频理解, 多模态学习, 流式处理, 基准测试]
categories: [论文速递]
description: "针对长视频中全上下文溢出与稀疏采样漏检的两难，StreamScribe 以边看边说的流式框架在 LongAVCap-Bench 上将总体 SODAm 提升至 47.13 并保持开源最优连贯性，代价是严格因果带来的小幅覆盖差距与对大模型评审的依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10902"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长视频音频视觉密集描述的流式边看边说框架"
paper_digest_original_title: "StreamScribe: Streaming Audio-Visual Dense Video Captioning for Long Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10902v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10902v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10902v1.pdf"
paper_digest_primary_task: "音频字幕生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长视频中全上下文溢出与稀疏采样漏检的两难，StreamScribe 以边看边说的流式框架在 LongAVCap-Bench 上将总体 SODAm 提升至 47.13 并保持开源最优连贯性，代价是严格因果带来的小幅覆盖差距与对大模型评审的依赖。"
paper_digest_reader_sections: [{"heading":"长视频密集描述的任务定义与已有基准的两难困境","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"StreamScribe 总览：数据构建与边看边说闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"推理侧有界复用：按段滑动窗口与位置重设","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练侧对齐：段因果掩码与系统提示复制","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"长视频主结果及问答与短视频迁移表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融归因与效率代价：组件贡献与等待时间","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Peking University"],"name":"Yuancheng Wei"},{"affiliations":["Peking University"],"name":"Linli Yao"},{"affiliations":["The University of Hong Kong"],"name":"Lei Li"},{"affiliations":["Peking University"],"name":"Guanyu Chen"},{"affiliations":["South China University of Technology"],"name":"Haojie Zhang"},{"affiliations":["Tencent"],"name":"Hao Zhou"},{"affiliations":["Tencent"],"name":"Fandong Meng"},{"affiliations":["Peking University"],"name":"Xu Sun"}]
paper_digest_abstract_sha256: "348ef6006ab9627a3d4358f2aa81cf1cf07ad876c54d648f3774af20762c9854"
paper_digest_sidecars: {"citation.bib":{"sha256":"ad37eadfc7f1d7b6ea77532627ffa986619b482cca7e6b3ad8f24e3e90a06e9a","url":"/audio-research-portal/client/papers/2026-12-09/2612-10902/citation.bib"},"citation.json":{"sha256":"edbbec27b58b967c905c880408e93f514ad4402c5af6584b849fdd377cefd9c4","url":"/audio-research-portal/client/papers/2026-12-09/2612-10902/citation.json"},"citation.ris":{"sha256":"2e935fb649e1fc19f697adb68a140f3dfba6c761d450a0c6aaf49f8debe826ee","url":"/audio-research-portal/client/papers/2026-12-09/2612-10902/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3ba0d8fc08b767ee58e49f57675be133e98add928263d4e494fa18b0a2e70d55","url":"/audio-research-portal/client/papers/2026-12-09/2612-10902/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8c139369c814ab75e1dd07f590039b866c72c8379357430ad094f5dcc1e6bbd3"
paper_digest_api_reader_plan_sha256: "b6ee6eb0cc1fe0bd2392805038a5c49fd42c4d2de367cdafcc9361126f99a7ef"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "60f46a9e2cfde3500e09d1835e3de06195aa0ceb9a1b503b50feb26966e102d2"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "74a2c1f1d20e6567c151c467c101266e46ed1fa68cd6c1c17e961863dd4d239c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "97200b846af85adf6d1d6f0992cb8a42903d2c171c92c501756f33c104e246c7"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "630cb193f3612a3560cb0024b0386d0ac2cdb67960fafa04fc7225a922396c99"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长视频音频视觉密集描述的流式边看边说框架

> 英文题目：*[StreamScribe: Streaming Audio-Visual Dense Video Captioning for Long Videos](https://arxiv.org/abs/2612.10902v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Yuancheng Wei：Peking University
- Linli Yao：Peking University
- Lei Li：The University of Hong Kong
- Guanyu Chen：Peking University
- Haojie Zhang：South China University of Technology
- Hao Zhou：Tencent
- Fandong Meng：Tencent
- Xu Sun：Peking University

## 📌 核心摘要

**问题与瓶颈：** 密集视频描述要求把同步视觉与音频流切分为连贯语义段并输出带时间戳的段描述序列，本文按背景、事件、动作、实体、语音与声音六维核查覆盖。现有音视频描述基准多短于 5 分钟，而影片、讲座与直播常达数十分钟，本文基准共 260 个视频、154.7 小时、平均 35.7 分钟、每视频平均 143.1 个语义段、段均 15.0 秒。全文上下文处理随词元激增出现上下文超限或注意力稀释，稀疏采样则跳过短暂事件与动作中间步骤，已有流式理解多做简短解说而非全面段级描述，朴素追加导致缓存溢出而朴素词元淘汰截断进行中事件并破坏位置连续性。

**核心思路与方法架构：** 与同骨干固定窗口做法相比，实质增量是将一次性窗口改为逐帧流式观察与语义边界触发讲述，并以有界可复用缓存与训练上下文对齐支撑长流，基座 MiniCPM-O-4.5 冻结视觉与音频编码器，仅微调大语言模型与模态投影器。模型每步输出 `<|watch|>` 继续观察或输出 `<|speak|>` 后接本段描述，推理侧分段感知滑动窗口按完整语义段整体滑动，仅保留系统提示、最近 N 个已完成段与当前段，位置重设将保留键按旋转位置编码左移以贴近系统提示。训练侧分段因果掩码将每段可见范围限为自身系统提示副本、前 N 段与段内前缀，系统提示复制把每段提示逻辑位置放在最早保留段之前，使相对距离与推理一致。训练数据从 34K 视频构建，正文记为 114K 个至多 2 分钟流式样本而附录记为 113K 个，原文如此报告，存在字面算术出入，原文未解释。

**关键实验与核心代价：** 在 LongAVCap-Bench 上 StreamScribe 总体 SODAm 为 47.13，高于 TimeChat-Captioner 的 39.47 与固定窗口 Gemini 3.6 Flash 的 33.03，Fluency 为 3.82，高于基座 MiniCPM-O-4.5 的 2.36 且为开源模型最高，但低于全上下文 Gemini 1 FPS 的 4.57。消融显示分段窗口加位置重设达 SODAm 42.11 与 Fluency 3.78，再加入分段因果掩码与系统提示复制后升至 47.13 与 3.82。基于描述的问答总体准确率为 61.26，高于 Gemini 3.6 Flash 的 58.58 与 TimeChat-Captioner 的 57.05。代价侧同骨干同数据对比中流式 RTF 为 0.55，低于离线固定窗口的 0.64，平均等待时间为 17.42 s，低于离线的 57.76 s，峰值显存为 23.23 GB，略高于离线的 22.66 GB。所有覆盖与流畅度评分均为三种大语言模型评审的平均值，未提供人工主观评测。

**适用边界与深读导览：** 结论成立于有音频轨、分辨率不低于 720p、时长 20.0 分钟至 59.0 分钟的长视频英文描述与三评审平均下，未覆盖无音频、低分辨率、无限流或多语种部署。项目仓库给出代码链接，可对照定性案例核查边界检测与细粒度动作语音保留现象。值得深读的是滑动窗口与位置对齐如何同时保证有界缓存与连贯叙事，以及 N 取值不敏感与评审间高度一致背后的证据边界。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/wyclike/StreamScribe.git> → <https://github.com/wyclike/StreamScribe> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长视频密集描述的任务定义与已有基准的两难困境

密集描述要求对同步的视觉与音频流输出按时间排序的语义段序列，形式化为 \(\mathcal{C}=\{(s_i,e_i,c_i)\}_{i=1}^{M}\)，其中 \(M\) 为预测段数，\([s_i,e_i]\) 为时间区间，\(c_i\) 为区间内的详细描述。为衡量视觉与听觉覆盖，基准沿背景、事件、动作、实体、话语与声音六个维度组织核查清单。下表对比既有基准的时长与标注规模，可见长视频评估存在明显空白。

| Benchmark | Avg. Duration | Avg. Segments | Main Metric |
| --- | --- | --- | --- |
| LongVALE [12] | <4 min | 12.6 | B, M, C, R, S |
| OmniDCBench [43] | <1 min | 4.2 | SODAm |
| LongAVCap-Bench (Ours) | 35.7 min | 143.1 | SODA†m, Fluency† |

上表显示早期基准平均时长仅 3.0 分钟左右，平均段数不足 8 个，即使引入音频视觉的 LongVALE 与 OmniDCBench 仍局限于 4 分钟以内短片段。相比之下，本基准包含 260 个视频，共计 154.7 小时，平均 35.7 分钟，平均 143.1 个语义段，显著拉长评估跨度。下图直观呈现长视频建模的两条失败路径，为理解框架动机提供对照。

![原论文 Figure 1：Dense Video Captioning for Long Videos.](/audio-research-portal/images/papers/2612.10902/figure-1-93aa497e82513b36.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：长视频密集描述两难与流式有界上下文对照示意（原论文 Figure 1）。*

该示意将 00:00 至 60:00 的胶片与声波并置，下方三栏分别对应全上下文处理、稀疏采样与流式方案。全上下文在 1 FPS 下即产生超过 256K 个词元，超出上下文或因注意力稀释导致质量下降，稀疏至 0.1 FPS 虽将 3,600 帧压至 360 帧，却会跳过短暂事件。右侧流式分支仅保留有界上下文并在每次讲述后淘汰最旧段，从而支持任意时长。为量化覆盖差异，基准采用时间对齐的内容覆盖分数，其定义如下。

\[q_{i}=\frac{1}{K_{i}}\sum_{k=1}^{K_{i}}r_{ik},\qquad\mathrm{SODA}_{m}(v)=\frac{2\sum_{i=1}^{G}q_{i}}{L+G}\times 100\%,\]

该式先对组内每个适用核查项的 \(r_{ik}\in\{0,0.25,0.5,0.75,1\}\) 取均值得到组分 \(q_i\)，再以 \(2\sum_{i=1}^{G}q_i/(L+G)\times 100\%\) 综合预测组数 \(G\) 与可评参考段数 \(L\)，兼顾查全与查准并抑制碎片化刷分。当预测完全漏检时 \(q_i\) 为 0，视频分为 0，当全部满分且 \(G=L\) 时趋近 100。组分经时间交并比动态规划对齐后由评审模型判定，直接决定长视频覆盖排名。3 位评审模型的分视频均值再取算术平均，以提升稳健性。

### StreamScribe 总览：数据构建与边看边说闭环

训练与评测数据均需长视频的细粒度真值，而人工逐段撰写成本过高，因此原文采用模型辅助标注加人工核验的流程。该流程决定了训练样本的分布与评测清单的质量，也是理解流式方法输入的前提。下图呈现了从长视频采样到双指标评审的完整链路。

[![原论文 Figure 2：Benchmark construction and evaluation pipeline.](https://arxiv.org/html/2612.10902v1/benchmark_construction.png)](https://arxiv.org/html/2612.10902v1/benchmark_construction.png)

*论文图 2：基准构建与评估流程：切分、描述、清单核验与双指标评审（原论文 Figure 2）。*

该流程以 VideoMME、LVOmniBench 与 OmniMMI 为来源，仅保留时长不短于 20 分钟且分辨率不低于 720p 的视频，先经 PySceneDetect 按镜头切换粗切并合并短于 3 秒的片段，再由 Gemini 3.6 Flash 对长于 30 秒的片段按事件语义细切至不超过 1 分钟。Doubao-Seed-2.0-Lite 结合至多 3 个前文描述生成当前段详述，大模型抽取清单后由至少 2 名标注者逐项接受、修订或丢弃，最终 9.1% 条目被修正或删除。下图展示推理与训练如何围绕语义段组织。

[![原论文 Figure 3：Overview of the streaming dense video captioning framework.](https://arxiv.org/html/2612.10902v1/method_overview.png)](https://arxiv.org/html/2612.10902v1/method_overview.png)

*论文图 3：流式推理与训练对齐总览：段窗口、位置重设与掩码复制（原论文 Figure 3）。*

上图上半以 t-6 至 t 的连续帧为例，观看与讲述交替出现，讲述触发后淘汰最旧段并通过位置重设复用缓存，下半则以段因果掩码与系统提示复制在单次前向中复现推理可见性。训练侧沿用同一标注流程从 34K 个公开训练视频切出 114K 个不超过 2 分钟的流式样本，且与评测无来源重叠。

以 1 秒样本为例，默认 1 FPS 输入对应 1 个视频帧与同步音频切片，经冻结的视觉与音频编码器映射为词元后，与控制词元交错送入大模型，Qwen 系骨干则采用 2 FPS，帧分辨率上限为 448×448 像素。推理默认仅保留 \(N=1\) 个前序段与当前段，窗口形式为系统提示加前序段加当前前缀。原文未披露各编码器输出维度与每帧词元数，因此无法给出逐层张量形状，仅能确认段级拆分与汇合位置及有界长度约束。

### 推理侧有界复用：按段滑动窗口与位置重设

流式推理若持续追加词元，键值缓存将迅速耗尽显存并超出上下文。逐词元淘汰虽能限长，却会截断正在进行的事件及其描述生成，并破坏位置连续性。为此框架以完整语义段为单位滑动窗口，仅在讲述完成后淘汰最旧段，窗口定义如下。

\[\mathcal{W}_{k,t}=[S;Z_{h_{k}:k-1};Z_{k}^{\leq t}],\qquad h_{k}=\max(1,k-N).\]

该式中 \(S\) 为系统提示，\(Z_k\) 为第 \(k\) 段的音频视觉输入、控制词元与生成描述，\(h_k=\max(1,k-N)\) 为保留起点，\(Z_k^{\leq t}\) 为当前段截至 \(t\) 的前缀。当第 \(k\) 段讲述结束，窗口丢弃早于最新 \(N\) 个已完成段的内容而保留 \(S\) 不变，从而避免切断未完成事件。直接删除旧段会在位置编号上留下空洞，使后续位置持续远离系统提示，因此需配合位置重设。

\[\mathbf{k}^{\prime}_{p^{\prime}}=R(p^{\prime})R(p)^{-1}\mathbf{k}_{p}=R(-\Delta)\mathbf{k}_{p},\]

该式对保留键 \(\mathbf{k}_p\) 左移 \(\Delta\) 个位置得到新键，其中 \(R(\cdot)\) 为旋转变换，\(p'=p-\Delta\)，\(S\) 保持固定，值向量不变，新词元从重设后位置继续编码。当缓存长度固定时位移量有界，相对距离不再随流增长，复用无需重新预填。若缺失该步骤，位置编号将无界增大并偏离训练分布，导致连贯性显著下降。

推理以自回归方式逐帧判定观看或讲述，讲述完成后立即输出该段时间戳与描述，平均等待时间仅 17.42 秒，远低于固定窗口的 57.76 秒。默认 \(N=1\) 在 LongAVCap-Bench 上取得连贯性 3.78 与覆盖 42.11 的均衡点，原文报告 \(N\) 在小范围变化时覆盖维持在 41 以上，表明对保留段数不敏感。定性案例显示 29:27 至 29:47 的四次页面跳转被分别讲述，而基线则合并为跨 29:23 至 29:59 的粗糙单段，丢失了过渡时间戳与页面细节。

### 训练侧对齐：段因果掩码与系统提示复制

标准因果训练可见全部前文且词元距系统提示单调增大，与滑动窗口推理的有限可见性严重失配。若直接微调，模型在推理时将面对从未见过的截断上下文与压缩相对距离。为此训练为每段复制系统提示并限制注意力范围，复制提示的逻辑位置安排如下。

\[\operatorname{pos}(S^{(k)})=[P_{h_{k}}-L_{S},\,P_{h_{k}}-1],\]

该式将第 \(k\) 段对应的复制提示 \(S^{(k)}\) 置于最早保留段起点 \(P_{h_k}\) 之前长度为 \(L_S\) 的区间，使其在逻辑上紧邻保留上下文，与推理中保留段紧随系统提示的布局一致。段因果掩码进一步规定第 \(k\) 段内容仅能关注自身复制提示、前 \(N\) 段与本段前缀，各复制提示仅内部因果可见，早于窗口与未来词元及多余复制均被屏蔽。两项约束在单次教师强制前向中复现推理可见性与相对位置，极端下若 \(N=0\) 则仅见本段与提示，仍保持因果可用。

实现上以 MiniCPM-O-4.5 为骨干，冻结视觉与音频编码器，仅微调大模型与模态投影器，采用标准监督微调损失并在上述掩码与位置约束下回传梯度。训练 2 个轮次，优化器为 AdamW，学习率为 0.00005，批大小为 64，最大长度为 20K 个词元。推理侧 \(N\) 默认取 1，附录显示性能对该值不敏感，因此训练与推理均围绕小窗口展开，未引入大窗口全上下文监督。

每条训练样本交错排列音频视觉输入与控制符，边界处放置讲述符及其后段描述，其余步骤放置观看符，时长上限为 2 分钟。来源覆盖 TimeChat-Captioner、YouCook2、LongVALE、Omni-Sets 与 ActivityNet 的公开训练划分，来源视频短于 20 分钟，经视频编号核查与评测无重叠。原文未披露各模态每步词元数与投影维度，故张量形状仅能描述至段级符号，无法还原逐层维度。

### 长视频主结果及问答与短视频迁移表现

评测在 LongAVCap-Bench 上以 3 位评审模型的分视频均值再取算术平均报告 SODAm 与 Fluency，方向均为越高越好。通用模型默认 1 FPS，Qwen 系 2 FPS，帧分辨率上限 448×448 像素，固定窗口统一切为 1 分钟并在 32 个视频子集上为每个模型挑选历史窗口数中表现较好的设置。下表精简呈现三类范式中的代表性对照。

| Method | Fluency ↑ (3-judge avg.) | SODAm ↑ (3-judge avg.) Overall |
| --- | --- | --- |
| Gemini 3.6 Flash† [14] | 4.57 | 13.51 |
| Gemini 3.6 Flash† [14] | 4.35 | 33.03 |
| TimeChat-Captioner (7B) [43] | 3.54 | 39.47 |
| StreamScribe (9B) (ours) | 3.82 | 47.13 |

在本精简表列出的行中，StreamScribe 以总体 47.13 领先，超过 TimeChat-Captioner 的 39.47 约 7.66，超过固定窗口 Gemini 3.6 Flash 的 33.03 约 14.10，相对基线 MiniCPM-O-4.5 的 20.55 提升约 26.58。分维度看背景 49.39、事件 43.00、动作 42.72 与实体 45.90 均居精简表首位，仅话语 58.47 略低于固定窗口 Gemini 的 58.83。连贯性方面全上下文 Gemini 以 4.57 居首，StreamScribe 以 3.82 为开源模型中最高。原文完整 Table 2（本精简表未列出）还包含稀疏采样与更多开源基线，趋势一致。为理解连贯性度量，多尺度 Fluency 定义如下。

\[\mathrm{Fluency}(v)=\frac{1}{|\mathcal{S}_{v}|}\sum_{s\in\mathcal{S}_{v}}\frac{1}{s}\sum_{p=1}^{s}f_{v,s,p},\]

该式对含 \(n_v\) 个预测段的视频，在尺度集合 \(\mathcal{S}_v\) 上将序列等分为 \(s\) 个块，评审模型仅依据时间戳文本按重复、过渡、一致性、碎片、语法与时序连贯给出 1 至 5 分的整体分 \(f_{v,s,p}\)，再在块内与尺度间两次平均。当 \(n_v=1\) 时仅 \(s=1\) 有效，退化为单文档评分，当各块均为 5 分时视频分为 5 分。该分不看视频，仅判语言与话语质量，因此高覆盖未必对应满分连贯。下表检验描述能否支撑问答，问答模型仅见描述文本。

| Captioner | DailyOmni Avg. | WorldSense Avg. | VideoMME (>20 min) Avg. | LVOmniBench (>20 min) Avg. | Overall Avg. |
| --- | --- | --- | --- | --- | --- |
| Gemini 3.6 Flash | 64.12 | 49.56 | 78.08 | 42.57 | 58.58 |
| TimeChat-Captioner | 62.93 | 48.42 | 74.39 | 42.44 | 57.05 |
| StreamScribe (ours) | 68.17 | 52.05 | 77.63 | 47.19 | 61.26 |

在本精简表列出的行中，StreamScribe 在 DailyOmni 平均 68.17、WorldSense 平均 52.05 与 LVOmniBench 长视频平均 47.19 上居首，VideoMME 长视频平均 77.63 略低于 Gemini 的 78.08，总体平均 61.26 超过 Gemini 的 58.58 约 2.68，超过 TimeChat-Captioner 的 57.05 约 4.21。DailyOmni 与 WorldSense 平均时长不足 5 分钟，VideoMME 与 LVOmniBench 子集则取长于 20 分钟的视频。原文完整 Table 3（本精简表未列出）还包含更多基线，排序不变。短视频密集描述是否保持竞争力见下表。

| Method | OmniDCBench | LongVALE |
| --- | --- | --- |
| Gemini 3.6 Flash [14] | 35.26 | 47.49 |
| TimeChat-Captioner [43] | 35.00‡ | 40.07 |
| MiniCPM-O-4.5 [9] | 20.07 | 37.33 |
| StreamScribe (ours) | 31.39 | 52.04 |

在本展示原表的全部可比行中，LongVALE 上 StreamScribe 以 52.04 居首，超过 Gemini 的 47.49 与 TimeChat-Captioner 的 40.07，OmniDCBench 上则以 31.39 次于 Gemini 的 35.26 与 TimeChat-Captioner 的 35.00，但仍高于 MiniCPM-O-4.5 的 20.07。OmniDCBench 沿用单评审，LongVALE 沿用三评审平均，未报告方差与人工听测。结果表明流式模型未以牺牲短片段能力换取长视频增益，但在 OmniDCBench 上仍存在未胜出项，构成明确的负结果边界。

### 消融归因与效率代价：组件贡献与等待时间

为分离推理与训练贡献，原文以 MiniCPM-O-4.5 为起点逐步叠加监督微调、按段滑动窗口、位置重设、段因果掩码与系统提示复制，并在 LongAVCap-Bench 上报告是否溢出、连贯性与覆盖。下表精简呈现从有界推理可用到完整对齐的关键阶梯。

| Training / Model | Inference | OOC | Fluency | SODAm |
| --- | --- | --- | --- | --- |
| SFT | SASW | No | 2.67 | 32.06 |
| SFT | SASW + PR | No | 3.78 | 42.11 |
| SFT + SCM | SASW + PR | No | 3.79 | 45.07 |
| SFT + SCM + SR | SASW + PR | No | 3.82 | 47.13 |

直接全上下文推理无论是否监督微调均报告溢出而无分数，引入按段滑动窗口后消除溢出并取得 32.06 覆盖与 2.67 连贯，叠加位置重设后跃升至 42.11 与 3.78，证实键值复用必须同步修正位置。再叠加段因果掩码至 45.07，最终加入系统提示复制至 47.13 与 3.82，训练对齐累计带来约 5.02 增益。原文完整 Table 5（本精简表未列出）包含全部六行，趋势单调。下表在相同骨干与训练数据下对比离线固定窗口与流式的质量与开销。

| Metric | Offline SFT + Fixed-window | StreamScribe (ours) |
| --- | --- | --- |
| SODAm ↑ | 50.73 | 47.13 |
| Fluency ↑ | 3.61 | 3.82 |
| RTF ↓ | 0.64 | 0.55 |
| Avg. waiting time (s) ↓ | 57.76 | 17.42 |
| Peak allocated memory (GB) ↓ | 22.66 | 23.23 |

该表显示离线固定窗口覆盖 50.73 略高于流式的 47.13 约 3.60，连贯性则以 3.61 略低于流式的 3.82。吞吐以实时率为量，流式为 0.55，优于离线的 0.64，峰值显存分别为 23.23 GB 与 22.66 GB，基本相当。平均等待时间从 57.76 秒降至 17.42 秒，不足三分之一，且突破 1 分钟窗口固有的 30 秒观测下限，代价是严格因果导致的约 3.60 覆盖差距。测试基于单张 NVIDIA H20 与 1 FPS，含预热后单步解码计时，结论仅在该配置下成立。

原文完整 Table S2（本精简表未列出）报告保留段数取 0 至 3 时覆盖维持在 41 以上，连贯性随取值起伏，默认取 1。原文完整 Table S1（本精简表未列出）报告不同历史窗口数下各通用模型的覆盖与连贯，主比较为每个模型选取表现较好的设置。原文完整 Table 6（本精简表未列出）报告在 3 种骨干上流式设置均高于固定窗口基线。原文完整 Table S3（本精简表未列出）报告三评审间相关较高，表明多评审平均稳健。

### 假设边界、复现核对与工程选型建议

#### 适用假设与机制分工

方法将语义段定义为内容变化或场景镜头转换分隔的连贯单元，基准中单段平均 15.0 秒且不超过 1 分钟，内容覆盖按背景、事件、动作、实体、语音与声音六个维度清单度量。该假设适合影视、教学、生活记录等边界相对清晰的长视频，若面对长时间无明显转场的连续记录，边界触发可能偏密或偏疏，原文未验证此类无结构流。清单先由模型抽取再经人工核验，9.1% 条目被修正或删除，标注一致性超过 95%，但仍以清单覆盖近似内容质量，未给出时间戳绝对误差分布，阅读时应视为覆盖近似而非逐帧精度。

流式处理按帧接收同步画面与声音输入，并在每一步生成观看或讲述控制标记以判断语义边界，边界出现即为已完成段生成描述，否则继续累积输入。推理侧以完整语义段为单位滑动窗口，默认保留系统提示与最近 1 个已完成段，讲述完成后淘汰更早段，并通过位置重设将保留内容左移至紧邻提示，避免位置编号无界增长。训练侧以分段因果掩码限制每段仅见自身提示副本、最近若干段与当前段，并为每段复制系统提示以对齐相对距离，两者共同缩小训练与推理上下文差异，叠加后覆盖升至 47.13。

在键值缓存复用中，直接删除旧段会留下位置空隙并使后续位置持续远离系统提示，位置重设通过旋转位置编码整体左移保留段而保持提示不动，新词元从重设后位置继续生成。训练中若仅在序列开头放置单一提示，后段与提示距离会被拉长，复制提示使逻辑位置紧贴最早保留段起点，从而与推理时的邻接关系一致。消融显示仅滑动窗口时连贯为 2.67，加入位置重设后升至 3.78，覆盖达 42.11，再加入掩码与提示复制后进一步升至 47.13。

#### 基准构成与评估边界

基准共收录 260 个长视频，总计 154.7 小时，平均每段 35.7 分钟，平均包含 143.1 个语义段，来源覆盖手工制作与烹饪、生活方式、影视、记录与知识等多类内容。长视频先经视觉切分并合并短于 3 秒的碎片，再对长于 30 秒的片段做语义细分，最终单段不超过 1 分钟。标注时由模型结合当前音画与前文生成段描述，再抽取清单并经至少 2 人核验，作者团队仲裁分歧。该流程兼顾规模与成本，但模型辅助生成可能引入措辞趋同，人工核验主要修正事实错误，风格一致性仍需在解读连贯分数时加以考虑。

评估采用时间交并比对齐后的清单覆盖分数与多尺度连贯分数，前者在六类上分别计分再综合为 100 分制，后者将预测序列按不同块数划分后取平均，块数取 1、2、4 与 8 的可用子集。3 位评审的平均秩相关在覆盖上达 0.99，在连贯上达 0.96，一致性较高，但评审仍为大模型打分，未安排人工听测或人工打分对照，措辞与长度偏好可能影响绝对分值。解读时应更关注跨方法相对排序与分差，而不宜将单点分数视为绝对质量，跨基准比较还需注意评审模型与切分标准并不完全相同。

来源上 168 个视频取自长视频综合评测，60 个取自视频理解评测，32 个取自多模态交互评测，时长分布为 20.0 分钟至 59.0 分钟，其中 118 个达到 35 分钟以上。切分前要求视频带有声音且分辨率不低于 720p，短于 3 秒的视觉碎片向邻近合并，避免过度碎裂。语义细分沿用专用描述模型的切分思路，对超长片段按事件、动作或内容变化进一步划分，保证长视频评估既有足够事件密度，又保持单段可描述与可核验。

#### 效率结论与跨骨干表现

效率结论基于单卡以 1 FPS 连续处理并结合编译解码优化的实测，流式方案实时率为 0.55，平均等待为 17.42 秒，峰值显存为 23.23 GB。固定窗口基线在同骨干同数据下覆盖为 50.73，略高于流式的 47.13，但平均等待达 57.76 秒，且 1 分钟窗口本身带来 30 秒等待下限。不同骨干对历史窗口文本敏感度差异较大，小模型在历史增多时反而下降，固定窗口经历史数调优已为较强形态。保留段数在 0 至 3 间变化平稳，默认取 1，复现与对比时需同条件复测，未测试多卡与更低分辨率下的显存增长。

跨骨干验证显示同一框架在 3 种骨干上均明显改善覆盖与连贯，9B 规模骨干从 20.55 升至 47.13，3B 规模骨干从 4.37 升至 41.30，7B 规模骨干从 10.85 升至 45.89，连贯分别从 2.36、1.05、1.16 升至 3.82、3.13、3.25。直接全量输入会出现超上下文错误，而分段滑动与位置重设解除溢出，训练与推理对齐进一步释放增益。该结论在相同数据与相近采样下成立，说明改善主要来自上下文组织而非单纯增加参数或数据，换用新骨干时仍需复核采样帧率与提示适配。

#### 复现说明与选型建议

复现需区分数据、配置与产物三件事。数据侧从公开训练划分取 34K 个视频并切分为 114K 个至多 2 分钟的流式样本，与评测集无重叠，提示词与评分细则见附录，短于 20 分钟的来源限制与编号核查用于隔离评测视频。训练侧冻结视觉与音频编码器，仅微调语言模型与模态映射器 2 轮，学习率为 0.00005，批大小 64，最大长度 20K 个词元，采样默认 1 FPS 且画面上限为 448×448 像素。原文给出的项目地址与配套训练代码、流式微调权重的当前公开与可访问情况尚无法确认，选用时应以实际可获取产物为准，不宜默认均可下载。

主比较中流式方案覆盖达 47.13，领先专用基线 39.47 与固定窗口下的商用模型 33.03，连贯达 3.82，为开源模型中最高，相对基座提升为 26.58 与 1.46。细分类别在背景、事件、动作、实体与声音五类领先，其中实体与动作增量最为明显。基于描述的问答总体准确率为 61.26，超过商用模型的 58.58 与专用基线的 57.05，并在四个问答集合中的三项居首。短基准上 LongVALE 为 52.04 居首，OmniDCBench 为 31.39，表明长视频优势不能直接外推，短任务需单独验证。

若任务要求低延迟播报与任意时长处理，宜选流式方案，其平均等待 17.42 秒显著优于固定窗口，且覆盖与连贯兼顾。若任务允许离线批处理且追求极限覆盖，可选同骨干同数据的离线固定窗口，其覆盖 50.73 更高，但需承受 57.76 秒等待与 1 分钟缓冲下限。短视频场景下两者差距缩小，选型应以目标时长与延迟预算为准，不宜将长视频结论直接外推至所有短片段任务，部署前还应在目标分辨率与帧率下复测等待与显存。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：默认 1 FPS 采样，Qwen 系 2 FPS，帧分辨率上限 448×448 像素，基准时长 20.0 分钟至 59.0 分钟，语义段平均 15.0 秒且不超过 1 分钟，推理默认保留 1 个前序段，最大长度 20K 个词元，峰值显存约 23 GB，实时率约 0.55，平均等待约 17 秒
- **训练与评测数据**：从 TimeChat-Captioner、YouCook2、LongVALE、Omni-Sets 与 ActivityNet 公开训练划分取 34K 个视频，按两阶段切分与模型辅助标注构建 114K 个不超过 2 分钟的流式样本，评测基准为 260 个长视频共 154.7 小时，平均 35.7 分钟与 143.1 段，与训练无来源重叠
- **算力与训练耗时**：效率对比在单张 NVIDIA H20 上以 1 FPS 计时，训练硬件与总耗时原文未披露，推理采用缩放点积注意力与编译单步解码并经预热
- **核心超参数与配置**：骨干为 MiniCPM-O-4.5，冻结视觉与音频编码器，仅微调大模型与模态投影器，训练 2 轮，优化器为 AdamW，学习率为 0.00005，批大小为 64，最大长度为 20K 个词元，推理默认保留 1 个前序段
- **推理速度与部署开销**：流式实时率为 0.55，离线固定窗口为 0.64，平均等待时间为 17.42 秒对比 57.76 秒，峰值显存为 23.23 GB 对比 22.66 GB，覆盖为 47.13 对比 50.73，连贯性为 3.82 对比 3.61
- **开源产物与协议状态**：原文给出项目链接，本次仅收到第三方可达记录，不证明作者权重与代码已公开，训练与评测均基于公开划分，提示词与评分细则见附录，权重下载与一键运行说明原文未披露
- **附录与补充材料要点**：附录给出训练来源分布、基准来源类别与时长分布、人工核验界面、边界检测与细粒度案例、固定窗口历史数选择、保留段数消融、分评审一致性、效率推导与全部提示词模板，标注一致性超过 95%，9.1% 条目被修正或删除

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10902v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LongAVCap-Bench 总体 SODAm 47.13 大幅超越 TimeChat-Captioner 39.47 与固定窗口 Gemini 33.03，且背景事件动作实体声音五类领先。

- 核心优势：直接消融形成完整因果链：位置重设使 SODAm 从 32.06 升至 42.11，再加分段因果掩码与提示复制升至 47.13。

- 核心优势：同骨干同数据下流式 RTF 0.55 优于离线 0.64，平均等待 17.42s 远低于离线 57.76s 且有单卡 H20 实测支撑。

- 主要短板：语音维 58.47 低于 TimeChat-Captioner 的 61.27，OmniDCBench 31.39 低于 Gemini 的 35.26 与 TimeChat 的 35.00，同数据离线 SODAm 50.73 亦高于流式 47.13。

- 主要短板：所有覆盖与流畅度评分均为三种大语言模型评审平均值，未提供人工主观评测对照，Fluency 不能等同人工感知。

- 主要短板：正文 114K 与附录 113K 训练样本量表述存在字面算术出入且原文未解释，训练与评测共用 Doubao 生成加人工核验流程仅修正 9.1%。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
