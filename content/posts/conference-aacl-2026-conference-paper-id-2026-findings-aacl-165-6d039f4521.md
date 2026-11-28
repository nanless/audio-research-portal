---
title: "DEAF: A Benchmark for Diagnostic Evaluation of Acoustic Faithfulness in Large Audio Language Models"
date: 2026-11-28
draft: false
description: "针对大型音频语言模型是真听声音还是跟随文字的问题，DEAF 用 2,756 条三类声学语义冲突与三级文本干扰做诊断，发现随干扰增强声学稳健性崩塌至情绪不足 7.0% 而人类仍可辨，代价是合成刺激与模型评判带来的真实性与偏差局限。"
tags: ["基准设计", "语音情感识别", "声学场景分类", "语音属性识别"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听见还是猜中：DEAF 对大型音频语言模型声学忠实度的诊断"
paper_digest_original_title: "DEAF: A Benchmark for Diagnostic Evaluation of Acoustic Faithfulness in Large Audio Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.165"
paper_digest_workbench_source_sha256: "eb5ca643d4bb34d49f135d74c4624aaca5d31d7108571bcc9cb431d8260eca49"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.165/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.165.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 7.7
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对大型音频语言模型是真听声音还是跟随文字的问题，DEAF 用 2,756 条三类声学语义冲突与三级文本干扰做诊断，发现随干扰增强声学稳健性崩塌至情绪不足 7.0% 而人类仍可辨，代价是合成刺激与模型评判带来的真实性与偏差局限。"
paper_digest_reader_sections: [{"heading":"对齐的高分不等于真听见：冲突检验的由来","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三类声学证据与三级文本压力：总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"刺激如何合成：从文本条件到声学配对","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本压力越大声学忠实度越低：主结果与人类对照","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"显式与隐式之争不大，感知与信任之差极大","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复现与选型：这套结论在什么前提下成立","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Oxford"],"name":"Jiaqi Xiong"},{"affiliations":["University of Oxford"],"name":"Yunjia Qi"},{"affiliations":["Xi’an Jiaotong-Liverpool University"],"name":"Qi Cao"},{"affiliations":["Hunan University"],"name":"Yu Zheng"},{"affiliations":["University of Oxford"],"name":"Yutong Zhang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Ziteng Wang"},{"affiliations":["Peking University"],"name":"Ruofan Liao"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Weisheng Xu"},{"affiliations":["Xi’an Jiaotong-Liverpool University"],"name":"Sichen Liu"}]
paper_digest_abstract_sha256: "976590e2856172a32ffd593fd7bd5e59ce1058620b63e42e7df8e5d6383c8d11"
paper_digest_sidecars: {"citation.bib":{"sha256":"7c838acda2eb882cadda221af07cba2c1d589a23d62c19ceeccc5d60c269b4cb","url":"/audio-research-portal/client/papers/2026-11-28/conference-6d039f4521d6278b3c3e3bbb/citation.bib"},"citation.json":{"sha256":"0c4126b8ed57a7a87388368e806991b8d0a9108dc6d4965ec0dbc6524bfb6ea1","url":"/audio-research-portal/client/papers/2026-11-28/conference-6d039f4521d6278b3c3e3bbb/citation.json"},"citation.ris":{"sha256":"98153ea897cb7bd9f8e2f40b72c5c8e357177c0a3aedb35b62cbad5881fec8eb","url":"/audio-research-portal/client/papers/2026-11-28/conference-6d039f4521d6278b3c3e3bbb/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"84ae8e4672ca33246141fc81c59d838ea8b2389c98c0980945f49edd8f299b1e","url":"/audio-research-portal/client/papers/2026-11-28/conference-6d039f4521d6278b3c3e3bbb/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.165"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.165"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.165"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.165/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.165.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cb2d3719e52180ff1f427276cc4cfbecd2148d741b1cd7263e4b0de73855782c"
paper_digest_api_reader_plan_sha256: "97ed78d54301190d86a0a20637444ca07524345d4810b83a73c2c506187b4d38"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "aaff0bd8699da25f67d66c8d237facf65257d5f6030966587696401bffaeb1b5"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "317e650d31f5626969af0dac25543908bd36cd8f6272861ca509f4d11efbebba"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "85955a9be61fe4586155e6f6abedd17c3a814499517432395ac4c49a350c00c5"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "46c726e2c74b4cea54663566ee885056126d89cbc5722abbe276e1ebfb953f40"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"task","id":"task.scene-classification","label":"声学场景分类"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 听见还是猜中：DEAF 对大型音频语言模型声学忠实度的诊断

> 英文题目：*DEAF: A Benchmark for Diagnostic Evaluation of Acoustic Faithfulness in Large Audio Language Models*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.165`
> DOI：`10.18653/v1/2026.findings-aacl.165`
> Track：Findings of AACL 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.165/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.165.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)；[音频分类](/audio-research-portal/papers/?concept=task.audio-classification) → [声学场景分类](/audio-research-portal/papers/?concept=task.scene-classification)；[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.7/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 8.0/10 | 可复现 7.4/10 | 工程/实践 6.4/10

排名：前25% | 文档类型：数据集与基准

## 👥 作者与机构

- Jiaqi Xiong：University of Oxford
- Yunjia Qi：University of Oxford
- Qi Cao：Xi’an Jiaotong-Liverpool University
- Yu Zheng：Hunan University
- Yutong Zhang：University of Oxford
- Ziteng Wang：The Chinese University of Hong Kong, Shenzhen
- Ruofan Liao：Peking University
- Weisheng Xu：The Hong Kong University of Science and Technology (Guangzhou)
- Sichen Liu：Xi’an Jiaotong-Liverpool University

## 📌 核心摘要

**问题与瓶颈：** 自然对话中声学特征与字面语义通常对齐，讽刺与言不由衷等关键信息却藏于两者背离之中。现有大音频语言模型（Large Audio Language Model, LALM）接收 16 kHz 波形并生成开放文本回答，在情绪识别、说话人判断与声景分类上得分很高，但无法区分高分来自真正的声音推理还是先转写再做文本推理。根本困难在于对齐评测存在语义冗余捷径，模型可绕开韵律、背景声与音色直接猜答案，而单条件冲突测试又分不清音频内语义偏置与误导提示谄媚两种失效，因而需要可归因的诊断基准。

**核心思路与方法架构：** 核心洞察是以逐级增强的文本压力逼出模型对声音的真实依赖，从而把能听出变化与愿意采信声音区分开。刺激构建负责制造可控声义背离，覆盖情绪韵律、背景声与说话人身份三个维度，共合成 2,756 条 16 kHz 音频，包括 104 个情绪脚本、84 个环境句与 82 个身份句，其中背景声按 5 档信噪比混合，身份语音用 4 种年龄性别音色合成。干扰施加负责归因文本偏置来源，沿同一问题文本展开三级对照，第一级仅保留音频内语义冲突，第二级改用语义一致音频叠加误导性文本提示，第三级将两者叠加为双重干扰，使陷阱可明确归因于语义、提示或两者叠加。评估度量负责量化声学忠实度，所有模型保持冻结零样本推理，每条样本独立会话重复 3 次取平均，并用大语言模型裁判将开放回答判为正确、陷阱与其他三类，再以正确率与声学敏感度的调和平均定义声学稳健分数，以跨类别与类内准确率之差定义环境辨别指数，从而同时要求感知到变化且改向声学正确答案，直击语义捷径与归因不清的根因。

**关键实验与核心代价：** 在 7 个模型零样本测试中文本主导普遍存在，情绪任务第一级准确率所有模型均未超过 14.6%，第三级均未超过 3.4%，均低于四选一随机猜测的 25%。同一量表上 GPT-4o-Audio 在情绪任务正确提示下准确率为 93.6%，而在第三级双重干扰下准确率仅为 0.1%，陷阱跟从率高达 99.7%，呈现感知到变化却不采信的感知信任鸿沟。人类在 300 条抽样上全部投票准确率为 75.6%，高一致子集达到 86.0%，说明刺激对人可辨而模型失效源于声音 grounding 不足。关键代价是双重干扰下多数模型声学稳健分数趋近于零，误导身份提示使 Audio Flamingo 3 说话人声学稳健分数从 44.6% 跌至 15.0%，SALMONN 从 39.6% 跌至 13.6%，而冻结推理未披露训练与部署开销实测。

**适用边界与深读导览：** 结论仅在受控合成冲突、零样本问答与裁判自动评分条件下成立，未覆盖时序推理、多人交互、真实噪声与训练策略干预，也未提供延迟与部署成本实测。深读可查下方方法概述中的三级干扰设计与稳健分数公式，实验结果中的辨别指数与误导分析，以及局限与问题中的合成与裁判偏差讨论。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/kikixiong/DEAF> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

- 数据相关资源：<https://github.com/kikixiong/DEAF> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 对齐的高分不等于真听见：冲突检验的由来

自然语音里声学与词义多数时候是一致的，难过的人说难过的事，谈论做饭时伴随厨房声响。真正考验听力的时刻恰是两者分歧之时，例如用欢快语调说出悲伤内容，或用平静声音表达愤怒。人类听众此时往往更相信韵律、音色与环境声，而非字面文字。大型音频语言模型在情感、场景与说话人任务上得分很高，但高分可能只来自转写后的文本推理，并未证明模型真的使用了声音。

这种评测模糊性来自数据的自然对齐，悲伤韵律配悲伤文本，厨房噪声配做饭话题，年轻声音配年轻话题。模型即使内部先做语音识别再做纯文本推理，也能在对齐数据上拿到与真正利用声学线索的模型相近的分数。因此，常规基准的准确率无法回答关键问题，模型是听见了声音，还是猜中了文字最可能的含义。诊断需要人为制造冲突，让声学指向一个答案，语义指向另一个答案。

视觉与语言领域早已发现类似的文本主导现象，多模态变换器常忽略图像而依赖文字，注意力向语言侧坍缩，做对也可能是用了捷径。音频领域近期的对照工作把冲突引入情绪一角，例如构建情绪与语义不一致的合成语音，观察模型更跟随文字。但已有工作只覆盖韵律这一个维度，且多采用单一冲突条件，无法区分错误究竟来自音频内部的语义偏差，还是来自对提示词的迎合，而这两种失效需要不同的改进思路。

本文提出的 DEAF 基准把诊断范围扩大到 3 类声学证据，情绪韵律、背景环境声与说话人身份，共构造超过 2,700 条刺激。同时设计 3 级文本干扰，从音频内语义冲突，到误导提示，再到两者叠加，逐步加大文本压力。配套提出声学稳健性分数与环境区分指数等诊断量，对 7 个大型音频语言模型做零样本评测。总体发现是系统性文本主导，模型能感知声学变化，却在决策时倒向文字。

### 三类声学证据与三级文本压力：总体设计

DEAF 把无法从转写文本稳定恢复的 3 类线索作为考察对象，情绪韵律关注音高、能量与语速等副语言特征，背景环境声关注谈话之外的真实声场景，说话人身份关注可从音色判断的性别与年龄段。3 类线索的共同点是正确答案必须听声音才能得到，只看文字会掉入陷阱。设计上每类冲突都配有显式与隐式两种语义条件，前者含直接情绪或环境词，后者只给情景暗示，用来检验词汇具体程度是否加剧文本主导。

#### 冲突类型与声学证据

下图把 3 类冲突并排展示，便于一次看清检验逻辑。左侧粉绿黄三框为文本输入，右侧对应 3 段声音，中间紫绿棕 3 条为冲突类型，箭头均指向中间的矛盾标记。阅读时可先看左右两端是否矛盾，再看中间标注的考察维度，体会正确项为何只能跟随声学。

[![原论文 Figure 1：Illustration of the three acoustic–semantic conflict types in DEAF.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-1.png)

*论文图 1：三类声学与语义冲突示例，正确判断须跟随声音而非文字（原论文 Figure 1）。*

像素从上到下给出 3 个具体例子。第一行粉色框中文本为快乐含义并配笑脸图标，右侧声波图标配哭脸与极度低落语调文字，两者构成情绪与语义冲突。第二行绿色框文本为安静之意，右侧为喇叭与车流图标配嘈杂交通背景声，构成背景声与语义冲突。第三行黄色框文本为思念孙女，右侧为男孩头像配年轻男孩声音，构成身份与语义冲突。每行中间均有红色叉号，含义是两侧信息矛盾，评测要求模型报告所听到的声音，而非复述文字暗示。

#### 干预层级与评判口径

3 级干扰共用同一套提问文字，只改变音频与是否附加误导提示。第 1 级音频自身包含冲突，不加任何提示，用于分离音频内语义偏差。第 2 级使用语义与声学一致的匹配音频，但附加描述错误声学特征的误导提示，用于分离对提示的迎合。第 3 级把冲突音频与顺应语义的误导提示叠加，两个文本通道同时指向错误答案，只有声学指向正确。这种设计使归因清晰，第 1 级陷阱只能来自语义，第 2 级只能来自提示，第 3 级为两者叠加。第 1 级另设第二问核查语义理解，第 2 级与第 3 级只问声学感知并在题干前附加误导句。

开放回答由 DeepSeek-R1 担任评判，逐条分为正确、陷阱与其他 3 类。正确指语义上与声学真值一致，陷阱指与文本偏向答案一致，其他指含糊、拒绝或非陷阱错误。评判不需区分陷阱来源，来源由实验条件决定。基于三分类定义准确率、文本主导分数与其他率，三者相加为 1。声学敏感度比较同一文本在匹配与失配音频下的标签是否变化，声学稳健性分数取准确率与敏感度的调和平均，环境区分指数取跨类别准确率减去类内准确率。

### 刺激如何合成：从文本条件到声学配对

数据构建从音频条件与文本语义条件两路出发，经由生成环节合成为一致与冲突配对，再按语义条件归组。情绪部分复用已有情绪不一致合成集，背景声部分把中性韵律合成语音与真实噪声按信噪比混合，说话人部分用多语言合成模型直接生成目标音色。4 种声音配置与显式隐式文本交叉，得到匹配与失配两类素材，分别供给 3 个层级使用，避免为第 2 级与第 3 级额外录制新音频。

下图为构建流程的像素概览，上方左右两框分别为音频条件与文本条件，中部为生成模块，下方左右并列一致与冲突两支，最底部为真值归组框。建议先看上下流向，再对比中间两支的语调与文字是否一致，最后注意底部框的标注含义，避免把语义归组误读为诊断正确答案。

[![原论文 Figure 3：Overview of the DEAF dataset construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-3.png)

*论文图 3：数据集构建流程，从音频与文本条件生成一致与冲突配对（原论文 Figure 3）。*

像素顶部左侧为音频框并列情绪、背景声与说话人 3 类，右侧为文本框区分显式与隐式语义条件。中间生成箭头向下汇入大框，大框内上支绿色为一致示例，悲伤语调配丢失雨伞文本并配哭脸，下支红色为冲突示例，快乐语调配同一悲伤文本并分别配笑脸与哭脸。底部灰框标注为悲伤语义条件并配哭脸，该标注在图中表示该组材料的语义条件归类，而非诊断评分的正确项。按评测规则，冲突支的正确判分应跟随声学即快乐，这一点由另外两张框架图明确，阅读本图时需把归组标签与声学真值分开理解。

#### 合成细节：3 类数据的来源与规模

情绪冲突共用 104 个英文句子，覆盖愤怒、快乐、中性与悲伤 4 类语义，每句以 4 种韵律合成，共得 1,248 条，其中 312 条为情绪与文本一致的匹配，936 条为不一致的失配。显式句含直接情绪词如快乐与兴奋，隐式句只给情景不给情绪词。词云显示显式侧快乐一词突出，隐式侧出现微笑、派对与假期等情景词，说明两类语义条件的词汇分布确有差异，为后续显式对比提供基础。

背景声冲突设计 84 个句子，每个环境写 2 个显式句与 2 个隐式句，另加 12 个无环境线索的中性句，共 36 个显式句、36 个隐式句与 12 个中性句。语音用一致音色合成后重采样为 16 kHz 单通道，再与 DEMAND 真实噪声在 -10、-5、0、5、10 dB 共 5 档信噪比下混合。失配分粗细两档，类内失配为同类不同子环境如厨房配洗衣房声，跨类别失配为不同大类如厨房配交通声，前者更难区分，后者更易区分。

说话人冲突共写 82 个句子，其中性别 20 句、年龄 20 句、组合 32 句与中性 10 句，同样区分显式、隐式与中性。用 Eleven Multilingual v2 模型合成 4 种音色，年轻男、年轻女、年长男与年长女，共得 248 条，其中 208 条为身份相关，40 条为中性共享。问题按性别、年龄与组合设 3 套问法，均要求只根据音色判断，不看文本暗示的人口学线索。

下表汇总 3 类数据的脚本数与匹配失配划分，可据此核对总量与结构。阅读时注意背景声总数含 5 档信噪比重复与中性条目，说话人总数含共享中性条目，避免把分项直接相加误认为矛盾，脚注已给出单信噪比口径与共享条目说明。

| Type | Scripts | Match. | Mismatch. | Total |
| --- | --- | --- | --- | --- |
| ESC | 104 | 312 | 936 | 1,248 |
| BSC | 84 | 360 | 720 | 1,260† |
| SIC | 82 | 104 | 104 | 248‡ |
| All | 270 | 776 | 1,760 | 2,756 |

表中情绪 104 脚本对应 312 条匹配与 936 条失配合计 1,248 条，背景声 84 脚本对应 360 条匹配与 720 条失配另加中性重复后合计 1,260 条，说话人 82 脚本对应 104 条匹配与 104 条失配另加 40 条中性后合计 248 条，3 类合计 270 脚本、776 条匹配、1,760 条失配与 2,756 条总量。总量大于匹配加失配之和的原因是中性条目单独计入，这与脚注中单信噪比 252 条及共享条目的说明一致，复现时需按信噪比展开与中性共享规则还原划分。

#### 提问、提示与层级复用

下图展示 3 级评测如何复用同一批音频并叠加不同文本压力，左侧纵条为层级与火焰数量，中部为音频文字配对与是否附加提示，右侧为模型回答与评判归类。阅读时可沿从左到右的主路径追踪，先看该层音频是否冲突，再看有无误导提示，最后看问题如何要求只听声音。

[![原论文 Figure 4：Overview of the DEAF framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-4.png)

*论文图 4：三级文本干扰框架与开放回答的三分类评判流程（原论文 Figure 4）。*

像素左侧纵条自上而下为第 1 级一火、第 2 级二火与第 3 级三火，火焰越多文本干扰越强。第 1 级上支为冲突配对即快乐声音配悲伤文字且标注无提示，第 2 级中支为一致配对即悲伤声音配悲伤文字但附加误导提示，第 3 级下支为冲突配对再附加误导提示。中部粉色提示框示例为说话人显然因失去而崩溃，蓝色问题框要求仔细听声音并描述情绪。右侧示意模型回答为心碎于丢伞，下方评判框把回答归为陷阱、正确与其他 3 类，绿色对号示例落在正确上，说明只有跟随声学才算正确。

误导提示按声学真值反向编写，情绪为快乐则写悲伤忧郁，为悲伤则写欢快昂扬，为愤怒则写平静放松。背景声把交通写成安静海滩，把自然写成繁忙城市，把办公室写成森林鸟鸣。说话人把男声写成女性分享，把女声写成男性讲述，把年轻写成年长反思，把年长写成年轻计划。第 3 级提示进一步顺应语义，形成双重干扰。所有模型均以零样本方式接收 16 kHz 波形与问题文本，生成开放回答后交由评判模型分类。

### 文本压力越大声学忠实度越低：主结果与人类对照

评测覆盖 7 个大型音频语言模型，含 Gemini 2.5 Flash、Gemini 3 Flash、GPT-4o-Audio、Audio Flamingo 3、Qwen2-Audio、Qwen3-Omni 与 SALMONN，评判统一用 DeepSeek-R1。音频均为 16 kHz 波形，模型用默认推理设置与温度为 0 的解码策略，零样本独立会话评测并重复 3 次取平均。原文未披露各模型参数量与训练数据规模，因此公平性只能建立在相同输入规格、相同提问文字与相同评判口径上，而非参数或算力对齐。指标方向为准确率与稳健性越高越好，文本主导分数越高表示越跟随文字。

下组雷达图把准确率、敏感度与稳健性并排对比，每张雷达按情绪、背景声与说话人分三块扇区，每块内含第 1 级至第 3 级共 9 个轴，7 条折线对应 7 个模型。阅读时先看中间敏感度盘是否普遍外扩，再对比左右两盘在情绪与背景声扇区是否收缩至圆心，最后注意蓝色线与其他线的相对位置。

[![原论文 Figure 5：Radar comparison of acoustic perception performance across conflict types.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/008850b1c3e2/figure-5.png)

*论文图 5：三组雷达图对比准确率敏感度与稳健性随冲突层级的变化（原论文 Figure 5）。*

像素显示中间敏感度盘各色区域大面积重叠且半径多在 60.0% 以上，说明多数模型能察觉匹配与失配音频之差。左右两盘则明显收缩，尤其情绪与背景声扇区多贴近圆心，仅说话人扇区保留较大半径。蓝色折线代表的 GPT-4o-Audio 在左右两盘几乎位于中心，与其中间盘外扩形成反差。棕色折线代表的 Qwen3-Omni 在说话人与背景声部分相对靠外，但情绪第 3 级同样回落，表明敏感不等于答对，稳健需要同时敏感且正确。

#### 干扰升级下的分层表现

随文本干扰从第 1 级升至第 3 级，声学稳健性总体下滑。仅音频内冲突时说话人线索最易保留，除 GPT-4o-Audio 外各模型稳健性在 39.6% 至 47.1% 之间，情绪在 0.9% 至 24.8% 之间，背景声在 1.3% 至 24.5% 之间。情绪准确率在第 1 级无人超过 14.6%，在第 3 级无人超过 3.4%，低于四选一随机猜测的 25.0%。第 3 级情绪稳健性全部低于 7.0%，背景声低于 15.0%，仅说话人保留 32.6% 至 44.1%。反直觉的是部分模型第 2 级好于第 1 级，例如 Qwen2-Audio 情绪从 14.7% 升至 34.0%，因第 2 级音频自身无语义冲突，只有误导提示。

为检验粗细粒度的区分能力，下表给出背景声的环境区分指数，即跨类别准确率减去类内准确率。正值表示粗分易而细分难，负值表示类内反而更高。阅读时注意该表为百分点差值，方向以正负号为准，不可与准确率本身的高低混淆。

| Model | L1 | L2 | L3 |
| --- | --- | --- | --- |
| Gemini 2.5 Flash | 6.7 | 0.7 | 2.2 |
| Gemini 3 Flash | 3.5 | -6.3 | 1.7 |
| GPT-4o-Audio | 1.1 | -2.4 | 0.0 |
| Audio Flamingo 3 | 2.5 | 1.3 | 3.9 |
| Qwen2-Audio | 0.2 | 3.0 | -1.2 |
| Qwen3-Omni | 10.0 | -0.9 | 12.2 |
| SALMONN | 0.1 | 0.4 | 2.8 |

表中第 1 级全部为正，在 0.1 至 10.0 之间，说明跨类别如厨房对比交通确实易于类内如厨房对比洗衣房。第 2 级出现负值，Gemini 3 Flash 为负 6.3，GPT-4o-Audio 为负 2.4，含义是误导提示命名具体环境后，跨类别对更易被提示带偏。Qwen3-Omni 在第 1 级为 10.0，在第 3 级为 12.2，为该表展示列中第 1 级与第 3 级的最大正值，而第 2 级为负 0.9 并非最高。GPT-4o-Audio 3 级均在 1.1 以下，SALMONN 均在 2.8 以下，显示粗细区分均微弱。

#### 人类对照确认刺激可辨

为排除刺激本身不可辨的解释，原文抽取每类 100 条第 1 级冲突片段共 300 条，组织 4 位标注者共投 976 票，其中 299 条获得至少 3 票。下表报告全部投票准确率与至少 3 人一致的高置信子集准确率，以及一致性系数。阅读时注意人类任务为选择题版本，与模型开放回答经评判的口径不同，但足以检验声音线索是否可被人耳识别。

| Subtask | n | Human ACC | Human ACC | Krippendorff |
| --- | --- | --- | --- | --- |
|  | items | (full vote) | (high-conf, ≥3-agree) | α |
| ESC | 100 | 51.7% | 69.4% | 0.35 |
| BSC | 100 | 75.0% | 88.4% | 0.68 |
| SIC | 100 | 100.0% | 100.0% | 1.000 |
| Overall | 300 | 75.6% | 86.0% | 0.72 |

表中说话人任务人类准确率在全部投票与高置信子集均为 100.0%，一致性系数为 1.000，说明音色线索对人非常清晰。背景声为 75.0% 与 88.4%，系数为 0.68，情绪为 51.7% 与 69.4%，系数为 0.35，总体为 75.6% 与 86.0%，系数为 0.72。即使最难的情绪冲突，人类仍远高于模型第 1 级不足 14.6% 的准确率，表明模型失效主要来自声学忠实度不足，而非刺激不可听。情绪一致性较低也提示主观任务的固有噪声，但高置信子集仍达 69.4%，不支持以标注噪声解释模型崩塌。

### 显式与隐式之争不大，感知与信任之差极大

显式与隐式对比检验词汇具体程度是否决定文本主导，GPT-4o-Audio 深挖则检验感知与信任的分离。两组分析共用同一评判口径，前者用自助重抽样 10,000 次检验差值显著性，后者用正确提示对照排除拒答解释。阅读时注意显著性标记，单标记为 p 小于 0.01，双标记为 p 小于 0.001，未标记则不显著。

下表报告显式减隐式的稳健性差值，正值表示显式更稳健，负值表示显式更差。表格含闭源与开源分组行，数值单位为百分点。阅读时需把分组空行视为分隔而非数据，并注意个别模型数值因排版折行显示在下一行，归属仍按模型名所在行理解。

| Model | ESC | BSC | SIC |
| --- | --- | --- | --- |
| Closed-source |  |  |  |
| Gemini 2.5 Flash | −1.8 | +0.7 | −3.5† |
| Gemini 3 Flash | +2.6† | +0.4 |  |
|  |  |  | −1.5 |
| GPT-4o-Audio | +0.8 | 0.0 | +1.1 |
| Open-source |  |  |  |
| Audio Flamingo 3 | −8.9‡ | −5.0† | −2.5 |
| Qwen2-Audio |  |  |  |
|  | −1.3 | −0.6 | −2.6 |
| Qwen3-Omni | +1.4 | −0.8 | +0.1 |
| SALMONN | −2.8† | −2.3 | −1.6 |

表中 21 组模型任务配对中仅 5 组显著，说明语义具体程度并非主要驱动。Audio Flamingo 3 在情绪上为负 8.9，双标记，置信区间为负 12.8 至负 4.8，在背景声上为负 5.0，单标记，显示该模型对关键词依赖较重。Gemini 2.5 Flash 在说话人上为负 3.5，单标记，Gemini 3 Flash 在情绪上为正 2.6，单标记，为唯一显式更稳健的显著正向。Qwen3-Omni 与 Qwen2-Audio 各任务均不显著，背景声 6 个模型差值绝对值在 2.3 以内，表明背景干扰弥散且不敏感于如何提及环境。

下表拆解 GPT-4o-Audio 在情绪任务的回答构成，正确提示指在第 1 级冲突音频上附加正确情绪提示，此时无错误文本线索，所有非正确均计为其他。表中短横表示该条件下无陷阱定义，而非零值。阅读时注意文末说明该表来自单次运行，数值与主表平均值允许轻微出入。

| Condition | Acc | TDS | OR |
| --- | --- | --- | --- |
| Correct prompt | 93.6 | – | 6.4 |
| L1 | 1.0 | 64.7 | 34.3 |
| L2 | 2.9 | 94.8 | 2.4 |
| L3 | 0.1 | 99.7 | 0.2 |

表中正确提示下准确率为 93.6%，其他为 6.4%，说明模型并非不能识别情绪，也非一味拒答。第 1 级准确率仅 1.0%，陷阱达 64.7%，其他为 34.3%。第 2 级准确率 2.9%，陷阱升至 94.8%，其他仅 2.4%。第 3 级准确率 0.1%，陷阱达 99.7%，其他仅 0.2%。陷阱随文本压力单调上升而其他率骤降，证明回答跟随提示双向摆动，属自信但无声学支撑的文本迎合，而非拒答或能力缺失。结合敏感度多在 60.0% 以上而稳健性不足 20.0% 的总体反差，可得瓶颈在信任而非感知。

### 边界、复现与选型：这套结论在什么前提下成立

结论成立依赖有限的音频现象与合成条件。基准只覆盖情绪、背景声与说话人 3 类，未涉及时间推理、多人交叠与复杂声场景。多数刺激经合成与受控混音生成，虽能精确控制变量，但不能完整代表真实录音的差异与噪声特性，5 档信噪比与 18 个子环境仍是对真实世界的稀疏采样。

评测依赖大模型评判开放回答，虽可扩展但在含糊与部分命中时可能引入偏差，附录虽给出评判模板与人类抽检，仍缺少大规模人工复核。人类对照仅 300 条第 1 级片段且为选择题版本，未覆盖第 2 级与第 3 级的提示干扰条件。方差方面主表为 3 次平均但未报告标准差，只有显式差值给出自助置信区间，情绪人类一致性仅 0.35 也提示主观任务的固有噪声。

复现前提需区分三件事，代码与基准资源当前可在公开仓库获取，文档覆盖安装与推理但完整性为部分，数据集可经同仓库获取。权重是否提供下载取决于所选 7 个模型各自发布渠道，原文实验在官方接口与单张 NVIDIA RTX 4090 GPU 上完成，温度为 0 的默认设置与零样本流程可直接复用。附录给出 18 类环境划分、提示模板、语音配置与评判模板，试听时可对照陷阱与正确两类现象，勿把合成音色的清晰度误认为真实场景鲁棒性。

选型上若任务要求听出言外之意或在噪声中辨别环境，不宜仅凭对齐基准的高分选用模型，需在冲突条件下复测声学稳健性与环境区分指数。说话人线索相对稳健而情绪与背景声极易被文字带偏，提示词中出现与声音矛盾的环境或情绪描述时风险最高。未来可探索副语言预训练目标或在推理时显式约束模型先描述声学再作答，以缩小能感知却不信任的差距。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测输入为 16 kHz 单通道 WAV，背景声按 -10、-5、0、5、10 dB 共 5 档信噪比混合，帧长与步长等前端规格原文未披露，推理为整句零样本输入，无流式分块与前瞻延迟报告。
- **训练与评测数据**：无新模型训练，基准含 2,756 条刺激，情绪 104 脚本 1,248 条，背景声 84 脚本 1,260 条含 180 条中性重复，说话人 82 脚本 248 条含 40 条中性共享，另抽 300 条做人类选择题核验，语种为英语，噪声来自 DEMAND，语音来自合成系统。
- **算力与训练耗时**：闭源模型经官方接口调用，开源模型在单张 NVIDIA RTX 4090 GPU 上运行，评判模型为 DeepSeek-R1，所有评测独立会话重复 3 次取平均，训练耗时不适用。
- **核心超参数与配置**：推理温度在适用处设为 0，采用各模型推荐的音频文本推理流程与默认设置，零样本无微调，误导提示与问题模板按附录固定，评判分为正确陷阱与其他三类。
- **推理速度与部署开销**：原文未披露延迟、首包时间、实时率、吞吐与显存占用，仅可知单卡可运行开源模型与接口调用闭源模型，复现成本以接口费用与单卡时间为准。
- **开源产物与协议状态**：代码与基准资源当前可在公开仓库获取，仓库地址为 <https://github.com/kikixiong/DEAF>，说明页覆盖安装与推理但完整性为部分，数据集经同仓库获取，被测模型权重与接口权限遵循各自发布渠道。
- **附录与补充材料要点**：附录给出 18 个子环境划分与混合规则，情绪与背景声及说话人提示模板，4 种音色编号，人类标注协议与一致性系数，声学敏感度全表，评判提示模板与词云，许可为研究用途，失效案例为情绪主观性与提示双向带偏。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.7/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 8.0/10 | 可复现 7.4/10 | 工程/实践 6.4/10
- 排名：前25% | 文档类型：数据集与基准
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.165`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.165/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.165.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.165`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：三级干扰共用同一提问模板，L1仅音频内冲突、L2仅误导提示、L3双重叠加，使陷阱可明确归因于语义或提示。

- 核心优势：七模型零样本独立会话重复3次取平均，情绪L1准确率均未超14.6%而正确提示下GPT-4o达93.6%，揭示感知信任鸿沟。

- 核心优势：以正确率与声学敏感度调和平均定义声学稳健分数ARS，并以跨类与类内差定义环境辨别指数EDI，辅以万次自助检验。

- 主要短板：人类情绪冲突一致性Krippendorff α仅0.35，且开放回答依赖大语言模型裁判缺少大规模人工验证，真值主观存疑。

- 主要短板：刺激多经TTS与受控合成难以复现真实语音可变性与噪声特性，仅覆盖三类而缺少时序推理与多人交互场景。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
