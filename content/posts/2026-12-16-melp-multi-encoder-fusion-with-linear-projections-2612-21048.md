---
title: "MELP: Multi-encoder fusion with linear projections for cross-lingual and gender-constrained face-voice association"
date: 2026-12-16
draft: false
tags: [人脸与声音身份关联, 模型融合, 对比学习, 跨语言]
categories: [论文速递]
description: "MELP 冻结十二个互补编码器并只训练两个线性塔，以同性别对比与困难批次在官方评测达到 13.82% 平均 EER，但同性别孟加拉语仍最难且推理代价未披露。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21048"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多编码器融合与线性投影的人脸—语音关联：同性别与跨语言约束下的解读"
paper_digest_original_title: "MELP: Multi-encoder fusion with linear projections for cross-lingual and gender-constrained face-voice association"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21048v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21048v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21048v1.pdf"
paper_digest_version_manifest_sha256: "162149c029f62e23f974664ceca0a0d819a66f4f3b9e542a0ebc491d03ee1717"
paper_digest_primary_task: "人脸与声音身份关联"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.face-voice-association","label":"人脸与声音身份关联"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"}]
paper_digest_primary_method: "模型融合"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "MELP 冻结十二个互补编码器并只训练两个线性塔，以同性别对比与困难批次在官方评测达到 13.82% 平均 EER，但同性别孟加拉语仍最难且推理代价未披露。"
paper_digest_reader_sections: [{"heading":"随机负例约一半性别不同：模型可能靠性别和语言走捷径","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"十二个冻结编码器分块拼接，两个线性塔对齐到同一个 256 维空间","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"同性别对比损失、困难批次与属性评分，把目标推向同性别内部排序","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"只更新两个线性塔，多语言训练数据刻意留出孟加拉语","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"官方平均 EER 为 13.82%，语言切换代价小，性别约束代价大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"剩余瓶颈在同性别内部区分，部署代价仍有未报告项","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Engineering, Khulna University of Engineering & Technology, Khulna, Bangladesh"],"name":"Md. Nayeem"},{"affiliations":["Department of Computer Science and Engineering, Khulna University of Engineering & Technology, Khulna, Bangladesh"],"name":"Md. Shakhoyat Rahman Shujon"},{"affiliations":["Department of Computer Science and Engineering, Khulna University of Engineering & Technology, Khulna, Bangladesh"],"name":"Sheikh Md. Galib Mahim"}]
paper_digest_abstract_sha256: "6c85abc82d4b3fa9cab398cb02ea9d2056bb0bb531a271533be19f20cb53cdb1"
paper_digest_sidecars: {"citation.bib":{"sha256":"870e2515c1f619c1d16e71caa23c6ae54352fd49dc142e984189dc3e97586d47","url":"/audio-research-portal/client/papers/2026-12-16/2612-21048/citation.bib"},"citation.json":{"sha256":"58aec1375d36784209e8303d02fa021d1ba110c267643e335223f858e489a41c","url":"/audio-research-portal/client/papers/2026-12-16/2612-21048/citation.json"},"citation.ris":{"sha256":"ba50add673a68522f82db7ae0006456bb9c143103030b252f532076c64a00bde","url":"/audio-research-portal/client/papers/2026-12-16/2612-21048/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"207a7acc47dbda7acaac6fa808141d7011423b46f3772cb4e2dceffcc4e2592e","url":"/audio-research-portal/client/papers/2026-12-16/2612-21048/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "60f6d6945831924a276017fad3c9ec92df5a1870be2ad6bb9c8d27f4e11b7893"
paper_digest_api_reader_plan_sha256: "011d53d3316e6049b0b23751db7d75b3ddb85fb61bc104ee233e572b8668591b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "84c2ac3c4bbc48c7876e789d74f60fa031d936bf1b64411feb8f51722a70ebf1"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cbf075ef364436f6555320e05bad5e537924cd9a113aa20f0a7f85f5e4bc6d72"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cc07d023c3f737bf8fea52568ebc30c7630cc9fe137b1a84fa649bb6b8ca972b"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8801869deb1fd407eee8bfb263e27ce97c7b474302ae54ca5ebfaa665464db1c"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多编码器融合与线性投影的人脸—语音关联：同性别与跨语言约束下的解读

> 英文题目：*[MELP: Multi-encoder fusion with linear projections for cross-lingual and gender-constrained face-voice association](https://arxiv.org/abs/2612.21048v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[人脸与声音身份关联](/audio-research-portal/papers/?concept=task.face-voice-association)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 6.7/10 | 技术严谨 7.0/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 8.0/10 | 可复现 7.4/10 | 工程/实践 6.1/10


## 👥 作者与机构

- Md. Nayeem：Department of Computer Science and Engineering, Khulna University of Engineering & Technology, Khulna, Bangladesh
- Md. Shakhoyat Rahman Shujon：Department of Computer Science and Engineering, Khulna University of Engineering & Technology, Khulna, Bangladesh
- Sheikh Md. Galib Mahim：Department of Computer Science and Engineering, Khulna University of Engineering & Technology, Khulna, Bangladesh

## 📌 核心摘要

**问题与瓶颈：** 人脸-声音关联用于判断 1 张人脸图像与 1 段语音是否来自同一说话人，输入为视觉人脸与声学语音，输出为是否同人的验证判定。现有路线易依赖性别与语言等非身份线索，在随机负样本对中两者性别约半数时间不同，语音嵌入还可能携带所说语言信息，导致模型靠捷径得分。FLAG 2027 挑战进一步收紧评测，测试集使用未见说话人与未听过语言 Bengali，并设置性别受限试验，使全部负样本对来自与真说话人相同性别，迫使模型在性别线索失效时仍能区分身份。

**核心思路与方法架构：** 核心洞察是冻结编码器已保留年龄、体型等部分可听外观线索，只需轻量线性对齐并以同性别难例迫使排序聚焦身份，无需重训大模型。人脸侧融合 6 个块、语音侧融合 8 个块，各块经 L2 归一化、按训练均值居中、再归一化并按 1/√k 缩放等权拼接，得到 4,864 维人脸向量与 5,056 维语音向量，语音最长取 6 s 并对超长部分以 3 s 窗口平均。两条线性塔各经丢弃率为 0.7 的输入 Dropout、线性映射到 256 维与 L2 归一化，仅 2.5 M 参数可训练，12 个编码器全程冻结。训练采用温度 τ = 0.05 的多正例监督对比损失，包含全部负样本与仅同性别负样本两个视图，并在 35% 更新中以锚点身份的 63 个最近同性别邻居构造难批，直接抑制靠性别分离得分的捷径。推理在标准列表上以余弦相似度叠加性别一致与年龄差属性项打分，其中 wg = 0.06、wa = 0.01，在性别受限列表上性别权重 wg 取 0、年龄权重 wa 保持 0.01，整体为离线成对打分。

**关键实验与核心代价：** 在官方评测集平均等错误率（EER ↓）上，MELP（ours）为 13.82%，FOP 基线为 35.32%，MELP 低于 FOP，作者报告排名第一。在同一官方评测的 Standard English 子组 EER 上，MELP（ours）为 10.20%，FOP 为 29.10%，MELP 低于 FOP。在同一评测的性别受限 Bengali 子组 EER 上，MELP（ours）为 18.72%，FOP 为 39.90%，MELP 低于 FOP，该子组为 MELP 四个子组中 EER 数值最高的子组。本任务为同人验证判定，不涉及语音质量 MOS 主观听测或 UTMOS 等神经代理指标，故无主客观对比。主导代价极低，可训练量仅 2.5 M 参数，在 1 张 RTX 4070（12 GB）上 1,000 次更新约 15 分钟完成，验证集上 3 个随机种子平均 EER 为 11.12%，标准差为 0.17。

**适用边界与深读导览：** 结论成立前提为未见说话人、未听过 Bengali 与性别受限试验并存，跨语言退化较小而同性别约束下退化更大，性别受限 Bengali 试验最难，模型仍依赖预测性别构造难例与打分。作者推测关闭该差距可能需要性别之外线索，该句为推测而非实测结论。有代码与模型仓库可对照复现现象，但本文不提供音频 Demo 页试听。深读应重点核查多编码器等权融合与同性别难批如何抑制性别分离而保留身份排序，以及属性辅助打分在标准与性别受限列表中的不同启用条件。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/codernayeem/MELP> — 链接可访问（HTTP 200）；含权重文件（.pt）

- 模型相关资源：<https://github.com/codernayeem/MELP> — 链接可访问（HTTP 200）；含权重文件（.pt）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 随机负例约一半性别不同：模型可能靠性别和语言走捷径

人脸—语音关联的任务对象是一对人脸图像与语音段，系统为每一对输入计算相似度分数，评测阶段依据阈值形成接受或拒绝的决定。等错误率（EER）取误接受率与误拒绝率相等时的错误率，数值越低表示真匹配分数与假匹配分数的分离程度越高。说话人识别在已知身份集合中选择标签，人脸—语音关联面对未见说话人的人脸与语音组合，比较的是两段跨模态嵌入的接近程度。FLAG 2027 测试集包含未见说话人，孟加拉语在训练阶段刻意留出，分数需要迁移到未听语言上保持可用。

#### 捷径从哪里来

性别是最直接的捷径来源。随机负例中假配对的人脸与语音约有一半性别不同，模型学习男声与女声的区分即可在约一半假配对上获得优势，同性别说话人的细微差异仍需额外线索区分。性别约束列表中每个负例都来自与真说话人同性别的另一位说话人，真配对与假配对共享性别条件，分数差异转而依赖年龄、体型、音色等身份线索。原文指出随机负例性别不同的比例约为二分之一，这一比例解释了普通列表容易获得高分的原因。

语言构成第二条捷径。语音嵌入同时携带说话人身份与所说语言信息，语言差异可能被模型当作身份差异使用。先前 FAME 挑战在 MAV-Celeb 上测试未听过的乌尔都语和德语，FLAG 2027 采用英语与孟加拉语划分并新增同性别约束列表。训练数据包含多种南亚语言，模型从相邻语言学习跨语言对应，孟加拉语发音与声学模式来自迁移经验。评估需要分别呈现语言切换带来的分数变化，以及性别条件一致时剩余的身份信息量。

#### 已有路线留下什么缺口

已有方法多从单个冻结人脸编码器和单个语音编码器提取固定特征，再训练融合、投影或单分支网络。后续系统采用关键说话人分离清理音频、按年龄与性别一致程度调整分数、结合冻结编码器与年龄—性别特征，或在阿拉伯语 VoxBlink 数据上适配基础模型。人脸识别模型往往弱化年龄与体型等外观信息，人脸—语言和图像—文本模型可能保留这类信息；语音侧单一说话人嵌入可能忽略可听见的年龄与性别相关线索。单编码器特征的覆盖范围决定了互补线索的上限。

#### 多编码器如何分工与合并

系统把 12 个冻结编码器的输出按块拼接。人脸侧共有 6 块，来自人脸识别、人脸—语言与图像—文本三类模型；语音侧共有 8 块，包括 4 个说话人编码器与 4 层副语言 wav2vec2 特征。每块先做 L2 归一化，再减去训练集均值并重新归一化，最后按 \(1/\sqrt{k}\) 缩放，人脸侧 \(k=6\)、语音侧 \(k=8\)。拼接得到 4,864 维人脸向量与 5,056 维语音向量，每块权重相等，维度较高的块保持相同贡献权重，融合发生在拼接与归一化阶段，配对打分发生在投影之后。

拼接向量分别送入人脸塔与语音塔。两塔都先以 \(p=0.7\) 的概率进行输入丢弃，再用线性层映射到 256 维共享空间，最后做 L2 归一化，余弦相似度随即可计算。12 个编码器保持冻结，训练更新集中在两座线性塔，参数量为 2.5 M。推理阶段同一对人脸与语音各经过一座塔，两个 256 维向量计算余弦值形成基础分数，属性项在标准列表上叠加到基础分数，流程顺序是块拼接融合、线性投影、逐对余弦打分。

各编码器的输入处理各有口径。人脸侧 ArcFace 使用对齐后的 112×112 人脸并做翻转平均，其余视觉模型使用较宽松的裁剪；语音侧说话人编码器对不超过 6 s 的语音整段提取嵌入，超过 6 s 时平均 3 s 窗口的嵌入，窗口步长为 1.5 s；wav2vec2 特征在时间维度上平均。冻结特征提取阶段完成这些处理，线性塔接收已经归一化并拼接的块向量，复现时需要逐块对齐输入方式与窗口设置。

### 十二个冻结编码器分块拼接，两个线性塔对齐到同一个 256 维空间

核心取舍是冻结 12 个编码器，只训练两个线性投影塔。人脸塔 \(f\) 与语音塔 \(v\) 结构相同，先进行输入丢弃（\(p=0.7\)），再用线性映射把拼接向量压到 256 维，最后做 L2 归一化。可训练参数为 2.5 M，训练在公开多语言数据上几分钟完成。梯度流向两座塔，编码器参数保持固定，每块互补信息以固定形式进入融合层，训练成本集中在低维投影层，编码器偏差由冻结特征决定，线性塔通过权重组合调节各块贡献。

#### 人脸侧六个块与语音侧八个块

人脸侧六个块来自人脸识别、人脸—语言与图像—文本三类模型。FaceNet 与 ArcFace R100 各输出 512 维，FaRL B/16 输出 512 维，OpenCLIP H/14 与 PE-Core L/14 各输出 1,024 维，MetaCLIP 2 bigG/14 输出 1,280 维。六块维度相加为 \(512+1024+1024+1280+512+512=4864\)，拼接后人脸向量为 4,864 维。ArcFace 处理对齐后的 \(112\times112\) 人脸并做翻转平均，其余视觉模型使用较宽松裁剪，对齐输入强调身份几何，宽松裁剪保留年龄与体型线索。

语音侧八个块由四块说话人编码器与四块副语言 wav2vec2 特征组成。WeSpeaker ResNet-293 与 ResNet-34 各 256 维，VoxBlink2 SimAM-ResNet-100 为 256 维，ECAPA-TDNN 为 192 维。年龄—性别 wav2vec2 取第 6、12、18 层，情绪 wav2vec2 取第 6 层，原文汇总口径下三块年龄特征合计 3,072 维，情绪特征为 1,024 维，八块合计 5,056 维。语音不超过 6 s 时说话人编码器整段嵌入，wav2vec2 特征按时间平均；超过 6 s 时采用 3 s 窗口与 1.5 s 步长滑动并平均。样本点数换算需要采样率作为输入，采样率信息留待复现材料确认。

#### 块级归一化与投影顺序

拼接前每块单独处理：先做 L2 归一化，再减去训练集均值，再次归一化，最后按 \(1/\sqrt{k}\) 缩放，人脸侧 \(k=6\)、语音侧 \(k=8\)。块级处理使各编码器块在拼接向量中权重相等，维度大小与贡献权重分离，拼接结果保持近似单位范数。随后人脸塔把 4,864 维压到 256 维，语音塔把 5,056 维压到 256 维，两个向量在共享空间计算余弦相似度。顺序是块归一化、拼接、线性投影、配对打分，融合在拼接阶段完成，逐对评分在投影之后进行。

### 同性别对比损失、困难批次与属性评分，把目标推向同性别内部排序

训练采用多正例监督对比损失。人脸投影记为 \(f_i\)，语音投影记为 \(v_j\)，批次大小为 \(B\)，\(P(i)\) 表示与人脸 \(i\) 同一说话人的语音集合，\(N(i)\) 表示参与比较的语音集合，温度 \(\tau=0.05\)。对每个正例语音 \(j\in P(i)\)，先计算 \(\exp(f_i^\top v_j/\tau)\) 并除以比较集合上的指数和，再取对数并对正例平均，分母中的 \(|P(i)|\) 使每个正例贡献相等。温度 0.05 使余弦相似度除以 \(\tau\) 后放大 20 倍，小的分数差距在 softmax 中形成更尖锐的概率分布。对称的语音到人脸项同样计算并取平均，优化同时覆盖人脸找语音与语音找人脸 2 个方向，下一步更新由 2 个方向的梯度共同决定。

#### 两个对比视角如何分工

同一批次计算两个对比视角。第一个视角把批次内全部语音作为 \(N(i)\)，第二个视角把同性别语音作为 \(N(i)\)，两个损失相加。全量视角的分母包含全部比较语音，模型在普通列表上学习跨性别与同性别的全局分离；同性别视角的分母只包含同性别语音，梯度集中在同性别内部排序。两个分母口径不同，合并时按视角分别归一化再相加，温度 \(\tau=0.05\) 同时作用于两组指数，视角分离保证同性别排序信号在合并损失中保持独立权重。

批次构造强化同性别目标。标准批次含 512 对、512 个互不相同的身份，每个身份出现一次，正例集合 \(P(i)\) 通常包含单个匹配语音。约 35% 的更新采用困难批次：先选一个锚身份，再取其 63 个最近的同性别邻居，每个身份取 8 对，\((1+63)\times8=512\) 对，身份数降为 64 个，同一身份出现 8 次。邻居由平均 FaceNet 嵌入与平均 WeSpeaker ResNet-293 嵌入的余弦相似度之和决定，困难负例来自冻结嵌入空间中接近的同性别说话人。采样阶段确定身份组合，训练阶段在组合上计算损失并更新两座塔。

#### 标准列表的属性评分

标准列表的最终分数在余弦之外加入属性项：\(s=\cos(f(x),v(a))+w_g p_{\mathrm{same}}-w_a|\alpha_x-\hat{\alpha}_a|/10\)。其中 \(p_{\mathrm{same}}=p_xp_a+(1-p_x)(1-p_a)\)，\(p_x\) 与 \(p_a\) 分别是人脸与语音的男性概率，\(\alpha_x\) 与 \(\hat{\alpha}_a\) 是以年为单位预测的人脸年龄与语音年龄。MiVOLO v2 提供人脸属性，年龄—性别 wav2vec2 提供语音属性，语音年龄在训练说话人上线性校准到人脸年龄尺度。权重 \(w_g=0.06\)、\(w_a=0.01\)，年龄每差 10 年扣 0.01 分；性别约束列表采用 \(w_g=0\)，真假配对共享性别条件，性别项对身份排序的区分作用为零。

### 只更新两个线性塔，多语言训练数据刻意留出孟加拉语

训练数据由 FLAG 训练集与多个公开语料组成。FLAG 训练集包含 70 个英语身份，性别标签由主办方提供；其余数据来自 MAV-Celeb v1–v3（英语、乌尔都语、印地语、德语）、VoxCeleb1/2 测试集、VoxCeleb2 开发集中全部非英语片段与 10% 英语片段，以及 VoxBlink2 非英语片段，后者占语音片段的 79%。表中合计 15,433 个身份，700,077 张人脸、127,175 段英语语音与 482,740 段非英语语音。VoxCeleb2 开发集与 VoxBlink2 中 12 种南亚语言说话人（例如印地语、泰米尔语、尼泊尔语）分成两个专门采样组，模型在相邻语言上学习跨语言对应。

#### 未听语言与性别阈值的处理

孟加拉语保持未听状态的操作是删除 VoxLingua107 标为孟加拉语的全部 1,321 段外部片段。外部身份性别标签由预测概率决定：平均预测男性概率 \(P(\mathrm{male})\ge 0.5\) 时归入男性组，等于 0.5 时同样归入男性组，比较符包含相等情形。这一归属直接进入同性别批次与困难邻居构造，边界身份按男性组参与采样。复现时保留 \(\ge\) 与相等归入男性的动作，采样组构成与原文口径一致，阈值相等情形的归属在分组阶段完成。

优化只更新两个线性塔，12 个编码器保持冻结。优化器为 AdamW，权重衰减为 \(10^{-4}\)，学习率在 200 步预热后为 \(10^{-3}\)，共 1,000 次更新，在一块 RTX 4070（12 GB）上耗时 15 min。输入丢弃概率 \(p=0.7\) 与单层线性映射配合，训练重点放在防止拼接高维块过拟合训练身份。梯度回流范围限定在两座塔，训练成本保持低位，最终表现由冻结嵌入质量与塔权重共同决定，线性塔通过组合权重调节各块贡献。

#### 批次构造与困难负样本的执行顺序

标准批次先抽取 512 对样本并保证对应 512 个互不重复的身份，再以批次内全部语音作为负样本计算对比目标；困难批次在 35% 的更新中启用，先选定一个锚点身份，再按平均冻结 FaceNet 人脸嵌入与 WeSpeaker ResNet-293 说话人嵌入的余弦相似度之和，选出 63 个最近的同性别邻居，并为每个身份取 8 对样本构成多正例与困难负例。两种批次使用同一损失形式，差别在于负样本集合：标准批次覆盖更广的身份组合，困难批次把比较集中在性别相同且嵌入接近的身份上，使梯度更直接地作用于同性别排序。

#### 验证划分与官方口径的区别

验证阶段留出 502 个按性别分层的身份，构造 240 个挑战风格列表，覆盖标准与性别约束两种列表，语言为非孟加拉语，每列表 200 次试验。3 个随机种子平均 EER 为 11.12%，标准差为 0.17，其中标准列表为 8.85%，性别约束列表为 13.39%。验证语言来自训练中出现的非孟加拉语，官方测试包含未听过的孟加拉语，两个口径分别对应同性别约束难度与跨语言迁移表现，数值解读时保持口径分离，验证结果用于观察约束难度，官方结果用于观察跨语言表现。

验证数值与官方数值回答的是不同问题。验证列表使用训练中出现过的非孟加拉语，标准列表与性别约束列表之间的差距主要反映同性别约束带来的难度变化；官方测试加入未听过的孟加拉语后，数值还包含跨语言迁移的影响。3 个随机种子下报告标准差，是为了呈现同一验证口径下重复训练的波动范围；该波动只说明训练过程的稳定性，不能替代未听语言造成的系统性变化，因此两个口径的数值应分别解释，不宜直接相减或互换。

### 官方平均 EER 为 13.82%，语言切换代价小，性别约束代价大

官方评测包含 4 个条件：英语标准列表 392 次试验、孟加拉语标准列表 802 次、英语性别约束列表 416 次、孟加拉语性别约束列表 716 次。每个条件单独计算 EER，数值越低表示分离程度越高；Mean 列是 4 个条件 EER 的简单平均，4 个条件权重相等，802 次试验的条件与 392 次试验的条件在平均中贡献相同。展示结果包含 FOP 与 MELP 两行，两行数值来自同一组官方试验，平均列的合并分母为 4 个条件，权重口径与试验次数口径分开呈现。

| i | English (392) | Standard Bengali (802) |  Gender-constrained English (416) | p Bengali (716) | Mean |
| --- | --- | --- | --- | --- | --- |
| FOP [6] | 29.10 | 32.90 | 39.40 | 39.90 | 35.32 |
| MELP (ours) | 10.20 | 11.47 | 14.90 | 18.72 | 13.82 |

FOP 的 4 个条件 EER 分别为 29.10%、32.90%、39.40% 与 39.90%，Mean 为 35.32%；MELP 分别为 10.20%、11.47%、14.90% 与 18.72%，Mean 为 13.82%。原文报告 MELP 比 FOP 低 61%，并在官方评测中排名第 1。表内直接核对结果显示，MELP 在 4 个条件与 Mean 上均低于 FOP，比较对象为 FOP 基线，排名结论来自原文官方评测记录。

#### 语言与性别代价拆分

语言切换的影响相对小。从英语标准列表的 10.20% 到孟加拉语标准列表的 11.47%，MELP 的 EER 上升 1.27 个百分点；FOP 从 29.10% 上升到 32.90%，上升 3.80 个百分点。性别约束的影响更大：所有负例与真说话人同性别时，MELP 在英语上上升 4.70 个百分点，在孟加拉语上上升 7.25 个百分点。孟加拉语性别约束条件达到 18.72%，为 4 个条件中数值最高的一项，原文据此判断剩余错误主要来自性别约束。

按表中 2 位小数计算，MELP 四个 EER 之和除以 4 约为 13.83%，与报告的 13.82% 接近，差异处于展示精度与舍入范围。官方表呈现 4 个条件与 Mean，方差与置信区间信息来自其他评测材料，1.27 个百分点差距的噪声判断需要方差数据支持。逐项消融结果需要单独实验表呈现，十二编码器融合、困难批次、同性别损失与属性评分的贡献分离需要消融口径数据，验证集 11.12% 属于内部验证口径，与官方结果分开解读。

### 剩余瓶颈在同性别内部区分，部署代价仍有未报告项

同性别困难批次与属性评分依赖预测性别。外部身份按平均预测男性概率 \(P(\mathrm{male})\ge 0.5\) 分组，等于 0.5 时归入男性组；标准列表性别一致项来自人脸与语音男性概率。预测性别进入采样分组与属性奖励，错误预测会改变困难批次构成与标准列表分数。原文指出缩小同性别差距需要性别之外的线索，孟加拉语同性别条件 18.72% 的 EER 呈现冻结嵌入中可迁移身份信息的当前水平。

#### 属性项的适用范围

属性项的适用范围集中在标准列表。性别一致奖励用于标准列表，性别约束列表采用 \(w_g=0\)；年龄项比较经线性校准的语音年龄与人脸年龄，校准在训练说话人上完成。未见说话人与未听语言上的年龄预测误差需要单独评测数据呈现。年龄权重 \(w_a=0.01\)，每差 10 年扣 0.01 分，属性项在标准列表上形成小幅修正，官方结果的主要差距来自多编码器融合与同性别训练的组合作用，逐项贡献需要消融数据确认。

部署代价的已披露部分集中在训练阶段。训练 1,000 次更新耗时 15 min，硬件为一块 12 GB 的 RTX 4070，线性塔训练成本较低；推理阶段依次运行 12 个冻结编码器，提取人脸块与语音块，再进行归一化、投影与配对评分。人脸侧包含对齐裁剪与宽松裁剪两类输入，语音侧超过 6 s 后采用滑动窗口平均，预处理步骤进入实际时延计算。推理实时率、单对时延、吞吐与显存占用数据需要部署评测补充，训练耗时与推理耗时分开记录。

#### 复现与选型时先分开三件事

复现时需要分开记录代码公开、权重提供与系统运行三类信息。原文给出代码与模型链接，作者资源当前可用，预处理脚本覆盖范围与许可细节需要结合仓库材料确认。复现对齐项包括块级训练均值、困难邻居平均嵌入定义、性别阈值 \(P(\mathrm{male})\ge 0.5\) 的相等归属，以及标准列表启用的属性项。应用场景为同性别约束时，18.72% 这一最难条件更接近实际难度；普通随机配对场景下，标准列表的 10.20% 与 11.47% 更接近实际难度。

#### 训练批次与验证口径的边界

困难批次构造包含明确的采样口径。标准批次包含 512 对、512 个互不相同的身份；在 35% 的更新中，先选一个锚点身份，再按人脸与语音平均冻结嵌入的余弦和取其 63 个最近的同性别邻居，每个身份取 8 对，形成多正例与难负例。损失中 \(P(i)\) 表示与人脸 \(f_i\) 匹配的语音集合，\(N(i)\) 表示参与比较的语音集合，温度 \(\tau=0.05\) 控制相似度分布尖锐程度。全部负例视图与仅同性别负例视图分母分离，合并损失由两个视角分别归一化后相加，更新梯度同时包含全局分离与同性别排序信号，采样决定组合，训练在组合上更新。

验证口径与官方评测口径分开记录。训练时留出 502 个按性别分层的身份，构造 240 个挑战风格列表，每列表 200 次试验，覆盖标准与性别约束两种轨道以及非孟加拉语；3 个随机种子平均 EER 为 11.12%，标准差为 0.17 个百分点，其中标准列表为 8.85%，性别约束列表为 13.39%。内部验证数值呈现同性别约束下的稳定性，官方平均值 13.82% 来自包含未听孟加拉语的官方测试。数据边界同样明确：外部语音中标为孟加拉语的 1,321 段全部剔除，外部身份性别按平均预测男性概率分组，\(P(\mathrm{male})\ge 0.5\) 时归入男性组，等于阈值时按男性处理，相等归属进入同性别分组与批次构成。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：人脸 ArcFace 使用对齐的 112×112 图像并翻转平均，其余视觉模型使用宽松裁剪；语音不超过 6 s 时整段嵌入，超过 6 s 时用 3 s 窗口、1.5 s 步长平均，wav2vec2 特征按时间平均；采样率、码率与前瞻延迟原文未披露。
- **训练与评测数据**：训练使用 FLAG 训练集 70 个英语身份、MAV-Celeb v1–v3、VoxCeleb1/2 测试集、VoxCeleb2 开发集全部非英语片段与 10% 英语片段、VoxBlink2 非英语片段，合计 15,433 个身份，700,077 张人脸、127,175 段英语语音、482,740 段非英语语音；删除 VoxLingua107 标为孟加拉语的 1,321 段片段，孟加拉语未听过；验证留出 502 个身份。
- **算力与训练耗时**：冻结十二个编码器，只训练两个线性塔，AdamW 共 1,000 次更新，在一块 RTX 4070（12 GB）上耗时 15 min；推理硬件与耗时原文未披露。
- **核心超参数与配置**：输入丢弃 p=0.7，线性投影到 256 维，2.5 M 个可训练参数；温度 \(\tau=0.05\)；AdamW 权重衰减 \(10^{-4}\)，200 步预热后学习率 \(10^{-3}\)；标准批次 512 对、512 个身份，35% 更新为困难批次（锚身份加 63 个同性别邻居、每身份 8 对）；属性权重 \(w_g=0.06\)、\(w_a=0.01\)。
- **推理速度与部署开销**：推理运行十二个冻结编码器并做块归一化、线性投影与余弦配对评分，属性项仅用于标准列表；原文未披露 RTF、时延、吞吐与显存占用，可训练参数为 2.5 M 个。
- **开源产物与协议状态**：原文给出代码与模型链接 <https://github.com/codernayeem/MELP> ，作者资源当前可用（状态 200）；所给材料未说明许可证、一键运行流程与预处理脚本覆盖范围。
- **附录与补充材料要点**：所给材料未见附录；参考文献不作为附录要点。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.21048v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：官方平均 EER 为 13.82% 低于 FOP 的 35.32%，四子组 EER 均低于 FOP 且无反例。

- 核心优势：12 个冻结编码器等权融合加同性别对比损失与难批，仅 2.5M 参数可训练并在单卡 15 分钟完成训练。

- 核心优势：在未见说话人、未听过 Bengali 与性别受限条件下仍领先，验证集 3 种子平均 EER 为 11.12% 且标准差 0.17。

- 主要短板：仅与 FOP 单一基线同表对比，未隔离多编码器、损失、难批与属性打分各自增益，多条件同变无法归因。

- 主要短板：官方评测为单次结果未报告方差，平均 EER 权重、判定阈值比较符与跨源身份去重均未说明。

- 主要短板：推理依赖 12 个冻结编码器但未报告总参数量、端到端延迟、显存或吞吐实测，部署成本不明确。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
