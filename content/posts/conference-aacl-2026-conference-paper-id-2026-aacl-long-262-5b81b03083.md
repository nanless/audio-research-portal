---
title: "Encoded but Not Express: Probing Subtle Speech-Conditioned Emotion in Large Audio Language Models"
date: 2026-11-28
draft: false
description: "本文针对细粒度语音情感在歧义下行为下降原因不明的难题，用最小对扰动加多标签几何与残差融合检验两个开源模型与一个闭源对照，发现簇内选择与开放生成明显变弱而质心位移仍超出随机基线，但增益微弱且依赖条件与种子。"
tags: ["表示探测", "音频大模型", "模型评估", "语音情感识别"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音情感是未编码还是未用好：受控扰动与表征几何的联合检验"
paper_digest_original_title: "Encoded but Not Express: Probing Subtle Speech-Conditioned Emotion in Large Audio Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.262"
paper_digest_workbench_source_sha256: "b1bee89210de15766b72ad51fca595e2ad69aacb0d6ef16e6f0618c260787225"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.aacl-long.262/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.aacl-long.262.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "本文针对细粒度语音情感在歧义下行为下降原因不明的难题，用最小对扰动加多标签几何与残差融合检验两个开源模型与一个闭源对照，发现簇内选择与开放生成明显变弱而质心位移仍超出随机基线，但增益微弱且依赖条件与种子。"
paper_digest_reader_sections: [{"heading":"细粒度语音情感为何难以从行为准确率直接判断编码缺失","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段评估框架如何隔离词汇并衔接行为与表征","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"受控最小对扰动怎样分离声学传递与词汇语义","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"质心几何与残差融合如何检验内部情感组织","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"行为辨别在语义相近候选中下降而几何结构仍部分保留","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态对照与跨数据集对齐检验情感组织的稳健性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"表征与利用之间的差距意味着何种部署边界与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Jingxi Liang"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Pengze Guo"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau","School of Computer Science, Central China Normal University"],"name":"Zhiwen Xie"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Qifeng Wang"},{"affiliations":["School of Data Science and Information Engineering"],"name":"Yujia Huo"},{"affiliations":["NLP2CT Lab, Department of Artificial Intelligence, University of Macau"],"name":"Derek F. Wong"}]
paper_digest_abstract_sha256: "503db5053e64d70ed4d4f008867cd3d9bf7aec64b8e8bbc6d94b7d22c951a1ce"
paper_digest_sidecars: {"citation.bib":{"sha256":"bc0fefef7009c3a80099b9cd5861dd02e7e7cb91e671ffc3079a9b0a1a99ab42","url":"/audio-research-portal/client/papers/2026-11-28/conference-5b81b03083893a25a955a074/citation.bib"},"citation.json":{"sha256":"62829e4338571cdcb00284f95977e542711388cb5848144629575bad72c2c013","url":"/audio-research-portal/client/papers/2026-11-28/conference-5b81b03083893a25a955a074/citation.json"},"citation.ris":{"sha256":"d3b20773d5514914c64e9e4abc70692b2707b66cf9f7878c453b1260be9c7b76","url":"/audio-research-portal/client/papers/2026-11-28/conference-5b81b03083893a25a955a074/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8dda010c71e04a87362c6c6db66408683521c498ba83f09ab9f7983cbbabc04d","url":"/audio-research-portal/client/papers/2026-11-28/conference-5b81b03083893a25a955a074/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.262"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.aacl-long.262"
paper_digest_conference_doi: "10.18653/v1/2026.aacl-long.262"
paper_digest_conference_record_url: "https://aclanthology.org/2026.aacl-long.262/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.aacl-long.262.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c62eca400bf3162470fb2691a6482998208f62b8b43840abc5ce11371a567f48"
paper_digest_api_reader_plan_sha256: "374f1c7db91dd45466e0d9006db493113b9abbfa0dae81ee0d6d7c15e5c70b70"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "50d2772973b6f9ac7932fe80e309a79c00b44b8f5588995ae77668ad258e62cd"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f27cde88f0ec1c42baf30dce929f6210dea9b1bfc3c875fc76f4c39497389f72"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "04225f51e490ab6d3ba60152a43a5f18ce0fe0a06495a51210c7caac8edd9d4a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0d4be73208bf53d416208a8e08c1749a65d4ee68cf165d972b30df7a53ccf1ad"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "表示探测"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语音情感是未编码还是未用好：受控扰动与表征几何的联合检验

> 英文题目：*Encoded but Not Express: Probing Subtle Speech-Conditioned Emotion in Large Audio Language Models*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.262`
> DOI：`10.18653/v1/2026.aacl-long.262`
> Track：AACL 2026 Long




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.262/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.262.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.6/10 | 技术严谨 8.1/10 | 实验充分 6.3/10 | 清晰度 7.1/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 3.0/10

排名：前50% | 文档类型：模型报告

## 👥 作者与机构

- Jingxi Liang：NLP2CT Lab, Department of Artificial Intelligence, University of Macau
- Pengze Guo：NLP2CT Lab, Department of Artificial Intelligence, University of Macau
- Zhiwen Xie：NLP2CT Lab, Department of Artificial Intelligence, University of Macau；School of Computer Science, Central China Normal University
- Qifeng Wang：NLP2CT Lab, Department of Artificial Intelligence, University of Macau
- Yujia Huo：School of Data Science and Information Engineering
- Derek F. Wong：NLP2CT Lab, Department of Artificial Intelligence, University of Macau

## 📌 核心摘要

**问题与瓶颈：** 研究对象为同时携带词汇语义与韵律、停顿、笑声等副语言线索的语音输入，以及 28 类 GoEmotions 细粒度标签到 7 类粗粒度类别的映射输出，任务是在语义纠缠与标注歧义下判断语音条件情绪。以往工作或只报告粗粒度表演情绪准确率，或笼统指出声学信息在语言模型深层衰减，未能区分是完全未编码、编码微弱，还是已编码但下游利用不稳定。语义相近标签在语言与发声上高度重叠，单标签多数投票又会抹除歧义，使常规评测难以对语音贡献做因果归因。

**核心思路与方法架构：** 与仅测准确率的基线相比，增量在于保留多标签歧义并组合扰动敏感性、歧义感知诱发与表征几何三路证据。以 CREMA-D 中等强度语句为例，保持说话人与文本不变，仅将其替换为高强度或低强度版本，或在合成中性基线上插入咳嗽、笑声与叹息等线索，再送入冻结的 Qwen2-Audio 与 Audio-Flamingo-3 提取音频编码器、投影层与语言模型层表征，全程为离线冻结推理而不微调大模型。行为侧比较中性与扰动下的置信度与准确率，表征侧用轻量线性探针、留一最近质心匹配与 L2 位移及余弦对齐刻画组织，最后以残差形式回灌投影后语音特征并训练 28 输出探针，以检验互补信息是否可利用。

**关键实验与核心代价：** 在 EMOS 音频 3 选 1 条件下，Qwen2-Audio 的同簇 SC-MCQ 准确率为 0.507，低于跨簇 CC-MCQ 的 0.601，Audio-Flamingo-3 为 0.464，低于 0.621，说明语义相近候选明显更难，而文本单模态与音频文本双模态未呈现一致增益。在 LM2 层留一质心分离中，基础情绪 Qwen2-Audio 为 0.448，Audio-Flamingo-3 为 0.838，均高于随机基线，但 Qwen2-Audio 的细粒度簇内 0.278 与跨簇 0.293 未过名义 0.05 阈值。方法代价极低而增益微弱：回灌探针仅为单层线性层，在 3730 / 786 / 778 划分上以 Adam 学习率 0.001、批量 64 训练 10 个轮次并重复 5 个种子，LM2 联合表征与纯语音表征余弦相似度高达 0.9993 与 0.9997，残差回灌在 α = 0.20 时平均 Macro-F1 仅提升 0.0170 与 0.0129，且五种子 Wilcoxon 检验未达显著，表明增益微弱且不稳定，显著性结论另依赖 19999 次符号翻转与 9999 次自助重抽样检验。

**适用边界与深读导览：** 结论仅适用于受评的 2 个开源模型与 Gemini 的对照行为，以及 CREMA-D 表演性语音与 EMOS 中英短话语子集，不覆盖自发对话与未测架构。几何探针刻画组织性而非因果机制，合成线索可能带入系统伪影，跨表目标与候选采样不完全配对故模态比较仅作描述性。欲复核 Holm 校正、置换检验与重抽样区间，可查阅正文第 3 节与附录 F、H 和 I 的协议与表 15 至表 19。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/NLP2CT/Ene> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 细粒度语音情感为何难以从行为准确率直接判断编码缺失

大型音频语言模型通常把语音编码器与大语言模型拼接，再经过投影与指令调优，用于对话与情感理解。自然交流中情感常藏在语调强弱、停顿迟疑、语速节奏等副语言线索里，有时甚至修正字面语义。本文把输入定义为发音内容相同但传递方式不同的语音，输出定义为 28 个细粒度标签中的选择，允许多人标注并存。行为上选错一个标签，并不等于内部完全没有编码，需要区分编码缺失、编码微弱与已编码但未能稳健利用。

#### 副语言线索与待解差距

已有路线多在粗粒度表演情感上评测，语音输入相比纯文本有时提升情感任务表现。另一些探测发现声学信息在语言模型深层逐渐减弱，传递属性在下游推理中利用不稳定。关键难点在于一般声学衰减并不等同于情感结构消失，粗分类准确无法回答细粒度歧义下的组织程度。已有评测也较少在语义相近候选中施加歧义压力，导致行为下降的原因难以归因。本文因此把问题聚焦为在词汇受控与语义纠缠两种条件下同时检验行为与表征。

为隔离传递与词汇，作者构造最小对扰动，保持说话人与文本不变，只改变强度或插入咳嗽、笑声、叹息等线索。自发对话无法分离词汇选择与情感状态，必须用受控扰动实现因果归因。细粒度评测则使用自然纠缠样本，语音、词汇与语境共同贡献情感含义。样本按标注构成分为基础情感、混合微妙情感与纯微妙情感，评测候选再按语义亲疏分为簇内与跨簇，用以调节歧义强度。

#### 三阶段检验的衔接分工

核心假设是表征与利用之间存在差距，即隐藏状态保留部分情感组织，但下游行为在歧义下不稳定。检验范围限定为两个开源系统与一个闭源对照，不做任务专用情感微调。两个开源系统覆盖不同语言基座与音频融合设计，闭源系统只做行为对照。结论的成立前提是受控词表、固定提示与多标签保留策略，离开这些前提不宜直接推广到自发交互。

三阶段检验分工明确。第一阶段先在词汇受控的最小对上检验敏感性，受控部分包含 420 组强度对比与 496 组线索对比，观察预测置信与准确率变化，并用轻量探测比较各层隐藏状态的偏移，确认传递变化是否进入表征。第二阶段转入自然纠缠样本，细粒度部分使用约 5,200 个样本的多模态子集并保留多标签，在开放式、细粒度与限定多选中比较簇内与跨簇难度，并对照纯语音、纯文本与两者结合的输入形式，考察语音贡献是否稳定。第三阶段再回到表征内部，用质心位移与留一质心匹配刻画细粒度结构的组织程度，并以残差方式回接投影后的语音表征，检验补充信息能否带来稳定的识别增益。

### 三阶段评估框架如何隔离词汇并衔接行为与表征

框架分为 3 段，第一段检验受控语音敏感性，观察强度与副语言线索是否系统改变行为与表征。第二段在歧义感知的细粒度诱发下比较不同提示与模态，第三段用几何与残差融合检验内部组织。评测对象为 Qwen2-Audio-Instruct 与 Audio-Flamingo-3，另以 Gemini-2.5-flash 作闭源行为对照。数据上受控部分用 CREMA-D，自然纠缠部分用 EMOS 子集，两者分工不同，前者重因果，后者重现实歧义。

下图为全文流程总览，建议按从左到右阅读三栏。先看左侧最小对扰动的强度与线索插入，再看中间簇内与跨簇候选及 3 种模态设置，最后看右侧质心几何与信息再融合。注意箭头指向的先后关系，以及下方行为与表征度量的对应位置，颜色区分 3 个阶段，图标区分波形与散点质心。

[![原论文 Figure 1：Overview of our evaluation framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2da1d2848a76/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2da1d2848a76/figure-1.png)

*论文图 1：三阶段评估总览，左为最小对扰动，中为歧义感知评测，右为几何与再融合（原论文 Figure 1）。*

左栏固定说话人与文本，比较低、中、高强度与暂停、笑声、叹息等插入，度量准确率、置信度、熵与探针偏移。中栏基于 GoEmotions 标签构造簇内语义相近与跨簇语义疏远候选，对比纯文本、纯语音与图文联合提示，统计选择题准确率、多样性与分布外比例。右栏计算单标签质心到多标签质心的位移、最近质心可分性与方向对齐，并用残差方式补回投影语音特征，检验可恢复信息，3 段前后衔接。

数据流上受控清单共 990 个比较，其中强度 420 个、线索 496 个为主实验，另有 74 个 pilot 不计入主分析。EMOS 清理后保留 5,294 条，中英分别为 2,796 条与 2,498 条，提示实验固定取 1,000 条。表征分析集中在第二语言层，探针与几何使用同一提示抽取状态，以保持条件一致。原文未披露采样率、帧长与特征维度，端到端张量形状无法完整还原，只能交代层级与样本流向。

### 受控最小对扰动怎样分离声学传递与词汇语义

强度任务只用原始 CREMA-D 录音，与合成流程无关。候选池覆盖 91 名说话人、5 种非中性情感各 91 个中等强度锚点，可配对为 910 个中等到高或低的比较。固定清单保留 420 个比较，每种情感各 42 个高与 42 个低方向，共用 319 个不同中等强度锚点。全部条目使用同一词项代码，从词汇上最大程度锁死内容，只留下强度差异，分布覆盖全部说话人。

线索任务用 CozyVoice3 按默认设置合成，先以中性指令生成中性基线，再插入咳嗽、强调、笑声、叹息或改变响度语速，共 8 种已分析条件。候选池有 500 条通过人工筛查的中性基线，可配对 1,536 个比较，固定保留每条件 62 个共 496 个，涉及 185 个不同中性锚点与 16 个说话人身份。两阶段人工核验要求基线保持平静描述性，操纵版保留词表与中性风格并清晰实现目标线索。

行为侧统计预测置信度、熵、准确率变化与情感翻转率，表征侧逐层抽取音频编码器、投影器与语言模型状态训练轻量探针。探针训练另用 1,000 条 CREMA-D 样本，同一探针同时用于基线与扰动表示，避免分别拟合带来的偏差。重复推理基线余弦距离多在 10 的负 9 次方至 10 的负 4 次方量级，而扰动引起偏移多在 10 的负 3 次方至 10 的负 2 次方，投影器处可达约 5×10 的负 2 次方，说明偏移并非纯随机波动。

提示模板统一要求返回 JSON 标签与 0.0 至 1.0 置信度，敏感性用中性与情感二选，强度用中性加目标与相关情感三选，细粒度用目标加干扰加中性三选。解码温度设为 0，位移均相对匹配提示条件计算。目标从多人标注中均匀抽样，不按人数加权，不同提示与模态轮次独立抽样，因此跨条件准确率是描述性比较，而非严格配对的模态增益估计，配对结论只限共享样本与目标的子集。

### 质心几何与残差融合如何检验内部情感组织

对每个情感条件计算隐藏表示均值作为质心，位移定义为两质心欧氏距离。单标签基线到包含该基线加新增情感的多标签条件的位移若系统偏大，说明附加标注对应表征重组而非塌缩。随机基线把情感标签整体打乱重算距离，重复 100 次形成零分布。最近质心分类采用留一方式，排除自身后按余弦距离指派最近粗类别，基础集用 649 个样本，簇内与跨簇各用 800 个样本，类别不足时该次预测记为不可用。

方向分析先对表示做归一化，再计算中等到高或低的强度位移向量，与 EMOS 粗到细参考方向求余弦对齐。每条件 42 个说话人配对的过渡各得一个平均分，方向集按情感映射，如愤怒对应恼怒与不赞成，恐惧对应紧张等。检验用说话人层面的符号翻转，19,999 次模拟，10 个高低配对差与 20 个对零检验组成 30 个检验族，统一做 Holm 校正。区间用 9,999 次整说话人自助得到逐点百分位区间。

模态对照对同一 1,000 条语音分别抽取纯语音、纯文本与图文联合表示，计算两两余弦相似度。重点看第二语言层的联合表示是否接近纯语音而远离纯文本，以判断几何是否主要由语音通路决定。逐层曲线作为描述性对照，说明单独提供文本在该层引入的变化很小。但语音本身携带词汇，控制只能说明输入通路主导，不能分离传递与词汇语义各自对聚类的贡献，需结合词汇受控扰动理解。

残差融合把语言表示与标准化后的投影语音表示按权重相加，权重记为 α，检验互补信息能否被简单加回。探针为单层 28 输出线性头，以归一化人工支持度为软目标，用二元交叉熵训练。固定划分 3,730 条训练、786 条验证与 778 条测试，随机种子 42 至 46 重复 5 次，学习率 0.001，批大小 64，训练 10 轮。插值强度覆盖 0 至 0.20，阈值在 0.05 至 0.90 间按验证集 Macro-F1 选取，测试集只用一次。

### 行为辨别在语义相近候选中下降而几何结构仍部分保留

总体上受控扰动产生可测的行为与表征偏移，风格类扰动大于聚合后的强度扰动，高强度比较低强度更易被正确分类。但把候选限制为语义相近时行为辨别明显变弱，而几何位移与可分性仍显示非随机组织。以下先看提示与候选的影响，再看热图位移与最近质心结果，所有准确率均为三选，随机猜测为 0.333。

#### 提示形式与候选语义距离决定行为上限

下表比较 1,000 条对齐样本上 3 种提示形式的准确率与有效标签率，重点看跨簇与簇内选择题的差距，以及开放式生成的有效率损失。阅读时先对照同一模型内跨簇与簇内两行，再比较开放式与选择题，并注意有效率分母均为全部样本，无效输出计为错误。

| Model | Prompt Type | Accuracy | Valid Rate |
| --- | --- | --- | --- |
| Qwen | CC-MCQ | 0.622 | 0.994 |
| Qwen | SC-MCQ | 0.540 | 0.994 |
| Qwen | Open-ended | 0.063 | 0.381 |
| Flamingo | CC-MCQ | 0.651 | 0.993 |
| Flamingo | SC-MCQ | 0.537 | 0.994 |
| Flamingo | Open-ended | 0.203 | 0.680 |

Qwen 在跨簇下准确率为 0.622，簇内为 0.540，Flamingo 对应为 0.651 与 0.537，语义相近候选更难。开放式准确率骤降至 0.063 与 0.203，有效率仅 0.381 与 0.680，说明开放生成同时损失标签依从与选择。有效率接近 0.994 的选择题仍保留差距，表明困难主要来自近义辨别而非格式失效。纯微妙子集在跨簇下反而较高，提示标签构成与候选距离是两类不同歧义。

下图为 2 模型从单标签基线到多标签条件的欧氏位移热图，行是基线情感，列是新增情感，对角留白。建议先比较整体颜色深浅与随机基线，再看困惑、惊奇等行的较大位移，注意两侧色标量级不同，不可直接跨模型比较绝对数值，单格只作描述。

[![原论文 Figure 5：L2 centroid displacement for Qwen2-Audio (left) and Audio-Flamingo-3 (right), from single-label…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2da1d2848a76/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2da1d2848a76/figure-5.png)

*论文图 5：单标签到多标签质心欧氏位移热图，两模型色标独立，整体均值超出随机基线（原论文 Figure 5）。*

Qwen 平均位移为 1.985，随机基线均值 0.972，Flamingo 平均 12.064，基线 3.979，全局均值在置换检验下均达到 p 为 0.0099。但单格均为描述性，如惊奇加愤怒在 Flamingo 达 28.16，而 Qwen 同格仅 2.25。色标按模型独立归一，绝对值差异反映隐藏状态尺度不同。结论限于整体位移超出随机水平，不支持逐格显著性判断，也不支持跨模型量级比较。

#### 粗粒度可分性强而细粒度可分性弱

下表为第二语言层留一最近质心可分性，括号内为随机标签基线均值。重点比较同一模型内基础与微妙簇内、跨簇三列，并把观测值与括号基线对照。样本量为基础 649 条，簇内与跨簇各 800 条，置信区间与置换 p 值见原文附表，此处只看点估计相对关系。

| Model | Basic | Intra | Cross |
| --- | --- | --- | --- |
| Qwen2 | 0.448 (0.065) | 0.278 (0.102) | 0.293 (0.170) |
| AF3 | 0.838 (0.059) | 0.359 (0.096) | 0.351 (0.173) |

Qwen 基础可分性为 0.448，基线 0.065，簇内 0.278 对 0.102，跨簇 0.293 对 0.170。Flamingo 基础达 0.838 对 0.059，簇内 0.359 对 0.096，跨簇 0.351 对 0.173。基础明显高于微妙，符合歧义下几何分离减弱。名义 0.05 下 Flamingo 3 条件与 Qwen 基础通过置换检验，Qwen 微妙两条件 p 为 0.0594 与 0.1089 未达阈值，证据强度因模型与条件而异。Flamingo 点估计更高只作描述性对照，未做模型间直接检验。

### 模态对照与跨数据集对齐检验情感组织的稳健性

为排除几何主要由文本决定，并检验强度方向是否指向细粒度参考方向，作者补充模态相似度、跨数据集方向对齐与残差融合。另以闭源模型做行为对照，观察文本主导是否超出开源系统。这些分析多为描述性或小样本推断，共同限定主结论的稳健边界，统计结论只附着于受检量与条件。

#### 模态对照显示联合表征仍由语音主导

下表为 1,000 条匹配语音在第二语言层的模态间余弦相似度，列为语音与文本、语音与图文联合、文本与图文联合 3 对。重点看中间列是否接近 1，再看两侧列的相对大小，以判断单独提供文本是否改变联合表示。该层是几何分析的主层，数值直接关系到语音条件解释的可信度。

| Model | S–T | S–(S+T) | T–(S+T) |
| --- | --- | --- | --- |
| Qwen2 | 0.3984 | 0.9993 | 0.4291 |
| AF3 | 0.4947 | 0.9997 | 0.5074 |

Qwen 语音与图文联合相似度为 0.9993，文本与图文联合为 0.4291，语音与文本仅 0.3984。Flamingo 对应为 0.9997、0.5074 与 0.4947。联合表示几乎等同于纯语音，远离纯文本，说明该层主要由语音通路决定。但语音本身包含词汇信息，控制不能分离传递与词汇语义，匹配扰动下的词汇受控证据仍需结合强度实验理解，层间轨迹见原文附图。

#### 方向对齐与残差融合提供有限但一致的补充证据

下图为 CREMA-D 强度位移与 EMOS 粗到细方向的余弦对齐，每组 42 个说话人配对的平均。橙为中等到高，蓝为中等到低，正负表示方向异同而非距离远近。建议先看愤怒与恐惧两组蓝正橙负的反对称，再看 Qwen 整体幅度小于 Flamingo，其余情绪幅度接近零。

[![原论文 Figure 6：Mean cosine alignment of CREMA-D intensity shifts with EMOS coarse-to-subtle directions at LM2.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2da1d2848a76/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2da1d2848a76/figure-6.png)

*论文图 6：强度位移与粗到细参考方向的余弦对齐，蓝为降强度，橙为升强度（原论文 Figure 6）。*

经 Holm 校正后 5 个对零检验保留，包含 2 模型愤怒中等到低正向对齐与恐惧中等到高负向对齐，以及 Qwen 愉悦中等到低正向对齐。4 个高低配对差保留，且均为中等到低对齐更高。Qwen 幅度多在 0.02 左右，Flamingo 愤怒低方向达 0.2077，恐惧高方向为负 0.1876。其余 20 余条件未获校正显著，结论限于情绪与模型相关的结构对应，而非普遍对齐，推断以校正后 p 为准。

下表为第二语言层残差融合 5 个随机种子的 Macro-F1 变化均值与样本标准差，检验集 778 条。重点比较权重 0.10 与 0.20 两行，并注意双侧符号秩检验 p 值与区间是否一致。基线为不融合时的同一探针，变化为配对差值，阈值按验证集选取，区间与检验针对不同变异来源。

| Model | α | ∆Macro-F1 | p |
| --- | --- | --- | --- |
| Qwen2 | 0.10 | +0.0057 ± 0.0025 | 0.0625 |
|  | 0.20 | +0.0170 ± 0.0028 | 0.0625 |
| AF3 | 0.10 | +0.0001 ± 0.0052 | 1.0000 |
|  | 0.20 | +0.0129 ± 0.0168 | 0.1875 |

权重 0.20 时 Qwen 平均提升 0.0170，标准差 0.0028，5 个种子区间均在零上，但 p 为 0.0625 未达 0.05。Flamingo 平均提升 0.0129，标准差 0.0168，p 为 0.1875，种子间波动更大。权重 0.10 时提升更小，Qwen 为 0.0057，Flamingo 接近 0。结果提示投影语音特征含少量互补信息，但简单相加增益有限且依赖层、权重与种子，不宜夸大为稳定改进。

下表为 Gemini 在簇内三选下的模态比较，含总体与纯微妙两列，随机猜测为 0.333。重点看纯语音是否低于纯文本，以及图文联合是否带来一致增益，注意目标在不同轮次独立抽样，跨行比较为描述性，温度为 0。

| Model | Setting | Overall | Pure subtle |
| --- | --- | --- | --- |
| Gemini | SC-MCQ(Audio) | 0.476 | 0.457 |
| Gemini | SC-MCQ(Text) | 0.577 | 0.500 |
| Gemini | SC-MCQ(Audio+Text) | 0.574 | 0.500 |
| Chance | 3-way | 0.333 | 0.333 |

Gemini 纯语音总体为 0.476，纯文本为 0.577，图文联合为 0.574，纯微妙对应为 0.457、0.500 与 0.500，均高于随机猜测。文本条件最强，联合未超越纯文本，与开源系统未见一致音频增益的判断相呼应。线索操纵带来最大偏移，准确率增加 0.214，置信度增加 0.126，低强度则分别下降 0.057 与 0.054。结果为描述性，未做配对显著性检验。

### 表征与利用之间的差距意味着何种部署边界与复现前提

综合来看受控传递变化系统影响行为与隐藏表示，几何上多标签位移超出随机，基础可分性最强。但簇内近义辨别准确率明显低于跨簇，开放生成有效率更低，残差融合增益微弱且未达显著阈值。作者据此提出编码但未充分表达的判断，即细粒度结构部分保留，但下游在歧义下利用不一致，行为下降不等于完全忽略语音线索。

边界首先来自数据，CREMA-D 为表演录音，同一词项利于控制却难代表自发交互。EMOS 保留多标签与 28 标签体系，但近义标签在语义与发音上本就重叠，池化可能丢弃时序韵律。提示措辞未系统扫描，几何探针只刻画组织，探针可分不等于人类理解一致。方向对齐与层内对照限定在第二语言层，跨层推广需更多对照，合成线索也残留条件伪影风险。

复现需注意清单固定为 990 个比较，主分析用 916 个，强度与线索子集分别平衡。EMOS 清理后 5,294 条，提示用 1,000 条子集，几何用 649 条与 800 条子集，融合用 3,730 条、786 条与 778 条划分，随机种子 42 至 46。推断分族校正，位移与可分性用置换，方向用符号翻转，融合用自助区间加符号秩检验，行为曲线与模态相似度为描述性。论文给出项目链接，本次检查显示可达，但原文未明确代码权重许可与可运行范围。

选型上若候选语义疏远且强度较高，语音线索可提供可测帮助。若候选为簇内近义或需开放生成，不宜直接依赖模型单次选择，应保留多人标注式的多解释输出，并结合文本与人工核验。复现与部署应固定提示模板、温度与目标抽样方式，同时报告有效标签率与置信区间，避免把描述性跨条件差距误读为配对模态增益。本研究无人工听测，结论依赖行为准确率与几何度量，工程落地前需补充真实场景验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与量化位深等采集参数以及帧长步长等前端配置，无新增大模型训练阶段，仅训练轻量探针头，端到端张量形状与声学特征维度无法还原。
- **训练与评测数据**：受控部分用 CREMA-D，固定清单 990 个比较，主分析 916 个，含强度 420 个与线索 496 个，另有 74 个先导比较未纳入主分析；强度部分覆盖 5 种粗粒度情绪各 42 个高中强度与 42 个低中强度比较，自然部分用 EMOS 清理后 5,294 条，含英文 2,796 条与中文 2,498 条，提示实验固定 1,000 条，几何用 649 条基础与各 800 条簇内跨簇对照，模态对照用 1,000 条配对话语，融合划分 3,730 条训练与 786 条验证及 778 条测试，另有 1,000 条 CREMA-D 参考集用于探针训练与质心估计。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，轻量探针训练与推理所用计算设备配置未说明；开闭源模型解码温度均为 0，闭源对照经官方接口调用 Gemini-2.5-flash，调用时使用当时最新可用版本并将解码温度设为 0，基线波动用 3 次重复推理估计。
- **核心超参数与配置**：探针为单层线性头并输出 28 个标签，对数几率上用二元交叉熵并以标注支持比例作软目标，优化器为 Adam，学习率 0.001，批大小 64，训练 10 轮，随机种子 42 至 46，插值权重 0 至 0.20，判定阈值 0.05 至 0.90 按验证集 Macro-F1 选取最优检查点；方向检验用 19,999 次符号翻转与 9,999 次自助，置换 100 次，解码温度为 0，重采样种子为 20261002。
- **推理速度与部署开销**：原文未披露延迟吞吐显存与实时系数等部署成本，残差融合在权重 0.20 时 Qwen2-Audio 平均 Macro-F1 提升 0.0170 而 Audio-Flamingo-3 提升 0.0129 但种子间存在波动，闭源解码温度为 0，实际部署成本无法估计。
- **开源产物与协议状态**：论文正文给出项目链接，本次检查显示该链接可达，但原文未明确说明代码权重数据许可与可运行范围，附录提供目标解析审计与划分细节，需按原许可使用受限语音，合成部分使用 CozyVoice3 默认配置并经人工筛查。
- **附录与补充材料要点**：附录覆盖数据集清理与标签映射及 7 类粗粒度对应关系，扰动清单平衡与 8 种线索条件及强度方向划分，提示模板与目标采样解析，多次重复基线波动，模态分层相似度与 LM2 层对照，层内质心对照与 20 项校正检验，方向对齐完整检验与配对对照，五种子融合稳健性与覆盖范围说明，明确区分推断性检验与描述性比较。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 6.6/10 | 技术严谨 8.1/10 | 实验充分 6.3/10 | 清晰度 7.1/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 3.0/10
- 排名：前50% | 文档类型：模型报告
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.262`
- 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.262/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.262.pdf)
- DOI：`10.18653/v1/2026.aacl-long.262`
- Track：AACL 2026 Long

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：保持说话人与文本不变的词汇控制最小对扰动与匹配提示对照，因果归因基础扎实。

- 核心优势：经Holm校正的30检验对齐分析与19999次符号翻转及9999次自助区间，统计流程透明且保留阴性结果。

- 主要短板：合成中性与线索对可能引入条件相关合成伪影且未设非情绪合成扰动对照，控制存在缺口。

- 主要短板：Qwen2-Audio细粒度簇内分离与残差回灌增益均未达显著且种子不稳定，关键增益证据微弱。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
