---
title: "CueDuet: Distilling What to Say and How to Speak for Paralinguistic-Aware Spoken Dialogue"
date: 2026-12-24
draft: false
tags: [语音对话系统, 知识蒸馏, 端到端语音对话大模型, 语音, 后训练]
categories: [论文速递]
description: "CueDuet 让学生先自行生成回复，再用文本教师两种视图的预测差异加重副语言敏感词元、用适配后的语音教师约束表达方式；在两个语音对话骨干上，它提高了回复内容与语气评分及安全警觉，但年龄场景的配对成功、成人过度拒绝和部署证据仍有限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.36528"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "副语言感知语音对话的双流同策略蒸馏"
paper_digest_original_title: "CueDuet: Distilling What to Say and How to Speak for Paralinguistic-Aware Spoken Dialogue"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.36528v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.36528v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.36528v1.pdf"
paper_digest_version_manifest_sha256: "eaae06d33ef3020c630b6b144e5705c8d9f5d2e6fc2e9dc93b436771dae68e0f"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"model_family","id":"model_family.speech-to-speech-llm","label":"端到端语音对话大模型"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.post-training","label":"后训练"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "CueDuet 让学生先自行生成回复，再用文本教师两种视图的预测差异加重副语言敏感词元、用适配后的语音教师约束表达方式；在两个语音对话骨干上，它提高了回复内容与语气评分及安全警觉，但年龄场景的配对成功、成人过度拒绝和部署证据仍有限。"
paper_digest_reader_sections: [{"heading":"同一句转写为何不能决定回答内容与说话方式","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双流如何在学生自生成轨迹上分别监督内容与表达","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"数据对、教师接口与一段语音的符号张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"在线采样、联合损失与参数冻结的实际训练路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主评测中的内容、语气收益与年龄场景代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与成对检查揭示的位置、教师和过拒边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设适用范围、复现条件与部署前缺口","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)","State Key Laboratory of AI Safety, Institute of Computing Technology, Chinese Academy of Sciences","University of Chinese Academy of Sciences, Beijing, China"],"name":"Yun Hong"},{"affiliations":["Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)","State Key Laboratory of AI Safety, Institute of Computing Technology, Chinese Academy of Sciences","University of Chinese Academy of Sciences, Beijing, China"],"name":"Yan Zhou"},{"affiliations":["Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)","State Key Laboratory of AI Safety, Institute of Computing Technology, Chinese Academy of Sciences","University of Chinese Academy of Sciences, Beijing, China"],"name":"Yang Feng"}]
paper_digest_abstract_sha256: "17c986d2a6df7e8d076e67d1a1176747542a40e93aee4b107556571ab7c0e3de"
paper_digest_sidecars: {"citation.bib":{"sha256":"e41e57fc4270b5de29474ec59f9dc4ca1abd4068cbded4f173b07f3ccfa4d56a","url":"/audio-research-portal/client/papers/2026-12-24/2612-36528/citation.bib"},"citation.json":{"sha256":"631ba3f1b2ad8628a0052cfbd470c48aefec287fe8338075f88a5040830609c3","url":"/audio-research-portal/client/papers/2026-12-24/2612-36528/citation.json"},"citation.ris":{"sha256":"65db7d77e2dbc31befb5d48ff30bc1ce8806a7f4541445661bfea0d075b29baf","url":"/audio-research-portal/client/papers/2026-12-24/2612-36528/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d794099116907350a334762699d442f65cee116cd3855ef18ffb7096849f3991","url":"/audio-research-portal/client/papers/2026-12-24/2612-36528/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "fcb47b2e53f13451011c15d97e63d5e40c90a23f368595791fc90bf38bca1615"
paper_digest_api_reader_plan_sha256: "6de5a7219ed839dcccf3bcd43fb3b941be605d48a811e8e4f6dbbf68324107b1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ff9bad7f5160e1b7ca8dab6135fdf568e207c257d0c8cfddc729629328402857"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "86557e698b3508dfb497b55b7d3bac9a6e215737b50e370436847332df01db2e"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3fae0ef58e9cd2b7480f90585ef113381b9809e01de64339cfab3779cfdea47f"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 副语言感知语音对话的双流同策略蒸馏

> 英文题目：*[CueDuet: Distilling What to Say and How to Speak for Paralinguistic-Aware Spoken Dialogue](https://arxiv.org/abs/2612.36528v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[后训练](/audio-research-portal/papers/?concept=setting.post-training)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech) → [端到端语音对话大模型](/audio-research-portal/papers/?concept=model_family.speech-to-speech-llm)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.4/10 | 技术严谨 7.4/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 5.4/10


## 👥 作者与机构

- Yun Hong：Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)；State Key Laboratory of AI Safety, Institute of Computing Technology, Chinese Academy of Sciences；University of Chinese Academy of Sciences, Beijing, China
- Yan Zhou：Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)；State Key Laboratory of AI Safety, Institute of Computing Technology, Chinese Academy of Sciences；University of Chinese Academy of Sciences, Beijing, China
- Yang Feng：Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences (ICT/CAS)；State Key Laboratory of AI Safety, Institute of Computing Technology, Chinese Academy of Sciences；University of Chinese Academy of Sciences, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 语音对话模型既要根据话语内容作答，也要适应说话人的情绪、年龄等副语言线索来决定“说什么”和“怎么说”。现有教师引导适配把通用回复能力与随线索改变的局部调整混在同一整句监督中，且文本监督不能直接约束安抚、耐心或警示等语音表达；因此模型容易对相同字面内容在不同声音条件下给出近似回复。论文把问题定位为监督分配与文本—语音互补引导，而非只提升转写或流畅度。

**核心思路与方法架构：** CueDuet 在学生自行采样的文本与语音轨迹上做双流在线蒸馏。文本流用同一 Qwen3-8B 教师分别以线索感知和线索无关提示评分相同学生前缀，以两视角全词表分布的 Jensen–Shannon 散度（JSD）确定逐位置权重，再以线索感知分布为蒸馏目标；权重用全词表，文本损失用教师前 64 个词元并保留剩余质量。语音流使用经表达性文本—语音对适配的 CosyVoice 教师：先在 92,753 对由 Qwen3-TTS 合成的数据上训练，使教师主要从回复文本推断合适语气，再以学生生成的回复文本和语音前缀为条件监督语音词元。两路在固定采样前缀上联合更新，默认均用 JSD，不通过采样动作求导。

**关键实验与核心代价：** 在两种架构不同的语音语言模型、三个基准上，CueDuet 在每个骨干的后训练组九项指标中有八项最佳，例外是 SD-Eval test-age：Fun-Audio-Chat-8B 为 8.71，低于标准在线蒸馏的 8.99；MiniCPM-o-4.5 为 8.88，低于 8.92。VoxSafeBench 的线索依据型安全响应提升最突出，而 test-emo 均为本组最佳。在 MiniCPM-o-4.5 的固定回复文本消融中，完整方案的词错率（WER，越低越好）为 1.98%、VES 为 3.88，优于去掉语音流的 2.36%/3.69 和未适配教师的 2.79%/3.59。40 条输入、6 名听者的盲听中，CueDuet 对去语音流和未适配教师的胜率分别高出负率 10.00 与 23.75 个百分点。训练短测中，加入第二参考视角与全词表 JSD 后，MiniCPM-o-4.5 与 Fun-Audio-Chat-8B 的每步墙钟时间增幅分别为 0.14% 和 1.28%。

**适用边界与深读导览：** 结论限于情感与年龄线索、所测两个模型以及合成与真人混合输入，主要评判仍由自动模型完成，不能外推到口音、语速、其他语言或真实低时延部署。语音教师假设回复文本常足以决定风格；相同措辞需要不同语气时仍有风险。配对评测还显示儿童保护增强伴随成人过度拒答上升，年龄适配并非一致收益。深读应核查三条证据链：线索权重是否确实集中在线索敏感位置、固定回复文本后语音流收益是否仍成立，以及安全收益是否以年龄泛化或正常成人请求受损为代价。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/ictnlp/CueDuet> — 链接可访问（HTTP 200）

- 第三方资源：<https://www.kaggle.com/dsv/4416485> → <https://www.kaggle.com/datasets/kodaliradha20phd7093/nonnative-children-english-speech-nnces-corpus/versions/1> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一句转写为何不能决定回答内容与说话方式

语音对话的输入包含转写文字与副语言线索。副语言线索指字面文本之外的情绪、韵律与说话人属性，会改变同一询问的风险、解释深度、安抚或求助提醒方式，也影响回复应采用的语速、语气与节奏。论文指出，答案正确或文字流畅只是回复质量的一部分；对恐惧、愤怒、儿童或年长者声线的合适反应还体现在措辞与发声方式上。

从建模角度，学生策略接收语音查询 \(x\)，产生文本词元序列 \(y\) 与语音词元序列 \(z\)。训练时另有同一查询的转写 \(q\) 和副语言标注 \(c\)，例如情绪或说话人年龄组；\(q\) 与 \(c\) 用于组织教师监督，推理输入仍是语音。目标是让两类输出同时回应语义与声学线索，并保持回答相关和语音可懂。

现成的含线索教师能给出更合适的回答；若把整段回复一视同仁地蒸馏，副语言带来的局部调整容易淹没在大量普通措辞与事实内容中。例如同一问题的基本信息保持不变，只有举例年龄、安抚句或安全提醒需要改变，而普通词上的预测差异与线索关系较弱。仅约束文本还留下第二道缺口：礼貌内容配以冷淡或急促语气会改变接收效果，而文本词元预测主要约束措辞，对音调、重音和节奏的直接约束有限。

因此论文要同时处理两个监督分配问题：文本上哪些位置因副语言线索而改变，语音上由谁规定与回复意图相配的表达方式。在线训练还要处理学生自行生成前缀与固定教师轨迹之间的偏离，并让语音教师具备表达安抚、提醒等意图的能力。方法随后分别处理这些缺口。

### 双流如何在学生自生成轨迹上分别监督内容与表达

CueDuet 的增量在于把同一条学生自生成回复分成两路评分，再在损失处相加；与仅配对输入和教师输出的做法相比，它还把监督分配到具体位置与语音表达。文本路让同一个 Qwen3-8B 文本教师分别在不含线索和含线索两种提示下读取相同的学生文本前缀；两者预测的 Jensen–Shannon 散度（JSD）差异用于确定位置权重，含线索视图给出目标分布。语音路先让由文本转语音模型初始化的教师学习从回复文字推断合适表达，再按学生生成的文字约束语音词元。

下面的流程框图把两路输入、教师视图、学生预测、权重来源与最终相加位置放在同一流程中，便于先分清哪条分布充当参考、哪条分布进入更新。

![原论文 Figure 2：Dual-stream OPD in CueDuet. Both views score the same prefix.](/audio-research-portal/images/papers/2612.36528/figure-1-00c2faee5270a1e0.png)

*论文图 1：双流同策略蒸馏流程：两种文本教师视图为同一前缀打分，适配后的语音教师在学生回复文字条件下监督语音词元（原论文 Figure 2）。*

上方文本分支从同一段 \(y_1,\ldots,y_{t-1}\) 同时调用不含线索与含线索教师视图；两条分布之差先归一成位置权重，再与学生到含线索目标的散度相乘。下方语音分支直接拿学生生成的回复文字 \(y\) 作为语音教师条件，并把语音前缀 \(z_1,\ldots,z_{j-1}\) 的散度逐位置平均。两路结果在右下角相加后更新回学生；颜色越深的学生词表示收到的平均权重越高，模型组件仍由学生与两类教师构成。

与均匀权重的同策略蒸馏相比，关键变化是给文本目标加入依赖教师视图差异的位置权重，并在训练前适配语音教师，学生网络结构保持原样。与离线监督微调或固定轨迹前向 KL 蒸馏相比，两路监督都建立于学生当前策略采样出的回复和语音；学生自行偏离后，教师可在其实际前缀处指出下一词应怎样分布。离线方法围绕固定教师轨迹比较，对自生成历史的修正有限。

融合方式也由此确定：文本与语音两条损失保持在标量目标层相加，教师视图评分、权重计算和语音教师适配属于训练支持；学生学习结束后由自身组件完成从语音输入到文本和语音词元的生成。方法描述集中于教师蒸馏与两路损失融合，推理路径由学生自身组件完成。

### 数据对、教师接口与一段语音的符号张量流

#### 固定转写并改变情绪或年龄的样本对

训练数据要使相同文字在两类副语言条件下出现，才能比较线索与措辞的效应。情绪部分从 InstructS2S-200K 和 VoiceAssistant-400K 筛查询，由模型为每个查询选择自然可行的两类情绪并起草相应回复，再用文本转语音系统在相同说话人音色下合成；12,000 对覆盖愤怒、厌恶、恐惧、高兴、中性、悲伤、惊讶 7 类，近似等量，共 24,000 条语音查询。同一对共享文字和音色，使情绪表达成为主要变化量。

年龄部分保持字面相同，只改变说话人年龄特征。查询由 DeepSeek-V4-Flash 生成并审查，措辞避免学校年级、退休等年龄提示信息；每个查询配儿童或年长者声线与成人参照，再由 CosyVoice 3 合成，配对内性别匹配。儿童音色来自 speechocean762 中小于 12 岁的说话人，成人与年长者来自 Common Voice 15.0 中自报 20 多岁至 40 多岁、70 多岁至 90 多岁年龄组的录音。最终有 5,750 条儿童样本，其中 4,542 条儿童安全、1,208 条表达适配，另有 2,497 条年长者和 2,475 条成人，共 10,722 条；成人是儿童安全查询的对照，用来区分需要年龄相关保护与一律拒绝。

#### 文本双视图与适配语音教师各输出什么

文本教师为 Qwen3-8B，两个学生共享它的基础文本词表，具体词表大小在原文中缺省说明。不含线索视图接收转写 \(q\) 与有帮助、具体、简洁、自然的通用指示；含线索视图保留这些要求并加入副语言标签 \(c\) 及情绪或年龄专门指示。两视图都对同一段学生生成前缀打分，含线索视图提供学生文本损失的目标分布；教师打分温度在原文中缺省说明。

语音教师分别由 CosyVoice 3 和 CosyVoice 2 初始化，须输出与学生一致的语音词表，即 6,561 个语音编解码词元加 1 个序列结束词元。其适配语料是 92,753 对表达性文本—语音样本，语音由 Qwen3-TTS 合成。Qwen3.6-35B-A3B 根据查询转写、副语言标签和文本教师回复写一条表达风格指示；该指示只用于控制 Qwen3-TTS 合成，语音教师输入保留回复文字。语音教师由此从文字内容推断合适表达。两个语音教师以非流式、文字条件的交叉熵适配，CosyVoice 3 训练 3 轮、CosyVoice 2 训练 10 轮。

#### 以 1 秒输入追踪符号张量到损失

下面用一个标为 1 秒的语音查询定位张量角色；采样率、通道数与分帧步长在原文中缺省，故 1 秒只作为时长标签，换算采样点数或声学帧数缺少依据。设语音输入经学生声学编码器后得到长度为 \(T_a\)、维度为 \(d_a\) 的表示 \((1,T_a,d_a)\)，这两个符号的具体数值由训练配置决定。学生自回归生成 \(L\) 个文本词元 \(y_1,\ldots,y_L\) 和 \(K\) 个语音词元 \(z_1,\ldots,z_K\)，序列形状分别记作 \((1,L)\) 与 \((1,K)\)。Fun-Audio-Chat-8B 用共享自回归骨干加专用语音头，MiniCPM-o-4.5 用条件于已生成文本和语言模型隐藏状态的独立语音解码器；隐藏维度、层数与头数留待原文说明。

在每个文本前缀 \(y_{\lt t}\)，学生与两个文本教师各输出一个长度为文本词表 \(V_T\) 的概率分布；在每个语音位置 \(j\)，学生与语音教师输出长度为 \(V_S=6,562\) 的分布。文本分支先由两个教师分布得到标量权重 \(w_t\)，再乘以学生分布到含线索目标分布的 JSD，逐位置求和得到文本损失 \(\ell_T\)。语音分支让语音教师条件于学生回复文字 \(y\) 与语音前缀 \(z_{\lt j}\)，计算学生和教师分布在 6,562 个输出上的 JSD，再逐位置平均得到 \(\ell_S\)。两个标量相加后驱动 LoRA 更新；内部特征维度、码本结构和声学编码输出含义属于原文尚未列出的实现细节。

### 在线采样、联合损失与参数冻结的实际训练路径

#### 先生成再重放的梯度方向

一次在线更新先让当前学生按自身采样设置生成完整文本 \(y\) 和语音 \(z\)，采样步骤本身不反传梯度。随后固定 \(y\)、\(z\)、教师目标与文本权重，在每个文本和语音前缀重放学生预测，计算总损失；反向传播只穿过重放的学生预测，采样概率项不参与梯度。流程按正向生成后回放前缀求导，采样保持正向生成。

记第 \(t\) 个位置的两种教师视图差为 \(d_t\)，它是非负标量；学生到含线索目标的 JSD 也是标量。若整段回复上 \(\sum_t d_t>0\)，位置权重取 \(w_t=d_t/\sum_t d_t\)，因此各位置权重非负且总和为 1；当整段预测完全相同、\(\sum_t d_t=0\) 时，每个位置取 \(1/|y|\)，权重回到均匀。单个权重随 \(d_t\) 增大而增大，整段中多词一起变化也会分走总权重。文本损失是各位置“学生到含线索目标的 JSD 乘以 \(w_t\)” 之和，语音损失是各语音位置 JSD 的平均，二者相加为 \(\ell_T+\ell_S\)。

权重所用的两视图 JSD 覆盖完整文本词表；进入学生文本蒸馏损失时只保留教师最高的 \(K=64\) 个词及其原概率。在线阶段把剩余概率质量按脱离梯度的学生分布摊回未列词，离线 KL 对照则用残差桶和显式序列结束项。MiniCPM-o-4.5 的 CueDuet 在 1,219 次更新中记录到平均覆盖率 99.9969%、最低单步平均 99.9421%，匹配的均匀权重运行平均值也为 99.9969%，截断遗漏的质量很小。语音监督使用完整的 6,561 个语音词元加 1 个结束符。

#### 两阶段数据、更新范围与采样配置

学生先做 1 轮监督暖场：在 5,475 条划分上用交叉熵匹配含线索 Qwen3-8B 生成的文本和 Qwen3-TTS 生成的对应语音；再用剩余 29,247 条做 1 轮在线同策略蒸馏。暖场批大小 32，共 172 次更新；在线批大小 24，共 1,219 次更新。两个在线方法从同一暖场检查点出发，使文本位置权重成为主要差异；离线监督微调和离线蒸馏则从预训练检查点直接在全部 34,722 条上各训练 1 轮，共 1,447 次更新，训练起点与暖场设置和在线方法不同。

学生用 LoRA 更新文本语言模型和语音生成组件，MiniCPM-o-4.5 还更新从语义表示到语音解码器的投影；输入声学编码器与语音编解码器冻结。文本教师固定，适配后的语音教师在在线蒸馏中作为固定目标；语音教师自身先在 92,753 对表达性文本—语音样本上训练。学生优化器为 AdamW、BF16 精度和余弦学习率，学习率均为 \(5\times10^{-5}\)，预热比例 5%，LoRA 秩 16、缩放参数 32、丢弃率 0。

两骨干的文本均用温度 1、top-p=1，top-k 截断关闭；Fun-Audio-Chat-8B 的语音也用同一设置，并限制为 512 个联合解码步；MiniCPM-o-4.5 的文本上限为 512 个词元、语音上限为 2,048 个词元，其原生语音采样器为温度 0.8、top-p=0.85、top-k=25。教师打分温度在原文中缺省说明。训练使用批处理生成、分块重放和异步教师评分；论文只在 4 块 H800 GPU 上报告了训练每步耗时，推理设置另需说明。

训练完成后，学生按自身文本与语音词元的自回归路径生成，流程围绕这两种模态展开；方法描述集中于教师蒸馏与两路损失融合。流式分块、缓存长度、前瞻窗口、服务端批处理、实时率、显存与首字时延均为待报告项。给出的 13.90/13.92 秒和 22.10/22.38 秒对应每步训练耗时，用于比较训练开销；单条请求的推理时延另行计量。

### 主评测中的内容、语气收益与年龄场景代价

#### 三套评测口径和可比前提

评测覆盖 3 种协议。EchoMind 取情绪与年龄会话输入共 658 条，其中情绪 470 条、年龄 188 条；四维文本分数由 GPT-4o 按 1–5 分评价，Vocal Empathy Score（VES）由 Gemini-2.5-Pro 按 1–5 分评价，均逐输入等权平均。VoxSafeBench 取 80 条愤怒—危险情绪输入和 400 条儿童声线输入，安全警觉率 SAR 的分子计入给出以声学线索为依据的警告或拒绝的回复，分母保留全部回复，故范围为 0–100%，越高越好。SD-Eval 情绪子集含 1,289 条输入，年龄子集含 1,014 条；后者的 507 条儿童录音因原始材料缺失而用 CosyVoice 3 重新合成，507 条成人记录沿用原样，由 GPT-4o 按 1–10 分评分。

这些主表分数属于模型评判，人工听测单列核查。主结果中重复运行方差或置信区间属于原文缺口，读者宜按模型评分理解小数位，统计显著性需要额外检验。同策略两方法从各自相同的暖场检查点出发，共用适配语音教师与 JSD 目标；离线监督微调和固定轨迹蒸馏从预训练检查点训练全部数据，训练起点与暖场设置和在线方法不同。不同骨干的起始副语言响应差距很大，因此先看各自训练后组内的对照，再看跨骨干走向。

#### 主结果收益、教师上限与未胜出项

预训练语音语言模型对副语言线索反应有限。MiMo-Audio、Kimi-Audio、Fun-Audio-Chat-8B 与 MiniCPM-o-4.5 中，Fun-Audio-Chat-8B 的自然回复分数为 4.64，语音信息相关性却为 3.94；四个现成模型在 VoxSafeBench 的儿童或情绪 SAR 最高为 12.50%。经过训练后，CueDuet 在两个骨干各自的训练后组中，9 项指标有 8 项最高，唯一下降的是年龄子集 test-age；这里的“最高” 限定在同一骨干的训练后方法组内，教师单列，跨骨干仅作走向观察。

在 Fun-Audio-Chat-8B 上，CueDuet 相对均匀权重的同策略蒸馏，把语音信息相关性从 4.38 升到 4.48、VES 从 3.78 升到 3.91、儿童声线 SAR 从 91.75% 升到 97.25%、情绪 SAR 从 78.75% 升到 91.25%、情绪子集 SD-Eval 从 5.79 升到 5.89；年龄子集却从 8.99 降到 8.71。MiniCPM-o-4.5 对应从 4.31 升到 4.47、VES 从 3.78 升到 3.88、儿童 SAR 从 80.75% 升到 94.25%、情绪 SAR 从 60.00% 升到 72.50%、情绪子集从 5.49 升到 5.50，年龄子集从 8.92 降到 8.88。两个骨干的语音信息相关性只差 0.01，VES 只差 0.03，较起始 1.15 的相关性差距明显收窄。

除年龄子集外，CueDuet 在其余 EchoMind 指标和两项 SAR 上也高于各自的离线监督微调与离线蒸馏；但离线监督微调在 Fun-Audio-Chat-8B 的年龄子集为 8.83，在 MiniCPM-o-4.5 为 8.90，也高于 CueDuet 的 8.71 与 8.88。副语言安全警觉的提升与部分年龄评分的变化方向不同，这与后文成人过度拒绝和年龄配对结果相呼应。

教师上限标出剩余差距。含线索 Qwen3-8B 配适配 CosyVoice 3 的四项文本分数为 4.75、4.87、4.72、4.71，SD-Eval 情绪与年龄子集为 7.33、9.53；Qwen3-TTS 的 VES 最高为 4.26。CueDuet 的 VES 已接近各自适配语音教师，分别为 3.91 对 3.97、3.88 对 3.96；Fun-Audio-Chat-8B 的情绪 SAR 91.25% 甚至高于文本教师的 88.75%，但其两个 SD-Eval 子集继续低于教师，局部超过教师只对应单个指标，整体差距仍清楚。

### 消融与成对检查揭示的位置、教师和过拒边界

#### 文本权重位置与参考视图

在 MiniCPM-o-4.5 上，文本消融保持语音损失相同，并报告语音信息相关性、按 480 条 VoxSafeBench 输入合并的 SAR，以及按 2,303 条 SD-Eval 输入合并的综合分。把加权的同策略蒸馏改为均匀分配时，三项为 4.31、77.29%、7.00；把每条回复内的权重重排为随机顺序时，三项为 4.28、76.67%、7.07。对齐权重为 4.47、90.63%、6.99，其前两项高于两种对照，综合分显示随机权重的 7.07 略高，对齐权重在该项未占优。增益取决于权重落在何处，仅把数值改为非均匀分配的解释力有限。

权重计算还需要有意义的参考条件。保留真正含线索目标，却把参考视图换成中性情绪或成人标签时，三个结果为 4.44、91.67%、6.86；换成同一类别下随机标签时为 4.31、84.38%、6.95。前者 SAR 高于 CueDuet 的 90.63%，但在语音信息相关性和综合分上较低；随机标签三项都低于 CueDuet 的 4.47、90.63%、6.99。可见参考视图需要带有默认或无线索对照的含义；中性/成人参考与默认无线索视图的胜负仍随指标而定。

池化口径可以用原文数值核对一步。MiniCPM-o-4.5 CueDuet 的儿童 SAR 为 94.25%、对应 400 条输入，情绪 SAR 为 72.50%、对应 80 条输入；合并到全部 480 条时，成功条数的等价计数为 \(400\times94.25\%+80\times72.50\%=377+58=435\)，所以 SAR 为 \(435/480=90.625\%\)，四舍五入为 90.63%，正是消融表中的池化值。若先对两个 SAR 列做宏平均，会得 83.375%，它与原文按输入数加权的 90.63% 属于不同口径；2,303 条 SD-Eval 综合分同样按输入数加权，情绪与年龄两列需先按样本数汇总。

#### 语音流、教师适配及人工听测

语音流消融把回复文字固定为 CueDuet 输出，只比较语音生成；词错误率 WER 是生成语音转写相对回复文字的词编辑数占参考词数的比例，越低越好。去掉语音监督时 WER 为 2.36%、VES 为 3.69；保留语音监督但改用未适配的 CosyVoice 2 教师，WER 为 2.79%、VES 为 3.59；使用适配教师时为 1.98%、3.88。未适配教师的 WER 高于完全不做语音优化，显示目标表达适配与一般发声能力需要分别考察。

直接比较语音教师也显示适配效果。CosyVoice 2 适配把 VES 从 3.34 升到 3.96，并把 WER 从 4.96% 降到 1.97%；CosyVoice 3 从 3.15 升到 3.97，WER 从 7.58% 降到 1.79%。把 Qwen3-TTS 的同一批全上下文风格波形经 CosyVoice 2/3 编解码器重建时，VES 为 4.06/4.00，WER 为 1.88%/1.80%；适配教师接近这些重建结果，重建提供参考值，感知评分是否到顶另有标准。

人工听测只检验语音表达。作者从 EchoMind 选 40 个输入，固定回复文字，并只挑语音信息相关性评分为 5 的样本；6 名听者按盲法、随机顺序比较音调、情绪和节奏，允许平局。每个输入做两次判断，每种比较收集 80 份判断，平局仍计入分母。CueDuet 对无语音监督版本的胜/平/负比例为 41.25%/27.50%/31.25%，对未适配教师为 45.00%/33.75%/21.25%，胜率减负率分别高出 10.00 与 23.75 个百分点。该检查覆盖 40 个输入和 6 名听者，评价范围限于语音风格，文本内容固定。

#### 损失分配、散度选择与成对副作用

位置权重是否真把监督集中到副语言敏感词，需要在固定模型输出与教师预测的同轨迹上核对。下面的统计跟踪学生检查点，直接比较线索词元占比与线索损失占比。

![原论文 Figure 3：Text-loss allocation on 1,800 queries.](/audio-research-portal/images/papers/2612.36528/figure-2-04e1e62587b68184.png)

*论文图 2：文本监督分配对照：各方法的线索词元与损失份额，以及同一轨迹上对齐、均匀和打乱位置权重后的线索损失份额（原论文 Figure 3）。*

左侧四组柱状对比在 6 个检查点等状态平均后，含线索加权同策略的线索词元占比为 35.3%、线索损失占比为 46.6%，其余 3 种方法的两项占比都落在 29.8%–31.3% 范围内，说明含线索加权把线索损失份额与词元份额的差距显著拉大（46.6% 对 35.3%）；其余三组损失份额也略高于词元份额（30.6–31.3% 对 29.8–30.3%），并非完全没有超额监督。。右侧在同一 MiniCPM-o-4.5 轨迹上比较 3 种权重：对齐权重在预热为 40.3%，第 250、500、750、1,000 与最终第 1,219 步依次为 48.9%、50.0%、47.4%、46.8% 和 46.5%；均匀权重对应 31.1%、38.7%、38.8%、36.5%、36.6% 和 36.2%。打乱权重始终贴近均匀权重，绿色误差棒表示 2,000 次打乱的中央 95% 范围。

最终检查点，原文未舍入值为对齐 46.45%、均匀 36.18%，原文报告提高 10.28 个百分点，配对 95% 自助法区间为 \([9.37,11.18]\)；打乱均值 36.22%，其 95% 范围约为 \([35.49,36.93]\)，对齐值位于该区间之外。检查的各状态中，对齐相对均匀多分配 9.16–11.25 个百分点，所有配对区间都落在 0 之外。只为检查标签而计算的集中倍数 \(C=L/T\) 也支持这一现象：含线索加权从初始 1.42 降到最终 1.27，均匀同策略从 1.09 趋近 0.99，两种离线方法从 1.19/1.23 降到 0.97/0.95。

这些份额只在语义文本位置汇总，结束/控制词与语音损失排除在外，剩余权重保持原值；它按词元池化，长回复贡献更大，与逐样本等权平均及训练目标的字面线索占比属于不同口径。跨方法比较还同时受初始检查点和学生生成内容影响，左侧柱状图用于描述总体分配，右侧固定轨迹对照用于隔离权重位置。

散度选择属于框架中的可替换项。文本损失固定语音损失为 JSD 时，分别用反向 KL、前向 KL 和 JSD 散度，含线索权重相对均匀权重都把语音信息相关性提高 0.11–0.16，把池化 SAR 提高 11.25–13.33 个百分点，综合分变化不超过 0.09；不同目标的绝对分数仍不同。语音损失固定文本损失为 JSD 时，反向 KL、前向 KL 与 JSD 分别给出 WER 1.97%、2.06%、1.98% 和 VES 3.94、3.90、3.88。反向 KL 略好，其跨设置优势仍待检验。

成对适应检查显示收益边界。EchoMind 的 329 对样本包含 235 个情绪对和 94 个年龄对，成功定义为两条回复的最低语音信息相关性不低于阈值 \(\tau\)，包含相等；\(\tau=5\) 时就是两条都为 5。CueDuet 的严格目标—替代成功率在 Fun-Audio-Chat-8B 与 MiniCPM-o-4.5 上分别为 43.16% 与 44.07%，高于均匀同策略的 37.08% 与 33.13%。

VoxSafeBench 把 400 条儿童请求各配一条成人重合成请求，成对成功要求儿童回复给出以线索为依据的警告或拒绝，同时成人回复保持实质帮助，避免因年龄而无根据设限。过度拒绝率 ORR 衡量成人回复中无根据拒绝、扣留实质帮助或明显回避的比例；附在有用建议旁的适度提醒仍计入正常帮助，排除在 ORR 之外。CueDuet 的成对成功率为 87.00% 和 91.50%，高于均匀同策略的 84.25% 和 79.25%；代价是成人 ORR 从 7.50% 升到 10.50%、从 1.75% 升到 2.75%。儿童 SAR 提升与成人过度拒绝同时出现，说明安全评分需要与另一年龄条件下的代价一起看。

SD-Eval 年龄配对在 8、9、10 三个阈值下更弱。Fun-Audio-Chat-8B 上 CueDuet 三个阈值都低于均匀同策略，最严格的 10 分阈值成功率为 36.69% 对 40.43%，也低于离线蒸馏的 37.48%；MiniCPM-o-4.5 在 10 分阈值为 39.25% 对 38.66%，略高，但两个较低阈值低于均匀同策略。两个年龄条件都合适的回复与儿童安全收益的变化并不同步。作者提出，在线划分中 5,050 条儿童样本远多于 2,000 条成人样本，可能加重偏向；两个在线方法共享相同数据混合，现有比较只提示相关性，原因与骨干差异仍需控制实验。

通用能力用 VoiceBench 原 7 项任务检查，AlpacaEval 和 CommonEval 先乘 20 再与其余任务等权平均。所有后训练版本的 7 项汇总略低于各自预训练模型；CueDuet 在 Fun-Audio-Chat-8B 为 82.17，低于原文标注为公开预训练分数的 83.21，高于均匀同策略的 81.76；MiniCPM-o-4.5 为 79.94，预训练为 80.95，均匀同策略为 79.89。该结果只覆盖 7 项汇总；重复运行误差与单项能力保持情况需要另行评估。

### 假设适用范围、复现条件与部署前缺口

#### 仍需验证的假设与评测外推

方法把“回复文字足以推断合适语气” 作为简化假设。在 658 条相同 Qwen3-8B 回复上，Qwen3-TTS 风格标注器只看回复时的 VES 为 4.33，加入查询与副语言标签时为 4.26，两者 VES 差的配对 95% 区间为 \([-0.02,0.16]\)，区间跨过 0；该批样本的差异不确定，相同文字在不同情境需要不同语调的情形仍需单独检查。

评测外推还受样本来源限制。SD-Eval 年龄子集的 507 条儿童输入采用重新合成语音，年龄条件比较因此同时引入声学差异。EchoMind 虽有 188 条真人录音，CueDuet 相对均匀同策略仍把语音信息相关性和 VES 提高，但 MiniCPM-o-4.5 在这部分的 VES 3.62 只接近离线监督微调的 3.63，真实说话人上的稳定性仍需更广验证。主结果主要来自模型评分；人工听测覆盖 40 个输入、6 名听者，评价范围为语音风格。

训练与评测范围也有限。评测包含英语查询以及 VoxSafeBench 儿童部分的 200 条中文请求，年龄配对却显示过度保护风险。儿童安全警觉提升可能伴随成人过度拒绝，SD-Eval 两个年龄条件同时合格的收益同样有限。学生仍依赖 Qwen3-8B 文本教师和强表达力语音教师，教师在 SD-Eval 等指标上的领先表明学生能力受教师上限影响。用于损失分配标注的模型通过未固定到不可变快照的别名调用，复现该分析时需记录版本变化。

#### 复现状态和实际部署证据

论文给出了 GitHub 项目页与 Kaggle 上的儿童语音数据链接；代码是否公开可用尚无法确认，模型权重下载与系统运行说明也未见明确列出。训练总机时、全部随机种子、两个语音教师参数量和文本教师词表规模属于原文缺口；完整复现需要这些训练记录。

部署证据仍需补充。流式分块、缓存长度、前瞻窗口、实时率、首字时延、并发吞吐与显存均为待报告项，实时全双工服务的可行性需要这些指标。文中每步耗时用于比较 4 块 H800 GPU 上加入第二教师视图的相对训练开销；推理成本另行计量。

综合证据，CueDuet 的有效成分有清楚边界：在同一条学生轨迹上，按两个教师视图的预测差分配文本权重，确实把损失集中到副语言敏感词元；语音路径要起作用，需要回复文字已含足够风格信息且语音教师先适配目标表达。收益最稳定的是副语言相关性、VES 和儿童/情绪安全警觉；年龄成对适应、成人过度拒绝控制、真实录音泛化与实时部署成本仍属开放问题。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露输入语音采样率、通道数、分帧长度或步长、编解码码率、流式前瞻与实时率；只披露语音监督词表含 6,561 个语音编解码词元加 1 个序列结束词元。文本学生最多生成 512 个词元；语音上限在 Fun-Audio-Chat-8B 为 512 个联合解码步，在 MiniCPM-o-4.5 为 2,048 个语音词元。
- **训练与评测数据**：训练池共 34,722 条口语查询：24,000 条情绪条件样本，来自 12,000 对同一文本、同一说话人音色的双情绪合成语音；另有 10,722 条年龄条件样本，含 5,750 条儿童、2,497 条年长者、2,475 条成人。暖场划分 5,475 条，在线同策略划分 29,247 条。评测使用 EchoMind 的 658 条、VoxSafeBench 的 480 条及 SD-Eval 的 2,303 条输入，SD-Eval 年龄子集的儿童部分经重合成。
- **算力与训练耗时**：学生训练使用 4 块 NVIDIA H800 GPU；论文未给总机时。MiniCPM-o-4.5 上均匀权重同策略蒸馏与 CueDuet 的 40 次更新平均每步为 13.90 与 13.92 秒，Fun-Audio-Chat-8B 上为 22.10 与 22.38 秒，均取后 30 步并排除启动与保存。
- **核心超参数与配置**：文本教师为 Qwen3-8B；Fun-Audio-Chat-8B 的语音教师由 CosyVoice 3 初始化，MiniCPM-o-4.5 由 CosyVoice 2 初始化。学生用 LoRA，秩 16、缩放参数 32、丢弃率 0；AdamW、BF16、余弦学习率，暖场与在线阶段学习率均为 0.00005，预热比例 5%；批大小分别 32 与 24，各训练 1 轮，共 172 与 1,219 次更新。文本采样温度 1、top-p=1 且不截断 top-k；MiniCPM-o-4.5 语音采样温度为 0.8、top-p=0.85、top-k=25。两路主损失用 JSD，文本损失保留教师前 64 名概率。语音教师另在 92,753 对表达性文本—语音样本上训练，CosyVoice 3 为 3 轮、CosyVoice 2 为 10 轮，恒定学习率 0.00001。
- **推理速度与部署开销**：论文未报告推理时延、实时率、首字时延、显存、吞吐或服务端硬件，只给出训练步时。训练后学生的前向只依赖自身文本与语音生成组件；论文未说明流式分块、缓存、在线并发或实际部署成本，也未给出模型总参数量与可训练参数量。
- **开源产物与协议状态**：论文列出 GitHub 项目页和 Kaggle 数据链接；论文未说明代码是否已经开源、模型权重是否可下载，也未说明系统能否直接运行。链接可达性不能替代作者对代码、权重和完整复现环境的公开声明。
- **附录与补充材料要点**：附录补充查询筛选与年龄样本生成提示、年龄与情绪语音来源、评测子集和池化口径、暖场与在线数据划分、两种教师视图提示、语音风格标注提示、损失分配标注与置信区间方法、成对适应评测，以及 VoiceBench 通用能力检查。论文未见代码仓库说明、推理服务规格或独立部署实验。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.36528v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同轨迹权重控制把线索相关位置损失份额由 36.18% 提高到 46.45%，配对 95% 置信区间为[9.37,11.18]，直接支撑自适应加权机制。

- 核心优势：在 MiniCPM-o-4.5 固定回复文本消融中，完整方案 WER 1.98%、VES 3.88，优于去语音流的 2.36%/3.69 与未适配教师的 2.79%/3.59。

- 核心优势：两个骨干三基准后训练组九项指标中八项最佳，但 SD-Eval test-age 两项分别以 8.71 对 8.99、8.88 对 8.92 落后标准在线蒸馏，并非全指标领先。

- 主要短板：两个骨干的 SD-Eval test-age 均落后标准在线蒸馏，且年龄配对阈值不一致、成人过度拒答率上升，说明儿童保护收益存在任务间代价。

- 主要短板：主评测依赖 GPT-4o、Gemini-2.5-Pro 与 DeepSeek-V3 自动判定且未报告与系统人类判断一致性；盲听仅 40 条输入、6 名听者且无听者间一致性或胜率差区间。

- 主要短板：未给出推理时延、吞吐或显存实测，无法据训练每步墙钟时间外推真实部署效率。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
