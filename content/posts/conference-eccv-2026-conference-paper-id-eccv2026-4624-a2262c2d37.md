---
title: "MG-RWKV: Multi-Grained Context-Aware RWKV for Temporal Forgery Localization"
date: 2026-11-29
draft: false
description: "论文把时间伪造定位定义为未剪辑序列的逐时刻分类与边界回归，用双向 RWKV、多粒度可解释路由与仅训练期跨粒度一致性实现线性复杂度建模，在三个数据集的严格阈值上取得增益，代价是分支参数与耗时上升且部分宽松阈值并未胜出。"
tags: ["混合专家模型", "RNN", "音视频", "伪造片段定位"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多粒度 RWKV 如何在长序列中同时看清全局真值与局部伪造边界"
paper_digest_original_title: "MG-RWKV: Multi-Grained Context-Aware RWKV for Temporal Forgery Localization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4624"
paper_digest_workbench_source_sha256: "2cc338e604db87ce2276b2683cf9f9b610df88d2aa8f8c396253edeb77567963"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4624"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6740.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "伪造片段定位"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文把时间伪造定位定义为未剪辑序列的逐时刻分类与边界回归，用双向 RWKV、多粒度可解释路由与仅训练期跨粒度一致性实现线性复杂度建模，在三个数据集的严格阈值上取得增益，代价是分支参数与耗时上升且部分宽松阈值并未胜出。"
paper_digest_reader_sections: [{"heading":"未剪辑长序列中伪造片段定位为何需要双向全局上下文","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双向循环与特征金字塔如何组成线性复杂度主干","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"膨胀分支与动态路由如何实现按伪造时长选粒度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨粒度一致性与总损失如何只在训练期约束真值区","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三数据集精度与线性开销的同时成立需要哪些公平前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"双向、多粒度与一致性各自带来多少增益与代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jingchen Ni"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Cangjin Yu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zytang Jiang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Quan Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Keyu Lv"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shannan Yan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Linyue Pan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ke Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chun Yuan"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"a4a65ebb83b39b19119c1df10d0d935f4c32e522dfc46a7a5689d5c28ee6977d","url":"/audio-research-portal/client/papers/2026-11-29/conference-a2262c2d376d044ca5975d56/citation.bib"},"citation.json":{"sha256":"f7a5bb948728b115e97ca84113946c8f9b317b5a5786159a63da1f5e9658dd99","url":"/audio-research-portal/client/papers/2026-11-29/conference-a2262c2d376d044ca5975d56/citation.json"},"citation.ris":{"sha256":"f4db320df0107bf58270e33907c551f40a605a2841bd5a7e95a5e1826af2e2a0","url":"/audio-research-portal/client/papers/2026-11-29/conference-a2262c2d376d044ca5975d56/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"27150f4c54326500b842b6fc95191145eba017def6ed5a720e2c0b27aae0ed65","url":"/audio-research-portal/client/papers/2026-11-29/conference-a2262c2d376d044ca5975d56/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4624"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4624"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6740.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a0ebb0d0e0040023e283da09264efca00051db84a0e7a2b915d3ceb503a7ccac"
paper_digest_api_reader_plan_sha256: "844367db495595cb6ac189a65095427dc0c6826317a8ad654338bd85367aea3f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cbf4cf3cee7c13b977c328af59e5cdaf96d7cb2f284016b4c13653927c1574f4"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d3e44c024419413c966ad4d9e5daf9b1a9b6f624871a6547513f5f243456fd02"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5c38f029a794eda6d88a42daf8a23f5c313ffc384cb7ce154b90f194fa680992"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c4d3575e7f6214b00e19db4a05a4b1ecc2e532a07872454e483cc3e23de86784"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多粒度 RWKV 如何在长序列中同时看清全局真值与局部伪造边界

> 英文题目：*MG-RWKV: Multi-Grained Context-Aware RWKV for Temporal Forgery Localization*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4624`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4624) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6740.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.5/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jingchen Ni：机构信息未能从会议 PDF 纯文本可靠映射
- Cangjin Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Zytang Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Quan Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Keyu Lv：机构信息未能从会议 PDF 纯文本可靠映射
- Shannan Yan：机构信息未能从会议 PDF 纯文本可靠映射
- Linyue Pan：机构信息未能从会议 PDF 纯文本可靠映射
- Ke Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chun Yuan：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 时间伪造定位（Temporal Forgery Localization，TFL）以未剪辑序列特征为输入，对每时刻输出类别分与边界偏移并经后处理得到伪造片段起止与分数，需在数百至上千帧内捕捉语义替换与情感不一致等细微痕迹。卷积路线受限于局部感受野，难以跨越长时距建立真实上下文不一致性。Transformer 自注意力以二次复杂度建模全局，对 Lav-DF 约 1500 步序列单层即产生约 2.25 乘 10 的 6 次方量级两两计算，显存与算力瓶颈突出，局部窗口注意力又损失全局能力。线性模型需同时完成全局真实上下文平滑压缩与局部突变边界敏锐感知，常规固定或数据非依赖状态转移难以兼顾两者平衡。

**核心思路与方法架构：** MG-RWKV 保留 RWKV-7 数据依赖衰减与状态演化做线性递推，将二次自注意力替换为双向扫描加多粒度路由与跨粒度一致约束。输入先经预训练 TSN 视觉特征与 BYOL-A 音频特征融合投影为 T 乘 D 序列，经多层 MG-RWKV 块得到多尺度特征，再经自顶向下特征金字塔网络（Feature Pyramid Network，FPN）融合后由分类与回归头输出稠密分数与偏移，最后经柔性非极大值抑制（Soft Non-Maximum Suppression，Soft-NMS）保留前 100 个提议。双向 RWKV（Bidirectional RWKV，BiDir）以独立前向与后向参数分别扫描过去与未来上下文，保持 O（T）线性复杂度并获得类 Transformer 稠密长程有效感受野，为边界定位同时提供双侧证据。多粒度混合专家（Multi-Granularity Mixture of Experts，MG-MoE）把不同空洞率的双向 RWKV 分支定义为具明确感受野的专家，空洞率取 1、2、4 且核宽为 3，先经门控多尺度空洞卷积增强，再按通道均值与最大值经一维卷积加温度 Softmax 做逐时刻独立路由并取 Top-2 稀疏加权融合。跨粒度一致性（Cross-Granularity Consistency，CGC）仅在真实区域对相邻金字塔层级做余弦一致约束，并以扩张半径为 8 的真实掩膜与边界半径为 6 的 0.5 弱化权重及 5 轮预热调度避免早期坍缩，从而消除多尺度在真实区的矛盾预测而不损伤伪造区判别力。

**关键实验与核心代价：** 原表表头与单元格均未印百分号，以下平均精度（Average Precision，AP）、平均召回（Average Recall，AR）与平均 AP（mAP）均按 0 到 100 刻度逐字引用，不另加百分号。Lav-DF 视觉加音频条件下 MG-RWKV 的 AP@0.5 为 98.92 对 UMMAFormer 的 98.83，AP@0.95 为 38.47 对 37.61 高于对照，而 AP@0.75 为 94.81 对 95.54 低于对照，AR@100 为 93.41 对 92.48。TVIL 视觉条件下 MG-RWKV 的 AP@0.5 为 91.22 对 88.68，AP@0.75 为 87.44 对 84.70，AP@0.95 为 71.31 对 62.43，AR@100 为 92.24 对 91.16，全面高于同表可核对对照。Psynd 音频条件下 MG-RWKV 的 AP@0.5 为 100.00 与对照持平，AP@0.95 为 90.09 对 79.87，AR@100 为 98.61 对 97.60，显示跨视觉与音频伪造类型的泛化能力。消融全配置 mAP 在 Lav-DF 为 87.29，TVIL 为 85.91，Psynd 为 98.23，该组 mAP 属消融口径而非主表汇总。代价上全模型在 Lav-DF 为 73.4 ms 与 274 MB，同设置下 RWKV-7 以 82.43 对 Mamba 的 80.15 占优，CGC 仅作用于训练而推理零开销。

**适用边界与深读导览：** 结论成立依赖于 TSN 与 BYOL-A 预训练特征、锚框自由稠密预测与 Soft-NMS 后处理链路，未覆盖无预训练端到端原始波形或跨域压缩与强噪声下的失效评估，也未提供方差与显著性检验。深读可查下方方法概述对应公式与路由权重可视化，以及实验结果中主表与推理开销表的同条件对比与消融细节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 未剪辑长序列中伪造片段定位为何需要双向全局上下文

时间伪造定位的输入是未剪辑视频的特征序列 \(X\)，形状为时间步 \(T\) 乘特征维 \(D\)，输出是每一时刻的分类分数 \(P\) 与边界偏移 \(O\)，再经后处理转成多个伪造片段的起止与分数。攻击常只改动其中一小段，通过语音克隆或画面修复制造语义替换与情感不一致，痕迹分散在数百上千帧中，逐帧二分类无法给出准确边界，该定义与动作检测的无锚框范式一致。

卷积类方法的感受野受限，难以比较相隔很远的真值上下文与可疑段的整体不一致。变换器类方法具有全局视野，但自注意力复杂度为 \(O(T^{2})\)，在 Lav-DF 上 \(T\) 约 1500 时每层约 \(2.25 \times 10^{6}\) 次两两计算，长序列下计算量与显存迅速膨胀，局部窗口注意力又会丢掉全局信息，难以兼顾效率与精度。单向时序建模只能利用边界一侧历史，预测起点时看不到后向变化，系统性地拉低边界精度。

新出现的线性模型希望兼得两者，但任务要求很矛盾：既要把大段真值上下文平滑压缩，又要对伪造边界的突变保持高度敏感。固定或与数据无关的状态转移容易把局部集中异常抹平，难以同时做好平滑压缩与突变感知，这是通用线性注意力与状态空间模型在该任务上的短板，也是本文的出发点。全局平滑需要遗忘细节，突变感知需要放大细节，两者对同一组状态更新提出相反要求。

论文的判断是 RWKV-7 的数据依赖衰减与状态演化更贴合上述矛盾，衰减强度随输入变化，状态既能遗忘又能突变增强。MG-RWKV 由此组成闭环：双向扫描先建立全局上下文，多粒度混合专家再按伪造时长自适应选粒度，跨粒度一致性最后压住真值区的层间矛盾，全序列保持 \(O(T)\) 复杂度。双向结构同时保留过去与未来信息，多粒度分支用不同膨胀率对应不同时长，一致性约束只收紧真值区，三者分工互补。

实验覆盖 3 种伪造场景：Lav-DF 为基于人声与人脸的多模态深度伪造，TVIL 为基于视频修复的纯视觉伪造，Psynd 为基于语音克隆的纯音频伪造。视觉与音频特征分别来自预训练 TSN 与 BYOL-A，主干堆叠多个模块输出多尺度特征，再经自顶向下融合与分类回归头得到密集预测，最后经 Soft-NMS 取前 100 个提议。评测采用平均精度与平均召回，阈值覆盖宽松到严格，严格阈值更能反映边界定位质量。

### 双向循环与特征金字塔如何组成线性复杂度主干

与最近的 Transformer 基线相比，框架保留锚框自由密集预测与自顶向下特征金字塔范式，替换二次自注意力为双向 RWKV-7 循环，新增具有明确物理含义的膨胀分支与动态路由，新增仅在训练期生效的一致性约束。信号规格方面，嵌入维度为 256，金字塔块数为 2、2、5，膨胀率为 1、2、4，卷积核宽为 3，采样率、帧率与码率原文未披露。

要一次看清从波形与画面到片段的完整走向，先看总览图的箭头走向，左侧两路特征如何汇合，中间堆叠块内部如何分叉再融合，右侧金字塔如何同时送入预测与约束分支，注意堆叠次数与分支汇合位置，该导引覆盖 4 个子图的分工与主路径顺序。

[![原论文 Figure 2：Overview of the proposed MG-RWKV framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-2.png)

*论文图 2：框架总览：音频与视觉特征融合后经堆叠块、特征金字塔与预测头输出伪造片段（原论文 Figure 2）。*

总览图上部显示 BYOL-A 处理波形而 TSN 处理胶片帧，经加号汇合后送入多个堆叠块得到层次特征，再经自顶向下融合得到各尺度特征并输出橙色伪造段。下部显示多尺度卷积后分出前向与后向 RWKV 分支再经混合专家融合，路由子图显示全局平均池化与全局最大池化经卷积与归一化后取前 2 个，约束子图用红黄绿分别标伪造、扩张边界与负区并在相邻层间计算损失。

以 1 秒教学示意为例，设该秒对应 \(T1\) 帧特征，经投影得到 \(T1\) 乘 256 的序列，逐块保持时间长度而通道仍为 256，经金字塔得到不同下采样率的多尺度序列，分类与回归头逐时刻输出分数与偏移，经 Soft-NMS 保留前 100 个提议。推理为整序列一次前向加一次后向循环扫描，无自回归采样步数，分块流式、前瞻窗口与实时系数原文未披露。

### 膨胀分支与动态路由如何实现按伪造时长选粒度

伪造时长构成结构化谱系，瞬时闪烁需要细粒度局部分析，大段生成需要粗粒度全局视野。框架把谱系离散为代表性档位，每位专家对应一个固定膨胀率的双向分支，有效感受野为核宽减 1 乘膨胀率加 1 帧。核宽为 3 时对应 3、5、9 帧，含义明确而非黑盒涌现，分支前先经门控多尺度深度卷积注入局部上下文。

为理解路由为何能按位置切换粒度，先看动态选择可视化，上方为连续帧与真值条，下方 3 条色带为不同尺度权重随时间的变化，注意伪造段与真值段的颜色亮暗分工与边界过渡形态，并观察粗细粒度在不同区域的相对强弱。

[![原论文 Figure 6：MG-MoE dynamic granularity selection on TVIL.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-6.png)

*论文图 6：动态粒度选择可视化：伪造区偏好粗粒度，真值区偏好细粒度，边界处平滑过渡（原论文 Figure 6）。*

左样本鹿群遮挡段与右样本黑背景叶片段中，橙色预测段上方粗粒度条带呈亮绿高激活，真值区细粒度条带持续偏亮，边界处两条带渐变交接而非硬跳变。该现象说明路由器学到位置自适应的时间属性而非死记标签位置，与允许相邻粒度联合激活的设计一致，细尺度在真值区做精细局部建模，粗尺度在伪造区捕获更广模式。

路由先对每位专家的前向与后向激活分别取通道均值与通道最大值，前者概括平均能量，后者保留显著峰值，拼接后经一维卷积与温度 0.9 的归一化得到时变权重。每位置仅保留前 2 大权重并重归一化，以防稠密混合导致专家趋同，加权求和得到方向表示后再经线性投影融合双向，边界处可平滑过渡尺度。

### 跨粒度一致性与总损失如何只在训练期约束真值区

主干输出经自顶向下上采样相加与卷积得到各尺度特征，高层语义回补低层细节，嵌入维度为 256，堆叠块数为 2、2、5，卷积核宽为 3，膨胀率 1、2、4 决定各分支时间感受野。融合自最顶层向下逐层进行，上层特征上采样后与本层主干输出相加再经卷积，最顶层直接卷积得到起点，这种安排让粗粒度语义逐级滋养细粒度定位。有效感受野随膨胀率扩大，细粒度分支捕捉帧级闪烁，粗粒度分支覆盖长段合成，两者互补构成结构化尺度谱。视觉分支与音频分支分别由预训练 TSN 与 BYOL-A 提供输入，主干与特征金字塔与预测头分工完成时序建模与密集预测，分类与回归分支分别负责检出与定界，重建分支只在训练期提供辅助监督。

#### 负区掩码与边界加权的配合

真值掩码经一维最大池化按半径 8 扩张后取反得到负区掩码，有效位置中扣除扩张后的伪造核心与过渡带，只在可信真值区施加约束。边界前后 6 帧内约束权重降为 0.5，其余位置保持为 1.0，承认过渡帧存在真实尺度差异，不应对其强行拉齐。扩张半径隔离伪造核心与可疑过渡带，边界加权再对过渡带网开一面，前者划定何处可约束，后者决定约束用多大力度，两者配合降低真值区误报并为锐化边界留出空间。

相邻金字塔层级两两配对传递一致性，避免全部尺度同时向同一表示坍缩，保留伪造区各尺度的判别差异。一致性约束仅在负区对相邻层特征计算余弦距离，伪造区不约束以保留判别力，余弦距离只衡量方向一致而不强制幅度相等，更适合对齐不同感受野的语义指向。余弦距离为一减方向余弦，只看夹角不看长度，避免不同尺度幅度差异主导对齐，层次配对把约束限制在相邻尺度之间逐段传递，两者分工既保持多尺度多样性，又压制真值区的尺度矛盾。

#### 预热调度与损失推理的衔接

若从首轮即强约束，多尺度多样性会在特征成形前被压平，因此引入渐进预热，前 5 轮线性爬升至 0.01 后保持稳定。预热让各尺度先形成自身表示，再逐步收紧真值区的一致要求，预热结束后的稳定权重维持长期对齐。总损失为焦点分类损失加权重 2.0 的距离交并比回归损失加辅助重建损失加预热权重下的一致性损失，分类处理类别不平衡，回归优化边界定位，重建辅助保持输入细节，三者与一致性项各司其职又相互补充。

优化器为 AdamW，初始学习率为 0.0001 并采用余弦退火，在 Lav-DF 与 TVIL 训练 45 轮，在 Psynd 训练 30 轮，增强含随机裁剪、标签平滑与随机路径丢弃。混合专家以温度 0.9 控制路由锐度，每位置只取两个专家联合激活，允许边界处相邻粒度平滑过渡而不至于坍缩为单一尺度。推理仅用主干、特征金字塔与预测头，一致性分支不参与前向，因此不增加推理耗时与参数，全序列一次前向加一次后向扫描后输出密集分数与偏移，双向扫描在推理期完整保留，一次遍历即可得到全局上下文，不需要滑动窗口反复拼接，经 Soft-NMS 取前 100 个提议，长序列下线性复杂度的优势更为明显。

### 三数据集精度与线性开销的同时成立需要哪些公平前提

评测覆盖 Lav-DF、TVIL 与 Psynd 3 种伪造场景，分别对应多模态内容驱动伪造、视频修复伪造与语音克隆伪造。视觉与音频特征来自预训练 TSN 与 BYOL-A，嵌入维度 256 与膨胀组合在对比中保持一致。指标为交并比阈值 0.5、0.75、0.95 下的平均精度与前 10 个、前 20 个、前 50 个、前 100 个提议下的平均召回，密集预测经 Soft-NMS 保留前 100 个片段。数值按 100 分制刻度理解，下文引用原表逐字小数。

#### 效率与感受野对照

为同时看清精度收益与线性开销，先看 TVIL 上的五联图。左上与右上两组柱状图给出平均精度与平均召回，左下与右下两条曲线给出计算量与显存随序列长度变化，右侧六宫格给出有效感受野对比。阅读时逐格核对横纵轴、图例线型与柱体高度，避免倒置指标方向与最优归属。

[![原论文 Figure 1：Performance and computational efficiency comparison on TVIL dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-1.png)

*论文图 1：TVIL 精度召回与开销五联对比：新方法精度更高且计算量与显存呈线性增长（原论文 Figure 1）。*

像素显示左上精度 3 组柱体中本方法均高于对比方法，柱顶标注 91.22 对 88.68、87.44 对 84.70、71.31 对 62.43，严格阈值下差距最大。右上召回 4 组柱体中本方法同样占优，前 100 个提议下为 92.24 对 91.16，前 10 个提议下为 89.50 对 87.09，呈现随提议数增加而稳步提升的趋势。

中间两幅曲线中蓝色虚线随长度快速上扬，橙色点划线次之，本方法曲线接近直线增长且位置较低，紫色点线最低。右侧六宫格中卷积呈现窄带对角，循环模型呈现单侧扩散，注意力模型呈现全域杂散，状态空间模型呈现单侧三角，对比方法呈现较宽斜带，本方法红框呈现全域稠密分布，支持线性复杂度下全局连接的判断。

#### 主结果数值对照

下表用原文连续原句整理主结果关键数值，保留原文百分号与条件写法，覆盖数据集、模态与指标条件，支撑后文跨行对比。该表只呈现可运行策略的关键证据，不重复消融细节，正文分析按 100 分制刻度引用逐字小数，保持量纲统一。

| 数据集、模态与指标 | 原文数值 |
| --- | --- |
| Lav-DF 视觉 MG-RWKV AP@0.5 | 96.73% AP@0.5 |
| Lav-DF 视觉 MG-RWKV AP@0.95 | 26.60% AP@0.95 |
| Lav-DF 视觉加音频 MG-RWKV AP@0.5 | 98.92% AP@0.5 |
| Lav-DF 视觉加音频 MG-RWKV AP@0.95 | 38.47% AP@0.95 |
| Lav-DF 视觉加音频 MG-RWKV AR@100 | 93.41% AR@100 |
| TVIL 视觉 MG-RWKV AP@0.5 | 91.22% AP@0.5 |
| TVIL 视觉 MG-RWKV AP@0.75 | 87.44% AP@0.75 |
| TVIL 视觉 MG-RWKV AP@0.95 | 71.31% AP@0.95 |
| TVIL 视觉 MG-RWKV AR@100 | 92.24% AR@100 |
| Psynd 音频 MG-RWKV AP@0.95 | 90.09% AP@0.95 |
| Psynd 音频 MG-RWKV AR@100 | 98.61% AR@100 |

按 100 分制刻度复核，Lav-DF 视觉加音频 AP@0.5 为 98.92 对 98.83，AP@0.95 为 38.47 对 37.61，占优幅度集中在严格阈值。但 AP@0.75 为 94.81 对 95.54 并未胜出，这是必须指出的未胜出项，说明宽松阈值下对比方法仍有竞争力。视觉单模态下严格阈值同样占优，召回保持在高位。

TVIL 视觉三档为 91.22、87.44、71.31，对比为 88.68、84.70、62.43，严格阈值领先最多，表明多粒度路由与跨粒度一致性改善了边界精度。Psynd 音频 AP@0.95 为 90.09 对 79.87，AR@100 为 98.61，跨视觉与音频的增益说明方法不只适配单一伪造类型，而是在时序异常建模上具有通用性。

### 双向、多粒度与一致性各自带来多少增益与代价

渐进消融以单向 RWKV-7 加金字塔为基线，依次加入双向扫描、多粒度混合专家与跨粒度一致性，在三数据集上观察平均精度与严格阈值精度的变化。双向扫描同时利用过去与未来上下文，多粒度分支以不同膨胀率刻画显式感受野，一致性约束压制真实区域的跨尺度矛盾，三者形成全局建模、尺度选择与矛盾消除的闭环。

#### 条带演进与一致性消融

为直观定位增益来源，先看 TVIL 两样本的条带图。自上而下为真值、基线、加双向、加多粒度与全模型，橙色为预测伪造段，绿色为真值相关标注。重点看中段误检段的增减与边界对齐程度，并对比左右样本从分散到收缩的完整过程，阅读时对照上下行同一时间位置。

[![原论文 Figure 3：Progressive component ablation on TVIL dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/520c7b20aabe/figure-3.png)

*论文图 3：逐部件消融可视化：双向、多粒度与全模型依次减少误检并收紧边界（原论文 Figure 3）。*

像素显示左样本真值有两段绿色，基线行中段有多处橙色误检，加双向后误检减少但仍有偏移，加多粒度后左侧误检拉长而右侧收紧，全模型行仅保留与真值对齐的两段。右样本真值在中部仅有一小段绿色，基线行中后段有三处分散橙段，加双向与多粒度后逐步收缩，全模型行仅保留中间一小段，与真值位置基本对齐。

下表完整呈现一致性三要素在 TVIL 上的消融，含基础损失、边界加权与渐进预热三列开关，以及平均精度、严格阈值精度、前 100 召回与增量四列数值，可逐列核对极值方向。该表为原表逐字编译结果并保留全部行列，表后评述提炼增量规律与未胜出细节。

| LCGC | Wb | λ(e) | mAP | AP@0.95 | AR@100 | ∆mAP |
| --- | --- | --- | --- | --- | --- | --- |
| × | × | × | 84.35 | 65.87 | 91.57 | — |
| ✓ | × | × | 84.77 | 68.20 | 91.55 | +0.42 |
| ✓ | ✓ | × | 85.04 | 68.81 | 91.94 | +0.27 |
| ✓ | ✓ | ✓ | 85.91 | 71.31 | 92.24 | +0.87 |

表内四行显示基础损失带来 0.42 个百分点的平均精度增益，再加边界加权带来 0.27 个百分点，再加预热带来 0.87 个百分点，累计 1.56 个百分点。全模型行 85.91、71.31、92.24 在所展示表中均为最高，但第二行前 100 召回为 91.55 略低于首行 91.57，说明单加基础损失时召回并未同步提升。

#### 多粒度配置与开销权衡

多粒度中膨胀组合 1、2、4 取得 85.91 为最优，高于单尺度 1 的 83.65 与四尺度 1、2、4、8 的 85.10，表明适度多样性最优。取前 2 个专家取得 85.91，高于取 1 个的 84.43 与取 3 个的 85.66，均值加最大值路由高于任一单独池化。权重在 0.01 处见顶且在 0.01 至 0.03 稳定，忽略半径在 8 处见顶且在 6 至 10 稳定。主干对比中 RWKV-7 以 82.43 对 80.15 高于 Mamba，双向增加约 9.3 毫秒，多粒度增加约 29.9 毫秒，一致性不增加推理负担，全模型以 73.4 毫秒达到 87.29 平均精度。

### 假设边界、复现前提与工程选型建议

结论成立依赖若干未被强调的前提。特征依赖预训练 TSN 与 BYOL-A 的质量，融合投影后形成输入序列，若换特征或端到端训练，增益可能变化。评测为离线整序列前向加后向扫描，未验证分块流式、低延迟与长视频实时场景。指标为平均精度与平均召回，未报告方差、置信区间与人工听测，严格阈值对边界抖动敏感，单次运行的微小差异可能改变小数第二位。离线评测允许看到未来帧，流式部署只能看到历史，两种条件的边界误差分布并不相同，部署前需重新评估延迟与精度取舍。

未验证范围包括跨数据集泛化、未知伪造算法、强压缩与噪声条件，以及不同语言与场景下的音频伪造。Lav-DF 视觉加音频在宽松阈值上的表现并不全面占优，说明多粒度与一致性主要改善严格边界而非所有工作点，选型时若更看重宽松阈值召回，收益需要重新评估。严格阈值更考验边界定位，宽松阈值更看重检出，两者权衡需要结合任务目标理解。多粒度自适应在时长差异大的数据上价值更大，时长集中时优势会被稀释，误报来源不同也会影响一致性约束的实际收益。

复现需以论文给出的超参数组合为准，包括嵌入维度 256、膨胀率 1、2、4、路由温度 0.9、取前两个、扩张半径 8、边界半径 6、预热 5 轮、目标权重 0.01、回归权重 2.0、初始学习率 0.0001 与训练轮数，Soft-NMS 取前 100 个提议。上述分工中，双向循环负责全局上下文，多粒度分支负责时长自适应，一致性负责真值区对齐，三者缺一都会影响严格边界精度。温度控制路由尖锐程度，取前两个允许边界处相邻粒度平滑过渡，扩张与边界半径共同界定约束的空间范围，预热则保护早期多尺度多样性。

工程上若序列很长且算力受限，线性复杂度的双向循环值得优先考虑，但要接受分支增多带来的参数与耗时上升，堆叠块数与膨胀组合应先看伪造时长分布再定。若误报敏感且真值区占比大，可保留仅训练期的一致性约束，因其不增加推理开销，同时把边界加权与扩张半径调到与标注误差匹配。若伪造时长分布集中，可先试单尺度或更少档位，避免为追求档位数量引入不必要的调参与不稳定，主干深度、膨胀组合与一致性权重的选择都应先看误报来源再决定投入方向。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长、码率与通道数，特征来自预训练 TSN 与 BYOL-A，嵌入维度为 256，前瞻延迟与实时系数原文未披露。
- **训练与评测数据**：训练与评测覆盖 Lav-DF、TVIL 与 Psynd，分别对应多人音视频深度伪造、视频修复与语音克隆场景，特征为 TSN 视觉特征与 BYOL-A 音频特征，划分细节与总时长原文未披露。
- **算力与训练耗时**：全部实验在 NVIDIA RTX 3090 GPU 上完成，具体卡数与训练耗时原文未披露，在 Lav-DF 与 TVIL 训练 45 轮，在 Psynd 训练 30 轮。
- **核心超参数与配置**：嵌入维度 256，金字塔块数为 2、2、5，膨胀率 1、2、4，卷积核宽 3，路由温度 0.9，取前 2 个专家，扩张半径 8，边界半径 6，预热 5 轮，目标一致性权重 0.01，回归权重 2.0，优化器 AdamW 初学习率 0.0001 余弦退火，推理保留前 100 个提议。
- **推理速度与部署开销**：原文效率表报告基线耗时约 34.3 ms 与显存约 199 MB，双向扫描与多粒度分支增加耗时、显存与参数量，一致性约束仅作用于训练期，推理开销为零，完整模型耗时约 73.4 ms，参数量约 56.2 M。
- **开源产物与协议状态**：本次未收到可验证的作者代码、权重或数据下载资源，不得声称已公开或可用，复现需按原文特征与超参自行实现。
- **附录与补充材料要点**：原文未披露附录证明、补充消融细节或许可限制，失效案例仅通过可视化展示误检减少，未给出系统性错误分类统计。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.5/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4624`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4624) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6740.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MG-RWKV在TVIL视觉AP@0.95以71.31高于对照62.43及Psynd音频90.09高于79.87，严格边界提升显著且三组AR@100均保持不降。

- 核心优势：逐模块消融显示双向与多粒度专家提升mAP而CGC训练约束带来再增且推理时间显存几乎不变，代价收益可核对。

- 主要短板：Lav-DF视觉加音频AP@0.75为94.81低于对照95.54而正文仍作全面最优表述，存在表文口径自相矛盾。

- 主要短板：依赖TSN与BYOL-A冻结特征且未提供方差显著性检验、压缩噪声鲁棒性与跨数据集泛化验证，结论外推需谨慎。

- 主要短板：论文中未提及代码权重与数据集链接且无可验证官方资源URL，核心产物均未公开。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
