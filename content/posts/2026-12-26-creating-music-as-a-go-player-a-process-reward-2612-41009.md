---
title: "Creating Music as a Go Player: a Process Reward Model of Music Generation"
date: 2026-12-26
draft: false
tags: [音乐生成, 强化学习, 数据集, 数据标注]
categories: [论文速递]
description: "论文用合成退化与稀疏人工时间标注训练因果前缀质量模型 MusicGo，再以 PassGRPO 在片段边界即时更新音乐生成策略；受控听测支持部分配置的收益，但收益随阶段、片段长度、指标和人工评价口径变化，奖励分数也不能代替局部听感验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.41009"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "把整曲评分变成可定位的前缀奖励：MusicGo 与 PassGRPO"
paper_digest_original_title: "Creating Music as a Go Player: a Process Reward Model of Music Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.41009v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.41009v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.41009v1.pdf"
paper_digest_version_manifest_sha256: "08c5e916a80bdc4bf952c6dc21a171655096f9cbd0fa7f751a8a952326a96a72"
paper_digest_primary_task: "音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.data-annotation","label":"数据标注"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文用合成退化与稀疏人工时间标注训练因果前缀质量模型 MusicGo，再以 PassGRPO 在片段边界即时更新音乐生成策略；受控听测支持部分配置的收益，但收益随阶段、片段长度、指标和人工评价口径变化，奖励分数也不能代替局部听感验证。"
paper_digest_reader_sections: [{"heading":"整曲结果分数难以定位局部质量变化","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MusPR 的两阶段标注与过程奖励建模对象","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒音频的码本张量流与因果胜率轨迹","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"TDPO、Process GRPO 与 PassGRPO 的更新时机","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"区域区分、自动分数与人工听测并不总同向","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"受控消融、统计口径与代价不匹配","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"局部重写、奖励代理偏差与复现边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ziya Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hongrui Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haotian Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiahao Pan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bei Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zecheng Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jing Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiaxin Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wei Xue"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yike Guo"}]
paper_digest_abstract_sha256: "15a6dcb53d82d4885bbbee2d553208db10a17dcbd704dad5befcaa0d2b09b63c"
paper_digest_sidecars: {"citation.bib":{"sha256":"553362d40422a3ac336dbefb37ef2d17112e801ff753155bff4be95bc8791b37","url":"/audio-research-portal/client/papers/2026-12-26/2612-41009/citation.bib"},"citation.json":{"sha256":"24497fb5f642ef6d9adac023a06a36dbd0ccc427396180236fb03d7052213448","url":"/audio-research-portal/client/papers/2026-12-26/2612-41009/citation.json"},"citation.ris":{"sha256":"455ccfe9f043622ed41ff215452edc844a2dc2211ebfdfca9a8a454e74a333f0","url":"/audio-research-portal/client/papers/2026-12-26/2612-41009/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e476265d82ead7f07e962e7ac3c44037dc55153f1edfc9fe7bf060fb18ce5b31","url":"/audio-research-portal/client/papers/2026-12-26/2612-41009/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5945fadbdbde64bb8a0ce8645c5fbdc2ce4be2f20e484d30ff25dad7ef6f50a2"
paper_digest_api_reader_plan_sha256: "e5c4a12d77073beed7a342c97edb4e71519d5fd5526a939726d33c514591d2d6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "034a2c6f91d58af1de2cbcf0289e1a0ed1c4ee968c1b88047cd1710d072db336"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "79447161e621cc49dc9d38ec9cc58fcf1a6a31ff1af384e5f786161da1121863"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "684bd117254ebf5a4106dfb203e66ac1cf11d2daa1471622087df008ee09d7ee"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9b524c6c833bfd53f1049e7923dde4eb96104b1ec741daca14d9622d60425920"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 把整曲评分变成可定位的前缀奖励：MusicGo 与 PassGRPO

> 英文题目：*[Creating Music as a Go Player: a Process Reward Model of Music Generation](https://arxiv.org/abs/2612.41009v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.3/10 | 技术严谨 6.9/10 | 实验充分 7.0/10 | 清晰度 5.7/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Ziya Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Hongrui Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Haotian Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Jiahao Pan：机构信息未能从 arXiv PDF 文本可靠映射
- Bei Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Zecheng Li：机构信息未能从 arXiv PDF 文本可靠映射
- Jing Li：机构信息未能从 arXiv PDF 文本可靠映射
- Jiaxin Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Wei Xue：机构信息未能从 arXiv PDF 文本可靠映射
- Yike Guo：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 自回归音乐生成按 25 Hz 的离散音频词元逐帧输出，现有奖励模型通常在整首歌结束后给一个序列级分数，无法指出音乐在何处变得动人、何处出现节奏漂移、和声坍塌或音质损伤，也难以在生成过程中及时纠偏。论文把这一结构类比为围棋的局面估值：需要在作品尚未完成时判断当前前缀是否仍有较高质量的发展空间。

**核心思路与方法架构：** 论文提出因果前缀“胜率”奖励模型 MusicGo：给定提示 \(c\) 和截至词元 \(t\) 的前缀 \(x_{\le t}\)，输出 \(w_t=\sigma(u_t)\in(0,1)\)，表示该前缀能够延续成高质量完整作品的程度。它采用 1B 参数的自回归音乐骨干 B0 及从 LeVo 继承的冻结分词器、反分词器；MusicGo 与 B0 同构并由 B0 初始化，先利用全局好坏标签、人工合成退化包络和成对间隔学习粗粒度质量，再用 1,274 条带时间戳的人工高亮/退化标注微调。这里所谓时间差分（temporal difference，TD）项实际是相邻乐段边界的折扣一致性正则，并非标准贝尔曼回报；末词元评估使用阈值 \(w_T\ge 1/2\)，恰好等于 1/2 也归入正类。策略优化阶段冻结 MusicGo 与参考策略，组相对策略优化（Group Relative Policy Optimization，GRPO）以完整轨迹为更新单位，而 PassGRPO 每轮从前缀采样长度为 \(L\) 的候选乐段，把乐段平均胜率与每 1 秒即 25 词元的局部增量合成优势，立即更新刚生成的部分，终止后再执行一次全曲更新。

**关键实验与核心代价：** 在 60 首 MusPR-S2-Eval 上，MusicGo 对人工标注高亮段的平均分为 0.655，对退化段为 0.396，原文报告均值差为 0.259，但明确这不能证明事件边界定位准确。冻结 B0 时，Stage-I 前缀平均重评分（SBR-mean）相对 B0 的人工听测为胜 66.67%／负 25.00%／平 8.33%，其 SongEval 平均分却从 B0 的 3.882 降至 3.827；整曲 Best-of-4 的听测结果仅为胜 24.14%／负 54.74%／平 21.12%。在 24 首曲目、16 名听者的 352 次判定中，Stage-II PassGRPO（\(L=400\)）相对同设置 Process GRPO 取得 234 胜、94 负、24 平，全部判定胜率为 66.48%，但它相对 B0 的 SongEval 为 3.871，低于 B0 的 3.882；Process GRPO 在 \(L=600\)、Stage-II 下的 SongEval 为 3.927。完整 PassGRPO 与 Process GRPO 的优化步数分别为 22,791 与 1,195，原文明确两者不是等预算比较。局部重写中，Continue-SFT 将 Last WR 从 0.596 提高到 0.680，人工听测中胜过原曲的比例为 58.33%；Cloze-SFT 虽将 Join WR 从 0.568 提高到 0.630、奖励模型胜率为 80.0%，人工胜过原曲的比例仅为 36.11%，显示奖励分数尚不能稳定代理感知质量。

**适用边界与深读导览：** 这些证据主要支持特定配置下的局部差异：带 TD 项的版本相对移除 TD 项版本的非平局偏好率为 61.59%，即时乐段更新版本相对延迟更新版本为 62.42%，但每项对照只有 192 次判定；在线比较还同时改变预算、奖励阶段或更新时机。个性化模型 80% 的留出准确率来自不同留出集，听测收益并不一致。论文没有证明精确错误定位、普遍优于结果监督，也未提供实测部署时延或吞吐；深读时值得重点核查乐段分数在何种条件下能转化为人类偏好，以及原论文表 6（本页未复现该表）的展示值与差值不一致会怎样影响局部重写结论。

## 🔗 开源与复现资源

- 第三方资源：<https://arxiv.org/abs/2505.10793> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2604.25937> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2503.08638> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2606.17006> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2402.03300> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2307.09288> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2407.21783> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2312.15821> — 链接可访问（HTTP 200）

- 第三方资源：<https://arxiv.org/abs/2506.07520> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整曲结果分数难以定位局部质量变化

音乐生成模型已经可以直接合成完整曲目，而常见评价与后训练信号仍停留在整首歌的一个总分。整曲分数适合记录整体偏好；若要定位高潮进入、节奏漂移或失真恢复，还需要随时间变化的分数。同一首曲目可能同时包含可接受段落和有缺陷段落，音频码元级策略更新需要把整曲偏好关联到具体时间位置，才能区分真正造成偏好的局部片段。

论文把问题放在结果奖励模型与过程奖励模型之间。结果奖励模型对整个曲目打分，容易取得曲级偏好，时间定位较粗；过程奖励模型输出随前缀变化的因果分数，需要密集步骤监督。音乐缺少数学推导或代码执行那样唯一的中间真值；局部片段听起来合理，整曲结构仍可能松散，因此符号推理中的候选树和精确答案检查需要转换为适合音乐的时间定位监督。

作者的类比来自围棋价值网络：棋局终局胜负稀疏，中间局面价值仍可学习；音乐也可把“某个已生成前缀继续完成成高质量作品的可能性” 作为中间评分。原文只借用前缀评估思路，并明确主观音乐判断与校准后的胜率分属不同概念，模型输出的“胜率” 保留为质量估计。

于是目标函数是一个因果函数 \(r(c,x_{\le t})\)：给定提示 \(c\) 与已经观察到的前缀 \(x_{\le t}\)，给出位置 \(t\) 的质量估计。这个函数要在时间上局部化，既记录质量下降，也记录恢复，使监督落在具体片段，歌曲终止时的总分承担整体校准。

### MusPR 的两阶段标注与过程奖励建模对象

#### 两阶段数据与时间戳目标

为提供从粗到细的监督，论文构建 MusPR，包含 36,098 首带二值质量标签的曲目；其中 1,274 条曲目带有细粒度人工时间标注。阶段一把真实录音以及 Suno、ACE-Step 1.5、HeartMuLa 的输出合在一起，用 SongEval 与 Audiobox Aesthetics 的汇总评估隔离高、低置信样本，中间样本由人工评价的种子集伪标注。标签只依据曲目自身特征分配，数据来源保持中性，避免把某生成器整体当成正例或负例。

为补足负例，阶段一对音频做时域或频域扰动，也做基于续写的结构破坏，并把确认的失败保留为有针对性负样本，同时记录变换边界。阶段二由 16 位听者在浏览器中边听边标记亮点与缺陷的时间戳，再为事件添加旋律、和声、节奏、音质等标签，并填写个人偏好与作品完成度两项全曲评分。未标记区域保持空白，仅表示该处缺少明确事件标注；有效记录要求覆盖率达到 80% 及以上，相等时算达到门槛。

时间戳最终贴到 25 Hz 的离散音频序列上，事件经标准差 0.4 秒的高斯核绘制成逐位置包络 \(s_t,h_t\in[0,1]^T\)，分别压低或抬高局部目标。作品完成度滑块 \(q\in[-1,1]\) 采用保留符号的逐标注者缩放；标准分数归一化会改变零点与符号关系，因此这里先取 \(\sigma_a=\max(P_{95}(|q|;a),0.25)\)，再算 \(\tilde q=\operatorname{clip}(q/\sigma_a,-1,1)\) 与 \(V_T=\frac12(1+\tilde q)\)。这里 \(q\ge 0\) 按亮点侧处理，\(q<0\) 按缺陷侧处理；\(q=0\) 正好映射到 \(V_T=1/2\)，并与阈值 \(w_T\ge 1/2\) 对齐。后续终点标签准确率把 \(w_T\ge 1/2\) 判为完整、把 \(w_T<1/2\) 判为有缺陷，相等时归入完整侧。

#### 样本级与片段级监督的示意

下图概括了论文要对比的两类监督路径，也展示了人工局部评价如何进入过程奖励模型；它是问题与流程示意，数值结果由后文表格承担。

![原论文 Figure 1：Overview of the whole process of formulating the problem of music process reward.](/audio-research-portal/images/papers/2612.41009/figure-1-2f59956c8486cdf8.png)

*论文图 1：整曲样本偏好与逐段更新路径的对比，以及人工对分段音频的局部评价进入过程奖励模型的方式（原论文 Figure 1）。*

左侧上支路把完整音频样本配成偏好样本与被弃样本，再交给样本级奖励模型；下支路把样本切为 A、B、C 等片段，边生成边更新策略，并连接片段级奖励模型。右侧人工标注者面对多段波形，给出整体偏好以及“节奏很有力”“过渡生硬” 一类局部评价，这些分段信息进入右侧标出的过程奖励优化模型。该对照强调监督单位从整曲变为片段，网络层数与实验结果留给方法及实验部分。

### 1 秒音频的码本张量流与因果胜率轨迹

#### 从波形到音频码元

策略模型 B0 是 1B 参数的仅解码器 Transformer，属于 Llama 系列，采用 LeVo 的冻结编码器与解码器。音频被表示为单一离散码本，码本大小 32,768，帧率 25 Hz，即每秒 25 个音频码元；原文披露的音频表示信息集中在码本、帧率和模型架构，原始波形采样率与编解码码率留待其他材料。模型隐藏维度 1,536，共 18 层，16 个查询注意力头与 8 个键值头，前馈维度 6,144，最大上下文 10,000 个码元，使用 bf16 与 FlashAttention-2。

取任意 1 秒音频片段作贯穿示例：原始采样点数量随采样率而定，但经冻结编码器后得到长度 \(T=25\) 的码元序列 \((x_1,\ldots,x_{25})\)，每个码元取值在 1 至 32,768。文本提示的码元长度 \(N_c\) 在原文中留空；每个序列位置经输入嵌入变成 1,536 维，因此仅音频位置的隐藏状态形状可写为 \(25\times1,536\)。经过 18 层因果解码器后仍是 \(25\times1,536\)，语言模型头在音频位置输出 \(25\times32,775\) 个对数几率，其中 32,775 包含 32,768 个音频码元与特殊标记。输入嵌入的文本词表为 Qwen2 的 200,000；文本编号用固定偏移与音频码本分开，语言模型头只预测音频输出空间，歌词位置只作为条件，交叉熵重构仅覆盖音频输出空间。

MusicGo 与 B0 共用同一骨干架构并从 B0 初始化，为每个已观察前缀输出因果标量 \(u_t\)，再经 \(\sigma(\cdot)\) 得到 \(w_t\in(0,1)\)，序列起点取中性先验 \(w_{\mathrm{BOS}}=1/2\)。该输出只依赖提示和 \(x_{\le t}\)，所以 25 个音频位置对应 25 个质量估计，相邻位置的间隔为 40 ms。以 25 个码元为一段，段长为 \(g=25\)（1 秒），端点 \(e_s=\min(sg,T)\)；在本例 \(T=25\) 时只有一段，段增量 \(\Delta_1=w_{e_1}-w_{e_0}\)，其中 \(e_0=0\)、起始分值取中性先验。更长音频上，\(\Delta_s<0\) 表示下降，\(\Delta_s>0\) 表示恢复；这里的符号方向只描述前缀质量变化。

#### 两阶段奖励目标如何约束轨迹

阶段一用干净序列 \(x\) 与人工退化序列 \(x'\) 的成对数据学习全局极性和时间局部性，联合目标由对齐、软上界、成对、分类与正则五项相加，权重原文给出为 \(\lambda_{\mathrm{align}}=7.0\)、\(\lambda_{\mathrm{soft}}=0.55\)、\(\lambda_{\mathrm{pair}}=4.0\)、\(\lambda_{\mathrm{CE}}=0.15\)、\(\lambda_{\mathrm{shape}}=3.2\)、\(\lambda_{\mathrm{TD}}=0.05\)、\(\lambda_{\mathrm{sv}}=0.3\)。

对齐项要求 \(y=1\) 时 \(w_T\) 位于 1/2 以上、\(y=0\) 时位于 1/2 以下，并让相邻段边界连续；超过目标的残差取正部 \(\max(x,0)\)，恰好等于边界时该项为零。分类项用池化后的全局隐藏状态预测 \(y\)，成对项要求干净样本至少比退化样本高一个间隔 \(m=0.12\)，软上界项则在退化包络 \(s_t>0\) 的位置惩罚超过参考线 \(w_{\mathrm{ref}}-\alpha s_t\) 的分数，其中 \(\alpha=0.22\)，且参考线对参考分数停止梯度。

正则项包括平滑项、时序差分（TD）项和辅助价值头：平滑项惩罚逐位置总变差、段内振荡与增量频繁变号；时序差分项按折扣 \(\gamma=0.95\) 约束相邻段边界分值一致，并在一侧停止梯度；价值头 \(\nu_s\) 拟合停止梯度后的段端点分值。阶段二在阶段一目标上增加亮点下界约束：当 \(h_t>0\) 时，分数低于 \(w_{\mathrm{ref}}+\alpha' h_t\) 的部分受惩罚，退化包络 \(s_t\) 与成对项继续保留。阶段二同时把完成度映射的 \(V_T\) 作为终点目标，并由其正负提供质量分类极性；原文对 \(\alpha'\) 保留数值空缺，本文只按符号说明其作用。

因此 \(w_t\) 是有界因果质量估计，和严格偏好概率分属不同对象；文中时序差分项承担折扣时序一致性正则，与常规贝尔曼回报估计也有区别。训练时完整序列的未来标注用于构造各时刻目标；前向计算始终只读当前前缀，参数通过反向传播更新，生成过程按时间向前推进。阶段二结束后冻结参数，作为策略优化中的 MusicGo。

### TDPO、Process GRPO 与 PassGRPO 的更新时机

#### 全曲成对偏好与后置整曲更新

策略端以 B0 为起点，冻结的 LeVo 编解码器与文本嵌入保持原参数；B0 预训练只在音频码元与终止标记上计算教师强制下一码元交叉熵，文本提示与起始标记在重构损失之外，参考策略 \(\pi_{\mathrm{ref}}\) 始终是 B0 的冻结副本。MusicGo 阶段二结束后也冻结，因此在线更新只改策略参数。

Token DPO（码元级直接偏好优化）作为序列级成对偏好基线：给定偏好序列 \(x^+\) 与被弃序列 \(x^-\)，先累加策略相对参考策略的逐码元对数概率比 \(\ell_\theta(c,x)\)，再累加逐步正向 KL 散度 \(K_\theta(c,x)\)，用停止梯度处理偏好序列的 KL 项。目标让偏好序列的对数几率优势更高，同时用系数 \(\alpha\) 约束偏离参考策略的程度，系数 \(\beta\) 控制偏好对数几率的缩放。它采用直接偏好目标，免去显式奖励模型，但一次只对完整成对曲目更新，监督范围停留在整曲，时间定位留给过程方法。

Process GRPO 改用冻结的 MusicGo 给完整序列的轨迹奖励，策略更新安排在整首歌采样完成之后。对同一提示采 \(G\) 条完整候选，按粗网格 \(L\) 取端点 \(e_k=\min(kL,T)\)，以相邻端点胜率差 \(r_k=w_{e_k}-w_{e_{k-1}}\) 为步奖励，起点取中性先验 \(w_{e_0}=1/2\)。步奖励在组内所有步骤与候选上标准化为 \(\tilde r_{i,k}\)，位置 \(t\) 的优势取后续各步标准化奖励之和，最后对整条序列做一次带逐码元 KL 的组相对策略优化（GRPO）更新，取 \(\beta=0.02\)。

#### 片段生成、即时更新与终局复核

PassGRPO 把更新插到生成过程中。设第 \(k\) 轮已有前缀 \(p^{(k)}\)，策略先以固定组大小 \(G\) 采样 \(G\) 条长度 \(L\) 的续写 \(u^{(i)}\)，用冻结 MusicGo 给拼接后序列的逐位置胜率。每条续写的片段质量 \(R_i\) 是续写集合 \(U_i\) 上逐位置胜率的平均；跨 \(G\) 条标准化得到 \(\tilde R_i\)。与此同时，按细网格 \(g=25\) 个码元（1 秒）计算局部增量，并在每条序列内部标准化得到 \(\tilde\delta_{i,t}\)；该增量的初始锚点按原文写作 \(w_{e_0}=w_1\)。

对续写中的任一码元 \(t\)，优势取两种标准化量各一半：\(\hat A_{i,t}=\frac12\tilde R_i+\frac12\tilde\delta_{i,t}\)。随后只在 \(U_i\) 上立即做一次策略梯度更新，内部 KL 权重 \(\beta_{\mathrm{in}}=0.08\)。选择下一段前缀时，用 \(R_i\) 构造带均匀探索项的 \(\varepsilon\)-贪心归一化指数加权分布，超参取 \(\tau=0.4\)、\(\varepsilon=0.15\)；选中的续写拼回前缀，再在更新后的策略下继续下一轮。

整条轨迹结束后，末轮候选组直接复用于一次全曲 GRPO 更新，取 \(\beta=0.02\)。全曲标量由终点胜率 \(w_T^{(i)}\)，加上粗网格增量均值的 \(\frac12\)，以及增量正部均值的 \(\frac12\) 组成；全曲优势再把 \(R_i\) 换成该标量并在整曲上标准化。这样，PassGRPO 同时具备片段边界的即时信用分配和歌曲终点的整体校准，Process GRPO 的细粒度监督仍停留在步奖励汇总后的整曲更新。

推理仍是从文本提示与起始标记开始的因果自回归生成，可逐码元或按片段调用同一冻结 MusicGo；PassGRPO 的在线流程需要为每段生成多个候选并立即更新参数，成本高于一次性整曲更新。训练步骤数只用于反映优化次数；实时部署时延需要 RTF、首包时延等另行测量，原文对这些条目保留空缺。

### 区域区分、自动分数与人工听测并不总同向

#### 评测协议与区域级奖励

评测提示都来自 MusPR 验证池，分成三个子集：MusPR-S2-Eval 含 60 首，用于过程标签预测；MusPR-GenEval 用于整曲生成；MusPR-RewriteEval 用于局部重写。除非另作说明，比较对象都是基础生成器 B0，模式包括不更新权重的推理期引导、在线策略更新与续写监督微调。自动 SongEval 分数对波形 5 维输出取平均；论文把盲听 A/B 主观测试作为主要偏好指标，自动分数与听测方向分别报告。

在 60 首留出集上，冻结的池化阶段二 MusicGo 给人工亮点区间的平均分为 0.655，95% 置信区间为 0.624 至 0.686；给退化区间的平均分为 0.396，95% 置信区间为 0.375 至 0.413。两者均值差为 0.259，说明模型分数能区分这两类区域；原文给出的区间是各自均值的 95% 置信区间，对应均值差时需另算，而且这种区域汇总只说明区域层面区分，事件边界定位仍需单独测量。

#### 离线表与在线结论

下表比较冻结 B0 上的离线奖励引导。源矩阵以连续行列出，正文按列序说明为：方法、SongEval 自动分数、相对 B0 的分数变化、SongEval 胜出百分比、对 B0 的主观 A/B 胜、负、平百分比，三者之和为 100%。

| B0 | 3.882 | — | — | — |
| --- | --- | --- | --- | --- |
| Best-of-4 (wT ) | 3.903 | +0.021 | 56.0% | 24.14/54.74/21.12 |
| SBR-mean (Stage-I MusicGo) | 3.827 | −0.056 | 46.0% | 66.67/25.00/8.33 |
| SBR-mean (Stage-II MusicGo) | 3.872 | −0.011 | 48.0% | 55.74/24.68/19.57 |

B0 的 SongEval 为 3.882。按整曲终点分数做 Best-of-4 后升到 3.903，变化 +0.021，但主观胜、负、平为 24.14%、54.74%、21.12%，负率高于胜率。两种 SBR-mean 前缀重打分反而让 SongEval 下降：阶段一为 3.827、变化 −0.056，阶段二为 3.872、变化 −0.011；主观胜率却分别为 66.67% 与 55.74%，都高于各自负率。这里自动分数与听测方向分别变化，两者需要并列解读；结果只支持该测试设置下的前缀重打分，序列级选择与自动分数整体提升的关系需按表内方向理解。该离线主观比较以原文汇总值呈现，置信区间和听者数留待后续材料。

在线更新结果同样随阶段与片段长度变化；过程监督与结果监督的胜负取决于配置。原文报告 Token DPO 在该设置下 SongEval 为 3.621，低于 B0 的 3.882；部分 Process GRPO 与 PassGRPO 配置改善人工偏好，阶段二奖励和片段级更新同样随配置变化。许多在线配置报告自动分或 SongEval 胜出率；人工听感结论限于有人工 A/B 数据的比较，具体受控人工比较和分母口径在下一节展开。

### 受控消融、统计口径与代价不匹配

#### 消融条件与三种分母

消融需要区分监督项、更新时机和续写选择规则。时序差分消融只移除该项，其他训练目标与下游生成设置保持原样；更新时机消融把 PassGRPO 的片段级更新推迟到整首歌采样完后，但两个版本都用同一冻结阶段二 MusicGo，并共享 1,195 条提示、组大小 4、片段长度 400、温度 0.9、每步只保留概率最高的 50 个候选、\(\varepsilon=0.15\)、\(\tau=0.4\)、学习率 \(5\times10^{-7}\)、1 个训练轮次以及内部 KL 权重 0.08、终局 KL 权重 0.02。

下表只抽取三组与人工听测有关的比例，便于核对分母口径；它们都来自正文逐句结果，百分号随数值写在同一格。第一、二行剔除平局，第三行把平局计入全部分母，因此三行采用不同分母，比较时需分别读取统计口径。

| 比较（B 相对 A） | 统计口径 | 报告值与按听者聚类 95% 置信区间 |
| --- | --- | --- |
| MusicGo（含 TD）相对 MusicGo（去除 TD） | 非平局偏好率 | 61.59%（52.87% 至 69.33%） |
| 完整 PassGRPO 相对延后更新 PassGRPO | 非平局偏好率 | 62.42%（56.08% 至 68.63%） |
| Stage-II PassGRPO 相对 Stage-II Process GRPO（L=400） | 全部判断胜率，平局计入分母 | 66.48%（61.93% 至 71.02%） |

时序差分一行在 192 次听测判断中为 93 胜、58 负、41 平，非平局偏好率是 93 除以 93 与 58 之和，即 61.59%；按听者聚类和按曲目聚类的 95% 置信区间分别为 52.87% 至 69.33% 与 54.93% 至 67.74%。这支持该配置下保留时序差分项的贡献；相较常规平滑或贝尔曼式学习的排序仍留待后续对照。

完整 PassGRPO 对延后更新版本的一行有 192 次判断、8 位听者、24 首曲目，计数为 93 胜、56 负、43 平，非平局偏好率 62.42%，按听者和曲目聚类区间为 56.08% 至 68.63% 与 54.48% 至 70.00%。该对照保持续写选择规则不变，支持在测试配置中即时更新片段；结论范围限于该受控配置，其他时间信用分配方法另需对照。

PassGRPO 对 Process GRPO（\(L=400\)，阶段二）的一行有 352 次判断、16 位听者、24 首曲目，计数为 234 胜、94 负、24 平。把平局保留在分母后全部判断胜率是 66.48%，按听者和曲目聚类的 95% 区间分别为 61.93% 至 71.02% 与 61.65% 至 71.02%；非平局口径会给出另一个更大的比例，三行需按各自分母读取。

#### 成本、个性化与混合结果

计算量配平有限：完整 PassGRPO 与延后更新版分别执行 22,791 和 22,386 次优化器更新，相差约 1.8%，所以更新时机比较控制了流程顺序，算力配平仍有限。Process GRPO 对应训练只执行 1,195 次优化器更新，故它与 PassGRPO 的比较体现整体框架差异，等预算结论另需实验；采用相同 MusicGo 奖励的近端策略优化加广义优势估计（PPO+GAE）仍待测试，原文将时间信用分配优势的表述限定在已测方法。

个性化结果也给出反例：池化模型在 60 首留出集上报告终点标签准确率 65%，单标注者检查点在各自留出集上为 80%，三份留出集各不相同，80% 与 65% 对应不同评估集合，需按各自留出集读取。听测上，标注者 A 的个性化引导相对 B0 为 33.33% 胜、41.67% 负、25.00% 平；相对池化模型时，A 的胜、负均为 50.00%，B 的胜、负均为 41.67%，两项的胜负率相等，净胜为零。

### 局部重写、奖励代理偏差与复现边界

#### 局部重写的两套协议

局部重写绕开整曲重采样。MusPR-RewriteEval 先在冻结 B0 生成的歌曲中，用阶段二 MusicGo 找平均分最低的 400 个码元窗口（约 16 秒），并在两侧保留 200 码元边界。Continue-SFT 从窗口起点向右续写，生成覆盖余下时长，原后缀由新续写替换，候选按终点胜率 \(w_T\) 排序；Cloze-SFT 则用填空式中间修复，在冻结的前缀与后缀之间生成 25 至 100 个码元（约 1 至 4 秒）的缺失段，候选按修复段后第一个位置的连接胜率排序。

Cloze-SFT 的输入顺序是提示、起始标记、前缀、开始填空标记、后缀、中间标记、待填中间段、终止标记；虽然后缀在待填段之前被模型看见，模型仍由因果解码器按这个重排后的顺序预测中间段，计算保持单向。两套重写协议基线不同，结果按协议分别列出。

#### 重写结果与代理偏差

在 \(K=4\) 候选中，Continue-SFT 把终点胜率从 0.596 提到 0.680，连接胜率从 0.568 到 0.586，奖励模型胜出比例为 72.0%；独立听测 24 首、6 位听者、每次比较 144 次判断，相对原始音频人工胜率为 58.33%，相对 Cloze-SFT 为 54.86%，SongEval 自动分数却从 3.642 降到 3.606。原表为连接胜率列出的增量是 +0.005，而按展示的 0.586 与 0.568 计算相差 0.018；这里按原文保留两项并标明差值。Cloze-SFT 把连接胜率从 0.568 提到 0.630、奖励模型胜出比例为 80.0%，但终点胜率为 0.593、相对原始略降 0.003，人工对原始的胜、负、平为 36.11%、34.03%、29.86%，胜率与负率接近，听感优势有限。

另一套码元拼接协议采用阶段二 MusicGo 的新原始基线，连接胜率 0.484、终点 0.536。前缀填充的拼接协议把连接胜率提到 0.585、原表列出增量 +0.101、奖励模型胜出 86.0%，高于按连接胜率排序的中间填空版本 0.556 与 72.0%；这两项仅报告奖励与自动指标，独立人工听测与接缝听感留待后续验证。

这些结果同时说明奖励模型分数只是代理：Cloze-SFT 的奖励模型胜出 80.0%，人工胜出却只有 36.11%；Continue-SFT 的自动 SongEval 下降，人工对原始却胜出 58.33%。因此局部重写按具体协议和评价对象报告，奖励分数、自动分数与人工听测各自承担不同评价角色，结论按对应指标分别读取。论文把码元拼接变体的听感偏好和单独编辑接缝质量列为后续验证项。

#### 复现边界与证据结论

复现前提分为数据、代码权重和运行环境三件事。原文披露范围集中在数据规模、监督定义、模型结构、训练目标和评测协议；原始波形采样率、码率、在线训练 GPU 型号与数量、推理显存、RTF、首包时延以及阶段二亮点下界系数 \(\alpha'\) 的数值在原文中留空。作者表示模型与评测基准将公开并提供音频样例；本次材料确认 arXiv 第三方链接可达，代码仓库、权重文件与数据下载的当前状态需另行核实，公开承诺与当前可运行版本分属两件事。取得音频样例入口后，应在同一提示下成对比较 B0 与对应策略版本，听感判断以实际试听为准。

结论应落在受控证据上：区域级分数能区分亮点与退化，在所选听测中时序差分正则和即时片段更新有增益；离线前缀重打分、真实局部重写和个性化只在部分配置有效，并且与自动分数或奖励代理存在方向差异。现有比较将结论限定在监督粒度和更新时机的受控研究；通用时间信用分配优势、实时部署、长时流式缓存以及与近端策略优化等方法的等算力对照属于后续问题。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频离散码本大小为 32,768，码本帧率 25 Hz，即每秒 25 个音频码元，每个码元间隔 40 ms；最大上下文 10,000 个码元。原始波形采样率、编解码码率、前瞻窗口、流式延迟、RTF 与显存原文未披露。
- **训练与评测数据**：MusPR 含 36,098 首带二值质量标签曲目，其中 1,274 条有人工细粒度时间标注，来自 16 位听者，平均覆盖率约 90%；MusPR-S2-Eval 有 60 首用于留出评估，另有整曲与重写子集；重写监督微调使用 14,700 首训练曲目和 300 首验证曲目，按 98/2 划分。
- **算力与训练耗时**：原文未披露 B0 预训练、MusicGo 两阶段训练和在线策略优化的 GPU 型号、数量与耗时；Continue-SFT 与 Cloze-SFT 各在 4 块 GPU 上做分布式数据并行，型号未披露，优化步数分别为 18,375 与 88,200。
- **核心超参数与配置**：B0 为 1B 参数解码器，隐藏维度 1,536、18 层、16 个注意力头与 8 个键值头、前馈维度 6,144，最大上下文 10,000，音频码本 32,768、帧率 25 Hz；默认解码温度 0.8、歌词分类器自由引导系数 1.3。MusicGo 阶段一对齐权重 7.0、软上界权重 0.55、成对权重 4.0、分类权重 0.15、形状权重 3.2、时序差分权重 0.05、价值头权重 0.3，间隔 0.12、α=0.22、折扣 0.95。PassGRPO 受控消融用组大小 4、片段长度 400、ε=0.15、τ=0.4、学习率 0.0000005、内部 KL 权重 0.08、终局 KL 权重 0.02，采样温度 0.9 且每步仅保留概率最高的 50 个候选；重写微调用 AdamW、学习率 0.00002、每卡批大小 1、梯度范数裁剪 1.0。阶段二 α′ 原文未给出。
- **推理速度与部署开销**：原文未披露 RTF、首包时延、显存和单条推理耗时；受控在线配置每轮按片段长度采样 4 条候选并在片段边界更新策略；完整 PassGRPO 与延后更新版本分别执行 22,791 和 22,386 次优化器更新，Process GRPO 对应训练为 1,195 次。B0 名义参数量为 1B。
- **开源产物与协议状态**：原文称模型与评测基准将公开，并提供音频样例入口；原文未提供可确认的作者代码仓库、权重文件或数据下载地址，不能认定当前已经开源或可直接运行。
- **附录与补充材料要点**：所给附录补充了 B0 结构与预训练、Continue-SFT 与 Cloze-SFT 的训练和推理协议、MusicGo 阶段一超参、人工标注界面与事件聚类规则、PassGRPO 算法流程和客观指标定义；未给出原始波形采样率、码率、在线训练硬件型号、推理显存、实时延迟、阶段二 α′ 数值及逐标注者归一化参数。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.41009v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将整曲结果奖励改写为因果前缀胜率轨迹，并以 Stage-I 合成退化包络和 Stage-II 人工高亮/退化时间标注两阶段训练。

- 核心优势：在 60 首内部留出集上，人工高亮区均值为 0.655、退化区为 0.396，差值 0.259，并报告各自 95% 区间，支持区域级区分。

- 核心优势：192 次 TD 消融的非平局偏好率为 61.59%，352 次 PassGRPO 对 Process 的直接听测胜率为 66.48%，并给出聚类 bootstrap 区间。

- 主要短板：结果并非全指标领先：Stage-II PassGRPO（L=400）的 SongEval 3.871 低于 B0 的 3.882，Process GRPO（L=600, Stage-II）的 3.927 无对应人工听测，且 Process 与 PassGRPO 非等预算。

- 主要短板：未给真实推理时延、吞吐或显存实测，只用 22,791 对 1,195 等优化器步数描述成本，且仅内部 MusPR 配置，无法支撑部署效率和广泛泛化。

- 主要短板：原论文表 6（本页未复现该表）存在展示值与差值不一致：Continue-SFT 的 Join WR 0.586 相对原曲 0.568 却报告 ΔJoin +0.005，FIM 行 SongEval 3.648 相对 3.668 却报告 -0.001，原文未解释；个性化留出集不同且部分主听测规模较小。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
