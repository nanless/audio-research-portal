---
title: "Self-Supervised On-Policy Distillation for Omni-Modal Video Captioning"
date: 2026-11-30
draft: false
tags: [音视频理解, 音频字幕生成, 知识蒸馏, 自监督学习]
categories: [论文速递]
description: "针对视频大语言模型字幕遗漏多而标注与外部教师成本高的问题，SODA 让同一模型以高预算教师重写低预算学生的初稿并用逐词分布差距蒸馏回参数，在 2,000 个无标注视频上提升音频与细节保真度且推理开销不变，代价是视觉子分与不一致率等个别指标未同步改善且缺乏人工听测佐证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.36990"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "同一模型如何靠自问自答把字幕写得更忠实"
paper_digest_original_title: "Self-Supervised On-Policy Distillation for Omni-Modal Video Captioning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.36990v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.36990v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.36990v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视频大语言模型字幕遗漏多而标注与外部教师成本高的问题，SODA 让同一模型以高预算教师重写低预算学生的初稿并用逐词分布差距蒸馏回参数，在 2,000 个无标注视频上提升音频与细节保真度且推理开销不变，代价是视觉子分与不一致率等个别指标未同步改善且缺乏人工听测佐证。"
paper_digest_reader_sections: [{"heading":"自由字幕为何写不出模型已经知道的内容","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一权重分饰两角的双阶段训练总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从字幕出题查错与从视频出题补漏的审计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"逐词分布对齐如何把修订证据写入参数","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"字幕保真度提升与通用理解保持的证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"输入增益与双路结构各自贡献多少","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界复现核对与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Western Australia","Tencent Hunyuan"],"name":"Zinuo Li"},{"affiliations":["Chinese University of Hong Kong (SZ)"],"name":"Yongxin Guo"},{"affiliations":["Tencent Hunyuan"],"name":"Xin Li"},{"affiliations":["Tencent Hunyuan"],"name":"Hao Tan"},{"affiliations":["Tencent Hunyuan"],"name":"Zhao Zhong"},{"affiliations":["Tencent Hunyuan"],"name":"Liefeng Bo"},{"affiliations":["University of Western Australia"],"name":"Mohammed Bennamoun"},{"affiliations":["University of Western Australia"],"name":"Farid Boussaid"},{"affiliations":["Monash University"],"name":"Qiuhong Ke"}]
paper_digest_abstract_sha256: "36b534bba2f4bf25e583c636663de1d8836e7cd6749bf7aede5c2c00fc0a2ff4"
paper_digest_sidecars: {"citation.bib":{"sha256":"fef7568a30ad08488109f1d4a4f850c36a163839b15f84efb086be2dc84cb76d","url":"/audio-research-portal/client/papers/2026-11-30/2611-36990/citation.bib"},"citation.json":{"sha256":"b41e44ec8788a24e9b320bebf4328cc2061fa8b6160f7c14a09dbd6d6e47e4e5","url":"/audio-research-portal/client/papers/2026-11-30/2611-36990/citation.json"},"citation.ris":{"sha256":"ca6facda96ca3463bd7c6f22b98fef24478fb0500e3ea7da899f30233d51a70a","url":"/audio-research-portal/client/papers/2026-11-30/2611-36990/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d624867ca1dd29fbd4e447add77db2273f96e501622d74bbed188e6da05e6691","url":"/audio-research-portal/client/papers/2026-11-30/2611-36990/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5e957023152cce50a5757c2f2a1ce99b6f450cde48dfbf53c07fb7c8a39e57bc"
paper_digest_api_reader_plan_sha256: "1c6d2f2c09fea2ec5d80b5b96da2ee7f7e5159318f8e1719fa7796ea335e2b2f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d8dc43b4aace1db0eb5b085605400bc7f18d4251e620345bd804310db212aea7"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "bc1bb21fcd03b929dfaaa95dc01c451d87dadef1e72ed8b3a010e1cda764ab0e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "607e2f93a1684978916eb7bad2e47aba764de3ddc514f4c10d45889fde5f2ddb"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e28e2e9e0d154069d4345fcfb9a3438faa9c24f73f2b656adeb85957ae7757d6"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 同一模型如何靠自问自答把字幕写得更忠实

> 英文题目：*[Self-Supervised On-Policy Distillation for Omni-Modal Video Captioning](https://arxiv.org/abs/2611.36990v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.4/10 | 实验充分 6.0/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Zinuo Li：University of Western Australia；Tencent Hunyuan
- Yongxin Guo：Chinese University of Hong Kong (SZ)
- Xin Li：Tencent Hunyuan
- Hao Tan：Tencent Hunyuan
- Zhao Zhong：Tencent Hunyuan
- Liefeng Bo：Tencent Hunyuan
- Mohammed Bennamoun：University of Western Australia
- Farid Boussaid：University of Western Australia
- Qiuhong Ke：Monash University

## 📌 核心摘要

**问题与瓶颈：** 全景视频字幕需要把一段带声音的短视频压缩为 80 词至 200 词的英文段落，覆盖人物、动作、镜头、屏幕文字、语音、音效与音画对应等 29 个维度。现有路线依赖细粒度人工标注或更强的外部教师，前者昂贵且偏向显著事件而漏掉感知细节，后者只给最终回答而缺少逐词元监督。任务上存在不对称，开放式字幕要同时决定看哪里与写什么，而问答已把注意力锚定到具体维度，100 视频探针显示同一模型直接看视频答题的总体 AR 为 77.3，高于从自写字幕中判读的 43.5，差距为 +33.8，IR 从 26.3 变为 14.2，CR 从 59.1 变为 90.1，差距在音频与音画联合维度最大。信息上也存在不对称，同一参数下更密的帧、更高的空间分辨率与更长的音频窗会让推理更可靠。

**核心思路与方法架构：** 与依赖外部强教师的在位蒸馏相比，SODA（Self-Supervised On-Policy Distillation via Dual-Stream Auditing，面向双流审计的自监督在位蒸馏）保留稠密逐词元监督，但把教师换成同权重富输入的自身，监督来自信息差而非容量差。沿一条样本看，学生先从低预算视图生成初稿字幕，随后在高预算视图上展开两路审计，源自字幕的问答流核查已写断言，源自音视频的问答流追回遗漏维度，每题采样 5 个回答并经多数投票过滤为修订问答库，教师再以贪心解码改写为修订字幕。以采样率计，学生视图为至多 100 帧按 1 fps 采样、单帧像素预算 151200 与 120 s 的 16 kHz 单声道音频窗，教师视图为至多 100 帧按 2 fps 采样、单帧像素预算 453600 与 240 s 音频窗且单帧像素预算约为 3 倍。训练时学生与教师被强制到同一修订字幕并最小化逐词元 KL，视觉与音频编码器冻结而语言主干以 LoRA 更新，审计与高预算视图只用于训练，推理仍走低预算单遍字幕。

**关键实验与核心代价：** 在 Qwen2.5-Omni-7B 基座与 2000 个无标注 Panda-70M 短视频训练下，Omni-Cloze 总准确率从 16.6 变为 25.0 高于基座，VCapsBench-Omni 覆盖率 CR 从 60.7 变为 68.4 高于基座而准确率 AR 从 44.5 变为 47.7 高于基座，UGC-VideoCap 音频子分从 57.6 变为 73.1 高于基座且细节子分从 57.0 变为 73.3 高于基座，VideoHallucer 严格 Overall 准确率从 44.8% 变为 51.5% 高于基座。代价同样明确，UGC-VideoCap 视觉子分从 59.4 变为 44.2 低于基座，VCapsBench-Omni 不一致率 IR 从 29.7 变为 30.3 略高于基座，第三轮自演进在 Omni-Cloze 总分上从 25.0 回落至 23.0。评测侧 VCapsBench-Omni 由作者重跑并用 Gemini-2.5-Pro 作评判，Omni-Cloze 与 UGC 多数基线引自原文而非重跑，UGC 的 SODA 分数仅聚合 556 个有效 GPT-4o 判断，无人工主观评测。

**适用边界与深读导览：** 结论成立依赖同模型能服从指令并产出可投票的问答库，在指令跟随较弱的 MiniCPM-o-2.6 上增益变小，且审计饱和后多轮自演进趋于平稳。未覆盖强噪声、长视频记忆与实时部署的延迟吞吐实测，推理成本只以文本词元数 830 对 6936 近似刻画且不含视频帧与音频词元。欲深究逐词元 KL 目标、双流阈值与消融取舍，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

## 🔗 开源与复现资源

- 论文首页资源：<https://github.com/Tencent-Hunyuan/SODA> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 自由字幕为何写不出模型已经知道的内容

视频字幕直接反映视频大语言模型的感知质量，字幕保真度因此被视为音画理解是否可靠的代理指标。已有路线通常依赖更细粒度的人工标注或更强的外部教师，前者偏向显著事件而漏掉模型常错的感知细节，后者只给最终回答而缺少逐词监督。两种路线都成本高且难以扩展，促使本文追问同一模型能否利用自身已有的结构提供额外监督。

作者提出两类不对称。任务不对称指自由字幕需同时决定关注何处与描述何事，而问答已把注意力限定到具体维度，判断字幕是否忠实只需从字幕采样问题并用视频作答比对。信息不对称指参数固定时更丰富的文本与音画输入仍能提升推理可靠性，文本侧是初稿与修订问答库提供反馈，音画侧是更多帧数更高分辨率与更长音频窗口改善证据质量。

为验证任务不对称是否真实存在，作者在基座 Qwen2.5-Omni-7B 上固定模型与问题，对比同一问题的两种得分路径。散点图横轴为从自身字幕判读答案的 AR ，纵轴为直接看视频作答的 AR ，对角线为两者持平，颜色区分视觉音频与音画联合，圆点越大覆盖问题越多。下表汇总 100 个视频子集上的总体 AR IR CR 对照结果。

[![原论文 Figure 1：QA accuracy versus caption accuracy across the dimensions in our caption-vs-QA probe.](https://arxiv.org/html/2611.36990v1/qa_vs_caption.svg)](https://arxiv.org/html/2611.36990v1/qa_vs_caption.svg)

*论文图 1：直接看视频作答与从自身字幕判读的准确率散点对比，对角线上方表示前者更准（原论文 Figure 1）。*

像素显示除一个维度外所有圆点都位于对角线上方，说明直接问答几乎全面优于读字幕判读。蓝色视觉点靠近对角线，红色音频点与紫色音画联合点集中在左上区域，表明字幕在视觉上尚能枚举场景，在音频与跨模态绑定上经常保持沉默。下表给出总体数字，直接问答相对字幕判读的增益集中在覆盖率上，为双路审计同时查错与补漏提供动机。

|  | AR↑ | IR↓ | CR↑ |
| --- | --- | --- | --- |
| caption→judge | 43.5 | 26.3 | 59.1 |
| direct-QA | 77.3 | 14.2 | 90.1 |
| Δ | +33.8 | −12.1 | +31.0 |

总体上直接问答的 AR 为 77.3% 而字幕判读仅为 43.5% ，两者相差 33.8 个百分点，CR 从 59.1% 升至 90.1% ，IR 从 26.3% 降至 14.2% 。该对比固定模型与问题对，且字幕判读侧使用更强的 Gemini-2.5-Pro 做裁判仍大幅落后，说明模型确实知道多于写出的内容。这一差距把监督来源指向问答审计，而非继续加大标注或更换更大容量的教师。

### 同一权重分饰两角的双阶段训练总览

与经典蒸馏相比 SODA 的实质增量在于教师与学生共享同一套参数，教师的优势只来自信息预算而非更大容量。基座 Qwen2.5-Omni-7B 的视觉编码器与音频塔全程冻结，只在语言主干插入 LoRA 适配器。训练不引入人工标注与外部教师，2,000 个无标注视频的全部监督来自模型自身在高预算视图与修订问答库条件下重写的字幕分布。

以 1 秒样本贯穿流程更易看清预算差异。教学例子如下，假设一段 16 kHz 单声道音频取 1 秒即 16,000 个采样点，学生视图以 1 fps 采样并受 151,200 像素与 120 s 窗口约束，教师视图以 2 fps 采样并享有 453,600 像素与 240 s 窗口。两者都先编码为帧特征与音频特征再送入同一语言主干，只是教师侧还拼接初稿与问答库文本。

阶段 A 先用低预算视图写初稿，再用高预算视图做双路审计并投票得到修订问答库，最后由教师重写为修订字幕并缓存三元组。阶段 B 对同一修订字幕做两次前向并最小化逐词分布差距，审计与高预算视图只在训练出现。下图按箭头展示两阶段的数据走向与汇合点，阅读时先看上半部分修订流程再看下半部分蒸馏损失。

[![原论文 Figure 2：Overview of SODA. Phase A: the same model produces an initial caption c_s from the low-budget…](https://arxiv.org/html/2611.36990v1/opd_framework.png)](https://arxiv.org/html/2611.36990v1/opd_framework.png)

*论文图 2：两阶段自蒸馏总览，上半为双路审计修订，下半为逐词分布对齐（原论文 Figure 2）。*

像素显示上半绿框为自监督修订，下半蓝框为在位自蒸馏，橙色两路分别为从字幕出题查错与从视频出题补漏，中间紫色天平为字幕层分布损失。学生初稿的计算目标是给定低预算音画与字幕提示词时的自回归分布，其中 M 下标 θ 为模型参数，V 与 A 为视频与音频流，提示词下标 c 为固定字幕提示词。下式给出初稿采样形式。

\[c_{s}\sim M_{\theta}(\cdot\mid V,A,\mathrm{prompt}_{c}).\]

该式说明初稿是学生在受限输入下的标准推理输出，也是后续审计的靶子。极端情况下若低预算视图完全丢失音频，则初稿必然在音频维度沉默，而教师因享有高预算视图仍能恢复遗漏。推理部署时只运行学生分支与字幕提示词，不运行审计与高预算视图，因此推理开销与基座相同，平均文本输入为 830 个词元。

### 从字幕出题查错与从视频出题补漏的审计

审计围绕固定的 29 个音画维度组织，覆盖视觉内容与相机美学与屏幕文字与音频与跨模态核查五大类。视觉侧包含主体存在与动作交互与空间布局与细粒度纹理等，相机侧包含运镜与景别与景深，音频侧包含语音内容与音色属性与音频事件与声景与音画同步。每维附带一句出题说明，两路共用同一出题器，只是问题来源不同。

字幕问答流负责查证已写内容即精度。对每一维度模型或依据初稿生成核验问题，或返回跳过标记表示初稿未涉及该维度，跳过集合记为 Sskip ，其余问题进入候选池。该流无法追问字幕从未提及的内容，因此天然缺失召回，只能捕捉写错的委托错误。阈值 τ 与更宽松的触发阈值 τpiv 共同决定哪些维度需转交另一路重问。

两路共用自洽投票机制以过滤单次采样的不可靠回答。对每个问题教师在高预算视图下独立采样 K 为 5 个答案，采样温度 T 为 0.7 与核采样概率 p 为 0.9 。采样前统一归一化措辞并把不知与无法判断等含糊表达合并为不确定桶，只保留多数一致且一致率 ρ 不低于阈值且答案非不确定的条目。下式为单题多次采样形式。

\[a^{(k)}\sim M_{\theta}(\cdot\mid V_{\text{hi}},A_{\text{hi}},q),\quad k=1,\dots,K,\]

该机制的直觉是把一致率作为自校准的可靠性信号，一致率越高保留价值越大。若 5 次采样各不相同或多数为不确定，则该问题被丢弃不进入修订库，避免把犹豫误作证据。合并两路幸存者得到不交并的修订问答库，其中视频问答流专门处理跳过维度与弱支持维度并限定为每视频至多 Dmax 为 8 个转向维度。修订阶段把初稿与问答库装入固定模板并做一次贪心解码，下式为重写形式。

\[\displaystyle c_{r}=\arg\max\,M_{\theta}\!\left(\cdot\mid V_{\text{hi}},A_{\text{hi}},\mathrm{prompt}_{r}(c_{s},\mathcal{E}_{\text{rqb}})\right).\]

该式以高预算音画与修订提示词为条件取概率最大的字幕作为修订字幕，提示词规定核验答案优先于初稿且答案为无的音频断言必须删除。贪心解码使目标稳定可缓存，典型行为是小幅外科手术式修改而非重写。在 2,000 个视频上 61.0% 的视频触发改写但平均字符差异仅为 3.2% ，缺席率总体为 41.9% 而音频缺席达 58.6% ，证实遗漏而非写错是主要矛盾。

### 逐词分布对齐如何把修订证据写入参数

阶段 A 写出更好的修订字幕只是缓存文字，阶段 B 才把信息差距折回参数。对每个缓存三元组，两条路径都对同一修订字幕做强制前向，学生路径只见低预算视图与字幕提示词，教师路径可见高预算视图与初稿问答库。两路输出都是修订字幕每个位置上的词汇对数几率，长度记为修订字幕的词元数，差异同时携带文本侧与多模态侧增益。

学生对数几率记为 \(\ell_s\) ，教师对数几率记为 \(\ell_t\) ，两者维度均为词元数乘以词表大小。训练只更新学生侧，教师侧做停止梯度，可选把 KL 换成混合系数 β 为 0.7 的 Jensen-Shannon 以提升早期稳定性。优化使用 AdamW 并冻结视觉与音频编码器，每 R 步刷新一次阶段 A 缓存并以上一轮合并后的适配器热启动。下式为平均逐词差距目标。

\[\displaystyle\mathcal{L}_{\text{SODA}}(\theta)=\frac{1}{|c_{r}|}\sum_{j=1}^{|c_{r}|}\mathrm{KL}\!\left(\,\mathrm{softmax}(\boldsymbol{\ell}_{s}^{(j)})\,\Big\|\,\mathrm{sg}\!\left(\mathrm{softmax}(\boldsymbol{\ell}_{t}^{(j)})\right)\,\right),\]

该式的直觉是让学生在不见证据时复现见证据时的逐词分布，缺失信息只能被编码进参数而无法在推理时索取。若教师分布尖锐而学生分布平坦，则每词惩罚都大，梯度会把质量推向教师已见的细节粒度。极端情况下若修订字幕与初稿完全相同，则目标退化为自洽正则，增益主要来自高预算视图而非文本反馈。

训练默认做 2 个在位轮次，每轮再生缓存并训练一遍 2,000 个视频子集。附录例子显示多数问答只起静默核验作用，真正改动常是把纹理补为光滑纹理等局部 spans ，而 4 个音频否定问答被吸收为无音频的结尾句。推理时审计与高预算视图都不运行，学生保持 830 个词元的输入规模，这是压缩约 8 倍文本开销的关键。

### 字幕保真度提升与通用理解保持的证据

评测协议决定结论的适用范围。字幕保真度用 Omni-Cloze 与 UGC-VideoCap 与自建 VCapsBench-Omni 衡量，前两者数值除本方法外均引自官方论文，VCapsBench-Omni 由作者统一运行。通用理解用 VideoHallucer 与 Video-MME v2 衡量，训练损失从未触及选择题答案词元。所有字幕评测依赖大模型裁判而非人工听测，这是解释增益时必须保留的前提。

#### 主表定位与音频细节增益

下表为字幕保真度主结果，Omni-Cloze 报告视觉音频音画联合与总体准确率，VCapsBench-Omni 报告 AR IR CR ，UGC-VideoCap 报告音频视觉细节与平均分，方向均为 AR 越高越好而 IR 越低越好。本方法 UGC 得分只汇总 556 个有效 GPT-4o 判断而总量为 4,800 个问题，有效比例偏低需在复现时核对。

| Method | Omni-Cloze† Vis↑ | Omni-Cloze† Aud↑ | Omni-Cloze† AV↑ | Omni-Cloze† Tot↑ | VCapsBench-Omni AR↑ | VCapsBench-Omni IR↓ | VCapsBench-Omni CR↑ | UGC-VideoCap (Final Caption)† Aud↑ | UGC-VideoCap (Final Caption)† Vis↑ | UGC-VideoCap (Final Caption)† Det↑ | UGC-VideoCap (Final Caption)† Avg↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Proprietary Omni-Modal Models |  |  |  |  |  |  |  |  |  |  |  |
| Gemini 2.0 Flash (Google DeepMind, 2025a) | 32.3 | 31.7 | 40.1 | 33.2 | - | - | - | - | - | - | - |
| Gemini 2.5 Flash (Google DeepMind, 2025b) | 24.4 | 36.2 | 41.4 | 33.0 | - | - | - | 74.2 | 78.8 | 77.2 | 76.7 |
| Gemini 2.5 Pro (Google DeepMind, 2025c) | 40.8 | 44.1 | 52.8 | 43.6 | 62.1 | 15.4 | 73.5 | 70.8 | 75.8 | 74.8 | 73.8 |
| Open-Source Omni-Modal LLMs |  |  |  |  |  |  |  |  |  |  |  |
| video-SALMONN-13B (Sun et al., 2024) | 3.5 | 2.3 | 4.6 | 3.3 | - | - | - | - | - | - | - |
| VideoLLaMA2-7B (Cheng et al., 2024) | 7.6 | 4.3 | 8.7 | 6.6 | - | - | - | - | - | - | - |
| Gemma-3n-E2B-it (Google DeepMind, 2025d) | - | - | - | - | 46.0 | 29.3 | 67.4 | 52.0 | 52.4 | 49.6 | 51.3 |
| Gemma-3n-E4B-it (Google DeepMind, 2025d) | - | - | - | - | 47.8 | 29.7 | 69.4 | 54.2 | 54.6 | 51.2 | 53.3 |
| Qwen2.5-Omni-3B (Qwen Team, 2025) | - | - | - | - | 37.6 | 28.5 | 52.6 | 48.2 | 55.6 | 52.6 | 52.2 |
| MiniCPM-o-2.6-8B (OpenBMB, 2024) | - | - | - | - | 30.6 | 29.7 | 41.7 | 46.0 | 59.7 | 62.4 | 56.3 |
| video-SALMONN 2+ (Tang et al., 2025) | - | - | - | 28.3 | 37.0 | - | 47.2 | - | - | - | 68.1 |
| Qwen2.5-Omni-7B (base) (Qwen Team, 2025) | 18.3 | 14.1 | 21.9 | 16.6 | 44.5 | 29.7 | 60.7 | 57.6 | 59.4 | 57.0 | 58.0 |
| + SODA (ours) | 27.1 | 21.9 | 24.8 | 25.0 | 47.7 | 30.3 | 68.4 | 73.1 | 44.2 | 73.3 | 63.5 |

本方法相对基座 Qwen2.5-Omni-7B 的可见增益落在音频与细节轴，Omni-Cloze 总体从 16.6% 升至 25.0% ，VCapsBench-Omni 覆盖率从 60.7% 升至 68.4% 而准确率从 44.5% 升至 47.7% ，UGC 平均从 58.0% 升至 63.5% 。代价同样清晰，UGC 视觉子分从 59.4% 降至 44.2% ，VCapsBench-Omni 不一致率从 29.7% 微升至 30.3% 。作者解释为视频侧提问把沉默缺失变为可评分断言，召回大涨必然带出部分边界误判。下图按维度分解初稿正确写错与沉默的占比，可对照上述召回优先的形状。

[![原论文 Figure 5：Per-dimension caption-vs-audit decomposition from Table 7 (Gemini-2.5-Pro judge).](https://arxiv.org/html/2611.36990v1/audit_per_dim.svg)](https://arxiv.org/html/2611.36990v1/audit_per_dim.svg)

*论文图 5：按维度分解初稿与审计一致性，横轴为探针占比，音频组沉默段长于视觉组（原论文 Figure 5）。*

该图横轴为探针占比，纵轴按模态分组，绿色为与审计一致，橙色为写错，灰色为沉默。顶部音频组灰色沉默段明显长于视觉组，空间布局与光照颜色等绿色正确段较长，而状态变化与主体存在等橙色写错段相对突出，底部相机运动与景别等维度灰色沉默占比高。该形状与主表增益方向一致，审计最常推翻或补充的正是音频与细节维度。

#### 遗漏分布与通用理解转移

遗漏而非写错是自由字幕的主要失效形态，视频侧提问把原本沉默的维度变为可评分断言，这是覆盖率大涨而误判小幅上浮的直接原因。上述分解也说明双流分工的必要性，源自字幕的提问负责核对已写断言，源自视频的提问负责找回未写内容。下表为通用理解转移结果，VideoHallucer 要求同一视频的事实与反事实同时答对才算总体正确，Video-MME v2 按难度分级计分。

| Method | VideoHallucer† Basic↑ | VideoHallucer† Hallu.↑ | VideoHallucer† Overall↑ | Video-MME v2 (w/o subtitles)† Level 1 | Video-MME v2 (w/o subtitles)† Level 2 | Video-MME v2 (w/o subtitles)† Level 3 |
| --- | --- | --- | --- | --- | --- | --- |
| Proprietary Omni-Modal Models |  |  |  |  |  |  |
| GPT4-o OpenAI (2024) | 75.1 | 74.2 | 53.3 | - | - | - |
| Open-Source VideoLLMs |  |  |  |  |  |  |
| Video-LLaMA2-7B (Cheng et al., 2024) | 90.9 | 12.7 | 10.0 | - | - | - |
| Video-LLaVA-7B (Lin et al., 2024) | 95.1 | 20.3 | 17.8 | - | - | - |
| PLLaVA-7B (Xu et al., 2024) | 75.1 | 55.5 | 38.1 | - | - | - |
| LLaVA-NeXT-Video-DPO-7B (Zhang et al., 2024a) | 62.5 | 60.9 | 32.0 | - | - | - |
| LLaVA-Video-7B-Qwen2 (Zhang et al., 2024b) | - | - | - | 12.7 | 5.6 | 5.1 |
| VideoLLaMA3-7B (Zhang et al., 2025a) | - | - | - | 15.8 | 9.2 | 9.1 |
| Qwen2.5-VL-7B-Instruct (Bai et al., 2025) | - | - | - | 15.3 | 13.7 | 12.6 |
| InternVL3.5-8B-Instruct (Wang et al., 2025b) | - | - | - | 13.5 | 10.8 | 10.7 |
| Qwen2.5-Omni-7B (base) (Qwen Team, 2025) | 73.5 | 58.1 | 44.8 | 32.6 | 17.8 | 19.1 |
| + SODA (ours) | 75.9 | 62.4 | 51.5 | 32.1 | 18.7 | 19.8 |

仅做字幕蒸馏仍轻微改善通用能力，VideoHallucer 总体从 44.8% 升至 51.5% 且反事实增益大于事实增益，Video-MME v2 在第二级与第 3 级分别从 17.8% 与 19.1% 升至 18.7% 与 19.8% ，第一级从 32.6% 微降至 32.1% 。作者暂归因于在位目标位于模型自身支撑内而非外来分布，因此未出现窄目标锐化常伴的域外回退。结论成立的前提是探针有限且无方差与置信区间，不能据此断言因果机制。

#### 双流分工与训练代价控制

双流审计围绕 29 个音画维度展开，源自字幕的提问逐维核对初稿已覆盖的断言，未覆盖的维度记入遗漏集合并转交视频侧重问，源自视频的提问直接依据高预算音画视图生成，避免只在字幕文本内打转。每个问题采样 5 次独立回答并按多数一致保留，一致率低于阈值或模型明确表示无法判断的提问均被丢弃，剩余问答合并为修订问答库，作为改写初稿的证据。

改写阶段以高预算视图与修订问答库为条件单遍生成修订字幕，已证实片段予以保留，矛盾或欠具体片段按核实答案改写，音频答案为空的断言直接删除。蒸馏阶段师生两路对同一修订字幕做强制前向，学生仅见低预算视图与简短描述提示，教师则见高预算视图与初稿及问答库，两路逐词元分布差异构成训练信号，审计流程与高预算视图只在训练期出现。

训练在 Qwen2.5-Omni-7B 上进行，视觉编码器与音频塔保持冻结，语言主干接入低秩适配器，训练数据为来自 Panda-70M 的 2,000 个无标注短片段，与评测集无重叠。推理期仅运行学生单路描述提示，平均文本输入约为 830 词元，而直接复用完整审计流程约需 6,936 词元，蒸馏把一次性文本增益压缩为参数性质，因而在未见视频与受限输入下仍能保持字幕质量。

### 输入增益与双路结构各自贡献多少

消融固定训练两轮并以基座为第零轮参照，分别去掉一种输入优势或改变教师读取时机或收窄审计结构。教师与学生共享同一组参数，差别仅在于教师可见高预算视图与修订问答库，学生仅见低预算视图与描述提示。每轮先由前一阶段重新生成初稿字幕与问答证据并改写为修订字幕，再由后一阶段对同一修订字幕做两次前向并最小化逐词元分布差距，审计流程与高预算视图只在训练时使用。仅做修订不训练对照显示审计本身已能改善视觉与总体，完整蒸馏在此基础上进一步提升音频与覆盖率。输入词元列显示所有训练后变体均为 830 个词元，只有纯修订对照需约 6,936 个词元。下表为全部变体的对照结果。

#### 输入增益与审计结构的分离

下表列出 Omni-Cloze 四列与 VCapsBench-Omni 三列与 Video-MME v2 3 级以及推理文本词元，方向与主表一致。阅读时先看有无高预算视图与有无问答审计两行，再看指数滑动平均与联合更新两行，最后看单流与轮次三行，避免把不同维度的改动混为一谈。审计侧每问经多次采样投票后保留高一致且非弃答的问答，视频侧问题专门补足字幕未覆盖的维度，两侧证据合并后才用于改写。

|  | Omni-Cloze | Omni-Cloze | Omni-Cloze | Omni-Cloze | VCapsBench-Omni | VCapsBench-Omni | VCapsBench-Omni | Video-MME v2 (w/o sub) | Video-MME v2 (w/o sub) | Video-MME v2 (w/o sub) |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Setting | Vis↑ | Aud↑ | AV↑ | Tot↑ | AR↑ | IR↓ | CR↑ | L1 | L2 | L3 | #Input Tok.↓ |
| Qwen2.5-Omni-7B (Qwen Team, 2025) | 18.3 | 14.1 | 21.9 | 16.6 | 44.5 | 29.7 | 60.7 | 32.6 | 17.8 | 19.1 | 830 |
| Revised Caption Only (cr) | 27.3 | 13.0 | 22.3 | 21.8 | 45.8 | 26.6 | 62.4 | - | - | - | 6,936 |
| w/o Extra Vid/Aud Info | 26.5 | 20.0 | 24.4 | 23.9 | 46.8 | 29.1 | 67.8 | 31.3 | 17.2 | 19.1 | 830 |
| w/o Audit | 20.3 | 8.8 | 16.9 | 15.9 | 45.4 | 29.2 | 63.8 | 30.7 | 16.5 | 18.6 | 830 |
| EMA update | 26.7 | 22.2 | 25.0 | 24.9 | 47.6 | 30.1 | 68.2 | 31.3 | 18.6 | 19.0 | 830 |
| Joint update | 25.9 | 22.5 | 22.8 | 24.3 | 47.2 | 29.1 | 66.5 | 31.6 | 18.7 | 19.6 | 830 |
| Single-Stream | 25.0 | 23.5 | 24.4 | 24.6 | 46.2 | 28.1 | 65.6 | 30.2 | 17.8 | 18.5 | 830 |
| SODA Round 1 | 26.7 | 19.2 | 22.3 | 23.6 | 47.6 | 29.4 | 67.8 | 32.0 | 17.4 | 19.0 | 830 |
| SODA Round 3 | 22.4 | 24.9 | 20.9 | 23.0 | 45.8 | 29.9 | 65.3 | 30.5 | 18.7 | 19.8 | 830 |
| SODA (Frozen Teacher+Dual Stream+Round2) | 27.1 | 21.9 | 24.8 | 25.0 | 47.7 | 30.3 | 68.4 | 32.1 | 18.7 | 19.8 | 830 |

去掉高预算视图后总体从 25.0% 回落至 23.9%，去掉审计后总体跌至 15.9% 且音频从 21.9% 跌至 8.8%，说明信息差距是信号来源而审计决定信号能否落地。单流只保留字幕出题时不一致率改善至 28.1% 但覆盖率从 68.4% 跌至 65.6%，证实查错与补漏分工不可互相替代。冻结教师总体最稳，滑动平均与联合更新未带来一致好处，叠加权重差距只会引入优化噪声。下图展示推理代价与质量的权衡，阅读时注意横轴为对数刻度且不含视频帧与音频词元。

[![原论文 Figure 3：Inference cost vs. caption-fidelity quality across the ablation variants of Table 4.](https://arxiv.org/html/2611.36990v1/cost_vs_quality.svg)](https://arxiv.org/html/2611.36990v1/cost_vs_quality.svg)

*论文图 3：推理文本词元开销与 Omni-Cloze 总体准确率的代价质量散点，横轴为对数刻度（原论文 Figure 3）。*

像素显示完整方案绿色星形位于左上低开销高准确率处，纯修订红色菱形准确率接近但横轴开销大一个量级并连有约 8 倍词元减少的标注，其余消融为浅色圆点与灰色菱形。横轴为每段视频推理文本词元的对数刻度，纵轴为 Omni-Cloze 总体准确率，训练后变体均收敛至 830 个词元而纯修订需约 6,936 个词元，完整方案在两个维度同时占优。

#### 推理代价与跨基座泛化

自进化轨迹在第二轮达到默认工作点，第三轮在 Omni-Cloze 上轻微回退而通用探针基本持平，作者归因于可纠正维度逐渐耗尽。下表把同一流程搬到更小与异构基座，Video-MME v2 此处报告总体准确率而非分级分数。较小基座仍能复现覆盖率上升的形态，说明方法受基座指令跟随能力影响但不依赖某一个特定基座。

| Backbone | Benchmark | base | +SODA | Δ |
| --- | --- | --- | --- | --- |
| Qwen2.5-Omni-3B | Omni-Cloze (Tot↑) | 17.24 | 19.61 | +2.37 |
| Qwen2.5-Omni-3B | VCapsBench-Omni (AR↑) | 37.6 | 42.51 | +4.91 |
| Qwen2.5-Omni-3B | VCapsBench-Omni (CR↑) | 52.6 | 60.87 | +8.27 |
| Qwen2.5-Omni-3B | Video-MME v2 (Acc↑) | 25.56 | 25.83 | +0.27 |
| MiniCPM-o-2.6 | Omni-Cloze (Tot↑) | 22.79 | 23.58 | +0.79 |
| MiniCPM-o-2.6 | VCapsBench-Omni (AR↑) | 30.6 | 33.81 | +3.21 |
| MiniCPM-o-2.6 | VCapsBench-Omni (CR↑) | 41.7 | 45.64 | +3.94 |
| MiniCPM-o-2.6 | Video-MME v2 (Acc↑) | 23.09 | 23.75 | +0.66 |

较小基座 Qwen2.5-Omni-3B 总体从 17.24% 升至 19.61%，覆盖率从 52.6% 升至 60.87%， MiniCPM-o-2.6 总体从 22.79% 升至 23.58%，覆盖率从 41.7% 升至 45.64%。增益在 Qwen 家族更大而在异构模型更小，符合指令跟随较弱则修订问答库噪声更大的解释。通用理解在两基座上分别微升 0.27 与 0.66 个百分点，再次呈现无害副作用而非大幅提升。

### 适用边界复现核对与选型建议

结论成立依赖 4 个边界。第一，全部字幕分数来自大模型裁判且 UGC 有效判断偏少，缺少人工 MOS 与 ABX ，不能直接等同于人耳感知的忠实度。第二，主表多行引自官方论文而非统一复跑，基线解码与数据划分未必完全对齐。第三，训练仅用 2,000 个视频与 2 轮更新，第三轮已现回退，更大规模与更多轮次是否持续有效原文未验证。第四，视觉子分下降与不一致率微升表明召回优先策略存在精度代价。

复现需区分三件事。代码方面论文给出仓库地址但本次收到的资源状态显示该链接返回 404 当前不可用，不能视为已公开可运行。权重方面原文未说明是否提供下载，训练描述为冻结编码器加 LoRA 热启动，附录给出提示词全文与投票阈值。数据方面训练视频来自 Panda-70M 且与评测无重叠，VCapsBench-Omni 的构建流程与裁判模板在附录有完整说明，可按 1,000 个视频子集重建。

工程选型上若部署预算受限且音频遗漏是主要故障，该方法值得优先尝试，因为推理路径不变而文本开销压缩约 8 倍。若任务要求视觉精度极高或不容忍边界误判，则需权衡覆盖率换精度的取舍，单流变体精度更高但会损失召回。若基座指令跟随能力弱，应先小规模验证问答库质量，否则修订目标噪声会削弱增益。

未来工作指向半监督扩展与规模律研究。作者明确希望注入少量真值与音画之外的元信息，以缓解纯自监督随轮次饱和并自我强化残余偏置的问题。对刚入门的研究者，一次看清的顺序是先复现问答与字幕的差距探针，再跑通双路审计与投票过滤，最后才做逐词蒸馏与多轮自进化，每一步都保留基座对照与有效判断率核查。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：学生视图为每帧 151,200 像素预算并以 1 fps 至多采样 100 帧且音频截取 120 s 的 16 kHz 单声道，教师视图为每帧 453,600 像素预算并以 2 fps 至多采样 100 帧且音频窗口为 240 s，字幕长度约束为 80 至 200 词，推理平均文本输入为 830 个词元而纯修订对照约为 6,936 个词元。
- **训练与评测数据**：训练使用从 Panda-70M 采样的 2,000 个无标注短视频并逐视频缓存初稿问答库与修订字幕且与评测集无重叠，评测覆盖 Omni-Cloze 与 UGC-VideoCap 与自建 VCapsBench-Omni 以及 VideoHallucer 与 Video-MME v2 通用探针。
- **算力与训练耗时**：原文未披露加速器型号与数量，仅说明阶段 A 以推理模式做数据并行分片而阶段 B 使用分布式数据并行训练，视觉编码器与音频塔全程冻结且只更新语言主干适配器。
- **核心超参数与配置**：在语言主干投影矩阵插入秩为 64 缩放系数为 128 的 LoRA 适配器并使用 AdamW 优化器，学习率为 5×10−5 并含 5% 线性预热，单设备批大小为 2 且最大序列长度为 32,768 个词元，每轮包含一次阶段 A 缓存再生与一轮阶段 B 训练并默认做 2 个在位轮次。
- **推理速度与部署开销**：蒸馏后学生推理开销与基座相同且无需审计与高预算视图，平均文本输入为 830 个词元，附录指出阶段 B 把阶段 A 约 8 倍的文本开销压缩回学生标准提示词路径，原文未披露延迟与显存实测。
- **开源产物与协议状态**：论文标题页给出仓库链接但按本次收到的资源状态该链接返回 404 当前不可用，原文未确认代码权重数据与可直接运行状态，复现主要依赖附录中的提示词与超参描述。
- **附录与补充材料要点**：附录给出 29 维审计分类体系与字幕提示词修订提示词全文以及 2,000 个视频的改写率与缺席率统计，并报告第三轮轻微回退与代价质量曲线，局限明确为缺少模型与数据规模律研究并建议引入少量真值做半监督扩展。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.36990v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同权重富输入教师以信息差替代容量差，给出逐词元KL与双流审计完整形式化。

- 核心优势：2000无标注视频下UGC音频与细节大幅提升，且直接消融分离输入增益与审计贡献。

- 核心优势：在Qwen2.5-Omni-3B与MiniCPM-o-2.6上同向增益，不依赖单一基座检查点。

- 主要短板：Omni-Cloze与UGC多数基线引自原文非重跑，UGC仅556个有效GPT-4o判断且无置信区间。

- 主要短板：推理成本仅以文本词元830对6936刻画且不含视频帧与音频词元，无真实延迟吞吐实测。

- 主要短板：缓存刷新间隔R步数、硬件配置与时长及部分预处理未披露，存在明确复现缺口。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
