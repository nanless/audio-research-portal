---
title: "RoboHEARD: An Audio-Visual Dataset for Multi-Speaker Speech Recognition in Real-World Human-Robot Interaction"
date: 2026-12-26
draft: false
tags: [音视频语音识别, 多说话人语音识别, 数据集, 基准测试, 数据集构建]
categories: [论文速递]
description: "RoboHEARD 用移动服务机器人的六麦克风与六路相机采集 62.75 小时多人交互语料，提供说话人、时间戳、转写标注及离线和流式音频基线；它揭示了真实人机重叠的识别难度与延迟代价，但相机尚未进入基线评测，离线与流式的差距也不能只归于未来上下文。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40614"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "RoboHEARD：移动服务机器人多说话人视听语音识别数据集与音频基线"
paper_digest_original_title: "RoboHEARD: An Audio-Visual Dataset for Multi-Speaker Speech Recognition in Real-World Human-Robot Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40614v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40614v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40614v1.pdf"
paper_digest_version_manifest_sha256: "e55409fdd3a682f1fb0307e59d78a20e25948fd00490f4bc89b99a4058e8497b"
paper_digest_primary_task: "音视频语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-asr","label":"音视频语音识别"},{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "RoboHEARD 用移动服务机器人的六麦克风与六路相机采集 62.75 小时多人交互语料，提供说话人、时间戳、转写标注及离线和流式音频基线；它揭示了真实人机重叠的识别难度与延迟代价，但相机尚未进入基线评测，离线与流式的差距也不能只归于未来上下文。"
paper_digest_reader_sections: [{"heading":"移动服务机器人为何必须同时处理说话人、时间和内容","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"RoboHEARD 的输入规格、六路视角与说话人隔离划分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两种服务场景、重叠标注与一秒钟信号去向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频基线的微调边界、双轨流程与流式执行","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"语音重叠结构、评测口径与开发集延迟门槛","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"离线微调与流式基线的错误率、延迟代价及未测范围","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据集能支持的结论、工程选择与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Artificial Intelligence, Wuhan University, Wuhan, China"],"name":"Wang Xiang"},{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China"],"name":"Fei Su"},{"affiliations":["School of Cyber Science and Engineering, Wuhan University, Wuhan, China"],"name":"Peijun Yang"},{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China"],"name":"Dong Liu"},{"affiliations":["X Square Robot, Shenzhen, China"],"name":"Guoqing Wang"},{"affiliations":["X Square Robot, Shenzhen, China"],"name":"Youde Liu"},{"affiliations":["Beijing AISHELL Technology Co., Ltd., Beijing, China"],"name":"Hui Bu"},{"affiliations":["X Square Robot, Shenzhen, China"],"name":"Xiaoyi Qin"},{"affiliations":["X Square Robot, Shenzhen, China"],"name":"Ruyi Gan"},{"affiliations":["X Square Robot, Shenzhen, China"],"name":"Hao Wang"},{"affiliations":["School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, China","School of Artificial Intelligence, Wuhan University, Wuhan, China"],"name":"Ming Li"}]
paper_digest_abstract_sha256: "799a8f13e6c5ee61c357299f4fdb50b4c49f9281081e960c84d087224a4c70ec"
paper_digest_sidecars: {"citation.bib":{"sha256":"08e6b923a36f1f8913f757e54598aa6ae4a5cfb291148f03c5009f12fee7efa9","url":"/audio-research-portal/client/papers/2026-12-26/2612-40614/citation.bib"},"citation.json":{"sha256":"ecd105e1d18db032fd8b9b356d559b309ab732e4820b5cd84b0461f696f98213","url":"/audio-research-portal/client/papers/2026-12-26/2612-40614/citation.json"},"citation.ris":{"sha256":"ba5648c5d3f77db84970a57ead9c4d6b7bb1329ced346d93926efcf780654d3f","url":"/audio-research-portal/client/papers/2026-12-26/2612-40614/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9fc9acf81a3394acab9e8f535131846a9f2954344d0573d84a811414cfc086f1","url":"/audio-research-portal/client/papers/2026-12-26/2612-40614/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "14252d1c4012fc7b228ffd7eb028ccb526657f13f5bb7bb04e04e7c906fe2210"
paper_digest_api_reader_plan_sha256: "d9652b44cfeaca9ba5b739bc306f40bd69b24dcd015d52c93bb7345b7a83a97a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ed56ee6ac9a433633eac388d926dc6c5556d4c10a90c7e7c58babc6080fe3f8a"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3dc9661ee0dc58d136bf50b10a8a1bb7f2d25382f1f33cc738c181f0c230fff4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "97961da2ede2e6f84a47bf05ac1a8e2a02de07eab74867da35929efa236e769c"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8b0a5bf98e0138c62a8d654d1c7e5f47c3532e4b2fbd5277df151771050c9b27"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 RoboHEARD：移动服务机器人多说话人视听语音识别数据集与音频基线

> 英文题目：*[RoboHEARD: An Audio-Visual Dataset for Multi-Speaker Speech Recognition in Real-World Human-Robot Interaction](https://arxiv.org/abs/2612.40614v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)；[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.0/10 | 技术严谨 6.0/10 | 实验充分 5.9/10 | 清晰度 7.1/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Wang Xiang：School of Artificial Intelligence, Wuhan University, Wuhan, China
- Fei Su：School of Computer Science, Wuhan University, Wuhan, China
- Peijun Yang：School of Cyber Science and Engineering, Wuhan University, Wuhan, China
- Dong Liu：School of Computer Science, Wuhan University, Wuhan, China
- Guoqing Wang：X Square Robot, Shenzhen, China
- Youde Liu：X Square Robot, Shenzhen, China
- Hui Bu：Beijing AISHELL Technology Co., Ltd., Beijing, China
- Xiaoyi Qin：X Square Robot, Shenzhen, China
- Ruyi Gan：X Square Robot, Shenzhen, China
- Hao Wang：X Square Robot, Shenzhen, China
- Ming Li：School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, China；School of Artificial Intelligence, Wuhan University, Wuhan, China

## 📌 核心摘要

**问题与瓶颈：** 服务机器人在真实交互中同时充当机载感知平台、对话参与者和声学干扰源。机器人需要利用 6 麦克风阵列、6 路摄像头和 2 路自身播放参考信号，判断谁在何时说了什么，并输出说话人身份、话语起止时间和转写。人机相对位置持续变化，多人重叠、机器人自身回声与机械运动噪声、视觉遮挡还会共同出现；既有语料多由固定设备或人体佩戴传感器采集，其传感器布局、运动模式和交互方式与移动服务机器人不同。

**核心思路与方法架构：** 论文构建 RoboHEARD（Robot-centric Embodied Hearing and Dialogue）数据集及评测协议。数据包含 314 个会话、62.75 小时普通话、91 名参与者和 82,662 条带说话人、起止时间及转写的语句，并按说话人互不重叠的方式划分训练、开发与测试集。音频来自头顶 6 麦克风阵列及 2 路机器人播放参考，视频来自 6 个视角。预处理用播放参考对 6 路麦克风执行声学回声消除（AEC，用于压住机器人自身回声），同时保留原始通道和 AEC 后通道。离线基线依次运行加权预测误差去混响（WPE）、开放嵌入式听觉系统（ODAS）空间处理、Nemotron 说话人分离、引导源分离（GSS）和 Qwen3-ASR-1.7B；流式基线以 ODAS 跟踪声源、以 1.12 s 块更新说话活动，再按说话人路由至流式 Paraformer 增量转写。识别目标只包含人类语音，机器人自身话语被排除。

**关键实验与核心代价：** 重叠统计以至少 1 人发声的时间并集为分母：在 43.90 小时人类语音时间中，至少 2 人同时说话占 34.3%，再把机器人发声计入任一重叠后升至 45.5%；人机语音重叠共 7.88 小时，占人类语音时间 18.0%。在开发集、固定 GSS 源分离前端的同一转写任务下，对 Qwen3-ASR-1.7B 微调使时间受限最小置换字符错误率（tcpCER，越低越好）从 67.19% 降至 63.36%，原文报告相对降幅为 5.70%。测试集上，微调后的离线 Qwen3-ASR-1.7B 基线 tcpCER 为 64.40%，流式 Paraformer 为 82.25%，相差 17.85 个百分点；原文指出两者在源分离和识别架构上也不同，不能把差距只归于未来上下文受限。流式基线在开发集上第 95 百分位的端点延迟（ED）和首个稳定词元时间（TTFST）分别为 0.538 s 和 4.099 s，未超过 1.5 s 和 4.5 s 的限制，评测硬件为 1 块 RTX 5090；但两套官方基线都只使用音频，视觉收益尚未量化。

**适用边界与深读导览：** RoboHEARD 目前覆盖普通话、家庭陪伴与导航购物协助 2 类场景、91 名参与者和单一机器人平台。尽管 3 个划分按说话人隔离，其人类语音重叠和机器人发声占比并不相同，论文也未给出分场景或分重叠强度的基线结果；原文没有报告主观听测或神经预测质量评分，所测指标限于识别错误与响应时延。深读时可进一步核查 tcpCER 的 5 s 边界容差（collar）如何影响重叠话语的说话人匹配、离线与流式差距中分离器和识别器的混杂，以及缺少视觉基线与视觉标注条件时，该语料能够支持哪些音视频结论。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/robohead-smiip/robohead_baseline> — 链接可访问（HTTP 200）

- 第三方资源：<https://roboheard.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 移动服务机器人为何必须同时处理说话人、时间和内容

#### 服务场景与数据缺口

在家庭陪伴、导航和导购等真实服务中，机器人既要听见人，也要知道人在哪里、何时开口。论文将移动服务机器人置于多模态感知平台、对话参与者和声学干扰源三重角色：人和机器人的相对位置与朝向不断变化，多个人会重叠说话，机器人自身语音的回声和机械运动噪声又会掩蔽人声。固定设备或人佩戴传感器采集的资源与这种条件相差很大，因为机器人一边移动一边交互，传感器位置、运动模式和对话结构都会改变。

论文回顾的目标说话人提取、视听增强、会议与第一人称多说话人数据，多面向固定录音、固定会议或人体佩戴设备。RoboHEARD 则把这些条件集中到同一批会话：移动机器人自身语音、变化空间关系和多个机载视角同时在场，机器人作为可移动传感器、对话方和噪声源的三重角色得以保留。

#### 联合转写任务与同步观测

论文把多说话人视听语音识别写成对整段会话的联合转写。麦克风信号 \(X\)、多路视频 \(V\) 与机器人播放参考 \(R\) 是三类随时间变化的输入；系统对第 \(i\) 条估计输出说话人标签 \(s_i\)、起始与结束时间戳 \(t_i^{on}\)、\(t_i^{off}\) 以及转写 \(w_i\)，并给出估计条数 \(N\)。标签是会话内身份，时间戳是时间位置，转写是文本序列。说话人标签在同一会话内须保持一致；不同人的话可以时间重叠，系统仍要分别转写。识别目标覆盖对机器人说的人和人与人之间的对话；机器人自身语音单独标注，并排除在识别目标之外。

采集平台把上述输入落实为同步的机载观测：六麦克风均匀圆阵水平安装在机器人头顶，半径 35.05 mm，相邻间隔 60°，3 号麦克风对准正前方；6 路相机包括前向立体相机一对、头部左右鱼眼相机和左右腕部相机。音频按 8 通道、16 kHz、16 位记录，前 6 通道保存原始麦克风信号，后 2 通道保存机器人播放参考，用于在全部麦克风通道上执行回声消除，并保留处理前后版本。视频各路为 1600×1300、30 fps。这样的同步布局使麦克风信号 \(X\)、视频流 \(V\) 与播放参考 \(R\) 能逐会话对齐，既检查回声消除前后的差异，也保留遮挡、跨视角关联和移动声源所需的证据。两个场景的任务组织不同：家庭陪伴围绕日常问答和多人闲聊，导航导购则让机器人边移动边介绍商品并接受关于功能、价格和位置的提问。开发集中，家庭陪伴会话有 2–4 人，导航导购会话有 5–8 人；群体规模与空间变化共同构成需要泛化的条件。

#### 识别边界与流式评测

因此系统要回答谁在何时说了什么，识别输出同时包含说话人归属、时间段与文本。人机同时说话时，回声消除只压掉机器人播放成分，同时出现的人声仍需分离；即使机器人回声完全消失，多人重叠仍会同时考验分离、说话人归属和内容识别。流式场景需要边接收边输出，可用未来上下文受限。论文据此先建立标注、划分与评测协议，并给出音频基线；相机对视听识别的贡献是它提出的待验证方向，现有结果仍来自音频系统。

### RoboHEARD 的输入规格、六路视角与说话人隔离划分

RoboHEARD 把移动服务机器人在真实会话中能拿到的感知信号与逐句标注配对。采集平台在头顶装六麦克风环形阵列，半径 35.05 mm，相邻麦克风夹角 60°，其中 3 号位于正前方；音频以 16 kHz、16 位记录，原始文件有 8 个通道，前 6 路为原始麦克风信号，后 2 路为机器人播放参考，用来对 6 路麦克风做声学回声消除（AEC）。视频来自 4 路头部相机和 2 路腕部相机，均为 1600 × 1300、30 fps；论文同时保留原始多通道音频与 AEC 处理后的版本，并强调评估信号全部由机载传感器采集。
机身各传感器的位置与视角分配见以下示意。

![原论文 Figure 1：Schematic of the robot’s onboard sensors.](/audio-research-portal/images/papers/2612.40614/figure-1-23c3d507fed3c91d.png)

*论文图 1：机器人机身传感器布置：头顶六麦克风环形阵列、四路头部相机与双腕相机（原论文 Figure 1）。*

从头顶阵列俯视图可见 1–6 号麦克风围成水平圆阵，3 号位于 0° 前方；上方前向双目和左右侧鱼眼相机组成 4 路头部视角，左右腕部夹爪相机再提供 2 路近身视角。传感器分布在不同高度和朝向，这既可能补充遮挡处的视觉信息，也会带来跨视角关联问题；论文的两条音频基线仅使用音频输入。

#### 说话人隔离划分与总体规模

采集后的会话经标注并按说话人隔离划分为训练、开发与测试三部分，完整规模见下表。

| Split | Sessions | Hours | Speakers | Utterances |
| --- | --- | --- | --- | --- |
| Train | 163 | 29.94 | 48 | 33,253 |
| Dev | 47 | 10.20 | 13 | 18,823 |
| Test | 104 | 22.61 | 30 | 30,586 |
| Total | 314 | 62.75 | 91 | 82,662 |

按保留的全部行列核对，163+47+104=314 个会话，29.94+10.20+22.61=62.75 小时，48+13+30=91 位说话人，33,253+18,823+30,586=82,662 条话语，均与合计行一致。测试划分有 104 个会话，比开发划分的 47 个多；三部分说话人不重合，所以结果衡量对未见说话人的泛化，超出在已有说话人上拟合的范围。论文另给中位会话时长 11.1 分钟，并说明开发集中家庭陪伴每会话涉及 2–4 人、导航与购物辅助每会话涉及 5–8 人。

### 两种服务场景、重叠标注与一秒钟信号去向

#### 场景与标注

家庭陪伴场景以家居空间为背景：多人围在机器人旁闲聊、询问信息、互相交谈，也会在机器人回答时继续说话、追问或打断；家具布置、人的位置和朝向变化会让远处说话人被遮挡。导航与购物辅助场景中，机器人一边移动一边介绍商品、价格和位置，参与者会交叉走动、互相遮挡并并行交谈，持续改变彼此距离、方位和相对朝向，机器人运动还带来机械噪声。
下面两个场景各给出一段现场画面及对应的机器人视角空间示意。

![原论文 Figure 2：The two recording scenarios in RoboHEARD.](/audio-research-portal/images/papers/2612.40614/figure-2-2e0cae828f07d16f.png)

*论文图 2：家庭陪伴与导航购物中的多人采集示例及对应空间位置（原论文 Figure 2）。*

子图（a）的现场图标出 1、2 号共 2 人，下方示意他们位于沙发和茶几附近；子图（b）现场图标出 1、2、3 号共 3 人，下方示意他们与价目牌的相对位置。上下两排用同一编号，把机器人前向相机画面中的人对应到俯视空间；这里只是场景示例，开发集会话人数范围在正文中另给为家庭陪伴 2–4 人、导航与购物辅助 5–8 人。

每条人类话语都带说话人标签、起止时间戳和转写；不同说话人使用独立标注层，2 人或多人的重叠时段按说话人分别保留，机器人自己的话另有专用标注层。所谓说话人分离与归属，在这里就是说明谁在何时说话并把相应内容归给谁，同时保留重叠。数据还提供同步 6 路视频和原始、回声消除后的音频，可分别研究声学前处理、说话人归属、识别和多模态融合。

#### 一秒钟输入的形状变化

为把规格落到具体张量，假设截取一段持续 1 s 的会话做教学演算；数字仅由已披露采样率与帧率推得，原文提供的可引用规格仍是前述采样率与帧率。

按“通道 × 时刻” 记，16 kHz 采样使每通道在 1 s 内有 16,000 个采样点，原始 8 通道音频是 \(8\times16,000\)，前 6 行是麦克风，后 2 行是播放参考。AEC 用后 2 路参考处理后，可得 6 通道人类拾音，形状为 \(6\times16,000\)；内存排列以及 AEC 的帧长、步长在原文中留白。

同一秒里，6 台相机各以 30 fps 产生 30 帧、每帧 1600 × 1300 像素的画面，因此有 6 × 30 幅图像进入同步视频记录。原文只给出分辨率与帧率；像素通道数、色彩格式及把多视角拼成模型张量时的维数属于留白信息。两条音频基线仅接入音频，视频不进入后续识别形状。

离线路径拥有整段会话，先经加权预测误差（WPE）去混响和 ODAS 空间处理，再由 Nemotron 做说话人分离；引导式源分离（GSS）结合 6 通道 AEC 后音频与各说话人活动，输出按说话人分开的音频，Qwen3-ASR-1.7B 对每一路独立转写。论文对这些模块的帧长、步长、时频特征维度或码本保持留白，1 s 样本的后续帧矩阵因此缺少必要参数。

流式路径在评测中按 100 ms 的包实时回放，1 s 等于 10 个包。在线 ODAS 处理到达音频并形成声源轨迹，Nemotron 以 1.12 s 分块更新说话人活动，二者在按说话人路由处汇合。按 16 kHz 折算，1.12 s 名义上覆盖每通道 17,920 个采样点；窗口、帧移和初始缓存属于原文留白，完整的 1.12 s 更新时点需结合这些参数。流式 Paraformer 以增量方式解码，文本随新包更新。

最终输出仍要回到说话人标签、起止时间与转写，并在会话内追踪同一身份。论文两条基线均以音频为输入，这里的“端到端” 覆盖从 6 通道 AEC 音频经说话人活动、分离、路由到文本的音频链路，属于音频单模态流程；特征层融合、跨视角匹配以及把跨视角关联作为检索结果来评测的模型属于后续方向。

### 音频基线的微调边界、双轨流程与流式执行

论文的两条音频基线都从 AEC 后的 6 通道音频起步，但从说话人活动到识别器的组织方式不同。下图左列为离线路径，右列为流式路径，外侧支路负责把 6 通道音频送入引导式分离或把 ODAS 轨迹送入路由。

![原论文 Figure 4：Offline and streaming baselines.](/audio-research-portal/images/papers/2612.40614/figure-3-5ac12ba4a53d0bca.png)

*论文图 3：离线与流式音频基线的双路流程及分支汇合点（原论文 Figure 4）。*

离线列依次经过 WPE 与 ODAS、Nemotron 说话人分离、引导式源分离和 Qwen3-ASR-1.7B，得到整场转写；流式列依次经过在线 ODAS、Nemotron 的 1.12 s 更新、按说话人路由和流式 Paraformer，得到滚动转写更新。外圈箭头标明原始 6 通道去 GSS、ODAS 轨迹去路由；这些箭头表示推理时数据去向，训练时损失沿网络反向传播的方向属于另一层含义。

#### 微调阶段与冻结边界

论文把官方训练划分再分成 135 个会话用于微调、28 个会话用于内部验证，二者说话人不重合；微调对象是识别器，输入片段最长 20 s，并按时间约束最小排列字符错误率（tcpCER）最低选择检查点。原文只说明在源分离保持固定的条件下微调 Qwen 识别器，损失函数、优化器、学习率、批大小、训练步数、精确参数量、冻结层范围或温度等配置在原文中留白，需按原文披露为限。

训练与评估使用的说话人活动来源不同：GSS 在生成微调材料时使用参考活动，正式评估时使用说话人分离模块预测的活动。这样安排使训练输入与评估阶段可得信息保持区分；训练和测试的活动来源差异，其影响属于原文量化结果之外的内容。Qwen 只取得分离后的音频，图中输入分支仅有音频，因此两条基线属于音频单模态系统；视听融合模型属于后续方向。

#### 流式执行与观测项

流式推理时，在线 ODAS 持续处理输入，Nemotron 每 1.12 s 更新说话人活动，按说话人路由据此组织送给流式 Paraformer 的音频，识别器增量产生转写更新。原文将流式 Paraformer 描述为仅依据当前与历史音频的增量解码器；定位、说话人更新、路由与识别器内部前瞻窗口各自的延迟构成在原文中留白。评估把会话按 100 ms 包实时回放，以会话级第 95 百分位端点延迟（ED）和首个稳定词元时间（TTFST）衡量响应，这两个量只在开发集报告，测试集对应格为破折号。

### 语音重叠结构、评测口径与开发集延迟门槛

#### 评分、延迟与公平性

这里的比较以人类语音为唯一评分对象。MeetEval 的时间约束最小排列字符错误率（tcpCER）先在一个会话内匹配说话人排列，再在 5 s 边界容差下计算字符错误率，单位为 %，数值越低越好。端点延迟（ED）从计划回放结束计到最终输出，首个稳定词元时间（TTFST）从强制对齐得到的首次语音起点计到首个归一化字符与最终转写永久一致；论文要求开发集会话级第 95 百分位分别不超过 1.5 s 与 4.5 s，并使用一张 RTX 5090 按 100 ms 包回放。官方划分按说话人隔离、评分排除机器人自语；离线与流式基线还同时换了分离和识别结构，两项错误率之差混合了这层结构差异与有无未来上下文的影响，解释时需将二者分开。

#### 重叠时间的汇总口径

重叠比例以至少一人说话的区间并集为分母，论文给出的总人类语音时间为 43.90 小时。下表按机器人是否发声与同时说话人数列出互斥占时，并单列总体重叠。

| Split | Robot silent 1 spk. | Robot silent ≥2 spk. | Robot speaking 1 spk. | Robot speaking ≥2 spk. | Overall Overlap |
| --- | --- | --- | --- | --- | --- |
| Train | 69.6 | 21.7 | 6.6 | 2.0 | 30.4 |
| Dev | 35.1 | 35.9 | 12.9 | 16.2 | 64.9 |
| Test | 44.7 | 30.8 | 16.4 | 8.1 | 55.3 |
| All | 54.5 | 27.5 | 11.2 | 6.8 | 45.5 |

汇总行四格相加为 54.5%+27.5%+11.2%+6.8%=100.0%，其中至少 2 人同时说话占 27.5%+6.8%=34.3%，把机器人发声也算入重叠后占 27.5%+11.2%+6.8%=45.5%。以 43.90 小时乘 34.3%，约有 15.06 小时存在人类之间同时说话；这是按全部人类语音时间合并的结果，三个划分百分比按各自时长加权后与其对应。各行保留一位小数时总和在 99.9% 到 100.1% 之间波动，属于舍入，比例关系保持自洽。

分划分看，总体重叠在训练、开发、测试集分别为 30.4%、64.9%、55.3%，三个划分中开发集最高；正文用更高精度报告纯人类重叠为 23.78%、52.05%、38.93%，与表中相应两格相加的一位小数结果相符。机器人发声在三个划分分别占人类语音时间的 8.65%、29.07%、24.51%，对应表中两格的 8.6%、29.1%、24.5%，也只差舍入。整体上人机同时发声占 11.2%+6.8%=18.0%，原文另折算为 7.88 小时，并称这相当于机器人 16.19 小时语音的 48.7%；在该人机重叠中，37.9%（2.99 小时）还伴随至少 2 人同时说话，说明仅消掉机器人回声仍会留下大量多人重叠。

这些统计描述数据难度和划分差异；模型在各重叠程度下的错误率需另行实验。论文当前给出的是按划分与活动类别的语音时间统计；机器人是否发声、同时说话人数或场景下的基线 tcpCER 分层结果留待补充。因此，开发集重叠率最高这一点与错误率差异之间的因果联系仍需专门测量，会话级比例与会话内话语加权比例也应区分。

### 离线微调与流式基线的错误率、延迟代价及未测范围

沿用上述评分口径与官方说话人隔离划分，下面按离线、流式两种模式给出音频基线。错误率列的单位是 %，ED 与 TTFST 只在开发集报告且单位为 s。

| Mode | ASR model | Dev | Test | ED | TTFST |
| --- | --- | --- | --- | --- | --- |
| Offline | Qwen3-ASR-1.7B | 67.19 | — | — | — |
|  | + fine-tuning | 63.36 | 64.40 | — | — |
| Streaming | Paraformer | 81.65 | 82.25 | 0.538 | 4.099 |

离线部分，Qwen3-ASR-1.7B 微调前开发集 tcpCER 为 67.19%，微调后为 63.36%，绝对下降 3.83 个百分点，原文给出的相对降幅为 5.70%；成对的前后数值只在开发集，微调前测试格是破折号，测试集只报告微调后的 64.40%。流式 Paraformer 的开发集为 81.65%、测试集为 82.25%，其开发集第 95 百分位 ED 为 0.538 s、TTFST 为 4.099 s，分别低于 1.5 s 与 4.5 s 门槛。

测试集上微调后离线 Qwen 为 64.40%，流式 Paraformer 为 82.25%，两数相减得到 17.85 个百分点差距。原文同时指出两系统在源分离与识别架构上不同，这个差距同时包含架构差异与未来上下文两个层面，解释时需将二者分开。流式基线提供了开发集延迟，但精度更低；两条离线行的 ED、TTFST 格均为破折号，对应报告空缺，与零延迟含义不同。

微调前后的开发集对照在源分离固定的条件下进行，较能隔离识别器更新带来的变化；测试集的微调前起点为破折号，同样降幅的验证需要该起点。消融前端、说话人分离、路由与识别器各自对离线与流式差距的贡献，以及任何接入相机的基线，均属于当前报告之外。表中给出各条件的单个点估计；单独的说话人归属准确率、按重叠或场景分层的误差、置信区间、重复实验方差与显著性检验留待补充。

### 数据集能支持的结论、工程选择与复现前提

RoboHEARD 的确定贡献是把移动机器人自身语音、机械运动、人与人及人与机器人重叠、位置变化和遮挡放进同一套同步会话，并给说话人标签、起止时间、转写和 6 路视频。现有结果说明这套数据与协议能够区分离线和流式音频基线、能量出流式响应，并显示在源分离固定下微调识别器可改善开发集误差；视听融合与相机视角贡献的证据仍需专门实验，当前基线与报告结果均使用音频。

工程选型上，如果允许读取整段会话且以字符准确率为先，论文的离线微调路径是唯一给出测试集成绩的选择；如果必须边输入边返回，流式路径是唯一给出开发集延迟证据的选择，代价是更高错误率，测试延迟仍为报告空缺。单张 RTX 5090 的实时回放提供的是该硬件条件下的响应证据，机器人机载芯片、功耗和散热条件下的表现需要另测；长期运行、网络条件与真实部署同样在现有测试范围之外。离线与流式之间同时存在分离和识别结构差异，该差距包含多种来源。

统计与泛化范围方面，下面这些指标属于当前报告之外：置信区间、方差、显著性，以及按场景、说话人数、机器人活动或重叠率的分层结果。开发集有 47 个会话，测试集有 104 个会话，说话人隔离支持对未见说话人的评估；新房间、新机器人位置与跨语种表现仍需专门验证。动作和姿态标注、人工主观评分也在当前材料之外；现有证据支持多说话人转写与说话人归属的音频评测，视觉线索贡献需要单独实验。

评测执行也有明确的计分范围与时间口径。评分只针对人类语音，以时间约束最小排列字符错误率（tcpCER）汇总，会话内完成说话人匹配并设 5 s 容差；回放器按 100 ms 数据包实时重放会话。端点延迟（ED）从计划回放结束计到最终输出，首个稳定词元时间（TTFST）从强制对齐确定的首个语音起点计到第一个规范化字符永久匹配最终转写。开发集要求会话级第 95 百分位数的 ED 不超过 1.5 s、TTFST 不超过 4.5 s。离线微调前，训练集再分为 135 个会话用于微调、28 个会话用于验证，两边说话人不相交；微调片段最长 20 s，按最低验证 tcpCER 选择检查点。引导源分离（GSS）在训练时使用参考活动、评估时改用预测活动，复现实验需区分训练输入与推理输入。

复现方面，论文给出基线系统与评测代码链接以及项目网页，两个链接当前可访问；模型权重、完整数据集和演示的提供方式在现有材料中留白，链接维护者与直接运行状态也超出当前来源证据。公开代码、权重下载、数据获取与环境可直接运行分属不同事项，现有材料支持的是其中链接可访问这一项。训练配置、信号帧参数、前瞻窗口与 RTF 的缺项已在前面点明，具体实现应以原文披露为限。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频为 16 kHz、16 位、原始 8 通道（前 6 路为麦克风，后 2 路为机器人播放参考），另提供 6 路声学回声消除后的版本；视频为 1600 × 1300、30 fps、共 6 路。评估以 100 ms 包回放，流式说话人活动每 1.12 s 更新一次；原文未披露 AEC 与识别所用帧长和步长、编码码率、前瞻窗口及 RTF。
- **训练与评测数据**：RoboHEARD 含 314 个会话、62.75 小时、91 位说话人、82,662 条人类话语，划分为训练 163 会话/29.94 小时、开发 47 会话/10.20 小时、测试 104 会话/22.61 小时，三部分说话人不重合，语种为普通话；微调时再把训练集分成 135 个微调会话与 28 个内部验证会话，两者说话人不重合，片段最长 20 s。
- **算力与训练耗时**：训练所用 GPU 或 TPU 的型号、数量、训练步数和耗时均未披露；延迟评测使用一张 RTX 5090，并按 100 ms 包实时回放会话。
- **核心超参数与配置**：原文未给优化器、学习率、批大小、训练轮数、随机种子、冻结层和温度等设置；已披露的是训练片段最长为 20 s，内部验证选择 tcpCER 最低的检查点，引导式源分离在训练时使用参考说话人活动而评估时使用预测活动，源分离保持固定，流式 Nemotron 以 1.12 s 块更新。
- **推理速度与部署开销**：Qwen3-ASR-1.7B 的名称标示 1.7B 参数级别，其他模块的精确参数量、显存与 RTF 未披露；流式 Paraformer 在开发集的第 95 百分位 ED 为 0.538 s、TTFST 为 4.099 s，满足 1.5 s 与 4.5 s 门槛，测试集延迟未报告。
- **开源产物与协议状态**：论文给出基线系统与评测代码链接以及项目网页，这两个链接当前可访问；论文没有说明模型权重、完整数据集和演示的提供方式，也不能确认链接由作者维护或系统可直接运行。
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.40614v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：在真实移动服务机器人上同步采集 6 路麦克风、2 路播放参考和 6 路相机，提供原始及 AEC 后多通道音频，覆盖机器人作为声源与服务参与者的现场条件。

- 核心优势：语料含 314 个会话、62.75 小时、91 名参与者和 82,662 条话语，按说话人隔离训练、开发与测试集，并逐句标注说话人、起止时间和转写以保留重叠关系。

- 核心优势：定义 tcpCER、ED 和 TTFST 并给出离线与流式基线：开发集微调使 tcpCER 由 67.19% 降至 63.36%，流式第 95 百分位 ED 和 TTFST 为 0.538 秒与 4.099 秒。

- 主要短板：训练、开发和测试集的人类重叠及机器人发声占比差异显著，却未按场景或重叠强度分层校正，跨划分表现同时混杂说话人、声学条件和场景变化。

- 主要短板：虽称音视频语料并采集六路视频，但两套官方基线均为纯音频，且无视觉标注、视觉分支基线或融合消融，视觉模态收益无法检验。

- 主要短板：标注指南、标注者培训、一致性、质检和纠错过程均未说明，也没有 AEC 后音频独立质量评价，数据集标注与前端质量证据不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
