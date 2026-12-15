---
title: "When AI Annotates First: Measuring Its Impact on Music Score Labeling"
date: 2026-12-14
draft: false
description: "针对像素级乐谱版面标注耗时且跨馆藏难通用的问题，PIXELSMART 以模型提议加人工修正与人在回路微调把平均耗时压到 03:02 分钟每补块并把宏平均质量做到 92.0%，代价是域外提议仍需大量修正与多轮微调投入。"
tags: ["开源工具", "数据标注", "人类参与评测", "光学乐谱识别"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先由模型提议再由人工修正的乐谱像素标注"
paper_digest_original_title: "When AI Annotates First: Measuring Its Impact on Music Score Labeling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-256"
paper_digest_workbench_source_sha256: "ba7824082f8956baba7e3af84239b1c673900488d70d761bea3f88c0b8392d59"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_256.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1U-p0W0mmQNpWvl72Ow3CVxpe2G9fgNBS&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "光学乐谱识别"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对像素级乐谱版面标注耗时且跨馆藏难通用的问题，PIXELSMART 以模型提议加人工修正与人在回路微调把平均耗时压到 03:02 分钟每补块并把宏平均质量做到 92.0%，代价是域外提议仍需大量修正与多轮微调投入。"
paper_digest_reader_sections: [{"heading":"像素级乐谱版面标注为何耗时且难以跨馆通用","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先由模型提议再由人工修正的循环如何运转","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"修正量、置信度与纠错效果如何提示是否需要微调","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨域提议有多可靠，人工修正后的最终质量如何","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"标注耗时、修正量与微调回落的代价分解","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University Institute for Computing Research, University of Alicante, Spain"],"name":"Alejandro Galan-Cuenca"},{"affiliations":["University Institute for Computing Research, University of Alicante, Spain"],"name":"Juan P. Martinez-Esteso"},{"affiliations":["University Institute for Computing Research, University of Alicante, Spain"],"name":"Carlos Pérez-Sancho"},{"affiliations":["University Institute for Computing Research, University of Alicante, Spain"],"name":"Francisco J. Castellanos"},{"affiliations":["University Institute for Computing Research, University of Alicante, Spain"],"name":"Antonio Javier Gallego"}]
paper_digest_abstract_sha256: "6e571bc73fe67f3459c9cfbbc805644579db509745fe8290e22f720b4c850690"
paper_digest_sidecars: {"citation.bib":{"sha256":"30e067c6e30a1d0487ca7aa48fa43cec085c0d28cb8c6631bcf60ed3bc5a1fac","url":"/audio-research-portal/client/papers/2026-12-14/conference-4505c19c0012a790e5e5e4d5/citation.bib"},"citation.json":{"sha256":"ed8b48540748260bc7f4ebca64c3d9cebf53ee75aae8d5b15faefaa4f6ac5bf0","url":"/audio-research-portal/client/papers/2026-12-14/conference-4505c19c0012a790e5e5e4d5/citation.json"},"citation.ris":{"sha256":"f9a84821247d84628822b95e6264b3012c6b4f5ef07bc705c128295ed2c18210","url":"/audio-research-portal/client/papers/2026-12-14/conference-4505c19c0012a790e5e5e4d5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6d2b428036e0255fa2bf2491fcc6e05d8cd36ebef975fa58cbf5c1d4019007e6","url":"/audio-research-portal/client/papers/2026-12-14/conference-4505c19c0012a790e5e5e4d5/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-256"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_256.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1U-p0W0mmQNpWvl72Ow3CVxpe2G9fgNBS&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "8cbb5cdc3819e80b727e67557ea9256d1d160b53075d06081884d74cfcd8a6a7"
paper_digest_api_reader_plan_sha256: "734745e02af9587ad584b8d5335f64be557825a949aa0b844fe5a17aef0b1d61"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9802c0e63ce00904a13ab4fed4cd01b54c69237595b6a5c337a01f899a1bf904"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "86ca61b8d44de5af4d188935d1c7473905115281e51ea2711c96fa94b026e493"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5f492d9ac0167c9593fa061da06402c16b0f50538ef690241b2889f7d3741462"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "905cbea1bef131905bb0698e7af934135ff1017c48fa5f0db2ed16e1863f290e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.open-source-tool","label":"开源工具"},{"facet":"method","id":"method.data-annotation","label":"数据标注"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"task","id":"task.optical-music-recognition","label":"光学乐谱识别"}]
paper_digest_primary_method: "数据标注"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 先由模型提议再由人工修正的乐谱像素标注

> 英文题目：*When AI Annotates First: Measuring Its Impact on Music Score Labeling*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-256`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_256.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1U-p0W0mmQNpWvl72Ow3CVxpe2G9fgNBS&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：系统技术报告

## 👥 作者与机构

- Alejandro Galan-Cuenca：University Institute for Computing Research, University of Alicante, Spain
- Juan P. Martinez-Esteso：University Institute for Computing Research, University of Alicante, Spain
- Carlos Pérez-Sancho：University Institute for Computing Research, University of Alicante, Spain
- Francisco J. Castellanos：University Institute for Computing Research, University of Alicante, Spain
- Antonio Javier Gallego：University Institute for Computing Research, University of Alicante, Spain

## 📌 核心摘要

**问题与瓶颈：** 光学乐谱识别（Optical Music Recognition，OMR）需先做版面分析（Layout Analysis，LA），把乐谱图像像素划分到谱线、音符、歌词与背景等层，再做高层识别。像素级标注要求专家逐像素精修，耗时且依赖领域知识，而深度模型易特化到训练集的记谱风格、外观与成像条件，新藏品常需重新标注。通用编辑器过于泛化，机构内部工具多不公开，文档类标注工具缺少面向分层乐谱的交互，既有专用 PixelLabeler 相对通用工具仅省约 22% 时间，在 256 × 256 像素块上仍需数分钟，全量标注可达数月，即使结合少样本与主动学习把待标量压缩到一页的一小部分，单个新目标集仍需约 4.5 小时专家投入。

**核心思路与方法架构：** 本文保留少样本选择自编码器（Few-shot Selectional Auto-Encoder，FSAE）的逐层分割能力，把起点从空白画布改为模型提议加人工校对，并闭环复用校对结果做人机回路（human-in-the-loop，HITL）微调与可靠性提示。沿单个 256 × 256 像素块看，输入归一化到 [0，1] 后送入谱线、音符、歌词、背景 4 个独立二分类网络，各输出 [0，1] 概率图，逐像素取最大概率层融合得到提议，界面以可编辑初值呈现并提供笔刷、填充与擦除，标注动作集合把提议修正为验证标签，样本对存入已标集，微调以 5 个周期和 10-4 学习率更新参数以改善后续提议。训练用二元交叉熵并以掩码忽略未标注像素，每周期在标注区域周围过采样 1024 个样本并做旋转、缩放与翻转增强，推理只做概率图加取最大融合。可靠性以编辑次数、人工修正率（Human Correction Rate，HCR）与预测置信比（Prediction Confidence Ratio，PCR）刻画，按分块标注评测，原文未说明流式或实时约束。

**关键实验与核心代价：** 在 3 个目标数据集平均、宏平均 F 分数（F1m，越高越好）上，PIXELSMART 在域外（out-of-domain，OOD）初始化下为 90.2%，高于人工基线 GIMP 的 88.2% 与 PixelLabeler 的 87.9%，域内（in-domain，ID）初始化进一步达到 92.0%，均为同划分同指标下直接可比，其中 OOD 平均对应每个目标所选最难 OOD 模型，ID 平均对应对角模型。在平均单块标注时间（越低越好）上，ID 设置为 3:02 分钟 / 块，低于 GIMP 的 10:31 与 PixelLabeler 的 08:12，原文报告相对 GIMP 减少约 71%、相对 PixelLabeler 减少约 63%，而 OOD 设置为 07:09 分钟 / 块，原文报告仅比 PixelLabeler 省约 1 分钟。主导代价来自提议质量，ID 平均仅需 55.2 次编辑且 HCR 为 1.7%，OOD 则需 133.1 次且 HCR 达 14.9%，但校正有效率（Corrected Error Ratio，CER）在 OOD 为 80.7% 而 ID 为 20.6%，说明差初值仍可经人工大幅纠正。仅用 5 个已校对样本微调后，OOD 平均时间从 7:09 降至 3:41 分钟 / 块，原文报告降幅约 49% 并接近 ID 的 3:02，分目标看 CAPITAN 从 25.2% 升至 82.3%，EINSIEDELN 从 34.0% 升至 69.6%，SALZINNES 从 46.8% 升至 86.5%。

**适用边界与深读导览：** 结论成立于 5 名有经验标注者、统一指南与工具、256 × 256 分块、4 层语义与所选 ID 及最难 OOD 配对之上，未覆盖整页连续标注、更多记谱风格与无经验众包场景。PCR 高于 28、HCR 低于 2% 且动作少于 90 次只是观察到的可靠区间，原文未规定恰好等于阈值时的处理，也未给出整页效率与部署成本。深读可围绕同一工具下 ID 与 OOD 的隔离对比核对初始化增益，再看 PCR 极化、HCR 与编辑次数能否在标注前触发微调，以及 EINSIEDELN 微调后仍远离 ID 参考所揭示的目标集内在难度。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/cperezs/pixelsmart> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 像素级乐谱版面标注为何耗时且难以跨馆通用

#### 输入输出与跨馆瓶颈

光学乐谱识别希望把乐谱图像转成可检索的数字编码，版面分析是其中靠前的分离步骤，需要把同一页上的谱线、音符、歌词与背景逐像素分开，后续识别才能在干净的层上进行。本文输入是一张待标注的目标馆藏图像 \(x\)，输出是与之等大的四类标签图，类别为谱线、音符、歌词与背景。难点在于标注本身既费时又依赖专家，且模型容易特化到训练馆藏的视觉风格，一旦记谱法、纸张外观、成像质量、版式或手写印刷特性变化，就需要为新馆藏重新标注，这种重复负担是语料建设难以扩展的根源。

#### 馆藏外观差异导读

为建立对输入差异的直观认识，可先对照三套馆藏的页面裁剪与其真值着色，观察谱线颜色深浅、音符形状大小与歌词字体风格的差别，理解为何同一模型换馆藏后提议质量会明显波动。这种外观差异直接决定初始提议的可信度，也决定人工修正量的起点，请重点比较上排原图与下排标注在颜色与形态上的对应关系。

[![原论文 Figure 2：Representative page regions from the three datasets considered in this work.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8aa30d91129f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8aa30d91129f/figure-2.png)

*论文图 2：三套馆藏页面裁剪与对应真值着色对照，上排为原图下排为四类像素标注（原论文 Figure 2）。*

三个并排子图分别对应 (a) EINSIEDELN、(b) SALZINNES 与 (c) CAPITAN，每个子图上排为原页裁剪，下排为对应真值着色，真值中红色线条对应谱线，蓝色区域对应歌词与大写首字母，黑色块对应音符符号。上排可见 EINSIEDELN 与 SALZINNES 为纽姆记谱，符头呈方形小块，谱线为红色细线，歌词为哥特式黑体，而 CAPITAN 为有量记谱，符头与符干形态更接近近代五线谱，背景斑点与透印程度也不同。下排着色把风格差异统一到同一套四类标签下，说明任务不是框出目标，而是为每 1 像素指定归属，这也是修正必须精细到笔刷与填充的原因。

#### 数据规模与类别占比说明

下表概括三套数据集的图像数量、平均分辨率与背景、谱线、音符、歌词四类像素占比，可据此判断背景主导程度与小目标难度，为后文宏平均 F1 与修正率的解读提供分母依据，请注意分辨率数量级差异与歌词占比波动对跨域迁移的影响。

| Dataset | #Imgs | Avg. resolution | Bg | St | No | Ly |
| --- | --- | --- | --- | --- | --- | --- |
| EINSIEDELN | 9 | 6496 × 4872 | 87.9 | 3.5 | 2.7 | 5.9 |
| SALZINNES | 10 | 5847 × 3818 | 87.6 | 2.4 | 2.5 | 7.5 |
| CAPITAN | 10 | 2126 × 3065 | 85.7 | 6.6 | 5.1 | 2.6 |

EINSIEDELN 有 9 页，平均分辨率为 6496 × 4872，背景为 87.9，谱线为 3.5，音符为 2.7，歌词为 5.9，SALZINNES 有 10 页，平均分辨率为 5847 × 3818，背景为 87.6，谱线为 2.4，音符为 2.5，歌词为 7.5，CAPITAN 有 10 页，平均分辨率为 2126 × 3065，背景为 85.7，谱线为 6.6，音符为 5.1，歌词为 2.6。背景在三套中均超过 85%，谱线与音符仅占个位数百分比，这种不均衡意味着若按像素合并计算会被背景主导，因此后文采用对四类分别计分再平均的宏平均方式。分辨率上前两套为高分辨率扫描，CAPITAN 明显更小，记谱与成像条件共同构成跨域难度。

为减轻负担，既有路线曾尝试无监督域适应、数据增强、合成数据、主动学习与少样本学习，其中少样本选择自编码器通过在标注区域周围过采样并用掩膜忽略未标注像素，仅用极少量补块即获得可比性能，可减少约 75% 的标注量。工具侧通用编辑器过于宽泛，专用像素标注工具 PixelLabeler 通过面向任务的交互在 256 × 256 像素补块上平均节省约 22% 时间，约合每补块 2 分钟，但把整页中一小部分的标注压缩到约 4.5 小时后，对每个新目标馆藏而言仍是可观的专家投入，这正是本文转向先由模型提议再由人工监督修正的动机。

### 先由模型提议再由人工修正的循环如何运转

相对最近的专用手动工具，本文保留少样本骨干并替换工作起点，不再从空白画布起笔，而是从模型提议起步做验证与修正。信号规格上输入归一化到 [0，1] 并按 256 × 256 像素补块处理，为谱线、音符、歌词与背景各训练一个独立二分类网络，每个网络输出一张同尺寸概率图，再对四层取最大决定每像素归属。界面支持按层配置笔刷、填充与擦除并提供快捷键，可载入 ONNX 格式初始模型，也可配置轮次与学习率做人在回路微调。

为看清数据如何在未标注池、提议模型、人工修正与已标注池之间流动，请先看中央界面截图与四周箭头回路，重点跟踪 \(x\) 向下进入模型、提议向上进入界面、修正对向右汇入已标注池再向左回流更新参数的闭环，注意虚线圆箭头所标的迭代微调方向与单次前向提议的区别。

[![原论文 Figure 1：Overview of the proposed AI-assisted annotation workflow.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8aa30d91129f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/8aa30d91129f/figure-1.png)

*论文图 1：先提议后修正的标注循环，含未标注池提议模型人工修正已标注池与微调回路（原论文 Figure 1）。*

中央深色界面为标注工具截图，中间显示放大的乐谱块，左右分别为笔刷橡皮与图层显隐控制，底部标出 256×256 与坐标，右下方可见自动标注运行按钮。左侧圆柱为未标注训练集 \(D\)，箭头 \(x\) 进入界面，界面下方 \(x\) 再进入蓝色少样本模型 \(f_{\theta_{t}}\)，模型输出 \(\hat{y}=f_{\theta_{t}}(x)\) 返回界面，右侧浅黄框为人工修正 \(y^{*}=A(x,\hat{y})\)，向下以增加 \((x,y^{*})\) 汇入右侧已标注集 \(S\)，\(S\) 向左经微调过程 \(\theta_{t+1}=FT(\theta_{t},S)\) 更新模型并以 \(\theta_{t}=\theta_{t+1}\) 回写，虚线圆箭头标出迭代人在回路微调，完整闭环把每次修正都变成下一次提议的训练信号。

以一个 256 × 256 像素补块为例，归一化后形状为 256 × 256，进入四个层专用网络后各产生一张 256 × 256 的 [0，1] 概率图，可视为 256 × 256 × 4 的堆叠，对最后一维取最大即得 256 × 256 的四类标签，未披露中间特征维度故不展开通道数。训练时用二元交叉熵与随机梯度下降，仅在有标注像素上计算损失并忽略未标注像素，每轮次在标注区域周围抽取 1024 个随机样本增广。推理时为单次前向生成提议而非扩散式反向多步采样，修正后样本累积到 \(S\) 再以更小学习率微调 5 个轮次，用于后续补块，原文未披露冻结范围与延迟、吞吐与显存开销。

### 修正量、置信度与纠错效果如何提示是否需要微调

本节补清可靠性与效果四类量的对象与去向，提议生成沿用少样本选择自编码器对谱线与音符与歌词与背景每层独立建模，推理时把各层概率图逐像素取最大作为多层结果，训练时以二值交叉熵加掩膜忽略未标注像素并在标注邻域过采样增强稀疏监督，两者方向不同不可混淆，人工确认环节把提议变为可入库标签并沉淀为后续微调样本，比较符与单位在阈值处保持原文写法，相等时的触发动作不做引申。

迭代回路的对象是已确认样本集合与模型参数，输入图像来自待标注馆藏，当前模型给出初始提议，标注者校正后得到确认标签并加入已标注集合，后续以该集合对模型做目标域微调并更新参数用于下一批提议，输入归一化到 0 到 1 并按 256 × 256 像素切块，每轮在标注邻域随机抽取 1,024 个样本并配合旋转与缩放与翻转增广，前者解决冷启动提议从无到有，后者解决跨馆藏漂移由弱变强。

#### 动作计数与修正比例的分工

第一类是标注动作数 \(|A|\)，对象是工具记录的笔刷描画与填充擦除等编辑操作次数，变量为计数型整数，去向是效率台账与是否启动目标域微调的经验参考，原文把可靠的域内提议概括为通常少于 90 次动作，而域外提议明显超过该值，此处保留少于与超过的比较符与计数单位，不对恰等于阈值时的动作另作假设，初始训练最多 200 个轮次早停 20 的稳态模型与仅 5 个轮次的轻量微调在此共用同一计数口径，该计数按次累计，与按总像素归一的比例分母不同，因而次数翻倍并不等价于比例翻倍。

第二类是人工修正率，对象是提议 \(\hat{y}\) 与确认标注 \(y^{*}\) 的差异比例，定义为逐像素异或后被改动像素数除以总像素 \(N\)，结果为 0 到 1 之间的比例，常以百分比呈现，数值越高表示模型与标注者一致性越低，去向是在标注后判断提议是否可靠，以 256 × 256 像素补块为例，\(N\) 为 65,536，若改动比例为 1.7% 则对应域内平均水平，若为 14.9% 则对应域外平均水平，该换算仅为一步运算示例，用于说明分母为总像素而非错误像素，该率与按误报漏报计误差的分母不同，故不可与纠错比直接比大小。

第三类是预测置信比，对象是模型自身输出的每层 0 到 1 概率图，用途是在标注前预估可靠性而不改动标签，可靠时概率集中在 0 或 1 附近，不确定时集中在中部，做法是把 0 到 1 等宽分为四个区间 \(Q_{1}\) 至 \(Q_{4}\)，记每区间累积直方图质量为 \(H_{k}\)，定义为 \((H_{1} + H_{4})\) 除以 \((H_{2} + H_{3} + \varepsilon)\)，其中 \(\varepsilon\) 为避免除零的小常数，高值表示两极分化充分，低值提示犹豫并可考虑触发微调，该值不直接改标签而是驱动决策，原文三套组合中域内值分别为 28.2 与 30.2 与 44.3，均高于 28，而 SALZINNES 训练而 CAPITAN 测试仅为 11.6，两极分化明显减弱。

#### 纠错效果与质量口径的区分

第四类是纠错效果，对象是人工修订相对真值 \(y\) 的误差变化，初始误差与最终误差分别定义为提议与确认标注相对真值的误报加漏报之和，纠错比为两者之差除以初始误差，正值表示改善，接近零表示几乎无变化，负值表示退化，与修正率的分工在于前者只量改了多少像素，后者量改动是否减少了相对真值的误差，域外初始误差大因而纠错比可达 80.7%，域内初始误差小因而仅为 20.6%，两者分母不同不可直接比大小，5 位标注者在域内分别为 22.0% 与 19.8% 与 20.4% 与 21.7% 与 19.3%，在域外分别为 81.1% 与 81.5% 与 82.0% 与 80.1% 与 78.9%，高低格局对人稳定。

质量侧最终 F1m 为宏平均口径，先对每层由真正例与误报漏报算层内分数，再对类别数 \(C\) 取均值，而非把四层像素先合并再算一次，该口径避免背景像素占比超过 85% 时主导结果，多层融合也不是跨库检索，而是把四个层模型的概率图逐像素取最大，不存在检索候选再融合的步骤，训练目标是拟合稀疏标注下的层内二分类，推理方向是逐像素选层，初始训练学习率为 \(10^{-2}\) 而微调学习率为 \(10^{-4}\)，两者量级差异对应稳态求解与轻量适配的不同分工，每层网络以随机梯度下降优化，批量为 32 个样本，掩膜机制忽略未标注像素，避免稀疏监督被大量空白稀释。

### 跨域提议有多可靠，人工修正后的最终质量如何

#### 跨域初始性能与置信度

评测公平性上，5 位标注者按统一指南在相同条件下使用相同工具，初始提议质量以宏平均 F1m 衡量，置信度以预测置信比衡量。下表行表示训练集，列表示目标集，对角为域内初始化，非对角为域外迁移，另有对角平均与非对角平均，请结合方向与单位逐格对照。

| Training dataset | CAPITAN | Target dataset EINSIEDELN | SALZINNES | Avg. diag. | Avg. off-diag. |
| --- | --- | --- | --- | --- | --- |
| CAPITAN | 91.23% | 57.43% | 62.72% |  |  |
| F1m EINSIEDELN | 63.22% | 79.56% | 86.70% | 88.1% | 41.6% |
| SALZINNES | 24.40% | 37.60% | 93.63% |  |  |
| CAPITAN | 28.2 | 19.5 | 27.4 |  |  |
| PCR EINSIEDELN | 24.0 | 30.2 | 26.9 | 34.2 | 18.8 |
| SALZINNES | 11.6 | 17.4 | 44.3 |  |  |

域内在对角上均为同列最好，CAPITAN 上为 91.23%，EINSIEDELN 上为 79.56%，SALZINNES 上为 93.63%，对角平均 F1m 为 88.1%。域外波动很大，EINSIEDELN 迁移到 SALZINNES 仍有 86.70%，而 SALZINNES 迁移到 CAPITAN 仅为 24.40%，CAPITAN 迁移到 SALZINNES 为 62.72%，非对角平均仅为 41.6%。置信比趋势一致，域内为 28.2、30.2 与 44.3，对角平均为 34.2，非对角平均为 18.8，最退化的域外如 11.6 与 17.4 明显低于 28。后文标注实验对每个目标各取域内模型与按最低初始 F1m 选出的挑战性域外模型，即 SALZINNES 到 CAPITAN、SALZINNES 到 EINSIEDELN 与 CAPITAN 到 SALZINNES，对比可靠初始化与近最坏迁移。

#### 人工修正后的最终质量

下表为 5 位参与者 P1 至 P5 与平均行在 4 种工作流下的最终 F1m 均值与波动，数值相对官方真值计算并在三套目标上平均，包含通用编辑器 GIMP、专用手动工具 PixelLabeler 与两种初始化的 PIXELSMART，请换基线另起比较并注意每格自带的正负波动。

| Annotator | GIMP | Pixel Labeler | PIXELSMART OOD model | PIXELSMART ID model |
| --- | --- | --- | --- | --- |
| P1 | 86.4 ± 2.1 | 87.3 ± 1.8 | 90.9 ± 2.0 | 92.2 ± 3.1 |
| P2 | 88.1 ± 0.8 | 83.1 ± 2.6 | 90.8 ± 1.9 | 92.1 ± 2.5 |
| P3 | 89.3 ± 1.2 | 89.0 ± 3.1 | 89.8 ± 3.1 | 91.5 ± 2.8 |
| P4 | 88.3 ± 1.3 | 89.1 ± 2.4 | 90.0 ± 3.4 | 92.1 ± 3.4 |
| P5 | 89.0 ± 0.5 | 90.9 ± 3.7 | 89.6 ± 3.2 | 92.1 ± 2.8 |
| Avg. | 88.2 ± 1.1 | 87.9 ± 2.9 | 90.2 ± 0.6 | 92.0 ± 0.3 |

手动侧平均为 GIMP 88.2±1.1 与 PixelLabeler 87.9 ± 2.9，前者略高约 0.3 个百分点，说明专用界面本身未必提升最终质量。模型辅助侧域外平均为 90.2 ± 0.6，域内平均为 92.0 ± 0.3，均高于两个手动基线。分参与者看，P1 在 GIMP 下为 86.4 ± 2.1，在域外辅助下为 90.9 ± 2.0，在域内辅助下为 92.2 ± 3.1，P5 在 PixelLabeler 下为 90.9 ± 3.7，在域外辅助下为 89.6 ± 3.2，在域内辅助下为 92.1 ± 2.8，其余 3 位同样在域内辅助下取得个人最高。相对初始提议，人工修正把平均从域外的 41.6% 提升到 90.2%，把域内的 88.1% 提升到 92.0%，即使较弱的域外提议经修正仍有价值，可靠的域内提议引导效果更强。

### 标注耗时、修正量与微调回落的代价分解

#### 标注耗时与修正量对照

下表为每位标注者每补块平均耗时，单位为分钟，格式为 MM:SS，并在三套目标上平均，包含 GIMP、PixelLabeler 与两种初始化的 PIXELSMART，请在同一划分下逐项比较并把时间单位与波动范围一并保留。

| Ann. | GIMP | Pixel Labeler | PIXELSMART OOD model | PIXELSMART ID model |
| --- | --- | --- | --- | --- |
| P1 | 09:43 ± 01:42 | 07:36 ± 03:14 | 07:39 ± 04:04 | 02:42 ± 01:17 |
| P2 | 10:24 ± 02:05 | 06:21 ± 02:47 | 06:47 ± 03:34 | 03:57 ± 02:49 |
| P3 | 09:01 ± 01:38 | 06:54 ± 02:55 | 08:10 ± 02:00 | 03:33 ± 01:57 |
| P4 | 12:09 ± 03:28 | 10:55 ± 03:57 | 05:23 ± 03:08 | 01:51 ± 01:53 |
| P5 | 11:17 ± 02:20 | 09:13 ± 03:58 | 07:47 ± 02:32 | 03:08 ± 01:25 |
| Avg. | 10:31 ± 01:14 | 08:12 ± 01:53 | 07:09 ± 01:07 | 03:02 ± 00:49 |

平均耗时为 GIMP 10:31 ± 01:14，PixelLabeler 08:12 ± 01:53，域外辅助 07:09 ± 01:07，域内辅助 03:02 ± 00:49。专用界面相对通用编辑器已更快，但最终质量略低，说明效率与质量可分离。域外辅助相对 PixelLabeler 再省约 1 分钟，域内辅助降幅最大，相对 PixelLabeler 约为 2.7 倍加速，相对 GIMP 约为 3.5 倍加速。【教学例子】以秒换算核对降幅，10:31 为 631 秒，03:02 为 182 秒，差值 449 秒除以 631 秒约为 71%，08:12 为 492 秒，差值 310 秒除以 492 秒约为 63%，与原文报告的 71% 与 63% 一致，结果去向是评估大规模标注可节省的工时。分参与者看，P4 在域内辅助下仅为 01:51 ± 01:53，但其 GIMP 高达 12:09 ± 03:28，个体速度差异与提议质量共同决定耗时。

#### 域内与域外修正效果分解

下表为模型辅助下域内与域外初始化的修正量与效果，含动作数 \(|A|\)、人工修正率与纠错比，均在三套目标上平均，原表把六个数字并入一格呈现，解读时需按域内、域外与指标量纲就近拆分，不跨量纲相减。

| Ann. | Actions \|A\| HCR CER ID OOD ID OOD ID OOD |
| --- | --- |
| P1 | 41.5±22.5 137.6±45.4 1.5±0.9 14.7±7.3 22.0±17.8 81.1 ± 7.1 |
| P2 | 87.0±65.5 142.5±63.6 1.5±1.3 14.9±7.3 19.8±20.9 81.5 ± 5.5 |
| P3 | 42.6±18.0 110.7±6.5 1.8±1.1 15.3±7.2 20.4±14.0 82.0 ± 6.9 |
| P4 | 34.9±30.7 107.9±69.6 1.9±1.9 15.3±7.1 21.7±17.0 80.1 ± 6.8 |
| P5 | 70.1±27.8 166.6±50.2 1.6±1.0 14.5±6.7 19.3±20.0 78.9 ± 7.3 |
| Avg. | 55.2±22.3 133.1±24.3 1.7±0.2 14.9±0.4 20.6±1.2 80.7 ± 1.2 |

平均动作数为域内 55.2±22.3 与域外 133.1 ± 24.3，后者为前者 2 倍以上，平均人工修正率为域内 1.7±0.2 与域外 14.9 ± 0.4，平均纠错比为域内 20.6±1.2 与域外 80.7 ± 1.2。分参与者看，P1 域内动作为 41.5 ± 22.5，域外为 137.6 ± 45.4，P5 域内为 70.1 ± 27.8，域外为 166.6 ± 50.2，修正率上 P3 域内为 1.8 ± 1.1，域外为 15.3 ± 7.2，其余各位趋势相同。原文据此给出实用提示，可靠的域内提议保持在低于 2% 修正率且通常少于 90 次动作，而域外提议明显超过这两个值。纠错比在域外更高是预期之中的，因为初始误差更大，可修正空间更大，域内初始误差小故比值较低，但两者最终质量仍以域内更高。

微调分析按目标集报告，初始域外性能与逐个增加 1 至 5 个目标域修正样本后的 F1m 一并给出，虚线为对应域内参考。CAPITAN 从 25.2% 升至 82.3%，EINSIEDELN 从 34.0% 升至 69.6%，SALZINNES 从 46.8% 升至 86.5%，CAPITAN 与 SALZINNES 更接近域内参考，EINSIEDELN 回升较弱，说明效果既取决于源与目标失配，也取决于目标本身难度。耗时随之回落，CAPITAN 从 8:32 降至 2:45 分钟每补块，EINSIEDELN 从 7:41 降至 5:23，SALZINNES 从 5:18 降至 2:57，5 个样本后平均为 3:41 分钟每补块，明显低于初始域外平均 7:09 并接近域内 3:02，降幅约为 49%，代价是需先投入 5 个补块的修正与 5 个轮次的微调计算。

### 假设边界、未验证条件与复现前提

结论成立的前提是受控对照，同一批 5 位标注者遵循同一套指南并使用同一批补块划分与宏平均口径，耗时与修正量的平均均在三套目标馆藏上平均，类别错误占比与按参考量计算的率分母不同不可混用，跨表比较时须回到同一划分与同一指标，否则分母变化可能使方向相反，三套馆藏涵盖不同时期记谱风格与版式，分辨率从 2126 × 3065 到 6496 × 4872 不等，背景占比均超过 85%，该多样性支撑域内与域外对照但也限制外推，5 位标注者均有谱图像分析经验，三套馆藏包括 9 页的 EINSIEDELN 与 10 页的 SALZINNES 与 10 个双页的 CAPITAN，前两者为纽姆记谱而后者为 17 世纪至 18 世纪的手稿记谱。

#### 受控比较中的例外与未胜出项

在同一指标最终 F1m 下，人工对照 GIMP 平均为 88.2 ± 1.1，专用工具 PixelLabeler 平均为 87.9 ± 2.9，两者相近且后者未胜出，个体层面存在例外，标注者 P2 在 PixelLabeler 下为 83.1 ± 2.6，低于其在 GIMP 下的 88.1 ± 0.8，说明界面增益并非对每人一致，而域内提议下 5 人分别为 92.2±3.1 与 92.1±2.5 与 91.5±2.8 与 92.1±3.4 与 92.1 ± 2.8，均取得个人最高，格局稳定。

分目标看微调效果，CAPITAN 从 25.2% 提升至 82.3%，SALZINNES 从 46.8% 提升至 86.5%，EINSIEDELN 从 34.0% 提升至 69.6%，对应域内参考分别为 91.23% 与 93.63% 与 79.56%，前两者更接近参考而后者差距较大，提示源域失配与目标自身难度共同起作用，多因素同变不作单项归因，不把合并平均当作逐组结论。

效率侧须在同一耗时口径下写明双方数值，GIMP 平均为 10:31，PixelLabeler 平均为 08:12，域外提议下为 07:09，域内提议下为 03:02，域内相对 GIMP 减少约 71%，相对 PixelLabeler 减少约 63%，更换对照须重核差值，微调 5 个样本后域外平均从 07:09 降至 03:41，降幅约 49% 并接近域内水平，分目标看 CAPITAN 从 08:32 降至 02:45，EINSIEDELN 从 07:41 降至 05:23，SALZINNES 从 05:18 降至 02:57，不可把合并平均的趋势直接当作逐组结论。

#### 边界条件与复现核对

未验证的部署条件包括真实馆藏的整页连续标注与不同分辨率扫描色彩管理，以及长时间标注疲劳与多人协同审核，还有除三套古籍之外的近代印刷谱与手写谱，工程上每层独立建模再逐像素取最大简单可解释，但前向次数随补块数线性增长，原文未披露延迟与吞吐显存与参数量，是否满足离线批量需求需自行实测，可靠性经验提示如高于 28 与低于 2% 及少于 90 次均来自本文三套数据，换馆藏需重新校准，不宜当作通用门限。

复现前提需区分代码地址与权重提供与可直接运行三件事，论文称工具为公开开源并给出地址，本轮收到的资源记录将其标为第三方可达链接，未确认作者归属，权重是否随代码提供与环境说明是否覆盖载入步骤，需读者对照该地址自行核对，训练配置已披露初始训练最多 200 个轮次早停 20 与微调 5 个轮次，复现时应固定随机抽样与增广种子并记录每补块耗时与动作数，所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为乐谱图像而非音频信号，归一化到 \([0,1]\) 后按 256 × 256 像素补块处理，每层输出同尺寸概率图并经取最大融合，原文未披露采样率帧率码率与前瞻延迟类音频参数。
- **训练与评测数据**：训练与评测共用 EINSIEDELN 9 页 SALZINNES 10 页 CAPITAN 10 页，均含谱线音符歌词背景四层逐像素标注，5 位有经验标注者按统一指南在相同条件下完成对照标注。
- **算力与训练耗时**：原文未披露 GPU（图形处理器）或 CPU（中央处理器）型号数量与训练步数耗时，仅说明提议由少样本模型生成并可在加载 ONNX 模型的标注界面中运行与微调。
- **核心超参数与配置**：每层独立网络以二元交叉熵与随机梯度下降训练，学习率为 \(10^{-2}\)，批大小为 32，最多 200 个轮次并在 20 个轮次无验证提升时早停，每轮次在标注区周围抽取 1024 个样本并做旋转缩放与水平垂直翻转增广，微调为 5 个轮次学习率 \(10^{-4}\)。
- **推理速度与部署开销**：域内平均 03:02 分钟每补块，域外平均 07:09 分钟每补块，通用编辑器平均 10:31 分钟每补块，专用手动工具平均 08:12 分钟每补块，5 个修正样本微调后域外平均降至 03:41 分钟每补块，原文未披露 RTF（实时率）吞吐与显存开销。
- **开源产物与协议状态**：论文正文给出了 PIXELSMART 相关代码地址，尚无法确认作者资源是否已公开，如需获取可对照论文中的地址自行核对。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：ID 模型平均 F1m 达 92.0% 高于 GIMP 的 88.2% 与 PixelLabeler 的 87.9%，单块耗时 3:02 较 10:31 与 08:12 减少约 71% 与 63%。

- 核心优势：仅用 5 个已校对样本微调后 OOD 平均时间从 7:09 降至 3:41 降幅约 49%，CAPITAN 从 25.2% 升至 82.3% 且 SALZINNES 从 46.8% 升至 86.5% 大幅改善。

- 主要短板：表 2 跨域初值与图 3 面向标注子集 Base 数值在数值上不完全相同而原文未解释采样口径差异，影响可核对性。

- 主要短板：OOD 平均 07:09 仅比 PixelLabeler 省约 1 分钟且 P1 出现 07:39 慢于 07:36 反例，EINSIEDELN 微调后 69.6% 仍距 ID 参考 79.56% 较远；仅 5 名有经验者分块评测且无显著性与整页验证。

- 主要短板：原文未说明冻结层范围与名义参数量总参数量可训练量，且训练硬件时长划分种子等关键复现配置缺失较多。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
