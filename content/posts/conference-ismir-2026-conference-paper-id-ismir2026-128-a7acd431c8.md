---
title: "TART: A Modular Tool For Technique-Aware Audio-To-Tablature Guitar Transcription"
date: 2026-12-14
draft: false
description: "针对表现技法缺失与弦品多解性及真实噪声泛化不足，塔特以四阶段流程实现音频到指板谱转写，在四个零样本评测上取得平均 81.35% 音频到 MIDI F50 与 71.8% 弦品 Tab F1，端到端 Tab F1 为 54.08%，代价是第一阶段误差向后传播约 17.75 个百分点。"
tags: ["CNN", "Transformer", "音频分类", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "表现技法感知的吉他音频转指板谱工具解读"
paper_digest_original_title: "TART: A Modular Tool For Technique-Aware Audio-To-Tablature Guitar Transcription"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-128"
paper_digest_workbench_source_sha256: "5628d8c91ef707f2fc0584af88ad7af0d8c54b79b5226666f7a9aa1a87f02c31"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_128.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1jQlfI7laRqhn9cb7dKXJPoqsUNWzrys5&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对表现技法缺失与弦品多解性及真实噪声泛化不足，塔特以四阶段流程实现音频到指板谱转写，在四个零样本评测上取得平均 81.35% 音频到 MIDI F50 与 71.8% 弦品 Tab F1，端到端 Tab F1 为 54.08%，代价是第一阶段误差向后传播约 17.75 个百分点。"
paper_digest_reader_sections: [{"heading":"吉他转谱为何比钢琴更难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段流程与一路波形的分合路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频到 MIDI 与九类技法分类器","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频条件弦品分配与受约束解码","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"零样本评测协议、分类器对照与误差传播","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"未验证边界、失效模式与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of California, Berkeley"],"name":"Akshaj Gupta"},{"affiliations":["University of California, Berkeley"],"name":"Hwi Joo Park"},{"affiliations":["University of California, Berkeley"],"name":"Andrea Guzman"},{"affiliations":["University of California, Berkeley"],"name":"Shamak Gowda"},{"affiliations":["University of California, Berkeley"],"name":"Samhita Konduri"},{"affiliations":["University of California, Berkeley"],"name":"Jiachen Lian"},{"affiliations":["University of California, Berkeley"],"name":"Robin Netzorg"},{"affiliations":["University of California, Berkeley"],"name":"Gopala Anumanchipalli"}]
paper_digest_abstract_sha256: "04ec19e00fc59cf97672543b9eb6323e9cfa738a00eff4753be67285361d7cc3"
paper_digest_sidecars: {"citation.bib":{"sha256":"ec3e9d24e28f742cc437705c3d63845669fa568ab16dc970cdb0ed1ff6116909","url":"/audio-research-portal/client/papers/2026-12-14/conference-a7acd431c8d23ce781acfcee/citation.bib"},"citation.json":{"sha256":"6a8b9e65359d13f2f5f4a5913a3f188d4f941c90809c732b8a5c1b17ff96be8a","url":"/audio-research-portal/client/papers/2026-12-14/conference-a7acd431c8d23ce781acfcee/citation.json"},"citation.ris":{"sha256":"ab47223723e7c90b7d6aca5d94377351c14071bf5f0e367a5855b48b75f18c80","url":"/audio-research-portal/client/papers/2026-12-14/conference-a7acd431c8d23ce781acfcee/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5209879ef6e1a8132a9e1215a1c5196dc4b38f261b1c84f08b84b7d24a12ccea","url":"/audio-research-portal/client/papers/2026-12-14/conference-a7acd431c8d23ce781acfcee/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-128"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_128.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1jQlfI7laRqhn9cb7dKXJPoqsUNWzrys5&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "37d3359fce273705b9f9f5be986f82e928b91a3688b91799c53b6442cc1691d3"
paper_digest_api_reader_plan_sha256: "ac2eb3e9f61d0c223365bfb9a36816b07ec4047f724e955e0845a7bf1b19283d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2c488ede2fe9ee31599c24e9362611fbb338ba3733b9828395b3f2a8097cd3ca"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5acbb06896ba3125d207165352d14ea7afb1c23c365438cd8b9dced988fc4384"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "06ade8c7a973e5ed17ec763aaa081d7f1d2e43110bf97e9948b7d1fb82cebfaa"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "05cf97d2d1e4bfc2b16664d0a87b61bd33a0ec2ef77164fa70f63addca2af669"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 表现技法感知的吉他音频转指板谱工具解读

> 英文题目：*TART: A Modular Tool For Technique-Aware Audio-To-Tablature Guitar Transcription*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-128`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_128.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1jQlfI7laRqhn9cb7dKXJPoqsUNWzrys5&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Akshaj Gupta：University of California, Berkeley
- Hwi Joo Park：University of California, Berkeley
- Andrea Guzman：University of California, Berkeley
- Shamak Gowda：University of California, Berkeley
- Samhita Konduri：University of California, Berkeley
- Jiachen Lian：University of California, Berkeley
- Robin Netzorg：University of California, Berkeley
- Gopala Anumanchipalli：University of California, Berkeley

## 📌 核心摘要

**问题与瓶颈：** 自动音乐转录（AMT）指将录音转换为 MIDI 或指板谱等符号表示的过程，吉他转录要求从原始吉他音频波形输出含音高、起止时间、弦品位置与演奏技巧的可演奏谱。现有路线有三处失效，一是忽略滑音、推弦与打击等表情技巧，已有固定长度前馈分类器丢弃了区分相似技巧的时间动态。二是吉他具有音高冗余，即同一音高可在多组弦品组合上演奏，仅用符号音高序列无法利用弦径、张力与泛音结构带来的音色差异，导致指法不符合演奏者实际选择。三是多数模型仅在干净录音上训练，对电吉他拾音、失真与消费级噪声泛化差，混响抹平攻击瞬态或均衡去除关键谐波会直接破坏音高跟踪。

**核心思路与方法架构：** 与纯符号 Fretting-Transformer 基线相比，TART 的实质增量是保留 T5 编码器-解码器符号翻译主干并在其编码器侧前置逐音符音频嵌入，以音色线索消解音高冗余，同时保留变调夹与调弦条件词元。四阶段为串行流水线，第一阶段用高分辨率 CRNN 将 16 kHz 音频的对数梅尔谱图（100 fps，229 个梅尔带）映射为 MIDI 事件集合，结构不变而只改训练与后处理。第二阶段截取每音符音频块，按 22.05 kHz、FFT 窗 1024、23 ms 跳长提取 40 维 MFCC 加 40 维对数梅尔带加 12 维色度的 92 维序列并统一为 128 × 92 张量，送入时序 CNN-BiLSTM 得到九类技巧标签。第三阶段对同音符另取起始点附近 200 ms、64 梅尔带的对数梅尔谱经轻量 CNN 编码为音频词元，以连续块置于条件词元之后、MIDI 词元之前由自注意力融合，主干由 dmodel = 128、3 层扩大为 dmodel = 256、6 层、8 头、约 15M 参数并用门控 GELU，推理用束宽 4 的约束束搜索保证乐理与手展距。第四阶段合并技巧、弦品与 BeatNet 节拍估计后经 1/16 音符网格量化渲染为 MusicXML 谱，全链训练与推理划分按阶段分别说明，未说明流式或严格因果。

**关键实验与核心代价：** 在零样本音频到 MIDI 四基准平均 F50 ↑（起始容差 ±50 ms，音高容差 ±50 音分）下，TART 为 81.35%，高于最优前基线 Riley et al. 的 74.68%，正文称高 6.67 个百分点。分基准看，GuitarSet 上 Riley et al. 为 88.10 高于 TART 的 87.40，为唯一例外，正文写作 88.1% 对 87.4%，属精度差异；EGDB 上 TART 为 79.00 高于 68.90，Noisy GuitarSet 上 82.20 高于 74.20，Noisy EGDB 上 76.80 高于 67.50，正文称分别高 10.1、8.0 和 9.3 个百分点。在 Oracle MIDI 输入的弦品分配平均 Tab F1 ↑（要求起始、音高与弦编号同时正确）下，AudioFret 正文为 71.8%，表 5 Oracle 平均为 71.83，属精度差异，高于原始 Fretting-Transformer 的 63.3%，其中放大纯符号主干为 67.0%，正文称增益 3.7 与 4.8 个百分点，总计 8.5 个百分点，并报告音高准确率为 100.0%。统一九类技巧分类未见测试集上准确率为 97.4%，宏平均 F1 为 95.9%，高于 Stefani et al. 的 86.7% 与 71.6% 和 Fiorini et al. 的 64.3% 与 62.7%，参数量约 160K 少于 2.08M 与 3.70M。端到端 Tab F1 为 54.08%，低于 Oracle 的 71.83%，传播代价为 17.75 个百分点，论文仅用客观 F1 评价，未提及人工主观听测。

**适用边界与深读导览：** 结论成立前提是六弦标准调弦附近体系、单音符单技巧标注与 BeatNet 节拍估计基本正确，固定 1/16 音符网格、同弦冲突保留长音与 1 拍窗内配对规则在复杂节奏与和弦密集处可能误分组。未覆盖场景包括无音高打击音符缺失导致的下游无标注、推弦叠加揉弦等同时技巧、真实大混响与强失真下节拍误差放大的部署风险，噪声基准与增强器使用同族噪声加 EchoThief 脉冲卷积，可能带来乐观估计，论文未提及可试听演示页。深读时可沿同一音符追踪 MIDI 正确与否如何同时改变技巧与弦品两路输出，并核对音频条件增量是否仅在 Oracle 下成立以及 TabCNN 平均分母不同不可直接排名。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 吉他转谱为何比钢琴更难

吉他音频转指板谱的目标是从原始波形恢复可直接演奏的谱面，输入是连续波形 \(x\)，输出是带起音与止音时间、音高、力度、弦品位置与表现技法的音符集合。钢琴每个琴键对应唯一音高，而吉他同一音高可在多根弦与多个品位上发出，谱面不仅要音高正确，还要指法符合演奏者手型与音色习惯，这是本文反复强调的音高冗余难题。

#### 技法空缺与 9 类统一

第一个瓶颈是表现技法缺失，滑音与推弦及泛音和闷音等都会改变频谱包络与时间形态，而传统转录只输出音高与时值。原文把技法统一为 9 类，包含推弦与击勾弦及泛音与闷音与滑音与颤音与拨弦无技法及两类打击乐声部，分类器需要对每个音符给出一个技法标记 \(\tau_{i}\)，该标记后续与弦品结果合并写入乐谱。

为得到该标记，第二阶段截取每个音符起止时间之间的音频片段，在 22.05 kHz 采样下以 23 ms 跳长计算频谱，每帧堆叠 40 维梅尔倒谱系数与 40 维对数梅尔带及 12 维色度特征，构成 92 维向量并按时间逐特征标准化，统一补齐或截断至 128 帧约 3 s。两层一维卷积先提取局部时频形态，双向长短时记忆网络再建模前后向依赖，最后由全连接头输出 9 类概率，时序建模正是该小模型能以更少参数超过前馈对照的原因。

TART 按串联方式组织四个阶段，第一阶段用高分辨率卷积循环网络把对数梅尔谱转成时间对齐的 MIDI 音符序列，第二阶段对每个音符截取对应音频片段并判定 9 类技法之一，第三阶段把符号音高序列与原始音频音色线索共同送入音频条件编码解码器以确定弦品，第四阶段结合节拍跟踪估计的速度完成量化与乐谱绘制。各阶段输出依次作为后继输入，前级音高错误会向后传递，这是理解 Oracle / 理论上限与端到端成绩差异的关键。

训练目标与推理动作需要分开理解，第一阶段训练预测每帧每类的起音与止音置信度及帧激活与力度，推理则以后处理丢弃短于 30 ms 的音符以抑制误报。第三阶段先在合成谱库与社区谱库共 17255 首训练与 1859 首验证曲目上从零预训练符号主干，并以 0 至 7 品变调夹与 4 种定弦标记为条件，再在真实录音上联合微调音频编码器，推理改用宽度为 4 的受限集束搜索并强制谱面语法与手型跨度约束。符号序列提供可演奏习惯的检索基础，音频嵌入提供区分同音异弦的融合证据，两者缺一都会回到纯符号或纯音频对照的较低分数。

#### 多解指法与录音条件

第二个瓶颈是弦品多解性，同一 MIDI 音高 \(p_{i}\) 可映射到集合 \(S \times F\) 中的多个组合，其中弦集合为 \(S = \{1, \cdots, 6\}\)，品集合为 \(F = \{0, \cdots, 24\}\)。纯符号模型只能利用音乐上下文推测习惯指法，无法利用同一音高在不同弦上因弦径与张力不同而产生的泛音结构差异，因此需要引入音频音色线索辅助判决。第三阶段为每个音符在起音附近截取 200 ms 梅尔谱并经轻量卷积编码后拼接到符号序列之前，使注意力机制能够同时看到音乐上下文与音色证据。

第三个瓶颈是录音条件失配，多数吉他模型在干净录音上训练，在电吉他拾音与失真及手机话筒等真实条件下泛化不足。原文因此构建含噪评测并报告零样本结果，判定正确要求起音误差在 ±50 ms 以内且音高误差在 ±50 音分以内，弦品指标还要求弦分配同时正确，端到端成绩必然低于给定正确 MIDI 的 Oracle / 理论上限成绩。

含噪评测在原有干声上叠加房间脉冲响应卷积并截断至原长，以保持帧级对齐，取材为 GuitarSet 六通道串扰消除子集与 EGDB 直接输入子集，每段随机卷积一个来自 EchoThief 采集的真实脉冲响应，模拟自然与圣所及演出场所等环境与手机及笔记本话筒的退化。训练阶段的多数据集混合与受控信噪比增强正是为缩小该失配而设，阈值相等时的取舍构成零样本结论成立的完整条件。

### 四阶段流程与一路波形的分合路径

从左到右看总流程有助于建立全局心智模型，输入波形同时送入 3 条支路，第一条经高分辨率卷积循环网络得到 MIDI，第二条按 MIDI 切分音频片段并提取技法特征，第三条把 MIDI 符号与逐音符音频嵌入一起送入编码器解码器求解弦品，最后 3 路结果与节拍估计汇合为 MusicXML 指板谱。

[![原论文 Figure 1：Flowchart depicting how the four stages are combined to transcribe input audio (left) to output…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-1.png)

*论文图 1：四阶段转写流程总览，输入波形经三路分支汇合为带技法与弦品的乐谱输出（原论文 Figure 1）。*

该流程图左侧为输入音频波形框，中间上方为节拍跟踪模块并输出每分钟节拍数，中间蓝色虚框为第一阶段的卷积循环网络与双向门控循环单元及回归后处理，中间橙色虚框为第二阶段的片段提取与声学特征及卷积加双向长短时记忆模块，中间绿色虚框为第三阶段的符号加音频输入与编码器解码器及受约束波束搜索，右侧为第四阶段的节拍对齐与量化及文件输出。

以 1 秒 16 kHz 单声道吉他录音为例，波形长度为 16,000 个采样点，第一阶段先转为每秒 100 帧的对数梅尔频谱，1 秒对应 100 帧，每帧 229 个梅尔带，张量形状约为 100 × 229。网络逐帧输出起音置信度与止音置信度及帧激活与力度四组映射，再经回归后处理得到离散音符事件，短于 Tmin = 30 ms 的预测音符会被丢弃，原文指出即使每秒 15 个音符的极速演奏，完整发音通常仍长于 50 ms。

同一段波形还被节拍跟踪模块独立消费以估计 tempo \(\beta\)，该估计不参与音高判断，只决定第四阶段的量化网格与和弦分组。第二阶段与第三阶段都依赖第一阶段的 MIDI 输出，属于条件执行路径，第一阶段漏检会直接导致后续无输入，误检则会引入虚假片段，这种串行依赖是后文传播代价的来源，推理时各阶段按顺序执行而非联合搜索。

### 音频到 MIDI 与九类技法分类器

第一阶段沿用高分辨率卷积循环网络骨干，输入为对数梅尔频谱，输出为逐帧逐音高类别的起音与止音及激活与力度。训练先汇合四个吉他数据集并各自按 80/20 划分后合并，用 Adam、权重衰减 10−4、批量大小 4、学习率 10−5，在 30 s 分段与 10 s 步长上微调并每 10,000 次迭代将学习率乘以 0.9，再取最优前 2,000 次检查点开启随机噪声增强继续训练 10,000 次。

噪声增强的设计保留起音对齐是关键取舍，原文指出混响会抹平起音瞬态而激进均衡会去掉对音高跟踪重要的谐波。因此增强只以每批概率 \(p_{aug} = 0.5\) 施加零相位 80 Hz 高通滤波，并从白噪声与粉噪声及 60 Hz 交流声中随机选取子集按信噪比满足 SNR ∼ U(25，45) dB 叠加，再峰值归一化到 0.9。含噪评测在此基础上再卷积 EchoThief 房间脉冲响应并截断到原长，以保持帧级标签对齐。

下图为第二阶段分类器的逐层结构导读，输入为统一 128 × 92 时频特征，左侧两组一维卷积负责局部音色压缩，中间双向循环层负责建模时间演变，右侧全连接与归一化负责 9 类判决，灰色数字标出时间维从 128 压缩到 64 再到 32 的变化。

[![原论文 Figure 2：CNN-BiLSTM for technique classification. Tensor dimensions shown in gray (time × features).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-2.png)

*论文图 2：时序卷积加双向长短时记忆技法分类器结构与各层时间特征维度变化（原论文 Figure 2）。*

该图所示输入框标注 40 个梅尔频率倒谱系数加 40 个对数梅尔带加 12 个色度特征，通道总数为 92，序列长度统一为 128 帧。第一组一维卷积为 64 个滤波器且核大小为 3，输出经批归一化与 2 倍最大池化及丢弃率 0.3 后变为 64 × 64，第二组为 128 个滤波器且核大小为 3，同样处理后变为 32 × 128，随后送入每方向 64 单元的双向长短时记忆层，全连接层维度为 128 并经整流线性单元与批归一化及丢弃后输出 9 类归一化概率。

每个音符的音频块按其起音 \(t^{on}_{i}\) 到止音 \(t^{off}_{i}\) 截取，在 22.05 kHz、快速傅里叶变换窗口 1024、步长 23 ms 下逐帧堆叠成 92 维向量并按特征做标准化，不足 128 帧补齐而超长截断，得到统一 128 × 92 输入。训练在统一 9 类数据集上按 72/8/20 分层划分并保证同次演奏的多话筒录音不跨划分，用稀疏类别交叉熵与按样本频率倒数加权的类别权重处理不均衡，学习率 10−3 并在验证损失 5 轮不降时减半，15 轮不提升时提前停止。

### 音频条件弦品分配与受约束解码

第三阶段要解决的核心矛盾是符号多解性，输入为第一阶段的 MIDI 事件与原始音频，输出为每个音符的弦 \(s_{i}\) 与品 \(f_{i}\)。原文在原有符号翻译模型基础上做两处实质改动，一是将主干从模型维度 128 与 3 层扩大到模型维度 256 与 6 层及 8 注意力头并使用门控激活，总参数约 15,000,000，二是为每个音符提取起音附近 200 ms 梅尔频谱并经轻量卷积得到音频嵌入，再拼接到符号序列之前参与自注意力融合。

下图导读有助于看清两路信息的汇合点，下方左侧为逐音符 200 ms 音频经 64 梅尔带与 3 组二维卷积的压缩路径，下方右侧为 MIDI 事件经分词与嵌入及音高嵌入的符号路径，中部经拼接与线性映射统一到 256 维后整体前置到编码器，上方为编码器解码器与波束搜索输出。

[![原论文 Figure 3：AudioFret architecture for string-fret assignment.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-4.png)

*论文图 4：音频条件弦品分配模型结构，逐音符音频嵌入前置拼接到符号序列之前（原论文 Figure 3）。*

该图所示左侧音频支路从下到上依次为逐音符音频 200 ms、对数梅尔 64 带、3 组卷积核为 3 且通道数分别为 32 与 64 及 128 的二维卷积，每组后接批归一化与整流线性单元及 2 倍最大池化，顶部经展平与线性映射到 256 维并层归一化。右侧符号支路从下到上为第一阶段 MIDI、按 NOTE_ON 分词、词嵌入、音高嵌入从 128 维映射到 256 维，中部经拼接与 512 到 256 线性映射及整流线性单元后整体前置到符号序列，顶部为 6 层 8 头且维度 256 的编码器解码器与波束宽度 4 的受约束搜索。

训练分两阶段进行，先在 17,255 首训练与 1,859 首验证的合成与社区曲库上从零预训练符号主干，并用 0 至 7 品变调夹与 4 种定弦作为条件词缀做符号增强，优化器为 Adafactor、学习率 1×10−4、批量大小 16、最多 120 轮并按验证准确率提前停止。再汇合三集吉他数据按 85/15 划分，先把卷积音频编码器作为弦分类器单独训练 40 轮，再与主干端到端联合微调 30 轮，主干学习率 5×10−5 而音频编码器学习率 2.5×10−4，批量大小 8，权重衰减 0.01。推理不用贪心解码而用波束宽度 4 的搜索，并在每步强制语法与手型约束，同一和弦内弦不可重复使用且品位跨度须满足 ≤ 5。

### 零样本评测协议、分类器对照与误差传播

#### 评测口径与公平性前提

评测全部采用零样本设置，测试集为 GuitarSet 与 EGDB 及其含噪扩展共四个评测，含噪扩展在训练增强噪声之外额外加入房间脉冲响应卷积。音频到 MIDI 要求起音与音高同时满足 ±50 ms 与 ±50 音分才算正确，弦品指标在此基础上还要求弦分配正确，因此弦品分数天然低于纯音高分数。原文明确第三阶段采用理论上限设置，即输入正确 MIDI 与对应音频做预测，而端到端设置输入第一阶段预测 MIDI，两者差值定义为传播代价。

下段先说明技法分类器对照表的阅读方法，该表比较统一划分下三个模型的总体准确率与宏平均 F1，参数量列用于判断以小参数量建模时间依赖是否优于扩大前馈容量，比较时同一列内逐行核对且不跨表判最优。

| Model | Params | Accuracy | Macro F1 |
| --- | --- | --- | --- |
| Fiorini et al. [10] | 3.70M | 64.3% | 62.7% |
| Stefani et al. [11] | 2.08M | 86.7% | 71.6% |
| TART (Ours) | 160K | 97.4% | 95.9% |

该精简表保留原表的全部 4 行 4 列，首行为模型与参数量及准确率与宏平均 F1 三组指标。塔特行为 160K 参数、准确率 97.4%、宏平均 F1 95.9%，对照的密集多层感知机行为 2.08M 参数、准确率 86.7%、宏平均 F1 71.6%，另一卷积对照行为 3.70M 参数、准确率 64.3%、宏平均 F1 62.7%。塔特以约十三分之一参数量取得最高两列，说明时间建模比单纯增加前馈容量更有效，例外是原文另报最难类别颤音 F1 为 89.4%，主要与推弦混淆。

#### 转写示例与端到端代价

下段为转写谱示例图的导读，上方五线谱与下方六线指板谱左右并排显示两小节，系统输出在上而吉他演奏者实际指法在下，数字为品位而斜线与弧线标记滑音与击勾弦等技法，可对照弦品一致性与技法混淆位置。

[![原论文 Figure 4：A sample of the chorus of “Tears In Heaven” by Eric Clapton, played by YouTube guitarist Kenneth…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/6cd04a548558/figure-3.png)

*论文图 3：泪洒天堂副歌片段转写示例，上方为系统输出与下方演奏者实际指法对照（原论文 Figure 4）。*

该图所示示例取自泪洒天堂副歌片段，上方系统输出与下方实际演奏在大部位置品数字一致，例如 7 至 9 至 7 与 8 至 10 至 9 等进行均能对应。差异集中在技法连线上，原文指出系统偶尔把滑音判成击勾弦，图中左侧 7 到 9 位置的斜线与弧线标记即为此类易混处，低音声部的空弦 0 与高音和弦 10 与 12 的并置也显示多声部大致对齐。

下段说明误差传播表的阅读方法，该表同一划分下逐列比较理论上限与端到端两行，差值行即为第一阶段不完美造成的损失，平均列用于汇总四个评测，比较时换评测另起一句且不把百分点差值当作相对百分比。

| Setting | GS | GS noi | EGDB | EGDB noi | Avg |
| --- | --- | --- | --- | --- | --- |
| Oracle Tab F1 | 69.2 | 69.5 | 74.8 | 73.7 | 71.83 |
| End-to-end Tab F1 | 56.0 | 51.2 | 55.2 | 53.9 | 54.08 |
| Propagation Cost (∆) | 13.2 | 18.4 | 19.7 | 19.8 | 17.75 |

该精简表保留原表的全部 4 行 6 列，列为 GuitarSet 与含噪 GuitarSet 及 EGDB 与含噪 EGDB 及平均值。理论上限行四处分别为 69.2 与 69.5 与 74.8 与 73.7，平均值 71.83，端到端行四处分别为 56.0 与 51.2 与 55.2 与 53.9，平均值 54.08，传播代价行四处分别为 13.2 与 18.4 与 19.7 与 19.8，平均值 17.75。可见干净 GuitarSet 损失最小而两处 EGDB 相关损失接近 20 个百分点，说明第一阶段误差是当前主要瓶颈而非弦品模型本身。

### 未验证边界、失效模式与复现前提

第一个边界来自串行流程的误差累积，端到端平均 54.08% 明显低于 Oracle / 理论上限平均 71.83%，平均传播代价为 17.75 个百分点。第一阶段不检测踢鼓与军鼓等无音高打击音符，因此后续无法为这类打击技法提供标注依据，含噪条件下第一阶段分数下降会进一步放大该效应。

#### 串联误差与按集差异

按集拆开后差异并不均匀，在 GuitarSet 上 AudioFret 的 Oracle / 理论上限 Tab F1 为 69.2，而同一模型同一指标下的端到端 Tab F1 为 56.0，传播代价为 13.2 个百分点。在 GuitarSet 含噪集上 AudioFret 的两项对应数值为 69.5 与 51.2，代价升至 18.4 个百分点。在 EGDB 上为 74.8 与 55.2，代价为 19.7 个百分点。在 EGDB 含噪集上为 73.7 与 53.9，代价为 19.8 个百分点。可见干净 GuitarSet 代价最小，其余三集代价均在 18 个百分点以上，不能把平均 17.75 个百分点的合并趋势直接当作每一集的结论。

第二个边界是技法标注的单标签假设，每个音符只分配一个技法，无法表示推弦叠加颤音等同时技法。原文统一测试中颤音 F1 为 89.4% 而推弦与滑音等也低于打击乐类别，两类打击乐召回均达 99.5%，说明共享周期性调制特征的类别最易混淆，实际演奏中复合技法会被强制归入一类，这是评测数字未暴露的系统性欠表达。统一集按 72 比 8 比 20 分层划分且同一演奏的多话筒录音不跨划分，训练以样本频率倒数加权应对类别不均，单标签假设仍是该高分之外的结构性限制。

#### 指标口径与推理方向

Oracle / 理论上限与端到端两项均在同一划分同一 Tab F1 口径下比较，仅输入来源不同，前者以真实 MIDI 事件连同对应音频作为输入，后者以第一阶段预测 MIDI 连同对应音频作为输入，预测音符仅在起音误差正负 50 ms 以内且音高误差正负 50 音分以内并同时满足弦编号一致时计为正确。第三阶段先在 SynthTab 与 DadaGP 合计 17,255 轨训练与 1,859 轨验证上预训练并以变调夹 0 至 7 与 4 种定弦条件标记增强鲁棒性，再在 GAPS 与 GOAT 直接输入子集及 Guitar-TECHS 合并池上微调，推理时才启用集束搜索与品格跨度约束，训练目标与推理方向不可互换。

#### 单标记与固定量化

第三个边界是第四阶段的固定节奏量化，做法是把 30 ms 内的起音聚类去微时值误差，再用 BeatNet 估计的速度量化到十六分音符网格并按量化起音组成和弦，同弦冲突保留时值更长者。对于击勾弦与滑音这类跨两音符技法，还需在同一弦上一拍窗口内配对后一音符，该启发式在自由节奏与切分较多的段落可能误分组，用户可选提供变调夹与定弦及速度，否则按标准调弦与无变调夹假设输出。

零样本划分本身也是边界，评测只覆盖 GuitarSet 与 EGDB 及其含噪版本，电吉他失真与手机话筒等退化以受控信噪比与脉冲响应模拟，真实舞台与街头等更复杂混响与叠加人声不在其中。在同一音频转 MIDI 的 F50 指标下，GuitarSet 上 Riley 等模型为 88.1% 而 TART 为 87.4%，前者小幅领先，在 EGDB 上 TART 为 79.0% 而 Riley 等模型为 68.9%，差距拉大至 10.1 个百分点，说明阈值调参与数据多样性决定泛化方向，换用不同对照须重算差值，多因素同变时不能把提升归于单一改动。

从训练到推理的方向看，第一阶段先在 GAPS 与 Guitar-TECHS 及 François Leduc 与 GOAT 直接输入子集的合并池上微调，再取最优前 2000 次迭代的检查点叠加随机噪声增强继续训练 10000 次迭代，增强以概率 \(p_{aug} = 0.5\) 叠加白与粉红及 60 Hz 交流声并控制信噪比在 \(U(25, 45)\) dB 范围，再经 80 Hz 高通与峰值归一化至 0.9。推理时丢弃短于 30 ms 的音符，第三阶段则用集束宽度为 4 的受限搜索并禁止同和弦内复用同一弦与跨度大于 5 品的组合。所给材料未见附录，上述阈值与数据划分构成零样本结论成立的完整条件，任一改动都会改变比较基准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：第一阶段输入为 16 kHz 波形，对数梅尔频谱为 100 fps、229 个梅尔带，第二阶段按 22.05 kHz、FFT（快速傅里叶变换）窗口 1024、步长 23 ms 提取特征，第三阶段逐音符取起音点附近 200 ms、对数梅尔 64 带，第四阶段按 30 ms 聚类与十六分音符网格量化，和弦品位跨度 \(\le 5\)，音符最短保留时长 \(T_{\text{min}} = 30\) ms，判定容差为起音 ±50 ms 与音高 ±50 音分。
- **训练与评测数据**：第一阶段汇合 GAPS、吉他技法集、弗朗索瓦勒杜克集与 GOAT 直录子集并按 80/20 划分后合并，第二阶段统一五个技法数据集为九类并按 72/8/20 分层划分且同次演奏多话筒录音不跨划分，第三阶段先用合成与社区曲库共 17,255 首训练与 1,859 首验证预训练再用三集按 85/15 微调，评测为 GuitarSet、EGDB 及其含噪扩展共四个零样本评测。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练总耗时，仅披露训练分段长度、批量大小与迭代次数等配置，推理硬件与显存占用原文未披露。
- **核心超参数与配置**：第一阶段用 Adam、权重衰减 \(10^{-4}\)、批量大小 4、学习率 \(10^{-5}\) 按 30 s 分段与 10 s 步长训练并每 10,000 次迭代乘以 0.9，增强阶段从最优前 2,000 次检查点再训练 10,000 次并每 5,000 次乘以 0.9，第二阶段用 Adam、学习率 \(10^{-3}\) 训练 200 轮并按类别频率加权，第三阶段预训练用 Adafactor 学习率 \(1\times 10^{-4}\)，微调用 AdamW 主干 \(5\times 10^{-5}\) 与音频编码器 \(2.5\times 10^{-4}\)，推理波束宽度为 4。
- **推理速度与部署开销**：原文未报告实时率与首音延迟等实测时延，仅披露推理采用波束宽度 4 的受约束波束搜索并限制和弦内弦不重复与品位跨度 \(\le 5\)，技法分类器约 160,000 参数，弦品模型约 15,000,000 参数。
- **开源产物与协议状态**：所给材料未说明代码仓库、模型权重与演示页面的公开情况，因此不能视为已公开或可直接运行，复现需按原文自行实现四个阶段与评测流程。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：四基准平均 F50 达 81.35% 较最优基线 74.68% 高 6.67 个百分点，在 EGDB 与两噪声集上分别领先 10.1、8.0 和 9.3 个百分点。

- 核心优势：Oracle 下 AudioFret 平均 Tab F1 达 71.8% 较原始基线 63.3% 高 8.5 个百分点，其中音频条件经同主干同数据对照隔离出 4.8 个百分点增量。

- 核心优势：统一九类技巧分类在 11372 样本测试集上准确率 97.4% 宏平均 F1 为 95.9%，显著高于 71.6% 与 62.7% 且参数仅约 160K。

- 主要短板：干净 GuitarSet 上 F50 为 87.40% 低于 Riley et al.的 88.10%，为唯一落后子集，平均领先并非全指标最优无短板。

- 主要短板：端到端 Tab F1 均值 54.08% 较 Oracle 均值 71.83% 下降 17.75 个百分点误差传播主导，且噪声基准与训练增强器同族加 EchoThief 脉冲可能高估泛化。

- 主要短板：全文未提及代码权重与新增噪声基准统一技巧集获取方式及演示页，无可验证官方 HTTPS 资源链接，限制复用验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
