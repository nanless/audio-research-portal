---
title: "TTS-Guard: Black-Box Ownership Verification of Text-to-Speech Models via Adaptive Adversarial Speaker-Pair Fingerprints"
date: 2026-12-01
draft: false
description: "针对零样本语音合成检查点被微调剪枝量化蒸馏后难以黑盒确权的问题， TTS-Guard 以双空间关键说话人对加课程化影子优化构造行为指纹，在 5 个系统上达 96.4% 成功率与 5.8% 单查询误报并经多查询校准至 0.5% 以下，代价是风格迁移与超 200 小时自适应擦除仍可削弱指纹且评测仅限英语。"
tags: ["对抗攻击构造", "主观评测", "语音合成", "语音克隆"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "黑盒语音模型确权如何用对抗说话人对指纹实现"
paper_digest_original_title: "TTS-Guard: Black-Box Ownership Verification of Text-to-Speech Models via Adaptive Adversarial Speaker-Pair Fingerprints"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.236"
paper_digest_workbench_source_sha256: "6779a049b6bcca6c414b889ecee65abc0cd71c3213ff265327360c8a53d68b86"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.236/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.236.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音合成"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对零样本语音合成检查点被微调剪枝量化蒸馏后难以黑盒确权的问题， TTS-Guard 以双空间关键说话人对加课程化影子优化构造行为指纹，在 5 个系统上达 96.4% 成功率与 5.8% 单查询误报并经多查询校准至 0.5% 以下，代价是风格迁移与超 200 小时自适应擦除仍可削弱指纹且评测仅限英语。"
paper_digest_reader_sections: [{"heading":"零样本克隆交易为何让波形水印失去载体","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段确权流程如何把钥匙藏进输入输出行为","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"关键说话人对与课程化影子优化怎样实现小扰动强迁移","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"五套主流系统上的成功率与听感代价能否同时成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"课程阶段与查询次数如何决定鲁棒性与误判率","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"风格解耦与高成本自适应擦除划定了哪些边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University","Binjiang Institute of Zhejiang University"],"name":"Xubin Yue"},{"affiliations":["Zhejiang University","Binjiang Institute of Zhejiang University"],"name":"Zhenhua Xu"},{"affiliations":["Zhejiang University","Binjiang Institute of Zhejiang University"],"name":"Zhebo Wang"},{"affiliations":["Hangzhou International Innovation Institute, Beihang University"],"name":"Mengting Li"},{"affiliations":["China University of Petroleum (Beijing)"],"name":"Zijie Zhou"},{"affiliations":["Zhejiang University","Binjiang Institute of Zhejiang University"],"name":"Wenpeng Xing"},{"affiliations":["Zhejiang University","Binjiang Institute of Zhejiang University"],"name":"Dezhang Kong"},{"affiliations":["Binjiang Institute of Zhejiang University","Zhejiang University"],"name":"Meng Han"}]
paper_digest_abstract_sha256: "794afe3d3bfcd4f5f0ec5305957fb3eec01cead37a94fa111667626c3c10dd0f"
paper_digest_sidecars: {"citation.bib":{"sha256":"476e2c15cd44956f055321fb09a61c698b29ca7a84e20b576bd987f9f568c640","url":"/audio-research-portal/client/papers/2026-12-01/conference-a5f9febb6335bd553d09bf40/citation.bib"},"citation.json":{"sha256":"c3b1a25a94023934e16b0ec982b68ebc00ed46a1c56036b3d293760c81130cf4","url":"/audio-research-portal/client/papers/2026-12-01/conference-a5f9febb6335bd553d09bf40/citation.json"},"citation.ris":{"sha256":"715350c49c6bdbe2a814a7da22155d92354d247833c26a1340c4776481b7cce4","url":"/audio-research-portal/client/papers/2026-12-01/conference-a5f9febb6335bd553d09bf40/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d09a2da97925384b0c407c1fefdb91aaf3c83ff148f4b716df41dbf186bc22ce","url":"/audio-research-portal/client/papers/2026-12-01/conference-a5f9febb6335bd553d09bf40/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.236"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.236"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.236"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.236/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.236.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7549e3073c64896e289c68ef5a00cde2bf78af9569725d6160d91a8804cb1e86"
paper_digest_api_reader_plan_sha256: "c94da27a0be642457fa31d83f9b640451e0575433159c9574b391a690a2ea25f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b008d3443d63a3419e8e1d5c38b7af413538f71ffd6f82da1f0d0f47834d02c4"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cb96e22203a63fd04f9d99d571bf841e96f2e9af435a3774205a67e628fdf773"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8aad951f0465d32d06febae558ca1da431d43cd544efd135bb5ce54e37eee740"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e5f23ebfe658301668e472edad2b538fc5dafd418c8d786037b25204e8d2fcf4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 黑盒语音模型确权如何用对抗说话人对指纹实现

> 英文题目：*TTS-Guard: Black-Box Ownership Verification of Text-to-Speech Models via Adaptive Adversarial Speaker-Pair Fingerprints*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.236`
> DOI：`10.18653/v1/2026.findings-emnlp.236`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.236/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.236.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xubin Yue：Zhejiang University；Binjiang Institute of Zhejiang University
- Zhenhua Xu：Zhejiang University；Binjiang Institute of Zhejiang University
- Zhebo Wang：Zhejiang University；Binjiang Institute of Zhejiang University
- Mengting Li：Hangzhou International Innovation Institute, Beihang University
- Zijie Zhou：China University of Petroleum (Beijing)
- Wenpeng Xing：Zhejiang University；Binjiang Institute of Zhejiang University
- Dezhang Kong：Zhejiang University；Binjiang Institute of Zhejiang University
- Meng Han：Binjiang Institute of Zhejiang University；Zhejiang University

## 📌 核心摘要

**问题与瓶颈：** 零样本文本到语音合成以参考音频与文本提示为输入，以连续波形为输出，属主在泄露检查点被经 LoRA 微调、幅度剪枝、INT8 与 INT4 量化及知识蒸馏重封装为黑盒 API 后，仅能以有限次查询验证归属。语音是高带宽连续信号，重采样、MP3 与 Opus 编解码、动态范围压缩与均衡都会重塑其统计特性，藏于原始采样的凭证天然脆弱，而人耳对非谐波伪影高度敏感使扰动须服从严格心理声学预算。现代多说话人系统依赖说话人编码器提取的说话人嵌入做身份条件控制，掌握该嵌入流形即等价于控制输出端身份归属，这为基于对抗说话人对的所有权验证提供了切入点。

**核心思路与方法架构：** 与探测分类边界的 IPGuard 与植入固定触发的指令指纹不同，TTS-Guard 将凭证载体从信号转向模型输入输出行为，重构选择、优化与判决三个环节。沿单条样本看，16 kHz 单声道峰值归一化至 -3 dBFS 的源说话人示例经波形叠加扰动形成对抗样本，送入可疑模型后在随机文本提示下合成波形，再经公开说话人验证网络比较与目标和源的余弦相似度完成单次判决。双空间关键说话人对选择在 Resemblyzer 与 ECAPA-TDNN 上以 0.5 加权最小化欧氏距离，兼顾声学接近与跨架构隐身，自适应课程影子优化按微调、剪枝、量化与蒸馏四阶段逐步扩大集成，以目标吸引损失拉近影子编码器输出与目标嵌入，以非目标排斥损失推远无关输出，并叠加 L2 幅度、信噪比与 Bark 尺度掩蔽约束可听性。生成阶段对受保护模型白盒可微优化并仅更新扰动，验证阶段仅经黑盒 API 查询，验证端以 K 次随机提示聚合为验证置信分数。

**关键实验与核心代价：** 在 YourTTS、XTTS、TorToiSe、OpenVoice 与 CosyVoice 2 共 5 个系统上，以 Resemblyzer 为默认验证器并在 100 个关键说话人对上平均，TTS-Guard 指纹成功率（FSR）为 0.964，高于随机对基线的 0.374 与指令指纹的 0.86，误报率（FPR）为 0.058，低于随机对基线的 0.104 与 IPGuard 的 0.19。短时客观可懂度（STOI ↑）平均为 0.822，高于随机对基线的 0.772 且每模型不低于 0.79，平均意见分（MOS ↑）与干净参考差距不超过 0.05。蒸馏后 FSR 为 0.62，高于 IPGuard 的 0.31 与指令指纹的 0.40，De-AntiFake 纯化后为 0.83，高于二者的 0.38 与 0.44，32 kbps MP3 下仍为 0.722。主导收益来自课程设计，无影子集成时激进变换下 FSR 仅为 0.31，完整课程提升至 0.74，去除解耦损失则 FPR 由 0.058 升至 0.187，K 为 20 时决策层误报率为 4.7%，单模型全流程约需 6 个 A800 GPU 小时。

**适用边界与深读导览：** 结论成立依赖说话人编码器条件路径未被替换、验证文本随机抽取且查询数 K 达到 20 左右、英语朗读语音与 16 kHz 归一化预处理一致，若转向绕过说话人编码器的风格迁移则 FSR 降至 0.55，INT4 量化叠加 50 轮全量微调可压至 0.46 但需超 200 个 A800 GPU 小时并使克隆输出 MOS 降至 3.01。经济安全主张是去除指纹成本接近从头训练而非不可去除。欲深究双空间选择、自适应课程优化与验证置信分数校准可查下方方法架构、鲁棒性消融与附录对应段落。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 零样本克隆交易为何让波形水印失去载体

近年来零样本语音合成只需数秒参考音频即可克隆自然语音， YourTTS 、 XTTS 、 TorToiSe 、 OpenVoice 与 CosyVoice 2 等 5 个公开系统同时降低了创作门槛与作恶成本，攻击者经泄露或转售获得受保护检查点 Mp 后，可施加 LoRA 微调、幅度剪枝、 INT8 与 INT4 量化或知识蒸馏伪装来源，再经黑盒应用程序接口对外提供服务，权利人无法接触权重与梯度，只能以参考音频与文本提示查询可疑服务并观察合成波形来判定是否衍生自 Mp ，该黑盒约束决定了确权必须少查询且低误报。

#### 黑盒威胁与攻防不对称

攻击侧改造覆盖模型与信号两层，模型层含微调、剪枝、量化与蒸馏，信号层含滤波、加噪、重采样、编解码压缩、动态范围压缩、均衡与自适应净化，部署侧还可能对参考片段做归一化、去噪、重采样或拒收可疑输入，上述输入侧预处理均可归约为参考音频上的信号操作，防御方对其具体改造、数据与部署流程均无先验，只能经黑盒交互完成判定，且不假设攻击者替换内部说话人编码器，因重对齐与重训整条条件通路的代价已接近从头训练，直接消解盗用收益。

语音确权难以直接移植图像与文本方案，根源在于信号形态与听觉约束的双重挤压，波形是高带宽连续信号，重采样、 MP3 与 Opus 编解码、动态范围压缩、均衡与粉噪注入都会重塑统计特性，藏于原始采样的指纹极为脆弱，同时人耳对非谐波伪影高度敏感，扰动必须服从严格的心理声学预算，分类边界探测与离散词符后门在连续波形经量化与蒸馏后迅速失效，上述脆弱性与紧预算共同否定了简单移植的可行性。

现代多说话人与零样本系统并不学习自治的说话人表示，而是显式依赖从参考片段提取的说话人嵌入，掌握该嵌入流形即掌握输出身份归属，防御侧曾用对抗噪声将用户录音推离克隆目标，本文则将其反转为归属钥匙，权利人构造的对抗扰动若能在可疑服务中稳定触发目标说话人，即可证明底层模型源自 Mp ，形式化为原假设 H0 无关与备择假设 H1 衍生的假设检验，目标是在误报概率不超过 5% 的前提下最大化指纹成功率。

#### 载体选择与评测边界

评测覆盖自回归、非自回归与流匹配 3 类范式下的 5 个主流系统，每个受保护模型均以其余 4 个加商业 Uberduck 系统作为非目标对照，候选说话人取自 LibriTTS 的 100 人加 VCTK 的 50 人以跨越单一语料，影子模型在阶段 A 以 Coqui 框架于 LJSpeech 的两个不交子集上微调，其余阶段直接由受保护模型派生，攻击强度以附录表格所列保持可懂度为界，确保去除指纹的强度必然同步损伤音质。

与音频水印 AudioSeal 、 XAttnMark 、 WavMark 及防克隆扰动 AntiFake 、 SafeSpeech 的信号载体思路不同，本文把载体从波形与语料转移到模型的输入输出行为，验证者经应用程序接口递交钥匙而非控制用户上传音频，与视觉领域 IPGuard 、 DeepJudge 及文本领域 IF 、 MergePrint 相比，本文保留对抗查询与多查询统计检验的通用思想，新增双空间选对、课程化影子系综与基于 Bhattacharyya 距离的理论下界，实验以相同 5 个系统、 6 种模型改造与 2 种净化器统一度量，使跨域对照直接可比。

### 三阶段确权流程如何把钥匙藏进输入输出行为

TTS-Guard 流程分为 3 个阶段，第一阶段在候选说话人池中挑选声学距离最近的一对源与目标说话人，第二阶段在不断扩大的影子模型系综上优化加性扰动，第三阶段以黑盒查询聚合多轮判定，钥匙不再是可被滤除的波形水印，而是只有原模型族能稳定响应的输入输出映射，全部音频统一重采样至 16 kHz 单声道并做峰值归一与静音修剪，使鲁棒性评估反映扰动本身而非重采样伪影，该分工兼顾隐蔽性、迁移性与可判定性。

下图为全文流程总览，建议先沿箭头通读上中下三块分区，再聚焦损失分支与模型系综的汇合位置，左右两路的拉近与推远标注是理解后文的关键，左侧选对输出源与目标，右侧判定归属成立与否，注意顶部大框与底部两小框的包含关系以及黄色总损失框的位置，下一段将逐块解释各框含义与颜色区分。

[![原论文 Figure 1：TTS-Guard pipeline. (1) Dual-space KSP selection identifies a source/target speaker pair (Sx, Sy)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-1.png)

*论文图 1：三阶段确权流程总览上部优化扰动中部损失分支下部选对与黑盒判定汇合（原论文 Figure 1）。*

该图上部为第二阶段大框，米色底上左侧原始语音 x 经箭头变为含扰动语音，红色虚线回指黄色总损失框并表达优化含义，中部总损失分出攻击损失与质量损失，前者再分拉近与推远两路，分别对应右上受保护模型 Mp 侧的 LORA 、蒸馏、剪枝与量化系综，以及右中非目标模型侧的 XTTS 与 OpenVoice 等，浅绿框为语音嵌入模块，下部左侧为第一阶段双验证模型最小化声学距离并输出 Sx 与 Sy ，右侧为第三阶段可疑模型与无关模型分别合成 z 再经验证模型判为目标说话人 Sy 即归属成立，绿色对勾与红色错叉分别标示两种判定。

以 1 秒输入为例， 16 kHz 单声道对应 16,000 个采样点，候选池含 100 名 LibriTTS 说话人与 50 名 VCTK 说话人，每人取 30 条注册语音求质心后在 Resemblyzer 与 ECAPA 双空间按权重 0.5 加权选出最近有序对，每对保留距质心最近的片段作为源示例 x 与目标示例 y ，优化得到的含扰动输入与随机文本提示共同送入可疑模型合成 z ，验证器比较 z 与 y 更近还是与 x 更近，原文未披露嵌入维度与帧率细节，故此处仅追踪说话人级判定路径而不虚构张量形状。

### 关键说话人对与课程化影子优化怎样实现小扰动强迁移

关键说话人对选择直接决定扰动预算与跨架构隐蔽性，方法在 Resemblyzer 与 ECAPA 双空间分别求每位说话人质心，再以权重 0.5 加权最小化两空间欧氏距离之和，从 150 名候选的全部有序对中解出唯一最优对，由于全部对距离可一次性算完，该搜索可精确求解而不需启发式，选中后每位说话人保留距质心最近的片段作为源 x 与目标 y ，附录指出平局时以蒙特卡洛估计的 Bhattacharyya 系数更小者胜出，该机制为小扰动留出声学余量。

#### 双空间选对与距离依据

选用欧氏距离而非余弦相似度的依据来自验证器训练目标与听感约束，两类候选验证器均以间隔三元组目标在欧氏几何下标定锚点邻域，幅度信息编码了音色强度而归一化会丢弃该信息，原文报告欧氏双空间比较弦相似度选择高 7 至 11 个百分点的指纹成功率，单空间欧氏介于两者之间，证实幅度保留与双架构约束共同降低了小扰动下的跨验证器误差，也为后续理论下界提供了可优化的分离度。

执行过程统一了音频与文本入口，所有音频重采样至 16 千赫单声道并峰值归一化至负 3 分贝全刻度，去除首尾低于负 40 分贝的静音，攻击后音频亦经同一流程以保证稳健性反映扰动本身而非重采样伪影，验证文本池含 50 句 5 至 12 词的英语短句，每次验证无放回随机抽取，每查询判定以余弦相似度与固定阈值比较，在 Resemblyzer 、 ECAPA 、 ERes2Net 与 WavLM 上阈值分别为 0.62 、 0.58 、 0.60 与 0.55 ，均由与评测说话人不交的验证集以等误率标定。

自适应课程影子优化将衍生流形分四阶段逐步引入，阶段 A 含 2 个 LoRA 微调影子并在 LJSpeech 的两个不交子集上各训 3 轮，阶段 B 含 2 个幅度剪枝影子且剪枝率为 30% 与 50% ，阶段 C 含 INT8 与 INT4 动态量化影子各 1 个，阶段 D 含 1 个宽度减半的蒸馏学生，优化按步骤索引逐步扩大活跃系综并以斜坡宽度渐入新阶段，总步数为 500 步并以 Adam 优化器按初始 0.1 的学习率每 50 步衰减 0.8 ，在单个 NVIDIA A800 GPU 上完成。

#### 课程系综与损失分工

影子配置进一步明确了课程多样性来源，阶段 A 为 2 个秩 16 的 LoRA 变体，阶段 B 为 30% 与 50% 幅度剪枝，阶段 C 为 INT8 与 INT4 动态量化，阶段 D 为深度减半的蒸馏学生，每阶段训练 200 步并以步长 2 / 255 与预算 8 / 255 在心理声学掩蔽频带内更新，候选池每位说话人以 30 句注册语音求质心并保留双空间余量最大的有序对，平局以蒙特卡洛 Bhattacharyya 系数更小者胜出，使小预算扰动仍具跨验证器余量。

攻击损失由目标吸引与非目标排斥两项构成，前者在活跃影子系综上最小化扰动后输入与目标参考的嵌入距离并以异构维度归一化系数加权，后者在多个非目标模型上最大化同一距离以压低误报，质量损失则联合幅度约束、信噪比正则与 Bark 尺度心理声学掩蔽三项，权重分别为 0.15 、 0.05 与 0.05 ，消融显示移除解耦项后误报率从 5.8% 升至 18.7% 而成功率基本不变，固定高频粉噪对照仅 43% 成功率与 21% 误报率，验证阶段每个查询比较合成语音与目标及源的余弦相似度并以二项检验聚合为验证置信分。

### 五套主流系统上的成功率与听感代价能否同时成立

评测覆盖 YourTTS 、 XTTS 、 TorToiSe 、 OpenVoice 与 CosyVoice 2 等 5 个系统，每次保护其中之一并将其余 4 个加商业系统 Uberduck 作为非目标，指纹成功率 FSR 与误报率 FPR 均在 100 个关键对上平均， 6 种模型改造与 2 种净化器在统一度量下对比，人工听测与神经代理严格区分，客观可懂度与主观自然度分别度量，下表先对照跨域移植的两种可比方案以确立公平性。

| Method | FSR | Clean LoRA Prune -FT | 50% | INT4 | till | Dis- De-Anti Fake | FPR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| IPGuard | 0.78 | 0.61 | 0.49 | 0.44 | 0.31 | 0.38 | 0.19 |
| IF | 0.86 | 0.67 | 0.58 | 0.55 | 0.40 | 0.44 | 0.13 |
| Ours | 0.96 | 0.93 | 0.82 | 0.86 | 0.62 | 0.83 | 0.058 |

该表显示本方法在干净条件与 LoRA 微调、剪枝、量化、蒸馏及净化器各列均优于移植的 IPGuard 与 IF ，干净指纹成功率分别为 0.78 、 0.86 与 0.96 ，蒸馏后分别降至 0.31 、 0.40 与 0.62 ，净化后为 0.38 、 0.44 与 0.83 ，单查询误报率分别为 0.19 、 0.13 与 0.058 ，下图按模型拆分本方法与随机对的成功率，蓝色为本方法，橙色为随机对，灰色虚线为 0.5 随机猜测线，建议先对比同组高低再看例外。

[![原论文 Figure 2：Per-model FSR of TTS-Guard versus the randompair baseline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-2.png)

*论文图 2：五系统上本方法与随机对的成功率对比深蓝稳定高位橙色多低于猜测线（原论文 Figure 2）。*

该柱状图横轴为 5 个被保护模型，纵轴为指纹成功率 FSR 从 0.0 至 1.0 ，深蓝柱稳定在 0.95 以上而橙色随机对柱多在 0.5 以下，其中 YourTTS 、 TorToiSe 与 OpenVoice 差距最大， XTTS 的随机对约 0.54 略高于猜测线，说明选对是关键而非偶然，平均成功率达 96.4% 而平均误报率仅 5.8% ，下表转向净化器对抗，比较防御性扰动与行为指纹在 De-AntiFake 与 SafeEar 下的存活率。

| Method | Clean | De-AntiFake | SafeEar |
| --- | --- | --- | --- |
| AntiFake | 0.97 | 0.41 | 0.46 |
| SafeSpeech | 0.95 | 0.49 | 0.53 |
| TTS-Guard (ours) | 0.96 | 0.83 | 0.86 |

该表显示防御性扰动 AntiFake 与 SafeSpeech 在干净时分别达 0.97 与 0.95 ，经 De-AntiFake 后分别跌至 0.41 与 0.49 ， SafeEar 下为 0.46 与 0.53 ，而本方法干净为 0.96 ，两种净化后仍保持 0.83 与 0.86 ，仅损失约 0.1 ，净化同时使克隆输出质量下降而损害攻击收益，下表进一步核查听感代价，区分客观代理与 20 名听众的主观评分及其置信区间。

| Model | Clean | TTS-Guard | ∆ |
| --- | --- | --- | --- |
| YourTTS | 3.71[3.62,3.80] | 3.66[3.57,3.75] | −0.05 |
| XTTS | 3.85[3.76,3.94] | 3.81[3.71,3.91] | −0.04 |
| TorToiSe | 4.24[4.15,4.33] | 4.21[4.11,4.31] | −0.03 |
| OpenVoice | 3.78[3.69,3.87] | 3.74[3.64,3.84] | −0.04 |
| CosyVoice 2 | 3.99[3.90,4.08] | 3.94[3.84,4.04] | −0.05 |
| Avg. | 3.91 | 3.87 | −0.04 |

主观评分由 20 名通过筛选的听众完成，每段至少 8 人评分并取去头去尾均值， 5 个系统干净与含扰动平均为 3.91 与 3.87 ，平均下降 0.04 ，各模型下降 0.03 至 0.05 ， 95% 置信区间高度重叠且配对检验最小 p 为 0.087 ，未达显著水平，可懂度指标 STOI 在各模型均不低于 0.79 ，客观代理与主观听测一致表明扰动低于可察觉阈值，成功率与自然度得以同时成立。

### 课程阶段与查询次数如何决定鲁棒性与误判率

为分离各阶段贡献，消融固定干净条件并考察量化加剪枝加蒸馏的强攻击平均，课程从无系综逐步叠加至全量，干净成功率始终稳定而强攻击成功率稳步爬升，单空间选对与余弦度量及文本提示不变性等对照在正文亦有报告，下表给出课程各阶段数值，曲线趋势在后文结合分组柱状一并解读，该设计直接检验多样性是否必要而非锦上添花。

| Shadow strategy | FSR (clean) | FSR (Q+P+D) |
| --- | --- | --- |
| None | 0.94 | 0.31 |
| Stage A only (FT) | 0.96 | 0.49 |
| A + B | 0.96 | 0.59 |
| A + B + C | 0.96 | 0.68 |
| A+B+C+D (full ACSO) | 0.964 | 0.74 |

该表显示无系综时干净为 0.94 而强攻击仅 0.31 ，单加微调阶段升至 0.49 ，再加剪枝为 0.59 ，再加量化为 0.68 ，全量课程达 0.964 与 0.74 ，干净几乎不变而强攻击提升 43 个百分点，证实课程必要而非充分中的冗余，下图按 6 种衍生攻击拆分 5 个模型的成功率，深浅蓝与橙色区分模型，灰色虚线为 0.5 猜测线，建议先看组间高低再看蒸馏尾组。

[![原论文 Figure 3：Per-model FSR under six derivative attacks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-3.png)

*论文图 3：六种模型改造下五系统的成功率分组柱状蒸馏最难但仍高于猜测线（原论文 Figure 3）。*

该分组柱状图横轴为 LoRA 微调、 30% 剪枝、 50% 剪枝、 INT8 、 INT4 与蒸馏共 6 组，纵轴为指纹成功率从 0.0 至 1.0 ， YourTTS 深蓝柱在各组多为最高， INT8 组整体最高而蒸馏组整体最低但仍高于 0.6 ， 50% 剪枝损失集中于 TorToiSe 的多阶段解码器， INT4 主要引入验证侧假阴性而非指纹侵蚀，下图转向验证置信分分布，横轴为置信分，纵轴为试验次数，米色为无关假设，蓝色为衍生假设，红色虚线为 1.30 阈值，建议对比两侧峰位与重叠区。

[![原论文 Figure 5：Distribution of the Verification Confidence Score under H0 (unrelated model) and H1 (derivative…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2602362d018b/figure-4.png)

*论文图 4：无关与衍生假设下验证置信分直方图红色虚线为显著性阈值两侧分离（原论文 Figure 5）。*

该直方图显示无关假设集中于 0 至 2 区间并在 0.2 附近高达约 900 次，衍生假设分布于 7 至 18 区间并在 11 至 14 附近形成宽峰，两侧仅在阈值附近少量重叠， 1,000 次试验下 20 查询的中位置信分分别为 0.41 与 12.4 ，阈值 1.30 对应显著性 0.05 ，下表列出查询数与显著性不同组合下的真阳性率与决策级误报率，供高风险取证场景选型。

| K | α | TPR | FPR (decision-level) |
| --- | --- | --- | --- |
| 10 | 0.05 | 0.982 | 0.061 |
| 20 | 0.05 | 0.998 | 0.047 |
| 20 | 0.01 | 0.991 | 0.012 |
| 30 | 0.01 | 0.997 | 0.008 |
| 40 | 0.01 | 0.990 | 0.004 |

该表显示查询数与显著性直接权衡置信， 10 查询在 0.05 下真阳性率为 0.982 而决策误报率为 0.061 ， 20 查询在 0.05 下为 0.998 与 0.047 ， 20 查询在 0.01 下为 0.991 与 0.012 ， 40 查询在 0.01 下保持约 99% 真阳性而误报低至 0.004 ，校准采用分块自助上界 0.53 以收紧保证，文本提示在 3 种措辞下成功率介于 0.89 至 0.96 ，换用 4 种验证器均不低于 0.92 ，最坏未见验证器仍达 0.82 ，支持随机提示避免黑名单。

### 风格解耦与高成本自适应擦除划定了哪些边界

显式绕过说话人编码器通路的风格迁移是首类边界，风格与音色解耦后指纹依赖的条件通路被旁路，成功率降至 0.55，初步实验提示需引入风格感知的课程变体，第二类是序贯叠加强攻击，将 INT4 量化与 50 轮全量微调串联后可进一步压至 0.46，但对应算力超过 200 个 A800 小时，与从头训练相当，直接侵蚀盗用动机，第三类是语种覆盖，评测仅覆盖英语，音调语言中音高承载词义，与心理声学掩蔽的交互尚未表征，不宜直接外推至多语部署。

#### 自适应攻击的代价闭环

自适应遗忘微调揭示指纹与音质的强耦合，基线成功率为 0.96 而克隆输出为 4.10 分，极轻 5 轮微调约耗 8 个 A800 小时后为 0.88 与 4.02 分，仅下降 0.08 分，轻度 15 轮约耗 22 个小时后为 0.80 与 3.86 分，中度 30 轮约耗 55 个小时后为 0.68 与 3.61 分，重度 50 轮约耗 110 个小时后为 0.55 与 3.32 分，INT4 叠加重度则为 0.46 与 3.01 分并下降 1.09 分，在 0.80 之前音质几乎完好，此后每再降 0.10 成功率同步损失约 0.25 分至 0.30 分音质，降至猜测水平时语音已无商业价值，安全主张是经济性的而非不可移除性。

检验侧以组块自举校准零假设分布以保留提示内相关性，经 2000 次重采样得到经验零假设概率落在 0.48 至 0.53 区间并取保守上界 0.53 计算阈值，将 \(K\) 设为 20 且显著性为 0.05 时需至少 14 次成功，中位验证置信分在归属样本上达 12.1，与理论值 12.4 接近，\(K\) 为 10 时真阳性为 0.982 而决策误报为 0.061，\(K\) 为 20 且显著性为 0.01 时为 0.991 与 0.012，\(K\) 为 30 时为 0.997 与 0.008，证实多查询检验可将单查询成功率转化为可辩的判定信心。

复现核对需区分三部分，选对、课程优化与检验均需自行实现，验证文本池含 50 个 5 词至 12 词的短句并取自测试集哈佛语句，每次检验无放回抽取 \(K\) 个提示，所有音频重采样至 16 kHz 单声道并峰值归一化至 −3 dBFS，首尾低于 −40 dB 的静音段切除后再送入验证器，单模型全流程约耗 6 个 GPU 小时并优化 500 步，4 个验证器的判定阈值分别为 0.62、0.58、0.60 与 0.55，推理开销仅以查询数度量，原文未披露延迟与显存。

#### 可复现性与取证选型

听感评估遵循绝对类别评分协议并转为受控实验室条件，每位受试者以 5 分制评价整体自然度并兼顾保真度、韵律与伪影，播放经校准声卡以 48 kHz 采样呈现，每节含 4 秒热身锚点与 5 组各 30 条的抗疲劳组块，组块间强制休息 90 秒，每组混入 1 条干净参考与 1 条降质锚点用于校准，另设 2 对重复呈现的捕捉试验要求前后评分差在 1 分以内，24 人中 4 人因未通过捕捉或锚点偏离被剔除，剩余 20 人性别均衡且听力正常。

每片段至少 8 人评分并以去头尾均值聚合，5 个模型共 450 条片段获得 3600 余条有效评分，评分者间一致性为 0.71，干净与带扰动的主观均值差仅 0.03 分至 0.05 分，配对检验经校正后最小值为 0.087，均未达显著水平，平均降级 0.04 分远低于 0.10 分的最小可觉差，客观侧以短时客观可懂度与神经网络平均意见分代理共同约束，确保扰动服从听觉预算。

选型上若追求低误报应采用 40 查询与 0.01 显著性以将决策误报压至 0.5% 以下并维持约 99% 真阳性，若追求低查询成本可用 10 查询筛查但需接受 6.1% 误报，部署时应随机化文本提示以避免固定触发被拉黑，强压缩与均衡会同步损伤音质，本文仅用于合法确权并要求使用者申明拥有模型所有权，研究许可之外不得用于克隆或冒充，应用前应评估语种与风格迁移风险，原文仅承诺以研究许可发布而未给出可验证的公开链接。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频重采样至 16 kHz 单声道并做峰值归一至负 3 dBFS 且修剪低于负 40 dB 的首尾静音主观听测以 48 kHz 与 24 位经耳机播放验证文本从英文短句池随机抽取前瞻延迟与 RTF 等原文未披露
- **训练与评测数据**：影子 A 在 LJSpeech 两个不交子集上做秩 16 的 LoRA 微调候选说话人含 100 名 LibriTTS 与 50 名 VCTK 每人 30 条注册语音平均基于 100 个关键对保护 5 个主流系统并以其余 4 个加商业系统为非目标
- **算力与训练耗时**：单个 NVIDIA A800 GPU 上优化 500 步并以 Adam 按初始 0.1 每 50 步衰减 0.8 单模型选对加课程约 6 个 GPU 小时验证需 10 至 40 次黑盒查询
- **核心超参数与配置**：双空间权重 0.5 嵌入权重按系统取 0.75 至 0.2 质量权重为 0.15 与 0.05 与 0.05 剪枝率 30% 与 50% 量化含 INT8 与 INT4 蒸馏学生宽度减半步长为 2 比 255 预算为 8 比 255 验证阈值分取 0.62 与 0.58 与 0.60 与 0.55
- **推理速度与部署开销**：单查询成功率 96.4% 而误报率 5.8% 20 查询在 0.05 下决策误报率 4.7% 40 查询在 0.01 下低至 0.5% 并维持约 99% 真阳性原文未披露延迟吞吐显存与参数量
- **开源产物与协议状态**：原文未给出可验证的代码仓库权重下载数据链接与演示页面需自行实现选对优化与检验三部分附录覆盖证明校准与消融细节
- **附录与补充材料要点**：附录含 Bhattacharyya 下界证明与自助校准操作点自适应擦除的算力质量权衡全部音频攻击强度主观听测的人口筛选与置信区间编解码与均衡鲁棒性跨验证器与课程消融及复现阈值等

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.236`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.236/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.236.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.236`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在5个公开TTS系统100个关键说话人对上平均FSR达0.964且FPR仅0.058，大幅超越随机对基线与同协议下跨域移植基线。

- 核心优势：完整课程强攻击FSR达0.74较无影子集成0.31提升0.43，去除解耦损失FPR由0.058升至0.187，构成直接组件消融因果证据。

- 核心优势：采用20名听众ITU-T P.808主观MOS与配对Wilcoxon检验，并以NISQA-MOS明确标注为客观代理而不冒充主观听测。

- 主要短板：正文称优化总步数T为500而附录称每阶段200步并附加PGD步长与预算，阶段里程碑与斜坡宽度tau数值未说明且对应关系未明确。

- 主要短板：验证文本池正文称100句池而附录细化为50句短句池且未解释对应关系，批量与预热调度细节缺失使课程复现不完整。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
