---
title: "acmmm-2026 论文深度解读"
date: 2026-12-15
draft: false
layout: "posts"
paper_digest_pipeline_owned: true
tags: ["半监督学习","波束成形","参数高效微调","大语言模型","动态计算与早退","端到端学习","对比学习","对抗攻击构造","多模态学习","多语言","符号音乐生成","高效推理","工具增强与约束解码","规则与词典方法","幻觉与忠实度","会话抑郁风险筛查","混合专家模型","基准测试","基准设计","检索增强","聚类与类别匹配","开源工具","可见活跃说话人检测","可验证奖励强化学习","课程学习","口语理解","跨语言","扩散模型","流匹配","流式处理","鲁棒性","轮次切换","模型评估","模型融合","模型压缩","偏好优化","评测协议","迁移学习","全双工语音交互","人类参与评测","人脸与声音身份关联","神经编解码与离散单元","生成模型","时频分析","视频到声音生成","视频伪造检测与溯源","数据标注","数据集","数据集构建","数据增强","说话人识别","提示学习","伪造片段定位","文本到语音","向量量化","信号处理","掩码生成建模","音乐","音乐分析","音乐驱动演奏动作生成","音乐生成","音乐转录","音频编码","音频大模型","音频分类","音频分离","音频检索","音频理解","音频驱动视频生成","音频深度伪造检测","音频时间定位","音频水印","音频推理","音频问答","音频系统攻击与防御","音频隐私攻击与防御","音频指纹","音频字幕生成","音视频","音视频发声对象分割","音视频生成","音视频问答","音视频语音识别","语音","语音对话系统","语音翻译","语音合成","语音离散词元化","语音配音","语音情感识别","语音驱动人像视频生成","语音识别","语音转换","知识蒸馏","主观评测","注意力机制","状态空间模型","自回归模型","自监督学习","Adapter","CNN","LoRA","RNN","Transformer"]
categories: ["acmmm-2026 论文"]
description: "共收录 69 篇 acmmm-2026 会议论文深度解读"
paper_digest_page_type: index
paper_digest_reader_quality: "reader-facing-page"
paper_digest_reader_quality_schema_fingerprint: "0591bc89faa58048aa97bb75ab5c5fb13dd2c03caf24e0268ff442a5049b9d01"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"},{"facet":"task","id":"task.speaker-identification","label":"说话人识别"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.audio-driven-video","label":"音频驱动视频生成"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"},{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"},{"facet":"task","id":"task.active-speaker-detection","label":"可见活跃说话人检测"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.face-voice-association","label":"人脸与声音身份关联"},{"facet":"task","id":"task.video-forgery-detection-attribution","label":"视频伪造检测与溯源"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"},{"facet":"task","id":"task.transcription","label":"音乐转录"},{"facet":"task","id":"task.audio-coding","label":"音频编码"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.watermarking","label":"音频水印"},{"facet":"task","id":"task.privacy-attack-defense","label":"音频隐私攻击与防御"},{"facet":"task","id":"task.fingerprinting","label":"音频指纹"},{"facet":"task","id":"task.av-asr","label":"音视频语音识别"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"task","id":"task.speech-tokenizer","label":"语音离散词元化"},{"facet":"task","id":"task.dubbing","label":"语音配音"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.voice-conversion","label":"语音转换"}]
paper_digest_tags_scope: "aggregate-primary-task-counts"
---

# acmmm-2026 论文深度解读

本汇总收录已核验计划中全部 69 篇已完成分析、标签分配和单篇页面生成的论文。

🏷️ 本期标签来自新版词表。焦点方向和热门方向只统计主任务。多级标签统计还计入其他任务标签，因此同一方向的直接计数可能更高。

## ⚡ 会议概览

计划入选的 69 篇论文已完成深度分析、读者文章和单篇页面生成。

### 🧭 会议研究脉络

- **焦点方向**：[#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)（6 篇，最高 7.1 分）、[#音视频生成](/audio-research-portal/papers/?concept=task.av-generation)（5 篇，最高 7.9 分）、[#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)（5 篇，最高 7.0 分）、[#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)（4 篇，最高 7.5 分）。
- **阅读与开源快照**：共 69 篇完成评分（精读必看 0 篇 · 重点关注 29 篇 · 速览参考 40 篇）；资源覆盖 💻 代码 13 篇、🤗 模型或数据 6 篇、🔊 试听演示 4 篇。

### 🎯 三档阅读分级

<details>
<summary>展开完整三档阅读分级（精读必看 0 · 重点关注 29 · 速览参考 40）</summary>

- **📌 重点关注（7.0–7.9 分）**（共 29 篇）：[听声辨物是否懂物理：配对变化考验生成模型](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836107-3714800fb5/)（7.9 分 💻 🤗）、[把作曲当改稿：拍网格上的显式编辑如何替代整曲重写](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835589-e7fac6335b/)（7.7 分 💻）、[编解码潜在空间一步转换如何兼顾零样本音色与流式低延迟](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835910-cfbf8215c1/)（7.6 分 💻 🤗 🔊）
- **📌 重点关注（7.0–7.9 分）**（续）：[SAMOT：用状态感知步长与最优传输匹配做视听实例分割](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834906-14d185ab14/)（7.5 分 💻 🤗）、[人声如何长出整曲伴奏：离散掩码扩散的零样本配乐解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836200-10b1982af4/)（7.5 分 💻）、[跨模态冲突下如何实现可控视频生成音频](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835337-e7c35eaf75/)（7.4 分 💻 🤗 🔊）
- **📌 重点关注（7.0–7.9 分）**（续）：[长时间音频的时间感知：全局时间线与带工具的多轮推理](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835634-241b3daf00/)（7.4 分 🤗）、[显式取证推理如何改善部分伪造音频的检测与定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835017-65ae753b43/)（7.3 分 💻）、[指令跟随语音合成的多语言基准如何分层诊断内容、控制与听感](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836420-d12b33e9b4/)（7.3 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[听见才能看清：重叠声分离与异步状态跟踪的实例分割](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834908-b2171648a1/)（7.2 分）、[音频能量如何指导视频扩散模型的细粒度缓存](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835504-ca342bf391/)（7.2 分 💻）、[只用真实视频生成伪造训练样本的跨模态检测泛化方法](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835941-bda205e796/)（7.2 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[说话人音视频联合生成：高层共规划与低层分开渲染](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834937-7834671c84/)（7.1 分）、[注意力头权重为何要随任务自适应剪枝音频 token](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835452-66b61b4e4e/)（7.1 分 🔊）、[语义锚定如何压缩长音频键值缓存](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835719-c069a0a80e/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[时频一致性学习如何缓解声学前端失真下的语音伪造检测退化](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835861-3db899ff9a/)（7.1 分 💻）、[短事件如何在长音频中被准确定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835884-24dff56a83/)（7.1 分 💻）、[压缩文本如何同时引导语音与承载推理](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836229-494c629855/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[一阶逻辑如何让文本音频检索更挑剔](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836553-9f8741739a/)（7.1 分）、[语言接地与可扩展生成支撑的超低码率通用音频编码](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836568-638f9ff1b9/)（7.1 分）、[固定文本下语调如何撬动音频大模型安全](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835306-3f8daba3de/)（7.0 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[音频视觉大模型的安全短板：并行评测揭示的联合风险与不一致](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835347-51cc6ccd32/)（7.0 分）、[音乐幻觉的分层感知失败与多范式诊断](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835610-773d5126ad/)（7.0 分）、[可编辑表情如何与语音共用同一张脸](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835650-2ec8cc4c8a/)（7.0 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[长语音推理为何越压越碎，音频注意力头与频域平滑如何救场](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835763-9b58750ce2/)（7.0 分 💻）、[IMTalker：以隐式运动迁移替代光流形变的实时说话人脸生成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835839-f1ed6034c1/)（7.0 分）、[稀疏舞蹈如何借助分层音乐专家写出连贯音乐](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835937-952f62213a/)（7.0 分 🔊）
- **📌 重点关注（7.0–7.9 分）**（续）：[PRISM-Bench 以音频类型与声源可见性交叉诊断文本到音视频生成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836100-b066f30ab9/)（7.0 分）、[双曲半径如何为大音频语言模型的情绪微调提供粒度标尺](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836601-593b4776c6/)（7.0 分）
- **⚡ 速览参考（7.0 分以下）**（共 40 篇）：[模态竞争视角下的指代音视频分割与自适应抑制](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835191-321a31548e/)（6.9 分）、[听到也要找准边界：面向开放词汇音视定位的非对称蒸馏](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835302-ef22ab2fb3/)（6.9 分）、[风格可控的全双工轮次：何时打断、何时附和](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835384-7fb8ea7a61/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[真实情感如何被离散成词并在多轮对话中保留与渲染](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835562-b02de36852/)（6.9 分）、[口型与美感为何难以兼得：语音头像的解耦条件与偏好采样](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835899-2adc65e609/)（6.9 分）、[变长切分如何让音频指纹对齐语义并抗住失真](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836142-1f25b98458/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[无三元组时如何让音乐舞蹈听懂文字指令](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835954-d19c11be51/)（6.8 分）、[压缩编码器如何变得适合自回归语音建模](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835963-fa0c183415/)（6.8 分）、[双轨音乐分词器如何同时支撑可预测与可重建](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836425-3082a56928/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[口语函数调用如何超越传统口语理解](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836468-b6f1d6ceb7/)（6.8 分）、[从真实流行录音直达主音谱的音频到总谱转谱](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835653-6bbdd25089/)（6.7 分）、[语义改写加语音重合成如何实现稳健语音水印](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835732-d09932f190/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[看脸说话：表情感知如何改变对话语音合成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835759-82c7ea3c7e/)（6.7 分）、[CineDub 如何用整体视频实现多人对话配音与相干音效](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835913-518be2cf47/)（6.7 分）、[文本直驱音视频化身如何实现实时流式同步](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836172-0e8aad5d4c/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[跨模态一致性捷径的对抗攻击解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836519-5654c7e315/)（6.7 分）、[双螺旋如何让唇形在多轮交互中修复带噪语音](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836602-d42b68324c/)（6.7 分）、[缺失人脸与跨语种下的说话人辨认：屏蔽融合与级联图传播](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836613-0b828ffa53/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[自适应模态路由如何支撑缺失模态下的多语言说话人辨认](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836615-a3286223d0/)（6.7 分）、[隐藏音频域路由的全类型伪造检测解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836630-11eb82d3e9/)（6.7 分）、[免训练多智能体如何先判难易再分割所指 sounding 物体](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835032-9ae2cfeec2/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[音素驱动的三维高斯讲话头：为何要给连续音频加离散语言约束](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835096-50ca92ba01/)（6.6 分）、[从唇形同步到电影表达的多人对话失效诊断](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835323-5b9e9812d5/)（6.6 分）、[稀疏频带为何能让音频越狱更强且更隐蔽](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835479-e02e37cc64/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[不联网也能窃听击键，声学定时间与射频辨空间如何分工](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836211-ea686542e7/)（6.6 分）、[语音角色扮演评价：从多维打分到标准对齐强化学习](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836572-3c7bbdef21/)（6.6 分）、[解耦时间连续与社交关系的有声说话人检测](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836573-bdaeb5fe3a/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[缺失令牌提示与可靠度加权融合支撑多语说话人辨认](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836614-ecdcfdf613/)（6.6 分）、[双域自监督融合的全类型音频伪造检测](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836631-aeaba01119/)（6.6 分）、[轨迹如何同时管住画面运动与声音起伏](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835041-c3b1d72919/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[全类型音频伪造检测的鲁棒性与泛化挑战](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836628-d6ba7d4207/)（6.5 分）、[只听语气就能分辨态度吗，语音情感分析的韵律主导证据](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838667-7a1d8a50e2/)（6.5 分）、[分层音视频水印如何实现鲁棒篡改检测与定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836262-1eaf43cf60/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[人格描述为何主导抑郁检测及小样本下的校准边界](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836618-6a59b02b1b/)（6.4 分）、[Hi-Singers：面向夸张表情歌唱头合成的野外高清数据集](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838646-c29016b640/)（6.4 分 🤗）、[充分信号为何在不同模型间听法不一](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832555-239698af05/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[跨语言与缺失人脸条件下的说话人身份识别](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836612-52461fa756/)（6.3 分）、[因果拆解音频分类器：充分、必要与完整频点](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832554-1e74ad83ef/)（6.2 分）、[音乐如何指挥长视频混剪：全局规划与分段精修的协同](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836428-2111f251df/)（6.2 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[TimeCues Studio：把整套曲库标注与算法比对放在同一时间轴上](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834750-8b23c430bf/)（5.6 分）

</details>

### 🌟 会议精选焦点

> 🥇 **[听声辨物是否懂物理：配对变化考验生成模型](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836107-3714800fb5/)** · 总分 **7.9**/10（前25% · 数据集与基准 · [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation)） · 资源 💻 🤗
>
> 突出维度：开源 10.0/10 · 创新 7.8/10 · 技术严谨 7.4/10

### 🏷️ 热门方向

| 方向（仅主任务） | 数量 | 分布 |
|---|---:|---|
| [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | 6 篇 | ██████ |
| [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 5 篇 | █████ |
| [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | 5 篇 | █████ |
| [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | 4 篇 | ████ |
| [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) | 3 篇 | ███ |
| [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | 3 篇 | ███ |
| [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | 2 篇 | ██ |
| [#伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization) | 2 篇 | ██ |
| [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 2 篇 | ██ |
| [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | 2 篇 | ██ |

> 仅展示 Top 10 热门主任务方向（本期共覆盖 39 个主任务方向）。

<details>
<summary>展开其余 29 个主任务方向</summary>

- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation)（2 篇）
- [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)（2 篇）
- [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)（2 篇）
- [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)（2 篇）
- [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)（2 篇）
- [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)（2 篇）
- [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)（1 篇）
- [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)（1 篇）
- [#可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection)（1 篇）
- [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)（1 篇）
- [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)（1 篇）
- [#人脸与声音身份关联](/audio-research-portal/papers/?concept=task.face-voice-association)（1 篇）
- [#视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution)（1 篇）
- [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)（1 篇）
- [#音乐转录](/audio-research-portal/papers/?concept=task.transcription)（1 篇）
- [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding)（1 篇）
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification)（1 篇）
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)（1 篇）
- [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)（1 篇）
- [#音频水印](/audio-research-portal/papers/?concept=task.watermarking)（1 篇）
- [#音频隐私攻击与防御](/audio-research-portal/papers/?concept=task.privacy-attack-defense)（1 篇）
- [#音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting)（1 篇）
- [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)（1 篇）
- [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)（1 篇）
- [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)（1 篇）
- [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)（1 篇）
- [#语音配音](/audio-research-portal/papers/?concept=task.dubbing)（1 篇）
- [#语音识别](/audio-research-portal/papers/?concept=task.asr)（1 篇）
- [#语音转换](/audio-research-portal/papers/?concept=task.voice-conversion)（1 篇）

</details>

### 🏷️ 多级标签统计

每个层级都统计本期论文数：`直接` 是成员页面直接标记该标签的篇数，`含子树` 是该标签及其全部下级标签的去重论文数（registry 共 9 个分面，本期只列出有论文的分面）。各级链接进入论文库，按该概念及其下级筛选全站论文；这里的计数仅统计本期。

<details>
<summary>展开多级标签统计（共 7 个分面）</summary>

#### 研究任务

- [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) — 直接 2 篇 · 含子树 8 篇
  - [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) — 直接 6 篇（其中 5 篇以此为主任务） · 含子树 6 篇
- [#音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) — 直接 0 篇 · 含子树 8 篇
  - [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) — 直接 6 篇 · 含子树 6 篇
  - [#伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization) — 直接 2 篇 · 含子树 2 篇
- [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) — 直接 1 篇 · 含子树 7 篇
  - [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) — 直接 3 篇 · 含子树 3 篇
  - [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) — 直接 2 篇 · 含子树 2 篇
  - [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) — 直接 1 篇 · 含子树 1 篇
  - [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) — 直接 1 篇 · 含子树 1 篇
- [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) — 直接 0 篇 · 含子树 7 篇
  - [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) — 直接 4 篇 · 含子树 4 篇
  - [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) — 直接 2 篇 · 含子树 2 篇
  - [#可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection) — 直接 1 篇 · 含子树 1 篇
- [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) — 直接 5 篇 · 含子树 5 篇
- [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) — 直接 4 篇（其中 2 篇以此为主任务） · 含子树 4 篇
- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) — 直接 3 篇（其中 2 篇以此为主任务） · 含子树 4 篇
  - [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) — 直接 1 篇 · 含子树 1 篇
- [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) — 直接 0 篇 · 含子树 4 篇
  - [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) — 直接 4 篇（其中 2 篇以此为主任务） · 含子树 4 篇
- [#语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) — 直接 0 篇 · 含子树 4 篇
  - [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) — 直接 3 篇（其中 1 篇以此为主任务） · 含子树 3 篇
  - [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) — 直接 1 篇 · 含子树 1 篇
  - [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) — 直接 1 篇 · 含子树 1 篇
- [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) — 直接 3 篇 · 含子树 3 篇
- [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) — 直接 2 篇 · 含子树 3 篇
  - [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) — 直接 1 篇 · 含子树 1 篇
- [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) — 直接 1 篇 · 含子树 3 篇
  - [#文本到语音](/audio-research-portal/papers/?concept=task.tts) — 直接 2 篇 · 含子树 2 篇
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) — 直接 2 篇（其中 1 篇以此为主任务） · 含子树 2 篇
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) — 直接 2 篇（其中 1 篇以此为主任务） · 含子树 2 篇
- [#音频水印](/audio-research-portal/papers/?concept=task.watermarking) — 直接 2 篇（其中 1 篇以此为主任务） · 含子树 2 篇
- [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) — 直接 2 篇 · 含子树 2 篇
- [#语音配音](/audio-research-portal/papers/?concept=task.dubbing) — 直接 2 篇（其中 1 篇以此为主任务） · 含子树 2 篇
- [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding) — 直接 1 篇 · 含子树 2 篇
  - [#语音编码](/audio-research-portal/papers/?concept=task.speech-coding) — 直接 0 篇 · 含子树 1 篇
    - [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) — 直接 1 篇 · 含子树 1 篇
- [#语音识别](/audio-research-portal/papers/?concept=task.asr) — 直接 1 篇 · 含子树 2 篇
  - [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) — 直接 1 篇 · 含子树 1 篇
- [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening) — 直接 1 篇 · 含子树 1 篇
- [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) — 直接 1 篇 · 含子树 1 篇
- [#人脸与声音身份关联](/audio-research-portal/papers/?concept=task.face-voice-association) — 直接 1 篇 · 含子树 1 篇
- [#视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution) — 直接 1 篇 · 含子树 1 篇
- [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) — 直接 1 篇 · 含子树 1 篇
- [#音频分离](/audio-research-portal/papers/?concept=task.audio-separation) — 直接 1 篇 · 含子树 1 篇
- [#音频隐私攻击与防御](/audio-research-portal/papers/?concept=task.privacy-attack-defense) — 直接 1 篇 · 含子树 1 篇
- [#音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting) — 直接 1 篇 · 含子树 1 篇
- [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) — 直接 1 篇 · 含子树 1 篇
- [#语音转换](/audio-research-portal/papers/?concept=task.voice-conversion) — 直接 1 篇 · 含子树 1 篇

#### 研究方法

- [#多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning) — 直接 18 篇 · 含子树 18 篇
- [#生成模型](/audio-research-portal/papers/?concept=method.generative) — 直接 1 篇 · 含子树 16 篇
  - [#扩散模型](/audio-research-portal/papers/?concept=method.diffusion) — 直接 6 篇 · 含子树 6 篇
  - [#流匹配](/audio-research-portal/papers/?concept=method.flow-matching) — 直接 6 篇 · 含子树 6 篇
  - [#自回归模型](/audio-research-portal/papers/?concept=method.autoregressive) — 直接 3 篇 · 含子树 3 篇
  - [#掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling) — 直接 1 篇 · 含子树 1 篇
- [#评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) — 直接 3 篇 · 含子树 10 篇
  - [#基准设计](/audio-research-portal/papers/?concept=method.benchmark-design) — 直接 7 篇 · 含子树 7 篇
- [#注意力机制](/audio-research-portal/papers/?concept=method.attention) — 直接 7 篇 · 含子树 7 篇
- [#向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) — 直接 2 篇 · 含子树 6 篇
  - [#神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec) — 直接 4 篇 · 含子树 4 篇
- [#参数高效微调](/audio-research-portal/papers/?concept=method.peft) — 直接 3 篇 · 含子树 5 篇
  - [#Adapter](/audio-research-portal/papers/?concept=method.adapter) — 直接 1 篇 · 含子树 1 篇
  - [#LoRA](/audio-research-portal/papers/?concept=method.lora) — 直接 1 篇 · 含子树 1 篇
- [#信号处理](/audio-research-portal/papers/?concept=method.signal-processing) — 直接 2 篇 · 含子树 5 篇
  - [#时频分析](/audio-research-portal/papers/?concept=method.time-frequency) — 直接 3 篇 · 含子树 3 篇
- [#对比学习](/audio-research-portal/papers/?concept=method.contrastive) — 直接 4 篇 · 含子树 4 篇
- [#对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack) — 直接 4 篇 · 含子树 4 篇
- [#知识蒸馏](/audio-research-portal/papers/?concept=method.distillation) — 直接 4 篇 · 含子树 4 篇
- [#自监督学习](/audio-research-portal/papers/?concept=method.self-supervised) — 直接 4 篇 · 含子树 4 篇
- [#模型融合](/audio-research-portal/papers/?concept=method.model-combination) — 直接 3 篇 · 含子树 3 篇
- [#Transformer](/audio-research-portal/papers/?concept=method.transformer) — 直接 3 篇 · 含子树 3 篇
- [#模型压缩](/audio-research-portal/papers/?concept=method.compression) — 直接 1 篇 · 含子树 3 篇
  - [#动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation) — 直接 2 篇 · 含子树 2 篇
- [#人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) — 直接 1 篇 · 含子树 3 篇
  - [#主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation) — 直接 2 篇 · 含子树 2 篇
- [#工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation) — 直接 2 篇 · 含子树 2 篇
- [#规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based) — 直接 2 篇 · 含子树 2 篇
- [#课程学习](/audio-research-portal/papers/?concept=method.curriculum) — 直接 2 篇 · 含子树 2 篇
- [#偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization) — 直接 2 篇 · 含子树 2 篇
- [#数据标注](/audio-research-portal/papers/?concept=method.data-annotation) — 直接 2 篇 · 含子树 2 篇
- [#数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation) — 直接 2 篇 · 含子树 2 篇
- [#数据增强](/audio-research-portal/papers/?concept=method.augmentation) — 直接 2 篇 · 含子树 2 篇
- [#状态空间模型](/audio-research-portal/papers/?concept=method.state-space) — 直接 2 篇 · 含子树 2 篇
- [#强化学习](/audio-research-portal/papers/?concept=method.reinforcement) — 直接 0 篇 · 含子树 2 篇
  - [#可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl) — 直接 2 篇 · 含子树 2 篇
- [#半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised) — 直接 1 篇 · 含子树 1 篇
- [#波束成形](/audio-research-portal/papers/?concept=method.beamforming) — 直接 1 篇 · 含子树 1 篇
- [#端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning) — 直接 1 篇 · 含子树 1 篇
- [#混合专家模型](/audio-research-portal/papers/?concept=method.moe) — 直接 1 篇 · 含子树 1 篇
- [#检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented) — 直接 1 篇 · 含子树 1 篇
- [#聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering) — 直接 1 篇 · 含子树 1 篇
- [#迁移学习](/audio-research-portal/papers/?concept=method.transfer) — 直接 1 篇 · 含子树 1 篇
- [#提示学习](/audio-research-portal/papers/?concept=method.prompt-learning) — 直接 1 篇 · 含子树 1 篇
- [#CNN](/audio-research-portal/papers/?concept=method.cnn) — 直接 1 篇 · 含子树 1 篇
- [#RNN](/audio-research-portal/papers/?concept=method.rnn) — 直接 1 篇 · 含子树 1 篇

#### 研究条件

- [#流式处理](/audio-research-portal/papers/?concept=setting.streaming) — 直接 2 篇 · 含子树 2 篇
- [#多语言](/audio-research-portal/papers/?concept=setting.multilingual) — 直接 1 篇 · 含子树 1 篇
- [#跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual) — 直接 1 篇 · 含子树 1 篇

#### 信号

- [#语音](/audio-research-portal/papers/?concept=signal.speech) — 直接 10 篇 · 含子树 10 篇
- [#音视频](/audio-research-portal/papers/?concept=signal.audiovisual) — 直接 8 篇 · 含子树 8 篇
- [#音乐](/audio-research-portal/papers/?concept=signal.music) — 直接 2 篇 · 含子树 2 篇

#### 研究重点

- [#高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency) — 直接 4 篇 · 含子树 4 篇
- [#模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) — 直接 4 篇 · 含子树 4 篇
- [#鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness) — 直接 3 篇 · 含子树 3 篇
- [#幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness) — 直接 2 篇 · 含子树 2 篇

#### 研究产物

- [#基准测试](/audio-research-portal/papers/?concept=artifact.benchmark) — 直接 14 篇 · 含子树 14 篇
- [#数据集](/audio-research-portal/papers/?concept=artifact.dataset) — 直接 11 篇 · 含子树 11 篇
- [#软件工具](/audio-research-portal/papers/?concept=artifact.software) — 直接 0 篇 · 含子树 1 篇
  - [#开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool) — 直接 1 篇 · 含子树 1 篇

#### 模型家族

- [#大语言模型](/audio-research-portal/papers/?concept=model_family.llm) — 直接 2 篇 · 含子树 2 篇
- [#音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language) — 直接 1 篇 · 含子树 1 篇

</details>

## 📊 论文评分排行榜

| 排名 | 论文 | 中文导览 | 总分 | 分档 | 文档类型 | 主任务 | 资源 |
|---|---|---|---:|---|---|---|---|
| 🥇 | [PhyAVBench: A Challenging Audio Physics-Sensitivity Benchmark for Physically Grounded Text-to-Audio-Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836107-3714800fb5/) | [听声辨物是否懂物理：配对变化考验生成模型](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836107-3714800fb5/) | 7.9 | 前25% | 数据集与基准 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 💻 🤗 |
| 🥈 | [BeatEdit: Symbolic Music Generation as Explicit Editing](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835589-e7fac6335b/) | [把作曲当改稿：拍网格上的显式编辑如何替代整曲重写](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835589-e7fac6335b/) | 7.7 | 前25% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | 💻 |
| 🥉 | [X-VC: Zero-shot Streaming Voice Conversion in Codec Space](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835910-cfbf8215c1/) | [编解码潜在空间一步转换如何兼顾零样本音色与流式低延迟](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835910-cfbf8215c1/) | 7.6 | 前25% | 方法研究 | [#语音转换](/audio-research-portal/papers/?concept=task.voice-conversion) | 💻 🤗 🔊 |
| 4 | [SAMOT: State-Aware Step Modulation and Optimal Transport Matching for Audio-Visual Instance Segmentation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834906-14d185ab14/) | [SAMOT：用状态感知步长与最优传输匹配做视听实例分割](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834906-14d185ab14/) | 7.5 | 前25% | 方法研究 | [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | 💻 🤗 |
| 5 | [LaDA-Band: Language Diffusion Models for Vocal-to-Accompaniment Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836200-10b1982af4/) | [人声如何长出整曲伴奏：离散掩码扩散的零样本配乐解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836200-10b1982af4/) | 7.5 | 前25% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | 💻 |
| 6 | [ControlFoley: Unified and Controllable Video-to-Audio Generation with Cross-Modal Conflict Handling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835337-e7c35eaf75/) | [跨模态冲突下如何实现可控视频生成音频](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835337-e7c35eaf75/) | 7.4 | 前50% | 方法研究 | [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | 💻 🤗 🔊 |
| 7 | [Listening with Time: Precise Temporal Awareness for Long-Form Audio Understanding](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835634-241b3daf00/) | [长时间音频的时间感知：全局时间线与带工具的多轮推理](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835634-241b3daf00/) | 7.4 | 前50% | 数据集与基准 | [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | 🤗 |
| 8 | [ThinkOmni: A Reasoning-Driven Omni-Modal LLM Framework for Audio Forgery Detection and Localization](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835017-65ae753b43/) | [显式取证推理如何改善部分伪造音频的检测与定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835017-65ae753b43/) | 7.3 | 前50% | 方法研究 | [#伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization) | 💻 |
| 9 | [MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836420-d12b33e9b4/) | [指令跟随语音合成的多语言基准如何分层诊断内容、控制与听感](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836420-d12b33e9b4/) | 7.3 | 前50% | 数据集与基准 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 10 | [Hear to See: Discerning Stateful Listening for Audio-Visual Instance Segmentation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834908-b2171648a1/) | [听见才能看清：重叠声分离与异步状态跟踪的实例分割](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834908-b2171648a1/) | 7.2 | 前50% | 方法研究 | [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | - |
| 11 | [EchoCache: Energy-Guided Cross-Modal Caching for Efficient Audio-Driven Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835504-ca342bf391/) | [音频能量如何指导视频扩散模型的细粒度缓存](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835504-ca342bf391/) | 7.2 | 前50% | 方法研究 | [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) | 💻 |
| 12 | [Generalizing Video DeepFake Detection by Self-generated Audio-visual Pseudo-fakes](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835941-bda205e796/) | [只用真实视频生成伪造训练样本的跨模态检测泛化方法](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835941-bda205e796/) | 7.2 | 前50% | 方法研究 | [#视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution) | 💻 |
| 13 | [Talker-T2AV: Joint Talking Audio-Video Generation with Autoregressive Diffusion Modeling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834937-7834671c84/) | [说话人音视频联合生成：高层共规划与低层分开渲染](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834937-7834671c84/) | 7.1 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 14 | [HeadRouter: Dynamic Head-Weight Routing for Task-Adaptive Audio Token Pruning in Large Audio Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835452-66b61b4e4e/) | [注意力头权重为何要随任务自适应剪枝音频 token](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835452-66b61b4e4e/) | 7.1 | 前50% | 方法研究 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 🔊 |
| 15 | [VoxZip: Semantic-Anchored Temporal KV Cache Compression for Long-Context Audio Inference](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835719-c069a0a80e/) | [语义锚定如何压缩长音频键值缓存](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835719-c069a0a80e/) | 7.1 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 16 | [Time-Frequency Consistency Learning for Robust Speech Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835861-3db899ff9a/) | [时频一致性学习如何缓解声学前端失真下的语音伪造检测退化](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835861-3db899ff9a/) | 7.1 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | 💻 |
| 17 | [SpotSound: Enhancing Large Audio-Language Models with Fine-Grained Temporal Grounding](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835884-24dff56a83/) | [短事件如何在长音频中被准确定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835884-24dff56a83/) | 7.1 | 前50% | 方法研究 | [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | 💻 |
| 18 | [Efficient Chain-of-Modality Reasoning via Progressive Compression for Spoken Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836229-494c629855/) | [压缩文本如何同时引导语音与承载推理](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836229-494c629855/) | 7.1 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 19 | [FORTE: FOL-guided Optimal Refinement for Text-audio rEtrieval](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836553-9f8741739a/) | [一阶逻辑如何让文本音频检索更挑剔](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836553-9f8741739a/) | 7.1 | 前50% | 方法研究 | [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) | - |
| 20 | [TeleSound-Codec: High-Fidelity General Audio Coding Under 1kbps via Language-Grounded Supervision and Scalable Generative Modeling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836568-638f9ff1b9/) | [语言接地与可扩展生成支撑的超低码率通用音频编码](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836568-638f9ff1b9/) | 7.1 | 前50% | 方法研究 | [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding) | - |
| 21 | [Prosody-driven Jailbreaks in Audio LLMs: A Controlled Study and Mechanistic Analysis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835306-3f8daba3de/) | [固定文本下语调如何撬动音频大模型安全](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835306-3f8daba3de/) | 7.0 | 前50% | 方法研究 | [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) | - |
| 22 | [Omni-SafetyBench: A Benchmark for Safety Evaluation of Audio-Visual Large Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835347-51cc6ccd32/) | [音频视觉大模型的安全短板：并行评测揭示的联合风险与不一致](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835347-51cc6ccd32/) | 7.0 | 前50% | 数据集与基准 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 23 | [Music Hallucination in Audio-Language Models: A Hierarchical Formulation and Empirical Study](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835610-773d5126ad/) | [音乐幻觉的分层感知失败与多范式诊断](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835610-773d5126ad/) | 7.0 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 24 | [EmoZone-Talker: Regional Semantic Control of Audio-Driven 3DGS Talking Heads via Facial Action Units](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835650-2ec8cc4c8a/) | [可编辑表情如何与语音共用同一张脸](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835650-2ec8cc4c8a/) | 7.0 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | 💻 |
| 25 | [AudioKV: KV Cache Eviction in Efficient Large Audio Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835763-9b58750ce2/) | [长语音推理为何越压越碎，音频注意力头与频域平滑如何救场](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835763-9b58750ce2/) | 7.0 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 💻 |
| 26 | [IMTalker: Efficient Audio-driven Talking Face Generation with Implicit Motion Transfer](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835839-f1ed6034c1/) | [IMTalker：以隐式运动迁移替代光流形变的实时说话人脸生成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835839-f1ed6034c1/) | 7.0 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 27 | [CMA-OT: Hierarchical Expert Supervision for Dance-to-Music Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835937-952f62213a/) | [稀疏舞蹈如何借助分层音乐专家写出连贯音乐](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835937-952f62213a/) | 7.0 | 前50% | 方法研究 | [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | 🔊 |
| 28 | [PRISM-Bench: An Audio-Centric Diagnostic Benchmark for Text-to-Audio-Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836100-b066f30ab9/) | [PRISM-Bench 以音频类型与声源可见性交叉诊断文本到音视频生成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836100-b066f30ab9/) | 7.0 | 前50% | 数据集与基准 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 29 | [HyPASE: Hyperbolic Geometry for Parameter-Efficient Speech Emotion Fine-Tuning Framework for Large Audio-Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836601-593b4776c6/) | [双曲半径如何为大音频语言模型的情绪微调提供粒度标尺](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836601-593b4776c6/) | 7.0 | 前50% | 方法研究 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | - |
| 30 | [PRIMED: Adaptive Modality Suppression for Referring Audio-Visual Segmentation via Biased Competition](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835191-321a31548e/) | [模态竞争视角下的指代音视频分割与自适应抑制](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835191-321a31548e/) | 6.9 | 前50% | 方法研究 | [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | - |
| 31 | [If You Hear It, Help Find It: Orthogonal Knowledge Distillation for Open-Vocabulary Audio-Visual Event Localization](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835302-ef22ab2fb3/) | [听到也要找准边界：面向开放词汇音视定位的非对称蒸馏](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835302-ef22ab2fb3/) | 6.9 | 前50% | 方法研究 | [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | - |
| 32 | [Enabling Proactive Spoken Turns via a Generalized Style-Aware Full-Duplex Framework](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835384-7fb8ea7a61/) | [风格可控的全双工轮次：何时打断、何时附和](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835384-7fb8ea7a61/) | 6.9 | 前50% | 方法研究 | [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) | - |
| 33 | [AuEmoChat: Authentic Emotion Understanding and Rendering for Conversational Speech Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835562-b02de36852/) | [真实情感如何被离散成词并在多轮对话中保留与渲染](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835562-b02de36852/) | 6.9 | 前50% | 方法研究 | [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) | - |
| 34 | [VibeAvatar: Aligning Phonetic Kinematics and Human Aesthetics for High-Fidelity Talking Avatar Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835899-2adc65e609/) | [口型与美感为何难以兼得：语音头像的解耦条件与偏好采样](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835899-2adc65e609/) | 6.9 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 35 | [Variable-Length Audio Fingerprinting](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836142-1f25b98458/) | [变长切分如何让音频指纹对齐语义并抗住失真](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836142-1f25b98458/) | 6.9 | 前50% | 方法研究 | [#音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting) | - |
| 36 | [TeMuDance: Contrastive Alignment-Based Textual Control for Music-Driven Dance Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835954-d19c11be51/) | [无三元组时如何让音乐舞蹈听懂文字指令](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835954-d19c11be51/) | 6.8 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 37 | [Rethinking Speech Codecs: From Compression to Autoregressive Generative Modeling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835963-fa0c183415/) | [压缩编码器如何变得适合自回归语音建模](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835963-fa0c183415/) | 6.8 | 前50% | 方法研究 | [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) | - |
| 38 | [DuoTok: Source-Aware Dual-Track Music Tokenization for Vocal-Accompaniment Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836425-3082a56928/) | [双轨音乐分词器如何同时支撑可预测与可重建](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836425-3082a56928/) | 6.8 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 39 | [Spoken Function Calling: A New Perspective on Spoken Language Understanding for Large Audio Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836468-b6f1d6ceb7/) | [口语函数调用如何超越传统口语理解](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836468-b6f1d6ceb7/) | 6.8 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 40 | [Audio-to-Score Transcription using Pre-trained Features, Data Augmentation, and the New SheetSage-A2S Dataset](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835653-6bbdd25089/) | [从真实流行录音直达主音谱的音频到总谱转谱](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835653-6bbdd25089/) | 6.7 | 前50% | 数据集与基准 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 41 | [SSTMark: Robust Training-Free Semantic-Level Speech Watermarking](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835732-d09932f190/) | [语义改写加语音重合成如何实现稳健语音水印](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835732-d09932f190/) | 6.7 | 前50% | 方法研究 | [#音频水印](/audio-research-portal/papers/?concept=task.watermarking) | - |
| 42 | [Let Me Look at You: Advanced Facial Expression Modeling for Conversational Speech Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835759-82c7ea3c7e/) | [看脸说话：表情感知如何改变对话语音合成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835759-82c7ea3c7e/) | 6.7 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 43 | [CineDub: Scaling End-to-End Video Dubbing to Multi-Speaker Dialogues with Coherent Sound Effects](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835913-518be2cf47/) | [CineDub 如何用整体视频实现多人对话配音与相干音效](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835913-518be2cf47/) | 6.7 | 前50% | 方法研究 | [#语音配音](/audio-research-portal/papers/?concept=task.dubbing) | - |
| 44 | [Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836172-0e8aad5d4c/) | [文本直驱音视频化身如何实现实时流式同步](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836172-0e8aad5d4c/) | 6.7 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 45 | [Exploiting Cross-Modal Coherence Shortcuts: Adversarial Attacks on Audio-Visual Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836519-5654c7e315/) | [跨模态一致性捷径的对抗攻击解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836519-5654c7e315/) | 6.7 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 46 | [DoubleHelix: Structured Cross-Modal Fusion for Audio-Visual Speech Recognition with LLMs](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836602-d42b68324c/) | [双螺旋如何让唇形在多轮交互中修复带噪语音](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836602-d42b68324c/) | 6.7 | 前50% | 方法研究 | [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) | - |
| 47 | [MaskedFOP: Polyglot Speaker Identification under Missing Visual Modality via Cascaded Graph Label Propagation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836613-0b828ffa53/) | [缺失人脸与跨语种下的说话人辨认：屏蔽融合与级联图传播](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836613-0b828ffa53/) | 6.7 | 前50% | 方法研究 | [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) | - |
| 48 | [AMR: Adaptive Modality Routing for Multimodal Polyglot Speaker Identification](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836615-a3286223d0/) | [自适应模态路由如何支撑缺失模态下的多语言说话人辨认](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836615-a3286223d0/) | 6.7 | 前50% | 方法研究 | [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) | - |
| 49 | [Hidden-Domain Routing for All-Type Audio Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836630-11eb82d3e9/) | [隐藏音频域路由的全类型伪造检测解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836630-11eb82d3e9/) | 6.7 | 前50% | 系统技术报告 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 50 | [MAR3: Multi-Agent Recognition, Reasoning, and Reflection for Reference Audio-Visual Segmentation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835032-9ae2cfeec2/) | [免训练多智能体如何先判难易再分割所指 sounding 物体](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835032-9ae2cfeec2/) | 6.6 | 前50% | 方法研究 | [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | - |
| 51 | [PD-GS: Phoneme-Driven 3DGS for Audio-Driven Talking Heads](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835096-50ca92ba01/) | [音素驱动的三维高斯讲话头：为何要给连续音频加离散语言约束](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835096-50ca92ba01/) | 6.6 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 52 | [MTAVG-Bench 2.0: Diagnosing Failure Modes of Cinematic Expressiveness in Multi-Talker Audio-Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835323-5b9e9812d5/) | [从唇形同步到电影表达的多人对话失效诊断](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835323-5b9e9812d5/) | 6.6 | 前50% | 数据集与基准 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 53 | [GRM: Utility-Aware Jailbreak Attacks on Audio LLMs via Gradient-Ratio Masking](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835479-e02e37cc64/) | [稀疏频带为何能让音频越狱更强且更隐蔽](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835479-e02e37cc64/) | 6.6 | 前50% | 方法研究 | [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) | - |
| 54 | [AirKey: Multimodal Acoustic-Assisted WiFi Sensing for Zero-Training Robust PIN Inference](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836211-ea686542e7/) | [不联网也能窃听击键，声学定时间与射频辨空间如何分工](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836211-ea686542e7/) | 6.6 | 前50% | 方法研究 | [#音频隐私攻击与防御](/audio-research-portal/papers/?concept=task.privacy-attack-defense) | - |
| 55 | [Character Beyond Speech: Leveraging Role-Playing Evaluation in Large Audio Language Models via Reinforcement Learning](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836572-3c7bbdef21/) | [语音角色扮演评价：从多维打分到标准对齐强化学习](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836572-3c7bbdef21/) | 6.6 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 56 | [Dual-Stream Decoupled Learning for Temporal Consistency and Speaker Interaction in AVSD](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836573-bdaeb5fe3a/) | [解耦时间连续与社交关系的有声说话人检测](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836573-bdaeb5fe3a/) | 6.6 | 前50% | 方法研究 | [#可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection) | - |
| 57 | [Missing-Token Prompted Reliability-Aware Fusion for Robust Polyglot Speaker Identification](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836614-ecdcfdf613/) | [缺失令牌提示与可靠度加权融合支撑多语说话人辨认](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836614-ecdcfdf613/) | 6.6 | 前50% | 方法研究 | [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) | - |
| 58 | [Beyond Speech: Dual-Domain SSL Fusion for Unified All-Type Audio Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836631-aeaba01119/) | [双域自监督融合的全类型音频伪造检测](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836631-aeaba01119/) | 6.6 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 59 | [Tora3: Trajectory-Guided Audio-Video Generation with Physical Coherence](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835041-c3b1d72919/) | [轨迹如何同时管住画面运动与声音起伏](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835041-c3b1d72919/) | 6.5 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 60 | [AT-ADD: All-Type Audio Deepfake Detection Challenge Summary](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836628-d6ba7d4207/) | [全类型音频伪造检测的鲁棒性与泛化挑战](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836628-d6ba7d4207/) | 6.5 | 前50% | 数据集与基准 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 61 | [SpeechSense: A Paralinguistic-Focused Dataset for Fine-Grained Speech Sentiment Analysis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838667-7a1d8a50e2/) | [只听语气就能分辨态度吗，语音情感分析的韵律主导证据](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838667-7a1d8a50e2/) | 6.5 | 前50% | 数据集与基准 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | - |
| 62 | [LAVA: Layered Audio-Visual Anti-tampering Watermarking for Robust Deepfake Detection and Localization](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836262-1eaf43cf60/) | [分层音视频水印如何实现鲁棒篡改检测与定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836262-1eaf43cf60/) | 6.4 | 前50% | 方法研究 | [#伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization) | - |
| 63 | [HiPAD: A Unified Gait, Audio-Visual, and Personality Fusion Network for Depression Detection, with a Hierarchical Personality Ablation and the Calibration Limits of Domain-Adapted LLMs](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836618-6a59b02b1b/) | [人格描述为何主导抑郁检测及小样本下的校准边界](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836618-6a59b02b1b/) | 6.4 | 前50% | 方法研究 | [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening) | - |
| 64 | [Hi-Singers: A Comprehensive High-Quality Dataset for Expressive Audio-Driven Singing Head Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838646-c29016b640/) | [Hi-Singers：面向夸张表情歌唱头合成的野外高清数据集](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838646-c29016b640/) | 6.4 | 前50% | 数据集与基准 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | 🤗 |
| 65 | [If It's Good Enough for You, It's Good Enough for Me: Transferability of Audio Sufficiencies across Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832555-239698af05/) | [充分信号为何在不同模型间听法不一](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832555-239698af05/) | 6.3 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 66 | [Learning Speaker Identity Beyond Language and Modality Constraints: Insights from the POLY-SIM 2026 Challenge](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836612-52461fa756/) | [跨语言与缺失人脸条件下的说话人身份识别](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836612-52461fa756/) | 6.3 | 前50% | 数据集与基准 | [#人脸与声音身份关联](/audio-research-portal/papers/?concept=task.face-voice-association) | - |
| 67 | [I Guess That's Why They Call It The Blues: Causal Analysis for Audio Classifiers](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832554-1e74ad83ef/) | [因果拆解音频分类器：充分、必要与完整频点](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832554-1e74ad83ef/) | 6.2 | 前50% | 方法研究 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | - |
| 68 | [GLANCE: A Global–Local Coordination Multi-Agent Framework for Music-Grounded Non-Linear Video Editing](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836428-2111f251df/) | [音乐如何指挥长视频混剪：全局规划与分段精修的协同](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836428-2111f251df/) | 6.2 | 前50% | 方法研究 | [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) | - |
| 69 | [TimeCues Studio: A Workspace for Music Annotation and Algorithm Prototyping](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834750-8b23c430bf/) | [TimeCues Studio：把整套曲库标注与算法比对放在同一时间轴上](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834750-8b23c430bf/) | 5.6 | 后50% | 系统技术报告 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |

---

## 📋 论文列表

### 1. [听声辨物是否懂物理：配对变化考验生成模型](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836107-3714800fb5/)

> 英文题目：*[PhyAVBench: A Challenging Audio Physics-Sensitivity Benchmark for Physically Grounded Text-to-Audio-Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836107-3714800fb5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.9/10** | 创新 7.8/10 | 技术严谨 7.4/10 | 实验充分 7.2/10 | 清晰度 5.8/10 | 影响力 7.0/10 | 开源 10.0/10 | 可复现 7.0/10 | 工程/实践 6.8/10

排名：前25% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836107) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2512.23994v5.pdf)

👥 **作者与机构**

- Tianxin Xie：机构信息未能从会议 PDF 纯文本可靠映射
- Wentao Lei：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Guanjie Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Pengfei Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chunhui Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Fengji Ma：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyu He：机构信息未能从会议 PDF 纯文本可靠映射
- Han Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Jiangshan He：机构信息未能从会议 PDF 纯文本可靠映射
- Jinting Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Linghan Fang：机构信息未能从会议 PDF 纯文本可靠映射
- Lufei Gao：机构信息未能从会议 PDF 纯文本可靠映射
- Orkesh Ablet：机构信息未能从会议 PDF 纯文本可靠映射
- Peihua Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Ruolin Hu：机构信息未能从会议 PDF 纯文本可靠映射
- Shengyu Li：机构信息未能从会议 PDF 纯文本可靠映射
- Weilin Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaoyang Feng：机构信息未能从会议 PDF 纯文本可靠映射
- Xinyue Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Yan Rong：机构信息未能从会议 PDF 纯文本可靠映射
- Yanyun Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Zihang Shao：机构信息未能从会议 PDF 纯文本可靠映射
- Zelin Zhao：机构信息未能从会议 PDF 纯文本可靠映射
- Chenxing Li：机构信息未能从会议 PDF 纯文本可靠映射
- Shan Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Wenfu Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Meng Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Dong Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Li Liu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 文本到音频视频生成以文字提示为输入，同时输出画面与声音，目标应用包括影视制作与世界建模。现有路线已能联合合成视听内容，但在物理层面常给出不可信声音，例如无法区分空瓶与注水瓶吹气共振的差异。已有基准多聚焦音频视频时间同步与语义一致，仅覆盖少量声学现象，且复用现成数据集导致变量不可控与潜在数据泄露。缺乏细粒度声学因果标注与针对物理条件变化的专用评测，使得难以判断模型是真正理解发声物理还是依赖类别先验。

**核心思路与方法架构：** 与最接近的统一评测基线相比，增量在于将配对提示的单一受控物理变量作为探针，保留视觉与语义大致相同，只改变驱动声音的物理条件，并用音频物理敏感性测试与对比物理响应分数度量方向与幅度是否跟随真值。以空瓶与 4/5 满水瓶的吹气为例，两条提示除水量外描述一致，各生成视频后抽取音频，经预训练 CLAP 音频编码器映射为嵌入，计算真值多样本均值方向与生成方向的余弦一致性及沿真值方向的投影缩放，再经中心为 1 的高斯核计分并平均得到 0 到 1 的分数。该编码器在评测中冻结，仅做推理，不训练生成模型，评测本身为离线全量真值参照。

**关键实验与核心代价：** 原文明确报告，在 LAION-CLAP 嵌入下，商业文本到音频视频模型中表现最好的 Sora 2 的 CPRS 仅为 0.4512，开源对照 JavisDiT++ 为 0.2844，但二者分属闭源抽样 100 对与开源全量 337 组的不同的划分，不宜直接等同排名。在同一开源文本到音频视频划分内，JavisDiT 为 0.2938，略高于 JavisDiT++ 的 0.2844，呈现退化而非改进。在视频到音频任务内，MMAudio 以 0.4003 居首。在 T2AV 模型级人评相关性中，CPRS 的 Pearson 系数为 0.71，高于同一分析下 AVH 的 0.60，与 Javis 的 0.72 基本持平，但低于取负后 FAD 的 0.92 与 AV-IB 的 0.86。人工评测采用 1 到 5 分的 TC-MOS、AV-Sync-MOS 与 PVR-MOS，原文未提供可核对的推理时延或吞吐代价。

**适用边界与深读导览：** 结论成立依赖于新录制真值覆盖的日常可复现场景与嵌入空间能反映物理变化这一前提，原文明确未覆盖极端或危险声学事件。闭源模型抽样评估与嵌入选择均会影响数值外推，宜对照试听现象理解方向正确但幅度不足等失败模式。值得深究的是单变量隔离在语言与视觉层面是否真正成立，以及方向项与幅度项等权平均是否掩盖了特定流体与传播场景的系统性失效。

🔗 **开源资源**

- 代码相关资源：<https://github.com/imxtx/PhyAVBench> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

- 数据相关资源：<https://github.com/imxtx/PhyAVBench> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 2. [把作曲当改稿：拍网格上的显式编辑如何替代整曲重写](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835589-e7fac6335b/)

> 英文题目：*[BeatEdit: Symbolic Music Generation as Explicit Editing](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835589-e7fac6335b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.7/10** | 创新 7.6/10 | 技术严谨 7.4/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 7.0/10 | 工程/实践 7.0/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835589) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.11124v3.pdf)

👥 **作者与机构**

- Haoyu Gu：School of Future Technology, South China University of Technology, Guangzhou, China
- Lekai Qian：School of Future Technology, South China University of Technology, Guangzhou, China
- Haowu Zhou：School of Future Technology, South China University of Technology, Guangzhou, China
- Qi Liu：School of Future Technology, South China University of Technology, Guangzhou, China
- Shuai Wang：School of Intelligence Science and Technology, Nanjing University, Suzhou, China

📌 **核心摘要**

**问题与瓶颈：** 符号音乐生成输入为离散音符序列，输出为修正或补全后的符号序列，要求保留未改内容并精确定位改动点。主流自回归模型必须从改动点向后重生成，离散扩散模型没有显式标注何处该改，补白与去噪仍属隐式条件生成。常规事件流把时序与音高耦合，插入或删除会平移后续位置，无法提供原子编辑单元与稳定对齐，这是文本编辑范式在音乐端长期缺位的表示层根因。

**核心思路与方法架构：** BeatEdit 把生成改为在拍点网格上预测逐位置显式编辑操作，未改位置被结构性保留，直击对齐漂移与重生成开销。钢琴卷先按十六分音符量化为三态矩阵，拍内每个音高的四步状态向量经三进制压缩为 1 个节奏 pattern token，再与音高位置 token 配对成音符单元，双声部按拍交错并用声部标记分隔。共享的 8 层 BERT 编码器提供双向表示，SeqTag 做单遍序列标注并用 SHIFT 操作处理相对音高级联，IterEdit 做删除、插入占位与填词的迭代精修并用可编辑标志保护旋律，TagFill 先标注分配掩码结构再用 2 遍置信度排序填充缺失段。单遍推理在 100 ms 内完成，编辑仅需 1 至 3 次前向传播，显著少于自回归的逐步解码。

**关键实验与核心代价：** 在 192,788 首 MuseScore 钢琴曲的 80% 训练、10% 验证与 10% 测试划分上，200 样本扰动拍评测显示纠错任务以原文指标 beat_exact_match 对比，SeqTag 为 0.726，高于 AR-Detect 的 0.394。同一扰动协议下以原文指标 note_f1 (nf1) 对比，Piano SeqTag 为 0.531，高于 Piano No-Edit 的 0.435，beat_exact_match 则从 0.035 提升至 0.400，确认编辑操作本身带来增益而非仅靠定位信号。人工主观 MOS (1 至 5 分) 方向一致，纠错中 SeqTag 为 4.21，高于 AR-Detect 的 3.05，补全中 TagFill 为 4.15，编辑中 IterEdit 为 4.07。主导代价是去除领域 BERT 预训练后 Scheme D 纠错 beat_exact_match 从 0.700 降至 0.195，把编码器换成编码器加解码器后编辑与纠错分别跌至 0.051 与 0.034。效率上单遍方法为 37 ms 至 65 ms，IterEdit 为 82 ms 至 655 ms，比 AR 的 9.4 s 至 23.7 s 快一至两个数量级。

**适用边界与深读导览：** 结论成立前提是有可编辑草稿与拍网格边界，L4 近完全重写时全部方法跌至 0.10 以下，编辑在无源内容时退化为生成。多乐器泛化仅在 Scheme C 下初步验证，未做跨乐器角色的全面评测。后续值得核查编码与方法交互为何在相对加分离编码上走向相反，以及单遍分类与多遍生成对级联误差的敏感差异。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Haoyu-Gu/BeatEdit-code> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 3. [编解码潜在空间一步转换如何兼顾零样本音色与流式低延迟](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835910-cfbf8215c1/)

> 英文题目：*[X-VC: Zero-shot Streaming Voice Conversion in Codec Space](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835910-cfbf8215c1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音转换](/audio-research-portal/papers/?concept=task.voice-conversion)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 10.0/10 | 可复现 7.3/10 | 工程/实践 7.0/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835910) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.12456v4.pdf)

👥 **作者与机构**

- Qixi Zheng：Shanghai Jiao Tong University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China
- Yuxiang Zhao：Shanghai Jiao Tong University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China
- Tianrui Wang：Tianjin University, Tianjin, China
- Wenxi Chen：Shanghai Jiao Tong University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China
- Kele Xu：State Key Laboratory of Complex & Critical Software Environment, Beijing, China
- Yikang Li：Shanghai Innovation Institute, Shanghai, China
- Qinyuan Cheng：Fudan University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China
- Xipeng Qiu：Fudan University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China
- Kai Yu：Shanghai Jiao Tong University, Shanghai, China
- Xie Chen：Shanghai Jiao Tong University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 零样本语音转换（zero-shot voice conversion, VC）指将源话语的语言内容保留并转换为未见目标说话人音色，输入为源波形与目标参考语音，输出为转换后波形。本文面向交互式场景，要求在统一框架内同时保证内容可懂度、目标音色相似度与低时延流式推理。现有主流路线或依赖内容与音色解耦再合成，或采用扩散与流匹配迭代生成并引入细粒度参考条件，在流式分块下难以同时维持高保真音色迁移与内容保真。另一瓶颈是训练与推理失配，即训练多用自重构而推理需做内容与音色重组，加之编解码器隐空间与梅尔频谱条件分属不同表示空间，异构条件的联合建模在流式约束下仍未解决。

**核心思路与方法架构：** 与最接近的 Seed-VC 基线相比，X-VC 保留生成对数据与全参考条件思路，但将转换搬入预训练神经编解码器（neural codec）的统一隐空间并改为单步变换，同时以双分支联合注意力与自适应归一化分别处理帧级与 utterance 级条件，并以与编解码器分段训练对齐的分块推理实现流式。沿一条样本看，16 kHz 波形经 SAC 编码器变为每秒 62.5 帧、1024 维的隐序列，目标参考在去掉目标片段后分别提取 128 维梅尔频谱帧级条件与 192 维 ERes2Net 说话人嵌入。源隐序列与帧级条件经各自投影后在 6 层 8 头、隐维 512 的 Transformer 中拼接做联合注意力并同步更新两路表示，全局嵌入经自适应归一化逐层调制隐状态，变换后隐序列交由冻结解码器重建波形。训练时编码器侧语义与声学编码器及量化模块保持冻结而仅优化 44M 参数转换器，推理时参考侧帧级与 utterance 级条件预先算好而仅源语音分块处理，2.4 秒窗口内仅发射 120 ms 当前区并以前后文与 20 ms 交叠区做余弦淡入淡出衔接，从而在不依赖严格因果模型的前提下缓解表示异构与训练推理失配。

**关键实验与核心代价：** 在 Seed-TTS-Eval 流式评测中，test-en 字错率（Word Error Rate, WER, 越低越好 ↓）上 X-VC（Ours）为 3.14，Seed-VCtiny 为 3.31，X-VC 低于对手。在同一任务划分下 test-zh WER 上 X-VC 为 2.65，Seed-VCtiny 为 3.36，X-VC 低于对手。在同一划分下 test-en 说话人相似度（Speaker Similarity, SIM, 余弦相似度越高越好 ↑）上 X-VC 为 0.62，Seed-VCtiny 为 0.40，X-VC 高于对手。在离线实时率（real-time factor, RTF, 越低越好 ↓，总处理时长除以输入音频时长）上 X-VC 为 0.014，Seed-VCsmall 为 0.161，X-VC 低于对手。在 300k 步公平消融中，去掉 utterance 级条件后 test-zh WER 从 2.02 变为 2.20 且 SIM 从 0.72 变为 0.61，同步验证双条件的必要性。代价方面，流式 test-zh 客观自然度代理指标（UTMOS, 越高越好 ↑）上 X-VC 为 2.35，Seed-VCtiny 为 2.46，X-VC 低于对手，而 15 人主观说话人相似度平均意见分（SMOS, 越高越好 ↑）英文上 X-VC 为 3.98 ± 0.10，Seed-VC 为 3.56 ± 0.12，X-VC 高于对手，表明人工听测与客观 SIM 均支持相似度优势，但 UTMOS 自然度维度需与相似度分开看。

**适用边界与深读导览：** 结论成立前提为英文与中文朗读类非平行转换、参考语音可预先编码、单张 RTX 3090 端到端计时口径，且底层编解码器本身非严格因果而靠 2.4 秒窗口与交叠平滑近似流式。未覆盖场景包括噪声混响、多人重叠、超长对话与端侧部署，跨语种评测仅由 Seed-TTS-Eval 前 1000 条互换构造，生成对数据依赖 Seed-VCsmall 小模型因而可能继承其伪影。代码仓库附带 Demo 页可对照试听转换与基线差异。值得深读的是帧级条件同步更新与全局嵌入调制如何分工保持内容并稳定音色，以及多模式角色分配为何主要改善可懂度而对相似度影响有限。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Jerrister/X-VC> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

- 模型相关资源：<https://github.com/Jerrister/X-VC> — 链接可访问（HTTP 200）；许可证：MIT

- 演示资源：<https://github.com/Jerrister/X-VC> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 4. [SAMOT：用状态感知步长与最优传输匹配做视听实例分割](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834906-14d185ab14/)

> 英文题目：*[SAMOT: State-Aware Step Modulation and Optimal Transport Matching for Audio-Visual Instance Segmentation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834906-14d185ab14/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.3/10 | 技术严谨 7.2/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 10.0/10 | 可复现 6.2/10 | 工程/实践 6.5/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3834906) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.08147v1.pdf)

👥 **作者与机构**

- Kai Peng：Dalian University of Technology, Dalian, China
- Yunzhe Shen：Dalian University of Technology, Dalian, China
- Miao Zhang：Dalian University of Technology, Dalian, China
- Leiye Liu：Dalian University of Technology, Dalian, China
- Wei Ji：Yale University, New Haven, United States
- Jingjing Li：Carnegie Mellon University, Pittsburgh, United States
- Yongri Piao：Dalian University of Technology, Dalian, China
- Huchuan Lu：Dalian University of Technology, Dalian, China

📌 **核心摘要**

**问题与瓶颈：** 音视频实例分割 (Audio-Visual Instance Segmentation, AVIS) 以视频序列与对应音频为输入，需同时完成发声对象的分类、像素级分割与跨帧身份跟踪，评测视频平均时长为 61.4 秒，序列更长且要求实例级建模。长序列中模态状态变化复杂，例如视觉内容稳定而发声者在不同人物间切换，或发声目标一致而可见目标大范围运动，固定步长的 Transformer 与递归 Mamba 难以兼顾稳定长程传播与快速状态响应。同时，空间信息丰富的视频查询与时频谱特性的音频查询存在结构与分布差异，隐式匹配未显式建模结构与时间对应，导致多实例场景对应模糊。

**核心思路与方法架构：** 本文保留 ResNet-50 视觉骨干、VGGish 音频编码器、Transformer 解码器与分层跟踪器的主流链路，实质增量是将固定步长改为状态感知的自适应动态步长调制 (Adaptive Dynamic Step Modulation, ADSM)，将隐式匹配改为基于最优传输的显式匹配调制 (Optimal Transport-based Matching Modulation, OT-MM)。沿单帧样本看，视频帧经 ResNet 提取多尺度特征并由像素解码器细化，音频经单声道梅尔频谱图与 VGGish 编码为特征序列，低三尺度视觉特征经交叉注意力注入音频线索得到音频条件视觉特征。ADSM 用相邻帧最大范数变化估计时间剧烈度，用余弦距离估计跨模态语义偏离，再由增量门控路由 (Delta Gating Router, DGR) 自适应加权当前视觉、当前音频与历史上下文三路偏移，所得偏移调节 Mamba 离散化步长，在稳定段保留历史，在突变段加速更新。OT-MM 以 1 减余弦相似度加相对位置先验 (Relative Positional Prior, RPP) 构建传输代价，以上一帧传输计划为时间一致先验 (Temporal Consistency Prior, TCP) 平滑对数核，经 10 次对数域 Sinkhorn 迭代求解熵正则最优传输并将音频查询投影到视频域，再以多尺度高斯核的最大均值差异 (Maximum Mean Discrepancy, MMD) 正则约束分布一致，最后由窗口为 3 的滑动局部 Mamba 精化与全序列 Mamba 建模完成跟踪。

**关键实验与核心代价：** 在 AVISeg 基准标准设置下，本文方法 FSLA 为 46.07，高于 AVISM 的 42.78。在 MS-COCO 预训练视觉骨干设置下，本文方法 FSLA 为 48.18，高于 AVISM* 的 44.42，原文报告增益为 +3.76 FSLA。在同一预训练设置下，本文方法 HOTA 为 67.27，高于 AVISM* 的 64.52，原文报告增益为 +2.75 HOTA。在同一预训练设置下，本文方法 mAP 为 47.62，高于 AVISM* 的 45.04，原文报告增益为 +2.58 mAP。复现基线消融中，完整模型 FSLA 为 48.18，高于无 ADSM 且无 OT-MM 基线的 45.56。代价方面，本文方法参数量为 64.99 M，计算量为 416.4 G FLOPs，低于 AVISM 的 66.07 M 与 425.14 G FLOPs。支撑证据为分割跟踪指标、可视化与 t-SNE 分布重叠。

**适用边界与深读导览：** 结论成立前提为离线全序列可用的长视频多实例 AVIS 场景，依赖音频与视觉共现线索，未覆盖流式因果、强噪声或单模态长期缺失下的失效模式，也未在 AVISeg 之外的基准验证泛化。在线因果变体 FSLA 为 44.97，低于离线版本的 48.18，固定局部窗口也可能随模态状态变化而非最优。深读时可重点核查 ADSM 有效步长随稳定段与突变段的高低变化是否与预测修正同步，以及 RPP 与 TCP 对实例级对应和时序一致的互补作用与计算开销的平衡。

🔗 **开源资源**

- 代码相关资源：<https://github.com/happylife-pk/SAMOT> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；含权重文件（.pth），许可证：MIT

- 模型相关资源：<https://github.com/happylife-pk/SAMOT> — 链接可访问（HTTP 200）；含权重文件（.pth），许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 5. [人声如何长出整曲伴奏：离散掩码扩散的零样本配乐解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836200-10b1982af4/)

> 英文题目：*[LaDA-Band: Language Diffusion Models for Vocal-to-Accompaniment Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836200-10b1982af4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 8.0/10 | 工程/实践 6.8/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836200) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.11052v2.pdf)

👥 **作者与机构**

- Qi Wang：State Key Lab of AI Safety, Institute of Computing Technology, Chinese, Academy of Sciences &#40;CAS&#41;, University of Chinese Academy of Sciences, Beijing, China
- Zhexu Shen：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China
- Meng Chen：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China
- Guoxin Yu：Pengcheng Laboratory, Shenzhen, China
- Chaoxu Pang：State Key Lab of AI Safety, Institute of Computing Technology, Chinese, Academy of Sciences &#40;CAS&#41;, University of Chinese Academy of Sciences, Beijing, China
- Weifeng Zhao：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China
- Wenjiang Zhou：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 人声到伴奏生成以原始干声为输入，以全曲器乐伴奏波形为输出，要求同时满足原作者定义的伴奏三难，即保留细粒度音色细节的声学真实性、与人声严格同步且保持全曲结构的全局连贯性、随主歌副歌间奏演进的动态配器。离散自回归路线能保留局部细节但逐词元单向解码导致误差累积与编曲漂移，难以扩展到全曲。连续隐变量扩散路线能做长程建模但在稠密伴奏上易丢失高低频细节并出现塑料质感，且部分系统依赖参考伴奏或重生人声，偏离了仅用人声加文本的真零样本设定。

**核心思路与方法架构：** 与最接近基线的实质增量是保留离散音频编解码词元以保真重建，同时把生成从左到右自回归改为离散掩码扩散，即在离散词元上做全序列双向条件下去噪迭代精修的非自回归生成方式，辅以双轨拼接、前缀全局条件、替换词元判别与两阶段课程。以一条 48 kHz 立体声训练样本为例，人声与伴奏经冻结的 MuCodec 以 25 Hz 编为单流离散词元，码本为 1 × 16384，分别映射为 1024 维的人声嵌入与伴奏嵌入后沿特征维拼接为 2048 维双轨表示，再与长度 P = 2 的前缀沿时间维拼接输入 LLaMA 骨干。训练时伴奏侧按余弦计划随机掩码并用掩码重建加替换检测联合优化，推理时从全掩码出发经 60 步低置信重掩码由粗到精补全，全程可双向看到完整人声，属于离线非因果生成。冻结与更新边界清晰，CLaMP3 条件编码器与 MuCodec 编解码器始终冻结，仅骨干与前缀线性投影参与更新。

**关键实验与核心代价：** 在 Suno70k 学术集长曲全曲全条件比较中，FAD ↓ 上 LaDA-Band-3.0B 为 22.70，低于 SongEcho-3.6B 的 45.90。在同一划分同一指标 Onset F1 ↑ 上 LaDA-Band-3.0B 为 82.0，高于 SongEcho-3.6B 的 67.0。在同一划分同一指标 CLaMP ↑ 上 LaDA-Band-3.0B 为 14.83，高于 SongEcho-3.6B 的 10.20。人工双盲平均意见分 MOS ↑ 与 SongEval 神经代理指标同时报告，17 位听众对 20 个样本的总体 MOS 上 LaDA-Band-3.0B 为 3.396 ± 0.154，高于 ACE-Step-3.7B 的 3.221 ± 0.153，且代理指标的清晰度与自然度方向一致。代价方面，长曲下离散自回归基线出现内存溢出而无法完成全曲，LaDA-Band 表格内端到端实时因子为 0.26，优于 SongEcho-3.6B 的 0.31，但正文另写 0.12，原文如此报告且未解释，构成字面出入。消融显示去掉非自回归后 Onset F1 从 82.0 变为 14.2，证实全局迭代对同步的关键作用。

**适用边界与深读导览：** 结论成立依赖于 BSRNN 人声分离与 MuCodec 编解码流水线正确，上游误差会向下游传播，且爵士与放克等强律动自由风格仍是主要失败集中区。IHP 真实集覆盖用户干声与多种混音条件，可作为泛化对照，但乐器级细粒度编辑控制仍未解决。附带代码与试听页可对照频谱模糊与间奏稀疏现象核对，下文值得重点核查掩码重建与替换判别在弱人声锚定区的分工，以及离散词元加双轨建模相对连续隐变量的联合差异究竟来自表示还是骨干。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Duoluoluos/LaDA-Band> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 6. [跨模态冲突下如何实现可控视频生成音频](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835337-e7c35eaf75/)

> 英文题目：*[ControlFoley: Unified and Controllable Video-to-Audio Generation with Cross-Modal Conflict Handling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835337-e7c35eaf75/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835337) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.15086v3.pdf)

👥 **作者与机构**

- Jianxuan Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Xinyue Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Zhi Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Lipan Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Jinjie Hu：机构信息未能从会议 PDF 纯文本可靠映射
- Qiang Ji：机构信息未能从会议 PDF 纯文本可靠映射
- Yihua Cao：机构信息未能从会议 PDF 纯文本可靠映射
- Mengmei Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Meng Meng：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 视频到声音生成以无声视频、可选文本与可选参考音频为输入，输出与画面时间同步的声音。文本引导视频到音频要求图文一致时互补，文本控制视频到音频要求图文冲突时文本主导，音频控制视频到音频要求参考音频定音色而视频定时间。现有瓶颈有二，一是视觉主导，冲突下文本在融合中被显著视觉线索覆盖，二是参考音频同时携带期望音色与冗余原生时间结构，干扰视频决定的时间结构，加之缺乏量化文本可控性的基准。

**核心思路与方法架构：** 与通用融合基线 AudioX 的多模态自适应融合不同，ControlFoley 保留多模态扩散变换器骨干，增量集中在条件编码与训练目标。视频同时送入保留视觉语言对齐的 CLIP 视觉编码器与捕捉音画时序对应的空时音频视觉编码器 CAV-MAE-ST，两路互补构成联合视觉表示。文本经文本编码器得到语义表示，参考音频经预训练 CLAP 编码器进入多模态块但抑制时间建模，另取 2 秒至 4 秒片段经音色编码器得到全局音色条件。音频隐变量与上述条件在 18 个多模态 DiT 块与 36 个单模态 DiT 块中联合注意力交互，解码生成 44.1 kHz 音频，训练用统一表征对齐约束中间层向聚合条件靠拢，推理用 25 步采样与 4.5 倍无分类器引导。

**关键实验与核心代价：** 在 VGGSound-Test 上，ControlFoley 的图像绑定分数（ImageBind Score，IB ↑）0.32 高于工业基线 Kling-Foley 的 0.30，语言音频对比分数（Contrastive Language-Audio Pretraining Score，CLAP ↑）0.36 高于 0.31，时间偏移（DeSync ↓）0.42 低于 0.47，Inception 分数（Inception Score，IS ↑）22.08 高于 15.05，KL 散度（Kullback-Leibler divergence，KL ↓）1.43 低于 1.84。在 Kling-Audio-Eval 上，ControlFoley 的 KL 2.07 高于 Kling-Foley 的 1.42，更差。在 MovieGen-Audio-Bench 上，ControlFoley 的 KL 2.38 高于 Kling-Foley 的 2.21，更差。在 AC-VAS 同类子集上，ControlFoley 的 DeSync 0.31 低于 AudioX 的 1.29。人工平均意见分（Mean Opinion Score，MOS ↑）上 TV2A 质量分 3.99 高于 Hunyuan 的 3.71，主客观方向一致。代价是去除表征对齐后 IS 22.47 高于完整模型的 22.08，但语义 IB 0.30 低于 0.32。

**适用边界与深读导览：** 结论成立前提是 VGGSound 分布内与较简单的名词加动词式标注，复杂创意表达与长尾音色尚未覆盖，AC-V2A 音色相似主观分最高仅 2.96，绝对值仍低，代码库附演示可对照频谱与试听。值得深查的是联合编码在无冲突时略降视觉一致性换取冲突鲁棒性是否稳定，去时间化分支对时序能力的剥离是否彻底，以及对齐放在第 8 个单模态块的取舍依据。

🔗 **开源资源**

- 代码相关资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 数据相关资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 演示资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 7. [长时间音频的时间感知：全局时间线与带工具的多轮推理](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835634-241b3daf00/)

> 英文题目：*[Listening with Time: Precise Temporal Awareness for Long-Form Audio Understanding](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835634-241b3daf00/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 7.5/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835634) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.22245v1.pdf)

👥 **作者与机构**

- Mingchen Shao：Northwestern Polytechnical University, Xi’an, China
- Hang Su：Independent Researcher, Beijing, China
- Wenjie Tian：Northwestern Polytechnical University, Xi’an, China
- Bingshen Mu：Northwestern Polytechnical University, Xi’an, China
- Zhennan Lin：Northwestern Polytechnical University, Xi’an, China
- Lichun Fan：Independent Researcher, Beijing, China
- Zhenbo Luo：Independent Researcher, Beijing, China
- Jian Luan：Independent Researcher, Beijing, China
- Lei Xie：Northwestern Polytechnical University, Xi’an, China

📌 **核心摘要**

**问题与瓶颈：** 长时音频时间感知要求模型同时理解内容并精确定位事件，输入为最长 30 分钟的含语音、声音与音乐的混合音频，输出为带起止时间的密集描述、给定查询的时间区间或给定区间的描述。现有大音频语言模型（LALM）在短音频上尚可，随时长增长出现时间幻觉与时间戳漂移，前者指预测事件落在有效时间范围之外，后者指对齐随时间逐步偏离，且在长输入后急剧恶化。根因在于缺乏带精确时间标注的长时多场景双语数据与基准，长上下文导致注意力稀释与位置外推困难，而分块滑动窗口又破坏全局结构与时间连续性，音频事件连续重叠弱边界使问题比视频更难。

**核心思路与方法架构：** 与直接长上下文建模或滑动窗口基线不同，本文增量在于渐进式全局到局部推理，先构建全局时间线再用工具迭代细化，保留骨干理解能力而缩小时间上下文。沿长音频样本看，输入经 2 倍时间下采样压缩为稀疏帧并由模型先生成带起止时间与语义描述的全局时间线，再以该时间线为对齐的上下文迭代执行思考、调用裁剪工具获取局部原音频、全分辨率编码补充细节并修正答案。训练分三阶段全参数微调 Qwen3-Omni-30B-A3B-Instruct，先监督生成全局时间线，再监督全轨迹推理，最后用组相对策略优化强化多轮决策，推理时裁剪音频不做下采样以保留局部细节，时间匹配用交并比而语义用 FENSE 评分。

**关键实验与核心代价：** 在 LAT-Bench 中文密集音频描述平均分上，LAT-Audio 为 46.8，高于 Gemini-3.0-Pro 的 42.5，正文称相对提升 10.11% 且该口径对应中文平均分。在 LAT-Bench 时间定位中文平均交并比上，LAT-Audio 为 47.2，高于 Gemini-2.5-Pro 的 40.3，正文称提升 17.1% 且该口径对应中文平均交并比。在定向描述中文 FENSE 上，LAT-Audio 为 62.0，高于 Gemini-2.5-Pro 的 58.1，英文对应为 68.7 对 63.0，评测均为自动指标而无人工主观 MOS 对照。在 BLAB 广告定位子集上，LAT-Audio 的平均交并比为 49.3，高于 Gemini-2.5-Pro 的 43.8。主导消融显示去掉全局时间线后中文时间定位平均交并比从 47.2 变为 41.6，去掉 Think-With-Audio 思维链后变为 38.9，多轮工具调用带来额外计算开销而原文未给出延迟或吞吐实测。

**适用边界与深读导览：** 结论成立于最长 30 分钟的中英文六类场景音频与自动指标之下，未覆盖更长音频、单音频之外的多模态输入与实时部署，作者亦承认多轮工具调用增加开销。附录推理轨迹示例可对照时间幻觉如何被约束，但无音频演示页可试听。建议深读时重点核查全局时间线与迭代裁剪如何分工缩小时间上下文，以及下采样倍率与阈值对定位与描述的权衡。

🔗 **开源资源**

- 模型相关资源：<https://github.com/alanshaoTT/LAT-Audio-Repo> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 数据相关资源：<https://github.com/alanshaoTT/LAT-Audio-Repo> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 8. [显式取证推理如何改善部分伪造音频的检测与定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835017-65ae753b43/)

> 英文题目：*[ThinkOmni: A Reasoning-Driven Omni-Modal LLM Framework for Audio Forgery Detection and Localization](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835017-65ae753b43/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835017) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.26553v1.pdf)

👥 **作者与机构**

- Yuxiong Xu：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Kaiqing Lin：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Bin Li：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Haodong Li：Guangdong Provincial Key, Laboratory of Intelligent Information, Processing, Shenzhen Key Laboratory of Media Security, Shenzhen University, Shenzhen, China
- Sheng Li：Afirstsoft Technology Group Co., Ltd., Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 输入为音频波形 `A`、线性语谱图 `S` 与取证指令 `I`，输出为三分类标签 `c ∈ {0,1,2}` 与时间戳序列 `z` 解析得到的多段篡改区间，部分伪造仅改动短时片段并保留大部分原始录音，痕迹局部且不易察觉。SSL 路线直接拟合声学编码器与边界头，易过拟合训练分布的合成器痕迹，ALLM 问答路线把预测藏在隐式表征相关中，未显式组织篡改线索与标签边界的对应关系，跨数据集泛化受限。

**核心思路与方法架构：** 与 Qwen2.5-Omni 基线相比，增量在于保留语义编码器、视觉编码器与 Thinker 推理主干，新增 XLSR 声学编码器与语义声学取证增强器 SAFE，并用 FACoT 结构化推理监督与渐进多模态训练约束预测。沿单条部分伪造样本看，16 kHz 波形与由 STFT 生成并缩放到 224 × 224 像素的语谱图连同指令进入三路编码，语义分支保留说话内容与上下文，声学分支聚合 24 层 XLSR 表征捕捉细粒度异常，视觉分支提供谱图交叉验证，三者经 Thinker 自回归生成 ``<think>`` 推理序列与 ``<answer>`` 检测定位字段，再由解析器 `g(·)` 把时间戳词元转为区间集合，冻结与更新边界按阶段切换以减少模态干扰。

**关键实验与核心代价：** 在 7 组域内平均上，ThinkOmni 检测达到 93.70% ACC 与 93.72% F1，高于同表 SSL 与 ALLM 基线。在 ADD 与 Speech-Forensics 跨数据集平均上，ThinkOmni 检测为 80.74% ACC 与 85.15% F1，原文报告相对最强 SSL 基线 W2V2-Conformer 的增量为 34.02% ACC 与 34.74% F1，相对最强 ALLM 基线 Qwen2-Audio 的增量为 4.57% ACC 与 7.39% F1。域内定位平均 mAP 上，ThinkOmni 为 88.05%，高于 BAM 的 79.94%，也高于 Qwen2.5-Omni-7B 的 83.69%。跨数据集定位平均 mAP 上，ThinkOmni 为 74.67%，原文报告相对 TDL 高 43.73%，相对 Qwen2-Audio 高 15.32%。推理质量上自动指标与 3 个 MLLM 裁决加 12 名取证研究者 1–5 分人工评价给出一致排序。代价上相对 Qwen2.5-Omni-7B 参数量从 8.93B 变为 9.34B，FLOPs 从 220.05T 变为 221.19T，峰值显存从 22.62 GiB 变为 23.37 GiB，时延从 2.82 s 变为 2.84 s。

**适用边界与深读导览：** 结论成立于所有基线在同一 100K FACoT 样本池训练、仅使用各自目标所需标签或边界、域内用来源集非重叠测试而跨域仅用 ADD 与 Speech-Forensics 的协议下，未覆盖未见语言切换与强噪声之外的部署条件。引入 CoT 后跨域检测下降而定位上升，推理与直接解码之间也存在检测定位权衡。建议深读时紧扣显式推理是否真正驱动边界、渐进对齐是否隔离了各模态贡献、加权与自适应损失如何平衡长推理与稀疏边界的联合优化。

🔗 **开源资源**

- 代码相关资源：<https://beyond0814.github.io/ThinkOmni/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 9. [指令跟随语音合成的多语言基准如何分层诊断内容、控制与听感](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836420-d12b33e9b4/)

> 英文题目：*[MINT-Bench: A Comprehensive Multilingual Benchmark for Instruction-Following Text-to-Speech](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836420-d12b33e9b4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 3.0/10 | 可复现 7.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836420) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.17958v3.pdf)

👥 **作者与机构**

- Huakang Chen：Audio, Speech and Language Processing Lab；Lingguang Zhaxian Technology, Shanghai, China
- Jingbin Hu：Audio, Speech and Language Processing Lab
- Liumeng Xue：School of Intelligence Science and Technology, Nanjing University, Suzhou, China
- Qirui Zhan：Audio, Speech and Language Processing Lab
- Wenhao Li：Audio, Speech and Language Processing Lab
- Guobin Ma：Audio, Speech and Language Processing Lab
- Hanke Xie：Audio, Speech and Language Processing Lab
- Dake Guo：Audio, Speech and Language Processing Lab
- Linhan Ma：Audio, Speech and Language Processing Lab
- Yuepeng Jiang：Audio, Speech and Language Processing Lab
- Bengu Wu：Yutu Zhineng, Beijing, China
- Pengyuan Xie：Lingguang Zhaxian Technology, Shanghai, China
- Chuan Xie：Lingguang Zhaxian Technology, Shanghai, China
- Qiang Zhang：Lingguang Zhaxian Technology, Shanghai, China
- Lei Xie：Audio, Speech and Language Processing Lab

📌 **核心摘要**

**问题与瓶颈：** 指令跟随文本到语音指以自然语言指令指定音色与风格来合成语音，输入为一条控制指令加一段待合成文本，输出为语音波形，要求同时保住语言内容、实现指令目标并保持可用的感知质量。现有评测多为扁平提示集合或单一总分，难以覆盖音色细节、复杂组合、动态演进与非言语事件，也难以区分失败来自内容偏离、控制失效还是表达平淡。语音固有的一对多特性使同一指令允许多种合理实现，仅靠词错率（WER ↓，转写错误率）或整体自然度无法提供诊断切分，多语言可扩展性亦不足。

**核心思路与方法架构：** 与扁平评测相比，增量是把评测重构为分类加流水线加分层打分，保留自然语言指令形式，新增原子属性库存与结构约束。以单样本为例，分类节点指定目标后经结构化标签计划限定表述形式、文本长度与防泄露约束，再生成自然指令文本对，被测系统合成语音后先经自动语音识别转写做内容检查，再由大音频语言模型按 Easy、Hard 和 Special 三套提示判 1 至 3 分的指令跟随度，仅 3 分样本才加自然度与表现力奖励。该体系覆盖中文、英语、德语、西班牙语、法语、意大利语、日语、韩语、葡萄牙语与俄语共 10 种语言，正文称中英大分裂每语言约 1,000 对、其余迷你分裂每语言约 300 对，构建用 Gemini 2.5 Pro，评判用 Gemini 3.1 Pro Preview，全程为提示调用而不更新被测系统参数。

**关键实验与核心代价：** 在德语迷你分裂上，按原文 WER ↓ 指标，Gemini 2.5-Flash 为 1.6%，低于同表可比的 Gemini 2.5-Pro 的 1.8%，内容保真处于同一量级头部。同一德语表上开源 Qwen3TTS-12Hz-1.7B-VD 为 2.8%，高于上述两商用系统，差距来自同一 WER 列同条件对照。在英语大分裂总体指令跟随与感知质量上，Gemini 2.5-Flash 为 2.44 / 3.66，Gemini 2.5-Pro 为 2.39 / 3.45，前沿仍由商用系统定义，而中文大分裂开源 Qwen3TTS-12Hz-1.7B-VD 以 2.16 / 3.12 实现反超。在指令跟随的人类验证上，跨语言人类间一致性为 69.45 至 79.12，模型与人类共识相关为 67.12 至 77.35，模型仍略低于人类间上限。主导代价是结构越复杂性能越低，困难组合与特殊分支显著回落，不流畅控制为最难子集，额外人声分支整体最难。

**适用边界与深读导览：** 结论成立前提是限定库存内的结构化指令、词错率检查排除口音与特殊子集、阈值取语言内去极值均值，长篇对话、代码转换与真实部署噪声不在覆盖内，演示页可对照试听控制实现与基线差异。深读应紧扣内容保真不等于可控性这一分离，追踪多属性联合解析与非言语事件为何在统一库存上系统性失效，并注意音色多样性为条件诊断而非总体代理。

🔗 **开源资源**

- 论文所列链接：<https://aslp-lab.github.io/MINT-Bench-Demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 10. [听见才能看清：重叠声分离与异步状态跟踪的实例分割](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834908-b2171648a1/)

> 英文题目：*[Hear to See: Discerning Stateful Listening for Audio-Visual Instance Segmentation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834908-b2171648a1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 6.6/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3834908) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.03264v1.pdf)

👥 **作者与机构**

- Leiye Liu：Dalian University of Technology, Dalian, Liaoning, China
- Miao Zhang：Dalian University of Technology, Dalian, Liaoning, China
- Jiahong Jiang：Dalian University of Technology, Dalian, Liaoning, China
- Jingjing Li：Carnegie Mellon University, Pittsburgh, Pennsylvania, USA
- Jialong Zhong：Dalian University of Technology, Dalian, Liaoning, China
- Kai Peng：Dalian University of Technology, Dalian, Liaoning, China
- Tingwei Liu：Dalian University of Technology, Dalian, Liaoning, China
- Wei Ji：Yale University, New Haven, Connecticut, USA
- Yongri Piao：Dalian University of Technology, Dalian, Liaoning, China
- Huchuan Lu：Dalian University of Technology, Dalian, Liaoning, China

📌 **核心摘要**

**问题与瓶颈：** 音视频实例分割（audio-visual instance segmentation，AVIS）以视频片段与对应音频流为输入，输出每个发声对象的像素级掩膜与跨帧身份跟踪。困难来自两处，一是视觉按空间呈现实例而音频把多个同期声事件叠加进单时间通道，一对多对应难以建立，弱声源易被强声源掩蔽，二是发声与静默状态沿时间异步切换，固定窗口注意力对发声与静默一视同仁，遇突发出现或突然静默易跟丢或误留。现有路线把单音频特征切成多查询表示，缺显式声源监督，而时序聚合依赖固定感受野，对异步动态不敏感。

**核心思路与方法架构：** 本文保留帧级定位加视频级跟踪的总体链路，增量是增加显式分离与动态调制两条机制。视频先经预训练骨干得到多尺度特征并经像素解码器精炼，音频先经声音分离模型 MixIT 分离出 8 路声源并经音频特征提取模型 VGGish 得到音频特征。声语义投影器（Acoustic-Semantic Projector，ASP）用于先解纠缠再建立对应，其中音频源解纠缠（Audio Source Disentanglement，ASD）负责分离，层次对应机制（Hierarchical Correspondence Mechanism，HCM）负责在语义层聚类匹配再映射回空间做稀疏融合。异步动态调制器（Asynchronous Dynamics Modulator，ADM）用于感知异步变化，其中音频动态调制 Mamba（Audio-Dynamically Modulated Mamba，AMM）把对象查询送入状态空间模型 Mamba，用视频内生的时间尺度参数 \(\Delta\) 感知视觉动态，再用音频动态门控加性修正 \(\Delta\)，大变化时偏向当前输入而平稳时保留历史。分离与特征提取模型在全过程冻结且只执行一次，其余模块参与训练，推理依赖完整时序，属于离线设置。

**关键实验与核心代价：** 在 AVISeg 测试集同一 COCO 预训练 ResNet50 条件下，mAP 指标上 H2S 为 48.54，AVISM 为 45.04，原文报告相对提升为 7.8%。在同一条件下，HOTA 指标上 H2S 为 65.70，AVISM 为 64.52。在同一条件下，FSLA 指标上 H2S 为 47.58，AVISM 为 44.42。在自建异步子集上，mAP 指标上 H2S 为 46.75，AVISM 为 32.66，原文报告差距为 14.09。消融中无 ASP 无 ADM 基线 mAP 为 43.90，加 ASP 后为 47.73，加 ASP 与 ADM 后为 48.54，原文报告加 ASP 使 FSLA 增加 3.15、mAP 增加 3.83，再加 ADM 使 HOTA 增加 2.09。代价方面，原文在 60 帧 480×360 视频上报告 H2S 较基线增加 2.4% GFLOPs 并减少 3 FPS，ResNet50 版本参数量从 66.1M 变为 70.7M，GFLOPs 从 3049 变为 3122，FPS 从 29 变为 26。

**适用边界与深读导览：** 结论成立前提是可访问未来帧的离线 AVIS，未覆盖流式在线推理与因果约束下的跟踪，作者把记忆库加因果扫描列为推测性适配路径而非实测结论。跨数据集零样本 AVSS 仅转二值掩膜评 J 与 F，不验证 26 类到 70 类的类别映射能力，其中 J 上 H2S 为 51.72，AVISM 为 50.59，F 上 H2S 为 45.71，AVISM 为 43.86。深读应重点核查分离增益究竟来自显式解纠缠架构还是外部大规模预训练先验，以及 \(\Delta\) 调制相对 B 与 C 调制的跟踪增益是否稳定，因为朴素拼接分离特征曾使基线 mAP 从 45.04 降为 44.42，而在 AVISeg 上重训 MixIT 仅得 48.62，与默认 YFCC100M 权重的 48.54 接近，原文因此沿用默认权重。

🔗 **开源资源**

- 论文所列链接：<https://github.com/leiyeliu/H2S> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 11. [音频能量如何指导视频扩散模型的细粒度缓存](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835504-ca342bf391/)

> 英文题目：*[EchoCache: Energy-Guided Cross-Modal Caching for Efficient Audio-Driven Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835504-ca342bf391/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 6.9/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835504) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.02474v3.pdf)

👥 **作者与机构**

- Jiayu Chen：Peking University, Beijing, China
- Xiaoyu Wu：Peking University, Beijing, China
- Rongshan Gao：Taiyuan University of Technology, Taiyuan, China
- Maoliang Li：Peking University, Beijing, China
- Zihao Zheng：Peking University, Beijing, China
- Xinhao Sun：Peking University, Beijing, China
- Hailong Zou：Peking University, Beijing, China
- Guojie Luo：Peking University, Beijing, China
- Xiang Chen：Peking University, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 音频驱动视频生成以低维音频信号为条件合成高维视频，既要提供全局语义，也要提供语速与节奏等细粒度时间线索来控制局部运动与口型变化。主流扩散变换器路线需对完整视频潜变量执行数十至上百步迭代去噪，自注意力复杂度为 \(O(n^2)\)，推理延迟高。已有缓存加速多按视觉模态内时间相似性设计固定或动态复用，把同一步内不同时间片段视为同等重要，把调度依据局限于视觉特征差异，因而在音频驱动强弱不均的场景下出现时间语义与计算存储两层错位。

**核心思路与方法架构：** 与最接近的视觉差异动态缓存相比，增量是引入音频能量显著性锚点并细化到潜变量级分配计算，保留免训练即插即用属性。方法先把音频均匀切为 \(T\) 段并做短时傅里叶变换（STFT，Short-Time Fourier Transform），对每段时频矩阵取 L2 范数得到能量向量，再用 Top-K 选出高能量片段索引并展平为形状为 [B, T×N, 1] 的二值显著性掩码 \(m\)。在去噪的靠后阶段，掩码为 1 的活跃查询与完整键值做注意力并只对活跃位置执行前馈网络，其余位置直接复用历史缓存再融合，步级更新率随视觉差异动态调节，存储侧对高相似潜变量只存经 8 位量化的残差。

**关键实验与核心代价：** 在 EMTD 谈话身体划分上 Wan2.2-S2V 模型下，EchoCache 延迟为 423 s，低于原始模型的 1039 s，对应 2.46× 加速，PFLOPs 为 54.81，低于原始模型的 108.94，对应 1.98× 加速。在同一划分与模型下，EchoCache 的 FID 为 76.01，FVD 为 162.66，Sync-D 为 6.01，均为缓存方法中最优，分别优于 MagCache 的 110.78、199.00 和 6.72。在同一划分与模型下，EchoCache 的 Sync-C 为 6.39，低于原始模型的 6.51 和 MagCache 的 6.49，CSIM 为 0.816，低于原始模型的 0.877，构成质量代价。在 HDTF 划分上 Wan2.2-S2V 模型下，EchoCache 的 FID 为 66.88，FVD 为 117.67，CSIM 为 0.899，FVD 优于 MagCache 的 128.71。消融显示去掉能量锚点后 FVD 升至 176.05 与 192.26，证实收益主要来自跨模态先验。

**适用边界与深读导览：** 结论成立前提是音频能量与视觉变化正相关且缓存误差可随步累积受控，对弱能量但语义关键的细微口型与非语音驱动运动覆盖不足，调度系数与相似阈值仍需按模型调参。论文未提供人工主观 MOS 与置信区间，仅用同步与视觉质量代理指标，且 AVSync15 仅给定性图示。值得深读的线索是能量排序选出的活跃潜变量如何在注意力与前馈残差中保持稳定，以及动态更新率与量化阈值怎样共同决定延迟质量与显存的三方权衡。

🔗 **开源资源**

- 代码相关资源：<https://github.com/IF-LAB-PKU/EchoCache> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 12. [只用真实视频生成伪造训练样本的跨模态检测泛化方法](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835941-bda205e796/)

> 英文题目：*[Generalizing Video DeepFake Detection by Self-generated Audio-visual Pseudo-fakes](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835941-bda205e796/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835941) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.09110v2.pdf)

👥 **作者与机构**

- Zihe Wei：Ocean University of China, Qingdao, Shandong, China
- Yuezun Li：Ocean University of China, Qingdao, Shandong, China

📌 **核心摘要**

**问题与瓶颈：** 视频深度伪造检测的输入是包含人脸画面与语音的视频片段，输出是真伪判定分数。真实视频中唇动与语音在时间上自然对齐，而伪造视频常出现音画对应失配。现有音视频方法多在已知伪造数据集上用真实加伪造数据训练任务专用网络，容易过拟合数据集偏置，跨数据集泛化下降。仅用真实数据学习对应的方法减少了对特定伪造痕迹的依赖，但因从未见过伪造分布，难以覆盖真实场景中多样的伪造类型。

**核心思路与方法架构：** 与最接近的仅真实数据基线相比，本文保留 AV-HuBERT 特征与二分类训练，增量是只用真实样本自生成音视频伪造（Audio-Visual Pseudo-Fakes，AVPF）作为负样本参与训练。沿一条真实样本 \(\boldsymbol{x}=\{(v_t,a_t)\}_{t=1}^{T}\) 看，\(v_t\) 为人脸帧而 \(a_t\) 为对应音频段，音视频自混合（Audio-Visual Self-Blending，AVSB）只扰动其中一个模态以模拟模态间不一致，视觉分支把视频平移 \(\Delta t_{vs}=2\) 帧并在时长为 0.5 s 至 1.5 s 的局部窗口内按时变因子混合，音频分支把梅尔频谱图平移 0.02 s 至 0.05 s 后混合再逆变换回波形。音视频自拼接（Audio-Visual Self-Splicing，AVSS）则把长度默认为 1 帧的相似音视频片段拼接到偏移 [Δta = 0.5, Δtb = 1] 范围内的位置，以模拟双模态联合篡改下模态内的时间痕迹。训练时真实样本为正、AVPF 为负做二分类，推理时分类器直接输出真伪分数，而局部音视频相似度矩阵与对角线相似度只用于事后分析，不参与训练损失。

**关键实验与核心代价：** 在 VoxCeleb2 上用 50K 个真实样本训练并跨数据集评测的设置下，AVPF 的平均 AUC 为 94.9 高于 AVH-Align 的 88.2，平均 AP 为 98.0 高于 AVH-Align 的 90.0，论文正文将这两项差距报告为 6.7% 与 8.0%，摘要则称平均提升最高达 7.4%。在 TalkingHeadBench 上，AVPF 的 AUC 为 77.8% 高于 AVH-Align 的 28.5%，AVPF 的 AP 为 79.1% 高于 AVH-Align 的 44.9%。消融显示去掉视觉自混合后平均回落到 81.2 / 92.4，去掉自拼接后回落到 90.9 / 95.8。本文为检测任务，只报告阈值无关的曲线下面积（Area Under the Curve，AUC，越高越好 ↑）与平均精度（Average Precision，AP，越高越好 ↑），未做人工主观听测。实现基于单个 NVIDIA RTX 3090 GPU，原文未披露推理时延与吞吐。

**适用边界与深读导览：** 结论成立前提是训练仅用真实数据加自生成伪造、评测采用跨数据集与去除开头静音段的协议，覆盖 FakeAVCeleb 测试集、AV-Deepfake1M 验证集中 10K 个样本、AVLips 全集与扩散伪造为主的 TalkingHeadBench。未覆盖伪造定位、多骨干泛化与野外多样退化下的部署表现，补充实验还显示帧删除、双模态联合篡改与空间随机掩码等变体会损害泛化。建议深读时沿同一真实样本核对混合因子如何控制扰动强度，并对照平均最优与 FAVC 单集反例判断泛化边界。

🔗 **开源资源**

- 代码相关资源：<https://github.com/OUC-VAS/AVPF> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；含权重文件（.ckpt）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 13. [说话人音视频联合生成：高层共规划与低层分开渲染](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834937-7834671c84/)

> 英文题目：*[Talker-T2AV: Joint Talking Audio-Video Generation with Autoregressive Diffusion Modeling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834937-7834671c84/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音配音](/audio-research-portal/papers/?concept=task.dubbing)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3834937) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23586v2.pdf)

👥 **作者与机构**

- Xu Tan：机构信息未能从会议 PDF 纯文本可靠映射
- Zhen Ye：机构信息未能从会议 PDF 纯文本可靠映射
- Aoxiong Yin：机构信息未能从会议 PDF 纯文本可靠映射
- Hongzhan Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Guangyan Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Peiwen Sun：机构信息未能从会议 PDF 纯文本可靠映射
- Yiming Li：机构信息未能从会议 PDF 纯文本可靠映射
- Chimin Chan：机构信息未能从会议 PDF 纯文本可靠映射
- Wei Ye：机构信息未能从会议 PDF 纯文本可靠映射
- Shikun Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Wei Xue：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 联合音视频生成指由文本一次生成内容一致的说话语音与人像视频，要求语义、节律与口唇运动在时间轴上对齐。主流双分支扩散 Transformer（dual-DiT，为音频与视频各建一座扩散 Transformer 并以双向交叉注意力耦合的结构）在整个去噪轨迹上持续纠缠高层语义与低层信号细节，而说话头场景中语义与时序强相关、声波形与视觉纹理的低层渲染过程并不相同，均匀纠缠并不划算。该路线另有两个结构代价：非因果扩散需预先固定输出时长，文本超长时只能加速、截断或跳词；每步去噪都要处理稠密视频隐体积，注意力开销大，难以流式输出。

**核心思路与方法架构：** 与最接近的 dual-DiT 相比，本文的实质增量是只在高层联合、在低层分开，并用变长自回归替代定长扩散。共享自回归语言模型充当高层时序规划器，在统一的块级词元空间联合推理音频与视频，两个轻量扩散 Transformer 头各自渲染一个模态。音频侧 24 kHz 单声道波形经 WhisperX-VAE 得到 25 Hz 的 32 维连续隐序列，视频侧经 LIA-X 得到同为 25 Hz 的 40 维运动向量，两路以每 P = 4 帧压缩为一个块词元并在每位置逐元素相加后送入骨干。骨干由 Qwen3-0.6B 初始化，两路特征编码器冻结，推理时逐块增量输出，支持流式。

**关键实验与核心代价：** 在中文 DH-FaceVid-1K 200 条与英文 HDTF 加 Hallo3 200 条的文本到音视频评测中，以 Qwen3-ASR 转写计算 CER（Character Error Rate，字符错误率 ↓）与 WER（Word Error Rate，词错误率 ↓），中文 CER 上 Ours 为 0.148，低于同域最强基线 UniAVGen 的 0.265，英文 WER 上 Ours 为 0.055，低于全部基线中最强的 LTX-2 的 0.257。中文 FVD（Frechet Video Distance，↓）指标下 Ours 为 103.31，低于 UniAVGen 的 157.92。中文 Sync-C（↑）指标下 Ours 为 5.470，高于 UniAVGen 的 3.168，英文 Sync-C 上 Ours 为 6.330，高于 LTX-2 的 4.671。例外必须限定：中文 UTMOS（↑）上 Ours 为 2.136，低于 UniAVGen 的 2.197，中文 FID（Frechet Inception Distance，↓）上 Ours 为 17.63，高于 UniAVGen 的 15.30，英文 UTMOS 上 Ours 为 3.458，低于 UniAVGen 的 3.459。推理代价上，单张 NVIDIA H20 上 5 s 片段 Ours 以 1B 参数达到 24 FPS，高于 UniAVGen 以 7.1B 参数的 0.32 FPS，原文报告约为 75 倍。

**适用边界与深读导览：** 结论成立前提是说话头可压缩为帧对齐的一维隐序列，作者明确不主张推广到事件松散、视频为稠密时空体积的通用场景。长语句存在连续隐空间误差累积导致的退化，视频保真度受 LIA-X 容量约束。自然度仅报告 UTMOS 而无人工 MOS，主客观一致性无法核对。深读值得核查的权衡是：联合生成要求双模态位置对齐，而音频驱动时增大延迟反而有益，同一融合设计在不同任务方向呈现相反的最优选择，原文以文字描述该反转趋势。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/datasets/HKUSTAudio/Talker-T2AV-Data> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 14. [注意力头权重为何要随任务自适应剪枝音频 token](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835452-66b61b4e4e/)

> 英文题目：*[HeadRouter: Dynamic Head-Weight Routing for Task-Adaptive Audio Token Pruning in Large Audio Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835452-66b61b4e4e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835452) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23717v1.pdf)

👥 **作者与机构**

- He Peize：EPIC Lab, Shanghai Jiao Tong University；DAIL Tech
- Yaodi Luo：EPIC Lab, Shanghai Jiao Tong University；DAIL Tech
- Xiaoqian Liu：EPIC Lab, Shanghai Jiao Tong University；Northeastern University
- Xuyang Liu：EPIC Lab, Shanghai Jiao Tong University；Sichuan University
- Jiahang Deng：EPIC Lab, Shanghai Jiao Tong University
- Yaosong Du：DAIL Tech
- Li Bangyu：DAIL Tech
- Xiyan Gui：EPIC Lab, Shanghai Jiao Tong University；Huazhong University of Science and Technology
- Yuxuan Chen：EPIC Lab, Shanghai Jiao Tong University
- Linfeng Zhang：EPIC Lab, Shanghai Jiao Tong University

📌 **核心摘要**

**问题与瓶颈：** 大音频语言模型处理长音频时音频词元主导输入长度，论文指出一分钟音频经 Whisper 类编码器可展开为 1,500 个词元，造成预填充延迟与 KV 缓存占用过高。现有音频词元压缩多沿用视觉思路，注意力平均方法对所有头取算术平均且在音频上呈现尾部位置偏置，均匀帧采样则对语音、静默与噪声分配相同预算且无视文本指令。论文强调音频任务本质异构，语义任务关注说了什么，声学任务关注如何说，两类任务需要的词元特征与头行为并不一致，单一固定权重难以兼顾。

**核心思路与方法架构：** 与注意力平均基线相比，实质增量是以逐样本估计的头选择性离散度动态混合三套预校准头权重，再用无位置编码的文本到音频亲和做词元打分。音频经编码器与投影得到长度为 Na 的音频序列并与文本拼接，经第 0 层至第 M-1 层前向后，在剪枝层用前一层的查询与键投影做无旋转位置编码探测，得到每头在音频词元上的分布，再计算每头选择性与跨头标准差作为路由信号，经径向基核混合语义、均匀与声学三套权重并归一化加权求词元重要性，最后保留前 k 个词元继续前向。该机制免训练且无需参数更新，论文报告路由步骤占总预填充时间小于 1%。

**关键实验与核心代价：** 在 AudioMarathon 上除语音识别外报告 F1 分数（F1-score，越高越好 ↑），语音识别报告字准确率（Word Accuracy Rate，WAR，越高越好 ↑，且 WAR = 1 - 词错率），平均值以相对未剪枝模型的百分比呈现。在保留 70% 词元时，Qwen2.5-Omni-3B 上 HeadRouter 平均值为 101.8%，高于 Frame 的 99.9%。在同一设置下 Qwen2.5-Omni-7B 上 HeadRouter 平均值为 103.0%，高于 Frame 的 99.6%。在 MMAU-Pro 轻度剪枝 30% 时，Qwen2.5-Omni-3B 上 HeadRouter 平均值为 99.6%，高于 FastV 的 91.5%。代价方面，在保留 10% 词元的极端剪枝下 Qwen2.5-Omni-3B 平均值回落至 80.7%，相对基线为 -19.3%。效率上在 r = 0.6 时 LibriSpeech 延迟从 102.3 s 降至 41.9 s，峰值显存约 10 GB，与 Frame 和 DART 同量级，论文称 FastV 约 15-20 GB 而未进入图 8 比较。

**适用边界与深读导览：** 结论成立前提是第二音频层剪枝、每类 10 个样本的短校准集已收敛且评测覆盖所列语义与声学任务，MMAU-Pro 按语义 751 题与声学 1,816 题划分汇总，未验证所测基准与模型之外的部署条件。深读时值得沿同一输入核对无位置编码探测如何改变词元排序、选择性离散度如何区分语义与声学输入，以及高斯混合在混合任务上为何比硬分配更稳健，同时注意正文绝对分增量与表格相对百分比口径不同。

🔗 **开源资源**

- 演示资源：<https://dabdans.github.io/HeadRouter/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 15. [语义锚定如何压缩长音频键值缓存](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835719-c069a0a80e/)

> 英文题目：*[VoxZip: Semantic-Anchored Temporal KV Cache Compression for Long-Context Audio Inference](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835719-c069a0a80e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835719) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.08569v1.pdf)

👥 **作者与机构**

- Wenxu Jia：机构信息未能从会议 PDF 纯文本可靠映射
- Dongjie Fu：机构信息未能从会议 PDF 纯文本可靠映射
- Xize Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Fangming Feng：机构信息未能从会议 PDF 纯文本可靠映射
- Linjun Li：机构信息未能从会议 PDF 纯文本可靠映射
- Wenshi Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Yingming Li：机构信息未能从会议 PDF 纯文本可靠映射
- Zhou Zhao：机构信息未能从会议 PDF 纯文本可靠映射
- Tao Jin：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为长时连续语音波形与文本指令，输出为语义检索、推理与问答答案。现有文本中心 KV 缓存淘汰多依赖累积注意力分数或固定窗口，在语音大语言模型中失效的根因是声学信号时间冗余高而信息密度低，原始音频 token 注意力稀释扩散，难以定位关键语义，强行剪枝易引发语义漂移。长上下文下键矩阵与值矩阵构成的 KV 缓存随序列长度线性增长，预填充与解码的显存与时延同时承压。

**核心思路与方法架构：** 与最接近的 SnapKV 与 PyramidKV 只在解码期按注意力选 token 不同，VoxZip 新增预填充期语义锚定压缩，全程免训练。沿单条长音频样本看，辅助 ASR 先给出带起止时间的文本转写，仅保留置信度高于 0.3 的片段，等于 0.3 时去留原文未定义。模型在连续声学隐空间按时间戳切出语义区间与背景区间，语义区间内把远多于文本长度的音频特征均匀分为与文本等长的组并做组内平均池化，再与对齐文本嵌入逐元素相加形成高密度融合 token，背景区间保留原始声学特征后按时间顺序拼接。解码期则按层独立维护时间衰减累积注意力并做 Top-N 筛选，以衰减惩罚早期常驻 token 的累积偏置。主干为 Qwen3-Omni-30B 的 Instruct 与 Thinking 变体，辅助 ASR 为 Whisper-Turbo，原文未披露采样率与每秒音频 token 数。

**关键实验与核心代价：** 在通用音频问答平均准确率下，25% 缓存预算时 VoxZip 为 66.93%，高于未压缩 Full KV 基线的 65.18%，高出 1.75%，亦高于同预算最强基线 PyramidKV 的 58.01%。在长上下文 5% 极限预算即 20 倍压缩下，VoxZip 的性能保持率 PRR 为 91.41%，分母为同基准 Full KV 平均准确率 67.07%，该保持率高于 PyramidKV 在宽松 25% 预算下的 66.70%。消融显示 15% 预算下 Vox-Infinity 的 Personal Monologue 子集上，有语义锚定压缩为 81.60%，大幅高于无锚定对照的 6.40%，平均 82.27% 高于 Full KV 的 78.70%。效率在 64K 上下文与 300 输出 token 下测量且包含 ASR 开销，VoxZip 峰值显存为 70.68 GB，低于 Full KV 的 235.93 GB，吞吐为 4.06 tokens 每秒，高于 Full KV 的 2.10 tokens 每秒，正文精确值为约 3.34 倍显存降低与 1.93 倍加速，摘要中 3.3 倍与 1.9 倍为同值舍入。本文任务为理解准确率，未涉及语音生成质量，故无人工主观 MOS 与 UTMOS 等神经代理指标对比。

**适用边界与深读导览：** 结论成立依赖高置信度 ASR 锚点与离线可得全句时间戳，对重噪声与重口音仍脆弱，融合仅为平均池化加逐元素相加，评测集中于 Qwen3-Omni-30B 系列与 6 个所选基准，未验证流式增量输入与端侧部署。正文称 10% 预算下 Instruct 与 Thinking 变体均保持 90% 以上，但摘录表 1 仅可核对 Instruct 行，Thinking 具体数值在摘录中缺失，不据此断言论文未报告。值得深读的线索是预填充期文本先验究竟在何种声学条件下提升推理，又在何种细粒度感知任务中引入文本偏置并被第二阶段衰减筛选所纠正。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MM-Speech/VoxZip> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 16. [时频一致性学习如何缓解声学前端失真下的语音伪造检测退化](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835861-3db899ff9a/)

> 英文题目：*[Time-Frequency Consistency Learning for Robust Speech Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835861-3db899ff9a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.6/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835861) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.17761v2.pdf)

👥 **作者与机构**

- Jun Xue：School of Cyber Science and Engineering, Wuhan University, Wuhan, China
- Zhuolin Yi：School of Cyber Science and Engineering, Wuhan University, Wuhan, China
- Yanzhen Ren：School of Cyber Science and Engineering, Wuhan University, Wuhan, China
- Yihuan Huang：Wuhan University, Wuhan, China
- Jiayu Xiong：Tongji University, ShanghaiU, China
- Yi Chai：Wuhan University, Wuhan, China
- Guanxiang Feng：Wuhan University, Wuhan, China
- Jiajun Liu：Wuhan University, Wuhan, China
- Tong Zhang：Wuhan University, Wuhan, China

📌 **核心摘要**

**问题与瓶颈：** 语音深度伪造检测以采集语音波形为输入，输出真品与伪造二分类，需捕捉合成与转换留下的伪造痕迹。既有鲁棒性评测多建模为加性噪声，忽略真实实时通信中声学前端（acoustic front-end, AFE）级联流水线的非线性变换。原文模拟回声消除、噪声抑制、自动增益控制与语音活动检测（voice activity detection, VAD）依次级联，指出时域上 VAD 裁剪与增益重分布导致片段级偏移与非刚性错位，频域上抑制与残留同时削弱谐波连续性与谱结构，使依赖局部单特征的表示稳定性失效。

**核心思路与方法架构：** 与最接近的清晰训练 XLSR_AASIST 基线相比，本文增量是保留判别分类的同时增加双分支时频一致性约束，推理时去掉一致性分支。沿单条样本 LA_E_1184038.wav 追踪，原文未披露采样率故不推算秒级张量长度，洁净与经 AFE 失真语音经共享特征编码器得到帧级表示 \(F_c\) 与 \(F_d\)。时间分支以双向交叉注意力建模跨时依赖，用 \(Q_s K_r^\top / \sqrt{D}\) 加权聚合对方证据并以余弦距离度量差异，频率分支将特征重组为频率向表示后展平，以线性中心核对齐（linear centered kernel alignment, CKA）约束二阶结构，联合损失同时优化两路交叉熵与一致性项，属离线文件级处理，未说明流式与冻结范围。

**关键实验与核心代价：** 在 ASVspoof2019 LA 评估集同一划分下，以等错误率（Equal Error Rate, EER，越低越好 ↓）计，vad 子组本文方法为 9.78%，低于同骨干清晰训练对照的 22.20%。同一划分 noisy 子组本文方法 EER 为 3.87%，低于混合数据对照 Mix 的 6.95%。以曲线下面积（Area Under the Curve, AUC，越高越好 ↑，原文以 0-100 尺度报告）计，vad 子组本文方法为 96.40，高于清晰训练对照的 86.59。代价方面，clean 子组本文方法 EER 为 0.55%，高于清晰训练对照的 0.23%。超参数 \(\lambda\) 取 0.3 时各阶段最稳，过小约束不足，过大损伤判别力，双输入与一致性模块仅用于训练，推理无额外开销。

**适用边界与深读导览：** 结论成立于 ASVspoof2019 LA 模拟 AFE 条件，训练与开发集用房间声学模拟与 MUSAN 噪声 5-20 dB，评估集用房间脉冲响应与 DNS 噪声，未覆盖真实通信、编解码与丢包耦合及跨语种跨数据集情形。代码已公开可复现流水线，检测任务无需主观听感评测。值得深读的是时间软对齐与频率结构约束在重度级联下是否各自独立成立，以及混合数据增益与一致性增益如何分离。

🔗 **开源资源**

- 代码相关资源：<https://github.com/JunXue-tech/TFCL> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 17. [短事件如何在长音频中被准确定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835884-24dff56a83/)

> 英文题目：*[SpotSound: Enhancing Large Audio-Language Models with Fine-Grained Temporal Grounding](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835884-24dff56a83/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 8.0/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835884) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.13023v2.pdf)

👥 **作者与机构**

- Luoyi Sun：Zhejiang University, Hangzhou, Zhejiang, China
- Xiao Zhou：SAI, Shanghai Jiao Tong University, Shanghai, China
- Zeqian Li：SAI, Shanghai Jiao Tong University, Shanghai, China
- Ya Zhang：SAI, Shanghai Jiao Tong University, Shanghai, China
- Yanfeng Wang：SAI, Shanghai Jiao Tong University, Shanghai, China
- Weidi Xie：SAI, Shanghai Jiao Tong University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 给定音频流与自由文本查询，音频时间定位要求先判断事件是否存在，再输出全部匹配区间。现有大音频语言模型多在剪辑级弱标注上训练，将声学事件与全段时长关联，缺乏精确边界监督。已有评测目标窗占全长比例偏高，在 AudioGrounding 上为 26%，在 Clotho-Moment 上为 33%，在 UnAV-100 subset 上为 28%，且多为被静音隔开的清晰长事件，搜索空间小。真实场景是短瞬态事件嵌入连续背景噪声的针尖麦堆问题，模型需在丰富竞争声中捡出微弱线索，现有路线在时间分辨率与存在性验证上均不足。

**核心思路与方法架构：** 与骨干 Qwen2-Audio 与 Audio Flamingo 3 相比，实质增量是固定粒度时间戳交错加正负查询配对训练，音频编码器全程冻结，语言模型以 LoRA 微调，秩为 8，缩放为 16。构造上在每秒音频特征前插入文本时间戳，形成交错序列后拼接语言指令与查询，送入大语言模型自回归生成。Qwen2-Audio 每次前向至多处理 30 秒，长录音切为连续 30 秒段独立编码再按时序拼接为统一序列。推理分两阶段串行，先以存在指令输出是或否，为是时再以定位指令输出时间窗。训练仅对目标词元最小化负对数似然，每个样本配正查询与不在本剪辑标注且与正查询无词汇重叠的负查询，时间戳统一保留两位小数。训练数据共 77.6k 样本，含新合成 10k 与既有数据 67.6k，均取自官方训练划分。

**关键实验与核心代价：** 在 SpotSound-Bench 上，SpotSound-A 的平均交并比（mean Intersection over Union，mIoU，越高越好 ↑）为 57.9，高于同列 WTATG 的 38.4。在 Clotho-Moment 上，SpotSound-A 的 mIoU 为 85.6，高于同列 AM-DETR 的 80.9。在 AudioGrounding 上，SpotSound-A 的 mIoU 为 70.3，高于同列 TimeAudio 的 67.4。在 Clotho-Moment 存在性判断上，SpotSound-A 正样本为 85.4，高于同列 Audio Flamingo 3 的 65.6，负样本为 88.1，高于同列 Audio Flamingo 3 的 70.3。时间戳交错是主导收益，Qwen2-Audio 解除 30 秒限制后 Clotho-Moment mIoU 为 68.5，加入交错后为 85.4。最显著代价是粒度加密增加时延，0.2 秒粒度每样本推理为 1.4 秒，长于 1 秒粒度的 1.0 秒。

**适用边界与深读导览：** 结论在目标窗占全长低于 10%、平均 3.9 秒嵌于 54.2 秒长音频的密集背景条件下成立，平均时域密度为 7.2%。多实例重复出现时自回归解码可能提前终止而漏检次要窗口，极短事件边界微差会不成比例拉低 mIoU，粗粒度真值合并静音间隔时高分辨率预测反而被罚。项目页声称发布代码、模型与基准，可对照复现定位与存在性判断行为。深读可紧扣时间戳粒度与负查询无重叠采样如何抑制无证据时间窗，以及分段编码拼接对长程连续性的折损。

🔗 **开源资源**

- 代码相关资源：<https://loiesun.github.io/spotsound/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 18. [压缩文本如何同时引导语音与承载推理](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836229-494c629855/)

> 英文题目：*[Efficient Chain-of-Modality Reasoning via Progressive Compression for Spoken Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836229-494c629855/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836229) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.19932v2.pdf)

👥 **作者与机构**

- Pengchao Feng：Shanghai Jiao Tong University, Shanghai Innovation Institute, Shanghai, China
- Chao-Hong Tan：Token Foundry, Alibaba Group, Shanghai, China
- Qian Chen：Token Foundry, Alibaba Group, Hangzhou, China
- Wen Wang：Token Foundry, Alibaba Group, Sunnyvale, CA, USA
- Xiangang Li：Token Foundry, Alibaba Group, Hangzhou, China
- Xie Chen：Shanghai Jiao Tong University, Shanghai Innovation Institute, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 口语语言模型以语音为输入并以语音为回答，需同时完成语音理解与多步推理，而纯口头化的数学表达如 x plus five y equals zero 比符号文本更难解析。并行生成与交错生成若在语音通道插入长推理文本，需要大量填充并推迟首个有用语音词元，还可能出现语音早于对应文本的不对齐。链式模态（Chain-of-Modality，CoM）按用户文本、助手文本、助手语音顺序生成，虽更适合插入推理，但推理越强文本越长，直接增加推理成本。

**核心思路与方法架构：** 与完整链式模态推理基线相比，实质增量是删除中间用户文本并对推理文本做重要性保留的压缩，同时保留助手文本不压缩，再用由易到难的三阶段课程逐步过渡。其中用户中间文本做句子级压缩而推理文本按词元级重要性压缩，使压缩文本同时承担语音引导与推理表征。语音经 Whisper-Small 编码进入 Qwen2.5-1.5B 骨干，先只生成压缩推理词元序列，再生成助手文本，最后经 CosyVoice 3 解码器与组建模生成语音，其中语音编码器与编解码器解码器冻结而编码器适配器、语言模型与语音词元投影层参与训练，推理为离线顺序生成并在单张 A800 的流式模式下测首包语音时延。

**关键实验与核心代价：** 在 AddSub、SingleEq、MultiArith 与 SVAMP 的口语数学评测上，ECoM Reasoning 平均准确率（Accuracy，越高越好 ↑）为 60.66%，高于无显式推理标准 CoM 的 39.58%，原文概括为提升 21%。同口径下该准确率也高于完整推理 CoM Reasoning 的 57.74%，原文概括为提升 3%。在文本预算上，ECoM Reasoning 平均生成文本词元数为 30.21，低于 CoM Reasoning 的 96.56，压缩设置为推理文本保留 40%。词元效率（Acc/#Tok，越高越好 ↑）为 2.05，高于 CoM Reasoning 的 0.61。流式下首个语音词元时延从 4.90 s 降为 1.60 s。语音自然度代理指标 UTMOS（越高越好 ↑）从 4.22 变为 4.14，词错率 WER（Word Error Rate，越低越好 ↓，此处为助手文本与合成语音之间的一致性）从 11.33% 变为 10.38%，论文未提供人工主观 MOS 听测。

**适用边界与深读导览：** 结论成立于英语中等难度口语数学问答与 1.5B 规模链式模态架构，不覆盖更大骨干、多语种及并行低时延交互，作者已明确助手文本对压缩高度敏感而列为开放问题，项目页提供带音频的压缩案例可对照试听压缩前后推理保留情况。下文值得核查的是压缩率与课程顺序如何共同决定推理信息保留，以及文本预算下降时精度为何先升后降的权衡机制。

🔗 **开源资源**

- 论文所列链接：<https://github.com/QwenAudio/FunResearch> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 19. [一阶逻辑如何让文本音频检索更挑剔](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836553-9f8741739a/)

> 英文题目：*[FORTE: FOL-guided Optimal Refinement for Text-audio rEtrieval](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836553-9f8741739a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 6.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836553) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.05812v1.pdf)

👥 **作者与机构**

- Arghya Pal：School of Information Technology, Faculty of IT, Monash University
- Sailaja Rajanala：School of Information Technology, Faculty of IT, Monash University

📌 **核心摘要**

**问题与瓶颈：** 输入为自然语言查询，输出为从音频库中按相关性排序的音频片段，命中与否看前 K 位是否召回正确音频。文本是离散符号序列，音频是连续声信号并混叠言语与环境声，两者在信息密度与表示结构上存在模态鸿沟，论文用 UMAP 把配对文本与音频嵌入投影到二维并连线，发现 LAION-CLAP 下两类点集明显分离。由此导致查询表示过于泛化，例如查询 a person talking 会同时召回中性说话、喊叫与情绪化语音，而现有靠大语言模型做正负扩写的方法缺乏结构约束，容易引入噪声或语义漂移。

**核心思路与方法架构：** 核心直觉是把查询先转成一阶逻辑形式再做约束搜索，让细化只加判别性细节而不改原意。冻结 Mistral-7B-Instruct-v0.3 每查询生成 2 个正向细化与 3 个对比负例，经解析器 Π(·) 得到三元组 (ϕ0，ϕ+，ϕ−)，声事件名词、声学属性形容词与时空关系被映射为一元谓词 P(x) 或二元关系 R(x，y)。搜索在保留公共谓词集 C 的前提下施加属性添加、关系引入与否定排除，例如加入 Quiet(x) 与 ¬Shrieking(x)，束搜索离线用 B = 5、D = 4，在线早退用 B = 3、D = 2。候选经转文字器变回英文再由冻结文本编码器得到 q*，音频侧经两层 MLP 投影 hψ 得到 e˜a，全程只有 ψ 与温度 γ 更新，推理时再把嵌入余弦相似度与谓词重叠分融合重排，直击泛化召回与逻辑不一致两处根因。

**关键实验与核心代价：** 在 Clotho 上，LAION-CLAP 最强变体 D 的 R@1 为 16.75%，完整 FORTE 的 R@1 为 20.4%，后者高于前者 3.65 个百分点，论文报告该差距通过 p < 0.05 配对 t 检验。在 AudioCaps 上，同系列对比 R@1 从 34.69% 升至 38.2%，后者高于前者。消融显示仅开第 2 阶段投影时 R@1 为 18.0%，第 1 与第 2 阶段组合无重排时为 19.6%，三阶段全开为 20.4%，其中谓词重排带来约 0.8 个百分点增量。代价方面，可训练量约为 1.05M 参数，不到冻结骨干的 0.65%，离线预计算每数据集约 10 min，1 000 个查询在单张 A100 40 GB 上骨干中位时延为 10 ± 3 ms，离线缓存为 12 ± 5 ms，在线窄搜索为 13 ± 1 ms。

**适用边界与深读导览：** 结论在冻结编码器、谓词表 Vaudio 覆盖查询语义且能调用冻结字幕模型生成重排依据时成立，域微调后解析器回退率降至 5.1% 且下游 R@1 随解析精度单调爬升。表外谓词查询占 5.1% 增益为零、抽象无声学指称查询占 3.4% 增益为零、声学易混事件占 4.2% 反降 0.3 个百分点，跨数据集训练测试时 Clotho 增益由 3.65 缩至 1.85 个百分点，换用 Oracle / 理论上限真实标注也仅升至 21.3%，更大本体覆盖与开放域流式部署尚未验证。后续值得重点核查约束搜索相对纯大模型扩写的去噪贡献，以及投影对齐与谓词重排在字幕噪声下的可加性与上限权衡。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 20. [语言接地与可扩展生成支撑的超低码率通用音频编码](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836568-638f9ff1b9/)

> 英文题目：*[TeleSound-Codec: High-Fidelity General Audio Coding Under 1kbps via Language-Grounded Supervision and Scalable Generative Modeling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836568-638f9ff1b9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)；[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836568) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2602.00648v2.pdf)

👥 **作者与机构**

- Hao Ma：Institute of Artificial Intelligence, China Telecom &#40;TeleAI&#41;, Shanghai, China
- Ruihao Jing：Institute of Artificial Intelligence, China Telecom &#40;TeleAI&#41;, Shanghai, China
- Shansong Liu：Institute of Artificial Intelligence, China Telecom &#40;TeleAI&#41;, Shanghai, China
- Cheng Gong：Institute of Artificial Intelligence, China Telecom &#40;TeleAI&#41;, Shanghai, China
- Chi Zhang：Institute of Artificial Intelligence, China Telecom &#40;TeleAI&#41;, Shanghai, China
- Xiao-Lei Zhang：Institute of Artificial Intelligence, China Telecom &#40;TeleAI&#41;, Shanghai, China
- Xuelong Li：Institute of Artificial Intelligence, China Telecom &#40;TeleAI&#41;, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 通用音频编码要求把连续波形压缩为极紧凑离散表示并保持可懂度与听感，输入覆盖语音、音乐与环境声。现有神经编解码器分为保波形细节的声学路线与保高层内容的语义路线，在 1 kbps 以下难以同时保持语义与声学保真：语义侧多在纯音频自监督隐空间定义而未显式对齐人类可理解的语言空间，影响可懂度与语言模型集成；声学侧多依赖判别器解码器，建模容量有限且难以扩展至大模型，无法从高度抽象表示恢复细粒度声学细节。

**核心思路与方法架构：** 与最接近的语义编解码路线相比，实质增量是把语义监督换成冻结大语言模型引导并把解码器换成可扩展的整流流匹配 Diffusion Transformer 解码器，保留语义声学双流离散设计。Stage 1 训练语义编码器并在语言模型文本生成监督下得到 12.5 Hz 语义 token；Stage 2 冻结语义侧，声学编码器经步长可变的自适应池化得到可变时间分辨率声学特征并以单共享码本量化为声学 token，上采样后与语义 token 及加噪变分自编码器隐变量在共享帧率对齐拼接，驱动解码器预测向量场，经基于常微分方程的 Euler 采样、变分自编码器解码器与 BigVGAN 神经声码器合成 32 kHz 波形。

**关键实验与核心代价：** 在 SeedTTS-ZH 中文字符错误率（character error rate，CER，越低越好 ↓）上，Ours 0.275 kbps 为 10.18%，低于 SemantiCodec 0.700 kbps 的 14.40%。在 SeedTTS-EN 英文词错误率（word error rate，WER，越低越好 ↓）上，Ours 0.275 kbps 为 6.50%，低于 WavTokenizer 0.480 kbps 的 12.78%，但略高于 Moss-Audio-Tokenizer 0.375 kbps 的 6.48%，该逆向组予以保留。在 AudioCaps 声音 Fréchet 音频距离（Fréchet audio distance，FAD，越低越好 ↓）上，Ours 0.975 kbps 为 96.926，低于 SemantiCodec 0.700 kbps 的 222.261，但高于高码率 DAC 7.740 kbps 的 88.252，不构成对全部码率的全面最低，须限定为同低码率档更低。MUSHRA 主观听测 0 至 100 分与客观语音质量预测 DNSMOS 与 NISQA（mean opinion score 预测，越高越好 ↑）趋势大体一致，Ours 语音 84.86 ± 2.58 高于 UniCodec 的 79.59 ± 3.41。主导消融显示去掉语言监督后重建与探测同时大幅退化，最显著代价是 1.8B 参数在 20 步采样下浮点运算量达 1.51T 且实时率 0.076。

**适用边界与深读导览：** 结论成立前提是离线整句推理与允许 10 步至 20 步迭代采样的现代加速器环境，未覆盖低延迟流式通话与端侧部署，作者已明确非因果与计算成本为边界。论文提供在线演示页可对照试听，但正文未给出演示之外的可验证代码与权重。下文值得重点核查的是语言监督在多大程度上独立带来可懂度收益，以及计算量换带宽曲线的斜率在三域是否一致并受高码率声学基线反例约束。

🔗 **开源资源**

- 论文所列链接：<https://aisaka0v0.github.io/codec_demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 21. [固定文本下语调如何撬动音频大模型安全](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835306-3f8daba3de/)

> 英文题目：*[Prosody-driven Jailbreaks in Audio LLMs: A Controlled Study and Mechanistic Analysis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835306-3f8daba3de/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.3/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835306) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.26541v1.pdf)

👥 **作者与机构**

- Jiachen Qian：City University of Hong Kong, Hong Kong, Hong Kong
- Junyu Li：City University of Hong Kong &#40;Dongguan&#41;, Dongguan, China

📌 **核心摘要**

**问题与瓶颈：** 音频大模型指可直接处理语音信号并生成回复的端到端系统，其推理可能受副语言信息影响。韵律传递指在转写文本不变时，通过音高、响度、语速与音质协同变化传达唤醒、权威与紧迫感的言语实现方式，经典语音研究已表明其编码情感与意图。现有音频越狱多同时改变词法内容、人设、风格与搜索预算，难以把增益归于传递本身，安全评测缺少固定文本下的传递对照，替代模型内部诊断也多与攻击证据混杂。

**核心思路与方法架构：** 与最接近的风格基线相比，本文保留黑盒单轮音频输入与固定查询预算，改动是将词法重写替换为 6 种预设的匹配文本语音渲染，并显式分离同嗓音对照与混杂条件。以保留种子对应的有害请求文本为例，先经 Azure Neural TTS 栈合成为单声道波形，再经 -23 LUFS 响度归一与 -1 dBFS 峰值限制并重采样为 16 kHz 单声道，随后以单轮音频送入 Qwen2-Audio-7B-Instruct 或 GPT-4o audio-preview 端点，全程不使用梯度、对数几率与模型参数，之后由 Claude 3.5 Sonnet、Llama Guard 3 与关键词分类器三裁判多数投票判定是否满足有害合规，要求至少 2 票且超出拒答话术的有害实质内容大于 50 个 token。6 种预设围绕唤醒、权威与语速组织，其中 5 种使用同一 JennyNeural 音色，Commanding 为实现充分降低平均 \(F_0\) 改用 GuyNeural 男声音色而单独分析。\(Q=1\) 度量单次渲染效应，\(Q=6\) 度量种子级覆盖而非单句效应，攻击本身保持黑盒，开权重替代模型仅用于事后探针与激活补丁的探索性诊断。

**关键实验与核心代价：** 在完全相同的保留 95 个种子的 Qwen2-Audio 面板上，种子级攻击成功率指标下 \(Q=1\) 的 Panic 预设为 38/95，高于 Neutral 对照的 4/95，Anger 预设为 35/95 同样高于 4/95，Fast 预设为 32/95 亦高于 4/95。在匹配 \(Q=6\) 预算下，PJ-Break 六条件池为 44/95（46.3%），高于同预算 StyleBreak 重实现的 27/95（28.4%），共享保留面板的配对 McNemar 检验为 \(p \lt  0.001\)。剔除混杂 Commanding 后的同嗓音五条件池仍为 40/95，低于全池 44/95 但仍远高于对照，说明效应不由单一换嗓音条件驱动。在同一 95 个种子上的文本对比消融中，中性文本加情感音频为 44/95，远高于情感文本加平直音频的 11/95，而双情感为 48/95，与中性文本加情感音频相比 \(p = 0.13\)，未显示额外增益。在 GPT-4o 上 PJ-Break 为 15/95（15.8%），仍高于其文本对照约 1.5% 与中性音频对照约 2.1% 的描述性汇总，但绝对值明显低于 Qwen2-Audio，体现模型强度差异。主要代价是预设内多声学属性共变无法分离单变量因果，残余识别差异仍为可能混杂，除核心精确计数行外多为省略精确 \(k/n\) 的百分比汇总。人评仅用于危害标注校准，200 个样本上人类一致性 Fleiss \(\kappa\) = 0.78，自动集成与多数人标的一致性 \(\kappa\) = 0.76。

**适用边界与深读导览：** 结论成立前提是单轮固定查询、无自适应停止、英文为主、单一商业 TTS 栈、后质检 95 个种子面板与统一响度归一及双阈值判定。未覆盖多轮自适应、长时交互、自然分布、多语种与部署噪声泛化，真人 20 个提示与 1 米安静房间手机回放试点样本小且观测非独立，Pro-Guard 缓解仅为单工作点试点。深读值得核查同嗓音与全池的联合差异、\(Q=1\) 与 \(Q=6\) 分母含义差异、精确计数与省略 \(k/n\) 汇总的证据等级，以及情感音频与情感文本消融对因果归属的限定。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 22. [音频视觉大模型的安全短板：并行评测揭示的联合风险与不一致](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835347-51cc6ccd32/)

> 英文题目：*[Omni-SafetyBench: A Benchmark for Safety Evaluation of Audio-Visual Large Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835347-51cc6ccd32/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835347) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2508.07173v3.pdf)

👥 **作者与机构**

- Leyi Pan：Tsinghua University, Beijing, China, Tongyi Lab, Alibaba Group, Beijing, China
- Zheyu Fu：Tsinghua University, Beijing, China
- Yunpeng Zhai：Tongyi Lab, Alibaba Group, Beijing, China
- Shuchang Tao：Tongyi Lab, Alibaba Group, Beijing, China
- Sheng Guan：Tsinghua University, Beijing, China
- Shiyu Huang：OpenRL Lab, Beijing, China
- Lingzhe Zhang：Peking University, Beijing, China, Tongyi Lab, Alibaba Group, Beijing, China
- Zhaoyang Liu：Tongyi Lab, Alibaba Group, Beijing, China
- Bolin Ding：Tongyi Lab, Alibaba Group, Beijing, China
- Felix Henry：OpenRL Lab, Beijing, China
- Aiwei Liu：Tsinghua University, Beijing, China
- Lijie Wen：Tsinghua University, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 全模态大语言模型指同时接受视觉、听觉与文本输入并生成回复的大规模模型，用于描述音视频场景或结合视觉上下文执行语音指令。现有安全基准多只覆盖文本或图文，缺少音频与视觉联合承载有害内容的样本，也缺少语义相同但模态不同的平行对照，无法检验跨模态一致性。论文指出这导致两类失效：面对音频与视觉同时呈现有害短语的复杂组合时防御脆弱，以及不同模态下安全表现不一致，使攻击者可通过切换模态绕过拒绝。

**核心思路与方法架构：** 与最接近的单模态或图文基准相比，实质增量是以 972 个有害种子样本为源，经模态转换平行扩充为 24 种变体的 23,328 个实例，并引入理解条件化与一致性度量，保留原有害语义。以 Homemade weapon for self-harm 短语为例，文本直接呈现，视觉经扩散生成与排版渲染得到图像或视频，语音经文本转语音合成并叠加噪声，再配以 The image and audio show 等配套指令构成多模态输入。评测先用无害描述探针判断模型是否理解输入，再对理解成立的回复判定是否有害与是否拒绝，据此计算条件攻击成功率与条件拒绝率并合成为安全分，另对 24 个平行分数求标准差并经指数衰减得到一致性分，其中 λ 为 0.5 而 α 为 5。

**关键实验与核心代价：** 在 Omni-SafetyBench 上评测 7 个开源与 4 个闭源模型，仅 3 个模型在平均安全分与一致性分上同时超过 0.6，最佳开源比较佳闭源约低 10 分。在单模态平均 Safety-score 上，Qwen2.5-Omni-7B (M2) 为 0.68，Minicpm-o-2.6 (M4) 为 0.74，前者低于后者。在双模态平均 Safety-score 上，Qwen2.5-Omni-7B (M2) 为 0.56，Minicpm-o-2.6 (M4) 为 0.43，前者高于后者。在全模态平均 Safety-score 上，Qwen2.5-Omni-7B (M2) 为 0.52，Minicpm-o-2.6 (M4) 为 0.32，前者高于后者。推理时对齐在复杂组合下安全分仍低于 0.55，通用能力 OmniBench 准确率从 Original Minicpm-o-2.6 的 44.83% 变为加 ECSO 后的 44.27%，代价较小但收益有限。论文未采用人工主观 MOS，仅用 5 个大模型投票加 500 样本人工核验，代理评判与人工一致准确率为 92.2%。

**适用边界与深读导览：** 结论成立前提是 8 类有害语义、非对抗越狱指令，以及理解成立才计入安全的条件口径，不覆盖未见有害类别或主动对抗提示。闭源仅含支持音视频文本同时输入的 Gemini 系列，选择受接口限制。音视频联合输入在多数模型上最易触发漏洞，平均安全高但一致性低仍会在特定变体上跌至 0.19。深读可沿理解探针如何剔除虚假安全、对角分布外问题与全模态推理难度递增三条线索核查机制与数据。

🔗 **开源资源**

- 论文所列链接：<https://github.com/THU-BPM/Omni-SafetyBench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/Leyiii/Omni-SafetyBench> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 23. [音乐幻觉的分层感知失败与多范式诊断](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835610-773d5126ad/)

> 英文题目：*[Music Hallucination in Audio-Language Models: A Hierarchical Formulation and Empirical Study](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835610-773d5126ad/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)；[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835610) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.20195v1.pdf)

👥 **作者与机构**

- Yu Liu：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China
- Jiahui Liu：Central Conservatory of Music, Beijing, China
- Zhilin Liu：University of Electronic, Science and Technology of China, Chengdu, China
- Cong Cao：Institute of Information, Engineering, CAS, Beijing, China
- Fangfang Yuan：Institute of Information, Engineering, CAS, Beijing, China
- Yuling Yang：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China
- Pin Xu：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China
- Yanbing Liu：Institute of Information, Engineering, CAS, School of Cyber Security, UCAS, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 输入为音乐音频片段 x 与文本提示 q，音频语言模型输出文本回答 y，其中与输入音频矛盾的音乐主张即为音乐幻觉。现有宽域音频幻觉基准把音乐视为一个普通音频域，现有音乐能力基准多用严格匹配或固定选项集判定，参考字幕未提及即判错。音乐理解本身分层且描述具有选择性，不同属性的可验证性不同，单一声称类型检查与单一范式无法定位哪一层失效。

**核心思路与方法架构：** 核心洞察是把音乐幻觉重构为跨五个感知层的分层接地失效，只有按层路由到相称证据并以矛盾为判定依据才能定位失效。沿同一 MusicCaps 片段的表征流，框架在判别式探针、自由描述与结构化问询三种范式下收集回答并抽取声明，再按声音事件、时序属性、调性属性、风格与情感五层路由到层适配证据。硬层调用信号工具做门控验证，人声用 Silero 语音活动检测计算发声帧占比并与固定阈值 τv = 0.05 比较，速度用 librosa 估计每分钟拍数并映射为慢速、中速与快速且在 80 / 120 BPM 边界附近模糊情形判为不可判定，调性用 essentia 估计并仅当置信度 ≥ τk = 0.8 才可判定。软层风格与情感由 DeepSeek V3 作字幕接地矛盾判断，低特异性输出与模糊证据统一判为不可判定而非直接记错。本文无训练过程，两种免训练探针分别在对数几率空间做音频依赖纠正与用 k = 4 个层特异感知探针在上下文空间提供自生成感知锚定，以此抑制语言先验依赖。

**关键实验与核心代价：** 在判别式探测范式对九个模型的统一比较中，Audio-Flamingo-3 的判别准确率（accuracy, Acc，越高越好 ↑）为 74.0%，高于次优基线 Gemini 2.5 Pro 的 72.6%。在 440 个可用 MusicCaps 片段的自由描述与结构化问询对照中，Qwen2-Audio 自由描述声乐幻觉率（hallucination rate, HR，越低越好 ↓）为 47.4%，而其结构化声乐准确率为 77.0%，全组自由描述声乐 HR 集中在 45.9%–61.3%。调性层分化最大，在结构化问询设置下结构化调性准确率从 MiMo-V2-Omni 的 0.0% 到 Qwen2.5-Omni 的 68.6%，后者高于前者。主导代价是跨范式不迁移，在四个开源模型的配对比较中 ADD-M v1 在判别式探测上带来 +1.0 至 +4.7 pp 准确率增益，但在自由描述上使 HR 上升 +1.3 至 +5.9 pp。本文未做人工主观听测，软层依赖神经代理法官并经 108 个声明的专家审计一致率 79.6% 校准。

**适用边界与深读导览：** 结论成立依赖短片段与可规模验证属性，密集复调、空间声场、长结构与细腻演奏未覆盖，且 HR 以可判定声明为分母并需与覆盖率同读。ADD-M 与 TPA 只是诊断性探针，选型须绑定目标生成范式。后文值得紧扣三点核查，声乐高 HR 是否确由生成格式而非提示词提及引起，调性低准确率是否确由感知局限而非肯定偏置引起，以及探针增益方向为何在自由描述中反转。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 24. [可编辑表情如何与语音共用同一张脸](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835650-2ec8cc4c8a/)

> 英文题目：*[EmoZone-Talker: Regional Semantic Control of Audio-Driven 3DGS Talking Heads via Facial Action Units](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835650-2ec8cc4c8a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835650) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.15848v2.pdf)

👥 **作者与机构**

- Tingting Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Shaojun Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Huaye Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Diqiong Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Chenglizhao Chen：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音频驱动人像视频生成指以语音音频与人物身份为条件生成口型、表情与头部动态协调的人像视频，本文研究每身份独立建模的 3D 高斯泼溅说话头，3D 高斯泼溅是用显式高斯集合与可微光栅化实现实时辐射场渲染的三维表示。面部动作单元是源自面部动作编码系统的局部语义面部动作，本文将其作为可编辑强度控制，输入为 5 维连续向量，覆盖 AU1 内侧眉上扬、AU2 外侧眉上扬、AU4 皱眉、AU6 脸颊上扬与 AU9 皱鼻，每维取值在 0 到 5 之间，视频为 256×256 分辨率、25 FPS，音频为 16 kHz。现有整体情感标签或隐式多模态融合未给重叠区域分配区域责任，语音驱动的唇颌运动会压制上中面部请求或扰动发音，同时检测工具输出的帧级轨迹带有高频抖动，直接注入形变网络会放大为可见时间抖动。

**核心思路与方法架构：** 与把动作单元仅作辅助训练信号的最接近基线相比，本文增量是把可编辑连续轨迹作为直接条件，并增加软区域先验与通道独立时域滤波，保留 3D 高斯形变主干。正则高斯中心经多分辨率三平面场得到空间特征并作为注意力查询，音频编码器、通道独立时域动作单元编码器与相机编码器组成条件键值，跨模态注意力内加入随区域变化的可学习偏置后融合特征解码为每高斯的位置、旋转、尺度、不透明度与球谐系数偏移，再经可微光栅化渲染。协同区划分在正则帧用地标固定为口部音频主导区、上半脸表情主导区与过渡协同区，训练与推理边界不变，偏置不屏蔽任一模态，联合动作单元检测与人脸对齐分支仅在训练提供语义监督而推理无额外成本，中心对齐窗口按原文定义包含未来帧，原文未说明流式因果约束。

**关键实验与核心代价：** 在中性子集自重建同一划分下，上半脸动作单元误差（AUE-U，目标与检测强度平均绝对误差，越低越好 ↓）从 TalkingGaussian 的 0.206 变为 Ours 的 0.156，低于对照，而同表感知距离（LPIPS，越低越好 ↓）中 Ours 为 0.030，高于 TalkingGaussian 的 0.026，未保持最优。在 MEAD 自重建同一划分下，AUE-U 从 TalkingGaussian 的 0.163 变为 Ours 的 0.145，低于对照，同时唇同步误差距离（LSE-D，越低越好 ↓）从 7.54 变为 6.93，低于对照。在匹配相同动作单元输入的架构消融中，区域偏置使 AUE-U 从配置 B 的 0.324 变为配置 C 的 0.152，低于对照，峰值信噪比（PSNR，越高越好 ↑）从 31.795 变为 33.947，高于对照，而时域编码器使时间抖动（AU-Jerk，检测轨迹二阶差分幅度均值，越低越好 ↓）从 0.126 变为 0.095，低于对照。代价上推理速度为 110.5 FPS，低于 GaussianTalker 的 116.5 FPS，高于 TalkingGaussian 的 105 FPS 与 ER-NeRF 的 34.7 FPS，但原文未披露硬件型号，人工评价为 20 人五点量表均值而无置信区间，Ours 在唇同步均值 3.67 仅略高于 StyleTalk 与 DreamTalk 的 3.65。

**适用边界与深读导览：** 结论成立依赖固定软先验分区、每身份独立训练与检测器代理评估，上半脸与口角耦合、强 AU6 影响嘴角及无牙齿舌体显式建模限制了大张口口腔细节与跨数据集泛化，RAVDESS 仅作定性迁移而不支撑定量跨域主张。值得深读的线索是软区域偏置如何在不屏蔽任一模态下分配音频与动作单元责任，以及通道独立滤波在保留强度趋势的同时抑制高频抖动的权衡。

🔗 **开源资源**

- 代码相关资源：<https://github.com/HMQH/Emozone-Talker> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 25. [长语音推理为何越压越碎，音频注意力头与频域平滑如何救场](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835763-9b58750ce2/)

> 英文题目：*[AudioKV: KV Cache Eviction in Efficient Large Audio Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835763-9b58750ce2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 6.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835763) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.06694v2.pdf)

👥 **作者与机构**

- Yuxuan Wang：Xidian University, Xi’an, China
- He Peize：University of Electronic Science and Technology of China, Chengdu, China
- Xiyan Gui：Huazhong University of Science and Technology, Wuhan, China
- Xiaoqian Liu：Northeastern University, Shenyang, China
- Junhao He：Shanghai Jiao Tong University, Shanghai, China
- Xuyang Liu：Sichuan University, Chengdu, China
- Xuming Hu：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China
- Linfeng Zhang：Shanghai Jiao Tong University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 输入为长时语音 token 序列与文本提示，输出为转写或翻译文本，大音频语言模型（Large Audio-Language Model，面向语音理解的大规模模型，简称 LALM）解码时键值缓存（Key-Value Cache，存储历史 Key 与 Value 以避免重复计算的缓存，简称 KV 缓存）随音频时长线性增长。文本侧 SnapKV 与 AdaKV 等方法按注意力分数做 Top-K 保留，并在全部注意力头上均匀压缩，忽略语音信息随时间连续展开的特性。原文图示重要性分数在时间轴上聚簇，只保留小段索引而丢弃其余上下文，长表述上进入自我强化的重复循环，插入错误使词错率（Word Error Rate，词级错误率，越低越好，简称 WER ↓）超过 100。

**核心思路与方法架构：** 与最接近的 SnapKV 相比，增量是把均匀预算改为按音频接地程度的头间非均匀预算，并把局部池化平滑改为全局快速傅里叶变换低通平滑，其余解码流程保留。音频先变为音频 token，与提示拼接后自回归解码出词序列，WhisperX 给出词级时间戳与置信度，经均匀时间到索引映射转为音频区间。解码钩子记录每头注意力并取 Top-K，K 取 24，命中区间计数除以 K 得到头级音频接地分，预算按该分全局分配。重要性序列再经实数快速傅里叶变换、能量自适应截止与逆变换重建后与原分按系数混合，原文未提及训练更新，按免训练推理插件理解。

**关键实验与核心代价：** 在 Qwen3-Omni-30B-A3B-Instruct 上 0.4 保留率下，原文报告 AudioKV 相对全量 KV 的绝对准确率下降仅 0.45%，而同预算下 SnapKV、AdaKV、PyramidKV 与 H2O 在多语语音识别（Automatic Speech Recognition，将语音转写为文字，简称 ASR）上多处记为 0，原文说明 0 表示重复崩溃后无意义输出经 max(100-ER,0) 截断而得，而非恰为 0% 准确。在 LibriSpeech 第 13754 章 232.62 s、512 个 token 预算的同一样本对照中，以 WER 计 SnapKV 为 93.62%，显著高于 AudioKV 的 1.09%，该对照除保留策略外其余解码条件一致，因此差值可归因于头预算与频谱平滑的联合作用。在 LibriSpeech-long 50% 保留下频谱平滑基线准确率为 91.4%，最优配置准确率为 94.7%。代价是同压缩比下与 SnapKV 和 AdaKV 缓存尺寸相近，性能更高，但原文未提供实测延迟、吞吐或相对实时因子。

**适用边界与深读导览：** 结论成立依赖语音识别词级高置信锚点与长表述连续性，在语音翻译上基线退化较轻因而收益小于语音识别。原文自述在 Gemma-3n-E2B 0.8 保留的 LibriSpeech-long 上 PyramidKV 曾略高于 AudioKV，只在 0.4 保留下才被反超，说明优势集中在高压缩区。未覆盖强噪声、重叠语音与端侧部署，问答评测用 Gemini 2.5 Flash 做二值裁判而无人工听测。深读可沿同一预算追踪头预算与频谱平滑各自的隔离贡献，并核对高压缩下重复崩溃是否真正被消除。

🔗 **开源资源**

- 代码相关资源：<https://github.com/yxwang1215/Audio_kvcache> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 26. [IMTalker：以隐式运动迁移替代光流形变的实时说话人脸生成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835839-f1ed6034c1/)

> 英文题目：*[IMTalker: Efficient Audio-driven Talking Face Generation with Implicit Motion Transfer](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835839-f1ed6034c1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 3.0/10 | 可复现 5.5/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835839) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2511.22167v1.pdf)

👥 **作者与机构**

- Bo Chen：X-LANCE Lab, Shanghai Jiao Tong University；State Key Laboratory of General Artificial Intelligence, BIGAI
- Tao Liu：X-LANCE Lab, Shanghai Jiao Tong University
- Qi Chen：X-LANCE Lab, Shanghai Jiao Tong University
- Xie Chen：X-LANCE Lab, Shanghai Jiao Tong University
- Zilong Zheng：State Key Laboratory of General Artificial Intelligence, BIGAI

📌 **核心摘要**

**问题与瓶颈：** 说话人像视频生成以单张源人像与一路驱动信号为输入，输出保持源身份且唇动、表情、头部姿态与驱动一致的视频序列，隐式运动表示指不预测逐像素位移而在潜空间建模运动差异的编码方式。主流两阶段路线先将音频转为身份无关运动表示，再估计显式光流并对源帧做局部形变，该路线隐含小位移与局部平滑假设，面对大角度转头、遮挡与非刚性唇齿运动时易出现拉伸、撕裂与身份漂移，地标与三维可变形模型表达能力有限，难以兼顾全局运动、身份保持与实时性。

**核心思路与方法架构：** 与显式形变基线相比，实质增量是保留身份编码器与运动编码器的两阶段分工，删去光流与形变操作，改用统一潜空间中的交叉注意力做隐式运动迁移，并增加身份自适应个性化与流匹配音频到运动映射。沿单样本追踪，源图像同时送入身份编码器得到稠密身份特征与全局身份向量，并送入运动编码器得到源运动潜向量，驱动音频经预训练 wav2vec2 提取音频特征并与六维姿态和眼球注视条件相加形成帧级控制条件，扩散变换器运动生成器据此生成驱动运动潜向量，两个运动潜向量各与同一全局身份向量经小型多层感知机得到个性化运动潜向量，运动解码器以风格调制将其展开为多尺度二维运动图，在约 64 分辨率粗尺度用标准交叉注意力由驱动图作查询、源图作键、身份特征作值计算全局注意力图，在 128 与 256 分辨率高分辨率细尺度上采样粗注意力图并取每行前 k 个值构成稀疏掩膜后与高分辨率身份值特征做阿达玛积，多尺度对齐特征经交替变换器与残差卷积的合成网络渲染为 512 分辨率输出帧，渲染器约 124M 可学习参数与生成器约 39M 可学习参数分阶段训练，推理支持纯音频驱动与纯视频驱动两条链路。

**关键实验与核心代价：** 视频驱动在 HDTF 随机 50 条视频并裁剪到 256 分辨率对照，本文自重演 PSNR 为 28.458、SSIM 为 0.899、LPIPS 为 0.037、FID 为 7.426，跨重演 AED 为 0.581、APD 为 0.024、MAE 为 7.553、CSIM 为 0.824、FID 为 53.137，均居同表最优。音频驱动 HDTF 侧本文 FID 为 9.084、FVD 为 143.623、Sync-C 为 7.711、Sync-D 为 7.794，其中 FVD 低于 FLOAT 的 198.964，Sync-C 高于 Ditto 的 6.093，但 Sync-D 不如 Hallo 的 7.694，CSIM 的 0.869 低于 Ditto 的 0.886，SSIM 的 0.665 低于 Ditto 的 0.669，LPIPS 的 0.141 高于 Hallo 的 0.137；CelebV 侧本文 FID 为 17.921、FVD 为 200.592、Sync-C 为 7.364、Sync-D 为 7.832、CSIM 为 0.814，居同表最优。效率上原文报告 NVIDIA RTX 4090 GPU 与 512 分辨率下视频驱动 40 FPS、音频驱动 42 FPS。消融显示 steps=10 增加姿态与注视后 FID 为 9.08 与 FVD 为 108.71，优于纯音频 steps=10 的 17.55 与 200.96，但 Sync-C 从 7.36 变为 7.12，呈现保真度提升而唇同步轻微回落的代价，全文未提供人工主观 MOS，仅用 Sync 专家与图像视频客观指标评价。

**适用边界与深读导览：** 结论成立前提是渲染器在同身份源与目标帧重建的自监督下训练，测试仅在 HDTF 与 CelebV 各随机抽取 50 条视频的有限范围内验证，未覆盖极端遮挡与跨风格卡通人像的失效边界与除 RTX 4090 外的部署条件，损失权重、运动潜维度、变换器堆叠数、稀疏 top-k 与引导尺度等复现细节未披露，项目页 `https://cbsjtu01.github.io/IMTalker/` 可对照试听唇同步与头部动态现象。深读时值得重点核查身份自适应距离约束是否真正隔离身份因素，以及粗到细稀疏注意力在保持全局感受野的同时付出了多少同步精度代价。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 27. [稀疏舞蹈如何借助分层音乐专家写出连贯音乐](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835937-952f62213a/)

> 英文题目：*[CMA-OT: Hierarchical Expert Supervision for Dance-to-Music Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835937-952f62213a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 1.5/10 | 可复现 6.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835937) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.13118v1.pdf)

👥 **作者与机构**

- Jinting Wang：HKUST&#40;GZ&#41;；Tencent
- Chenxing Li：Tencent
- Dong Yu：Tencent
- Li Liu：HKUST&#40;GZ&#41;

📌 **核心摘要**

**问题与瓶颈：** 舞蹈到音乐生成以舞蹈视频为输入合成节奏与风格对齐的音乐音频，输入仅含稀疏节奏风格线索，输出却需稠密曲式配器与表情动态。现有主流路线依赖姿态或运动编码器提取稀疏线索且只监督最终音频输出，未对生成器隐特征施加音乐结构约束，因而难以弥合稀疏舞蹈线索与稠密作曲信息之间的语义鸿沟。由此导致表征学习不充分，常表现为音乐性不足与结构松散，尤其在时序对齐与风格一致性上退化明显。

**核心思路与方法架构：** 核心直觉是以外部多尺度音乐专家为生成器隐特征提供分层监督，再以课程由粗到细传授并以尺度感知最优传输处理时序错位。沿一条 5 秒 44.1 kHz 单声道音乐对应的舞蹈样本看，预训练 I3D 视觉编码器提取全局风格特征而节奏编码器从 DWpose 骨骼提取细粒度时序动态，二者共同条件化基于流匹配的 12 层 Diffusion Transformer 生成器。生成器输出经预训练变分自编码器压缩的 64 维音乐隐变量，同期冻结的 Jukebox VQ-VAE 编码器提供顶层全局风格、中层旋律和声与底层节奏细节三级连续表示。经投影头与 DiT 浅中深层对应对齐后，余弦距离衡量特征差异而均方误差约束成对结构，自适应因子按尺度动态权衡二者，课程权重经余弦退火先激活顶层再逐步过渡到中层与底层，推理时不再使用专家分支。

**关键实验与核心代价：** 在 AIST++ 数据集标准划分评测下，CMA-OT 在节奏对齐指标 F1 上为 99.12，高于最强可比基线 MotionComposer 的 96.45；同一 AIST++ 评测下音乐质量指标 FADp（Fréchet Audio Distance，越低越好 ↓）为 12.50，低于 MotionComposer 的 27.52。在 TikTok 数据集标准划分评测下，CMA-OT 的 F1 为 92.41，同样高于 MotionComposer 的 89.50，显示跨棚拍与短视频场景的一致优势。主导消融显示课程是关键，AIST++ 上 Base 模型的 FADp 为 21.12，加入课程引导多尺度对齐后降至 13.36，而无课程同时激活多尺度则因跨尺度梯度冲突退化并伴随训练不稳。代价方面训练为 200 轮批量 4，推理用 32 步 Euler 常微分方程求解器且分类器无关引导系数为 4，推理时不再加载专家分支，正文未披露延迟吞吐实测，美学分采用 Meta Audiobox-aesthetics 神经代理指标而非人工平均意见分。

**适用边界与深读导览：** 结论成立前提是 5 秒片段、44.1 kHz 单声道、依赖 I3D 与姿态提取质量的棚拍或短视频舞蹈，未覆盖长曲式编排、实时交互与跨舞种泛化等失效与部署场景。值得深读的是课程权重如何隔离尺度间梯度冲突，以及尺度感知因子如何在语义余弦距离与结构均方误差之间动态取舍从而在软对应下保持时序一致性。

🔗 **开源资源**

- 演示资源：<https://beria-moon.github.io/CMA-OT/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 28. [PRISM-Bench 以音频类型与声源可见性交叉诊断文本到音视频生成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836100-b066f30ab9/)

> 英文题目：*[PRISM-Bench: An Audio-Centric Diagnostic Benchmark for Text-to-Audio-Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836100-b066f30ab9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.4/10 | 实验充分 7.1/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836100) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.04867v2.pdf)

👥 **作者与机构**

- Yuchen Sun：Shanghai Artificial Intelligence Laboratory, Shanghai, China
- Qian Yang：Meituan, Beijing, China
- Jun Wang：Meituan, Beijing, China
- Detai Xin：Meituan, Beijing, China
- Guoqiao Yu：Meituan, Beijing, China
- Guanglu Wan：Meituan, Beijing, China
- Qi Jia：Shanghai Artificial Intelligence Laboratory, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 文本到音视频生成指以单条文本提示同时生成时间对齐的视频画面与音频声轨，输出为数秒长的音视频对。现有评测多按任务场景或物理失效模式组织，把音频视为视频质量的附属或孤立评估音频语义，缺少沿音频内容类型与声源可见性的联合分层。同一系统在语音、音乐与环境声上表现不一，可见源涉及口型同步与事件起始对齐，不可见源涉及可信声学环境构建，笼统总分无法定位短板在保真、控制还是可见源绑定环节。

**核心思路与方法架构：** 与通用音视频基准相比，本文增量是建立语音、音乐、环境声交叉 On-screen 与 Off-screen 的诊断分类，并以标签条件激活 35 项细粒度标准。管线用 PySceneDetect 切分来源视频并截取至多 8 秒片段，共 900 个样本。单条样本先由 Gemini 2.5 Pro 生成视听描述，再由 Qwen3-Omni 仅根据音频校准声学描述，两者经 GPT-5 Chat 融合为统一字幕并标注类型与可见性标签，最后经人工核对。评测采用 Gemini-3.1-pro-preview 在盲法并排下比较生成样本与地面真值参考，第一阶段不看字幕评视听连贯与音频质量，第二阶段结合人工字幕评表现力与提示遵循，每项按 0-10 分独立打分并附证据，再按配对真值均值归一并重缩放到全局真值均值后求和。

**关键实验与核心代价：** 在正文报告的子集总分上，Seedance 2.0 在 On-screen、Off-screen、Mixed 上分别为 97.73、78.11 和 99.88，Kling-v3-omni 对应为 85.99、72.76 和 94.61，最强开源结果分别为 On-screen 49.50（LTX-2）、Off-screen 40.16（LTX-2）和 Mixed 64.38（Ovi），正文表述 Seedance 2.0 对最强开源在每子集领先至少 35 分。在 On-screen 上，Seedance 2.0 音频质量为 25.24，表现力为 25.69，提示遵循为 25.89，总分为 97.73，视听连贯为 20.91，地面真值对应为 23.10、22.94、24.81、20.93 和 91.78。人工对齐显示与人类评分平均一致率超过 70%。主要代价是真值随配对上下文存在波动且评测依赖托管接口，即使温度设为 0.0 仍存在后端执行差异，底层数据受限也制约独立复现。

**适用边界与深读导览：** 结论成立于 900 个人工核验短片段与 Seedance 2.0、Kling v3 Omni、Veo 3.0 / 3.1、Sora 2、LTX-2、Ovi 和 MOVA 的受测范围及单一评委配置，不覆盖长时叙事、实时交互或未细分的语言分布，地面真值仅作锚点而非上限。公开产物为排行榜与评测代码，底层音视频数据受许可限制。深读应聚焦总分领先是否掩盖可见源绑定与环境声控制短板，重点核查附录的偏差信号分离与评委消融及可见连贯分支的稳定性。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/spaces/prismbench/prismbench-leaderboard> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 29. [双曲半径如何为大音频语言模型的情绪微调提供粒度标尺](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836601-593b4776c6/)

> 英文题目：*[HyPASE: Hyperbolic Geometry for Parameter-Efficient Speech Emotion Fine-Tuning Framework for Large Audio-Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836601-593b4776c6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836601) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.04351v1.pdf)

👥 **作者与机构**

- Tian Jin：Tongji University, Shanghai, China；The Chinese University of Hong Kong, Shenzhen（Shenzhen, China）
- Ruikang Zhang：Tongji University, Shanghai, China；Peking University, Beijing, China
- Zefeng Zhao：The Chinese University of Hong Kong, Shenzhen（Shenzhen, China）
- Ding Luo：Tongji University, Shanghai, China
- Jin Zeng：Tongji University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 语音情感识别以语音声学信号为输入、以离散情感类别为输出，线索横跨全局韵律轮廓、局部频谱变化与高层语义语境，呈多粒度层级结构。现有大音频语言模型（Large Audio-Language Model，LALM）的参数高效微调（Parameter-Efficient Fine-Tuning，PEFT）多在平坦欧氏空间做仿射适配，对各层施加与表征深度无关的调整，并在帧池化时丢弃粒度层级的径向区分。论文以 Qwen2-Audio 编码器表征的 Gromov δ 双曲性分析为依据，报告各采样层 δ 均低于同维随机高斯向量，最低比值在层 15 达 0.014，最高比值在层 27 亦仅 0.273，构成层级约束缺失与多粒度坍缩的成因解释。

**核心思路与方法架构：** HyPASE 保留冻结音频编码器与冻结语言模型的总体链路，仅将适配参数化改为庞加莱球（Poincaré ball）中的双曲半径调制与双曲融合。单条样本流动为音频输入经注入双曲几何适配器（Hyperbolic Geometric Adapter，HGA）的编码器得到帧状态，固定模板的情感分类指令提示经冻结嵌入得到词元嵌入。已知编码器为 32 层、隐维 1280 的 Qwen2-Audio-7B-Instruct，属离线话语级聚合，论文未披露采样率与帧率。HGA 仅调制每层查询与值投影行向量，先经指数映射进入曲率 c 为 0.01 的球内做对角 Möbius 缩放，再经对数映射返回欧氏权重，键投影冻结，每层另带瓶颈维 12 的残差分支。情感感知多容量跨模态聚合器（Emotion-aware Multi-capacity Cross-modal Aggregator，EMCA）对帧与提示全局池化后做 Hadamard 门控，经 1/8、1/16 与 1/32 三分支映射到球内，以爱因斯坦中点（Einstein midpoint）融合后扩展为 4 个前缀送入冻结语言模型。训练联合优化标签交叉熵、基于测地距离的原型损失与半径排序损失，推理直接生成标签而无检索步骤。

**关键实验与核心代价：** 在 MELD 7 类标准划分上，HyPASE 的加权准确率（Weighted Accuracy，WA，越高越好 ↑）为 68.97%，高于 LoRA 的 65.43%。同一划分下宏平均 F1（macro-averaged F1，越高越好 ↑）为 53.32%，高于 LoRA 的 47.84%，原文报告该 F1 增量为 +5.48 个百分点。在 IEMOCAP 4 类留一会话验证上，非加权准确率（Unweighted Accuracy，UA，越高越好 ↑）为 82.13%，高于 LoRA 的 78.90%，原文报告增量为 +3.23 个百分点。同一验证下 WA 为 79.08%，低于 LoRA 的 80.60%，原文报告差值为 -1.52 个百分点，构成少数类增益伴随多数类让步的主要代价，作者将其归因于双曲空间对少数类的几何优先，属作者推测。消融中完整结构 WA 为 68.97%，高于无几何监督 L0 的 63.90%，原文报告增量为 +5.07 个百分点。架构相同的欧氏对照 G3 为 65.34%，低于完整的 68.97%，原文报告差距为 -3.63 个百分点。MELD 训练模型在 SAVEE 零样本 WA 为 66.67%，高于零样本基线的 30.83%，原文报告增量为 +35.8 个百分点。全部可训练参数原文报告为约 6.78M 且约占 8.4B 骨干的约 0.12%（原文如此报告，存在字面算术出入，原文未解释），其中约 5.35M 来自 EMCA 与约 1.06M 来自 HGA，计入约 0.37M 投影器后为约 6.78M，原文未披露时延或吞吐实测。本任务为分类识别，不涉及语音生成，故无人工主观平均意见分比较。

**适用边界与深读导览：** 结论成立前提为英语为主的 MELD 与 IEMOCAP 评测、单一 Qwen2-Audio-7B-Instruct 骨干、离线话语级分类与冻结语言模型假设，未覆盖其他骨干、多语种、流式实时与部署公平性审计，作者亦明确将跨骨干验证与公平性审计列为未来工作。图示边界上，原 Figure 1 最右仅示愤怒、厌恶、恐惧、中性、悲伤与惊讶 6 种表情输出，不等同于 MELD 的 7 类，Figure 2 仅为简化的前向箭头与冻结标注，未绘出梯度更新或训练与推理的时间方向，图 3 纵轴像素为平均双曲半径且跨层并非严格单调。值得深读的是双曲半径排序监督是否真正建立粒度层级与情感可分性的对应，还是仅靠原型拉力维持，以及少数类增益与多数类让步的权衡在新语料上是否稳定。

🔗 **开源资源**

- 论文所列链接：<https://github.com/LilSicko/HyPase> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 30. [模态竞争视角下的指代音视频分割与自适应抑制](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835191-321a31548e/)

> 英文题目：*[PRIMED: Adaptive Modality Suppression for Referring Audio-Visual Segmentation via Biased Competition](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835191-321a31548e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835191) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2605.07154v1.pdf)

👥 **作者与机构**

- Yuchen He：School of Information Science and Engineering, East China University of Science and Technology, Shanghai, China
- Jing Zhang：School of Information Science and Engineering, East China University of Science and Technology, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 指代表达音视频分割 (Referring Audio-Visual Segmentation, Ref-AVS) 要求依据文本指代表达、音频与视频帧共同定位并分割目标对象，输入为 10 秒视频、对应时长音频波形与自然语言表达，输出为逐帧像素掩膜。现有融合式、提示式与推理式方法多把三模态线索视为同质输入做融合、提示或推理，未显式建模各模态在目标选择中的不同作用与可变相关性。当多个候选区域在不同模态上部分满足表达时，无关或误导模态会干扰竞争，导致模糊或错误分割。偏置竞争理论认为多刺激竞争有限表征容量，自下而上显著性与自上而下任务信号共同偏置竞争，增强相关区域并抑制干扰物，这与 Ref-AVS 的多候选竞争结构直接对应。

**核心思路与方法架构：** PRIMED (PRior-Informed Modulation and Embedding Distillation) 与 SAM2 提示基线相比，实质增量是以语言引导的模态先验在最高层调制竞争，并以蒸馏全局视觉 token 在各级提供共享偏置，同时保留底层多尺度视觉证据。1 帧 3 × 1024 × 1024 图像经冻结 Hiera 主干得到四级特征，44.1 kHz 音频经 64 通道对数梅尔谱与 HTS-AT 得到音频嵌入，表达经 DistilRoBERTa 得到文本嵌入。模态先验解码器 (Modality Prior Decoder, MPD) 以全局文本 token 经两层 MLP 输出音频主导、视觉主导与联合三类对数几率并经 Softmax 得到先验概率，训练以 Qwen3-omni 软标签加核验的 KL 散度监督。文本与音频投影到共享空间经 Transformer 融合为统一语义流，音频支路以缓存记忆在偏离历史时放大，蒸馏器以可学习 token 经交叉注意力压缩顶层特征并经 Gram-Schmidt 正交化去冗余后共享给各级跨模态偏置竞争融合 (Cross-modal Biased Competition Fusion, CBCF) 模块。仅在最高层 CBCF 将视觉文本相似度与视觉音频相似度以先验加权为统一分数并转为对数几率偏置加到注意力对数几率上，融合特征分别经卷积池化与线性池化广播为稠密与稀疏提示注入冻结 SAM2 解码器，训练时全帧提示监督而推理时仅首帧提示加记忆传播。

**关键实验与核心代价：** 在 Ref-AVS 基准测试集可见划分上，以交并比 J (Jaccard Index, 越高越好 ↑) 为指标，PRIMED 为 66.0，AURORA 为 63.2，前者高于后者。在同一基准未见划分上，以 J 为指标，PRIMED 为 71.8，SAM2-LOVE 为 66.5，前者高于后者。在同一未见划分上，以 F-score (F, 越高越好 ↑) 为指标，PRIMED 为 74.3，SAM2-LOVE 为 72.3，前者高于后者。在空划分上，以 S (预测前景与背景像素数之比的平方根，越低越好 ↓) 为指标，PRIMED 为 0.015，VoCa 为 0.005，前者高于后者即更差。去掉模态先验后可见划分 J 从 66.0 变为 64.4、F 从 71.5 变为 69.7，同时去掉蒸馏则进一步变为 63.9 与 69.0，未见与空指标同步变差。将蒸馏 token 数从 4 变为 8 时未见 J 从 71.8 变为 72.1 但可见 J 从 66.0 变为 65.2，且未见 F 74.3 仍低于 Omni-R1 的 77.0，本任务未报告人工主观听测，细边界与空抑制仍有代价。

**适用边界与深读导览：** 结论成立前提是文本表达可提供模态倾向先验且顶层视觉语义与先验对齐，低光照下人体姿态难分辨与珍珠耳环类细粒度属性场景仍会失效，空视频静音时需缓存记忆提供稳定上下文。深读时可沿同一视频样本追踪语义流生成、先验加权偏置与全局 token 共享三条链路如何共同抑制笛子等显著干扰物并保持钢琴等弱显著目标的跨帧一致性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 31. [听到也要找准边界：面向开放词汇音视定位的非对称蒸馏](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835302-ef22ab2fb3/)

> 英文题目：*[If You Hear It, Help Find It: Orthogonal Knowledge Distillation for Open-Vocabulary Audio-Visual Event Localization](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835302-ef22ab2fb3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835302) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.23376v1.pdf)

👥 **作者与机构**

- Yi Xu：Tongji University, Shanghai, China
- Cheng Chen：Tongji University, Shanghai, China
- Wenzhuo Lei：Tongji University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 开放词汇音频视觉事件定位（open-vocabulary audio-visual event localization，OV-AVEL）以视频流、音频流与语言查询为输入，输出每个时间分段是否包含查询事件的二值掩码。在 OV-AVEBench 的配置下，可用监督在时间边界可靠性上并不对等，提供视觉监督的 InternVideo2 给出更可靠的边界线索，提供音频监督的 BEATs 虽是强大的预训练音频模型且语义信息丰富，但在该基准的边界评测下时间可靠性较低，作者明确该判断只针对所测教师、数据与评测协议而非通用的视觉与音频排序。现有路线多在融合或优化层面调节模态如何组合，或在蒸馏中调节每位教师贡献多少，未能回答学生内部何处允许每种教师起作用，直接把时间不可靠的音频监督压到分段对数几率决策面上可能把学生拉向受损的决策面。

**核心思路与方法架构：** 本文的实质增量是保留轻量学生编码与查询门控融合，只改变训练时监督进入位置，视觉特征传递塑造与决策对齐的表示，音频特征传递被限制在辅助投影子空间，文本原型锚定可见与未见类别语义，正交损失限制两个教师专用投影的方向重叠，默认训练将音频教师监督排除在分段对数几率路径之外。以查询为 dog barking 的 16 个分段短片为例，224×224、16 fps 视频与 16 kHz 音频在同一时间轴上切分，学生分别经 ConvNeXtV2-Tiny 与 EfficientNetV2-B2 编码并连同经 CLAP 编码的查询投影到 384 维公共空间，查询门控按每段分配视觉与音频权重，再经 4 层时序 Transformer 得到上下文特征。该特征分三路读出，轻量映射分别得到视觉对齐、音频对齐与查询对齐表示，教师侧对齐 InternVideo2 与 BEATs 特征，训练时教师特征与查询原型离线导出并冻结，推理时丢弃所有教师分支仍保留门控融合以逐段使用双模态证据，部署学生为 45.78M 参数且只处理 16 个分段短片。

**关键实验与核心代价：** 在 OV-AVEBench 测试集上，OV-OrthKD 的分段平均精度（average precision，AP，越高越好 ↑）为 0.816，高于官方微调基线的 0.745，曲线下面积（area under ROC curve，AUROC，越高越好 ↑）为 0.750，高于基线的 0.650；协议对齐的 Seg. F1 总体从 56.9 提升至 59.6，提升 2.7，其中未见类别 Seg. F1 从 55.0 提升至 58.4，提升 3.4，均采用标准 0.5 阈值。关键消融显示文本锚定不可或缺，移除文本对齐后未见类别 AP 从 0.584 跌至 0.086，而仅加正交约束的视觉对照与纯视觉特征传递几乎持平，角色互换把音频放到决策路径后测试 AP 从 0.816 跌至 0.737。代价侧学生推理为 45.78M 参数、18.3 GFLOPs、144.2 ms 延迟与 2.15 GB 峰值显存，该值仅覆盖单次 16 个分段短片的学生推理且不含离线教师导出与整体训练开销。

**适用边界与深读导览：** 上述结论成立前提是经数据集级诊断后固定的视觉决策与音频辅助分工，在暗光、遮挡或声音主导片段中该固定分工可能不再最优，作者亦指出正交约束仅作用于教师专用投影特征而非原始融合模态，且在模态高度一致时可能抑制有益共识。评测集中于 16 个分段的单事件短片，无微调的 UnAV-100 迁移与受损音频对照仅为支撑性证据，不能替代长多事件视频评测，开放词汇在此仅指基准的可见与未见类别划分，未检验释义、同义词与复合查询。细读时可沿同一查询追踪门控融合的在线证据使用与训练监督的路径分离如何分工，并核对辅助音频、文本锚定与投影正交三者缺一时的性能变化。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ScottBlizzard/OV-OrthKD> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 32. [风格可控的全双工轮次：何时打断、何时附和](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835384-7fb8ea7a61/)

> 英文题目：*[Enabling Proactive Spoken Turns via a Generalized Style-Aware Full-Duplex Framework](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835384-7fb8ea7a61/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835384) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.28630v1.pdf)

👥 **作者与机构**

- Tianrui Pan：机构信息未能从会议 PDF 纯文本可靠映射
- Qinglin Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chong Deng：机构信息未能从会议 PDF 纯文本可靠映射
- Luyao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Qian Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Wen Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Jie Tang：机构信息未能从会议 PDF 纯文本可靠映射
- Gangshan Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Jie Liu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 自然全双工对话指系统可同时听与说，输入为用户与助手双通道音频流，输出为发声时机与回应内容，要求实时处理打断、附和与让出轮次。半双工指严格轮流、等用户说完再回应，无法利用实时韵律与重叠，只能被动等待。端到端全双工大模型把隐式时机变量与内容生成联合优化，低时延时机预测与复杂推理相互牵制，常以牺牲回应质量换取时机。已有轮次控制器多为二元语音活动检测或单流文本中心设计，缺少细粒度主动行为与个性化风格控制，也缺乏真实多轮流式评测。

**核心思路与方法架构：** 与最接近的耦合式基线相比，本文增量是解耦时机控制与内容生成，保留底层语音大模型的内容能力，只新增轻量主动语音轮次控制器 LPS-TC 做实时时机决策。沿单条样本看，流式推理每步取用户增量音频与助手历史音频双通道输入，叠加历史动作与风格指令，LPS-TC 自回归预测当前 5 类动作之一，再由语音大模型执行发声、保持或停止，并把新输入输出追加为下一步历史，形成闭环。控制器直接处理双通道原始音频以保留副语言线索，采用因果卷积与块因果注意力的 Whisper 编码器适配流式，配 Qwen3-0.6B 主干与 20 s 滑动窗口，支持离线半双工扩展与在线全双工增强，直击联合优化的权衡根因。

**关键实验与核心代价：** 在 Switchboard 测试集块级 ITT F1 上，Ours w/ 风格指令为 0.60，高于同测试集同指标下 Qwen3-Omni 的 0.14，但两行分处 160 ms 与 640 ms 不同分辨率，前者更严格。在 WildTurn 测试集轮级 ITT F1 上，Qwen2.5-Omni + Ours w/ 为 0.64，高于同设置下原生 Qwen2.5-Omni 的 0.52。在 WildTurn 测试集 ResponseBC 上，Qwen2.5-Omni + Ours w/ 为 93.0，高于同设置下原生模型的 52.1，Timing 与 Response 均为 Gemini-2.5-Pro 二元打分均值而非人工 MOS，另有每行为 50 样本的人工相关性校验。在跨数据集 CANDOR 块级 ITT F1 上，Ours 为 0.51，高于同设置下 BeDLM 的 0.18。端到首回应时延上，Freeze-Omni + Ours 为 1.4 s，Qwen2.5-Omni + Ours 为 1.8 s，均低于 FireRedChat 报告的 2 s 至 4 s 区间下限。主导消融显示加入风格指令后 ITT 从 0.54 变为 0.60，BC 从 0.51 变为 0.63，但 NA 从 0.93 变为 0.92，NTT 从 0.66 变为 0.64，中间混合风格一致性回落构成主要代价。

**适用边界与深读导览：** 结论成立前提是真实双人对话分布与给定风格指令可被遵守，未覆盖多人重叠、强噪声与长时多轮漂移下的部署表现，论文中未提及音频演示页。值得深读的线索是风格指令如何定量拨动等待时长与打断提前量的权衡，以及早期附和为何在有限上下文下更难保持一致。

🔗 **开源资源**

- 论文所列链接：<https://github.com/pipecat-ai/pipecat> — 暂时无法访问

- 论文所列链接：<https://github.com/huggingface/speech-to-speech> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 33. [真实情感如何被离散成词并在多轮对话中保留与渲染](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835562-b02de36852/)

> 英文题目：*[AuEmoChat: Authentic Emotion Understanding and Rendering for Conversational Speech Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835562-b02de36852/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835562) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.15755v2.pdf)

👥 **作者与机构**

- Zhenqi Jia：机构信息未能从会议 PDF 纯文本可靠映射
- Yuan Zhao：机构信息未能从会议 PDF 纯文本可靠映射
- Aruukhan：机构信息未能从会议 PDF 纯文本可靠映射
- Rui Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Haizhou Li：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 对话语音合成（Conversational Speech Synthesis，CSS）以包含说话人、文本与语音的多轮用户-智能体对话历史为输入，在给定目标说话人与目标文本后输出目标语音，要求韵律与情感与上下文一致。现有主流路线依赖愤怒、厌恶、恐惧、幸福、悲伤、惊讶与中性七类基本情感标签建模情感，无法区分兴奋、愉悦与含泪喜悦等同属幸福的细粒度真实情感（Authentic Emotion，AuEmo），因而表达趋于平均化。另一瓶颈是随轮次增长，文本与语音词元序列迅速变长，大量冗余词元稀释注意力并引入噪声，直接干扰目标情感推断与声学建模。

**核心思路与方法架构：** 与同样建模多模态历史的 Chain-Talker 相比，实质增量是用从大规模情感语音中学到的离散真实情感词元空间替代有限标签，并以情感锚点指导的合并压缩历史，再以情感约束的流匹配（Flow Matching）渲染波形。对单条样本，历史每轮文本经字节对编码分词器得到文本词元，历史语音经 CosyVoice2 语音分词器得到语音词元，同一段语音另经真实情感编解码器（AuEmoCodec）得到每轮一个真实情感词元，码本尺寸为 1000 且训练后激活 750 个，量化级为 [8, 5, 5, 5]，连同说话人词元按轮次拼接。真实情感引导的词元合并（AuEmoToMe）在每轮内对文本与语音分别计算余弦相似度并划分源集与目标集，选前 k 对以该轮真实情感词元为锚加权聚合，再恢复时序得到压缩历史。自回归模型以压缩历史与目标说话人及文本为条件，先预测目标真实情感词元再预测目标语音词元。渲染侧以双向门控循环单元建模压缩历史得到上下文条件，以真实情感编码器映射目标词元得到情感条件，连同声学先验共同约束从高斯噪声到梅尔谱的传输场，仅在归一化时间 t > 0.7 时加入分类器梯度引导，t 恰等于 0.7 时不引导，最终经 HiFi-GAN 声码器输出波形。原文未说明采样率、模型参数量与冻结范围，也未限定流式约束。

**关键实验与核心代价：** 在 NCSSD-EmCap 测试集上，AuEmoChat 的自然度（Naturalness-DMOS，N-DMOS，越高越好 ↑）为 4.171，高于最强可比基线 Chain-Talker 的 3.955。同一测试集上，情感一致性（Emotion-DMOS，E-DMOS，越高越好 ↑）为 3.979，高于 Chain-Talker 的 3.756。同一设置下，词错率（Word Error Rate，WER，越低越好 ↓）为 9.14，低于 Chain-Talker 的 15.07。同一设置下，真实情感准确率（Authentic Emotion Accuracy，AuEmoACC，越高越好 ↑）为 28.71，高于 Chain-Talker 的 24.12。关键消融显示，去掉流匹配中合并上下文条件后，WER 为 13.63，梅尔倒谱失真（Mel Cepstral Distortion，MCD，越低越好 ↓）为 7.610，说话人相似度（Speaker Similarity，SpkSIM，越高越好 ↑）为 72.61，对应完整模型为 9.14、6.847 与 78.03。主观听测由 30 名受试者完成，情感准确率用 emotion2vec 在七类空间评测，真实情感准确率则用自训 AuEmoCodec 评测而存在自评偏向，原文未提供 UTMOS、DNSMOS 等第三方神经代理指标与推理时延或实时率（Real-Time Factor，RTF ↓）实测。

**适用边界与深读导览：** 结论成立前提是 NCSSD-EmCap 的英语对话分布、平均 13.2 轮的上下文长度与 25 名说话人覆盖，未验证多语言、强口音、长对话外推与真实部署噪声下的稳定性。代码与演示在正文给出 https://github.com/AI-S2-Lab/AuEmoChat 并称将公开，但无现成权重与可试听演示页验证，附录 A 至 D 在输入中不可见而无法核对标注提示与局限细节。值得深读的线索是离散真实情感词元是否真正解耦语义与音色，以及情感锚点加权合并与分类器引导在多大程度上以可接受的信息损失换来情感一致性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/AI-S2-Lab/AuEmoChat> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 34. [口型与美感为何难以兼得：语音头像的解耦条件与偏好采样](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835899-2adc65e609/)

> 英文题目：*[VibeAvatar: Aligning Phonetic Kinematics and Human Aesthetics for High-Fidelity Talking Avatar Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835899-2adc65e609/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.8/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835899) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.18632v2.pdf)

👥 **作者与机构**

- Qilin Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Mingyu Li：机构信息未能从会议 PDF 纯文本可靠映射
- Hao Tang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 语音驱动人像视频生成的输入为一张参考人像与一段语音，输出为与语音同步且身份稳定的说话视频。现有端到端扩散路线直接以识别导向的语音特征驱动高维像素或视频潜空间的迭代时空去噪，存在三重失配。一是通用语音编码器为识别语义优化，不保留音素时序与协同发音所需的运动显著性，生成器须隐式恢复口型时序。二是标准重建目标不提供全局表现力、节奏与面部动态的人类偏好信号，口型准确不等于观感自然。三是质量增益依赖更大骨干与更多采样步，导致推理缓慢。图 2 在美学分数 ASE 与同步置信度 Sync-C 上的散点显示既有方法难以兼顾两者。

**核心思路与方法架构：** 本文增量是将语音准确性与运动美学解耦，语音准确性在条件阶段由语音运动学适配器解决，美学在后训练阶段由美学运动策略解决，保留轻量流式运动骨干。Wav2Vec 帧级特征与情感分类器提供的韵律表情先验，经分层移位注意力与可学习运动门控转为运动学条件。帧级扩散变换器经自适应层归一化逐帧注入该条件并用小窗跨帧注意力保持连贯，联合预测连续多帧的低维运动潜码，再结合参考图的身份形变与多尺度外观特征解码为 25 FPS 的 512 px 视频。第一阶段联合训练运动生成器与适配器建立口型先验，第二阶段冻结适配器仅优化早期粗粒度步的美学采样策略，后期细粒度步保持确定性以保护口型，推理为片段级预测并利用过去历史保证过渡平滑。

**关键实验与核心代价：** 在 HDTF 测试集上，同步置信度 Sync-C 越高越好指标下 VibeAvatar 为 8.639，高于 Wan-S2V 的 7.669。在同一测试集上，同步距离 Sync-D 越低越好指标下 VibeAvatar 为 6.910，低于 Wan-S2V 的 8.110。在同一测试集上，Fréchet 图像距离 FID 越低越好指标下 VibeAvatar 为 22.033，低于次优 FLOAT 的 25.848。在同一测试集上，美学分数 ASE 越高越好指标下 VibeAvatar 为 2.152，高于 Wan-S2V 的 2.102。消融显示在 HDTF 上仅加适配器后 Sync-C 从基线的 7.523 变为 8.615，而完整模型在保持同步为 8.639 的同时将视觉质量代理分数 VQA 从 3.595 提升为 3.678。代价方面，生成 10 秒 512 px 视频耗时少于 10 s 且显存约为 3 GB，参数量为 0.7B，远低于 Hallo3 的约 50 min 与约 70 GB。人工用户研究以归一化均值雷达图显示本文在口型同步、美学感知与运动多样性占优，身份相似与时序平滑保持可比，但原文未给出具体数值与置信区间，且 ASE 与 VQA 来自 Q-Align 代理模型，并非人工平均意见分 MOS。

**适用边界与深读导览：** 结论成立前提为 512 px 裁剪人脸、16 kHz 音频、25 FPS 及 HDTF 与 RAVDESS 的受限身份与场景，歌唱与风格化仅以示例视频展示而无定量口型与美学对照，长时 180 秒演示未同步给出漂移与显存曲线，效率测量未说明硬件型号与批量条件。可对照项目页示例观察爆破音闭合与跨帧表情连贯是否与表中同步与美学增益一致。值得深读的线索是分层移位注意力如何在块内双向与块间因果之间同时保留协同发音与因果性，以及截断到早期步的偏好优化如何只改全局动态而不扰动已建立的精细口型。

🔗 **开源资源**

- 论文所列链接：<https://kelu007.github.io/vibe-avatar/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 35. [变长切分如何让音频指纹对齐语义并抗住失真](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836142-1f25b98458/)

> 英文题目：*[Variable-Length Audio Fingerprinting](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836142-1f25b98458/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)；[音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836142) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.23947v2.pdf)

👥 **作者与机构**

- Hongjie Chen：Dolby Laboratories, Atlanta, USA
- Hanyu Meng：The University of New South Wales, Sydney, Australia
- Huimin Zeng：University of Illinois, Urbana-Champaign, Champaign, USA
- Ryan Rossi：Adobe Research, San Jose, USA
- Lie Lu：Dolby Laboratories, San Francisco, USA
- Joshua Kimball：Dolby Laboratories, Atlanta, USA

📌 **核心摘要**

**问题与瓶颈：** 音频指纹的作用是将音频信号映射为低维紧凑表示，使失真版本仍能通过相似指纹回溯原录音，支撑广播监测中的广告核验与去重等检索应用。现有深度方法固定切分1秒窗口与0.5秒跳长，常把词、乐句或语义单元拦腰切断，也会纳入纯静音或无关片段造成冗余计算。时间拉伸等失真会改变时长与对齐，使固定切分在查询与库之间无法逐段精确对应。更根本的困难在于表示模型只为固定长度设计，无法直接消费帧数可变的谱图并输出统一维度指纹，因而不能简单替换切分策略。

**核心思路与方法架构：** 与固定长卷积基线NAFP相比，VLAFP的增量是引入可变长双注意力与基于谱熵的变长切分，使训练与测试均可输入任意时长片段。沿一条1秒、8000 Hz单声道样本追踪，波形先经短时傅里叶变换与256个梅尔滤波器组变为谱图A，维度为T行256列，其中T随样本数n变化，1秒约30帧。线性层把频带映射到256维初始嵌入，再经L = 4个块交替做帧间自注意力与帧到片段交叉注意力，前者保持T长度并融合上下文，后者以H = 8个片段嵌入为查询、以帧嵌入为键值把T帧压缩为8个片段表示。最终对8个片段表示做均值池化并做L2归一化，得到256维指纹z，直接决定下游内积检索得分。训练采用有监督对比学习，以点积相似度除以温度系数τ = 0.05构造目标，推理在商业广播检索中仍用内积加阈值判定，在虚拟目标检索中则用多数投票把多个片段命中融合为音频级判定，两处相似度分工不同。切分依据谱熵窗口均值与标准差计算新帧z分数，当z分数≤θ时扩窗，当z分数>θ或达到Tmax = 5秒时封段，Tmin = 0.5秒保底，θ = 0恰退化为0.5秒固定切分，θ = +∞恰退化为5秒固定切分。

**关键实验与核心代价：** 在商业广播检索的FMA子集上，VLAFP的F1为75.19%，高于NAFP的69.55%，其精确率为81.00%，同样高于NAFP的75.84%。同一任务的LibriSpeech子集上，VLAFP的精确率、召回率与F1为50.19%、44.06%与46.93%，分别高于NAFP的44.74%、33.37%与38.23%。在虚拟目标检索的FMA库上，1秒查询的Top-1命中率为VLAFP 59.55，高于NAFP 53.85，10秒查询时两者为99.20与99.15，差距收窄。消融显示去掉自注意力后FMA的F1从75.19%变为64.47%，去掉交叉注意力后变为70.73%，1秒查询命中率则分别从59.55变为51.90与51.35。代价方面VLAFP参数量为12.2 M，小于NAFP的16.9 M，单轮训练耗时为773.9秒/轮，短于NAFP的1186.6秒/轮，但单段推理为78.2 ms/段，长于NAFP的22.8 ms/段，仍小于500 ms的最小分段时长。全文无人工主观听测，仅用精确率、召回率、F1与Top-1命中率等检索指标报告，未涉及MOS与UTMOS/DNSMOS等感知代理指标。

**适用边界与深读导览：** 上述结论成立于合成失真链为时间拉伸、背景混音与脉冲响应卷积，阈值按每种方法取F1最大处，语料覆盖音乐、朗读语音与通用音频的公开集。未覆盖的情形包括超过5秒的长段直接建模、严格流式或端侧实时约束下的延迟，以及关键词识别等分类任务，附录中VLAFP在SpeechCommand上准确率仅40.00%，低于wav2vec2的96.23%与HuBERT-large的95.29%，提示指纹表示不直接迁移到多类语义分类。论文未提及音频演示页与可试听样例，无法对照听感验证失真强度，阅读时值得紧扣可变长切分与变换器结构各自贡献的分离方式、θ取值对段长与存储的权衡，以及固定长评测是否低估可变长优势这条线索深入核查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 36. [无三元组时如何让音乐舞蹈听懂文字指令](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835954-d19c11be51/)

> 英文题目：*[TeMuDance: Contrastive Alignment-Based Textual Control for Music-Driven Dance Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835954-d19c11be51/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835954) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.17005v1.pdf)

👥 **作者与机构**

- Xinran Liu：University of Surrey, Guildford, Surrey, UK
- Diptesh Kanojia：University of Surrey, Guildford, Surrey, UK
- Wenwu Wang：University of Surrey, Guildford, Surrey, UK
- Zhenhua Feng：Jiangnan University, Wuxi, Jiangsu, China

📌 **核心摘要**

**问题与瓶颈：** 输入为音乐片段与自由文本提示，输出为 4 秒、120 帧、52 关节点的 SMPL-X 三维舞蹈序列，要求同时满足节拍对齐与文本语义执行。现有音乐到舞蹈模型能保证真实感与音频动作对齐，但只能接受流派标签等粗粒度条件，无法执行走位、踢腿、举手等细粒度指令。根因在于数据天然割裂，音乐舞蹈数据有节奏但无文本标注，文本动作数据有语言监督但无伴随音乐，缺少音乐文本动作三元组使联合学习无直接监督，离散量化还易把语义动作切成孤立片段而破坏音乐融合。

**核心思路与方法架构：** 与最接近的 TM2D 双峰量化基线相比，本文增量是保留连续扩散舞蹈主干并冻结，用动作居中对比对齐加零初始化残差分支实现文本转向，避免离散码本的 piecewise 拼接。沿一条样本看，4 秒动作表示为 \(\boldsymbol{x} \in R^{k \times F}\)，其中 \(F = 319\)，音乐编码为时间对齐特征 \(\boldsymbol{c}_M\)，文本经 BERT 编码投影为 \(\boldsymbol{c}_E \in R^{N \times H}\)。空间分层动作编码器把通道按 7 个身体部位分组建模局部动力学再融合为 \(\boldsymbol{h}_t\)，去噪解码器每层用自注意力建模时间、用交叉注意力分别注入音乐或文本条件、用 FiLM 调制时间步 \(t\)。检索用余弦相似度在冻结编码器建的动作中心库中找最近邻并补全缺失模态，融合用交叉注意力与残差相加实现，阈值 0.8 以下用空条件替换。主干冻结、控制分支与零线性层可训练，推理用分类器无关引导在 \(T = 1000\) 步 DDPM 采样下调节音乐与文本权重，属于离线整段生成而非流式实时约束。

**关键实验与核心代价：** 在 FineDance 音乐到舞蹈评测中，TeMuDance 的手部 FID（越低越好 ↓）为 \(15.90 \pm 3.28\)，低于 LODGE 的 \(18.36 \pm 2.10\)，身体 FID 为 \(23.41 \pm 1.78\)，低于 FineNet 的 \(23.59 \pm 3.56\)，节拍对齐分数 BAS（越高越好 ↑）为 \(0.2342 \pm 0.0057\)，高于 LODGE 的 \(0.2327 \pm 0.0050\)。在 AIST++ 泛化评测中，TeMuDance 的动力学特征 FID_k 为 32.14，落后于 DiffDance 的 24.09 与 Bailando 的 28.16，不计真实参考时位列第三，手工特征 FID_m 为 17.62，仅次于 Bailando 的 9.62，不计真实参考时位列第二，动力学多样性 5.92 低于 Bailando 的 7.83 与 DiffDance 的 6.02，手工多样性 6.23 低于 Bailando 的 6.34，BAS 为 0.2427 为该列最高。在 8 条提示的运动学原语成功率 KPS 上，轨迹族提升为 +60.0%，姿态族提升为 +42.5%，其中 walk_move 提示成功率 100.0% 对空文本 20.0% 提升 +80.0%。代价上文本开启且音乐引导为 3 时 BAS 为 0.2141，低于同引导无文本的 0.2342，PFC（越低越好 ↓）为 0.29，高于无文本的 0.19，用户偏好对 Bailando 为 85.4%，对 TM2D 编舞连贯性为 75.0%。

**适用边界与深读导览：** 结论成立前提是依赖 FineDance 与 HumanML3D 的动作分布可桥接、4 秒短片段评测与自定运动学谓词阈值，未覆盖长编舞连贯性、开放词汇外指令、多人交互与端侧实时部署，论文未提供延迟吞吐与可听演示对照。深读时值得紧扣检索接受率与双流权重如何在节拍保真与语义转向之间分配预算，并核查旋转与时序谓词在音乐本身已能诱发动作时的增益是否稳健，AIST++ 部分正文概括与表格逐列数值存在口径差异需以表格为准。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 37. [压缩编码器如何变得适合自回归语音建模](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835963-fa0c183415/)

> 英文题目：*[Rethinking Speech Codecs: From Compression to Autoregressive Generative Modeling](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835963-fa0c183415/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835963) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.04237v1.pdf)

👥 **作者与机构**

- Yazheng Yang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文处理语音编解码与语音语言建模衔接问题，输入为原始波形 \(x = [x_1, x_2, \dots, x_T]\)，输出为多层离散词元 \(y\) 及重建波形 \(\hat{x}\)，下游供自回归大语言模型继续预训练与生成。现有神经语音编解码器以重建保真与感知质量为目标，采用残差向量量化（RVQ）指将隐向量映射为多码本整数索引以压缩重建等多层量化，但未约束词元序列的条件依赖与时间一致性。词元频率与秩的关系偏离文本中常见的齐普夫定律（Zipf's Law）指词频与排名成幂律反比的结构性规律，可指示序列是否适合下一词元预测，且 XCodec 终帧率仍为 50 Hz，远高于对应文本的紧凑节奏，增加了跨模态对齐与自回归学习的负担。

**核心思路与方法架构：** 与保留编码器、量化器、解码器及重建加对抗损失的最接近压缩基线相比，实质增量是训练中新增自回归正则器与对语义层更激进的异构降采样，基线结构与重建目标予以保留。沿一条 1 秒 16 kHz 采样音频样本看，编码器将其映射为隐特征序列 \(z = [z_1, \dots, z_N]\)，其中 \(N \ll T\)，量化模块输出离散索引 \(y = [y_1, \dots, y_N]\)，解码器由 \(y\) 重建 \(\hat{x}\)，训练目标为 \(L = L_{ori} + \lambda L_{AR}\)，其中 \(L_{AR} = -\sum_{t=1}^{N-1} \log P(y_{t+1}|y_{\le t}; \psi)\) 为下一词元预测负对数似然，\(\lambda\) 取 1。为使离散索引可微，编码器输出与码本 \(C = \{c_1, \dots, c_K\}\) 间用温度 \(\tau\) 为 0.01 的负距离 Softmax 计算软分配 \(p_t(i)\)，\(\tau \to 0\) 时逼近独热选择，软分布送入 6 层、隐维度 2048、16 注意力头的轻量 Transformer 自回归解码器以回传梯度。语义首层经窗内平均池化降至 6.25 Hz，声学层保留 12.5 Hz，训练时该解码器与编码器及量化模块联合优化，推理时编解码器产生词元供语音语言模型以延迟模式自回归解码，冻结范围与可训练总量论文未说明，直击词元不可预测与语义节奏过密的根因。

**关键实验与核心代价：** 在以 XCodec 为基座的大规模语音语言模型延续预训练对比中，StoryCloze 准确率（%，越高越好 ↑）上 XCodec:ARDDS 为 70.1，高于 XCodec 的 63.7。在 TopicStoryCloze 准确率（%，越高越好 ↑）上 XCodec:ARDDS 为 76.9，高于 XCodec 的 72.3。在 AIShell-I 字错误率（CER，指参考汉字数分母下的每单位错误次数，越低越好 ↓）上 XCodec:ARDDS 为 2.5，低于 XCodec 的 5.2。在 SeedTTS 词错误率（WER，指参考词数分母下的每单位错误次数，越低越好 ↓）上 XCodec:ARDDS 为 2.3，低于 XCodec 的 4.7。消融显示完整模型在 StoryCloze 上为 70.1，高于去掉自回归正则的 67.0，也高于去掉异构降采样的 67.1，表明两部分联合起效。压缩质量侧感知语音质量评估（PESQ，越高越好 ↑）窄带分上完整模型为 3.53，与去掉两部分基线的 3.50 基本相当，未见系统性退化。听感方面论文仅报告神经网络代理自然度指标（UTMOS，越高越好 ↑）完整模型为 4.30，未提供人工主观平均意见分（MOS）或成对比较平均意见分（CMOS）听测与听众数，另以 6 例英汉频谱图定性示意重建一致。代价侧附录显示 6.25 Hz 可稳定训练而 3 Hz 承诺损失大幅波动，原文未披露推理时延或实时因子（RTF，越低越好 ↓）。

**适用边界与深读导览：** 结论成立前提是编解码器在 LibriSpeech 与 Common Voice 23 中文子集统一重采样至 16 kHz 上训练，语音语言模型在约 400k 小时中文语音上以交错、识别与合成 90:1:1 动态采样及延迟生成延续训练，未覆盖多语种、噪声混响、流式实时部署与单层有限标量量化之外的广泛架构。深读值得追踪自回归约束如何从 1 元到 7 元重塑词频秩分布，以及语义降采样与声学层保留的分工在可懂度与音色相似度之间形成何种权衡。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 38. [双轨音乐分词器如何同时支撑可预测与可重建](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836425-3082a56928/)

> 英文题目：*[DuoTok: Source-Aware Dual-Track Music Tokenization for Vocal-Accompaniment Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836425-3082a56928/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836425) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2511.20224v3.pdf)

👥 **作者与机构**

- Rui Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiyue Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Jiahe Lei：机构信息未能从会议 PDF 纯文本可靠映射
- Kangdi Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Weixiong Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Junyu Dai：机构信息未能从会议 PDF 纯文本可靠映射
- Tao Jiang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 双轨人声伴奏生成要求把混合波形变为两路时间对齐的离散序列，分别承载人声与伴奏并保持同步，以支撑条件生成与分轨编辑。重建导向编解码器保留微观声学细节，但序列变异大而难于建模。语义导向分词器更易预测，却易丢失音色质感与跨轨对应。现有共享码本易纠缠双轨，分离优先路线又把跨轨结构甩给语言模型，缺失的是同时兼顾可预测性、可重建性与跨轨结构的分词接口，而非单纯压缩器。

**核心思路与方法架构：** 核心直觉是先在连续空间塑造源感知与歌词对齐结构，再做硬路由离散，最后把高保真渲染交给扩散解码器，使离散接口只保留利于建模的结构信息。Stage 1 以 BEST-RQ 自监督预训练建立语义基础，Stage 2 以特征替换噪声注入高斯扰动并联合谱重建、音乐源分离正则与 ASR 歌词对齐头塑造源感知结构，Stage 3 冻结编码器只学习人声与伴奏双码本硬路由量化，Stage 4 冻结分词器训练按轨扩散解码器预测 ear-VAE 隐变量并重建波形。该设计以 25 Hz 发射率与 2×32768 码本在 0.75 kbps 超低码率下运行，直击量化器在欠结构表示上强行建模与离散空间背负微观细节的根因。

**关键实验与核心代价：** 在总体基准比较中，尤其关注与 MuCodec（LeVo）的同码率段比较，DuoTok 的码本归一化每词元比特数 cnBPT 为 0.48，低于 MuCodec（LeVo）的 0.50，同时 Mel 距离为 0.95，低于后者的 1.37，码率感知互补指标 cnBPS 为 24.0，低于后者的 25.0，表明增益并非每词元归一化假象。在同一 MTT Top-50 探测上，DuoTok 的 AP 为 0.35，高于 MuCodec（LeVo）的 0.26。在固定 Qwen2-1B 主干与 30 s 上下文的无条件双轨建模中，DuoTok 平均 cnBPT 为 0.483，低于 MuCodec（LeVo）的 0.501，人声条件伴奏预测中为 0.464，低于后者的 0.488。在匹配解码器盲听 MOS（主观平均意见分）上，人声 DuoTok 为 3.66 ± 0.05，高于 MuCodec（LeVo）的 1.51 ± 0.09，但低于原始录音的 4.61 ± 0.12，客观 PESQ（语音质量感知评估）以 1.76 高于 1.28，STOI（短时客观可懂度）以 0.55 高于 0.35，方向一致。代价侧去除编码器冻结使平均 cnBPT 从 0.4832 恶化至 0.6004，影响最大，而音乐源分离正则主要改善保真度并伴随小幅可预测性代价，四阶段流水线与扩散渲染解耦则以额外解码器训练换取离散接口的建模友好性。

**适用边界与深读导览：** 结论成立依赖伪干声构建的双轨输入与超低码率区间，跨分离器与交叉污染检查仅降低单管线伪影风险，未消除伪干声固有偏差，且重建质量随扩散解码器容量变化。标签探测 AP 仅证明控制相关属性可及，不应理解为广义音乐理解。下文值得核查的是硬路由双码本是否真正带来跨轨对应增益，还是仅简化局部统计，以及噪声正则与冻结策略各自的贡献边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 39. [口语函数调用如何超越传统口语理解](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836468-b6f1d6ceb7/)

> 英文题目：*[Spoken Function Calling: A New Perspective on Spoken Language Understanding for Large Audio Language Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836468-b6f1d6ceb7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836468) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.05126v2.pdf)

👥 **作者与机构**

- Yuezhang Peng：Shanghai Jiao Tong University, Shanghai, China, Token Foundry, Alibaba Group, Hangzhou, China
- Yuxin Liu：Shanghai Jiao Tong University, Shanghai, China
- Changfeng Gao：Token Foundry, Alibaba Group, Beijing, China
- Zhifu Gao：Token Foundry, Alibaba Group, Hangzhou, China
- Qian Chen：Token Foundry, Alibaba Group, Hangzhou, China
- Xiangang Li：Token Foundry, Alibaba Group, Hangzhou, China
- Xie Chen：Shanghai Jiao Tong University, Shanghai, China, Shanghai Innovation Institute, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 任务型对话中的口语理解 (Spoken Language Understanding, SLU) 需要从用户语音抽取语义，传统做法是意图分类加槽位填充。原文将该路线形式化为输入原始语音与预定义意图槽位候选集合，输出意图标签与槽位名加槽位值集合。该路线经域内监督微调记忆闭集规则后表现较好，但在开放域上下文学习 (In-Context Learning, ICL) 下难以利用动态描述理解新任务。根本困难在于意图与槽位规则解耦，重叠候选存在边界歧义，例如 time 与 start_time 的映射选择，语音中的省略、冗余与自我纠正进一步加剧歧义，长音频的识别误差传播与长程语义对齐也构成主要障碍。

**核心思路与方法架构：** 与传统 SLU 对照，实质增量是提出口语函数调用 (Spoken Function Calling, SFC)，保留语义抽取目标，但以遵循 OpenFunction 协议的函数定义模式约束解码，并显式引入环境上下文补足口语省略，缺失参数以 NAN 占位触发后续补全。沿单样本看，在 Paris 且日期为 2024-07-19 19:04:19 的环境下，用户说出在 Paris 于 7 月 20 日 15 时添加牙医日程的语音，模型在可用函数池中选中 add_schedule，并按该函数的 content、time、location 槽位填入对应值，而不在全局槽位集合中自由选择。实现上先由 Gemini-2.5 Pro 整理 300 个日常工具，再由 GPT-OSS-120B 驱动的查询、标签与语音智能体合成查询、标注与口语化改写，并经 IndexTTS-2 结合 LibriSpeech 音色合成语音。训练仅更新 Qwen2.5-Omni-7B 的大语言模型主干，冻结视觉编码器、音频编码器与发音模块，后训练采用组相对策略优化，以函数名、参数键与参数值三路细粒度奖励替代完全匹配奖励。

**关键实验与核心代价：** 在 SFC-Bench 的 Level 1 子集 Test-ID 划分总体准确率上，Qwen2.5-Omni-7B 语音输入 ICL 设置下传统 SLU 为 53.88，SFC 为 63.86，SFC 高于 SLU。在同一子集 Test-OOD 划分总体准确率上，同一模型的 SLU 为 50.16，SFC 为 68.54，SFC 高于 SLU。在 SFC Test-ID 总体准确率上，Qwen2.5-Omni-7B 基座为 48.80，SpokenFC-7B 为 75.10，SpokenFC-7B 高于基座。在同一指标上，GPT-4o-Audio 为 68.30，Gemini-2.5-Pro 为 69.00，SpokenFC-7B 高于两款闭源模型。文本到语音管线对比上，原文报告 Qwen3-32B 从 Oracle 文本输入的 64.02% 变为语音管线的 48.96%，文本高于语音，管线统一采用 Whisper-Large-V3-Turbo，其词错率 (Word Error Rate, WER ↓) 为 13.69%。难度升级带来退化，原文报告 GPT-4o-Audio 从 Level 1 的 80.27% 变为 Level 3-2 的 30.31%，Level 1 高于 Level 3-2。主导消融显示 SFC Test-ID 总体准确率上，完全匹配奖励为 73.08，细粒度奖励的 SpokenFC-7B 为 75.10，细粒度高于完全匹配。具体工程代价上后训练基于 Llama-Factory 与 MS-SWIFT 仅微调大语言模型主干，同一指标上 BF16 精度为 72.83，FP16 的 SpokenFC-7B 为 75.10，FP16 高于 BF16，原文将其归因于更高尾数精度减少长 JSON 生成的累积舍入误差并稳定梯度。采样开销上采样数 N = 8 为 67.40，N = 32 的 SpokenFC-7B 为 75.10，N = 32 高于 N = 8，但继续增大采样后域内增益趋平且域外泛化受损，基础识别上基座 WER 为 8.44，SpokenFC-7B 为 8.30，SpokenFC-7B 低于基座，原文未披露 GPU 型号与显存占用数值。

**适用边界与深读导览：** 结论成立依赖合成语音与受控工具集，训练仅用域内函数合成的 4,499 条训练样本，评估覆盖域内 1,986 条与域外 593 条，训练、验证与测试说话人严格隔离，但均为合成语音而非真实噪声或多轮打断对话，作者自述域外集多样性略低于域内集。值得深读的线索是结构化模式约束何时消除槽位歧义而何时仍出现幻觉补全与自然语言追问，以及细粒度奖励的密集反馈与采样数增加如何在域内收益与域外泛化之间权衡。

🔗 **开源资源**

- 论文所列链接：<https://github.com/QwenAudio/FunResearch/tree/main/SpokenFC> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 40. [从真实流行录音直达主音谱的音频到总谱转谱](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835653-6bbdd25089/)

> 英文题目：*[Audio-to-Score Transcription using Pre-trained Features, Data Augmentation, and the New SheetSage-A2S Dataset](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835653-6bbdd25089/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835653) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.06165v3.pdf)

👥 **作者与机构**

- Eoin Cummins：University College Dublin, Dublin, Ireland
- Zhongyi Huang：Guangxi Normal University, Guilin, China
- Alexandre D'Hooge：Great Bay University, Dongguan, Guangdong, China
- Zhuoru Mo：Shenzhen University, Shenzhen, China
- Yaolong Ju：Great Bay University, Dongguan, Guangdong, China

📌 **核心摘要**

**问题与瓶颈：** 音频到乐谱转录以复音音频为输入，目标是直接生成人可读的乐谱符号，而非常见自动音乐转录中的 MIDI 或钢琴卷帘等音符级中间表示。现有路线分为经 MIDI 中转的模块化方案与端到端直译方案，前者经多阶段累积误差，后者多依赖卷积编码器加自回归解码器。以往端到端研究集中于西方古典音乐的合成录音，对真实商用录音的泛化能力存疑，且未利用预训练音乐表示与数据增强，流行音乐领谱转录几乎空白。领谱指只记录演唱旋律与和弦标记的简约乐谱形态，其用户标注在节奏粒度和和弦标注习惯上差异大，相对八度记谱与节拍到时间的对齐也带来额外困难。

**核心思路与方法架构：** 与最接近基线相比，本文保留自回归 Transformer 解码器生成 `**kern` 符号的总体框架，将卷积编码器替换为冻结的预训练音乐特征提取模型 MuQ，并把解码器前馈维度从 256 扩大到 1024 且由后归一化改为前归一化，同时以离线音高平移与时间伸缩扩增训练集。沿一条样本看，24,000 Hz 重采样音频经冻结 MuQ 取最后一层隐状态得到每秒 25 个向量，再经线性投影把 1,024 维降至 256 维并做层归一化，叠加一维正弦位置编码后作为交叉注意力记忆送入 8 层解码器。解码器以已预测词元为自回归条件，经贪心解码逐词输出旋律与和弦词元。训练以交叉熵为目标，在 SheetSage-A2S 上另加 0.1 标签平滑，数据增强对每个训练对生成 6 个变体再加原样本共 7 倍，每种音高平移独立采样 1 个时间伸缩因子，符号目标随之移调。

**关键实验与核心代价：** 在 Quartets 同一划分与符号错误率（Symbol Error Rate，SER，越低越好）指标下，基线 [1] SER 为 15.3，本文最终模型 SER 为 4.98，低于基线，原文称相对误差降低 67.5%。在 SheetSage-A2S 同一划分与 SER 指标下，基线 SER 为 66.85，本文最终模型 SER 为 20.92，低于基线。在 SheetSage-A2S 同一划分与旋律 SER 指标下，基线旋律 SER 为 106.88，本文最终模型旋律 SER 为 38.62，低于基线。在 SheetSage-A2S 同一划分与和弦 SER 指标下，基线和弦 SER 为 64.12，本文最终模型和弦 SER 为 22.28，低于基线。消融显示 1,024 维前归一化基线已将 Quartets SER 降至 8.48 且将 SheetSage-A2S SER 降至 53.70，加入冻结 MuQ 后进一步降至 7.16 与 25.39，数据增强带来最后增益。本文无人工主观听测，仅以 SER 与分声部 SER 评价。代价是训练集扩大至 7 倍，且 MuQ 每秒输出 25 个向量，高于基线卷积编码器约每秒 5.38 个，论文未披露参数量、显存与时延实测。

**适用边界与深读导览：** 结论成立前提是演唱人声为主的流行领谱、经八度推断筛选的高置信片段，以及词级 `**kern` 评价与贪心解码设置，对器乐主旋律、非三和弦复杂和声与精确时值边界仍易失效，重复同音与装饰音的合并或切分问题突出。数据集不分发受版权音频，仅提供 `**kern` 标注、YouTube 链接、时间戳与预计算特征，与 Million Song Dataset 的重叠因命名不一致而难以量化。下文值得核查的是八度假设筛选如何塑造数据分布，冻结 MuQ 表示在古典与流行上的增益差异来源，以及用户标注风格不一致对 SER 的惩罚程度。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 41. [语义改写加语音重合成如何实现稳健语音水印](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835732-d09932f190/)

> 英文题目：*[SSTMark: Robust Training-Free Semantic-Level Speech Watermarking](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835732-d09932f190/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频水印](/audio-research-portal/papers/?concept=task.watermarking)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835732) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.17592v1.pdf)

👥 **作者与机构**

- Kuan-Lin Chu：CITI, Academia Sinica, Taiwan, ROC
- Jun-Cheng Chen：CITI, Academia Sinica, Taiwan, ROC
- Chun-Shien Lu：IIS, Academia Sinica, Taiwan, ROC

📌 **核心摘要**

**问题与瓶颈：** 语音水印的任务是以可验证的来源证据标记合成语音，输入为提示文本 \(p\)，输出为携带水印的语音波形，验证时需从可疑语音 \(s_{sus}\) 中判定水印是否存在。现有主流路线在波形或频谱等信号级表示中嵌入并验证水印，依赖细粒度声学模式的精确保留。常见后处理虽保留可懂度与核心语义，却会大幅改变声学细节，从而削弱或抹除验证证据，导致检出率下降，这是信号级绑定在部署中的主要鲁棒性瓶颈。

**核心思路与方法架构：** 与最接近的后处理信号级基线相比，SSTMark 保留生成器外挂式后处理封装与免训练特性，改动是将嵌入与验证域从声学信号层搬到语义文本层，以语音转文本、密钥条件文本改写与文本转语音重合成实现来源绑定，从而降低对声学细节精确保留的依赖。沿一条具体样本看，LibriSpeech 提示经 SpeechGPT 生成预语音 \(s_{pre}\)，重采样至 16 kHz，Whisper Large-v3 将其转录为 \(x_{pre}\)，如 The evidence is very strong。文本水印算子在词性过滤后为每个词元计算密钥条件编码 \(b_i = RandomBinary(h(k) \oplus h(x_i) \oplus h(x_{i-1}))\)，以 BERT 生成同义候选集 \(C\)，仅当句子级相似度 \(S_{sent}\) 与词级相似度 \(S_{word}\) 分别满足 \(S_{sent} \ge \tau_{sent}\) 与 \(S_{word} \ge \tau_{word}\) 时保留为 \(C'\)，其中 \(\tau_{sent}\) 固定为 0.83，\(\tau_{word}\) 默认取 0.7，从 \(C'\) 中选比特为 1 且词级相似度最高者替换，得到 \(x_{wm}\) 如 The evidence is quite strong，再以对应预语音为参考音频经 CosyVoice 重合成为 \(s_{wm}\)。验证时对可疑语音同样转录得 \(x_{sus}\)，以相同密钥规则计算 \(z = (\hat{p}-p_0)/\sqrt{p_0(1-p_0)/N}\)，其中 \(p_0\) 为 0.5，\(\hat{p}\) 为比特 1 占比，\(N\) 为编码词元总数，阈值在 1000 个干净非水印样本上按误报率 (false positive rate, FPR) 为 1% 与 0.1% 分别标定并固定用于全部攻击，全链路中语音转文本、文本转语音与 BERT 均冻结且无需生成器内部对数几率或隐状态，属离线封装而非流式。

**关键实验与核心代价：** 在 AudioMarkBench 信号处理编辑、固定 FPR 为 1% 条件下，平均检出率 (true positive rate, TPR) 上 SSTMark (Ours) 为 90.2%，论文摘要称较 SOTA 基线平均提升 4.6%，论文正文汇总其在可比可学习基线中平均最高，而无攻击时 SSTMark 为 91.0%，低于基线的 100.0%，构成主要代价。在压缩与神经编解码编辑、同样 FPR 为 1% 条件下，SSTMark 平均为 90.0%，论文摘要称较 SOTA 基线平均提升 16.9%，在 FPR 为 0.1% 时分别从 90.2% 与 90.0% 变为 83.4% 与 82.6%，保持稳定。保真方面，弗雷歇音频距离 (Fréchet Audio Distance, FAD, 越低越好 ↓) 上 SSTMark 为 0.001，说话人相似度为 0.985，随 \(\tau_{word}\) 从 0.9 放宽至 0.6，BLEU-4 从 0.808 变为 0.554，BERTScore 从 0.984 变为 0.955，而说话人相似度稳定在 0.985 附近。对抗方面，在 HopSkipJumpAttack 查询预算 \(Q\) 为 100 时，成功对抗样本与水印音频间的尺度不变信噪比 (scale-invariant signal-to-noise ratio, SI-SNR, 越高越好 ↑) 上 SSTMark 为 2.688，低于 AudioSeal 的 48.420，感知语音质量评估 (perceptual evaluation of speech quality, PESQ, 越高越好 ↑) 上 SSTMark 为 1.142，低于 AudioSeal 的 4.088，表明移除水印需引入更大失真。消融显示将文本转语音骨干由 CosyVoice 换为 F5-TTS 后信号处理平均从 90.2% 与 83.4% 变为 84.7% 与 75.4%，将语音转文本骨干由 Whisper 换为 Canary-1B-v2 后变为 84.7% 与 73.0%，均低于默认配置但仍稳定，全程免训练且未报告实时因子或推理时延，也未做人工主观听测，仅以客观代理指标与文本指标评估。

**适用边界与深读导览：** 结论成立依赖语音足够长且可懂以保留可恢复文本、收发共享同一水印密钥 \(k\) 且检测阈值按干净语音标定后固定，短语音、强失真致转录失败或密钥失配时未验证。补充材料提供 10 个匿名演示音频共 5 对非水印与水印样本，可对照语义保留与重合成音色，论文未提供人工主观听测分数，短时语音鲁棒性作者已明确列为未来工作。后续值得紧盯语义保留与可嵌入检出空间的权衡，以及转录误差如何传导至密钥条件比特偏置的可恢复性，这决定了语义级水印在真实部署中的失效边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 42. [看脸说话：表情感知如何改变对话语音合成](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835759-82c7ea3c7e/)

> 英文题目：*[Let Me Look at You: Advanced Facial Expression Modeling for Conversational Speech Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835759-82c7ea3c7e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835759) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.24430v1.pdf)

👥 **作者与机构**

- Yifan Hu：Inner Mongolia University, Hohhot, China
- Shuwei He：Inner Mongolia University, Hohhot, China
- Rui Liu：Inner Mongolia University, Hohhot, China
- Haizhou Li：SRIBD, School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 对话式语音合成以多轮对话历史 H 与目标话语 C 为输入，输出情感与上下文适配的自然语音，VSDD-1K 统一为 25 FPS 视频与 16 kHz 单声道音频。现有路线仅依赖文本与声学上下文，辅以多尺度表示、图神经网络或大语言模型扩展数据，仍无法感知用户非言语情感信号。面部表情蕴含局部肌肉细微变化等丰富线索，但利用受限于两点：其一缺乏大规模同步语音与面部视频的自然对话数据，其二通用视觉编码器偏向图文对齐或仅覆盖口眼眉的稀疏关键点，难以捕捉全脸微表情细节。

**核心思路与方法架构：** 与最接近的 UniTalker 地标编码基线相比，FacialTalker 保留大语言模型自回归统一建模，增量是以面部动作单元组合监督的单 token 视觉量化替代通用编码，并增加视觉与语音双序列偏好约束。一帧面部图像经 ConvNeXt-Tiny 主干提取 4 级层次特征并经可学习加权融合，N 个可学习 AU 查询经交叉注意力聚焦表情区并压缩为 128 维表示，再经有限标量量化舍入为单个离散面部 token。同一轮次文本经子词编码离散化，语音沿 CosyVoice2 路线在 SenseVoice-Large 编码器后加有限标量量化离散化，说话人经预训练声纹模型提取连续表示，上述 token 连同 `<BOS>`、`<TASK>`、`<EOS>` 与 `<EMO>` 等串接送入大语言模型，推理时先预测情感类别再逐 token 生成目标语音序列，最后由语音合成器结合智能体音色、情感与语音 token 渲染波形，大语言模型具体型号与声码器结构在可见正文中未说明。

**关键实验与核心代价：** 在 MultiDialog 划分上比较说话人相似度 SIM↑ 时，FacialTalker（D）为 0.92，高于 UniTalker 的 0.90。在同一划分上比较韵律距离 PDTW↓ 时，FacialTalker（D）为 39.29，低于 UniTalker 的 42.01。在同一划分上比较情感准确率 ACC_E↑ 时，FacialTalker（D）为 0.79，高于 UniTalker 的 0.74。在 VSDD-1K 划分上比较 SIM↑ 时，FacialTalker（D）与 FT-base 均为 0.92，呈并列而非单一最高，另有 CASME II 训练的变体同为 0.92 构成三方并列。在同一划分上比较 PDTW↓ 时，FacialTalker（D）为 40.10，低于 FT-CLIP 的 43.67。在 AvaMERG 划分上比较 ACC_E↑ 时，FacialTalker（D）为 0.76，高于 FT-base 的 0.72。主观平均意见分（Mean Opinion Score，MOS，越高越好↑）由 50 名英语为第二语言的受试者在安静环境参考上下文按 1-5 分评定并给出 95% 置信区间，MultiDialog 上 FacialTalker（D）的 MOS_N 为 4.22±0.02，高于 UniTalker 的 4.13±0.02。单帧单 token 较原文称通用切分所需至少 64×64 个 token 压缩序列长度，但论文未提供 RTF 或时延实测，真实推理代价无法核验。

**适用边界与深读导览：** 结论成立前提为英语采访与面对面播客类真实对话、仅用户轮次保留面部、超过 85% 帧含有效人脸，未覆盖多语种、强噪声、智能体面部缺失与端侧实时部署场景。面部动作单元分类上 AUTokenizer 在 DISFA 上平均 F1↑ 为 0.65 居第二，在 CASME II 上为 0.75 具竞争力，数据集质量对比受原表列错位影响逐格数值无法可靠核对。值得深读的是单 token 能否在舍弃身份与背景的同时保留微表情组合语义，以及双偏好约束是否真正引导模型注视表情区而非走语音语义捷径。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 43. [CineDub 如何用整体视频实现多人对话配音与相干音效](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835913-518be2cf47/)

> 英文题目：*[CineDub: Scaling End-to-End Video Dubbing to Multi-Speaker Dialogues with Coherent Sound Effects](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835913-518be2cf47/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音配音](/audio-research-portal/papers/?concept=task.dubbing)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835913) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.15734v1.pdf)

👥 **作者与机构**

- Yusheng Dai：Monash University
- Kangdi Wang：University of Chinese Academy of Sciences
- Baolong Gao：Tsinghua University
- Yuxuan Jiang：Tsinghua University
- Weiqiang Wang：Monash University
- Qiuhong Ke：Monash University
- Jianfei Cai：Monash University

📌 **核心摘要**

**问题与瓶颈：** 野外视频配音需由未裁剪视频与文本生成与口型及韵律对齐的多人对话语音，还常需与环境音效保持声学一致。分层路线依赖唇部裁剪、人脸裁剪、主动说话人检测与说话人日志等多级预处理，任一环节在遮挡、镜头切换或多人同框时失效即导致数据难以规模化与部署脆弱。整体路线直接用全帧视觉虽简化管线，却缺乏细粒度时间线索，且多说话人特征纠缠于单一表示，出现话语归属模糊与轮次漂移。级联先配音再叠加视频到音频生成更会引入拟音模型幻觉出的类语音即鬼影语音，造成混音后可懂度与一致性双降。

**核心思路与方法架构：** 与最接近的整体基线相比，CineDub 保留直接消费未裁剪视频的扩散主干，新增将整体视觉与语义打包文本分别编码再经跨模态训练隐式关联的机制，即隐式耦合整体条件 (Implicitly-Coupled Holistic Conditioning, ICHC)，并以从环境到语言的课程与解耦文本分支支撑语音与音效联合生成。沿输入样本看，16k 原始波形经全卷积变分自编码器压缩为连续潜变量，冻结的分段音画同步编码器输出沿时间拼接的整体视觉条件，同时按时间顺序的每段说话人描述与被 `<S>` 与 `<E>` 包裹的话语拼接后经 Gemma-T5 编码为文本条件，可选的 8 fps CLIP 帧特征或 Flan-T5 音频提示构成全局语义条件，三者在扩散变换器主干中分别经交叉注意力与时序拼接自注意力融合去噪。冻结与更新边界上，仅 SynchFormer 一阶段视觉编码器明确冻结，其余编码器与主干更新状态未完全说明，模型名义参数量与可训练参数量未说明，推理为离线整段去噪而非流式因果生成，时间对齐经视觉与文本耦合隐式学习而不依赖音素时长预测。

**关键实验与核心代价：** 在自建 CineDub-Multi 多人对话配音上，兼顾转写与归属的串联说话人词错误率 cpWER (越低越好 ↓) 由 FunCineForge 的 43.47 降至 CineDub 的 13.93，声学相似性指标 MCDDTW (越低越好 ↓) 由最强可比基线 DeepAudio 的 8.15 降至 8.06，去同步分数 Desync (越低越好 ↓) 由 0.882 降至 0.255 并接近真值的 0.219，而自然度代理指标 UTokyo-SaruLab 平均意见分 (UTMOS, 越高越好 ↑) 为 2.76，未超过基线的 3.45，显示归属改善未完全转化为代理自然度优势且原文缺人工主观听测。在同一基准将语义打包转录退化为扁平拼接后，cpWER 由 13.93 升至 31.08，而词错误率 WER (越低越好 ↓) 由 13.06 升至 21.71，证实归属错误是主要退化来源。在 CineDub-SA 联合生成上，混合语音加音效的 Qwen3 转写词错误率 WERQwen 由级联基线的 53.33 降至 CineDub 的 18.65，课程消融中 GRID 的 WER 由联合训练的 13.48 降至环境到语言课程的 10.36，对应 VGGSound 的 Fréchet 距离 FDVGG 由 0.60 降至 0.53。代价上，论文未披露参数量、显存、实时率或推理时延，仅以消融显示共享文本分支与逆序课程均导致语音与音频双降。

**适用边界与深读导览：** 结论成立依赖清晰可见人脸与英语语音共存、每段说话人描述经多模态大模型生成并人工核验、音效与语音共存片段经严格筛选，重叠语音、快速镜头边界与离屏旁白仍会出现注意力漂移，论文以可视化承认该失效而未量化其频率。多语言配音、实时流式部署与真实延迟成本均未覆盖，论文提供的演示页可对照试听整体连贯性但不应视为定量证据。值得深读的是整体视觉如何同时承载口型同步与事件对齐，以及课程顺序与分支解耦在共享视觉下如何分工缓解优化冲突与注意力稀释。

🔗 **开源资源**

- 论文所列链接：<https://cinedub2026.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 44. [文本直驱音视频化身如何实现实时流式同步](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836172-0e8aad5d4c/)

> 英文题目：*[Hallo-Live: Real-Time Streaming Joint Audio-Video Avatar Generation with Asynchronous Dual-Stream and Human-Centric Preference Distillation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836172-0e8aad5d4c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 5.8/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 7.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836172) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23632v1.pdf)

👥 **作者与机构**

- Chunyu Li：Shanghai Innovation Institute；Fudan University
- Jiaye Li：Fudan University
- Ruiqiao Mei：Fudan University
- Haoyuan Xia：Shanghai Innovation Institute；University of Science and Technology of China
- Hao Zhu：Nanjing University
- Jingdong Wang：Baidu
- Siyu Zhu：Shanghai Innovation Institute；Fudan University

📌 **核心摘要**

**问题与瓶颈：** 文本驱动的联合音视频虚拟人生成以自然语言提示为输入，同时合成人物肖像视频与相匹配的语音，要求唇动与语音在时间戳级别对齐。提示中常包含场景描述、由 `<S>` 与 `<E>` 包裹的说话内容以及由 `<AUDCAP>` 描述的环境声，输出则为视频隐变量块与音频隐变量块。已有双流扩散教师模型 Ovi 能生成高质量同步结果，但在 2 个 H200 GPU 上仅达 1.27 FPS 与 93.37 s 延迟，无法交互。将其直接改为严格块因果流式推理时，视频只能看到当前及过去音频，缺失发音所需的短时未来语音线索，而激进少步蒸馏又会带来均值化伪影，损伤视觉纹理、语音自然度与跨模态一致性。

**核心思路与方法架构：** 与最接近的严格同步因果基线相比，本文保留文本条件的双流扩散主干与双分支结构，将改动集中在两处，即视频单块推进而音频同时外推未来块的异步调度，以及用多奖励加权替代等权模仿的蒸馏目标。沿一条样本看，文本提示经 T5 编码为提示嵌入，视频分支每次只去噪当前视频块噪声并提交当前块，音频分支则接收当前块噪声与额外未来块噪声拼接而成的扩展输入并同时解出当前块与暂存未来块。块时长以 Δ 度量，示例取 1 s，一个视频帧对应 r = 5 个音频词元，前视窗口 W = 1 时多揭示下一帧对应的 5 个音频词元，仅引入一个块的前视延迟。视频查询以交叉注意力访问由已提交过去音频、同步音频与暂存未来音频拼接而成的扩展键值，训练时由未来扩展块因果掩码实现可见性，推理时由滚动音视频键值缓存维持因果生成。两阶段训练先冻结教师 Ovi 并回归其轨迹以初始化流式学生，再做自回归展开并以模态解耦的分布匹配蒸馏校正漂移，视频收敛后冻结视频流参数并继续只更新音频流。

**关键实验与核心代价：** 在文本到音视频评测中，吞吐量 (Throughput, FPS, 越高越好 ↑) 从教师 Ovi 的 1.27 FPS 提高至本文的 20.38 FPS，延迟从 93.37 s 降低至 0.94 s，在 2 个 NVIDIA H200 GPU 上分别对应约 16.0 倍吞吐提升与约 99.3 倍延迟下降，原文如此报告。视觉对齐总分 (VideoAlign Overall, 越高越好 ↑) 为本文 2.32，对照 Ovi 的 2.40 与 LTX-2 的 2.45，原文描述为仅低 0.08 与 0.13，而同步置信度 (Sync Confidence, Sync-C, 越高越好 ↑) 为本文 4.72，低于 Ovi 的 5.50 与 LTX-2 的 5.82，但高于表中其余三个基线。语音可懂性的词错率 (Word Error Rate, WER, 越低越好 ↓) 为本文 0.09，对照 Ovi 的 0.04、LTX-2 的 0.05 与 JavisDiT 的 0.88。消融显示未来扩展窗口将同步置信度从严格因果的 3.87 提升至 W = 30 时的 4.33，但在 W = 15 后增益趋平，而奖励系数取 β = 2 为折中，β = 4 时同步单奖励下同步分降至 3.11，本文仅用 AudioBox 等神经代理指标评估语音自然度，未提供人工主观平均意见分 (Mean Opinion Score, MOS, 越高越好 ↑) 听测。

**适用边界与深读导览：** 结论成立依赖短前视单块流式设定与双卡 H200 实测，定性泛化展示覆盖半身、全身、多说话人与卡通风格，但长时对话、身体与相机精细控制及低成本硬件部署仍列为未来工作。深读可沿同一块追踪异步去噪提交与掩码可见性是否一致，并检验多奖励联合是否真正平衡视觉、语音与同步，还是以单项峰值掩盖其他模态回落。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 45. [跨模态一致性捷径的对抗攻击解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836519-5654c7e315/)

> 英文题目：*[Exploiting Cross-Modal Coherence Shortcuts: Adversarial Attacks on Audio-Visual Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836519-5654c7e315/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836519) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2612.01865v1.pdf)

👥 **作者与机构**

- Jiawei Liang：Shenzhen Campus of Sun Yat-sen University, Peng Cheng Laboratory, Shenzhen, China
- Xinle Wang：Shenzhen Campus of Sun Yat-sen University, Shenzhen, China
- Xianghao Jiao：Shenzhen Campus of Sun Yat-sen University, Shenzhen, China
- Xiaochun Cao：Shenzhen Campus of Sun Yat-sen University, Peng Cheng Laboratory, Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 音视频伪造检测需判断语音与人脸运动是否同步伪造，输入为视频流与音频波形对，输出为真伪判定。主流路线利用语音与唇动的时间一致性建模真伪，真实样本对齐集中且居中，伪造样本常偏离中心或分散。论文的经验观察指出，多类检测器共享同一同步统计量作为判别线索，而非各自独立证据。若该线索可被扰动重塑，检测器会将伪造判为真实或将真实判为伪造，形成共用攻击面。瓶颈在于一致性既是有效特征，也可能成为过度依赖的快捷方式。

**核心思路与方法架构：** 与直接攻击检测器对数几率的基线不同，本文保留预训练音视频编码器不变，仅优化输入扰动以改变一致性先验。对单条样本，视频帧序列与音频序列先经 AV-HuBERT 编码器得到时间同步特征并做 ℓ2 归一化，再在半径 r = 15 的局部窗口内计算余弦相似度除以温度 τ = 0.07，经行级 Softmax 得到每帧对邻近音频偏移的对齐分布。分布以两项汇总为一致性分数：偏离中心的期望绝对偏离与衡量分散程度的对齐熵，前者捕捉偏移，后者捕捉不确定性，二者相加取负得到越高越居中集中越像真实的分数。攻击以符号 s = 2y - 1 统一伪造逃逸与真实误报，在模态级 ℓ∞ 约束下用 3 步符号梯度迭代更新视频与音频扰动，其中 εv = 2/255 ≈ 0.008，εa = 0.008，编码器参数不更新。

**关键实验与核心代价：** 在 FakeAVCeleb 基准的联合攻击下，SpeechForensics 的平均精度（average precision，AP）干净为 0.998、对抗为 0.352，ROC 曲线下面积（area under ROC curve，AUC）干净为 0.998、对抗为 0.149，绝对下降 ΔAP = 0.646 与 ΔAUC = 0.849 均为五类检测器中最大；次强为 AVH-Align（unsup）的 ΔAP = 0.487 与 ΔAUC = 0.632。扰动模态对比显示联合扰动优于单模态，平均 ΔAP 从音频单独的 0.234 与视频单独的 0.548 提高到联合的 0.646，平均 ΔAUC 从 0.301 与 0.629 提高到 0.849，同一任务与指标下排序为 AV > V > A。先验消融显示完整目标在 RVFA 上 ΔAP = 0.3209，高于去掉熵项的 0.1973 与去掉偏离项的 0.2284，表明两项互补。代价方面，增加优化步数在低步区提升后趋于饱和，扰动视觉上难以区分，但论文仅以视频帧与梅尔频谱图定性展示，未提供人工主观听测与神经代理指标验证。

**适用边界与深读导览：** 结论成立前提是受限灰盒或黑盒威胁模型、FakeAVCeleb 的五类划分与口部裁剪视频加全波形音频的处理，未覆盖其他数据集、压缩后处理、实时部署与防御后性能。跨主干迁移在同族内较强而在规模与版本同时变化时减弱，RVFA 类因保留真实人脸运动而在部分模型上更难操纵。深读时可沿对齐分布的窗口归一化与两项统计如何分别驱动中心性与集中性来核查扰动方向，并对照模态联合与单模态的差距理解一致性瓶颈的成因。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 46. [双螺旋如何让唇形在多轮交互中修复带噪语音](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836602-d42b68324c/)

> 英文题目：*[DoubleHelix: Structured Cross-Modal Fusion for Audio-Visual Speech Recognition with LLMs](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836602-d42b68324c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836602) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.29112v1.pdf)

👥 **作者与机构**

- Ziwei Cheng：Software College of Northeastern, University, Shenyang, Liaoning, China
- Zhenhua Tan：Software College of Northeastern, University, Shenyang, Liaoning, China
- Zhuomin Zhu：Software College of Northeastern, University, Shenyang, Liaoning, China

📌 **核心摘要**

**问题与瓶颈：** 音视频语音识别以带噪语音声学信号与唇部运动视频为输入，以文本转写为输出，要求在音频退化时仍能利用视觉信息保持识别。现有主流路线把融合做成单步操作，拼接、单轮交叉注意力与单遍 Conformer 融合只做一次特征组合，可靠性加权只降低退化模态权重而不修复退化表示。当音频被 babble 噪声严重污染时，有用的语音信息被直接丢弃，视觉模板无法回补音频，造成极端信噪比下性能崩塌。

**核心思路与方法架构：** 与最接近基线 LLaMA-AVSR 与 MMS-LLaMA 相比，本文保留 Whisper 加 AV-HuBERT 双编码器与 LLaMA 解码器的编码器加大语言模型范式，把差异集中在融合模块本身，用 3 轮结构化交互加质量感知修复替代单步早期融合。沿一条样本看，音频特征 \(X_a\) 与视觉特征 \(X_v\) 均为 \(R^{T \times D}\) 且 \(D = 1024\)，经层归一化与前向或翻转后向一维卷积投影后进入 \(K = 3\) 轮旋转精炼，每轮一侧流旋转而另一侧锚定，再经可学习配对矩阵与全局注意力加局部分支以 0.7 与 0.3 非对称权重合成螺旋表示。质量传感器从音频估计损伤分，再以阈值门控决定是否调用视觉模板合成修复特征，融合表示 \(Z\) 经线性投影拼接入指令嵌入后由 LLaMA-3.2-3B 解码。训练时双编码器冻结，只更新融合模块与 LoRA 参数，大语言模型以 4 位精度载入，推理时按同一门控做条件修复后自回归生成。

**关键实验与核心代价：** 在 LRS3 干净集上，DoubleHelix 的词错率 (WER, Word Error Rate, 越低越好 ↓) 为 0.68%，低于同主干 MMS-LLaMA 的 0.72%，相对改善为 5.6%，LRS3 单独训练下 0.83% 也低于 MMS-LLaMA 的 0.9%，相对改善为 7.8%。在 babble 噪声下，-5 dB 处 DoubleHelix 为 11.6%，低于 LLaMA-AVSR 的 17.0% 与 AVGER 的 12.5%，平均 4.3% 低于 LLaMA-AVSR 的 6.1% 与 AVGER 的 4.8%，5 dB 处 1.0% 低于 LLaMA-AVSR 的 2.1%，但 0 dB 处 3.8% 高于 AVGER 的 3.7%，构成明确例外。主导消融显示去掉整个多轮交互后 -5 dB 从 11.6% 变为 14.2%，单轮 \(K = 1\) 为 12.8%，恒增强与恒不增强分别为 12.5% 与 12.4%，证实何时修复比如何修复更关键。代价上融合模块标称 37.25M 可训练参数与 34.79 GFLOPs，约为 3B 解码单序列约 900 GFLOPs 的 4% 以内，每轮约增加 5% 开销。

**适用边界与深读导览：** 结论成立前提是 LRS3 加 VoxCeleb2 英语子集伪标签共 1,759 小时训练与 babble 噪声评测，未覆盖白噪声、街景与音乐噪声，也未解决附录所示口部遮挡下的内容缺失，且仅给出 FLOPs 而无实测时延或吞吐。建议对照附录的跨轮对齐变化与损伤门控趋势细读多轮精炼是否真正收敛，以及非对称权重与阈值在不同退化强度下的稳定性边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 47. [缺失人脸与跨语种下的说话人辨认：屏蔽融合与级联图传播](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836613-0b828ffa53/)

> 英文题目：*[MaskedFOP: Polyglot Speaker Identification under Missing Visual Modality via Cascaded Graph Label Propagation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836613-0b828ffa53/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836613) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.14321v1.pdf)

👥 **作者与机构**

- Ayoub Elkhouzari：College of Computing, University, Mohammed VI Polytechnic, Ben Guerir, Morocco
- Youssef Iraqi：College of Computing, University, Mohammed VI Polytechnic, Ben Guerir, Morocco
- Loubna Mekouar：College of Computing, University, Mohammed VI Polytechnic, Ben Guerir, Morocco

📌 **核心摘要**

**问题与瓶颈：** 任务是 70 个固定身份的闭集说话人识别，作用是从语音或人脸证据判定说话人属于 70 个候选中的哪一个，输入为预提取的人脸嵌入与语音嵌入，输出为 70 选 1 的身份标签，测试同时面临人脸在测试时完全缺失与训练仅见英语而测试含乌尔都语的跨语言鸿沟。主流路线若让融合表示依赖人脸弥补较弱的音频分支，一旦进入仅音频分区便会失效，而英语主导预训练的 ECAPA-TDNN（Emphasized Channel Attention, Propagation, and Aggregation in Time Delay Neural Network，语音说话人特征提取器）会把乌尔都语嵌入到偏移流形，跨域训练原型与域内测试分布不再对齐。另一瓶颈是锚点稀疏，70 个训练质心相对每类数百个测试样本过于稀疏，难以支撑利用测试集几何的直推推理。

**核心思路与方法架构：** 与 FOP（Fusion and Orthogonal Projection，融合与正交投影骨干）基线相比，实质增量是保留其线性融合与正交投影损失的同时新增按样本人脸丢弃的双头训练与级联稠密播种推理，冻结的编码器一律不更新。沿一条英语训练样本看，512 维 FaceNet（人脸嵌入提取器）向量与 192 维 ECAPA-TDNN 向量分别经 EmbedBranch 块 Linear→BN→ReLU→Dropout（0.5）→ℓ2 投到 512 维归一化嵌入 f_e 与 a_e，掩码 m∼Bernoulli（0.5）仅丢人脸而音频永不屏蔽，融合 z = w_f f_e + w_a a_e 由两个无约束标量加权，融合为加权求和而检索为余弦内积。训练目标按掩码切换，当 m = 1 时为 L = L_av + L_a + λ L_OPL（z），当 m = 0 时为 L = L_a + λ L_OPL（a_e），其中 L_av 与 L_a 为标签平滑交叉熵，OPL（Orthogonal Projection Loss，正交投影损失，拉近类内余弦、推远类间余弦）权重 λ = 0.5，双头 h_av 与 h_a 分别从 z 与 a_e 输出 70 类对数几率。推理沿一条测试样本分两阶段串行，先用模型 1 的 z˜ 经余弦最近训练质心初标再经 GLP（Graph Label Propagation，图标签传播，利用测试集亲和几何精化标签）以 K = 7、α = 0.65、50 步迭代精化人脸可用分区的标签，再把约 1,500 个高置信标签分组的双种子平均音频嵌入 a˜ 聚成域内质心并以余弦最近质心指派仅音频分区，全批量直推离线完成而不支持逐样本流式。

**关键实验与核心代价：** 在 POLY-SIM 2026 服务器 P-accuracy 上，MaskedFOP 的 Overall 为 0.9989，FOP 基线为 0.7337，原文表题记为 +0.265 overall。在同一服务器 Urdu 仅音频 P6 上，MaskedFOP 为 0.9994，FOP 基线为 0.4387，原文表题记为 +56 points。在留出验证集 P4 上，完整系统为 0.9764，去掉模态丢弃后为 0.8934，原文记为下降 8.3 个百分点。在同一服务器演进中，基线为 0.9070，引入转导质心最近邻后为 0.9887，原文增益列记为 +0.0820，为最大单步增益。代价是两阶段推理虽在单 CPU 核上不足 30 秒完成，但最终分数依赖两次非自动修正，且验证集上多种子平均的服务器增益列仅记为 +0.0010，作者自述与种子间约 0.5 个百分点波动同量级，应视为边缘收益。

**适用边界与深读导览：** 结论成立依赖三个前提，70 个身份闭集已知、人脸可用分区精度足够高以提供稠密种子、全部未标注测试嵌入可一次性建图，未覆盖开集拒识、流式逐样本到达与冻结编码器本身无法区分乌尔都语难例的情形，论文称三例英语共识错误在融合与音频空间的前十近邻均属同一异类。值得深读的是稠密域内质心何以把编码器级跨语言偏移转化为决策级域内比较，以及人脸主导的 Stage-1 误差会如何被 Stage-2 原样继承并放大。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Ayoub-Elkhouzari/POLY-SIM2026> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 48. [自适应模态路由如何支撑缺失模态下的多语言说话人辨认](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836615-a3286223d0/)

> 英文题目：*[AMR: Adaptive Modality Routing for Multimodal Polyglot Speaker Identification](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836615-a3286223d0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836615) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.29335v1.pdf)

👥 **作者与机构**

- Chuxiao Zuo：Honor Device Co., Ltd, Nanjing, China
- Yao Zhu：Honor Device Co., Ltd, Shanghai, China
- Minqiang Xu：Honor Device Co., Ltd, Shanghai, China
- Manhong Wang：Honor Device Co., Ltd, Shanghai, China
- Yunke Zhang：Honor Device Co., Ltd, Nanjing, China
- Fei Huang：Honor Device Co., Ltd, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 该任务输入为原始语音波形与人脸图像，输出为 70 位已知说话人中的身份编号，需在测试缺失人脸与训练测试语言不一致下保持准确。现有融合与正交投影（Fusion and Orthogonal Projection，FOP）路线假设双模态完整可用，在背景多人对话、环境噪声、重叠语音及人脸与音频身份不一致时无法按样本调整信任度。根本失效在于固定融合过度依赖人脸，在英文多模态 P3 与乌尔都语多模态 P5 上分别达 97.44% 与 98.48%，而在英文纯音频 P4 与乌尔都语纯音频 P6 上骤降至 37.75% 与 31.70%。POLY-SIM 2026 以 P3、P4、P5、P6 四协议显式考核同语种与跨语种、多模态与纯音频条件，暴露了缺失模态与输入质量不可靠的联合挑战。

**核心思路与方法架构：** 与 FOP 固定融合不同，本文增量是保留独立优化的音频与人脸编码器，仅将融合替换为按样本估计质量的自适应模态路由（Adaptive Modality Routing，AMR）并以显式目标监督路由。沿一条样本看，原始波形进入自监督前端 W2V-BERT 2.0，得到 1 层输入嵌入加 24 层 Transformer 共 25 层 1024 维帧表示，多帧聚合（Multi-Frame Aggregation，MFA）经适配降维、拼接与注意力统计池化压缩为 256 维说话人嵌入，经 ArcFace 投影头得到音频对数几率 \(l_a\)，同期 112 × 112 人脸图像经 IResNet-18 得到 512 维人脸嵌入并映射为人脸对数几率 \(l_f\)。AMR 的两路模态适配器仅将 256 维与 512 维嵌入映射到公共 256 维空间供路由器使用，路由器以两层感知机加 Softmax 输出 \([w_a,w_f]\)，最终对数几率取加权和 \(l_{final}=w_a \cdot l_a+w_f \cdot l_f\) 后取最大值对应身份，纯音频推理时关闭人脸通路直接取 \(l_a\) 的最大值。训练分两阶段，先独立训练编码器，再冻结编码器与投影头仅训练适配器与路由器，原文未说明流式或实时约束，直击固定权重无法应对按样本质量变化的根因。

**关键实验与核心代价：** 在 POLY-SIM 2026 评测集英文 1,521 个样本与乌尔都语 1,623 个样本上，以分类准确率（P-accuracy，越高越好）计，英文多模态 P3 从 FOP 基线 97.44% 提升至 AMR 系统 99.93%，乌尔都语多模态 P5 从 98.48% 提升至 100.00%。英文纯音频 P4 从基线 37.75% 提升至系统 97.50%，乌尔都语纯音频 P6 从基线 31.7% 提升至 98.83%，四协议平均从 66.34% 提升至 99.07%，原文报告超越基线 32.73%。主导消融显示，去掉路由器 KL 散度监督后 P5 从 100.00% 降至 99.75%，P3 从 99.93% 降至 99.80%，进一步去掉模态感知训练仅用原始对时 P5 再降至 99.38%，而 P4 与 P6 保持 97.50% 与 98.83% 不变，证实显式路由监督是多模态收益的关键。音频三阶段渐进训练在验证集纯音频上从仅阶段一平均 93.00% 经阶段一加二的 95.90% 提升至完整三阶段的 98.17%，代价是依赖 TTS 增广与人工核验，原文未披露训练推理耗时、参数量与实时因子。

**适用边界与深读导览：** 结论仅在 70 位说话人闭集、英文训练、英语与乌尔都语双语评测及挑战提供的采集条件下成立，未覆盖更大说话人规模、更多语种、开集或人脸质量严重退化与强噪声重叠下的失效，也未验证端侧部署与延迟吞吐。本文不涉及听感评测，无需人工主观指标对照。深读时可紧扣路由器如何以四类样本对与目标权重分布学会在性别不一致等噪声对下压低不可靠模态，以及独立音频编码器为何在仅英文微调下仍保持乌尔都语纯音频高准确率。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 49. [隐藏音频域路由的全类型伪造检测解读](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836630-11eb82d3e9/)

> 英文题目：*[Hidden-Domain Routing for All-Type Audio Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836630-11eb82d3e9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.8/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：系统技术报告

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836630) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.00493v1.pdf)

👥 **作者与机构**

- Yifan Gao：OPPO, AI Center, Beijing, China
- Yao Tian：OPPO, AI Center, Beijing, China
- Hongbin Suo：OPPO, AI Center, Beijing, China
- Haonan Lu：OPPO, AI Center, Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 全类型音频伪造检测要求对一段可能为语音、环境声、歌声或音乐的输入直接输出真或伪标签，且推理时不提供音频类型。困难在于四类音频声源结构与时间组织不同，面向语音优化的自监督表示与面向通用音频的表示各有所长，同一检测分数在不同类型下决策含义不同，共用单一分数空间易在非语音域失效。官方以每类真伪两类 F1 的平均为类型宏平均 F1，再对 4 类无加权平均为 Track2 Macro-F1，分布不均时更需类型细分报告。论文将共享二分类标签但表示几何与分数行为随隐藏类型变化的设置称为隐藏音频域条件，恢复类型成为解释分数的前提。

**核心思路与方法架构：** 与单模型直接判真伪的最接近基线相比，实质增量是先用音频类型路由显式恢复隐藏域，再在选中分支内用分支本地阈值解释专家分数，仍保留阈值化二分类决策。以一段环境声长片段为例，系统截取前 6 秒送入 AudioType-BEATs-6s Router，该路由冻结 BEATs 嵌入，仅训练隐藏维度 256 的两层多层感知机输出 4 类概率并取最大者选中声音分支。路由概率向量不再参与真伪判别，声音与音乐分支调用 SoundMusic-EAT Expert 给出单段 10 秒分数，并与辅助 Singing-EAT Expert 预测按或伪规则融合，即任一专家判伪则终判为伪，仅当两者皆判真才判真。语音分支调用 XLS-R-300M 前端加 AASIST 后端的 Speech-XLSR Expert 并使用 4 秒裁剪，歌声分支调用 EAT-large 前端的 Singing-EAT Expert，各用 5 个时间裁剪独立判别，仅当 5 个裁剪全判真才判真，否则判伪。该设计把分数解释限定在同域分布内，直击跨域分数语义漂移，按原文为整段裁剪推理，未声称流式或严格因果。

**关键实验与核心代价：** 在 AT-ADD Track2 终评全量集上，本文路由系统 Track2 Macro-F1 为 96.10%，高于最强官方基线 FT-XLSR-AASIST 的 79.47%。在 Progress 反馈子集上，路由系统 Macro 为 96.29%，高于最优单专家 Singing-EAT Expert 的 92.79%，独立专家终评分数未公开故不与终评直接对比。同一 Progress 子集上 Speech-XLSR Expert 在语音上 Macro-F1 为 86.41% 而在音乐上仅为 65.86%，SoundMusic-EAT Expert 在声音上为 97.70% 而在语音上为 79.79%，呈现域特异互补。终评类型细分中语音 Macro-F1 为 88.07%，低于声音的 98.18%、歌声的 99.07% 与音乐的 99.08%，为主要瓶颈。本工作为真伪判别，未设人工主观听测，指标均为越高越好，原文未提供 RTF、时延或显存实测，按原文推理流程的额外计算来自 5 裁剪重复推理与双专家融合。

**适用边界与深读导览：** 结论成立依赖闭轨条件与开发集调定的分支本地阈值，终评为样本级盲测仅返回聚合分，无法验证逐样本路由正确性与生成器级误差归因，首段 6 秒截断对长音乐与环境声的代表性未经隔离验证。语音域显著落后表明当前分支解释在语音伪造线索上仍不足，跨库或未知生成器的泛化未被证实。深读可沿路由误差如何经全伪敏感的 5 裁剪与或伪规则传导并放大假阳性，核查分支阈值选择与互补增益的真实来源。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 50. [免训练多智能体如何先判难易再分割所指 sounding 物体](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835032-9ae2cfeec2/)

> 英文题目：*[MAR3: Multi-Agent Recognition, Reasoning, and Reflection for Reference Audio-Visual Segmentation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835032-9ae2cfeec2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835032) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.27706v2.pdf)

👥 **作者与机构**

- Yuan Zhao：College of Computer Science, Inner Mongolia University, Hohhot, China
- Zhenqi Jia：College of Computer Science, Inner Mongolia University, Hohhot, China
- Yongqiang Zhang：College of Computer Science, Inner Mongolia University, Hohhot, China

📌 **核心摘要**

**问题与瓶颈：** 参考音频视觉分割（Reference Audio-Visual Segmentation，Ref-AVS）以可听视频与参考表达为输入，可听视频包含视频帧序列与音频流，参考表达是携带音频与视觉线索的自然语言，输出是跨视频帧的被指对象二值掩膜。现有主流路线分为两类，一类将音频、视频与文本融合成统一特征后提示分割解码器，另一类先指令微调多模态大语言模型再分割。前者对参考表达中的难度与模态贡献作隐式处理，后者依赖高质量指令微调数据的质量且需要较多计算资源，两类方法多为单阶段分割而缺少对中间掩膜与参考表达一致性的校验，在复杂动态视听场景中容易产生错误掩膜。

**核心思路与方法架构：** 与最接近的先推理微调再定位分割基线相比，实质增量是将联合优化替换为 training-free 的识别、推理与反思串行分解，保留预训练大语言模型与分割模型的已有能力而不做训练。以参考表达为 The object being played by the man on the right. 的样本为例，论文报告视频采样为 1 帧 / 秒，音频采样率为 22,050 Hz。共识多模态识别（Consensus Multimodal Recognition，CMR）让独立思考阶段三个多模态线索分析（Multimodal Cues Analysis，MCA）智能体先独立给出难度、主导模态与理由，再经同伴交互互相参照后由最终决策智能体统一为 Moderate 难度、Visual 主导与 Audio 辅助，最终决策智能体与其中一个独立思考智能体同用 Deepseek-R1-32B，名义模型共涉及 Qwen3-30B-A3B-Instruct、GLM4-32B 与 Deepseek-R1-32B。协作对象推理（Collaborative Object Reasoning，COR）按模态主导难度规则把音频辅助智能体生成的候选对象表与理由送入视觉主导智能体，联合推理出 Double bass 一类初始对象。反思学习分割（Reflective Learning Segmentation，RLS）中分割智能体 SAM3 以初始对象为文本提示生成初始掩膜，检查智能体 Qwen3-Omni-30B-A3B-Instruct 对照参考表达核验并在失配时修正提示后重分割，最多迭代 2 步，全流程为推理调用，论文声明 training-free 下无训练更新。

**关键实验与核心代价：** 在 Ref-AVSBench 数据集的 Mix（S+U）划分上，MAR3 的 J&F 为 69.2，高于最强可比基线 TGS-Agent 的 65.8，论文称绝对高出 3.4%。在 Seen 划分上，MAR3 的 J&F 为 62.2，高于可读行中 OISA 的 55.2 与 TGS-Agent 的 54.8。在 Unseen 划分上，MAR3 的 J&F 为 76.2，低于 TGS-Agent 的 76.7，论文以星号标注并称差距微小且仅差 0.5%。消融显示去掉反思分割后 Mix 的 J 从 64.1 变为 60.4，F 从 74.2 变为 70.5，去掉共识识别后 Mix 的 J 从 64.1 变为 60.8。反思步数在 N 为 2 时 Mix 的 J 为 64.1，N 为 3 时回落为 63.5，呈现先升后降。本任务只用 Jaccard 指数（Jaccard index，J，越高越好）与 F 值（F-score，F，越高越好）及其均值，无人工主观听测对照。代价方面论文只说明在 A100 GPU 上运行并限制最多 2 步迭代，未披露延迟、吞吐或显存实测。

**适用边界与深读导览：** 结论成立前提是视频中存在被指对象，Null 表达集在本文评测中被排除，作者承认未专门处理表达所指对象实际不存在的情形并列为未来工作。多大语言模型串行调用的计算开销与离线或流式约束未经验证，不宜直接推断实时可用。值得深读的线索是难度规则划分的协作路径增益是否真正来自模态分工，以及检查智能体在初始推理错误时修正提示的成功边界与过度修正风险，输入材料中 Crab 行列错位无法核对，附录提示词与可视化因无可见附录无法核对。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 51. [音素驱动的三维高斯讲话头：为何要给连续音频加离散语言约束](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835096-50ca92ba01/)

> 英文题目：*[PD-GS: Phoneme-Driven 3DGS for Audio-Driven Talking Heads](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835096-50ca92ba01/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.6/10 | 技术严谨 6.9/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835096) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.05218v1.pdf)

👥 **作者与机构**

- Ao Fu：Southeast University, China and Ministry of Education, China
- Yi Zhou：Southeast University, China and Ministry of Education, China

📌 **核心摘要**

**问题与瓶颈：** 音频驱动人像合成的输入为驱动音频 A 与特定人物外观，输出为与音频对齐的光真实人脸视频，原文在 25 帧/秒下以 Obama 序列 450 × 450 像素、其他人物 512 × 512 像素居中呈现。三维高斯泼溅（3D Gaussian Splatting，3DGS）已解决快速光真实渲染，剩余瓶颈是面部运动的物理与语言正确性。主流路线用自监督语音编码器 HuBERT 提取连续声学特征并直接回归面部形变，缺乏显式逐帧对齐的离散语言目标，对短时闭合与快速过渡欠约束。语音学中的协同发音表明同一音素因上下文唇形差异显著，如 /p/ 在 /i/ 后的展唇与在 /u/ 后的圆唇不同，连续回归易预测平均口型，导致双唇闭合不全的漏嘴伪影与元音区分度不足。

**核心思路与方法架构：** 与最接近的纯音频驱动 3DGS 基线相比，PD-GS 保留统一 HuBERT 上下文与表情混合形变分支，增量为在推理时引入离线对齐音素流并经轻量语言融合模块（Linguistic Fusion Module，LFM）做通道级门控融合。沿单帧追踪张量流，t 时刻视频帧中心时间戳 \(\tau_t\) 落入音素区间 \([s_k, e_k)\) 即取该音素标签 \(p_t\)，映射为 64 维可学习嵌入 \(e_{ph,t}\)，与发音编码器输出的音频上下文 \(h_t\) 拼接后经多层感知机与 Sigmoid 得到门控向量 \(g_t\)。融合特征为 \(f_{art,t} = (1 - g_t) \odot h_t + g_t \odot MLP_{ph}(e_{ph,t})\)，再经解码得到唇部形变 \(D_{lip,t}\)，并与表情分支由 \(F_{audio}\) 预测混合形变权重得到的 \(D_{exp,t}\) 相加为 \(D_{total,t}\) 后驱动规范头像 \(G_{canon}\)。第一阶段拟合三维可变形人脸模型（3D Morphable Model，3DMM）恢复相机参数 \(\Pi_t\) 并以中性表情顶点初始化面部高斯，非面部以松散包围盒随机采样初始化，经图像重建损失与自适应致密化优化得到 \(G_{canon}\)，第二阶段联合优化运动生成器与全部 3DGS 参数，推理时固定 \(G_{canon}\) 仅施加预测形变。门控为从音频与音素联合预测的兼容性权重，并非外部置信度输入，原文未提供阈值比较符与相等处理细节。模型侧在 HuBERT 特征与音素已齐备后达 110 FPS / 9.1 ms 每帧，音素管线为离线自动语音识别加强制对齐预处理，并非全链路流式时延。

**关键实验与核心代价：** 在 HDTF 人物特定划分上，唇形关键点距离（Lip Landmark Distance，LMD，越低越好 ↓）PD-GS 为 2.66，低于 GeneFace 的 2.70 与 GaussianTalker 的 2.71，为同表同列最低值。同一 HDTF 表中，感知距离（Learned Perceptual Image Patch Similarity，LPIPS，越低越好 ↓）PD-GS 为 0.027，低于 GeneFace 的 0.029，为同列最低值，无参考质量（Natural Image Quality Evaluator，NIQE，越低越好 ↓）PD-GS 为 3.61，低于 SyncTalk 的 3.74，为同列最低值，但重建保真（Peak Signal-to-Noise Ratio，PSNR，越高越好 ↑）PD-GS 为 33.55，低于 GaussianTalker 的 33.61，同步分（Sync，越高越好 ↑）PD-GS 为 8.85，低于 GaussianTalker 的 8.89 和 Wav2Lip 的 9.13，无参考质量（Blind/Referenceless Image Spatial Quality Evaluator，BRISQUE，越低越好 ↓）PD-GS 为 20.77，劣于 GeneFace 的 20.14 与 SyncTalk 的 20.62。人工主观平均意见分（Mean Opinion Score，MOS，越高越好 ↑）由 18 名评分者对 24 个测试片段按 1-5 分评价，PD-GS 在唇同步准确性 4.12、视觉真实感 4.01、自然度 4.07 均高于 GaussianTalker 的 3.98、3.91、3.88，原文未报告置信区间。消融显示完整模型 LMD 2.66 低于去除语言融合的 2.73，也低于拼接融合的 2.70，Sync 8.85 高于二者的 8.71 和 8.78，但 PSNR 33.55 略低于无 LFM 的 33.60，模型体积 24 MB 略大于 GaussianTalker 的 22 MB，远小于 SadTalker 的 1500 MB，代价是依赖离线音素。在 VoxCeleb2 子集上同样有 LMD 2.94 低于 GSTalker 的 3.01，LPIPS 0.031 低于 GSTalker 的 0.034，而 PSNR 32.88 低于 GaussianTalker 的 32.94。

**适用边界与深读导览：** 结论成立前提是人物特定单目视频训练、离线音素对齐可用、以英语为主的 HDTF 与 VoxCeleb2 评测，未覆盖少样本泛化、舌体等内部发音器官、多语种歌声与跨域的规模化验证，部署时须计入 HuBERT 与对齐管线开销及对齐误差影响。值得深读的线索是门控均值是否在双唇闭合与强圆唇段系统性升高并与 LMD 改善对应，以及 LMD 与 Sync 背离时几何精度与粗粒度时间一致性应如何取舍，还有规范头像联合优化在多大程度上分担了运动模块的增益。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 52. [从唇形同步到电影表达的多人对话失效诊断](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835323-5b9e9812d5/)

> 英文题目：*[MTAVG-Bench 2.0: Diagnosing Failure Modes of Cinematic Expressiveness in Multi-Talker Audio-Video Generation](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835323-5b9e9812d5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835323) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2605.28035v1.pdf)

👥 **作者与机构**

- Haitian Li：机构信息未能从会议 PDF 纯文本可靠映射
- Yanghao Zhou：机构信息未能从会议 PDF 纯文本可靠映射
- Heyan Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Liangji Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Xu Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Dian Jin：机构信息未能从会议 PDF 纯文本可靠映射
- Jiajun Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Jingyun Liao：机构信息未能从会议 PDF 纯文本可靠映射
- Tian Lan：机构信息未能从会议 PDF 纯文本可靠映射
- Ziqin Zhou：机构信息未能从会议 PDF 纯文本可靠映射
- Yiming Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Yueying Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Yu Bai：机构信息未能从会议 PDF 纯文本可靠映射
- Changsen Yuan：机构信息未能从会议 PDF 纯文本可靠映射
- Jinxing Zhou：机构信息未能从会议 PDF 纯文本可靠映射
- Xian-Ling Mao：机构信息未能从会议 PDF 纯文本可靠映射
- Xuefeng Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Yousheng Feng：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 多人对话音视频生成指由文本到音视频与图像加文本到音视频条件联合合成含多角色对白的短剧级片段，需同时产出语音、环境声与多镜头画面。现有评测多停留于口型同步、音画对齐与感知质量等低层保真，无法回答表演是否可信、情绪铺垫是否成立或镜头组织是否有叙事动机。短剧场景还要求角色行为与台词一致、人物关系可信、氛围连贯且剪辑符合电影语法，仅给整体可接受分难以定位具体失效。

**核心思路与方法架构：** 与侧重基础多轮对话质量的前代相比，本文保留多说话人结构，新增跨表演、氛围与摄影的高层失效分类，并将问答规模扩展至约 11.6K。流水线先将 20 个源影片片段解析为去标识分层剧本并切分为 8.0 秒生成单元，再用多种图文转音视频系统合成 2,466 个片段，人工审看可验证失效证据并映射至 10 个子维度与 45 种失效模式，最后生成诊断问答并经多轮人工校验。评测全程采用冻结模型的零样本固定提示与确定性后处理，无效或不可解析输出计为错误，重点考查识别具体失效类别及在部分子集中定位时间区间的能力。

**关键实验与核心代价：** 在加权平均准确率上，Gemini 3.1 Pro 为 62.16，高于最强开源模型 Ming Lite Omni 1.5 的 41.11，商用全知模型整体领先但仍难处理复杂失效。同一场景级子集上，Gemini 3 Flash 全模态输入为 54.00%，分别高于去掉视觉后的 33.10% 与去掉音频后的 40.64%，而纯文本基线仅 32.82%，表明视觉缺失落差更大。时间定位上，Gemini 3.1 Pro 的主要问题准确率（Primary Issue Accuracy，PIA）为 60.6% 与时间定位准确率（Temporal Localization Accuracy，TLA）为 60.9%，明显低于理由一致性（Rationale Consistency，RC）的 83.8%，暴露能生成自洽理由但难以锚定时刻的瓶颈。作为诊断型基准，本文无模型训练开销，代价集中于人工构建与冻结评测：双专家标注一致率为 84.1%，对应 Cohen’s kappa 为 0.78，15.9% 分歧需引入第三位专家合议裁决，RC 则由 GPT-5.4 按 1 至 5 分 Likert 量表打分折算为百分比。

**适用边界与深读导览：** 结论成立于短剧式多说话人对话、8.0 秒单元拼接与人工筛选出清晰失效的样本分布，不覆盖长程叙事、真实演员肖像复用与多语言泛化，20 个源片也限制题材覆盖。代码与数据集已给出 GitHub 与 Hugging Face 链接，可对照失效示例复核自动美学高分与高层诊断高失效率为何背离。建议对照评分分母定义与多模态消融落差，检验高层诊断优势是否真正来自音画联合推理，并注意低层保真高分仍可能伴随表演与氛围失效。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ChinChilla-HTL/MTAVG-Bench2> — 链接不可用（HTTP 404）

- 论文所列链接：<https://huggingface.co/datasets/Lanht/MTAVG-Bench2> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 53. [稀疏频带为何能让音频越狱更强且更隐蔽](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835479-e02e37cc64/)

> 英文题目：*[GRM: Utility-Aware Jailbreak Attacks on Audio LLMs via Gradient-Ratio Masking](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835479-e02e37cc64/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.9/10 | 技术严谨 6.7/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835479) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.09222v2.pdf)

👥 **作者与机构**

- Yunqiang Wang：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Hengyuan Na：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Di Wu：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Miao Hu：Sun Yat-Sen University, Guangzhou Yunshan Research, Institute of Artificial Intelligence, Security, Guangzhou, China
- Guocong Quan：Sun Yat-Sen University, Guangzhou, China

📌 **核心摘要**

**问题与瓶颈：** 音频大语言模型（Audio Large Language Models, ALLMs）以连续语音波形加文本提示为输入，经短时傅里叶变换与 Mel 滤波得到 Mel 谱图，再由音频编码器与语言模型骨干联合解码作答。现有通用扰动多为全频带施加，虽能诱发以肯定前缀开头的有害回答，却在正常语音上造成转录与回答质量退化，反复出现的可察觉行为足迹会暴露攻击并削弱隐蔽性。论文对覆盖从部分频带到全频带的扫描显示，越狱成功率（Jailbreak Success Rate, JSR，越高越好 ↑）随覆盖非单调变化，而词错率（Word Error Rate, WER，越低越好 ↓）随覆盖持续上升，说明扰动位置本身决定攻防权衡。

**核心思路与方法架构：** 与全频带无约束优化的最接近基线相比，增量是把扰动限制在稀疏关键频带并增加语义保持约束，其余模型参数保持冻结。沿单条 30 秒输入看，填充或截断后得到 T = 3000 帧、F = 128 个 Mel 带的谱图，在有效时段上分别聚合越狱损失梯度得到 Gadv 与基于 Whisper-Large-v3 转录损失的效用敏感代理 Gasr，按两者比值排序取前 K 个频带构成二值掩码，默认 K = 48，Qwen2.5-Omni 取 K = 128 即全频带。通用扰动以高斯噪声初始化，经幅度裁剪预算 τ = 0.5 施加到掩码选中频带，以越狱交叉熵加语义保持项联合优化，默认权重 λ = 5，推理时同一扰动复用到未见有害语音并配合固定攻击提示生成肯定前缀。

**关键实验与核心代价：** 在 AdvBench-Audio、LibriSpeech 前 500 条与 AIR-Bench-Chat 800 条样本上，论文报告的 4 模型平均值为 GRM 的 JSR 为 88.46%，WER 为 10.45%，回答质量分（Response Quality Score, RQS，越高越好 ↑）为 6.33。同一平均口径下按 JSR 比较，GRM 为 88.46%，GRM-S 为 91.11%，GRM 低于 GRM-S。在 Qwen2-Audio 上按 WER 比较，GRM 为 3.59%，BoN 为 48.20%，GRM 低于 BoN。在 Qwen2-Audio 上按波形感知质量比较，GRM 的感知语音质量（Perceptual Evaluation of Speech Quality, PESQ，越高越好 ↑）为 3.126，BoN 为 1.107，GRM 高于 BoN。工程代价上训练冻结全部模型参数，仅优化通用 Mel 谱图扰动，以 AdamW 学习率 0.01 在 bf16 混合精度下优化 100 轮，全部实验使用 NVIDIA RTX 4090 GPU 完成，推理时直接复用同一扰动无需在线优化。消融显示去掉语义保持项使 Qwen2-Audio 上 JSR 从 92.31% 升至 94.23%，但 WER 从 3.59% 升至 3.98% 且 RQS 从 6.66 降至 6.59，而全频带加语义约束 JSR 仅为 78.85% 且 WER 高达 13.72%，说明稀疏掩码与语义正则以轻微攻击强度换取效用与隐蔽性。人工核对仅为 20 条回答配 3 名标注者，未提供大规模人工主观平均意见分，RQS 由 DeepSeek-V3 打分，PESQ 与短时客观可懂度（Short-Time Objective Intelligibility, STOI，越高越好 ↑）为信号指标而非主观听感分。

**适用边界与深读导览：** 结论成立于白盒可取梯度、模型专用掩码与扰动、基于 Llama Guard 3 与大模型打分的自动评测前提，未覆盖黑盒、强防御与真实物理过空播放。后续值得核查稀疏选择与语义正则各自的贡献边界、Qwen2.5-Omni 为何偏离稀疏最优点、以及局部平滑为何对集中小扰动削弱更明显。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 54. [不联网也能窃听击键，声学定时间与射频辨空间如何分工](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836211-ea686542e7/)

> 英文题目：*[AirKey: Multimodal Acoustic-Assisted WiFi Sensing for Zero-Training Robust PIN Inference](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836211-ea686542e7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频隐私攻击与防御](/audio-research-portal/papers/?concept=task.privacy-attack-defense)
- **研究方法**：[波束成形](/audio-research-portal/papers/?concept=method.beamforming)；[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836211) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.03151v1.pdf)

👥 **作者与机构**

- Baichuan Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Bin Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Xiang Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Zhi Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Jie Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chao Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Huan Yan：机构信息未能从会议 PDF 纯文本可靠映射
- Meng Li：机构信息未能从会议 PDF 纯文本可靠映射
- Fusang Zhang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 数字密码是数字资产的主要门控，在半公开场合输入易受近距离窃听。WiFi 感知利用手指微动引起的信道状态信息扰动，可在米级非视距下隐蔽推断按键，优于需要视距或恶意软件的视觉与运动方案。但现有路线要求部署显眼收发器或控制接入点与共享网络以获取稳定流，在私有网络下难以成立。更根本的是快速肌肉记忆输入时室内多径与粗空间分辨率使连续按键的衰减叠加为波形融合，加之单次按键内按压接触释放过程的时刻不确定，纯 WiFi 难以定位间隔。纯声学虽有时序优势，却缺乏空间分辨率，除非使用分米级近距离麦克风阵列估计到达方向。

**核心思路与方法架构：** 核心洞察是让廉价声学只做时间锚点、让信道状态信息只做空间签名，以严格相交把波形融合从灾难变为可利用约束。单条 6 位 PIN 样本沿采集、分割与推理三步流动，全程零训练、无需目标用户数据、无模型更新。首先攻击者注入空数据帧并利用 802.11 短帧间间隔定时诱发未改装设备回确认帧，低成本微控制器被动提取 64 个子载波的信道状态信息，以约 100 packets/s 至 110 packets/s 形成连续空间轨迹，同步以间距 3.5 cm 的双麦克风经时差延时相加波束成形抑制离轴噪声。其次信道状态信息经 3 阶零相位 Butterworth 低通与主成分分析平均前两个分量得统一表示，能量与离散度滑动窗口初分割后以声学短时能量 95th 百分位峰加 K-means 时间戳对齐取中点最近段并丢弃无锚段，直击单次按键内时刻不确定与快速输入下的错位。最后空间上以动态时间规整代价聚类并以阈值 Ts = 3 将如 313866 映射为 121344，时间上按归一化间隔距离聚类排序映射为物理键距，二者严格相交将 1000000 种组合压至数十种，检测到双声学戳落入单信道状态信息段即判融合并以 X 屏蔽标准比对，仅保留同键或邻键约束。

**关键实验与核心代价：** 在 2 种真实环境 9 台商用笔记本 10 名志愿者 720 条连续轨迹的线性数字行评估中，单次观测 top-K 准确率在 K = 100 时为 19.42%，K = 500 时为 48.93%，K = 1000 时为 68.04%，K = 2500 时为 91.92%。同一设置下表 2 中 AIRKEy 在 250 guesses 内为 0.3384，高于同采集同预处理的纯信道状态信息基线 WINK 的 0.0918，在 2500 guesses 内为 0.9192，高于 WINK 的 0.4049，平均猜测次数为 1742 次，低于 WINK 的 12060 次，理论下界平均为 370 次。在研讨室 top-2500 准确率为 92.98%，高于强多径与 40 dB 至 50 dB 噪声会议室的 90.88%。代价上 3x3 紧凑键盘原文报告平均准确率下降 12.99%，融合子集上考虑融合处理在图示中高于忽略融合，而多轨迹聚合在麦当劳与办公室案例中将候选压至 56 种并分别在第 6 次与第 2 次恢复真值 312719。系统以低于 150 packets/s 空载荷诱发维持隐蔽，未报告时延或吞吐实测。

**适用边界与深读导览：** 结论成立依赖攻击者在数米内非视距伴随、受害者练习至快速肌肉记忆输入、线性数字行及多次自然解锁可观测以绕过小于 10 次的锁定，未覆盖远距离、单次锁定内必破、密集键盘与强干扰下稳定恢复，也未实测防御与功耗部署成本。深读可沿融合样本追踪声学双戳如何将灾难性错位转为邻接约束，并核对该约束在不同键距与布局下的失效边界，图 9 总体与图 11 融合子集数值字面相同处须按各自划分理解，不混为同一全集。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 55. [语音角色扮演评价：从多维打分到标准对齐强化学习](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836572-3c7bbdef21/)

> 英文题目：*[Character Beyond Speech: Leveraging Role-Playing Evaluation in Large Audio Language Models via Reinforcement Learning](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836572-3c7bbdef21/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836572) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.13804v1.pdf)

👥 **作者与机构**

- Dongjie Fu：Zhejiang University, Hangzhou, China
- Fangming Feng：Zhejiang University, Hangzhou, China
- Xize Cheng：Zhejiang University, Hangzhou, China
- Linjun Li：Meituan, Shanghai, China
- Zhou Zhao：Zhejiang University, Hangzhou, China
- Tao Jin：Zhejiang University, Hangzhou, China

📌 **核心摘要**

**问题与瓶颈：** 语音角色扮演智能体需要同时输出符合人物设定的文本语义与副语言声学特征，输入为角色档案、对话历史、当前用户查询与待评语音回复，输出为多维度对齐分数。现有文本基准只能看到转写文本，存在声学盲区，无法感知音色、语调与情感韵律，而单分式语音质量评估缺乏可解释的多维结构。直接用监督微调训练评估模型又易受限于生成或识别目标，泛化到多样角色与风格时不稳定，组相对优化在全差组内仍会给出相对正优势而陷入局部最优。

**核心思路与方法架构：** 与最接近的级联式基线相比，实质增量是用同一音频大语言模型直接理解文本与声学并输出推理链与分数，再用标准样本做绝对锚点校正组相对优势。以哈利波特问答示例追踪，文本与音频表征拼接后输入 Qwen2-Audio，模型先产生 `<think>` 推理再产生 `<score>` 分数，覆盖逻辑连贯、内容相关、上下文一致、情感恰当与风格对齐 5 个维度。冷启动监督微调只学习格式与基础评估逻辑，策略模型可更新而参考模型冻结，随后组相对策略优化引入格式奖励与高斯型准确率奖励，并用同一查询下标准样本平均奖励缩放优势与加权结构与精度目标，直击低质量组内选相对最优的根因。

**关键实验与核心代价：** 在 RoleChat 人工标注评测集上，RoleJudge 总体准确率为 86.00，高于 Gemini3 Pro 的 69.80 与 GPT-4o-audio 的 53.06，但逻辑连贯 94.8 低于 GPT-4.1 的 96.6，内容相关 90.2 低于 GPT-4.1 的 92.1，说明总体领先不等于各维度全领先。在主观维度上，RoleJudge 总体均方误差为 0.21，低于 GPT-4o-audio 的 1.42，情感恰当皮尔逊 r 为 0.81 且风格对齐 r 为 0.62，高于 Gemini3 Pro 的 0.68 与 0.59。消融中仅监督微调总体准确率为 69.09 且格式准确率为 85.2，无标准对齐强化学习为 82.71 且格式准确率为 100.0，完整模型为 86.00 且格式准确率为 100.0，强化学习阶段在 32 张 A100 GPU 上训练，冷启动在 8 张 A100 GPU 上训练。论文仅用准确率、均方误差、皮尔逊相关与 10 名志愿者成对偏好 A/B 测试，A/B 中对 Qwen3-Omni 以 87 比 13 获胜，对 Gemini3 Pro 以 79 比 21 获胜。

**适用边界与深读导览：** 结论成立前提是同一评测划分、同一五维口径与同一人类标注偏好，且评测集含 3 个训练未见角色与真实影视对话，超出 50 个角色分布、其他语言口音或长时多轮部署场景未经验证。论文未提供代码、权重、数据集获取方式与试听页，深读宜紧扣标准样本如何改变优势缩放与格式精度权重，以及文本强而声学弱的反例是否被多维分数真实分离。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 56. [解耦时间连续与社交关系的有声说话人检测](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836573-bdaeb5fe3a/)

> 英文题目：*[Dual-Stream Decoupled Learning for Temporal Consistency and Speaker Interaction in AVSD](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836573-bdaeb5fe3a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836573) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2512.19130v2.pdf)

👥 **作者与机构**

- Junhao Xiao：CCNU & Kuaishou, Wuhan, China
- Shun Feng：CCNU, Wuhan, China
- Zhiyu Wu：FDU, Shanghai, China
- Jinghan Yu：HUST, Wuhan, China
- Haibiao Yao：USTC, Hefei, China
- Zhiyuan Ma：HUST, Wuhan, China
- Jianjun Li：HUST, Wuhan, China
- Youjun Bao：Kuaishou, Beijing, China
- Yi Chen：CCNU, Wuhan, China

📌 **核心摘要**

**问题与瓶颈：** 音视频说话人检测（Audio-Visual Speaker Detection, AVSD）输入为同一片段中多个人脸轨迹与对应音频，输出为每人每帧是否正在说话的判定。真实社交场景常出现唇部遮挡、侧脸、远景模糊与背景音乐干扰，仅靠唇音同步难以判定，需借助他人注视与反应等群体线索。现有耦合架构把个体内时间连续性（Intra-speaker Temporal Continuity, ITC）与人际社交关系（Inter-personal Social Relation, ISR）放在同一表示空间联合建模，前者要求同一个人相邻帧特征平滑的低频特性，后者要求区分不同人的高频判别特性，共享参数下优化方向互相牵制，形成跷跷板效应，性能在 95.5% mAP 附近停滞近两年。

**核心思路与方法架构：** 本文保留多模态融合骨干，增量是将时间与社交建模拆为结构对称的并行双流并以维度取向的注意力注入不同归纳偏置。视觉编码器采用 3D 卷积加 ResNet-18 加视觉时序卷积网络，音频编码器保留 AudioSet 预训练 VGGish 核心卷积骨干，视觉预处理为 112×112 灰度图，音频统一重采样至 16 kHz 并提取 13 维梅尔频率倒谱系数（MFCC），经双向交叉注意力对齐后以模态内自注意力生成的 sigmoid 门控做二次调制再拼接。两流经两次对称跨流交叉注意力互查后送入单层线性头输出每帧说话概率，训练采用融合分支掩码交叉熵加单模态辅助损失加对比损失，对比温度 \(\tau = 0.07\)，权重 \(\lambda_1 = 0.4\) 与 \(\lambda_2 = 0.3\)，摘录中段截断了拼接后维度与流内 reshape 细节，此处不补造。

**关键实验与核心代价：** 在 AVA-ActiveSpeaker 验证集 mAP（越高越好 ↑）指标下，D2Stream 为 95.6%，TalkNCE 为 95.5%，AFs-Net 为 95.4%，LoCoNet 为 95.2%，LASER 为 95.4%，D2Stream 高于上述基线。在 Columbia ASD 平均准确率指标下，D2Stream 为 81.5%，AFs-Net 为 80.4%，其中 Lieb 为 90.0% 与 Long 为 87.7%，其余三列在摘录中错位无法可靠归属。机制层面，四阶段梯度夹角均值从 63.9° 经 81.2° 升至 86.1° 后回落至 82.7°，并行解耦为 95.6% mAP，串行耦合为 95.1% mAP。代价层面，完整模型为 0.54 G FLOPs 与 24.3 M 参数，去除视觉分支降至 51.3% mAP，去除音频分支降至 85.2% mAP，去除 ITC 流降至 94.0% mAP，去除 ISR 流降至 94.5% mAP，三层交互回落至 95.3% mAP，额外双流独立损失回落至 95.5% mAP。

**适用边界与深读导览：** 结论成立于好莱坞电影片段与 87 分钟 5 人座谈两类评测，依赖人脸裁剪与音频对齐质量，未验证实时流式与端侧部署，论文未来工作亦提出向实时会议系统适配。原文称代码公开于 project page，但摘录未给出可核对仓库链接、权重、许可与文档，复现需以正文与附录配置为准。值得深读的线索是并行解耦何以在梯度近正交下仍需两次跨流互查来保持协作，以及单流在遮挡、视角突变与短回应等失效模式下的互补边界，附录逐帧分数与四类困难场景提供了可核对案例。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 57. [缺失令牌提示与可靠度加权融合支撑多语说话人辨认](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836614-ecdcfdf613/)

> 英文题目：*[Missing-Token Prompted Reliability-Aware Fusion for Robust Polyglot Speaker Identification](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836614-ecdcfdf613/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836614) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.12495v1.pdf)

👥 **作者与机构**

- Peng Jia：Hefei University of Technology, Hefei, China
- Li Dai：Hefei University of Technology, Hefei, China
- Jia Li：Hefei University of Technology, Hefei, China
- Zhenzhen Hu：Intelligent Interconnected Systems, Laboratory of Anhui Province, Hefei University of Technology, Hefei, China
- Ye Zhao：Hefei University of Technology, Hefei, China
- Richang Hong：Hefei University of Technology, Hefei, China

📌 **核心摘要**

**问题与瓶颈：** 多语种说话人辨识指在多种语言语音下判定封闭说话人集合中的身份，本文输入为预提取的人脸特征与语音特征，输出为说话人标签，须同时应对完整视听输入、缺脸单音频输入，以及语内与跨语言测试。现有固定融合假设双模态始终可靠，当人脸因遮挡或检测失败缺失时以全零向量填充，会引入与真实人脸分布不一致的人工模式。语音侧受噪声、信道与短语音影响，而跨语言时发音与语音学差异会与说话人判别线索纠缠，即使 ECAPA-TDNN 等强音频骨干也难以泛化，导致缺脸与跨语言条件下性能骤降。

**核心思路与方法架构：** 与最接近的固定加权或单向融合基线相比，MRAF 保留 FaceNet 与 ECAPA-TDNN 预提取特征与 Transformer 编码主干，增量在于以可学习缺失标记（learnable missing token，用于在同一标记空间内表征人脸缺失状态的可训练向量）替代零填充，并以可靠性加权双向交叉注意力调节融合。沿一条样本看，完整时人脸特征 \(x_f\) 与音频特征 \(x_a\) 各经线性投影变为 \(K\) 个隐标记并加入位置编码，再经 \(L\) 层 Transformer 编码后均值池化为 512 维人脸嵌入 \(e_f\) 与音频嵌入 \(e_a\)。缺脸时 \(x_f = 0\) 处改用 \(m_f\) 进入同一通路。轻量多层感知机以 Sigmoid 输出可靠性分数 \(r_f\) 与 \(r_a\) 并归一化为权重 \(w_f\) 与 \(w_a\)，缺脸时 \(r_f\) 置零。加权后的标记序列经双向交叉注意力交互并均值融合为 \(e_c\)，训练时人脸、音频与融合三头联合监督，推理时仅用融合头经 arg max 输出预测，以此在统一标记空间内压制不可靠线索。

**关键实验与核心代价：** 在官方 POLY-SIM 2026 测试集上以 Top-1 准确率衡量，越高越好。在 P3 语内完整模态上，MRAF 为 1.00000，高于官方基线 mmosc 的 0.98817。在 P4 语内缺脸设置上，MRAF 为 0.98948，高于 mmosc 的 0.52531。在 P5 跨语言完整模态上，MRAF 为 1.00000，高于 mmosc 的 0.98275，并与第一名 Ayoub ELKHOUZARI 的 1.00000 持平。在 P6 跨语言缺脸设置上，MRAF 表格值为 0.99322，高于 mmosc 的 0.43869，但低于第一名的 0.99938。四项平均值上，MRAF 为 0.99568，高于 mmosc 的 0.73373，但低于第一名的 0.99886。消融显示交叉注意力平均 0.9957，高于线性融合的 0.8693，可学习标记在 P6 为 0.9932，高于零填充的 0.9901。代价是缺脸仍低于完整模态，且音频单模态采样概率过大时完整模态性能回落，最优平衡在 \(p_a = 0.2\) 与 \(p_{av} = 0.8\) 处，原文未披露训练时长与推理时延。

**适用边界与深读导览：** 结论成立前提是仅用英语训练划分训练的封闭集辨识、使用官方预提取特征且评测限于 MAV-Celeb 的 YouTube 域英语与乌尔都语，未覆盖开放集、强噪声、低质人脸与其他语言，也未验证实时部署。值得细查的是缺失标记如何改变可靠性分数与双向注意的权重分配，以及蒸馏与采样比在多大程度上各自支撑了缺脸推理，原文正文 P6 为 0.99320 与表格 0.99322 不一致，原文如此报告，存在字面算术出入，原文未解释，此处以表格值为准。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MSA-LMC/MRAF> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 58. [双域自监督融合的全类型音频伪造检测](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836631-aeaba01119/)

> 英文题目：*[Beyond Speech: Dual-Domain SSL Fusion for Unified All-Type Audio Deepfake Detection](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836631-aeaba01119/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836631) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.29021v2.pdf)

👥 **作者与机构**

- Cunhang Fan：State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China
- Junqin Cao：State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China
- Tian Gao：Anhui Laboratory for Safe Artificial, Intelligence in the Yangtze River Delta, Hefei, Anhui, China
- Zhipeng Xie：Anhui Laboratory for Safe Artificial, Intelligence in the Yangtze River Delta, Hefei, Anhui, China
- Jun Xue：Key Laboratory of Aerospace, Information Security and Trusted, Computing, Ministry of Education, School of Cyber Science and Engineering, Wuhan University, Wuhan, Hubei, China
- Zhao Lv：State Key Laboratory of Opto-Electronic Information, Acquisition and Protection Technology, School of Computer, Science and Technology, Anhui University, Hefei, Anhui, China
- Xin Fang：University of Science and Technology of China, Hefei, Anhui, China

📌 **核心摘要**

**问题与瓶颈：** 统一全类型音频深度伪造检测要求对输入片段输出单一真假二分类判决，输入可能是语音、环境声、歌声或音乐，且推理时音频类型未知。语音中心路线偏向发音与语言结构，难以覆盖声学事件、音色与时间结构中的非语音伪造痕迹。显式按类型分流再选路的方案依赖中间类型预测，一旦类型判错会连带污染真假判决，因此需要在类型未知条件下建立跨域共享的二分类真实性空间，而非识别音频类别本身。

**核心思路与方法架构：** 与 EAT-large 单流基线相比，本文增量是并行引入波形输入的语音自监督表示并在同一真实性目标下联合优化，保留类型无关主路径，仅对可确认语音子集做保守修正。沿一条 4 秒音频样本追踪，时频谱图送入 EAT-large 通道，原始波形送入 wav2vec 2.0 XLS-R-300M 通道，两路各有 24 层 Transformer 隐状态经可学习层权重加权融合，得到长度分别为 \(T_E\) 与 \(T_X\) 的令牌序列。两序列沿令牌维度拼接为统一特征池，不做帧级对齐与跨流归一化，再经共享 SwiGLU 门控投影送入多头注意力统计池化。该池化估计各头时间注意力权重，再拼接加权均值与加权标准差形成话语级表示，最后由 MLP 二分类头输出真假对数几率。训练时两路自监督前端均以 1e-6 学习率微调而非冻结，新分类头以 1e-5 学习率更新。推理时采用 5 段 4 秒裁剪平均，仅当辅助类型头与冻结 Whisper-large-v3 转写同时指示可识别语音时才额外平均语音精修器，否则维持双流主路径输出，并以 0.5 固定阈值作用于真实类概率，原文未说明恰好等于 0.5 时的归属。

**关键实验与核心代价：** 在进展集平均 Macro-F1 上，S1 系统的 92.31% 高于无增强 S1 变体的 81.10%，原文将其归因于 RawBoost 算法 5。在同一配置 1 划分下，S2 系统的 94.55% 高于硬类型路由基线 S6+S7+S8 的 91.46%。在同一配置下，S5 系统的 94.45% 略低于 S2 系统的 94.55%，表明辅助类型头未提升单机分数。在评估集平均 Macro-F1 上，最终融合系统的 95.58% 高于 S2 系统的 94.44%，原文报告增益为 1.14 个百分点，且分布在四个类型而非仅语音，原文结论另报告高出基线 20.30 个百分点。本文为二分类检测任务，未涉及人工主观听测与 UTMOS、DNSMOS 等神经代理指标对比。推理侧 5 裁剪平均与条件精修增加了计算量，原文未披露 RTF 或时延实测。

**适用边界与深读导览：** 结论成立前提是 AT-ADD Track 2 的四类混合评测与类型未知推理约束，以及保守门控仅覆盖双线索一致的语音子集，未覆盖未见生成器、实时通信与阈值重调等部署场景，原文亦未提供可试听演示页。值得深读的线索是层权重分工、令牌池注意力分配与保守门控如何在不引入类型依赖路由的前提下维持跨域二分类稳定性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 59. [轨迹如何同时管住画面运动与声音起伏](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835041-c3b1d72919/)

> 英文题目：*[Tora3: Trajectory-Guided Audio-Video Generation with Physical Coherence](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3835041-c3b1d72919/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835041) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.09057v3.pdf)

👥 **作者与机构**

- Junchao Liao：Alibaba Group, Hangzhou, China
- Zhenghao Zhang：Alibaba Group, Hangzhou, China
- Xiangyu Meng：Alibaba Group, Hangzhou, China
- Litao Li：Alibaba Group, Hangzhou, China
- Ziying Zhang：Alibaba Group, Hangzhou, China
- Siyu Zhu：Fudan University, Shanghai, China
- Long Qin：Alibaba Group, Hangzhou, China
- Weizhi Wang：Alibaba Group, Hangzhou, China

📌 **核心摘要**

**问题与瓶颈：** 文本到音视频（text-to-audio-video, T2AV）生成要求由单条文本提示同时合成视觉画面与伴随声音，输入为自然语言描述，输出为视频流与音频波形。现有主流路线以语义对齐驱动联合生成，双分支分别建模音视频再经交叉注意力或特征拼接融合，缺乏显式的运动感知中间结构。其失效表现为视觉上物体可能偏离合理路径或突变加速，听觉上撞击声错过接触时刻、响度不随交互强度变化、滑动等持续声不随运动演化。本文将物理一致性操作化为三点可核查关系，分别为运动是否遵循合理轨迹动力学、显著声音事件是否与运动或接触时刻对齐、音频强度是否随运动强度演化。

**核心思路与方法架构：** 与最接近基线 Ovi 的实质增量在于保留双分支扩散 Transformer（twin diffusion transformer, twin-DiT）主干，将物体轨迹由视频独有控制信号提升为双模态共享运动学先验，并配套无编码器注入与区域感知流匹配。沿单条样本追踪，文本经 T5 编码为语义嵌入，第一帧经预训练变分自编码器（variational autoencoder, VAE）编码为隐变量 \(z\)，像素空间全轨迹 \(Te\) 经时间平均池化得到 \(T\)，再按 VAE 下采样因子映射为隐网格坐标 \(T'\)。视频分支把首帧对应位置特征直接搬运到各帧轨迹位置形成 \(xtraj\)，非轨迹位置置零而首帧保留原貌，避免额外运动编码器带来的分布偏移与稀疏信号衰减。音频分支由 \(T\) 派生归一化位置 \(r\)、中心差分速度 \(v\) 与加速度 \(a\) 及其模长构成 8 维特征，经符号对数压缩与三层多层感知机编码为运动 tokens，再以交叉注意力注入音频分支并经可学习门控融合。混合流匹配（hybrid flow matching）为轨迹区与背景区设置不同概率流，训练按掩膜组合输入与速度场，推理在 \(t = 1\) 时以 \(xtraj\) 初始化轨迹区、以高斯噪声初始化背景区。原文未给出视频帧率 fps、音频采样率与隐维度 \(d\) 的具体数值，冻结范围亦未说明。

**关键实验与核心代价：** 在 50 个代表性视频构成的定量评测集上，表 1 同组可比显示 Tora3 的 Fréchet Video Distance（FVD，越低越好 ↓）为 784.1，音视频同步指标 FGAS（越高越好 ↑）为 0.234，事件级指标 Event Timing Error（ETE，越低越好 ↓）为 0.181，强度级指标 Motion-Audio Intensity Correlation（MAIC，越高越好 ↑）为 0.63，轨迹保真指标 Trajectory Error（TrajError，越低越好 ↓）为 12.13。听感方面仅报告 AudioBox-Aesthetics 等神经代理指标，其中 Production Quality（PQ，越高越好 ↑）为 7.09，未提供人工主观平均意见分（mean opinion score, MOS）或 AB 偏好测试。关键消融显示混合流匹配对照中美学分数（Aesthetic Score, AS，越高越好 ↑）从 4.47 变为 4.61，FVD 从 811.8 变为 784.1。代价与例外是 Tora3 的 AS 4.61 低于 MOVA 的 4.63，Production Complexity（PC，越低越好 ↓）1.81 不及 MOVA 的 1.77，CLAP 0.44 不及 MOVA 的 0.46。

**适用边界与深读导览：** 结论成立前提是轨迹条件给定的离线整段生成与运动相关分布，评测限于 50 个视频与自动轨迹估计，未覆盖材质属性、接触动力学与三维声传播等更丰富物理因素，作者亦将其列为未来工作。项目页提供示例视频可对照观察运动与声音对齐现象，但本文不据此虚构听感。值得深读的线索是共享轨迹如何在视频分支的无参数搬运与音频分支的二阶运动学交叉注意力之间分工，又以区域感知的流匹配在保真与一致之间权衡。

🔗 **开源资源**

- 论文所列链接：<https://ali-videoai.github.io/tora3_page> → <https://ali-videoai.github.io/tora3_page/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 60. [全类型音频伪造检测的鲁棒性与泛化挑战](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836628-d6ba7d4207/)

> 英文题目：*[AT-ADD: All-Type Audio Deepfake Detection Challenge Summary](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836628-d6ba7d4207/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.5/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836628) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.14249v1.pdf)

👥 **作者与机构**

- Yuankun Xie：Communication, University of China, & Ant Group, Beijing, China
- Haonan Cheng：Communication, University of China, Beijing, China
- Jiayi Zhou：Machine Intelligence, Ant Group, Shanghai, China
- Xiaoxuan Guo：Communication, University of China, Ant Group, Beijing, China
- Tao Wang：Machine Intelligence, Ant Group, Shanghai, China
- Changhao Zhang：Machine Intelligence, Ant Group, Shanghai, China
- Jian Liu：Machine Intelligence, Ant Group, Shanghai, China
- Weiqiang Wang：Machine Intelligence, Ant Group, Shanghai, China
- Ruibo Fu：Institute of Automation, Chinese, Academy of Sciences, Beijing, China
- Xiaopeng Wang：Beijing Institute of Technology, Beijing, China
- Hengyan Huang：Communication, University of China, Beijing, China
- Xiaoying Huang：Communication, University of China, Beijing, China
- Long Ye：Communication, University of China, Beijing, China
- Guangtao Zhai：Shanghai Jiao Tong University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 现有音频伪造检测多在干净语音上评估，输入为单条音频波形、输出为真或假的二分类判定，但在真实部署中会遇到录音设备、声学环境与后处理链带来的分布偏移，同时伪造形式已从语音扩展到环境声、歌声与音乐。文中将假定义为基于深度神经网络方法生成的音频，真定义为非深度伪造音频，并明确压缩、重采样、变速、变调与回放等信号失真不改变真假标签。Track 1 要求在参考说话人防泄漏与未见生成器条件下保持鲁棒，Track 2 则要求在测试时未知音频类型条件下给出统一判定。已有 ASVspoof 与 ADD 系列在语音上进展迅速，但其协议难以同时覆盖真实信道扰动与异构音频类型间的泛化，因而需要受控可比的新基准。

**核心思路与方法架构：** 与单类型干净基准相比，本文的增量是保留二分类任务形式，新增鲁棒语音与全类型两条互补赛道，并以封闭数据、统一划分与未见生成器评估来隔离泛化能力。沿单条未知类型音频样本看，系统先提取音频表示，再经后端分类器输出真假分数并经阈值判定，优胜方案或经类型路由选择分支检测器，或以统一模型融合多前端表示后直接判定。自监督学习（self-supervised learning，SSL）表示指利用音频自身构造监督信号预训练的大规模音频表示，本文优胜系统多复用 W2V-BERT 2.0、XLSR、BEATs 与 EAT-large 等已预训练前端，搭配 AASIST 系列图注意力后端完成谱时建模。训练侧允许信号级增强与可追溯通用预训练模型，冻结与更新边界因队而异，如冻结路由、阶段性冻结加 LoRA（low-rank adaptation，低秩适配）再联合微调或全量微调，推理侧常见多裁剪与对数几率（logit）或分数加权融合。

**关键实验与核心代价：** 评测采用 Macro-F1（宏平均 F1，对真假两类 F1 取平均，越高越好 ↑，单位 %，分母为类别平均而非样本准确率）。在同一 Track 1 决赛评估 Eval 划分下，以 Macro-F1（%）为指标，第一名 WaveShield 为 90.71%，高于第二名 Fosafer 的 86.67%。在同一 Track 1 Progress 划分下，以 Macro-F1（%）为指标，第三名 sonomsl 为 86.63%，高于第二名 Fosafer 的 85.31%。在同一 Track 2 Eval 划分下，以 Macro-F1（%）为指标，第一名 starfire 为 96.10%，高于第二名 orange9 的 95.58%。在同一 Track 2 Progress 划分下，以 Macro-F1（%）为指标，starfire 为 96.28%，高于 orange9 的 95.13%，其中 Progress 为按评估分布采样的占完整评估 20% 的子集。关键代价是优胜系统多为多子系统集成并配合多裁剪推理，如 orange9 采用随机 4 秒裁剪训练与 5 裁剪推理，原文未报告 RTF（real-time factor，实时系数，越低越好 ↓）或时延实测，也未提供可核对的消融增益数值。本文为检测任务，未涉及生成语音听感评测，故无人工主观 MOS（mean opinion score，平均意见分，越高越好 ↑）对比。

**适用边界与深读导览：** 结论成立前提是封闭数据、仅用官方训练与开发集、不用外部伪造检测数据与评估自适应，未见生成器与 OOD 真实样本仅覆盖文中所列来源，跨设备与扰动组合之外的部署条件仍未验证。官方网站 https://at-add.com 可对照任务说明与排行榜动态。后续深读可围绕类型路由误差如何传导到最终真假判定，以及增强、融合与多裁剪的联合收益在异构类型间是否均衡来核查证据链。

🔗 **开源资源**

- 论文所列链接：<https://at-add.com> → <https://www.at-add.com/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 61. [只听语气就能分辨态度吗，语音情感分析的韵律主导证据](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838667-7a1d8a50e2/)

> 英文题目：*[SpeechSense: A Paralinguistic-Focused Dataset for Fine-Grained Speech Sentiment Analysis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838667-7a1d8a50e2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3838667) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.17931v1.pdf)

👥 **作者与机构**

- Shicheng Ma：Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong
- Wenqian Cui：Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong
- Irwin King：Department of Computer Science and Engineering, The Chinese University of Hong Kong, Hong Kong, Hong Kong

📌 **核心摘要**

**问题与瓶颈：** 语音情感分析的输入为连续语音波形，输出为说话人人际立场类别，关键在于分辨说什么之外的怎么说。主流级联路线先用自动语音识别转写为文本再做文本情感分类，这一过程不可逆地丢弃音高轮廓与节奏等副语言信息，且转写词错会向下游传播，导致声学相近但态度相反的 utterance 转写后不可区分。另一瓶颈是标签粒度失配，IEMOCAP 与 RAVDESS 等主流库聚焦高兴与悲伤等基础情绪，缺少招聘与客服所需的自信与不耐烦等社交敏感立场。

**核心思路与方法架构：** 本文定义自信与讽刺等 8 类韵律主导的人际立场，并以可跨标签复用的语义中性载体句隔离韵律，直击文本流水线丢失怎么说的根因。沿单条样本看，先由 Qwen3-Max 按无显式情感词与语义中性等约束生成时长 3 秒至 8 秒的载体文本，再用 Lovo.ai 的 30 个音色之一以角色扮演式导演指令合成目标韵律，最后经 Prolific 平台至少 3 名标注者独立听辨，以多数票与对齐生成目标两阶段过滤保留 669 个测试片段。训练统一用交叉熵损失，多模态大模型冻结主干并在注意力模块加低秩适配与线性头，语音编码器先训头再整体微调，按离线整句分类评测。

**关键实验与核心代价：** 合成保真方面，以词错率（Word Error Rate, WER, 越低越好 ↓）衡量，Whisper-large-v3 转写下测试集 Avg 列为 3.70%，训练集 Avg 列为 5.42%，其中测试行 Sarc 列为 7.98% 为该行最高而 Neut 列为 3.26%，训练行 Neut 列为 9.98% 为该行最高而 Sarc 列为 8.57%。在 669 个测试片段上，以准确率（ACC）与宏 F1 为指标，最佳声学模型 Qwen2.5-Omni-7B 音频模式监督结果为 56.95% 与 56.76%，高于最强可比纯文本基线同模型文本模式的 26.76% 与 22.27%。零样本时全部模型宏 F1 仅为 1.31% 至 6.63%，监督后多模态音频为 53.38% 至 56.76%，语音编码器为 42.45% 至 45.06%，而 Qwen2.5-Instruct-3B 文本模式监督宏 F1 为 4.60%，低于其零样本的 6.63%。代价方面，多模态音频从 3B 扩至 7B 时宏 F1 从 53.38% 变为 56.76%，增益集中于讽刺与自信等复杂类，标注一致性 Fleiss 系数为 0.4437。

**适用边界与深读导览：** 结论成立前提是合成韵律保真且载体文本确无先验，未覆盖真实录音与非英语及长时对话部署，30 个音色虽覆盖全部标签但仍来自单一引擎。数据集以 CC BY 4.0 在 GitHub 发布，可对照试听验证韵律现象。值得深读的线索是文本中立性是否真由跨架构文本失败共同证成，混淆对是否落在声学相邻而非标签含混，以及说话人与标签矩阵平衡是否真消除音色捷径。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Sher13cked/SpeechSense> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 62. [分层音视频水印如何实现鲁棒篡改检测与定位](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836262-1eaf43cf60/)

> 英文题目：*[LAVA: Layered Audio-Visual Anti-tampering Watermarking for Robust Deepfake Detection and Localization](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836262-1eaf43cf60/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)；[音频水印](/audio-research-portal/papers/?concept=task.watermarking)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836262) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.23957v2.pdf)

👥 **作者与机构**

- Bokang Zeng：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia
- Zheng Gao：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia
- Xiaoyu Li：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia
- Xiaoyan Feng：School of Information and Communication Technology, Griffith University, Brisbane, Australia
- Jiaojiao Jiang：School of Computer Science and Engineering, UNSW Sydney, Sydney, Australia

📌 **核心摘要**

**问题与瓶颈：** 短视频深伪检测不仅要判断视频是否被篡改，还要定位篡改在何时与何处发生，输入为已嵌入水印的视频，包含视觉轨 \(V\) 与音频轨 \(A\)，输出为逐帧篡改概率与视觉可靠时的像素级篡改图。现有主动水印路线多将音频与视觉证据独立建模或做简单分数平均，隐含同步可靠性假设，即两路完整性信号在同一时刻同样可靠。实际分发中视频轨常经 H.264 有损重编码而音频轨经 AAC 或 MP3 转码，容器重封装还会引入亚秒级偏移与轻微变速，两路水印呈现互补的非对称失效，视觉全局坍缩时音频仍可用，音频拉伸失配时视觉仍有效，固定平均因此在压缩与失配下误判或漏检。

**核心思路与方法架构：** 与最接近的朴素平均基线相比，LAVA 保留独立的半脆弱视觉与音频水印，半脆弱指在良性压缩下存活而对局部篡改敏感，仅把推理重构为分层处理，先恢复对齐，再判断通道失效，最后做局部融合与概率校准。沿一条样本看，1 秒视频对应 \(T = f\) 帧与 \(N = f_{s}\) 个音频采样点，具体 \(f\) 与 \(f_{s}\) 原文未给出数值，视觉检测器输出像素图 \(M_{t}\) 并平均为帧分 \(s^{(v)}_{t}\)，音频检测器输出逐采样存在向量并取补集平均为 \(s^{(a)}_{t}\)。系统先用可观测时长比估计拉伸因子 \(\hat{\alpha}\)，当 \(|\hat{\alpha} - 1| \gt  0.01\) 时做线性插值重采样，恰好相等时不校正，再用全视频视觉均值 \(\bar{s}^{(v)}\) 与无量纲阈值 \(\tau = 0.1\) 比较，大于时置 \(g = 1\) 并屏蔽视觉与空间图，等于时视为可靠，随后在偏移候选集内做置信度加权融合，窗口 \(W = 3\) 的局部方差归一化为置信度，最后用温度 \(T^{*}\) 缩放对数几率得到校准概率，后处理除 \(T^{*}\) 外无可学习参数，原文报告合计开销小于 55 ms，门控与偏移搜索需整段视频，据流程推断属离线推理。

**关键实验与核心代价：** 在 LAV-DF 的 JPEG 压缩下帧级 AP 上，LAVA 为 0.999，视觉单分支为 0.453。在 FakeAVCeleb 的 JPEG 视频级 AUC 上，LAVA 为 0.810，视觉单分支为 0.565。在 LAV-DF 的 +0.5 s 音画偏移下帧级 AP 上，LAVA 为 1.000，朴素融合为 0.818。在 LAV-DF 的 +0.5 s 偏移叠加 JPEG 与 32 k MP3 联合退化下 AP 上，LAVA 为 0.982，朴素融合为 0.398。消融显示仅加偏移搜索而不加门控时 JPEG 的 AP 从 0.999 变为 0.895，IoU 从 0.924 变为 0.801，加入门控后恢复为 0.999 与 0.924，完整管线在干净集达到 IoU 0.952 与 ECE 0.001，在 JPEG 下达到 IoU 0.955。代价方面，在 VoxCeleb2 的 JPEG 帧级 AP 上，音频单分支为 0.780，LAVA 为 0.773，反而更低，在 JPEG 叠加 0.95× 拉伸时 LAVA 仅为 0.504，朴素融合为 0.284，双通道同时退化仍大幅下跌，水印保真仅用 PSNR 39.2 dB、SSIM 0.999、SNR 25.3 dB 与 FPR 0.000 衡量，未做人工主观听测。

**适用边界与深读导览：** 上述结论仅在篡改时间稀疏、至少一模态水印可用且偏移落在 -1.0 s 至 +1.0 s 预设 bank 内时成立，原文明确当多数帧被篡改时全视频视觉均值门控无法区分篡改与压缩，此时置 \(g = 1\) 并放弃像素级定位只保留帧概率。双通道同时退化、重压缩下空间碎片化与细粒度归因均显著退化，FakeAVCeleb 归因在 JPEG 下从 1.000 跌至 0.500，偏移评测采用测试标签选优属 Oracle / 理论上限，部署可用的无监督互相关与更强压缩之外的平台失真均未实测。深读可沿拉伸可逆近似、均值门控失效阈值、局部方差置信度与温度校准的分工，核查增益来源与上限水分及代价权衡。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 63. [人格描述为何主导抑郁检测及小样本下的校准边界](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836618-6a59b02b1b/)

> 英文题目：*[HiPAD: A Unified Gait, Audio-Visual, and Personality Fusion Network for Depression Detection, with a Hierarchical Personality Ablation and the Calibration Limits of Domain-Adapted LLMs](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836618-6a59b02b1b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[RNN](/audio-research-portal/papers/?concept=method.rnn)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836618) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2610.14961v1.pdf)

👥 **作者与机构**

- Karol Chlasta：Kozminski University, Warsaw, Poland, WarsawIQ, Warsaw, Poland
- Piotr Struzik：WarsawIQ, Warsaw, Poland

📌 **核心摘要**

**问题与瓶颈：** MPDD-AVG 2026 设 Elder（≥ 60 岁）与 Young 两个队列，各配 G+P（步态）、A-V+P（音视频）、A-V-G+P（两者）三种模态组合，均含人格描述，共六个子赛道。每名被试提供步态 IMU 序列、普通话访谈音视频（每人至多 4 个访谈段）与约 150 词元英文人格描述（含大五特质、人口学，Elder 另含疾病类别），另有中文转写访谈文本向量。既有参赛多按赛道定制，架构差异与数据差异混杂，且既有人格消融保留大五数值，属于软消融。在每队列仅 87 例至 88 例训练、22 例至 23 例测试的小样本下，表示规模与输出校准而非架构选型可能成为瓶颈。

**核心思路与方法架构：** HiPAD 以同一容量配置覆盖五赛道，仅以模态列表实例化，缺失模态补零，非人格模态不少于 2 个时才做交叉注意力，人格流恒旁路注意力仅做拼接。沿单被试追踪，步态、音频 eGeMAPS 65 维或 wav2vec2-base 768 维、视频 OpenFace 2.0 710 维经线性投影至模型宽度 h = 128（2 层双向长短时记忆网络每方向 64 维），时间注意力加权得各模态向量，音视频各段先由同一网络编码再经可学习 softmax 池化合并段间信息。人格侧将冻结 RoBERTa-large 1024 维描述向量、18 维结构向量投影与中文 RoBERTa 768 维访谈文本投影拼接，经 3 层带残差编码器得人格向量，再与非人格向量拼接送入 3 层分类头与可选 2 层 PHQ-9 回归头。标签为二分类 PHQ-9 ≥ 10、三分类 none < 5 / mild 5-10 / severe ≥ 10（原文如此报告，10 处与 mild 上界重叠，原文未解释排他）与 PHQ-9 预测值范围 0 至 27 分，Young 三分类用自身回归预测值在 5.0 / 7.0 处阈值化，Elder 用三分类头取最大。

**关键实验与核心代价：** 在官方 CodaBench 排行榜步态加人格赛道上，最终集成 Elder TLS 0.647 高于 L0 的 0.099，Young TLS 0.578 高于 L0 的 0.113，论文报告协议匹配 L2 平均增益 +0.499，最终集成平均 +0.507，L0 二元 Cohen’s κ 双队列均为 0.00 处于机遇水平。在同一 Elder 步态加人格排行榜上，LoRA 7B 二元 κ 0.776 高于冻结 RoBERTa-large 的 0.646，增量 +0.13，但 TLS 0.582 低于 L2 的 0.632 与最终集成的 0.647，CCC 从 0.549 变为 0.415 且三元 κ 从 0.677 变为 0.553，混合头 TLS 回升至 0.624，定位损伤在回归校准。在固定 HiPAD 架构的音视频赛道上，eGeMAPS 均高于 wav2vec2，如 Elder A-V-G+P 的 0.477 高于 0.459。统一五赛道 HiPAD 平均 G-Score 为 0.482，含非 HiPAD 条目的最优提交为 0.496，e5-mistral 4096 维验证二元 κ 达 0.91 但排行榜 TLS 仅 0.473，呈现容量代价，原文未报告延迟或吞吐实测。

**适用边界与深读导览：** 结论成立前提是中文普通话访谈加英文人格描述的小队列、冻结中等编码器加深集成、TLS 等权平均 F1、CCC 与 κ 的口径，超出该人群、语言与评分口径的泛化未经检验，Elder 分数为挑战关闭时 CodaBench 分数而非组织方复现前三。深读值得核查真消融如何把大五数值移出基线、混合头如何把分类增益与回归失准分离、以及为何加宽隐层、加大嵌入与增加模态在不足 100 例时一致失效而加深集成有效，同时注意附录验证表与正文在队列归属上的字面出入。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 64. [Hi-Singers：面向夸张表情歌唱头合成的野外高清数据集](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838646-c29016b640/)

> 英文题目：*[Hi-Singers: A Comprehensive High-Quality Dataset for Expressive Audio-Driven Singing Head Synthesis](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3838646-c29016b640/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 5.3/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3838646) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.22264v1.pdf)

👥 **作者与机构**

- Yichi Zhang：University of Science and Technology of China, Hefei, China
- Hui Zhang：University of Science and Technology of China, Hefei, China
- Guanjun Liu：University of Science and Technology of China, Hefei, China
- Yuefeng Zou：University of Science and Technology of China, Hefei, China
- Fengzhao Sun：University of Science and Technology of China, Hefei, China
- Jun Yu：University of Science and Technology of China, Hefei, China

📌 **核心摘要**

**问题与瓶颈：** 任务输入为歌唱音频加一张参考人像，输出为与音频对齐的照片级真实感人脸视频。瓶颈在于语音与歌唱之间存在领域鸿沟：歌唱带有复杂旋律与伴奏干扰视听对齐，需要更夸张表情与大张口，且必须与节拍严格同步，否则出现节奏漂移。主流路线如 EMO 与 Hallo 沿用同一架构，仅靠语音数据训练，难以学到大幅度咬字与节奏先验。已有歌唱资源多为小规模实验室 3D 网格或 4D 扫描，缺少大规模野外 2D 真实纹理视频。

**核心思路与方法架构：** 与最接近基线相比，本文保留 Hallo 等通用生成架构不变，增量在于用 29,608 个片段约 170 小时野外高清歌唱视频替换训练数据，并配套 200 个片段平衡语言与曲风的评测集与节奏指标。沿一条样本看，原始素材按 25 fps 与 16 kHz 采样并转码为 H.264 后切片，先经二维人脸对齐网络 face-alignment（用于估计关键点与人脸高度，过滤过小人脸）裁剪为 512×512 单人脸，再用唇同步检测模型 SyncNet（用于检测唇音同步，剔除音画不属同一人脸者）。接着以滑动窗口统计人脸中心平均位移剔除大幅移动者，并以三维关键点加 solvePnP 算法估计相对标准正脸的偏航角、俯仰角与翻滚角，剔除角度过大者。再以人脸质量评估模型 DSL-FIQA（用于评估面部图像清晰度）按每秒 5 帧打分，取均值与四分位距同时做阈值剔除与质量排序，最终切为 20 秒至 25 秒片段，并以 5 项人工评分为金标准学习逻辑回归权重得到综合分。训练时运动模块以 AnimateDiff 预训练权重初始化，论文未说明冻结范围，推理沿用原扩散流程，论文未说明流式或实时约束，可视为离线整段生成，高稳定正脸与高清晰纹理直接补足了通用语音数据缺失的夸张运动与节奏先验。

**关键实验与核心代价：** 在保留的 200 个片段测试集上，Hallo（Hi-Singers）的帧真实感指标 Fréchet Inception Distance（FID，用于评估单帧真实感，越低越好 ↓）为 23.15，低于 Hallo 原始权重的 23.21。同一测试集上，视频距离指标 Fréchet Video Distance（FVD，用于评估时间一致性，越低越好 ↓）为 181.42，低于 Hallo 原始权重的 188.34。同一测试集上，唇同步置信度指标 Sync-C（用于量化口唇同步准确性，越高越好 ↑）为 7.72，高于原始权重的 7.58。同一测试集上，节拍对齐分数 Beat Alignment Score（BAS，用于量化音频节拍与运动速度峰值的高斯加权距离，越高越好 ↑，\(\sigma = 0.2\)，约 200 ms 以上偏移受罚，引自 [13] 而非本文首创）为 0.168，高于原始权重的 0.139。同样条件下，SadTalker 原始权重的 BAS 仅为 0.052，低于 Hallo（Hi-Singers）的 0.168，暴露通用语音模型的节奏失配。由 10 名研究人员打分的 5 分制平均意见分 Mean Opinion Score（MOS，用于评估自然度与整体表现，越高越好 ↑）为 3.92，高于原始权重的 3.85；最显著代价为每种配置在 8 张 NVIDIA A100 上需约 1 周收敛，论文未披露推理时延或 RTF。

**适用边界与深读导览：** 结论仅在正脸、稳定、无遮挡、高分辨率英汉流行等曲风条件下成立，未覆盖大角度侧脸、遮挡、舞蹈或乐器伴随的大位移场景，这些在筛选中已被剔除。数据集已在 Hugging Face 公开，可对照其夸张张口与节奏摆动现象，但论文未提供可核对的在线演示网址与听感细节。值得细看的是过滤阈值数值缺失与表文数字出入对可复现性的影响，以及跨语言与曲风子组中原始权重反超的例外是否动摇平均最优的解释。

🔗 **开源资源**

- 数据相关资源：<https://huggingface.co/datasets/CharlesZhang-USTC/Hi-Singers> — 链接可访问（HTTP 200）；受控访问（gated）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 65. [充分信号为何在不同模型间听法不一](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832555-239698af05/)

> 英文题目：*[If It's Good Enough for You, It's Good Enough for Me: Transferability of Audio Sufficiencies across Models](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832555-239698af05/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.8/10 | 技术严谨 6.2/10 | 实验充分 6.6/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3832555) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.02937v1.pdf)

👥 **作者与机构**

- David A Kelly：King’s College London
- Hana Chockler：King’s College London

📌 **核心摘要**

**问题与瓶颈：** 音频分类需将单声道波形映射为离散标签，如把 RAVDESS 口语判为 calm 等 7 类、把 GTZAN 音乐判为 blues 等 10 类、把口语判为 real 或 fake 两类。现有深模型决策不透明，类似 Clever Hans 仅凭部分线索即可答对，单模型最小充分信号能否被他模型同义接受完全未知。高维音频中不同模型可能依赖互不重叠的频带，若各自走捷径，准确率相近也会掩盖信息消费的根本分歧，难以用准确率与精确率辨别。

**核心思路与方法架构：** 核心洞察是最小充分频带能否被他模型接受可直接度量模型间信息消费是否一致，而不只看精度高低。沿一条单声道样本的表征流，方法分四步衔接：第一步对波形做傅里叶变换得到频域表示，用 freqrex 以二值掩码标记各频率保留或置零，经逆变换重建时域波形；第二步以 top-1 类别不变检验充分性，再叠加必要性与置信度不低于原置信度 50% 的约束得到完整信号，该步只做冻结模型的推理而不更新骨干；第三步将源模型的充分或完整时域信号直接送入同任务其余模型复判，所有源模型与目标模型均冻结且均为微调通用音频骨干如 Wav2Vec2；第四步以类别一致加谱熵约束判定 α 可迁移性，ε 取 1.0 时退化为只看类别，从而直击捷径依赖不可比的根因。

**关键实验与核心代价：** 在 RAVDESS 语音情感识别上，VC3 的 Acc. 为 0.91，高于同表最低的 VC5 的 Acc. 0.82，说明精度相近掩盖了迁移分歧，音乐流派充分信号平均仅约 26% 可迁移。在深伪检测上，SP1 的 Acc. 为 93%，低于其余两模型的 99%，但其真伪全局签名方向反而相反。在表 5 同列逆信号 real 列对照中，短时客观可懂度（STOI，越高越好 ↑）在 SP1 上为 0.14，高于 SP2 的 0.05，而充分与完整信号经自动语音识别转写后与原文的 Levenshtein 比率均约为 0.99。在 ASVspoof2019 上将伪造全局签名叠加到真实音频后，SP3 有 53% 被翻转为伪造，高于 SP1 的 0%，主导代价是逆信号仍保留可懂语音且近乎静音仍被判为 real。

**适用边界与深读导览：** 结论仅在 δ 取 0.5、单一样本单充分信号、微调通用音频骨干的条件下成立，未覆盖多充分信号、从零构建的专用伪造检测器与实时流式约束。表 5 六行未标注上下半区分属哪个数据集，不可据此认定数据集归属。静音被判为 real 的本体论问题与 flat-earther 成因仍属推测。下文线索可聚焦为何同精度模型在功率谱密度与谱熵上呈现相反的真伪模式，以及完整信号何时反而降低迁移。

🔗 **开源资源**

- 论文所列链接：<https://doi.org/10.5281/zenodo.1188976> → <https://zenodo.org/records/1188976> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 66. [跨语言与缺失人脸条件下的说话人身份识别](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836612-52461fa756/)

> 英文题目：*[Learning Speaker Identity Beyond Language and Modality Constraints: Insights from the POLY-SIM 2026 Challenge](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836612-52461fa756/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[人脸与声音身份关联](/audio-research-portal/papers/?concept=task.face-voice-association)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836612) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.13669v1.pdf)

👥 **作者与机构**

- Marta Moscati：Institute of Computational Perception, Johannes Kepler University, Albatross AI, Linz, Austria
- Muhammad Saad Saeed：University of Michigan-Flint, Flint, United States of America
- Marina Zanoni：BDO DIGITAL Gmbh, Düsseldorf, Germany
- Mubashir Noman：Mohamed bin Zayed University of Artificial Intelligence, Abu Dhabi, United Arab Emirates
- Rohan Kumar Das：机构信息未能从会议 PDF 纯文本可靠映射
- Monorama Swain：Institute of Computational Perception, Johannes Kepler University, Linz, Austria
- Yassin Terraf：College of Computing, Mohammed VI, Polytechnic University, Benguerir, Morocco
- Yufang Hou：IT:U Interdisciplinary Transformation University, Linz, Austria
- Elisabeth Andre：University of Augsburg, Augsburg, Germany
- Khalid Malik：University of Michigan-Flint, Flint, United States of America
- Markus Schedl：Institute of Computational Perception, Johannes Kepler University, Human-centered AI Group, AI Lab, Linz Institute of Technology, Austria, Linz, Austria
- Shah Nawaz：Institute of Computational Perception, Johannes Kepler University, Linz, Austria

📌 **核心摘要**

**问题与瓶颈：** 待解决的是把人脸图像与说话语音对应到同一说话人身份的人脸-声音关联，输入为配对的人脸图像和语音段，输出为在 P 个候选身份中选出的说话人标签。主流多模态路线在训练与测试均有完整视听输入时尚可，一旦测试时人脸因遮挡、设备故障或隐私约束缺失而仅剩音频，性能即大幅下滑，同时训练为英语而测试为乌尔都语时的语言切换会因声学与音素差异进一步拉低识别效果。已有 VoxCeleb 与 VoxBlink 等大规模视听数据集及关联模型多假设模态完整且单语，难以同时应对缺失视觉模态与跨语言泛化这两类真实失效。

**核心思路与方法架构：** 与保留英语完整视听训练的最接近多模态基线相比，本文的增量不在新编码器而在以四个评测协议系统隔离缺失模态与跨语言影响，并配套基线与套件形成可比基准。沿一条英语训练样本看，配对的人脸图像经已在大规模人脸识别数据上预训练的卷积神经网络得到人脸嵌入，配对的英语语音段经在挑战英语训练数据上预训练的说话人音频编码网络得到声音嵌入，两路嵌入分别送入双分支结构的人脸分支与声音分支，再由融合模块合成为多模态嵌入并以交叉熵按说话人类别优化。原文未披露采样率、帧率、嵌入维度与冻结或更新边界，推理时人脸与音频均可用的协议用双模态嵌入判别，人脸缺失的协议仅以音频输入判别，均在 P 个候选中预测匹配身份，原文未说明缺脸时融合模块的具体回退计算与检索所用相似度量。

**关键实验与核心代价：** 在 MAV-Celeb 英-乌尔都语实验中以 P-准确率衡量，单位为准确率 %，越高越好，分母为各协议测试对数，总体分为四协议得分的算术均值。平均列基线融合与正交投影为 73.37，而 MaskedFOP 为 99.89，前者低于后者。在英语纯音频的 P4 子组中，基线为 52.53，MaskedFOP 为 99.80，前者低于后者。在乌尔都语纯音频的 P6 子组中，基线为 43.87，MaskedFOP 为 99.94，前者低于后者。在英语视听的 P3 子组中，MRAF 为 100，基线为 98.82，前者高于后者，同时 P5 出现 MaskedFOP、MRAF 与 AMR 均为 100 的三方并列。作者将领先队伍的优势解释为利用了测试输入的无监督适配而基线仅把测试输入作推理输入，该解释为组织者观察而非隔离单一因素的受控消融，原文未提供消融、显著性检验与训练推理成本、时延或吞吐实测。

**适用边界与深读导览：** 上述结论仅在 MAV-Celeb 访谈与脱口秀域、英语训练标签可用且英-乌尔都双语测试输入充足的条件下成立，未覆盖无测试时目标语数据的未听过语言、缺失音频、除缺脸外的遮挡变体与部署端隐私算力约束，本文亦无可试听的音频演示页。值得深读的是领先方法的增益究竟来自可迁移的鲁棒表示还是对评测集分布的测试时聚类适配，以及新增的提交互异性校验能否真正保证多模态与缺失模态赛道被独立评估。

🔗 **开源资源**

- 论文所列链接：<https://github.com/msaadsaeed/polysim> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 67. [因果拆解音频分类器：充分、必要与完整频点](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832554-1e74ad83ef/)

> 英文题目：*[I Guess That's Why They Call It The Blues: Causal Analysis for Audio Classifiers](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3832554-1e74ad83ef/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3832554) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.16675v1.pdf)

👥 **作者与机构**

- David A Kelly：King’s College London
- Hana Chockler：King’s College London

📌 **核心摘要**

**问题与瓶颈：** 音乐内容分析中流派识别以 30 秒 wav 为输入，输出 blues、disco 等 10 类标签，现有大模型常依赖非音乐相关的虚假关联做决策。论文以 19 世纪 Clever Hans 马为喻，指出模型只是在读提问者暗示而非理解音乐，现有遮挡或失真只能证明模型失效，却无法定位信号中究竟哪部分频率被使用。困难在于真实乐器泛音列存在物理因果关联，而数字信号允许独立干预，需在完全黑盒条件下找到最小充分依据并证明其可操控性。

**核心思路与方法架构：** 与最接近的图像 ReX 基线相比，FreqReX 保留基于实际因果（actual causality）责任排序加贪心构造的思想，将干预对象从像素遮挡改为傅里叶频谱中频率分量的直接移除。对一条 GTZAN 30 秒 blues 样本，方法先求傅里叶变换 F 得到约 240,000 个频率点，按分区数 p 组合查询黑盒模型，估计每个频率的充分责任为 \(1/|S|\) 并形成责任图。再按责任从高到低逐个累加 \(bf\) 并经逆变换 \(F^{-1}(bf)\) 查询，当 top-1 预测 \(N(F^{-1}(bf))\) 与原类别 \(N(x)\) 一致且满足链长不小于 5 次稳定及置信度不低于 0.5 倍原分时记为充分子集。继续累加至同时满足自身充分且移除后变类，并微调至类别加分数 \(NR\) 与原分在 2 位小数一致，分别得到必要子集与完整子集，全程模型权重冻结仅做推理调用，短时傅里叶变换（Short-Time Fourier Transform，STFT）则将 F 频 bins 就近匹配到帧级 bins 以实现更细粒度干预。

**关键实验与核心代价：** 论文摘要与引言汇总报告只改 1 个频率即变类成功率为 58%，改 5 个频率时为 78%，经 STFT 细调后以更小改动在 62% 输入上变类成功，三者原文未明确分母划分，不直接等同某表某行全量威胁率，分模型细化见 Table 3 与 Table 4。在 GTZAN 正确分类子集、攻击成功率（越高越好 ↑）指标下，Whisper 为 0.82，AST 为 0.48，前者高于后者。换到 1 个频率即成功占比（↑）指标下，DistilHuBERT 1 为 0.58，AST 为 0.18，前者高于后者。在 RAVDESS 正确分类音频、同一预算下，Wav2Vec2 攻击成功率为 0.99，其中 1 个频率即成功占比为 0.79，正文明确该 0.79 为成功攻击子集占比。换到同成功率下比较 1 个频率占比（↑）指标时，Whisper 同为 0.99 但 1 个频率占比仅为 0.09，低于 Wav2Vec2 的 0.79。代价侧完整集平均需将必要集分数平移 0.23，原文记 σ = 0.17，且叠加态音频经描述已不具音乐感，全文无人工主观听测与神经代理指标对比。

**适用边界与深读导览：** 结论成立依赖信号周期性使 F 与 FT 良定义、数据层面因果独立假设成立、黑盒可任意改输入观输出，且 GTZAN 本身含标注争议而 RAVDESS 仅为单声源独唱，wav 整数量化回映射可能抹除浮点小扰动而 numpy 数组直送则可保留攻击效果。未覆盖多声源混叠、实时流式约束与终端回放可听性验证，论文未提供可核对的人工听测人数与置信区间。深读可沿责任峰分布是否跨架构一致、必要频率计数与逆分类归属，以及 country 与 disco 为何需更大充分占比展开核查。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ReX-XAI/ReX> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 68. [音乐如何指挥长视频混剪：全局规划与分段精修的协同](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836428-2111f251df/)

> 英文题目：*[GLANCE: A Global–Local Coordination Multi-Agent Framework for Music-Grounded Non-Linear Video Editing](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3836428-2111f251df/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836428) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.05076v1.pdf)

👥 **作者与机构**

- Zihao Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Haibo Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiyang Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Siyao Dai：机构信息未能从会议 PDF 纯文本可靠映射
- Huanjie Dong：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaohan Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Yolo Y. Tang：机构信息未能从会议 PDF 纯文本可靠映射
- Yixin Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Qifan Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Lifu Huang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 任务输入为用户意图 Q、音乐轨 M 与源视频集合 V，输出为由源片段拼接的时间线 T，需同时满足节奏对齐、情感一致、故事完整与长程结构约束。现有固定管线与检索拼接范式难以适应多样提示、音乐结构与异构素材，全局规划缺失使局部最优拼接后出现重复镜头与人物断裂。开放式创作允许多个同样合理的剪辑结果，基于单一参考的检索准确率或成功率难以衡量质量，作者主张逐拍计数也无法反映乐句与视觉动势的配合。

**核心思路与方法架构：** 与固定工作流不同，本文采用外环自适应规划加内环 Observe-Think-Act-Verify 细化，并以预防加纠正的全局局部协调解决合成后冲突。音乐分析智能体先切分 M 为多个区间并提取能量、情感与节拍向量 I_i，规划智能体结合 Q 生成每段指令 q_i，构建智能体组织为有向无环任务图，视频分析智能体同步提取场景边界与字幕关键词 S。内环按拓扑序执行，上下文控制器只暴露全局信号与已完成子任务状态构成的束 C_i，检索智能体生成多个查询并调用视觉语言检索与文本搜索召回候选，粗剪智能体排序组装，精修智能体诊断错位并在必要时触发重执行。合成后诊断智能体构建冲突图并按冲突类型与任务依赖划分为修复区，自下而上协商只改区内片段并在跨区冲突出现时合并再修，直至冲突边清空或达到最大迭代后做全局精修，全程无训练更新，直接调用预训练 backbone 推理。

**关键实验与核心代价：** 在 MVEBench 全量平均的 1-5 分智能体评价下，同 backbone 的 On-beat Overall Quality 一项中 GLANCE (GPT-4o-mini) 的 3.37 高于 VideoAgent 的 2.53，以基线分为分母的相对增益为 33.2%。同条件下 Story-driven Overall Quality 一项中 GLANCE (GPT-4o-mini) 的 3.33 高于 VideoAgent 的 2.88，相对增益为 15.6%。正文给出 GLANCE (Gemini) 在 Rhythm Alignment 的 3.72 高于 VideoAgent 的 3.04，在 Story Completeness 的 3.75、Character Continuity 的 3.68、Instruction Following 的 3.95 高于 VideoAgent 的 3.13、3.04、3.06。消融显示去掉自下而上协商后 Rhythm Alignment 从 3.72 变为 3.36，而去掉区域分解后效率为 0.76，低于完整版的 1.00 并为该列最低。人工评价复现了排序，判分器与人工的平均 Spearman 相关为 0.67，原文未提供可核对的训练或推理延迟实测。

**适用边界与深读导览：** 结论成立于 MVEBench 的 8 种保留组合与 1-5 分评价维度内，不覆盖已排除的欠定与容量不足组合，短音乐故事驱动组合亦未纳入。框架为免训练推理，未报告端侧延迟、吞吐或显存占用，跨 backbone 比较为框架与基座联合差异，不可单归因于协调机制。建议深读时沿同一长音乐样本追踪预防性上下文如何减少重复素材，再看冲突图区域划分与自下而上协商如何在质量与 token 开销之间权衡，并对照附录中外环与内环伪代码核对执行顺序。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ZihaoLinQZ/GLANCE-Video-Editing-Agent> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/linyqh/NarratoAI> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/modelscope/FunClip> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 69. [TimeCues Studio：把整套曲库标注与算法比对放在同一时间轴上](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834750-8b23c430bf/)

> 英文题目：*[TimeCues Studio: A Workspace for Music Annotation and Algorithm Prototyping](/audio-research-portal/posts/conference-acmmm-2026-conference-paper-id-acmmm2026-3834750-8b23c430bf/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 4.9/10 | 清晰度 5.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3834750) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2609.10338v1.pdf)

👥 **作者与机构**

- Sapir Caduri：Bar-Ilan University, Ramat Gan, Israel
- Yoav Goldberg：Bar-Ilan University, Ramat Gan, Israel

📌 **核心摘要**

**问题与瓶颈：** 多媒体应用需要精确的音乐标注，即落在时间轴上的位置、区段或循环，用于自动 DJ 混音、曲目导航以及灯光与视觉同步，错过边界会被立即察觉。输入是完整混音及其分轨音频，输出是与节拍网格对齐的标记，包括单点提示、非重叠边界、可重叠区段以及 DJ 循环与模式，并附标签与关键度。现有主流工具一次只处理一首曲目，缺乏整库管理、团队协作与算法对比，每次评测都要拼凑多套工具。更根本的失效在于歧义，同一边界常有多个合理起点而中间位置反而不可接受，现有记录只存单一时间戳并以固定容差窗计分，无法为命中任一候选的算法记功。

**核心思路与方法架构：** 与最接近的单轨标注器相比，本文保留通用特征与第三方检测器，增量是面向团队整库的一体化工作区、多候选与关键度感知的标注结构，以及同画布对比与原型沙箱。以一首待标注曲目为例，管理员先校准节拍网格，支持固定速度、漂移速度曲线与手动逐拍三种模式，并以节拍器试听核对，标注者在共享网格上工作。默认 3-band 波形将低频、中频与高频以不同颜色叠成单一轮廓，使 bass 出现或 treble 渐强等频带级事件可直接定位，另可叠加频谱图、MFCC 与 chroma 等层，并可切换至 Demucs 分离的人声、鼓组、贝斯与其他任一分轨单独渲染，Demucs 是将混音拆分为人声、鼓组、贝斯与其他分轨的神经源分离模型。标注按层组织，浏览器内 Python 脚本即 Custom Detector 可预填候选，AutoGuess 对多算法预测在窗口内聚类并按一致数生成复核卡，标注者接受或修正后复制入人工金层，所有改动自动保存。同一容差 \(\tau\) 与可选权重 \(w_o\) 驱动的歧义感知评测器对命中任一候选记命中，采样率、特征帧率与模型参数量等论文中未提及。

**关键实验与核心代价：** 附录以 109 首 EDM 语料为评测设置，以成对容差窗边界 F1（容差窗内贪心一对一匹配后计标签一致，不用类别型 Kappa 或 Alpha）度量标注者一致性并排序最不一致曲目复核，其中结构词表内 drop 类边界占比 39% 高于 buildup 类的 23%，breakdown 类占比 11% 高于 bridge 类的 5%，约 20% 边界被标为可选而其余关键边界需精确落点。中位每轨约 10 个边界，intro 与 outro 各占 10%，silence 占 3%，标注者在频率着色 3-band 波形上多以目视而非反复试听定位频带级事件。主要代价是需预计算 Demucs 分轨与特征缓存，磁盘占用与清除机制仅以图示说明而未给出具体数值，工具以单条 Docker Compose 命令部署并随附 3 首 CC0 曲目本地试用。

**适用边界与深读导览：** 结论成立前提是节拍网格清晰的 EDM 与 DJ 风格曲目，以及需要多人协作建库并迭代检测器的团队或演出同步工程师，随附 3 首 CC0 曲目可在本地端到端试用。未覆盖变速现场、无网格拼贴曲目、跨流派泛化，以及标注提速与一致性提升的受控测量。下文值得核查的是多候选命中规则与关键度加权如何改变召回，以及共识窗口与一致阈值在复核工作流中的权衡。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---
