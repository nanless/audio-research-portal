---
title: "VINTAGE: Reinforcing Omni-Modal Captioning with Verifiable Fine-Grained Caption Reward and Advantage-Guided Attention Calibration"
date: 2026-12-16
draft: false
tags: [音频字幕生成, 可验证奖励强化学习, 注意力机制, 音视频]
categories: [论文速递]
description: "针对长密描述中语音易丢失与整体打分不可验证的问题，VINTAGE 用 10 道属性选择题的可回答率加长度惩罚做奖励并以组内优势校准末层注意力，在 3B 规模上提升细粒度覆盖与问答迁移，但每步增加 196 秒与 9.6 GiB 且幻觉仍高于闭源模型。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20632"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用可回答问答奖励与注意力校准留住稀疏视听证据"
paper_digest_original_title: "VINTAGE: Reinforcing Omni-Modal Captioning with Verifiable Fine-Grained Caption Reward and Advantage-Guided Attention Calibration"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20632v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20632v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20632v1.pdf"
paper_digest_version_manifest_sha256: "aa92991c7cefef8f50a76b5c5da9a3165fec0bf42788117ce09e3e3350abce0e"
paper_digest_primary_task: "音频字幕生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长密描述中语音易丢失与整体打分不可验证的问题，VINTAGE 用 10 道属性选择题的可回答率加长度惩罚做奖励并以组内优势校准末层注意力，在 3B 规模上提升细粒度覆盖与问答迁移，但每步增加 196 秒与 9.6 GiB 且幻觉仍高于闭源模型。"
paper_digest_reader_sections: [{"heading":"长密描述为何留不住稀疏语音与跨模态交互证据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"VINTAGE 如何把属性标注变成问答奖励与注意力校准","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可验证奖励与优势引导校准如何分工与计分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"评测口径、公平性与阶段增益的主结论","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"注意力动态、长度与可靠性的代价分离","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Electronic and Computer Engineering, Peking University"],"name":"Yuk Kwan Chong"},{"affiliations":["School of Electronic and Computer Engineering, Peking University"],"name":"Weihao Gao"},{"affiliations":["School of Electronic and Computer Engineering, Peking University"],"name":"Qiao Jin"},{"affiliations":["School of Electronic and Computer Engineering, Peking University"],"name":"Zeyu Xie"},{"affiliations":["School of Electronic and Computer Engineering, Peking University"],"name":"Haorong Hong"},{"affiliations":["School of Electronic and Computer Engineering, Peking University"],"name":"Yuexian Zou"}]
paper_digest_abstract_sha256: "1f0f1744ea7856cb785f94009af385ec6624df166b0ade0bf1744de1b9acea99"
paper_digest_sidecars: {"citation.bib":{"sha256":"b0c9d1dc9a3021ac5fc44057575ce8978239df677bd4ca2efd5c293dbdedb23e","url":"/audio-research-portal/client/papers/2026-12-16/2612-20632/citation.bib"},"citation.json":{"sha256":"d815603336f901372b6662fe787c921c1791864798dcab2e8b1e0ff15f67e594","url":"/audio-research-portal/client/papers/2026-12-16/2612-20632/citation.json"},"citation.ris":{"sha256":"140719af1c5bb041779454c4f3889c4f5e64b52bee0fc4ff2fa654fc08ed68c0","url":"/audio-research-portal/client/papers/2026-12-16/2612-20632/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e8b844663cb3e9b031f93a47f4752f20dd66a81075b35bc90defea04f3e2c1e2","url":"/audio-research-portal/client/papers/2026-12-16/2612-20632/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c0276fe238301527ebc9f5a01961c007ed050c06d9009d299ffc5dffda815c8c"
paper_digest_api_reader_plan_sha256: "e5e7d07fe569457cf0020654d46a106d62a2b41a9a9dc5f304bda2c794f47e78"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0aae7c5057d81d2904a3fa86a6c706199bc00fe3ac9242ebeccf9b0c1e46d688"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b3dc81fea5f4a64fa1f23f43a41590ce6a31054a048ed7d88e97c55bc7c9dcf1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ca7687376c0cd90384562160052897fd11c0f299144bdebe6d82eab3eac54dbe"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "db08fe6fb058df8f5a0d717cee44dcc91082949f75b914c74d5c5f3d464fb32e"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用可回答问答奖励与注意力校准留住稀疏视听证据

> 英文题目：*[VINTAGE: Reinforcing Omni-Modal Captioning with Verifiable Fine-Grained Caption Reward and Advantage-Guided Attention Calibration](https://arxiv.org/abs/2612.20632v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 5.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Yuk Kwan Chong：School of Electronic and Computer Engineering, Peking University
- Weihao Gao：School of Electronic and Computer Engineering, Peking University
- Qiao Jin：School of Electronic and Computer Engineering, Peking University
- Zeyu Xie：School of Electronic and Computer Engineering, Peking University
- Haorong Hong：School of Electronic and Computer Engineering, Peking University
- Yuexian Zou：School of Electronic and Computer Engineering, Peking University

## 📌 核心摘要

**问题与瓶颈：** 全方位视频字幕以视频 V、音频轨 A 与字幕提示 x 为输入，输出长而密集的字幕 y，用于下游理解与控制。监督微调（Supervised Fine-Tuning，SFT）以参考前缀为条件逐词模仿教师，存在暴露偏差，即训练见参考历史而推理见自身历史，长字幕中误差易累积。现有强化学习多用整体相似度或大模型法官给出的整体标量分，透明度与可验证性不足，无法指明何种视听证据被保留。序列级奖励也不直接约束生成时对稀疏音频与稠密视频及已生成文本的注意力分配，长上下文中的注意力汇聚与后期模态坍缩会进一步削弱声学证据。

**思路与架构：** 本文保留 SFT 冷启动，将后训练目标替换为 VCR 与 AGC 的联合目标。离线阶段将每段剪辑的 8 属性注释转化为 10 道固定答案选择题，覆盖 scene、characters、objects、actions、narrative_elements、speech、camera 与 emotions。训练时冻结且媒体盲的 Qwen3-8B 代理仅见生成字幕作答，精确匹配准确率经长度惩罚得到标量奖励，组内均值中心化得到优势。同一优势同时用于更新策略的无 KL 的分组相对策略优化目标与校准末层因果注意力的 Jensen-Shannon 散度项，正优势拉近当前注意力与旧策略模式，负优势推远。SFT 阶段全参数更新语言模型与视觉合并器等而冻结视听编码器，强化学习阶段冻结视觉塔与奖励代理，推理时仅用策略直接生成字幕，论文未说明流式或实时约束，按离线整段生成评测。

**实证与代价：** 在 VDC 上 VINTAGE 3B 平均为 2.74 / 53.4，基座 Qwen2.5-Omni 3B 为 1.97 / 37.4，论文报告相对基座提升 0.77 分与 16.0 个准确率点，并报告相对 Gemini-3.0-Pro 的 VDC 准确率增量为 +4.7 点。在 UGC-VideoCap 上 VINTAGE 3B 平均质量为 72.39，ASID-Captioner 7B 为 70.17，论文报告高 2.22 分。在 Video-SALMONN2 上 VINTAGE 3B 缺失错误为 16.66，Gemini-3.0-Pro 为 17.87，论文报告增量为 -1.21。在 Daily-Omni 上 VINTAGE 3B 为 59.31，ASID-Captioner 7B 为 57.64。阶段消融显示 SFT 冷启动 VDC 为 2.65 / 51.3，VCR 单独为 2.69 / 52.3，联合 VCR 与 AGC 为 2.74 / 53.4。所有字幕质量与问答均由 GPT-5.4 模型评判或官方答案匹配给出，论文未提供人工主观听测。每训练步处理 112 条序列平均耗时 780.3 s，其中代理评分为 12.1 s，AGC 相对 VCR 单独增加 196 s 与每策略 GPU 9.6 GiB 峰值，每策略 GPU 峰值达 79.1 GiB，320 步约 69.4 h。

**边界与导览：** 结论成立依赖 3 分钟以内短中长剪辑、8 属性高质量注释与每剪辑 10 题的代理可答性过滤，超出此时长与分布的泛化未验证。方法仍需额外代理推理并仅校准末层自身轨迹注意力，对幻觉的直接惩罚有限，Video-SALMONN2 上幻觉错误高于闭源模型即为例证。建议对照附录中红色电话亭动画定性案例，核对语音内容如何绑定可见人物与操作顺序，再复核训练曲线中视听注意力占比上升而熵下降的趋势是否与消融增益一致。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/echo-ikun/VINTAGE> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长密描述为何留不住稀疏语音与跨模态交互证据

现实感知天然是多感官的，视觉事件与语音、非语音声音需要在时间上联合解释。全方位视频描述把连续视听流转成文字，为理解与控制提供接口。高质量描述不仅要罗列可见物体，还要保留局部视觉事件、说话内容、非语音声音，以及它们之间时间与语义上的相互作用。当前许多视频描述模型仍以视觉为中心，在帧序列上运转而未显式建模音轨，导致语音与环境声及其与画面的关联被系统性低估。

有监督微调能灌入细粒度标注的书写范式，却在训练时间方向上埋下暴露偏差。训练时每个词元都以参考前缀为条件，推理时却只能以模型自身已生成的前文为条件。一旦长描述中出现偏离，误差会沿时间前向累积，越到后段越难回到可验证证据。参考模仿还只提供恢复风格的间接目标，不直接奖励推理时保留可回答的事实，教师的表面措辞容易被整体继承。为此训练需要从模仿参考转向在自身采样上优化恢复能力，让模型在偏离后仍能回到可验证的视听证据。

#### 从整体打分到属性级可验证

强化学习把优化搬到自身采样上，但奖励设计决定上限。参考比对型奖励紧贴参考措辞与覆盖，整体模型打分把开放描述压成一个难以核查的标量，容易继承评估者偏好。近年视觉问答式可验证奖励用描述能否答对问题来度量保留，却多从原始视觉输入派生问答，继承视觉感知偏差，且对哪类视听证据被考查缺乏属性级控制。属性缺位时，奖励无法指明是场景、人物、动作、语音还是情感丢失。可验证描述奖励 (VCR) 以精选细粒度视听标注为证据清单，在固定属性纲要下组织事实，再由较强模型转写为固定答案的选择题。训练时冻结的无媒体代理模型仅依据生成描述作答，以完全匹配准确率汇总为奖励，直接度量指定证据能否从描述中复原。

即使奖励可验证，序列级标量仍不指导每个生成时刻把注意力分给谁。长描述生成中，稀疏声学线索要与稠密视觉词元和不断增长的文本历史竞争，已有研究分别报告长上下文注意力汇聚与音频推理后段向语言先验漂移。没有词元级监督时，模型不知当前词该多看视频、多听音频还是多依赖已写文本，覆盖与幻觉的权衡只能靠整体长度或风格隐式调节。优势引导的注意力校准 (AGC) 把末层因果注意力分布视为证据分配策略，复用同一组相对优势来牵引当前分布，使其靠近高于组均值的采样模式并远离低于组均值的模式。

#### 保留什么与如何分配的协同

可验证奖励与注意力校准通过共享优势信号耦合，前者回答保留了何种视听证据，后者规范生成过程中如何分配注意力。奖励先给出序列级可答性，校准再把该信号细化到每个词元的注意力分布，避免长描述后段丢失稀疏声音线索。两者共同推动模型在整个生成过程中兼顾覆盖与校准，使听觉证据在稠密视觉与文本历史竞争中仍能被稳定利用，并为下游理解与控制留下可复原的文字依据。

### VINTAGE 如何把属性标注变成问答奖励与注意力校准

要看清完整流程，可把训练分成离线与在线两段。离线把人工细粒度标注转成固定答案选择题，在线用冻结代理只看描述答题计分，再把组内优势同时送入策略更新与注意力校准。下图把两段的数据去向画在同一张总览中，箭头表示证据与梯度的流动方向，左右虚线框分别对应问答构造与奖励校准。

![原论文 Figure 1：Overview of the post-training pipeline for VINTAGE.](/audio-research-portal/images/papers/2612.20632/figure-1-b5c278be6b26d5c5.png)

*论文图 1：后训练总览上半离线构造属性选择题下半在线计分并校准末层注意力（原论文 Figure 1）。*

上半部分从视频 \(V\)、音频 \(A\) 与细粒度标注出发，经 Gemini-3.1-Pro 生成按属性组织的选择题。下半部分中策略模型观看视频与音频并生成多个候选描述，冻结的 Qwen3-8B 代理在看不到媒体的条件下只依据候选描述作答，正确率经长度惩罚得到可验证描述奖励。组内中心化优势一路更新策略，另一路校准末层注意力。两路共享同一优势信号，分别回答保留什么证据与如何分配注意力。

以 1 秒输入为例理解端到端形状变化。原文披露视频按 2 帧每秒采样，单帧至多 401,408 像素，总预算为 20,070,400 像素，强化阶段视觉预算为 65,536 至 200,704 像素，音频预留 10,000 词元上下文预算，提示上限为 2,048 词元，回答上限 \(L_{\text{max}}\) 为 2,600 词元。视觉词元与音频表示同提示词元拼接成前缀，策略逐词元生成描述。原文未披露音频采样率、声道数、帧长与码率等信号规格，也未披露各分支特征维度，因此只能讲清帧率与长度预算的汇合点，不能补算缺失维度。

训练时间方向是前向生成而非反向采样，当前策略快照为旧策略后采样得到同组描述，再用新旧概率比更新，不存在从文本反推媒体的逆过程。方法中没有检索库与跨库融合，被考查的证据全部来自本条视频的标注与媒体上下文。代理打分时也看不到原始媒体，只能检验描述本身是否把证据带出来，因而是可验证的保留度量而非相似度检索。

### 可验证奖励与优势引导校准如何分工与计分

可验证描述奖励管保留什么，优势引导校准管如何分配，两者共用同一组内优势。前者把长描述压成 10 道固定答案题的可回答率，后者把每个生成位置的末层因果注意力看成证据分配策略，用优势符号决定拉近还是推远。下文先讲问答构造与计分，再讲注意力的符号目标与首步为零现象，末尾说明说话人何时说话的绑定案例。

#### 属性问答的构造与计分

离线构造覆盖 8 个属性键，包括场景、人物、物体、动作、叙事要素、语音、镜头与情感。每条训练片段固定生成 \(K\) 为 10 道四选一问答，8 个属性至少各考 1 道，剩余 2 道复用不同证据点。生成时同时看到源视频音轨与结构化标注，干扰项优先取自同条媒体的其他细节。五阶段质检做结构校验、语义复核、真值可答性、无描述反事实过滤与经验难度分桶，答对位置集中度 \(b\) 低于 0.5 时重排选项顺序但不改内容。

在线计分时冻结的 Qwen3-8B 代理看不到视频、音频与参考标注，只能依据候选描述 \(y\) 作答。每题原始 4 个选项被打乱后追加固定选项 E，即依据给定文本无法作答，缺证据时不必猜测。只有与金答案逐字相等的 A 至 D 选择得 1 分，选 E、无法解析与其他答案均得 0 分。记 \(R_{\text{comp}}\) 为 10 题平均正确率，\(p_{\text{len}}\) 为长度惩罚，\(R_{\text{VCR}}\) 为最终奖励，\(\alpha\) 为 2，\(\beta\) 为 0.3，\(L_{\text{start}}\) 为 2,088 词元，\(L_{\text{max}}\) 为 2,600 词元。当 \(|y|\) 小于或等于 \(L_{\text{start}}\) 时惩罚为 0，超出后线性增长，达到或超过 \(L_{\text{max}}\) 时截断为 1。

教学示例，假设某候选描述答对 7 题且长度为 2,300 词元。则 \(R_{\text{comp}}\) 为 0.7，\(p_{\text{len}}\) 为 212 除以 512 约 0.414，\(R_{\text{VCR}}\) 为 2 乘以 0.7 减 0.3 乘以 0.414 约 1.276。若同组 4 个采样的奖励为 1.276、1.0、0.8 与 0.6，均值为 0.919，则该条优势 \(A_{i}\) 为 0.357，为正，更新时增大其出现概率并在注意力上拉近其模式。变量中 \(y\) 为文本序列，\(K\)、\(G\)、\(B\) 为计数，\(R\) 与 \(A_{i}\) 为标量，结果分别送入问答正确率、组内均值与策略梯度。

要理解校准方向，可把注意力条与问答对错对照起来看。下图把同一前缀下的两种分配并排展示，颜色深浅表示证据相关度，右侧对错序列对应组内优势的高低，箭头含义在图后解释中说明。两种模式的差异正是优势符号要放大或缩小的对象。

![原论文 Figure 2：Advantage-Guided Attention Calibration in VINTAGE.](/audio-research-portal/images/papers/2612.20632/figure-2-83eca83bfc6a02e9.png)

*论文图 2：同一前缀下分散与集中两种注意力分配对应低优势与高优势采样的问答对错（原论文 Figure 2）。*

图中上方分配较分散且对应低优势采样的较多答错，下方分配更集中且对应高优势采样的较多答对。校准不是固定模板，而是以旧策略分布为锚，正优势拉近当前分布，负优势推远当前分布，从而把问答层面的好坏转化为每个词元的注意力移动。这种符号化处理让好坏样本同时提供学习信号。

#### 注意力校准的符号目标与首步为零

对每个生成位置 \(t\)，取末层多头因果注意力的头平均分布 \(p_{\theta}^{i,t}\)，键覆盖提示、视频、音频与已生成文本中的非填充位置，查询只限有效回答位置。旧策略分布经停止梯度得到锚 \(q\)，两者差异用对称散度 \(JSD\) 度量。目标为优势与散度的乘积在有效词元上的平均，权重 \(\lambda_{\text{AGC}}\) 为 5。正优势最小化散度，负优势最大化散度，散度上界为 \(\log 2\)。由于首个行动小批量更新前新旧策略相等，散度为零，校准损失与梯度均为零，第一次更新完全由策略梯度驱动，此后策略走开后校准才非零。

说话人分离在此体现为谁在何时说话，而非输出分离日志。柯南案例中 0 秒处男声惊呼与日语女声辩解对应红电话亭前的对峙，3 秒处女声特写说出侦探应读懂心意，夜景钟楼前男声提及福尔摩斯与读心之难，文本把每句台词绑定到可见说话人与镜头切换。烹饪案例把面粉、淡奶油与调料等难从外观辨认的物体绑定到男声解说时刻，钢铁侠案例把脏话纠正与果汁棒讨价还价绑定到工作间，再把我爱你三千绑定到卧室告别，使长程回指可从描述中恢复。

### 评测口径、公平性与阶段增益的主结论

#### 评测口径与公平性

评测覆盖细粒度描述、描述支撑问答与纯音频推理。VDC 含 1,027 个视频，按镜头、简述、背景、主体与细节 5 个方面分别生成条件描述，再由 GPT-5.4 对照参考问答给出 0 至 5 分语义分与正确率。UGC-VideoCap 含 1,000 条短于 60 秒且至少含 5 秒有效音频的短视频，从视觉、音频与细节三维打 1 至 5 分后归一为百分比。Video-SALMONN2 测试集含 483 条 30 至 60 秒视频，平均 51 秒，覆盖 14 个领域，把参考拆成原子事件后统计遗漏与幻觉。

WorldSense 含 1,662 个同步视频与 3,172 道选择题，Daily-Omni 含 684 个日常视频与 1,197 道选择题，均只给描述不给媒体测问答正确率。MMAU 含 10,000 道音频选择题，MMAR 含 1,000 组三元组，直接给音频与题干按官方规则抽取答案，其中 MMAU 报告微平均正确率，即按样本合并而非按任务先平均再平均。模型打分与官方匹配分开报告，人工听测缺失时不把神经代理分当听感结论。

#### 阶段增益如何读表

下表为同一 SFT 冷启动出发的三阶段消融，行是训练配方，列是 VDC 平均分与正确率、Video-SALMONN2 总错误率与 Daily-Omni 正确率。VDC 分数越高越好，正确率越高越好，总错误率越低越好，Daily-Omni 越高越好。数值保留原文小数精度，斜线两侧分别为模型打分与正确率，分母分别为 5 个方面与全部问答样本。

| Training Recipe | VDC Avg. ↑ | V-SAL. Total ↓ | Daily- Omni ↑ |
| --- | --- | --- | --- |
| Qwen2.5-Omni-3B | 1.97 / 37.4 | 57.88 | 18.46 |
| SFT cold start | 2.65 / 51.3 | 39.46 | 51.63 |
| SFT →RL (VCR) | 2.69 / 52.3 | 35.67 | 57.48 |
| SFT →RL (VCR+AGC) | 2.74 / 53.4 | 32.96 | 59.31 |

表中 Qwen2.5-Omni-3B 基线为 1.97 / 37.4、57.88 与 18.46，SFT 冷启动升至 2.65 / 51.3、39.46 与 51.63，提升主要来自细粒度标注的一轮全参微调。VCR 单独强化后三列变为 2.69 / 52.3、35.67 与 57.48，VCR 与 AGC 联合进一步变为 2.74 / 53.4、32.96 与 59.31。每一步在三列上均为单调改进，联合相对单用 VCR 在 VDC 上增加 0.05 分与 1.1 个百分点，总错误率下降 2.71 个百分点，Daily-Omni 上升 1.83 个百分点。同一增益不重复归因，多因素同变时只报联合差异。

在原文文字报告的完整基准中，VINTAGE 以 3B 规模在 UGC-VideoCap 取得视觉 77.30、音频 64.40、细节 75.46 与平均 72.39，超过 ASID-Captioner-7B 的平均 70.17 约 2.22。在 Video-SALMONN2 取得遗漏 16.66、幻觉 16.30 与总错误 32.96，遗漏低于 Gemini-3.0-Pro 的 17.87，但幻觉高于该闭源模型的 13.42，总错误低于同文所列 ASID-Captioner-7B 的 34.61 与 AVoCaDO-7B 的 43.48。描述支撑问答上 WorldSense 为 32.53，对比次优 31.31，Daily-Omni 为 59.31，对比次优 57.64。纯音频迁移上 MMAU 为 63.5，MMAR 为 63.9，分别超过 Qwen3-Omni-Captioner-30B-A3B 的 63.0 与 62.7。

### 注意力动态、长度与可靠性的代价分离

#### 注意力动态如何随训练变化

要分离 AGC 的增量，可对比联合训练与单用 VCR 的注意力曲线。下图左中右分别显示视听注意力熵、视听词元占比与新旧注意力散度，实线为带 AGC，虚线为不带 AGC，浅色为原始值，深色为指数滑动平均。横轴均为强化训练步数，纵轴分别为熵、占比与散度均值，条件在图例中明确区分。

![原论文 Figure 3：Training dynamics for joint VCR+AGC (solid) and VCR-only (dashed); light and bold curves show raw…](/audio-research-portal/images/papers/2612.20632/figure-3-a1699ac961b51772.png)

*论文图 3：带与不带校准训练中视听注意力熵占比与散度的指数滑动平均曲线对比（原论文 Figure 3）。*

左子图视听注意力熵中，带 AGC 的实线从约 0.627 下降至约 0.555，不带 AGC 的虚线仅降至约 0.602，说明校准使分布更集中。中子图视听词元占比中，带 AGC 的实线从约 0.085 爬升至约 0.158，不带 AGC 的虚线仅至约 0.103，说明更多注意力质量分给视听输入。右子图散度均值中，带 AGC 的实线从约 0.133 持续降至约 0.029，不带 AGC 的虚线在约 0.066 至 0.079 间波动，说明新旧分布随训练收敛而非随机抖动。例外是训练早期两条曲线接近，增益在策略走开后才显现。

#### 长度增加是否换来更少遗漏

下表为 Video-SALMONN2 上的平均描述长度，单位为词元，长度用各自模型自带分词器度量，因此跨行不宜直接比绝对长短，只能结合遗漏与幻觉联合阅读。表中 4 行分别为不同规模与路线的开源与闭源模型，最后一行为本文 3B 方法，便于对照长度代价。

| Model | Mean caption length (tokens) |
| --- | --- |
| ASID-Captioner-7B | 833.86 |
| Gemini-3.0-Pro | 889.40 |
| AVoCaDO-7B | 974.21 |
| VINTAGE-3B | 931.15 |

表中 ASID-Captioner-7B 为 833.86 词元，Gemini-3.0-Pro 为 889.40 词元，AVoCaDO-7B 为 974.21 词元，VINTAGE-3B 为 931.15 词元。结合正文，VINTAGE 遗漏从 ASID-Captioner-7B 的 21.80 降至 16.66，总错误从 34.61 降至 32.96，但幻觉从 12.81 升至 16.30。更长并未自动更好，长度惩罚只在超过 2,088 词元后线性起作用，目标是抑制无界冗长而非直接惩罚每条无支撑断言，属性过滤与注意力集中才是把增量引向可验证证据的关键。未胜出项是幻觉率，负结果提示覆盖与幻觉仍需权衡。

### 假设边界、部署代价与复现前提

#### 代理开销与注意力存储代价

每步先用 28 个提示各采样 4 条字幕，共得到 112 条序列，每条回答 10 道选择题，合计形成 1,120 对字幕问答。冻结代理采用批量推理集中打分，平均每步 780.3 秒中仅占 12.1 秒，约合 1.6%。注意力校准需重算当前分布并与旧分布比较，使每步增加 196 秒，约占完整步时的 25.1%，每张策略卡峰值显存增加 9.6 GiB，达到 79.1 GiB。按此推算 320 步约需 69.4 小时，8 卡合计约 555 卡时，该估计不含离线问答构造。

同一步内 28 个提示被划为 4 个小批量，每批含 7 个提示对应 28 条序列，共执行 4 次顺序更新。首批更新时当前分布与旧分布相等，散度为零且不产生校准梯度，该步仅由策略目标驱动，待参数移动后其余三批才出现非零校准信号。由于每个样本只用一次且旧分布全程固定，校准始终比较更新后分布与同一采样起点之间的差异。查询行仅限有效回答位置，提示查询块不参与物化，旧分支截断梯度而当前分支保留计算图。

#### 问答构造与代理打分过程

问答离线构造覆盖八个属性，生成时同时给出视频声画与结构化标注，标注限定正确答案范围，声画提供实例上下文。每组固定生成 10 道单选题并覆盖全部属性键，多余两题复用属性但考察不同证据。随后执行结构校验与答案均衡、联合语义复核与定向再生、基于标准字幕的可答性检验、无字幕反事实过滤，以及基于冷启动字幕的难度分桶，难度按准确率分为不低于 0.9、0.6 至 0.9、0.4 至 0.6 与低于 0.4 四档，中等与中难作为主要训练信号，无区分度样本予以剔除。

打分时代理仅见字幕，不见视频、音频与参考标注，原有四个选项经打乱后追加信息不足选项，缺失证据时应选该项而非猜测。代理以 0.6 温度解码并限制新增词元为 128 个，输出先按结构化文本解析，再按规则表达式抽取选项，只有与标准答案逐字一致才计 1 分，信息不足、无效输出与其他答案均计 0 分，超长输入按 0 分跳过而不做截断。固定答案部分按 10 题平均，可逐题审计，长度惩罚在 2,088 词元起罚、2,600 词元封顶，权重分别取 2 与 0.3。

#### 校准信号的监督边界

校准对象为末层因果注意力经多头平均后的分布，键覆盖提示、视频、音频与已生成文本中的非填充位置，查询仅取有效回答位置。旧分布在无梯度模式下计算并随采样结果存储，更新时重算当前分布并求两者散度，再乘以同组均值中心化优势后在有效位置平均。正优势将当前分布拉向旧分布，负优势则推离旧分布，总目标为策略目标加 5 倍校准目标，散度上界为 2 的自然对数。

监督边界在于校准只看自身轨迹，不引入教师分布，不做分头自适应加权，也不按属性分别强调音频或视觉。问答构造以 0 温度确定性生成，失败最多重试 8 次，仍可能残留标注噪声。代理自身偏好与抽样波动会进入奖励，长度惩罚只抑制无界冗长，并不直接惩罚每一条无支撑表述，属性级过滤与注意力聚焦旨在使生成集中于可验证的视听证据，但轻量代理或异步打分能否保持效果原文并未验证。

#### 数据来源与复现前提

训练数据分两段组织，冷启动用 158,312 条短描述样本训练 1 轮，强化用 36,000 条 30 秒至 2 分钟片段，共对应 360,000 道问答，均源自 LLaVA-Video 与 FineVideo 并经八属性提炼，评估视频已做去泄漏筛选。视频按 2 帧每秒采样，冷启动单帧至多 401,408 像素，总预算 20,070,400 像素，强化阶段视觉预算为 65,536 至 200,704 像素，并为音频表示预留 10,000 词元上下文，提示上限 2,048 词元，回答上限 2,600 词元。

计算上每次运行使用 8 张 H800，其中 7 张训练策略、1 张运行冻结代理，策略优化器、学习率与截断阈值等细节见规格卡。论文正文给出了代码链接，尚无法确认作者代码、权重与数据已公开，复现前应以实际可获取内容为准。音频采样率、声道与码率等信号规格原文未披露，不应按惯例补默认值，说明文档覆盖与可运行状态亦尚无法确认。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频按 2 帧每秒采样单帧至多 401,408 像素总预算 20,070,400 像素强化阶段视觉预算 65,536 至 200,704 像素音频预留 10,000 词元上下文提示上限 2,048 词元回答上限 2,600 词元音频采样率声道帧长与码率原文未披露
- **训练与评测数据**：SFT 用 158,312 条描述样本训练 1 轮强化用 36,000 条 30 秒至 2 分钟片段共 360,000 道问答来源为 LLaVA-Video 与 FineVideo 经八属性提炼评估视频已去泄漏
- **算力与训练耗时**：每次运行用 8 张 H800 其中 7 张训练策略 1 张运行冻结代理平均每步 780.3 秒代理打分 12.1 秒 320 步约 69.4 小时约 555 卡时策略卡峰值 79.1 GiB
- **核心超参数与配置**：SFT 学习率 0.00002 余弦退火预热比 0.05 全局批量 128 强化学习率 0.000001 常数策略无预热下截断 0.2 上截断 0.3 双截断常数 3 奖励尺度 2 长度权重 0.3 起罚点 2,088 词元上限 2,600 词元校准权重 5 小批量 7 个提示
- **推理速度与部署开销**：AGC 相对单用 VCR 每步增加 196 秒与每卡 9.6 GiB 在 Video-SALMONN2 平均 931.15 词元最大回答 2,600 词元原文未给实测延迟
- **开源产物与协议状态**：论文正文给出代码链接尚无法确认作者代码权重与数据已公开说明文档覆盖与可运行状态尚无法确认复现前应以实际可获取内容为准
- **附录与补充材料要点**：所见附录含三例定性分析完整训练算法 SFT 与强化配置八属性问答构造与过滤冻结代理提示注意力实现与显存分析评测协议与长度可靠性分析

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.20632v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VINTAGE 3B 以 VDC 平均 2.74/53.4 居同表最高，较基座提升 0.77 分与 16.0 点并超越 30B 与 7B 开源基线。

- 核心优势：缺失错误 16.66 为同表最低，较对照模型 Gemini-3.0-Pro 的 17.87 低 1.21，且 UGC 与 Daily-Omni 居开源最高。

- 核心优势：同基座同数据下 SFT 冷启动、VCR 单用、VCR 加 AGC 阶段消融增量可核对，联合目标在多基准持续提升。

- 主要短板：幻觉错误 16.30 高于对照模型 Gemini-3.0-Pro 的 13.42 与 ASID 7B 的 12.81，且短摘要属性低于 AVoCaDO 构成反例。

- 主要短板：UGC 平均质量 72.39 与 Daily-Omni 59.31 仅为开源最高，仍低于对照模型 Gemini-3.0-Pro 的 73.96 与 71.60。

- 主要短板：所有字幕质量与问答均由 GPT-5.4 模型评判或官方匹配给出，未提供人工主观验证且限 3 分钟以内剪辑。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
