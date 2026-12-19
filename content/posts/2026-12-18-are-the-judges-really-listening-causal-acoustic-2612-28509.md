---
title: "Are the Judges Really Listening? Causal Acoustic Grounding for Reliable Long-Audio Evaluation"
date: 2026-12-18
draft: false
tags: [音频理解, 评测协议, 长音频处理, 模型比较]
categories: [论文速递]
description: "论文指出长音频生成器与大语言模型裁判会共同受文本先验支配，提出生成侧 TPSD、评估侧 CCPC 与可靠性重加权的 CAG 闭环，并以留出对照、裁判审查和构造污染实验说明其收益与边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28509"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "评审模型是否真的在听：长音频生成与评估的因果声学依据闭环"
paper_digest_original_title: "Are the Judges Really Listening? Causal Acoustic Grounding for Reliable Long-Audio Evaluation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28509v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28509v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28509v1.pdf"
paper_digest_version_manifest_sha256: "741644c272a8b6c20399cab935c21dd4d4dd2f2b1377dc4e0e56c190fe823e80"
paper_digest_primary_task: "音频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文指出长音频生成器与大语言模型裁判会共同受文本先验支配，提出生成侧 TPSD、评估侧 CCPC 与可靠性重加权的 CAG 闭环，并以留出对照、裁判审查和构造污染实验说明其收益与边界。"
paper_digest_reader_sections: [{"heading":"长音频生成与裁判共享文本先验，流畅答案和稳定排名都可能失真","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CAG 闭环把生成约束、裁判审查与排行榜加权连在一起","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"TPSD 用全音频与消融阴影的区分度触发条件抑制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"CCPC 用屏蔽与噪声扰动筛出方向正确的裁判","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"长程轨迹先现区分衰减，留出干预主要抬高声学反事实差","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"裁判权重只给通过方向门槛者，排行榜转移要到扩展池才显出区分度","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"构造反声学裁判污染检验收益及其边界","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"度量代理、任务假设与后验压力场景界定了证据范围","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Beijing University of Posts and Telecommunications"],"name":"Zekai Sun"},{"affiliations":["Beijing University of Posts and Telecommunications"],"name":"Huanjie Wang"},{"affiliations":["Beijing University of Posts and Telecommunications"],"name":"Yuhua Wen"},{"affiliations":["Beijing University of Posts and Telecommunications"],"name":"Keqi Chen"},{"affiliations":["Beijing University of Posts and Telecommunications"],"name":"Huijun Lian"},{"affiliations":["Beijing University of Posts and Telecommunications"],"name":"Yingming Gao"},{"affiliations":["Beijing University of Posts and Telecommunications"],"name":"Ya Li"}]
paper_digest_abstract_sha256: "9dfa54bcac3b7576dd8702705e937a1ca96984d25a02ab90bfca8372d2baa9e0"
paper_digest_sidecars: {"citation.bib":{"sha256":"cae6defe9a5f18cd11c467653f7a8e1173dddf1bf8f18d0c8bfd603d5835c877","url":"/audio-research-portal/client/papers/2026-12-18/2612-28509/citation.bib"},"citation.json":{"sha256":"ba995f68d615a4e93032d4d04719de8e0c04be2cf313e56e8ad0ac1211f7f86a","url":"/audio-research-portal/client/papers/2026-12-18/2612-28509/citation.json"},"citation.ris":{"sha256":"4ca433fe71e376df5098af0960ded95458ee81cd20e88f6f772760154070b954","url":"/audio-research-portal/client/papers/2026-12-18/2612-28509/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"881c57840ff352d5d798f5bbf201bd5eafc7aa2d7d1c2ec4f4dbb025fc7fb615","url":"/audio-research-portal/client/papers/2026-12-18/2612-28509/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1eb69045f06bf49f82315aa68a44782ed89edc667dcc1cee02b77d193305c3fd"
paper_digest_api_reader_plan_sha256: "a4eefab3d762545f03a625ed941725a399da886ff7c890c8cd6371fef3c7aaf1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a4bcb4406e18a71297cf8060b7b6b5e7386f2ee3288354e5c3ea1d996e6192d8"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "21c95e78218e3c899f75c16a4bd506e004eeac3b05b833f0a204fc3ca8625a9f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9a0b4091ff1cce76aaa56ca36f726dc047ad0b1b5c0de2487b25a22e70c9a0ec"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "62a853f12f336c92af85a6905256d03c40796543903b1d30fbb1a8aceaffa972"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 评审模型是否真的在听：长音频生成与评估的因果声学依据闭环

> 英文题目：*[Are the Judges Really Listening? Causal Acoustic Grounding for Reliable Long-Audio Evaluation](https://arxiv.org/abs/2612.28509v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 6.8/10 | 清晰度 6.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Zekai Sun：Beijing University of Posts and Telecommunications
- Huanjie Wang：Beijing University of Posts and Telecommunications
- Yuhua Wen：Beijing University of Posts and Telecommunications
- Keqi Chen：Beijing University of Posts and Telecommunications
- Huijun Lian：Beijing University of Posts and Telecommunications
- Yingming Gao：Beijing University of Posts and Telecommunications
- Ya Li：Beijing University of Posts and Telecommunications

## 📌 核心摘要

**问题与瓶颈：** 长音频任务要求模型从 16 kHz 单声道长录音中生成答案，再由大型语言模型（LLM）评委给出判断。论文指出，生成器与评委可能共享一条捷径：随着输出文本变长，模型越来越依赖文本先验而逐渐脱离声学证据，即文本先验支配（TPD）。在满音频路径与移除音频后的影子路径上，下一词分布随解码推进越来越接近，因此更流畅、更自信的答案以及评委高分，都未必意味着模型“听见”了录音。

**核心思路与方法架构：** 作者提出因果声学接地（CAG）闭环，把声学依赖同时施加到生成与评估两侧。生成侧用条件式文本先验抑制解码（TPSD）比较满音频与移除音频后的下一词分布散度，在声学区分减弱且重复尚未主导时，从对数几率中扣减影子路径的影响。评估侧用反事实因果扰动置信度（CCPC）审计评委：在 3/8 片段掩码与 20 dB 噪声控制下比较评分方差，并以有符号语义效应判断掩码是否朝降低评分的方向移动；只有 CCPC 与方向置信下界均严格大于 0 的评委才获得非零聚合权重。整个流程不训练新生成器或评委、不更新检查点，排行榜只是按审计权重对评委评分加权求和；按该阈值，10 位评委中仅有两位获非零权重。

**关键实验与核心代价：** 生成侧诊断在 17 条保留的模型—设置轨迹上均观察到负相关，分箱位置与下一词分布散度 D_t 的 Spearman 秩相关均值为 -0.908，首末箱平均 D_t 降幅报告为 92%。在 64 条留出的 AudioMC 评估项上，TPSD 的声学反事实差距（ACG↑）高于标准全音频贪心解码（Vanilla）0.070（95% 置信区间 [0.033, 0.111]）；其长程重复率（LRR↓）低于层对比解码（DoLa）0.042（95% 置信区间 [-0.080, -0.011]），而相对上下文感知解码（CAD）未检出显著差异。主排行榜在 20 个系统、10 位评委和 50 条评估项上比较五种聚合规则，CCPC 的 Kendall τ 为 0.926，低于最强可比基线 Access 的 0.937；相对等权（Equal）、Access、口头置信度（Confidence）与仅掩码方差（Mask-only）四组基线的配对差均跨零，未能在已排序面板上宣称优势。在 41 个系统、17 位评委的事后污染面板中，CCPC 的 τ 为 0.927，高于 Mask-only 的 0.902（p = 0.093）和 Access 的 0.810（p < 0.001）。本地解码在四块 NVIDIA H20 GPU 上以 fp16 运行；原文未报告时延、显存或实时因子（RTF↓）数字。

**适用边界与深读导览：** 声学反事实差距、时间覆盖度和 D_t 都属于声学依赖或覆盖的代理指标，并不直接证明事实正确性；CCPC 还依赖“片段掩码比 20 dB 控制更常移除任务证据”的假设，事后污染面板也只是压力测试。结论主要限于 16 kHz 中英音频、AudioMC 留出划分、既有模型和有限评委，不能外推到未评测的语言、采样率或更开放任务。深读时应核对 TPSD 的门控参数与双流代价、CCPC 的严格大于 0 方向条件及审计样本量，并注意主面板未显著占优与事后污染面板优势之间的适用范围。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 长音频生成与裁判共享文本先验，流畅答案和稳定排名都可能失真

长录音任务通常先由音频语言模型根据整段音频与任务上下文生成摘要、解释或回答，再由大语言模型裁判按评分标准打分，最后在公开排行榜上比较系统。输入时长一长，答案词元逐步展开，声学证据离当前生成位置越来越远，模型更容易转向语言先验，用流畅、合常理的续写补上空缺。论文把这种随生成长度增加而脱离声音证据的现象称为文本先验支配（TPD）。

生成侧的典型失效是答案听起来连贯，却漏掉关键声音事实，甚至用常识替代听到的内容；裁判侧则可能优先奖励表达完整与推理顺畅，把音频支持核查放在次要位置。二者若共享同一文本先验捷径，会产生耦合故障：缺乏声学依据的回答得到高分，两者的一致又被当成可靠证明。即使所有裁判都漏掉同一段证据，自报置信度与相互一致也可能很高，因此稳定的排行榜需要与可信的排行榜分开判断。

评价要求因此需要超越文体质量，并观察更直接的条件响应。一个有用判据是：声音意义改变时，生成结果或裁判分数应随之改变；声音意义保持不变时，结果应尽量稳定。论文据此把问题拆成三项可观测任务：生成过程中全音频路径与去掉音频的路径是否保持区分；裁判是否对删去证据的扰动有方向响应，同时对保持意义的噪声控制保持稳定；这些响应证据能否在独立审查划分上变成权重，并在未见系统的排行榜上保留。

### CAG 闭环把生成约束、裁判审查与排行榜加权连在一起

为同时处理生成与评估，论文提出因果声学依据（CAG）闭环。它把每个流畅续写与每个能接入音频的裁判都视为待核验对象，并依次做三件事：生成侧文本先验抑制解码（TPSD），评估侧反事实因果扰动置信度（CCPC），以及按审查结果重加权的分数聚合。三层共享一条规则：声学意义改变时应变化，意义不变时应稳定。

下面的失败与修复对照示意图把同一段含有猫叫的输入音频分别放入左侧失败链路与右侧修复链路，既标出生成器和裁判模型脱离音频时会给出什么结果，也标出 TPSD 与 CCPC 各自介入的环节，便于先建立输入、输出、质量判断与修复路径的整体对象关系，并作为后文公式与实验指标的共同参照。

![原论文 Figure 1：Text-prior dominance affects both the generator and the judge, ultimately leading to unreliable…](/audio-research-portal/images/papers/2612.28509/figure-1-b73372997e2bd214.png)

*论文图 1：失败与修复对照示意：生成器和裁判模型都会脱离音频，TPSD 与 CCPC 分别在两端拉回声学依赖（原论文 Figure 1）。*

示意图左侧红色链路里，生成器脱离音频输入，把猫叫写成狗叫，裁判模型同样脱离音频却给出表现良好，最终得到不可靠分数；右侧绿色链路里，生成器依据猫叫写出正确答案，裁判在 CCPC 审查下依据声音判断，得到可靠结果。TPSD 位于生成器入口，CCPC 位于裁判入口，侧边回路把两端的可靠性要求连在一起。该图把修复对象定位在两端共享的捷径上，提示词长度或裁判评分能力层面的单独调整需与这种联合修复配合。

完整流水线可分成五环：第一环输入单声道 16 kHz 音频、任务上下文与待评答案；第二环生成器并行形成全音频预测和去掉音频的阴影预测，由门控决定是否压低阴影路径；第三环把音频按等时长区段屏蔽，并加入 20 dB 噪声控制，记录每位裁判的分数；第四环用方向与噪声方差筛出裁判权重并冻结；第五环用加权系统分数排序，再用扩展系统池、反声学裁判污染和分半检查压力测试。整个流程发生在推理阶段，调整对象是词元选择与聚合权重，生成器与裁判保持固定参数。

### TPSD 用全音频与消融阴影的区分度触发条件抑制

生成侧要判断模型当前是在听音频，还是只是在顺着文本先验续写。TPSD 固定已生成前缀 \(y_{\lt t}\)，同时跑两条路径：全音频路径给出 \(p_t^F=p(\cdot\mid A,X,y_{\lt t})\)，音频消融阴影给出 \(p_t^T=p(\cdot\mid\varnothing,X,y_{\lt t})\)，二者之间用 \(D_t=\mathrm{JS}(p_t^F\Vert p_t^T)\) 衡量。\(D_t\) 是标量；越接近 0，表示全音频与去掉音频后的预测越难区分，增大则表示声音输入仍在改变下一词元分布。

#### 用 1 秒片段追踪波形、对数几率与标量门控

作为教学化张量追踪，取单声道 16 kHz 音频中的 1 秒片段，原始波形可写成 16,000 个采样点的一维向量；这只是算术演示，原文协议中的评测片段以原文为准。全音频分支看到该波形，阴影分支把音频输入置空，二者共享上下文 \(X\) 与同一已生成前缀。编码器后的帧数、隐藏维度和词表大小 \(|V|\) 原文未披露，因此这里只把两路下一词元对数几率记为 \(z_t^F,z_t^T\in\mathbb{R}^{|V|}\)，具体尺寸按原文留白。

每条路径输出 \(|V|\) 维对数几率，经归一化得到 \(p_t^F\) 与 \(p_t^T\)，故 \(D_t\) 是标量。与此同时，原文维护局部 4-gram 重复风险 \(R_t\)。门控写成 \(g_t=\sigma(a(\tau_D-D_t)+b(\tau_R-R_t))\)，其中 \(\tau_D\) 与 \(\tau_R\) 是参考阈值，\(a\) 与 \(b\) 控制灵敏度，\(g_t\in[0,1]\)。按该式，声学区分变小而 \(R_t\) 尚未越过重复风险参考水平时，门控转向 1；两路仍能分开时它趋近 0。阈值与系数采用符号参数，数值以原文为限。

最大抑制强度为 \(\lambda_{\max}\)，实际强度 \(\lambda_t=\lambda_{\max}g_t\)。设 \(m\) 为逐词元掩码，保护的特殊或控制词元取 0，可抑制词元取 1，则解码用对数几率为 \(\tilde z_t=z_t^F-\lambda_t(m\odot z_t^T)\)。这里 \(\odot\) 是逐元素乘积：门控大时，减去阴影路径在可抑制词元上的对数几率；门控接近 0 时，保留全音频预测。原文特别限定，对原始对数几率做 softmax 归一化只用于计算 \(D_t\)，真正的下一词元由修正后的 \(\tilde z_t\) 与规范解码规则产生。

#### 推理路径、冻结边界和适用条件

推理时两条路径各有解码状态，阴影路径在每个词元处刷新，即原文设置的刷新间隔 \(k=1\)；间隔更大时，重复可触发更早刷新。TPSD 保持生成器参数固定，使用固定检查点、提示词和贪心解码，主要评测设 192 词元上限。它是有条件稳定器：在检测到声学区分减弱且门控足够大时改变候选取向，适用范围集中于这类退化。阴影路径还会增加每步计算，论文把降低这部分开销列为后续工作，RTF、显存或延迟留待原文补充。

### CCPC 用屏蔽与噪声扰动筛出方向正确的裁判

裁判模型保持原分时，需要进一步分辨其评分依据；它对任何扰动都改分时，也需要区分反应类型。CCPC 因而分离 3 种反应：对去除语义证据的段屏蔽敏感、对保持任务意义的 20 dB 噪声控制稳定，并且改变方向符合“删掉证据后分数应下降”。这三项缺一项，选择性得分或最终权重就可能失真。

下面的端到端工作流示意图把生成侧的条件抑制与评估侧的扰动审查放在同一画面：左侧显示全音频路径、文本先验阴影路径和干预门的关系，右侧显示语义扰动、无关扰动如何经过裁判变成可靠性分数并进入排行榜，这一组合还显示生成回答如何继续进入评估侧，正好对应前后两节拆开解释的模块。

![原论文 Figure 2：Overview of the proposed workflow.](/audio-research-portal/images/papers/2612.28509/figure-2-9c11ebd75c1caaa5.png)

*论文图 2：端到端工作流：TPSD 在生成时压低文本先验阴影路径，CCPC 用两类扰动审查裁判并重加权排行榜（原论文 Figure 2）。*

图中的生成侧以实线全音频路径保存原始信号，以带叉的阴影路径表示音频被消融；声学判别与重复风险进入菱形干预门，只有条件抑制生效时才下调阴影路径贡献。评估侧把屏蔽相关证据的语义扰动与保持意义的无关扰动并列送入裁判，并要求裁判同时满足语义敏感、对无关扰动稳定、方向正确；随后把因果可靠性分数用于重加权，得到更可信的排行榜。

#### 同一项内先算扰动方差，再对条目等权平均

对条目 \(i\) 的音频 \(A_i\)、评估上下文 \(X_i\) 与候选答案 \(Y_i\)，裁判 \(j\) 在扰动音频 \(\tilde A\) 上的分数写为 \(s_{ij}(\tilde A)=J_j(\tilde A,X_i,Y_i)\)。段屏蔽 \(C_i\) 用固定随机种子选择等时长区段，噪声控制 \(N_i\) 在预编码前加入 20 dB 噪声；审查协议对每项给裁判 1 个干净版本、2 个从 8 段中屏蔽 3 段的版本和 2 个 20 dB 噪声版本。

选择性得分定义为 \(CCPC_j=E_i[\mathrm{Var}_{A\sim C_i}s_{ij}(\tilde A)-\gamma\mathrm{Var}_{A\sim N_i}s_{ij}(\tilde A)]\)：先在同一个条目内对屏蔽扰动求方差，再减去由 \(\gamma\) 加权的噪声扰动方差，最后跨条目等权平均。方向项写为 \(\Delta_j^{\downarrow}=E_{i,A\sim C_i}[s_{ij}(A_i)-s_{ij}(\tilde A)]\)，只有在屏蔽降低裁判分数时为正，因此缺少方向检查的屏蔽方差会把噪声反应误判为可靠。

单个裁判的资格分取 \(q_j=[CCPC_j]_+\mathbf{1}[\mathrm{LCB}_{95}(\Delta_j^{\downarrow})>0]\)，即同时要求选择性得分为正，且方向项的 95% 单侧置信下界大于 0；归一化权重为 \(w_j=q_j/\sum_{j'}q_{j'}\)。若所有 \(q_j\) 都为 0，原文规定退回等权。系统 \(k\) 的加权分数是 \(\bar S_k=\frac{1}{|I|}\sum_{i\in I}\sum_jw_js_{jki}\)，然后按 \(\pi=\operatorname{argsort}_k^{\downarrow}(\bar S_k)\) 排序；排序前先按条目聚合各裁判分数，再对条目求均值。

#### 冻结的是聚合权重而不是模型参数

这些 \(w_j\) 属于审查得到的聚合权重。模型保持固定参数，生成器、裁判和外部服务沿用既有检查点或服务，权重在独立审查集估计后冻结，才用于 50 项留出排行榜。CCPC 的成立前提是段屏蔽比 20 dB 噪声控制更常移除相关证据；其适用范围是选择性扰动响应，一般推理能力或答案事实正确性属于另外的评估维度。

### 长程轨迹先现区分衰减，留出干预主要抬高声学反事实差

#### 观察性位置轨迹与留出干预的分别

生成侧先检查 TPD 本身。轨迹包括 Qwen2.5-Omni 在 16 个 AudioMC 条目上的 4 种解码设置、6 个 AISHELL-4 条目上的 9 种设置，以及两次 32 项 AudioMC 级联运行中的各 2 种设置；两段平均约 15 词元的压力运行被排除在长程汇总之外。对每个保留的模型—设置轨迹，将 \(D_t\) 与重复风险 \(R_t\) 汇入 8 个归一化位置区间，再观察位置与平均 \(D_t\) 的关系。

17 个保留轨迹的位置相关全为负，平均相关系数 \(\rho=-0.908\)；首末区间的平均 \(D_t\) 降幅为 92%。在 9 个英文设置中，\(D_t\) 与内容开放类词元发射的关联为 9/9 正，低 \(R_t\) 控制为 8/9 正，说明趋势在低重复条件下仍可见，同时保留 1 个反例，按 8/9 记录。作者把这种随位置增加而两路趋同的现象作为 TPD 诊断；它刻画轨迹层面的关联，普通生成中 TPD 的出现频率需另行估计，留出集上的解码干预用于检验改变生成路径是否有效。

#### 留出对照、地板效应与迁移失败项

生成侧留出评测使用 64 个 AudioMC 条目，与试点 50 项不相交。标准全音频贪心解码、TPSD、按层对比解码（DoLa）和上下文感知解码（CAD）共享提示词、检查点、贪心策略与 192 词元上限；TPSD 只在试点划分上固定，另外两种方法按公开实现运行，留出项保持既定设置。每个方法还共享同一个去音频参考，用于计算候选输出的反事实差异。

指标方向分别是：长程重复率 LRR 越低越好，度量重复 4-gram 质量占比；Dist-3 越高越好，是唯一三元组比例；时间覆盖 TC 越高越好，但只作为评分关键词组覆盖的代理，时间定位需另设指标；声学反事实差 ACG 越高越好，等于 1 减去全音频与去音频输出词元集合的 Jaccard 相似度。汇总值为均值±标准差，对比区间来自 2,000 次配对条目自助重采样，使用同一组重采样索引，重采样单位是条目。

TPSD 的 LRR 均值为 \(0.008\pm0.020\)，标准全音频贪心解码为 \(0.016\pm0.054\)；Dist-3 为 \(0.984\pm0.030\) 对 \(0.980\pm0.049\)，TC 为 \(0.260\pm0.217\) 对 \(0.238\pm0.220\)。最清楚的是 ACG 从 \(0.716\pm0.234\) 升到 \(0.786\pm0.172\)，TPSD 减标准解码为 0.070，95% 置信区间从 0.033 到 0.111，不含 0。其余三项的点估计都朝期望方向，但 LRR 差 −0.008 的区间从 −0.020 到 0.002、Dist-3 差 0.004 的区间从 −0.004 到 0.013、TC 差 0.021 的区间从 −0.012 到 0.055，均跨 0，按未解析记录。

相对 DoLa，TPSD 在 LRR、Dist-3 和 TC 上分别解析出 −0.042、0.028 与 0.053 的差值，区间依次为 −0.080 至 −0.011、0.007 至 0.055、0.006 至 0.104；ACG 点差为 −0.032，区间 −0.071 至 0.004，且 DoLa 的均值 0.817 高于 TPSD 的 0.786，因此 ACG 均值由 DoLa 保持更高。相对 CAD，四项差值区间都含 0，按未解析处理。

LRR 收益的区间未解析，原因有明确地板：86% 的标准解码输出保持零重复 4-gram，把上限从 192 词元放宽到 512 也只改变一个输出。探索性强制长度控制对所有分支在 192 或 384 词元前压低序列结束词元（EOS），此时汇总 TPSD 相对标准解码把 LRR 降低 0.045，95% 区间 0.011 至 0.080，同时改善 Dist-3 与 ACG。音频屏蔽与提示改写控制保留了声学响应性；迁到 Qwen3-Omni-30B-A3B 后重复与 ACG 收益保留，TC 收益不保留。这些结果支持条件抑制在可检测的长程退化阶段起作用；适用范围限于这类阶段，外推到其他解码场景需额外证据。ACG 描述词元集合反事实差，事实正确率另设指标。

### 裁判权重只给通过方向门槛者，排行榜转移要到扩展池才显出区分度

#### 10 位裁判的审查结果

评估侧先看异质 10 位裁判面板。面板含 3 位直接接音频的裁判、2 位自动语音识别（ASR）转录裁判、1 位只看均方根能量与过零率八区间摘要的裁判、4 位纯文本裁判；每位对干净、两个三选八屏蔽和两个 20 dB 噪声版本打分并返回分数、置信度、证据与理由。排除此前条目后，额外 80 个 AudioMC 条目按随机种子 2026 分成 30 项审查集与 50 项留出评测；除 ASR+GLM-5.2 少一次调用、样本为 29 外，其余裁判为 30 项，缺失项保持空缺。审查答案由不属于裁判面板和系统池的独立 Qwen3.5-Omni-Plus 服务产生。

正权重由两项共同决定：选择性得分为正且方向项下界大于 0；因此下面的审查结果表同时呈现得分大小与有符号屏蔽响应能否排除方向错误，空白和跨行按原表位置读取。

| Judge | CCPC | ∆↓ | LCB | wj |
| --- | --- | --- | --- | --- |
| Gemini-3.1-P | 2.340 | 0.842 | 0.133 | 0.755 |
| Gemini-2.5-P | 2.142 |  |  | 0.000 |
|  |  | −0.617 | −1.550 |  |
| Gemini-3-P | 3.948 | 0.000 |  | 0.000 |
|  |  |  | −0.967 |  |
| ASR+GPT-4.1 | 0.758 | 0.833 | 0.267 | 0.245 |
| ASR+GLM-5.2 | 2.662 | 0.569 |  | 0.000 |
|  |  |  | −0.466 |  |
| Digest+GPT-5.5 |  |  |  | 0.000 |
|  | −0.054 | −0.200 | −0.467 |  |
| GPT-4.1 (text) | 0.027 | 0.175 |  | 0.000 |
|  |  |  | −0.050 |  |

表中多名裁判的原始记录跨行排印，空白单元是换行留白，保持原表的空白状态，缺失值按原样保留。按两道门槛，只有 Gemini-3.1-P 与 ASR+GPT-4.1 得到正权重，分别为 0.755 与 0.245，和为 1.000。Gemini-2.5-P 虽有正选择性得分 2.142，但屏蔽方向项为 −0.617、下界为 −1.550；Gemini-3-P 方向项为 0.000、下界 −0.967；ASR+GLM-5.2 的下界 −0.466；摘要特征裁判的选择性得分为 −0.054。纯文本 GPT-4.1 的下界为 −0.050，虽已是原文所述纯文本裁判中最大者，仍为负，故 4 位纯文本裁判权重均为 0。逐位通过方向门槛后，最大下界只用于说明文本裁判结论的保守性，权重仍按每位裁判自己的门槛确定。

外部人工锚点由 14 位经过相关背景与 1 至 5 分评分标准筛选的标注员完成，他们对 40 个盲化的原始、屏蔽和完全消融案例评分，平均评分者间 Spearman 相关为 0.821；CCPC 复现了代表性直接音频、摘要特征与纯文本裁判的排序。该检查覆盖有限案例，受控探针裁判留在排行榜权重之外。

#### 冻结权重在不同系统池上的排名转移

排行榜在 20 个系统、50 个留出条目和 10 位裁判上比较 5 种由审查集冻结的规则：等权、只保留直接音频接入、自报置信度、仅看屏蔽方差，以及 CCPC。系统分数用系统池之外 2 位音频模型的平均作为模型共识参照，再算 Kendall τ；数值越高表示与参照排序越接近。20×10×50 个评分格全部完整，下面的表还列出后加 21 个系统及构造污染至剂量四的两个后验压力池，† 标记后验分析，主比较限于无此标记行。

| Systems/Judges | Equal | Access | Conf. | Mask-only | CCPC |
| --- | --- | --- | --- | --- | --- |
| 20/10 | 0.884 | 0.937 | 0.895 | 0.916 | 0.926 |
| 41/10† | 0.815 | 0.929 | 0.863 | 0.929 | 0.927 |
| 41/17† | 0.763 | 0.810 | 0.788 | 0.902 | 0.927 |

在 20/10 干净主池，5 种规则都接近上限，CCPC 均值为 0.926；原文报告它的四个配对基线差值区间都含 0，因此按未解析记录，均值本身用于描述排序水平。后验加入的 21 个系统由 1.5 或 3 秒截断、15% 至 60% 转录丢词或短文本提示构造，49 个共同条目上的系统对比由 190 组增到 820 组；这让原本都在高位的规则显出可混叠区域。

在 41/10† 池，CCPC 均值为 0.927，解析地高于等权 0.815 与自报置信度 0.863，但与音频接入 0.929、只按屏蔽方差 0.929 的差值区间含 0。到 41/17† 的剂量四污染池，CCPC 保持 0.927，而音频接入降到 0.810、等权 0.763、自报置信度 0.788、只按屏蔽方差 0.902；这些配对差值在下一节展开，跨池均值分别由各自配对检验解读。

### 构造反声学裁判污染检验收益及其边界

剂量四污染是后验构造的压力测试，真实裁判群体中的反声学模型出现频率需独立数据估计。实验从 10 位裁判面板出发，先加入 3 个直接音频受控变体：截断输入、错配音频与只看流利度的评分标准，得到 13 位；再按固定顺序注入 1 至 4 位反声学裁判，其反向评分标准奖励缺乏支持的细节。每位被注入者都在有符号方向检验中失败，因此即便能直接接入音频且自报高置信度，其 CCPC 权重仍为 0。

下面的双面板曲线显示剂量从 0 增到 4 时 5 种规则的排名质量，以及 CCPC 相对每一种基线的 Kendall τ 差值；横轴都是注入的反声学裁判人数。左侧面板用绝对分数观察谁随污染退化，右侧面板用差值观察 CCPC 的相对优势怎样随注入人数扩大，两者共同对应上面的 41 个系统压力池。

![原论文 Figure 4：Post-hoc constructed contamination on 41 systems.](/audio-research-portal/images/papers/2612.28509/figure-3-918da51070b8385d.png)

*论文图 3：构造污染剂量从 0 到 4 时 CCPC 与其余规则的排名质量及 Kendall τ 差值曲线（原论文 Figure 4）。*

在（a）排名质量面板中，横轴是剂量 0 至 4，纵轴是 Kendall τ；绿色实线 CCPC 在约 0.927 处保持平坦，蓝色虚线只按屏蔽方差、紫色点线自报置信度、橙色点划音频接入和灰色实线等权随污染加重而下降，其中音频接入从干净池约 0.929 降到剂量四约 0.810。在（b）差值面板中，灰色等权优势到剂量四最大，紫色置信度次之，橙色音频接入从接近 0 上升，蓝色屏蔽方差只缓慢上升；到剂量四时，CCPC 对音频接入的 τ 差为 0.117，对只按屏蔽方差仅 0.024。该图展示固定剂量构造下的曲线，自然部署中的规律需另行验证。

把剂量四的配对差值单独列出，可以直接核对哪些相对优势的共享自助重采样检验越过了统计门槛，哪些点估计虽为正但区间仍与 0 相容；这也便于按同一污染剂量区分统计解析优势与区间跨 0 的正点估计，避免仅凭两条曲线的视觉间距判断胜负。表中每行都在同一污染剂量下比较 CCPC 与一条基线，p 值来自共享配对重采样，并非不同系统之间的独立检验。

| Contrast | ∆τ | p |
| --- | --- | --- |
| CCPC −Equal | 0.163 | < 0.001 |
| CCPC −Access | 0.117 | < 0.001 |
| CCPC −Confidence | 0.139 | < 0.001 |
| CCPC −Mask-only | 0.024 | 0.093 |

表中 CCPC 相对等权、音频接入和自报置信度的差值分别为 0.163、0.117、0.139，配对检验的 p 值都小于 0.001；相对只按屏蔽方差的差值为 0.024，p 等于 0.093，区间跨 0，按平局记录。原文还报告音频接入优势随每名注入裁判增加 0.0295，95% 区间 0.0144 至 0.0405；剂量四时该优势的 95% 区间为 0.066 至 0.173。

其他控制逐一检验并排除较简单的解释。冻结 CCPC 权重在随机非负且和为 1 的权重中排在 99.8 至 100 百分位；半划分检验中，与在另一半拟合的参照权重相比，Kendall τ 只差 0.004；单一受审裁判在各面板上的稳定改进证据有限，收益来自筛选组合的整体作用。这些结果支持该构造污染下的聚合鲁棒性；剂量顺序固定，反声学裁判的注入比例人为设定，扩展系统与污染池均为后验检验，真实公开榜单的失效概率需独立数据估计。

### 度量代理、任务假设与后验压力场景界定了证据范围

论文的证据边界首先在度量对象。\(D_t\)、TC 和 ACG 只描述生成对声音的条件依赖、关键词组覆盖代理或全音频与去音频输出差异，不等于事实正确。一个答案可能更依赖音频却仍答错；TC 不是时间定位分数，ACG 也不是语义正确率。TPSD 的结论针对条件门控捕捉到的退化阶段，原文明确它不是所有幻觉的解药。

CCPC 依赖一个任务假设：等时长段屏蔽比 20 dB 噪声控制更常删掉与答案相关的证据。它测的是选择性扰动响应，不是总体推理能力或裁判正确性；对说话人身份、韵律与局部事件等更细的声学变化，当前三选八区段掩码未必足够，论文把这类更具针对性的扰动列为后续工作。裁判分数、方向下界与权重也必须区分：选择性得分为正而方向下界不正的裁判仍为 0，不能拿正 CCPC 代替方向证据。

数据与模型面也有限。主实验是英文 AudioMC 最终轮与中文 AISHELL-4，主要生成器为 Qwen2.5-Omni-7B，迁移测试到 Qwen3-Omni-30B-A3B 与 Whisper-tiny–Qwen3-1.7B 级联；语言、任务类型和裁判供应商仍不覆盖所有长音频场景。排行榜参照是系统池之外模型形成的共识，不是对所有系统的人类真值排序；人工锚点只有 14 位标注员与 40 个案例。

后加的 21 个系统、13 至 17 位裁判压力面板和反声学裁判污染都是后验分析，不能当作预先注册的主检验；干净面板中音频接入与可靠性重合也提醒，压力测试只验证已定义场景。部署上，TPSD 每步保留阴影路径会提高计算，原文未给 RTF、TTFA、显存与吞吐，且门控阈值、系数和最大抑制强度数值未披露。最后，原文未给出可确认的作者代码、模型权重或数据下载链接，也没有可直接运行系统；提到外部数据集和模型名不等于代码、权重或端到端复现环境已经开放。

在以上限制内，生成、裁判与排行榜三个环节的证据方向一致：让输出更多随声学意义改变，让裁判权重服从有方向的选择性响应，并把冻结权重带到未见系统，能减轻共享文本先验带来的排序失真。这个结论的强度来自跨模型、语言、裁判接入方式与压力池的相互印证，而不是某一个解码规则或单一评价指标。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测音频为单声道 16 kHz 波形；扰动包括从 8 段中屏蔽 3 段等时长区段，以及在预编码前加入 20 dB 的零均值白高斯噪声控制。原文未披露编码器帧长、帧移、码率、前瞻延迟、RTF 与 TTFA。
- **训练与评测数据**：没有生成器或裁判模型的训练阶段。实验使用 AudioMC 最终轮英文样本与 AISHELL-4 中文样本；生成侧轨迹含 16 个 AudioMC 条目、6 个 AISHELL-4 条目和两次 32 项级联运行。TPSD 留出评测为与 50 个试点项不相交的 64 项；裁判审查把额外 80 项按随机种子 2026 分成 30 项审查和 50 项评测，系统池含 20 个原始系统及后验增加的 21 个系统。
- **算力与训练耗时**：本地解码在 4 块 NVIDIA H20 GPU 上以 fp16 运行；远程生成与评审使用温度 0。原文未披露总显存、吞吐或单条时延，也没有训练步数与训练耗时，因为模型参数未训练。
- **核心超参数与配置**：没有优化器或学习率。TPSD 使用贪心解码、192 词元上限和逐词元刷新阴影状态；声学判别阈值、重复风险阈值、门控系数与最大抑制强度的具体数值未披露。CCPC 使用 20 dB 噪声控制、噪声方差惩罚系数以及 30 项审查划分，权重经 95% 单侧下界筛选后再归一化。
- **推理速度与部署开销**：TPSD 每个解码步都维护全音频与消融阴影两条路径，并读取阴影预测作门控；CCPC 对每位裁判的每个条目评干净、2 个段屏蔽和 2 个噪声版本。原文说未来需降低阴影路径开销，未报告 RTF、TTFA、显存、吞吐或参数量。
- **开源产物与协议状态**：作者未给出可确认的代码仓库、模型权重或数据下载来源，不能据此认定这些产物已经公开。AudioMC、AISHELL-4 是论文引用的数据集，Qwen、Gemini、Whisper 等是外部模型或服务。
- **附录与补充材料要点**：所给材料未见附录；可见正文列出了数据、划分、指标、硬件与主要对照，但未给出门控阈值具体值、编码器内部规格和部署延迟。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.28509v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：17 条保留轨迹的 D_t 随分箱位置一致下降，平均 Spearman 为 -0.908，为 TPD 机制诊断提供直接证据。

- 核心优势：在 64 条留出 AudioMC 上，TPSD 相对 Vanilla 的 ACG 提高 0.070 且 95% 置信区间不含零，相对 DoLa 还改善 LRR、Dist-3 和 TC；对 CAD 无显著差异。

- 核心优势：CCPC 审计使主面板 τ 达到 0.926、后验污染面板 τ 达到 0.927，污染下高于 Access 的 0.810，但主面板低于 Access 的 0.937 且四组配对差不显著。

- 主要短板：主排行榜 CCPC 的 τ 为 0.926，低于 Access 的 0.937，且相对 Equal、Access、Confidence 与 Mask-only 的配对差均跨零，不能支持普遍优于现有聚合规则。

- 主要短板：TPSD 的 τ_D、τ_R、a、b、λmax 及受保护词元未给出，CCPC 的 γ 未给出，关键干预配置难以独立复核。

- 主要短板：未量化影子双流开销，也未报告 RTF、吞吐、延迟或显存；后验扩展与污染分析属事后压力测试，且最终仅 2 位评委获非零权重。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
