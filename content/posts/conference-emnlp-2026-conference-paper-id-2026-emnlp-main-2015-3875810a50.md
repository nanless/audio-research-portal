---
title: "UNISON: A Unified Sound Generation and Editing Framework via Deep LLM Fusion"
date: 2026-12-03
draft: false
description: "针对专用模型割裂与单层文本条件瓶颈，UNISON 以同一变分自编码器加通道拼接掩码与逐层大模型融合实现单权重多任务生成与编辑在 AudioCaps 与 Seed-TTS 等受控评测上取得可比最优的分布与可懂度指标，代价是依赖冻结 7B 编码器与合成构造数据且过渡平滑与野外泛化未经验证。"
tags: ["流匹配", "音频编辑", "音频生成", "语音克隆"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单权重统一声音生成与编辑深层语义融合如何支撑多任务合成"
paper_digest_original_title: "UNISON: A Unified Sound Generation and Editing Framework via Deep LLM Fusion"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2015"
paper_digest_workbench_source_sha256: "9caf7663af882f39addd0502b0a6d78a94d50ac9c56abc590f431be4a1e6f204"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2015/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2015.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频生成"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对专用模型割裂与单层文本条件瓶颈，UNISON 以同一变分自编码器加通道拼接掩码与逐层大模型融合实现单权重多任务生成与编辑在 AudioCaps 与 Seed-TTS 等受控评测上取得可比最优的分布与可懂度指标，代价是依赖冻结 7B 编码器与合成构造数据且过渡平滑与野外泛化未经验证。"
paper_digest_reader_sections: [{"heading":"专用模型割裂与单层文本条件为何限制通用音频生成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单变分自编码器加深层融合主干如何组织端到端数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"通道拼接掩码与逐层语义注入如何实现任务统一","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"在线合成与两阶段课程如何稳定多任务联合训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"生成与场景编辑对比显示分布质量优势与带宽权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"场景语音编辑与定时合成例证显示背景保留与边界对齐","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"深度融合双流与编码器规模的增益与代价来自何处","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在何种假设下结论成立与部署复现前应核对什么","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong"],"name":"Zhaoqing Li"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Haoning Xu"},{"affiliations":["The Hong Kong Polytechnic University"],"name":"Jingran Su"},{"affiliations":["City University of Hong Kong"],"name":"Yaofang Liu"},{"affiliations":["The Hong Kong University of Science and Technology"],"name":"Zhefan Rao"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Huimeng Wang"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Jiajun Deng"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Tianzi Wang"},{"affiliations":["Tsinghua University"],"name":"Zengrui Jin"},{"affiliations":["Huawei Research Hong Kong"],"name":"Rui Liu"},{"affiliations":["The Hong Kong University of Science and Technology"],"name":"Haoxuan Che"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Xunying Liu"}]
paper_digest_abstract_sha256: "dbe8da3582b83a8fed0d45aeb1473f4de4dd82f2b884f26bfdc487c490f84a81"
paper_digest_sidecars: {"citation.bib":{"sha256":"288f104c20c43e1404513031c129b639919b576987146a785863440f5a4a67e9","url":"/audio-research-portal/client/papers/2026-12-03/conference-3875810a50744dc4c99ae5db/citation.bib"},"citation.json":{"sha256":"bcc833f8919f47f5e78537b3be745eb5dd14313322faa11c52ffb5c61c2af0cd","url":"/audio-research-portal/client/papers/2026-12-03/conference-3875810a50744dc4c99ae5db/citation.json"},"citation.ris":{"sha256":"185f07ce3560178316d50f2187af427bcc4b0410fc519a09af6db88a7599a527","url":"/audio-research-portal/client/papers/2026-12-03/conference-3875810a50744dc4c99ae5db/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9ff9d4eb012f23af46d91e8243086e77e04a1396e03b0fbf3b2e59f27203570b","url":"/audio-research-portal/client/papers/2026-12-03/conference-3875810a50744dc4c99ae5db/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2015"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2015"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2015"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2015/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2015.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "db9e30ff4c8ddb74a104dd060a0ca2dd5db7569325199afe34090273551f2ade"
paper_digest_api_reader_plan_sha256: "ad15e550369fc0a4e0e7938cb6ccb1c794c9bc23554f45ecd64b92798d7a4807"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "215db8628e79ce13d503c1953fadfc86a237d596804643cc617aecb459edf2f5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "363933619b50c7137da5ac7c401955914c7a22b001d6aa1c9a9e2003450d39b9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cba6bcfe4233cb2c086c0e5e82d1ecc27c771f89c5e9aa26c56f113e01ed81b0"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6e87413cb59a49695a12f03cebf2babf028fd32e4f72560d7c41721fbccb638e"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 单权重统一声音生成与编辑深层语义融合如何支撑多任务合成

> 英文题目：*UNISON: A Unified Sound Generation and Editing Framework via Deep LLM Fusion*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2015`
> DOI：`10.18653/v1/2026.emnlp-main.2015`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2015/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2015.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 8.0/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zhaoqing Li：The Chinese University of Hong Kong
- Haoning Xu：The Chinese University of Hong Kong
- Jingran Su：The Hong Kong Polytechnic University
- Yaofang Liu：City University of Hong Kong
- Zhefan Rao：The Hong Kong University of Science and Technology
- Huimeng Wang：The Chinese University of Hong Kong
- Jiajun Deng：The Chinese University of Hong Kong
- Tianzi Wang：The Chinese University of Hong Kong
- Zengrui Jin：Tsinghua University
- Rui Liu：Huawei Research Hong Kong
- Haoxuan Che：The Hong Kong University of Science and Technology
- Xunying Liu：The Chinese University of Hong Kong

## 📌 核心摘要

**问题与瓶颈：** 论文处理输入为自然语言指令加可选源波形、输出为 10 s 定长音频的统一生成与编辑问题，覆盖文本到音频、文本到语音、零样本克隆、语音加音效混合、场景级增加删除替换、场景中语音插入删除改写与定时作曲。现有路线多为任务专用管线，分别使用音素前端、参考音频梅尔编码器或编辑反演栈，导致各任务处于不同隐空间而难以共享表示。另一瓶颈是文本条件多取单一层表示并广播到全部扩散变换器模块，丢弃了浅层词汇句法到深层语义的层级结构，难以同时约束说话人属性、声学事件与时间结构。

**核心思路与方法架构：** 与最接近的统一系统相比，实质增量是保留冻结变分自编码器与冻结 7B 文本编码器，只训练深度融合多模态扩散变换器，并用单通道任务掩码与同源隐变量拼接区分全部任务。以 1 s 语音指令为例，波形经短时傅里叶变换与冻结 MMAudio 变分自编码器得到目标隐变量与源隐变量，指令经冻结 Qwen2.5-Omni-7B Thinker 一次前向得到 28 层共 3584 维隐状态，按均匀间隔映射到 20 或 24 个双流模块并经可学习线性投影到 1024 维形成每层新文本 token。通道拼接输入经卷积多层感知机嵌入为音频 token 后与文本 token 做联合注意力，只有音频 token 过前馈网络更新，输出头只预测目标通道流匹配速度场。训练用两阶段课程与任务同质组批，推理从噪声经 100 步欧拉常微分方程求解器去噪后由变分自编码器解码。

**关键实验与核心代价：** 在 AudioCaps 测试集 881 条上，16 kHz D24 变体取得弗雷歇音频距离（FAD，越低越好 ↓）1.558 与对比语言音频预训练相似度（CLAP，越高越好 ↑）0.503，优于同表可比的 Audio-Omni 的 2.535 与 0.486，44.1 kHz D20 变体取得弗雷歇距离（FD，越低越好 ↓）15.82 与 Inception Score（IS，越高越好 ↑）12.04。GenAU-L 的 CLAP 0.561 更高，但论文注明其用 20 倍音频数据且为单任务模型。在 Seed-TTS 测试集上，D24 纯文本到语音词错率（WER，越低越好 ↓）为英语 1.27% 与中文字符错率（CER，越低越好 ↓）0.92%，零样本为 1.50% 与 0.89%，低于 Audio-Omni 纯文本 1.35% 与专用 ZipVoice 零样本 1.70%。盲听 60 条 8 人评分中 D24 中文自然度平均意见分（N-MOS，越高越好 ↑）4.23 接近专用 F5-TTS 的 4.30，但说话人相似度仍落后。编辑汇总 D24 的 FD 12.38 与 CLAP 0.364 优于 MMEDIT 的 20.60 与 0.257，达到伪真值 0.444 的约八成。代价是可训练参数 621M 至 732M 之外仍需冻结 7B 编码器部署，推理固定 100 步而未实测延迟吞吐。

**适用边界与深读导览：** 结论仅在英语与中文语音、环境声主导的合成混音分布与给定模板指令范围内成立，受限于 MMAudio 变分自编码器对高频共振峰与气声细节的重建上限，不覆盖音乐生成与真实混响遮蔽等物理交互。定时作曲只验证绝对起止放置而不评价淡入淡出过渡。需深究层间映射公式、掩码损失与消融参数量差异，可查阅下文方法与消融对照及附录任务分布与超参数表。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/lizhaoqing/UNISON> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 专用模型割裂与单层文本条件为何限制通用音频生成

实际音频系统常被要求同时完成多类工作包括按文字生成环境声按文字生成可懂语音模仿未见说话人音色把语音与背景声一次合成对已有混音做增删替换在背景中增删改语音以及按秒级起止时间排布多段事件以往多为每类任务各训一个专用模型部署时权重互不通用知识也难以共享

为建立任务全貌先看总览示意左侧 7 个输入框按颜色分组汇入中央深蓝色统一模型右侧对应 7 个输出框底部图例区分生成语音合成与编辑三大族群绿色三栏对应纯生成紫色两栏对应语音合成与克隆橙色两栏对应带源音频的编辑箭头走向即为单权重模型的任务路由

[![原论文 Figure 1：Overview of UNISON. A single flowmatching model handles text-to-audio generation, zeroshot TTS,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f6b8ca285520/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f6b8ca285520/figure-1.png)

*论文图 1：单模型覆盖七类任务的总览生成语音与编辑按颜色分组经掩码通道区分（原论文 Figure 1）。*

像素中上三栏绿色为生成族第一栏狗吠文字配狗形图标与波形第二栏海浪文字加对话气泡对应语音与声景同生第三栏时钟图标配从 2 点 0 秒到 4 点 0 秒的文字对应定时合成中两栏紫色为语音族女性朗读与克隆问句下两栏橙色为编辑族均带源波形分别对应消除鸟鸣与加入海洋问句中央标注一个模型全部任务并以圆点到波形示意去噪生成

已有统一尝试仍留两个瓶颈其一是各任务附带专用辅助模块参考音频用独立梅尔编码器语音合成用音素前端与时长预测器编辑与生成用不同条件流潜空间被切成多套表征其二是文本条件多取大模型最后一层隐状态同等送入每个生成块浅层词汇句法与深层语义的层级信息被压平组合式长指令的遵循能力受限统一框架的实质增量正是同一变分自编码器同一主干同一前向加逐层深度融合与通道拼接掩码

### 单变分自编码器加深层融合主干如何组织端到端数据流

每条训练样本经历六步先拼文本指令与可选源波形再用冻结变分自编码器得目标潜变量与源潜变量接着按流时间采样加噪目标得含噪目标然后把含噪目标源潜变量与逐帧任务标记沿通道拼接经卷积加多层感知机嵌入为音频令牌同时冻结文本编码器跑一次取各层隐状态经投影得各块文本条件最后主干预测速度场并回传流匹配损失推理时从噪声出发用常微分方程求解器迭代去噪再解码为波形

为看清冻结与可训练部分的职责划分与 3 路拼接位置先看架构图左侧文本分支中间双流块堆叠右侧放大的单块内部底部 3 路拼接与顶部求解器解码链注意雪花图标表示冻结火焰图标表示可训练蓝色为文本橙色为音频虚框多为冻结编解码器的配色含义

[![原论文 Figure 2：UNISON Architecture. Left: Layer-wise deep LLM fusion injects per-layer Qwen hidden states into…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f6b8ca285520/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f6b8ca285520/figure-2.png)

*论文图 2：深层融合架构冻结文本层逐块投影双流块联合注意力与三路拼接去噪链路（原论文 Figure 2）。*

像素左侧浅蓝虚框为冻结思考者多层块自下而上堆叠每层经可训练投影送入中间橙框内对应双流块文本令牌每块刷新且标红叉丢弃不向上传音频令牌则经联合注意力后走多层感知机向上传底部源潜变量含噪目标与任务掩码经通道拼接后进入嵌入器顶部末层经求解器与冻结解码器得输出波形右侧放大块显示文本流与音频流各自归一化与查询键值投影仅在联合注意力处交互音频流独享旋转位置编码

框架提供两种可训练主干二十块双流配 40 通道 44.1 kHz 变分自编码器约 621M 参数与二十四块双流配 20 通道 16 kHz 变分自编码器约 732M 参数文本编码器均为冻结 7B 参数规模时长采用固定长度补齐加末尾静音隐式学习不设独立时长头补齐帧仍参与计算以换取跨任务统一计时事件仅靠自然语言时间戳由大模型解析

### 通道拼接掩码与逐层语义注入如何实现任务统一

所有任务共享同一网络仅靠三元组区分生成时源通道置零并取标记为 0 编辑时源通道填预编辑混音的变分自编码器潜变量并取标记为 1 零样本克隆时源通道前段填参考语音潜变量后段补零前段逐帧标记为 2 后段标记为 0 目标始终为完整待合成话语纯文本语音合成性别控制混合语音声景与定时作曲同属生成族性别与时间戳只写在指令中不设专用向量与对齐模块时长采用定长补齐潜变量而不设时长预测头尾部静音隐式学得补齐帧仍参与计算以换取跨任务统一处理定时事件由指令文字交由冻结大模型解析指令模板按任务拼装语音含性别与文本声景含事件描述编辑含增删替换动词定时含起止秒数使任务身份同时落在掩码与文字两处

#### 深层语义条件与通道拼接

文本侧冻结 28 层大模型只前向一次按均匀间隔为每个双流块挑一层隐状态经各自线性投影从 3,584 维映射到 1,024 维令牌维度浅块见浅层词汇句法与语音结构深块见深层语义块内自适应归一化注入流时间联合注意力让全部音频与文本令牌互看仅音频令牌进多层感知机形成下一块输入文本令牌每块重新取用不跨块传递旋转位置编码只加于音频侧并配查询键值归一化稳定注意力深浅配对使浅层结构先对齐深层语义后约束不另设文本分支多层感知机亦节省计算

通道拼接上含噪目标源潜变量与单通道掩码沿通道维拼接为 81 或 41 通道通道数按变体取 40 或 20 分别对应 44.1 kHz 与 16 kHz 变分自编码器再经卷积多层感知机嵌入为音频令牌序列文本经投影亦为同维令牌逐块配对做联合注意力嵌入器中连接源与任务的权重零初始化使早期近似纯去噪再逐步学会使用条件源与目标共用同一冻结编码器故编辑与生成落在同一潜空间波形先转梅尔频谱再编码目标编辑源与参考语音共用编码解码输出线性头只预测目标通道不重建源与掩码

#### 速度场训练与在线任务组织

训练目标为预测从噪声指向干净目标的速度场零样本克隆时参考前缀的损失掩码置零梯度只流向待合成段文本条件以 0.1 概率丢弃以支持无分类器引导推理时从噪声出发用 100 步欧拉求解器积分引导尺度取 4.5 仅目标通道被预测与解码课程分两段前 150K 步只训生成以立稳先验后按约 70% 生成 30% 编辑抽样同批只装同类任务以避增删目标冲突目标速度取噪声减干净目标之差损失按有效帧加权使长短补齐不污染梯度

在线合成随读随造不存静态对偶集均方根归一化控制混合信噪比边界做淡入淡出时间偏置随机摆放指令从预设模板池拼装每批任务构成在 GPU 侧一次备齐冻结与可训分工上变分自编码器与 7B 文本骨干只提供潜变量与分层文本特征可训骨干只预测目标通道速度场输出线性头不重建源与掩码通道训练用 8 张 H800 每卡批量取 56 以混合精度与指数滑动平均稳定更新衰减取 0.999 每 10 步更新一次

两款变体分别取 20 个双流块 40 通道 44.1 kHz 与 24 个双流块 20 通道 16 kHz 对应可训量为 621M 与 732M 部署另需冻结 7B 文本编码器推理所得去噪潜变量经同一变分自编码器解码为波形训练最长时长取 10 s 主检查点约训 900K 步优化取学习率 1e-4 余弦衰减与 2,000 步预热权重衰减取 0.01 梯度截断取 1.0 同批同任务与两阶段课程共同稳定生成与编辑联合训练

### 在线合成与两阶段课程如何稳定多任务联合训练

训练语料横跨语音与环境声两域总量约 36M 片段约 57K 小时其中语音约 33,733K 片段约 50,700 小时环境声过滤后约 2,342K 片段约 6,400 小时下表按域列出各来源片段数与小时数覆盖弱标注字幕库事件集场景集有声书中文语音与中英文大集合先看构成再谈在线合成与采样配比如何支撑生成与编辑同训

| Domain | Dataset | Clips | Hours |
| --- | --- | --- | --- |
|  | WavCaps | 841K | 2,189 |
| Audio | AudioSet (with labels) | 1,718K | 4,772 |
|  | VGGSound | 174K | 482 |
|  | Audio subtotal (after filter) | 2,342K | ∼6,400 |
|  | LibriTTS | 281K | 332 |
|  | WenetSpeech | 8,133K | 7,693 |
| Speech |  |  |  |
|  | Emilia-EN (20M subset) | 11,560K | 19,802 |
|  | Emilia-ZH (20M subset) | 13,759K | 22,892 |
|  | Speech subtotal | 33,733K | ∼50,700 |
| Total |  | ∼36M | ∼57K |

表中音频侧含 841K 的弱标注字幕库 1,718K 的事件集与 174K 的场景集过滤后约 2,342K 片段约 6,400 小时语音侧含 281K 有声书 8,133K 中文网文语音以及中英文各超千万的 Emilia 子集合计 33,733K 片段约 50,700 小时总量与正文一致课程分两段前 150K 步只训生成类之后引入编辑类生成约占 70% 编辑约占 30% 每一批只装同类任务避免增删目标在批内对冲

#### 在线合成与任务标识分工

所有任务共用同一变分自编码器同一多模态扩散变换器主干与同一前向通路差异只在目标隐变量来源隐变量与逐帧任务标记的组合生成类标记为 0 且来源置零编辑类标记为 1 且来源为编辑前混音的编码结果零样本语音克隆在参考段标记为 2 而待合成段标记为 0 三者按通道拼接为输入文本指令分别采用音频描述性别控制语音带参考语音转写混音描述与增删改编辑句式时序组合则写明起止时刻解析完全交由冻结语言模型完成

#### 主干配置与优化推理过程

主干为流匹配多模态扩散变换器含 20 块与 24 块两种双流配置分别对应 40 通道 44.1 kHz 与 20 通道 16 kHz 编解码器令牌维度为 1,024 可训练量为 621M 与 732M 另需冻结的 7B 文本编码器提供条件优化器用 AdamW 学习率 1e-4 带 2,000 步预热余弦衰减权重衰减 0.01 梯度裁剪 1.0 每 1 卡批量为 56 共 8 张 H800 混合精度为 BF16 推理从噪声出发用 100 步欧拉求解器积分引导尺度取 4.5 主模型约 900K 步消融约 80K 步不可直接比绝对值

### 生成与场景编辑对比显示分布质量优势与带宽权衡

评测分标准集与自构集文本到音频用 AudioCaps 测试集 881 条种子语音用英文 1,088 条加中文 2,020 条混合语音声景自构 600 条按 0 dB 混音编辑自构 1,200 条按负 3 dB 到 3 dB 随机信噪比场景语音编辑自构 600 条按 10 dB 混音性别控制 300 条定时 150 条指标中 FAD 与 FD 越低越好 CLAP 越高越好 WER 与 CER 越低越好 LSD 越低越好但只表配对频谱距离伪目标 CLAP 只作构造参考不证明野外泛化

文本到音频中 16 kHz 变体 FAD 为 1.558 CLAP 为 0.503 在可比模型中最好 44.1 kHz 变体 FD 为 15.82 IS 为 12.04 最低且最高两者参数 732M 与 621M 仍小于 3.05B 的统一基线与 1.03B 的联合模型语音合成中 16 kHz 变体纯合成 WER 为 1.27% CER 为 0.92% 克隆 WER 为 1.50% CER 为 0.89% 均为最低优于统一基线纯合成 1.35% 与克隆 1.77% 也不用音素前端主观听测 60 条 8 人评分中 16 kHz 变体四项均高于统一基线中文自然度接近专用模型但相似度仍弱于专用模型

场景编辑分增加删除替换三子任务每类 400 条源与目标由测试片段按随机信噪比混音构造下表列出噪声编辑反演联合训练与统一基线及两变体的 FD LSD 与 CLAP 括号内为伪目标 CLAP 参考先看整体与分项的最优分布再谈频谱细节与权衡

| Task (GT CLAP) Model | FD↓ | LSD↓ | CLAP↑ |
| --- | --- | --- | --- |
| SDEdit | 78.86 | 2.21 | 0.168 |
| ZETA | 67.27 | 2.18 | 0.243 |
| MMEDIT | 25.98 | 2.23 | 0.339 |
| Add (0.429) |  |  |  |
| Audio-Omni | 34.92 | 1.99 | 0.332 |
| UNISON (D24) | 19.26 | 1.49 | 0.416 |
| UNISON (D20) | 20.18 | 1.43 | 0.391 |
| SDEdit | 87.65 | 2.11 | 0.053 |
| ZETA | 66.34 | 2.09 | 0.141 |
| MMEDIT | 45.25 | 3.86 | 0.221 |
| Remove (0.485) |  |  |  |
| Audio-Omni | 64.00 | 2.51 | 0.112 |
| UNISON (D24) | 33.20 | 2.15 | 0.308 |
| UNISON (D20) | 37.93 | 2.18 | 0.169 |
| SDEdit | 79.09 | 1.90 | 0.119 |
| ZETA | 62.71 | 1.89 | 0.180 |
| MMEDIT | 27.56 | 2.77 | 0.210 |
| Replace (0.417) |  |  |  |
| Audio-Omni | 55.39 | 1.82 | 0.202 |
| UNISON (D24) | 21.31 | 1.68 | 0.368 |
| UNISON (D20) | 23.09 | 1.57 | 0.307 |
| SDEdit | 73.85 | 2.07 | 0.114 |
| ZETA | 57.27 | 2.05 | 0.189 |
| MMEDIT | 20.60 | 2.95 | 0.257 |
| Overall (0.444) |  |  |  |
| Audio-Omni | 36.29 | 2.11 | 0.217 |
| UNISON (D24) | 12.38 | 1.77 | 0.364 |
| UNISON (D20) | 13.44 | 1.73 | 0.289 |

表中整体 FD 从联合模型的 20.60 降至 12.38 CLAP 从 0.257 升至 0.364 达伪目标 0.444 的约八成三子任务 FD 与 CLAP 最优均为 16 kHz 变体删除子任务各法 CLAP 均偏低反映频谱解缠难度 44.1 kHz 变体 LSD 更低因高带宽保留更多细节混合语音声景中 16 kHz 变体 CLAP 为 0.444 达伪目标 0.476 的 93.3% 定时合成整体 CLAP 高于单段但只支持起止放置不支持过渡平滑

### 场景语音编辑与定时合成例证显示背景保留与边界对齐

场景语音编辑操纵已有声景中的 spoken 内容分插入删除改写每类 200 条测试对由背景加种子语音按 10 dB 混音构造 CLAP 按伪目标计算 WER 与 CER 直接在完整输出上测得 LSD 按构造目标计算去除率经语音活动检测得到性别控制在 106 条英文加 194 条中文上准确率 300 中 300 全对且可懂度与常规合成相当下表先看插入删除改写的指标分布再看频谱例证

下表转向场景语音编辑分插入删除改写每类 200 条列出两变体的 CLAP 伪目标参考 LSD WER CER 与去除率 16 kHz 变体插入与改写可懂度更高删除去除率更高 44.1 kHz 变体 LSD 更低先看数值再看频谱行为是否与数值一致

| Sub-task | Model | CLAP↑ | GT CLAP | LSD↓ | WER↓ | CER↓ | Removal↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Insert | D24 | 0.433 | 0.459 | 1.70 | 1.35 | 0.65 | − |
|  | D20 | 0.429 | 0.459 | 1.66 | 1.70 | 1.08 | − |
| Delete | D24 | 0.412 | 0.468 | 1.56 | − | − | 99.16% |
|  | D20 | 0.320 | 0.468 | 1.52 | − | − | 95.72% |
| Rewrite | D24 | 0.408 | 0.456 | 1.60 | 0.98 | 0.95 | − |
|  | D20 | 0.396 | 0.456 | 1.46 | 1.35 | 1.09 | − |

场景语音编辑中 16 kHz 变体插入 WER 为 1.35% 改写 WER 为 0.98% 删除语音去除率达 99.16% LSD 为 1.56 44.1 kHz 变体 LSD 在三项均更低但 CLAP 与去除率偏低形成与上表一致的权衡定时合成每段 CLAP 为 0.308 与 0.311 整体为 0.345 与 0.405 整体高于单段时间控制仅靠大模型解析自然语言起止时间未评淡入淡出过渡平滑度

为看清增删替换的频谱行为先看 16 kHz 变体三行三列梅尔频谱左为源中为生成右为构造目标横轴为秒纵轴为频率三行分别对应增加删除替换 3 条指令时间位置与指令一致但替换行的高频细节与目标仍有差距频谱只作示意背景保留仍需感知评测补足

[![原论文 Figure 3：Audio editing qualitative examples from UNISON (D24, 16 kHz).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f6b8ca285520/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f6b8ca285520/figure-3.png)

*论文图 3：场景编辑三子任务源生成与构造目标的频谱对比增删替换各一行（原论文 Figure 3）。*

像素首行加赛车声背景中列在中频出现新增亮斑与右侧目标对应次行消除枪声源中竖状脉冲条纹在中列被抑制仅留斜向谐波线与右侧目标相近末行替换缝纫机为赛车低频横纹被重组三行的时间位置与指令一致但替换行的高频细节与目标仍有差距频谱只作示意背景保留仍需感知评测补足

### 深度融合双流与编码器规模的增益与代价来自何处

消融与主表不可比所有变体用相同数据与超参只训 80K 步主表约 900K 步文本条件比 3 种深融合只用均匀采样层投影无持久文本流浅层持久层只用倒数第二层广播各块并保留文本多层感知机两者叠加则双路并存流结构比二十四块双流对三十二块单流后者文本与音频共享归一化与查询键值投影编码器比默认 7B 对 3B 变体

下表在 AudioCaps 文本到音频与英文纯合成上报告 FD 越低越好 CLAP 越高越好 WER 越低越好参数从 685M 到 1,063M 不等持久流因多出文本多层感知机参数更多先看深融合是否改善语义再看双流与大编码器的作用与语音代价

| Conditioning | Arch | Params | FD↓ | CLAP↑ | WER-EN↓ |
| --- | --- | --- | --- | --- | --- |
| O (deep fusion, 7B) | D24 | 732M | 20.46 | 0.180 | 4.33 |
| L (penultimate-layer, 7B) | D24 | 975M | 22.71 | 0.175 | 4.44 |
| OL (deep + penultimate, 7B) | D24 | 1,063M | 20.18 | 0.187 | 5.52 |
| O (deep fusion, 7B) | S32 | 685M | 23.19 | 0.169 | 4.84 |
| O (deep fusion, 3B) | D24 | 694M | 21.53 | 0.174 | 5.61 |

深融合 FD 为 20.46 CLAP 为 0.180 优于持久层的 22.71 与 0.175 WER 为 4.33% 对 4.44% 略优叠加双路 FD 为 20.18 CLAP 为 0.187 最好但 WER 升至 5.52% 显示双路语义增益伴随语音可懂度代价需注意持久层带持久文本流与可用文本多层感知机参数多出约 243M 因而该对比应理解为整体配置效应而非严格的层选择因果隔离

单流 FD 为 23.19 CLAP 为 0.169 这两项均为最差 WER 为 4.84% 差于深融合但优于双路叠加的 5.52% 与 3B 的 5.61% 3B 编码器三项均差于 7B 说明大编码器表征更利于语义与可懂度共享归一化则压缩模态专用自由度大编码器增益的具体属性原文未分解未来可做更细的层采样与容量消融

### 在何种假设下结论成立与部署复现前应核对什么

#### 上限来源与受控比较边界

结论依赖两项隐含假设其一是冻结变分自编码器对语音高频共振峰与气息细节的重建上限该编码器原为环境声设计潜空间紧凑但对细微韵律与耳语气息保留不足零样本音色细微差别易被平滑共享潜空间利于统一建模却也把重建上限传给全部任务其二是编辑与混合数据由均方根叠加随机时偏与淡入淡出合成缺少混响遮挡与发声效应等真实交互

字幕噪声与信噪比分布也与实采有偏音频字幕未经严格人工核验标签噪声随混合进入训练信噪比与时间对齐分布未必贴合日常编辑配对频谱距离与伪目标语义分只支持受控比较定时训练只标注事件身份与绝对区间未标注淡入淡出类型与时长故只支持起止放置不支持过渡平滑构造评测同样只证受控参照下的相对优劣

#### 规模语言与复现选型

模型可训参数 621M 到 732M 数据约 36M 片段约 57K 小时其中音频约 2.3M 片段语音约 33.7M 片段相对近期大集仍属中等通道拼接可向视频等模态扩展深层融合可容更大语言主干但均未经验证语言仅中英音乐因版权与长时和声多乐器编配拍速一致性等挑战未做目标需分层潜变量或音乐感知切分等专用设计

复现需区分四件事论文给出代码库与试听页链接第三方链接本次可达但权重是否提供下载原文未披露训练数据为公开集组合附录列出语音音频两域构成及滤除细节超参表给出优化器学习率余弦退火预热步数裁剪混合精度与指数滑动平均批量每卡 56 共 8 卡最长 10 秒约 900K 步可直接复跑除零样本听测 60 条 8 人外其余多为客观指标

选型上重语义与可懂度可选 16 kHz 变体重高频细节与波形贴合可选 44.1 kHz 变体两者共享冻结 7B 编码器部署需计入额外显存与 100 步求解开销试听时可对照附录频谱例证先听增加删除替换三行的背景保留与目标接近度再听场景语音插入改写的自然度与原背景连续性定时样例先看起止边界内谱纹是否分段出现再看重叠段是否并存而不评渐变优劣背离时应以人工为准切勿把构造集成绩当野外泛化

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 44.1 kHz 与 16 kHz 双变体潜通道 40 与 20 最大时长 10 s 100 步欧拉求解器引导尺度 4.5 帧率与步长原文未披露延迟与 RTF 原文未披露
- **训练与评测数据**：总量约 36M 片段约 57K 小时音频约 2,342K 片段约 6,400 小时语音约 33,733K 片段约 50,700 小时含弱标注字幕事件集场景集有声书中文语音与中英文大集评测用 AudioCaps 881 条与 Seed-TTS 英文 1,088 条中文 2,020 条及多组自构混音集
- **算力与训练耗时**：8 张 H800 每卡批量 56 BF16 混合精度 EMA 衰减 0.999 每 10 步更新主模型约 900K 步消融约 80K 步
- **核心超参数与配置**：AdamW 参数 0.9 与 0.95 学习率 1e-4 余弦衰减 2,000 步预热权重衰减 0.01 梯度裁剪 1.0 文本丢弃 0.1 令牌维 1,024 投影 3,584 到 1,024 双流 20 与 24 块
- **推理速度与部署开销**：100 步欧拉积分引导尺度 4.5 可训练参数 621M 与 732M 另需冻结 7B 文本编码器延迟吞吐显存原文未披露
- **开源产物与协议状态**：论文给出代码库与试听页链接第三方链接可达权重是否提供下载原文未披露训练数据为公开集组合附录列出构成与超参细节可复跑
- **附录与补充材料要点**：附录含架构对比在线合成表数据构成表任务概率表超参表与频谱例证另说明音乐未做语言仅中英合成分布偏置与过渡平滑未评

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 8.0/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2015`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2015/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2015.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2015`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：D24以732M可训练参数在AudioCaps取得FAD1.558与CLAP0.503，超越3.05B统一对照Audio-Omni的2.535与0.486。

- 核心优势：60条目8人盲听给出均值与95%置信区间，中文自然度4.23接近专用F5-TTS的4.30且全面高于统一基线。

- 核心优势：以单通道掩码加同源VAE拼接统一七任务，并用28层Qwen均匀映射到双流块的层级深度融合形成可验证结构。

- 主要短板：80K步消融中深融合732M与次末层975M及双路径1063M参数相差200M以上，只能视为整体配置比较而非严格因果分离。

- 主要短板：编辑与混合训练评测均由算法混音构造，原文明确不构成无约束真实场景泛化证据且缺少统计检验。

- 主要短板：推理固定100步欧拉求解且需冻结7B编码器部署，未实测RTF延迟吞吐，10秒定长填充仍参与计算存在冗余。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
