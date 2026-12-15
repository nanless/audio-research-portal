---
title: "Exploiting Cross-Modal Coherence Shortcuts: Adversarial Attacks on Audio-Visual Deepfake Detection"
date: 2026-12-15
draft: false
description: "本文指出音视频伪造检测依赖的居中且集中对齐统计可被直接优化，联合音视频有界扰动大幅压低 5 个检测器的 AP 与 AUC ，但单音频伪造与白盒对照仍显代价与例外。"
tags: ["对抗攻击构造", "鲁棒性", "音视频", "音频深度伪造检测"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "跨模态一致性捷径的对抗攻击解读"
paper_digest_original_title: "Exploiting Cross-Modal Coherence Shortcuts: Adversarial Attacks on Audio-Visual Deepfake Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836519"
paper_digest_workbench_source_sha256: "2aecda6eb98954ebaa10f8c1282112ee28125baaad726f754155f444a3220f5b"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836519"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2612.01865v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文指出音视频伪造检测依赖的居中且集中对齐统计可被直接优化，联合音视频有界扰动大幅压低 5 个检测器的 AP 与 AUC ，但单音频伪造与白盒对照仍显代价与例外。"
paper_digest_reader_sections: [{"heading":"真伪对齐统计为何同时成为判据与短板","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支编码与局部对齐分布的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"中心偏离与不确定性两项统计量的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"联合扰动压低五类检测器但白盒对照存例外","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态、两项先验与步数的消融证据","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shenzhen Campus of Sun Yat-sen University, Peng Cheng Laboratory, Shenzhen, China"],"name":"Jiawei Liang"},{"affiliations":["Shenzhen Campus of Sun Yat-sen University, Shenzhen, China"],"name":"Xinle Wang"},{"affiliations":["Shenzhen Campus of Sun Yat-sen University, Shenzhen, China"],"name":"Xianghao Jiao"},{"affiliations":["Shenzhen Campus of Sun Yat-sen University, Peng Cheng Laboratory, Shenzhen, China"],"name":"Xiaochun Cao"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d0caa6635af30e69498c815c288f4ed67400e187845a8e3a81aac6665ab4d913","url":"/audio-research-portal/client/papers/2026-12-15/conference-5654c7e31571bd7aa7134b8b/citation.bib"},"citation.json":{"sha256":"3b93b594dbee28691d3525043e7e2a1b0bf8974a1e469916219b71c96075cb06","url":"/audio-research-portal/client/papers/2026-12-15/conference-5654c7e31571bd7aa7134b8b/citation.json"},"citation.ris":{"sha256":"0c7d8bc9d1be27963a43d979417e9e4bc8e4ba5156dcd0149ec0d221269e578f","url":"/audio-research-portal/client/papers/2026-12-15/conference-5654c7e31571bd7aa7134b8b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"83b9285faed1d6a7005ea9a7c1930ff55a17126a37ae9ac8c509b915f04fa9e1","url":"/audio-research-portal/client/papers/2026-12-15/conference-5654c7e31571bd7aa7134b8b/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836519"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836519"
paper_digest_conference_doi: "10.1145/3767308.3836519"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836519"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2612.01865v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e5d348829a0f3509bf26b77528b81dd00541d7b124135d8cf98229efc4e64025"
paper_digest_api_reader_plan_sha256: "6a549c0c58f52cc7a20cf174820aadf322a1b6bb34ce4059717c7d83d160db4f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "16b52bad7e1a3b6095520c5c56a8ba8f19431fbeaddd344a086d1d8d906270e3"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6e5cea019d7643c28f2037dd41d4e60680835cde8e4f933d69973ff849564e95"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ffe9041dd8f5f6fb6e5fefb8710460e82fbd19bdf138faa220f24caf3d0f06cd"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "70dd3644c2180a42e22733fda7f3684593c4e97743f059c06e13cb459889fa9d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 跨模态一致性捷径的对抗攻击解读

> 英文题目：*Exploiting Cross-Modal Coherence Shortcuts: Adversarial Attacks on Audio-Visual Deepfake Detection*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836519`
> DOI：`10.1145/3767308.3836519`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836519) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2612.01865v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jiawei Liang：Shenzhen Campus of Sun Yat-sen University, Peng Cheng Laboratory, Shenzhen, China
- Xinle Wang：Shenzhen Campus of Sun Yat-sen University, Shenzhen, China
- Xianghao Jiao：Shenzhen Campus of Sun Yat-sen University, Shenzhen, China
- Xiaochun Cao：Shenzhen Campus of Sun Yat-sen University, Peng Cheng Laboratory, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 音视频伪造检测需判断语音与人脸运动是否同步伪造，输入为视频流与音频波形对，输出为真伪判定。主流路线利用语音与唇动的时间一致性建模真伪，真实样本对齐集中且居中，伪造样本常偏离中心或分散。论文的经验观察指出，多类检测器共享同一同步统计量作为判别线索，而非各自独立证据。若该线索可被扰动重塑，检测器会将伪造判为真实或将真实判为伪造，形成共用攻击面。瓶颈在于一致性既是有效特征，也可能成为过度依赖的快捷方式。

**核心思路与方法架构：** 与直接攻击检测器对数几率的基线不同，本文保留预训练音视频编码器不变，仅优化输入扰动以改变一致性先验。对单条样本，视频帧序列与音频序列先经 AV-HuBERT 编码器得到时间同步特征并做 ℓ2 归一化，再在半径 r = 15 的局部窗口内计算余弦相似度除以温度 τ = 0.07，经行级 Softmax 得到每帧对邻近音频偏移的对齐分布。分布以两项汇总为一致性分数：偏离中心的期望绝对偏离与衡量分散程度的对齐熵，前者捕捉偏移，后者捕捉不确定性，二者相加取负得到越高越居中集中越像真实的分数。攻击以符号 s = 2y - 1 统一伪造逃逸与真实误报，在模态级 ℓ∞ 约束下用 3 步符号梯度迭代更新视频与音频扰动，其中 εv = 2/255 ≈ 0.008，εa = 0.008，编码器参数不更新。

**关键实验与核心代价：** 在 FakeAVCeleb 基准的联合攻击下，SpeechForensics 的平均精度（average precision，AP）干净为 0.998、对抗为 0.352，ROC 曲线下面积（area under ROC curve，AUC）干净为 0.998、对抗为 0.149，绝对下降 ΔAP = 0.646 与 ΔAUC = 0.849 均为五类检测器中最大；次强为 AVH-Align（unsup）的 ΔAP = 0.487 与 ΔAUC = 0.632。扰动模态对比显示联合扰动优于单模态，平均 ΔAP 从音频单独的 0.234 与视频单独的 0.548 提高到联合的 0.646，平均 ΔAUC 从 0.301 与 0.629 提高到 0.849，同一任务与指标下排序为 AV > V > A。先验消融显示完整目标在 RVFA 上 ΔAP = 0.3209，高于去掉熵项的 0.1973 与去掉偏离项的 0.2284，表明两项互补。代价方面，增加优化步数在低步区提升后趋于饱和，扰动视觉上难以区分，但论文仅以视频帧与梅尔频谱图定性展示，未提供人工主观听测与神经代理指标验证。

**适用边界与深读导览：** 结论成立前提是受限灰盒或黑盒威胁模型、FakeAVCeleb 的五类划分与口部裁剪视频加全波形音频的处理，未覆盖其他数据集、压缩后处理、实时部署与防御后性能。跨主干迁移在同族内较强而在规模与版本同时变化时减弱，RVFA 类因保留真实人脸运动而在部分模型上更难操纵。深读时可沿对齐分布的窗口归一化与两项统计如何分别驱动中心性与集中性来核查扰动方向，并对照模态联合与单模态的差距理解一致性瓶颈的成因。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 真伪对齐统计为何同时成为判据与短板

近年来，会说话的人脸合成不断逼真，单靠视觉伪影或单靠音频痕迹已难以为继，检测重心转向语音与唇动联合建模。本文评测的 5 个音视频检测器覆盖联合检测与异常值建模与特征融合与对齐建模等路线，但都依赖同一直觉，即真实视频中语音与面部运动在时间上居中且集中，而伪造视频常出现错位或发散。

作者用冻结的音视频编码器度量这种直觉。对每一视觉帧，在半径为 15 的局部窗内比较附近音频特征，经归一化得到对齐分布，再提炼为两项统计量。期望绝对偏离刻画分布质量偏离零偏移的程度，对齐熵刻画分布是尖锐还是弥散。真实样本通常居中且尖锐，伪造样本则偏离中心或更加平坦。

#### 对齐分布的构造与两项分工

具体构造上，输入视频记为视觉流与音频流的配对，编码器对每一时刻分别抽取时间同步表征并做归一化。记局部偏移集合为以当前帧为锚点的有效邻域，窗半径为 \(r = 15\)，相似度为归一化特征内积除以温度 \(\tau = 0.07\)，再经局部掩码与行向归一化得到每一帧在邻域上的概率分布。该分布峰值靠近零偏移且尖锐时对应强同步，偏离中心或平坦发散时对应同步减弱或错位。

两项统计量分工不同。期望绝对偏离度量对齐质量偏离零偏移的平均距离，分布整体外移即增大。对齐熵度量对应关系是否集中，尖锐集中时熵低而弥散不定时熵高。两者组合为统一一致性分数，越高表示越接近真实同步，即既居中又集中。尖锐但整体偏移与居中但弥散分别被不同项捕获，因而单用一项不足以刻画伪造带来的两类失配。该分数直接作为攻击目标，伪造样本增大分数以求逃逸，真实样本减小分数以求误报。

局部归一化是理解该先验的关键。相似度矩阵覆盖全部时刻配对，但归一化仅在有效邻域内进行，窗外配对被掩码排除而不参与竞争。温度调节分布尖锐程度，取值偏小则差异放大而分布更集中，取值偏大则分布趋平。原文给出选用局部以视觉帧为锚点的两点理由，一是口语篡改的同步误差多出现在有限邻域而非整段序列，二是以面部运动为锚点更易承接伪造视频中时间不一致最可见的位置。该设计使统计量保持与检测器无关，从而支撑跨架构迁移检验。

#### 威胁设定与双向扰动目标

威胁模型设定为受限灰盒或黑盒。攻击者至多知道构造跨模态表征的编码器，而不知目标检测器的预处理与判定模块。扰动仅由编码器诱导的一致性先验驱动，在替代编码器 PT-L-L3V2 上优化，随后迁移到同族不同变体上检验。这种设定对应公开表征可用而线上取证系统封闭的现实，也直接考验一致性线索是否为跨架构共享短板。

攻击方向由标签统一控制。记真伪标签为 \(y\)，其中 \(y = 1\) 表示伪造而 \(y = 0\) 表示真实，定义符号 \(s = 2y - 1\)。当 \(s = +1\) 时增大一致性分数以实现伪造逃逸为真实，当 \(s = -1\) 时减小一致性分数以制造真实误报为伪造。两路扰动分别满足模态 \(\ell_{\infty}\) 约束，并在输入有效范围内投影，目标是在保持感官质量的同时翻转判定。实现上视频预算为 \(\epsilon_{v} = 2/255 \approx 0.008\) 而音频预算为 \(\epsilon_{a} = 0.008\)，步数为 3 且步长为 \(0.008/3\)，视觉扰动作用于口部裁剪区域而音频扰动作用于完整波形，每一轮重算分布并以符号梯度在各自球内更新。

优化过程按固定顺序循环。扰动初始化为零并由标签确定符号，每一轮先将当前扰动投影回输入有效范围，再以编码器抽取视听特征并归一化，随后构造相似度矩阵并加窗做行向归一化得到分布，依次计算偏离项与熵项并合成为一致性分数，最后由符号梯度在各自模态球内更新扰动。该循环重复 3 次，视觉与音频采用相同步长推进，整个过程只依赖替代编码器而不触及目标检测器参数与梯度。

### 双分支编码与局部对齐分布的完整流程

输入记为 \(x = (V, A)\) ，其中 \(V\) 为视频流而 \(A\) 为音频流，\(T\) 为时间步数。预训练编码器 \(E_v\) 与 \(E_a\) 分别抽取视觉与音频特征并做 ℓ2 归一化，得到 \(\bar z^v_t\) 与 \(\bar z^a_t\) 。实现中视觉扰动施加于口部裁剪区域，音频扰动作用于完整波形，两者同步优化而非单路试探。

下图汇总了从原始音视频对到误分类的完整流程，左侧为真实与伪造示例的胶片与波形，中部为双编码器与帧窗对比，右侧为双向翻转结果，阅读时可先把握分支汇合点再看分布整形方向。

[![原论文 Figure 3：Overview of the coherence-guided attack pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-3.png)

*论文图 3：双分支编码与局部对齐分布的攻击流程示意，含双向误分类方向（原论文 Figure 3）。*

该流程的核心是把对齐分布向目标方向搬移。上方真实转伪造分支把原本居中尖锐的分布推离中心并压平，下方伪造转真实分支把原本偏离弥散的分布拉回中心并收紧。优化仅依赖一致性损失 \(L_{coh} = -sC\) ，其中 \(C = -A - H\) ，\(s\) 控制增大还是减小，梯度可经编码器回传至视频像素与音频采样点。

默认超参为视频预算 \(\epsilon_v = 2/255 \approx 0.008\) 且满足 \(\lVert \delta_v \rVert_\infty \le \epsilon_v\) ，音频预算 \(\epsilon_a = 0.008\) 且满足 \(\lVert \delta_a \rVert_\infty \le \epsilon_a\) ，步数 \(K = 3\) ，步长 \(\alpha_v = \alpha_a = 0.008/3\) ，窗半径 \(r = 15\) ，温度 \(\tau = 0.07\) 。每次迭代先投影至有效输入范围，再计算分布与损失并做符号梯度更新。采样率与帧率与特征维度原文未披露，此处不做补充假设。

### 中心偏离与不确定性两项统计量的分工

对齐分布按帧局部构造，而非在全序列上归一。记第 \(t\) 个视觉帧的有效偏移集合为 \(\Omega_t\) ，其中 \(r = 15\) 为窗半径，\(\Delta\) 为整数偏移，\(T\) 为总步数。相似度定义为内积除以温度，即 \(s_t(\Delta) = \langle \bar z^v_t, \bar z^a_{t+\Delta} \rangle / \tau\) ，再在 \(\Omega_t\) 内做行向归一化指数运算得到 \(q_t(\Delta)\) 。

#### 局部窗与分布构造

这种设计的物理动机有两点。说话人伪造的同步误差多集中在有限邻域内，局部支撑更贴合实际错位范围。以视觉帧为锚比较附近音频，与唇动分析中时间不一致最易暴露的位置一致。归一化仅在窗内进行，峰值靠近零偏移表示同步良好，弥散或偏离则表示对应模糊或延迟。

下图左右两子图分别展示中心偏离与对齐熵在真实与伪造样本上的频率分布，蓝色为真实而红色为伪造，虚线为各自均值位置，横轴为统计量取值而纵轴为频率，阅读时先对比峰位再看重叠区。

[![原论文 Figure 2：Distributions of the two components in the proposed cross-modal coherence prior.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-2.png)

*论文图 2：真实与伪造样本在中心偏离与对齐熵上的分布对比示意（原论文 Figure 2）。*

在子图 (a) 中，蓝色真实曲线的峰值位于 Value 约 1 至 2 区间并在 5 附近有次峰，红色伪造曲线的峰值偏右位于 Value 约 7 附近，蓝色虚线约在 3.6 而红色虚线约在 6.9 ，表明伪造的中心偏离系统性更大。在子图 (b) 中，蓝色真实曲线峰值位于 Value 约 1.0 附近，红色伪造曲线峰值位于 Value 约 2.8 附近，蓝色虚线约在 1.3 而红色虚线约在 2.7 ，表明伪造的对齐熵更高且更弥散。两子图重叠区说明单用一项仍有混淆，需联合使用。

#### 按原文算一步

按原文算一步有助于理解变量去向。取第 \(t\) 帧，设 \(T = 100\) 而 \(r = 15\) ，则中间帧的 \(\Omega_t\) 含 31 个整数偏移。对每个 \(\Delta\) 计算 \(s_t(\Delta)\) 并归一化为 31 维概率 \(q_t\) 。该帧对 \(A\) 的贡献为 \(\sum |\Delta| q_t(\Delta)\) ，对 \(H\) 的贡献为 \(-\sum q_t(\Delta) \log q_t(\Delta)\) ，再在 \(T\) 上平均得到标量 \(A(x)\) 与 \(H(x)\) 。统一分数 \(C(x) = -A(x) - H(x)\) 越高越像真实，损失 \(L_{coh} = -sC(x_{adv})\) 经符号梯度更新 \(\delta_v\) 与 \(\delta_a\) ，最终改变检测器输入而非检索库内容。

此处须区分三组概念。编码器在攻击时冻结，所谓反向仅指攻击迭代中由损失回传至输入像素与波形，并非训练检测器时的参数更新。所谓融合指 AVFF 类方法在判定端融合双模态特征，或本文把 \(A\) 与 \(H\) 融合为 \(C\) ，而非从数据库中检索模板。平均 AVG 指先在每个类别上算出下降值再对 5 个类别取等权均值，属于宏平均，而非把全部样本汇合后重算 AP 与 AUC ，因此小类别与大类别权重相同。

### 联合扰动压低五类检测器但白盒对照存例外

评测在 FakeAVCeleb 上进行，划分为 RVFA 与 FVRA-WL 与 3 个 FVFA 子集。其中 RVFA 为真实视频配伪造音频，FVRA-WL 为伪造视频配真实音频，FVFA 系列为双路伪造的不同合成管线。每个目标模型报告干净与对抗下的 AP 与 AUC ，\(\Delta\) 定义为干净减去对抗的绝对下降，越大表示攻击越强。扰动在替代编码器 PT-L-L3V2 上以 \(K = 3\) 生成，从未使用目标检测器的对数几率输出。

#### 主表平均下降与类别差异

下表直接给出原文主结果中平均下降最大的两项，用于说明共享脆弱性的上限，其数值逐字见于原文连续叙述。完整主结果还涉及另外 3 个检测器与 5 个类别的逐格明细，此处仅以平均值呈现最强两项。

| 检测器 | 平均 ΔAP | 平均 ΔAUC |
| --- | --- | --- |
| SpeechForensics [30] | 0.646 | 0.849 |
| AVH-Align (unsup) [44] | 0.487 | 0.632 |

精简表显示 SpeechForensics [30] 平均下降 0.646 与 0.849 ，AVH-Align (unsup) [44] 平均下降 0.487 与 0.632 。正文还报告 AVFF [38] 平均下降 0.324 与 0.315 ，AVH-Align (sup) [44] 平均下降 0.144 与 0.150 ，AVAD [11] 平均下降 0.106 与 0.091 。即使干净时接近饱和的模型也被大幅削弱，但 AVAD 相对稳健。类别上视觉伪造参与时下降更大，RVFA 因保留真实面部运动而更难撼动。

按类别看，AVH-Align (unsup) [44] 在 FVRA-WL 与 3 个 FVFA 子集上 ΔAP 保持在 0.59 至 0.60 附近，ΔAUC 达到 0.738 至 0.815 ，但在 RVFA 上明显更小。AVFF [38] 也有类似但更缓和的分化。一种合理解释是视觉篡改提供了改变目标一致性线索的额外入口，而 RVFA 保留了真实面部运动。SpeechForensics [30] 在所有类别均被重度削弱，表明先验不限于单一篡改类型。

威胁设定为受限灰盒，攻击者至多知道构造跨模态表示的特征编码器，而目标检测器的输入预处理与下游判定模块均未知。对抗样本仅由编码器诱导的一致性先验生成，符号控制目标统一了伪造逃逸与真实误报。对于伪造样本增大一致性以诱导逃逸，对于真实样本减小一致性以诱导误报。扰动满足双模态无穷范数约束，视频预算为 2/255 ，音频预算为 0.008 ，步长均为 0.008/3 ，时间窗半径为 15 ，温度为 0.07 。视觉扰动施加于口部为中心的面部裁剪，音频扰动在完整波形上优化。

#### 白盒对照中的例外

下图对比仅用一致性先验的本方法与可访问目标参数的 FGSM 与 PGD ，左子图为 SpeechForensics 而右子图为 AVH-Align ，横轴均为 RVFA 与 FVRA 与 FVFA ，纵轴为 ΔAUC ，三色柱分别对应 FGSM 与 PGD 与本方法。

[![原论文 Figure 4：Comparison with standard white-box attacks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-4.png)

*论文图 4：本方法与白盒攻击在两类检测器上的下降幅度对比（原论文 Figure 4）。*

在子图 (a) SpeechForensics 中，FVRA 上 PGD 达 98.3% 而本方法达 94.3% ，FVFA 上 PGD 达 97.6% 而本方法达 90.8% ，RVFA 上 PGD 为 73.9% 而本方法为 58.0% ，均大幅高于 FGSM 的 28.1% 与 60.5% 与 47.6% 。在子图 (b) AVH-Align 中，FVRA 上本方法为 73.8% ，FVFA 上为 78.8% ，接近 PGD 的 94.9% 与 95.0% 并高于 FGSM 的 69.5% 与 77.4% ，但在 RVFA 上本方法仅为 6.1% ，远低于 PGD 的 83.5% 与 FGSM 的 32.2% 。因此不能称为全面高于，白盒在单音频伪造上仍占优。

公平性上，所有目标共享同一替代编码器与同一预算，指标方向均为下降越大越强，平均值为类别宏平均而非样本汇合。本文未报告人工听测与置信区间，也未使用神经代理分数，可感质量仅以可视化示意。至少存在两处未胜出，其一是 AVAD 平均仅下降 0.106 与 0.091 ，其二是右子图 RVFA 上本方法远弱于白盒，说明单音频伪造更难仅靠一致性扰动翻转。跨骨干迁移与模态消融进一步表明，脆弱性来自表示层共享的同步统计，而非单个分类器的偶然梯度。

### 模态、两项先验与步数的消融证据

消融从扰动模态与先验分量与步数 3 路验证设计必要性。全部消融在 SpeechForensics [30] 上进行，生成端仍为 PT-L-L3V2 特征抽取器，个别设定切换至 PT-B-L3V2 以考察表示差异。目标集合覆盖联合检测与异常推理与特征融合与基于对齐的模型，指标仍为下降值，方向越大越强。

#### 扰动模态排序

下表为原文 Table 2 的 RVFA 与平均列精简，完整结果还包含 FVRA-WL 与 3 个 FVFA 子列，本表足以显示联合优化的排序，指标方向均为下降越大越强。

| Modality | ΔAP ↑ | RVFA ΔAUC ↑ | ΔAP ↑ | AVG ΔAUC ↑ |
| --- | --- | --- | --- | --- |
| A | 0.118 | 0.152 | 0.234 | 0.301 |
| V | 0.263 | 0.249 | 0.548 | 0.629 |
| AV | 0.514 | 0.580 | 0.646 | 0.849 |

表中 RVFA 上音频扰动仅下降 0.118 与 0.152 ，视频扰动为 0.263 与 0.249 ，联合达到 0.514 与 0.580 。平均上三者为 0.234 与 0.301 、0.548 与 0.629 、0.646 与 0.849 ，严格保持联合大于视频大于音频。从 RVFA 的 ΔAUC 由 0.249 升至 0.580 可见，双路协同最能同时改变中心与尖锐度，单音频入口对同步线索影响有限。

这种排序与先验结构一致，因为中心偏离与对齐熵都定义在跨模态对齐分布上，扰动单路只能间接影响一致性。联合扰动允许优化器同时操纵时间中心与对齐尖锐度，直接命中先验测量的量。较弱的音频单路表现进一步说明，视觉证据是干扰同步线索的更有效入口。这一观察也引出迁移研究，若一致性在表示层被操纵，扰动应超越单一骨干而持续有效。

#### 先验分量与步数趋势

下表为先验两项的消融，完整保留 RVFA 与 FVFA 与 FVRA 三组，比较去掉中心项与去掉熵项与完整目标的下降幅度，方向均为越大越强。

| Setting | ΔAP ↑ | RVFA ΔAUC ↑ | ΔAP ↑ | FVFA ΔAUC ↑ | ΔAP ↑ | FVRA ΔAUC ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| w/o 𝐴 | 0.2284 | 0.1877 | 0.7139 | 0.5130 | 0.5057 | 0.5473 |
| w/o 𝐻 | 0.1973 | 0.2094 | 0.7420 | 0.5899 | 0.5582 | 0.6220 |
| Full | 0.3209 | 0.2739 | 0.7874 | 0.6428 | 0.5941 | 0.6885 |

完整目标在三组上均为最高，RVFA 上为 0.3209 与 0.2739 ，FVFA 上为 0.7874 与 0.6428 ，FVRA 上为 0.5941 与 0.6885 。去掉熵项后 RVFA 的 ΔAP 由 0.3209 降至 0.1973 ，说明单模态伪造时集中度尤为关键。去掉中心项后 FVFA 与 FVRA 的 ΔAUC 下滑更明显，说明存在视觉伪造时时间中心对齐不可或缺。两者互补而非冗余。

下图展示攻击步数由第一步至第六步时三类扰动的 ΔAUC 演化，左为 FVFA 、中为 FVRA 、右为 RVFA ，绿方块为双路、黄菱形为视频、蓝圆点为音频，阅读时先看绿线是否始终居上再看饱和速度。

[![原论文 Figure 5：Effect of optimization steps on performance degradation under audio-only, video-only, and joint…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d32287d2fde5/figure-5.png)

*论文图 5：不同扰动模态下攻击步数与性能下降的关系趋势（原论文 Figure 5）。*

在子图 (a) FVFA 与子图 (b) FVRA 中，绿色双路曲线自第一步即领先并在第三步至第四步后趋于平坦，始终高于黄色视频曲线与蓝色音频曲线，差距在 FVFA 与 FVRA 上尤为显著。在子图 (c) RVFA 中，3 条曲线整体偏低且爬升更缓，绿色双路仍居上但优势收窄，蓝色音频与黄色视频接近，表明仅音频伪造时一致性更难被扰动。该排序自早期迭代即稳定，并非收敛后的偶然反超。

总体看，联合扰动不仅在收敛时最强，而且自早期迭代即保持优势，进一步支持跨模态一致性在双路同时优化时最易被瓦解。低步数区增加步数持续增强攻击，随后逐渐饱和，说明一致性目标仅需少数更新即可重塑对齐。RVFA 整体增长偏弱，再次印证仅音频伪造时可操纵的一致性余量更小。

### 假设边界、未验证条件与复现前提

本方法的有效性依赖于编码器表征能够反映真实同步。若目标检测器转向语义一致性或生成痕迹等超越唇音同步的线索，单纯搬移中心与压平分布可能不再翻转判定。视觉扰动限定于口部裁剪区域，音频扰动作用于完整波形，该位置假设未在其他裁剪或压缩条件下验证。

迁移实验仅在 AV-HuBERT 同族变体之间进行，跨尺度与跨版本同时变化时效果减弱。评测仅覆盖 FakeAVCeleb 的 5 个类别，未涉及常见压缩与信道噪声与实时流式延迟，也未报告方差与置信区间与人工听测规模。可感质量仅以帧与梅尔谱示意，缺少可听性与可见性的量化阈值。

#### 适用边界与未覆盖条件

从机理看，视觉篡改提供了改变目标一致性线索的额外通道，而仅音频伪造的类别保留了真实面部运动，因而一致性更难被扰动。原文讨论指出，对齐敏感且与替代表示接近的模型更容易被迁移，而表示差距增大则迁移减弱。预训练与微调变体之间仍能相互影响，说明被操控的一致性模式在相关特征空间中得以保留，而非绑定于单一实现选择。高度饱和的检测器在干净输入上接近满分，但在扰动下仍可能丧失大半判别力，这说明共享线索一旦被重塑，单一架构的余量并不能保证稳健。

扰动模态的比较进一步限定了结论的适用范围。联合优化两路信号时对中心性与尖锐度的操控最直接，单路扰动只能间接影响跨模态分布，因而效果依次减弱。在 SpeechForensics 上的模态比较中，联合扰动的平均精确率下降与曲线下面积下降分别为 0.646 与 0.849，视频单扰动分别为 0.548 与 0.629，音频单扰动仅分别为 0.234 与 0.301，排序在每一类别中保持一致。优化步数的影响呈现先升后饱和的形态，低步区间增加更新能快速重塑对齐，继续增加则增益趋平。

两项先验的消融进一步划定了完整目标的必要性。在 SpeechForensics 上的比较中，完整目标在 RVFA 上取得平均精确率下降 0.3209 与曲线下面积下降 0.2739，在聚合 FVFA 上为 0.7874 与 0.6428，在 FVRA 上为 0.5941 与 0.6885。去掉偏离项后三组均回落，去掉熵项后在 RVFA 上的平均精确率下降降至 0.1973，说明集中度在单模态伪造下尤为关键，而偏离项在存在视觉篡改的类别中对曲线下面积影响更大。任一单项都不能完整刻画居中与集中两类失配。

#### 复现要点与公开状态

复现需自行实现算法流程，包括局部窗掩码与行向归一化与符号梯度投影，无模型训练阶段。关键超参已披露，即视频预算为 2/255，音频预算为 0.008，步数为 3，步长为 0.008/3，窗半径为 15，温度为 0.07。采样率与编码器维度与硬件耗时原文未披露，不可按惯例补充。

公开状态上，所给材料未见代码与权重与演示链接，不能视为已公开。代码是否开源与权重是否提供下载与系统是否可直接运行三件事均无证据，需等待作者后续发布。联合扰动与单视频扰动在 FVFA 上的差异较大，而 RVFA 上效果偏弱的边界在复现比对时值得留意，阅读时应以原文披露的预算与步数为准。所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧率与通道数，视觉扰动施加于口部裁剪区域，音频扰动作用于完整波形，时间窗半径为 15 ，温度为 0.07 ，视频预算为 2/255 ，音频预算为 0.008 ，步数为 3 。
- **训练与评测数据**：评测采用 FakeAVCeleb 数据集，划分为 RVFA 与 FVRA-WL 与 3 个 FVFA 子集，分别对应真实视频伪造音频与伪造视频真实音频与双路伪造，指标为 AP 与 AUC 。
- **算力与训练耗时**：原文未披露硬件型号数量与耗时，本研究无检测器训练阶段，仅用冻结编码器做 3 步符号梯度更新以生成对抗样本。
- **核心超参数与配置**：视频预算为 2/255 且满足小于等于约束，音频预算为 0.008 且满足小于等于约束，步数为 3 ，步长为 0.008/3 ，窗半径为 15 ，温度为 0.07 ，符号由标签决定。
- **推理速度与部署开销**：原文未披露 RTF 与延迟与显存，默认 3 步迭代，开销来自编码器前向与分布计算与双模态符号梯度更新。
- **开源产物与协议状态**：所给材料未见代码与权重与数据下载说明，也未说明系统是否可直接运行，复现需按算法自行实现。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：联合扰动下 SpeechForensics 平均 ΔAP 达 0.646、ΔAUC 达 0.849 为五类中最大，同时 AVAD 仅 0.106 与 0.091 为最小，并列胜出与未胜出项。

- 核心优势：同一任务下扰动模态排序为 AV 大于 V 大于 A，联合 ΔAP0.646 高于视频单独 0.548 与音频单独 0.234。

- 核心优势：先验消融 Full 在 RVFA 上 ΔAP0.3209 高于去熵项 0.1973 与去偏离项 0.2284，FVFA 与 FVRA 亦一致互补。

- 主要短板：仅在 FakeAVCeleb 单一基准验证，未覆盖其他伪造管线与压缩后处理，外推需谨慎。

- 主要短板：感知质量仅以视频帧与梅尔频谱图定性展示，无人工主观听测与 UTMOS 或 DNSMOS 等代理指标验证。

- 主要短板：白盒对比图 4 未给出可核对具体数值且未报告统计显著性与置信区间，无法核对可比幅度。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
