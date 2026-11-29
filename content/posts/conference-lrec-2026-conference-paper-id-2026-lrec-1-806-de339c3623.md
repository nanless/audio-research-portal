---
title: "Leveraging Semi-Supervised Learning for Multimodal Hate Speech Data Annotation and Detection"
date: 2026-11-29
draft: false
description: "针对波兰语标注稀缺制约仇恨言论检测的问题，该工作以 Wav2Vec2.0-XLSR 与 XLM-RoBERTa 为底座比较 Fix-match、Full-match 与 All-match 三种半监督策略并做概率平均融合，在测试集上取得语音 F1 0.851、文本 0.957 与融合 0.959 的提升，代价是伪标签对仇恨类召回偏低且高置信仍存误判因而仍需人工复核。"
tags: ["内容审核", "半监督学习", "语音", "音频分类"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "半监督学习如何利用未标注语音文本检测仇恨言论"
paper_digest_original_title: "Leveraging Semi-Supervised Learning for Multimodal Hate Speech Data Annotation and Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.806"
paper_digest_workbench_source_sha256: "7bf3f5fba396ddfb0c3aa9735b04761bad531e1d2ec00d86dc91fe60b02a314f"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.806/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.806.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频分类"
paper_digest_score: 5.6
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "针对波兰语标注稀缺制约仇恨言论检测的问题，该工作以 Wav2Vec2.0-XLSR 与 XLM-RoBERTa 为底座比较 Fix-match、Full-match 与 All-match 三种半监督策略并做概率平均融合，在测试集上取得语音 \\(F1\\) 0.851、文本 0.957 与融合 0.959 的提升，代价是伪标签对仇恨类召回偏低且高置信仍存误判因而仍需人工复核。"
paper_digest_reader_sections: [{"heading":"波兰语仇恨言论为何缺少可用标注与多模态检测依据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支弱增强与强增强共用预训练语音文本模型的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三种半监督损失与语音文本增强策略如何分工利用未标注数据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"语音文本与融合检测在 F1 上的提升幅度与公平性前提","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"标注增强方式与伪标签可信度的消融及人工抽检","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"波兰语小样本与高置信误判带来的应用边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Cognitive Systems Lab, University of Bremen, Germany"],"name":"Rathi Adarshi Rammohan"},{"affiliations":["Cognitive Systems Lab, University of Bremen, Germany"],"name":"Zhao Ren"},{"affiliations":["Faculty of Psychology, University of Warsaw, Poland"],"name":"Dominik Puchała"},{"affiliations":["Faculty of Psychology, University of Warsaw, Poland"],"name":"Aleksandra Świderska"},{"affiliations":["Cognitive Systems Lab, University of Bremen, Germany"],"name":"Dennis Küster"},{"affiliations":["Cognitive Systems Lab, University of Bremen, Germany"],"name":"Tanja Schultz"}]
paper_digest_abstract_sha256: "2e07c9925fbfe180063598de30a638caa513bbb01482ea4adac5ae5f956615fe"
paper_digest_sidecars: {"citation.bib":{"sha256":"6ca56514516e27a425c756718aca458d3b46f21e921f3f135663ceb00c8908d8","url":"/audio-research-portal/client/papers/2026-11-29/conference-de339c3623423da89e0ba0b3/citation.bib"},"citation.json":{"sha256":"213ee3e557188b74fd26d403ac83c50845434520ba7df53973b69b3bef1ced28","url":"/audio-research-portal/client/papers/2026-11-29/conference-de339c3623423da89e0ba0b3/citation.json"},"citation.ris":{"sha256":"f874a97a3df51c6b85a4cfee4e76b03a0e89f0ef4ef3e91268f9d4057784e7b6","url":"/audio-research-portal/client/papers/2026-11-29/conference-de339c3623423da89e0ba0b3/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d8950e42b56644615fa98e8610376319ccd3ae22fc852f778ad09903d8b13809","url":"/audio-research-portal/client/papers/2026-11-29/conference-de339c3623423da89e0ba0b3/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.806"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.806"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.806"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.806/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.806.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d332c886f13d0ee13d5bc32613627bc04069e49d1d8926f608cbc6d48229d34b"
paper_digest_api_reader_plan_sha256: "2e96cd7bd712c7d656063e4ed29298a37c2f34bcd6ad30e2f2b763cccc797a7b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cebccf752eff0d6116ad080012068b81d563460a430aa3092b69caf83b6604b2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "971a96aa0b55171dee1e825e440da50f0d41b9c1c62b305acb824011ca0c9631"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fa87829fa9642f7352ab1caa16c4db1cd5a0601896ce1aa410dac3c98cf49522"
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
paper_digest_tags_concepts: [{"facet":"application","id":"application.moderation","label":"内容审核"},{"facet":"method","id":"method.semi-supervised","label":"半监督学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-classification","label":"音频分类"}]
paper_digest_primary_method: "半监督学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 半监督学习如何利用未标注语音文本检测仇恨言论

> 英文题目：*Leveraging Semi-Supervised Learning for Multimodal Hate Speech Data Annotation and Detection*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.806`
> DOI：`10.18653/v1/2026.lrec-1.806`
> Track：LREC 2026 Main



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.806/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.806.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **应用**：[内容审核](/audio-research-portal/papers/?concept=application.moderation)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 5.7/10 | 技术严谨 6.4/10 | 实验充分 6.3/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

## 👥 作者与机构

- Rathi Adarshi Rammohan：Cognitive Systems Lab, University of Bremen, Germany
- Zhao Ren：Cognitive Systems Lab, University of Bremen, Germany
- Dominik Puchała：Faculty of Psychology, University of Warsaw, Poland
- Aleksandra Świderska：Faculty of Psychology, University of Warsaw, Poland
- Dennis Küster：Cognitive Systems Lab, University of Bremen, Germany
- Tanja Schultz：Cognitive Systems Lab, University of Bremen, Germany

## 📌 核心摘要

**问题与瓶颈：** 本文处理波兰语社交媒体场景的二分类仇恨言语检测，输入为真实采集的语音片段及其转写文本，输出为仇恨或非仇恨标签。瓶颈在于大规模人工标注既耗费资源又带来心理负担，而已有仇恨检测半监督研究多集中于文本阈值式伪标签。阈值过滤会丢弃低置信度无标注样本，隐式仇恨又常回避显性冒犯词，需要语义上下文与目标群体判断，仅靠声学或词面难以区分细微差异。

**核心思路与方法架构：** 与最接近的微调基线相比，本文保留端到端预训练语音模型 Wav2Vec2.0-XLSR large 与文本模型 XLM-RoBERTa base 加线性分类器，增量是引入弱增强一致性与强增强伪标签联合训练，并比较三种无标注利用机制。单条样本沿链路处理时，一段原始语音被切分为 5 秒片段并以 1 秒重叠滑动，多数投票得到整段预测，文本侧为对应转写；弱增强只做小扰动，强增强制造更大偏移，模型对弱增强输出高置信度伪标签来监督强增强分支。语音弱增强为翻转与时间掩码，强增强为高斯噪声，文本弱增强为交换与删除，强增强为上下文替换，融合阶段对语音与文本概率取平均，骨干是否冻结论文中未明确说明。

**关键实验与核心代价：** 在 WMHS 测试集上以 F1 分数比较，语音单模态中 All-match 时间掩码有增强条件测试集 F1 分数为 0.851，高于语音微调基线 0.834；文本单模态中有增强条件下 Fix-match 删除与 Full-match 删除测试集 F1 分数同为 0.957，均高于文本微调基线 0.922；语音与文本概率平均决策融合中 Full-match 有增强条件测试集 F1 分数为 0.959，高于文本单模态最优 0.957 与语音单模态最优 0.851。本文未做人工主观 MOS 听感评测，仅用 F1 分数加 30 个样本专家核验，核验中仇恨类正确 5/15，非仇恨类正确 14/15。消融显示单模态无标注增强训练一般优于有标注增强训练，而融合在有增强下更好，删除类信息缺失增强总体优于翻转类扭曲增强，部分配置低于基线形成退化证据。训练与推理的设备型号、耗时、显存、RTF 或时延原文未披露，All-match 语音批大小降为 4，存在计算条件不一致。

**适用边界与深读导览：** 结论成立前提限于波兰语 Banbye、Facebook、YouTube 与 TikTok 关键词采集数据，对隐式与语境依赖仇恨仍然偏保守，更适合作为人工核验前的人机协同预标注而非全自动审核。公式细节与三类损失权重可查阅下方方法概述和架构，完整基线与增强对照数值可查阅下方实验结果表格，复现缺口可查阅下方细节详述与局限。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 波兰语仇恨言论为何缺少可用标注与多模态检测依据

互联网与社交媒体在日常生活中占比持续扩大，仇恨言论这类针对种族、性取向、国籍等不可变特征并可能煽动歧视或暴力的言语攻击随之快速扩散。欧洲监管方已通过数字服务法案透明度数据库等机制要求平台治理违规内容，其中仇恨言论是常见违规类型之一。研究指出，多数群体长期接触仇恨内容会逐渐脱敏并加剧偏见，少数群体则可能出现幸福感下降。对刚入门的研究者而言，首要直觉是检测不仅是关键词匹配，而是语义冒犯性与指向目标的综合判断。

人工审核海量在线内容既耗费资源又带来心理负担，自动内容审核被寄予期望，但缺少大规模人工标注数据始终制约模型精度与误报控制。半监督学习试图以少量标注数据配合大量未标注数据进行训练，先在标注数据上学习再对未标注数据生成伪标签并参与下一轮训练。此前仇恨检测多集中于文本，例如对视频评论做阈值过滤与迭代标注，或引入比例约束、跨模态自编码融合图文表征，也有工作以生成对抗网络合成推文再结合 Fix-match 提升效果。这些路线尚未系统比较 3 类一致性正则策略在语音与文本双模态上的差异。

本文任务可形式化为二分类，输入为一段波兰语语音波形及其对应转写文本，输出为仇恨或非仇恨。标注数据来自华沙多模态仇恨言论数据库，包含 770 个仇恨样本与 763 个非仇恨样本，各约 9 小时并由人类专家标注。未标注数据以相似关键词在 Banbye 平台抓取约 6,900 段视频，经时长过滤、音频抽取与 Whisper 大模型转写并剔除非波兰语后保留 778 个样本约 78 小时。语音线索可能反映语气与情绪色彩，文本线索承载语义与目标指向，而隐晦表达往往避开显性冒犯词，需要结合上下文才能辨别。

论文设定 3 个目标，其一是在上述波兰语语音与文本上评价 Fix-match、Full-match 与 All-match 3 种半监督方法的有效性，其二是比较不同弱增强与强增强组合对标注与未标注数据的影响，其三是抽取少量伪标签请人类专家复核，判断其能否直接用于数据标注。评测以 \(F1\) 为主，训练与测试划分保持类别均衡。理解这一问题框架后，才能看清后续双分支增强与多损失设计为何围绕伪标签质量展开。

### 双分支弱增强与强增强共用预训练语音文本模型的总体流程

底座模型选择多语言预训练结构并各加一层线性分类器。语音侧采用 Wav2Vec2.0-XLSR 大模型，直接从原始波形抽取上下文与语义表征，文本侧采用 XLM-RoBERTa 基础模型，处理转写文本的跨语言语义。两者均在标注数据上微调，语音原始信号先切分为 5 秒片段且重叠 1 秒，最终整段预测由多数投票决定。这种端到端思路替代了传统手工声学与语言学特征，使未标注数据的表征复用成为可能，也为半监督一致性约束提供了统一概率输出接口。

阅读总体流程图时建议沿左侧无标注数据出发，先区分上路弱增强数据与下路强增强数据的走向，再跟踪中部 2 个模型框如何输出类别概率，最后看右侧不同颜色线条汇入哪些损失。浅色分支对应弱增强，深色分支对应强增强，右侧黄色、紫色与绿色分别对应 3 类方法的损失集合。抓住分叉与汇合位置，就能理解伪标签从哪一路产生并监督哪一路。

[![原论文 Figure 1：Diagrammatic representation of the Semi-Supervised Learning methods employed in the present work.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/21cff0de5cfd/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/21cff0de5cfd/figure-1.png)

*论文图 1：无标注数据经弱增强与强增强双路进入模型并汇入三类半监督损失的总体流程（原论文 Figure 1）。*

图中显示左侧无标注数据同时带有语音与文本图标，分叉为上方浅蓝弱增强数据与下方深蓝强增强数据，各自经过模型框后得到两柱条形类别概率。弱增强概率一路经由类别自适应阈值筛选出最高概率类别，另一路将前 K 个高概率类别送入二分类一致性计算，强增强概率则与上述分支共同汇入交叉熵损失、自适应负损失、熵含义损失与二分类一致性损失。弱增强扰动较小而强增强加入每帧噪声等更大扰动，两路预测一致性即为半监督信号来源，决策融合阶段再对语音与文本概率取平均。

完整数据流因此包含两条监督来源，弱增强标注数据提供常规交叉熵监督，未标注数据的弱增强预测经阈值过滤生成伪标签去监督强增强预测。Full-match 与 All-match 在此基础上增加利用全部样本的约束，避免低置信样本被直接丢弃。语音与文本各自独立训练 3 种半监督模型后，选取同方法或跨模态最优组合做决策层概率平均，记为融合与最优二者融合。这一设计把标注稀缺压力转移为对增强强度与阈值策略的选择。

### 三种半监督损失与语音文本增强策略如何分工利用未标注数据

Fix-match 的计算目标是在标注与高置信伪标签上同时最小化交叉熵。弱增强标注样本直接产生监督损失，未标注样本先由弱增强预测取最高类别概率，若超过阈值 \(ϵ = 0.95\) 则将该类别作为伪标签去监督同一样本的强增强预测，权重 \(λ_{fix} = 0.5\) 平衡两项。当最高概率低于阈值时样本不参与该轮无监督损失，这保证了伪标签精度但浪费了低置信样本。极端情况下阈值过高会导致几乎无样本参与，阈值过低则引入大量噪声并经梯度回传污染表征。

Full-match 为利用全部未标注样本，在 Fix-match 之上增加自适应负损失与熵含义损失。方法先以弱增强预测为伪标签计算强增强预测的前 K 准确率，当超过阈值 \(τ\) 时确定 K 值并对类别概率降序排名。自适应负损失压低排名 K 之后的类别概率，使模型更确信前 K 类，熵含义损失则要求排名第 2 至 K 的概率远低于首位且彼此接近，以强化首位确信度。两项系数均取 0.5，与原有损失相加后梯度同时来自高置信交叉熵与全量排序约束，使低置信样本仍能提供负类信息。

All-match 进一步将固定阈值改为类别自适应阈值并增加二分类一致性正则。全局估计用弱增强预测平均置信的指数滑动平均更新，动量 \(m_{τ} = 0.99\) 且初值 \(τ_{0} = 1 / C\)，其中 \(C = 2\) 为类别数，局部估计结合分类器权重向量的二范数比例，对欠拟合类别降低门槛。只有超过对应类别阈值的样本才计算无监督损失。对全部样本另将前 K 高置信类视为候选正类、其余为负类，分别在弱增强与强增强下构造二元分布并计算一致性损失，系数均为 1。该设计试图兼顾类别不均衡与全量利用，梯度同时校正阈值与分布一致性。

增强策略分弱强两档并区分模态。语音弱增强为翻转与时间掩码，前者反转最长 6.25 秒片段，后者将最长 30 k 帧置零，强增强为缩放因子 0.05 的高斯噪声，直接改写每一帧。文本弱增强为相邻词交换与随机删词，强增强为基于 XLM-RoBERTa 上下文嵌入的前 N 个语义近义词替换。直觉是信息删除比形状扭曲更能迫使模型关注缺失鲁棒性，而强增强需足够大以形成有效一致性压力。消融显示标注侧增强可能偏离自然分布，需谨慎选择。

### 语音文本与融合检测在 F1 上的提升幅度与公平性前提

评测协议需先看清公平性前提。数据按 70:15:15 划分为训练、验证与测试且类别均衡，指标为 \(F1\)。优化器为 Adam，学习率 \(3 \times 10^{-5}\)，训练 5 轮，交叉熵为主损失。语音批量为 8 而 All-match 因显存取 4，文本批量为 16。原始语音切分为 5 秒片段且重叠 1 秒并多数投票，损失系数取 0.5 而 All-match 取 1，阈值 0.95 与动量 0.99。批量差异源于显存而非刻意优待，比较时应结合验证与测试双列一起观察，避免单点最优误导。

论文报告的测试 \(F1\) 显示文本整体高于语音，融合高于单模态。基线语音为 0.834 而 All-match 达 0.851，基线文本为 0.922 而 Full-match 达 0.957，融合 Full-match 达 0.959 并超过各自单模态。语音仅凭声学已远超 50% 随机水平，说明韵律与音色确有区分力，但语义缺失限制上限。并非所有半监督组合都胜出，例如语音 Fix-match 翻转无增强测试仅 0.812，语音 Full-match 翻转有增强仅 0.797，文本 Full-match 交换有增强仅 0.886，均低于对应基线，表明增强与方法需匹配模态特性。

为判断伪标签能否直接用于标注，论文以无增强 Full-match 文本模型对 778 个未标注样本生成伪标签与置信度，并随机抽取 15 个仇恨与 15 个非仇恨请标注过 WMHS 的专家复核。下图混淆矩阵纵轴为模型伪标签，横轴为人工标注，格内同时给出计数与行内占比，颜色深浅对应右侧百分比条。阅读时先看对角正确格，再看左下与右上两类错误格的分布不对称性。

[![原论文 Figure 2：Confusion matrix of pseudo-labels against the human annotations.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/21cff0de5cfd/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/21cff0de5cfd/figure-3.png)

*论文图 3：30 个抽检样本上模型伪标签与人工标注对照的混淆矩阵与行内占比（原论文 Figure 2）。*

图中显示模型判为非仇恨的 15 个中有 14 个与人工一致，占比 93.3%，仅 1 个实为仇恨，占比 6.7%，模型判为仇恨的 15 个中仅 5 个与人工一致，占比 33.3%，另有 10 个实为非仇恨，占比 66.7%。合计 30 个中正确 19 个，非仇恨检出近乎全对而仇恨检出仅对三分之一，多数被模型判为仇恨的样本经专家视为非仇恨。这说明高 \(F1\) 仍掩盖了仇恨类的隐晦误判，直接用伪标签扩充标注会引入大量假阳性，需人工复核。

### 标注增强方式与伪标签可信度的消融及人工抽检

标注侧是否做弱增强的消融呈现分化。总体上单模态无增强更优，Full-match 在语音与文本上无增强均不低于有增强，暗示增强扰动可能偏离仇恨与非仇恨之间细微的自然分布。融合后趋势反转，有增强模型因数据复杂度更高而泛化更好。弱增强内部比较中，语音时间掩码多优于翻转，文本删除多优于交换，支持删除类遮挡比扭曲类变换更能提升鲁棒性的解释。但该结论基于单次划分且未报告方差，尚不能断言对所有波兰语子群体成立。

散点图展示上述 30 个抽检样本的置信度与正确性关系，横轴为按置信度排序的样本序号，纵轴为置信度 0.0 至 1.0，灰色虚线为训练阈值 0.95 附近。图例以形状区分真实类别，圆形为仇恨方形为非仇恨，以颜色区分正确性，橙色为正确紫红色为错误。阅读时先定位虚线上下点的数量，再对比高置信区橙色与紫红色点的混杂程度。

[![原论文 Figure 3：Scatter plot of the confidence scores of the generated pseudo-labels.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/21cff0de5cfd/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/21cff0de5cfd/figure-2.png)

*论文图 2：30 个抽检样本按置信度排序的散点分布与训练阈值虚线的对照（原论文 Figure 3）。*

图中显示除最左两个约 0.5 的低置信点外，其余 28 个点均集中在 0.85 至 1.0 区间，其中多数位于虚线之上。紫红色误判点并非只出现在低置信区，在 0.9 至 1.0 的高置信段仍可见多个方形与圆形紫红点，与橙色正确点交错。高置信并不等于高正确，阈值过滤能剔除极低置信样本却无法消除隐晦仇恨带来的系统性误判。这与混淆矩阵中仇恨类低召回相互印证，说明置信度校准仍不足。

基于 \(F1\) 表现，论文选择无增强 Full-match 文本模型生成伪标签以减少数据变异。该模型在有无增强下均居文本前列，兼顾验证与测试稳定性。结合两图可得实践含义，半监督提升了分类器利用未标注数据的能力，但伪标签更适合作为预标注而非最终标注，需经人机协同迭代修正。未来若要改善隐晦仇恨检测，需引入目标群体与语境知识，而非单纯调高阈值或增大增强强度，否则可能进一步牺牲召回。

### 波兰语小样本与高置信误判带来的应用边界与复现前提

假设边界首先来自语言与来源。全部实验为波兰语，标注来自 Facebook、YouTube、TikTok 与 Banbye 的关键词定向抓取，未标注仅来自 Banbye 在 2023 年 9 月至 11 月的抓取且过滤为最长 15 分钟，转写依赖 Whisper 大模型并剔除非波兰语内容。Banbye 明确不删除仇恨内容，其分布与主流平台不同，来源多样性与质量波动可能影响依赖全量样本的方法，这也是 All-match 在文本与融合上未延续语音优势的可能原因之一。该结论不宜直接外推至其他语种或平台。

未验证的部署条件较多。划分仅为单次 70:15:15 且未报告标准差或置信区间，All-match 语音批量减半带来公平性细节，超参如 0.95 阈值与 0.99 动量未做敏感性分析。语音分段投票与文本概率平均的融合未比较特征层融合，延迟、吞吐与显存开销原文未披露，流式前瞻与实时审核能力未经检验。30 个抽检样本量过小且按伪标签均衡抽取而非按自然先验抽取，无法估计真实线上误报率。

伦理与代价需与技术结论并读。混淆矩阵显示假阳性 10 个而假阴性仅 1 个，论文讨论指出漏检仇恨的代价高于误拦非仇恨，因为前者使举报者已暴露于伤害而后者通常可申诉复核。当前模型对非仇恨更可靠，某种程度上偏向少冤枉无害表达而放过部分仇恨，这与内容治理的价值权衡直接相关。标注与训练接触仇恨内容存在心理风险，需在受控环境、定时休息与支持机制下进行，模型亦有被滥用于定位弱势群体的风险，不宜脱离伦理审查使用。

复现核对需区分三件事。代码与微调权重原文未提供下载，本次也未确认公开可用，不能视为可直接运行，数据方面标注与未标注均称可按申请获取，但未给出公开链接与许可细节。可复用的是公开底座即 Wav2Vec2.0-XLSR 大模型、XLM-RoBERTa 基础模型与 Whisper 大模型及论文记载的超参与增强参数。工程选型上，若只有文本转写且追求精度可优先文本 Full-match，若需兼顾语音线索则采用语音 All-match 与文本 Full-match 的概率平均融合，但上线前必须保留人工复核并重点补测隐晦仇恨与方言变体。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率与帧率原文未披露，语音切分为 5 秒片段且重叠 1 秒并多数投票，弱增强含翻转与时间掩码强增强为高斯噪声，文本含交换删除与上下文替换
- **训练与评测数据**：有标注 WMHS 波兰语 770 个仇恨与 763 个非仇恨各约 9 小时，无标注 Banbye 约 78 小时 778 个样本，划分按 70:15:15 且类别均衡
- **算力与训练耗时**：原文未披露训练硬件型号数量与训练耗时，推理硬件与显存占用原文未披露
- **核心超参数与配置**：Adam 学习率 3×10−5 训练 5 轮，语音批量 8 而 All-match 为 4 文本批量 16，阈值 0.95 系数 0.5 与 1 动量 0.99
- **推理速度与部署开销**：语音分段多数投票与语音文本概率平均的决策融合，延迟吞吐与参数量原文未披露
- **开源产物与协议状态**：原文未提供代码与权重下载，两套数据称可按申请获取，本次未确认公开可用
- **附录与补充材料要点**：原文未设附录，伦理声明讨论标注心理风险与误用风险，致谢说明德波双方资助项目

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.6/10** | 创新 5.7/10 | 技术严谨 6.4/10 | 实验充分 6.3/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10
- 排名：后50% | 文档类型：应用研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.806`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.806/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.806.pdf)
- DOI：`10.18653/v1/2026.lrec-1.806`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：融合Full-match有增强测试集F1达0.959超越文本单模态最优0.957与语音最优0.851对照完整。

- 核心优势：三类半监督损失与弱强增强链路及5秒切片多数投票融合流程给出完整可核对定义。

- 主要短板：All-match语音批大小降为4与其他语音批8条件不一致且仅单次70:15:15划分比较。

- 主要短板：σ取0.99未交代公式使用位置且Best2组合构造均未明确说明，关键符号定义缺失。

- 主要短板：文本结果依赖Whisper large转写却未评估转写质量，无标注仅778例难称大规模。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
