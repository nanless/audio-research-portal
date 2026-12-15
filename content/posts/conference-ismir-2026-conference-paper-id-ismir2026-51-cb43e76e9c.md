---
title: "CrowdioSet and PaRIRset: Two Datasets Towards Live Music Source Separation"
date: 2026-12-14
draft: false
description: "录音室训练的分离模型在观众侧现场因厅堂混响与人群噪声失效，本文以真实噪声库与 40 家音乐厅实测脉冲响应增强 SCNet 训练，人工听测显著占优且干净集几乎无损，代价是合成跟唱仍难分离且噪声加混响联合训练更需调参。"
tags: ["数据集", "数据集构建", "音乐", "音乐源分离"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "现场音乐分离中观众噪声与音乐厅混响的建模与代价"
paper_digest_original_title: "CrowdioSet and PaRIRset: Two Datasets Towards Live Music Source Separation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-51"
paper_digest_workbench_source_sha256: "d8215b05210530ccdf1642c5ab8f789d16ed8b14c3711f59306338091a295de6"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_51.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1_nx1zzTOlhAyY7ew7o1wATDWW5YQtsab&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐源分离"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "录音室训练的分离模型在观众侧现场因厅堂混响与人群噪声失效，本文以真实噪声库与 40 家音乐厅实测脉冲响应增强 SCNet 训练，人工听测显著占优且干净集几乎无损，代价是合成跟唱仍难分离且噪声加混响联合训练更需调参。"
paper_digest_reader_sections: [{"heading":"录音室线性假设为何在观众侧现场录音中失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从四路直接相加到混响卷积加观众支路的现场扩展","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"CrowdioSet 如何组织真实噪声与合成跟唱","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"PaRIRset 实测脉冲响应与 SCNet 重训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"匹配训练条件的增益与人工听测的显著偏好","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"脉冲响应增强组合的消融与显著性边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"跟唱相关性与调参缺口带来的复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain","Eurecat, Centre Tecnològic de Catalunya, Barcelona, Spain"],"name":"Enric Gusó"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Xavier Serra"}]
paper_digest_abstract_sha256: "bd8db80ccab5d573eb0d739044ba37a60d8a881474dbdc9b48303ce3c4b2438b"
paper_digest_sidecars: {"citation.bib":{"sha256":"37d97582f16c57f920dc5291677e8d8106878980781e7884f748b2b86e786be9","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb43e76e9cb2ae7c757b7150/citation.bib"},"citation.json":{"sha256":"dca34983fc6643c365e6272c31d5dc3688242d94073fb051c0bcaf1780314045","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb43e76e9cb2ae7c757b7150/citation.json"},"citation.ris":{"sha256":"f13ec55021b88dfc2eee30b699a70b57d573fa8b165016e979f91a159c8b7db6","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb43e76e9cb2ae7c757b7150/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8d7fd6ed91c46c7f37343b147aabbe35d611fc459e977012abd45d580b5fbb08","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb43e76e9cb2ae7c757b7150/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-51"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_51.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1_nx1zzTOlhAyY7ew7o1wATDWW5YQtsab&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "32b05c5adbea6f6860e63332d07f011e48fef7321110d71b58ce4030d7f3f7a4"
paper_digest_api_reader_plan_sha256: "3ed4d669253cc50ef789071366e870265045dbee066db1fb259175a9c9dfec6b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "68ff51fa18d3fc89eed27c852cc9e5ac4fa8b7d67d7c3102d929d1f486c8816b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "aa4d521137d9c5a9cc723b6e9a46813f7ad98892279df278eeba018e4b9264e0"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a5c7e859244f50b4b0f80c3cdd2c50378d1658307340b51a453d74e2a380a904"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-separation","label":"音乐源分离"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 现场音乐分离中观众噪声与音乐厅混响的建模与代价

> 英文题目：*CrowdioSet and PaRIRset: Two Datasets Towards Live Music Source Separation*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-51`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_51.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1_nx1zzTOlhAyY7ew7o1wATDWW5YQtsab&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 7.3/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Enric Gusó：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain；Eurecat, Centre Tecnològic de Catalunya, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

## 📌 核心摘要

**问题与瓶颈：** 论文面向现场音乐源分离，输入为观众侧录制的立体声混合，目标是分离人声、鼓、贝斯、其他乐器并分离观众声。传统音乐源分离在录音室干声上训练，假设各声部线性叠加。现场信号额外经历场馆混响、左右声道公共广播系统响应与人群噪声，上述线性假设失效。语音增强常用的办公室与教室脉冲响应与演唱会场馆失配，无法补足这一差距。

**核心思路与方法架构：** 与录音室基线相比，实质增量是保留稀疏压缩网络 SCNet 主干与 MUSDB18HQ 和 MOISESDB 干声，仅在训练环路内在线叠加观众声并与立体声房间脉冲响应卷积。观众声 CrowdioSet 分两路构建，环境与事件路经人工筛选保留 4819 个文件，摘要中约称为 4800 个，合唱路针对 N = 384 个人声干声，先经 Antares AVOX Choir 32 人声配置增宽，再经冻结的预训练零样本歌声转换模型 HQ-SVC 用 I = 200 个清唱样本各转换一次，按色谱误差与说话人嵌入相似度标准化之和排序取前 64 个并施加音节级幅度与延时扰动后混成合唱。混响数据 PaRIRset 在 40 家专业场馆调音台位置实测，其中 9 个为户外系统，经扩增至约 2200 个立体声脉冲响应后参与训练，训练时尾部再按均匀分布衰减以补偿空场偏长。

**关键实验与核心代价：** 在 MUSDB18HQ 测试集的含噪加混响条件下，以信号失真比（Signal to Distortion Ratio, SDR ↑）衡量，人声分离上 noisy 模型为 3.26 dB，高于 clean 基线的 1.46 dB。同一测试集的干净条件下 noisy 模型人声为 9.97 dB，略低于 clean 基线的 10.05 dB。在全声部合并指标上干净条件 noisy 模型为 9.05 dB，略低于 clean 基线的 9.08 dB，含噪加混响条件 noisyrev 模型为 5.14 dB，高于 noisy 模型的 3.99 dB。观众声分离的非混响条件下 noisy 模型为 2.85 dB，高于 SAM Audio 的 -1.94 dB，混响条件下 noisy 模型为 1.25 dB，与 noisyrev 模型的 1.56 dB 接近。人工 AB 听测仅用 10 首社交媒体真实观众录音、26 名听众，未用神经代理指标，计平票为基线选择时人声任务 130 票中 105 票偏好 noisy 模型（p < 10-12），观众任务 130 票中 119 票偏好 noisy 模型（p < 10-23）。主导代价是每模型在单张 NVIDIA L40S GPU 上训练约 7 天，且 noisyrev 模型在第 144 轮早停，其余三模型在第 197 - 199 轮最优。

**适用边界与深读导览：** 结论成立前提是观众侧录音、以分离并保留混响为目标且评测混响经确定性衰减构造，作者建议录制条件未知时人声提取选 noisy 模型。作者明确指出合唱成分很少被可靠分离，因转换后合唱与主唱同词同曲仅音色不同而高度相关，且原人声干声自带混响与延时进一步模糊边界，加之脉冲响应均在空场调音台位置实测并以尾部衰减补偿满场差异，未覆盖满场实测与流式部署验证。下文深读应紧扣合唱与主唱解耦难度、脉冲响应扩增的联合增益来源以及学习率随训练条件变化对公平比较的混杂影响。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 录音室线性假设为何在观众侧现场录音中失效

音乐源分离要从一路立体声混合中还原人声、鼓、贝斯与其他。录音室训练默认各源线性相加，混合等于各路波形直接叠加。现场演出中厅堂声学、扩声系统响应与观众噪声会改变每一路的频谱与时间包络，线性假设不再成立，这是泛化失效的物理根源。

本文把退化定位于观众侧录音，质量同时受场地混响与人群干扰。作者把观众声分为三类，环境指房间底噪与背景交谈，事件指掌声欢呼与喝彩或倒彩，跟唱指副歌段观众与歌手同词合唱。主唱始终在舞台发声，观众跟唱在副歌时叠加出现，两者在音高上松耦合而在时间上不完全对齐，谁在何时唱难以仅凭能量区分。

此前现场相关工作很少，仅有针对卡纳塔克音乐的分离与只做增强不做分离的研究。语音领域的噪声与混响增强库曾以类似思路弥合干净与真实差距，本文沿用该思路，把标准音乐分离数据集向现场扩展，而非另起分离结构。助听与指纹等外延在文中仅被提及，未做验证。

评价上存在客观与感知错位。失真比对波形样本对齐敏感，扩散式模型的非样本对齐输出可能在听感可接受时仍被扣分。因此本文以失真比为主指标，同时以人工对比听测补足。训练与评测条件是否匹配成为关键，失配时的代价需在后文热图中细读。

### 从四路直接相加到混响卷积加观众支路的现场扩展

总体做法是保留开源 SCNet 模型不变，补齐两类训练数据。干净乐器源来自两个标准库，观众噪声由新库提供，混响由实测音乐厅脉冲响应提供。训练时按是否加噪声与是否卷积混响组成 4 种配置，分别对应干净配置、混响配置、观众噪声配置、噪声加混响配置。含混响训练时目标保留混响，要求模型严格分离而非去混响。

为看清现场扩展改了混音链路的哪几处，可先对照传统与现场两条示意的走向，下文将结合该图说明卷积与加性支路的汇合位置与符号含义。

[![原论文 Figure 1：We propose to extend (a) Traditional Music Source Separation to (b) Live Music Source Separation,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-1.png)

*论文图 1：传统线性混音与现场混响加观众支路混音的对照示意（原论文 Figure 1）。*

该示意分为上下两排。上排传统链路中人声、鼓、贝斯与其他四个方框直接连向加号，再汇入混合方框。下排现场链路中上述 4 路各经星号运算后进入纵向虚线脉冲响应框，新增观众方框亦经星号进入同一脉冲响应框，5 路再经加号汇入混合。星号表示卷积，虚线框表示房间与扩声链路，加号表示波形相加。

以 1 秒立体声为例，输入为 2 通道共 44,100 个采样点。数据装载时先将跟唱、环境与事件 3 路按概率与增益叠为观众主干，再将 4 路乐器源与观众主干分别与立体声脉冲响应卷积，最后相加得混合。SCNet 的输出为同采样率的 4 路或 5 路波形，观众分支仅在含噪声训练中作为目标出现。内部压缩维度与帧率原文未披露。训练为前向混合方向，推理为混合到多路的分离方向，不含扩散反向采样，在线组装均为加性融合而非检索。均值类指标的口径在结果节统一说明，此处不更换平均方式。

### CrowdioSet 如何组织真实噪声与合成跟唱

观众声按听感分为三类。环境指持续的房间底噪与背景交谈，事件指突发的掌声、欢呼与喝彩或倒彩，跟唱指副歌段观众与歌手同词合唱。主唱始终在舞台发声，观众跟唱在副歌时叠加出现，两者在音高上松耦合而在时间上不完全对齐。跟唱与主唱高度相关是后文难分离的根源，需在合成时兼顾音准贴合与音色多样。

真实部分以下载与人工筛选完成。作者以人群、观众、欢呼、掌声、交谈与抗议六组查询共下载 11,375 个文件，限制时长短于 8 分钟并限定许可范围。每文件重采样为 44.1 kHz 16 位立体声，剔除交通、自然与机械等非音乐厅录音后保留 4,819 个文件。环境与事件两类合计 88.11 小时与 17.02 小时，共 105.12 小时，其中 91.98% 可商用。每类预留 50 个文件作测试与 14 个文件作验证，以匹配标准库划分。

合成部分针对全部 \(N = 384\) 路人声主干，先后使用两种技术。一是 32 声配置的人声倍增效果，叠加颤音、失谐与延迟。二是从免费库以无伴奏与人声为查询取 \(I = 200\) 个样本，以零样本歌声转换模型逐一转换每路主干，其中一半保留原 \(f_0\) 轮廓以保音准，一半适配样本音域以换音色。对候选 \(v_i\) 与原主干 \(v_o\) 计算色度平均绝对误差 \(d_i\) 与歌手嵌入余弦相似度 \(s_i\)，前者越小越准，后者越小越不同。色度使用 12 bins、2,048 采样 Hann 窗与 512 跳距。标准化后按两者之和排序取前 64 路，再经音节起始检测得到的音节时图做幅度与时长扰动。每音节增益服从 \(U(0.3, 1)\)，音节时长附加延迟服从 \(U(0, 0.5)\) s，整路再延迟 \(U(0, 0.3)\) s，左右声道以独立增益 \(U(0, 1)\) 做声像，最后与倍增效果耳混形成跟唱。【教学例子】上述 \(d_i\) 与 \(s_i\) 的标准化排序即为按原文算一步的示范，不引入原文外数值。

为理清跟唱合成、真实噪声库与混响卷积如何汇入同一训练循环，可先浏览数据生成流程图的上下两区走向，下文将逐一说明绿色合成支路与蓝色组装支路的输入输出去向。

[![原论文 Figure 2：Data generation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-2.png)

*论文图 2：跟唱合成与在线观众组装及混响卷积的完整数据生成流程（原论文 Figure 2）。*

该流程图上区为观众库组装，左侧柱体经查询分别汇入事件与环境两个条目，中部 64 路转换人声经时间拉伸与包络幅度处理后汇入跟唱条目，三者共同构成右侧观众库。下区为训练混合，两个标准库分别输出人声、鼓、贝斯与其他，观众库输出观众支路，5 路各经星号与底部脉冲响应库卷积后汇入右侧分离模型。星号表示卷积。训练时从静音起以概率 \(p_v = p_a = p_e = 0.5\) 独立决定是否加入跟唱、环境与事件 3 路，每路增益服从 \(U(0, 1)\)，每轮呈现新组合。测试与验证集则使用固定手工预混以保证可复现。

### PaRIRset 实测脉冲响应与 SCNet 重训练配置

通用语音增强脉冲响应多采自办公室、教室与讲堂，与音乐厅差异大，且缺少左右扩声阵列的立体声配置。本文实测 40 家专业音乐厅，覆盖多种扩声制造商与从 300 人小场到竞技场级的不同规模，其中 9 家为户外扩声。测点选在调音台旁的面对面位置，被认为最具代表性。采集使用球形阵列与测量话筒经音频接口同步记录，仓库同时提供校准值、场馆网址、室内外标注与每侧扩声型号及单元数量。

每家每侧仅允许一次指数扫频，参数为 \(f_1 = 20\) Hz、\(f_2 = 20\) kHz 与扫频时长 \(T = 6\) s。去卷积后做两步后处理，一是在包络跌至噪声底前保留直达声前 100 ms，起始做 50 ms 线性淡入，噪声底前做 50 ms 淡出。二是左右两侧经互相关做时间对齐，并以平直响应话筒为参考对球形阵列推导的响应施加二阶高架滤波，参数为 \(f_0 = 3.5\) kHz、增益 \(-4\) dB 与 \(Q = 0.5\)。原始单声道与多通道以 \(f_s = 48\) kHz 提供，训练用增强立体声降采样至 44.1 kHz。

增强分四步。基础增强记为 \(D_1\)，在采样点 \(\mathrm{argmax}(|h|) + 2 \times 10^{-3} \cdot f_s\) 处将原始响应 \(h\) 切为直达声 \(d_h\) 与尾部 \(t_h\)，以拼接符与增益集合 \(-6\) dB、\(-1.5\) dB、\(0\) dB、\(1.5\) dB 与 \(3.5\) dB 做极性与增益变换，每条实测扩增 20 倍。\(D_2\) 加入 19 个胶囊的原始多通道，\(D_3\) 以阵列波束算法生成 19 个随机朝向与指向性的虚拟话筒，\(D_4\) 跨场馆置换直达与尾部。因空场混响长于满场，训练时再将尾部以 \(U(0, 1)\) 随机衰减，避免过度混响。

模型沿用默认超参从零训练，仅调低初始学习率并移除指数滑动平均。联合训练时初始学习率从 \(5 \times 10^{-4}\) 降至 \(4 \times 10^{-4}\)，移除后在标准测试集仍得 9.0 dB，与原文单库 9.0 dB 持平而接近联合 9.2 dB，说明简化代价可忽略。默认 2 s 内随机时移，批量为 10 或 8 并分组做跨歌重混，重混对照无重混为 \(+0.07\) dB，配对检验 \(p = 0.53\) 未达显著。4 种配置的学习率依次为 \(4 \times 10^{-4}\)、\(3.5 \times 10^{-4}\)、\(2 \times 10^{-4}\) 与 \(2 \times 10^{-4}\)，均训练 200 轮，单卡约 7 天，每轮环内混合与卷积均重新随机。推理为整曲分离，文本提示基线以 20 s 矩形窗无重叠切分并保留一路重排序候选，延迟与吞吐等原文未披露。

### 匹配训练条件的增益与人工听测的显著偏好

评测沿用标准库测试集以兼容既往，叠加手工观众测试混音与保留场馆脉冲响应测试集。混响按确定性比例衰减，25% 样本无混响，25% 样本保持原响应，余下 50% 均分尾部 \(-6\) dB 与 \(-12\) dB 衰减。4 种训练配置各在 4 种评测条件下测试，参考按条件取无混响或混响。主指标为失真比，未使用神经代理分数，仅以人工对比听测补足感知。文本提示基线取大模型变体，查询词含人声、鼓、贝斯、其他与人群，其中人群一词优于观众一词。

#### 客观分离：匹配条件的收益与干净集代价

文本提示模型在干净人声上仅得 3.72 dB，远低于干净配置的 10.05 dB。原文推测差距源于开放词汇设定与固定分类设定的错位。该模型要么提净要么完全失败，成功提净仍为正值，说明差距不全是样本对齐惩罚，后文主要依赖主观听测。4 种自训模型在噪声加混响评测下无人全胜，噪声配置人声得 3.26 dB，噪声加混响配置贝斯得 5.66 dB，混响配置鼓得 8.23 dB 与其他得 3.63 dB。干净评测下噪声配置人声为 9.97 dB，对照 10.05 dB 几乎无损，说明仅加观众噪声对录音室性能代价很小。混响对乐器声部尤为重要，未知录音条件时原文推荐噪声配置做人声提取。

观众支路分离在混响评测下两者相近，噪声配置为 1.25 dB，对照噪声加混响配置为 1.56 dB。在无混响评测下噪声配置为 2.85 dB，对照 1.55 dB 优势明显。两者均超越文本提示基线逾 3 dB。热图层面，干净评测下噪声配置为 9.05 dB，对照干净配置为 9.08 dB。混响评测下噪声加混响配置为 7.83 dB，对照混响配置为 7.82 dB，均无实质代价。噪声加混响评测下后者仅领先前者 0.39 dB，而噪声评测下前者领先后者 1.57 dB，方向不对称支持了听测选型。混响评测下各模型表现持平。上述均为各片段失真比的均值与标准差，热图为多声部合并后的均值，原文未细化宏平均实现，复现应沿用原文划分与参考。

#### 人工听测：两项任务的偏好与统计

为理解客观分数之外的人耳偏好，可先看两项对比听测条形的黄色占比与平票占比，下文将结合票数与检验阈值说明人声与观众两任务的结论强度。

[![原论文 Figure 7：Subjective AB evaluation results comparing our noisy model to the baselines: clean for vocals…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-6.png)

*论文图 6：人声分离与观众分离两项人工对比听测的偏好占比条形图（原论文 Figure 7）。*

该条形图分为上下两行。上行人声分离任务中黄色段标注为 SCNet on CrowdioSet 占 81%，灰色平票段占 12%，剩余窄段为干净配置。下行观众分离任务中黄色段占 92%，灰色平票段占 7%，剩余窄段为 SAM Audio Large。横轴为参与者占比。听测共 26 位媒体研究者与职业乐手或录音师，10 首真实观众侧录音分为两组各 5 首，分别做人声与观众任务，输出顺序随机。将平票计为基线票后采用单侧二项检验，原假设为 \(P \gt  0.5\)。人声任务 130 票中 105 票支持噪声配置，\(p \lt  10^{-12}\)。观众任务 130 票中 119 票支持噪声配置，\(p \lt  10^{-23}\)。两项均达显著。

### 脉冲响应增强组合的消融与显著性边界

消融在标准库上从零重训 SCNet，每次叠加一组增强脉冲响应，以 8 家保留场馆经基础增强后的测试集评价。报告为全部声部平均失真比，另设无混响与仅语音增强脉冲响应两个增强基线。该设计隔离的是逐级叠加的联合差异，而非单因素正交对照，缺失的对照在后文点明。

为读懂增强是否真带来增益，可先看六行配置的点位置、误差条重叠与虚线星号的指向，下文将逐一说明显著与不显著的边界条件。

[![原论文 Figure 5：Ablation results for PaRIRset augmentation strategies, adding one set of augmented RIRs at a time.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/ff4ee6b4da6c/figure-5.png)

*论文图 5：不同脉冲响应增强组合在保留场馆上的平均失真比与显著性标记（原论文 Figure 5）。*

该消融图纵轴自上而下为无脉冲响应、语音增强脉冲响应、基础增强、加胶囊、加波束、加跨厅置换六行，横轴为平均失真比。圆点为均值，横线为 95% 置信区间。标记规则为 \(* p \le 0.05\)、\(** p \le 0.01\)、\(*** p \lt  0.001\)，无标记为不显著。含实测响应的各行均显著位于无混响行右侧。基础增强到加波束各行之间重叠较多，无实质差异，仅加波束行超越语音增强基线达显著，配对检验 \(p = 0.027\)。跨厅置换未带来进一步增益，故被舍去。最终所指脉冲响应库为语音增强响应、极性增强、胶囊信号与虚拟波束输出之和，共约 2,200 个立体声脉冲响应。

该消融未做混合概率与增益的系统搜索，同一增量不重复归因。多因素同变时只报联合差异，不拆分单项贡献。空场过长混响已在训练中以随机尾衰补偿，评测中以确定性衰减降低混响，未评满场条件下的绝对混响时长。未胜出项明确，跨厅置换与胶囊叠加均未形成显著增益。

### 跟唱相关性与调参缺口带来的复现边界

#### 在线混合取值的局限

在线混合的概率与增益未经系统搜索，取值经非正式试听确定，可能非最优。训练时跟唱、环境与事件 3 路以相同概率独立加入，概率均为 0.5，增益均在 0 到 1 之间随机抽取，每轮呈现新的组合而不预先固定训练混音。测试与验证集则采用固定手工混音，以保证评价可复现。从极端取值看，概率取 0 则该支路恒不出现，取 1 则恒出现，增益接近 0 时几乎静音，接近 1 时以全量加入，当前中间取值意在覆盖多种现场密度，但未经验证是否最优。复现时若改动任一概率或增益分布，需要重新核对干净集与现场集的权衡，不可默认更密或更响即更好。

#### 跟唱合成的分工与失效原因

跟唱合成由两条支路分工完成。一条采用合唱效果器以 32 个声音配置直接扩展原干声，另一条从 200 个声音样本出发经零样本歌声转换模型生成转换声，其中一半保留原基频轮廓以保证音准，一半适配目标音域以拉开音色。两类候选经色谱平均绝对误差与演唱者表征余弦相似度标准化后排序，只保留最靠前的 64 个声音进入后续处理。这种搭配意在兼顾音高贴合与音色多样，为后续时域错位提供起点。

保留的每个声音先经起始点检测得到音节时间图，再分别处理。每个音节的幅度在 0.3 到 1 之间随机缩放，时长叠加 0 到 0.5 秒的延迟，整轨再叠加 0 到 0.3 秒的整体延迟，并以 0 到 1 之间的独立增益随机声像后求和，最后与合唱效果器支路按听感混合。在真实音乐会录音上，模型对环境与事件去噪有效，但跟唱很少被可靠分离。原文归因有二，一是转换声与原主干过相关，部分转换仅换音色而同音齐唱、措辞完全一致。二是原干声自带混响与延迟，进一步模糊主唱与合成观众的边界。

面向未来，原文提出可用更干燥的人声作为转换起点，以减少原有效果器对边界的干扰，并采用更具表现力的合成引入音高抖动与时值偏差，使跟唱不再与主唱完全同相，从而降低相关性。同时还提出建模歌手对观众的反应，这部分尚未实现。若直接沿用现有带效果的干声继续训练，跟唱与主唱的边界仍难以分清，听感上仍会归入主唱。

#### 混响补偿与联合训练的局限

混响部分同样存在空场与满场的差异。脉冲响应多在空场彩排时于调音台位置测得，混响时间长于满场情形，训练时对每条尾部在 0 到 1 之间随机衰减以作补偿。尾部衰减接近 0 时接近干声，接近 1 时保留空场长混响，随机衰减意在模拟不同上座率下的吸收。评价则采用确定性比例，即 25% 样本不加混响，25% 样本保持原样，剩余 50% 平均分配到尾部衰减 6 dB 与 12 dB 两种情形。干净模型、混响模型、噪声模型与噪声加混响模型的最优校验轮次分别为 198 轮、199 轮、197 轮与 144 轮，联合退化收敛更早，提示在现有结构下难以充分消化双重退化，可能需结构调整或更细致的超参数搜索。

#### 适用边界与复现说明

适用边界同样有限。助听与指纹等外延尚未验证，40 家场馆中 9 家户外系统与室内厅堂的差异未按分组报告泛化，无法据此外推。听测仅用 10 段社交平台采集的真实观众录音，分成两组各 5 段，分别比较噪声模型与干净模型的人声，以及噪声模型与文本提示大模型的人群声，由 26 名媒体研究者与职业乐手或音响工程师参与，样本量决定了统计效力有限。

复现需沿用原文划分与确定性混响比例，训练沿用默认超参数与学习率调整，不使用指数滑动平均，单卡训练耗时较长。论文文末给出了示例与数据的链接，但按现有材料尚无法确认这些链接当前是否可以公开访问，复现前需要自行核对能否打开。试听时应以干净配置与文本提示大模型为对照，重点对比歌手声与人群声的归属，不以单段听感外推整体。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：真实噪声重采样为 44.1 kHz 16 位立体声，训练用立体声脉冲响应降采样至 44.1 kHz，原始单声道与多通道以 48 kHz 提供，扫频为 20 Hz 到 20 kHz 时长 6 s，直达声前保留 100 ms 起止各做 50 ms 淡入淡出，延迟与吞吐等原文未披露。
- **训练与评测数据**：干净源为两个标准音乐分离库，观众噪声为 11,375 个下载中保留的 4,819 个文件共 105.12 小时，混响为 40 家音乐厅实测经增强至约 2,200 个立体声脉冲响应，测试预留每类 50 个文件作测试与 14 个文件作验证，评测另用保留场馆与手工观众混音。
- **算力与训练耗时**：单张 NVIDIA L40S GPU 训练 200 轮，单个模型约 7 天，共训练四种配置，文本提示基线以 20 s 矩形窗无重叠切分以适配显存，推理硬件细节原文未披露。
- **核心超参数与配置**：沿用 SCNet 默认超参，仅将联合训练初始学习率从 5 × 10⁻⁴ 降至 4 × 10⁻⁴ 并移除指数滑动平均，四种配置初始学习率依次为 4 × 10⁻⁴ 与 3.5 × 10⁻⁴ 及 2 × 10⁻⁴ 与 2 × 10⁻⁴，默认 2 s 内随机时移，批量为 10 或 8 并分组做跨歌重混，优化器具体类型原文未披露。
- **推理速度与部署开销**：原文未披露相对实时率与延迟及显存占用，仅说明文本提示基线保留一路重排序候选并以 20 s 窗切分，四种配置的最佳验证轮次在训练节说明，部署选型需自行实测。
- **开源产物与协议状态**：原文称示例与代码及模型权重与两数据集在指定展示页公开，所给材料未见可验证的来源绑定，是否可直接下载与覆盖范围需自行核对链接有效性与许可要求。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：含噪加混响人声 noisy 模型 3.26 dB 显著高于 clean 基线 1.46 dB，而干净条件 9.97 dB 仅略低于 10.05 dB 代价微小。

- 核心优势：非混响观众分离 noisy 模型 2.85 dB 大幅领先 SAM Audio 的 -1.94 dB，AB 听测人声 105/130 与观众 119/130 均显著偏好。

- 主要短板：合唱成分很少被可靠分离，因转换声与原干声同词同曲仅音色不同而高度相关且原干声自带混响模糊边界。

- 主要短板：RIR 消融 D1 至 D4 逐次累加，D3 对比仅语音增强基线为 D1、D2、D3 联合差异，不能归因单组虚拟波束。

- 主要短板：初始学习率随训练条件变化为 4 至 2×10-4，noisy 与 clean 差距为增强加学习率联合差异混杂公平比较。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
