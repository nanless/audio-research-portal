---
title: "Optical Music Recognition of Lead Sheets Using the New SheetSage-OMR Dataset"
date: 2026-12-22
draft: false
tags: [光学乐谱识别, 数据集构建, 迁移学习, 数据增强, 数据集]
categories: [论文速递]
description: "针对主旋律谱数据稀缺及旋律与和弦时间对齐的要求，SheetSage-OMR 以 26,144 个样本建立渲染和真实采集评测，预训练视觉编码器联合微调把渲染集与真实图像集的符号错误率降至 0.28% 和 0.30%，但手写 JAZZMUS 仍为 7.27%，并受数据覆盖、比较口径和未披露部署成本限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.32153"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "主旋律谱的光学识别：SheetSage-OMR 数据与预训练视觉编码器"
paper_digest_original_title: "Optical Music Recognition of Lead Sheets Using the New SheetSage-OMR Dataset"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.32153v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.32153v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.32153v1.pdf"
paper_digest_version_manifest_sha256: "6409f6e719372c577f7f3fcd88f033d44599068b227da34d4d29bb5b698e4af2"
paper_digest_primary_task: "光学乐谱识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.optical-music-recognition","label":"光学乐谱识别"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对主旋律谱数据稀缺及旋律与和弦时间对齐的要求，SheetSage-OMR 以 26,144 个样本建立渲染和真实采集评测，预训练视觉编码器联合微调把渲染集与真实图像集的符号错误率降至 0.28% 和 0.30%，但手写 JAZZMUS 仍为 7.27%，并受数据覆盖、比较口径和未披露部署成本限制。"
paper_digest_reader_sections: [{"heading":"主旋律谱识别必须同时保留旋律与和弦的时间对应","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 SheetSage 标注构建双声部符号和真实采集测试集","index":2,"kind":"component","roleLabel":"核心机制"},{"heading":"用预训练视觉编码器替换 SMT 的卷积编码器","index":3,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"联合微调、离线增强与手写域迁移的训练安排","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"渲染、真实采集与手写三类评测的结果边界","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据覆盖、比较口径和指标语义留下的限制","index":6,"kind":"limitation","roleLabel":"适用边界"},{"heading":"复现所需条件与按场景选型的工程判断","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Great Bay University, Dongguan, China","Guangxi Normal University, Guilin, China"],"name":"Zhongyi Huang"},{"affiliations":["Great Bay University, Dongguan, China","Tsinghua Shenzhen International Graduate School, Shenzhen, China"],"name":"Alexandre D'Hooge"},{"affiliations":["Great Bay University, Dongguan, China"],"name":"Yaolong Ju"}]
paper_digest_abstract_sha256: "9a2feaac43cbfb3e1161944394ee310353c18e9df9533488804d1c215f9dadd2"
paper_digest_sidecars: {"citation.bib":{"sha256":"291147ed1ae7e069d41c19c47155338a7b880912a689c2cda038bd166413a915","url":"/audio-research-portal/client/papers/2026-12-22/2612-32153/citation.bib"},"citation.json":{"sha256":"89157cad4c1c894805292a19ef7baeacbe4011f089c4bc56aec7bdb69fa604c1","url":"/audio-research-portal/client/papers/2026-12-22/2612-32153/citation.json"},"citation.ris":{"sha256":"758350c24bc50956a8f1b6005f23e7d55f5b43d6c7a56dafa9b9a0c0713030f1","url":"/audio-research-portal/client/papers/2026-12-22/2612-32153/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"315eb803038157855b844b5e885e6c317dbd13641bbc2168ba8196c8fbf8e113","url":"/audio-research-portal/client/papers/2026-12-22/2612-32153/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6e6e6ace29ee7ff6aa235738f276fc31768cfaa8328667dddaaa8bed203afa4e"
paper_digest_api_reader_plan_sha256: "5f93b198dc2a5b86e3b84c3d1733104e39aaa4f39fc9617ddb55da3aee99780c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bf0fb532a124b80c41255d8ec32c0e3305c3461a845310ba9fbf07e3dd75c323"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "883e52f03a5ee78f885f883ab7c1ff327a560865f0ce1d6c0a362fe9bfd6cbef"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c5b63dcbdb2f79a215c997d695af10011cb2da34aa2aad02538018b8542b03d3"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e05a0e025b8d2c29a65cd826f8417f1205571c4e9a0bab87197917de73b6826b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 主旋律谱的光学识别：SheetSage-OMR 数据与预训练视觉编码器

> 英文题目：*[Optical Music Recognition of Lead Sheets Using the New SheetSage-OMR Dataset](https://arxiv.org/abs/2612.32153v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[数据增强](/audio-research-portal/papers/?concept=method.augmentation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.7/10 | 技术严谨 5.8/10 | 实验充分 6.4/10 | 清晰度 6.6/10 | 影响力 6.9/10 | 开源 3.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Zhongyi Huang：Great Bay University, Dongguan, China；Guangxi Normal University, Guilin, China
- Alexandre D'Hooge：Great Bay University, Dongguan, China；Tsinghua Shenzhen International Graduate School, Shenzhen, China
- Yaolong Ju：Great Bay University, Dongguan, China

## 📌 核心摘要

**问题与瓶颈：** 主旋律和弦谱（lead sheet）同时记录旋律五线谱与和弦符号，光学乐谱识别（optical music recognition, OMR）需要把整页图像转成保留两者时间对应的符号序列，而不是分别识别旋律与和弦。此前公开的 lead sheet OMR 数据只有 293 张手写 JAZZMUS 图像、覆盖 163 首作品，规模不足以支持稳定泛化；已有系统对大规模视觉预训练的利用也有限，扫描和拍照条件下的性能缺少系统基准。

**核心思路与方法架构：** 论文构建 SheetSage-OMR，从 SheetSage 的 26,175 个片段中剔除 30 个含装饰音片段和 1 个空片段，把余下 26,144 个样本的旋律与和弦标注按当前调性拼写、合并到统一节拍网格并量化为双声部 `**kern`/`**cdata` 表示，再由 Verovio 渲染成分页后的 26,182 张图像。真实测试另取 500 个不与训练、验证和测试划分重叠的样本，打印后经 200/300 dpi 扫描及手机拍摄形成 1,000 张图像；论文未说明这 500 个样本的具体来源。模型保留 Sheet Music Transformer（SMT）的自回归 Transformer 解码器，把原 CNN 编码器替换为预训练的 ConvNeXt V2-Tiny 或 MuSViT；编码器输出经 768 到 256 通道的 \(1 \times 1\) 卷积和 GroupNorm 后加入二维位置编码，再展平为解码器的交叉注意力记忆。解码器以整页图像为条件，自回归生成同时包含旋律与和弦符号的联合词元序列，使同一音乐位置上的旋律与和弦保持对应；两种编码器都与解码器联合微调，训练集还施加重渲染、仿射变换及纸张、光照、噪声、条纹和 JPEG 压缩等离线增强。

**关键实验与核心代价：** 在 2,758 个渲染测试样本上，SMT 的符号错误率（SER）为 5.28%，MuSViT 加数据增强为 0.28%，其字符错误率（CER）为 0.34%、行错误率（LER）为 0.67%。在 1,000 张真实图像测试上，SMT 的 SER 为 55.78%，MuSViT 加增强为 0.30%，不加增强的 MuSViT 为 10.82%；作者把增强的作用解释为模拟照明、纸张、噪声、压缩和几何退化，但未逐项隔离这些因素。JAZZMUS 手写测试上，MuSViT 加增强的 SER 为 7.27%，低于内部 SMT 的 12.85% 和论文引用的此前最佳 11.90%，但其 LER 19.54% 高于 ConvNeXt V2-Tiny 加增强的 18.08%；ConvNeXt V2-Tiny 加增强后的 SER 为 7.50%，高于不加增强时的 7.28%，显示增强并非对所有指标和配置都有利。

**适用边界与深读导览：** 当前结果覆盖源于 SheetSage/HookTheory 流行音乐片段且排除装饰音的渲染数据，真实测试也仅报告混合采集条件的总体结果，论文未按扫描、拍照、字体或设备拆分，不能据此外推到历史谱、其他谱式或具体采集条件。论文未说明真实测试 500 个样本是否来自前述 26,175 条语料；若来自同一语料，则与 26,144 个样本已全部划入训练、验证和测试划分存在数量口径疑点，原文未解释。复现与判断时应重点核查预训练收益是否与编码器结构变化分离、JAZZMUS 外部基线是否采用相同预训练条件，以及缺失的模型规模、推理成本和采集子组误差会如何限制部署结论。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 主旋律谱识别必须同时保留旋律与和弦的时间对应

主旋律谱把旋律音符与和弦标记放在同一谱面上，既给出音高与节奏，也给出和声背景，常用于流行与爵士音乐。光学音乐识别要把整页谱面还原成可搜索、可编辑、可演奏的符号序列；旋律和和弦分别识别后再拼接会丢失二者在同一音乐时刻上的对应关系。

要理解这个任务的输出，可以看一张主旋律谱如何对应到 Humdrum 双声部符号。谱面右侧是五线谱与和弦标记，左侧是按时间逐行排列的文本声部；两列符号共享小节线和拍点，空点表示和弦仍在延续。下面这幅原图给出了旋律与和弦在同一时间网格上的直观形式。

![原论文 Figure 1：Example of a lead sheet (right) and its corresponding score symbols, using the \*\*kern \[13\] syntax…](/audio-research-portal/images/papers/2612.32153/figure-1-f286b842d18347fd.png)

*论文图 1：主旋律谱及 kern 与 cdata 双声部符号：旋律和和弦沿同一时间轴对齐（原论文 Figure 1）。*

图中 `**kern` 声部记录旋律，`**cdata` 声部记录和弦；同一水平行上的音符与和弦标记对应同一音乐时刻，单独的“.” 表示该和弦声部在当前切片不重新发声。正因如此，输出需保持时间对齐，评价时行级差异也反映旋律与和弦是否错位。

该任务受两类瓶颈约束。其一是数据稀缺：此前唯一公开的主旋律谱识别数据集 JAZZMUS 只有 293 张手写爵士主旋律谱图像，覆盖 163 首作品，规模对稳定泛化仍显不足。其二是预训练视觉编码器利用不足：其他乐谱识别工作已尝试视觉预训练模型，而主旋律谱领域仍主要沿用从零训练的卷积编码器，系统比较仍较少。

### 从 SheetSage 标注构建双声部符号和真实采集测试集

SheetSage-OMR 的数据来源是 Donahue 等公开的 SheetSage 标注，其原始 JSON 含 26,175 段流行音乐的主旋律、拍号、调号和和弦信息。作者先排除 30 个无法可靠区分装饰音与短时值普通音符的片段，再排除 1 个空片段，留下 26,144 个样本；这些样本经渲染和分页后得到 26,182 张谱面图像，所有渲染图像宽度固定而高度随曲长变化。数据按艺术家名称以 8∶1∶1 划分，训练集、验证集、测试集分别为 21,206、2,180、2,758 个样本，避免同一歌曲或同一艺术家的片段跨集合泄漏。

#### 标注转换与渲染路径

原始标注只有拍点索引的音高、时值和和弦信息，需要进一步转换为标准乐谱。下图展示从 JSON 到可渲染双声部符号的四步转换，再经 Verovio 生成 SVG、转成 PNG 的完整数据路径；其中音高拼写、和弦解析、节奏量化和全局装配依次决定最终谱面的内容。

![原论文 Figure 2：Overview of the SheetSage-OMR dataset creation pipeline.](/audio-research-portal/images/papers/2612.32153/figure-2-41fa01e5c111fbb8.png)

*论文图 2：SheetSage-OMR 数据构建流程：从 JSON 标注经四步转换、双声部装配与谱面渲染得到图像（原论文 Figure 2）。*

流程先依据当前调号把 0 到 11 的整数音级拼成记谱音名，例如 F♯ 大调中的音级 5 写成 E♯ 而非 F；调内音按音级字母映射，半音再依调性语境与五度圈邻近关系决定。和弦根音沿用同一等音拼写规则，转位和弦的其余和弦音与低音也保持和声拼写一致，再与性质、转位合成 Harte 简写标签。随后把旋律与和弦的浮点拍点合并到同一节拍网格，决定每个旋律事件伴随哪个和弦，并量化时值；跨小节线或拍界的量化时值会被切分并用连线连接。最后按统一时间切片写成旋律与和弦两条平行声部：和弦延续时插入“.”，小节线和调号变化写在对应拍点，文件尾以标准终止符结束。

#### 真实采集与数据集对照

真实图像测试集取 500 个与训练、验证、测试划分均不重叠的样本，先用 5 种音乐字体随机选一种生成谱面并打印，再由 2 台打印扫描设备按 200 dpi 或 300 dpi（每英寸点数）扫描，并由 2 部手机在不同位置和光照下拍摄，共得到 500 张扫描图和 500 张手机照片。这样共有 1,000 张真实采集图像，但只对应 500 份不同乐谱内容。

下表比较 SheetSage-OMR 与已有光学音乐识别数据集。原文矩阵按三列抽取：首列同时写数据集和样本量，第二列写类型及是否含和弦，第三列写图像来源；下文逐格保留这些原始单元格，并保留其中的“87k”“26k” 和“2 × 500”。

| Dataset Samples Type |  | Chords Source |
| --- | --- | --- |
| PrIMuS [6] 87k | Monophonic No | Rendered |
| GrandStaff [11] 54k | Piano No | Rendered |
| JAZZMUS [14] 293 | Lead sheet Yes | Handwritten |
| SheetSage-OMR 26k | Lead sheet Yes | Rendered |
| 2 × 500 | Lead sheet Yes | Scan/Photo |

从表中可见，PrIMuS 与 GrandStaff 分别列为 87k 和 54k 个样本，但都不含和弦；JAZZMUS 行是含和弦的手写主旋律谱，SheetSage-OMR 的 26k 个渲染样本也含和弦，规模约为 JAZZMUS 的 90 倍，另有“2 × 500” 个扫描或拍摄图像样本。这里的差别不仅是数量，还包括是否含和弦、渲染或手写、扫描拍摄等采集方式。

数据质量检查采用人工抽查：6 位有经验的音乐人每人审阅 30 至 50 首不同歌曲的 `**kern` 文本和对应渲染谱，未发现系统性转写或排版错误；真实采集图像也逐张检查了内容完整、清晰以及图像与符号真值配对正确。该检查属于抽样审校，覆盖范围有限；评分者一致性统计在原文中未报告。

### 用预训练视觉编码器替换 SMT 的卷积编码器

模型以 Sheet Music Transformer（SMT）为基线，保留其自回归 Transformer 解码器，只把原来的卷积神经网络视觉编码器替换为两个预训练选项之一：ConvNeXt V2-Tiny 或 MuSViT。两者都从预训练权重初始化，再与解码器联合微调，使编码器参数与解码器参数同步更新；这一改动检验的是预训练视觉表示能否改善整页主旋律谱识别。

从输入到输出的张量流如下。整页谱面图像先进入预训练编码器；ConvNeXt V2-Tiny 直接给出二维特征图，MuSViT 则去掉类别（CLS）词元后把图像块词元序列重塑为二维特征图。两种特征都经 \(1\times1\) 卷积和 GroupNorm 从 768 通道投影到 256 通道，保留二维空间排列，加上二维位置编码后再展平，成为解码器交叉注意力的记忆序列。输入图像分辨率、特征图高宽和块数量在原文中未给出，每页实际词元长度取决于这些配置。

下图把上述路径与解码器画在同一张结构图中。上半部从谱面图像经预训练编码器、投影、二维位置编码和展平进入交叉注意力；下半部从已预测词元出发，经嵌入、一维位置编码和 8 层解码器得到联合符号序列，虚线表示下一步生成时把输出回送。

![原论文 Figure 3：Architecture of our OMR model based on the Sheet Music Transformer \[12\].](/audio-research-portal/images/papers/2612.32153/figure-3-78b5d362abb17d64.png)

*论文图 3：预训练视觉编码器与自回归解码器架构：特征由 768 维投影至 256 维并生成联合符号序列（原论文 Figure 3）。*

图中解码器的每个词元先由 256 维嵌入表示，并与一维位置编码相加，再依次经过自注意力、交叉注意力和 256 维前馈网络，每个子层配有残差相加与归一化。交叉注意力读取的是上方展平后的视觉记忆，因此解码每一步都可在整页图像特征中定位所需信息。最后的记谱投影把隐藏表示变成词元概率，输出同时包含 `**kern` 旋律与 `**cdata` 和弦的联合序列。

这一设计保留了 SMT 的二维位置编码和自回归输出接口，同时改变了视觉特征的来源。两种编码器的参数量、视觉特征层数、适配器具体结构和图像分块大小在原文中未给出；推理时的搜索方式（贪心、束搜索或其他采样）也未说明。因此可确认模块连接和张量维度，完整网络配置和每页时延仍需另行确定。

### 联合微调、离线增强与手写域迁移的训练安排

输出词元采用 Martinez-Sevilla 等提出的中级词元化：旋律声部把音高写成独立词元，变音号、附点、延音线、圆滑线和符杠等分别编码；和弦声部在出现时分别编码根音、类型、扩展音和低音；拍号、调号、谱号、声部定义和小节分隔符则保留为完整词元。这样的切分让符号错误率（SER）在符号层面计数，同时字符错误率（CER）仍在字符层面计数，两个指标对同一错误的敏感程度存在差异。

训练使用 Adam 优化器和交叉熵损失。预训练视觉编码器及其适配器采用较低初始学习率：SheetSage-OMR 上 ConvNeXt V2-Tiny 一侧为 \(2\times10^{-5}\)，MuSViT 一侧为 \(1\times10^{-5}\)，其余参数为 \(2\times10^{-4}\)；学习率按已处理训练样本数余弦衰减。训练采用 BF16 混合精度，梯度裁剪最大范数为 1，最多训练 200 轮，每 5 轮在验证集评估一次；若连续 5 次评估都没有出现超过 0.01 个百分点的验证 SER 改善，就触发早停，并保留验证 SER 最低的检查点。

离线数据增强只施加于 SheetSage-OMR 训练划分。对每一页，作者用配对的音乐与文本字体并改变排版参数，再由 Verovio 重新渲染出 3 个额外变体；随后用 OpenCV 做轻度仿射变换，并叠加纸张纹理、亮度与对比度变化、高斯噪声、水平划痕和 JPEG 压缩等整页退化。这样每张训练页对应 1 个原始版本和 3 个增强版本，目标是覆盖扫描和拍摄中常见的光照、纸面、噪声、压缩与几何变化。

在 JAZZMUS 上，作者按 Martinez-Sevilla 等的最佳配置沿用“手写图像与合成图像并用” 的训练数据设置，并让每种模型都从 SheetSage-OMR 上验证 SER 最低的检查点开始微调。微调时重新初始化优化器，视觉编码器及其适配器初始学习率为 \(2\times10^{-5}\)，其余参数为 \(1\times10^{-4}\)，后者相对 SheetSage-OMR 训练时的 \(2\times10^{-4}\) 减半，以限制预训练权重变化。编码器与解码器均保持可训练，损失仍为交叉熵，最终检查点依据验证 SER 选择；该阶段的冻结模块及是否采用与主训练完全相同的早停规则，原文未说明。

因此，这里的“预训练” 指视觉编码器的初始化来源，训练中编码器与解码器共同更新；较低学习率用于控制更新幅度。批大小、权重衰减、随机种子和实际训练轮数在原文中未给出，复现时需另行确定。

### 渲染、真实采集与手写三类评测的结果边界

评测在 3 种设置上展开：SheetSage-OMR 渲染测试集、由 500 份不重叠乐谱生成的 1,000 张真实图像测试集，以及手写 JAZZMUS。指标均为编辑距离口径且越低越好：CER 在字符级计算，SER 在制表符和换行分隔的符号级计算并作为主指标，行错误率（LER）在行级只要预测行与真值行有任何差异就计一次错误。由于同一音乐时刻的旋律与和弦写在同一行，LER 也能反映二者的时间对齐错误。

比较时需注意三点。第一，Martinez-Sevilla 等在 JAZZMUS 上的数字直接引自其原论文，且其模型基于 SMT 并先用复调钢琴乐谱识别检查点初始化；本文的 SMT 行则先在 SheetSage-OMR 上训练，再在 JAZZMUS 上微调，因而起点存在差异。第二，本文各模型在同一数据划分、词元化和指标定义下比较，原文未报告重复实验、置信区间或显著性检验。第三，真实图像测试集虽有 1,000 张图，却只来自 500 份不同乐谱，每份乐谱提供扫描和拍摄两种采集版本。

先汇总原文结论中明确带百分号的 SER，再结合论文表 2 的完整行列分析基线和各变体。表中数字均已带单位 %；它汇总结论句能直接核对的最佳值和 JAZZMUS 既往最佳，完整结果表仍以论文表 2 为准。

| 评测设置 | 原文结论中的 SER 结果 |
| --- | --- |
| SheetSage-OMR 渲染测试集 | 本文最佳配置 0.28% |
| SheetSage-OMR 真实图像测试集 | 本文最佳配置 0.30% |
| JAZZMUS 手写谱 | 本文最佳 7.27%，既往最佳 11.90% |

这张摘要表列出结论句明确带百分号的最佳值和 JAZZMUS 既往最佳；判断相对 SMT 的收益需结合原文表 2 的完整行列，且 JAZZMUS 的既往最佳来自不同初始化与训练流程，差值来源需分别看待。

#### 渲染谱与真实采集图像的收益

在渲染测试集上，SMT 的 CER、SER、LER 为 5.55%、5.28%、6.90%；换用 ConvNeXt V2-Tiny 后为 0.57%、0.45%、0.94%，换用 MuSViT 后为 0.46%、0.37%、0.92%。加入数据增强后，ConvNeXt V2-Tiny 为 0.54%、0.45%、0.89%，MuSViT 为 0.34%、0.28%、0.67%。在原文表 2 已展示的全部可比行中，MuSViT 加增强的三项均最低；ConvNeXt V2-Tiny 加增强的 SER 与未加增强同为 0.45%，说明增强在该指标上保持相同。

真实图像集上的差距更大。SMT 的 CER、SER、LER 为 72.08%、55.78%、83.59%；未加增强的 ConvNeXt V2-Tiny 为 13.90%、12.31%、25.76%，MuSViT 为 17.56%、10.82%、27.52%，二者互有长短。加入增强后，ConvNeXt V2-Tiny 降至 2.35%、2.17%、3.93%，MuSViT 降至 0.45%、0.30%、1.01%；MuSViT 加增强仍是已展示行中三项均最低者。增强把真实图像的 SER 压低一个数量级以上，与其模拟光照、纸面、噪声、压缩和几何畸变的做法一致；原文未做逐项退化消融，总收益与各退化因素的关系尚需分别验证。

#### 手写 JAZZMUS 的混合结果与剩余差距

JAZZMUS 上的排序不再一致。既往最佳结果的 CER、SER、LER 为 13.67%、11.90%、29.68%，本文 SMT 为 14.26%、12.85%、33.77%。ConvNeXt V2-Tiny 为 7.78%、7.28%、18.29%，MuSViT 为 8.79%、8.38%、21.59%；加增强后，ConvNeXt V2-Tiny 为 7.73%、7.50%、18.08%，MuSViT 为 7.68%、7.27%、19.54%。在全部已展示行中，MuSViT 加增强的 CER 和 SER 最低；LER 为 19.54%，高于 ConvNeXt V2-Tiny 加增强的 18.08% 和未加增强的 18.29%，因此三项指标各有取舍。

增强在 JAZZMUS 上的影响因指标而异：ConvNeXt V2-Tiny 加增强后 CER 从 7.78% 降到 7.73%、LER 从 18.29% 降到 18.08%，但 SER 从 7.28% 升到 7.50%；MuSViT 加增强则把 CER、SER、LER 分别从 8.79%、8.38%、21.59% 改善到 7.68%、7.27%、19.54%。未加增强时 MuSViT 的三项均逊于 ConvNeXt V2-Tiny，说明编码器优势依赖域与增强组合，选型需结合目标域。即便取 7.27% 的最佳 SER，手写域与渲染域 0.28% 之间仍有明显差距。

数值之外，原文用一个 3 小节片段展示错误形态。下面对照真值、SMT 基线与本文 MuSViT 加增强模型的符号序列和五线谱：紫色标出音高错误，橙色标出和弦错误。这个例子用于观察局部错误是否被修正，完整测试集统计仍以表 2 为准。

![原论文 Figure 4：Measures 30 to 32 from Toby Fox’s Snowy.3 It demonstrates that our model corrects most of the…](/audio-research-portal/images/papers/2612.32153/figure-4-44e5e49ca25a1a59.png)

*论文图 4：《Snowy》第 30 至 32 小节的符号对照：SMT 的音高与和弦错误及 MuSViT 加增强模型的剩余错误（原论文 Figure 4）。*

该片段取自《Snowy》第 30 至 32 小节。真值首小节和弦为 B:(4,b7)，SMT 错成 B:(5,7)，并把 8ee 写成降音 8ee-；本文模型恢复了 4b 音和首小节和弦。第三小节真值 B:(b7,12) 在两个模型中仍错：SMT 写成 B:(5,b7)，本文模型写成 B:(b7,13)。因此它支持“修正了大部分示例错误但仍保留一个和弦错误” 的局部描述；所有和弦或音高错误是否解决仍需完整统计判断。

### 数据覆盖、比较口径和指标语义留下的限制

数据覆盖仍有明确边界。SheetSage-OMR 的源语料是众包的流行音乐标注，只包含旋律、和弦、调号与拍号，不包含歌词、配器或完整伴奏；作者因无法从源标注可靠区分装饰音与短时值普通音符而排除了 30 个含装饰音片段，因此该数据集的适用范围不含装饰音记谱。音高拼写、和弦拼写、量化与连线切分都依赖规则和当前调性上下文，这些转换本身可能引入系统性偏差，人工抽查可降低风险，但仍存在残留风险。

真实图像测试集比纯渲染测试更接近采集条件，但它仍是从 500 份乐谱打印后，用 5 种字体、2 台打印扫描设备和 2 部手机在有限位置与光照下采集的受控集合，与任意历史印刷品、手写稿、低质量翻拍或复杂拍摄场景仍有距离。6 位音乐人每人审阅 30 至 50 首的人工检查属于抽样审校，且原文未报告评分者间一致性、错误率估计或置信区间。

比较口径方面，JAZZMUS 的既往结果与本文模型在预训练数据和初始化上不同；本文虽有在 SheetSage-OMR 上训练的 SMT 作为对照，但不同视觉编码器与增强组合之间仍可能同时改变表示、优化动态和域适应，差异来源需分别分析。论文未报告重复运行、误差条或显著性检验，表中数值只能按单次报告的点估计理解；真实图像集 1,000 张图也只对应 500 份不同乐谱，同一作品对应扫描与拍摄两种采集版本，样本独立性有限。

指标语义也限制结论。CER、SER、LER 都是对真值序列的编辑距离，能衡量字符、词元或整行差异，与演奏正确性、检索命中率或音乐可读性仍有距离；例如一个和弦性质错误和一个小节分隔符错误在 SER 中可能各计一次，但音乐后果不同。LER 因旋律与和弦同处一行而能间接反映时间对齐，原文未单独给出旋律和和弦对应关系的精确率或召回率，人工评测与演奏评测亦未提供。

推理与部署证据不足。论文未报告两种编码器和解码器的参数量、单页推理时延、吞吐、显存、模型大小或不同高度谱面的最坏情况开销，也未说明自回归解码的搜索策略、缓存与批处理方式。由于输出是整页符号序列而非实时音频，原文未给出流式前瞻或实时率指标；在线扫描或移动端部署的适用性需额外测量。

### 复现所需条件与按场景选型的工程判断

复现这项工作时，最低可核对链路是：从 SheetSage JSON 排除指定片段并做调性相关拼写、共享网格量化与双声部装配，渲染为图像；按艺术家名称划分数据；实现中级词元化；在 SMT 解码器前接入 ConvNeXt V2-Tiny 或 MuSViT，把 768 通道特征经 \(1\times1\) 卷积与 GroupNorm 投影到 256 通道，再加二维位置编码和展平；最后按给定学习率、早停规则、BF16 与增强策略训练，并用 CER、SER、LER 比较。

原文未披露的条件会直接影响复现成本：输入图像分辨率和缩放、批大小、权重衰减、随机种子、GPU 型号与数量、实际训练轮数、编码器参数量、适配器完整结构、推理搜索策略以及单页时延均未给出。仅照搬已披露的学习率和层数，结果仍取决于上述未披露条件；复现时应先固定数据划分、词元化和渲染版本，再报告多次运行的均值与波动，并把渲染测试与真实采集测试分开。

按工程目标选型时，若输入主要是干净渲染谱，MuSViT 加数据增强在已展示三项指标上最低；若输入包含扫描与拍摄变化，增强带来的收益远大于仅更换编码器，且 MuSViT 加增强在真实图像三项上最低；若目标是手写 JAZZMUS，SER 和 CER 倾向 MuSViT 加增强，但 LER 更偏向 ConvNeXt V2-Tiny 系列，需按业务更在意整行对齐还是符号错误来选择。上述选择以单次点估计和已测数据域为前提，跨到其他印刷风格、手写风格或整页长度时仍需重新验证。

代码、数据与权重需分开判断。论文称代码和数据集将公开；当前可确认的作者代码、数据集或模型权重下载尚未提供，权重发布说明也未见。现有证据支持“计划公开”，尚不足以支持“已经可获取” 或“存在可直接运行的复现包”。若要开展实验，应先确认数据许可、SheetSage 源标注版本、Verovio 渲染环境、预训练编码器权重来源和评测脚本，再决定是否自行重建流程。

论文最后提出继续在更广泛的主旋律谱数据和谱面风格上检验预训练视觉编码器，并设计更能反映错误音乐意义的评价指标。这与前文证据边界一致：当前最强的定量结论是渲染和真实采集测试上的 SER 大幅下降，以及手写 JAZZMUS 的有限改善；音乐可用性、对齐质量与部署成本是否真正改善，仍需额外实验。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：主数据来自 SheetSage 的 26,175 段 JSON 标注，排除 30 个含装饰音片段和 1 个空片段后为 26,144 个主旋律谱样本，渲染后为 26,182 张图像；按艺术家名称以 8∶1∶1 分为 21,206、2,180、2,758 个样本。另有 500 个不重叠样本生成的 500 张扫描图和 500 张手机照片，共 1,000 张真实图像测试图。JAZZMUS 含 293 张手写谱图像、163 首作品，微调沿用既往手写与合成图像并用的设置。
- **算力与训练耗时**：原文未披露训练所用 GPU 型号、数量、显存与训练时长；训练使用 BF16 混合精度，最多 200 轮，并依据验证集 SER 选择检查点。评测硬件与推理加速硬件同样未披露。
- **核心超参数与配置**：采用 Adam 优化器和交叉熵损失；SheetSage-OMR 初始学习率为 ConvNeXt V2-Tiny 编码器及适配器 0.00002、MuSViT 编码器及适配器 0.00001、其余参数 0.0002；JAZZMUS 微调为 0.00002 与 0.0001。学习率按已处理样本数余弦衰减；BF16 混合精度；梯度裁剪最大范数 1；最多 200 轮，每 5 轮验证，连续 5 次验证未出现超过 0.01 个百分点的改善即早停。解码器为 8 层、256 维，编码器特征由 768 通道投影至 256 通道。批大小与随机种子原文未披露。
- **推理速度与部署开销**：原文未披露参数量、RTF、单页延迟、吞吐或显存占用。模型以自回归方式把已生成词元回送解码器，并将编码器特征经交叉注意力读取；具体解码搜索或采样策略、缓存长度与批处理方式未说明。
- **开源产物与协议状态**：论文仅称代码和数据集将公开，目前未见可确认的作者公开代码、数据集或模型权重，也未说明权重发布安排，因此不能认定已有可直接运行的复现包。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.32153v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建 26,144 个 lead sheet 样本并渲染为 26,182 张图像，规模约为既有 JAZZMUS 的 90 倍，直接回应数据稀缺瓶颈。

- 核心优势：另构建 500 样本扫描与拍照配对的 1,000 张真实图像测试集，覆盖 5 种字体及 200/300 dpi 等采集变化。

- 核心优势：MuSViT+Aug 在渲染与真实图像主指标 SER 上优于内部 SMT，并在 JAZZMUS 取得表列最低 SER，但 JAZZMUS 的 LER 高于 ConvNeXt V2-Tiny+Aug。

- 主要短板：真实测试 500 样本来源及与已全部计入三划分的 26,144 样本之间的数量关系未解释，真实图也只报告混合总体结果。

- 主要短板：预训练收益未以相同架构随机初始化对照隔离，JAZZMUS 与[14]的比较又混有预训练数据差异。

- 主要短板：数据质量检查未报告评审者间一致性或定量错误率，且缺重复运行、误差条、显著性检验与采集子组误差。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
