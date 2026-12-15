---
title: "I Guess That's Why They Call It The Blues: Causal Analysis for Audio Classifiers"
date: 2026-12-15
draft: false
description: "音频分类器常凭极小频带做判定，FreqReX 以黑盒因果责任拆出充分、必要与完整频点，并以改 1 个频点 58% 翻转与改 5 个频点 78% 翻转证明操控力，代价是改动多为浮点层且大窗口与整数回写时失效。"
tags: ["对抗攻击构造", "时频分析", "音频分类", "语音情感识别"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "因果拆解音频分类器：充分、必要与完整频点"
paper_digest_original_title: "I Guess That's Why They Call It The Blues: Causal Analysis for Audio Classifiers"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3832554"
paper_digest_workbench_source_sha256: "b5756db55118f4ddf7dd0b36b4f1860d7c8cf10d77b3c74a67eb1005943796c2"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3832554"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2601.16675v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频分类"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "音频分类器常凭极小频带做判定，FreqReX 以黑盒因果责任拆出充分、必要与完整频点，并以改 1 个频点 58% 翻转与改 5 个频点 78% 翻转证明操控力，代价是改动多为浮点层且大窗口与整数回写时失效。"
paper_digest_reader_sections: [{"heading":"分类器为何只用极小频带就能判定流派","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FreqReX 如何把 30 秒音频拆成充分、必要与完整三部分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"责任排序、推土机距离与链长如何决定停机","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"极小频带与单频改动为何能翻转判定","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"叠加、单频与短时傅里叶变换改动的成功与失败","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、听感缺失与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["King’s College London"],"name":"David A Kelly"},{"affiliations":["King’s College London"],"name":"Hana Chockler"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"5f0cac26dd0b424ba1d8ceb7cfd1f0131e3bd119e055f148f67894e4a7dc8a32","url":"/audio-research-portal/client/papers/2026-12-15/conference-1e74ad83ef77832399cf9081/citation.bib"},"citation.json":{"sha256":"95e03087564e30ac0572315043daa207df610b45d65c99594d11b5685375d90b","url":"/audio-research-portal/client/papers/2026-12-15/conference-1e74ad83ef77832399cf9081/citation.json"},"citation.ris":{"sha256":"5b73e979a7b1db4ef581166c445b47118966de27197f72d20729b3818dc9f7c2","url":"/audio-research-portal/client/papers/2026-12-15/conference-1e74ad83ef77832399cf9081/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"be17749ccf1983a46c437cc32d9d8dd2a799728f711c73cf2c3e23ddf82db0c6","url":"/audio-research-portal/client/papers/2026-12-15/conference-1e74ad83ef77832399cf9081/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3832554"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3832554"
paper_digest_conference_doi: "10.1145/3767308.3832554"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3832554"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2601.16675v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "feb629e96806f51ca4d34dd21de802af599f467b626ed2ef1237fb5e1b371033"
paper_digest_api_reader_plan_sha256: "d88beb6beaa61d6d52e6dfcc77a85aa2cc09e1abcc5dc9aab90b28f68916cf95"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5e01a2143455244ad46822679b91495ae0d71c79a664cc128f6741feeb6c2896"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3c63ba56dd31a747631de899c15324b2513805cf849d738461d272e4cc851645"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1ccf6aed9d518c740cbb0e28e37ce07c8a87bdace976e3ef2866e8319f5f6138"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0d6f9294f5e5ff153b19046a0f3a6e39de63a2b2be889063f2ce1737b598d02d"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"method","id":"method.time-frequency","label":"时频分析"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "时频分析"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 因果拆解音频分类器：充分、必要与完整频点

> 英文题目：*I Guess That's Why They Call It The Blues: Causal Analysis for Audio Classifiers*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3832554`
> DOI：`10.1145/3767308.3832554`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3832554) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.16675v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- David A Kelly：King’s College London
- Hana Chockler：King’s College London

## 📌 核心摘要

**问题与瓶颈：** 音乐内容分析中流派识别以 30 秒 wav 为输入，输出 blues、disco 等 10 类标签，现有大模型常依赖非音乐相关的虚假关联做决策。论文以 19 世纪 Clever Hans 马为喻，指出模型只是在读提问者暗示而非理解音乐，现有遮挡或失真只能证明模型失效，却无法定位信号中究竟哪部分频率被使用。困难在于真实乐器泛音列存在物理因果关联，而数字信号允许独立干预，需在完全黑盒条件下找到最小充分依据并证明其可操控性。

**核心思路与方法架构：** 与最接近的图像 ReX 基线相比，FreqReX 保留基于实际因果（actual causality）责任排序加贪心构造的思想，将干预对象从像素遮挡改为傅里叶频谱中频率分量的直接移除。对一条 GTZAN 30 秒 blues 样本，方法先求傅里叶变换 F 得到约 240,000 个频率点，按分区数 p 组合查询黑盒模型，估计每个频率的充分责任为 \(1/|S|\) 并形成责任图。再按责任从高到低逐个累加 \(bf\) 并经逆变换 \(F^{-1}(bf)\) 查询，当 top-1 预测 \(N(F^{-1}(bf))\) 与原类别 \(N(x)\) 一致且满足链长不小于 5 次稳定及置信度不低于 0.5 倍原分时记为充分子集。继续累加至同时满足自身充分且移除后变类，并微调至类别加分数 \(NR\) 与原分在 2 位小数一致，分别得到必要子集与完整子集，全程模型权重冻结仅做推理调用，短时傅里叶变换（Short-Time Fourier Transform，STFT）则将 F 频 bins 就近匹配到帧级 bins 以实现更细粒度干预。

**关键实验与核心代价：** 论文摘要与引言汇总报告只改 1 个频率即变类成功率为 58%，改 5 个频率时为 78%，经 STFT 细调后以更小改动在 62% 输入上变类成功，三者原文未明确分母划分，不直接等同某表某行全量威胁率，分模型细化见 Table 3 与 Table 4。在 GTZAN 正确分类子集、攻击成功率（越高越好 ↑）指标下，Whisper 为 0.82，AST 为 0.48，前者高于后者。换到 1 个频率即成功占比（↑）指标下，DistilHuBERT 1 为 0.58，AST 为 0.18，前者高于后者。在 RAVDESS 正确分类音频、同一预算下，Wav2Vec2 攻击成功率为 0.99，其中 1 个频率即成功占比为 0.79，正文明确该 0.79 为成功攻击子集占比。换到同成功率下比较 1 个频率占比（↑）指标时，Whisper 同为 0.99 但 1 个频率占比仅为 0.09，低于 Wav2Vec2 的 0.79。代价侧完整集平均需将必要集分数平移 0.23，原文记 σ = 0.17，且叠加态音频经描述已不具音乐感，全文无人工主观听测与神经代理指标对比。

**适用边界与深读导览：** 结论成立依赖信号周期性使 F 与 FT 良定义、数据层面因果独立假设成立、黑盒可任意改输入观输出，且 GTZAN 本身含标注争议而 RAVDESS 仅为单声源独唱，wav 整数量化回映射可能抹除浮点小扰动而 numpy 数组直送则可保留攻击效果。未覆盖多声源混叠、实时流式约束与终端回放可听性验证，论文未提供可核对的人工听测人数与置信区间。深读可沿责任峰分布是否跨架构一致、必要频率计数与逆分类归属，以及 country 与 disco 为何需更大充分占比展开核查。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ReX-XAI/ReX> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 分类器为何只用极小频带就能判定流派

#### 任务背景与因果目标

音乐内容分析常把流派识别当作分类任务，推荐系统会据此组织曲库。近年大型模型在该任务上精度可观，却常依赖与音乐无关的线索做判定。原文以十九世纪名马巧汉斯作比，马看似会算术实则在读提问者的暗示，遮住或扭曲信号能让马失蹄，却说不清马到底用了哪一段信号。本文要回答的正是后者，即把一条音频中决定模型判定的频带找出来，而不只是证明模型容易被迷惑。训练目标是最小化损失，推理方向是给定音频给出类别，本文不做任何训练，只在推理侧做黑盒探查，除改输入看输出外不触碰模型内部。

#### 三类集合与分工搭配

为此原文给出三类集合定义。充分子集 \(S\) 是 \(F(x)\) 的子集，经 \(F^{-1}\) 重建回时域后仍得原首位类别 \(N(x)\)，且为最小，即去掉任一频点即不再充分。必要子集 \(N\) 在充分之外还要求从原谱中删去它后类别改变，即 \(N(F^{-1}(F(x) \setminus N)) \neq N(x)\)。完整子集 \(C\) 在必要之上再要求分数相等，即 \(N_{R}(F^{-1}(C)) = N_{R}(x)\)，原文只比到 2 位小数。\(N(\cdot)\) 取类别字符串，\(N_{R}(\cdot)\) 取类别加实数分数，结果都回送分类器做相等或不等判定。

三者分工在于充分管存在，必要管去除后的变化，完整管分数回齐。搭配原因是单有充分只能说明最小可接受输入，加入必要才能说明删去后的转向，再加入完整才能对齐置信度。新增作用是为后续单频改动提供可操作的排序与起点，检索按责任挑频点，融合看叠加后类别是否翻转，两者不可混淆。责任定义为最小充分子集中频点的倒数，即 \(1 / |S|\)，无此子集则记为 0，极端取值对应孤立关键频点与完全无关频点。

#### 频域假设与执行过程

分析放在频域而非时域，默认信号周期且傅里叶变换与短时傅里叶变换良定义。方法沿用实际因果的责任思想，假设频点间因果独立，即允许单独干预一个频点而不必向其他频点传播，但不假设统计独立。现实中乐器的泛音列确由基频与共鸣体因果关联，数字信号却可做现实中不可能的删除式干预。与图像遮挡需填掩码值不同，音频删频点即中性操作，原文认为这降低了偏离分布的风险。一步运算是把当前累加集经逆变换重建波形，再送分类器比对首位类别是否相等。

执行按划分排序与贪心累加推进，先把频谱分成若干份并组合查询以估计责任，再按责任从高到低逐个累加频点，每次重建并比对首位类别，做法源于图像领域工具对像素集的划分排序思想，只是把填掩码改为删频点。分布差异以推土机距离衡量最小变换代价，差异足够小且稳定才跳出外层，划分份数与迭代轮数的具体取值原文未完全披露。

评测覆盖两类任务，流派任务用流派数据集，含 1000 个波形文件，每文件 30 秒，共 10 类，情感任务用演唱集，含 1014 个波形文件，来自 24 位演唱者，共 8 类。模型取 HuggingFace 平台公开的 5 个流派模型与 3 个情感模型，流派侧含 DistilHuBERT 1、DistilHuBERT 2、AST、Whisper 与 Wav2Vec2，均为大型音频模型的微调版本。输出均可试听，但本文以改动大小为质量代理，未做正式人工听测。

### FreqReX 如何把 30 秒音频拆成充分、必要与完整三部分

相对图像工具 ReX，FreqReX 保留按责任排序再贪心累加的主干，替换的是干预对象与停机条件。ReX 在像素上用掩码值隐藏，FreqReX 在 \(F(x)\) 上直接删除频点。停机不再以首次命中目标分类为准，而是引入推土机距离的稳定判据与链长判据，并要求置信度达到原分数的 0.5 倍及以上。信号规格上原文未披露采样率、帧移与通道数，只给出总频点规模与 0–8,000 Hz 的展示范围，维度缺失处不做推算。

下面以一条被判为布鲁斯的 30 秒音频为例，跟随六个子图走完从原波形到责任谱再到 3 路重建的完整链路。先看时域与频域的对应，再看橙色、黄色与红色竖带的分工，最后看重建波形幅度数量级的变化，为后文算法的排序累加与相等判定建立直观对应。该示例贯穿最小充分、移除翻转与调分完整三层，读懂后可直接对照停机条件。

[![原论文 Figure 1：An example of FreqReX output. (a) shows the original signal, classified as ‘blues’.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c6f237af4605/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c6f237af4605/figure-1.png)

*论文图 1：单条布鲁斯音频的三路拆解示例：原波形、责任谱、频带划分与重建的充分、必要及完整信号（原论文 Figure 1）。*

子图甲为时域原波形，横轴 0–30 秒，纵轴约 -0.5–0.5，波形密集。子图乙为责任谱，横轴 0–8,000 Hz，纵轴为 \(10^{-6}\) 量级，在 200 Hz 附近出现最高尖峰，在约 1,600 Hz 处有次峰，其余频段接近零。子图丙蓝色为频谱幅度，橙色竖带为充分频带并集中在 500 Hz 以下，黄色在约 1,600 Hz 处叠加为必要，红色在约 5,800 Hz 处为补齐原始分数所需。子图丁为充分重建，纵轴仅 -0.05–0.05，原文称其为模型仍判布鲁斯的最小下限。子图戊为必要重建，纵轴回到 -0.5–0.5，原文报告将其从子图甲中移除后类别变为嘻哈。子图己为完整重建，纵轴 -0.02–0.02，将子图戊的分数向下调回原分数。

端到端以 30 秒整文件为贯穿样本。输入时域波形经 \(F\) 得复数谱 \(y_{f} = F(x)\)，规模约 240,000 个频点。算法将其划分为 \(p\) 份，多次组合查询黑盒模型得责任分布 \(R_{g}\)，再按 \(R_{g}\) 从大到小排序逐个并入候选集 \(b_{f}\)。每并入一批即经 \(F^{-1}\) 重建回时域并查询 \(N(\cdot)\) 与 \(N_{R}(\cdot)\)，若 \(N(F^{-1}(b_{f})) = N(x)\) 则记充分，若同时 \(N(F^{-1}(y_{f} \setminus b_{f})) \neq N(x)\) 则记必要，若 \(N_{R}(b_{f}) = N_{R}(x)\) 则记完整。原文未披露 \(p\) 取值与各分支维度，故 1 秒切片对应的频点数不做换算。

### 责任排序、推土机距离与链长如何决定停机

#### 责任排序与稳定停机

充分责任定义为 \(1 / |S|\)，其中 \(S\) 为包含该频点 \(s\) 的最小充分子集，若不存在则责任为 0。\(S\)、\(N\)、\(C\) 均为频点集合类型，\(s\) 为单个频点，\(|S|\) 为集合大小即正整数，责任值为零到一之间的实数。计算时先把 \(y_{f}\) 划为 \(p\) 份并组合查询，再对非零责任频带递归细化。排序结果 \(O\) 决定累加顺序，责任高者先入 \(b_{f}\)，其输出驱动后续相等判定与黑盒验证，不涉及梯度更新。一步运算是取当前累加集逆变换重建后送分类器，比较首位类别是否与原类别相等。

稳定停机有两层。外层在每次迭代后算推土机距离，若 \(D(R_{i}, R_{g}) \leq \epsilon\) 则跳出主循环，否则把 \(R_{i}\) 并入 \(R_{g}\) 继续。推土机距离衡量把一个分布搬成另一个的最小代价，形状越像值越小。内层要求分类在最后循环中连续保持不变达到链长，原文取链长最小值 5，且分数达到原分数的 0.5 倍及以上才算命中，避免非单调分类器因新增证据反复横跳而早停。阈值比较符含小于等于与大于等于，相等时按命中与跳出处理，复现时须原样保留。

#### 两轮改动搜索

找到 3 路集合后，算法 2 按责任从大到小取充分频点并施加突变。先用最大允许突变 \(\delta_{m} = max(\Delta)\) 改前 \(n\) 个频点，若 \(N(F^{-1}(y_{f})) \neq N(x)\) 则跳出并锁定 \(n\)，否则 \(n\) 加一继续，最多耗尽预算或频带。锁定 \(n\) 后再从小到大遍历 \(\Delta\) 以最小化 \(\delta\)，命中即返回重建信号 \(x^{\prime}\)、数量 \(n\) 与强度 \(\delta\)，否则返回空集与无穷大。\(n\) 为非负整数，\(\delta\) 为实数，均直接决定改动成本。检索是按责任排序挑频点，融合是把多个频点改动叠加后看类别是否翻转，两者方向不同不可混淆。

算法 3 把频域改动搬到短时域以求更小可闻性。它从算法 2 的 \(F\) 与 \(\delta\) 出发，把 \(F\) 中的频格按最近原则映射到 \(Z_{xx} = F_{T}(x, w)\) 的频格得 \(F^{\prime}\)，该映射一般信息有损，多对一不可避免。再按 \(F^{\prime}\) 幅度对 \(Z_{xx}\) 的各帧排序，依次施加同一 \(\delta\)，一旦 \(N(F_{T}^{-1}(Z_{xx})) \neq N(x)\) 即返回帧数与重建波形，否则换帧继续。若本轮窗口 \(w\) 未在预算内命中，则增大 \(w\) 再跑一轮，原文取多档窗口并在失败时增大。短时检索与频域融合分开计数，窗口变化与帧数变化同变时不作单项归因。

### 极小频带与单频改动为何能翻转判定

#### 评测口径与公平性前提

评测先讲公平性。流派用 GTZAN 数据集的正确分类音频，情感用 RAVDESS 数据集的正确分类音频，错误分类不计入充分与攻击统计。模型为 5 个流派模型与 3 个情感模型，均为大基线音频模型的微调版本，本文不训练权重，只做黑盒前向查询，不做反向传播或扩散式反向采样。运行在 NVIDIA A40 GPU 上，链长最小值取 5，最小可接受置信度为原分数的 0.5 倍，完整分数只比到 2 位小数。资源预算统一为 1,000 个可改频点，允许突变为幅度偏移，短时窗口取多档。短时攻击只在算法 2 已成功子集上继续，以省算力。指标只有 top-1 类别与攻击成功率，无人工听测与神经代理分数。

#### 充分占比与责任分布

Table 1 报告按模型按流派取平均的充分占比，表头单位为 %，数据格为裸数，平均口径是同模型同流派内多样本平均，不是跨流派宏平均，也不是单样本合并。布鲁斯、古典与嘻哈所需比例显著偏小，乡村与迪斯科偏大，且跨模型一致。例如 Whisper 在 blues 列为 0.26，在 classical 列为 0.20，在 hiphop 列为 1.14，而在 country 列为 10.38，在 disco 列达 41.23。DistilHuBERT 1 在 hiphop 列仅 0.30，在 rock 列达 40.39。

其余模型同样呈现两极。AST 在 classical 列为 0.37，在 rock 列为 21.90。Wav2Vec2 在 classical 列为 0.11，在 rock 列为 27.19。DistilHuBERT 2 在 hiphop 列为 0.11，在 disco 列为 21.45。总体而言多数格值远小于 10，仅乡村、迪斯科与摇滚部分格值超过 20，说明模型常凭极小频带即做判定。

下表把正文中分散的预算与成功率语句收拢为两列，成功率一列量纲为 %，与原文同格写法一致。改动口径一列的数字为频点数，不带 %，与原文语句一致。该表不复刻原文 Table 1，只汇总攻击规模，便于一次性核对预算极小与成功率极高的反差。

| 改动口径 | 原文报告的成功率 |
| --- | --- |
| 改 1 个频点 | 58% |
| 改 5 个频点 | 78% |
| 短时傅里叶变换下更小改动 | 62% |
| 嗓音数据在预算内改分类 | 99% |
| 成功攻击中仅需改 1 个频点 | 79% |
| 1000 个频点占总空间比例 | 0.4% |

该表把预算极小与成功率极高的反差收拢在一处。允许改动仅 1,000 个频点，占总空间 0.4%，却能在嗓音上 99% 翻转且近八成仅需 1 个频点。流派上改 1 个频点即有 58% 翻转，改 5 个频点升至 78%，短时域更小改动仍有 62%。这组联合差异说明责任定位准确而模型脆弱，但均为前向试探结果，不是检索最相似样本或多特征融合。

【教学例子】按原文算一步预算占比。分子为允许改动上限 1,000 个频点，类型为非负整数，分母为流派音频总空间约 240,000 个频点，类型为正整数，两者相除得 0.004166…，化为百分数约 0.4%，与原文报告一致。该比值的结果去向是证明预算仅占 0.4%，为后文 58% 与 78% 的高翻转率提供分母参照。计算中分子分母均为频点计数，不涉及时长或采样率换算，原文亦未披露采样率。

为判断不同架构是否学到相同频带偏好，先看 10 个流派下 5 条责任曲线的平均形态。该平均是在同流派同模型内对多条样本曲线取平均，不是跨流派混算的宏平均，也不是单样本合并。峰高为无量纲相对值，峰位比峰高更值得关注。再结合充分占比表判断信息量差异，避免把峰高绝对值当作跨模型可比的物理量。

[![原论文 Figure 2：Average softmax of responsibility across 5 models on the GTZAN dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c6f237af4605/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c6f237af4605/figure-2.png)

*论文图 2：五个模型在十个流派上的平均责任分布对比：同流派峰形相近，乡村与迪斯科明显偏离（原论文 Figure 2）。*

在 blues 子图中蓝色 DistilHuBERT 1 与橙色 DistilHuBERT 2 曲线在 500 Hz 以下形成重合尖峰，其余频段接近基线。在 country 子图中粉色 Whisper 曲线在约 2,400 Hz 处出现孤立高峰，且整体基线抬高。在 disco 子图中蓝色曲线在约 6,500 Hz 处出现窄峰。在 rock 子图中粉色 Whisper 曲线在约 3,500 Hz 处出现高峰。在 metal 子图中橙色曲线在约 2,800 Hz 处成簇，在 pop 子图中蓝色曲线在约 1,000 Hz 处出现双峰。country 与 disco 的整体形态彼此相近但区别于其余 8 个流派，原文称二者为明显离群且原因不明。

#### 逆分类与完整分数的代价

删去充分必要信号后多可再查逆分类，行为按架构分化。DistilHuBERT 1 把剩余信号判为嘻哈 409 次，DistilHuBERT 2 仅 280 次，同底座微调仍不相同。Whisper 与 Wav2Vec2 的逆分类以古典为主，AST 则分布较均匀。完整信号把必要分数调回原分数，平均移动 0.23，标准差 0.17，DistilHuBERT 1 与 DistilHuBERT 2 上调与下调各约 47% 与余量，Wav2Vec2 上调占 75%，AST 平均移动仅 0.1，Whisper 为 0.18。精确匹配很难，原文只比到 2 位小数。

### 叠加、单频与短时傅里叶变换改动的成功与失败

#### 充分叠加的可听性与失败

充分叠加把同类别多个充分信号直接相加，不是检索库中最相似样本，也不是多特征融合，考的是充分信号是否干净且具类别全局性。古典最易合成，99 个正确古典充分信号相加后仍被 AST、Wav2Vec2 与 DistilHuBERT 2 判为古典，成功率在对应格为 1.0。迪斯科最难，Whisper 上叠加成功率为 0.0。原文称合成信号人耳已不像任何流派音乐，精选音频见补充材料，但未做正式人工听测，也无神经代理分数背书。

必要频点的计数分布能进一步区分充分与必要的分工，下面按流派查看 5 条计数曲线的重合与偏离。该计数是在同流派内对正确分类样本的必要频点出现次数累加，不是单样本合并，也不是跨流派宏平均。横轴为频率，单位为 Hz，纵轴为 0–100 的计数，为叠加与单频攻击的难易提供背景。

[![原论文 Figure 3：Frequency counts for necessary frequencies on GTZAN for correctly classified audio.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c6f237af4605/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/c6f237af4605/figure-3.png)

*论文图 3：正确分类音频中必要频点出现次数统计：同流派内多模型曲线轮廓相近，流行乐中架构差异显著（原论文 Figure 3）。*

在 classical 子图中多条曲线在 0–3,000 Hz 维持 50–100 的高计数平台。在 pop 子图中绿色 AST 曲线在中段显著高于同子图其他曲线，构成明显离群，原文亦称 AST 在流行上为离群。在 hiphop 子图中橙色 DistilHuBERT 2 曲线出现平台状高计数段。在 jazz 与 reggae 子图中各曲线随频率升高快速衰减至接近零。同一流派内多模型轮廓相近，跨流派差异大。原文正文另行指出嘻哈、金属与流行中 8,000 Hz 附近的小凸起在部分模型中被视为重要，但该频段通常不被认为含音乐信息。

#### 单频与短时改动的窗口效应

单频攻击允许突变为幅度偏移。流派侧 Whisper 成功率 0.82，但仅 0.25 靠 1 个频点，0.45 靠 5 个频点内。DistilHuBERT 1 成功率 0.79，0.58 靠 1 个频点。AST 最难，成功率仅 0.48，0.18 靠 1 个频点。情感侧 Wav2Vec2 成功率 0.99，其中 0.79 仅需 1 个频点，0.91 在 5 个频点内。情感侧 DistilHuBERT 模型成功率 0.75，情感侧 Whisper 模型成功率 0.99 但仅 0.09 靠 1 个频点，说明难易与任务及底座均有关。

短时攻击只在算法 2 已成功子集上继续，窗口取 256 时成功率最高，流派侧多在 0.91–1.0，情感侧均为 1.0。窗口增至 512 与 1,024 后急跌，流派侧多为 0.0–0.056，情感侧 3 组均为 0.0。原文以 Wav2Vec2 上冷静转悲伤为例，改动仅为幅度微调加约 1.6 秒处小噪声尖峰，人耳几乎不可辨。代价是改动多为浮点层，写回 wav 整数常丢失，只有存为数组经 HuggingFace 流程直传前向函数才鲁棒，需合适接口才具对抗性。

### 假设边界、听感缺失与复现前提

#### 假设边界与复现前提

方法依赖三项假设。信号周期且傅里叶变换与短时变换良定义，频点间因果独立但允许统计相关，完整分数只比到 2 位小数。链长取 5 且分数达原分数 0.5 倍及以上才算命中，若推土机距离 \(\leq \epsilon\) 则跳出外层，若分类在链长内改变则不计命中。这些阈值比较符、单位与相等动作在复现时须原样保留，\(\epsilon\) 与划分份数的具体取值原文未完全披露，不按惯例补充。复现前提是黑盒前向查询加贪心累加，无训练与梯度更新。数据取正确分类子集为分母，成功率是按该分母计算的率，剩余信号的逆分类次数是构成计数，两类分母不同，方向可能相反，不可直接相比。

#### 例外与成对比较

逐组看例外才能避免把合并趋势写成逐组结论。叠加实验中古典类在 AST、Wav2Vec2 与 DistilHuBERT 2 上均为高成功率，而迪斯科类在 Whisper 上为 0.0，即无一叠加成功，同一指标下不同流派结论相反。逆分类计数上，同一划分下 DistilHuBERT 1 判为嘻哈 409 次，DistilHuBERT 2 判为嘻哈 280 次，双方模型名与数值在同一指标下写明，差值随比较对象更换而变化。完整性上 DistilHuBERT 1 与 DistilHuBERT 2 平均偏移均为 0.23，标准差 0.17，上调占比约 47%，而 Wav2Vec2 上调占比达 75%，均值相近但方向分布不同。短时多档窗口下大窗口在情感数据上多为 0.0，须正视而非略去。

#### 改动方式与未验证范围

改动方式分两步，先在傅里叶域按责任从高到低逐个施加振幅改动并以最大改动定出所需频点数，再固定频点数从小到大收紧改动幅度，改动幅度可按振幅标量或延迟时长等自然排序从小到大尝试，短时域则把频点映射到最接近的时频格并按幅值排序逐帧施加同一改动，窗口取大仍未命中才换大一档。资源预算内只动极小比例频谱，改动多为浮点层，写回波形整数常丢失，只有存为数组经 HuggingFace 平台流程直传才鲁棒，需合适接口才具对抗性。

未验证范围明确，无人工听测的 MOS（平均意见分）与成对比较，也无神经代理分数，只有首位类别与成功率。叠加信号人耳已不像音乐，仅在补充材料中定性描述。流派数据集本身的瑕疵原文承认但不处理，方差与置信区间未报告。硬件为 NVIDIA A40 GPU（图形处理器），数量与耗时原文未披露。原文称全部代码、结果、精选音频与可复现材料见补充材料，所给材料未见附录，未来以降虚假特征为目标的有效性本文未验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：GTZAN 每文件 30 秒，总频点约 240,000，示例图横轴 0–8,000 Hz，纵轴按子图为幅度或计数，短时傅里叶变换窗口取 256、512、1,024，原文未披露采样率、帧移、窗函数与通道数
- **训练与评测数据**：GTZAN 含 1,000 个 wav 文件，每文件 30 秒，共 10 类，RAVDESS 含 1,014 个 wav 文件，来自 24 位演唱者，共 8 类，模型为 HuggingFace 公开的 5 个流派模型与 3 个情感模型，均为大基线音频模型的微调版本，本文不训练权重，只用正确分类音频做黑盒分析
- **算力与训练耗时**：全部实验在 NVIDIA A40 GPU 上运行，原文未披露 GPU 数量、显存占用、总耗时与单条时延，只说明推理为黑盒前向查询
- **核心超参数与配置**：划分份数 p 与迭代次数未给具体值，距离阈值记为 ϵ，若 Earth Movers Distance ≤ ϵ 则跳出主循环，链长最小值 5 且分数达原分数 0.5 倍及以上才算命中，完整分数只比到 2 位小数，资源预算 1,000 个可改频点，允许突变为幅度偏移
- **推理速度与部署开销**：原文未披露 RTF、首包延迟、吞吐与显存，推理为黑盒前向查询加贪心累加，无梯度更新，短时攻击在 256 窗口下成功率最高，512 与 1,024 窗口下多组为 0.0
- **开源产物与协议状态**：原文称全部代码、结果、精选音频与可复现材料见补充材料，所给材料未见补充材料目录，正文给出图像工具地址与 HuggingFace 地址，本次检查中两个链接可以打开，但这只说明论文提到了这些地址，不能据此认定作者代码已公开，权重下载与可直接运行系统原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将图像 ReX 的实际因果责任排序与贪心构造迁移到傅里叶频域，以分量移除代替像素遮挡并形式化充分必要完整三分。

- 核心优势：在 GTZAN 正确分类子集上 Whisper 成功率 0.82 高于 AST 的 0.48，DistilHuBERT1 单频占比 0.58 高于 AST 的 0.18，情绪 Wav2Vec2 成功率 0.99 且单频占比 0.79；但 AST 最抗单点且 Whisper 在 disco 叠加成功率为 0.0 的明确负结果并存，不属全面领先。

- 主要短板：宣称改动小到实际不可闻却全文无人工主观听测人数样本量置信区间与盲测协议，仅作者描述且无神经代理指标对比。

- 主要短板：Algorithm1 第 15 至 16 行第二分支在第一分支已判等后不可能成立，且 N(s)应为 N(x)，属笔误影响可实现性。

- 主要短板：Table3 除情绪 Wav2Vec2 明确为成功攻击子集占比外其余行口径不明不换算，Table4 总成功率与 256/512/1024 列换算关系未说明，且全部成功率以正确分类为分母高估全量威胁。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
