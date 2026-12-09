---
title: "MAVIN: Multi-Shot Audio-Visual Generation with Customized Narrative Control"
date: 2026-12-08
draft: false
description: "针对多镜头音画生成的时间错位、可控性不足与脚本不完整，MAVIN 以边界感知注意力、分层文本与身份传播结合多智能体脚本流程，在 1,000 条评测上取得 FVD 231.6 与 STA 0.9897 等优势，代价是限 15 秒与至多 3 人且仍需人工后处理。"
tags: ["基准测试", "数据集", "注意力机制", "扩散模型", "音视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多镜头音画联合生成如何实现边界对齐与身份定制"
paper_digest_original_title: "MAVIN: Multi-Shot Audio-Visual Generation with Customized Narrative Control"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6109"
paper_digest_workbench_source_sha256: "6eb411d3ddf3b4e5db438da47666d41f54b1ea38fe0bc34b8573b7b6ed6d1f1a"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6109"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多镜头音画生成的时间错位、可控性不足与脚本不完整，MAVIN 以边界感知注意力、分层文本与身份传播结合多智能体脚本流程，在 1,000 条评测上取得 FVD 231.6 与 STA 0.9897 等优势，代价是限 15 秒与至多 3 人且仍需人工后处理。"
paper_digest_reader_sections: [{"heading":"多镜头有声影像为何难以兼顾转场对齐与多主体定制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双塔扩散结合分层文本与身份传播的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"面向多镜头叙事的数据组织与渐进训练安排","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"主评测的口径公平性与多维优势代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"关键模块消融显示的归因与缺失验证","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界开销与复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Peking University, Beijing, China","Kling Team, Kuaishou Technology, Beijing, China"],"name":"Kaiqi Liu"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Yunyao Mao"},{"affiliations":["Peking University, Beijing, China"],"name":"Ziqi Cai"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Zheng Geng"},{"affiliations":["Sun Yat-sen University, Shenzhen, China"],"name":"Jing Wang"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Qiulin Wang"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Xintao Wang"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Pengfei Wan"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Kun Gai"},{"affiliations":["Peking University, Beijing, China"],"name":"Shuchen Weng"},{"affiliations":["Peking University, Beijing, China"],"name":"Boxin Shi"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d23cc2d46597e406205227d025ab406a0c14d18115599089585d29c821c935f9","url":"/audio-research-portal/client/papers/2026-12-08/conference-be20e09610dfa7e193e891e6/citation.bib"},"citation.json":{"sha256":"581ecdca48e13c0b192fb4413eed5c5b47e3d3513379d0178255b669a4ed6bd4","url":"/audio-research-portal/client/papers/2026-12-08/conference-be20e09610dfa7e193e891e6/citation.json"},"citation.ris":{"sha256":"29a22659e4b5b0f4b4a36b67216904e17a34aec9986701d1d9290fc40d2236d5","url":"/audio-research-portal/client/papers/2026-12-08/conference-be20e09610dfa7e193e891e6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"58bfb547c08b3bbff2f9cb17b7a84752503b370cc57e1ace3a6ad27a1653bf67","url":"/audio-research-portal/client/papers/2026-12-08/conference-be20e09610dfa7e193e891e6/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6109"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6109"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f0ba41c3a71c8600027a29d98af5b109eef00a292a3ab304e34d7a2280a8ea5b"
paper_digest_api_reader_plan_sha256: "44f11b36f2401d7c79c37c4ba5c2b295168a1eb3fe1192cf78926aff195d76c4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d2ba2c5bfd8546c90638f6e1b4fb9e8b9ed5f22ca7e648b2856569ddcbc98fe8"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "de9d50612ac30a161eacc6f00acb4a1b0639bcef35262fdea3c943b628ec94c3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a238f6faa7f5f6b990060b0a98d8363499a4cbf390581493578b4e8696bdb6e4"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "768f0ef564f5abd0dcef5c78df0e1e35f3d75833b519e1203980d071e092e37b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"task","id":"task.av-generation","label":"音视频生成"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "1c010a179c6fa9c3ce87d6efcc6ddabb0597b10dbe8c1dc98bbad670e2584334"
paper_digest_publication_view_derivation_sha256: "5cec2d851820f7652d09155cfb2ed13302ca2ce42ae92d5b2f26fee36956a2fe"
paper_digest_publication_view_article_sha256: "c613f542efeff59069bac92837385ee673af1ea3d36d38df784c901aa6fe508f"
---

# 📄 多镜头音画联合生成如何实现边界对齐与身份定制

> 英文题目：*MAVIN: Multi-Shot Audio-Visual Generation with Customized Narrative Control*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6109`
> Track：Spotlight




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6109) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.9/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 6.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 3.5/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Kaiqi Liu：Peking University, Beijing, China；Kling Team, Kuaishou Technology, Beijing, China
- Yunyao Mao：Kling Team, Kuaishou Technology, Beijing, China
- Ziqi Cai：Peking University, Beijing, China
- Zheng Geng：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Jing Wang：Sun Yat-sen University, Shenzhen, China
- Qiulin Wang：Kling Team, Kuaishou Technology, Beijing, China
- Xintao Wang：Kling Team, Kuaishou Technology, Beijing, China
- Pengfei Wan：Kling Team, Kuaishou Technology, Beijing, China
- Kun Gai：Kling Team, Kuaishou Technology, Beijing, China
- Shuchen Weng：Peking University, Beijing, China
- Boxin Shi：Peking University, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 输入为自由文本与可选参考图像和参考音频，输出为包含 1 至 6 个镜头、时长 3 至 15 秒、24 fps 与 480p 分辨率的同步视频与音频，需在镜头切换、对话区间与叙事事件上精确对齐。现有单片段联合音视频模型依赖单一全局提示，缺乏显式时间边界，导致镜头间语义泄漏、人物漂移与唇音错位。级联路线先由多镜头文本到视频模型生成画面，再由视频到音频模型配音，后端只能刚性拟合缺乏精细唇动的画面，难以生成可懂语音。纯视频多镜头模型与故事规划智能体则忽略音色与带时间戳的音频线索，无法绑定多角色外观与嗓音。

**核心思路与方法架构：** 与最接近基线 OVI 相比，MAVIN 保留双塔扩散 Transformer 与流匹配联合预测，增量在于分层字幕解耦、边界感知注意力路由与身份感知传播，并以轻量多智能体管线补齐脚本。视频经视频变分自编码器 (Video VAE) 压缩为视频潜码，伴随音频经音频变分自编码器 (Audio VAE) 压缩为音频潜码，可选参考音频另经预训练音色编码器提取纯净音色嵌入。结构解析器先从用户提示抽取全局属性、镜头边界、角色集合与对话区间，身份对齐器关联参考外观与嗓音，叙事细化器再补足动作、镜头语言与对白，形成全局、镜头与角色三层字幕。双塔主干以自注意力提取音视频特征，以分层文本注意力按路由矩阵仅在所属时间边界内可见，以跨注意力实现音视频细同步，经变分自编码器解码器输出同步多镜头音视频，推理通过求解概率流常微分方程完成，论文未说明变分自编码器与音色编码器是否冻结。

**关键实验与核心代价：** 在 MAVINSet 的 1K 样本高保真基准上、在均不提供角色参考的相同推理设置下，MAVIN 的视频保真度以弗雷歇视频距离 (FVD ↓，越低越好) 计为 231.6，低于级联最强基线 CineTrans 的 254.2，音频保真度以弗雷歇音频距离 (FAD ↓，越低越好) 计为 6.8，低于骨干基线 OVI 的 8.3，词错率 (WER ↓，越低越好) 为 0.048，低于 OVI 的 0.093，唇同步得分 (Sync ↑，越高越好) 为 6.032，高于 LTX-2 的 4.365，语音时间对齐指标 (TAMS ↑，越高越好) 为 0.8104，高于 LTX-2 的 0.5343，镜头切换准确率 (STA ↑，越高越好) 为 0.9897，高于 EchoShot 的 0.6002。主观部分为 25 名志愿者在 20 个样本上的四维偏好选择，MAVIN 在各维度均居首，未报告平均意见分与置信区间，也未使用神经代理指标。在提供视频与音频参考的消融条件下，去掉边界感知令牌路由后 STA 从 0.9886 降至 0.5580 且 TAMS 从 0.793 降至 0.582，去掉多智能体管线后 STA 降至 0.6230，论文未提供参数量、显存、每秒实时因子或推理时延。

**适用边界与深读导览：** 结论在时长 3 至 15 秒、每片段 1 至 6 个镜头、每片段至多 3 人、训练与评测按原始视频级不交叠划分且主比较未提供角色参考的条件下成立，超长时长、超过 3 个定制角色与需迭代提示加人工后处理的实际制片流程仍未覆盖。公式与优化目标可查下文 4.1 节，分层路由与身份掩码细节可查 4.2 节与 4.3 节，脚本智能体与数据管线可查 4.4 节与第 3 节，完整对照与消融可查表 1 与表 2，用户研究可查 5.5 节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多镜头有声影像为何难以兼顾转场对齐与多主体定制

近年视频生成模型在单片段保真度上进步显著，但专业创作依赖分镜表与结构化脚本，而非单条提示一次生成。已有联合音画模型多假设单个连续事件由全局提示驱动，对硬切转场与跨镜头长时关联缺乏显式约束，生成的语音与画面常在错误时间出现，难以直接支撑多镜头叙事，尤其在对话密集场景中错位更为明显。对创作者而言，可执行的脚本须明确何时转场、何人说话、音色如何延续，而全局提示无法提供此类约束。

MAVIN 面向的输入是自由文本提示与可选的参考图像和参考音频，输出是 3–15 秒、包含 1–6 个镜头的同步视频与音频，视频为 24 fps 与 480p 规格。输出需同时满足三层要求：镜头边界准确切换，对话严格落在标注的起止秒数内，指定身份的外观与音色在跨镜头中保持稳定。

原文将难点归纳为三点。时间错位指缺少显式边界时文本记号对全部潜位置可见，相邻镜头语义互相泄漏，对话与动作无法锚定到秒级区间。可控性不足指已有方法能定制外观，却很少在多主体场景下定制音色，不同角色的音色与外貌易混淆。脚本不完整指已有规划智能体常省略语音与音效线索，缺少带时间戳的音画提示，联合生成缺少可执行的依据。

已有路线分为两类。级联路线先用多镜头文本到视频模型生成无声画面，再用视频到音频模型补配音，下游配音只能被动拟合已生成的唇动，因上游缺少精细唇动而难以产生可懂语音。联合路线以双塔扩散同时生成音画，提升了基础同步，但仍用全局提示驱动，对硬切与身份长期关联建模不足，跨镜头后人物与背景易漂移，转场精度偏低，这为后文边界路由与身份掩码的设计提供了直接动机。

分层文本是连接自由输入与联合生成的关键接口，全局层交代整体故事与情节走向，镜头层逐段给出动作与对话及其起止秒数，角色层分别说明外观特征与音色特征。跨镜头延续的对话以破折号衔接，外观描述仅在角色出场镜头起作用，音色描述仅在对话区间起作用。参考图像与参考音频均为可选项，用于锚定指定身份，缺省时仍可按文本生成，这为后文统一不提供参考的公平对比埋下前提。

三模块分工对应三难点。边界感知注意力负责把潜空间按镜头切换与对话区间切分，再用路由矩阵限定文本可见性，使全局描述常可见而镜头与角色描述只在对应区间起作用。身份感知传播负责把参考图像与参考音频经编码器转为锚点，并叠加可学习身份嵌入与干净音色嵌入，再用可见性掩码阻止跨镜头与跨身份串扰。多智能体改写负责把自由提示拆为结构解析、身份关联与叙事润色三步，输出带起止秒数的分层文本，三者共同支撑同步生成。

### 双塔扩散结合分层文本与身份传播的总体设计

#### 总体主干与条件组织

MAVIN 以 OVI 为主干，利用其已有的音画联合表示与跨模态对齐先验。视频与音频先经各自变分自编码器压缩为潜码，再送入双塔扩散变换器，堆叠自注意力、分层文本注意力与跨模态交叉注意力，共同预测音画两路的速度场。训练采用流匹配目标，推理时沿预测速度场求解概率流常微分方程，还原同步的多镜头音画序列。条件组织分三阶段渐进引入，避免多类信号互相干扰。

三阶段的划分对应条件复杂度的提升，第一阶段只学习文本驱动生成以稳定音画同步基础，第二阶段分别引入单模态身份锚点以适配视觉与音频参考，第三阶段再联合训练全部条件。双塔结构中自注意力提取各自模态特征，分层文本注意力解耦多层叙事语义，交叉注意力实现细粒度音画同步，三者堆叠多层后共同约束转场、对话与身份的一致性。

#### 分层叙事与身份传播图解

下图分三排展示框架要解决的三件事，阅读时可沿箭头跟踪从用户输入到分层文本再到音画输出的主路径。首排强调时间边界，中间排强调多主体外观与音色定制，下排强调自由文本如何被改写为可执行的脚本。注意每排下方的时间轴与波形示意，它们分别对应转场点、对话区间与叙事事件，为边界感知注意力的动机提供直观依据。

[![原论文 Figure 1：Illustration of our MAVIN framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f559a3ae1c42/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f559a3ae1c42/figure-1.png)

*论文图 1：三排分别对应边界感知对齐多主体身份定制与多智能体脚本生成三条路径（原论文 Figure 1）。*

像素显示首排以 3 段胶片呈现镜头 1 至镜头 3，下方时间轴标出 0.0 秒至 8.9 秒、8.9 秒至 10.2 秒、12.1 秒至 14.2 秒 3 类边界，分别对应转场、对话区间与叙事事件，文字注明哪位身份在哪段说话或靠近镜头。中排左侧并列 ID1 与 ID2 的参考图像与参考音频，右侧胶片与波形示意配音与画面如何跟随身份。下排从左侧用户输入经中间脚本模块得到右侧全局、镜头与角色 3 类文本，镜头文本带起止秒数，角色文本区分外观与音色描述。

下图展示 MAVIN 从用户输入到同步音画输出的完整架构。上部包括紫色用户输入、红色脚本流程、橙色视频分支、绿色音频分支和青色双塔扩散模块。下部展开分层文本、记号交互与边界感知注意力网格。阅读时先看上部从输入到双塔再到解码的主路径，再看下部左侧 3 类文本框与中部记号连接，最后看右侧网格的行列含义，避免将身份区分色误读为模态区分色。

[![原论文 Figure 3：Given free-form user inputs (purple block), we first employ a multi-agent scripting pipeline (red…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/14d8f451afde/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/14d8f451afde/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 3（出版显示裁切）。

*论文图 3：双塔扩散变换器结合分层文本注意力与身份传播的完整生成架构（原论文 Figure 3）。*

像素中部图例明确橙色六边形为视频记号，绿色为音频记号，参考图像记号与参考音频记号分别用粉色与蓝色区分身份，粉色对应 ID1，蓝色对应 ID2，而非一种颜色代表一种模态。实线箭头表示自注意力，点线箭头表示交叉注意力，箭头走向标明同模态内部交互与跨模态锚定交互的分工，这是区分身份定制与模态融合的关键。

文本侧全局描述对全部时刻可见，镜头描述只对落在其区间内的潜位置可见，角色外观只在该角色出场镜头可见，角色音色只在其对话区间可见。视频潜记号按镜头边界划分，音频潜记号按对话区间划分，路由矩阵据此动态决定可见性。推理时双塔变换器在掩码约束下联合去噪，最终由解码器还原画面与波形，原文未披露延迟与吞吐等开销。

身份传播的掩码进一步约束可见性，视频记号只与同镜头自身或同镜头身份的视觉锚点交互，音频记号只与自身或同区间发声身份的音色锚点交互，角色文本只指向对应身份的视觉与音色锚点，视觉与音色锚点之间只允许同身份互访。4 条约束共同防止跨镜头与跨身份串扰，使外观与音色锚点精准传播到目标角色。

音色解耦是身份定制的关键。参考音频本身混杂音色、语义、情感与韵律，若直接拼接会把语句内容误作身份线索。原文因此引入预训练音色编码器提取干净音色嵌入，投影至音频记号维度后广播至参考音频形状，再与可学习角色身份嵌入相加，形成视觉锚点与听觉锚点。这种显式分离使模型在合成新语句时仍能保持音色稳定，而动作与台词严格跟随脚本，而非复制参考原样。

### 面向多镜头叙事的数据组织与渐进训练安排

下图展示自动数据组织流程，阅读时从左至右跟踪原始视频如何变为可训练的多镜头片段。左侧为切分与分组，中间为分层标注，右侧底部为参考合成，箭头标明所用工具。结合文字可理解 800,000 条训练样本与 1,000 条评测样本的来源与质量控制前提，这是复现数据口径的基础。

[![原论文 Figure 2：Overview of our automatic data curation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f559a3ae1c42/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f559a3ae1c42/figure-2.png)

*论文图 2：从原始视频切分分组过滤到分层标注与角色参考合成的数据组织流程（原论文 Figure 2）。*

像素左侧以竖向胶片呈现原始视频，经切分工具分为镜头 1 至镜头 6，再按场景一致性组成场景 1 与场景 2，时间标尺显示 0.0 秒至 15.2 秒等刻度。中部上方全局文本概括甲板情节，中部镜头文本框列出镜头 1 至镜头 4 及 0.0 秒、2.5 秒、4.2 秒、10.8 秒、15.2 秒边界，语音识别分支标出 4.5 秒至 6.3 秒附近的对话波形与时间戳。下部角色框区分外观与音色，底部经提取与合成得到不同姿态与不同语句的身份锚点，强调身份与具体复刻解耦。

数据源覆盖 Condensed Movies、Short-Films-20K、MovieBench、VGGSound、OpenHumanVid 与公开在线视频。预处理要求最低 480p，去除黑边并统一为 24 fps，用光流剔除近静态片段，用美学预测器与 Audiobox-Aesthetics 过滤音画质量，用 Qwen3-Omni 与 SAM2 剔除超过 3 人的片段，用 Scribe 做说话人分离以排除干扰。分层标注由 Gemini-2.5 生成全局、镜头与角色三层文本，Whisper 提取分秒级对话边界，跨镜头延续以“—” 标记。评测集与训练集按原始视频严格不重叠，经人工剔除身份漂移与结构错误，双人标注一致性 Cohen κ 为 0.77。

角色参考的合成意在解耦身份与具体复刻，视觉侧通过图像编辑合成不同姿态与动作，音频侧通过语音合成改变语句内容，只保留外观与音色本质。提取阶段用多模态模型与分割模型定位各角色音画线索，再经扰动合成得到训练用锚点，使模型按脚本生成新动作与新语句，而非复制参考原样。

为避免多类条件互相干扰，训练分三阶段渐进进行。第一阶段只学习文本驱动生成，第二阶段引入单模态身份锚点分别适配视觉与音频参考，第三阶段联合训练全部条件。优化目标为流匹配，同时回归视频与音频两路速度场，使高斯噪声经线性插值路径逼近目标潜码。这种分阶段策略意在减少文本语义、外观锚点与音色锚点之间的优化冲突。附录与算力、优化器、学习率与批量等超参数在原文中未披露，复现时只能依据上述阶段划分与主干选择理解。

### 主评测的口径公平性与多维优势代价

#### 评测口径与公平性前提

评测在 1,000 条人工核验样本上进行，覆盖感知质量、语义一致、音画对齐与多镜头一致 4 组共 13 项指标。感知质量用 FVD 与 FAD，语义用 ViCLIP 的 TVS、CLAP 的 TAS 与 Whisper-large-v3 转写的 WER，对齐用 Sync、ImageBind 相似度与语音时间对齐指标 TAMS，多镜头一致用 SC、BC、跨镜头 CISC、BISC 与转场精度 STA。方向以 ↓ 为越低越好，↑ 为越高越好。公平性上所有模型均不提供角色参考，级联基线先生成无声多镜头再用 Hunyuan-Foley 补音，联合基线采用与本方法相同的推理设定。

级联路线的 WER 与 TAMS 按原文记为不适用，并非漏报，而是上游多镜头模型缺少精细唇动，下游配音只能被动拟合已生成画面，无法产生可懂语音与可对齐的起止时间。联合路线虽能给出语音，但缺少硬切与长时关联的显式约束，跨镜头后人物与背景易漂移，转场精度偏低，这正是后文边界路由要解决的矛盾。

#### 主表趋势与代价

下表为原文完整 Table 1 的精简整理，仅列出 FVD、FAD、TAMS、CISC 与 STA 五列以聚焦核心矛盾，原文完整 Table 1（本精简表未列出）还包含 TVS、TAS、WER、Sync、AV-IB、SC、BC、BISC 等列。行选择两类级联代表与两类联合代表及本方法，数值保留原文精度，级联的 TAMS 以 - 表示不适用，方向与原表一致。

| 方法 | FVD ↓ | FAD ↓ | TAMS ↑ | CISC ↑ | STA ↑ |
| --- | --- | --- | --- | --- | --- |
| EchoShot | 276.3 | 12.3 | - | 0.6104 | 0.6002 |
| CineTrans | 254.2 | 11.9 | - | 0.6073 | 0.5820 |
| OVI | 318.4 | 8.3 | 0.4432 | 0.6121 | 0.4992 |
| LTX-2 | 289.7 | 8.6 | 0.5343 | 0.6015 | 0.5733 |
| Ours (MAVIN) | 231.6 | 6.8 | 0.8104 | 0.6319 | 0.9897 |

从展示五列看，本方法在 FVD 为 231.6、FAD 为 6.8 上同时最低，较次优的 CineTrans 的 254.2 与 OVI 的 8.3 有明显差距。TAMS 为 0.8104，远高于 LTX-2 的 0.5343 与 OVI 的 0.4432，STA 为 0.9897，远高于级联最好的 0.6002，CISC 为 0.6319，略高于展示中级联最好的 0.6104。跨列比较时须注意方向相反不可直接对比数值大小，误读方向会导致完全相反的结论。代价在于级联路线虽在 SC 与 BC 上可达 0.95 以上，但其 TAMS 与 WER 按原文记为不适用，因上游缺少精细唇动，下游难以生成可懂语音。需注意展示的断言仅对本精简表五列成立，原文完整 Table 1（本精简表未列出）的其余列未在此验证笼统最优，且原文未报告方差与置信区间。

#### 定性对比与测量局限

下图以同一雪夜对话提示对比两类基线与本方法，阅读时先看上部多镜头基线六行，再看中部联合生成四行，最后看底部本方法 3 段。注意每行画面下方粉色波形的疏密与连续性，以及人物外貌在硬切前后是否保持，可与主表中的对齐与一致性数值相互印证，这是理解定性现象的入口。

[![原论文 Figure 4：Qualitative comparison with state-of-the-art relevant generation models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f559a3ae1c42/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f559a3ae1c42/figure-4.png)

*论文图 4：同一雪夜对话提示下多镜头与联合生成基线与本方法的画音对比（原论文 Figure 4）。*

像素上部六行中，VideoGen-of-Thought 与 MovieAgent 等行的波形稀疏或与人物错位，EchoShot 与 CineTrans 画面虽相对稳定但下方波形仍显断裂。中部 JavisDiT 行出现黑场与人物跳变，UniVerse-1、OVI 与 LTX-2 行背景与人物存在漂移。底部本方法 3 段保持红发女性与深衣男性的外貌稳定，波形在对话段集中出现。需强调该图仅为定性示例，未附方差，且听感无法从静态波形判断，结论仍以主表数值为准，人工偏好另见小样本选择结果。

一致性指标分工需区分清楚。SC 与 BC 依据 VBench 评估单镜头内部时间稳定性，反映画面是否抖动。CISC 与 BISC 则用 ViCLIP 特征评估跨镜头人物与背景是否漂移，反映硬切后身份能否延续。STA 进一步检验转场时刻是否按脚本执行，TAMS 检验合成语音是否严格落在对话区间。三者结合才能说明边界路由既稳住单镜头质量，又解决跨镜头漂移与错位。

### 关键模块消融显示的归因与缺失验证

消融在提供视频与音频参考的定制设定下进行，完整模型在此设定下为 FVD 241.9、FAD 6.9、TAMS 0.793、STA 0.9886。去掉边界路由后记号跨边界自由交互，相邻镜头语义泄漏，FVD 升至 268.4，TAMS 跌至 0.582，STA 跌至 0.5580，CISC 跌至 0.5520，多镜头一致性损失最大，说明显式边界是转场精度的关键。

去掉身份掩码后参考锚点跨镜头与跨身份自由交互，出现外观与音色串扰，CISC 从 0.6397 跌至 0.5710，STA 从 0.9886 跌至 0.8010，而 FVD 为 256.9、TAMS 为 0.787，下降幅度小于去掉边界路由，说明掩码主要保障跨镜头身份稳定，而非整体保真。该结果与设计预期一致，即掩码约束的是跨身份可见性，而非生成保真上限。

去掉预训练音色编码器后模型难以将音色与语义情感韵律解耦，Sync 从 6.057 微跌至 6.010，跨模态相似度从 0.266 跌至 0.258，影响集中在音画同步。直接喂自由提示而不经多智能体脚本流程时，STA 从 0.9886 跌至 0.6230，TAMS 从 0.793 跌至 0.569，转场与时间对齐同时恶化，说明解耦叙事语义不可或缺。上述消融均未报告方差，也未做显著性检验。

用户研究在 20 个样本上请 25 人做偏好选择，本方法在音画质量、多镜头身份一致、音频与视频叙事符合四维分别获 36.8%、42.2%、66.4% 与 64.6%，高于各基线不足 10% 的水平。脚本质量另有 25 人评价，完美占 84.2%，可接受以上合计 94.6%。但样本仅 20，人数仅 25，无置信区间，且为偏好选择而非标准听测，神经代理与人工听感之间的背离仍未验证。

3 个偏好维度分别对应保真、稳定与服从指令，音画质量看画面与声音各自是否自然，身份一致看跨镜头是否混淆，叙事符合看音画事件是否落在脚本指定区间。脚本流程的四档评价中失败与临界合计不足 6%，表明分层改写大多可用。受限于小样本与偏好选择范式，该结果只能作为主客观指标之外的补充，不宜外推为通用听感结论。

需注意消融完整模型数值与主表不同，主表在不提供角色参考的公平条件下测得 FVD 为 231.6，而消融在提供视频与音频参考的定制设定下测得 FVD 为 241.9，两者前提不同不可直接对比优劣。原文明确消融因涉及定制能力而统一加入参考，这种设定使边界路由、身份掩码与音色编码器的贡献能在身份锚点存在时被单独剥离，结论只在该前提下成立。

### 边界开销与复现选型建议

当前结论成立依赖明确前提：片段限 3–15 秒、1–6 个镜头、每片段至多 3 人，训练与评测按原始视频严格不重叠。超出此时长、镜头数或人数的表现原文未评测，不同语言、强噪声或复杂音乐下的 WER 与对齐稳定性亦未覆盖。模型上限为 15 秒与至多 3 个定制角色，实际影视流程仍需反复改写提示与人工后处理。未来若集成更强基础模型并扩大参数规模，实用性有望提升，但原文未给出具体路线。

复现需注意原文未披露算力、优化器、学习率、批量、层数与潜维度，附录亦未披露补充证明。训练数据组合与过滤阈值虽有描述，但美学与质量阈值未给具体数值。按本次收到的来源清单，未发现可验证的作者资源，代码、权重与数据均应视为原文未披露，不可写为已公开。系统不可直接运行，需自行实现双塔变换器、边界路由与身份掩码。

选型上若只需单镜头配音，级联方案更轻但需接受唇动不同步与不可懂语音风险。若需多镜头叙事且要求对话落在秒级区间并保持音色，应采用本方法的边界路由与身份掩码，并配套分层脚本改写。若无参考图像与音频，公平评测显示本方法仍具优势，但定制能力无法发挥。试听导引方面原文未提供试听页，阅读时可以对照定性图的波形疏密与人物稳定性理解现象，不虚构听感。

应用层面原文给出 4 类工作流，可编辑的对话区间允许直接控制语速与停顿，故事板改写允许调整情节走向而不重写全部提示，图像与音频参考允许灵活指定外观与音色，多智能体改写则把自由提示转为结构化多镜头叙事。这些能力共同降低脚本规划门槛，使生成结果更贴近专业影视流程，但仍依赖人工核验与后处理。

人数与时长上限与数据过滤直接相关。训练在过滤后只保留至多 3 人的片段，超过 3 人的片段已被剔除，模型未见过更密集的多人交互。时长限定在 3–15 秒且单组含 1–6 个镜头，超出该范围的长时关联与多人音色区分均属分布外，原文未做评测。不同语言、强噪声或复杂音乐下的稳定性同样未覆盖，实际部署仍需人工核验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频 24 fps，480p，时长 3–15 秒。音频经变分自编码器压缩，采样率、帧率、码率与前瞻延迟原文未披露，RTF 原文未披露。
- **训练与评测数据**：训练集约 800,000 条多镜头片段，每条 3–15 秒，含 1–6 个镜头，24 fps，480p，附全局、镜头与角色三层文本及分秒级对话边界。评测集为 1,000 条人工核验样本，按原始视频与训练集严格不重叠，双人标注一致性 Cohen κ 为 0.77。数据源包括 Condensed Movies、Short-Films-20K、MovieBench、VGGSound、OpenHumanVid 与公开在线视频，原文未披露具体时长占比与语种分布。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量、训练步数与耗时，仅说明以 OVI 为主干并采用三阶段渐进训练，无可用的算力复现依据。
- **核心超参数与配置**：原文未披露优化器、学习率、批量大小、层数、隐藏维度、码本与损失权重等关键超参数，仅说明流匹配目标同时回归视频与音频速度场，以及三阶段引入条件的顺序。
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存或参数量，推理描述为沿预测速度场求解概率流常微分方程以生成同步音画，未给采样步数与分块策略。
- **开源产物与协议状态**：按本次收到的来源核验，未发现可确认的作者代码、权重、数据或演示链接，相关资源应视为原文未披露，不可写为已公开或可直接运行。
- **附录与补充材料要点**：原文未披露附录，补充消融、证明、许可限制与失效案例等信息在正文中未提供，仅正文给出局限为至多 15 秒与至多 3 个定制角色，仍需反复改写提示与人工后处理。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.9/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 6.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 3.5/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6109`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6109) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf)
- Track：Spotlight

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在1K基准上FVD231.6、FAD6.8、WER0.048、Sync6.032、TAMS0.8104与STA0.9897均优于已保留强基线。

- 核心优势：提出分层字幕加路由矩阵M与身份感知掩码，将音视频元素严格限制在所属时间边界内渲染。

- 核心优势：四组直接消融均退化，去BTR后STA由0.9886降至0.5580，去MAP后降至0.6230，因果定位清晰。

- 主要短板：主观仅20样本25人偏好选择，未报告MOS/CMOS、置信区间与盲测协议，也未用神经代理指标。

- 主要短板：训练超参、硬件与质量阈值缺失且编码器冻结状态不明，导致复现困难。

- 主要短板：未提供参数量、显存、RTF或推理时延，离线整段生成仅口头声称制片价值而无实测。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
