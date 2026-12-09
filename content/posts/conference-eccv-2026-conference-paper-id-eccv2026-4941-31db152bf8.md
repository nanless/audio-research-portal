---
title: "Conversational Human Audio-visual Talking Dialogue Generation"
date: 2026-11-29
draft: false
description: "针对真实双人互动数据采集昂贵且现有方法依赖预设音频文本或单侧反应的问题，CHAT 以文本对话生成加互动音频精修加互动面部精修从单个提示合成双人音视频，并在 1,000 个样本评测与 60 人主观评测中取得同步与互动指标最优，代价是多模型级联推理缓慢且视觉质量部分指标仅列第二。"
tags: ["数据集", "扩散模型", "音视频生成", "语音合成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单文本提示生成双人互动音视频对话的 CHAT 框架解读"
paper_digest_original_title: "Conversational Human Audio-visual Talking Dialogue Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4941"
paper_digest_workbench_source_sha256: "0e1bf2ea660812ae4719d8a9046e1e0f5f26b2b1cd084b729fc1da9ddd6a451e"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4941"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8120.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对真实双人互动数据采集昂贵且现有方法依赖预设音频文本或单侧反应的问题，CHAT 以文本对话生成加互动音频精修加互动面部精修从单个提示合成双人音视频，并在 1,000 个样本评测与 60 人主观评测中取得同步与互动指标最优，代价是多模型级联推理缓慢且视觉质量部分指标仅列第二。"
paper_digest_reader_sections: [{"heading":"双人互动数据稀缺与四类旧路线难以兼顾言语非言语互动","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CHAT 以三模块级联从单提示组装双人音视频对话","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"互动音频精修与多尺度面部响应精修如何实现相互回应","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"千样本评测与 60 人听测显示同步互动最优但两项第二","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成 50,000 对数据预训练能否提升真实反应生成","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉情绪与去掉响应模块分别损伤音频与互动的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"成本指标与适用范围决定工程选型的三点边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computing, Imperial College London, UK"],"name":"Junhao Song"},{"affiliations":["Department of Earth Science & Engineering, Imperial College London, UK"],"name":"Lluis Guasch"},{"affiliations":["Mohamed bin Zayed University of Artificial Intelligence, UAE"],"name":"Xilin He"},{"affiliations":["Department of Computer Science, Heriot-Watt University, UK"],"name":"zhongyu yang"},{"affiliations":["School of Computer Science, Northumbria University, UK"],"name":"Yingfang Yuan"},{"affiliations":["College of Computer Science & Software Engineering, Shenzhen University, China"],"name":"Weicheng Xie"},{"affiliations":["School of Artificial Intelligence, Shenzhen University, China","Guangdong Provincial Key Laboratory of Intelligent Information Processing, Shenzhen University, China"],"name":"Linlin Shen"},{"affiliations":["School of Engineering and Design, Hunan Normal University, China"],"name":"Lin Haijun"},{"affiliations":["Department of Computer Science, University of Oxford, UK"],"name":"Shizhe Liu"},{"affiliations":["Department of Computer Science, Heriot-Watt University, UK"],"name":"Wei Pang"},{"affiliations":["Department of Computer Science, University of Exeter, UK"],"name":"Siyang Song"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"833088471b6c5ea476d7fdad8b99bd89a95b6bc266dbfedabe214b5dd609ffa4","url":"/audio-research-portal/client/papers/2026-11-29/conference-31db152bf8828ed869a059dc/citation.bib"},"citation.json":{"sha256":"c07941c69a404c303cd5ccfff8686c43a3eae77177a78c8268d39e910c524fb4","url":"/audio-research-portal/client/papers/2026-11-29/conference-31db152bf8828ed869a059dc/citation.json"},"citation.ris":{"sha256":"3805f8206ecd4907e08e571265ef1a61514999c20e28f631cc51f4962944bc2d","url":"/audio-research-portal/client/papers/2026-11-29/conference-31db152bf8828ed869a059dc/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6e1ad06f0ef9fb2f14c5b180cc640dc2cf1e66245781e57466c260c229047fe8","url":"/audio-research-portal/client/papers/2026-11-29/conference-31db152bf8828ed869a059dc/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4941"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4941"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8120.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3c03bb8f1c807ef2a5c45d5fc68049a51982f90624a1ce139e295458d31fada4"
paper_digest_api_reader_plan_sha256: "1add27f21a061f948712b57c6be18c581e7dcd3e8b486a22c4a80870c3e37602"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e5cbf8573e5ee93b54547dffa2c0268ad4f36b75674105073731a1b3d66ef0a5"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "08a9d369d987e7c2fa610b0be5530c112cd47c9e4f2189e44f993d7845ecbec8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0b9fb5a8865ed34726779451c789d1d04f8192ade3b227b6136b359439585129"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5bac3e6ac089e82b8e76136f9ede4bed35c99d86454d402a1b0b6968221c059d"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 单文本提示生成双人互动音视频对话的 CHAT 框架解读

> 英文题目：*Conversational Human Audio-visual Talking Dialogue Generation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4941`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4941) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8120.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Junhao Song：Department of Computing, Imperial College London, UK
- Lluis Guasch：Department of Earth Science & Engineering, Imperial College London, UK
- Xilin He：Mohamed bin Zayed University of Artificial Intelligence, UAE
- zhongyu yang：Department of Computer Science, Heriot-Watt University, UK
- Yingfang Yuan：School of Computer Science, Northumbria University, UK
- Weicheng Xie：College of Computer Science & Software Engineering, Shenzhen University, China
- Linlin Shen：School of Artificial Intelligence, Shenzhen University, China；Guangdong Provincial Key Laboratory of Intelligent Information Processing, Shenzhen University, China
- Lin Haijun：School of Engineering and Design, Hunan Normal University, China
- Shizhe Liu：Department of Computer Science, University of Oxford, UK
- Wei Pang：Department of Computer Science, Heriot-Watt University, UK
- Siyang Song：Department of Computer Science, University of Exeter, UK

## 📌 核心摘要

**问题与瓶颈：** 双人交互音视频对话（DIAD）指两人自然交谈中相互响应的成对语音与面部视频，是虚拟代理所需的基础数据，但大规模采集耗时昂贵且有隐私与人口覆盖偏差。现有路线或只能由预设文本或音频生成单人非交互视频，或只能生成面部反应而无成对音视频，或依赖预设对话文本生成交互对，未建模一方非言语声脸行为对另一方的影响。根本困难在于同时实现内容多样性、情感韵律恰当性、唇音同步与双向响应的时间对齐，而现有管线将对话、语音与视频割裂处理。

**核心思路与方法架构：** CHAT 的直觉是保留预训练大语言模型与说话人脸模型的单域能力，以可训练的交互式音频精修（IAR）与交互式面部行为精修（IFBR）将非交互输出转为情感化同步响应对。给定单个场景提示 P，文本对话生成调用 Gemini 生成 5-10 轮文本对话及两人身份描述，奇偶句分属两位说话人并配静默段。音频分支改写为口语化文本并以预设概率插入 uh-huh 等短回应词，同时输出情绪类别加韵律属性的结构化情绪表示、起止时间戳与声场环境，条件驱动冻结的预训练语音合成模型生成双人波形。视频分支先由说话人脸模型生成初始说话段，再经静默面部行为生成、响应式面部行为生成与时间连续性精修得到视频对，其中响应块融合对方前后三轮音视频并由粗到细注入，边界以 10 帧高斯权重混合以保持同步，仅说话人脸模型与两扩散块端到端优化。

**关键实验与核心代价：** 在 1000 个 5-10 轮对话、前 10 秒截断评测中，CHAT 的 FID（视觉质量，越低越好 ↓）为 17.33，低于次优 EDTalk 的 18.74，FVD（视频质量，越低越好 ↓）为 365.03，高于 Hallo3 的 362.23 位列第二；LSE-C（唇音同步置信，越高越好 ↑）为 6.89，高于 SadTalker 的 6.85，LSE-D（唇音同步距离，越低越好 ↓）为 8.07，低于 SadTalker 的 8.17；FRCorr（面部反应恰当性，越高越好 ↑，×10-2）为 50.02，高于 ReactDiff 的 48.05，FRDiv（面部反应多样性，越高越好 ↑，×10-2）为 15.34，高于 ReactDiff 的 15.31；CSIM（身份保持相似度，越高越好 ↑）为 0.85，高于 DIM 的 0.83，LPIPS（感知距离，越低越好 ↓）为 0.38，高于 EDTalk 的 0.36 位列第二。60 位受试者在 1-5 分量表上对视觉、音频、同步、表现力与交互性打出 4.6、4.8、4.6、4.6 与 4.8，均居首。消融显示去掉情绪表示使 MCD（梅尔倒谱失真，越低越好 ↓）从 4.23 升至 9.12、Emo-Acc（情绪准确率，越高越好 ↑）从 78.4% 降至 38.3%，去掉整个 IFBR 使 FID 升至 38.67，增幅为 123.1%；完整管线需依次运行大语言模型、语音合成与多轮视频扩散，作者承认逐片段成本高、可扩展指人口覆盖而非单片段低成本。

**适用边界与深读导览：** 结论在每段 5-10 轮、前 10 秒截断评测及 REACT 2024 相关分布内成立，FRCorr 与 FRDiv 仅评价面部行为恰当性与多样性而不反映轮次时机与对话语义，对话级交互质量度量仍缺失。IFBR 已在 REACT 2024 上预训练，故 CHAT-AVD-50k 的下游增益应理解为相关分布内规模与多样性扩充而非严格跨域迁移。欲深究条件注入与高斯边界混合细节可查阅下文方法章节，消融与下游增益对照可查阅下文实验章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 双人互动数据稀缺与四类旧路线难以兼顾言语非言语互动

双人互动音视频对话指 2 人在自然交流中同步记录的语音与面部行为，既包含字面内容，也包含点头、微笑与注视等非言语线索。这类数据是训练虚拟助手与数字伙伴的基础，系统需要同时理解语义与人际动态。然而真实采集面临隐私伦理约束、人口分布不均衡、标注成本高以及多路信号同步困难，导致已有语料规模偏小、场景覆盖偏窄，难以支撑大规模训练需求。

为了区分已有路线与本文目标的输入输出差异，可以沿着五列面板自左向右观察。左侧四列分别对应条件驱动生成、视频编辑、反应生成与双人视频生成，输入多为预设文本、音频或已有视频，输出多为单侧非互动结果。最右列仅需单个匿名场景提示，就同时给出双人音频、对话文本与双人视频，气泡中还展示了问候与讨论智能体的示例对白。

[![原论文 Figure 1：Existing methods: (a) Condition-driven face video generation synthesises a non-interactive face…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-1.png)

*论文图 1：四类旧路线与单提示双人对话生成的输入输出对照（原论文 Figure 1）。*

面板细节进一步明确了这种差别。前两列上方为身份图与目标视频，下方经过生成或编辑得到单人视频。第三列以上方说话人音视频生成下方听者反应。第四列以上方双人音频与身份生成下方带文字气泡的双人视频。最右列上方为提示图标与 CHAT 徽标，下方并列双路波形、对话文本与双人视频，左右人脸序列与中间多轮对白在同一时间轴上对齐。

原文据此归纳了三点局限。多数方法只能输出独立非互动视频，少数双人方法仍需预设对话文本且忽略非言语触发，反应生成只能输出单侧无声反应，而语言模型尚不能直接输出同步音视频对。新任务要求模型由单个匿名场景提示生成多个内容多样且相互回应的双人片段，每个片段包含 2 位说话人的语音与面部行为，每段对话限定在 5 至 10 轮，以保持连贯性并避免长对话退化。

### CHAT 以三模块级联从单提示组装双人音视频对话

与最近的双人基线相比，CHAT 的实质增量在于保留语言模型与说话人脸模型的各自优势，再新增两个可训练精修环节。文本对话生成负责多样剧本与身份描述，音频精修负责把平淡文本转为带情绪与插话的双人语音，面部精修负责把独立说话片段转为相互回应且边界连续的视频对。冻结与更新边界清晰，语言模型与语音合成模型保持冻结，只训练静音补全、响应式精修与说话人脸模型。

整体数据流可以沿着 3 段颜色区块追踪箭头走向。上方橙色区块把切分后的双人文本送入音频精修，同时输出双路波形与情绪条带。下方蓝色大区块把身份采样与说话人脸模型输出送入静音补全、响应生成与连续性精修，最终在右下角并列输出双人视频与双人波形，表明音视频在同一时间轴上组装。

[![原论文 Figure 2：The CHAT pipeline. (a) TDG generates textual dialogue pairs and identity descriptors from a…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-2.png)

*论文图 2：由文本对话生成到音频精修再到面部精修的三模块组装流程（原论文 Figure 2）。*

左侧绿色列输入用户提示后经过文本大模型，分出对话脚本与双人身份描述，身份描述再经采样由噪声生成人脸。中上橙色列经过切分与音频精修得到说话人甲乙的波形与情绪表示。下方蓝色列中说话人脸模型先给出初始片段，再补齐倾听帧并注入对方音视频，最后经过连续性精修输出时间对齐的成品，右侧成品行同时呈现两路人脸序列与两路波形。

训练分为两个阶段，先在 HDTF 与 REACT 2024 上分别预训练静音与响应模块，再与说话人脸模型联合端到端优化。合成的 CHAT-AVD-50k 包含 50,000 对对话，共 100,000 个片段与 1,388.9 小时，覆盖 100,000 个合成身份与休闲、职业、情感、学术、社交等场景，并附带轮次情绪、场景与身份元数据，为下游预训练提供规模与多样性来源。

### 互动音频精修与多尺度面部响应精修如何实现相互回应

互动音频精修先用音频大模型改写按奇偶轮切分后的文本，大量采用第二人称与口语化表达，并同步输出 4 类信息。回应词表取自 uh-huh 与 hmm 等 4 个短词，以预设概率随机决定出现或保持静音，插入后得到带交叠倾听反馈的双人文本。每句还配有离散情绪加连续韵律属性、起止时间戳以及录制声环境，随后内容编码器与情绪编码器分别编码文本与情绪并逐元素相加，再连同时间戳与声环境送入情绪语音合成器生成双路波形。

面部侧先把情绪表示与语音特征拼接作为联合条件，注入说话人脸模型以生成与音频对齐且带表情的初始说话片段。身份分支把文本描述经身份采样转为合成人脸图像，支持写实与风格化外观。此时结果仍是孤立说话片段，缺少倾听行为且互不感知，需要后续 3 个子块补齐静音、注入回应并抹平边界。每个最终片段包含 100 帧，边界处理仅影响前后各 10 帧，避免大范围改动破坏已建立的回应关系。

响应生成的条件注入方式可以通过左侧多尺度输入与右侧去噪过程的对应关系来理解。左侧纵向排列由原始分辨率到低分辨率的对方行为序列与本方身份图，中间经过交叉注意力与上采样得到同尺寸条件，右侧纵向为自噪声到清晰的去噪过程，底部还并入音频与情绪编码的拼接输入。

[![原论文 Figure 3：Illustration of the proposed RFBG sub-block.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-3.png)

*论文图 3：多尺度交叉注意力驱动的响应式面部行为扩散精修结构（原论文 Figure 3）。*

左侧对方 3 轮面部序列与本方身份图在多个尺度上分别做交叉注意力，低分辨率捕捉轮廓与整体运动，高分辨率捕捉微表情与局部肌肉，融合后再上采样到原始尺寸。去噪早期只注入低分辨率条件以确定回应轮廓，后期逐步加入高分辨率条件以补充细节，首步还经过交叉注意力注入对方音频与情绪表示。静音补全以前后说话片段与本方身份为条件生成点头眨眼等过渡，连续性精修则对相邻边界前后各 W 帧做半高斯加权混合，双人采用同一权重以保持回应不被错位。

### 千样本评测与 60 人听测显示同步互动最优但两项第二

评测使用新生成的 1,000 个多话题对话，每个包含 5 至 10 轮。由于基线最长仅支持 12 秒片段，评测统一截取前 10 秒。音频驱动基线获得 CHAT 生成的音频与身份图，反应生成基线获得 CHAT 生成的说话人视频，另有部分双人对话方法因代码不可用被排除。客观侧报告图像质量、音视频同步、反应恰当性与多样性以及身份保持，主观侧由 60 名来自美国、英国、新加坡与中国的 20 至 55 岁人员按 1 至 5 分评价 5 个维度，均值未报告方差与置信区间。

#### 客观指标对比

各列方向需要先明确，图像距离越低越好，同步置信越高越好，同步误差越低越好，反应相关与多样越高越好，身份相似越高越好，感知距离越低越好。N/A 表示该基线不适用反应指标，反应两列按原表以 ×10−2 为共同量纲报告，主结果保留了全部可运行基线以保证公平。

| 方法 | FID ↓ | FVD ↓ | LSE-C ↑ | LSE-D ↓ | FRCorr ↑ | FRDiv ↑ | CSIM ↑ | LPIPS ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hallo3 | 20.56 | 362.23 | 4.61 | 10.41 | N/A | N/A | 0.79 | 0.55 |
| SadTalker | 22.53 | 385.51 | 6.85 | 8.17 | N/A | N/A | 0.81 | 0.48 |
| DIM | 36.52 | 460.35 | 6.82 | 8.89 | 31.02 | 12.55 | 0.83 | 0.52 |
| EDTalk | 18.74 | 619.92 | 5.62 | 9.61 | N/A | N/A | 0.78 | 0.36 |
| ReactDiff | 21.36 | 386.22 | 5.23 | 9.02 | 48.05 | 15.31 | 0.77 | 0.58 |
| CHAT | 17.33 | 365.03 | 6.89 | 8.07 | 50.02 | 15.34 | 0.85 | 0.38 |

对比各列可以发现，CHAT 在 FID、LSE-C、LSE-D、FRCorr、FRDiv 与 CSIM 共 6 列为同组最优，在 FVD 与 LPIPS 两列位列第二，分别次于 Hallo3 的 362.23 与 EDTalk 的 0.36。反应指标仅度量面部恰当性与多样性，不直接度量轮流时机与语义连贯，神经代理分数与人工听测需要分开解读，缺少方差使显著性无法判断，未胜出项明确存在。

#### 序列观感与主观评分

6 组双人序列的面部变化与波形放在同一页面对照，上方 3 组为两次独立运行的说话人脸方法，下方左侧两组蓝色边框内为给定真实说话人后的反应结果，右下角为本文带双路波形的完整对话输出，适合观察嘴部伪影、表情自然度与双人回应差异。

[![原论文 Figure 4：Qualitative comparison. Talking-face methods (Hallo3, EDTalk, SadTalker) used twice yield…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f5339a66027/figure-4.png)

*论文图 4：五种基线与本文方法在同一身份下的双人面部序列对照（原论文 Figure 4）。*

Hallo3 与 SadTalker 上下两排嘴部与表情僵硬且双人互不注视，EDTalk 皱眉等表情夸张，DIM 与 ReactDiff 蓝框内为输入的真实说话人帧，蓝框外为生成的倾听反应但无伴随语音。右下角 CHAT 上排呈现微笑倾听到张口回应的变化，下排同步出现对应的表情与连续波形。60 人评测中 CHAT 在视觉 4.6 分、音频 4.8 分、同步 4.6 分、表现力 4.6 分与互动 4.8 分均为最高，与客观同步互动排序一致。

### 合成 50,000 对数据预训练能否提升真实反应生成

下游任务选择互动头部生成，即根据对话伙伴的音视频行为生成恰当的面部反应，用于检验 CHAT-AVD-50k 能否作为有效的预训练数据。该任务与主评测互补，关注合成互动模式在真实数据上的迁移效果，而非单次生成的视觉质量，两种反应模型同时参与对比以观察跨架构表现。

公平性前提需要先交代，面部精修本身已在 REACT 2024 上预训练，因此合成数据应视为同分布的大规模多样增强而非完全异域迁移。做法是在 CHAT-AVD-50k 上预训练 PerFRDiff 与 ReactDiff，再到 REACT 2024 训练集微调并按官方协议在测试集评估，对照为仅在 REACT 2024 上训练的同一模型。

| Pre-training | PerFRDiff [77] FRCorr↑ | FRDist↓ | ReactDiff [40] FRCorr↑ | FRDist↓ |
| --- | --- | --- | --- | --- |
| None (REACT 2024 only) | 37.21 | 94.72 | 24.19 | 86.70 |
| CHAT-AVD-50k | 40.11 | 89.45 | 26.12 | 83.87 |

PerFRDiff 的 FRCorr 由 37.21 升至 40.11，FRDist 由 94.72 降至 89.45，ReactDiff 的 FRCorr 由 24.19 升至 26.12，FRDist 由 86.70 降至 83.87。两种架构同时获益，表明合成对话中的互动模式具有跨模型迁移价值，但因预训练与评测存在分布重叠，不能解读为严格独立外推，推广到独立语料仍待验证。

### 去掉情绪与去掉响应模块分别损伤音频与互动的消融证据

消融固定三大基础模块，分别关闭音频精修整体、插话词、情绪表示、声环境以及面部精修整体、静音补全、响应生成与连续性精修，共 8 个变体加完整版。音频侧另报 MCD 越低越好、情绪准确率越高越好与 ViSQOL 越高越好，面部侧沿用同步反应与身份指标，面部变体未改变音频通路，原文以横线省略其音频指标。用户研究对每个变体同样按 5 分制打分，可以直接对比互补作用。

勾叉标记与五项均值的对应关系需要先说明，前三列属于音频精修，后三列属于面部精修，分数越高越好，最佳与次佳在原表以加粗与下划线标示，阅读时注意区分音频通路与面部通路的不同影响范围，以便定位情绪建模与响应生成的各自贡献。

| Variant |  | IW Emo | SE |  | SFBG RFBG | IAR Components IFBR Components TCR |  |  |  |  | User Study Scores (1–5) Vis. Aud. Sync Expr. Inter. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w/o IAR (all) | ✗ | ✗ | ✗ | ✓ | ✓ | ✓ | 3.2 | 2.8 | 3.1 | 2.3 | 2.5 |
| w/o IW | ✗ | ✓ | ✓ | ✓ | ✓ | ✓ | 3.6 | 3.2 | 3.4 | 3.5 | 3.2 |
| w/o Emotion | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | 2.9 | 3.1 | 2.8 | 1.7 | 2.8 |
| w/o SE | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | 3.6 | 3.6 | 3.5 | 3.6 | 4.1 |
| w/o IFBR (all) | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | 2.4 | 3.1 | 2.6 | 2.5 | 2.3 |
| w/o SFBG | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | 3.7 | 3.4 | 3.6 | 3.7 | 4.3 |
| w/o RFBG | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ | 3.4 | 3.8 | 3.2 | 3.4 | 2.1 |
| w/o TCR | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | 3.6 | 3.5 | 3.5 | 3.8 | 4.1 |
| Full CHAT | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | 4.6 | 4.8 | 4.6 | 4.6 | 4.8 |

对比各行可以发现，去掉音频精修整体使音频分由 4.8 分降至 2.8 分且互动由 4.8 分降至 2.5 分，去掉情绪使表现力降至 1.7 分为全表最低，表明情绪建模是自然度的关键。去掉面部精修整体使视觉由 4.6 分降至 2.4 分，客观上 FID 上升 123.1% 且 FVD 上升 70.8%。单独去掉响应生成使互动降至 2.1 分而其他分数相对保持，证明相互回应主要来自该子块。

客观消融与主观趋势一致，去掉情绪的音频指标退化最大，去掉响应生成的互动指标损失最大，去掉连续性精修主要影响边界闪烁而对互动影响较小。由于面部变体未改变音频通路，不能据此比较音频优劣。所有消融均基于同一 1,000 样本均值且无方差，跨变体差值是否显著仍需谨慎看待。

### 成本指标与适用范围决定工程选型的三点边界

#### 推理开销的来源与分工

推理成本是首要边界。每个片段需依次运行大语言模型、语音合成与多次视频扩散，合成 50,000 对规模缓慢，原文明确可扩展指人口与场景覆盖而非单片段低成本。若要部署，需要考虑蒸馏或快速采样器压缩扩散步数，否则难以满足实时互动，复现时还需注意语言模型与语音模型冻结而面部模型参与训练的分工，硬件与耗时原文未披露。

从分工看，文本对话生成负责由单个匿名场景提示产出多轮文本与 2 人身份描述，双人音频对话生成负责把奇偶句分给 2 人并经互动音频精修补入短回应词与情绪韵律，双人面部行为生成负责先由说话人脸模型产出初始说话段再由互动面部行为精修补全静默与互响应。训练分两阶段先在 HDTF 数据集与 REACT 2024 数据集上用 AdamW 优化器分别预训练静默生成与响应生成，其中响应生成扩散设为 50 步去噪，之后说话人脸模型与上述两块共同参与端到端训练而语言模型与语音合成冻结，这种小范围可训练设计与视频扩散成本直接相关。身份采样把文本身份描述转为合成人脸图以支持多样写真与风格化身份，模块化使语言文本部件可独立替换而不必重训全流程。

互动音频精修的输入是奇偶分句后的文本与音频精修提示，输出除精修文本外还包括互动词集合、情绪表征、起止时间戳与声音环境。互动词按预设概率插入静默段以表达倾听方的短回应，情绪表征含离散类别与语速音高能量停顿等连续韵律属性并经内容编码器与情绪编码器同维求和形成情绪感知表征，再结合时间戳与声音环境条件驱动情绪语音合成器产出分段波形，这种把文本内容与韵律分开编码再求和的设计使去除情绪处理时音频质量下降最为明显。

#### 评价边界与执行过程的对应

评价指标是第二边界。FRCorr 与 FRDiv 来自反应生成，仅评价面部恰当性与多样性，不评价轮流时机与对话语义，尚无对话级互动质量指标。主观评测虽有 60 人 5 维打分，但未报告置信区间与显著性，且客观评测统一截断前 10 秒，长对话的连贯性未被充分检验。选型时应把人工听测与神经代理分数分开解读，缺少人工或出现背离时以人工为准。

在比较条件上，原文用同一批提示与音频生成 1000 对音视频对话，每对含 5–10 轮并覆盖日常与专业等话题，对照方法受限于 12 秒片段而统一截断前 10 秒参与客观评价。音频驱动的说话人脸对照接收本文生成的音频与身份图，反应生成对照接收本文生成的说话人视频，这种不对等输入使结果只能作为新任务下的竞争性参照。同步与互动分别用 LSE-C 与 LSE-D 以及 FRCorr 与 FRDiv 衡量恰当性与多样性，视觉质量与身份保持另用 FID 与 FVD 以及 CSIM 与 LPIPS 衡量，反应指标并不反映轮流时机与对话语义。

主观评价组织 60 人跨四地学术与产业背景的参与者，年龄覆盖 20–55 岁，对随机排序的视频对按视觉真实感音频质量音画同步表现力与互动性 5 个维度做 1–5 分评价，并对主比较与 8 个消融变体分别打分。参与者给本文方法在 5 个维度均打出最高分，去除互动音频精修与去除互动面部行为精修分别在音频质量与视觉真实感上下降最为明显，这种互补下降与客观消融中情绪缺失与响应缺失的退化趋势相互印证。随机排序避免顺序偏好使互动性与同步性差异更可信。

#### 适用范围与后续方向

适用范围是第三边界。当前仅生成英文对话，下游仅在 REACT 2024 上验证且与精修预训练重叠，跨语言与跨语料能力未知。代码模型数据尚无经验证可用链接，原文仅承诺带来源元数据与偏差审计发布，复现前需核对公开状态。试听或试看时建议对照基线观察倾听方是否在对方说话时给出点头微笑等回应，以及边界处有无闪烁，不臆测未提供的听感网址。

在面部精修内部，静默生成以身份图与前后说话段为条件经静默扩散补出点头眨眼等行为，响应生成则把对话伙伴前后 3 轮音视频经多尺度下采样与可学习交叉注意力融合后按去噪进程注入，早期低分辨率条件主导轮廓而后期高分辨率条件补足细节，并在起始去噪步经交叉注意力注入音频与情绪表征。边界连续性精修对相邻段各取 W = 10 帧共 2W 帧窗口做高斯加权混合，每段含 100 帧而权重按 σ = W / 3 向外衰减，且对 2 人同一窗口施加相同变换以保留已建立的互响应，这种细粒度条件与窄窗口设计与长对话仅截断评价的局限相互呼应。

下游验证把合成数据作为预训练再在 REACT 2024 训练划分上微调并在测试划分上按官方流程评价，两类反应模型的相关性提升与距离下降应理解为同分布内规模与多样性增益而非完全独立迁移，因为精修模块本身已在该数据上预训练。当前合成仅覆盖英文对话并附带轮级情绪场景与说话人身份元数据，原文把多语言扩展与 IEMOCAP 或 NoXi 等独立语料验证以及对话级互动质量指标列为开放方向，复现时需把人工评价与客观分数分开解读并优先以人工为准，长对话截断评价的不足也需在选型时一并考虑。

综合来看，若目标是低成本扩充同分布互动数据并预训练反应模型，CHAT 流程值得借鉴。若目标是实时双人对话生成或多语言部署，则需先解决推理开销、长时一致性与独立语料验证后再做取舍，未来可向多语言、独立语料与对话级评价指标 3 个方向推进。原文把可扩展明确为人口与场景覆盖而非单片段低成本，并把蒸馏或快速采样器列为降低单片段开销的后续思路，复现时应先核对公开状态再评估长时一致性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与码率，评测统一截取前 10 秒，每个面部片段含 100 帧，边界混合窗口为 2W 帧且 W 为 10 帧
- **训练与评测数据**：静音与响应模块在 HDTF 与 REACT 2024 上预训练，合成 CHAT-AVD-50k 含 50,000 对文本音频视频对话共 100,000 个片段与 1,388.9 小时及 100,000 个身份，评测另生成 1,000 个 5 至 10 轮对话
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，仅说明语言模型与语音合成模型冻结而面部模型参与端到端训练
- **核心超参数与配置**：语言模型采用 Gemini 系列，语音合成采用预训练零样本模型，扩散精修设 50 步去噪，单对话限 5 至 10 轮，混合权重半高斯西格玛为 W 除以 3 并用 AdamW 优化器
- **推理速度与部署开销**：原文未披露延迟与吞吐数值，仅说明每片段需运行大语言模型加语音合成加多次视频扩散因而合成 50,000 对规模缓慢，可扩展指人口覆盖而非单片段低成本
- **开源产物与协议状态**：原文未披露可用代码模型数据链接，原文称将带来源元数据与偏差审计发布数据集但当前不可确认可直接运行
- **附录与补充材料要点**：原文未披露附录，正文末尾给出局限讨论与 78 篇参考文献，明确反应指标不覆盖轮流语义及仅英文与单一语料的适用边界

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4941`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4941) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8120.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在1000组对话上FID等6项指标居首且60人5维随机盲评均居首，客观与主观格局一致。

- 核心优势：提出IAR结构化情绪韵律表示与IFBR多尺度由粗到细注入及10帧高斯边界混合的形式化精修路径。

- 核心优势：直接消融显示去情绪使MCD从4.23升至9.12且Emo-Acc降至38.3%，去IFBR使FID升至38.67增幅123.1%。

- 主要短板：主客观均未报告置信区间与统计检验，直接音视频对话方法因代码不可得被排除且统一截取前10秒。

- 主要短板：IFBR本身已在REACT 2024上预训练，下游增益仅为相关分布内规模扩充而非严格跨域迁移且当前仅英语。

- 主要短板：完整管线需依次运行大语言模型语音合成与多轮视频扩散且无RTF延迟硬件实测，逐片段成本高。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
