---
title: "Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources"
date: 2026-11-30
draft: false
description: "论文以 FOA 合成轨迹与分层问答证明轨迹感知词元能兼顾语义与定位并提升组合推理，代价是蒸馏带来定位损失与运动关系推理仍弱且真实泛化需轻量适配。"
tags: ["基准测试", "多模态学习", "音频问答", "声源定位"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "动态声源的身份时间与空间如何绑定推理"
paper_digest_original_title: "Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2043"
paper_digest_workbench_source_sha256: "7dfb4001e9dafa5c9617132066654920b12d9d605145fc94978c7f313d8cc2fb"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2043/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2043.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频问答"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以 FOA 合成轨迹与分层问答证明轨迹感知词元能兼顾语义与定位并提升组合推理，代价是蒸馏带来定位损失与运动关系推理仍弱且真实泛化需轻量适配。"
paper_digest_reader_sections: [{"heading":"动态声源问答为何要把身份时间与空间绑在一起","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"编码器与语言模型如何分工处理 FOA 场景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"轨迹监督与语义保持如何同时实现","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"轨迹感知词元在单源双源与组合推理中带来什么","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"哪些设计真正支撑语义保持与轨迹跟踪","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"受控结论的边界与落地选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["POSTECH"],"name":"Oh Hyun-Bin"},{"affiliations":["Sony AI"],"name":"Kazuki Shimada"},{"affiliations":["Sony AI"],"name":"Yuhta Takida"},{"affiliations":["POSTECH"],"name":"Kim Sung-Bin"},{"affiliations":["Sony AI"],"name":"Toshimitsu Uesaka"},{"affiliations":["Sony AI"],"name":"Takashi Shibuya"},{"affiliations":["Sungkyunkwan University"],"name":"Kyeongyoon Lee"},{"affiliations":["KAIST"],"name":"Tae-Hyun Oh"},{"affiliations":["Sony AI","Sony Group Corporation"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: "0d125a828389fa87a93258e2bf5474708ebe155784f41052dca773330068bfdf"
paper_digest_sidecars: {"citation.bib":{"sha256":"855ff9b8cfd29c6095618eacf71bfc478da59e0e69f8c523f2dc00b7f4552fb6","url":"/audio-research-portal/client/papers/2026-11-30/conference-af8f8eb9dbbc34c172fc291a/citation.bib"},"citation.json":{"sha256":"882ffd2fe44dd566d60e2dbaaee882a121ca03045074bb40d79765dcc3c8a563","url":"/audio-research-portal/client/papers/2026-11-30/conference-af8f8eb9dbbc34c172fc291a/citation.json"},"citation.ris":{"sha256":"82306184b55f1021824c4724d2bbc596fd62b6d4cbbf572935a8e96eefc44a85","url":"/audio-research-portal/client/papers/2026-11-30/conference-af8f8eb9dbbc34c172fc291a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"71ccd38286cb67f65aba579b3ce31053d67568b5e0cbc8f47c52f735649ff0db","url":"/audio-research-portal/client/papers/2026-11-30/conference-af8f8eb9dbbc34c172fc291a/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2043"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2043"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2043"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2043/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2043.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4f34ba3fe842aa1cfeb82782b6f90971211f55b0a1677ca3b861daaa78da16c8"
paper_digest_api_reader_plan_sha256: "760aaa52070ed62e2d3f57ccd7302a5e9a2f020374afb8a771a6ce8795c1e034"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "03ac868938321f972cf530a050caa95cfe36184e5bb9b70577d94c2e77d6a866"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "46b35fe67b161d5bcf2b7a1c9371c1e692f350563729575dcd8b5339b924cc81"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "527c23f399c00a3b43f2bfc8656d3591ce7cad212d12b9752b014ef6c25e35fd"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "853d3cb943f0f7fd11c333a02cb48285660598376578f93aa6bf96b5400696ad"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.localization","label":"声源定位"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 动态声源的身份时间与空间如何绑定推理

> 英文题目：*Spatio-Temporal Audio Language Modeling for Dynamic Sound Sources*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2043`
> DOI：`10.18653/v1/2026.emnlp-main.2043`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2043/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2043.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Oh Hyun-Bin：POSTECH
- Kazuki Shimada：Sony AI
- Yuhta Takida：Sony AI
- Kim Sung-Bin：POSTECH
- Toshimitsu Uesaka：Sony AI
- Takashi Shibuya：Sony AI
- Kyeongyoon Lee：Sungkyunkwan University
- Tae-Hyun Oh：KAIST
- Yuki Mitsufuji：Sony AI；Sony Group Corporation

## 📌 核心摘要

**问题与瓶颈：** 日常听觉中的声音兼具语义身份、位置、距离与运动轨迹，而现有音频语言模型多将 10 秒片段压缩为全局事件标签或描述，丢失了声源在何时处于何处、是否移动以及距离如何变化等信息。与之互补的声事件定位与检测模型能估计时变方向与活动，却受限于较小的事件词表，难以支撑 AudioSet 规模的开放语言推理。先前双耳空间问答与静态一阶 Ambisonic 理解工作多停留于片段级或静态位置，未显式暴露时间分辨的轨迹，因而无法回答命名事件在特定时刻的方位、运动方向变化或两条轨迹之间的关系。

**核心思路与方法架构：** 与最接近的静态空间编码器相比，本文的增量是保留语义的同时增加时间分辨的轨迹分支，并以 41 个音频词元将二者同时暴露给大语言模型。具体而言，10 秒 32 kHz 一阶 Ambisonic 波形经短时傅里叶变换与 128 维对数梅尔谱和三维强度向量特征处理，形成七通道时频输入，再经 3×3 卷积融合与音频频谱 Transformer 建模。末层分块序列经频率平均与插值得到 40 个 250 ms 时间仓的有序表示，再经轻量时间自注意力与逐仓活动对数几率、方向向量与对数距离头输出轨迹。编码器训练分三阶段并以冻结语义教师蒸馏保持识别，问答微调时冻结编码器与 OLMo2-7B-Instruct 基座，仅更新两层多层感知机连接器与 LoRA 适配器，并按单源感知、双源感知与接地、组合推理组织课程，训练池分别为 216K、516K 与 734K 问答对。

**关键实验与核心代价：** 在单源动态编码器评测中，ST-Audio Encoder 的语义平均精度均值（mean average precision，mAP）为 62.8，高于 PSELDNets 扩展基线的 29.7 与静态裁剪基线的 45.2，距离平均绝对误差（mean absolute error，MAE）为 0.32 m，优于基线的 0.38 m 与 0.64 m，而到达方向（direction of arrival，DoA）平均误差为 13.8°，略高于 PSELDNets 的 13.7°，全轨迹准确率（Trajectory Accuracy，Traj. Acc）@20° 为 62.3，与基线的 61.4 相当。在 Type A 单源问答中，ST-AudioLM 的事件检测 mAP 为 27.6，高于同词元接口静态基线的 25.3，方位准确率为 81.6，高于基线的 71.4，方位变化准确率为 91.1，高于基线的 78.4。在 Type C 组合推理中，平均准确率为 67.5，高于静态基线的 63.3 与定位基线的 62.7，其中时间关系变化为 86.0，略低于定位基线的 86.3，跨源轨迹关系为 60.6，高于静态基线的 54.3 与定位基线的 51.4。在真实录音 STAR-Bench 零样本评测中，总体准确率为 50.4，高于 Spatial-Omni 的 42.8，轨迹类为 60.0，高于对比模型的 26.7 与 10.0。主要代价是语义蒸馏将 mAP 从 51.0 提升至 62.8，同时 DoA 误差从 12.2° 回升至 13.8°，轨迹准确率从 73.0 回落至 62.3，且运动条件空间关系仅为 55.8，略高于 50.0 的随机水平。

**适用边界与深读导览：** 上述结论成立于室内同房间、1 源或 2 源、10 秒受控轨迹、0.5 m 距离分箱划分之下，动态渲染为分仓静态一阶 Ambisonic 房间脉冲响应加 50 ms 交叉淡化，最大径向速度为 0.28 m/s，对应的多普勒频移低于 0.1%，未覆盖室外混响、密集混合、同类多源歧义、声源进出、暂停加速与高速掠过等情形。STARSS23 迁移的 mAP 按 13 类计算，与 355 类 AudioSet mAP 不可直接比较。若需复现公式与消融细节，可查阅长文方法概述中的状态定义与损失权重，以及实验结果中的编码器、课程与真实迁移表格。本研究无人工主观听感评分，全部为问答准确率与定位误差等客观指标。

## 🔗 开源与复现资源

- 论文所列链接：<https://st-audiolm.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 动态声源问答为何要把身份时间与空间绑在一起

日常听觉不只是辨认事件类别，行人会结合方位与运动判断车辆正在逼近还是远离，由近及远的脚步声常常改变应对方式。论文把这类直觉整理为时空问答，要求模型同时回答声源是什么、在给定时刻位于何处、是否移动、距离如何变化，以及声源之间关系怎样演变。每个声源在时刻的状态被记为 \(s_k(t)\)，包含活动 \(a_k(t)\)、方向 \(d_k(t)\)、距离 \(r_k(t)\) 与标签集合 \(y_k\)，静态声源视为零运动轨迹，从而用统一图式覆盖静止与运动情形。

#### 状态表示与受控场景构成

输入是时长 10 秒、采样率 32 kHz 的一阶环绕声渲染，场景包含一个或两个声源，分别覆盖静止、运动以及静止加静止、静止加运动、运动加运动组合。每段剪辑按 0.25 秒划分出 40 个时间分箱，每个分箱对应一次空间状态查询，运动声源通过逐分箱房间脉冲响应与 50 ms 交叉淡化合成，权重在每一时刻求和为 1，听者位置在段内保持固定。声源波形取自 AudioSet 事件片段，空间传播由 SoundSpaces 2.0 与 Matterport3D 网格提供，双源场景将两路渲染按通道相加，活动掩膜只在声源可听时刻生成问答标签。

输出是受控短答案，事件标签集合、是或否、八扇区方位、上方水平下方仰角、0.5 m 步长距离分箱、顺时针或逆时针等变化标签。问答分为单源感知、双源感知与归属、组合关系 3 类，原始家族包括事件语义、运动状态、空间位置、空间变化与声源归属，组合家族进一步比较两条轨迹在时刻与首尾关系上的异同。层层设问要求把事件身份绑定到正确轨迹，而非仅给出整段层面的位置概括。

方位按听者中心划为 8 个 45 度扇区，仰角分为上方水平下方 3 类并以正负 10 度为水平带，距离按 0.5 m 步长划为 10 个分箱，空间变化问题仅在首尾差超过阈值时生成。事件检测保留完整标签集合，双源取并集，声源指称则用单一规范标签保持提问明确，归属问题要求从两个规范标签等选项中选择匹配空间或运动属性者。

编码器输入为 7 通道时频特征，4 路 W、X、Y、Z 对数梅尔与 3 路声强向量沿通道堆叠，先经 3×3 卷积前端融合频谱与空间线索，再送入变换器处理。为学习剪辑级概括，模型前置 3 个全局表示，分别承担多标签事件预测、到达方向估计与距离估计，给出静态空间语义起点。动态建模复用变换器输出的时频网格，沿频率平均得到时序表示，插值为 40 个状态以对齐每 250 ms 一次的渲染标注，再经轻量时间自注意力建立上下文，每一分箱预测活动、对数距离与三维方向向量，静止情形以恒定轨迹参与同一组预测头训练。

问答阶段移除全部预测头并冻结编码器，每段剪辑取 1 个语义表示与 40 个时序轨迹表示，共 41 个音频词元送入大语言模型，全局方向与距离表示仅用于编码器监督而不送入语言模型。两层连接器将每个 768 维表示映射到语言模型隐层空间，微调时基座权重保持不动，仅更新连接器与适配器。三阶段编码器训练先学语义再加静态定位最后学动态轨迹并辅以语义蒸馏与静态回放，问答课程按单源感知 216K 占比 29.5%、双源加入后 516K 占比 70.3%、组合加入后 734K 占比 100% 累积展开。

#### 两条路线的分工缺口与合成取舍

已有音频语言模型多把整段压缩为全局语义，能生成标题与问答，却把随时间展开的空间状态隐去，难以回答开始中间结束时刻的方位与距离。静态双耳问答把位置视为剪辑级属性，缺乏稠密轨迹监督，面对声源经过与远近变化时证据不足。定位模型能逐帧估计方向与活动并向距离扩展，但事件词表受限，难以支撑开放词表语义推理，也不宜直接作为面向语言的通用接口。

这种表示的下游作用是让大语言模型同时看到剪辑级事件概括与按时间排序的空间证据，而非单一池化向量，问答微调时冻结编码器与基座模型，仅更新连接器与适配器。单源感知检验基本源状态理解，双源检验在混合中按名回答与按属性选源的绑定能力，组合推理检验跨事件身份时刻空间与运动的比较，逐级难度递增。

受控合成的价值在于精确轨迹与结构化元数据，可同时提供稠密监督与分层问答，这是真实录音难以低成本获得的。代价是房间混响、传声器响应与户外噪声覆盖不足，高速掠过与非单调运动超出范围，同类歧义与稠密混合也未纳入主设定。因此论文把合成基准作为训练与主评测，再用真实录音检验零样本迁移与轻量适配，并明确合成成绩不能直接等同真实稳健性。

### 编码器与语言模型如何分工处理 FOA 场景

与最近基线相比，改动集中在表示层面。静态双耳编码器只给剪辑级语义与位置，定位导向编码器虽有时序却语义弱。本文编码器保留音频频谱 Transformer 主干，输入改为 7 通道时频特征，前端用 3×3 卷积融合频谱与强度线索，再用 3 个全局词元分别学习语义、方向与距离。关键增量是把变换器块输出重排为时间网格并池化为 40 个时序状态，再经时序自注意力输出逐拍活动、对数距离与三维方向。

为看清数据如何流动，下面以 1 秒 FOA 片段为例串起端到端形状变化，再对照架构图理解分支汇合。1 秒对应 32,000 采样点每通道，4 通道加 3 通道强度特征经短时傅里叶变换与 128 个梅尔带压缩，得到 7 通道时频图。时频图经卷积与切块嵌入变为块词元序列，变换器输出重排为时间与频率网格，频率平均后插值为每 250 ms 一拍的时序表示，1 秒约对应 4 拍，10 秒则为 40 拍。

[![原论文 Figure 1：Overview of ST-Audio Encoder and ST-AudioLM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3affb9905ca5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3affb9905ca5/figure-1.png)

*论文图 1：左为编码器三阶段训练与词元分支，右为冻结编码器经连接器接入语言模型的问答流程（原论文 Figure 1）。*

左半底部为 7 通道 FOA 特征堆叠示意，向上经卷积层与切块嵌入进入变换器块，底部三色箭头区分三阶段训练路径，红色语义词元、粉色静态方向距离词元、橙色动态轨迹词元分别向上引出。右半下方为 W Y Z X 4 通道波形，上方冻结编码器经可训练连接器接入大语言模型，火焰图标表示连接器与 LoRA 可训练，雪花表示编码器与文本分词器冻结，文本提示中单个音频占位被 41 个表示块替换。

训练分三阶段，先学语义，再加静态定位，最后学动态轨迹并用冻结语义教师蒸馏保持识别，静态样本以常数轨迹回放。问答微调时冻结编码器与 OLMo2-7B-Instruct 基座，只训练两层多层感知连接器与 LoRA 适配器，按单源、双源归属、组合推理三阶段递进，样本量逐级累积。推理时每段 10 秒音频变为 1 个语义表示加 40 个时序表示，共 41 个音频表示经连接器映射后插入提示嵌入序列，原文未披露延迟与吞吐等部署开销。

### 轨迹监督与语义保持如何同时实现

前端把 4 通道对数梅尔特征与 3 通道强度向量沿通道堆叠为 7 通道输入，采样率 32 kHz ，1,024 点短时傅里叶变换，1,024 采样 Hann 窗，320 采样跳跃，128 个梅尔带覆盖 50 Hz 至 14 kHz ，动态范围 80 dB 。主干为 768 维 12 块 12 头 Transformer ，多层感知比 4 ，16×16 切块步长 16 ，特征图在切块前统一调整为 1,024 时间帧。强度特征提供有源强度方向线索，消融显示仅用对数梅尔时动态定位急剧恶化。

动态分支把变换器输出重排为时间与频率网格并沿频率平均，再插值为 40 个时间 bins ，经两块八头时序自注意力建模后逐拍预测活动对数几率、归一化三维方向与对数距离。静态片段以同一目标重复 40 次视为零运动，便于统一训练。下表给出问答课程三阶段样本累积情况，是理解冻结边界与训练顺序的前提。

| Stage | Question Type | # Tr. Samples | Percentages |
| --- | --- | --- | --- |
| I | A | 216K | 29.5% |
| II | A, B | 516K | 70.3% |
| III | A, B, C | 734K | 100% |

课程表显示训练池逐级累积，第一阶段仅单源感知 216K 占比 29.5% ，第二阶段加入双源感知与归属后达 516K 占比 70.3% ，第三阶段加入组合推理后达 734K 占比 100% 。这种累积设计使模型先建立单源状态感知，再学混合场景指认，最后学关系比较，附录对比显示分阶段比同轮数联合训练更能保持前两类能力。

为缓解动态训练冲刷语义，第三阶段保留语义头并用冻结第一阶段教师做对数几率蒸馏，权重为 20 ，另以 0.05 权重回放静态常数轨迹。消融中去掉蒸馏时语义 mAP 由 62.8% 降至 51.0% ，方向平均误差由 13.8 度降至 12.2 度，整轨准确率由 62.3% 升至 73.0% ，说明语义保持与定位精度之间存在权衡。40 bins 在语义与方向上最优，10 bins 与 20 bins 整轨分数略高但语义与方向稍差，强度向量整体优于仅加相位差。

### 轨迹感知词元在单源双源与组合推理中带来什么

评测基于受控划分，动态轨迹按标识分为 80% 10% 10% 训练验证测试，单源双源剪辑各半并均衡运动组合，源音频与轨迹标识不跨划分共享。编码器看 AudioSet mAP 、方向角误差与距离误差及 20 度整轨准确率，问答看事件检测 mAP 、是否准确率与受控答案准确率。对照覆盖零样本通用模型与问答训练模型，输入按各自原生支持取双耳、单声道或 FOA ，无人工听测，仅用受控答案与统一解析。

#### 组合推理主结果

组合推理要求比较两条已归属轨迹，零样本通用模型与仅 FOA 建模难以胜任。三族分别为时间关系变化、运动条件空间关系与跨源轨迹关系，输入按原生支持取双耳单声道或 FOA ，解析器统一。下表为组合三族的受控答案准确率，数值越大越好，平均为三族无加权平均，可直接比较轨迹感知词元与静态词元及定位导向特征的差异。

| Type Model |  |  | C: Compositional source-time-space reasoning Temp. rel. Move-spat. Traj. rel. | C: Compositional source-time-space reasoning Avg. |
| --- | --- | --- | --- | --- |
| – Random chance | 50.0 | 50.0 | 50.0 | 50.0 |
| Qwen2-Audio (Chu et al., 2024) | 51.6 | 35.9 | 45.6 | 44.4 |
| Audio Flamingo 3 (Ghosh et al., 2025) | 49.8 | 33.1 | 49.8 | 44.2 |
| Zero-shot MOSS-Audio-8B (Yang et al., 2026) | 50.4 | 33.1 | 45.6 | 43.0 |
| DIFFA-2 (Zhou et al., 2026) | 49.7 | 33.4 | 45.1 | 42.7 |
| Spatial-Omni (Zhu et al., 2026) | 49.9 | 28.2 | 46.8 | 41.6 |
| BAT (Zheng et al., 2024) | 76.3 | 51.6 | 55.3 | 61.1 |
| QA-trained PSELDNets-mACCDOA + OLMo2 | 86.3 | 50.3 | 51.4 | 62.7 |
| Spatial-AST-FOA + OLMo2 | 80.4 | 55.2 | 54.3 | 63.3 |
| ST-AudioLM (ours) | 86.0 | 55.8 | 60.6 | 67.5 |

本精简展示中 ST-AudioLM 平均 67.5 为同列最高，跨源轨迹关系 60.6 与运动条件空间关系 55.8 均为同列最高，时间关系变化 86.0 略低于定位导向对照的 86.3 ，不能断言各列全面最高。零样本各模型平均低于 50.0 ，说明通用语义与静态空间建模不足以支撑组合推理。运动条件空间关系各模型仅略高于随机，表明联合分辨运动、归属与定位仍是开放难点。

#### 数据分布是否均衡

为判断上述差距是否来自答案偏置，需先看问答运动组合是否均衡。若分布跨划分漂移，主结果差异可能来自数据而非表示，因此先核对再谈提升。下图为 3 类问答在训练验证测试中的运动占比饼图，行对应问答类型，列对应划分，可直接核对静态与动态比例是否跨划分稳定。

[![原论文 Figure 2：Motion-case statistics. We show distributions of motion cases for Type A, Type B, and Type C QA…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3affb9905ca5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3affb9905ca5/figure-2.png)

*论文图 2：三类问答在训练验证测试中的动静组合占比饼图，跨划分分布保持一致（原论文 Figure 2）。*

像素显示三列饼图完全一致，单源问答中动态占 67.7% ，静态占 32.3% 。双源问答中两者静态占 14.6% ，静态加动态占 28.2% ，两者动态占 28.6% ，动态加静态占 28.7% ，合计约 100% 。组合问答中两者动态占 22.0% ，静态加动态占 39.1% ，动态加静态占 39.0% 。跨划分稳定说明主结果差异更可能来自表示而非划分偏置。

空间变化答案的均衡性同样影响可信度，下图为方位仰角距离 3 组变化标签在三划分中的计数柱状图，蓝色与橙色分别代表相反方向，可核对顺逆时针与远近是否对称。若存在多数类捷径，变化类提升将不可信，因此需逐组核对计数。

[![原论文 Figure 3：Spatial-change annotation statistics.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3affb9905ca5/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3affb9905ca5/figure-3.png)

*论文图 3：方位仰角距离三组空间变化答案在三划分中的计数柱状图，方向基本对称（原论文 Figure 3）。*

像素显示训练集中方位顺时针 13,913 与逆时针 13,942 基本持平，仰角上移 8,083 与下移 8,156 持平，距离靠近 7,056 与远离 7,183 持平。验证与测试计数按比例缩小且方向对称，如验证方位 1,378 对 1,406 ，测试距离 1,756 对 1,832 。对称分布说明变化类问答无明显多数类捷径，轨迹敏感问题上的提升更可信。

### 哪些设计真正支撑语义保持与轨迹跟踪

编码器消融固定第三阶段训练设置，分别开关语义蒸馏、切换 10 20 40 时间分辨率、对比仅对数梅尔、加相位差与加强度向量 3 组前端。下表报告语义 mAP 、方向误差、距离误差与 20 度整轨准确率，方向距离误差越小越好，其余越大越好，可直接看出各改动的收益与代价。

| Setting | Semantic mAP ↑ | Spatial loc. DoA MAE ↓ | Spatial loc. Dist. MAE ↓ | Tracking Traj. Acc@20◦↑ |
| --- | --- | --- | --- | --- |
| (A) Semantic Distillation |  |  |  |  |
| Without | 51.0 | 12.2 | 0.30 | 73.0 |
| With (ours) | 62.8 | 13.8 | 0.32 | 62.3 |
| (B) Temporal Resolution |  |  |  |  |
| 10 bins | 58.5 | 14.1 | 0.31 | 65.4 |
| 20 bins | 58.3 | 14.0 | 0.31 | 64.4 |
| 40 bins (ours) | 62.8 | 13.8 | 0.32 | 62.3 |
| (C) FOA Input Features |  |  |  |  |
| FOA log-mel only | 56.7 | 71.5 | 0.48 | 1.6 |
| + IPD | 56.9 | 20.1 | 0.36 | 51.9 |
| + Intensity vector (ours) | 62.8 | 13.8 | 0.32 | 62.3 |

去掉蒸馏时语义由 62.8 降至 51.0 ，方向误差由 13.8 度降至 12.2 度，整轨由 62.3% 升至 73.0% ，证实语义保持以定位为代价。40 bins 语义 62.8 与方向 13.8 度最优，10 bins 整轨 65.4% 略高但语义仅 58.5 。仅对数梅尔时方向误差达 71.5 度且整轨仅 1.6% ，加相位差恢复至 20.1 度，加强度向量达最优，说明强度线索不可替代。

问答课程消融对比分阶段推进，第一阶段单源感知，第二阶段加入双源归属，第三阶段加入组合推理，同为 6 轮时分阶段按 2 加 2 加 2 推进。下表为各阶段后在同 held-out 池上的整体准确率与组合平均，可检验遗忘与组合能力如何权衡，判断课程是否必要。

| Stage | Training data | Type-A eval | Type-B eval | Type-C eval |
| --- | --- | --- | --- | --- |
| I | A | 76.5 | 32.7 | 13.7 |
| II | A+B | 76.8 | 53.0 | 10.2 |
| III | A+B+C | 76.3 | 52.6 | 67.5 |

第一阶段后单源整体达 76.5 ，双源仅 32.7 ，组合仅 13.7 。第二阶段后双源升至 53.0 ，组合仍仅 10.2 。第三阶段后组合跃至 67.5 ，单源保持 76.3 ，双源保持 52.6 。分阶段逐步建立 3 类能力，第三阶段在获得组合能力的同时基本保持前两类，附录联合训练组合相当但前两类保持稍弱，说明顺序引入有助于减少遗忘。

### 受控结论的边界与落地选型建议

结论成立依赖受控渲染假设，每段时长 10 秒且听者固定，运动以每 0.25 秒逐拍静态房间脉冲响应加 50 ms 交叉淡化近似，最大径向速度为 0.28 m/s，对应相对频移约为 \(8.2 \times 10^{-4}\)，低于 0.1% 而可忽略。高速掠过、连续散射变化、声源进出暂停加速与弯曲路径超出范围，问题多为首尾变化而非任意非单调运动，稠密混合与同类歧义未覆盖。

#### 真实录音检验与适配分工

真实泛化在 STARSS23 衍生问答上检验，零样本直接沿用合成问答训练后的检查点而不接触真实标注，保留部分单源事件识别与感知能力，双源归属与组合推理仍需真实监督。仅更新连接器与适配器参数的轻量适配在合成课程结束后继续训练两轮且冻结编码器，大幅提升双源定位、运动判断与归属准确率，在组合推理上保持最优，说明时空表示可迁移但关系推理依赖目标域数据。

另一路检验是 STAR-Bench 真实录音子集的零样本评测，共取 123 条不超过 10 秒的片段，其中静态定位 101 条、多源关系 12 条、动态轨迹 10 条。每题经 3 种循环选项顺序各测一次共 369 次作答以减少位置偏好，片段经短时包络相关对齐到原始录音并补齐至 10 秒。模型在 3 类及总体上均居首位，轨迹类优势最为明显，表明时序轨迹表示超出合成渲染流程仍有帮助。

迁移问答由 STARSS23 帧级标注构造，物理声源定义为片段内类别与音轨二元组，仅当类别在单音轨出现时才用类名指称，重复类实例仍可用于检测与验证。运动标签由首末活动标注计算，方位变化至少 10 度、仰角变化至少 10 度、距离变化至少 0.5 m 或相对变化至少 20% 即判为运动，提问仅在声源于锚点时刻活动时生成，时间锚点沿用开始中间结束表述而不暴露数字时间戳。

在每阶段混入约 5% 真实问答的混合训练按家族分层抽样，三阶段分别加入 10,822 条、25,822 条与 41,422 条真实问题，前两阶段不足配额时放回抽样，第三阶段不放回并在家族间调剂余量。该方式取得最强单源总体效果，双源总体与轻量适配相当，不同指标各有互补。运动条件空间关系在合成与真实中均仅略高于随机，需同时完成运动辨别、声源归属、定位与关系比较，仍是开放难点。

#### 复现要素与任务选型

复现需区分三件事，论文称将发布生成脚本与元数据过滤器，项目页链接本次可达但第三方来源不能证明代码权重已公开，权重是否提供下载与系统能否直接运行原文未披露。训练需 AudioSet 事件波形、SoundSpaces 2.0 与 Matterport3D 网格，编码器三阶段与问答三阶段流程已披露，随机种子与采样细节见附录，硬件型号与耗时原文未披露。

前端按 32 kHz 采样计算 1,024 点短时傅里叶变换，采用 1,024 采样汉宁窗与 320 采样跳长，功率谱映射到 50 Hz 至 14 kHz 范围内 128 个梅尔频带并压缩到 80 dB 动态范围，声强特征由互谱投影经梅尔滤波得到。主干采用 768 维嵌入、12 层变换器、12 头注意力与 16×16 分块，特征图在分块前整理为 1,024 时间帧，时序模块为两层八头自注意力，每分箱输出一个活动对数几率、归一化三维方向向量与标量对数距离。

编码器问答阶段冻结编码器与 OLMo2-7B-Instruct 基座，仅训练两层多层感知机连接器与秩 16 的适配器，3 类问答各训练两轮，连接器将 768 维表示映射至 4,096 维。其中单源阶段连接器与适配器学习率分别为 \(2 \times 10^{-4}\) 与 \(1 \times 10^{-4}\)，后两阶段降为 \(1 \times 10^{-4}\) 与 \(5 \times 10^{-5}\)。静态方向与距离全局表示仅用于编码器监督而不送入大语言模型，轨迹监督的 41 词元接口更适合兼顾语义与时序定位的任务。

伦理上系统可能继承 AudioSet 标签与仿真场景分布偏差，不标注也不推断说话人身份等个人属性，但语音相关标签仍可能编码人口与语境偏差。论文明确不把合成基准成绩视为真实稳健性的替代，承诺发布生成脚本与元数据过滤器以支撑透明与可复现，落地前需在目标人群与场景中另行评估偏差与失效模式，项目演示仅用于对照静态与运动示例而不替代受控指标。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 32 kHz ，10 秒 FOA 四通道加三通道强度特征，1,024 点短时傅里叶变换，1,024 采样 Hann 窗，320 采样跳跃，128 个梅尔带 50 Hz 至 14 kHz ，80 dB 范围，40 时间 bins 每 250 ms ，41 个音频表示，延迟与 RTF 原文未披露
- **训练与评测数据**：AudioSet 事件波形经 SoundSpaces 2.0 与 Matterport3D 网格渲染为 FOA ，40,000 训练 4,000 验证 10,000 测试剪辑，问答训练池 734,402 ，验证 73,465 ，测试 183,834 ，另用 STARSS23 真实录音与 STAR-Bench 子集做迁移评测
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练耗时，仅披露优化器 AdamW 与轮数等设置，推理硬件原文未披露
- **核心超参数与配置**：主干 768 维 12 块 12 头，多层感知比 4 ，16×16 切块，时序块两块八头，LoRA 秩 16 系数 32 丢弃 0.05 ，问答 A 类连接器与适配器学习率 2×10 负 4 次方与 10 负 4 次方，B C 类 10 负 4 次方与 5×10 负 5 次方，编码器两阶段 20K 50 轮与 100K 20 轮
- **推理速度与部署开销**：每段 10 秒输出 41 个音频表示，零样本生成上限 24 词元，延迟吞吐显存与参数量原文未披露
- **开源产物与协议状态**：论文给出项目页链接并称将发布生成脚本与元数据过滤器，本次收到第三方链接显示可达，但不能证明代码权重数据已公开，权重下载与直接运行状态原文未披露
- **附录与补充材料要点**：附录含架构前端与损失权重，基线实现，训练配置，评测解析，课程对比，真实迁移构造与 STAR-Bench 对齐，渲染交叉淡化与多普勒可忽略论证，方位八扇区与距离分箱规则及问答统计

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2043`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2043/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2043.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2043`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：ST-Audio Encoder语义mAP达62.8远超定位基线29.7且距离误差最优为0.32m，问答方位与变化显著领先同词元静态基线。

- 核心优势：STAR-Bench零样本总体50.4与轨迹类60.0均为最高且远超次优26.7，证明合成到真实录音的轨迹泛化能力。

- 核心优势：围绕语义蒸馏、时间分辨率与强度向量前端完成直接消融，并对比课程与联合训练，组件因果证据完整。

- 主要短板：所有模型运动条件空间关系仅50.3%至57.6%略高于50.0%随机基线，联合分辨运动接地定位比较仍是开放难题。

- 主要短板：结论限于室内同房间1至2源10秒受控轨迹，动态渲染为分仓静态脉冲响应加交叉淡化且省略多普勒频移。

- 主要短板：代码模型权重数据集与复现材料均未提及链接，仅项目页可访问但未确认开放资源，当前无可核对产物。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
