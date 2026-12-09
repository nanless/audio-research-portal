---
title: "MAVIN: Multi-Shot Audio-Visual Generation with Customized Narrative Control"
date: 2026-12-07
draft: false
description: "MAVIN 以边界感知注意力、身份感知传播与多智能体编剧流程解决多镜头声画时间错位与多主体定制难题，在 1,000 条基准上 STA 达 0.9897 且 TAMS 达 0.8104 ，代价是仅支持 15 秒内与最多 3 个定制角色且部署成本未验证。"
tags: ["数据集", "注意力机制", "扩散模型", "音视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "边界与身份约束下的多镜头声画联合生成"
paper_digest_original_title: "MAVIN: Multi-Shot Audio-Visual Generation with Customized Narrative Control"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3954"
paper_digest_workbench_source_sha256: "6eb411d3ddf3b4e5db438da47666d41f54b1ea38fe0bc34b8573b7b6ed6d1f1a"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3954"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "MAVIN 以边界感知注意力、身份感知传播与多智能体编剧流程解决多镜头声画时间错位与多主体定制难题，在 1,000 条基准上 STA 达 0.9897 且 TAMS 达 0.8104 ，代价是仅支持 15 秒内与最多 3 个定制角色且部署成本未验证。"
paper_digest_reader_sections: [{"heading":"多镜头有声视频为何难以兼顾转场、对话与身份","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MAVIN 三件套如何分工实现可控多镜头生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"边界感知注意力与身份感知传播如何锁定时间与角色","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"MAVINSet 数据筛选与三阶段渐进训练如何搭建","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主对比在 1,000 条基准上呈现何种优势与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉路由、遮罩与编剧流程后性能如何退化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"15 秒与 3 角色上限之外的部署边界与复现清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Peking University, Beijing, China","Kling Team, Kuaishou Technology, Beijing, China"],"name":"Kaiqi Liu"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Yunyao Mao"},{"affiliations":["Peking University, Beijing, China"],"name":"Ziqi Cai"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences, Beijing, China"],"name":"Zheng Geng"},{"affiliations":["Sun Yat-sen University, Shenzhen, China"],"name":"Jing Wang"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Qiulin Wang"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Xintao Wang"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Pengfei Wan"},{"affiliations":["Kling Team, Kuaishou Technology, Beijing, China"],"name":"Kun Gai"},{"affiliations":["Peking University, Beijing, China"],"name":"Shuchen Weng"},{"affiliations":["Peking University, Beijing, China"],"name":"Boxin Shi"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"864227a9c884ccf53e4504a1107039473c3f4eef0d1aa452079594bcf3242c50","url":"/audio-research-portal/client/papers/2026-12-07/conference-edf8319f65c9158c44f26fdc/citation.bib"},"citation.json":{"sha256":"4f0f1c7a7c6193bf18f322906ed1caea2b903c907927dc1dbb076dae998366c2","url":"/audio-research-portal/client/papers/2026-12-07/conference-edf8319f65c9158c44f26fdc/citation.json"},"citation.ris":{"sha256":"390a40af0ed25112caa173feff9f3f32a41810484b751195843c49f2f0ca70ac","url":"/audio-research-portal/client/papers/2026-12-07/conference-edf8319f65c9158c44f26fdc/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5e02b634102bc90524949094a1cead666812b5030dfdf3219b134780473587ea","url":"/audio-research-portal/client/papers/2026-12-07/conference-edf8319f65c9158c44f26fdc/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3954"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3954"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9c5cffba7f29506747f59bb31e786710b63852e77d06e15364e2dbaa0bfec422"
paper_digest_api_reader_plan_sha256: "3e3e164a723de987fa45634d1aed935aef6a39fee76ac8dc3848495c8d9f35a7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "53a712b70327ca0110c105d7a5731b8226a80b9f20497f89fd2bdd3303ef98a6"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a93cf6a932e9ebedfddf9cabafb927b24ee30cf7f03fd53d3665345677fab879"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"task","id":"task.av-generation","label":"音视频生成"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "2108b75921f0539a1f66d94dccf56710cbd4dcc61b489cbf38dde214dbb216d0"
paper_digest_publication_view_derivation_sha256: "a6443eeb4167c897b39ffcebbb8b98f480fcafec441229a9e0daa4023b1e9d5c"
paper_digest_publication_view_article_sha256: "39e93484ee254921edc2a8c97069cfab16b5bd7aaa216812ff58b88ba00f5028"
---

# 📄 边界与身份约束下的多镜头声画联合生成

> 英文题目：*MAVIN: Multi-Shot Audio-Visual Generation with Customized Narrative Control*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3954`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3954) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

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

**问题与瓶颈：** 多镜头影视创作要求在 3 秒至 15 秒、24 fps、480p 分辨率、1 个至 6 个镜头的时间轴上，同步控制场景切换、人物动作和对白区间。现有片段级音视频联合生成模型只用单条全局提示词驱动全部潜变量位置，导致镜头间语义泄漏、唇形与语音错位和转场处音频断裂。纯视频多镜头模型能保持画面一致，却缺乏对多人物声音音色的时间化约束，而已有故事规划智能体又常省略语音与音效的时间戳，无法指导联合生成。

**核心思路与方法架构：** 与最接近基线 OVI 相比，MAVIN 保留双塔扩散 Transformer 与流匹配联合预测，增量在于用边界感知注意力强制时间边界、用身份感知传播绑定外观与音色、并用多智能体脚本流水线把自由文本转为层次化描述。沿一条 5 镜头太空人示例看，自由提示与可选参考图像和参考音频先经结构解析、身份对齐和叙事细化，得到全局描述、带起止时间的分镜描述和分角色外观与声音描述。视频与音频经各自 VAE 压缩为潜变量，参考音频再经音色编码器提纯并广播，与可学习身份嵌入相加后拼接到目标潜变量，送入共享文本注意力、自注意力和跨模态交叉注意力的双塔网络，经路由矩阵与身份掩码约束后由 VAE 解码器输出同步的多镜头视频与音频。

**关键实验与核心代价：** 在 1K 个手动校验样本构成的 MAVINSet 评测集上，MAVIN 的弗雷歇视频距离 (FVD) 为 231.6，低于最强可比基线 CineTrans 的 254.2，弗雷歇音频距离 (FAD) 为 6.8，低于 OVI 的 8.3，文本视频相似度 (TVS) 为 0.2471，高于 IC-LoRA 的 0.2193，词错率 (WER) 为 0.048，低于 OVI 的 0.093，唇同步分数 (Sync) 为 6.032，高于 LTX-2 的 4.365，语音时间对齐指标 (TAMS) 为 0.8104，高于 LTX-2 的 0.5343，镜头切换准确率 (STA) 为 0.9897，高于 EchoShot 的 0.6002。主观偏好试验采用 20 个样本和 25 名志愿者的二选一投票而非平均意见分，未报告 UTMOS 或 DNSMOS 等神经代理指标，MAVIN 在音视频质量、身份一致和叙事遵循上分别获得 36.8%、42.2%、66.4% 和 64.6% 的偏好，均高于各基线不足 10% 的水平。关键消融显示去掉边界路由后 STA 回落至 0.5580，TAMS 回落至 0.582，代价是论文未披露训练算力、推理时延或实时因子，无法核算部署成本。

**适用边界与深读导览：** 结论成立依赖准确的分镜边界与对白区间输入，适用范围限于 15 秒以内和最多 3 个定制角色的电影化短片，长时叙事与密集群像未被验证。论文明确承认仍需迭代提示和人工后处理，未来需更强基座与更大参数。需深究路由可见性规则、身份掩码约束与消融量级，可查阅下文方法公式与主对比及消融表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多镜头有声视频为何难以兼顾转场、对话与身份

片段级联合生成模型通常只接受单条全局提示，难以支撑影视创作中的分镜头调度。创作者依赖场记板与结构化剧本精确指定机位、动作与对白出现时刻，而现有高保真视频模型在多镜头时间线上容易出现语义泄漏。MAVIN 针对这一断层提出首个面向多镜头声画联合生成的可控框架，以显式时间边界约束镜头切换、对话区间与叙事事件，并沿用联合声画表示与特征对齐先验搭建双塔扩散结构。

输入为自由文本提示与可选的参考图像、参考音频，输出为 3 秒至 15 秒、包含 1 个至 6 个镜头的同步视频与音频，渲染规格为 24 fps 与 480p 。中间表示为分层字幕，分为全局故事线、镜头级动作与对白区间、角色级外观与音色描述 3 个层级。对话边界精确到 0.1 秒，若对白跨镜头则以破折号标记延续，音乐与风格描述独立存放以避免与对白混淆。训练集包含 800,000 条样本，覆盖多种来源的真实拍摄素材，为联合建模提供规模支撑。

原文归纳 3 类瓶颈。时间错位指缺少显式边界时文本注意力对全部潜变量可见，导致某一镜头的描述污染另一镜头，声音与口型无法落在正确时间戳。多主体可控不足指既有方法只定制视觉外观，缺少对音色与说话人的绑定，多人同场时容易串音与混脸。剧本不完整指既有编剧智能体常省略语音与音效线索，缺少带时间戳的音频提示，联合生成缺少可执行的调度依据。为此框架分别以边界感知注意力、身份感知传播与多智能体编剧流程承担对齐、定制与剧本补全分工。

评测建立在 1,000 条人工核验样本构成的基准上，与训练集按原始视频严格划分，避免同一素材泄漏。2 名独立标注员对是否保留样本进行判断，一致性系数为 0.77 ，显示基准可靠性较高。度量覆盖感知质量、语义一致性、声画对齐与多镜头一致性四大类共 13 项指标，方向以箭头标示，级联模型在语音相关指标上记为不适用，为公平对比提供了前提。所有对比均在不提供角色参考的条件下进行，以检验文本驱动的多镜头调度能力。

### MAVIN 三件套如何分工实现可控多镜头生成

理解三件套分工建议先看总体示意，该图自上而下分为三行，分别对应时间对齐、身份定制与剧本生成。第一行展示 3 段胶片与波形的时间轴，第二行展示参考图像与参考音频如何锚定人物，第三行展示用户输入如何变为分层字幕。沿箭头阅读可抓住从自由提示到同步声画的主路径，以及各分支在何处汇合。

[![原论文 Figure 1：Illustration of our MAVIN framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/129bbcc2bc2c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/129bbcc2bc2c/figure-1.png)

*论文图 1：三行示意分别呈现时间边界对齐、多主体身份定制与多智能体剧本生成的分工（原论文 Figure 1）。*

像素显示首行 3 个胶片条分别标注 Shot 1 、 Shot 2 与 Shot 3 ，下方时间轴标出 0.0 秒至 8.9 秒、 8.9 秒至 10.2 秒与 12.1 秒至 14.2 秒 3 段区间，蓝色与粉色波形与文字说明对齐。中行左侧并排 ID1 与 ID2 参考头像，右侧配以声纹图标与车内多人物镜头，下方长胶片展示多人围坐场景。末行左侧为用户输入框与可选参考，中间粉色竖条标注编剧动作，右侧 3 个蓝色卡片分别列出全局、镜头与角色字幕。

框架以 OVI 为联合声画表示与特征对齐的起点，采用双塔扩散 Transformer 结构。视频与音频分别经视频变分自编码器与音频变分自编码器压缩为潜变量，文本侧为分层字幕，角色侧为可选参考。堆叠模块包含提取声画特征的自注意力、解耦多层语义的分层文本注意力，以及细粒度同步的跨注意力，最终联合预测声画速度场并通过概率流常微分方程求解合成序列。

以 1 秒叙事片段为例，视频帧先经视频变分自编码器压缩为视频潜变量序列，音频波形经音频变分自编码器压缩为音频潜变量序列。参考图像同样压缩为视觉锚点，参考音频额外经预训练音色编码器提取纯净音色向量并广播至音频隐维度，再与可学习角色标识相加后拼接到目标潜变量之后。拼接序列进入双塔扩散模块完成注意力路由与速度场回归，最后由视频与音频解码器还原为同步画面与声音。原文未披露各阶段通道数与序列长度等具体维度。

### 边界感知注意力与身份感知传播如何锁定时间与角色

图 3 为 MAVIN 完整流程图，上部紫色用户输入、红色编剧、橙绿身份传播和青色去噪模块，下方重点展示蓝色分层字幕实例、黄色注意力连接和灰底可见性矩阵。阅读时先看左侧全局、镜头与角色三栏的时间标注，再看中间橙色与绿色符号的箭头走向，最后对照右侧粉蓝灰色块理解何时允许交互，可避免将不同角色的约束混为一谈。

[![原论文 Figure 3：Given free-form user inputs (purple block), we first employ a multi-agent scripting pipeline (red…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5634da6f7fa2/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5634da6f7fa2/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 3（出版显示裁切）。

*论文图 3：MAVIN 完整流程图，下方读图区展示分层字幕实例、注意力交互与可见性矩阵约束（原论文 Figure 3）。*

图 3 下方重点展示蓝色分层字幕实例、黄色注意力连接和灰底可见性矩阵，左侧蓝色面板展示全局字幕中的背景、故事、音乐与风格，以及 Shot 1 在 0.0 秒至 2.5 秒、 Shot 2 在 2.5 秒至 5.0 秒的对白区间与 ID1 回复内容。中间黄色面板以橙色六边形表示视频变量、绿色六边形表示音频变量，粉蓝六边形表示参考图像与参考音频变量，实线与虚线分别表示自注意力与跨注意力。右侧灰底网格中粉色与蓝色色块呈块状分布，灰色块集中于左侧，白色斜线表示禁止交互区域。

边界感知注意力将字幕拆为全局、镜头与角色三层。全局描述覆盖整个 0 秒至 T 秒区间，镜头描述携带各自区间，角色描述区分视觉外观与音频说明。视频潜变量按镜头切换点切分，音频潜变量按对话区间切分，形成不对称分段。路由矩阵根据潜变量时刻与文本归属决定可见性，全局文本对所有时刻可见，镜头文本仅在对应区间可见，角色文本仅当角色出现在该镜头且时刻落在区间内才可见，音频侧角色语音说明仅在其对话区间内可见。

身份感知传播为每个定制角色引入可学习标识，视觉标识与听觉标识分别叠加到参考特征上，音色向量经映射后广播以匹配形状，防止相似角色坍缩为同一身份。可见性遮罩限定 4 类交互，视频自注意力仅允许同镜头变量与同场角色视觉锚点互见，音频自注意力仅允许同区间变量与对应发声者听觉锚点互见，角色文本仅能关注自身视听锚点，跨注意力仅允许同一角色的视听锚点互见，从而将外观与音色绑定到指定身份。

### MAVINSet 数据筛选与三阶段渐进训练如何搭建

数据流程图分为左右两大区域，左侧为镜头分组与过滤，右侧上下分别为字幕标注与参考标注。建议先沿左侧原始视频到场景 1 与场景 2 的虚线追踪切分与聚合，再看右侧中间时间轴上对白与镜头的对应关系，最后看底部身份锚点如何从真实片段合成为扰动参考，以理解身份与内容解耦的设计。

[![原论文 Figure 2：Overview of our automatic data curation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/129bbcc2bc2c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/129bbcc2bc2c/figure-2.png)

*论文图 2：自动数据流程涵盖镜头分组过滤、分层字幕标注与角色参考合成三个环节（原论文 Figure 2）。*

像素左侧纵向黑色胶片为原始视频，中部 4 个小胶片为切分后的 Shot 1 至 Shot 4 ，右侧纵向胶片聚合为场景 1 包含 4 个镜头与场景 2 包含两个镜头，底部标注切分与分组模块名称。右上白色面板展示全局字幕例句，中间蓝色面板以波形与 4.5 秒至 6.3 秒时间轴呈现两句对白，右侧 4 个蓝色卡片对应 Shot 1 至 Shot 4 与 0.0 秒至 15.2 秒边界。右下棕蓝人物立绘标注 ID1 与 ID2 ，箭头连接上游多模型名称与声纹图标。

MAVINSet 汇集 Condensed Movies 、 Short-Films-20K 、 MovieBench 、 VGGSound 、 OpenHumanVid 与在线视频，要求最低 480p 并去除黑边后统一为 24 fps 。采用 TransNet V2 检测镜头边界并以场景一致性表示学习聚合为 3 秒至 15 秒、含 1 个至 6 个镜头的片段。过滤结合光流剔除静态片段，以美学预测器与 Audiobox-Aesthetics 保证视听质量，以问答模型与分割模型剔除超过 3 人的片段并以说话人日志排除干扰。标注由 Gemini-2.5 生成分层字幕， Whisper 提取对白时间戳，参考图像与音频经扰动合成以解耦身份与原样复制。训练集共 800,000 个样本，评测集为 1,000 条人工核验样本。

基础模型采用 OVI 作为联合生成的起点，支持 3 秒至 15 秒可变长度，采用动态分辨率分桶裁剪与精确时间对齐策略处理变长序列。训练分为三阶段渐进对齐，先优化文本驱动生成，再引入单模态视觉与音频身份锚点，最后联合训练全部条件以缓解多条件优化冲突。视频与音频变分自编码器与预训练音色编码器提供潜变量与音色表示，扩散主干回归速度场。原文未披露优化器、学习率、批量大小与冻结边界等超参数细节。

### 主对比在 1,000 条基准上呈现何种优势与代价

主对比在 1,000 条高保真基准上进行，所有模型均不提供角色参考以保证公平。级联侧为多镜头文本到视频模型接 Hunyuan-Foley 生成音轨，包含 VideoGen-of-Thought 、 MovieAgent 、 EchoShot 等 6 种组合。联合侧为端到端文本到声画模型，包含 JavisDiT 、 UniVerse-1 、 OVI 与 LTX-2 。度量中 FVD （视频分布距离）与 FAD （音频分布距离）越低越好， TVS （文本视频相似度）等相似度与同步分数越高越好， WER （词错误率）越低越好，新增 TAMS （语音时间对齐度）与 STA （镜头切换准确率）考察时间执行精度。其余 TAS （文本音频相似度）、 Sync （唇同步分数）、 AV-IB （跨模态语义相似度）、 SC （主体一致性）、 BC （背景一致性）、 CISC （跨镜头角色一致性）与 BISC （跨镜头背景一致性）方向同样按箭头判断。

下表为原文完整 Table 1 的精简摘录，仅展示 4 种代表性方法与 6 项关键指标，列方向与原文一致。完整表格包含 11 种方法与 13 项指标，涵盖感知质量、语义、声画对齐与多镜头一致性四大类，其余行列见原文完整 Table 1 （本精简表未列出）。数值保留原文精度，横线表示该指标不适用，精简选择不改变原文数值与排序含义。

| 方法 | FVD ↓ | FAD ↓ | TVS ↑ | WER ↓ | TAMS ↑ | STA ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| EchoShot | 276.3 | 12.3 | 0.2072 | - | - | 0.6002 |
| OVI | 318.4 | 8.3 | 0.1983 | 0.093 | 0.4432 | 0.4992 |
| LTX-2 | 289.7 | 8.6 | 0.2001 | 0.097 | 0.5343 | 0.5733 |
| Ours (MAVIN) | 231.6 | 6.8 | 0.2471 | 0.048 | 0.8104 | 0.9897 |

在所展示的 6 列中， Ours 行在可比数值上均处于最优方向， FVD 为 231.6 ， FAD 为 6.8 ， TVS 为 0.2471 ， WER 为 0.048 ， TAMS 为 0.8104 ， STA 为 0.9897 。级联模型虽在 SC 与 BC 等画面稳定性上接近 0.95 以上，但下游音频模型因缺少精细唇动而无法生成可懂语音，故 WER 与 TAMS 记为不适用。联合模型中 OVI 与 LTX-2 的 STA 仅为 0.4992 与 0.5733 ，存在角色漂移与转场执行松散问题。主表均为客观指标与神经代理分数，未包含人工听测，结论依赖代理与基准分布。

定性对比图上下分为两大区域，上半为多镜头视频模型接音频的结果，下半为联合模型与本方法的结果。每行左侧标注模型名称，右侧为 3 组镜头画面与其下方粉色波形。建议先对比同一提示下雪夜森林中红发女性与胡须男性的身份保持，再观察波形在转场处的连续性与对白段的能量集中，可直观感受时间错位与音画断裂的差异。

[![原论文 Figure 4：Qualitative comparison with state-of-the-art relevant generation models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/129bbcc2bc2c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/129bbcc2bc2c/figure-4.png)

*论文图 4：同提示下多镜头视频模型、联合模型与本方法在画面一致与波形连续上的差异（原论文 Figure 4）。*

像素上半 6 行分别对应 VideoGen-of-Thought 等方法，每行 3 组画面下均附粉色波形，部分波形稀疏或与人物口型无关。下半左侧 JavisDiT 与 OVI 等行出现黑场或背景突变，人物面部在切换后发生变化。底部 Ours 行 3 组雪景画面保持红发辫子与深色皮衣的一致性，波形在对话段起伏集中、空镜段平缓，与转场位置基本对应。图中未标注量化数值，需结合主表指标理解，个别对照画面虽清晰但声画不同步。

### 去掉路由、遮罩与编剧流程后性能如何退化

消融在提供视频与音频参考的定制条件下进行，考察边界路由、身份遮罩、音色编码器与编剧流程 4 个部件。变体包括去掉边界感知路由、去掉身份感知遮罩、去掉预训练音色编码器，以及直接喂入自由提示而不经过多智能体编剧流程。评测沿用感知质量、语义、声画对齐与多镜头一致性指标，重点观察跨镜头一致性与时间执行精度的退化幅度。

下表为原文完整 Table 2 的精简摘录，仅展示 5 种配置与 4 项代表性指标，方向与原文一致。完整表格包含更多语义与对齐列，其余列见原文完整 Table 2 （本精简表未列出）。数值保留原文 3 至 4 位小数， FVD 越低越好，其余越高或越低按箭头判断，可直接比较去掉各部件后的损失。

| 变体 | FVD ↓ | TAMS ↑ | CISC ↑ | STA ↑ |
| --- | --- | --- | --- | --- |
| w/o BTR | 268.4 | 0.582 | 0.5520 | 0.5580 |
| w/o IM | 256.9 | 0.787 | 0.5710 | 0.8010 |
| w/o PTE | 242.5 | 0.792 | 0.6240 | 0.9460 |
| w/o MAP | 261.1 | 0.569 | 0.5900 | 0.6230 |
| MAVIN | 241.9 | 0.793 | 0.6397 | 0.9886 |

在所展示的 4 列中，完整 MAVIN 行均为最优方向。去掉边界路由后 STA 跌至 0.5580 ， CISC 跌至 0.5520 ，说明跨镜头语义泄漏最伤转场精度。去掉编剧流程后 TAMS 为 0.569 ， STA 为 0.6230 ，表明缺少解耦语义难以执行精确切换。去掉身份遮罩后 CISC 为 0.5710 ，出现主体间串扰。去掉音色编码器后同步与相似度略降，但跨镜头指标仍接近完整模型，说明其主要影响声画同步而非转场。原文未报告方差与置信区间，差异显著性无法判断。

主观偏好在众包平台上收集，使用 20 个随机样本与 25 名志愿者，从声画质量、多镜头身份一致性、音频与视频叙事依从 4 个维度进行选择。MAVIN 在 4 个维度上的首选比例分别为 36.8% 、 42.2% 、 66.4% 与 64.6% ，高于所列 10 种对照。编剧流程的字幕质量分布为失败 1.2% 、临界 4.2% 、可接受 10.4% 、完美 84.2% ，可接受以上合计 94.6% 。样本量较小且未报告置信区间，结论仅适用于该抽样与提问方式。

### 15 秒与 3 角色上限之外的部署边界与复现清单

#### 适用边界与人工衔接

模型当前支持最长 15 秒视频与最多 3 个定制角色，超出该范围的长片或群像表现未经验证。作者在结尾明确指出，实际影视流程仍需迭代提示与人工后期处理，单次生成难以直接交付成片。未来设想通过接入更强基础模型与扩大参数规模提升实用性，但原文未给出扩展后的时间上限或身份数量变化，现有结论不应外推至更长或更复杂叙事。分层字幕直接决定最终质量，自由输入缺失的场景细节与角色特征需经由编剧流程补足，否则时间执行与身份稳定都会受损。

#### 时间控制与身份控制的分工

边界感知注意力负责把时间执行落到分层字幕上。全局字幕描述整体故事与情节推进，在整个 0 秒至总时长区间可见。镜头字幕描述动作事件与对白区间，只在对应镜头时间区间内对潜码可见。角色字幕区分外观描述与声音描述，外观描述在角色出现的镜头内起作用，声音描述只在该角色的对白区间内起作用。视频潜码按镜头转场切分，音频潜码按对白区间切分，路由矩阵据此决定每一帧潜码能看到哪些文字记号，从而把跨镜头的语义泄露挡在边界之外。

身份感知传播负责把特定人物与特定外观和音色绑定。参考图像与参考音频先经各自变分自编码器压缩成记号，参考音频再经预训练音色编码器提取干净音色嵌入，以分离音色与语义、情感和韵律。上述特征与可学习身份嵌入相加后，与目标音视频潜码拼接，作为定制记号送入双塔扩散变换器。注意力另加可见性遮罩，视频记号只接触同镜头的视觉锚点，音频记号只接触同时间区间的声音锚点，角色文字只接触本角色的视觉与声音锚点，同角色的视觉与声音锚点之间才允许跨模态交互，以此减少不同人物之间的外观与音色混淆。

#### 成本、评测与获取状态

延迟、吞吐与显存等部署成本原文未披露，无首帧时延或峰值显存数据，流式与分块推理方式亦未说明。训练硬件型号、数量、步数与耗时均未给出，优化器与学习率等超参数缺失。客观评测依赖视频距离、音频距离与图文音文相似度等神经代理分数，主表未含人工听测的平均意见分，代理分数与人耳感知的背离风险未被量化。训练采用三阶段递进，先做文字驱动生成，再引入单模态身份锚点，最后联合训练全部条件，以缓解多层语义与外观音色条件之间的优化冲突。

本次未发现来源绑定且完成验证的作者资源，代码、权重与 MAVINSet 数据均不可视为已公开，系统不可直接运行。论文列出的构建素材包括多套影视与音频集合与网络视频，仅为素材来源说明，不等同于作者已发布可用资源。复现需自行实现双塔扩散主干、三阶段训练与多智能体编剧流程，并以外部模型补齐标注环节，工作量较大。分镜编剧依次由结构解析、身份对齐与叙事细化分担，前者切分镜头边界并抽取人物与对白区间，中者关联用户给定的图像与音频参照，后者补充动作、镜头语言与对白。

#### 选型对照

若任务为短时长多镜头有声短片且需绑定特定人物外观与音色，边界路由与身份遮罩提供了可执行的时间与角色控制，适合剧本先行的创作。若仅需无对白的画面连贯，可考虑级联的多镜头视频模型，但需接受配音不同步与转场音频断裂。若追求单镜头音画同步而无硬切需求，联合单片段模型可能更轻量。原文未提供试听页，选型前应以自有剧本小规模试生成并对照分层字幕检查时间执行。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：渲染规格为 24 fps 与 480p ，单样本时长 3 秒至 15 秒并含 1 个至 6 个镜头，对白边界精确到 0.1 秒，采样率、码率与步长等原文未披露
- **训练与评测数据**：训练集为 MAVINSet 共 800,000 个样本，每条 3 秒至 15 秒并含 1 个至 6 个镜头，评测集为 1,000 条人工核验样本并与训练集按原始视频严格划分，来源包括 Condensed Movies 、 Short-Films-20K 、 MovieBench 、 VGGSound 、 OpenHumanVid 与在线视频
- **算力与训练耗时**：原文未披露训练所用加速器型号与数量、训练步数与耗时，推理所用硬件亦未说明
- **核心超参数与配置**：以 OVI 为起点分三阶段渐进训练，先文本驱动再引入单模态身份锚点最后联合训练，优化器、学习率、批量大小、层数维度与损失权重等原文未披露
- **推理速度与部署开销**：原文未披露参数量、延迟、吞吐、显存与 RTF ，推理通过概率流常微分方程求解合成同步序列
- **开源产物与协议状态**：本次未发现来源绑定且完成验证的作者资源，代码、权重、数据与演示均不可视为已公开，原文未给出可直接运行的获取方式
- **附录与补充材料要点**：原文未披露附录证明、补充消融或许可限制，失效讨论仅见正文对转场与同步的分析

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3954`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3954) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：边界感知路由与身份掩码给出显式公式与可见性约束，机制设计完整可验证。

- 核心优势：在1K校验集上FVD231.6与STA0.9897等多项指标优于OVI与LTX-2等强基线。

- 核心优势：训练与评测按原始视频严格不相交且双标注者一致性κ达0.77，基准可靠。

- 主要短板：主观偏好仅20样本25志愿者二选一投票，未报告置信区间与显著性检验。

- 主要短板：VAE与音色编码器冻结状态及损失权重未说明，训练超参与硬件时长缺失较多。

- 主要短板：未提及代码权重数据集与演示链接，亦未发现可验证官方HTTPS资源URL。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
