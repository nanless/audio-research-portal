---
title: "PASE: Phoneme-Aware Speech Encoder to Improve Lip Sync Accuracy for Talking Head Synthesis"
date: 2026-12-14
draft: false
description: "问题是声学特征重声学区分而轻唇形对应导致对准歧义，方法是引入音素嵌入与跨模态对比的语音唇形编码器，最强证据是主观三项与推理效率表中的对应数值，代价是参数与显存仍高于轻量方案且噪声遮挡稳健性缺少量化验证。"
tags: ["注意力机制", "对比学习", "多模态学习", "语音驱动人像视频生成"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音素感知语音编码如何缓解唇音对准歧义"
paper_digest_original_title: "PASE: Phoneme-Aware Speech Encoder to Improve Lip Sync Accuracy for Talking Head Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791380"
paper_digest_workbench_source_sha256: "46c1b3074ec6e65e41f122679eca6da43c281b8b4dd4697f1f612283becc8e14"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791380"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2504.05803v3.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "问题是声学特征重声学区分而轻唇形对应导致对准歧义，方法是引入音素嵌入与跨模态对比的语音唇形编码器，最强证据是主观三项与推理效率表中的对应数值，代价是参数与显存仍高于轻量方案且噪声遮挡稳健性缺少量化验证。"
paper_digest_reader_sections: [{"heading":"多对多映射为何让声学特征难以决定唇形","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两路流程对照与 PASE 的插入位置","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"STFT 与 GRU 、多通道唇编码器、音素级交叉融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"掩码重建与对比目标、冻结边界与推理执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测协议、主观评分、效率代价与定性趋势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yihuan Hunag"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Liu Jiajun"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yanzhen Ren"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wuyang Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zongkun Sun"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jun Xue"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d530428bfd38e8ead5c3356c7ec6bf79e4c90c76c9293b8c50a1c6aa0114acdf","url":"/audio-research-portal/client/papers/2026-12-14/conference-1a25b519e5f8af5edf221b22/citation.bib"},"citation.json":{"sha256":"2c018aa069546feb3a40acc7c2a73e3e21b25c0103e2e21770862967587c8915","url":"/audio-research-portal/client/papers/2026-12-14/conference-1a25b519e5f8af5edf221b22/citation.json"},"citation.ris":{"sha256":"08fca114b3101c88fe84f885f596f02dd0d2bf00d26c511929684e98ce2966e1","url":"/audio-research-portal/client/papers/2026-12-14/conference-1a25b519e5f8af5edf221b22/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c8d1e310313bb5071382c157af782182f2f1f5e737b009a3fcb353e28e862ab4","url":"/audio-research-portal/client/papers/2026-12-14/conference-1a25b519e5f8af5edf221b22/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791380"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791380"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791380"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791380"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2504.05803v3.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e7294af7d91a555efa7eff28b7a3446177418b859c8663a5ffc13503698ee508"
paper_digest_api_reader_plan_sha256: "4442d09b2e00a13350c5c6f4ce61f8f8c19c6dfda70ba04b4990879aaa778dc9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7c39b6d524ad66f081435c9cf888a769f0e35c4e0063a745219b4c81df519486"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d69b558793a97337de8b6a6be2da438cab3b41506c8c90e31912cc5b658f7ec7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "38405ae18a4047d2a9f6fa3beb344e5193a53c8cd253e7ba38ad47d31eb30307"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4fc045099d47188c7ffa9eec74b595ccf71871c66818860b1b040096b298d09a"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "对比学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "5967ad049bc52a802d4139c42b657fa86353e6103928301422f73388f49ba018"
paper_digest_publication_view_derivation_sha256: "e02261b37814a24f1697c3044cc5f61700a82f2fc377a0a02ccde36b0b4c21bd"
paper_digest_publication_view_article_sha256: "44ec345b6a7d7fc8da82804f331a9941a5aa3ca306f67524c699a6568ed5de52"
---

# 📄 音素感知语音编码如何缓解唇音对准歧义

> 英文题目：*PASE: Phoneme-Aware Speech Encoder to Improve Lip Sync Accuracy for Talking Head Synthesis*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791380`
> DOI：`10.1109/icme66108.2026.11791380`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791380) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2504.05803v3.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yihuan Hunag：机构信息未能从会议 PDF 纯文本可靠映射
- Liu Jiajun：机构信息未能从会议 PDF 纯文本可靠映射
- Yanzhen Ren：机构信息未能从会议 PDF 纯文本可靠映射
- Wuyang Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Zongkun Sun：机构信息未能从会议 PDF 纯文本可靠映射
- Jun Xue：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 说话头合成以语音与参考视觉为条件输入，以视频为输出，唇形准确度高度依赖语音特征。现有主流路线直接复用为语音识别或说话人识别设计的声学特征，如 DeepSpeech、HuBERT、Wav2Vec 2.0 与 Whisper，目标是增强音素在声学域的可分性。音素指区分语义的最小声音单位，视位指与音素对应的典型唇形，两者呈多对多关系，例如 /t/ 与 /d/、/k/ 与 /g/ 唇形相近但声带振动不同，同一音素 /aɪ/ 在不同情绪下唇形也不同。Mel 频谱保留 0.3 kHz 至 4 kHz 共振峰而压制 4 kHz 以上高频，25 ms 级帧分辨率难以刻画 80 ms 至 120 ms 的爆破音闭合张开动态，渲染模型仅靠特征相加或注意力做弱对齐，导致唇形不准与模糊。

**核心思路与方法架构：** 与保留渲染模型、仅替换输入特征的最接近基线相比，增量是引入独立即插即用编码器 PASE，保留 SyncTalk 与 TalkingGaussian 渲染结构不变。PASE 用短时傅里叶变换频谱保留 0 至 8 kHz 全频带细节，用门控循环单元建模音素级时序，用多通道卷积网络提取唇时空特征。沿同一音素段样本追踪，音素区间语音经 STFT 与 8 层 GRU 得到音频锚点特征，同一区间 25 fps 唇图经 CNN 得到视觉特征，训练期对二者随机掩码并重建，音素标签嵌入后与音频特征相加形成查询向量，与视觉键值做交叉注意力融合，再以对比损失拉近正对、推远负对。训练目标为对比损失加带权重的重建损失，推理时以音频分支输出驱动渲染，视觉分支不再参与，该后半为依据即插即用描述的推断，冻结范围与音素标签在推理时的来源论文未说明。

**关键实验与核心代价：** 在 NeRF 渲染下 LSE-C（唇同步错误置信度，越高越好）指标上，HuBERT 为 7.6599，PASE 为 8.7098，高于前者，原文报告相对改善为 13.7%。在同一设置下 LSE-D（唇同步错误距离，越低越好）指标上，HuBERT 为 7.1402，PASE 为 6.1255，低于前者，原文报告相对改善为 14.2%，两者均接近真值 8.8302 与 6.0570，该 13.7% 与 14.2% 口径均为 NeRF 下相对 HuBERT，不适用于 3DGS。在 3DGS 渲染下 LSE-C 指标上，HuBERT 为 5.0660，PASE 为 8.3487，高于前者。在同一设置下 LSE-D 指标上，HuBERT 为 9.2126，PASE 为 6.6705，低于前者。人工平均意见分 MOS（越高越好）上，12 名志愿者对 20 个片段按 1 分至 5 分评分，唇同步准确度 PASE 为 4.27，高于次优 HuBERT 3.17，与 LSE-C 与 LSE-D 代理指标方向一致，图像质量 4.02 与视频真实感 3.82 也均为表 V 行内最高。消融在 NeRF LMD（关键点距离，越低越好）指标上，Mel 加 GRU 为 3.1194，STFT 加 GRU 为 2.8725，低于前者。代价上参数量 PASE 为 37.7M，低于 Wav2Vec 2.0 317M，推理时间为 4.72 ± 0.2 s，长于 Wav2Vec 2.0 3.41 ± 0.3 s，显存为 2051.5 MB，低于 4805.3 MB，原文同时报告 8.8 倍参数减少与 57.3% 显存降低，其中 8.8 倍与表中 317M 与 37.7M 字面相除存在出入，原文未解释。

**适用边界与深读导览：** 结论成立前提是 LRS2 训练、Montreal Forced Aligner 音素切分、同一 25 fps 与 512 x 512 且人物居中的精心剪辑视频，以及 SyncTalk 与 TalkingGaussian 两条链路。未覆盖多身份泛化、跨语言、真实噪声与遮挡定量，以及情绪导致的同一音素多唇形残余，论文未提及在线演示。值得深读的线索是音素锚点是否增加推理依赖、STFT 全频带与 GRU 时序各自贡献如何分离、代理指标与人工评分一致性在 NeRF PSNR 例外处如何取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多对多映射为何让声学特征难以决定唇形

说话头合成的输入是语音波形与参考人脸图像，输出是与语音同步的视频帧序列。语音侧需要提供随时间变化的口型驱动信号，视觉侧提供身份与纹理先验，渲染模型负责把两路条件融合成像素。主流做法直接复用为语音识别或说话人识别训练的声学特征，例如 DeepSpeech、HuBERT、Wav2Vec 2.0 与 Whisper，把它们当作语音条件的即插即用表示。

困难在于音素与视素之间是多对多关系。原文以辅音为例列出四类发音方式，爆破音 /p/ 与 /b/、/t/ 与 /d/、/k/ 与 /g/ 唇形相近，鼻音 /m/ 与 /n/ 及 /N/ 唇形相近，擦音 /f/ 与 /v/、/s/ 与 /z/ 等同样存在相近唇形，塞擦音也有类似成对现象。同一音素在悲伤、生气、惊讶与中性表情下对应不同唇形，同一组相近唇形又对应不同音素。嘴唇只是发音系统的一部分，声道解剖显示鼻腔、硬腭、齿龈、牙齿、软腭、悬雍垂、舌、会厌、声带、声门、喉、食管与气管共同决定声音，相机只能看到嘴唇这一最直观的视觉线索。

以 /d/ 与 /t/ 为例可以走通歧义的来源。两者唇形相近，但 /d/ 是浊辅音，发音时声带振动强，/t/ 声带振动弱，声学差异显著。若编码器目标是区分音素的语言学表示，就会把两者推开。若合成目标是决定唇形，就应把两者拉近到相近的视觉特征。声学特征属于前者，渲染模型仅靠特征相加或注意力做弱对准，无法弥补这一目标错位。

第二个瓶颈是动态表示不足。原文指出声学特征常用 25 ms 帧长难以捕捉唇部瞬时变化，爆破音 /p/ 的闭合到开放过程约 80 至 120 ms，而梅尔频谱在高频段的压缩会丢掉细节，导致合成唇形模糊。擦音 /S/ 与 /s/ 在高频段能量分布不同，4 kHz 以上携带发音动作线索，0 至 4 kHz 为主的梅尔划分会削弱这类视觉相关信息。短时傅里叶变换（STFT）保留 0 至 8 kHz 全频段线性划分，因而能保留 4 至 8 kHz 的摩擦细节，结果是唇形不准、边缘模糊，甚至影响颈部等邻近区域的纹理。

### 两路流程对照与 PASE 的插入位置

理解 PASE 位置需要先看清两路流程。上路为声学驱动，语音进入声学特征提取器得到语音声学特征，参考图像进入视觉特征提取器得到视觉特征，两路一起送入视频渲染模型，输出被标注为歧义与模糊唇形。下路为 PASE 驱动，语音进入 PASE 得到语音唇形特征，参考图像仍走视觉特征提取器，两路送入同类渲染模型，输出被标注为非歧义与清晰唇形。PASE 本身是独立编码器，训练完成后替换原声学特征即可，不改渲染模型结构。

[![原论文 Figure 1：The comparison of the talking head synthesis pipeline when using acoustic features and PASE.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/28fc04ef71bb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/28fc04ef71bb/figure-1.png)

*论文图 1：声学驱动与 PASE 驱动两路合成流程对照，突出音素标签作为隐层锚点的作用（原论文 Figure 1）。*

该图把差异落在中间表示上。上路中间用整段频谱与整脸序列示意，语音与视觉之间只有双向箭头相连，缺少显式音素约束。下路中间把语音切成与音素对应的频谱块，把人脸切成唇部块，并用虚线框标出隐层音素标签序列，从 /b/ 经 /aɪ/ 直至 /k/，每个音素同时指向一段频谱与一段唇形。这种设计同时利用时间关系约束与稳定的语义层结构，让跨模态对应不再只依赖渲染端的弱融合。

从数据流看，训练阶段需要音素级对齐，推理阶段只需语音。训练时用强制对齐得到音素区间，同一音素的音频与唇帧构成正例，不同音素的唇帧构成负例。推理时不再需要唇图与音素标签，PASE 把任意输入语音映射为携带唇动信息的特征，直接驱动神经辐射场类的 SyncTalk 或三维高斯泼溅类的 TalkingGaussian。参考图像提供身份与视角先验，语音唇形特征提供口型动态，两者在渲染端按帧融合为像素，替换编码器不触动渲染器的损失与采样逻辑。原文在两类渲染框架下都替换编码器做对照，保持渲染器不变，从而把收益归因到语音表示本身。

贯穿全文的具体样本是同一人物在相近口型下的 /d/ 与 /t/。声学视角下两者应分开，唇形视角下两者应靠近。PASE 的目标就是让编码器按唇形组织特征空间，而不是按声学身份组织特征空间，后续小节沿这一样本解释张量与损失的去向。

### STFT 与 GRU 、多通道唇编码器、音素级交叉融合

音频分支首先把音素音频转成短时傅里叶变换（STFT）频谱，再送入门控循环单元（GRU）编码器。原文强调不用梅尔频谱的原因是梅尔保留 0.3 至 4 kHz 共振峰结构并压制 4 kHz 以上成分，而摩擦动作的高频细节恰好位于被压制的区间。STFT 采用线性划分并保留 0 至 8 kHz 全频段，从而保留 /s/ 与 /S/ 在 4 至 8 kHz 的差异。实现上 STFT 取 n-fft 为 512、窗长为 512、跳长为 128，逐帧谱面构成时序输入，门控机制按步更新历史信息。GRU 的作用是建模音素间的长期时序依赖，8 层堆叠输出最后一层隐状态作为语音嵌入，维度与视觉嵌入一致，便于后续按时间步对齐。

视觉分支把唇图序列送入多通道卷积网络（CNN）。原文表格给出从 15 通道输入经 32、64、128、256 直至 512 通道的逐层结构，卷积核含 7×7、5×5、3×3 与 1×1，步长含 1、2 与非对称步长，残差块穿插其中。其中第二层步长为（1，2），倒数第二层步长为（4，1），其余多为 1 或 2，填充配合核尺寸保持时空对齐。网络同时捕捉唇部空间细节与时间变化，输出与语音嵌入同维度的动态视觉特征。这里的通道指卷积特征通道数，时间维 \(T\) 指同一音素区间内的帧数，特征维 \(D\) 指每帧嵌入长度，两路特征记为属于 \(T \times D\) 的序列。

[![原论文 Figure 5：The framework of PASE.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/28fc04ef71bb/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/28fc04ef71bb/figure-5.png)

*论文图 5：PASE 训练框架，含视觉与音频编码器、随机掩码预测重建与音素级对准分支（原论文 Figure 5）。*

该框架图把 3 路输入与两大损失说清。左上音素帧经裁剪得到唇部序列再经视觉编码器得到 \(F_{v}\)，左中音素音频经 STFT 频谱再经音频编码器得到 \(F_{a}\)，左下音素标签序列 \(p_{1}\) 至 \(p_{n}\) 同时供给掩码分支与对准分支。右上对视觉与音频特征做随机掩码再预测重建，产生第一路损失。右下把音素标签经嵌入得到 \(F_{p}\)，与作为锚点的音频特征相加形成查询向量，与正负视觉特征做交叉注意力，得到正融合特征与负融合特征，再分别送入第二路损失。右上分支最小化重建误差，右下分支对正融合最小化对比距离而对负融合最大化距离，两路加权构成总目标。

#### 查询、键值与正负对的构成

- 查询侧为音频锚点加音素嵌入，键与值均为视觉特征，融合输出进入对比目标，正对拉近、负对推远。音素嵌入提供类别级锚定，使同一唇形组内的不同音素共享相近查询偏置，从而缓解按声学推开的倾向。
- 音素嵌入是类别变量的向量化表示，作用是增强对特定音素的感知，不是说话人身份标注，也不记录谁在何时说话。

#### 1 秒音频的张量去向

- 若取 1 秒语音，先按 hop-length 128 切分为 \(T\) 个 STFT 帧，帧数等于总采样点数除以 128，但原文未披露采样率，故无法换算为具体帧数。
- \(T\) 帧频谱经 GRU 得到 \(T \times D\) 音频序列，\(D\) 数值原文未披露。
- 同一音素区间内的唇帧经卷积得到同样形状的视觉序列，两者在音素级按 \(T\) 对齐后进入掩码与对比分支，掩码比例与负例数原文未披露，不按惯例补充，最终语音嵌入送往渲染模型决定唇形像素。

### 掩码重建与对比目标、冻结边界与推理执行路径

训练包含两个可微分支。预测重建分支对视觉序列 \(V\) 与音频序列 \(A\) 分别生成二值掩码矩阵，随机选择部分时间步并用可学习向量替换，被遮挡的一路或两路同时被遮挡都可能出现。掩码独立随机执行，意味着有时只遮音频、有时只遮视觉、有时双路同遮，迫使编码器利用跨模态剩余信息补全。模型需用剩余未遮挡特征预测并重建被遮挡段，重建损失度量掩码前后特征的平方误差和。该分支是辅助正则，目标是缓解过拟合，并在遮挡或模态缺失时保持稳健。

音素级对准分支是主要判别信号。对给定音素 \(p\)，对应音频特征 \(A_{p}\) 为锚点，音素标签特征 \(F_{p}\) 与之相加得到查询，正视觉与负视觉特征分别作为键值做交叉注意力，得到正融合特征与负融合特征。对比损失用相似度函数与温度系数比较正负对，拉近锚点与正融合的距离，推远锚点与负融合的距离。总目标是对比损失加权重 \(\alpha\) 乘以重建损失，\(\alpha\) 为平衡系数，温度系数与 \(\alpha\) 的具体数值原文未披露。

训练时间方向是前向时序建模，GRU 按时间步更新门与重置门累积历史信息，不存在反向采样生成像素的过程。检索与融合在此有明确分工，PASE 不做跨库检索，而是用注意力做特征融合，负例来自与锚点不对应的视觉特征，不是外部检索库。参数冻结边界方面，PASE 在 LRS2 上独立训练，接入 SyncTalk 与 TalkingGaussian 时作为语音编码器替换原特征，渲染模型按各自损失重新训练，原文未说明冻结 PASE 还是联合微调。

执行层面，已披露超参为 STFT 傅里叶点数 512、窗长 512 与跳长 128、8 层 GRU、学习率 \(5e-5\)、窗口 5 与批大小 16，其余优化器细节与训练轮次原文未披露。SyncTalk 侧用平滑平均绝对误差损失训练 60000 步并微调 88000 步，TalkingGaussian 侧用平均绝对误差损失训练 20000 步，两类训练与视频渲染均在单个 NVIDIA RTX 4090 GPU 上完成。推理时音频转 STFT 并经 GRU 编码送入已训练渲染模型逐帧合成，不需要唇图与音素标签，前瞻缓存与延迟吞吐原文未披露。

### 评测协议、主观评分、效率代价与定性趋势

评测公平性建立在同一渲染器替换编码器之上。NeRF 侧以 SyncTalk 为渲染框架，3DGS 侧以 TalkingGaussian 为渲染框架，对照编码器含 DeepSpeech、HuBERT、Wav2Vec 2.0、Whisper、AVHubert、Wav2Lip 及 PASE。训练使用 LRS2 数据集，经蒙特利尔强制对齐工具切分为音素级音频片段与对应人脸帧，唇部按 48 至 68 号关键点裁剪，语音侧提取短时傅里叶变换（STFT）谱作为输入表示，保留高频发音细节与时序动态。合成侧沿用帧率为 25 fps、分辨率为 512×512 且人物居中的剪辑视频，保证渲染条件一致。

图像保真用峰值信噪比（PSNR）衡量整体质量与学习感知图像块相似度（LPIPS）衡量细节，唇形准确用关键点距离（LMD）、唇同步误差置信度（LSE-C）与唇同步误差距离（LSE-D）衡量，其中置信度越高越好，距离越低越好。主观部分邀请 12 名志愿者对 20 个合成片段按 1 至 5 分评价唇同步准确度、图像质量与视频真实感，取平均意见分（MOS），属于人工听看评价而非神经代理分数。平均过程先在片段与评价者维度汇总，未按说话人与表情分层报告，因此不能直接外推到各表情下的稳定性。

#### 主观评分与资源占用的对照

该表直接比较同一组视频在人眼层面的三项得分，行是唇同步准确度、图像质量与视频真实感，列是 5 种语音特征。PASE 列在三行均为行内最高，Whisper 列在唇同步行仅 2.49 分，适合结合数值看人眼对唇形改善的确认程度，以及未报告离散度时的阅读局限。

| Method | DeepSpeech [4] | HuBERT [5] | Wav2Vec 2.0 [6] | Whisper [7] | PASE(Ours) |
| --- | --- | --- | --- | --- | --- |
| Lip-sync Accuracy | 2.89 | 3.17 | 2.54 | 2.49 | 4.27 |
| Image Quality | 3.82 | 3.78 | 3.89 | 3.69 | 4.02 |
| Video Realness | 3.38 | 3.42 | 3.37 | 3.19 | 3.82 |

唇同步准确度行中 PASE 为 4.27 分，高于 HuBERT 的 3.17 分、DeepSpeech 的 2.89 分、Wav2Vec 2.0 的 2.54 分与 Whisper 的 2.49 分。图像质量行中 PASE 为 4.02 分，高于 DeepSpeech 的 3.82 分、Wav2Vec 2.0 的 3.89 分、HuBERT 的 3.78 分与 Whisper 的 3.69 分。视频真实感行中 PASE 为 3.82 分，高于 HuBERT 的 3.42 分、DeepSpeech 的 3.38 分、Wav2Vec 2.0 的 3.37 分与 Whisper 的 3.19 分。该表未报告方差、置信区间与失效案例，也未做显著性检验，故只反映均值层面的领先。

该表比较同一任务下不同编码器的参数规模与资源占用，列含推理时间单位为秒、参数量单位为 M、显存占用单位为 MB，其中推理时间带正负区间。DeepSpeech 参数项记为横线而非数字，阅读时不将其与数字参数量直接排序，跨行比较吞吐时还需考虑解码流程与测试条件的差异。

| Model | Inference Time (s) | Params(M) | GPU Usage (MB) |
| --- | --- | --- | --- |
| HuBERT [5] | 3.36 ± 0.3 | 316 | 4348.2 |
| DeepSpeech [4] | 191.44 ± 3.7 | - | 523.2 |
| Wav2vec 2.0 [6] | 3.41 ± 0.3 | 317 | 4805.3 |
| Whisper [7] | 5.03 ± 0.2 | 19.8 | 1032.7 |
| PASE(Ours) | 4.72 ± 0.2 | 37.7 | 2051.5 |

推理时间方面 HuBERT 为 3.36 ± 0.3 秒，Wav2Vec 2.0 为 3.41 ± 0.3 秒，PASE 为 4.72 ± 0.2 秒，Whisper 为 5.03 ± 0.2 秒，DeepSpeech 为 191.44 ± 3.7 秒。参数量方面 PASE 为 37.7 M，小于 HuBERT 的 316 M 与 Wav2Vec 2.0 的 317 M，大于 Whisper 的 19.8 M。显存方面 PASE 为 2051.5 MB，小于 HuBERT 的 4348.2 MB 与 Wav2Vec 2.0 的 4805.3 MB，大于 Whisper 的 1032.7 MB 与 DeepSpeech 的 523.2 MB。

上述数字意味着 PASE 相对大模型有约 8.8 倍参数压缩与约 57.3% 显存下降的计算依据，但推理时间长于 Wav2Vec 2.0（3.41 s）约 38.4%，长于 HuBERT（3.36 s）约 40.5%，且 DeepSpeech 的极长推理时间与缺失参数量使跨行直接比吞吐并不公平。结合音素嵌入作为对齐锚点与交叉注意力融合的设计，资源下降主要来自轻量编码器结构，而唇形收益来自显式音素级对照，并非单纯压缩所致，代价与收益需要分开阅读。

#### 唇同步增幅与图像分布的证据

以下精简对照仅聚焦 NeRF 框架下相对 HuBERT 的变化，其余基线与真值细节以原文完整表格为准，此处不作跨列最优判定。摘要中同组数字指向声学特征对照，3DGS 下的增幅原文只定性表述为进一步放大而未给出对应数字，因此不同框架的幅度不能直接换算。

| 渲染框架 | 对比对象 | LSE-C 相对变化 | LSE-D 相对变化 |
| --- | --- | --- | --- |
| NeRF | HuBERT [5] | 提升 13.7% | 降低 14.2% |

上述 13.7% 与 14.2% 仅对应 NeRF 框架下以 HuBERT 为对照的唇同步误差置信度与距离变化，方向为置信度上升、距离下降。短时傅里叶变换（STFT）保留 0 至 8 kHz 全频段细节，门控循环单元（GRU）建模音素间时序依赖，两者协同为对照学习提供更完整的摩擦音高频与开合动态，解释了置信度接近真值视频的原因。缺少分层即无法判断对悲伤、生气、惊讶与中性表情是否一致有效，多因素同变时也不作单项归因。

散点图上排两子图为 HuBERT 的主成分分析（PCA）与 t-SNE（\(t\) 分布随机邻域嵌入），下排两子图为 PASE 的对应可视化，左侧照片给出 /d/与 /t/的相近唇形条件。先明确发声时声带振动差异大而唇形相近，再看两类点的团块分离程度，最能体现按声学区分与按唇形组织的差别，适合作为动机部分的分布证据。

[![原论文 Figure 4：Taking the phonemes /d/ and /t/ as examples to illustrate the phonemeviseme alignment ambiguity.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/755e0ed89ef6/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/755e0ed89ef6/figure-3.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 4（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：以 /d/ 与 /t/ 为例的特征散点对照，上为 HuBERT 区分明显，下为 PASE 混杂交叠（原论文 Figure 4）。*

上排子图中代表 /d/的红点与代表 /t/的蓝点形成可辨的点团分离，下排子图中两色点混杂交叠而无明显界限，这与 PASE 按唇形组织空间的预期一致。该图未给出坐标轴量纲与样本量，不能据此读出具体距离阈值，也不能将混杂程度外推为全音素集的平均间隔，结论只限于所展示的两个音素。

定性图左侧六行按 NeRF 与 3DGS 分组，列含真值与多种特征，红色框标出差异位置，右侧三组放大图分别标注模糊唇形、错误唇同步与视觉质量受损。结合真值列的开合与闭合状态观察，最能判断大幅开合下的清晰度与闭唇完整性，也能看到唇形之外的连带影响。

[![原论文 Figure 6：The qualitative results of video synthesis using different speech features.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/fd38009cf729/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/fd38009cf729/figure-6.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 6（出版显示裁切）。

*论文图 6：NeRF 与 3DGS 两渲染框架下多特征合成定性对照及 DeepSpeech 失效局部放大（原论文 Figure 6）。*

当唇部开合幅度大时 DeepSpeech 出现模糊唇形与不准唇形，闭唇时露齿而未能完全闭合，PASE 更接近真值列的开合与闭合状态。右中放大的颈部阴影表明不准唇特征会连带影响邻近区域纹理，说明唇形误差不只停留在口型本身，还会扩散到周围外观的一致性。

该图属于挑选的成功与失败示例，未报告挑选标准与失败率，不能推广为全部帧的期望表现。主观分先对 20 个片段与 12 名评价者取平均，同样未按表情与说话人分层，因此跨渲染器的合并趋势也不写成逐组结论，例外与未胜出项需要回到完整表格逐格核对。

### 假设边界、未验证条件与复现前提

方法假设音素标签在训练时可靠。强制对齐的精度直接决定正负对的纯度，若对齐边界漂移，同一音素区间会混入相邻音素的频谱与唇帧，对比目标将被噪声监督污染。原文未报告对齐错误率，也未评估跨语种、跨说话人与跨表情的泛化，LRS2 以外的分布外语音只在 NeRF 下用三项指标做了小规模验证，3DGS 下的分布外表现未量化。

稳健性结论存在证据缺口。预测重建分支声称提升噪声与模态缺失下的稳健性，但正文实验未设置加噪语音、遮挡唇图或丢帧音频的对照组，也未报告重建误差本身。消融只比较短时傅里叶变换（STFT）与梅尔、门控循环单元（GRU）与卷积的 4 种组合，未隔离音素嵌入、交叉注意力与对比损失各自的贡献，也未给出随机种子、方差与置信区间。效率表虽给出单次推理时间与显存，但未说明视频时长、分辨率、批大小与是否含渲染耗时，无法换算为实时因子（RTF）或单帧延迟。

工程选型上，若目标是最小参数与最小显存，Whisper 与 DeepSpeech 在效率表对应列分别更低，但它们的唇同步主观分与客观距离并非最优。若目标是唇同步精度，PASE 在主观三项领先，但推理时间长于 HuBERT 与 Wav2Vec 2.0，且参数仍为 Whisper 的约 1.9 倍。选择时应按部署约束权衡精度与资源，而不是默认越大越好。

复现前提方面，训练数据为 LRS2，预处理依赖强制对齐与人脸关键点，STFT 取 n-fft 为 512、窗长为 512、跳长为 128，GRU 为 8 层，学习率 \(5e-5\)、窗口为 5、批大小为 16 已披露，温度系数、重建权重、优化器与训练轮次未披露。所给材料未见附录，作者资源本次不可确认可用，因此代码是否公开、权重是否提供下载、系统是否可直接运行三件事均不能肯定。如需复现，应先补齐采样率、特征维、掩码比例与负例构造细节，再固定随机种子并补充噪声与遮挡的压力测试。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：STFT 参数为 n-fft 512 、 win-length 512 、 hop-length 128 ，频域覆盖 0 至 8 kHz 线性划分，采样率与通道数原文未披露，视频为 25 fps 与 512x512 分辨率且人物居中
- **训练与评测数据**：PASE 训练使用 LRS2 数据集，经 Montreal Forced Aligner 得到音素与时间戳并切分为音素级音频与人脸帧，唇部保留 48 至 68 号关键点裁剪，合成评测沿用已有精修人脸视频集
- **算力与训练耗时**：训练与视频渲染均在单张 NVIDIA RTX 4090 GPU 上进行，SyncTalk 训练 60,000 步加微调 88,000 步，TalkingGaussian 训练 20,000 步
- **核心超参数与配置**：音频编码器为 8 层 GRU ，学习率 5e-5 ，窗口 5 ，批大小 16 ，SyncTalk 用 SmoothL1 Loss ，TalkingGaussian 用 L1 Loss ，对比损失含温度系数与重建权重，数值原文未披露
- **推理速度与部署开销**：PASE 参数量 37.7 M ，推理时间 4.72 s ，显存占用 2051.5 MB ，其余对照见效率表
- **开源产物与协议状态**：所给材料未见代码、权重、数据或演示链接的可验证公开说明，归属明确的作者资源本次不可确认可用
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：NeRF 下 PASE 的 LSE-C 为 8.7098 高于 HuBERT 的 7.6599 约 13.7%，LSE-D 为 6.1255 低于 7.1402 约 14.2%，均接近真值 8.8302 与 6.0570。

- 核心优势：12 名志愿者 20 个片段 MOS 唇同步准确度 PASE 为 4.27 高于次优 HuBERT 的 3.17，图像质量 4.02 与真实感 3.82 亦为行内最高，与代理指标方向一致。

- 核心优势：频谱与建模消融中 STFT 加 GRU 在 6 列均为最优，NeRF 下 LMD 为 2.8725 低于 Mel 加 GRU 的 3.1194 约 8.0%，参数量 37.7M 低于 Wav2Vec2.0 的 317M。

- 主要短板：NeRF 下 SyncTalk 的 PSNR 为 32.5362 高于 PASE 的 32.2301，总体质量 SOTA 不成立，且 8.8 倍与表中 317M 与 37.7M 字面相除存在出入而原文未解释。

- 主要短板：对比损失温度系数 τ 与重建权重 α、掩码比例、相似度函数 s 具体形式及推理期音素标签来源与冻结更新边界均未说明，对比目标不可复现。

- 主要短板：验证限于同一 25fps 与 512x512 人物居中精心剪辑视频，未定量跨身份跨语言真实噪声遮挡，MOS 仅 12 人 20 片段且缺盲测协议与置信区间方差。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
