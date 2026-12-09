---
title: "Overtone: Fine-Grained Audio Reasoning via Diagnostic-Driven Delayed Acoustic Fusion"
date: 2026-11-30
draft: false
description: "针对音频大模型中间层语义上升而说话人与音高可辨别性下降的表征重组，Overtone 用冻结 WavLM 旁路在第 12、16、20、24 层延迟注入声学证据，在 MMAU 上达到同级开源最优并以平均增加 0.36 秒为代价换来语音与音乐的大幅提升。"
tags: ["注意力机制", "强化学习", "音乐", "语音", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "压缩区之后再听：Overtone 如何恢复细粒度声学推理"
paper_digest_original_title: "Overtone: Fine-Grained Audio Reasoning via Diagnostic-Driven Delayed Acoustic Fusion"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.573"
paper_digest_workbench_source_sha256: "3fb328040ef27cf1417f0e84be183964c130207d0c28a3fa5d794cb9c350af4e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.573/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.573.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频大模型中间层语义上升而说话人与音高可辨别性下降的表征重组，Overtone 用冻结 WavLM 旁路在第 12、16、20、24 层延迟注入声学证据，在 MMAU 上达到同级开源最优并以平均增加 0.36 秒为代价换来语音与音乐的大幅提升。"
paper_digest_reader_sections: [{"heading":"语义越强听辨越弱：中间层的表征重组瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"绕过压缩区的延迟融合：两遍重听总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双轨编码与门控跨注意力如何按需取回证据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据漏斗与两阶段训练：只留真正依赖音频的样本","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果：在语音与音乐上拉开差距，代价是少量延迟","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与机制：延迟、重构与真实声学缺一不可","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复现与选型：何时有效何时失效","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Zhuoyan Mi"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Kangle Sun"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Yikai Yang"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Yujie Fu"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Yuehai Wang"}]
paper_digest_abstract_sha256: "428b3b4c10d468e722d63bf75bc62aaa929577fd8883508f5e609be631974dcc"
paper_digest_sidecars: {"citation.bib":{"sha256":"7d62b64e550550a2aeba67506ab431f4abea67a2afd26d102eca6737ad10310b","url":"/audio-research-portal/client/papers/2026-11-30/conference-51767f97589cdea240a0355a/citation.bib"},"citation.json":{"sha256":"02b64366d1eef5f6d6bcb9129c735d8d2007027724334be266055fcc6036309f","url":"/audio-research-portal/client/papers/2026-11-30/conference-51767f97589cdea240a0355a/citation.json"},"citation.ris":{"sha256":"5f0521de2b29a5917b7d9914d3bef4d61608550465adfcd54825c856d6ac02c4","url":"/audio-research-portal/client/papers/2026-11-30/conference-51767f97589cdea240a0355a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"625c63d47154c391fec285cbf4edcf2c5e7db0420075e09eafc6a7e2d9617f93","url":"/audio-research-portal/client/papers/2026-11-30/conference-51767f97589cdea240a0355a/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.573"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.573"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.573"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.573/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.573.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2643c13dd66144270300e8752b42dfaa5e269d43a288b18c5981b30c67649ca4"
paper_digest_api_reader_plan_sha256: "3c60784f68f8e10359a7790abd3159addb0c1be94f8f975283d6e4b7c09c6a2e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "20d94ec31475c656915260a81be7c2c1cfca366fec183042c4af989fb98d343a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2d8d42cf50aec0cf5722ad1d17ac8f4fd57d0fbce0f9a19c7e93149dbaca5e05"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "536af3d5d0a506bad5bc82ef157f8486a530804f329eb9bb9217b94026244463"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e7f8f1ffef4d82713614e3dc995e76c04114a731b2d640e20219d8f2dcc04b77"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 压缩区之后再听：Overtone 如何恢复细粒度声学推理

> 英文题目：*Overtone: Fine-Grained Audio Reasoning via Diagnostic-Driven Delayed Acoustic Fusion*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.573`
> DOI：`10.18653/v1/2026.emnlp-main.573`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.573/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.573.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 8.1/10 | 技术严谨 7.6/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zhuoyan Mi：Zhejiang University, Hangzhou, China
- Kangle Sun：Zhejiang University, Hangzhou, China
- Yikai Yang：Zhejiang University, Hangzhou, China
- Yujie Fu：Zhejiang University, Hangzhou, China
- Yuehai Wang：Zhejiang University, Hangzhou, China

## 📌 核心摘要

**问题与瓶颈：** 面向语音、环境声与音乐统一理解的音频大模型以连续音频表征直接输入大语言模型，输出为选择题答案与推理链，在语音识别等语义任务表现较好，但在说话人区分与细微音高差异等细粒度声学辨别上持续偏弱。现有重听路线仍让重注音频穿过全部大模型深度，强化学习增强推理则作用于已被剥离细节的表征，均未处理层级压缩根因。作者对 Qwen2.5-Omni 7B 的 14 层线性探针显示，关键词内容准确率从编码器输出的 22.8% 升至第 8 层的 64.4%，而说话人身份准确率总体下降近 50 个百分点，最陡下降集中在第 6 层至第 12 层，音高水平呈平行轨迹，冻结 WavLM-Large 则保留声学而语义较弱。

**核心思路与方法架构：** 与全层重注的最接近基线相比，实质增量是在压缩区之后按需注入独立声学记忆并用门控决定是否取用，其余语义路径保持不变。具体样本处理为，第一遍基于完整音频与问题生成含结构化标签 `<seg>` 的思维链，给出相关时间区间 [s, e]，再从原始波形截取该片段走双轨编码，语义轨来自 Qwen 音频编码器并作为常规音频词元从第 0 层参与自注意力，声学轨来自冻结自监督语音模型 WavLM-Large 经可训练投影与层归一化存入声学记忆，仅在第 12 层、第 16 层、第 20 层与第 24 层经门控交叉注意力注入，门控初值接近 0.007 以保留预训练行为，无记忆时整条旁路被跳过，训练另用重构正则约束深层保留可预测 WavLM 特征的信息。

**关键实验与核心代价：** 在 MMAU 全量集上，Overtone 7.4B 模型语音域 80.97%、声音域 77.87%、音乐域 74.13%、平均 77.66%，高于同规模 Echo 7B 模型的 77.87%、79.62%、72.33%、76.61%，其中语音域高于表中全部专有与开源模型，平均分超过 30B 的 Qwen3-Omni 71.80%，MMAR 平均 69.58% 略低于 Echo 的 69.99% 而远高于基座 Qwen2.5-Omni 的 57.33%，原文报告在 MMAR 上相对基座提升 12.3 个百分点。在 MMAU-Pro 上总体提升 7.6 个百分点且开放问答提升 7.5 个百分点，在 MMSU 上音系感知与副语言感知分别提升 30.4 个百分点与 26.9 个百分点，而语义推理保持 87.6% 对 88.0% 基本稳定。代价方面，相对仅微调基线平均推理时延增加 0.36 秒，约 18%，未触发旁路时跳过第二遍编码与恢复。

**适用边界与深读导览：** 结论成立前提是待验证证据为局部细粒度声学线索且可被时间区间定位，对需要全局 tempo 趋势整合、生态声学常识或短于 3 秒片段的情形收益有限，门控在事件计数等偏语义子任务仍强激活，路由行为尚难解释。深究探针配置与跨模型泛化可看诊断研究章节，深究门控初始化、重构损失权重与两阶段触发训练可看方法与附录细节，消融与分任务分解可看实验结果表格与相邻说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语义越强听辨越弱：中间层的表征重组瓶颈

音频大模型在语义理解上已经很强，语音识别与常识问答表现突出，可是在区分说话人身份与细微音高变化等任务上长期偏弱。早期级联做法把识别文本交给语言模型，丢失了情感与环境等线索。近期端到端模型直接接入连续音频，也有双编码器在输入层融合语义与声学，但每一次前向都经过全部深度。重听式推理虽然允许回看音频片段，注入信号仍要穿过整个深度，推理增强则在已被抽掉细节的表征上继续优化，难以触及根因。

要判断瓶颈是否在结构而非数据规模，需要逐层观察信息去向。原文对 Qwen2.5-Omni 7B 的 14 个代表层做线性探测，在 L6 至 L12 加密采样，以冻结的 WavLM-Large 作为声学上限参照。任务覆盖说话人身份与音高等级等细粒度声学，以及关键词内容等语义，全部在 LibriSpeech 上训练，音高与关键词采用按说话人划分以防身份泄露。

[![原论文 Figure 2：Linear probe accuracy across layers of Qwen2.5-Omni 7B.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-2.png)

*论文图 2：Qwen2.5-Omni 逐层线性探测曲线，声学下降与语义上升在 L6 至 L12 交汇（原论文 Figure 2）。*

像素显示 3 条曲线走向明显分叉。红色说话人身份从编码器附近约 91.0% 下滑，到 L6 约 76.7%，到 L8 跌至约 55.0%，深层徘徊在约 40.0% 附近，总体下降近 50 个点。黄色音高等级从约 73.0% 降至深层约 41.0%。蓝色关键词内容则从编码器输出约 22.8% 快速爬升，到 L8 达到约 64.4%，之后保持平稳。两条虚线为 WavLM 参考，分别为说话人 97.5% 与音高 70.9%，灰色竖线标出 L6 至 L12 核心压缩区，阴影为多次种子的波动范围。

这种此消彼长被作者称为表征重组，与语言建模目标一致，抽象语义时系统性覆盖细节。附录在另外 3 套模型上复现了同类趋势，Audio-Flamingo-3 8B 在编码器到语言模型交界处骤降，Qwen3-Omni 30B 在中深层缓慢下滑，Step-Audio-R1 33B 先升后降，但深层说话人辨别率仅 40.0% 至 74.0%，都远低于 WavLM 的 97.0% 量级。压缩位置因结构而异，因此注入点需要按模型实测确定，声学来源必须独立于语言模型，恢复方式也要自适应而非按属性穷举专家。

### 绕过压缩区的延迟融合：两遍重听总览

与最近基线相比，Overtone 保留了 Qwen 音频编码器的语义通路，新增了一条冻结的 WavLM-Large 声学通路。声学特征经可训练投影对齐到语言模型维度，存入声学记忆，再经门控跨注意力在第 12、16、20、24 层注入，绕过核心压缩区。训练配有重构正则，推理配有可学习的片段定位与选择性重听。不同于输入层融合每步都用双编码器，也不同于把片段经标准编码器送回全部层的做法，延迟注入让高保真证据只在深层出现。

整体流程可分为 3 段理解。第一遍用完整音频加问题生成思维链并标出待核查区间，第二段对该区间做语义与声学双轨编码，第三段带着两路证据生成最终答案，其中虚线部分只在训练时激活。下段图像把暂停标记、前缀拼接与门控位置画得很清楚，建议先看箭头走向再看汇合点。

[![原论文 Figure 3：Overtone inference pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-3.png)

*论文图 3：Overtone 两遍推理流程，双轨编码与门控跨注意力在深层汇合（原论文 Figure 3）。*

像素顶部为第一遍推理，问题文本经分词器变为文本标识，波形经冻结的 Qwen 音频编码器变为音频标识，一起送入 L0 至 L27 主干，输出思维链与红色 2.5 秒至 4.0 秒区间标签并暂停。中部为双轨提取，同一片段分别走语义轨得到语义记忆与声学轨得到原始特征，再经投影加层归一化得到声学记忆存入缓存。底部为第二遍推理，L0 至 L11 只有自注意力，L12 至 L27 叠加门控跨注意力，柱状显示 L12 门均值约 0.051 到 L24 约 0.151，语言模型头冻结输出答案，预测头虚线输出声学重构并参与损失。

执行时模型自主决定是否重听。第一遍若无区间标签或重启控制器判定无益，则声学记忆为空，门强制为零，退化为标准自注意力，不增加开销。第二遍前缀由第一遍序列加思维链加语义记忆组成，声学记忆只经跨注意力读取。第一阶段用监督冷启动学习触发语法与定位，第二阶段用策略精炼优化分段交并比，控制器离线训练且梯度不回流主干。

### 双轨编码与门控跨注意力如何按需取回证据

#### 双轨来源与互补分工

双轨提取从原始波形截取区间片段。语义轨来自 Qwen 音频编码器，按常规音频词元拼接到词元流，从第 0 层开始参与自注意力。声学轨先用冻结 WavLM 提取 1,024 维特征，再经可训练线性层映射到 3,584 维并做层归一化，得到声学记忆。两轨按设计互补，前者偏向语义对齐，后者保留掩码语音预训练留下的音色与音高细节，避免浅层表征在后续重组中再次被污染。冻结外部编码器使声学来源独立于语言模型目标，保持细粒度结构不被语义抽象覆盖。

#### 延迟注入与门控取用

延迟融合只放在压缩区之后。在第 12、16、20、24 层，先算标准自注意力得到当前隐状态，再以该隐状态为查询、声学记忆为键值算跨注意力，最后按原隐状态加门乘跨注意力输出更新，门为对数几率经 S 形函数得到，随词元位置变化。门参数全零初始化且偏置为负 5，起始值约 0.007，基本保持预训练行为，需要细粒度证据的词元在训练中逐渐打开。跨注意力采用分组查询注意力，28 个查询头与 4 个键值头，头维度为 128 维，与主干配置一致。声学记忆为空时直接跳过跨注意力，不增加开销。

#### 重构约束与两阶段定位

只靠问答损失不足以教会旁路取用声学，模型可能走语义捷径。为此在末层隐状态对应音频位置加显式重构目标，损失为 1 减去预测与冻结 WavLM 特征余弦相似度的平均，预测头为 3,584 到 2,048 再到 1,024 的两层感知机，目标侧做停止梯度。第一阶段权重为 0.1，用于把深层锚定到声学目标，第二阶段权重为 0，以便策略专注任务奖励。去掉该项的变体保持其他超参不变，用于验证必要性。

定位与重听分两个阶段学习。监督微调阶段用参考区间教会区间语法与定位，损失为下一词元交叉熵加 0.1 倍重构项。精炼阶段用分组相对策略优化，奖励由答案正确 0.50、格式有效 0.20、分段交并比 0.15 与越界负 0.30 等多项组成，另有无分段与多答案等小额惩罚，每个提示采样 8 条轨迹，散度系数为 0.04。学到的触发在语音上最积极，触发率语音为 73.4% 、音乐为 56.7% 、环境为 51.9% ，平均交并比为 0.93 ，超过 96% 的片段交并比不低于 0.5 ，无效回退低于 7% 。推理时轻量控制器依据首遍输出决定是否执行第二遍，避免不必要的声学编码。

#### 重听控制与空记忆行为

轻量控制器在首遍之后决定是否执行第二遍，只用首遍可观测信号，包括文本长度、区间标记数量与合法性、区间起点终点时长与中心、越界余量、区间占音频比例、答案对数几率与前两选项差值，以及语音环境音乐等领域嵌入。控制器为 3 层感知机，隐层维度为 64 ，领域嵌入维度为 8 ，学习率为 0.001 ，权重衰减为 0.0001 的自适应矩估计变体优化 200 轮，离线独立训练且梯度不回流主模型。若首遍错误而第二遍纠正则标为 1 ，其余标为 0 ，标签池与微调训练及全部评测基准互不重叠，阈值在 0.05 到 0.95 之间以 0.01 步长扫描择优。首遍或被抑制时声学记忆为空，注入层退化为标准自注意力输出，不产生额外开销。

### 数据漏斗与两阶段训练：只留真正依赖音频的样本

训练数据约 75,000 道多项选择，覆盖语音、环境、音乐与跨域混合 4 类。混合样本把不同域片段以短静音拼接，迫使模型做跨域推理。数据先经跨模型共识生成，再经静音音频过滤，只保留真正依赖音频的强样本。下表列出各域来源与规模，便于核对分布。

| Domain | Sources | Samples |
| --- | --- | --- |
| Speech |  | 31k |
| Environmental | FSD50K | 18.8k |
| Music |  | 15k |
| Mixed | Cross-domain concatenation | 11k |

语音约 31k 条，来自 LibriSpeech 与 VoxCeleb2，环境约 18.8k 条，来自 AudioSet-Strong、FSD50K 与 ESC-50，音乐约 15k 条，来自 MusicCaps 与 AudioSet-Strong，混合约 11k 条来自跨域拼接。语音与音乐最依赖细粒度线索，环境更依赖事件级结构，这一分布与后文按域增益互相印证。

从原始音频到最终训练集经过多级筛选，保留率揭示了质量控制的关键。字幕生成接近全保留，问答生成平均每条音频产出 2.63 道，法官路由与静音过滤淘汰过半。下表给出每阶段计数与通过率，可复算整体保留率。

| Stage | Count | Pass rate / ratio |
| --- | --- | --- |
| Raw QA generated | 258,793 | 2.63 / clip |
| Judge-routed to SFT | 154,689 | 60.9% |
| Silent-audio strong subset | 75,851 | 49.0% |
| Final SFT training set | 75,851 | 29.3% (overall) |

98,513 条音频产出 98,400 条字幕，通过率 99.9%，原始问答 258,793 道，结构后处理保留 254,086 道，通过率 98.2%，法官路由 154,689 道，占 60.9%，静音强子集与最终集均为 75,851 道，占 49.0%，整体保留 29.3%。弱样本 78,838 道，占 51.0%，说明仅靠法官仍不足。第一阶段训练 5 轮，学习率 5×10 负 6 次方，批量 64，精度为 bf16，最大长度 2,048，全部实验在 8 卡 A100 80 GB 上完成，主干用秩 16 缩放 32 的低秩适配微调注意力与前馈投影。

### 主结果：在语音与音乐上拉开差距，代价是少量延迟

评测覆盖 4 个公开基准。MMAU 考察语音、环境与音乐推理，MMAR 强调跨域与多语混合，MMAU-Pro 含开放问答并用语言模型做裁判，MMSU 区分感知与推理及语义、音韵与副语言维度。所有基准均用相同推理设置，且未参与训练与模型选择。对比覆盖专有系统、大规模开源模型与 8B 以内同级推理增强模型，重点看声学依赖域的增益是否稳定。

下图对比基座、仅监督微调与 Overtone 在 MMAU 小规模划分上的分域准确率与推理延迟。左侧 3 组为语音、环境与音乐准确率，右侧为延迟，双纵轴设计让增益与代价同图可见。建议先看深色柱相对中间柱的抬升，再看右侧延迟柱的增加幅度。

[![原论文 Figure 4：MMAU-mini accuracy by domain and time latency across Base, SFT, and Overtone.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-4.png)

*论文图 4：MMAU 小划分分域准确率与延迟对比，语音与音乐增益最大（原论文 Figure 4）。*

像素中语音从 54.6% 经 67.3% 升至 84.7%，标注相对监督微调提升 17.4 个点。环境从 61.6% 经 79.0% 升至 81.7%，提升 2.7 个点。音乐从 53.6% 经 64.7% 升至 78.1%，标注提升 13.5 个点。延迟从 1.15 秒经 1.95 秒升至 2.31 秒，增加 0.36 秒，约 18.0%。监督微调已能抓住粗粒度事件结构，但在语音与音乐等细粒度域趋于平顶，延迟旁路恰好补上这一缺口。

为核对开放问答与细粒度感知的泛化，需要看 MMAU-Pro 与 MMSU 的完整对照。下表保留基座与 Overtone 的全部行列，开放问答由语言模型裁判评分，MMSU 报告感知与推理在 3 个维度上的表现，可直接比较最大收益与持平项。

|  | Spe. | Snd. | MMAU-Pro (%) Mus. | Open | Avg | Sem. Per. | Pho. Per. | Par. Per. | MMSU (%) Sem. Rea. | Pho. Rea. | Par. Rea. | Ovr. |
| Qwen2.5-Omni | 58.1 | 47.8 | 62.7 | 56.3 | 54.6 | 55.4 | 37.6 | 39.5 | 88.0 | 81.8 | 52.2 | 61.0 |
| Overtone | 75.6 | 51.7 | 69.5 | 63.8 | 62.2 | 61.3 | 68.0 | 66.4 | 87.6 | 89.0 | 69.6 | 75.4 |
| ∆ | +17.5 | +3.9 | +6.8 | +7.5 | +7.6 | +5.9 | +30.4 | +26.9 | −0.4 | +7.2 | +17.4 | +14.4 |

上表显示 MMAU-Pro 平均提升 7.6 个点，开放问答提升 7.5 个点，语音感知提升 17.5 个点。MMSU 音韵感知提升 30.4 个点，副语言感知提升 26.9 个点，副语言推理提升 17.4 个点，而语义推理 87.6% 与 88.0% 基本持平。完整 MMAU 上语音 80.97%，领先次优 77.87% 约 3.1 个点，平均 77.66% 超过回声模型的 76.61% 与 30B 模型的 71.80%，MMAR 为 69.58%，距回声 69.99% 约 0.4 个点，较基座 57.33% 提升 12.3 个点。环境保持竞争，但生态声学知识略降，短片段默认取全长则无定位红利。

### 消融与机制：延迟、重构与真实声学缺一不可

#### 跨基准的细粒度增益

重听增益是否落在感知层面，可用两套未参与训练与模型选择的基准对照。语音、声音与音乐之外的开放式问答与多维口语理解更考验细节，相同推理设置下的比较能分离声学证据与世界知识的作用。下表列出基础模型与完整模型在语音、声音、音乐、开放式问答与感知推理多列的准确率，可直接读出细粒度维度的分化，其中感知列关注语义、音系与副语言，推理列对应相同划分。完整模型在需要时生成时间区间标记，经语义与声学双轨分别编码，声学记忆只在压缩区之后经门控交叉注意注入，这种分工使感知列最可能受益。

|  | Spe. | Snd. | MMAU-Pro (%) Mus. | Open | Avg | Sem. Per. | Pho. Per. | Par. Per. | MMSU (%) Sem. Rea. | Pho. Rea. | Par. Rea. | Ovr. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni | 58.1 | 47.8 | 62.7 | 56.3 | 54.6 | 55.4 | 37.6 | 39.5 | 88.0 | 81.8 | 52.2 | 61.0 |
| Overtone | 75.6 | 51.7 | 69.5 | 63.8 | 62.2 | 61.3 | 68.0 | 66.4 | 87.6 | 89.0 | 69.6 | 75.4 |
| ∆ | +17.5 | +3.9 | +6.8 | +7.5 | +7.6 | +5.9 | +30.4 | +26.9 | −0.4 | +7.2 | +17.4 | +14.4 |

完整模型在语音 75.6% 与开放式问答 63.8% 等列全面高于基础模型的 58.1% 与 56.3%，差值分别达到 17.5 个百分点与 7.5 个百分点。最突出的两格是音系感知从 37.6% 升至 68.0%，副语言感知从 39.5% 升至 66.4%，分别提升 30.4 个百分点与 26.9 个百分点，而语义推理保持在 88.0% 与 87.6% 基本持平。声音列仅从 47.8% 升至 51.7%，说明粗事件结构原本已可由微调捕获，旁路的增量集中在需要音色与音高的感知维度，知识型任务则无额外红利。

#### 粒度对照与压缩区定位

压缩是否只针对细粒度信息，需要用不同粒度的探测对照。音高方向判断属于细粒度，交叠检测属于粗粒度，更难的强交叠居中。下表给出编码器与 L0 至 L27 代表层的准确率，可直接看出分化趋势与稳定区间的差别，探测器均为在冻结表征上训练的单层线性分类器，层间采样在 L6 至 L12 加密，以便定位核心压缩区。

| Layer | Pitch Dir. | Overlap | Hard Overlap |
| --- | --- | --- | --- |
| ENC | 65.0 | 95.5 | 97.0 |
| L0 | 65.2 | 94.8 | 97.0 |
| L4 | 64.3 | 95.5 | 96.6 |
| L8 | 55.0 | 95.5 | 94.3 |
| L12 | 49.2 | 95.5 | 93.0 |
| L16 | 49.9 | 96.1 | 92.0 |
| L20 | 51.1 | 94.2 | 90.7 |
| L24 | 47.3 | 97.9 | 87.4 |
| L27 | 47.0 | 93.9 | 86.1 |

音高方向从编码器 65.0% 降至 L12 49.2% 再到 L27 47.0%，与绝对音高同步压缩。交叠检测始终在 93.9% 至 97.9% 之间波动，未见塌陷。强交叠从 97.0% 缓降至 86.1%，未崩溃。能帮助下一标识预测的粗结构被保留，音色与音高等细节在同一 L6 至 L12 区间被系统性覆盖，选择性非常清晰。延迟融合把声学记忆放在压缩区之后，重建约束又要求深层保留可预测冻结声学特征的信息，两者分工正好对应这一诊断，早融合则会把特征重新暴露于压缩动力学。

#### 训练后恢复与按需调用

训练后探测直接检验旁路是否恢复了声学结构。左图对比说话人身份，右图对比音高等级，曲线分别为基础模型、仅监督微调与完整模型随层变化，标注了 L12 附近的关键数值。建议先看 L6 至 L12 区间的开口大小，再看深层能否保持，以判断恢复是来自真实证据还是微调本身，门控在深层的开放程度可作为旁路被调用的旁证。

[![原论文 Figure 5：Post-training linear probe accuracy across layers.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8a356ebb0dab/figure-5.png)

*论文图 5：训练后探测对比，Overtone 在压缩区恢复声学可辨别性（原论文 Figure 5）。*

左图说话人在 L12 处基础模型约 45.1%，仅监督微调约 54.4%，完整模型约 69.8%，超出基础模型 24.7 个百分点。右图音高在 L12 处三者分别约 48.3%、52.9% 与 63.6%，提升约 15.3 个百分点，且完整模型全程高于监督微调。单遍对照中延迟加正则达 81.5%，早融合无正则为 75.0%，早融合加正则反而降至 72.4%。原始重听经标准编码器仅 74.4%，打乱声学降至 71.1%，去掉声学降至 68.9%，两者差距 9.8 个百分点。起点消融以 L12 最优，向前仍受重组影响，向后失去中层作用。

学到的区间触发与参考区间平均交并比达 0.93，超过 96% 的片段高于 0.5，无效回退率低于 7%，学到触发达 81.5%，与参考分割的 82.3% 接近。语音触发率最高达 73.4%，音乐为 56.7%，声音为 51.9%，顺序与增益大小一致。完整模型平均推理时延增加 0.36 秒，约 18%，未触发时跳过声学编码与第二遍恢复，不产生额外开销。门在更深层开放更强，连事件计数这类偏语义任务也打开，可能因需要精确定位。

### 边界、复现与选型：何时有效何时失效

#### 压缩区位置与注入点选择

方法假设压缩区可测且注入点可选。原文在 Qwen2.5-Omni 上定为第 12 层，但附录显示不同结构位置各异，有的在编码器交界骤降，有的在中深层缓慢下滑。换基座时需要重做探测并做轻量层消融，不能照搬第 12、16、20、24 层。门控虽能自适应取用，但并未形成干净的声学与语义分工，路由行为仍难解释，不宜当作属性探测器使用。跨模型探测显示深层说话人辨别均明显低于专用声学编码器，说明瓶颈具有一般性，但具体衰减形态随结构而异，因此同一模板需重新定位压缩轮廓后再部署。

#### 失效模式与适用边界

失效模式划定了适用边界。全局节奏类问题需要比较开头与结尾，集中重听开头 3 秒会把局部节奏起伏误读为全局加速，即使定位交并比为 1.00 也会出错。依赖世界知识的生态声学知识下降约 2.1 个百分点，声学旁路补不上事实缺口。短于 3 秒的片段触发默认取全长，相对朴素全片段做法没有定位红利。成功多集中在说话人比较、音高比较与环境安静间隙等局域证据任务，事件计数等看似语义的任务仍需精细时间定位，因而门控也会打开，说明取用规律超出二分法。

#### 开销信号规格与部署注意

训练使用约 75,851 道强样本加 20,207 道精炼样本，需 8 张 A100 显卡，推理平均增加 0.36 秒，未触发时可跳过声学编码与第二遍。论文未披露采样率、帧率与码率等信号规格，也未给出可直接下载的代码、权重与数据链接。选型上细粒度语音与音乐优先考虑延迟融合，全局整合与知识型任务应搭配其他手段。说话人辨别能力的提升可能涉及隐私与合规问题，部署时应遵守数据保护要求，仅在公开基准与合法场景下使用。

#### 训练后探测与门控深度趋势

训练后线性探测显示旁路带来超出微调的恢复。在第 12 层，说话人辨别比基座提升 24.7 个百分点，音高层级提升 15.3 个百分点，而仅微调只能部分回升，说明深层表征重新获得可预测冻结声学特征的信息。门控平均值随注入深度加大而增强，深层取用更积极，事件计数与共现等看似偏语义的任务仍保持较强打开，因为精细时间定位同样依赖声学证据。子任务层面，音位重音模式分析提升 28.3 个百分点，节奏与速度理解提升 23.9 个百分点，而语义推理为 87.6% 对 88.0% 基本持平，语音与音乐获益大于环境，符合压缩区优先损伤细粒度线索的诊断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长与码率，前瞻与延迟仅报告平均增加 0.36 秒，未给出分帧细节。
- **训练与评测数据**：训练用约 75,851 道强样本，语音约 31k 条，环境约 18.8k 条，音乐约 15k 条，混合约 11k 条，另有精炼池 20,207 道，评测用 MMAU 与 MMAR 与 MMAU-Pro 与 MMSU。
- **算力与训练耗时**：全部实验在 8 卡 A100 80 GB 上完成，第一阶段训练 5 轮，第二阶段每提示采样 8 条轨迹，未披露总耗时。
- **核心超参数与配置**：主干用秩 16 缩放 32 的低秩适配，第一阶段学习率 5×10 负 6 次方，批量 64，重构权重 0.1，第二阶段散度系数 0.04，温度 1.0。
- **推理速度与部署开销**：相对仅监督微调平均延迟增加 0.36 秒约 18.0%，未触发时跳过声学编码与第二遍，未披露显存与吞吐。
- **开源产物与协议状态**：原文未给出可验证的代码与权重与数据下载链接，本次未发现已确认的作者资源，尚不能按可直接运行计。
- **附录与补充材料要点**：附录给出线性探测配置与样本量，补充音高方向与交叠探测，跨模型探测，重启控制器与门控细节，重构损失安排，数据漏斗与奖励权重，分任务明细与四个案例。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 8.1/10 | 技术严谨 7.6/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.573`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.573/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.573.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.573`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Overtone以MMAU平均77.66%居同规模开源最高并超越30B模型，语音域80.97%领先且有延迟与重构直接消融支撑。

- 核心优势：14层密集线性探针揭示L6-L12压缩区并经多款8B至33B模型跨架构复现，为延迟注入位置提供直接诊断依据。

- 主要短板：MMAU-Pro开放问答由大模型打分未说明人工一致性，控制器阈值同源调优跨域未验，训练筛选引入偏移未量化。

- 主要短板：全文未提及代码权重数据集与演示链接且无可验证官方URL，开源产物完全缺失仅能判闭源。

- 主要短板：重构预测头维度与复合奖励权重等关键配置未披露，训练时长与解码策略缺失影响完整复现。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
