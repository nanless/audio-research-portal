---
title: "DuplexGen: Adaptive Synthesis of Human-AI Turn-Taking Dialogues"
date: 2026-12-09
draft: false
description: "论文针对全双工助手在不同场景下应采取何种接话策略的问题，提出用少量分槽人类分布标注校准大语言模型以合成场景自适应对话，并以六个任务上更低的分布差异与全双工模型更受人类偏好的多轮表现证明人类校准的必要性，代价是小规模标注依赖与文本主导监督的局限。"
tags: ["数据集", "数据集构建", "全双工语音交互", "轮次切换"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "人类轮替偏好如何让全双工对话学会分场合接话"
paper_digest_original_title: "DuplexGen: Adaptive Synthesis of Human-AI Turn-Taking Dialogues"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2618"
paper_digest_workbench_source_sha256: "a4b1fc0dca5e064ecae647d1c76e10a2bc9fd5ead1f3b7a938c0512e8ace747c"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2618/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2618.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "轮次切换"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对全双工助手在不同场景下应采取何种接话策略的问题，提出用少量分槽人类分布标注校准大语言模型以合成场景自适应对话，并以六个任务上更低的分布差异与全双工模型更受人类偏好的多轮表现证明人类校准的必要性，代价是小规模标注依赖与文本主导监督的局限。"
paper_digest_reader_sections: [{"heading":"为何同一接话动作在导师与谈判者身上评价相反","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四步合成如何把文本对话变成带场景标注的口语对话","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"槽位从何而来与分布校准如何保留人类分歧","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"小规模校准与大规模通用语料如何组织训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"校准分布与全双工行为在六任务上的证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论成立的前提与未验证的部署条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Takyoung Kim"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kang-wook Kim"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tony Woo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Julia Hirschberg"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Gunhee Kim"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Dilek Hakkani-Tür"}]
paper_digest_abstract_sha256: "e823b5150e0a1b8027ad84062eb80ef791c6026353b4250b26e048ac41d5b61a"
paper_digest_sidecars: {"citation.bib":{"sha256":"d8fbab6f8e07e01c820c62fbfb880d9218b7e8e22ac3f16e1f09e715f9fe6edd","url":"/audio-research-portal/client/papers/2026-12-09/conference-6df1da2002b577007fc7af47/citation.bib"},"citation.json":{"sha256":"7ed8e31a12de02971df0adcdfa1802d84387b5022bf309d58cd73b1ddfd2727c","url":"/audio-research-portal/client/papers/2026-12-09/conference-6df1da2002b577007fc7af47/citation.json"},"citation.ris":{"sha256":"c21cfa19124f91a1a0b3b11c593899d1ee9a4a7243dde5722633eba0983a2df1","url":"/audio-research-portal/client/papers/2026-12-09/conference-6df1da2002b577007fc7af47/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8dfeba7a93ad230f04a0e0d297c1cce984c77fc2c6e522eba34d500be29aee51","url":"/audio-research-portal/client/papers/2026-12-09/conference-6df1da2002b577007fc7af47/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2618"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2618"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2618"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2618/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2618.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e17b164052a7ecca78d697348c3e909cb8df8c0b832c8d463c4f86c733365b0a"
paper_digest_api_reader_plan_sha256: "0f6dcd7796c16ed227a5f343c8008009b6db1672a2d84726286e07c3fe3aa05c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c76a6c4b8534648587265c013cc6cc0e7c21736b58a8c7a1e41f99bc8c3c7810"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "34e4ec3c9f78c4fa19d8586e090c17b61ac17213c68d07cfe8436076a48600fb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "59eb01b0843086df2ac450e27c042e9f3c50d84763543b27d0be2966e4d47b79"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "18288ef55ebf83805fc4905fee9db8b59a4c72ea2d864b5f0d13381d7fbab24c"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "3ccde79335636cb7e10e3995a9618f5e45a6b339853b9ba110c1d3c42140facc"
paper_digest_publication_view_derivation_sha256: "1e6a36f222352e2ead16b846065c8e8cac3fb0465152b64b3d9638a28cb34e7d"
paper_digest_publication_view_article_sha256: "68b34d94036587ba52494a46f748df804c1859b1f69c0b25e1d229ba4e772623"
---

# 📄 人类轮替偏好如何让全双工对话学会分场合接话

> 英文题目：*DuplexGen: Adaptive Synthesis of Human-AI Turn-Taking Dialogues*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2618`
> DOI：`10.18653/v1/2026.emnlp-main.2618`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2618/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2618.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.6/10 | 实验充分 6.2/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Takyoung Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Kang-wook Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Tony Woo：机构信息未能从会议 PDF 纯文本可靠映射
- Julia Hirschberg：机构信息未能从会议 PDF 纯文本可靠映射
- Gunhee Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Dilek Hakkani-Tür：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 全双工交互要求助手在用户说话过程中持续判断是接管话筒、保持倾听还是给出不抢话筒的简短回应，同一句未完成的话在耐心辅导与积极谈判中应有不同处理。现有 Switchboard 与 Fisher 等人类对话语料记录了自然停顿与重叠，但说话人多为陌生人按指定话题交谈，缺少明确任务角色与场景规范。启发式规则或直接提示大语言模型插入抢话与附和可以批量合成口语对话，却未用目标场景的人类偏好校验，模型自带的轮替先验也未经场景校准，因此难以随场景改变行为。

**核心思路与方法架构：** 与最接近的直接提示基线相比，本文增量是保留大语言模型预测但增加按场景学习的上下文感知校准函数，再用校准后分布指导合成。沿一条用户话语追踪，系统先把文本对话改写为带填充词与重复的口语风格，再用标点、迟疑词与大语言模型标记在用户轮内找出候选槽位，相邻槽位最长间隔为 8 个词。对每个槽位，模型以对话历史 c 与当前前缀为条件输出在 `[LISTEN]`、`[BACKCHANNEL]` 与 `[TAKE_FLOOR]` 上的分布，并用 5 人标注的经验分布作软标签以 KL 散度训练校准器。合成时逐槽位采样校准分布，`[TAKE_FLOOR]` 截断当前轮并启动回应，`[BACKCHANNEL]` 则插入 1 至 2 个词的简短附和后继续倾听。

**关键实验与核心代价：** 在包含辅导、规划、访谈、谈判、劝说与闲聊的 6 场景评测集上，4B 规模下 SWBD+DUPLEXGEN 平均 KL 散度为 0.335，低于 PROMPT-ONLY 的 0.458、SWBD-ONLY 的 0.752 与 DUPLEXGEN-ONLY 的 0.616，数值越低越好，1.7B 规模下 SWBD+DUPLEXGEN 为 0.466，略高于 DUPLEXGEN-ONLY 的 0.465。分布差异分析显示人类抢话的竞争减合作差值为 +0.056，校准模型为 +0.052 而直接提示仅为 +0.008，附和则人类为 -0.053，直接提示为 +0.011，校准模型为 -0.062，校准模型更接近人类且跨场景区分度更大。多轮评测中每场景 25 个对话由 GPT-4.1 评指令遵循、3 名听众评轮替自然度，平均指令遵循 PP-DG 为 3.55，高于 PP 的 3.41 与 Moshi 的 2.61，平均自然度 PP-DG 为 3.69，高于 PP 的 3.56 与 Moshi 的 3.48，均为 5 点量表分数越高越好。代价方面校准数据从每场景 2 个对话增至 20 个对话时平均 KL 散度从 0.412 变为 0.352，呈现收益递减，直接提示被观察到插入过多抢话而通用语料模型则高估沉默。

**适用边界与深读导览：** 结论成立于 6 个英文文本任务、美国与英国共 248 名标注者、每槽 5 人标注的条件下，未覆盖韵律、停顿、语速、重叠与视觉线索，也未验证文本偏好与音频条件偏好的 agreement，训练对轮替延迟与学习率等超参敏感。项目页 duplexgen.github.io 可对照现象，公式含义与软标签目标见下文方法校准小节，提示词与标注界面见附录 B 与 C，预测器与全双工训练配置见附录 E，生成样例见附录 H，评测细则见附录 I。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何同一接话动作在导师与谈判者身上评价相反

全双工对话要求助手边听边说，在用户话语进行中持续判断是抢话拿走话轮，还是给出不拿走话轮的简短鼓励，或是保持沉默继续倾听。论文把输入定义为流式用户前缀与最近多轮对话历史，输出定义为每个候选槽位上三动作的概率分布，最终按校准后分布决定是否插入标记。这种逐槽分布把何时行动与说何内容分开，使场景规范可以直接体现在抢话与鼓励的相对高低上。

已有两类数据都缺少场景规范。通用人类对话语料能记录自然停顿与重叠，但说话人多为陌生人按指定话题交谈，没有明确任务角色，也没有针对槽位的听者动作监督。启发规则或提示合成虽然可控且易于放量，但插入的抢话与鼓励未经目标场景人类偏好检验，更多继承预训练带来的通用倾向。若用同一阈值决定何时打断，必然在一个场景显得迟钝，在另一场景显得冒犯。

为看清这种场景差异，可先对照下图的教学与谈判示例。导师侧强调耐心倾听与简短鼓励，谈判侧强调主动抢话与反驳推进，两种规范在直觉上就是对立的。同一用户话语在导师处可能只换来一声肯定，在谈判处却需要及时还价，这正是论文要建模的场景自适应问题。下图用时间轴与气泡对比两种风格，阅读时可先看颜色与说明文字。

[![原论文 Figure 1：Scenario-specific turn-taking behaviors.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa10b8e011/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f4fa10b8e011/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页）。

*论文图 1：导师耐心倾听多做简短鼓励，谈判者频繁抢话推进议程，说明同一接话策略并不通用（原论文 Figure 1）。*

像素下半显示谈判者时间轴上有红色抢话气泡与白色用户气泡交替，文字注明频繁抢话与主动推进，上方蓝色说明则写明多倾听与简短鼓励。导师时间轴上蓝色圆点密集而红色打断稀少，谈判时间轴上红色方框明显增多。这种颜色与密度的反差说明同一接话动作的恰当性完全依赖角色与目标，后续方法都围绕如何让每个槽位的分布随场景变化展开。

### 四步合成如何把文本对话变成带场景标注的口语对话

与最近的提示合成相比，实质增量在于加入小规模分槽人类分布校准。保留的部分仍用大语言模型做口语改写、槽位发现与对话续写，替换的是直接用提示概率做决策的做法，改为先学习一个随上下文变化的校准函数，再用它指导目标场景生成。动作集合固定为 3 类，默认沉默不显式标记，抢话截断本轮而鼓励保留本轮。

整体流水线可按四步理解。第一步把书面文本转为口语风格，用户侧允许收缩、填充与自我修正，助手侧保持简洁专业并避免填充词。第二步在用户轮内标出候选槽位，只考虑子句结尾、标点、迟疑词与模型判定的边界。第三步在小集合上同时收集人类与模型标注并学习映射，第四步在新场景逐槽调用校准后模型。

下图把四步的输入输出画得很完整，阅读时可沿箭头追踪同一句保险讲解如何从书面句变为带填充词的口语，再变为带分布的槽位。左侧注明去掉括号编号并加入迟疑与填充，中部用两组柱状图表示人类与模型分布的对齐，右侧给出校准后选择抢话并生成对应回应。注意中部虚线弧线的校正方向。

[![原论文 Figure 2：Overview of the DUPLEXGEN framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/62561498d883/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/62561498d883/figure-2.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 2（完整原页）。

*论文图 2：四步合成流程：口语化改写、槽位识别、大小集合分布校准、逐槽生成场景对话（原论文 Figure 2）。*

像素中部可见三色图例分别对应抢话、鼓励与倾听，人类侧与模型侧柱高明显不同，并用虚线弧线表示从模型分布向人类分布的校正。右侧绿色椭圆明确标出本槽选择抢话，下方生成日常回应，左侧则保留口语化改写结果。这种设计把场景知识压缩进校准函数，而不依赖扩大通用语料规模。文本阶段只处理词符序列，音频规格原文未披露。

### 槽位从何而来与分布校准如何保留人类分歧

#### 候选槽位的位置约束与识别分工

槽位识别只在用户轮内进行，轮末最后一个词元后不设槽。先按标点、分句、迟疑词与模型标记找出候选，若出现连续堆叠则做稀疏保留，长距离无边界时按相邻槽最大距离 8 个词元、间隔 4 个词元补插的规则兜底，尾部到轮末的距离同样按此规则处理。这种约束使长轮自然产生更多决策点，短轮则保持稀疏，兼顾标注粒度与计算开销，也为后文逐槽扫描提供稳定输入。

启发式规则与大语言模型标记承担不同分工。标点与迟疑词捕捉显式停顿与犹豫，模型标记补充分句与意群边界，连续迟疑堆叠处只保留第二个、第四个等偶数位置，避免在同一犹豫片段内过度密集。模型标记以零随机性运行并在分句末逐词插入分隔符，不改动原有标点与文字。8 个词元的上限大致对应口语中短语长度，保证长段独白中也有均匀的决策点。

口语风格转换先行保证槽位判断对象贴近真实说话。用户侧允许缩略、迟疑、填充词与短暂自我修正，助手侧保持简洁清晰并避免迟疑词，双方都保留原有事实、目标与人物关系。转换后用户话语填充词占比为 3.50%，与自然通话语料的 3.88% 接近，重复占比为 0.43%，低于自然语料的 1.39%，助手侧两项占比更低。这种不对称处理避免过度不流利分散对轮替判断的注意。

实现上口语转换、槽位初筛与对话续写共用同一大语言模型，动作判断另由专用预测器承担。对话续写区分用户与助手两种提示，用户侧允许填充与自我修正，助手侧要求简洁专业并禁用迟疑词，两者共享打断处理与单轮输出约束。动作预测器在词元级输出三动作分布，通用通话语料先训再按场景续训，从而把通用节奏感与场景偏好分开学习。

#### 流式标注收集与分布校准

标注收集强调流式呈现以减少事后偏置。248 名来自美国与英国的英语参与者通过众包平台参与，每人完成 20 条标注，每条样本由 5 名参与者独立判断。界面逐块展示用户话语，标注者可选择简短回应、抢话或继续等待，抢话会截断后续文本，简短回应则插入 1 至 2 个小写词后允许用户继续，沉默不做标记。这种设计使同一槽位自然形成分布而非单标签。

校准目标不是多数投票，而是把 5 人票数归一化为柔目标。模型在每个槽位输出三动作分布，用该分布与人类分布 \(P_{H}\) 与 \(P_{cal}\) 之间的相对熵作为损失，并平均到批次内全部有效槽位。当人类高度一致时偏离会受到较大惩罚，当人类本身分散时模型保留多种可能而不被迫选择单一动作。相比与上下文无关的温度缩放，这种随对话历史与当前前缀变化的微调能捕捉何时应多回应、何时应抢话。

训练与推理都限制上下文并模拟流式条件。对话历史只保留最近 4 轮，每个用户轮按边界截断展开为多个前缀样本，每个样本只在末尾槽位设置一个监督信号，交叉熵只在这些槽位对应词元处计算。校准后预测以对话历史与当前前缀为条件，合成时对每个候选槽逐一调用，若判为抢话则截断本轮并由助手接话，若判为简短回应则插入回应并允许用户继续。同一对话续写器与边界检测器在对比中保持不变，只有预测头不同。

合成时先由对话续写器按轮生成口语文本，再对识别出的候选槽逐个调用校准后预测。内容生成与时机判断分离，前者负责事实与人物目标的延续，后者只决定在当前前缀处等待、肯定还是介入。简短回应的具体措辞另由提示生成并保持极简，抢话则直接进入助手轮，从而使同一套文本能呈现不同的轮替节奏。

大语言模型侧的标注同样按分布给出。为缓解强化学习模型的校准偏差，模型不直接输出硬标签，而是用语言表述的置信度给出三动作概率。人类票数归一化后的人类分布与模型原始分布配对，用于学习随上下文变化的校准函数，而非全局统一的温度缩放，从而保留同一槽位上多种合理选择的共存。

### 小规模校准与大规模通用语料如何组织训练

预测器基于 Qwen3 的 1.7B、4B 与 14B 主干，把语言模型头换成三分类线性头，映射末层隐状态到三动作对数几率。训练把每轮展开为多个前缀样本，每个样本只在末尾截断处有一个监督槽，上下文限制为最近 4 轮。人类校准集提供柔目标，通用语料提供独热目标，两者统一用按槽平均的分布损失优化。

下表先看整体数据规模，校准与评测各取每对话 2 轮，校准共 120 对话 240 轮，评测共 300 对话 600 轮。表格虽小，但能核对后文槽数差异是否来自轮长而非对话数。通用语料规模约为 2,400 对话，远大于校准集，这使只用通用语料的对照成为强对照。平均轮长与平均槽数在正文中另行给出。

| Metric | Value |
| --- | --- |
| # Dialogues (Calibration) | 120 (20 per task) |
| # Utterances (Calibration) | 240 (2 per dial.; 40 per task) |
| # Dialogues (Evaluation) | 300 (50 per task) |
| # Utterances (Evaluation) | 600 (2 per dial.; 100 per task) |

该表显示评测轮数约为校准的 2.5 倍，平均轮长 24.57 个词对应平均 5.57 个槽，说明槽密度与轮长相关。优化器用 AdamW，预测器学习率为 2×10−4，批大小为 16，各阶段训练 1 轮。全双工侧用秩 32 的适配器与峰值学习率 1×10−5，单周期预热 5%，只更新流式块而冻结词表。

下表进一步列出六任务的槽位数，可见访谈任务因轮较长而槽数明显更多，教学与规划相对较少。这种不均衡意味着校准时每个场景的监督粒度不同，需要按场景独立学习校准函数。校准槽数从 148 至 415 不等，评测槽数从 341 至 1,016 不等，访谈在两集合中都是最多。

| Split | Cooperative TEA | Cooperative PLN | Cooperative INT | Competitive NEG | Competitive PER | Competitive SOC |
| --- | --- | --- | --- | --- | --- | --- |
| Calibration | 160 | 148 | 415 | 242 | 232 | 198 |
| Evaluation | 383 | 341 | 1016 | 439 | 577 | 497 |

表中访谈在校准与评测中分别贡献 415 与 1,016 个槽，远高于教学的 160 与 383 个槽，说明长轮带来更多决策点。全双工训练则用合成文本经语音合成转为双通道语音，助手固定音色而用户从公开语料采样，每对话渲染 10 种变体并用固定间隔与重叠混合。课程分只用提示、只用通用、只用校准与先通用后校准 4 种做法。

### 校准分布与全双工行为在六任务上的证据

#### 人类偏好随场景系统变化

评测公平性需先说明。槽位预测以人类分布为标准，用人类分布与模型分布的 KL 散度衡量，数值越低越接近人类。对话行为另做单轮频率统计与多轮人工听测，前者看跨场景方差是否拉开，后者用 5 分制评价指令遵循与轮替自然度。指令遵循由大语言模型看文字稿打分，轮替自然度由每对话 3 名人工听音频打分。下图先看人类偏好本身是否存在场景差异。

[![原论文 Figure 3：Human-annotated \[BACKCHANNEL\] and \[TAKE_- FLOOR\] proportions per turn-taking slot, averaged…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/16800eb5fb0d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/16800eb5fb0d/figure-3.png)

*论文图 3：六场景人工标注的鼓励与抢话占比，合作侧鼓励更高而竞争侧抢话更高（原论文 Figure 3）。*

像素中蓝色斜线柱始终高于橙色网格柱，左侧 3 组蓝色柱更高而橙色柱更低，右侧 3 组橙色柱同步抬高，误差线为 95% 自助区间。教学鼓励约为 0.32，规划约为 0.27，访谈约为 0.25，谈判、说服与闲聊约为 0.23 至 0.24。抢话在合作侧约为 0.05 至 0.09，在竞争侧约为 0.11 至 0.12。下表量化提示法与校准法在区分两类场景上的能力。

| Action | Metric | Human | Prompt | SWBD+DG |
| --- | --- | --- | --- | --- |
|  | ∆ | +0.056 | +0.008 | +0.052 |
| Floor-Taking |  |  |  |  |
|  | SD | 0.032 | 0.014 | 0.029 |
| Backchannel | ∆ | −0.053 | +0.011 | −0.062 |
|  | SD | 0.037 | 0.011 | 0.038 |

该表报告从竞争减去合作的每动作率差与标准差，抢话行人类为 +0.056 而提示法仅为 +0.008，校准法回到 +0.052 并恢复接近人类的离散，说明提示法把场景压平了。简短回应行人类为 −0.053 而提示法为 +0.011，不但幅度小而且符号相反，校准法回到 −0.062 才与人类一致。主预测结果是先通用后校准的方法在 4B 与 14B 上 KL 散度最低，1.7B 上与只用校准集差异很小。只用通用语料的方法在各规模上都不如只用小规模场景标注的模型，前者高估沉默、低估简短回应，说明通用语料的规模不能替代场景偏好，少量按槽分布监督才是关键增量。下图看全双工频率是否随场景拉开。

[![原论文 Figure 4：Floor-taking and backchannel frequencies per user turn in full-duplex dialogues.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/16800eb5fb0d/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/16800eb5fb0d/figure-4.png)

*论文图 4：三种全双工模型在六场景下每轮抢话与鼓励次数，校准数据训练者跨场景差异更大（原论文 Figure 4）。*

像素显示基线 2 模型的各场景点较为集中，校准数据训练的模型点明显分散，尤其在竞争任务上抢话更高，鼓励在最右侧整体上移。灰色带为正负 1 倍标准差，黑色横线为均值。单轮统计采样 200 轮用户话语并合成语音，多轮每场景评测 25 对话。这种分散与人类标注趋势一致，而非简单增加打断。下表以教学场景为例展示两组评分，前三列为转写评审，后三列为听评，每组内依次为 Moshi、人物基线与校准模型。

| 场景 | 指令遵循 Moshi | 指令遵循 PersonaPlex | 指令遵循 PP-DG | 轮替自然度 Moshi | 轮替自然度 PersonaPlex | 轮替自然度 PP-DG |
| --- | --- | --- | --- | --- | --- | --- |
| TEA 均值 | 1.44 | 2.96 | 3.40 | 3.09 | 3.37 | 3.75 |
| TEA 标准误 | ± 0.12 | ± 0.26 | ± 0.29 | ± 0.15 | ± 0.12 | ± 0.11 |

该示例显示教学场景转写评审三项为 1.44、2.96、3.40，听评三项为 3.09、3.37、3.75，前组由 GPT-4.1 看转写打分，后组由人工听音打分。原表还包含其余五场景与平均行，成对 Welch 检验显示新数据模型优于原人物模型与另一全双工模型，p = 0.034 与 p = 0.0026，显著性达到 95% 置信水平。但访谈场景下三者在自然度上几乎持平，规划场景转写评审仍偏低，说明增益并非每格最优。附录消融显示校准数据从每场景 2 对话增至 20 对话时测试 KL 先降后趋平。

#### 跨场景离散与听测偏好需要结合阅读

### 结论成立的前提与未验证的部署条件

#### 适用前提与评估条件

综合来看，结论成立依赖 3 个前提。一是人类分布来自每槽 5 名、共 248 名的流式文本标注，文本逐块呈现以减少事后偏置。若换为音频条件下的判断，偏好可能不同，因为文本标注不直接使用韵律、停顿、语调、语速、重叠或视觉线索。下游听测虽评估声学实现，但未建立文本与音频判断的一致性，配对标注仍待补充。

二是预测与合成都在文本与受控语音合成上验证，全双工听测用合成语音而非真实通话。混合时固定轮间间隔为 0.16 秒，用户打断建模为 0.64 秒重叠，简短回应位置借助词级对齐确定。每段合成对话还经角色错位筛查，剔除人物声音混淆的样本。真实通话的韵律、停顿与重叠变化更为复杂，其真实影响未被直接建模，结论外推到真实通话时需谨慎。

三是全双工增益基于特定人物角色模型与六任务分别微调，每个场景单独训练一个检查点。行为对轮替切换延迟、停顿长度与学习率等较为敏感，换模型或超参数可能改变幅度。单轮统计只看抢话与简短回应的频次与跨场景方差，多轮评估同时考察指令遵循与轮替自然度，两者条件不同，不能把频次高低直接等同于优劣。

人类偏好的场景差异是结论的起点。六项任务中合作场景的简短回应比例高于平均，竞争场景的抢话倾向更强，逐对卡方检验经 Holm 校正后几乎全部显著，仅竞争场景内部差异不显著，说明竞争场景共享相近的轮替规范。这种合作耐心倾听、竞争主动介入的分化，与教学中等待学生说完、谈判中及时还价的直观例子一致，也为后文按场景分别校准提供了必要性依据。

预测层面的比较进一步限定了校准的作用。结合通用通话与场景标注的两阶段训练在各规模下相对熵最低，仅提示的方法在中等规模下数值尚可，但跨场景区分度更小、标准差更低，生成的抢话槽偏多。仅用通用通话训练的模型反而弱于仅用小规模场景标注的模型，前者高估沉默、低估简短回应，说明通用语料的规模不能替代场景偏好，少量按槽分布监督才是关键增量。

全双工验证的条件同样具体。人物角色模型在 1,623 小时合成语音上按任务分别微调，单轮分析取 200 个用户轮经语音合成后统计抢话与简短回应的频次与跨场景方差，多轮评估每场景取 25 段对话，指令遵循由大语言模型看转写打分，轮替自然度由每段 3 名听众听音打分。成对检验显示新数据模型优于原人物模型与另一全双工模型，显著性达到 95% 置信水平，说明差异并非偶然波动。

#### 未覆盖范围与未来方向

未验证的范围包括数据多样性与训练稳定性。当前只覆盖教学、规划、访谈、谈判、说服与闲聊，合作与竞争各三项，远未覆盖助手可能遇到的全部社会角色。六任务覆盖任务驱动、知识探求与社交等目标取向，以及系统主导、用户主导与混合主导等结构，但口语模型训练所需投入远大于纯文本，扩大场景多样性仍有助于跨任务泛化。

文本监督不直接使用韵律与视觉线索，配对的文本与音频标注一致性尚未建立。轮替自然度由每段 3 名听众打分，转写评估关注目标完成，两者互补但不能互相替代。转写评估按 5 点量表衡量目标达成与上下文连贯，听测按 5 点量表衡量抢话与简短回应的时机与分寸。作者指出多模态校准是重要未来方向，需要同时收集文本逐步揭示与音频条件下的偏好判断，才能确认两者是否一致。

训练层面同样存在敏感性。预测器共用三分类头与柔目标，通用通话语料先训 1 轮再按场景续训，对话历史统一截断为最近 4 轮。校准数据消融显示，从每场景 2 段增至 20 段，平均差异先降后趋平，说明小规模标注已具代表性，继续增加收益递减。全双工侧稳健的训练配方仍待探索，以稳定诱导出合乎场景的轮替行为。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与码率；合成时固定轮替间隔 0.16 s，用户打断重叠 0.64 s，混合系统提示含 12.5 Hz 下 6 帧约 0.5 s 静音；延迟与 RTF 原文未披露。
- **训练与评测数据**：六任务文本来源含 SocraticLM、MultiWOZ、Anthropic Interviewer、CraigslistBargain、DailyPersuasion 与 SODA；校准 120 对话 240 轮，评测 300 对话 600 轮；Switchboard 约 2,400 对话；语音渲染用 LibriSpeech train-clean-100 与 train-clean-360。
- **算力与训练耗时**：轮替预测器 Qwen3 1.7B 与 4B 用 2 块 48 GiB 显卡，14B 用 4 块 48 GiB 显卡；全双工模型训练用分组分片与检查点，显卡数量原文未披露。
- **核心超参数与配置**：预测器 LoRA 秩 8 系数 16，AdamW 学习率 2e-04 无权重衰减，常数调度，各阶段 1 轮批大小 16；全双工 LoRA 秩 32 缩放 2.0，峰值学习率 1e-05 单周期预热 5%。
- **推理速度与部署开销**：原文未披露延迟、RTF、吞吐与显存；仅说明逐槽扫描与逐轮生成，抢话截断本轮而鼓励保留本轮。
- **开源产物与协议状态**：本次未收到经核验的可用代码权重数据资源，原文仅提及项目页，未能确认是否可直接运行，附录覆盖提示词与训练细节。
- **附录与补充材料要点**：附录给出四步算法、六类提示词、槽位四阶段规则、248 人标注指南与界面、三元密度图、校准数据量消融、预测器与全双工训练细节及多轮评测打分细则。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.6/10 | 实验充分 6.2/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2618`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2618/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2618.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2618`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：4B规模SWBD+DUPLEXGEN平均KL散度0.335显著低于直接提示0.458与通用语料0.752，且14B同样领先并附标准误。

- 核心优势：每槽5人标注归一化为软标签并以KL散度拟合完整分布，增量文本呈现避免事后偏见，有效保留人类分歧。

- 核心优势：以1623小时合成语音微调PersonaPlex得到6任务专用检查点，多轮自然度3.69优于基线且Welch检验p值为0.034与0.0026。

- 主要短板：评测仅限内部6英文任务自采集合，校准槽位INT为415而PLN仅148且PLN指令遵循1.72低于基线2.04，缺乏外部公开基准泛化。

- 主要短板：工程层面未提供延迟吞吐RTF与硬件规格实测，无法判断全双工实时约束下的适用性。

- 主要短板：原多轮评测表头将指令遵循PP-DG与自然度Moshi合并且留空一列，需按正文前三后三7列归属还原，影响图表可读性。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
