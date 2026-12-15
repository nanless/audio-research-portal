---
title: "Equivariant Music Transformer"
date: 2026-12-15
draft: false
description: "标准符号音乐变换器越大越久越不具等变性，等变音乐变换器以双分支自蒸馏同时降低预测损失并保持移位稳健，代价是约翻倍的训练前向与小权重调参。"
tags: ["知识蒸馏", "正则化", "Transformer", "符号音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "等变音乐变换器：以自蒸馏约束学移调移时的共享结构"
paper_digest_original_title: "Equivariant Music Transformer"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-202"
paper_digest_workbench_source_sha256: "eab539f2f3209ddb4875e4aa7a28c2e237a00de0b42e9baeef84dc5afb10cad0"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_202.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1t1ANCRvMQ4H7e2sKI7VD0R55jY_iciW6&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "标准符号音乐变换器越大越久越不具等变性，等变音乐变换器以双分支自蒸馏同时降低预测损失并保持移位稳健，代价是约翻倍的训练前向与小权重调参。"
paper_digest_reader_sections: [{"heading":"人听感不变而标准变换器记忆绝对模式","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支自蒸馏同时约束预测与等变","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"五元组延迟交错与音乐距离感知结构","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"验证损失分属性走势与移位提示听测","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"仅预测训练退化与两种正则的分离对比","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"容量效率增益的假设边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Centre for Digital Music, Queen Mary University of London, United Kingdom"],"name":"Zixun Guo"},{"affiliations":["Centre for Digital Music, Queen Mary University of London, United Kingdom"],"name":"Simon Dixon"}]
paper_digest_abstract_sha256: "1ec8bf54fac5ed571e5a878e6b8764843869033ecbdbe2eccb1961a982309ff8"
paper_digest_sidecars: {"citation.bib":{"sha256":"82a71c8280d904833f1bce4572f3019c6b0424968b920384581cd02e879b5bba","url":"/audio-research-portal/client/papers/2026-12-15/conference-3d058803f09b1c3827619fad/citation.bib"},"citation.json":{"sha256":"73fe4b984e5d01f1eb24af8580f5ec604598dd67add01422feb21a56f5e80893","url":"/audio-research-portal/client/papers/2026-12-15/conference-3d058803f09b1c3827619fad/citation.json"},"citation.ris":{"sha256":"6ffacbabf7a0b5d37d94c75db97ecb252cdce7d4223e425e41740352c9125855","url":"/audio-research-portal/client/papers/2026-12-15/conference-3d058803f09b1c3827619fad/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5cdf4152d6dbe95fed07aee88204f086550edb37f2c03a4aeca87c6737013650","url":"/audio-research-portal/client/papers/2026-12-15/conference-3d058803f09b1c3827619fad/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-202"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_202.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1t1ANCRvMQ4H7e2sKI7VD0R55jY_iciW6&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "602340102956704d031d6ca56581b2445fc7b0bc6f85761065a6a2df69494d03"
paper_digest_api_reader_plan_sha256: "1abacc09ff3b7fc5d6f802c8a9ae27ee6161a030862690d2b045692c410d2368"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9dc401af5aea96be996739d933021ff6b1c7427866a86c838e2cfebf58dc50da"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "01595b517676018ef337b68cdb6f23c00426d7d3fe2db3add5f7f491a8e4ff05"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8f875eb43fed7afdd59d039ed4076a1aff344b9cbd76012c9fa12a19766ad0b5"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8c4dca0795065a3af91349d018b29fddff54f99dea304ac836ecbeb9af1c7c9d"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.regularization","label":"正则化"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "正则化"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 等变音乐变换器：以自蒸馏约束学移调移时的共享结构

> 英文题目：*Equivariant Music Transformer*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-202`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_202.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1t1ANCRvMQ4H7e2sKI7VD0R55jY_iciW6&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[正则化](/audio-research-portal/papers/?concept=method.regularization)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Zixun Guo：Centre for Digital Music, Queen Mary University of London, United Kingdom
- Simon Dixon：Centre for Digital Music, Queen Mary University of London, United Kingdom

## 📌 核心摘要

**问题与瓶颈：** 符号音乐建模的输入是离散音乐事件序列，输出是下一事件的概率分布，理想表示应在整体时移或移调后保持音程关系不变。等变性指输入变换引起输出按对应规律变换的性质，用于刻画这种与人类感知一致的结构保持。论文实测发现标准音乐 Transformer 将时移或移调后的同一乐段映射为互不相关的表示，且随模型增大或训练延长等变性持续下降，说明新增容量被用于记忆绝对位置模式而非共享结构。

**核心思路与方法架构：** 与仅用下一词元预测损失训练的最接近基线相比，等变音乐 Transformer（Equivariant Music Transformer，EMT）保留主干与特征级等变设计，新增一条共享权重的自蒸馏分支与等变正则损失联合优化。沿一条样本看，长度为 Lseq = 1024 的分块内五元组 x = （o， p， d， i， v）分别表示起始时间、音高、时值、乐器与力度，经延迟模式交错与嵌入相加后进入主分支做自回归下一词元预测。为使变换可跨输入输出施加，模型改用绝对起始时间预测并将八度与音级合并为单一音高词表，以延迟模式代替 GRU 解码器并将各属性嵌入相加而非拼接，特征级仍保留基础音乐嵌入 FME 与多维相对注意力 MRA 以编码相对音高与时值。对同一序列施加随机乐段变换 T 得到 T（x），其中音高在 [-12， 12] 半音内取值，时间在 0 至 5 秒内以 0.25 秒为步长取值，送入同一 Transformer 得到分布 pT，再经 `torch.roll` 实现的逆变换 \(T^{-1}\) 加对数几率边界掩码对齐回原空间。训练以交叉熵 LNTP 为主目标，以 KL 散度 Lequiv 度量经停止梯度固定的原分布与逆变换后分布的差异，总目标为 Ltotal = LNTP + λ Lequiv，其中 λ = 0.001，推理时仅用主分支逐词元生成。

**关键实验与核心代价：** 在 LMD clean 同一测试划分的全部属性上，EMT 的下一词元预测损失 LNTP（越低越好 ↓）为 0.847，低于仅用 LNTP 训练的模型 1 的 0.912。在同一划分上，EMT 的等变损失 Lequiv（越低越好 ↓）为 0.049，低于模型 1 的 0.286。在同一评测变换池上，EMT 的 Top-1 匹配准确率（越高越好 ↑）为 0.917，高于外部基线 Anticipatory（S， 100K）的 0.871。在移调提示听测中，EMT 平滑度平均意见分 MOS（越高越好 ↑）从非移调条件的 3.18 ± 1.40 变为移调条件的 2.98 ± 1.43，下降量 ΔMOS 为 0.20。在同一听测条件下 Anticipatory（M）平滑度从 2.68 ± 1.24 变为 2.10 ± 1.09，下降量为 0.58，论文仅报告人工主观 MOS，未报告 UTMOS / DNSMOS 等神经代理指标。主导代价是等变损失需第二遍共享权重前向，论文称训练单步成本约翻倍。

**适用边界与深读导览：** 结论成立前提是符号音乐离散事件表示与训练覆盖的移调和时移分布，超出 [-24， 24] 半音或 0 至 10 秒评测池的极端移位、真实演奏表情与多轨混音场景未经验证。论文注明代码、权重与演示已在线公开，可对照试听移调提示下连贯性保持与基线初期不连贯后恢复的差异。值得深挖的线索是模型级 KL 约束如何与特征级相对编码分工，使容量从记忆绝对模式转向关联移位变体，并在推理不增加成本下保持生成质量。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 人听感不变而标准变换器记忆绝对模式

#### 音乐等变直觉与任务设定

人听音乐时能把移调或移时的片段认作同一段落，原因是音程与时值比例未变，只是绝对音高与起始时刻发生了平移。计算层面把这种直觉表述为等变性：输入经历变换 \(T\)，输出应经历可预测的对应变换 \(T'\)，即满足 \(f(T(x)) = T'(f(x))\)。例如旋律整体上移 2 个半音，输出的音高分布也应整体上移 2 个半音，而不是跳到毫不相关的另一分布。这种约束是符号音乐建模需要的重要归纳偏置。

本文处理的是符号音乐事件序列，每个事件写成五元组 \(x = (o, p, d, i, v)\)，依次表示起始时刻、音高、时值、乐器与力度，并在首尾加入起始与结束标记。任务是自回归预测下一时刻的词元 \(x_{t}\)。作者对标准音乐变换器的测量发现，移时或移调后的等价输入常被映射到彼此远离且互不相关的潜表征位置。随着模型容量增大或训练步数增加，这种等变程度持续下降，说明新增容量更多用于记忆绝对位置的模式，而没有学到不同移位版本共享的结构。

等变等式中输入变换与输出变换分工不同：前者对事件序列施加音高平移与起始时刻平移，后者对输出概率分布施加对应平移。训练目标是让两者对齐，推理方向则是给定提示向后延续生成。主分支以前向预测学习下一词元，辅助分支以自蒸馏把移位输入的输出拉回对应移位前的分布，两者搭配使模型显式感知位移量，而非把移位样本当作互不关联的新样本。

#### 已有偏置与本文切入点

已有路线多在输入层面施加偏置：一是用相对属性替代绝对编码，二是用音乐距离感知的嵌入与多维相对注意力注入相对起始时刻与相对音程，三是把移位样本当作独立样本再算一次预测损失的数据增强。这些做法的训练目标仍是标准的下一词元交叉熵，没有在模型层面约束潜空间满足等变等式。作者假设直接改变损失地形是更强的正则信号，比特征工程更直接，也比把移位样本看作互不关联样本的数据增强更能显式建模移位本身。

为此作者提出等变音乐变换器，同时优化下一词元预测与辅助等变正则，并在相同变换分布与相同计算预算下对比数据增强与特征级等变。研究问题集中在三个方面：辅助损失是互补正则还是引入冲突梯度而损害生成，等变性在训练全程如何演化，以及更大更久训练的模型是否自发涌现等变性。理解这些问题需要分清训练目标与推理方向：训练时以前向预测与分布对齐为目标，推理时则由提示续写生成；也需要分清数据增强与分布融合：前者把移位输入当作独立样本，后者显式对齐移位前后分布并建模位移量。

实验在拉克米迪数据集的子集上展开，消融部分使用干净子集并随机留出 10% 作为测试，其余用于训练。内部对照覆盖仅用预测损失的标准嵌入模型、加入特征级等变的基础模型、相同结构下对移位输入再算预测损失的数据增强分支，以及叠加模型级等变损失的两个变体。外部对照引用 Anticipatory 音乐变换器在不同容量与不同训练步数下的检查点，用以观察等变性是否随容量增大与训练延长自然出现。

客观评价沿两个维度展开：生成能力用验证集上的下一词元预测损失衡量，结构稳健性用等变损失与首位匹配准确率及前五杰卡德相似度衡量，并区分移位属性与未移位属性。主观评价用 MOS 听测比较未移位与移位提示下的平滑度与喜好度，并以两者差值衡量稳健性。上述设计为后文比较模型级正则、数据增强与特征级等变的优劣提供了共同标尺。

数据层面原文给出明确边界：过长或过短文件与极大间隔被滤除，过长指超过 1 小时，过短指短于 5 秒，间隔上限为 60 秒。保留序列按延迟模式拼接为长度为 1024 的定长块，块内起始时刻做相对化并构造注意力掩膜以避免跨轨泄漏。干净子集由此得到约 79,000 条训练序列与 8,700 条测试序列，对应约 8 000 万与 8,900,000 词元，为后文在相同变换分布与相同计算预算下比较提供了共同数据基础。

### 双分支自蒸馏同时约束预测与等变

双分支设计把生成与约束解耦，左支做常规自回归预测，右支把同一序列做乐曲移位后再走一遍共享权重变换器，最后把右支输出逆移位后与左支对齐。这种自蒸馏不引入新参数，只用第二遍前向换取结构约束。下面先看整体数据流，再理解对数几率层面的对齐与梯度截断如何防止坍缩。

[![原论文 Figure 1：The main branch (left) performs next-token prediction; the auxiliary branch (right) self-distills…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-1.png)

*论文图 1：双分支自蒸馏示意：左支预测下一词元，右支移位后共享权重前向再逆移位对齐（原论文 Figure 1）。*

左侧变换器读入 \(x_{0}\) 到 \(x_{t-1}\)，在每一步输出分布 \(p_{1}\) 到 \(p_{t}\)，与真实 \(x_{1}\) 到 \(x_{t}\) 算下一词元预测损失 \(L_{NTP}\)。下方箭头把输入整体加性移位 \(T\) 得到 \(T(x_{0})\) 到 \(T(x_{t-1})\)，送入右侧共享权重变换器得到 \(p^{T}_{1}\) 到 \(p^{T}_{t}\)，再经逆移位 \(T^{-1}\) 拉回原坐标后与左侧经截断梯度 \(sg\) 固定的 \(p_{i}\) 算散度得到 \(L_{equiv}\)。两侧虚线标明共享权重，中间黄色方块标明两个损失，图例解释 \(x\)、\(p\)、\(T\)、\(T^{-1}\) 与 \(sg\) 的含义。

关键在 \(T^{-1}\) 与 \(sg\) 的作用。\(T\) 包含音高加减与时间平移，\(T^{-1}\) 在实现上是对输出对数几率做循环移位并在对数几率边界处掩膜，避免越界词元污染分布。若模型完全等变，\(T^{-1}(p^{T}_{i})\) 应与 \(p_{i}\) 完全重合。左侧加 \(sg\) 使主分支成为稳定的锚点，只让移位分支向当前最优理解靠拢。若两侧都可动，模型可能把两支同时推向平庸的均匀分布来降低散度，\(sg\) 切断了这条捷径。

训练时总目标为 \(L_{total} = L_{NTP} + \lambda L_{equiv}\)，其中 \(\lambda\) 取 0.001，因为散度数值大于预测损失，需小权重以免主导优化。计算 \(L_{equiv}\) 需要第二遍前向，约使每步训练代价翻倍。推理时只用主分支自回归续写，不再走右支与逆移位，这是训练时间方向与生成时单向外推的根本区别：训练用双向对齐学结构，生成只用单向预测做外推。

### 五元组延迟交错与音乐距离感知结构

为让加性移位能在输入输出空间直接施加，作者改造了 Moonbeam 骨干，把相对起始时刻改回绝对起始时刻，把分开的八度与音级合并为单一音高字典，并用延迟交错替代循环解码器，相加而非拼接的嵌入方式保留了每路维度。下面结合 1 秒样例追踪五元组如何进入注意力并延迟输出，再看实质增量与参数边界。

[![原论文 Figure 2：Modified Moonbeam \[9\] architecture (a generative transformer) with delayed inputs and outputs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-2.png)

*论文图 2：改造后生成变换器：五路属性错位相加进入重复块再延迟输出五个属性（原论文 Figure 2）。*

底部 5 路输入错开 5 步进入：\(o_{t-5}\) 经 \(FME_{o}\)，\(p_{t-4}\) 经 \(FME_{p}\)，\(d_{t-3}\) 经 \(FME_{d}\)，\(i_{t-2}\) 经普通嵌入查表，\(v_{t-1}\) 经 \(FME_{v}\)，5 路向量相加后进入 \(N\) 次重复的变换器块。每块内先经均方根归一化进入多维相对注意力，再经残差相加、归一化、前馈加门控与再次残差，最后经归一化与线性加 Softmax 同时吐出错开的 \(o_{t-4}\)、\(p_{t-3}\)、\(d_{t-2}\)、\(i_{t-1}\) 与 \(v_{t}\)。图例标明 \(o\)、\(p\)、\(d\)、\(i\)、\(v\) 的含义，中间斜排色块示意延迟交错的汇合点。

设一段 1 秒多乐器片段被切为若干事件，每个事件仍是 \(x = (o, p, d, i, v)\)，首尾加起始与结束标记后按 \(L_{seq} = 1,024\) 切块并拼接，块内起始时刻相对化并加注意力掩膜防止跨轨泄漏。各属性词表大小与每路嵌入维度原文未披露，隐藏维度为 768 维，中间维度为 2,048 维，层数为 12 层，总可训练参数为 96,000,000 个。相加而非拼接使每路保留更大维度，多维相对注意力编码的是相对起始时刻与相对音高等音乐距离，而非相对词元位置，这是特征级等变与普通位置编码的本质差别。

相对原骨干，实质改动有三：预测绝对而非相对起始时刻以便施加 \(T\)；合并音高字典以便整体循环移位；去掉循环解码器改用延迟模式捕捉属性间局部依赖。本文消融用是否保留音乐距离感知嵌入与多维相对注意力来隔离特征级等变，用是否加 \(L_{equiv}\) 或数据增强分支来隔离模型级约束。训练更新全部变换器参数，未说明冻结任何模块，推理沿延迟模式自回归展开，未披露分块流式前瞻、缓存步数与实时率。

### 验证损失分属性走势与移位提示听测

#### 评测协议与公平性前提

消融在干净子集上训练并随机留 10% 做测试，过滤长于 1 小时或短于 5 秒的文件以及间隔超过 60 秒的文件，得到约 79,000 条训练序列与约 8,700 条测试序列。主观对比改在全量数据上训练，本文模型约比最小外部基线小 1.3 倍。训练移位限音高 [−12，12] 个半音与时间 0 秒到 5 秒步长 0.25 秒，单池 44 种与组合 480 种各按 50% 抽样并固定种子，评测用音高 [−24，24] 个半音与时间 0 秒到 10 秒步长 0.1 秒的超集共 79 种，损失越低越好，匹配分数越高越好，区分整体、移位与未移位口径。

#### 验证损失曲线的分属性表现

六个子图分别报告全部属性、起始时刻、音高、时值、乐器与力度上的验证预测损失，横轴均为训练轮次，纵轴均为损失，图例区分 5 种内部变体：蓝色实线为无特征等变的仅预测模型 1，橙色虚线为有特征等变的仅预测模型 2，绿色点划线为数据增强模型 3，红色点线为无特征等变但加等变损失的模型 4，紫色点线为本文等变音乐变换器模型 5。下面看各子图的相对位置与后段走势。

[![原论文 Figure 3：Validation LNTP throughout training for all internal model variants, with EMT achieving the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-3.png)

*论文图 3：五种内部变体在全部与分属性验证预测损失上随训练轮次的变化与后段分化（原论文 Figure 3）。*

总体看带辅助信号的模型 3、模型 4 与模型 5 处于较低一侧，仅用预测损失的模型 1 与模型 2 处于较高一侧，其中模型 5 在多数子图末段处于最低一侧，但不存在全子图统一的最优排序。右下力度子图中红色点线在末段处于最低，紫色点线高于红色。左下乐器子图中各曲线接近，末段橙色虚线略高于蓝色实线，并非蓝色全程最高。全部、起始时刻、音高、时值与力度子图中蓝色实线与橙色虚线在 10 轮后均可见上翘，例如音高与全部子图右端明显抬升，因此不能说后段平稳，带正则的曲线则保持平稳并有继续扩展的潜力。

#### 移位提示下的人工听测

主观部分用两组各 10 条 5 秒提示续写至 30 秒，第二组为第一组的移调或移时版本，移调幅度至多 ±6 个半音，起始时刻平移至多 1 秒，有时几乎难以察觉，共 20 条 30 秒片段。14 名参与者中 12 名通过筛选纳入分析，筛选要求分辨平滑与非平滑过渡的准确率 > 75%，通过者听音频并看同步钢琴卷帘中高亮的提示区后，对提示到续写的平滑度与整体喜好分别给出 MOS (平均意见分)，顺序随机。下面看移位前后的落差。

| Model | Smoothness Unshift ↑ | Smoothness Shift ↑ | Smoothness ∆MOS ↓ | Enjoyment Unshift ↑ | Enjoyment Shift ↑ | Enjoyment ∆MOS ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| EMT | 3.18 ± 1.40 | 2.98 ± 1.43 | 0.20 | 3.02 ± 1.24 | 2.72 ± 1.11 | 0.30 |
| Anticipatory (M) | 2.68 ± 1.24 | 2.10 ± 1.09 | 0.58 | 2.98 ± 1.00 | 2.25 ± 0.93 | 0.73 |
| p (Wilcoxon) |  |  | 0.039 |  |  | 0.008 |

平滑度上 EMT 未移位为 3.18 ± 1.40，移位后为 2.98 ± 1.43，落差为 0.20。中型预期音乐变换器未移位为 2.68 ± 1.24，移位后为 2.10 ± 1.09，落差为 0.58。喜好维度上 EMT 未移位为 3.02 ± 1.24，移位后为 2.72 ± 1.11，落差为 0.30。对手未移位为 2.98 ± 1.00，移位后为 2.25 ± 0.93，落差为 0.73。落差差异的配对检验 \(p\) 值分别为 0.039 与 0.008。未移位喜好两者接近，说明更小模型常规续写相当，而移位提示下退化更小，但样本仅 12 名通过者且离散度大，需谨慎看待显著性外推。

### 仅预测训练退化与两种正则的分离对比

#### 仅预测训练的退化与正则的分叉

内部 5 种变体切分了两种等变来源。模型 1 无特征等变只算预测损失，模型 2 加音乐距离感知嵌入与多维相对注意力仍只算预测损失，模型 3 在相同变换与预算下把移位分支算成预测损失即数据增强，模型 4 无特征等变但加等变损失，模型 5 两者都加即本文完整模型。比较时需区分按样本合并的整体分数与按移位与未移位属性分别统计的分数，三者口径不同，不能混为一谈，也需区分把移位当独立样本与显式建模移位量的本质差别。

#### 九宫格曲线的条件对比

九宫格中行分别为等变损失、首位准确率与前 5 交并相似度，列分别为整体分数、移位分数与未移位分数，横轴均为训练轮次，颜色线型与上一图一致。整体分数按全部属性合并，移位与未移位分数分别只在被移位与未被移位的属性上统计。下面看仅预测曲线与带正则曲线的分叉，以及数据增强与分布对齐的差距。

[![原论文 Figure 4：Equivariance metrics throughout training.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b564c5157b25/figure-4.png)

*论文图 4：整体移位与未移位口径下等变损失与匹配分数随训练的分叉演化（原论文 Figure 4）。*

仅用预测损失的蓝色实线模型 1 与橙色虚线模型 2 在三列等变损失子图中随轮次上升，在准确率与相似度子图中随轮次下降，尽管验证预测损失仍在下降，说明记忆绝对模式而非学到共享结构。带正则的绿色、红色与紫色曲线走向相反，等变损失快速下降后保持低位，准确率与相似度快速上升后保持高位。训练中后期紫色点线模型 5 在多数子图处于最优一侧，绿色数据增强模型 3 次之，红色无特征等变模型 4 在正则组中最弱，说明即使有模型级约束仍受益于领域归纳偏置，也说明对齐移位前后分布比把移位样本当独立样本泛化到未见移位更有效。

#### 外部规模与时长趋势

外部对比显示标准变换器更大更久反而等变性更差。中型预期音乐变换器等变损失从 100,000 步时的 0.397 升至 200,000 步时的 0.654 与 800,000 步时的 0.741。800,000 步时等变损失随规模从小型预期音乐变换器的 0.292 升至中型预期音乐变换器的 0.741 再升至大型预期音乐变换器的 0.813，大型预期音乐变换器在 100,000 步时的等变损失为 0.495，已高于小型预期音乐变换器在 100,000 步时的 0.238。同一整体口径下首位准确率从小型预期音乐变换器在 800,000 步时的 0.855 降至大型预期音乐变换器在 800,000 步时的 0.790，前 5 交并相似度从 0.620 降至 0.526，MIDI 大语言模型的等变损失为 0.394，也处于相近的低等变区间。本文模型在相同评测超集下取得更低等变损失与更高匹配分数，但外部基线未报告可比预测损失口径，且本文未展示其完整生成损失表，跨表判最优时保持谨慎。

### 容量效率增益的假设边界与复现前提

#### 适用条件与潜在缺口

方法假设移位可加性施加于输入与输出空间，并用循环移位加掩膜实现逆变换，依赖绝对起始时刻与单一音高字典的改造。对边界越界与极端大移位依赖掩膜截断，超出训练所用音高与时长范围后的泛化仅在有限评估移位内检验，评估上限之外的更大移位尚未验证，相等时的动作也以原文为准。

等变损失在数值上大于预测损失，因而权重 \(\lambda\) 取 0.001 以避免主导优化，若更换数据分布需要重新调节，温度等缺失超参原文未披露，本文不按惯例补充。训练使用 2 张 A100 或 H100，以分布式数据并行与 bfloat16 混合精度加速，并对数值敏感算子回退到 fp32，但原文未披露整批耗时、单条时延、实时率与显存占用。

训练时音高平移限定在负 12 至正 12 个半音，时间平移为 0 至 5 秒并以 0.25 秒为步长，由此形成 24 种单一音高平移与 20 种单一时间平移，以及 480 种组合平移。每次以一半概率抽取单一平移，以另一半概率抽取组合平移，并固定随机种子保证各对照经历相同变换。评估则扩大为负 24 至正 24 个半音与 0 至 10 秒、步长 0.1 秒的超集，从中抽取部分单一与组合平移共 79 种，以检验对未见位移的泛化。

#### 选型启示与复现提醒

推理只用主分支续写，延迟模式的缓存与分块前瞻未披露。30 秒续写的听测伴随同步钢琴卷帘可视化并高亮提示区，可能放大平滑度差异，实际无提示的纯无条件生成与长时结构保持能力未充分验证，部署条件仍有缺口。所给材料未见附录，复现时应以正文披露为准。

听测层面等变正则的价值体现在移位提示下质量更稳定，未移位与移位条件的差值更小，而仅用预测损失训练的对照在移位提示下常先给出不连贯续写再逐渐恢复。这种差异说明移位提示对后者属于分布外输入。听测仅纳入 12 名通过筛选的受试者，样本量有限，提示时长与位移幅度较小，有时近乎不可察觉，结论外推到大移位与长时生成时仍需谨慎。

在同一划分与同一指标下成对比较更能说明稳健性差异：平滑度未移位条件下等变音乐变换器为 3.18 ± 1.40 分，Anticipatory 中型模型为 2.68 ± 1.24 分。移位条件下前者为 2.98 ± 1.43 分，后者为 2.10 ± 1.09 分，差值分别为 0.20 分与 0.58 分。喜好度未移位条件下两者为 3.02 ± 1.24 分与 2.98 ± 1.00 分，移位条件下为 2.72 ± 1.11 分与 2.25 ± 0.93 分，差值分别为 0.30 分与 0.73 分。配对威尔科克森符号秩检验显著性水平分别为 0.039 与 0.008，表明差值缩小并非偶然波动。

工程选型上特征级与模型级约束互补，数据增强在相同变换分布与相同计算预算下弱于分布对齐，选型应两者并用而非只做增强。复现需注意固定随机种子保证变换一致，序列长为 1024，注意力掩膜防止跨轨泄漏，优化器采用 AdamW。原文给出演示页链接，本次未能确认该链接当前是否可达，需区分代码公开、权重可下载与系统可直接运行三件事，缺一不可直接复跑。

总体看等变正则既是结构约束也是生成正则，更高效利用容量而非为每种移位保存独立表征。仅靠下一词元预测不能自发学到平移对称，需要显式归纳偏置。当前损失曲线平稳暗示可扩展，但更大容量与更久训练尚未实证，未来需在保持等变性的前提下检验生成质量与长时一致性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号音乐事件序列，每个事件为起始时刻音高时值乐器力度五元组，序列长为 1,024，块内起始时刻相对化并加掩膜防止跨轨泄漏，采样率帧率码率原文未披露，隐藏 768 维中间 2,048 维共 12 层，前瞻延迟与实时率未披露
- **训练与评测数据**：消融用干净子集并随机留 10% 做测试，过滤长于 1 小时短于 5 秒与间隔超 60 秒的文件，约 79,000 条训练约 8,700 条测试约 80,000,000 训练词元约 8,900,000 测试词元，主观对比改用全量数据，固定种子保证变换一致
- **算力与训练耗时**：2 张 A100 或 H100 以分布式数据并行训练，后端为集合通信库，混合精度用 bfloat16 并对数值敏感算子回退到 fp32，整批耗时单条时延与显存占用原文未披露
- **核心超参数与配置**：12 层隐藏 768 维中间 2,048 维共 96,000,000 个可训练参数，等变权重为 0.001，优化器为 AdamW 动量参数为 0.9 与 0.95 衰减为 0.1，预热占 3% 峰值为 0.0003 余弦退火至峰值 10%，音高正负 12 个半音时间 0 秒到 5 秒步长 0.25 秒
- **推理速度与部署开销**：等变分支需第二遍前向约使每步训练代价翻倍，推理只用主分支由 5 秒提示自回归续写至 30 秒，延迟吞吐实时率与显存原文未披露
- **开源产物与协议状态**：原文称代码权重与演示在线可得并给出演示页地址，本轮未收到可验证的来源绑定，无法确认当前可达性，需区分代码公开权重可下载与系统可直接运行三件事
- **附录与补充材料要点**：所给材料未见附录，未见额外超参消融与失败案例汇总

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：EMT 在同一 LMD clean 划分 LNTP 为 0.847 低于模型 1 的 0.912，Lequiv 为 0.049 远低于 0.286，Top-1 为 0.917 高于外部最强 0.871。

- 核心优势：相同 FME+MRA 与变换预算下 EMT 的 Lequiv 为 0.049 低于数据增强模型 3 的 0.069，Top-5 为 0.747 最强，可归因于模型级 KL 约束。

- 核心优势：移调提示下 EMT 平滑度 ΔMOS 为 0.20 优于基线 0.58，愉悦度 0.30 优于 0.73，Wilcoxon p 为 0.039 与 0.008，非移调愉悦度 3.02 与 2.98 相当。

- 主要短板：右下 velocity 子图模型 4 末段最低而 EMT 并非最低，instrument 子图模型 2 末段反超模型 1 且多子图后段上翘，文字概括称平稳存在图文不符。

- 主要短板：移调听测仅 12 名有效听众且部分变换近乎不可察觉，标准差约 1.1-1.4 统计强度有限，结论限于 LMD 符号延续任务。

- 主要短板：论文称代码权重演示已在线公开，但未发现可验证的官方 HTTPS 资源 URL，真实开放度与可达性待核验。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
