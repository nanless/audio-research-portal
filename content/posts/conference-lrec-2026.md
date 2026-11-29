---
title: "lrec-2026 论文深度解读"
date: 2026-11-29
draft: false
layout: "posts"
paper_digest_pipeline_owned: true
tags: ["案例研究与实践报告","半监督学习","表示探测","病理语音评估","不确定性估计与校准","大语言模型","代码转换","低资源","端到端学习","对比学习","对抗训练","多模态情感极性分析","多模态学习","多任务学习","多语言","发音评估","符号音乐生成","公平性","规则与词典方法","基准测试","基准设计","激活因果干预","教育","聚类与类别匹配","开源工具","可解释性","口音与方言","口语理解","口语意图与槽位识别","流匹配","流式处理","模型集成","模型评估","内容审核","评测协议","迁移学习","强制对齐","人类参与评测","弱监督学习","社会语音学","声学到构音反演","声学响应预测","声音关系与推理","数据标注","数据集","数据集构建","数据增强","说话人分离标注","说话人匿名化","说话人验证","提示学习","统计分析","文本到语音","系统综述","信号处理","言语感知","医疗音频","音乐","音乐分析","音频分类","音频理解","音频深度伪造检测","音频事件检测","音频特征提取","音视频","音视频理解","语言技术资源覆盖与适用性","语言识别","语音","语音对话系统","语音翻译","语音合成","语音活动检测","语音离散词元化","语音情感识别","语音识别","语音属性识别","语音学与音系","语音摘要","语音质量评估","元学习","韵律","韵律边界检测","韵律与风格控制","知识蒸馏","众包评测","主观评测","注意力机制","字素到音素转换","自监督学习","Adapter","LoRA","RNN","SFT","Transformer"]
categories: ["lrec-2026 论文"]
description: "共收录 105 篇 lrec-2026 会议论文深度解读"
paper_digest_page_type: index
paper_digest_reader_quality: "reader-facing-page"
paper_digest_reader_quality_schema_fingerprint: "0591bc89faa58048aa97bb75ab5c5fb13dd2c03caf24e0268ff442a5049b9d01"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"},{"facet":"task","id":"task.pronunciation-assessment","label":"发音评估"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"},{"facet":"task","id":"task.pathological-speech","label":"病理语音评估"},{"facet":"task","id":"task.intent-slot","label":"口语意图与槽位识别"},{"facet":"task","id":"task.forced-alignment","label":"强制对齐"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"task","id":"task.prosodic-segmentation","label":"韵律边界检测"},{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"},{"facet":"task","id":"task.acoustic-articulatory-inversion","label":"声学到构音反演"},{"facet":"task","id":"task.acoustic-response-prediction","label":"声学响应预测"},{"facet":"task","id":"task.sound-reasoning","label":"声音关系与推理"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.audio-feature-extraction","label":"音频特征提取"},{"facet":"task","id":"task.language-identification","label":"语言识别"},{"facet":"task","id":"task.speech-summarization","label":"语音摘要"},{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"}]
paper_digest_tags_scope: "aggregate-primary-task-counts"
---

# lrec-2026 论文深度解读

本汇总收录已核验计划中全部 105 篇已完成分析、标签分配和单篇页面生成的论文。

🏷️ 标签说明：本期标签来自新版词表；热门方向只统计主任务。

## ⚡ 会议概览

计划入选的 105 篇论文已完成深度分析、读者文章和单篇页面生成。

### 🧭 会议研究脉络

- **焦点方向**：[#语音识别](/audio-research-portal/papers/?concept=task.asr)（48 篇，最高 6.8 分）、[#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)（13 篇，最高 6.9 分）、[#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)（6 篇，最高 6.5 分）、[#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)（4 篇，最高 6.4 分）。
- **阅读与开源快照**：共 105 篇完成评分（精读必看 0 篇 · 重点关注 1 篇 · 速览参考 104 篇）；资源覆盖 💻 代码 5 篇、🤗 模型或数据 6 篇、🔊 试听演示 0 篇。

### 🎯 三档阅读分级

- **📌 重点关注（7.0–7.9 分）**（共 1 篇）：[MUStReason 诊断视频语言模型的多模态讽刺语用推理](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-769-0bfad5a5c8/)（7.1 分 💻 🤗）
- **⚡ 速览参考（7.0 分以下）**（共 104 篇）：[六十年法语广播语音如何按性别年龄分层构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-459-e7d3d33011/)（6.9 分）、[议会长录音如何变为斯洛伐克语识别的 2,806 小时训练数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-282-66d211cbd3/)（6.8 分 🤗）、[双人各说一种语言时识别系统为何失效](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-471-8edeeec17b/)（6.8 分 🤗）
- **⚡ 速览参考（7.0 分以下）**（续）：[音素化还是罗马化：乌尔都语语音合成的数据集与输入表示对照](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-859-eba32e06d4/)（6.8 分 💻 🤗）、[声音如何决定译文性别：语音翻译中统计先验与声学线索的分离研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-175-1cf862abec/)（6.7 分 💻）、[离散语音 token 如何以不同形式保留性别信息](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-184-f9e0b69089/)（6.6 分 💻）
- **⚡ 速览参考（7.0 分以下）**（续）：[WhiteHouse：覆盖 8 个阿拉伯方言的首个语音翻译语料与基准评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-463-e3ff823b5a/)（6.6 分 🤗）、[方言感知与双文字联合如何提升低资源台湾客家话识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-491-9840435f49/)（6.6 分）、[同一人群双语双模态基准如何统一语法纠错、作文评分、形态标注与语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-137-72a4a23ec4/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[从预定义关键点到立场与支撑：第二语言英语口语内容诊断基准语料解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-146-5689ec3345/)（6.5 分 🤗）、[德语多模态讽刺检测：人类靠声音，模型靠文字](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-25-0f1114fc26/)（6.5 分）、[跨任务视角下的印度语音数据集画像：哪些语料可复用，哪些任务与语言仍缺数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-467-44ec410e64/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[完整语音历史为何能提升口语对话状态跟踪](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-206-c6e73ed328/)（6.4 分）、[行话密集语音评测如何暴露通用转写的短板](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-32-aae5587a8e/)（6.4 分）、[感知语音弱化程度的自动估计：冻结预训练特征加线性头的工具与语料发现](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-434-e4b2092ec0/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[议会发言如何补足欧洲葡萄牙语的大规模标注语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-435-3e815bd0a4/)（6.4 分）、[合成语音何时能改善低资源语音识别的六语种系统评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-442-472f055113/)（6.4 分）、[议会录音如何变为可比多层语料：ParlaSpeech 3\.0 解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-447-9dfca4360d/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[上下文与对比对齐如何提升多语言对话语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-466-eb63eae45e/)（6.4 分）、[语音排序筛选弱标签提升低资源语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-795-aa474674d3/)（6.4 分）、[数据选择如何塑造法语广播音频自监督表示](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-802-c0484f4126/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[量表引导与不确定性校准的二语朗读多维度评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-805-a6acb42ae9/)（6.4 分）、[历史南方口音如何被转写：DASS 方言录音的清洗与 Whisper 微调](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-107-d7b4a1af9d/)（6.3 分）、[方言与标准语兼顾的日语音频识别：三阶段微调的最终步混合策略](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-285-bc3d3235a9/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[去偏模块 DARe 如何在不依赖人口统计标签下改善语音识别公平性](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-325-c892594b79/)（6.3 分）、[多模态基座模型如何对照评分标准给看图说话打分](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-433-88db954431/)（6.3 分）、[选择性增强如何借助印地语改进通用语音转写](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-440-8a6747b9e6/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[多层对齐的斯洛文尼亚口语语料库 ROG：设计、标注与基线验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-449-3f1994066e/)（6.3 分）、[听懂内容不等于分清说话人：M3\-SLU 长对话归属推理评测解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-451-9129416088/)（6.3 分）、[元数据与标注如何让野外广播语料可用于语音研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-455-3720e8d997/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[从野外视频中挖掘自然语码切换语音](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-456-260dbbf674/)（6.3 分）、[数据规模之外：多语言识别中子词利用与声学饱和的限度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-457-f728c5dc19/)（6.3 分）、[Loquacious 数据集的补充资源与多结构识别基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-462-c284e1e0f9/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[统一特征空间预测支撑法语文本与语音编码器](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-799-9545a0a6d2/)（6.3 分）、[从广播档案到可检索语料 海地克里奥尔语大规模口语库的构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-241-244f803040/)（6.2 分）、[有声书数据能否训练出接近录音棚质量的中库尔德语语音合成并支撑语音翻译](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-48-32d3b5ad81/)（6.2 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[议会录音如何补足法罗语自然口语语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-490-bb4441cc6d/)（6.2 分）、[从词典音标到真实语音：WikIPA 多语言语音转国际音标基准解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-668-ff47d568ef/)（6.2 分）、[端到端语码切换识别的系统性综述与偏斜证据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-768-a5530fd7d8/)（6.2 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[日语大规模预训练如何支撑琉球语与阿伊努语低资源识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-112-dc75a99fc0/)（6.1 分）、[面向会话匈牙利语识别的双数据集：BEA\-Large 与 BEA\-Dial…](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-121-de431f971c/)（6.1 分）、[Zila 濒危盖尔谷方言语音资源的构建与标准模型失效验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-262-3bd5249138/)（6.1 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[商用语音识别种族偏差的社会语音学解释](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-376-e0dcd41d58/)（6.1 分）、[南库尔德语语音识别的专用语料与基准](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-432-4572712187/)（6.1 分）、[仅从文本预测显著度与边界强度：音节查询语义优于联合训练](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-437-99eb2fdf9d/)（6.1 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[真实收据驱动的英韩双语饮品点单理解测试集](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-453-470a7355db/)（6.1 分）、[迭代同行编辑让纯音频人工摘要追平转写与大语言模型](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-544-a7846a37f9/)（6.1 分）、[德语多中心阿尔茨海默语音语料库 PARLO 解读：采集、基准与回忆增益](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-753-6f5d7d6837/)（6.1 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[以译文引导台语戏剧语音识别：并行门控跨注意力的多语辅助学习](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-790-3079a969ae/)（6.1 分）、[突尼斯方言口语理解资源 SLURP\-TN 的构建与评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-119-f91eeea04e/)（6 分）、[会话投入的逐轮标注方案与人与机器人对话数据集](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-218-bc1faabd5d/)（6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[为 39 种巴基斯坦本土语言建设开放语音语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-265-4ed84b79aa/)（6 分）、[训练中实时可视化元音空间：从损失曲线到口音感知的解释工具](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-375-52009e7293/)（6 分）、[英语到中库尔德语语音翻译的语料构建与正字法规范](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-436-2b01423432/)（6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[AutoRPT 如何以高召回初版标注加速韵律人工标注](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-443-3e81d39f73/)（6 分 💻）、[越南语医疗混码语音识别的基准构建与适配策略比较](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-445-15f68d48ab/)（6 分）、[同一模板百人朗读：瑞典语平行语料如何做到合法可复现](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-666-509d151d82/)（6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[加利西亚语男声开放语料 Nos\_Brais\-GL 的设计改进与双模型验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-771-63390c4f25/)（6 分）、[动态层选择如何提升低资源声调识别效率与精度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-792-72e9f6db70/)（6 分）、[小分块流式识别如何用历史语义补齐缺失的未来](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-803-394d446e87/)（6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[同样录几小时，为何效果差出一截：低资源任务语音数据集的重叠度检验](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-240-2789b39fac/)（5.9 分）、[七小时自然访谈加控制朗读 标准泰语社会语音学语料库的建设与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-247-99209ca61e/)（5.9 分）、[歌曲能否帮助哈萨克语识别：小规模歌词混合微调的实证解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-431-1617efef57/)（5.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[J\-CHAT 如何以全自动流程构建 76,036 小时日语对话语音](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-444-f5d0247886/)（5.9 分）、[匿名化失语症语音能否兼顾隐私与识别改进](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-446-0c25986849/)（5.9 分）、[普通话英语平行访谈语料如何连接发音与语言态度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-468-04695fd9ce/)（5.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[朗读语音中稳定共振峰均值需要多少数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-470-2e0760387a/)（5.9 分）、[韩语二人日常对话多模态语料的构建与交互分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-715-0c35120b5d/)（5.9 分）、[元课程调度如何提升低资源粤语识别的稳健性](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-784-66f950a9ac/)（5.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[池间宫古语识别如何缓解濒危语言转写瓶颈](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-284-df87ce0444/)（5.8 分）、[意大利咏叹调歌词对齐数据集与跨风格泛化检验](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-454-3d279d075b/)（5.8 分）、[半自动转写能否加速意大利语口语语料建设](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-520-8009058636/)（5.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[阿拉伯语全形词库 ArabLEX 如何支撑形态分析与语音技术](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-108-cbcc0ce03f/)（5.7 分）、[布列塔尼语语音识别的前置工作：权利澄清、方言转写与多域评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-113-dcd0b05a52/)（5.7 分）、[不止是 oh ：可见事件如何被极简叹词确认](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-132-3ae992dfe3/)（5.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[协作众包如何为加利西亚语建成开放语音语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-135-43fda36941/)（5.7 分）、[瓜德罗普法语口语中宾语实现的识别与句法评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-180-37d6f42e22/)（5.7 分）、[Ramsa 阿联酋阿拉伯语语音语料的构建与零样本识别合成基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-250-2f7ef076f0/)（5.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[用两个共振峰画出舌头：AURORA 舌反演模型的教学与临床逻辑](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-441-367eedbf75/)（5.7 分）、[法语口音分类评测数据集的构建与人类感知的难度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-450-90f82c6ff8/)（5.7 分）、[法语嗜睡语音语料库 Medispeech：朗读与自发语音的生态采集与时长…](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-452-6ab494a5bb/)（5.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[澳大利亚儿童讲故事语音的自动辅助转写与人工校对规范](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-458-23f091c4d3/)（5.7 分）、[SALA N 尼日尔八种语言大规模语音数据集解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-460-6f77bc147f/)（5.7 分）、[为荷兰语语调标注减负：ToneSwiper 的键盘式转录流程与小规模试点](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-464-cd0d3f0ac2/)（5.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[IMaSC 棚内多发音人马拉雅拉姆语合成语料的构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-465-1665175e3d/)（5.7 分）、[只用文本训练的大模型能感知符号音乐吗](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-733-ad0aacaa10/)（5.7 分）、[沙特自发语音语料如何覆盖五大方言区的日常对话](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-124-9abd36a8ff/)（5.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[日语亲子对话式共读语料的构建与互动策略分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-213-504eb26ba6/)（5.6 分）、[模型听到的亲近性能否预测低资源方言转写精度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-288-1506e8a358/)（5.6 分）、[整夜不睡如何改变法语朗读与困倦标签的首个语料研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-438-b580559cdb/)（5.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[神经网络辅助的声管声道模型分析：从随机管形到共振峰归因](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-47-0a735aa1dd/)（5.6 分）、[同一批人的两种语言：合作棋盘与配对游戏如何支撑趋同比较](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-519-89e16ea0f7/)（5.6 分）、[半监督学习如何利用未标注语音文本检测仇恨言论](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-806-de339c3623/)（5.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[用音素级平行语料定位合成语音的不自然之处](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-469-a75ac20c21/)（5.5 分）、[跨越七十年的议会声音：德国联邦议院多模态纵向语料解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-498-184ff0c80e/)（5.5 分）、[半自动流程盘活广播新闻档案：转写校对切分与六十年语速分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-508-8c98b52ce1/)（5.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[面向唐氏综合征语音的多维度发音自动评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-667-2179eb3049/)（5.5 分）、[场景讲述如何改变听众对不流利答案的信任](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-670-2b6e23407d/)（5.5 分）、[德语养老陪护场景的语音到意图识别与边缘部署权衡](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-793-d02d2b55e6/)（5.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[Euskorpora：为巴斯克语构建数字主权与包容的语料、模型与共享基础…](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-93-469933ba5e/)（5.4 分）、[社区共创的马普祖贡语学习平台与语音识别基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-266-ea28d7d3c5/)（5.1 分）、[为邦德尔坎德语补同语字幕：移动标注与三段预处理的语料路线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-246-9d12929ad0/)（4.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[游戏采集的幼儿语音如何用简单有序模型预测人类流利度评分](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-439-3583e532da/)（4.8 分）、[纳粹宣传片人物话语的自动分析：四步音频流水线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-461-c691c51ad0/)（4.7 分）

### 🌟 会议精选焦点

> 🥇 **[MUStReason 诊断视频语言模型的多模态讽刺语用推理](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-769-0bfad5a5c8/)** · 总分 **7.1**/10（前50% · 数据集与基准 · [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)） · 资源 💻 🤗
>
> 突出维度：开源 8.0/10 · 可复现 7.4/10 · 实验充分 7.2/10

### 🏷️ 热门方向

| 方向（仅主任务） | 数量 | 分布 |
|---|---:|---|
| [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 48 篇 | ███████████████ |
| [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | 13 篇 | █████████████ |
| [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | 6 篇 | ██████ |
| [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) | 4 篇 | ████ |
| [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 4 篇 | ████ |
| [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | 3 篇 | ███ |
| [#病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech) | 2 篇 | ██ |
| [#口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot) | 2 篇 | ██ |
| [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) | 2 篇 | ██ |
| [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | 2 篇 | ██ |
| [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | 2 篇 | ██ |
| [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) | 2 篇 | ██ |
| [#韵律边界检测](/audio-research-portal/papers/?concept=task.prosodic-segmentation) | 2 篇 | ██ |
| [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | 1 篇 | █ |
| [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | 1 篇 | █ |
| [#声学到构音反演](/audio-research-portal/papers/?concept=task.acoustic-articulatory-inversion) | 1 篇 | █ |
| [#声学响应预测](/audio-research-portal/papers/?concept=task.acoustic-response-prediction) | 1 篇 | █ |
| [#声音关系与推理](/audio-research-portal/papers/?concept=task.sound-reasoning) | 1 篇 | █ |
| [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | 1 篇 | █ |
| [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 1 篇 | █ |
| [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | 1 篇 | █ |
| [#音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction) | 1 篇 | █ |
| [#语言识别](/audio-research-portal/papers/?concept=task.language-identification) | 1 篇 | █ |
| [#语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization) | 1 篇 | █ |
| [#语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality) | 1 篇 | █ |
| [#韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control) | 1 篇 | █ |

### 🏷️ 多级标签统计

每个层级都统计本期论文数：`直接` 是成员页面直接标记该标签的篇数，`含子树` 是该标签及其全部下级标签的去重论文数（registry 共 9 个分面，本期只列出有论文的分面）。各级链接进入论文库，按该概念及其下级筛选全站论文；这里的计数仅统计本期。

#### 研究任务

- [#语音识别](/audio-research-portal/papers/?concept=task.asr) — 直接 56 篇 · 含子树 56 篇
- [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) — 直接 13 篇 · 含子树 17 篇
  - [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) — 直接 4 篇 · 含子树 4 篇
- [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) — 直接 8 篇 · 含子树 11 篇
  - [#口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot) — 直接 2 篇 · 含子树 2 篇
  - [#语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization) — 直接 1 篇 · 含子树 1 篇
- [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) — 直接 3 篇 · 含子树 10 篇
  - [#文本到语音](/audio-research-portal/papers/?concept=task.tts) — 直接 7 篇 · 含子树 7 篇
  - [#韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control) — 直接 1 篇 · 含子树 1 篇
- [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) — 直接 4 篇 · 含子树 4 篇
- [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) — 直接 4 篇 · 含子树 4 篇
- [#病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech) — 直接 3 篇 · 含子树 3 篇
- [#说话人分离标注](/audio-research-portal/papers/?concept=task.diarization) — 直接 3 篇 · 含子树 3 篇
- [#语言识别](/audio-research-portal/papers/?concept=task.language-identification) — 直接 3 篇 · 含子树 3 篇
- [#语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) — 直接 0 篇 · 含子树 3 篇
  - [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) — 直接 3 篇 · 含子树 3 篇
- [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) — 直接 2 篇 · 含子树 2 篇
- [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) — 直接 2 篇 · 含子树 2 篇
- [#语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality) — 直接 2 篇 · 含子树 2 篇
- [#韵律边界检测](/audio-research-portal/papers/?concept=task.prosodic-segmentation) — 直接 2 篇 · 含子树 2 篇
- [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) — 直接 1 篇 · 含子树 2 篇
  - [#声音关系与推理](/audio-research-portal/papers/?concept=task.sound-reasoning) — 直接 1 篇 · 含子树 1 篇
- [#声学到构音反演](/audio-research-portal/papers/?concept=task.acoustic-articulatory-inversion) — 直接 1 篇 · 含子树 1 篇
- [#声学响应预测](/audio-research-portal/papers/?concept=task.acoustic-response-prediction) — 直接 1 篇 · 含子树 1 篇
- [#说话人匿名化](/audio-research-portal/papers/?concept=task.anonymization) — 直接 1 篇 · 含子树 1 篇
- [#说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification) — 直接 1 篇 · 含子树 1 篇
- [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) — 直接 1 篇 · 含子树 1 篇
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) — 直接 1 篇 · 含子树 1 篇
- [#音频事件检测](/audio-research-portal/papers/?concept=task.event-detection) — 直接 1 篇 · 含子树 1 篇
- [#音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction) — 直接 1 篇 · 含子树 1 篇
- [#语音活动检测](/audio-research-portal/papers/?concept=task.vad) — 直接 1 篇 · 含子树 1 篇
- [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) — 直接 1 篇 · 含子树 1 篇
- [#字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme) — 直接 1 篇 · 含子树 1 篇
- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) — 直接 0 篇 · 含子树 1 篇
  - [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) — 直接 1 篇 · 含子树 1 篇
- [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding) — 直接 0 篇 · 含子树 1 篇
  - [#语音编码](/audio-research-portal/papers/?concept=task.speech-coding) — 直接 0 篇 · 含子树 1 篇
    - [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) — 直接 1 篇 · 含子树 1 篇
- [#音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) — 直接 0 篇 · 含子树 1 篇
  - [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) — 直接 1 篇 · 含子树 1 篇

#### 研究方法

- [#数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation) — 直接 50 篇 · 含子树 50 篇
- [#数据标注](/audio-research-portal/papers/?concept=method.data-annotation) — 直接 14 篇 · 含子树 14 篇
- [#统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis) — 直接 9 篇 · 含子树 9 篇
- [#人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) — 直接 3 篇 · 含子树 8 篇
  - [#主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation) — 直接 4 篇 · 含子树 5 篇
    - [#众包评测](/audio-research-portal/papers/?concept=method.crowdsourced-evaluation) — 直接 1 篇 · 含子树 1 篇
- [#自监督学习](/audio-research-portal/papers/?concept=method.self-supervised) — 直接 7 篇 · 含子树 7 篇
- [#评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) — 直接 4 篇 · 含子树 7 篇
  - [#基准设计](/audio-research-portal/papers/?concept=method.benchmark-design) — 直接 3 篇 · 含子树 3 篇
- [#SFT](/audio-research-portal/papers/?concept=method.sft) — 直接 5 篇 · 含子树 5 篇
- [#迁移学习](/audio-research-portal/papers/?concept=method.transfer) — 直接 4 篇 · 含子树 4 篇
- [#信号处理](/audio-research-portal/papers/?concept=method.signal-processing) — 直接 4 篇 · 含子树 4 篇
- [#参数高效微调](/audio-research-portal/papers/?concept=method.peft) — 直接 0 篇 · 含子树 4 篇
  - [#LoRA](/audio-research-portal/papers/?concept=method.lora) — 直接 3 篇 · 含子树 3 篇
  - [#Adapter](/audio-research-portal/papers/?concept=method.adapter) — 直接 1 篇 · 含子树 1 篇
- [#多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning) — 直接 3 篇 · 含子树 3 篇
- [#不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation) — 直接 2 篇 · 含子树 2 篇
- [#对比学习](/audio-research-portal/papers/?concept=method.contrastive) — 直接 2 篇 · 含子树 2 篇
- [#对抗训练](/audio-research-portal/papers/?concept=method.adversarial-training) — 直接 2 篇 · 含子树 2 篇
- [#多任务学习](/audio-research-portal/papers/?concept=method.multitask) — 直接 2 篇 · 含子树 2 篇
- [#数据增强](/audio-research-portal/papers/?concept=method.augmentation) — 直接 2 篇 · 含子树 2 篇
- [#注意力机制](/audio-research-portal/papers/?concept=method.attention) — 直接 2 篇 · 含子树 2 篇
- [#Transformer](/audio-research-portal/papers/?concept=method.transformer) — 直接 2 篇 · 含子树 2 篇
- [#文献综述方法](/audio-research-portal/papers/?concept=method.literature-review) — 直接 0 篇 · 含子树 2 篇
  - [#系统综述](/audio-research-portal/papers/?concept=method.systematic-review) — 直接 2 篇 · 含子树 2 篇
- [#案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study) — 直接 1 篇 · 含子树 1 篇
- [#半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised) — 直接 1 篇 · 含子树 1 篇
- [#表示探测](/audio-research-portal/papers/?concept=method.representation-probing) — 直接 1 篇 · 含子树 1 篇
- [#端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning) — 直接 1 篇 · 含子树 1 篇
- [#规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based) — 直接 1 篇 · 含子树 1 篇
- [#激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention) — 直接 1 篇 · 含子树 1 篇
- [#聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering) — 直接 1 篇 · 含子树 1 篇
- [#弱监督学习](/audio-research-portal/papers/?concept=method.weak-supervised) — 直接 1 篇 · 含子树 1 篇
- [#提示学习](/audio-research-portal/papers/?concept=method.prompt-learning) — 直接 1 篇 · 含子树 1 篇
- [#元学习](/audio-research-portal/papers/?concept=method.meta-learning) — 直接 1 篇 · 含子树 1 篇
- [#知识蒸馏](/audio-research-portal/papers/?concept=method.distillation) — 直接 1 篇 · 含子树 1 篇
- [#RNN](/audio-research-portal/papers/?concept=method.rnn) — 直接 1 篇 · 含子树 1 篇
- [#模型融合](/audio-research-portal/papers/?concept=method.model-combination) — 直接 0 篇 · 含子树 1 篇
  - [#模型集成](/audio-research-portal/papers/?concept=method.model-ensemble) — 直接 1 篇 · 含子树 1 篇
- [#生成模型](/audio-research-portal/papers/?concept=method.generative) — 直接 0 篇 · 含子树 1 篇
  - [#流匹配](/audio-research-portal/papers/?concept=method.flow-matching) — 直接 1 篇 · 含子树 1 篇

#### 研究条件

- [#低资源](/audio-research-portal/papers/?concept=setting.low-resource) — 直接 16 篇 · 含子树 16 篇
- [#多语言](/audio-research-portal/papers/?concept=setting.multilingual) — 直接 6 篇 · 含子树 10 篇
  - [#代码转换](/audio-research-portal/papers/?concept=setting.code-switching) — 直接 4 篇 · 含子树 4 篇
- [#口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect) — 直接 4 篇 · 含子树 4 篇
- [#流式处理](/audio-research-portal/papers/?concept=setting.streaming) — 直接 1 篇 · 含子树 1 篇

#### 信号

- [#语音](/audio-research-portal/papers/?concept=signal.speech) — 直接 26 篇 · 含子树 26 篇
- [#音视频](/audio-research-portal/papers/?concept=signal.audiovisual) — 直接 2 篇 · 含子树 2 篇
- [#音乐](/audio-research-portal/papers/?concept=signal.music) — 直接 1 篇 · 含子树 1 篇

#### 应用

- [#教育](/audio-research-portal/papers/?concept=application.education) — 直接 3 篇 · 含子树 3 篇
- [#内容审核](/audio-research-portal/papers/?concept=application.moderation) — 直接 1 篇 · 含子树 1 篇
- [#医疗音频](/audio-research-portal/papers/?concept=application.medical) — 直接 1 篇 · 含子树 1 篇

#### 研究重点

- [#公平性](/audio-research-portal/papers/?concept=research_focus.fairness) — 直接 3 篇 · 含子树 3 篇
- [#语言技术资源覆盖与适用性](/audio-research-portal/papers/?concept=research_focus.language-resource-coverage) — 直接 2 篇 · 含子树 2 篇
- [#可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability) — 直接 1 篇 · 含子树 1 篇
- [#模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) — 直接 1 篇 · 含子树 1 篇

#### 研究产物

- [#数据集](/audio-research-portal/papers/?concept=artifact.dataset) — 直接 56 篇 · 含子树 56 篇
- [#基准测试](/audio-research-portal/papers/?concept=artifact.benchmark) — 直接 15 篇 · 含子树 15 篇
- [#软件工具](/audio-research-portal/papers/?concept=artifact.software) — 直接 0 篇 · 含子树 3 篇
  - [#开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool) — 直接 3 篇 · 含子树 3 篇

#### 科学主题

- [#社会语音学](/audio-research-portal/papers/?concept=scientific_topic.sociophonetics) — 直接 3 篇 · 含子树 3 篇
- [#韵律](/audio-research-portal/papers/?concept=scientific_topic.prosody) — 直接 2 篇 · 含子树 2 篇
- [#言语感知](/audio-research-portal/papers/?concept=scientific_topic.speech-perception) — 直接 1 篇 · 含子树 1 篇
- [#语音学与音系](/audio-research-portal/papers/?concept=scientific_topic.phonetics) — 直接 1 篇 · 含子树 1 篇

#### 模型家族

- [#大语言模型](/audio-research-portal/papers/?concept=model_family.llm) — 直接 1 篇 · 含子树 1 篇

## 📊 论文评分排行榜

| 排名 | 论文 | 中文导览 | 总分 | 分档 | 文档类型 | 主任务 | 资源 |
|---|---|---|---:|---|---|---|---|
| 🥇 | [MUStReason: A Benchmark for Diagnosing Pragmatic Reasoning in VideoLMs for Multimodal Sarcasm Detection\.](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-769-0bfad5a5c8/) | [MUStReason 诊断视频语言模型的多模态讽刺语用推理](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-769-0bfad5a5c8/) | 7.1 | 前50% | 数据集与基准 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | 💻 🤗 |
| 🥈 | [spINAch: A Diachronic Corpus of French Broadcast Speech Controlled for Speakers’ Age and Gender](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-459-e7d3d33011/) | [六十年法语广播语音如何按性别年龄分层构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-459-e7d3d33011/) | 6.9 | 前50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 🥉 | [SloPal: A 60\-Million\-Word Slovak Parliamentary Corpus with Aligned Speech and Fine\-Tuned ASR Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-282-66d211cbd3/) | [议会长录音如何变为斯洛伐克语识别的 2,806 小时训练数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-282-66d211cbd3/) | 6.8 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 🤗 |
| 4 | [MUSCAT: MUltilingual, SCientific ConversATion Benchmark](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-471-8edeeec17b/) | [双人各说一种语言时识别系统为何失效](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-471-8edeeec17b/) | 6.8 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 🤗 |
| 5 | [A Benchmark Dataset and Comparative Evaluation of Phonemized and Romanized Urdu for Text\-to\-Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-859-eba32e06d4/) | [音素化还是罗马化：乌尔都语语音合成的数据集与输入表示对照](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-859-eba32e06d4/) | 6.8 | 前50% | 数据集与基准 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 💻 🤗 |
| 6 | [Voice, Bias, and Coreference: An Interpretability Study of Gender in Speech Translation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-175-1cf862abec/) | [声音如何决定译文性别：语音翻译中统计先验与声学线索的分离研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-175-1cf862abec/) | 6.7 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | 💻 |
| 7 | [Probing Discrete Speech Tokens of Spoken Language Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-184-f9e0b69089/) | [离散语音 token 如何以不同形式保留性别信息](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-184-f9e0b69089/) | 6.6 | 前50% | 方法研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | 💻 |
| 8 | [WhiteHouse: Translation of the Casablanca Corpus for Multi\-dialectal Arabic Speech Translation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-463-e3ff823b5a/) | [WhiteHouse：覆盖 8 个阿拉伯方言的首个语音翻译语料与基准评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-463-e3ff823b5a/) | 6.6 | 前50% | 数据集与基准 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | 🤗 |
| 9 | [Efficient Dialect\-Aware Modeling and Conditioning for Low\-Resource Taiwanese Hakka Speech Processing](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-491-9840435f49/) | [方言感知与双文字联合如何提升低资源台湾客家话识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-491-9840435f49/) | 6.6 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 10 | [A Bilingual Bimodal Benchmark for Arabic\-English NLP across Grammatical Correction, Essay Scoring, Morphological Tagging, and Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-137-72a4a23ec4/) | [同一人群双语双模态基准如何统一语法纠错、作文评分、形态标注与语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-137-72a4a23ec4/) | 6.5 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 11 | [A Benchmark Corpus for the Diagnostic Assessment of Content in L2 English Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-146-5689ec3345/) | [从预定义关键点到立场与支撑：第二语言英语口语内容诊断基准语料解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-146-5689ec3345/) | 6.5 | 前50% | 数据集与基准 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | 🤗 |
| 12 | [MuSaG: A Multimodal German Sarcasm Dataset with Full\-Modal Annotations](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-25-0f1114fc26/) | [德语多模态讽刺检测：人类靠声音，模型靠文字](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-25-0f1114fc26/) | 6.5 | 前50% | 数据集与基准 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 13 | [Task\-Lens: Cross\-Task Utility Based Speech Dataset Profiling for Low\-Resource Indian Languages](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-467-44ec410e64/) | [跨任务视角下的印度语音数据集画像：哪些语料可复用，哪些任务与语言仍缺数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-467-44ec410e64/) | 6.5 | 前50% | 综述 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 14 | [The Speech\-LLM Takes It All: A Truly Fully End\-to\-End Spoken Dialog State Tracking Approach](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-206-c6e73ed328/) | [完整语音历史为何能提升口语对话状态跟踪](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-206-c6e73ed328/) | 6.4 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 15 | [A Dataset for Evaluating ASR on Specialized Vocabulary](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-32-aae5587a8e/) | [行话密集语音评测如何暴露通用转写的短板](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-32-aae5587a8e/) | 6.4 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 16 | [Tools for Estimating the Perceived Level of Phonetic Reduction](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-434-e4b2092ec0/) | [感知语音弱化程度的自动估计：冻结预训练特征加线性头的工具与语料发现](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-434-e4b2092ec0/) | 6.4 | 前50% | 方法研究 | [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) | - |
| 17 | [FalAR: A Large\-scale Speaker\-Annotated European Portuguese Speech Corpus of Parliamentary Sessions](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-435-3e815bd0a4/) | [议会发言如何补足欧洲葡萄牙语的大规模标注语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-435-3e815bd0a4/) | 6.4 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 18 | [Investigating the Role of Synthetic Data Augmentation and Training Strategies on Improving Low\-Resource Language ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-442-472f055113/) | [合成语音何时能改善低资源语音识别的六语种系统评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-442-472f055113/) | 6.4 | 前50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 19 | [ParlaSpeech 3\.0: Richly Annotated Spoken Parliamentary Corpora of Croatian, Czech, Polish, and Serbian](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-447-9dfca4360d/) | [议会录音如何变为可比多层语料：ParlaSpeech 3\.0 解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-447-9dfca4360d/) | 6.4 | 前50% | 数据集与基准 | [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) | - |
| 20 | [Speak in Context: Multilingual ASR with Speech–Context Alignment via Contrastive Learning](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-466-eb63eae45e/) | [上下文与对比对齐如何提升多语言对话语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-466-eb63eae45e/) | 6.4 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 21 | [Phonetic\-based Ranking for Improved Pseudo\-Labeling in Low\-Resource ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-795-aa474674d3/) | [语音排序筛选弱标签提升低资源语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-795-aa474674d3/) | 6.4 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 22 | [Data Selection Effects on Self\-Supervised Learning of Audio Representations for French Audiovisual Broadcasts](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-802-c0484f4126/) | [数据选择如何塑造法语广播音频自监督表示](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-802-c0484f4126/) | 6.4 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 23 | [Rubric\-Guided Fine\-tuning of SpeechLLMs for Multi\-Aspect, Multi\-Rater L2 Reading\-Speech Assessment](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-805-a6acb42ae9/) | [量表引导与不确定性校准的二语朗读多维度评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-805-a6acb42ae9/) | 6.4 | 前50% | 方法研究 | [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) | - |
| 24 | [A Fine\-tuned ASR Model for Historical American Dialect Recordings](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-107-d7b4a1af9d/) | [历史南方口音如何被转写：DASS 方言录音的清洗与 Whisper 微调](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-107-d7b4a1af9d/) | 6.3 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 25 | [Adaptive Method for Self\-Supervised Learning Models on Automatic Dialect Speech Recognition Based on Shared Knowledge of Japanese Dialects and Standard Japanese](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-285-bc3d3235a9/) | [方言与标准语兼顾的日语音频识别：三阶段微调的最终步混合策略](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-285-bc3d3235a9/) | 6.3 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 26 | [Towards Fair Speech Recognition: Mitigating Demographic Bias in End\-to\-End ASR Systems](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-325-c892594b79/) | [去偏模块 DARe 如何在不依赖人口统计标签下改善语音识别公平性](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-325-c892594b79/) | 6.3 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 27 | [MASA: A Novel Multimodal Foundation Model for L2 Speaking Assessment in Picture\-description Scenarios](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-433-88db954431/) | [多模态基座模型如何对照评分标准给看图说话打分](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-433-88db954431/) | 6.3 | 前50% | 方法研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 28 | [Selective Augmentation: Improving Universal Automatic Phonetic Transcription via G2P Bootstrapping](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-440-8a6747b9e6/) | [选择性增强如何借助印地语改进通用语音转写](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-440-8a6747b9e6/) | 6.3 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 29 | [ROG: A Multi\-Layer Manually Annotated Corpus of Spoken Slovenian](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-449-3f1994066e/) | [多层对齐的斯洛文尼亚口语语料库 ROG：设计、标注与基线验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-449-3f1994066e/) | 6.3 | 前50% | 数据集与基准 | [#韵律边界检测](/audio-research-portal/papers/?concept=task.prosodic-segmentation) | - |
| 30 | [M3\-SLU: Evaluating Speaker\-Attributed Reasoning in Multimodal Large Language Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-451-9129416088/) | [听懂内容不等于分清说话人：M3\-SLU 长对话归属推理评测解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-451-9129416088/) | 6.3 | 前50% | 数据集与基准 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 31 | [The Added Value of Metadata and Annotations: Evidence from Two Large\-Scale, Naturalistic Corpus Studies](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-455-3720e8d997/) | [元数据与标注如何让野外广播语料可用于语音研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-455-3720e8d997/) | 6.3 | 前50% | 应用研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 32 | [CS\-YODAS: A Mined Dataset of In\-the\-Wild Code\-Switched Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-456-260dbbf674/) | [从野外视频中挖掘自然语码切换语音](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-456-260dbbf674/) | 6.3 | 前50% | 数据集与基准 | [#语言识别](/audio-research-portal/papers/?concept=task.language-identification) | - |
| 33 | [The Limits of Data Scaling: Sub\-token Utilization and Acoustic Saturation in Multilingual ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-457-f728c5dc19/) | [数据规模之外：多语言识别中子词利用与声学饱和的限度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-457-f728c5dc19/) | 6.3 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 34 | [Supplementary Resources and Analysis for Automatic Speech Recognition Systems Trained on the Loquacious Dataset](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-462-c284e1e0f9/) | [Loquacious 数据集的补充资源与多结构识别基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-462-c284e1e0f9/) | 6.3 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 35 | [Pantagruel: Unified Self\-Supervised Encoders for French Text and Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-799-9545a0a6d2/) | [统一特征空间预测支撑法语文本与语音编码器](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-799-9545a0a6d2/) | 6.3 | 前50% | 模型报告 | [#音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction) | - |
| 36 | [Radio Haiti\-Inter: A Large\-Scale Annotated Corpus of Spoken Haitian Creole](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-241-244f803040/) | [从广播档案到可检索语料 海地克里奥尔语大规模口语库的构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-241-244f803040/) | 6.2 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 37 | [Central Kurdish Text\-to\-Speech and Its Application in Speech\-to\-Text Translation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-48-32d3b5ad81/) | [有声书数据能否训练出接近录音棚质量的中库尔德语语音合成并支撑语音翻译](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-48-32d3b5ad81/) | 6.2 | 前50% | 方法研究 | [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) | - |
| 38 | [FPSC: A Sustainable Pipeline for Building a Faroese Parliamentary Speech Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-490-bb4441cc6d/) | [议会录音如何补足法罗语自然口语语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-490-bb4441cc6d/) | 6.2 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 39 | [WikIPA: Integrating WikiPron and Lingua Libre for Multilingual IPA Transcription](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-668-ff47d568ef/) | [从词典音标到真实语音：WikIPA 多语言语音转国际音标基准解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-668-ff47d568ef/) | 6.2 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 40 | [Code\-Switching in End\-to\-End Automatic Speech Recognition: A Systematic Literature Review](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-768-a5530fd7d8/) | [端到端语码切换识别的系统性综述与偏斜证据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-768-a5530fd7d8/) | 6.2 | 前50% | 综述 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 41 | [Adapting Pretrained Models to Endangered Languages in Japan: A Comparative Study on Ryukyuan and Ainu Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-112-dc75a99fc0/) | [日语大规模预训练如何支撑琉球语与阿伊努语低资源识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-112-dc75a99fc0/) | 6.1 | 前50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 42 | [Toward Conversational Hungarian Speech Recognition: Introducing the BEA\-Large and BEA\-Dialogue Datasets](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-121-de431f971c/) | [面向会话匈牙利语识别的双数据集：BEA\-Large 与 BEA\-Dialogue](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-121-de431f971c/) | 6.1 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 43 | [Developing Zila: A Spoken Language Resource for the Endangered Slovenian Gail Valley Dialect](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-262-3bd5249138/) | [Zila 濒危盖尔谷方言语音资源的构建与标准模型失效验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-262-3bd5249138/) | 6.1 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 44 | [A Sociophonetic Analysis of Racial Bias in Commercial ASR Systems Using the Pacific Northwest English Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-376-e0dcd41d58/) | [商用语音识别种族偏差的社会语音学解释](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-376-e0dcd41d58/) | 6.1 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 45 | [Southern Kurdish Speech Recognition Resources and Benchmarking](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-432-4572712187/) | [南库尔德语语音识别的专用语料与基准](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-432-4572712187/) | 6.1 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 46 | [Automatic Prediction of Prominence and Boundary Strength from Text](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-437-99eb2fdf9d/) | [仅从文本预测显著度与边界强度：音节查询语义优于联合训练](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-437-99eb2fdf9d/) | 6.1 | 前50% | 方法研究 | [#韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control) | - |
| 47 | [StarDrinks: An English and Korean Test Set for SLU Evaluation in a Drink Ordering Scenario](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-453-470a7355db/) | [真实收据驱动的英韩双语饮品点单理解测试集](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-453-470a7355db/) | 6.1 | 前50% | 数据集与基准 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 48 | [Beyond Transcripts: Iterative Peer\-Editing with Audio Unlocks High\-Quality Human Summaries of Conversational Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-544-a7846a37f9/) | [迭代同行编辑让纯音频人工摘要追平转写与大语言模型](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-544-a7846a37f9/) | 6.1 | 前50% | 方法研究 | [#语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization) | - |
| 49 | [The PARLO Dementia Corpus: A German Multi\-Center Resource for Alzheimer’s Disease](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-753-6f5d7d6837/) | [德语多中心阿尔茨海默语音语料库 PARLO 解读：采集、基准与回忆增益](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-753-6f5d7d6837/) | 6.1 | 前50% | 数据集与基准 | [#病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech) | - |
| 50 | [TG\-ASR: Translation\-Guided Learning with Parallel Gated Cross Attention for Low\-Resource Automatic Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-790-3079a969ae/) | [以译文引导台语戏剧语音识别：并行门控跨注意力的多语辅助学习](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-790-3079a969ae/) | 6.1 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 51 | [SLURP\-TN : Resource for Tunisian Dialect Spoken Language Understanding](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-119-f91eeea04e/) | [突尼斯方言口语理解资源 SLURP\-TN 的构建与评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-119-f91eeea04e/) | 6 | 前50% | 数据集与基准 | [#口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot) | - |
| 52 | [CONVERSE: Annotation Scheme and Dataset for Multimodal Conversational Engagement Analysis in Human\-Human and Human\-Robot Interaction](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-218-bc1faabd5d/) | [会话投入的逐轮标注方案与人与机器人对话数据集](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-218-bc1faabd5d/) | 6 | 前50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 53 | [Common Voice for Pakistan: Developing an Open Speech Corpus for Low\-Resource Pakistani Languages](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-265-4ed84b79aa/) | [为 39 种巴基斯坦本土语言建设开放语音语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-265-4ed84b79aa/) | 6 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 54 | [TTSVowelViz: A Tool for Visualising Text\-to\-Speech Model Training via Vowel Spaces](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-375-52009e7293/) | [训练中实时可视化元音空间：从损失曲线到口音感知的解释工具](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-375-52009e7293/) | 6 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 55 | [English to Central Kurdish Speech Translation: Corpus Creation, Evaluation, and Orthographic Standardization](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-436-2b01423432/) | [英语到中库尔德语语音翻译的语料构建与正字法规范](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-436-2b01423432/) | 6 | 前50% | 数据集与基准 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | - |
| 56 | [AutoRPT: A Tool for Bootstrapping Prosodic Annotation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-443-3e81d39f73/) | [AutoRPT 如何以高召回初版标注加速韵律人工标注](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-443-3e81d39f73/) | 6 | 前50% | 系统技术报告 | [#韵律边界检测](/audio-research-portal/papers/?concept=task.prosodic-segmentation) | 💻 |
| 57 | [ViMedCSS: A Vietnamese Medical Code\-Switching Speech Dataset & Benchmark](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-445-15f68d48ab/) | [越南语医疗混码语音识别的基准构建与适配策略比较](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-445-15f68d48ab/) | 6 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 58 | [A Shoal of Voices: Parallel Read Speech from Professional Swedish Narrators](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-666-509d151d82/) | [同一模板百人朗读：瑞典语平行语料如何做到合法可复现](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-666-509d151d82/) | 6 | 前50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 59 | [Nos\_Brais\-GL: A FAIR Galician TTS Corpus for Neural Speech Synthesis](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-771-63390c4f25/) | [加利西亚语男声开放语料 Nos\_Brais\-GL 的设计改进与双模型验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-771-63390c4f25/) | 6 | 前50% | 数据集与基准 | [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) | - |
| 60 | [Dynamic Layer Selection for Efficient Tone Recognition in Self\-Supervised Speech Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-792-72e9f6db70/) | [动态层选择如何提升低资源声调识别效率与精度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-792-72e9f6db70/) | 6 | 前50% | 应用研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 61 | [SENS\-ASR: Semantic Embedding Injection in Neural\-transducer for Streaming Automatic Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-803-394d446e87/) | [小分块流式识别如何用历史语义补齐缺失的未来](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-803-394d446e87/) | 6 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 62 | [Creating Task\-Specific Speech Recognition Datasets from Scratch for Low\-Resource Languages: Assessing the Impact of Token Sequence Overlap](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-240-2789b39fac/) | [同样录几小时，为何效果差出一截：低资源任务语音数据集的重叠度检验](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-240-2789b39fac/) | 5.9 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 63 | [The Chulalongkorn Corpus of Spoken Thai &#40;CCOST&#41;](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-247-99209ca61e/) | [七小时自然访谈加控制朗读 标准泰语社会语音学语料库的建设与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-247-99209ca61e/) | 5.9 | 后50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 64 | [Using Songs to Improve Kazakh Automatic Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-431-1617efef57/) | [歌曲能否帮助哈萨克语识别：小规模歌词混合微调的实证解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-431-1617efef57/) | 5.9 | 后50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 65 | [J\-CHAT: Japanese Large\-scale Spoken Dialogue Corpus for Spoken Dialogue Language Modeling](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-444-f5d0247886/) | [J\-CHAT 如何以全自动流程构建 76,036 小时日语对话语音](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-444-f5d0247886/) | 5.9 | 后50% | 数据集与基准 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 66 | [Towards Privacy\-Preserving Fine\-Tuning: Anonymization of Aphasic Speech for Effective ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-446-0c25986849/) | [匿名化失语症语音能否兼顾隐私与识别改进](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-446-0c25986849/) | 5.9 | 后50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 67 | [Introducing MELI: The Mandarin\-English Language Interview Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-468-04695fd9ce/) | [普通话英语平行访谈语料如何连接发音与语言态度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-468-04695fd9ce/) | 5.9 | 后50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 68 | [How Much Data for Stable Formant Values? Pipeline for Convergence Detection Based on Read Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-470-2e0760387a/) | [朗读语音中稳定共振峰均值需要多少数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-470-2e0760387a/) | 5.9 | 后50% | 应用研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 69 | [K\-MIND: Korean Multimodal INteraction Data for Dyadic Conversation Analysis](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-715-0c35120b5d/) | [韩语二人日常对话多模态语料的构建与交互分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-715-0c35120b5d/) | 5.9 | 后50% | 数据集与基准 | [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | - |
| 70 | [MetaCORA: A Meta\-Learned Curriculum for Adversarial and Contrastive Robustness in Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-784-66f950a9ac/) | [元课程调度如何提升低资源粤语识别的稳健性](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-784-66f950a9ac/) | 5.9 | 后50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 71 | [Automatic Speech Recognition for Documenting Endangered Languages: Case Study of Ikema Miyakoan](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-284-df87ce0444/) | [池间宫古语识别如何缓解濒危语言转写瓶颈](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-284-df87ce0444/) | 5.8 | 后50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 72 | [Audio\-Lyrics Alignment Dataset for Italian Arias](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-454-3d279d075b/) | [意大利咏叹调歌词对齐数据集与跨风格泛化检验](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-454-3d279d075b/) | 5.8 | 后50% | 数据集与基准 | [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) | - |
| 73 | [Is Semi\-Automatic Transcription Useful in Corpus Creation? Preliminary Considerations on the KIParla Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-520-8009058636/) | [半自动转写能否加速意大利语口语语料建设](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-520-8009058636/) | 5.8 | 后50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 74 | [A Comprehensive Full\-Form Lexicon for Arabic NLP and Speech Technology](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-108-cbcc0ce03f/) | [阿拉伯语全形词库 ArabLEX 如何支撑形态分析与语音技术](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-108-cbcc0ce03f/) | 5.7 | 后50% | 数据集与基准 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 75 | [Prerequisites for Advancing Automatic Speech Recognition in Breton](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-113-dcd0b05a52/) | [布列塔尼语语音识别的前置工作：权利澄清、方言转写与多域评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-113-dcd0b05a52/) | 5.7 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 76 | [More than "Oh": Grounding Observable Events with Grunts in Multimodal Dialogue](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-132-3ae992dfe3/) | [不止是 oh ：可见事件如何被极简叹词确认](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-132-3ae992dfe3/) | 5.7 | 后50% | 数据集与基准 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 77 | [Building Collaborative Speech Corpora for Low\-Resource Languages: The Galician Dataset in Mozilla Common Voice](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-135-43fda36941/) | [协作众包如何为加利西亚语建成开放语音语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-135-43fda36941/) | 5.7 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 78 | [Object Realisation in Spoken Guadeloupan French: Evaluating NLP Models for an Under\-Resourced Variety](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-180-37d6f42e22/) | [瓜德罗普法语口语中宾语实现的识别与句法评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-180-37d6f42e22/) | 5.7 | 后50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 79 | [Ramsa: A Large Sociolinguistically Rich Emirati Arabic Speech Corpus for ASR and TTS](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-250-2f7ef076f0/) | [Ramsa 阿联酋阿拉伯语语音语料的构建与零样本识别合成基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-250-2f7ef076f0/) | 5.7 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 80 | [AURORA Model of Formant\-to\-tongue Inversion for Didactic and Clinical Applications](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-441-367eedbf75/) | [用两个共振峰画出舌头：AURORA 舌反演模型的教学与临床逻辑](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-441-367eedbf75/) | 5.7 | 后50% | 方法研究 | [#声学到构音反演](/audio-research-portal/papers/?concept=task.acoustic-articulatory-inversion) | - |
| 81 | [Building a Dataset for French Accent Classification Evaluation: Are We There Yet?](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-450-90f82c6ff8/) | [法语口音分类评测数据集的构建与人类感知的难度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-450-90f82c6ff8/) | 5.7 | 后50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 82 | [Medispeech: A French Reading and Spontaneous Speech Corpus for Sleepiness Estimation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-452-6ab494a5bb/) | [法语嗜睡语音语料库 Medispeech：朗读与自发语音的生态采集与时长验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-452-6ab494a5bb/) | 5.7 | 后50% | 数据集与基准 | [#病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech) | - |
| 83 | [AusKidTalk: Developing Transcription Guidelines for Continuous Australian English Child Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-458-23f091c4d3/) | [澳大利亚儿童讲故事语音的自动辅助转写与人工校对规范](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-458-23f091c4d3/) | 5.7 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 84 | [SALAN: A Massive ASR Dataset for the Languages of Niger](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-460-6f77bc147f/) | [SALA N 尼日尔八种语言大规模语音数据集解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-460-6f77bc147f/) | 5.7 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 85 | [ToneSwiper: Facilitating Manual ToDI\-annotation of Dutch Prosody](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-464-cd0d3f0ac2/) | [为荷兰语语调标注减负：ToneSwiper 的键盘式转录流程与小规模试点](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-464-cd0d3f0ac2/) | 5.7 | 后50% | 系统技术报告 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 86 | [IMaSC: A Malayalam Speech Corpus for High\-Quality Text\-to\-Speech Synthesis](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-465-1665175e3d/) | [IMaSC 棚内多发音人马拉雅拉姆语合成语料的构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-465-1665175e3d/) | 5.7 | 后50% | 数据集与基准 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 87 | [Large Language Models’ Internal Perception of Symbolic Music](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-733-ad0aacaa10/) | [只用文本训练的大模型能感知符号音乐吗](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-733-ad0aacaa10/) | 5.7 | 后50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 88 | [Saudi ASWAT: A Large\-Scale Corpus of Spontaneous Saudi Arabic Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-124-9abd36a8ff/) | [沙特自发语音语料如何覆盖五大方言区的日常对话](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-124-9abd36a8ff/) | 5.6 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 89 | [Construction and Analysis of Japanese Parent\-Child Dialogic Reading Corpus for Conversational Agents](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-213-504eb26ba6/) | [日语亲子对话式共读语料的构建与互动策略分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-213-504eb26ba6/) | 5.6 | 后50% | 数据集与基准 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 90 | [Leveraging Linguistic Similarity for Low\-Resource Speech Transcription](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-288-1506e8a358/) | [模型听到的亲近性能否预测低资源方言转写精度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-288-1506e8a358/) | 5.6 | 后50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 91 | [SOMVOICE: A First Dataset to Study the Effects of Sleep Deprivation on Voice Characteristics of Healthy French Speakers](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-438-b580559cdb/) | [整夜不睡如何改变法语朗读与困倦标签的首个语料研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-438-b580559cdb/) | 5.6 | 后50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 92 | [Neural Network\-assisted Analysis of Tube Vocal Tract Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-47-0a735aa1dd/) | [神经网络辅助的声管声道模型分析：从随机管形到共振峰归因](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-47-0a735aa1dd/) | 5.6 | 后50% | 方法研究 | [#声学响应预测](/audio-research-portal/papers/?concept=task.acoustic-response-prediction) | - |
| 93 | [Multi\-party Conversational Corpus of L1 and L2 for Speech Alignment Research &#40;Teams\-SK&#41;: Methodological Approach](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-519-89e16ea0f7/) | [同一批人的两种语言：合作棋盘与配对游戏如何支撑趋同比较](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-519-89e16ea0f7/) | 5.6 | 后50% | 数据集与基准 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 94 | [Leveraging Semi\-Supervised Learning for Multimodal Hate Speech Data Annotation and Detection](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-806-de339c3623/) | [半监督学习如何利用未标注语音文本检测仇恨言论](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-806-de339c3623/) | 5.6 | 后50% | 应用研究 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | - |
| 95 | [PhonemeDF: A Synthetic Speech Dataset for Audio Deepfake Detection and Naturalness Evaluation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-469-a75ac20c21/) | [用音素级平行语料定位合成语音的不自然之处](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-469-a75ac20c21/) | 5.5 | 后50% | 数据集与基准 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 96 | [Voices across Decades: A Multimodal Diachronic Corpus of German Bundestag Debates &#40;GerParlDia\-MM&#41;](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-498-184ff0c80e/) | [跨越七十年的议会声音：德国联邦议院多模态纵向语料解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-498-184ff0c80e/) | 5.5 | 后50% | 数据集与基准 | [#语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality) | - |
| 97 | [A Semi\-Automatic Workflow for Transcribing and Annotating Broadcast News](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-508-8c98b52ce1/) | [半自动流程盘活广播新闻档案：转写校对切分与六十年语速分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-508-8c98b52ce1/) | 5.5 | 后50% | 系统技术报告 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 98 | [Deep Learning\-Based Multi\-Aspect Pronunciation Assessment for Individuals with Down Syndrome](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-667-2179eb3049/) | [面向唐氏综合征语音的多维度发音自动评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-667-2179eb3049/) | 5.5 | 后50% | 应用研究 | [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) | - |
| 99 | [Setting the Stage for Disfluency: Implications of Contextual Task Framing Effects for the Design of Listening Tasks](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-670-2b6e23407d/) | [场景讲述如何改变听众对不流利答案的信任](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-670-2b6e23407d/) | 5.5 | 后50% | 应用研究 | [#声音关系与推理](/audio-research-portal/papers/?concept=task.sound-reasoning) | - |
| 100 | [Intent Recognition in Speech\-to\-Text Processing in the Context of Natural Interaction with Cognitive Assistive Systems](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-793-d02d2b55e6/) | [德语养老陪护场景的语音到意图识别与边缘部署权衡](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-793-d02d2b55e6/) | 5.5 | 后50% | 应用研究 | [#口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot) | - |
| 101 | [Euskorpora: A Strategic Framework for Digital Sovereignty and Linguistic Inclusion of Basque in the Era of AI](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-93-469933ba5e/) | [Euskorpora：为巴斯克语构建数字主权与包容的语料、模型与共享基础设施](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-93-469933ba5e/) | 5.4 | 后50% | 系统技术报告 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 102 | [Amulwe Kimün: A Community\-Grounded Demo, Resource, and ASR Baseline for Mapuzugun](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-266-ea28d7d3c5/) | [社区共创的马普祖贡语学习平台与语音识别基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-266-ea28d7d3c5/) | 5.1 | 后50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 103 | [Same\-Language Subtitles for Low\-resource Languages: A Case of Bundelkhandi](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-246-9d12929ad0/) | [为邦德尔坎德语补同语字幕：移动标注与三段预处理的语料路线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-246-9d12929ad0/) | 4.8 | 后50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 104 | [Automatic Prediction of Child Speech Fluency with Game\-Based Data from German Preschoolers](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-439-3583e532da/) | [游戏采集的幼儿语音如何用简单有序模型预测人类流利度评分](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-439-3583e532da/) | 4.8 | 后50% | 应用研究 | [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) | - |
| 105 | [Listening for Ideology: Automatic Analysis of Character Speech in Historical Nazi Propaganda Films](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-461-c691c51ad0/) | [纳粹宣传片人物话语的自动分析：四步音频流水线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-461-c691c51ad0/) | 4.7 | 后50% | 应用研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |

---

## 📋 论文列表

### 1. [MUStReason 诊断视频语言模型的多模态讽刺语用推理](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-769-0bfad5a5c8/)

> 英文题目：*[MUStReason: A Benchmark for Diagnosing Pragmatic Reasoning in VideoLMs for Multimodal Sarcasm Detection\.](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-769-0bfad5a5c8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.2/10 | 清晰度 6.6/10 | 影响力 5.2/10 | 开源 8.0/10 | 可复现 7.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.769/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.769.pdf)

👥 **作者与机构**

- Anisha Saha：Max Planck Institute for Informatics, Saarland Informatics Campus；Saarland University
- Varsha Suresh：Saarland University
- Timothy Hospedales：The University of Edinburgh；Samsung AI Center, Cambridge
- Vera Demberg：Max Planck Institute for Informatics, Saarland Informatics Campus；Saarland University

📌 **核心摘要**

**问题与瓶颈：** 讽刺的话面含义与说话人真实意图相反，判定需要联合话语文本、说话语调、面部微表情与对话情境等多模态线索。现有视频语言模型多擅长描述与问答这类事实整合任务，缺乏从字面含义推断言外意图的语用推理能力。多数被测模型缺音频编码，难以利用语速、音高与重音等韵律提示。已有 MUStARD 系列数据集仅提供二分类标签，未标注何种线索起作用以及如何由线索得到标签。这导致无法区分感知错误与推理错误，也难以做针对性改进。

**核心思路与方法架构：** 与最接近的 Multimodal-CoT 相比，本文实质增量是诊断性标注 MUStReason 加显式解码的 PragCoT 提示框架，其余均沿用现成冻结模型而不做参数微调。单条会话视频样本先经四路感知并转为文本。VideoGPT+ 描述场景与人物动作。OpenFace 抽取面部动作单元并映射为表情描述。音频经 PyDub 抽取后由 Qwen2-Audio 描述语调与情感。LLaMA 3.1 分析话语文本情绪。再由 LLaMA 3.1 综合为含分类标签的推理总结，平均长度为 79.51 ± 16.48 个词元。推理时 PragCoT 要求模型先分别感知话语内容、声学特征、面部属性与视觉背景，再将面部归为给定 17 项动作单元列表中的类别，并将对话归为中性、隐喻、反讽或夸张四类之一，最后对比各模态字面与隐含意图的不一致，生成解释与标签。全程为离线整段处理，不涉及流式约束。

**关键实验与核心代价：** 在 MUStReason 的 1361 个片段上对 7 个视频语言模型比较 5 种提示策略，以准确率与宏平均 F1 为指标，PragCoT 在多数模型上优于零样本与 Multimodal-CoT 等对照。以 Qwen2.5Omni 在 MUStReason 上的讽刺分类为例，同表同列直接对照最强可比基线 Multimodal-CoT，PragCoT 的准确率（Acc）从 57.0 提高到 59.5，高于对照，宏平均 F1 从 56.9 提高到 59.3，高于对照。原文报告最高相对零样本分类提升达 20 %，相对上下文示例约 17 %，相对 Multimodal-CoT 约 2.4 %，p 值为 0.025。推理质量以 GPT-4.1 为自动裁判，对比生成推理与金标在视频、面部、音频、话语与整体上的相似度。正确预测整体为 3.02 ± 0.86，错误预测为 1.64 ± 0.73，高于错误预测。消融中去掉对话解码为 56.6 与 56.6，去掉面部解码为 59.0 与 58.7，完整版为 59.5 与 59.3，高于两个消融版本。代价是多步感知与解码增加生成量，原文仅报告在 A40 与 A100 上推理及最大 512 个新词元，未给出延迟或吞吐实测。

**适用边界与深读导览：** 结论仅在英语情景喜剧来源的双人对话片段、离线整段输入及冻结模型提示条件下成立，未覆盖多语言、文化差异明显的讽刺、长时或流式场景，也未扩展到幽默与广义反语。推理标注依赖自动模型生成，金标约占 34 %，银标含感知噪声，GPT 裁判可能引入偏好。图 3 图例为 Human Eval - Gold 与 Human Eval - Silver，两条均为人工评测，顶部网格与坐标轴标签在原图中截断缺失，不据此推断缺失轴数值。欲深究四路感知提示与 PragCoT 三步指令可查下方方法概述与细节详述，消融与满感知对照可查实验结果表格与分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以四路专家感知加综合生成推理标注，提供79.51±16.48词元统计与462金标校验，支撑感知与推理误差解耦诊断。

- 核心优势：在7模型多提示下设直接解码消融与满感知对照，并报告p值为0.025及ShareGPT4Video负结果保持透明。

- 主要短板：462银转金中56%需修正且多涉面部感知，银标含噪声而人工仅验证10加10样本，GPT-4.1兼任标注链与裁判存偏好风险。

- 主要短板：结论限英语情景喜剧双人离线片段，绝对F1仅50到65且未覆盖多语言文化与流式长时泛化。

- 主要短板：图3顶部网格截断缺失坐标轴标签且图例均为人工评测，图表可读性受损但正文已明确澄清不作数值推断。

🔗 **开源资源**

- 代码相关资源：<https://github.com/anisha0325/MUStReason> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

- 数据相关资源：<https://github.com/anisha0325/MUStReason> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 2. [六十年法语广播语音如何按性别年龄分层构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-459-e7d3d33011/)

> 英文题目：*[spINAch: A Diachronic Corpus of French Broadcast Speech Controlled for Speakers’ Age and Gender](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-459-e7d3d33011/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.6/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.459/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.459.pdf)

👥 **作者与机构**

- Simon Devauchelle：机构信息未能从会议 PDF 纯文本可靠映射
- David Doukhan：机构信息未能从会议 PDF 纯文本可靠映射
- Remi Uro：机构信息未能从会议 PDF 纯文本可靠映射
- Lucas Ondel：机构信息未能从会议 PDF 纯文本可靠映射
- Valentin Pelloin：机构信息未能从会议 PDF 纯文本可靠映射
- Olympia Imbert\-Brégégère：机构信息未能从会议 PDF 纯文本可靠映射
- Véronique Lefort：机构信息未能从会议 PDF 纯文本可靠映射
- Kévin Picard：机构信息未能从会议 PDF 纯文本可靠映射
- Emeline Seignobos：机构信息未能从会议 PDF 纯文本可靠映射
- Albert Rilliard：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 巴黎法语在 1955 年至 2015 年间的语音演变缺少可比的大规模历时证据。已有大规模语料以共时采集为主，难以支撑演变比较，而典型历时语料仅有数十位说话人且多为朗读，常因档案难寻而缺少女性样本。广播档案虽存有历史录音，但声学质量参差，性别与年龄分布不均，且已有数百人规模的法语广播研究因版权等原因未开放。在访谈与谈话类节目语体下，如何获得按性别、年龄与时期均衡且声学可用的开放语料，是本文要解决的瓶颈。

**核心思路与方法架构：** 与最接近的未开放广播档案做法相比，本文保留档案馆员分层挑选与人工确认目标说话人的做法，增量在于更新切分与音乐检测并统一清洗阈值，形成可比的开放管线。全部预训练切分、检测、转写与对齐模块均冻结推理串行执行，无训练更新，属离线处理。输入为法国视听研究院保存的广播电视档案，经解压为 16 kHz 单轨 WAV，流程依次完成音轨筛选、人工说话人定位、去重叠去噪音乐剔除、Whisper large-v3 转写与 Montreal Forced Aligner 3.0 强制对齐，再以双基频算法与 Burg 共振峰算法提取每元音中段中值，直接回应档案异质性与背景音乐对共振峰测量的偏置根因。

**关键实验与核心代价：** 语料共覆盖 2,109 位说话人、329.96 小时语音与 3,016,134 个可用口腔元音，原文第 2.4 节写作“3,016,134 million vowels”系多余 million 的字面笔误，应为 3,016,134。在覆盖七个时期、245 位说话人的 1 小时人工转写评估子集上，以人工转写为参照，Whisper large-v3 自动转写的词错率（word error rate, WER, 越低越好 ↓）为 11.7，高于 CommonVoice 15 法语子集报道值约 1 个点，同期音素错率为 7.74，元音子集为 10.26。在同一 64 位说话人的两套切分对照上，以第一共振峰（F1）为指标，Method [1] 得到 89,141 个口腔元音，Method [2] 得到 94,665 个口腔元音，而方法主效应为 χ2(1) = 0.084，p = 0.772，无显著差异，F2 与 F3 亦不显著。本文无人工主观听测，也未使用神经代理指标，均为转写与声学客观量。主要代价为约 40 天人工确认与约 11% 手工剔除，另有约 5.1% 长元音与 8.2% 音乐污染元音在清洗中去除，原文未披露推理时延或吞吐实测。

**适用边界与深读导览：** 结论仅适用于法国国家媒体访谈谈话语体中的巴黎法语，覆盖 20 岁至 95 岁人群，已排除电话、户外、强噪声与配音样本，不覆盖朗读以外的全部自发语体。转写偏置与录音实践演变仍可能影响早期结果，数据页与 Zenodo 声学文件可对照查阅，公式推导与消融对照可查阅下方方法与实验章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：2109位329.96小时3016134个可用口腔元音按7时期2性别4年龄分层覆盖，规模与均衡性扎实可核对。

- 核心优势：同64位两套管线对照F1方法效应χ2(1)=0.084 p=0.772，F2与F3亦不显著，支撑跨时期分布层面合并。

- 核心优势：INA数据页开放研究使用与Zenodo声学估计直接开放音频转写对齐与匿名人口学信息，可复核复用。

- 主要短板：原文写作3,016,134 million vowels系多余million的字面笔误，存在单位混写与表述瑕疵。

- 主要短板：原文2.1节将第二时期误写作1965-1956且局部图文趋势表述与单调收敛像素不一致，影响清晰度。

- 主要短板：Whisper存在系统性删除偏置，元音PER升至10.26且5.45%元音被删，低频元音计数存在偏置需注意适用边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 3. [议会长录音如何变为斯洛伐克语识别的 2,806 小时训练数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-282-66d211cbd3/)

> 英文题目：*[SloPal: A 60\-Million\-Word Slovak Parliamentary Corpus with Aligned Speech and Fine\-Tuned ASR Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-282-66d211cbd3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.7/10 | 技术严谨 6.3/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.282/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.282.pdf)

👥 **作者与机构**

- Erik Božík：VÚB Banka, Bratislava, Slovakia；NaiveNeuron
- Marek Suppa：Faculty of Mathematics, Physics and Informatics, Comenius University in Bratislava；Cisco Systems, Inc\.；NaiveNeuron

📌 **核心摘要**

**问题与瓶颈：** 斯洛伐克语公开训练数据不足 100 小时，Whisper 在 FLEURS 上低资源语言词错率 WER（Word Error Rate，越低越好 ↓）长期高于 10%，而英语等高资源语言可低至 3% 至 5%，差距主要来自数据稀缺而非模型容量。议会录音平均时长 3.6 小时、最长达 25 小时，与 Whisper 架构要求的 30 秒以内输入严重错位，且官方转写包含未实际播出的下午场内容，直接套用强制对齐会因长输入失效与文本冗余而失败。MediaPortál 自带说话人分段点击导航不准确，无法直接作为训练切分使用。

**核心思路与方法架构：** 与直接复用议会原始分段或训练专用强制对齐模型不同，本文保留完整文本库 SloPal 并另行派生可训练语音子集 SloPalSpeech，改动集中在与语言无关的锚点对齐与 30 秒重切分，保留 Whisper 原架构并做全参数微调。单条长会话的处理沿文本与音频双路并行，先将 DOCX 经 Apache Tika 转为 XHTML 并依据加粗、1 至 3 个姓名、15 词以内等启发规则切出说话人段，同步将 HLS 流经 FFmpeg 抽为 MP3 音频，再用 WhisperX 生成带词时间戳的参考转写，在 Levenshtein 距离为 1、50 词前向窗口、左右各 4 词上下文打分、短词跳过与最低 3 分约束下建立严格递增锚点，从起始锚点向后扫描至时间差超过 28 秒并留 2 秒缓冲构成候选段并截取对应音频。文本规模标题写 60M 词、正文写 66M 词与 220M 词元并含 330,000 个说话人分段，原文如此报告，存在字面算术出入，原文未解释，对齐后保留 2,806 小时与 402,966 个 30 秒以内片段，模型覆盖 244M 至 1.5B 参数且全部参数更新，未提及流式或实时约束。

**关键实验与核心代价：** 在 Common Voice 21 与 FLEURS 完整测试集上以 WER 为指标，微调后 Whisper-small 从 58.4% 变为 25.7%，在 Common Voice 21 上低于微调前，同时从 36.1% 变为 10.6%，在 FLEURS 上低于微调前，降幅按原文报道为 65% 至 70% 并接近 1.5B 参数基线 large-v3 的 20.8% 与 9.2%。微调后 large-v3 在两集上分别为 11.6% 与 5.5%，分别低于基线的 20.8% 与 9.2%，与 NVIDIA Canary-1B-v2 的 14.46% 与 6.82% 相比更低，而与 Parakeet-TDT-0.6B-v3 的 8.83% 与 10.07% 相比在 Common Voice 21 上更高、在 FLEURS 上更低，呈现一胜一负。Turbo 微调后在两集上分别为 13.2% 与 6.4%，高于微调后 large-v3 的 11.6% 与 5.5%，论文表述为与 large-v3 精度差距在 1 个百分点以内且少 730M 参数，论文推荐其为部署折中。本文未做人工主观 MOS 听测，仅用 WER 与人工抽查，主导收益来自议会数据本身，代价是按 40% WER 阈值过滤掉 171.73 小时与 24,310 个片段，并为 large-v3 引入 0.01 权重衰减以抑制过拟合。

**适用边界与深读导览：** 结论成立于议会正式体裁与上午场录音条件，音频覆盖率仅 68.5% 且转写含下午场冗余，域外词汇与自发口语不在验证范围，论文以 ostrov Nihau 被误为 ostrov Mihál 与高频 Pán poslanec 幻觉为例说明议会偏置，全参数微调同时带来多语言能力遗忘。资源已在 Hugging Face 合集 NaiveNeuron/slopal 下发布，可对照文本、音频与 4 个微调模型理解数据形态，不虚构听感。欲深究锚点打分与分段阈值可查下方方法概述和架构，模型对比与负结果可查实验结果，复现配置与缺失项可查细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：在两个公开完整测试集上四个规模微调均大幅低于各自基线且保留外部对照与退化行。

- 核心优势：文本库、2806小时对齐音频与四个微调模型均在Hugging Face验证HTTP 200可达并公开发布。

- 核心优势：与语言无关的单调锚点对齐无需训练专用强制对齐模型即可适配30秒Whisper输入。

- 主要短板：标题60M词与正文66M词及4096与4098小时存在字面算术出入且原文未解释。

- 主要短板：有效性仅抽5个会话且早停依赖各300条子集且无显著性检验与去重重叠说明。

- 主要短板：批量大小、优化器、调度策略、预热步数与数据增强等关键复现配置缺失较多。

🔗 **开源资源**

- 模型相关资源：<https://huggingface.co/collections/NaiveNeuron/slopal> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/collections/NaiveNeuron/slopal> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 4. [双人各说一种语言时识别系统为何失效](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-471-8edeeec17b/)

> 英文题目：*[MUSCAT: MUltilingual, SCientific ConversATion Benchmark](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-471-8edeeec17b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.4/10 | 开源 6.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.471/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.471.pdf)

👥 **作者与机构**

- Supriti Sinhamahapatra：Karlsruhe Institute of Technology
- Thai\-Binh Nguyen：Karlsruhe Institute of Technology
- Yiğit Oğuz：Karlsruhe Institute of Technology
- Enes Yavuz Ugan：Karlsruhe Institute of Technology
- Jan Niehues：Karlsruhe Institute of Technology
- Alexander Waibel：Karlsruhe Institute of Technology；Carnegie Mellon University

📌 **核心摘要**

**问题与瓶颈：** 无缝跨语言科学交流要求系统直接处理双人双语对话输入，其中每位说话人只说一种语言却需被完整理解，输出为两种语言各自的转写文本。现有主流路线多在单语朗读或会议语料上训练，遇到语种交替、说话人切换与科学专词时会出现语言误判，把后一段译成前一段语言或整段漏转。更深的失效来自评测与采集缺失，缺乏同时覆盖混合输入、领域词汇、语码切换、说话人切分与多设备音质的公开对话基准，常用词错率也难以反映专词与嵌入词错误。

**核心思路与方法架构：** 与已有闲聊或单语会议库相比，实质增量在于构造双语科学论文讨论的配对语音与转写，并配套三设备同步采集与三切分对照评测，保留离线转写任务而不做在线翻译。沿一条样本看，英语与德语说话人围绕同一论文各说一种语言，三路设备同步拾音，经手工对齐后形成三视角波形，再按单语且不超过 30 秒切分。随后先由 Whisper 生成草稿再由说话人本人校对专词并标注嵌入语词，最终产出 6 段录音、11 位说话人、共 64.22 分钟与 9,066 个词的集合，覆盖英语、德语、土耳其语、中文与越南语组合，并提供三设备乘以切分或未切分的多个版本。基线评测时冻结预训练模型只做推理，用人工切分保证单语输入，用自动切分考验语言同质性假设，以此直击切分与语言检测耦合的根因。

**关键实验与核心代价：** 在全部录音的 9 种设备与切分组合上，以词错率（Word Error Rate, WER, 越低越好 ↓）为指标，Whisper 从人工切分的 12.12、12.98 与 18.65 分别变为 PyanNet 切分的 23.19、22.78 与 21.89，再变为 SHAS 切分的 27.46、31.16 与 28.16，表明自动切分是主导代价。分语对看，OWL 人工切分下英语-德语为 10.88 而 SHAS 为 23.93，英语-土耳其语从 19.89 变为 57.41，原文描述为约 3 倍退化。在 OWL 录音人工切分英语子集上，以 WER 为指标，Whisper 为 10.32，低于最强可比基线 Phi-4 Multimodal 的 16.34，也低于 SALMONN 的 17.17 与 Wav2Vec2 的 31.74。同一设置下中文 WER 为 Phi 的 14.11 低于 Whisper 的 14.95，越南语 WER 为 Whisper 的 24.18 低于 Wav2Vec2 的 81.84，英语专词上面向参考的领域词错率为 35.08，约为总体 10.32 的 3.5 倍。全文仅用文本准确率族指标，未做人工主观听测，也未报告神经代理指标与推理时延。

**适用边界与深读导览：** 结论仅在受控室内、双人双语、英语必现且说话人具备 C1 英语能力的科学讨论条件下成立，未覆盖多人重叠、强噪声、电话信道与低资源语言部署。语料规模约 65 分钟且英语占优，设备与切分差异显著，跨设备与跨语对泛化需谨慎。欲深究采集对齐与标注流程可查下方方法概述和架构，欲核对分设备、分语对与专词和语码切换数值可查实验结果表格，欲了解承认的小规模与不均衡可查局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双人双语科学讨论配对采集加三设备同步与单语30秒预言切分对照SHAS与PyanNet，直击切分语言检测耦合。

- 核心优势：在9种设备切分组合上以WER对照并保留wav2vec2与SHAS大幅退化作为负结果，揭示自动切分主导代价。

- 核心优势：定义面向参考与假设的领域词错率公式并对嵌入英语词采用PIER聚焦专词与语码切换评估。

- 主要短板：语料仅约65分钟9066词且英语主导分布不均衡，结论限于受控室内双人双语英语必现条件。

- 主要短板：正文称Whisper各语言最低与中文Phi的14.11低于Whisper的14.95矛盾，且2.3至2.7倍与Phi约3.65倍存在字面算术出入。

🔗 **开源资源**

- 数据相关资源：<https://huggingface.co/datasets/goodpiku/muscat-eval> — 链接可访问（HTTP 200）；许可证：cc-by-4.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 5. [音素化还是罗马化：乌尔都语语音合成的数据集与输入表示对照](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-859-eba32e06d4/)

> 英文题目：*[A Benchmark Dataset and Comparative Evaluation of Phonemized and Romanized Urdu for Text\-to\-Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-859-eba32e06d4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.6/10 | 技术严谨 5.2/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.3/10 | 开源 10.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.859/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.859.pdf)

👥 **作者与机构**

- M Kaab Bin Shahid：University of Stuttgart, Germany
- Muhammed Izharuddin：Aligarh Muslim University, India

📌 **核心摘要**

**问题与瓶颈：** 乌尔都语文本到语音需要把书写文本映射为 22.05 kHz、16 位的高质量波形，还原鼻化元音、送气与不送气对立、卷舌音与咽化音等完整音位区别。主流做法直接以无统一规范的罗马化乌尔都语为输入，该写法缺少卷舌与咽音对应，使关键发音对比在输入端即丢失。原生波斯阿拉伯文字常省略短元音，同一字形可对应不同读音与词义，使字形到音素映射高度依赖语境。既有公开语料多为众包录音或数小时小规模数据，质量参差且少有三式对齐转写，难以支撑对发音建模的系统比较。

**核心思路与方法架构：** 本文的直觉是固定同一批语音而只切换文本表示，以受控对照证明音素化输入替代罗马化输入的效果，其余声学建模沿用现有非自回归框架。长录音经标准化、基于静音的切分与 100 ms 交界同步后形成 2 秒至 15 秒短片段，再由 faster-whisper 生成乌尔都语原文、确定性规则生成罗马化文本、espeak-ng 生成音素序列，三者逐句对齐存档。训练侧在 CoquiTTS 框架内从零训练 VITS 与 Glow-TTS 两套模型，不复用外语预训练权重，以单说话人子集为训练源，使文本表示成为唯一受控变量，直击罗马化信息丢失的根因。数据集共 88.59 小时、55,450 个片段，文中约称 89 小时，含 4 名男性说话人，全部以 22.05 kHz、16 位存储并附元数据与划分指南。

**关键实验与核心代价：** 在单说话人训练、每系统 500 个样本客观评测与每系统 50 个样本由 40 名母语者打分的主观评测下，音素化在两套模型上均高于罗马化对应项。平均意见分 MOS（Mean Opinion Score，越高越好 ↑）上，VITS 音素化为 4.38 ± 0.24，高于 VITS 罗马化的 3.86 ± 0.36，自然参考为 4.79 ± 0.12；Glow-TTS 音素化为 3.34 ± 0.28，高于 Glow-TTS 罗马化的 2.64 ± 0.31。词错率 WER（Word Error Rate，越低越好 ↓）上，Glow-TTS 音素化为 12.5%，低于同设置下 Glow-TTS 罗马化的 25.0%；字错率 CER（Character Error Rate，越低越好 ↓）上对应为 5.8% 与 11.8%，VITS 组亦呈同向降低。听感证据仅来自人工 MOS，未使用神经代理指标；代价侧音素化训练更长，在 NVIDIA V6000 GPU 48 GB、批量 64、3,000 epochs 条件下 VITS 需约 6 天对比罗马化约 5 天，Glow-TTS 需约 8 天对比约 7 天。

**适用边界与深读导览：** 上述结论成立前提是男性单说话人朗读体录音、自动转写加规则音素化的三式对齐质量，以及 faster-whisper 转写可懂度代理评测，未覆盖女性音色、多说话人联合训练、噪声与自发对话及跨域泛化等部署场景。原生乌尔都文虽作为三式之一提供，但未参与合成基准对照，论文亦未提供可试听音频演示页，仅给出代码与数据仓库地址。深究切分同步启发式、转写管线配置与词级语言学误差聚类可查阅下方方法概述和实验结果对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：88.59小时55450片段四名男性说话人22.05kHz三式对齐，VAD-SNR达48.52dB且自然语音MOS达4.79±0.12。

- 核心优势：同语音同模型下VITS音素化MOS4.38±0.24高于罗马化3.86±0.36，Glow组WER12.5%低于25.0%且三项MCD同向更优。

- 核心优势：40名母语者每系统50样本共250个受控无噪评测报告95%置信区间，并叠加词级混淆与词长分组语言学分析。

- 主要短板：表6乌尔都词形列乱码无法核对且表6与表8均存在两行数值完全重复，SNR跨组量级悬殊而无口径说明。

- 主要短板：仅男性单说话人朗读体训练评测，未验证女性多说话人噪声自发泛化，原生文本未参比且无显著性检验。

🔗 **开源资源**

- 代码相关资源：<https://github.com/KAABSHAHID/URDUTTS> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 数据相关资源：<https://github.com/KAABSHAHID/URDUTTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 6. [声音如何决定译文性别：语音翻译中统计先验与声学线索的分离研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-175-1cf862abec/)

> 英文题目：*[Voice, Bias, and Coreference: An Interpretability Study of Gender in Speech Translation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-175-1cf862abec/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.2/10 | 实验充分 6.6/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.175/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.175.pdf)

👥 **作者与机构**

- Lina Conti：Fondazione Bruno Kessler, Italy；University of Trento, Italy
- Dennis Fucci：Fondazione Bruno Kessler, Italy；University of Trento, Italy
- Marco Gaido：Fondazione Bruno Kessler, Italy
- Matteo Negri：Fondazione Bruno Kessler, Italy
- Guillaume Wisniewski：Laboratoire de Linguistique Formelle, Université Paris Cité, CNRS, Paris, France
- Luisa Bentivogli：Fondazione Bruno Kessler, Italy

📌 **核心摘要**

**问题与瓶颈：** 论文研究英语到西班牙语、法语和意大利语的直接语音翻译（speech translation， ST）中指说话人词语的语法性别指派，输入为说话人自然语音，输出为目标语言中带阴阳性标记的词形，例如英语 `I have become a student` 中的 `become` 在意大利语中须在阴性 `diventata` 与阳性 `diventato` 之间选择。文本机器翻译通常沿用阳性默认或刻板联想，而语音翻译还可利用音高与共振峰等声学线索，误称会带来修正负担与代表性伤害。常见假设把偏置简单归因于训练语料词频不平衡，并认定音高是关键线索，但模型是否逐词复制训练联想，以及解码器内在偏好与声学证据如何交互，仍缺乏因果证据。

**核心思路与方法架构：** 与仅报告准确率差异的偏置测量不同，本文不训练新模型，而是把同一语音翻译模型拆为编码器声学证据与解码器内在偏好并分别检验。以 `become` 到 `diventata` 与 `diventato` 的二选一为例，方法先统计该词形对在 MuST-C 训练语料中的出现占比与模型在假设中赋予两者的相对概率是否一致，再用零向量替换编码器输出以近似内部语言模型（internal language model， ILM）并比较其阳性偏好是否被完整模型推翻，随后在输入频谱图上做对比特征归因，将频谱切分为声学有意义区域并多次随机遮蔽，观察阴性与阳性相对概率变化以定位驱动性别选择的时频区域，并以遮蔽显著区域能否翻转预测作为因果校验。分析对象为仅在 MuST-C 上训练的多语言 Transformer 模型与单语 Conformer 模型，评测限定在 MuST-SHE 中指说话人且英语中性而目标语言须标记性别的词例，排除冠词，全程为离线推理且不更新参数。

**关键实验与核心代价：** 在 MuST-SHE 指说话人子集上，以性别准确率为指标，Transformer 模型阴性词为 77.09% 至 80.60%，阳性词为 91.41% 至 94.40%，均高于 Conformer 模型阴性词 39.21% 至 49.80% 与阳性词 72.50% 至 76.74%，且全文未做人工主观听测。训练统计显示 Transformer 假设中阳性形平均占比原文报告为 0.68 至 0.71，模型所产阴性词多为训练中较少见词形，说明模型未逐词复制词频联想。内部语言模型呈现明显阳性偏好而完整模型仍频繁推翻其低概率指派，遮蔽显著频谱特征可翻转性别预测，其中西班牙语阴性与阳性可翻转比例分别为 60.8% 与 19.2%，意大利语方向第一人称代词 `I` 为最高分词的百分比数值在可翻转样本与全部样本中分别为 46.2 与 33.3，且显著特征沿时间集中而沿频率分散，共振峰区得分高于 80 Hz 至 350 Hz 音高区。主要代价是归因需多次推理并逐档验证遮蔽，本文属诊断性分析而不产生新训练开销。

**适用边界与深读导览：** 结论成立前提是英语中性输入、罗曼语二元性别输出、MuST-C 单一训练语料与离线自回归解码，未覆盖非二元性别、类型多样语言对、流式与语音大语言模型场景。欲深究占比与偏好公式含义可看下文方法概述，欲核对分语言计数与翻转率可看下文实验结果，欲了解二元框架与嗓音推断的伦理讨论可看下文局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三语言双架构全量计数对照与37.0%至46.8%遮蔽翻转因果校验支撑声学结论。

- 核心优势：训练占比公式、零向量ILM隔离与对比频谱归因三路分离声学证据与解码器偏好。

- 核心优势：揭示共振峰区显著高于80至350Hz音高区并发现经由第一人称代词的声学指代链机制。

- 主要短板：零向量ILM等价性依赖外部文献未在本文验证，Gentle对齐存在误归且最大值聚合可能放大离群点。

- 主要短板：仅覆盖英语到西法意二元性别、过滤后仅三百量级样本且模型非最新，未量化翻转率统计不确定性。

🔗 **开源资源**

- 代码相关资源：<https://github.com/lina-conti/voice-bias-coreference> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 7. [离散语音 token 如何以不同形式保留性别信息](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-184-f9e0b69089/)

> 英文题目：*[Probing Discrete Speech Tokens of Spoken Language Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-184-f9e0b69089/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.0/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.6/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.184/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.184.pdf)

👥 **作者与机构**

- Sven Naber：Institute for Natural Language Processing &#40;IMS&#41; University of Stuttgart, Germany
- Julia Koch：Institute for Natural Language Processing &#40;IMS&#41; University of Stuttgart, Germany
- Pranav Singh：Institute for Natural Language Processing &#40;IMS&#41; University of Stuttgart, Germany
- Alberto Saponaro：Institute for Natural Language Processing &#40;IMS&#41; University of Stuttgart, Germany
- Ioanna Karagianni：Institute for Natural Language Processing &#40;IMS&#41; University of Stuttgart, Germany
- Ngoc Thang Vu：Institute for Natural Language Processing &#40;IMS&#41; University of Stuttgart, Germany

📌 **核心摘要**

**问题与瓶颈：** 口语语言模型以离散语音词元为统一接口，音频经分词器量化为词元序列，再经语言模型与合成后端还原波形，词元同时承担信息通路与瓶颈功能。若说话人或音素信息在量化阶段丢失，后续模块无法可靠恢复；若本应解耦至参考信号或全局嵌入的信息仍残留于词元，生成控制会被暗中干扰。现有路线或孤立分析分词器阶段，或经由音素分类与说话人验证等下游任务间接推断词元质量，缺乏对分词器输出到模型生成词元的多阶段直接对比，也未阐明同一属性在不同数据集与不同条件机制架构间的稳定性，因而难以指导可控合成中的表示设计。

**核心思路与方法架构：** 与最接近的孤立分词器分析与下游任务间接评估相比，增量在于提出模型无关的三互补探针并排比较同一话语在三个阶段的词元。音频经 Montreal 强制对齐按中心时间采样映射为等长词元与音素序列，文本经字节对编码分词后与参考语音条件共同送入以 Qwen2.5-0.5B 为基座的文本语音语言模型，自回归生成目标语义词元。CosyVoice2 以每秒 25 个词元生成语义词元，经因果流匹配加说话人嵌入生成梅尔频谱再经声码器合成，SparkTTS 以每秒 50 个词元生成语义词元并联合固定长度全局词元经 BiCodec 解码器直接重建。三探针分别检验分布差异、可恢复性与音素实现，本次探测为离线分析而非流式部署验证，未训练新模型。

**关键实验与核心代价：** 在 LibriTTS-R 上，CosyVoice2 零样本词元性别分布散度为 0.0614，高于分词器词元的 0.0385；在 VCTK 上，分词器为 0.1183 且高于随机基线 0.0011，零样本为 0.1080 且高于基线 0.0009，而纯文本词元为 0.0013 与基线 0.0012 基本持平。分类器平衡准确率显示 CosyVoice2 分词器与零样本在两库均高于 0.9，VCTK 纯文本回落至 0.50 附近；SparkTTS 在 LibriTTS-R 上零样本 0.0162 高于分词器 0.0079，归一化份额特征在 VCTK 上仅为 0.500 与 0.529。探索性效价、唤醒度与支配度探针整体较弱，相对较强的例外是 VCTK 支配度上的 CosyVoice2 的 0.635 与 0.637 及 SparkTTS 的 0.688 与 0.587。静音移除后 CosyVoice2 仍高于随机，而 SparkTTS 份额特征在 LibriTTS-R 上由 0.717 崩塌至 0.500，听感验证仅为 1 名专家定性判断，未提供多人主观评分或神经代理指标对比，原文未披露推理成本。

**适用边界与深读导览：** 上述性别结论成立前提为二元数据集标签与两个英语朗读库及两种架构，外部情感模型标注的效价等结果仅具探索性且可能混入说话人与标注噪声，探针均为相关性证据而非因果操纵。错配生成显示 CosyVoice2 感知性别由参考嵌入决定而 SparkTTS 呈现男女混合，因而词元可恢复性不等于生成控制力。未覆盖多语言、自发语音、其他分词器与非二元性别场景，也未验证部署延迟与成本。欲深究散度与偏置分数定义及共享文本与静音移除的完整对照，可查阅下方方法、实验与局限章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三探针分别检验分布差异、可恢复性与音素实现并在共享音素空间比较，阈值与划分公开可核查。

- 核心优势：两公开库8行主比较以20次打乱与纯文本为基线，CosyVoice2份额跨阶段余弦达0.8940与0.9625且复现标记稳定。

- 核心优势：探测框架代码仓库HTTP200可访问共15个文件许可为MIT，含完整分析输出可供离线核对。

- 主要短板：错配生成听辨仅1名专家每设置25样本定性判断，未组织多人盲测、置信区间及代理指标对比。

- 主要短板：全部分析为描述性相关而非因果，未做词元层面干预操纵且外部情感标注引入噪声与混杂。

- 主要短板：解码温度束宽采样策略与分类器正则化求解器及总量时长与推理成本原文均未说明。

🔗 **开源资源**

- 代码相关资源：<https://github.com/DigitalPhonetics/SpeechTokenProbing> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 8. [WhiteHouse：覆盖 8 个阿拉伯方言的首个语音翻译语料与基准评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-463-e3ff823b5a/)

> 英文题目：*[WhiteHouse: Translation of the Casablanca Corpus for Multi\-dialectal Arabic Speech Translation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-463-e3ff823b5a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.1/10 | 技术严谨 5.9/10 | 实验充分 7.1/10 | 清晰度 5.2/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 5.0/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.463/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.463.pdf)

👥 **作者与机构**

- Fethi Bougares：ELYADATA；Laboratoire Informatique d’Avignon, Avignon, France
- Salima Mdhaffar：Laboratoire Informatique d’Avignon, Avignon, France
- Yannick Estève：Laboratoire Informatique d’Avignon, Avignon, France

📌 **核心摘要**

**问题与瓶颈：** 语音到文本翻译需将源语言语音直接转为目标语言文本。级联路线先由自动语音识别生成源语言转写，再由机器翻译转为目标文本，存在误差传播、高延迟与高训练成本。端到端模型将两级合一，但高度依赖大规模语音、转写、翻译三向平行语料，而现有语料集中于英语、汉语、法语及 CoVoST 等多语集合，低资源口语方言覆盖不足。阿拉伯语各方言是现代标准阿拉伯语的口语非正式变体，相互近乎难以互通，且缺乏统一书写与正字法，使依赖源语言词形的级联难以实施，而既有阿拉伯语语音研究多集中于方言辨识与语音识别，缺少多方言语音翻译基准。

**核心思路与方法架构：** 与最接近的单方言翻译语料相比，增量是保留 Casablanca 数据集 8 个方言的音频与转写，按 LDC 阿拉伯语到英语翻译指南增加每条转写的英语译文，形成语音、转写、翻译三向平行的 WhiteHouse 数据集并用于基准评测，其余音频与划分保持不变。沿单条样本看，16 kHz 波形与对应方言转写一同进入两阶段人工流程，先由译者主要依据转写初译、仅在转写不清时参考音频，再经第二阶段按指南校对笔误与违规，输出英语译文，评测时同一音频经重采样至 16 kHz 后送入多语模型离线整句解码为英文文本。所评模型包括基于 Transformer 编解码的 Whisper small、medium 与 large-v3，统一语音文本框架 SeamlessM4T-v2-large，以及 Whisper-large-v3 音频编码器加 Qwen-7B 大语言模型组成的 8.2B 参数 Qwen2-Audio-7B-Instruct，其中 Qwen2-Audio-7B-Instruct 仅做零样本，Whisper 与 SeamlessM4T 另以每方言约 45 分钟做 5 个训练轮次的少量微调，原文未说明层冻结与参数更新边界。

**关键实验与核心代价：** 在 WhiteHouse 测试集上以区分大小写并去标点后的 BLEU（↑）与 chrF++（↑）计分，按表 3 列序零样本下 Qwen2-Audio-7B-Instruct 在约旦为 21.2 / 43.8，高于 Whisper-large-v3 的 19.5 / 41.6，在阿联酋为 14.3 / 36.0，高于 Whisper-large-v3 的 12.3 / 32.7，在埃及为 16.5 / 38.2，高于 Whisper-medium 的 14.2 / 35.4 和 Whisper-large-v3 的 11.4 / 32.1，而毛里塔尼亚仅为 3.9 / 19.8，摩洛哥仅为 5.2 / 22.3，显示低资源方言更弱。少量微调后多数组合上升，如阿尔及利亚 SeamlessM4T-v2-large 从零样本 4.0 / 23.0 变为 13.2 / 35.8，约旦从 13.9 / 35.8 变为 25.5 / 47.2，但埃及 Whisper-large-v3 按表列归属应为从 11.4 / 32.1 变为 7.5 / 33.6，BLEU 下降而 chrF++ 微升，属负结果，而正文第 5 节将其零样本写成 16.5，该值按列序属 Qwen2-Audio-7B-Instruct 列，存在归属矛盾，原文未解释。全部评测仅用 BLEU 与 chrF++，未做人工主观听测与显著性检验，也未报告 RTF 或时延，微调成本仅体现为单节点 Tesla A100 80 GB 上每方言约 45 分钟数据训练 5 个训练轮次，零样本解码使用单节点 Quadro RTX 6000 24 GB。

**适用边界与深读导览：** 结论仅在 Casablanca 已公开的验证与测试子集成立，每方言每划分约 1 小时，无训练集，翻译质量无一致性分数，且词数表埃及测试集 10,116 / 12,228 与毛里塔尼亚测试集 10,116 / 12,228 逐字相同，原文如此报告，存在字面重复，原文未解释，加之正文对 large-v3 总体占优及仅在约旦与阿联酋被 Qwen 超过的概括与表 3 同列多格 medium 或 Qwen 更优不符，引用时须以表格列值为准。未覆盖训练集可得后的扩展、电话对话之外的自发场景、流式实时部署及级联系统的直接对比，数据集可经论文所给 Hugging Face 链接获取以复核划分与文本。欲深究翻译指南两阶段流程、词数分布与零样本及少量微调两表细节，可查阅下方方法概述和架构与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个覆盖阿尔及利亚等八个方言的三向语音转写翻译平行语料，遵循LDC指南的两阶段人工翻译质控流程。

- 核心优势：在同一测试集上系统对比Whisper多尺寸等代表性模型零样本与少量微调，并如实保留埃及BLEU退化负结果。

- 核心优势：数据集经HuggingFace链接公开可访问并配套披露每方言时长段数与词数划分细节。

- 主要短板：正文埃及16.5分BLEU模型归属与表格列序矛盾，且large-v3总体占优概括与多格medium更优冲突。

- 主要短板：翻译质量无译者间一致性量化且成因解释均为推测，少量微调复用验证集切分削弱评估独立性。

- 主要短板：仅称默认参数而未说明层冻结与参数更新边界，束宽温度等解码设置及训练时长均未披露。

🔗 **开源资源**

- 数据相关资源：<https://huggingface.co/datasets/fbougares/WhiteHouse> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 9. [方言感知与双文字联合如何提升低资源台湾客家话识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-491-9840435f49/)

> 英文题目：*[Efficient Dialect\-Aware Modeling and Conditioning for Low\-Resource Taiwanese Hakka Speech Processing](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-491-9840435f49/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)；[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.3/10 | 技术严谨 6.4/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.491/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.491.pdf)

👥 **作者与机构**

- Peng An\-Ci：机构信息未能从会议 PDF 纯文本可靠映射
- Kuan\-Tang Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Tien\-Hong Lo：机构信息未能从会议 PDF 纯文本可靠映射
- Hung\-Shin Lee：机构信息未能从会议 PDF 纯文本可靠映射
- Hsin\-Min Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Berlin Chen：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 台湾客家话是低资源濒危语言，输入为连续语音声学特征序列，输出需同时支持台湾客家汉字 (Hanzi, 漢字) 与客家拼音 (Pinyin, 拼音) 两套书写，覆盖四县、南四县与海陆 3 种方言。同一语义在不同方言中字形与读音均分化，如“他生气了”在四县为“佢發譴哩 gi11 fad2 kien31 le24”，在海陆为“佢發閼咧 gi55 bod5 ad5 le53”，同字异音与异字同义并存。标准编码器被迫将语言内容与方言风格混杂在同一表示中，致使作为内部语言模型的预测网络需为同一概念学习多套冗余映射，而面向高资源语言的独立预测网络或方言标识 (dialect ID) 条件方案在数据稀缺时难以训练稳健专用部件。

**核心思路与方法架构：** 与最接近基线共享编码器多任务换能器相比，本文增量在于编码器侧方言感知建模与解码器侧方言条件同时介入，并以参数高效预测网络支撑双正字法联合解码，其余循环神经网络换能器 (Recurrent Neural Network Transducer, RNN-T) 主干予以保留。沿单条语音样本看，输入声学特征序列经 6 个块的 Zipformer 共享编码器得到隐藏表示，辅助方言分类器 (Auxiliary Dialect Classifier, ADC) 以注意力汇聚压缩为定长向量并经线性层输出方言对数几率 (logit)，方言信息集成 (Dialect Information Integration, DII) 则将方言标识映射为方言嵌入并以前缀拼接形成增强表示送入两个联合网络。汉字与拼音各配独立的无状态预测网络与联合网络，目标词表各扩展 K = 3 个方言标识，交错式条件 (Token-Interleaved Conditioning, TIC) 将目标序列扩展为带方言标识的交错形式，使每步预测持续接受方言上下文。训练以剪枝换能器损失之和叠加交叉熵辅助损失构成最终目标，其中权重 λ 为 0.5，训练用真实方言标识做教师强制，推理用 ADC 预测标识取嵌入，解码不引入新增搜索操作，编码器与预测网络分工分别直击表示混杂与映射冗余。

**关键实验与核心代价：** 在 HAT 语料自建方言均衡子集上评测，总计 82.32 小时 41,636 条，训练集 73.91 小时 36,867 条，开发集 3.95 小时 2,330 条，测试集 4.46 小时 2,439 条，说话人互不重叠且方言均衡，指标为汉字字符错误率 (character error rate, CER, 越低越好 ↓) 与拼音音节错误率 (syllable error rate, SER, 越低越好 ↓)。混合方言训练的单任务基线汉字 CER 为 6.07%，拼音 SER 为 8.29%，均低于任一单方言训练，如海陆单方言汉字 CER 为 17.27%。多任务基线 MTLHP 将汉字 CER 降至 5.57%，拼音 SER 降至 7.99%，相对单任务基线分别降低 8.23% 与 3.61%。完整模型 ADC + DII + TIC 取得汉字 CER 2.61% 与拼音 SER 4.97%，相对单任务基线 6.07% 与 8.29% 降低，原文报告相对改善为 57.00% 与 40.41%。关键消融显示 TIC 单独已达 2.71% 与 4.98%，而前置条件 PRSC 恶化至 10.54% 与 12.88%，后置条件 PSC 仅得 5.41% 与 7.76% 且推理常漏发方言标识。代价侧参数量从 71.73 M 增至 78.71 M，单张 RTX-3090 GPU 上 5 次平均逆实时因子 (Inverse Real-Time Factor, RTFx, 越高越好 ↑) 从 1101.63 升至 1309.86，解码复杂度未增。本文为语音识别任务，未设人工主观平均意见分听测，亦未使用 UTMOS / DNSMOS 等神经代理指标。

**适用边界与深读导览：** 结论成立依赖混合方言均衡训练与测试同分布、训练期已知方言标签且推理期依赖 ADC 预测的 100.00% 方言准确率，仅覆盖四县、南四县与海陆 3 种方言，未含大埔、饶平与诏安，未引入 wav2vec / Whisper 等外部预训练，未验证跨语料与噪声部署。论文脚注给出代码仓库链接，深究编码器与预测网络公式、三种条件目标序列构造与正确率扰动 stress test 可查阅下文方法概述和架构与实验结果对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TIC将汉字CER从多任务基线5.57%降至2.71%，最终组合达2.61%与拼音4.97%实现量级跃升。

- 核心优势：保留PSC漏发与PRSC退化至10.54%/12.88%负结果，并设标识正确率0%-100%扰动stress test剥离通路贡献。

- 核心优势：在82.32小时41636条方言均衡说话人互不重叠子集上验证混合训练6.07%/8.29%全面优于单方言训练。

- 主要短板：最终行拼音相对提升报告40.41%与同表8.29/4.97直算约40.05%存在字面算术出入，且结论维持相同RTF与表RTFx提升口径冲突。

- 主要短板：测试集每方言仅1名说话人致ADC100.00%准确率或混入说话人线索，且DII训练用真值推理用预测的暴露偏差未量化。

- 主要短板：比较限于自建基线无外部系统对照，未验证跨语料与噪声部署，外推至其他低资源多方言语言依据不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 10. [同一人群双语双模态基准如何统一语法纠错、作文评分、形态标注与语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-137-72a4a23ec4/)

> 英文题目：*[A Bilingual Bimodal Benchmark for Arabic\-English NLP across Grammatical Correction, Essay Scoring, Morphological Tagging, and Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-137-72a4a23ec4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.3/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.137/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.137.pdf)

👥 **作者与机构**

- Bashar Alhafni：Mohamed bin Zayed University of Artificial Intelligence
- Injy Hamed：Mohamed bin Zayed University of Artificial Intelligence
- Fadhl Eryani：University of Tübengen；New York University Abu Dhabi
- David Palfreyman：United Arab Emirates University
- Nizar Habash：Mohamed bin Zayed University of Artificial Intelligence；New York University Abu Dhabi

📌 **核心摘要**

**问题与瓶颈：** 现有 NLP 评测资源多为单任务单语言单模态，形态标注常与语法纠错、作文评分、语音识别分立，难以在同一人群上比较母语与二语写作水平、拼写词汇与熟练度差异，也难以刻画阿拉伯语双言现象与英语口音、方言及语码切换带来的形态与识别困难。ZAEBUC-W1 仅覆盖扎耶德大学一年级学生的 214 篇阿拉伯语作文与 388 篇英语作文，口语部分虽有约 12 小时会议录音与转写，但自动形态标注在方言和切换处不可靠，跨任务跨语言跨模态的统一基准仍然缺失。

**核心思路与方法架构：** 核心洞察是只有同一人群对齐的双语双模态统一标注，才能让纠错、评分、形态与识别在可比口径下相互印证。本文将 ZAEBUC-W1 、 ZAEBUC-W2 与 ZAEBUC-Spoken 整合为 ZAEBUC* 并补齐缺失标注，不提出新模型。书面支路以单篇作文为输入，先经语法纠错层做拼写与语法最小编辑校正并以字符级相似度 98.3% 与 98.7% 的双人一致性校验保证可信，再由作文评分层让三名双语标注者独立给出 CEFR 等级并取数值平均为整体标签以平滑主观偏差，最后在校正后干净文本上由形态标注层按宾州阿拉伯树库式切分、通用依存词性标注及带变音符词典形还原完成切分与标注，形成纠错输出直供后两步的表征流。口语支路以会议录音转写为输入，沿用同一形态规范并将指示代词统一修正为 PRON ，同时纳入现代标准阿拉伯语、海湾方言与英语口音及语码切换话语，使书面与口语共享同一标注体系。规模与训练边界上书面按训练集约 70% 、开发集与测试集各约 15% 切分并保持 CEFR 均衡，口语仅设开发集与测试集，建模时仅微调作文评分的 CAMeLBERT MSA 与 BERT 并更新参数，而纠错、形态专用模型与 Whisper large-v3 保持冻结， GPT-4o 、 GPT-5 、 Fanar 与 Jais-30B-Chat 仅用四例少样本或零样本提示，从而以统一人群与统一标注直击资源分散不可比的根因。

**关键实验与核心代价：** 在 ZAEBUC-S 独立录音上，Whisper large-v3 的 WER（词错率，越低越好 ↓）在 AR 开发集上从无语言标识时的 41.4 变为有正确语言标识时的 37.2，低于无标识条件，EN 同条件下则从 12.9 变为 12.8，显示阿拉伯语识别明显弱于英语且语言标识仅带来有限改善，CSW 开发集则维持在 49.6 附近无改善。在 ZAEBUC-S AR 开发集形态标注准确率（越高越好 ↑）上，CAMeL Tools 与 Stanza 联合系统的切分与词典形为 89.0 与 62.5，分别高于 GPT-5 的 85.4 与 28.7，EN 开发集对应为 96.9 与 98.7 对 96.7 与 94.6，表明大模型在阿拉伯语带变音符词典形上失效。在 ZAEBUC-W1 EN 开发集作文评分中，微调 BERT 的 QWK 为 62.1，高于 GPT-5 的 44.3，而宏 F1 呈现弱相关。本文 ASR 仅用 WER，形态仅用准确率，未做听感主客观对比。主要代价是数据规模小，商用闭源大模型版本不稳定影响复现，以及阿拉伯语与语码切换识别与词典形还原仍大幅落后。

**适用边界与深读导览：** 结论仅在扎耶德大学本科生同一人群、书面 MSA 与会议口语含海湾方言、埃及方言及英语口音和语码切换范围内成立，未覆盖其他人群、领域、方言与自发场景，W2 经 Google Forms 提交允许校对工具与 W1 禁用校对工具的条件差异也限制直接比较。资源主页为 http://www.zaebuc.org/ ，可对照转写与校正样例理解切分与标注差异。欲深究切分方案、CEFR 平均规则、M2 与 ERRANT 对齐及提示模板，可查阅下文方法概述与附录对应表格与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一人群双语双模统一标注覆盖纠错评分形态识别四任务且校正与形态双人一致性达98%以上。

- 核心优势：在书面与口语划分上并列传统微调工具与大模型提示基线并以多参考与语言标识对照分离设定差异。

- 核心优势：经同一主页公开ZAEBUC*并更新W1与口语发布提供可复用的基准产物。

- 主要短板：W2经表单允许校对工具与在线查阅而W1禁用使跨届比较混杂采集条件且CEFR加权Kappa仅0.56与0.43。

- 主要短板：数据规模较小且人群单一仅覆盖扎耶德大学本科生有限方言领域口语无训练集限制跨场景泛化。

- 主要短板：微调超参、硬件时长与解码参数未说明影响按文复现完整度。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 11. [从预定义关键点到立场与支撑：第二语言英语口语内容诊断基准语料解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-146-5689ec3345/)

> 英文题目：*[A Benchmark Corpus for the Diagnostic Assessment of Content in L2 English Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-146-5689ec3345/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.7/10 | 技术严谨 6.2/10 | 实验充分 5.7/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 6.0/10 | 可复现 6.4/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.146/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.146.pdf)

👥 **作者与机构**

- Kosuke Doi：Seikei University
- Justin Vasselli：Nara Institute of Science and Technology
- Taro Watanabe：Nara Institute of Science and Technology

📌 **核心摘要**

**问题与瓶颈：** 第二语言 (L2) 英语口语需分发音、流利度、语法、词汇与内容作分析性评分，其中内容对人工评分决策影响重大，但人工打分与诊断反馈耗时费力。已有关键点检测沿 Wang 等人路线，依据听读源材料预定义关键点并检测学习者回应是否包含，可用于评分与反馈，但仅面向综合题，且开发数据均未公开。对于独立题与交互题，学习者依据自身经历与观点作答，内容开放多变，固定清单无法枚举全部合理立场与论证，沿用预定义清单路线难以实施。本文面向角色扮演对话转录，输入为学习者话轮文本，输出为内容要素跨度及其话语角色与质量标签，以支撑内容诊断。

**核心思路与方法架构：** 与最接近的基于源材料的预定义关键点方法相比，本文保留检测内容是否包含的诊断目标，将关键点重定义为可跨题迁移的话题展开要素及其连接与清晰度。材料为 ICNALE GRA 全部 140 段角色扮演转录，任务为学生劝说反对兼职的主管允许继续兼职，仅标注学习者话轮。立场取赞成、反对、附条件、不明确与无关 5 类，支撑取主张、证据、反驳与总结 4 类，主张与总结附加赞成或反对取向，立场、主张与总结再取有效、不足、隐含与缺失 4 档清晰度，缺失时跨度记为 n/a，每个实例标注最小跨度并保留主张与证据或反驳的连接。指南经多轮修订与试标注并纳入两名有英语作为外语教学经验研究者的反馈，大语言模型 (large language models, LLMs) 实验为零样本冻结调用，不更新参数，要求切分为最小单元并输出 JSON，全链路为离线文本流程，暂不对齐音频。

**关键实验与核心代价：** 按 4 项内容相关分析分之和以均值加减一个标准差划分为 low 28 段、mid 87 段与 high 25 段，每个主张平均被支撑数从 low 组 1.29 个变为 mid 组 1.97 个再变为 high 组 2.68 个，单因素方差分析加 Tukey 检验显示三组两两差异均达到 \(p \lt  0.05\)，有效主张数均值从 low 组 2.07 个变为 mid 组 3.14 个再变为 high 组 4.08 个，高组高于低组且差异显著，高组约 50% 主张有证据或反驳支撑，而中低组约 30%，各组约 20% 到 30% 回复未显式表述立场。在自建 140 段转录数据集上的零样本关键点检测评测中，忽略标签仅看跨度重叠时以 F1 为指标，GPT-5 精确匹配 F1 为 0.22，高于 Gemini 2.5 Flash 的 0.11，部分匹配 F1 为 0.86，高于 Gemini 2.5 Flash 的 0.66，但位置跨度精确匹配准确率仅为 GPT-5 0.093 与 Gemini 0.121，而位置标签准确率高于 0.9，claim、evidence、rebuttal 与 conclusion 的精确与部分匹配 F1 均处低位，最高仅约 0.5。主要代价是跨度过宽，平均跨度长度从人工标注 11.43 词变为 GPT-5 14.74 词与 Gemini 19.74 词，参考被包含于预测的 \(ref \subset tgt\) 比例分别达到 0.466 与 0.495，接近半数。

**适用边界与深读导览：** 结论仅在单话题角色扮演转录、学习者话轮文本与话题展开标注体系下成立，位置标签几乎全为赞成，未覆盖音频韵律与发音信息、吸烟禁令话题、独白模块、跨语言迁移及在线课堂部署中的隐私与算力约束。语料获取受原 ICNALE 许可限制，禁止转载全部或部分数据，新标注不得公开上网且不得输入用于训练的生成式服务，140 段不足以训练模型。欲深究要素定义、分级标准、表 1 立场与清晰度分布、表 3 分要素精确率与召回率、表 4 过宽跨度示例与图 2 提示词设计，可查阅下文方法与实验章节中的说明与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：指南经多轮修订并纳入两名有英语教学经验研究者反馈，仅标注学习者话轮并定义最小跨度与连接，标注体系完整自洽。

- 核心优势：按内容分析分分组并用单因素方差分析加Tukey检验验证每主张平均支撑数三组两两p小于0.05，有效主张数区分显著。

- 核心优势：语料与标注指南经ICNALE下载页附条件发布且数据集HTTP200可达，为诊断评估对比提供可复用基准基础。

- 主要短板：标注一致性未量化，多轮试标注无法替代可报告的信度系数，制约标注质量的可信度评估。

- 主要短板：精确匹配F1仅0.22与0.11而部分匹配虚高，平均跨度膨胀至14.74与19.74词且参考被包含比例近半数，边界过宽且话语角色分类仍弱。

- 主要短板：新标注不得公开上网且不得输入用于训练的生成式服务，无代码与评测管线仓库，制约基准的广泛复用。

🔗 **开源资源**

- 数据相关资源：<https://language.sakura.ne.jp/icnale/download.html> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 12. [德语多模态讽刺检测：人类靠声音，模型靠文字](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-25-0f1114fc26/)

> 英文题目：*[MuSaG: A Multimodal German Sarcasm Dataset with Full\-Modal Annotations](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-25-0f1114fc26/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.1/10 | 实验充分 6.2/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 3.0/10 | 可复现 8.2/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.25/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.25.pdf)

👥 **作者与机构**

- Aaron Robert Scott：Karlsruhe Institute of Technology, Germany
- Maike Züfle：Karlsruhe Institute of Technology, Germany
- Jan Niehues：Karlsruhe Institute of Technology, Germany

📌 **核心摘要**

**问题与瓶颈：** 讽刺是字面与意图相反的比喻语言，在社交媒体与电视脱口秀中普遍存在，会反转语句极性，给情感分析与内容审核带来持续困难。现有大多模态讽刺数据集为英语，且多依赖自动收集标签，缺少按模态分离的人工标注，无法衡量模型究竟利用了哪路线索。随着多模态大语言模型出现，检测需同时整合文本措辞、语音韵律与视觉表情并识别模态间不一致，而仅靠文本线索难以还原真实对话中的讽刺，人类在对话中更依赖音频，模型却偏向文本，形成明显错位。

**核心思路与方法架构：** 核心洞察是以人工精选与分模态独立标注逼出真实可比的人-模型差距，而非用自动标签放大文本偏置。研究分 4 步沿表征流推进：第一步从 4 档德国电视讽刺节目人工挑选 214 个语句，覆盖 120 个讽刺与 94 个非讽刺，女性与男性说话人语句各 107 个，总时长 32.68 分钟，平均每句 9.16 秒与 22.85 个词；第二步将语音转写经母语者校对并对齐音频与视频，音频保留 44.1 kHz 与 320 kbps，视频下采样至 426×240 像素与 15 fps；第三步由 12 名德语熟练者每句经 3 人按音视频整体或单一模态单次判断后多数投票定标签，多模态 Fleiss Kappa 为 0.623，单模态为 0.594，并划分出 155 个全员一致的 MuSaG-FullAgree 子集；第四步以冻结推理方式评测 9 个开源与商用模型，不做微调，仅比较通用与模态专用两种英文提示词取最优，从而直击自动标签与模态耦合的根因。

**关键实验与核心代价：** 在 MuSaG 全集上以精确率、召回率与 F1 为指标，文本单模态下 Qwen3-8B 的 F1 为 83.28，高于同为纯文本的 Qwen2.5-7B-Instruct 的 71.33，而 Gemini-2.5-flash 在文本-音频组合下 F1 为 86.91，高于其纯文本的 83.75 与纯音频的 66.95，文本-视频组合为 83.63，音视频组合为 74.89，三模态全量为 83.38，反而低于文本-音频组合。在 MuSaG-FullAgree 上人类文本 F1 为 86.14，略低于 Qwen3-8B 的 87.76，但人类更擅长听音辨讽，差距在音频与视频上拉大。增加至多 15 秒前文语境后所有最佳模型均退化至接近随机，Qwen3-8B 文本 F1 从 83.28 变为 45.57，Gemini-2.5-flash 音频从 66.95 变为 53.01，视频从 60.53 变为 51.10，音视频从 74.89 变为 52.2，表明上下文引入干扰而非增益。代价上本文为免训练诊断工作，无训练开销，成本集中于人工精选、转写校对与多轮独立标注，工程代价是视频常引入噪声与三模态融合不稳定，推理需为每种模态组合单独选提示与生成参数。

**适用边界与深读导览：** 结论成立于德国电视讽刺节目、短句孤立分类与人工转写校对条件下，未覆盖自发日常对话、多方言与长时话语，也不保证下采样视频与压缩音频之外的部署表现，数据集以公开链接而非视频文件发布，文化与主观偏见仍可能影响标签。深读可对照下方方法概述与架构看挑选与标注流程，对照细节详述与实验结果查 Table 3、Table 5 与 Table 6 的原始数值及上下文失效案例。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：人工精选214句性别平衡三路对齐数据，每句3人单模态单次判断避免偏置，多模态Kappa达0.623的一致性检验扎实。

- 核心优势：以9模型7种模态组合冻结评测对照人类，揭示人类最依赖音频而模型最依赖文本的反向错位及15秒语境一致退化的负结果。

- 主要短板：原文Table3中Qwen2.5-Omni-7B音频80.63等三行宏F1高于同行精确率与召回率，存在未解释的字面算术出入。

- 主要短板：样本仅214句32.68分钟集中4档讽刺风格电视节目，视频下采样至426×240与15fps且语境实验无人类对照，未报告置信区间。

- 主要短板：未提及代码与权重链接，数据集仅发布原始视频链接而非视频文件且无可验证官方HTTPS资源URL，核心产物仅部分公开。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 13. [跨任务视角下的印度语音数据集画像：哪些语料可复用，哪些任务与语言仍缺数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-467-44ec410e64/)

> 英文题目：*[Task\-Lens: Cross\-Task Utility Based Speech Dataset Profiling for Low\-Resource Indian Languages](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-467-44ec410e64/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语言识别](/audio-research-portal/papers/?concept=task.language-identification)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review) → [系统综述](/audio-research-portal/papers/?concept=method.systematic-review)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.2/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：综述

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.467/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.467.pdf)

👥 **作者与机构**

- Swati Sharma：SBILab, Indraprastha Institute of Information Technology Delhi &#40;IIIT\-Delhi&#41;
- Divya V\. Sharma：SBILab, Indraprastha Institute of Information Technology Delhi &#40;IIIT\-Delhi&#41;
- Anubha Gupta：SBILab, Indraprastha Institute of Information Technology Delhi &#40;IIIT\-Delhi&#41;

📌 **核心摘要**

**问题与瓶颈：** 包容性语音技术需要覆盖印度多种语言的可用语料，但现有印度语音资源分散在 OpenSLR、Bhashini ULCA、Mozilla Common Voice 等门户，且多按单一初衷标注，研究者难以判断同一批音频能否复用于转写、判别与合成等任务。输入为带采样率的语音波形加转写文本、语言编号、说话人编号、性别与情感标注等，输出对应单语与多语自动语音识别、语言识别、说话人验证与辨认、音频深度伪造检测、语音情感识别、单语与多语文本到语音合成及性别识别共 9 个任务。主流综述多为单任务目录，未系统检验元数据跨任务可用性，导致低资源语言的发现成本高、复用路径不明。

**核心思路与方法架构：** 与最接近的单任务目录式综述相比，实质增量是以最小必需特征集合判定跨任务就绪并给出可操作的补齐路径，保留原始语料与基准定义不变。Task-Lens 流水线含数据集发现、数据集过滤、特征提取与效用映射 4 个阶段，遵循 PRISMA 报告规范，检索覆盖 IEEE Xplore、ACM Digital Library、ACL Anthology 等文献库与 OpenSLR、Bhashini ULCA and Vatika、AIKosh、Mozilla Common Voice 等门户，最近一次全面检索在 2025 年 10 月 16 日完成，经两阶段筛选保留 50 个数据集共 26 种语言超过 91,257 小时音频。沿单条样本看，一段印地语朗读语音连同采样率、转写文本、语言编号、说话人编号与性别标注进入特征层，被编码为音频与采样率、转写存在性、许可开放性等 10 个特征，再对照任务特征相关矩阵判定是否满足 9 个任务各自的必需项，全部满足即判为 Task-Ready，全过程为离线 profiling，不涉及模型训练。

**关键实验与核心代价：** 在 50 个数据集的 Figure 2 总就绪时长统计中，以语音情感识别 (Speech Emotion Recognition, SER) 对应任务 T6 的就绪时长为指标，任务 T3 与 T9 的约 90,000 小时高于任务 T6 的 785 小时，任务 T1、T2、T7 与 T8 的约 60,000 小时同样高于任务 T6 的 785 小时，表明说话人编号、合成语音与情感标签缺失是主要限制。论文点名数据集 D4、D6、D15、D16、D18、D22、D29、D34 与 D35 各支持 9 个任务中的 7 个，语言侧则显示语言 L8 与 L9 分别有 3,981 小时与 16,154 小时而在对比图中被剔除，语言 L3 约 120 小时且在任务 T4、T5 与 T6 上为 0 小时。评测未包含模型训练与人工主观听测，结论仅基于元数据存在性与时长统计，主导代价是二值存在性检查忽略信号质量与标注质量，原文已承认需引入质量感知校准。

**适用边界与深读导览：** 结论成立前提是公开文档中的元数据真实可用且许可允许非商业跨任务研究，在音乐语料、挑战发布缺元数据、CC BY-NC-ND 4.0 限制衍生等情形下不成立，也未验证特征齐备即带来下游性能提升。未覆盖语码转换识别等新兴任务与不可公开获取的语料，部署前仍需核对各数据集许可与 README 中的隐私要求。欲深究 10 个特征定义与 9 个任务最小必需集划分，可查阅下方方法概述和架构中的阶段说明，欲核对任务时长分布与语言缺口细节，可查阅实验结果中的两张汇总表与相邻解读。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：遵循PRISMA报告纳入标准与检索策略，覆盖多文献库与语料门户并明确最近检索日期与两阶段筛选。

- 核心优势：给出9任务总时长与语言分任务时长矩阵并点名9个支持7任务数据集与缺失特征，形成可操作补齐路径。

- 主要短板：二值存在性检查忽略信号质量与标注质量，多任务时长共享语料重复计数导致独立覆盖被高估。

- 主要短板：特征齐备与下游性能关联未经验证，检索完备性缺少PRISMA流量数支撑且许可异质性限制复用。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 14. [完整语音历史为何能提升口语对话状态跟踪](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-206-c6e73ed328/)

> 英文题目：*[The Speech\-LLM Takes It All: A Truly Fully End\-to\-End Spoken Dialog State Tracking Approach](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-206-c6e73ed328/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.206/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.206.pdf)

👥 **作者与机构**

- Nizar El Ghazal：Orange Research
- Antoine Caubrière：Orange Research
- Valentin Vielzeuf：Orange Research

📌 **核心摘要**

**问题与瓶颈：** 任务型对话中的口语对话状态跟踪以多轮口语轮次为输入，输出当前轮活跃领域与槽值对并整理为 JSON 结构。主流级联路线先由自动语音识别转写，再经文本纠错与书面跟踪模型推断状态，识别阶段错误会沿链路传播，尤其在专有名词与领域术语等槽值上损失明显。语音感知大语言模型把语音编码与大语言模型对接，被视为端到端替代，但已有工作只把当前用户轮用语音表示，历史仍用文本表示或文本状态，语音上下文利用并不完整。

**核心思路与方法架构：** 与最接近的多模态基线相比，本文保留语音编码器加连接器加语言模型的主干，把改动集中在上下文供给方式上，提供完整口语历史或经注意力池化压缩的口语历史，不再混合文本历史。沿一条对话样本看，多轮语音先由语音编码器逐轮编码为稠密表示，每 6 个连续帧堆叠拼接以降采样并提升特征维度，再经单层 Transformer 编码器构成的连接器映射到语言模型输入空间，可选压缩模块用可训练查询向量经 Transformer 解码器做查询池化得到每轮固定个数的向量，拼接后的语音嵌入前置于提示文本嵌入之前，语言模型自回归生成领域与状态 JSON。训练分两阶段进行，识别预训练冻结语言模型并更新编码器与连接器以对齐模态，状态跟踪微调冻结编码器并更新连接器、可选压缩模块与语言模型上的低秩适配，推理采用束搜索，整体为离线整轮处理。

**关键实验与核心代价：** 在 SpokenWOZ 测试集上以后处理后的联合目标准确率为指标，完整口语上下文方法取得 39.32%，高于同等规模开放数据基线的 34.66%，10 个查询压缩方法取得 36.49%，同样高于该基线。放大到 Gemma2-9B-Instruct 规模并将语音嵌入截断至最多 1500 个词元时，完整口语方法取得 45.52%，高于对应基线的 42.17%，压缩方法取得 43.16%，同样高于基线。无后处理条件下开发集与测试集对比也呈现一致方向，完整口语方法在开发集取得 36.89%，在测试集取得 36.29%，高于多模态基线的 31.85% 与 32.06%。关键消融显示每轮只保留 1 个查询向量时测试集为 30.99%，明显低于 10 个查询的 33.51%，压缩层数增至 3 层时原文报告下降 2 个百分点，说明过度压缩会丢失细粒度线索。代价方面，完整历史使输入随轮次增长，注意力按二次方扩展，显存与时延压力上升，大模型实验不得不截断上下文。

**适用边界与深读导览：** 上述结论成立于人类口语的 SpokenWOZ 评测，依赖时间规整到 24 小时制与 Levenshtein 比率不低于 0.90 的模糊匹配等后处理，原文称该处理带来 3 个百分点的提升，Gemma2-9B-Instruct 训练数据未知而存在测试污染不确定性，长对话 40 轮后受小模型容量与严格指标影响准确率趋近于零，压缩方案虽省资源但可能丢失人名与时间等细节，且全文未涉及流式与部署时延验证。欲深究三类提示构造与池化公式可看方法概述和架构，欲核对分组与分轮证据可看实验结果，欲复现超参与数据配比可看细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：完整口语上下文在后处理测试集取得39.32%，高于同规模开放基线34.66%，无后处理开发与测试集方向一致领先。

- 核心优势：10查询压缩测试集取得33.51%明显高于1查询30.99%负对照，查询数与层数敏感性得到直接消融验证。

- 主要短板：底部Gemma2-9B-Instruct训练数据未知，原文已提示不能排除与SpokenWOZ测试重叠，大规模SOTA适用范围收窄。

- 主要短板：完整历史注意力按二次方扩展致显存时延瓶颈，全文未做流式与部署时延验证，仅为离线整轮处理。

- 主要短板：缺优化器类型、硬件型号时长与编码器完整结构等关键配置，复现披露存在较多缺失。

🔗 **开源资源**

- 论文所列链接：<https://github.com/nizar139/SpokenDST> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 15. [行话密集语音评测如何暴露通用转写的短板](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-32-aae5587a8e/)

> 英文题目：*[A Dataset for Evaluating ASR on Specialized Vocabulary](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-32-aae5587a8e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.32/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.32.pdf)

👥 **作者与机构**

- Emily Haubert Klering：UNISINOS, Brazil
- Eduardo Gabriel Cortes：UNISINOS, Brazil；SAP SE, Brazil
- Tatjana Chernenko：SAP SE, Germany
- Mariana Vargas Trarbach：UNISINOS, Brazil
- Gabriel de Oliveira Ramos：UNISINOS, Brazil
- Sandro José Rigo：UNISINOS, Brazil
- Maitê Dupont：SAP SE, Ireland
- Ana Luiza Treichel Vianna：SAP SE, Brazil
- Gabriela Krause dos Santos：UNISINOS, Brazil
- Vinicius Meirelles Pereira：SAP SE, Brazil
- Denis Andrei de Araujo：UNISINOS, Brazil
- Rafael Kunst：UNISINOS, Brazil；SAP SE, Brazil

📌 **核心摘要**

**问题与瓶颈：** 自动语音识别需将连续语音波形转写为文字，产品名、工艺名、材料名及人名地名等专用术语多为低频或未登录词，转写错误可影响临床记录与财经报告等正式场景。主流评测多用 LibriSpeech 与 Common Voice 等通用集，其词表被高频常用词主导，整体词错率易掩盖术语识别失效。其根因在于模型依赖预训练统计模式，面对未见过的音位组合只能依赖声学语音证据，缺乏词汇先验时易误切分误识别。自然领域语音采集耗时费力且受隐私限制，难以规模化注入受控术语，致使面向领域自适应与上下文偏置的改进缺乏可比基准。

**核心思路与方法架构：** 与沿用通用集做整体词错率排序的最接近基线相比，本文增量在于构建英葡双语专用术语基准并将误差拆分为面向术语与面向常用词两部分。单条样本沿链路为术语表经大语言模型嵌入商务会议语境句，再经 KokoroTTS 合成多语速多音色音频，语言学家比对国际音标转写剔除漏读增读与明显误读样本。英语 Wikidata 术语直接使用国际音标驱动合成，葡萄牙语则经巴西葡萄牙语语音近似改写正字形引导发音，例如 Imgur 按国际音标改写为 ímdjãr 后再规模化生成并逐条人工质检。文献子集则用 Whisper large-v3 转写公开语料并筛选转写失败句，由语言学家判定术语相关失败并新增正确术语列，全部模型均冻结做整句离线推理，未训练新声学模型。论文报告总量为 13,846 条话语 18.7 小时，按表 2 分项加总为 13,756 条，原文如此报告，存在字面算术出入，原文未解释。

**关键实验与核心代价：** 摘要称最难集上偏置词错率 (Biased Word Error Rate, B-WER) 为 0.88 至 0.90，而非偏置词错率 (Unbiased Word Error Rate, U-WER) 为 0.06 至 0.19，正确术语提示可使 B-WER 绝对降低 0.50–0.70。跨集平均显示标准条件下常用词 U-WER 为 0.182 而术语 B-WER 为 0.752，提示后分别变为 0.122 与 0.397，同一可比口径下术语误差高于常用词且提示后术语误差低于标准条件。作者总结标准条件下 large-v3 在多数分组数值较低，而提示条件下 medium 常取得较低的 B-WER 且 large-v3 改善幅度较小，作者据此推测大模型更依赖内部表示而对初始提示权重较低，此属作者解释而非因果证实。主要代价在于合成语音缺少自然韵律与背景噪声，且提示使用每句正确术语属不可落地的上界，真实噪声偏置表可能损伤常用词精度。评测均为客观词错率族指标，含匹配错率 (Match Error Rate, MER) 与词信息损失 (Word Information Lost, WIL)，论文中未提及人工主观听测。

**适用边界与深读导览：** 结论成立前提为整句离线转写、基于 Whisper large-v3 分词器定义的未登录词口径及 KokoroTTS 清晰合成，未覆盖强噪声远场、口音多样性及非 Whisper 系架构的部署表现。CHiME-6 仅 38 条 0.03 小时与 LapsBM 仅 22 条 0.03 小时结果仅具探索性，不宜将合成集上的上界增益直接外推为真实业务收益。需深究双源合成与语音近似细节可查阅方法概述和架构，需核对分数据集数值与提示对照可查阅实验结果，需复现数据划分与超参缺口可查阅细节详述与开源详情。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双源合成管线实现100%未登录词可控注入，并经语言学家逐条比对国际音标剔除漏读增读样本。

- 核心优势：在12个英葡合成与文献子集上以B-WER/U-WER拆分系统量化术语失效及正确提示上界增益。

- 主要短板：摘要报告13846条与表2分项加总13756条存在90条字面差且原文未作解释。

- 主要短板：表格中4297条GLOBE英语集来源与筛选规则在方法中未说明，且未登录词仅基于分词器口径定义。

- 主要短板：未报告置信区间与显著性检验且仅评测Whisper系模型，CHiME-6与LapsBM样本极少仅具探索性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/eduardogc8/ASR-Jargon-Dataset-Code> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/falabrasil/gitlab-resources> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 16. [感知语音弱化程度的自动估计：冻结预训练特征加线性头的工具与语料发现](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-434-e4b2092ec0/)

> 英文题目：*[Tools for Estimating the Perceived Level of Phonetic Reduction](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-434-e4b2092ec0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.434/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.434.pdf)

👥 **作者与机构**

- Nigel Ward：University of Texas at El Paso, El Paso, Texas, USA；University of Southern Denmark, Sønderborg, Denmark
- Javier Vazquez：University of Texas at El Paso, El Paso, Texas, USA
- Emma &#40;Danny&#41; R\. Boushka：University of Texas at El Paso, El Paso, Texas, USA
- Oliver Niebuhr：University of Southern Denmark, Sønderborg, Denmark

📌 **核心摘要**

**问题与瓶颈：** 日常会话语音常出现发音弱化，同一句话可因语用意图而含糊或清晰，直接影响话轮转换与强调等交际功能的判断。本研究输入为会话话语语音信号，输出为沿话语逐帧或逐词的感知弱化程度估计，目标是直接建模听者感知而非时长等单一声学关联量。基于时长缩短的关联法只捕捉缩短一种表现，与整体感知的对应关系未知，基于识别失败的可懂度法则把弱化等同于难懂，忽略语境中可懂却有意弱化的用例。前人仅用少量韵律特征建模感知，在对话数据上效果远未可用，难以支撑语料统计与合成器训练。

**核心思路与方法架构：** 核心直觉是借助语音自监督预训练模型 HuBERT 的表征同时保留低层发音细节与高层音位意图，以线性探针直接拟合感知标签。系统对单条对话文件计算 HuBERT 特征并冻结主干，仅训练顶层线性回归层，将每一帧 768 维向量映射为连续弱化值，帧目标继承所在区域 0 到 3 级标注。词级预测采用区域内全部帧预测平均而非特征平均，从而保留更多时变信息，训练采用留一对话交叉验证。英语主要数据为 31 分钟立体声面对面会话，西班牙语为 25 分钟，两者说话人均为 El Paso 地区西英双语大学生并由同一标注者按统一主观标准标注。论文声称给出 Python 训练推理脚本与即用英语模型 ReduEst 及新增标注地址，本次未获可验证证明，开放状态尚未核实。

**关键实验与核心代价：** 在评测设置为英语面对面会话主要数据 31 分钟上 6 折留一对话交叉验证、指标为词级预测与人工标注的相关系数时，本模型以帧预测平均法得到 0.38，高于最强可比基线 Ward and Ortega（2024）韵律特征模型的 0.24，表明 HuBERT 特征优于小规模韵律特征集。在评测设置为 10 分钟四人独立标注子集、指标为帧级相关系数时，模型整体为 0.43，低于标注者间平均一致的 0.47，差距较小，而模型预测标注者 J 感知达 0.49，超过标注者 N 作为预测者的 0.44；在同一 10 分钟子集上模型与平均标签的相关达 0.55，可作为最接近金标准的报告值。在同一西班牙语数据评测设置下，以词级相关系数为指标，西班牙语训练模型达 0.262，英语训练模型跨语言直接预测降至 0.188，提示语言依赖。主导代价在 HuBERT 计算与过拟合风险，HuBERT Large 因 1024 维特征更易过拟合而明显更低，说话人级相关跨度为 0.15 到 0.51 且存在整体高估或低估的尺度偏移。

**适用边界与深读导览：** 结论成立前提是日常随意发音的对话语料，电话陌生人会话与桌面麦克风任务对话仅以小样本跨场景验证，单样本预测不可靠，仅适合大样本统计发现。短功能词弱化到单音素、拉长与低音量等条件下误差集中，非词汇与笑声输入的概念本身无意义。深读可对照下方方法概述查线性探针与帧到词聚合细节，查实验结果与细节详述核对人际一致性矩阵与跨语种对照，查局限与未来工作看更大数据与感知差异方向。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：词级预测平均法达0.376明显超越韵律基线0.24，预测平均优于特征平均得到直接对照验证。

- 核心优势：十分钟四人子集上模型平均0.43接近人际平均0.47且与平均标签达0.55， headline具备金标准参照。

- 主要短板：跨域验证仅4分钟电话与9分钟单说话人任务对话，后者双峰分布可能抬高0.43且变体超越性缺统计检验。

- 主要短板：离散化阈值按分布选择但具体数值未披露，求解细节与随机种子缺失，复现链条存在关键缺口。

- 主要短板：原文声称提供Python脚本、ReduEst模型与新增标注地址，但本次未获可验证HTTPS证明，不视为已确认公开。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 17. [议会发言如何补足欧洲葡萄牙语的大规模标注语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-435-3e815bd0a4/)

> 英文题目：*[FalAR: A Large\-scale Speaker\-Annotated European Portuguese Speech Corpus of Parliamentary Sessions](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-435-3e815bd0a4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.435/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.435.pdf)

👥 **作者与机构**

- Francisco Teixeira：INESC\-ID, Lisbon, Portugal
- Carlos Carvalho：INESC\-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal
- Mariana Julião：INESC\-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal
- Catarina Botelho：INESC\-ID, Lisbon, Portugal
- Rubén Solera\-Ureña：INESC\-ID, Lisbon, Portugal
- Sérgio Paulo：INESC\-ID, Lisbon, Portugal
- Thomas Rolland：INESC\-ID, Lisbon, Portugal
- Ben Peters：INESC\-ID, Lisbon, Portugal
- Isabel Trancoso：INESC\-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal
- Alberto Abad：INESC\-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal

📌 **核心摘要**

**问题与瓶颈：** 欧洲葡萄牙语自动语音识别（Automatic Speech Recognition，ASR）需将连续议会发言转为文字，但大规模葡萄牙语语音资源以巴西葡萄牙语为主。原文称巴西葡萄牙语约有 2 亿使用者，而欧洲葡萄牙语约有 1100 万使用者，欧洲葡萄牙语长期被淹没。两变体在发音与词汇上差异显著，以主导变体训练的模型在欧洲葡萄牙语上系统性偏弱。欧洲葡萄牙语早期标注资源仅数十小时量级，CAMÕES 多域汇集也仅提供 425 小时训练集与 46 小时测试基准，无法满足端到端大模型训练，这是覆盖不足而非单纯架构问题。

**核心思路与方法架构：** FalAR 只聚焦葡萄牙议会近约 20 年的公开录像与公报，用欧洲葡萄牙语专用 CAMÕES 模型生成伪转写参与对齐，直击转写与参考文本不一致的根因。单条样本先将 16 kHz 16 位 PCM 语音经语音活动检测（Voice Activity Detection，VAD）切分为最长 30 秒的语句段，送入 WhisperLv3-X 离线推理得到自动转写。同步将公报文本按说话人标记切分候选发言，再用 Smith-Waterman 局部比对在同候选人文本中寻找最匹配连续区，取字符错率（Character Error Rate，CER）最低的参考片段为金标，并与视频元数据严格匹配说话人身份，对外只给匿名编号与语句级年龄。全库共 5,799 小时，其中 4,852 小时具说话人标注，覆盖 1,180 名有年龄信息的说话人，并提供说话人无关划分。

**关键实验与核心代价：** 在 FalAR 自有测试集约 34 小时高置信语句上，词错率（Word Error Rate，WER，越低越好）从 FalAR < 5% 训练的 4.2% 反升至 < 10% 训练的 6.7%，而纳入弱监督转写的全量 FalAR < 20% + WL 降至 3.1% 为域内最低。跨域到 CAMÕES 基准时，仅用 FalAR 训练的平均 WER 从 < 5% 的 31.1% 降至 < 20% + WL 的 24.4%，仍高于仅用域内 EP-425 训练的基线 20.6%。经 EP-425 微调后全部预训练模型均低于该基线，其中 FalAR < 15% 预训练达平均 17.7%，相对 20.6% 改善约 14% 并与 < 20% + WL 微调的 17.7% 并列最低，而 < 20% 微调回升至 18.6% 形成退化。代价上所有模型均为 144M 参数 E-Branchformer，FalAR 子集训练使用单块 NVIDIA H200 NVL GPU 144GB 显存、120M batch bins 训练 15 个轮次，大数据子集仅训 10 个轮次，CAMÕES 训练与微调使用单块 NVIDIA RTX 6000 Ada GPU 48GB 显存、14M batch bins 训练 35 个轮次，训练时剔除短于 0.1 秒或长于 30 秒的语句。

**适用边界与深读导览：** 结论成立于议会正式发言场景，语料以中年男性为主，约 70% 说话人为男性，年龄 20 岁至 79 岁，测试集只保留 CER < 5% 高质量语句因而难度可能偏低。训练使用全部数据而非说话人无关划分，非标注部分可能与测试集存在说话人重叠，已提供的说话人无关划分尚未报告结果且说话人识别无基线，匿名化后仍可经议会公开信息交叉定位。欲深究采集与对齐见第 3 节与图 1，CER 阈值权衡对照表 1 与表 2，结论与伦理限制见第 6 节至第 7 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以5799小时议会语料将欧洲葡萄牙语可用标注量提升十倍以上，并提供4852小时1200位说话人标注与元数据。

- 核心优势：在CAMÕES五领域公开基准上设EP-425基线并以11行对照验证预训练加微调带来约14%相对改善且保留负结果。

- 主要短板：训练使用全部数据致非标注部分可能与测试集存在说话人重叠，且已提供的说话人无关划分尚未报告结果。

- 主要短板：测试集仅保留CER<5%高质量语句难度可能偏低，且WL约1800小时弱监督转写质量未经独立审计。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/datasets/inesc-id/FalAR> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 18. [合成语音何时能改善低资源语音识别的六语种系统评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-442-472f055113/)

> 英文题目：*[Investigating the Role of Synthetic Data Augmentation and Training Strategies on Improving Low\-Resource Language ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-442-472f055113/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.442/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.442.pdf)

👥 **作者与机构**

- Yun Hao：Center for Language and Cognition Groningen &#40;CLCG&#41;, University of Groningen, Groningen, The Netherlands
- Reihaneh Amooie：Center for Language and Cognition Groningen &#40;CLCG&#41;, University of Groningen, Groningen, The Netherlands
- Wietse de Vries：Center for Language and Cognition Groningen &#40;CLCG&#41;, University of Groningen, Groningen, The Netherlands
- Rik van Noord：Center for Language and Cognition Groningen &#40;CLCG&#41;, University of Groningen, Groningen, The Netherlands
- Martijn Wieling：Center for Language and Cognition Groningen &#40;CLCG&#41;, University of Groningen, Groningen, The Netherlands

📌 **核心摘要**

**问题与瓶颈：** 低资源自动语音识别 (ASR) 以众包录音与对应文本为输入，以转写文本为输出，在可标注语音不足时精度下降。本文聚焦 Common Voice 17.0 中的 6 种语言，识别全量训练为 5.53 小时至 15.74 小时，模拟子集仅 30 分钟至 5 小时，难以支撑可靠微调。传统时频扰动与加噪仅变换已有语音，无法引入新文本内容与新说话人身份。基于文本到语音 (TTS) 的合成增强可生成新内容与新音色，但既有结论多来自英语缩减模拟或单说话人数据，对多说话人真实低资源语言是否成立尚不明确。更根本的制约是合成质量受 TTS 训练数据量与说话人多样性影响，而 TTS 与识别所需的最少说话人数与单人时长并不一致，两侧资源失衡的影响此前未被系统检验。

**核心思路与方法架构：** 与最接近的单语言单条件增强基线相比，本文增量是固定多语言预训练骨干，仅改变训练数据构成与配比，并在 6 种语言与多档真实数据量下对照检验。管线以一条 Common Voice 训练句为例，该句文本与同语言训练集中随机抽取的另一说话人参考语音配对，经微调后的多说话人零样本 TTS 合成出同文本不同音色的新语音。原始真实语音与等量合成语音合并后，用于微调大规模跨语言自监督语音模型 XLS-R 1B，其中卷积特征编码器冻结，仅更新 Transformer 上下文编码器，并以联结时序分类 (CTC) 损失优化，固定训练 2,000 步以保证可比。TTS 侧采用在 16 种语言 27,282 小时数据上预训练的 XTTS-v2，为每种语言微调 5 个轮次，有效批量为 32，学习率为 5e-6，权重衰减为 1e-2，TTS 训练数据按单说话人超过 20 分钟筛选且严格排除识别验证与测试说话人，时长从 4.21 小时跨至 146.43 小时。弗里斯兰语另从 Leipzig 新闻语料选取 4 词至 16 词新文本合成额外语音，用于检验合成量从 1 小时增至 10 小时与多样性策略的影响，全程为离线训练与测试，未涉及流式或严格因果约束。

**关键实验与核心代价：** 合成质量检验以 5 小时真实数据训练的识别模型为尺，词错率 (WER, 越低越好 ↓) 下爱沙尼亚语真实测试为 21.1%，合成测试为 68.7% (↑ 226%)，高于前者，而仅用 5 小时合成训练再测真实为 46.5% (↑ 120%)，同样高于真实训练基线，说明低质量合成仍可部分用于训练。同条件下维吾尔语真实测试为 30.1%，合成测试为 31.8% (↑ 6%)，高于前者有限，而仅合成训练测真实为 39.2% (↑ 30%)，其 TTS 数据达 146.43 小时 114 位说话人，多于仅 4.21 小时 5 位说话人的爱沙尼亚语。跨真实数据量的增强对照显示，30 分钟真实时 6 种语言均有改善，如弗里斯兰语基线 29.2% 变化 -4.0，低于基线，瑞典语基线 34.8% 变化 -4.1，低于基线，维吾尔语基线 47.3% 变化 -4.9，低于基线，而 5 小时真实时爱沙尼亚语基线 21.1% 变化 +2.0，弗里斯兰语基线 14.5% 变化 +0.1，罗马尼亚语基线 10.3% 变化 +0.5，瑞典语基线 20.7% 变化 +1.1，均高于基线转为退化，仅维吾尔语与威尔士语保持 -0.5 与 -1.3，低于基线。固定 1 小时弗里斯兰语真实、基线为 23.6% 时，常规复用设置在合成与真实比为 7:1 时取得的最低值为 17.9%，低于基线，最大多样性设置在 1:1 时已降至 18.8%，低于基线，并在 2:1 时取得的最低值为 17.8%，低于基线，超过约 2 倍后增益停滞或被合成主导而回升，代价是合成占比过高会遮蔽真实分布并增加过拟合风险。本文仅用 WER 客观指标，未设人工主观听测，也未用 UTMOS/DNSMOS/NISQA 等神经代理指标，合成自然度仅由识别性能间接反映。

**适用边界与深读导览：** 结论成立前提是真实语音极少 (少于 1 小时) 或 TTS 资源充足 (多于 10 小时)，超出后需维持适度合成与真实配比并优先增加不重复合成句而非重复轮次。单一识别骨干 XLS-R 1B 与单一合成架构 XTTS-v2、最多 5 小时真实数据的范围意味着换架构、更大真实量或噪声更重场景下的趋势仍待验证。论文提供了 TTS 切分、训练与推理脚本仓库链接，但未提供可试听的音频演示页，复现与机制核对可查阅下方方法概述和架构、实验结果与细节详述中的数据划分、超参与消融对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在6种真实低资源语言官方划分上完成系统对照，30分钟改善与5小时退化负结果均完整保留。

- 核心优势：按单人超20分钟筛选TTS数据并严格排除识别验证测试说话人，有效防止数据污染。

- 主要短板：未报告重复实验与置信区间，语言特异效应与146.43小时至4.21小时TTS量完全混杂。

- 主要短板：未说明采样率声学维度声码器推理温度采样策略及优化器调度种子硬件时长等复现要素。

- 主要短板：声称TTS脚本仓库链接但无可验证HTTPS资源，未开放识别脚本权重合成切分与演示页。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 19. [议会录音如何变为可比多层语料：ParlaSpeech 3\.0 解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-447-9dfca4360d/)

> 英文题目：*[ParlaSpeech 3\.0: Richly Annotated Spoken Parliamentary Corpora of Croatian, Czech, Polish, and Serbian](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-447-9dfca4360d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)；[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 6.2/10 | 实验充分 7.5/10 | 清晰度 5.4/10 | 影响力 6.0/10 | 开源 1.5/10 | 可复现 5.0/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.447/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.447.pdf)

👥 **作者与机构**

- Nikola Ljubešić：机构信息未能从会议 PDF 纯文本可靠映射
- Peter Rupnik：机构信息未能从会议 PDF 纯文本可靠映射
- Ivan Porupski：机构信息未能从会议 PDF 纯文本可靠映射
- Taja Kuzman Pungeršek：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 口语语料相比书面语料稀缺，采集需外业、知情同意与精细转写标注，斯拉夫语中小语种多仅有小规模单语料。议会录音公开且隐私顾虑低，是可比多语口语来源，但既有议会口语库多止于转写与录音的粗对齐，面向自动语音识别 (Automatic Speech Recognition, ASR) 的中长句切分，缺少语言学、情感与副语言多层标注，难以支撑语言学、语音学与政治话语的跨语言比较。

**核心思路与方法架构：** 与最接近的单语粗对齐基线相比，实质增量是在同一流程内为 4 种语言统一叠加 5 层自动标注并保留可比说话人元数据，基线句对齐保留，新增层均为冻结已有预训练权重的推理应用。单条议会语句沿链路传递，ParlaMint 转写与录音先完成句级对齐，再并行施加通用依存形式语言学标注与议会领域情感预测，语音侧以 20 ms 帧分类检测填充停顿 (filled pauses)，仅克罗地亚语与塞尔维亚语再经蒙特利尔强制对齐器 (Montreal Forced Aligner, MFA) 得到词与字素级边界并在其上标注多音节词主重音 (primary stress) 位置。输出统一为含元数据的 JSONL (JavaScript Object Notation Lines) 主格式，同步转为面向 Praat 的 TextGrid 分层文件与支持 6 秒以内回放的 NoSke 检索器，覆盖离线批量处理而不设流式约束，直击粗对齐不可用于语音学与多层交互研究的根因。

**关键实验与核心代价：** 在四国议会测试数据上以原文指标 F1 评价同一填充停顿检测模型，塞尔维亚语的 0.940 高于捷克语的 0.874，克罗地亚语为 0.913，波兰语为 0.924，整体触及人工一致性且漏检更少而误报略增。在 324 个多音节词的专家人工抽检中，以原文指标 Perfect (小于 30 ms) 为指标，MFA 的 85.8% 高于 ASR 副产对齐的 39.5%，接近可用 (30 ms 至 100 ms) 为 8.3% 对 28.7%，不可靠 (大于 100 ms) 为 5.3% 对 30.6%，失败为 0.6% 对 1.2%。议会情感模型平均 Spearman 相关为 0.786，与 GPT-4o 的 0.807 相当，高于词典法的 0.408，克罗地亚语与塞尔维亚语主重音词准确率均在 99% 以上。情感声学用例在 4 国议会一致显示负向语句基频与强度更高，P (Neg > Pos) 效应量在基频为 0.878 至 0.994，强度为 0.233 至 0.754，抖动 (jitter) 与语速呈同向但更弱效应，微扰方向不一致。该部分均为 Praat 与 OpenSMILE 声学测量加 Wilcoxon 配对检验，未做人工主观平均意见分 (Mean Opinion Score, MOS) 听测。主要代价是 MFA 在填充停顿、重复与修复处仍不稳定，ASR 约三成边界不适于语音学，捷克语语速与实例级抖动未达显著。

**适用边界与深读导览：** 结论仅在议会正式语体、10 词至 40 词且每人正负各 50 例以上的筛选条件下成立，不覆盖自发对话，性别与年龄存在失衡且中位年龄为 50 岁，字素对齐与重音仅适用于克罗地亚语与塞尔维亚语，自动标注非人工金标。检索器支持按性别、年龄与情感过滤并回放，可对照试听基线差异。深究对齐阈值与重音编码可查下文方法概述和架构，跨语言显著性与代价细节可查实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：四语统一6233小时可比议会口语库并叠加五层自动标注，规模与跨语可比性扎实。

- 核心优势：MFA精对齐完美率85.8%显著高于ASR基线39.5%，填充停顿F1达0.874至0.940触及人工一致性。

- 核心优势：同说话人配对双侧Wilcoxon检验加Praat与两套OpenSMILE对照，并保留微扰负结果防止过度推广。

- 主要短板：精对齐与重音仅覆盖两种语言且人工评估仅324个多音节词，覆盖与样本规模受限。

- 主要短板：原表3存在行列错位需以正文范围为准，精确单元格可读性受损。

- 主要短板：构建流程已披露但训练超参硬件与完整配置未说明，复现关键配置缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 20. [上下文与对比对齐如何提升多语言对话语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-466-eb63eae45e/)

> 英文题目：*[Speak in Context: Multilingual ASR with Speech–Context Alignment via Contrastive Learning](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-466-eb63eae45e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 7.0/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.466/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.466.pdf)

👥 **作者与机构**

- Yuchen Zhang：Institute for Analytics and Data Science, University of Essex；School of Computer Science and Electronic Engineering, University of Essex
- Haralambos Mouratidis：Institute for Analytics and Data Science, University of Essex；School of Computer Science and Electronic Engineering, University of Essex
- Ravi Shekhar：Institute for Analytics and Data Science, University of Essex；School of Computer Science and Electronic Engineering, University of Essex

📌 **核心摘要**

**问题与瓶颈：** 多语言对话语音识别（multilingual automatic speech recognition, ASR）以连续对话中的语音信号为输入，以对应语言的文字转写为输出，需处理 11 种语言与 5 种英语口音下的口音变异、上下文依赖与稀有词。现有语音大模型路线多将冻结语音编码器与冻结大语言模型（large language model, LLM）以桥接网络连接，仅把对话历史或偏置词表作提示拼接，缺乏语音表征与上下文表征在嵌入空间的显式对齐机制。单句短语音假设与启发式拼接在多轮对话中难以解决指代省略与领域稀有词的语义关联问题，导致跨语言条件下识别稳定性不足。MLC-SLM 这类约 20 分钟双人长对话数据进一步暴露了长程语义连续性与局部词汇锚点兼顾的困难。

**核心思路与方法架构：** 与最接近的冻结双塔加提示拼接基线相比，本文保留 Whisper-large-v3 Turbo 编码器与 EuroLLM-1.7B-Instruct 解码器全程冻结，仅训练两层线性投影连接器，并新增语音上下文对比学习（contrastive learning）目标以显式拉近配对表征。单条样本处理时，对话第 \(t\) 轮语音先经编码器得到声学帧序列，再按 4 倍下采样拼接后经 GELU 非线性两层映射进入大语言模型嵌入空间，同时对话历史与偏置词经输入嵌入层得到上下文嵌入，两类嵌入经均值池化与 L2 归一化后计算缩放点积相似度。训练以交叉熵与 InfoNCE 加权联合优化，权重系数按当前损失比动态调整，推理则用波束宽度为 2 的束搜索在给定语音嵌入与结构化提示下自回归生成转写，训练时历史与热词取自真实转写而推理时取自粗识别转写以保持一致。

**关键实验与核心代价：** 在 MLC-SLM 官方划分的 32.19 小时测试集上，涵盖 11 种语言与 5 种英语方言共 15 个评测条件，平均错误率从无上下文基线的 21.03% 变为对话历史加对比学习的 15.42%，方向为越低越好。同一测试条件下，对话历史从 16.58% 变为 15.42%，偏置词从 16.52% 变为 16.04%，双上下文从 16.08% 变为 15.57%，表明对比学习对三类上下文均有增益但对对话历史最明显。本文仅报告词错率（Word Error Rate, WER, 越低越好 ↓）与字错率（Character Error Rate, CER, 越低越好 ↓），其中日语、韩语与泰语用 CER，其余用 WER，未涉及人工主观 MOS 与 UTMOS 等神经代理指标，故不存在主客观背离问题。最显著代价是异构上下文合并时的信号竞争，双上下文加对比学习的 15.57% 不及单历史加对比学习的 15.42%，葡萄牙语单历史加对比学习反而较单历史从 32.09% 升至 36.66%，意大利语单历史从 20.52% 升至 25.69%，原文未披露参数量、显存占用、RTF 或推理时延等部署成本，仅给出 2 个轮次与批量为 8 的训练配置。

**适用边界与深读导览：** 结论成立前提是 MLC-SLM 长对话分布与 EuroLLM 已覆盖语言为主，泰语与越南语为原文明确指出的 EuroLLM 预训练未见语言，音调复杂与偏置噪声条件下稳定性较弱，偏置词依赖粗转写热词与稀有词表，易受识别错误与干扰词误导。未覆盖说话人身份、声学环境与视觉关联等上下文，也未验证跨数据集、低资源噪声与域外泛化，部署时需谨慎控制偏置词质量与提示设计。欲深究投影公式、对比损失与分语言消融，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在32.19小时公开测试集15个评测条件下平均错误率从21.03%降至15.42%，并完成三类上下文加对比学习的直接对照。

- 核心优势：在冻结双塔下以4倍下采样两层投影与温度0.07的InfoNCE显式对齐语音与上下文嵌入，公式与超参披露完整自洽。

- 主要短板：无外部强基线与显著性检验，且葡萄牙语历史加对比学习从32.09%退化至36.66%，结论限于内部对照。

- 主要短板：评测限于MLC-SLM数据集与EuroLLM，未验证跨数据集、低资源噪声与域外泛化，开放性不足。

- 主要短板：原文未披露参数量、显存占用、RTF或推理时延等部署成本，仅给出2个轮次批量为8的训练配置。

🔗 **开源资源**

- 论文所列链接：<https://github.com/yuchen-zhang-essex/Context-Aware_ASR> → <https://github.com/yuchenzhang-1/Context-Aware_ASR> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 21. [语音排序筛选弱标签提升低资源语音识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-795-aa474674d3/)

> 英文题目：*[Phonetic\-based Ranking for Improved Pseudo\-Labeling in Low\-Resource ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-795-aa474674d3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[弱监督学习](/audio-research-portal/papers/?concept=method.weak-supervised)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.795/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.795.pdf)

👥 **作者与机构**

- Marco Matassoni：机构信息未能从会议 PDF 纯文本可靠映射
- Roberto Gretter：机构信息未能从会议 PDF 纯文本可靠映射
- Falavigna Daniele：机构信息未能从会议 PDF 纯文本可靠映射
- Mohamed Nabih Ali Mohamed Nawar：机构信息未能从会议 PDF 纯文本可靠映射
- Alessio Brutti：机构信息未能从会议 PDF 纯文本可靠映射
- Matteo Negri：机构信息未能从会议 PDF 纯文本可靠映射
- Mauro Cettolo：机构信息未能从会议 PDF 纯文本可靠映射
- Marco Gaido：机构信息未能从会议 PDF 纯文本可靠映射
- Sara Papi：机构信息未能从会议 PDF 纯文本可靠映射
- Luisa Bentivogli：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 低资源语言语音识别以连续语音波形为输入，以正字法文本为输出，当标注语音仅有 1 h 至 10 h 而无标注语音达数千小时时，多语言大模型直接应用词错率居高不下。常用弱监督策略是用预训练语音识别模型自动转写无标注音频生成伪标签再扩充训练，但在马耳他语等语言上基线词错率（WER，越低越好 ↓）超过 80%，噪声伪标签会使训练失效。已有按置信度或双系统输出一致性过滤的方法多假设伪标签词错率在 20% 至 25% 左右，且需获取系统内部信息或对海量音频运行两个以上大型语音识别引擎，计算开销大，在初始模型很差时比对也失去意义。

**核心思路与方法架构：** 与最接近的双语音识别引擎互相比对基线相比，本文实质增量是仅保留一路词级语音识别输出，另引入一路与语言无关的语音到国际音标序列，并在音标空间比较两者以估计质量，语音识别可视为黑盒且仅需轻量音标识别器。单条音频序列 s 先经微调后的 whisper-large-v3 解码得到伪标签转写，再经 wav2vec2-lv-60-espeak-cv-ft 直接得到音标假设，同时用开源音素化器将伪标签转写映射为音标序列。两路音标序列经编辑距离归一化为音位错误率作为该句质量分，按阈值或取前 K 名选出低分句，与原有 Common Voice 和 FLEURS 标注集联合二次微调基础模型。全过程为离线批量转写与全量微调，音标模型参数冻结仅用于打分，该设计利用音标表示更贴近声学层面且可利用跨语言表示的性质，在初始转写很差时仍能反映相对优劣。

**关键实验与核心代价：** 在 Common Voice 测试集、FLEURS 测试集和域外 MASRI 测试集或 VoxPopuli 已转写子集上，以词错率（WER，越低越好 ↓）为指标比较联合微调基线与加入筛选后弱监督数据的二次微调模型。马耳他语上 Common Voice 与 FLEURS 联合微调基线在三组测试集上分别为 14.7%、16.6% 和 45.2%，加入按音位错误率 35% 阈值筛选的 64 h VoxPopuli 数据后变为 13.6%、15.1% 和 33.0%，均低于基线。同一语言取 100 h 时按音位错误率筛选相比随机选取在三组测试集上为 13.3% 对 15.5%、14.5% 对 15.6% 和 33.5% 对 51.6%，筛选结果低于随机。立陶宛语基线 15.3%、22.6% 和 35.2% 在加入 43 h 筛选数据后变为 15.5%、19.5% 和 33.1%，斯洛文尼亚语基线 15.9%、23.8% 和 34.6% 在加入 87 h 筛选数据后变为 13.4%、20.4% 和 27.7%，放宽阈值至 50% 时马耳他语 MASRI 回升至 43.5% 出现退化。音标估计质量与真实字符错误率的皮尔逊相关系数在三语上为 0.97、0.90 和 0.86，作者称音标模型计算更轻量，原文未披露实测延迟或吞吐。

**适用边界与深读导览：** 结论成立前提是欧洲议会正式朗读语音主导的无标注数据与朗读类评测域相对接近，且取得较低词错率的阈值随语言和生成伪标签的模型而变化，未覆盖自发对话、多口音或低信噪部署场景。本文不涉及语音合成类听感评价，识别效果以词错率和字符错误率（CER，越低越好 ↓）为客观依据。欲深究双通道音标比对公式与阈值权衡细节可查阅下方长文对应章节对照流程图与数据量分布表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：马耳他语按音位错误率筛选100h在CV、FL和MASRI三组测试集上均低于随机选取与联合微调基线，域外MASRI从45.2%降至33.5%差距显著。

- 核心优势：音标PER估计与真实字符错误率的皮尔逊相关系数在三语上达0.97、0.90和0.86，与双语音识别引擎估计相当支撑排序有效性。

- 核心优势：立陶宛语43h与斯洛文尼亚语87h筛选数据在多集上低于基线并随阈值放宽回升，呈现跨语言可重复的质量与数量权衡曲线。

- 主要短板：全文未报告显著性检验或置信区间，单点词错率差异无法判断统计稳定性。

- 主要短板：立陶宛语联合微调基线在表3中报告为15.5%而在第4节正文与表7中报告为15.3%，存在未解释的字面出入。

- 主要短板：同一音位错误率阈值选中量差异达数十倍且最优阈值随语言和源模型变化，无自动定阈方法，VoxPopuli又限于欧洲议会正式受控朗读。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 22. [数据选择如何塑造法语广播音频自监督表示](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-802-c0484f4126/)

> 英文题目：*[Data Selection Effects on Self\-Supervised Learning of Audio Representations for French Audiovisual Broadcasts](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-802-c0484f4126/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification)；[语音活动检测](/audio-research-portal/papers/?concept=task.vad)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.1/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.802/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.802.pdf)

👥 **作者与机构**

- Valentin Pelloin：Institut National de l’Audiovisuel &#40;INA&#41;, France
- Lina Bekkali：Institut National de l’Audiovisuel &#40;INA&#41;, France；École nationale des ponts et chaussées &#40;ENPC&#41;, France
- Reda Dehak：EPITA Research Laboratory &#40;LRE&#41;, France
- David Doukhan：Institut National de l’Audiovisuel &#40;INA&#41;, France

📌 **核心摘要**

**问题与瓶颈：** 本文研究法语广播音频的通用自监督编码器，输入为多为 1 小时未切分的电视与广播长音频，输出为支撑自动语音识别、语音活动检测、音乐检测与说话人识别的嵌入表示。主流语音编码器多在朗读与有声书等干净切分语音上预训练，难以处理广播中语音、音乐与噪声混叠、背景音乐上的人声以及跨年代多频道的高度多样性。广播语音中女性说话时间仅占约三成，模型可能继承性别偏差，而广播重播带来大量重复片段，文本领域已证实重复加剧记忆与隐私泄露风险，但在语音与音频任务中尚未得到验证。

**核心思路与方法架构：** 与 1,000 小时法语有声书基线相比，本文保留 data2vec2 教师-学生编码器结构，增量在于以受控广播子集替代干净语音进行预训练。研究基于 113 个频道 1940 年至 2022 年的源库，经音频指纹去重、评测集剔除与随机切块得到 100,000 小时语料，Whisper 判定其中法语占 91.69%，再以 Whisper、InaSpeechSegmenter 与基于 music2vec 嵌入的多层感知机自动标注语言、语音、性别与音乐属性。编码器含卷积网络与 12 层 Transformer，共 93.2M 可训练参数，教师权重为学生权重的指数移动平均，学生预测被掩蔽片段的教师表示，自动语音识别下游先冻结编码器训练线性层 1k 步再解冻联合训练，语音活动检测与音乐检测冻结编码器仅训练多层感知机，采样率、优化器、批量大小与严格因果或流式约束论文中未说明。

**关键实验与核心代价：** 在 QUAERO 性别划分自动语音识别中，以词错误率（WER ↓）衡量，base 男性为 18.8 ±0.4，女性为 17.9 ±0.6，相对差异为 -4.9，gender 对应为 18.7 ±0.4、18.2 ±0.6 与 -2.7，即均衡预训练的偏差幅度低于非均衡，但作者说明总体差异不具统计显著性。在 VoxCeleb1-O 说话人验证中，以等错误率（EER ↓）衡量，MS/WavLM-base 为 6.32，本文 gender 为 7.35，base 为 8.20，即 gender 低于 base 但仍高于英语预训练的基线，表明冻结编码器下说话人信息可用但需微调编码器以逼近常用水平。在成员推断攻击中，以曲线下面积衡量，duplicates 在十倍重复样本上为 61.2%，base 在单次样本上为 51.7%，duplicates 在单次样本上为 52.0%，即重复样本可记忆性高于单次样本而未重复片段未变得更易恢复。作者还报告随机 base 在语音活动检测上总体良好而无音乐预训练在音乐检测上劣于含音乐预训练，每个模型约需 70 GPU 小时在 H100 上训练，语音活动检测与音乐检测仅拼接卷积网络与第 1 层 Transformer 以兼顾精度与速度。

**适用边界与深读导览：** 上述结论成立于广播音频、1,000 小时子集、冻结编码器或仅微调后端的评测条件下，VoxCeleb 为英语且与预训练语言失配，完整 100,000 小时通用模型的训练留待未来工作。论文称预训练与下游模型发布于 HuggingFace 而训练语料因版权未公开，仅可经 Le Lab 申请，记忆攻击仅检验是否记得而非能否提取训练数据，未涉及人工听测。论文按年展示男女说话时间占比堆叠图，纵轴为 0 至 100%，图例仅含 female 与 male，每年合计为 100%，70% 与 54% 的均衡调整幅度来自正文对 base 与 gender 子集的描述，而非该图直接标注。欲深究相对差异公式、教师-学生掩蔽预测机制与各子集消融对比，可查阅下方方法概述、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以音频指纹去重154k小时并剔除评测集623小时，再随机切块构建100,000小时语料，防泄漏设计扎实可核对。

- 核心优势：在ASR、VAD、音乐检测、说话人验证与成员推断多任务上以6个受控1,000小时子集对照，并以自助法n为1000给出97.5%置信区间。

- 主要短板：性别均衡去偏仅3集幅度收窄而ESTER1反向扩大，作者明确说明base与gender总体差异不具统计显著性。

- 主要短板：说话人评测用英语VoxCeleb而预训练以法语为主致语言失配混淆，且记忆攻击仅检验可区分性而非可提取性。

🔗 **开源资源**

- 论文所列链接：<https://hf.co/spaces/ina-foss/> → <https://huggingface.co/ina-foss/spaces> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 23. [量表引导与不确定性校准的二语朗读多维度评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-805-a6acb42ae9/)

> 英文题目：*[Rubric\-Guided Fine\-tuning of SpeechLLMs for Multi\-Aspect, Multi\-Rater L2 Reading\-Speech Assessment](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-805-a6acb42ae9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.9/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.805/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.805.pdf)

👥 **作者与机构**

- Aditya Kamlesh Parikh：Centre for Language Studies, Radboud University, The Netherlands
- Cristian Tejedor\-García：Centre for Language Studies, Radboud University, The Netherlands
- Catia Cucchiarini：Centre for Language Studies, Radboud University, The Netherlands
- Helmer Strik：Centre for Language Studies, Radboud University, The Netherlands

📌 **核心摘要**

**问题与瓶颈：** 研究对象是二语朗读语音的自动评分，输入为 16 kHz 单声道朗读录音，输出为准确度、流利度和韵律三方面在 1–10 分量表上的分数。现有指令微调语音大模型在零样本下存在讨好偏向，给分偏高，且多为单分回归或离散分类，无法刻画 5 位评分者之间的自然分歧与预测不确定性。评分者自身在宽容度、集中趋势和随时间漂移上存在差异，儿童与 L2 口音进一步降低一致性，使可靠且可解释的评分难以实现。

**核心思路与方法架构：** 与最接近的单方面均方误差回归相比，本文增量在于多方面共享编码加高斯不确定性建模加多评分者监督加共形校准。以 1 秒 16 kHz 音频为例，16000 个采样点的单声道波形与仅含评分标准描述的文本提示按对话模板交错输入冻结的 Qwen2-Audio-7B-Instruct 模型，文本中不含目标转写文本，迫使模型直接从声音判断。低秩适配仅更新约 1000 万参数，基座权重冻结，秩为 32 ，缩放因子为 32 ，丢弃率为 0.1 ，输出经轻量评分头得到各方面均值与方差，离线训练与推理，不涉及流式约束，直接针对评分分歧与校准不足的根因。

**关键实验与核心代价：** 在 SpeechOcean762 数据集 2500 条测试语音上，严格精确匹配下多评分者高斯加共形校准模型在流利度上 Pearson 相关系数为 0.8521，高于单方面回归的 0.7956，均方根误差从 0.9326 降为 0.7768，二次加权 Kappa 从 0.445 ± 0.081 变为 0.521 ± 0.022。准确度仍最难，上述模型 Pearson 相关系数为 0.7649，均方根误差为 1.0159，弱于流利度和韵律，±1 分宽容或高低区间校准后各项指标大幅走高，但其中部分增益来自评价放宽而非能力跃升。本任务为评分一致性评价，未使用人工主观 MOS，也未报告 UTMOS 等神经代理指标，代价是预测集中在 5–8 分，两端极少预测，对低分与满分段敏感性不足。

**适用边界与深读导览：** 结论仅在普通话为母语的英语朗读、儿童与成人混合、评分偏中高分布、句级三方面成立，未覆盖自发对话、完整度维度与跨母语泛化，部署时低分段可能漏检。深究损失定义与校准区间构造可查阅下方方法概述和架构，跨方法与宽容条件的完整对照可查阅实验结果表格与覆盖度分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结7B基座仅更新约1000万LoRA参数，给出五种复杂度递增损失与高斯加多评分者方差显式公式。

- 核心优势：在2500条公开测试严格匹配下流利度PCC从0.7956升至0.8521、RMSE从0.9326降至0.7768且附QWK均值方差。

- 核心优势：诚实报告预测集中5–8分、两端极少预测及±1分占量表20%宽度的评价放宽效应。

- 主要短板：覆盖度表标注至多N位单调递增但数值随表中N增大而减小，原文未解释属表文出入。

- 主要短板：预测聚在6–8分对极端水平敏感性低，且结论仅限普通话母语朗读无跨母语泛化验证。

- 主要短板：韵律QWK最高为MRR.M的0.527±0.052而非MRR.GC的0.496±0.085，总体最强表述需限定范围。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 24. [历史南方口音如何被转写：DASS 方言录音的清洗与 Whisper 微调](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-107-d7b4a1af9d/)

> 英文题目：*[A Fine\-tuned ASR Model for Historical American Dialect Recordings](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-107-d7b4a1af9d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.1/10 | 技术严谨 5.6/10 | 实验充分 7.0/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.107/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.107.pdf)

👥 **作者与机构**

- Steven Coats：English, Faculty of Humanities, University of Oulu；90014 University of Oulu, Finland

📌 **核心摘要**

**问题与瓶颈：** 输入为 1969 年至 1983 年在美国南部 8 州家庭环境中以麦克风与开盘磁带机采集的自发会话与问卷应答录音，输出为保留口语原貌的正字法转写文本。通用端到端语音识别模型在大规模通用数据上训练，在干净朗读语音上准确率很高，但面对历史方言会话时因声学条件、发音、词汇、形态句法与标注惯例失配而明显退化。语言地图集 Gulf States 项目约 5,000 小时录音长期缺乏转写，仅 64 人样本的 DASS 经人工转写对齐，制约了对南方英语与非裔美国人英语音系、词汇与语法演变的定量研究。

**核心思路与方法架构：** 与最接近的通用 Whisper 基线相比，实质增量是保留编码器-解码器结构与英语转写提示不变，仅用新清洗的 DASS2019_NLP 做监督微调，未引入新架构。单条样本沿链路为解析定时 XML 话轮并聚合单说话人话轮至至多 30 秒，以对应起止时间切割 16 kHz 单声道音频，去除重叠标记内文本及 `{X}`、`{NS}`、`{NW}` 等标注后形成 48,214 个片段共 344.04 小时，平均长 25.69 秒，重叠部分约占 643,206 个字符即总语音内容约 3.99%，再去除说话人标签后按片段随机划分为 80 / 10 / 10 用于训练、验证与测试。训练采用有效批量为 4，初始学习率为 \(5 \times 10^{-6}\)，权重衰减为 0.01 与线性调度器，以 BF16 与梯度检查点在 Lumi 超算上训练 3 个轮次，推理沿用贪心解码与英语转写提示并经文本规范化后评分，直接对齐自发南方口音的声学与标注分布以缓解域失配。论文未说明冻结层与优化器名称。

**关键实验与核心代价：** 在域内 DASS2019_NLP 预留测试上，large-v3 的词错误率 (WER, Word Error Rate, 越低越好 ↓) 从 18.50% 变为 11.83%，字符错误率 (CER, Character Error Rate, 越低越好 ↓) 从 12.18% 变为 7.44%，6 个尺度平均降低约 37%。在近域会话式 CORAAL 亚特兰大子集 3,474 个片段共 2.31 小时上，large-v3 的 WER 从 22.99% 变为 19.11%，CER 从 17.17% 变为 14.24%，全部尺度均有增益但幅度收窄。在异域朗读式南方 Common Voice 295 个片段共 30 分 3 秒上，large-v2 基线 WER 4.66% 与 CER 1.62% 为全表最优，微调后分别变为 5.72% 与 1.93%，仅 tiny 例外有所改善。训练曲线在前 1,000 步快速下降至约 5,000 步趋平，6,000 步后不再提升，论文仅用 WER 与 CER 客观评分，未报告置信区间与显著性检验，亦未披露延迟与吞吐实测。

**适用边界与深读导览：** 结论仅在预切分的历史南方会话语音及相关的亚特兰大非裔美国人英语会话子集上成立，不外推至干净朗读语音、低质磁带与重叠语音密集场景，原始长录音仍需语音活动检测与说话人分离流水线而本文未评测，论文未提供在线演示页。金标准人工转写本身存在多处误标，重叠话语被当作非转写声学上下文处理，跨说话人泄漏与小规模异域测试集限制了泛化解释力。需深究清洗规则、解码与规范化设置可查方法与评测协议章节，需核对跨尺度增益幅度与风格失配代价可查结果主表与训练曲线，需权衡磁带质量与转写噪声可查局限与误差分析章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以48,214个片段共344.04小时系统清洗重叠与特有标注并保留起止元数据，可直接用于微调与评测。

- 核心优势：六个尺度域内一致约37%相对改善且近域CORAAL全尺度增益，主表完整可核对并如实报告异域退化。

- 主要短板：片段级随机划分使同一说话人与通道同时进入训练与测试，域内增益可能包含说话人与通道记忆。

- 主要短板：仅用WER与CER及4例定性展示，无置信区间与显著性检验，CORAAL仅2.31小时而CV仅295个片段。

- 主要短板：未提及代码链接且仅最优单模型宣称公开，其余五尺度未说明，数据集链接暂时无法确认可达。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/stcoats/DASS2019_NLP> — 链接不可用（HTTP 401）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 25. [方言与标准语兼顾的日语音频识别：三阶段微调的最终步混合策略](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-285-bc3d3235a9/)

> 英文题目：*[Adaptive Method for Self\-Supervised Learning Models on Automatic Dialect Speech Recognition Based on Shared Knowledge of Japanese Dialects and Standard Japanese](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-285-bc3d3235a9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语言识别](/audio-research-portal/papers/?concept=task.language-identification)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.285/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.285.pdf)

👥 **作者与机构**

- Naoru Asakawa：Shizuoka University, Hamamatsu, Shizuoka, Japan
- Naoki Takahashi：Shizuoka University, Hamamatsu, Shizuoka, Japan
- Atsuhiko Kai：Shizuoka University, Hamamatsu, Shizuoka, Japan
- Seiichi Nakagawa：Shizuoka University, Hamamatsu, Shizuoka, Japan

📌 **核心摘要**

**问题与瓶颈：** 该文处理日语方言与标准日语的自动语音识别，输入为讲座、电视音频或日常对话的录音波形，输出为仅用片假名书写的字符序列，以字符错误率衡量准确性。先前基于 XLS-R 的三步微调在前两步分别用标准语和方言做自监督学习加识别与方言识别训练，第三步仅用方言做识别与方言识别训练，结果方言误差下降但标准日语误差明显回升，出现对方言适配覆盖标准语知识的问题。困难还来自语料领域差异，方言语料以高龄者自由会话为主且部分录音与转写质量较低，标准语料以干净环境讲座为主，风格与词汇分布不同。Whisper 对照倾向把填充词、犹豫与方言特有表达归一为常用词，方言误差更高，说明需要能共享两类知识的单一模型。

**核心思路与方法架构：** 与最接近的三步基线相比，实质增量是保留第一步标准语适配器训练与第二步方言适配器训练不变，把第三步从仅用方言改为方言加标准日语联合训练识别与方言识别任务，冻结两个适配器而只更新 Transformer 参数。单条样本沿链路传递为波形经 7 层卷积编码进入 24 层 Transformer，每层含层归一化、多头自注意力与两层全连接，适配器以 1024 维内部输出插入全部 Transformer 层，第一步只训练标准语适配器，第二步只训练方言适配器，第三步固定适配器而训练 Transformer 并由线性头输出识别与 17 个区域的方言识别结果。标准日语分别尝试讲座语料、电视语料与日常对话语料并统一为片假名标签，电视语料标签由先前最优模型自动转写得到，整个流程为离线微调而不涉及流式约束，直接针对原文指出的标准语遗忘与领域失配根因。

**关键实验与核心代价：** 在标准日语评估集与方言测试集上，第三步仅用方言时标准日语字符错误率为 11.2 % 而方言为 29.2 %，加入 3.7 h 标准日语后标准日语变为 5.5 % 而方言变为 28.5 %，两者均低于仅用方言对照，加入 230 h 标准日语后标准日语进一步变为 3.7 % 而方言为 29.4 %，显示数据配比决定兼顾方向。同一方言测试集上 Whisper 单步全量微调方言误差为 36.1 %，加入标准日语后为 34.2 %，均高于本文方言 28.5 % 的结果。用电视语料做第一步时方言误差为 40.3 %，完成第三步后为 28.8 %，用日常对话语料做第一步时方言误差为 45.3 %，完成第三步后为 29.0 %，均未超过讲座语料混合方案。区域细分平均基线从 50.0 % 变为 28.5 %，区域 7 从 78.2 % 变为 59.2 %。电视标签经抽查字符错误率达 25.1 %，其中替换为 6.4 %、删除为 5.4 %、插入为 13.3 %，构成主要代价。训练设备型号与耗时以及推理时延在原文中未说明，听感主观评价未开展，均为字符错误率客观评价。

**适用边界与深读导览：** 结论成立前提是片假名转写评价、17 个区域标签监督以及高龄自由会话方言与讲座标准语的特定领域组合，未覆盖汉字混合书写、实时流式部署与其他语言方言场景，电视语料自动标签噪声与日常对话语料重叠话语及非专用麦克风话语的处理仍不成熟。附录以标准日语微调的 BERT 困惑度量化语言差异，平均为 91.4 而标准语料为 9.5，可对照区域识别难度一起阅读。欲深究三步冻结与更新边界可查下方方法概述和架构，欲核对数据配比、电视与对话语料对照及区域细分可查实验结果表格与原文 Table 4 至 Table 8。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：第三步加入3.7h标准语后标准语11.2%变为5.5%且方言29.2%变为28.5%，同时优于仅用方言对照。

- 核心优势：17区域平均从50.0%变为28.5%且全部下降，并保留电视与对话语料负结果与25.1%标签噪声分解。

- 主要短板：无置信区间与显著性检验且方言测试仅约0.83h，统计稳健性不足影响结论强度。

- 主要短板：未给出显式损失公式与任务权重，优化器批量预热及硬件时长与解码设置缺失较多。

- 主要短板：训练设备型号耗时与推理时延均未说明且为离线识别，缺乏部署实测支撑工程价值。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 26. [去偏模块 DARe 如何在不依赖人口统计标签下改善语音识别公平性](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-325-c892594b79/)

> 英文题目：*[Towards Fair Speech Recognition: Mitigating Demographic Bias in End\-to\-End ASR Systems](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-325-c892594b79/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[对抗训练](/audio-research-portal/papers/?concept=method.adversarial-training)；[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.7/10 | 技术严谨 7.3/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.325/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.325.pdf)

👥 **作者与机构**

- Maliha Jahan：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Thomas Thebaud：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Zsuzsanna Fagyal：University of Illinois Urbana\-Champaign, Champaign, IL, USA
- Jesus Villalba：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Mark Hasegawa\-Johnson：University of Illinois Urbana\-Champaign, Champaign, IL, USA
- Laureano Moro Velazquez：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA
- Najim Dehak：Center for Language and Speech Processing, Johns Hopkins University, Baltimore, MD, USA

📌 **核心摘要**

**问题与瓶颈：** 该工作研究端到端语音识别中的种族人口统计偏置，输入为自然对话语音，输出为转写文本，以词错率衡量转写性能，以种族是否显著影响词错数衡量公平性。已有缓解多依赖已知人口统计标签、针对特定模型或单一属性，且多只比较各组词错率而缺少统计显著性检验，难以处理多属性与交叉性，也难以用于无标签数据。作者强调模型结构本身会引入或放大偏置，无约束微调易偏向多数语音变体，在降低平均错误率的同时扩大组间差距。

**核心思路与方法架构：** 与最接近的已知标签对抗或重采样基线相比，实质增量在于模型无关且人口统计标签无关的即插去偏模块 DARe，保留原识别主干而在特征提取器与后续网络之间插入解耦与重加权。单条语音先经预训练说话人编码器提取说话人嵌入并做 K 均值聚类得到伪组标签，内容编码器复用原特征提取器输出内容嵌入，组编码器采用相同结构但非共享权重并加池化输出组嵌入，解耦器 G2C 与 C2G 互相预测对方嵌入，聚类分类器迫使组嵌入可分，权重预测器将伪标签与内容嵌入拼接为每样本加权识别损失。通过极小极大交替优化实现解耦与难样本加权，DARe-FT 仅训练复制的双提取器与去偏子模块并冻结下游，DARe-Full 则同时放开全部主干参数，均为离线推理，论文中未声称流式或严格因果。

**关键实验与核心代价：** 在 FAI 数据集测试集上，以 Poisson 降偏差检验 p 值越高越公平与总体词错率（Word Error Rate, WER, 越低越好 ↓）为指标，Wav2Vec2 base 的 Full 取得组内最低 WER 0.21，DARe-Full 为 0.28，高于 Full 但低于基线 BL 的 0.31，而 p 值从 BL 的 0.0073 升至 DARe-Full 的 0.057，为组内最高。SEW tiny 的 Full 同样最低为 0.35，DARe-Full 与 BL 均为 0.48，p 值从 BL 的 0.0007 升至 DARe-Full 的 0.0024。Whisper small 的 Full 最低为 0.10，DARe-Full 为 0.14，低于 BL 的 0.27，p 值从 BL 的 0.0457 升至 DARe-Full 的 0.8301。代价是全量微调平均错误率占优但公平性 p 值偏低，Whisper 上 DARe-FT 的 p 值为 0.071，反低于 FT 的 0.111，出现退化。图 2 显示 Wav2Vec2 与 SEW 在缓解后各组相对 Asian 的对数相对差异缩小且更接近，Whisper 的 Black 与 White 间距反而增大。

**适用边界与深读导览：** 结论仅在英语 FAI 自然对话、Asian、Black 与 White 三类及以性别对数几率、预测年龄与信噪比为混杂的 Poisson 设定下成立，未覆盖其他语言、口音交叉性与实时部署成本，也未提供在线演示试听。深究损失权重调度、交替优化与 Poisson 建模可查阅下方方法概述和架构与实验结果章节对应表格与公式。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：模型无关且标签无关的即插DARe模块结合伪组聚类与双向解耦及对抗重加权，设计自洽完整。

- 核心优势：在三主干上DARe-Full均取得组内最高p值且保留负结果，并以带混杂控制的Poisson检验评价公平性。

- 主要短板：缺少解耦器、分类器与重加权的分项消融，无法判断公平增益的主导来源。

- 主要短板：正文称两种去偏变体在全部主干上均提升p值，但显示Whisper的DARe-FT为0.071低于FT的0.111，存在表文矛盾。

- 主要短板：K值、公平权重初值与mid_point及优化器批量硬件等关键配置缺失，影响复现完整性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Maliha-Jahan/DARe> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 27. [多模态基座模型如何对照评分标准给看图说话打分](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-433-88db954431/)

> 英文题目：*[MASA: A Novel Multimodal Foundation Model for L2 Speaking Assessment in Picture\-description Scenarios](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-433-88db954431/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.433/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.433.pdf)

👥 **作者与机构**

- Bi\-Cheng Yan：National Taiwan Normal University, Taipei, Taiwan
- Fu\-An Chao：National Taiwan Normal University, Taipei, Taiwan
- Hong\-Yun H\.Y\. Lin：National Taiwan Normal University, Taipei, Taiwan
- Berlin Chen：National Taiwan Normal University, Taipei, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 自动口语评分需依据学习者在图片描述任务中的语音回答给出 0 到 5 的整体能力分数，输入包含 1 张图像、4 个短问题与 90 秒内的语音回答，输出需综合发音流利度、词汇语法与内容连贯多维度判断。现有主流路线先用语音识别得到转写，再抽取流利度、发音置信度与句法复杂度等手工特征送入神经评分器，特征管线分散且跨模态缺乏统一编码，容易在对齐与统计中丢失信息。更根本的是，这类方法只关注特征本身，未把人类评分员实际使用的评分量规纳入建模，难以模拟量规中对不同分数段的细微区分标准。

**核心思路与方法架构：** 与仅用简单投影拼接语音与文本特征的 Multi-ASA 相比，本文增量在于直接复用多模态基础模型 Phi4-Multimodal-Instruct 的预训练音频编码器与视觉编码器，并把评分量规显式写入提示以引导大语言模型推理。单条样本的处理沿语音、图像与文本三路展开，语音经对数梅尔滤波器组特征与 Whisper-large-v2 转写得到声学特征与文本，图像经 448×448 分辨率视觉编码器得到视觉特征，三者经各自投影器映射到统一词元空间后与包含量规、问题、指令与转写的提示拼接输入 Phi4 骨干网络。骨干网络保持冻结，仅语音与视觉分支的低秩适配模块可训练，输出隐藏状态既用于自回归生成自然语言分数序列，也经轻量分类器直接预测分数，两项损失以系数加权联合优化，推理时以分类器为主要评分出口以兼顾效率。针对骨干语言先验与数据统计偏置导致的 3 分与 4 分过预测，训练无关的单模态对比校准对比全模态与仅提示输入的输出分布并相减校准，从而削弱单模态偏置。

**关键实验与核心代价：** 在 GEPT 图片描述任务上，共 1199 条专家双评取平均再向下取整的 0 到 5 分回答，其中训练 719 条、开发 90 条、可见提示测试 90 条、不可见提示测试 300 条，以分类准确率、加权 F1 分数与宏 F1 分数为指标，数值越高越好，报告 3 次独立训练均值与标准差。可见提示测试中 MASA 的准确率为 74.07% (±4.62%)，高于此前表现较好的 SAMAD 的 65.56% 与多模态自监督融合的 Multi-ASA 的 63.56%，加权 F1 分数为 72.39% (±6.18%)，同样高于 SAMAD 的 64.80% 与 Multi-ASA 的 62.85%。不可见提示测试中 MASA 准确率为 73.11% (±1.58%)，高于 SAMAD 的 69.67% 与 Multi-ASA 的 67.00%，加权 F1 为 71.53% (±2.37%)，高于对应基线的 68.40% 与 65.37%。关键消融显示去掉转写比去掉音频退化更大，证实文本内容连贯性的主导作用，而去掉指令比去掉量规的准确率下降更显著。代价方面，全量 Phi4 冻结仅训练 LoRA 模块，单张 RTX 4090 GPU 上以 bfloat16 与 FlashAttention 训练 10 个轮次，推理走单层分类器而非长序列生成。SCC 无需训练但在不可见提示上增益有限，甚至出现准确率从 73.11% 变为 71.33% 的轻微下降，本文任务为分类评分而无语音质量生成，故无 MOS 或 UTMOS 等代理指标问题。

**适用边界与深读导览：** 结论成立依赖普通话背景 L2 学习者的 GEPT 图片描述数据与同一量规体系，尚未覆盖朗读、对话等其他题型、其他母语口音与多基础模型对比，单题型单模型部署成本仍高。SCC 仅在训练与测试分布不一致的可见提示集上校准效果明显，在分布接近训练集的不可见提示集上作用微弱，提示其去偏能力与分布差异相关。欲深究统一编码公式、双损失权重与校准系数的形式化含义可查阅方法概述和架构，欲核对各基线与消融的完整数值与分布解释可查阅实验结果与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MASA在可见提示准确率74.07%与不可见提示73.11%上均超越SAMAD与Multi-ASA并报告三次独立训练均值标准差。

- 核心优势：直接复用Phi4预训练音频与视觉编码器并将评分量规写入提示，以分类加自回归双损失联合优化实现统一编码评分。

- 核心优势：保留去音频去转写与去量规去指令直接消融，明确证实文本内容主导作用与提示组件对相邻分数区分的贡献。

- 主要短板：SCC在不可见提示准确率从73.11%降至71.33%，且宏F1远低于加权F1并伴随高达13%以上标准差，去偏稳定性不足。

- 主要短板：LoRA秩、双损失权重与SCC校准系数等关键配置均未披露，最优配置无法复现。

- 主要短板：仅基于单一Phi4模型与普通话背景GEPT图片描述数据，且每种题型需单独训练导致部署成本高，适用范围狭窄。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/microsoft/Phi-4-multimodal-> — 链接不可用（HTTP 401）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 28. [选择性增强如何借助印地语改进通用语音转写](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-440-8a6747b9e6/)

> 英文题目：*[Selective Augmentation: Improving Universal Automatic Phonetic Transcription via G2P Bootstrapping](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-440-8a6747b9e6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)
- **科学主题**：[语音学与音系](/audio-research-portal/papers/?concept=scientific_topic.phonetics)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.6/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 7.1/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.440/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.440.pdf)

👥 **作者与机构**

- Tobias Bystrich：机构信息未能从会议 PDF 纯文本可靠映射
- Julia Maria Pritzen：机构信息未能从会议 PDF 纯文本可靠映射
- Christoph Andreas Schmidt：机构信息未能从会议 PDF 纯文本可靠映射
- Claudia Wich\-Reif：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 通用自动音素转写 (universal automatic phonetic transcription, APT) 需将语音直接转写为与语言无关的国际音标 (International Phonetic Alphabet, IPA) 音素序列，但干净多样的训练转写依然稀缺。既有 MultIPA 等模型依赖字素到音素转换 (grapheme-to-phoneme, G2P) 预测，而 G2P 多建模词内边界，难以可靠刻画送气与浊音等发音特征。若简单增加语言数量，仅在少数语言中出现的对立会被稀释，特定上下文错误还会被强化。Malta 语声门塞音等稀有信息即属此类，而 German 语清浊与送气更无法由正字法直接预测，这构成主要瓶颈。

**核心思路与方法架构：** 与直接复刻 MultIPA 的参考模型 (reference model, RM) 相比，选择性增强 (Selective Augmentation) 的实质增量是保留参考模型决定的发音部位，仅用 Hindi 辅助模型 (helper model, HM) 的发音类型覆盖其浊音与送气判断。Hindi 因兼具清浊与送气四种组合及 5 个发音部位而被选为辅助语，这种选择使浊音与送气信息最为可靠。沿一条 16 kHz 语音样本看，波形经 wav2vec2-large-xlsr-53 编码与联结时序分类 (Connectionist Temporal Classification, CTC) 解码得到带时间戳的音素序列，参考模型与辅助模型的预测在时间窗内按发音特征距离匹配。匹配窗口限定为 j ∈ [i, i+1]，匹配成功则以辅助模型改写浊音与送气并可附加气声符号，而发音部位完全取自参考模型。为保证可比，特征编码器被冻结，并以相同训练流程分别训练基线模型 (baseline model, BM) 与目标模型 (target model, TM)。

**关键实验与核心代价：** 在 German 语绝对词首塞音测试集上，每音位 40 个可分析实例并以嗓音起始时间 (voice onset time, VOT) 为客观依据，目标模型相对基线模型实现全面改善。/b d ɡ/ 的浊音准确率 (VoicingAcc，越高越好) 从 71.3% 变为 83.8%，论文称相对提高 17.6% 且通过 5% 水平统计检验。/p t k/ 的送气比例 (Asp%，越高越好) 从 0.0% 变为 61.2%，含模糊替代写法时从 13.7% 变为 63.6%。混淆类 tenuis 比例 (Ten%，越低越好) 从 73.8% 变为 50.0%，论文称相对减少 32.2%。无效预测 (NULL，越低越好) 从 9.2% 变为 9.6%，仅增加 1 个预测。关键代价是双唇 /p/ 送气仅 25.8%，对应训练中 [pʰ] 仅映射 146 次而 [tʰ] 与 [kʰ] 分别为 1 423 次和 1 109 次，且 tenuis 类与送气类仍有重叠。训练以 10 个轮次内达到早停所选轮次而非原 30 个轮次，原文未披露推理时延与吞吐实测。

**适用边界与深读导览：** 上述结论仅在 German 语绝对词首、区分浊音为负 VOT 而送气边界与语言有关的条件下成立，未覆盖词中词尾、自发语速与方言变体。结论也未覆盖除爆破音外的发音方式，气声改进未作主张。训练所得模型与训练片段引用经 Hugging Face 集合开放，欲深究映射表、评价指标定义与分发音部位箱线图可查阅下方方法概述和架构、实验结果及细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留参考模型发音部位并用Hindi辅助模型覆盖发音类型，BM与TM仅训练数据不同形成公平可比对照。

- 核心优势：在独立German词首集上浊音与送气同步改善并附分部位细分与VOT箱线图，模糊写法同时报告最坏分析。

- 核心优势：以负VOT为客观依据定义评价指标，浊音相对提升通过5%水平统计检验且表文数值可核对一致。

- 主要短板：仅German绝对词首单语验证且每音位仅40例，无外部强基线直接对比与多语言泛化验证。

- 主要短板：[i,i+1]映射窗为经验启发无消融，Hindi G2P自述不准确，双唇送气仅25.8%且tenuis与送气类仍重叠。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ctaguchi/multipa> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 29. [多层对齐的斯洛文尼亚口语语料库 ROG：设计、标注与基线验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-449-3f1994066e/)

> 英文题目：*[ROG: A Multi\-Layer Manually Annotated Corpus of Spoken Slovenian](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-449-3f1994066e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[韵律边界检测](/audio-research-portal/papers/?concept=task.prosodic-segmentation)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.3/10 | 清晰度 5.5/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 8.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.449/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.449.pdf)

👥 **作者与机构**

- Kaja Dobrovoljc Zor：机构信息未能从会议 PDF 纯文本可靠映射
- Darinka Verdonik：机构信息未能从会议 PDF 纯文本可靠映射
- Jaka Čibej：机构信息未能从会议 PDF 纯文本可靠映射
- Peter Rupnik：机构信息未能从会议 PDF 纯文本可靠映射
- Nikola Ljubešić：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 面向约 200 万使用者的斯洛文尼亚语，口语研究长期缺乏统一实证基础。原有口语树库 Spoken Slovenian Treebank 仅约 30,000 个词，GORDAN 侧重对话行为而 KOMET 侧重隐喻，数据互不重叠且标注体系各异。不同转写惯例、句子切分标准与音频质量差异使形态句法、韵律与交互维度无法在同一话语上对照，制约了口语语法分析与语音感知自然语言处理模型的训练评估。

**核心思路与方法架构：** 本文增量在于保留原树库 MULTEXT-East 与通用依存（Universal Dependencies，UD）标准并一次性补齐韵律、不流利与对话行为三层，同时统一标识、切分与发布格式。沿一条录音样本看，单通道 .WAV 音频对应两层转写即规范化正字法与发音正字法，文本先统一为除专有名词外小写并改写为书面式标点，ARTUR 转写再自动重切为韵律、句法与语义完整 utterance。预标注文本经 CLASSLA-Stanza 2.0 生成词元与词性，再经 Sloleks 形态词典交叉核对并由专家按同形异义风险划分微任务订正，随后经规则脚本转为 UD 词性与特征并由定制 Trankit 模型句法分析，在 Q-CAT 与 WebAnno 中完成多人审校。韵律与不流利、对话行为在 Praat 与 Partitur Editor 中按停顿、音高重置、减速、延长与强度变化等听觉声学线索逐层标注，最终以 CoNLL-U 承载全库形态句法，以 EXMARaLDA 承载子集多层对齐，共享 token 与 utterance 标识。全库共 98,393 个 tokens、76,341 个 words、6,108 个 utterances 与 10 小时录音，其中 ARTUR 子集贡献 5,659 个韵律单元与 6,234 处不流利标注。

**关键实验与核心代价：** 在 ROG 测试集上，Trankit 与 CLASSLA-Stanza 均在形态层表现稳定而句法层明显更难。词元还原微平均 F1 为 98.85 对 99.23，CLASSLA-Stanza 高于 Trankit；通用词性 UPOS 微平均 F1 为 98.97 对 98.15，Trankit 高于 CLASSLA-Stanza；完整 MULTEXT-East 标记 XPOS 为 98.02 对 96.76，Trankit 高于 CLASSLA-Stanza；依存分析 LAS 为 87.93 对 81.91，Trankit 高于 CLASSLA-Stanza。语音帧分类任务采用每 20 ms 一帧的边界预测，韵律单元检测在测试集精确率为 0.9464，召回率为 0.8260，F1 为 0.8821，召回率低于精确率表明模型常把人工切分的两个单元合并为一个。填充停顿检测精确率为 0.914，召回率为 0.973，语音学家复核认为模型漏检少于人工但误报更多。本文检测任务未涉及人工主观 MOS 听测，也未报告 UTMOS、DNSMOS 或 NISQA 等神经代理指标，评价完全基于跨度对齐的精确率、召回率与 F1。主要代价是句法分析仍落后形态标注约 6 至 14 个点，韵律召回偏低，且三层新标注目前仅覆盖约半数词数。

**适用边界与深读导览：** 结论成立前提是基于 GOS 2.1 与 ARTUR 高质量音频的公开议会辩论、圆桌与在线会议等场景，且已做个人信息匿名化；私密日常会话在现有库中代表性最低，正在作为扩展采集方向，目标是将完全开放音频从 5 小时增至 10 小时。未覆盖低质量远场、多方重叠严重或非斯洛文尼亚语场景，也未验证实时部署与跨语言迁移。欲深究转写统一与抽样见第 2 节，形态与 UD 订正流程与口语指南见第 3.1 节，三层新方案与数量见第 3.2 节，格式、许可与嵌套切分见第 4 节与表 2，基线配置与数值见第 6 节与表 3 及 HuggingFace 模型卡。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次将形态句法、韵律、不流利与对话行为四层在同一话语上统一对齐，建成98393 tokens与10小时的斯洛文尼亚语参考语料。

- 核心优势：以一致token与utterance标识链接多层，ROG-Art切分完全嵌套于ROG-SST之内并按录音级80-10-10划分以防说话人泄露。

- 核心优势：数据集经CLARIN.SI发布CoNLL-U与EXMARaLDA多格式及单通道WAV，两个语音基线经HuggingFace公开并有查询服务支撑。

- 主要短板：表1说话人数分项合计666与总数676相差10且摘要CC-BY与正文CC-BY-SA 4.0许可口径不一致，存在表文算术与口径出入。

- 主要短板：新增三层因资源有限仅覆盖ARTUR约半数词数且层间一致性评估尚未开展，对话行为七类简化方案较粗。

- 主要短板：语音基线仅单次最优报告无方差与显著性检验、无外部可比基线对照且填充停顿缺F1数值，统计严密性不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 30. [听懂内容不等于分清说话人：M3\-SLU 长对话归属推理评测解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-451-9129416088/)

> 英文题目：*[M3\-SLU: Evaluating Speaker\-Attributed Reasoning in Multimodal Large Language Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-451-9129416088/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.3/10 | 技术严谨 6.2/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.451/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.451.pdf)

👥 **作者与机构**

- Yejin Kwon：Department of Industrial Engineering, Yonsei University, Seoul, Republic of Korea
- Taewoo Kang：Department of Industrial Engineering, Yonsei University, Seoul, Republic of Korea
- Hyunsoo Yoon：Department of Industrial Engineering, Yonsei University, Seoul, Republic of Korea
- Chang Ouk Kim：Department of Industrial Engineering, Yonsei University, Seoul, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 现实多说话人多轮对话要求模型同时答出说了什么以及谁在何时说的，输入为 1 分钟至 3.5 分钟连续语音及其转写与说话人元数据，输出为简短名词短语或是否同人判断。现有语音语言理解评测多为单说话人单轮或短于 30 秒的片段，关注意图或情感等抽象标签，未单独考察说话人归属。主流级联与端到端模型在自动语音识别上尚可，却把说话人分离置于次要位置，面对重叠、快速轮换与远场噪声时难以把内容与身份绑定，常出现听懂内容但归错说话人的失效。

**核心思路与方法架构：** 与聚焦短对话的评测相比，实质增量在于坚持长时真实对话与具体名词答案，并用 2 个必须依赖说话人身份才能解开的题目隔离归属能力，保留真实声学条件而不做合成。原始长录音先按规则切分为语义连贯片段并只保留至少包含 2 名说话人的单元，多轮话语以说话人标签形式传入 GPT-4o 生成候选问答。任务 1 生成名词短语问答并经题干是否含答案、SpaCy 名词短语校验与大模型一致性检查三步循环 6 轮，任务 2 生成是否同人判断并附临时依据，经标签合法性、是否同人句式与依据一致性检查循环 3 轮，两类通过文本再与原音频配对并经人工逐条剔除模糊或泄题样本。最终由 CHiME-6、MELD、MultiDialog 与 AMI 共 4 个语料库约 8000 个片段得到 11,954 个实例，其中任务 1 为 4,926 个，任务 2 为 7,028 个，全程离线评测不更新模型参数。

**关键实验与核心代价：** 说话人分离与识别检验显示开放级联中 DiariZen 加 Whisper-Medium 相对均衡，作者据此将其定为默认转写配置。在 MultiDialog 音频集上，AssemblyAI 的 WER（词错率 ↓）为 0.236，低于 DiariZen 加 Whisper-Medium 的 0.355，其 cpWER（拼接最小置换词错率 ↓）为 0.157，同样低于后者的 0.162，反映转写质量差异直接传导至问答。主评测任务 1 采用大模型裁判，满分金转写加 Llama 3.1 8B 得 0.9577，高于 AssemblyAI 加 Llama 3.1 8B 的 0.9192，而 DiariZen 加 Whisper 加 Llama 3.1 8B 仅得 0.7863，端到端 MistralAI-Voxtral 24B 得 0.8375，Qwen2-Audio 7B 仅得 0.0602 形成鲜明低点。任务 2 为二分类准确率，最高为 DiariZen 加 Whisper 加 Mistral 24B 的 0.6544，其余配置集中在 0.4960 至 0.5787 之间，即使金转写亦未突破，显示内容可懂但身份难辨。人类核验在 200 个随机样本上显示 GPT-4o 裁判与人工判断一致率为 96.5%，而闭源 GPT-4o-Audio 与 Gemini-2.5-Flash-Audio 仅在 100 个随机样本上分别得任务 1 的 0.32 与 0.41、任务 2 的 0.51 与 0.54。作为免训练诊断型基准，本文不训练新模型且全程冻结推理，故无训练显存与优化开销，核心代价为四阶段生成校验与人工核验的工程投入，以及长片段累积误差与有限资源下仅抽样评测的折损，Google STT 仅测 500 个随机样本即为例证。

**适用边界与深读导览：** 结论仅在英语长对话与离线评测下成立，在远场强噪声与密集重叠下转写误差自然偏高，未覆盖多语种、实时流式部署场景，生成与裁判同用 GPT-4o 可能引入同模型偏好。欲深究三步校验循环、裁判提示词与分库表现差异，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：坚持1至3.5分钟真实长对话与双任务设计，覆盖4类声学场景与约8000片段的系统化预处理与人工终验。

- 核心优势：金转写上限、开放级联与端到端多模型对照完整，任务1最高0.9577与任务2最高0.6544形成清晰诊断鸿沟。

- 核心优势：四阶段生成校验与人工逐条终验结合，三步循环与名词短语约束及临时依据校验保证问答可靠性。

- 主要短板：生成与裁判同用GPT-4o可能引入同模型偏好，且任务2临时依据不公开使外部难以复核一致性。

- 主要短板：未提及代码、权重与M3-SLU数据集获取方式且无可验证URL，核心产物当前不可直接复用。

- 主要短板：基准主要聚焦英语会话，未覆盖多语种与实时流式部署，适用边界明显受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 31. [元数据与标注如何让野外广播语料可用于语音研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-455-3720e8d997/)

> 英文题目：*[The Added Value of Metadata and Annotations: Evidence from Two Large\-Scale, Naturalistic Corpus Studies](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-455-3720e8d997/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **科学主题**：[社会语音学](/audio-research-portal/papers/?concept=scientific_topic.sociophonetics)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.2/10 | 技术严谨 6.7/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.455/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.455.pdf)

👥 **作者与机构**

- Anisia Popescu：机构信息未能从会议 PDF 纯文本可靠映射
- Johanna Cronenberg：机构信息未能从会议 PDF 纯文本可靠映射
- Ioana Vasilescu：机构信息未能从会议 PDF 纯文本可靠映射
- Ioana Chitoran：机构信息未能从会议 PDF 纯文本可靠映射
- Lori Lamel：机构信息未能从会议 PDF 纯文本可靠映射
- Martine Adda\-Decker：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 葡萄牙语分支研究自然语流中裂隙 /ia/ 的时长缩减，输入为电视与广播访谈录音中的 /ia/ 片段，输出为对数归一化时长；法语分支研究词尾塞音后 /r/ 的删减，输入为广播新闻词例，输出为标准形与省略形的二分类。两类语料均源自为训练自动语音识别而采集的媒体档案，存在录音质量参差、对齐边界误差、说话人编号混乱与社会语言学元数据缺失，直接建模会违反回归独立性假设并稀释可解释方差。

**核心思路与方法架构：** 本文思路是以系统的人工清洗与标注增补弥补档案缺陷，再用嵌套回归的解释方差增量量化每步收益。葡萄牙语侧先经强制对齐得到以 10 ms 为帧的离散时长，再以剔除静音、犹豫与目标序列后的每秒音素数估计发音速率，相除并取对数得到连续时长；第二作者逐文件听辨并重做听觉说话人切分，将 201 个通用编号扩展为噪声集 3,658 个与干净集 2,422 个编号，并半自动标注重音与词首性。法语侧将 1,802 个可疑编号过滤为 391 位可验证公众人物，增补职业、年龄、词性、语体与右接音信息，全部模型保留说话人与词的随机截距，用混合效应回归拟合并分解条件、边际与半偏 R2，全流程为离线批处理。

**关键实验与核心代价：** 在葡萄牙语 /ia/ 时长数据集上以条件 R2（原文 conditional R2）为指标，加入说话人随机截距的 Model 3 的 41.8% 高于缺少该截距的 Model 2 的 24.5%，同期边际 R2（原文 marginal R2）从 16.6% 变为 16.2% 基本不变，说明增益来自随机效应结构而非固定效应。在同一数据集上以边际 R2 为指标，手工校正边界后的 Model 5 取得最高条件与边际 R2，其中重音距离半偏 R2 为 27.5%，词与说话人随机截距合计解释 25.0% 方差。在法语词尾 /r/ 数据集上以固定效应解释方差为指标，加入词性的 Model B 的 29% 高于仅含右接音与语体的 Model A 的 22%，条件 R2 升至 47%，而后续加入职业与年龄的边际 R2 增幅分别仅 1.8% 与不足 1%，最终以 48.3% 条件 R2 取得最高总体拟合。代价上，葡萄牙语侧听辨标出 1,406 个含背景噪声文件、1,138 个含背景音乐文件与 565 个质量不佳文件并额外剔除 43 个 token，最终保留 6,785 个 token 分布于 1,170 个词中；法语侧从 26,805 个 token 与 1,802 个编号过滤至 14,167 个 token 与 391 位说话人，干净 token 中人工与自动边界差小于 15 ms 者占 79% 而大于 30 ms 者不足 5%。

**适用边界与深读导览：** 上述结论仅在对齐器训练数据与语料噪声分布相近且任务依赖时长或变体标签时成立，不可外推至共振峰与基频测量或训练失配场景，档案规模大也不自动带来多样性，两库约三分之二说话人为男性且多为记者与政客等白领职业。手工清洗与元数据核对仍耗时耗力，欲深究语速归一定义、混合效应结构与增量 R2 明细可查阅下方方法与实验章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：葡萄牙语加说话人随机截距使条件R2从24.5%跃升至41.8%而边际R2基本不变，法语加词性使边际R2从22%升至29%且条件R2达47%，嵌套增量可核对。

- 核心优势：葡萄牙语逐文件听辨标注1406噪声等文件并手工校正边界，法语300个删除token抽查98%正确且Kappa为0.832，残差假设经目视确认。

- 核心优势：保留Model4去噪负结果与性别剔除负结果并报告95%置信区间与AIC最优，人工边界Model5取得最高拟合且重音半偏R2达27.5%。

- 主要短板：葡萄牙语3658个听觉编号承认高估真实人数并引入主观性，法语过滤至391位公众人物加剧精英偏置且两库约三分之二为男性，白领集中限制外推。

- 主要短板：Model5与Model4总体R2仅称最高或与Model3非常相近而未给出具体数值，职业18分类与年龄二分阈值较粗，部分增量可核对性受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 32. [从野外视频中挖掘自然语码切换语音](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-456-260dbbf674/)

> 英文题目：*[CS\-YODAS: A Mined Dataset of In\-the\-Wild Code\-Switched Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-456-260dbbf674/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语言识别](/audio-research-portal/papers/?concept=task.language-identification)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.3/10 | 技术严谨 6.1/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.456/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.456.pdf)

👥 **作者与机构**

- Brian Yan：机构信息未能从会议 PDF 纯文本可靠映射
- Qingzheng Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Matthew Wiesner：机构信息未能从会议 PDF 纯文本可靠映射
- Anuj Diwan：机构信息未能从会议 PDF 纯文本可靠映射
- Olga Iakovenko：机构信息未能从会议 PDF 纯文本可靠映射
- Alex Polok：机构信息未能从会议 PDF 纯文本可靠映射
- Injy Hamed：机构信息未能从会议 PDF 纯文本可靠映射
- Shuichiro Shimizu：机构信息未能从会议 PDF 纯文本可靠映射
- Iris Emerman：机构信息未能从会议 PDF 纯文本可靠映射
- Thomas Hain：机构信息未能从会议 PDF 纯文本可靠映射
- David R\. Mortensen：机构信息未能从会议 PDF 纯文本可靠映射
- Peter Viechnicki：机构信息未能从会议 PDF 纯文本可靠映射
- Shinji Watanabe：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 现有大规模多语言语音资源多按单句单语言组织，挖掘流程倾向剔除混合语言内容，导致语码转换即单话语或单会话内语言交替在训练语料中系统性缺席。本文处理对象是从 YouTube 挖掘的野外自发语码转换语音，输入为带自动转写的语音片段，期望输出为经校验的句内转换目标片段及其上下文音频。已有语码转换语料多规模小、领域窄或依赖诱发朗读，合成方法难以复现真实对话的韵律与社会语言学特征，而现成语言识别工具在噪声转写、专有名词与同源词干扰下误报率高，难以直接在网页规模语料中高精度发现真实转换。

**核心思路与方法架构：** 与直接用词级语言识别筛选候选的做法相比，本文增量在于以多语言大语言模型做文本初筛，再用同矩阵语言人工反馈做上下文示例来校准大语言模型复判，仅保留通过 5 问过滤的片段。单条样本沿链路流动时，先将 YODAS 的一行转写送入 Qwen3-14B 模型，模型输出主语言即矩阵语言与全部出现语言，若检出 2 种及以上语言则进入候选集 mine_iter0，再对候选转写复用人工标注的 100 条同矩阵语言示例做上下文学习复答 5 问，仅当 Q1 至 Q4 为 Yes 且 Q5 为 No 时保留为 mine_iter1，随后向目标片段两侧各扩展 15 秒并合并 30 秒内相邻目标，得到上下文块。初筛用 3 条示例，复判用 100 条同语言示例，原文称前者意在保证吞吐，后者意在保证精度，该分工直接针对转写错误、专有名词与同源词三类干扰。

**关键实验与核心代价：** 在人工校验的 700 条 mine_iter0 候选上精度为 18.0%，经人工参与验证后 120 条 mine_iter1 的精度为 70.0%，高于前者，召回率为 49.1%。上下文音频共 312.7 小时，约 313 小时，其中句内转换片段为 37.3 小时，占比为 11.9%。口语语言识别基线在 FLEURS 测试上，w/o CS-YODAS 配置准确率为 97.4%，w/ CS-YODAS 配置准确率为 96.3%，略低于前者，而在 CS-FLEURS READ 的 fra-eng 子集上从 0% 变为 51.1%，高于前者，在 hin-eng 子集上表内为从 0% 变为 19.3%，高于前者，cmn-eng 子集从 0% 变为 0.3%。主要代价是召回率不足一半，且自然转换训练数据少于约 5 小时时对应识别准确率仍为 0，需要跨过该时长门槛才开始上升。正文一处将 hin-eng 写为 19.9%，与表内 19.3% 存在字面出入，原文未解释。

**适用边界与深读导览：** 结论成立依赖于转写基本正确、矩阵语言限定在阿拉伯语、汉语普通话、捷克语、法语、印地语、日语与俄语 7 种且嵌入语言以英语为主占 85.6% 的分布，不覆盖低精度语种与正式机构域中的稀疏转换。论文明确承认来源偏向公开播客式内容、未逐条人工核验及双语标注者瓶颈，深究两阶段提示词、按语种拆分的混淆矩阵与按领域计算的转换似然比可查阅下文方法概述和架构、实验结果与局限与问题对应段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：在公开FLEURS与CS-FLEURS上设w/o与w/直接对照，自然朗读fra-eng从0%提升至51.1%验证真实数据必要性。

- 核心优势：以Qwen3-14B初筛加同矩阵语言100条人工反馈复判的两阶段挖掘流程，将候选精度从18.0%提升至70.0%。

- 核心优势：构建约313小时野外自发语码转换语音覆盖7种矩阵语言并保留15秒上下文，填补自然资源空白。

- 主要短板：正文hin-eng写19.9%与表内19.3%矛盾，表3合计665条与所述700条及2.5节1400条口径不明，原文未解释。

- 主要短板：验证精度仅70.0%残留约三成噪声且召回率49.1%，日语精确率40.0%与俄语召回率6.7%显示跨语言不稳定。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/datasets/byan/cs-yodas> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 33. [数据规模之外：多语言识别中子词利用与声学饱和的限度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-457-f728c5dc19/)

> 英文题目：*[The Limits of Data Scaling: Sub\-token Utilization and Acoustic Saturation in Multilingual ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-457-f728c5dc19/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.6/10 | 技术严谨 7.2/10 | 实验充分 6.3/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.457/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.457.pdf)

👥 **作者与机构**

- Siyu Liang：Department of Linguistics, University of Washington, Seattle, WA, USA
- Nicolas Ballier：ALTAE, Université Paris Cité, F\-75013 Paris, France
- Gina\-Anne Levow：Department of Linguistics, University of Washington, Seattle, WA, USA
- Richard Wright：Department of Linguistics, University of Washington, Seattle, WA, USA

📌 **核心摘要**

**问题与瓶颈：** 多语言自动语音识别需把连续语音转写为文字，本文追问推理中实际激活了多少学得子词元，以及预训练时长不均是否改变利用方式。输入为重采样至 16 kHz 的朗读语音，输出为共享字节对编码词表的子词元序列。主流评估只看词错率（Word Error Rate， WER）与字符错误率（Character Error Rate， CER）等输出误差，无法刻画解码候选空间随音频增长的展开过程，因而缺少语料完备性的可操作判据。

**核心思路与方法架构：** 核心洞察是把语料充分性看作模型假设空间的覆盖程度而非固定时长，用累积发现曲线直接度量激活是否饱和。沿同一份朗读语音的表征流，方法先将音频重采样至 16 kHz 并按 10 分钟步长从 10 分钟累积至 120 分钟，使长窗口严格包含短窗口以保证发现数单调可比。接着冻结 Whisper large-v2 全部权重与约 50k 共享字节对编码词表，仅在离线推理中以波束宽度 5、温度 0.2 记录每步 Top-K 中 K 为 50 的候选子词元并去重计数，得到发现数随时间的增长轨迹后以指数模型拟合渐近线与达到 90% 的声学饱和时间。最后在固定时长处对比 Zipf 与 Zipf-Mandelbrot 拟合以刻画频率集中度，并以频率加权平均长度对照训练时长对数，在拉丁文字子集内控制正字法效应，全程不更新参数从而直击只看误差无法刻画候选空间展开的根因。

**关键实验与核心代价：** 在以冻结 Whisper large-v2 对 Common Voice 17.0 共 65 种语言的 10 分钟子集解码的评测设置下，以 CER 为指标，纳入主分析的 49 种语言 CER 低于 30%，被剔除的 16 种语言 CER 高于 30%，前者低于后者并以 30% 为界。剔除主因是文字失配与语种混淆，如以拉丁文字输出阿姆哈拉语或将老挝语识别为泰语。纳入语言在 120 分钟累积音频下发现量与训练时长弱相关且不显著，频率集中度斜率与训练规模无关，总体 r = -0.07，p = 0.63，拉丁文字内 r = 0.15，p = 0.44。饱和呈现一致指数收敛，中日韩组中位 T90 为 155.0 分钟，泰语为 156.0 分钟，阿拉伯语组为 142.5 分钟，显示正字法粒度影响激活动态。幂律拟合平均指数为 1.71，陡于自然文本典型值 1.0 左右，Zipf-Mandelbrot 模型以 β 在 6 至 20 之间拟合更优，拉丁文字约 1.54 平于中日韩约 2.1 与西里尔约 2.0，天城文与阿拉伯文字约 1.9，平均长度与训练时长弱正相关 r = 0.21。代价侧为冻结推理的诊断分析，无训练开销，120 分钟后新增发现极少，继续延长时间收益有限。

**适用边界与深读导览：** 结论成立前提为冻结的 Whisper large-v2、共享字节对编码词表、Common Voice 朗读语音与 CER 低于 30% 且排除英语的 49 种语言集合，未覆盖自发会话与语码转换，也未系统建立饱和指标与转写误差的预测关系。单模型与单一分词策略限制向其他架构与字符级或音素级切分的直接推广，小样本文字组如泰语单语与中日韩双语的中位比较需谨慎解读。深读可沿下方方法章节看累积窗口与候选记录口径，沿实验章节看分文字饱和曲线与分布拟合细节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结Whisper large-v2全部权重并按10分钟步长构造严格包含的10至120分钟累积窗口，以束宽5温度0.2记录每步Top-50候选去重计数，保证发现数单调可比。

- 核心优势：在Common Voice 17.0共65种语言中筛选49种纳入主分析，给出发现量与训练时长总体不显著相关及指数饱和拟合极高优度的完整相关与回归显著性检验。

- 核心优势：在拉丁文字29种子集内控制正字法效应，分离出频率加权平均长度与训练时长的显著正相关并同时保留总体不显著的对照结果。

- 主要短板：结果部分幂律指数均值1.71与讨论部分1.69存在字面出入，拉丁平均长度相关r=0.44与讨论r=0.21口径未明确区分，且方法指数公式排版断裂。

- 主要短板：仅基于冻结Whisper large-v2与Common Voice朗读语音，未跨架构跨数据集验证，且Hangul与Thai各仅1种语言、CJ仅2种语言导致中位稳定性有限。

- 主要短板：训练小时来源与语言映射未披露，附录语言统计尚未提供且训练硬件时长缺失，独立核对与完整复现受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 34. [Loquacious 数据集的补充资源与多结构识别基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-462-c284e1e0f9/)

> 英文题目：*[Supplementary Resources and Analysis for Automatic Speech Recognition Systems Trained on the Loquacious Dataset](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-462-c284e1e0f9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 5.5/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.462/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.462.pdf)

👥 **作者与机构**

- Nick Rossenbach：RWTH Aachen University
- Robin Schmitt：RWTH Aachen University
- Tina Raissi：RWTH Aachen University
- Simon Berger：RWTH Aachen University
- Larissa Kleppel：RWTH Aachen University
- Ralf Schlüter：RWTH Aachen University

📌 **核心摘要**

**问题与瓶颈：** Loquacious 数据集希望替代 LibriSpeech 与 TED-Lium 等英语自动语音识别（automatic speech recognition，ASR）基准，提供 250 小时、2.5k 小时与 25k 小时三档训练划分与按数据源划分的开发集和测试集，覆盖朗读与自发语音并统一文本规范与开放许可。但原发布仅提供训练与测试音频文本，缺少固定词表、发音词典、字素到音素转换（grapheme-to-phoneme，G2P）模型与计数语言模型（language model，LM），使需要词典约束解码与词级 LM 融合的连接主义时间分类（connectionist temporal classification，CTC）、循环神经网络换能器（recurrent neural network transducer，RNN-T）与混合系统无法直接比较，也难以研究音素对齐与领域失配下的约束作用。

**核心思路与方法架构：** 与原 Loquacious 仅报告无增强注意力编码器解码器（attention encoder-decoder，AED）与 CTC 联合结果相比，本文增量在于补齐可复用的词汇与解码资源并横向比较多种架构与标签拓扑。沿单条样本看，输入为 80 维对数梅尔频谱，窗长 25 ms 与帧移 10 ms，经 SpecAugment 与变速扰动增强后由两层卷积下采样 4 倍或 6 倍送入 12 层 Conformer 编码器，隐层 512 维，再按分支输出字节对编码（byte-pair encoding，BPE）或音素序列并附加词尾标记，解码经前缀树词典约束并融合剪枝 4 元 LM，LM 与标签先验权重在开发集固定随机子集上调优。词表取 CMU 发音词典与全量大训练集 4 次以上高频词并集共 216k 词，发音词典保留去重音的 CMU 发音并用 5 阶 Sequitur G2P 为词表外词生成两种候选，按 60% 或 80% 后验阈值保留第二发音，形成 223k 条无变体与 280k 条含变体两版词典与 KenLM 3 元和 4 元剪枝、未剪枝及混入 LibriSpeech 文本的 ARPA 模型。所有系统均在子集上训练，因子混合模型明确从零训练而无需高斯混合隐马尔可夫模型对齐与决策树聚类，原文未说明流式因果约束。

**关键实验与核心代价：** 在 train.small 的 Loquacious 开发集上，BPE CTC 开放词表贪心解码词错误率（word error rate，WER）为 17.2%，改为闭合词表无 LM 搜索降至 16.2%，再加剪枝 4 元 LM 进一步降至 12.6%，均低于开放基线。在 train.medium 上对应三者为 10.6%、10.0% 与 8.4%，同样低于开放基线。音素与 BPE 对比中，train.small 上 CTC 音素为 12.3%，低于 BPE 的 12.6%，而 train.medium 上音素为 8.8%，高于 BPE 的 8.4%，差距有限。增强消融显示 train.small 上 CTC 加 LM 无增强为 19.1% 开发集与 20.6% 测试集，同时使用两种增强后为 12.6% 与 13.8%，AED 也从原发布的 22.3% 与 23.8% 降至 14.7% 与 16.0%，代价是混入 LibriSpeech 文本的 6 GB 大 LM 相对 300 MB 3 元模型在除 LibriSpeech 外无实质增益，且 RNN-T 在 Yodas 上加 LM 后从 12.6% 升至 14.0%，出现退化。

**适用边界与深读导览：** 结论仅在 250 小时与 2.5k 小时英语子集、75M 至 101M 参数 Conformer 系统与 WER 指标下成立，未覆盖 25k 小时大子集、更大模型与字符标签，训练配方亦未完整公开。数据中存在转写与音频错配、句首人名残留与 Yodas 重复幻觉，限制了错误分析的外推，本文为 ASR 研究仅以 WER 评估，不涉及语音质量主观听测。欲深究词表构建、发音变体阈值与分测试集删除插入模式，可查阅下方方法概述、实验结果与细节详述对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：216k词表、223k无变体与280k含变体词典及Sequitur G2P与多规模KenLM已作为官方发布开放并提供构建脚本。

- 核心优势：在两档数据六个公开测试集上完成CTC与换能器开放闭合加LM直接对比并保留Yodas退化负结果。

- 主要短板：明确排除25k小时大子集且模型仅80M至100M，BPE CTC在Yodas上随数据增加退化暂无解释。

- 主要短板：未能完整公开所有训练配方与硬件时长及优化器超参细节，限制独立复现。

- 主要短板：训练文本存在音文错配与句首人名残留及空语音非空转写，数据治理仅人工抽查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 35. [统一特征空间预测支撑法语文本与语音编码器](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-799-9545a0a6d2/)

> 英文题目：*[Pantagruel: Unified Self\-Supervised Encoders for French Text and Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-799-9545a0a6d2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：模型报告

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.799/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.799.pdf)

👥 **作者与机构**

- Phuong\-Hang Le：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Valentin Pelloin：INA &#40;Institut National de l’Audiovisuel&#41;, 4 Avenue de l’Europe, 94366 Bry\-sur\-Marne, France
- Arnault Chatelain：CREST &#40;École Polytechnique, ENSAE, CNRS&#41;, 5 avenue Le Chatelier, 91120 Palaiseau, France
- Maryem Bouziane：Avignon Université, LIA, France
- Mohammed Ghennai：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Qianwen Guan：LLF &#40;Université Paris Cité and CNRS&#41;, UFRL Olympe de Gouges
- Kirill Milintsevich：INA &#40;Institut National de l’Audiovisuel&#41;, 4 Avenue de l’Europe, 94366 Bry\-sur\-Marne, France
- Salima Mdhaffar：Avignon Université, LIA, France
- Aidan Mannion：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Nils Defauw：Univ\. Grenoble Alpes, EFELIA\-MIAI, IUT2 Grenoble, LIG, 38000 Grenoble, France
- Shuyue Gu：LLF &#40;Université Paris Cité and CNRS&#41;, UFRL Olympe de Gouges
- Alexandre Daniel Audibert：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Marco Dinarelli：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Yannick Estève：Avignon Université, LIA, France
- Lorraine Goeuriot：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Steffen Lalande：INA &#40;Institut National de l’Audiovisuel&#41;, 4 Avenue de l’Europe, 94366 Bry\-sur\-Marne, France
- Nicolas Hervé：INA &#40;Institut National de l’Audiovisuel&#41;, 4 Avenue de l’Europe, 94366 Bry\-sur\-Marne, France
- Maximin Coavoux：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- François Portet：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Étienne Ollion：CREST &#40;École Polytechnique, ENSAE, CNRS&#41;, 5 avenue Le Chatelier, 91120 Palaiseau, France
- Marie Candito：LLF &#40;Université Paris Cité and CNRS&#41;, UFRL Olympe de Gouges
- Maxime Peyrard：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Solange Rossato：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Benjamin Lecouteux：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Aurélie Nardy：Univ\. Grenoble Alpes, Lidilem, 38000 Grenoble, France
- Gilles Sérasset：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Vincent Segonne：Université Bretagne Sud, CNRS, IRISA, France
- Solène Evain：IRIT, Université de Toulouse, CNRS, Toulouse INP, UT3, Toulouse, France
- Diandra Fabre：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Didier Schwab：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France

📌 **核心摘要**

**问题与瓶颈：** 法语自监督编码器需要把不同输入映射为可微调的上下文表示，文本输入为最长 512 词元的词元序列，语音输入为连续波形经卷积预网络得到的约每 20 ms 一帧的特征序列，下游覆盖分类、问答、依存句法、语音识别（automatic speech recognition，ASR）与口语理解等任务。已有路线多依赖面向离散符号的重建目标，文本侧以掩码语言建模为主，语音侧以对比学习或离散单元预测为主，难以充分利用连续信号的结构规律，也难以用同一框架处理两种模态。面向嵌入预测的方法在视觉与音频上有效，但在文本上探索不足，离散稀疏的词元使纯特征预测难以捕捉细粒度句法与语义，这是本文要解决的表示目标与模态统一问题。

**核心思路与方法架构：** 与最接近的 data2vec 2.0 基线相比，本文保留教师与学生联合嵌入预测架构，增量在于文本侧引入特征预测与掩码语言建模的混合损失并采用线性衰减权重。以一条样本为例，教师编码器读取完整特征序列并平均顶部多层得到目标，学生编码器仅读取随机保留的可见部分，轻量卷积解码器在掩码位置同时预测教师潜表示与被掩码词元，损失为 \(L_{text} = L_{L2} + \lambda L_{mlm}\)，其中 \(\lambda\) 从 20.0 经 \(N_{\lambda}\) 步线性衰减至 1.0 或 2.0 后固定，语音分支则使用纯 \(L_{speech} = L_{L2}\)。教师参数以指数移动平均更新，预训练后仅保留嵌入层与学生编码器用于微调，解码器丢弃，两种模态分别预训练，未做对齐或联合多模态优化，从而回应离散重建与模态割裂的根因。

**关键实验与核心代价：** 语音到文本翻译的双语评估替补（bilingual evaluation understudy，BLEU，↑）上 Pantagruel-B-1k 三方向为 17.5±0.4、19.0±0.4 和 16.8±0.3，均高于同数据 LeBenchmark-w2v-B-1k 的 14.0±0.5、13.2±0.4 和 8.60±0.3。语音情感 AlloSat 一致性相关系数（concordance correlation coefficient，CCC，↑）上 Pantagruel-B-1k 为 0.84±0.02，高于 LeBenchmark-w2v-L-14k 的 0.49±0.01。文本临床句对相似度 CLISTER 上 Spearman 相关系数（ρ，↑）Pantagruel-B-Osc-MLM 为 84.1±0.0，低于 CamemBERT-B-Osc 的 87.6±0.0。代价侧 CommonVoice 开发集上词错率（word error rate，WER，↓）基础架构从 1K 小时的 8.92 降至 14K 小时的 8.46，大架构从 14K 小时的 6.95 变为 114K 小时的 7.07，出现轻微下降。本文均为自动指标，未报告人工主观平均意见分听测。

**适用边界与深读导览：** 结论成立前提为法语朗读、广播、电话与儿童会话等已评测条件，联合多模态训练、大容量文本模型、其他语言及未覆盖噪声场景的结论尚未验证，INA 数据增强鲁棒性的同时在干净朗读数据上可能带来损失。欲深究掩码预测目标、指数移动平均与混合损失权重含义可查阅预训练超参数部分，欲核对分词器消融、数据量消融与跨任务细分可查阅消融与基准结果部分。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：同数据基础版在三个翻译方向BLEU与AlloSat CCC上大幅超越同规模与大容量LeBenchmark基线且报告均值标准差。

- 核心优势：在XNLI与CommonVoice上完成分词器与1K至114K数据量受控消融并报告均值方差，界定增益来源与非单调边界。

- 核心优势：保留教师学生EMA与顶部多层平均目标，给出文本混合损失衰减权重与多掩码共享的完整超参数设计。

- 主要短板：原文语音表存在错列缺值需按列定义复位，部分文本表格同样列对齐混乱需按指标量级辨认。

- 主要短板：论文未提及代码链接且INA-100k标注私有许可无公开下载方式，大规模结果难以独立复核。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/PantagrueLLM> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 36. [从广播档案到可检索语料 海地克里奥尔语大规模口语库的构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-241-244f803040/)

> 英文题目：*[Radio Haiti\-Inter: A Large\-Scale Annotated Corpus of Spoken Haitian Creole](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-241-244f803040/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.1/10 | 技术严谨 7.1/10 | 实验充分 5.7/10 | 清晰度 6.5/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.241/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.241.pdf)

👥 **作者与机构**

- William N\. Havard：LLL, Université d’Orléans, CNRS, F\-45000 Orléans, France；LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F\-38000 Grenoble, France
- Rayan Ziane：LLL, Université d’Orléans, CNRS, F\-45000 Orléans, France
- Mélissa Menclé：LLL, Université d’Orléans, CNRS, F\-45000 Orléans, France
- Maximin Coavoux：LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F\-38000 Grenoble, France
- Benjamin Lecouteux：LIG, Université Grenoble Alpes, CNRS, Grenoble INP, F\-38000 Grenoble, France
- Emmanuel Schang：LLL, Université d’Orléans, CNRS, F\-45000 Orléans, France

📌 **核心摘要**

**问题与瓶颈：** 海地克里奥尔语 Kreyòl 约有 1200 万使用者，与法语同为海地官方语言，采用基于拉丁字母的表音正字法，名词数与定指以后置成分表达而动词不屈折，长期处于与法语的双层语言格局且可用的转写口语极度稀缺。计算层面该语言曾被列为第 0 类语言，意指技术资源极度匮乏，长期缺乏可比肩英语或法语的现代转写能力。已有克里奥尔口语资源多为约 20 小时的小集合或约 80 小时的电话与朗读混合语料，无法支撑音系、形态、句法、码转换与历时研究。直接套用法语工具会出现形态句法错配，而克里奥尔专用训练数据不足构成根本瓶颈，亟需大规模可检索且附可靠度指示的口语参考语料。

**核心思路与方法架构：** 与最接近的通用多语识别基线相比，本文实质增量是复用仅见过 Kreyòl 的专用 data2vec 识别模型对 Radio Haiti-Inter 档案做全量转写，并叠加熵置信度与口语适配词性标注形成可筛选工作流，识别模型本身不再重新训练。录音统一为 16 kHz 16 位单声道，先经语音活动检测 VAD 与说话人日志切分为平均约 3 秒的片段并去除非语音，再送入冻结的 data2vec 模型输出逐帧对数几率向量并经连接主义时间分类 CTC 解码得到字符序列，空格符界定词界但边界帧天然不可靠。随后在话语、词与字符三级上对帧熵取平均并归一化得到置信度，低置信区间对应音乐、歌唱、重叠与噪声等不可靠对齐，语言学家可据此筛选高可靠片段。转写文本再经基于 XLM-RoBERTa-large 的神经句法分析器做通用依存 UD 词性标注，该标注器先在圣经域树库训练再经 394 句口语样本适配微调，原文未说明流式或实时约束。

**关键实验与核心代价：** 在 Havard 等 2025 年报告的同一 Kreyòl 微调与测试集上，专用 data2vec 模型的词错率 WER（越低越好 ↓）为 33.7% 与字符错率 CER（越低越好 ↓）为 21.0%，均低于同集微调的最强可比基线 XLSR-2-300m-large 的 35.5% 与 21.5%，亦低于 MMS 系列高达 60% 与超过 30% 的误差。在 50 小时公开子集抽取的 155 条高置信话语上，人工修订后 WER 为 16% 与 CER 为 7%，分析样本 152 条平均每条修订耗时 44 秒且平均查看 1.7 次，总耗时 1 小时 52 分，未做人工主观听测亦未报告神经代理客观指标。句子级置信度与句平均字符错率呈负相关，Pearson r 为 -0.48、Spearman ρ 为 -0.57、Kendall τ 为 -0.42，分数对数几率 GLM 系数 β 为 -15.29，置信度增加 0.10 对应误差发生比约降低 78%。词性标注最终模型准确率为 88.7%，在 155 句真实口语验证上准确率为 82.5%，代价集中于专有名词 PROPN 与 X 类等低频类别及词界对齐不可靠，抽检中 149 段判为男性而仅 6 段判为女性。

**适用边界与深读导览：** 结论仅在高置信广播语料与 VAD 自动分句条件下成立，未覆盖低置信、音乐背景、非 Kreyòl 歌词、重叠严重与女性话语充足场景，单标注人且为马提尼克克里奥尔语母语者的设计亦限制了误差估计的外推。公开子集原始时长 59 小时 27 分、VAD 后 49 小时 15 分，按原训练、验证与测试划分抽取并提供 WAV、CSV、JSON 与 ELAN、Praat 可转换格式及说话人、年份与时长元数据，事件指称后缀 -aj/ay、-ad、-man、-ir、-ans 随年份的词元与类型频率演化用例展示了历时研究路径。欲深究熵置信度公式与词性适配细节可查阅下方方法概述和架构与实验结果中的对照表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：筛选3054个录音共1377小时并按原训练验证测试划分抽取约50小时公开子集防泄漏，为首个千小时级Kreyòl口语参考资源。

- 核心优势：专用data2vec以33.7%词错率低于同集XLSR的35.5%与MMS高达60%，且句子级置信度与字符错率强负相关并经GLM量化。

- 核心优势：提供话语词字符三级熵置信度与口语适配UD词性标注及多格式元数据，支撑可筛选高可靠片段的历时形态句法研究。

- 主要短板：仅单名马提尼克母语者复核全部标签且评估限最高置信155条，149比6性别失衡与非Kreyòl歌词缺代表限制外推。

- 主要短板：紧邻空格声学帧被强制对齐致词界对齐必然不可靠且话语切分完全依赖VAD未经人工控制，低频类别建模不足。

- 主要短板：全量1377小时未随文开放且未发现可验证官方HTTPS资源URL，仅50小时子集经Zenodo DOI开放，无独立代码仓库与新权重。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 37. [有声书数据能否训练出接近录音棚质量的中库尔德语语音合成并支撑语音翻译](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-48-32d3b5ad81/)

> 英文题目：*[Central Kurdish Text\-to\-Speech and Its Application in Speech\-to\-Text Translation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-48-32d3b5ad81/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 5.7/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.2/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.48/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.48.pdf)

👥 **作者与机构**

- Mohammad Mohammadamini：LIUM, Le Mans University
- Meysam Shamsi：LIUM, Le Mans University
- Marie Tahon：LIUM, Le Mans University

📌 **核心摘要**

**问题与瓶颈：** 中央库尔德语约由 800 万人使用，以改进阿拉伯文字书写，属于低资源语言，现有公开中央库尔德语语音合成（TTS, Text-to-Speech）数据与模型稀缺，前人 21 小时女性 Tacotron 2 数据与模型未公开，13 小时 35 分钟男性录音室 Gigant 数据此前未被系统评估建模，Meta MMS 虽支持该变体但缺详细评估与可公开合成数据及声音克隆流程。传统录音室朗读采集成本高且韵律单一，而可得网络数据多来自广播或非专业录音，存在信噪与转写不一致，单说话人数据更难以训练多说话人模型，语音到文本翻译（S2TT, Speech-to-Text Translation）又缺乏源语音与目标译文并行数据，制约低资源语音技术扩展。

**核心思路与方法架构：** 与直接训练多说话人模型或沿用英语开箱模型不同，本文保留多语 F5-TTS 基座的流匹配与扩散 Transformer 及 Vocos 声码器链路，仅对英语检查点做单说话人微调，并以统一归一化与字素到音素转换补齐缺失库尔德字符，三个数据集各训一个模型以复用有声书资源并支撑合成多样性。沿一条样本看，30 分钟有声书先经能量语音活动检测切为 1 秒至 15 秒片段，再由针对中央库尔德语微调的 Seamless 模型自动转写并经人工校对，文本经 Asosoft 归一化与 G2P 转换为基座词表兼容序列，与目标说话人提示音频及其转写共同输入 F5-TTS 生成梅尔频谱，再经 Vocos 合成 24 kHz 单声道波形，论文未说明分层冻结细节，整体为提示条件的整句合成，以提示实现声音克隆与韵律变化以直击数据稀缺与说话人单一根因。

**关键实验与核心代价：** 主观平均意见分（MOS, Mean Opinion Score, 越高越好 ↑）在 88 名参与者 3,101 条回答下，有声书女声合成 4.08 分高于录音室男声合成 4.06 分，而对应真实语音分别为 4.42 分与 4.40 分，预测平均意见分（MOSp, MOS predictor, 越高越好 ↑）均在 4.32 至 4.44 区间并与主观趋势基本一致，伪 bona-fide 概率（DF, deepfake bona-fide probability, 越高越好 ↑）与主观 MOS 的 Spearman 相关为 0.42。域内句上感知语音质量评估（PESQ, Perceptual Evaluation of Speech Quality, 越高越好 ↑）录音室系统为 4.00 高于有声书男声 2.41 与有声书女声 3.04，字符错误率（CER, Character Error Rate, 越低越好 ↓）三系统多为 0.01 至 0.08，但 studio-M 自然测试行为 0.09，原文称全类别低于 8%，存在字面算术出入，原文未解释。语音翻译上以 Fleurs 测试集同文训练测得上限，真实语音微调 Whisper v3 large 得双语评估（BLEU, Bilingual Evaluation Understudy, 越高越好 ↑）92.42 分，三模型随机提示合成得 79.95 分高于单录音室模型随机提示 76.87 分与单有声书男声 73.92 分，固定提示 76.89 分与随机提示 76.87 分基本持平，340k 条约 514 小时大规模合成使 Asosoft 从零样本 2.31 分升至 27.23 分、Fleurs 从 1.51 分升至 18.50 分。主要代价是有声书男声 PESQ 在训练后期轻微回落形成质量权衡，韵律多变与表达类别主观分最低且说话人嵌入显示训练音色残留。

**适用边界与深读导览：** 结论成立于朗读体中央库尔德语及近音位正字法条件，依赖高质量人工校对转写与提示克隆，未覆盖自发对话、强噪声广播、强情感韵律与多说话人并发场景，也未实测实时推理与部署成本，ND 许可亦限制衍生改作。韵律多变场景合成仍最具挑战，客观指标与主观感受存在背离，提示克隆的说话人多样性有限。欲深究归一化与 G2P 链路可查第 3 节模型与数据流程，多维度客观曲线与七类细分可查第 4 节图 1 与表 2、表 3，大规模合成配比与上限对照可查第 5 节表 4、表 5 与图 2、图 3。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：有声书女声合成MOS 4.08分略高于录音室4.06分，88名参与者3101条回答支撑已接近真实语音水平。

- 核心优势：三模型随机合成BLEU 79.95分优于任一单模型，且340k条约514小时大规模合成显著提升翻译效果。

- 核心优势：数据集与模型在Hugging Face公开并提供tts4all_eval评估包，为低资源社区提供可复用产物。

- 主要短板：正文称CER全类别低于8%却报告studio-M自然测试0.09，表4重复行且PESQ无需参考说法与常规矛盾。

- 主要短板：缺MMS等强外部基线对照，CER评估与转写用同源Seamless模型可能高估，MOS母语背景与听音环境未说明。

- 主要短板：未披露损失学习率批量优化器分层冻结与解码参数，停止轮次靠经验步数，关键复现配置缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://pypi.org/project/asosoft/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 38. [议会录音如何补足法罗语自然口语语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-490-bb4441cc6d/)

> 英文题目：*[FPSC: A Sustainable Pipeline for Building a Faroese Parliamentary Speech Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-490-bb4441cc6d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination) → [模型集成](/audio-research-portal/papers/?concept=method.model-ensemble)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 7.0/10 | 清晰度 5.4/10 | 影响力 5.7/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.490/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.490.pdf)

👥 **作者与机构**

- Dávid í Lág：机构信息未能从会议 PDF 纯文本可靠映射
- Barbara Scalvini：机构信息未能从会议 PDF 纯文本可靠映射
- Carlos Daniel Hernandez Mena：机构信息未能从会议 PDF 纯文本可靠映射
- Jon Gudnason：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 法罗语自动语音识别的输入是长时自然议会语音，期望输出是对应文本与说话人及语言学元数据。已有唯一的 Ravnursson 语料约含 100 小时朗读语音用于训练另加 4.5 小时用于验证和测试，缺乏自发变异、社会语言特征与自然韵律，且法罗语书面规范与日常口语存在双层语言差异，朗读模型难以泛化到真实对话。法罗议会 Løgtingið 自 2020 年 7 月至 2025 年 5 月累计 1 582 小时公开视频录音，覆盖 368 场会议、75 名说话人与 7 个方言区，但无官方逐字转写，无法直接用于监督训练。

**核心思路与方法架构：** 与此前仅在 100 小时朗读数据上微调单模型的做法相比，本文的增量是保留 Wav2Vec 2.0 与 Whisper 主干，新增 1 000 小时议会域内持续预训练与挪威语加冰岛语向法罗语的多语言迁移，并以四模型基于 ROVER 的加权共识替代单模型转写。以一条议会发言为例，先经振幅归一化与议会网站时间戳切分得到发言级 16 kHz 单声道片段，再并行送入两个 Wav2Vec 2.0 变体与两个 Whisper 变体生成四份带词级时间戳的候选转写，最后按词错率与字错率推导的权重投票得到共识文本与置信度。全流程为离线批处理，未验证流式或实时约束，冻结与更新边界论文中未说明。

**关键实验与核心代价：** 在 2 小时 10 分钟人工转写的 FO-Parl-Eval-2h10m 平衡子集上，词错率（word error rate, WER，越低越好 ↓）方面多语言 Whisper-NO/IS/FO 为 18.59，低于 Wav2Vec2-FO-CPT 的 26.77、Whisper-FO 的 32.56 与 Wav2Vec2-FO 的 34.07；字错率（character error rate, CER，越低越好 ↓）方面 Wav2Vec2-FO-CPT 为 10.44，低于 Whisper-NO/IS/FO 的 12.19、Wav2Vec2-FO 的 16.69 与 Whisper-FO 的 20.24。在 Ravnursson 测试集上，Whisper-NO/IS/FO 的 WER 为 3.84、CER 为 1.29，低于 Wav2Vec2-FO-CPT 的 WER 6.11、CER 1.75 等其余三组，也低于既往文献报告的 7.60%。多语言渐进微调使法罗语评测 WER 从 4.79 变为 4.07 再变为 3.84。ROVER 共识中 Wav2Vec2-FO-CPT 贡献 62.10% 获胜假设，平均置信度为 0.66，仅 7.1% 发言达到至少两模型完全一致。主要代价是弱监督残留噪声未被直接量化，共识文本准确率未经独立人工验证，且原文未披露训练、推理或部署成本实测。

**适用边界与深读导览：** 结论成立依赖于议会录音条件相对一致、说话人公开可归因、法罗语含大量斯堪的纳维亚借词的语境，不覆盖日常闲聊、儿童语音、强噪声与非母语者场景，且自动转写可能歪曲原意，不适合逐字或法律用途。人口构成与元数据抽取偏差仍可能放大欠代表方言的误差。欲深究加权公式与模型分工可查方法概述，欲核对主表数值、方言年龄性别细分与投票贡献可查实验结果，欲复现数据与超参缺口可查细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以1582小时89486条议会语音构建首个法罗语自然口语大规模语料，远超既往100小时朗读资源。

- 核心优势：多语言Whisper-NO/IS/FO在两评测集WER均为最低并将Ravnursson的WER从7.60%降至3.84%。

- 核心优势：经GitHub与Hugging Face开放语料转写元数据与多个模型检查点及2小时10分钟人工评测集。

- 主要短板：Table 6多组CER高于同行WER且性别计数74与75名总数不符，原文未解释清楚。

- 主要短板：ROVER共识文本未在独立人工转写上报告WER，无法确认融合优于最强单模型。

- 主要短板：学习率批量优化器硬件时长解码设置及对齐容差归一化规则等关键复现配置缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://github.com/davidilag/FPSC> — 链接可访问（HTTP 200）

- 论文所列链接：<https://www.logting.fo> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 39. [从词典音标到真实语音：WikIPA 多语言语音转国际音标基准解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-668-ff47d568ef/)

> 英文题目：*[WikIPA: Integrating WikiPron and Lingua Libre for Multilingual IPA Transcription](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-668-ff47d568ef/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.4/10 | 技术严谨 5.3/10 | 实验充分 6.9/10 | 清晰度 6.2/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.668/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.668.pdf)

👥 **作者与机构**

- Pierluigi Cassotti：University of Gothenburg
- Jacob Lee Suchardt：Leipzig University & ScaDS\.AI Dresden/Leipzig
- Domenico De Cristofaro：Free University of Bozen

📌 **核心摘要**

**问题与瓶颈：** 语音到国际音标转写要求把原始语音音频直接映射为国际音标符号序列，以保留实际发音的关节与声学实现，而传统自动语音识别依赖标准正字法。现有主流路线用字素到音素转换从拼写预测音位，通过发音词典学习拼写与发音的统计映射，再套用于 Common Voice 等语音数据自动生成 IPA 标注。该路线存在根本失效因果：其预设标准书写系统与大规模词典，把数千种低资源或无文字语言排除在外；其准确性受字形音形对应透明度制约，在 Finnish 或 Turkish 中相对规则，在 English、French 或 Danish 中高度不规则；其输出为基于正字法的典型音位，无法刻画协同发音、条件变体与附加符号等细粒度实现。人工窄式标注时间成本极高，Tusom2021 约 200 小时人工仅得不足 1 小时音频，VoxAngeles 覆盖 95 种语言但总量约 1.5 小时，难以支撑机器学习，而 IpaPack++ 虽达 17,132 小时与 88 种语言，仍为自动标注的宽式转写，倾向标准变体而忽略社会语音变异。

**核心思路与方法架构：** 与最接近的自动标注基线相比，本文的实质增量是保留社区人工 IPA 转写并改用相同词形精确链接实现语音配对，同时保留宽式与窄式双粒度，不训练新声学模型，只做基准构建与系统评测。沿单条样本看，一条 Lingua Libre 众包录音平均为 1.15 秒，与 WikiPron 中相同词形的全部宽式与窄式转写及方言标注对齐，并附说话人居住地与语言熟练度等元数据，形成音频与 IPA 配对条目。建库时仅保留不少于 10 条样本的 78 种语言，按语言分层抽取 20% 为测试集，得到 231,755 条训练与 57,939 条测试，共 289,694 条。该链路为离线词级串行处理，无循环或反馈分支，方言与说话人关联在本次评测中被省略而留待后续，恰好绕开对书写系统的依赖，直接提供人工校对的符号监督。

**关键实验与核心代价：** 在测试集中每种语言不少于 50 条样本的 30 种语言子集上，用电话错误率 (Phone Error Rate, PER, 越低越好 ↓) 与语音特征错误率 (Phonetic Feature Error Rate, PFER, 越低越好 ↓) 对比 MultIPA、ZIPA 与 (Lo)WhIPA 家族，ZIPA 变体在宽式与窄式 PER 上低于对照，而窄式 PFER 出现反转。宽式转写中 MultIPA 与 LoWhIPA Large CV 的平均 PER 约为 56-57%，高于 ZIPA 家族；窄式转写中 ZIPA 变体平均 PER 约为 55%，低于 WhIPA Base 的 65-70% 约 10 个百分点，也低于 MultIPA 与 (Lo)WhIPA Large CV/Comb 约 2-4 个百分点；在窄式 PFER 上 ZIPA-T-SMALL 平均低于 15%，却高于 MultIPA 的 12.9% 与 LoWhIPA Large CV 的 13.0%，而 Base 变体超过 40%。本文为转写任务，未做平均意见分 (Mean Opinion Score, MOS) 类人工听感评测，也未用 UTMOS、DNSMOS 或 NISQA 等神经代理指标，仅用 PER 与 PFER 加 3 种语言宽式子集的人工四类抽查，微平均一致性 \(\kappa = 0.38\)，宏平均 \(\kappa = 0.51\)。主要代价是窄式敏感性，ZIPA 平均 \(\Delta\)PER 为 9.12-9.40，高于 MultIPA 与 WhIPA 的约 4-6，且小模型常优于大模型；原文未披露推理时延、实时因子 (Real-Time Factor, RTF) 或显存等部署成本。

**适用边界与深读导览：** 结论成立前提是词级朗读、平均 1.15 秒的干净短片段，且 WikiPron 转写未经与 Lingua Libre 具体发音对齐，Wiktionary 窄式仅反映编者给出的标准变体细节而非说话人实测，方言与说话人元数据未用于本次打分，ZIPA 在宽式 42 种中有 30 种、窄式 31 种中有 24 种为已见训练语言，而 MultIPA 仅 3 种宽式与 1 种窄式已见，因此优势部分来自训练覆盖而非纯泛化。未覆盖连续自发语音、重口音或病理语音等失效场景，也无部署成本实测，French 的平均 \(\Delta\)PER 为 37.82 而 Tamil 为 -6.92，显示粒度影响高度依赖语言。欲深究修订版 PER 与 PFER 定义可查第 4.2 节，热图与表 3 表 4 的宽窄差异可查第 4.3 节，德语、英语与意大利语的人工四类分布与一致性可查第 4.4 节与图 4。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以相同词形精确链接WikiPron人工转写与Lingua Libre录音，构建78种语言289,694条宽窄双粒度配对基准，规模远超人工窄式小库。

- 核心优势：在30种语言子集上统一对比MultIPA、ZIPA与(Lo)WhIPA多变体，给出PER/PFER均值趋势与窄减宽Δ分析并保留负结果。

- 核心优势：采用修订版PER与PanPhon24维特征PFER定义并辅以三语言盲测四类人工误差分析，指标定义明确可核对。

- 主要短板：WikiPron转写未经与Lingua Libre具体发音对齐，Wiktionary窄式仅为编者标准变体而非说话人实测，削弱窄式评测有效性。

- 主要短板：ZIPA宽式42种中30种已见而对照仅3种已见，优势部分来自训练覆盖而非纯泛化，且热图无格值、无置信区间与显著性检验。

- 主要短板：数据集与评测代码均称可获取却未给出具体链接且无可验证官方URL，音频预处理与随机种子等复现配置缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 40. [端到端语码切换识别的系统性综述与偏斜证据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-768-a5530fd7d8/)

> 英文题目：*[Code\-Switching in End\-to\-End Automatic Speech Recognition: A Systematic Literature Review](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-768-a5530fd7d8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review) → [系统综述](/audio-research-portal/papers/?concept=method.systematic-review)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **研究重点**：[语言技术资源覆盖与适用性](/audio-research-portal/papers/?concept=research_focus.language-resource-coverage)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.1/10 | 技术严谨 5.4/10 | 实验充分 6.4/10 | 清晰度 6.6/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 2.0/10

排名：前50% | 文档类型：综述

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.768/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.768.pdf)

👥 **作者与机构**

- Maha Tufail Agro：Mohamed bin Zayed University of Artificial Intelligence, UAE
- Atharva A\. Kulkarni：Mohamed bin Zayed University of Artificial Intelligence, UAE
- Karima Kadaoui：Mohamed bin Zayed University of Artificial Intelligence, UAE
- Zeerak Talat：University of Edinburgh, UK
- Hanan Aldarmaki：Mohamed bin Zayed University of Artificial Intelligence, UAE

📌 **核心摘要**

**问题与瓶颈：** 本文处理语码转换 (code-switching, CS) 条件下的端到端 (End-to-End, E2E) 自动语音识别 (Automatic Speech Recognition, ASR)，输入为会话中交替出现两种或多种语言的语音，输出为跨语言转写文本，涉及句间转换与句内转换，其中句内转换最难。研究区分矩阵语言与嵌入语言，前者提供结构，后者提供外来词或短语。现有主流路线在单语大数据上表现稳定，但面对语码转换时遭遇三重失效因果：可公开训练与评测的语码转换语音稀缺且集中于少数语言对，不同文字体系的分词与正字法差异使常规词错率难以公平计分，而跨语言声学相近目标与语言边界模糊又加剧了建模混淆。

**核心思路与方法架构：** 与最接近的已有综述仅覆盖 24 篇语码转换论文且多早于端到端主流阶段不同，本文的实质增量是限定端到端范围并对 2014 年至 2025 年 2 月 27 日检索到的全部符合标准的 127 篇论文做全量人工标注与趋势综合，保留综述定位而不提出新识别模型。本文沿单条文献追踪处理链路：以 (ASR | Speech recognition) 与 code-switch 相关检索式查询 Semantic Scholar 学术应用程序接口，初检 378 篇后过滤出同行评议端到端系统 127 篇，最早的端到端语码转换论文为 2018 年，再由 5 名标注者在统一会话中按问题设置与数据、模型设计、训练与评测设置、性能四维提取 18 个属性，最后按语言、数据集、建模选择与评测方法分别汇总。

**关键实验与核心代价：** 本文自身不训练识别模型，核心定量来自文献计量综合：在 127 篇中，普通话-英语 (Mandarin-English, zho-eng) 占约 55%，前 3 个语言对占约 76%，覆盖 35 个语言对与 38 个以上数据集。东南亚普通话-英语语料 (SEAME) 使用率约 24%，2019 年语码转换挑战集 (ASRU 2019) 使用率约 11%，原文称最大的 TALCS 仅用于约 4% 论文，约 77% 论文使用了可公开获取数据集。建模侧约 60% 论文引入单语数据，其中半数所用语码转换语音超 100 小时，逾三分之一包含多语组件，47% 采用编码器-解码器架构，约 17% 使用 Whisper 或 Wav2Vec 2.0 或 XLS-R 等预训练模型，约 45% 使用语言模型，约 30% 明确使用数据增强。分数据集汇总最优均为原文报告值且跨集不可直接比较：在 TALCS 上混合错率 (Mixed Error Rate, MER, 越低越好 ↓) 为 6.17，在 ASRU 上 MER 为 8.2，在 SEAME 上 MER 为 14.2，在 ASCEND 上 MER 为 17.86，在 MUCS 印地语-英语上词错率 (Word Error Rate, WER, 越低越好 ↓) 为 22.0，在 ArzEn 阿拉伯语-英语上 WER 为 32.1 且端到端并未超过混合卷积-时延神经网络基线。主要代价是资源与基准缺失：私有数据限制复现，无统一评测框架使早期正向发现很少在新数据集上被重复。

**适用边界与深读导览：** 结论仅在同行评议端到端语码转换语音识别、检索截止 2025 年 2 月 27 日、依赖作者可提取描述的范围内成立，不覆盖非端到端混合系统细节，不支持跨数据集最优排名，不保证结论可迁移到未覆盖方言与低资源语言对。日语-英语约占 5% 但无公开专用语码转换数据集而依赖合成与私有数据，阿拉伯语虽有 8 个数据集但方言覆盖仍不完整。欲深究语言与数据集清单可查长文第 3 节与表 3，欲深究单语与多语、文本单元与解码等机制差异可查第 4 节，欲深究增强、翻译、零样本与 MER、词元错率等指标定义可查第 5 节，欲查阅分数据集汇总与挑战讨论可查第 6 节与第 7 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：限定端到端范围对2014至2025年2月27日检索的127篇做全量人工标注，相对既有仅24篇综述形成明显增量。

- 核心优势：分数据集汇总原文最优并特意保留ArzEn非端到端更优负结果行，避免只呈现正向进展且明确跨集不可比。

- 核心优势：公开检索式、时间窗与四维18属性定义，覆盖35个语言对与38个以上数据集使分布可核对。

- 主要短板：仅依赖单一学术接口与英文检索式可能遗漏非英文或非索引工作，且每篇仅1人标注而无一致性统计。

- 主要短板：约23%数据集为私有或未指明，最优汇总表混合不同划分与指标定义因而不可比，公平控制不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 41. [日语大规模预训练如何支撑琉球语与阿伊努语低资源识别](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-112-dc75a99fc0/)

> 英文题目：*[Adapting Pretrained Models to Endangered Languages in Japan: A Comparative Study on Ryukyuan and Ainu Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-112-dc75a99fc0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.1/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 5.2/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.112/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.112.pdf)

👥 **作者与机构**

- Kohei Matsuura：NTT Human Informatics Laboratories；Kyoto University
- Takanori Ashihara：NTT Human Informatics Laboratories
- Tatsuya Kawahara：Kyoto University

📌 **核心摘要**

**问题与瓶颈：** 本文任务为濒危语言自动语音识别 (automatic speech recognition, ASR)，输入为琉球语首里方言与阿伊努语沙流方言的连续语音，输出为音节转写再映射为字符的文本。现存转写依赖精通目标语言的专家逐句听写，耗时且成本高，而目标配对数据仅 10 小时与 32 小时量级，难以直接训练实用模型。多语言大规模预训练虽能缓解数据稀缺，但其预训练语言与目标语言在谱系与音系上距离较远，跨语言迁移时对未见说话人与域外录音条件的泛化仍不可靠。琉球语与日语同属日本语系但互通困难，阿伊努语则允许闭音节并以人称标记屈折动词，与日语差异显著，统一建模需兼顾亲属语言知识与特有音素。

**核心思路与方法架构：** 与直接复用多语言 Whisper 与 XLS-R 的路线相比，本文增量在于以 90,251 小时日语弱监督数据单独预训练日语专用模型 JP-90k，保留 Conformer 编码器加 Transformer 解码器结构，再在目标语言上微调。沿单条 1 秒输入看，80 维对数梅尔滤波器组 (log-Mel filterbank) 特征以 25 ms 窗与 10 ms 移提取得到 100 帧 × 80 维表示，经 4 层卷积 4 倍下采样后送入 17 层编码器与 12 层解码器，模型维度为 512，含 12 个注意力头。XLS-R 分支则直接输入原始波形经可学习卷积提取特征，并以连接主义时间分类 (connectionist temporal classification, CTC) 损失微调，其余模型以交叉熵损失在 191 个琉球语音节与 488 个阿伊努语音节上建模，解码束宽为 4。JP-90k 参数量为 167M，小于 Whisper-S 的 244M 与 XLS-R 的 317M，远小于 Whisper-L 的 1.55B，论文未说明冻结层，推断为全参数微调，论文未说明流式或实时，按描述为整句解码，以亲属与接触语言的大规模数据对齐目标音系来应对小样本泛化。

**关键实验与核心代价：** 在琉球语词典内测 eval1 与未见说话人故事 eval2 上，以字符错误率 (character error rate, CER, 越低越好 ↓) 衡量，JP-90k 的 CER 为 4.1%，低于最强同量级基线 Whisper-S 的 4.4%；在 eval2 上 JP-90k 的 CER 为 9.2%，低于 Whisper-S 的 9.7%，同期 XLS-R 的 CER 为 5.1% 与 14.8%。在阿伊努语民俗故事 eval1 与演讲比赛域外 eval2 上，JP-90k 的 CER 为 7.3% 与 19.0%，分别低于 Whisper-S 的 7.7% 与 20.1%，同期 XLS-R 的 CER 为 10.4% 与 27.8%。数据量缩减显示 0.5 小时微调时 JP-90k 在琉球语 eval2 的 CER 为 10.8%，在阿伊努语 eval1 的 CER 为 17.8%，1 小时以内优势扩大并反超 Whisper-L，3 小时至 5 小时即接近 10 小时与 32 小时全量精度。本文无人工主观听测，仅用 CER 自动指标，未使用平均意见分等神经代理指标。

**适用边界与深读导览：** 结论成立前提为首里与沙流两种相对资源较多方言及给定录音与转写规范，3 小时至 5 小时稳定的判断不自动外推至资源更少的其他方言、非母语学习者以外的年龄性别分布与强噪声部署场景。语言特有半元音 /gw/ 与 /kw/ 在日语中不对立，JP-90k 在此类音素上弱于多语言模型，提示单一亲属语言预训练的边界。深究编码器解码器配置、微调超参与误差类型可查阅下方方法概述和架构、细节详述与实验结果对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：JP-90k以167M参数在四组评测上均低于同量级Whisper-S与XLS-R并逼近9倍参数Whisper-L，优势可核对且具效率价值。

- 核心优势：首次对琉球语开展ASR实证评估，填补该语言方向空白并给出可核对的识别基线。

- 核心优势：0.5小时微调仍保持领先且3-5小时即接近全量精度，低资源下泛化规律清晰并经数据缩减曲线验证。

- 主要短板：表4与表5及正文对琉球语JP-90k与Scratch的CER给出两套字面矛盾数值且原文未解释，影响结果核对。

- 主要短板：训练说话人仅2名与4名老年女性且无统计显著性检验与同数据先前工作对比，外部验证强度受限。

- 主要短板：全文未提及代码权重数据集与演示链接且无可验证官方资源URL，核心产物均未开放无法复用。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 42. [面向会话匈牙利语识别的双数据集：BEA\-Large 与 BEA\-Dialogue](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-121-de431f971c/)

> 英文题目：*[Toward Conversational Hungarian Speech Recognition: Introducing the BEA\-Large and BEA\-Dialogue Datasets](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-121-de431f971c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.3/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.121/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.121.pdf)

👥 **作者与机构**

- Máté Gedeon：Department of Telecommunications and Artificial Intelligence；SpeechTex Ltd\.
- Piroska Zsófia Barta：Department of Telecommunications and Artificial Intelligence；SpeechTex Ltd\.
- Peter Mihajlik：Department of Telecommunications and Artificial Intelligence；ELTE Research Centre for Linguistics, Hungary
- Tekla Etelka Graczi：ELTE Research Centre for Linguistics, Hungary
- Anna Kohári：ELTE Research Centre for Linguistics, Hungary
- Katalin Mády：ELTE Research Centre for Linguistics, Hungary

📌 **核心摘要**

**问题与瓶颈：** 输入为匈牙利语自然口语录音，输出为对应文字转写与对话轮次划分，评测覆盖朗读与重复句以及高度随意的自发独白与多人对话。匈牙利语形态丰富且已有 BEA-Base 规模有限，缺乏大规模自发与对话语料，难以支撑通用识别与对话识别研究。现有大规模多语言模型失效的根因在于口语中的犹豫、重复、非正式表达、快速轮换与语音重叠无法被朗读语料覆盖，而既有匈牙利语资源标注不一且获取受限，难以同时复用。

**核心思路与方法架构：** 与最接近的 BEA-Base 基线相比，增量在于保留原有开发与评测划分以保证可比，同时新增目标说话人训练语音并重构对话语料，而非提出新识别架构。BEA-Large 侧 train-114 含 69,176 段、555,322 词、3,310,493 字符、67.95 小时，新增 train-293 含 196,981 段、1,622,151 词、9,550,276 字符、177.4 小时，论文称 BEA-Large 共 255 小时、433 位说话人。新增部分补回年龄、性别、职业、模块与角色标签，角色区分为目标说话人 SPK、实验主持人 EXP 与讨论伙伴 DP，剔除 repeat 与 readsent 模块后与 train-114 对齐，约 99.6% 训练段短于 20 秒。BEA-Dialogue 侧源自 242 位未进入 BEA-Base 的说话人录音，共 85 小时，利用无话语重叠的静音区间切分候选点聚合成连贯单元再合并为目标 30 秒、平均约 26 秒的对话段，并按主持人 fem1、fem3 与 fem4 划分出在三角色上完全不相交的训练、开发与评测集。对话识别引入序列化输出训练，以 `<sc>` 显式标记说话人转换，评测增加跨排列最小化的 cpWER 与 cpCER 及说话人转换准确率 scAcc，分离基线直接采用预训练模型而不微调。

**关键实验与核心代价：** 在 BEA-Large 自发评测集 eval-spont 上，train-114 加 train-293 合并微调的 Fast Conformer 的词错误率（WER ↓）为 14.18%，低于零样本 whisper-large-v3 的 21.28%，其字符错误率（CER ↓）为 4.56%，低于 whisper-large-v3 的 9.31%。在重复句评测集 eval-repet 上，合并微调模型的 WER 为 4.80%，低于 whisper-large-v3 的 13.73%，其 CER 为 1.20%，低于 whisper-large-v3 的 2.83%，方向均为越低越好。在 BEA-Dialogue 开发集上，whisper-large-v2 的 WER 为 19.65%，低于 v3 的 21.19%，其 CER 为 9.84%，低于 v3 的 12.74%，微调模型开发集 WER 为 19.69%、CER 为 7.95%，评测集 WER 为 20.56%、CER 为 9.11%、scAcc 为 82.16%，开发集 scAcc 为 69.32%，表明对话场景仍具挑战且 CER 相对 WER 偏高。说话人分离错误率（DER ↓）开发集上 Sortformer 为 12.46%，低于 pyannote.audio 的 14.09%，评测集上分别为 15.11% 与 17.40%。主导收益来自合并两部分训练数据，仅用 train-293 在重复句上劣于 train-114，作者归因于与评测集的词汇重叠差异，而将训练限定为目标说话人话语时 WER 与 CER 回升，论文未给出该子集的具体数值。

**适用边界与深读导览：** 结论成立前提为匈牙利语 BEA 采集条件及说话人角色不相交划分，不覆盖其他语言、信道或强噪声部署条件，重叠处理、说话人转换检测与上下文建模仍列为未来工作。训练配置、硬件、解码与统计显著性在正文中缺失，复用时需注意主持人与讨论伙伴语音过表示的隐性偏差。需深究模块时长占比、年龄与段长分布、话语合并与角色无关划分逻辑可查方法概述和架构，需核对训练设置对照、对话专用指标与开发评测分离的 DER 区间可查实验结果，需复现超参与硬件缺口可查细节详述与局限。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：BEA-Large保留BEA-Base开发评测划分并新增293位目标说话人177.4小时训练语音，补回年龄性别职业模块角色标签，规模与元数据覆盖扎实可核对。

- 核心优势：BEA-Dialogue以无重叠静音切分聚合再合并为平均约26秒对话段，并按fem1/fem3/fem4实现SPK/EXP/DP三角色完全不相交划分，泄漏控制设计严密。

- 核心优势：合并训练在自发评测集WER14.18%显著低于零样本Whisper-large-v3的21.28%，对话与分离基线覆盖多种公开模型与cpWER/scAcc/DER协议，基线代表性充分。

- 主要短板：训练损失学习率批量优化器步数调度、硬件时长、解码设置与统计显著性在正文中缺失，导致复现步骤存在关键缺口。

- 主要短板：词汇重叠差异解释与目标说话人子集训练回升均未给出定量消融数值，仅为观察后推测，公平对照完整性不足。

- 主要短板：论文宣称发布BEA-Large与BEA-Dialogue及可复现基线，但正文未给出数据集获取链接与可验证官方URL，核心产物可达性不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 43. [Zila 濒危盖尔谷方言语音资源的构建与标准模型失效验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-262-3bd5249138/)

> 英文题目：*[Developing Zila: A Spoken Language Resource for the Endangered Slovenian Gail Valley Dialect](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-262-3bd5249138/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.262/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.262.pdf)

👥 **作者与机构**

- Andrej Zgank：机构信息未能从会议 PDF 纯文本可靠映射
- Gregor Donaj：机构信息未能从会议 PDF 纯文本可靠映射
- Urh Kolaric：机构信息未能从会议 PDF 纯文本可靠映射
- Usi Sereinig：机构信息未能从会议 PDF 纯文本可靠映射
- Tatjana Koren\-Zwitter：机构信息未能从会议 PDF 纯文本可靠映射
- Sanja Boto：机构信息未能从会议 PDF 纯文本可靠映射
- Sabina Zwitter\-Grilc：机构信息未能从会议 PDF 纯文本可靠映射
- Jasna Vidinic：机构信息未能从会议 PDF 纯文本可靠映射
- Darinka Verdonik：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 斯洛文尼亚语属南斯拉夫语支低资源语言，既有口语资源多覆盖标准语日常交流，而全语区有 51 种方言与次方言，方言语音在现有资源中基本缺位。Gail Valley 方言属 Carinthian 斯洛文尼亚方言群，核心区位于奥地利 Carinthia 南部 Feistritz an der Gail / Bistrica na Zilji 一带，是极西北边缘最古老且最濒危的变体之一，当地斯洛文尼亚少数民族仅占 5% 至 10%，保存完好的潜在发音人估计不足 1,000 人。任务输入为单通道语音波形，输出为文字转写，现有标准语自动语音识别难以处理鼻元音残留、辅音丛、词缀变体、双元音化、非重读 o 变 a 及大量德语借词带来的声学音系与词边界偏离，导致方言场景识别失效并加剧遗产流失。

**核心思路与方法架构：** 与沿用广播与议会标准语的 Artur 资源路线相比，实质增量是以社区协作重建濒危方言采集与转写链路，保留标准正字兼容的同时新增单层扩展正字规则逐词保留方言形态句法与音系特征。语音经 FTP 服务器按录制者、转写者与管理员分权汇交，优选 16 位整型脉冲编码调制（PCM）、单通道、16 kHz 采样率格式，人工试听检查整体音质与语音清晰度，低电平或强噪声文件剔除后进入 Transcriber 1.5.1 工具。以田野录音为例，语音按约 0.2 秒及以上停顿切分，避免过短或过长切分，超 1.5 秒长停顿与长段不可懂语音独立成段，每段绑定唯一说话人标识并区分重叠话音的首位与次位说话人，转写保留方言词形、犹豫、填充、假启动及笑声咳嗽等事件标记，两名语言学家合议统一表示并做技术合规复核，直击模拟磁带转制设备难寻、老录音信噪比低与老年发音人占比高的根因。

**关键实验与核心代价：** 在未对 Gail Valley 方言做任何训练或微调、仅用 Zila 测试子集做零样本测试的设置下，以同一套 WeNet 框架 Transformer 结构斯洛文尼亚语自动语音识别（ASR）系统在 Artur 测试集上的结果为最强可比基线，词错率（WER，越低越好 ↓）从 Artur 测试集的 5.75% 变为 Zila 方言测试集的 80.78%，Zila 方言测试集的 WER 高于 Artur 测试集的 WER。同一设置下字错率（CER，越低越好 ↓）从 Artur 测试集的 1.87% 变为 Zila 方言测试集的 42.10%，Zila 方言测试集的 CER 高于 Artur 测试集的 CER，误差分析指向重音音素被映射到宽声学类别及词边界差异。训练与测试子集声学分布基本一致，平均时长分别为 4.64 秒与 4.67 秒，均方根幅度均为 0.056，信噪比分别为 31.04 dB 与 30.82 dB，削波比分别为 0.017 与 0.015，28,922 个切分中最长为 22.84 秒，转写共 297,000 词与 27,200 个不同词，主导代价是人工逐词转写与高龄语音可变性，30 位 65 岁以上发音人中最年长 95 岁，平均口音保留评分为 2.91 分。

**适用边界与深读导览：** 结论成立前提限于核心村镇保存完好的双语老年发音人为主的 100 小时资源及标准语模型零样本直接测试，未覆盖青年发音人、Rosen Valley 过渡变体、意大利 Val Canale 分布及实时部署噪声与信道失配。测试子集为随机选取的 10% 约 2,893 条录音，未显式隔离说话人与录音会话。深究分段规则与资源构成可查阅下文方法概述和架构，声学平衡与识别退化细节可对照下文实验结果两表与细节详述的模型配置。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：针对保存完好潜在发音人不足1000人的极濒危Gail Valley方言建成100.5小时手动转写语料，填补51种方言资源空白。

- 核心优势：建立单层扩展正字逐词保留形态句法音系特征，配套FTP分权汇交、16kHz质检、0.2秒切分及双语言学家合议复核链路。

- 核心优势：以同一WeNet系统在Artur与Zila对照量化WER从5.75%到80.78%、CER从1.87%到42.10%的退化并核查训练测试声学平衡。

- 主要短板：测试子集约2893条录音随机选取未显式隔离说话人与录音会话，平衡性仅比较均值无分布与显著性检验，未来沿用存在泄漏风险。

- 主要短板：论文未提及代码与模型权重链接，训练超参解码配置与复现脚本均未说明，CLARIN.SI资源仅为未来开放承诺而无已确认公开产物。

🔗 **开源资源**

- 论文所列链接：<https://www.clarin.si/repository/xmlui/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 44. [商用语音识别种族偏差的社会语音学解释](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-376-e0dcd41d58/)

> 英文题目：*[A Sociophonetic Analysis of Racial Bias in Commercial ASR Systems Using the Pacific Northwest English Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-376-e0dcd41d58/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)
- **科学主题**：[社会语音学](/audio-research-portal/papers/?concept=scientific_topic.sociophonetics)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.3/10 | 技术严谨 7.1/10 | 实验充分 5.4/10 | 清晰度 5.6/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.376/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.376.pdf)

👥 **作者与机构**

- Michael Scott：Department of Linguistics, University of Washington
- Siyu Liang：Department of Linguistics, University of Washington
- Alicia Wassink：Department of Linguistics, University of Washington
- Gina\-Anne Levow：Department of Linguistics, University of Washington

📌 **核心摘要**

**问题与瓶颈：** 自动语音识别 (Automatic Speech Recognition， ASR) 系统以语音波形为输入、以正字法文本为输出，商用系统在主流美式英语上表现稳定，却对边缘社区说话人错误率显著偏高。既有大规模评测已报告非洲裔美国人组词错率约为 35%，而欧裔美国人组约为 19%，公平性风险随语音助手与自动字幕普及而放大。主流路线多在已合并低后元音的数据上训练声学模型，当面对保持低后对立与鼻音前分化等系统性方言变异时概率分布覆盖不足，导致音素判别失效而非单纯词汇或句法因素，本文以太平洋西北地区英语 (Pacific Northwest English， PNWE) 语料库词表任务为对象追问具体特征如何造成错误。

**核心思路与方法架构：** 核心洞察是把字面词错误还原为声学空间覆盖不足，只有将假设词映射回语音实现再与真实发音对齐才能定位偏误来源。方法链沿同一批样本的表征流展开，先将 16 位说话人约 4 小时词表任务语音导出为 16 kHz WAV 并送入 4 套冻结默认美式英语商用系统得到假设文本，不做自定义词表或说话人自适应以还原典型用户条件。接着用 nist sclite 对假设与参考作最优对齐计算词错率 (Word Error Rate， WER，越低越好 ↓)，得到与族裔分组的总体差异基线。然后以人工 Praat 文本网格宽式音标为真实实现、以地区词典 PNWEdict 查询假设词典式为启发式实现计算音素错误率 (Phonetic Error Rate， PER，越低越好 ↓)，聚焦 11 个社会语音学变量中实际高频实现的低后合并抵抗、辅音丛简化与鼻音前合并三者。最后以说话人为随机截距的线性混合效应模型检验族裔差异，并对 200 例错误作声谱听辨核验以区分系统性语音接近与随机词汇失败，评估为 2022 年快照且模型结构参数原文未披露，从而把方言变异转为可测量的声学分布失配。

**关键实验与核心代价：** 在 PNWE 词表子集 16 位说话人约 4 小时语音上，以欧裔美国人组为最强可比基线，非洲裔美国人组平均词错率 (Word Error Rate， WER ↓) 为 20%，高于欧裔美国人组的 15%，混合效应模型显示族裔差异高度显著，p < 0.001。分系统看同一 WER 列下 Apple 为 24% 高于 14%，Amazon 为 9% 高于 7%，Google 为 26% 高于 16%，IBM 为 21% 与 21% 持平，奇卡诺组均值 23% 与雅卡马组均值 21% 亦高于欧裔组 15%。特征层面仅低后合并抵抗、辅音丛简化与鼻音前合并可供分析，Apple 上非洲裔组低后合并抵抗交叠 6 例高于欧裔组 5 例、鼻音前合并交叠 4 例高于 1 例等模式跨系统复现，而其余变量在词表谨慎语体中多未实现，词尾塞音喉化仅 2 例分属 2 名说话人且无错误交叠。对 200 个错误作声学核验约 85% 显示与假设特征一致，余下约 15% 为误分类，原文提示个位数交叠计数应作探索性解读且未披露推理时延与成本。

**适用边界与深读导览：** 上述结论成立于 16 位说话人词表朗读、地区与录音条件受控、2022 年默认美式英语快照评估及小样本非均衡分组等前提下，未覆盖会话语体约 9 小时数据的更频繁变异、其他地区非裔英语变体、开源或方言适配系统以及性别年龄交叉分析。启发式音素错误率假设词选择反映语音混淆，而现代系统声学到正字法映射并不透明，加之单人声学核验与未校正多重比较，接近阈值的显著性宜视为探索性发现。欲深究 WER 与音素错误率公式定义、PNWEdict 映射与 sclite 对齐细节及分系统分特征计数，可查阅下文方法概述和架构、细节详述与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以16kHz统一送评与sclite最优对齐定义WER/PER三步映射及说话人随机截距混合模型，链路完整可核查。

- 核心优势：在四套商用系统上复现非裔组均值20%高于欧裔组15%且p<0.001，低后合并抵抗等交叠跨系统一致。

- 主要短板：仅16人且非裔组仅3人、欧裔组高龄集中且两对族裔诱发集不同，仅词表语体且仅3个变量可分析，单人核验无一致性且未校正多重比较。

- 主要短板：归一化错误率句中系统数与数值个数不一致且原文未解释，存在字面算术出入而不宜据此排名。

- 主要短板：全文未提及代码、模型权重、数据集、演示或复现材料链接，亦无可验证官方HTTPS资源URL。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 45. [南库尔德语语音识别的专用语料与基准](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-432-4572712187/)

> 英文题目：*[Southern Kurdish Speech Recognition Resources and Benchmarking](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-432-4572712187/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.2/10 | 技术严谨 7.4/10 | 实验充分 7.1/10 | 清晰度 6.6/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.432/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.432.pdf)

👥 **作者与机构**

- Mohammad Mohammadamini：LIUM, Le Mans University
- Marie Tahon：LIUM, Le Mans University

📌 **核心摘要**

**问题与瓶颈：** 南库尔德语是库尔德语宏语言中受威胁的变体，约 600 万人使用，主要分布于伊朗伊拉姆、克尔曼沙赫、哈马丹和库尔德斯坦诸省及伊拉克迪亚拉和瓦西特东部，巴格达费利库尔德人社区亦有分布。任务输入为单通道 24,000 Hz 朗读语音波形，输出为阿拉伯文字书写的南库尔德语文本，需处理音位与字形的非一一映射。现有中库尔德语系统难以直接沿用，根因在于音系、形态与词汇差异显著，例如字母 ح 和 ع 在借词中实际发为 /h/ 和 /ʔ/，部分方言存在 /ɣ/ 与 /q/ 以及暗音 /ɫ/ 与 /l/ 的交替，加之该变体未进入正规教育、读写经验少与媒体覆盖低，此前仅有 Hameed 等人小规模公开朗读数据，构成严重的低资源瓶颈。

**核心思路与方法架构：** 与最接近的此前小规模工作相比，本文增量在于以方言内生的大规模文本征集加专业校订加多方言无重叠评测重建数据流程，建模沿用现有 Whisper-turbo 与 wav2vec-bert2 微调而未改架构。沿单条样本看，单通道波形经人工校验后与校订转写配对，文本经 4 名母语编辑剔除中库尔德语与波斯语混入并统一为库尔德文书写，音频经 Telegram 机器人与网页工具两路众包采集并以可懂度、完整性、噪声主导与误读四类规则由 2 名母语者逐条过滤。训练集共 18,636 条录音含 15,273 条不同句子，覆盖 208 名说话人，总时长为 30 hours。评测分支将中库尔德语 Asosoft 测试集 100 句译写为南库尔德语并由不同方言区说话人录制且与训练说话人无重叠，识别分支分别微调编码器解码器结构的 Whisper-turbo 与在 143 种语言 450 万小时语音上预训练的 wav2vec-bert2 加字级连接时序分类目标，训练均取 500 条作验证、余量作训练并以 1e-5 起始学习率跑 10 轮，整体未涉及流式或实时约束。

**关键实验与核心代价：** 在 773 句共 86.74 分钟的南库尔德语评测基准上，字错率（CER，越低越好 ↓）与词错率（WER，越低越好 ↓）的对比显示 wav2vec-bert2-SDH 为 4.09% 与 24.26%，低于 Whisper-turbo-SDH 的 6.75% 与 34.43%，亦低于此前 Hameed 等人模型的 22.46% 与 82.20%，而在同一基准上测得的中库尔德语微调 Whisper-turbo-CKB 为 23.11% 与 84.23%，该 CKB 模型在其原生中库尔德语版本上则为 2.65% 与 13.40%，形成跨方言失效对照。分说话人 CER 从 3.02 到 6.49 相差 2 倍以上，论文称未观察到噪声或混响与该差异的明确关联。主导代价在于数据不均衡与覆盖局限，1 名说话人贡献 4,000 条，评测集仅含 2 名女性说话人，且训练与推理的硬件、显存与耗时成本均未披露。误差三分法指向书写形式不统一、发音与字符错配及方言多样性，其中标准化变体使小字符误差扩散为整词错误，从而推高 WER 相对 CER 的差距。

**适用边界与深读导览：** 结论仅在人工校验的朗读语音、覆盖的 Kermānshāhi、Kalhori、Malekshāhi、Garrusi 与 Kolyā’i 方言及整句条件下成立，未覆盖自发对话、Laki 争议变体、18 岁至 49 岁以外年龄与重噪声混响部署场景，且 CC BY-NC-ND 4.0 许可限制演绎再分发。正文提取中资源仅具名 Southern Kurdish ASR Corpus，未给出可核对链接。深究文本征集与校验规则可看下文方法概述和架构，跨方言对照与误差三分法的完整数值可看下文实验结果，超参训练配置缺口可看下文细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以400000词文本池经4名母语编辑校订与2名母语者四规则逐条过滤，构建18636条30小时训练语料，流程可核对且严格。

- 核心优势：在773句86.74分钟说话人无重叠多方言基准上wav2vec-bert2取得4.09% CER与24.26% WER，并以中库尔德语模型退化至84.23% WER形成跨方言对照。

- 主要短板：声称以CC BY-NC-ND 4.0公开语料与模型但仅具名而无可核对链接，且未发现可验证官方HTTPS资源URL。

- 主要短板：未报告统计显著性检验且表4仅6组示例无自动统计分布，评测仅2名女性说话人且缺声学稳健性量化。

- 主要短板：两分支仅披露1e-5学习率跑10轮与500条验证，缺优化器批量调度硬件与解码配置影响复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 46. [仅从文本预测显著度与边界强度：音节查询语义优于联合训练](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-437-99eb2fdf9d/)

> 英文题目：*[Automatic Prediction of Prominence and Boundary Strength from Text](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-437-99eb2fdf9d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.6/10 | 技术严谨 7.3/10 | 实验充分 6.1/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.437/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.437.pdf)

👥 **作者与机构**

- Pauline Mas：Voxygen, Pleumeur\-Bodou, France；University of Rennes, IRISA, CNRS, France
- Kévin Vythelingum：Voxygen, Pleumeur\-Bodou, France
- Jonathan Chevelu：University of Rennes, IRISA, CNRS, France
- Marion Ouédraogo：Voxygen, Pleumeur\-Bodou, France
- Damien Lolive：University of South Brittany, IRISA, CNRS, France
- Olivier Rosec：Voxygen, Pleumeur\-Bodou, France

📌 **核心摘要**

**问题与瓶颈：** 文本到语音合成（Text-to-Speech synthesis, TTS）需从文本预测韵律，但文本常缺语境与意图线索，难以还原停顿、基频变化、时长与能量调制。现有韵律迁移多在 TTS 内部联合学习专用韵律编码器，表征难解释且易混入说话人特性。基于专家知识的 ToBI（Tones and Break Indices）标注可引导合成却依赖专家，难以扩展。小波韵律工具包可从音频的基频（fundamental frequency, f0）、能量和时长经连续小波变换（Continuous Wavelet Transform, CWT）自动计算显著度与边界强度，但需以音频为 oracle，无法仅从文本预测。本文面向法语有声书，在音节层级预测连续的突出度与边界强度，考察语义嵌入是否优于随 TTS 联合训练的预测器。

**核心思路与方法架构：** 与最接近基线相比，本文保留 FastSpeech2 非自回归主干，仅在其方差适配器内时长预测器上游并行加入两个同构韵律预测器作为联合训练对照，同时新增独立的 BERT 引导韵律预测器（Bert-Informed Prosody Predictor, BIPP）。BIPP 以冻结的法语掩码语言模型 camemBERT 为文本编码器，取最后一层嵌入经两层卷积后作为键与值。输入的音素化音节序列经嵌入层与两层卷积编码至 256 维潜空间并加入位置编码后作为查询，经 2 头交叉注意力选择语义信息，无需显式对齐音节与 camemBERT 子词切分标记。解码输出与说话人嵌入相加后送入两个并行预测头，逐音节输出连续值，训练用双均方误差（Mean Square Error, MSE）损失，BIPP 约 60k 步，FastSpeech2 对照约 500k 步。自回归变体在训练时以卷积编码器将历史韵律目标映射至同一潜空间并替代音节查询，推理时递归预测，用以检验查询类型的影响。

**关键实验与核心代价：** 实验使用法语开源有声书语料 Mufasa 子集，经 Whisper 转写一致性与音素序列匹配过滤后保留 57242 个样本约 56 小时语音，覆盖 9 位说话人，其中约 47k 个样本约 45 小时用于训练，10k 个样本约 11 小时均分至开发集与测试集。全局评测以 MSE ↓ 与平均方向准确率（Mean Directional Accuracy, MDA ↑）为指标，突出度预测中 BIPP 的 MSE 为 0.491 ±0.008，低于 FastSpeech2 的 0.704 ±0.012 与自回归 BIPP 的 0.985 ±0.011，MDA 为 0.802 ±0.003，高于 FastSpeech2 的 0.348 ±0.002 与自回归 BIPP 的 0.534 ±0.004。边界强度预测中 BIPP 的 MSE 为 0.601 ±0.010，低于 FastSpeech2 的 1.079 ±0.010 与自回归 BIPP 的 0.839 ±0.010，MDA 为 0.680 ±0.004，高于 FastSpeech2 的 0.293 ±0.002 与自回归 BIPP 的 0.538 ±0.003。在高阈值（突出度 1.5，边界 1.0，对应 90% 分位）显著事件二分类中，边界峰的精确率（Precision）与召回率（Recall）上 BIPP 分别为 60.5 ±1.3% 与 41.9 ±1.1%，高于 FastSpeech2 的 18.0 ±1.0% 与 11.0 ±0.7%，而高突出度峰的精确率与召回率上 FastSpeech2 分别为 23.3 ±1.1% 与 16.8 ±0.9%，略高于 BIPP 的 20.0 ±1.1% 与 14.6 ±0.9%，但 BIPP 的召回幅度误差（Recall MSE ↓）为 0.163 ±0.006，低于 FastSpeech2 的 0.210 ±0.008。在中等阈值（突出度 1.0，边界 0.7，对应 80% 分位）下，边界峰精确率上 BIPP 达 81.1 ±0.7%，高于 FastSpeech2 的 53.7 ±0.1% 与自回归 BIPP 的 44.0 ±1.2%，但召回率仅 47.2 ±0.7%，行为偏保守。全文未报告人工主观平均意见分（Mean Opinion Score, MOS）或比较平均意见分听测，也未使用 UTMOS 或 DNSMOS 等神经代理指标，结论仅基于客观曲线与分类指标，自回归变体全局与显著事件均最差。

**适用边界与深读导览：** 结论成立于同质化朗读风格且无极端表现力的法语有声书多说话人场景，高峰样本稀少且更依赖说话人意图，预测难度更大。模型未接入合成音频感知评测，也未验证风格迁移与实时部署条件，不宜直接推广至自发对话或跨语种场景。需深究连续小波公式与交叉注意力查询机制可查阅方法概述和架构，需核对阈值划分与峰值分类细节可查阅实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：BIPP在突出度与边界全局MSE与MDA四列均最优且附95%置信区间，显著优于联合训练基线。

- 核心优势：冻结camemBERT最后一层嵌入作键值、音节编码作查询的2头交叉注意力设计免显式对齐且结构完整。

- 核心优势：双阈值显著事件评测引入准确率精确率召回率与召回幅度误差，诚实报告保守行为与自回归负结果。

- 主要短板：全文未报告MOS听测亦未用UTMOS或DNSMOS代理且未接入TTS合成感知验证，结论仅基于客观曲线指标。

- 主要短板：仅披露60k与500k训练步数与双MSE及256维2头等片段，缺学习率批量优化器硬件与完整模型规模。

- 主要短板：正文以Table4指代语料分布实际应为Table1且图注颜色前后不一致，分类量纲需由表注推断为百分制。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 47. [真实收据驱动的英韩双语饮品点单理解测试集](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-453-470a7355db/)

> 英文题目：*[StarDrinks: An English and Korean Test Set for SLU Evaluation in a Drink Ordering Scenario](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-453-470a7355db/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.3/10 | 技术严谨 6.2/10 | 实验充分 6.4/10 | 清晰度 7.0/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.453/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.453.pdf)

👥 **作者与机构**

- Marcely Zanon Boito：NAVER LABS Europe, France
- Caroline Brun：NAVER LABS Europe, France
- Inyoung Kim：NAVER LABS Europe, France
- Denys M\. PROUX：NAVER LABS Europe, France
- Salah Ait\-Mokhtar：NAVER LABS Europe, France
- Nikolaos Lagos：NAVER LABS Europe, France
- Jean\-Luc Meunier：NAVER LABS Europe, France
- Ioan Calapodescu：NAVER LABS Europe, France

📌 **核心摘要**

**问题与瓶颈：** 饮品点单看似简单，实际输入为自发语音，输出为结构化槽位集合，单次点单最多包含 6 杯饮品，涉及 15 种槽位与 45 种饮品类型，还包括尺寸、温度、牛奶种类、糖浆用量、奶油与配料等组合，以及品牌专有名称。现有自然语言理解（NLU, natural language understanding）与口语理解（SLU, spoken language understanding）评测多依赖干净、结构规整的文本与有限词表，难以覆盖犹豫、自我纠正、重复与口语化简称等现象。公开资源中缺乏口语饮品点单数据，韩语语音评测资源尤其稀缺，导致模型在受控条件下表现尚可，面对未见命名实体与多属性组合时泛化困难。本文为此构建英韩双语测试集，以真实点单变异与自然口语现象检验识别与理解的鲁棒性。

**核心思路与方法架构：** 与最接近的食品点单文本数据集相比，本文实质增量在于以真实收据驱动构建语音测试集，保留现有识别与语言模型不变而提供新的评测基准。流程沿单条收据展开，收据列出饮品与数量、尺寸、温度及定制选项，母语说话人按收据用自然口语录制完整点单，音频经自动语音识别（ASR, automatic speech recognition）模型 whisper-large-v3 生成初版转写，再由作者人工核对槽位与转写并剔除未按要求完成样本。结构生成从 2,500 张真实收据出发，经语义模式替换扩充至最多 83,974 种结构，优先保留低频结构以提升多样性，再采样覆盖全部属性值对的 326 种结构用于录制，最终保留英语 255 条与韩语 295 条样本，对应时长为 53 min 与 45.7 min，平均话语长度为 12.4 s 与 9.3 s。评测阶段冻结识别与语言模型，仅以零样本与少样本提示完成槽位填充，属于离线评测，未涉及流式约束，原文未说明音频采样率等信号细节。

**关键实验与核心代价：** 在自动语音识别评测中，whisper-large-v3 的词错率（WER, 越低越好 ↓）在英语上为 9.2%，在韩语上为 22.9%，字符错率（CER, 越低越好 ↓）分别为 3.6% 与 7.3%，原文将其归因于语言模型未见过领域专有词表。在槽位填充评测中，使用 GPT-4o 模型时，金标转写加 3-shot 设置的无序精确匹配准确率（UEM, 越高越好 ↑）在英语上为 87.06%，在韩语上为 89.83%，槽位 F1（Slot F1, 越高越好 ↑）分别为 98.04% 与 98.76%。同一语言模型下，自动转写加零样本设置的 UEM 在英语上为 60.00%，在韩语上为 67.80%，低于对应的金标转写零样本结果，原文报告的降幅为英语 11.76 个百分点与韩语 17.96 个百分点。在 3-shot 设置下自动转写与金标转写的差距缩小至英语 2.75 个百分点与韩语 5.08 个百分点，且 3-shot 结果高于零样本结果，原文报告的提升为英语 15.3 个百分点与韩语 4.07 个百分点。关键消融显示少样本示例有助于抵抗识别噪声，但最佳 UEM 仍未达到面向用户部署所需的近乎完美水平，且英语因表达更灵活而略难于韩语。本文未提供人工主观听测，理解任务以槽位准确性为核心，原文也未披露训练、推理或部署成本，免训练基线无需额外拟合。

**适用边界与深读导览：** 结论成立前提为单轮、单一订购意图、英韩双语桌面录音条件，不覆盖多轮澄清、店内噪声、远场拾音与实时交互等部署场景，且口语中的犹豫与重复未作专门标注。数据集已发布下载页，可对照示例音频与转写观察品牌词误识现象，但不宜虚构听感结论。需深究模式替换细节、槽位取值表、提示词与分语言误差示例，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从2500张真实收据合成最多83974种结构并采样覆盖全部属性值对的326种，保证菜单泛化检验。

- 核心优势：同一测试集统一支持语音到槽位、转写到槽位与语音到转写三类评测并量化金标与自动转写噪声传导差距。

- 核心优势：仅展示收据的自发口语采集保留犹豫重复现象，并经作者人工双重一致性核对与剔除，流程完整可核查。

- 主要短板：韩语样本来自英美而非韩国本土且仅桌面麦克风录音，未覆盖店内噪声远场与多轮澄清场景。

- 主要短板：6-shot与10-shot负结果未报告具体数值且ASR误差仅定性示例无置信区间，统计支撑明显不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 48. [迭代同行编辑让纯音频人工摘要追平转写与大语言模型](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-544-a7846a37f9/)

> 英文题目：*[Beyond Transcripts: Iterative Peer\-Editing with Audio Unlocks High\-Quality Human Summaries of Conversational Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-544-a7846a37f9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.4/10 | 技术严谨 6.1/10 | 实验充分 5.6/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.544/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.544.pdf)

👥 **作者与机构**

- Kaavya Chaparala：Johns Hopkins University
- Thomas Thebaud：Johns Hopkins University
- Jesus Villalba Lopez：Johns Hopkins University
- Laureano Moro\-Velazquez：Johns Hopkins University
- Peter Viechnicki：Johns Hopkins University
- Najim Dehak：Johns Hopkins University

📌 **核心摘要**

**问题与瓶颈：** 会话语音摘要需把 5 分钟左右的电话对话压缩为第三方可读的摘要，输入为双人交替的连续语音或对应转写文本，输出为保留要点与逻辑衔接的第三人称叙述。现有基准多集中于正式会议，非正式电话场景缺乏同等质量的基准，而直接用大语言模型生成基准可能固化幻觉与提示敏感性等系统性偏差。人类标注者可直接听音而无需中间转写，且个体误差可在多人协作中平均，但存在两重疑虑。音频的时间线性与认知负荷可能使摘要更短且信息更少，转写文本可视觉回扫因而利于细节提取，同时人类摘要的流畅度常被认为不及自动摘要，信息量是否落后需要验证。

**核心思路与方法架构：** 与最接近的单次音频或转写摘要基线相比，本文增量在于系统引入编辑维度并对比单模态与双模态参考，测试 10 种人工工作流而非单一标注方式。研究随机抽取 Switchboard Dialogue Act 中的 4 个对话与 CallHome 中的 9 个对话，共 13 个对话并统一截断至 5 分钟，去除对话行为标签后保留纯文本，18 名美国本土英语母语标注者经试写与纠正培训后参与标注。单条样本的处理是同一对话分别由不同标注者只听音频写出音频摘要或只读转写写出转写摘要，再进入自编辑、单轮同行编辑或同时参考音频与转写的同行编辑，以及用原模态连续交由新标注者修改 4 轮的迭代同行编辑，其中单轮单模态同行编辑同时是迭代首轮，全程允许拖动或翻阅所给模态且同一标注者不重复处理同一对话。4 个大语言模型对照组接受相同指南与长度约束，文本模型读清洗转写而音频模型听录音以生成对照摘要，从而直击音频认知负荷与编辑充分性这一根因。

**关键实验与核心代价：** 在 13 个对话的人工与自动摘要比较中，未编辑音频摘要的信息量与长度均低于未编辑转写摘要，CREAM 信息量评分从转写摘要的 0.38 变为音频摘要的 0.19，压缩率从 0.55 变为 0.27，词汇重叠率从 0.60 变为 0.68，方向均为音频更短、信息更少且更贴近原文，配对 t 检验报告差异显著而信息密度相近。迭代同行编辑消除了模态差距，音频迭代第 5 轮的 CREAM 评分为 0.48，压缩率为 0.87，转写迭代第 5 轮为 0.39 与 0.65，两者无显著差异，单轮同行编辑已使音频摘要从 0.19 提升至 0.41，后续轮次稳定在 0.41 至 0.48 之间，而自编辑与双模态编辑仍保留差距。人类迭代结果追平自动摘要，CREAM 最高的 Gemini-2.5-flash 为 0.64，GPT-4o 音频版为 0.59，GPT-4o 为 0.51，Llama-3.2-1B-Instruct 为 0.30，其中 GPT-4o 与音频版与 T2-5peer 及 A3-5peer 均无显著差异，Gemini 仅与 T5peer 及 A3-5peer 无显著差异。G-Eval 的流畅度、连贯度、一致性与相关性均为 GPT-4o 代理评分且无人工主观 MOS 听测，CREAM 评估模型原文未指明型号，音频为底的摘要一致性整体偏低，主导收益来自首轮同行编辑的大幅增补而后续轮次趋稳，双模态参考反而编辑不足。

**适用边界与深读导览：** 结论成立前提是人工转写准确的英语电话对话、离线可反复听读的标注条件与以转写为参照的自动指标，作者明确假设音频暴露能带入韵律信息但未提供音频对照的韵律验证指标。未覆盖场景包括自动语音识别含错转写、长会议或多说话人重叠、非母语与跨文化对话，以及实时流式摘要的延迟约束，13 个对话的小样本与两批不同培训强度的标注者进一步限制泛化。欲深究编辑行为的 ROUGE 与 BertScore 变化、指标相关性热图与标注者一致性分析，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：系统设计10种单模态与双模态自编辑、同行编辑及迭代流程，分离模态效应与编辑效应且控制处理顺序随机化。

- 核心优势：在同一13个对话上以配对t检验验证单轮同行编辑消除模态差距，音频CREAM从0.19提升至0.41以上并追平转写与LLM。

- 主要短板：G-Eval与CREAM均为模型代理评分且无人工主观MOS听测，CREAM评估模型未指明型号，主客观一致性无法验证。

- 主要短板：仅分析13个对话且多组配对t检验未说明多重比较校正与显著性阈值，韵律信息带入仅为假设而无验证指标。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 49. [德语多中心阿尔茨海默语音语料库 PARLO 解读：采集、基准与回忆增益](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-753-6f5d7d6837/)

> 英文题目：*[The PARLO Dementia Corpus: A German Multi\-Center Resource for Alzheimer’s Disease](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-753-6f5d7d6837/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 6.0/10 | 清晰度 5.2/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.753/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.753.pdf)

👥 **作者与机构**

- Franziska Braun：Technische Hochschule Nürnberg, Germany
- Christopher Witzl：Technische Hochschule Nürnberg, Germany
- Florian Hönig：KST Institut GmbH Bad Emstal, Germany
- Elmar Nöth：Friedrich\-Alexander\-Universität Erlangen, Germany
- Tobias Bocklet：Technische Hochschule Nürnberg, Germany
- Korbinian Riedhammer：Technische Hochschule Nürnberg, Germany

📌 **核心摘要**

**问题与瓶颈：** 阿尔茨海默病早期检测依赖正电子发射断层成像与脑脊液等高成本有创生物标志物，难以在基层与社区普及。语音语言因可远程重复无创采集而被视为可扩展标志物，可从声学与语言特征反映轻度认知障碍与痴呆的记忆语言与执行功能衰退。现有公开资源多为英语小规模单任务语料，如 Pitt 语料库 Cookie Theft 图片描述，任务单一且缺乏标准化神经心理成套测验与人工转写对照，跨语言泛化与可复现性受限。德语经临床确诊并结合标准化任务与生物标志物的多中心资源此前未公开，构成方法验证的主要瓶颈。

**核心思路与方法架构：** 与单任务英语语料相比，本文增量在于新建德语多中心临床验证基准 PARLO 痴呆语料库，保留统一采集与人工转写主线，新增 8 项任务成套测验与人口学临床生物标志物元数据，覆盖 9 个学术记忆门诊 208 名被试约 20 小时录音。样本以 16 位单声道 44.1 kHz 波形经同一型号 iPad 应用在安静受控环境下采集，固定顺序完成故事朗读、对抗命名、动物流畅性、图片描述、pataka 与 sischafu 伪词重复、故事回忆与图片回忆，并经伪名化加密集中处理。转写遵循 Dresing 与 Pehl 扩展科学规则，逐字保留停顿秒数、填充词、强调、非言语声与说话人轮替重叠标记，形成可比对的自动语音识别与自然语言处理真值。元数据记录年龄性别教育年限、简易精神状态检查分数、诊断分组、临床痴呆评级与 β 淀粉样蛋白磷酸化 Tau 及磁共振正电子发射断层成像确认，基线均为无任务微调的推理评测。

**关键实验与核心代价：** 在 6 项剔除伪词重复的任务上，用词错率（WER，越低越好 ↓）比较 whisper-large-v3、parakeet-tdt-0.6b-v3 与 owsm_ctc_v4_1B 同一归一化转写条件下的性能，故事朗读总体 whisper-large-v3 9.0% 低于 parakeet-tdt-0.6b-v3 9.7% 与 owsm_ctc_v4_1B 14.1%，对抗命名总体 17.6% 低于 17.9% 与 32.9%，动物命名总体 17.7% 低于 22.4% 与 37.7%，但图片描述总体 parakeet-tdt-0.6b-v3 11.7% 低于 whisper-large-v3 12.1%，与正文全部最低表述存在出入。认知分组上三模型多呈健康对照到轻度认知障碍再到痴呆误差上升，如故事回忆 whisper-large-v3 从 10.8% 变为 17.7% 再变为 25.2%。规则评分显示基于 whisper-large-v3 转写的对抗命名与动物命名自动分与人工转写分的皮尔逊相关系数分别为 0.92 与 0.99，与简易精神状态检查分数的相关系数分别为 0.43 与 0.65，双任务相加为 0.70。视-语言大模型 Mistral 系列零样本三分类以非加权平均召回率（UAR，越高越好 ↑）衡量，故事任务从仅刺激 42.7% 变为加入回忆 59.3%，图片任务从 45.6% 变为 66.0%，主要代价是记忆自发语音片段化迟疑与长停顿推高识别误差且 OWSM 鲁棒性下降最明显，全程未报告人工主观听测。

**适用边界与深读导览：** 结论在 55 岁至 87 岁德语流利、有足够视听与言语能力且排除抑郁帕金森脑肿瘤脑血管病与精神药物干扰的记忆门诊人群与统一 iPad 采集条件下成立，未覆盖方言重口音、居家噪声远程设备、重度痴呆与纵向进展预测及实时部署场景。获取需联系 info@parlo-institut.de 并经伦理与数据保护审查签署使用许可协议，不支持即下即用复现，深究 8 项任务定义与转写标记可查下文方法概述，基线解码与提示模板可查细节详述，数值对照可查实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：9个学术记忆门诊统一型号iPad安静受控采集208例约20小时16位44.1kHz波形，跨站点一致性保障扎实。

- 核心优势：按Dresing与Pehl扩展规则逐字保留停顿秒数填充强调非言语声与轮替重叠，并联动MMSE与生物标志物元数据。

- 核心优势：同一归一化条件下三ASR基线对比与规则计分高相关及刺激加回忆UAR提升形成可核对验证链条。

- 主要短板：正文称whisper各任务最低与图片描述总体parakeet更低的表文不一致，且典型优势表述存在约0.4个百分点出入。

- 主要短板：基线未报告置信区间与显著性检验，未执行说话人无关交叉验证与留一站点验证，FP8与FP16权衡未经消融。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 50. [以译文引导台语戏剧语音识别：并行门控跨注意力的多语辅助学习](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-790-3079a969ae/)

> 英文题目：*[TG\-ASR: Translation\-Guided Learning with Parallel Gated Cross Attention for Low\-Resource Automatic Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-790-3079a969ae/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 5.9/10 | 清晰度 7.1/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.790/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.790.pdf)

👥 **作者与机构**

- ChengYeh Yang：Dept\. Computer Science and Information Engineering, National Taiwan Normal University, Taiwan
- Chien\-Chun Wang：Dept\. Computer Science and Information Engineering, National Taiwan Normal University, Taiwan
- Li\-Wei Chen：United Link Co\., Ltd\., Taiwan
- Hung\-Shin Lee：United Link Co\., Ltd\., Taiwan
- Hsin\-Min Wang：Institute of Computer Science, Academia Sinica, Taiwan
- Berlin Chen：Dept\. Computer Science and Information Engineering, National Taiwan Normal University, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 研究面向台湾闽南语戏剧语音识别，输入为包含多说话人、背景音乐与环境噪声的真实戏剧音频，现有视频多仅配与发音非逐字对应的 Mandarin 字幕，目标是生成与 Mandarin 字幕对齐的闽南语转写。低资源下可用的闽南语标注语音极少，高资源语言预训练模型在类型差异大的目标上泛化困难，表现为收敛不稳与转写精度下降，传统数据增强、多语言联合训练与迁移在数据极缺且语言偏离时效果有限，戏剧场景的声学多变进一步加剧了建模困难。

**核心思路与方法架构：** 与最接近的单分支视觉融合基线相比，实质增量是将单路交叉注意力扩展为面向多路翻译文本的并行门控交叉注意力，保留 Whisper 主干解码流程而仅自适应调节各辅助语言贡献。沿单条样本看，10 秒片段对应的对数梅尔频谱经 Whisper 编码器得到声学嵌入，同一句话的 5 种辅助语言译文经 SeamlessM4T 生成再由冻结的多语言 BERT 编码为翻译嵌入，解码器每个块起始处以多路并行交叉注意力分别处理各路嵌入并经双曲正切门控加权求和后送入前馈网络。第一阶段整体微调 Whisper Small，第二阶段冻结编码器与第一阶段解码器参数，仅更新并行门控交叉注意力 (parallel gated cross attention, PGCA) 层，门控参数零初始化以保证稳定优化，评测采用教师强制解码以考察翻译引导的最优整合效果。

**关键实验与核心代价：** 在自建的 YouTube 来源台湾闽南语戏剧语料 (YouTube-sourced Taiwanese Hokkien Drama Corpus, YT-THDC) 测试集上，以字符错误率 (character error rate, CER) ↓ 衡量，不用辅助文本的基线为 13.40%，Mandarin 真值单语引导为 11.87%，Mandarin 真值加 Spanish 双语组合最低为 11.42%，相对基线降低 14.77%，机器翻译单语中 Spanish 最优为 12.84%。关键消融显示去掉双曲正切门控微升至 11.46%，改为串行注意力升至 11.60%，共享权重升至 12.00%，而直接相加与拼接分别恶化至 27.68% 与 24.09%，证明并行独立注意力与门控不可或缺。翻译源对比中 SeamlessM4T 的 11.42% 低于 NLLB 的 11.52%，语言数量实验呈先降后升的非单调趋势，峰值出现在 2 种语言组合。该收益的代价是推理仍需保留多路文本分支，译文须经多语言 BERT 编码为 768 维嵌入并参与每层解码，带来文本侧额外计算，第二阶段通过冻结编码器与首阶段解码器而仅更新 PGCA 层来控制可训练参数量。

**适用边界与深读导览：** 结论成立依赖于推理时可获得辅助译文，高质量 Mandarin 真值或机器翻译缺失、低接近度语言增多或跨域会话与广播场景均可能削弱收益，且验证仅限闽南语单目标与约 30 小时戏剧域，未验证跨语言可迁移性。推理仍需文本分支，作者提出未来以知识蒸馏实现纯语音输入。欲深究门控公式与并行融合位置可查方法概述和架构，欲核对单语排序、接近度与门控行为的对应关系可查实验结果与细节详述中的表格与可视化分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双语组合CER降至11.42%相对降低14.77%且全部单语均优于13.40%基线，排序与算术可核对。

- 核心优势：含去门控串行共享权重及相加拼接严重恶化至27.68%与24.09%的完整直接消融，证明并行独立门控必要性。

- 主要短板：评测仅采用教师强制解码报告给定正确前缀下的引导上限，未给出无教师强制自回归对比。

- 主要短板：基线仅为无辅助A0缺少多语言联合训练或强迁移对照，且未报告统计显著性与置信区间。

- 主要短板：推理仍需保留多路文本分支经mBERT编码参与每层解码带来额外计算，且无任何延迟吞吐实测。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 51. [突尼斯方言口语理解资源 SLURP\-TN 的构建与评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-119-f91eeea04e/)

> 英文题目：*[SLURP\-TN : Resource for Tunisian Dialect Spoken Language Understanding](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-119-f91eeea04e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.5/10 | 技术严谨 5.7/10 | 实验充分 7.2/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.119/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.119.pdf)

👥 **作者与机构**

- Haroun Elleuch：ELYADATA, Paris, France；Laboratoire Informatique d’Avignon, Avignon Universite, Avignon, France
- Salima Mdhaffar：Laboratoire Informatique d’Avignon, Avignon Universite, Avignon, France
- Yannick Estève：Laboratoire Informatique d’Avignon, Avignon Universite, Avignon, France
- Fethi Bougares：ELYADATA, Paris, France；Laboratoire Informatique d’Avignon, Avignon Universite, Avignon, France

📌 **核心摘要**

**问题与瓶颈：** 口语理解（Spoken Language Understanding，SLU）的输入为用户查询语音，输出为结构化语义，包含意图类别与槽位标签及取值，是面向任务对话系统的核心环节。现有主流 SLU 基准多集中于英语与法语等高资源语言，阿拉伯语方言因缺少标注语音与语义资源而无法直接复用基于自监督语音编码器与预训练语言模型的进展。突尼斯方言与现代标准阿拉伯语在词汇与发音上差异明显，且训练句中约 54% 出现阿拉伯语与英语或法语的代码转换，同一词内混用拉丁与阿拉伯两种书写体系，导致通用自动语音识别（Automatic Speech Recognition，ASR）系统在转写与语义映射上系统性失效。已有 TARIC-SLU 仅覆盖火车票预订单领域且采样率为 8 kHz，SpeechMASSIVE 阿拉伯语训练集仅含 115 句，难以支撑多领域通用 SLU 研究。

**核心思路与方法架构：** 与最接近的单领域 TARIC-SLU 相比，本文保留 SLURP 的场景划分与语义标签体系，增量在于将 6 个日常领域人工翻译并本地化为突尼斯方言，再由 55 位母语者实地录制多条件语音。以 1 条英文源句为例，说话人按自身口音将其译为突尼斯方言表达并做本地化替换，保留未变化的外来词或代码转换片段，再在相同设备条件下分别经专业麦克风、笔记本电脑麦克风与耳机麦克风录制为 clean、noisy 与 headphone 三路单通道 24 位 48 kHz 波形，随后由 1 位双语标注者对照英文原标注迁移槽位边界以应对语序与词汇变化。训练集共 2677 段约 2 小时 46 分钟，验证集 595 段约 44 分钟，测试集 893 段约 1 小时 3 分钟，覆盖所选 6 个领域并完整收录所选场景的验证与测试划分，建模时全部音频下采样至 16 kHz 以兼容模型。实验采用整句评测，预训练编码器与三层下游网络分别优化，直击方言与代码转换导致的声学与语义失配。

**关键实验与核心代价：** 在 SLURP-TN clean 验证集零样本条件下，w2v-BERT 2.0 的词错率（WER，越低越好 ↓）为 59.2%，低于同期 Whisper-large-v3 的 80.2%，字符错率（CER，越低越好 ↓）为 15.7%，低于后者的 51.7%。经 SLURP-TN 微调后，同一 clean 验证集上 w2v-BERT 2.0 的 WER 从 59.2% 变为 30.4%，CER 从 15.7% 变为 8.4%，仍低于 SENSE 的 36.4% 与 10.7%，表明方言适配带来可核对收益但绝对错率仍高。SLU 语义指标呈现互补代价，clean 测试集上 SENSE 的概念错率（CoER，越低越好 ↓）为 44.1% 且概念-值错率（CVER，越低越好 ↓）为 59.0%，分别低于 w2v-BERT 2.0 的 53.2% 与 66.5%，但其 WER 为 37.6%，高于后者的 33.4%，证实语义增强以转写精度为代价。噪声条件拉大差距，验证集上 Whisper 编码器模型的 CVER 从 headphone 条件的 70.7% 变为 noisy 条件的 77.7%，而 w2v-BERT 2.0 仅从 62.3% 变为 65.3%，鲁棒性相对更好。本任务评测均为客观错率，未涉及主观听感 MOS 评测。

**适用边界与深读导览：** 结论成立前提为 23 岁至 35 岁母语者朗读翻译句、整句识别与三条件同步录制，未覆盖自发对话、儿童与老年语音及强混响远场部署场景。数据集仅覆盖原 SLURP 18 个领域中的 6 个领域，约占三分之一场景，模型泛化到未见意图与槽位时仍可能失效，高采样率虽被论文称为可用于语音合成与说话人识别，但论文未对此验证。欲深究翻译本地化规范、三条件录制链路与编码器和编码器-解码器在转写与语义上的互补表现，可查阅下方方法概述和架构与实验结果章节的对照说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：保留SLURP语义标签体系并新建6个日常领域4165句约5小时突尼斯方言三条件语音，填补多领域方言SLU资源空白。

- 核心优势：统一器材同步采集clean、noisy与headphone三路48kHz24位波形并记录性别年龄地区元数据，自然保留约54%代码转换真实例。

- 核心优势：同一划分下系统对照w2v-BERT2.0、SENSE与Whisper编码器及编解码器零样本与微调表现，揭示转写精度与语义理解互补权衡。

- 主要短板：仅由1位双语标注者迁移槽位且无一致性检验，代码转换仅凭书写体系启发式识别，noisy实为笔记本麦克风未经标定。

- 主要短板：方法文字列为Books而统计图与语义表列为Takeaway，News测试64%对54%合计118%且SCLITE版本2.4.10与2.4.12出入未解释。

- 主要短板：未报告显著性检验与置信区间，微调后WER仍超30%且noisy退化明显，统计严谨性与压力验证不足。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/datasets/Elyadata/SLURP-TN> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 52. [会话投入的逐轮标注方案与人与机器人对话数据集](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-218-bc1faabd5d/)

> 英文题目：*[CONVERSE: Annotation Scheme and Dataset for Multimodal Conversational Engagement Analysis in Human\-Human and Human\-Robot Interaction](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-218-bc1faabd5d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 7.3/10 | 技术严谨 6.1/10 | 实验充分 5.9/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.218/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.218.pdf)

👥 **作者与机构**

- Ekaterina Torubarova：KTH Royal Institute of Technology, Stockholm, Sweden
- Oskar Ljung：Stockholm University, Stockholm, Sweden
- Julia Uddén：Stockholm University, Stockholm, Sweden
- André Pereira：KTH Royal Institute of Technology, Stockholm, Sweden

📌 **核心摘要**

**问题与瓶颈：** 会话投入度在此指参与者在往复言语交互中注意与情感投入并推进对话的状态，输入为双通道对话音频与转写文本，输出为每个参与者轮次的投入度等级。现有主流路线缺乏统一定义，标注尺度在二值与渐变之间摇摆，单元覆盖整段、时间窗与轮次，线索横跨韵律、句法与手势，既有资源或只做人人对话或只做人机对话，或以整段单一自评值代替过程，无法在同一研究内直接比较人工与机器人代理的投入度构成。磁共振扫描场景进一步暴露根本困难：无法记录参与者视频，原始音频受扫描仪噪声污染，标注只能依赖语音细节而缺失笑容、视线回避与姿态等极端状态视觉线索。

**核心思路与方法架构：** 与最接近的 Pellet-Rostaing 等 5 级轮次方案相比，本文保留 1 到 5 级定义与 3 个指导问题，增量在于补充分级描述与常见语言学指示物表并配套置信度与反向通道标注及双人可靠性检验，其余轮次思想保留。沿单条会话样本看，输入为参与者与同谋者的双通道音频，含原始含噪版与 Adobe Enhance Speech v2 增强版及经母语者人工校对的 Google Cloud Speech-to-Text 转写，处理先经 Silero 语音活动检测以 200 ms 最小静音切分语内停顿单元，再经 pympi 按说话人更替合并为轮次，重叠归属双方，在 ELAN 中人工核查边界并将纯反向通道轮次移入独立层。输出为每个参与者轮次的 1 到 5 级标签与 1 到 5 级标注置信度，另有反向通道标记与修正后边界，全程为离线人工标注，无模型训练与冻结更新之分，也不涉及流式约束，依据显式化语言学指示物直击视觉缺失下的判断模糊。

**关键实验与核心代价：** 在 28 人的人人组 840 分钟与 20 人的机器人组 570 分钟共 2589 个轮次上，人人组高、中、低预设轮次计数分别为 513、538 与 350，合计 1401，机器人组对应为 426、437 与 325，合计 1188。在 CONVERSE 约 10% 轮次双人复标子集的类间对照中，原文指标 % Agreement 下 Managing Conversation (3) 的数值为 76.19，高于同一 % Agreement 下最强可比基线 Engaged (4–5) 的数值 73.44，且两者均高于同一 % Agreement 下 Disengaged (1–2) 的数值 51.43，总体 % Agreement 为 65.19 且总体 Cohen's kappa 为 0.441。极端标签稀少构成主要代价，人人组中 1 级占 0–6% 且 5 级占 5–7%，机器人组中 1 级占 0–1% 且 5 级占 2–3%，作者以视觉缺失解释并保留 5 级规范发布同时提供 3 级映射。立场分析显示 47 位参与者中有调整者更倾向向同谋靠拢而非远离，混合效应逻辑回归给出 p = 0.003，本研究为免训练标注与统计检验，无训练与推理成本可报告。

**适用边界与深读导览：** 结论成立前提是瑞典语母语者与单一同谋伦理困境话题的磁共振内受限交互，未覆盖自然面对面多视角视频、跨语言跨文化及高低极端被主动诱发的场景，原始含噪与增强音频的伪影使韵律分析不可靠。复用应以 GitHub 标注与转写及 OpenNeuro ds004996 脑成像数据的联合分析为准。深究分级指示物与标注流程可查下方方法概述和架构对应小节，分布与一致性细节可查实验结果表格与相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一研究内28人人人组与20人机器人组2589轮次直接可比，填补既有资源单代理局限。

- 核心优势：保留Pellet-Rostaing五级与三指导问题并补充表1语言学指示物、置信度与反向通道独立层及双人复标。

- 核心优势：新标注耦合NeuroEngage的fMRI眼动语音嵌入并列明GitHub与OpenNeuro ds004996联合发布清单。

- 主要短板：时长口径自相矛盾：25小时与14加9.5小时与840加570分钟即23.5小时无法调和且原文未解释。

- 主要短板：总体kappa仅0.441且Disengaged一致率仅51.43明显弱于另两类，第二标注者使用已修正边界。

- 主要短板：单一女性同谋者、瑞典语母语者与伦理困境话题及无参与者视频致极端1级与5级稀少限制泛化。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 53. [为 39 种巴基斯坦本土语言建设开放语音语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-265-4ed84b79aa/)

> 英文题目：*[Common Voice for Pakistan: Developing an Open Speech Corpus for Low\-Resource Pakistani Languages](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-265-4ed84b79aa/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.2/10 | 技术严谨 6.1/10 | 实验充分 4.9/10 | 清晰度 5.5/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.265/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.265.pdf)

👥 **作者与机构**

- Meesum Alam：Indiana University Bloomington, USA
- Francis Tyers：Indiana University Bloomington, USA

📌 **核心摘要**

**问题与瓶颈：** 巴基斯坦拥有数十种本土语言，其中多种语言因人口迁移、城市化以及乌尔都语与英语在教育中的主导地位而处于濒危状态，多数本土语言长期缺席现代语音与文本技术，公开语料高度集中于乌尔都语等少数大语种。Mozilla 公共语音（Common Voice，CV）自 2017 年起以社区录制加多人验证的方式建设开放多语语料，已覆盖 200 余种语言，为低资源语言进入数字生态提供了可复用的许可与参与路径。现有主流路线难以直接搬运至巴基斯坦多语场景，根本在于许多语言缺乏统一正字法与书面传统，区域音系与口音差异显著，而分散采集又受异构设备与网络条件的制约。若无文化扎根的开放语料，自动语音识别（automatic speech recognition，ASR）的声学建模与语言保存均无从谈起。

**核心思路与方法架构：** 本项目核心直觉是将同一社区众包框架扩展至巴基斯坦 39 种本土语言，以本地作者供给替代自上而下设计，用开放许可与社区所有权直击资源缺失与文化失真。沿单条样本的表征流看，来自作家、出版者、田野研究者与社区活动家的长文本先转为纯文本并缩句至平台可接受长度，再经社区成员审校语法、自然度与语义覆盖后上传至 CV 平台，贡献者录制短句并经多人肯定投票后进入验证集，最终以知识共享 CC0 许可发布。其中多数语言仅采用朗读式采集，缺乏书面资源的 Ushojo 语兼用自发式采集，即把译成本地语的提示词录音后再转写、编辑并由另外的语言顾问复核。团队尊重社区文字选择并借助社区开发的键盘组织协作，由语言顾问与说话人共同完成采集，从而在有限设施下保证语料兼顾真实口语与文学语体。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果。本工作属于免训练的语料建设与开放发布，未训练识别模型故不报告字错率（word error rate，WER）或字符错率（character error rate，CER）等识别指标，也未设置可比基线对照。主导代价来自异构设备采集导致的音质波动与背景噪声，以及跨地区协调、持续后处理与人工验证的组织开销，偏远地区与人口较少语言的参与均衡仍需定向招募来维持。

**适用边界与深读导览：** 结论仅在社区持续拥有数据、坚持开放复用与志愿参与的前提下成立，未覆盖性别、年龄与方言均衡、采样一致性与噪声鲁棒性等部署条件的量化验证，也未验证跨设备泛化与下游识别增益。欲深究双分支采集流程与正字法决策可查语料创建章节，欲核对分语言活力等级与元数据设计可查数据集概览章节，欲理解招募策略与组织挑战可查讨论章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：39种语言共532.6小时录制与493.6小时验证、139000余句与1058名说话人，构成该国最全面的开放语音体量。

- 核心优势：本地作家出版物与新写日常语句结合社区审校，Ushojo语增加自发采集转写与双人复核，兼顾口语与书面语体。

- 核心优势：尊重社区文字选择并采用社区键盘，75名顾问协作与定向招募纳入极危语言，元数据含语系文字与性别年龄。

- 主要短板：结论称超过500小时验证语音与表1总量493.6小时存在字面算术出入，原文未解释。

- 主要短板：主张支撑自动语音识别却未训练模型、无字错率与基线对照，技术效用链条缺失。

- 主要短板：单语多为11小时左右且划分量采样率质量指标未披露，Ushojo语仅6.6小时影响稳健建模判断。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 54. [训练中实时可视化元音空间：从损失曲线到口音感知的解释工具](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-375-52009e7293/)

> 英文题目：*[TTSVowelViz: A Tool for Visualising Text\-to\-Speech Model Training via Vowel Spaces](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-375-52009e7293/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.3/10 | 技术严谨 6.4/10 | 实验充分 5.6/10 | 清晰度 7.0/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.375/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.375.pdf)

👥 **作者与机构**

- Pasindu Udawatta：机构信息未能从会议 PDF 纯文本可靠映射
- Jesin James：机构信息未能从会议 PDF 纯文本可靠映射
- Balamurali B T：机构信息未能从会议 PDF 纯文本可靠映射
- Catherine Inez Watson：机构信息未能从会议 PDF 纯文本可靠映射
- Ake Nicholas：机构信息未能从会议 PDF 纯文本可靠映射
- Binu Nisal Abeysinghe：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 文本到语音 (text-to-speech, TTS) 训练常用损失曲线是否饱和决定停训，损失只反映对训练数据的总体拟合，不能指出哪些音素已学会、哪些仍有偏差。现有训练多为数据驱动，较少利用语言学知识，合成音不准时往往只能加数据重训，代价较高。元音占据浊音段主体，其第一共振峰 F1 与第二共振峰 F2 决定开口度与前后位置，不同英语口音差异主要体现在元音格局上，而此前仅有训练后用存档检查点离线绘制元音空间的概念验证，无法在训练中逐步骤观察学习轨迹。

**核心思路与方法架构：** TTSVowelViz 的直觉是用可感知的 F1-F2 二维元音空间实时映照训练进程，只需接入任意 TTS 模型的合成逻辑，其余建模与训练流程不变。工具调用当前步骤的中间模型合成评估文本语音，用 WebMAUS 对齐得到带时间戳的音素边界，再用 Parselmouth (Praat) 提取共振峰并在 Plotly 交互界面中绘制 Bark 尺度下的静态与动态空间。静态空间为每个元音类别取单一 F1-F2 点并跨全部例次平均，动态空间在多个相对时刻取平均轨迹并以样条平滑，单元音变化平缓而双元音呈现明显过渡。用户可自选步骤子集、元音集与取点时刻，首帧显示数据集真值形状，后续帧以连线与滑动条展示 0 至 28000 步的漂移，避免逐步骤全量可视化的开销。

**关键实验与核心代价：** 作者将预训练通用美式英语 (General American English, GAE) 的 Tacotron 2 模型在约 1 小时新西兰英语 (New Zealand English, NZE) 女声上微调 28000 步，并在 0、1000、3000 等 8 个步骤绘制元音空间。以微调前 0 步合成为最强可比基线，在载体句 Say the word … again 的 NZE 听测中，反映第一共振峰 F1 高度变化的主要或完全像 NZE 的听众比例从 0 步的 12.5% 变为 28000 步的 37.5%，高于基线，与 TRAP 从低前区移向中前区的 F1 降低轨迹一致。线性混合模型检验显示除 FOOT 外所有单元音在 10000 步内均出现显著共振峰漂移 p < .001，提示早期已发生快速口音偏移。代价方面，逐步骤全量合成与提峰耗时较长，工具以步骤子集与多例次平均换取稳定，且 MOUTH 与 PRICE 在 3000 步更接近真值而 28000 步有所回退，说明继续微调并非单调改进。

**适用边界与深读导览：** 上述结论仅在单一 Tacotron 2 链路、单一 GAE 到 NZE 女声微调与 9 个单元音听测范围内成立，未覆盖男声、辅音、节奏与语调，也未验证其他架构与多语言泛化，自动切分与提峰误差仍依赖多例次平均缓解。工具已作为 Python 软件包公开，不宜替代正式听测或直接用于早停与损失设计，欲深究合成切分提峰绘图链路与分元音四类对应模式，可查阅下方方法与实验章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：合成切分提峰绘图四模块解耦，仅需合成逻辑即可接入任意架构，支持静态50%与动态20%/50%/80%任意时刻Bark尺度交互展示。

- 核心优势：以0步为最强可比基线，TRAP的NZE感知从12.5%升至37.5%与低前向中前漂移一致，除FOOT外所有单元音10000步内显著漂移p<.001。

- 核心优势：作为首个训练中实时可视化工具以PyPI软件包与在线演示发布，可定制步骤子集点元音词表与取点时刻。

- 主要短板：无可比可视化工具基线而仅做同一链路跨步骤自比，双元音仅视觉比对无听测，FLEECE等4元音无具体数值且感知差异未做显著性检验；限于单女声单口音。

- 主要短板：表2仅给出步骤点元音与取点时刻等可视化配置，优化器批量预处理声码器提峰阈值与听测原始数据等关键复现细节缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 55. [英语到中库尔德语语音翻译的语料构建与正字法规范](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-436-2b01423432/)

> 英文题目：*[English to Central Kurdish Speech Translation: Corpus Creation, Evaluation, and Orthographic Standardization](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-436-2b01423432/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.436/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.436.pdf)

👥 **作者与机构**

- Mohammad Mohammadamini：LIUM, Le Mans University, Le Mans, France
- Daban Jaff：Erfurt University, Erfurt, Germany；Koya University, Koysinjaq, Iraq
- Josep Crego：SYSTRAN &#40;ChapsVision&#41;, Paris, France
- Marie Tahon：LIUM, Le Mans University, Le Mans, France
- Antoine LAURENT：LIUM, Le Mans University, Le Mans, France

📌 **核心摘要**

**问题与瓶颈：** 研究对象是从英语语音到中库尔德语（Central Kurdish，CKB）文本的语音到文本翻译（speech-to-text translation，S2TT），输入为 16 kHz 单声道英语 TED 演讲音频，输出为以改良阿拉伯文字书写的 CKB 译文。现有瓶颈一是配对资源稀缺，社区缺乏可靠的大规模 EN→CKB 语音平行语料，已有 Hawta 约 300,000 对文本平行语料仅部分公开，评测多依赖 FLEURS 与 FLORES 小规模基准。瓶颈二是 CKB 缺乏完全统一的书写规范，复合动词连写与分写、借词与专名多形、词缀变体并存，扩大词表稀疏性，使字面匹配指标把正确的异形词判为错误，并诱导模型输出非标准形式。

**核心思路与方法架构：** 与预训练 Seamless 端到端（end-to-end，E2E）基线相比，实质增量是在 KUTED 上微调并引入三步标准化。以一条平均 6.73 秒的切分片段为例，其中 1 秒对应 16,000 个采样点的单声道波形，经对数梅尔滤波器组进入 W2V-BERT 2.0 语音编码器，再经长度适配器压缩至文本尺度，最后由预训练 NLLB 文本解码器生成 CKB。编码器曾在 143 种语言、4.5 百万小时语音上预训练，NLLB 解码器已覆盖 CKB，微调时将上述 E2E 链路在 KUTED 上整体更新。级联链路复用同一 Seamless 做自动语音识别（automatic speech recognition，ASR），再接 1.3B 参数 NLLB 做机器翻译。从零训练对照采用 76 百万参数 Transformer，仅语音编码器借用英语 ASR 预训练以防过拟合，文本解码器不预训练。全流程为整句离线切分与评测，未声明流式或严格因果约束，标准化直接收敛词形以缓解稀疏。

**关键实验与核心代价：** 主基准为按完整演讲划分的 KUTED 测试集 16 个演讲、1,006 句与域外 FLEURS 基准，指标为 BLEU（越高越好 ↑）与词错率（word error rate，WER，越低越好 ↓）。在 N2 标准化下，Seamless 基线在 KUTED 为 5.04 BLEU，KUTED 微调后为 13.51 BLEU，在 FLEURS 从 9.36 BLEU 变为 12.50 BLEU，原文摘要表述为提高 3.0 BLEU。标准化消融中微调模型从 N1 的 11.34 BLEU 经 N2 的 13.51 BLEU 变为 N3 的 15.18 BLEU，而未微调基线仅从 4.71 BLEU 变为 5.47 BLEU。级联系统 WER 从 21.62 变为 8.62，BLEU 从 9.25 变为 15.57，从零训练 Fairseq 仅得 7.90 BLEU。文本翻译 NLLB 微调在 KUTED 得 EN→CKB 16.72 BLEU 与 46.75 ChrF++，CKB→EN 27.93 BLEU 与 49.73 ChrF++。人工质检抽取 1,000 对，正文报告音频正确对齐 922 对，占比 92.2%，500 对翻译四维人工打分均值在 4.18 至 4.30 之间（0 至 5 分），未使用 MOS 或 UTMOS、DNSMOS 等语音听感代理指标。代价方面，ASR 过滤约移除 4,000 个样本，去重词表从 235,674 个降至 118,643 个，约 150,000 词例被改写，原文未披露 RTF 或推理时延实测。

**适用边界与深读导览：** 结论成立前提是 TED 演讲域、N3 标准化后的 CKB 参考译文以及 EN→CKB 方向，域外 FLEURS 仍只有 12.50 BLEU，从零训练单用 KUTED 不能达到可用水平，需与其他语料联合。由于版权限制，音频与模型均不能公开，仅提供演讲编号列表，独立复现与部署复用受限。需深究归一化距离过滤公式、三步标准化词表构造与 N1 至 N3 消融对照，可查阅下方方法概述和架构、实验结果与细节详述中的对应说明与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建1696个演讲91000片段170小时EN→CKB三元组并按完整演讲固定划分训练验证测试，有效防止演讲级泄漏。

- 核心优势：三步标准化使去重词表从235674降至118643且微调BLEU从N1的11.34经N2的13.51提升至N3的15.18而基线几乎不动。

- 核心优势：并行验证E2E微调级联微调从零训练与双向文本翻译，并在FLEURS上实现9.36至12.50的外域增益与千对人工抽检。

- 主要短板：正文922对与表4的925对在同样1000抽检下矛盾且表4首行合计为1003，WER正文21.0与原表21.62不一致且未解释。

- 主要短板：音频译文模型代码均明确不公开仅提供演讲编号列表且无可验证官方资源URL，独立复用与部署复现受限。

- 主要短板：仅用BLEU/ChrF++/WER未报告COMET置信区间显著性检验，阈值0.3仅称经验且噪声测试仅2个演讲译者分歧未报告一致性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 56. [AutoRPT 如何以高召回初版标注加速韵律人工标注](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-443-3e81d39f73/)

> 英文题目：*[AutoRPT: A Tool for Bootstrapping Prosodic Annotation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-443-3e81d39f73/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[韵律边界检测](/audio-research-portal/papers/?concept=task.prosodic-segmentation)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 5.6/10 | 技术严谨 5.3/10 | 实验充分 6.1/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 6.0/10 | 可复现 4.8/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：系统技术报告

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.443/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.443.pdf)

👥 **作者与机构**

- Seth Heiney：机构信息未能从会议 PDF 纯文本可靠映射
- Thomas Hicks：机构信息未能从会议 PDF 纯文本可靠映射
- Sally Little：机构信息未能从会议 PDF 纯文本可靠映射
- Fernanda Lourenco：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Retana：机构信息未能从会议 PDF 纯文本可靠映射
- Eliana Stevens：机构信息未能从会议 PDF 纯文本可靠映射
- Jonathan Howell：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为 WAV 音频与已对齐的 Praat TextGrid 文件，要求输出词级重音与短语边界的韵律标注。现有主流工具 AuToBI 承诺音调与边界指数（Tones and Break Indices, ToBI）细粒度体系并面向主流美国英语，依赖专家知识且难以覆盖非洲裔美国英语与拉丁裔英语等欠记录变体。韵律标注语料稀缺且多样性不足，而人工从零标注大语料缓慢，粗粒度且理论中立的快速韵律转写（Rapid Prosody Transcription, RPT）虽易于众包与非专家学习，仍需自动预标注来降低发现候选的成本。

**核心思路与方法架构：** 核心直觉是以粗粒度众包式连续分数替代细粒度音系类别，让非专家只做删改而非从零发现。沿词区间样本的表征流，系统先以冻结的蒙特利尔强制对齐器（Montreal Forced Aligner, MFA）获得词与音素边界，解决标注与音频错位。接着特征层为基频（fundamental frequency, F0）与强度各提取最小值、最大值、均值及相对周围区间的最大值标准差与 Z 分数，并以冻结的 SpaCy 词性标注器附加 18 类编号与词长共同表征，仅两路长短期记忆网络（Long-Short Term Memory, LSTM）分别在音高与强度 CSV 上训练。两路输出 0 到 1 之间的原始预测并取平均，例如音高预测 0.65 与强度预测 0.75 平均为 0.70，写入与词对齐的重音与边界区间层以模拟多人平均，同时按 ROC 分析阈值生成点层离散标记与不确定问号，重音落在最高重读元音中央而边界落在词尾，以故意过生成的高召回直击发现难，推理为离线单文件集处理。

**关键实验与核心代价：** 在约 2 小时、6 位说话人的波士顿大学广播新闻语料（Boston University Radio News Corpus, BURNC）子集 80-20 训练/测试划分上，以强度模型为最强可比基线对照音高模型，相同 F1 量表下重音 F1 值 0.84 高于 0.83，综合 F1 值 0.75 高于 0.74，边界 F1 值均为 0.53 持平，呈现故意过生成的高召回与低边界精确率。在蒙特克莱尔地图任务语料短片段的人效试验中，有预标注平均 15.16 词/分钟高于无辅助平均 10.22 词/分钟，平均多 4.94 词/分钟，t(5) = 3.70，p = 0.01045，混合效应模型似然比 χ2 = 11.644，p < 0.001，一致指向修改预标注更快。代价是边界支持仅 409 例远少于重音 1189 例，阈值未经充分优化且工具一次仅处理单文件集，正文未报告训练与推理算力成本。

**适用边界与深读导览：** 结论仅在标准美国英语广播新闻训练与地图任务对话短片段改错条件下成立，未验证拉丁裔与非洲裔美国英语变体及大语料批量部署，低边界精确率意味着仍需人工剔除误报而非直接可用。论文未提供可试听的音频演示页，仅提供含源代码、模型、文档与安装使用说明的代码仓库可复现标注流程。欲深究双模型平均与阈值选择、重音与边界性能落差及人效统计细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：双路LSTM分别预测音高与强度0-1分数再平均，并给出三档阈值与问号不确定标记及语言学落点规则。

- 核心优势：在BURNC子集报告精确率召回率F1并在地图任务上以t检验与混合效应模型验证标注速度显著提升。

- 核心优势：代码仓库验证可达且含文档安装说明，CSV中间文件保留支持人工校对后回流重训练形成闭环。

- 主要短板：4.94词每分钟均值差与同句M=4.43并存且原文未解释，存在字面算术出入与小样本均值不稳定。

- 主要短板：未在同一划分下给出AuToBI可比数值且未报告双路平均融合分数，边界精确率仅0.40构成主要代价。

- 主要短板：未披露网络层数隐藏维度损失优化器与算力成本，且一次仅处理单文件集并偶发命名失败需重跑。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Howell-Prosody-Lab/AutoRPT> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：MIT

- 论文所列链接：<https://github.com/timmahrt/praatIO> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 57. [越南语医疗混码语音识别的基准构建与适配策略比较](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-445-15f68d48ab/)

> 英文题目：*[ViMedCSS: A Vietnamese Medical Code\-Switching Speech Dataset & Benchmark](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-445-15f68d48ab/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.6/10 | 技术严谨 6.0/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.445/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.445.pdf)

👥 **作者与机构**

- Tung X\. Nguyen：College of Engineering and Computer Science, VinUniversity, Vietnam；Center for AI Research, VinUniversity, Vietnam
- Nhu Vo：College of Engineering and Computer Science, VinUniversity, Vietnam；University of Technology Sydney, Australia
- Giang\-Son Nguyen：College of Engineering and Computer Science, VinUniversity, Vietnam；Center for AI Research, VinUniversity, Vietnam
- Duy Mai Hoang：College of Health Sciences, VinUniversity, Vietnam
- Chien Dinh Huynh：College of Health Sciences, VinUniversity, Vietnam
- Iñigo Jauregi Unanue：University of Technology Sydney, Australia
- Massimo Piccardi：University of Technology Sydney, Australia
- Wray Buntine：College of Engineering and Computer Science, VinUniversity, Vietnam
- Dung D\. Le：College of Engineering and Computer Science, VinUniversity, Vietnam；Center for AI Research, VinUniversity, Vietnam

📌 **核心摘要**

**问题与瓶颈：** 越南语医疗沟通常以越南语为矩阵语，在句内嵌入英语药名、操作与生物标志物等术语，形成代码转换 (code-switching, CS) 语音。输入为 3-29 s 的连续语音，输出为保留越南语上下文并正确转写英语嵌入片段的文本，错误集中在嵌入岛上。越南语优化模型熟悉矩阵语的语音与风格，句级误差较低，却易错过英语片段；多语言大模型见过更多英语，嵌入片段识别较好，矩阵语句级误差又偏高。现有越南语医疗与多语言评测均未分离总体精度与代码转换片段精度，也缺乏对解码期术语偏置与面向代码转换的适配孰优孰劣的系统比较。误识药名与操作会污染病历与教学材料，因而需要带语言标记与难度分级的公开基准。

**核心思路与方法架构：** 与最接近的通用越南语评测相比，增量是构建每句至少含 1 个医学代码转换术语的 ViMedCSS，并以保留集与 Hard 稀有术语集分离总体与片段精度，同时在同一越南语骨干上对比偏置与适配。构建从 VinUniversity 英越医学词典 Meddict 的 64,232 个条目筛选出 3,203 个在越南语中保留英语或外来词形的术语，以其为查询检索 13,000 余个 YouTube 医学视频并用大语言模型核验越南语标题与医学领域，累计处理 700 余小时音频。每段音频由 Gemini 2.5 Pro 生成带起止时间的转写与候选代码转换句，再经语义过滤去除非越南语或非医学内容，并统一正字法与大小写，最后以 Levenshtein 距离将检测片段对齐到规范词典条目，保留约 34.57 小时、16,576 条、889 个不同术语。语料切分为 3-29 s 话语并做人工对齐抽查，按医学科学、病理与病原体、治疗、营养与诊断 5 个主题划分，再分为训练、验证、测试与仅含出现 1-2 次术语的 Hard 集，用词错率 (Word Error Rate, WER ↓)、字错率 (Character Error Rate, CER ↓)、代码转换区词错率 (code-switched WER, CS-WER ↓) 与非代码转换区词错率 (non-CS WER, N-WER ↓) 联合评测。评测固定 PhoWhisper-Small 为适配骨干，对比解码期动态词表 (Dynamic Vocabulary, DV) 与排序选择 (Rank and Selection, RS)、解码后自适应归一化 (Adaptive Normalization for Code-Switching, AdaCS)、低秩适配 (Low-Rank Adaptation, LoRA) 与语言标识引导的注意力引导 (Attention Guide, AG) 及其组合，偏置词表取自对应划分内的术语。

**关键实验与核心代价：** 在混合测试集上，PhoWhisper-Small 经 AG 微调后 WER ↓ 从 36.31 变为 23.67，CS-WER ↓ 从 62.55 变为 19.50，CER ↓ 从 22.64 变为 14.73，均低于同表同列的冻结模型、DV、RS、AdaCS、LoRA 及其组合。同一方法在 Hard 集上 WER ↓ 从 46.27 变为 33.73，CS-WER ↓ 从 66.01 变为 57.29，仍为该表 Hard 集 WER 最低行，但 Hard 集代码转换片段误差仍高，显示稀有术语泛化有限。LoRA 为次优适配，测试集 WER ↓ 从 36.31 变为 27.13，CS-WER ↓ 从 62.55 变为 30.26，而 DV 与 RS 相对冻结模型仅有微小变化，AdaCS 单用时测试集 CS-WER ↓ 从 62.55 变为 32.91，但 WER ↓ 从 36.31 变为 39.40 且 CER ↓ 从 22.64 变为 28.62，呈现以句级精度换取片段精度的代价。跨骨干对比显示，PhoWhisper-Small 经 LoRA 与 AG 后的测试集总体与片段指标均优于同样适配的 Whisper-Small，例如 LoRA 下测试集 WER ↓ 为 27.13 对 39.96，CS-WER ↓ 为 30.26 对 33.24，AG 下测试集 WER ↓ 为 23.67 对 24.54，CS-WER ↓ 为 19.50 对 20.86。零样本层面，小规模越南语优化降低句级误差，如测试集 WER ↓ 为 wav2vec2-base-vi 的 44.74 对 MMS 的 58.30，PhoWhisper-Small 的 36.31 对 Whisper-Small 的 50.03，而大容量行按原文提取出现 CER ↓ 高于 WER ↓ 等情况，原文如此报告，存在字面算术出入，原文未解释，此处对该部分仅转述文字趋势而不作最优断言。主题细分中，治疗类冻结 CS-WER ↓ 为 73.74，经 AG 变为 27.44，营养类从 53.82 变为 13.85，各主题均以 AG 最低，LoRA 紧随，但医学科学类经 AG 仍为 34.28，诊断类为 44.40，仍为跨主题难点。该工作未报告显著性检验与置信区间，也未使用人工主观听测，这对词错率类客观指标是常规做法，但限制了对微小差距稳健性的判断。

**适用边界与深读导览：** 结论成立于越南语矩阵加英语医学术语的 YouTube 讲座与科普式语音，每句至少含 1 个词典术语且时长 3-29 s，偏置词表取自分划分术语，难以直接推广到自发医患对话、其他语对或涉隐私的临床录音。推理与部署成本、采样率与实时性原文未披露，稀有术语与诊断类长尾仍误差偏高，不宜视为临床可直接部署的转写方案。需深究流水线提示词与 Levenshtein 对齐可查方法章节，需核对消融与跨主题数值可查实验章节的微调表与主题表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：Hard集将其稀有术语全部出现从其余划分移除以防泄漏并保持说话人与主题多样性，泄漏控制扎实。

- 核心优势：同一骨干上对比冻结DV RS AdaCS LoRA AG及其混合并跨骨干与跨主题验证，基线代表性较强。

- 核心优势：每句至少含1个医学代码转换术语的34.57小时16576条语料分离总体与片段精度并设Hard稀有集。

- 主要短板：划分合计32.63小时15820条少于总量34.57小时16576条且大容量行CER高于WER原文未解释。

- 主要短板：解码期偏置词表取自对应划分内术语致测试解码可见测试术语属乐观非开放词表场景。

- 主要短板：仅500条分层抽查约1小时且Cohen kappa为0.65余下33余小时依赖大模型转写标注质量受限。

🔗 **开源资源**

- 论文所列链接：<https://meddict-vinuni.com/> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 58. [同一模板百人朗读：瑞典语平行语料如何做到合法可复现](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-666-509d151d82/)

> 英文题目：*[A Shoal of Voices: Parallel Read Speech from Professional Swedish Narrators](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-666-509d151d82/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[语言技术资源覆盖与适用性](/audio-research-portal/papers/?concept=research_focus.language-resource-coverage)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 5.4/10 | 清晰度 7.0/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.666/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.666.pdf)

👥 **作者与机构**

- Christina Tånnander：Swedish Agency for Accessible Media &#40;MTM&#41;, KTH Royal Institute of Technology
- Jim O’Regan：Swedish Agency for Accessible Media &#40;MTM&#41;, KTH Royal Institute of Technology
- Jens Edlund：Swedish Agency for Accessible Media &#40;MTM&#41;, KTH Royal Institute of Technology

📌 **核心摘要**

**问题与瓶颈：** 语音科学与技术需要来源清晰、法律状态明确且录制条件受控的参考语料，以支撑跨说话人比较、韵律分析与系统评测。当前大规模语音数据多来自众包朗读、议会录音或播客聚合等机会性收集，在内容一致性、录音环境、说话人元数据与版权归属上缺乏控制，难以复用为可解释的评测基准。瑞典语尤其缺少多说话人平行朗读的公开 studio 参考资源，而瑞典无障碍媒体局的有声书生产存量又长期受版权法第 17 条例外约束，无法直接开放。由此瓶颈不在于数据量，而在于如何在合法、可复现的前提下获得内容平行、声学一致的小规模高质量语料。

**核心思路与方法架构：** 与聚合式 found data 路线不同，本文截取瑞典无障碍媒体局自有且无第三方权利的有声书引言信息消息，并以国家研究基础设施 Språkbanken Tal 的三轮接纳流程实现合法开放与可复现整理，保留专业 studio 录音特性而不做增益归一化。流程以 2018 年提取的 123 840 个第二个音频文件为起点，经语言、日期、媒体出版方、消息类型与内容级联过滤后进入接纳管线。管线中文件先经 SHA-256 哈希注册并记录尺寸、格式与编码，再无损转换为单声道 16 位线性 PCM WAV，中性 registry 句柄替代描述性文件名，派生关系写入 provenance registry。本工作不训练声学模型，全流程为离线语料整理，随后以 KB-Swedish Whisper 模型与瑞典语 wav2vec 2.0 模型双路自动语音识别做内容校验与人工校对输入。

**关键实验与核心代价：** 最终发布的 Storspigg–TBI 包含 1 000 个瑞典语音频文件，总时长为 12.7 小时，来自 99 位职业讲述人，覆盖 2010 年至 2018 年生产年份。在同一最终语料分布统计中，以朗读文本数为指标，51 位女性讲述人共朗读 575 条，高于 48 位男性讲述人共朗读的 425 条。每人录音数范围为 1 条至 67 条，平均为 10.10 条，中位数为 5 条。原始文件为单声道 MP3，平均时长为 46 秒，码率统一为 48 kbps，采样率为 22 050 Hz，典藏版已转为同采样率单声道 16 位线性 PCM WAV 并采用无损压缩保存，未做动态范围或幅度归一化。双系统校验在词元级比对插入、删除与替换并累积生成累计识别表，定性观察显示两系统总体高度一致，差异多为标点、数字与词形变体，另有少量因归一化策略不同的结构性失配。主要代价是人工核验转写与时间对齐尚未随本版公开，需等待下一版发布。

**适用边界与深读导览：** 结论成立前提是短时平行信息消息、受控 studio 条件与瑞典语朗读，不覆盖自发对话、长时有声书正文、多语言或噪声远场场景，许可为 CC BY-NC 4.0，不允许商业复用。深读可对照下文方法概述和架构复核级联筛选与三轮接纳细节，以实验结果核对语料分布与转写校验现象，以细节详述确认复现条件与缺失项。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：经外部律所评估并援引GDPR第14条第5b款，以CC BY-NC 4.0经Språkbanken Tal三轮接纳实现合法开放与SHA-256来源注册。

- 核心优势：以123840至5490再等距抽取1000的完整级联计数锁定34-75秒同质集合，单声道22050Hz未做幅度归一化保留原始studio特性。

- 主要短板：双路ASR校验仅定性描述高度一致而无定量指标与版本解码设置，且人工核验转写与时间对齐未随本版公开。

- 主要短板：单人录音数1-67条高度不均衡且仅称受控studio而无麦克风房间后期链路与方言人口学记录。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 59. [加利西亚语男声开放语料 Nos\_Brais\-GL 的设计改进与双模型验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-771-63390c4f25/)

> 英文题目：*[Nos\_Brais\-GL: A FAIR Galician TTS Corpus for Neural Speech Synthesis](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-771-63390c4f25/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.771/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.771.pdf)

👥 **作者与机构**

- Adina Ioana Vladu：Instituto da Lingua Galega
- Antonio Moscoso Sánchez：Instituto da Lingua Galega；Centro Singular de Investigación en Tecnoloxías Intelixentes Universidade de Santiago de Compostela
- Carmen Magariños：Instituto da Lingua Galega；Departamento de Electrónica e Computación
- María Perez Lago：Instituto da Lingua Galega
- Elisa Fernández Rei：Instituto da Lingua Galega

📌 **核心摘要**

**问题与瓶颈：** 加利西亚语属于低资源语言，文本资源相对较好而语音技术明显落后，缺乏可公开复用的高品质文本到语音语料。已有女性单说话人语料 Nos_Celtia-GL 存在句式失衡、感叹与祈使句不足、数字与程式化短语词汇重复以及特定语音语境覆盖不足的问题，而男性声音资源更为稀缺。根本困难在于同时保证录音室级音质、音素与双音素覆盖、陈述与疑问及感叹等韵律多样性、现行正字法与当代用法的代表性，并满足可查找、可访问、可互操作、可重用与开放许可要求。

**核心思路与方法架构：** 与女性前作相比，增量在于新建男性单说话人语料并系统修正文本失衡，同时保留严格的语言学筛选与录音室录音标准。文本先经 Cotovía 前端规范化为字素表示，再分别送入端到端 VITS 模型或非自回归 Matcha-TTS 声学模型加 HiFi-GAN 声码器，最终输出 48 kHz 波形。语料共 16,121 句，正文统计为 168,320 词，摘要写作 168,000 词，约为 18 小时，经 37 名语言学与语音技术专家从清晰度与可懂度、发音准确性、愉悦度、自然韵律与总体评分五个维度选出最优男声，客观上保持约每秒 2.8 词的稳定节奏与 172 Hz 平均基频，并提供原始、剪辑去口噪加首尾 600 ms 静音、归一化至 -10 dBTP 三个版本。

**关键实验与核心代价：** 在 21 句未见挑战集与 34 名听众的 5 点平均意见分 (Mean Opinion Score, MOS, 越高越好 ↑) 评测中，真人录音质量为 4.65 分、自然度为 4.37 分，VITS 合成质量为 3.99 分、自然度为 3.74 分，Matcha-TTS 合成质量为 3.89 分、自然度为 3.38 分，自然度上 VITS 显著高于 Matcha-TTS 而质量差异在 95% 置信水平下不显著。客观自然度预测器 UTMOSv2 (越高越好 ↑) 给出真人 3.66 分、VITS 3.22 分、Matcha-TTS 3.55 分，排序与主观感知完全相反，论文将其归因于以英语数据为主的训练失配。主要代价是疑问、感叹与省略句拉低了整体合成得分，VITS 与真人的合成差距为质量 0.66 分、自然度 0.63 分，大于女性语料的对应差距，作者认为仍需针对该语料调参。

**适用边界与深读导览：** 结论仅在标准加利西亚语男性朗读体、录音室干净条件与字素输入下成立，未覆盖自发对话、情感变化、噪声远场、多说话人与实时部署约束。需要复核文本领域构成、音素统计、录音版本矛盾与双模型评测细节时，可查阅下方方法概述、实验结果与细节详述对应小节，并结合 Zenodo 与 Hugging Face 发布的音频与模型对照试听。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：经37名语言学与语音技术专家五维感知筛选最优男声，并以每秒2.8词与172Hz基频及七元音对立客观验证保证清晰自然。

- 核心优势：16121句多领域文本经Cotovía转写统计达38个音素与947个双音素，其中99.75%双音素至少30例，覆盖数量可核对。

- 核心优势：以VITS与Matcha-TTS双架构对照加34人质量自然度MOS，并保留UTMOSv2排序反转负结果诊断英语训练跨语言失配。

- 主要短板：录音位深同文并写48kHz16位PCM与模数板24位且Zenodo包写24位未解释，正文168320词与摘要168000词存在出入。

- 主要短板：21句测试中感叹与省略等关键类型各仅1句，未报告可懂度或词错率，图注称含95%置信区间却未给数值且跨不同听众直比女性语料绝对MOS。

- 主要短板：未披露训练验证划分、损失权重、调度、模型层数维度及硬件时长解码设置，复现边界不清。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 60. [动态层选择如何提升低资源声调识别效率与精度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-792-72e9f6db70/)

> 英文题目：*[Dynamic Layer Selection for Efficient Tone Recognition in Self\-Supervised Speech Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-792-72e9f6db70/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 5.4/10 | 技术严谨 6.3/10 | 实验充分 7.2/10 | 清晰度 6.6/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.792/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.792.pdf)

👥 **作者与机构**

- Saint Germes B\. BENGONO OBIANG：机构信息未能从会议 PDF 纯文本可靠映射
- Norbert TSOPZE：机构信息未能从会议 PDF 纯文本可靠映射
- Paulin MELATAGIA YONTA：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 声调语言依靠基频轮廓等韵律线索区分词义，Yoruba 语中 Kí、Ki 与 Kì 仅因声调不同而语义相异，漏识声调会直接损害识别可用性。非洲多数声调语言标注稀缺，Yoruba 可用标注原为 4 小时、清洗后约 3.3 小时，Yemba 原为 3420 条约 47 分钟、清洗后保留 2012 条，依赖音节级强制对齐与手工 F0 特征的传统路线难以推广。前人工作显示 Wav2vec 2.0 表示可将 Yoruba 的 TER 从 19.45% 降至 17.72%，但仅使用预训练模型最后层输出，而下层偏向说话人与声学细节、上层偏向语义内容，中间层的音位与韵律信息反而被稀释，因而在声调任务上存在表示错配。

**核心思路与方法架构：** 本文实质增量在于保留 SSA-HuBERT 编码器与双向 RNN 加 CTC 解码器不变，将单取第 12 层改为对 13 层表示的可学习加权求和。SSA-HuBERT 按 HuBERT-base 配置含 12 层 Transformer，约 90 M 参数，在近 60000 小时来自 21 种非洲语言与方言的无标注语音上经两轮掩码预测与聚类伪标签预训练，本文使用包含输入嵌入在内的 13 层表示。每层配可学习标量权重，经温度 T 为 1.0 的 Softmax 归一化后合并为单路表示，再送入双向 GRU 拼接前后向状态并经线性层输出声调类别对数几率，最后由 CTC 处理变长对齐与空白帧并以束搜索解码。编码器与层权重及解码器联合端到端微调且无冻结层，训练中辅以加性噪声与时间掩膜及 ±5% 音高扰动，该设计使模型自动偏向富含声调线索的中间层而无需为每层单独训练。

**关键实验与核心代价：** 在 Yoruba 连续语音与 Yemba 孤立词条件下，以 TER 越低越好 ↓ 为主指标，动态加权组合相对最后层基线在 Yoruba 上从 15.66% 变为 12.46%，原文报告相对改进 20.4%，在 Yemba 上从 30.04% 变为 25.29%，原文报告相对改进 15.8%，两组结果同时低于各自单层对照中表现最好的行 12.84% 与 25.37%。误差分析显示 Yoruba 删除错误相对减少 20.3% 且替换错误相对减少 22.5%，中声调准确率从 88.80% 变为 91.92%，Yemba 删除错误相对减少 54.5% 且句子错误率下降 20.5%，中声调准确率从 69.40% 变为 77.60%，以上均为客观编辑距离统计，论文中未安排人工主观听测。代价方面单次联合训练相对 13 次单层训练在 Yoruba 上从 37.05 小时变为 3.33 小时，原文报告节省 91.0%，在 Yemba 上从 28.60 小时变为 2.22 小时，原文报告节省 92.2%，存储从约 6.1 GB 变为 468 MB，原文报告节省 92.3%。

**适用边界与深读导览：** 结论成立依赖 Africa-centric 预训练覆盖相关韵律模式、16 kHz 输入与 CTC 免对齐假设，且仅在上述两种数据规模与孤立词加连续语音组合下验证，未覆盖其他语系、大规模数据、冻结编码器、温度调优或实时流式与推理时延场景，论文中未提供可核对的在线演示。需深究加权公式与 CTC 目标及权重分布与误差细分，可查阅下方方法概述和架构中公式含义与数据流说明，以及实验结果中原表数值与适用范围讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：动态加权在Yoruba上从15.66%降至12.46%相对改进20.4%，Yemba上从30.04%降至25.29%，均低于单层最优行12.84%与25.37%。

- 核心优势：单块V100实测单次训练3.33小时与2.22小时相对13次枚举节省91.0%与92.2%，存储从约6.1GB降至468MB。

- 核心优势：对含输入嵌入的13层表示逐层独立训练，揭示第6至9层中间层明显优于早层与晚层的U形分布规律。

- 主要短板：编码器全程端到端微调且无冻结对照，增益混合编码器适应与层加权贡献且温度固定T为1.0未调优。

- 主要短板：无置信区间与显著性检验，Yemba相对单层最优仅从25.37%到25.29%的小幅增益恐受小样本噪声主导。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 61. [小分块流式识别如何用历史语义补齐缺失的未来](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-803-394d446e87/)

> 英文题目：*[SENS\-ASR: Semantic Embedding Injection in Neural\-transducer for Streaming Automatic Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-803-394d446e87/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.6/10 | 技术严谨 6.9/10 | 实验充分 5.4/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.803/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.803.pdf)

👥 **作者与机构**

- Youness Dkhissi：机构信息未能从会议 PDF 纯文本可靠映射
- Valentin Vielzeuf：机构信息未能从会议 PDF 纯文本可靠映射
- Elys Allesiardo：机构信息未能从会议 PDF 纯文本可靠映射
- Anthony Larcher：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 流式自动语音识别要求在音频流未结束前即开始转写，模型只能利用有限历史与当前块，无法像离线系统那样使用完整未来上下文。现有路线多采用因果掩码或块内全注意力，前者随延迟收紧性能下降明显，后者改善了块首帧却无法补偿块尾帧缺失未来信息，而引入真实前视又会增加等待延迟与相邻块重复编码开销。已有研究指出音频帧嵌入以声学信息为主而语义信息不足，循环神经网络换能器对长距离语言建模能力较弱，通常依赖外部语言模型重打分弥补，近期将大语言模型直接接入核心又存在公开测试转写可能已进入预训练语料的污染质疑。

**核心思路与方法架构：** 与最接近的块式循环神经网络换能器基线相比，本文保留编码器、预测器与联合网络结构，增量在于增加一个实时语义上下文模块，以蒸馏方式从过去声学帧历史生成语义向量并拼接到当前帧嵌入中。沿单条流式样本看，输入按固定长度 s 切块为帧序列 \(X\)，编码器以块注意力对当前块及过去块生成帧嵌入 \(h^{(\gamma)}_i\)，其中 \(\gamma\) 为块索引，\(i\) 为块内帧索引；上下文模块取过去 \(P\) 个块的帧嵌入，经注意力池化与 3 层 Transformer 解码器加 768 维线性投影压缩为单块共享向量 \(C^{(\gamma)}\)，再与本块每个 \(h^{(\gamma)}_i\) 拼接后同预测器输出一起送入联合网络解码。训练目标为 \(L_{SENS-ASR} = L_{RNN-T} + \alpha L_{MSE}\)，其中 \(L_{RNN-T}\) 为标准换能器损失，\(L_{MSE}\) 为上下文输出与教师句嵌入的均方误差，\(\alpha\) 取 0.2，教师为在训练集转写上经复述对微调的 MPNet，推理时教师与大语言模型均不参与，保持流式增量计算，训练采用动态块训练以兼顾流式与离线推理。

**关键实验与核心代价：** 在 LibriSpeech 960 小时与 TEDLIUM-2 207 小时上以词错率（WER ↓）评估，贪婪解码且无外部语言模型重打分，单次动态块训练模型在多种推理块大小下测试。小块条件下 SENS-ASR 的 WER 低于同条件循环神经网络换能器基线：LibriSpeech test-clean 160 ms 从基线 7.55% 降低为 SENS-ASR 7.21%，test-other 160 ms 从 18.34% 降低为 17.89%，TEDLIUM-2 160 ms 从 16.52% 降低为 15.60%；论文同时报告自助法 1,000 次抽样在 2.5 与 97.5 分位数间计算的置信区间，如 test-clean 160 ms 基线为 [7.24;7.87] 而 SENS-ASR 为 [6.89;7.53]，后者整体低于前者但重叠较多。本文为识别任务，未涉及 MOS 与 UTMOS/DNSMOS 等听感代理指标。大块与全上下文无实质收益：test-other 1,280 ms 从 8.39% 升高为 8.55% 而高于基线，test-clean 全上下文从 2.90% 升高为 2.93%，TEDLIUM-2 全上下文均为 8.33%。误差分析显示 160 ms 下插入数从 507 降低为 403，删除数从 374 降低为 370，替换数从 3,091 降低为 3,020。代价方面，针对单一块大小单独训练可进一步降低 WER，如 160 ms 专用训练达 4.58%，但需为每种块大小重复训练且对未见块大小鲁棒性下降；原文未提供 RTF 或实测延迟，低延迟收益仅以小块 WER 间接体现。

**适用边界与深读导览：** 结论仅在英语朗读与演讲小块流式条件下成立，大块、全上下文、其他语言与不同语言结构未验证，实际部署中的延迟、吞吐与显存代价未测量。作者已声明 Mistral 7B 预训练语料未完全公开，存在测试集污染理论风险，实验中将其限制于离线复述生成且微调仅用训练集转写，推理不使用教师与大语言模型。欲深究注意力池化上下文模块、复述过滤与三元组构造及动态块掩码构造，可查阅下方方法概述和架构与实验结果中对应公式与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：从过去P个块经注意力池化与3层Transformer解码器蒸馏语义向量并拼接到帧嵌入，推理无需教师与大模型保持流式增量。

- 核心优势：在LibriSpeech与TEDLIUM-2双公开集160ms小块下一致降低WER并报告1000次自助法置信区间与插入删除替换误差分解。

- 核心优势：主动声明Mistral预训练语料未完全公开的污染理论风险并将大模型限于离线复述且推理不使用教师，缓解措施明确。

- 主要短板：缺上下文模块、α取值与池化方式的直接消融且各组置信区间重叠较多未做显著性检验，无法分离语义增益来源。

- 主要短板：宣称低延迟流式补偿却未提供RTF、前瞻延迟与硬件规格实测，低延迟收益仅以小块WER间接体现。

- 主要短板：专用块大小训练表述存在字面出入，正文称训练320ms和640ms模型紧接又给出160ms训练达4.58%，口径自相矛盾。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Orange-OpenSource/sens-asr> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/luferrer/ConfidenceIntervals> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 62. [同样录几小时，为何效果差出一截：低资源任务语音数据集的重叠度检验](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-240-2789b39fac/)

> 英文题目：*[Creating Task\-Specific Speech Recognition Datasets from Scratch for Low\-Resource Languages: Assessing the Impact of Token Sequence Overlap](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-240-2789b39fac/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.4/10 | 技术严谨 5.7/10 | 实验充分 6.7/10 | 清晰度 6.9/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.8/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.240/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.240.pdf)

👥 **作者与机构**

- Adwoa Asantewaa Bremang：Ashesi University, Ghana
- Dennis Asamoah Owusu：Ashesi University, Ghana
- Victor Kow Quagraine：Ashesi University, Ghana
- Leanne M\.M\. Annor\-Adjaye：Ashesi University, Ghana

📌 **核心摘要**

**问题与瓶颈：** 本文面向低资源语言的任务相关语音识别，输入为 16 kHz 采样语音，输出为对应文字转写，目标是用仅数小时的标注语音微调大规模预训练模型以支撑农业、金融与医疗等场景的母语语音交互。现有低成本思路多假设已存在大规模无标注目标语音池并从中挑选待标注音频，其在加纳语言等实际场景中并不成立，常需从零决定让人录制哪些句子。直觉做法是让训练文本尽量覆盖任务所需的词与字符序列，但该直觉缺乏验证，且同一采集时长下不同内容的数据集可能带来不同效果。论文因此追问在合理构建的同等规模数据集中是否存在实质性能差异，以及词序列重叠是否为决定因素。

**核心思路与方法架构：** 与基于已有音频池挑选标注的主流路线不同，本文保留 wav2vec large lv60 预训练骨干的微调范式，改变量仅为从零设计的训练文本与说话人组合，并以随机种子控制的重复试验直接度量同等规模下的差异。每种语言重复 45 次试验，每次按试验编号设定随机种子打乱训练池并取 60% 子集，再按 80% 训练与 20% 验证划分，音频统一重采样至 16 kHz 并清洗特殊字符与空转写。每种语言的各试验模型均在同一测试集上评测，Twi 在自建 Alpha 测试集上评测，以隔离数据集内容的影响。论文未说明编码器冻结与更新边界、优化器与学习率等超参，整体为离线微调与离线评测，未涉及流式约束，该设计直接检验内容选择而非模型结构是否为性能波动根因。

**关键实验与核心代价：** 在 Twi 的 Alpha 数据集测试集上，45 个同规模微调模型词错率 (Word Error Rate, WER ↓) 从 64.40% 变为 74.88%，原文报告极差为 10.48%；在 Lingala 测试集上 WER 从 32% 变为 35.89%，原文报告极差为 3.89%，同等采集量下较差试验的错误率高于较优试验。针对选取的最优与最差试验的词、字符二元组、三元组与四元组重叠分析显示，训练中出现更多次却在预测中表现更差或持平的情形多于出现更多次且预测更好的情形，字符层面在两种语言中同样成立。论文未开展人工主观听测，WER 与字符错率 (Character Error Rate, CER ↓) 均为自动指标，图示给出 CER 趋势但正文未提供可核对的 CER 数值区间。全部 90 个模型在 Quadro RTX 6000 GPU 上微调，论文未披露训练时长、参数更新量、实时率或推理时延，计算代价仅能确认重复微调本身开销较大。

**适用边界与深读导览：** 上述结论成立于 4 小时量级 Twi 自建数据与 Mendeley Lingala 数据、60% 随机子采样与同一 wav2vec large lv60 微调流程之内，未验证更大数据量、音素层面重叠或跨任务泛化是否仍成立。论文未提及可试听的音频演示页，农业与金融等部署场景中的噪声、口音与说话人变化亦未在评测中覆盖。欲深究预处理与划分细节可查阅方法概述和架构，欲核对词例与四种重叠情形的计数可查阅实验结果，欲了解音素缺失与算力限制可查阅局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：新建4小时42位说话人134句Twi Alpha数据集，取自小说对话并经IRB审批与知情补偿，数据治理较扎实。

- 核心优势：每语言45次同规模随机子集重复试验并在同一测试集评测，量化Twi极差10.48%与Lingala极差3.89%。

- 核心优势：对词与字符二元组三元组四元组统计四种重叠情形计数，多层级一致支持重叠非主因的反直觉结论。

- 主要短板：仅分析最优与最差两个试验而未利用全部45次分布，缺乏显著性说明与统计检验支撑。

- 主要短板：未交代训练与测试说话人是否独立，也未说明60%子集具体小时数与测试集划分构成，存在泄漏控制缺口。

- 主要短板：仅披露数据来源预处理模型名称与GPU型号，缺优化器学习率冻结边界轮数与解码配置，复现信息缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://adr.ashesi.edu.gh/datasets/26> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 63. [七小时自然访谈加控制朗读 标准泰语社会语音学语料库的建设与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-247-99209ca61e/)

> 英文题目：*[The Chulalongkorn Corpus of Spoken Thai &#40;CCOST&#41;](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-247-99209ca61e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.6/10 | 技术严谨 6.1/10 | 实验充分 5.2/10 | 清晰度 7.1/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.8/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.247/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.247.pdf)

👥 **作者与机构**

- Pittayawat Pittayaporn：Chulalongkorn University
- Cathryn Yang：SIL and Payap University
- Sujinat Jitwiriyanont：Chulalongkorn University
- James Kirby：Ludwig Maximilian University of Munich

📌 **核心摘要**

**问题与瓶颈：** 研究对象是标准泰语 (Standard Thai) 口语中的声调与辅音变异，输入为访谈诱发的自发语音以及朗读词表与句子的受控语音，输出为带时间对齐的正字法、词、音节、音段与调位 (toneme) 标注，以支撑按年龄、性别与地域背景分组的个体与群体比较。现有泰语口语资源多为朗读语音或仅服务于自动语音识别 (automatic speech recognition, ASR)，缺少音素层面的自发语音标注，而转写与对齐工作量大，致使非汉语声调语言在连续语流中的社会声调学 (sociotonetics) 研究长期缺乏生态有效的证据。

**核心思路与方法架构：** 与仅提供朗读或缺少音素级标注的已有泰语语料相比，本文的实质增量是同步采集访谈自发语音与两类朗读材料，并以半自动识别加人工校对构建多层级标注链路，沿用外部成熟对齐工具而不重新训练声学模型。单条样本以 44.1 kHz 采样率、16 位量化的 PCM 波形进入链路，先经浏览器编辑器 OCTRA 中的 Google Speech-to-Text 生成泰语正字法初稿并人工校对不流利标记 ` <usb>` 与停顿标记 ` <p :>`，再串行经过巴伐利亚语音档案馆网络服务的 CHUNKPREP 分块、字素到音素转换 (grapheme-to-phoneme, G2P)、慕尼黑自动切分系统 (Munich Automatic Segmentation System, MAUS) 对齐与 PHO2SYL 音节化。输出为 Praat 可读的 TextGrid，包含正字法词 (ORT)、规范词发音 (KAN)、规范音节切分 (KAS)、语音段 (MAU)、音位音节 (MAS) 与话语转写 (TRN) 共 6 个层级，音段采用 XSAMPA，声调以 _1 至 _5 对应中、低、降、高、升五类，随后由受过训练的泰语母语者校对边界、声调与变体实现。

**关键实验与核心代价：** 在以 signal-to-noise ratio (SNR) 分级的共 12 小时标注语音中 A 级占总时长 65% 高于 B 级 28% 并高于 C 级 7%，表 1 % Total dur. 列下访谈任务 A 级为 38.8 高于 B 级 17.3 并高于 C 级 4.5，对应标注时长分别为 278 分钟、124 分钟与 32 分钟。音频质量评估在 Praat 脚本以平均语音与噪声强度差计 signal-to-noise ratio (SNR) 的同一口径下，SNR < 10 dB 的录音被标记为低质，SNR 高于 10 dB 的录音则予以保留，语音与噪声划分另以低于峰值强度 25 dB 为界。适用性验证仅取词表朗读中元音或响音结尾的单音节，在 5 位 44 岁至 53 岁大曼谷地区女性说话人中共保留 1,910 个有效词例，A 级 3 人与 B 级 2 人的基频 (fundamental frequency, F0) 轨迹经每 5 毫秒提取、100 Hz 至 500 Hz 音高范围估计并按说话人 z 分数归一化后，均与已有标准泰语五声调描述定性一致，未报告可核对的数值差异、统计检验或人工主观听测对比。主要代价是人工校对与访谈组织成本高，访谈语音每人 5 分 17 秒至 19 分 42 秒不等，均值 8 分 52 秒，中位数 8 分 24 秒，标准差 2.85（原文未注单位），且 49 人中有 25 人使用同一词表顺序 A，疲劳与启动效应未得到控制。

**适用边界与深读导览：** 结论成立前提是所有说话人被要求使用标准泰语，地域背景仅用于分组比较而不代表方言发音，B 级录音可用于声调分析的证据仅限中年女性朗读单音节的 F0 形态，辅音对齐精度与自发语流中的噪声影响尚未量化。深读可查阅第 2 节的受试者构成、访谈提纲与录音流程，第 3 节的信噪比分级、朗读速度分级与 MAUS 层级定义，第 4 节表 1 的质量与任务分布，以及第 5 节图 3 的分级 F0 轨迹与筛选条件，以核验标注规范与验证范围。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同步采集访谈自发与206词表25句子受控语音，49人12小时含约7小时自发并记录年龄性别地域元数据，覆盖完整。

- 核心优势：输出ORT/KAN/KAS/MAU/MAS/TRN六层TextGrid，采用XSAMPA加_1至_5调号并显式标注擦化与复辅音省读等变体。

- 主要短板：适用性验证仅限5位44至53岁大曼谷女性朗读元音响音尾单音节1910词例定性目视，无统计检验与F0数值，不可外推至其他人群任务。

- 主要短板：49人中25人共用词表顺序A未控制疲劳启动效应，且无正式标注一致性度量，协议控制存在明显缺口。

- 主要短板：未提供ASR配置MAUS版本参数与转写指南全文及一致性度量，复现链条存在关键细节缺失。

🔗 **开源资源**

- 论文所列链接：<https://doi.org/10.5281/zenodo.17366698> → <https://zenodo.org/records/17366698> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 64. [歌曲能否帮助哈萨克语识别：小规模歌词混合微调的实证解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-431-1617efef57/)

> 英文题目：*[Using Songs to Improve Kazakh Automatic Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-431-1617efef57/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.6/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.431/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.431.pdf)

👥 **作者与机构**

- Rustem Yeshpanov：Independent Researcher, Astana, Kazakhstan

📌 **核心摘要**

**问题与瓶颈：** 哈萨克语自动语音识别以语音波形为输入、以哈萨克语文本为输出，依赖大规模转写语料实现稳健识别，但该语言仍属低资源语言，1,128 小时 KSC2 规模远超多数场景可得条件。歌曲录音质量较高且歌词可作近似转写，因而被假设为可补充常规语音的语言无关数据源。直接使用歌曲面临根本失配，背景音乐残留改变信噪条件，非会话韵律与元音拉长及重复改变时长与音素分布，导致声学与语言模型同时偏离朗读语音，其净收益只能实证检验。

**核心思路与方法架构：** 核心洞察是以少量行级歌曲语音放大已有小语音语料的适配价值，而非以歌曲替代常规语音。第一步做歌曲数据链，来自 YouTube 的 195 首歌曲经 Spleeter 人声分离后经人工试听筛除不可懂片段，歌词经人工校对保留原始大小写与标点，再经 Audacity 人工对齐切分为 3,013 个行级音频文本对，共约 4.5 小时，平均 5.4 秒，覆盖 36 位艺人并附艺人、歌名与起止时间戳。第二步做混合微调，以 Whisper Large-V3 Turbo 为基座，该变体将解码层从 32 层减至 4 层，在歌曲与 0.7 小时 CVC 训练集、11.8 小时 FLEURS 训练集的 7 种单独与混合组合下以 5×10-6 初始学习率微调，以 CVC 与 FLEURS 验证集监控泛化。第三步做双制式离线评测，在 CVC、FLEURS 与 KSC2 三个测试集上同时计算保留大小写标点的原文形指标与统一小写去标点的归一化指标，以消除转写惯例差异，原文未说明参数冻结范围与流式约束。该链条直击根因，人工对齐与归一化评测隔离时长与格式失配，混合训练让朗读语音锚定声学与语言分布，歌曲仅提供互补的音素与韵律变体。

**关键实验与核心代价：** 在 CVC 测试集上，三元混合 Songs + CVC + FLEURS 的归一化词错率（WER，越低越好 ↓）从 Turbo 零样本基线的 47.7% 变为 27.6%，低于同期单源与双源组合，为该列最低，同时归一化字错率（CER，越低越好 ↓）从 23.8% 变为 6.5%。在 FLEURS 上三元混合从 21.0% 变为 11.8%，与 Songs + FLEURS 和 CVC + FLEURS 持平为并列最优，而歌曲单用从 21.0% 变为 23.7%，高于基线呈现退化。在 KSC2 上三元混合从 81.2% 变为 39.3%，约为基线一半但仍高于 1,128 小时 KSC2 上限模型的 9.3%，原文形指标亦从 CVC 的 70.6% 变为 32.0% 且从 FLEURS 的 38.0% 变为 19.5%。主导收益来自混合而非单源，继续在 KSC2 上限模型上微调则普遍遗忘，三元混合在 KSC2 上从 9.3% 变为 16.3%，高于基线，全部微调在单张 NVIDIA RTX 3090 GPU 上合计约 25 美元计算成本，原文未披露推理时延与吞吐。

**适用边界与深读导览：** 结论仅在小规模歌曲与小语音语料混合适配范围内成立，未覆盖会话与广播全域稳定迁移，歌曲单用与大语料上限后的继续微调均出现退化，且歌曲录音未经艺人明确授权，数据集以门控非商业许可发布，直接部署存在法律与伦理障碍。合成歌曲与公共领域摘录被列为未来替代路径但未经验证，方法细节可查下方方法概述和架构章节，定量对比与分域退化可查实验结果章节表格与相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：三元混合在CVC上从47.7%降至27.6%为全表最低，在FLEURS与KSC2上以11.8%与39.3%并列最优且含七组合系统对照。

- 核心优势：以195首36位艺人3013对4.5小时行级人工对齐数据并附艺人歌名时间戳，转写规范与预处理披露细致。

- 主要短板：全部定量对比无显著性检验与置信区间，且无Spleeter开关消融，统计严谨性存在明确缺口。

- 主要短板：歌曲录音未经艺人明确授权且以门控非商业许可发布，直接部署存在法律与伦理障碍。

- 主要短板：结论称发布摘录不超过10秒而表1最长达17.0秒，存在字面出入且原文未作解释。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 65. [J\-CHAT 如何以全自动流程构建 76,036 小时日语对话语音](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-444-f5d0247886/)

> 英文题目：*[J\-CHAT: Japanese Large\-scale Spoken Dialogue Corpus for Spoken Dialogue Language Modeling](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-444-f5d0247886/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 5.6/10 | 技术严谨 5.5/10 | 实验充分 7.2/10 | 清晰度 5.4/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.3/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.444/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.444.pdf)

👥 **作者与机构**

- Wataru Nakata：The University of Tokyo, Japan
- Kentaro Seki：The University of Tokyo, Japan
- Hitomi Yanaka：The University of Tokyo, Japan
- Yuki Saito：The University of Tokyo, Japan
- Shinnosuke Takamichi：The University of Tokyo, Japan；Keio University, Japan
- Hiroshi Saruwatari：The University of Tokyo, Japan

📌 **核心摘要**

**问题与瓶颈：** 口语对话系统需从多人交替的连续对话语音直接学到连贯且富有表现力的回应语音，训练需要数万小时洁净、多样并保留跨轮语义连贯与轮替动态的对话语音。现有资源难以兼备规模、自发性与对话结构，STUDIES 为 8.2 小时棚录脚本对话，DailyTalk 约 20 小时，CallHome-JP 为 49 小时电话自发对话但规模不足，Fisher 约 2k 小时但不开放，Seamless Interaction 超 4k 小时但依赖人工棚录而难以跨语言复制，LibriTTS 585 小时与 GigaSpeech 33k 小时按短句切分而丢失对话上下文。野外 YouTube 与播客虽量大却混杂音乐、独白与背景音乐，而既有自动流程多面向识别或合成做短句级切分，缺乏对话级抽取与去噪机制，这是规模化构建的根本障碍。

**核心思路与方法架构：** 与最接近的短句级野外采集路线相比，本文增量在于保留野外可扩展采集的同时改为对话单元过滤、说话人日志驱动的对话切分与语音增强去噪，全程自动化且宣称与语言无关，沿用以维基标题检索 YouTube 的思路并新增播客源以提高对话占比。一条采集音频先经 Whisper 语言识别保留日语概率 \(p\) 超过 0.8 的部分，再经 PyAnnote 说话人日志得到带说话人编号的轮次，按 5 秒以上间隔切分为对话并剔除单说话人时长占比超过 80% 的独白，仅保留含 2 个及以上说话人编号的对话，随后用 Demucs 去除背景音乐，最后用 reazonspeech-nemo-v2 生成带对齐的转写。建成 J-CHAT 共 76,036 小时与 5,424,514 个对话，其中 YouTube 子集 11,017 小时与 1,015,109 个对话，播客子集 65,019 小时与 4,409,405 个对话，平均时长 50.23 秒、平均 10.10 个轮次与 3.14 个说话人。构建所用识别、日志与增强模型论文未说明微调，推断为直接使用公开预训练权重，仅为验证训练离散化单元、声码器与对话语言模型，流程为离线批处理。该设计直击根因，对话级保留维持上下文连贯与轮替，多域野外数据带来自发性与话题覆盖，去噪提升可合成性。

**关键实验与核心代价：** 在 J-CHAT 划分上验证对话生成式口语语言模型 dGSLM，设置以测试集前 5 秒提示预测后 25 秒，波束宽度为 5，左通道合成 JVS001 男声而右通道合成 JVS002 女声，由 60 名日语母语听众每人评 8 个样本，给出自然度与有意义性 MOS（平均意见分，越高越好 ↑）。自然度上重合成上限为 2.55 ± 0.18，dGSLM-J-CHAT 为 2.28 ± 0.19，高于 dGSLM-YouTube 的 1.44 ± 0.13 与 dGSLM-podcast 的 1.44 ± 0.13，有意义性上对应为 2.48 ± 0.18、2.18 ± 0.19、1.56 ± 0.14 与 1.52 ± 0.13，完整数据模型在两项上均高于两个单源模型但仍低于重合成，且 YouTube 与播客模型间无统计显著差异。声学洁净度以 NISQA（非侵入式语音质量评估，越高越好 ↑）衡量，STUDIES 为 4.01，J-CHAT 播客子集为 2.99，YouTube 子集为 2.37，CallHome-JP 为 1.98。话题多样性以平均成对余弦相似度衡量，数值越低表示越多样，CallHome-JP 为 0.6164，STUDIES 为 0.5186，播客子集为 0.3457，YouTube 子集为 0.2390。关键消融显示多源合并优于单源，而播客对话数约为 YouTube 的 4 倍仍未拉开差距，说明单纯扩量不足以提升性能。代价为 dGSLM 训练用 32 张 NVIDIA V100 GPU 训练 100,000 步，声码器用 4 张 NVIDIA V100 GPU 训练 2 天，生成对话偶发缺乏连贯。本文仅报告人工 MOS，未用 UTMOS（自动平均意见分预测，越高越好 ↑）或 DNSMOS（深度噪声抑制平均意见分，越高越好 ↑）等神经代理指标对照。原文对训练、验证、测试与其他划分的时长表述原文如此报告，存在字面算术出入，原文未解释。

**适用边界与深读导览：** 结论成立限于日语 YouTube 与播客野外对话，经去噪但洁净度仍低于棚录，仅以 dGSLM 一种架构验证，未覆盖其他语言、电话信道或实时交互部署。数据集以 CC BY-NC 4.0 限信息分析用途发布，源元数据已匿名化并提供退出机制，不可用于娱乐或内容再分发。读者可在数据集页对照试听重合成与生成样本以感知自然度与连贯性差距，深究对话切分阈值与数据流可查阅下方方法概述和架构，话题与音素多样性可视化及 MOS 细节可查阅实验结果，超参与训练配置可查阅细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：建成76036小时与5424514个对话，规模超CallHome-JP千倍并保留对话级上下文与轮替结构。

- 核心优势：以60名母语听众每人8样本MOS附95%置信区间对比全量与单源模型及重合成上限，并如实报告单源间无显著差异。

- 主要短板：划分时长字面算术出入，YouTube合计差约34.6小时、播客差约7151.2小时且other无对应数值原文未解释。

- 主要短板：宣称自动化与语言无关可跨语言复制，却仅以日语YouTube与播客实例验证，未覆盖其他语言与信道。

- 主要短板：仅做多源合并对比单源，未消融Demucs去噪与日志切分阈值等核心组件且多样性可视化无统计检验。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 66. [匿名化失语症语音能否兼顾隐私与识别改进](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-446-0c25986849/)

> 英文题目：*[Towards Privacy\-Preserving Fine\-Tuning: Anonymization of Aphasic Speech for Effective ASR](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-446-0c25986849/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人匿名化](/audio-research-portal/papers/?concept=task.anonymization)；[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 5.8/10 | 技术严谨 7.3/10 | 实验充分 6.2/10 | 清晰度 6.7/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.446/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.446.pdf)

👥 **作者与机构**

- Sebastian Hofstetter：Faculty of Computer Science and Mathematics, OTH Regensburg, Germany
- Timo Baumann：Faculty of Computer Science and Mathematics, OTH Regensburg, Germany

📌 **核心摘要**

**问题与瓶颈：** 失语症语音亚型多且严重度差异大，通用自动语音识别在典型语音上训练，遇到失语症语音即出现领域偏移而难以泛化。病理语音属于可识别个人的生物特征数据，受严格数据保护限制，可公开失语症语音稀缺，直接制约面向失语症者的语音识别微调。本文使用约 132 小时来自 425 位个体的 AphasiaBank 英语子集，根本瓶颈在于缺乏可共享又保隐私的数据机制，而非单纯模型容量不足。

**核心思路与方法架构：** 直觉是用基于信号的 McAdams 共振峰偏移隐藏说话人特征，同时保留可供识别微调的语言内容，以隐私换可用数据。处理先按人工对话文本时间戳切片并保留自然停顿，再经语音活动检测与四分位距法滤除过长段间静音并将边界静音统一为 250 ms，接着以线性预测编码估计共振峰并按每条随机抽样的 0.5 至 0.9 系数偏移频谱，最后送入卷积编码器加 Transformer 上下文网络与线性映射并以联结时序分类损失微调 wav2vec2.0 得到转写。隐私侧用在 VoxCeleb1 与 VoxCeleb2 上预训练且未在失语症或匿名数据上再微调的 ECAPA-TDNN 提取说话人嵌入并以余弦相似度做文本无关验证，沿用未保护、无知与懒知情三种攻击条件，全程遵循说话人无关划分。

**关键实验与核心代价：** 在 81 位未见说话人共 14103 条的测试集上，词错误率（Word Error Rate, WER，越低越好 ↓）从原始音频加预训练模型的 62.8 降低至匿名音频加微调模型的 51.4，表格框选相对增益为 +18.0%，Wilcoxon 配对检验显著而效应量中等。隐私侧以 50 次自举平均的等错误率（Equal Error Rate, EER，匿名希望越高越好 ↑）衡量，未保护基线为 2.83，无知攻击升至 21.0，懒知情攻击升至 15.3，对应隐私增益分别为 +640% 与 +440%，配对 t 检验均显著。主导收益来自失语症数据微调本身，原始音频微调增益为 +33.0%，匿名音频微调增益为 +41.0%，而匿名代价为预训练模型下 -38.9% 与微调模型下 -22.4% 的词错误率回升。McAdams 系数与逐条词错误率增量呈小而显著的负单调相关，Spearman 相关系数为 -0.1714，系数从 0.9 降至 0.7 与从 0.7 降至 0.5 的退化增幅分别为 66.5% 与 116%，呈非线性加速。

**适用边界与深读导览：** 结论仅在英语 AphasiaBank 子集及所用单一验证与识别模型组合下成立，未覆盖多语言、低资源语言、重度亚型公平性、半知情等更强攻击、深度学习匿名方法及病理特征保留等其他效用定义，也未评估匿名数据长期面对更强说话人验证模型时的隐私衰减。想深究线性预测编码共振峰偏移与超参可查方法与实现小节，想核对自举分布、显著性检验与系数分箱趋势可查结果表格与趋势图，想复现划分与清洗规则可查细节详述与开源仓库说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：基于信号的McAdams共振峰偏移结合留说话人分层划分，在425人约132小时异质失语症语料上实现可验证的隐私效用对照。

- 核心优势：81位未见说话人14103条上匿名微调词错误率51.4%显著优于原始预训练62.8%，无知与懒知情等错误率升至21.0%与15.3%并附50次自举与显著性检验。

- 核心优势：保留自然停顿病理价值并用语音活动检测加四分位距法去除8.7%异常块，统一250ms边界静音与逐字转写清洗，设计细致自洽。

- 主要短板：McAdams系数与逐条词错误率增量Spearman相关仅-0.1714属小效应观察性相关，却据音频质量理论链推测因果且未控制录音质量与严重度混杂。

- 主要短板：仅英语中轻度偏多与60%男性偏斜，未做分亚型分严重度公平分解，未覆盖半知情更强攻击与深度匿名及GE2E与Whisper对照，效用仅用词错误率衡量。

- 主要短板：优化器、模型维度、解码设置与硬件型号时长在正文未说明，仅称代码仓库含软硬件信息，复现关键配置缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 67. [普通话英语平行访谈语料如何连接发音与语言态度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-468-04695fd9ce/)

> 英文题目：*[Introducing MELI: The Mandarin\-English Language Interview Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-468-04695fd9ce/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)
- **科学主题**：[社会语音学](/audio-research-portal/papers/?concept=scientific_topic.sociophonetics)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 5.2/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.468/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.468.pdf)

👥 **作者与机构**

- Suyuan Liu：Department of Linguistics, University of British Columbia
- Molly Babel：Department of Linguistics, University of British Columbia

📌 **核心摘要**

**问题与瓶颈：** 普通话区域变体、普通话口音英语及双语者跨语言动态研究需要同一批说话人在可比任务与录音条件下分别提供普通话与英语声学样本，并关联其语言态度陈述。现有普通话语料多以朗读为主，地域变体记录与音段级标注有限，且多为自动语音识别优化而缺少社会语境。现有第二语言英语语料多为朗读或结构化独白，自然对话稀缺，熟练度与学习史记录不完整，而多数标称双语的语料实为语码转换设计，缺少时长与任务匹配的平行分离会话。

**核心思路与方法架构：** MELI 以平行访谈直击匹配缺失，将声学实现与说话人自述的语言态度与标准观直接关联，并保留朗读与自发访谈两种风格。每位说话人按平衡顺序完成两种语言会话，录音为 44.1 kHz 16 位立体声，经头戴式麦克风与声卡采集，先朗读 2 个列表共 40 句再进入访谈，普通话侧围绕变体与标准观并加入画地图任务，英语侧围绕学习经历与变体态度。标注链路将参与者通道切分为 WAV 文件后，用 multilingual whisper-large-v3 按 30 秒分块转写，再经人工校对、jieba 切分词界并用 MFA v3.0 英语与普通话声学模型生成词与音素两层强制对齐，全程离线处理。

**关键实验与核心代价：** 论文未设识别或对齐精度基线，仅报告 MELI 自身在同一剔除静音口径下的描述性统计，总量为 29.8 小时来自 51 位说话人。在同一语料内普通话访谈与英语访谈对照下，原文指标总语音时长为普通话约 14.7 小时低于英语约 15.1 小时，被试均值时长从普通话 17.3 分钟变为英语 17.8 分钟。在同一基于 jieba 默认词典并计入语码转换与片段的统计口径下，原文指标词类数为普通话 5,799 个高于英语 4,543 个，原文指标词例数为普通话 153,782 个高于英语 129,647 个。语码转换亦不对称，原文统计发生转换的参与者人数为普通话访谈中除 F03C 外其余参与者均转入英语，多于英语访谈中仅 23 位转入普通话及 19 位未发生转换，代价体现为集中录音与人工转写对齐投入。

**适用边界与深读导览：** 结论仅适用于现居 Metro Vancouver、在中国大陆出生长大、参加过 TOEFL 或 IELTS 并在英语国家高校就读的青年双语者，不覆盖儿童、老年、低熟练度或其他居住史人群，且录音仅为安静实验室条件。语料计划于 2026 年 3 月经 UBC 数据馆藏发布，首版含匿名化音频、Praat TextGrid 转写与对齐及地图扫描件，需深究朗读表筛选、转写规范与匿名化流程者可查阅下方方法与局限章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一批51位双语者按平衡顺序完成时长任务条件可比的普通话与英语朗读加访谈，并以44.1kHz双通道高保真采集支撑说话人内比较。

- 核心优势：构建Whisper初转写加ELAN四层人工校对、jieba切分与MFA词与音素对齐及双助理独立核验匿名化的完整多层标注链路。

- 主要短板：未设识别或对齐精度基线与统计检验，未报告转写错误、对齐错误与标注一致性，验证缺口较大难以评估标注质量。

- 主要短板：英语访谈语码转换23位转入普通话加19位未转换合计不等于51，且许可表述与图轴标等多处存在表文出入。

- 主要短板：数据集计划2026年3月发布成文时尚未可获取，且未提供代码仓库与模型权重链接，尚无可用的公开产物。

🔗 **开源资源**

- 论文所列链接：<https://meli-corpus.readthedocs.io/> → <https://meli-corpus.readthedocs.io/en/latest/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 68. [朗读语音中稳定共振峰均值需要多少数据](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-470-2e0760387a/)

> 英文题目：*[How Much Data for Stable Formant Values? Pipeline for Convergence Detection Based on Read Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-470-2e0760387a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)；[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.470/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.470.pdf)

👥 **作者与机构**

- Kayla Sward：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Johan Sjons：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Axel G\. Ekstrom：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University

📌 **核心摘要**

**问题与瓶颈：** 待分析对象为连续朗读语音中六个英语元音 /i I E a @ 6/ 的第一至第三共振峰 (F1, F2, F3) 均值，目标是回答每个音素需要多少个 token 才能使累积均值不再实质变化。现有多数共振峰研究依赖实验室录制的短促孤立 utterance，数据量小且风格单一，无法刻画有声书这类风格多变连续语音中的波动与收敛过程。若沿用固定阈值判定稳定，会因元音内在离散度与说话人差异而失效，低变异元音会被高估需求，高变异元音则过早停止。人工处理长时音频在规模与一致性上也难以为继，亟需可扩展的自动流水线与数据驱动的收敛判据。

**核心思路与方法架构：** 与最接近的常规做法相比，本文保留成熟的转写与对齐工具不变，将增量集中于大规模累积均值轨迹上的多方法收敛定位与参数优选。单条章节 MP3 先转为 16 kHz 单声道 16 位 PCM 波形，再经冻结的 faster-whisper small 模型生成词级转写，继而经冻结的 Montreal Forced Aligner (MFA, 3.2.1) 英语声学模型切分音素边界，最后经 Praat Burg 算法经 Parselmouth 接口提取每段元音中点处 F1, F2, F3 取值，男性上限 5000 Hz，女性上限 5500 Hz，时间步长 0.0025，按章节批量离线处理。章节内按出现顺序计算累积均值并以四分位距按章剔除极值，再并行施加六种判定器比较稳定点，从而绕开固定阈值对不同元音与性别的一刀切假设。

**关键实验与核心代价：** 在包含 3384 个章节约 942 小时约 8.85 百万词的 47 部有声书集合上，累积和 (Cumulative Sum, CUSUM, t = 0.001, w = 0.05) 给出既不过早也不过晚的稳定点，摘要报告总体需 60 个至 230 个 token，对应约 1050 个词或约 7 分钟语音。同表可比的 /a/ F1 女性条件中置信区间收缩法为 55.0 个 token，首个进入法为 57.9 个 token，均早于 CUSUM 的 194.3 个 token，而二元分割法高达 476.1 个 token，男性 /a/ F1 的 CUSUM 为 225.7 个 token，高于女性的 194.3 个 token。本文无人工主观听测与 UTMOS, DNSMOS, NISQA 等神经代理指标，验证依靠声学数值本身，CUSUM 稳定点取值与章终均值的平均绝对差异为 0.53%，85.8% 的 43417 次比较差异小于 1%，67.3% 在 0.5% 以内，21.3% 在 0.1% 以内。关键对照显示四次随机重排 token 顺序后收敛曲线视觉无差异，t 检验窗口需随章节长度动态调整，男性平均多需 16.2% 的 token，平均绝对差 16.06 个 token，配对 t 检验 t(17) = 7.36, p < 0.001，代价是低频元音与高变异 /a/ 需采集更多词数，且原文未提供运行时间、显存或 RTF 实测。

**适用边界与深读导览：** 结论成立于英语单人朗读、独立章节内录制条件近似稳定、仅考察六个高频元音中点均值，未覆盖自发对话、跨语言、儿童或病理语音与整轨迹建模，且跨章节风格与录制条件变异大故无法给出通用章节数。本文未提供可试听 Demo 页，深究 Burg 参数、四分位距按章过滤与六种判定器调参细节可查阅下方方法概述和架构与细节详述，数值对比、分性别细分与 t 检验性别反转等负结果可查阅实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：基于3384章节约942小时约8.85百万词的大规模公开有声书完成六种判定器系统对比与43417次验证，平均差异仅0.53%。

- 核心优势：以TIMIT人工边界为受控集比较MFA与WebMAUS选型，并辅以四次随机重排对照与配对t检验，保留t检验性别反转等负结果。

- 主要短板：章节等同单次录制会话缺乏直接验证仅以LibriVox工作流建议支撑，且共振峰上限固定与30个token下限未经本数据推导。

- 主要短板：论文未提及代码权重数据集与Demo链接且无未来公开承诺，未发现可验证官方HTTPS资源URL。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 69. [韩语二人日常对话多模态语料的构建与交互分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-715-0c35120b5d/)

> 英文题目：*[K\-MIND: Korean Multimodal INteraction Data for Dyadic Conversation Analysis](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-715-0c35120b5d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 5.6/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.9/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.715/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.715.pdf)

👥 **作者与机构**

- Jae Hee Yang：Korea Electronics Technology Institute Seongnam\-si, Gyeonggi\-do, South Korea
- Yuha Shin：MaumAI Seongnam\-si, Gyeonggi\-do, South Korea
- Saim Shin：Korea Electronics Technology Institute Seongnam\-si, Gyeonggi\-do, South Korea
- Je Woo Kim：Korea Electronics Technology Institute Seongnam\-si, Gyeonggi\-do, South Korea
- Jin Yea Jang：Korea Electronics Technology Institute Seongnam\-si, Gyeonggi\-do, South Korea

📌 **核心摘要**

**问题与瓶颈：** 人类日常对话含义由文字内容、副语言线索与非语言行为共同实时构成，输入为面对面双人自然对话的同步音频、视频与文本，输出为可解释交互意图、情感与协调机制的多层标注与分析。现有路线或以小规模高精度采集换取生态效度，如仅约 35 分钟的卡通复述手势语料，或以任务型、片段中心与情感诱发设计换取规模，如约 7 小时的情感对话语料与数百至数千小时的英语视频对话语料，缺少在自发长时面对面场景下对文字、副语言与非语言信号的分层对齐与整体整合表示。韩语资源尤为稀缺，难以支撑跨语言比较与文化自适应社会感知智能体的训练与评估。

**核心思路与方法架构：** 与最接近的韩语情感诱发双人语料相比，K-MIND 保留无脚本长时日常话题的自然展开，增量在于规模扩展至 200 组与 935 片段量级，并引入文字、副语言、非语言三层独立标注再整合至整体情感状态、情绪、情感极性与效价 - 唤醒度 - 支配度（Valence-Arousal-Dominance，VAD）的层级框架。文字层划分 21 类意图并将主观请求细分为封闭式与开放式，副语言层用 openSMILE 自动提取响度、基频与语速后由人工归为强调、表达、语法与其他四类功能，非语言层按施事、动作与受事格式记录手、头、躯干、肩与面部动作并划分七类功能，注视由自动注视估计分为朝向对话者与偏离两类。采集为离线录制，标注分转写与行为描述约束、逐单元标签指派、两名复核者顺序核查裁决三阶段推进，各层设专职组，直击单通道难以捕捉角色分工与互补情感信号的根因。

**关键实验与核心代价：** 在文字意图分布占比指标下，以 133,595 个文字标签为评测设置，前 10 类意图占 95.23 %，其中主观阐述、延续性后通道与理解性后通道合计占 71.09 %，共情类后通道以 39.14 % 高于同一量表内最强可比条件的主观请求 7.11 % 与澄清 3.17 %，表明个人分享与倾听反馈主导日常对话。在同一副语言功能分布占比量表上，以 75,722 个功能标注为评测设置，表达性为 44.55 %，高于强调的 42.57 %，并均高于混合 7.84 % 与其他 5.04 %，恋爱婚姻育儿话题表达性为 52.6 % 而健康自我管理压力话题强调为 49.8 %。非语言 233,492 个手势中前 20 种施事动作组合占 84.76 %，其中头部点头占 36.22 %，姿态、回应与聚焦三类功能合计约 84 %。整体情感状态 133,596 个标注中中性占 76.03 %，兴趣与喜悦合计占 15.47 %，高于 6.00 % 负面与 2.51 % 其他状态。本工作无模型训练与外部基线对比，主导收益来自三层对齐揭示的角色分工，代价为 2023–2025 年历时 2 年 5 个月由 21 人完成转写标注与复核，且因规模与对齐复杂度未实施全量双标注。

**适用边界与深读导览：** 结论成立前提为韩语母语者双人面对面日常话题的离线长时对话，不覆盖多人轮替、任务型协作、冲突极端情绪或跨语言场景，镜头存在与中性偏正分布可能窄化行为谱。摘要 115 小时 30 分钟与正文 115 小时 35 分钟存在字面出入，原文如此报告，原文未解释，文字标签总数 133,595 与整体情感总数 133,596 相差 1，原文未解释，视频仅面向获批学术研究共享，三人交互扩展仍待发布。深究层级标注定义可查下方方法概述与表格，分布与跨层模式可对照实验结果与细节详述中的采集标注条件复核。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：292人200组935片段逾115小时五机位三麦克同步采集，覆盖多关系与日常话题，规模远超既有韩语资源。

- 核心优势：文字21类意图、副语言4功能、非语言7功能加整体情感极性与VAD的三层独立再整合框架，定义配操作示例。

- 核心优势：133595文字、75722副语言、233492手势与133596整体情感全量分布及跨层互补模式，揭示说话人与倾听者角色分工。

- 主要短板：因规模未做全量双标注故无一致性系数，性别年龄每千话语比值与话题愤怒峰值均无统计检验与置信区间。

- 主要短板：摘要115小时30分钟与正文115小时35分钟总量出入及文字133595与整体情感133596相差1原文未解释，另有表格笔误。

🔗 **开源资源**

- 论文所列链接：<https://github.com/AIRC-KETI/K-MIND> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 70. [元课程调度如何提升低资源粤语识别的稳健性](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-784-66f950a9ac/)

> 英文题目：*[MetaCORA: A Meta\-Learned Curriculum for Adversarial and Contrastive Robustness in Speech Recognition](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-784-66f950a9ac/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[对抗训练](/audio-research-portal/papers/?concept=method.adversarial-training)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[元学习](/audio-research-portal/papers/?concept=method.meta-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.9/10 | 技术严谨 5.5/10 | 实验充分 6.2/10 | 清晰度 5.6/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.6/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.784/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.784.pdf)

👥 **作者与机构**

- Yuqian Dai：Logistics and Supply Chain MultiTech R&D Centre
- Chun Fai Chan：Logistics and Supply Chain MultiTech R&D Centre
- Ying Ki Wong：Logistics and Supply Chain MultiTech R&D Centre
- Tsz Ho Pun：Logistics and Supply Chain MultiTech R&D Centre

📌 **核心摘要**

**问题与瓶颈：** 预训练语音模型 Whisper 在理想条件下转写准确，但在低资源香港粤语场景中仍脆弱，微小声学扰动即可引发明显转写错误，影响高风险应用的可靠性。现有对抗训练多在全程使用固定扰动界与步长，早期过强攻击会淹没尚未形成的鲁棒性，后期过弱又缺乏挑战，人工设计的课程也难以跟随模型能力动态变化。更深层的脱节在于合成扰动与真实声学变化之间存在鸿沟，对数字攻击鲁棒的模型在真实干扰下仍退化，而粤语数据稀缺与英语码转换进一步放大泛化困难。

**核心思路与方法架构：** 与最接近的固定超参对抗微调基线相比，MetaCORA 保留 Whisper 编码器与标准交叉熵任务损失，增量在于以验证表现为信号的元课程控制器同步调节扰动界、步长与对比温度，并以对比损失约束干净与扰动表示一致。沿单条样本看，原始音频重采样至 16 kHz，1 秒对应 16,000 个采样点，经特征提取器变为 T × D 维特征 x，转写文本切分为长度为 L 的标识序列 y。对该特征执行 3 步投影梯度类扰动，迭代权重取 w_k = (k + 1) / 6，扰动按梯度符号更新并裁剪至 [-ϵ_t, ϵ_t]，其中 ϵ_t、α_t 与温度 τ_t 均由控制器按训练状态实时给出。控制器以训练进度、训练与验证损失、梯度范数与近期准确率构成 5 维状态，经两层前馈网络与 Sigmoid 解码并线性映射至 ϵ ∈ [0.03, 0.08]、α ∈ [0.003, 0.01]、τ ∈ [0.05, 0.5]。编码器末层隐状态经时间平均池化得全局向量 z，批量内干净与对抗样本构成 2N × 2N 余弦相似矩阵并以 InfoNCE 计算对比损失，总损失以 0.8、0.1、0.1 加权任务、扰动与对比三项。论文未说明编码器冻结范围，全文按离线整句微调组织，未声明流式或因果约束。该设计直击固定强度顾此失彼的根因，使挑战强度随验证表现起伏，形成由易到难再适配的隐式课程。

**关键实验与核心代价：** 在自建 452 小时语料的 10,279 条测试集上，以词错率（WER，越低越好 ↓）为指标，MetaCORA-large-v2 的 WER 为 14.43，低于同规模传统微调 Whisper-large-v2 的 16.46，也低于商业系统中最优的 Aliyun 的 16.37 与大语言模型语音方案中 GPT-4o-Transcribe 的 14.52，原文分别报告相对商业最优 11.8% 的差距及相对 Qwen2-Audio 的 20.17 约 28.4% 与相对 GLM-4-Voice 的 18.64 约 22.5% 的降低。消融显示去掉元学习、去掉对抗训练或去掉对比学习均使 WER 回升，其中去掉元学习在 small、medium 与 large-v2 上退化幅度最大，去掉对比学习影响相对较小。原文贡献部分称各噪声下至少 2 个百分点的降低，正文称即使在 -5 dB 下仍有至少 3% 的绝对降低，但各信噪比下具体数值均未以表格给出。在 t-SNE 空间干净与对抗样本对平均欧氏距离 tiny 从 80.11 变为 49.70，large-v2 从 73.98 变为 39.15，原文报告降幅为 37.96% 至 47.08%，且类边界保持可分。代价是引入对抗内循环与对比计算及每 100 步的元更新，增加训练开销，论文未披露推理时延与吞吐实测。

**适用边界与深读导览：** 结论成立前提是香港粤语微调与评测划分、Whisper 系列规模覆盖及合成白噪声条件，未覆盖人声嘈杂、交通噪声与混响等真实动态干扰，作者亦承认白噪声不能代表真实环境。语言无关仅为假设，全文未在其他低资源语言上验证，粤英码转换覆盖细节与解码配置也未充分披露。深读可对照下文方法概述看三路损失与控制器公式，实验结果核对表 1 跨规模对比、消融说明与表 2 表示距离，局限与问题集中讨论泛化与复现缺口。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同规模下MetaCORA在tiny至large-v2全尺寸一致优于传统微调，large-v2的WER由16.46降至14.43。

- 核心优势：以验证表现为信号的元课程控制器同步调节扰动界步长与对比温度，形成随能力起伏的隐式课程。

- 主要短板：迭代权重w_k在式5扰动更新中未出现且无衔接说明，元梯度舍去经由权重的二阶路径且缺乏统计验证。

- 主要短板：消融图与各信噪比噪声曲线仅给趋势而无具体数值，且仅用合成白噪声未覆盖真实干扰与统计检验。

- 主要短板：原文表1中large与Aliyun及GPT行存在WER与参数量列错位，需按列标题与上下文重新解读。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/datasets/HKAllen/cantonese-chinese-parallel-audio> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 71. [池间宫古语识别如何缓解濒危语言转写瓶颈](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-284-df87ce0444/)

> 英文题目：*[Automatic Speech Recognition for Documenting Endangered Languages: Case Study of Ikema Miyakoan](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-284-df87ce0444/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.8/10** | 创新 5.4/10 | 技术严谨 6.6/10 | 实验充分 5.9/10 | 清晰度 6.9/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.2/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.284/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.284.pdf)

👥 **作者与机构**

- Chihiro Taguchi：University of Notre Dame
- Yukinori Takubo：National Institute for Japanese Language and Linguistics
- David Chiang：University of Notre Dame

📌 **核心摘要**

**问题与瓶颈：** 池端宫古语伊池方言是日本宫古群岛的濒危琉球语，母语者约 1300 人且多为 60 岁以上，记录工作具有时间紧迫性。任务输入为近二十年野外录像转写的波形音频与词典朗读及有声书朗读，输出为发音忠实的假名或罗马字转写文本，需保留填充词、重复与语流变体并处理日语码转换与空格不定问题。现有文档流程依赖人工逐段听写，被称为转写瓶颈，而该语言此前无公开语音数据集与自动语音识别系统，音系与书写系统复杂且缺乏标准正字法，自回归解码器路线难以在极低资源下学习子词依赖。

**核心思路与方法架构：** 与同样微调预训练模型的更大基线相比，本文保留多语言自监督表示加联接时序分类（Connectionist Temporal Classification, CTC）逐帧解码的总体路线，增量在于选用更轻量的 300M 参数模型并系统对比假名与罗马字两种转写粒度。波形先经 wav2vec2 编码器得到帧级表示，再经新增的 CTC 层输出每帧词元预测，相同连续词元合并为字符序列，适合保留不流畅与填充词。词表按假名以莫拉为单位、罗马字以音素为单位构建，例如“じゃ”在假名模型中计为一个词元，“zy”在罗马字模型中计为一个音素词元。论文将 80% 数据用于训练、10% 用于验证、10% 用于测试，标注标签在预处理中移除，学习率设为 0.0003，训练 50 轮，推理侧将假名模型集成至语言标注软件 ELAN，在本地生成草稿转写，轻量模型占用约 1.2 GB，利于本地运行。

**关键实验与核心代价：** 在上述划分的同一测试集上，字符错误率（Character Error Rate, CER）罗马字下从 xls-r-1b 的 20.33 变为 xls-r-300m 的 14.80，低于 mms-1b 的 18.98，假名下从 xls-r-1b 的 24.07 变为 xls-r-300m 的 20.94，低于 mms-1b 的 21.86，方向均为越低越好，罗马字一致优于假名。词错误率（Word Error Rate, WER）仍处高位，罗马字下三模型分别为 64.99、76.73 与 73.87，假名下分别为 62.56、66.61 与 63.22，论文指出该语言词界不定因而参考价值有限。在 121 段共 217.64 秒的未标注录音有声段上，标注者 A 有草稿用时 9:43，低于无草稿时的 11:36，对应 +19.38% 增速，标注者 B 有草稿用时 25:00，低于无草稿时的 30:49，对应 +23.27% 增速。代价是 1B 参数模型训练超 50 小时且占用约 3.8 GB，轻量模型约 10 小时完成，验证曲线亦显示其收敛更快。

**适用边界与深读导览：** 结论成立前提是 6.33 小时语料以单一男性话者的半自发独白与词典朗读为主，仅含女性朗读的有声书 1348 秒，且采用特定音位假名正字法与确定性罗马字映射，未覆盖其他宫古方言与高噪声场景。人工加速证据仅来自两名日语母语但 Ikema 非母语者与同一录音的前后半段对照，允许预听且存在空格与后词汇形态音变的标注分歧。深究模型配置与数据划分可查阅下文方法概述和架构，核对完整数值与转写实例可查阅下文实验结果，复现超参与硬件条件可查阅下文细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：构建17091段22785秒首个Ikema语音语料并统一发音忠实假名与确定性罗马字映射，标签体系完备且支撑剔除个人信息。

- 核心优势：同一测试集下完整保留三模型双粒度四列对比，明确呈现xls-r-300m罗马字CER14.80%最优与xls-r-1b退化负结果。

- 核心优势：将假名模型集成至ELAN并以121段217.64秒交叉设计实测有无草稿用时，A提速19.38%与B提速23.27%因果证据直接。

- 主要短板：人工加速证据仅2名Ikema非母语者同一录音前后半段对照且允许预听，前后难度不可比且无统计检验。

- 主要短板：50轮相同学习率下1B模型批量仅4而轻量模型批量16，收敛比较存在批量混杂且论文未讨论公平性。

- 主要短板：未给出具体损失公式且未说明编码器冻结范围与更新边界，关键复现配置缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ctaguchi/ikema_asr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 72. [意大利咏叹调歌词对齐数据集与跨风格泛化检验](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-454-3d279d075b/)

> 英文题目：*[Audio\-Lyrics Alignment Dataset for Italian Arias](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-454-3d279d075b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.8/10** | 创新 6.4/10 | 技术严谨 5.9/10 | 实验充分 7.1/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.454/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.454.pdf)

👥 **作者与机构**

- Pushkar Jajoria：Saarland University, Germany
- Arianna Graciotti：University of Groningen, The Netherlands
- Giovanna Casali：University of Bologna, Italy
- Jesujoba Alabi：Saarland University, Germany
- Rodolfo Delmonte：Ca’ Foscari University of Venice, Italy
- Angelo Pompilio：University of Bologna, Italy
- Rocco Tripodi：Ca’ Foscari University of Venice, Italy
- James McDermott：University of Galway, Ireland
- Dietrich Klakow：Saarland University, Germany

📌 **核心摘要**

**问题与瓶颈：** 音频歌词对齐要求把意大利语咏叹调演唱音频映射到词级起止时间，输入为完整录音与完整歌词文本，输出为每个词的起始与结束时刻。歌剧演唱依靠训练有素的 cultivated 发声技术塑造艺术效果，常以牺牲文本可懂度为代价，加之长乐句拖腔与乐队伴奏干扰，使词边界模糊难辨。现有主流路线依赖英语流行音乐的大规模标注或音素词典，在意大利语歌剧这一低资源风格上缺乏词级监督，跨语言与跨风格迁移能否成立未经验证。历史文本还带来古语词与尾音省略等转写困难，通用字素到音素转换难以直接处理。

**核心思路与方法架构：** 与最接近的英语流行音乐对齐基线相比，本文增量不在提出新对齐网络，而在首次构建意大利咏叹调词级数据集并以统一协议横评语音与音乐两类现成对齐模型。数据集覆盖 18 世纪早期至 20 世纪早期的 opera seria、opera buffa 与 melodramma 共 24 首，总时长为 1 小时 53 分钟，平均为 284 秒，最小为 125 秒，最大为 570 秒，词标注经 Praat TextGrid 手工完成并由音乐学家校对，音素转写采用意大利语 ARPAbet 方案含 30 个基本音素与 20 个长辅音，并为古语词、尾音省略与特殊缩写增设专门词典与规则模块。评测沿用整首离线评测，未主张流式或严格因果，语音模型另以 Spleeter 分离人声作对照，少样本阶段仅更新 PLLA 的对齐分支而忽略其分离分支。

**关键实验与核心代价：** 在 24 首咏叹调全集上，多语言音乐模型 LA-JPD 的均方根误差为 9.44±3.1 s，低于语音模型 MMS-FA 的 11.47±3.2 s，而在容差为 0.3 s 的正确起始点比例上 MMS-FA 分离人声版以 56.02±6.0% 高于 LA-JPD 的 52.98±5.6%，呈现误差均值与容差命中率不一致的分化。非多语言音乐模型明显落后，ALT 的正确起始点比例仅为 20.69±3.5%，作者引用 Jamendo 上 94% 到咏叹调上约 53% 的跌落，正文与结论描述为 44% 下降，摘要则写为 45%，存在字面口径差异，粗大误差从 6% 增至 47% 描述为约 8 倍增长。人声分离对 WhisperX 有增益，其正确起始点比例从 23.34±4.4% 变为 28.60±5.7%，而对 MMS-FA 仅从 55.43±5.9% 变为 56.02±6.0%，作者判断为边际且无统计显著性。本文未做人工主观听测，仅报告均方根误差、平均绝对误差、中位绝对误差与正确起始点比例，未使用 UTMOS、DNSMOS 或 NISQA 等神经代理指标。少样本微调 PLLA 在 5 折 17 首训练 7 首测试上均方根误差从 23.77±3.0 s 变为 21.32±3.3 s，正确起始点比例从 26.38±1.5% 变为 27.37±2.1%，方向一致但幅度微小且作者明确为方差范围内不具结论性。主要代价为标注成本，平均 1 分钟音乐需 1 小时 20 分钟人工，总计 19 个工作日按 8 小时计。

**适用边界与深读导览：** 结论成立前提为意大利语 18 世纪至 20 世纪早期歌剧咏叹调 YouTube 录音经 16 kHz 重采样的离线词级对齐，未覆盖训练规模学习、其他语言、流行或民族风格与实时部署，24 首规模亦不支持大模型从零训练。论文未设音频试听页，对齐好坏只能依据客观起止误差判断。ALT 结果基于 23 首而其余基于 24 首，直接跨模型比较需留意该划分差异。图 1 顶部两行小写英文为正文残句误裁入图内，波形与下部文本表之间无箭头像素，仅靠垂直对齐表示对应，需重新裁剪。欲深究古语与省略转写规则、alpha 张量构造与增强细节可查方法概述和架构与细节详述，欲核对跨模型误差分布与少样本分折叠表现可查实验结果中两张表格及图 2 与图 3 说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：两位音乐学家选曲覆盖18至20世纪三体裁24首近2小时，逐词Praat手工标注经专家校对并配套30加20音素转写规则。

- 核心优势：以RMSE、MAE、MedAE与0.3秒容差PCO统一协议横评五类语音与音乐模型并设Spleeter分离对照，均报告均值加标准误且保留失败示例。

- 主要短板：摘要45%与正文结论44%口径冲突，图1顶部误裁正文残句且像素无箭头与箭头描述不符，存在图文矛盾。

- 主要短板：ALT因一首词数不匹配仅基于23首与其余24首直接比较，且少样本改善在方差范围内未给出显著性检验数值。

- 主要短板：数据集当前仅承诺经GitHub仓库发布尚未实际开放，无微调权重与演示页，核心产物复用支撑不足。

🔗 **开源资源**

- 论文所列链接：<https://github.com/pushkarjajoria/lyrics-aligner> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 73. [半自动转写能否加速意大利语口语语料建设](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-520-8009058636/)

> 英文题目：*[Is Semi\-Automatic Transcription Useful in Corpus Creation? Preliminary Considerations on the KIParla Corpus](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-520-8009058636/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.8/10** | 创新 5.2/10 | 技术严谨 6.7/10 | 实验充分 6.1/10 | 清晰度 5.4/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.3/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.520/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.520.pdf)

👥 **作者与机构**

- Martina Simonotti：University of Bologna, Bologna \- Italy
- Ludovica Pannitto：University of Bologna, Bologna \- Italy
- Eleonora Zucchini：Masaryk University, Brno \- Czech Republic
- Silvia Ballarè：University of Bologna, Bologna \- Italy
- Caterina Mauri：University of Bologna, Bologna \- Italy

📌 **核心摘要**

**问题与瓶颈：** KIParla 是持续增长的意大利语口语语料库，写作时约有 228 小时录音和约 2M 词例转写，覆盖大学课堂到家庭等生态场景，最多涉及 5 名说话人，包含自由会话、半结构访谈和含第二语言材料访谈，存在大量话轮重叠、自我修复和非标准变体。现行流程要求按韵律或语义切分转录单元，并用 Jefferson 式符号标注重叠、延长、停顿和非言语行为，疑难多方会话耗时可达音频时长 47 倍，成本约为 ASR 方案 20 倍至 40 倍，且母语者仍有 3% 至 10% 的意译与规整误差。现成自动语音识别主要在标准独白上训练，多把后通道、填充停顿和重叠当噪声处理，时间与交互特征缺失，难以直接保证语料一致性。

**核心思路与方法架构：** 与最接近的从零转写基线相比，本文保留 Elan 时间对齐与 Jefferson 标注规范，仅把起点从空白换为校对 openai-whisper large 模型输出，模型冻结且本地运行，未做任务微调。一条 10 分钟录音先经 Whisper 生成按说话人拆分的 `.srt` 文件，再导入 Elan 由转录者划分说话轮次、校正词内容并补加韵律与重叠符号，最终形成与专家修订 Gold 可比的正字与会话两式转写。为可比，全部文本经清理、拼写归一、括号配平、数字转词、切词与 Jefferson 特征化后，用 Needleman-Wunsch 算法在时间重叠段内做词级对齐，计算词错率并结合每分钟统计量差值与广义加性混合模型分析速度与结构效应，直击人工慢与标注漂移根因。

**关键实验与核心代价：** 在 11 名转录者（4 名有经验者与 7 名新手）与三类会话的 120 分钟两阶段实验中，ASR 辅助阶段转写量高于手动阶段（β = 27.11，p < 0.001），效应与有经验者快于新手（β = -26.38，p = 0.002）相当，模型解释 67.2% 偏差，调整 R2 为 0.5956。在以专家修订为 Gold 参考、对自由会话、访谈和含第二语言材料访谈三类 KIParla 片段做词级对齐并计算词错率（WER，词错率越低越好）的评测设置下，11 人中有 7 人 ASR 辅助低于同一人手动基线，其中新手 S 从 39.37% 降为 29.45%，U 从 29.3% 降为 22.72%，V 从 32.67% 降为 22.26%，但 E、I、M、R 四人出现退化。重叠错误总数上有经验者从 26 个降为 15 个，新手总数 61 个变为 60 个基本持平，但重度占比从 75% 降为 52%，手动转写则产生更多更短转录单元（数量 p = 0.032，平均长度 p < 0.001）。实验未设人工主观 MOS，也未用 UTMOS、DNSMOS、NISQA 等神经代理指标，仅 7/11 参与者反馈 ASR 辅助更实用。

**适用边界与深读导览：** 上述加速结论仅在小样本探索范围内成立，转录者未在两阶段处理同类会话（仅 A 一人跨阶段同类型），经验二分与难度未标准化，且 Whisper 未经会话意大利语微调，Gold 本身也被明确定位为解释性表征而非客观真值。自由会话中 ASR 辅助每分钟词例在第 2 分钟高出 Gold 41 个词例等过产与欠切分现象，提示高重叠与低流利度场景仍需人工细审。欲深究对齐与词错率定义、重叠三级评定与混合模型公式及 20 个模型中 R2 高于 0.45 的 11 个结果，可查阅下方方法与实验章节对应表格与说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：ASR辅助显著提速β=27.11且p<0.001，7/11转录者WER降低并完整保留4例退化负结果，报告诚实可核对。

- 核心优势：采用时间重叠约束Needleman-Wunsch词级对齐、明确WER定义与GAMM随机效应建模，形成可复用的系统监测框架。

- 主要短板：两阶段仅A一人处理同类会话且难度未标准化，样本小不平衡且重叠未按会话类型拆分，公平可比性受限。

- 主要短板：正文称选取7段10分钟音频而表3标题称6段且对应关系未解释，存在表文计数出入影响核对。

🔗 **开源资源**

- 论文所列链接：<https://github.com/KIParla/asr-assisted-transcription> — 链接可访问（HTTP 200）

- 论文所列链接：<https://kiparla.it/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 74. [阿拉伯语全形词库 ArabLEX 如何支撑形态分析与语音技术](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-108-cbcc0ce03f/)

> 英文题目：*[A Comprehensive Full\-Form Lexicon for Arabic NLP and Speech Technology](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-108-cbcc0ce03f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.9/10 | 技术严谨 6.5/10 | 实验充分 5.0/10 | 清晰度 5.3/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 6.1/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.108/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.108.pdf)

👥 **作者与机构**

- Yannis Haralambous：机构信息未能从会议 PDF 纯文本可靠映射
- Jack Halpern：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 阿拉伯语采用词根加词型的模板形态，词干经前后缀、中缀与环缀变化并可附加前附着词与后附着词，单个引理可派生数千个语音互异的词形。书写层面使用从骨架、加点、叠音符到短元音与鼻音化的多层符号系统，日常文本通常只写前两到三层，省略短元音与叠音符，造成字形欠表征。同一无元音字形可对应多个词形，如 كاتب 可对应 7 个不同格与语态形式，叠音缺失与长元音写法变体进一步加剧歧义。现有形态引擎多面向实时切分与消歧，缺少覆盖全部词形的大规模静态资源，也缺少可靠的音位与语音标注，导致 TTS 误读率高，ASR 难以覆盖口语弱化与停顿形式。

**核心思路与方法架构：** 与按需实时生成的形态生成器相比，本文选择在资源构建期一次性生成全部词形的静态全形词库，保留规则与模板生成逻辑，但将结果固化为易检索的制表符分隔文本，便于导入关系数据库与检索增强。资源包含 4 个模块，通用词汇约 83M 条，阿拉伯人名约 218M 条，外来名约 226M 条，地名约 6M 条，原文如此报告，4 项加总约 533M 条与正文总计约 570M 条存在字面出入，原文未解释，每行最多 25 个字段，涵盖性、数、格、人称、词干、词根、引理、定指性、前后附着词、完整元音标注、Buckwalter 转写、CARS 音位转写、IPA 与 X-SAMPA 语音转写及重音与弱化标记。构建流程依托学习词典、具 180 类人工核对变位范式的动词变位器 CAVE、牛津阿拉伯语料库与 Buckwalter-Parkinson 语料，先生成名词阴阳性、双数、复数与动词各人称时态形式，再按词尾选择附着词模板组合，仅保留经人工核对的 2,000 余种合法组合，并经 vocalization 验证模块多轮自动校验与人工校对迭代修正。

**关键实验与核心代价：** 以论文表 7 内容词引理计数为评测设置，以同口径引理数量为指标，最强可比基线 Camel Morph 对比显示 ArabLEX v1.2 总量为 43,752 个，高于 Camel Morph 的 36,503 个，其中名词 22,911 个高于对方 19,965 个，形容词 9,893 个高于对方 7,205 个，动词 10,948 个高于对方 9,333 个。在专有名词屈折条目上，ArabLEX 约 451M 条，高于 Camel Morph 同口径约 57M 条，总条目上 ArabLEX v1.2 约 570M 条高于 Camel Morph 的 535M 条，但论文第 5.2.1 节明确两者结构不同、口径不可严格比较。以论文表 4 的 4 词组成句朗读抽查为评测设置，以人工按格尾与叠音等明确错误判定的误读率为指标，Google 为 13%，低于 iOS 的 31% 与 Bing 的 25%，CJKI 列未标注错误率，且未提供 MOS 主观听测及 UTMOS、DNSMOS 等代理指标，未报告 ASR 词错率变化。主导代价是静态库体积超过 59 GB，远大于 Camel Morph 的 80 MB，且规则修订后需重新生成，论文未披露训练、推理时延或吞吐实测。

**适用边界与深读导览：** 结论成立前提是现代标准阿拉伯语书面与朗读场景，方言覆盖由另行构建的约 150M 条目的 DiaLEX 承担，本文未评测方言。多词表达、复合时态与否定等形式列为未来工作，预期总量将达约 1B 条。资源长处在专有名词与语音标注，短处在缺少端到端 TTS 与 ASR 增益验证。欲深究字段定义可查第 3.2 节属性说明，欲核对生成与附着规则可查第 4.3 节模板与组合约束，欲核对与 Camel Morph 的口径差异可查第 5.2 节覆盖与词性划分比较。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：一次性固化约570M条目、每行最多25字段并覆盖语法音系形态正字全属性，专有名词屈折约451M条远超可比资源约57M条。

- 核心优势：基于180类人工核对动词变位范式与2000余种合法附着组合模板按词尾生成，并经多轮自动校验与人工校对迭代修正。

- 核心优势：四个模块经ELRA分发并给出明确ELRA-ID与ISLRN编号，学术核心子集免费兼顾可持续与可及性。

- 主要短板：模块加总约533M条与总数约570M条及专有名词子项加总存在字面算术出入且原文未解释，总条目与Camel Morph口径不可比仍并列易误读。

- 主要短板：TTS证据仅为4词抽查且CJKI列无错误率、无MOS与代理指标、无ASR词错率与置信区间，转写近乎完美与Alexa增益无可核对数据集数值。

- 主要短板：未提供生成代码、完整规则例外库与验证指标，无法独立重建全形词库，复现材料缺失仅能依赖ELRA分发数据。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 75. [布列塔尼语语音识别的前置工作：权利澄清、方言转写与多域评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-113-dcd0b05a52/)

> 英文题目：*[Prerequisites for Advancing Automatic Speech Recognition in Breton](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-113-dcd0b05a52/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)；[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.4/10 | 技术严谨 7.0/10 | 实验充分 5.6/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 6.2/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.113/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.113.pdf)

👥 **作者与机构**

- Morgan Grobol：机构信息未能从会议 PDF 纯文本可靠映射
- Alice Millour：机构信息未能从会议 PDF 纯文本可靠映射
- Wassim Zemouri：机构信息未能从会议 PDF 纯文本可靠映射
- Yuna Drapier：机构信息未能从会议 PDF 纯文本可靠映射
- Mélanie Jouitteau：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** Breton 在法国西部 Lower Brittany 百年前曾为多数人母语，现仅剩约 107 000 名使用者，分散在数百万人口中，且全部兼用法语，日常语料中语码转换普遍，法语与布列塔尼语口音并存。语言内部有 Kerneveg、Leoneg、Tregerieg 组成的 KLT 群体与 Gwenedeg 四大传统变体，另有近百年形成的 Standard Breton，学校与媒体多用旨在兼顾 Gwenedeg 发音的 peurunvan 统一正字法，转写全部方言时需牺牲发音透明度。社区需求包括日常听写、纪录片素材索引、字幕与语音档案整理，但 Radio Kreiz Breizh 约 1500 h 录音、Dastum 数百小时数字化音频及 Finistère 省 343 h Kerneveg 收藏多因权利不清或限制商业使用而无法用于自然语言处理，而此前可用转写语料仅 42.7 h，且以短时朗读为主，难以支撑稳健识别。

**核心思路与方法架构：** 与仅在 Common Voice 朗读数据上微调的最接近基线相比，本文增量在于以社区需求为锚的权利疏通加 Kerneveg 优先的部分多样转写加三语料评测，而非更换声学建模主体。田野访谈录音经 Duval-Guennoc 2025a 的 Vosk 模型预切分词与话语，再由布列塔尼语语言学家按基于 ICOR 改编的指南转写，拼写尽量采用 peurunvan，距标准过远的方言形式按所听记录并记入对照表，脱落成分以撇号标记，另设备选层记录不确定处供讨论。约 7 h 的 KT 2025.0 按 80 % 微调与 20 % 测试划分，基座选用 Koadek 2024 的 Whisper small br，语言标识强制为 Breton，目标是供人工校对的 peurunvan 文本，原文未说明采样率、冻结层与优化器细节，未涉及流式与实时约束。权利侧 6 个月工作解锁 Marsel Gwilhou 20 h 与 Per Denez 150 h Kerneveg 音频，转写总量达 13 h 的 KT 语料为后续迭代提供多样声音。

**关键实验与核心代价：** 在 BSDB、CV 21 测试集与 KT 2025.0 的 20 % 测试集上，以词错率（WER，词错误率，越低越好 ↓）与字符错率（CER，字符错误率，越低越好 ↓）衡量，在 KT 2025.0 同一 WER 列下 gweltou/wav2vec2-xls-r-300m-br 的 WER 为 0.39，低于 ArzhurKoadek/whisper-small-br 的 0.60，同一 CER 列下前者为 0.16，低于后者的 0.38。作者称在 KT 上继续微调 3 个轮次约 2 h 的 Whisper-small-KT2025.0 在 KT 测试集上优于其他模型，但在 CV 21 上相对基座退化，具体数值原文未给出而无法逐格核对，定性上对常用词与访谈高频专业词更稳定，发音一致性提升且基座常见的重复误写消失。由于 Vosk-BR 与 Whisper 系列训练集未公开并可能与除 KT 外的测试集相交，其数值应视为上限而不可直接比较，且本文无人工主观听测，仅有 WER 与 CER，未测量实时率与时延。

**适用边界与深读导览：** 现有结论仅在 Kerneveg 自发访谈与 Standard Breton 朗读的有限对比中成立，未覆盖 Gwenedeg 内部变异、不同熟练度学习者语音、儿童语音与高交互会议场景，且 BSDB 的标准化版本有时实为跨方言翻译，CV 缺乏可用方言标签，多数新解锁音频拒绝商业使用，法语混段仍需语言标识与法语系统交替转写。论文中未提及音频试听页与在线演示，试听验证无从对照。欲深究权利表格与转写取舍可查方法概述中转写例证，欲核对跨语料退化幅度与污染上限说明可查实验结果双表及局限与问题对应讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：6个月权利疏通解锁Marsel Gwilhou 20h CC BY-SA与Per Denez 150h附条件开放音频，并提供极简授权表格与法律综述等可复用治理工具。

- 核心优势：基于ICOR改编的living转写指南坚持按所听记录、撇号标记脱落并设建议层，6个月后可支撑2名新转写者并产出总量13h的KT语料。

- 核心优势：并置BSDB自发方言、CV21朗读与KT访谈统一以WER/CER度量，揭示单一CV评测高估方言自发语音稳健性的问题并标注污染上限。

- 主要短板：Whisper-small-KT2025.0在BSDB/CV21/KT各列均无可核对数值，仅以定性描述称KT最优伴随CV退化而无法逐格核对。

- 主要短板：微调仅说明T4上约2h完成3个轮次，未说明采样率、损失权重、学习率、批量、优化器与冻结范围等关键训练配置。

- 主要短板：gweltou行CV21的WER1.87/CER1.73高于BSDB的0.92/0.58，与正文所有模型在BSDB上差于CV的概括存在出入且原文未解释。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 76. [不止是 oh ：可见事件如何被极简叹词确认](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-132-3ae992dfe3/)

> 英文题目：*[More than "Oh": Grounding Observable Events with Grunts in Multimodal Dialogue](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-132-3ae992dfe3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 7.0/10 | 技术严谨 5.5/10 | 实验充分 5.2/10 | 清晰度 6.8/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.132/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.132.pdf)

👥 **作者与机构**

- Richard A\. Brutti：Brandeis University
- James Pustejovsky：Brandeis University

📌 **核心摘要**

**问题与瓶颈：** 在多人协作任务中，参与者边说话边操作物体，系统需要根据言语和可观察的物理变化更新双方共享的信念与任务进度。现有对话状态跟踪（dialogue state tracking，DST）主要处理完整话语携带的命题内容，常把 oh、mm-hm、uh-huh 这类极简发声当作噪声过滤，或仅视为维持轮次的延续信号，默认信息只能经言语行为进入共同基（common ground）。这导致天平是否平衡、零件是否装配到位等事件所断言的世界状态无法被显式确认，极简回应也被排除在状态更新之外，在具身协作中造成感知与行动脱节。

**核心思路与方法架构：** 与只标注言语行为的传统路线相比，本文的增量是把可触发 grunt 的前件（gruntable）与 grunt 本体联合标注，并允许事件充当陈述（STATEMENT），grunt 以接受（ACCEPT）把证据提升为事实。沿图 3 单条样本看，初始共享事实为红块 10 g、蓝块 10 g、绿块 20 g，待解问题是紫块重量；P2 把紫块与红加蓝对比称量，天平未平衡构成事件前件，命题为 \(\varepsilon := \lnot Bal(r+b,p)\) 并进入证据库；P1 以 oh 作独立回应表示接受 \(\phi := Neq(p,20)\)，证据库内容转入事实库，P3 随即基于新事实提议换绿块操作。标注在 ELAN（multimedia annotator）中完成，区分独立与嵌入 grunt，统一转写并以 500 ms 容差对齐；声学特征经 Parselmouth（Praat 的 Python 接口）提取，全程为离线描述分析，未训练自动检测模型，不涉及冻结与更新划分。

**关键实验与核心代价：** 在 10 个视频约 3 小时 32 位说话人的语料（9 个可用 Weights Task Dataset 视频加 1 个 40 分钟 Glider 视频，约 80% 为 WTD，约 20% 为 Glider）中共标注 497 个 grunt，其中接受类 201 个占 40.4%，填充停顿 138 个占 27.8%；前件为言语 126 个占 25.4%，为事件 125 个占 25.1%，两者接近持平，无明确前件 207 个占 41.6%。在 201 个接受类中，mm-hm 在言语后占 36.4%，在事件后仅占 4.0%，而 oh、ooh、hm 更偏向事件。在跨 WTD 与 Glider 的独立 grunt 声学比较中，以言语前件回应为对照，事件回应的第一共振峰（first formant，F1）为 652 Hz，高于言语回应的 582 Hz，平均时长 0.626 s 高于言语回应的 0.453 s，基频范围 146.3 Hz 高于言语回应的 102.9 Hz，Welch t 检验报告总体时长与基频范围及 F1 差异达到显著；仅看接受类时事件后时长仍高于言语后 44.7% 且显著，范围高于 39.0% 但 \(p = .16\) 未达显著。代价是 grunt 检测一致性仅中等，Sørensen-Dice 系数（Sørensen-Dice coefficient，DSC）总体为 0.498，Krippendorff 一致性系数（Krippendorff's alpha）总体为 0.421，前件标注一致性过低未予报告，且形式模型未被直接评测，全文未开展人工主观听测，仅为声学测量。

**适用边界与深读导览：** 结论成立于共处一室、共享感知、目标一致的协作任务，样本以美国高校学生为主，仅 3 小时，且韵律分析只用独立 grunt，未覆盖远程对话、非协作闲聊、嵌入式 grunt 与其他语言。论文未提供可试听演示页与自动检测基线，Glider 为 1989 年未发表私有记录，获取与复用受限。欲深究证据到事实的形式更新可看第 5 节逐步推演，分布特化看第 7 节与图 4 至图 5，韵律统计细节看第 8 节表 3 至表 5，承认的局限看第 9.3 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：引入gruntable联合标注并规定事件可作陈述、grunt以接受将证据提升为事实，形成可操作的形式更新目标。

- 核心优势：在497个grunt上给出言语25.4%与事件25.1%近持平分布，并在ACCEPT控制下报告时长44.7%显著差异与效应量。

- 主要短板：grunt检测DSC总体0.498、alpha总体0.421仅中等，前件一致性过低未予报告仍以第一作者标注为金标准。

- 主要短板：无外部可比系统与自动检测基线且全文无人工主观听测，韵律仅用约80%独立grunt，ACCEPT内基频范围p=.16未显著。

- 主要短板：目标仓库探测为疑似占位未检出代码权重或数据文件且许可证未声明，确认未提及代码链接。

🔗 **开源资源**

- 论文所列链接：<https://github.com/richardbrutti/grunts-corpus> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 77. [协作众包如何为加利西亚语建成开放语音语料](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-135-43fda36941/)

> 英文题目：*[Building Collaborative Speech Corpora for Low\-Resource Languages: The Galician Dataset in Mozilla Common Voice](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-135-43fda36941/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 5.1/10 | 技术严谨 6.9/10 | 实验充分 5.6/10 | 清晰度 5.4/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 6.4/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.135/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.135.pdf)

👥 **作者与机构**

- Adina Ioana Vladu：机构信息未能从会议 PDF 纯文本可靠映射
- Elisa Fernández Rei：机构信息未能从会议 PDF 纯文本可靠映射
- María Pérez Lago：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 加利西亚语已有约 1,600 小时的议会录音 Nos_ParlaSpeech-GL、53 小时多领域手工转写 Nos_TranscriSpeech-GL、250 小时的 FalAI 口语理解数据、约 10 小时的 Open SLR77 及 FLEURS 加利西亚语子集，多为领域专用或在口音与说话人多样性上不足，难以支撑稳健的语音识别与语音合成。朗读建库虽可控，却使发音趋向标准体，弱化西部、中部与东部方言区的语音差异，以及与西班牙语长期接触产生的变异现象。开放众包依赖志愿者自报人口统计信息与每条音频经 2 名独立听众验证，在共享设备与隐私顾虑下易出现注册率低、验证滞后与元数据缺失。这是规模与代表性之间的根本张力。

**核心思路与方法架构：** 与一次性录音竞赛不同，本文保留 Mozilla Common Voice 统一流程，即本地语言学社群策展文本、志愿者用自有设备录音、验证后以 CC0 许可发布并遵循可查找、可访问、可互操作、可重用原则，增量是由 Proxecto Nós 补上加利西亚语适配层与长期动员管线。一条样本沿表征流推进：来自议会、地方广播、报刊与文化机构的公共文本被切分为句子并限制在 14 词以内，经清洗、数字与缩写规范化、外来词剔除、去重与内容过滤，再经 Hunspell 与 LanguageTool 结合正则表达式与人工抽检修正后批量入库。志愿者在网页端朗读成片段，再经社区验证或受过训练的语言学验证者复核后进入公开版本。同期动员管线并行推进 2022 年 12 月校园试点、2023 年至 2024 年线上广告加 17 个市镇现场采集、大学学分制、半日 Validatón 验证马拉松与企业 Faino x Nós 活动，并将自发问答语音作为朗读之外的补充模态，直击方言覆盖与持续参与根因。

**关键实验与核心代价：** 在 MCV-22 加利西亚语文本库的词汇多样性评测设置下，以类型/形符比为原文指标，加利西亚语为 49.67%，低于最强可比基线加泰罗尼亚语的 58.85%，亦低于英语的 57.29%，表明词汇覆盖中等但仍有差距。该库共 696,448 个句子与 6,030,332 个词，平均 8.66 词每句，含 121,385 种词形、12,915,511 个音节与 29,989,344 个双音素，已验证句子 696,265 个，音节种类 5,861 个，双音素种类 1,101 个。语音侧共 262,400 个片段约 364.54 小时，其中 136.74 小时获至少 2 人验证，最新未发布版本总量约 409 小时，贡献者 6,866 人，验证量 282 小时，自发语音子集含 2,184 个片段约 5 小时，其中 1.88 小时已转写。人口统计方面，170,228 个片段占 64.87% 缺性别信息，34,348 个片段占 13.09% 标为男性，56,595 个片段占 24.57% 标为女性，1,229 个片段占 0.47% 标为其他，年龄侧 24.67% 片段来自 0 至 39 岁，19.97% 来自 40 至 69 岁，0.05% 来自 70 岁以上，逾半数缺年龄标注，本文未报告词错率等识别精度实验，验证滞后与匿名贡献是主要代价。

**适用边界与深读导览：** 结论成立依赖 CC0 文本可得性、语言学家人工策展、平台双人验证与机构持续动员，未覆盖未注册匿名贡献的性别与年龄推断、离散方言标签缺失下的口音鲁棒性，以及朗读体向自发语码转换场景的迁移能力，也不构成部署级成本与延迟依据。欲深究文本清洗与音节双音素统计可查第 5.2 节与表 1，欲核对录制量、验证率与性别年龄缺失的跨语言对比可查第 6.1 节与图 5 至图 7，欲复现动员与伦理治理细节可查第 5.3 节至第 6.2 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：文本库达696,448句与6,030,332词，音节种类5,861与双音素种类1,101，词汇与协同发音覆盖基础扎实。

- 核心优势：保留MCV双人独立验证并叠加4名专业语言学家集中复核，验证量从136.74小时提升至282小时。

- 核心优势：语音经MCV以CC0发布且读文本库与处理脚本经GitHub公开，符合FAIR可查找可重用原则。

- 主要短板：平均词形复现49.67次被表述为类型形符比49.67%，女性56,595片标注24.57%存在字面算术出入。

- 主要短板：未报告词错率等识别精度实验，自发语音仅1.88小时已转写，性别缺失64.87%且无方言标签验证。

- 主要短板：音频采集采样率与设备参数未说明，验证指南全文与现场方向性记录未并入公开元数据。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 78. [瓜德罗普法语口语中宾语实现的识别与句法评测](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-180-37d6f42e22/)

> 英文题目：*[Object Realisation in Spoken Guadeloupan French: Evaluating NLP Models for an Under\-Resourced Variety](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-180-37d6f42e22/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 5.3/10 | 技术严谨 7.2/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 4.7/10 | 开源 0.0/10 | 可复现 7.7/10 | 工程/实践 3.9/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.180/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.180.pdf)

👥 **作者与机构**

- Amalia Canes Nápoles：机构信息未能从会议 PDF 纯文本可靠映射
- Sophie Repp：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 研究对象是电台来电节目 Allô j'écoute 中的瓜德罗普法语（Guadeloupean French， GuaFr）口语，输入为 26–30 分钟节目中的社区呼入对话，输出为文字转写与通用依存（universal dependency， UD）标注的宾语结构。该变体与六角法语（Hexagonal French， HexFr）在语音与句法上存在差异，并与瓜德罗普克里奥尔语（Guadeloupean Creole， GuaCr）发生语码转换，典型现象是语境给定宾语可空位，如 manioc 后省略宾语附着词，以及部分词与方位词的空位。现有自动语音识别（automatic speech recognition， ASR）多受语言模型高频搭配牵引而规范化口语省略与克里奥尔语形式，书面训练的 UD 解析器则难以处理中断、省略与缺标点的自发话语，而韵律引导的切分被视为影响口语解析的关键变量。

**核心思路与方法架构：** 核心洞察是把声学忠实度与切分可靠性当作可控杠杆，在不重训模型前提下暴露并度量接触变体的系统性偏差。第一步做字面法语解码，冻结 Whisper 声学模型并削弱语言模型牵引，具体固定语言为法语以防多语跳转，将 condition_on_previous_text 置为 false 并去掉初始提示以切断跨窗搭配预期，再将 beam_size 与 best_of 均收至 1 转为贪婪确定性搜索，并将 temperature 固定为 0.0、patience 降至 1.0 且关闭阈值过滤，使假设更贴近实际发音而非最合乎预期的六角法语。第二步做切分条件组合，将贪婪解码输出的带标点文本沿是否保留 Whisper 标点、是否施加人工主句块与是否启用 Stanza 分句构成 8 种条件，分别送入冻结的 Stanza 解析器，以检验韵律代理标点与可靠边界对自发话语中断与缺标点的修复作用。第三步做宾语聚焦评估，将直接宾语、间接宾语与斜格论元等按动词论元需求对照统计，并单列轻动词宾语与控制结构施事等类别，重点考察空宾语漏检与标签混淆的走向，从而把解码与切分效应归因到时长、说话人克里奥尔语比例与声学上下文。

**关键实验与核心代价：** 在人工 Praat 切分参考上，基线平均词错率（word error rate， WER，越低越好 ↓）为 0.233，字面设置为 0.242，前者低于后者，中位数分别为 0.111 与 0.125，字符错率（character error rate， CER，越低越好 ↓）分别为 0.153 与 0.160，前者低于后者，替代约 0.94–1.02，删除约 0.55，插入约 0.32。时长越长 WER 越低，字面设置在较长段略好，克里奥尔语占比极低者偏向基线占优。将相邻同说话人片段拼接后联合解码，基线 WER 从 0.233 变为 0.377，字面设置从 0.242 变为 0.383，Wilcoxon 符号秩检验 n 为 359，中位差分别为 -0.067 与 -0.056，p 分别小于 10-23 与 10-24。话语标记保留率两设置均为 0.875，不流利保留率 0.625 与 0.642，后者高于前者，ce 幻觉率 0.220 与 0.140，后者低于前者。解析宏平均中 W-A-S 与 W-A-s 精确率 0.708、召回率 0.716 与 F1 0.712 为 8 条件最高，精确率最低为 w-a-s 的 0.589，召回率最低与 F1 最低均为 w-a-S 的 0.655 与 0.619。空宾语误分类为 100%，波动为 0 个百分点，属系统性漏检。

**适用边界与深读导览：** 结论成立于 12 位说话人、359 个评估片段与 348 个宾语词元的单档电台接触场景，小支持标签估计不稳定，且无真实延迟与吞吐实测，不适用于长时会议或实时部署的直接推广。欲深究字面解码参数取值、8 种切分条件定义与波动边归因，可查阅下方方法概述和架构与实验结果中的条件说明与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在359个片段上完整保留逐段与联合解码负结果对照并以Wilcoxon检验给出中位差与极小p值量化退化边界。

- 核心优势：以W/w是否保留标点等三因子正交出8种解析条件并给出三步确定性归一与左连接，实现可核对的切分效应分离。

- 主要短板：评估仅12位说话人359片段348宾语词元且长段克里奥尔语被排除，结论限于单档电台短片段接触口语。

- 主要短板：全文无真实延迟吞吐显存功耗实测且结论不适用于长时会议或实时部署直接推广，工程验证缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 79. [Ramsa 阿联酋阿拉伯语语音语料的构建与零样本识别合成基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-250-2f7ef076f0/)

> 英文题目：*[Ramsa: A Large Sociolinguistically Rich Emirati Arabic Speech Corpus for ASR and TTS](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-250-2f7ef076f0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.4/10 | 技术严谨 6.0/10 | 实验充分 5.4/10 | 清晰度 5.1/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.7/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.250/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.250.pdf)

👥 **作者与机构**

- Rania Al\-Sabbagh：Department of Foreign Languages, University of Sharjah, UAE

📌 **核心摘要**

**问题与瓶颈：** 阿联酋阿拉伯语口语技术资源规模小且社会语言学维度缺失。既有最大资源 ADI17 约含 112 小时阿联酋语音却无性别与次方言元数据，Alsanaa 仅 4 小时单一位男性贝都因遗产文本朗读，Casablanca 阿联酋部分约 6 小时，Mixat 约 14.9 小时两档播客，ZAEBUC-Spoken 为 11.9 小时角色扮演 Zoom 交互。城市、贝都因与山地 / 希赫次方言的音系替换、弱化连读及语码转换使转写与建模困难，重叠对话与可变录音条件进一步抬高识别与合成门槛，领域内缺乏可比零样本基线。

**核心思路与方法架构：** 与既有单一方言小库相比，增量在于构建约 41 小时、157 位说话人（59 位女性、98 位男性）的 Ramsa 语料，论文称含 91 段独白与 79 段对话，覆盖结构化访谈与 10 档国家电视节目，包含独白与对话、短中长三档时长及有无片头片尾与背景音乐条件。一段访谈录音以 MP3 原格式不重编码保存，按交际行为切分为话语，保留弱化与方言音变后以方言正字法转写，再以标点归一后文本作为评测依据。约 10% 子集约 246 分钟、29,301 词符、11,207 词形、3,096 句话语用于商业与开源模型零样本评测，冻结预训练模型不做微调，直接检验泛化能力。

**关键实验与核心代价：** 在上述 10% 子集文档级词错率（Word Error Rate，WER，越低越好 ↓）与字错率（Character Error Rate，CER，越低越好 ↓）评测中，Whisper-large-v3-turbo 平均 WER 0.268、CER 0.144，低于 AssemblyAI Universal-2 的 0.354、0.175 与 Gladia 的 0.347、0.175。语音合成以金标转写合成再经 Whisper-large-v3-turbo 回转写评可懂度，MMS-TTS-Ara 平均 WER 0.285、CER 0.081，低于 ArTST 的 0.373、0.161。重叠密集的 Maṭbakh al-Dār 在所有系统中误差最高，语音识别 WER 约 0.727 至 0.790，语音合成 WER 达 0.455 至 0.579。评测未含人工平均意见分（Mean Opinion Score，MOS，越高越好 ↑），主客观一致性无法判断。本次评测均为冻结预训练模型的免训练调用，语音识别侧三系统均以 MP3 原格式默认参数直接解码，其中 Whisper-large-v3-turbo 为 1.55 billion 参数编码器解码器结构并将解码层从 32 层剪枝至 4 层以加速推理，解码采用波束宽度 5 与 30 秒时间戳分段且输出去除标点按文档级统计，Gladia Solaria 标称中断延迟低于 300 毫秒而 AssemblyAI Universal-2 为在 12 million 小时多语音频上训练的专有 Conformer-RNN-T 结构。语音合成侧两系统均保留默认配置与自动说话人嵌入并以金标转写直接合成，其中 MMS-TTS-Ara 采用端到端对抗训练条件变分自编码器加神经声码器结构无需外接声码器，合成音频再经冻结 Whisper-large-v3-turbo 回转写评可懂度，因而未产生微调训练开销也未实测显存与实时率。

**适用边界与深读导览：** 结论仅在已转写 10% 子集、零样本、无微调条件下成立，语料仍以城市次方言为主，贝都因与山地 / 希赫覆盖少，标注者年龄集中于 20 岁至 40 岁，访谈样本女性 13 位而男性仅 1 位。访谈音频受限共享，广播音视频因版权不分发，仅提供官方链接与元数据，制约复现与扩展。论文第 1 节称 Casablanca 女性占 25.57%，第 2 节称 25.75%，原文如此报告，存在字面算术出入，原文未解释。欲深究话语切分操作标准、方言正字法细则与分节目误差分布，可查阅下文方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：约41小时157位说话人覆盖访谈与10档电视节目，规模与社会语言学元数据显著超越既有4至15小时小库。

- 核心优势：以交际行为三标准切分话语并保留方言音变的正字法体系，设切分与转写双裁决流程可核查。

- 核心优势：同一10%子集上对比3个识别与2个合成系统并给出分来源文档级误差，揭示重叠对话失效边界。

- 主要短板：出生酋长国与次方言小计均为13位而总数14位矛盾，访谈时长2小时43分与161分钟出入未解释。

- 主要短板：合成仅以Whisper回转写客观可懂度评价而无人工MOS，主客观一致性无法判断且存在同系偏向。

- 主要短板：访谈需机构协议受限申请而广播因版权不分发且无可验证公开仓库，直接制约复现与扩展。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 80. [用两个共振峰画出舌头：AURORA 舌反演模型的教学与临床逻辑](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-441-367eedbf75/)

> 英文题目：*[AURORA Model of Formant\-to\-tongue Inversion for Didactic and Clinical Applications](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-441-367eedbf75/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学到构音反演](/audio-research-portal/papers/?concept=task.acoustic-articulatory-inversion)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **应用**：[教育](/audio-research-portal/papers/?concept=application.education)；[医疗音频](/audio-research-portal/papers/?concept=application.medical)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 5.9/10 | 技术严谨 6.6/10 | 实验充分 4.8/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.441/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.441.pdf)

👥 **作者与机构**

- Patrycja Strycharczuk：机构信息未能从会议 PDF 纯文本可靠映射
- Sam Kirkham：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 元音第一共振峰 F1 与第二共振峰 F2 是解释元音听感与辅助临床评估的核心声学量，教学与治疗中常需将其翻译为舌体高低与前后等构音语言。现有通俗解释多沿用 F1 上升对应舌体降低、F2 上升对应舌体前移的简化隐喻，临床亦据此指导发声训练，如建议舌前移以提升 F2。该隐喻的根本失效在于共振物理非线性、F1 与 F2 声学耦合以及舌高、舌位与舌形相互依存，单维对应无法刻画谐振腔体积变化。完整生物力学与声学解释概念复杂且耗时，难以在课堂与诊室有限时间内讲清，因此需要兼顾准确与直观的可视化桥梁。

**核心思路与方法架构：** AURORA (Acoustic Understanding and Real-time Observation of Resonant Articulations) 以含 F1 与 F2 交互项的多元线性回归同时预测舌位移与舌形，保留双输入与线性可解释性以直击耦合与依存根因。沿一条样本看，输入为某元音中点以 Hz 为单位测得的 F1 与 F2 值，模型输出 6 个构音参数，包括会厌谷 DLC 关键点 1 与舌尖 DLC 关键点 11 的水平与垂直坐标，以 mm 为单位，以及舌形主成分 PC1 与 PC2 得分。PC1 与 PC2 经特征向量基逆投影恢复为归一化舌形，再以预测的会厌谷至舌尖参考向量确定旋转、平移与缩放，经 Procrustes 分析反归一化得到轮廓。轮廓由原始 11 个点经分段三次多项式平滑并插值为 100 个点，保持关键点位置不变，实时应用经预编译查找表查表显示。训练数据为 40 位英格兰北部英语母语者的同步超声与音频，共 3856 个词例，超声采样为 59.5-101 帧每秒，中位数为 81.3 帧每秒，数据先按说话人中心化以削弱探头放置差异。

**关键实验与核心代价：** 原文不追求最大反演精度，仅以定性网格预测与平均轮廓对照评估，以 40 位说话人共 3856 个词例的分布为评测设置，以第 5 分位数低端条件为对照、高分位数高端条件为比较对象，在原文指标 F1 上，F1 高端条件 903 Hz 高于 F1 低端条件 320 Hz，四步组合网格预测显示高 F2 对应拉长平直舌根而低 F2 对应舌背与舌根凸起，且 F1 与 F2 交互影响舌前部凸凹与最高点前后位置。与按词项平均的真实平均舌轮廓对照，预测总体接近，仅圆唇元音 booed 明显失配，预测位置更靠后偏低，原因是未建模圆唇对共振峰的降低作用。主要代价是模型仅建模舌体，间接反映下颌而可能低估其运动，未包含唇、软腭与被动构音器，计算上以线性回归与查表实现低开销，但原文未披露实测时延或吞吐测量。

**适用边界与深读导览：** 结论成立前提限于英格兰北部英语 b__d 单音节词语境、未归一化 Hz 输入与以女性为主的平均，跨性别、跨方言与跨语言泛化未经检验，圆唇等情形已知不适用，地域发音设定偏置无直接证据但不能排除。配套 Shiny 交互应用与实时生物反馈原型可对照查看频谱与预测舌形现象，不替代临床疗效验证，深究回归公式与重建流水线可查阅方法概述和架构，网格预测与平均轮廓对照细节可查阅实验结果，开源与复现边界可查阅开源详情。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以含F1×F2交互项的多元线性回归同时预测位移与形状，显式建模声学耦合且保持线性可解释性。

- 核心优势：基于40位说话人3856词例同步超声与音频，经说话人中心化与Procrustes归一化分离形状变异。

- 核心优势：四步网格预测呈现系统性交互形态，并保留booed圆唇失配负结果以诚实划定适用边界。

- 主要短板：评估仅为定性视觉检验，无客观相似度数值、测试集划分、基线对比、消融与统计检验。

- 主要短板：以预编译查找表宣称低开销实时生物反馈，却未披露实测时延、吞吐、帧延迟与硬件规格。

- 主要短板：模型仅建模舌体且使用未归一化Hz均值，圆唇系统性失效而跨性别跨方言跨语言泛化未经检验。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 81. [法语口音分类评测数据集的构建与人类感知的难度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-450-90f82c6ff8/)

> 英文题目：*[Building a Dataset for French Accent Classification Evaluation: Are We There Yet?](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-450-90f82c6ff8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.2/10 | 技术严谨 5.6/10 | 实验充分 6.9/10 | 清晰度 5.2/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.9/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.450/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.450.pdf)

👥 **作者与机构**

- Diandra Fabre：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Mathieu Avanzi：机构信息未能从会议 PDF 纯文本可靠映射
- François Portet：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France

📌 **核心摘要**

**问题与瓶颈：** 本文处理法语口音分类，输入为访谈录音切出的语音，输出为 8 类地区口音标签，涵盖加拿大法语、加勒比、中部法语、东部和北部法语、北非、太平洋和印度洋地区、南部法语与撒哈拉以南非洲法语。现有主流路线依赖自监督学习 (Self-Supervised Learning, SSL) 表示与 Common Voice 等众包语料，但法语 SSL 预训练中非标准口音不足 1%，且标签多为自我申报的法国法语或以母国代替口音，无法区分本土内部差异与海外变体。感知层面，本土听者通常只能区分南部、北部与东部 3 类大口音，10 秒左右的短时信号更放大了中部与东北部等邻近变体的声学重叠，导致训练偏置与评测缺口相互强化。

**核心思路与方法架构：** 与把瑞士、比利时与德国合并并把法国及海外合并为 1 类的 4 分类 Voxlect 基线相比，本文增量在于按社会语言学感知证据细化为 8 类，并以协同标注扩展 Corpus du Français Parlé de nos Régions (CFPR) 为评测基准，同时用 87 位参与者感知实验标定人类上限。沿单条样本看，训练用 3 秒至 13 秒、16 kHz 重采样语音，经大规模多语言语音 (Massively Multilingual Speech, MMS) 微调的语言识别模型 MMS-LID-256 (facebook/mms-lid-256) 提取表示后送入新设的 8 类分类层，原文称冻结全部骨干权重并替换分类层后微调。类别不平衡以焦点损失 (Focal Loss) 与加权随机采样加平衡采样器缓解，优化器为 AdamW 加带预热的余弦学习率调度，共训练 10 个轮次并按轮次验证保留最优，推理时对同一说话人的全部切段预测取众数得到说话人级标签，整个流程为离线整句分类，未涉及流式或严格因果约束。

**关键实验与核心代价：** 在 CFPR 的 186 位说话人、6599 段切分上，87 位参与者多数投票与协同金标签相比有 55 位说话人不一致，对应准确率为 70.4%，高于同一基准上自动分类的全局水平，Krippendorff Alpha 与 Cohen Kappa 均为 0.62，而全票 Alpha 仅 0.266，去除低置信后 1025 票时仅 0.345，高置信子集 651 票时也仅升至 0.453，说明邻近口音难以稳定区分。同一 CFPR 上，仅用 Common Voice 22.0 训练的 M_cv22 全局准确率为 40.98，加入 28.35 小时增强数据后的 M_aug 全局准确率为 25.04，原文如此报告，整体下降而宏平均召回从 37.28 变为 41.43，呈现精度与覆盖的权衡。分地域看，南部法语准确率从 45.33 变为 58.27 且 F1 分数从 0.411 变为 0.432，加勒比从 6.83 变为 53.41 且 F1 分数从 0.116 变为 0.463，太平洋地区从 5.15 变为 52.06 且 F1 分数从 0.034 变为 0.063，小类别覆盖改善伴随优势类别预测分散与过泛化，未披露训练与推理的显存、RTF 或时延实测。

**适用边界与深读导览：** 上述结论成立前提是 CFPR 以特定地区招募为主、感知实验每人取 2 段平均 11.05 秒的访谈切段及童年居住地可查，童年代理准确率为 87.1% 而现居地代理仅 68%，意大利等变体、单城噪声增强与长时自发对话均未覆盖，自动口音分类尚不能直接用于语音识别公平性审计或说话人识别部署。本文未提供可试听的音频演示页，复现与误差分布需查阅下方方法概述和架构、实验结果与细节详述中的类别定义、投票划分与混淆矩阵说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以186位说话人CFPR为基础完成8类协同听辨金标签并附出生地现居地元数据核查。

- 核心优势：以87位参与者2053票感知实验标定人类上限并给出三档置信与一致性系数。

- 核心优势：在同一CFPR上对比M_cv22与M_aug及Voxlect四类归并并报告分项准确率与F1。

- 主要短板：表2多类分项数值上升而正文称中部与东部下降明显且全局40.98变为25.04未解释。

- 主要短板：冻结全部权重与微调分类层表述存在张力且法国法语归入中部假设缺乏独立验证。

- 主要短板：感知每段中位数仅4票且19%并列加北非增强集中单城噪声小类仅5至7人代表性不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 82. [法语嗜睡语音语料库 Medispeech：朗读与自发语音的生态采集与时长验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-452-6ab494a5bb/)

> 英文题目：*[Medispeech: A French Reading and Spontaneous Speech Corpus for Sleepiness Estimation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-452-6ab494a5bb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 5.1/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 4.2/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.452/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.452.pdf)

👥 **作者与机构**

- Colleen Beaumard：LaBRI CNRS UMR 5800, Univ\. Bordeaux, Bordeaux INP, F\-33405 Talence, France；SANPSY CNRS UMR 6033, Univ\. Bordeaux, F\-33000 Bordeaux, France
- Vincent P\. Martin：Univ\. Lorraine CNRS, Inria, LORIA, F\-54000 Nancy, France
- Charles Brazier：LaBRI CNRS UMR 5800, Univ\. Bordeaux, Bordeaux INP, F\-33405 Talence, France
- Julien Coelho：SANPSY CNRS UMR 6033, Univ\. Bordeaux, F\-33000 Bordeaux, France；CHU Bordeaux, University Department of Sleep Medicine, F\-33000 Bordeaux, France
- Jean\-Luc Rouas：LaBRI CNRS UMR 5800, Univ\. Bordeaux, Bordeaux INP, F\-33405 Talence, France
- Pierre Philip：SANPSY CNRS UMR 6033, Univ\. Bordeaux, F\-33000 Bordeaux, France；CHU Bordeaux, University Department of Sleep Medicine, F\-33000 Bordeaux, France

📌 **核心摘要**

**问题与瓶颈：** 日间过度嗜睡与多种神经与心血管疾病相关，还会升高交通事故与致残风险，而金标准诊断需要在医院完成持续一整天的多次睡眠潜伏期检查，对患者耗时且对医院成本高，因此临床需要可在日常生态条件下定期采集症状的低成本工具。语音经智能手机采集被视为候选方案，但现有语料难以同时满足四个条件，即包含自发语音任务、采用智能手机录音、使用经医学验证且特异于嗜睡的度量、覆盖法语母语者。既有德语 SLC 与 SLEEP 语料以麦克风或头戴麦克风录制朗读与半自发语音且嗜睡度量未经医学验证，英语 Voiceome 数据集虽有 6 650 名智能手机受试者却采用无法区分嗜睡与疲劳的斯坦福嗜睡量表，表演类语料为演员扮演且无真实嗜睡标签，法语 MSLT 语料虽有平均睡眠潜伏期标签却仅含麦克风朗读而无自发与手机录音。

**核心思路与方法架构：** 与最接近的法语 MSLT 朗读语料相比，本文保留《小王子》朗读对照与平均睡眠潜伏期金标准标签，增量在于新增日常生活半自发问答与医学导向自发问答，并以入门级智能手机与专业麦克风双通道同步录制配合专用应用模拟居家采集。单条样本流程可沿一名受试者一次会话追踪，检查前先填写 1 至 9 分的卡罗林斯卡嗜睡量表，随后手持距面部约 15 cm 的 Redmi Note 11 手机并面对距口部约 20 cm 置于桌面的 Beyerdynamic MPR 210 麦克风与 TASCAM DR-40X 录音机，在 48 kHz 16 位 PCM WAV 下同步录音，后期转为单声道 16 kHz 并归一化至 -3 dB。同一会话内先朗读约 219 至 248 词的文本，再从未答题库随机抽 5 道日常题自选 1 道按屏幕 30 秒计时器作答，最后回答当次对应的医学自发问题且不设最小时长，5 次会话在 9 时至 17 时每 2 小时重复并同步记录脑电睡眠潜伏期，同时采集人口学与多份嗜睡共病成瘾问卷以完成表型刻画。

**关键实验与核心代价：** 在 59 名受试者按平均睡眠潜伏期划分的比较中，特发性嗜睡组 13 名平均睡眠潜伏期不高于 8 分钟而非嗜睡组 46 名高于 8 分钟，睡眠潜伏期中位数分别为 6.0 分钟与 14.8 分钟，前者低于后者，Mann-Whitney 检验 p < 0.001，而即时主观卡罗林斯卡量表中位数均为 4.0 分且组间无差异，长期 Epworth 量表等功能影响与共病成瘾量表同样未见组间差异。时长验证显示朗读任务每会话中位总时长在 70.9 秒至 77.8 秒之间且有效语音时长在 59.3 秒至 66.7 秒之间，半自发任务中位总时长在 28.0 秒至 29.2 秒之间且有效时长在 22.4 秒至 24.3 秒之间，均高于 20 秒稳定特征阈值，而自发任务有效时长中位数多在 17.2 秒至 21.5 秒之间且仅第 1 会话高于阈值。线性混合效应模型显示受教育年限对朗读时长呈负向关联而对半自发与自发总时长及有效时长呈正向关联，会话次数对后两类任务呈负向关联，摘要称 1 729 条共 21 小时而设备分表为麦克风 820 条 9 小时 52 分 02 秒加手机 815 条 9 小时 50 分 52 秒且结论称 19 小时 49 分钟，原文如此报告，存在字面算术出入，原文未解释，本文亦未提供嗜睡语音估计模型与人工听测或神经代理指标对比。

**适用边界与深读导览：** 结论仅在成年法语母语、疑似特发性嗜睡住院人群、医院病房内有调查员在场的双设备采集条件下成立，尚未验证居家无人值守、其他语言或病因人群以及入门机型之外设备的泛化性，且数据因敏感性明确不共享，双设备音质对比与嗜睡声学特征建模仍列为未来工作。希望复核公式变量、任务文本与统计细节的读者，可对照下方方法概述查采集与应用链路，对照实验结果查组间中位数与分会话时长及教育与会话效应的回归系数。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以平均睡眠潜伏期金标准加卡罗林斯卡双标注结合手机与专业麦克风双通道同步采集，覆盖朗读与两类自发任务。

- 核心优势：半自发任务经四约束文献回顾与38人试测并用rVADfast时长与情绪唤醒度筛选，形成任务筛选与时长验证闭环。

- 核心优势：手机端朗读有效时长59.3秒至66.7秒与半自发22.4秒至24.3秒均高于20秒阈值并报告教育与会话显著效应。

- 主要短板：摘要称1729条21小时与分表麦克风820条加手机815条合计1635条及结论19小时49分钟存在未解释字面算术出入。

- 主要短板：全文未提供嗜睡语音估计模型与基线性能对比，自发任务4/5会话有效时长低于20秒阈值且阳性组仅13名。

- 主要短板：数据因敏感性明确不共享且无代码权重与可验证官方链接，无法形成可复用公开基准产物。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 83. [澳大利亚儿童讲故事语音的自动辅助转写与人工校对规范](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-458-23f091c4d3/)

> 英文题目：*[AusKidTalk: Developing Transcription Guidelines for Continuous Australian English Child Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-458-23f091c4d3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 5.2/10 | 技术严谨 6.2/10 | 实验充分 6.0/10 | 清晰度 5.4/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.5/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.458/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.458.pdf)

👥 **作者与机构**

- Tuende Szalay：The University of Sydney；University of New South Wales
- Zheng Nan：University of New South Wales
- Renata Huang：The University of Sydney；Macquarie University
- Mostafa Shahin：University of New South Wales
- Sirojan Tharmakulasingam：University of New South Wales
- Kirrie Ballard：The University of Sydney
- Beena Ahmed：University of New South Wales

📌 **核心摘要**

**问题与瓶颈：** AusKidTalk 故事讲述任务需将平均 3.5 分钟的半自发连续儿童语音转为带时间对齐的正字法转写，输入混有儿童、访谈者与背景噪声，输出需保留轮次、非词与停顿标记。儿童语音存在假启动、部分词、难理解词与形态句法错误，且覆盖 3-12 岁未识字儿童，年龄相关的解剖、发音与语言变异大。在成人语音上训练的自动语音识别（automatic speech recognition, ASR）工具在儿童语音上差 2-5 倍，叠加美国英语训练与澳大利亚英语口音失配及双说话人短样本的说话人日志错误，纯手工转写可达语音时长 50 倍且细节越多一致性越低。

**核心思路与方法架构：** 核心直觉是冻结已有自动工具链不变，以面向叙事任务的手工校对协议直击日志与口音误差。以单个儿童样本为例，Android 平板呈现卡通与 13 个图片提示并用领夹与定向麦克风录音，1 秒高频音与时间戳先定位任务区间并对齐图片提示。NeMo 完成说话人日志后 UNSW ASR 生成含图片提示、词级转写与儿童轮次的三层 Praat 文本网格，经质量预筛后进入离线手工校对。校对遵循识别儿童轮次、修正边界与正字法、标注停顿重叠与非词的五步指南，定制界面自动合并轮次并提示可疑停顿位置，全程 ASR 参数冻结仅做推理，更新只发生在人工转写层。访谈者仅在图片首尾提示的设计使成人语音多落在轮次首尾，缩短轮次即可去除，从而降低包含性转写负担。

**关键实验与核心代价：** 在 261 名儿童的故事讲述数据上，3261 个自动轮次中有 83.7% 与单个手工轮次匹配，3831 个转写对的平均重叠率为 0.7，1:1 对应时升至 0.9。在 252 名儿童 1:1 重叠轮次对的评测设置下，以 3-5 岁组为对照，平均词错率（word error rate, WER, 越低越好 ↓）从 3-5 岁组的 32% 降至 9-12 岁组的 19%，低于对照组并随年龄单调下降，6-8 岁组为 22%，总体为 23%。手工校对平均约 40 分钟，约为 3.5 分钟音频的 11 倍，低于 Cieri 2009 年报告的可比人工核验 15 倍的开销。真值检验共提交 25 份，通过 15 份，主要代价是日志错误引入的成人语音需人工删除，低重叠与高 WER 强相关进一步推高了校对负担。

**适用边界与深读导览：** 结论依赖访谈者培训、高频音与时间戳可用、具语言学语音学背景的标注者及预筛后相对清晰的任务样本，未覆盖更年幼、言语障碍、重噪声、纸质流程无时间戳及日志完全失效情形。191 个文件未能预处理与部分儿童成人未能分离的事实说明流程对采集规范与日志质量敏感，原文数量存在字面算术出入且未解释。深读可查下方长文的方法架构章节看五步指南与界面设计，实验章节看重叠率公式、标记规则与年龄分组证据。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：五步正字法指南与Praat弹窗校对界面规则完整，自动合并编号插入保存形成可执行流程。

- 核心优势：在261名儿童数据上系统报告重叠率年龄分组WER与GT一致性检验及耗时对比，数据链条完整。

- 主要短板：429与431、297与298字面数量出入原文未解释，存在表文算术矛盾。

- 主要短板：真值检验仅6个文件25次提交且停顿重叠位置不比对，15倍基准为跨语料对照而非同数据公平比较。

- 主要短板：数据集未提及下载方式且模型权重未提及，核心语料产物不可达。

🔗 **开源资源**

- 论文所列链接：<https://github.com/rbtbecontinued/auskidtalk> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 84. [SALA N 尼日尔八种语言大规模语音数据集解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-460-6f77bc147f/)

> 英文题目：*[SALAN: A Massive ASR Dataset for the Languages of Niger](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-460-6f77bc147f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.4/10 | 技术严谨 5.6/10 | 实验充分 6.0/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.2/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.460/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.460.pdf)

👥 **作者与机构**

- Mamadou K\. Keita：Rochester Institute of Technology
- Christopher M\. Homan：Rochester Institute of Technology
- Emily Prud’hommeaux：Boston College
- Abdoulaye Sako：ESEO
- Seydou Diallo：DAUST

📌 **核心摘要**

**问题与瓶颈：** 尼日尔 8 种本土语言的语音转写需求明确，输入为电台新闻播客与社区录音中的连续语音，输出为对应文字，直接影响听写与语音交互在低识字率人群中的可用性。在人工校对的 10 小时 Zarma 数据上，MMS 模型的词错误率（WER，越低越好 ↓）为 43.8%，字符错误率（CER，越低越好 ↓）为 29.6%，在 10 小时 Hausa 数据上分别为 35.3% 与 22.7%，表明通用多语模型难以直接满足准确转写。瓶颈在于音频混杂与书写不规范，旧档案音乐片头、背景噪声与设备频响差异并存，Zarma 与 Hausa 等声调语言的停顿切分影响语义，而除这 2 种语言外缺乏母语校对人力，自动转写错误难以消除。

**核心思路与方法架构：** 与 MMS 直接转写基线相比，本文保留 MMS 初转写与强制对齐，增量在于引入人工校对分支与基于不确定性的主动学习扩标，并用域内无标注语音做继续预训练后再微调。以一段 Zarma 广播录音为例，先去除前 7 秒至 16 秒的固定片头，再经 Resemble Enhance 去噪增强，按呼吸停顿切分为短句并为声调语言保留轻微停顿，送入 MMS 得到句级初转写后由强制对齐工具生成词级时间戳。若有 Zarma 或 Hausa 标注者则进入人工校对得到已验证转写，否则停留为原始 MMS 输出，论文保留原始长音频而不做说话人分离标注。实验采用离线处理，微调模型为 769M 参数的 Whisper-medium 与 300M 参数的 Wav2vec2 XLS-R-53，论文未说明采样率、帧率、特征维度与冻结更新边界，训练在 A100 GPU 上完成。该流程以去噪与保留停顿处理声学失配，以人工校对统一 Feriji 词典等正字法分歧，以继续预训练与主动学习弥补标注不足。

**关键实验与核心代价：** 在 10 小时 Zarma 人工校对训练集与 2 小时验证集上，Whisper 直接微调取得 WER 27.4% 与 CER 7.2%，低于同设置下 Wav2vec2 直接微调的 32.6% 与 11.3%，两者均低于 MMS 基线的 43.8% 与 29.6%。在 Wav2vec2 上先用 60 小时其他 6 种语言无标注语音做继续预训练再微调，WER 从 32.6% 变为 30.7%，CER 从 11.3% 变为 8.4%，作者称该改善不显著。主动学习先用 10 小时模型对 450 小时 Zarma 无标注音频按帧级 CTC 损失打分，选取 1000 个高不确定片段约 5 小时重标后扩至 15 小时训练，取得 WER 25.3% 与 CER 6.2%，数值上低于表 2 其余三行。该结果均为客观错误率，论文未进行人工主观听测，也未使用 UTMOS、DNSMOS 或 NISQA 等神经代理指标。代价方面，主动学习以标注量从 10 小时增至 15 小时换取收益，论文仅披露 A100 GPU 与 80GB 显存配置，未披露学习率、批量、轮数、训练时长与推理时延 RTF。

**适用边界与深读导览：** 结论成立前提限于 Zarma 广播新闻域与 10 小时至 15 小时微调范围，未覆盖其余 6 种语言原始转写质量、方言口音差异、强噪声部署与说话人相关分析。其余语言当前仍为未验证 MMS 输出，已验证部分词级准确率估计约 83% 至 94%，拼写变体如 Kwara 与 Kwaara 均可接受。论文未提供可试听演示页，深究转写流程可查阅方法概述对应段落，核对数值与训练设置可查阅实验与细节对应表格与条目。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：覆盖尼日尔8种语言超2000小时许可采集音频，其中110小时Zarma与Hausa经人工校对并统一正字法。

- 核心优势：在10小时Zarma上对比MMS基线与Whisper及Wav2vec2微调，主动学习取得WER25.3%与CER6.2%表内最低值。

- 核心优势：采用去噪增强与声调语言停顿保留切分并保留原始长音频，标注含Feriji词典规范与多人会商及词级对齐。

- 主要短板：除Zarma与Hausa外其余6种语言仍为可能含词级错误的原始MMS输出，去噪后仍残留噪声且未做说话人标识。

- 主要短板：仅10小时训练2小时验证而无独立测试集、无统计检验与无Hausa微调，主动学习增至15小时缺乏均匀扩标对照。

- 主要短板：表1转写小时数与正文转写100小时说法存在字面算术出入，原文未解释口径差异影响核对。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 85. [为荷兰语语调标注减负：ToneSwiper 的键盘式转录流程与小规模试点](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-464-cd0d3f0ac2/)

> 英文题目：*[ToneSwiper: Facilitating Manual ToDI\-annotation of Dutch Prosody](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-464-cd0d3f0ac2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)
- **科学主题**：[韵律](/audio-research-portal/papers/?concept=scientific_topic.prosody)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 5.6/10 | 技术严谨 6.4/10 | 实验充分 5.2/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.3/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.464/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.464.pdf)

👥 **作者与机构**

- Matthijs Westera：Leiden University Centre for Linguistics
- Ariëlle Reitsema：Leiden University Centre for Linguistics

📌 **核心摘要**

**问题与瓶颈：** 荷兰语语调研究需要专家按 ToDI 体系（Transcription of Dutch Intonation，高低调与重音和语调短语边界事件的组合）转写连续语音波形为离散事件序列，以支撑音系语用解释与自动转写方法的训练评测。通用工具 Praat 程序与 ELAN 程序以鼠标点选加键盘键入逐条加标签，难以在播放中同步定位，且不支持不变调实时音频拉伸，造成重复操作负担。自动方法在受限朗读上分数虚高而在自发对话上明显回落，说明瓶颈既在听辨本身，也在工具流程未能贴合小规模离散标签集。作者自估在 Praat 程序中转写 ToDI 耗时可达音频时长数十倍，而 ToBI 式转写文献曾报告 100× 至 200× 耗时，覆盖率因此受限。

**核心思路与方法架构：** 与保留通用声学分析不同，ToneSwiper 只做语调转写一件事，以方向直观的箭头键序列替代键入来直击定位与输入摩擦。单条 .wav 文件进入后，经 Parselmouth 调用 Praat 程序能力提取频谱与基频轨迹，再由 Matplotlib 绘制在主窗口中，播放位置条自左向右移动并在超屏时自动滚动保持同步。标注者在播放中或暂停时按键，如上箭头对应高重音、上加下对应降调 H*L、右加上对应高边界 H%，标签以文本气泡落在播放位置固定延迟之前的插入条处，延迟量可调至 0 以重合。- 与 + 键经 PyLibRb 对 Rubber Band 的封装实现不变调实时音频拉伸，F1 键提供帮助，鼠标仍可增删拖动气泡，最终以 Praat 程序点层或 JSON 按时间戳与标签二元组导出。分发为 Python 3.10 以上跨 Unix-like 与 Windows 的软件包，依赖 PyQt6 与 tgt 等，PyPI 当前 0.3.3 版，源码在 GitHub 公开，许可为 EUPL1.2，全程为离线文件转写而无训练环节。

**关键实验与核心代价：** 试点在荷兰语地图任务语料 1 段 4 分 15 秒自然对话上展开，切为 5 个约 50 秒片段，由 2 名受训作者标注者独立转写，语料共 800 词、平均 190 词每分钟，含快速轮替、重叠与反馈词等难点。在自动转写背景对照中，原文引述 Zhai 等 2023 未做分类条件下的 ToBI 转写结果，同一 F1-score 量表上边界检测为 0.86，高于重音检测的 0.82。双人贪心对齐在 100 ms 内精确匹配起步并放宽至近似标签，混淆集中于起始边界 %L 与 %H、终边界 H% 与水平边界 %、重音 H*L 与 L*H 与 H* 之间，多数分歧经首片段对齐讨论后被认为可消解。效率比较并非同音频受控对照，只能视为有利参考，主要代价是高互动单声道混合录音下听辨与对齐本身仍耗时，且程序目标为覆盖而非毫秒级精度。

**适用边界与深读导览：** 结论成立前提是受训标注者、荷兰语 ToDI 类别集、单声道混合但可分辨男女声的任务对话，且仅第一片段经过双人对齐讨论，其余片段独立标注。程序输入限于 .wav 文件，作者称 ≤100 ms 精度可行但未设放大功能，其他语言需重映射热键，清晰单人朗读更快仅为预期而未经验证。欲深读热键全表、延迟条与拉伸交互及贪心对齐与混淆模式，可查阅下文长文对应架构与试点分析章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：以方向直观箭头键序列替代完整键入，结合可调延迟插入条、自动滚动与不变调实时拉伸实现播放中同步落点。

- 核心优势：核心转写程序以PyPI 0.3.3软件包与GitHub源码按EUPL1.2公开，并支持Praat点层与JSON双向互操作。

- 核心优势：在高互动自然对话上报告双人贪心对齐间距分布与三簇混淆模式，并坦承非受控比较仅为有利参考。

- 主要短板：效率对比非同音频同人受控对照，贪心对齐阈值未经系统调优且混淆分析无显著性检验支撑。

- 主要短板：表文存在三处字面算术出入如609/866约70.3%却报告73%及28例拆分为21加8合计29而未解释。

- 主要短板：标注者即2名作者且仅单段单声道混合对话，固定延迟插入僵硬需频繁暂停回退且输入限.wav与源码固化热键。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 86. [IMaSC 棚内多发音人马拉雅拉姆语合成语料的构建与验证](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-465-1665175e3d/)

> 英文题目：*[IMaSC: A Malayalam Speech Corpus for High\-Quality Text\-to\-Speech Synthesis](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-465-1665175e3d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 5.9/10 | 清晰度 7.1/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.465/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.465.pdf)

👥 **作者与机构**

- Deepa P\. Gopinath：机构信息未能从会议 PDF 纯文本可靠映射
- Thennal D K：Language Technology Group, University of Hamburg
- Vrinda V\. Nair：机构信息未能从会议 PDF 纯文本可靠映射
- Swaraj K\. S：机构信息未能从会议 PDF 纯文本可靠映射
- Sachin G：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 任务是将马拉雅拉姆语文本映射为可听语音，输入为仅含马拉雅拉姆语字符与标点的句子，输出为 48 kHz 单声道 24 位录音室波形。该语言有 15 个元音与 36 个辅音，黏着构词使词长与词形变化极大，需要大词汇量覆盖。既有资源不足，IndicTTS 每语种约 8 小时，IndicSpeech 马拉雅拉姆语部分为 29.1 小时单女声且合成平均意见分低于印地语与孟加拉语，He 等众包语料仅 5.51 小时分布在 42 位说话人，IndicVoices-R 虽有约 83 小时但仅 5 小时为朗读且源自语音识别语料质量明显偏低。根本困难在于缺少音素平衡、大词汇量、录音室质量的多说话人朗读数据，形态音位变化进一步放大了数据稀缺的影响。

**核心思路与方法架构：** 与最接近的 IndicSpeech 单说话人路线相比，增量是保留维基百科公有领域文本来源，改为语言学家参与的音素平衡筛选、8 位说话人 deliberate 选择与录音室级音素级对齐，规模扩至 49 小时 37 分钟。沿单条样本看，取约 6 个词的文本，直接按含标点的马拉雅拉姆语字符集切分，利用字音接近一一对应，送入端到端 VITS 模型经文本编码、隐变量对齐与对抗波形生成输出波形，文本长度 40 到 100 个字符通常对应 2 秒到 8 秒音频。每位说话人独立训练一个模型，在 Tesla P100 GPU 上训练 60,000 步，原文未提及冻结预训练模块、流式约束与实时设置，连接两阶段声学模型与声码器的中间表示改由隐变量打通。

**关键实验与核心代价：** 主评测是在 8 位说话人各自数据上训练 VITS 并做众包平均意见分（Mean Opinion Score, MOS，越高越好 ↑）听测，由 20 名母语者对每位说话人评 10 句合成与 2 句真实录音共 96 个文本音频对，在 1 到 5 分自然度量表上平均合成 4.50 ± 0.04，同条件真实录音为 4.68 ± 0.08，各说话人合成分布在 4.38 到 4.60 之间且接近各自真实录音。语料规模对比在同一表内显示 IMaSC 以 34,473 句、225,781 词、49.63 小时、8 位说话人超过 Baby 等 11,300 句 17.89 小时、IndicSpeech 19,954 句 29.1 小时与 He 等 4,126 句 5.51 小时。代价侧仅报告每模型 60,000 步 Tesla P100 训练，原文未披露参数量、显存、实时率或推理时延，也未提供可核对的客观指标与消融，听测仅用人工 MOS 而无 UTMOS、DNSMOS、NISQA 等神经代理指标对照。

**适用边界与深读导览：** 结论仅在录音室朗读、标准方言、2 秒到 8 秒短句条件下成立，未覆盖即兴口语、噪声、远场与代码转换，也未验证多说话人联合建模，F4 达 9 小时 34 分钟而其余多为 4 到 6 小时，时长不均衡可能影响跨说话人比较。论文中未提及音频试听页与部署测量，试听现象无法核对。欲深究文本筛选与录音质检流程可查下文方法概述和架构，欲核对 MOS 与语料规模数字可查下文实验结果两表，复现缺口见细节详述与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：IMaSC以34473句225781词49.63小时8说话人全面超越可比既有语料，最大规模主张可核对。

- 核心优势：语言学家审核与全音素最低100次覆盖结合录音室阈值控制与音素级人工复核，对齐质量扎实。

- 核心优势：20名母语者96对听测报告均值与波动，合成平均4.50接近真实4.68，提供可核对主观证据。

- 主要短板：真实录音每说话人仅2句方差大且无显著性检验与客观指标对照，F4时长不均衡影响未分析。

- 主要短板：数据集无下载链接许可与获取方式，本工作代码与模型权重均未提及，无法核验获取。

- 主要短板：仅报告每模型60000步Tesla P100训练，未披露学习率批量优化器与模型规模等关键配置。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 87. [只用文本训练的大模型能感知符号音乐吗](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-733-ad0aacaa10/)

> 英文题目：*[Large Language Models’ Internal Perception of Symbolic Music](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-733-ad0aacaa10/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.6/10 | 技术严谨 5.6/10 | 实验充分 5.4/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 3.5/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.733/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.733.pdf)

👥 **作者与机构**

- Andrew Shin：Keio University
- Kunitake Kaneko：Keio University

📌 **核心摘要**

**问题与瓶颈：** 本文考察仅经文本预训练的大语言模型 LLM 能否从文字提示中处理与生成结构化符号音乐，输入为描述流派与风格组合的自然语言，输出为包含音高、时长、力度与起始时间的 MIDI 文件。代码与数学等符号域已显示 LLM 可由字符串关系迁移结构知识，但音乐兼具层级结构与时间动态，其非语言抽象性使直接生成 MIDI 序列的能力尚不明确。现有文本到符号音乐路线多依赖专用编码器解码器、音乐预训练或规则后处理，无法分离通用 LLM 自身的字符串建模能力，因而缺少对未改造通用模型基线能力的直接探针。

**核心思路与方法架构：** 与 Text2MIDI 等专用架构不同，本文保留单个未改造的 GPT-4 并去掉音乐预训练与规则后处理，仅以纯 JSON 字符串输出直接探针其生成能力。以 8 小节提示为例，形如为浪漫风格流行歌曲指定快乐情绪的文本经 LLM 生成 4 个音轨的元组列表，旋律约 16 个事件、和弦与贝斯各约 8 个事件、节奏约 16 个事件，取值限定为音高 0 至 127、时长 240、480 或 960 个 tick、力度 0 至 127、起始 0 至 7680 个 tick，节奏音高仅限 35、38 与 42，输出经解析校验后由 mido 库转为 8 小节、120 BPM 的 MIDI 文件。遍历 13 种流派与 25 种风格的 325 种组合、每种 50 首共得到 16250 个文件，正文称 780k 个音符事件、表 2 记为 783928 个音符事件、约 7.3M 个词元，LLM 不做音乐微调，仅在其合成数据上以后续 4 × 128 × 128 钢琴卷帘为输入训练下游卷积神经网络 CNN 与编码器解码器 Transformer，均为整段输入，未说明流式或实时处理，从而检验文本关系能否诱导出可分类的初级音乐结构。

**关键实验与核心代价：** 在 TOP-MAGD 流派分类上以加权 F1 为指标，CNN + LLM-MIDI 数据训练模型得 0.453，低于同表 MusicBERT 的 0.784，但高于直接向 LLM 提问的 0.150 与随机基线的 0.077；在 MASD 风格分类上同指标为 0.352，低于 MusicBERT 的 0.645 与 PiRhDy 的 0.471，却高于 melody2vec 的 0.299 与 tonnetz 的 0.253，显示合成数据可学到部分可分特征但远未达到人类作曲数据训练的水平。在 PiRhDy 旋律补全评测中以平均精度均值（Mean Average Precision，MAP）与 HITS@k 为指标，Transformer + LLM-MIDI 得 MAP 0.153 与 HITS@1 0.085，低于 MusicBERT 的 0.985 与 0.975，仅高于随机基线的 0.078 与 0.020，而 HITS@25 为 0.725 仍低于 pianoroll 的 0.995。论文未安排人工主观听测，仅用上述分类与排序指标。代价方面，固定的 8 小节、4/4 拍、3 种鼓音色与 120 BPM 约束简化了复调与配器，直接分类与合成训练均在复杂流派上退化明显，且下游模型训练 20 个轮次后仍与专用模型存在大差距。

**适用边界与深读导览：** 上述高于随机基线的结论仅在 8 小节四音轨、限定音高时长力度取值的合成 MIDI 与 TOP-MAGD、MASD、PiRhDy 评测划分内成立，未覆盖自由爵士等不规则节拍、多样配器、长结构乐曲，也未验证实时或部署条件，论文未提供可试听的音频演示页。欲深究提示模板与取值约束可查第 3 节与表 1、表 2，CNN 与 Transformer 结构与训练设置可查第 4.1 节，分类与补全的完整对照可查表 3 与表 5 及第 4.2 节讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以单个未改造GPT-4直出可解析JSON转MIDI，去掉音乐预训练与规则后处理，直接探针通用字符串建模能力。

- 核心优势：在TOP-MAGD、MASD与PiRhDy公开划分上对比MusicBERT等强基线，合成训练高于随机基线且数值完整可核对。

- 主要短板：原文未提供消融对照行与显著性检验，对照均在目标数据训练而本文模型仅在合成数据训练，公平控制不足。

- 主要短板：仅验证GPT-4却表述为任一LLM均可用，未报告JSON解析成功率与丢弃量，温度按序号模10步进表述含糊。

- 主要短板：补全用解码器概率矩阵与二值矩阵余弦相似度排序较为粗糙，严格字符串匹配可能惩罚合理的非精确分类。

🔗 **开源资源**

- 论文所列链接：<https://github.com/salu133445/pypianoroll> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 88. [沙特自发语音语料如何覆盖五大方言区的日常对话](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-124-9abd36a8ff/)

> 英文题目：*[Saudi ASWAT: A Large\-Scale Corpus of Spontaneous Saudi Arabic Speech](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-124-9abd36a8ff/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 7.0/10 | 技术严谨 6.2/10 | 实验充分 4.9/10 | 清晰度 5.2/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.124/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.124.pdf)

👥 **作者与机构**

- Abdullah I\. Alharbi：King Salman Global Academy for Arabic Language
- Afrah A\. Altamimi：King Salman Global Academy for Arabic Language
- Muneera Alhoshan：King Salman Global Academy for Arabic Language
- Amal Almazrua：King Salman Global Academy for Arabic Language
- Halah Munif Alharbi：King Salman Global Academy for Arabic Language
- Bayan M\. Almuqhim：King Salman Global Academy for Arabic Language
- Hawra Aljasim：King Salman Global Academy for Arabic Language
- Abdulrahman Alosaimy：King Salman Global Academy for Arabic Language
- Yahya A\. Asiri：King Salman Global Academy for Arabic Language
- Abdullah Alfaifi：King Salman Global Academy for Arabic Language

📌 **核心摘要**

**问题与瓶颈：** 阿拉伯语日常交流依赖地域方言而非现代标准语 (Modern Standard Arabic, MSA)，沙特境内划分为 Najdi、Hijazi、Eastern、Northern 与 Southern 等 5 大方言区，团队初步测绘估计共含约 55 种地方变体，在音系、形态、词汇、句法与韵律上显著分化。现有阿拉伯语语音语料多取自新闻广播与 scripted 电视等正式渠道，声学干净但语体正式，难以覆盖日常口语中的不流利停顿、非正式词汇与语码转换。既有方言电话语料多为 20 小时至 60 小时、8 kHz 采样，且缺乏说话人与录音情境元数据，训练于其上的自动语音识别 (automatic speech recognition, ASR) 模型难以泛化至方言变异。因此，缺少大规模自发、多方言、带人口统计标注的沙特语料，成为方言识别、说话人日志 (speaker diarization) 与社会语言学研究的直接制约。

**核心思路与方法架构：** 核心洞察是以生态效度换真实变异，用参与者自有设备在日常环境中采自然对话，再以统一转写与双层元数据把声学多样性沉淀为可检索语料。第一步由 55 名本地母语记录员分赴家庭、教室、咖啡馆与办公室组织自发对话，按儿童至年长 5 个年龄段招募长期居民，每文件 10 分钟至 20 分钟，每人采集约 40 小时至 50 小时且记录员说话占比低于总时长 25%，目标总量 2500 小时，从而保留口音、词汇与声学变异。第二步经网页转写平台完成时间对齐转写，支持从右向左编辑与多说话人管理，切分为不超过 10 秒的片段并标注笑声及犹豫等非词事件，转写遵循改编自 CODA 的沙特音系与词汇规范，先由记录员自校再经语言学复核，以保证跨方言一致性。第三步逐文件自动校验与人工抽检入库，要求最短 60 秒、最长静音 10 秒、音量稳定 ±3 dB RMS 与信噪比 (signal-to-noise ratio, SNR) 超过 20 dB，不合格退回补录，合格资产纳入带版本控制的国家语言数据基础设施。全程为免训练人工采集与标注而无模型参数更新与冻结边界问题，以非演播室采集直击广播语料形式化与同质化的根因。

**关键实验与核心代价：** 语料总量达 2500 小时，覆盖 5 大方言区约 55 种地方变体，地域词汇验证以词频逆文档频率 (Term Frequency-Inverse Document Frequency, TF-IDF) 剖析呈现 Najdi 话语标记、Hijazi 借词、海湾词汇与南部特有词汇等分区特征，为方言辨识与区域自适应识别提供定性依据。在 Saudi ASWAT 入库自动校验中，以 SNR 为原文指标，要求待验收音频的 SNR 超过 20 dB，高于 20 dB 的接收门限方予入库，否则退回记录员修正，同期还校验音量稳定 ±3 dB RMS、最短 60 秒与最长静音 10 秒。人口统计上女性略多于男性，21 岁至 40 岁与 41 岁至 60 岁为主并含低龄组以支撑代际比较，但未报告具体人数与小时数。本工作为免训练语料工程，主要代价是人力与质检开销，每月约 10% 文件人工抽检并退回补录，长静音与噪声片段需修剪重审，子集仍在迭代对齐中。

**适用边界与深读导览：** 结论成立前提限于沙特境内自发对话、参与者自有设备日常环境采集及知情同意与匿名化框架，未覆盖沙特以外方言、演播室干净语音或极端声学条件的泛化，对下游识别与分离标注的实际增益尚未验证。Al-Bahah 与 Hail 等地区样本相对有限，后续需优先补采，样本需经 arai@ksaa.gov.sa 申请并经 https://falak.ksaa.gov.sa/corpora 平台检索分析。欲深究田野招募与转写质检细节可查阅下文方法与流程章节，欲核对规模对比与地域词汇分化可查阅下文统计与验证章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：2500小时时长在所列阿拉伯语料中数值最高，覆盖5大方言区约55种地方变体，规模对比可核对。

- 核心优势：以55名本地母语记录员用自有设备在日常环境采集，配套双层元数据、改编CODA转写与SNR超20dB质检，协议系统完整。

- 主要短板：第5节标题称含baseline benchmarks但正文无任何词错率或分离误差，主张与下游验证严重脱节。

- 主要短板：地域与人口统计仅给图形无具体小时数与人数，TF-IDF仅可视化无权重数值与分类评估，无法核对稳定性。

- 主要短板：Table1排版错乱且章节由Section5跳至Section7，年龄分段存在1岁字面差异，双采样率混用未说明。

🔗 **开源资源**

- 论文所列链接：<https://falak.ksaa.gov.sa/corpora> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 89. [日语亲子对话式共读语料的构建与互动策略分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-213-504eb26ba6/)

> 英文题目：*[Construction and Analysis of Japanese Parent\-Child Dialogic Reading Corpus for Conversational Agents](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-213-504eb26ba6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 5.4/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.2/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.213/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.213.pdf)

👥 **作者与机构**

- Yuko Nakagi：机构信息未能从会议 PDF 纯文本可靠映射
- Yuya Chiba：机构信息未能从会议 PDF 纯文本可靠映射
- Sanae Fujita：机构信息未能从会议 PDF 纯文本可靠映射
- Shoko Araki：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 共读绘本是促进儿童语言发展的亲子活动，其中对话式阅读要求父母在朗读绘本过程中穿插提问与反馈，儿童则通过回答与分享印象参与故事共建，交互在语音与视频双通道中动态展开。已有绘本支持系统多采用固定流程，在预设时间点抛出准备好的问题或按固定顺序轮换朗读与问答模块，无法随儿童反应调整提问时机与追问深度。要设计能支撑此类动态交互的对话代理，需要先刻画真实亲子共读中父母如何支架儿童表达，以及策略如何随儿童参与度变化，而日语场景下兼顾清晰录音与语言学标注的对话式阅读语料仍然缺失。

**核心思路与方法架构：** 与仅采集朗读或固定问答的已有亲子语料相比，本文增量在于构建面向对话代理设计的日语对话式阅读多模态语料并开展语言学分析，以自然共读全过程直击固定流程缺乏动态策略依据的根因。单条样本层面，父母与儿童分处不同隔音室经视频聊天共读，以 8 通道 48 kHz 浮点波形与视频同步记录，转写按长于 0.3 秒静音切分话轮后经自动转写与人工校正得到逐话轮文本。对话行为按参照亲子沟通标签集的 13 类方案由大模型自动标注，父母诱发话语再区分为答案可从绘本导出的测验与询问印象等的一般提问，并标注疑问形式与叙事理解类型，韵律侧提取基频 (fundamental frequency, F0) 并统计语速，会话流则以隐马尔可夫模型 (hidden Markov model, HMM) 建模。两处大模型均未说明微调，推断为冻结推理离线分析，整体为离线采集与离线分析而非流式交互。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果。研究按儿童话轮占比将对话分为高参与与低参与两组，对会话流建模发现低参与组呈现朗读主导的循环，而高参与组多出以父母回应与儿童陈述为特征的倾听状态，问答形式与测验内容分布也随儿童参与度呈现系统性差异，呈现父母主导提问而儿童以回应为主的分工。方法代价集中于自动标注可信度，专家间一致性较高而专家与自动标注一致性仅为中等水平，韵律分析显示父母语速慢于日常成人会话，整体依赖人工校正与离线分析而非免人工流式部署。

**适用边界与深读导览：** 结论成立前提限于日语学龄前至低年级儿童与父母经视频聊天的隔音室共读，父母样本以女性为主，且分析仅覆盖语言学层面，未纳入语调、语速、轮次时机与表情手势等非言语行为，跨语言与跨文化泛化未经验证。欲深究标注定义与测验划分可查方法概述与架构对应小节，欲核对会话流状态转移与提问分布可查实验结果与高低组划分说明，欲复现采集与标注链路可查细节详述与局限章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以双隔音室8通道48kHz浮点同步采集36对70个对话10.7小时分轨纯净语音与视频，协议完整可核对。

- 核心优势：参照INCA-A构建13类对话行为方案并获专家间Cohen's κ=0.826，叠加测验与提问双层及FairytaleQA七类标注。

- 核心优势：以儿童话轮占比中位数0.23分组并用遍历HMM经BIC选优刻画朗读主导循环与高组倾听状态S3的系统性差异。

- 主要短板：自动标注专家与模型平均κ=0.591仅中等一致却直接用于后续HMM建模，存在噪声传播风险。

- 主要短板：中位数0.23二分较武断且无显著性检验与稳健性分析，提问分布图未给数值使WH倾向幅度无法核对。

- 主要短板：全文未提及代码模型数据集演示与可验证HTTPS资源链接，公开复用产物缺失仅反映开源维度。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 90. [模型听到的亲近性能否预测低资源方言转写精度](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-288-1506e8a358/)

> 英文题目：*[Leveraging Linguistic Similarity for Low\-Resource Speech Transcription](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-288-1506e8a358/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.6/10 | 技术严谨 6.0/10 | 实验充分 5.5/10 | 清晰度 5.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.2/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.288/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.288.pdf)

👥 **作者与机构**

- Valentina Fedchenko：ERTIM &#40;INALCO&#41;, LACITO &#40;CNRS&#41;
- Eric Jordan：ERTIM &#40;INALCO&#41;, LACITO &#40;CNRS&#41;

📌 **核心摘要**

**问题与瓶颈：** 本文面向低资源意第绪语方言的语音识别转写，输入为朗读语音，输出为方言相关的音素级字符序列，需在仅 5 小时 18 分标注语音条件下实现跨方言泛化。现有大规模自监督声学模型如 XLSR 与 MMS 虽能跨语言迁移，却难以刻画方言连续体内的细粒度语音差异，其隐空间中语言相似性的组织方式并不透明。实践中高资源施主语言的选择缺乏可量化依据，谱系亲缘与声学相近在模型内部并不一致，盲目复用预训练或微调模型易导致方言失配。文档语言学进一步要求音素乃至同位异音层面的精确转写，而非标准正字法归一，这使施主选择与相似性度量成为瓶颈。

**核心思路与方法架构：** 与最接近的 San 等人旁遮普语无监督 ATDS 施主选择基线相比，本文保留基于伪词元分布余弦相似度的相似性思想，将其扩展至有监督方言感知微调与跨层跨模型比较，并以意第绪语为检验对象，同时兼顾为 CSYE 与 AHEYM 等语料库提供方言敏感转写工具的实用目标。沿一条意第绪语朗读样本看，波形先经 XLSR-53 或 MMS 编码器得到各 Transformer 层隐状态，原文未说明采样率与输入张量规格。中间层表示经 k 均值聚类（k = 300）离散为伪词元，统计目标与施主语言各约 150 分钟无标注 Common Voice 语音的词元频率分布并计算余弦相似度即得 ATDS 分数，分数越高表示模型感知的声学分布越接近。另一路将东北意第绪语与中部意第绪语约 5 小时 18 分朗读语音及其方言音素转写用于 CTC 微调，词表由 33 或 36 扩展至 39 个词元并随机初始化新增嵌入，冻结与分层更新策略原文未说明。ATDS 层间轨迹与微调后词错率及字符错率的单调关系即用于预测施主迁移潜力，直击施主选择不透明的根因。

**关键实验与核心代价：** 在 REYD 意第绪语验证集上，以 XLSR-53 为基线时词错率（WER，越低越好 ↓）为 0.452、字符错率（CER，越低越好 ↓）为 0.114，而经德语微调后分别降至 0.295 和 0.071，经英语微调后分别降至 0.287 和 0.068，表现为低于基线的改进；斯拉夫语微调变体验证集 CER 为 0.074 至 0.076，希伯来语微调变体验证集 WER 为 0,478、CER 为 0,107，原文用逗号小数点报告，仍高于德语与英语变体并接近或劣于基线。ATDS 与 MMS 微调性能的等级相关显示，验证集 Spearman ρ 为 -0.77（p ≈ 0.07），域内测试集 ρ 为 -0.83（p ≈ 0.04），域外哈西德方言测试集 ρ 为 -0.54（p ≈ 0.26），样本量仅为 6 个施主语言点，负值表示 ATDS 越高则 CER 越低。层间分析表明第 16 层至第 24 层相关更强，NEY 与 CEY 方言对 ATDS 常高于 0.9，同对内最大值与最小值之差在 MMS 中常超 0.3 而在 XLSR-53 中不足 0.15，印证 MMS 层级分化更明显。原文表 3 中德语、英语域内及 MMS 域外等部分单元格出现 CER 高于 WER 或域外优于域内的字面矛盾，原文如此报告且未解释，本摘要仅引用可核对的验证集数值。作者文字称德语域内最优、英语域外更优及 MMS 全条件最优，但按表内印刷数值方向相反或不完全一致，详见实验结果。代价方面，所有模型在域外多说话人哈西德数据上总体趋于下降，超参数仅以 XLSR-53 调优后直接复用于其余模型，逐模型最优性能未充分挖掘，作者明确 MMS 预训练几乎肯定见过意第绪语而 XLSR-53 无先验接触，且本文均为客观错误率评测，未开展人工主观听测。

**适用边界与深读导览：** 结论成立前提限于朗读体、男性为主的有限说话人、德语与斯拉夫语接触背景的意第绪语方言，ATDS 为模型依赖的内部声学接近度，不等同谱系亲缘，绝对值需对照语言学知识谨慎解读。域外自发叙述、会话及女性与多噪声场景未覆盖，录音质量与说话人因素可能混入中层表示，绝对距离与哈西德方言接近德语或波兰语的排序与语言学直觉相悖。作者归纳四点警示：ATDS 模型依赖、中层混入录音与说话人等非语言因素、模型内语音接近不等于谱系接近、方言在模型空间可比不同语言更远。欲深究伪词元构建与层间几何可查阅下方方法概述和架构，欲核对错误率与相关性细节可查阅实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：验证集德语与英语微调CER分别降至0.071与0.068，低于XLSR-53基线0.114，呈现日耳曼语优于斯拉夫语优于希伯来语的可核对格局。

- 核心优势：域内Spearman ρ为-0.83（p≈0.04），第16层至第24层相关更强，MMS同对极差常超0.3而XLSR-53不足0.15，支撑中高层判别力解释。

- 主要短板：表3域内与域外多格出现CER高于WER及域外优于域内的字面矛盾，作者称德语域内最优英语域外更优与印刷数值方向相反且未解释。

- 主要短板：相关分析仅6个施主语言点，验证p≈0.07与域外p≈0.26均不显著，Pearson具体数值与哈西德完整数值表缺失，难以支撑强结论。

- 主要短板：超参数仅以XLSR-53搜索后复用于全部模型，且MMS预训练几乎肯定见过意第绪语而XLSR-53无接触，逐模型最优性能未充分挖掘。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 91. [整夜不睡如何改变法语朗读与困倦标签的首个语料研究](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-438-b580559cdb/)

> 英文题目：*[SOMVOICE: A First Dataset to Study the Effects of Sleep Deprivation on Voice Characteristics of Healthy French Speakers](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-438-b580559cdb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.7/10 | 技术严谨 6.1/10 | 实验充分 5.8/10 | 清晰度 5.4/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.438/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.438.pdf)

👥 **作者与机构**

- Vincent P\. Martin：Univ\. Lorraine CNRS, Inria, LORIA, F\-54000 Nancy, France
- Jean\-Luc Rouas：LaBRI CNRS UMR 5800, Univ\. Bordeaux, Bordeaux INP, F\-33405 Talence, France
- Colleen Beaumard：LaBRI CNRS UMR 5800, Univ\. Bordeaux, Bordeaux INP, F\-33405 Talence, France；SANPSY CNRS UMR 6033, Univ\. Bordeaux, F\-33000 Bordeaux, France
- Pierre Philip：SANPSY CNRS UMR 6033, Univ\. Bordeaux, F\-33000 Bordeaux, France；CHU Bordeaux, University Department of Sleep Medicine, F\-33000 Bordeaux, France

📌 **核心摘要**

**问题与瓶颈：** 过度嗜睡与多种躯体和精神障碍相关，在普通人群中高发，临床需要在自然场景下定期测量嗜睡程度，而可经智能手机采集的语音是候选无感指标。既有语音嗜睡语料存在三类断裂：普通人群的 Sleepy Language Corpus 与 SLEEP 沿用三段 Karolinska 嗜睡量表均值等非睡眠医学认可标注，Voiceome 沿用无法区分疲劳与嗜睡的 Stanford 嗜睡量表；实验室剥夺研究多关联驾驶微睡眠、脑电 α 带能量或自定警觉测试，聚焦操作绩效而非嗜睡本身，且多为德语或英语小样本；既有多次睡眠潜伏期测试虽具脑电金标准与主客观对照，却只纳入睡眠门诊患者，嗜睡波动范围受限。法语健康人同体对照、客观金标准与阅读能力控制三者长期缺位，构成直接瓶颈。

**核心思路与方法架构：** 与最接近的部分剥夺或单夜剥夺法语研究相比，本文实质增量在于同一批被试以随机顺序完成正常夜与完全剥夺夜双条件，并叠加医学与阅读双重严格纳入、平均睡眠潜伏期金标准与多维自评同步标注。采集在隔音暗室完成，被试坐于房内书桌，全指向话筒距口约 30 cm，记录为 48 kHz、16 位 WAV PCM，每段开头由助理口播匿名编号与文本编号。波形经 SoX 计录音时长，定制端到端自动语音识别（automatic speech recognition， ASR）转写加 Montreal Forced Aligner 得音素切分并计算音素速率，再以 respiroen 提停顿数与停顿时长占比。同一实验块内先朗读再完成 Karolinska 嗜睡量表与视觉模拟量表问卷，随后进入 20 min 关灯卧床小睡机会，由脑电判读入睡潜伏期，全天 09:00 至 19:00 共 6 个相同块，线性混合模型以剥夺状态加时间或文本为固定效应、被试随机截距分离个体差异。

**关键实验与核心代价：** 在 28 名健康法语被试同体对照的多次睡眠潜伏期测试评测设置下，客观平均睡眠潜伏期从正常夜 m = 12.6 min 降至完全剥夺夜 m = 3.34 min，模型估计 β = -9.3，p < 0.001，主观 Karolinska 嗜睡量表得分从正常夜 m = 2.36 分升至剥夺夜 m = 5.85 分，β = 3.48，p < 0.001。支撑音素切分与停顿分析的转写管线在 French ESTER 测试集评测设置下测得基于字符的 conformer 端到端自动语音识别系统的词错误率（Word Error Rate， WER）为 14.6%，字错误率（Character Error Rate， CER）为 5.7%，同系统同测试集上 CER 5.7% 低于 WER 14.6%。阅读行为同步变慢变停顿：剥夺后录音时长 β = 0.99，p < 0.01，音素速率 β = -0.14，p < 0.001，停顿数 β = 1.12，p < 0.001，停顿占比 β = 0.66，p < 0.05。主导代价是文本效应与个体差异远大于剥夺效应，19:00 末次小睡潜伏期升高与顺序动机混杂，作者明确要求谨慎解读。

**适用边界与深读导览：** 结论成立前提是 18 至 50 岁健康法语母语成人、实验室朗读连续叙事、完全剥夺与正常夜同体对照，未覆盖自发对话、部分剥夺、患者群体、跨语言与长期居家部署。12 篇朗读文本已在 OSF 公开，可对照文本难度理解时长与停顿差异，但论文未提及音频语料、代码与模型权重的获取方式及可试听 Demo，不宜外推听感。欲深究混合模型设定、文本基线选择与停顿提取细节，可查阅下方方法、实验与细节章节对应表格与公式。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同批被试随机顺序完成正常夜与完全剥夺夜双条件并同步平均睡眠潜伏期金标准与多维自评，填补法语健康人空白。

- 核心优势：医学面谈加七夜体动与多导睡眠图加ECLA16+阅读筛查双重严格纳入，以被试随机截距分离个体差异。

- 主要短板：十二篇文本顺序固定导致文本难度与日内进程完全混杂，文本固定效应无法分离两者混合影响。

- 主要短板：阅读纳入要求优于第25百分位却括号写优于75%参考者，且正文10词与表1的20词出入原文未解释。

- 主要短板：音频语料与代码权重获取方式未提及，仅文本公开，且未给出自动嗜睡估计基线与听测验证。

🔗 **开源资源**

- 论文所列链接：<https://osf.io/z9h5m> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 92. [神经网络辅助的声管声道模型分析：从随机管形到共振峰归因](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-47-0a735aa1dd/)

> 英文题目：*[Neural Network\-assisted Analysis of Tube Vocal Tract Models](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-47-0a735aa1dd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学响应预测](/audio-research-portal/papers/?concept=task.acoustic-response-prediction)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 5.3/10 | 技术严谨 6.5/10 | 实验充分 5.4/10 | 清晰度 5.6/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.47/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.47.pdf)

👥 **作者与机构**

- Runhui Song：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Johan Sjons：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Axel G\. Ekstrom：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University

📌 **核心摘要**

**问题与瓶颈：** 人类声道可视为随构音器官运动不断变形的声共振器，其共振频率即共振峰 (formant)，其中第一共振峰 F1、第二共振峰 F2 与第三共振峰 F3 决定元音音质，是管声学建模必须通过的检验。现有研究将声道抽象为一系列等长圆柱管段，每段以长度与横截面积表征，并用电路类比算法由形状预测共振峰，但形状与共振峰之间存在强非线性，简单线性映射难以拟合，残差中仍保留大量结构信息。论文以 16 cm 长的开闭管为例，将其等分为 16 个 1 cm 管段，仅变化横截面积，如何从数万种随机管形中可靠学习面积到 F1、F2 与 F3 的映射，并定量解释每段对预测的贡献，是需要解决的瓶颈。

**核心思路与方法架构：** 与直接拟合线性回归的最接近基线相比，实质增量是保留 Fant 无损耗开闭管理论计算共振峰真值，再用浅层非线性回归器逼近该映射并以博弈论解释工具分解贡献。沿一条 16 维面积向量样本追踪，输入为 16 个在 0.1 cm2 至 10 cm2 间随机取值的面积，长度固定为 1 cm，声速取 35300 cm / s，先经标准化器 (StandardScaler) 变换为均值 0 与标准差 1 的分布，再送入多层感知机 (multilayer perceptron, MLP) 的 16 输入、64 与 32 神经元双隐层与 ReLU 非线性结构，分别输出 F1、F2 或 F3 的连续预测。传递行列式经角频率与相位角递归计算，最终由准谱函数确定峰值，并在窄段突入宽段时按 Ingard 与 Fant 式做末端修正以处理面积突变。解释侧采用沙普利加性解释 (Shapley Additive Explanations, SHAP) 的 KernelExplainer，通过扰动输入构建局部线性模型，汇总图展示全局敏感性，瀑布图展示单样本从基线均值到最终预测的增减，全程离线建模，未涉及流式或参数冻结设计。

**关键实验与核心代价：** 在 F3 敏感性测试中，同一 MLP 方法随合成数据量从 1000 个样本增至 80000 个样本，决定系数 R2（越高越好 ↑）从 0.3262 升至 0.9521，平均绝对误差 MAE（越低越好 ↓）从 285.02 Hz 降至 66.27 Hz，平均绝对百分比误差 MAPE（越低越好 ↓）从 15.39% 降至 3.51%，原文在同一连续表格中给出双方数值，比较方向明确。选定 80000 个样本后，三共振峰 5 折交叉验证结果为 F1 的 R2 为 0.9849 与 MAE 为 8.73 Hz，F2 的 R2 为 0.9768 与 MAE 为 31.37 Hz，F3 的 R2 为 0.9521 与 MAE 为 66.27 Hz，均高于线性回归在三共振峰上 R2 低于 0.32 的基线水平，示例元音 [a] 的 MLP 预测为 705 Hz、1300 Hz 与 2709 Hz，接近电路算法参考值 722 Hz、1290 Hz 与 2710 Hz。代价侧收益递减明显，80000 个样本增至 120000 个样本时 R2 仅在 0.9521 至 0.9537 间波动且均方误差 MSE 在 120000 个样本时为 9477.86，差于 100000 个样本时的 9316.56，数据生成耗时从 1000 个样本的数秒增至 120000 个样本的约 220 秒，SHAP 分析从 1000 个样本的 1 分钟内增至 80000 个样本的近 1 小时，任务为连续值回归，未安排听测。

**适用边界与深读导览：** 结论仅在无损耗开闭管、每段长度固定为 1 cm、仅面积随机变化于 0.1 cm2 至 10 cm2、真值由特定传递函数算法生成的合成条件下成立，未覆盖有损耗、长度可变、真实人声数据或管段间交互效应，作者亦明确将交互效应与超参数搜索列为未来工作。解释结论依赖 SHAP 近似而非因果干预，管道声称可用于任何按分段长度与面积参数化的声管模型，但本文仅示范 16 段情形。欲深究递归行列式与末端修正的推导可查阅下方方法概述和架构，定量对比与敏感性细节可查阅实验结果中的两张原表与相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：80000样本下F1/F2/F3的R2达0.9849/0.9768/0.9521并经5折交叉验证，显著高于线性基线R2低于0.32的水平。

- 核心优势：同一MLP在F3上完成1000至120000共8档数据量敏感性测试，完整报告R2/MAE/MAPE/MSE/RMSE及收益递减与退化证据。

- 核心优势：沿用Fant无损耗开闭管递归行列式与准谱函数并加入窄突宽末端修正，物理公式与声速长度参数交代完整。

- 主要短板：全部结论限于合成无损耗固定长度管形，未验证真实声道、有损耗或长度可变情形且管段间交互效应未探索。

- 主要短板：XGBoost持续差于MLP仅引既往工作无同期可核对数字，调参无改进仅为文字说明且4段与8段实验无结果展示。

- 主要短板：输入层描述称含长度与面积与后文仅面积作特征存在口径出入，且敏感性样本量存在40000与80000表述不一致。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 93. [同一批人的两种语言：合作棋盘与配对游戏如何支撑趋同比较](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-519-89e16ea0f7/)

> 英文题目：*[Multi\-party Conversational Corpus of L1 and L2 for Speech Alignment Research &#40;Teams\-SK&#41;: Methodological Approach](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-519-89e16ea0f7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 7.1/10 | 技术严谨 6.2/10 | 实验充分 4.6/10 | 清晰度 6.7/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.2/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.519/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.519.pdf)

👥 **作者与机构**

- Stefan Benus：Constantine the Philosopher University in Nitra, Slovakia；Institute of Informatics, Slovak Academy of Sciences, Bratislava, Slovakia
- Viktor Gatial：Constantine the Philosopher University in Nitra, Slovakia
- Erik György：Constantine the Philosopher University in Nitra, Slovakia
- Mária Hricková：Constantine the Philosopher University in Nitra, Slovakia
- Martin Kažimír：Constantine the Philosopher University in Nitra, Slovakia
- Zuzana Kozáčiková：Constantine the Philosopher University in Nitra, Slovakia
- Lucia Mareková：Constantine the Philosopher University in Nitra, Slovakia
- Róbert Sabo：Institute of Informatics, Slovak Academy of Sciences, Bratislava, Slovakia
- Marian Trnka：Institute of Informatics, Slovak Academy of Sciences, Bratislava, Slovakia
- Erik Vráb：Constantine the Philosopher University in Nitra, Slovakia

📌 **核心摘要**

**问题与瓶颈：** 研究对象是多人面对面合作对话中的言语对齐（speech alignment），输入为自然连续语音与对话上下文，输出为韵律、词汇、语用和句法层面的趋同模式及其与个体特征的关联。现有主流资源多局限于 L1 英语等日耳曼语系的双人任务，角色不对称或朗读式诱发虽利于控制句法，却压缩了自发轮替与语用丰富性。更根本的失效在于缺少同一说话人的 L1 与 L2 可比语料、缺少多层次可复用标注与统一度量，导致跨研究难以互证，认知机制与人格、焦虑、支配感等调节因素的关系仍不清晰。

**核心思路与方法架构：** 与最接近基线 Teams Corpus 的 4 人合作 Forbidden Island 范式相比，本文保留合作博弈诱发半自发对话，增量在于同一批斯洛伐克人的 L1 斯洛伐克语与 L2 英语对照、缩时改规则与支配操纵、互补双人句法启动游戏、心理量表组与斯洛伐克语视频手册。单条会话先采集个人中性基线描述，再进行练习轮加两轮完整 Forbidden Island（SK-EN 或 EN-SK 均衡），随后分两室并行完成 4 轮双人图卡匹配，最后经声纹注册校验的多通道说话人分离标注（speaker diarization）与语音识别转写并人工校对为语间停顿单元（interpausal unit，IPU）级 Praat TextGrid。双人游戏采用 20 格图板分两行对应两种目标结构，经暴露阶段的文本提示描述与测试阶段的自由描述检验复用，角色在第二轮互换，8 组不占优结构覆盖两语言。上述控制性输入与词汇句法可供性设计直接针对自发性与可比性难以兼得的根因，处理全程为离线实验室录制与离线处理，无流式约束，本文未提及对识别模型的训练或微调，仅转写文本接受人工修正。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，未报告任何对齐度量、识别错误率或主客观听感分数，也未设置与最强基线的同条件对比与消融。规模上计划完成 32 个 4 人会话共 128 名参与者，伦理节报告已招募 80 名参与者共 20 个会话，采集在隔音室经头戴式电容麦克风 Shure SM-35 与数字录音机 Zoom H6 及 360° 会议相机 Kandao Meeting Pro 同步完成。处理链点名 Diarizen 工具包模型 BUT-FIT/diarizen-wavlm-large-s80-md 与 OpenAI Whisper 库 CrisperWhisper 模型，作者仅定性称后者转写可加速人工标注但仍需专家校对，未给出具体数值。代价在于新增双人游戏拉长单次流程，需压缩 Forbidden Island 至 3 个宝藏与 4 张初始淹没牌，且 L1 与 L2 采用非同构布局以防预测，作者承认这会削弱两语言样本的严格可比性。

**适用边界与深读导览：** 结论成立限于互不相识、L2 自评至少 B1 的斯洛伐克成年人在实验室合作博弈中的表现，诱发的支配仅为 Navigator 规则垄断型层级，未覆盖自然课堂、噪声现场或其他母语群体。样例语料已在 https://speech.savba.sk/TEAMS_SK/ 开放，可对照试听合作策略交流与图卡描述的语体差异，完整语料待经 ELRA 发布。欲深究句法启动的 8 组结构与暴露测试流程可查第 3.3 节，5 阶段采集与分离标注转写链可查第 4 节与第 5 节，心理量表与布局取舍可查第 3.4 节与第 9 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一批斯洛伐克人的L1与L2可比四人合作对话设计，叠加20格双行暴露-测试句法启动游戏与语言顺序均衡，协议细节完整。

- 核心优势：五阶段采集经声纹注册校验的多通道分离标注与专家人工校对至IPU级Praat TextGrid，并给出会话目录与元数据组织规范。

- 主要短板：未报告任何对齐度量、分离标注精度与转写质量数值，也未设置基线对比与消融验证，仅有定性高效起点表述。

- 主要短板：L1与L2采用非同构博弈布局削弱严格可比性，且心理因素多而样本仅80人，作者自认变异大与统计功效受限。

- 主要短板：未提供作者代码仓库与模型权重，样例链接暂时无法确认可达，完整语料待经ELRA发布尚未公开可用。

🔗 **开源资源**

- 论文所列链接：<https://speech.savba.sk/TEAMS_SK/> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 94. [半监督学习如何利用未标注语音文本检测仇恨言论](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-806-de339c3623/)

> 英文题目：*[Leveraging Semi\-Supervised Learning for Multimodal Hate Speech Data Annotation and Detection](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-806-de339c3623/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **应用**：[内容审核](/audio-research-portal/papers/?concept=application.moderation)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 5.7/10 | 技术严谨 6.4/10 | 实验充分 6.3/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.806/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.806.pdf)

👥 **作者与机构**

- Rathi Adarshi Rammohan：Cognitive Systems Lab, University of Bremen, Germany
- Zhao Ren：Cognitive Systems Lab, University of Bremen, Germany
- Dominik Puchała：Faculty of Psychology, University of Warsaw, Poland
- Aleksandra Świderska：Faculty of Psychology, University of Warsaw, Poland
- Dennis Küster：Cognitive Systems Lab, University of Bremen, Germany
- Tanja Schultz：Cognitive Systems Lab, University of Bremen, Germany

📌 **核心摘要**

**问题与瓶颈：** 本文处理波兰语社交媒体场景的二分类仇恨言语检测，输入为真实采集的语音片段及其转写文本，输出为仇恨或非仇恨标签。瓶颈在于大规模人工标注既耗费资源又带来心理负担，而已有仇恨检测半监督研究多集中于文本阈值式伪标签。阈值过滤会丢弃低置信度无标注样本，隐式仇恨又常回避显性冒犯词，需要语义上下文与目标群体判断，仅靠声学或词面难以区分细微差异。

**核心思路与方法架构：** 与最接近的微调基线相比，本文保留端到端预训练语音模型 Wav2Vec2.0-XLSR large 与文本模型 XLM-RoBERTa base 加线性分类器，增量是引入弱增强一致性与强增强伪标签联合训练，并比较三种无标注利用机制。单条样本沿链路处理时，一段原始语音被切分为 5 秒片段并以 1 秒重叠滑动，多数投票得到整段预测，文本侧为对应转写；弱增强只做小扰动，强增强制造更大偏移，模型对弱增强输出高置信度伪标签来监督强增强分支。语音弱增强为翻转与时间掩码，强增强为高斯噪声，文本弱增强为交换与删除，强增强为上下文替换，融合阶段对语音与文本概率取平均，骨干是否冻结论文中未明确说明。

**关键实验与核心代价：** 在 WMHS 测试集上以 F1 分数比较，语音单模态中 All-match 时间掩码有增强条件测试集 F1 分数为 0.851，高于语音微调基线 0.834；文本单模态中有增强条件下 Fix-match 删除与 Full-match 删除测试集 F1 分数同为 0.957，均高于文本微调基线 0.922；语音与文本概率平均决策融合中 Full-match 有增强条件测试集 F1 分数为 0.959，高于文本单模态最优 0.957 与语音单模态最优 0.851。本文未做人工主观 MOS 听感评测，仅用 F1 分数加 30 个样本专家核验，核验中仇恨类正确 5/15，非仇恨类正确 14/15。消融显示单模态无标注增强训练一般优于有标注增强训练，而融合在有增强下更好，删除类信息缺失增强总体优于翻转类扭曲增强，部分配置低于基线形成退化证据。训练与推理的设备型号、耗时、显存、RTF 或时延原文未披露，All-match 语音批大小降为 4，存在计算条件不一致。

**适用边界与深读导览：** 结论成立前提限于波兰语 Banbye、Facebook、YouTube 与 TikTok 关键词采集数据，对隐式与语境依赖仇恨仍然偏保守，更适合作为人工核验前的人机协同预标注而非全自动审核。公式细节与三类损失权重可查阅下方方法概述和架构，完整基线与增强对照数值可查阅下方实验结果表格，复现缺口可查阅下方细节详述与局限。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：融合Full-match有增强测试集F1达0.959超越文本单模态最优0.957与语音最优0.851对照完整。

- 核心优势：三类半监督损失与弱强增强链路及5秒切片多数投票融合流程给出完整可核对定义。

- 主要短板：All-match语音批大小降为4与其他语音批8条件不一致且仅单次70:15:15划分比较。

- 主要短板：σ取0.99未交代公式使用位置且Best2组合构造均未明确说明，关键符号定义缺失。

- 主要短板：文本结果依赖Whisper large转写却未评估转写质量，无标注仅778例难称大规模。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 95. [用音素级平行语料定位合成语音的不自然之处](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-469-a75ac20c21/)

> 英文题目：*[PhonemeDF: A Synthetic Speech Dataset for Audio Deepfake Detection and Naturalness Evaluation](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-469-a75ac20c21/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)；[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.4/10 | 技术严谨 5.6/10 | 实验充分 5.9/10 | 清晰度 5.2/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.469/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.469.pdf)

👥 **作者与机构**

- Vamshi Nallaguntla：Wichita State University, Wichita, Kansas, USA
- Aishwarya R\. Fursule：Wichita State University, Wichita, Kansas, USA
- Shruti Kshirsagar：Wichita State University, Wichita, Kansas, USA
- Anderson Raymundo Avila：Institut national de la recherche scientifique &#40;INRS\-EMT&#41;, Université du Québec, Canada；INRS\-UQO Mixed Research Unit on Cybersecurity, Gatineau, Canada

📌 **核心摘要**

**问题与瓶颈：** 该文面向合成语音鉴伪与自然度评估，输入为 16 kHz 采样率的朗读语音波形，输出为真伪判定依据与各音素贴近自然语音的保真度排序。现有 ASVspoof 与 MLAAD 等大规模资源仅提供话语级或帧级真假标签，缺少对齐的音素边界与时间戳，难以复现以音素为单位的细粒度分析。主流话语级检测器侧重前端与后端整体性能，语言内容差异会掩盖声学层面的合成痕迹，使哪些音素更难合成、哪些频谱失配更具判别力等问题无法定位。

**核心思路与方法架构：** 与仅做话语级真假分类的已有基线相比，增量在于构建真伪平行且带 TextGrid 音素边界的 PhonemeDF 数据集，并以对称 KLD 排序保真度，再以每音素独立的 LR 与 SVM 验证可分性，同时保留手工与自监督表示的对比视角。波形经 80 个 Mel 滤波器、512 点 FFT 与 10 ms 跳长的 LogSpec（对数 Mel 频谱）或 20 维 LFCC（线性频率倒谱系数）逐帧参数化，也可经 25 ms 窗长与 20 ms 跳长的 WavLM 或 wav2vec 2.0 得到每帧 1024 维嵌入，再按 MFA（Montreal Forced Aligner）给出的音素起止时间在段内均值池化为单个音素向量。7 个合成器包含 MeloTTS、XTTS v2、Chatterbox TTS、VITS TTS 共 4 个 TTS 与 Chatterbox VC、FreeVC、StarGAN VC 共 3 个 VC，TTS 由文本直接合成，VC 以原真语音为输入生成转换版本，其中 MeloTTS 与 VITS 使用全部内置音色，其余系统以来自 VCTK 语料的 10 位参考说话人录音条件生成，未尝试克隆原始 LibriSpeech 说话人，所有合成音频重采样至 16 kHz，MFA 采用预训练的 english_us_arpa 声学模型与 ARPAbet 词典并去除重音标记后做 Viterbi 强制对齐，整体为离线分析而非流式系统，从而将语言可变性控制在平行文本内，直接比较同一音素的分布差异。

**关键实验与核心代价：** 在 1000 条 LibriSpeech 平行子集上，LogSpec 元音的 KLD 与 LR 准确率的 Pearson 相关为 SG-VC 的 0.89 高于 VITS TTS 的 0.07，LFCC 辅音则为 Ch-VC 的 0.88 高于 FreeVC 的 0.65，表明手工谱特征中分布差异越大越易检出，而 WavLM 辅音呈现相反趋势，如 MeloTTS 的 -0.79 与 SG-VC 的 -0.80 均为强负相关，说明该表示中差异大并不对应更高准确率。KLD 均值层面，LFCC 上 SG-VC 辅音 32.9 高于 VITS TTS 辅音 1.8，LogSpec 上 MeloTTS 元音 31.6 高于 VITS TTS 元音 4.0，WavLM 单音素层面 OY 在 MeloTTS 达 46.17 高于同表示下 AH 的 0.92 至 3.75 范围，ZH 在 MeloTTS 达 83.08 高于同条件下 T 的 1.46 至 6.19 范围，指向动态双元音与擦音更难合成。全文未安排人工主观 MOS 听测，也未报告 UTMOS、DNSMOS、NISQA 等神经代理指标，仅以 KLD、分类准确率与 Pearson 相关加 p 值支撑结论，主要代价是 VITS 等高保真系统分布贴近真音而难以区分，且全部实验依赖均值池化与简单分类器，未验证跨系统泛化与实时检测成本。

**适用边界与深读导览：** 上述结论仅在英语朗读、LibriSpeech 录音条件、所选 7 个合成器与 MFA 自动边界成立。未覆盖其他语种、自发与噪声语音、新兴合成器及局部篡改话语的边界伪影，GitHub 仓库仅提供部分参考音频与合成对应样例，完整 199,773 个合成样本与约 200 万音素段的可得性未经证实，不宜外推为普遍听感。欲深究对称 KLD 建模、每音素分类器划分与手工和自监督表示的互补性，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建28,539条真音平行7系统的199,773合成样本并以MFA输出TextGrid音素边界，固定文本抑制语言可变性。

- 核心优势：在4种表示下报告对称KLD、每音素LR准确率及跨39音素Pearson相关与p值，并保留VITS近零与WavLM强负等负结果对照。

- 核心优势：以OY达46.17对AH的0.92至3.75、ZH达83.08对T的1.46至6.19定位双元音与擦音更难合成的具体线索。

- 主要短板：表1总时长与分项合计、正文-0.83与表9-0.80、5.3节平均KLD与图示最大值重合三处字面出入原文未解释。

- 主要短板：以KLD与分类准确率支撑自然度排序却无人工MOS且未报告UTMOS等代理指标，未验证跨系统泛化且仅用1000条子集。

- 主要短板：未提及代码与复现脚本，GitHub仅称部分参考音频及合成样例可获取，完整199,773样本与约200万音素段可得性未经证实。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 96. [跨越七十年的议会声音：德国联邦议院多模态纵向语料解读](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-498-184ff0c80e/)

> 英文题目：*[Voices across Decades: A Multimodal Diachronic Corpus of German Bundestag Debates &#40;GerParlDia\-MM&#41;](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-498-184ff0c80e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)；[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 7.2/10 | 技术严谨 5.6/10 | 实验充分 5.0/10 | 清晰度 5.3/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 6.2/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.498/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.498.pdf)

👥 **作者与机构**

- Ingo Siegert：Mobile Dialog Systems, Otto von Guericke University Magdeburg, Germany；Intelligent Assistive Systems for Psychotherapy, University Hospital Magdeburg, Germany

📌 **核心摘要**

**问题与瓶颈：** 研究对象是 1949 年至 2025 年德国联邦议院正式辩论演讲的音频、视频与官方转写，目标是追踪同一说话人数十年声音老化与修辞变化并检验语音技术纵向鲁棒性。短时多说话人语料仅覆盖数年，无法分离年龄、技术与风格效应，单说话人纵向资源虽场景一致却缺乏说话人多样性，GermaParl 与 OpenDiscourse 等德语议会资源则只有文本而未系统链接并时间对齐音视频。根本困难在于模拟到数字再到全高清的录制链路变迁与说话人年龄增长及议题变迁相互交织，若无同一批长期议员的连续采样，技术退化与人体变化便无法区分。

**核心思路与方法架构：** 核心直觉是以同一制度场景下平均约 30 年的连续采样直击混杂根因，保留官方开放数据为底座并新增长期议员筛选与多模态对齐链路。从 5,223 名议员中按男性至少 8 个任期、女性至少 6 个任期选出 75 人（43 名男性与 32 名女性），仅保留时长至少 120 s 的演讲，共取回 2,136 次演讲。沿一条样本看，系统从 Mediathek 或议会档案馆取回媒体后用 WhisperX 做句级时间对齐，再结合正则表达式与大语言模型 meta-llama-3.1-8b-instruct 识别问候与结束模式以剔除议长报幕并存储起止时间戳。每条演讲链接 PoliticianID 与 OpenDiscourse 编号或全会纪要地址并记录身份与时间技术元数据，有视频时保留同步视频，全程为离线批量构建而不训练新模型。

**关键实验与核心代价：** 在全部 2,136 次演讲组成的同一全集上以同一 NISQA 五分制口径估计平均意见分（MOS，越高越好 ↑）并按年代聚合，总体均值为 2.95 分且标准差为 0.51 分，其中 20 世纪 50 至 70 年代早期模拟录音均值约 2.6 分，低于 20 世纪 80 年代中期转向数字 PCM 后约 3.1 分的峰值，而 2010 年后均值约 2.9 分，同样低于峰值。文本侧在同一官方转写全集约 2.5 M 词符上经 spaCy 德语模型分词标注，词汇多样性测度（MTLD，越高越好 ↑）从 20 世纪 50 年代 129.31 变为 2020 年代 110.35 而明显下降，移动平均型类符比（MATTR，越高越好 ↑）从 20 世纪 50 年代 0.780 变为 2020 年代 0.769 而略有下降。代价是视频覆盖仅自 20 世纪 90 年代中期开始，早期模拟频宽与噪声限制细粒度声学分析，且本文未报告自动语音识别（ASR）与说话人验证基准，仅提供神经代理质量分数。

**适用边界与深读导览：** 结论仅在长期精英议员正式议会话语与公开传播语音前提下成立，不覆盖早期无视频时段的多模态分析、模拟噪声下的声学测量泛化与日常德语，主题变迁混杂亦未剥离。发布物仅含结构化元数据、对齐转写与 Mediathek 或档案馆稳定标识符，音视频须按联邦议院许可另行访问，版本化元数据存档于 Zenodo。欲核对构建流程与元数据定义可深读下文方法章节，欲核对年代趋势与语言统计可深读下文实验分析章节，许可与偏差细节可深读下文局限章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从5223名议员中按男性8届女性6届不对称阈值筛出75人平均覆盖约30年并实现跨党派连续采样。

- 核心优势：将官方转写经WhisperX句级对齐并链接PoliticianID与OpenDiscourse及全会纪要，构成1949-2025年首个多模态纵向德语议会资源。

- 主要短板：表2中1443与698之和为2141与总数2136不符，表3时长与音视频均值与总量严重对不上且原文未解释。

- 主要短板：声称支撑ASR与说话人验证纵向基准却未报告任何识别实验，全部听感结论仅基于NISQA代理而无人工听测。

- 主要短板：边界清洗依赖正则表达式加大语言模型却未披露配置提示词阈值与准确率，且技术年龄主题混杂未剥离。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 97. [半自动流程盘活广播新闻档案：转写校对切分与六十年语速分析](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-508-8c98b52ce1/)

> 英文题目：*[A Semi\-Automatic Workflow for Transcribing and Annotating Broadcast News](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-508-8c98b52ce1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)
- **科学主题**：[韵律](/audio-research-portal/papers/?concept=scientific_topic.prosody)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 5.8/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.508/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.508.pdf)

👥 **作者与机构**

- Christoph Draxler：机构信息未能从会议 PDF 纯文本可靠映射
- Sven Grawunder：机构信息未能从会议 PDF 纯文本可靠映射
- Jürgen Trouvain：机构信息未能从会议 PDF 纯文本可靠映射
- Felicitas Kleber：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 世界各地档案中大量语音既无转写也无标注，无法被检索用于语音学与建模研究。广播新闻是理想来源，录制环境干净且技术配置相对稳定，适合共时与历时分析，但纯人工建库耗时昂贵，纯自动语音识别又易在数字、缩写、专名及音乐衬底处出错并遗漏罕见现象。本研究对象为同一德国公共电台 Saarländischer Rundfunk 1956 年至 2017 年的 49 个新闻录音，输入为 wav 与 mp3 混杂文件，统一为 48 kHz 与 44.1 kHz 的 16 bit 单声道波形，总时长 03:36:54，平均每个广播约 04:25，总量约 1.2 GB，期望输出为可分析的正字法转写、内容切块及词、音节、音素级时间对齐。

**核心思路与方法架构：** 核心洞察是以冻结的大模型能力做初加工，以人工只做内容与边界仲裁的闭环来直击自动切分错位与停顿不可测的根因。沿同一份录音的表征流，流程分为预处理、识别、校对、切块与分割五步衔接：mp3 经 ffmpeg 转为 wav 并统一命名后，由冻结的 whisperX large-v3 离线生成无时间戳文本、分段字幕与带词级分数的分层结果，未做任何微调。标注员在 Octra 编辑器中按内容标准重设边界，将右边界紧贴可见可听语音末端，将元素左边界前移至元素间停顿起点并删除元素内部边界，每元素仅在句首放置一个尖括号元素码如 `<COR>`，全程由 Octra Backend 管理任务状态与二次校对链路。经编辑决策表切分为音频与转写对后，脚本批量调用 BAS 的 G2P→MAUS→PHO2SYL 管线得到词、音节与音素级分割，再经 AnnotConv 转为 Praat TextGrid 与 annot.json，从而保证停顿测量不被切碎的自动边界破坏。

**关键实验与核心代价：** 在 49 个广播切分的 953 个片段构成的同一德语广播新闻语料上，以人工校对转写为参照并经去除元素码与标点转小写归一化后用 jiwer 库计算词错率（word error rate, WER）↓，核心新闻 COR 为 5.43%，低于最强可比元素报道 REP 的 5.67%，远低于片头音乐 PAC 的 53.57%，方向为数值越低越好。退化主因是数字写法差异、缩写专名及铃声音乐等非语音含量，交通 TRA 为 13.51% 而时间 TIM 高达 35.65% 即属此类。在 291 个核心新闻的历时比较中，基于信号的语速范围为 3.43 至 5.55 音节每秒，低于基于 MAUS 分割的 4 至 6.1 音节每秒，但两者均呈现从早期到近期的非线性上升，而基于信号的发音速率均值 4.99、中位数 5.02、标准差 0.537，最小值 3.7，各年代段均值在 4.77 至 5.15 音节每秒之间波动且与年份无实质相关。本文未做人工主观听测，未报告 MOS 相关指标，语速结论仅依赖上述两种半自动测量的一致性。主导代价清晰，含铃声与音乐的元素识别显著恶化，手动校对不可省，停顿绝对数量在两种方法间存在差异且检测质量留待未来验证。

**适用边界与深读导览：** 结论仅在单电台德语新闻、每年单次采样且早期数据稀疏的条件下成立，不宜直接推广为全德语区代际音变或推广至自发对话与噪声场景。语料受德国著作权法 60d 条限制，未主张全面开放。本文未提供可试听演示页。欲深究预处理命令、转写规范、分割管线调用与年代分段语速细节，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：冻结whisperX large-v3离线初转写与Octra人工内容仲裁闭环完整可核对，边界前移规则直指停顿可测性需求。

- 核心优势：11类元素全量报告WER并经归一化用jiwer计算，避免只报低误差类别且退化归因明确到音乐数字专名。

- 核心优势：信号法与MAUS法双法语速停顿互验一致呈现非线性上升与发音速率平稳阴性结果，方法互证较扎实。

- 主要短板：未设外部强基线且无组件受控消融，单电台每年单次稀疏采样混杂说话人与节目改版未做混合效应控制。

- 主要短板：年代划分表文存在1956-1975与1957-1975一年出入及末段年份重叠误写且原文未解释清楚。

- 主要短板：无本项目代码仓库与模型权重，49广播因版权未开放且无演示页，仅第三方服务可达属闭源无承诺。

🔗 **开源资源**

- 论文所列链接：<https://doi.org/11022/1009-0000-0008-0081-5> → <https://clarin.phonetik.uni-muenchen.de/apps/octra/backend/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 98. [面向唐氏综合征语音的多维度发音自动评估](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-667-2179eb3049/)

> 英文题目：*[Deep Learning\-Based Multi\-Aspect Pronunciation Assessment for Individuals with Down Syndrome](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-667-2179eb3049/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech)；[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 5.4/10 | 技术严谨 6.4/10 | 实验充分 5.7/10 | 清晰度 6.9/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.667/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.667.pdf)

👥 **作者与机构**

- David Fernández\-García：ECA\-SIMM Research Group, Universidad de Valladolid, Spain
- César González\-Ferreras：ECA\-SIMM Research Group, Universidad de Valladolid, Spain
- Valentín Cardeñoso\-Payo：ECA\-SIMM Research Group, Universidad de Valladolid, Spain
- Mario Corrales\-Astorgano：ECA\-SIMM Research Group, Universidad de Valladolid, Spain

📌 **核心摘要**

**问题与瓶颈：** 输入为唐氏综合征 （Down syndrome, DS） 个体的西班牙语朗读录音，输出为言语语言病理学家按 rubric 给出的 11 个类别分数，涵盖语音、流利度与韵律 3 个维度。 PRAUTOCAL 语料仅含 120 分钟录音与 2,048 个音频文件，对应 40 种固定句式朗读任务，标注按 1 至 3 分与 0 至 2 分两套量级给出，样本稀缺且类别不均衡。 DS 语音同时存在构音不准、重复延长与停顿等不流利以及节奏重音异常，传统单方面发音优度 （Goodness of Pronunciation, GOP） 打分只度量音素偏离，难以刻画这种多维耦合损伤。 已有自监督表示在典型语音有效，但在变异大且标注稀缺的 DS 数据上如何构造可靠音素级表示仍缺乏验证。

**核心思路与方法架构：** 本文核心直觉是将整句所有音素表示经注意力编码器联合建模，再用 11 个回归头同步预测多方面分数，以利用方面间关联直击单方面打分割裂评估的根因。 一条样本经历波形采集、Montreal Forced Aligner 强制对齐切分音素段、段内平均帧级后验得到对数后验概率 （Log Posterior Probability, LPP） 向量、再拼接对数后验比 （Log Posterior Ratio, LPR） 构成 GOP 特征、送入发音优度转换器 （Goodness of Pronunciation Transformer, GOPT） 编码器、用 11 个分类标记 （Classify Tokens, CLS） 回归出句级分数的链路。 音素分类器来自 Wav2Vec-XLRS-53 在过滤至 30 个音素的 Common Phone 语料上的微调或已公开的 Wav2Vec2-lv-60-espeak-CV-FT 推理，GOPT 输入维度为 24，训练与推理均为整句离线处理，超参数经训练集调优固定为 15 轮、学习率 0.001 与批量 25。

**关键实验与核心代价：** 在 PRAUTOCAL 语料 80 / 20 划分上以 Pearson 相关系数 （Pearson Correlation Coefficient, PCC，越高越好 ↑） 与专家标注比较，通用语音分从先前工作的 0.198 变为 0.425，高于先前结果，其中 0.425 来自 Wav2Vec-XLRS-53-FOCAL 加 LPP。 在同表 6 种表示组合中，通用流利度最高为 0.493，来自 Wav2Vec2-lv-60-espeak-CV-FT 加 LPP，通用韵律最高为 0.275，来自 Wav2Vec-XLRS-53-NLL 加 GOP 特征，MEAN 列最高为 0.279，来自 Wav2Vec-XLRS-53-NLL 加 LPP。 关键消融显示完整 GOP 特征在 3 组模型中均低于仅用 LPP，同表示下 Focal Loss 的 LPP 行 MEAN 为 0.269，低于同结构负对数似然损失 （Negative Log-Likelihood Loss, NLL） 的 0.279，结果为 5 次运行平均且该格标准差为 ± 0.030。 实验未报告人工主观听测 MOS，仅与专家分数算相关，也未披露推理时延与部署成本，韵律细项仍整体偏低。

**适用边界与深读导览：** 结论仅在西班牙语 DS 朗读、40 种固定句式、单标注者 rubric 及当前划分下成立，韵律与重音等细项相关偏低且特定不流利类型变异大，不宜直接推广到自发对话或其他语言人群。 欲深究 LPP 与 LPR 构造及跨表示对比细节，可查阅下方方法概述和架构与实验结果章节的公式与对照表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：通用语音分从先前工作0.198提升至0.425，通用流利度达0.493，结果为5次运行均值并报告标准差，改进可核对。

- 核心优势：给出LPP与LPR显式公式，在2564839个标注音素上过滤至30类微调并对比外部预训练表示，流程可验证。

- 核心优势：提供3组LPP对比完整GOP特征及NLL对比Focal的成对直接消融，主动报告LPR引入噪声的负结果。

- 主要短板：MEAN最高0.279与最低0.258极差0.021小于约0.030运行波动，STR出现负值且无显著性检验，增益处于噪声量级。

- 主要短板：单语料单划分单标注者且MFA病理语音切分误差未评估，无跨语料验证与近年病理语音强基线对比，结论脆弱。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 99. [场景讲述如何改变听众对不流利答案的信任](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-670-2b6e23407d/)

> 英文题目：*[Setting the Stage for Disfluency: Implications of Contextual Task Framing Effects for the Design of Listening Tasks](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-670-2b6e23407d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [声音关系与推理](/audio-research-portal/papers/?concept=task.sound-reasoning)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation) → [众包评测](/audio-research-portal/papers/?concept=method.crowdsourced-evaluation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **科学主题**：[言语感知](/audio-research-portal/papers/?concept=scientific_topic.speech-perception)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 4.9/10 | 清晰度 7.0/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.3/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.670/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.670.pdf)

👥 **作者与机构**

- Ambika Kirkland：KTH Royal Institute of Technology
- Jens Edlund：KTH Royal Institute of Technology

📌 **核心摘要**

**问题与瓶颈：** 研究对象是两人辩论式问答语音，输入为同一道估计型冷知识题的两个等距近似错误答案，一段流利、一段含填充停顿与重复等不流利现象，输出是听者判断哪位说话人答对。已有工作显示听者倾向把流利答案判为正确，并将不流利与能力低、自信低相联系，但认知科学的流利度文献指出该效应高度依赖语境，在信息匮乏时最强，在有更明确信息或可将不流利归因于他因时会被削弱甚至反转。语音通常出现在信息丰富的互动中，而实验室听音任务往往剥离语境，直接套用无语境结论可能高估或误读不流利的作用，因而关键困难在于厘清任务框架携带的隐性与显性线索如何改变听者对不流利的使用方式。

**核心思路与方法架构：** 与最接近的 Kirkland and Edlund 2025 无语境二选一决策任务相比，本文保留近似正确率对等的双答案辩论与激励性二选一判断，增量在于嵌入三种选秀式语境框架并比较其是否改变对流利答案的偏好。听者首先一次性听完所属条件 20-27 秒的主持人介绍与音乐掌声铺垫，通过后进入练习轮与正式轮，每道正式题前再听到 3-4 秒的同语境短提示，随后听到两名参赛者就同一隐含题目的争论，其中一人流利作答、另一人含相同类型与位置的不流利现象，随后点击自认为正确的答案文本，全程音频自动播放一次后方可作答，必要时允许重播。三种框架分别为强调备赛复习的中性条件、强调临时换队与社交磨合的新队友条件、强调时间罚分与倒计时压力的时间压力条件，主持人语音均由 ElevenLabs Eleven Flash v2.5 按英国男性主持人提示词合成，背景音乐与掌声亦由同厂商业文本到音频模型生成。招募来自美国、英国、爱尔兰、加拿大与澳大利亚的英语母语者共 144 人，每种框架 48 人，每人完成 8 个测试条目加 4 个填充与 2 个注意力检查，答对激励为 33% 奖金但实际通过检查即得。

**关键实验与核心代价：** 在每种框架 48 人、每人 8 个测试条目的竞猜决策任务中，以 50% 随机水平为最强可比基线，用原文指标选择流利答案作为正确的比例的 Z 检验衡量，新队友条件 Z = 2.01，p < 0.05 显著高于随机水平，而中性条件 Z = 1.32，p = 0.19 未达显著，时间压力条件 Z = -0.09，p = 0.93 几乎等于随机水平，说明先前无语境下偏好流利的结果仅在三分之一语境中复现。时间压力框架未如效能归因文献预期的那样反转为偏好不流利，中性框架同样未复现偏好流利，作者将其归因于选秀舞台、观众与认真备赛等附加信息削弱了中性假设。关键代价是证据颗粒度较粗，原文仅以文字报告 Z 与 p，未在正文给出各条件百分比数值，条目仅 8 个测试题且未报告跨条件直接比较、效应量与多重比较校正，无法判断条件间差异本身是否显著。

**适用边界与深读导览：** 结论成立依赖于想象的选秀观察者视角、全合成语音、题目隐含且双答案均为等距近似错误、英语母语众包听众等前提，未覆盖面对面互动、多轮追问、真实噪声与非母语或跨文化听众中的表现，也未提供可试听的音频演示以对照不流利位置与主持语气的影响。欲深究场景文本与合成方式可查第 2.1.1 节表 1 的三段主持词与提示词，统计细节与折扣和努力归因解释可查第 3 节图 2 及第 4 节讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：双答案均为等距近似错误并经搜索引擎与聊天机器人核查阻断先验知识作弊，且经预实验排除顺序与音色偏好，控制扎实。

- 核心优势：三组正负结果如实保留，仅新队友条件显著而另两组接近随机，诚实呈现语境选择性复现而非挑选性报告。

- 核心优势：将折扣衰减与努力归因两种相反元认知预测操作化为可比选秀语境框架，问题动机与文献衔接清晰。

- 主要短板：每条件独立对50%做Z检验，未报告效应量置信区间、跨条件直接比较与多重校正，无法支撑条件间差异显著结论。

- 主要短板：未提供刺激音频、题库文本、分析代码与原始选择数据且无可验证资源链接，第三方无法独立复核不流利位置与语气影响。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 100. [德语养老陪护场景的语音到意图识别与边缘部署权衡](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-793-d02d2b55e6/)

> 英文题目：*[Intent Recognition in Speech\-to\-Text Processing in the Context of Natural Interaction with Cognitive Assistive Systems](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-793-d02d2b55e6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 5.4/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.793/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.793.pdf)

👥 **作者与机构**

- Behnam Ensan：Cognitive Systems, Otto\-von\-Guericke\-University, Magdeburg, Germany
- Magnus Jung：Neuro\-Information Technology, Otto\-von\-Guericke\-University, Magdeburg, Germany
- Matthias Busch：Mobile Dialog Systems, Otto\-von\-Guericke\-University, Magdeburg, Germany
- Andreas Wendemuth：Cognitive Systems, Otto\-von\-Guericke\-University, Magdeburg, Germany

📌 **核心摘要**

**问题与瓶颈：** 本文处理德语老年护理中患者与机器人交互的口语到意图识别，输入为护理场景下的德语语音，输出为 Assistance Request、Medication Reminder、Information Query 与 Emergency Alert 共 4 类意图标签之一。现有大语言模型与大音频语言模型多为云端推理优化，参数规模大且显存与时延开销高，难以直接满足 Jetson AGX Orin 等资源受限平台的实时交互约束。德语适配的大音频语言模型供给有限，训练数据以中英文为主，对德语语言模式覆盖不足，进一步制约端到端德语意图识别的可靠性。同时缺乏模拟护理院日常交互的德语领域评测数据，使准确率、时延与资源效率之间的权衡缺少可核对依据。

**核心思路与方法架构：** 与最接近的单一云端大模型基线相比，本文的实质增量是保留预训练语音与语言能力不变，以 4 比特量化与轻量适配重组两条可比链路，模块化两步链路串行执行语音识别转写与零样本意图分类，统一大音频语言模型链路则省去显式转写而直接由语音到意图。以一句德语求助语音为例，Faster-Whisper 实现的 Whisper Turbo 先将语音转写为德语文本，该文本与包含 4 类意图定义的零样本提示模板一同送入自然语言分析系统中的指令微调大语言模型，模型仅输出 1 个意图标签，槽位标注仅在数据集中保留而不参与本次意图评测。适配器式 Ultravox 链路将冻结或微调的语音编码器输出经轻量适配器对齐后送入同一大语言模型，端到端训练式 Qwen-Audio 系列则以统一分词与多模态 Transformer 编码器在单一模型内完成语音到意图映射，两类统一链路均只做推理评测而未报告新增训练，量化支持有限成为边缘部署的主要代价来源。全部端到端准确率、时延与显存测量在 NVIDIA A100 80GB GPU 上完成，并引用 Jetson 平台公开吞吐数据推断边缘可行性，未在 Jetson AGX Orin 上实测，这种以量化与模块解耦直击显存与时延根因的设计使小参数组合保持可用精度。

**关键实验与核心代价：** 在 PaSID 数据集共 348 个样本的端到端评测中，两步实用组合约 92-94% 准确率高于 Ultravox-Turbo-Llama3.1-8B 的 90.9% 与 Ultravox-Turbo-Mistral-Nemo-12B 的 88.5%，其中统一大音频语言模型链路比可比两步系统多消耗约 60% 峰值 GPU 显存且推理时间更长。在同一 PaSID 端到端评测中，论文报告 Turbo-Qwen2.5-14B 与 Llama 3.3 70B 在所评测链路中准确率最高，但推理时延分别达到 984 ms 与 2178 ms，难以满足实时边缘部署，而 Whisper Turbo 以比更大模型低 30% 以上的显存保持低词错率趋势，论文未在正文给出可核对的具体词错率（WER，词错率，↓）数值。文本生成吞吐对比显示 Gemma 2B 在 A100 GPU 上为 282 tokens/sec，高于 Jetson AGX Orin 上的 75 tokens/sec，Llama 2 7B 则从 154 tokens/sec 降至 47 tokens/sec，原文概括差距为 3 倍至 4 倍，在 Jetson AGX Orin 上生成 40 个词元对 Llama 70B 需超过 8 s。分意图 F1 分析显示 Qwen2.5-14B 与 Gemma 2 9B 在各类别表现接近满分，Phi-3.5-mini 与 Qwen2.5-7B 以更少资源保持可靠，而 Qwen2.5-3B 与 Llama 3.2 3B 等小模型在 Emergency Alert 等关键类别准确率下降并在 Information Query 与 Medication Reminder 之间产生混淆，构成主要代价与风险。

**适用边界与深读导览：** 上述结论成立于 10 名 26 岁至 35 岁学生以高质量麦克风在安静条件下朗读或自由表达的 1 小时德语数据与 300 句合成文本上，未覆盖真实老年发音、方言口音、病理语音、噪声混响与多人重叠等失效场景，也未在 Jetson AGX Orin 上实测时延与显存。评测仅采用零样本提示与 4 比特量化推理，未涉及微调、跨语言迁移与长期对话上下文，合成文本经 ChatGPT-4o 生成并人工核查，泛化性仍需更大更多样数据验证。本文无音频演示页，仅提供患者与机器人交互问卷链接，无法对照试听现象与基线，深究提示模板、评价指标定义与分意图误差案例可查阅下方方法概述和架构、实验结果与局限与问题章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在同一PaSID共348样本A100 4比特条件下直接对比两步链路约92-94%与Ultravox统一链路90.9%与88.5%，并量化约60%显存差异与更长推理时间。

- 核心优势：采用包含4类意图定义的统一零样本提示模板限定单一标签输出，并用于全部大语言模型与大音频语言模型以保证链路间可比性。

- 核心优势：保留Qwen2-Audio德语较低负结果与小模型在Emergency Alert下降及意图混淆案例，明确界定了适用边界与关键风险。

- 主要短板：全部端到端准确率时延显存测量在A100完成，仅引用Jetson公开吞吐推断可行性，未在Jetson AGX Orin上实测。

- 主要短板：10名26岁至35岁学生在安静高质量条件下录制，未覆盖老年发音方言口音病理语音噪声混响，目标人群存在脱节。

- 主要短板：将推理时延表述为实时率倒数量纲对应欠严谨，正文表号指代不一致且正文缺少可核对的具体词错率数值。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 101. [Euskorpora：为巴斯克语构建数字主权与包容的语料、模型与共享基础设施](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-93-469933ba5e/)

> 英文题目：*[Euskorpora: A Strategic Framework for Digital Sovereignty and Linguistic Inclusion of Basque in the Era of AI](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-93-469933ba5e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.4/10** | 创新 5.8/10 | 技术严谨 6.6/10 | 实验充分 4.8/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.93/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.93.pdf)

👥 **作者与机构**

- Victoria Arranz：机构信息未能从会议 PDF 纯文本可靠映射
- Sara Arregi：机构信息未能从会议 PDF 纯文本可靠映射
- Leire Barañano：机构信息未能从会议 PDF 纯文本可靠映射
- Aitor García\-Pablos：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 巴斯克语是非印欧语系低资源语言，约 800,000 人使用，主要分布在西班牙北部与法国南部。欧洲语言平等研究显示该语言数字参与度较高，但在专业、商业与娱乐域仍代表不足。若不能与英语等大语言同步跟进数字技术演进，将面临数字灭绝风险。语言技术市场加速扩张，语言聚焦人工智能规模预计超过 50 billion euros，大语言模型、语音技术与机器翻译成为重点。决定竞争力与语言包容的关键是可训练语言与语音模型的大规模数字语料，而巴斯克语长期缺乏语言数据、基础模型与技术资源。方言多样性进一步加剧困难，日常仍保留发音、词汇与语法有别的地域变体。

**核心思路与方法架构：** 与 ELRA、CLARIN、META-SHARE、ELG 等通用基础设施相比，本文实质增量是为单一低资源语言建立非营利协会主导的全生命周期区域框架，并与欧洲、西班牙及巴斯克战略对齐。框架遵循完整性、开放性与对齐性三原则，覆盖语料编译到模型训练、评测与部署。一条典型电视样本经成员上传进入原始收集，先由 Trebe 工具做预切分与预转写，再经 Transcriber 人工修订。修订覆盖 gipuzkera、bizkaiera、nafarrera、nafar-lapurtera 与 zuberera 等变体并参照 batua 标准变体，结果经内部团队验证后纳入版本化 Euskorpus 资产。治理上逐家定制许可并允许限制域或应用，EiTB 音频明确禁止用于语音克隆，数据以连续方式长期增补。平台侧由 Bildaltzaile 承担收集与 Gailu 承担处理管线，终期通过自有目录与 European Language Data Space (LDS) 连接器实现可发现与受控共享。

**关键实验与核心代价：** 本文以语料与基础设施建设为核心，未设置模型对照比较，也未报告可比基线下的识别或翻译效果，原文未提供可核对的关键定量结果。进度层面工作聚焦公共广播语音与成员文本的系统收集、转写标注与版本化整理，文本线兼顾学术仓储开放许可内容的筛选与面向翻译训练评测的准备。主导代价集中于人力与治理开销，外部语言专家团队承担预转写的全量人工修订与多轮反馈培训，全部标注结果保留人工终审与验证协议约束，许可谈判与持续增补机制亦带来长期组织成本。这种以人工验证与逐家许可为核心的路线保证了语料质量与合规复用，但也决定了建设周期与协作成本高于纯自动爬取方案。

**适用边界与深读导览：** 结论成立前提是巴斯克语公共广播与成员贡献文本主导的数据分布、逐家许可约束下的复用范围，以及对接 LDS 与 FAIR 原则的欧洲多语言场景。本文未覆盖模型质量、跨语言泛化与部署时延成本，也未验证多广播方或多域均衡性。深究转写流程、验证协议与共享设计可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：为巴斯克语建立覆盖协商许可、收集标注验证到共享的全链条治理框架，并制定覆盖五种方言变体的转写与验证指南。

- 核心优势：已完成1396小时电视语音人工修订，并系统报告近2000小时电视与4000小时广播收集及文本线选材进展。

- 主要短板：全文未设置任何语音识别或翻译模型对照与消融检验，未报告可比基线下的识别或翻译效果与统计检验。

- 主要短板：Bildaltzaile与Gailu平台仅作功能与版本描述，未提供延迟吞吐RTF与硬件规格等端到端部署实测。

- 主要短板：未提供代码权重语料下载链接与可验证官方URL，仅为经LDS受控共享与开放模型的未来规划承诺。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 102. [社区共创的马普祖贡语学习平台与语音识别基线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-266-ea28d7d3c5/)

> 英文题目：*[Amulwe Kimün: A Community\-Grounded Demo, Resource, and ASR Baseline for Mapuzugun](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-266-ea28d7d3c5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **应用**：[教育](/audio-research-portal/papers/?concept=application.education)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.1/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 5.0/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 4.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.266/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.266.pdf)

👥 **作者与机构**

- Cristian Eduardo Ahumada Oliva：University of Quebec at Montreal
- Fatiha Sadat：University of Quebec at Montreal

📌 **核心摘要**

**问题与瓶颈：** Mapuzugun 语是智利中南部与阿根廷西南部马普切人使用的孤立型黏着语，动词形态复杂且缺乏统一书写规范，地域发音与拼写分歧显著，数字资源稀缺使跨语言工具难以直接迁移。课程高度依赖面对面口传与长者知识，课外缺少可独立练习的读写与多模态材料，而学习者初始水平不足以支撑全沉浸教学。语音层面可训练数据以健康领域遗留录音为主，存在领域偏移、背景噪声与切分伪影，空格不一致直接抬高错误率，主流预训练模型零样本难以直接适用。

**核心思路与方法架构：** 核心洞察是以社区共创的轻量课外练习承接口传课堂，把读写巩固与社区互动留在应用内完成，把口语反馈所需的语音建模先以离线基线验证可行性而不急于上线。第一步沿一道多模态题目的表征流做题库编制与呈现，教师与开发者依沉浸课程把内容转为文本、音频或图像提示，学习者在 Mapuzugun 语界面作答并可切换西班牙语，作答经精确匹配计分并沉淀为难度信号，为后续按难度推荐提供依据，从而缓解课外缺少可独立练习材料的瓶颈。第二步由论坛与聊天承接练习后的互动流，维持同伴学习与社区归属，使课外词汇、语法与听说练习回流课堂而不替代教师授课，直接回应口传与社区建设需求。第三步走并行的离线语音验证支路，冻结 Whisper-small 主干而仅更新低秩自适应（Low-Rank Adaptation, LoRA）适配参数，将长音频切分为至多 30 s 独立输入，在 27,696 条训练、1,716 条验证与 1,619 条测试无重叠划分上评测且试点期间不部署为实时反馈，以隔离书写变体与领域偏移带来的高错率并为短口语轻反馈探路。

**关键实验与核心代价：** 32 名学习者在自愿参与下共产生 562 条回答，分布于 43 道题目，选择题 443 条准确率为 92.3%，排序题 105 条准确率为 55.2%，开放作答仅 14 条准确率为 7.1%，后者采用严格精确匹配计分并受正字法变体影响。ASR 对比在同一无重叠划分上展开，测试集原文词错率（Word Error Rate, WER, 越低越好 ↓）从零样本的 185.53% 变为微调后的 168.32%，去空格 WER 从 100.00% 变为 98.27%，均以更低为优。代价在于字符错误率（Character Error Rate, CER, 越低越好 ↓）未同步改善，测试集原文 CER 从 162.81% 变为微调后的 163.80%，去空格 CER 从 152.07% 变为 153.95%，15 组转写对照呈现部分高度一致、部分无可辨认匹配的较大条目差异，仅经一位 Alto Biobío 出生说话人定性核验。

**适用边界与深读导览：** 上述结论仅在 32 名学习者同期课程、自愿作答与健康领域遗留录音条件下成立，未覆盖 Lafkenche 与 Pewenche 等方言均衡、课堂外实地部署与生产级鲁棒性，也未验证按难度推荐与口语反馈的实际增益。欲深究三类题型计分逻辑、严格与去空格指标定义及转写实例分级，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：与社区共创的多模态测验论坛聊天应用在32人真实课程中落地测试并记录562条作答。

- 核心优势：在27696/1716/1619无重叠划分上并行报告原文与去空格WER/CER及损失的零样本对照基线。

- 核心优势：坦承32人小试点、健康领域偏移、方言覆盖不均与去空格仅为不完美代理等适用边界。

- 主要短板：微调后原文与去空格CER在开发与测试集均微升构成退化且论文未解释。

- 主要短板：开放作答7.1%仅基于14条自愿作答估计极不稳定且存在非每题全覆盖选择偏差。

- 主要短板：缺LoRA秩数学习率优化器批量步数与解码设置且定性核验仅一位说话人无抽样计数。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 103. [为邦德尔坎德语补同语字幕：移动标注与三段预处理的语料路线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-246-9d12929ad0/)

> 英文题目：*[Same\-Language Subtitles for Low\-resource Languages: A Case of Bundelkhandi](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-246-9d12929ad0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.8/10** | 创新 5.6/10 | 技术严谨 5.0/10 | 实验充分 4.2/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 3.8/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.246/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.246.pdf)

👥 **作者与机构**

- Anirudh Pradhan：Karya, Bengaluru, Karnataka, India
- Ayushi Pandey：Karya, Bengaluru, Karnataka, India
- Divyansh Kushwaha：Karya, Bengaluru, Karnataka, India
- Akshita Tiwary：Karya, Bengaluru, Karnataka, India
- Vivek Seshadri：Karya, Bengaluru, Karnataka, India

📌 **核心摘要**

**问题与瓶颈：** 本文处理对象为 YouTube 上的 Bundelkhandi 区域语言视频，需从连续语音中产生与发音语言一致的同语字幕，输出包含分段文本、说话人归属与可回贴的时间信息。现有 ASR 在高资源语言中已能支撑自动字幕，但在 Bundelkhandi 这类低资源语言中因转写数据稀缺、与标准 Hindi 的词汇差异及代码混合现象而精度不足，且桌面端标注工具依赖昂贵硬件与持续宽带连接，难以覆盖乡村低带宽与低收入人群。Bundelkhandi 母语人口超过 560 万却无官方地位，既有数字化资源仅限 ASJP 词表、116 首民歌转写等小规模材料，YouTube 喜剧与生活类视频虽活跃却普遍缺字幕，形成数据稀缺与参与不足相互强化的局面。

**核心思路与方法架构：** 与纯 ASR 自动字幕路线相比，本文保留下载加标准化加说话人日志加预转写的自动前处理，实质增量是把质量决定环节改为 Karya 应用内移动优先的人工校对与专家复核，并配套乡村标注队伍的组织方案。具体而言，源视频先经 yt-dlp 下载，再经 FFmpeg 提取音频并统一为 16 位、16 kHz 单声道 WAV 格式。连续波形经说话人日志模型切分为标有 Speaker 0、Speaker 1 等身份的片段，每个片段经 AI4Bharat 的 wav2vec 架构模型生成初步转写文本。标注员在手机端观看片段后按顺序完成说话人标记与文本改写，可提交或在不可转写时跳过，部分提交文本进入专家复核以建立标注者间一致性。该应用采用离线优先架构，支持在有网时批量下载视频、无网时标注并在恢复连接后同步，界面已做区域语言本地化以降低认知负荷。

**关键实验与核心代价：** 本文未报告 ASR 词错率 (WER, Word Error Rate)、标注一致性系数或字幕可懂度对比，主定量证据为语料渠道分布统计。在共 207 个视频总时长 63:01 的 Saurakhi Bundelkhandi 语料中，以渠道时长占比为指标，Ashish Upadhyay 占 22.8% 高于 Kakku Bhaiya 的 20.7%，而最小的 13 位创作者合计仅占 12.2%，呈现头部集中而长尾分散的结构。总音频 63:01 中实际语音为 51 小时，平均每个视频约含 18 位说话人，摘要写 19 位创作者而正文第 3.3 节与第 1 表按 20 位统计，摘要写 63 小时语音而正文明确为 63:01 音频含 51 小时实际语音，口径出入原文未解释。主导收益尚无消融证据支撑，最显著代价是质量依赖尚未启动的大规模人工环节，路线图计划在 Madhya Pradesh Bundelkhand 地区的 Damoh、Sagar、Jabalpur 与 Garhakota 招募 100 位当地妇女标注员，每人至少分配 1 小时付费标注量，当前仍处从内容挖掘向标注过渡阶段。

**适用边界与深读导览：** 结论成立前提是获得创作者书面同意并完成人工标注与一致性检验，在此之前语料仅用于内部封闭测试，不能直接用于公开训练或回贴 YouTube，对多说话人重叠、强噪声、方言变体与长视频切分鲁棒性亦未验证。若需深究三段式技术流程、渠道分布明细与移动端标注工作流，可对照下方方法概述与实验结果中对第 3.2 节流程、第 1 表分布与第 3 图分支的还原说明查阅。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以207视频共63:01音频含51小时实际语音及分渠道时长占比表提供可核对的低资源语料覆盖证据。

- 核心优势：提出移动优先离线优先与区域语言本地化的Karya标注工作流设计，适配乡村间歇网络与低收入标注群体。

- 核心优势：遵循数据最小化与创作者书面同意前仅封闭测试的伦理约束，并规划100人付费标注队伍与专家复核回路。

- 主要短板：未报告WER、标注一致性系数与可懂度对比，无基线、无消融与统计检验，主张与验证脱节。

- 主要短板：摘要写19位创作者与63小时语音而正文为20位与63:01音频含51小时语音，口径矛盾原文未解释。

- 主要短板：说话人日志与ASR检查点、词表、微调与解码设置及复核抽样比例与一致性算法均未披露。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 104. [游戏采集的幼儿语音如何用简单有序模型预测人类流利度评分](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-439-3583e532da/)

> 英文题目：*[Automatic Prediction of Child Speech Fluency with Game\-Based Data from German Preschoolers](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-439-3583e532da/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **应用**：[教育](/audio-research-portal/papers/?concept=application.education)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.8/10** | 创新 4.7/10 | 技术严谨 5.2/10 | 实验充分 5.0/10 | 清晰度 5.8/10 | 影响力 4.3/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 3.6/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.439/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.439.pdf)

👥 **作者与机构**

- Valentin Kany：Language Science and Technology；German Studies
- Bernd Möbius：Language Science and Technology
- Jürgen Trouvain：Language Science and Technology

📌 **核心摘要**

**问题与瓶颈：** 语言能力评估需在入学前 1 至 2 年判断德语学前儿童是否需要语言支持，传统方法依赖单名专家在陌生测试情境下打分，耗时且主观，难以获得自然自发语音。本文聚焦表面流利度与感知流利度的关联，输入为游戏诱发的短对话片段，平均总时长 8.46 秒、纯发音 3.23 秒，输出为 9 点量表整体流利度评分。现有成人朗读或长话语流利度指标难以迁移，因为对话轮替导致连贯发音段短、可区分空间小，而 9 点细粒度评分对训练有素听者已具挑战。

**核心思路与方法架构：** 与线性累积链接混合模型 (Cumulative Link Mixed Models, CLMM) 基线相比，实质增量仅是将填充词数量与其他不流利数量两项以惩罚回归样条建模为非线性，其余 5 项固定效应与刺激随机效应保持不变，并去掉评分者与儿童随机效应以模拟评估新儿童。单条样本沿 tablet 录音、静音非儿童语音、Praat 6 层手工标注与 WebMAUS 对齐、提取发音时间、发音速率、最长发音段、非流利停顿数与时长、填充词数与其他不流利数共 7 个特征、z 标准化后送入 CLMM 估计 1 至 9 级累积概率并取最可能等级为硬评分，全程为统计拟合而无神经网络训练。该设计直击偏效应曲线显示的非线性，因为低量填充词几乎不损伤感知而高量才导致流利度骤降，中段其他不流利增加也呈现平台效应。

**关键实验与核心代价：** 将基线线性 CLMM 与三种样条 CLMM 应用于全部数据集，在来自 10 名儿童的 320 个片段共 1280 条 9 点量表人工评分上比较预测与人工评分，基线线性 CLMM 的 Spearman ρ 为 0.72、平均绝对误差 (Mean Absolute Error, MAE) 为 1.36、二次加权 Kappa (Quadratic Weighted Kappa, QWK) 为 0.65，而最强可比的填充词样条模型 MAE 为 1.35 低于基线并在另两项上与基线持平，差距不足 0.01 且未形成预测增益；模型与人工的 QWK 0.65 高于人工评分者之间 0.51，平均偏离约 1.36 个量表点且多数落在 ± 2 点内。关键消融即似然比检验显示其他不流利样条与双样条分别以 LR χ2 (2) = 10.73、p < 0.001 和 LR χ2 (4) = 13.04、p = 0.011 改善拟合，而填充词单样条以 LR χ2 (2) = 2.56、p = 0.279 未改善拟合，但拟合改善未转化为硬评分提升；主要代价是全部特征仍依赖手工标注且低分样本仅 123 例评分为 1 与 2，模型从未输出 5 分并极少输出 1 分。

**适用边界与深读导览：** 结论成立前提是德国 Saarland 州 4 至 6 岁德语单语与二语儿童短对话数据、手工标注特征与偏高分布的人工评分，未覆盖自动特征提取、低分段充分评估、其他方言或长话语及儿童层面 56 段聚合后总分的实测稳健性。若仅做不流利、平均与流利三分类，现有模型已可提供稳健起点，但不可直接部署为全自动评估。欲深究部分效应曲线形态、7 个固定效应的系数与显著性及混淆矩阵在 5 分凹陷处的表现，可查阅下方方法概述和架构、实验结果与局限与问题对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在30所幼儿园采集167名儿童游戏诱发自然对话，平均会话约30分钟且脱落率仅2.5%，生态有效性扎实。

- 核心优势：构建Praat6层不流利标注体系并操作化为7个可计数固定效应，区分停顿流利属性与填充词形态语境。

- 核心优势：诚实报告样条拟合改善未转化为预测增益的负结果，四模型三指标差距不足0.01并附似然比检验。

- 主要短板：四模型在全部数据上拟合又在同一数据上评估而无独立测试集，结果偏乐观且QWK比较条件不对等。

- 主要短板：标榜自动预测但全部特征仍依赖手工标注，自动化尚未实现，核心方法与自动立论明显脱节。

- 主要短板：全程离线拟合无RTF延迟硬件实测且儿童层面56段聚合总分未实测，仅属口头工程价值。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 105. [纳粹宣传片人物话语的自动分析：四步音频流水线](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-461-c691c51ad0/)

> 英文题目：*[Listening for Ideology: Automatic Analysis of Character Speech in Historical Nazi Propaganda Films](/posts/conference-lrec-2026-conference-paper-id-2026-lrec-1-461-c691c51ad0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.7/10** | 创新 5.4/10 | 技术严谨 5.0/10 | 实验充分 5.1/10 | 清晰度 5.6/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 3.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.461/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.461.pdf)

👥 **作者与机构**

- Nicolas Ruth：Computational Humanities Group, Institute for Computer Science, Leipzig University
- Manuel Burghardt：Computational Humanities Group, Institute for Computer Science, Leipzig University
- Andreas Niekler：Computational Humanities Group, Institute for Computer Science, Leipzig University

📌 **核心摘要**

**问题与瓶颈：** 研究对象是历史纳粹宣传影片中的角色对话，输入为德语电影音频，伴随强背景噪声、不确定的高说话人数与很长音频段，输出为角色层面的性格、目标、动机与互动画像。现有数字电影研究多聚焦视觉远观，音频层多被视为附属，角色语音如何编码意识形态尚未被自动分析覆盖。传统说话人分离标注管线假设受控录制条件，在档案音频中因音质退化、重叠语音与长时程而失效。同期历史德语还带有特殊词汇、意第绪语与柏林方言等语言变体，进一步加剧转写与解释偏差。

**核心思路与方法架构：** 与最接近的剧本属性抽取基线相比，本文增量在于保留现成分离、性别与转写模块，新增按角色聚合对话并经大语言模型推断心理语言学画像的第四步，其余多沿用冻结预训练模型并以人工核验兜底。管线以整部影片音频为输入，以角色画像字典为输出，分离模块负责切分与归属，性别模块提供人口学侧信息，转写模块实现信号到文本的跨越，语言模型模块完成从文本到性格与动机的抽象。系统提示词要求以 Python 字典返回五词性格、目标、动机、互动方式与影片名，其中影片名从未被正确识别。实现上仅在 Jud Süß 上微调了德语切分模型并辅以人脸嵌入聚类校正，Whisper large-v2 采用默认参数，NeMo 采用 30 个固定说话人的级联配置，未说明流式或实时约束，按全片处理。

**关键实验与核心代价：** 在 Friedrich Wilhelm Murnau 基金会提供的 3 部 Vorbehaltsfilme 上，NeMo 平均说话人分离错误率 58.84% 低于 Pyannote 标准配置 73.3%，但仍处于不可用区间，而谱门控与神经语音隔离均退化至 94.1%。性别分类在全部片段上准确率 0.83，在长于 10 秒的片段上准确率 0.93，男性 F1 分数 0.93 明显高于女性 0.58，儿童召回率仅 0.06。在 Jud Süß 随机抽取的 100 个片段上，Whisper large-v2 略优于 medium，但仅报告特殊词汇、声学退化、token 重复与方言变体四类定性错误，论文未给出具体数值。GPT 画像与电影学对 Oppenheimer 与公爵等核心人物的定性描述一致，但对 Faber 与 Levy 出现当代伦理视角导致的错位，人工听测均未开展。最显著代价是分离失败迫使后继分析依赖人工真值，人脸增强将错误率降至 67.3% 后再叠加定制切分又回升至 77.3%，且所用 gpt-3.5-turbo-0125 已被弃用并存在不透明过滤。

**适用边界与深读导览：** 结论仅在 3 部德语历史影片、人工说话人归属、二元性别假设与现代大语言模型伦理视角下成立，未覆盖大规模自动化、角色历时演变、视觉线索、其他类型与时期或部署场景，受限影片亦无可公开分发的数据与演示。欲深究级联配置、人脸校正逻辑与女性三类型的归纳过程，可查阅下方方法概述、实验结果与局限章节的对应表格与说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在3部历史影片上对比8种分离配置，NeMo以58.84%最优并完整报告退化至94.1%的失败尝试。

- 核心优势：性别分类分全部与长片段报告精确率召回率F1与支持量，揭示时长条件与儿童召回仅0.06的短板。

- 核心优势：在Jud Süß上归纳特殊词汇声学退化token重复方言四类ASR误差并与电影学文献定性对照画像。

- 主要短板：分离失败后后继性别转写画像均改用人工核验真值，与可扩展自动化目标直接矛盾。

- 主要短板：ASR无WER与CER数值仅四类定性描述，GPT无定量指标且所用模型已弃用，第5问影片识别从未成功。

- 主要短板：长片段男性精确率与召回率均为0.98却报告F1为0.93，存在表内算术出入且原文未解释。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---
