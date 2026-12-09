---
title: "Noise Adaptive Streaming Audio-Visual Speech Token Enhancement for Robust Full-Duplex Spoken Dialogue Models"
date: 2026-11-30
draft: false
description: "针对全双工对话只靠音频在噪声与混叠下容易答非所问的问题，AV-STE 以流式音视前端修复 Mimi 语义令牌而不改动冻结的 Moshi，在同数据集多人干扰下平均连贯分从 1.42 升至 1.91，代价是干净准确率下降与对可靠视觉及域偏移的敏感。"
tags: ["注意力机制", "多模态学习", "全双工语音交互", "语音对话系统"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "视觉嘴唇线索如何修复噪声下语义令牌以稳住冻结对话模型"
paper_digest_original_title: "Noise Adaptive Streaming Audio-Visual Speech Token Enhancement for Robust Full-Duplex Spoken Dialogue Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1486"
paper_digest_workbench_source_sha256: "54f2a8693db44cb63679064727c14e8fd5aeb4553dc294d177dc1e0354c773aa"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1486/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1486.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "全双工语音交互"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对全双工对话只靠音频在噪声与混叠下容易答非所问的问题，AV-STE 以流式音视前端修复 Mimi 语义令牌而不改动冻结的 Moshi，在同数据集多人干扰下平均连贯分从 1.42 升至 1.91，代价是干净准确率下降与对可靠视觉及域偏移的敏感。"
paper_digest_reader_sections: [{"heading":"只听音频的全双工对话为何在噪声与混叠说话人下容易答非所问","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AV-STE 如何以外挂前端修复语义令牌而不改动对话模型","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"流式音视编码与噪声自适应融合怎样按帧决定信任哪一路","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"语义令牌准确率在域内、混叠与跨域下恢复到何种程度","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"恢复的令牌能否转化为更连贯的轮流回应而不打乱抢答节奏","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态组合与前视帧数对准确率的贡献各有多大","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可靠视觉假设、域偏移与干净语音小损失划定了何种使用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Integrated Vision and Language Lab, KAIST, South Korea"],"name":"Bella Godiva"},{"affiliations":["Integrated Vision and Language Lab, KAIST, South Korea"],"name":"Yeonju Kim"},{"affiliations":["Integrated Vision and Language Lab, KAIST, South Korea"],"name":"Yong Man Ro"}]
paper_digest_abstract_sha256: "fa6b357c9e227409cd70de5e61993322be96f1327828c3b78235042536e1d9cd"
paper_digest_sidecars: {"citation.bib":{"sha256":"9538c0860139d20ce0206f793c164a6e4c5150381f902ccb5b3235663f73733f","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd8e3fc86955f0e40c50c0a3/citation.bib"},"citation.json":{"sha256":"6ae82f5c6ff0f775027d15be87ba31b9c257fbbdbc68cc407174616d092570ac","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd8e3fc86955f0e40c50c0a3/citation.json"},"citation.ris":{"sha256":"629e04562791670f14a6990f3df592f1666b5b5be4d34620a836883fba45a859","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd8e3fc86955f0e40c50c0a3/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"19f7ea2e9db0ad15317d3ab5127f4664786a7bfc2d980db79adb18bfd19d47b6","url":"/audio-research-portal/client/papers/2026-11-30/conference-bd8e3fc86955f0e40c50c0a3/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1486"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1486"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1486"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1486/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1486.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6793ad7511021337fb0712b73069963d271c879729f43a70fb2b2613ddd38edb"
paper_digest_api_reader_plan_sha256: "c30042732570d6bda457aeafe21e289bf4bc94adee998953365d2eb83c212565"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "430b9414cc803a7222126b338b9cc00744305589746e19d5bef7b673277703cd"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ebca490674dcd8e3db5dbaeea4a2b5abe790891948b4d6b0d3975c0a3494ce08"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fd6f2dfe25476a5ba589ca8cec77c1a8e192b572ad5ff31b61671b8c2965f34d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cf56aff2b6a3dbd6e4a2a0a167665a4ee18ef045e7b0c9e28e2344d3a76879fc"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 视觉嘴唇线索如何修复噪声下语义令牌以稳住冻结对话模型

> 英文题目：*Noise Adaptive Streaming Audio-Visual Speech Token Enhancement for Robust Full-Duplex Spoken Dialogue Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1486`
> DOI：`10.18653/v1/2026.emnlp-main.1486`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1486/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1486.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 6.4/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Bella Godiva：Integrated Vision and Language Lab, KAIST, South Korea
- Yeonju Kim：Integrated Vision and Language Lab, KAIST, South Korea
- Yong Man Ro：Integrated Vision and Language Lab, KAIST, South Korea

## 📌 核心摘要

**问题与瓶颈：** 全双工语音对话模型需在持续监听用户语音的同时生成语音回应，输入为带噪连续语音流与同步唇部视频，输出为语音回应流。纯音频感知在背景噪声与重叠说话人下语义词元表示易被污染，导致回应偏题或无关。已有音频视觉语音识别多输出文本，需经语音到文本再到语音词元的额外转换，不适配直接消费离散语义词元的原生语音到语音链路。直接在对话大模型上引入视觉的大规模音频视觉训练成本高，且需谨慎保持已习得的语言与对话能力。在低时延流式约束下，如何不改动对话大模型而恢复被污染的语义词元，成为核心困难。

**核心思路与方法架构：** 与最接近的音频视觉对话训练路线不同，AV-STE 保留冻结的 Moshi 对话大模型不变，仅在前端恢复受损语义词元，声学词元保持原样。以 1 秒样本为例，16 kHz 音频波形与 25 fps 的 96 × 96 灰度唇部视频进入流式音频视觉编码器，在 25 Hz 产出同步特征后经因果降采样对齐到 Mimi 语义词元速率，再经噪声自适应融合输出干净语义词元，并与原声学词元一起流式送入冻结 Moshi 生成回应。编码器以 AV-HuBERT Large 为起点，将视频前端时序卷积改为仅左侧填充的因果卷积，将双向自注意力改为带有限前视的有界前视掩码，在查询位置 i 仅允许键位置 j 满足 j ≤ i + L，L = 4 对应 160 ms 固定延迟，融合侧以音频视觉特征为查询，以分词器对数几率经温度 τ = 1.0 软化后的分布加权词嵌入为键值做交叉注意力，并以归一化熵为先验经可学习门控调节语义词元与音频视觉表示的帧级权重，经线性层映射到 2048 词表并以帧级交叉熵对齐干净 Mimi 首码本目标。训练时仅更新 AV-STE 的 335M 参数，Moshi 与声学链路保持冻结，推理时全程满足流式因果。该设计直击根因，视觉在声学不可靠时提供音位互补，熵门控在干净时信任分词器，在重噪时偏向视觉。

**关键实验与核心代价：** 在 LRS3 同数据集 1 - 4 人说话人干扰下，语义词元准确率平均值从 12.61% 变为 65.60%，高于 Mimi 基线，且在 -10 dB 从 1.31% 变为 56.18%，差距随噪声加重而扩大。在 LRS3 AudioSet 非语音噪声下，平均准确率从 27.63% 变为 68.02%，高于 Mimi 基线，在 -10 dB 从 4.81% 变为 59.92%。在域外 Seamless Interaction 非语音噪声下，平均准确率从 16.27% 变为 36.76%，高于 Mimi 基线，但干净准确率从 100.00% 变为 43.79%，低于参考，LRS3 干净也从 100.00% 变为 76.78%，显示干净失配代价，Mimi 干净 100.00% 按定义为参考目标，不可直接等同预测精度。下游冻结 Moshi 对话中，同数据集说话人干扰的 GPT 连贯性评分均值从 1.42 变为 1.91，高于 Moshi 基线，在 AudioSet 非语音 -10 dB 从 1.25 变为 2.00，高于 Moshi 基线，离线非因果 PASE 参考在同数据集说话人干扰 10 dB 最优但在 5 dB 至 -10 dB 被 AV-STE 超过。关键消融显示音频视觉融合优于纯音频或纯视觉，前视 L = 4 在 0 dB 达峰并在更大前视收益递减，软词元加噪声自适应调制取得最优，评估仅用 GPT-4o 自动打分与 Whisper 转写词错率（WER ↓）诊断，缺失人工主观听测，占用与接管率及延迟与 Moshi 接近，额外代价为 335M 参数与 160 ms 固定前视延迟。

**适用边界与深读导览：** 结论成立依赖可靠唇部视频与已评测的 AudioSet 噪声及 1 - 4 人干扰范围，未覆盖视觉遮挡缺失、口音混响与真实部署长对话，对干净语音与跨域分布仍存在失配。离线增强参考不满足流式全双工时延约束，不可直接等同部署比较，固定前视延迟与冻结 Moshi 绑定。欲深究因果掩码构造、软词元交叉注意力方向与熵门控残差修正，可查阅下文方法概述与架构对应公式说明，欲核对消融数值、前视权衡与对话评分实现，可查阅下文实验结果与细节详述及附录评分提示与定性示例。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/bellagodiva/av-ste.git> → <https://github.com/bellagodiva/av-ste> — 链接可访问（HTTP 200）

- 模型相关资源：<https://github.com/bellagodiva/av-ste.git> → <https://github.com/bellagodiva/av-ste> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只听音频的全双工对话为何在噪声与混叠说话人下容易答非所问

全双工口语对话模型要求一边听用户说话一边生成回应，从而自然处理打断与附和性短语。与轮流等待的半双工系统不同，这类模型直接在语音令牌流上运行，对输入损坏更为敏感。当环境出现音乐、人群声或另一位说话人时，用户语音的语义表示会被掩蔽，冻结的对话模型只能依据错误的令牌继续生成，最终给出文不对题的答复。

请先看上下两栏对比示意，上栏标注无视觉输入，下栏标注有视觉输入，两栏叠加了相同的音乐符号与人群图标以及虚线气泡中的咖啡店干扰语。注意左侧输入从麦克风变为带嘴唇特写的人像，右侧机器人的表情与气泡颜色随之变化，中间以红色叉号与绿色对号区分无关回应与正确回应，这组对照直观呈现了本文要解决的听觉混淆问题。

[![原论文 Figure 1：In noisy environments, background sounds such as music, crowd noise, or interfering speech can…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-1.png)

*论文图 1：无视觉时误跟干扰源致无关回应，有视觉嘴唇线索时抓住目标话题的上下对照示意（原论文 Figure 1）。*

上栏中灰色气泡写着志愿者语句，叠加音乐与人群干扰后，难过表情的机器人误将咖啡店背景音当作主题，回复感谢咖啡。下栏输入相同但增加了说话人画面，微笑表情的机器人正确抓住志愿者话题并追问是哪一家机构，右下角标出 AV-STE 名称。该图说明噪声下纯音频容易跟随响度更大的干扰源，而嘴唇动态提供了区分目标说话人的独立线索。

已有路线分为两类，一类是用音视语音识别先转写文本再转回令牌，多出的两段转换会抬高延迟并引入级联误差，不适合逐帧流式对话。另一类是把视觉直接接入对话模型做大规模音视对话训练，需要海量配对数据与昂贵调优，还可能损伤原有对话能力。本文因此把问题收窄为在令牌层修复被损坏的语义流，让对话模型保持冻结即插即用，这是后续设计的前提。

### AV-STE 如何以外挂前端修复语义令牌而不改动对话模型

与最近的音视对话做法不同，AV-STE 不改动 Moshi 对话模型本身，只在前端修复 Mimi 记号器的第一码本语义流，其余声学码本原样透传。信号规格上目标语音为 16 kHz，嘴部画面按 25 fps 裁成 96×96 灰度块，编码器在 25 Hz 输出同步特征，主配置允许 4 帧前视对应 160 ms 固定延迟。最终模型约 335M 参数，输出 2,048 词表的语义令牌，直接送入冻结对话模型消费。

请沿箭头阅读总览图的左右分栏，左侧为增强器内部，底部并排画出嘴唇视频与含噪语音两个输入，中部区分视觉编码器与音频编码器以及上层的融合与流式变换器。注意右侧记号器分出的语义与声学两路如何分别进入交叉注意力与调制门，顶部绿色三角为输出的抗噪语义令牌，右栏展示冻结对话模型与右下前视掩码矩阵的配合关系。

[![原论文 Figure 2：Overview of AV-STE. (a) Given noisy speech and the corresponding lip video, AV-STE first extracts…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-2.png)

*论文图 2：左侧增强器双输入经编码融合输出抗噪语义令牌，右侧冻结对话模型与前视掩码协同的总体流程（原论文 Figure 2）。*

左下嘴唇帧序列进入视觉编码器，含噪波形同时进入音频编码器与语音记号器，记号器输出的语义圆点指向交叉注意力的键与值，调制门再按帧加权。增强后的绿色三角与原声学黄点一起送入右侧冻结的全双工语音大模型，顶部紫色波形为生成的口语追问。右下小矩阵用深浅方块表示仅允许看到未来 L 帧的掩码，公式写明超前位置置为负无穷以阻断注意力。

以 1 秒输入为教学示例，16 kHz 波形约 16,000 个采样点与 25 帧嘴部画面同步进入编码器，视频前端用仅看左侧的因果卷积保证不偷看未来，变换器再经步长因果卷积下采样以匹配记号速率。记号器对同一秒音频给出含噪语义分布，融合模块以音视特征为查询检索该分布并按熵调制加权，最终每帧输出一个干净语义编号，声学编号保持原值，两路汇合后流式送入对话模型。

### 流式音视编码与噪声自适应融合怎样按帧决定信任哪一路

#### 流式音视编码器的因果化改造

增强对象限定为语义令牌，因为唇部动作提供较强的发音线索，但对音色与韵律等细粒度声学属性帮助有限。编码器以大规模音视自监督模型为起点，包含音频前端、视觉前端与共享变换器，音频与唇部视频在 25 Hz 下对齐，嘴部区域裁剪为 96×96 灰度帧，变换器输出为 1024 维。下游仅替换第一个语义码本，其余声学码本原样保留，这种分工使冻结对话模型可直接消费增强表示而不改变原有对话能力，声学细节仍由原始码流承载。

为支持低延迟流式推理，视觉前端的全部时间卷积改为仅用左侧填充的因果卷积，使当前特征只依赖当前与过去帧。所有变换器层的双向自注意力替换为带有限前视的因果注意力，超出查询位置向后 \(L\) 帧的键值被屏蔽，\(L = 0\) 时严格因果，主实验取 \(L = 4\) ，对应 160 ms 缓冲。小前视在固定延迟下改善音视时间对齐，变换器之后再接步幅因果卷积降采样，使特征速率与语音记号器一致且不破坏因果约束，整条通路满足逐帧输出条件。

#### 柔和令牌交叉注意与噪声自适应门控

融合模块先解决记号器分布含糊问题，重干扰下硬判决选择会丢弃不确定性并误导注意力。对语义对数几率除以温度 \(\tau\) 后取柔和分布，\(\tau = 1.0\) ，再乘联合学习的令牌嵌入与投影得到柔和表示，嵌入为 256 维，注意力头数为 4 个，随机丢弃概率为 0.1 。融合以抗噪音视特征为查询，以柔和令牌为键与值做交叉注意力并做残差与层归一化，反向查询在附录中表现更差，故固定该方向并沿用相同前视约束，每一查询仅能看到满足 \(t^{\prime} \le t + L\) 的键值。

即使引入交叉注意力，含噪令牌在干净与重度干扰下可信度不同，因此引入逐帧门控。对记号器分布计算归一化熵并除以词表对数归一到零到一之间，熵越低分布越尖，可信度越高，以 \(1\) 减熵得到先验可信度。该先验经可学习标量加权，再与令牌表示和音视表示拼接后送入浅层感知机校正，末层零初始化使训练初期紧跟熵先验，随后逐步学习残差修正。最终表示为门控 \(\lambda\) 乘柔和令牌加 \(1 - \lambda\) 乘交叉注意力输出，线性映射到 2,048 词表后用帧级交叉熵对齐干净目标端到端训练。

推理时噪声音频、唇部视频与含噪语义对数几率同步输入，增强后的语义流与原声学流汇合后逐帧送入冻结的全双工对话模型，不做整句等待的增强。声学码本保持不变，对话模型全程冻结，这种冻结边界保留了原有对话能力并实现即插即用。视觉缺失或遮挡的鲁棒性原文未评测，声学与视觉同时损坏的联合建模也留作未来工作，部署时需先保证同步嘴部裁剪与前视缓冲成立，否则流式假设不再成立。

主配置采用大规模音视编码器，整体约 335M 参数，线性层把 1024 维音视特征映射到 2,048 词表。训练以干净记号为目标做帧级交叉熵，推理只替换语义流而保留声学流，冻结对话模型直接消费这种拼接表示。附录对比表明以音视特征为查询的方向优于反向查询，前视约束在编码器与融合层保持一致，从而兼顾因果性与短期未来信息。

### 语义令牌准确率在域内、混叠与跨域下恢复到何种程度

令牌层评测以干净 Mimi 输出为正确目标，准确率越高越好，重建词错率越低越好。训练用 LRS3 目标语音混合 AudioSet 非语音噪声与会话语音，信噪比在 -10 dB 到 10 dB 均匀采样，干净、噪声与干扰按 20%、40%、40% 混合。评测覆盖域内 LRS3、同数据集多人干扰与完全未见的 Seamless Interaction 对话集，后者每条 3–10 秒共 125 条，对话模型全程冻结以保证对比公平。

下表汇总了主恢复结果的平均准确率，行按评测域与干扰类型划分，列对比冻结记号器与增强后的输出。该表为精简呈现，完整逐信噪比明细见原文附录，数值均保留 2 位小数与百分号，方向为越高越好，便于先看总体收益再看低信噪比极端点。

| 评测条件 | Mimi 平均准确率 | AV-STE 平均准确率 |
| --- | --- | --- |
| LRS3 非语音噪声平均 | 27.63% | 68.02% |
| LRS3 跨集说话人干扰平均 | 26.97% | 68.09% |
| LRS3 同数据集多人干扰平均 | 12.61% | 65.60% |
| Seamless 非语音噪声平均 | 16.27% | 36.76% |
| Seamless 同数据集说话人干扰平均 | 15.80% | 34.96% |

增强后域内平均从 27.63% 升至 68.02%，跨集干扰从 26.97% 升至 68.09%，同数据集多人干扰从 12.61% 升至 65.60%，-10 dB 非语音下从 4.81% 升至 59.92%，同数据集 -10 dB 下 Mimi 仅 1.31% 而增强后保持 56.18%。代价是干净语音从 100.00% 降至 76.78%，跨域干净进一步降至 43.79%，说明视觉补偿在重度损坏下最强，但在无噪声与域偏移下存在表示失配。

请看信噪比曲线图，横轴从干净经 10 dB、5 dB、0 dB、-5 dB 到 -10 dB 向右加重损坏，纵轴为语义令牌准确率。注意灰色圆点、橙色三角与蓝色方块 3 条线的起点与斜率差异，重点观察噪声加重时两两差距如何拉开，这直接对应视觉补偿的价值区间。

[![原论文 Figure 3：Semantic token accuracy (%) across SNR levels, averaged over non-speech noise and speaker…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-3.png)

*论文图 3：三条准确率随信噪比变化曲线，融合优势随噪声加重而扩大的趋势对照（原论文 Figure 3）。*

图中灰色纯音频线从干净高位陡降至 -10 dB 个位数，橙色纯视觉线几乎水平维持在 30% 附近，不受信噪比影响。蓝色融合线从干净高位缓降，全程保持平稳，在 10 dB 附近反超灰线后优势随噪声加重而扩大，干净点仍低于灰线是唯一的例外。该形态说明音频可靠时应多信音频，音频崩溃时视觉兜底，融合实现了按需互补。

### 恢复的令牌能否转化为更连贯的轮流回应而不打乱抢答节奏

对话层把增强语义与原声学流一起送入冻结的 Moshi 生成回应，用接管率、延迟与 GPT-4o 连贯分评价。接管率越高越好，延迟越低越好，连贯分 1 到 5 分越高越好。对比包含冻结 Moshi、同数据集下的 PersonaPlex 与离线生成式增强 PASE 加 Moshi，后者整句去噪后输入，不兼容流式，仅作非流式参考。对话集同样取 125 条，混合 1–4 位干扰人，信噪比覆盖 10 dB 到 -10 dB。

下表聚焦回应连贯分的平均与极端信噪比，列对比不同系统在相同噪声下的得分。该表为手写精简，完整逐信噪比明细见原文主表，分数方向均为越高越好，离线参考已注明不参与流式排名，便于区分可部署策略与仅供参考的上限。

| 评测条件 | Moshi 连贯分 | AV-STE + Moshi 连贯分 |
| --- | --- | --- |
| LRS3 同数据集说话人干扰平均 | 1.42 | 1.91 |
| -10 dB 非语音噪声 | 1.25 | 2.00 |
| -10 dB 说话人干扰 | 1.22 | 1.94 |
| Seamless 非语音噪声平均 | 1.58 | 2.10 |
| Seamless 说话人干扰平均 | 1.50 | 2.03 |

同数据集多人干扰下平均从 1.42 升至 1.91，高于 PersonaPlex 的 1.17 与离线 PASE 的 1.67，但 PASE 在 10 dB 仍最优，说明视觉在重度干扰下互补最强。-10 dB 下非语音从 1.25 升至 2.00，说话人干扰从 1.22 升至 1.94，跨域平均从 1.58 升至 2.10 与从 1.50 升至 2.03。接管率与延迟与 Moshi 接近，表明语义修复未打乱轮流节奏。评价全为 GPT-4o 自动打分，无人工听测，分数仅衡量话题相关而非流畅度。

定性示例中 -10 dB 非语音下用户谈及母亲病情，纯 Moshi 跳到伦敦地铁的无关回忆，而增强后能回应对病情的关切。另一组重建词错率仅作诊断，Moshi 直接消费令牌而不依赖重建波形。代价是干净与高信噪比下增益收窄，跨域令牌准确率仍低，说明恢复后表示对下游有用但并未完全消除域偏移。

### 模态组合与前视帧数对准确率的贡献各有多大

为分离视觉与融合的贡献，原文对比纯音频流式编码器、纯视觉编码器与两者融合三态，平均取 5 档信噪比。纯音频在干净达 75.65%，纯视觉仅 32.41% 且随噪声略升，融合达 76.47%，说明视觉单独不足以识别内容，但能稳定提供音位线索。融合后非语音平均 67.48%，说话人干扰平均 67.77%，均明显高于单模态，为后续门控提供了起点。

下表为消融精简子集，摘选 4 行 4 列，保留基线、音视融合与最终配置，完整 8 行明细见原文完整 Table 2，本精简表未列出其余单模态与中间变体。列为干净、非语音平均与说话人干扰平均三档，方向越高越好，行按加入硬交叉注意力、柔和注意力与噪声自适应调制的顺序排列，便于看每步增量。

| Model / Variant | Clean | Non-Speech | Speaker |
| --- | --- | --- | --- |
| Mimi | 100.00 | 27.63 | 26.97 |
| S-AVH (A+V) | 76.47 | 67.48 | 67.77 |
| + Soft-CA+NAM (AV-STE) | 76.78 | 68.02 | 68.09 |

精简表显示硬注意力在噪声两列为 66.37% 与 66.60%，略低于直接融合，柔和注意力回升至 67.64% 与 67.86%，加入调制门后在噪声两列达 68.02% 与 68.09%，为展示行中噪声列数值最大。干净列仍以 Mimi 的 100.00% 为高，增强后为 76.78%，说明干净下仍有损失。附录还报告反向用令牌查音视在词错率上更差，支持固定以音视为查询的设计，干净条件下柔和门控仍略低于理想上限。

请看前视帧数效应图，横轴为 0、2、4、8 帧，纵轴为 0 dB 下语义令牌准确率，曲线为蓝色虚线带圆点。注意从 0 到 2 帧的陡峭爬升与 4 帧后趋平微降的拐点，思考为何多看未来能改善对齐却不能无限增加，这对应延迟与精度的权衡。

[![原论文 Figure 4：Semantic-token accuracy at 0dB across lookahead frames, averaged over speech and non-speech noise.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b745774e6eaf/figure-4.png)

*论文图 4：0 dB 下准确率随前视帧数先升后平，4 帧达峰的延迟精度平衡点（原论文 Figure 4）。*

图中在 0 dB 下 0 帧严格因果时准确率 (%) 最低，增至 2 帧大幅提升，4 帧达峰对应 160 ms，8 帧略回落呈收益递减。原文因此选 4 帧为最佳精度与延迟平衡点，而非越大越好。该结论在 0 dB 平均下成立，其他信噪比与跨域下的单调性原文未展开，部署时需按延迟预算复核。

### 可靠视觉假设、域偏移与干净语音小损失划定了何种使用边界

#### 适用边界与失效条件

方法成立依赖可靠视觉，若嘴唇被遮挡、缺失或质量下降，增益无从谈起，原文未评测视觉损坏与音视同时损坏的情形。干净语音存在小失配，增强令牌不能完全复现原生语义分布，跨域干净准确率从 76.78% 跌至 43.79% ，提示对说话人与录制条件敏感。重干扰下视觉提供互补的发音线索，但在高信噪比下原记号器已足够可靠，视觉的相对价值随之下降，选择时需区分信噪比区间。

实际部署需先保证 25 Hz 同步嘴部裁剪与 160 ms 前视缓冲，嘴部区域为 96×96 灰度帧，音频采样为 16 kHz ，视频帧率、裁剪尺寸与音频采样任一环节错位都会破坏流式对齐假设。交互视频语料的原始采集为 30 帧每秒与 48 kHz 音频，评测前重采样与重裁剪至与唇读语料一致，这种一致性是复现流式对齐的前提，低延迟收益在错位时不再成立。

#### 复现条件与数据配比

复现前提上作者仓库与模型当前可用，训练数据为公开的唇读语料与大规模音频事件语料，交互视频语料仅作评测而不参与训练。唇读语料约 433 小时，音频事件语料包含 2,084,320 个 10 秒片段，覆盖乐器与环境声。数据混合保持约 20% 干净、 40% 非语音噪声与 40% 说话人干扰，信噪比在 -10 到 10 dB 内均匀采样，同集多说话人干扰进一步混入 1 至 4 位同域干扰者以减少数据捷径。

训练采用三阶段学习率安排，包含 4,000 步预热与 35,000 步衰减至峰值的 5% ，峰值学习率为 \(10^{-4}\) ，梯度裁剪阈值为 5.0 ，单张 A6000 GPU 约 73 小时可完成至多 6 轮训练并按验证损失挑选检查点。优化器为自适应矩估计，两个衰减系数分别取 0.9 与 0.98 ，全程采用混合精度训练。附录给出注意力方向、逐信噪比准确率、重建词错率与评价实现细节，可按上述混合与采样复核。

#### 选型建议与代价权衡

选型上若场景以重度多人混叠为主且能稳定获取正面嘴部视频，该模块值得优先验证，重噪声下连贯分提升接近 0.5 到 0.8 分，语义令牌准确率在极低信噪比下仍能维持可用水平。若以干净或高信噪比为主，或无法保证视觉质量，收益有限甚至为负，应保留纯音频通路并设置视觉质量门限，避免在遮挡或丢帧时强行融合。权重可获取不等于直接可用，仍需配置视频裁剪与冻结对话模型的接口，保证语义流与声学流的码本对应关系正确。

#### 评价方法与跨域表现

评价时除自动连贯分外应补人工听测与任务成功率，避免仅凭自动分数做上线决策。原文以冻结对话模型为对照，在相同噪声与相同干扰者条件下比较增强前后，轮次接管率与延迟基本保持稳定，说明增益来自语义恢复而非交互策略改变。跨域评测同样保持噪声下的一致提升，尽管令牌层对域偏移敏感，下游连贯性仍能受益，这为域外部署提供了谨慎乐观的依据，但上线前仍需在目标采集条件下复测。

单轮对话评测在两个语料各取 125 条 3 至 10 秒话语，跨域混合同样混入 1 至 4 位同域干扰者且不参与训练。轮次接管率统计非静音非简短应答的占比，延迟统计用户话语结束到模型开口的秒数，连贯分由自动评价按一到五分度量相关性。原文在相同噪声与相同干扰者下对比冻结基线，接管率与延迟基本持平而连贯分随信噪比下降拉开差距，表明增益来自语义恢复。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：目标语音 16 kHz，视频按 25 fps 裁剪 96×96 灰度嘴部区域，编码器在 25 Hz 输出同步特征，主配置允许 4 帧前视对应 160 ms 固定延迟
- **训练与评测数据**：LRS3 约 433 小时音视语音用于训练与域内评测，AudioSet 共 2,084,320 条 10 秒片段提供非语音噪声与跨集说话人干扰，Seamless Interaction 仅用于域外评测未参与训练，单轮对话评测各取 125 条 3–10 秒话语
- **算力与训练耗时**：单张 A6000 完成最多 6 轮训练约 73 小时，采用 FP16 混合精度，对话侧 Moshi 全程冻结，推理侧保持流式逐帧输入
- **核心超参数与配置**：Adam 参数 β1 为 0.9，β2 为 0.98，三阶段计划经 4,000 步预热后 35,000 步衰减至峰值 10−4 的 5%，梯度裁剪范数为 5.0，温度 τ 为 1.0，注意力 4 头嵌入 256 维，特征 1,024 维映射至 2,048 词表，总参数约 335M
- **推理速度与部署开销**：流式推理固定前视 4 帧约 160 ms，其余延迟吞吐与显存原文未披露，冻结对话模型不增加对话侧训练开销，离线增强参考不兼容流式
- **开源产物与协议状态**：作者仓库与模型当前可用，地址为 <https://github.com/bellagodiva/av-ste.git>，覆盖训练与评测流程，第三方引用仅证明论文提及不代表已开源
- **附录与补充材料要点**：附录给出注意力方向对照，逐信噪比准确率与重建词错率明细，评价实现与定性示例，视觉缺失遮挡与强域偏移失效模式仍未验证

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 6.4/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1486`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1486/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1486.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1486`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在LRS3同数据集1-4人说话人干扰下平均词元准确率从12.61%提升至65.60%，-10dB从1.31%提升至56.18%，优势随噪声加重而扩大。

- 核心优势：冻结Moshi不变仅增强首码本语义流，结合因果卷积与L=4有界前视掩码及熵门控软词元融合，设计完整可验证且全程满足流式约束。

- 核心优势：下游冻结Moshi对话连贯性在同数据集干扰下从1.42提升至1.91，域外Seamless非语音从1.58提升至2.10，相对增益跨域保留。

- 主要短板：下游对话仅用GPT-4o自动相关性打分与Whisper转写WER诊断，无人工主观听测且代理与人工感知一致性未验证，对话仅125条无置信区间。

- 主要短板：宣称流式低延迟仅给出160ms固定前视而无实测RTF与推理硬件规格，实际部署成本未测量，属口头声明无实测支撑。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
