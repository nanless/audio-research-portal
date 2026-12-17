---
title: "LISTEN: A General Listwise Speech Reward Model with Test-Time Position Debiasing"
date: 2026-12-16
draft: false
tags: [语音质量评估, 可验证奖励强化学习, 文本到语音, 测试时计算扩展]
categories: [论文速递]
description: "针对合成语音高阶表现力难评价与位置偏置问题，Listen 以可变基数列表判断与测试时排列平均实现更强更广更公平的奖励建模，在 800 个样本上接近人类上限并以检索与融合提升优选与对齐效果，代价随排列数线性增长且存在表现力与音色一致的权衡。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20609"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "列表式语音奖励模型如何实现更强更广更公平的评价"
paper_digest_original_title: "LISTEN: A General Listwise Speech Reward Model with Test-Time Position Debiasing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20609v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20609v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20609v1.pdf"
paper_digest_version_manifest_sha256: "776b9dc31c9b880f402bfd8c17a6ab23034fab151865db56eb81c74ca5210a3c"
paper_digest_primary_task: "语音质量评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.test-time-scaling","label":"测试时计算扩展"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对合成语音高阶表现力难评价与位置偏置问题，Listen 以可变基数列表判断与测试时排列平均实现更强更广更公平的奖励建模，在 800 个样本上接近人类上限并以检索与融合提升优选与对齐效果，代价随排列数线性增长且存在表现力与音色一致的权衡。"
paper_digest_reader_sections: [{"heading":"合成语音评价为何从可懂度转向表现力与排序一致性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同时聆听多路候选的统一奖励模型总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可变基数建模、异构监督与测试时位置去偏","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冷启动监督、策略优化与多码本语音生成的训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"与人类判断的一致性、样本优选与对齐增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练前清洗为何不及测试时平均","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science, Peking University, Beijing, China","Tencent, Beijing, China"],"name":"Songcheng Xu"},{"affiliations":["Tencent, Beijing, China"],"name":"Yunzhe Hao"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Hao Gu"},{"affiliations":["Tencent, Beijing, China"],"name":"Jun Yuan"},{"affiliations":["Tencent, Beijing, China"],"name":"Zhengkun Tian"},{"affiliations":["Tencent, Beijing, China"],"name":"Xiaocheng Yang"},{"affiliations":["Tencent, Beijing, China"],"name":"Jinkun Chen"},{"affiliations":["Tencent, Beijing, China"],"name":"Ye Bai"},{"affiliations":["Tencent, Beijing, China"],"name":"Zhao You"},{"affiliations":["Tencent, Beijing, China"],"name":"Shidong Shang"}]
paper_digest_abstract_sha256: "4c5e2e6e22faac0dcb00081e0209c05ba27352daaa60636538b261039e2d0296"
paper_digest_sidecars: {"citation.bib":{"sha256":"007c47443cd11c67491db3d5e4fda76c4ce5660b0e192edcc9222ea1d90329da","url":"/audio-research-portal/client/papers/2026-12-16/2612-20609/citation.bib"},"citation.json":{"sha256":"7501eac577bf5aeb15f0a317818867ce13713053f18bbe31d94aaf9054cbbc54","url":"/audio-research-portal/client/papers/2026-12-16/2612-20609/citation.json"},"citation.ris":{"sha256":"2badb67b83b712200d0c9f9fafdc23fb3e17142fd6c8abce204b1abf4f945e7e","url":"/audio-research-portal/client/papers/2026-12-16/2612-20609/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1a1cefe2aef92314925e35e42b0e42b1167902e233171b99cac2d0a17ae032c8","url":"/audio-research-portal/client/papers/2026-12-16/2612-20609/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "15a25fe7afc981210f8cb456e1951800ed5112631d33a3f7ac12fcab7af613e2"
paper_digest_api_reader_plan_sha256: "f1b0f9c467618a76223817e27a040732ab730e123703113988b3097b1090012a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d0a22f9cef056af7953d46d4b1b99080ef8e19d740c827b9861ccf13a4276746"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6e3bff3c90e7c044664f35860ff868427ac0b01906dad6876b1f6fbe1a9ce3ec"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "922770b8557bc2bf5178688c66de6472f9ced382a0aa85ad2b5b69e0736c72b8"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ab99a97d0c755e3a21b763da75da0fe4b7c56285a676a0212b8eba3bb4c57676"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 列表式语音奖励模型如何实现更强更广更公平的评价

> 英文题目：*[LISTEN: A General Listwise Speech Reward Model with Test-Time Position Debiasing](https://arxiv.org/abs/2612.20609v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[测试时计算扩展](/audio-research-portal/papers/?concept=method.test-time-scaling)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Songcheng Xu：School of Computer Science, Peking University, Beijing, China；Tencent, Beijing, China
- Yunzhe Hao：Tencent, Beijing, China
- Hao Gu：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Jun Yuan：Tencent, Beijing, China
- Zhengkun Tian：Tencent, Beijing, China
- Xiaocheng Yang：Tencent, Beijing, China
- Jinkun Chen：Tencent, Beijing, China
- Ye Bai：Tencent, Beijing, China
- Zhao You：Tencent, Beijing, China
- Shidong Shang：Tencent, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 合成语音评估的输入是文本提示 x 与 N 条候选语音，输出是对每条质量的打分与全局排序，现有词错率（WER，越低越好 ↓）与说话人相似度（SpkSim，越高越好 ↑）已趋饱和，无法刻画韵律、情感与自然度等高阶表现。人工听测准确但耗时昂贵，平均意见分（MOS，越高越好 ↑）预测器只对单条输出单个不可解释标量，专有音频大模型昂贵受限且不可训练，已有语音奖励模型多限于单条打分或两条二选一。单条与两两判断看不到全局，多候选需多次比较且易出现循环偏好，还会因候选顺序不同而改变偏好，排序监督又稀缺难得。

**核心思路与方法架构：** 与最接近的成对判断基线相比，Listen 保留自回归联合判断形式，把单次输入从 1 条或 2 条扩展为 1 条至 8 条可变，并在同一前向中联合生成分析、逐条分数与全局排序。模型把文本与打乱顺序的语音交错送入 Qwen2.5-Omni 主干，生成每条分析与分数并给出排序，测试时位置去偏（Test-time Position Debiasing，简称 TPD，免训练推理策略，用于消除顺序偏置）对 K 组均衡排列分别打分再按同一语音身份平均，例如候选 1 的 8.25 分是对 8.5 分、8.0 分、9.0 分与 7.5 分的平均，最终排序为 3 > 4 > 1 > 2。训练先用 Gemini-3-Pro 蒸馏做全参数监督微调冷启动，再用异构监督分组相对策略优化（GRPO）传播人工偏好，其中 N = 1 与 N = 2 用人工标签，其余基数用教师标签。对齐时把同一提示下采样的 8 条语音作为一组送入 Listen 联合打分并经 TPD 平均后转成组内相对优势更新策略，Qwen3-TTS 中仅码本 0 通道可训练而其余码本固定，判断为离线整组比较。

**关键实验与核心代价：** 在 800 组人工标注测试集上，排序 Spearman 相关（越高越好 ↑）方面，Listen（Listwise-General-SFT+GRPO）为 0.317，高于 Gemini-3-Pro（Listwise）的 0.217，论文称相对提升为 46%。在同一测试集上加 TPD 后，Listen w/TPD 的排序 Spearman 相关为 0.390，高于 Gemini-3-Pro w/TPD 的 0.327，其排序组内相关系数（ICC，越高越好 ↑）为 0.394，接近 Oracle 的 0.419，论文称差距为 0.025。在 Seed-TTS-Eval 的 Best-of-5 选择中，中文难例集字符错率（CER，越低越好 ↓）方面，Listen w/TPD 为 5.23，低于随机选择的 6.13，GPT 代理评分（GPT-Eval，越高越好 ↑）为 6.414，高于随机选择的 6.037。在 Qwen3-TTS 经 GRPO 后中文集 CER 方面，Listen（General）+CER+SpkSim 联合奖励为 0.860，低于无奖励基线的 1.110，但其 SpkSim 为 0.815，低于直接优化 SpkSim 的 0.824，呈现表现力与音色一致性的代价。TPD 推理成本随排列数 K 线性增长，在 K ∈ [4, 6] 趋于饱和而取为默认拐点，下游增益以客观指标与 GPT 代理指标报告，正文表格未给出可核对的人工 MOS 数值。

**适用边界与深读导览：** 结论成立前提为候选数 N ∈ [1, 8]、N ≥ 3 主要依赖教师标注、测试集为 800 组人工标注且排序评估排除 N = 1，超出 8 条的外推能力列为未来工作。训练与推理均为离线整组判断，未验证流式或实时部署约束，也未覆盖噪声与混响等退化条件。若有音频示例页，可对照试听高分样本在自然度与情感贴切度上的差异，但不应据此脑补未报告的听感分数。深读时值得紧盯位置偏置究竟源于标注噪声还是主干序列编码，以及稀缺人工偏好经混合监督向大基数迁移的有效边界。

## 🔗 开源与复现资源

- 论文所列链接：<https://doi.org/10.5281/zenodo.25115395> → <https://zenodo.org/records/25115395> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 合成语音评价为何从可懂度转向表现力与排序一致性

现代神经编解码语言模型与扩散声码器已使 WER 与 SpkSim 等一阶客观指标趋于饱和，继续降低字错率难以区分系统优劣。真正的瓶颈转向高阶表现力，包括韵律、情感、自然度与整体听感，这些维度无法被字错率或说话人相似度刻画。无论是比较不同系统、从多路候选中选出最优，还是为强化学习提供学习信号，都需要快速、可靠且细粒度的合成语音质量判断，而不仅是声学层面的标量。

#### 一阶指标饱和与输入输出定义

设文本提示 \(x\) 与为其合成的 \(N\) 路候选集 \(A\) 为输入，语音质量奖励模型输出自然语言分析 \(e\) 、每路分数 \(s_i\) 与排序 \(\pi\) ，其中 \(\pi\) 为允许并列的排列。逐点 \(N\) = 1 对应绝对打分，成对 \(N\) = 2 对应偏好判断，列表 \(N\) ≥ 3 对应全局排序，三者可视为同一函数在不同基数下的特例。分数一致性以 Pearson 相关、Spearman 相关与组内相关系数度量，排序一致性以 Kendall 相关、Spearman 相关与组内相关系数度量，均为越高越好。

现有方法呈现三个关键问题。局部视角指逐点 1 次听一条或成对一次比两条，从不同时观察全部样本，缺失人类标注自然使用的全局排序信息，还会因独立成对调用诱发不可传递偏好。刚性基数指输入格式在设计时固定为一条或两条，比较多候选需多次成对比较，无法保证全局一致排序。位置偏置指同一模型在输入为 \((A, B)\) 时偏好 A 而在 \((B, A)\) 时偏好 B ，表明其部分依据位置而非音频本身判断。

#### 局部视角与位置偏置的统计瓶颈

更现实的矛盾在于列表排序监督极难获取，而现有人类专家偏好数据绝大多数为成对形式。如何在有限预算下将稀缺的逐点或成对人类偏好传播至更大候选集，成为低成本构建列表奖励模型的关键。同时需要将评价从不透明标量转变为可解释、可排序、可训练且可对齐的奖励基础设施，以支撑样本优选与策略优化闭环。

### 同时聆听多路候选的统一奖励模型总览

Listen 基于 Qwen2.5-Omni 多模态骨干构建，该骨干可原生编码交错文本与音频。单个模型同时聆听文本提示与可变数量候选，输出可解释分析、细粒度每路分数与全局排序。设计围绕更强、更广、更公平展开：列表判断将全部候选联合作为条件，注入全局排序信息，避免局部比较诱发的不可传递偏好；可变基数在同一框架处理任意数量，统一逐点、成对与列表判断；测试时位置去偏以训练无关方式在排列上平均每路分数，边缘化位置偏置。

#### 上下文与输出形式的范式迁移

为一次看清从局部到全局的范式迁移，可先对照示意上半与下半。上半为逐点与成对两种局部判断，分别对应单路打分与两路偏好，下半为固定基数锁定与通用模型解锁处理任意长度并汇合为统一输出，注意候选数量、锁定图标、毕业帽图标与输出形式的对应关系，以及提示箭头指向判断体再输出推理与排序的流程走向。

![原论文 Figure 1：Overview of Listen. From local (Pointwise / Pairwise) to global (Listwise) speech-quality judgment.](/audio-research-portal/images/papers/2612.20609/figure-1-50ce668902050bd8.png)

*论文图 1：从单条打分与两两比较到多候选联合排序的评价范式示意（原论文 Figure 1）。*

上半左侧单路语音经提示进入判断体，输出推理与分数 9.0 ，右侧两路语音经提示进入判断体，输出推理与偏好 Speech1 > Speech2 。下半固定分支在 \(N\) = 2 、\(N\) = 3 直至 \(N\) = X 分别锁定，通用分支解锁处理任意长度，3 路汇合后统一输出每路推理与分数，如第一路 7.5 分、第二路 9.0 分、第 N 路 8.0 分，以及全局排序 2 > … > N > … > 1 ，体现跨候选联合校准与尺度共享。

#### 与最近基线的差异及信号规格说明

对照最近基线，ALLD 将音频大语言模型蒸馏为逐点描述性评价，SpeechJudge 在同一骨干上以思维链监督微调加强化学习做成对判断，WavReward 等同样局限于逐点或成对，SpeechLLM-as-Judges 仅评一或两条，Emo-LiPO 虽做列表偏好优化但仅限情感强度单一属性。Listen 为首个注入全局排序信息的通用语音质量奖励模型，统一处理 \(N\) ∈ [1, 8] 。原文未披露采样率、帧长与步长、码率与特征维度，故无法算出 1 秒对应的采样点数与张量形状。贯穿例子取同一文本加 4 路 1 秒候选，交错编码后自回归生成结构化文本，再经正则解析得每路分数并平均排序，未披露维度如实注明，不补默认值。

### 可变基数建模、异构监督与测试时位置去偏

#### 输入输出与混合基数冷启动

给定提示与 \(N\) 路候选，模型自回归生成包含简要分析、每路质量分数与全局排序的结构化输出。先在教师蒸馏的分析、分数与排序上以令牌级交叉熵训练固定列表模型，再在混合基数 \(N\) ∈ [1, 8] 上训练统一模型，融合逐点、成对与列表监督。将候选上限设为 8 ，原文称较小集合与分组优化兼容性较差，而更大集合教师标注可靠性明显下降。需区分训练时的前向构造方向与反向采样优化方向，前者为教师标注流向学生，后者为策略采样多路判断后再由奖励回传优势，两者梯度流向相反。

为跟踪从数据到优化再到去偏的完整流程，可对照 3 段示意。(a) 为推理数据构建与监督微调冷启动，含教师生成与坏例过滤，(b) 为异构监督分组优化，含 3 类标签来源与奖励汇合，(c) 为测试时位置去偏推理，含正则解析与按身份平均，注意输入基数、标签类型与分数走向的差异，以及毕业帽图标表示已优化模型的阶段变化。

![原论文 Figure 2：Pipeline Overview. The framework consists of three components: (a) Reasoning Dataset Construction…](/audio-research-portal/images/papers/2612.20609/figure-2-a1edec01dcfe00c4.png)

*论文图 2：推理数据构建异构监督优化与测试时位置去偏三段流程示意（原论文 Figure 2）。*

(a) 将同一文本加多路语音送入 Gemini-3-Pro ，按 1 至 10 分量表与 2 级优先级生成带推理的分数与排序，经坏例过滤后与原始文本语音一起微调 Qwen2.5-Omni 。(b) 按基数采样单路、两路与多路输入，分别与人类专家分数、人类专家选择、教师模型排序比对，经奖励函数做分组优化。教学例子：(c) 将 4 种排列分别解析，如第一种解析为 Score1 = 8.5 等，第二种为 Score1 = 5.0 等，按候选身份平均得第一路 Avg(8.5, 8.0, 9.0, 7.5) = 8.25 ，第二路为 4.0 ，第三路为 8.75 ，第四路为 8.5 ，最终排序为 3 > 4 > 1 > 2 ，体现按身份合并而非按位置合并。

#### 位置边缘化与重复自省的差异

真实无位置质量定义为排序期望，测试时以蒙特卡洛选 \(K\) 个排列估计平均，再按负分排序得到全局顺序。排列集合使每路候选近似均匀占据各位置。设单次评分为位置无关质量、系统性位置偏置与零均值解码噪声之和，重复自省固定同一顺序多次推理，仅降低方差项而偏置不变，估计收敛到含偏值，甚至可能强化早期偏置判断。平衡排列平均使偏置收敛为共享常数，在排序中抵消，方差仍随 \(K\) 增大下降，故同等推理预算下前者仅抑方差，后者同时去系统性偏置与方差。

性能从 \(K\) = 1 快速上升并在 \(K\) ∈ [4, 6] 进入拐点，最大列表 \(N\) ≤ 8 时 4 至 6 个平衡排列已近似均匀覆盖，残余偏置可忽略，之后仅以较慢速率降低解码方差，故取 \(K\) ∈ [4, 6] 为默认拐点，兼顾效果与推理代价，代价随 \(K\) 线性增长。训练前清洗效果较差，偏置不仅来自标签还来自骨干序列编码归纳偏置，且清洗需多次推理并不更省。测试时去偏完全训练无关，可同等施于可训练与黑盒判断体，无需修改模型，代价可经 \(K\) 调节而无需重训。

### 冷启动监督、策略优化与多码本语音生成的训练配置

#### 数据来源与教师标注维度

Listen-Data 共 1,600,000 个样本，含两类难度互补的候选。跨系统候选由多个语音合成系统对同一文本合成，提供多样质量与清晰排序。单系统采样由同一系统以不同解码种子或参数生成多路候选，提供细粒度差异，代表真实部署中优选与分组优化需对自采样输出排序的场景。混合两类使候选集覆盖全难度谱，对有意义排序监督与向真实对齐迁移至关重要。

教师以 Gemini-3-Pro 沿基础与高阶维度判断，基础含发音准确性误读、漏读、增读与含糊，韵律语速、停顿与重音，音质噪声、机械音与抖动，高阶含自然度、情感恰当性与听感舒适度，候选顺序随机打乱以缓解位置偏置。固定基数提示与统一 1 至 8 路提示分别支撑固定与通用模型，标注作监督微调目标。评分范围为 0 至 10 分，分辨率为 0.5 分，除非真正难分需至少留 0.5 分差距，同分应罕见。9 至 10 分为优秀，8 至 8.5 分为良好，7 至 7.5 分为可接受，6 至 6.5 分为及格线，低于 6 分为不及格。6 分为可用基准，高于 6 分为质量较好，低于 6 分为存在不可接受问题。任何第一优先级问题直接判为低于 6 分。排序以 “1=2>4=5>3” 形式以 > 与 = 连接索引，相等时以 = 连接。

#### 优化配置与冻结边界

实现基于 ms-swift ，监督微调为全参数微调，使用 8 张 NVIDIA H20 训练 3 个轮次，优化器为 AdamW ，学习率为 \(1\times10^{-5}\) ，权重衰减为 0.1 ，余弦衰减含 5% 预热。分组优化训练 1 个轮次，使用 4 至 8 张 NVIDIA H20 与同样学习率策略，精度为 bfloat16 配合 DeepSpeed ZeRO-2 。分组优化中每个提示生成 8 路候选回复，温度为 1.0，top-p 为 0.99，top-k 为 50 。推理采样温度原文未披露，不按惯例补充。

视说话器码本 0 自回归内容承载通道为可训练策略，其余并行子码本固定在采样值，不接受策略梯度。经轻量钩子捕获提示嵌入、注意力掩码、尾部文本隐状态与填充嵌入，单次教师强制前向重算实际采样令牌的对数几率，注意文本通道、码本 0 通道与子码本通道之间一步时间偏移。每提示采样 \(G\) 路候选单次批量生成，有效批量 \(B\) × \(G\) 按提示主序保持组内连续，仅解码新采样编码并排除上下文参考前缀，避免参考音频污染听感奖励。组内奖励归一化为均值 0 单位方差得组相对优势，以裁剪目标加对冻结参考的散度惩罚优化。为省显存逐路增量反向并及时释放，除最后一步外包裹免同步使每优化步仅一次梯度汇聚。本文不涉及说话人分离标注，SpkSim 仅度量合成语音与参考说话人音色一致程度，不判断谁在何时说话。

### 与人类判断的一致性、样本优选与对齐增益

#### 测试划分与多候选聚合的公平性

测试集共 800 个样本，按候选数量 \(n\) ∈ [1, 8] 各 100 个样本划分。招募 10 名标注者，含 5 名职业配音演员与 5 名训练有素播音员，每样本至少由 4 人独立评分。10 人随机分为两组各 5 人，一组提供人类标签，另一组提供人类评分者间一致性 (Oracle / 理论上限) 作为可达上限。单候选 \(n\) = 1 无排序故排除排序相关评价。指南与教师提示一致，覆盖基础质量与高阶表现力，最终分数为 4 人评分平均。主观一致性典型值约 0.4 ，具体取决于经验、培训与协议。

分数一致性度量预测分数与人类分数，以 Pearson 相关、Spearman 相关与组内相关系数计，排序一致性度量预测顺序与人类排序，以 Kendall 相关、Spearman 相关与组内相关系数计，均为越高越好。逐点对每路独立打分，成对每次比较两路，多候选时以一路为锚分别比较，经均匀缩放对齐到同一锚尺度后聚合，如 4 路 A 、B 、C 、D 形成 A 与 B 、A 与 C 、A 与 D 3 组比较，锚分数在其 3 组比较上平均。列表一次联合评价全部 \(n\) 路，前者需不同基数分别建模，后者单可变基数模型直接排序。所有结果在 3 种随机种子上平均，需区分跨运行宏平均与按样本合并，前者平滑运行方差，后者如测试时多排列平均与锚定缩放合并消除位置依赖。人工听测与神经代理需区分，Oracle 为人类上限，UTMOSv2 等为神经代理，缺人工听测或背离须指出。

#### 与人类判断的一致性及优选增益

下表为原文完整 Table 1 的精简摘录，仅保留人类上限、弱神经代理、教师去偏与最终模型四行，原文完整 Table 1（本精简表未列出）其余行未列出。列数遵循真实原表，分数与排序各三列，方向均为越高越好，数值保留 3 位小数，模型名后括号注明判断范式与是否去偏，以便在同一划分下逐项比较最强收益与代价。

| 模型 | 分数 Pearson↑ | 分数 Spearman↑ | 分数 ICC↑ | 排序 Kendall↑ | 排序 Spearman↑ | 排序 ICC↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Human Inter-Rater Consistency (Oracle) | 0.581 | 0.398 | 0.576 | 0.361 | 0.424 | 0.419 |
| UTMOSv2 (Pointwise) | −0.163 | −0.088 | −0.088 | −0.052 | −0.053 | −0.025 |
| Gemini-3-Pro (Listwise w/TPD) | 0.417 | 0.301 | 0.402 | 0.275 | 0.327 | 0.318 |
| Listen (Listwise-General-SFT+GRPO w/TPD) | 0.397 | 0.378 | 0.397 | 0.321 | 0.390 | 0.394 |

表中最终模型在分数与排序六列全面高于教师未去偏与弱代理，且通用加分组优化加去偏在排序 Spearman 与组内相关系数上接近人类上限，原文称排序组内相关系数剩余差距仅 2.5% ，排序 Spearman 对 Gemini-3-Pro 提升 46% ，Kendall 对 Gemini-3-Pro 提升 11% 。通用持续高于固定，异构监督分组优化在仅用低基数人类标签下仍高于监督微调，测试时去偏对全部列表判断一致增益并在同等预算下明显高于重复自省。反常点在于 UTMOSv2 六列均为负相关，逐点教师亦为负，表明纯声学或单条代理与高阶听感背离，未胜出项恰为神经代理。

样本优选需区分检索，完整 5 路中检索最高分样本。成对 A 与 B 场景下字错率方面，随机选择为 0.95，Gemini-3-Pro 选择为 0.92，Listen 选择为 0.87 。语言模型评价方面，随机选择为 7.501，Gemini-3-Pro 选择为 7.817，Listen 选择为 7.877 ，说话人相似度三者均在 0.772 至 0.774 区间。语音合成对齐需区分融合，基础模型中文集字错率为 1.110，Listen 通用加字错率加说话人相似度为 0.860 ，语言模型评价从 9.128 升至 9.156 ，为总体最优。表现力与说话人相似度存在权衡，整体奖励增强表现力但较直接优化说话人相似度可能轻微降低后者，可能因风格化或气声变化偏离原始音色，故组合可平衡。

### 训练前清洗为何不及测试时平均

#### 位置依赖清洗的构造方式

对 \(N\) = 2 的每例，教师查询原始顺序与交换两路音频后顺序，按音频身份而非输入位置对齐输出，若交换后仍选同一位置而非同一音频则判为位置依赖并从清洗集删除。对 \(N\) > 2 的每例，构造 \(N\) 个打乱输入顺序并全部查询，映射回音频身份后每路音频分数在 \(N\) 次评价上平均，以平均分得最高置信共识排序，计算每次教师排序与共识排序的排序相关，保留相关最高者作监督微调目标。两套数据保持骨干、优化与评价协议相同。

下表对比固定列表模型在原始与清洗两种训练与无去偏、有去偏两种推理下的分数与排序一致性，行列保留原表全部数值与方向标记，方向均为越高越好。分数侧含 Pearson 相关、Spearman 相关与组内相关系数，排序侧含 Kendall 相关、Spearman 相关与组内相关系数，其中分数侧反映绝对打分一致性而排序侧反映相对顺序一致性，以便在相同评价协议下隔离清洗与平均各自效果。

| Model Training | Inference | Pearson↑Spearman↑ICC↑ | Score |  |  | Rank | Kendall↑Spearman↑ICC↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Listen (Listwise-Fixed-SFT) | w/o TPD | 0.301 | 0.278 | 0.276 | 0.229 | 0.272 | 0.269 |
| Listen (Listwise-Fixed-SFT) | w/ TPD | 0.381 | 0.375 | 0.381 | 0.285 | 0.341 | 0.330 |
| Listen (Listwise-Fixed-Clean+SFT) | w/o TPD | 0.170 | 0.158 | 0.155 | 0.169 | 0.209 | 0.206 |
| Listen (Listwise-Fixed-Clean+SFT) | w/ TPD | 0.302 | 0.274 | 0.297 | 0.254 | 0.313 | 0.305 |

从表中可见，两行原始训练的分数与排序一致性均高于同推理条件下的清洗训练，加入测试时去偏后两类训练均有提升，但清洗训练加去偏仍不及原始训练加去偏，说明顺序噪声的清洗不能替代推理时对位置偏置的直接平均，位置敏感更多来自编码与解码过程而非仅来自监督标签。

#### 清洗与平均的效果差异

原始训练加测试时去偏在六列全面高于清洗训练。分数 Pearson 方面，清洗无去偏为 0.170，原始无去偏为 0.301，清洗加去偏为 0.302，原始加去偏为 0.381。排序 Kendall 方面，清洗无去偏为 0.169，原始无去偏为 0.229，清洗加去偏为 0.254，原始加去偏为 0.285。表明清洗未消除敏感性，主要对比为原始加去偏对比清洗无去偏，第四行仅证去偏广适性。

清洗仅降低顺序依赖监督噪声，不能保证位置不变行为，偏置还来自骨干序列编码归纳偏置与解码过程，故清洗后模型仍显著低于原始模型。测试时直接在最终决策时对偏置来源求平均，代价可经排列数调节而无需重训，在同等推理条件下更有效且更灵活，也可同等施于已清洗模型以进一步提升，体现广适性。

### 假设边界、部署代价与复现前提

#### 基数上限与标注覆盖的假设

候选上限 \(N\) ≤ 8 ，更大集合教师标注可靠性下降未验证。4 至 6 个平衡排列的拐点基于最大 8 路的近似均匀覆盖，外推至未见基数属未来工作。人类监督仅在 \(N\) = 1 与 \(N\) = 2 ，更大基数依赖教师，教师偏置可能传递。测试集 800 个样本每基数 100 个样本，主体主观一致性约 0.4 ，结果在 3 种随机种子上平均但未报告方差或置信区间，失效案例与未胜出项需正视，如神经代理负相关与单条判断的背离。

未验证部署条件与代价方面，测试时去偏代价随 \(K\) 线性增长，4 至 6 路为默认权衡，流式因果与离线、实时系数、首包延迟与显存原文未披露。多码本重算与批量采样显存压力大，需增量反向与免同步工程，实际吞吐取决于硬件。表现力提升可能以说话人相似度轻微下降为代价，风格化或气声变化偏离原始音色，需与针对性声学指标融合平衡。

#### 工程选型与可运行状态的区分

代码是否开放、权重是否提供下载、系统是否可直接运行需区分。原文给出扩展版本链接，所给材料将其归为第三方提及，不证明作者代码已开放。原文称语音分组优化配方将合入 ms-swift 并开放，但所给材料未确认权重下载与系统可直接运行状态。训练需 8 张 NVIDIA H20 等硬件与 ms-swift 环境，超参与附录提示词需对照原文与附录，未披露采样率等信号规格时不补默认值。

改进的评价与对齐可提升合成音质，但同类工具可能被误用于优化逼真克隆以冒充身份。原文称仅使用合规授权数据，建议部署时配套来源追溯、水印与知情同意保障。奖励模型定位为质量评估，不用于识别或监视说话人。未来将研究基数外推，使仅在部分基数训练的模型泛化至未见基数，朝真正可扩展的列表奖励建模推进。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长、码率、通道数与特征维度，候选上限为 8 路，测试时去偏默认取 4 至 6 个排列，实时系数与前瞻延迟未披露。
- **训练与评测数据**：Listen-Data 共 1,600,000 个样本，含跨系统同文本合成与单系统多解码种子或参数两类难度，教师为 Gemini-3-Pro，人类监督仅用于 N ＝ 1 与 N ＝ 2，评测集 800 个样本按 n ∈ [1， 8] 各 100 个样本划分，10 名标注者含 5 名职业配音演员与 5 名训练有素播音员，每样本至少 4 人独立评分。
- **算力与训练耗时**：监督微调使用 8 张 NVIDIA H20 训练 3 个轮次，分组优化使用 4 至 8 张 NVIDIA H20 训练 1 个轮次，精度为 bfloat16 配合 DeepSpeed ZeRO-2。
- **核心超参数与配置**：优化器为 AdamW，学习率为 \(1\times10^{-5}\)，权重衰减为 0.1，余弦衰减含 5% 预热，分组优化每提示生成 8 路候选回复，温度为 1.0，top-p 为 0.99，top-k 为 50，候选上限 N ≤ 8，去偏默认 K ∈ [4， 6]。
- **推理速度与部署开销**：测试时去偏代价随排列数 K 线性增长，默认取 K ∈ [4， 6] 兼顾效果与代价，实时系数、首包延迟、吞吐与显存原文未披露。
- **开源产物与协议状态**：原文给出扩展版本链接，所给材料将其归为第三方提及，不证明作者代码已开放，原文称语音分组优化配方将合入 ms-swift 并开放，但所给材料未确认权重下载与系统可直接运行状态。
- **附录与补充材料要点**：附录 A 对比训练前清洗与测试时去偏，附录 B 给出异构监督分组优化与去偏流程，附录 C 给出 Qwen3-TTS 多码本分组优化工程实现，附录 D 给出通用与固定基数教师提示词与评分细则，附录 E 给出成对多候选锚定聚合缩放与示例，附录 F 为伦理声明。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.20609v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：排序 Spearman 从教师基线 0.217 提升至 0.317 相对增幅 46%，加 TPD 后达 0.390 超越同预算 RSR 的 0.328 并接近 Oracle 差距仅 0.025。

- 核心优势：下游难例集 CER 从随机选择 6.13 降至 Listen w/TPD 的 5.23，中文集 CER 从无奖励 1.110 降至联合奖励 0.860 且 GPT 代理评分同步提升。

- 主要短板：分数 Pearson 上 Listen w/TPD 为 0.397 落后于 Gemini-3-Pro w/TPD 的 0.417，构成并非全列领先的反例须并列说明胜出与未胜出项。

- 主要短板：下游增益仅以 CER 与 GPT 代理指标报告而无可核对人工 MOS 数值，且联合奖励 SpkSim 为 0.815 低于直接优化 SpkSim 的 0.824 存在表现力与音色代价。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
