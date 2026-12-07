---
title: "CARPO: Calibrated Affective Reasoning Policy Optimization for Multimodal Emotion Recognition"
date: 2026-12-07
draft: false
tags: [多模态情感极性分析, 可验证奖励强化学习, 音视频, 语音]
categories: [论文速递]
description: "针对离散硬标签不管中间证据与加性过程奖励加固错误连贯的两处断裂， CARPO 以分层蒸馏压缩证据并在效价唤醒流形上度量一致性，再以正确性锚二次门控只在正确处放行连贯，在 MER2023 以双模态 83.79% 命中居首并零样本迁移至 MER2025 ，代价是结构化采样开销与单基准消融及未验证部署条件。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.06841"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "正确性锚定如何让情感推理既连贯又正确"
paper_digest_original_title: "CARPO: Calibrated Affective Reasoning Policy Optimization for Multimodal Emotion Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.06841v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.06841v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.06841v1.pdf"
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对离散硬标签不管中间证据与加性过程奖励加固错误连贯的两处断裂， CARPO 以分层蒸馏压缩证据并在效价唤醒流形上度量一致性，再以正确性锚二次门控只在正确处放行连贯，在 MER2023 以双模态 83.79% 命中居首并零样本迁移至 MER2025 ，代价是结构化采样开销与单基准消融及未验证部署条件。"
paper_digest_reader_sections: [{"heading":"离散硬标签与自由文本推理为何留下两处断裂","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CARPO 把一致性回报系在正确性证据上的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"最小充分瓶颈与效价唤醒流形上的三项一致性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"二次门控重塑奖励地形并驱动分组优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"MER 系列上双模态超越三模态基线的识别结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"噪声环境鲁棒性与解释忠实度的泛化表现","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"门控峰值惩罚与瓶颈宽度的因果证据","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证部署条件与复现核查","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Information Science and Engineering, Lanzhou University, Lanzhou, China"],"name":"Haobo Liang"},{"affiliations":["School of Information Science and Engineering, Lanzhou University, Lanzhou, China"],"name":"Changsheng Ma"},{"affiliations":["Xi’an University of Electronic Science and Technology, China"],"name":"Jiajie Jing"},{"affiliations":["School of Information Science and Engineering, Lanzhou University, Lanzhou, China"],"name":"Baozhen An"},{"affiliations":["School of Information Science and Engineering, Lanzhou University, Lanzhou, China"],"name":"Kai Li"},{"affiliations":["School of Information Science and Engineering, Lanzhou University, Lanzhou, China","Beijing Institute of Technology, China"],"name":"Bin Hu"},{"affiliations":["School of Information Science and Engineering, Lanzhou University, Lanzhou, China"],"name":"Minqiang Yang"}]
paper_digest_abstract_sha256: "300d43dc7f53a624c07c5cc1d72e3b44b244895e1b3c5e4b03f0ef4b5dda0557"
paper_digest_sidecars: {"citation.bib":{"sha256":"678595e4a300e7b83d0713d69611d318783c331283871567ac4eb3372dc4d286","url":"/audio-research-portal/client/papers/2026-12-07/2612-06841/citation.bib"},"citation.json":{"sha256":"9d8bd8d19a828c19df8df333aa8a3626aa3e2210503ec4bfda3b02121251df10","url":"/audio-research-portal/client/papers/2026-12-07/2612-06841/citation.json"},"citation.ris":{"sha256":"eef8560f0a2f247006b9912605a4969663d0f7d7cd76259739ffa726118b93ea","url":"/audio-research-portal/client/papers/2026-12-07/2612-06841/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"38ddb86c8dd22007049b2db2c8d31a7ca9a752895f644255dc03521ca1427ed6","url":"/audio-research-portal/client/papers/2026-12-07/2612-06841/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ebfa11d2046a6bbca1464b75354b253062859b4ed049fc14462d2f17ebde013b"
paper_digest_api_reader_plan_sha256: "3989bfa3edb53dadc2e76b24228d35c18bb086cac40edf8782872e5d8c529a6b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d5952549fa9ba0044ee82a21309be708e3c316cead2233922bb8a56c46ff4baf"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "bcb4d53d158cef745df58fe0059bcb62c8052b7027b6af900f03a128578e502e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d5f83a1d3d2114877af314052d9a8d4400dcda67e15821a428dd7f4d766cbd84"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7fa60e3c42f95a95cde96f281476bb11ce0e8ee2bb34631318a2b39a5361b8b2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 正确性锚定如何让情感推理既连贯又正确

> 英文题目：*[CARPO: Calibrated Affective Reasoning Policy Optimization for Multimodal Emotion Recognition](https://arxiv.org/abs/2612.06841v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 8.1/10 | 技术严谨 7.7/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Haobo Liang：School of Information Science and Engineering, Lanzhou University, Lanzhou, China
- Changsheng Ma：School of Information Science and Engineering, Lanzhou University, Lanzhou, China
- Jiajie Jing：Xi’an University of Electronic Science and Technology, China
- Baozhen An：School of Information Science and Engineering, Lanzhou University, Lanzhou, China
- Kai Li：School of Information Science and Engineering, Lanzhou University, Lanzhou, China
- Bin Hu：School of Information Science and Engineering, Lanzhou University, Lanzhou, China；Beijing Institute of Technology, China
- Minqiang Yang：School of Information Science and Engineering, Lanzhou University, Lanzhou, China

## 📌 核心摘要

**问题与瓶颈：** 该工作处理以视频帧与音频轨为输入、以六类情绪标签与结构化解释轨迹为输出的多模态情绪识别。现有基于组相对策略优化（Group Relative Policy Optimization，GRPO）的情绪推理依赖离散硬标签结果奖励，无法刻画效价-唤醒（valence-arousal，VA）连续流形上的渐变主观情感，也不对中间证据施加约束，导致线索指向与最终答案脱节的推理-答案不一致。若直接叠加独立的过程一致性奖励，则在主观任务中形成连贯幻觉：多个逻辑自洽但情感指向分歧的解释路径都能获得更高奖励，错误轨迹越连贯得分越高，正确与错误轨迹的奖励带相互交叠。

**核心思路与方法架构：** 与在结果奖励上直接相加外部一致性分数的做法不同，CARPO 保留 GRPO 更新而重构奖励合成，使连贯性回报以分类证据为条件生效。对一条音视频样本，策略先采样结构化轨迹并解析为线索集、每条线索的 VA 坐标与两候选情绪分布、聚合后整体状态与末端预测，其中效价范围为 -5 到 5，唤醒范围为 0 到 5，策略从有监督检查点经低秩更新适配而参考策略冻结用于 KL 正则。正确性锚将硬标签示性与对真值平均软支持加权为 \(A\)，二次门控以 \(\phi(A)=\min(1,A)^2\) 缩放三项自洽奖励 \(S\)，峰值惩罚抑制单峰坍缩，总奖励为 \(R=A+\phi(A)S-P_{\text{peak}}\) 后用于组内归一化优势与裁剪代理更新。该门控在错误区将过程权重上限压至 \(\lambda\) 的平方而在正确区恒为 1，从而在奖励面上拉开错误峰与正确下界之间的间隔，迫使错误轨迹靠证据而非靠连贯提升得分。压缩后的数值中间状态构成信息瓶颈，使一致性在线索-状态-决策节点间可计算，无需学习型奖励模型或外部验证器。

**关键实验与核心代价：** 在 MER2023 官方 MER-MULTI 测试集上，CARPO 以 83.79% 的 Hit 率高于最强开源基线 Nano-EmoX 的 79.09%，并在 MELD 上以 58.17% 的 Hit 率高于同表所有可比行，且仅用音视频输入超过全部音视频文本基线。在仅用 MER2023 训练并零样本迁移的 MER2025 Track 1 MER-SEMI 测试集上，其准确率 82.72% 与加权平均 F1 值 82.59% 均高于官方三模态系统的 78.77% 与 78.63%。在 MME-Emotion 噪声情绪推理子任务上，其识别分 78.00%、推理分 86.85% 与综合分 82.42% 均居所列系统第一；在 EMER/ERI 解释质量上标签一致性 7.840 分与平均分 7.875 分居第一、线索分 7.910 分居第二，其中 EMER/ERI 为 GPT-3.5-Turbo 法官打分而非人工评分，论文未提供人工核验。消融显示去掉二次门控造成最大 Hit 下降 4.95 个百分点至 78.84%，并出现同表唯一 Hit 低于准确率 79.08% 的倒挂；去掉峰值惩罚后准确率与加权平均 F1 各下降 1.46 个百分点，而非均衡敏感的 UAR 下降 2.49 个百分点、Hit 下降 3.32 个百分点，证实门控与校准各有分工。代价方面，错误轨迹的过程奖励权重上限为正确轨迹的 0.16 倍，论文未披露训练硬件型号与时长及推理时延与吞吐实测，计算方式为标准 GRPO 更新而无额外大模型验证开销。

**适用边界与深读导览：** 结论成立依赖 MER2023 六类标签体系与效价 -5 到 5、唤醒 0 到 5 流形及每线索两候选的瓶颈宽度，跨数据集机制消融尚未复现，多于两标签共现片段与相邻情绪排序仍是残差集中处。未覆盖无音视频输入、非六类开放词表情绪及强噪声下文本缺失之外的部署失效分析，推理时仍要求结构化标签解析，非法或截断轨迹以固定负奖励 -1 处理。所有对比数值取自公开论文或官方排行榜而非统一复跑。需深究二次门控间隔证明与奖励面形态可查阅正文第 2.4 节与附录 B，需复现采样与奖励系数可查阅附录 E.3 与算法 1，需核对全量 21 系统 12 指标可查阅附表 S1。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离散硬标签与自由文本推理为何留下两处断裂

多模态情感理解需要从视觉表情动作与语音语调等细微短暂且强依赖上下文的线索中推断潜在情感状态。近年多模态大语言模型把范式从分类预测推向可解释情感推理，生成流畅说明的能力显著增强。然而，说明合理并不等于推理忠实于证据且与最终决策内部一致，强化学习尤其是分组相对策略优化因此被引入，以期超越监督微调的模仿上限。

第一处断裂是推理与答案不一致。结果奖励只看最终标签是否命中离散硬标签，既无法刻画情感连续主观与重叠的本质，也不约束中间证据的组织方式。自由文本推理因此处于无约束状态，组装的线索可能指向一种情感而答案却命名另一种。教学例子：设想同一欢快场景的描述后接高兴与兴奋两个不同答案，奖励无法判断哪段推理真正支撑结论。

为把两类失效的对照一次看清，下方官方动机图用同一视频输入组织上下两条路径，上半展示仅结果奖励下的自由文本与答案脱节，下半展示独立过程奖励下连贯但错误的强化。请先沿左侧胶片与真实标签惊讶向右观察中间文本框的指向，再对比右侧机器人图标旁对两种奖励的文字判语，最后落到下方青色横条提出的两步对策。

[![原论文 Figure 1：Motivation. Outcome-only rewards leave reasoning unconstrained (reasoning–answer inconsistency);…](https://arxiv.org/html/2612.06841v1/Motivation.png)](https://arxiv.org/html/2612.06841v1/Motivation.png)

*论文图 1：动机对照：仅结果奖励致推理答案脱节，独立过程奖励加固连贯错误，下方给出蒸馏对齐对策（原论文 Figure 1）。*

像素顶部红色横条点明视频情感推理的局限，左侧胶片帧与真实标签惊讶并置，中间虚线文本框描述节日场景与高唤醒积极情感，红色叉号对应答案高兴，绿色对号对应答案兴奋，黑色虚线标注不连贯。右侧两个机器人图标分别判言仅结果奖励无法判断推理是否支撑结论，以及独立过程奖励会加固连贯但错误的推理。底部青色横条给出分层证据蒸馏与一致性对齐的总体方向。

第二处断裂是连贯幻觉。情感允许多条各自连贯却情感分歧的解释路径，当过程一致性独立于结果正确性以加性方式优化，错误轨迹越连贯得分越高，形成幻觉吸引子。形式上记错误区与正确区的奖励带交错为吸引子判据，本文核心问题是如何让一致性的回报以可靠正确性证据为条件发放，而非独立授予，从而在奖励地形上分离两类轨迹的层级。

### CARPO 把一致性回报系在正确性证据上的总体设计

与最近情感推理强化学习基线相比， CARPO 保留分组采样与相对优势更新加散度约束的优化骨架，替换加性过程奖励为乘性正确性门控，新增分层最小充分证据蒸馏与效价唤醒流形一致性。信号规格上只用音频与视频双路输入，从不读取转录文本，主干为 Qwen2.5-Omni-7B ，标签为 6 类 MER2023 情感，效价域为负 5 至 5 ，唤醒域为 0 至 5 ，每条线索保留 2 个候选。

为建立从输入到更新的完整印象，下方官方总览图分上下两栏组织数据流，上栏从多模态输入经策略模型到分组采样与结构化输出再到要素提炼，下栏并列 4 个奖励面板并汇入组内相对奖励与策略更新。请先沿上栏箭头追踪采样解析路径，再看下栏正确性锚自洽性门控与峰值惩罚如何共同决定优势方向。

![原论文 Figure 2：Overview of CARPO. (1) The policy samples structured reasoning trajectories, which the…](/audio-research-portal/images/papers/2612.06841/figure-2-95de35eb085ee768.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 2：总览流程：双路输入经策略采样解析为效价状态与答案，四项奖励汇入组内相对优势更新（原论文 Figure 2）。*

像素上栏左侧显示视频胶片与音频波形双路输入，中部策略模型 Qwen 采样得到一组轨迹，示例文本含悲伤线索与效价唤醒标签，右侧提炼为线索级状态总体状态与最终答案。下栏 4 个面板分别展示硬软证据柱状三项一致性散点门控曲线与峰值惩罚示意，右侧组内相对奖励公式与更新箭头闭合回路，体现过程项只在锚支撑处生效的设计意图。

正确性锚的计算目标是融合硬对错与软证据，得到随真值支持连续变化的正确性度量。记硬项为示性函数，预测等于真值取 1 否则取 0 ，软项为各线索候选分布赋予真值的均值，取值在 0 至 1 之间，系数 \(λ\) 在 0 至 1 之间平衡两者，总锚取值在 0 至 1 加 \(λ\) 之间，错误时不超过 \(λ\) ，正确时不低于 1 。

\[A(r)=R_{\mathrm{hard}}+\lambda\,R_{\mathrm{soft}},\]

直觉上硬项搭骨架软项填血肉，错误轨迹只能靠分布中残留的真值质量得分，正确轨迹至少得 1 分再加软加成。极值上全错且候选不支持真值时锚趋 0 ，全对且集中支持真值时趋 1 加 \(λ\) 。下游锚既作为总奖励的相加基线，也决定门控开合，经组内均值方差归一化形成优势，引导策略向高锚方向移动而非仅向高连贯方向移动。

### 最小充分瓶颈与效价唤醒流形上的三项一致性

分层蒸馏把自由文本压缩为可计算的因果链，分为线索抽取情感映射与决策聚合 3 个阶段。每段视频与音频输入经策略采样为结构化块，每条线索输出一条可观察描述，一个效价唤醒坐标与一个两元候选分布，总体块再综合为全局状态与最终答案。原文未披露采样率帧率与张量形状，瓶颈宽度固定为 2 ，只保留因果充分证据以抑制冗余修饰。

自洽奖励的计算目标是度量线索状态候选分布与最终答案在连续流形上的拓扑对齐。记总体状态为聚合向量，线索均值为各坐标平均，原型为预测情感的流形代表点， \(Dmax\) 为域直径，候选支持度为各分布赋予预测的均值，三项均为标量在 0 至 1 之间，平均后 \(S\) 亦在 0 至 1 之间。

\[\begin{split}S(r)=\frac{1}{3}\Bigg[&\left(1-\frac{d\!\left(z_{\mathrm{overall}},\,z_{\mathrm{proto}}(\hat{y})\right)}{D_{\max}}\right)\\ &+p(y=\hat{y}\mid\mathcal{C})\\ &+\left(1-\frac{d\!\left(z_{\mathrm{overall}},\,\bar{z}_{\mathrm{cue}}\right)}{D_{\max}}\right)\Bigg],\end{split}\]

直觉上三项分别要求总体靠近预测原型，答案得候选支持，聚合不偏离证据均值，任一背离都会拉低均值。极值上三者完全对齐时 \(S\) 趋 1 ，总体远离原型且候选不支持答案时趋 0 。下游 \(S\) 不直接相加，而是经正确性门控加权后进入总奖励，只在锚已提供支撑处提供有效学习信号，避免为空转连贯付费。

峰值惩罚的计算目标是校准不确定性而非引入随机，保留情感边界上合理的模糊。记每条线索分布的最大概率为标量，阈值为 0.90 ，斜坡为 0.10 ，超出阈值部分线性增长并截断至 0 至 1 之间，再对各线索平均得到总体惩罚，分布平坦时为 0 ，坍缩时为 1 。

\[P_{\mathrm{peak}}(r)=\frac{1}{K}\sum_{k=1}^{K}\mathrm{clip}\!\left(\frac{\max_{y}p_{k}(y)-\tau_{\mathrm{peak}}}{w_{\mathrm{peak}}},\,0,\,1\right),\]

直觉上该项只在某线索坍缩为单峰时激活，对语义相近情感间的分散不予惩罚。极值上所有峰值不超阈时惩罚为 0 ，全部坍缩为确定分布时为 1 。下游惩罚在门控之外直接从总奖励扣除，即使被门控压制的错误轨迹也不允许过度自信，与窄瓶颈共同形成有界模糊，上防坍缩下防弥散。

### 二次门控重塑奖励地形并驱动分组优化

训练过程每步取 4 段视频，每段采样 4 条轨迹共 16 条回复，解析为线索集效价状态候选分布总体状态与预测后计算三项奖励，经组内均值方差归一化得优势，再以裁剪范围 0.2 与散度系数 0.04 更新低秩适配参数，无效截断给固定负奖励。推理执行沿用核采样温度 1.0 生成结构化块，无需学习奖励模型或外部验证器。

#### 加性与乘性组合的地形对照

为理解加性与乘性组合的本质差异，下方三维地形对比传统与本文在正确性锚与一致性平面上的奖励曲面与底面等高线，横轴为正确性锚纵轴为自洽性竖轴为总奖励。请对比左侧高原在错误高一致角的隆起与右侧曲面在同角的低谷，观察白色与红色箭头的走向及色标从深蓝到深红的映射。

[![原论文 Figure 3：Reward landscapes over the anchor A and consistency S.](https://arxiv.org/html/2612.06841v1/CAPS.png)](https://arxiv.org/html/2612.06841v1/CAPS.png)

*论文图 3：奖励地形对照：传统加性组合两区交错形成幻觉盆地，门控组合压低错误峰形成间隔（原论文 Figure 3）。*

像素左图传统组合在锚趋 0 且一致性趋 1 处形成红色连贯幻觉盆地，虚线箭头指向该角，底面等高线横跨两区。右图本文组合在同角梯度归零呈深色低谷，白色箭头转向正确高一致角的星标全局最优，色标显示奖励从 0.0 至 2.0 ，等高线在两区间分离出无等值线跨越的间隔，直观呈现门控把错误峰压到正确地板之下的效果。

#### 二次门控与总奖励的执行路径

二次门控的计算目标是按正确性证据二次调节一致性权重。记门控为锚截断至 1 后平方，错误区锚不超过 \(λ\) 时门控为锚平方，正确区锚不低于 1 时门控恒为 1 。过程奖励为门控乘自洽性，错误区上限为 \(λ\) 平方，正确区全额保留，均为标量在 0 至 1 之间。

\[R_{\mathrm{process}}(r)=\varphi(A)\,S(r)=\min(1,A)^{2}\,S(r).\]

直觉上连贯的回报率取决于正确性，锚越小权重二次衰减，锚趋 0 时权重趋 0 ，正确时不打折。极值上错误且完全连贯时过程奖励至多 0.16 ，正确且完全连贯时为 1 。下游该项使组内优势排序中错误轨迹无法仅靠连贯超越正确轨迹，上升方向被约束在锚轴附近的窄楔内，修错轨迹靠证据而非靠连贯。

总奖励的计算目标是合并相加基线乘性一致性与相减惩罚。记总奖励为锚加门控自洽性减峰值惩罚，无效截断固定为负 1 。分组相对目标对优势做裁剪与散度约束，优势为组内奖励减均值除标准差，在组内非全等时保序，峰值惩罚相等时错误轨迹恒低于正确轨迹至少 1 减 \(λ\) 减 \(λ\) 平方。

\[R(r)=A(r)+\varphi(A)\,S(r)-P_{\mathrm{peak}}(r).\]

直觉上三项分工不对等，正确性相加，一致性相乘，过度自信相减。极值上错误连贯轨迹被压至 \(λ\) 加 \(λ\) 平方以下，正确连贯轨迹达 1 加 \(λ\) 以上。下游总奖励经归一化为优势驱动策略更新，推理时仍生成 2 至 3 条线索的结构化块并解析计分，前瞻窗口缓存与延迟等原文未披露，部署时需实测吞吐与显存。

### MER 系列上双模态超越三模态基线的识别结果

本节聚焦 MER2023 官方 MER-MULTI 测试与 MER2025 第一赛道 MER-SEMI 测试，报告命中率准确率与加权平均 F1 ，方向均为越高越好。命中为分级部分计分较准确率更宽松，加权平均 F1 与非均衡召回更敏感于长尾。 CARPO 主干为 7B 量级，仅用音频与视频双模态且只在 MER2023 训练， MER2025 为零样本跨数据集与新标签体系，对比数取自公开论文与官方榜单。

为检验增益来自优化目标而非表征容量，下表集中对比 10 条基线的主干规模模态与两处命中率，模态栏区分音频视频与转录文本。请重点观察双模态与 3 模态列的差异，以及命中率排序是否随主干增大而单调改善，并注意唯一音频视频强化学习基线的位置。

| Method | Backbone | Modality | MER2023 Hit ↑ | MELD Hit ↑ |
| --- | --- | --- | --- | --- |
| SALMONN | 13 | AT | 51.41 | 46.74 |
| MobileVLM V2-1.7B | 1.4 | VT | 36.65 | 33.37 |
| Emotion-LLaMA | 7 | AVT | 59.38 | 46.76 |
| MiniCPM-V-2.6-8B | 7 | VT | 46.67 | 40.27 |
| Qwen2-VL-7B | 7 | VT | 59.81 | 48.05 |
| Qwen2.5-VL-7B | 7 | VT | 62.94 | 54.65 |
| R1-Omni | 0.5 | AV | 58.30 | 40.87 |
| Qwen2.5-Omni-7B | 7 | AVT | 70.84 | 55.85 |
| AffectGPT | 7 | AVT | 77.85 | 56.87 |
| Nano-EmoX | 1.5 | AVT | 79.09 | 56.55 |
| CARPO (Ours) | 7 | AV | 83.79 | 58.17 |

表中 CARPO 在 MER2023 命中达 83.79% ，次优为 Nano-EmoX 79.09% ， AffectGPT 77.85% 紧随， MELD 交叉检验 CARPO 58.17% 亦为最高。从 MiniCPM 到 Qwen2.5-VL 的主干增强未弥合差距，且 CARPO 从不读取转录文本却超越全部 3 模态基线与另一音频视频强化学习基线 R1-Omni 58.30% ，支持视听信号已含充分证据的判断，代价是结构化推理的采样与解析开销。

为考查新数据集与新标签体系下的迁移，下表列出单模态声学视觉文本与 3 模态官方系统的准确率与加权平均 F1 。请关注零样本条件下双模态能否超越 3 模态官方系统，以及单模态声学基线与多模态大模型之间的排序反转。

| Method | Mod. | ACC ↑ | WAF ↑ |
| --- | --- | --- | --- |
| CLIP-large | V | 61.08 | 60.50 |
| Whisper-large | A | 67.05 | 66.52 |
| HuBERT-large | A | 72.90 | 72.27 |
| BLOOM-7B | T | 53.08 | 53.32 |
| Qwen2.5-Omni-3B | AV | 54.24 | 51.63 |
| MER2025 | AVT | 78.77 | 78.63 |
| CARPO (Ours) | AV | 82.72 | 82.59 |

表中 CARPO 以 82.72% 准确率与 82.59% 加权平均 F1 居首，超越 3 模态官方系统 78.77% 与 78.63% 。单模态最强声学 HuBERT-large 72.90% 远高于文本 BLOOM-7B 53.08% ，而多模态 Qwen2.5-Omni-3B 仅 54.24% ，说明简单更换大多模态主干不能解决问题，奖励组合的迁移性成立，代价仍是依赖 MER2023 监督起点与低秩适配。

### 噪声环境鲁棒性与解释忠实度的泛化表现

本节转向推理泛化与解释质量， MME-Emotion 覆盖噪声语义多标签与细粒度 4 组任务，报告识别推理与思维链综合分， EMER 与 ERI 采用大语言模型法官的线索与标签重叠。两者均为越高越好，但法官分数为神经代理而非人工听测，不能等同平均意见分，闭源系统仅作参照，方差与置信区间原文未报告。

为聚焦非标准条件下的退化模式，下表给出噪声情感推理的识别推理综合分及另 3 组综合分，含开源与闭源共 21 个系统的精简视图。请对比情感专用模型在识别与推理两列相反方向的解耦，观察唯一双第一的归属。

| Model | Noise-ER Rec | Noise-ER Rea | Noise-ER CoT | SA CoT | ML-ER CoT | FG-SA CoT |
| --- | --- | --- | --- | --- | --- | --- |
| Open-source models |  |  |  |  |  |  |
| Emotion-LLaMA | 58.40 | 0.00 | 29.20 | 13.10 | 3.10 | 2.90 |
| HumanOmni | 68.40 | 0.00 | 34.20 | 16.00 | 18.50 | 3.90 |
| AffectGPT | 16.80 | 59.50 | 38.10 | 35.00 | 38.30 | 32.10 |
| Qwen2.5-Omni | 24.20 | 60.10 | 42.10 | 46.30 | 38.00 | 25.70 |
| R1-Omni | 52.00 | 67.40 | 59.70 | 44.20 | 49.60 | 29.80 |
| Audio-Reasoner | 47.60 | 80.40 | 64.00 | 72.00 | 59.30 | 56.60 |
| Closed-source models |  |  |  |  |  |  |
| GPT-4o | 27.80 | 78.20 | 53.00 | 60.20 | 56.20 | 43.60 |
| Gemini-2.5-Pro | 57.60 | 81.20 | 69.40 | 63.40 | 65.50 | 40.50 |
| Ours |  |  |  |  |  |  |
| CARPO (Ours) | 78.00 | 86.85 | 82.42 | 63.83 | 63.21 | 42.28 |

表中 CARPO 噪声三列为 78.00% ， 86.85% ， 82.42% 均为第一，语义综合 63.83% 居第二，多标签 63.21% 居第二，细粒度 42.28% 居第三。基线呈现两极解耦， Emotion-LLaMA 与 HumanOmni 识别中等但推理为 0.00% ， AffectGPT 推理 59.50% 但识别坍缩至 16.80% ，说明正确性锚定抑制证据退化后仍连贯的空转，未胜出项集中于语义与细粒度，次于专注多步推理的 Audio-Reasoner 。

为检验解释是否忠实绑定预测，下表报告 12 个开放系统的线索与标签重叠及均值与括号内名次。请注意描述丰富不等于标签一致，重点看双轴前二的唯一性与最优均值前五中标签最低者的位置。

| Method | Backbone | Clue ↑ | Label ↑ | Avg. ↑ |
| --- | --- | --- | --- | --- |
| MiniCPM-V-2.6-8B | 7B | 5.130 (13) | 4.740 (12) | 4.935 (13) |
| Qwen2-VL-7B | 7B | 6.320 (11) | 5.650 (8) | 5.985 (9) |
| Emotion-LLaMA | 7B | 7.830 (3) | 6.250 (5) | 7.040 (4) |
| AffectGPT | 7B | 5.700 (12) | 5.490 (10) | 5.595 (12) |
| Omni-Emotion | 7B | 8.220 (1) | 6.780 (4) | 7.500 (2) |
| MobileVLM V2-1.7B | 1.4B | 6.590 (8) | 4.660 (13) | 5.625 (11) |
| MobileVLM V2-3B | 2.7B | 6.490 (9) | 4.820 (11) | 5.655 (10) |
| R1-Omni | 0.5B | 7.110 (7) | 5.540 (9) | 6.325 (8) |
| AffectGPT (s) | 1.5B | 7.600 (5) | 5.700 (7) | 6.650 (7) |
| Nano-EmoX | 1.5B | 7.830 (3) | 5.780 (6) | 6.805 (5) |
| Emotion-LLaMAv2 | 7B | 7.300 (6) | 7.140 (2) | 7.220 (3) |
| AVERE | 7B | 6.370 (10) | 7.080 (3) | 6.725 (6) |
| CARPO (Ours) | 7B | 7.910 (2) | 7.840 (1) | 7.875 (1) |

表中 CARPO 线索 7.910 居第二，标签 7.840 居第一，均值 7.875 居第一，为唯一双轴前二系统。超越其线索的 Omni-Emotion 8.220 在标签落后 1.06 ，最优均值前五中 Nano-EmoX 与 Emotion-LLaMA 标签最低，呈现对线索而不对决策的模式。分层蒸馏因中间态须支撑决策而提升忠实度，前提是法官与协议对所有系统一致且无人工复核。

### 门控峰值惩罚与瓶颈宽度的因果证据

消融在 MER2023 MER-MULTI 同训练步数同超参下进行，每变体零无效截断，排除解码失败混杂。符号 A 为正确性锚， S 为自洽性， Sext 为外部法官一致性， φ 为二次门控， P 为峰值惩罚， VA 为效价步骤， ΔHit 为相对完整模型的命中变化，方向越高越好，非均衡指标更敏感。

为分离门控与信号质量各自的作用，下表对比完整模型硬标签基线外部独立一致性仅锚无门控无峰值无 VA 6 种变体。请先看无门控行的命中与准确率倒挂，再看外部法官行的部分恢复与仅锚行的位置，以判断门控是否为唯一关键。

| Variant | A | S | Sext | φ | P | VA | Acc ↑ | W-F1 ↑ | UAR ↑ | Hit ↑ | ΔHit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CARPO (Full) | ✓ | ✓ | × | ✓ | ✓ | ✓ | 81.51 | 81.46 | 78.76 | 83.79 | — |
| Hard-Label Reward | × | × | × | × | × | × | 77.84 | 77.91 | 74.29 | 80.16 | -3.63 |
| Hard-Label + Indep. Consistency | × | × | ✓ | × | × | × | 79.81 | 79.71 | 75.30 | 81.23 | -2.56 |
| Anchor-Only (A) | ✓ | × | × | × | × | × | 78.59 | 78.64 | 77.08 | 82.54 | -1.25 |
| w/o Gate (φ) | ✓ | ✓ | × | × | ✓ | ✓ | 79.08 | 79.33 | 76.69 | 78.84 | -4.95 |
| w/o Peak (P) | ✓ | ✓ | × | ✓ | × | ✓ | 80.05 | 80.00 | 76.27 | 80.47 | -3.32 |
| w/o VA | ✓ | ✓ | × | ✓ | ✓ | × | 78.35 | 78.50 | 75.42 | 80.79 | -3.00 |

表中完整模型准确率 81.51% 命中 83.79% ，无门控变体准确率 79.08% 命中 78.84% 为唯一倒挂且 ΔHit 为 -4.95 ，降幅最大。硬标签加独立一致性从 80.16% 提升至 81.23% 但仍低于仅锚 82.54% ，无峰值命中 80.47% 且非均衡损失更大，无 VA 命中 80.79% 且非均衡召回最低，共同支持门控必要性与连续流形排序作用，缺失跨数据集复制为局限。

为检验压缩程度是否为自由选择，下表将每线索候选数从默认 2 扩至 4 与 6 ，其中 6 为全标签无压缩。请关注命中与非均衡召回随宽度变化的方向，以及全宽是否回升命中但仍低迷于非均衡指标。

| Variant | Width | Acc ↑ | W-F1 ↑ | UAR ↑ | Hit ↑ |
| --- | --- | --- | --- | --- | --- |
| CARPO | 2 | 81.51 | 81.46 | 78.76 | 83.79 |
| 4-candidate | 4 | 79.08 | 79.09 | 73.91 | 79.73 |
| 6-candidate | 6 | 79.32 | 79.10 | 74.35 | 82.23 |

表中宽度 2 命中 83.79% 非均衡召回 78.76% ，宽度 4 命中 79.73% 非均衡召回 73.91% ，宽度 6 命中 82.23% 非均衡召回 74.35% 。放宽瓶颈各项均降且非均衡降幅大于准确率，说明过宽重引入冗余噪声并使候选答案项易满足，全宽部分回升命中但非均衡仍低，呈现峰值惩罚防坍缩与窄瓶颈防弥散的有界模糊窗口，残差集中于多标签超两标签片段。

### 假设边界未验证部署条件与复现核查

理论结论限定于锚一致平面而非参数空间，策略未必能独立调节两轴，组归一化裁剪与散度约束未建模，正确性主导保证仅在峰值惩罚相等时成立。瓶颈最小充分性为经验论证而非证明，消融仅单基准单配置，比较跨不同容量主干，边际混杂表征容量，连续流形与宽度分析未在多数据集复现，推广至价值对齐等主观任务仍待检验。

部署条件多项未验证，原文未披露采样率帧率码率延迟与吞吐显存，未测试流式分块前瞻缓存与采样步数。多标签超两标签片段欠表征，语义与细粒度综合仍次优，阈值斜坡与软证据权重固定，实际噪声分布变化时需重校准，过度放宽瓶颈或阈值可能重引入噪声或坍缩，选型时须以非均衡指标监控。

复现核对以原文附录为准，训练集为 MER2023 ，优化器为 AdamW ，学习率从 5×10-5 至 5×10-7 线性无预热，每步 4 段视频共 16 条回复，组大小为 4 ，散度系数为 0.04 ，裁剪范围为 0.2 ，温度为 1.0 ，软证据权重为 0.4 ，峰值阈值为 0.90 ，斜坡为 0.10 ，每线索 2 个候选，无效截断为负 1 ，适配为低秩 DoRA 。本次未收到可用资源绑定，不声称代码权重数据已公开。

工程选型上若任务需忠实解释且证据主存视听，可优先考虑正确性锚定门控与有界模糊设计，保持窄瓶颈与峰值惩罚协同，若追求细粒度描述可适度放宽但须监控非均衡召回。附示例轨迹展示微笑与轻快语调聚合为高兴的过程，试听或观片时可对照基线在噪声下空转推理与坍缩感知的差异，不虚构听感，具体现象以原文图表与榜单为准。

复现时应分别检查输出格式约束与峰值惩罚。效价与唤醒各有固定取值范围，因此情感空间中的距离有明确上界。对每条线索，模型必须列出 2 个不同的候选情绪，两项概率合计为 1，且每项概率均在 0.05 至 0.95 之间。格式约束先排除完全确定的分布，峰值惩罚再对合法范围内过于集中的分布施加更强的惩罚。原文另外为无效或截断的推理轨迹设置固定负回报。复现时可以把这类格式失败单列，再核对完整轨迹的正确性门控与过程一致性回报。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率步长码率前瞻延迟与 RTF ，输入为音频与视频双路，效价域为负 5 至 5 ，唤醒域为 0 至 5 ，每线索 2 个候选，推理以核采样生成结构化块
- **训练与评测数据**：训练集为 MER2023 ，评测为 MER2023 官方 MER-MULTI 测试 MER2025 第一赛道 MER-SEMI 测试 MME-Emotion 噪声语义多标签细粒度与 EMER 与 ERI 解释质量，另以 MELD 作跨数据集检验
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅披露每优化步 4 段视频共 16 条回复，组大小为 4 ，优化器为 AdamW ，其余硬件信息缺失
- **核心超参数与配置**：AdamW 参数为 0.9 与 0.999 ，权重衰减 0.01 梯度裁剪 1.0 ，学习率从 5×10-5 至 5×10-7 线性无预热，散度系数为 0.04 ，裁剪范围为 0.2 ，温度为 1.0 ，软证据权重为 0.4 ，峰值阈值为 0.90 斜坡为 0.10 ，每线索 2 个候选，无效截断为负 1
- **推理速度与部署开销**：原文未披露延迟吞吐显存与参数量之外的开销，推理为自回归结构化生成加解析计分，无需学习奖励模型或外部验证器，采样温度为 1.0 ，具体 RTF 缺失
- **开源产物与协议状态**：本次未收到来源绑定且完成校验的可用资源，不声称代码权重数据或演示已公开，复现须以原文附录超参与模板为准
- **附录与补充材料要点**：附录含情感识别推理与连续表征三线相关工作，正确性门控七项命题证明与奖励地形推论，训练算法流程与示例轨迹，分基准详析，数据集指标基线实现超参与提示模板，局限为单基准消融与跨容量比较混杂

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.06841v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MER2023官方MER-MULTI测试集Hit率83.79%超越最强开源基线Nano-EmoX的79.09%，且仅用音视频输入超越全部音视频文本基线。

- 核心优势：以二次门控φ(A)=min(1,A)^2将错误轨迹过程权重上限压至λ²即0.16，正确区恒为1，并附奖励面分离的形式化证明。

- 核心优势：去掉门控导致Hit下降4.95个百分点至78.84%为全表最大降幅，并出现唯一Hit低于准确率的倒挂，直接隔离验证门控因果贡献。

- 主要短板：EMER/ERI解释质量均为GPT-3.5-Turbo法官打分而非人工评分，且论文未提供人工核验与置信区间，主客观一致性无法判断。

- 主要短板：奖励模块与瓶颈宽度消融仅在MER2023单一基准单训练配置下完成，所有对比数值取自公开论文或官方排行榜而非统一复跑。

- 主要短板：未披露训练硬件型号与数量及训练时长与步数，训练数据规模划分与预处理细节亦未说明，复现所需硬件环境缺失。

---

[← 返回 2026-12-07 音频研究日报](/audio-research-portal/posts/2026-12-07/)
