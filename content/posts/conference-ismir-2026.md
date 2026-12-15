---
title: "ismir-2026 论文深度解读"
date: 2026-12-15
draft: false
layout: "posts"
paper_digest_pipeline_owned: true
tags: ["半监督学习","变分自编码器","表示探测","参数高效微调","大语言模型","带宽扩展","端到端学习","对比学习","多模态学习","多任务学习","翻唱与曲目识别","符号音乐生成","高效推理","歌唱技能与音准质量评估","歌唱生成","公平性","光学乐谱识别","规则与词典方法","和弦识别","混合专家模型","基准测试","基准设计","激活因果干预","检索增强","教育","节拍跟踪","进化优化","开源工具","可解释性","可验证奖励强化学习","空间音频","扩散模型","乐谱对齐","领域适应","流匹配","流式处理","鲁棒性","模型评估","模型融合","偏好优化","评测协议","迁移学习","强化学习","强制对齐","人类参与评测","软件工具","神经编解码与离散单元","生成对抗网络","生成模型","生理信号","声学系统参数估计","声学响应预测","声音感知情感估计","声音合成器反演","时频分析","实时处理","实体链接与消歧","视觉音乐转录","数据标注","数据集","数据集构建","数据增强","听觉与音乐认知","统计分析","图神经网络","无监督学习","稀疏逆问题求解","稀疏自编码器","向量量化","信号处理","掩码生成建模","一致性模型与少步蒸馏","音高与旋律提取","音乐","音乐分析","音乐后期制作","音乐混音","音乐检索","音乐结构分析","音乐驱动演奏动作生成","音乐生成","音乐推荐","音乐文本检索","音乐信息检索","音乐源分离","音乐转录","音频编辑","音频编码","音频补全与局部重绘","音频分类","音频检索","音频交互","音频深度伪造检测","音频生成","音频事件检测","音频问答","音频修复","音频指纹","音频质量评估","音频字幕生成","音视频","音视频声源分离","用户研究","语言识别","语音","语音编辑","语音克隆","预训练","约束数值优化","正则化","知识蒸馏","主观评测","注意力机制","状态空间模型","自回归模型","自监督学习","Adapter","CNN","Conformer","LoRA","MIDI力度估计","RNN","SFT","Transformer"]
categories: ["ismir-2026 论文"]
description: "共收录 135 篇 ismir-2026 会议论文深度解读"
paper_digest_page_type: index
paper_digest_reader_quality: "reader-facing-page"
paper_digest_reader_quality_schema_fingerprint: "0591bc89faa58048aa97bb75ab5c5fb13dd2c03caf24e0268ff442a5049b9d01"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-understanding","label":"音乐分析"},{"facet":"task","id":"task.transcription","label":"音乐转录"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"},{"facet":"task","id":"task.music-mixing","label":"音乐混音"},{"facet":"task","id":"task.singing","label":"歌唱生成"},{"facet":"task","id":"task.music-structure-analysis","label":"音乐结构分析"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.audio-quality","label":"音频质量评估"},{"facet":"task","id":"task.optical-music-recognition","label":"光学乐谱识别"},{"facet":"task","id":"task.music-separation","label":"音乐源分离"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"task","id":"task.audio-restoration","label":"音频修复"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.cover-song-identification","label":"翻唱与曲目识别"},{"facet":"task","id":"task.beat-tracking","label":"节拍跟踪"},{"facet":"task","id":"task.score-alignment","label":"乐谱对齐"},{"facet":"task","id":"task.audio-affect-estimation","label":"声音感知情感估计"},{"facet":"task","id":"task.synthesizer-inversion","label":"声音合成器反演"},{"facet":"task","id":"task.pitch-melody","label":"音高与旋律提取"},{"facet":"task","id":"task.music-retrieval","label":"音乐检索"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.bandwidth-extension","label":"带宽扩展"},{"facet":"task","id":"task.chord-recognition","label":"和弦识别"},{"facet":"task","id":"task.acoustic-parameter-estimation","label":"声学系统参数估计"},{"facet":"task","id":"task.entity-linking","label":"实体链接与消歧"},{"facet":"task","id":"task.visual-music-transcription","label":"视觉音乐转录"},{"facet":"task","id":"task.music-post-production","label":"音乐后期制作"},{"facet":"task","id":"task.music-recommendation","label":"音乐推荐"},{"facet":"task","id":"task.music-text-retrieval","label":"音乐文本检索"},{"facet":"task","id":"task.audio-coding","label":"音频编码"},{"facet":"task","id":"task.audio-inpainting","label":"音频补全与局部重绘"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"task","id":"task.event-detection","label":"音频事件检测"},{"facet":"task","id":"task.av-source-separation","label":"音视频声源分离"},{"facet":"task","id":"task.language-identification","label":"语言识别"},{"facet":"task","id":"task.midi-velocity-estimation","label":"MIDI力度估计"}]
paper_digest_tags_scope: "aggregate-primary-task-counts"
---

# ismir-2026 论文深度解读

本汇总收录已核验计划中全部 135 篇已完成分析、标签分配和单篇页面生成的论文。

🏷️ 标签说明：本期标签来自新版词表；热门方向只统计主任务。

## ⚡ 会议概览

计划入选的 135 篇论文已完成深度分析、读者文章和单篇页面生成。

### 🧭 会议研究脉络

- **焦点方向**：[#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)（31 篇，最高 7.1 分）、[#音乐转录](/audio-research-portal/papers/?concept=task.transcription)（16 篇，最高 7.5 分）、[#音乐生成](/audio-research-portal/papers/?concept=task.music-generation)（9 篇，最高 7.1 分）、[#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)（8 篇，最高 7.0 分）。
- **阅读与开源快照**：共 135 篇完成评分（精读必看 0 篇 · 重点关注 33 篇 · 速览参考 102 篇）；资源覆盖 💻 代码 16 篇、🤗 模型或数据 7 篇、🔊 试听演示 0 篇。

### 🎯 三档阅读分级

<details>
<summary>展开完整三档阅读分级（精读必看 0 · 重点关注 33 · 速览参考 102）</summary>

- **📌 重点关注（7.0–7.9 分）**（共 33 篇）：[手写井间谱整页识别：俗乐源谱数据集与两阶段转写](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-199-c1fda2ffc8/)（7.5 分 💻 🤗）、[扩散与一致性精修提升音乐分离](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-146-eab81a9e76/)（7.4 分 💻 🤗）、[音素如何塑造歌声：同歌配对下的多语言演唱分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-524-0a1f5088f0/)（7.4 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[级联选择与静音中断如何实现实时图像乐谱跟随](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-80-73806f2402/)（7.4 分 💻）、[不估计乐器的西方古典音乐转录如何做到轻量而稳定](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-280-8f6cfd50a0/)（7.3 分）、[野外版本识别的鲁棒性： DiVers 数据集、基准与微调研究解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-49-7ae4ed16d1/)（7.3 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[整首歌的美学打分：多音轨注意力与分层不确定性建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-129-064a205986/)（7.2 分 💻 🤗）、[音乐基础模型是否以螺旋结构嵌入音高](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-251-2a0c84748d/)（7.2 分 💻）、[从 MIDI 生成三维钢琴家全身动作：数据定划分与选择性扩散](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-287-c4b65052db/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[只看键盘如何转录完整钢琴音符](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-35-906da4d989/)（7.2 分）、[流式因果自编码器如何兼顾重建与可生成性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-406-39056316a3/)（7.2 分）、[量小节而论订正 整页乐谱识别的评测与新纪录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-520-ff2dac24e8/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[音乐知识如何帮 MIDI 找乐段边界](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-56-9f6de35e06/)（7.2 分 💻）、[弦乐四重奏多声部乐谱识别的数据集与基准](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-60-9317bbaa84/)（7.2 分）、[效果器代码与湿音频的联合嵌入：拓扑与参数如何被一起检索](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-141-21489336a9/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[预测未来以实现低延迟在线节拍与下拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-187-bab64117e4/)（7.1 分）、[实时伴奏为何不能偷看未来：无教师强制的序列级对抗做法](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-192-747f330eeb/)（7.1 分）、[带奏法标注的小提琴语言模型如何从合成数据走向真实录音](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-230-04c6f5fbc8/)（7.1 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[版本识别能否包含音轨识别：统一基准与 Fish 基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-250-fddbb724f1/)（7.1 分）、[冻结编解码器上可演奏的时变控制插件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-315-95b07cda04/)（7.1 分 💻）、[合成预训练加真实微调的多乐器转录开放模型](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-33-37305268ba/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[众包敲击如何建成全球节拍基准 GlobalTap](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-452-1ac78a33dc/)（7.1 分）、[无数据流式蒸馏如何把离线音乐模型变成可演奏乐器](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-538-71b552e97b/)（7.1 分）、[自回归效果链预测如何学习混音风格表征](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-84-0fdde42d2f/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[把大语言模型改成 MIDI 乐手：词表扩张、两阶段训练与真实共创验证](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-182-880033d931/)（7.0 分）、[用自动转写的歌词帮助音乐流派分类](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-261-6be24e7c0e/)（7.0 分 💻）、[节拍自适应的说唱合成如何兼顾歌词与律动](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-267-b623df28c9/)（7.0 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[好层在哪里：音乐基础模型逐层内禀几何与选层代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-270-a0066eeea5/)（7.0 分）、[同一乐谱的多种弹法如何进入同一个表征空间](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-317-41b7f6774e/)（7.0 分）、[超越干声参考的相对效果表示学习](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-318-778582bee9/)（7.0 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[和弦共现里长出的五度圈与调性张力](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-373-e42594e8ac/)（7.0 分 💻）、[事实音乐理解：自由问答失效与可核验集合评分](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-409-36d7acebc2/)（7.0 分 🤗）、[低延迟实时音乐转谱的频带切分循环架构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-83-b88d9365ca/)（7.0 分）
- **⚡ 速览参考（7.0 分以下）**（共 102 篇）：[全合成数据驱动的通用音频到乐谱转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-12-4429a12aaf/)（6.9 分）、[可弹奏指法约束的吉他音频转谱扩散模型](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-196-1ccb517603/)（6.9 分）、[生成模型能否用自身内部信号评价音乐质量](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-218-4afabf51f9/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[国乐声乐饰音的数据集、标注体系与音高基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-247-5e1ee2b86a/)（6.9 分）、[两阶段音频和弦识别：先估计多音高再做和声建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-266-cb9d64949d/)（6.9 分）、[SKY-Piano：以实测手部与身体动作支撑可控比较的钢琴演奏数据集](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-298-84ba41de65/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[循环重建如何为音乐描述提供可扩展监督](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-303-f8150404c7/)（6.9 分 💻 🤗）、[记谱丰富度是否有用：MusicXML 分词 MxlTok 的理解与生成对…](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-371-efb4a65cb7/)（6.9 分）、[乐评如何补上标签描述够不着的复杂音乐查询](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-386-4de9d44adc/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[RNGen 把罗马数字分析改写为生成任务的第一步](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-405-d16031681d/)（6.9 分 💻 🤗）、[反复风格转换为何收敛，循环吸引子、路径依赖与听感分歧](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-422-81a8a2c771/)（6.9 分）、[超越钢琴的跨乐器 MIDI 力度估计](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-433-cdd6fc69af/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[仅用整段配对学会谱面位置与演奏时刻的帧级对应](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-444-ffc85733a0/)（6.9 分）、[主音未知时如何以循环互相关实现可解释的阿拉伯麦卡姆识别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-472-1384674fa4/)（6.9 分）、[小提琴实时转录与跟谱：全因果转录器如何支撑符号级跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-509-0ba754c148/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[先分离后检测：五鼓件潜扩散如何同时给出可编辑鼓组与符号事件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-512-696d42f2eb/)（6.9 分）、[掩蔽扩散如何实现连贯的拍与下拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-98-c85a5dda39/)（6.9 分）、[以傅里叶调制求全局节律的轻量节拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-105-d43a05a057/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[把自动混音改写为逐轨融入的序列决策](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-126-1d9ad5a642/)（6.8 分）、[表现技法感知的吉他音频转指板谱工具解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-128-a7acd431c8/)（6.8 分）、[音频效果表征应记住处理本身还是记住处理后的声音](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-139-2a493a4959/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[预训练音频编码器如何改进音频到总谱转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-164-896185ef3c/)（6.8 分 💻）、[互联网档案馆音乐数据集的大规模开放标注流程](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-195-f944abaa80/)（6.8 分）、[生理信号直接检索音乐，对比学习跨越个体差异](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-201-e8f4c35dd2/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[等变音乐变换器：以自蒸馏约束学移调移时的共享结构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-202-3d058803f0/)（6.8 分）、[门控交叉注意力如何学会爵士钢琴家风格](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-205-f1935c09a7/)（6.8 分）、[可微标签传播如何端到端压缩动机发现的过度生成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-246-1bbfadf276/)（6.8 分 💻）
- **⚡ 速览参考（7.0 分以下）**（续）：[音乐期待的可感知验证：MEX 基准如何检验音频模型的意外与不确定性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-293-1885dff30a/)（6.8 分）、[多码本自回归音乐生成的结构塌缩与结构感知采样](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-338-0f401fff90/)（6.8 分）、[帧级小提琴技巧检测的多尺度混合专家建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-494-85228b9c90/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[现场音乐分离中观众噪声与音乐厅混响的建模与代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-51-cb43e76e9c/)（6.8 分）、[以年代分类度量美韩流行风格的时间差](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-511-fd1d1276f2/)（6.8 分）、[混合音乐中有多少合成成分与分轨能量占比估计](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-518-5c234fa288/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[自由即兴中的交流如何被建模与记录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-78-afec55da4f/)（6.8 分 🤗）、[用稀疏逆解实现可控音乐检索的概念放大与抑制](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-120-6251a2bdcd/)（6.7 分）、[相位突变如何帮助合奏中的钢琴转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-225-be4c3eb740/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[音素与旋律如何共同支撑可控翻唱生成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-269-41c4fc87d4/)（6.7 分）、[联合分布流匹配如何改善合成器外真实声音的重建](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-3-96a6be4bb7/)（6.7 分）、[从棱网格到拍与下拍的节拍跟踪新路径](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-320-d58f51c1bf/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[从音频实例学隐式风格再按主歌单编配钢琴](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-363-ee85090845/)（6.7 分）、[几何迭代检索如何重建神经音频编解码残差层](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-372-3ba33af94d/)（6.7 分）、[MambaVoice 轻量视听歌声分离的混合建模路径](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-379-18e90a53e7/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[用注意力权重丈量音乐口味：歌词、声音与流行度谁在解释播放选择](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-402-2031303d4c/)（6.7 分）、[分轨错峰交接的自动 DJ 过渡优化](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-428-8fe153eb0b/)（6.7 分）、[西方预训练音乐模型向伊朗古典音乐的适配代价与迁移](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-448-c72f86aff0/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[单音中的潜伏复调：基于图的声部进行与和声约简](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-493-7aad93b16f/)（6.7 分）、[相似性检索如何引导扩散模型补全长音乐缺口](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-527-7bd6250d9a/)（6.7 分）、[无需背景集合的音乐感知质量度量：流匹配反演如何充当固定标尺](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-552-84dfd83cc8/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[德彪西手稿如何考验光学乐谱识别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-72-24e78db30f/)（6.7 分）、[离散扩散与渲染音频奖励的合成器参数反演](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-75-e2b8d0f361/)（6.7 分）、[对数频率平移不变的生成音乐检测](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-87-22ab26dc6f/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[音乐带宽扩展在神经编解码器潜在空间中的几何结构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-114-fa100b64cb/)（6.6 分）、[实时音乐伴奏的流式生成与延迟权衡](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-13-7923fdc7f9/)（6.6 分）、[表情丰富的 MIDI 钢琴演奏该如何评价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-184-c4ed72e0fb/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[先由模型提议再由人工修正的乐谱像素标注](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-256-4505c19c00/)（6.6 分）、[交响生成如何用和声骨架兼顾规模与可控](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-258-20f23ce632/)（6.6 分）、[自重复相位比较器如何学出音高与置信度](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-28-041cd89f08/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[木管与弦乐器乐难度为何难以通用](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-322-6351691c4f/)（6.6 分）、[阿拉伯玛卡姆理论如何变成可计算的档案与可演奏的插件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-335-889e8053f2/)（6.6 分）、[从一次预测到协作修订：交互式符号音乐分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-342-7ed9695134/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[编码器中的幽灵：仅凭歌词即可解码的歌手身份表征](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-345-7b498a95a8/)（6.6 分）、[结构锚定的可演奏声音形变：保住行为再换音色](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-370-b4f6e4024d/)（6.6 分）、[符号音乐变换器中的和声表示如何定位与操控](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-384-d542ed77d0/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[阿拉伯玛卡姆识别开放语料与峰对齐基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-414-07427d4782/)（6.6 分）、[技能图谱如何把乐理教材变成可执行的乐谱分析步骤](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-477-f5dfec1844/)（6.6 分）、[动态时间规整哪一段可信：放宽边界重算的一致性检验](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-125-8b69382c8e/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[把超编配乐谱路由进固定槽位：UOT-IR 的结构化压缩](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-148-6f747448e3/)（6.5 分）、[无拆分数据时如何用潜在轨迹引导符号旋律配和声](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-188-26bf641507/)（6.5 分）、[同一唱段多版本谱曲能否恢复文本情感：人类与大语言模型标注的比较](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-206-0c91dc6763/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[弹性节拍下长笛表情时间的软融合对齐与模式分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-279-3c1454159d/)（6.5 分）、[混合人声与伴奏中谁被生成：从整轨检测到分声部判别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-327-4a4d8546d8/)（6.5 分）、[从音符叠加到声部独立：复调感知基准与评价指标初探](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-351-857a9a5705/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[音乐编辑留住了什么：多面语境保持测评 MuseCPEval 解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-357-202971f374/)（6.5 分）、[同一首巴赫为何听感不同，只用演奏信息预测情感偏移](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-413-4ce844d1f5/)（6.5 分）、[帧级盘索里调式分类：互补表示如何分离音阶与表演风格](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-485-d1ef83078d/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[真实广播中的合成音乐检测为何仍然困难](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-539-cc2d222b73/)（6.5 分）、[合成鼓数据为何难用到真实录音与三处改进的效果](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-112-2270180172/)（6.4 分）、[流派捷径还是审美感知：音乐评价中的流行偏置与均衡学习](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-240-51e11b0a66/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[用自己的声音学唱歌：生成式人工智能辅助声乐指导的可行性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-26-73f4cc69c8/)（6.4 分）、[人工耳蜗聆听下的音乐情感：人类感知与基础模型表征的人作曲与 AI 生成对…](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-271-238547258c/)（6.4 分）、[面向联合音乐结构分析的音干专家多门控混合专家框架](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-321-4ba7161246/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[共享隐空间中的语义变调：符号转调监督音频移调](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-34-0f786c72b9/)（6.4 分）、[压缩如何定义爵士和声相似：表面预测与结构复用的对照](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-397-bf3cbb54ed/)（6.4 分）、[联合语言音频嵌入真的懂亮暗与温暖吗](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-403-d49a25e360/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[双耳音乐分离指标为何不可靠：人耳偏好与耳间时间差的脆弱性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-418-f7cf42d2bf/)（6.4 分）、[参考引导的扩散混音与可微调音台，两级控制的质量与代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-421-3750948cbd/)（6.4 分）、[真实现场数据与轨道编辑半监督学习支撑的现场音乐去噪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-424-de0daf30d2/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[鼓点如何拼写为可编辑的声音事件序列](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-468-e86a860c00/)（6.4 分 💻）、[连续音高轮廓的离散词汇学习与韩国传统音乐分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-490-d99f29d290/)（6.4 分）、[潜在空间中边估计失真边复原的音乐修复](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-525-af39439515/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[双时间表示如何支撑交互式歌唱转录的校正](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-7-3f6a009be1/)（6.4 分）、[演奏法与力度双控的高保真小提琴合成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-74-ec27469f1c/)（6.4 分）、[乌德琴指板上的微分音：统一表示、跨传统语料与可听可见播放器](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-198-857c243258/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[不用训练数据的鼓声数字孪生：正向合成与反向分解如何共用一套振膜模态](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-208-ba526b2ff9/)（6.3 分）、[埃塞俄比亚基尼特调式是否符合演唱现实](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-39-1528a66454/)（6.3 分）、[自动混音的两阶段分解为何有效](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-523-bd36fe3edc/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[考级专家标签与免费谱库的跨库对齐](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-530-62bea1a800/)（6.3 分）、[幕后网络如何获得数字存在](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-459-8fbaf441b5/)（6.1 分）、[虚拟乐器预设为何难找：四组用户的表达、策略与系统摩擦](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-534-9de5a25113/)（5.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[从下指令到听后讲：提示与描述的语言分野与跨文化差异](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-223-94838073bc/)（5.8 分）、[长拍短拍之间：巴尔干歌曲非等时网格如何建模逐循环 timing](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-237-73a82746cd/)（5.8 分）、[以循环约束变化：面向个人语料的人机钢琴即兴框架](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-458-47683afdc3/)（5.5 分）

</details>

### 🌟 会议精选焦点

> 🥇 **[手写井间谱整页识别：俗乐源谱数据集与两阶段转写](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-199-c1fda2ffc8/)** · 总分 **7.5**/10（前25% · 数据集与基准 · [#音乐转录](/audio-research-portal/papers/?concept=task.transcription)） · 资源 💻 🤗
>
> 突出维度：开源 8.0/10 · 实验充分 7.6/10 · 创新 7.0/10

### 🏷️ 热门方向

| 方向（仅主任务） | 数量 | 分布 |
|---|---:|---|
| [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | 31 篇 | ███████████████ |
| [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | 16 篇 | ███████████████ |
| [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | 9 篇 | █████████ |
| [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | 8 篇 | ████████ |
| [#音乐混音](/audio-research-portal/papers/?concept=task.music-mixing) | 5 篇 | █████ |
| [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) | 4 篇 | ████ |
| [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | 4 篇 | ████ |
| [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | 4 篇 | ████ |
| [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | 4 篇 | ████ |
| [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) | 3 篇 | ███ |

> 仅展示 Top 10 热门主任务方向（本期共覆盖 39 个主任务方向）。

<details>
<summary>展开其余 29 个主任务方向</summary>

- [#音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)（3 篇）
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)（3 篇）
- [#音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)（3 篇）
- [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)（3 篇）
- [#翻唱与曲目识别](/audio-research-portal/papers/?concept=task.cover-song-identification)（2 篇）
- [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)（2 篇）
- [#乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)（2 篇）
- [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation)（2 篇）
- [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion)（2 篇）
- [#音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody)（2 篇）
- [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)（2 篇）
- [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)（2 篇）
- [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)（2 篇）
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification)（2 篇）
- [#带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension)（1 篇）
- [#和弦识别](/audio-research-portal/papers/?concept=task.chord-recognition)（1 篇）
- [#声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation)（1 篇）
- [#实体链接与消歧](/audio-research-portal/papers/?concept=task.entity-linking)（1 篇）
- [#视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription)（1 篇）
- [#音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production)（1 篇）
- [#音乐推荐](/audio-research-portal/papers/?concept=task.music-recommendation)（1 篇）
- [#音乐文本检索](/audio-research-portal/papers/?concept=task.music-text-retrieval)（1 篇）
- [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding)（1 篇）
- [#音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting)（1 篇）
- [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation)（1 篇）
- [#音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)（1 篇）
- [#音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation)（1 篇）
- [#语言识别](/audio-research-portal/papers/?concept=task.language-identification)（1 篇）
- [#MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation)（1 篇）

</details>

### 🏷️ 多级标签统计

每个层级都统计本期论文数：`直接` 是成员页面直接标记该标签的篇数，`含子树` 是该标签及其全部下级标签的去重论文数（registry 共 9 个分面，本期只列出有论文的分面）。各级链接进入论文库，按该概念及其下级筛选全站论文；这里的计数仅统计本期。

<details>
<summary>展开多级标签统计（共 9 个分面）</summary>

#### 研究任务

- [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) — 直接 33 篇 · 含子树 65 篇
  - [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) — 直接 17 篇 · 含子树 17 篇
  - [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) — 直接 4 篇 · 含子树 4 篇
  - [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) — 直接 3 篇 · 含子树 3 篇
  - [#乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment) — 直接 3 篇 · 含子树 3 篇
  - [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking) — 直接 2 篇 · 含子树 2 篇
  - [#音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody) — 直接 2 篇 · 含子树 2 篇
  - [#歌唱技能与音准质量评估](/audio-research-portal/papers/?concept=task.singing-skill-evaluation) — 直接 1 篇 · 含子树 1 篇
  - [#和弦识别](/audio-research-portal/papers/?concept=task.chord-recognition) — 直接 1 篇 · 含子树 1 篇
  - [#MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation) — 直接 1 篇 · 含子树 1 篇
- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) — 直接 11 篇 · 含子树 24 篇
  - [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) — 直接 9 篇 · 含子树 9 篇
  - [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) — 直接 4 篇 · 含子树 4 篇
- [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) — 直接 4 篇 · 含子树 10 篇
  - [#音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) — 直接 1 篇 · 含子树 6 篇
    - [#音乐混音](/audio-research-portal/papers/?concept=task.music-mixing) — 直接 5 篇 · 含子树 5 篇
- [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) — 直接 5 篇 · 含子树 8 篇
  - [#翻唱与曲目识别](/audio-research-portal/papers/?concept=task.cover-song-identification) — 直接 2 篇 · 含子树 2 篇
  - [#音乐文本检索](/audio-research-portal/papers/?concept=task.music-text-retrieval) — 直接 1 篇 · 含子树 1 篇
- [#音频分离](/audio-research-portal/papers/?concept=task.audio-separation) — 直接 0 篇 · 含子树 7 篇
  - [#音乐源分离](/audio-research-portal/papers/?concept=task.music-separation) — 直接 7 篇 · 含子树 7 篇
  - [#音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation) — 直接 1 篇 · 含子树 1 篇
- [#音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) — 直接 3 篇 · 含子树 5 篇
  - [#音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting) — 直接 1 篇 · 含子树 1 篇
  - [#音频超分辨](/audio-research-portal/papers/?concept=task.audio-super-resolution) — 直接 0 篇 · 含子树 1 篇
    - [#带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension) — 直接 1 篇 · 含子树 1 篇
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) — 直接 4 篇 · 含子树 4 篇
- [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) — 直接 4 篇 · 含子树 4 篇
- [#声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation) — 直接 2 篇 · 含子树 4 篇
  - [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion) — 直接 2 篇 · 含子树 2 篇
- [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) — 直接 0 篇 · 含子树 4 篇
  - [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) — 直接 3 篇 · 含子树 3 篇
  - [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) — 直接 1 篇 · 含子树 1 篇
- [#音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) — 直接 0 篇 · 含子树 4 篇
  - [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) — 直接 4 篇 · 含子树 4 篇
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) — 直接 3 篇 · 含子树 3 篇
- [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation) — 直接 2 篇 · 含子树 2 篇
- [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) — 直接 2 篇 · 含子树 2 篇
- [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) — 直接 2 篇 · 含子树 2 篇
- [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) — 直接 1 篇 · 含子树 1 篇
- [#声学响应预测](/audio-research-portal/papers/?concept=task.acoustic-response-prediction) — 直接 1 篇 · 含子树 1 篇
- [#实体链接与消歧](/audio-research-portal/papers/?concept=task.entity-linking) — 直接 1 篇 · 含子树 1 篇
- [#视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription) — 直接 1 篇 · 含子树 1 篇
- [#音乐推荐](/audio-research-portal/papers/?concept=task.music-recommendation) — 直接 1 篇 · 含子树 1 篇
- [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding) — 直接 1 篇 · 含子树 1 篇
- [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) — 直接 1 篇 · 含子树 1 篇
- [#音频事件检测](/audio-research-portal/papers/?concept=task.event-detection) — 直接 1 篇 · 含子树 1 篇
- [#音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting) — 直接 1 篇 · 含子树 1 篇
- [#语言识别](/audio-research-portal/papers/?concept=task.language-identification) — 直接 1 篇 · 含子树 1 篇
- [#语音编辑](/audio-research-portal/papers/?concept=task.speech-editing) — 直接 1 篇 · 含子树 1 篇
- [#语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning) — 直接 1 篇 · 含子树 1 篇

#### 研究方法

- [#生成模型](/audio-research-portal/papers/?concept=method.generative) — 直接 4 篇 · 含子树 30 篇
  - [#扩散模型](/audio-research-portal/papers/?concept=method.diffusion) — 直接 10 篇 · 含子树 10 篇
  - [#流匹配](/audio-research-portal/papers/?concept=method.flow-matching) — 直接 6 篇 · 含子树 6 篇
  - [#自回归模型](/audio-research-portal/papers/?concept=method.autoregressive) — 直接 5 篇 · 含子树 5 篇
  - [#一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation) — 直接 3 篇 · 含子树 3 篇
  - [#掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling) — 直接 2 篇 · 含子树 2 篇
  - [#变分自编码器](/audio-research-portal/papers/?concept=method.vae) — 直接 1 篇 · 含子树 1 篇
  - [#生成对抗网络](/audio-research-portal/papers/?concept=method.gan) — 直接 1 篇 · 含子树 1 篇
- [#人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) — 直接 5 篇 · 含子树 20 篇
  - [#主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation) — 直接 14 篇 · 含子树 14 篇
  - [#用户研究](/audio-research-portal/papers/?concept=method.user-study) — 直接 2 篇 · 含子树 2 篇
- [#数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation) — 直接 18 篇 · 含子树 18 篇
- [#Transformer](/audio-research-portal/papers/?concept=method.transformer) — 直接 18 篇 · 含子树 18 篇
- [#信号处理](/audio-research-portal/papers/?concept=method.signal-processing) — 直接 12 篇 · 含子树 15 篇
  - [#时频分析](/audio-research-portal/papers/?concept=method.time-frequency) — 直接 3 篇 · 含子树 3 篇
- [#对比学习](/audio-research-portal/papers/?concept=method.contrastive) — 直接 11 篇 · 含子树 11 篇
- [#多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning) — 直接 11 篇 · 含子树 11 篇
- [#CNN](/audio-research-portal/papers/?concept=method.cnn) — 直接 10 篇 · 含子树 10 篇
- [#评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) — 直接 6 篇 · 含子树 10 篇
  - [#基准设计](/audio-research-portal/papers/?concept=method.benchmark-design) — 直接 4 篇 · 含子树 4 篇
- [#统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis) — 直接 8 篇 · 含子树 8 篇
- [#表示探测](/audio-research-portal/papers/?concept=method.representation-probing) — 直接 7 篇 · 含子树 7 篇
- [#注意力机制](/audio-research-portal/papers/?concept=method.attention) — 直接 7 篇 · 含子树 7 篇
- [#自监督学习](/audio-research-portal/papers/?concept=method.self-supervised) — 直接 6 篇 · 含子树 6 篇
- [#参数高效微调](/audio-research-portal/papers/?concept=method.peft) — 直接 2 篇 · 含子树 6 篇
  - [#LoRA](/audio-research-portal/papers/?concept=method.lora) — 直接 3 篇 · 含子树 3 篇
  - [#Adapter](/audio-research-portal/papers/?concept=method.adapter) — 直接 1 篇 · 含子树 1 篇
- [#迁移学习](/audio-research-portal/papers/?concept=method.transfer) — 直接 4 篇 · 含子树 5 篇
  - [#领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) — 直接 1 篇 · 含子树 1 篇
- [#多任务学习](/audio-research-portal/papers/?concept=method.multitask) — 直接 3 篇 · 含子树 3 篇
- [#混合专家模型](/audio-research-portal/papers/?concept=method.moe) — 直接 3 篇 · 含子树 3 篇
- [#检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented) — 直接 3 篇 · 含子树 3 篇
- [#图神经网络](/audio-research-portal/papers/?concept=method.gnn) — 直接 3 篇 · 含子树 3 篇
- [#正则化](/audio-research-portal/papers/?concept=method.regularization) — 直接 3 篇 · 含子树 3 篇
- [#RNN](/audio-research-portal/papers/?concept=method.rnn) — 直接 3 篇 · 含子树 3 篇
- [#强化学习](/audio-research-portal/papers/?concept=method.reinforcement) — 直接 1 篇 · 含子树 3 篇
  - [#可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl) — 直接 2 篇 · 含子树 2 篇
- [#半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised) — 直接 2 篇 · 含子树 2 篇
- [#规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based) — 直接 2 篇 · 含子树 2 篇
- [#模型融合](/audio-research-portal/papers/?concept=method.model-combination) — 直接 2 篇 · 含子树 2 篇
- [#数据标注](/audio-research-portal/papers/?concept=method.data-annotation) — 直接 2 篇 · 含子树 2 篇
- [#稀疏自编码器](/audio-research-portal/papers/?concept=method.sparse-autoencoder) — 直接 2 篇 · 含子树 2 篇
- [#状态空间模型](/audio-research-portal/papers/?concept=method.state-space) — 直接 2 篇 · 含子树 2 篇
- [#向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) — 直接 1 篇 · 含子树 2 篇
  - [#神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec) — 直接 1 篇 · 含子树 1 篇
- [#端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning) — 直接 1 篇 · 含子树 1 篇
- [#激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention) — 直接 1 篇 · 含子树 1 篇
- [#进化优化](/audio-research-portal/papers/?concept=method.evolutionary-optimization) — 直接 1 篇 · 含子树 1 篇
- [#偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization) — 直接 1 篇 · 含子树 1 篇
- [#数据增强](/audio-research-portal/papers/?concept=method.augmentation) — 直接 1 篇 · 含子树 1 篇
- [#无监督学习](/audio-research-portal/papers/?concept=method.unsupervised) — 直接 1 篇 · 含子树 1 篇
- [#稀疏逆问题求解](/audio-research-portal/papers/?concept=method.sparse-reconstruction) — 直接 1 篇 · 含子树 1 篇
- [#约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization) — 直接 1 篇 · 含子树 1 篇
- [#知识蒸馏](/audio-research-portal/papers/?concept=method.distillation) — 直接 1 篇 · 含子树 1 篇
- [#Conformer](/audio-research-portal/papers/?concept=method.conformer) — 直接 1 篇 · 含子树 1 篇
- [#SFT](/audio-research-portal/papers/?concept=method.sft) — 直接 1 篇 · 含子树 1 篇

#### 研究条件

- [#实时处理](/audio-research-portal/papers/?concept=setting.real-time) — 直接 4 篇 · 含子树 4 篇
- [#流式处理](/audio-research-portal/papers/?concept=setting.streaming) — 直接 2 篇 · 含子树 2 篇
- [#预训练](/audio-research-portal/papers/?concept=setting.pretraining) — 直接 1 篇 · 含子树 1 篇

#### 信号

- [#音乐](/audio-research-portal/papers/?concept=signal.music) — 直接 55 篇 · 含子树 55 篇
- [#语音](/audio-research-portal/papers/?concept=signal.speech) — 直接 2 篇 · 含子树 2 篇
- [#生理信号](/audio-research-portal/papers/?concept=signal.biosignal) — 直接 1 篇 · 含子树 1 篇
- [#音视频](/audio-research-portal/papers/?concept=signal.audiovisual) — 直接 1 篇 · 含子树 1 篇

#### 应用

- [#教育](/audio-research-portal/papers/?concept=application.education) — 直接 2 篇 · 含子树 2 篇

#### 研究重点

- [#模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) — 直接 6 篇 · 含子树 6 篇
- [#可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability) — 直接 5 篇 · 含子树 5 篇
- [#高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency) — 直接 2 篇 · 含子树 2 篇
- [#鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness) — 直接 2 篇 · 含子树 2 篇
- [#公平性](/audio-research-portal/papers/?concept=research_focus.fairness) — 直接 1 篇 · 含子树 1 篇

#### 研究产物

- [#数据集](/audio-research-portal/papers/?concept=artifact.dataset) — 直接 29 篇 · 含子树 29 篇
- [#基准测试](/audio-research-portal/papers/?concept=artifact.benchmark) — 直接 14 篇 · 含子树 14 篇
- [#软件工具](/audio-research-portal/papers/?concept=artifact.software) — 直接 1 篇 · 含子树 3 篇
  - [#开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool) — 直接 2 篇 · 含子树 2 篇

#### 科学主题

- [#音乐信息检索](/audio-research-portal/papers/?concept=scientific_topic.music-information) — 直接 4 篇 · 含子树 4 篇
- [#空间音频](/audio-research-portal/papers/?concept=scientific_topic.spatial-audio) — 直接 1 篇 · 含子树 1 篇
- [#听觉与音乐认知](/audio-research-portal/papers/?concept=scientific_topic.auditory-cognition) — 直接 1 篇 · 含子树 1 篇

#### 模型家族

- [#大语言模型](/audio-research-portal/papers/?concept=model_family.llm) — 直接 4 篇 · 含子树 4 篇

</details>

## 📊 论文评分排行榜

| 排名 | 论文 | 中文导览 | 总分 | 分档 | 文档类型 | 主任务 | 资源 |
|---|---|---|---:|---|---|---|---|
| 🥇 | [Full-page Recognition of Handwritten Jeongganbo music scores: Dataset and Approach](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-199-c1fda2ffc8/) | [手写井间谱整页识别：俗乐源谱数据集与两阶段转写](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-199-c1fda2ffc8/) | 7.5 | 前25% | 数据集与基准 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | 💻 🤗 |
| 🥈 | [Improving Music Source Separation with Diffusion and Consistency Refinement](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-146-eab81a9e76/) | [扩散与一致性精修提升音乐分离](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-146-eab81a9e76/) | 7.4 | 前50% | 方法研究 | [#音乐源分离](/audio-research-portal/papers/?concept=task.music-separation) | 💻 🤗 |
| 🥉 | [Vocal Music under Phoneme-Conditional Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-524-0a1f5088f0/) | [音素如何塑造歌声：同歌配对下的多语言演唱分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-524-0a1f5088f0/) | 7.4 | 前50% | 方法研究 | [#语言识别](/audio-research-portal/papers/?concept=task.language-identification) | 💻 |
| 4 | [CODA: Cascaded Online Discontinuity-Aware Alignment for Real-Time Image-Based Score Following](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-80-73806f2402/) | [级联选择与静音中断如何实现实时图像乐谱跟随](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-80-73806f2402/) | 7.4 | 前50% | 方法研究 | [#乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment) | 💻 |
| 5 | [Robust Instrument-Agnostic Music Transcription for Western Classical Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-280-8f6cfd50a0/) | [不估计乐器的西方古典音乐转录如何做到轻量而稳定](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-280-8f6cfd50a0/) | 7.3 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 6 | [Towards Robust Version Identification in the Wild: A Dataset, Benchmark, and Fine-Tuning Study](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-49-7ae4ed16d1/) | [野外版本识别的鲁棒性： DiVers 数据集、基准与微调研究解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-49-7ae4ed16d1/) | 7.3 | 前50% | 数据集与基准 | [#翻唱与曲目识别](/audio-research-portal/papers/?concept=task.cover-song-identification) | - |
| 7 | [Song Aesthetics Evaluation with Multi-Stem Attention and Hierarchical Uncertainty Modeling](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-129-064a205986/) | [整首歌的美学打分：多音轨注意力与分层不确定性建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-129-064a205986/) | 7.2 | 前50% | 方法研究 | [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | 💻 🤗 |
| 8 | [Do Music Foundation Models Embed Pitch in Helical Structure?](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-251-2a0c84748d/) | [音乐基础模型是否以螺旋结构嵌入音高](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-251-2a0c84748d/) | 7.2 | 前50% | 方法研究 | [#音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody) | 💻 |
| 9 | [Pianoid: 3D Pianist Body Motion Generation from MIDI](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-287-c4b65052db/) | [从 MIDI 生成三维钢琴家全身动作：数据定划分与选择性扩散](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-287-c4b65052db/) | 7.2 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 10 | [Multi-Task Multi-Frame Visual Piano Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-35-906da4d989/) | [只看键盘如何转录完整钢琴音符](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-35-906da4d989/) | 7.2 | 前50% | 方法研究 | [#视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription) | - |
| 11 | [AudioCodex: Streaming Autoencoders for Live Audio](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-406-39056316a3/) | [流式因果自编码器如何兼顾重建与可生成性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-406-39056316a3/) | 7.2 | 前50% | 方法研究 | [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding) | - |
| 12 | [Measure for Measure: Reliable Evaluation and a New State of the Art for Full-Page Optical Music Recognition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-520-ff2dac24e8/) | [量小节而论订正 整页乐谱识别的评测与新纪录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-520-ff2dac24e8/) | 7.2 | 前50% | 方法研究 | [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) | - |
| 13 | [Prima la Musica\! Musically-Informed Symbolic Features for Section Boundary Detection in MIDI](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-56-9f6de35e06/) | [音乐知识如何帮 MIDI 找乐段边界](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-56-9f6de35e06/) | 7.2 | 前50% | 方法研究 | [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | 💻 |
| 14 | [A Dataset and Benchmark for Optical Music Recognition of String Quartet Scores](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-60-9317bbaa84/) | [弦乐四重奏多声部乐谱识别的数据集与基准](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-60-9317bbaa84/) | 7.2 | 前50% | 数据集与基准 | [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) | - |
| 15 | [PEACE: Joint Embeddings of DSP Effects Code and Audio](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-141-21489336a9/) | [效果器代码与湿音频的联合嵌入：拓扑与参数如何被一起检索](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-141-21489336a9/) | 7.1 | 前50% | 方法研究 | [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) | - |
| 16 | [Beat This\! Live - Online Beat and Downbeat Tracking by Predicting the Future](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-187-bab64117e4/) | [预测未来以实现低延迟在线节拍与下拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-187-bab64117e4/) | 7.1 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 17 | [LiveBand: Live Accompaniment Generation in the Audio Domain](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-192-747f330eeb/) | [实时伴奏为何不能偷看未来：无教师强制的序列级对抗做法](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-192-747f330eeb/) | 7.1 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 18 | [VioLM: A Neural Language Model for Violin Synthesis with Articulation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-230-04c6f5fbc8/) | [带奏法标注的小提琴语言模型如何从合成数据走向真实录音](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-230-04c6f5fbc8/) | 7.1 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | 💻 |
| 19 | [Unified Music Identification for Tracks and Versions](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-250-fddbb724f1/) | [版本识别能否包含音轨识别：统一基准与 Fish 基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-250-fddbb724f1/) | 7.1 | 前50% | 方法研究 | [#翻唱与曲目识别](/audio-research-portal/papers/?concept=task.cover-song-identification) | - |
| 20 | [CoALa: A Plugin Model for Controlling Audio Latents](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-315-95b07cda04/) | [冻结编解码器上可演奏的时变控制插件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-315-95b07cda04/) | 7.1 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | 💻 |
| 21 | [MuScriptor: An Open Model for Multi-Instrument Music Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-33-37305268ba/) | [合成预训练加真实微调的多乐器转录开放模型](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-33-37305268ba/) | 7.1 | 前50% | 模型报告 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 22 | [GlobalTap: Globally Diverse Beat Tracking Benchmark via Crowdsourced Tapping](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-452-1ac78a33dc/) | [众包敲击如何建成全球节拍基准 GlobalTap](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-452-1ac78a33dc/) | 7.1 | 前50% | 数据集与基准 | [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking) | - |
| 23 | [Real-Time Interactive Music Generation via Training-Data-Free Streaming Consistency Distillation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-538-71b552e97b/) | [无数据流式蒸馏如何把离线音乐模型变成可演奏乐器](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-538-71b552e97b/) | 7.1 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 24 | [StemFX: Learning Mixing Style Representations via Autoregressive FX Chain Prediction on Source-Separated Stems](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-84-0fdde42d2f/) | [自回归效果链预测如何学习混音风格表征](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-84-0fdde42d2f/) | 7.1 | 前50% | 方法研究 | [#音乐混音](/audio-research-portal/papers/?concept=task.music-mixing) | - |
| 25 | [MIDI-LLM: Improving Text-to-MIDI Music Generation via Adapting Large Language Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-182-880033d931/) | [把大语言模型改成 MIDI 乐手：词表扩张、两阶段训练与真实共创验证](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-182-880033d931/) | 7.0 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 26 | [Music Genre Classification Using Audio and Automatically Transcribed Lyrics](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-261-6be24e7c0e/) | [用自动转写的歌词帮助音乐流派分类](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-261-6be24e7c0e/) | 7.0 | 前50% | 方法研究 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | 💻 |
| 27 | [BARS: Beat-Adaptive Rap Synthesis via Flow Matching](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-267-b623df28c9/) | [节拍自适应的说唱合成如何兼顾歌词与律动](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-267-b623df28c9/) | 7.0 | 前50% | 方法研究 | [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) | - |
| 28 | [What Makes a Good Layer? Assessing the Layer-Wise Intrinsic Properties of Music Foundation Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-270-a0066eeea5/) | [好层在哪里：音乐基础模型逐层内禀几何与选层代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-270-a0066eeea5/) | 7.0 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 29 | [MAJEPPA: Morphing and Assessing in a Unified Piano Performance Space](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-317-41b7f6774e/) | [同一乐谱的多种弹法如何进入同一个表征空间](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-317-41b7f6774e/) | 7.0 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 30 | [Beyond Dry References: Learning Relative Audio Effects Representations via Contrastive Distance Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-318-778582bee9/) | [超越干声参考的相对效果表示学习](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-318-778582bee9/) | 7.0 | 前50% | 方法研究 | [#音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) | - |
| 31 | [Emergent Tonal Structure in Learned Chord Embeddings and Its Relation to Tonal Tension](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-373-e42594e8ac/) | [和弦共现里长出的五度圈与调性张力](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-373-e42594e8ac/) | 7.0 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | 💻 |
| 32 | [Assessing Factual Music Comprehension in Large Audio Language Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-409-36d7acebc2/) | [事实音乐理解：自由问答失效与可核验集合评分](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-409-36d7acebc2/) | 7.0 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | 🤗 |
| 33 | [Low-Latency Real-Time Automatic Music Transcription with Band-Split RNN and Temporal Lookahead](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-83-b88d9365ca/) | [低延迟实时音乐转谱的频带切分循环架构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-83-b88d9365ca/) | 7.0 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 34 | [TUTTI: Toward generalizable audio-to-score transcription via fully synthesized data](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-12-4429a12aaf/) | [全合成数据驱动的通用音频到乐谱转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-12-4429a12aaf/) | 6.9 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 35 | [Playability-Aware Audio-to-Tablature Guitar Transcription via Diffusion Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-196-1ccb517603/) | [可弹奏指法约束的吉他音频转谱扩散模型](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-196-1ccb517603/) | 6.9 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 36 | [Do Music Generative Models Understand Musical Qualities? Automatic Music Evaluation with Model-Intrinsic Signals](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-218-4afabf51f9/) | [生成模型能否用自身内部信号评价音乐质量](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-218-4afabf51f9/) | 6.9 | 前50% | 方法研究 | [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | - |
| 37 | [Gugak-VocalSet: A Multi-Genre Studio-Quality Dataset of Korean Traditional Singing with Sigimsae Annotations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-247-5e1ee2b86a/) | [国乐声乐饰音的数据集、标注体系与音高基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-247-5e1ee2b86a/) | 6.9 | 前50% | 数据集与基准 | [#音频事件检测](/audio-research-portal/papers/?concept=task.event-detection) | - |
| 38 | [Revisiting Two-Stage Audio Chord Recognition in the Deep-Learning Era: Leveraging Multi-Pitch Estimation and Symbolic Pretraining](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-266-cb9d64949d/) | [两阶段音频和弦识别：先估计多音高再做和声建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-266-cb9d64949d/) | 6.9 | 前50% | 方法研究 | [#和弦识别](/audio-research-portal/papers/?concept=task.chord-recognition) | - |
| 39 | [SKY-Piano: A Multimodal Piano Performance Dataset](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-298-84ba41de65/) | [SKY-Piano：以实测手部与身体动作支撑可控比较的钢琴演奏数据集](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-298-84ba41de65/) | 6.9 | 前50% | 数据集与基准 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 40 | [CapCyCin: Improving Music Captioning through Cycle-Consistent Music–Text Alignment](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-303-f8150404c7/) | [循环重建如何为音乐描述提供可扩展监督](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-303-f8150404c7/) | 6.9 | 前50% | 方法研究 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | 💻 🤗 |
| 41 | [Does Notation Matter? MusicXML Tokenisation for Symbolic Music Generation and Understanding](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-371-efb4a65cb7/) | [记谱丰富度是否有用：MusicXML 分词 MxlTok 的理解与生成对照](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-371-efb4a65cb7/) | 6.9 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 42 | [AllMusicCaps: Album Reviews as Complementary Supervision for Music CLAP](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-386-4de9d44adc/) | [乐评如何补上标签描述够不着的复杂音乐查询](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-386-4de9d44adc/) | 6.9 | 前50% | 方法研究 | [#音乐文本检索](/audio-research-portal/papers/?concept=task.music-text-retrieval) | - |
| 43 | [RNGen: A Large Language Model Approach to Roman Numeral Analysis Toward Explainable Harmonic Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-405-d16031681d/) | [RNGen 把罗马数字分析改写为生成任务的第一步](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-405-d16031681d/) | 6.9 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | 💻 🤗 |
| 44 | [Cyclic Attractors in Iterated LLM-Based Symbolic Music Style Transfer](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-422-81a8a2c771/) | [反复风格转换为何收敛，循环吸引子、路径依赖与听感分歧](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-422-81a8a2c771/) | 6.9 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 45 | [Beyond Piano: Cross-Instrument MIDI Velocity Estimation via Differentiable SoundFont Proxies](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-433-cdd6fc69af/) | [超越钢琴的跨乐器 MIDI 力度估计](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-433-cdd6fc69af/) | 6.9 | 前50% | 方法研究 | [#MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation) | - |
| 46 | [Local Multimodal Music Alignment from Global Supervision](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-444-ffc85733a0/) | [仅用整段配对学会谱面位置与演奏时刻的帧级对应](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-444-ffc85733a0/) | 6.9 | 前50% | 方法研究 | [#乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment) | - |
| 47 | [Musicologically Interpretable Deep Learning Framework for Arabic Maqam Identification and Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-472-1384674fa4/) | [主音未知时如何以循环互相关实现可解释的阿拉伯麦卡姆识别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-472-1384674fa4/) | 6.9 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 48 | [STRAdi: Real-Time Violin Transcription for Score Following](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-509-0ba754c148/) | [小提琴实时转录与跟谱：全因果转录器如何支撑符号级跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-509-0ba754c148/) | 6.9 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 49 | [Separate-and-Detect: Unified Drum Transcription and Stem Generation via Latent Diffusion](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-512-696d42f2eb/) | [先分离后检测：五鼓件潜扩散如何同时给出可编辑鼓组与符号事件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-512-696d42f2eb/) | 6.9 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 50 | [Masked Diffusion Enables Coherent Beat Tracking](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-98-c85a5dda39/) | [掩蔽扩散如何实现连贯的拍与下拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-98-c85a5dda39/) | 6.9 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 51 | [FMANet: Efficient and Lightweight Beat Tracking via Fourier Modulation Attention](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-105-d43a05a057/) | [以傅里叶调制求全局节律的轻量节拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-105-d43a05a057/) | 6.8 | 前50% | 方法研究 | [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking) | - |
| 52 | [Rethinking Automatic Music Mixing as Sequential Stem Blending](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-126-1d9ad5a642/) | [把自动混音改写为逐轨融入的序列决策](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-126-1d9ad5a642/) | 6.8 | 前50% | 方法研究 | [#音乐混音](/audio-research-portal/papers/?concept=task.music-mixing) | - |
| 53 | [TART: A Modular Tool For Technique-Aware Audio-To-Tablature Guitar Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-128-a7acd431c8/) | [表现技法感知的吉他音频转指板谱工具解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-128-a7acd431c8/) | 6.8 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 54 | [Exploring the Design Space of Representation Learning for Audio Transformations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-139-2a493a4959/) | [音频效果表征应记住处理本身还是记住处理后的声音](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-139-2a493a4959/) | 6.8 | 前50% | 方法研究 | [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) | - |
| 55 | [On the use of Pre-trained Audio Encoders for Audio-to-Score Music Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-164-896185ef3c/) | [预训练音频编码器如何改进音频到总谱转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-164-896185ef3c/) | 6.8 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | 💻 |
| 56 | [The Internet Archive Music Dataset](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-195-f944abaa80/) | [互联网档案馆音乐数据集的大规模开放标注流程](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-195-f944abaa80/) | 6.8 | 前50% | 数据集与基准 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | - |
| 57 | [Physiology-Driven Music Retrieval Using Contrastive Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-201-e8f4c35dd2/) | [生理信号直接检索音乐，对比学习跨越个体差异](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-201-e8f4c35dd2/) | 6.8 | 前50% | 方法研究 | [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) | - |
| 58 | [Equivariant Music Transformer](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-202-3d058803f0/) | [等变音乐变换器：以自蒸馏约束学移调移时的共享结构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-202-3d058803f0/) | 6.8 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 59 | [Learning Jazz Pianist Style with Cross-Attention Conditioning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-205-f1935c09a7/) | [门控交叉注意力如何学会爵士钢琴家风格](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-205-f1935c09a7/) | 6.8 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 60 | [End-to-End Motif Discovery for Symbolic Polyphonic Music via Differentiable Label Propagation on Note-Pair Graphs](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-246-1bbfadf276/) | [可微标签传播如何端到端压缩动机发现的过度生成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-246-1bbfadf276/) | 6.8 | 前50% | 方法研究 | [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | 💻 |
| 61 | [MEX: The Musical Expectation Benchmark Suite](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-293-1885dff30a/) | [音乐期待的可感知验证：MEX 基准如何检验音频模型的意外与不确定性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-293-1885dff30a/) | 6.8 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 62 | [Mitigating Structural Collapse in Multi-Codebook Autoregressive Music Generation via Structure-Aware Scheduled Sampling](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-338-0f401fff90/) | [多码本自回归音乐生成的结构塌缩与结构感知采样](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-338-0f401fff90/) | 6.8 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 63 | [VioTech: Frame-Level Violin Playing Technique Detection with Multi-Scale Mixture-of-Experts](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-494-85228b9c90/) | [帧级小提琴技巧检测的多尺度混合专家建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-494-85228b9c90/) | 6.8 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 64 | [CrowdioSet and PaRIRset: Two Datasets Towards Live Music Source Separation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-51-cb43e76e9c/) | [现场音乐分离中观众噪声与音乐厅混响的建模与代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-51-cb43e76e9c/) | 6.8 | 前50% | 数据集与基准 | [#音乐源分离](/audio-research-portal/papers/?concept=task.music-separation) | - |
| 65 | [Measuring Cross-Cultural Style Diffusion Through Era Classification: US and Korean Popular Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-511-fd1d1276f2/) | [以年代分类度量美韩流行风格的时间差](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-511-fd1d1276f2/) | 6.8 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 66 | [How Much AI Is in This Track? Quantifying the Proportion of AI-Generated Stems in Hybrid Music Mixtures](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-518-5c234fa288/) | [混合音乐中有多少合成成分与分轨能量占比估计](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-518-5c234fa288/) | 6.8 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 67 | [H2H Music Improv: A Communication Model and Audio-Visual Dataset for Music Improvisation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-78-afec55da4f/) | [自由即兴中的交流如何被建模与记录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-78-afec55da4f/) | 6.8 | 前50% | 数据集与基准 | [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | 🤗 |
| 68 | [Steering Dense Music Retrieval With Open-Vocabulary Concept Discovery](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-120-6251a2bdcd/) | [用稀疏逆解实现可控音乐检索的概念放大与抑制](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-120-6251a2bdcd/) | 6.7 | 前50% | 方法研究 | [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) | - |
| 69 | [Phase-Based Onset Enhancement for Piano Transcription in Ensemble Settings](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-225-be4c3eb740/) | [相位突变如何帮助合奏中的钢琴转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-225-be4c3eb740/) | 6.7 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 70 | [MPEcho: A Melody and Phoneme-Aware Generative Framework for Controllable Cover Song Generation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-269-41c4fc87d4/) | [音素与旋律如何共同支撑可控翻唱生成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-269-41c4fc87d4/) | 6.7 | 前50% | 方法研究 | [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) | - |
| 71 | [Off-Manifold Robustness in Synthesizer Inversion with Joint Distribution Flow Matching](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-3-96a6be4bb7/) | [联合分布流匹配如何改善合成器外真实声音的重建](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-3-96a6be4bb7/) | 6.7 | 前50% | 方法研究 | [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion) | - |
| 72 | [Explore This\! Beat and Downbeat Tracking From a Learned Tatum Grid](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-320-d58f51c1bf/) | [从棱网格到拍与下拍的节拍跟踪新路径](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-320-d58f51c1bf/) | 6.7 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 73 | [Learning Music Style for Piano Arrangement Through Cross-Modal Bootstrapping](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-363-ee85090845/) | [从音频实例学隐式风格再按主歌单编配钢琴](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-363-ee85090845/) | 6.7 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 74 | [Geometric Iterative Retrieval for Neural Audio Codec Resynthesis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-372-3ba33af94d/) | [几何迭代检索如何重建神经音频编解码残差层](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-372-3ba33af94d/) | 6.7 | 前50% | 方法研究 | [#音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) | - |
| 75 | [MambaVoice: Lightweight Audiovisual Singing Voice Separation via a Hybrid Mamba-Transformer Model](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-379-18e90a53e7/) | [MambaVoice 轻量视听歌声分离的混合建模路径](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-379-18e90a53e7/) | 6.7 | 前50% | 方法研究 | [#音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation) | - |
| 76 | [Exploring Musical Taste : Analyzing User Content Preferences through Attention Mechanisms](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-402-2031303d4c/) | [用注意力权重丈量音乐口味：歌词、声音与流行度谁在解释播放选择](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-402-2031303d4c/) | 6.7 | 前50% | 方法研究 | [#音乐推荐](/audio-research-portal/papers/?concept=task.music-recommendation) | - |
| 77 | [MixWeaver: Stem-Aware Automatic DJ Transition Generation via Structured Discrete Optimization](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-428-8fe153eb0b/) | [分轨错峰交接的自动 DJ 过渡优化](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-428-8fe153eb0b/) | 6.7 | 前50% | 方法研究 | [#音乐混音](/audio-research-portal/papers/?concept=task.music-mixing) | - |
| 78 | [Adapting Music Foundation Models to Iranian Classical Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-448-c72f86aff0/) | [西方预训练音乐模型向伊朗古典音乐的适配代价与迁移](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-448-c72f86aff0/) | 6.7 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 79 | [Inferring Implied Harmonies through Voice Leading in Monophonic Instrumental Music Using Graph-Based Methods](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-493-7aad93b16f/) | [单音中的潜伏复调：基于图的声部进行与和声约简](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-493-7aad93b16f/) | 6.7 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 80 | [Music Inpainting with Similarity-Guided Latent Diffusion](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-527-7bd6250d9a/) | [相似性检索如何引导扩散模型补全长音乐缺口](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-527-7bd6250d9a/) | 6.7 | 前50% | 方法研究 | [#音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting) | - |
| 81 | [InvFlowFD: Reference-Free and Background-Set-Free Perceptual Music Quality Metric with Flow Matching Inversion](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-552-84dfd83cc8/) | [无需背景集合的音乐感知质量度量：流匹配反演如何充当固定标尺](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-552-84dfd83cc8/) | 6.7 | 前50% | 方法研究 | [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | - |
| 82 | [The Debussy Dataset: Evaluating Optical Music Recognition on Modern Staff Notation Manuscripts](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-72-24e78db30f/) | [德彪西手稿如何考验光学乐谱识别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-72-24e78db30f/) | 6.7 | 前50% | 数据集与基准 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 83 | [DDSynth-RL: Audio Synthesizer Inversion via Discrete Diffusion with Reinforcement Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-75-e2b8d0f361/) | [离散扩散与渲染音频奖励的合成器参数反演](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-75-e2b8d0f361/) | 6.7 | 前50% | 方法研究 | [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion) | - |
| 84 | [Improved Robustness in AI-Generated Music Detection](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-87-22ab26dc6f/) | [对数频率平移不变的生成音乐检测](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-87-22ab26dc6f/) | 6.7 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 85 | [On the Geometry of Music Bandwidth Extension in Latent Spaces of Audio Codecs](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-114-fa100b64cb/) | [音乐带宽扩展在神经编解码器潜在空间中的几何结构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-114-fa100b64cb/) | 6.6 | 前50% | 方法研究 | [#带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension) | - |
| 86 | [Streaming Generation for Music Accompaniment](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-13-7923fdc7f9/) | [实时音乐伴奏的流式生成与延迟权衡](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-13-7923fdc7f9/) | 6.6 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 87 | [Integrating Contextual Embeddings into Evaluation of Expressive MIDI Piano Performances](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-184-c4ed72e0fb/) | [表情丰富的 MIDI 钢琴演奏该如何评价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-184-c4ed72e0fb/) | 6.6 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 88 | [When AI Annotates First: Measuring Its Impact on Music Score Labeling](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-256-4505c19c00/) | [先由模型提议再由人工修正的乐谱像素标注](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-256-4505c19c00/) | 6.6 | 前50% | 系统技术报告 | [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) | - |
| 89 | [SymphonyGen: 3D Hierarchical Orchestral Generation with Controllable Harmony Skeleton](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-258-20f23ce632/) | [交响生成如何用和声骨架兼顾规模与可控](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-258-20f23ce632/) | 6.6 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 90 | [Pitch Estimation and Vocal Melody Extraction with Self-supervised Phase Comparators](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-28-041cd89f08/) | [自重复相位比较器如何学出音高与置信度](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-28-041cd89f08/) | 6.6 | 前50% | 方法研究 | [#音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody) | - |
| 91 | [A Cross-Cultural Dataset of Instrumental Difficulty for Woodwinds and Strings](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-322-6351691c4f/) | [木管与弦乐器乐难度为何难以通用](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-322-6351691c4f/) | 6.6 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 92 | [Culture-Specific Computational Musicology in Practice: DiArMaqAr &#40;Digital Arabic Maqām Archive&#41;](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-335-889e8053f2/) | [阿拉伯玛卡姆理论如何变成可计算的档案与可演奏的插件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-335-889e8053f2/) | 6.6 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 93 | [From Prediction to Collaboration: Interactive Symbolic Music Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-342-7ed9695134/) | [从一次预测到协作修订：交互式符号音乐分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-342-7ed9695134/) | 6.6 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 94 | [Ghost In The Encoder: Decodable Artist Identity Representations In Lyrics-To-Song Generation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-345-7b498a95a8/) | [编码器中的幽灵：仅凭歌词即可解码的歌手身份表征](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-345-7b498a95a8/) | 6.6 | 前50% | 方法研究 | [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) | - |
| 95 | [Smorph: Playable Sound Morphing with Diffusion Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-370-b4f6e4024d/) | [结构锚定的可演奏声音形变：保住行为再换音色](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-370-b4f6e4024d/) | 6.6 | 前50% | 方法研究 | [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | - |
| 96 | [Harmonic Representations in Symbolic Music Transformers are Localized and Controllable](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-384-d542ed77d0/) | [符号音乐变换器中的和声表示如何定位与操控](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-384-d542ed77d0/) | 6.6 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 97 | [An Open Corpus for Arabic Maqam Recognition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-414-07427d4782/) | [阿拉伯玛卡姆识别开放语料与峰对齐基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-414-07427d4782/) | 6.6 | 前50% | 数据集与基准 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | - |
| 98 | [SymSkill: Skill Graph for Symbolic Music Understanding](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-477-f5dfec1844/) | [技能图谱如何把乐理教材变成可执行的乐谱分析步骤](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-477-f5dfec1844/) | 6.6 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 99 | [Estimating the Reliability of Dynamic Time Warping Alignments Using Circumstantial Evidence](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-125-8b69382c8e/) | [动态时间规整哪一段可信：放宽边界重算的一致性检验](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-125-8b69382c8e/) | 6.5 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 100 | [UOT-IR: Structured Routing of High-Polyphony Symbolic Music into Fixed-Budget Representations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-148-6f747448e3/) | [把超编配乐谱路由进固定槽位：UOT-IR 的结构化压缩](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-148-6f747448e3/) | 6.5 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 101 | [Latent Trace Guidance for Generative Control Without Disentangled Data in Symbolic Melodic Harmonization](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-188-26bf641507/) | [无拆分数据时如何用潜在轨迹引导符号旋律配和声](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-188-26bf641507/) | 6.5 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 102 | [Recovering Affective Signals in Baroque Opera: A Comparative Evaluation of Human and LLM Annotation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-206-0c91dc6763/) | [同一唱段多版本谱曲能否恢复文本情感：人类与大语言模型标注的比较](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-206-0c91dc6763/) | 6.5 | 前50% | 应用研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 103 | [Soft Late-Fusion Alignment and Pattern-Based Performance Analysis of Early 20th-Century Solo Flute Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-279-3c1454159d/) | [弹性节拍下长笛表情时间的软融合对齐与模式分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-279-3c1454159d/) | 6.5 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 104 | [Detection of AI-Generated Stems Within Hybrid Human-AI Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-327-4a4d8546d8/) | [混合人声与伴奏中谁被生成：从整轨检测到分声部判别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-327-4a4d8546d8/) | 6.5 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 105 | [A First Benchmark and Metric for Evaluating Polyphony in Symbolic Music using Voice Independence](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-351-857a9a5705/) | [从音符叠加到声部独立：复调感知基准与评价指标初探](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-351-857a9a5705/) | 6.5 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 106 | [Evaluating Music Context Preservation: A Multi-Facet Framework for Music Editing Systems](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-357-202971f374/) | [音乐编辑留住了什么：多面语境保持测评 MuseCPEval 解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-357-202971f374/) | 6.5 | 前50% | 数据集与基准 | [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) | - |
| 107 | [Learning to Predict Performance-induced Emotion Differences in Classical Piano Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-413-4ce844d1f5/) | [同一首巴赫为何听感不同，只用演奏信息预测情感偏移](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-413-4ce844d1f5/) | 6.5 | 前50% | 方法研究 | [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation) | - |
| 108 | [Frame-Level Pansori Mode Classification with Complementary Audio Representations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-485-d1ef83078d/) | [帧级盘索里调式分类：互补表示如何分离音阶与表演风格](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-485-d1ef83078d/) | 6.5 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 109 | [Assessing AI-Generated Music Detection in Real-World Broadcast Monitoring](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-539-cc2d222b73/) | [真实广播中的合成音乐检测为何仍然困难](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-539-cc2d222b73/) | 6.5 | 前50% | 数据集与基准 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 110 | [Analyzing and Reducing the Synthetic-to-Real Transfer Gap in Music Information Retrieval: The Task of Automatic Drum Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-112-2270180172/) | [合成鼓数据为何难用到真实录音与三处改进的效果](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-112-2270180172/) | 6.4 | 前50% | 数据集与基准 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 111 | [Genre Bias or Aesthetic Perception? Identifying and Mitigating Shortcut Learning in Music Evaluation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-240-51e11b0a66/) | [流派捷径还是审美感知：音乐评价中的流行偏置与均衡学习](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-240-51e11b0a66/) | 6.4 | 前50% | 方法研究 | [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | - |
| 112 | [Learning to Sing with Your Own Voice: Designing and Evaluating Generative AI-Assisted Vocal Coaching](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-26-73f4cc69c8/) | [用自己的声音学唱歌：生成式人工智能辅助声乐指导的可行性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-26-73f4cc69c8/) | 6.4 | 前50% | 应用研究 | [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) | - |
| 113 | [Musical Emotion under Cochlear Implant Listening: Human Perception and Foundation Model Representations of Human-Composed and AI-Generated Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-271-238547258c/) | [人工耳蜗聆听下的音乐情感：人类感知与基础模型表征的人作曲与 AI 生成对照](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-271-238547258c/) | 6.4 | 前50% | 应用研究 | [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation) | - |
| 114 | [Stem-Specialized Multi-Gate Mixture-of-Experts for Joint Music Structure Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-321-4ba7161246/) | [面向联合音乐结构分析的音干专家多门控混合专家框架](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-321-4ba7161246/) | 6.4 | 前50% | 方法研究 | [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | - |
| 115 | [Pitch Shifting via Semantic Transformations in a Shared Audio-Symbolic Latent Space](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-34-0f786c72b9/) | [共享隐空间中的语义变调：符号转调监督音频移调](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-34-0f786c72b9/) | 6.4 | 前50% | 方法研究 | [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) | - |
| 116 | [Comparing Compression-Based Models of Similarity in Jazz Harmonic Progressions](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-397-bf3cbb54ed/) | [压缩如何定义爵士和声相似：表面预测与结构复用的对照](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-397-bf3cbb54ed/) | 6.4 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 117 | [Do Joint Language-Audio Embeddings Encode Perceptual Timbre Semantics?](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-403-d49a25e360/) | [联合语言音频嵌入真的懂亮暗与温暖吗](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-403-d49a25e360/) | 6.4 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 118 | [Spacing Out: On the Reliability of Binaural Music Source Separation Metrics](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-418-f7cf42d2bf/) | [双耳音乐分离指标为何不可靠：人耳偏好与耳间时间差的脆弱性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-418-f7cf42d2bf/) | 6.4 | 前50% | 应用研究 | [#音乐源分离](/audio-research-portal/papers/?concept=task.music-separation) | - |
| 119 | [Diff2Mix: Controllable Music Mixing via Diffusion Models and Differentiable Audio Effects](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-421-3750948cbd/) | [参考引导的扩散混音与可微调音台，两级控制的质量与代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-421-3750948cbd/) | 6.4 | 前50% | 方法研究 | [#音乐混音](/audio-research-portal/papers/?concept=task.music-mixing) | - |
| 120 | [Live Music Denoising with Authentic Live Data and Track-Editing-Guided Semi-Supervised Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-424-de0daf30d2/) | [真实现场数据与轨道编辑半监督学习支撑的现场音乐去噪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-424-de0daf30d2/) | 6.4 | 前50% | 方法研究 | [#音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) | - |
| 121 | [D-Composer: Language Modeling for Simultaneous Drum Transcription and Sound Event Decomposition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-468-e86a860c00/) | [鼓点如何拼写为可编辑的声音事件序列](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-468-e86a860c00/) | 6.4 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | 💻 |
| 122 | [Pitch Contour Tokenization using VQ-VAE and Its Application on Korean Traditional Music Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-490-d99f29d290/) | [连续音高轮廓的离散词汇学习与韩国传统音乐分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-490-d99f29d290/) | 6.4 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 123 | [Music Restoration via Latent Operator Optimization and Diffusion Model Priors](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-525-af39439515/) | [潜在空间中边估计失真边复原的音乐修复](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-525-af39439515/) | 6.4 | 前50% | 方法研究 | [#音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) | - |
| 124 | [Dual-Time Representation Framework for Interactive Music Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-7-3f6a009be1/) | [双时间表示如何支撑交互式歌唱转录的校正](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-7-3f6a009be1/) | 6.4 | 前50% | 方法研究 | [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) | - |
| 125 | [VIOLET: High-Fidelity Violin Synthesis with Techniques and Dynamics](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-74-ec27469f1c/) | [演奏法与力度双控的高保真小提琴合成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-74-ec27469f1c/) | 6.4 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 126 | [OudTabs: An Interactive Microtonal Tablature Platform for Cross-Tradition Oud Repertoires](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-198-857c243258/) | [乌德琴指板上的微分音：统一表示、跨传统语料与可听可见播放器](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-198-857c243258/) | 6.3 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 127 | [Interpretable Inverse Acoustic Modeling of Percussion via Physics-Guided Spectral Decomposition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-208-ba526b2ff9/) | [不用训练数据的鼓声数字孪生：正向合成与反向分解如何共用一套振膜模态](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-208-ba526b2ff9/) | 6.3 | 前50% | 方法研究 | [#声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation) | - |
| 128 | [Investigating Ethiopian Kiñit in Secular Music: A Self-Supervised Learning and Computational Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-39-1528a66454/) | [埃塞俄比亚基尼特调式是否符合演唱现实](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-39-1528a66454/) | 6.3 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 129 | [Understanding Automatic Mixing: A Subtask-Oriented Analysis of Two-Stage Mixing System](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-523-bd36fe3edc/) | [自动混音的两阶段分解为何有效](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-523-bd36fe3edc/) | 6.3 | 前50% | 应用研究 | [#音乐混音](/audio-research-portal/papers/?concept=task.music-mixing) | - |
| 130 | [MetaMatch: Reconciling Metadata for Aggregating Music Difficulty Annotations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-530-62bea1a800/) | [考级专家标签与免费谱库的跨库对齐](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-530-62bea1a800/) | 6.3 | 前50% | 方法研究 | [#实体链接与消歧](/audio-research-portal/papers/?concept=task.entity-linking) | - |
| 131 | [Digital Existence as Ontological Intervention: Backstage Networks in Postwar Taiwanese Popular Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-459-8fbaf441b5/) | [幕后网络如何获得数字存在](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-459-8fbaf441b5/) | 6.1 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 132 | ["I Just Kept Clicking Until It Hit": Exploring Virtual Instrument Search behavior and Challenges Across User Groups](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-534-9de5a25113/) | [虚拟乐器预设为何难找：四组用户的表达、策略与系统摩擦](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-534-9de5a25113/) | 5.9 | 后50% | 应用研究 | [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) | - |
| 133 | [From Prompting to Describing: A Cross-Cultural Study of Language for AI-Generated Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-223-94838073bc/) | [从下指令到听后讲：提示与描述的语言分野与跨文化差异](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-223-94838073bc/) | 5.8 | 后50% | 应用研究 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | - |
| 134 | [Long, Short, and In Between: Non-Isochronous Models of Timing in Balkan Song Performances](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-237-73a82746cd/) | [长拍短拍之间：巴尔干歌曲非等时网格如何建模逐循环 timing](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-237-73a82746cd/) | 5.8 | 后50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 135 | [SmartLooper: a Framework for Personalized Human-AI Musical Improvisation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-458-47683afdc3/) | [以循环约束变化：面向个人语料的人机钢琴即兴框架](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-458-47683afdc3/) | 5.5 | 后50% | 系统技术报告 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |

---

## 📋 论文列表

### 1. [手写井间谱整页识别：俗乐源谱数据集与两阶段转写](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-199-c1fda2ffc8/)

> 英文题目：*[Full-page Recognition of Handwritten Jeongganbo music scores: Dataset and Approach](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-199-c1fda2ffc8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 5.8/10 | 工程/实践 7.0/10

排名：前25% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_199.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ba_wcpNLLImDCc8OUuAK2fsQD4IwM_Mz&export=download)

👥 **作者与机构**

- Carlos Penarrubia：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Spain
- Danbinaerin Han：Graduate School of Culture Technology, KAIST, Republic of Korea
- Dasaem Jeong：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, Republic of Korea
- Jose J Valero-Mas：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Spain

📌 **核心摘要**

**问题与瓶颈：** 正间谱是以方格矩阵同时编码音高与节奏的韩国传统记谱，本文对象为手写扫描页，输入为整页 RGB 图像，输出为可机读的音高与时值序列。格称为正间，每格对应一拍，一列正间构成一刻，多刻再由粗横线划分为大綱，时值由当前符号后连续空格数决定而非符形变化。既有研究只用软件渲染谱，靠规则切分即可处理整齐网格，无法应对手写笔迹粗细变化、格线手绘歪斜与跨书版式差异，因而在真实档案上难以部署。

**核心思路与方法架构：** 与最接近的合成谱基线相比，实质增量是用目标检测替代规则切分并在真实手写五册谱上建立跨书评测，同时把音高字符与时值竖线拆为独立词元以建立直接视觉对应，保留了两阶段先定位后识别的总体链路。单条刻图像进入流程后，先由 YOLOv8 small 检测绝对音高刻、相对音高刻与伴奏刻三类区域，再把裁出的灰度刻图送入端到端识别器输出符号序列。耦合词元把每个音符记为不可分的 \(\langle \sigma_p : \sigma_d \rangle\)，解耦词元则经映射 \(\phi\) 把同一音符展开为音高字符加若干条竖线，字母表为 \(\Sigma_{Dec}=\Sigma_p ∪ \{|\}\)，评测前再经 \(\phi\) 或 \(\phi^{-1}\) 映射到目标域后计算误差。识别器对比了四层卷积加两块双向长短期记忆网络的卷积循环网络与三层 Transformer 解码器结构，前者在数据稀缺跨域下更稳健。

**关键实验与核心代价：** 在留一书为测试、其余四书训练并各取 10% 页面做验证的跨域划分下，同一耦合符号错误率指标下，Book2 测试折中 CRNN-Dec 的 SERCou 为 4.7%，低于同折 CRNN-Cou 的 27.4%。同一 Book4 测试折同一 SERCou 指标下，TR-Cou 为 77.3%，高于 CRNN-Cou 的 12.3%，解耦后 TR-Dec 仍为 71.8%，高于 CRNN-Dec 的 5.0%，说明小规模手写数据下 Transformer 泛化代价显著。整页流水线按解耦符号错误率考核时，Book5 合计为 113.3%，经人工过滤掉该书本不存在的相对音高与伴奏类误检后 Book5 降为 8.3%，全局均值从 26.4% 变为 5.4%，定位错误向识别的传导是主导代价。检测侧绝对音高刻在 \(\tau=0.5\) 下多书达 99.5%，而 Book3 伴奏刻仅为 34.0%，与该书伴奏列出现在第四列而非第三列的版式偏移对应。

**适用边界与深读导览：** 结论成立前提是手写方格基本可检出且测试书的符号表与训练集大体重叠，一旦出现 Book1 伴奏独有类别或 Book5 缺类版式，系统仍需人工过滤或校对，未覆盖严重破损、拍照透视与多页连续曲式部署场景。论文未提供可核对的人工主观听测，均为符号与定位客观指标，可结合公开代码仓库复核切分与解耦细节。下文值得重点核查解耦为何在跨域下收益放大、检测阈值与交并比如何决定整页误差，以及独有类别为何只抬高耦合误差而解耦误差保持低位。

🔗 **开源资源**

- 代码相关资源：<https://github.com/carlospm12/handwritten-jeongganbo.git> → <https://github.com/carlospm12/handwritten-jeongganbo> — 链接可访问（HTTP 200）；许可证：MIT

- 数据相关资源：<https://github.com/carlospm12/handwritten-jeongganbo.git> → <https://github.com/carlospm12/handwritten-jeongganbo> — 链接可访问（HTTP 200）；许可证：MIT

- 论文所列链接：<https://github.com/jaidedai/easyocr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 2. [扩散与一致性精修提升音乐分离](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-146-eab81a9e76/)

> 英文题目：*[Improving Music Source Separation with Diffusion and Consistency Refinement](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-146-eab81a9e76/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 6.2/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_146.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1V0dW8yV8Sr4FzwFrHmwV4ScJSaUlYV_j&export=download)

👥 **作者与机构**

- Tornike Karchkhadze：University of California San Diego, USA
- Mohammad Rasool Izadi：Bose Corporation, USA
- Shuo Zhang：Bose Corporation, USA
- Shlomo Dubnov：University of California San Diego, USA

📌 **核心摘要**

**问题与瓶颈：** 音乐源分离指从混合波形中恢复贝斯、鼓、吉他、钢琴或人声等单个乐器信号的任务，输入为多个源波形相加的混合，输出为每个源的估计波形。乐器间高度相关并共享谐波重叠频率，同族乐器音色相近，使回归式确定性分离器常留下目标缺失、源间泄漏与重建伪影。纯生成模型能建模干净源分布并从头合成音频，但在信号失真比族参考型客观指标上通常低于确定性模型。扩散迭代去噪可补回缺失细节，但推理需多步采样，增加计算成本与延迟。

**核心思路与方法架构：** 与仅用确定性分离器或再堆叠第二个确定性模型的最接近基线相比，实质增量是冻结原分离器并复用其骨干作为去噪器，以中间特征加法注入与乐器标签条件驱动迭代精炼，再经一致性蒸馏压缩步数，保留确定性主干而新增生成式精炼与蒸馏。以 Slakh2100 的 22 kHz 单声道片段为例，11.9 秒对应 262144 × 1 的波形张量，混合与独热乐器标签逐源送入冻结的 U-Net 得到初步估计与每块后的中间激活，带噪输入由初步估计或干净源经伯努利混合再加高斯噪声构成，连同噪声水平嵌入、标签嵌入与注入特征经 FiLM 缩放平移调制去噪器，迭代求解器从初步估计加最大噪声出发逐步去噪输出精炼波形。MUSDB18 的 44.1 kHz 立体声 11 秒对应 485100 × 2，流程相同但以频域 BS-RoFormer 为骨干，训练单步随机选茎而推理逐茎串行，整段离线处理且原文未声明流式或严格因果约束。

**关键实验与核心代价：** 在 Slakh2100 测试集上，尺度不变信号失真改善（SI-SDRI，越高越好 ↑）All 从 U-Net 确定性模型的 21.32 dB 变为扩散精炼的 23.00 dB，高于前者。在同一划分信号失真比（SDR，越高越好 ↑）All 从 10.89 dB 变为 11.34 dB，高于前者。最佳 4 步一致性模型在同一测试集 SI-SDRI All 为 24.20 dB，SDR All 为 11.95 dB，均高于确定性模型与扩散模型，并在同表同列超过最强基线 Demucs 加 Gibbs 的 17.73 dB。在 MUSDB18 测试集上，SDR All 从 BS-RoFormer 确定性模型的 9.99 dB 变为扩散模型的 10.58 dB，再变为 2 步一致性模型的 10.70 dB，逐次高于前者。在同一划分 SI-SDRI All 从 15.10 dB 变为 15.57 dB 再变为 15.65 dB，方向一致。本文无人工主观平均意见分（MOS，越高越好 ↑）听测，也无 UTMOS、DNSMOS 等神经代理指标，作者明确感知评测超出范围。代价上，Slakh 11.9 秒片段推理时间从确定性模型的 114 ms（实时系数 RTF，越低越好 ↓，为 0.009）变为扩散的 570 ms（RTF 为 0.048），再压缩至单步一致性的 228 ms（RTF 为 0.019），仍远快于 MSDM 的 4600 ms（RTF 为 0.386）。

**适用边界与深读导览：** 结论仅在参考型客观指标下成立，Slakh 沿基线流程保留静音茎导致吉他与钢琴 SI-SDRI 虚高，活动率分别为 55.04% 与 72.52%，低于贝斯 89.73% 与鼓 97.08%，而 MUSDB 则排除静音茎，跨表不可直接比较数值。作者承认精炼抬高噪声底并限制感知质量，逐茎 4 次运行与大参数量仍是负担，声音示例页可对照试听但正文不作听感断言。值得深读的线索是容量对照与生成增益的分离、蒸馏学生超越教师时辅助损失的作用，以及单步与多步在质量与实时系数之间的权衡取舍。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Russell-Izadi-Bose/DiCoSe> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：MIT

- 论文所列链接：<https://consistency-separation.github.io/> — 链接可访问（HTTP 200）

- 模型相关资源：<https://github.com/Russell-Izadi-Bose/DiCoSe> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 3. [音素如何塑造歌声：同歌配对下的多语言演唱分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-524-0a1f5088f0/)

> 英文题目：*[Vocal Music under Phoneme-Conditional Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-524-0a1f5088f0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语言识别](/audio-research-portal/papers/?concept=task.language-identification)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 6.8/10 | 技术严谨 7.8/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 6.8/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_524.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=12g6Pc3kA9ywHzyI9sHKIU024QqEfy-ok&export=download)

👥 **作者与机构**

- Hayoon Kim：Music and Audio Research Group, Seoul National University；Department of Intelligence and Information, Seoul National University
- Kyogu Lee：Music and Audio Research Group, Seoul National University；Department of Intelligence and Information, Seoul National University；AIIS, Seoul National University；IPAI, Seoul National University

📌 **核心摘要**

**问题与瓶颈：** 阿拉伯语流行乐与日本流行乐在音高、时值与音质上听感迥异，现有解释多归于风格传统，难以回答语言本身是否留下可测痕迹。已有节奏研究多依赖记谱时值计算标准化成对变异指数 (normalized Pairwise Variability Index, nPVI)，量化到节拍网格后丢失音素内时长细节，声乐中语音与音乐节奏相关反而减弱或反转。声调与旋律对应研究集中于相邻音高走向是否平行，对咽音、卷舌音与喉部对立等辅音库存如何改变歌唱声学几乎未触及。节奏、声调与音色分头在小样本上研究，缺少把音素局部作用累积为语言整体声音身份的统一综合，本文以 H1 音素局部约束、H2 涌现惯例与 H3 传统自主三层假设组织这一缺口。

**核心思路与方法架构：** 与最接近的记谱节奏对比或声调二元组平行判断相比，本文增量是在同一首歌内为标记音素匹配非标记对照，保持演唱者、旋律与体裁不变，从而分离声道物理效应。输入为匹配的 YouTube 48 kHz / 24-bit FLAC 音频，先经 Mel-Band RoFormer 分离出人声，再由语言相关字素到音素工具转写为国际音标并在整曲单次 CTC 通道上定位音素边界。除直接输出国际音标的 wav2vec2 CTC 模型在 GTSinger 5,062 段歌唱话语上明确微调外，其余分离、对齐与基频模型原文未说明训练与冻结范围，按推理直接使用理解。基频 (fundamental frequency, F0) 由 FCPE 与 RMVPE 集成估计，仅用音素中央 70% 区间提取共振峰 (formant, F1–F3)、频谱倾斜、谐波差 (difference between first two harmonics, H1–H2)、谐噪比 (harmonics-to-noise ratio, HNR) 与时长等特征。每个标记音素按类型匹配加时间邻近在同歌内配对对照，成对 Cohen's d 与线性混合模型 (linear mixed model, LMM) 量化效应，歌曲级 35 维向量再由随机森林 (Random Forest) 在按歌手分组的折上做 9 分类，整条链路为离线整曲分析。

**关键实验与核心代价：** 在 5,024 首门控曲目与每语种 289 首的均衡歌曲向量上，9 分类平衡准确率 (balanced accuracy) 为 85.5%，高于 11.1% 的随机期望，歌曲级划分对照为 86.7%，按歌手分组后为 85.5%，分组带来原文报告的 1.2 个点代价。将 35 维向量拆分为 20 维差异统计与 15 维原始分布时，前者单独为 79.4%，高于后者单独的 55.7%，两者联合为 85.5%，分布部分贡献原文报告的 6.1 个点。对齐在 NUS-48E 47 段手工标注上中位误差为 23 ms，50 ms 内比例为 74.6%，高于两个单模型的 72.3% 与 69.5%，而按索引分配词区间的对照仅 14.6% 且中位误差为 443 ms。普通话卷舌 F2 位移在歌唱中为 +543 Hz，对语音基线 ~500 Hz 判为保持，英语 /r/ 相邻元音 F3 仅 -37 Hz 对 ~-700 Hz 基线约 5%，时长对比无一达到基线一半且韩语与日语出现反号，本文未做人工听测，仅报告声学测量。

**适用边界与深读导览：** 结论成立于 9 种语言 2018–2024 年 Spotify 国家日榜曲目与分离后人声，每语种 370–751 首门控曲目，未覆盖点击音、挤喉音富集与更复杂声调体系，且每语种绑定一至两个国家。分离残留伴奏在音色与频谱通道不可控，保留比所用语音基线来自不同语料与说话人，仅为量级比较，46% 曲目因歌词不全未过一致门，Hindi 仅 4,405 对而零结果不具否定力。聚合检验中标记频率与效应量级对单语召回的 Spearman 相关为 +0.27 与 +0.50，对应 p 为 0.49 与 0.17，在样本数为 9 时不支持 H2 累积预测，H3 亦未测，需以翻唱与多语歌手为探针并补感知实验验证可听性。沿声源频谱属性强于共振峰、时长与 F0 让位于旋律需求这一保持层级追踪，有助于看清音素物理效应与传统惯例的边界。

🔗 **开源资源**

- 代码相关资源：<https://github.com/gillosae/phoneme-conditional-singing-analysis> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 4. [级联选择与静音中断如何实现实时图像乐谱跟随](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-80-73806f2402/)

> 英文题目：*[CODA: Cascaded Online Discontinuity-Aware Alignment for Real-Time Image-Based Score Following](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-80-73806f2402/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_80.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=13vHjQqIogPeJtpR6eCLV23pbJFPZye79&export=download)

👥 **作者与机构**

- Yining Yang：Don Wright Faculty of Music, Western University, Canada
- Ruogu Chen：Department of Electrical and Computer Engineering, University of Alberta, Canada
- Jie Han：Department of Electrical and Computer Engineering, University of Alberta, Canada

📌 **核心摘要**

**问题与瓶颈：** 实时谱面跟随指根据流式演奏音频实时定位乐谱图像上的演奏位置，用于自动伴奏、自动翻页与同步显示，输入是连续音频流与静态谱面页图像，输出是当前演奏位置。现有基于图像的多分辨率路线以 YOLO 式检测同时独立预测谱表系统、小节与音符框，三个预测头之间无几何约束，常出现音符不在预测小节内或小节不在预测系统内的不一致，且小节与音符头需在整页搜索全部候选，增加了误检与抖动。更根本的是谱面位置事先已知，逐帧从零检测属于多余建模，而重复、D.C. 与 coda 跳跃等非单调中断在 MSMD 测试集 94 首中有 66 首含书面重复结构并产生 131 次跳跃，却无实时图像法提供显式恢复机制。

**核心思路与方法架构：** 与最接近的 CYOLO-SB 独立三头检测相比，CODA 的增量是把跟随重构为已知候选上的级联选择并保留音频条件视觉与时序解码，仅把预测关系从并行改为系统到小节再到音符的串行约束。22,050 Hz 音频经 2048 点短时傅里叶变换与 1102 跳长得到约 20 fps 的 78 维对数滤波器组，送入两层因果状态空间音频编码器 Mamba，以循环状态累积因果历史，输出 128 维条件向量与最近 64 帧缓冲，灰度谱面页缩至固定宽 416 像素后经卷积骨干与特征金字塔得到步长 8 共享特征图。对每个候选区域，感兴趣区域对齐按包围盒裁出固定尺寸特征块，经特征线性调制与卷积后，在系统与小节阶段再以缩放点积交叉注意力融合最近音频历史得到对数概率，音符阶段则在获胜小节内直接回归小节局部坐标。波束搜索每帧保留 3 个系统候选与每系统 3 个小节候选，并以可学习的非正时间转移惩罚偏好平滑推进，静默驱动的中断模式在检测到静默时清零惩罚并扩大波束以重定位，全程保留 Mamba 隐状态以维持因果流式约束，冻结范围未说明。

**关键实验与核心代价：** 在 MSMD 设置 I（94 首合成谱面配合成音频）上，以低于阈值的累计跟踪率（越高越好，阈值含等于）为指标，CODA 在小于等于 0.10 秒达到 0.914，高于 CYOLO-SB 的 0.837，且小节准确率从 0.890 变为 0.975，系统准确率从 0.963 变为 0.991。在设置 II（同合成谱面配 16 首真实钢琴录音）上小于等于 0.10 秒为 0.743，高于 CYOLO-SB 的 0.630。以自动音乐转写为前端的符号级方法因依赖符号中间表示未纳入直接比较。在跳跃基准上，重复子集 131 次标注跳跃的 1 秒内系统恢复率为 0.78，高于无中断模式的 0.29 与 CYOLO-SB 的 0.12，平均恢复延迟为 0.72 秒，低于 CYOLO-SB 的 4.31 秒，而随机子集 84 次跳跃更难，仅为 0.64。主导收益来自级联，消融显示去掉级联后小于等于 0.10 秒从 0.914 变为 0.869。代价方面模型仅 2.0M 可训练参数，单帧推理 12.8 ms（78.1 fps），在 20 fps 下处于 50 ms 实时预算内。本任务为位置跟踪，未报告人工主观听感指标。

**适用边界与深读导览：** 结论成立依赖已知版式元数据提供的系统与小节候选、独奏钢琴 MSMD 合成谱面训练，以及以静默作为可观测跳跃线索这一实用但非普适假设，作者引用的单簧管分析为 63 次重复与跳跃中 59 次前有长于 500 ms 中断。未覆盖场景包括扫描谱面、商业录音、现场麦克风、其他独奏乐器与室内乐交响编制及无静默跳跃，代码已公开，演示页未提及。深读应沿同一跳跃样本核对训练时跳跃增强的标签冻结与推理时惩罚清零加波束扩大的联动，以及级联约束与时间先验各自对整页误检的抑制作用。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ValleyC/CODA> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 5. [不估计乐器的西方古典音乐转录如何做到轻量而稳定](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-280-8f6cfd50a0/)

> 英文题目：*[Robust Instrument-Agnostic Music Transcription for Western Classical Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-280-8f6cfd50a0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 6.8/10 | 技术严谨 7.2/10 | 实验充分 8.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_280.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1sHdnJjxnakV5Rg86Dhby4wA4MKSg9Aec&export=download)

👥 **作者与机构**

- Yannik Venohr：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany
- Christof Weiß：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany

📌 **核心摘要**

**问题与瓶颈：** 乐器无关转录要求从音频直接输出音高与起止时间的音符事件，而不估计乐器归属，输入是编制、混响与噪声差异很大的真实录音，输出是由帧级后验解码得到的音符序列。主流钢琴路线把起始点检测作为主信号，并以起始点调制帧激活，对缺少打击性起振的合唱与连弓弦乐并不适用。论文指出已有方法存在语料库偏置，在钢琴与合成音频上有效，但在同一作品的噪声真实版本上明显退化。这一退化限制了音乐学语料分析所需的跨编制与跨录音条件稳定性。

**核心思路与方法架构：** 核心直觉是把帧激活至少放在与起始点同等重要的位置，用共享帧表示同时支撑帧级与起始点预测。输入先计算每半音 3 bins、含 1 个次谐波与 5 个谐波的谐波常数 Q 变换 (Harmonic Constant-Q Transform，HCQT) 并做对数压缩，再经两阶段卷积编码器从每半音 3 bins 降至半音分辨率。编码器改用 ConvNeXt 块并把容量移至低分辨率第二阶段，原文称其占全部参数 80% 以上，轻量起始点头直接从共享帧表示导出，而不再由起始点条件化帧激活。模型输出 72 个音高槽 C1-B6 在 43.07 Hz 帧率下的两幅后验，训练用帧二元交叉熵加带正样本加权与位移容忍的起始点损失联合优化，解码对起始点阈值不敏感。

**关键实验与核心代价：** 在 7 个留出集的跨数据集评测中，仅用 MusicNet 训练的受控对照下，CP-MusicNet 在全部测试集平均上的音符级指标 F100_On 为 71.9%，高于全部基线中最强的 69.9%，帧级指标 FFr 为 76.6%，高于最强的 76.1%，说明增益并非仅来自更多训练数据。全量异构数据训练的 ClassicPitch (CP) 在数据集平均上进一步将音符级 F100_On 与帧级 FFr 分别领先最强基线 9.4 个百分点与 4.4 个百分点。在 TRIOS 上按 FFr 比较，CP-L 为 80.4%，低于 NoteEM 的 81.2%，为唯一未领先的格点。在合唱集 Choral Singing Dataset (CSD) 上，CP 的音符级 F 值从 65.0% 提高到更高容忍下的 83.0%，揭示起振标注模糊是主要误差源。代价方面，标准无加权二元交叉熵 L1-BCE 仅得 41.3% F100_On，仅加位移容忍为 67.4%，仅加权即恢复到 78.0%，而在全部测试集平均上 12K 参数的 CP-XS 以 70.0% F100_On 超过 13K 参数重训基线 BP+ 的 67.4%。

**适用边界与深读导览：** 结论成立前提是西方古典音乐的多编制场景与超过 250 小时的异构训练数据，未覆盖流行、爵士或非西方音乐。在 MAESTROv3 钢琴划分上，CP 的 F50_On 为 94.3%，多乐器数据训练的 CP 为 92.3%，低于 MT3 的 96% 与文献的 97.4%，说明轻量通用模型不追求单钢琴峰值。值得深读的是帧优先表征如何缓解合唱起振模糊，加权与位移容忍各自贡献多少，以及为何大模型在 RUBATO 上有效性尚可但跨版本一致性偏低。

🔗 **开源资源**

- 论文所列链接：<https://github.com/yannik-venohr/classic-pitch> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.5281/zenodo.21407831> → <https://zenodo.org/records/23472735> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 6. [野外版本识别的鲁棒性： DiVers 数据集、基准与微调研究解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-49-7ae4ed16d1/)

> 英文题目：*[Towards Robust Version Identification in the Wild: A Dataset, Benchmark, and Fine-Tuning Study](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-49-7ae4ed16d1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) → [翻唱与曲目识别](/audio-research-portal/papers/?concept=task.cover-song-identification)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.0/10 | 技术严谨 7.8/10 | 实验充分 8.0/10 | 清晰度 7.0/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_49.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1WP2n5PuaWIv6cgc5eB-CAEDH7x0msLGt&export=download)

👥 **作者与机构**

- Simon Hachmeier：Berlin School of Library and Information Science, Humboldt-Universität zu Berlin, Germany
- R. Oguz Araz：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Dmitry Bogdanov：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Robert Jäschke：Berlin School of Library and Information Science, Humboldt-Universität zu Berlin, Germany
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

📌 **核心摘要**

**问题与瓶颈：** 音乐版本识别指从曲目集合中找出同属一部音乐作品的不同演绎版本，输入为音频波形或其时频表示，输出为版本嵌入或作品归属判定。现有数据集多源自 SecondHandSongs 与 Discogs 等人工编目元数据，以专业录音室录音为主。而 YouTube 等平台充斥业余翻唱、用户实拍现场、反应视频与教学讲解，伴随音质退化、环境噪声与非音乐中断。在编目数据上训练的系统在野外条件下出现明显退化，构成域失配瓶颈，小规模野外集又不足以支撑大容量模型训练。

**核心思路与方法架构：** 与仅用官方上传的 Discogs-VI-YT 训练基线相比，本文保留原作品划分并新增野外 YouTube 检索分支，延续常数 Q 变换输入与嵌入检索范式，仅扩大数据分布并提升容量或微调策略。以一条 2.5 分钟片段为例，先计算跳长为 20 毫秒、从 C1 起 7 个八度、每八度 12 个频格的常数 Q 变换，再沿时间下采样 5 倍并归一化至 [0, 1]。训练时叠加 SpecAugment、音高滚动与时间拉伸增强，DVINetX 将通道数从 48 扩至 64、嵌入维从 512 扩至 1,024，以间隔 \(m=0.3\) 的难三元组损失从零训练，CLEWS 则以 \(k=5\) 的无替换最优对策略在 20 秒片段上微调，推理对比单嵌入全轨检索与片段级融合，并考查 L2 归一化。数据分支经时长与官方线索过滤、词元比率至少 80% 匹配与相似度阈值 0.8 去重，新增 629,536 个版本并合成共 1,102,317 个版本的 DiVers-L，论文未说明音频采样率与参数冻结范围。

**关键实验与核心代价：** 在野外小集 SHS-YT+ 上，CLEWSFT+L2 的 MAP ↑ 为 0.708，高于 CLEWSL2 的 0.686。在同一 SHS-YT+ 上，CLEWSFT+L2 的 NAR ↓ 为 10.59，差于 CLEWSL2 的 10.22。在同一 SHS-YT+ 上，DVINetX-Di-L 的 MAP ↑ 为 0.665，高于 DVINetX-Di-S 的 0.636。在 DVI* 测试集上，CLEWSFT+L2 的 MAP ↑ 为 0.781，低于 CLEWSL2 的 0.793。在 YVI 上，微调后类间类内比为 4.00，高于微调前的 3.87。在 DVI* 上，同一比值为 3.21，低于微调前的 3.43。DVINetX 在单张 NVIDIA H100 NVL GPU 上需 5 天与 7.5 天，微调在 2 张 NVIDIA H100 NVL GPU 上需 4 天，呈现野外可分性收益与编目集代价的权衡。

**适用边界与深读导览：** 结论成立前提为 YouTube 来源的野外分布与标签定义的噪声分层，在中位类大小为 3 的 DVI* 上 MAP 对单个失败更敏感，live 等低噪声分层收益有限。数据集仅发布元数据与构建代码，音频特征需申请获取，分布受平台上传与推荐偏置影响，仅限学术研究，论文未提及可试听演示页。下文值得核查时间轴聚合何以让全轨模型在各非音乐比例下追平片段级匹配，以及 L2 归一化与嵌入范数均匀化如何重塑类间类内几何。

🔗 **开源资源**

- 论文所列链接：<https://github.com/progsi/divers_dataset> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/progsi/divers_benchmark> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 7. [整首歌的美学打分：多音轨注意力与分层不确定性建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-129-064a205986/)

> 英文题目：*[Song Aesthetics Evaluation with Multi-Stem Attention and Hierarchical Uncertainty Modeling](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-129-064a205986/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 8.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_129.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1aLjUkblrO-3gndKS3Zr0FvIqv9YSZiwu&export=download)

👥 **作者与机构**

- Yishan Lv：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Jing Luo：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Boyuan Ju：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Yang Zhang：Central Media Technology Institute, Huawei
- Xinda Wu：Central Media Technology Institute, Huawei
- Bo Yuan：Central Media Technology Institute, Huawei
- Xinyu Yang：School of Computer Science and Technology, Xi’an Jiaotong University, Xi’an, China

📌 **核心摘要**

**问题与瓶颈：** 本文处理完整歌曲美学评价，输入为通常 3 到 5 分钟、包含人声与伴奏的完整录音，输出为多个美学维度分数，SongEval 用 5 分制、内部数据集用 100 分制。现有语音与歌唱质量评价路线直接迁移效果有限，一是歌曲由人声与伴奏交织构成，美学还取决于编曲、旋律结构与制作，而非仅人声表现，单分支特征难以刻画跨音轨相互作用。二是传统方法直接回归精确平均意见分（Mean Opinion Score，MOS），即多人打分均值，而人类专家先估计近似分数区间再确定精确分，直接精确回归与该由粗到细策略失配，影响稳定性与准确性。

**核心思路与方法架构：** 与替换特征的 SSL-based 基线和集成学习的 UTMOS-based 基线相比，本文增量在于保留预训练音乐表示 MuQ 主干的同时，新增跨音轨双向交叉注意力融合与多粒度区间聚合回归。单条样本以 24 kHz 处理，先经 MDX-Net 音乐源分离得到混合、纯人声与纯伴奏三路并行输入，每路经 MuQ 编码多层隐状态再经基于卷积块注意力模块（Convolutional Block Attention Module，CBAM）的注意力加权求和压缩为单嵌入，继而经 3 层 Transformer 编码器捕获时序依赖，得到 T 帧 × d 维的 Xmix、Xvoc 与 Xacc，原文未披露帧率与 d 取值。多音轨注意力融合（Multi-Stem Attention Fusion，MSAF）以混合为中心查询源同时计算与人声、伴奏的共享相似度矩阵 Smv 与 Sma 并经转置实现双向交叉注意力，再经残差相加得到 Outmix、Outvoc 与 Outacc。分层粒度感知区间聚合（Hierarchical Granularity-Aware Interval Aggregation，HiGIA）对每个维度设粗、中、细三档分类器 Cg1、Cg2 与 Cg3，先得后验分布再聚合成一致区间 [L, U]，最后由多层感知机预测插值系数 α ∈ [0, 1] 得到 (1 - α) · L + α · U。论文未说明 MuQ 是否冻结与各阶段可训练参数量，推理为离线分段聚合而非流式或严格因果，10 秒窗、5 秒跳的段级预测经 wi = 1 / (Ui - Li) 加权平均得到整曲分。

**关键实验与核心代价：** 在内部数据集平均结果上，Ours 的平均 MSE 为 23.7，低于 UTMOS-based 的 25.1。在同一划分平均 KTAU 上，Ours 为 0.705，高于 UTMOS-based 的 0.671。在 SongEval 数据集平均结果上，Ours 的平均 MSE 为 0.266，低于 UTMOS-based 的 0.273。在同一划分平均 KTAU 上，Ours 为 0.721，高于 UTMOS-based 的 0.713。消融显示内部数据集平均 MSE 上完整模型 23.7 优于 w/o HiGIA 的 30.3，SongEval 平均 MSE 上完整模型 0.266 优于 w/o HiGIA 的 0.293，分离 HiGIA 的单因素效应成立。本文未进行独立人工主观听测复核，所有相关性均针对专家标注真值计算，不涉及 UTMOS、DNSMOS 与 NISQA 等神经代理指标的一致性对比，原文亦未披露参数量、显存占用、RTF 或推理时延，无法核对计算代价。

**适用边界与深读导览：** 结论成立前提为完整歌曲已做源分离且评价维度与训练标注体系一致，覆盖 AI 生成与人类创作两类分布，但在源分离失败、非中英文歌曲或高度主观的编曲判断上仍出现弱于基线的维度，未覆盖实时部署与终端资源约束。原文仅提及推理代码与检查点链接，未提及可试听音频 Demo 页与训练代码。值得深读的是混合作为中心查询的双向相似度复用如何影响编曲类维度，以及多粒度高置信区间在分歧较大时向保守加权的切换是否真正提升排序一致性。

🔗 **开源资源**

- 代码相关资源：<https://github.com/yisan33/song-aesthetics-evaluation> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；含权重文件（.pt），许可证：MIT

- 模型相关资源：<https://github.com/yisan33/song-aesthetics-evaluation> — 链接可访问（HTTP 200）；含权重文件（.pt），许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 8. [音乐基础模型是否以螺旋结构嵌入音高](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-251-2a0c84748d/)

> 英文题目：*[Do Music Foundation Models Embed Pitch in Helical Structure?](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-251-2a0c84748d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 7.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_251.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1X3Dg64NFrevRajW7CvWzVTGzzyzAtfsi&export=download)

👥 **作者与机构**

- Hayato Yagi：Keio University, Japan
- Shinnosuke Takamichi：Keio University, Japan；The University of Tokyo, Japan
- Rin Sato：Waseda University, Japan
- Keitaro Tanaka：Waseda University, Japan
- Shigeo Morishima：Waseda University, Japan

📌 **核心摘要**

**问题与瓶颈：** 本文追问音乐基础模型在内部如何表征音高，输入为孤立乐器单音，输出为各中间层向量中与音高相关的几何形态。音乐心理学以音高螺旋刻画音高，纵轴为音高高度对应绝对频率，圆周角为音级对应八度内十二类身份，跨八度回到同一角度体现八度等价。以往线性探测只能判断是否编码音高与和弦，无法说明以何种几何组织，既有无监督螺旋发现又缺乏定量度量，究竟是频率连续性还是谐波结构驱动螺旋仍不清楚。

**核心思路与方法架构：** 本文直觉是将螺旋作为可拟合的显式几何假设，用冻结推理加三维参数拟合与回归归因直击成因不明。对 Jukebox 顶层解码器与 MusicGen 大模型均冻结权重与音频分词器，MusicGen 文本条件置空串，将 C3 至 B5 范围内单音序列送入 Transformer 解码器，对各层时间序列表示在时间维平均得到单音向量。对每层音高向量集做主成分分析取前五个主成分的多种三成分组合投影到三维，分别拟合含高度斜率、半径斜率与角频率的锥形螺旋，以均方误差倒数定义的螺旋度取最大者作为该层分值。再以人工合成信号控制谐波存在与频谱倾斜，用回归分析判断何种成分促进或抑制螺旋形成，全程不更新模型权重。

**关键实验与核心代价：** 定性比较显示螺旋在所测乐器音色中普遍出现，深层表示通常更清晰，不同乐器类别间存在与音色相关的整体差异。人工信号分析显示八度等价的低次谐波倾向于促进螺旋形成，而非八度等价的高次谐波倾向于抑制螺旋，贴近自然乐器的衰减谱通常更有利于清晰螺旋。由于人工信号极值表转录存在符号缺损而无法逐字核对具体谐波集合与分值对应，原文未提供可核对的关键定量结果。本工作为免训练诊断分析，采用冻结推理加拟合与统计检验方式，原文未披露可核对的训练推理或部署成本测量。

**适用边界与深读导览：** 结论仅在孤立单音、两款生成式模型与离线平均表征条件下成立，未覆盖复音、连续演奏表情与其他理解类模型，螺旋起源在解码器还是更早编码阶段仍未澄清，与下游任务表现的关联仅为趋势推测。代码已公开可复现拟合与合成流程，无需听感评测即可核对几何形态。值得深读的是八度等价谐波促进与非八度谐波抑制的二分格局，以及频谱倾斜贴近自然分布时促进作用更强的权衡，可对照不同音色频谱与回归系数符号细查。

🔗 **开源资源**

- 代码相关资源：<https://github.com/takamichi-lab/mfm-pitch-helix> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 9. [从 MIDI 生成三维钢琴家全身动作：数据定划分与选择性扩散](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-287-c4b65052db/)

> 英文题目：*[Pianoid: 3D Pianist Body Motion Generation from MIDI](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-287-c4b65052db/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.8/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_287.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1RLEeJJApmO36S3OP0YqDnytozjbXEeiW&export=download)

👥 **作者与机构**

- Joonhyung Bae：KAIST
- Juhan Nam：KAIST

📌 **核心摘要**

**问题与瓶颈：** 输入为不含逐音符力度信息的 MIDI 音高与音符开 / 关事件，输出为 60 fps 下 26 关节三维全身动作，需同时再现触键几何与躯干摇摆、肩部上提和头部倾斜等表情性姿态。现有路线或仅建模手部，或停留于二维 8 关节上半身，或以音频而非符号音乐为条件，且多沿用肩肘腕成组的臂单元划分并以确定性回归统一建模。根本失效在于目标形态误判，躯干摇摆是一对多映射，确定性回归坍缩为条件均值而接近静止，MPJPE（平均每关节位置误差，越低越好 ↓）反而奖励这种坍缩并掩盖欠表达。

**核心思路与方法架构：** 与保留全部第二阶段组件的单阶段整体扩散基线相比，实质增量是以数据耦合重划身体分区并仅在躯干一对多子问题上保留随机扩散，其余三阶段保持确定性回归。60 帧 MIDI 特征（钢琴卷帘、起始掩码、起始密度、时长与音程比，共 352 维）先经第一阶段双向长短期记忆网络（BiLSTM，隐藏 512，6 层）回归为 6 维双腕坐标，再与起始密度共同送入第二阶段人体运动扩散模型（MDM，隐藏 256，8 层，DDIM 采样 45 步）生成 10 关节 30 维躯干主干（头部 4、躯干 4、肩部 2），其中肩部按耦合分析归入主干而非手臂。主干与手腕及音高范围再经第三阶段 BiLSTM（隐藏 256，6 层）回归肩相对坐标系下肘部，最后第四阶段特征调制（FiLM，隐藏 128，4 层）仅以前脊柱 C7 与 T10 共 6 维驱动 10 个下肢关节，全链为串行级联离线推理。逐轴 z 分数归一化平衡横向与垂向学习，DDIM 步数充当表达度旋钮，直击均值坍缩根因。

**关键实验与核心代价：** 在 MOSA 80 个测试序列上，Pianoid 的 MPJPE 为 92.1 mm，高于 Li2018 改编版的 76.7 mm。同一划分下对称对数偏差（Δ1，越低越好 ↓）Pianoid 为 0.42，低于 EDGE 改编版的 0.46，也低于 MDM 改编版的 0.79 和 Li2018 改编版的 1.36。同一划分下 ER 范围比（目标为 1.00）Pianoid 为 1.12，接近真值程度优于 EDGE 改编版的 0.71。同一划分下 ER 速度比 Pianoid 为 0.92，接近真值程度优于 EDGE 改编版的 0.51。同一划分下 ER 抖动比 EDGE 改编版为 0.69，接近真值程度优于 Pianoid 的 0.34。同一划分下主干加速度比 EDGE 改编版为 0.54，接近真值程度优于 Pianoid 的 0.44。同一划分下手腕 Z 轴范围比 Pianoid 为 0.76，接近真值程度优于 MDM 改编版的 0.38。人工两选一（2AFC）评测未用神经代理指标，28 名非专家以 89.5% 偏好 Pianoid 超过 EDGE 改编版，真值以 78.3% 胜过 Pianoid。主导消融显示确定性主干使 Δ1 恶化至 1.41，手腕 Z 轴对数比损失以原文所述约 10 mm 代价将范围比恢复至 0.85。

**适用边界与深读导览：** 结论成立于 MOSA 西方古典 8 名钢琴家语料与无力度 MIDI 条件，未覆盖非西方、业余即兴与身份泛化，未见曲目泛化除 12 个样本外证据不足，部署前需更广语料验证，项目页提供音频同步交互对比可对照躯干与手腕现象核对基线差异。值得深读的线索是肩与躯干高耦合如何改写级联方向与扩散放置，以及位置误差与表达性度量在极端样本上为何给出相反排序。

🔗 **开源资源**

- 论文所列链接：<https://joonhyungbae.github.io/pianoid/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 10. [只看键盘如何转录完整钢琴音符](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-35-906da4d989/)

> 英文题目：*[Multi-Task Multi-Frame Visual Piano Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-35-906da4d989/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription)
- **研究方法**：[Conformer](/audio-research-portal/papers/?concept=method.conformer)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 7.4/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_35.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1vxLggJEM0PujJENSCv9m9haJNrk6byme&export=download)

👥 **作者与机构**

- Yonghyun Kim：Music Informatics Group, Georgia Institute of Technology, USA
- Hoyeol Sohn：Graduate School of Culture Technology, KAIST, South Korea
- Juhan Nam：Graduate School of Culture Technology, KAIST, South Korea
- Alexander Lerch：Music Informatics Group, Georgia Institute of Technology, USA

📌 **核心摘要**

**问题与瓶颈：** 视觉钢琴转谱（Visual Piano Transcription，VPT）指从俯视键盘视频直接识别琴键按下、保持与释放，以恢复音高、onset、offset 与 velocity，其价值在于延音踏板使声音远长于按键物理保持、音频缺失或混响噪声时仍可直接观测真实键状态。音频转谱按惯例把 offset 延长到踏板释放，与 MIDI NoteOff 可相差数秒，而现有 VPT 只用至多 0.2 s 视频窗并只监督窗中心帧，offset 远落后于 onset，且未报告音符级 velocity。根本困难在于视觉 onset 依赖手指运动而非频谱瞬态，纯空间头难区分按下与保持，而短窗与单帧监督进一步丢失了判断释放所需的长时机械上下文。

**核心思路与方法架构：** V2N（Video to Notes）的直觉是把键力学拆成四个可联合监督的逐帧目标，用共享时序主干加并行头实现完整视频 MIDI 转谱。沿一条 1 s 样本追踪，25 fps 下 25 帧 800×144 灰度裁剪帧逐帧经 ResNet-18 与全局平均池化得到 T×512 序列，经线性投影加 dropout 后进入 3 个 Conformer ConvModule 块，该块仅含前馈网络与核长 31 的深度可分离一维卷积并省略自注意力。随后序列分给四个双向 LSTM 加线性头，输出 T×88 的 onset 概率、offset 概率、key hold 概率与归一化 velocity 回归值，全部参数从零训练且无冻结，velocity 采用 onset 掩码损失并在推理裁剪到 [0，1] 再重缩放到 0 至 127。音符解码在阈值 0.5 下取 onset 峰为起点，以同键 offset 峰截断并以 key hold 下降为回退，推理对整曲用 1 s 窗、0.5 s 步进滑动并只保留每段中央 0.5 s 以避开边界截断。

**关键实验与核心代价：** 在 PianoVAM 测试集 +Off 50 ms 上，V2N 为 89.5%，PPAN 为 45.9%，V2N 高于 PPAN。在同一划分 +Off+Vel 50 ms 上，V2N 为 78.3%，PPAN 为 29.7%，V2N 高于 PPAN。在同一划分 Onset 两种容差下，V2N 为 94.7% 与 97.0%，Li 等视频分支为 94.2% 与 97.4%，论文报告两种容差差距均在 0.5 个百分点以内。在 R3s 测试集 Onset 100 ms 上，V2N 为 91.7%，PPAN 为 83.4%，V2N 高于 PPAN。主导消融显示 0.2 s 窗下加多帧损失使 Onset 从 90.5% 变为 91.8%，+Off 从 78.5% 变为 83.0%。再加入序列建模后 Onset 从 91.8% 变为 94.3%，+Off 从 83.0% 变为 88.7%，为单步最大增益。代价上 V2N 每 1 s 片段用 125 GFLOPs 与 28.2 M 参数，特征提取器占约 99%，按 0.5 s 重叠折合约 250 GFLOPs 每秒视频，在 NVIDIA RTX 5080 上 bfloat16 约 40 ms，RTF 约为 0.04。

**适用边界与深读导览：** 结论成立依赖固定俯视几何与透视变换到同一像素网格，一旦相机与键盘宽度分布变化即失效，且系统不预测延音踏板 MIDI CC64，R3 中 70 个文件存在超 200 ms 音画系统偏移。跨数据集交换时 Onset F1 跌至接近零，中位键盘宽度在 R3 约 784 px 而 PianoVAM 约 606 px，同列像素对应不同琴键。建议对照公开代码与预测 MIDI 核查 offset 峰截断与 key hold 回退如何改变长音与重复同音的 piano-roll 形态，并重点核查多任务头在训练监督与解码信号两条路径上的各自增益是否可分离。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 11. [流式因果自编码器如何兼顾重建与可生成性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-406-39056316a3/)

> 英文题目：*[AudioCodex: Streaming Autoencoders for Live Audio](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-406-39056316a3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_406.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=17zWa0D3PASMKWIj0vNEj3yXiqagd_TTP&export=download)

👥 **作者与机构**

- Marco Pasini：Queen Mary University of London, UK
- Javier Nistal：Sony Computer Science Laboratories, Paris, France
- Cyran Aouameur：Sony Computer Science Laboratories, Paris, France
- Stefan Lattner：Sony Computer Science Laboratories, Paris, France
- György Fazekas：Queen Mary University of London, UK

📌 **核心摘要**

**问题与瓶颈：** 本文处理通用高采样率立体声音频的压缩与重建，输入为 44.1 kHz 或 48 kHz 立体声波形，输出为约 10 Hz 的紧凑连续隐序列并可流式解码回波形，供下游生成模型使用。现有路线的根本困难在于重建与生成之间的权衡，保留细节声学信息的隐变量难以被生成模型学习，而高度正则或压缩的隐变量又损害重建保真度。复数短时傅里叶变换（Short-Time Fourier Transform, STFT）的包裹相位具有不规则几何，相位误差会干扰幅度预测，使幅度与相位联合训练难以兼顾。已有因果音频自编码器多为面向语音的离散词元编码，与连续空间定义的生成框架兼容性差，而通用音频的连续自编码器多依赖双向处理与非因果解码，无法满足直播与交互的严格因果要求。

**核心思路与方法架构：** 与最接近的连续非因果一致性基线相比，本文的实质增量是保留连续瓶颈但改为仅对数幅度建模加独立对抗相位恢复，并以平均流（Mean Flow）实现单步幅度解码，同时保持编码与解码全因果。沿一条 1 s 输入样本追踪，44.1 kHz 立体声波形经窗长 W = 2048、跳长 H = 1024 的 STFT 取对数幅度并以 µ = -35、σ = 75 归一化，卷积下采样块沿时间与频率降采样至约 10 Hz 帧序列，每帧附加 K = 8 个可学习概要嵌入并经频率维 Transformer 处理，仅保留概要嵌入经瓶颈投影为维度 dz 的隐向量，1 s 约对应 10 帧。训练时对干净幅度 x 加噪得 xt 并回归条件瞬时速度，损失为改进平均流速度回归加表示对齐，教师 USAD-Small 冻结仅提供对齐目标。推理时编码器前向得隐序列，上采样器 U 将其升至谱图形状并与高斯噪声拼接，生成器 G 单步生成幅度，相位估计器由解码幅度与噪声预测余弦正弦对并经逆 STFT 成波形，全程时间因果卷积与仅累积过去上下文的因果组归一化保证可缓存增量流式运行。

**关键实验与核心代价：** 在四域 10 s 重建与约 1.5 s 生成代理的同一评测协议下，生成质量指标 gFAD ↓ 上 AudioCodex dz = 128 为 3.696，低于 CDC 的 5.065 与 M2L 的 5.241，重建指标 rFAD ↓ 上 AudioCodex dz = 512 为 0.544，低于 M2L 的 0.943 但高于 CDC 的 0.304，呈现生成与重建之间的权衡而非在所有指标上同时优于所有基线，频谱 L1 指标 STFT ↓ 上 AudioCodex dz = 512 为 0.092，低于 DAC 参考的 0.094，而 MEL ↓ 上为 0.061，高于 DAC 参考的 0.057。主导消融显示球面归一化加有界噪声将 gFAD 从 4.57 变为 3.95，再加表示对齐变为 3.45，而无界均匀噪声下 rFAD 为 0.99，高于有界噪声对应的 0.79。最显著代价是因果约束，非因果变体 rFAD 为 0.65，低于因果的 0.79，gFAD 为 3.25，亦低于因果的 3.45。时延方面，48 kHz 立体声单隐帧联合解码耗时 41.38 ms，原文以倍速表示的实时因子为 2.06x，10 s 整段解码耗时 87.64 ms，实时因子为 114.1x。全部评测仅用弗雷歇音频距离（Fréchet Audio Distance, FAD）与谱 L1，未报告人工主观平均意见分（Mean Opinion Score, MOS）或 UTMOS / DNSMOS 等神经代理指标，故无主客观一致性可核对。

**适用边界与深读导览：** 结论成立前提是 44.1 kHz 与 48 kHz 通用音频的短时重建与短样本生成代理，相位随机重建导致论文明确弃用 SI-SDR，gFAD 代理仅覆盖约 1.5 s 长度故不衡量长程结构，作者亦承认非因果解码仍可更好。未覆盖场景包括长时音乐结构、对话级实时交互与端侧部署，论文提供的伴随网页有音频样例可对照基线试听但正文无听测统计。建议深读时紧扣幅度与相位解耦如何移除相位噪声、有界噪声与表示对齐如何重塑隐分布，以及因果性与压缩率共同决定的权衡前沿。

🔗 **开源资源**

- 论文所列链接：<https://sonycslparis.github.io/audiocodex-companion> → <https://sonycslparis.github.io/audiocodex-companion/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 12. [量小节而论订正 整页乐谱识别的评测与新纪录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-520-ff2dac24e8/)

> 英文题目：*[Measure for Measure: Reliable Evaluation and a New State of the Art for Full-Page Optical Music Recognition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-520-ff2dac24e8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_520.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1NZIS87bB-KJqSc9eQjds-qbb0BV_59IE&export=download)

👥 **作者与机构**

- Tobias Hornbogen：Hasso Plattner Institute, University of Potsdam, Germany
- Josef Valentin：Hasso Plattner Institute, University of Potsdam, Germany

📌 **核心摘要**

**问题与瓶颈：** 光学乐谱识别指把乐谱图像转为符号谱，当前前沿是整页多声部扫描钢琴谱与合奏谱的转录，输入为扫描页图像而输出为 \*\*kern、ABC 或 MusicXML 等符号编码。既有符号错误率只算词元编辑距离而对等价重排与声部劈裂敏感，OMR-NED 经 musicdiff 按音高与位置硬配对而单个属性误读会引发连锁错配，TEDn 依赖 music21 转 MusicXML 而在大量复调页上不可算，且跨 \*\*kern 与 ABC 必须经有损转换而不可比。乐谱基准 SMB 提供 685 页扫描页，含单声部 115 页、钢琴谱 469 页、四重奏 79 页与其他 22 页，但其复调主体恰使上述失效集中暴露。

**核心思路与方法架构：** 与最接近的 LEGATO 路线相比，本文增量是保留页级端到端转录而替换评测与训练数据设计，并用更小的编码器实现更低的修正代价。单页样本以 518×728 纵向分辨率经长宽比保持的补边与 ImageNet 归一化进入 86M 参数的 DINOv2-base 编码器，该编码器在 OMR 训练中端到端微调，再由 12 层 98M 参数变换器解码器经第 3、7、11 层交叉注意力生成 BPE 子词，全模型 184M 参数约为 LEGATO 943M 参数的五分之一，推理采用贪心解码。MCR 把预测与参考直接解析为共享典范事件，经小节级动态规划对齐后在小节内按出现顺序配对并用加法代价计分，从而把结构对应与属性描述分离。训练语料来自约 458K 页的 PDMX MuseScore 导出，按声部数七桶、页面密度三档与 Verovio 与 MuseScore 约 80:20 混排重加权，并在约 35 个渲染轴上随机化后叠加 Augraphy 采集退化，以覆盖稀有质地而不特化单一刻谱风格。

**关键实验与核心代价：** 在 683 页扫描 SMB 上，本文 184M 预训练模型零样本 MCR 为 6.38%，低于 LEGATO（943M）的 35.92%，同一设置下 OMR-NED 为 18.14%，低于 LEGATO 的 43.50%，原文报告对应约 5.6 倍与约 2.4 倍差距。在 252 页 OpenScore 四重奏相机页上，本模型 MCR 为 9.91%，低于 LEGATO 的 56.23%，原文另报告渲染页约 7.7 倍与相机页约 5.7 倍差距。SMB 上经 50:50 混合微调后 5 折均值降至 4.54%，标准差为 0.48%，仍为同表最低。在 46 个可评分样本上，MCR 与音乐家修正工作量均分的相关为 Spearman ρ = 0.64，高于 OMR-NED 的 0.36 与 SER 的 0.30。代价侧 ABC 输出在零样本下比 \*\*kern 高 0.9 至 2.2 个百分点，而 SMB 上无预训练微调为 48.03%，高于预训练零样本的 6.38%，冻结 Llama-3.2-Vision 编码器在 SMB 上为 38.20% 亦明显更差。

**适用边界与深读导览：** 结论成立前提是音符内容正确性而非完整刻谱保真，调号、拍号与谱号仅作辅助诊断，符杠、符干、力度与歌词等不计分，异名同音不计错，跨格式本底约 1.6% 使该量级差异不可解释，且结构保持假设会低估纯位置错乱的修正量。相机艺术歌曲 9 页存在声乐谱表掩膜不一致，Lieder 已发表数字在原流水线下不可复现，人工验证几乎全为钢琴谱自家输出，推理成本与端侧部署条件也未覆盖。值得深读的线索是小节结构配对如何把属性误读与乐段缺失的定价反转，以及合成多样性与编码器选择为何联合决定了大部分增益而规模本身并非主因。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 13. [音乐知识如何帮 MIDI 找乐段边界](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-56-9f6de35e06/)

> 英文题目：*[Prima la Musica\! Musically-Informed Symbolic Features for Section Boundary Detection in MIDI](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-56-9f6de35e06/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 7.3/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_56.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1pWzHUK9EpyrqdaPi3L2J7if8Ju0p6u0f&export=download)

👥 **作者与机构**

- ELVIO CIPOLLONE：Centre Culturel BUQI, Le Mans, France
- FRANCESCO CIPOLLONE：Centre Culturel BUQI, Le Mans, France

📌 **核心摘要**

**问题与瓶颈：** 乐段边界检测以符号音乐为输入，即 MIDI 等直接给出音高、节奏、力度与乐器身份的离散表示，输出为每条小节线是否为新形式段落起始的二值判定，新段落如主歌、副歌与桥段。与需从频谱推断和声与音色的音频路线不同，符号域起点更显式，却缺少面向局部变化的小节级特征，通用符号特征提取器每首曲子只给一个全局描述，难以刻画边界。最接近基线是在 SLMS 基准上用泛音增强钢琴卷帘训练的 2D 卷积神经网络（2D convolutional neural network, 2D CNN），F1 为 0.784，瓶颈在于把 MIDI 当数值信号学习表层模式，没有建模换段时乐手的真实动作，仅用和弦标签序列做模式匹配的路线同样丢失配器与节奏信号。

**核心思路与方法架构：** 与最接近基线的实质增量是保留卷积学习但替换输入，用 71 个音乐观察特征按家族组织取代低层钢琴卷帘，再以核尺寸对齐 2、4、8、16 小节乐句结构的 1D 卷积神经网络（1D convolutional neural network, 1D CNN）集成做组合，并移除冗余和声层。特征提取按小节切分后计算局部特征与跨小节线增量特征，前者如当前小节活跃乐器数与音域，后者如乐器集合是否变化、音符数绝对差与比值、小节后半均速减前半均速。鼓组按功能分为 groove 与 fill，前者是底鼓、军鼓与踩镲在 16 步二值起始网格上的循环骨架，后者是筒鼓与镲片在第 3 拍至第 4 拍的集中填充及下一小节首拍 crash，贝斯节奏复用同一 16 步网格，旋律轮廓编码为上下行方向序列后比较 4 小节窗相似度，onset spread 统计小节 4 等分中有起始的比例。这些小节级向量堆成时间序列，送入核尺寸为 5、5、9、17 的 4 层 1D CNN，累计感受野为 5、9、17、33 个小节即单侧 ± 2、± 4、± 8、± 16 小节，两个以 20% 与 50% 特征组丢弃率训练的成员取平均后经验证集自动优化的阈值判定，阈值具体数值与优化目标细节未说明。该设计直击根因，多尺度卷积恰好比较乐句尺度上配器、能量与节奏型的协同重组，而非单一频谱新颖性。

**关键实验与核心代价：** 在 SLMS 测试集、strict 0 小节容差、无修剪条件下，本文系统精确率（precision）为 0.835，召回率（recall）为 0.807，F1 为 0.821 ± 0.003，均为 5 种子平均，在与 [1] 匹配的修剪协议下 F1 为 0.826，论文报告整体比此前报告的 0.784 高 4.2 个百分点，其中 Tubb 子集为 0.922，non-Tubb 子集为 0.733，论文分别报告领先 6.6 个百分点与 1.7 个百分点。在无修剪主表中 Tubb F1 为 0.919，non-Tubb F1 为 0.701，将每对截断小节加弱起小节重组为完整小节后重训重测，Tubb F1 从 0.919 变为 0.772，non-Tubb 论文报告基本不变为 -1.2 个百分点，两子集差距从 21.8 变为 8.3 个百分点，论文据此粗估约 60% 的鸿沟来自弱起记谱而非音乐本身，并注明重组同时扰动特征窗故为粗估。主导消融显示去除鼓组与节奏网格共 18 个特征时 F1 下降 2.15 个百分点，去除配器 11 个特征时下降 1.80 个百分点，色度去除下降 1.11 个百分点，而旋律与贝斯轮廓去除仅下降 0.12 个百分点且与零无统计区分，把 26 个显式和声特征加回最终 71 特征系统时 F1 变化为 +0.30 个百分点，5 种子配对 t 检验 p ≈ 0.10 不显著故移除。按输出熵划分的 429 首测试歌曲中，全部 F1 为 0.821，最自信 90% 的 386 首 F1 为 0.845，最自信 80% 为 0.864，最自信 70% 为 0.886，最低 10% 的 43 首 F1 为 0.499，Transformer 编码器即使参数量为 CNN 的 3.8 倍，F1 仅为 0.78，低于本文的 0.821，训练在 CPU 上完成，推理设备与延迟、吞吐或显存等部署成本未说明。本任务输出为小节线二值判定，论文未做人工听感评测。

**适用边界与深读导览：** 结论成立前提是格子音乐，即离散音高与量化时值落在节拍网格上，且多特征预设 4 拍小节与西方流行编配惯例，50.5% 小节记为 4/4，54.6% 歌曲至少变拍一次为背景条件。未覆盖场景包括全曲配器平坦、伴奏声部以休止小节开头导致的相位歧义、松散量化破坏小节级特征，以及全曲非 4/4 的 non-Tubb 歌曲 F1 为 0.547，低于全 4/4 歌曲的 0.725，论文明确将其限定为西方流行习语而非普适规律。复现应先核对去重划分与修剪开关。深读线索可聚焦一件事，为何纹理与节奏的效应量系统性压过和声，以及弱起记谱如何抬高绝对分，这决定了 0.821 中多少来自音乐理解、多少来自语料惯例。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ccbuqi/prima-la-musica> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；含权重文件（.pth）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 14. [弦乐四重奏多声部乐谱识别的数据集与基准](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-60-9317bbaa84/)

> 英文题目：*[A Dataset and Benchmark for Optical Music Recognition of String Quartet Scores](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-60-9317bbaa84/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 7.4/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_60.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1jWFOpYFfa_KI1iddZsYwYxd5DltDv82Y&export=download)

👥 **作者与机构**

- Dongmin Kim：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, Seoul, South Korea
- Brian Liu：Independent Researcher
- Jose J. Valero-Mas：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain
- Dasaem Jeong：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, Seoul, South Korea

📌 **核心摘要**

**问题与瓶颈：** 光学乐谱识别（Optical Music Recognition, OMR）把乐谱图像转写为结构化数字格式，本文输入为乐谱页 PNG，输出为 LMXE、\*\*kern 或 ABC 文本序列。现有神经端到端路线在单声部与钢琴谱上成熟，依赖 PrIMUS 与 GrandStaff 等数据集，而多声部总谱因缺少配对数据进展有限。弦乐四重奏每系统含 4 个独立器乐声部，音域宽、加线多、谱号切换频繁，OpenScore 数字谱为演奏版归一化，与 IMSLP 扫描在版式与记谱上存在词元级错位，直接训练会学到与图像不一致的符号。

**核心思路与方法架构：** 与 OpenScore String Quartet 纯数字谱相比，增量是配对 IMSLP 扫描、视觉对齐重编辑、系统与声部两级切分与三种编码同发。以一页扫描为例，YOLOv8 系统检测裁出系统条带，经声部高度回归统一缩放到符头约 4 - 5 像素，再由 YOLOv8 声部检测切出声部，灰度化后高居中补白至 256 像素（系统）或 112 像素（声部），宽按批内最宽右补白，Zeus 或 Sheet Music Transformer（Sheet Music Transformer, SMT）自回归解码为词元序列，再重建为 MusicXML 用 music21 空间计 OMR 归一化编辑距离。其中声部高度模型沿用已有权重不更新，另两检测器新训，Zeus 编解码 LSTM 隐层增至 256，SMT 无结构改动，直接对准错位根因。

**关键实验与核心代价：** 在 OSSQ-OMR 基准四个乐谱级随机划分平均的合成测试上，以与格式无关的 OMR 归一化编辑距离（OMR Normalized Edit Distance, OMR-NED，越低越好）计分，声部级 Zeus 加 LMXE 为 3.6%（1.3），低于同模型同编码系统级的 7.3%（1.8）。同一声部级合成测试的 OMR-NED 对比中，Zeus 加 LMXE 的 3.6%（1.3）低于 Zeus 加 EKERN 的 5.5%（1.7），而 Zeus 加 ABC-BPE-4096 升至 18.1%（1.7），且字节对编码随词表增大精度单调下降。合成到扫描迁移使全部 34 个配置的 OMR-NED 上升，其中 Zeus 平均相对退化 39%（3.6 pp），低于 SMT 的 100%（6.7 pp），最佳扫描仍是声部级 Zeus 加 LMXE 的 5.9%（2.3）。外部 Legato 未微调在同一 OSSQ-OMR 系统级合成测试的 OMR-NED 为 36.1% ± 3.2，远高于同设置下 SMT 加 CABC 的 6.0%（1.2），表明仅在 PDMX 上预训练不足以覆盖多声部四重奏，声部级以四声部误差合并使之与系统级直接可比。

**适用边界与深读导览：** 结论成立于以打谱全总谱为主的弦乐四重奏配对，对 17 个分谱本与 6 份手稿覆盖有限，未验证管弦乐大编制、整页端到端与重度退化手稿，也未报告时延吞吐等部署代价。值得深读的是小节内嵌声部的 LMXE 顺序、声部级切分与字节对压缩三者如何共同决定序列长度与可重构性，以及合成到扫描退化为何在两架构间差距显著，作者明确未分离该鲁棒差距来源。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MALerLab/string-quartet-omr-benchmark> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 15. [效果器代码与湿音频的联合嵌入：拓扑与参数如何被一起检索](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-141-21489336a9/)

> 英文题目：*[PEACE: Joint Embeddings of DSP Effects Code and Audio](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-141-21489336a9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_141.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1lnL-vP8gJB1sTZPb-OG42f-AZZiZHRDw&export=download)

👥 **作者与机构**

- David Braun：Princeton University
- Adam Finkelstein：Princeton University

📌 **核心摘要**

**问题与瓶颈：** 输入为 Faust 效果代码与立体声湿音频，期望输出为同一向量空间中可直接比较程序与声音的嵌入，以支持音频到代码与代码到音频双向检索。Faust 是一种面向音频信号处理的功能性领域专用语言，其程序兼有结构拓扑与参数取值。现有文本引导方法依赖“寒冷洞穴中的闪亮混响”这类自然语言，会丢失区分配置的细节；直接回归参数是不适定的，因为重排时不变效果等不同设置可产生不可区分的输出；分类与图生成只输出固定标签或图，而非可比较程序相似度的嵌入；已有音频效果编码器只表征湿信号，不提供程序相似度量。

**核心思路与方法架构：** 与最接近的单模态效果编码器相比，实质增量是保留音频编码器架构并引入孪生语言音频预训练 (Siamese Language-Audio Pretraining, SLAP) 的非对比目标，同时对齐代码与音频，并提供源码 Transformer 与编译器中间表示图网络两种互补编码。沿一条样本看，10 秒 48 kHz 立体声湿音频 (2 通道 × 480000 采样点) 经音频效果表征编码器 (AFx-Rep) 得到 1024 维音频隐变量，Faust 源码经微调文本到文本转换 Transformer (T5) 或盒图神经网络 (BoxGraph) 得到 512 维代码隐变量，双方再经投影头得到 768 维归一化表示。训练以在线分支预测与动量目标分支投影之间的余弦距离为目标，包含两项模态间损失与两项模态内损失，本文不做跨模态融合；推理检索则用预测输出之间的余弦相似度，而非投影输出。BoxGraph 在训练以 10% 概率掩码参数值，推理可掩码全部参数以仅编码效果选择与顺序。

**关键实验与核心代价：** 在 1,831 个候选的房间脉冲响应 (Room Impulse Response, RIR) 失配检索中，端到端 PEACE scratch BoxGraph 的预测输出 R@10 为 54.1%，高于预训练 AFx-Rep 的 28.3%，也高于 Fx-Encoder++ 的 11.6% 与 LAION-CLAP 的 10.7%。在同一 RIR 评测上，冻结 AFx-Rep 结合 BoxGraph 的 R@10 从编码隐变量的 28.7% 变为预测输出的 38.8%，表明跨模态对齐改善了冻结音频表示。在 420 个有序效果对、参数全掩码的拓扑检索中，AFx-Rep scratch 结合 BoxGraph 的精确 R@1 为 17.7%，高于结合 T5 的 12.7%，而最强监督分类器 scratch 的精确 R@1 为 21.7%，检索仍落后于监督上限。本工作无人工主观听测，仅用召回率与排序等客观检索指标。代价方面，T5 结合从零训练音频编码器约需 11.5 小时，BoxGraph 结合对应设置约需 8.5 小时，均在 4 张 Nvidia L40 上测得；链长超过训练分布后检索下降，T5 下降较缓而 BoxGraph 下降更明显。

**适用边界与深读导览：** 结论成立前提是 1-3 级串联效果链、离线整段检索与 Faust 效果库内分布，随机预设、随机配对与非全干源音频带来的仿真差距尚未消除，失配验证仅覆盖混响而未覆盖通用商业插件。论文提供代码库、模型权重与交互式嵌入探索工具，可对照拓扑检索与参数可见检索的现象差异，不宜据此推断听感偏好。下文值得核查的是参数可见与全掩码如何分离拓扑理解与参数理解，以及预测输出为何一致优于编码隐变量。

🔗 **开源资源**

- 论文所列链接：<https://github.com/DBraun/PEACE> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 16. [预测未来以实现低延迟在线节拍与下拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-187-bab64117e4/)

> 英文题目：*[Beat This\! Live - Online Beat and Downbeat Tracking by Predicting the Future](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-187-bab64117e4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)；[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_187.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1QYXjRNCLvZsJm4DodpZAivsVIgiGnEbQ&export=download)

👥 **作者与机构**

- Bánk Juhász：Institute of Computational Perception, Johannes Kepler University Linz, Austria
- Gerhard Widmer：Institute of Computational Perception, Johannes Kepler University Linz, Austria；LIT AI Lab, Linz Institute of Technology, Austria
- Jan Schlüter：Institute of Computational Perception, Johannes Kepler University Linz, Austria

📌 **核心摘要**

**问题与瓶颈：** 拍点（beat，指音乐规则脉冲的时间位置）与下拍（downbeat，指小节首拍，指示节拍结构）任务输入为音乐音频，输出为离散时间点序列。现有高精度系统多为离线结构，依赖整曲上下文与双向序列建模，在直播音频流中无法获得未来帧。即使改为因果（causal，指推理仅用当前及过去帧）仍不够，离线常用的 7 帧局部极大值峰值拾取需要前瞻，逐帧立即判决会因宽钟形概率峰过早触发或漏检。人类可感知约 50 ms 音频延迟，实时系统须把特征、推理与后处理延迟一并压低。

**核心思路与方法架构：** 本文保留离线 Beat This! 的旋转 Transformer 主干与拍点和下拍双头输出，仅把时间维算子全部因果化并引入前瞻预测。22.05 kHz 音频经中心化短时傅里叶变换（1024 点窗，隐含约 23 ms 前瞻）得到 T × 128 谱图，再经因果卷积主干、频率方向不变而时间方向改为因果自注意力的部分 Transformer 及 6 个因果 Transformer 块处理，轻量变体维度为 128，大变体为 512，输出 T × 2 概率。训练时把真值标签整体前移 s 帧，迫使模型提前预判，如图 1 第 11 帧即输出对第 14 帧的估计。推理采用滑动窗口注意力（sliding-window attention，仅关注前 W 帧，使每帧计算量恒定），批量归一化在推理侧替换为固定逐帧线性变换以保持因果，下拍以窗内对数几率高于阈值且受拍点门控发射。

**关键实验与核心代价：** 在 GTZAN、±70 ms 容差且忽略每首前 5 s 的 F1 口径下，拍点 F1 从 BeatNet+ 的 80.6 变为 Beat This! Live Large 的 86.7，下拍 F1 从 56.5 变为 74.1。即使 -17 ms 负延迟的 Beat This! Live Zero 在拍点与下拍上仍为 85.9 与 72.2，高于 BeatNet+。验证集上 1 帧偏移加 1 帧前瞻拍点为 84.5 而下拍为 76.5，高于无偏移的 83.1 与 75.8。代价是 5 帧偏移加 5 帧前瞻回落到 82.4 与 73.8，低于无偏移基线，构成明确负结果。单线程 CPU 实测实时率因子（Real-Time Factor，RTF，指总处理时间除以音频总时长，越低越好 ↓）为 0.05 至 0.08，原文结论为 10 至 20 倍快于实时。

**适用边界与深读导览：** 结论成立前提是沿用 Beat This! 的 15 个数据集共 4556 首训练池与 GTZAN 留出测试集划分及 mir_eval 容差口径，且谱图沿用已发布中心化版本而未重算因果谱图。未覆盖场景包括真正逐帧低开销部署，作者明确说明卷积与 Transformer 中间表示缓存复用仍需工程实现。评测用 F1 与连续性指标 CMLt 和 AMLt（越高越好 ↑），未做主观听测。建议深读时紧扣因果梯度验证、滑动窗口与偏移前瞻的联合权衡，以及阈值与冷却约束如何把宽峰判决推向峰顶。

🔗 **开源资源**

- 论文所列链接：<https://github.com/CPJKU/beat_this_live> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 17. [实时伴奏为何不能偷看未来：无教师强制的序列级对抗做法](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-192-747f330eeb/)

> 英文题目：*[LiveBand: Live Accompaniment Generation in the Audio Domain](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-192-747f330eeb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [生成对抗网络](/audio-research-portal/papers/?concept=method.gan)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.4/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_192.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=15Edlv8VRM48d-A4JiFFi6jqMa5NHQbhd&export=download)

👥 **作者与机构**

- Marco Pasini：Queen Mary University of London, UK
- Javier Nistal：Sony Computer Science Laboratories, Paris, France
- Mathias R. Bjare：Johannes Kepler University, Linz, Austria
- Stefan Lattner：Sony Computer Science Laboratories, Paris, France
- György Fazekas：Queen Mary University of London, UK

📌 **核心摘要**

**问题与瓶颈：** 实时伴奏生成以现场混音为输入，以未来伴奏音频为输出，要求在严格因果与低延迟下逐帧生成并即时播放。输入为 44.1 kHz 立体声波形，经因果音频自编码器压缩为约 10 Hz、128 维连续隐序列，输出同样在该隐空间预测后再解码为音频。现有离线伴奏与基于离散词元下一帧预测的流式路线在训练时喂入真实历史而在推理时依赖自身历史，形成暴露偏差，早期微小节拍错位会被放大为整体失同步。帧级目标还会刚性惩罚本应容忍的 anticipatory 微小提前与即时再对齐，因此无前视时混音依从性难以维持。

**核心思路与方法架构：** 与最接近的流式基线 StreamMusicGen 相比，LiveBand 保留因果 Transformer 主干，但将下一词元预测与教师强制整体替换为条件序列级对抗监督，并仅以因果混音加独立高斯噪声驱动每一步。沿单条样本看，1 s 的 44.1 kHz 立体声约对应 10 帧 128 维混音隐向量，每帧拼接 32 维独立噪声后映射至 1024 维，送入 12 块 8 头因果自注意力与 SwiGLU 前馈堆叠。隐藏状态经乐器类别条件自适应层归一化后投影回 128 维隐空间，得到 t + 1 + δ 时刻的伴奏帧，其中 δ 为帧数 anticipatory，τ = δ / flat 为秒数，主模型 τ 约为 0.093 s。训练时在因果掩码下一次并行前向生成全长 128 帧约 12 s 序列，推理时随新混音到达以滚动注意力状态逐帧自回归生成，两者输入同为噪声与因果混音而不回喂真实目标。判别器为仅训练时使用的非因果一维卷积网络，拼接全长混音与伴奏后输出单个标量对数几率，冻结的自编码器不更新，生成器与判别器各约 150 M 参数共同优化。该设计使训练与推理分布按构造匹配，序列级评分容忍局部时偏而保持整体真实与连贯，直击漂移根因。

**关键实验与核心代价：** 在 Slakh2100 测试集前 10 s 子组上，Fréchet Audio Distance（FAD，音频距离，越低越好 ↓）之 FADvgg 指标下 LiveBand τ = 0.1 为 1.39，低于 SMG τ = 0 的 2.81。同一子组上节拍对齐 F1（BAF1，越高越好 ↑）指标下 LiveBand τ = 0.1 为 0.64，高于 SMG τ = 0 的 0.30。同一子组上混音依从 COCOLA 全量（COCfull，越高越好 ↑）指标下 LiveBand τ = 0.1 为 65.11，高于 SMG τ = 0 的 59.74。即使强 anticipatory 下 LiveBand τ = 1 s 的 COCfull 为 64.30，仍高于同步设置的 SMG τ = 0 的 59.74。漂移方面 SMG 的 ΔFADvgg 为 +1.37 恶化，而 LiveBand τ = 0.1 为 -0.08 改善。人工主观听测采用 5 点 Likert 量表共 19 个完成会话，LiveBand 在质量 2.6 对 1.9 与依从 3.4 对 2.2 上均高于 SMG，pHolm < 0.006，且与客观趋势一致。代价上编译后单步均值 43.6 ms、中位 29.8 ms、实时率 2.1×，在 92.88 ms 帧预算内实时可行，但 FADvgg 1.39 与真实值 1.22 仍有差距。自适应梯度惩罚以固定优势 1.0 达到与最优手工权重相当而无需搜参。

**适用边界与深读导览：** 结论成立前提为 Slakh2100 多乐器合成混音、20 s 流式评测与 τ 为 0 s 至 1 s 的因果运行，以及单张 RTX 3090 上的延迟实测。未覆盖更长即兴、真实乐手互动、非合成录音泛化与双向上限之外的绝对音质上限，内部 20k 数据变体仍只在 Slakh 测试集上评测。演示页可对照试听伴奏与混音的贴合与时值稳定性，但论文未提供超出表格与听测数值的听感结论。值得深读的线索是独立噪声驱动如何按构造消除训练推理错位，序列级判别如何在容忍局部 anticipatory 误差的同时守住整体连贯，以及 anticipatory 时长与可计算预算之间的权衡。

🔗 **开源资源**

- 论文所列链接：<https://sonycslparis.github.io/liveband-companion> → <https://sonycslparis.github.io/liveband-companion/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 18. [带奏法标注的小提琴语言模型如何从合成数据走向真实录音](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-230-04c6f5fbc8/)

> 英文题目：*[VioLM: A Neural Language Model for Violin Synthesis with Articulation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-230-04c6f5fbc8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_230.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1dP22GJ5NngQL-Et1cfm-Orn8VBW3A-A1&export=download)

👥 **作者与机构**

- Sunan Zou：School of Computer Science, Peking University, Beijing, China
- Zhe Zhang：National Institute of Informatics, Tokyo, Japan
- Yigitcan Özer：National Institute of Informatics, Tokyo, Japan
- Guojie Luo：School of Computer Science, Peking University, Beijing, China
- Junichi Yamagishi：National Institute of Informatics, Tokyo, Japan

📌 **核心摘要**

**问题与瓶颈：** 音乐演奏合成指从乐谱生成富有表现力的乐器音频，本文输入为带演奏法标注的 MIDI 乐谱，输出为小提琴波形。小提琴主要依靠运弓这一非线性物理过程发声，触弦点、弓压与弓速等连续参数交织出连奏、分离弓、跳弓、拨弦与泛音等音色差异很大的演奏法，拨弦更切换为完全不同的激励机制。现有神经网络演奏合成多面向钢琴与吉他等数据较充足的乐器，缺乏与真实演奏分布匹配的大规模成对乐谱音频数据，也未对小提琴多演奏法做显式建模。即使以弯音显式处理揉弦的 ViolinDiff 仍未解决音符级演奏法控制，而小提琴偏单声部的稀疏音符序列又使从零训练的自回归语言模型难以学到有效依赖，容易训练崩溃。

**核心思路与方法架构：** 与最接近的钢琴 MIDI-VALLE 基线相比，VioLM 保留基于 VALL-E 的自回归与非自回归双解码器结构，增量在于统一演奏法标记输入与合成数据加两阶段跨乐器迁移。沿一条样本追踪，单声道 32 kHz 波形以 50 Hz 帧率经微调后的 EnCodec 编码为每步 4 级码本索引序列，码本大小为 2048，解码器再将索引还原为波形。对应 MIDI 音符经 OctupleMIDI 扩展方法切分为单音符标记，每个标记拼接音高、力度、时长、音符间隔、位置、小节与演奏法 7 组特征，总维度 K 为 2497，其中演奏法字段采用多热编码以兼容跳弓加泛音等叠加情形，不同插件的键切换或控制变化信号被映射到同一编码且后继音符继承当前演奏法。自回归解码器以 MIDI 标记加短参考小提琴录音的音频提示为历史条件逐步预测第一级码本序列，非自回归解码器再结合音频提示与自回归输出并行生成其余 3 级序列，两解码器均为 12 层注意力层、16 个注意力头与 1024 维隐藏层。训练上先在 ATEPP 钢琴数据预训练钢琴模型，再在 450 小时 Capriccio 合成小提琴数据上全参数中间训练，混合 EnCodec 在约 60 小时平衡子集上微调后全程冻结，第二阶段仅在约 60 小时真实 MUSC 录音上以秩为 8、缩放系数为 16 的 LoRA 更新子集参数，钢琴另设专用演奏法标记以示区分。

**关键实验与核心代价：** 在 24 个短于 12 秒的乐句上评测，16 个取自 MUSC 测试划分，8 个取自 MusOpen 的两首巴赫作品域外选段，客观指标为弗雷歇音频距离（Fréchet Audio Distance, FAD ↓）、频谱失真与色度失真，主观为人工 MUSHRA 听测，未使用神经代理指标。在 FAD 上，完整两阶段演奏法模型 ATF 为 380.6，低于无演奏法对照 NATF 的 411.6。在 MUSHRA 平均分上，ATF 为 69.9，NATF 为 70.2，同处 60 - 80 的 Good 区间。在同一主观设置下，AT 为 58.3，低于 ATF 的 69.9。在同一主观设置下，外部基线 ViolinDiff 为 57.4，低于 NATF 的 70.2。论文报告微调使 FAD 较其中间训练对照降低约 41%，MUSHRA 平均提升约 12 分，免费虚拟乐器基线为 38.0，低锚点为 4.7。在突出使用拨弦的帕格尼尼随想曲第 24 号单题中，AT 为 79.8，高于 NAT 的 74.4（p = 0.027）。在同一单题中，ATF 为 76.8，高于 NATF 的 62.4（p = 0.093）。代价上中间训练为全参数训练，微调改用 LoRA 以避免在小规模真实数据上过拟合，全部实验在 2 块 80 GB 显存的 Tesla A100 GPU 上完成，原文未披露推理时延与实时因子。

**适用边界与深读导览：** 结论成立依赖速度拟合与规则标注近似合理、混合 EnCodec 冻结提供跨乐器一致映射，以及真实数据微调充分适配，未覆盖双音与和弦显式建模、长时结构连贯性与部署端延迟情形，启发式规则与随机指定拨弦泛音的偏差仍会传入模型。深读可围绕合成到真实的音色鸿沟如何被两阶段分工吸收，以及演奏法增益为何仅在充分适配真实录音后才稳定显现这一互补关系展开对照。

🔗 **开源资源**

- 代码相关资源：<https://github.com/nii-yamagishilab-visitors/VioLM> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://zenodo.org/records/21670078> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 19. [版本识别能否包含音轨识别：统一基准与 Fish 基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-250-fddbb724f1/)

> 英文题目：*[Unified Music Identification for Tracks and Versions](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-250-fddbb724f1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) → [翻唱与曲目识别](/audio-research-portal/papers/?concept=task.cover-song-identification)；[音频指纹](/audio-research-portal/papers/?concept=task.fingerprinting)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 7.8/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_250.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ZSWkAX6COqPwY7-Sq3z6ufjFPWeoSWGj&export=download)

👥 **作者与机构**

- R. Oguz Araz：Music Technology Group, Universitat Pompeu Fabra, Barcelona
- Joan Serrà：Sony AI
- Yuki Mitsufuji：Sony AI；Sony Group Corporation
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona
- Dmitry Bogdanov：Music Technology Group, Universitat Pompeu Fabra, Barcelona

📌 **核心摘要**

**问题与瓶颈：** 音轨识别（track identification，TI）以音频片段为输入，在曲库中找回完全同一录音，版本识别（version identification，VI）则找回同一音乐作品的不同演绎，如翻唱、混音与现场版本。由于每首音轨都是自身最相近的版本，论文追问 VI 能否包含 TI，以在一个系统中同时提供录音级与作品级身份信息。现有分工存在根本缺口：神经 TI 模型多用 1 s 上下文短片段嵌入保留录音声学细节，只针对混响与背景噪声等音频退化做自监督增强，对移调与变速等信号操作脆弱；VI 模型则用 20 s 级长片段嵌入抑制演绎差异，只针对调速与转调训练，对真实采集链中扬声器、房间与麦克风退化缺乏系统性评测。

**核心思路与方法架构：** 与最接近的弱监督基线 CLEWS 相比，实质增量是全监督学习与面向双任务的数据构造，保留恒 Q 变换（Constant-Q transform，CQT）输入与主干架构，仅去掉前端频率步幅并对嵌入做 L2 归一化。沿一条 20 s、16 kHz 单声道训练片段看，系统先切分为固定窗、经 CQT 得到时频表示，再由网络映射为单个向量；训练时以平方欧氏距离计算三元组损失，边际为 0.2，每个批次独立采样 220 个片段团块并挖掘最难负样本，推理时用近似最近邻检索按向量距离排序，不做时域平均或学习聚合。团块构造先用冻结的预训练 CLEWS 对版本对计算片段距离矩阵，以每矩阵第 5 百分位距离为动态阈值，经泛洪填充找高相似盆地并只保留盆地最低点，再按 19 s 重叠跨版本分组为 644 k 个片段团块，从而恢复被阈值丢弃的困难正样本对。模型从零训练，无冻结层，TI 的 10 s 查询被编码为单个向量，论文未说明流式因果约束，评测为离线检索。

**关键实验与核心代价：** 在 Discogs-VI 测试集干净全曲 VI 查询上，以平均精度均值（mean average precision，MAP）在 N = 10 k 处衡量，Fish 为 0.687 ± 0.002，高于 CLEWS 的 0.628 ± 0.002；在操作与退化叠加查询上，Fish 为 0.612 ± 0.002，高于 CLEWS 的 0.523 ± 0.002，方向均为越高越好（↑），显示退化增强带来联合鲁棒性。在同一 Discogs-VI 干净条件下，音轨模型的 VI 能力基本缺失，NMFP 的 MAP@10 k 仅为 0.010 ± 0.000，远低于 Fish 的 0.687 ± 0.002，构成反例。检索约束分析显示，将 Fish 数据库片段统一为 10 s 以消除信息失配后，无边界错位时音轨命中率（hit rate，HR）@1 达 99.9，版本 HR@1 达 100.0，而 2.5 s 上界错位时分别回落至 92.7 与 99.6，说明错位是主要代价来源。主导消融中动态阈值 D2 的 VI 干净 MAP 为 0.611，高于静态阈值 D1 的 0.551，而 D4 上难负样本挖掘达 0.738，高于半难挖掘的 0.686。训练代价为 4 张 NVIDIA L40S 上约 4 天的 FP16 混合精度训练，VI 评测每种查询类型预算为 4 h。

**适用边界与深读导览：** 结论成立前提是 TI 查询有 10 s 音频可用，且数据库切分、跳步与查询时长匹配，短于 10 s 的查询必然面临信息失配，论文未覆盖该失效区；Discogs-VI 中翻唱版本作为难干扰使 TI 更具挑战，等价版本如复制与重制母带会造成真值歧义。20 s 数据库片段利于 VI 但损害 TI，10 s 片段则相反，统一模型需在时长上权衡，论文未提供听感试听页。值得深读的线索是动态阈值与难负样本如何共同决定乐句级团块质量，以及边界错位与信息失配这两个检索约束如何分别限制版本内与跨版本排序。

🔗 **开源资源**

- 论文所列链接：<https://mtg.github.io/discogs-vi-dataset/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 20. [冻结编解码器上可演奏的时变控制插件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-315-95b07cda04/)

> 英文题目：*[CoALa: A Plugin Model for Controlling Audio Latents](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-315-95b07cda04/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_315.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1_KBBXB-BCRMCEB3absgv9NbYWWrPtItT&export=download)

👥 **作者与机构**

- Sarah Nabi：UMR 9912 STMS-IRCAM, Sorbonne Université, CNRS, Paris, France；The University of Tokyo, Japan
- Nabarun Goswami：The University of Tokyo, Japan
- Philippe Esling：UMR 9912 STMS-IRCAM, Sorbonne Université, CNRS, Paris, France
- Geoffroy Peeters：LTCI, Télécom-Paris, Institut Polytechnique de Paris, France
- Frédéric Bevilacqua：UMR 9912 STMS-IRCAM, Sorbonne Université, CNRS, Paris, France
- Tatsuya Harada：The University of Tokyo, Japan；RIKEN, Japan

📌 **核心摘要**

**问题与瓶颈：** 输入为原始波形经预训练神经音频编解码器压缩得到的时间潜轨迹，输出为解耦的时变控制轨迹与重建波形。Music2Latent 将 44.1 kHz 音频压缩为 64 维潜轨迹，时间压缩比为 4096，可流式 RAVE 经后训练分析仅保留 4 维至 16 维有效维度，演示中压缩比为 2048，潜表示高度纠缠而无法直接用作控制。现有路线或绕过潜特征做外部条件，或需大规模标注并重训或微调合成大模型，或依赖重型 Transformer 先验，难以支持小样本个性化控制与低延迟流式演奏。

**核心思路与方法架构：** 与全监督整流流加 LatentDiT 映射的 PLaTune 相比，CoALa 的实质增量是在冻结编解码器之上用变分自编码器 (VAE) 做潜控重组，叠加每路控制一条潜令牌序列与半监督帧级变差对比。波形先经冻结编码器变为潜序列，控制提取器以因果扩张卷积读入该潜序列与 K 路附加令牌，采样得到 K 维目标控制加 D 维剩余因子的联合控制轨迹，轻量因果卷积投影器再将其映射回原潜维度并经冻结解码器合成波形，训练仅更新 0.68M 个插件参数，推理直接编码得到控制量并通过随机交换指定维实现提取、编辑与条件合成。

**关键实验与核心代价：** 在 MedleySolosDB 低层描述符随机交换编辑设置下，以全监督 PLaTune 为最强可比基线，基于 CLAP 嵌入的 Fréchet Audio Distance (FAD ↓) 从 PLaTune 的 0.252 降至仅用 10% 标注训练的 CoALa 的 0.089，数值越低表示感知质量越好。同一数据集高层感知特征提取中，绝对 Pearson 相关 (|Corr| ↑) 的 sharpness 维度上 CoALa 为 0.848，高于 PLaTune 的 0.184，booming 维度上 CoALa 为 0.892，高于 PLaTune 的 0.078，显示基线在该类特征上基本失效。在 MusDB18-HQ 鼓组高层单控编辑中，|Corr| 上 CoALa 为 0.769，高于 PLaTune 的 0.528。代价方面，仅用 10% 标注即达约 0.9 的提取精度，更多标注主要起稳定作用，对比损失约 250k 步收敛而证据下界 (ELBO) 持续优化至 600k 步，Max/MSP 定性观察称无超出编解码器的额外延迟但未给出实测实时因子 (RTF ↓)。

**适用边界与深读导览：** 结论成立前提是单维连续时变控制、可由 librosa 或 AudioCommons 逐帧计算描述符并按经验分位数离散为 Mk 类、Music2Latent 或 4 维 RAVE 潜空间及 10% 标注划分，未覆盖多维复合语义控制、真实用户自定义标注成本与跨风格泛化，有演示页时可对照试听控制响应而不宜据此推断量化听感。深读应紧扣半监督变差空间如何用标注帧构造语义相似的类间变化、以零锚点压住类内无变化维度，以及令牌增广如何在小样本相关属性下实现多时间尺度同时解耦与其重建保真代价。

🔗 **开源资源**

- 代码相关资源：<https://github.com/nabsara/coala> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：MIT

- 论文所列链接：<https://nabsara.github.io/coala/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/acids-ircam/nn_tilde> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/AudioCommons/timbral_models> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/SonyCSLParis/music2latent> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/acids-ircam/platune> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/acids-ircam/RAVE> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 21. [合成预训练加真实微调的多乐器转录开放模型](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-33-37305268ba/)

> 英文题目：*[MuScriptor: An Open Model for Multi-Instrument Music Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-33-37305268ba/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：模型报告

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_33.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1IsvYGrhW30oEfAK1mLQSM7PoqsVkSuRQ&export=download)

👥 **作者与机构**

- Simon Rouard：Kyutai；UMR STMS, IRCAM-CNRS Sorbonne Univ.
- Michael Krause：Mirelo AI
- Axel Roebel：UMR STMS, IRCAM-CNRS Sorbonne Univ.
- Carl-Johann Simon-Gabriel：Mirelo AI
- Alexandre Défossez：Kyutai

📌 **核心摘要**

**问题与瓶颈：** 自动音乐转写需把混音音频转为音符级符号表示，本文输出为类 MIDI 事件序列。多乐器真实录音包含宽广音色、频率重叠与失真等效果器音色，单乐器路线难以直接迁移。既有 MT3 类工作用约 1500 小时合成数据加约 250 小时真实录音训练，在合成测试集上尚可，在真实制作音频上退化，作者将其归因于合成 MIDI 与专业制作之间的域偏移。

**核心思路与方法架构：** 本文保留自回归预测离散音符事件的思路，改用简单的解码器专用 Transformer，不做复杂结构改进，把重心放在数据类型与训练阶段上。沿 5 秒样本看，16 kHz 单声道波形经 nFFT 为 2048、跳长为 160 采样的短时傅里叶变换与 512 通道梅尔滤波得到 100 Hz 谱图，投影到隐维度后与全曲乐器集合查表嵌入拼接为前缀条件，解码器输出映射到 36 组的 MT3 标记。训练用教师强制下标准交叉熵，乐器条件以 0.2 概率独立丢弃以兼容有无条件推理，推理用 argmax 解码并可加无分类器引导。强化学习阶段对同一片段采样多条转写并以三项 F 分数组合打分，做组内标准化优势加权更新。

**关键实验与核心代价：** 在内部 DTest 上，1.3B 模型经 DSynth 加 DReal 训练后相对仅 DSynth 训练作者称提升约 20 个百分点，再经 DRL 强化学习后在 αCFG 为 1 时取得 Onset F1 为 60.4、Frame F1 为 73.3、Offset F1 为 49.0、Drums F1 为 50.2、Multi F1 为 48.2，高于 YourMT3+ 的 32.52、45.54、17.79、41.4、21.9。合成预训练在真实数据极少时作用大，在仅用 1% DReal 时 Offset F1 从 9.9 变为 33.4，在用 100% DReal 时从 41.0 变为 42.3。代价方面，无分类器引导使仅合成模型的 Onset F1 从 26.1 变为 34.5，但强化后模型用 αCFG 为 2 相对 αCFG 为 1 未再提升，可省去第二次前向，60M 小模型仍取得 Frame F1 为 65.7。

**适用边界与深读导览：** 结论成立前提是 5 秒分段、36 组乐器划分与评测前去除同乐器同音高重叠短音的口径，现有标记不支持同音同时并发，合唱类精确起止时间仍困难。深读应核查合成仅作预训练而真实微调不可替代的证据、F 分数奖励强化学习对漏检与误检的各自影响，以及全曲乐器条件对跨段稳定性的约束，外部集部分表格抽取存在列错位，本文仅引用正文明确给出的 Dagstuhl ChoirSet 的 Frame F1 对比。

🔗 **开源资源**

- 论文所列链接：<https://github.com/muscriptor/muscriptor> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 22. [众包敲击如何建成全球节拍基准 GlobalTap](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-452-1ac78a33dc/)

> 英文题目：*[GlobalTap: Globally Diverse Beat Tracking Benchmark via Crowdsourced Tapping](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-452-1ac78a33dc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.0/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_452.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1MbieqyQqaaersxACVLAv-boTgOV517uJ&export=download)

👥 **作者与机构**

- William T. Botticelli-Wells：Cornell University, USA
- Manuel Anglada-Tort：Goldsmiths, University of London, UK
- Elif Celen：Max Planck Institute for Empirical Aesthetics, Germany
- Rena Far：University of Toronto, Canada
- Harin Lee：University of Cambridge, UK
- Peter M. C. Harrison：University of Cambridge, UK
- Nori Jacoby：Cornell University, USA

📌 **核心摘要**

**问题与瓶颈：** 节拍跟踪需从音乐录音估计节拍时刻，支撑速度、节拍与结构分析。现有基准多取自西方流行与舞曲，如 Beat This! 统一训练集含 4 556 首曲目但文化覆盖窄，传统流程依赖熟悉风格的音乐家用专业软件逐首校对，难以扩展到非西方传统。既有语料多依赖一位或少数专家，无法呈现普通听者实际感知的节拍位置与拍层歧义。

**核心思路与方法架构：** 与最接近的 MIREX 式多人敲击基线相比，本文保留多人敲击思想，增量在于可扩展在线管线加正则化共识与无需参考的质量指标。单条约 30 s 流行音乐摘录经浏览器端 REPP 把刺激与敲击录在同一音频流以规避计时抖动，剔除邻近敲击间隔超过试验中位数 3.5 倍缩放中位绝对偏差的敲击后，在 5 ms 网格上以 σ = 80 ms 高斯核做核密度估计，以突出度 ≥ 0.10 倍最大值与最小峰距 150 ms 提峰，再在 48-214 BPM 范围穷举周期与相位最大化密度加覆盖分数，经最小二乘贴合、倍拍补齐与双峰分组三网格比较得到近等时网格。该提取为免训练启发式，在验证语料上调参后冻结并固定用于 GlobalTap，仅 10-25 s 窗用于渲染与打分。

**关键实验与核心代价：** 在 200 个配对验证摘录上，独立听者 7 点量表评分中 Crowd 共识为 4.67，参考标注为 4.68，差值 ∆ = -0.01，95% CI [-0.12, +0.10]，Wilcoxon 符号秩检验 p = .231，配对 Cohen's dz = -0.02，未见总体偏好。同一任务、划分与指标下 Ballroom 子组 n = 80 Crowd 为 5.01，参考为 5.14，p = .007，dz = -0.22，参考略高但效应小。同一 GlobalTap 198 个可评估摘录上以 Crowd 共识为参考、容差 ±70 ms 计，madmom 的 F 为 .897，高于 Beat This! 的 F 为 .841，跟踪器间 F 为 .875，三者相当。换指标后 madmom 的 CMLt 为 .807，高于 Beat This! 的 .636，而 AMLt 为 .956 对 .935，优势主要在拍层与相位选择。收敛性上两个独立 N = 50 组密度相关 r = .814，峰 F 为 .880，终网格 F 为 .918，N = 20 时终网格 F 仍为 .893，而终基准每摘录招募 114-120 人、中位数 117 人，单设置扰动 18-50% 时输出 F 为 .947-1.000。

**适用边界与深读导览：** 结论依赖近等时假设与短摘录，不覆盖大幅 rubato 与复杂节奏组织，200 摘录更适合基准测试而非训练深度模型。面板经 Prolific 招募仍偏西方且按招募地分组，未测量个体文化浸润与熟悉度，源录音不随包分发需自取。深读应聚焦众包与专家系统性分歧何时反映知觉歧义而非标注失败，以及十国面板拍层选择差异与质量指标预测边界的稳健性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/williambotticelli-wells/GlobalTap> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 23. [无数据流式蒸馏如何把离线音乐模型变成可演奏乐器](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-538-71b552e97b/)

> 英文题目：*[Real-Time Interactive Music Generation via Training-Data-Free Streaming Consistency Distillation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-538-71b552e97b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_538.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1XHltoRJFGwFRC-GG129d81rG0NLJ1IX_&export=download)

👥 **作者与机构**

- Baisen Wang：DynamiX；Institute of Information Engineering, Chinese Academy of Sciences
- Chenxi Bao：DynamiX
- Qisong Han：Cardiff University

📌 **核心摘要**

**问题与瓶颈：** 输入为文本提示 p，输出为经变分自编码器解码的长时音乐波形，中间经压缩潜在流组织。主流文本到音乐路线将生成建模为固定条件的一次性离线渲染，如 Stable Audio 与 ACE-Step，需等待完整时长生成后才能播放，演奏中无法在不重启的情况下融入新语义控制或修正轨迹。激进加速还会弱化音色保真、模糊瞬态、扰动节奏，而流式分块的边界小误差会在长 rollout 中累积为可闻断裂与漂移。

**核心思路与方法架构：** 与最接近的固定窗加速基线相比，本文保留 ACE-Step 1.5 XL-Turbo 4B 的 DiT 骨干，增量是将多步预测压缩为沿教师缓存轨迹的单步流式蒸馏，并以免解码的音乐感知目标约束频谱与时间结构。沿单个样本看，30 s 预热后第 k 个预测块在训练时复用教师历史 KV 缓存 c(k-1)T 与新采样高斯噪声，经 N 步常微分方程求解器得到目标潜在块，学生以同一缓存与噪声经 M = 1 步预测同一块，损失综合潜在重建、时间轴实数傅里叶幅度与一阶时间差分三项。推理时学生改用自身缓存与新高斯潜在，经一次解码器预测速度并以后续块生成覆盖当前播放实现连续扩展，语义控制经提示词插值弯曲延续而不重置缓存。教师全冻结，可训练部分为 rank-64 LoRA，适配查询、键、值与输出投影，默认块长 1.0 s，兼顾因果流式与长上下文保持。

**关键实验与核心代价：** 在单张 H200、批量 1、10 条 SongDescriber 提示重复 3 次的延迟协议下，本文 1 步流式的首块潜在延迟 FCL 为 0.086 s，低于 1 步非流式蒸馏学生的 1.148。同一协议下本文实时率 RTF 为 0.009，低于 1 步非流式学生的 0.038。在每条件 279 个文件的完整预热加前 K 块输出上，K = 1 时完整目标的 CLAP 为 0.361，高于纯潜在目标的 0.329。在同一 K = 1 设置下，完整目标的 KLD 为 0.635，低于纯潜在目标的 0.693。在同一设置下，完整目标的 FD 为 294.66，低于纯潜在目标的 304.83。N = 20 双阶段人工主观 MOS 显示本文完整目标的总体质量为 3.92 ± 0.09，高于纯潜在流式的 3.54 ± 0.11。代价是 0.5 s 过短分块连续性最弱，1.0 s 为响应导向默认点而 1.5 s 为质量导向操作点，每块仅一次解码器前向加 VAE 异步解码仍需承担暴露偏差。

**适用边界与深读导览：** 结论成立前提是教师为已 8 步蒸馏的 XL-Turbo、监督来自合成教师历史而非真实音频历史、控制为乐句级语义转向而非音符级确定性编辑，不保证瞬时声学过渡。FCL 排除 VAE 解码与设备缓冲，RTF 包含 VAE 解码，跨更长会话、多样用户与提示词的泛化仍待验证。值得深读的线索是单步加速、有状态分块与结构保持监督三者必须联合设计，块时长直接调节响应速度与边界伪影之间的取舍。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 24. [自回归效果链预测如何学习混音风格表征](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-84-0fdde42d2f/)

> 英文题目：*[StemFX: Learning Mixing Style Representations via Autoregressive FX Chain Prediction on Source-Separated Stems](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-84-0fdde42d2f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) → [音乐混音](/audio-research-portal/papers/?concept=task.music-mixing)；[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_84.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=165xirBnOaIyMPlxEiRugrLvrpWxCng6-&export=download)

👥 **作者与机构**

- Yuan-Chiao Cheng：Independent Researcher
- Jui-Te Wu：Independent Researcher
- Brian Chen：Independent Researcher
- Yen-Tung Yeh：National Taiwan University, Taiwan
- Yu-Hua Chen：National Taiwan University, Taiwan
- Yi-Hsuan Yang：AI-CoRE, National Taiwan University, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 混音风格指混音师在每条分轨上决策的集合，包括电平平衡、空间化，以及音频效果（audio effects，简称 FX）的选择、排序与参数化，输入为 vocals、bass、drums、other 四组立体声分轨，输出为每轨变长有序的效果参数对列表。现有路线存在根本限制，对比编码器需要大批量负样本而增大显存开销，可微混音方法固定每轨效果数量与类型且需要可微实现，ST-ITO 虽可在推理时优化未见链，但在论文实测中每个样本超过 1000 s。数据侧同样受限，MUSDB18 仅 150 首、MedleyDB 约 200 首、MoisesDB 240 首，难以支撑开放词表与变长链学习。

**核心思路与方法架构：** 与最接近的 LLM2Fx-Tools 冻结音频编码器、仅用 LoRA 微调适配器与语言模型的路线不同，STEMFX 的实质增量是把 FX 链预测建模为序列生成问题，并端到端联合训练音频编码器与解码器，使生成目标直接塑造混音表示。沿一条样本追踪，44.1 kHz 8 通道波形的 10 s 片段先转为对数梅尔谱，再按 20 个梅尔 bins、10 bins 重叠切分子带，各子带经独立 2 层 CNN 处理，并由 64 维手工混音特征生成的缩放与偏置做特征线性调制（Feature-wise Linear Modulation，简称 FiLM）调节，拼接后经注意力池化得到 512 维嵌入。原始与增强分轨分别经共享编码器与投影头得到调节向量 m1 与 m2，6 层 Transformer 解码器经交叉注意力查询风格差异，在训练时用教师强制与交叉熵损失预测 358 词表中的词干、效果名、参数名与 101 档量化值，推理时用贪心解码单遍生成完整链并解析执行，编码器与解码器在训练阶段均参与更新。

**关键实验与核心代价：** 在 MUSDB18 构建的混音风格检索中，候选池 N 为 500，查询与候选共享同一 FX 链但音乐内容不同，以嵌入间余弦相似度检索，8 个效果时 Top-1 准确率上 STEMFX 为 86.8%，高于 AFx-Rep 的 68.4%，平均倒数排名（Mean Reciprocal Rank，简称 MRR，越高越好 ↑）上 STEMFX 为 0.903，高于 AFx-Rep 的 0.754。在同一检索设置 Top-1 上，STEMFX 为 86.8%，高于 Fx-Encoder++ 的 38.0%，在同一设置 MRR 上，STEMFX 为 0.903，高于 Fx-Encoder++ 的 0.459。在配对风格迁移中，合成集多分辨率短时傅里叶变换损失（multi-resolution STFT loss，简称 MRSTFT，越低越好 ↓）上 STEMFX 为 2.35，低于固定链对照 STEMFX forced 的 3.12，且单样本耗时 0.24 s，远低于两路迭代优化的 1033 s 与 1717 s。在真实专业混音集上，20 名有制作经验听众的 MUSHRA 相似度评分（0 至 100 分，越高越好 ↑）上 STEMFX 为 60.6，高于 FX 归一化低锚点的 54.9，合成集因随机 8 效果堆叠不自然未做听测。主导收益来自可变结构生成与数据规模，消融显示去掉 FiLM 后 8 效果 Top-1 从 86.8% 变为 74.4%，训练量从 10% 子集增至 100% 的约 105K 首时 Top-1 从 58.6% 变为 86.8%，代价是约 56 GPU 小时的单卡训练与固定链方法在真实集听感均低于低锚点。

**适用边界与深读导览：** 结论仅在四分轨伪分轨、MultiAFx 内 85 种效果、MUSDB18 未见训练的评测对与 pedalboard 域外效果条件下成立，对训练集外新效果需重训，对更细专业分轨分解、分离伪影传播与跨曲混合导致调性速度不协和的影响均未量化，随机链与流派相关结构化处理的差距仍开放，演示页提供了非配对迁移示例可对照试听固定链常误加失真或调制的现象。值得深读的是同一架构同数据下自回归预测对比对比学习的增益来源、逐分轨输入对比立体声混合的贡献，以及自由生成选择效果子集对比固定链优化参数的权衡，外部基线因训练数据与增广不同不能仅归因于目标函数差异。

🔗 **开源资源**

- 论文所列链接：<https://github.com/barry-mir/stemfx> — 链接可访问（HTTP 200）

- 论文所列链接：<https://barry-mir.github.io/stemfx-demo/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/barry-mir/multiafx> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 25. [把大语言模型改成 MIDI 乐手：词表扩张、两阶段训练与真实共创验证](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-182-880033d931/)

> 英文题目：*[MIDI-LLM: Improving Text-to-MIDI Music Generation via Adapting Large Language Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-182-880033d931/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_182.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1oJk5KAd_NyM_72CnQK-w7H0oEElv_OvF&export=download)

👥 **作者与机构**

- Shih-Lun Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Dave Carlton：机构信息未能从会议 PDF 纯文本可靠映射
- Ryan Miyakawa：机构信息未能从会议 PDF 纯文本可靠映射
- Yoon Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Chris Donahue：机构信息未能从会议 PDF 纯文本可靠映射
- Cheng-Zhi Anna Huang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 文本到 MIDI 生成的输入是包含风格、情绪、调性、和弦与配器等属性的自由文本，输出是多轨 MIDI 音符的可编辑符号序列。与之对照的音频生成虽拟真度高，但波形难以精确编辑与复用。已有符号模型多用定制架构并缺乏有效的自由文本控制，且每种架构需单独做推理加速。根本困难在于文本中的音乐语义与 MIDI 的离散时间结构分属不同模态，直接从零训练难以同时获得语言理解与音乐语法。

**核心思路与方法架构：** 与最接近基线 Text2midi 的冻结 T5 编码器加从零训练 REMI 解码器不同，MIDI-LLM 增量为扩展 Llama 3.2（1B）的词嵌入与输出头以直读 Anticipatory Music Transformer 的 MIDI 词元，并保留整体参数结构以复用 LLM 推理生态。沿一条样本看，JSON 文本控制串如任务模式、调性、流派与 1–7 级乐理标签先作指令前缀，Click 轨作预期控制，待生成的旋律与和弦音符各以 onset 时间、duration 与乐器加音高三词元表示，序列长度 2048 约对应 30 秒，模型以标准下一词元预测统一建模文本与 MIDI。新增 55K 音乐词使总词表为 183K，模型总量为 1.5B，新增嵌入随机初始化后全量训练而不冻结，推理为离线整段生成与片段补全，未声称流式或严格因果。

**关键实验与核心代价：** 在 MidiCaps 加 LMD 的 896 样本交集上，FAD ↓（Fréchet Audio Distance，越低越好）为 Text2midi 0.818，MIDI-LLM bf16 0.173，后者低于前者。在同一任务与划分上，CLAP ↑（对比语言音频预训练余弦相似度，越高越好）为 Text2midi 0.187，MIDI-LLM bf16 0.221，后者高于前者。在同一 2K 序列长度与 L40S GPU 条件下，RTF ↑（原文标注越高越快）bsz=1 时为 Text2midi 0.56，MIDI-LLM bf16 3.33，后者高于前者。在同一条件下 bsz=4 时为 Text2midi 1.06，MIDI-LLM bf16 11.48，后者高于前者。作者将速度差异概括为 7–13×，将 fp8 概括为约 20% 额外加速与约 50% 显存节省伴随适度质量影响，此为包含架构、vLLM 生态与量化的联合差异而非单一因素的对照隔离。在 TheoryTab 导谱下游上，验证 NLL ↓ 为无预训练 0.543，MIDI-LLM 0.423，前者高于后者。在野共创中 From Scratch 下 MIDI-LLM 接受率 13.0%，高于两个基线的 7–8%，分母为各模型在该任务的生成数。客观指标均为合成音频代理，未设人工 MOS，行为证据为接受率。

**适用边界与深读导览：** 结论成立前提是英文文本标签加西方流行主导的 TheoryTab 三轨导谱与 Lakh 多轨分布，未覆盖长曲结构、复杂配器与统一符号加音频生产管线。有在线演示页可对照试听现象与基线差异，不虚构听感。深读应重点核查文本预训练与独立 MIDI 预训练何以协同改善质量与控制，以及 CFG 尺度在补全中如何打破 MIDI 上下文刚性并付出质量代价。

🔗 **开源资源**

- 论文所列链接：<https://github.com/slSeanWU/MIDI-LLM> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/slseanwu/MIDI-LLM_Llama-3.2-1B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://midi-llm-demo.vercel.app> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 26. [用自动转写的歌词帮助音乐流派分类](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-261-6be24e7c0e/)

> 英文题目：*[Music Genre Classification Using Audio and Automatically Transcribed Lyrics](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-261-6be24e7c0e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.2/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 7.0/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_261.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1uerHuVYbjEmme8uyUQiu3_QQa46PiRwa&export=download)

👥 **作者与机构**

- Jun-You Wang：National Taiwan Normal University, Taiwan
- Hsuan Yu Chen：National Taiwan Normal University, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 音乐流派分类的输入为音乐音频，输出为预定义流派标签，需要同时利用声学特征与歌词语义。音频提供听感层面的音色与节奏特征，歌词通过自然语言承载主题、情感与叙事。以往音频加歌词标注的多模态系统采用早期或晚期融合，相对单模态有明显增益，但训练与推理都要求成对的音频与歌词标注，实际中歌词常缺失。从信息角度看两者并非独立，歌词被演唱在音频中，可经歌词自动转写恢复，但转写通常不完美，且输入可能是多语言甚至语码转换，歌手还会为风格或流畅度改动或省略歌词，使理想转写难以实现。

**核心思路与方法架构：** 与同音频嵌入的单模态基线相比，本文的实质增量是保留冻结的 MusicFM 音频分支，新增一条由自动转写得到的文本分支，再做拼接融合，推理时仍只需音频。沿一条样本看，一首整曲或 30 秒片段先经 HT-Demucs 分离出人声干声，再经 Whisper-large 先做语言识别再按识别语言转写，得到文本后由 Gemini-embedding-001 编码为文本嵌入；另一路将原始混音送入冻结的 MusicFM-MSD 逐帧提取后平均池化为片段级音频嵌入。两路嵌入拼接后送入两层多层感知机，隐藏层尺寸为 128，层间含丢弃层与 ReLU，最终输出流派预测，整个系统中仅该多层感知机可训练，其余模块冻结。这一设计直击成对歌词缺失的根因，用不完美但仍含语义的转写补足音频分支。

**关键实验与核心代价：** 在 Music4All 数据集上，MusicFM + Gemini 方案准确率 0.577 ± 0.012 高于 MusicFM 基线 0.561 ± 0.018，ROC-AUC 上 0.910 ± 0.003 高于 0.898 ± 0.006，PR-AUC 上 0.625 ± 0.009 高于 0.608 ± 0.007，原文报告三项提升为 1.2% 至 1.7% 且 p < 0.05。使用正确歌词的上限系统准确率 0.585 ± 0.008 高于转写方案，PR-AUC 0.647 ± 0.006 高于 0.625 ± 0.009，差距为原文报告的准确率与 ROC-AUC 0.8% 和 PR-AUC 2.2%，说明更好转写仍有空间，但若把上限权重直接用于 Whisper 转写推理，准确率跌至 0.534 ± 0.012，PR-AUC 跌至 0.595 ± 0.007，相对上限退化超过 5 个百分点，而 ROC-AUC 为 0.897 ± 0.003，相对上限仅降约 2.1 个百分点。在剔除 Classical、Electronic、Instrumental、Experimental 等可能非人声类别后，ISMIR 2004 子集上方案 PR-AUC 0.917 ± 0.004 高于基线 0.873 ± 0.003，原文报告提升达 4.4 个百分点，而同子集 30 秒截断版 PR-AUC 仅提升 0.6 个百分点。代价是推理需额外运行分离、大模型转写与嵌入接口，开源的 Qwen3-Embedding-0.6B 替代仍高于基线但低于 Gemini，Whisper 总体词错率 42.6% 下个例分化明显，延迟与吞吐原文未实测。

**适用边界与深读导览：** 结论成立前提是输入含可懂人声、转写语言在多语言模型覆盖内、输入为整曲或较长上下文且为闭集流派分类，不适用于纯器乐、开放集流派与逐语言效果断言，本文亦未做人工听感评测，分类任务以准确率与曲线下面积为准。深读时值得重点核查非人声类别剔除前后与 30 秒对比整曲两组对照如何共同解释增益来源，以及词错率分布与上限失配退化所揭示的训练与推理转写噪声不一致问题，FMA-medium 上 ROC-AUC 落后既往最优的反例也需一并核对。

🔗 **开源资源**

- 代码相关资源：<https://github.com/york135/ALT_for_MGC> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；含权重文件（.pt）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 27. [节拍自适应的说唱合成如何兼顾歌词与律动](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-267-b623df28c9/)

> 英文题目：*[BARS: Beat-Adaptive Rap Synthesis via Flow Matching](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-267-b623df28c9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)；[语音编辑](/audio-research-portal/papers/?concept=task.speech-editing)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.3/10 | 技术严谨 7.2/10 | 实验充分 6.9/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_267.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1l5aysJp6ORrQd8rnDnniElGe5PDS4TvT&export=download)

👥 **作者与机构**

- Taemin Cho：BandLab Technologies, Singapore
- Hector Martel：BandLab Technologies, Singapore
- Enyan Koh：BandLab Technologies, Singapore

📌 **核心摘要**

**问题与瓶颈：** 说唱生成需要把歌词音节精准落入伴奏限定的节拍窗口，同时保持语义完整，时间同步与语义保真构成双重约束。旋律化歌唱合成依赖预设音高与时长模板，难以刻画说唱中音高无关、不规则节奏、重音与切分形成的 Flow。最接近的伴奏条件化方案 Freestyler 采用自回归逐帧解码，解码速度慢，且说唱速度与输出时长完全由节拍轨道决定。节拍过短时提前截断，过长时过度拉长，缺乏独立于节拍的速度控制，难以作为可编辑的创作工具。

**核心思路与方法架构：** 与 Freestyler 相比，本文的实质增量是改用非自回归流匹配（Flow Matching，用于学习从高斯噪声到说唱潜变量的向量场），保留节拍、歌词与音色三条件，取消显式时长预测与音素级对齐。单条样本先经共享音频变分自编码器（VAE）编码节拍、3 秒参考语音与真实说唱为潜序列，歌词经预训练 ByT5-base 字节级编码器编码，再经可联合训练的轻量 Transformer 适配器映射到音频兼容空间。节拍潜变量降维后与加噪说唱潜变量沿通道拼接，并在序列前拼接参考潜变量与时间步嵌入构成 Transformer 输入，每个块依次做双向自注意力、跨注意力与前馈，自注意力对条件段与音频段分别从 0 重置旋转位置编码（RoPE）序号，跨注意力仅以音频潜变量为查询，以歌词表示为键值，并引入非对称缩放 RoPE（A-RoPE）对音频查询用标准 RoPE，对歌词键用缩放位置拉伸到音频时间轴以抑制跳词与重复。训练仅在随机 span 掩码区计算流匹配损失，推理时输出长度直接取节拍长度，用欧拉法 25 步积分并配合无分类器引导，音频 VAE 明确不微调，ByT5 本体是否冻结未明确说明，原文未披露采样率与潜变量维度。

**关键实验与核心代价：** 在匹配的 lyric-beat 对上，以词错率（WER，越低越好 ↓）衡量，本文完整配置 ByT5 + Adapter + A-RoPE 为 5.1%，低于最强可比基线 SpeechT5 + Adapter + A-RoPE 的 5.6%，并与真实录音 GT 的 5.1% 持平。在同一匹配划分上，去掉适配器与 A-RoPE 的 ByT5 配置 WER 为 37.7%，完整配置显著低于该退化配置。在随机错配 lyric-beat 的变速评估中最慢分箱 -2σ 上，有 A-RoPE 配置 WER 为 20.5%，低于无 A-RoPE 配置的 33.6%。在同一错配评估的主观听测中，节奏流畅度平均意见分（MOS-F，越高越好 ↑）方面有 A-RoPE 配置为 3.51，高于无 A-RoPE 配置的 3.34，Welch t 检验 p = 0.01。在推理代价上，单张 NVIDIA RTX 4090 GPU 上实时率（RTF，越低越好 ↓）为 0.027，10 秒音频用 0.27 秒完成，含 VAE 编解码与文本编码，原文未说明推理批量。

**适用边界与深读导览：** 结论目前仅在约 1,500 小时英语说唱上成立，训练按 90 / 5 / 5 划分且说唱者不重叠，训练样本截断至 60 秒，超过该时长的推理未经评估，且因 Freestyler 权重未公开而无法直接定量对比。主观听测仅在双方 WER 低于 5% 的样本中选取，存在过滤偏差，非 ASCII 语言的字节字符比可能改变长度关系而未系统评估。深读时可紧扣适配器提供的跨模态接地与 A-RoPE 提供的位置先验如何在强节拍条件下分工，以及变速时删除与插入误差为何呈现反向变化。

🔗 **开源资源**

- 论文所列链接：<https://bars-ismir2026.github.io/bars> → <https://bars-ismir2026.github.io/bars/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/google/byt5-base> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 28. [好层在哪里：音乐基础模型逐层内禀几何与选层代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-270-a0066eeea5/)

> 英文题目：*[What Makes a Good Layer? Assessing the Layer-Wise Intrinsic Properties of Music Foundation Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-270-a0066eeea5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_270.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1uXWQ_cTwBt6YWs9HlkxPO8Si47vJ5woo&export=download)

👥 **作者与机构**

- Angelos-Nikolaos Kanatas：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Yuexuan Kong：Deezer Research, Paris, France；Nantes Université, École Centrale Nantes, CNRS, LS2N, UMR 6004, F-44000 Nantes, France
- Pablo Alonso-Jiménez：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Dmitry Bogdanov：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

📌 **核心摘要**

**问题与瓶颈：** 音乐基础模型常被冻结为音频特征提取器，从哪一深度抽取表示再训练轻量探针仍靠启发式，常用固定末层、中层或全层可训练融合。探针分数只说明任务信息能否被解码，不刻画流形随深度的组织与变换响应，且受读出设计、艺术家重叠混杂与感知标注一致性上限影响。因此论文把好层操作定义为在固定探针与评测协议下迁移效用高的层，而非通用质量，目标是找到无标签逐层质量信号以替代穷举扫描。

**核心思路与方法架构：** 与穷举逐层扫描或可训练全层融合相比，增量在于骨干冻结与浅层探针不变，把选层改为按无标签内在属性排序，只训练少量候选探针或只融合排序靠前的层。冻结模型第 l 层输出帧序列，编码器模型对时间做平均池化得到单向量，自回归解码器在因果注意力下取末词元隐状态代表全序列，跨 10 000 个 MTG-Jamendo 15 秒片段堆叠为表示矩阵用于序列级几何量，保留完整序列用于帧级曲率。几何侧计算内在维度、有效秩、各向异性与时间曲率，变换侧在受控增强下计算判别秩与不变性，再为调性单独训练线性头测移调等变性，骨干始终冻结，只有探针头更新，均为离线整段抽取。

**关键实验与核心代价：** 在 12 个模型与 15 个下游任务的逐层 Spearman 相关中，内在维度为最一致的非调性代理，总体平均 ρ¯ = 0.76。曲率与节拍跟踪呈负相关，掩码模型节拍与下拍分别 ρ¯ = -0.69 与 ρ¯ = -0.76，自回归模型分别 ρ¯ = -0.68 与 ρ¯ = -0.67，且在每个模型内为负，负号表示轨迹越直性能越高；消融上判别秩与内在维度逐元相乘得到最强语义代理 ρ¯ = 0.78，而有效秩较弱且依赖范式、各向异性符号不一致。调性侧只有音高移调等变性保持一致正相关，总体 ρ¯ = 0.80，音高分类 ρ¯ = 0.87，调式估计 ρ¯ = 0.83，和弦根音与三和弦分别 ρ¯ = 0.59 与 ρ¯ = 0.63。作为冻结诊断式评测，本文不更新骨干，全部代价仅为一次性离线抽取表示后计算无标签几何量，并为每个候选层训练一个 512 单元单隐层 MLP 探针，选定中间层后深层可在推理时剪枝。按最佳代理取前 3 层平均距 Oracle / 理论上限差距为 0.4 pp 并在 58% 的模型任务对上达到最优单层，代理引导平均融合进一步降至 0.3 pp 并在 41% 上超过最优单层；低资源下训练样本少于 1 000 个片段时全部可训练融合基线平均差距至少 5.6 pp，GTZAN 流派 442 个训练片段上平均落后最优单层至少 10 pp，而代理法约用 4–16 倍更少的探针评估。

**适用边界与深读导览：** 结论成立依赖同一模型内逐层排序与固定探针协议，不支持跨异构架构直接比原始度量值，有效秩与隐维度跨全部模型 ρc = 0.82，但与最优层下游质量 ρc = 0.02。PTE 自身仍需在 10 000 个片段上以 11 种非零移调训练线性头，并非完全免训练。未覆盖对几何量做预训练正则能否因果提升迁移，以及目标、数据、架构与规模解耦的受控预训练。深读可围绕为何静态几何与增强不变性在调性上集体失效而五度圈相位结构仍有效，以及多标签标注偏好融合而流派与情绪偏好单层、节拍与和弦线索更分散这一任务分化展开，项目页提供扩展逐层结果可对照核查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 29. [同一乐谱的多种弹法如何进入同一个表征空间](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-317-41b7f6774e/)

> 英文题目：*[MAJEPPA: Morphing and Assessing in a Unified Piano Performance Space](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-317-41b7f6774e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_317.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1vBzUAqd0hSXSk4rxxw7-VLOEf8gwKOG7&export=download)

👥 **作者与机构**

- Jinwen Zhou：Queen Mary University of London, UK
- Huan Zhang：Queen Mary University of London, UK
- Weixi Zhai：Quanzhou Normal University, China
- Jinhua Liang：Queen Mary University of London, UK
- Aidan O. T. Hogg：Queen Mary University of London, UK
- Simon Dixon：Queen Mary University of London, UK

📌 **核心摘要**

**问题与瓶颈：** 同一首钢琴谱可被实现为儿童断续的初次尝试、成人学生的视奏、教师的半速示范或演奏家的音乐会诠释，输入是记谱规定的音高与结构，输出是携带错音、时值偏移与力度变化的实际演奏。现有符号音乐数据集几乎只覆盖职业演奏，如 ATEPP 的大师诠释与 ASAP 的比赛级录音，练习、视奏与教学示范等真实过程长期缺席。已有工作多为面向单个目标的专用模型，分别处理错音检测、质量评估或难度估计，学到的表示难以跨任务或跨水平迁移。

**核心思路与方法架构：** 与最接近的基线 Aria-medium 相比，本文保留其 632M 参数的自回归 Transformer 主干并冻结，增量在于加入演奏者与录制情境两枚条件词元与 1 枚预测查询词元，并以生成加联合嵌入预测的双目标同时学习生成与理解。沿一条乐谱到演奏样本追踪，乐谱词元、条件词元、预测词元、演奏词元与结束符被拼为单一序列，第一遍在标准因果掩码下用乐谱与条件预测演奏词元的下一个词元以保留生成能力，第二遍在块对角因果掩码下将乐谱侧与演奏侧相互隔离，仅用乐谱与条件得到抽象预测表示。两侧输出经同一线性头从 1536 维映射到 512 维并做 ℓ2 归一化，再以点积除以温度的相似度驱动 InfoNCE 与监督对比目标，使乐谱预测向配对演奏靠拢并形成条件感知的簇结构，原文为符号 MIDI 未披露音频采样率故不构造波形张量。

**关键实验与核心代价：** 在 Chopin 比赛晋级 pairwise 排序准确率上，冻结表示加线性探针的完整 MAJEPPA 为 59.7 (9.4)，高于 Moonbeam 的 53.7 (2.9)。在 PISA 质量回归平均绝对误差 MAE ↓ 上，完整 MAJEPPA 为 0.090 (0.034)，低于 Aria 的 0.122 (0.031)。在 YCU-PPE-III 的 MAE ↓ 上，完整 MAJEPPA 为 0.059 (0.002)，低于 Moonbeam 的 0.061 (0.004)。在 8 类钢琴家识别准确率上，MAJEPPA (Lpiece+Lcond) 为 86.8 (5.2)，高于 Aria 的 86.1 (4.3)，而加入段内一致性损失的完整模型回落到 84.2 (3.8)，在无谱错音预测 SI 的段 F1 上也从 0.341 (0.004) 回落到 0.316 (0.037)，显示段内拉近会平滑掉任务所需的局部线索。所有任务均采用 5 折交叉验证重复 5 个随机种子报告均值与标准差，生成能力因时间所限未做规模化评测，仅在演示站提供试听样本，本文无人工主观 MOS 与神经代理指标的对比。

**适用边界与深读导览：** 结论成立依赖 Transkun 转录的符号 MIDI 与基于 chroma 特征的子序列动态时间规整对齐，原文明确未核验转录质量与踏板伪影，且容忍省略与重复带来的局部噪声对。数据与评测限于独奏钢琴的符号域，未覆盖原始音频音色、非钢琴乐器与实时教学干预，伦理上仅发布派生 MIDI 与粗粒度标签并支持按请求删除。读者可对照演示站的练习轨迹与错音拓扑示例检验表示的方向性与纹理区分，深读应聚焦三项对比损失的分工与段内一致性带来的回归收益与细粒度判别代价之间的权衡。

🔗 **开源资源**

- 论文所列链接：<https://github.com/EleutherAI/aria-amt> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 30. [超越干声参考的相对效果表示学习](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-318-778582bee9/)

> 英文题目：*[Beyond Dry References: Learning Relative Audio Effects Representations via Contrastive Distance Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-318-778582bee9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_318.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1YY96l19gr1lTSvo-IA71xxMp2SY5ZeQ6&export=download)

👥 **作者与机构**

- Xinlu Liu：Galaxy Audio Effect Team, Tencent Music Entertainment
- Huibin Lin：Galaxy Audio Effect Team, Tencent Music Entertainment
- Weixing Wei：Independent Researcher
- Zhenhai Yan：Galaxy Audio Effect Team, Tencent Music Entertainment

📌 **核心摘要**

**问题与瓶颈：** 智能音乐制作需要对均衡、压缩、混响与延迟等音频效果（Fx，指制作链中的处理变换）建模，任务输入为有序对 (x, Fx(x'; θ))，输出为刻画相对变换的嵌入以驱动风格迁移。现有主流路线学习绝对单输入编码 E(x) → z，依赖干声或近似干声基线，并以 Fx-Normalization 将带效果音频归一化到公共基线。该假设在物理上难以成立，因为每段录音必然携带麦克风、房间声学与前级处理痕迹，归一化只能近似并引入系统误差。数据层面迫使训练局限于 MUSDB18 与 MoisesDB 等干声多轨集，内容规模受限，且单输入范式仅支持效果叠加的单向建模，无法表示去混响等效果削减方向。

**核心思路与方法架构：** 与最接近的 Fx-Encoder++ 基线相比，RelFx（相对效果距离学习框架，用于从非干声对中推断共享变换）保留对数梅尔前端与 8 效果链，仅将绝对单输入改为双分支相对变换编码。沿一条 10 秒立体声 44.1 kHz 样本追踪，张量流为对数梅尔谱经权重共享的 6 级卷积骨干，在第 3 级 256 通道与第 5 级 1024 通道处经双向交叉注意力交换特征，再经全局池化得到 2048 维 eref 与 eproc。基础门控融合以可学习门 g 平衡差分项与绝对项，而反对称变体仅保留门控差分项并以相加输入保证门对输入顺序不变，投影经 2 层 MLP 到 128 维并做 L2 归一化，基座用 ReLU，双向变体用奇函数 tanh 以保持符号反转。训练使用同乐段内相邻非重叠片段对并以不同曲目构造正例，联合 NT-Xent 对比损失、间隔三元组损失与参数回归损失优化，推理则以嵌入损失梯度优化可微 DSP 链参数，全程为离线批量处理，未说明流式或冻结范围。

**关键实验与核心代价：** 在 MUSDB18 上每类乐器 100 个样本、以中值多分辨率 STFT 损失 Ld（越低越好 ↓）为指标时，RelFx（Standard）Avg 列报告为 1.388，Fx-Encoder++ 为 1.601，前者低于后者，原文报告该对照下平均相对改进为 13.3%，分乐器为鼓 16.7%、贝斯 16.2%、人声 12.5% 与 Other 7.9%。同训于 MoisesDB 数据时 RelFx Avg 列为 1.449，仍低于同条件下 Fx-Encoder++ 的 1.601，原文报告该对照下平均相对改进为 9.5%，说明收益不完全来自新增内部数据，两组改进不可互换归因。同一协议下 RelFx（Self-ref）为 1.399，略高于 Standard 的 1.388，而 Oracle 参考条件为 1.316 但因使用真值对而不可直接比较。消融显示完整模型 Ld 为 1.399，w/o cross-seg sampling 为 1.876，前者低于后者，而检索 R@1 下完整模型为 67.3，w/o cross-seg sampling 为 69.6，前者低于后者，检索提升但迁移大幅退化，作者解释为内容捷径，属作者推测而非独立因果验证。反对称变体 Bi-dir. Avg 为 1.389，与基座相当，且在鼓与人声子集上交换输入顺序的余弦相似度为 -0.998，接近理想 -1.0，而基座为 0.277，组合性质为 0.842 对 0.770。训练代价为 200 轮、4× NVIDIA L20 GPU 与有效批量 768，推理侧每样本 7 次随机重启至多 200 次迭代并早停，原文未测 RTF 或时延。

**适用边界与深读导览：** 结论成立前提是评测侧仍用 Fx-Normalization 对齐既有协议，而表示训练本身无需干声或归一化，覆盖 1 至 8 效果链的混合与分轨条件。论文明确承认未分离混合物内声源级效果，且未覆盖未见链顺序与真实制作链，内部 185.9 h 授权数据未开放，评测仅用 Ld 与 R@K 而无人工主观听测。演示页 https://relative-fx.github.io 可对照试听变换方向与基线差异，但本文不据此虚构听感。值得深读的是跨片段采样与动态调度如何抑制内容捷径、为何检索与迁移指标背离，以及有偏置线性层下符号反转如何近似保持。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 31. [和弦共现里长出的五度圈与调性张力](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-373-e42594e8ac/)

> 英文题目：*[Emergent Tonal Structure in Learned Chord Embeddings and Its Relation to Tonal Tension](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-373-e42594e8ac/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.8/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_373.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1sk3pfXgkwEVUHIa87SBWoVLv2IMekIRL&export=download)

👥 **作者与机构**

- Maral Ebrahimzadeh：Otto von Guericke University Magdeburg, Artiﬁcial Intelligence Lab, Magdeburg, Germany
- Gilberto Bernardes：INESC TEC, Faculty of Engineering, University of Porto, Portugal
- Sebastian Stober：Otto von Guericke University Magdeburg, Artiﬁcial Intelligence Lab, Magdeburg, Germany

📌 **核心摘要**

**问题与瓶颈：** 研究对象是从符号和弦序列学习调性空间，输入是离散和弦词元序列，输出是对调性远近、调中心归属与张力起伏的可解释度量。手工调性空间如螺旋阵列、调性音高空间与调性音程空间能描述音符、和弦与调的关系并支撑张力建模，但依赖先验几何。数据驱动的和弦嵌入仅靠共现学习，其困难在于简单共现能否恢复五度圈循环顺序、跨调等变性、调中心区域划分，并进一步支撑与乐理张力量一致的距离型探针，而非只反映局部和声相似。

**核心思路与方法架构：** 与最接近的复调切片嵌入基线相比，本文的实质增量是改用和弦词元级表示并引入移调增强对照，保留最小跳元模型（skip-gram，用于从中心和弦预测上下文以学习共现表示）以干净检验假设。沿一条贝多芬奏鸣曲和弦序列追踪，形如 `C_M` 的根音加质量词元先映射为 64 维向量，训练时预测窗口为 5 的上下文并配合 5 个负样本学习，评估时直接用已学习向量计算余弦距离（cosine distance，用于检索式近邻与调距离的几何度量）表示关系。调质心（key centroid，用于代表调区域中心的平均向量）取调内顺阶三和弦均值并以留一方式评估自身，软调分布以前 8 个和弦均值经温度 0.25 的 Softmax 得到，键相关张力、近程语境距离与二者线性融合分别刻画全局调偏离与局部和声变化，转向则沿源调质心指向目标调质心的向量以强度 2.0 移动和弦。增强设置将语料作 12 个音级移调并训练 50 个轮次，非增强设置用原始语料训练 600 个轮次以大致对齐总训练对暴露量，论文未提及流式或实时约束。

**关键实验与核心代价：** 在 BPS-FH 数据集上，AUG 模型的循环排序误差为 0.000 / 0.000，低于 ORIG 模型的 0.007 / 0.007，大调在前小调在后。在同一数据集与同一模板相关指标下，AUG 模型的数值为 0.868 / 0.958，高于 ORIG 模型的 0.736 / 0.793。在同一跨调等变性评估下，BPS-FH 上 AUG 模型的 Procrustes 误差为 0.074，低于 ORIG 模型的 0.464。在同一转向评估下，BPS-FH 上 AUG 模型的连续偏好变化为 -0.921，低于 ORIG 模型的 -0.724，负值越大表示越偏向目标调。在 12 条短进行的人工紧张度评分上，全量拟合的 Pearson 相关为 0.473，Spearman 相关为 0.531，均方根误差为 0.189，留一进行验证时变为 0.406、0.456 与 0.199，表明中度对应而非强预测。主导代价是 12 倍移调数据与三和弦归约，后者丢弃七音、转位与声部，人类验证仅 12 条进行且个别如进行 C 明显失效。

**适用边界与深读导览：** 结论成立前提是西方功能和声下仅含大三小三三和弦的和弦标签序列，跨 BPS-FH 与 Isophonics 趋势一致但幅度差异可能源于语料与标注而非流派本身。不覆盖七和弦、扩展音、转位、低音进行、节奏重音与非和弦音，不涉及 ChoCo 等更大异质语料与语境化或音符级信息，张力分析仅为诊断。代码仓库已公开，可对照复现几何与张力曲线。深读线索可聚焦为何增强主要改善全局键相关组织而近程语境结构在无增强时仍较稳健，以及打乱对照如何分离序列级共现与精确顺序的作用。

🔗 **开源资源**

- 代码相关资源：<https://github.com/MaraalE/chord-tonality> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 32. [事实音乐理解：自由问答失效与可核验集合评分](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-409-36d7acebc2/)

> 英文题目：*[Assessing Factual Music Comprehension in Large Audio Language Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-409-36d7acebc2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.1/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_409.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=18aeFfv09HYtLIqfiMh0BeGNHwPwVGU10&export=download)

👥 **作者与机构**

- Daniel Chenyu Lin：Cornell University
- Michael Freeman：Cornell University
- John Thickstun：Cornell University

📌 **核心摘要**

**问题与瓶颈：** 大音频语言模型（Large Audio Language Model，LALM）指同时接受文本与音频输入并生成文本回答的多模态生成模型，本文考察其对音乐录音的理解能力。现有主流路线是用 MusicQA 等音乐问答数据集提问，再用 BLEU、BLEU-4、METEOR、ROUGE、BERTScore 与 CIDEr 等文本相似度比较模型自由回答与参考答案。根本失效在于这类指标对措辞流畅度敏感，却不检验事实是否与音频一致，且 MusicQA 的 4 个通用描述问题过于宽泛，参考答案未必可由音频预测。作者在 MusicQA-Jamendo 的 5040 个问答对上以同数据集随机音乐替换正确音频做基线，发现除 CIDEr 外上界为 1.0 的各指标在正确与随机条件下几乎无分离，CIDEr 在此将嵌入相似度乘以 10，上界为 10，仍只有微小差距。

**核心思路与方法架构：** 与最接近的自由问答基线相比，本文保留 LALM 开放生成，仅把评分改为可验证事实抽取与集合比较，新增规则约束的语言模型解析器与精确率（Precision）、召回率（Recall）、F1 值比较环节。沿论文 Table 2 看全链路，提问 What genre does this piece fall under，真值为 Pop，LALM 生成 This piece of music falls under the genre of pop/soft rock 这类自由文本，再由解析器在严格规则下只抽取明确提到的词并做轻量归一化，得到集合 Pop，Rock。若真值集合为 Pop，则精确率为 0.5、召回率为 1、F1 值为 0.667，多答案或拒答统一按集合处理，单答案时 F1 退化为准确率（Accuracy）。解析规则按任务区分，无歧义词表的乐器、作曲家、流派与拍号只做精确提及加 contrabass 与 double bass 同映射到 bass 这类归一化，有语义重叠的心境与地域风格则给解析器闭集标签做最贴近选择，如 Egyptian 映射到 Middle Eastern。提示设开放式与枚举全部候选的列表式两种，评估时对比正确音频与同数据集随机音频，并用 ChatGPT-4.1-mini 与 Gemini-3.1-flash-light 双解析器检验敏感度。

**关键实验与核心代价：** 在自由问答一侧，以 LTU-AS 的 BERTScore 为例，正确音频为 0.8847，随机音频为 0.8863，该组出现随机略高的反转，但其余七个模型多为正确略高而差距微小且远低于改写上限。以 SALMONN 的 CIDEr 为例，正确音频为 0.9262，随机音频为 0.9232。以 GPT-4.1-mini 改写为例，释义改写 CIDEr 为 1.7632，而故意改变原意的对抗改写 CIDEr 为 3.8270，事实错误反而更高，说明词面相似度会被欺骗。在事实问答一侧，MusicNet 作曲家分类中恒预测 Beethoven 的多数类基线 F1 为 0.476，论文报告所有模型均未超过该基线。在 OverClocked ReMix 拍号识别中，恒预测 4/4 的基线 F1 为 0.869，论文报告该基线持平或超过每个模型，且各模型正确音频与随机音频得分几乎无分离，仅 Qwen3-Omni 与 Gemini 3 输出过 4/4 之外标签。除拍号外其余五项任务正确音频 F1 明显高于随机音频，而列表提示常使老模型混乱，仅 Gemini 3 能利用候选项明显获益，双解析器结果几乎一致。

**适用边界与深读导览：** 结论成立依赖于 MusicNet 的 330 首古典录音、FMA-Small 的 8000 个 30 秒片段与 OverClocked ReMix 的 4270 首游戏混音子集均有专家共识标签，作者沿 FEVER 与 FActScore 惯例把流派与心境等社会文化约定也视为相对该真值的可验证事实。未覆盖的是同一录音允许多种合理描述的开放评价、创造性标题质量以及真实部署中的延迟与成本，拍号与 World 这类分布极偏标签已暴露多数类猜测可压过听觉辨别。论文文内给出评测脚本链接并表述为发布，本分析未访问验证可达性与文档完整度。值得深读的是自由相似度为何在正确与随机音频下失效而事实集合指标能拉开差距，以及列表提示何时帮助、何时干扰与解析器分歧何时被放大。

🔗 **开源资源**

- 模型相关资源：<https://github.com/DCL2004/LALM-Eval> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 33. [低延迟实时音乐转谱的频带切分循环架构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-83-b88d9365ca/)

> 英文题目：*[Low-Latency Real-Time Automatic Music Transcription with Band-Split RNN and Temporal Lookahead](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-83-b88d9365ca/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.0/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_83.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Ei3eXzve8NgmS6k5cvlN1DH96Zc3cxQ8&export=download)

👥 **作者与机构**

- Yuta Kusaka：MINA Lab, Yamaha Corporation, Japan
- Akira Maezawa：MINA Lab, Yamaha Corporation, Japan

📌 **核心摘要**

**问题与瓶颈：** 自动音乐转写（automatic music transcription，AMT）指把音乐音频波形转为音符事件的符号表示，本文输出为每帧的起始（onset）、结束（offset）、持续帧（frame）与力度（velocity）激活，再经后处理解码为 MIDI。主流在线路线用卷积神经网络（convolutional neural network，CNN）从频谱帧提取局部特征，再用因果循环神经网络（recurrent neural network，RNN）或 Transformer 建模时间，CNN 的未来感受野即前视（lookahead）直接决定模型时延。缩小前视会压缩局部特征提取可用的时间上下文，导致音符检测与跟踪失准，PAR 在零前视时把卷积核全置 1 后性能大幅下跌，形成时延与精度难以兼顾的权衡，实用实时演奏需要 100 ms 以下时延。

**核心思路与方法架构：** 与最接近的 PAR、Mobile-AMT 等卷积编码器基线相比，本文的实质增量是保留音高分支解码思路，改用全因果的带划分 RNN 编码器（Band-Split RNN，BSRNN）同时建模谱间与带内时间依赖，并以可选的时域前视卷积按需引入未来帧。以 16 kHz 单声道音频为例，信号经短时傅里叶变换（short-time Fourier transform，STFT，NFFT = 2048，Nhop = 320）得到每秒约 50 帧幅度谱，每帧按等效矩形带宽（equivalent rectangular bandwidth，ERB）标度划为 K = 32 或 48 个交叠子带，每个子带经形状幅度表示映射为 Cenc = 32 或 48 维嵌入，堆叠为 Zt。B = 3 个带时域块交替用双向门控循环单元（gated recurrent unit，GRU）沿频带维与单向 GRU 沿时间维建模，并加入带旋转位置嵌入（Rotary Positional Embedding，RoPE）的多头自注意力增强全局谱依赖，L = 0 时省略前视块，L = 4 时用核长 L + 1 的一维卷积聚合当前至未来 L 帧，再经带内多层感知机得到 Qt。音高解码器用瓶颈多层感知机展开为 P × Cdec 音高嵌入，接两层跨音高共享的单向 GRU 与 Sigmoid 输出四种激活，原文未说明预训练、冻结或教师模型，推理为逐帧流式。

**关键实验与核心代价：** 在 MAESTRO 测试集、mir_eval 音符级指标下，零前视 BSRNN-AMT-16M 的含时值 F1 为 83.7%，高于同条件 PAR 的 75.2%，时延为 94 ms，低于 PAR 的 128 ms，原文报告为提升 8.5 点并降低 34 ms。在前视 L = 4、时延 174 ms 时，BSRNN-AMT-16M 的音符 F1 为 97.7%，含时值 F1 为 89.0%，含时值与力度 F1 为 88.0%，高于同表在线基线 PAR（L = 6，320 ms）的 97.0%、87.9% 与 86.8%，但仍低于离线 SemiCRF V2 的 98.3%、93.5% 与 92.9%。原文报告前视从 L = 1 降至 0 时本文模型下降 3.6 点（从 85.3% 变为 81.7%），PAR 下降 10.1 点（从 85.3% 变为 75.2%），其中 81.7% 与 75.2% 分别对应表 2 中 9M 与 PAR 的零前视含时值 F1，原文未明确标注该组对比的模型容量。代价上 9M 模型为 1.85 GMACs/s、实时因子（real-time factor，RTF）为 0.30，16M 模型为 5.23 GMACs/s、RTF 为 0.36，均为单 CPU 核 ONNX 测量。本文无人工主观听测，仅用 F1 客观指标。

**适用边界与深读导览：** 结论成立前提是 16 kHz、固定 STFT 与阈值在验证集调优的在线后处理，以及式（4）定义的 STFT 窗、前视与 1.5 跳长后处理时延，在钢琴 MAESTRO 官方划分上最扎实。未覆盖场景包括吉他零前视大幅退化、FFT 减半导致退化、更大非钢琴数据与 Transformer 全局建模缺失，训练设备与时长未披露。演示页提供了转写示例，可对照试听基线差异。深读应重点核查形状幅度表示与音高 GRU 对时值和力度指标的真实贡献，以及 ERB 划分在零前视下是否独立成立。

🔗 **开源资源**

- 论文所列链接：<https://doi.org/10.5281/zenodo.13962272> → <https://zenodo.org/records/13962272> — 链接可访问（HTTP 200）

- 论文所列链接：<https://kusaka-y.github.io/bsrnn-amt-demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 34. [全合成数据驱动的通用音频到乐谱转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-12-4429a12aaf/)

> 英文题目：*[TUTTI: Toward generalizable audio-to-score transcription via fully synthesized data](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-12-4429a12aaf/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_12.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1rya50zmFzodu7K1RsAAgIoBtxiHVtDLf&export=download)

👥 **作者与机构**

- Jianhuai Hu：Central Conservatory of Music
- Yashan Wang：Central Conservatory of Music
- Shangda Wu：Independent Researcher
- Zhancheng Guo：Central Conservatory of Music
- Shijie Liang：Central Conservatory of Music
- Wuna Meng：Wuhan Conservatory of Music
- Chuanqi Yang：Shanghai Conservatory of Music
- Xiaobing Li：Central Conservatory of Music
- Feng Yu：Central Conservatory of Music
- Maosong Sun：Central Conservatory of Music；Tsinghua University

📌 **核心摘要**

**问题与瓶颈：** 音频到乐谱（Audio-to-Score，A2S）转录指从声学音频信号直接提取乐谱级符号表示，本文输出为 ABC 记谱，一种用 ASCII 字符记录音高、时值与小节结构的文本乐谱格式。现有路线受限于高质量真实演奏与符号对齐数据稀缺，只能在钢琴独奏、弦乐四重奏与萨克斯等单一编制上训练专用模型，难以覆盖多样编制与复调织体。同时领域长期依赖卷积神经网络作声学前端以在小数据下防过拟合，带来任务专用混合架构复杂度，尚未验证仅用标准注意力架构能否在大规模数据下胜任跨乐器转录。

**核心思路与方法架构：** 与最接近的卷积加循环或注意力解码基线相比，本文实质增量是保留标准 Transformer 编码器解码器而去掉定制卷积前端，把能力来源转向全合成多乐器数据规模。沿一条样本看，22,050 Hz 采样音频先转为功率谱图，形状为 \(T \times F\)，其中 \(T\) 为时间步数，\(F\) 为频率 bins 数且取 1,025，再经线性投影层即声学适配器压缩为 \(T \times 512\) 维连续嵌入以匹配隐藏维度 512。9 层声学 Transformer 编码器在 \(T\) 步上建模瞬态与长时和声依赖，跨模态小节级解码器以交叉注意力对齐音频与小节结构并输出稠密上下文，3 层字符级解码器再以该向量为条件逐字符重建小节内音高与时值。模型共 88.9M 参数，输入上限约 14.8 秒，采用交错与精简的按小节分块 ABC 表示，预训练后在真实数据上微调，推理时自回归生成完整分块序列。

**关键实验与核心代价：** 在 ASAP 钢琴真实录音上，全乐器预训练的多音高以 70.7 分高于 Zeng 等基线的 63.3 分，总分以 76.1 分高于基线的 74.2 分，其中 ASAP 总分按原文为 4 项平均且不含节拍项。在弦乐四重奏上，全乐器预训练总分以 95.6 分高于 Alfaro-Contreras 等基线的 84.9 分。在训练集中完全缺席的次中音萨克斯上，全乐器预训练声部以 100.0 分高于基线的 48.1 分，中音萨克斯同样达 100.0 分，表明跨音色迁移成立。无预训练变体在同设置下大幅落后，证明合成预训练是关键使能因素，预训练在 8 张 H800 上约需 6 天，推理时延与实时率原文未披露。评估均为客观 MV2H 分数，未设人工主观听测，亦未用 UTMOS 等神经代理指标。

**适用边界与深读导览：** 结论仅在不超过 14.8 秒的切分音频与谱块上成立，原文明确将无约束整曲转录列为未来工作，萨克斯验证仍属单声部迁移，多声部泛化与真实部署成本未经检验。深读时可重点核查 ASAP 和声项单乐器预训练以 57.1 分高于全乐器预训练 55.6 分的例外，以及全量预训练在声部等其余子项上是否一致占优，从而判断多音色表示的增益边界。

🔗 **开源资源**

- 论文所列链接：<https://github.com/a-musiclover/TUTTI> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 35. [可弹奏指法约束的吉他音频转谱扩散模型](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-196-1ccb517603/)

> 英文题目：*[Playability-Aware Audio-to-Tablature Guitar Transcription via Diffusion Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-196-1ccb517603/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_196.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=119qRfudnJkaieMP9MQ50oLvvv7qjTh4y&export=download)

👥 **作者与机构**

- Riccardo Simionato：Univ. Bordeaux, CNRS, Bordeaux INP, LaBRI, UMR 5800, F-33400 Talence, France
- Louis Bigo：Univ. Bordeaux, CNRS, Bordeaux INP, LaBRI, UMR 5800, F-33400 Talence, France

📌 **核心摘要**

**问题与瓶颈：** 吉他指板谱转录要求从录音同时恢复音高与物理指法，输入为 16 kHz 单声道波形，输出为每事件 6 弦各取 muted、空弦或 1 至最大品位间一态的离散序列，同一音高可对应多个弦品组合。现有主流路线将其作标准分类，仅以事后约束或统计共现抑制处理可演奏性，只编码何种组合罕见而不解释手跨几何、品序与和声结构为何不可行。成对似然建模无法刻画三指以上同时按弦的高阶约束，也未在端到端生成框架内联合优化音高准确与物理可行。

**核心思路与方法架构：** 与最接近的直接分类基线相比，实质增量是将离散指板谱经可学习嵌入映射到连续空间做条件扩散去噪，并保留频谱与波形多路条件，再以 5 种辅助损失显式惩罚音乐性错误。5 种损失分别编码音高类别距离、位置距离、五度圈距离、弦相似性与手跨可行性，以可微软预测形式 sharpen 对音乐意义错误的惩罚，直击均匀均方误差忽略物理因果的根因。沿单条样本看，16 kHz 波形先得 1024 点 FFT、256 点跳跃与 Hann 窗的 513 维 STFT 幅度，再得半波整流 L2 谱通量与刻画高频泛音衰减的亮度，原始波形另经三层步进 CNN 压缩为 64 维序列。从高斯噪声出发的一维卷积 U-Net 在基宽 C = 64 下经编码器、含自注意力的 8C 瓶颈与对称解码器迭代去噪，时间步经高斯傅里叶投影为 128 维并以 FiLM 调制注入，每块以 1 × 1 卷积残差注入谱与音频条件。训练预测速度目标 v，推理以确定性 DDIM 按线性 sigma 表去噪，再将去噪嵌入投影为每弦 F 类对数几率并取最大类，100 ms 窗内输出 T = 7 帧至多 2 事件的指板谱。

**关键实验与核心代价：** 在 GuitarSet 上按 Tab F-measure（TF ↑）比较，Noise2Fret（+Laux）为 0.845，高于 TabCNN 的 0.717。在同一划分按 Pitch Precision（PP ↑）比较，Noise2Fret（+Laux）为 0.855，低于 TabCNN 的 0.902。在 GOAT 上按 TF ↑ 比较，Noise2Fret（+Laux）为 0.795，高于 TabCNN 的 0.656。在 GOAT 上按 PF ↑ 比较，去除 STFT 的配置为 0.219，低于全条件配置的 0.800。代价上 Noise2Fret 可训练参数量为 15M，大于 TabCNN 的 834K 参数与 FretNet 的 8.4M 参数，但单次前向操作量为 341M，低于 TabCNN 的 3.4B 与 FretNet 的 17.4B，并在单块 NVIDIA GeForce RTX 3090 GPU 上测得实时率为 0.67。

**适用边界与深读导览：** 结论仅在标准调弦、无效果器、剔除变调夹、电吉他音色与非标准调弦的 100 ms 短窗条件下成立，未覆盖演奏技法、长窗与实时部署优化，GOAT 中 Let Ring 缺标的讨论属作者经人工频谱分析的推测。Figure 2 可对照多条件注入的去噪链路，Figure 3 左侧真实面板含浅橙色 let ring 标注而右侧预测面板无橙色文字，宜对照红色错音标记理解高 Tab Disambiguation Rate 下以漏检为主的误差形态。下文值得核查 5 种损失如何拆解精确率与召回率权衡，以及频谱线索缺失为何主要损伤音高检出而非弦品选择。

🔗 **开源资源**

- 论文所列链接：<https://github.com/RiccardoVib/Noise2Fret> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 36. [生成模型能否用自身内部信号评价音乐质量](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-218-4afabf51f9/)

> 英文题目：*[Do Music Generative Models Understand Musical Qualities? Automatic Music Evaluation with Model-Intrinsic Signals](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-218-4afabf51f9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[稀疏自编码器](/audio-research-portal/papers/?concept=method.sparse-autoencoder)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_218.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1sAjYLotI8DdAgmFEXX2kTO6vQPa8iO2T&export=download)

👥 **作者与机构**

- Xiaosha Li：Georgia Institute of Technology
- Chun Liu：ByteDance Inc.
- Ziyu Wang：New York University · MBZUAI

📌 **核心摘要**

**问题与瓶颈：** 本文任务是以音乐音频为输入，输出 1 到 5 分的人类音乐性评分，覆盖约 10 s 短片段到完整歌曲。主流路线把生成器当黑盒，仅从波形提取美学特征做外部验证，未能解释为何一段被打高分而另一段被打低分。更根本的失效在于平均损失等标量汇总抹掉了随时间的期望与惊讶结构，且现代网络常过自信，无法区分自信正确与自信错误。长时曲式不稳定、节拍起伏与毫秒级毛刺在单一均值中被平均掉，导致与人类评分错位。

**核心思路与方法架构：** 与最接近的音频外部验证基线相比，本文增量是冻结 MusicGen 不变，改用其内部三路内禀信号加轻量预测器直接映射到人类评分。单条 30 s 片段对应 1500 帧词元流，在教师强制下并行得到反映实际词元惊讶度的预测损失曲线与反映下步不确定度的预测熵曲线，加有效掩码构成 (9, 1500) 输入，同时层 12 隐状态经未经重新训练的将稠密激活展开为稀疏可解释概念的稀疏自编码器 (sparse autoencoder, SAE) 得到 4096 维稀疏码。损失与熵共用一维卷积编码器压缩至 128 维，稀疏码经 4096 到 256 线性压缩再过两级步长 2 卷积同样得到 128 维，三路迟拼接后由两层感知机输出 1 到 5 分，训练以均方误差拟合连续评分或等级分转换后评分，推理仅前向无需查外部验证器。该设计直击根因，损失与熵的时频形状保留期望集中度与实际惊讶的错位，稀疏潜变量保留训练暴露形成的音色与和声解耦概念。

**关键实验与核心代价：** 在 MusicEval 留出测试集反映线性一致程度的皮尔逊相关 (Pearson r, 越高越好 ↑) 上，MusicGen-small 的 SINGLE-SAE 为 0.79，高于零样本全集 Audiobox 内容享受轴的 0.62，注意两者划分不同。在 SongEval 留出测试集 Pearson r 上，SINGLE-SAE small 为 0.85，高于 Audiobox 内容有用性的 0.63，而在 MusicPref 留出测试集 Pearson r 上，SINGLE-LOSS small 为 0.95，高于 SINGLE-SAE small 的 0.78，构成稀疏主导下的例外。在五个留出集并集 All 列 Pearson r 上，全量 LOSS+ENTROPY+SAE small 为 0.81，高于平均损失基线的 -0.08，也高于 Audiobox 内容享受轴的 0.20，但在 MusicEval 上 LOSS+ENTROPY small 为 0.59，低于 SINGLE-SAE 的 0.79。在 MusicEval 干净测试集 270 个片段上，不确定-错误占比与评分 Pearson r 为 +0.29，过自信-错误占比为 -0.18，而全量混合模型仅约 1.24 M 可训练参数且约 84% 在稀疏压缩层，原文未披露实时率 (RTF, 越低越好 ↓) 或推理时延实测。本文直接拟合人类评分，未用类人听感神经代理指标 (UTMOS, 越高越好 ↑) 等代理，除复用基准外仅用 Gemini-2.5-Flash 字幕审计与一位专业制作人做概念核验，未报告新增多听众平均意见分 (MOS, 越高越好 ↑) 均值与置信区间。

**适用边界与深读导览：** 结论成立前提是冻结 MusicGen 的教师强制内禀信号与等级分到 1 到 5 分的映射有效，覆盖文本到音乐短片段与完整歌曲的音乐性单轴，未覆盖文本音频对齐与保真度等正交轴。未验证场景包括单次对战极少的新生成器、长曲截断与 30 s 分块拼接的边界效应，以及无延迟与吞吐实测的实时部署。附带音频演示页可对照试听过自信-错误窗口的失真感与稀疏潜变量的好坏轴现象，具体听感以页面为准。深读应重点核查过自信-错误构型何时压低评分而稀疏潜变量何时主导，以及节拍能量与相干性证据是否支持同一质量解释。

🔗 **开源资源**

- 论文所列链接：<https://github.com/YoEv/MEva> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Dev4IC/MEva-checkpoints> — 链接可访问（HTTP 200）

- 论文所列链接：<https://yoev.github.io/MEva> → <https://yoev.github.io/MEva/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 37. [国乐声乐饰音的数据集、标注体系与音高基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-247-5e1ee2b86a/)

> 英文题目：*[Gugak-VocalSet: A Multi-Genre Studio-Quality Dataset of Korean Traditional Singing with Sigimsae Annotations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-247-5e1ee2b86a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.3/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_247.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ptAIJRW4C-yKZuXRAcBO8-IhKBERmj9W&export=download)

👥 **作者与机构**

- Danbinaerin Han：KAIST, Daejeon
- Wonil Kim：KAIST, Daejeon；Neutune, Seoul
- Seah Hong：National Gugak Center, Seoul
- Dongjoo Moon：Neutune, Seoul
- Jaeok Lee：National Gugak Center, Seoul
- Jongpil Lee：Neutune, Seoul
- Chaewon Kim：National Gugak Center, Seoul
- Juhan Nam：KAIST, Daejeon

📌 **核心摘要**

**问题与瓶颈：** 在韩国传统音乐中，连续音高表达不是装饰而是构成旋律身份本身，sigimsae 涵盖主音内部的音高滑动与颤动、依附主音的装饰音以及音间过渡，与节奏循环 jangdan 和旋律线 garak 并列为三大要素，同一音阶因装饰分歧可归属不同地域旋律体系 tori。转写为五线谱时连续声学现象被压缩为倚音或特定符号且形态依赖转写者解读，无法还原实际演唱的多样性，因而必须直接基于音频信号分析。现有计算研究长期受两重阻碍，公开可用的高质量独唱音频几乎不存在，商业录音受版权限制而公开档案多为非受控田野或带伴奏录音，同时术语随流派与传承谱系分歧而缺乏跨流派统一的音频级标注体系。

**核心思路与方法架构：** 本文新建 305 首共 24.5 小时无伴奏独唱棚录语料，曲目由 National Gugak Center 乐器研究室遴选，20 名职业歌手按专长分担录制并统一固定主音 cheong 与速度以支持语料级比较，同时提供 48 kHz 24 位双单声道原始与精修版音频。装饰本体分两阶段形成，先普查正歌与盘索里谱面中可按音高轮廓区分的类型，再经原型试标补入遗漏的流派特有类型，最终按功能位置分为起始、颤音 yoseong、句中、结尾、强调与过渡共 17 类，保留 chuseong、toeseong、jeonseong 与 yoseong 等无歧义传统名。14 名韩国传统音乐 specialists 按擅长流派分曲标注并经两阶段复核，最终在 68,272 个片段上得到 71,742 例，其中 3,453 个片段为复标签，平均段长 0.47 s，基线对比任务专用 F0 与梅尔 CNN 与冻结 MERT 系表示，分类判别预分割段类别而检测在连续流上联合预测存在、边界与类别。

**关键实验与核心代价：** 在 17 类装饰分类、歌曲级 5 折交叉验证上，任务专用 F0CNN 的 Macro F1 为 0.441 ± 0.015，高于同条件 MelCNN 的 0.400 ± 0.018，也高于冻结 MERT-v1 95M 最优层 L7 的 0.358 ± 0.011，文化延续预训练的 CultureMERT-TA 与 CultureMERT 分别为 0.334 ± 0.022 和 0.316 ± 0.019，原文在匹配 95M 骨干上归因为目标域缺席。在 17 类事件检测上，同一 EDTCN 骨干下 F0 输入帧级 Macro F1 为 0.324 ± 0.015 高于梅尔输入的 0.269 ± 0.013，而事件级 F1 反转，梅尔输入为 0.763 ± 0.012 高于 F0 输入的 0.675 ± 0.014，并略高于 MERT-v1 的 0.756 ± 0.026。跨流派以各 102 首控制数据量时，原文报告相对下降分别为 34.0% 与 19.2%，跨域准确率约 0.43 仍高于随机。复核前后事件 F1 为 0.903 而独立复标类感知事件 F1 仅 0.357，说明位置一致而细类分歧集中于声学相邻对。代价是固定主音与速度约束被部分歌手反映为不自然，且全男性曲目均属正乐而性别与流派完全混杂。

**适用边界与深读导览：** 结论成立前提是棚录固定速度语料、单 specialists 单曲标注加事后修正、冻结探测与颤音主导取主标签的多标签简化评测设定，未覆盖自然弹性速度现场、发声技巧与调式级细分以及男性音色在民俗乐中的表现，也不提供实时延迟或部署成本实测。配套页面可对照试听每类装饰实例与交互标注浏览器现象，深读值得紧扣装饰本体混淆是否源于声学模糊、音高表征负责类别而频谱线索负责边界的分工，以及文化延续预训练未含目标域时迁移失效的边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 38. [两阶段音频和弦识别：先估计多音高再做和声建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-266-cb9d64949d/)

> 英文题目：*[Revisiting Two-Stage Audio Chord Recognition in the Deep-Learning Era: Leveraging Multi-Pitch Estimation and Symbolic Pretraining](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-266-cb9d64949d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [和弦识别](/audio-research-portal/papers/?concept=task.chord-recognition)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_266.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ROT53YqkYdCGWM8uKe_rMFWe0RadHj--&export=download)

👥 **作者与机构**

- Yiwei Ding：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany
- Yannik Venohr：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany
- Sebastian Strahl：International Audio Laboratories Erlangen, Germany
- Meinard Müller：International Audio Laboratories Erlangen, Germany
- Christof Weiß：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany

📌 **核心摘要**

**问题与瓶颈：** 音频自动和弦识别（A-ACR，指从音频预测随时间变化的和弦符号，区别于从符号乐谱预测和弦的 S-ACR）长期受限于音频端和弦标注稀缺，标注费时且需要乐理知识。早期工作多用两段式，先提取色度等音高表示再做和声推断，深度学习时代主流转向从谐波常数 Q 变换等时频输入直接映射到和弦符号的端到端模型。该路线把乐器与录音声学差异和和声建模耦合在一个网络中学习，在多乐器与多版本古典录音条件下负担较重，也难以复用已有的大规模转录数据与符号和弦标注。

**核心思路与方法架构：** 本文把 A-ACR 显式拆成多音高估计（MPE，指逐帧估计每个音高出现概率）加和弦识别两段，并分别在标准任务上独立预训练，保留可组合与可单独分析的模块化结构。沿一条音频样本看，谐波 CQT（HCQT）先送入基于卷积神经网络（CNN，指用卷积提取局部时频模式的网络）的 ClassicPitch 输出逐帧音高概率，再下采样到 10 Hz 后送入和弦识别模块输出和弦符号及其根音、低音与组成音级结构。ClassicPitch 含 6 层 ConvNeXt 工作在每半音 3 bins 分辨率加 10 层 ConvNeXt 工作在每半音 1 bin 分辨率，和弦端主要用 2 层卷积加 4 层双向 GRU 的循环卷积网络（CRNN），另用 4 层 Conformer 验证架构无关性。组合后先冻结 MPE 只微调和弦模块以弥合软预测与二进制乐谱输入及物理时间与小节时间的分布差异，可选再联合微调 MPE，但原文报告后者成本高。

**关键实验与核心代价：** 在古典音乐三个音频评测集 SWD、BPSD、BSQD 上，同一 BSQD 划分与四和弦（tetrads）加权和弦符号召回率（WCSR，越高越好 ↑）下，端到端 Chord-S 为 61.04 且 Joint-S 为 62.02，而两段式 MPE 加从零训练和弦模块 MPE + Chord-S 为 64.22，高于两个基线。在同一 BPSD 划分与 tetrads WCSR 下，MPE + Chord-S 为 73.66，而经符号预训练再微调的 MPE + Chord-F 为 74.92，高于前者，说明符号预训练有益。在流行音乐 Isophonics 与 Billboard 聚合评测上，同一音级平均精度（PC/AP，越高越好 ↑，阈值无关）下，直接在流行音乐训练的 Chord-S 为 92.32 且 Joint-S 为 92.01，而古典符号预训练后在流行音乐微调的 MPE + Chord-F（P）为 92.90，高于两个基线。主导代价是联合微调不再能预存 MPE 输出，ClassicPitch 浮点运算量约为 CRNN 的 44 倍，训练减速约 6 倍，且联合微调后中间表示不再保证可解释。

**适用边界与深读导览：** 结论成立前提是西方古典音乐的多音高与符号和弦资源可用，以及评测采用帧级 WCSR 与音级平均精度并屏蔽无和弦帧，未覆盖无乐谱民族音乐、强打击乐流行混音与实时部署约束。BSQD 与符号预训练 DCML 语料标注者与标准更接近，预训练知识迁移更好，也提示单一标注标准的过拟合风险。下文值得重点核查的是多音高前端质量如何决定免微调拼接能否成立，以及谐波建模瓶颈与音频处理残差各自占比。

🔗 **开源资源**

- 论文所列链接：<https://github.com/DCMLab/dcml_corpora> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 39. [SKY-Piano：以实测手部与身体动作支撑可控比较的钢琴演奏数据集](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-298-84ba41de65/)

> 英文题目：*[SKY-Piano: A Multimodal Piano Performance Dataset](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-298-84ba41de65/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_298.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1X-W8HufHeCEt1eDL94Q0R654-laNeVPz&export=download)

👥 **作者与机构**

- Joonhyung Bae：KAIST
- Dawon Park：Seoul National University
- Taegyun Kwon：KAIST
- Yoon-Seok Choi：Seoul National University
- Hyeon Hur：Seoul National University
- Satoshi Obata：Yamaha Corporation
- Shigeru Kai：Yamaha Corporation
- Yohei Wada：Yamaha Corporation
- Yu Takahashi：Yamaha Corporation
- Akira Maezawa：Yamaha Corporation
- Jaebum Park：Seoul National University
- Jonghwa Park：Seoul National University
- Juhan Nam：KAIST

📌 **核心摘要**

**问题与瓶颈：** 钢琴演奏的声音只记录按了哪些键，无法记录手形、重量转移与乐句间腕部转动如何塑造音色，音频与 MIDI  alone 无法支撑细粒度演奏分析。现有路线在精度与覆盖上失效：由视频估计的伪运动单关节误差达数厘米，直接模糊区分触键所需的亚厘米细节；仅有的两套真实动捕语料各缺一角，DAEMG 仅含单首乐曲的身体运动，MOSA 虽有 10 首乐曲却缺 MIDI 与最具钢琴信息量的手部运动。由此产生三项硬要求：运动须直接测量而非估计，多流须在帧级同步，曲目须在匹配条件下支撑跨演奏者比较，而此前无语料同时满足三者。

**核心思路与方法架构：** 与最接近的真实动捕基线相比，SKY-Piano 保留光学直接测量与帧同步，实质增量是同时实测手部与身体运动，并以同一共享核心曲目交叉两种技巧类别、三种难度等级与职业业余双层结构。采集以 Yamaha Disklavier DC7X 直接输出 MIDI，Focusrite 声卡以 48 kHz / 24-bit 录制 WAV，OptiTrack 以 120 Hz 记录双手标记三维坐标，Qualisys 以 120 Hz 记录全身标记，四视角相机以 4K / 60 fps 记录键盘与上半身，所有流经由 30 fps SMPTE 时间码对齐到同一帧索引。公共主干完成试次切分、腕速互相关与加权正交 Procrustes 坐标对齐及基于 MIDI 静音间隙的乐曲切分与指纹识别，再扇出为带有效标记的保守流与 SAITS 重建流、17 关节 Visual3D 身体节段运动学分支与三层指法分支，MusicXML 经自动音符匹配并由音乐学家逐首核验后与各流在交互式浏览器中按公共时间轴浏览。

**关键实验与核心代价：** 在职业子集全部 113,023 个 MIDI 音符上，按 MIDI 发音起始 ±50 ms 内且指尖进入目标键区并低于键面 15 mm 的检出标准，触键检出率为 91.4%，跨任务范围为 86-94%，登记按压时刻指尖深度中位数为键面下 -10.1 mm，证实为真实下键而非靠近。在 3 首 Set 1 分级乐曲共 2,269 个音符的人工审计上，几何加深度起始细化的指法标注在 94.0% 覆盖的已提交子集上严格精确率为 94.5%，PianoVAM 在约 82% 覆盖上报告的 95.6% 精确率对应更低覆盖，分母均为各自已提交子集而非全部音符，Tier C 插补将覆盖补至 100%，并在 10% 试次级留出上以 84.3% 恢复算法标签，高于 10 类上 10% 的随机 chance。在 5 折留一演奏者职业组上，Tipiano 跨域零样本 MPJPE 为 65.9 mm，微调后为 48.8 mm，原文报告降低 25.9% 并进入域内 32.8 mm 的 1.5 倍内；同一跨域测试下按键接触 F1 从 0.93 变为 0.66，域内报告为 0.910，但域、数据与指尖约定均不同，不可比为优劣。本工作未涉及人工主观听感评测，遮挡代价为 565 个乐曲级手部文件上标记缺失率中位数 14%，腕与近端为 6%，拇指腕掌对为 44%。

**适用边界与深读导览：** 结论成立前提是 19 位演奏者、西方古典为主的技巧练习与分级小曲、职业组才有四视角视频、自由曲目指法子集小于录制量且指法为带歧义标记的伪标注，未覆盖扩展技巧、更大规模演奏者池与部署级实时推理。论文提供交互式网页浏览器，可对照查看同步音频、MIDI、手部与身体运动及指法叠加，不作听感优劣断言。值得深读的线索是三层指法中几何阈值、深度起始细化与插补覆盖之间的权衡，以及指甲物理标记与 MANO 关节点数毫米位移如何同时改善位置误差却恶化接触判分，该机制为作者解释而非独立实测。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 40. [循环重建如何为音乐描述提供可扩展监督](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-303-f8150404c7/)

> 英文题目：*[CapCyCin: Improving Music Captioning through Cycle-Consistent Music–Text Alignment](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-303-f8150404c7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.8/10 | 清晰度 6.3/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_303.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1EzAXYmCbqmwf40dQ129uKM1Kmy-nieiM&export=download)

👥 **作者与机构**

- Saeyeon Hwang：Seoul National University, Seoul, Korea
- Kyungsu Kim：Seoul National University, Seoul, Korea
- Kyogu Lee：Seoul National University, Seoul, Korea；Interdisciplinary Program in Artiﬁcial Intelligence, Seoul National University；Artiﬁcial Intelligence Institute, Seoul National University

📌 **核心摘要**

**问题与瓶颈：** 音乐描述以 10 秒音乐音频为输入、以自然语言句子为输出，同一段音频不存在唯一正确答案，何为好描述难以定义与评价。现有主流路线一是依赖人工标注真值与偏好，耗时昂贵且音乐领域大规模偏好数据几乎缺失。二是借对比学习对齐模型 CLAP (对比语言音频预训练，用于衡量音频文本相似度) 作代理评价，但其依赖文本表征，受音频文本模态间隙影响，难以反映体裁、乐器、速度与情绪等细粒度属性。三是 BLEU、CIDEr 等基于词重叠的文本相似度指标，常偏爱流畅但与音频弱相关的句子。这些路线在根因上都未在音频域直接检验描述是否保留了原声信息。

**核心思路与方法架构：** 与最接近的音乐文本相似度监督相比，本文唯一增量是把评价与训练信号搬回音频域，用音乐到文本再到音乐的循环一致性 (cycle consistency，指往返重建保真度代理中间表征信息保留程度) 排序候选描述并用于训练，其余仍沿用已有描述与生成模型。沿一条 10 秒中段音频样本看，系统先用 LP-MusicCaps、Qwen-Audio-Chat、Qwen2-Audio-7B-Instruct、Qwen2.5-Omni 3B 与 7B、SALMONN-7B 共 6 个模型各生成一句候选，再用文本到音乐生成模型 MusicGen-Small (将文本描述重建为音乐音频的生成器) 把每句重建为音频。接着用音乐专用嵌入模型 MuQ-MuLan (提供音乐到音乐比较的联合表征) 计算原音频与重建音频的音乐到音乐相似度并取高者为偏好胜者。胜负对先训练奖励模型 (reward model，用于输出音频文本对齐质量标量分数的评估模型)，该模型冻结音乐域 CLAP 主干，仅更新 5 层多层感知机。再用直接偏好优化 (Direct Preference Optimization，DPO，无需显式奖励采样而直接拉开胜负对数概率差距的偏好微调方法) 微调策略模型，仅更新音频编码器与语言模型各顶部 4 层约 10% 参数并全量训练多模态投影器，参考模型全程冻结，推理时仅由音频与提示直接生成描述，不再重建。

**关键实验与核心代价：** 在 MusicEval 文本到音乐对齐的人工平均意见分 MOS (Mean Opinion Score，人工打分均值，越高越好 ↑) 成对排序上，本文音乐到音乐监督的奖励模型在最小分差阈值 d 为 1 时胜率 (Win Rate，成对判断与人工偏好一致比例，表头单位为 %，越高越好 ↑) 为 67.25，高于音乐域 CLAP 检查点的 65.08。d 为 1.5 时为 72.36，高于同一基线的 69.87，原文报告相对最强基线提升约 3.33–3.56%。在 MusicCaps 评测集上，本文 DPO 模型的 CIDEr (基于共识的描述评价，越高越好 ↑) 为 18.46，高于基线 Qwen2-Audio 的 14.90。SPIDEr (SPICE 与 CIDEr 的均值，越高越好 ↑) 为 18.49，高于基线的 16.19。SBERT 相似度 (基于句嵌入的语义相似度，越高越好 ↑) 为 68.36，高于基线的 66.94。代价侧仅更新约 10% 参数，奖励模型在单块 NVIDIA RTX 3080 Ti GPU 上训练 2 轮，直接偏好优化在单块 NVIDIA B200 GPU 上训练 1 轮，未披露时长与显存占用。描述质量仅用自动指标评价，未对生成的描述做人工评价。

**适用边界与深读导览：** 结论成立前提是重建相对排序能反映描述保真度，且 MusicGen-Small 与 MuQ-MuLan 的重建与相似度误差不系统性偏向某类描述。未覆盖长音频、非 10 秒中段、重建失败或风格外音乐的失效分析，也未验证实时与端侧部署。深读时可沿同一胜负对追踪音乐到音乐相似度如何决定偏好标签、奖励模型与直接偏好优化各用该信号做了何种更新，并对照圣诞颂歌与电子舞曲例子核查细粒度乐器与幻觉描述的增减是否与自动指标走向一致。

🔗 **开源资源**

- 代码相关资源：<https://github.com/CapCyCin/CapCyCin> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 模型相关资源：<https://github.com/CapCyCin/CapCyCin> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/CapCyCin/CapCyCin> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 41. [记谱丰富度是否有用：MusicXML 分词 MxlTok 的理解与生成对照](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-371-efb4a65cb7/)

> 英文题目：*[Does Notation Matter? MusicXML Tokenisation for Symbolic Music Generation and Understanding](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-371-efb4a65cb7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_371.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1tKUWsfPuIHRZmSdXOZEM_F3E8pFVuV29&export=download)

👥 **作者与机构**

- Andrea Poltronieri：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Matteo Spanio：University of Padova, Padova, Italy
- Simone Chieppa：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

📌 **核心摘要**

**问题与瓶颈：** 符号音乐在演奏记录与乐谱规定之间存在张力。演奏导向的 MIDI 记录音高、力度与时间，但等音异名坍缩为同一音高类别，声部、谱表与分谱层级被拍平为事件与音轨。乐谱导向的 MusicXML 作为乐谱交换的事实标准，显式编码等音拼写、多声部复调、力度与渐强弱记号、速度标记、奏法与装饰音、和声符号、反复记号及多分谱结构，却长期缺乏通用词元化工具。以往 ABC 工作把乐谱当纯文本做通用子词切分，音高概念被拆为字符，REMI+ 等 MIDI 词元器无法利用记谱语义，格式选择与切分粒度谁决定性能并不清楚。

**核心思路与方法架构：** 本文保持 Transformer 主干与训练流程不变，只改变输入表示与词表语法以隔离词元化因素。新框架 MxlTok 指 MusicXML 通用词元化工具，沿用 MidiTok 的可扩展基类设计，基础词表约 750 个词元，对应 MIDI 词元器典型的 200 至 400 个。单个音符被编为有序词元组，前缀词元编码 grace 与 chord 等上下文修饰，根词元编码 quarter 与 eighth 等时值类型，后缀词元编码附点、tied:start、力度与奏法，voice、stem 与 staff 采用差分编码仅在取值变化时发射，并支持微分音高与音程编码及移调增强。序列化顺序对应标准的两种文档类型，Part-First 对应 `<score-partwise>` 按分谱依次遍历，Measure-First 对应 `<score-timewise>` 按小节聚合各分谱，两者无损但归纳偏置不同。另提供把 REMI+ 与 Octuple 方案作用于 MusicXML 解析内容的内置词元器，并在除 Octuple 外的每种配置下独立训练无 BPE、5k 与 10k 字节对编码词表。理解用 BERT，生成用 GPT-2，均采用 6 层、8 注意力头、隐藏维度 512、总量约 20M 参数，自回归生成在 `<BOS>` 后统一前置分谱数与乐器名做结构条件。训练数据为 PDMX v5 的 R∩D 子集共 13K 乐谱，其中 53% 含力度、50% 含奏法、61% 含至少一个无法从音高类别恢复拼写的音符。

**关键实验与核心代价：** 在以 PDMX R∩D 训练分布为参考的客观统计评测中，MxlTok-PF 5k 的 JS 相似分 89.2 高于 MIDI REMI+ 5k 的 79.4，也高于 ABC 词级别 5k 的 56.0，MxlTok-MF 5k 的 88.3 次之，方向均为越高越好。在同一人类成对偏好 Bradley-Terry 评测中，MxlTok-PF 无 BPE 的总体偏好 0.81 ± 0.36 高于 ABC 无 BPE 的 -1.40 ± 0.42，也高于 MIDI REMI+ 5k 的 -0.50 ± 0.35。在作曲家分类同一划分与准确率指标下，MxlTok-MF 无 BPE 的 0.769 高于 MIDI REMI+ 无 BPE 的 0.721，也高于 ABC 无 BPE 的 0.707。主要代价是 10k BPE 多数情况下弱于 5k，Octuple 池化嵌入未能处理 MusicXML 新增表达词元而落后，伴奏检索与人类听感中 BPE 未带来一致增益，作者将其归因于全序列级 BPE 破坏小节边界而非小节级 BPE。

**适用边界与深读导览：** 结论成立前提是古典与民谣为主的 R∩D 高评分小规模数据、20M 参数量级与 2048 词元生成长度，以及平均 Gold-MSI 5.5 的偏音乐经验听众样本，未覆盖大规模模型、跨流派泛化与实时部署约束。深读时值得核查记谱信息究竟在何种任务中最不可替代，序列化顺序为何在理解与生成上呈现互补偏置，以及压缩词表何时从增益转为过参数化，同时以表格数值为准核对听感维度归属。

🔗 **开源资源**

- 论文所列链接：<https://github.com/andreamust/MxlTok> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 42. [乐评如何补上标签描述够不着的复杂音乐查询](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-386-4de9d44adc/)

> 英文题目：*[AllMusicCaps: Album Reviews as Complementary Supervision for Music CLAP](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-386-4de9d44adc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) → [音乐文本检索](/audio-research-portal/papers/?concept=task.music-text-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[正则化](/audio-research-portal/papers/?concept=method.regularization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_386.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ZB4X3AlvvbzOUVmLfMlhjVgqg9qgONki&export=download)

👥 **作者与机构**

- Pablo Alonso-Jiménez：Music Technology Group, Universitat Pompeu Fabra, Barcelona
- Xavier Lizarraga-Seijas：Music Technology Group, Universitat Pompeu Fabra, Barcelona
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona
- Dmitry Bogdanov：Music Technology Group, Universitat Pompeu Fabra, Barcelona

📌 **核心摘要**

**问题与瓶颈：** 文本到音乐检索要求以自由文本查询在音乐库中排序音频，音频侧为 10 秒、24 kHz 采样片段，文本侧为描述风格、情绪、乐器与场景的语句。当前主流音乐对比语言音频预训练 (contrastive language-audio pretraining, CLAP) 多依赖由标签集或网页检索经大语言模型改写的字幕，这类字幕准确客观但表达狭窄，缺少叙事 framing 如 feels like、评价性形容词如 raspy vocals 与场景描写，难以覆盖 Song Describer 中人类撰写的复杂查询。另一瓶颈在训练配方层面，常规做法只投影音频编码器末层并以 InfoNCE 对比损失对齐，嵌入空间各向异性不利于可探测性，且大批量负样本与文本编码器是否冻结的权衡不明。

**核心思路与方法架构：** 与最接近的四库混合基线相比，实质增量是保留 LP-MusicCaps、M4-RAG、Freesound 与 Pro Sound Effects 混合训练，只增补由 AllMusic 专家乐评蒸馏的 AllMusicCaps 字幕，并将末层投影改为全层可学习加权求和、在 InfoNCE 上附加 SigReg 正则。以 The Thrills 的 Big Sur 一轨为例，YouTube 标题、Discogs 风格 Rock 与原始乐评一同送入 Qwen 2.5-32B，先抽取专辑级与歌曲级原话，再结合 YouTube 标签重写为短句。10 秒片段送入 78M 参数的 OMAR-RQ 卷积与自注意力结合编码器，12 层表示加权求和后平均为单一向量，与 110M 参数的 all-MPNet-base-v2 文本向量经线性头映射到 512 维共享空间，以温度缩放点积对齐。预训练与字幕训练按冻结或放开文本编码器划分更新边界，推理为离线全曲检索而非流式因果，以叙事寄存器补充标签盲区并以各向同性约束改善可探测性。

**关键实验与核心代价：** 在 Song Describer MRR ↑ 上，基线为 15.1，基线加 AMCQuotes 为 18.8，高于前者，收益集中于叙事与评价性复杂查询。在 MusicCaps 同一指标上，基线为 7.2，基线加 AMCQuotes 为 7.3，高于前者，基本持平。在音频编码器层选择上，DimSim 相似度排序准确率 (accuracy, Acc) ↑ 从末层 12 的 74.3 变为全层加权求和的 83.0，高于前者，而 GTZAN 零样本 Acc ↑ 从 87.1 变为 85.4，低于前者，显示检索与相似度收益伴随部分分类回落。评论单独使用在多数列低于混合，例外为 AMCStruct 在 Song Describer MRR ↑ 为 15.4，高于基线的 15.1。代价侧每模型字幕训练约 36 小时占用 8 张 Nvidia H100 64 GB GPU，且多数配置在 20 k 至 60 k 步早峰后非探测任务回落，本工作为检索与分类评测，未做人工主观听测。

**适用边界与深读导览：** 结论成立前提是与现有音乐与环境声字幕混合使用，单独使用乐评字幕在多数指标下不敌混合，且收益集中于叙事、评价与场景 framing 占优的 Song Describer 复杂查询，在录音质感词占优的 MusicCaps 上基本持平，在 MTG-Jamendo Instrument 乐器探测上未超最强外部基线。乐评幻觉的量化留待未来工作，数据集与权重仅限非商业科研，论文未提供音频试听页与部署时延实测。值得深读的是乐评叙事寄存器何时补足标签盲区、何时引入专辑级噪声，以及各向同性约束在检索与可探测性之间如何随训练步数与文本编码器冻结状态权衡。

🔗 **开源资源**

- 论文所列链接：<https://github.com/mtg/allmusiccaps/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 43. [RNGen 把罗马数字分析改写为生成任务的第一步](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-405-d16031681d/)

> 英文题目：*[RNGen: A Large Language Model Approach to Roman Numeral Analysis Toward Explainable Harmonic Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-405-d16031681d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_405.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1RloqKU2G2Plk4PM5OB4-ZR2h0KG7yCKv&export=download)

👥 **作者与机构**

- Hewei Gao：School of Computation, Information and Technology, TU Munich, Germany；Department of Applied Mathematics and Computer Science, TU Denmark, Denmark
- Tim Beyer：School of Computation, Information and Technology, TU Munich, Germany
- Xiaoxuan Wang：College of Humanities, École Polytechnique Fédérale de Lausanne, Switzerland
- Martin Rohrmeier：College of Humanities, École Polytechnique Fédérale de Lausanne, Switzerland

📌 **核心摘要**

**问题与瓶颈：** 罗马数字分析用于从符号乐谱推断和弦的调性功能，其输入是携带拼写音高与节拍位置的音符序列，输出是依附于局部调的罗马数字标记与和弦属性，同一片段常允许多种音乐上合理的解读。以往主流路线把该任务压缩为按音符起始点逐点分类，多采用丢失异名拼写差异的钢琴卷帘表示，并对经过音等非和弦音强行贴上和声标签，这与人类按乐句跨度评估功能并排除非和弦音的工作流不一致。分类式系统只输出封闭标签集合中的离散标签，没有自然机制说明选择该标记的调性依据与和声证据，因而难以支撑需要理由的可解释和声分析。

**核心思路与方法架构：** 与最接近的 RNBert 分类基线相比，RNGen 保留符号编码器提供的领域理解，把输出从封闭词汇分类改为开放式生成，并用轻量投影桥接大模型以获得自然语言生成能力。沿一条乐句切片样本追踪，输入音符先经新增临时记号属性的九元组切分方案切分，即原文的 Octuple+，其中新增属性与原有 MIDI 音高共同恢复拼写音高，编码器输出上下文嵌入后经两层 MLP 投影映射到 Qwen-2.5 Instruct 系列大模型的隐空间，大模型再结合任务提示自回归生成按局部调分组的 JSON 分析，内容包含时序位置、罗马数字、拼写和弦音及其音级功能角色。训练统一采用交叉熵目标，仅更新音乐编码器、投影器与大模型中的 LoRA 适配器，合计约占总参数的 2%，其余大模型参数冻结，新增拼写通道以下采样层零初始化起步以保留预训练状态。拼写保留直接回应异名信息丢失，乐句级建模与分阶段监督则回应逐起始点分类与缺乏理由链条的问题。

**关键实验与核心代价：** 在 P.DCML 测试集上，RNA 准确率方面 RNGen 7B 为 52.85%，高于复现的 ChordGNN+Post 的 48.38%，但低于 RNBert 分类器的 64.49%，表明生成式框架具竞争力但尚未取代专用分类器。同系列比较中 RNGen 14B 的 RNA 准确率为 54.60%，高于 7B 的 52.85%，作者指出音级分量未单调提升，7B 到 14B 增益收窄。分阶段消融显示直接 SFT-RNA 仅为 29.44%，加入局部调预测微调后升至 50.18%，再加入混合中间任务的完整流程达到 52.85%，原文报告相对两阶段在 K、Q、D、I 上分别高 1.13、2.33、3.01 和 1.80 个百分点。音乐适配方面，7B 上 Octuple+ 把拼写敏感的和弦音 F1 从 71.34% 变为 73.90%，音级功能对 F1 从 61.08% 变为 64.05%，乐句切片在局部调任务上为 79.46%，高于小节切片的 73.90%。投影器玩具任务上位置、分组与联合准确率分别为 99.51%、99.74% 和 99.35%。本任务为符号分析，无人工主观听测，原文亦未披露训练时长、显存占用与推理时延等部署代价。

**适用边界与深读导览：** 结论成立依赖于有乐句标注的 P.DCML 划分与统一的起始点对齐口径，作者明确表示模型尚未产生经验证的解释，仅是朝向可解释分析的基础框架，跨曲库泛化与专家理由监督仍缺失。后续设计可在更紧凑的起始点级表示、更大规模多样的标注与理由配对数据上继续验证。值得深读的线索是分阶段监督如何把调性 grounding 与和声证据解耦，以及拼写信息与编码器领域适配各自在音级与质量误差中的分工与天花板。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Hurwitzzz/RNGen> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：MIT

- 数据相关资源：<https://github.com/Hurwitzzz/RNGen> — 链接可访问（HTTP 200）；许可证：MIT

- 论文所列链接：<https://doi.org/10.5281/zenodo.10171721> → <https://zenodo.org/records/10171721> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 44. [反复风格转换为何收敛，循环吸引子、路径依赖与听感分歧](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-422-81a8a2c771/)

> 英文题目：*[Cyclic Attractors in Iterated LLM-Based Symbolic Music Style Transfer](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-422-81a8a2c771/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_422.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1LMHvmmFDxExaeo4E_kTKUX_85Z8T23o8&export=download)

👥 **作者与机构**

- Jiarui Li：University of Edinburgh
- Mark Liberman：University of Pennsylvania

📌 **核心摘要**

**问题与瓶颈：** 符号音乐风格迁移指将一段 MIDI 符号音乐从源风格转换为目标风格，同时保持大致内容与长度的操作，涉及音高、节奏、和声与乐句结构的多尺度层次依赖。现有主流路线多按单次生成评测，判断一次输出是否满足目标约束，忽视作曲实践中反复修订、重复提示与多次变换的常见用法。语言领域已发现重复改写与多轮传递会收敛到吸引子状态，但音乐并非文本改写的直接类比，其层次依赖使长期行为难以从单次质量外推。本文追问重复调用大语言模型进行符号风格迁移时，轨道是保持开放还是进入有界循环吸引子，终点是否依赖起点风格，以及终点分布是否随模型族系统偏移。

**核心思路与方法架构：** 与最接近的单次指令迁移相比，实质增量不是提出新生成器，而是将迭代迁移形式化为离散动力系统并定义可检验的几何诊断，保留冻结大语言模型的零样本算子与单一固定指令模板。任取一个 20 秒源文件窗口作为初始状态，编码器将其转为紧凑管道分隔文本，记录拍号、调性、速度与声部分别保留时值与力度分辨率，模板限定转为命名目标风格并保持格式与大致长度，冻结的大语言模型完成改写后由解码器恢复为 MIDI，再以该输出为下一轮输入，在循环实验中交替目标，在链式实验中轮转三种风格。风格几何借助语言音乐对比预训练表示 CLaMP2 计算每轮单样本 Fréchet Music Distance 约简，即到候选风格参考中心的平方距离，汇成风格距离向量，并用目标减去其他候选均值的风格边际判断单步是否趋向目标，用后半程轨道直径除以前半程的轨道直径比判断收缩，小于 1 表示收缩。相同任务编号在两个模型间共享同一初始窗口以配对比较，另设无指令的格式匹配往返基线以分离文本编码自身的信息损失，全程无参数更新，采样温度为 0.7，补全上限为 1800 词元，解析失败时仅做一次同模板修复重试。

**关键实验与核心代价：** 在 110 条轨迹第 0 步到第 1 步的单次算子检验中，79.1% 的轨迹风格边际向目标移动，中位数为 -69.9 个 FMD 单位，单侧 Wilcoxon 符号秩检验 p = 6.4×10^-13，而格式匹配无指令基线在 n = 24 时仅 50.0% 移动，中位数为 +0.1，p = 0.39，表明位移来自指令而非文本往返。在 Block 1 西方古典与中国流行循环中，24 任务 × 6 轮条件下，轨道直径比 OpenAI 为 0.87 [0.67, 1.08]，DeepSeek 为 0.73 [0.51, 1.02]，相邻步长后半小于前半的配对检验均为 p = 0.006，逐轨迹收缩率分别为 15/24 与 21/24。在 Block 5 英国民谣与中国古典跨文化循环中，汇合 n = 38 条件下，沿英国民谣坐标终点减起点投影中位数从英国民谣出发为 +100.6 [+73, +130] 个单位，从中国古典出发为 -50.0 [-89, -11]，全文统一负值表示向该坐标靠近即距离减小，正值表示远离，Mann-Whitney 检验 p = 1.62×10^-5，分模型仍均为 p = 0.002，呈现路径依赖。在 Block 1 终点分布中，OpenAI 16/24 以西方古典距离最低为主，DeepSeek 16/24 以中国流行最低为主呈镜像翻转，终点西方古典距离 DeepSeek 比 OpenAI 高 90.2 个单位，p = 1.19×10^-6，42 名听众的成对听辨在 272 个非并列试次中 78.3% 选后轮更像目标，p < 10^-20，在 149 个非并列试次中 75.8% 选 DeepSeek 中国残留更强，p < 10^-10，与几何一致，但在西方古典方向 159 个非并列试次中仅 15.1% 选 OpenAI，84.9% 选 DeepSeek，与几何预测反向。代价上 DeepSeek 中位步长约为 OpenAI 两倍，总生成调用为 732 次，原文未披露硬件耗时与参数量，听测均为人工成对判断，未使用神经代理指标。

**适用边界与深读导览：** 结论成立依赖单一紧凑文本编码与单一固定指令模板，仅覆盖两个闭源模型族的冻结零样本推理，未涉及开放权重模型、其他编码或提示策略，渲染音频经 FluidSynth 合成可能偏重宏观结构而抑制发音细节，听众对西方与中国风格的熟悉度不均衡本身构成测量的一部分，不能将模型族特异性偏移直接解读为训练数据度量。仓库提供音频示例、完整模板、分块统计与代码，可对照试听几何收缩与感知背离的现象。值得深读的线索是轨道直径收缩与周期轨道解释如何共存，远近风格对中路径依赖与算子吸引为何此消彼长，以及可扩展几何诊断何时能替代人工听辨而何时必然与听感反向。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 45. [超越钢琴的跨乐器 MIDI 力度估计](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-433-cdd6fc69af/)

> 英文题目：*[Beyond Piano: Cross-Instrument MIDI Velocity Estimation via Differentiable SoundFont Proxies](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-433-cdd6fc69af/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_433.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1GcyYURUfIQgbhmB0X2Suq20Yrh_C6hhd&export=download)

👥 **作者与机构**

- Zhanhong He：University of Western Australia, Perth, Australia
- Hanyu Meng：University of New South Wales, Sydney, Australia
- David Huang：University of Western Australia, Perth, Australia
- Roberto Togneri：University of Western Australia, Perth, Australia

📌 **核心摘要**

**问题与瓶颈：** MIDI 力度是逐音符的表情控制参数，决定渲染时的幅度与音色，但多数公开 MIDI 文件缺失与人演奏对应的力度，常被默认记为 64 而丢失表情信息。钢琴可依靠带传感器的 Yamaha Disklavier 获得 MAESTRO 这类带力度标签数据，吉他等乐器只有音频与对齐音符而无力度标签。力度效果随乐器与录制条件变化，且与踏板、连续控制器和混响等控制混叠，因此不能被响度测量直接替代，而波形级合成监督又易受音色与房间声学失配干扰。

**核心思路与方法架构：** 本文保留在钢琴上以真值监督预训练的速度估计器 VeloEst，把目标乐器适配定义为预测渲染条件力度，使其渲染动力学匹配真实录音动力学。输入为 22050 Hz 单声道音频按 100 fps 计算的对数梅尔频谱，FFT 尺寸为 2048，跳长为 221 个采样并加 Hann 窗，结合对齐的音高、起始与时值输出 [0, 1] 区间的力度，适配时只更新 VeloEst 而冻结后端。Diff-Synth 路线用冻结的乐器相关可微合成器渲染波形并计算多尺度频谱损失，Diff-SFProxy 路线用冻结的 Transformer 代理预测音高条件谐波能量 PHE 与起始窗谱通量 OSF，再与真实录音提取值计算损失，使梯度集中于强度与起振线索，其中代理为 6 层编码器，维度为 256，约 4.9 M 参数，默认处理 5 s 片段与最多 64 个音符，并以防坍缩与饱和正则约束力度分布。

**关键实验与核心代价：** 在 GAPS 测试集上以原文指标 rBSSL 比较，提议的 Diff-SFProxy 为 0.794，高于平直力度 64 的 0.737。在 FL 数据集上以同一原文指标 rBSSL 比较，Diff-SFProxy 为 0.777，高于 5 s Diff-Synth 的 0.646，也高于平直力度的 0.714，表明参数级监督在两个吉他集上均最优而波形监督出现退化。在 MAESTRO 测试集上以原文指标 MAEVelo 比较，钢琴预训练 VeloEst 为 3.9，低于 Diff-SFProxy 适配后的 10.5，作者明确将其定位为非力度监督是否指向正确方向的检查，而非超越监督。受控反演诊断中，吉他 5 s 代理域内初始误差为 34.6 个 MIDI 单位，恢复后为 9.1，增益为 73.7%，说明代理梯度指向真值方向。代价是适配依赖钢琴预训练先验与人工试听挑选 SoundFont，10 s 代理增加训练成本而无进一步增益，本文未做人工主观听测，仅用 Bark 尺度响度相关性等客观指标评估。

**适用边界与深读导览：** 恢复的力度是相对于所选 SoundFont 的渲染条件力度，会吸收其他控制的影响，不是录音声学性质的规范真值，评估需对渲染器校准鲁棒并对表情差异敏感。代码仓库已给出，可对照复现代理训练与适配流程。建议深读时重点核查响度参数监督为何比波形监督更少受到音色失配干扰，以及防坍缩与饱和正则如何防止力度坍缩。

🔗 **开源资源**

- 论文所列链接：<https://github.com/zhanh-he/sfproxy-velocity-estimation> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 46. [仅用整段配对学会谱面位置与演奏时刻的帧级对应](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-444-ffc85733a0/)

> 英文题目：*[Local Multimodal Music Alignment from Global Supervision](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-444-ffc85733a0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.5/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_444.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1th0R-3wdGgUZAZaeihUP4w16xhkgbniM&export=download)

👥 **作者与机构**

- Irmak Bukey：Carnegie Mellon University
- Zachary Novack：University of California San Diego
- Jongmin Jung：Neutune
- Dasaem Jeong：Sogang University
- Chris Donahue：Carnegie Mellon University

📌 **核心摘要**

**问题与瓶颈：** 本文处理演奏音频到乐谱图像的跨模态对齐，输入为约 20 秒的演奏音频片段与 224 × 224 像素的乐谱图像，输出包含片段级全局配对与帧级局部对应，即每个音频时间帧对应哪个图像块。全局监督易得，IMSLP 可提供乐曲级配对，YTSV 可提供数小节级配对，而局部监督需专家逐音符标注，难以规模化。主流对比学习采用先池化后融合，局部特征被压缩为单一全局向量后才算余弦相似，导致帧级结构丢失，在帧级对齐上仅得 16% 的 Top-1 准确率。序列到序列翻译虽能给出注意力对齐，但检索需 |Q| × |R| 次前向，失去对比学习 |Q| + |R| 次的效率。

**核心思路与方法架构：** 与最接近的全局对比基线相比，本文保留 InfoNCE 对比目标与预训练编码器，仅把相似度从池化后单点积改为先融合后池化的 Sinkhorn 加权和，并以混合损失兼顾全局与局部。以一条 20 秒片段为例，乐谱图像切分为 N 个图像块，方形像素组如 7 × 7，音频被切为 2 段 10 秒分别编码后拼接为 256 个音频帧，示例帧长如 78.1 ms，两种局部特征经各自线性层映射到共享 d 维空间后逐对算余弦相似得到 N × M 矩阵 Fij。训练时对 Fij 做 K 轮行列交替 Softmax 的 Sinkhorn 迭代得到双随机软对齐矩阵 Aij，再以对应位置加权求和得到局部相似 SLij，全局分支仍用池化向量余弦 SGij，两者以 L = αLL + (1 − α)LG 联合训练，其中 α ∈ [0, 1]，实验取 0、0.5、1 三档。编码器由预训练 CLIP ViT 与 LAION-CLAP HTSAT 初始化后微调，投影层细节与冻结范围原文未说明，推理为离线整段比对，直接用投影后帧特征余弦取最大做对齐，不再运行 Sinkhorn，从而保留 |Q| + |R| 次编码效率。

**关键实验与核心代价：** 在 MSMD 帧级对齐上，同为 Same Piece + Positive Mutations 批策略时，FuSiLi 混合模型 Top-1 准确率为 0.30，高于同批全局基线的 0.16，而引言报告的平均 MRR 为 FuSiLi 43.5%，略低于基线的 43.8%，原文未说明平均权重与覆盖数据集明细，此处仅转述。在全曲 Point-and-Retrieve 上，引言报告 I2A 为 13.91% 对 1.33%，A2I 为 14% 对 5%，表 1 同配置四舍五入为 0.14 对 0.01 与 0.14 对 0.05，属精度差异而非矛盾。消融显示同批同混合权重下把 FuSiLi 换为全和余弦相似后局部 Top-1 从 0.30 降为 0.02，同时 YTSV 检索崩溃，证明 Sinkhorn 加权不可或缺。代价方面，FuSiLi 每轮训练为 3.44 GPU 小时，高于基线的 0.91 GPU 小时，约 3.8 倍开销仅发生在训练，推理去 Sinkhorn 后由 37 ms 降为 5 ms，硬件型号原文未说明。

**适用边界与深读导览：** 结论依赖合成训练与评测，训练用 PDMX 约 40K 首的 8 小节重叠片段渲染，局部评测用 MSMD 的 423 首 5337 个乐谱体系映射，域外仅验 YTSV 弦乐四重奏 542 个片段，且超 20 秒片段被丢弃，A2I 判定允许垂直方向 ±1 块容差。未覆盖长曲整首直接训练、强表情自由速度真人录音的大规模检索、在线实时跟谱与符号 MIDI 输入场景，论文提供的示例页可对照 FuSiLi 与基线在谱面热点上的差异，但不宜据此推断听感优劣。值得深读的是同一批策略下 Sinkhorn 与求和余弦的反差、α = 0、0.5、1 三档对检索与对齐的权衡，以及同曲 hard 负例为何提升局部却在随机批下受数据多样性下降拖累。

🔗 **开源资源**

- 论文所列链接：<https://github.com/irmakbky/fusili> — 链接可访问（HTTP 200）

- 论文所列链接：<https://irmakbky.github.io/fusili/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 47. [主音未知时如何以循环互相关实现可解释的阿拉伯麦卡姆识别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-472-1384674fa4/)

> 英文题目：*[Musicologically Interpretable Deep Learning Framework for Arabic Maqam Identification and Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-472-1384674fa4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_472.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1e6n0PdlZ_E25t5ebElsSJkoOUIV0bSPR&export=download)

👥 **作者与机构**

- Joseph Bakarji：Department of Mechanical Engineering, American University of Beirut, Lebanon；Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon
- Khyam Allami：Department of Mechanical Engineering, American University of Beirut, Lebanon；Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon
- Mohammad El Asal：Department of Mechanical Engineering, American University of Beirut, Lebanon
- Dany Abou Jaoude：Department of Mechanical Engineering, American University of Beirut, Lebanon

📌 **核心摘要**

**问题与瓶颈：** 阿拉伯 maqam 是特征音程随地域传统变化、不服从平均律或固定基准频率的旋律调式体系，识别需同时判定音高分布归属与主音位置，主音即调式起始与归位音高，是归一化的锚点。在 619 个录音、7 个音阶互异调式家族的统一语料上，已知主音的 Oracle / 理论上限条件下随机森林已达 91.8%，二维卷积网络达约 94%，而无主音归一化时仅 68.2%。敏感性分析显示主音每偏差 25 音分约损失 8 个百分点直至 100 音分，无标签联合模板匹配在 50 音分以内仅 48% 正确且 60% 错误恰偏离纯四度约 500 音分，揭示主音与调式互为因果而难以分步估计。

**核心思路与方法架构：** 核心直觉是取消显式主音估计，将主音编码为循环互相关移位维上的隐变量交由网络隐式消解。流程经 pYIN 提取基频轮廓并保留 60-800 Hz，在对数频率轴上构造八度折叠直方图，按发声帧等分为 20 个比例窗口并做 L1 归一化，形成兼顾音高与相对时序的表征。对该直方图与理论模板做循环互相关得到响应张量，其中模板 k 在移位 s 处得分对应假设主音在 s 时的匹配度，再送入循环填充残差网络学习非线性映射，所选配置为 8 个 maqam 加 28 个 jins 共 36 通道、基宽 64、2 个残差块、丢弃率 0.4，输入为 (N, 36, 20, 30)、分辨率为 40c/bin，全程限定于单一 Ronzevalle 1904 调律系统。

**关键实验与核心代价：** 在 619 个录音、7 个调式、5 折交叉验证下，36 模板 MaqamNet 在无任何主音信息时达到 89.0%，高于无主音归一化基线 68.2%，低于已知主音 Oracle / 理论上限约 94%，而原始互相关取最大值无学习仅 36.3%，说明模板响应本身不足而残差架构带来实质提升。分库看 Maqam-478 古兰经诵读达 97.6%，高于 Oud 即兴 71.2% 与开罗大会历史录音 70.2%，困难子集相对提升更大。8 通道消融中理论模板初始化 87.0±0.7% 与随机初始化 86.3±0.6% 分布重叠，证实架构而非初始化驱动性能。代价上更严格留验证集协议下 MaqamNet 为 81.7%，高于同期基线 62.2%，模型最高达 716K 参数且该协议下训练测试差距约 17%，绝对值回落主要来自验证选轮与训练量减少及约 4 个百分点的折间波动。

**适用边界与深读导览：** 结论仅在音阶互异家族、单一调律系统与纯音高表示下成立，未覆盖同音阶仅靠进行规则 sayr 区分所需的循环或注意力时序建模，未评估跨调律集成与音色线索，也缺乏专家 jins 标注对可解释发现的直接验证。Maqam-478 占语料 68%，但每录音音级熵约 6.0 比特与 Oud 相近，而类内减类间余弦相似度为 +0.13，远高于 Oud 的 +0.003，且仅用该库训练在严格协议下仍得 95.0% 且差距在 5 个百分点以内，证实近天花板精度源于诵读绝对音高标准化而非过拟合。后续宜在平衡采样与更大规模多传统语料上检验泛化，并核查移位维窄带或多峰注意力究竟反映音程签名还是结尾归主音 qarar 等表演惯例的混合影响。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Music-Intelligence-Lab/DiArMaqAr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 48. [小提琴实时转录与跟谱：全因果转录器如何支撑符号级跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-509-0ba754c148/)

> 英文题目：*[STRAdi: Real-Time Violin Transcription for Score Following](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-509-0ba754c148/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[RNN](/audio-research-portal/papers/?concept=method.rnn)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_509.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ZSZO8TyOabiDinPXkCOZIqkQD_XLEr7q&export=download)

👥 **作者与机构**

- Sein Lee：Graduate School of Culture Technology, KAIST, South Korea
- Jiyun Park：Graduate School of Culture Technology, KAIST, South Korea
- Juhan Nam：Graduate School of Culture Technology, KAIST, South Korea

📌 **核心摘要**

**问题与瓶颈：** 小提琴转录需将独奏波形转为离散音符的音高、起音与偏移，乐谱跟随需将演奏实时对齐到乐谱节拍位置。小提琴起音弱且非打击性，频谱包络随演奏技法变化大，揉弦与滑音造成连续音高漂移，使起音与偏移边界模糊。已标注小提琴语料远小于钢琴，既有小提琴模型多为离线处理，无法满足实时练习与自动伴奏需求。基于色度或频谱特征的音频跟随器依赖连续音高线索，在弱起音与小提琴长期休止时失去锚点，残余能量还可能触发错误推进。

**核心思路与方法架构：** 与最接近的 Kong 等人高分辨率钢琴 CRNN 基线相比，STRAdi 保留 4 卷积块加双层门控循环单元主干与起音、偏移、帧多头结构，将速度分支替换为基频显著性分支以刻画连续音高，并将短时傅里叶变换、卷积与循环单元全部改为因果形式。对数梅尔谱指将波形压缩为时频输入的表示，门控循环单元指建模时序依赖的循环结构，基频显著性指估计连续音高分布的辅助输出。输入对数梅尔谱经 4 个独立因果卷积循环网络分别输出 \(T \times 58\) 的起音、偏移、帧预测与 \(T \times 580\) 的 10 音分分辨率基频显著性，帧分支再由独立门控循环单元融合分离后的起音与偏移预测精炼。推理时以单窗音频缓冲与持续循环隐状态保持块间连续，卷积块内以组归一化代替批量相关归一化以稳定流式推理。模型内在延迟为 128 ms，不含分块等待，转录输出的离散音符事件实时送入符号跟随器，从而将对齐解耦为符号匹配而非音频特征匹配。

**关键实验与核心代价：** 在 104 个文件加权平均的总体转录上，在线 STRAdi 的 F1 为 67.3%，自家非因果离线对照为 68.5%，前者略低于后者。在同一总体上，在线 STRAdi 的 F1 为 67.3%，VioPTT 为 67.1%，前者与后者基本持平。在同一总体上，在线 STRAdi 的 F1 为 67.3%，MUSC 为 57.5%，前者高于后者。在 Bach10 子集上，在线 STRAdi 的 F1 为 77.4%，MUSC 为 64.8%，VioPTT 为 69.9%，前者高于后两者，论文同时报告在线模型 URMP 的 F1no 为 94.6%。在 URMP 上以在线动态时间规整跟随器评估时，STRAdi 输入的跟踪率为 85.3%（29/34），音频输入为 23.5%（8/34），前者高于后者。在 KRAISLER 上，STRAdi 输入为 95.0%（57/60），音频输入为 43.3%（26/60），前者高于后者。流式实时系数以处理时间除以演奏时长定义，STRAdi 单独在 GPU（RTX 2080 Ti）上为 0.0323，在 CPU（Apple M5）上为 0.3009，均低于 1，完整管线开销仅小幅增加。因果代价上，将中心短时傅里叶变换放回因果模型会使总体 F1 从 67.3% 变为 62.4%，去掉基频头会变为 66.7%，论文不涉及人工主观听测。

**适用边界与深读导览：** 结论在独奏小提琴隔离音轨与给定混音条件下成立，最具挑战的 KRAISLER 表现最低，颤音等装饰音会因转录出乐谱未显式记录的离散事件而误导符号跟随器。论文未覆盖现场演出实时跟随、其他旋律乐器迁移与 MusicXML 装饰标记融入管线的实测效果，相关讨论属于作者展望而非实测结论。深读可沿休止时无事件如何保持位置、因果上下文取舍与装饰音失配三条线索核查转录抽象何时帮助对齐、何时引入误导。

🔗 **开源资源**

- 论文所列链接：<https://github.com/seingreen/STRAdi> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pymatchmaker/matchmaker> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 49. [先分离后检测：五鼓件潜扩散如何同时给出可编辑鼓组与符号事件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-512-696d42f2eb/)

> 英文题目：*[Separate-and-Detect: Unified Drum Transcription and Stem Generation via Latent Diffusion](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-512-696d42f2eb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_512.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=11NJHVO860sPvdagzzs93v7Y8qJ2qq27s&export=download)

👥 **作者与机构**

- Wei-Han Hsu：Data Science Degree Program, National Taiwan University and Academia Sinica, Taipei, Taiwan；Institute of Information Science, Academia Sinica, Taiwan
- Chih-Cheng Chang：Institute of Information Science, Academia Sinica, Taiwan
- Bo-Yu Chen：Rhythm Culture Corporation
- Li Su：Institute of Information Science, Academia Sinica, Taiwan
- Yi-Hsuan Yang：AI Center of Research Excellence &#40;AI-CoRE&#41;, National Taiwan University

📌 **核心摘要**

**问题与瓶颈：** 自动鼓转录（Automatic Drum Transcription，将音频转为 kick、snare、toms、hi-hats 与 cymbals 等符号化打击事件）的输入是包含人声与和声乐器的全混合音乐，输出是多轨鼓点事件。主流直接事件预测路线从混合直接输出符号，无法还原可编辑的各鼓音频波形，难以支撑替换、分层与重混等制作需求。分离路线需先得到鼓主导信号再细分为 5 个子鼓组，各子组在时频上高度重叠，宽带镲片类纹理与变分自编码器压缩易造成跨鼓组泄漏与起振模糊。

**核心思路与方法架构：** 与最接近的直接预测基线相比，本文的实质增量是保留分离可编辑性并把转录推迟到波形后端，用 5 路联合生成的潜在扩散分离器替代单遍分类器，其余检测器与上游分离器均冻结。单条样本流为全混合输入先经固定的 Demucs 得到鼓主导信号，再送入多轨潜在扩散分离器，在紧凑变分自编码器（Variational Autoencoder，压缩梅尔谱的编解码表示）隐空间以混合隐变量加 5 个可学习音轨标记为条件去噪，解码为 5 组梅尔谱并经 HiFi-GAN 声码器（将声学特征转为波形的神经网络）渲染为波形。起振分支（Onset Branch，鼓励稀疏敲击包络的训练期辅助头）与音色分支（Timbre Branch，回归 7 维 DrumGAN 描述子的全局声学正则头，维度为亮度、硬度、深度、粗糙度、轰鸣感、温暖感与锐度）只附在 U-Net 倒数第二层解码特征上参与训练，推理时完全丢弃。每路波形独立送入冻结的 madmom 卷积神经网络起振检测器，按类阈值拾取峰值后合并为钢琴卷帘。

**关键实验与核心代价：** 在 MDB Drums 上以 50 ms 容差的事件 F1（越高越好 ↑）衡量，MSG-LD（+OB）在 kick 子组为 0.931，高于 ADTOF 的 0.851。在同一任务、划分与指标下，MSG-LD（+OB）在 snare 子组为 0.760，高于 ADTOF 的 0.752。在鼓源分离上以梅尔谱均方误差（mel-MSE，越低越好 ↓）的总体值衡量，Vanilla 为 1.88，低于 LarsNet 的 5.17。在分布保真度上以 Fréchet 音频距离（Fréchet Audio Distance，FAD，越低越好 ↓，用 VGGish 嵌入计算生成与目标的分布距离）的 5 类未加权平均衡量，MSG-LD（+OB）平均为 0.33，为 5 者最低，MSG-LD（+OB+TB）为 0.35，Vanilla 为 0.41。消融的双集平均总体 F1 显示 +OB 为 0.674，高于 Vanilla 的 0.667，而 +TB 为 0.662，低于 Vanilla，说明音色回归改变了重建与检测的权衡。代价是迭代采样在单张 NVIDIA RTX 6000 Ada 上生成 10 秒样本约需 25 秒，且 16 kHz 单声道限制了可恢复高频。

**适用边界与深读导览：** 结论成立前提是鼓主导信号质量可靠、检测器超参数仅在 MDB 训练划分调优后冻结并直接用于 ENST，未覆盖上游分离严重失真与密集 hi-hats 与 cymbals 混叠场景，论文配有代码与演示页可对照试听分离干净度与漏检。建议深读时紧扣训练期稀疏包络约束何时改善起振可检测性、何时因音色回归导致频谱模糊这一权衡主线核查分鼓组 FAD 与 F1 的背离。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ddman1101/Separate-and-detect> — 链接可访问（HTTP 200）

- 论文所列链接：<https://ddman1101.github.io/Separate-and-Detect-demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 50. [掩蔽扩散如何实现连贯的拍与下拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-98-c85a5dda39/)

> 英文题目：*[Masked Diffusion Enables Coherent Beat Tracking](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-98-c85a5dda39/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_98.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1dkV6ffBc6mX6wvpGqlhv1xe-YjKSoRaK&export=download)

👥 **作者与机构**

- Francesco Foscarin：机构信息未能从会议 PDF 纯文本可靠映射
- Filip Korzeniowski：机构信息未能从会议 PDF 纯文本可靠映射
- Richard Vogl：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 拍点跟踪输入为 30 秒对数梅尔频谱图，输出为每帧的拍点与下拍点二值激活，帧率为 50 fps，即 30 秒对应 1500 帧。现有主流路线以单次前向一次给出全部帧预测，隐含假设给定音频只存在唯一正确拍网格。当乐曲存在节拍层级歧义或多种风格上合理的拍位时，网络会混合竞争解释，产生训练数据中并不存在的无效输出，例如连续下拍与拍速加倍或减半的剧烈跳变。重型动态贝叶斯网络后处理以固定每小节拍数与有限速度变化强行平滑症状，却无法修复网络本身的不一致，且难以处理可变拍号、拍号切换与骤然变速。

**核心思路与方法架构：** 与最接近的 Beat This 单步基线相比，本文保留其卷积与方向性时频注意力前端加 6 层 RoFormer 主干，仅增加拍点与下拍点嵌入并改为迭代式掩码扩散推理，其余架构改动保持最小。频谱特征经前端编码后，与当前部分揭示的拍与下拍词元嵌入相加后送入 RoFormer，输出两路独立对数几率。训练时以掩码扩散目标随机遮蔽两通道，推理时从全遮蔽出发分 S 步按置信度揭示子集并回填，使模型先选定一种有效解释再连贯补全剩余序列。两通道各用 4 词元词表并以平方根维度缩放增强节拍输入，输出头拆为两路独立线性层，步间峰值拾取强制邻窗互斥与下拍必为拍点，约 25M 参数模型以集成平均对数几率改善置信度估计，冻结范围论文未说明，当前以离线整段推理为主。

**关键实验与核心代价：** 在 GTZAN 同一测试划分上，本文 8 步集成系统的拍点 CMLt 为 82.9 ± 0.4，高于 Beat This 的 79.8 ± 0.6，同集下拍 CMLt 为 76.4 ± 0.6，高于 Beat This 的 67.3 ± 0.8，同集下拍 AMLt 为 88.5 ± 0.3，高于 Beat This 的 79.1 ± 0.6，作者概括为下拍 CMLt 与 AMLt 上最高约 9% 提升。连贯性启发式上，8 步推理平均每轨连续下拍计数从 0.25 变为 0.02，平均每轨速度加倍或减半次数从 0.75 变为 0.119，20 步时进一步变为 0.06，而 GTZAN 标注对应为 0 与 0.033。代价上训练轮数从 150 变为 300，推理耗时约为 S 倍，集成则随模型数线性增加，即使单步推理仍优于非扩散版本，而集成在除拍点 F1 外改善其余指标并抑制多步退化。本文未做 MOS 类听感评测，以 mir_eval 默认参数的 F1 与 CMLt、AMLt 及启发式计数为据。

**适用边界与深读导览：** 结论在以 3 拍与 4 拍为主、少拍号变化的 GTZAN 及无 DBN 约束下成立，对三连音细分、复杂拍号、剧烈渐慢渐快与多标注歧义仍沿用单解假设的默认评测，作者承认需新协议与多标注数据。模型接受部分输出带来了人工校正补全与块自回归长曲一致性等实用可能，但长曲分段条件、跨层级切换控制与前端单次计算优化均未实测。值得深读的是独立双通道置信度如何避免训练推理失配，以及步间峰值拾取在稀疏下拍上的尺度校准是否在小众拍号上依然有效。

🔗 **开源资源**

- 论文所列链接：<https://github.com/fosfrancesco/md_beat_this> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 51. [以傅里叶调制求全局节律的轻量节拍跟踪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-105-d43a05a057/)

> 英文题目：*[FMANet: Efficient and Lightweight Beat Tracking via Fourier Modulation Attention](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-105-d43a05a057/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_105.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1tFW0X6XxM0uyDPiFMyJSat71bD3lO3HJ&export=download)

👥 **作者与机构**

- Ganghui Ru：College of Computer Science and Artiﬁcial Intelligence, Fudan University
- Yi Yu：Graduate School of Advanced Science and Engineering, Hiroshima University
- Wei Li：College of Computer Science and Artiﬁcial Intelligence, Fudan University；Shanghai Key Laboratory of Intelligent Information Processing, Fudan University

📌 **核心摘要**

**问题与瓶颈：** 拍点与下拍点跟踪的输入为原始音乐音频波形，输出为拍点与下拍点在时间轴上的离散时刻序列，为转录与结构分析提供时间骨架。主流 Transformer 路线把音频当作一般时序数据，用标准自注意力计算全部帧之间稠密交互，复杂度为 O(L^2)，其中 L 为序列长度，且缺乏对节奏周期性与节拍结构的任务先验。这一失配在长时音乐信号上造成与节奏无关帧之间的大量冗余计算，并迫使模型依赖数亿参数的通用骨干或大规模预训练音乐理解模型来换取精度。结果是在部署时出现性能与计算效率难以兼顾的系统性瓶颈，轻量模型则常因感受野不足而丢失长程节律一致性。

**核心思路与方法架构：** 本文保留端到端拍点与下拍点联合预测框架，把全局依赖建模改为频域可微调制，并保留局部卷积精修以直击周期先验缺失与二次复杂度根因。沿一条 30 秒原始波形样本看，信号先经一维卷积前端分层下采样与时间池化，得到 128 Hz 浅层特征 FS，通道维度 C 为 96，再交替经过 6 个傅里叶调制注意力与多尺度前馈块。傅里叶调制注意力负责全局周期建模，局部值通路对层归一化输入做一维卷积得到 V，全局通路经实数快速傅里叶变换、可学习复数谱卷积与逆变换得到 G，两路按 M 为 4 的时间补丁做逐元相乘融合，再叠加一维卷积实现的卷积位置编码并经一维卷积残差输出。多尺度前馈网络负责局部谐波与起振精修，对输入先做层归一化与跨通道一维卷积，再用 1×3、1×5 与 1×7 三路并行卷积同时覆盖不同时域感受野后拼接融合。训练用二值交叉熵加标签展宽拟合帧级激活概率，推理用 madmom 库中的动态贝叶斯网络把概率转为离散时间戳。

**关键实验与核心代价：** 在 GTZAN 独立测试集上，以 ±70 ms 容差与动态贝叶斯网络后处理为统一评测设置，FMANet 拍点 F-Measure 为 88.6，高于同设置 Beat trans 的 88.5，下拍点 F-Measure 为 76.3，高于同设置 Beat trans 的 71.4。同一划分下拍点 AMLt 上，FMANet 为 88.7，高于 Beat trans 的 84.4，拍点 AMLt 为 92.7，高于 Beat trans 的 92.2，表明在保持精度的同时实现跨节拍层级的一致增益。这一精度仅用 1.6M 参数与 2.2G FLOPs 实现，远低于 BeatFM 的 332.3M 参数与 178.6G FLOPs，以及 HingeNet 的 334.7M 参数与 179.2G FLOPs。GTZAN 消融显示，将 FMA 换为标准自注意力后 FLOPs 从 2.2G 激增至 15.4G，而 Beat F1 从 88.6 回落至 88.1，Downbeat F1 从 76.3 回落至 75.7，证明频域调制不仅更轻而且更适配节奏建模。去掉前馈网络后 Beat F1 从 88.6 跌至 82.4，Downbeat F1 从 76.3 跌至 72.7，而普通前馈网络仅恢复至 86.7 与 75.1，凸显多尺度局部分支对精确本地化的必要代价。

**适用边界与深读导览：** 上述结论在结构化流行节奏与 30 秒输入、128 Hz 特征分辨率及动态贝叶斯网络后处理条件下成立，在 SMC 非等时古典乐与极端速度变化上 Beat F1 回落至 60.8，作者归因于全局平稳周期先验与非平稳信号失配。Ballroom 稳定脉冲上 Beat F1 与 DownBeat F1 分别为 96.7 与 94.7，Hainsworth 上 DownBeat F1 为 78.7，说明结论对风格稳定性敏感而非全场景最优。深读应紧扣频域逐元乘法何以等价为全长循环卷积而不引入有效精度损失，以及全局周期建模与多尺度局部定位的分工在下拍点上是否稳定。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 52. [把自动混音改写为逐轨融入的序列决策](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-126-1d9ad5a642/)

> 英文题目：*[Rethinking Automatic Music Mixing as Sequential Stem Blending](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-126-1d9ad5a642/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) → [音乐混音](/audio-research-portal/papers/?concept=task.music-mixing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_126.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1s4VZHsiYVUK9N6KvhaEWReHNx18YHxrg&export=download)

👥 **作者与机构**

- Yen-Tung Yeh：GICE, National Taiwan University
- Chung-Jui Chan：GICE, National Taiwan University
- Yun-Ning Hung：Moises
- Yi-Hsuan Yang：GICE, National Taiwan University；AI-CoRE, National Taiwan University

📌 **核心摘要**

**问题与瓶颈：** 自动音乐混音以多路未处理茎为输入，输出在频率、空间、动态与响度上协调的立体声成品，茎指鼓或人声等单乐器录音，子混音指部分已处理茎的求和。现有并行路线在单次前向中联合处理全部 N 路茎，隐式系统直接预测成品，显式系统预测增益、均衡、压缩、声像与混响等固定效果链参数。固定茎数、固定乐器类型与预设效果拓扑构成表达上限，模型也缺少判断输入是否已处理得当的机制。并行结构还把茎排序视为干扰变量，缺少对中间子混音的检查与从任意位置启动的交互入口。

**核心思路与方法架构：** 本文把单遍映射拆为逐茎条件变换，每步只加工当前茎并累加到固定子混音。单步中，未处理茎 xk 与当前子混音 s(k-1) 经 Stable Audio Open 变分自编码器编码为茎隐变量 z0 与子混音隐变量 zs，整流流匹配模型在 zs 与元条件 Ck 约束下把 z0 输运到已处理茎隐变量 z1，再解码为 yk 并执行 s(k) = s(k-1) + yk。子混音隐变量在 2 个多模态扩散 Transformer 块中经双向联合注意力作为第二模态参与，元条件含两路综合响度及当前茎的流派与乐器类型，经多层感知机编码后由自适应层归一化注入全部变换块。训练以退化茎隐变量为源，推理以真实未处理茎隐变量为源，采用无噪声公式而不从高斯噪声启动；编码器与解码器是否冻结论文未说明。推理以零值隐向量初始化 s(0)，其余茎按随机顺序或鼓到贝斯到吉他到键盘到弦乐到人声到其他的领域顺序逐个混入，从而支持任意茎数且不依赖预设效果器集合。

**关键实验与核心代价：** 在茎混合基准上，300 个片段取自 MoisesDB 预留的 24 首，核音频距离（Kernel Audio Distance, KAD）FxEnc++ ↓ 上本文模型的 -0.01 低于 Raw-mix 的 1.42。在同一茎混合划分对比语言音频预训练（Contrastive Language-Audio Pretraining, CLAP）嵌入 ↓ 上本文模型的 -0.07 低于 Raw-mix 的 1.61。在全曲自动混音基准上，364 个片段取自与训练无重叠歌曲的 MedleyDB v2，CLAP KAD ↓ 上领域顺序版本的 6.52 低于 MEGAMI 的 10.11。在同一全曲划分均方根能量分布的弗雷歇距离（Fréchet Distance, FD）↓ 上领域顺序版本的 3.71e+01 低于 MEGAMI 的 1.28e+02。感知层面，18 名有音乐背景听众在摇滚、流行与爵士各 1 首的茎混合与全曲混音共 6 个样例上做 0 到 100 分的 MUSHRA 式听测，本文模型在 5 个样例及总体上中位最高，仅在全曲爵士例 6 上 DMC 中位略偏右反超。在神经代理指标上，茎混合生产质量（Production Quality, PQ）↑ 上本文模型的 8.104 高于 DMC 的 7.800。在同一代理指标全曲混音上，本文模型的 7.837 高于 MEGAMI 的 7.799，论文未给出具体中位数值与置信区间，且代理模型仅在单声道 16 kHz 上训练，属带限代理。代价侧，全曲混音音色平衡 FD ↓ 上 DMC 的 4.21e+01 低于本文领域顺序的 3.24e+02。全曲混音峰值因数 FD ↓ 上 Raw-mix 的 0.19 低于本文领域顺序的 0.81，作者将其解释为隐空间变换重塑频谱与动态的倾向，属作者解释而非隔离对照证实的因果。

**适用边界与深读导览：** 结论成立依赖退化合成覆盖真实混音问题，且训练仅模拟最后一步混合，早期稀疏子混音未被充分暴露，这也是作者承认的全曲音色与风格相似度落后的部分原因。排序影响最终风格，领域顺序在客观指标上优于随机顺序，可作为免训练的风格控制，但交互工作流与跨曲泛化仍需在演示页试听对照中检验，演示页仅提供音频样例而未公开代码。值得深读的线索是退化设计如何把混音决策逆转为可学习的声学问题，以及子混音上下文以何种方式约束单茎变换并带来排序敏感性。

🔗 **开源资源**

- 论文所列链接：<https://sequential-mixing-demo.vercel.app/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/SonyResearch/MEGAMI> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 53. [表现技法感知的吉他音频转指板谱工具解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-128-a7acd431c8/)

> 英文题目：*[TART: A Modular Tool For Technique-Aware Audio-To-Tablature Guitar Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-128-a7acd431c8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_128.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1jQlfI7laRqhn9cb7dKXJPoqsUNWzrys5&export=download)

👥 **作者与机构**

- Akshaj Gupta：University of California, Berkeley
- Hwi Joo Park：University of California, Berkeley
- Andrea Guzman：University of California, Berkeley
- Shamak Gowda：University of California, Berkeley
- Samhita Konduri：University of California, Berkeley
- Jiachen Lian：University of California, Berkeley
- Robin Netzorg：University of California, Berkeley
- Gopala Anumanchipalli：University of California, Berkeley

📌 **核心摘要**

**问题与瓶颈：** 自动音乐转录（AMT）指将录音转换为 MIDI 或指板谱等符号表示的过程，吉他转录要求从原始吉他音频波形输出含音高、起止时间、弦品位置与演奏技巧的可演奏谱。现有路线有三处失效，一是忽略滑音、推弦与打击等表情技巧，已有固定长度前馈分类器丢弃了区分相似技巧的时间动态。二是吉他具有音高冗余，即同一音高可在多组弦品组合上演奏，仅用符号音高序列无法利用弦径、张力与泛音结构带来的音色差异，导致指法不符合演奏者实际选择。三是多数模型仅在干净录音上训练，对电吉他拾音、失真与消费级噪声泛化差，混响抹平攻击瞬态或均衡去除关键谐波会直接破坏音高跟踪。

**核心思路与方法架构：** 与纯符号 Fretting-Transformer 基线相比，TART 的实质增量是保留 T5 编码器-解码器符号翻译主干并在其编码器侧前置逐音符音频嵌入，以音色线索消解音高冗余，同时保留变调夹与调弦条件词元。四阶段为串行流水线，第一阶段用高分辨率 CRNN 将 16 kHz 音频的对数梅尔谱图（100 fps，229 个梅尔带）映射为 MIDI 事件集合，结构不变而只改训练与后处理。第二阶段截取每音符音频块，按 22.05 kHz、FFT 窗 1024、23 ms 跳长提取 40 维 MFCC 加 40 维对数梅尔带加 12 维色度的 92 维序列并统一为 128 × 92 张量，送入时序 CNN-BiLSTM 得到九类技巧标签。第三阶段对同音符另取起始点附近 200 ms、64 梅尔带的对数梅尔谱经轻量 CNN 编码为音频词元，以连续块置于条件词元之后、MIDI 词元之前由自注意力融合，主干由 dmodel = 128、3 层扩大为 dmodel = 256、6 层、8 头、约 15M 参数并用门控 GELU，推理用束宽 4 的约束束搜索保证乐理与手展距。第四阶段合并技巧、弦品与 BeatNet 节拍估计后经 1/16 音符网格量化渲染为 MusicXML 谱，全链训练与推理划分按阶段分别说明，未说明流式或严格因果。

**关键实验与核心代价：** 在零样本音频到 MIDI 四基准平均 F50 ↑（起始容差 ±50 ms，音高容差 ±50 音分）下，TART 为 81.35%，高于最优前基线 Riley et al. 的 74.68%，正文称高 6.67 个百分点。分基准看，GuitarSet 上 Riley et al. 为 88.10 高于 TART 的 87.40，为唯一例外，正文写作 88.1% 对 87.4%，属精度差异；EGDB 上 TART 为 79.00 高于 68.90，Noisy GuitarSet 上 82.20 高于 74.20，Noisy EGDB 上 76.80 高于 67.50，正文称分别高 10.1、8.0 和 9.3 个百分点。在 Oracle MIDI 输入的弦品分配平均 Tab F1 ↑（要求起始、音高与弦编号同时正确）下，AudioFret 正文为 71.8%，表 5 Oracle 平均为 71.83，属精度差异，高于原始 Fretting-Transformer 的 63.3%，其中放大纯符号主干为 67.0%，正文称增益 3.7 与 4.8 个百分点，总计 8.5 个百分点，并报告音高准确率为 100.0%。统一九类技巧分类未见测试集上准确率为 97.4%，宏平均 F1 为 95.9%，高于 Stefani et al. 的 86.7% 与 71.6% 和 Fiorini et al. 的 64.3% 与 62.7%，参数量约 160K 少于 2.08M 与 3.70M。端到端 Tab F1 为 54.08%，低于 Oracle 的 71.83%，传播代价为 17.75 个百分点，论文仅用客观 F1 评价，未提及人工主观听测。

**适用边界与深读导览：** 结论成立前提是六弦标准调弦附近体系、单音符单技巧标注与 BeatNet 节拍估计基本正确，固定 1/16 音符网格、同弦冲突保留长音与 1 拍窗内配对规则在复杂节奏与和弦密集处可能误分组。未覆盖场景包括无音高打击音符缺失导致的下游无标注、推弦叠加揉弦等同时技巧、真实大混响与强失真下节拍误差放大的部署风险，噪声基准与增强器使用同族噪声加 EchoThief 脉冲卷积，可能带来乐观估计，论文未提及可试听演示页。深读时可沿同一音符追踪 MIDI 正确与否如何同时改变技巧与弦品两路输出，并核对音频条件增量是否仅在 Oracle 下成立以及 TabCNN 平均分母不同不可直接排名。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 54. [音频效果表征应记住处理本身还是记住处理后的声音](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-139-2a493a4959/)

> 英文题目：*[Exploring the Design Space of Representation Learning for Audio Transformations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-139-2a493a4959/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation)；[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_139.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=19e7cn27XWiWZONwTLzplAcD_XkXNonWt&export=download)

👥 **作者与机构**

- Sungho Lee：Department of Intelligence and Information, Seoul National University, Seoul, South Korea
- Marco A. Martínez-Ramírez：Sony AI, Tokyo, Japan
- Junghyun Koo：Sony AI, Tokyo, Japan
- Wei-Hsiang Liao：Sony AI, Tokyo, Japan
- Kyogu Lee：Department of Intelligence and Information, Seoul National University, Seoul, South Korea
- Yuki Mitsufuji：Sony AI, Tokyo, Japan；Sony Group Corporation, Tokyo, Japan

📌 **核心摘要**

**问题与瓶颈：** 面向内容的音频表示学习常忽视施加的处理，或经增广对其不变，而录制、混音与母带中的处理恰是塑造音色的关键。输入输出均为 44.1 kHz 立体声干声与处理后音频，论文区分两种目标，处理的表示需抽象掉声源内容，处理后音频的表示则保留内容，现有工作隐式二选一且模型、数据与评测各异，无法判断何种设计真正驱动行为。同一非线性处理链在不同声源上诱导不同的内容相关变换，使几何组织与探针可恢复性分离，残留的源泄漏因此部分不可避免。

**核心思路与方法架构：** 在同一音频编码器下并存变换嵌入 zT 与处理后音频嵌入 zy，并用处理一致性、描述对齐与前向预测等价三种目标联合整形，这是直击根因的核心直觉。以干声 x、处理器链 f 与参数化描述 P 为例，输出 y = f(x, P)，链长为 1 至 6，冻结的 Stable Audio Open (SAO) 编码器加 4 层 Transformer 可训练适配器输出 1024 维 zy，经 2 层逆预测器得到 1024 维 zT，描述编码器将类型嵌入与归一化参数映射为 1024 维描述嵌入 zP，前向预测器由输入嵌入与条件嵌入预测处理后嵌入。处理一致性拉近同处理不同源的 zT 并以同源不同处理为难负例，描述对齐将 zT 拉向内容无关的 zP，等价学习只在预测与观测的 zy 之间对比，全部编码器与预测器端到端训练。推理为仅用处理后音频的盲估计，每批以同处理跨源为正例、同源跨处理为难负例来阻断内容捷径。

**关键实验与核心代价：** 在 MUSDB 测试源与 67 个 Linux 插件、20 选 1、每条件 1000 回合的片段检索中，全组合平均准确率为 60.4%，高于 AFx-Rep 的 45.2%，跨乐器条件下全组合为 48.7%，高于 AFx-Rep 的 20.5%，方向均为越高越好。同干子组全组合 87.3% 与 AFx-Rep 87.7% 基本持平，同乐器子组单项处理一致性 83.8% 高于全组合 63.2%，作者报告处理一致性加描述对齐是检索最强二元组合，加等价到全组合略降。训练预渲染 1.5M 个 64 元组潜变量子批次，每步抽 16 个子批次组成 1024 批量，并从 16 秒潜变量段中裁 5 秒至 10 秒片段，风格迁移以立体声多分辨率短时傅里叶变换距离 (MRSTFT) 为优化替代目标，同干时变换嵌入 0.390 ± 0.010 与 AFx-Rep 0.393 ± 0.011 相当，跨源时作者报告变换嵌入以扩大差距胜出，指标越低越好且缺人工主观评测。

**适用边界与深读导览：** 结论成立依赖效果器归一化干声茎与结构化处理器描述，跨未见声源缺口远大于跨处理器实现缺口，无描述的真实插件需回退到处理一致性加等价。非线性处理器固有的内容相关性使变换嵌入仍残留可探针恢复的源信息，探针任务反而偏好信息更丰富的处理后音频嵌入，链长 6 以上、未见语种或现场录音、延迟与 RTF 部署成本均未验证。变换嵌入的优势在于面向处理的几何而非信息量，按需深读三种目标的不对称交互、盲与非盲对照与源泄漏必然残留的权衡，有助于理解这一分工何时成立、何时退化。

🔗 **开源资源**

- 代码相关资源：<https://github.com/SonyResearch/RLAT> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 55. [预训练音频编码器如何改进音频到总谱转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-164-896185ef3c/)

> 英文题目：*[On the use of Pre-trained Audio Encoders for Audio-to-Score Music Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-164-896185ef3c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_164.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Y-VtcP8uQn5g0FEdI1ZmGqT-J_V_tnyn&export=download)

👥 **作者与机构**

- Antonio Hidalgo-Centeno：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain
- Carlos Penarrubia：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain
- Jose J. Valero-Mas：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Alicante, Spain

📌 **核心摘要**

**问题与瓶颈：** 完整转录要求从声学录音直接生成包含调号拍号谱号声部结构等记谱要素的乐谱符号序列，与仅编码可听音高时值的 MIDI 类事件转录不同。传统多阶段完整转录管线分步估计节奏量化与声部分离，误差在阶段间传播。端到端音频到乐谱转录以单一编码器解码器映射声学输入到 \*\*kern 等高层符号序列，避免阶段传播并放宽严格时间对齐要求，但依赖大规模录音乐谱配对数据。此类配对标注需专家逐音校对，成本极高，现有研究被迫局限于受控曲目与合成音色，制约泛化。

**核心思路与方法架构：** 本文沿用 8 层 Transformer 解码器为参照的编码器解码器框架，解码器在所有情形下均从随机初始化全量优化，编码器按策略参与优化。声学录音按编码器要求以原始波形或对数梅尔频谱图输入，采样率原文未说明，经预训练编码器得到表示后按正文描述经聚合机制融合成统一特征序列，再送入解码器生成 \*\*kern 词表中的符号，含声部切换 `<COC>` 与乐谱步进 `<COR>` 等特殊符号。训练对应适配阶段，在标注集上优化转录损失，全量微调更新全部编码器与解码器参数，低秩适配冻结原始参数仅学习低秩增量与解码器，无适配冻结则仅优化解码器。推理对应转录阶段，对未见录音以前向计算输出预测符号序列，流式因果条件原文未说明，按离线整句处理理解。

**关键实验与核心代价：** 在弦乐四重奏合成语料 Quartets 的测试划分上，符号错误率（Symbol Error Rate, SER, 越低越好 ↓）上卷积基线 CNN 9.6% 高于音乐预训练 MERT 全量微调 2.7%。同一划分同一指标下 MIDI 维度的 MV2H（越高越好 ↑）上基线 85.2 低于 MERT 95.8。同一划分同一指标下记谱域 MUSTER（MUsic Score Transcription Error Rates, 越低越好 ↓）上语音预训练 Whisper 全量微调 42.0% 低于基线 43.6%，改进幅度保守且最优者并非 MERT。效率代价上低秩适配将可训练参数减少至多两个数量级，但 MERT 低秩适配 SER 5.8% 高于全量微调 2.7%，原文报告差距为 3.1 个百分点，音乐域编码器退化较小而非音乐域差距可达 6.3 个百分点。作曲家子组上贝多芬基线 SER 12.1% 高于 MERT 3.9%，仍约为海顿 2.1% 与莫扎特 2.1% 的两倍，说明风格窄化后增益保持但难度排序未变。全文仅用符号级指标，未设人工主观听测。

**适用边界与深读导览：** 结论成立前提为 FluidSynth 合成的两把小提琴中提琴大提琴四重奏片段、\*\*kern 词表 3,718 个、按乐曲划分的训练验证测试配比，未覆盖真实录音其他乐器编制与噪声混响场景。预训练目标影响的判断受编码器规模架构差异混杂，语音预训练 Whisper 仍具竞争力而 Qwen2-Audio 全策略劣于基线的反例表明目标与数据配比需受控消融分离，作者亦明确留待未来工作。值得深读的线索是音乐域表示何以在少量适配下保留转录相关结构，而记谱格式转换何以稀释符号级增益，以及低秩冻结在跨域表示上的代价差异。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ahidalgocenteno/a2s-pretrained> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://huggingface.co/docs/transformers> → <https://huggingface.co/docs/transformers/index> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/humdrum-tools/humdrum-data> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 56. [互联网档案馆音乐数据集的大规模开放标注流程](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-195-f944abaa80/)

> 英文题目：*[The Internet Archive Music Dataset](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-195-f944abaa80/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 6.8/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_195.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=13OF5-_EzSrtqsnHpSSRH3UmTIsX3WpjU&export=download)

👥 **作者与机构**

- Paraskevas Stamatiadis：机构信息未能从会议 PDF 纯文本可靠映射
- Bernardo V. Miranda：机构信息未能从会议 PDF 纯文本可靠映射
- Clémentine Berger：机构信息未能从会议 PDF 纯文本可靠映射
- Gaël Richard：机构信息未能从会议 PDF 纯文本可靠映射
- Mathieu Fontaine：机构信息未能从会议 PDF 纯文本可靠映射
- Slim Essid：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 论文处理音乐理解与文本到音乐生成所需的大规模音频文本对，输入为音乐录音，输出为描述体裁、情绪与配器的自然语言字幕。现有进展依赖人工标注或 Pond5 与 AudioSparx 等私有授权曲库，人工标注难以负担数万小时规模，私有数据又阻碍可复现比较。公开许可数据还面临用户自声明许可可能出错、元数据稀疏不可靠的困难，制约了可扩展的高质量字幕构建。

**核心思路与方法架构：** 与最接近的 JamendoMaxCaps 的两阶段思路相比，本文保留基础字幕加聚合修正的结构，改动在于面向更大规模未整理的互联网档案馆内容，并用音频分类器标签在元数据稀缺条件下直接参与修正基础字幕，同时增加与 MusicBrainz 的许可交叉核查。单条样本沿管线离线批量流动：互联网档案馆条目经知识共享许可筛选与大语言模型音乐性打分后下载，文件切分为无重叠 30 s 片段并剔除静音，再由轻量音乐理解模型生成弱基础字幕，由音频分类器与档案馆文本提供细粒度标签，最后由聚合大语言模型改写为两至三句终版字幕。筛选中音乐性打分大于 4 分保留，时长小于 10 分钟保留，去重为文件名排序后相邻时长差小于 2 s 判重，静音剔除为均方根能量低于 -50 dB，分类标签低于 5% 舍去，等于阈值按字面保留。

**关键实验与核心代价：** 在 30 s 划分上，IAMD 在 LAION 骨干 CAF 分数 55.61 ± 0.77 高于 JMC 的 52.29 ± 0.66，在 S-CLAP 两骨干上同样高于 JMC，但在 FLEUR 上 65.43 ± 1.77 低于 JMC 的 69.80 ± 1.44。在 10 s 划分上，人工标注 MusicCaps 的 LAION 骨干 CAF 分数 56.06 ± 0.53 高于 IAMD 中间裁剪的 50.32 ± 0.84，FLEUR 差距更大。主观评测中 100 个样本经 20 名志愿者循环移位各评两次，正确性 4.24 ± 0.13 与完整性 4.35 ± 0.11 处于 1 至 5 分量表高位。代价侧以 229M 参数的 TinyMU 代替 8.4B 参数的 Qwen2-Audio 作基础标注以控制大规模处理成本，聚合选用可在本地执行的 Qwen3.5-9B，各阶段运行时间与硬件占用仅载于伴随网页而未在正文给出。

**适用边界与深读导览：** 结论成立依赖用户声明许可基本可信、MusicBrainz 模糊匹配能标记高风险样本以及分类器阈值保守有效等前提，未覆盖长于 10 分钟文件的爵士与古典长曲、重度噪声档案与下游生成训练的实际增益验证。伴随网页提供下载链接、字幕示例与统计，可对照试听终版字幕是否保留合成器与鼓组等关键配器而不过度推断情绪。深读宜紧扣过滤启发式的误伤误留、5% 标签阈值的信息损失以及 CAF 中 0.8 与 0.2 权重对音乐字幕的适用性这条权衡线索。

🔗 **开源资源**

- 论文所列链接：<https://github.com/bvm810/IAMD> — 链接可访问（HTTP 200）

- 论文所列链接：<https://adasp.telecom-paris.fr/s/iamd> → <https://adasp.telecom-paris.fr/rc/demos_companion-pages/internet_archive_music_dataset/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/inseong00/CAF-Score> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 57. [生理信号直接检索音乐，对比学习跨越个体差异](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-201-e8f4c35dd2/)

> 英文题目：*[Physiology-Driven Music Retrieval Using Contrastive Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-201-e8f4c35dd2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **信号**：[生理信号](/audio-research-portal/papers/?concept=signal.biosignal)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 7.2/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_201.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1umLjtYZOaIS-uELVzvm70vzbMYnx13O3&export=download)

👥 **作者与机构**

- Ananth Venkatesh：King’s College London
- Elaine Chew：King’s College London

📌 **核心摘要**

**问题与瓶颈：** 生理驱动的音乐检索以自主神经反应为查询，直接恢复诱发该反应的音乐刺激身份，输入为单导联心电衍生的心跳间期序列与呼吸带记录的呼吸信号，输出为同一参与者听过的 9 首候选中的曲目编号。现有主流路线把生理信号压缩到效价与唤醒度二维主观标签再做映射，形成表征瓶颈并丢失可区分刺激的结构，同时依赖时刻对齐的相关或事件比较，隐含刺激与反应延迟一致的假设。自主神经反应缓慢、滞后且个体差异大，该假设在生理上不成立，因而难以跨被试稳定恢复刺激身份。

**核心思路与方法架构：** 与最接近的效价 - 唤醒标签中介路线相比，本文增量是去掉情感标签与时刻对齐，保留分布统计描述子与跨被试共享嵌入学习。以一位参与者听一首曲目为例，44.1 kHz 录音提取的 9 种声学描述子与由 Polar H10 单导联按内部 1000 Hz 采集后输出为 128 Hz 的 RR 间期及 13 Hz 呼吸信号提取的 7 种自主标记，先重采样到 4 Hz 公共网格并做标准化与基线归一，再用标准差、10、25、50、75、90 分位数、线性趋势斜率与低频功率 8 种统计量把变长时序压缩为 72 维音乐向量与 56 维生理向量。两路向量经各自同构但参数独立的编码器处理，每个描述子经共享多层感知机独立编码，再经 4 头自注意力建模特征间交互，均值池化后投影到 128 维共享空间并经 L2 归一化，以对称 InfoNCE 损失拉近批量内配对的余弦相似度并推远非配对。编码器冻结范围与更新对象细节未说明；推理为同一参与者 9 首候选内按余弦距离最近邻排序，未说明流式或实时设置。而推土机距离仅用于刺激 - 反应耦合检验，不参与表征学习。

**关键实验与核心代价：** 在 110 位参与者共 990 个配对的被试内分布检验中，真配对的推土机距离低于 1000 个随机块均值的成功率为 88.7%，高于机会值 50%（p < 0.001）。在 22 位未见参与者的 198 个配对上 9 路检索中，本文对比模型首位召回率（Recall@1，越高越好 ↑）为 0.662，高于理论机会值 0.111；2 位召回率（Recall@2，越高越好 ↑）为 0.909，高于理论机会值 0.222；平均倒数排名（Mean Reciprocal Rank，MRR，越高越好 ↑）为 0.814，高于理论机会值 0.314，置换零分布均值分别为 0.109 ± 0.025、0.223 ± 0.034 与 0.313 ± 0.022，均 p < 0.005。关键消融显示去除呼吸幅度使首位召回率下降 0.085，去除低频功率下降 0.076，去除高频功率下降 0.061，摘要报告音乐特征解释生理反应方差 14.1%，正文 5.3 节报告曲目身份平均解释方差均值 η2 = 0.14，按原文分别保留，差值属舍入量级，原文未解释，且轨内余弦相似度高出轨间 0.13。最显著代价是反向音乐到生理检索坍缩至近机会，生理嵌入有效秩约为 2 且首主成分占比约为 51.7%，训练集与测试集首位召回率差为 0.035，原文未披露硬件型号、训练时长与检索时延。

**适用边界与深读导览：** 结论成立于西方古典钢琴在还原钢琴可控回放、同一参与者听过的 9 首候选内检索并泛化到未见参与者，刺激池仅 30 个表情变体且曲目在训练与测试间有重叠，未验证未见曲目、其他体裁、日常穿戴噪声与临床诊断效用，表征低维且与时间无关，无法解析细粒度时序动态。值得细查的是分布统计如何把微弱且个体差异大的自主神经波动放大为可跨人检索的曲目簇，以及紧凑聚类在提升检索的同时以何种方式限制跨任务泛化。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 58. [等变音乐变换器：以自蒸馏约束学移调移时的共享结构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-202-3d058803f0/)

> 英文题目：*[Equivariant Music Transformer](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-202-3d058803f0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[正则化](/audio-research-portal/papers/?concept=method.regularization)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_202.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1t1ANCRvMQ4H7e2sKI7VD0R55jY_iciW6&export=download)

👥 **作者与机构**

- Zixun Guo：Centre for Digital Music, Queen Mary University of London, United Kingdom
- Simon Dixon：Centre for Digital Music, Queen Mary University of London, United Kingdom

📌 **核心摘要**

**问题与瓶颈：** 符号音乐建模的输入是离散音乐事件序列，输出是下一事件的概率分布，理想表示应在整体时移或移调后保持音程关系不变。等变性指输入变换引起输出按对应规律变换的性质，用于刻画这种与人类感知一致的结构保持。论文实测发现标准音乐 Transformer 将时移或移调后的同一乐段映射为互不相关的表示，且随模型增大或训练延长等变性持续下降，说明新增容量被用于记忆绝对位置模式而非共享结构。

**核心思路与方法架构：** 与仅用下一词元预测损失训练的最接近基线相比，等变音乐 Transformer（Equivariant Music Transformer，EMT）保留主干与特征级等变设计，新增一条共享权重的自蒸馏分支与等变正则损失联合优化。沿一条样本看，长度为 Lseq = 1024 的分块内五元组 x = （o， p， d， i， v）分别表示起始时间、音高、时值、乐器与力度，经延迟模式交错与嵌入相加后进入主分支做自回归下一词元预测。为使变换可跨输入输出施加，模型改用绝对起始时间预测并将八度与音级合并为单一音高词表，以延迟模式代替 GRU 解码器并将各属性嵌入相加而非拼接，特征级仍保留基础音乐嵌入 FME 与多维相对注意力 MRA 以编码相对音高与时值。对同一序列施加随机乐段变换 T 得到 T（x），其中音高在 [-12， 12] 半音内取值，时间在 0 至 5 秒内以 0.25 秒为步长取值，送入同一 Transformer 得到分布 pT，再经 `torch.roll` 实现的逆变换 \(T^{-1}\) 加对数几率边界掩码对齐回原空间。训练以交叉熵 LNTP 为主目标，以 KL 散度 Lequiv 度量经停止梯度固定的原分布与逆变换后分布的差异，总目标为 Ltotal = LNTP + λ Lequiv，其中 λ = 0.001，推理时仅用主分支逐词元生成。

**关键实验与核心代价：** 在 LMD clean 同一测试划分的全部属性上，EMT 的下一词元预测损失 LNTP（越低越好 ↓）为 0.847，低于仅用 LNTP 训练的模型 1 的 0.912。在同一划分上，EMT 的等变损失 Lequiv（越低越好 ↓）为 0.049，低于模型 1 的 0.286。在同一评测变换池上，EMT 的 Top-1 匹配准确率（越高越好 ↑）为 0.917，高于外部基线 Anticipatory（S， 100K）的 0.871。在移调提示听测中，EMT 平滑度平均意见分 MOS（越高越好 ↑）从非移调条件的 3.18 ± 1.40 变为移调条件的 2.98 ± 1.43，下降量 ΔMOS 为 0.20。在同一听测条件下 Anticipatory（M）平滑度从 2.68 ± 1.24 变为 2.10 ± 1.09，下降量为 0.58，论文仅报告人工主观 MOS，未报告 UTMOS / DNSMOS 等神经代理指标。主导代价是等变损失需第二遍共享权重前向，论文称训练单步成本约翻倍。

**适用边界与深读导览：** 结论成立前提是符号音乐离散事件表示与训练覆盖的移调和时移分布，超出 [-24， 24] 半音或 0 至 10 秒评测池的极端移位、真实演奏表情与多轨混音场景未经验证。论文注明代码、权重与演示已在线公开，可对照试听移调提示下连贯性保持与基线初期不连贯后恢复的差异。值得深挖的线索是模型级 KL 约束如何与特征级相对编码分工，使容量从记忆绝对模式转向关联移位变体，并在推理不增加成本下保持生成质量。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 59. [门控交叉注意力如何学会爵士钢琴家风格](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-205-f1935c09a7/)

> 英文题目：*[Learning Jazz Pianist Style with Cross-Attention Conditioning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-205-f1935c09a7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_205.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1aV6YoESEQ6AsD3sk2Ue1ylJK607Xz2QQ&export=download)

👥 **作者与机构**

- Drew Edwards：Centre for Digital Music, Queen Mary University of London
- Akira Maezawa：Yamaha Corporation, Hamamatsu, Japan
- Simon Dixon：Centre for Digital Music, Queen Mary University of London

📌 **核心摘要**

**问题与瓶颈：** 爵士钢琴家风格体现在和声选择、旋律语汇与节奏型等作曲与演奏一体内容中，输入为符号化 MIDI 音符序列，输出为延续演奏或风格归属判断。现有符号生成多以流派或作曲家为条件，对个体演奏者身份建模不足，而教师强制下的似然指标几乎无法区分有无艺术家条件，难以衡量生成是否真正携带目标身份。

**核心思路与方法架构：** 本文保留 659M 参数的 Aria medium 预训练主体，增量是在后 8 层中插入门控交叉注意力适配器，用小规模可学习艺术家嵌入提供不随长度衰减的持久条件通道。沿一条 4096 词元序列约 1200 音符追踪，音乐序列经自注意力得到查询，4×d 维艺术家嵌入提供键与值，经交叉注意力与标量门控以残差加入主路，门控初值 0.1 使适配器起始近似恒等，全模型与适配器在 PiJAMA-12 上联合微调，推理时以 256 词元提示加目标艺术家嵌入自回归生成最长 4096 词元延续。

**关键实验与核心代价：** 在 Deep Pianist Identification 基准 20 类公开划分上，Aria 分类器轨道级准确率为 96.9%，高于 ResNet-50 基线的 94.4%，窗块级为 84.1%，片段级为 90.4%。在 PiJAMA-12 验证集 175 条序列上提示长度 P 为 256 词元时，条件生成平均一致率为 70%，高于无交叉注意力微调基线的 37% 与预训练 Aria 的 25%，而困惑度分别为 6.82、6.96 与 11.41，证实似然几乎盲视条件质量。仅用生成延续训练的同架构分类器在真实 PiJAMA-12 测试集 80 首上窗块级准确率为 87.1%，歌曲级为 95.0%，低于真实数据训练的 95.8% 窗块级与 98.8% 歌曲级。代价为新增 78M 参数约 12% 开销，单块 RTX 6000 GPU 上约 18 小时微调，无人工主观听测，仅用分类器判断。

**适用边界与深读导览：** 结论限于 12 位经嵌入可分性筛选的独奏爵士钢琴、歌曲级无泄漏划分与分类器视角下的风格相似，不覆盖难区分艺术家、合奏或真实听众可辨性，论文提供项目网页音频示例可对照试听条件与无条件延续的差异。值得深读的线索是持久条件如何在门控约束下与提示风格博弈并在约 1500 词元处实现失配条件对提示的覆盖，以及为何同一分类器在部分演奏家身上形成离散高置信手势而在另一些身上呈均匀分布。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 60. [可微标签传播如何端到端压缩动机发现的过度生成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-246-1bbfadf276/)

> 英文题目：*[End-to-End Motif Discovery for Symbolic Polyphonic Music via Differentiable Label Propagation on Note-Pair Graphs](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-246-1bbfadf276/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_246.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Da1sRYCYyp_lRLbtZbUuU_JF3nkHIWoR&export=download)

👥 **作者与机构**

- Raynaldi Lalang：Graduate School of Engineering, Kyoto University, Japan
- Kazuyoshi Yoshii：Graduate School of Engineering, Kyoto University, Japan

📌 **核心摘要**

**问题与瓶颈：** 符号复调动机发现要求从一首含 N 个音符的乐谱中输出嵌套划分，输入为带 onset、音高、时值与谱面位置的音符序列，输出为动机音符二分类标签、动机音集合到出现 O1 到 OK 的划分，以及出现到动机类型的二次分组。已有参考路线 CSA-MNID 先用 MidiBERT 类动机音符识别过滤音符，再用固定公共结构几何搜索枚举、剪枝与聚类，两阶段分别优化。作者复现显示该路线平均每首预测 31.812 个动机类型与 1181.125 个出现，而真值仅为 8.219 个与 154.500 个，摘要一位小数写作 1181.1、105.1 与 154.5 属舍入差异。固定关系为覆盖变体不得不放宽，从而产生大量冗余候选，且出现恢复或类型分组损失无法改变分组方式。

**核心思路与方法架构：** 与最接近基线的实质增量是保留音符级监督而把固定几何关系替换为可学习的音符对亲和度，用同一矩阵 A 统一训练与推理。音符先经预训练 MidiBERT-Piano 编码器得到初始表示，再经关系图卷积 backbone 融合同同时、邻近与交叠三类邻居上下文得到 hi，动机音符头输出属于任一动机的概率 mi，候选对特征拼接 hi、hj、逐元乘积与时间音高差并经 MLP 与 Sigmoid 得到同属一次出现的亲和度，非图边位置填零。训练时亲和度经松弛 Bernoulli 采样并以 mi 门控后行归一为转移矩阵 T，经 \(M^{(t+1)} = \alpha S + (1-\alpha)M^{(t)}T\) 传播得到软成员与软出现嵌入，推理时关闭松弛并以门控亲和度阈值求连通分支，再经数量、跨度与密度过滤得到硬出现，硬均值池化后按乐曲独立拟合对角协方差高斯混合模型并以贝叶斯信息准则选 Q。

**关键实验与核心代价：** 在 BPS-motif 五折按乐曲划分评测中，LP-CC 相对复现 CSA-MNID 的 establishment F1 从 0.676 变为 0.732，three-layer F1 从 0.273 变为 0.286，平均每首出现数从 1181.125 变为 105.095，仍低于真值 154.500。LP-CC 加出现补全后平均每首出现数为 133.405，更接近真值，作者报告其获得最高出现精确率与最低聚类混杂度，但 three-layer 召回提升的同时 three-layer F1 未超过 LP-CC，LP-CC 保持最高 three-layer F1 与精度。结构指标显示 LP-CC 分裂度从 6.917 变为 1.882，混杂度从 3.967 变为 2.779，补全后混杂度进一步降至 2.673 但分裂度略升至 2.133。代价是 CSA-MNID 在三层召回与音符级 MNID F1 上仍更高，本文以音符召回损失换取结构精度，且原文未披露训练推理硬件耗时与实时因子。

**适用边界与深读导览：** 结论成立前提是单作曲家单乐器语料内的风格一致性，按乐曲分折不能排除贝多芬式惯例被亲和度编码，作者明确将其定为风格内结果，未覆盖跨作曲家、跨编制与更广基线比较。解码分位数阈值、高斯混合分支范围与过滤阈值等复现细节未给出具体界限。深读时值得核查同一亲和度如何同时支撑局部出现连通与全局类型聚类，以及保守解码加补全在召回与冗余之间的权衡是否稳定。

🔗 **开源资源**

- 代码相关资源：<https://github.com/raylalang/graph-motif-discovery> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 61. [音乐期待的可感知验证：MEX 基准如何检验音频模型的意外与不确定性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-293-1885dff30a/)

> 英文题目：*[MEX: The Musical Expectation Benchmark Suite](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-293-1885dff30a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_293.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1k7mXbycPGiQ8zM9jZ78hlpoTHwybF4za&export=download)

👥 **作者与机构**

- Mathias Rose Bjare：Johannes Kepler University, Linz, Austria
- Augustin Bouquillard：Max Planck Institute for Empirical Aesthetics, Frankfurt am Main, Germany
- Giorgia Cantisani：STMS , CNRS, IRCAM, Sorbonne Université, Paris, France
- Seung-Goo Kim：Max Planck Institute for Empirical Aesthetics, Frankfurt am Main, Germany
- Stefan Lattner：Sony Computer Science Laboratories &#40;CSL&#41;, Paris, France
- Gerhard Widmer：Johannes Kepler University, Linz, Austria

📌 **核心摘要**

**问题与瓶颈：** 音乐期望建模旨在形式化听众基于毕生内化知识与即时上下文对音乐延续的预测，输入为符号音乐或音乐音频，输出为随时间变化的期望度量，用于解释紧张与释放、记忆与情绪反应。早期基于西方调性规则的方法难以从暴露中隐式学习调性结构，IDyOM 等马尔可夫符号模型仅能处理单声部旋律或和弦进行，难以刻画复调高维依赖。近年深层符号复调模型与直接从声音估计期望的波形模型相继出现，但分散在不同数据集、任务与评价标准下，仅以留存音乐数据的预测性能评估无法说明与人类期望的对齐程度，单模型单数据集的认知研究也可能因模型校准不足导致错误推断。

**核心思路与方法架构：** 与最接近的单任务验证基线相比，本文的实质增量不是提出新的期望模型，而是收集并扩展 4 项已发表任务，用标准数据集与统一接口组成可扩展的 MEX 基准套件，保留信息量与熵作为核心度量。音频经 Music2Latent 编码后表征帧率为 11 Hz，自回归 Transformer 基线逐帧估计下一帧密度，在无任务微调的零样本条件下前向推理，逐帧计算信息量并对时段求和得到惊奇度，再用 32 个蒙特卡洛样本估计路径条件熵以避免误差累积，最终输出等帧率一维实值序列供各任务打分。DIF 进一步在 l = 0.0、0.3、0.5 三种噪声水平下估计度量，l = 0.0 保留完整声学细节，更高水平强调更抽象特征，GIVT 则无噪声水平划分，两者均直接用于全曲无条件评估。

**关键实验与核心代价：** 在 SYN 数据集 Combined 子组 Spearman 秩相关指标下，GIVT 的 IC 为 0.390，DIF l = 0.3 的 IC 为 0.523，后者高于前者。在同一数据集与子组熵指标下，GIVT 的熵为 0.463，DIF l = 0.0 的熵为 0.522，后者高于前者，且 Piano 音色一致性普遍最低。在 SAL 数据集 Lowercase FI 子组平均下降值指标下，GIVT 的熵为 -0.068，DIF l = 0.5 的熵为 -0.134，后者更低即下降更大，全部重复条件平均差均为负并在 5% 水平显著。在 VOC 数据集以包络为对照的 EEG 预测增益 Δz 指标下，DIF l = 0.5 的 IC 比 GIVT 高 0.0025，p < 0.001，方向为更高，但仅 DIF l = 0.3 与 l = 0.5 的 IC 在 Bonferroni 校正 α = 0.00625 下保持显著，GIVT 的熵 p = 0.4347 未达到显著。本文未进行 MOS / CMOS / ABX 人工听测，也未使用 UTMOS / DNSMOS 等神经代理指标，感知验证依赖 EEG 与符号一致性。SB 以精确率-召回率曲线展示，Lowercase 对齐高于 Uppercase 与 Function，IC 高于熵，GIVT 最高且 DIF 随 l 增大下降，但精度偏低表明除边界外存在大量额外峰，构成主要代价。

**适用边界与深读导览：** 结论成立依赖零样本无条件全曲评估、重复定义基于最近同标签段配对、SB 容差 ±1.0 秒与 5 折 F1 最优峰值提取、SY 单调而非线性假设及 VOC 仅 18 首歌声旋律的 EEG 证据。本文未提供可试听的音频 Demo 页。SAL 音频非严格开放需另行获取，行为 cloze 概率与紧张度连续评分、大规模开放多样数据、有条件微调与多模态上下文均未覆盖。深读可沿重复首现与后续衰减差异、峰值参数跨层级优化的泛化风险、噪声水平在声学细节与抽象结构间的权衡如何同时影响符号一致性与神经编码展开核查。

🔗 **开源资源**

- 论文所列链接：<https://github.com/musicperceptmodeling/mex> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 62. [多码本自回归音乐生成的结构塌缩与结构感知采样](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-338-0f401fff90/)

> 英文题目：*[Mitigating Structural Collapse in Multi-Codebook Autoregressive Music Generation via Structure-Aware Scheduled Sampling](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-338-0f401fff90/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.8/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_338.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1IVwubZ5jdNxpMPDdjoEML1p0U8kl9Yae&export=download)

👥 **作者与机构**

- Chen Feng Tsai：Academia Sinica
- Mi-Yen Yeh：Academia Sinica

📌 **核心摘要**

**问题与瓶颈：** 文本条件音乐生成以文字描述为输入，以波形为输出，中间经预训练 EnCodec 编码为离散单元，再由自回归变换器按延迟交错历史预测下一单元并沿时间与码本深度生成。训练只见真实历史而推理只能依据自身预测，误差同时沿时间轴与残差向量量化（Residual Vector Quantization，RVQ，多级残差量化的离散表示方式）深度轴传播并污染后续粗码本，论文称之为结构坍缩。标准计划采样在各码本独立替换单元，在同一帧内混合真实粗码与预测细码，构造出不应出现的嵌合帧，破坏码本间依赖。论文以分层分窗的分布距离刻画该漂移随生成时长与码本深度加剧的趋势，说明后期细码本误差会级联污染粗码本语境并引发长程失稳。

**核心思路与方法架构：** 与独立替换的香草计划采样相比，结构感知计划采样（Structure-Aware Scheduled Sampling，SASS，用自身预测替换部分真实帧以弥合训练推理差距的方法）保留自回归分解与推理解码不变，只把训练输入改为置信门控的整帧联合替换。波形先编码为 \(c \in \{1, \ldots, V\}^{K \times T}\) 的真实单元矩阵，其中 \(K = 4\)，\(k = 1\) 为粗层而 \(k = 4\) 为细层。先执行无梯度预检，模型置为评估模式并关闭丢弃，前向得到对数几率 \(\ell\)，经温度 \(\tau = 0.85\) 缩放并截断至前 \(K_{top} = 250\) 个单元采样得到候选替换 \(\hat{c}\)，再结合加权帧置信与双轴时序门控计算每帧替换概率。预检全程冻结参数，主前向才更新参数，以伯努利抽样决定整帧替换形成混合输入 \(\tilde{c}\)，再对原始真实目标计算交叉熵损失。主干为 300M 参数 MusicGen-small，另以 1.5B 参数中型验证可扩展性。

**关键实验与核心代价：** 在 Jamendo 受控消融 30 秒生成中，前向 KLD 上 SASS-MusicGen 为 0.67，低于 TF-MusicGen 的 0.71，反向 KLD 上 SASS-MusicGen 为 0.81，低于 TF-MusicGen 的 0.90，而同一划分 10–20 秒节拍规律性上 SASS-MusicGen 为 0.018，低于 TF-MusicGen 的 0.021。在 MusicBench 零样本 30 秒评测中，\(\Delta FAD\) 上 SASS-MusicGen 为 +0.81，低于 TF-MusicGen 的 +0.96，而同一设置实时系数（Real-Time Factor，RTF，越低越好 ↓）上 SASS-MusicGen 为 0.53，低于 TF-MusicGen 的 0.58，对比语言音频预训练相似度（Contrastive Language-Audio Pretraining，CLAP，越高越好 ↑）上两者为 0.389 与 0.388，原文称统计不可区分。去掉帧级相干后对称 KLD 从 1.48 变为 1.73，去掉衰减后从 1.48 变为 1.69，而 20–30 秒人工 A/B 音乐连贯性上 SASS 以 48% 高于 TF-MusicGen 的 28%，论文未使用神经代理指标。

**适用边界与深读导览：** 结论在 30 秒内音乐生成、4 码本 EnCodec 与 MusicGen 自回归分解下成立，论文明确将更长时程、高码本数、单遍训练近似与语音及音效迁移列为未来工作，未覆盖失效与部署场景。绝对 Fréchet 音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）跨分词器与语料不可比，只主张自回归范式内退化斜率改善与效率保持。深读可沿同一混合输入追踪置信门控何时放行替换，并对照消融排序检验时序、相干、门控与探索各自的必要性，注意对称 KLD 单列上的排序反例。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 63. [帧级小提琴技巧检测的多尺度混合专家建模](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-494-85228b9c90/)

> 英文题目：*[VioTech: Frame-Level Violin Playing Technique Detection with Multi-Scale Mixture-of-Experts](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-494-85228b9c90/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.1/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_494.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1PMkSRII31Myfygu8TQZqULffp_rsZB7P&export=download)

👥 **作者与机构**

- Ting-Kang Wang：Institute of Information Science, Academia Sinica, Taipei, Taiwan；Original Content Center, Gamania Inc., Taipei, Taiwan
- Vincent K.M. Cheung：Sony Computer Science Laboratories, Inc., Tokyo, Japan
- Nan-Tien Lai：National Taiwan University, Taipei, Taiwan
- Li Su：Institute of Information Science, Academia Sinica, Taipei, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 小提琴演奏技巧检测需要从独奏录音中判断音色、发音与换弓等属性，为记谱与表现分析提供依据。主流路线先估计音符边界再逐音符分类，这种音符级流水线依赖准确切分。但小提琴弓弦持续相互作用带来柔和起音与连续能量变化，使切分本身不可靠，切分误差会直接传导为分类误差。同时不同技巧具有多尺度时间特性，例如拨弦集中于短促起振瞬态，跳弓依赖运弓包络，换弓事件需要跨音符长程上下文，单一时间窗难以兼顾。

**核心思路与方法架构：** 与最接近的音符级基线 VioPTT 相比，VioTech 保留基于高分辨率钢琴转录架构的小提琴转录分支仅作音符感知线索，取消显式音符切分，新增冻结声学编码器上的多尺度混合专家与分任务路由。MERT-v1-330M 是大规模自监督音乐表征模型，此处冻结用作特征源。混合专家是按输入自适应加权不同子网络的结构，此处按时间尺度分工，默认 8 个专家上下文窗按指数间隔取 20 ms 至 2560 ms。沿 16 kHz 单声道输入看，信号经短时傅里叶变换与对数梅尔滤波得到每秒 100 帧表示，一路送入转录分支输出形状为 (B, T, 88) 的帧、起音与止音活动，对应 MIDI 音高 21 至 108，一路送入冻结 MERT 得到多层隐状态。每个专家先学习层加权融合再投影到 128 维并对齐到转录帧率，再经深度可分离卷积、逐点卷积、归一化与 GELU 激活建模设定尺度上下文，再经双向门控循环单元输出 256 维内容特征与门控摘要。转录三分支输出投影为 16 维嵌入拼接成线索向量，与专家特征拼接经两层多层感知机得到 128 维表示，门控摘要与线索向量拼接后由音色、发音与连音三组独立门控网络产生 Softmax 权重加权融合，再经各自分类头输出音色三类、发音两类与连音标量概率，其中连音以换弓点为中心的高斯软目标作回归。

**关键实验与核心代价：** 在 RWC 小提琴测试集共享标签准确率设置下，VioTech 宏准确率为 90.49%，高于 VioPTT 的 80.04%，也高于 MERTech 的 52.27%，正文报告跳弓 AS 准确率为 97.16%，为该子组跨模型最高。在同一 RWC 含连音的 F1 设置下，VioTech 宏 F1 为 76.90%，高于去除 MERT 层加权的 76.86%，也高于去除转录线索的 76.19%。同一 F1 设置下隔离混合专家因素，拨弦 TP 的 F1 从 w/o MoE 的 57.46% 变为 VioTech 的 94.00%，跳弓 AS 的 F1 从 w/o MoE 的 59.78% 变为 VioTech 的 90.50%。但同一对比中换弓帧 LB 的 F1 从 w/o MoE 的 64.09% 变为 VioTech 的 40.02%，构成主要代价，作者推测与路由偏向短尺度有关，属作者推测而非实测因果。在 Bach10 不计止音 F1w/o 下，VioTech 为 69.3，高于 w/o MoE 的 65.2，也高于 VioPTT 的 62.5，在 URMP 同一指标下为 79.1，高于 w/o MoE 的 59.7，也高于 VioPTT 的 54.9。但 Bach10 计止音 F1 下 VioTech 为 51.9，低于 w/o MoE 的 56.1，精确率 P 下为 45.6，低于 w/o MoE 的 54.8 与 VioPTT 的 48.7，不能声称全部转录指标最优。本工作不涉及人工主观听测，也不涉及代理听感指标。

**适用边界与深读导览：** 结论成立前提是独奏小提琴、每 10 ms 一帧的离线帧级预测，以及 120 首练习曲加约 76 小时合成数据按 8:2 混合训练与 RWC 小提琴音阶切分测试，未覆盖重奏、合奏、其他乐器或实时流式部署。拨弦与跳弓等瞬态技巧的提升不能外推为换弓等稀疏乐句级事件同样获益，旗音在全配置下 F1 仍低，作者以声学细微与帧级低占比解释，属推测性解释。项目页声称开放数据集、代码库与标注界面，可对照核对标注粒度与多尺度行为，本文未提供可核对的在线演示听感结论。深读可围绕分任务门控如何按音色偏短窗、发音与连音偏长窗分配容量，以及层加权与转录线索各自的互补增益与换弓建模的长上下文缺口展开核查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 64. [现场音乐分离中观众噪声与音乐厅混响的建模与代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-51-cb43e76e9c/)

> 英文题目：*[CrowdioSet and PaRIRset: Two Datasets Towards Live Music Source Separation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-51-cb43e76e9c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 7.3/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_51.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1_nx1zzTOlhAyY7ew7o1wATDWW5YQtsab&export=download)

👥 **作者与机构**

- Enric Gusó：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain；Eurecat, Centre Tecnològic de Catalunya, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

📌 **核心摘要**

**问题与瓶颈：** 论文面向现场音乐源分离，输入为观众侧录制的立体声混合，目标是分离人声、鼓、贝斯、其他乐器并分离观众声。传统音乐源分离在录音室干声上训练，假设各声部线性叠加。现场信号额外经历场馆混响、左右声道公共广播系统响应与人群噪声，上述线性假设失效。语音增强常用的办公室与教室脉冲响应与演唱会场馆失配，无法补足这一差距。

**核心思路与方法架构：** 与录音室基线相比，实质增量是保留稀疏压缩网络 SCNet 主干与 MUSDB18HQ 和 MOISESDB 干声，仅在训练环路内在线叠加观众声并与立体声房间脉冲响应卷积。观众声 CrowdioSet 分两路构建，环境与事件路经人工筛选保留 4819 个文件，摘要中约称为 4800 个，合唱路针对 N = 384 个人声干声，先经 Antares AVOX Choir 32 人声配置增宽，再经冻结的预训练零样本歌声转换模型 HQ-SVC 用 I = 200 个清唱样本各转换一次，按色谱误差与说话人嵌入相似度标准化之和排序取前 64 个并施加音节级幅度与延时扰动后混成合唱。混响数据 PaRIRset 在 40 家专业场馆调音台位置实测，其中 9 个为户外系统，经扩增至约 2200 个立体声脉冲响应后参与训练，训练时尾部再按均匀分布衰减以补偿空场偏长。

**关键实验与核心代价：** 在 MUSDB18HQ 测试集的含噪加混响条件下，以信号失真比（Signal to Distortion Ratio, SDR ↑）衡量，人声分离上 noisy 模型为 3.26 dB，高于 clean 基线的 1.46 dB。同一测试集的干净条件下 noisy 模型人声为 9.97 dB，略低于 clean 基线的 10.05 dB。在全声部合并指标上干净条件 noisy 模型为 9.05 dB，略低于 clean 基线的 9.08 dB，含噪加混响条件 noisyrev 模型为 5.14 dB，高于 noisy 模型的 3.99 dB。观众声分离的非混响条件下 noisy 模型为 2.85 dB，高于 SAM Audio 的 -1.94 dB，混响条件下 noisy 模型为 1.25 dB，与 noisyrev 模型的 1.56 dB 接近。人工 AB 听测仅用 10 首社交媒体真实观众录音、26 名听众，未用神经代理指标，计平票为基线选择时人声任务 130 票中 105 票偏好 noisy 模型（p < 10-12），观众任务 130 票中 119 票偏好 noisy 模型（p < 10-23）。主导代价是每模型在单张 NVIDIA L40S GPU 上训练约 7 天，且 noisyrev 模型在第 144 轮早停，其余三模型在第 197 - 199 轮最优。

**适用边界与深读导览：** 结论成立前提是观众侧录音、以分离并保留混响为目标且评测混响经确定性衰减构造，作者建议录制条件未知时人声提取选 noisy 模型。作者明确指出合唱成分很少被可靠分离，因转换后合唱与主唱同词同曲仅音色不同而高度相关，且原人声干声自带混响与延时进一步模糊边界，加之脉冲响应均在空场调音台位置实测并以尾部衰减补偿满场差异，未覆盖满场实测与流式部署验证。下文深读应紧扣合唱与主唱解耦难度、脉冲响应扩增的联合增益来源以及学习率随训练条件变化对公平比较的混杂影响。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 65. [以年代分类度量美韩流行风格的时间差](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-511-fd1d1276f2/)

> 英文题目：*[Measuring Cross-Cultural Style Diffusion Through Era Classification: US and Korean Popular Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-511-fd1d1276f2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.9/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_511.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1NDSGG13IK0hUVW6s7-mg6B-8Lv3yQ3Ni&export=download)

👥 **作者与机构**

- Dasol Lee：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Minhee Lee：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Seonguk Ju：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Daewoong Kim：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Harin Lee：University of Cambridge
- Dasaem Jeong：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea

📌 **核心摘要**

**问题与瓶颈：** 本文研究跨文化风格扩散的量化问题，输入为美国 Billboard Hot 100 与韩国 Melon 榜单的商用流行音乐音频，输出为两套榜单生态在学习到的时间轴上的相对位置。现有主流路线存在三重失效：流派与情绪标签在不同文化听众间分歧大且带有西方偏见，难以作为比较基准；大规模音频特征趋势研究多停留在单一文化内部，缺少跨文化时间对齐；直接微调互联网规模预训练音乐模型会混入韩国音乐数据，造成文化污染的测量混淆。韩国案例尤为典型，1960 年代起经美军演出线路与电台接触西方风格，1992 年后转向本土企划社体系，但其声音层面的时间差一直缺少可核对的定量证据。

**核心思路与方法架构：** 与最接近的单文化年代分类基线相比，本文的实质增量是只用 Billboard 音频从零训练分层时代分类器，再将其作为文化上未污染的时间透镜去推断 Melon 歌曲，不引入任何预训练权重。以一条 16 kHz 单声道音频为例，时频表示沿用各架构原文设定，送入从零初始化的 CNN 主干，再由 decade、half-decade、quarter-decade 与 year 四个独立 softmax 头同时预测年代层级，训练以四层交叉熵之和加一致性惩罚为目标，推理时对整轨非重叠 30 秒窗口的 year 层 softmax 取平均后取最大概率年份为单曲推断年份。单声道 16 kHz 输入主动丢弃立体声像与 8 kHz 以上成分以抑制母带差异，训练每轮每轨随机裁 30 秒，推理使用完整曲目的离线聚合而非流式输出，从而用与文化无关的日历时间为比较轴直击标签偏见与数据泄漏根因。

**关键实验与核心代价：** 在 Billboard 测试集 decade 粒度上，seed-77 的 6 个架构宏观准确率为 67.0% 至 71.2%，微观准确率为 73.7% 至 77.5%，均高于 16.7% 的六分类机会水平，而 18 次运行汇总宏观准确率为 69.0 ± 2.0%，微观为 75.3 ± 1.5%。同一批 Billboard 训练模型在保留 Billboard 音频上中位偏移至多 0.2 年而保持居中，在 Melon 歌曲上则系统性偏早，1960 年代、1970 年代与 1980 年代中位偏移为 -4.7 ± 0.6 年、-4.5 ± 0.7 年与 -4.1 ± 0.8 年，到 1990 年代收缩为 -2.4 ± 0.8 年并在 2000 年代保持为 -2.7 ± 1.4 年。反向以 Melon 训练并在 Billboard 上测试时宏观准确率仅为 52.4%，低于同五个年代上 Billboard 训练模型的 76.3%，其中 1960 年代因训练划分仅 34 条而准确率仅 9.5%，反向偏移从 1960 年代约 10 年收窄至 2000 年代接近 0 年。代价与噪声同样明确，单曲内各 30 秒裁剪的预测年份标准差在 Billboard 上均值为 3.3 年而在 Melon 上为 6.0 年，243 对原版与重制版音频的预测变化向早晚两侧几乎均分，且仅保留最佳匹配 80% 时各年代中位移动不超过半年。

**适用边界与深读导览：** 上述收缩结论成立于 1964 年至 2009 年 Melon 时间窗、榜单初入时间作为年代标签、单声道 16 kHz 与 30 秒窗口聚合的条件下，未覆盖 2010 年代后双向流动、单曲级精确断代与制作技术滞后和风格滞后的分离。2000 年代预测呈双峰而按流派分化，dance 与 hip-hop 偏准时而 ballad 与 R&B 仍偏早，且基线 CNN 与 musicnn 对收缩幅度存在分歧，提示 2000 年代残余偏移与架构有关。建议深读时沿同一首 Melon 歌曲核对分层目标如何保留双峰、推理平均如何产生中位偏移，并对照重制版与匹配度实验判断制作因素的边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 66. [混合音乐中有多少合成成分与分轨能量占比估计](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-518-5c234fa288/)

> 英文题目：*[How Much AI Is in This Track? Quantifying the Proportion of AI-Generated Stems in Hybrid Music Mixtures](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-518-5c234fa288/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 7.1/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_518.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1LBgpif_Evu-5qL7Z_i-vXxJNP8x4kFl2&export=download)

👥 **作者与机构**

- Fernando Garcia de la Cruz：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- David López-Ayala：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Pablo Zinemanas：BMAT Licensing S.L., Barcelona, Spain
- Emilio Molina：BMAT Licensing S.L., Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

📌 **核心摘要**

**问题与瓶颈：** 当前 AI 音乐检测多为二分类，输入为完整混音波形，输出为全 AI 或全人类 0 / 1 标签，在完整曲目上可达大于 99% 的准确率。现实制作常将合成鼓组、贝斯线或人声等分轨与真人演奏叠加，同一混音同时包含两类来源。解码器转置卷积引入的周期性频谱峰仅存在于 AI 分轨，与人类内容在重叠频带叠加后相对显著性下降，二分类器未见过中间比例，无法给出各来源能量占比。

**核心思路与方法架构：** 与最接近的二分类基线相比，本文保留六块卷积骨干与全局平均池化，仅将单神经元 sigmoid 分类头改为单神经元 sigmoid 回归头，把目标从 0 / 1 标签改为连续 AI 能量比 (AI energy ratio, \(\alpha\))，并配套可控混合构建流程以提供已知 \(\alpha\) 监督。以 MoisesDB 中一首含 n 个分轨的曲目为例，对子集 S 中的分轨用神经音频编解码器 (neural audio codec) EnCodec 以 3 kbps 编解码重建以植入同类架构伪影，其余保留真实波形，等权重相加得到一种混合，对 n 个分轨枚举全部 \(2^{n}\) 种真实与重建替换组合。骨干输入为幅度谱，短时傅里叶变换采用 2048 点窗、512 点跳，舍弃 16 kHz 以上频率。\(\alpha\) 定义为 AI 分轨能量之和占总能量之比，训练时以每 5 秒窗口内计算的 \(\alpha\) 为均方误差目标，推理时对各无重叠窗口输出 \(\hat{y} \in [0, 1]\) 取平均得到曲目级分数，全程离线处理，未涉及流式因果约束，论文未说明参数冻结范围。

**关键实验与核心代价：** 在同管线留出测试集、5 秒窗口、按混合平均的曲目级分数上，回归 CNN 的平均绝对误差 (MAE, 越低越好 ↓) 为 0.076，低于二分类 CNN 隐式估计的 0.289。在相同任务、划分、窗口与平均方式下，决定系数 (R2, 越高越好 ↑) 上回归 CNN 为 0.854，高于二分类隐式估计的 -0.851，后者低于预测均值，虽该二分类器在纯端点上仍保持大于 99% 的准确率。窗口消融显示同一回归模型在 1 秒窗口下 MAE 为 0.104、R2 为 0.782，不如 5 秒窗口稳定，而二分类隐式估计在 1 秒窗口下 R2 为 -0.193，优于 5 秒窗口的 -0.851，呈相反方向。乐器分组显示二分类对鼓与吉他分离清晰，对人声与贝斯大面积重叠，回归可从较弱伪指纹中部分恢复比例信息，但预测在全真实端下限约为 0.05 至 0.10、全 AI 端上限约为 0.85 至 0.95，中段误差最大。本研究为检测型回归，无人工主观听测与神经代理听感指标，代价主要为长窗平均抹平二分类捕获的微弱比例信号。

**适用边界与深读导览：** 结论仅在 EnCodec 单一编解码器、3 kbps 单一码率、MoisesDB 240 首曲目构建的 21,212 个混合范围内成立，AI 分轨为重建而非生成器输出，未覆盖均衡、压缩、电平平衡与创造性剪辑等后期处理，未验证向 DAC 或商用生成器的迁移。配套库与训练代码已公开，方法声称与编解码器及语料无关，但跨架构有效性仍属待验推测，论文亦定位为受控方法基础而非部署工具。深读可沿能量占比相同但乐器组合不同的样本追踪频谱伪影强弱如何决定可检测性，并核对长窗为何稳定回归却稀释二分类信号。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 67. [自由即兴中的交流如何被建模与记录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-78-afec55da4f/)

> 英文题目：*[H2H Music Improv: A Communication Model and Audio-Visual Dataset for Music Improvisation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-78-afec55da4f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_78.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1jWv16V5keBqfd9dHSGja1uO4rbDuJKN0&export=download)

👥 **作者与机构**

- Aleksandra Teng Ma：Human-AI Resonance Lab, Massachusetts Institute of Technology, USA；Music Informatics Group, Georgia Institute of Technology, USA
- Anthony Cammarota：Creative Music Technology Lab, Georgia Institute of Technology, USA
- Jiayi Wang：Music Informatics Group, Georgia Institute of Technology, USA
- Alexandria Smith：Creative Music Technology Lab, Georgia Institute of Technology, USA
- Cheng-Zhi Anna Huang：Human-AI Resonance Lab, Massachusetts Institute of Technology, USA
- Jeffrey Albert：Creative Music Technology Lab, Georgia Institute of Technology, USA
- Alexander Lerch：Music Informatics Group, Georgia Institute of Technology, USA

📌 **核心摘要**

**问题与瓶颈：** 自由即兴指无预先约定风格、调性、速度与分工的双人协同演奏，输入为两位乐手的实时声音与可见身体动作，输出为随时间协商形成的共享音乐空间与段落转换。现有实时 AI 即兴系统多在生成算法之外叠加预设交互模式与显式参数控制，类别固定且静态，无法刻画人类以时间过程展开的意图传递与趋同。根本困难在于缺乏形式化、可机读的交流模型，意图与感知的不对称也未被显式建模，导致系统难以在算法设计层面纳入交流。

**核心思路与方法架构：** 本文增量是与专家即兴演奏者协同设计可机读标注体系并保留自然交互采集，生成算法本身不在本文范围。协同设计由 7 人跨学科团队每两月一次持续 6 个月，在演奏与讨论间迭代，先由 2 名兼任协同设计者的专家试点演奏并回顾，再招募 3 名专家确认模型覆盖实践显著动态。模型将双人即兴表示为一维时间线上的发起（initiate, i）与确认（acknowledge, a）序列，再组合为协商、提议、稳定三种状态。采集将两位乐手置于经窗口对视的录音室与隔离间，以低延迟个人监听互听，音频为单声道 48 kHz / 16 Bit 经 Pro Tools 并路由至 OBS 与视频同步，视频为两台同步 SONY HXR-NX3 各配 Blackmagic Design UltraStudio Mini Recorder。标注为演后在 Reaper 中离线进行，每位乐手独立标注自身意图与对同伴意图的感知，且仅标注预示新音乐空间开始的发起。本文无神经模型训练，未提及参数量、冻结范围与优化配置。

**关键实验与核心代价：** 在 H2H 全量 37 个片段共 6 小时 8 分钟、1,368 个标注动作上，以原文指标 per-state alignment 为口径比较不同状态的双人一致程度，stability 中位数 81.30% 高于 proposal 中位数 23.60%。在同一数据集与同一指标下，proposal 中位数 23.60% 高于 negotiation 中位数 0.00%，而原文指标 overall alignment 中位数为 81.00%，说明分歧是意图与感知不对称的实测证据而非标注错误。本工作无生成质量对比与听感评测，未使用 MOS 与 UTMOS / DNSMOS 等代理指标。主导代价是离散事件模型未能覆盖两类边缘模式，长时录制尾段出现创造性疲劳，铜管大动态偶发削波。

**适用边界与深读导览：** 结论成立前提是正式训练背景、以 Atlanta 为基地的 5 人专家池组成的双人自由即兴与隔离但可视的录音采集，其中 4 人为男性认同、1 人为女性认同，3 人活跃于自由即兴，未覆盖更大编制、习语性爵士、真实舞台声学与日常心境波动下的长期泛化，6 小时规模与人口偏斜也限制外推。数据集与交互预览已在论文所给网页公开，可对照试听身体与面部手势如何伴随空间转换与结束信号。深读线索可紧扣意图与感知为何在稳定处趋同而在提议与协商处系统性分离，以及双视角标注如何改变对趋同的度量。

🔗 **开源资源**

- 数据相关资源：<https://h2himprov.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 68. [用稀疏逆解实现可控音乐检索的概念放大与抑制](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-120-6251a2bdcd/)

> 英文题目：*[Steering Dense Music Retrieval With Open-Vocabulary Concept Discovery](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-120-6251a2bdcd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[稀疏自编码器](/audio-research-portal/papers/?concept=method.sparse-autoencoder)；[稀疏逆问题求解](/audio-research-portal/papers/?concept=method.sparse-reconstruction)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 6.7/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_120.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1g1QCple2kWwoxPKHRe6aRItcc5EbuhUa&export=download)

👥 **作者与机构**

- Julien Guinot：Music & Audio Machine Learning Lab, Universal Music Group, London, U.K.；Centre for Digital Music, Queen Mary University of London, U.K.
- Alain Riou：Music & Audio Machine Learning Lab, Universal Music Group, London, U.K.
- Elio Quinton：Music & Audio Machine Learning Lab, Universal Music Group, London, U.K.
- György Fazekas：Centre for Digital Music, Queen Mary University of London, U.K.

📌 **核心摘要**

**问题与瓶颈：** 稠密检索把音乐与文本映射到共享嵌入空间并按相似度做最近邻查找，输入为 10 秒音乐片段与自由文本概念，输出为排序后的曲目列表。可控检索要求在检索时放大或抑制氛围感、失真、吉他等指定概念，同时保留种子查询的其余语义。稀疏自编码器（Sparse Autoencoder，SAE）是将稠密嵌入分解为少量激活特征的可控接口，承诺提供可定位的编辑方向。已有 Discover-Then-Name（DTN）做法把每个解码器原子与概念文本嵌入做余弦相似度排序并取最对齐神经元，其失效在于跨模态间隙与特征分散：文本嵌入指向语义邻域但不落在表达该概念的音频嵌入区域，且同一概念常分散为多个原子的正向离群束。

**核心思路与方法架构：** 与最接近基线的实质增量是保留音频侧训练好的 SAE 字典与稀疏算子不变，把独立排序改为联合重建的稀疏反演并加音频流形约束。沿单条样本看，10 秒片段先由冻结的 CLAP 或 MuQ 音频塔编码为 512 维嵌入，经 SAE 编码器与稀疏算子得到稀疏码；给定概念文本嵌入，方法在预激活上优化余弦距离加 Mahalanobis 正则，用最近音频邻居的稀疏码初始化并以 Adam 或 FISTA 求解，再做 IDF 加权取前列坐标得到概念支撑。编辑时对支撑内坐标按强度加减并经解码器解码回稠密空间做 L2 归一化，再做最近邻检索，其中支撑大小控制编辑方向，强度控制编辑幅度。该过程无需成对音频文本监督，无需 SAE 重训练。

**关键实验与核心代价：** 在 MaxCaps 验证划分取出现频率前 20 且正例数至少 10 的标签上，基数匹配比较显示反演束召回比余弦基线高 10%-70%，跨稀疏度均成立；弱探针分类的 AUROC 从约 50% 变为约 65%-80%，表明恢复的支撑更常被概念相关音频激活且更具判别信息，mAP 分面板亦显示反演高于余弦基线，但原文仅以曲线呈现，未给出可核对的具体数值点。效率上经全音频编码器优化的替代路线约需 20 s / 次反演，而采用 Mahalanobis 正则的轻量路线在 CPU 上约需 20 ms / 次反演，满足交互式可控检索约束。图 4 以 piano 放大为例显示同等强度与支撑大小下反演更接近概念且偏离音频流形更小，图 5 的编辑保持前沿亦显示反演在同等非目标漂移下取得更大目标邻居与分类器增益。本文无人工主观听测，仅用标签分类器与近邻标签统计做代理评估。

**适用边界与深读导览：** 结论成立前提是概念在所用嵌入空间中有较好接地且 SAE 重建保真充分，作者承认弱接地、罕见、抽象或跨模态弥散概念仍可能失败，并受稀疏度与流形权重影响。伴随网站提供可试听的编辑示例，可对照基线漂移现象理解保持性差异。下文值得重点核查的是反演支撑是否真正反映音频侧激活结构而非文本对齐假象，以及更强编辑是否必然带来保持性代价。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Pliploop/sparse-steer-retrieval/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 69. [相位突变如何帮助合奏中的钢琴转录](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-225-be4c3eb740/)

> 英文题目：*[Phase-Based Onset Enhancement for Piano Transcription in Ensemble Settings](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-225-be4c3eb740/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_225.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1q6m5cB7E7MDnHnBZX1_LhNlSFO1Oy4nd&export=download)

👥 **作者与机构**

- Hyemi Kim：Electronics and Telecommunications Research Institute &#40;ETRI&#41;, Daejeon, South Korea；Kim Jaechul AI Graduate School, KAIST, South Korea
- Jiyun Park：Graduate School of Culture Technology, KAIST, South Korea
- Juhan Nam：Kim Jaechul AI Graduate School, KAIST, South Korea；Graduate School of Culture Technology, KAIST, South Korea

📌 **核心摘要**

**问题与瓶颈：** 钢琴转录的输入是包含钢琴与其他乐器的混合录音，输出是钢琴音符的起音（onset，指音符起始时刻的能量突发）、偏移、音高与力度，以及延音踏板状态。独奏场景下基于对数梅尔谱或常数 Q 变换的幅度表示已取得很高精度，但在三重奏与协奏曲等合奏场景中，当乐队以高能量持续音保持而低能量钢琴起音同时出现时，两者在频域的幅度分量重叠，起音特征被掩蔽。同音高或谐波重叠时该失效更严重，仅靠多乐器数据增广仍难以区分钢琴与其他声部。相位在持续强音段相对稳定，而新的钢琴激励会带来任意初相，造成同频带内的突发相位变化，这为幅度失效提供了互补线索。

**核心思路与方法架构：** 本文的实质增量是保留 Transkun 半马尔可夫条件随机场（semi-CRF，将转录建模为非重叠时间区间序列的结构化预测，无需帧级后处理）的区间打分骨干与梅尔表示，仅增加一路相位起音显著性分支。沿一条 44.1 kHz 混合录音样本看，信号先经窗长 4096 点、跳长 1024 点的短时傅里叶变换（STFT，用于联合分析随时间变化的频率结构）得到极坐标表示 \(X(f, t) = |X(f, t)|e^{j\phi(f, t)}\)，其中 \(|X|\) 为幅度，\(\phi\) 为相位，下标 \(f\) 为频点，\(t\) 为帧序号。一阶相位差 \(\Delta\phi(f, t) = \arg e^{j(\phi(f, t)-\phi(f, t-1))}\) 度量相邻帧的相位变化，显著性定义为 \(S(f, t) = |\Delta\phi(f, t)| \cdot |X(f, t)|^{\gamma}\)，\(\gamma\) 取 1 以抑制噪声起伏并突出真实起音。\(S\) 经由层归一化加两层线性层与 GELU 激活的多层感知机起音头得到每一帧与 88 个琴键的起音概率 \(p_{onset}(i, p)\)，经对数变换的相位起音分以权重 \(\lambda_{phase} = 100\) 加到梅尔区间分上，且同一始发帧 \(i\) 的所有区间共享该加项。踏板仅改变衰减而不引入新激励，相位连续性得以保持，因此 2 个踏板控制的分数图不做该增强，训练以条件似然加属性损失加起音二元交叉熵联合优化，推理沿区间序列解码。

**关键实验与核心代价：** 在 MAESTRO v2 Trio 子集的音符起音 F1 上，Transkun 为 93.6%，Transkun-Phase 为 94.7%，后者高于前者。同一划分的音符起音加偏移 F1 为 82.2% 对 83.9%，后者高于前者，音符起音加偏移加速度 F1 为 80.8% 对 82.8%，后者高于前者。在 PCD-K 上的音符起音 F1 为 87.9% 对 90.5%，后者高于前者，音符起音加偏移 F1 为 68.1% 对 71.0%，后者高于前者。消融中 MAESTRO v2 Trio 的音符起音 F1 为纯幅度 93.96 对一阶相位组合 94.83，后者高于前者，而 PCD-K 的音符起音加偏移加速度 F1 为一阶组合 57.41 对纯幅度 57.85，后者略高于前者，构成例外。评测均采用 mir_eval 音符与踏板指标，起音容差为 50 ms，偏移容差为 50 ms 与音符时长 20% 中的较大者，力度容差为 0.1，未做人工主观听测。训练需 500K 次迭代、批量为 8，在单张 NVIDIA RTX 4090 上约 6 天，论文未报告推理时延或实时率。

**适用边界与深读导览：** 结论成立前提是古典三重奏与协奏曲的合奏录音、Disklavier 单房间录制与等电平混音，Symphony 增广的随机增益范围与真实舞台声平衡仍有差距，其他风格与真实音乐厅混响未覆盖。PCD-K 踏板与帧级在混合输入可比行中论文报告最优为环境声增广的 Transkun_Aug 而非本文方法，速度估计在复调下本身定义不清，作者将其归为推测而非实测因果。深读可沿持续强音下相位不连续如何挽回漏检的召回增益追踪起音头与区间分的相互作用，并对照踏板与速度两处例外判断相位线索的适用边界。

🔗 **开源资源**

- 论文所列链接：<https://github.com/yujia-yan/transkun> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/mimbres/YourMT3> — 链接可访问（HTTP 200）

- 论文所列链接：<https://zenodo.org/records/21528883> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 70. [音素与旋律如何共同支撑可控翻唱生成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-269-41c4fc87d4/)

> 英文题目：*[MPEcho: A Melody and Phoneme-Aware Generative Framework for Controllable Cover Song Generation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-269-41c4fc87d4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_269.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=15wNLwtWm5Dsx9ymQRRIivVXP3w43Kcln&export=download)

👥 **作者与机构**

- Wei-Jaw Lee：GICE, National Taiwan University；AI-CoRE, National Taiwan University；Taiwan AI Labs
- Hsuan-Yu Yeh：GICE, National Taiwan University；Taiwan AI Labs
- Ting-Yi Hu：GICE, National Taiwan University；AI-CoRE, National Taiwan University
- Chih-Pin Tan：GICE, National Taiwan University；AI-CoRE, National Taiwan University
- Fang-Duo Tsai：GICE, National Taiwan University；Taiwan AI Labs
- Yi-Hsuan Yang：GICE, National Taiwan University；AI-CoRE, National Taiwan University；Taiwan AI Labs

📌 **核心摘要**

**问题与瓶颈：** 翻唱生成（cover song generation，保留参考歌曲旋律与语言内容并重建演唱与伴奏其余成分的任务）以参考音频、歌词与文本提示为输入，以新的完整歌曲音频为输出。主流歌词到歌曲模型以句子级歌词控制生成，SongEcho 在此之上加入基频（fundamental frequency，F0，表征嗓音振动频率的声学参数）序列与浊音 / 清音（voiced/unvoiced，V/UV，指示当前帧有无基频的标签）标签强化旋律一致性，但两者均缺乏音素级时间分辨率。论文引言报告这种隐式语言信息无法保证歌词准确，音素错误率高达 45.62%，损伤感知质量。歌唱语音合成虽有精细音素控制，却局限于孤立人声，无法处理复杂伴奏下的全曲生成。

**核心思路与方法架构：** 与最接近的 SongEcho 相比，MPEcho 的实质增量是保留 ACE-Step 的扩散 Transformer（diffusion transformer，DiT）主干、RMVPE 旋律分支与实例自适应逐元素线性调制（instance-adaptive element-wise linear modulation，IA-EiLM）适配器，仅新增音素编码器与长度调节器（length regulator，LR，将音素嵌入按时长重复展开以对齐音频时间轴的模块）构成的音素分支，并以多条件引导在推理时解耦文本、歌词与时变控制。图 2(a)中紫色为 ACE-Step 主干、蓝色为 SongEcho 旋律条件、绿色为新增音素编码器与长度调节器，中间翻唱生成同时接收三条箭头：歌词斜下、旋律水平与音素斜上，右侧为生成波形。参考音频经 RMVPE 提取 F0 得到旋律条件，同一音频经 Phonsa（基于 Whisper 的歌声音素转写模型，提供音素序列与起止时间的模块）转写得到音素序列与时长。音素嵌入经 4 层 2 头前馈 Transformer 编码为 256 维表示后由 LR 按时长重复展开，再经下采样与补齐得到与 DiT 隐状态等长的音素条件。两路时变条件融合后经 IA-EiLM 注入，文本提示与歌词仍走 ACE-Step 原有编码器，最终由条件去噪器经流匹配训练生成潜变量并解码为翻唱波形。

**关键实验与核心代价：** 在内部中文测试集 131 条上，SVS 式音素与旋律联合（ID 3 MPEcho M+P）在与 SongEcho 相同引导下将音素错误率（phoneme error rate，PER，越低越好 ↓）从 ID 1 SongEcho M 的 0.4562 变为 0.1865，低于从零生成基线 ACE-Step 的 0.4348，而原始音高准确率（raw pitch accuracy，RPA，越高越好 ↑）从 0.5779 变为 0.5764，原始色度准确率（raw chroma accuracy，RCA，越高越好 ↑）从 0.5864 变为 0.5846，基本持平。同设置下 JAM 式（ID 4 M+P*）的 PER 为 0.7125，高于 SVS 式的 0.1865，尽管其 RPA 为 0.6141，高于 SVS 式的 0.5764，呈现旋律保持但歌词崩坏的代价。仅音素（ID 2 P）的内容享受度（content enjoyment，CE，越高越好 ↑）为 4.1731，低于 ID 1 的 6.4657，且 RPA 为 0.0667，低于 ID 1 的 0.5779，说明无旋律锚定时刚性边界干扰音高生成，论文未报告实时率或推理时延。在普通话 GTsinger 测试集 16.54 小时上，Phonsa 将平均绝对误差（mean absolute error，MAE，越低越好 ↓）从 Montreal 强制对齐器（Montreal Forced Aligner，MFA）的 233.9 ms 变为 32.6 ms，正确起音比例（percentage of correct onsets，PCO，越高越好 ↑）从 0.767 变为 0.965。25 名参与者的 5 点人工主观平均意见分（mean opinion score，MOS，越高越好 ↑）显示整体项从 ID 1 的 2.92±0.99 变为多条件引导代表配置 ID 9 的 3.57±0.91，客观上 ID 9 的 RPA 为 0.6241，高于单引导的 0.5764，PER 为 0.1793，低于单引导的 0.1865，主客观均指向联合条件更优。

**适用边界与深读导览：** 结论成立前提是普通话单歌手场景，Phonsa 训练与评测仅用普通话歌唱数据，MPEcho 训练用内部中文 13,045 条约 1,427 小时，测试仅 131 条，未覆盖多歌手、多语种与丰富韵律控制，作者在结论中明确承认单歌手限制。CLAP 分数整体偏低，作者归因于训练数据与中文老歌分布的域失配，提示文本对齐指标在此分布下解释力有限，论文提供的音频示例页可对照试听旋律跟随与咬字清晰度现象。值得深读的线索是 SVS 式清晰连续边界何以在轻量适配器预算下建立可靠音素到音频对应，而 JAM 式模糊填充为何失效，以及多条件引导如何在保持旋律时松绑歌词与音质的权衡。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 71. [联合分布流匹配如何改善合成器外真实声音的重建](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-3-96a6be4bb7/)

> 英文题目：*[Off-Manifold Robustness in Synthesizer Inversion with Joint Distribution Flow Matching](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-3-96a6be4bb7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation) → [声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_3.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1iYlovqiPXqwZKlBfYJmrIMXKNu8KNbuY&export=download)

👥 **作者与机构**

- Ben Hayes：Sony Computer Science Laboratories Paris

📌 **核心摘要**

**问题与瓶颈：** 合成器反演指从一段目标音频推断能重建该声音的合成器控制参数，输入是音频波形或其时频表示，输出是连续与离散参数向量，困难在于正向合成映射非单射且高度非线性，多个参数可对应同一声音。现有生成式条件建模把音频当作固定条件，只在合成器自身渲染的带参数标注音频上训练，这些音频落在合成器音频流形上。当用户给出真实录音这类流形外音频时，模型需在未见分布上外推，论文实测条件基线在 SURGE XT 合成音频子集上 MSS 为 10.38，在真实录音子集上为 15.50，直接暴露训练测试失配。用可微数字信号处理直接监督真实音频会失去生成训练优势并绑定特定可微实现，强化学习微调则需逐合成器设计奖励且难以规模化。

**核心思路与方法架构：** 与最接近的编码器条件基线相比，本文保留整流流匹配训练框架，改动是将音频从固定条件变为与参数联合建模的第二模态，并为两模态分配独立噪声时刻，在完整时间方块上学习联合速度场。沿一条 3.0 s 立体声 44.1 kHz 样本看，音频先变为对数梅尔频谱图，窗口为 25 ms，跳跃为 10 ms，再切块为音频标记，参数向量经线性映射到 [-1, 1] 且离散参数经独热编码后变为逐参数标记，两类标记拼接后送入单个扩散变换器，在给定双时刻条件下预测两模态速度，训练目标是回归条件速度样本 \(X_1 - X_0\) 与 \(Y_1 - Y_0\)，推理时固定音频参考沿顶部边缘用欧拉求解器积分 20 步得到参数，再送回合成器重合成。训练中见过大量部分加噪音频状态，推理还可用部分加噪参考做平滑后验，通道归一化统计在前 8k 个频谱图上估计后冻结，效果器与已知非确定性调制在渲染前关闭，推理使用完整 3.0 s 参考，原文未说明流式约束。

**关键实验与核心代价：** 在 SURGE XT 真实录音子集上，多尺度频谱距离 MSS ↓ 指标下，JDF 为 7.68，Conditional 为 15.50，前者低于后者。在 DEXED 真实录音子集上，同一 MSS ↓ 指标下，JDF-A 为 7.98，Conditional 为 13.03，前者低于后者。在 SURGE XT 合成音频子集上，同一 MSS ↓ 指标下，JDF 为 6.30，Conditional 为 10.38，前者低于后者，说明流形外提升未牺牲域内性能。仅在条件反演边训练的 Unif-PARAMONLY 共享同一联合架构，原文报告其流形外表现仍弱于 JDF 与 JDF-A，据此判断架构改进贡献较小而联合目标起主导作用。本文未进行人工主观听测，仅报告重建距离，未提供 MOS 与 UTMOS/DNSMOS 等神经代理指标的一致性对照。最显著代价出现在 SURGE XT 真实录音子集的频谱最优传输距离 SOT ↓ 上，Conditional 为 0.232，JDF 为 0.317，前者低于后者，且同一子集上 JDF-A 与 JDF 在 MSS 上为 7.69 与 7.68，基本持平。

**适用边界与深读导览：** 结论成立前提是 3.0 s 单事件孤立声音与 44.1 kHz 渲染评估，作者承认流形外匹配片区定义宽松，聚合重建距离会掩盖失效模式，且合成器选择偏向西方流行制作惯例，未验证其他合成范式。未覆盖场景包括长时混合、多事件与强混响录音的部署表现，以及不同时间方块采样分布与权重下的稳定性，推理噪声水平与无分类器引导强度的联合调参仍需启发式搜索。论文提供试听页可对照重建现象与基线差异，但未附听感评分。值得深读的是独立噪声时刻如何让同一速度场同时约束联合、条件与边缘路径，以及推理端轻微加噪为何在保留粗结构的同时抑制不可重建细节。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 72. [从棱网格到拍与下拍的节拍跟踪新路径](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-320-d58f51c1bf/)

> 英文题目：*[Explore This\! Beat and Downbeat Tracking From a Learned Tatum Grid](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-320-d58f51c1bf/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_320.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1f2kS2j0EPMN90ZLuxNycFYPVUZHcnvgB&export=download)

👥 **作者与机构**

- Robert Kihlborg：机构信息未能从会议 PDF 纯文本可靠映射
- André Holzapfel：机构信息未能从会议 PDF 纯文本可靠映射
- Jan Schlüter：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 拍子与下拍跟踪以音乐录音为输入，输出拍子与下拍在时间轴上的位置。主流路线先将音频转为频谱图，用神经网络输出逐帧拍子与下拍激活，再以动态贝叶斯网络（Dynamic Bayesian Network，DBN）或峰值提取得到离散事件。该路线把各帧与各层级的概率独立建模，难以表达层级依赖与节拍模糊性，局部概率相同的输出可能对应完全不同的节拍解释。有 DBN 的系统常假设恒定拍号，无 DBN 的系统易出现重复或缺失下拍，而常用 F1 同样把拍子与下拍当作独立事件评分。训练与评测数据高度偏向恒定拍号，97.7% 训练曲目每分钟少于一次拍号变化，其中 85% 为 4/4 拍、9.6% 为 3/4 拍，连续性指标 AMLt 仅考虑二或四分组，对 12/8 拍与 4/4 拍的互释直接判错。

**核心思路与方法架构：** 与最接近的 Beat This 相比，本文保留前端与 6 层 Transformer 主干并将中间维度 K 取为 256，以可微 tatum 网格加子网格的联合分布代替独立逐帧概率。对 30 秒输入，128 维 mel 频谱图以 50 帧 / 秒给出 1500 帧，先经前端变为 1024 维序列再投影到 256 维，经过前 3 层 Transformer 后按 1 秒窗口估计 tatum 网格。每个窗口从 12 个覆盖 30–480 脉冲 / 分钟的候选正弦波中选出最可能者，拼接并以 3 帧标准差高斯平滑后取峰值得到 tatum 点，正弦、余弦与 tatum 点掩膜投影到 256 维后加回主流，再经后 3 层 Transformer 在每个 tatum 点预测节拍周期与相位的联合分布。图 2 中弯曲箭头起点为前三层 Transformer 输出端、跨过 Grid 直达加号的主流残差旁路，直箭头为 Grid 模块输出到加号的网格分支，两路相加后进入后三层，该设计显式保留多速度与多拍号假设。推理支持阈值与维特比两种方式且维特比不确定常数 s = 3/10，流式与实时属性论文未说明。

**关键实验与核心代价：** 在 GTZAN 留出测试集上，拍子 F1 指标下本文阈值推理为 87.9 ± 0.8，低于 Beat This 的 89.1 ± 0.3。在排除无下拍标注的交叉验证变拍号子集（59 首，占 1.6%）上，下拍 CMLt 阈值推理为 46.9，高于 Beat This 的 36.4，而纯 4/4 子集上阈值推理为 84.0，高于 Beat This 的 78.9。终测网格召回为 90.5 ± 2.0，构成终值上限，交叉验证中 Candombe 召回为 99.3 而 ASAP 仅为 80.9，差异极大。主要代价是子网格被迫用均方误差代替二元交叉熵，网格仅允许每秒变速一次且对每拍 tatum 数不规则无直接惩罚，超参数敏感。

**适用边界与深读导览：** 结论成立依赖网格包含真拍且拍号相对稳定，对古典乐的速度起伏、拍号突变与 SMC 类采样仍易失效，网格过快或减半都会拉低正则性。维特比与阈值总体接近，说明联合分布的表达力尚未释放，或现有数据模糊样本太少，任一环节改善都可能提升上限。值得深读的线索是网格召回天花板如何形成，以及子网格随时间不一致的 KL 约束在变拍号处为何松动，这决定了网格加子网格路线能否真正超越独立逐帧建模。

🔗 **开源资源**

- 论文所列链接：<https://github.com/CPJKU/explore_this> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 73. [从音频实例学隐式风格再按主歌单编配钢琴](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-363-ee85090845/)

> 英文题目：*[Learning Music Style for Piano Arrangement Through Cross-Modal Bootstrapping](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-363-ee85090845/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.9/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_363.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1bdzeYv9paHB4lAZHOvQKCWOGHTXXPCnz&export=download)

👥 **作者与机构**

- Jingwei Zhao：Songscription；School of Computing, National University of Singapore
- Gus Xia：Mohamed bin Zayed University of Artiﬁcial Intelligence &#40;MBZUAI&#41;
- Ziyu Wang：Mohamed bin Zayed University of Artiﬁcial Intelligence &#40;MBZUAI&#41;；Courant Institute, New York University
- Ye Wang：School of Computing, National University of Singapore

📌 **核心摘要**

**问题与瓶颈：** 钢琴封面生成要求把音频录音 reinterpret 为符号钢琴演奏，既要弹对内容又要弹对感觉，输入是提供风格的音频范例与提供内容的领谱 MIDI，输出是富有表现力的钢琴 MIDI 演奏。现有转录路线能提取旋律与和弦，却难以捕捉伴奏织体、律动型与力度速度等演奏动态，文本标签如浪漫或爵士又过度简化了可感知的细腻差异。单模态音乐大模型分别擅长音频或符号内容建模，但缺乏跨模态隐式风格控制，且风格与内容在音频中天然耦合，难以直接迁移。

**核心思路与方法架构：** 本文沿用冻结两侧大模型而只经中间瓶颈与适配增量传递条件的思路，保留 MusicGen 音频表示与 MuseCoco 符号生成能力，新增查询变换器与低秩适配条件接口。查询变换器（Querying Transformer，Q-Former）是一种轻量跨模态对齐变换器，作用是从音频隐藏表示中抽取可被符号实现的风格表示。沿单条样本看，10 秒 32 kHz 波形进入冻结的 MusicGen 得到音频隐藏状态，K 个随机初始化查询向量经交叉注意力抽取风格，输出 \(Z \in \mathbb{R}^{K \times 768}\)，再与领谱音符拼接后送入冻结的 MuseCoco 经低秩适配生成包含拍号、速度曲线、音高、时值与力度的编曲序列。第一阶段用松对齐配对抑制逐音符记忆，第二阶段用窗口滑动支持长曲，两侧主干明确冻结，第一阶段训练 Q-Former，第二阶段引入 LoRA，第二阶段 Q-Former 是否继续更新原文未明确说明，推理时仅保留音频流抽取风格。

**关键实验与核心代价：** 在 POP909 分布内封面任务上，内容指标 Melody Chroma Accuracy 以 Ours 的 32.0 ± 0.5% 低于 PCG2 的 39.3 ± 0.6%，构成明确反例，风格指标 Grooving Pattern Coherence 以 Ours 的 79.2 ± 0.5% 数值上高于 PCG2 的 78.4 ± 0.6% 但原文显著性分组字母同为 a，不宜表述为统计显著领先。在 Ballroom 与 GTZAN 分布外 100 首测试上，Tempo Accuracy 以 Ours 的 79.4 ± 1.1% 高于 PCG2 的 57.6 ± 1.5%，MCA 以 17.8 ± 0.3% 对 17.2 ± 0.3% 数值相近且显著性分组同为 a。在 128 候选的音频到 MIDI 检索中，无转调设置下 Ours 的 Acc@1 为 71.4 ± 1.5% 高于 CLaMP 的 3.4 ± 0.4%，平均排序为 2.1 ± 0.1 低于 CLaMP 的 42.5 ± 0.2。风格迁移消融中 Ours 的 MCA 为 28.9 ± 0.5% 高于无第一阶段预训练变体的 25.1 ± 0.5%，主观听测 21 人评价显示相干性与整体音乐性显著占优而自然度与 PCG2 相当，本文未使用 UTMOS 或 DNSMOS 等神经代理指标。主导代价是去掉第一阶段后内容与速度保持明显回落，原文未披露训练与推理的耗时显存或 RTF。

**适用边界与深读导览：** 结论成立依赖于可获得旋律与和弦领谱、目标为钢琴符号编曲且训练集中于流行与钢琴录音，未覆盖无领谱端到端转录、非钢琴声部生成与实时交互部署，有音频演示页可对照试听编曲质感与基线差异。值得深读的线索是松对齐与三目标瓶颈是否真正剥离了音高内容而保留律动力度，以及检索排序与生成条件各自依赖的相似度是否一致。

🔗 **开源资源**

- 论文所列链接：<https://zhaojw1998.github.io/bossa/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 74. [几何迭代检索如何重建神经音频编解码残差层](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-372-3ba33af94d/)

> 英文题目：*[Geometric Iterative Retrieval for Neural Audio Codec Resynthesis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-372-3ba33af94d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_372.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Ru7o4o3cEvg2syCkhEJoS4co4XSgUYbe&export=download)

👥 **作者与机构**

- Leo Schmidt-Traub：ETH Zurich
- Frederic Berdoz：ETH Zurich
- Luca A. Lanzendörfer：ETH Zurich
- Roger Wattenhofer：ETH Zurich

📌 **核心摘要**

**问题与瓶颈：** 输入是经神经音频编解码器量化的语音或音乐，任务是从粗糙的第一层残差向量量化（Residual Vector Quantization，RVQ，将连续隐变量分解为多层码本向量之和的离散表示）码本重建高质量音频，输出是补全后经解码器还原的波形。现有路线分为离散逐层分类和连续单步回归，前者用交叉熵把所有错误码本同等惩罚，对码本空间中的远近不敏感且早期误预测会向下传播，后者在给定粗糙 token 时后验多峰，均方误差取条件均值造成过平滑，再经高度非线性输出投影后重建劣化。扩散类方法虽属连续迭代，但其噪声调度与编解码器自身的 RVQ 层级无关，每一步缺乏码本语义对应。

**核心思路与方法架构：** 与最接近基线的实质增量是保留 RVQ 层级作为迭代轴，但把每步从离散分类改为连续码本空间中的几何检索，并把层间条件从固定加和改为学习式非加和聚合。DAC 编码器输出的第一层 token 序列 x1 经各自可学习嵌入表映射后，聚合器对第 1 至 k-1 层嵌入做自注意力加权得到隐状态，12 层 DeBERTa-v3 编码器处理后再经投影头映射到码本维度 d = 8 的预测向量，训练时用沿码本轴的因果掩码一次前向同时预测第 2 至 D 层并以真值低层为条件，推理时沿码本轴自回归执行 D-1 = 8 步确定性预测，每步最近邻量化后再拼入下一步，DAC 的编码器、量化器、各层输出投影与解码器全程冻结，只有 Transformer 主干、聚合器与投影头更新。

**关键实验与核心代价：** 在 MTG-Jamendo、Common Voice 和 FMA 各 500 个片段共 1500 个片段的合并验证集上，以 9 层 DAC 重建为参考，对数谱距离（Log-Spectral Distance，LSD，越低越好 ↓）下本文方法为 10.61，低于离散分类基线 CE 的 12.42，也低于 MSE 单步回归的 12.86。在信号失真比（Scale-Invariant Signal-to-Distortion Ratio，SI-SDR，越高越好 ↑）下单步余弦回归 OSR 为 -0.22，高于本文方法的 -0.63，弗雷歇音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）下 OSR 为 0.61，也低于本文方法的 0.94，说明客观收益集中在 LSD。19 位听众对 9 个 10 秒片段的双盲 0-100 分评分中本文方法均值为 54.0，高于 OSR 的 43.4，也高于朴素首层解码的 23.8，平均每试次差值分别为 11.2 和 31.4。主导代价是层数外推后噪声超过信号，K = 3 时 FAD 为 0.43 而 K = 9 时为 0.94，K = 3 截断在客观指标占优但听感仍落后完整解码 5.3 分。

**适用边界与深读导览：** 结论成立前提是 DAC 44.1 kHz、D = 9、V = 1024、d = 8 且首层为真值给定，不覆盖粗糙层自身由生成模型产生、其他 RVQ 编解码器或实时流式部署的情形。值得深读的线索是逐层目标、对比损失与注意力聚合各自的增量是否独立成立，以及为何频谱保真度与听感偏好在高层残差上走向相反，这直接关系到重合成任务需要何种客观指标。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ETH-DISCO/codec-resynthesis> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 75. [MambaVoice 轻量视听歌声分离的混合建模路径](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-379-18e90a53e7/)

> 英文题目：*[MambaVoice: Lightweight Audiovisual Singing Voice Separation via a Hybrid Mamba-Transformer Model](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-379-18e90a53e7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation)；[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_379.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Rg_ZcPCVn-ja8dcMHvMV8OL6slxggSgW&export=download)

👥 **作者与机构**

- Adithi Shankar：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Gopika Krishnan：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Gloria Haro：Intelligent Multimodal Vision Analysis Group, Universitat Pompeu Fabra, Barcelona, Spain；Serra Húnter Fellow Programme, Universitat Pompeu Fabra, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

📌 **核心摘要**

**问题与瓶颈：** 音视频歌声分离的输入是含伴奏与和声的混合波形加目标歌手的面部视频，输出是目标领唱的时域波形。困难在于领唱与伴唱音色相近且谐波密集重叠，纯音频模型易发生目标交换，即在连续重叠中跟错声源。已有 U-Net 类结构感受野固定，难以建模长时音乐依赖，而纯 Transformer 自注意力具有二次复杂度，训练与推理代价高。

**核心思路与方法架构：** 与最接近的 VoViT 基线相比，实质增量是保留完整注意力做全局频谱融合，但把线性复杂度的选择性状态空间模型放在前面做时序前端，并换用音乐先验的频带划分编码与视觉乘性门控融合。音频路将 256 个频点的复频谱按 (0,4)、(4,12)、(12,28)、(28,52)、(52,84)、(84,128)、(128,192)、(192,256) 划为 K = 8 个非均匀子带，经一维卷积与线性投影压缩为 8 个 128 维频带嵌入，再经跨频带多头自注意力拼接为 T × 512 音频表示。另一路将 68 点二维人脸关键点经时空图卷积网络得到视觉嵌入并投影至相同维度，经可学习矩阵与 Sigmoid 生成取值在 [0,1] 的门控掩码，与音频表示逐元素相乘后送入 2 层 Mamba 加 2 层 Transformer 的混合主干，最后由 1 × 1 卷积估计复数比值掩码并与混合频谱相乘，经逆短时傅里叶变换重建波形。训练目标为时域 L1 损失与多分辨率短时傅里叶变换损失的加权组合，原文未说明两项权重。

**关键实验与核心代价：** 在 Acappella 未见未闻测试集 50% 干扰条件下，M-T-Hybrid 的信号失真比 SDR（越高越好 ↑）为 14.18 dB，高于 VoViT 基线的 13.76 dB，参数量为 16.2M，低于 VoViT 的 39.0M；但在信号干扰比 SIR（越高越好 ↑）上 M-T-Hybrid 为 20.17 dB，低于 VoViT 的 21.84 dB。在同一 Acappella 划分 100% 干扰压力测试 N = 1500 中，M-T-Hybrid 的 SDR 为 11.11 dB，低于按原文 50% 课程训练的 VoViT 的 11.82 dB，但高于同为 100% 干扰课程重训的 VoViT 100% 的 8.83 dB。在跨数据集 URSing 50% 干扰 N = 959 中，M-T-Hybrid 平均 SDR 为 5.58 dB，高于 VoViT 的 1.83 dB，中值 SDR 为 10.18 dB，高于 VoViT 的 4.64 dB。主导消融显示频带划分版 M-T-Hybrid 的 14.18 dB 高于均匀卷积 Spec2Vec 版的 10.92 dB，排序上 M-T 的 14.18 dB 高于逆序 T-M 的 12.86 dB。代价方面分离网络前向时间为 3.93 ms，低于 VoViT 的 11.57 ms，原文报告为 2.94 倍加速，但该计时不含人脸关键点提取。人工平均意见分 MOS（越高越好 ↑）听测中 M-T-Hybrid 音质 3.56 分与 VoViT 的 3.53 分相当，隔离度 3.88 分与 VoViT 的 3.82 分相当，作者自述为可比而非超越。

**适用边界与深读导览：** 结论成立依赖于 16 kHz 重采样、固定短时傅里叶变换参数、MUSDB18 与 AudioSet 增强混合以及可靠人脸跟踪前提，未覆盖无可见人脸、跟踪失效或更短分块部署情形，且听测样本过小只能认定音视频系统优于纯音频而不能区分两种音视频模型。值得深读的线索是线性时序压缩在前、全局注意力精修在后的顺序为何在两种数据集与两种干扰比例下同时稳定，以及视觉门控在连续人声重叠中维持身份锚定的具体失效边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 76. [用注意力权重丈量音乐口味：歌词、声音与流行度谁在解释播放选择](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-402-2031303d4c/)

> 英文题目：*[Exploring Musical Taste : Analyzing User Content Preferences through Attention Mechanisms](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-402-2031303d4c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐推荐](/audio-research-portal/papers/?concept=task.music-recommendation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.5/10 | 技术严谨 7.2/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_402.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1-VlcHgbIDInE-rYyvTdUIknP6rfLyvKu&export=download)

👥 **作者与机构**

- Yan-Martin Tamm：University of Tartu, Institute of Computer Science
- Anna Aljanaki：University of Music and Performing Arts Graz, Institute of Electronic Music and Acoustics

📌 **核心摘要**

**问题与瓶颈：** 音乐选择同时受声音、歌词文本与社会语境影响，输入为用户收听历史与歌曲多模态内容，输出为用户是否会播放某首歌曲的预测。现有混合推荐常把音频、歌词与标签、流派等汇总特征混在一起，标签把声学内容、歌词内容与文化定位压缩为单一符号，难以把预测贡献归因到具体来源。另一重困难是观测到的模态优劣混淆了两件事，即该模态对听众是否重要，以及提取到的特征是否抓住关键信息，例如短时统计的低层频谱描述与听众实际描述音乐的属性仅弱相关。

**核心思路与方法架构：** 与最接近的因子分解机基线相比，实质增量是为每对特征交互增加小型注意力网络并做归一化加权，同时刻意去掉歌曲向量嵌入而只保留歌曲标量偏置，使歌曲偏好只能经由内容与流行度通道流动。以单次交互为例，1024 维 MuQ 音频向量与 768 维 MPNet 歌词向量经双层感知机投影到 32 维共享空间，类别字段经查表得到 32 维向量，各内容向量与用户向量做内积后送入注意力网络并在字段间做 softmax，得到加权求和分数。乐器曲按构造屏蔽歌词投影使该项贡献为零，推理时对同一用户全部已观测交互的注意力向量取均值，形成加和为 1 的个人画像，直接回应归因根因。

**关键实验与核心代价：** 在 Music4All-Onion 与 LFM-2b 按 Spotify 编号求交并过滤后，覆盖 53,504 个用户与 56,462 首歌曲的 26,199,335 个用户与歌曲对，全模型全局注意力均值为歌词 0.342 ± 0.06 高于音频 0.281 ± 0.03，流行度为 0.334 ± 0.04，有歌词标记为 0.043 ± 0.05，摘要中 0.34 与 0.28 为上述前两项的舍入写法。双内容轴取大者为其主导时 79.1% 用户以歌词为主导，摘要中 79% 为其舍入写法。在同一划分下以测试集全库排序指标 NDCG@50 衡量，全模型 LAP 为 0.090，高于无流行度变体 LAnP 的 0.081。以配对 AUC 衡量，全模型为 0.941，高于 LAnP 的 0.930，其中配对 AUC 系对每个测试交互采样 4 个随机负例计算，全库指标系对每位测试用户排除训练验证已见后全库打分取前 50 统计。主导收益的代价是表征质量敏感，将 MuQ 换成手工低层特征后音频三通道合计注意力降至 0.21，且流派模式变弱，不涉及语音合成故无主观听测。

**适用边界与深读导览：** 结论成立依赖 last.fm 用户的非代表性曝光结构，数据集正中发行年份为 2011 年而头部艺人偏离 2010 年代主流，流行度注意力同时承载曝光与偏好，作者提示直观解读需谨慎。用户向量仍为自由向量并可能编码协同模式，注意力分数仅为给定用户语境下的相对预测贡献，而非内在偏好的因果分解。值得深读的是流派忠诚用户群的注意力分布是否随熵与乐器比例系统漂移，以及更换更强表征后歌词主导是否依然成立，可对照原文流派分布图与手工特征对照组检验稳健性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Darel13712/afm_music_taste> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 77. [分轨错峰交接的自动 DJ 过渡优化](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-428-8fe153eb0b/)

> 英文题目：*[MixWeaver: Stem-Aware Automatic DJ Transition Generation via Structured Discrete Optimization](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-428-8fe153eb0b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) → [音乐混音](/audio-research-portal/papers/?concept=task.music-mixing)
- **研究方法**：[进化优化](/audio-research-portal/papers/?concept=method.evolutionary-optimization)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_428.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1AaciRYgY_9G7UyVaKr_Uq5cZ4sxyxWHH&export=download)

👥 **作者与机构**

- Xuran Zhou：University of California San Diego, United States
- Xunyi Jiang：University of California San Diego, United States
- Churan Zhi：University of California San Diego, United States
- Junda Wu：University of California San Diego, United States
- Julian McAuley：University of California San Diego, United States

📌 **核心摘要**

**问题与瓶颈：** DJ 转接指在两首曲目的结尾与开头重叠区内完成交接，要求节奏连续、结构对齐与听感连贯。本文输入为离场曲 A 与入场曲 B 的音频，输出为分轨增益包络作用后的混音信号。既有规则模板依赖固定淡入淡出与手工均衡切换，难以协调鼓、贝斯、人声与其他这 4 路分轨在不同时刻错峰交接；学习混音器参数的方法直接预测推子与均衡曲线，缺乏对音乐结构、声部冲突与能量稳定的统一可解释建模，而 cue 点估计只解决在何处切歌，不解决如何切歌。

**核心思路与方法架构：** 本文保留基于音乐分析的预处理，新增分轨感知的离散候选空间与可解释打分加结构化搜索。单条样本先对 A 与 B 分别估计拍网格、速度、调性与结构边界并映射引子与尾奏至最近强拍，将 A 向 B 对齐速度并在需要时移调而保持 B 为参考，再用 Demucs 分解为 4 路分轨并在共享重叠区 q 内按拍对齐跳步网格提取基于均方根（RMS）的 dB 域特征。每路分轨在 q 内自选子窗口与配对模板生成离场衰减与入场增强曲线，窗口外增益固定，4 路组合构成完整候选，候选数常达数百万至数千万；打分综合声部重叠控制、增益平滑与总能量稳定三类归一化惩罚，遗传算法以完整分轨组合为个体经选择、交叉、变异与精英保留最大化该分数，多随机种子取最优后在幅度域渲染，全过程免训练且为离线整段搜索。

**关键实验与核心代价：** 在 2,000 余对同风格转接对上的候选空间消融中，完整设置的客观分数为 -0.38，高于仅线性交叉淡化的 basic_swap_only 的 -0.44，也高于固定窗口的 fixed_window 的 -0.62。对偶胜率按对统计且平局拆分，完整设置为 87.5%，basic_swap_only 为 8.4%，fixed_window 为 4.1%。平均耗时分别为 20.2 s、13.6 s 与 9.2 s，完整设置质量最高但耗时最长，原文未说明硬件环境。在全目标重打分下的打分消融中，完整打分以 23.4% 的对偶胜率居首，移除总能量稳定后胜率为 1.9%，为单项移除中最低。23 名听众共 230 个原始判断的盲听 A/B 偏好中，本文方法以 69.1% 被偏好，95% Clopper-Pearson 置信区间为 62.7% 至 75.0%，其中 14 名有经验 DJ 为 79.3%，9 名爱好者为 53.3%。15 人子集的 1 至 5 分感知评分经 Wilcoxon 符号秩检验与 Holm-Bonferroni 校正后在对齐、结构、和声、频谱与自然度五项显著更高，响度连续性无显著差异。

**适用边界与深读导览：** 结论成立依赖同风格配对、准确拍网格与调速调性对齐后的引子尾奏重叠区，以及 RMS 的 dB 域特征足以近似冲突与能量变化的前提，未覆盖任意 cue 点、硬切与掉拍交换等故意不连续风格，跨声部冲突与均衡建模仍具挑战，且私有曲库与 10 对小规模听测限制泛化。深读时可沿同一候选追踪 4 路窗口错峰如何同时压低人声与贝斯重叠惩罚又维持总能量二阶变化稳定，并核查打分诊断与听感显著性之间的证据分工。

🔗 **开源资源**

- 论文所列链接：<https://github.com/5pacedo9/MixWeaver> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.5281/zenodo.14877463> → <https://zenodo.org/records/14877463> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 78. [西方预训练音乐模型向伊朗古典音乐的适配代价与迁移](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-448-c72f86aff0/)

> 英文题目：*[Adapting Music Foundation Models to Iranian Classical Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-448-c72f86aff0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **研究条件**：[预训练](/audio-research-portal/papers/?concept=setting.pretraining)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.2/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_448.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1KRViX4ZWqrGRb1Ae4Qq2AhbltKa5C6Rk&export=download)

👥 **作者与机构**

- Pouya Mohseni：CIRMMT, McGill University
- Bagher BabaAli：University of Tehran
- Ichiro Fujinaga：CIRMMT, McGill University

📌 **核心摘要**

**问题与瓶颈：** 本文处理伊朗古典音乐理解，输入为 5 秒音频片段，输出为调式、艺术家与乐器类别标签，音乐以异音性织体、微分音调式、无西方和声与独特节奏乐器为特征。西方中心的大规模自监督音乐基础模型 (music foundation model，指在大规模音频上预训练通用表示并迁移到多种任务的主干) 在此类传统上存在表示偏差，可用非西方数据占比很小。现有持续预训练与参数高效迁移虽各有报道，但缺少在同一语料与同一基准下对所需适配量与领域预训练收益的系统比较，难以判断轻量适配是否足够。

**核心思路与方法架构：** 与最接近的冻结主干加探测基线相比，本文增量是保留 95M 参数 MERT-95M 主干，平行比较探测、完全微调、5 种参数高效微调与约 620 小时持续预训练，而非重训新基础模型。沿单条 5 秒样本追踪，波形先经卷积特征提取器，再经 Transformer 编码，取后 8 层表示做无加权层间平均并在时间维平均，得到定长嵌入后接 512 神经元单层分类器。参数高效迁移学习 (parameter-efficient transfer learning，简称 PETL，指仅更新小量子集或新增小模块的适配) 仅更新小量子集或新增小模块，如 Adapter 在每层注意力与前馈后插入瓶颈维度为 64 的残差多层感知机，LoRA 以秩为 16 的低秩增量作用于注意力层。持续预训练 (continual pre-training，简称 CPT，指在领域音频上继续自监督训练) 则重置优化器并以 MERT 的两类音乐与声学目标在 fairseq 中继续训练 400k 更新步。探测与完全微调保持原架构，Adapter 与前缀微调在推理引入少量额外计算，LoRA 训练后可合并回主干以消除开销，从而在保留通用表示的同时适配伊朗音乐决策边界。

**关键实验与核心代价：** 在 HamNava 真实复音多标签乐器识别测试集 Accuracy 上，冻结 MERT-95M 探测基线为 91.98，Adapter 为 94.27，高于基线。在同一任务 Macro F1 上，探测基线为 81.38，Adapter 为 86.45，高于基线。在 Nava Dastgah 调式识别 (7 类) 测试集 Accuracy 上，探测基线为 43.89，Adapter 为 47.68，高于基线。在同一任务 Macro F1 上，探测基线为 42.87，Adapter 为 47.08，高于基线。跨任务平均的剩余 headroom 回收相对增益上，Adapter 为 +10.07，持续预训练为 +7.92，CultureMERT 为 -5.18，Adapter 高于持续预训练而 CultureMERT 低于冻结基线。代价上持续预训练需在约 620 小时领域音频上更新全部主干参数并进行 400k 更新步，而 Adapter 等仅训练小部分参数并在小规模下游数据上快速收敛，推理侧探测与完全微调保持原架构速度，Adapter 与前缀微调则引入额外计算。本文无人工主观听测，仅用 Accuracy 与 Macro F1 等分类指标。

**适用边界与深读导览：** 结论成立前提是 5 秒窗口分类任务与伊朗古典乐这一非最极端发散传统，Dastgah 等需长时旋律上下文的任务仍受窗口限制，生成与跨传统部署未经验证。持续预训练语料与检查点未开放，推理开销引自既有文献而非本机实测，复用时需自行验证。值得深读的线索是轻量适配在单任务领先却在跨任务迁移弱于完全微调，而持续预训练单任务不占优却保持更均衡迁移，这种专用化与通用性权衡决定了文化适配路线的选择。

🔗 **开源资源**

- 论文所列链接：<https://github.com/PouyaMohseni/iranian-music-adaptation> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 79. [单音中的潜伏复调：基于图的声部进行与和声约简](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-493-7aad93b16f/)

> 英文题目：*[Inferring Implied Harmonies through Voice Leading in Monophonic Instrumental Music Using Graph-Based Methods](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-493-7aad93b16f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_493.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=14OLj0yLTXu5zWORrJ0tnsewpLQy-s3xv&export=download)

👥 **作者与机构**

- Marina Borsodi-Benson：École Polytechnique Fédérale de Lausanne
- Martin Rohrmeier：École Polytechnique Fédérale de Lausanne

📌 **核心摘要**

**问题与瓶颈：** 本文处理单声部器乐符号音乐，输入为 MusicXML 编码的离散音符事件序列，输出为保留声部进行结构的和弦式缩减谱。潜在复调指非相邻音符在听觉上归属同一声部的现象，即使记谱为单声部，多个隐含声部仍交错形成隐含和声。难点在于和声证据分布在时间上，功能协同的音常被中间音隔开，而节拍突出的音仍可能是装饰音。依赖纵向同时发声或短时窗的方法在音阶与琶音段落存在固有歧义，缩减决策与和声上下文相互依赖而欠约束。

**核心思路与方法架构：** 核心直觉是用可变声部有向无环图统一表示隐含复调，以不协和音判定驱动缩减与对齐迭代，全程为免训练贪心规则推理。输入音符转为图 G = (V, E)，声部线定义为图中一条路径，允许声部出现、合并或消失，全曲离线处理。贪心实现按 surface、implied 与 pitchClass 优先级提议连接，在默认 4 个四分音符窗内选择满足二度内级进的路径，稳定对偶变体则按时间接近度赋权剪枝。非和弦音判定为水平模板与垂直不协和的交集，水平仅匹配级进的经过音、邻音、先现音与延留音，垂直以大三、小三、减三、属七与减七白名单判别并将纯四度视为不协和。对齐阶段将剩余结构音聚为离散和声单元，预测分按和弦完整性与对齐比例估计，三阶段在分数不再提升时停止。

**关键实验与核心代价：** 评价基于 Roman numeral 标签派生的音级集合，以 Jaccard 指数与不计缺失音的 Overlap 度量相似，无听测指标。在 Bach Chorales 和弦音识别中，Stable+Weighted 精确率 Precision 为 0.905，高于 Ju et al. 最优模型的 0.860。同一任务召回率 Recall 同列内，Stable+Weighted 为 0.933，高于该基线的 0.631。同一任务 F1 同列内，Stable+Weighted 为 0.916，高于该基线的 0.722，该基线准确率格为空故不比较准确率。同一任务准确率 Accuracy 同列内，Stable+Weighted 为 0.891，高于 Greedy+Binary 的 0.804，两者相差声部连接与不协和判定两个条件。代价上整个 Bach Solo 语料 BWV 1001-1012 在消费级 CPU 上 26 分钟完成，平均每首 20 s，接近线性运行。

**适用边界与深读导览：** 结论在巴洛克与古典共性实践白名单及固定窗阈值下成立，Schubert 主调织体更稳，Schumann 与 Debussy 因织体与和声词汇复杂得分走低，Debussy 需扩展白名单。质性失效包括前奏曲持续 G 踏板音致 F# 被误删，以及萨拉班德低音 D 缺乏连接而漏检纵向紧张，作者推测专用踏板检测与加长窗可改善但未经对照验证。值得深读的是贪心局部优先与全局剪枝在单声部线性与主调织体上的优劣反转，以及白名单刚性与加权阈值敏感性如何传导至对齐完整性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 80. [相似性检索如何引导扩散模型补全长音乐缺口](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-527-7bd6250d9a/)

> 英文题目：*[Music Inpainting with Similarity-Guided Latent Diffusion](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-527-7bd6250d9a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) → [音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.9/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_527.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1SRkpEA_lYYi_cyZVC1XcnZGH0EKMsU96&export=download)

👥 **作者与机构**

- Sean Turland：Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland；Acoustics and Audio Group, University of Edinburgh, United Kingdom
- Eloi Moliner：Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland
- Vesa Välimäki：Acoustic Lab, Dept. Information and Communications Engineering, Aalto University, Finland

📌 **核心摘要**

**问题与瓶颈：** 音频补全与局部重绘（audio inpainting，指利用可观测上下文补回缺失时段信号）本文聚焦长间隙情形，输入为被二值时域掩膜遮挡的观测，输出为补全后的完整表示。单通道波形时特征维为 1，潜空间表示时为多通道，缺失可达数秒，例如 15 s 片段中 5 s 间隙或 6 s 钢琴片段中 2 s 中央间隙，缺失区可能覆盖完整乐句或副歌动机。经典自回归与时频稀疏方法依赖平稳性假设，只能处理毫秒级连续性，无法维持跨秒级结构。自相似检索虽能复制同曲目重复段落，但在无近似匹配时无法变形适配。扩散模型（diffusion model，指学习数据分布先验并经概率流逐步去噪采样的生成模型）的无引导后验采样将似然约束仅放在观测行，缺失区落在掩膜零空间，仅靠先验网络间接关联，因而易出现局部平滑但旋律与节奏漂移的身份偏离，论文指出长于 300 ms 后可靠性下降。

**核心思路与方法架构：** 与最接近的无引导扩散后验采样相比，实质增量是增加一路基于自相似检索的辅助观测，并将其不确定性与观测不确定性联合计入修正似然后验，实现免训练即插式引导。沿一条通用音乐样本看，波形先经时间率为 25 Hz、64 通道自编码器压缩为潜序列，掩膜将对应 5 s 的中间潜帧置零，检索在同一潜空间以加权平方弗罗贝尼乌斯距离比较缺口两侧约 1.0 s 上下文，从同曲掩膜外剩余部分挑出单候选或前 15 候选，与观测窗等长，重叠掩膜区间的候选位置丢弃。单候选以观测损失与辅助损失联合引导去噪轨迹，两项权重分别由 ωY = 0.5 与 ω˜X = 0.3 调节。多候选则在噪声水平满足 σ(τ) ≥ σmulti 时启用，其中 σmulti = 0.5，低于则移除，融合改用低频谱幅度距离，仅比较经截止频率 fc = 1.6 Hz 低通后的幅度谱宏观结构，推理后期关闭多候选引导，交由冻结的预训练扩散先验细化高频细节，全程无需微调，属需完整前后文的整段修复。

**关键实验与核心代价：** 在 MUSDB18-HQ 测试集 500 个 15 s 片段、每段在内部随机放置 5 s 间隙的条件下，MFCC 距离（越低越好 ↓）从 DPS 的 105.6 ± 41.7 变为 SimDPS-Multi 的 97.8 ± 50.9，低于基线。同一划分下色度余弦相似度（越高越好 ↑）从 DPS 的 0.928 ± 0.055 变为 SimDPS-Multi 的 0.942 ± 0.050，高于基线。同一划分下边界误差（越低越好 ↓）从 DPS 的 1.98 ± 0.75 变为 SimDPS-Multi 的 1.70 ± 0.56，低于基线。同一划分下对比语言-音频预训练（CLAP）余弦相似度（越高越好 ↑）从 DPS 的 0.823 ± 0.087 变为 SimDPS-Multi 的 0.843 ± 0.088，高于基线。同一划分下单候选 SimDPS-Solo 的 MFCC 距离为 103.8 ± 58.2，低于 DPS 的 105.6 ± 41.7。同一划分下该单候选值仍高于 SimDPS-Multi 的 97.8 ± 50.9，但两者同时改变候选数、损失形式、权重与早期门控，只能报告联合差异。人工多刺激听测评价感知合理性，未采用 UTMOS 等神经代理指标，通用音乐 23 名听众、钢琴 16 名有效听众，推理代价为潜空间 100 步与波形 50 步扩散采样加检索开销，论文未实测延迟与吞吐。

**适用边界与深读导览：** 结论成立依赖同曲目剩余部分存在可用重复或风格相近上下文，以及离线可获取完整前后文，跨曲目检索、强无重复音乐或流式低延迟场景未经验证。论文脚注提供代码与试听示例页面，可对照同一缺口下直接复制与扩散重建的衔接差异理解边界行为。值得细查的是单候选精确贴合与多候选低频流形约束之间的取舍，以及波形域引导强度由宽松转向严格时在中等匹配与差匹配样本上的分化表现，主观 p 值均来自 Wilcoxon 符号秩 pairwise 比较。

🔗 **开源资源**

- 论文所列链接：<https://s-turland.github.io/SimDPSInpainting/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.5281/zenodo.3338373> → <https://zenodo.org/records/3338373> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 81. [无需背景集合的音乐感知质量度量：流匹配反演如何充当固定标尺](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-552-84dfd83cc8/)

> 英文题目：*[InvFlowFD: Reference-Free and Background-Set-Free Perceptual Music Quality Metric with Flow Matching Inversion](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-552-84dfd83cc8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 6.2/10 | 清晰度 6.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_552.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1i46MlajIxs9kUdjraZaI1Aaw09FPonui&export=download)

👥 **作者与机构**

- Alon Ziv：School of Computer Science and Engineering, The Hebrew University of Jerusalem, Israel
- Harel Pogoda：School of Computer Science and Engineering, The Hebrew University of Jerusalem, Israel
- Yossi Adi：School of Computer Science and Engineering, The Hebrew University of Jerusalem, Israel

📌 **核心摘要**

**问题与瓶颈：** 待评对象是无配对干净参考的音乐音频，输出是对感知质量的自动打分，目标是在无人工打分与无对齐参考时仍给出与人耳一致的排序。主流的弗雷歇音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）先用 VGGish 或对比语言音频预训练（Contrastive Language-Audio Pretraining，CLAP）等骨干提取嵌入，再在非高斯潜空间拟合经验高斯并与大规模干净录音构成的背景集（background set，用于计算干净音频聚合统计的样本池）比较。这种做法把评价锚定在特定背景集上，不同背景集意味着不同结果，既带来选择偏置，也使同一失真在不同背景集下呈现相反趋势，无法代表最宽且均匀的干净分布。

**核心思路与方法架构：** 与最接近的 FAD 相比，本文保留用弗雷歇距离衡量分布差异的思路，改动是将比较从非高斯嵌入空间搬到流匹配（Flow Matching，学习从标准高斯先验到数据分布连续向量场的生成建模方法）先验自带的高斯空间，并用固定标准高斯替代背景集统计，从而做到无参考且无背景集。沿一条 10 秒待评音乐看，音频编码器 EnCodec 先将其变为帧率 50 Hz、128 通道的连续潜变量，即 10 秒对应 500 帧 × 128 维的矩阵，JASCO-400M-chords-drums 作为无条件流匹配骨干仅做推理使用，原文未提及参数更新或微调。对该矩阵执行 100 步步长 0.01 的无条件反向欧拉积分，从时刻 1 经 0.99 直至 0.01 逐步减去骨干预测的向量场，把潜变量拉回先验空间，再在批量与时间维度上估计经验均值与协方差并计算与标准高斯的弗雷歇距离，距离越小表示越贴近骨干训练所见的高质量器乐分布。该设计是离线分布级评价，需要一组样本估计统计量，单样本则由互补的 STABILITYFLOW 以一次大步长逆变换加多步前向重建并计算余弦相似度来刻画。

**关键实验与核心代价：** 在 MTG-Jamendo 测试集随机抽取的 100 首歌曲各截取 10 秒并施加 4 类合成失真的设置下，人工用本地 Gradio 网页做 10 秒 MP3 的成对二选一，要求选择更干净且制作更专业的样本，共收集 8 位评价者的 400 个成对回答并按失真家族用 Plackett-Luce 估计 worth 值，自动指标均取与该 worth 值的 Pearson 相关，原文为清晰起见翻转指标符号以得到正相关。在最能模拟生成模型局部时间瑕疵的 crop-and-paste 子组上，INVFLOWFD 的 Pearson r 为 0.73，高于 FAD（MusicCaps 背景集）的 0.43。在同一任务、划分、子组和指标下，FAD（FMA-pop 背景集）的 r 为 -0.87，呈负相关，说明切换背景集即可翻转趋势。在文本到音乐生成模型排序上，INVFLOWFD 与 FAD 均给出真实录音优于 musicgen-small 优于 magnet-small-10secs 的顺序，与引用的 MAGNeT 人工总体质量顺序一致，但原文仅以归一化曲线展示，未提供可核对的具体数值表。代价方面，每样本需 100 步欧拉逆变换且需成组估计均值与协方差，原文未报告延迟、吞吐或显存等实测成本，而 STABILITYFLOW 在 50 Hz 至 300 Hz 高通与 8000 Hz 至 14000 Hz 低通的细微失真上保持单调，INVFLOWFD 在低通 10 kHz 被排为优于 12 kHz，存在非单调反例。

**适用边界与深读导览：** 结论成立前提是骨干在约 20k 小时高质量人工器乐上训练且评价对象为音乐分布内样本，跨域人声或单样本即时打分场景未经证实，分布级指标仍需成组样本且原文明确未解决随评价集规模收敛慢的问题。深读时可沿同一失真家族对照背景集切换如何翻转 FAD 趋势而 INVFLOWFD 保持单调，并追踪先验空间高斯假设与骨干自身分布偏置是否只是把背景集偏置换成骨干偏置。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/facebook/jasco-chords-drums-400M> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/facebook/encodec_32khz> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 82. [德彪西手稿如何考验光学乐谱识别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-72-24e78db30f/)

> 英文题目：*[The Debussy Dataset: Evaluating Optical Music Recognition on Modern Staff Notation Manuscripts](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-72-24e78db30f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_72.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1TwO9-41OAibqrXDbezIROieVkzUn4MnV&export=download)

👥 **作者与机构**

- Hugo Scheithauer：Inria, ALMAnaCH, Paris, France
- Thibault Clérice：Inria, ALMAnaCH, Paris, France
- Gonzalo Romero-García：EPITA Research Laboratory, Image Processing and Pattern Recognition, Paris, France

📌 **核心摘要**

**问题与瓶颈：** 光学乐谱识别指把乐谱图像转为机器可读符号表示，输入为乐谱页或谱表系统图像，输出为 \*\*kern 或 MusicXML 符号序列。当前端到端模型在合成谱为主的标准基准上字符错误率（Character Error Rate, CER ↓）与符号错误率（Symbol Error Rate, SER ↓）仅个位数，但法国国家图书馆藏 Debussy 手稿带来不同失效来源。手写笔迹多变、擦除与涂改、非正统反复记号与特殊颤音，以及与音符交织的作曲家与编辑批注，均超出合成训练分布与常规词表覆盖。模型原则上可编码常规音高节奏与谱表结构，但未见过手写历史来源，也未为手稿特有现象设计表示，零样本下结构与词表双重错位导致近乎完全失效。

**核心思路与方法架构：** 本文不提新识别架构，而是以新数据集与评测流程更换评测域与归一化比较空间，核心直觉是用同一管线对齐词表以暴露真实域差距。输入为 37 份文件中抽取的 101 个整页与 561 个系统裁剪，经单名受过音乐学训练的标注员以 MuseScore Studio 4 转写为含换系标记的 MusicXML，复钢琴与钢琴-人声版式按钢琴声部分拆为独立系统样本。识别沿卷积或 Transformer 编码器-解码器直接生成线性化 MusicXML（Linearized MusicXML, LMX）或 \*\*kern 符号序列，\*\*kern 预测经 music21 转为 MusicXML 后两侧统一线性化为 LMX 计编辑距离并还原为树计归一化树编辑距离，计算前剔除目标词表外标记并按语料级累加编辑距离与参考长度以避免短样本主导。作为诊断型工作，本文无新架构预训练开销，工程代价集中于 5 折文档级微调：Adam 学习率为 5×10−5 并设 100 步线性预热，前 50 轮冻结编码器以防小数据灾难性遗忘，每折留 15% 训练文档作验证，LMX 增 30 个词至 166 个而 \*\*kern 增 2,298 个词至 22,876 个，识别均为离线系统级或整页级。

**关键实验与核心代价：** 在同一 Debussy 系统级与 SER 下，OLiMPiC 训练的 Zeus 的 SER 为 81.93%，低于 GrandStaff 训练的系统级 Sheet Music Transformer 的 96.20%，方向为越低越好。在同一 Debussy 系统级与 SER 下，相机增强版 e2e CNNT 的 SER 为 92.45%，低于非相机版的 93.56%，显示图像级增强带来小幅稳健性收益，而整页级 Sheet Music Transformer 的 SER 达 99.80%，差于其系统级对照的 96.20%，说明整页布局与长序列解码进一步放大域外失效。经 5 折文档级划分在 561 个域内样本上微调后，LMX 轨道平均 SER 为 50.85%，低于 \*\*kern 轨道的 63.55%，LMX 平均 CER 为 41.50%，低于 \*\*kern 的 54.21%。代价并未消除：同模型在 GrandStaff LMX 验证集上 SER 为 0.90%，划分不同于 Debussy，仅说明残留差距仍大，且 \*\*kern 轨道平均行错误率（Line Error Rate, LER ↓）为 103.65%，超过 100% 源于错乱预测行数多于参考，加之 LMX 线性化丢弃 3,705 个元素占全部词 1.70% 并波及 90% 样本，紧凑词表仍需以信息损失换公平比较。

**适用边界与深读导览：** 结论成立前提为 1887 年至 1915 年间单一作曲家钢琴类手稿扫描件，且评测与微调均剔除拍反复、非正统反复与变体颤音等手稿特有标注并排除人声谱表，整页实验另排除 6 份钢琴-人声文件而仅用 31 份文件中的 81 页。未覆盖多作曲家、管弦乐总谱与其他保存状态下的泛化与部署表现，也未验证无监督域适应的免标注路径。下文深读可紧扣词表过滤的公平性让步与 LMX 紧凑词表相对 \*\*kern 复合词表稀疏性的权衡，核查小样本微调为何只能部分弥合结构误差。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 83. [离散扩散与渲染音频奖励的合成器参数反演](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-75-e2b8d0f361/)

> 英文题目：*[DDSynth-RL: Audio Synthesizer Inversion via Discrete Diffusion with Reinforcement Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-75-e2b8d0f361/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation) → [声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_75.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=17Xg0XjoBqmUtPla81Eyy0enLseAl3eT4&export=download)

👥 **作者与机构**

- Tristan WU：Computational Media and Art, The Hong Kong University of Science and Technology &#40;Guangzhou&#41;
- Daniel Chin：New York University Shanghai
- Junan Zhang：The Chinese University of Hong Kong, Shenzhen
- Junyan Jiang：New York University Shanghai
- Yansen Jing：Department of Automation, Tsinghua University
- Gus Xia：New York University Shanghai；Mohamed bin Zayed University of Artiﬁcial Intelligence

📌 **核心摘要**

**问题与瓶颈：** 合成器反演输入为目标音频的归一化对数梅尔频谱，输出为 Dexed 合成器与 MIDI 控制组成的离散词元序列，需从声音反推可渲染出相似音色的参数组合。该任务存在一对多映射，不同调制路由与参数组合可产生感知相似的音色，确定性回归难以覆盖多峰解空间。参数空间损失常不能反映渲染后音频的感知相似度，而 Dexed 作为非可微黑盒渲染器使音频域损失无法直接反向传播。现有生成路线亦有结构错配，自回归模型依赖人为固定顺序，连续扩散与流匹配需把分类控制松弛为连续表示，引入额外投影困难。

**核心思路与方法架构：** 本文将反演表述为离散参数空间上的条件生成，保留音频条件编码器联合训练，改动在于以掩码离散扩散代替固定顺序生成与连续松弛，并以渲染音频奖励的组相对策略优化（Group Relative Policy Optimization，GRPO）微调代替纯词元监督。沿单条样本看，目标音频 a 经特征提取得到条件 c_audio，目标序列 x_0 长 105 个词元，含 102 个 Dexed 控制与 3 个 MIDI 词元，连续控制按 25 个分箱离散化并对有序值做局部平滑目标。训练时按掩码概率随机遮蔽任意子集，仅对被遮蔽位置计算加权交叉熵，学习在给定音频与可见参数下恢复缺失参数，不使用因果掩码与固定顺序。推理从全掩码序列出发，每步由后验分布计算经词表大小归一化的熵置信度，优先填充最确信位置，直至 105 个词元全部确定，GRPO 候选生成则改用 epsilon 贪心选位与 top-k 采样以探索多条轨迹。该设计对称地处理无自然顺序的参数依赖，并在黑盒条件下把优化目标从词元匹配转向渲染音频相似度，音频编码模块在两阶段均参与更新而非冻结。

**关键实验与核心代价：** 在 NSynth 外域测试的同一划分与指标下，离散扩散第一阶段加权梅尔倒谱系数距离（wMFCC，越低越好 ↓）为 10.04，低于自回归模型的 10.85，流匹配模型为 12.60，显示离散建模优于连续松弛。同一外域划分下多奖励 GRPO 微调将 wMFCC 从 10.04 变为 5.96，将多尺度频谱距离（MSS，越低越好 ↓）从 4.41 变为 3.11，语言音频预训练嵌入余弦距离（CLAP，越低越好 ↓）从 0.452 变为 0.413，均以更低为更好。继续仅用 CLAP 与 CREPE 奖励微调后，CLAP 距离从 0.413 进一步变为 0.357，但 wMFCC 回升至 7.28，表明奖励选择带来指标间权衡。代价侧同一内域 Dexed 划分下，GRPO 多奖励将 wMFCC 从 6.65 变为 10.92，明显劣化，作者解释为策略偏离内域预设分布所致。本文未提供人工主观平均意见分（MOS，越高越好 ↑）听测，仅报告 wMFCC、MSS、谱最优传输距离（SOT，越低越好 ↓）、均方根包络余弦相似度（RMS，越高越好 ↑）与 CLAP 等客观距离，讨论中关于过拟合带来更好听感的说法属于作者推测而非实测结论，且未披露实时系数或时延等部署成本。

**适用边界与深读导览：** 结论成立前提限于 Dexed 单合成器与音高、力度、时长 3 个 MIDI 条件，内域数据按预设分组划分避免泄漏，外域仅以 NSynth 无参数标注音频为提示词评估，未覆盖更复杂模块结构与其他合成器。有代码与演示页可对照试听扩散解码与奖励微调前后的音色变化，但不宜据此外推通用音频结论。值得深读的线索是固定顺序敏感性与对称解码的对比，以及多奖励转向音频相似度时内域分布保持与外域泛化之间的张力，这决定了黑盒微调何时值得付出分布偏移代价。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 84. [对数频率平移不变的生成音乐检测](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-87-22ab26dc6f/)

> 英文题目：*[Improved Robustness in AI-Generated Music Detection](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-87-22ab26dc6f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_87.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1EF1TlpTvgHxVZYe4lJJGa0rUYWdQEqY5&export=download)

👥 **作者与机构**

- Emile Dugelay：Department of Computer Science, Ecole Centrale de Lyon, France
- Thomas Barand：Department of Computer Science, Ecole Centrale de Lyon, France
- Aurélien Laouar：Department of Computer Science, Ecole Centrale de Lyon, France
- Baptiste Campeas：Department of Computer Science, Ecole Centrale de Lyon, France
- Darius Afchar：Deezer Research, Paris, France
- Romain Hennequin：Deezer Research, Paris, France

📌 **核心摘要**

**问题与瓶颈：** 输入为音乐波形，输出为是否 AI 生成的二分类判决，本文还要求估计所受速度变换因子。现有路线利用生成器转置卷积上采样混叠留下的窄带谱能量峰，其位置仅由网络步长与隐层采样率决定，与训练数据无关。基于内容的学习表示与线性频率指纹在干净音频上接近满分，但速度修改建模为 \(T_{\alpha}: s(t) \mapsto s(\alpha t)\) 并将全部频率乘以 \(1/\alpha\)，峰位置整体漂移，线性轴模板失配导致判决翻转。此类变换在 nightcore 与短视频配乐改速中常见且易于实施，轻量可解释的鲁棒检测成为瓶颈。

**核心思路与方法架构：** 与最接近的 Afchar 线性频率基线相比，本文保留时均谱与下包络去基线思想，增量是将频率轴改为对数轴并用单滤波器互相关加最大池化实现平移不变，再以二分类与峰定位联合损失训练。伪影提取器对信号做短时傅里叶变换 (Short-Time Fourier Transform, STFT)，帧长为 \(N_{fft} = 2^{14}\)，经时间平均压缩为一维谱，在 SONICS 上裁至 1 kHz 至 7 kHz、在 Suno v5 上裁至 5 kHz 至 16 kHz，再按每倍频程 1920 个箱线性插值到对数轴，减去分段线性下包络并截断负值得到伪指纹向量。检测器先钳位并批归一化为 \(x\)，再与可学习滤波器 \(w\) 做一维卷积得到互相关向量 \(z\)，分类头输出为对最大值加偏置取 Sigmoid，峰位置直接换算为速度因子估计，从而将乘性漂移转为对数轴刚性平移后消除。

**关键实验与核心代价：** 在 Suno v5 攻击训练攻击测试下，曲线下面积 (Area Under Curve, AUC，越高越好 ↑) 上本文方法为 0.997，正文总结的 Afchar 等基线在受攻击评测下约为 0.81，前者高于后者。同一条件下 F1 值 (越高越好 ↑) 上本文方法为 0.986，基线约为 0.67，前者高于后者。在同为攻击测试的辅助损失消融中，AUC 上 \(\lambda\) 为 0.00 时为 0.996，\(\lambda\) 为 0.05 时为 0.997，后者高于前者。F1 上 \(\lambda\) 为 0.00 时为 0.963，\(\lambda\) 为 0.05 时为 0.986，后者高于前者。速度因子估计在 Suno v5 上平均绝对误差 (Mean Absolute Error, MAE，越低越好 ↓) 为 \(4 \times 10^{-4}\)，正文称干净训练攻击测试时三数据集 AUC 均保持在 0.93 以上。代价是音高变换下判别力虽保持高 AUC 但 F1 明显回落，需重调阈值或增补训练，该改善未实测。

**适用边界与深读导览：** 结论仅在约 \(\times 0.7\) 至 \(\times 1.4\) 的速度缩放内实测成立，未覆盖均衡、动态压缩与编解码压缩，时间拉伸与非均匀频带翘曲不在等变范围内，音高变换仅部分鲁棒。训练仅见三种生成器指纹，跨架构需重训，轻量设计使重训成本低。本文为检测任务，无人工主观试听与神经代理指标对比，也无公开试听页。值得深读的是对数轴刚性平移如何承接不变分类、稠密峰定位梯度如何修复边界权重，以及峰位置如何同时给出取证因子。

🔗 **开源资源**

- 论文所列链接：<https://github.com/thomas0barand/robust-deepfake-detector> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 85. [音乐带宽扩展在神经编解码器潜在空间中的几何结构](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-114-fa100b64cb/)

> 英文题目：*[On the Geometry of Music Bandwidth Extension in Latent Spaces of Audio Codecs](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-114-fa100b64cb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) → [音频超分辨](/audio-research-portal/papers/?concept=task.audio-super-resolution) → [带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.9/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 6.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_114.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ozFN2-VKe8A-2F51ROwf2RNjDvrl7L-H&export=download)

👥 **作者与机构**

- Hendrik Vincent Koops：机构信息未能从会议 PDF 纯文本可靠映射
- Hao Hao Tan：机构信息未能从会议 PDF 纯文本可靠映射
- Elio Quinton：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音乐带宽扩展要求从截止在 4 kHz、8 kHz 或 12 kHz 的硬限带音频中恢复缺失高频，输入输出均为 44.1 kHz 波形。主流路线把退化音频送入神经音频编解码器潜在空间，再用大规模条件潜在生成模型重建，如扩散模型、薛定谔桥与流匹配变体。这类系统把潜在空间结构作为关键部件，但已有工作多增大生成器规模，较少检验编码器本身是否已按带宽组织几何方向。若平均变换已蕴含主要增益，继续用数亿参数重学该方向将浪费容量，也难以剥离可学习参数的真实贡献。

**思路与架构：** 本文保留冻结预训练编码器与解码器不变，仅用一个全局向量加法替代条件生成器。干净与退化波形经 2 倍截止频率重采样再回到 44.1 kHz 构成硬限带配对，分别编码为 \(z^{clean}\) 与 \(z^{deg}\)。在训练划分随机抽取至多 N = 8192 个 1.5 秒配对块估计 \(T = (1/N)\sum (z^{clean}_i - z^{deg}_i)\)，推理时对测试集每个 \(z^{deg}_i\) 执行同一加法 \(\hat{z}_i = z^{deg}_i + T\) 后解码。几何探针包括平均余弦相似度检验个体位移与 \(T\) 的对齐，以及边际 \(m = d^{inter}_{min} - d^{intra}\) 检验配对保持，其中 \(m \gt  0\) 表示干净潜在距其退化配对近于距其他干净样本。

**证据与代价：** 在 MTD 数据集 4 kHz 子组，原文总结均值漂移在 VAE、CodiCodec 与 DAC 潜在上得到更低 LSD（1.17–1.29），以及可比或更高 ViSQOL（3.14–3.45），对照为 AudioSR 约 ±280M 参数版本 LSD 1.75、ViSQOL 3.39 和 A2SB 无分区约 ±565M 参数版本 LSD 1.33、ViSQOL 2.55。原文同时指出在 CCMIXTER 上 VAE 与 DAC 在三个截止下 SiSpec 与 ViSQOL 均优于约 ±1B 参数的 IBAR，而在 MAESTRO 上高容量模型在部分指标尤其 SiSpec 上仍更强。样本效率探针显示拟合子集从 8 增至 1024 个时 LSD 与 SiSpec 几乎不变，VAE 同截止跨 MTD 与 MAESTRO 相似度达 0.98，跨 MTD 与 CCMIXTER 为 0.85，而同数据集跨截止仅 0.43、0.32 与 0.37 及 0.33、0.19 与 0.28。本文无人工听测，仅用 ViSQOL 等客观代理指标，也未实测时延或吞吐。

**边界与导览：** 结论成立前提是硬限带退化、音乐信号与所测四种冻结编码器，对去噪、去削波与去混响同一探针的对齐与 LSD 改善均减弱。可在伴随演示页试听简单潜在搬移与学习模型的差异，但不宜外推至真实录音棚退化。深读时可紧扣平均方向与样本特异高频细节的分工，核查大容量模型是否把容量花在重学平均变换，以及编码器选择与表示学习如何保留恢复相关几何。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 86. [实时音乐伴奏的流式生成与延迟权衡](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-13-7923fdc7f9/)

> 英文题目：*[Streaming Generation for Music Accompaniment](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-13-7923fdc7f9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_13.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1WLSKu0rVy-Y3t_LuGBd8uqJsaR726fs2&export=download)

👥 **作者与机构**

- Yusong Wu：Mila, Quebec Artiﬁcial Intelligence Institute, Université de Montréal
- Mason Wang：MIT – Massachusetts Institute of Technology
- Heidi Lei：MIT – Massachusetts Institute of Technology
- Stephen Brade：MIT – Massachusetts Institute of Technology
- Lancelot Blanchard：MIT – Massachusetts Institute of Technology
- Shih-Lun Wu：MIT – Massachusetts Institute of Technology
- Aaron Courville：Mila, Quebec Artiﬁcial Intelligence Institute, Université de Montréal；Canada CIFAR AI Chair
- Anna Huang：MIT – Massachusetts Institute of Technology

📌 **核心摘要**

**问题与瓶颈：** 研究对象是实时音频到音频伴奏，输入为 vocals 等混合音频流 x（1:T），输出为 guitar 等伴奏音频流 y（1:T），要求在墙钟时间 t 渲染播放的伴奏与同一时刻输入在和声与节奏上对齐，且生成速度跟上播放。现有高保真多轨生成依赖完整输入后离线解码，大模型音频 I/O、推理与渲染带来不可忽略延迟，直接用于 live jamming 会出现错位与不协和。小型实时系统多输出音符对位或和弦等符号，无法保留音色、效果与演奏表现力，而原始波形序列长且层级低，需要同时维持内容与音色连贯。

**思路与架构：** 核心是将一次生成改为流式分块预测 \(p_{\theta}(y_{(t:t+k)} \mid y_{(1:t)}, x_{(1:t+t_f)})\)，其中 tf 为预测起点 t 与最新可用输入的时间偏移，k 为每次调用发出的时长。tf &lt; 0 为提前预测以补偿系统延迟，tf = 0 为严格同步，tf &gt; 0 为获得未来输入的前视，仅缓冲或离线可用。音频经自训练因果 Descript Audio Codec（DAC）编码为残差向量量化（RVQ）码流，32 kHz 编解码，50 Hz 码率，训练 10 级而建模用前 4 级。输入混合用冻结码本嵌入求和，输出用可学习嵌入按延迟模式（delay pattern）交错求和，经投影、层归一化与零初始化门控向量相加融合，头部加入乐器类别嵌入，用填充对齐实现 tf 偏移。k = 1 时标准因果自回归训练，k > 1 时每批采样前缀长度后只在随后 k 步计交叉熵损失，块间非重叠自回归解码而块内仍自回归，离线前缀解码器对应 tf = T、k = 1，掩码语言模型对应 tf = T、k = T。

**实验与代价：** 评测固定在 Slakh2100 测试集 1024 个 10 s 片段与 24 名听众成对偏好上，指标为连贯性 COCOLA 分数越高越好 ↑、节奏 Beat F1 越高越好 ↑ 与 Fréchet 音频距离（FAD，Fréchet Audio Distance）越低越好 ↓，具体分值原文未以数值表给出。k = 1 帧即 0.02 s 时，从 tf ≤ 0 到小正 tf 连贯性与节奏陡增，最大增益在 -0.2 s 至 0.2 s 附近，tf ≥ 1 s 或 tf ≤ -1 s 趋于饱和，tf ≤ 0 接近随机配对下限，小正 tf 接近离线前缀解码器而离线 StemGen 高于全部流式模型。代价侧为 tf = -1 s 的主观偏好显著低于随机配对，FAD 在 tf = 0 附近出现退化峰而向两侧改善，k 增大在 tf > 0 时有助于缓冲稳定而在 tf < 0 时因块尾超出可见输入而损害连贯，非常小 k 如 0.04 s 至 0.2 s 反而偏低，作者推测为每样本仅提供 k 帧监督致训练低效。

**边界与导览：** 结论成立前提是 MIDI 渲染的 Slakh2100、每例随机选一条非人声目标干声、其余随机抽子集混音、18 类 General MIDI 条件、50 Hz A 加权短时均方根低于 -60 dB 判静音且输入与目标非静音帧重叠至少 50%、固定响度归一与 +5 dB 混音，未覆盖真实延迟抖动、双向协同适应与带错纠错。论文提供音频示例页，可对照试听不同 tf 与随机配对的协调差异。深读线索可围绕随机输入替换在 tf ≤ -0.4 s 时真假难分而 tf 趋正后差距拉开、长提示在 tf ≤ 0 增益更大两组对照，核查模型何时依赖自身历史、何时真正利用输入，以及该证据如何支撑最大似然不足而需预期与协作目标的论断。

🔗 **开源资源**

- 论文所列链接：<https://streamgen-model.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 87. [表情丰富的 MIDI 钢琴演奏该如何评价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-184-c4ed72e0fb/)

> 英文题目：*[Integrating Contextual Embeddings into Evaluation of Expressive MIDI Piano Performances](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-184-c4ed72e0fb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 6.9/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_184.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Qjkv2lAIwrdrDH3Bu7bJ7K5i2O8H7lV5&export=download)

👥 **作者与机构**

- Dmitrii Gavrilev：Skolkovo Institute of Science and Technology, Russia
- Ilya Borovik：Skolkovo Institute of Science and Technology, Russia
- Vladimir Viro：Peachnote GmbH, Germany

📌 **核心摘要**

**问题与瓶颈：** 研究对象是富有表现力的 MIDI 钢琴演奏评估，输入为音符级乐谱特征序列 y 与演奏特征序列 x（含音高、力度、起止时间等 MIDI 事件），目标是衡量评估演奏集 X~ 与参考演奏集 X 的分布相似度。主流的属性限定路线一次只听一个表现侧面，且多依赖音符级精细对齐或脱离乐谱聚合统计，因而忽略音符间依赖并难以扩展。Pearson 相关与重建误差等逐音符比较无法同时刻画保真度与多样性，单步 PianoFlow 在音符起始间隔等属性上出现接近 1 的组内相关而呈现模式坍缩，使推理步数等超参数难以通过单一属性选定。

**核心思路与方法架构：** 与最接近的属性基线相比，实质增量是保留属性统计的同时，引入预训练 MIDI 特征提取器的上下文嵌入作为感知代理，并以无对齐核方法度量分布。沿一条 MIDI 演奏样本看，系统先将变长演奏切分为定长片段，CLaMP3 以类 BERT 编码后平均池化，Aria 取每片段结束符的最后隐状态再跨片段平均，得到丢弃时间维的全局向量 ψ(x)，评估时仅前向提取，论文未说明微调与冻结细节，推断为冻结使用，评估本身为离线而非流式。分布度量上，高斯核 \(k(x, x') = \exp(-\|\psi(x)-\psi(x')\|^2 / 2\sigma^2)\) 将欧氏距离映射到再生核空间，σ 取参考集嵌入间中位距离，核音乐距离为 \(\alpha = 100\) 缩放的无偏 MMD 平方估计，核演奏距离则改为按乐谱取平均的 AMMD，σ 改取乐曲内中位距离以屏蔽曲目间大距离。逐样本伪评分复用同一空间，分别试验跨集核均值、与分乐曲均值 \(\mu_y\) 的马氏距离及其相对与边缘变体，协方差跨乐曲共享并以 Ledoit-Wolf 收缩估计，以此直击单属性不可加总与需对齐的根因。

**关键实验与核心代价：** 在 29 首测试曲、23 名听众和 810 条评分构成的 145 个生成样本听测中，按乐曲平均的 Kendall τB 显示，Aria 的相对马氏距离在自然度上为 0.51 ± 0.13，与等权重聚合相关的 0.51 ± 0.09 并列该列最高。在同一听测的表情维度上，Aria 的相对马氏距离为 0.45 ± 0.10，高于聚合相关的 0.43 ± 0.12。在以测试集为参考的模型比较中，自然度平均意见分 MOS 下 PianoFlow-2 为 3.55，高于 M2M 的 1.79。在同一划分、Aria 嵌入的 KMD (↓) 上，PianoFlow-128 为 1.4，低于 M2M 的 24.8。在同一指标上人类排序第一的 PianoFlow-2 回升至 13.2，呈现保真度与多样性的权衡代价。在以验证集为参考时，CLaMP3 的 KMD (↓) 从 -0.11 变为 12.46 ± 0.10，方向越低越好，负值源于无偏估计。在同一设置下速度组间相关 (↑) 仅从 0.69 变为 0.68 ± 0.01，几乎不变，显示深度指标对上下文搬运敏感而单属性相关不敏感。

**适用边界与深读导览：** 结论成立前提是西方古典独奏钢琴曲目、ASAP 与 ATEPP 合并并以 PDMX 替换部分乐谱、经 Parangonar 重对齐且缺失音符经线性插值补齐的划分，持续踏板未单独建模而折叠为时值延长，论文未覆盖其他文化、体裁与多乐器场景。CLaMP3 与 Aria 的比较同时改变预训练数据、架构与池化方式，只能报告联合差异而无法孤立归因。深读时值得重点核查按乐谱条件化的 KPD 如何在曲目不均衡下分离保真度与多样性，以及 Aria 与 CLaMP3 在暂停、错位与速度搬运三类扰动下的敏感性差异如何对应人类对时值与力度失真的不同容忍。

🔗 **开源资源**

- 论文所列链接：<https://github.com/realfolkcode/pereval/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 88. [先由模型提议再由人工修正的乐谱像素标注](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-256-4505c19c00/)

> 英文题目：*[When AI Annotates First: Measuring Its Impact on Music Score Labeling](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-256-4505c19c00/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.8/10

排名：前50% | 文档类型：系统技术报告

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_256.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1U-p0W0mmQNpWvl72Ow3CVxpe2G9fgNBS&export=download)

👥 **作者与机构**

- Alejandro Galan-Cuenca：University Institute for Computing Research, University of Alicante, Spain
- Juan P. Martinez-Esteso：University Institute for Computing Research, University of Alicante, Spain
- Carlos Pérez-Sancho：University Institute for Computing Research, University of Alicante, Spain
- Francisco J. Castellanos：University Institute for Computing Research, University of Alicante, Spain
- Antonio Javier Gallego：University Institute for Computing Research, University of Alicante, Spain

📌 **核心摘要**

**问题与瓶颈：** 光学乐谱识别（Optical Music Recognition，OMR）需先做版面分析（Layout Analysis，LA），把乐谱图像像素划分到谱线、音符、歌词与背景等层，再做高层识别。像素级标注要求专家逐像素精修，耗时且依赖领域知识，而深度模型易特化到训练集的记谱风格、外观与成像条件，新藏品常需重新标注。通用编辑器过于泛化，机构内部工具多不公开，文档类标注工具缺少面向分层乐谱的交互，既有专用 PixelLabeler 相对通用工具仅省约 22% 时间，在 256 × 256 像素块上仍需数分钟，全量标注可达数月，即使结合少样本与主动学习把待标量压缩到一页的一小部分，单个新目标集仍需约 4.5 小时专家投入。

**核心思路与方法架构：** 本文保留少样本选择自编码器（Few-shot Selectional Auto-Encoder，FSAE）的逐层分割能力，把起点从空白画布改为模型提议加人工校对，并闭环复用校对结果做人机回路（human-in-the-loop，HITL）微调与可靠性提示。沿单个 256 × 256 像素块看，输入归一化到 [0，1] 后送入谱线、音符、歌词、背景 4 个独立二分类网络，各输出 [0，1] 概率图，逐像素取最大概率层融合得到提议，界面以可编辑初值呈现并提供笔刷、填充与擦除，标注动作集合把提议修正为验证标签，样本对存入已标集，微调以 5 个周期和 10-4 学习率更新参数以改善后续提议。训练用二元交叉熵并以掩码忽略未标注像素，每周期在标注区域周围过采样 1024 个样本并做旋转、缩放与翻转增强，推理只做概率图加取最大融合。可靠性以编辑次数、人工修正率（Human Correction Rate，HCR）与预测置信比（Prediction Confidence Ratio，PCR）刻画，按分块标注评测，原文未说明流式或实时约束。

**关键实验与核心代价：** 在 3 个目标数据集平均、宏平均 F 分数（F1m，越高越好）上，PIXELSMART 在域外（out-of-domain，OOD）初始化下为 90.2%，高于人工基线 GIMP 的 88.2% 与 PixelLabeler 的 87.9%，域内（in-domain，ID）初始化进一步达到 92.0%，均为同划分同指标下直接可比，其中 OOD 平均对应每个目标所选最难 OOD 模型，ID 平均对应对角模型。在平均单块标注时间（越低越好）上，ID 设置为 3:02 分钟 / 块，低于 GIMP 的 10:31 与 PixelLabeler 的 08:12，原文报告相对 GIMP 减少约 71%、相对 PixelLabeler 减少约 63%，而 OOD 设置为 07:09 分钟 / 块，原文报告仅比 PixelLabeler 省约 1 分钟。主导代价来自提议质量，ID 平均仅需 55.2 次编辑且 HCR 为 1.7%，OOD 则需 133.1 次且 HCR 达 14.9%，但校正有效率（Corrected Error Ratio，CER）在 OOD 为 80.7% 而 ID 为 20.6%，说明差初值仍可经人工大幅纠正。仅用 5 个已校对样本微调后，OOD 平均时间从 7:09 降至 3:41 分钟 / 块，原文报告降幅约 49% 并接近 ID 的 3:02，分目标看 CAPITAN 从 25.2% 升至 82.3%，EINSIEDELN 从 34.0% 升至 69.6%，SALZINNES 从 46.8% 升至 86.5%。

**适用边界与深读导览：** 结论成立于 5 名有经验标注者、统一指南与工具、256 × 256 分块、4 层语义与所选 ID 及最难 OOD 配对之上，未覆盖整页连续标注、更多记谱风格与无经验众包场景。PCR 高于 28、HCR 低于 2% 且动作少于 90 次只是观察到的可靠区间，原文未规定恰好等于阈值时的处理，也未给出整页效率与部署成本。深读可围绕同一工具下 ID 与 OOD 的隔离对比核对初始化增益，再看 PCR 极化、HCR 与编辑次数能否在标注前触发微调，以及 EINSIEDELN 微调后仍远离 ID 参考所揭示的目标集内在难度。

🔗 **开源资源**

- 论文所列链接：<https://github.com/cperezs/pixelsmart> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 89. [交响生成如何用和声骨架兼顾规模与可控](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-258-20f23ce632/)

> 英文题目：*[SymphonyGen: 3D Hierarchical Orchestral Generation with Controllable Harmony Skeleton](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-258-20f23ce632/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_258.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1lia1pb7G8MeS_BgmpGSYcwUwHMNK2Ud2&export=download)

👥 **作者与机构**

- Xuzheng He：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Nan Nan：Frontier Institute of Science and Technology, and Interdisciplinary Research Center
- Zhilin Wang：University of Science and Technology of China
- Ziyue Kang：Frontier Institute of Science and Technology, and Interdisciplinary Research Center
- Zhuoru Mo：Shenzhen University
- Ao Li：Frontier Institute of Science and Technology, and Interdisciplinary Research Center
- Yu Pan：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Xiaobing Li：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Feng Yu：Department of AI Music and Music Information Technology, Central Conservatory of Music
- Xiaohong Guan：Department of AI Music and Music Information Technology, Central Conservatory of Music；Frontier Institute of Science and Technology, and Interdisciplinary Research Center

📌 **核心摘要**

**问题与瓶颈：** 管弦乐符号生成需同时维持长时段和声进行与密集多音轨配器，现有单阶段序列建模把整曲压成扁平词元流，解码状态随长度膨胀且缺少类似短谱草稿的中间可编辑层，难以兼顾可扩展性与可操控性。训练数据本身噪声较大，模型易产生与目标清晰音响相悖的无意失谐。本文架构本身定位为风格无关，但通过数据、奖励与超参数面向当代电影感配乐，输入为可由用户书写、解析或模型生成的节拍量化骨架，输出为多音轨符号乐谱。

**核心思路与方法架构：** 主干为级联 Transformer 编码器与解码器，分别处理小节 B、音轨 T 与事件 E 三个维度，和声骨架在小节特征拼接与事件上下文注意两处注入条件。骨架是每拍即四分音符处活跃音高的短谱式轮廓，用于刻画和声进行与详细声部布局，前向分四阶段完成分层编码、小节规划、音轨解码与事件局部解码，训练总损失为 L = 0.05Lmeta + 0.5Lharm + Lmusic，骨架生成另用独立一维解码器。记谱采用压缩 REMI，推理为离线整曲生成并固定 120 BPM。效率基准在 B = T = E = 32 下报告缓存状态约为扁平一维的约 17 分之一，但朴素补齐至每小节 32 轨时训练耗时约为匹配二维模型的约 2.5 倍，作者提出紧凑打包事件编解码再展开以保留二维效率。

**关键实验与核心代价：** 在每系统 200 个样本的客观评测中，本文失谐厌恶取样 (1, 10) 配置在失谐指标 Dnn 上为 .236±.161，低于最强可比基线 NotaGen 的 .381±.245。在同一 200 样本评测中，该配置在旋律进行指标 Mov 上为 .300±.132，高于 NotaGen 的 .225±.153，表明谐波清晰度提升未牺牲旋律活力。同一取样 (0, 0) 下强化学习将 Dnn 从 .777±.443 降至 .402±.309，而活跃轨数 Trk 从 15.35±6.89 大幅降至 6.04±1.66 构成主要代价，作者因此选定 (1, 10) 进入主观测试，(5, 20) 虽 Dnn 更低至 .159±.112 但被报告失真机械。作曲听测收集 237 次评价，本文方法在八列中七列平均最高，普通听众在质量、连贯、偏好上领先并报告显著性，音乐背景组均未达显著，编曲听测 102 次评价中四维度数值上高于 METEOR 但均未达显著，复合奖励后 Trk 回调至 7.78 ± 2.08。

**适用边界与深读导览：** 结论成立依赖 5 首游戏电影配乐参考集、MuseScore 3 合成后评价链路、32 小节窗口与骨架密度筛选，未覆盖多风格参考、声部进行约束、匹配二维主干对照、共享骨架下多样性度量与作曲辅助工具评估。失谐厌恶被作者明确为风格先验而非通用标准，其对数据集摘录的超越归因未分离各机制贡献。深读可围绕三维效率增益是否被信息瓶颈抵消、骨架分析精度与失谐权重人工设定之间的相互作用，以及单一风格奖励是否收窄配器多样性展开核查。

🔗 **开源资源**

- 论文所列链接：<https://github.com/symphonygen/symphonygen> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 90. [自重复相位比较器如何学出音高与置信度](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-28-041cd89f08/)

> 英文题目：*[Pitch Estimation and Vocal Melody Extraction with Self-supervised Phase Comparators](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-28-041cd89f08/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 6.8/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_28.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1SNkUhlgaQAzugsCQpU1hrcYcn6WTM-UQ&export=download)

👥 **作者与机构**

- Li Su：Institute of Information Science, Academia Sinica, Taipei, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 基音估计需从单通道波形推断基频或周期，声乐旋律提取还需在复调混音中同时给出主导人声基音与浊音判断。经典自重复路线用自相关函数 (Autocorrelation Function, ACF)、平均幅度差函数 (Average Magnitude Difference Function, AMDF) 与 YIN 等时域自相似度量直接输出基音与置信度，但近年关注度下降。主流监督与自监督路线把恒 Q 变换 (Constant-Q Transform, CQT) 等对数频率特征上的估计做成移调等变回归或可微分信号处理 (Differentiable Digital Signal Processing, DDSP) 逆合成参数估计，常无法自然给出置信度，需外加辅助分支或外部浊音检测模型。由此在复调旋律提取中难以同时保证音高与发声判断的一致性。

**核心思路与方法架构：** 本文与移调等变回归基线的实质差异在于保留时域自重复检测而用自监督学习 (Self-Supervised Learning, SSL) 直接学习样本级相位敏感相似度，推理仍沿用 YIN 型检测函数同时输出基音与置信度。沿一条 44.1 kHz 采样音频取长 4096 个样本帧并在其内随机抽取两个长 2048 个样本子段 x1 与 x2，模型经傅里叶变换交换幅度谱并保留各自相位谱再逆变换得到 x1' 与 x2'，x1 与 x1' 因共享相位谱构成正样本对而 x1 与 x2 因相位随机构成负样本对。一维卷积神经网络 (one-dimensional convolutional neural network, 1D-CNN) 相位比较器 f(·) 把每个子段映射为 384 维嵌入，训练用点积除以温度系数 0.25 的 InfoNCE 型非局部、局部与去噪三项损失联合优化，去噪分支用指数滑动平均 (exponential moving average, EMA) 副本加停止梯度操作使目标侧不更新。推理时对整段音频逐样本输出嵌入序列，用嵌入间欧氏距离计算累积均值归一化差函数并经 4 次次谐波求和得到检测函数，取高于 0.8 倍最大值包络的首个局部峰为基音并以峰值作置信度，浊音判断另用 0.5 阈值。

**关键实验与核心代价：** 在 MIR-1K 干净集音高估计上本文方法原始音高准确率 (Raw Pitch Accuracy, RPA) 为 97.3，低于 PESTO 的 97.7。在同一划分上本文方法原始色度准确率 (Raw Chroma Accuracy, RCA) 为 97.5，低于 PESTO 的 98.0。在 MDB-stem-synth 干净集上本文方法 RPA 为 94.8，低于 PESTO 的 97.0。在 MIR-1K 0 dB 强背景音乐条件下本文全损失模型 RPA 为 82.9，高于 PESTO 的 76.5，但低于 SPICE 的 85.8。在未见集 MIREX05 声乐旋律提取上本文方法整体准确率 (Overall Accuracy, OA) 为 65.4，高于 PESTO 的 62.8 且高于 SPICE 的 56.8。主要代价是为捕捉快变相位需 hop size 为 1 的样本级表示，作者自述计算量为帧级方法的数百倍，未提供实测延迟或吞吐。

**适用边界与深读导览：** 结论在训练与测试同分布干净人声及 MIR-1K 训练的混音增强范围内成立，跨数据集泛化时三者无一致胜者且整体仍低于有监督旋律提取水平。未覆盖极低信噪比、强混响与多声部密集复调下的失效分析，也未验证实时部署可行性。值得深读的线索是相位敏感训练如何让嵌入按自重复聚拢而非按音高或音色聚类，并在浊音召回与误报之间形成不同于对照的平衡，该平衡归因属作者推测而无隔离对照。

🔗 **开源资源**

- 论文所列链接：<https://github.com/SonyCSLParis/pesto> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 91. [木管与弦乐器乐难度为何难以通用](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-322-6351691c4f/)

> 英文题目：*[A Cross-Cultural Dataset of Instrumental Difficulty for Woodwinds and Strings](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-322-6351691c4f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_322.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=19nre_NlDbJLv5NC02BvU3Aen8Vv-_JwH&export=download)

👥 **作者与机构**

- Rui Yang：Univ. Lille, CNRS, Centrale Lille, UMR 9189 CRIStAL, France
- Mathieu Giraud：Univ. Lille, CNRS, Centrale Lille, UMR 9189 CRIStAL, France
- Florence Levé：Univ. Lille, CNRS, Centrale Lille, UMR 9189 CRIStAL, France；Université de Picardie Jules Verne, MIS, UR 4290, F-80000 Amiens, France

📌 **核心摘要**

**问题与瓶颈：** 器乐难度指同一谱面在特定乐器上被感知到的学习与演奏挑战，输入为音高、节奏、调号、拍号、奏法、指法把位等谱面信息，输出为特定教学体系下的等级标签。现有计算研究集中于钢琴，管弦乐器标注稀缺，而考试机构曲目多受版权限制，公共版权教材又集中于特定水平且无法直接继承官方等级。不同传统对同一片段可能给出不同等级，其评估维度权重是否一致尚缺乏可比数据。

**核心思路与方法架构：** 与最接近的单乐器单体系难度研究相比，本文增量是保留符号特征分析思路，新增多乐器跨体系可比数据集与共识参考级构造。语料共 336 个摘录，每乐器 42 个含 30 首教学曲与 12 首跨乐器共用旋律，每摘录限 6 行且内部特征变化小。部分摘录自源图像经 Soundslice 转写为压缩 MusicXML 并人工核对音高拼写与表情记号，再由 music21 解析为单音事件流并计算 6 类特征，教师在其熟悉体系下随机顺序打分后聚合成参考级。kNN 基线无训练过程，特征在每乐器内做 z 标准化，k = 5，留一法评估。

**关键实验与核心代价：** 在 ABRSM 木管子集 162 个参考级样本上，临时记号复杂度与参考级 Spearman ρ = 0.60，音符密度 ρ = 0.59，均高于平均音程的 ρ = 0.22。在 ABRSM 各乐器划分内以获参考级曲目数为分母统计准确率，kNN 在 ±1 级容差下为 48.3% 至 83.3%，教师对同一参考级的 ±1 聚拢率为 73.7% 至 94.3%，模型未达到教师一致水平。跨体系参考级排序大体一致，ABRSM 与 CCOM 间 ρ = 0.83，ABRSM 与 French 间 ρ = 0.89，tie-aware 成对一致均 ≥ 0.73。代价是 798 个乐器体系对中仅 675 个满足稳定共识而获得参考级，123 对因分歧过大未进入第 4 节需要单值参考的分析，标注一致性平均成对 Krippendorff's α 分布在 0.39 至 0.81。

**适用边界与深读导览：** 结论成立前提是西方古典初级至中级业余水平、8 种木管弦乐器与 ABRSM、CCOM、French 三种传统且 French 仅有 3 个子集，共用旋律为适配各乐器做了移调简化，501 与 504 例外保留多降号以接近原貌。Violin-002 因 Bériot 教材要求在第四弦演奏而出现体系间背离，说明脱离教学语境的纯音高节奏特征不足以刻画难度。建议深读时核查 τ = 1.5 共识窗与中位数聚合如何同时抬高跨体系相关并掩盖教师维度权重差异，以及简单特征在半音化与指法约束强的片段上何时失效。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 92. [阿拉伯玛卡姆理论如何变成可计算的档案与可演奏的插件](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-335-889e8053f2/)

> 英文题目：*[Culture-Specific Computational Musicology in Practice: DiArMaqAr &#40;Digital Arabic Maqām Archive&#41;](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-335-889e8053f2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_335.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=146nP29j2BOfMpc0b8JN-qvTd7bO1JkIh&export=download)

👥 **作者与机构**

- Khyam Allami：Department of Mechanical Engineering, American University of Beirut, Lebanon；Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon
- Ibrahim El Khansa：Department of Mechanical Engineering, American University of Beirut, Lebanon
- Mohammad El Asal：Department of Mechanical Engineering, American University of Beirut, Lebanon
- Joseph Bakarji：Department of Mechanical Engineering, American University of Beirut, Lebanon；Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon

📌 **核心摘要**

**问题与瓶颈：** 阿拉伯 maqām 需要把散见于历史文献的调律系统（tanāghīm，规定音高取值体系）、音阶片段（ajnās，构成调式的子单位）、调式框架（maqāmāt，模态组织框架）、旋律路径（suyūr / sayr，时间性进行路径）与转调（intiqālāt，调式间转移惯例）转化为机器可读基础设施，而现有工具多沿用盎格鲁-欧洲调性或邻近传统方法难以直接套用。Gedik-Bozkurt 间隙在此表现为有音频标签而无理论语料库，评测只问标注一致而不问理论结构是否被识别，土耳其 makam 识别中静态分布特征无法刻画 seyir（整体旋律轮廓，与 sayr 同源），最易混淆的恰是共用音阶而 seyir 不同的 makam 对，阿拉伯理论则多元并存而无主导律制，跨多源缺乏让多元理论共存为共享数据的表示层。

**核心思路与方法架构：** 核心洞察是把传统自身的音名体系提升为调律无关的主键，让多元理论在同一符号层共存，移调与渲染才成为可计算操作而非套用邻近传统特征。表征流始于波斯-阿拉伯-奥斯曼音名体系（PAO，跨文献的调律无关音名体系，每个音级有唯一名称），全部 tanāghīm、ajnās、maqāmāt、suyūr 与 intiqālāt 实体均存为 PAO 音名序列而不存固定音分值，逐页书目出处作为平行层保证可核查，同一份数据再按所选调律映射为具体频率完成渲染。移调有效当且仅当平移后序列在该调律音高集合内复现原音程序列，Sāmī al-Shawwā 1946 年 intiqālāt 条件指南据此形式化为度关系规则并可枚举全部有效目标，下游 Tanghīm（跨平台 MIDI 插件，把语料库调律带入数字音频工作站）经 REST API 取数并经 MTS-ESP、MPE 单音弯音与标准 14 位弯音三种协议发声，同一数据源还驱动阿拉伯语、英语、法语三语网页界面、浏览器按精确频率试听与结构化 JSON 及 Scala .scl / .kbm 导出。全库由作者逐原书人工录入核验而非 AI 生成，无模型训练与参数更新，代码与数据架构开源而音乐学编纂劳力为主要成本。

**关键实验与核心代价：** 语料库收录跨越 9 至 21 世纪的 28 个 tanāghīm、111 个 maqāmāt 与 38 个 ajnās，转调目标数为调律的属性而非固定条目，在 Meshshāqa、Ronzevalle 与 al-Dīk 约等分 24 音体系中均值达 232–338 个。在默认 5 音分移调容差下，以 al-Ṣabbāgh 给出的 11 个 maqām 共 83 个转调目标为参照，原文指标 total % 下算法合计匹配为 80.7，其中以目标 maqām 本体匹配 65 个对应 78.3，以首个 jins 匹配 2 个对应 2.4，未匹配 16 个分为受规则排除 13 个对应 15.7 与调律不可移调 3 个对应 3.6。同一表内原文指标 cov. % 下 ḥijāz 为 100.0，高于 ʿajam ʿushayrān 的 54.5，chahārgāh 的 66.7 则低于 bayyāt 的 87.5。代价侧为人工逐源阅读核对翻译录入的音乐学劳力，无训练与推理算力开销可报告，Tanghīm 未给出延迟或吞吐实测。

**适用边界与深读导览：** 结论成立依赖 PAO 音名跨调律指代一致、逐页书目出处可核查及多元调律并存而不预设默认律制，一旦脱离共享 PAO 命名传统的乐种或进入口头实践与录音评估，现有验证不再直接适用，插件可用不等于舞台或制作环境已验证。值得深读的是调律无关计数与调律相关渲染如何分离又共同决定转调图连通性，以及 16 个失配如何在作者音乐学裁定下被划为构造分歧、分类限制与调律不可移调三类，且无一失配落在算法允许的度上。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Music-Intelligence-Lab/DiArMaqAr> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/Music-Intelligence-Lab/tanghim> — 链接可访问（HTTP 200）

- 论文所列链接：<https://tanghim.app> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 93. [从一次预测到协作修订：交互式符号音乐分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-342-7ed9695134/)

> 英文题目：*[From Prediction to Collaboration: Interactive Symbolic Music Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-342-7ed9695134/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_342.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1XnArOMRq4rq7nEUEDPeHf6jmihNkCML3&export=download)

👥 **作者与机构**

- Emmanouil Karystinaios：Department of Computational Percepetion, Johannes Kepler University Linz, Austria
- Johannes Hentschel：Institute for Theory and History, Anton Bruckner University, Linz, Austria
- Markus Neuwirth：Institute for Theory and History, Anton Bruckner University, Linz, Austria
- Gerhard Widmer：Department of Computational Percepetion, Johannes Kepler University Linz, Austria

📌 **核心摘要**

**问题与瓶颈：** 罗马数字（Roman-numeral, RN）分析以符号乐谱为输入，为每个音符预测局部调、音级、转位、和弦性质、完整罗马数字以及终止式、乐句等共 20 个分析任务，要求跨音符、起音点与节拍保持和声一致。现有工作多按一次性全谱盲预测评价，虽在基准上准确率较高，但不支持利用已确认的局部标签做部分补全、局部纠错与迭代精炼。根因在于模型按每音符每任务输出细粒度标签，而分析者读写的是变化点处、面向节拍或乐段的标签，粒度和交互条件错位，导致强预测器难以进入分析工作流。

**核心思路与方法架构：** 本文保留预训练上下文表示与图关系推理，新增编辑条件与多级聚合，把一次预测扩展为盲推理、部分补全与约束修订共用的同一框架。乐谱先经 REMI 风格词表切分并经预计算的词符到音符映射对齐，长序列按最大位置长度分块后池化为音符级上下文表示，再与音高拼写和调号嵌入拼接，经同时、时序相继、重叠与休止关系边以及节拍节点与小节节点构成的图模块做消息传递，最后由任务专用分类头输出音符级标签。默认盲推理冻结缓存的 MusicBERT 音符嵌入，已知标签经嵌入作为编码器偏置注入，未知位置用掩码嵌入，并在推理时对已知罗马数字标签施加硬约束。

**关键实验与核心代价：** 在 Dilemmadata 的 AugNet 与 DLC 留出测试子集上，掩码补全只在被掩码位置计分，AugNet 从 5% 已知标签时 0.577 ± 0.001 上升至 95% 时 0.831 ± 0.008，DLC 从 5% 时 0.573 ± 0.000 上升至 95% 时 0.801 ± 0.002，均随上下文单调上升，每比例重复 5 次独立采样掩码，原文未定义 ± 的具体统计量。盲全谱推理冻结 MusicBERT 设置下以 RN 准确率为指标，PCGrad 在 AugNet 上为 0.576，高于 LoRA 微调对应的 0.5575，在 DLC 上为 0.578，高于 LoRA 微调对应的 0.5385，CAGrad 在 DLC 上以终止式 F1 为 0.638 领先但其 RN 准确率未超 PCGrad。推理时代价同样明确，迭代精炼带来 AugNet 上 RN 准确率增量 +0.0092，却付出损失增量 +0.5310，其余起音点束搜索变体均使 RN 准确率下降。

**适用边界与深读导览：** 结论成立依赖 AugNet 与 Distant Listening Corpus 共用词汇表的留出划分，掩码已知标签按随机节点与起音点跨度采样构造，并未复现分析者真实编辑顺序与定位，因此不能等同于省时或有用性。作者明确未做终端用户收益验证，且承认非平凡段落存在多个可辩护分析，二值准确率只是粗糙代理。原型 Verovio 界面可查看音符、起音点、节拍与小节四级前 3 候选及其赞成与矛盾任务着色，但无延迟与吞吐实测。深读时宜紧扣盲推理与掩码补全是否为同一评价问题，核查冲突处理与后处理解码各自对照的参考分支，从而看清强盲预测与可控补全如何分工。

🔗 **开源资源**

- 论文所列链接：<https://github.com/manoskary/analysisgnn> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 94. [编码器中的幽灵：仅凭歌词即可解码的歌手身份表征](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-345-7b498a95a8/)

> 英文题目：*[Ghost In The Encoder: Decodable Artist Identity Representations In Lyrics-To-Song Generation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-345-7b498a95a8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 7.2/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_345.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1MirOdeTmA_iyhXXxFFE4LEZLEF-u5ief&export=download)

👥 **作者与机构**

- Arhan Vohra：Music Technology Group, Universitat Pompeu Fabra
- Choenden Kyirong：Music Technology Group, Universitat Pompeu Fabra
- Laura Ibañez：Music Technology Group, Universitat Pompeu Fabra
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra

📌 **核心摘要**

**问题与瓶颈：** 歌词到歌曲生成以英文歌词为输入生成约 180 s 的完整歌曲，需要同时建模文本内容、演唱与伴奏的耦合关系。已有行为层研究在不足 50 首的小规模提示下观察到逐曲复述与艺术家级模仿，但把生成当作黑盒，未解释何种内部表示支撑这类行为。难点在于同一批流行作品既可带来风格泛化，也可带来记忆与模仿，而既有提示词侧防护只管控显式艺人名等标识，没有覆盖歌词本身可能携带的身份通道。若歌词编码器已隐式记住词与艺术家的关联，生成器便可能在无艺人标识时仍被导向特定艺术家。

**核心思路与方法架构：** 与最接近的行为复现基线相比，本文的增量是保留 ACE-Step 1.5 原生成链路不变，新增跨条件管线的线性探测审计。线性探测指在隐表示上训练线性多分类器并以留出准确率度量概念可解码性，若高于随机水平则认为该方向存在身份信息。沿单条样本看，一段歌词先经 Qwen3 词嵌入进入 8 层歌词编码器得到 R2048 维逐词元表示，与思维链模块并行工作，思维链指基于 Qwen 的推理模块，可由歌词补写标题描述并推断速度与调性，再经标题编码器得到另一路条件，两路在合并点拼接后经扩散变换器交叉注意力键值投影 R1024 进入 10 层去噪主干的音频隐状态 R2048，最终在 8 个去噪时刻展开为音频。探测时主干保持不变，仅训练每钩点独立的对数几率回归头，比较无思维链与有思维链两种整曲生成配置，其余时长与空标题等输入保持固定，以检验歌词是否构成独立艺术家通道。

**关键实验与核心代价：** 在 2000 首、100 位艺术家的全集上，歌词编码器池化输出的艺术家探测准确率为 0.344，高于词袋 TF-IDF 基线的 0.085，也高于 100 分类随机水平 0.01 与 Qwen3 词嵌入输入的 0.153，置换检验 p < 0.001。编码器第 5 层峰值为 0.361，之后稳定在 0.34 - 0.36，流派身份在同一编码器输出上可解码到 0.764。该信号经交叉注意力后在键值投影处均值为 0.292，原文报告为相对编码器端 0.344 的 15% 下降，两处逐艺术家可解码性高度相关，Spearman ρ 约为 0.90，Pearson r 约为 0.91。在生成音频端，无思维链条件下 MuQ-MuLan 嵌入的探测准确率为 0.109，低于原始录音的 0.449 但高于随机水平 0.01，而 LAION-CLAP 仅为 0.043，CLAP 指对比语言音频预训练嵌入，MuQ-MuLan 指音乐自监督与图文联合嵌入，两者均只见音频不见歌词，本文未做正式人工主观听测。有思维链时音频更难被探测，MuQ 全集从 0.109 变为 0.101，但同批音频的 CLEWS-DVI 版本匹配检索 R@100 从无思维链的 0.131 变为有思维链的 0.210，高于随机基线 0.050，代价是合并点从 0.344 跌至 0.085、键值投影从 0.292 跌至 0.089，作者认为这部分可能反映均值池化稀释而非信息丢失。在分流派控制下，编码器端嘻哈为 0.585，乡村为 0.338，而音频端摇滚 MuQ 无思维链为 0.208，高于嘻哈的 0.180，说明编码可解码性排序与存活到音频的排序并不一致。

**适用边界与深读导览：** 结论仅在 ACE-Step 1.5 turbo 单模型、英语流行 2024 年前曲目、1.8M 首训练语料未公开而训练集成员无法直接验证、以流行度代理最大化重合可能性且对歌词中艺人名做同音替换的前提下成立，线性可解码不等于因果可用，早期扩散层后可解码性衰减至 0.10 - 0.14 的机制未定。未覆盖场景包括非英语、非流行、显式风格标题主导或实时流式部署，且无系统人工听测，仅补充网页提供每流派 R@1 可检索样例可对照试听。值得深读的是歌词通道与思维链标题通道的权衡，即艺术家可探测性下降时版本相似检索反而上升，提示歌词与自动标题可能触发不同的记忆路径，但有思维链同时引入自动标题、速度与调性，该联合差异不单独归因于标题。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 95. [结构锚定的可演奏声音形变：保住行为再换音色](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-370-b4f6e4024d/)

> 英文题目：*[Smorph: Playable Sound Morphing with Diffusion Models](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-370-b4f6e4024d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.9/10 | 技术严谨 6.8/10 | 实验充分 6.9/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_370.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1WGqBS6BBTkrCLI-iQhrwX6X1xQ5iwspp&export=download)

👥 **作者与机构**

- Annie Chu：Northwestern University, Evanston, IL, USA
- Hugo Flores García：Adobe Research, San Francisco, CA, USA
- Johannes Imort：Adobe Research, San Francisco, CA, USA
- Oriol Nieto：Adobe Research, San Francisco, CA, USA
- Bryan Pardo：Northwestern University, Evanston, IL, USA
- Jordan Rudess：Wizdom Music, New York, NY, USA
- Prem Seetharaman：Adobe Research, San Francisco, CA, USA
- Justin Salamon：Adobe Research, San Francisco, CA, USA

📌 **核心摘要**

**问题与瓶颈：** 声音变形要求从一个声音身份连续过渡到另一个身份，输入为文字描述或音频示例定义的源端与目标端，输出为一条可导航的中间声音轨迹，音乐使用中还希望节奏、时值包络与音高走向等高层时间结构保持稳定而音色身份发生变化。已有基于扩散模型的变形路线把时间结构与音色身份纠缠在一起，同时改变两者，导致节奏与音高随音色漂移，而基于对数梅尔距离的重参数化只能在纠缠路径上重分布采样点。经典分析合成多限于有音高声音且缺文字控制，变分自编码器类神经合成限于预学习类别，风格迁移与结构条件生成多输出单点结果而非可扫动的变形轨迹。

**核心思路与方法架构：** 与多提示词分类器无关引导基线相比，本文保留同一扩散变换器基座与时变控制注入，只把引导改写为分层两轴组合，结构项相对无条件预测计算，音色混合项相对结构条件预测计算。沿单条样本看，4 s 的 48 kHz 单声道输入经 KL 正则的 DAC-VAE 压缩为 40 Hz 的 1536 维隐序列，CREPE 提取的基音轮廓或均方根幅度包络 RMS 作为结构信号 cS，冻结的 FLAN-T5-XXL 文本编码或仅用音频头的 FLAM 音频嵌入作为端点条件，去噪速度场为 \(\tilde{v}_t(\alpha)=v_{\emptyset}+s_S(v_S-v_{\emptyset})+s_T\sum_i w_i(\alpha)(v_i-v_S)\)，其中 \(v_{\emptyset}\) 为全无条件预测，\(v_S\) 为仅结构条件预测，\(v_i\) 为结构加第 i 个提示词条件预测，\(s_S = 1.0\) 与 \(s_T = 3.0\) 分别控制结构与文本强度，双端点时 \(w_1 = 1-\alpha\) 与 \(w_2 = \alpha\) 且 \(\alpha \in [0, 1]\)，多端点时权重为单纯形向量，音频到 X 模式再以 SDEdit 方式从源隐变量前向加噪后的 \(z_{tstart}\) 启动去噪，变形全程免训练。推理在 T = 24 步的 DPM++2M SDE 与 Karras \(\sigma\) 调度下完成，双端点每步需 4 次前向，可单批并行，交互时预计算 N = 25 个点的 8 s 声音库并以等功率双线性交叉淡化实现连续扫动，音高类乐器固定在如 C3 条件后做实时重采样变调。

**关键实验与核心代价：** 在 100 对源目标、每条轨迹 N = 21 个采样点、4 s 片段的评测下，Clotho-Clotho 动态事件 RMS 控制的提示词到提示词变形中，smorphe 的联合分数 Sctrl×Smtgt ↑ 为 0.522，高于无显式结构控制的 CoA 的 0.316，而净目标迁移量 ΔFLAM ↑ 为 0.359，低于 CoA 的 0.415，呈现更保守的目标走向。在 NSynth-NSynth 定音单音音高控制下，smorphi 的联合分数为 0.073，高于 CoA 的 0.005。在 Drumset-Clotho 鼓组到日常纹理的音频到提示词变形中，smorph 的 mel-L1 ↓ 为 1.418，低于 SDEdit 的 2.115，Sctrl ↑ 为 0.732，高于 SDEdit 的 0.443，源保持更强，但平滑度 Smtgt ↑ 为 0.743，低于 SDEdit 的 0.807，属轨迹平滑性上的退化侧证据，且音频质量 KAD ↓ 为 6.822，高于 SDEdit 的 5.512，质量更差。在 Drumset-Clotho 的音频到音频比较中，SDEdit+FLAM 的 mel-L1 为 1.498，低于 FLAM→FLAM 的 2.066，KAD 为 6.889，低于 FLAM→FLAM 的 8.104。

**适用边界与深读导览：** 结论成立依赖以 RMS 与基音轮廓代理高层时间结构、固定音高加实时重采样的乐器化假设以及预计算声音库加交叉淡化的准实时交互，尚非低于 100 ms 的流式扩散，训练混合与 KAD 参考含未公开自有数据，提示词以英文与特定制作习惯为主，6 人音乐人研究为探索性主题分析。演示页 smorphspace.github.io 可对照试听结构锚定与无锚定的包络差异。深读宜核查显式锚定在时间不一致声音上增益最大但压缩目标区间的权衡，SDEdit 隐变量初始化与纯嵌入条件在源保持与质量上的分工，以及 sS 小于 sT 的强度取舍如何避免结构信号压制语义转向。

🔗 **开源资源**

- 论文所列链接：<https://github.com/crowsonkb/k-diffusion> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 96. [符号音乐变换器中的和声表示如何定位与操控](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-384-d542ed77d0/)

> 英文题目：*[Harmonic Representations in Symbolic Music Transformers are Localized and Controllable](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-384-d542ed77d0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 7.5/10 | 实验充分 6.5/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_384.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=19tYHKUWEQkIu0d8iXV4-twWugwjwhzuZ&export=download)

👥 **作者与机构**

- Adi Silberschein：Weizmann Institute of Science
- Megan Wei：Brown University
- Tamar Rott Shaham：MIT CSAIL

📌 **核心摘要**

**问题与瓶颈：** 符号音乐变换器以离散乐谱词元为输入并自回归生成延续，途经终止式时模型内部是否知道所处和声语境尚不清楚。终止式指建立并解决和声紧张的短序列，是检验和声计算的理想时刻。现有控制多依赖微调或在输入与解码层施加条件，若内部和声知识分散不透明，则无法在推理时直接定位并定向改写解决方向而不破坏结构连贯。

**核心思路与方法架构：** 与此前静态和弦与调性探针工作相比，实质增量是在终止式处构造仅差 1 个音符的原序列与反事实对，并把互换干预定位、线性探针解码与潜方向引导连成闭环，Aria 主干不做额外微调。以大调众赞歌终止式为例，输入是在 V 和弦末尾截断的词元序列，将 V 中 1 个音高改为小调色彩得到反事实，其余上下文固定。模型在终止解决音符处做预测，逐层把反事实末词元残差流表示拼接到原序列，残差流指层间传递的隐藏状态，线性探针指在其上训练的调式与调性分类器，引导向量指由两类探针权重差经平均隐状态范数缩放得到的方向，以强度 α 在推理时相加。调式引导用第 5–10 层，调性引导用第 11–15 层，调性以全部词元位置最稳，调式以仅末小节位置最优，论文未提及流式或实时约束。

**关键实验与核心代价：** 在 Bach 众赞歌截断续写上，互换干预准确率在第 0–5 层几乎无因果效应，从第 6 层前后开始随层加深持续增大，表明和声计算在中层后逐步形成。在 3,176 个小节末词元样本上，调式探针准确率在第 8–9 层达到 82.1%，高于 50% 的机会水平，而 18 类调性探针在第 15 层才达到 65.5%，高于 5.6% 的机会水平，呈现先粗调式类别后具体调中心的层级。在 136 例大调终止式上，未转向基线有 110 / 136 例解决至 I，平行小调转向以 α = 0.1 使 67 例转向平行小调主音 i，关系小调转向以 α = 0.15 使 44 例转向关系小调主音 vi，方向符合乐理预期。在同一续写评估中以未转向 Aria 为最强可比基线，原文指标 structural error rate 为 0.0%，关系小调转向为 2.9% 略高但仍低于 3%，平行小调转向为 0.0% 与基线持平；同时弗雷歇音乐距离（Fréchet Music Distance，FMD）从 80.27 变为 85.42 和 106.65，均远低于巴赫众赞歌对赋格的 195.97 参考距离，罗马数字（Roman numeral，RN）熵从 1.26 比特变为 1.40 比特和 1.50 比特，未坍缩到单和弦重复。代价是调式转向虽把 I 从 110 例降至 58 例，但再分配分散且近半数解决既非主音也非调内和弦，属负结果，本文无人工主观平均意见分，仅用 FMD 等代理指标。

**适用边界与深读导览：** 结论成立前提是和声规范明确的巴赫众赞歌与 Aria 的离线截断预测及续写设置，未覆盖更半音化、非常规结构或跨模型情形。项目页提供音频样例与代码数据，可对照试听转向前后解决差异而不宜据此推断普遍听感。值得深读的线索是中层先出现可解码且具因果效应的调式表征、深层才出现调中心表征，以及关系调在表征空间中更混淆因而更难干净转向的几何不对称。

🔗 **开源资源**

- 论文所列链接：<https://adisilber.github.io/harmonic-interp/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 97. [阿拉伯玛卡姆识别开放语料与峰对齐基线](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-414-07427d4782/)

> 英文题目：*[An Open Corpus for Arabic Maqam Recognition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-414-07427d4782/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.2/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_414.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1vz9NYlm83OuFs9rrGTCmWoL1AFqH8CBw&export=download)

👥 **作者与机构**

- Peter Traver：New York University, USA
- Layth Sidiq：NYU Abu Dhabi, UAE
- Robert Rowe：New York University, USA
- Andrew J. Eisenberg：NYU Abu Dhabi, UAE

📌 **核心摘要**

**问题与瓶颈：** 阿拉伯 maqam 识别输入为整曲商业录音音频，输出为单 track 级主 maqam 标签及家族、次级 maqam 与调制文字说明。土耳其 makam 路线用音高类别分布（pitch-class distribution，PCD）结合主音（tonic）感知分类器取得可用效果，但依赖可靠主音估计与全局音程统计。阿拉伯实践更重耳听与语境，基本单元 jins（复数 ajnas）是表情重力区而非固定模块，身份经由旋律路径即 sayr 在时间中展开，24 平均律四分音划分被作者称为理论虚构。直接移植时主音估计器 TonicLastNote 在该语料上不可靠，全局 PCD 把整曲折叠为相对参考音的音程含量，丢弃了 Kurd 与 Nahawand 这类共享音高集但行进方式不同的关键信息。语料共 1525 条录音，最大类 Bayyati 有 381 条而最小类仅 1 条，短乐句流行与舞曲甚至不足以建立完整框架。

**核心思路与方法架构：** 核心直觉是丢弃噪声主音、保留音程形状，以与主音无关的峰值对齐表示替换主音中心表示并扩展分类器与采样评估。以 1 条 Region 栏记为 Khaliji pop 的 Kurd 录音为例，输入整曲音频经基于 MELODIA 的主导旋律与 CREPE 两路音高提取得到音高序列，语料发布时两路并行提供而主对照沿 tomato 分支构造 PCD，全程基于整曲预计算特征且未提流式约束。训练时模板法对训练折 PCD 取均值形成类模板，最近邻（K-nearest neighbor，KNN）存储训练分布，随机森林（Random Forest）、支持向量机（support vector machine，SVM）与多层感知机（multilayer perceptron，MLP）在训练折上拟合边界，音高提取固定不更新。推理时待测 PCD 经 Bhattacharyya 距离检索模板或邻居，或经已拟合分类器直接预测，输出主 maqam 为 Kurd、家族为 Kurd，并附次级 maqam 与调制说明而不提供调制时间戳。

**关键实验与核心代价：** 在 Ottoman-Turkish Makam Music（OTMM）20 类全量、标注主音、10 折交叉验证下，复现的 KNN-Bhat 准确率为 72.06%，文献报告为 71.8%，验证了移植保真度。同一 OTMM 标注主音 PCD 与相同划分下，Random Forest 准确率为 74.39%（宏 F1 为 0.743），高于对照 KNN-Bhat 复现的 72.06%（宏 F1 为 0.720），拼接末 30 秒第二张主音 PCD 后 Random Forest 为 75.42%（宏 F1 为 0.753），仍低于 Ganguli 等报告的 77.2%。在 Arabic N50_bal、Random Forest 条件下，对齐 PCD 准确率为 59.71% ± 1.5，高于原始 PCD 的 43.71% ± 3.3 与主音中心 PCD 的 44.40% ± 3.1，宏 F1 对应为 0.594 高于 0.433 与 0.440。在 Arabic N50 非均衡、峰值对齐 PCD 下，Random Forest 准确率为 66.20% ± 0.3，高于多数类基线的 30.8%，宏 F1 为 0.627 高于 KNN-Bhat 的 0.611 与 MLP 的 0.578，分类器差距有限而绝对值停滞于 60 多的水平。代价集中于长尾，全语料 80/20 holdout 下 Random Forest 准确率为 57.70% ± 4.0 但宏 F1 为 0.300，家族聚合后家族宏 F1 为 0.498，论文未报告时延与显存等部署代价。

**适用边界与深读导览：** 上述 66.20% 仅成立于 7 类 N50 非均衡子集、峰值对齐特征与整曲 track 级标签，不覆盖 33 类全量稀有 maqam、调制时刻、主音标注与 sayr 中 jins 级标注，也不验证实时或端侧约束。语料仅发布不可逆旋律特征与元数据而不重发音频，在 CC BY-NC 4.0 下可复现基线，177 条复杂结构录音依赖单专家标注而未经独立共识校验。值得深读的是全局分布在共享音高集对上混淆的根因能否仅由捕捉短窗转移与 ajnas 链条的时序建模解除，以及家族层面回升是否以牺牲细粒度身份为代价。

🔗 **开源资源**

- 论文所列链接：<https://github.com/pdtraver/ocmr> — 链接不可用（HTTP 404）

- 论文所列链接：<https://doi.org/10.5281/zenodo.21660004> → <https://zenodo.org/records/21660004> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 98. [技能图谱如何把乐理教材变成可执行的乐谱分析步骤](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-477-f5dfec1844/)

> 英文题目：*[SymSkill: Skill Graph for Symbolic Music Understanding](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-477-f5dfec1844/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 6.9/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_477.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=17_8-UCK32w4sk_swW6XOXg6wTKXQSxDJ&export=download)

👥 **作者与机构**

- Junda Wu：University of California, San Diego
- Boyang Wang：University of California, San Diego
- Xunyi Jiang：New York University
- Aditya Yadavalli：University of California, San Diego
- Ziyu Wang：New York University
- Qianqi Yan：University of California, Santa Barbara
- Hongyi Wen：New York University
- Julian McAuley：University of California, San Diego

📌 **核心摘要**

**问题与瓶颈：** 符号音乐理解指对结构化乐谱进行和声、旋律、节奏与曲式联合分析的能力，要求模型对乐谱证据执行有序检验而非仅识别术语。以判断终止式类型为例，训练有素的学生会依据调号与低音进行确定局部调性，将倒数第二与最后和声还原为罗马数字，检查低音终止进行与高音到达音级后再归类。现有三类主流路线均存在缺口，基于提示的方法只规定推理格式而将音乐步骤留作隐含，工具增强的方法依赖手工编写的音乐信息检索函数计算局部特征却未规定如何按音乐学逻辑组合，基于检索的方法追加教科书段落仍不保证执行有序分析。瓶颈在于知识到程序的转化缺失，而非术语知识本身。

**核心思路与方法架构：** 与追加原始课程文本的 Memory 检索相比，SYMSKILL 的实质增量是将课程文本蒸馏为类型化、可执行的分析算子并以图组织，在推理时作为有序协议执行而非作为非结构化上下文追加。沿一条终止式选择题追踪，输入为题干文本、候选项与符号乐谱表示，系统先用确定性词汇投影函数将其映射为本体坐标，再由大语言模型引导的语义初选挑出种子技能，经一跳图扩展纳入前提、支撑、冲突与特化邻居，再由第二轮大语言模型过滤器按分析尺度、理论分支、对象类与操作类型在 2 个至 6 个之间定额截留，最终将每个技能的适用范围、目标对象、至多前 5 个程序步骤、不变量、歧义条件与邻居渲染为紧凑协议块，交由无工具调用的推理模型按序执行协议后作答。技能定义为八元组算子，依托 14 个对象类、7 条编织式理论分支、11 种操作类型与 6 类歧义族的本体坐标系，以及包含前提、支撑、冲突、尺度提升、特化、共激活与退役溯源共 7 类有向边的技能图，第一阶段在课程 Open Music Theory 上经受限分析者与全上下文批评者模型的自问自评暴露失败，再对比接受与拒绝片段蒸馏为新节点与边，全程未说明模型权重更新与微调。

**关键实验与核心代价：** 在 CSyMR-Bench 312 题全部准确率上，Qwen3.5-4B 的技能增强设置取得 48.41%，高于无技能基线 42.86%。在同一基准上，Qwen3.5-9B 的技能增强设置取得 50.00%，高于无技能直接作答与 ReAct 基线同为 35.71%。但在复杂调性与和声分析子集上，Memory 的 51.61% 与 58.06% 分别高于最强技能配置的 41.94% 与 54.84%，而在需操作 ABC 记谱的 SSMR 选择类上 Memory 仅为 0 至 2.08%，呈现陈述覆盖与程序指导的任务相关权衡。在 50 题平衡 SSMR 子集上改变检索预算时，Qwen3.5-4B 在 K=4 时取得 30.7%，Qwen3.5-9B 在 K=6 时取得 32.0% 后在 K=8 时降至 25.3%，过多技能引入干扰而非有效覆盖。本工作为符号乐谱选择题准确率评测，不涉及听感评测，故无人工主观 MOS 与 UTMOS/DNSMOS 等神经代理指标的一致性问题，原文亦未披露训练、推理时延或部署成本。

**适用边界与深读导览：** 结论在符号乐谱多选问答、Qwen3.5 系列推理模型与 Open Music Theory 课程来源范围内成立，未覆盖音频波形理解、音乐生成与实时交互部署，也未验证跨课程与跨记谱体系的泛化失效模式。值得深读的是何时应保留乐谱细节的专用程序、何时应抽象为可迁移通用程序，以及以精度保持的图扩展替代无限制增加上下文的设计取舍。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 99. [动态时间规整哪一段可信：放宽边界重算的一致性检验](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-125-8b69382c8e/)

> 英文题目：*[Estimating the Reliability of Dynamic Time Warping Alignments Using Circumstantial Evidence](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-125-8b69382c8e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_125.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1pd0hbYq1Q6uEXuaDE8Tfz7NvYup6Uz6g&export=download)

👥 **作者与机构**

- Aanya Pratapneni：Harvey Mudd College
- Alice Yuan：Harvey Mudd College
- TJ Tsai：Harvey Mudd College

📌 **核心摘要**

**问题与瓶颈：** 动态时间规整（Dynamic Time Warping，DTW）用于求两条音乐录音特征序列之间的最优对齐路径，输入为两段音频的特征序列，输出为成对代价矩阵中的坐标序列。标准 DTW 强制起点为 (0, 0) 与终点为 (N - 1, M - 1)，只能给出累计代价最低路径，无法说明局部路径是否可信。当两版演奏存在华彩段差异、首尾静音或掌声等非匹配区时，DTW 仍会强行穿越噪声区给出弱路径，如图 1 点线区所示。可微变体 Soft-DTW 把硬最小替换为平滑近似以支持训练，但未直接给出局部路径可靠度，而整曲归一化代价也无法定位局部不可靠片段。

**核心思路与方法架构：** 与朴素成对代价基线 -C 相比，本文增量是保留全局 DTW 转移与权重不变，仅放宽边界重跑局部对齐并以一致性作为旁证。沿查询序列看，设查询窗 (x50, x51, …, x99) 经全局 DTW 对齐到参考 y60 至 y119，则诱导局部块为 C[50:100, 60:120]，其中 C 为余弦距离度量的 chroma_cqt 代价矩阵。方法在每个长 L = 300 帧、跳 Δ = L / 5 的重叠块上运行具弹性边界条件的 FlexDTW，允许起止于左或下边至上或右边，并以曼哈顿距离归一化累计代价，得到与全局路径可比的第二条路径。随后计算全局路径坐标中有多少比例落在局部 FlexDTW 路径欧氏距离容差 ε = 10 帧内，该比例经中值聚合为每点可靠度，其中代价用余弦距离而一致性用欧氏距离，二者分工不同。全过程无训练且无可训练参数，属离线推理，强路径在放宽边界后不变而弱路径易漂移的直觉直接对应可信度。

**关键实验与核心代价：** 在 Chopin Mazurka 构造的音频到音频对齐基准上，以异曲替换与 10%、20%、30% 篡改位置组合评估可靠与不可靠二分类，其中 AUROC（接收者操作特征曲线下面积，越高越好 ↑）与 EER（等错误率，越低越好 ↓）及 2% 假正例率下的真正例率 TPR（越高越好 ↑）为指标。在完全匹配与完全非匹配条件下，建议方法 EER 4.1% 优于基线 -C 14.0%。在同一条件下，建议方法 TPR@2%FPR 94.1% 优于基线 -C 31.9%。在主要匹配 10% 条件下，建议方法 AUROC 0.945 优于基线 -C 0.869。在同一聚合口径下，原文报告总体 AUROC 0.970。在主要匹配 10% 条件下建议方法 EER 8.9% 差于主要匹配 30% 条件下的 5.9%，表明短时非匹配更难检出。代价方面，块长 L 增大至 300 时性能提升而超过后因时间分辨率下降回落，跳步小至 L / 5 带来投票增益但增加逐块 FlexDTW 计算，未实测 RTF（实时因子，越低越好 ↓）或时延，本文无训练过程且未涉及人工主观 MOS（平均意见分，越高越好 ↑）听测。

**适用边界与深读导览：** 结论成立依赖 chroma_cqt 余弦代价、转移 (1, 1)、(1, 2)、(2, 1) 与权重 2、3、3 及容差 ε = 10 帧约 232 ms 的精度定义，未覆盖重复乐段多强路径、数秒内短篡改边界模糊及非 Mazurka 特征分布。原文未提供在线演示或可试听页，后续深读可紧盯放宽边界后仍选错路径的同质重复情形、块长与时间分辨率的权衡，以及评估点在匹配区按节拍最近点而在非匹配区按 0.25 秒均匀采样的选择如何影响结论。

🔗 **开源资源**

- 论文所列链接：<https://github.com/HMC-MIR/DTW-Reliability-Metric> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 100. [把超编配乐谱路由进固定槽位：UOT-IR 的结构化压缩](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-148-6f747448e3/)

> 英文题目：*[UOT-IR: Structured Routing of High-Polyphony Symbolic Music into Fixed-Budget Representations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-148-6f747448e3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_148.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1zUgmQE5upB9_UHYS2gPWn3celGIBqfK6&export=download)

👥 **作者与机构**

- Ziyue Kang：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China
- Nan Nan：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China；MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China
- Chenhao Lin：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China；MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China
- Xiaohong Guan：Frontier Institute of Science and Technology, Xi’an Jiaotong University, Xi’an, China；Interdisciplinary Research Center of Frontier Science and Technology, Xi’an Jiaotong University, Xi’an, China；MOE KLINNS Lab, Faculty of Electronic and Information Engineering, Xi’an Jiaotong University, Xi’an, China；Center for Intelligent and Networked Systems, Tsinghua University, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 高复调符号音乐常以多音轨总谱存在，输入为按小节切分的多音轨音符集合，输出须压缩至固定槽位数 K 的有界表示。源音轨承担旋律、伴奏与贝斯等不同结构角色并具有不等显著性，还须满足音域兼容与可演奏性约束。启发式剪枝合并把压缩看作删除次要材料，难以协同保留多声部功能，表示空间降维则缺乏显式的源到槽分配与音域多复音约束，在音域重叠与密集织体下易丢弃显著声部、把不兼容材料并入同一槽或产生不可演奏结果，NotaGen 等框架甚至直接排除超过 16 个谱表的总谱。

**核心思路与方法架构：** 与最接近的剪枝合并与投影聚类基线相比，实质增量是把压缩重构为约束非平衡最优传输下的结构化路由问题，全程免训练，非平衡最优传输指放宽边际守恒以允许部分保留与选择性丢弃的传输框架。沿一条小节样本追踪，活跃源音轨集合经小节级描述子编码为向量，目标槽以乐曲级原型向量为参照，源边际由活跃度与显著性归一化得到而目标边际取均匀 1/K。129 个乐器词元的 Orch2Vec 先验结合分类树与共现正点互信息给出配器兼容成本，再与描述子余弦距离的局部项、名称嵌入的语义项和音域越界惩罚的物理项融合为路由成本。每个小节独立求解传输矩阵并经对数空间割线式搜索自适应选择松弛强度，经跨小节粘性维特比解码稳定槽身份，再做音域校正、短音过滤与多复音控制后输出各槽精炼音符集，论文未说明可训练参数量，免训练故无训练阶段更新，测试时自适应是否涉及梯度更新未说明，仅称轻量成本精炼。

**关键实验与核心代价：** 在 SymphonyNet 语料需压缩子集的同一划分下，主表自适应保留的 Note-F1 指标上 UOT-IR 0.9120 高于 Vanilla-UOT 0.8593，召回率 0.9129 同为该表最优。在同一自适应设置下，UOT-IR 的 Note-F1 为 0.9120，高于启发式 Greedy 的 0.9113。在模板标准化的结构成本上 UOT-IR 14.7165 低于 Vanilla-UOT 30.2076。在同一模板设置的坏结构混淆率上 UOT-IR 0.3406 低于 Vanilla-UOT 0.7695。代价是分布相似性并未同步占优，自适应分布指标上简化变体 UOT-IR-Core 的 FTED 0.0228、PC-JSD 0.0041、Dur-JSD 0.0142、IOI-JSD 0.0056 均低于完整模型的 0.0230、0.0071、0.0178、0.0078。模板标准化的 Fréchet 轨迹嵌入距离上 UOT-IR 0.0205 高于 KMeans 0.0056。在同一模板设置的音域差异上 UOT-IR 0.0238 高于自身简化变体 UOT-IR-Core 0.0196。研究未安排人工主观听测，仅报告符号层面的保真度与结构兼容指标。

**适用边界与深读导览：** 结论成立依赖超预算输入、统一小节切分与固定预算 K，以及模板给定或可从源内容实例化代表槽的前提，未验证跨语料泛化、实时吞吐与真实演奏可行性。论文未提及音频试听页，所有听感推断只能依据符号指标，不宜外推为听觉偏好。值得深读的线索是配器先验与松弛解码如何共同平衡内容保留与模板兼容，以及分布保真与结构低冲突之间为何出现背离，消融中多个单列反超完整模型的变体是判断权衡的关键。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 101. [无拆分数据时如何用潜在轨迹引导符号旋律配和声](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-188-26bf641507/)

> 英文题目：*[Latent Trace Guidance for Generative Control Without Disentangled Data in Symbolic Melodic Harmonization](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-188-26bf641507/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[生成模型](/audio-research-portal/papers/?concept=method.generative)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_188.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1IMVMZj7N1HL1ezbbJRD28zNswYf2TMGc&export=download)

👥 **作者与机构**

- Maximos Kaliakatsos-Papakostas：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece；Athena RC, Athens, Greece
- Dimos Makris：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece
- Konstantinos-Theodoros Tsamis：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece；Athena RC, Athens, Greece
- Konstantinos Soiledis：Department of Music Technology and Acoustics, Hellenic Mediterranean University, Greece；Athena RC, Athens, Greece
- Vassilis Katsouros：Athena RC, Athens, Greece

📌 **核心摘要**

**问题与瓶颈：** 符号化旋律配和声输入为按四分音符量化的旋律，输出为同一时间网格上的和弦符号序列，两者共享时序且呈一对多关系。现有数据对每条旋律仅提供一种配和声，把潜在多样性坍缩为固定映射，使旋律内容与和声风格在数据层面纠缠。常规条件生成依赖配对监督选择已有行为，而循环一致性与说话人嵌入类解耦依赖同一内容跨风格多次出现的隐式监督，在此难以成立，直接操控表示同样假设目标变化已在训练分布中出现，因而难以实现单映射数据下的跨风格可控配和声。

**核心思路与方法架构：** 与激活转向直接在完整激活空间做加性偏移不同，本文冻结预训练 Transformer 主干，仅经紧凑池化潜在轨迹由可学习的特征线性调制完成全局对齐。轨迹指末层与和声位置对应隐表示的时间平均池化，用于概括一次配和声在旋律上下文中的整体谐波倾向，可取自与当前旋律无关的异源乐曲。以单条样本为例，长度为 L 的旋律被编码为二值钢琴卷帘 PC ∈ {0, 1}L×13，前 12 维为音级、第 13 维标记小节线，和声为词表 12 乘 29 共 348 种的符号序列并以 `<nc>`、`<pad>` 与 `<bar>` 处理缺失与结构。异源轨迹经每层后调制按 H̃(l) = γ(l)(g) ⊙ H(l) + β(l)(g) 做逐通道仿射变换，无引导时旁路而完全恢复预训练行为，单编码器迭代解掩码生成，因果掩码双栈则由编码器读旋律、解码器经交叉注意力自回归生成，训练以外源轨迹仅施加潜在对齐损失、以同源真实配和声同时施加对齐与交叉熵，两类样本同批出现以兼顾可控性与结构正确性。

**关键实验与核心代价：** 跨风格评测在 Nottingham 传统和声与 Jazz 标准曲两域间进行，以 9 项和声、旋律和声对齐与节奏指标相对目标风格均值的归一化偏差均值衡量，越低越接近目标风格，生成均采用核采样 p = 0.9 与温度 0.5。在平均引导下，单编码器 LT-fhl (λ = 0.15) 平均偏差 0.6341 低于未引导参照的 0.8132，也低于全层激活转向的 0.7713，分方向看 Nottingham 导向 Jazz 为 0.8645 低于参照的 1.0361，Jazz 导向 Nottingham 为 0.4038 低于参照的 0.5902。代价上，仅调制基线 LT-l 的 0.8055 与仅对齐变体 LT-f 的 0.8052 均近乎回到未引导水平，f 变体虽在部分对数几率计数上放大目标却伴随序列级质量退化，逐曲实例引导整体弱于平均分布引导。在因果掩码架构下激活转向平均 0.7570 低于 LT-fhl 的 0.8256，控制以冻结主干、仅更新轻量调制投影与紧凑池化向量为代价，替代了激活转向逐层高维转向张量的存储与施加，无引导旁路则零额外开销但仍保留单步解掩码的推理步数。

**适用边界与深读导览：** 结论成立前提是目标风格可由模型自身隐空间的池化轨迹表达，且引导轨迹与待配旋律失配可调和，任意外部模态经适配器映射仅为框架设想而未经验证。未覆盖多风格混合、人声演唱旋律与实时部署约束，两域均为西方调性与爵士和声而存在传统偏置，且评测仅用符号统计指标而无人工听测。深读可沿外源可控性与同源结构锚定如何经 λ 权衡、单编码器与显式交叉注意力双栈为何对同一调制响应不同，以及平均分布引导与单曲实例引导的稳定性差异这条线索核查机制与权衡。

🔗 **开源资源**

- 论文所列链接：<https://github.com/NeuraLLMuse/LatentTraceGuidance.git> → <https://github.com/NeuraLLMuse/LatentTraceGuidance> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 102. [同一唱段多版本谱曲能否恢复文本情感：人类与大语言模型标注的比较](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-206-0c91dc6763/)

> 英文题目：*[Recovering Affective Signals in Baroque Opera: A Comparative Evaluation of Human and LLM Annotation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-206-0c91dc6763/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.6/10 | 技术严谨 7.4/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_206.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1COOezAATKmlHG1tg-rc9Dm_hcoKwv6QY&export=download)

👥 **作者与机构**

- Carlos Vaquero Patricio：Instituto Complutense de Ciencias Musicales
- Álvaro Torrente：Instituto Complutense de Ciencias Musicales, Universidad Complutense de Madrid

📌 **核心摘要**

**问题与瓶颈：** 研究对象是 18 世纪意大利正歌剧中的咏叹调，输入为同一唱词文本的多个不同作曲版本乐谱与唱词文本，输出为该版本的情感类别预测。同一唱词可被数十位作曲家配乐，戏剧语境恒定而音乐实现高度发散，通用心理学情感词表难以刻画巴洛克激情论的风格约定。情感定义本身多达 92 种且缺乏共识，历史曲目又缺少可靠真值，无法判断何种标注真正可从音乐特征中恢复。

**核心思路与方法架构：** 与最接近的 AriEmozione 文本分类基线相比，本文增量在于固定音乐侧预测管线，只系统变换标注来源与标签空间设计，共 19 种条件分属 5 个词表家族。以 Didone abbandonata 中的 Già si desta la tempesta 一段为例，模型收到歌剧名、唱词文本与允许标签编号表，大语言模型在零样本下仅返回含咏叹调编号、唯一标签与置信度的单个 JSON 对象，全程不接触符号音乐特征；同一咏叹调的 MusicXML 乐谱则经 musif 提取核心、和声、旋律、节奏、力度与织体 6 组特征，清洗后为 16,713 维，再按组独立标准化与主成分分析压缩至 187 维。逻辑回归在咏叹调分组的随机划分下训练并预测标签，同一咏叹调的全部版本只出现在训练或测试一侧，从机制上阻断咏叹调身份泄露并分离词表效应与标注者效应。

**关键实验与核心代价：** 在 1,668 个作曲版本与 85 个咏叹调文本、咏叹调分组 80% 训练 / 20% 测试重复 10 次的设置下，技能分数 skill ↑ 以哑基线归一化比较，人工 AriEmozione 1 为 0.045 而同词表的 Gemma 3 重标注达到 0.112，高于人工基线一倍以上；历史动机的笛卡尔词表下 Phi-4 为 0.050，高于同条件下 Gemma 的 0.008，方向相反且后者不显著。人工 Annotator A 为 0.024，Annotator B 为 0.036，均显著但绝对值微弱；全部 19 个条件的轮廓系数均为负值，范围为 -0.017 至 -0.137，表明类别内部离散过大而无法形成紧致簇。主导代价是信号微弱且对离群值敏感，AriEmozione 1 在纳入离群值后从 0.045 变为 0.023，近乎减半，任何方案均未达到可支撑可靠情感检索的水平。

**适用边界与深读导览：** 结论仅在 Metastasio 5 部歌剧、仅 A 段、意大利语原文、每个咏叹调至少 10 个版本且每个标签至少对应 3 个不同咏叹调文本的筛选下成立，未覆盖装饰音、通奏低音实现与速度细节等表演维度，也不涉及序列建模与更大规模模型。本文提供代码与数据链接而无可听演示，可对照核查标注与特征管线。值得深读的线索是同一词表下模型能力与词表设计的交互何时放大可恢复信号，以及分类边界可判别却几何不成簇的发散实现意味着什么。

🔗 **开源资源**

- 论文所列链接：<https://hdl.handle.net/20.500.14352/114164> → <https://docta.ucm.es/handle/20.500.14352/114164> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 103. [弹性节拍下长笛表情时间的软融合对齐与模式分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-279-3c1454159d/)

> 英文题目：*[Soft Late-Fusion Alignment and Pattern-Based Performance Analysis of Early 20th-Century Solo Flute Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-279-3c1454159d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 6.3/10 | 清晰度 6.8/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_279.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=132S-CbH5H8fs9xZcREh1-zXpxjvvH8ZM&export=download)

👥 **作者与机构**

- Patrice Thibaud：Univ. Lille, CNRS, Centrale Lille, UMR 9189 CRIStAL, F-59000 Lille, France
- Louis Bigo：Univ. Bordeaux, CNRS, Bordeaux INP, LaBRI, F-33400 Talence France
- Mathieu Giraud：Univ. Lille, CNRS, Centrale Lille, UMR 9189 CRIStAL, F-59000 Lille, France
- Yann Teytaut：Univ. Lille, CNRS, Centrale Lille, UMR 9189 CRIStAL, F-59000 Lille, France

📌 **核心摘要**

**问题与瓶颈：** 研究对象是早期 20 世纪独奏长笛的非节拍化演奏，输入为同一乐曲的多个录音波形，输出为各演奏中每个音符的起音时刻与可比的 timing 波动。Debussy 的 Syrinx 与 Varèse 的 Density 21.5 缺乏稳定脉冲，依赖局部时值塑形与动机发展，全局速度曲线难以刻画细粒度组织。跨演奏比较需要先桥接符号与声学实现，而单一参考直接对齐易受局部错位与演奏个性影响。起音间时长等细粒度量需要在全部演奏间保持一致，否则后续的模式比较不可信。

**核心思路与方法架构：** 与最接近的 Zalkow 等人硬 late-fusion 基线相比，本文保留以三重传递中值误差度量局部可靠性的做法，把每个起音只选误差最小参考的硬选择改为按可靠度加权的连续平均。管线调用 SyncToolbox，按 22.05 kHz 采样率、1 024 样本分析窗、512 样本跳计算时频表示并做调音校正，提取 12 维音高类别 chroma 与强调起音的 DLNCO 特征，经 L1 归一化与量化后用 Memory-Restricted Multiscale Dynamic Time Warping（MrMsDTW，用于长录音稳健对齐的动态时间规整变体）求帧对应，把 R1 与 R2 的人工起音分别映射为目标估计，再按三重一致性权重融合。全流程免训练，无可学习参数，不做流式因果约束，D 与 TF 直接从融合后起音序列计算以刻画局部上下文依赖。

**关键实验与核心代价：** 在 Syrinx 以 Auer 演奏为评测的同一绝对误差指标下，Soft 平均误差为 35 ms，低于 Hard 与单参考传递；在 Density 21.5 以 Zukerman 演奏为评测、阈值 150 ms 的同一误对齐率指标下，Soft 超过阈值的起音比例为 5.6%，低于全部非 Oracle 策略。在 23 个 Syrinx 演奏的模式分析中，A 的时值组织度 eta-squared（η2，用于度量 occurrence 组织解释方差比例）为 0.65，A11 与 A3 对比的 Cohen's d（d，用于度量两 occurrence 均值对比强度）为 3.72。本文无人工主观听测，也未报告 UTMOS、DNSMOS 等神经代理指标，评价完全基于起音时间误差与时值统计。代价方面，原文未披露训练、推理耗时、显存或 RTF，计算方式为免训练对齐加三重传递，不涉及模型训练成本。

**适用边界与深读导览：** 结论成立依赖人工标注质量、三重误差能近似真实误差、α 取值与所选细胞和乐句划分，混响、弱起音与感知起音时间（PAT，用于说明感知起音可能晚于声学起音）模糊仍可能影响真值。语料限于两首独奏长笛作品 1958 年至 2025 年的 46 个录音，未覆盖其他乐器、重奏或强节拍曲目，也未验证实时部署。录音与标注可在 Dezrann 平台浏览，其中 Syrinx 有 3 个带视频演奏可对照乐句伸缩。深读可核查三重时间一致性如何从对齐诊断量转变为融合权重，以及 D 支撑全局结构而 TF 反映局部分句选择的分离是否在两首美学不同的作品中持续成立。

🔗 **开源资源**

- 论文所列链接：<https://gitlab.com/algomus.fr/early20thsoloflute> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.57745/IZRHFF> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 104. [混合人声与伴奏中谁被生成：从整轨检测到分声部判别](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-327-4a4d8546d8/)

> 英文题目：*[Detection of AI-Generated Stems Within Hybrid Human-AI Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-327-4a4d8546d8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)；[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_327.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Fp0KdCev1EqpgewdlSzheYkPuSMhtIKj&export=download)

👥 **作者与机构**

- François Rigaud：Deezer Research, Paris, France
- Gabriel Meseguer Brocal：Deezer Research, Paris, France
- Benjamin Martin：Deezer Research, Paris, France
- Romain Hennequin：Deezer Research, Paris, France

📌 **核心摘要**

**问题与瓶颈：** 本文研究混合音乐中分轨（stem）级生成检测，分轨指混音中可独立混合的人声与伴奏层，任务是对每条分轨独立二分类判断其为人工录制还是 AI 生成。现有全曲二分类检测器依赖神经解码器中转置卷积引入的棋盘格伪影，在全生成音乐上准确率高，但面对人工与生成分轨线性混合的混合曲目时失效。失效根因在于混合保留了伪影却改变了其相对能量，检测器只能给出整曲分数，无法将分数归因到具体分轨。按目标增益不同，检测器或漏检弱能量生成分轨，或将整曲误标为全生成，而朴素的先分离再检测也因伪影在分离中扩散而不可靠。

**核心思路与方法架构：** 与最接近的先分离再对分离音频做检测的串行基线相比，实质增量是保留混音级局部检测分数而仅用分离估计分轨相对能量，再由轻量分类器融合两者实现并行推断，分离音频本身不再用于检测。沿一条 2 秒混音切片看，系统用局部检测器直接对混音输出生成概率 ft，同时对短时傅里叶变换幅度平方按频带求和得到目标与互补分轨能量并取比值得到 SNR，单位为 dB，两者拼接为 B + 1 维向量后由独立多层感知机估计后验概率，平均全曲切片概率后以大于 0.5 判为生成、否则判为真实，从而将整曲分数按能量条件解耦到分轨。训练更新对象仅为分轨多层感知机，局部混音检测器与 ht-demucs 复用而不重训，推理为离线整曲平均。

**关键实验与核心代价：** 在 MUSDB18-HQ 构建的 3,000 首混合曲目上，全局参考检测器在 FMA 测试集真阳性率（TPR，越高越好 ↑）为 99.79% 且假阳性率（FPR，越低越好 ↓）为 0%，但直接用于 0 dB 混合时被判为全生成的比例在生成人声组为 55.33% 而在生成伴奏组为 98.67%，显示伴奏主导高频伪影的不对称。在 2 秒切片检测中 TPR 为 99.139%，低于 10 秒的 99.733%；FPR 为 0.516%，高于 10 秒的 0.025%，显示缩短带来可测代价。分轨层面在 0 dB 混合 vr + ag 中，朴素基线对真实人声的 FPR 高达 94.7%，而所提并行方法在基于分离估计 SNR 时降至 26.2%，在 Oracle SNR 时进一步降至 9.1%，改善明显但仍有残留。代价是目标增益降低时两项指标均退化，且人声弱能量与高频贡献少导致伴奏更易检，本文未做人工主观听测，仅以检测准确性评价。

**适用边界与深读导览：** 结论仅在双分轨人声加伴奏、线性增益混合加峰值归一化、单编解码器 encodec 以 24 kbps 合成的代理生成条件下成立，未覆盖多分轨、母带处理、真实商用生成器与强后期变换下的部署表现。所用 ht-demucs 曾在同源 MUSDB18-HQ 上训练，SNR 估计可能偏乐观，且低能量分轨在极端分数下后验趋于 0.5 而无法区分全生成与混合，误报仍明显，实际使用需谨慎调参与申诉机制。论文未提供音频试听页，此处不虚构听感。值得深读的是混音分数中等而目标能量偏低时反而最具信息量的反直觉区，以及高频主导如何造成人声与伴奏检测难易分化。

🔗 **开源资源**

- 论文所列链接：<https://github.com/deezer/ismir26-hybrid-human-ai-music-detection> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 105. [从音符叠加到声部独立：复调感知基准与评价指标初探](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-351-857a9a5705/)

> 英文题目：*[A First Benchmark and Metric for Evaluating Polyphony in Symbolic Music using Voice Independence](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-351-857a9a5705/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 6.4/10 | 清晰度 6.8/10 | 影响力 5.8/10 | 开源 3.0/10 | 可复现 6.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_351.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1_oVefG_MiXo_Gh75T8n1Gf_t5J8dp2Ui&export=download)

👥 **作者与机构**

- Eleanor Row：Queen Mary University of London, Centre for Digital Music
- György Fazekas：Queen Mary University of London, Centre for Digital Music

📌 **核心摘要**

**问题与瓶颈：** 符号音乐复调评价的输入是已按声部分轨的符号乐谱，输出是对织体复调程度的分数或排序。主流工具仍以垂直密度计数为代表，例如平均每一发声时间步的活动音高数，以及含多于 1 个活动音高的时步占比，这类统计把同时发声等同于复调。同一 4 声部编制既可以是和弦式齐奏的同质织体，也可以是旋律与节奏各自独立的对位织体，密度指标无法区分二者，导致生成评价与数据集描述可能只反映音符多少而非声部关系。另一瓶颈是缺少可复用的人判基准，难以检验客观指标是否贴近识谱听者的感知。

**核心思路与方法架构：** 与最接近的密度与重叠基线相比，本文保留多声部同时比较框架，增量是将复调操作化为声部间时间形状的低相似度，并以全织体和声变化作为次要补充。为此提出用于量化声部独立性的复调声部独立性指数（Polyphonic Voice Independence Index，PVII）。沿一条 8–14 秒的 4 声部 MIDI 摘录看，处理先将其量化到十六分音符网格并把同轨同时起音按平均音高折叠，分别提取相继音高差构成的旋律轮廓、相继起音间隔构成的节奏轮廓与起音位置集合，重采样至长度 64 并做 z 归一化后，在无序声部对间计算加权相似度 \(sim(v_i,v_j)=\alpha s_{mel}+\beta s_{rhy}+\gamma s_{on}\)，其中旋律与节奏用绝对 Pearson 相关加滞后搜索，起音用 Jaccard 重叠，权重取 \((0.55,0.30,0.15)\)，再对全部声部对取平均相异度得到核心分。最终分以性能感知变体为主并加权和声变化项 \(PVII_{final}=\lambda_p P_{aware}+\lambda_c C_{var}\) 且 \(\lambda_p+\lambda_c=1\)，取 \(0.8\) 与 \(0.2\)，全曲离线打分，无训练与参数更新，权重在基准评价前启发式固定。

**关键实验与核心代价：** 在包含 15 个摘录的 PolyRED 基准上，以 25 名识谱参与者的成对胜率为参照，用 Spearman 相关系数 ρ（越高越好 ↑）比较排序一致性，PVII-final 在现代四重奏子集为 1.00，在古典四重奏子集为 1.00，在众赞歌子集为 0.90，宏平均为 0.97，高于 MusPy polyphony 在现代四重奏的 -0.40 与在古典四重奏的 -0.60，且众赞歌上 MusPy polyphony rate 因全部摘录取相同值而无法定义相关。在同一基准上，PVII-core 的宏平均为 0.93，低于 PVII-final 的 0.97，而在现代与众赞歌子集二者分别以 1.00 与 0.90 并列。消融显示仅旋律、仅节奏与仅起音变体的宏平均分别为 0.77、0.73 与 0.73，均低于最终分的 0.97，有符号 Pearson 降至 0.80，去除滞后搜索使众赞歌从 0.90 变为 0.80，性能感知变体已与最终分持平于 0.97。代价是每域仅 5 个摘录使 ρ 极敏感，单个相邻交换即可得到 0.90，精确排列单侧概率为现代 0.008、众赞歌 0.042 与古典 0.008，作者因此不做统计优越断言，评价的是相对排序一致性而非绝对分校准。

**适用边界与深读导览：** 结论仅在短时 4 声部、以单音为主、统一钢琴音色且无表情演奏的乐谱感知条件下成立，未覆盖长曲、非单音声部、更多声部、表情演奏 MIDI 与更广风格，部分贝多芬摘录含偶发双音而非严格单音。试次页面顺序固定，组内摘录顺序随机一次后对所有参与者保持不变，顺序效应无法分离，ChordVar 项未获独立验证。PolyRED 拟放 Zenodo、PVII 代码拟放指定站点，站点承诺不晚于 2026 年 11 月 8 日，当前输入中尚不可核验。值得深读的是核查性能感知时序容差是否为对齐增益的主因，而和声变化项在现有 4 声部基准上是否多余，以及小样本排序对权重选择的敏感度。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 106. [音乐编辑留住了什么：多面语境保持测评 MuseCPEval 解读](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-357-202971f374/)

> 英文题目：*[Evaluating Music Context Preservation: A Multi-Facet Framework for Music Editing Systems](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-357-202971f374/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.7/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_357.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1yJLLFoLBqIT3n95OQYZvBAjqmjbz4Os5&export=download)

👥 **作者与机构**

- Yash Vishe：University of California, San Diego
- Eric Xue：University of California, San Diego
- Xunyi Jiang：University of California, San Diego
- Zachary Novack：University of California, San Diego
- Junda Wu：University of California, San Diego
- Julian McAuley：University of California, San Diego
- Xin Xu：University of California, San Diego

📌 **核心摘要**

**问题与瓶颈：** 音乐编辑的输入为原始音乐音频 x 与用户编辑指令，输出为目标属性被修改而其余上下文应保持的编辑后音乐 x′，保持非目标属性的能力被定义为音乐上下文保持（Music Context Preservation，简称 MuseCP），用于衡量和声、节奏、结构等乐理要素在编辑后是否存续。现有主流路线多只报告生成质量总分或仅覆盖单个侧面，如 ZETA 仅评结构、Audio Prompt Adapter 仅评和声、SteerMusic 仅评旋律，AUDIT 与 Instruct-MusicGen 甚至缺失 MuseCP 评测。根本困难在于不同乐理侧面变化尺度与时间粒度各异，单一总分无法定位是调性漂移、拍点错位、段落重组还是动机丢失，且变速时的八度误判与转调时的调性等价等感知因素易使朴素比较失效。若无分侧面、细粒度的专用量尺，编辑系统的优劣诊断与可靠改进便缺乏依据。

**核心思路与方法架构：** 与仅用单个和声或结构指标的已有做法相比，增量在于把常需保持的属性重组为和声、节奏与节拍、结构、旋律与动机 4 类，并为每类定制细粒度指标，共 10 项指标构成可复用的 MuseCPEval 评测框架，框架本身不训练生成模型，仅对成对音频做离线比较。沿单条样本看，输入音乐 x 与指令如 change pop to jazz 经任意编辑系统得到 x′ 后，框架并行计算四组相似性，和声侧用调性关系、全局色度分布与时序色度动态刻画调与和弦色彩，节奏与节拍侧用折叠 tempo 差、拍点 F 值与拍相信息增益刻画速度与拍位，结构侧用段落配对 F 值与调整兰德指数刻画分段划分，旋律与动机侧用轮廓动态规整相似度与 3 元动机召回刻画音高走向与短动机存续。色度矩阵经恒 Q 变换（Constant-Q Transform，简称 CQT）得到 T × 12 帧表示并在时间上平均或动态规整，拍点容差为 ± 70 ms 且原文未说明恰好等于边界时的计入规则，信息增益直方图取 K = 41 个区间，结构分段经 msaf 提取后按时间点配对计分，动机则先化为音程序列的相邻音程再统计长度为 3 的子序列交集，原文未说明统一采样率与帧率。各指标均给出 x 与 x′ 之间的保持度，其中色度相似度与拍点 F 值等越高越好，五度圈距离与折叠 tempo 差越低越好，从而直击单分评价无法定位失效侧面的根因。

**关键实验与核心代价：** 在 50 个选自 Lakh 数据集的高音乐性 MIDI 样本转音频后的客观验证中，8 种已知效应编辑显示指标响应符合预期，变速 + 50% 使节奏侧折叠 tempo 差为 26.10 ± 12.96，高于转调 + 7 个半音时的 1.26 ± 8.79。同一变速下拍点 F 值为 0.24 ± 0.08，低于转调时的 0.90 ± 0.19。同一变速下信息增益（Information Gain，简称 IG）为 0.19 ± 0.11，低于转调时的 0.76 ± 0.19。同一转调编辑使和声侧五度圈距离（Circle-of-fifths Distance，简称 CoF）为 0.18 ± 0.09，接近预期约 0.167，而色度相似度为 0.94 ± 0.05，低于未转调时接近 1 的水平。人体部分采用每侧面 4 组原音频对双编辑版本的成对远近判断计算一致率，Metric–Gold 一致率在和声为 93.2%，在节奏与节拍为 100.0%。同一人体部分 Metric–Human 一致率在旋律与动机仅为 45.5%，低于其余侧面的 65.9% 至 100.0%，提示旋律感知更主观。最显著代价是结构侧对频谱变化敏感，非结构编辑下结构配对 F 值与调整兰德指数（Adjusted Rand Index，简称 ARI）仍低于 1，如转调 + 7 个半音时分别为 0.67 ± 0.14 与 0.30 ± 0.29，作者将其定为相对指示而非绝对保持度，计算代价仅为基于 librosa、mir_eval 与 msaf 的特征提取与比对，原文未披露训练、推理时延或显存占用。

**适用边界与深读导览：** 结论成立前提是成对可比的原音频与编辑音频均可完整获取并离线计算，未覆盖流式编辑、实时交互或长时结构漂移下的部署表现，4 个案例系统的样本、指令与任务各不相同故不可直接排名。在线演示页可对照试听编辑前后差异，但本文分析不依赖听感断言。建议深读时紧扣同一编辑是否只动目标侧面而其余侧面保持的分离证据，以及结构指标偏低究竟源于真实重组还是频谱敏感带来的测量偏差。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Yashvishe13/MuseCPEval> — 链接可访问（HTTP 200）

- 论文所列链接：<https://musecpeval-demo.netlify.app/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 107. [同一首巴赫为何听感不同，只用演奏信息预测情感偏移](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-413-4ce844d1f5/)

> 英文题目：*[Learning to Predict Performance-induced Emotion Differences in Classical Piano Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-413-4ce844d1f5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_413.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1lxhvMJWO0UqDdGxj7v2RpfBI7VStMDII&export=download)

👥 **作者与机构**

- Joann Ching：Institute of Computational Perception, Johannes Kepler University Linz, Austria
- Gerhard Widmer：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文研究古典独奏钢琴演奏中仅由演奏解释差异引起的感知情感变化，输入为巴赫《平均律键盘曲集》第一卷的商业录音，输出为刻画情感正负与激动程度的二维位置，即效价 (valence) 与唤醒度 (arousal)。现有音乐情感识别 (Music Emotion Recognition, MER) 多不区分情感来源，直接从音频或通用特征预测绝对情感，易依赖调式、调性、整体速度与响度等乐谱主导线索。同一首作品在不同演奏下可传达差异明显的情感色彩，而时间、力度与分句等细微演奏策略正是关键变量。瓶颈在于作曲特征往往压倒演奏差异，若不隔离乐谱信息，模型难以学到可归因于演奏的情感偏移。

**核心思路与方法架构：** 与预测绝对效价-唤醒度值的基线相比，本文实质增量是只用演奏特征并改为预测相对乐谱状态的偏移量，保留最终可比的绝对坐标输出。沿同一条演奏样本看，8 小节音频先经预训练钢琴转录模型得到符号 (MIDI) 表示，再经 Partitura 工具算出逐音符的演奏编码器 (performance codec) 序列，包含反映局部速度的节拍周期 (beat period)、作为力度代理的归一化 MIDI 速度 (velocity)、反映时值相对变化的发音比率 (articulation ratio) 与包含和弦分散等的时间偏差 (timing) 四类，踏板维度被排除。长度不一的序列经循环填充至 314 个音符，每类 314 维块各自经独立线性投影学到 16 维嵌入，拼接后经共享全连接层与 ReLU (修正线性单元) 融合，再由两个独立线性头分别输出效价偏移与唤醒度偏移。乐谱状态 (score-state, μscore) 指该曲所有标注的形心，用作分曲参考点，预测绝对位置为参考点加偏移。转录侧原文仅称经预训练模型获取 MIDI，未提及微调，故视为推理阶段固定使用，上述投影与融合层参与训练，整体为离线整段处理，论文未主张流式或实时约束。

**关键实验与核心代价：** 在 CP-WTC 数据集按演奏者划分的穷举交叉验证下，用均方误差 (Mean Squared Error, MSE) ↓ 衡量绝对位置误差时，Delta-VA 模型数值为 0.014，低于 Rank-based 模型的 0.072。用决定系数 (R2) ↑ 衡量拟合优度时，Delta-VA 模型数值为 0.786，高于 Rank-based 模型的 0.726。跳出训练目标改用演奏两两比较视角时，模型平均角度误差为 8.374° ± 10.552，接近 0° 表示方向基本保真，而平均幅度比为 0.478 ± 0.184，低于最优值 1.0，表明方向一致但幅度压缩。作为对照，在相对乐谱状态的训练目标视角下平均角度误差为 88.28°，说明固定参考系掩盖了关系保持能力。消融上，直接预测绝对值的线性、kNN 与多层感知机均低拟合，转向相对偏移预测后才跃升，证实演奏特征难定绝对位置但可刻画差异。原文未报告 GPU/CPU、参数量、显存、延迟、吞吐或 RTF，实际计算为冻结预训练转录模型离线推理得 MIDI 后计算编码并填充至 314 个音符再训练投影融合层，以 6 取 4 的 30 折验证泛化，转录选型另在 ASAP 上以 0.01 白噪声与 2 秒混响扰动对比 4 种模型，幅度压缩与固定参考系下的大角度误差即为主要代价。

**适用边界与深读导览：** 结论成立前提是古典独奏钢琴、同一曲目的多演奏比较、8 小节片段与商业录音经 Transkun 转录的链路，未覆盖其他乐器、体裁、长结构乐章或现场声学条件。幅度压缩意味着推荐场景中方向性查询可被支持，但强度排序与阈值决策不可直接采用预测幅度。深读时可沿仅用演奏特征能否真正剔除乐谱信息，以及为何固定参考下角度误差大而两两比较下方向准这两条线索，核对特征方差与相似性证据及几何指标的定义切换。

🔗 **开源资源**

- 论文所列链接：<https://doi.org/10.5281/zenodo.21693024> → <https://zenodo.org/records/21693024> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 108. [帧级盘索里调式分类：互补表示如何分离音阶与表演风格](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-485-d1ef83078d/)

> 英文题目：*[Frame-Level Pansori Mode Classification with Complementary Audio Representations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-485-d1ef83078d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)
- **科学主题**：[音乐信息检索](/audio-research-portal/papers/?concept=scientific_topic.music-information)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_485.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1u8dYL7e2jQVh_Ranqq0d7VKwm1NJ6_Xf&export=download)

👥 **作者与机构**

- Sangheon Park：School of Music, Georgia Institute of Technology, USA
- Seonguk Ju：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Suin Chung：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Danbinaerin Han：Department of Culture Technology, KAIST, South Korea
- Dasaem Jeong：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea

📌 **核心摘要**

**问题与瓶颈：** 盘索里是由单人声叙事加单面鼓伴奏构成的韩国传统说唱艺术，其调式 (jo) 由音阶集合、微分音装饰 (sigimsae) 与人声质感共同决定，而非固定音阶。输入为连续演唱录音，输出为每帧四类标签，类别含 Gyemyeonjo、Ujo、Aniri 与 Changjo，且同一叙事段落 (daemok) 内可多次切换。西方五线谱与 MIDI 钢琴卷帘只保留离散音高，丢弃颤音 (yoseong) 与折音 (kkeokneun-eum) 等连续轨迹，无法表达以连续装饰为本质的 Gyemyeonjo。梅尔频谱虽保留音色与能量包络却模糊音阶骨架，单一表示无法同时刻画音阶理论轴与表演风格轴。

**核心思路与方法架构：** 与单一梅尔频谱基线相比，实质增量在于并行保留四种互补表示并在帧级概率层做理论动机晚期融合，保留各编码器而只在融合处交互。沿一条 30 秒录音样本看，16 kHz 波形经 Demucs 分离人声后一路算 128 频带梅尔频谱送入 3 层二维卷积加 1 层双向 GRU，另一路同一人声经歌声转录量化为 10 fps、128 音高格的二值 MIDI 卷帘后送入 4 层二维卷积加 2 层双向 GRU。第三路用 PESTO 估计基频并经 5 帧中值平滑，构成相对音高加置信度双通道送入 3 层一维卷积加 3 层双向 GRU，第四路将 24 kHz 波形送入 95M 参数的 CultureMERT 得 75 fps、768 维嵌入，只微调第 8 层 Transformer 编码器加 768 到 512 到 4 的两层 MLP 头，其余卷积前端与编码器层冻结。四路原生帧率对齐到公共网格后取 softmax 概率逐帧均匀平均再取 argmax 得到帧标签，训练与推理均在固定 30 秒切段上逐帧打分，使用双向 GRU，需未来上下文，原文未说明流式或实时部署。Mel 对应整体表演轴，MIDI 对应音阶理论轴，PESTO 对应微观音高轴，融合只平均概率而不做嵌入检索。

**关键实验与核心代价：** 在 18 首共享测试集的 Daemok-Shared 划分上，以 masked macro-F1 (↑) 比较，Mel-Original 为 0.871，Mel-Sep 为 0.821，前者高于后者。在同一划分上以 Changjo 帧 F1 (↑) 比较，Mel-Original 为 0.831，Mel-Sep 为 0.632，前者高于后者，而 Ujo、Gyemyeonjo 与 Aniri 两者差异在正负 0.006 以内。在同一划分上以 masked macro-F1 (↑) 比较，理论融合集成 (Mel-Sep 加 MIDI 加 PESTO) 为 0.862，最佳单分量 Mel-Sep 为 0.821，前者高于后者。在 Work-level 划分上以 masked macro-F1 (↑) 比较，集成为 0.748，Mel-Sep 为 0.762，前者低于后者。在 Work-level 划分上以 Changjo 帧 F1 (↑) 比较，集成为 0.428，Mel-Sep 为 0.504，前者低于后者。全表 Aniri 帧 F1 区间为 0.805 到 0.975，为最易类别，定量指标均为帧 F1 而无人工主观 MOS 与 UTMOS/DNSMOS 等代理听感打分，定性部分为受过盘索里训练的合著者听辨。代价方面，所有模型在单张 NVIDIA GeForce RTX 4090 上训练 10000 次迭代，原文未披露 RTF 与推理时延。

**适用边界与深读导览：** 结论成立前提是 46 小时 02 分、396 首的五大 batang 语料，且 Pyeongjo、Seollongje 与 Gyeongdeureum 已按音乐学惯例并入 Ujo，Changjo 仅占 1.8% 标注帧，masked macro-F1 对四类等权平均故小类主导总体落差。模型未覆盖实时流式部署与自动标注后的人机一致性检验，对现代创制盘索里仅在 3 首作品上对照，其中 2 首有已发表谱面分析可对齐。深读时可沿同一乐句追踪 Mel、MIDI 与 F0 何时一致、何时分歧，观察音阶骨架、装饰轨迹与音色能量如何把 Ujo 与 Gyemyeonjo 推向相反判断。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 109. [真实广播中的合成音乐检测为何仍然困难](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-539-cc2d222b73/)

> 英文题目：*[Assessing AI-Generated Music Detection in Real-World Broadcast Monitoring](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-539-cc2d222b73/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_539.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1fLsBSInprjMPnIDcZrEQK7As_xH4mFzO&export=download)

👥 **作者与机构**

- David López-Ayala：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Fernando Garcia de la Cruz：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Pablo Zinemanas：BMAT Licensing S.L., Barcelona, Spain
- Emilio Molina：BMAT Licensing S.L., Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

📌 **核心摘要**

**问题与瓶颈：** 待判对象是电视广播中的音乐片段，需判断其中音乐由生成模型合成还是由人类创作，输入为 5 s 至 60 s 的单声道广播音频，输出为 AI 生成概率及二分类标签。广播中的音乐常变短并退居背景，与占主导的语音和音效混合，再经 8 kHz 采样与 AAC-LC 低码率压缩，生成器在解码阶段留下的可检测痕迹易被掩蔽或削弱。现有检测器在孤立高保真前景音乐上接近满分，但在合成广播混合上已大幅退化，而真实电视内容的音效、转场、混音策略与传输约束更复杂，此前评估多依赖合成混合，未能度量真实域差距。

**核心思路与方法架构：** 与最接近基线相比，本文固定卷积神经网络容量不变，仅改变训练域，以干净前景音乐训练的 CNN Clean 对照以广播混合数据训练的 CNN Broadcast，从而隔离训练分布的影响。方法沿单条广播片段串行处理，先将音频转为单声道并重采样至 8 kHz，再经窗长 2048 与跳长 1024 的短时傅里叶变换求功率谱，映射至 20 Hz 至 4 kHz 的 128 个梅尔频带并转对数分贝表示，以全局均值 -4.0 与标准差 3.0 标准化后切分为 5 s 窗输入网络。网络为用于判别 AI 痕迹的卷积神经网络 (convolutional neural network, CNN)，含 6 层卷积且滤波器数依次为 16、32、64、128、256 与 512，核尺寸为 3，后接平均池化与 2 层全连接并输出 AI 生成概率，训练与推理均为离线整段处理。广播训练侧保留同源音乐并混入语音，按 70% 混合与 30% 干净配比并在 -30 dB 至 +30 dB 随机信噪比下混音，再以单声道 8 kHz 与 40 kbps 编码后送入同一预处理，以此让模型在掩蔽下学习残留痕迹。

**关键实验与核心代价：** 在由 476 对风格匹配的人类-AI 干净配对构成的干净前景音乐 (clean foreground music, CFM) 上，CNN Clean 与 CNN Broadcast 的 F1 分数 (F1-score，精确率与召回率的调和平均，越高越好 ↑) 均为 0.992，两者持平，ROC 分别为 0.998 和 0.996，同样接近满分，说明低质训练学到的痕迹在高质量前景音乐中仍可检出。在由同一批源材料经受控混音生成的 3,294 条共 54.9 小时合成广播 AI-OpenBMAT 构成的合成电视广播 (synthetic TV broadcast, STB) 上，F1 从 CNN Clean 的 0.342 提升至 CNN Broadcast 的 0.661，ROC 从 0.909 提升至 0.926，后者高于前者，说明广播混合训练缓解了掩蔽。在由 40 小时真实电视录制 BAMM 构成的真实电视广播 (real TV broadcast, RTB) 上，F1 从 CNN Clean 的 0.186 提升至 CNN Broadcast 的 0.472，ROC 从 0.707 提升至 0.775，后者高于前者，但较 STB 进一步大幅回落。RTB 内前景音乐 AUC 从 CNN Clean 的 0.782 提升至 CNN Broadcast 的 0.858，背景音乐 AUC 从 0.667 提升至 0.745，组内前景均高于背景，说明掩蔽仍是主因且音质退化与真实混音带来额外代价。

**适用边界与深读导览：** 结论成立前提是目标生成器为 Suno v3.5、检测器为固定容量的 6 层 CNN、音频为 8 kHz 采样与 40 kbps 级低码率条件，且片段时长为 5 s 至 60 s，未覆盖其他商用生成器、高保真广播链路与跨架构检测器的泛化。STB 至 RTB 的比较同时改变了混合真实性与采样率和码率，不能单归因于某一项。深读时可围绕参考曲目筛选的零误报校准是否引入选择偏置、广播混合训练保留了多少可检测痕迹，以及真实录制中的音效与混音策略如何进一步抹除这些痕迹来核查性能权衡。

🔗 **开源资源**

- 论文所列链接：<https://github.com/DaveLoay/BAMM-dataset.git> → <https://github.com/DaveLoay/BAMM-dataset> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 110. [合成鼓数据为何难用到真实录音与三处改进的效果](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-112-2270180172/)

> 英文题目：*[Analyzing and Reducing the Synthetic-to-Real Transfer Gap in Music Information Retrieval: The Task of Automatic Drum Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-112-2270180172/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_112.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1EnTxF4JTB_vi--y2vXAPIcMW2aGl0Koc&export=download)

👥 **作者与机构**

- Mickaël Zehren：Umeå University
- Marco Alunno：Universidad EAFIT
- Paolo Bientinesi：Umeå University

📌 **核心摘要**

**问题与瓶颈：** 自动鼓转录指从音乐音频中判断鼓乐器种类与击打时刻，含鼓与旋律乐器的混合因旋律遮蔽而更难。监督深度学习能分离混合音频，但受限于真实标注数据量小、含错且难共享。合成数据经虚拟乐器渲染可大量生成，却出现合成到真实迁移差距，即合成训练模型在真实曲目上泛化差。分布对比显示离线手写标注的速度与击打间隔被量化到固定值，缺失快速细分并缺乏人演散布，这是可疑根因之一。

**核心思路与方法架构：** 本文保留 MIDI 到音频的合成链路，增量是人演 MIDI 环、伴奏声部与数百种预设三处。以含鼓、钢琴、贝斯与吉他的曲目为例，职业乐手在电子乐器上演奏的短 MIDI 环按风格、速度、长度、流派、拍号与调性拼成段落，新段落以同风格领头环起头再叠加。接着为每件乐器分配一个合成器默认预设，ADTOS 共用 512 个鼓预设与 458 个非鼓预设生成 10,250 条 MIDI，总时长为 500 h，独立乐器文件经 Essentia 库中 EBU R128 算法响度归一化后混成单文件。训练时随机截取 4 s 片段转为对数幅度、对数频率频谱图，分辨率为 100 Hz、每八度 12 个频带、范围 20 Hz 至 20 kHz，送入卷积编码器加循环或自注意力解码器。训练目标为二元交叉熵损失越低越好，推理经峰值拾取离散为击打点再以距真值 50 ms 内判对的 F 值评价。

**关键实验与核心代价：** 在表 1 同一统计口径下以合成基线 SLAKH 为最强可比基线，原文指标 Drum presets 上 ADTOS 为 512 个，高于 SLAKH 的 8 个，原文指标 Other presets 上 ADTOS 为 458 个，高于 SLAKH 的 179 个，方向均为数量越多音色多样性越高。在同一鼓转录任务、同一真实混合测试集、同一 5 类词汇与同一二元交叉熵损失下，训练于 SLAKH 的测试损失下界最高，训练于 ADTOS 的居中，训练于真实 ADTOF-YT 的最低，方向为损失越低越好。同一消融内，人演 MIDI 比量化模拟离线标注的验证损失更高但测试损失更低。鼓加钢琴比纯鼓降低测试损失而验证损失上升，加至 3 声部与 4 声部时测试曲线重叠无增益。代价是数据复杂度越高验证损失越高，且测试损失均提前平稳，追加同分布数据难再转化。

**适用边界与深读导览：** 结论成立前提是 ADTOF-YT 的 5 类词汇、ADTOF-RGW、ENST、MDB 与 RBMA 组成的真实混合测试集与 0.2M 至 16M 参数范围内的 5 种模型，未覆盖含人声与效果器的复杂真实曲目、多于四声部的真实配器及合成加真实混合训练。作者推测经改进的合成数据几乎与真实音频等效，原文明确为推测而非实测，因 ADTOS 仍介于 SLAKH 与真实数据之间。值得深读的是复杂度提升推高验证损失却压低测试下界的背离，以及多样性不足导致提前平稳的机制，可对照验证与测试曲线的走向核查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 111. [流派捷径还是审美感知：音乐评价中的流行偏置与均衡学习](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-240-51e11b0a66/)

> 英文题目：*[Genre Bias or Aesthetic Perception? Identifying and Mitigating Shortcut Learning in Music Evaluation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-240-51e11b0a66/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[正则化](/audio-research-portal/papers/?concept=method.regularization)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 6.5/10 | 清晰度 5.2/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_240.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1O2b5cb28-N1onAPY0BeodXGeKSAxst63&export=download)

👥 **作者与机构**

- Yizhou Zhang：Graduate School of Informatics, Kyoto University, Japan
- Wangjin Zhou：Graduate School of Informatics, Kyoto University, Japan
- Yi Zhao：WXG, Tencent, China
- Wei Tan：WXG, Tencent, China
- Keisuke Imoto：Graduate School of Informatics, Kyoto University, Japan
- Zhi Gong：WXG, Tencent, China

📌 **核心摘要**

**问题与瓶颈：** 音乐美学评分 (music aesthetics scoring，指为音频给出感知质量分数) 以音乐音频波形为输入，输出质量分数，用于数据集筛选、生成模型评测与生成系统奖励建模。主流路线在人类标注分数上训练深度神经网络，以均方误差拟合主观判断。论文指出该路线存在流派诱导的快捷学习 (shortcut learning，指模型依赖与质量无因果关系的表层相关快速降低训练损失)：SongEval 训练集流派极不均衡且标注随流派偏移，使流派身份成为分数的强预测线索。模型于是把流行度相关的制作风格当作质量代理，导致跨流派比较偏离人类偏好，并可能在奖励反馈中强化单一风格而损害多样性。

**核心思路与方法架构：** 与标准均方误差经验风险最小化基线相比，实质增量是在回归损失上叠加样本级聚焦加权与组级性能均衡正则，保留原评分回归目标而不引入新网络分支。沿一条全长音乐样本看，模型输出多维美学向量预测值，单样本误差定义为预测与真值差平方的维度平均，聚焦项以误差幂次放大难样本梯度，组级项以可微性能代理的批次均值与指数滑动平均维护全局与各流派历史性能，偏离越大权重越大并约束组性能向全局对齐。前 5 个轮次对组正则系数从 0 线性热身至目标值，之后保持恒定，以稳定批量为 1 时的组统计。两项联合使优化资源从易学的流行模式向难例与弱势流派再分配，直击捷径主导梯度的根因。

**关键实验与核心代价：** 在成对偏好对齐准确率 (pairwise accuracy，越高越好 ↑) 上，本文方法相对基线在 CMI-Pref 总体上从 0.687 提高到 0.715，在更含噪的 CMI-Pref-Pseudo 总体上从 0.549 提高到 0.566。细分上，同流派内 CMI-Pref 从 0.669 提高到 0.703，跨流派从 0.713 提高到 0.735，Pseudo 上同流派从 0.563 提高到 0.579、跨流派从 0.527 提高到 0.545。与流行方向的耦合以 Spearman 等级相关 (SRCC，值越高表示越耦合，此处降低为好) 衡量，在 M6 上从 0.88 降到 0.68，在 MTG-Jamendo 上从 0.81 降到 0.62。消融显示仅聚焦项在 CMI-Pref 总体上达到 0.699，仅组正则项达到 0.705，均低于完整目标的 0.715，表明两项互补。评测使用人类标注与伪标注偏好对，未使用人工主观 MOS 听测，也未报告 UTMOS 或 DNSMOS 等神经代理指标。代价是组正则系数高达 1 × 10^6 且需 5 轮热身，对小批量统计稳定性依赖大，论文未披露推理时延或显存开销。

**适用边界与深读导览：** 结论依赖 SongEval 训练分布与 CMI 偏好对的流派标注质量，Qwen3-Omni 代理标注与均衡子集仅近似控制制作质量差异，未覆盖响度或配器等其他潜在捷径。作者承认更均衡可靠的数据仍是根本，且方法未在实时或端侧部署下验证。深读时可紧扣优化动态同步是否真正带来跨流派人类一致性，还是仅靠重加权拟合了特定偏好对，并对照跨流派对照表前后两版真值是否对齐来判断增益的可比性，同时对照图 2 分布与正文低于 2.5 表述的不一致。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 112. [用自己的声音学唱歌：生成式人工智能辅助声乐指导的可行性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-26-73f4cc69c8/)

> 英文题目：*[Learning to Sing with Your Own Voice: Designing and Evaluating Generative AI-Assisted Vocal Coaching](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-26-73f4cc69c8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [歌唱技能与音准质量评估](/audio-research-portal/papers/?concept=task.singing-skill-evaluation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **应用**：[教育](/audio-research-portal/papers/?concept=application.education)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.1/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_26.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1SCs2-vG4yUiwYobgGE3qBVHJ_8tVK8N-&export=download)

👥 **作者与机构**

- Tianyu Gao：School of Computing, National University of Singapore, Singapore；School of Computer Science, Carnegie Mellon University, Pittsburgh, United States
- Shuqi Dai：School of Computer Science, Carnegie Mellon University, Pittsburgh, United States
- Roger B. Dannenberg：School of Computer Science, Carnegie Mellon University, Pittsburgh, United States
- Zhiyong Huang：School of Computing, National University of Singapore, Singapore
- Jin Song Dong：School of Computing, National University of Singapore, Singapore
- Jocelyn Dueck：School of Music, Carnegie Mellon University, Pittsburgh, United States

📌 **核心摘要**

**问题与瓶颈：** 传统声乐辅导以示范为中心，教练先唱出目标音色、乐句、力度与表情，学生听后模仿，再经诊断与再示范循环改进。对歌唱而言，发声器官藏于体内，学生主要靠听觉与体感学习，无法像器乐那样直接观察动作。根本困难是音色失配，当教练与学生在音色、音域或演唱习惯上不同，学生须先把示范在心里转译到自己的声音上再模仿，这会削弱示范价值，甚至诱发自身发不出的声音与低效习惯。音乐信息检索 (music information retrieval, MIR) 中已有课后诊断、音高可视化与发音对齐等工具，但均未提供与学生自身声音对齐、可直接模仿的个性化示范。

**核心思路与方法架构：** 与最接近的传统一对一辅导相比，实质增量是把示范角色整体移交给学生自身声音的生成式 AI (generative AI, GenAI) 示范，保留人类教练的口头诊断与诠释引导。示范准备采用两条并行管线，歌唱声音合成 (singing voice synthesis, SVS) 管线把 ExpressiveSinger 用学生长歌唱采样微调到该生音色，再按乐谱生成可调风格与可选移调的多个候选；歌唱声音转换 (singing voice conversion, SVC) 管线用 Everyone-Can-Sing 把高质量参考演唱以该生短语音或歌唱采样为零样本目标转成其声音，不同参考自带不同乐句与力度处理。教练课前试听两路候选，为每生选定 1 版并预载到课堂系统，课中先全曲跟唱对齐音高、节奏与咬字，再对难点小节做乐句级重播跟唱，最后做 3 遍分别侧重准确、稳定与表现的跟唱。全程示范仅来自该 AI 示范，教练不亲自开声示范，同教练、同房间、同钢琴伴奏与同等 30 分钟辅导时长保证可比。

**关键实验与核心代价：** 22 名学生在同一教练与录音条件下按 11 名对 11 名分组，5 名盲评专家对课前课后录音计音高、节奏与咬字错误并以乐谱总音符数归一化，评分者一致性为 ICC(2,k) = 0.95 与 ICC(2,1) = 0.79。以平均错误率为指标，人类教练基线从 0.305 降至 0.131，GenAI 组从 0.389 降至 0.192，前者降幅为 -0.174 而后者降幅为 -0.197，两组降幅均显著且效应量大，组间改进量无显著差异。知觉层面，总体质量两组均为 11 人中有 10 人判课后更优，准确度人类组为 11 人中有 10 人而 GenAI 组为 11 人中有 11 人，Fisher 精确检验四维均无组间差异，均为人工盲评与问卷，未使用 UTMOS/DNSMOS 等神经代理指标，知觉判断为专家 A/B 多数票而非 MOS 量表。代价侧，课中愉悦度人类组平均 5.00 高于 GenAI 组平均 4.36，课中投入度 4.91 高于 4.36，而学生与克隆声音的情感联结仅平均 2.64，伴有削波、辅音失真与音高漂移及单一诠释压平个人风格的抱怨。

**适用边界与深读导览：** 结论仅限单次 1 小时课的即时、曲目内改进，熟悉与练习效应与辅导效应交织，未验证多课时保持与新曲目泛化。证据来自 1 名教练、1 所大学 22 名学生与《Vaga luna》《Memory》两首古典风格曲目，音色与表现力仅经主观判断，未设细粒度客观度量，且结果随 SVS/SVC 模型与风格变化，克隆声音作为生物特征数据的知情同意与本地处理要求也限制直接推广。深读应紧盯示范保真度不完美时为何仍能带来可比增益，以及诠释自由度、颗粒度自适应与诊断反馈闭环如何决定不同基础学生的真实获益。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 113. [人工耳蜗聆听下的音乐情感：人类感知与基础模型表征的人作曲与 AI 生成对照](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-271-238547258c/)

> 英文题目：*[Musical Emotion under Cochlear Implant Listening: Human Perception and Foundation Model Representations of Human-Composed and AI-Generated Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-271-238547258c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **科学主题**：[听觉与音乐认知](/audio-research-portal/papers/?concept=scientific_topic.auditory-cognition)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_271.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1zv7l0sx-KYK4Yn4-Edi_Syz8tlcAzJd8&export=download)

👥 **作者与机构**

- Taein Song：Korea Advanced Institute of Science and Technology &#40;KAIST&#41;
- Hyunjae Kim：Korea Advanced Institute of Science and Technology &#40;KAIST&#41;
- Kyung Myun Lee：Korea Advanced Institute of Science and Technology &#40;KAIST&#41;

📌 **核心摘要**

**问题与瓶颈：** 本研究处理音乐情感感知，输入为 5 秒音乐片段波形，输出为 7 个情感类别评分与效价-唤醒度（valence–arousal, VA）连续评分，VA 描述效价正负与唤醒高低两个连续情感维度。人工耳蜗（cochlear implant, CI）听觉保留粗时间包络但损失精细音高与音色细节，常听（normal-hearing, NH）听觉则可利用完整频谱线索，两类人群的线索权重不同。既有 CI 情感研究多用二选一迫选与 MIDI 控制刺激，生态效度有限，而音乐生成与基础模型多在常听假设下开发评估，未检验 AI 生成音乐对 CI 用户是否保持情感区分。

**核心思路与方法架构：** 与最接近的常听中心评估相比，实质增量是同时比较听众组与音乐来源与表征输入，保留自然主义刺激与冻结编码器，仅学习轻量读出。以一条 5 秒人类作曲 calm 片段为例，采样率未说明，原始波形与经 8 频带噪声声码器处理的 CI 模拟波形分别送入冻结的音频编码器，声码器在约 0.1–10 kHz 内提取包络并调制带限噪声后重组。编码器输出全局嵌入，在留一法交叉验证（leave-one-out cross-validation, LOOCV）下，脊回归以其余片段的平均听众评分为目标拟合效价或唤醒，推理时预测留出片段，离散解码则计算留出嵌入与训练集形心的余弦距离并指派最近类别。VA 空间几何用欧氏距离（Euclidean distance），嵌入空间用余弦距离，编码器全程冻结，更新仅发生在脊回归权重与形心计算，在线 jsPsych 实验收集 0–100 分滑块评分。

**关键实验与核心代价：** 在 70 个音乐片段上以 LOOCV 做的情感类别解码评测中，NH-Human 条件下 CLAP 的 macro-F1 为 0.817，高于次强可比模型 MuLan 的 0.703。在同一评测的人类行为汇总中，NH-Human 的准确率为 0.660，高于 CI-AI 的 0.290，macro-F1 为 0.645，高于 CI-AI 的 0.257。在效价预测中，CLAP 从 Orig→CI 的 r = 0.70 变为 CI-sim→CI 的 r = 0.79，后者高于前者，均方根误差（root mean square error, RMSE）从 8.05 变为 6.95，后者低于前者。行为形心距离从 NH-Human 的 46.12 降至 CI-AI 的 15.24。主导代价是 CI 与 AI 双重压缩下区分度下降，计算仅为冻结嵌入加轻量 LOOCV，原文未披露 GPU 型号与数量、时长或 RTF（实时率，越低越好）等部署成本。

**适用边界与深读导览：** 结论成立于最小意图提示与单系统 Suno v5、每情感 5 首、韩语标签、22 名对 22 名非功效设计、异质 CI 病因与听觉史未分组、在线实施设备与校准未说明且无匹配非 CI 退化对照的前提，未覆盖多系统、多提示、纵向聆听与助听配置差异。值得深查的是效价为何从 CI 模拟一致获益而唤醒保持稳健，以及几何压缩的模型依赖差异是否真正对应 CI 用户的线索重加权而非一般信号损失。

🔗 **开源资源**

- 论文所列链接：<https://osf.io/6g59q/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 114. [面向联合音乐结构分析的音干专家多门控混合专家框架](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-321-4ba7161246/)

> 英文题目：*[Stem-Specialized Multi-Gate Mixture-of-Experts for Joint Music Structure Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-321-4ba7161246/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.6/10 | 技术严谨 6.8/10 | 实验充分 6.4/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_321.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1NqU6wJEezQNrMWDE5UZ7dSyPcNEwTFLx&export=download)

👥 **作者与机构**

- Aneeka Azmat：Social Networks and Human-Centered Computing, Taiwan International Graduate Program, Institute of Information Science, Academia Sinica, Taiwan；Institute of Information Systems and Applications, National Tsing Hua University, Taiwan
- Li Su：Social Networks and Human-Centered Computing, Taiwan International Graduate Program, Institute of Information Science, Academia Sinica, Taiwan；Institute of Information Systems and Applications, National Tsing Hua University, Taiwan
- ChengHsin Hsu：Institute of Information Systems and Applications, National Tsing Hua University, Taiwan；Department of Computer Science, National Tsing Hua University, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 音乐结构分析 (Music Structure Analysis, MSA) 以整首歌曲音频为输入，输出两路帧级序列，一路是边界序列，以二值标注每帧是否为段落切换，另一路是功能标签序列，为每帧指定 7 类中的一类，包括 intro、verse、chorus、bridge、instrumental、outro 与 silence。边界依赖鼓点变化或人声进入等局部突变，功能标签依赖整段持续的语义特征，两者在时间尺度与稳定性上不对称。现有联合模型以单一共享表示同时预测两项任务，同一组特征须同时对突变敏感又对持续特征稳定，难以兼顾两种需求。源分离能暴露乐器级线索，但既有工作多在输入级拼接，未按任务动态选择声轨视角，仍受共享折中限制。

**核心思路与方法架构：** 与最接近的双注意力基线相比，本文保留频谱与时间注意力主干，增量是为 vocals、drums、bass 与 others 各设一个声轨专用专家并以边界门与标签门分别加权融合。混合与声轨音频经 2,048 点 FFT 与 1,024 点跳步得到短时谱，再算出 80 维梅尔谱与 12 维色度图，经 21 帧中值滤波与 20 倍降采样后变为 2 fps 即每帧 0.5 s 的帧序列。声轨编码器将两类特征各线性映射到 40 维后拼接为 80 维表示，经 8 头自注意力得到声轨线索，主编码器以 L 为 2 的频谱与时间注意力处理混合特征，并在每层以多头交叉注意力融合声轨输出，再经门上下文均值池化加位置标量与两层前馈门网络得到每帧 4 个专家的 Softmax 权重。边界塔以核为 5 的一维卷积输出对数几率，标签塔以核为 11 的一维卷积输出 7 类对数几率，联合损失权重为 18 与 2，推理为全曲离线帧级直接输出与段内池化后取最大似然标签。原文一处称专家检查点在 MMoE 训练时保持冻结，另一处称 4 个专家各解冻最后一层共 682k 个参数，原文如此报告，未解释。

**关键实验与核心代价：** 在 Beatles、SALAMI-pop 与 RWC-Pop 合并划分的同一测试集上，边界 F1(0.5) 指标下 MMoE 为 0.647，高于最强基线 All-In-One 的 0.643。在同一测试集上功能标签成对聚类 F1 即 F1(P) 指标下 MMoE 为 0.653，高于最强基线 Dual-Attention 的 0.643。在同一测试集上逐帧准确率即 ACCa 指标下 MMoE 为 0.581，高于最强单专家 Vocals+Mix 的 0.561。门控消融中完整任务专用动态门在 F1(0.5) 为 0.647，高于共享单门的 0.594 与均匀加权的 0.582。将 SpecTNT 作为第 5 个专家加入后 F1(0.5) 为 0.592，低于原 4 专家 MMoE 的 0.647，呈现退化。模型可训练参数为 788k 个，在 NVIDIA RTX A6000 GPU 上以 TensorFlow 2.19 训练，未报告 RTF 或时延，未做人工主观听测，仅用 mir_eval 客观指标。

**适用边界与深读导览：** 结论成立前提是流行歌曲、40,960 Hz 重采样与 HTDemucs-FT 预分离及 0.5 s 帧分辨率，未覆盖现场、古典或高混响场景，也未验证分离失败或长曲重复结构下的稳定性。训练依赖合并集增强与加权损失缓解类别不均，跨数据集测试显示 SALAMI 上 F1(0.5) 为 0.538，低于 RWC-Pop 上的 0.612，提示风格差异仍影响边界检测。深读可沿门权重是否真正按任务分工追踪，从均匀加权到共享门再到双门在边界上的阶梯变化核对动态与任务专用各自的贡献，并对照第 5 专家退化与共享门在 F1(P) 为 0.670 高于完整模型的 0.653 这一反例判断门控收益的任务范围。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 115. [共享隐空间中的语义变调：符号转调监督音频移调](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-34-0f786c72b9/)

> 英文题目：*[Pitch Shifting via Semantic Transformations in a Shared Audio-Symbolic Latent Space](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-34-0f786c72b9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_34.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ZVrB9Y0L12zhLaoEyhUmNC0uvoscPMdP&export=download)

👥 **作者与机构**

- Ben Maman：International Audio Laboratories, Erlangen, Germany
- Andreas Brendel：Fraunhofer IIS, Erlangen, Germany
- Meinard Müller：International Audio Laboratories, Erlangen, Germany

📌 **核心摘要**

**问题与瓶颈：** 变调要求改变音频感知音高同时保持时序结构与音色，输入为含歌声与伴奏的混合音乐信号，输出为同内容不同音高的信号。传统相位声码器与 PSOLA 、 WSOLA 等时频域方法对小幅移调有效，但对大幅移调采用统一频谱缩放，将基频与共振包络一起搬移，违背基频变化而声道与琴体共振相对稳定的声学实际，因而产生音色失真。神经分析重合成路线需先显式估计音高轨迹、音素内容与乐器活动再改写重建，对复调人声器乐混合信号难以可靠分解，信息丢弃直接损害音质。

**核心思路与方法架构：** 与最接近的分析重合成基线相比，本文实质增量是不再显式分解并改写控制量，而是在可重建的共享音频符号隐空间中直接学习并施加变调变换，保留音频嵌入的丰富信息。准符号视图指与音频对齐但缺失细粒度频谱细节的连续高分辨语义表示，单样本需提取经人声分离后由 CREPE 估计的帧级人声基频轨迹、由 wav2vec 变体估计的音素后验图、梅尔频谱池化帧能量、多乐器 Onsets and Frames 钢琴卷帘与 TRILL 演唱者全局嵌入，声学视图为按均匀分布 U(0.5, 1) 抽取遮蔽率并将选中帧置零的梅尔频谱。多视图编码器与 T5 Transformer 扩散解码器联合训练，以交叉注意力为条件重建原始频谱，帧级与视图级随机遮蔽迫使不同视图组合映射到同一隐空间。变调变换为帧级轻量多层感知机，以半音偏移量 Δ 经 FiLM 层调制激活，编码器冻结且音频全遮蔽时仅用移调符号对的 l1 监督学习，推理时作用于音频嵌入并经 BigVGAN 声码器成波，解码器微调时冻结编码器与变换网络并以变换加逆变换恢复原音频的循环一致为目标，混入变换样本与高斯噪声。

**关键实验与核心代价：** 在 MUSDB18 测试集 50 首全混合歌曲共 3:27 小时上，每首随机抽 3 个 ±5 半音内非零整数偏移，每方法生成 90 首移调歌曲并以 LAION-CLAP 嵌入计算感知距离，原文如此报告，存在 50 乘 3 不等于 90 的字面算术出入，原文未解释。音色以梅尔频率倒谱系数 (MFCC ， Mel-Frequency Cepstral Coefficients) 低阶包络直接对照原始音频，在 13 阶逐帧余弦相似度 (越高越好 ↑) 上 OursFT 为 0.933 ，高于 SP 的 0.875 。在 13 阶全局 Wasserstein 距离 (越低越好 ↓) 上 OursFT 为 31.15 ，低于 SP 的 58.08 ，20 阶全局 OursFT 的 39.84 为该列最优，但 30 阶全局最优为 OursNoFT 的 49.54 ，OursFT 的 50.61 略差。音频质量以核音频距离 (KAD ， Kernel Audio Distance ，越低越好 ↓) 计，OursFT 总体为 5.09 ，低于 Resynth 的 22.75 ，但高于 SP 的 2.87 ，在 ≤ -2 半音子集 OursFT 为 5.43 ，低于 SP 的 8.42 ，而总体弗雷歇音频距离 (FAD ， Fréchet Audio Distance ，越低越好 ↓) 上 OursFT 为 0.141 ，高于 SP 的 0.082 。17 名听众对 10 段 12 秒、绝对值 3 至 5 半音片段按 0 至 100 评演唱者身份相似度，OursFT 均值 61.73 高于 SPVoc 的 34.09 ，未做 MOS 自然度听测，微调使 KAD 从 OursNoFT 的 16.77 变为 OursFT 的 5.09 。最显著代价是编码解码重建损失使小移调保真度不及直接缩放，且训练需在 800 小时内部数据上收敛并以验证集 KAD 早停，推理经扩散解码与 BigVGAN 声码器，原文未给出 RTF 、显存或延迟等部署口径数值。

**适用边界与深读导览：** 结论成立前提是复调人声器乐录音、可获得人声分离与基频及音素等视图、 ±5 半音内整数移调评测，未覆盖纯器乐、大幅移调外推、实时流式与终端部署，总体音质仍有差距。项目页提供定性试听，可对照大幅移调音色保持与小移调保真度折中的差异。值得深读的线索是符号对监督的隐变换跨到音频嵌入后内容保持的机制，以及循环一致微调对感知质量增益远大于对音高相似度增益的原因。

🔗 **开源资源**

- 论文所列链接：<https://github.com/YoonjinXD/kadtk> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 116. [压缩如何定义爵士和声相似：表面预测与结构复用的对照](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-397-bf3cbb54ed/)

> 英文题目：*[Comparing Compression-Based Models of Similarity in Jazz Harmonic Progressions](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-397-bf3cbb54ed/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **科学主题**：[音乐信息检索](/audio-research-portal/papers/?concept=scientific_topic.music-information)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.9/10 | 实验充分 6.3/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_397.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=14Q9w1orBKB9Ld_wKwSQby9sqPz7g6jSk&export=download)

👥 **作者与机构**

- Xinyi Guan：Digital and Cognitive Musicology Lab, École Polytechnique Fédérale de Lausanne
- Edward T. R. Hall：Digital and Cognitive Musicology Lab, École Polytechnique Fédérale de Lausanne
- Zeng Ren：Digital and Cognitive Musicology Lab, École Polytechnique Fédérale de Lausanne
- Marina Borsodi-Benson：Digital and Cognitive Musicology Lab, École Polytechnique Fédérale de Lausanne
- Claire Pelofi：Max Planck-NYU Center for Language, Music and Emotion
- Martin Rohrmeier：Digital and Cognitive Musicology Lab, École Polytechnique Fédérale de Lausanne

📌 **核心摘要**

**问题与瓶颈：** 研究对象是 150 首爵士标准曲的和声分析，输入为移调不变的和弦转移三元组序列或和声推导树，输出为曲目两两之间的压缩相似度距离。现有相似度建模难在表征即假设，依赖局部转移可预测性的统计路线与依赖层级复用的结构路线可能对同一对曲目给出分歧判断，而听众判定相似的理由也难以纳入单一框架。本文把相似度理解为共享可压缩性，即一段的紧凑描述在多大程度上有助于描述另一段，但不同压缩机制分别捕捉表面规律与结构规律，会导出不同的相似观。

**核心思路与方法架构：** 核心直觉是并置两种对立压缩机制以分离表面可预测性与结构可复用性，并在隔离与语料上下文两种条件下比较其交互。沿同一首样本追踪，G7 到 C△7 被编码为 7-dom7-maj7 三元组，分别展开为供 Prediction by Partial Matching (PPM，部分匹配预测，一种变阶马尔可夫预测模型) 使用的扁平转移串与供 STITCH (一种程序合成库学习算法，通过抽取可复用函数重写程序实现压缩) 使用的 S 表达式程序，其中程序尺寸以抽象句法树节点数计数。PPM 以阶上界为 10 的变阶语境估计转移概率并以负对数概率累加的信息量作为编码长度，STITCH 则从程序集合诱导可复用函数库并以重写后程序尺寸加函数库尺寸作为编码长度，两者再分别代入各自归一化压缩距离，另以字符串编辑距离与树编辑距离作基线对照，全部计算均为离线成对冻结推理。

**关键实验与核心代价：** 在 Jazz Harmony Treebank 的 150 首曲目上，以原文指标 Mantel r (10,000 次置换的 Mantel 检验矩阵相关) 衡量，隔离条件下 DSTITCH 与 DPPM 的相关为 0.267 且显著，而加入语料上下文后 DSTITCH T 与 DPPM T 的相关为 0.009 且不显著，低于隔离条件的 0.267，表明背景知识吸收共享模式后两者几乎无关。作为同一量表参照，隔离矩阵中字符串编辑距离与树编辑距离之间的 Mantel r 为 0.495，高于 STITCH 与 PPM 之间的 0.267，说明两类编辑距离彼此更接近。个案上 Equinox 与 The Jody Grind 的归一化压缩距离 z 分数呈现分歧，STITCH 为 -5.68，低于 PPM 的 3.35，STITCH 从两程序学到 2 个共享抽象并将每首从 24 个符号压缩至 6 个符号，共享库尺寸为 15。主导代价是成对压缩与 10,000 次 Mantel 置换检验的计算量随曲目平方增长，且 STITCH 需维护显式函数库而 PPM 对未见转移词敏感，本文属免训练诊断式比较。

**适用边界与深读导览：** 结论成立前提是移调不变编码与推导树质量可靠且仅比较两类代表性压缩机制，未覆盖行为相似度真值、更大风格语料与可听渲染验证，上下文扩展的距离不再限于 0 到 1 区间，需相对独立曲目复杂度解读。值得深读的线索是表面转移可预测性何时失效而层级复用仍有效，以及语料背景知识如何吸收共享模式并改变残余相似度排序。

🔗 **开源资源**

- 论文所列链接：<https://github.com/xinyiguan/compression-similarity> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/DCMLab/JazzHarmonyTreebank> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 117. [联合语言音频嵌入真的懂亮暗与温暖吗](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-403-d49a25e360/)

> 英文题目：*[Do Joint Language-Audio Embeddings Encode Perceptual Timbre Semantics?](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-403-d49a25e360/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_403.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1G6aK_bbxgpg5LoUFql6J8yb4JZt2y8Uc&export=download)

👥 **作者与机构**

- Qixin Deng：Northwestern University
- Bryan Pardo：Northwestern University
- Thrasyvoulos N. Pappas：Northwestern University

📌 **核心摘要**

**问题与瓶颈：** 联合语言-音频嵌入（joint language-audio embedding，将文本描述与听觉内容映射到同一表示空间以度量语义接近程度的表示方法）是跨模态检索、音频字幕生成与文本引导音乐生成的基础。音色（timbre，除音高与响度之外的综合听感属性，涵盖明亮、粗糙、温暖等感知维度）细腻且在训练标注中代表不足。现有模型能识别萨克斯独奏或脚步声等内容类别，但 warm、bright、sharp、clear 等人类感知的音色语义是否被编码尚不明确，这是本文要检验的根本缺口。

**核心思路与方法架构：** 本文不训练新模型，对 4 个预训练嵌入仅做推理期编码，新增以人类感知为参照的双实验探针以检验对齐程度。沿单条样本看，取一件乐器短片段（原文仅披露采样率为 44,100 Hz，未披露时长与声道数）编码为音频嵌入，将 bright 等描述词编码为文本嵌入，计算二者余弦相似度（cosine similarity，越大表示跨模态关联越强，此为检索式关联度量，未涉及特征融合加权），得到 61 行乐器 × 16 列描述词的嵌入评分矩阵 \(E\)。将其与 34 名音乐训练听者 9 点量表均值矩阵 \(H\) 按列求描述词相关、按行求乐器轮廓相关。另一路对 guitar 等原始音源施加某描述词对应的 40 频段均衡增益缩放或混响干湿比混合共 5 档强度，分别编码并计算目标描述词相似度增量 \(\Delta_{d,e,l,a} = sim(d, fx(a, e, l)) - sim(d, a)\)，以斜率正负与终点增量正负判断是否向目标语义移动。OpenFLAM 取片段级全局表示以匹配短片段整体音色，文本提示模板原文未说明，原文未说明流式或实时设置。

**关键实验与核心代价：** 在 Jiang 数据集 16 个描述词列相关均值上，LAION-CLAP 平均 Pearson \(r = 0.117\) 高于 MS-CLAP 平均 \(r = 0.027\)，MuQ-MuLan 平均 \(r = -0.011\) 为负而 OpenFLAM 平均 \(r = 0.021\) 接近零，说明描述词层面总体对齐有限但 LAION 相对较一致。在中国乐器子组 37 件乐器行轮廓相关均值上，LAION-CLAP 平均 \(r = 0.162\) 高于 MS-CLAP 平均 \(r = 0.058\)，而西方乐器子组 24 件中 OpenFLAM 以 18 个正相关多于 LAION-CLAP 的 10 个正相关，构成明确例外。在效果诱导轨迹总体上，MuQ-MuLan 正斜率比例 78.3% 高于 OpenFLAM 的 52.5%，平均 Pearson \(r = 0.535\) 高于 LAION-CLAP 的 0.354，但终点正增量比例 LAION-CLAP 以 77.5% 高于 MuQ-MuLan 的 64.2%，呈现指标间并列。在效果类型对比中，LAION-CLAP 混响正斜率比例 83.3% 高于其均衡的 61.7%，MuQ-MuLan 混响平均 Pearson \(r = 0.674\) 高于其均衡的 0.396，支持混响语义更易被编码的判断，代价是均衡子组总体偏弱且 OpenFLAM 多数指标偏弱，无人工主观 MOS 验证。

**适用边界与深读导览：** 结论成立依赖 Jiang 受控听评均值与 SocialFX 群智参数映射及所选 20 个均衡描述词加 20 个混响描述词与 3 种音源，未覆盖演唱、环境声、实时部署与强失真链路。混响优势与 LAION 相对一致的解释仅为作者推测的大规模多样预训练所致，未做隔离对照。深读可沿描述词列相关普遍偏低与均衡弱于混响的反差，核查文本提示写法与效果强度映射是否决定了轨迹方向，并注意均衡全音源一致性等个别指标的逆序。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 118. [双耳音乐分离指标为何不可靠：人耳偏好与耳间时间差的脆弱性](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-418-f7cf42d2bf/)

> 英文题目：*[Spacing Out: On the Reliability of Binaural Music Source Separation Metrics](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-418-f7cf42d2bf/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **科学主题**：[空间音频](/audio-research-portal/papers/?concept=scientific_topic.spatial-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_418.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1w7HjUNVorj65uA0cxU4_ducgXaqqBlwX&export=download)

👥 **作者与机构**

- Richa Namballa：Music and Audio Research Laboratory, New York University, United States
- Magdalena Fuentes：Music and Audio Research Laboratory, New York University, United States；Integrated Design and Media, New York University, United States

📌 **核心摘要**

**问题与瓶颈：** 双耳音乐源分离要求从双耳混音中分离人声、鼓与贝斯等分轨并保留方位感，其沉浸感依赖耳间时间差 (Interaural Time Difference, ITD) 与耳间强度差 (Interaural Level Difference, ILD) 的精细配合。现有立体声分离模型可直接处理双耳信号，却常破坏空间线索并削弱沉浸感，而既有空间失真指标多借自语音定位与通用空间音频质量评估，其在音乐分离伪影下的感知相关性与稳健性未经系统验证。特别是基于广义互相关相位变换 (Generalized Cross-Correlation with Phase Transform, GCC-PHAT) 的时延估计对扩散噪声、混响与声源带宽敏感，对窄带低频乐器可能直接坍缩为居中估计，使指标与听感脱节。

**核心思路与方法架构：** 本文核心直觉是以同架构域内重训对照加人耳偏好对齐来检验指标，而非直接沿用能量比排序。输入为 44.1 kHz 双耳混音并截取 11 秒片段，经变换得到复数值谱后按低、中、高固定子带划分并依稀疏度压缩表示，再重建双耳分轨，训练采用复数谱误差并关闭会破坏空间完整性的缩放与声道翻转增强，推理与听音均为离线整段处理。随后用成对相似度比较与定位判断检验信号到空间失真比 (Signal to Spatial Ratio, SSR ↑)、信号到残差失真比 (Signal to Residual Ratio, SRR ↑) 及耳间时间差与强度差变化量 (ΔITD ↓、ΔILD ↓) 的排序是否与人耳一致，并对应力测试加权与掩蔽变体的 ITD 计算在噪声与伪影下的漂移。

**关键实验与核心代价：** 在 Binaural-MUSDB 测试集贝斯子组原文指标 SRR 上，Bi-SCNet 为 14.74 dB，高于同架构立体声对照 SCNet 的 8.26 dB 与 Demucs 的 8.90 dB，体现域内重训在残留抑制上的优势。但在同一测试集贝斯子组原文指标 SSR 上，最优为 SCNet 的 10.00 dB，高于 Bi-SCNet 的 9.97 dB 与 Demucs 的 9.13 dB，构成 Bi-SCNet 并非全列最优的例外。在同一测试集贝斯子组原文指标 ΔITD 上，三模型均为 476.19 μs，呈与方位无关的并列坍缩，直接暴露该指标失效。感知部分在 73.08%的条件下多数参与者选择一致，总体更偏好双耳模型而居中声源无显著差异，ΔILD 与 SRR 与人耳排序更一致而 ΔITD 在全乐器与全方位一致性最低，贝斯分歧最大。核心代价是鲜明的稳健性与准确性权衡，加权变体在 β = 0 时估计最稳健而在 β = 1 时最接近合成用头相关脉冲响应 (Head-Related Impulse Response, HRIR) 的真值，掩蔽变体同样以偏离真值换取稳健，且参考贝斯在约 45 dB 近无感知噪声下即失稳，说明即使近乎完美分离仍不可靠。

**适用边界与深读导览：** 结论成立于仅由 HRIR 合成而不含附加房间声学的 Binaural-MUSDB 及轻量 SCNet 同架构对照，对居中声源与窄带低频最不可靠，居中人声甚至因商业混音聆听习惯出现偏好立体声输出的背离。大容量双耳专用模型、4 分轨之外乐器与真实房间混响均未覆盖，诊断性应力测试本身不提供可部署的修复方案。深读可沿指标何以只反映响度平衡与残留干扰却留不住位置信息，以及加权与掩蔽为何只能转移而非消除稳健性与准确性冲突这一线索，对照试听示例核查分离伪影与定位发散的对应关系。

🔗 **开源资源**

- 论文所列链接：<https://github.com/starrytong/SCNet/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://doi.org/10.5281/zenodo.3338373> → <https://zenodo.org/records/3338373> — 链接可访问（HTTP 200）

- 论文所列链接：<https://richa-namballa.github.io/spacing-out-demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 119. [参考引导的扩散混音与可微调音台，两级控制的质量与代价](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-421-3750948cbd/)

> 英文题目：*[Diff2Mix: Controllable Music Mixing via Diffusion Models and Differentiable Audio Effects](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-421-3750948cbd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) → [音乐混音](/audio-research-portal/papers/?concept=task.music-mixing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_421.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1a-mNtGcUxr7K_BxI52Y6I8WpmM_SSDO_&export=download)

👥 **作者与机构**

- Yisu Zong：Centre for Digital Music, Queen Mary University of London, UK
- Jinjie Shi：Centre for Digital Music, Queen Mary University of London, UK
- Joshua Reiss：Centre for Digital Music, Queen Mary University of London, UK

📌 **核心摘要**

**问题与瓶颈：** 音乐混音指将多轨干声经增益、均衡、压缩、声像与混响等处理合成为平衡连贯立体声成品的过程，输入为多轨干声信号，输出为立体声混音。现有黑盒系统直接预测处理后音频或完整混音，能拟合复杂非线性映射，但易产生伪影或过度平均且不可解释。参数估计系统借助可微数字信号处理推断效果器参数，可解释性更强，却多限于固定效果链与确定性一对一映射，同一工程只能得到单一结果。实际中同一多轨可对应多种制作风格，多数方法将自动混音与风格控制割裂，难以在保证整体平衡的同时实现可编辑的风格感知生成。

**核心思路与方法架构：** 与最接近的生成式基线 MEGAMI 相比，本文增量在于保留轨级效果嵌入扩散生成的同时引入参考歌曲全局风格条件与可微调音台，将嵌入译为显式效果器参数以支持两级可选控制。沿单条多轨样本看，干声轨先经内容编码器得到与效果无关的内容嵌入，参考歌曲经预训练音频效果编码器得到全局风格嵌入，二者拼接作为条件。扩散变换器在加噪嵌入集合上做自注意力并对条件集合做交叉注意力，在连续高斯扰动下学习条件分数，训练中随机排列轨序并附加独热轨位编码以保持置换等变性。生成的轨级效果嵌入经音频效果参数解码器转为每轨参数，再送入每轨相同的增益到均衡到压缩到声像到混响链，其中混响以发送式并联叠加，最终输出立体声混音。解码器比较了以立体声多分辨率短时傅里叶损失加嵌入余弦距离优化 3 层多层感知器的显式估计路线与以 2 层多层感知器预测高斯均值方差再经 2 层深度 S 形流采样的分布建模路线，后者增加熵正则项并在推理取均值点以降低随机性。

**关键实验与核心代价：** 在 MedleyDB 的 196 条与 MoisesDB 的 240 条多轨构成的池中以 90% 训练、10% 客观评测的同一划分下，以核音频距离 KAD 为指标且数值越低越好时，FxEncoder 列 Diff2Mix-D 为 30.60，低于 MEGAMI 的 33.18。同一划分下 FxEncoder++ 列 MEGAMI 为 12.33，低于 Diff2Mix-P 的 15.45，说明黑盒译码在该嵌入空间仍占优，论文明确指出该列用于训练两方模型故可能不公平。在以 3 首 Cambridge-mt 歌曲为参考的风格迁移任务中，频谱质心误差 SCE 指标下 Diff2Mix-D 为 1288.95，低于 ST-ITO 的 1393.15。均方根能量误差 RMS 指标下 Diff2Mix-P 为 3.90，低于 Diff-MST 的 5.28。立体声宽度误差 SW 指标下 Diff2Mix-P 为 1.79，低于 Diff2Mix-D 的 1.86，且两者均明显低于 ST-ITO 的 13.04，但立体声不平衡误差 SI 列 Diff-MST 的 0.21 最优，构成反例。20 名有混音经验听众在 0 到 100 分量表上的主观评价显示 Diff2Mix-P 与人工混音差异无统计显著性而达到人工水平，客观占优的 MEGAMI 反而在梦幻流行曲目上评分偏低，提示客观分布距离与听感并不完全一致。主要代价是可微固定链限制了表达自由度，推理取分布均值放弃了采样多样性，且单全局风格嵌入难以捕捉摇滚类轨间交互特征。

**适用边界与深读导览：** 结论成立前提是固定效果链与轨数可变的置换等变假设，覆盖的曲风与效果器类型有限，未验证文本控制与实时低延迟部署，项目页提供代码与音频示例可对照基线试听混音平衡度与风格接近度差异。值得深读的是参考风格解耦与内容条件引导强度如何权衡自动平衡与风格跟随，以及显式参数路线与分布路线在能量与空间属性保持上的分化成因。

🔗 **开源资源**

- 论文所列链接：<https://zys711.github.io/Diff2Mix> → <https://zys711.github.io/Diff2Mix/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 120. [真实现场数据与轨道编辑半监督学习支撑的现场音乐去噪](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-424-de0daf30d2/)

> 英文题目：*[Live Music Denoising with Authentic Live Data and Track-Editing-Guided Semi-Supervised Learning](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-424-de0daf30d2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)
- **研究方法**：[半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 6.5/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_424.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1yUPXBpkM3UfEyJf7hyJTzQ7uz-te4GFF&export=download)

👥 **作者与机构**

- Penghao He：College of Computer Science and Artiﬁcial Intelligence, Fudan University, China
- Xiankexin Luo：College of Computer Science and Artiﬁcial Intelligence, Fudan University, China
- Wei Li：College of Computer Science and Artiﬁcial Intelligence, Fudan University, China；Shanghai Key Laboratory of Intelligent Information Processing, Fudan University, China

📌 **核心摘要**

**问题与瓶颈：** 现场音乐去噪的输入为演唱会与 Live House 等场景录制的混合信号，其中音乐与欢呼、尖叫、掌声、交谈及手机触碰等加性观众噪声叠加，输出为保留音乐内容与音色完整性的干净音乐轨，按分离式建模还同时输出噪声轨。现有语音与环境噪声库在类别与录制条件上与现场不匹配，音乐库在麦克风摆位、观众互动、表演动态与编曲习惯上差异明显，既有演唱会研究仅收集片段且多样性不足。根本瓶颈有二，一是缺少将真实干净演出片段与真实纯噪声片段配对的有标签数据，难以做监督训练与可控评测，二是大规模采集配对成本高，仅用录音室音乐或过滤后的网络噪声训练会在真实直播混合上泛化不足。

**核心思路与方法架构：** 与最接近的音乐分离基线相比，增量在于保留 SCNet 分离骨干与原监督损失，新增真实直播采集、可控噪声合成与面向类别先验的伪标签编辑半监督循环。单条无标签 noisy 直播混合先经在有标签直播数据上预训练至收敛的教师模型，得到伪干净轨与伪噪声轨，两轨按约 1 秒切分并计算段平均绝对幅度得到段级伪信噪比，小于 20 dB 的伪干净片段被判不可靠并用有标签池中真实干净片段替换，等于 20 dB 时的处理原文未提及。伪噪声轨再按最短 0.5 秒随机切片并对每片均匀采样整数 r 做多次随机位置叠加增密，一 clean 一 noise 标签随机重配成新混合训练学生模型，学生每轮结束后替换教师迭代优化。原文未说明采样率与张量形状、冻结层与流式约束，训练用重配与编辑，推理直接由分离模型估计。

**关键实验与核心代价：** 在 Normal / Strong / Extreme 三档真实直播混合上，SCNet 模型的 Si-SNRi（尺度不变信噪比提升，越高越好 ↑）为 7.39 / 8.45 / 9.17 dB，高于 H-GTCRN 模型的 4.16 / 5.58 / 6.73 dB。在同设置下 SCNet 模型的 SDRi（信号失真比提升，越高越好 ↑）为 7.60 / 8.80 / 9.64 dB，高于 H-GTCRN 模型的 4.55 / 6.23 / 7.55 dB。在训练量不变下去掉真实直播噪声并用等时长网络噪声替代后，Normal 下 Si-SNRi 从 7.39 dB 变为 5.57 dB，SDRi 从 7.60 dB 变为 5.85 dB，降幅大于去掉真实干净的对照。联合干净编辑与最优噪声增密（k = 3）后，Normal 下 Si-SNRi 从 7.39 dB 变为 7.96 dB，SDRi 从 7.60 dB 变为 8.17 dB。干净编辑单独使用时 NER（噪声能量比，dB，负值表示低估）从半监督无编辑的 -1.07 dB 变为 -1.58 dB，噪声低估加重，而联合 k = 3 噪声增密后 NER 为 -0.61 dB。论文仅报告客观指标，未做人工主观 MOS 听测，也未用 UTMOS / DNSMOS 等神经代理指标。

**适用边界与深读导览：** 结论成立前提为基于所采 626 分钟干净与 632 分钟噪声、按整场划分防泄漏并用所提合成流程构造的三档测试混合，未覆盖强混响、削波、设备失真与未见场馆的失效情形，也未测量 RTF 或推理时延与部署成本，且干净音频仅发布元数据而非波形，复用受限。值得深读的权衡是 20 dB 不可靠判别与 k = 3 增密强度如何在提升干净轨的同时不进一步压弱噪声轨能量，可对照 Normal 下反向编辑退化与 NER 变化理解类别先验失衡的制约。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 121. [鼓点如何拼写为可编辑的声音事件序列](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-468-e86a860c00/)

> 英文题目：*[D-Composer: Language Modeling for Simultaneous Drum Transcription and Sound Event Decomposition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-468-e86a860c00/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_468.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1oVPfrX8hR5T_xqdNIZK9WJEi9jOwuxlQ&export=download)

👥 **作者与机构**

- Patrick O'Reilly：Northwestern University, Evanston, USA
- Saumya Pailwan：Northwestern University, Evanston, USA
- Annie Chu：Northwestern University, Evanston, USA
- Jason Smith：Northwestern University, Evanston, USA
- Bryan Pardo：Northwestern University, Evanston, USA

📌 **核心摘要**

**问题与瓶颈：** 鼓点常被理解为跨 kick、snare 与 hi-hat 等鼓类的重复单鼓声事件或独奏采样（one-shot，指单次敲击的孤立录音）的编排，但录音与混音将其叠加为连续波形，难以直接取用单个事件。鼓转录（drum transcription，指将鼓录音映射为每个事件的起音时间与鼓类）、鼓源分离与鼓独奏采样抽取各能恢复时值、按类混音或代表性音色中的一方面，无法完整分解为可编辑的钢琴卷帘式编排。鼓分析合成（Analysis-by-Synthesis，AbS，指经重建训练同时完成转录、分离与采样抽取）的代表系统逆鼓机（Inverse Drum Machine，IDM）仍预测稠密采样级转录本并需后处理稀疏化，每个鼓类只给一个独奏采样而无法建模同一编排内同类音色变化，且训练集中于窄范围原声鼓音色并依赖高质量配对音频转录数据。

**核心思路与方法架构：** 与最接近的 IDM 先分析后合成不同，D-Composer 把分析与合成组织为单一交错过程，用自回归语言建模直接输出符号与声学交织的事件序列，保留编码器解码器 Transformer 骨干而改掉稠密转录与单类单采样假设。以一段 4 秒鼓点为例，系统先将其表示为 MelodyFlow 变分自编码器（Variational Autoencoder，VAE，指将音频映射为连续隐变量并可重建波形的编解码器）的连续隐变量序列，其中该 VAE 参数冻结不更新，非因果（non-causal，指编码时可使用未来输入）编码器将其映射为连续向量并经交叉注意力传给因果解码器。因果解码器在起始符后按起音时间升序、同时刻按鼓类次序逐事件输出鼓类（drum class，CLS，指 12 个 MIDI 音符的鼓类词表）、起音（onset，ONS，指在 [0，9990] ms 内以 10 ms 为间隔量化的 1000 个时间词）与 32 个声学 token（acoustic token，指经鼓独奏采样编解码器压缩的离散音频表示，词表大小为 625），最后输出结束符，训练用教师强制交叉熵损失，推理用核采样 0.95 并约束词类交替结构以保证序列合法。每个事件的 32 个声学 token 由鼓独奏采样编解码器（Drum One-Shot Codec，DOC，指将 3 秒独奏采样压缩为 32 个 token 并可解码回音频的低码率编解码器）经可学习寄存器池化、每维有限标量量化（Finite Scalar Quantization，FSQ，指对每维独立量化）后分组为乘积码并用流匹配（flow matching，指学习从噪声到数据的连续速度场以迭代去噪重建）解码恢复，紧凑表示使含 50 个事件的录音仍保持可训练长度，直击长序列开销与类内音色缺失的根因。

**关键实验与核心代价：** 在合成集转录 F1（越高越好，容差 50 ms，5 类为 KD、SD、TT、HH 与 CY）上，D-Composer 在 KD 为 0.78，IDM 为 0.29，在 SD 为 0.61，IDM 为 0.34，显示对更宽电子音色的泛化。在 MDB-Drums 真实录音的 HH 上，D-Composer 的 F1 为 0.48，IDM 为 0.43，而在 TT 上为 0.02，IDM 为 0.10，说明并非全类占优。在合成集独奏采样抽取的多尺度频谱损失（multi-scale spectral loss，MSL，指多窗长频谱幅度均方误差，越低越好）上，D-Composer 在 SD 为 1.26，IDM 为 3.30，任务专用 DOSE 为 1.37，但在 KD 为 5.68，DOSE 为 5.19，形成一处例外。在全曲往返重建 MSL 上，D-Composer 在 MDB 为 12.27，IDM 为 17.32，在 FSL10K 野外电子数据上为 20.39，IDM 为 27.83，而编解码器对比中 DOC 以 0.1 kbps 与 32 个 token 实现 MSL 为 3.71，token 数约为高保真基线的十分之一以下但重建误差高于 DAC 的 1.71，呈现压缩与保真权衡。所有音频相似度均以频谱损失度量，论文明确其仅为粗略评估且与人类感知不完全一致，本次未做人工主观平均意见分（Mean Opinion Score，MOS，指听众打分均值）听测，仅提供试听页供对照，训练代价为单次 D-Composer 在 2× RTX 4090 上 46 小时、DOC 为 14 小时。

**适用边界与深读导览：** 结论成立依赖合成编排与 12 类 MIDI 词表、10 ms 量化与线性叠加假设，未覆盖其他音乐传统音色与节奏，作者明确训练语料以西方流行为主且可能在域外表现不佳。由于独奏采样源自禁止重打包分发的商业库，作者明确暂不发布模型权重，附加混响、均衡与动态压缩的真实录音条件及 MIDI 力度等属性亦未建模，部署时的实时性与流式约束也未实测。论文提供的试听材料可对照稀疏事件转录与逐事件音色恢复的现象，深读时值得核查交错符号声学序列如何在保持起音对齐的同时以极低码率保留可用的类内音色差异。

🔗 **开源资源**

- 代码相关资源：<https://d-composer.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 122. [连续音高轮廓的离散词汇学习与韩国传统音乐分析](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-490-d99f29d290/)

> 英文题目：*[Pitch Contour Tokenization using VQ-VAE and Its Application on Korean Traditional Music Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-490-d99f29d290/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[无监督学习](/audio-research-portal/papers/?concept=method.unsupervised)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_490.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Cw1SZVgB23kycIusPboirFgujSJ93HqI&export=download)

👥 **作者与机构**

- Seonguk Ju：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Seola Cho：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Suin Chung：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea
- Danbinaerin Han：Graduate School of Culture Technology, KAIST, South Korea
- Dasaem Jeong：Music & Arts Learning &#40;MALer&#41; Lab, Sogang University, South Korea

📌 **核心摘要**

**问题与瓶颈：** 把音乐写成离散符号序列是计算音乐学做统计的前提，和弦转移矩阵与旋律信息量估计都依赖离散事件。现有自动音乐转录默认音乐可切分为音高与时值相对明确的音符事件，主要在西方音乐上开发与评测。韩国传统音乐装饰体系 sigimsae 把表情实现为流畅连续的音高运动，音符边界常模糊或未定义，常规转录管线难以作为分析接口，而依赖专家标注或手工指定轮廓词表又难以扩展到未形式化编纂的传统。

**核心思路与方法架构：** 本文用 VQ-VAE 靠重建学习有限码本的机制，诱导出覆盖局部轮廓的离散词表供语料级分析。输入是每 10 ms 提取并转至 MIDI 音高尺度的单维音高轮廓，先切为互不重叠的 128 帧窗并减去窗内中值，使目标对绝对音高偏移不敏感。编码器与解码器各为 6 层一维卷积堆叠，码本为 256 项，解码器输出长于输入的候选轮廓，再在时间偏移、时间缩放、音高平移与音域缩放的候选变换下取最小均方误差回传，仅最小误差对应的变换参与反向传播。前端用预训练 CREPE 估计 F0 并做置信度过滤与至多 2 帧线性插值，训练用随机起点而验证与测试用固定切分。

**关键实验与核心代价：** 在盘索里轮廓分割偏移评测中，0–60 帧档 Token Matching Accuracy 在 Autoencoder 基线为 0.100，在加入时间偏移与时间缩放的模型为 0.519，同一档 Token Distribution KLD 在基线为 1.747，在该模型为 0.531。在 NIA AI-Hub 的 sigimsae 单 token 探针中，vocal 子集 F1macro 在基线为 0.324，在全变换模型为 0.331，同一子集全变换模型 0.331 低于全监督 ED-TCN 的 0.541，原文称单个 token 恢复约五分之三监督效果。关键代价是变换不变性与严格一致性的权衡：全变换在 0–60 帧档 KLD 为 0.652，差于仅时间对齐的 0.531，表明音高域不变性带来分类增益的同时损失逐 token 一致性。训练代价是 50K 次更新、批量 1024 与 AdamW 初始学习率 0.001，推理与训练均需对 128、139 与 154 帧重采样长度及全部有效偏移求最小重建，含大段非发声的窗被直接丢弃而未端到端处理，原文未开展人工主观听测。

**适用边界与深读导览：** 结论成立前提是输入为经置信度过滤与至多 2 帧插值后的稠密连续轮廓，含大段非发声的窗被丢弃而未端到端处理，调式案例限于 26.7 小时界面调 Gyemyeonjo 与 8.7 小时羽调 Ujo 的定性对照，跨印度艺术音乐与流行演唱的泛化仅为原理性展望。有代码库与音频示例页可对照试听原型轮廓与原轮廓的形状对应。深读值得核查同一码本为何在时间对齐下最稳定而在加入音高偏移与音域缩放后分类更准，以及单个 token 如何在音高序列相同时仅凭装饰振动宽度区分调式。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 123. [潜在空间中边估计失真边复原的音乐修复](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-525-af39439515/)

> 英文题目：*[Music Restoration via Latent Operator Optimization and Diffusion Model Priors](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-525-af39439515/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_525.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1rN2ikkGviA6yZFu_V-PdCFjGxYfkii9U&export=download)

👥 **作者与机构**

- Michal Švento：Dept. of Telecommunications, Brno University of Technology, Czech Republic
- Eloi Moliner：Acoustic Lab, Dept. of Information and Communications Engineering, Aalto University, Finland
- Valtteri Kallinen：Acoustic Lab, Dept. of Information and Communications Engineering, Aalto University, Finland
- Lauri Juvela：Acoustic Lab, Dept. of Information and Communications Engineering, Aalto University, Finland
- Vesa Välimäki：Acoustic Lab, Dept. of Information and Communications Engineering, Aalto University, Finland
- Pavel Rajmic：Dept. of Telecommunications, Brno University of Technology, Czech Republic

📌 **核心摘要**

**问题与瓶颈：** 音乐修复指从经未知效果链或损伤处理的观测波形中恢复未处理的干净波形。主流监督路线需成对干净与失真数据并预设失真族，在串并联均衡、压缩、混响、延迟、削波与编解码损伤构成的复杂链路上难以穷举，对无干净参考的历史录音更无法仿真。把修复看作盲逆问题的无监督路线可用干净音频训练的扩散模型作先验并联合估计失真参数，但已有方法多限定在线性房间脉冲响应或特定非线性族，缺乏对任意未知处理链的通用测试时自适应框架。

**核心思路与方法架构：** 核心直觉是把盲期望最大化推理整体搬到冻结音频自编码器潜在空间，用紧凑可学习潜在算子加残差代替波形域物理算子，并以无条件潜在扩散模型将估计拉回干净流形。沿一条样本看，单声道波形经编码器变为 128 × 64 矩阵，对应约 12 Hz 时间率与 64 通道，扩散逆过程经 300 步从高噪声向零噪声去噪，每步先由去噪器给出干净潜在估计，再用 10 次 AdamW 迭代拟合潜在算子与残差以解释观测潜在，最后沿后验分数作一步欧拉更新，所得潜在经解码器回到波形。潜在算子为 3 层带偏置低秩因果一维卷积，核长 3，通道 64，中间秩 12，带 ReLU 与残差连接，约 9.4 k 参数；扩散主干推理时冻结，仅算子与残差逐输入更新，全段离线处理，直击未知链路无法预先建模的根因。

**关键实验与核心代价：** 在歌声效果去除同一划分下，歌手身份 (Singer-ID) 嵌入成对余弦距离 (cosine distance, CD ↓) 上 LOUDAR 为 3.45，低于失真输入的 46.24，也低于 Apollo 的 9.54 和条件潜在扩散模型的 5.18，表明音色保持最稳。在同一歌声基准同一划分下，CLAP 嵌入成对余弦距离 (CD ↓) 上 LOUDAR 为 6.81，低于失真输入的 18.59，但高于最强可比监督基线 Apollo 的 3.18，客观上并未反超。在吉他干声恢复同一划分下，FxEnc++ 成对余弦距离上 LOUDAR 为 19.96，低于失真输入的 33.43 和条件模型的 20.69。人工 MUSHRA (0 到 100 分，越高越好) 与上述距离出现背离，LOUDAR 在听感上显著高于 Apollo (p = 0.002)。主要代价是 300 步逆过程乘每步 10 次算子优化，且客观指标受自编码器引入的相位与重建误差影响。

**适用边界与深读导览：** 结论仅在自编码器能可靠编码失真观测、扩散先验覆盖目标音色与语言、加性噪声不主导观测时成立，重度削波外英文泛化、强加性噪声与弱表示信号下不可靠。深读应紧扣潜在算子容量控制与扩散先验拉回之间的保真度权衡，核查同一任务划分下成对精度与分布一致性为何分离，以及无消融时残差项是否吸收了应由算子解释的结构。

🔗 **开源资源**

- 论文所列链接：<https://michalsvento.github.io/loudar/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 124. [双时间表示如何支撑交互式歌唱转录的校正](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-7-3f6a009be1/)

> 英文题目：*[Dual-Time Representation Framework for Interactive Music Transcription](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-7-3f6a009be1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [用户研究](/audio-research-portal/papers/?concept=method.user-study)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.5/10 | 清晰度 6.8/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_7.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=15xFj8Ci_lieC_IFMyIrpIi70YFwqj1Xs&export=download)

👥 **作者与机构**

- Yu Sugimoto：Kyushu University, Japan
- Ryo Nishikimi：NTT, Inc., Japan
- Eita Nakamura：Kyushu University, Japan

📌 **核心摘要**

**问题与瓶颈：** 自动歌声转谱以流行乐队音乐中主唱声部音频为输入，输出带音高与起止时间的音符序列，人工校正常为表演分析与音乐训练所必需。现有交互式音乐转谱多采用以秒计量的物理时间表示，能精确记录实际演奏偏差，却不利于乐谱排版并增加用户理解音乐结构的认知负担。以拍计量的节拍时间更贴近乐谱，以一拍内最小细分 tatum 为单位并显式表示拍与下拍，但其与物理时间序列相互依赖，理想的联合估计与校正尚未解决。根本困难在于乐谱中合理的节奏型需统计知识约束，而演奏表情与物理噪声又使实际物理时间偏离理想值，分离的节拍跟踪与节奏量化流程难以支撑跨域一致编辑。

**核心思路与方法架构：** 与最接近的先做音频到 MIDI 转谱再做简单最近邻量化的基线相比，本文增量在于引入双时间表示数据结构统一存放节拍标注、节拍时间音符序列与物理时间音符序列，并以同一生成模型驱动节奏量化、对齐与候选生成，保留音频到 MIDI 后验与节拍跟踪前端不变。沿一条歌曲样本看，音频频谱图先经音频到 MIDI 模型得到物理时间序列与帧级音高和 onset 后验图，同时经节拍跟踪得到节拍标注，再经节奏量化得到节拍时间序列。用户先校正节拍标注，再校正节拍时间序列得到乐谱数据，最后对齐物理时间序列，任一域的插入、删除、切分、合并、移动与起止移位均受无重叠与非零时值约束并同步更新其余域。理想物理时间由节拍标注线性插值得到，实际物理时间以高斯偏差建模，U 为 12 个 tatum 每拍，onset 与 offset 偏差标准差分别取 50 ms 与 100 ms，交互按离线编辑设计。

**关键实验与核心代价：** 在自采日语流行 551 首的 JBM 测试集上，以 ground-truth 节拍标注评价节拍域 F 值时，A2M [18] + QM 的 COnPOff 为 62.97%，高于同前端配简单量化 QS 的 47.43%。在估计节拍标注下评价编辑距离错误率 MUSTER 时，A2M [18] + QM 的 onset 时间错误率 Eon 为 18.82%，低于 QS 的 31.54%。原论文 Figure 3 的候选数准确率曲线对应文本报告音高、onset 与切分位置用 3 个至 4 个候选可覆盖 90% 正确值，offset 用 4 个候选覆盖约 70%，去掉节拍先验的对照准确率更低。用户研究中 9 名参与者每首 10 min 编辑，物理域 COnPOff 提升在 MTw/C 加对齐条件下为 2.90 ± 0.33 个百分点，略高于物理直接编辑的 2.69 ± 0.62 个百分点，但差异未达统计显著。评价均为转谱准确率与编辑次数，未涉及主观听感指标。代价方面论文仅强调统计模型计算成本低适合交互，未给出实测延迟、吞吐或显存数值。

**适用边界与深读导览：** 结论成立前提为日语流行主唱单声部、U 为 12 且节拍标注可靠或由 BeatThis [12] 估计，未覆盖复调与多声轨，插入与删除类错误仍难仅靠模型解决。作者推测的找错耗时大与候选联合属性扩展属尚未验证的方向，与实测的对齐与候选收益需区分看待。值得深读的线索是生成模型中的节拍先验为何大幅改善 onset 而对 offset 改善有限，以及节拍编辑加候选的 F 值增益为何未能转化为显著差异，可对照原论文 Figure 2 的错误构成与原论文 Figure 5 的操作频次分布核查。

🔗 **开源资源**

- 论文所列链接：<https://ice.inf.kyushu-u.ac.jp/demo/dtr-imt/index.html> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 125. [演奏法与力度双控的高保真小提琴合成](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-74-ec27469f1c/)

> 英文题目：*[VIOLET: High-Fidelity Violin Synthesis with Techniques and Dynamics](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-74-ec27469f1c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_74.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1LLO926rRrLCzW0NI8kU8VfzqSgxM03s2&export=download)

👥 **作者与机构**

- Baotong Tian：University of Rochester, USA
- Cynthia Lu：University of Rochester, USA
- Vincent K.M. Cheung：Sony Computer Science Laboratories, Tokyo, Japan
- Ting-Kang Wang：National Taiwan University, Taiwan
- Jonathan Churchill：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiyao Duan：University of Rochester, USA

📌 **核心摘要**

**问题与瓶颈：** 小提琴合成的输入是 MIDI 音符、演奏技法与连续力度曲线，输出是 48 kHz 高保真音频。与主要在音符起始时刻决定表现的钢琴不同，弓弦乐器在音符持续时间内连续塑造音高、振幅、频谱与包络，且多种技法强烈改变发音与音色。当前制作仍依赖采样库与虚拟乐器（Virtual Instrument，VI），需要密集键位切换与控制曲线并以拼接插值近似技法过渡，存储大且编程繁琐，快速变化的表情参数易产生可闻不连续。已有神经方法集中于钢琴，最接近的小提琴基线 ViolinDiff 采用两阶段弯音预测再合成梅尔频谱，质量低于采样库且缺乏对技法与力度的显式细粒度控制。

**核心思路与方法架构：** 与最接近基线的实质增量是保留符号到音频的生成目标，改用隐空间扩散 Transformer（Diffusion Transformer，DiT，作用是在隐序列上建模长时依赖的去噪骨干）加整流流（rectified flow，作用是以直线插值路径学习连续速度场以适配连续声学）替代两阶段弯音路线，并新增时间对齐的局部条件注入。48 kHz 单声道波形先由描述符音频编解码器变分自编码器（Descript Audio Codec VAE，DACVAE，作用是将波形压缩为紧凑隐表示以降低长序列成本）的编码器映射为 25 Hz 隐序列，即每 40 ms 一帧，解码器再将生成隐序列还原为 48 kHz 音频。三路控制与音频时间对齐，MIDI 为从 G3 到 A7 的二值钢琴卷帘，12 种技法组成同持续时间的技法卷帘，力度取连续控制器 1（Continuous Controller 1，CC1，作用是承载随时间变化的力度信息）的 0 到 127 取值归一化到 [0, 1] 后零阶保持插值为分段常数曲线。MIDI 经一维因果卷积下采样到隐帧率，技法直接下采样，力度经线性层投影，得到形状均为 T × D 的控制嵌入，再经自适应层归一化（Adaptive Layer Normalization，AdaLN，作用是按条件逐帧预测缩放平移与门控以调制 Transformer 计算）与全局扩散步嵌入相加后注入，第一阶段微调后的编解码器在第二阶段冻结，推理以 50% 重叠分窗独立去噪后用 Hann 窗交叠相加，当前为离线渲染。

**关键实验与核心代价：** 在 CSV-TD 测试集上，感知分布匹配指标弗雷歇音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）上 VIOLET 完整版为 0.513，低于 ViolinDiff 的 0.668，接近虚拟乐器参考的 0.428。力度可控性以合成音频均方根值（Root Mean Square，RMS，单位 dB）与输入力度均值的 Spearman 等级相关 ρ（越高越好 ↑）衡量，VIOLET 完整版为 0.631，而去除条件的消融版 VIOLET（w/o Cond）仅为 0.025，表明力度变化由显式条件驱动。MIDI 跟随性以 50 ms 容差起始音高 F1（越高越好 ↑）衡量，VIOLET 完整版为 0.821，高于 ViolinDiff 的 0.793，低于虚拟乐器参考的 0.884。人工主观评价由 15 名职业乐手或高度熟悉小提琴技法者完成 1 到 5 分 Likert 评分（越高越好 ↑），未使用神经代理指标，多技法段落中 VIOLET 在技法清晰度与音频质量上均高于 ViolinDiff，配对符号检验均为 p < 0.001，而与虚拟乐器差异不显著，对应 p = 0.152、p = 0.134 与 p = 0.053。最显著代价是采样与训练开销，推理在 1 张 A100 GPU 上以 30 步 Euler 采样生成 10 s 音频需 2.3 s，即实时因子（Real-Time Factor，RTF，越低越好 ↓）为 0.23，训练在 2 张 A100 GPU 上以批量 32 累积 4 批共 100000 步耗时约 4 天，论文脚注声明代码、试听页与数据集在 GitHub 链接可获取，本分析未验证可达性。

**适用边界与深读导览：** 结论成立前提是 CSV-TD 合成测试与 7 种常见技法子集，作者明确提醒合成测试偏向合成训练模型，且真实语料规模有限、技法分配按时长启发式给出而非音乐化设计，因此基本渲染正确性之外的自然度与真实演奏泛化证据仍弱。长时多技法过渡稳定性接近虚拟乐器，但单技法音频质量与力度跟随仍逊于虚拟乐器，短促发音中 spiccato 易与 staccato 混淆，部署仍为离线分窗而非实测实时系统。有试听意向的读者可按论文声明的 GitHub 页对照试听现象与基线差异，深读时值得重点核查局部 AdaLN 相加与组合无分类器引导如何分离技法与力度各自的贡献，以及合成数据主导训练在真实录音参考下的分布距离是否依然成立。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 126. [乌德琴指板上的微分音：统一表示、跨传统语料与可听可见播放器](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-198-857c243258/)

> 英文题目：*[OudTabs: An Interactive Microtonal Tablature Platform for Cross-Tradition Oud Repertoires](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-198-857c243258/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **应用**：[教育](/audio-research-portal/papers/?concept=application.education)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 5.8/10 | 清晰度 6.8/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_198.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1at7VUay-S_D2BptTIqHT_86PdEV42ItY&export=download)

👥 **作者与机构**

- Anıl Tuncel：Independent Researcher, Geneva, Switzerland

📌 **核心摘要**

**问题与瓶颈：** 乌德曲目研究的对象是无品拨弦上的连续微分音高与口传乐句，输入为各传统异构符号编码，期望输出为可听、可看、可演奏的统一指板动作与调式语境。玛卡姆 (makam，调式框架) 由音高骨架与赛义尔 (seyir，习惯性旋律进行) 共同定义，而基于五线谱的改写通常只近似记录前者并丢失后者。实证音高测量显示，演奏中的玛卡姆音准持续偏离以逗号理论为基础的 53 平均律网格，1932 年开罗大会推广的 24 平均律方案亦未能覆盖地域性演奏差异，使五线谱成为丢失决定性信息的损耗编码器。无品弦的停弦位置连续可变，曲目长期依赖师徒口传耳授学习装饰与乐句，缺乏与西方拨弦乐器对等的数字化跟弹基础设施。

**核心思路与方法架构：** 与保留某一记谱理论的转写路线不同，OudTabs 改用乐器自身作为共享计算层，保留各传统原生音律与调式词汇，仅将异构音高统一投影到同一指板坐标。以 SymbTr 中一首土耳其玛卡姆乐曲的一个 Koma53 整数音为例，先经标准 MIDI 与音分映射归一化为频率 f，再按 \(ps = 12 \log_2(f / f_s)\) 计算相对空弦频率 \(f_s\) 的弦上位置，其中 \(ps\) 以半音 (100 音分) 为 1 个单位，显示值 1.7 即 170 音分，理想弦模型再给出归一化按弦距离 \(x_s = 1 - f_s / f\)。参考定弦为 D4 - A3 - E3 - B2 - F#2，系统从高音弦向低音弦扫描候选弦，对 2 至 5 弦仅接受 -0.2 ≤ \(ps\) ≤ 5，对 1 弦接受 \(ps\) ≥ -0.2，取首个满足者得到确定性规范投影，偏好空弦与低把位以提供稳定音高地标。最终每音存为弦、位置、时值三元组并附加 makam、usul、dastgah、tab‘、nawba 等原生元数据与来源信息，同一音分值同时驱动可视指板与音频，播放器另提供浏览筛选、速度控制、循环区间、备用调弦、移调与音符高亮，全程为离线符号转换与播放，无模型训练与参数更新。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果。统一指板层上的音高与指板分布分析均为描述性呈现，未设置与最强可比基线的同任务对比、消融对照与统计检验，教学有效性亦明确为设计假设而非实验结论。计算代价方面，系统为确定性规则映射与同步播放的离线符号转换，全程无模型训练与参数更新，原文未披露推理时延、RTF 或显存占用，分析脚本据称随语料存档发布以复现附图。

**适用边界与深读导览：** 结论成立依赖开源符号数据的音高精度与确定性选弦规则，指板地理与难度分层描述的是该规则输出而非实测演奏指法，阿塞拜疆木卡姆、乌兹别克与维吾尔木卡姆、伊拉克玛卡姆及多数阿拉伯曲目因缺乏同规模开放符号语料而未覆盖。可在 www.oudtabs.com 交互页面对照试听目标微分音与指板位置是否一致，但个体演奏在指法、音准、时值、装饰与乐句上自然存在超出系统显示的细节。值得深读的是统一指板层在保留原生调式词汇的同时，如何以同一音分动作同时支撑可视化、发声与跨传统可比性，以及其启发式选弦与难度合成在多大程度上影响分布形态。

🔗 **开源资源**

- 论文所列链接：<https://www.oudtabs.com/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 127. [不用训练数据的鼓声数字孪生：正向合成与反向分解如何共用一套振膜模态](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-208-ba526b2ff9/)

> 英文题目：*[Interpretable Inverse Acoustic Modeling of Percussion via Physics-Guided Spectral Decomposition](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-208-ba526b2ff9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation)；[声学响应预测](/audio-research-portal/papers/?concept=task.acoustic-response-prediction)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 6.6/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_208.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1hrRyvl0yR7-pccJkqUwzTpAT-mSYwaRT&export=download)

👥 **作者与机构**

- Rajeev Rajan：机构信息未能从会议 PDF 纯文本可靠映射
- Kevin Benty：机构信息未能从会议 PDF 纯文本可靠映射
- Athul Joe Joseph Palliparambil：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 研究对象是南印度膜振动打击乐 Chenda 的声音合成与参数反演，输入为膜张力、密度分布与敲击位置等物理参数，输出为时域打击声信号，反向则从观测音频推断张力、敲击半径与壳体形状。现有神经鼓合成虽能高质量生成，却依赖训练数据且物理可解释性有限，无法直接操控张力与几何并保证声学一致。Chenda 因非均匀膜负载与壳体结构差异呈现密集甚至简并的本征模，圆形对称下多个模频率重合或紧邻，导致逆问题病态与模跳变。早期膜振动物理与模态传递函数工作未形成可双向闭环的计算框架，缺乏免训练且同时支撑可控合成与参数校准的统一表示。

**核心思路与方法架构：** 与把物理模型仅作合成器或把神经网络作黑盒映射的最接近基线相比，实质增量在于把同一组非均匀膜本征模同时用作合成引擎与分析基底，形成免训练双向闭环，保留傅里叶 - 切比雪夫配点求解与瑞利阻尼物理结构，仅新增闭式岭回归与迭代频率校准完成对齐。物理引导谱分解 (Physics-Guided Spectral Decomposition， PGSD) 的用途是从观测音频对齐物理模型并估计模态幅度与物理参数，是逆向核心。前向先由半径 R = 0.125 m、张力 T 与密度分布求解广义特征问题得到本征频率与振型，再按瑞利阻尼与敲击位置加权合成阻尼正弦叠加，逆向则用参考张力下计算的 18 阶时域基矩阵投影观测信号，经尺度自适应岭回归得到闭式模态幅度，并在残差谱峰引导下迭代修正频率与阻尼。本文无训练过程故无训练目标，推理动作是给定基矩阵求解模态幅度并精化频率与位置，迭代停止条件为最多 14 次或 ΔR2 < 10-6。全部参数均为物理推导所得，可训练参数量为 0，无冻结与更新划分，3.0 s 窗离线处理可使用完整信号，不满足严格因果与流式约束。

**关键实验与核心代价：** 在 50 个真实 Chenda 敲击事件的重建比较中，PGSD 的平均决定系数 (R2，越高越好 ↑) 为 0.70，高于正弦建模的 0.59。在同一划分下 PGSD 的人工主观平均意见分 (MOS，越高越好 ↑，20 名听众 1 - 5 分制) 为 3.69 ± 0.10，高于正弦建模的 3.08 ± 0.17，客观与主观排序一致且未使用 UTMOS 或 DNSMOS 等神经代理指标。谱滤波消融使真实录音平均 R2 从 0.65 变为 0.70，峰值在 hand-half 敲击达 0.8152，高频敲击增益较大而手击增益较小。合成 75 样本张力估计中椭圆几何平均误差为 0.32%，低于圆柱几何的 4.41%，后者在 3,800 N/m 以上出现模跳变失败，单次推理 wall-clock 时间在标准笔记本上小于 0.5 s。

**适用边界与深读导览：** 结论成立依赖于低频平滑衰减激励假设与约 2 kHz 低通预处理，模型与真实边界条件失配时仍需谱峰初始化补偿，未覆盖宽乐器类泛化与实时部署验证，可对照论文所附仓库中的合成与重建音频示例核对主观现象与基线差异。值得深读的是非对称加载如何解除频率简并并决定张力估计成败，以及滤波与初始化在多大程度上掩盖了模型失配而非消除失配本身。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 128. [埃塞俄比亚基尼特调式是否符合演唱现实](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-39-1528a66454/)

> 英文题目：*[Investigating Ethiopian Kiñit in Secular Music: A Self-Supervised Learning and Computational Analysis](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-39-1528a66454/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_39.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1XKfS8UskDO2nJA1tVIqAyJFKWkTaSjK3&export=download)

👥 **作者与机构**

- Berihu Yohannes Tesfay：Social Networks and Human-Centered Computing, Taiwan International Graduate Program Institute of Information Science, Academia Sinica, Taiwan；Institute of Information Systems and Applications, National Tsing Hua University, Taiwan；Mekelle University, Ethiopia
- Cheng-Hsin Hsu：Department of Computer Science, National Tsing Hua University, Taiwan
- Samuel Redie Fishatsion：Mekelle University, Ethiopia
- Li Su：Social Networks and Human-Centered Computing, Taiwan International Graduate Program Institute of Information Science, Academia Sinica, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 埃塞俄比亚世俗音乐的 Kiñit 指确立歌曲音阶与调性框架的调式体系，常用四模式理论将其归纳为 Ambassel、Anchihoye、Bati、Tizita 四个主家族及下属变体，每种对应一组五声音阶音级集合。该理论多以西方记谱转写描述，与实际演唱实践衔接不足，且存在 Bati 大调与小调等音阶定义分歧与微分音现象，难以在固定主音框架内解释演唱中的音高游移。传统音高直方图把旋律时间维度压缩为统计分布，难以保留时序进行，而黑箱分类虽能判别调式却无法指出决定性旋律片段，导致三个问题悬而未决：四分类是否反映声学现实、微分音层面音阶如何确立、音阶是否随年代演化。

**核心思路与方法架构：** 与最接近的韩国 Tori 自监督基线相比，本文保留基于音高轮廓的对比学习编码器，增量在于引入梯度加权类激活映射（Grad-CAM, Gradient-weighted Class Activation Mapping）的显著性筛选与跳元模式挖掘，把调式分析转化为显著音符上的音程合法性检验。单条样本链路为混合录音先经 Demucs 分离出人声，再由 CREPE 以 10 ms 即 100 Hz 帧率估计基频 F0 并给出每帧 0 至 1 置信度。该轮廓降采样至 20 Hz 后，30 秒随机裁剪对应 600 步，送入卷积编码器得到 256 维嵌入。训练阶段在 1,429 个录音上用三元组损失学习，使锚点与正样本余弦相似度高于与 8 个负样本的相似度，间隔为 0.4。微调阶段冻结编码器，仅训练轻量卷积分类器判别四个主模式，推理时再用 Grad-CAM 反向传播至末卷积层得到时间显著图，取激活最高的 10 个音符段量化为 MIDI 并映射到以专家标注主音为基准的音级。该设计为离线整曲分析，不作流式因果约束，直接针对时序坍缩与不可解释问题。

**关键实验与核心代价：** 在 370 个专家验证录音的 80/20 划分上，四主模式分类准确率方面，监督基线为 66.22%，SSL 微调原始版本为 70.27%，而经 Grad-CAM 筛选帧的版本为 82.70%，高于前两者，但作者明确该版本已利用标签选帧，仅用于验证管线而非公平分类改进。模式定义能力方面，Grad-CAM 挖掘的音程合法率为 98.89%，高于随机选择的 80.36%，也高于直接频繁模式的 47.40% 与有监督 ReliefF 选择的 51.67%，且跨方法重叠仅 21.67%、20.83% 与 0.83%，表明其捕获到更贴合调式理论的特有进行。年代演化方面，全部模式出现与其平均音分偏差随发行年份回归得到 r = -0.1175、p = 0.0014，正文另写 p < 0.01，两处口径一致，均指向随时间减小的微弱趋势，提示微分音偏离随时间减小。主要代价是 SSL 原始嵌入在 UMAP 中高度重叠，须依赖有监督显著性才能分离。三元组因三音模式频次过低仅分析二元组。音分分布方差大且偶发双峰，可能混入基频估计伪影。

**适用边界与深读导览：** 结论仅在埃塞俄比亚世俗人声录音、专家主音标注可靠、Demucs 与 CREPE 在当地乐器与唱法上基本有效的前提下成立，未覆盖圣咏、器乐独奏或无主音标注场景，也未验证 tonal-shifted 是否确为调中心移动，作者将其列为待音乐学验证的假设。本文无人工主观听测，仅用音分与分类指标作声学证据。下文值得盯住 Grad-CAM 显著区如何把看似离调的二元组经移调变为调内，以及微分音方差随年代收窄是否真与西方乐器与教学渗透有关。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Berihu1/Ethiopian-kinit-analysis> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/Ethio2021/EMIR_Dataset_V1> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 129. [自动混音的两阶段分解为何有效](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-523-bd36fe3edc/)

> 英文题目：*[Understanding Automatic Mixing: A Subtask-Oriented Analysis of Two-Stage Mixing System](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-523-bd36fe3edc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) → [音乐混音](/audio-research-portal/papers/?concept=task.music-mixing)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.2/10 | 技术严谨 7.3/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_523.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=14R_5YNuAk5YJxdDGkwS9pluC1yldUGKR&export=download)

👥 **作者与机构**

- Jinjie Shi：Queen Mary University of London, United Kingdom
- Wei Hua：Guangxi Arts University, China
- Kunzhu Xie：Wuhan University of Communications, China
- Make Li：Xinghai Conservatory of Music, China
- Yuchen Liu：University College London, United Kingdom
- Joshua Reiss：Queen Mary University of London, United Kingdom

📌 **核心摘要**

**问题与瓶颈：** 自动混音 (automatic mixing) 指将多轨录音转换为听感连贯、平衡且风格一致的终混，输入为 N 条分轨波形，输出为一路成品。真实制作常含 20 条以上分轨与多样乐器，轨间存在电平、频谱、动态与空间强耦合，单级全混音 (full-mix) 模型需同时处理局部平衡与全局协调。两阶段系统将组内处理与组间混音分离，但已有增益究竟来自更强部件模型还是任务分解本身并不清楚，这构成待检验的因果缺口。

**核心思路与方法架构：** 本文不提出新混音系统，而是以两阶段框架为分析支架，保留组间模型不变，仅将其输入替换为分组与组内处理得到的组级干声，以隔离分解本身效应。设分组函数 g 将分轨划为功能组，组内处理器 Fintra 在组内平衡得到组干声集合 S，再由组间模型 Finter 统筹为终混 y，单级对照则由全混音模型 Ffull 直接由全部原始分轨生成 y。分组比较 4 组基线、自设计的 7 组混音导向分组与按乐器名聚类的乐器分组，组内与组间处理器比较免训练规则方法 ELL (equal local loudness)、预测增益与均衡与压缩与声像参数的可微调音台 Diff-MST (differentiable mixing style transfer) 与条件生成式 MEGAMI (generative model of effect embeddings)，另设仅做公共预处理的 NoMix 为未处理对照。MEGAMI 直接使用公开发布检查点，未重新训练，该检查点训练样本至多含 14 轨，Transformer 结构本身不固有限制。

**关键实验与核心代价：** 全部听测使用 Cambridge Multitrack Library 的 3 个密集流行与摇滚片段，分别约含 23 条、24 条与 27 条分轨，每项长约 15 秒，选中曲目据称与 Diff-MST 和 MEGAMI 训练数据无重叠。指标为连续 1–100 混音质量量表的人工主观评分，统计为按条目配对的配对 t 检验加 FDR-BH 校正，报告校正后 q 值、配对 Cohen's dz 与配对听众条目观测数 n。26 名参与者中 19 名完成全部条目，经隐藏重复可靠性筛选保留 18 名，共 1170 个有效评分。组内任务上 ELL 为 61.08，MEGAMI 为 55.47，差异不显著，q = 0.2623，而 MEGAMI 显著高于 Diff-MST 的 21.36，q = 1.64e-09。分组误差效应显著而响度对照经校正后不显著，全混音上 2S-MEGAMI 为 61.57，高于 MEGAMI 的 54.65，q = 0.0426，2S-Diff-MST 为 28.69，高于 Diff-MST 的 19.44，q = 7.25e-04。主要代价是分组与阶段衔接按预定规则人工执行，未形成自动功能分组与统一端到端应用，原文未披露训练与推理耗时、参数量、显存占用与时延实测。

**适用边界与深读导览：** 结论成立依赖于密集编曲、人工分组正确、组内以 ELL 平衡且听众能分辨平衡与清晰度等技术细节的评估条件，未覆盖稀疏编曲、其他风格、自动分组失效或普通听众偏好场景。论文脚注给出代码与音频示例在线项目页面，可对照试听分组不当与两阶段改善的听感差异，不宜仅凭均值推断普适优劣。值得深读的是局部平衡目标与全局协调目标何以需要不同模型形式，以及分组结构误差为何比响度关系误差更难被下游补偿。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 130. [考级专家标签与免费谱库的跨库对齐](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-530-62bea1a800/)

> 英文题目：*[MetaMatch: Reconciling Metadata for Aggregating Music Difficulty Annotations](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-530-62bea1a800/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[实体链接与消歧](/audio-research-portal/papers/?concept=task.entity-linking)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)
- **科学主题**：[音乐信息检索](/audio-research-portal/papers/?concept=scientific_topic.music-information)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_530.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1eKUWn6AwCYsbuJgX5o4kE6um_-6cXqsV&export=download)

👥 **作者与机构**

- Megan E. Finch：Durham University, UK
- Chris G. Willcocks：Durham University, UK
- Mark R. H. Gotham：King’s College London, UK

📌 **核心摘要**

**问题与瓶颈：** 研究对象是考试委员会曲目名单中的专家难度标签与 IMSLP 谱库乐谱的跨库链接，输入为曲名、作曲家或改编者、收录书册、乐器与等级等半结构化元数据，输出为指向同一音乐作品的跨库标识对应。现有以 Wikidata 为单一主干的调和在作品无对应条目时无法建桥，不同库对专辑、单曲、乐章与变奏集合的拆分粒度不一，使二分类的是否同一实体判定无法表达部分包含关系。库间直接两两比对又因别名缺失与候选膨胀难以扩展到多库大规模场景。

**核心思路与方法架构：** 与最接近的单主干调和相比，增量是保留 OpenRefine 作曲家调和的同时，改用 Wikidata 与 MusicBrainz 多主干路由加四类关系分类。以 Chaconne 条目为例，标题 Chaconne、作曲家 Handel 与书册 Classics to Moderns Book 4 先经作曲家调和过滤出同作曲家候选，检索阶段用嵌入余弦相似度排序取前列候选，推理阶段用少样本提示把每对描述分类为精确匹配、部分属于、包含或无匹配。作曲家阶段沿用 OpenRefine Reconciliation API 加音乐相关职业过滤，全程未做微调训练，仅做推理时分类。该设计直击主干缺失与粒度分歧两个根因。

**关键实验与核心代价：** 在 5,057 个作曲家调和成功的钢琴条目上，MusicBrainz（MB）任意匹配 3,304 个的 65.3% 高于 IMSLP 的 2,389 个的 47.2%，其中 IMSLP 精确匹配 954 个的 18.9% 低于部分属于 1,427 个的 28.2%，而 MB 精确匹配 2,331 个的 46.1% 高于部分属于 782 个的 15.5%，反映 IMSLP 以全集建条目的结构特点。在人工标注的 MB 评测集（n = 1,600）四分类上，原文指标 Acc 显示 Opus 4.8 为 0.84，高于最强可比基线 Haiku 4.5 的 0.66。在 IMSLP 评测集（n = 479）四分类上，原文指标 Acc 显示 Opus 4.8 为 0.87，高于 Vote-All 的 0.84。开放权重中 Qwen3.5-4B 的原文指标检测 F1 最高，MB 为 0.87，IMSLP 为 0.88。主导代价是全两两比对不可行，故先按作曲家过滤再取 k = 30 候选，全量匹配用 Qwen3.5-9B 产生，作者说明未来宜用更强模型重跑以提高可靠性。

**适用边界与深读导览：** 结论成立前提是作曲家可调和且版本差异可忽略，未覆盖改编版本不同的失配场景，总体 82.7% 条目无改编者署名，钢琴与声乐 95% 无署名仍不保证 IMSLP 谱面为同一版本，Scarlatti 与 Loeillet 等欠指定作曲家实例已显示失效。管线、数据集与代码已在发布页公开可对照核查匹配实例，未涉及听感评测故无主客观听测可比。值得细查的是作曲家先过滤带来的可扩展性与改编层失配风险之间的权衡，以及弱监督一致率仅在有人工链接的知名作曲家子集上可算对整体可靠性的指示限度。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 131. [幕后网络如何获得数字存在](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-459-8fbaf441b5/)

> 英文题目：*[Digital Existence as Ontological Intervention: Backstage Networks in Postwar Taiwanese Popular Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-459-8fbaf441b5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 6.3/10 | 清晰度 6.8/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_459.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=13alsZefVGq5051bsrsKSAczfazGVCUqB&export=download)

👥 **作者与机构**

- Ming Cheng：Institute of Information Science, Academia Sinica, Taipei, Taiwan
- Yung-Chuan Chang：Institute of Information Science, Academia Sinica, Taipei, Taiwan
- Chien-Chang Yang：Graduate Institute of Musicology, National Taiwan University, Taipei, Taiwan
- Li Su：Institute of Information Science, Academia Sinica, Taipei, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 流行音乐史与音乐信息检索长期围绕前台明星组织，推荐与热曲预测依赖歌手与歌曲名，而编曲者、乐手与录音工程师等幕后劳动者因衬套署名从未系统数字化而缺席数据集与研究问题。技术上，1957 年至 1991 年台湾黑胶衬套异构版式混合多文字与多方向，使传统光学字符识别表现差，概念上录音技术常被视为中性工具，幕后工作被看作可替换执行，进一步遮蔽其能动性。作者借用 Born 对批判性音乐信息检索的呼吁，主张对从未被编码的主体而言，缺席元数据即等同于从历史中抹除，将其写入计算数据库本身即是赋予数字存在的本体论干预。

**核心思路与方法架构：** 与服务商业或分类的既有网络研究及仅做遗产本体建模的路线不同，本文以劳工史问题为起点，用社会网络分析重建真实协作关系，并以声学嵌入检验其声音后果。档案侧对 1122 张唱片衬套扫描图像先做光学字符识别，再由大语言模型结合上下文纠错，随后解析为人物或机构、角色与专辑三元组，交叉核对发行年份，消解笔名与多文字拼写变体，最后归入 15 类人物角色与 5 类机构类型，共得到 3688 个主体。声学侧对另行组建的 960 首曲目经 Hybrid Demucs 去除人声以保留幕后器乐干声，送入 MERT-330M 提取高维嵌入并经 UMAP 投影，协作网络则按 5 年滑动窗口投影为加权共现图并计算整体整合与桥接指标，全程为离线档案分析，训练冻结与更新边界原文未说明。

**关键实验与核心代价：** 在 1957 年至 1991 年五年滑动窗口网络上，平均聚类系数从 1960 年的 0.75 降至 1978 年之后的 0.05 以下，最大连通分量占比在 1976 年前后跨越 0.95 并稳定近 1.0，Louvain 模块度从 1970 年代初的 0.69 降至 1980 年的 0.51，三者同步转向被视为结构阈值证据。在前 30 位桥接者的角色富集度上，作词人从 1957-1976 年的 1.63 降至 1957-1978 年的 0.69 并进一步降至 1957-1991 年的 0.53，而编曲者从同期的 0.83 升至 2.78 并达到 3.06，个体桥接者陈志远以 178 张专辑、338 位合作者与 0.027 的约束分数低于第二位的 0.030。声学侧去人声嵌入按 1978 年前后分区占据大致不同区域，移除陈志远及其门生作品后重算则分离更清晰，但原文仅为可视化描述，未给出可核对的分离度数值，也无人工主观听测对照，计算代价与推理时延原文未披露。

**适用边界与深读导览：** 结论成立依赖台湾战后特定条件，包括美军俱乐部乐手经历、国语优先政策与 1970 至 1980 年代资本化，多轨技术与市场增长等因素原文承认无法解耦，故仅为联合差异而非单因果证明。档案覆盖不均，高桥接节点密集核查而边缘节点较少，研究版数据集以稳定标识符替代真名，声学语料 1961 年至 2016 年与 PASMA 时段不完全对齐，项目网站提供完整文档可对照核查。深读可紧扣 1978 年阈值是否源于著录完整度变化，以及桥接位置与声音弥散的对应是社会组织塑造音色还是曲目数量优势的投射来检验本体论干预的主张。

🔗 **开源资源**

- 论文所列链接：<https://bkwmt.github.io/PASMA/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 132. [虚拟乐器预设为何难找：四组用户的表达、策略与系统摩擦](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-534-9de5a25113/)

> 英文题目：*["I Just Kept Clicking Until It Hit": Exploring Virtual Instrument Search behavior and Challenges Across User Groups](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-534-9de5a25113/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [用户研究](/audio-research-portal/papers/?concept=method.user-study)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.2/10 | 技术严谨 6.8/10 | 实验充分 6.0/10 | 清晰度 5.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_534.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1UMjnpRDcTIBaSFoNaE456Rb3dBX3j1Yh&export=download)

👥 **作者与机构**

- Subeen Kim：Graduate School of Convergence Science and Technology, Seoul National University
- Eunsik Shin：Graduate School of Convergence Science and Technology, Seoul National University
- Woojae Cho：Graduate School of Convergence Science and Technology, Seoul National University
- Kyogu Lee：Graduate School of Convergence Science and Technology, Seoul National University

📌 **核心摘要**

**问题与瓶颈：** 虚拟工作室技术乐器（Virtual Studio Technology instruments, VSTi）预设检索的输入是用户心中模糊的声音意象与类别线索，输出是从数十至上千个预设中选出最匹配的可演奏乐器，而非直接生成一段固定音频。主流路线依赖层级分类与关键词标签，要求用户把亮度、粗糙度等主观听感翻译成系统词表，存在根本错位。同一标签缺乏客观声学锚点，宽泛标签无法区分细粒度音色，诗意化命名更增加理解成本。即使 Ableton 相似声音搜索、Waves COSMOS 与 Splice 相似声音检索等相似度检索出现，仍假设用户能给出受限描述或参考音频，未解决表达多样性与浏览结构僵化问题。

**核心思路与方法架构：** 与最接近的音效或样本检索用户研究相比，本研究的实质增量不是提出新检索算法，而是保留 Alchemy 原有浏览与关键词搜索，转而引入领域知识与检索经验二维分组，并用混合方法追踪表达与行为差异。沿一条具体样本看，参与者听到 Sweet Pop 目标声音并获知类别 Pads–Fast Attack 后，在 50 至 100 个预设的受控范围内用分类浏览与关键词交替查找，在限时五分钟内出声思考并被录屏录音，选中后评价目标相似度与意图匹配度，再写出假设的 ChatGPT 检索提示，最后接受用户体验问卷短版（User Experience Questionnaire-Short, UEQ-S）与任务负荷指数（NASA Task Load Index, NASA-TLX）量表和访谈。本研究无模型训练目标与推理动作，无冻结与更新边界，采样率与帧率等信号张量细节论文未披露，实验为离线实验室条件而非流式部署。

**关键实验与核心代价：** 在五轮目标声音的 Alchemy 预设检索任务中，目标声音修正准确率的 Kruskal-Wallis 检验为 H(3) = 15.128，p = 0.0017，事后 Group IV 高于 Group I（U = 52.0，padj < 0.05），其余配对未报告显著差异。同一任务的感知相似度检验为 H(3) = 14.371，p = 0.0024，事后 Group III 高于 Group I（U = 0.0，padj < 0.05）并高于 Group II（U = 3.5，padj < 0.05）。在共 165 条自由文本提示中，Group IV 声学或制作导向描述占比为 97.5%（原文同时报告非声学描述 67.5%，p < 0.05，两者合计超 100%，提示允许重叠编码），Group I 非声学描述占比为 94.3%（p < 0.05），但声学与非声学编码是否互斥及分母定义原文未明确说明。以标注事件为分母的负面反应占比总体为 46.8%，其中 Group IV 为 28.1%，低于 Group II 的 50.7% 与 Group III 的 49.4%，而 Group I 为 39.3%，其较低负面率并未对应更高效率。最显著代价是探索低效与体验负荷，Group I 随机标注试次占比达 61.8%，混合策略试次挫败感达 47.9%，而 UEQ-S 与 NASA-TLX 均未检出显著组间差异，言语描述有用性与类别评价的事后比较经 Bonferroni 校正后亦无显著配对。

**适用边界与深读导览：** 结论成立前提是 Alchemy 单一环境、类别与子类别固定、每组 50 至 100 个预设、每试次限时五分钟的小样本实验室条件，未覆盖其他数字音频工作站、大规模音色库或生成式工作流，且未实测任何 AI 检索系统。编码一致性为中等水平，Group IV 仅 5 人，非显著结果作者已明确不视为等价。论文未提及可试听演示页。值得深读的线索是翻译瓶颈如何随知识与经验组合改变形态，以及减少无意义摩擦与保留可控探索乐趣之间的权衡如何转化为不同的界面与 AI 支持路径。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 133. [从下指令到听后讲：提示与描述的语言分野与跨文化差异](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-223-94838073bc/)

> 英文题目：*[From Prompting to Describing: A Cross-Cultural Study of Language for AI-Generated Music](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-223-94838073bc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.8/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 3.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_223.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1dBIZPHuhxEkQRC92HTkx7gZk9Es-jRax&export=download)

👥 **作者与机构**

- Sangheon Park：Georgia Institute of Technology, School of Music
- Claire Arthur：Georgia Institute of Technology, School of Music

📌 **核心摘要**

**问题与瓶颈：** 文本到音乐生成指以自然语言提示直接生成音乐音频，现有主流路线在聚合的英语中心语料上训练，优化的是提示到音频的映射，评估却常依赖人耳听后描述，两类语言行为认知来源并不相同。提示是对未听到声音的预期引导，多用流派与故事设定框定方向，描述则是基于听觉体验的总结，更依赖感知与情感词汇，这种结构错位使叙事意图难以留下可恢复的声学痕迹。同时已有数据集偏向英语与西方惯例，而语言是文化的产物，不同人群对同一段音乐的注意与表达可能系统性不同，现有范式能否容纳这种多样性仍不清楚。

**核心思路与方法架构：** 本文直觉是以人工构建的分类框架同时衡量生成意图与感知体验，再沿类别、词汇和向量三层追踪语言在提示到音频再到描述链路中的存续与偏移。沿一条样本看，一条英语提示经 Udio 生成初始 32 秒音频片段后，多名听众各自写下最少 10 个词、目标 10-25 个词的自由描述，研究共配对 200 条真实提示与对应音频，收集英语听众 70 人与韩语听众 78 人的自由描述，其中英语被试与经 Prolific 招募的韩语被试每人听 20 首，无偿韩语志愿者每人听 10 首。分类体系来自真实提示的独立双人编码，形成 Genre、Mood/Emotion、Instrumentation、Music Theory、Timbre、Function 与 Story/Narrative 共 7 类，冻结的 GPT-5.4 仅用于按该体系推理标注每段文本是否出现某类并计算该类词数占单篇总词数的比例，冻结的 Sentence-BERT 仅用于将提示与配对描述编码为向量并取平均余弦相似度作为语义对齐度，全程无生成模型训练，听音与标注均为离线完成。

**关键实验与核心代价：** 在由 200 条英语 Udio 真实提示及其初始 32 秒生成音频构成的配对数据集上，以 Sentence-BERT 平均余弦相似度为语义对齐指标，按每首提示对其全部配对描述取平均后取前后 25% 各 50 首分为高低对齐组进行对照，类别存在率与平均密度显示 Genre 在高对齐组为 100.0% 与 0.373，在低对齐组为 84.0% 与 0.357，存在率高而密度基本持平，说明流派标注本身既不缩小也不扩大语义鸿沟。同一分组下 Story/Narrative 在低对齐组存在率为 80.0% 与密度为 0.452，高于高对齐组的 60.0% 与 0.169，密度差异明显，表明叙事密集的提示更易产生语义失齐。词汇具体性上，提示平均具体性为 3.52，高于配对描述的 3.44，Wilcoxon 配对检验 W = 7907，p = .009，n = 200，但提示具体性与对齐度的相关为 r = -0.014，p = .84，描述具体性与对齐度的相关为 r = -0.101，p = .15，具体性本身并不预测对齐。跨文化比较中英语描述 Genre 密度为 15.2%，高于韩语的 11.8%，而韩语 Mood/Emotion 密度为 16.6%，高于英语的 13.1%，呈现从流派与结构词汇向情感与叙事框架的系统性再分配，代价是叙事意图无声学对应时生成能力无法弥补。

**适用边界与深读导览：** 上述结论仅在英语提示与单一 Udio 系统生成的初始 32 秒片段上成立，多语言提示与低质量或非音乐片段已被人工剔除，英语组与韩语组招募方式不同且无特定组间假设，故跨文化差异应视为探索性而非因果结论。自动标注依赖 GPT-5.4，其选择基于 25 条 Song Describer 提示的人工子集试点比较，分类噪声的下游影响难以完全量化，未覆盖其他生成系统与部署场景。值得深读的线索是流派词以语义邻域而非原词复现的传播方式，以及叙事密度与对齐度之间的结构性负向关系是否在其他系统与人群中依然成立。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 134. [长拍短拍之间：巴尔干歌曲非等时网格如何建模逐循环 timing](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-237-73a82746cd/)

> 英文题目：*[Long, Short, and In Between: Non-Isochronous Models of Timing in Balkan Song Performances](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-237-73a82746cd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **科学主题**：[音乐信息检索](/audio-research-portal/papers/?concept=scientific_topic.music-information)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.8/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 5.2/10 | 清晰度 6.8/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.0/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_237.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Y61qfpew9DxWAmx-B37gDcc6IfhaLUJ1&export=download)

👥 **作者与机构**

- George Sioros：University of Music and Performing Arts Vienna

📌 **核心摘要**

**问题与瓶颈：** 巴尔干阿克萨克节奏每个循环由 tambura 起音标定三拍，每周期为长短短三段拍点间起音间隔，名义 3+2+2 记谱隐含 43:29:29 与固定 2:3 长短关系，但两首歌曲实测平均比例约为 38:29:33 与 44:26:30，且两段名义短拍并不等长。54 个周期中有 44 个周期、48 个周期中有 39 个周期第三拍长于第二拍，平均 Beat-2 / Beat-3 比值分别为 0.91 与 0.86。主流路线以等时网格为基准再记偏差或微观时值，或以均值、比例与位置偏差做统计概括，虽能描述观测，却把结构与变异分离，缺少对逐周期局部变异的紧凑结构与参数化表达，尤其当非等时是组织核心而非装饰层时受限。

**核心思路与方法架构：** 与固定 3+2+2 细分记谱相比，本文保留阿克萨克解释但以可形变的双时值循环替代固定 2:3，离散配置跨周期复用而连续比例逐周期变化。网格由等时形成脉冲向目标脉冲形变得到，周期由 \(N_F\) 个形成拍与 \(N_T\) 个目标拍重合界定，长拍数由余数决定，形变参数 \(S\) 在 0 到 1 之间连续调节长短时长，\(S\) 为 0 时等时，\(S\) 为 1 时拍长为目标周期的整数倍，分布与对齐合并为二进制模式 \(D\)，得到广义表示 \(NI(N_F|N_T, S, D)\)。输入为三个观测起音间隔，算法在满足 \(N_T\) 小于 \(N_F\) 且 \(N_F\) 在 7 到 12 之间的完备网格中为每段分配长拍数与短拍数组成的分解并要求符合 3+2+2 细分，仅当三段预测间隔在 40 ms 容差内存在重叠 \(S\) 区间才保留，先将首个观测起音与首个网格拍固定于 0 ms 再优化 \(S\) 以最小化观测起音与网格拍点间的均方根残差，高于 20 ms 的候选被丢弃，最终跨周期拼接并以每周期独立 \(S\) 加全序列共享偏移做联合拟合，\(N_F\)、\(N_T\) 与 \(D\) 跨周期复用。连续短拍按时邻性成组，组跨度至少 75 ms 的建模约束作用于组而非单个短拍，原文未说明在线或实时设置。

**关键实验与核心代价：** 在 Malka moma va-da kopa 全部 54 个周期的同一全局均方根残差指标下，按拟合误差与结构相似性综合排序的最佳组合为 9.1 ms，略高于同一指标下最强的数值对照即最低排名全覆盖组合的 9.0 ms，同一划分的绝对误差 90 分位数为 15.8 ms，高于对照的 15.3 ms。在 Oi le Kale 全部 48 个周期的同一指标下，最佳组合为 10.1 ms，略高于最低排名组合的 9.9 ms，绝对误差 90 分位数为 18.1 ms，高于对照的 17.5 ms。最佳组合在第一首以 46 个、7 个与 1 个周期的三种分解覆盖全部周期，在第二首以 37 个、7 个与 4 个周期的三种分解覆盖全部周期，残差相近表明排序主要反映结构相似性而非拟合质量差异，逐周期分解大多共享同一长短配置而以比例变化刻画变异，代价是每个周期常有多个可比拟合，区分需依赖民族音乐学约束与拍间事件起音信息，两首歌曲均未安排人工听测。

**适用边界与深读导览：** 结论仅在阿克萨克兼容约束与两首村落舞歌的 54 个与 48 个连续周期内成立，作者明确不把非等时网格或 7/8 记谱当作村落乐手的局内范畴，内部长短顺序如 \(L L SS\) 与 \(L SS L\) 时长相同而拟合等价，须以装饰音标注或感知实验消解，组级 75 ms 约束若改施于单个短拍会得到结构更复杂的解。超出两首歌曲的更大语料、其他地域风格与合奏交互场景尚未验证，极短网格间隔的感知意义与实时部署代价也未测定，性能可能退化，初步无约束搜索更简约但更难作共享组织解释，系统比较超出本文范围。深读时可重点查阅下文关于分解排序权重与网格约束敏感性的讨论，核对长拍差异 5 倍于短拍差异的排序权重如何塑造最佳组合，以及完备网格与部分网格的比例覆盖如何影响对两首歌曲异同的判断。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 135. [以循环约束变化：面向个人语料的人机钢琴即兴框架](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-458-47683afdc3/)

> 英文题目：*[SmartLooper: a Framework for Personalized Human-AI Musical Improvisation](/audio-research-portal/posts/conference-ismir-2026-conference-paper-id-ismir2026-458-47683afdc3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 5.0/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://ismir2026program.ismir.net/poster_458.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1sCQ7do9RH9eVW4KrvUSmCCUzpilpljon&export=download)

👥 **作者与机构**

- Finlay Miller：Faculty of Computer Science, Dalhousie University, Canada
- Sageev Oore：Faculty of Computer Science, Dalhousie University, Canada；Vector Institute, Canada
- Chandramouli Sastry：Faculty of Computer Science, Dalhousie University, Canada
- Marvin da Silva：Faculty of Computer Science, Dalhousie University, Canada
- Sri Harsha Dumpala：Faculty of Computer Science, Dalhousie University, Canada
- Dani Oore：Independent researcher
- Scott Lowe：Vector Institute, Canada

📌 **核心摘要**

**问题与瓶颈：** 任务是实时人机钢琴即兴，输入为演奏者在 MIDI 键盘上的弹奏与 5 秒至 15 秒种子片段，输出为系统在 Disklavier 上持续演奏的演化循环，演奏者在其上叠加即兴。既有路线难以兼顾可预测与趣味性，过于保守则重复乏味，过于发散则无法跟奏，而大型生成模型依赖大规模抓取数据，与个人风格控制和伦理来源冲突。作者试用的手工音高直方图与钢琴卷帘描述子产生了突兀过渡，容易让乐手与听众迷失，这说明需要音乐上更可信的相似度来约束小幅变化。

**核心思路与方法架构：** 与预设和弦网格伴奏或逐时刻生成延续的最接近基线相比，本文的实质增量是保留循环形态并把创造力放在语料遍历上，用预训练 MIDI 编码器的嵌入距离驱动检索式演化。系统先记录带节拍器的种子 s，在个人增强集 D 中用余弦距离找到 Ninit 个近邻并确定初始循环 xinit，再复述接近 xinit 的种子摘录 s' 并经插值过渡到 xinit，随后在当前循环仍在播放时用 FAISS 索引提前算好下一循环，从用户视角看呈现零延迟观感。两个编码器为来自 MIDI 到音频扩散模型的基于 MT3 的音符编码器与 Anticipatory Music Transformer，维度分别为 768 维与 512 维，相对加权由用户配置但融合公式原文未说明，编码器是否冻结原文未提及，核心版本无需语言模型即可运行。合成扩展在离线完成，用在 GigaMIDI 上训练的 MIDI-GPT 的填空模式对连续 5 个片段 ABCDE 遮蔽其一再补全，转调增强为上下至多 ±18 半音，不足 16 个 2 小节循环的音轨不参与生成。

**关键实验与核心代价：** 在同一增强语料内比较过滤前后规模，录制池从过滤前的 8218 个片段变为过滤后的 7908 个片段，合成池从过滤前的 258178 个片段变为过滤后的 2500 个片段，对应原文所述仅保留约 1% 对齐最优样本。录制片段时长为 6.68 ± 1.4 秒，合成片段时长为 6.35 ± 2.7 秒，原文未定义 ± 含义，每轨片段数录制为 47.2 ± 43.6，合成预过滤对应为 1857.3 ± 26.2，± 含义同样未定义。在以用户原始片段经五种退化增强构造的原始对退化二分类代理任务上，集成鉴别器的 F1 为 90.6%，高于最强单退化鉴别器 Add Note 的 80.0%，同表其余单分类器 F1 分别为 73.0%、77.6%、75.7% 与 58.9%。系统已在多城演出 10 小时以上并累计近 1000 名听众，听感证据仅为作者称未经精选的示例视频与一位乐手引言，未提供人工主观 MOS，也未提供 UTMOS 或 DNSMOS 等神经代理指标。

**适用边界与深读导览：** 结论成立前提是基于节拍器录制的律动型个人 MIDI 语料与钢琴语境，其他风格习语、非节拍自由节奏与音频域循环未经验证，大跳变在终版中已减少但仍偶发，暖机 10 秒内有短暂 glitch。部署依赖 MIDI 与 Disklavier 条件，用户可在屏幕上看到排队中的下一片段再被播放，演奏者与系统在键盘高低音区无硬性分界，提前计算带来零延迟观感但无毫秒级延迟或吞吐实测。可对照项目页示例试听循环稳定与渐变现象，但不宜据此推断普适质量。深读时值得紧扣一条线索核查，嵌入距离、随机游走概率与 1% 过滤阈值如何共同决定个性保留与过渡流畅之间的权衡，以及作者关于平滑性的观察在多大程度上可由现有代理分数支撑。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---
