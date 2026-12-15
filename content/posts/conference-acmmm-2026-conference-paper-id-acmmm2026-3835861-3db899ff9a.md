---
title: "Time-Frequency Consistency Learning for Robust Speech Deepfake Detection"
date: 2026-12-15
draft: false
description: "声学前端级联失真严重削弱检测性能，时间软对齐加频率结构约束在各阶段更稳定，但重度失真下仍有显著落差且未验证传输耦合。"
tags: ["注意力机制", "鲁棒性", "语音", "音频深度伪造检测"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "时频一致性学习如何缓解声学前端失真下的语音伪造检测退化"
paper_digest_original_title: "Time-Frequency Consistency Learning for Robust Speech Deepfake Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835861"
paper_digest_workbench_source_sha256: "63bfc7ab8f70307e2b7e5510f5cfe37237f6f08aba989fb46e5a883103380e22"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835861"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.17761v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "声学前端级联失真严重削弱检测性能，时间软对齐加频率结构约束在各阶段更稳定，但重度失真下仍有显著落差且未验证传输耦合。"
paper_digest_reader_sections: [{"heading":"真实通信流程为何比加性噪声更难防范伪造语音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双输入训练、单路推理与五环架构全览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"时间软对齐与频率结构约束的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"级联失真累积与跨阶段稳定性对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练数据策略、分支消融与一致性权重取舍","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证耦合与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Cyber Science and Engineering, Wuhan University, Wuhan, China"],"name":"Jun Xue"},{"affiliations":["School of Cyber Science and Engineering, Wuhan University, Wuhan, China"],"name":"Zhuolin Yi"},{"affiliations":["School of Cyber Science and Engineering, Wuhan University, Wuhan, China"],"name":"Yanzhen Ren"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Yihuan Huang"},{"affiliations":["Tongji University, ShanghaiU, China"],"name":"Jiayu Xiong"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Yi Chai"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Guanxiang Feng"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Jiajun Liu"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Tong Zhang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"220c870d1878b1773e0c844e6f85bf8d402199b17e46b4639d139955837da467","url":"/audio-research-portal/client/papers/2026-12-15/conference-3db899ff9a48afb03ff05c6a/citation.bib"},"citation.json":{"sha256":"b6b0b1ac0acef8e6ea5e1199aa42e18fed6e4b7ee8e56446b862aeba2a83e8ea","url":"/audio-research-portal/client/papers/2026-12-15/conference-3db899ff9a48afb03ff05c6a/citation.json"},"citation.ris":{"sha256":"32a614b151df3c5f5507f8fa7653a55a031119b904b8d99713ea58cee5d78e46","url":"/audio-research-portal/client/papers/2026-12-15/conference-3db899ff9a48afb03ff05c6a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a0a7e60f8d08a21f120e30ec01fd6a6ada84b7c37f1dd15031887aa5daf35470","url":"/audio-research-portal/client/papers/2026-12-15/conference-3db899ff9a48afb03ff05c6a/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835861"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835861"
paper_digest_conference_doi: "10.1145/3767308.3835861"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835861"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.17761v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d89a6743373dda41f85ae13da7f5c3f3a53b15f8a7d1ac28ad80011949aaa91e"
paper_digest_api_reader_plan_sha256: "589e0a410cedaa9c930c3c5d4ffd75b6b082417af3c198f30446ef198e8f3d21"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c4048fd6891971e0c5828d6a3fe9010b09b7d8b2c7acaf01d91b25f6b1c3769a"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7dab2d20e4e295d53396f3582c907955f2f043b447a01bb34bd70432ac990179"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5548b7431b03a9c0b34b1fe487e594c5a08bf7bca9d0b4c7553108bd6e31b9d6"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f23a54127ca6436f11caeb9eaf68daf50f3e260977db9501069ec8dfa211d016"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 时频一致性学习如何缓解声学前端失真下的语音伪造检测退化

> 英文题目：*Time-Frequency Consistency Learning for Robust Speech Deepfake Detection*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835861`
> DOI：`10.1145/3767308.3835861`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835861) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.17761v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.6/10 | 工程/实践 6.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jun Xue：School of Cyber Science and Engineering, Wuhan University, Wuhan, China
- Zhuolin Yi：School of Cyber Science and Engineering, Wuhan University, Wuhan, China
- Yanzhen Ren：School of Cyber Science and Engineering, Wuhan University, Wuhan, China
- Yihuan Huang：Wuhan University, Wuhan, China
- Jiayu Xiong：Tongji University, ShanghaiU, China
- Yi Chai：Wuhan University, Wuhan, China
- Guanxiang Feng：Wuhan University, Wuhan, China
- Jiajun Liu：Wuhan University, Wuhan, China
- Tong Zhang：Wuhan University, Wuhan, China

## 📌 核心摘要

**问题与瓶颈：** 语音深度伪造检测以采集语音波形为输入，输出真品与伪造二分类，需捕捉合成与转换留下的伪造痕迹。既有鲁棒性评测多建模为加性噪声，忽略真实实时通信中声学前端（acoustic front-end, AFE）级联流水线的非线性变换。原文模拟回声消除、噪声抑制、自动增益控制与语音活动检测（voice activity detection, VAD）依次级联，指出时域上 VAD 裁剪与增益重分布导致片段级偏移与非刚性错位，频域上抑制与残留同时削弱谐波连续性与谱结构，使依赖局部单特征的表示稳定性失效。

**核心思路与方法架构：** 与最接近的清晰训练 XLSR_AASIST 基线相比，本文增量是保留判别分类的同时增加双分支时频一致性约束，推理时去掉一致性分支。沿单条样本 LA_E_1184038.wav 追踪，原文未披露采样率故不推算秒级张量长度，洁净与经 AFE 失真语音经共享特征编码器得到帧级表示 \(F_c\) 与 \(F_d\)。时间分支以双向交叉注意力建模跨时依赖，用 \(Q_s K_r^\top / \sqrt{D}\) 加权聚合对方证据并以余弦距离度量差异，频率分支将特征重组为频率向表示后展平，以线性中心核对齐（linear centered kernel alignment, CKA）约束二阶结构，联合损失同时优化两路交叉熵与一致性项，属离线文件级处理，未说明流式与冻结范围。

**关键实验与核心代价：** 在 ASVspoof2019 LA 评估集同一划分下，以等错误率（Equal Error Rate, EER，越低越好 ↓）计，vad 子组本文方法为 9.78%，低于同骨干清晰训练对照的 22.20%。同一划分 noisy 子组本文方法 EER 为 3.87%，低于混合数据对照 Mix 的 6.95%。以曲线下面积（Area Under the Curve, AUC，越高越好 ↑，原文以 0-100 尺度报告）计，vad 子组本文方法为 96.40，高于清晰训练对照的 86.59。代价方面，clean 子组本文方法 EER 为 0.55%，高于清晰训练对照的 0.23%。超参数 \(\lambda\) 取 0.3 时各阶段最稳，过小约束不足，过大损伤判别力，双输入与一致性模块仅用于训练，推理无额外开销。

**适用边界与深读导览：** 结论成立于 ASVspoof2019 LA 模拟 AFE 条件，训练与开发集用房间声学模拟与 MUSAN 噪声 5-20 dB，评估集用房间脉冲响应与 DNS 噪声，未覆盖真实通信、编解码与丢包耦合及跨语种跨数据集情形。代码已公开可复现流水线，检测任务无需主观听感评测。值得深读的是时间软对齐与频率结构约束在重度级联下是否各自独立成立，以及混合数据增益与一致性增益如何分离。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/JunXue-tech/TFCL> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 真实通信流程为何比加性噪声更难防范伪造语音

语音伪造检测的输入为一段语音波形，输出为真伪二分类分数，主流做法采用前端特征提取加后端分类，依托自监督表征与图注意力等结构在受控条件下不断提升准确率，近年来开始关注噪声环境下的鲁棒性，但多将退化建模为加性噪声，典型案例如 2025 年视频会议中伪造总裁声音实施的 499,000 美元诈骗，凸显实时通信部署的必要性，而真实系统中语音在编码前须经过回声消除、噪声抑制、自动增益控制与语音活动检测级联处理，其非线性与时频耦合变换会扭曲或抑制关键伪造痕迹。

为看清前端各阶段如何逐步侵蚀频谱与韵律，下段展示同一条语音在干净与四个处理阶段后的语谱对比，横轴为时间而纵轴为频率，请先注意各子图白色方框标出的能量衰减、谐波断裂与残留噪声区域，再对比从上到下颜色由亮转暗的整体趋势，为后文时间与频率分工提供直观依据。

[![原论文 Figure 1：Spectrogram visualization of the utterance LA_E_1184038.wav across different front-end processing…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-1.png)

*论文图 1：同一语音在干净与回声消除、噪声抑制、自动增益控制、语音活动检测后的语谱对比（原论文 Figure 1）。*

该组语谱横轴为时间，纵轴为频率，亮黄色与红色表示高能量，深紫色表示低能量或静音，子图（a）为干净语音，谐波与能量分布连续完整，子图（b）为回声消除后，中央大白框内连续语音能量被大幅衰减甚至出现长静音段，同时伴随残留噪声，子图（c）为噪声抑制后，高频背景噪声受抑但横向长框显示谐波连续性下降与局部能量不均，低频仍有残留，子图（d）为自动增益控制后，左侧与中央框显示既有失真被非线性增强，能量重分布削弱自然起伏，子图（e）为语音活动检测后，中央框显示分段移除非语音区间后节奏与整体韵律被进一步改变。

上述累积表明前端失真并非单一类型，而是时间依赖断裂与频率结构畸变的耦合偏移，时间上片段级裁剪与非线性增益带来非刚性错位，频率上谱线索被压制或扭曲并改变通道间关系，因此本文不追求波形或帧级严格等价，而求判别表征在处理前后保持稳定并抗干扰无关变化，为后文双分支约束提供动机。

### 双输入训练、单路推理与五环架构全览

对照最近的自监督加后端分类做法，本文保留共享前端提取帧级表征加后端分类的基本范式，后端仍采用 AASIST 架构，替换之处在于训练期引入双分支一致性学习，分别处理时间错位与谱结构畸变，原文未披露采样率、帧长、步长、码率、通道数与特征维度具体取值，也不涉及前瞻窗口与码本设计，目标是学到处理前后稳定的伪造判别表征而非波形重建。

下段为训练期整体架构与两分支细节，请先定位左侧双波形输入与共享编码器，再看右侧时间分支与频率分支如何分别输出余弦距离与结构损失，注意虚线模块仅训练使用，推理时移除而不增加开销，为理解张量流向奠定基础。

[![原论文 Figure 2：Overview of the proposed framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-2.png)

*论文图 2：训练期双输入架构与时间注意力、频率结构两分支的损失去向示意（原论文 Figure 2）。*

左侧干净与失真波形以不同颜色区分，经共享 SSL 编码器得到帧级特征 \(F_c\) 与 \(F_d\)，形状为 \(B \times T \times F\)，其中 \(B\) 为批大小，\(T\) 为时间步数，\(F\) 为特征维度，经虚线时间频率一致性模块后进入 RawNet 编码器、图注意力模块与线性分类层，输出两路交叉熵损失，右侧上半时间分支含 \(Q\)、\(K\)、\(V\) 相乘、softmax 加权与归一化，最终求余弦距离得双向损失，右侧下半频率分支经共享线性层、展平、中心化与格拉姆矩阵得到 \(F \times F\) 结构并输出一致性损失，注双输入与一致性模块推理时移除。

以 1 秒语音为例，设输入为同一条语音的干净版本与前端失真版本，经共享编码器得到时间步数为 \(T\)、维度为 \(D\) 的帧级序列，原文未给具体数值故不假设，时间分支建模跨时间依赖以应对分段移位，频率分支保留通道间二阶关系以应对谱畸变，两路约束与分类损失联合优化并回流共享编码器，原文未明确冻结边界，推理时仅单路语音经编码器与后端分类，无需交叉注意力与格拉姆计算，故不引入额外开销。

### 时间软对齐与频率结构约束的分工

#### 时间依赖一致的分工与一步运算

本文把干净语音记为 \(x_c\)，把经声学前端处理后的失真语音记为 \(x_d\)，目标不是波形相同或逐帧相等，而是学习处理前后稳定的伪造判别表征，在保留伪造语义的同时容忍前端引入的无关变化。时间域的主要困难是分段裁剪与非线性增益带来的非刚性错位，严格逐帧等价会误伤语义，因而需要关系感知的柔性匹配，以跨时间依赖缓解时间依赖断裂。

具体做法是干净语音与失真语音先经共享编码器得到帧级表征 \(F_c\) 与 \(F_d\)，记源目标对 \(F_s\)，\(F_r\) 取 \(F_c\)，\(F_d\) 与 \(F_d\)，\(F_c\) 两种方向，分别刻画由干净指向失真以及由失真指向干净的依赖。在每个方向上，以源域特征构造查询，以目标域特征构造键与值，查询与键相乘后经尺度缩放与归一化指数加权，再对值做加权求和，得到 \(F_{s→r}\)。

该表征聚合来自对方的支撑证据，但仍保留源域的伪造语义，而非把两域压成相同嵌入。随后计算该表征与原 \(F_s\) 之间的余弦距离得到单向损失，两向平均即得最终时间损失，并用于驱动共享编码器更新。当错位增大时，硬对应迅速失效，而加权聚合仍能找到可参照的支撑，从而在下游保持稳定的伪造判别能力。

前端链路按回声消除、噪声抑制、自动增益控制与语音活动检测顺序级联，排序依据干扰依赖关系，结构化回声先消除，非相关噪声随后抑制，增益控制再归一化幅度，语音活动检测最后切分活跃段以减少冗余编码与传输。该顺序使时间扰动逐级累积，增益重分布削弱自然动态起伏，活动检测切除静音并改变节奏，从而打断原有时间依赖并造成分段级偏移。

#### 频率结构一致的分工与一步运算

频率域的困难是噪声抑制与回声消除在抑制干扰的同时削弱或扭曲关键谱线索，扰动主要改变通道间结构关系，而非单点偏移，因而逐点匹配并不合适。做法是先经共享线性映射得到频率朝向表征，再展平为 \(X_c\) 与 \(X_d\)，经中心化后构造格拉姆矩阵，以线性中心核对齐度量二阶结构相似，损失为 1 减相似度。当相似为 1 时损失为 0，结构越无关损失越大。该约束与时间分支互补，共同维持处理前后谱关系稳定并保留全局判别结构。

语谱观察支撑上述分工，回声消除在压制回声的同时衰减连续语音能量并留下较长静音与残留噪声，噪声抑制使高频背景更干净但谐波连续性下降且局部能量不均、低频仍有残留，增益控制在已有失真上进一步非线性增强并重平衡各段能量，活动检测在非自然静音上再切分并扰动韵律。上述变化不是孤立单点漂移，而是跨通道与跨时间的耦合畸变。

联合目标为两路交叉熵加上权重 \(\lambda\) 调制的时间损失与频率损失，\(\lambda\) 取 0.3，用于平衡判别能力与不变性。训练采用双输入设计以学习一致性，推理转为单路前向并移除一致性模块，故不引入额外计算开销。评测采用等错误率与曲线下面积，前者越低越好，后者越高越好。独立模块单独作用时退化有限，级联后退化远超单项之和，故不可简单相加，也未涉及按说话人平均的口径。

两路分类损失分别守护干净与失真分支的伪造可分性，时间分支以双向柔性匹配降低时间依赖偏移，频率分支以二阶关系约束缓解谱结构畸变，三者联合优化使表征兼顾判别与稳定。双输入与一致性模块仅在训练出现，推理恢复单路并彻底移除，因而部署不增加前向负担，该训练与推理方向不可颠倒。

后端分类器采用 AASIST 架构，前端共享编码器在干净分支辅以 RawBoost 数据增强以提升复杂声学条件下的稳定性。权重过小则约束不足而偏向分类目标，权重过大则限制判别能力，需在验证集上权衡，重度失真下仍有落差表明不变表征尚未完全解耦，未来需结合传输效应联合优化。

### 级联失真累积与跨阶段稳定性对比

#### 评测协议与公平性前提

评测采用 ASVspoof2019 LA 数据集，包含训练、开发与评测三个子集，评测集引入未见说话人与伪造算法，回声模拟在训练与开发集采用房间声学模拟，在评测集采用房间脉冲响应卷积加延迟与能量衰减，噪声在训练与开发集来自 MUSAN 语料且信噪比在 5 dB 至 20 dB 范围内随机采样，在评测集来自 DNS 数据集的 AudioSet 与 Freesound 声源并采用轮询遍历且信噪比服从均匀分布，前端四个模块以回声消除到噪声抑制到自动增益控制到语音活动检测的顺序级联，指标为 EER（等错误率，\(↓\) 越低越好）与 AUC（曲线下面积，\(↑\) 越高越好），基线除复现项外均使用公开预训练权重，本文未做人工听测，仅用客观指标。

下表精简为干净、噪声叠加后、语音活动检测后三个阶段，保留两条代表性基线以呈现从理想到真实条件的落差，列顺序与原表一致，数值保留 2 位小数，其中干净反映理想性能，噪声叠加反映中期干扰，语音活动检测后反映级联末端的累积效应，便于观察自监督前端的缓解作用与剩余差距。

| Model | clean EER↓ | clean AUC↑ | noisy EER↓ | noisy AUC↑ | vad EER↓ | vad AUC↑ |
| --- | --- | --- | --- | --- | --- | --- |
| AASIST [15] | 0.83 | 99.93 | 17.55 | 90.41 | 47.11 | 54.97 |
| XLSR_AASIST [22] | 0.23 | 99.97 | 6.31 | 97.84 | 22.20 | 86.59 |

在干净条件下，AASIST 的 EER 为 0.83%，XLSR_AASIST 的 EER 为 0.23%。在噪声叠加后，AASIST 的 EER 为 17.55%，XLSR_AASIST 的 EER 为 6.31%。在语音活动检测后，AASIST 的 EER 为 47.11%，XLSR_AASIST 的 EER 为 22.20%。在语音活动检测后，AASIST 的 AUC 为 54.97，XLSR_AASIST 的 AUC 为 86.59。上述落差表明理想性能无法直接迁移，自监督前端显著缓解但仍远高于干净，例外是回声消除后部分阶段优于回声阶段，呈现非单调，说明退化来自级联耦合而非单模块独立作用，原文未报告方差与置信区间，也未耦合编解码与丢包条件。

#### 特征分布稳定性

为直观呈现表征空间如何随流程推进而漂移，下段展示基线与所提方法在七个阶段的二维嵌入分布，横向从左至右为干净到语音活动检测后，纵向上下分别为基线与所提方法，请对比上下两排从左至右的簇形变化，注意右侧蓝色点群的存续差异，为理解稳定性提供直观依据。

[![原论文 Figure 5：t-SNE \[26\] visualization of feature distributions across different AFE stages, with XLSR+AASIST…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-4.png)

*论文图 4：基线与所提方法在七个前端阶段的特征分布二维嵌入对比（原论文 Figure 5）。*

上排基线在子图（a）干净时簇相对紧凑且右侧可见蓝色小簇，随子图（b）回声到子图（g）语音活动检测后推进，簇被逐步拉伸交叠，至子图（g）几乎坍缩为单团而蓝色难辨，表明其拟合特定分布决策边界，对扰动敏感，下排所提方法在子图（a）干净时已呈多岛分散形态，但跨子图（b）至子图（g）整体布局变化较小，右下蓝色点群相对位置得以保留，表明其学习跨条件不变空间而非特定分布边界，从而维持级联失真下的判别能力。

### 训练数据策略、分支消融与一致性权重取舍

#### 数据策略与组件贡献

消融覆盖三类因素，一是同一 XLSR_AASIST 骨干下 3 种可运行训练策略，分别为仅用干净、仅用前端失真与混合，二是跨骨干泛化，涉及 XLSR_Nes2Net 与 XLSR_MultiConv 骨干，三是组件去除，涉及去掉时间一致性、去掉双向注意力、去掉注意力与去掉频率约束，评价贯穿干净到七个前端阶段，以隔离数据、架构与约束各自的作用。

下表精简为干净、噪声叠加后、语音活动检测后三个阶段，保留同一骨干下 3 种可运行训练策略，列顺序与原表一致，混合行名与小数点均按原文核对，其中干净反映理想性能，噪声叠加反映中期干扰，语音活动检测后反映累积末端，便于观察数据策略的得失与代价。

| Model | clean EER↓ | clean AUC↑ | noisy EER↓ | noisy AUC↑ | vad EER↓ | vad AUC↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Clean-only | 0.23 | 99.97 | 6.31 | 97.84 | 22.20 | 86.59 |
| AFE-only | 7.06 | 97.30 | 9.92 | 95.92 | 11.84 | 94.81 |
| Mix | 0.52 | 99.95 | 6.95 | 97.93 | 17.39 | 90.33 |

在干净条件下，仅用干净训练的 EER 为 0.23%，仅用前端失真训练的 EER 为 7.06%，混合训练的 EER 为 0.52%。在噪声叠加后，仅用干净训练的 EER 为 6.31%，仅用前端失真训练的 EER 为 9.92%，混合训练的 EER 为 6.95%。在语音活动检测后，仅用干净训练的 EER 为 22.20%，仅用前端失真训练的 EER 为 11.84%，混合训练的 EER 为 17.39%。在语音活动检测后，仅用干净训练的 AUC 为 86.59，仅用前端失真训练的 AUC 为 94.81，混合训练的 AUC 为 90.33。仅用失真训练在干净时最差，说明牺牲干净性能，混合虽缓解但在重度失真下仍显著高于干净，表明简单混合不足以应对分布偏移，原文未报告方差，组件去除均导致退化，其中时间分支与频率约束互补。

#### 一致性权重取舍

为理解分类与一致性约束的权衡，下段展示一致性权重从 0.1 至 0.9 变化时 7 个条件的等错误率曲线，横轴为权重而纵轴为等错误率，请注意 0.3 处的整体低谷与语音活动检测后曲线的显著高位，为选择权重提供依据。

[![原论文 Figure 6：Results of hyperparameter λunder various AFE conditions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/d6a3feec7c5a/figure-5.png)

*论文图 5：一致性权重从 0.1 至 0.9 变化时七个条件的等错误率曲线（原论文 Figure 6）。*

该单面板折线横轴为权重 0.1、0.3、0.5、0.7 与 0.9，纵轴为 EER（%），范围为 0 至 12%，代表语音活动检测后条件的曲线全程最高，在 0.9 处达到约 12% 的全图最高点，在 0.3 处回落至约 8% 至 9% 的低位，代表干净条件的曲线全程最低，在 0.3 处约为 0.5%，在 0.9 处升至约 1.7%，其余 5 条多在 0.3 处处于低谷，过小则约束不足而依赖分类目标，过大则限制判别能力，故 0.3 最稳定。

### 假设边界、未验证耦合与复现前提

#### 适用边界与未耦合因素

本文把前端处理建模为统一模块并隔离分析，聚焦时间依赖断裂与频率结构畸变两类偏移，假设失真可通过跨条件不变表征缓解。实际实时通信系统中前端处理还与编解码压缩、丢包与带宽限制等网络传输效应交织，交织后失真更复杂，联合建模仍是未来重要方向，有待后续系统评估。

分析表明前端失真具有较强的时间频率耦合特征，并经级联逐级放大，最终破坏伪造判别表征。论文以 2025 年视频会议中伪造首席执行官声音实施 499,000 美元诈骗的案例说明实时通信场景的潜在风险，强调在真实部署中保持高可靠性的必要性，而现有模型在理想条件下性能优异但难以直接迁移。

不同训练数据策略对比表明，单靠数据混合不足以应对分布偏移，仅用干净数据在干净条件下最优但在前端处理下急剧退化，仅用前端失真数据在部分条件下改善但整体不稳，混合训练部分缓解却在重度失真下仍有明显落差。一致学习在各阶段保持更稳，说明需显式约束跨条件不变性，而非仅扩充样本构成。

#### 模拟贴近性与评测局限

模拟流程贴近真实通信系统，评测采用 ASVspoof2019 LA 数据集，训练与开发集采用房间声学模拟构造回声，评测集采用房间脉冲响应卷积叠加延迟与衰减，噪声分别采用 MUSAN 语料在 5 至 20 dB 内随机采样与 DNS 语料轮询采样。模块按回声消除、噪声抑制、自动增益控制与语音活动检测顺序级联，排序依据干扰依赖关系，结构化回声先消除，非相关噪声随后抑制，增益控制再归一化幅度，语音活动检测最后切分活跃段以减少冗余编码与传输。

回声构造区分训练与评测，训练与开发集以虚拟声学环境模拟多径传播并以延迟与衰减叠加回声，评测集以房间脉冲响应卷积叠加延迟与衰减形成麦克风信号，噪声分别以语料随机采样与轮询采样控制信噪比。标准实现级联更贴近真实链路并提供可控统一框架，但仍未覆盖真实设备与长期运行差异。

真实设备差异、实时延迟与长期运行稳定性未经验证，评测仅用客观等错误率与曲线下面积，未做人工听感评测，也未采用神经代理指标，缺方差、置信区间与失效案例剖析。例如 AASIST 的等错误率由 0.83% 升至 47.11%，基于自监督的 XLSR-AASIST 由 0.23% 升至 22.20%，表明理想指标难以迁移。所给材料未见附录，附录细节以原文实际披露为准。

#### 复现前提与工程取舍

复现前提需区分三件事，作者资源当前可用且文档完整并覆盖安装、推理与微调能力，基线除复现项外均使用公开预训练权重，本文方法权重是否提供下载以仓库实际内容为准。训练在 NVIDIA RTX 4090 GPU 上完成，采用自适应矩估计优化器，学习率取 \(1 \times 10^{-6}\)，权重衰减取 \(1 \times 10^{-4}\)，最多训练 100 个轮次并以 10 个轮次无提升提前停止，一致性权重取 0.3，推理移除一致性模块故无额外开销，建议按仓库说明复现并对照基线验证。

跨后端验证表明一致学习不绑定单一架构，在不同后端上均降低各阶段等错误率，且随失真累积改善更明显，说明时间依赖匹配与频率结构约束具有互补通用性。选型需结合目标场景复测，以充分估计级联放大的真实风险。

工程选型上，自监督前端可缓解但无法根除级联退化，需联合时间与频率约束以维持跨条件稳定，不可仅凭干净性能选型。混合训练虽能部分缓解，但在自动增益控制与语音活动检测等重度失真下仍有明显落差，表明简单混合不足以应对分布偏移。部署时应考虑前端与传输联合失真，并在目标场景复测后再做取舍，否则会低估真实风险。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与特征维度具体取值，也未报告前瞻延迟、RTF 与显存开销，仅给出帧级特征形状为 \(B \times T \times F\)、频率分支形状为 \(F \times B \times T\) 与 \(F \times F\) 格拉姆矩阵，推理时移除一致性模块故无额外计算开销。
- **训练与评测数据**：训练与评测采用 ASVspoof2019 LA 数据集，包含训练、开发与评测三个子集，评测集引入未见说话人与伪造算法，训练与开发集回声采用房间声学模拟，评测集采用房间脉冲响应卷积加延迟与能量衰减，训练与开发集噪声来自 MUSAN 语料且信噪比在 5 dB 至 20 dB 范围内随机采样，评测集噪声来自 DNS 数据集的 AudioSet 与 Freesound 声源并采用轮询遍历且信噪比服从均匀分布，干净分支训练时应用 RawBoost 数据增强。
- **算力与训练耗时**：所有实验在 NVIDIA RTX 4090 GPU 上进行，最多训练 100 轮，若连续 10 轮无性能提升则提前停止，原文未披露 GPU 数量、整批耗时与单条时延。
- **核心超参数与配置**：采用 Adam 优化器，学习率为 \(1 \times 10^{-6}\)，权重衰减为 \(1 \times 10^{-4}\)，一致性权重 \(λ\) 取 0.3，后端分类器采用 AASIST 架构，前端为 XLSR 特征提取器，原文未披露批大小、层数、维度与码本取值，也未涉及温度参数。
- **推理速度与部署开销**：双输入设计与一致性模块仅用于训练，推理时移除故不引入额外计算开销，原文未披露 RTF、延迟、吞吐、显存占用与参数量具体数值。
- **开源产物与协议状态**：作者资源当前可用，已公开代码仓库，文档完整并覆盖安装、推理与微调能力，基线除复现项外均使用公开预训练权重，本文方法权重是否提供下载以仓库实际内容为准，系统能否直接运行取决于环境配置。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一划分 vad 子组 EER 由 22.20% 降至 9.78% 且 AUC 由 86.59 升至 96.40，noisy 由 6.31% 降至 3.87%，重度级联下增益可核对。

- 核心优势：直接消融中去掉时间分支 vad 回升至 10.48%，去掉频率分支回升至 10.99%，去掉注意力回升至 11.56%，双分支互补成立且推理移除无额外负担。

- 主要短板：clean 子组 EER 为 0.55% 高于清晰训练对照 0.23% 与 Mix 对照 0.52%，存在清晰代价，并非全指标最优须并列说明。

- 主要短板：全部定量结论依赖 ASVspoof2019 LA 单基准模拟 AFE，未见真实会议系统数据与跨数据集分语种验证且无统计检验。

- 主要短板：频率分支映射 φ 具体结构与 CKA 中心化 HSIC 估计细节未披露，RawBoost 配置与 XLS-R 冻结范围批量调度等关键复现配置缺失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
