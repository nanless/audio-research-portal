---
title: "SingingBot: An Avatar-Driven System for Robotic Face Singing Performance"
date: 2026-12-14
draft: false
description: "针对歌唱需要长元音与连贯情感这一矛盾，SingingBot 用预训练视频扩散模型合成肖像动画作中间驱动，再经语义分段映射驱动 32 自由度机器人脸，在口型同步与情感动态范围上同时超越随机采样、最近邻与直接回归基线，代价是依赖外部合成质量与手工映射锚点。"
tags: ["扩散模型", "规则与词典方法", "主观评测", "语音驱动人像视频生成"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "机器人如何唱歌：先合成会唱歌的虚拟形象再映射到电机"
paper_digest_original_title: "SingingBot: An Avatar-Driven System for Robotic Face Singing Performance"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791715"
paper_digest_workbench_source_sha256: "b4458feaec7a84ccff94af65656f36915b8dde77518ce1a8dddf68fb628178af"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791715"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2601.02125v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对歌唱需要长元音与连贯情感这一矛盾，SingingBot 用预训练视频扩散模型合成肖像动画作中间驱动，再经语义分段映射驱动 32 自由度机器人脸，在口型同步与情感动态范围上同时超越随机采样、最近邻与直接回归基线，代价是依赖外部合成质量与手工映射锚点。"
paper_digest_reader_sections: [{"heading":"歌唱为何比对话更难做进机器人脸","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先合成化身再映射到电机的两段式流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语义分段映射如何把表情强度变成电机角度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"口型同步与情感广度如何同时被度量","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉化身与扩散先验后损失了什么","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现前需要确认的条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhuoxiong Xu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xuanchen Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yuhao Cheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Fei Xu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yichao Yan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xiaokang Yang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"67ac39493f0e74e764322966a2454576631058a54e39e17396b55c8db324db98","url":"/audio-research-portal/client/papers/2026-12-14/conference-9667770992a0aa96667fc622/citation.bib"},"citation.json":{"sha256":"cafff23bd8f039dc60dc3679178f441f56585b4ba82d08a78fbfd69fa27121b7","url":"/audio-research-portal/client/papers/2026-12-14/conference-9667770992a0aa96667fc622/citation.json"},"citation.ris":{"sha256":"d8f79c54a682d973281263ec624111d4ac3b3a52007947ca3636faff1ab591ee","url":"/audio-research-portal/client/papers/2026-12-14/conference-9667770992a0aa96667fc622/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"89db7190847f5ba0a11729b4cea2eb74821fdc9e7a9acb80e84352297fd41827","url":"/audio-research-portal/client/papers/2026-12-14/conference-9667770992a0aa96667fc622/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791715"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791715"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791715"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791715"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2601.02125v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "01ccb17e2b111669e7e799b24444bf108336761d3284828a7423cfd465ca7251"
paper_digest_api_reader_plan_sha256: "d0fd61e124e7fc48158b9f62e77b7b2f2cc3e3a71b0031f2d5112c51093f8849"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "73f5e4eb43c0b767f8ebb1d7fca0ac56daad7ff3118e483c3d6345edfbea8ac0"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3e4c67e2419b1c4181cc6102614f142f898b5f2175eebda3f64a8292d68b151f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "756ad251f997c6114ba6f59ff9f9f0c104d040e66cf6fb3fb1f53f5519c06567"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a5b960754acf4735215e7b1540d778a3e62df34d7953190f71aecc61e2fa6dfb"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 机器人如何唱歌：先合成会唱歌的虚拟形象再映射到电机

> 英文题目：*SingingBot: An Avatar-Driven System for Robotic Face Singing Performance*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791715`
> DOI：`10.1109/icme66108.2026.11791715`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791715) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.02125v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.2/10 | 技术严谨 6.5/10 | 实验充分 6.3/10 | 清晰度 5.8/10 | 影响力 5.0/10 | 开源 3.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：0–5.9 | 文档类型：系统技术报告

## 👥 作者与机构

- Zhuoxiong Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Xuanchen Li：机构信息未能从会议 PDF 纯文本可靠映射
- Yuhao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Fei Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Yichao Yan：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaokang Yang：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 唱歌要求机器人在旋律与节奏约束下持续咬字并联动表情，输入为 T 帧歌声音频，输出为 T 帧机器人动作序列，每个动作向量维度为 d 且控制值在 0 到 1 之间。已有预设表情插值路线受限于表情库规模，难以刻画长元音与细腻情绪变化。另一类从配对数据学习音频或图像到电机参数映射的方法多针对日常对话短句，其中稀疏 2D 关键点丢失外观而难以传达情绪，虚拟模仿器又因训练数据少而泛化不足。静态表情匹配更忽略时序连贯的情绪表达，已有评测多只看唇同步而缺少对情绪丰富度的定量刻画，无法满足歌唱对连贯性与情绪广度的要求。

**核心思路与方法架构：** 与直接回归基线相比，本工作保留以混合形状系数为中间表示的思路，改动在于用大规模人类先验的视频扩散模型生成虚拟歌唱头像作为驱动源，并以人工设计的语义分段映射代替黑盒学习，从而覆盖更大的表情空间。给定一段歌声与 1 张参考肖像及文本提示，预训练视频扩散模型合成 h×w×3 的 2D 肖像视频，再由特征提取器逐帧提取 52 维 ARKit 标准混合形状系数，该系数以肌肉动作语义量化表情强度且与身份无关，并经高斯平滑抑制抖动。对第 j 个语义的强度标量，以分段线性函数在阈值区间内映射到执行器增量，其中阈值与斜率截距均为人工设计，非对称共用执行器处取左右平均，无对应自由度的语义直接置零。最终控制将静息位姿与全部有效映射求和融合，并将 3 自由度头部位姿线性映射到颈部 3 个电机。原文仅称采用预训练模型与手动设计，据此推断生成与映射本身无训练，系统采用远端生成加本地执行的流程，未声称流式或实时。

**关键实验与核心代价：** 在 40 段时长 3 到 4 秒的多语言多情感歌声测试集上，以最强可比基线 Zhu 等的直接回归方法为对照，原文指标唇同步误差距离 LSE-D ↓ 越低越好，本文方法为 11.095，低于 Zhu 等的 12.428。在同一测试集上，原文指标唇同步置信度 LSE-C ↑ 越高越好，本文方法为 2.313，高于 Zhu 等的 1.504。在同一测试集上，原文指标情感动态范围 EDR ↑ 越高表示效价-唤醒空间情绪越广，本文方法为 0.0389，高于 Zhu 等的 0.0021，原文称之为一个数量级以上差异。消融中去掉头像驱动后 EDR 为 0.0038，去掉扩散先验后 EDR 为 0.0035，均远低于完整方法的 0.0389，但两消融均引入 EmoTalk 信号故不能单归因于某一项。40 名参与者对 7 秒片段的 1 到 5 分主观评分中，本文方法在真实感 3.02、情绪共鸣 3.05 与唇同步 3.57 上高于 Zhu 等的 1.94、1.73 与 2.21，原文未报告聚合方式与显著性检验，也未披露推理时延与算力代价。

**适用边界与深读导览：** 结论成立前提是 32 自由度硅胶蒙皮机器人与高质量头像生成及准确的混合形状提取，测试仅覆盖 3 到 4 秒短片段，30 秒连续演唱仅以补充视频展示时序稳定性而无定量指标。跨机器人平台泛化、强噪声歌声、极端头动与实时部署均未验证，手动设计的分段阈值也限制了向新表情的扩展。项目页提供了动态演示，可对照基线观察大张口长元音与嘴角上扬等微表情及同步效果。值得深读的线索是扩散先验的情绪细节如何经由语义分段映射保留而不被平滑抹平，以及情绪广度与唇同步精度之间的权衡在凸包面积与同步误差上的具体体现。

## 🔗 开源与复现资源

- 演示资源：<https://droshown.github.io/SingingBot/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 歌唱为何比对话更难做进机器人脸

#### 唱歌对连贯表达的特殊要求

唱歌是超越语言与文化的情感表达，但它对机器人脸提出了比说话更高的要求。旋律与节奏约束了连续发音，元音需要拉长，嘴形要在较长时间内保持大幅度开合，同时眉眼与脸颊要传达连贯的情绪。说话可以按字切分，唱歌则要求口型与情感在乐句尺度上都不中断，这正是陪伴、接待与娱乐场景中检验行为复制能力的关键基准。

与说话相比，歌唱的发音受旋律约束更强，元音拉长与抒情表达要求口型在乐句内保持大幅度连续变化。机器人需要在保持口型与声音对齐的同时维持情绪连贯，任何中断都会削弱感染力。因此，评价不能只看单帧表情是否逼真，还要检验跨时间的情绪跨度与同步稳定性，这为后文并列检验同步与广度提供了动机。

#### 从预设插值到数据驱动的两种局限

早期做法依赖预设表情集合之间的插值，或者预先编排硬件动作。这类方法的表达空间被表情库大小锁死，难以表现歌唱中的细腻过渡。生物肌肉与稀疏电机的结构鸿沟，加上硅胶皮肤的复杂非线性形变，使得简单插值更难还原大幅度长元音与微表情，表情数量一多，手工预设很快就不够用。

近期数据驱动做法分为两类。第一类从语音生成运动学动画，主要面向说话任务，没有针对抒情唱腔的延长与起伏建模。第二类把图像空间的人脸表情迁移到机器人，多做静态表情匹配，忽视了时间连贯的情感表达。两类都受限于成对数据稀缺，本文基线仅用 10,000 个随机采样配对训练，只能覆盖简单对话场景，固定情感基的做法无法同时生成情感表情与同步口型。

三维说话头方法常受限于标注数据不足，难以泛化到夸张表情与歌唱，而二维方法借助网络规模数据提炼出稳健的人类先验，能够生成富有微表情与提示词可控的真实视频。本文正是借用这类预训练二维人类先验作为高保真驱动源，再把虚拟形象特征转到物理机器人，以满足连续情感与清晰发音的高要求。

#### 本篇的两段式思路与评价视角

SingingBot 的思路是绕开稀缺配对数据，先借用大规模人类数据训练好的视频扩散模型合成逼真的二维歌唱肖像动画，再把虚拟形象的表情特征转到物理机器人。合成时以人声与参考肖像及文本提示为条件，得到口型与情绪兼顾的驱动视频，再经语义导向的分段函数转为电机量。这种分工使表达空间不再受配对库限制，为大幅度口型与细腻情绪保留了余量。

评价视角含效价坐标、唤醒坐标与凸包面积三项分工。效价坐标负责区分愉悦与不悦，唤醒坐标负责区分激动与平静，凸包面积负责把离散轨迹转为可比的广度数值。三者搭配的原因是单帧分类只能给出标签而无法度量跨乐句的情绪跨度，新增作用是把丰富度变为可计算的几何量。具体做法是先去除前 5% 离群点，再计算轨迹最小凸多边形面积，面积越大表示分布越广，为后文同时检验同步与情感奠定了条件。

同步评价与情感评价需并列解读。口型同步误差距离越低表示口型与声音越一致，口型同步误差置信度越高表示音画对齐越好，而情感动态范围越大表示情绪分布越广。该口径源自情感计算中的效价唤醒空间，任意情绪均可由两个连续正交维度表示，三者共同避免了只看口型而忽视情绪丰富度的片面判断。

### 先合成化身再映射到电机的两段式流程

整个系统把任务定义为给定 \(T\) 帧歌声 \(A_{0:T-1}\)，生成 \(T\) 帧机器人动作 \(M_{0:T-1}\)。其中每一帧 \(m_{i}\) 是 \(d\) 维向量，\(d\) 在本文硬件上为 32，每个控制量取值范围为 0 到 1。第一段把音频变成视频，第二段把视频变成电机量，避免直接从音频回归电机参数。

下图把左右分工展示得很完整，左侧是声乐与参考肖像输入，中间是肖像动画合成与表情重定向，右侧是机器人演唱输出，箭头标明了特征提取、分段映射与动作迁移的先后关系，适合对照后文变量符号阅读。

[![原论文 Figure 2：The overall pipeline of SingingBot for robotic singing performance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-2.png)

*论文图 2：总体流程：声乐与参考肖像经视频扩散合成动画，再经表情提取与分段映射输出机器人动作（原论文 Figure 2）。*

图中左侧 \(A_{0:T-1}\) 与参考肖像 \(I_{ref}\) 连同文本提示 \(p_{ref}\) 进入视频扩散模型 \(D\)，输出 \(V_{0:T-1}\)，其中每帧 \(v_{i}\) 属于 \(R^{h×w×3}\)，原文未披露 \(h\) 与 \(w\) 具体像素数。中间胶片示意表示合成的多帧人像，右侧面部特征提取器 \(M\) 输出表情向量 \(B_{0:T-1}\)，分段函数 \(\Psi\) 再输出电机控制量 \(M_{0:T-1}\)。文本提示如忧郁旋律中的深情演唱，用于控制表演风格。

若以 1 秒音频为例，假设其对应 \(T\) 帧，则数据流为 \(T\) 个音频帧先扩展为 \(T\) 个图像帧，再压缩为 \(T\) 个 52 维混合形状向量，最后扩展为 \(T\) 个 32 维电机向量。帧率在合成与提取两处保持对齐，高斯平滑只做时域去抖，不改变帧数。3 自由度头部姿态另行线性映射到 3 个颈部电机，与面部 29 路电机共同构成完整动作。

### 语义分段映射如何把表情强度变成电机角度

#### 语义表示与平稳特征提取

表情中间表示选用符合 ARKit 标准的 52 维混合形状系数向量。每个系数表示一种肌肉动作的强度，例如张颌与嘴部拉伸。与稀疏二维关键点相比，这种表示具有语义含义且与身份无关，便于接入动画流程。具体提取由 MediaPipe \(M\) 对合成视频逐帧执行，得到 \(B_{0:T-1}\)，其中每帧 \(b_{i}\) 属于 \(R^{52}\)，再经高斯平滑减轻抖动，避免机器人出现卡顿，同时保留显著的表情细节。

该组合含混合形状语义、高斯平滑与身份无关表示三项分工。混合形状语义负责把外观变化转为可解释强度，高斯平滑负责抑制帧间抖动造成的机械抖振，身份无关表示负责让同一强度可跨人物复用。三者搭配的原因是合成视频外观丰富但逐帧独立，直接驱动会抖动，而语义加平滑既保留微表情又保证时序连续，新增作用是为后段映射提供平稳且可比的输入。

驱动视频本身由预训练视频扩散变换器合成，以人声与参考肖像及文本提示为条件，生成与输入声音对齐的二维歌唱视频。大规模人类先验保证了合成视频具有丰富的情绪保真度与连贯表情，为后续提取提供了可靠信号。这一前向通路只做推理生成，不学习从配对数据到电机的回归，与回归基线的训练目标完全分开。

#### 分段线性映射与增量融合执行

核心映射不对黑盒回归做训练，而是按语义对应手工设计分段线性函数。记第 \(j\) 个语义表情的强度标量为 \(\beta_{j}\)，其贡献量为增量 \(\Delta m_{j}\)，分段区间为 \([\tau_{j,k},\tau_{j,k+1})\)，每段有斜率向量 \(w_{j,k}\) 与截距向量 \(c_{j,k}\)。高度非线性的表情基需要更密的分段才能保证表现力，阈值、斜率与截距的具体数值见补充压缩包中的配置文件，正文未逐项列出。

分段函数的数学动机是兼顾可解释与非线性。当 \(\beta_{j}\) 为零时对应段输出接近零增量，不扰动静息位姿，当强度跨过阈值 \(\tau_{j,k}\) 时切换斜率以拟合皮肤与连杆的非线性响应，极端大强度仍被末段斜率约束而不至于超限。下游将所有有效通道相加，使大幅度长元音由多通道共同支撑，细微情绪由小斜率段精细刻画，一步运算即为查区间再做线性变换后累加。

由于机器人自由度远稀疏于混合形状，部分语义没有物理对应，例如鼓腮被直接置零。部分非对称表情共用一个执行器，例如左右鼻部皱起被合并为对称映射，输入取二者平均值。每个关键混合形状由专业动画师手工调节 32 个执行器得到最相似外观，形成锚点对，再用分段插值处理任意强度，补充材料中的参数字典记录了各强度下的旋转角。

最终控制量为静息位姿 \(m_{rest}\) 与所有有效映射之和的融合结果，而非检索最近样本的直接复制。最近邻检索是找到训练集中混合形状最接近的一条并整体搬运控制量，分段映射则是多个语义通道各自计算增量后再相加。另有 3 自由度姿态经 MediaPipe 提取后线性映射到颈部电机，控制头部运动，训练目标与推理方向在此分开，前者只存在于回归基线，后者是本文从声音到影像再到电机的前向通路。

### 口型同步与情感广度如何同时被度量

#### 评测协议与口型同步

评测公平性建立在同一套 40 段歌声与同一机器人平台上。每段长 3 到 4 秒，覆盖多语言与多情感风格。对比对象为随机采样、最近邻检索与 Zhu 等人提出的直接回归，三者都在 10,000 个配对上重新实现，混合形状输入由 EmoTalk 生成。指标方向为口型同步误差距离越低越好，口型同步误差置信度越高越好，情感动态范围越大越好。用户评测另用 16 道题，每题播放 7 秒片段，按 1 到 5 分评价真实感、情感共鸣与口型同步，共回收 40 份有效问卷。

主表数字显示本方法在三项上同时占优。口型同步误差距离上，本方法为 11.095，随机采样为 14.892，最近邻检索为 12.834，Zhu 等人为 12.428。口型同步误差置信度上，本方法为 2.313，随机采样为 0.196，最近邻检索为 1.481，Zhu 等人为 1.504。情感动态范围上，本方法为 0.0389，随机采样为 0.0044，最近邻检索为 0.0030，Zhu 等人为 0.0021，前者比后三者高出一个数量级。用户评测中，本方法真实感为 3.02，情感共鸣为 3.05，口型同步为 3.57，均高于 Zhu 等人的 1.94、1.73、2.21。

下图用两个片段展示情感动态范围的几何含义，横轴为效价，纵轴为唤醒度，坐标范围分别约为负 0.05 到 0.25 与负 0.05 到 0.30，多边形面积即为该片段的情感动态范围，适合先看坐标再看面积大小。

[![原论文 Figure 3：Visualization of Emotion Dynamic Range.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-3.png)

*论文图 3：两个片段的效价唤醒空间凸包对比，黄色区域代表本方法更大的情感动态范围（原论文 Figure 3）。*

左子图与右子图分别对应两个采样片段，图例中黄色曲线代表本方法，绿色曲线代表 Zhu 等人，深蓝色曲线代表最近邻检索，橙色曲线代表随机采样。在两个子图中，黄色多边形都明显大于其余三者，向低唤醒与负效价方向扩展更多，而其余三者的多边形集中在效价约 0.07 到 0.18、唤醒度约 0.15 到 0.27 的小团块内。随机采样虽覆盖较广的电机空间，但多边形仍小，说明其动作缺乏有效情感语义。

#### 定性对比中的口型与微表情

下图按音节组织定性对比，每行对应一个发音，每列对应一种方法，最左侧第一列为本方法，其后依次为 Zhu 等人、最近邻检索与随机采样，红框标出需要关注的嘴角与眼部区域，阅读时应逐行对照同一音节。

[![原论文 Figure 4：Visual comparison of generated robotic singing performances.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-5.png)

*论文图 5：四组音节下四种方法的机器人表情对比，红框标出本方法的嘴角与眼部细微变化（原论文 Figure 4）。*

在你、就、く、あ四行中，本方法在第一列给出更可信的张口形状，并在第一行嘴角轻微上扬、第二行眼睛睁大等处保留微表情。Zhu 等人与最近邻检索在中间两列的嘴形偏保守，开合幅度小。随机采样在最右侧一列出现闭眼、大张口等剧烈但不自然的表情，容易产生恐怖谷效应。该图未给出像素级数值，仅作视觉佐证，与前述误差距离与置信度的定量排序一致。

### 去掉化身与扩散先验后损失了什么

#### 消融设计与定量差异

消融比较 3 种驱动策略。完整方法为扩散合成肖像视频加分段映射。去掉化身驱动表示跳过中间视频合成，直接用 EmoTalk 预测的混合形状系数送入分段函数。去掉扩散先验表示用 EmoTalk 渲染的三维化身动画作驱动动画，保留分段映射但失去扩散模型的外观与微表情特征。三者共享同一机器人与同一评价流程，差异只能解释为驱动源的联合变化，不做单因素拆分。

下表为原文表 3 的完整内容，列方向已标明越低越好与越高越好，阅读时需换指标另起比较，不跨量纲相减。

| Method | LSE-D ↓ | LSE-C ↑ | EDR ↑ |
| --- | --- | --- | --- |
| w/o Avatar-driven | 13.069 | 1.023 | 0.0038 |
| w/o Diffusion Prior | 14.387 | 1.048 | 0.0035 |
| Ours | 11.095 | 2.313 | 0.0389 |

表中完整方法口型同步误差距离为 11.095，口型同步误差置信度为 2.313，情感动态范围为 0.0389。去掉化身驱动后三项变为 13.069、1.023、0.0038，去掉扩散先验后变为 14.387、1.048、0.0035。两处消融都显著退化，且去掉扩散先验的误差距离退化更多，说明渲染动画虽能提供基本运动信号，但缺少识别情感状态与表情强度所需的细微外观特征。

#### 风格可控性的来源

下图展示同一段歌声换用 4 张参考肖像时的效果，每行对应一张参考肖像，列依次为参考肖像、驱动帧 1、对应 My 时刻的机器人、驱动帧 2、对应 Way 时刻的机器人，适合按行看同一风格下驱动帧与机器人表情的对应关系。

[![原论文 Figure 6：Singing style control. Our approach achieves stylistic performances driven by different reference…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/95707b1c0e72/figure-6.png)

*论文图 6：同一段歌声换用四张参考肖像得到的驱动帧与机器人表情，展示风格可控性（原论文 Figure 6）。*

第一行为机器人肖像，第二行为插画少女，第三行为戴帽老人，第四行为婴儿。同一声乐输入下，驱动帧保留了各自肖像的身份与表情幅度，机器人则在不同行呈现不同的开合与眉眼组合。这验证了风格控制来自更换参考肖像与文本提示，而非重新训练映射函数。但原文仅展示两个时刻的静态帧，未报告风格切换时的时延与稳定性边界。

### 假设边界与复现前需要确认的条件

#### 合成精度与评价口径的边界

方法的上限受制于合成与提取两环。Hallo3 合成质量决定了表情与情感指导的可靠性，MediaPipe 的混合形状与姿态提取精度决定了进入分段函数的信号质量。若歌声超出合成模型的语言或风格覆盖，驱动视频本身就会退化。高斯平滑只能抑制抖动而不能补足缺失的微表情，情感动态范围只度量效价唤醒空间中凸包面积的大小，不评价情感是否与歌词恰当匹配，面积大不等于情绪正确。情感坐标逐帧提取自预训练情感识别模型，效价与唤醒取值均在负 1 到 1 之间，去除前 5% 离群点后再取最小凸多边形求面积。

硅胶皮肤经连杆牵引的非线性形变进一步收窄了可迁移区间。生物肌肉与稀疏电机的结构差异意味着大幅度表情必须经多段斜率拟合，超出末段约束的强度会被截断。分段函数为每个语义表情设置多个线性区间，斜率与截距向量随阈值切换，高度非线性基需更密分段才能保证表现力。情感动态范围源自情感计算中的环形模型，任意情绪均由两个连续正交维度表示，面积度量只反映广度而不反映恰当性，因此需与同步指标并列解读。

#### 未验证范围与部署条件

未验证范围包括长时稳定性与部署开销。主实验仅用 40 个 3 到 4 秒片段，覆盖多语言与多情绪风格，对比基线均在 10,000 对随机采样数据上重新训练并以 EmoTalk 生成混合形状作为输入，用户评测每题 7 秒，共 16 题与 40 份有效问卷，评价维度为真实感、情感共鸣与口型同步，未报告方差与置信区间。除补充视频中 3 段约 30 秒连续演唱外，长乐句的时序稳定性仍待检验。原文未披露采样率、帧率、码率与显存，远端合成加本地执行的两地分工是否满足实时演唱需要进一步实测。

用户评测细节见补充材料中的界面设计。16 道题目顺序被打乱，每题呈现随机方法的匿名动画，参与者须看完整个视频并完成三项打分才能进入下一题，否则弹出提示，答完所有题目才计入有效结果，最终收集到 40 份有效提交。硬件后端为高保真仿人头部，仿生机械结构外覆柔性硅胶皮肤，执行器布局参照人类面部肌肉排布。

#### 复现链路分工与资源现状

该链路含远端合成、本地执行与手工锚点三项分工。远端合成负责在配有单个 A800 的服务器上生成肖像动画，本地执行负责在嵌入式 RK3588 上完成特征到电机的转换，手工锚点负责为关键混合形状逐一标定多组强度下的执行器角度。三者搭配的原因是合成需要大算力而表演需要低延迟，新增作用是以可控的标定代价换取跨人物与跨风格的复用能力，一步运算即为按强度查表插值后累加至静息位姿，同时将 3 自由度姿态线性映射至颈部电机。

复现前提需要区分三件事。演示页当前可用，可对照动态效果理解基线差异。映射配置随补充材料以参数字典形式提供，记录了各混合形状在不同强度下的执行器旋转角，但完整代码与权重说明将在发表后公开，目前不宜视为开箱可运行系统。复现时应先确认 Hallo3 版本、MediaPipe 版本与情感识别模型版本，再核对分段函数区间划分与静息位姿，才能复现口型与情感兼顾的效果。

补充视频进一步展示了基线对比、消融变体与更换参考肖像的多风格表演，并包含 3 段约 30 秒连续演唱以检验时序稳定性。结果均在 Hobbs 平台上测得，该平台面部 29 路加颈部 3 路共 32 自由度，更换机器人需重新制作锚点与配置文件。无鼓腮对应与非对称合并等取舍只适用于当前执行器布局，其中鼓腮直接置零而左右鼻皱取平均后统一映射，跨平台时须重新核对自由度与映射区间。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长，测试用 40 段 3 到 4 秒歌声，多语言多情感风格，用户评测用 7 秒片段，补充视频含约 30 秒连续演唱。
- **训练与评测数据**：评测集为自采 40 段歌声，每段 3 到 4 秒，覆盖多语言与多情感风格，基线在 10,000 个随机采样配对上重新实现与训练，混合形状系数由 EmoTalk 生成。
- **算力与训练耗时**：肖像动画由 Hallo3 在远端单卡 NVIDIA A800 服务器上合成，表情迁移在机器人本地 RK3588 上执行，硬件为 Hobbs 机器人头，含 29 路面部电机与 3 路颈部电机共 32 自由度。
- **核心超参数与配置**：原文未披露优化器与学习率，主方法无模型训练阶段，采用冻结扩散模型加手工语义分段函数，高斯平滑去抖，情感动态范围计算时去除前 5% 离群点后求凸包面积。
- **推理速度与部署开销**：原文未披露 RTF、首帧延迟与显存占用，仅说明远端合成加本地执行的分工方式，未给出单条耗时与整批耗时的区分数据。
- **开源产物与协议状态**：演示页当前可用，补充材料说明映射配置与代码将在发表后公开，当前不能视为可直接运行的完整开源系统。
- **附录与补充材料要点**：所给材料可见附录要点包括 16 题用户评测界面设计、32 自由度控制点分布、混合形状到动作的手工锚点与配置文件说明，以及多风格与长时演唱的动态视频演示。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：在同一 40 段测试集上 Ours 以 LSE-D 11.095 低于 Zhu 等 12.428 且 LSE-C 2.313 高于 1.504 实现唇同步双指标最优。

- 核心优势：在同一测试集上 Ours 以 EDR 0.0389 高于 Zhu 等 0.0021 达一个数量级以上，且 40 人主观三项 3.02/3.05/3.57 均高于基线。

- 主要短板：两组消融均引入 EmoTalk 信号多因素同变无法单归因，用户研究 40 人 16 题缺聚合方式与置信区间及显著性检验且仅 40 段短片段内部评测。

- 主要短板：EDR 依赖人脸情绪模型度量硅胶机器人面部未经域校准，LSE-D 与 LSE-C 由真人谈话迁移至机器人唇形适用性未经验证。

- 主要短板：代码模型权重与 40 段测试集及 10K 训练对均未公开获取方式，仅明确承诺发表后公开，唯一可达为演示页 HTTP 200。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
