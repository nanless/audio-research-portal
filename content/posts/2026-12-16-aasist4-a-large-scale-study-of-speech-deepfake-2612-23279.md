---
title: "AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks"
date: 2026-12-16
draft: false
tags: [语音伪造检测, 图神经网络, 基准测试, 数据集]
categories: [论文速递]
description: "以 26,000 小时多语料训练的 W2V-BERT 2.0 加八分支图后端在 15 个公开测试集上达到 4.05% 汇聚等错误率，其差距主要来自数据与前端而非单纯增大后端，代价集中在难集、强退化与单阈值失衡上。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.23279"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "跨生成器泛化从何而来：前端、数据覆盖与增强如何决定语音伪造检测"
paper_digest_original_title: "AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.23279v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.23279v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.23279v1.pdf"
paper_digest_version_manifest_sha256: "e7a4e49dffa7489cab965254591a5b6127a624bdafee68c7efd1cf58e8f01ead"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.gnn","label":"图神经网络"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "图神经网络"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "以 26,000 小时多语料训练的 W2V-BERT 2.0 加八分支图后端在 15 个公开测试集上达到 4.05% 汇聚等错误率，其差距主要来自数据与前端而非单纯增大后端，代价集中在难集、强退化与单阈值失衡上。"
paper_digest_reader_sections: [{"heading":"为何在旧基准上接近满分仍会在新生成器与新信道上失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从波形到单句分数的三段结构与增强分支走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"加权层聚合、卷积编码器与八分支图注意力的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合数据配比、优化调度与校验选点的冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"十五个公开测试集与俄语真实信道上的汇聚错误率","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据量、增强组合与生成器家族覆盖的隔离对比","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单阈值失衡、未覆盖攻击与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["lab260, Yerevan, Armenia","BitmanagerAI, Dubai, UAE"],"name":"Kirill Borodin"},{"affiliations":["lab260, Yerevan, Armenia"],"name":"Maxim Maslov"},{"affiliations":["lab260, Yerevan, Armenia","BitmanagerAI, Dubai, UAE"],"name":"Vasilii Kudryavtsev"},{"affiliations":["lab260, Yerevan, Armenia"],"name":"German Berezin"},{"affiliations":["lab260, Yerevan, Armenia"],"name":"Ksenia Lysikova"},{"affiliations":["lab260, Yerevan, Armenia","BitmanagerAI, Dubai, UAE"],"name":"Nikita Vasiliev"},{"affiliations":["lab260, Yerevan, Armenia"],"name":"Ivan Viakhirev"},{"affiliations":["lab260, Yerevan, Armenia","BitmanagerAI, Dubai, UAE"],"name":"Grach Mkrtchian"}]
paper_digest_abstract_sha256: "08501830452f14c82e9d185167b90fb5770d8a859d74abfa04b3cacd633e32c8"
paper_digest_sidecars: {"citation.bib":{"sha256":"25eb4f3b75d8d12e0af4ea4feedcc011fbd46f70a92e243712b13ae768c5b473","url":"/audio-research-portal/client/papers/2026-12-16/2612-23279/citation.bib"},"citation.json":{"sha256":"50083b404b56e295c929eeb8770f66b7c34d92a7c485b24dbe3508cb8d6b740a","url":"/audio-research-portal/client/papers/2026-12-16/2612-23279/citation.json"},"citation.ris":{"sha256":"41804a21c92bb46b4543a89e5d09722fe0527688e15d1aea4df81e7a87aa956f","url":"/audio-research-portal/client/papers/2026-12-16/2612-23279/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"202e1157164c058229bad1bf93e167fc68476a942cb2b359951abbf7d89e8f95","url":"/audio-research-portal/client/papers/2026-12-16/2612-23279/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c219a249304fcc1524b7f67a184f29926a923a41ea4472703f6f1e1bb59f27f5"
paper_digest_api_reader_plan_sha256: "55bea503882b673fad337efb99a03585fef0537009d96fcf759eb398a9d3000c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0a9382f06b21ce53c0e21889a338bb7b17f3b32c4c97127750b095e5d2f2b939"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c1df5103fe0d324d9f1e159d12bd6d9b8c259dbbdf67da62faede904645fc2ca"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "893f54624cea11f6a0d4f4ccdcffc5b970cb2877028f1547901f3957cd046a6b"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "87ac0bd0afd580961d026581868a9bd65fbc9eefdcd7358ecc8f177ca20a1444"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 跨生成器泛化从何而来：前端、数据覆盖与增强如何决定语音伪造检测

> 英文题目：*[AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks](https://arxiv.org/abs/2612.23279v1)*

> ℹ️ 本文基于论文全文节选生成，超出分析上下文上限的内容未纳入。

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 8.0/10 | 清晰度 7.0/10 | 影响力 7.5/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Kirill Borodin：lab260, Yerevan, Armenia；BitmanagerAI, Dubai, UAE
- Maxim Maslov：lab260, Yerevan, Armenia
- Vasilii Kudryavtsev：lab260, Yerevan, Armenia；BitmanagerAI, Dubai, UAE
- German Berezin：lab260, Yerevan, Armenia
- Ksenia Lysikova：lab260, Yerevan, Armenia
- Nikita Vasiliev：lab260, Yerevan, Armenia；BitmanagerAI, Dubai, UAE
- Ivan Viakhirev：lab260, Yerevan, Armenia
- Grach Mkrtchian：lab260, Yerevan, Armenia；BitmanagerAI, Dubai, UAE

## 📌 核心摘要

**问题与瓶颈：** 任务是话语级真伪判定，输入为16 kHz录音，输出为单个分数，分数越高越倾向真实语音，用等错误率（EER，越低越好 ↓）衡量。现有检测器在ASVspoof 2019 LA上中位约1%，但在新生成器、语言与通道上汇集错误率达10%至44%，仅在该集训练的模型在余下数据上平均为18%至25%。原因是单语料训练易学到录制条件而非伪造痕迹，既有工作同时改动前端、后端、数据与增强，无法分离泛化来源，不同论文划分与计分代码不一。

**核心思路与方法架构：** 与XLS-R加AASIST路线相比，实质增量是换用W2V-BERT 2.0并加权全部25层隐状态，同时将图后端放大并改用ConvNeXt编码器与8路深分支，保留异质图与最大值合并思想。沿4.04 s裁剪追踪，波形先转为80维对数梅尔滤波器组并两帧堆叠为每20 ms一帧的160维表示，经24层Conformer得到1024维状态，25层以0.038至0.041的接近均匀权重加权平均。两层感知机映射到128维并加入时序位置编码，编码器输出64通道特征图，经池化保留21个谱节点与33个时序节点，8个各含3层异质堆叠图注意力（HS-GAL）的分支并行竞争并按元素取最大值合并，读出后以真实语音对数几率作分数。训练端到端微调全部编码器，无冻结分支。

**关键实验与核心代价：** 在15个公开测试集上，AASIST4汇集EER为4.05%，摘要称约为最佳已发布系统16.3%的四分之一，对应表内16.29%为舍入差异，在10个基准上低于1%。主导代价来自前端、数据、增强与后端：同后端下W2V-BERT 2.0加权为4.05%，低于XLS-R 300M加权的6.09%；同前端同数据同流程下将图后端换为同规模ECAPA-TDNN后从7.07%升至11.29%，原文报告相对上升约60%；关闭增强后原文报告汇集EER相对上升59%；同架构在自有混合上比在ASVspoof 2019 LA上低2.4至4.6倍。留一实验中已见类平均低于5.3%，未见TTS类为3.9%至14.8%，未见经典声码器与神经GAN声码器等达30%以上。

**适用边界与深读导览：** 结论在已覆盖的语音合成、声码器重合成、语音转换与神经编解码混合分布下成立，未覆盖对抗滤波、单元选择合成与部分商用服务等弱点，单阈值跨域时平均误差接近而拒真与纳伪分配不均，评测多用单窗裁剪。值得深读的是为何最难的ASVspoof 5、VoiceWukong与SONAR决定了前端、数据覆盖与增强的排序，而开发集排序与测试集几乎无关，以及附录D、E、F中的转移全量结果与多窗全量结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/lab260ai/AASIST4> — 链接不可用（HTTP 404）

- 模型相关资源：<https://huggingface.co/lab260/AASIST4> — 链接不可用（HTTP 401）

- 模型相关资源：<https://huggingface.co/collections/bitmanagerai-speech-lab/aasist4> — 链接不可用（HTTP 401）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何在旧基准上接近满分仍会在新生成器与新信道上失效

语音伪造检测在本轮材料中被定义为话语级二分类，每条录音只输出一个分数，分数越高越倾向真实语音，不直接输出判决，判决需要结合应用另选阈值。评价采用等错误率，即虚警率与漏警率最接近处取等得到的比率，单位为 %，既在每个测试集上单独计算，也把全部试验汇聚后计算一次。泛化设定要求测试集的生成器与语言与说话人与信道均未在训练中出现，这正是部署时真正会遇到的情形。

在 ASVspoof 2019 LA 上，中位系统已达到约 1% 等错误率，看似问题已解决。但在九个无人训练过的公开测试集上，已发布系统的汇聚错误率达到 10% 到 44%，在竞技场中仅用 ASVspoof 2019 训练的模型在剩余数据上平均为 18% 到 25%。同一模型在旧基准上接近满分，在新生成器与新语言与新信道上迅速恶化，说明单基准低错误率不能外推为跨域能力，分母不同的汇聚口径会进一步放大或缩小这种落差。

落差的第一层原因是真实语音过于单一。多数伪造语料的真实部分多为有声书或录音室朗读，模型容易记住录音条件而非伪造痕迹。为此本研究加入 VoxCeleb2 的 2,355 小时访谈与 M-AILABS 的 991 小时多语朗读，两者占训练真实语音的 62%，其余 2,028 小时来自伪造语料自带的真实部分，使真伪两类在说话人与信道上相互牵制。第二层原因是语言线索，少数高资源语言训练出的检测器可能记住语言而非合成痕迹，遇到 66 种语言时即被放大。

缺失的还有两件事。其一是真正起作用的因素不明，新方法常同时更换前端与后端与数据与增强，又只在单个语料上训练，无法分离是前端还是数据带来增益。其二是评价不可比，不同划分与不同计分代码使论文数字无法并排比较，许多检查点并未发布。本文因此同时给出新检测器、超过 80 个模型的单因素对照，以及在同一试验与同一计分流程上运行全部系统的竞技场，并发布三个针对语言覆盖与非典型语音与俄语真实信道的新基准。

### 从波形到单句分数的三段结构与增强分支走向

AASIST4 由自监督前端、小桥接与图后端 3 段串联而成。波形以 16 kHz 输入，取前 64,200 个采样点的 4.04 s 裁剪，不足者重复补足。前端输出帧级特征后，桥接把每帧映射到 128 通道并加入时间位置信息，后端在谱与时间两个维度上建图并竞争融合，最后读出 160 维特征，经丢弃与线性层得到两类对数几率，以真实类对数几率作为分数，分数越高越倾向真实，阈值比较时大于阈值判真，小于阈值判伪，取等时按大于处理。

训练时间的数据走向按概率分流。每条样本先经内存映射箭头元数据索引，到达增强门后以 0.7 走干净分支，经解码与单声道 16 kHz 预加重直接去往裁剪，以 0.3 走编码模拟分支，先经 MP3 与 Opus 8 kHz 与 16 kHz 与 G.722 与 A 律与 μ 律与 Speex 与 AMR 窄带及直通中的一种，编码概率为 0.6，再汇入预加重。随后增强层按顺序以各 0.2 的概率依次作用 9 种变换，覆盖 RawBoost 与拼接切除及时间遮罩、噪声与混响、音高与语速与增益、带通与低通与高通滤波，最后随机裁剪 4.04 s 窗口或重复补足，在 GPU 上组批。解码与编码及波形增强在 CPU 上由每 GPU 8 个进程完成，线宽对应分支概率，开发与测试数据只走干净分支。

为看清概率分支如何分流，下面放置训练时间数据流程图，请注意绿色干净分支与紫色编码分支的线宽差异，以及上方增强层五个方块的先后顺序与各 0.2 的标注，还有右下虚线框的适用范围。

![原论文 Figure 2：Training-time data pipeline.](/audio-research-portal/images/papers/2612.23279/figure-2-7923b89eca7d0741.png)

*论文图 2：训练时间数据流程：干净分支与编码增强分支的概率分流、裁剪与组批走向（原论文 Figure 2）。*

该流程直接决定训练与测试看到的数据分布。训练时约 30% 样本经历编码与波形退化，七成保持干净，测试与开发只经历干净解码与预加重与裁剪，因此训练分布宽于测试分布。右下对自监督特征的时间遮罩与特征遮罩以虚线标为仅消融使用，不进入最终流程，避免把消融分支误当作默认增强。组批后才进入自监督编码器与分类器，说明增强发生在波形与特征两个阶段，梯度只从最终交叉熵回传，不从数据管线本身更新。

### 加权层聚合、卷积编码器与八分支图注意力的分工

前端采用 W2V-BERT 2.0，将 80 维对数梅尔滤波器组两两堆叠为每 20 ms 一帧的 160 维输入，送入 24 层卷积增强变换器，每层状态为 1,024 维。不同于只取末层的做法，这里对全部 25 个隐状态学习每层一个标量再经归一化加权，训练后权重落在 0.038 到 0.041 之间，接近均匀平均。整个编码器参与微调，变量类型为连续浮点向量，结果去向是桥接。桥接为两层感知机，1,024 维到 128 维经可缩放指数线性单元，再到 128 维并以 0.1 丢弃，随后加入学习得到的时间位置嵌入，而早期实现只学习谱节点的位置信息。

后端保留异构图结构并在三处扩大。200 行 128 列的特征图被视为单通道图像，经 3 行 3 列最大汇聚后进入六个残差块，通道按 1 到 32 到 32 到 64 到 64 到 64 到 64 加宽，每个块把中间部分换为卷积下一个单元，含层归一化与 7 行 7 列深度卷积与层归一化及 4 倍扩展的逐点多层感知机与高斯误差线性单元。输出为 64 通道下 42 个谱节点位置与 66 个时间位置，经时间汇聚得 42 个谱节点加谱位置嵌入，经频率汇聚得 66 个时间节点，再经单类图注意与保留一半的图汇聚，剩下 21 个谱节点与 33 个时间节点，维度均为 64。八个并行分支各含一个异构堆叠图注意层、一次汇聚与随后两个残差相加的同类层，分支间按元素取最大值融合。读出对时间节点与谱节点及堆叠节点取最大值与均值，拼接为 160 维，经 0.5 丢弃与线性层得到两类对数几率。单类图注意温度为 2，异构堆叠图注意温度为 100，投影均为普通线性层。模型共 581.4 M 参数，前端占 580.5 M，后端为 0.78 M，约为早期 0.30 M 的 2.6 倍，其中编码器 0.38 M，八个分支 0.31 M，桥接 0.15 M。

为说明前端规模并非越大越好，下面展示金牌分组按前端划分的汇聚平均错误率，行数与列数遵循原表，不为凑列添加无来源数值。

| Front-end | Systems | Best | Median |
| --- | --- | --- | --- |
| XLS-R / XLSR-53 [8] | 30 | 6.5 | 20.2 |
| wav2vec 2.0 [9], WavLM [19], UniSpeech-SAT [20] | 4 | 20.3 | 24.1 |
| Audio LLM (Qwen2.5-Omni [134]) | 1 | 20.4 | 20.4 |
| Whisper [98] | 2 | 33.5 | 33.7 |
| No self-supervised front-end (raw, spectral, wavelet) | 9 | 36.7 | 39.1 |

逐行对比该表可见，前端是否采用自监督预训练决定了错误率下限。采用 XLS-R 的 30 个系统最好为 6.5%，中位为 20.2%，采用 wav2vec 2.0 与 WavLM 与 UniSpeech 饱和说话人感知的 4 个系统最好为 20.3%，中位为 24.1%，音频大语言模型 1 个系统为 20.4%，采用 Whisper 的 2 个系统最好为 33.5%，中位为 33.7%，无自监督前端的 9 个系统最好为 36.7%，中位为 39.1%。同一 XLS-R 族内 26 个 300 M 到 350 M 参数系统跨度为 8.4% 到 38.5%，说明结构差异远小于数据差异。层聚合属于特征融合而非样本检索，分支取最大值属于多路融合而非库检索，1 s 输入约 16,000 个采样点对应约 50 帧，其余空间维度原文未单独披露，此处不按 4.04 s 的 42 与 66 直接折算。

### 混合数据配比、优化调度与校验选点的冻结边界

训练目标为两类交叉熵，对批量内对数几率平均，不设类别权重与标签平滑与间隔，类别保持自然比例，约 4 小时伪造对应 1 小时真实。优化采用 AdamW，全部参数峰值学习率为 \(10^{-5}\)，\(\beta\) 为 \(0.9, 0.999\)，\(\epsilon\) 为 \(10^{-8}\)，权重衰减为 \(10^{-4}\)，偏置与归一化权重及一维参数不参与衰减。学习率在计划步数的前 10% 内线性上升，随后按余弦衰减，每步按全局范数 1.0 裁剪梯度。该学习率来自小配置搜索，3 乘 \(10^{-4}\) 会破坏预训练编码器，3 乘 \(10^{-5}\) 与 \(10^{-5}\) 表现接近，保留更保守的 \(10^{-5}\) 以稳定 10 倍规模的前端。

每步处理 192 个 4.04 s 裁剪，在 6 个 GPU 上每 GPU 32 个，不做梯度累积，约 13 分钟音频。加载器每轮打乱拼接后的混合集，丢弃最后不完整批次。模型在固定步数间隔上以九个开发集的汇聚试验选点，取全部开发试验一起计算的等错误率最低者，只保存最优检查点，若 50,000 步无改善则早停，发布的最优点在 312,000 步，约 60,000,000 个裁剪。并行采用全分片数据并行，参数与梯度及优化器状态分片存放，计算与参数及梯度归约均用半精度，检查点汇总为完整状态并编译加速。小规模 XLS-R 共享除前端外的配置，大规模 1 B 与 2 B 分别限 10 轮与 5 轮。冻结边界是无冻结，编码器与桥接及后端端到端同速更新，预训练编码器被轻柔微调。

数据侧混合 42 个语料共 26,000 小时，覆盖 40 余种语言。真实语音中 VoxCeleb2 与 M-AILABS 占 62%，其余 2,028 小时来自伪造语料自带的真实部分，用于对齐说话人与信道。开发集 9 个共 1,010 小时伪造与 131 小时真实，仅用于选点而不报告为结果，其中 ASVspoof 2021 的两个评测划分因参与选点而不作为测试集。测试集 15 个共 1,879 小时伪造与 1,021 小时真实，另有俄语 RUHRD 的 309 条商业克隆 1.2 小时与 61,989 条 115.5 小时真实语音，测试时每条取一个 64,600 个采样点的随机窗口，不足者重复补足。

推理与部署按单窗口计分，需要时做多窗口平均。默认每条一个 4.04 s 随机窗口，分数为真实类对数几率，整句模型只看前 4 s。测试时间平均从 1 个窗口增至 32 个窗口，在长语音上带来小幅增益，四个窗口已拿到大部分效果。竞技场要求 TensorRT 与 PyTorch 在 J-SPAW 上等错误率差在 0.25 个百分点以内且斯皮尔曼相关系数不低于 0.999，否则不予接受，并发布可复现的开放神经网络交换格式。原文未披露流式分块的前瞻窗口与缓存细节，延迟与吞吐只给出每秒片段数与总 GPU 小时数，不按惯例补足缺失温度以外的超参数。

### 十五个公开测试集与俄语真实信道上的汇聚错误率

评测协议与公平性先行。每条取一个 4.04 s 随机窗口，分数为真实类对数几率，等错误率取虚警率与漏警率最接近处。报告同时给出微观汇聚与宏观平均，前者把全部试验汇聚后算一次，分母为试验总数，大集合如 ASVspoof 5 与 VoiceWukong 主导结果，后者对每个测试集先算错误率再平均，分母为测试集个数，每个集合权重相等，两者可能背离。九个自研系统与本模型同试验同裁剪自行运行，六个多语料系统由竞技场流程在相同试验上计分，与训练重叠的单元格记为不可比，不计入聚合平均而在加权平均中按 50% 计。为公平比较，另汇聚九个无人训练过的共享测试集。

为对比汇聚错误率的数量级差异，下面放置九个共享测试集上的柱状对比，请关注蓝色本模型柱与灰色已发布系统柱的高度顺序，以及每根柱顶端的数值标注与蓝色箭头文字。

![原论文 Figure 11：Pooled EER on the nine test sets that every system was scored on and none was trained on:…](/audio-research-portal/images/papers/2612.23279/figure-10-c9e470263ec96f80.png)

*论文图 10：九个共享测试集上的汇聚错误率柱状对比：本模型与已发布检测器的数量级差异（原论文 Figure 11）。*

单面板柱状图的纵轴为九个共享测试集上的汇聚错误率，单位为 %，横轴按错误率从低到高排列各系统。最左侧蓝色柱为 3.4%，随后依次为 10.3% 与 11.3% 与 13.2% 与 14.1% 与 15.1% 与 16.1% 与 19.7% 与 20.2% 与 22.4% 与 23.3% 与 27.5% 与 29.0% 与 31.2% 与 43.9%，蓝色标注写明约为最优已发布系统的三分之一。在全部 15 个测试集上，本模型为 4.05%，而全部 15 个集上可比的最优已发布系统为 16.29%，约为 1/4。在 15 个集中 12 个最优，例外是 ASVspoof 5 上 Nes2Net 以 7.47% 优于 10.34%，以及 In-the-Wild 与 SONAR 上 DF Arena 1B 以 0.90% 优于 0.98% 与以 1.07% 优于 1.14%，差距最大的 ADD 2022 评测与 VoiceWukong 上为 2 到 3 倍领先。

为检验真实信道下的退化，下面展示俄语基准上的分组平均错误率，列遵循原表，行仅为精简子集，表前说明各列为干净与编码及噪声与混响及两者叠加的分组平均。

| Detector | Clean | Codec | Noise (N) | Reverb (R) | R + N |
| --- | --- | --- | --- | --- | --- |
| AntiDeepfake 2B [40] | 2.2 | 5.6 | 10.6 | 23.6 | 31.1 |
| AntiDeepfake 2B NDA [40] | 2.7 | 5.8 | 10.4 | 23.0 | 30.8 |

该表展示的两行为 AntiDeepfake 2B 与其无增强变体，干净分别为 2.2% 与 2.7%，编码分别为 5.6% 与 5.8%，噪声分别为 10.6% 与 10.4%，混响分别为 23.6% 与 23.0%，叠加分别为 31.1% 与 30.8%。原文完整 Table 27（本精简表未列出）还包括其余系统与本模型行，此处不据展示的两行判定同组最优。本模型的干净为 1.3%，编码为 2.1%，噪声为 4.3%，混响为 6.9%，叠加为 12.9%，最难单条件为混响加噪声后再经 8 kHz Speex 编码的 18.5%，去掉与其训练重叠的 M-AILABS 真实语音后干净仅从 1.26% 变为 1.29%。结合柱状图看，信道使所有系统上升，但本模型的起点低到即使叠加退化仍接近已发布系统的干净水平。

### 数据量、增强组合与生成器家族覆盖的隔离对比

对照研究每次只动一个因素，参考模型沿设计路径递进，选点一律用九个开发集的汇聚等错误率，测试一律单窗口计分，微观汇聚与宏观平均并报。学习率搜索固定后续全部运行，分类器比较固定 XLS-R 300M 末层与桥接，编码器比较固定加权层，图宽度与深度比较固定 4 分支两层起点，前端比较固定 8 分支三层与卷积编码器，数据量比较固定后端，跨架构迁移固定末层，单独增强组比较固定末层与 8 分支三层。开发与测试经常背离，增强组合在开发集上的排序与测试集排序的斯皮尔曼相关系数仅为 0.15，难集决定差异方向。

为观察数据量从 1% 到 100% 的收益如何趋平，下面放置错误率随混合比例变化的折线，请注意蓝色汇聚与橙色平均与灰色开发 3 条线的走势，以及 10% 处的浅色平台区与 100% 处的空心标记。

![原论文 Figure 6：EER against the share of the training mixture used (100% = 26,222 h): pooled (micro) and mean…](/audio-research-portal/images/papers/2612.23279/figure-6-2a01b97429cc157c.png)

*论文图 6：错误率随训练混合比例的变化：汇聚、平均与开发三条曲线的趋平位置（原论文 Figure 6）。*

单面板折线的横轴为对数刻度的混合比例与小时数，从 1% 的 260 小时经 5% 的 1,310 小时与 10% 的 2,620 小时到 100% 的 26,220 小时，纵轴为错误率，单位为 %。蓝色汇聚线从 9.25% 经约 7.4% 与 6.87% 与 6.20% 与 6.32% 到 6.09%，橙色平均线从 6.49% 经约 5.67% 与 4.50% 与 4.60% 与 3.82% 到 4.24%，灰色开发线从 4.07% 经约 2.96% 与 1.66% 与 1.63% 与 1.81% 到 1.66%，10% 后进入平台区。约十分之一的 2,600 小时已拿到汇聚的大部分增益，但 ASVspoof 5 从 10% 的 14.0% 到 100% 的 10.7%，SONAR 从 1.5% 到 0.16%，VoiceWukong 从 7.3% 到 6.2% 到 6.7%，在最多样化的难集上继续改善。ADD 2022 评测在 50% 的 13.6% 反而优于 100% 的 17.3%，说明小集合趋势不稳定，100% 处由末层切换为加权层带来约 0.5 个百分点的增益，不可全归因于数据量。

为衡量未见架构的代价，下面放置留一法对比，请注意蓝色已见类均值与浅带最小最大值、橙色未见类的灰线长度，以及底部整族留出的四行标注。

![原论文 Figure 7：Leave one out. Each row is one training run: blue, EER on the classes (or families) seen in…](/audio-research-portal/images/papers/2612.23279/figure-7-ba9c2854fbb1e8ce.png)

*论文图 7：留一法迁移代价：已见类均值区间与未见类误差点的灰线长度（原论文 Figure 7）。*

该图每行一次训练，蓝色为已见类的均值与最小最大值带，橙色为留出类，灰线长度即未见代价。已见类均值在 14 个族内运行中低于 5.3%，语音转换已见类不高于 0.7%。未见文本转语音中流匹配为 3.9%，非自回归变换器为 5.0%，自回归循环为 5.4%，扩散为 8.3%，归一化流为 10.3%，自回归大语言模型为 14.8%，后者生成离散语音标记再经神经编解码器解码。未见声码器中神经流为 4.2%，神经扩散为 7.1%，神经自回归为 14.5%，传统为 32.2%，对抗生成网络为 37.8%。未见语音转换三类为 22.5% 到 40.6%，而整族留出时文本转语音为 15.0%，声码器为 27.0%，语音转换为 10.8%，编解码为 17.8%。【教学例子】以增强开关为例，汇聚错误率从 6.77% 升至 10.77%，分子为两者差 4.00 个百分点，分母为基准 6.77%，均为比率且单位为 %，相除得约 59% 相对升高，结果去向是论证增强必要性而不进入梯度。同理同架构换数据可降 2 到 5 倍，单组增强均不及三组互补，四个窗口已拿到多窗口的大部分增益。

### 单阈值失衡、未覆盖攻击与复现前提

除 15 个主测试集外，五个附加基准与 66 语种库单独计分而不进入汇聚。本模型单窗口在 RuASD 与 RuASD-Hard 与 EchoOfDysarthria 与 ArA-DF 第二轮上均为 63 个已发布系统中的第一，在第一轮上以 4.72% 列第二，次于 DF Arena 1B 的 4.00%，32 窗口平均后以 3.75% 反超为第一，平均 3.98% 对次优 9.56%。中位系统在 RuASD 为 18%，其余四项超过 30%，构音障碍上三分之一系统在 40% 或更差，仅一个低于 10%。66 语种上本模型在 DeepVoice 阈值下接受 0.20% 伪造，对照中位为 18%，在 61 个系统中列第三。RuASD-Hard 上中位从 18% 升至 33%，无一已发布系统低于 10%，最优达 19.13%，而本模型从 1.26% 升至 6.94%，多窗口再降约 1 个百分点。

为看清非典型语音的构成，下面展示构音障碍基准按语言的划分，行遵循原表，列包括合成与检测划分及预测平均意见分与字错率及说话人相似度。

| Lang. | Synthetic Utt. | Synthetic Hours | Detection BF | Detection Spoof | MOS BF | MOS Spoof | CER (%) | SIM |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| en | 39,600 | 110.9 | 20,123 | 39,600 | 2.44 | 3.69 | 0.0 | 0.670 |
| ru | 30,800 | 79.8 | 2,000 | 30,800 | 3.12 | 3.81 | 3.8 | 0.766 |
| zh | 35,200 | 81.6 | 8,505 | 35,200 | 3.28 | 3.61 | 12.5 | 0.604 |
| Total | 105,600 | 272.3 | 30,627 | 105,600 |  |  |  |  |

英语合成 39,600 条 110.9 小时，检测真实 20,123 条，合成 39,600 条，真实预测平均意见分为 2.44，合成为 3.69，字错率中位为 0.0%，相似度中位为 0.670。俄语合成 30,800 条 79.8 小时，检测真实 2,000 条，合成 30,800 条，真实为 3.12，合成为 3.81，字错率为 3.8%，相似度为 0.766。中文合成 35,200 条 81.6 小时，检测真实 8,505 条，合成 35,200 条，真实为 3.28，合成为 3.61，字错率为 12.5%，相似度为 0.604。合计合成 105,600 条 272.3 小时，检测真实 30,627 条，合成 105,600 条。低秩适应的 11.0% 与零样本的 5.3% 字错率高于 50% 仍保留，62 个系统错误率跨度为 9.0% 到 74.2%，中位为 36.1%，52 个超过 20%，61 个差于各自其余数据集均值。本模型单窗口为 1.56%，32 窗口为 1.24%，约为最优已发布 8.98% 的六分之一，在 DeepVoice 阈值下接受 0.5% 伪造而拒识 12.6% 真实构音障碍语音，三份构音障碍语料均不在训练中。需注意英语真实多为多麦克风孤立词而伪造为整句，俄语伪造与真实为 15 比 1，差距部分来自语料与信道而不全是障碍本身。

为看清语言覆盖的差距，下面展示多语伪造语料的对照，行遵循原表，列为语言数与低资源语言数及系统数与小时数。

| Corpus | Languages | LRL | Systems | Hours |
| --- | --- | --- | --- | --- |
| MLAAD [87] | 51 | 29 | 140 | 687 |
| SpeechFake [49] | 46 | 21 | 40 | 4,855 |
| IndicSynth [107] | 12 | 9 | 3 | 4,000 |
| CVoiceFake [66] | 5 | 0 | 6 | 215 |
| LRLspoof (ours) | 66 | 45 | 24 | 2,732 |

该表按行给出 MLAAD 为 51 种语言、29 种低资源、140 个系统、687 小时，SpeechFake 为 46 种、21 种、40 个、4,855 小时，IndicSynth 为 12 种、9 种、3 个、4,000 小时，CVoiceFake 为 5 种、0 种、6 个、215 小时，本研究的 LRLspoof 为 66 种、45 种、24 个、2,732 小时，在语言数与低资源数上最多。结合失效分析看，对抗滤波平均为 10.8%，高于文本转语音与语音转换的 7.4%，拼接单元选择 A19 达 16.3% 为单攻击最难，VoiceWukong 中文为 2.39%，英文为 5.66%，最难英文生成器为 OpenAI 的 13.8% 与 Voicemaker 的 11.9% 与 ElevenLabs 的 9.5%。良性重采样与音量及淡入淡出不改变本模型的 0.45% 到 0.52% 水平，环境噪声在 25 分贝与 20 分贝及 15 分贝下为 1.9% 与 2.5% 与 3.3%，高斯噪声为 2.0% 与 3.1% 与 4.8%，时间伸缩轻重为 4.6% 与 6.2%，仍低于已发布系统在干净音频上的错误率。单阈值固定在开发集 1.07% 的 -0.80 处，多数集平均误差距本集等错误率在 0.1 个百分点内，除 ASVspoof 5 外在 0.7 个百分点内，但平衡失调，在 ASVspoof 5 拒识 17.0% 真实而仅放行 1.3% 伪造，在 ADD 2022 评测放行 10.5% 伪造而仅拒识 5.5% 真实，部署前需在本地真实语音上重调阈值或做分数校准。竞技场只证明分数可复现而不证明模型确由所述代码产生，训练重叠依赖申报，度量用 DeepVoice 小集阈值，前 4 s 计分不利长上下文，覆盖缺重放与部分伪造及电话语音，复现需以作者后续公开页为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，训练裁剪 4.04 s，共 64,200 个采样点，前端每 20 ms 输出一帧 160 维，桥接后为 128 维，测试采用单窗口 4.04 s，可平均至 32 个窗口
- **训练与评测数据**：42 个语料共 26,000 小时，覆盖 40 余种语言，真伪时长比约为 1 比 4，开发集 9 个共 1,010 小时伪造与 131 小时真实，测试集 15 个共 1,879 小时伪造与 1,021 小时真实，另有俄语与阿拉伯语及构音障碍等新增基准
- **算力与训练耗时**：训练使用 6 个 GPU，每步 192 个裁剪，每 GPU 32 个，约 13 分钟音频，每 GPU 8 个数据进程，参数与梯度分片并以半精度计算，竞技场侧为 5 张 16 GB 消费级 GPU，TensorRT 中位加速为 2.6 倍
- **核心超参数与配置**：AdamW 峰值学习率为 \(10^{-5}\)，\(\beta\) 为 \(0.9, 0.999\)，\(\epsilon\) 为 \(10^{-8}\)，权重衰减为 \(10^{-4}\)，前 10% 线性预热后余弦衰减，梯度全局范数裁剪至 1.0，最优检查点在 312,000 步，约 60,000,000 个裁剪
- **推理速度与部署开销**：单句输出真实类对数几率，分数越高越倾向真实，开发集汇聚等错误率 1.07% 处阈值为 -0.80，测试单窗口为 4.04 s，长语音多窗口平均再降约 1 个百分点，最准系统每秒 10 个片段，轻量对照每秒 289 至 704 个片段
- **开源产物与协议状态**：原文声称公开模型与代码及数据与竞技场，提供的三个地址当前不可用，尚不能确认代码与权重与可运行系统三件事，需以作者后续公开页面为准
- **附录与补充材料要点**：所见材料提及附录 A 至 F，覆盖完整训练数据清单与分支解释与辅助目标，以及跨架构完整结果与多窗口完整结果与竞技场补充图形，细节以原文附录为准

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.23279v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：15 集汇集 EER4.05% 显著低于最强已发布系统 16.29%，共享 9 集 3.44% 低于 10.34%，10 个基准低于 1% 且 16/20 集最优。

- 核心优势：同后端下 W2V-BERT 2.0 加权 4.05% 低于 XLS-R 加权 6.09%，同前端同数据下图后端 7.07% 低于 ECAPA 通用头 11.29%。

- 主要短板：单窗下 In-the-Wild、SONAR 与 ArA-DF Track1 等少数单集 DF Arena 1B 更优，且对抗滤波约 10.8% 与单元选择 16.3% 等仍显著偏高。

- 主要短板：长话语仅单 4.04s 随机裁剪评测，阈值跨域时拒真与纳伪分配不均，RuASD 训练重叠与转移说话人内容重叠未严控。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
