---
title: "OmniHallu: Unified Hallucination Detection for Cross-Modal Comprehension and Generation in Multimodal Large Language Models"
date: 2026-12-01
draft: false
description: "论文以 10,000 个样本的声明级基准对比六个跨模态任务，提出分解验证聚合的多专家框架与偏好优化的轻量验证器，实验证实图像易视频中音频难的梯度与分解的关键作用，但结论依赖强推理模型与专家生态并带来调用成本。"
tags: ["基准测试", "可验证奖励强化学习", "幻觉与忠实度", "音频字幕生成", "文本到音频生成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一检测跨模态理解与生成的声明级幻觉"
paper_digest_original_title: "OmniHallu: Unified Hallucination Detection for Cross-Modal Comprehension and Generation in Multimodal Large Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.644"
paper_digest_workbench_source_sha256: "81492c89ca8e4ee64b9eb3e78563ef7ad52ac082271db28e159daba2f2236376"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.644/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.644.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频字幕生成"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以 10,000 个样本的声明级基准对比六个跨模态任务，提出分解验证聚合的多专家框架与偏好优化的轻量验证器，实验证实图像易视频中音频难的梯度与分解的关键作用，但结论依赖强推理模型与专家生态并带来调用成本。"
paper_digest_reader_sections: [{"heading":"理解与生成双向幻觉为何难以用单一检测覆盖","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一判定口径与 10,000 样本基准的构成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分解验证聚合三段式与模态专家分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"面向共识与校准的轻量验证器训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"六任务主结果与推理模型差异","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示的分解增益与验证器成本谱","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界复现核对与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The University of Manchester"],"name":"Jianjiang Yang"},{"affiliations":["The University of Hong Kong"],"name":"LI Peihang"},{"affiliations":["Huazhong University of Science and Technology"],"name":"Shanqing Xu"},{"affiliations":["Huazhong University of Science and Technology"],"name":"Mengchen Qian"},{"affiliations":["Shanghai Academy of Educational Sciences"],"name":"Lu Zhang"},{"affiliations":["National University of Singapore"],"name":"Meng Luo"}]
paper_digest_abstract_sha256: "1e270be0eebb204ff05947619d81ea13ca5b004c5637bad98a34187d65f2f414"
paper_digest_sidecars: {"citation.bib":{"sha256":"423fbebf35734382949d48fcc026d9eb18da4aa3cc674e3983af7282a13270b7","url":"/audio-research-portal/client/papers/2026-12-01/conference-970615f5c9342880cf1b541c/citation.bib"},"citation.json":{"sha256":"aa868327f035e938ee1d3b58375f380bf53f84da5635d916ce0f4badaf95ea09","url":"/audio-research-portal/client/papers/2026-12-01/conference-970615f5c9342880cf1b541c/citation.json"},"citation.ris":{"sha256":"d4184f932075f245033ce55a9b1c780b3cf5fbc66b4d89a429cd87479b9cabb9","url":"/audio-research-portal/client/papers/2026-12-01/conference-970615f5c9342880cf1b541c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"57ea094dc71e9c06b4b2bc51c84fe31a7f9db9b27b81c1dc8236592fbf0208f3","url":"/audio-research-portal/client/papers/2026-12-01/conference-970615f5c9342880cf1b541c/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.644"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.644"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.644"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.644/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.644.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "718cc95593c5bc60b30813c72600829cb7c1a56317896e57ec3d4c7156e45462"
paper_digest_api_reader_plan_sha256: "60feb6f41a72adc6d29d1f7d8f95debc992bcf759d9c91cb7ec2379eb5497e4c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ef1f9adc825f4d23abd971815b82e655ec1ab556bf20240ad68d837b222acd82"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2b11cee7ea2aba1525827706d44bb4b4aca6320ef2652da3f4a895123aed8f0f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8f321e0fe492b512dc573c4dcc619399be48df9efc6c303dbc86d24f7e2c17d8"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "228f91dd3874266103beb1fe76c4e3e9c9184b255e34ff29d2c40ea344ba831b"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.text-to-audio","label":"文本到音频生成"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "2f99c21da040a0acb8f33f1a2ad5e012f675097f328933aa6bf10a6a5fa76e2a"
paper_digest_publication_view_derivation_sha256: "a54416fdfbbc4d9e14dc116c97e2e6a739e63606b32b78d2e3a939f9efda51a1"
paper_digest_publication_view_article_sha256: "cc66bd84322a8855f05578fcac65a7d2d7301c3d77b307ec31efd5c56bf80105"
---

# 📄 统一检测跨模态理解与生成的声明级幻觉

> 英文题目：*OmniHallu: Unified Hallucination Detection for Cross-Modal Comprehension and Generation in Multimodal Large Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.644`
> DOI：`10.18653/v1/2026.findings-emnlp.644`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.644/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.644.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jianjiang Yang：The University of Manchester
- LI Peihang：The University of Hong Kong
- Shanqing Xu：Huazhong University of Science and Technology
- Mengchen Qian：Huazhong University of Science and Technology
- Lu Zhang：Shanghai Academy of Educational Sciences
- Meng Luo：National University of Singapore

## 📌 核心摘要

**问题与瓶颈：** 论文处理跨模态理解与生成中的幻觉检测，输入为文本 T、图像 I、视频 V、音频 A 中的一端，输出为另一端，理解任务为 I2T、V2T、A2T 生成文本描述，生成任务为 T2I、T2V、T2A 生成媒体。现有检测多局限于单一模态或单一方向，如图像专用基准不覆盖视频与音频，多数工作只做理解而不检验生成，导致无法并排比较对象、属性、关系、事件四类幻觉的跨模态规律。

**核心思路与方法架构：** 与最接近的图像专用分解验证聚合管线 UNIHD 相比，增量在于将同一声明级协议扩展到 6 个双向任务并按模态定制验证专家，再以推理模型统一聚合，另训练轻量验证器近似多智能体决策边界以减少专家调用。具体样本流为待验文本先经 GPT-4.1 做原子声明分解得到语义离散且可验证的声明集合，理解侧待验文本为模型生成描述，生成侧为输入提示。图像声明对象类由 Grounding DINO 1.5 Pro 做开放集目标核验，属性、关系、事件由 Qwen2.5-VL-72B、InternVL2.5-78B、GPT-4.1 集成判断，视频声明经 GPT-4.1 改写为针对性问答后由 Qwen2.5-VL-72B、InternVL2.5-78B、VideoLLaMA3 做时序分段取证，音频声明由 Qwen2-Audio-7B-Instruct、GAMA、SALMONN 集成判断，各模态内等权多数投票汇总后连同证据迹交由 GPT-5.2 输出标签与解释理由。验证器以 Qwen2.5-VL-7B 初始化并经群组相对策略优化更新，全流程为离线批量推理，完整管线约 15 s 每样本，过滤模式约 6 s 每样本。

**关键实验与核心代价：** 在 OmniHallu-Bench 声明级评测中以宏平均 F1 为主要指标，图像到文本任务上本框架为 82.95，高于同表最强可比基线 GPT-4.1 UNIHD 的 78.88，文本到图像为 81.81，高于 78.45，视频到文本为 77.14，高于 Qwen2.5-VL-72B 自查的 70.12，文本到视频为 75.63，高于 68.44，音频到文本为 74.11，高于 Qwen2-Audio-7B 自查的 66.28，文本到音频为 73.39，高于 65.34，差异经 10,000 次自助检验在 p 小于 0.01 水平显著。本工作不涉及语音质量主观听测，人工参与仅为基准声明级幻觉标注而非 MOS 听感评分。主导收益来自原子声明分解，去除后 6 个任务宏平均 F1 从 82.95、81.81、77.14、75.63、74.11、73.39 变为 75.02、74.31、70.10、68.42、67.05、66.81，去除多专家投票则变为 77.64、76.55、72.34、70.71、69.24、68.92。最显著代价是完整管线每样本需 5 至 8 次接口调用约 0.12 美元，接入验证器过滤后降至 1.7 至 2.8 次约 0.05 美元，专家调用减少 66% 而性能损失有限。

**适用边界与深读导览：** 结论成立前提是文本为中心的声明可分解且可由现有视觉与音频专家取证，未覆盖图像到音频与视频到图像等非文本配对，关系幻觉最难而对象幻觉最易，图像错误多源于小目标与遮挡感知局限，视频多源于跨非相邻帧的时序因果推理，音频多源于声源分离弱与工具生态不成熟。深读时可对照第 5 节公式理解三项奖励与群组优势如何驱动验证器，第 6 节表 3 至表 8 核对模态梯度、奖励消融、推理模型与成本模式的完整数值。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 理解与生成双向幻觉为何难以用单一检测覆盖

多模态大语言模型在图像视频与音频任务上快速扩展，但生成内容与输入语义矛盾的问题仍然突出。已有检测多集中于单一模态或单一方向，图像基准不覆盖视频与音频，视频与音频评测各自孤立，且多数只处理理解而忽视生成。这种割裂使跨模态规律难以比较，也无法判断哪些组件可以迁移，哪些必须依赖专用验证。

下面这组六格示例帮助建立直觉，请沿左侧输入到右侧输出阅读，注意米色文本框中不同颜色片段与源媒体的对应关系，以及视频多帧与音频波形与文本描述之间的错位。

[![原论文 Figure 1：MLLMs produce hallucinations in both comprehension and generation across modalities, spanning…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/35ed3437e2ea/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/35ed3437e2ea/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：六组跨模态示例展示对象属性关系与事件四类幻觉的具体表现（原论文 Figure 1）。*

本次像素显示六行对应 6 个任务，图像篮球中蓝色球衣被写成红色雷霆球衣并虚构安静球场，三只斑点幼犬被写成四只并排走与绿色地毯，冲浪多帧被写成红夹克滑板与干燥水泥场，2 名婴儿沙发场景被写成红木长凳与电钢琴及鼓掌人群，音频波形被赋予英语嘻哈与故障标签，文本到音频则涉及演唱与掌声时序。4 类错误贯穿双向任务，对象与属性较易定位，关系与事件需要组合推理。

论文给出统一形式化，记文本图像视频音频为 4 类数据，理解是从非文本到文本，生成是从文本到非文本。若输出中存在输入无法推出或直接矛盾的语义声明即判为幻觉，并分为对象属性关系事件 4 类。理解幻觉落在生成文本中，生成幻觉表现为媒体与提示的语义偏差，视频强调时序因果证据，音频依赖声学线索且工具成熟度较低，这是后续方法分模态设计的物理依据。

### 统一判定口径与 10,000 样本基准的构成

统一口径把不同方向放在声明级比较，每条原子主张独立判定为支持或幻觉，再按幻觉与非幻觉两类计算准确率与宏平均分数。主要指标取宏平均分数以平衡两类，避免只看一侧。基线包括单模型思维链自检与仅适用于图像的多步流程，视频与音频因后者不适用而只与同模态最强自检比较，主框架推理侧使用更强的推理模型，对比时需注意模型容量差异。

基准覆盖 6 个任务与 4 种模态，理解任务取自图像视频音频描述数据并由多个大模型生成待检文本，生成任务取自组合提示基准并由多个图像视频音频模型生成媒体。每个任务采用多个生成器以减少单一模型痕迹，任务与模态按比例分层，幻觉类型按对象属性事件关系分层，保证跨模态可比。

下图 3 组环形图是对上述配比的直观汇总，请先看标题与图例颜色，再核对每块标注百分比与总和是否为 100 %，注意右图图例顺序与色块的对应。

[![原论文 Figure 2：Statistics of OmniHallu-Bench: distribution across modalities, tasks, and hallucination types.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/46ac19d5b737/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/46ac19d5b737/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 2（出版显示裁切）。

*论文图 2：基准中任务方向模态配比与幻觉类型占比的三组环形分布（原论文 Figure 2）。*

像素显示左图理解 60 % 与生成 40 % 相加为 100 %，中图图像 50 % 视频 30 % 音频 20 % 相加为 100 %，右图对象 35 % 属性 25 % 事件 25 % 关系 15 % 相加为 100 %，3 组均无缺块或重复标签。各块颜色区分清晰，文字无重叠，比例与正文描述的 60 比 40 与 5 比 3 比 2 以及 4 类分布一致，可作为后文按模态与类型分析的抽样前提。

标注经过结构化原子分解与 3 人独立审核，仅在完全一致时保留，约 24.3 % 初始样本因分歧被剔除，剔除前一致性系数在图像为 0.89 视频为 0.86 音频为 0.83。最终保留 4,000 个人工精标与 6,000 个模型生成人工审核样本，每样本平均主张数在 3.1 至 5.6 之间，总体幻觉率为 42.8 %，其中生成为 48.1 % 理解为 39.2 %，生成更易出现偏差。

### 分解验证聚合三段式与模态专家分工

相对已有图像多步流程，实质增量在于把分解验证聚合扩展到 6 个双向任务，并为视频与音频定制证据形式。图像对象类调用开放集检测器定位实体，属性关系事件类由多个大模型独立判断，视频把主张改写为针对性问答以定位时间片段，音频由 3 个音频语言模型组成专家组。同模态内采用等权多数投票，因缺乏可靠跨模型校准，投票摘要与证据链一并送入推理聚合器输出标签与理由。

#### 模态专属核查分工

图像任务中对象类主张由开放集检测定位实体存在与否，属性关系事件类则由 3 位视觉大模型各自对照视觉证据独立给出判断。视频任务先把原子主张改写为针对性问答，再定位到具体时间片段抽取帧级证据，3 位视频专家可关注不同时段以覆盖长程依赖。音频任务由 3 位音频语言模型组成专家组，依赖声学线索给出判断。这种分工源于证据形态差异，图像可直接定位，视频需处理时序与因果，音频工具生态相对不成熟，只能依靠模型间互补。

下图为整体流程示意，请沿左侧文本分叉向右阅读，注意中部 3 个专家行的图标差异与汇入投票节点的 3 条蓝线，以及底部 3 段横幅的阶段划分。

[![原论文 Figure 3：Overview of the OmniHallu multi-agent framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fa7d9ade1892/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fa7d9ade1892/figure-3.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 3（出版显示裁切）。

*论文图 3：从原子主张分解到多专家验证与推理聚合的三段式框架（原论文 Figure 3）。*

像素左侧文本图标分叉为上方多模态模型生成图像视频波形与下方语言模型输出原子主张列表，中部浅蓝底框内自上而下为视觉语言模型视频模型与音频模型三行，每行配有网络状图标并以青色与蓝色箭头接收主张，最终汇入深蓝圆点标注的共识投票策略，再经灰箭头进入右侧绿色推理终检框。底部由深蓝青绿 3 段横幅依次标出原子主张分解，多专家执行与基于推理的验证，箭头方向清晰无回路。

#### 分解质量与聚合衔接

同模态内专家判断采用等权多数投票，因缺乏可靠跨模型置信度校准而保持透明无调参，投票摘要连同各自证据链一并送入推理聚合器，由更强推理模型综合冲突信号输出最终标签与解释理由。自信度高于 0.85 的主张可跳过专家调用，不确定样本则回落到全量集成，形成低成本过滤与全量核查的衔接。分解质量直接决定后文上限，下表以前文 300 个样本的人工参照比较覆盖冗余与一致三项，数值越高覆盖与一致越好，冗余越低越好，表前请注意行按模态划分且含平均行。

| Modality | Cov. ↑ | Red. ↓ | Agr. ↑ |
| --- | --- | --- | --- |
| Image (I2T/T2I) | 0.96 | 1.08 | 0.92 |
| Video (V2T/T2V) | 0.92 | 1.15 | 0.88 |
| Audio (A2T/T2A) | 0.89 | 1.21 | 0.85 |
| Average | 0.92 | 1.15 | 0.88 |

表中图像覆盖为 0.96 冗余为 1.08 一致为 0.92，视频为 0.92 与 1.15 与 0.88，音频为 0.89 与 1.21 与 0.85，平均为 0.92 与 1.15 与 0.88。图像在三项全面占优，音频在三项均处末位，视频居中，说明分解本身已呈现图像易音频难的梯度。冗余大于 1 表明存在轻微重复切分，但一致分数仍处高位，支撑把分解作为首要瓶颈而非简单前处理。

### 面向共识与校准的轻量验证器训练

紧凑声明级验证器为降低多专家集成的调用开销而设，初始化自 Qwen2.5-VL-7B，对给定输入与单条原子主张输出 3 类判断。支持对应无幻觉，不支持对应有幻觉，弃权则转交完整专家集成处理。确信预测概率高于 \(0.85\) 时跳过专家调用，不确定样本则进入完整集成。理解任务以模型生成描述为待验文本，生成任务以输入提示为待验文本，专家对照生成媒体逐条核对。这种分工把清晰明确样本留在本地，把模糊样本留给多专家交叉核验，从而在延迟与费用受限时形成可调工作点。

训练采用组相对策略优化，以组内相对优势替代显式偏好对。奖励由三项加权构成，权重为 \(1.0\)、\(0.7\) 与 \(0.3\)。标签奖励鼓励与真值一致，证据奖励鼓励与多专家共识一致，校准奖励惩罚在专家信号冲突时的过度自信。三项分别对应真值监督、共识对齐与校准约束，缺失任一项都会导致准确率或校准误差明显恶化。优化时对同一输入采样多个判断并计算归一化优势，以组相对排序更新策略。训练持续 3 轮，学习率为 \(1 \times 10^{-5}\)，组大小为 \(K=8\)，训练验证测试按 6000 个、1000 个与 3000 个样本划分且源媒体无重叠。

集成时形成三档工作点。独立验证器不调用专家，组相对训练宏观平均值达 78.94，高于监督微调的 71.42 与直接偏好优化的 76.85。混合过滤仅对 34.2% 样本调用完整集成，宏观平均值达 80.52，对应约三分之二专家调用的节省。聚合器用验证器对专家投票加权，相关样本仍经过集成，宏观平均值达 83.15，在专家分歧时鲁棒性更强。完整流程单样本需 5 至 8 次调用，耗时约 15 秒，费用约 0.12 美元，过滤后降至 1.7 至 2.8 次调用，耗时约 6 秒，费用约 0.05 美元。三者分别对应延迟敏感、成本精度均衡与高可靠场景。

聚合阶段接收每位专家的判断、支撑证据与置信信号，再由推理模型综合给出标签与解释性依据，确信度高的本地判断直接采纳，模糊判断则触发多数投票与交叉核验。奖励消融显示三项互补，去除证据一致约束后宏观平均值下降约 7.4 分，去除校准惩罚后校准误差由 0.042 升至 0.154，去除标签监督后下降约 4.7 分且校准误差升至 0.085。组内归一化优势使同一输入的多个候选判断相互比较，策略向相对更优且更谨慎的判断偏移，从而在保持准确的同时抑制过度自信。

### 六任务主结果与推理模型差异

评测沿用声明级准确率与宏平均分数，主指标为宏平均分数以兼顾幻觉与非幻觉两类。公平性上图像任务可比流程包含图像专用多步方法，视频与音频因该方法不适用而只与同模态最强自检比较，主框架默认使用更强推理模型，附带同容量对照以分离结构增益与模型强度增益。显著性采用 10,000 次自助重采样，所有任务均报告小于 0.01 的水平。

#### 类型难度与模态梯度

下图为按幻觉类型细分的分组柱状结果，请先看 6 个子图标题与纵轴分数范围，再比较每组内两色柱高低与 4 类之间的排序是否跨任务一致。

[![原论文 Figure 4：Detection performance by hallucination type.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e958836e500b/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e958836e500b/figure-4.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 4（出版显示裁切）。

*论文图 4：六任务下四类幻觉检测分数的分组柱状对比与难度层次（原论文 Figure 4）。*

本次像素下半显示 6 个子图分别对应 6 个任务，横轴均为对象属性关系事件，纵轴为分数从 20 至 100。在全部 24 组对比中橙色柱均高于绿色柱，对象柱最高可达 90 以上，关系柱最低多在 30 至 58 之间，属性与事件居中且属性高于事件。这一排序在六任务中无例外，支持对象易关系难的判断，上半表格为验证器模式对比需与柱状部分分区阅读，不应混为同一实验。主结果的模态梯度与类型难度在此得到双重呼应，关系类平均提升达 9.2 points，表明多专家聚合在组合推理处增益最大，下表进一步给出相对最强基线的提升幅度。

#### 相对提升的任务对照

下表汇总 6 个任务相对各自最强可比方法的宏平均分数提升，行按理解与生成配对排列，数值越大表明多专家验证的补偿越明显，表后结合绝对分数解读模态梯度。

| 任务方向 | 相对最强基线的提升幅度 |
| --- | --- |
| 图像到文本 (I2T) | +4.1 points |
| 文本到图像 (T2I) | +3.4 points |
| 视频到文本 (V2T) | +7.0 points |
| 文本到视频 (T2V) | +7.2 points |
| 音频到文本 (A2T) | +7.8 points |
| 文本到音频 (T2A) | +8.1 points |

精简表显示图像到文本提升 4.1 points，文本到图像提升 3.4 points，视频到文本提升 7.0 points，文本到视频提升 7.2 points，音频到文本提升 7.8 points，文本到音频提升 8.1 points，总体范围为 3.4 至 8.1 points。图像绝对分数最高在 81.81 至 82.95 区间，视频居中在 75.63 至 77.14 区间，音频最低在 73.39 至 74.11 区间，同模态内理解均高于生成。最大增益出现在音频，说明多专家在单模型较弱时补偿更明显，但音频绝对值仍最低，工具短板未被完全抹平。图像高于视频高于音频的梯度源于模态内在复杂度与专家成熟度的叠加，视觉专家参数远超音频专家，理解任务可直接对照源媒体而生成任务需判断生成媒体是否忠实反映文本提示，因而前者持续占优。

### 消融揭示的分解增益与验证器成本谱

模块消融显示去掉原子分解导致宏平均分数下降 6.58 至 7.93 点，去掉多专家投票下降 4.47 至 5.31 点，前者缺口在六任务中持续更大。分解缺失迫使推理模型在响应级判断，失去精确定位，投票缺失则损失集成多样性。专家数从单专家增至双专家再增至三专家持续提升，大专家换小专家在视频上大幅下滑，提示分解粒度是首要瓶颈而集成多样性次之。下表给出推理模型强度对照，行按任务划分，列为两种推理容量。

| Task | GPT-5.2 | GPT-4.1 |
| --- | --- | --- |
| I2T | 82.95 | 78.44 |
| T2I | 81.81 | 76.79 |
| V2T | 77.14 | 71.83 |
| T2V | 75.63 | 69.91 |
| A2T | 74.11 | 67.56 |
| T2A | 73.39 | 67.23 |

表中更强推理在六任务全面高于同容量对照，图像差距为 4.51 至 5.02 点，视频差距为 5.31 至 5.72 点，音频差距为 6.16 至 6.55 点。即使换为同容量推理，框架在视频与音频仍领先可比方法 1.3 至 1.9 点，证实结构本身具有独立价值。差距随模态变难而扩大，说明当专家证据更模糊时，跨时序与声学维度的综合能力更依赖推理强度，这是成本分析必须权衡的前提。

#### 奖励分工与校准作用

奖励设计包含标签正确、证据一致与校准惩罚三项，权重分别为 1.0 与 0.7 与 0.3，下表给出完整奖励与逐项缺失时的宏平均分数与校准误差对照，行按缺失项划分，误差越低可靠性越好。

| Setting | Mac.F1 ↑ | ECE ↓ |
| --- | --- | --- |
| Full Reward R | 78.94 | 0.042 |
| w/o Rlab | 74.21 | 0.085 |
| w/o Rev | 71.55 | 0.112 |
| w/o Rcal | 77.10 | 0.154 |

奖励消融中完整奖励宏平均为 78.94 校准误差为 0.042，去掉证据一致项降至 71.55 为最大跌幅，去掉标签项降至 74.21，去掉校准项分数为 77.10 但误差升至 0.154。证据项主导精度，校准项主导可靠性，标签项兼顾两者但校准作用次于专用惩罚。三者分工互补，缺少任一项都会在精度或校准上付出代价，单纯追求分数会掩盖过度自信风险。

#### 验证器成本谱与失效分布

下表给出 3 种集成方式在训练方法、宏平均分数与专家调用占比上的对照，行按独立验证器、混合过滤与聚合器排列，调用占比越低成本越低，表后结合时延与失效模式解读选型。

| Setting | Training | Mac.F1 | Expert↓ |
| --- | --- | --- | --- |
| Verifier-only | SFT | 71.42 | 0% |
| Verifier-only | DPO | 76.85 | 0% |
| Verifier-only | GRPO | 78.94 | 0% |
| Filter (Hybrid) | GRPO | 80.52 | 34.2% |
| Aggregator | GRPO | 83.15 | 100% |

验证器集成呈现清晰成本谱，仅验证器零调用时组相对训练达 78.94 高于直接偏好优化的 76.85 与监督微调的 71.42，混合过滤以 34.2% 调用达到 80.52，聚合器以全量调用达到 83.15。完整流程单样本约 15 s，过滤后约 6 s，费用从约 0.12 美元降至约 0.05 美元，全量与过滤在 10000 样本量级分别约 1,200 美元与 500 美元。三档分别对应时延敏感、均衡与高可靠场景，独立验证器无需专家调用即可接近全流程，过滤档以三分之一左右调用保留大部分精度，聚合档以全量调用换取最高稳健。失效分析指出图像多为小目标遮挡，视频多为跨非相邻帧的时序错位，音频多为源分离模糊且全体专家共享局限时投票无法纠正。视频内容越复杂幻觉越密，低中高三档占比分别为 23.2%、28.7% 与 40.3%，进一步说明时序推理是视频瓶颈，而音频瓶颈在工具能力，图像瓶颈在感知细节。

### 适用边界复现核对与选型建议

4 类划分提供跨模态统一基础，但也压缩了模态特有现象与复合错误。对象指引入不存在的实体，属性指颜色尺寸音色等性质误述，关系指空间时间因果联系误述，事件指时序错位或虚构动作等细节误述。对象占 \(35\%\)、属性占 \(25\%\)、事件占 \(25\%\)、关系占 \(15\%\)，视频事件还可细分为时序错位、动作遗漏与因果错误，音频错误还可区分源分离与音色偏差。以文本为中心的原子分解难以覆盖图像到音频等非文本配对，复合声明的交叠错误也难以归入单一类型。

性能同时取决于推理模型与专家成熟度。视觉专家参数规模远大于音频专家，跨模态差异部分反映工具能力而非模态本身。集成采用等权多数投票，因缺乏可靠跨模型置信度校准而保持透明与免调参，但无法纠正多专家共同持有的系统性偏差。推理主干由 GPT-5.2 换为 GPT-4.1 时宏观平均值下降 4.5 至 6.6 分，视频与音频任务降幅更大，说明证据越模糊越依赖推理综合能力。

基准共 10000 个样本，理解任务占 60%，生成任务占 40%，图像、视频与音频按 5:3:2 分层。终稿含 4000 个人工精标样本与 6000 个模型生成并经人工审核样本，约 24.3% 初始样本因标注不一致被剔除，图像、视频与音频一致性系数分别为 0.89、0.86 与 0.83。单样本原子主张数分别为 4.2、3.8、5.6、4.1、3.5 与 3.1，整体幻觉率为 42.8%，生成任务 48.1% 高于理解任务 39.2%。图像错误多源于小目标与遮挡，视频错误集中于跨非相邻帧的时序错位，音频错误则源于源分离不足与声学线索模糊。对象相对易检，关系相对难检，属性与事件居中，多专家聚合在关系类上平均提升 9.2 分，因单专家易漏互补证据。

原子分解质量在 300 个样本子集上对照人工参照检验，图像覆盖率 0.96、冗余度 1.08 与一致性 0.92，视频为 0.92、1.15 与 0.88，音频为 0.89、1.21 与 0.85，平均为 0.92、1.15 与 0.88。同一模态内理解任务持续优于生成任务，图像从 82.95 降至 81.81，视频从 77.14 降至 75.63，音频从 74.11 降至 73.39，因理解可直接对照源媒体逐条对照，生成则需判断生成媒体是否忠实反映提示。专家数由 1 增至 3 时各任务宏观平均值单调上升，印证了分解精度与集成规模共同决定检测上限。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率步长码率与前瞻延迟，仅说明音频验证依赖声学线索且工具生态较弱
- **训练与评测数据**：OmniHallu-Bench 共 10,000 个样本，理解占 60 % 生成占 40 %，图像视频音频按 5 比 3 比 2 分层，对象 35 % 属性 25 % 事件 25 % 关系 15 %，含 4,000 个人工精标与 6,000 个模型生成人工审核样本，验证器按 6,000 比 1,000 比 3,000 划分且源媒体无重叠
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅披露推理侧单样本调用次数用时与费用，训练侧仅说明初始化与轮数
- **核心超参数与配置**：验证器初始化自 Qwen2.5-VL-7B，训练 3 轮，学习率 1 × 10-5，组内采样数 8，奖励权重为 1.0 比 0.7 比 0.3，置信度高于 0.85 跳过专家调用
- **推理速度与部署开销**：完整流程每样本 5 至 8 次调用约 15 s 约 0.12 美元，过滤模式降至 1.7 至 2.8 次约 6 s 约 0.05 美元，全库估计约 1,200 美元降至约 500 美元
- **开源产物与协议状态**：原文未披露代码权重数据的公开下载信息，本次未确认可用资源，不可视为已公开可运行
- **附录与补充材料要点**：附录说明等权投票因缺乏可靠跨模型校准，专家数从 1 增至 3 持续提升，大专家换小专家视频分数明显下降，文本到视频幻觉率随提示复杂度上升

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.644`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.644/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.644.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.644`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：六任务宏平均F1以3.4至8.1个百分点超越每任务最强基线并经万次自助检验显著。

- 核心优势：去除原子分解与多专家投票及奖励推理模型与专家数量的直接消融链条完整。

- 核心优势：万样本按任务模态与四幻觉类型分层覆盖并经三人全员一致与高Fleiss质控。

- 主要短板：主表以更强GPT-5.2聚合对比弱基线且70B视觉与7B音频专家能力差混杂模态梯度。

- 主要短板：全流程为离线批量推理且无可核对软件管线，时延成本仅为估计值无硬件实测。

- 主要短板：仅报告验证器初始化学习率与轮数而缺优化器批量调度解码等关键复现配置。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
