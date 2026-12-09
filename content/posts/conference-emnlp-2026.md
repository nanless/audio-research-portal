---
title: "emnlp-2026 论文深度解读"
date: 2026-12-09
draft: false
layout: "posts"
paper_digest_pipeline_owned: true
tags: ["变分自编码器","表示探测","不确定性估计与校准","参数高效微调","测试时计算扩展","测试时自适应","持续学习","唇读","大语言模型","代码转换","带宽扩展","低资源","动态计算与早退","端到端学习","对比学习","对抗攻击构造","对抗鲁棒性","多模态情感极性分析","多模态学习","多任务学习","多说话人语音识别","多语言","发音评估","符号音乐生成","高效推理","歌唱生成","工具增强与约束解码","公平性","关键词检测","规则与词典方法","互动亲和度估计","环境声","幻觉与忠实度","会话抑郁风险筛查","混合专家模型","基准测试","基准设计","激活因果干预","检索增强","教育","聚类与类别匹配","开源工具","可解释性","可验证奖励强化学习","课程学习","空间音频","空间音频生成","口音与方言","口语理解","口语意图与槽位识别","跨语言","扩散模型","朗读友好文本生成","零样本","领域适应","流匹配","流式处理","鲁棒性","轮次切换","脉冲神经网络","模型集成","模型剪枝","模型量化","模型评估","模型权重","模型融合","模型压缩","脑信号","偏好优化","评测协议","迁移学习","强化学习","强制对齐","全双工语音交互","人类参与评测","少样本","神经编解码与离散单元","神经声码器","生成对抗网络","声源定位","实时处理","视频到声音生成","视听导航","数据集","数据集构建","数据增强","说话人分离标注","听觉努力与认知负荷","通用多模态问答","统计分析","统一多模态检索","图神经网络","文本查询视频时段检索","文本到音频生成","文本到语音","文本会话情绪识别","文献综述方法","系统综述","向量量化","信号处理","言语神经解码","掩码生成建模","医疗音频","音乐","音乐分析","音乐生成","音乐转录","音频编辑","音频补全与局部重绘","音频大模型","音频分类","音频检索","音频理解","音频深度伪造检测","音频生成","音频时间定位","音频推理","音频问答","音频系统攻击与防御","音频质量评估","音频字幕生成","音视频","音视频发声对象分割","音视频理解","音视频问答","音视频语音识别","语音","语音编辑","语音大模型","语音代理规划与工具使用","语音到语音翻译","语音对话系统","语音翻译","语音合成","语音克隆","语音离散词元化","语音配音","语音情感识别","语音驱动人像视频生成","语音识别","语音识别错误估计","语音属性识别","语音伪造检测","语音摘要","语音质量评估","韵律","韵律与风格控制","长音频处理","正则化","知识蒸馏","指令微调","中间层词表透镜","主观评测","注意力机制","状态空间模型","字素到音素转换","自回归模型","自监督学习","Adapter","CNN","CTC","LoRA","SFT","Transformer"]
categories: ["emnlp-2026 论文"]
description: "共收录 213 篇 emnlp-2026 会议论文深度解读"
paper_digest_page_type: index
paper_digest_reader_quality: "reader-facing-page"
paper_digest_reader_quality_schema_fingerprint: "0591bc89faa58048aa97bb75ab5c5fb13dd2c03caf24e0268ff442a5049b9d01"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.speech-to-speech-translation","label":"语音到语音翻译"},{"facet":"task","id":"task.unified-multimodal-retrieval","label":"统一多模态检索"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"},{"facet":"task","id":"task.spatial-audio-generation","label":"空间音频生成"},{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"task","id":"task.av-asr","label":"音视频语音识别"},{"facet":"task","id":"task.speech-tokenizer","label":"语音离散词元化"},{"facet":"task","id":"task.grapheme-to-phoneme","label":"字素到音素转换"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"},{"facet":"task","id":"task.speech-summarization","label":"语音摘要"},{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"task","id":"task.lip-reading","label":"唇读"},{"facet":"task","id":"task.bandwidth-extension","label":"带宽扩展"},{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"},{"facet":"task","id":"task.pronunciation-assessment","label":"发音评估"},{"facet":"task","id":"task.singing","label":"歌唱生成"},{"facet":"task","id":"task.keyword-detection","label":"关键词检测"},{"facet":"task","id":"task.rapport-estimation","label":"互动亲和度估计"},{"facet":"task","id":"task.intent-slot","label":"口语意图与槽位识别"},{"facet":"task","id":"task.tts-friendly-text-generation","label":"朗读友好文本生成"},{"facet":"task","id":"task.forced-alignment","label":"强制对齐"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"task","id":"task.audio-visual-navigation","label":"视听导航"},{"facet":"task","id":"task.video-moment-retrieval","label":"文本查询视频时段检索"},{"facet":"task","id":"task.conversational-text-emotion-recognition","label":"文本会话情绪识别"},{"facet":"task","id":"task.neural-speech-decoding","label":"言语神经解码"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.audio-inpainting","label":"音频补全与局部重绘"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"task","id":"task.audio-quality","label":"音频质量评估"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"},{"facet":"task","id":"task.speech-editing","label":"语音编辑"},{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"}]
paper_digest_tags_scope: "aggregate-primary-task-counts"
---

# emnlp-2026 论文深度解读

本汇总收录已核验计划中全部 213 篇已完成分析、标签分配和单篇页面生成的论文。

🏷️ 标签说明：本期标签来自新版词表；热门方向只统计主任务。

## ⚡ 会议概览

计划入选的 213 篇论文已完成深度分析、读者文章和单篇页面生成。

### 🧭 会议研究脉络

- **焦点方向**：[#语音识别](/audio-research-portal/papers/?concept=task.asr)（24 篇，最高 7.8 分）、[#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)（17 篇，最高 7.3 分）、[#文本到语音](/audio-research-portal/papers/?concept=task.tts)（12 篇，最高 7.2 分）、[#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)（12 篇，最高 7.3 分）。
- **阅读与开源快照**：共 213 篇完成评分（精读必看 0 篇 · 重点关注 98 篇 · 速览参考 115 篇）；资源覆盖 💻 代码 27 篇、🤗 模型或数据 11 篇、🔊 试听演示 1 篇。

### 🎯 三档阅读分级

- **📌 重点关注（7.0–7.9 分）**（共 98 篇）：[可修复仲裁逆转：同音频反事实揭示的音频文本冲突修复](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1088-9e71a6427f/)（7.9 分）、[无人工时间戳时如何用语音表示评价强制对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-279-bc0c52ae1f/)（7.9 分 💻）、[扩散大语言模型如何实现先易后难的唇读解码](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1826-78c53765b1/)（7.8 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[长视频真实证据错误绑定的严格成对评测与音频扰动校准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-882-2029463a79/)（7.8 分 💻）、[音节级无监督语音识别：SylCipher 如何在无发音词典下破解密文](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-90-f8e7ab20aa/)（7.8 分 💻）、[混杂语音如何绕过大音频语言模型的安全对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-449-086e4556e3/)（7.7 分 💻 🤗）
- **📌 重点关注（7.0–7.9 分）**（续）：[统一高效的音频大模型评测：AU\-Harness 的调度、配置与多轮分析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1338-a2a1cfc717/)（7.6 分）、[子空间微调如何守住零样本参照以改善少样本泛化](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1675-433a90b563/)（7.6 分 💻）、[视频嵌入基准如何统一多任务评测并揭示音频与规模效应](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2327-9405aa9556/)（7.6 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[马赛克音频：多教师在轨蒸馏实现可控视频配音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1013-e35f395676/)（7.5 分）、[谱残差初始化在数据受限语音翻译中实现混合专家升级](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2047-3909d25113/)（7.5 分 💻）、[流式视频情绪理解中轨迹感知可靠性的路由决策](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-554-ad24221153/)（7.5 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[低维语义声学编码器如何兼顾理解与生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-997-1c87461db6/)（7.5 分）、[东南亚多任务语音理解评测的规模任务与差距](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1934-903134f844/)（7.4 分）、[双向状态空间与固定晶格如何守住低码率语义声学平衡](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-406-1c6d7febf4/)（7.4 分 💻 🤗）
- **📌 重点关注（7.0–7.9 分）**（续）：[把闲置的联合嵌入变成教师信号的任意方向音频视频文本检索](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-541-962ebf229b/)（7.4 分）、[均衡音视频协同实现精细定位与描述的 SynAV 解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-581-d5d84dc073/)（7.4 分）、[涨落缓存让长语音大模型在两成显存下保持可用转写](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1076-f430fc254b/)（7.3 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[检索增强如何让流式语音翻译用准术语](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1680-619c507503/)（7.3 分）、[谁在冲突中获胜：音频大模型文本偏置的机理剖析与回贴缓解](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2099-98961dfb1b/)（7.3 分）、[旁语言感知到对话行为：ParaBridge 的同策略自蒸馏桥接](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-235-29efbb36b9/)（7.3 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[福州话首个公开基准：注音、变调与释义检索](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-618-56ef4ee7aa/)（7.3 分 💻 🤗）、[接力式双路径推测生成实现低延迟高质量实时对话](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1201-824625465c/)（7.3 分 💻）、[回溯前缀树如何实现语音大模型的细粒度信用分配](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1327-b25da86f76/)（7.3 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[长时聆听思考：以审慎感知与认知修正提升音频推理](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1769-f1d688d2ee/)（7.3 分 🔊）、[语音助手端到端评测如何兼顾仿真保真与准确体验](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2182-2e14b57087/)（7.3 分）、[联合轨迹监督如何让流式语音翻译摆脱大数据依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1135-7a9097bc36/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[HoliTok 以渐进变分隐空间统一语音重建合成与识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1308-3461aadb43/)（7.2 分 💻）、[短语级对比引导如何恢复语码切换中的本族口音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1325-9521c460c1/)（7.2 分）、[指令对齐的全模态描述：修订精修统一图像视频与音频](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1355-ee0ad46425/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[会议委托中何时发言：显式状态终结沉默式缺席](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1377-56d33adbd9/)（7.2 分）、[协同绑定如何让视频描述听见音乐与音效](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1433-fc4cac6245/)（7.2 分）、[视觉嘴唇线索如何修复噪声下语义令牌以稳住冻结对话模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1486-bd8e3fc869/)（7.2 分 💻 🤗）
- **📌 重点关注（7.0–7.9 分）**（续）：[隔一取一的无训练压缩：Whisper 音频词元缩减](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1608-bfe7c7d63d/)（7.2 分）、[纵向上下文如何改善会议理解：合成工作区 OSYNTH 的构建与评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2277-a99b745cad/)（7.2 分）、[早分类与晚整合：语音编码器层级时间线的架构指纹比较](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2333-1b599b65fc/)（7.2 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[全双工语音智能体能否在用户说话中途纠错](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2349-4f5da91a54/)（7.2 分）、[印度东北部 8 种语言的语音语料与识别检索基线](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2471-96059d069c/)（7.2 分 🤗）、[测试时扩展如何让流式语音合成兼顾内容、音色与自然度](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2541-53a001bfbe/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[语音翻译在真实沟通中是否可用：以人为中心的评测框架](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2667-87df0d2c00/)（7.2 分）、[自检问答贯穿数据训练与推理的长段落音频描述](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2683-92bd9f4790/)（7.2 分）、[KoALa\-Bench 如何评测韩语语音理解与语音忠实度](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-296-b60b12af38/)（7.2 分 💻 🤗）
- **📌 重点关注（7.0–7.9 分）**（续）：[动态可控帧率如何让语音大模型省算力而不丢质量](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-497-e023fe624b/)（7.2 分）、[压缩区之后再听：Overtone 如何恢复细粒度声学推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-573-51767f9758/)（7.2 分）、[FlexLTS：以可学习音素先验实现可选唇读的唇到语音合成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-737-3788f95556/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[口语求助行为如何被系统化增强与模拟](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-87-6279822ce5/)（7.2 分 💻）、[用发音与背景知识增强语音关系抽取的推理框架](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1244-61d66fd903/)（7.2 分 💻 🤗）、[多人对话中语音智能体何时该开口说什么](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1437-c7c28db3d3/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[模型听见预期：多模态反讽检测中的韵律刻板印象诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1464-fea56dad92/)（7.2 分）、[UltraVoice 如何让对话模型按指令控制语气语速与口音](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1771-db7b96bbca/)（7.2 分 🤗）、[重音落点如何翻转 only 的真值与音频大模型能否听懂](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1884-695ac5e94c/)（7.2 分 💻 🤗）
- **📌 重点关注（7.0–7.9 分）**（续）：[证据优先如何改善大音频语言模型的声学感知](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2047-f22a84e131/)（7.2 分）、[黑盒语音模型确权如何用对抗说话人对指纹实现](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-236-a5f9febb63/)（7.2 分）、[FastSLM 以分层时间抽象实现每秒 1\.67 个语音词元的长语音建模](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-256-be931670f7/)（7.2 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[尾部感知重构量化如何改善稀有词识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-664-49ed4b655a/)（7.2 分）、[结构破坏如何暴露全模态推理的断层线](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-791-ca1c2a8f89/)（7.2 分）、[先想后说：用显式推理兼顾翻译时长与语义](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1525-33f80366c6/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[超越自然度总分：面向十个语言学维度的合成语音自动评测审计](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1857-d9b63baa2e/)（7.1 分）、[单权重统一声音生成与编辑深层语义融合如何支撑多任务合成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2015-3875810a50/)（7.1 分）、[模块化低秩适配器如何实现可控语音的属性算术组合](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-202-2cb00a8a9a/)（7.1 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[语音角色扮演需要怎样的数据与评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2196-0cf07c2702/)（7.1 分）、[文本驱动的大规模多语语音理解：先用伪语音对齐再用极少语音弥合差异](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2427-05ebe51e0d/)（7.1 分）、[面向稀有高频瞬态的决策科学与不确定性带宽扩展](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2429-472007e848/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[语音主张核查何时应信任检索证据](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2534-4a43e37a34/)（7.1 分 🤗）、[空间启发奖励如何让语言模型学会双耳上混](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2673-41048876d9/)（7.1 分）、[因果流式建模如何同时保障空间音频的保真与实时](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-496-bf5fd71b27/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[多轮对话中环境声为何记不住：受控基准与表征漂移诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-847-10f583003e/)（7.1 分）、[语境如何决定声音：OmniACBench 对全模态语音控制的检验](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-919-5c192d6389/)（7.1 分）、[听见还是读出 音乐选择题中文本捷径与音频感知的分离](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-950-424cb059b2/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[感知是音频推理的瓶颈：Audio\-ReaPer 的感知增强训练](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1272-f4d3e1370a/)（7.1 分）、[监听隐状态实现语音大模型的自校正混合搜索](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1400-9cee8ad000/)（7.1 分）、[音频推理过程错误的识别基准](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1686-1ee9803ac6/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[单语专用模型群能否超越多语大模型](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2335-1a569730e5/)（7.1 分 💻）、[冻结感知模型与翻译专用模型的门控融合如何支持多模态多语言翻译](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-320-edf5799723/)（7.1 分 💻）、[只用英语成人数据教会听觉大模型用好少量示例](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-388-340c44bee1/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[帧选择声学门控何时改善构音障碍纠错](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-409-dbcd84b2d9/)（7.1 分 💻）、[指令语音编辑的双语多属性基准与锚点评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1151-3489e3bc65/)（7 分）、[可听锚点与语音对齐如何支撑病理语音重建](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1287-11150ee19b/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[MELD：用离散潜变量联合优化梅尔谱编码器与自回归语音模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1584-29ae498a63/)（7 分）、[置信阈值如何加速扩散语音识别的并行解码](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1829-d68a13d9b7/)（7 分）、[智能体能否忠实读源：原始多模态检索评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1855-b3862aa1f5/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[跨模态在线蒸馏如何把文本推理能力迁移到音频大语言模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1917-1136f2d591/)（7 分）、[多轴奖励强化学习同时改善全双工语音对话的停顿接话与附和打断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2331-a2889a56b2/)（7 分）、[稀疏情绪控制环路：从条件前缀到解码语音的因果追踪](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-378-df1f1cbce0/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[从视觉线索到口语旁白的无障碍解说重构](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-432-1bc31c1d4e/)（7 分）、[推理越长听得越差：音频感知衰减的度量与多步感知复核](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-495-ed336c5462/)（7 分）、[为何评估语音翻译必须真正听见语音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-596-db7987270a/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[句内平滑情感过渡语音合成的双阶段连续控制](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-736-bd1d4f80d3/)（7 分）、[显式差异推理如何让发音评分可追溯](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1060-b0d7313f7b/)（7 分）、[分阶段压缩音频词元以兼顾转写精度与首词元延迟](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1609-f546f955f5/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[缓存跟踪如何让大语言模型在长会议中写对谁在何时说了什么](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1697-c885430c56/)（7 分）、[可比请求是否得到可比回答：EchoLens 真人语音审计音频语言模型的人…](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2027-586bd08671/)（7 分）、[原语记忆如何约束补偿缺失模态的特有信息](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2220-ef1562db2e/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[流式文本对齐语音切分如何兼顾低延迟与子词级声学细节](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2270-7dcf379f33/)（7 分）、[探测大型音频语言模型的发声动作组合理解](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2460-15b8c619b9/)（7 分）、[冻结文本锚点：以稠密描述蒸馏实现六模态统一检索](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2470-697d290582/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[JAM 以词级时间控制与合成偏好做小参数歌曲生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-48-d0864e9dbc/)（7 分）、[感知与陈述证据冲突如何暴露全模态大模型的模态偏向](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-91-db6e144e8e/)（7 分）
- **⚡ 速览参考（7.0 分以下）**（共 115 篇）：[冻结大音频语言模型中按类别加权的稀疏注意力分类器](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-10-db18edbe14/)（6.9 分）、[语义锚与语音锚如何共同支撑低资源语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1380-51009c263a/)（6.9 分）、[推理驱动的统一音频奖励模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-144-98f3c738ac/)（6.9 分 💻）
- **⚡ 速览参考（7.0 分以下）**（续）：[口语对话状态追踪的音频核验裁决解读](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1759-e0dbbde44d/)（6.9 分）、[参考偏差下的音频描述评测诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1942-34dc48e340/)（6.9 分）、[动态声源的身份时间与空间如何绑定推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2043-af8f8eb9db/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[多语言语音知识评测 mPhonBench 的任务设计与实测结论](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2456-d55acee604/)（6.9 分）、[跨越文本视频音频的多文档事件抽取与共指：M3EC 基准与自动标注流程](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2502-30aec76c2b/)（6.9 分）、[仅用文本适配预训练语音识别：WhisTLE 的深层潜状态监督](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2516-85e1354921/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[提交阶段接纳系数：面向持续语音识别的低秩更新持久化抉择](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2631-f97188997d/)（6.9 分）、[同一段音频换上不同人脸后转写准确率为何变化](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2681-300fe0a599/)（6.9 分）、[多口音低资源语音翻译基准如何比较三类系统](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-665-57f412e614/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[结构化专家分工与渐进协同的全模态嵌入](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1178-65212626e6/)（6.9 分）、[语义情境如何改变抑郁语音的解释](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1284-7bb93f4a97/)（6.9 分）、[分叉合并解码缓解音频视觉大模型的视频偏置](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1392-adb09b9955/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[逐 token 选择视觉编码器层以提升噪声下音视频语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1872-0e01c28e38/)（6.9 分）、[何时可以剪掉中间网络：多语语音解析中的表示差距与简化架构](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2132-eadea7fa72/)（6.9 分）、[语音到语音翻译的统一评测： COMPASS 如何用精简指标揭示架构权衡与…](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2194-71f7018ce2/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[语音与文本结构失配时如何实现适度对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2215-a5d3bdae93/)（6.9 分）、[交错语音模型在潜空间中隐式转写文本](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2398-325c8faad4/)（6.9 分）、[零音频频谱对齐如何降低低资源语音合成的词表扩张成本](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-254-3d8f1bbf78/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[混合真伪音频检测：按需调用专家并定位证据的 ToolDF](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-842-2026a26eee/)（6.9 分）、[语义与声学纠缠的统一音频口令化](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-851-590bbde858/)（6.9 分）、[无关供体为何更能帮助濒危语言语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1246-883a2e309e/)（6.8 分 💻）
- **⚡ 速览参考（7.0 分以下）**（续）：[动态细则如何让音频指令对齐评测更灵敏可解释](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1249-01e51d4f04/)（6.8 分）、[误导文本下音频大模型偏听文本与门控校准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1489-55c97924aa/)（6.8 分）、[自然语言作接口与原型池化缓解多语对话情感识别的稀有类崩塌](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1611-984679cd3a/)（6.8 分 💻）
- **⚡ 速览参考（7.0 分以下）**（续）：[ChildVox 从心肺音到学龄对话的儿童声音统一基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1756-b6a3d376eb/)（6.8 分）、[语音识别幻觉的解剖：终端编码器阶段如何成为接地边界](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1771-f4c913ad14/)（6.8 分）、[情感表达攻击下的语音伪造检测：AffectDF 基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1806-980b4239bc/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[长音视频先速览再放大：按需取证的工具调用推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2157-7ebd22ca54/)（6.8 分）、[ParsVoice 大规模多说话人波斯语合成语料与自动构建流程](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2458-7fe9f52290/)（6.8 分）、[损伤感知双曲校正如何让缺失模态情感分析更鲁棒](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2492-0c9174165e/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[听声辨人：多人对话中说话人归属推理的分层诊断与反事实训练](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2503-de257a65a8/)（6.8 分）、[TEMPO 以统一解码器学习语音与音乐的时间戳](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-694-53dedcf96d/)（6.8 分）、[原生音视频联合理解的真实对话基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-767-5a3487f8eb/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[解耦轮次与语义的全双工对话磁带学习](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-995-73aa913d65/)（6.8 分）、[脑翻译：多任务序列到序列模型解码皮层尝试发声](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2062-ff1a28e264/)（6.8 分）、[多轮多音频基准揭示音频语言模型音质退化感知短板](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2196-d5e01f12e2/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[说话人标签在文本残差韵律预测中的归因审计](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2212-b7c6ef96cf/)（6.8 分）、[感知不清与理解不明 原因感知的语音错误诊断与交互澄清](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2332-1102953346/)（6.8 分）、[语音转写噪声下自我中心空间指代的朝向解析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-30-ecb4e00004/)（6.8 分 💻 🤗）
- **⚡ 速览参考（7.0 分以下）**（续）：[社区采集的 11 国方言库如何支撑更公平的阿拉伯语识别评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1032-95d69c741f/)（6.7 分）、[边听边说：全双工口语对话的分层本体与实证审计](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1126-995eb85035/)（6.7 分）、[跨轮保留上下文如何降低流式语音识别在轮次起点的错误](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1703-b9dcd97429/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[听想说框架如何用语义触发与双角色编排降低语音等待](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1712-fb8bb63ca6/)（6.7 分）、[从语音信号直接估计惊奇值](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2397-a906b919fa/)（6.7 分）、[让大模型直接说人话：面向语音合成的友好文本偏好对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-248-02e927210d/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[解码器自注意力如何支撑长语音流式翻译的读写决策](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-323-a1815706ac/)（6.7 分）、[韩语语音基准的超翻译构建与英韩能力差距实测](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1878-7dd8c0458e/)（6.7 分）、[跨越异构标签的多语言语音情感表示解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2174-9bb7f30289/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[三语口语对话核查如何连接轮次标签证据与配对音频](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2269-e56c79726d/)（6.7 分）、[原生双流扩散做零样本语音合成：对应学习与声学细化的分工](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-240-304eb9e9b0/)（6.7 分）、[声调与字面背离时大音频语言模型的语义偏向与合成微调](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-35-ef796ed229/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[演唱音频如何经由 0243 中间序列生成粤语歌词](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-695-315448edba/)（6.7 分）、[VIBE 用跨层连接与分级奖励实现可控视频配乐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-877-89122a781d/)（6.7 分）、[先诊断再修正的闭环语音合成如何修复局部韵律缺陷](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1229-f6d116a149/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[口语自我修正下的条件更新诊断与 PACER 强化](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1313-fcf9288223/)（6.6 分）、[统一大语音语言模型如何同时完成分段决策与翻译](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1859-9de49e0cd8/)（6.6 分）、[四维密室逃脱如何检验大模型的时间意识与跨模态主动感知](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2232-235fb95183/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[病历约束合成如何支撑牙科语音书记员](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2248-b2b6836759/)（6.6 分）、[文本直驱表情的零延迟具身对话](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-267-6590e8ca24/)（6.6 分）、[复用识别编码器状态做查询条件主题定位](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2701-3ff78d3977/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[编码探针如何重构语言模型表示并比较特征贡献](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-654-98ca4853cc/)（6.6 分）、[用户生成文本的音素转换：基准、分类与组合式建模](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1020-797cdf31f6/)（6.6 分）、[文本为锚的非对称多模态意图识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2095-b3b38f8d41/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[跨块翻转的双向 Mamba 如何兼顾多档延迟与训练效率](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-330-1cae41378e/)（6.6 分）、[拉格与塔拉约束下语言模型的南亚音乐理解与生成评测](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-626-132a47aad0/)（6.6 分）、[证据边界约束下的异质语音心理健康筛查：EviBound 框架解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-686-4d82124d41/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[对抗攻击下音频伪造检测推理偏移的诊断与利用](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-739-61a165f26e/)（6.6 分）、[自然语言指令引导的三维空间音频一次编辑](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-962-1fa547c1a9/)（6.6 分）、[门控对比解码：利用局部候选几何实现稳健的视听语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1035-04e945c76d/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[博利语与蒙达里语保存导向语音识别基准与诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1707-9451e61a60/)（6.5 分）、[韵律如何预测句法结构：基于互信息的大规模实证](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1761-8ca511de8e/)（6.5 分）、[东南亚文化瞬间：命名、识别与定位的三阶段诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1913-fecd68961d/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[先推理后分割：隐式指代音频视觉分割任务与方法](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-238-d7911f170b/)（6.5 分）、[人类轮替偏好如何让全双工对话学会分场合接话](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2618-6df1da2002/)（6.5 分）、[实时全模态助手在连续音视频流中的交互评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-490-813790a657/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[物理约束与航点标题如何实现可控空间音频生成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-784-df7e6b1590/)（6.5 分）、[邻近标识可听相似性与多邻交叉熵对语音合成的改进](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1120-d73b394e12/)（6.5 分）、[动态声源运动推理：思考模式与查询条件分离如何协同提升空间音频问答](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-132-1343ddc575/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[GlobeAudio 以自然音频与母语复合问题评测大型音频语言模型](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1547-a0ce908fbb/)（6.5 分）、[脉冲稀疏性能否带来跨语言命令识别迁移增益](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1760-8d7bc9d8e4/)（6.5 分）、[声音去哪了：音频语言模型声学信息丢失的阶段定位](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-183-3f5016d3e5/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[音节先验能否成为德语语音识别的竞争性输出单元](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2033-959028dc16/)（6.5 分）、[全能模型能想象下一刻吗：下一场景预测的诊断基准解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2199-55a5689040/)（6.5 分）、[主动取证的多智能体跨视频推理与脚本模拟强化学习](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2294-9d4e773e6e/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[多轮持续交互为何比扩展模态更难](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2467-c11af76ebd/)（6.5 分）、[语音摘要标记如何让大语音语言模型听懂十分钟长音频](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-250-db3ca5c1f3/)（6.5 分）、[编码器树如何一次译出多语：共享表示与并行解码的得失](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-434-fc05e160d6/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[统一检测跨模态理解与生成的声明级幻觉](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-644-970615f5c9/)（6.5 分）、[第一视角主动语音协助何时说与说什么](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1277-a864e7cf06/)（6.4 分）、[人物画像与场景约束如何支撑中东多轮语音评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2700-9b2d508092/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[日语拍与声调辨别：大规模 ABX 数据集如何揭示自监督模型的非对称能力](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1072-78d128b942/)（6.4 分）、[翻译中韵律是否丢失：跨语言细粒度韵律相似性分析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1253-47cf8dfedb/)（6.4 分）、[噪声声调学习中抽象恢复与例外记忆的动态](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1693-2de8a57b67/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[任务相关音频词元筛选增强文本大模型的轻量多模态分类方法](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-21-37a69a3135/)（6.4 分）、[听幻灯片补语音：面向长缺失的多模态语音修复](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2130-5f91636578/)（6.4 分）、[语言指令如何调控多模态证据依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2440-e95ff3d1c0/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[用一段参考语音克隆歌声：S2M\-Inject 的跨域音乐生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-296-5194f7e4ef/)（6.4 分）、[口音距美式英语越远音频语言模型表达分越低](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1612-0960c82212/)（6.3 分）、[临床访谈语音与文本如何支撑抑郁的跨语料检测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2663-dc3642374d/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[证据锚定的视频面试智能体如何实现可复核的按条目评分](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-697-de499e3f68/)（6.3 分）、[层级共享私有专家联盟缓解多模态语义粒度失配](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1014-309b9ca1ff/)（6.3 分）、[多模态大模型能否复现心理治疗人际技能的专家评分](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1483-2766fad87f/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[时珍模型如何用大规模中医数据统一视觉声音脉搏与气味感知](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2037-de95bc225c/)（6.3 分）、[患者打断下临床对话安全的文本评测：四单元揭示必需内容丢失](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2456-44b1061a71/)（6.3 分）、[语义不确定性变化如何揭示对话轮次中的可回应位置](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-441-391f34f9bd/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[副语言扰动下语音检索的稳健性权衡解读](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2581-ca5a8325af/)（6.2 分）、[颤抖的声音未必是回避：财报问答中文字与声音回避检测的双通道基准](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1056-7273844de0/)（6.2 分）、[背景声让有害语音变良性时大音频语言模型为何仍误拒绝](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1107-5b213bfffc/)（6.1 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[以声学证据为依据的音频推理综述：从文本作答到实时语音交互](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-349-6a3187eb94/)（6.1 分）、[检索越强鲁棒性越弱：多跳检索如何放大上游语音识别误差](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-425-b4c9f9ef3e/)（6 分）、[母语距离如何分隔英语语音识别的误差与隐表示](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2366-836009ef3b/)（6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[混语趋同跨语言稳定性与分类器依据的人类参照检验](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-798-2307b8f2f2/)（6 分）

### 🌟 会议精选焦点

> 🥇 **[可修复仲裁逆转：同音频反事实揭示的音频文本冲突修复](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1088-9e71a6427f/)** · 总分 **7.9**/10（前25% · 方法研究 · [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)）
>
> 突出维度：实验充分 8.6/10 · 可复现 8.5/10 · 技术严谨 8.4/10

### 🏷️ 热门方向

| 方向（仅主任务） | 数量 | 分布 |
|---|---:|---|
| [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 24 篇 | ███████████████ |
| [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | 17 篇 | ███████████████ |
| [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 12 篇 | ████████████ |
| [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | 12 篇 | ████████████ |
| [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | 11 篇 | ███████████ |
| [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | 11 篇 | ███████████ |
| [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | 8 篇 | ████████ |
| [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 7 篇 | ███████ |
| [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | 7 篇 | ███████ |
| [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | 7 篇 | ███████ |
| [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) | 5 篇 | █████ |
| [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | 5 篇 | █████ |
| [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | 5 篇 | █████ |
| [#语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation) | 5 篇 | █████ |
| [#统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval) | 4 篇 | ████ |
| [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | 4 篇 | ████ |
| [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | 4 篇 | ████ |
| [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | 3 篇 | ███ |
| [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening) | 3 篇 | ███ |
| [#空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation) | 3 篇 | ███ |
| [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) | 3 篇 | ███ |
| [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) | 3 篇 | ███ |
| [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) | 3 篇 | ███ |
| [#字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme) | 3 篇 | ███ |
| [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) | 2 篇 | ██ |
| [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | 2 篇 | ██ |
| [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | 2 篇 | ██ |
| [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | 2 篇 | ██ |
| [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | 2 篇 | ██ |
| [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) | 2 篇 | ██ |
| [#语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization) | 2 篇 | ██ |
| [#语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality) | 2 篇 | ██ |
| [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) | 1 篇 | █ |
| [#带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension) | 1 篇 | █ |
| [#多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr) | 1 篇 | █ |
| [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) | 1 篇 | █ |
| [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) | 1 篇 | █ |
| [#关键词检测](/audio-research-portal/papers/?concept=task.keyword-detection) | 1 篇 | █ |
| [#互动亲和度估计](/audio-research-portal/papers/?concept=task.rapport-estimation) | 1 篇 | █ |
| [#口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot) | 1 篇 | █ |
| [#朗读友好文本生成](/audio-research-portal/papers/?concept=task.tts-friendly-text-generation) | 1 篇 | █ |
| [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) | 1 篇 | █ |
| [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | 1 篇 | █ |
| [#视听导航](/audio-research-portal/papers/?concept=task.audio-visual-navigation) | 1 篇 | █ |
| [#文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval) | 1 篇 | █ |
| [#文本会话情绪识别](/audio-research-portal/papers/?concept=task.conversational-text-emotion-recognition) | 1 篇 | █ |
| [#言语神经解码](/audio-research-portal/papers/?concept=task.neural-speech-decoding) | 1 篇 | █ |
| [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | 1 篇 | █ |
| [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) | 1 篇 | █ |
| [#音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting) | 1 篇 | █ |
| [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) | 1 篇 | █ |
| [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) | 1 篇 | █ |
| [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | 1 篇 | █ |
| [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | 1 篇 | █ |
| [#语音编辑](/audio-research-portal/papers/?concept=task.speech-editing) | 1 篇 | █ |
| [#语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning) | 1 篇 | █ |
| [#语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning) | 1 篇 | █ |
| [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | 1 篇 | █ |
| [#语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing) | 1 篇 | █ |
| [#韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control) | 1 篇 | █ |

### 🏷️ 多级标签统计

每个层级都统计本期论文数：`直接` 是成员页面直接标记该标签的篇数，`含子树` 是该标签及其全部下级标签的去重论文数（registry 共 9 个分面，本期只列出有论文的分面）。各级链接进入论文库，按该概念及其下级筛选全站论文；这里的计数仅统计本期。

#### 研究任务

- [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) — 直接 10 篇 · 含子树 47 篇
  - [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) — 直接 14 篇 · 含子树 14 篇
  - [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) — 直接 13 篇 · 含子树 13 篇
  - [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) — 直接 8 篇 · 含子树 8 篇
  - [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) — 直接 3 篇 · 含子树 3 篇
- [#语音识别](/audio-research-portal/papers/?concept=task.asr) — 直接 31 篇 · 含子树 37 篇
  - [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) — 直接 3 篇 · 含子树 4 篇
    - [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) — 直接 1 篇 · 含子树 1 篇
  - [#多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr) — 直接 2 篇 · 含子树 2 篇
- [#语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) — 直接 0 篇 · 含子树 28 篇
  - [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) — 直接 22 篇 · 含子树 22 篇
  - [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) — 直接 7 篇 · 含子树 7 篇
  - [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) — 直接 6 篇 · 含子树 6 篇
  - [#语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning) — 直接 1 篇 · 含子树 1 篇
- [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) — 直接 5 篇 · 含子树 21 篇
  - [#文本到语音](/audio-research-portal/papers/?concept=task.tts) — 直接 14 篇 · 含子树 14 篇
  - [#韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control) — 直接 6 篇 · 含子树 6 篇
- [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) — 直接 14 篇 · 含子树 19 篇
  - [#语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization) — 直接 3 篇 · 含子树 3 篇
  - [#口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot) — 直接 2 篇 · 含子树 2 篇
- [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) — 直接 8 篇 · 含子树 17 篇
  - [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) — 直接 8 篇 · 含子树 8 篇
  - [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) — 直接 1 篇 · 含子树 1 篇
- [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) — 直接 11 篇 · 含子树 16 篇
  - [#语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation) — 直接 5 篇 · 含子树 5 篇
- [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) — 直接 9 篇 · 含子树 10 篇
  - [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) — 直接 1 篇 · 含子树 1 篇
- [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) — 直接 3 篇 · 含子树 9 篇
  - [#空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation) — 直接 3 篇 · 含子树 3 篇
  - [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) — 直接 2 篇 · 含子树 2 篇
  - [#文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio) — 直接 2 篇 · 含子树 2 篇
- [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) — 直接 6 篇 · 含子树 6 篇
- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) — 直接 3 篇 · 含子树 5 篇
  - [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) — 直接 1 篇 · 含子树 1 篇
  - [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) — 直接 1 篇 · 含子树 1 篇
- [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) — 直接 4 篇 · 含子树 4 篇
- [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) — 直接 4 篇 · 含子树 4 篇
- [#统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval) — 直接 4 篇 · 含子树 4 篇
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) — 直接 4 篇 · 含子树 4 篇
- [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding) — 直接 0 篇 · 含子树 4 篇
  - [#语音编码](/audio-research-portal/papers/?concept=task.speech-coding) — 直接 0 篇 · 含子树 4 篇
    - [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) — 直接 4 篇 · 含子树 4 篇
- [#音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) — 直接 0 篇 · 含子树 4 篇
  - [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) — 直接 2 篇 · 含子树 2 篇
  - [#语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing) — 直接 2 篇 · 含子树 2 篇
- [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening) — 直接 3 篇 · 含子树 3 篇
- [#说话人分离标注](/audio-research-portal/papers/?concept=task.diarization) — 直接 3 篇 · 含子树 3 篇
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) — 直接 3 篇 · 含子树 3 篇
- [#语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning) — 直接 3 篇 · 含子树 3 篇
- [#字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme) — 直接 3 篇 · 含子树 3 篇
- [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) — 直接 2 篇 · 含子树 3 篇
  - [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) — 直接 1 篇 · 含子树 1 篇
- [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) — 直接 2 篇 · 含子树 2 篇
- [#语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality) — 直接 2 篇 · 含子树 2 篇
- [#文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval) — 直接 0 篇 · 含子树 2 篇
  - [#文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval) — 直接 2 篇 · 含子树 2 篇
- [#音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) — 直接 0 篇 · 含子树 2 篇
  - [#音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting) — 直接 1 篇 · 含子树 1 篇
  - [#音频超分辨](/audio-research-portal/papers/?concept=task.audio-super-resolution) — 直接 0 篇 · 含子树 1 篇
    - [#带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension) — 直接 1 篇 · 含子树 1 篇
- [#关键词检测](/audio-research-portal/papers/?concept=task.keyword-detection) — 直接 1 篇 · 含子树 1 篇
- [#互动亲和度估计](/audio-research-portal/papers/?concept=task.rapport-estimation) — 直接 1 篇 · 含子树 1 篇
- [#朗读友好文本生成](/audio-research-portal/papers/?concept=task.tts-friendly-text-generation) — 直接 1 篇 · 含子树 1 篇
- [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) — 直接 1 篇 · 含子树 1 篇
- [#声源定位](/audio-research-portal/papers/?concept=task.localization) — 直接 1 篇 · 含子树 1 篇
- [#文本会话情绪识别](/audio-research-portal/papers/?concept=task.conversational-text-emotion-recognition) — 直接 1 篇 · 含子树 1 篇
- [#言语神经解码](/audio-research-portal/papers/?concept=task.neural-speech-decoding) — 直接 1 篇 · 含子树 1 篇
- [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) — 直接 1 篇 · 含子树 1 篇
- [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) — 直接 1 篇 · 含子树 1 篇
- [#语音编辑](/audio-research-portal/papers/?concept=task.speech-editing) — 直接 1 篇 · 含子树 1 篇
- [#语音配音](/audio-research-portal/papers/?concept=task.dubbing) — 直接 1 篇 · 含子树 1 篇
- [#语音识别错误估计](/audio-research-portal/papers/?concept=task.asr-error-estimation) — 直接 1 篇 · 含子树 1 篇
- [#声引导导航](/audio-research-portal/papers/?concept=task.audio-navigation) — 直接 0 篇 · 含子树 1 篇
  - [#视听导航](/audio-research-portal/papers/?concept=task.audio-visual-navigation) — 直接 1 篇 · 含子树 1 篇
- [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) — 直接 0 篇 · 含子树 1 篇
  - [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) — 直接 1 篇 · 含子树 1 篇

#### 研究方法

- [#评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) — 直接 15 篇 · 含子树 50 篇
  - [#基准设计](/audio-research-portal/papers/?concept=method.benchmark-design) — 直接 35 篇 · 含子树 35 篇
- [#多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning) — 直接 29 篇 · 含子树 29 篇
- [#参数高效微调](/audio-research-portal/papers/?concept=method.peft) — 直接 7 篇 · 含子树 23 篇
  - [#LoRA](/audio-research-portal/papers/?concept=method.lora) — 直接 13 篇 · 含子树 13 篇
  - [#Adapter](/audio-research-portal/papers/?concept=method.adapter) — 直接 3 篇 · 含子树 3 篇
- [#强化学习](/audio-research-portal/papers/?concept=method.reinforcement) — 直接 6 篇 · 含子树 21 篇
  - [#可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl) — 直接 15 篇 · 含子树 15 篇
- [#生成模型](/audio-research-portal/papers/?concept=method.generative) — 直接 0 篇 · 含子树 20 篇
  - [#流匹配](/audio-research-portal/papers/?concept=method.flow-matching) — 直接 9 篇 · 含子树 9 篇
  - [#变分自编码器](/audio-research-portal/papers/?concept=method.vae) — 直接 4 篇 · 含子树 4 篇
  - [#扩散模型](/audio-research-portal/papers/?concept=method.diffusion) — 直接 4 篇 · 含子树 4 篇
  - [#神经声码器](/audio-research-portal/papers/?concept=method.neural-vocoder) — 直接 1 篇 · 含子树 1 篇
  - [#生成对抗网络](/audio-research-portal/papers/?concept=method.gan) — 直接 1 篇 · 含子树 1 篇
  - [#掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling) — 直接 1 篇 · 含子树 1 篇
  - [#自回归模型](/audio-research-portal/papers/?concept=method.autoregressive) — 直接 1 篇 · 含子树 1 篇
- [#数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation) — 直接 15 篇 · 含子树 15 篇
- [#表示探测](/audio-research-portal/papers/?concept=method.representation-probing) — 直接 13 篇 · 含子树 15 篇
  - [#中间层词表透镜](/audio-research-portal/papers/?concept=method.logit-lens) — 直接 2 篇 · 含子树 2 篇
- [#人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) — 直接 8 篇 · 含子树 13 篇
  - [#主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation) — 直接 5 篇 · 含子树 5 篇
- [#注意力机制](/audio-research-portal/papers/?concept=method.attention) — 直接 11 篇 · 含子树 11 篇
- [#知识蒸馏](/audio-research-portal/papers/?concept=method.distillation) — 直接 10 篇 · 含子树 10 篇
- [#SFT](/audio-research-portal/papers/?concept=method.sft) — 直接 10 篇 · 含子树 10 篇
- [#模型融合](/audio-research-portal/papers/?concept=method.model-combination) — 直接 7 篇 · 含子树 10 篇
  - [#模型集成](/audio-research-portal/papers/?concept=method.model-ensemble) — 直接 3 篇 · 含子树 3 篇
- [#统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis) — 直接 8 篇 · 含子树 8 篇
- [#检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented) — 直接 7 篇 · 含子树 7 篇
- [#工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation) — 直接 6 篇 · 含子树 6 篇
- [#向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) — 直接 3 篇 · 含子树 6 篇
  - [#神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec) — 直接 3 篇 · 含子树 3 篇
- [#激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention) — 直接 5 篇 · 含子树 5 篇
- [#偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization) — 直接 5 篇 · 含子树 5 篇
- [#混合专家模型](/audio-research-portal/papers/?concept=method.moe) — 直接 4 篇 · 含子树 4 篇
- [#信号处理](/audio-research-portal/papers/?concept=method.signal-processing) — 直接 4 篇 · 含子树 4 篇
- [#Transformer](/audio-research-portal/papers/?concept=method.transformer) — 直接 4 篇 · 含子树 4 篇
- [#迁移学习](/audio-research-portal/papers/?concept=method.transfer) — 直接 2 篇 · 含子树 4 篇
  - [#领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) — 直接 1 篇 · 含子树 2 篇
    - [#测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation) — 直接 1 篇 · 含子树 1 篇
- [#模型压缩](/audio-research-portal/papers/?concept=method.compression) — 直接 1 篇 · 含子树 4 篇
  - [#动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation) — 直接 1 篇 · 含子树 1 篇
  - [#模型剪枝](/audio-research-portal/papers/?concept=method.pruning) — 直接 1 篇 · 含子树 1 篇
  - [#模型量化](/audio-research-portal/papers/?concept=method.quantization) — 直接 1 篇 · 含子树 1 篇
- [#不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation) — 直接 3 篇 · 含子树 3 篇
- [#对比学习](/audio-research-portal/papers/?concept=method.contrastive) — 直接 3 篇 · 含子树 3 篇
- [#规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based) — 直接 3 篇 · 含子树 3 篇
- [#指令微调](/audio-research-portal/papers/?concept=method.instruction-tuning) — 直接 3 篇 · 含子树 3 篇
- [#文献综述方法](/audio-research-portal/papers/?concept=method.literature-review) — 直接 2 篇 · 含子树 3 篇
  - [#系统综述](/audio-research-portal/papers/?concept=method.systematic-review) — 直接 1 篇 · 含子树 1 篇
- [#测试时计算扩展](/audio-research-portal/papers/?concept=method.test-time-scaling) — 直接 2 篇 · 含子树 2 篇
- [#持续学习](/audio-research-portal/papers/?concept=method.continual) — 直接 2 篇 · 含子树 2 篇
- [#端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning) — 直接 2 篇 · 含子树 2 篇
- [#多任务学习](/audio-research-portal/papers/?concept=method.multitask) — 直接 2 篇 · 含子树 2 篇
- [#课程学习](/audio-research-portal/papers/?concept=method.curriculum) — 直接 2 篇 · 含子树 2 篇
- [#数据增强](/audio-research-portal/papers/?concept=method.augmentation) — 直接 2 篇 · 含子树 2 篇
- [#状态空间模型](/audio-research-portal/papers/?concept=method.state-space) — 直接 2 篇 · 含子树 2 篇
- [#自监督学习](/audio-research-portal/papers/?concept=method.self-supervised) — 直接 2 篇 · 含子树 2 篇
- [#对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack) — 直接 1 篇 · 含子树 1 篇
- [#聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering) — 直接 1 篇 · 含子树 1 篇
- [#脉冲神经网络](/audio-research-portal/papers/?concept=method.spiking-neural-network) — 直接 1 篇 · 含子树 1 篇
- [#图神经网络](/audio-research-portal/papers/?concept=method.gnn) — 直接 1 篇 · 含子树 1 篇
- [#正则化](/audio-research-portal/papers/?concept=method.regularization) — 直接 1 篇 · 含子树 1 篇
- [#CNN](/audio-research-portal/papers/?concept=method.cnn) — 直接 1 篇 · 含子树 1 篇
- [#CTC](/audio-research-portal/papers/?concept=method.ctc) — 直接 1 篇 · 含子树 1 篇

#### 研究条件

- [#多语言](/audio-research-portal/papers/?concept=setting.multilingual) — 直接 10 篇 · 含子树 12 篇
  - [#代码转换](/audio-research-portal/papers/?concept=setting.code-switching) — 直接 2 篇 · 含子树 2 篇
- [#流式处理](/audio-research-portal/papers/?concept=setting.streaming) — 直接 9 篇 · 含子树 9 篇
- [#低资源](/audio-research-portal/papers/?concept=setting.low-resource) — 直接 7 篇 · 含子树 7 篇
- [#口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect) — 直接 4 篇 · 含子树 4 篇
- [#零样本](/audio-research-portal/papers/?concept=setting.zero-shot) — 直接 3 篇 · 含子树 3 篇
- [#实时处理](/audio-research-portal/papers/?concept=setting.real-time) — 直接 2 篇 · 含子树 2 篇
- [#长音频处理](/audio-research-portal/papers/?concept=setting.long-audio) — 直接 2 篇 · 含子树 2 篇
- [#跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual) — 直接 1 篇 · 含子树 1 篇
- [#少样本](/audio-research-portal/papers/?concept=setting.few-shot) — 直接 1 篇 · 含子树 1 篇

#### 信号

- [#语音](/audio-research-portal/papers/?concept=signal.speech) — 直接 45 篇 · 含子树 45 篇
- [#音视频](/audio-research-portal/papers/?concept=signal.audiovisual) — 直接 5 篇 · 含子树 5 篇
- [#环境声](/audio-research-portal/papers/?concept=signal.environmental) — 直接 1 篇 · 含子树 1 篇
- [#脑信号](/audio-research-portal/papers/?concept=signal.neural) — 直接 1 篇 · 含子树 1 篇
- [#音乐](/audio-research-portal/papers/?concept=signal.music) — 直接 1 篇 · 含子树 1 篇

#### 应用

- [#医疗音频](/audio-research-portal/papers/?concept=application.medical) — 直接 2 篇 · 含子树 2 篇
- [#教育](/audio-research-portal/papers/?concept=application.education) — 直接 1 篇 · 含子树 1 篇

#### 研究重点

- [#可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability) — 直接 6 篇 · 含子树 6 篇
- [#鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness) — 直接 4 篇 · 含子树 5 篇
  - [#对抗鲁棒性](/audio-research-portal/papers/?concept=research_focus.adversarial-robustness) — 直接 1 篇 · 含子树 1 篇
- [#公平性](/audio-research-portal/papers/?concept=research_focus.fairness) — 直接 4 篇 · 含子树 4 篇
- [#幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness) — 直接 4 篇 · 含子树 4 篇
- [#模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) — 直接 4 篇 · 含子树 4 篇
- [#高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency) — 直接 3 篇 · 含子树 3 篇

#### 研究产物

- [#基准测试](/audio-research-portal/papers/?concept=artifact.benchmark) — 直接 63 篇 · 含子树 63 篇
- [#数据集](/audio-research-portal/papers/?concept=artifact.dataset) — 直接 45 篇 · 含子树 45 篇
- [#模型权重](/audio-research-portal/papers/?concept=artifact.model-weights) — 直接 1 篇 · 含子树 1 篇
- [#软件工具](/audio-research-portal/papers/?concept=artifact.software) — 直接 0 篇 · 含子树 1 篇
  - [#开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool) — 直接 1 篇 · 含子树 1 篇

#### 科学主题

- [#韵律](/audio-research-portal/papers/?concept=scientific_topic.prosody) — 直接 2 篇 · 含子树 2 篇
- [#空间音频](/audio-research-portal/papers/?concept=scientific_topic.spatial-audio) — 直接 1 篇 · 含子树 1 篇
- [#听觉努力与认知负荷](/audio-research-portal/papers/?concept=scientific_topic.listening-effort) — 直接 1 篇 · 含子树 1 篇

#### 模型家族

- [#语音大模型](/audio-research-portal/papers/?concept=model_family.speech) — 直接 5 篇 · 含子树 5 篇
- [#大语言模型](/audio-research-portal/papers/?concept=model_family.llm) — 直接 4 篇 · 含子树 4 篇
- [#音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language) — 直接 4 篇 · 含子树 4 篇

## 📊 论文评分排行榜

| 排名 | 论文 | 中文导览 | 总分 | 分档 | 文档类型 | 主任务 | 资源 |
|---|---|---|---:|---|---|---|---|
| 🥇 | [Beyond Text Following: Repairable Arbitration Reversals in Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1088-9e71a6427f/) | [可修复仲裁逆转：同音频反事实揭示的音频文本冲突修复](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1088-9e71a6427f/) | 7.9 | 前25% | 方法研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 🥈 | [Phoneme\- and Word\-Level Metrics Using Self\-Supervised Speech Representations for Forced Alignment Evaluation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-279-bc0c52ae1f/) | [无人工时间戳时如何用语音表示评价强制对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-279-bc0c52ae1f/) | 7.9 | 前25% | 方法研究 | [#强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment) | 💻 |
| 🥉 | [Diffusion Large Language Models for Visual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1826-78c53765b1/) | [扩散大语言模型如何实现先易后难的唇读解码](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1826-78c53765b1/) | 7.8 | 前25% | 方法研究 | [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) | 💻 |
| 4 | [OmniHalluc\-L: Counterfactual Benchmarking and Modality\-Perturbation Calibration for Long\-Form Omni Hallucination](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-882-2029463a79/) | [长视频真实证据错误绑定的严格成对评测与音频扰动校准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-882-2029463a79/) | 7.8 | 前25% | 数据集与基准 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | 💻 |
| 5 | [Unsupervised Speech Recognition at the Syllable Level](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-90-f8e7ab20aa/) | [音节级无监督语音识别：SylCipher 如何在无发音词典下破解密文](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-90-f8e7ab20aa/) | 7.8 | 前25% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 💻 |
| 6 | [SpeechJBB: Probing Safety Alignment and Comprehension in Large Audio Language Models under Code\-Switched Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-449-086e4556e3/) | [混杂语音如何绕过大音频语言模型的安全对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-449-086e4556e3/) | 7.7 | 前25% | 数据集与基准 | [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) | 💻 🤗 |
| 7 | [AU\-Harness: An Open\-Source Toolkit for Efficient and Unified Evaluation of AudioLLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1338-a2a1cfc717/) | [统一高效的音频大模型评测：AU\-Harness 的调度、配置与多轮分析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1338-a2a1cfc717/) | 7.6 | 前25% | 系统技术报告 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 8 | [SubT: Subspace Tuning for Few\-shot Generalization of Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1675-433a90b563/) | [子空间微调如何守住零样本参照以改善少样本泛化](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1675-433a90b563/) | 7.6 | 前25% | 方法研究 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | 💻 |
| 9 | [MVEB: Massive Video Embedding Benchmark](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2327-9405aa9556/) | [视频嵌入基准如何统一多任务评测并揭示音频与规模效应](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2327-9405aa9556/) | 7.6 | 前25% | 数据集与基准 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 10 | [MosaicAudio: Multi\-Teacher On\-Policy Distillation for Controllable Video\-to\-Audio Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1013-e35f395676/) | [马赛克音频：多教师在轨蒸馏实现可控视频配音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1013-e35f395676/) | 7.5 | 前25% | 方法研究 | [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | - |
| 11 | [SPRI: SVD\-Partitioned Residual Initialization for Data\-Constrained MoE Upcycling in Speech\-to\-Text Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2047-3909d25113/) | [谱残差初始化在数据受限语音翻译中实现混合专家升级](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2047-3909d25113/) | 7.5 | 前25% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | 💻 |
| 12 | [Emotion Understanding in Streaming Video with Trajectory\-Aware Reliability](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-554-ad24221153/) | [流式视频情绪理解中轨迹感知可靠性的路由决策](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-554-ad24221153/) | 7.5 | 前25% | 方法研究 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | 💻 |
| 13 | [LoSATok: Low\-Dimensional Semantic\-Acoustic Tokenizer for Cross\-Domain Audio Understanding and Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-997-1c87461db6/) | [低维语义声学编码器如何兼顾理解与生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-997-1c87461db6/) | 7.5 | 前25% | 方法研究 | [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | - |
| 14 | [SEA\-SpeechBench: A Large\-Scale Multitask Benchmark for Speech Understanding Across Southeast Asia](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1934-903134f844/) | [东南亚多任务语音理解评测的规模任务与差距](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1934-903134f844/) | 7.4 | 前50% | 数据集与基准 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 15 | [BiMTokenizer: Preserving Semantic\-Acoustic Balance in Low\-Bitrate Speech Tokenization via Bidirectional State\-Space Modeling](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-406-1c6d7febf4/) | [双向状态空间与固定晶格如何守住低码率语义声学平衡](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-406-1c6d7febf4/) | 7.4 | 前50% | 方法研究 | [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) | 💻 🤗 |
| 16 | [OmniRetriever: Any\-to\-Any Audio\-Video\-Text Retrieval via Fusion\-as\-Teacher Distillation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-541-962ebf229b/) | [把闲置的联合嵌入变成教师信号的任意方向音频视频文本检索](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-541-962ebf229b/) | 7.4 | 前50% | 方法研究 | [#统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval) | - |
| 17 | [SynAV: Integrated Grounding and Captioning for Fine\-grained Omni Video Understanding via Balanced Audio\-Visual Synergy](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-581-d5d84dc073/) | [均衡音视频协同实现精细定位与描述的 SynAV 解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-581-d5d84dc073/) | 7.4 | 前50% | 方法研究 | [#文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval) | - |
| 18 | [WnW: Waxing\-and\-Waning KV Cache for Long\-Form Speech LLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1076-f430fc254b/) | [涨落缓存让长语音大模型在两成显存下保持可用转写](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1076-f430fc254b/) | 7.3 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 19 | [RASST: Retrieval\-Augmented Simultaneous Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1680-619c507503/) | [检索增强如何让流式语音翻译用准术语](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1680-619c507503/) | 7.3 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | - |
| 20 | [Who Wins the Conflict? Mechanistic Interpretability of Text Bias in Audio LLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2099-98961dfb1b/) | [谁在冲突中获胜：音频大模型文本偏置的机理剖析与回贴缓解](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2099-98961dfb1b/) | 7.3 | 前50% | 方法研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 21 | [ParaBridge: Bridging Paralinguistic Perception and Dialogue Behavior in Speech Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-235-29efbb36b9/) | [旁语言感知到对话行为：ParaBridge 的同策略自蒸馏桥接](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-235-29efbb36b9/) | 7.3 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | 💻 |
| 22 | [FuzhouBench: A Benchmark for Eastern Min Chinese with Tone Sandhi Annotations](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-618-56ef4ee7aa/) | [福州话首个公开基准：注音、变调与释义检索](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-618-56ef4ee7aa/) | 7.3 | 前50% | 数据集与基准 | [#字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme) | 💻 🤗 |
| 23 | [RelayS2S: Dual\-Path Speculative Generation for Real\-Time Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1201-824625465c/) | [接力式双路径推测生成实现低延迟高质量实时对话](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1201-824625465c/) | 7.3 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | 💻 |
| 24 | [LEAF: Growing Trees Without Branching for Speech\-Aware Large Language Model Post\-Training](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1327-b25da86f76/) | [回溯前缀树如何实现语音大模型的细粒度信用分配](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1327-b25da86f76/) | 7.3 | 前50% | 方法研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 25 | [Long Listening Thoughts: Eliciting Open Auditory Reasoning with Deliberative Perception and Cognitive Refinement](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1769-f1d688d2ee/) | [长时聆听思考：以审慎感知与认知修正提升音频推理](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1769-f1d688d2ee/) | 7.3 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | 🔊 |
| 26 | [EVA\-Bench: A New End\-to\-end Framework for Evaluating Voice Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2182-2e14b57087/) | [语音助手端到端评测如何兼顾仿真保真与准确体验](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2182-2e14b57087/) | 7.3 | 前50% | 数据集与基准 | [#语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning) | - |
| 27 | [SimulS2ST\-Omni: Data\-Efficient Streaming Speech\-to\-Speech Translation via Explicit Trajectory Supervision](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1135-7a9097bc36/) | [联合轨迹监督如何让流式语音翻译摆脱大数据依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1135-7a9097bc36/) | 7.2 | 前50% | 方法研究 | [#语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation) | - |
| 28 | [HoliTok: A Continuous Holistic Tokenization with Robust Dual Capabilities of Speech Generation and Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1308-3461aadb43/) | [HoliTok 以渐进变分隐空间统一语音重建合成与识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1308-3461aadb43/) | 7.2 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 💻 |
| 29 | [Phrase\-Localized Language\-Contrastive Guidance: Training\-Free Localized Accent Control for Code\-Switching Text\-to\-Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1325-9521c460c1/) | [短语级对比引导如何恢复语码切换中的本族口音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1325-9521c460c1/) | 7.2 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 30 | [AnyCap: Omni\-Modal Captioning with Instruction Alignment](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1355-ee0ad46425/) | [指令对齐的全模态描述：修订精修统一图像视频与音频](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1355-ee0ad46425/) | 7.2 | 前50% | 方法研究 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | - |
| 31 | [Speak for Me: Giving LLMs the Situational Awareness to Participate in a Meeting](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1377-56d33adbd9/) | [会议委托中何时发言：显式状态终结沉默式缺席](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1377-56d33adbd9/) | 7.2 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 32 | [AVSCap: Orchestrating Audio\-Visual Synergy for Omni\-modal Video Captioning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1433-fc4cac6245/) | [协同绑定如何让视频描述听见音乐与音效](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1433-fc4cac6245/) | 7.2 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 33 | [Noise Adaptive Streaming Audio\-Visual Speech Token Enhancement for Robust Full\-Duplex Spoken Dialogue Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1486-bd8e3fc869/) | [视觉嘴唇线索如何修复噪声下语义令牌以稳住冻结对话模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1486-bd8e3fc869/) | 7.2 | 前50% | 方法研究 | [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) | 💻 🤗 |
| 34 | [Stride\-k Subsampling: Train\-Free Audio Token Reduction for Whisper](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1608-bfe7c7d63d/) | [隔一取一的无训练压缩：Whisper 音频词元缩减](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1608-bfe7c7d63d/) | 7.2 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 35 | [OSynth: A Longitudinal, Context\-Sensitive Evaluation of Meeting Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2277-a99b745cad/) | [纵向上下文如何改善会议理解：合成工作区 OSYNTH 的构建与评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2277-a99b745cad/) | 7.2 | 前50% | 数据集与基准 | [#语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization) | - |
| 36 | [Categorize Early, Integrate Late: Divergent Processing Strategies in Automatic Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2333-1b599b65fc/) | [早分类与晚整合：语音编码器层级时间线的架构指纹比较](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2333-1b599b65fc/) | 7.2 | 前50% | 方法研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | 💻 |
| 37 | [Model Interruption Bench: Evaluating Real\-Time Error Correction in Full\-Duplex Voice Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2349-4f5da91a54/) | [全双工语音智能体能否在用户说话中途纠错](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2349-4f5da91a54/) | 7.2 | 前50% | 数据集与基准 | [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) | - |
| 38 | [NE\-MultiSpeech: A Multilingual Speech Corpus and ASR Benchmark for Northeast Indian Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2471-96059d069c/) | [印度东北部 8 种语言的语音语料与识别检索基线](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2471-96059d069c/) | 7.2 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 🤗 |
| 39 | [TTS2: Test\-Time Scaling for Flow\-Based Text\-to\-Speech via Multi\-stage Reward Modeling on Posterior Mean Projections](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2541-53a001bfbe/) | [测试时扩展如何让流式语音合成兼顾内容、音色与自然度](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2541-53a001bfbe/) | 7.2 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 40 | [Ouvia: A User\-centered Framework for Measuring Usability of Speech Translation in Real\-World Communication Scenarios](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2667-87df0d2c00/) | [语音翻译在真实沟通中是否可用：以人为中心的评测框架](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2667-87df0d2c00/) | 7.2 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | - |
| 41 | [Closing the Verification Loop: Self\-Check Captioning for Long\-Paragraph Detailed Audio Captioning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2683-92bd9f4790/) | [自检问答贯穿数据训练与推理的长段落音频描述](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2683-92bd9f4790/) | 7.2 | 前50% | 方法研究 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | - |
| 42 | [KoALa\-Bench: Evaluating Large Audio Language Models on Korean Speech Understanding and Faithfulness](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-296-b60b12af38/) | [KoALa\-Bench 如何评测韩语语音理解与语音忠实度](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-296-b60b12af38/) | 7.2 | 前50% | 数据集与基准 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 💻 🤗 |
| 43 | [FlexiSLM: A Spoken Language Model with Dynamic and Controllable Frame Rates](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-497-e023fe624b/) | [动态可控帧率如何让语音大模型省算力而不丢质量](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-497-e023fe624b/) | 7.2 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 44 | [Overtone: Fine\-Grained Audio Reasoning via Diagnostic\-Driven Delayed Acoustic Fusion](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-573-51767f9758/) | [压缩区之后再听：Overtone 如何恢复细粒度声学推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-573-51767f9758/) | 7.2 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 45 | [FlexLTS: A Unified Paradigm for Content\-Accurate Lip\-to\-Speech Synthesis with Optional Lip Reading](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-737-3788f95556/) | [FlexLTS：以可学习音素先验实现可选唇读的唇到语音合成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-737-3788f95556/) | 7.2 | 前50% | 方法研究 | [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) | - |
| 46 | [SpokenUS: A Spoken User Simulator for Task\-Oriented Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-87-6279822ce5/) | [口语求助行为如何被系统化增强与模拟](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-87-6279822ce5/) | 7.2 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | 💻 |
| 47 | [ACRE: An Acoustic\-Cue and Contextual\-Knowledge Reasoning Enhancement Framework for Speech Relation Extraction](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1244-61d66fd903/) | [用发音与背景知识增强语音关系抽取的推理框架](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1244-61d66fd903/) | 7.2 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | 💻 🤗 |
| 48 | [MP\-Bench: Evaluating Voice Agents as a Multiparty Conversation Participant](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1437-c7c28db3d3/) | [多人对话中语音智能体何时该开口说什么](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1437-c7c28db3d3/) | 7.2 | 前50% | 数据集与基准 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 49 | [When Models Hear What They Expect: Diagnosing Prosodic Heuristics in Multimodal Sarcasm Detection](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1464-fea56dad92/) | [模型听见预期：多模态反讽检测中的韵律刻板印象诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1464-fea56dad92/) | 7.2 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 50 | [UltraVoice: Scaling Fine\-Grained Style\-Controlled Speech Conversations for Spoken Dialogue Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1771-db7b96bbca/) | [UltraVoice 如何让对话模型按指令控制语气语速与口音](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1771-db7b96bbca/) | 7.2 | 前50% | 数据集与基准 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | 🤗 |
| 51 | [Can Audio LLMs Understand Prosodic Focus? An Alternative\-Semantics Inference Test with "Only"](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1884-695ac5e94c/) | [重音落点如何翻转 only 的真值与音频大模型能否听懂](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1884-695ac5e94c/) | 7.2 | 前50% | 数据集与基准 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | 💻 🤗 |
| 52 | [EvA: An Evidence\-First Audio Understanding Paradigm for LALMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2047-f22a84e131/) | [证据优先如何改善大音频语言模型的声学感知](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2047-f22a84e131/) | 7.2 | 前50% | 方法研究 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 53 | [TTS\-Guard: Black\-Box Ownership Verification of Text\-to\-Speech Models via Adaptive Adversarial Speaker\-Pair Fingerprints](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-236-a5f9febb63/) | [黑盒语音模型确权如何用对抗说话人对指纹实现](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-236-a5f9febb63/) | 7.2 | 前50% | 方法研究 | [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) | - |
| 54 | [FastSLM: Hierarchical Temporal Abstraction for Efficient Long\-Form Speech Adaptation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-256-be931670f7/) | [FastSLM 以分层时间抽象实现每秒 1\.67 个语音词元的长语音建模](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-256-be931670f7/) | 7.2 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 55 | [TARQ: Tail\-Aware Reconstruction Quantization for Rare\-Word Robust Automatic Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-664-49ed4b655a/) | [尾部感知重构量化如何改善稀有词识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-664-49ed4b655a/) | 7.2 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 56 | [Modality Fault Lines: Structural Corruptions Reveal Fragile Omni\-Modal Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-791-ca1c2a8f89/) | [结构破坏如何暴露全模态推理的断层线](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-791-ca1c2a8f89/) | 7.2 | 前50% | 数据集与基准 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 57 | [DuraS2ST: Chain\-of\-Thought and Reinforcement Learning for Duration\-Aligned Speech\-to\-Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1525-33f80366c6/) | [先想后说：用显式推理兼顾翻译时长与语义](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1525-33f80366c6/) | 7.1 | 前50% | 方法研究 | [#语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation) | - |
| 58 | [Beyond Naturalness: Probing Automated TTS Evaluators on Linguistically Grounded Dimensions](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1857-d9b63baa2e/) | [超越自然度总分：面向十个语言学维度的合成语音自动评测审计](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1857-d9b63baa2e/) | 7.1 | 前50% | 数据集与基准 | [#语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality) | - |
| 59 | [UNISON: A Unified Sound Generation and Editing Framework via Deep LLM Fusion](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2015-3875810a50/) | [单权重统一声音生成与编辑深层语义融合如何支撑多任务合成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2015-3875810a50/) | 7.1 | 前50% | 方法研究 | [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | - |
| 60 | [TTS\-Hub: Leveraging Modular LoRAs and Arithmetic Composition for Controllable Text\-to\-Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-202-2cb00a8a9a/) | [模块化低秩适配器如何实现可控语音的属性算术组合](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-202-2cb00a8a9a/) | 7.1 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 💻 |
| 61 | [SpeechRole: A Large\-Scale Dataset and Benchmark for Evaluating Speech Role\-Playing Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2196-0cf07c2702/) | [语音角色扮演需要怎样的数据与评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2196-0cf07c2702/) | 7.1 | 前50% | 数据集与基准 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 62 | [Text4Speech: Text\-Driven Training for Massively Multilingual Speech Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2427-05ebe51e0d/) | [文本驱动的大规模多语语音理解：先用伪语音对齐再用极少语音弥合差异](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2427-05ebe51e0d/) | 7.1 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 63 | [UDSS\-BWE: Uncertainty\- and Decision\-Science Inspired Swin BandWidth Extension](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2429-472007e848/) | [面向稀有高频瞬态的决策科学与不确定性带宽扩展](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2429-472007e848/) | 7.1 | 前50% | 方法研究 | [#带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension) | - |
| 64 | [To Trust or Not to Trust: Retrieval\-Augmented Fact Checking in Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2534-4a43e37a34/) | [语音主张核查何时应信任检索证据](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2534-4a43e37a34/) | 7.1 | 前50% | 数据集与基准 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | 🤗 |
| 65 | [SPHERE: Automatic Music Upmixing via Audio Language Model Post\-Training with Spatial Heuristics Rewards](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2673-41048876d9/) | [空间启发奖励如何让语言模型学会双耳上混](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2673-41048876d9/) | 7.1 | 前50% | 方法研究 | [#空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation) | - |
| 66 | [CSAVocoder: A Causal Spatial Audio Vocoder Towards Real\-Time Spatial Audio Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-496-bf5fd71b27/) | [因果流式建模如何同时保障空间音频的保真与实时](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-496-bf5fd71b27/) | 7.1 | 前50% | 方法研究 | [#空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation) | - |
| 67 | [Why Can’t They Remember? Uncovering Representation and Retrieval Bottlenecks in Multi\-Turn Acoustic Memory](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-847-10f583003e/) | [多轮对话中环境声为何记不住：受控基准与表征漂移诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-847-10f583003e/) | 7.1 | 前50% | 方法研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 68 | [OmniACBench: A Benchmark for Evaluating Context\-Grounded Acoustic Control in Omni\-Modal Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-919-5c192d6389/) | [语境如何决定声音：OmniACBench 对全模态语音控制的检验](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-919-5c192d6389/) | 7.1 | 前50% | 数据集与基准 | [#韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control) | - |
| 69 | [Heard or Read? Separating Text Shortcuts from Audio Perception in Music Multiple Choice](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-950-424cb059b2/) | [听见还是读出 音乐选择题中文本捷径与音频感知的分离](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-950-424cb059b2/) | 7.1 | 前50% | 数据集与基准 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 70 | [Perception Is the Bottleneck for Large Audio Reasoning Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1272-f4d3e1370a/) | [感知是音频推理的瓶颈：Audio\-ReaPer 的感知增强训练](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1272-f4d3e1370a/) | 7.1 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 71 | [Listen to the Latents: Self\-Correcting Speech Recognition in Large Audio Language Models Through Hidden\-State Interactions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1400-9cee8ad000/) | [监听隐状态实现语音大模型的自校正混合搜索](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1400-9cee8ad000/) | 7.1 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 72 | [AudioProcessBench: Benchmark for Identifying Process Errors in Audio\-Grounded Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1686-1ee9803ac6/) | [音频推理过程错误的识别基准](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1686-1ee9803ac6/) | 7.1 | 前50% | 数据集与基准 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 73 | [BuzzASR: A Swarm of 100\+ Monolingual Speech Recognition Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2335-1a569730e5/) | [单语专用模型群能否超越多语大模型](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2335-1a569730e5/) | 7.1 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 💻 |
| 74 | [OmniFusion: Simultaneous Multilingual and Multimodal Translations via Modular Fusion](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-320-edf5799723/) | [冻结感知模型与翻译专用模型的门控融合如何支持多模态多语言翻译](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-320-edf5799723/) | 7.1 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | 💻 |
| 75 | [FSA\-GRPO: Teaching Auditory LLMs to Use Few\-Shot Demonstrations](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-388-340c44bee1/) | [只用英语成人数据教会听觉大模型用好少量示例](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-388-340c44bee1/) | 7.1 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 76 | [Not All Acoustic Frames Contribute Equally: Frame\-Selective Acoustic Conditioning for Dysarthric ASR Correction](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-409-dbcd84b2d9/) | [帧选择声学门控何时改善构音障碍纠错](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-409-dbcd84b2d9/) | 7.1 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 💻 |
| 77 | [SpeechEditBench: A Bilingual Multi\-Attribute Benchmark for Instruction\-Guided Speech Editing](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1151-3489e3bc65/) | [指令语音编辑的双语多属性基准与锚点评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1151-3489e3bc65/) | 7 | 前50% | 数据集与基准 | [#语音编辑](/audio-research-portal/papers/?concept=task.speech-editing) | - |
| 78 | [AP\-GRPO: Anchor\-Gated Phonetic Alignment with Policy Optimization for Pathological Speech Reconstruction](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1287-11150ee19b/) | [可听锚点与语音对齐如何支撑病理语音重建](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1287-11150ee19b/) | 7 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 79 | [MELD: Mel\-Spectrogram\-Based Speech Language Modeling with Discrete Latent Variables](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1584-29ae498a63/) | [MELD：用离散潜变量联合优化梅尔谱编码器与自回归语音模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1584-29ae498a63/) | 7 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 80 | [Decoding Strategies for Diffusion\-Based ASR: A Systematic Evaluation of Confidence\-Based Thresholding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1829-d68a13d9b7/) | [置信阈值如何加速扩散语音识别的并行解码](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1829-d68a13d9b7/) | 7 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 81 | [Can Your Agent Read the Source Faithfully? Benchmarking MLLM Agents on Source\-Grounded Multimodal Retrieval](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1855-b3862aa1f5/) | [智能体能否忠实读源：原始多模态检索评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1855-b3862aa1f5/) | 7 | 前50% | 数据集与基准 | [#统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval) | - |
| 82 | [X3\-OPD: Distilling Reasoning into Large Audio\-Language Models via On\-Policy Alignment](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1917-1136f2d591/) | [跨模态在线蒸馏如何把文本推理能力迁移到音频大语言模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1917-1136f2d591/) | 7 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 83 | [Multi\-Faceted Interactivity Alignment in Full\-Duplex Speech Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2331-a2889a56b2/) | [多轴奖励强化学习同时改善全双工语音对话的停顿接话与附和打断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2331-a2889a56b2/) | 7 | 前50% | 方法研究 | [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) | - |
| 84 | [Tracing a Sparse Emotion\-Control Circuit in LLM\-Based Text\-to\-Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-378-df1f1cbce0/) | [稀疏情绪控制环路：从条件前缀到解码语音的因果追踪](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-378-df1f1cbce0/) | 7 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 85 | [From Visual Cues to Spoken Narration: Rethinking Audio Description](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-432-1bc31c1d4e/) | [从视觉线索到口语旁白的无障碍解说重构](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-432-1bc31c1d4e/) | 7 | 前50% | 方法研究 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | - |
| 86 | [When Scaling Fails: Mitigating Audio Perception Decay of LALMs via Multi\-Step Perception\-Aware Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-495-ed336c5462/) | [推理越长听得越差：音频感知衰减的度量与多步感知复核](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-495-ed336c5462/) | 7 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 87 | [Why We Need Speech to Evaluate Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-596-db7987270a/) | [为何评估语音翻译必须真正听见语音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-596-db7987270a/) | 7 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | - |
| 88 | [EmoTra\-TTS: Smooth Intra\-Utterance Emotion Transitions for Speech Synthesis](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-736-bd1d4f80d3/) | [句内平滑情感过渡语音合成的双阶段连续控制](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-736-bd1d4f80d3/) | 7 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 89 | [HiGraph: Explicit Discrepancy Reasoning with Hierarchical Graph Propagation for Joint Pronunciation Assessment](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1060-b0d7313f7b/) | [显式差异推理如何让发音评分可追溯](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1060-b0d7313f7b/) | 7 | 前50% | 方法研究 | [#发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment) | - |
| 90 | [RAMP: Regime\-Aware Merge\-Prune Token Compression for ASR\-Oriented Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1609-f546f955f5/) | [分阶段压缩音频词元以兼顾转写精度与首词元延迟](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1609-f546f955f5/) | 7 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 91 | [G\-STAR: End\-to\-End Global Speaker\-Tracking Attributed Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1697-c885430c56/) | [缓存跟踪如何让大语言模型在长会议中写对谁在何时说了什么](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1697-c885430c56/) | 7 | 前50% | 方法研究 | [#多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr) | - |
| 92 | [EchoLens: A Human\-Speech Dataset for Auditing Demographic Sensitivity in Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2027-586bd08671/) | [可比请求是否得到可比回答：EchoLens 真人语音审计音频语言模型的人口统计敏感性](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2027-586bd08671/) | 7 | 前50% | 数据集与基准 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 93 | [Modality Disentangled Learning for Incomplete Multimodal Emotion Recognition: A Primitive Memory Distillation Perspective](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2220-ef1562db2e/) | [原语记忆如何约束补偿缺失模态的特有信息](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2220-ef1562db2e/) | 7 | 前50% | 方法研究 | [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | - |
| 94 | [StreamAlign: Streaming Text\-Aligned Speech Tokenization](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2270-7dcf379f33/) | [流式文本对齐语音切分如何兼顾低延迟与子词级声学细节](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2270-7dcf379f33/) | 7 | 前50% | 方法研究 | [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) | - |
| 95 | [Probing Large Audio\-Language Models for Compositional Understanding of Sounding Actions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2460-15b8c619b9/) | [探测大型音频语言模型的发声动作组合理解](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2460-15b8c619b9/) | 7 | 前50% | 数据集与基准 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 96 | [Omni\-Embed\-Mini: Binding Modalities Without Forgetting via Dense Distillation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2470-697d290582/) | [冻结文本锚点：以稠密描述蒸馏实现六模态统一检索](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2470-697d290582/) | 7 | 前50% | 方法研究 | [#统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval) | - |
| 97 | [JAM: A Tiny Flow\-based Song Generator with Fine\-grained Controllability and Aesthetic Alignment](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-48-d0864e9dbc/) | [JAM 以词级时间控制与合成偏好做小参数歌曲生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-48-d0864e9dbc/) | 7 | 前50% | 方法研究 | [#歌唱生成](/audio-research-portal/papers/?concept=task.singing) | - |
| 98 | [Tri\-PvP: Exposing Modality Bias in Omni\-Modal Large Language Models through Perceptual\-Propositional Evidence Conflicts](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-91-db6e144e8e/) | [感知与陈述证据冲突如何暴露全模态大模型的模态偏向](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-91-db6e144e8e/) | 7 | 前50% | 数据集与基准 | [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) | - |
| 99 | [CALM: Class\-Conditional Sparse Attention Vectors for Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-10-db18edbe14/) | [冻结大音频语言模型中按类别加权的稀疏注意力分类器](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-10-db18edbe14/) | 6.9 | 前50% | 方法研究 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | - |
| 100 | [Anchoring Speech with Semantics: A Multimodal Adapter Mechanism for Automatic Speech Recognition in Low\-Resource Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1380-51009c263a/) | [语义锚与语音锚如何共同支撑低资源语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1380-51009c263a/) | 6.9 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 101 | [Audio\-Reward\-R1: Reasoning Reward Model for Unified Audio Understanding and Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-144-98f3c738ac/) | [推理驱动的统一音频奖励模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-144-98f3c738ac/) | 6.9 | 前50% | 方法研究 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 💻 |
| 102 | [AVERT: Audio\-Verified Adjudication for Spoken Dialogue State Tracking](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1759-e0dbbde44d/) | [口语对话状态追踪的音频核验裁决解读](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1759-e0dbbde44d/) | 6.9 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 103 | [Evaluating the Evaluators: A Systematic Analysis of Reference Bias in Audio Captioning Metrics](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1942-34dc48e340/) | [参考偏差下的音频描述评测诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1942-34dc48e340/) | 6.9 | 前50% | 方法研究 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | - |
| 104 | [Spatio\-Temporal Audio Language Modeling for Dynamic Sound Sources](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2043-af8f8eb9db/) | [动态声源的身份时间与空间如何绑定推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2043-af8f8eb9db/) | 6.9 | 前50% | 方法研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 105 | [mPhonBench: Evaluating LLMs On Multilingual Phonology](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2456-d55acee604/) | [多语言语音知识评测 mPhonBench 的任务设计与实测结论](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2456-d55acee604/) | 6.9 | 前50% | 数据集与基准 | [#字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme) | - |
| 106 | [M3EC: A Multimodal Multidocument Benchmark for Event Extraction and Event Coreference Resolution](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2502-30aec76c2b/) | [跨越文本视频音频的多文档事件抽取与共指：M3EC 基准与自动标注流程](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2502-30aec76c2b/) | 6.9 | 前50% | 数据集与基准 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 107 | [WhisTLE: Deeply Supervised, Text\-Only Domain Adaptation for Small Pretrained Speech Recognition Transformers](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2516-85e1354921/) | [仅用文本适配预训练语音识别：WhisTLE 的深层潜状态监督](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2516-85e1354921/) | 6.9 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 108 | [HarmoLoRA: Commit\-Stage Update Admission in Low\-Rank Adaptation for Continual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2631-f97188997d/) | [提交阶段接纳系数：面向持续语音识别的低秩更新持久化抉择](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2631-f97188997d/) | 6.9 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 109 | [You Have a Face for Radio: Bias in Multimodal Speech Recognition Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2681-300fe0a599/) | [同一段音频换上不同人脸后转写准确率为何变化](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2681-300fe0a599/) | 6.9 | 前50% | 数据集与基准 | [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) | - |
| 110 | [NaijaS2ST: A Multi\-Accent Benchmark for Speech\-to\-Speech Translation in Low\-Resource Nigerian Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-665-57f412e614/) | [多口音低资源语音翻译基准如何比较三类系统](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-665-57f412e614/) | 6.9 | 前50% | 数据集与基准 | [#语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation) | - |
| 111 | [Syn\-Omni: Structured Specialization and Progressive Collaboration for Omnimodal Embeddings](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1178-65212626e6/) | [结构化专家分工与渐进协同的全模态嵌入](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1178-65212626e6/) | 6.9 | 前50% | 方法研究 | [#统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval) | - |
| 112 | [ParaCalib: Semantically Calibrated Paralinguistic Modeling for Depression Detection](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1284-7bb93f4a97/) | [语义情境如何改变抑郁语音的解释](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1284-7bb93f4a97/) | 6.9 | 前50% | 方法研究 | [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening) | - |
| 113 | [Fork\-Merge Decoding: Enhancing Multimodal Understanding in Audio\-Visual Large Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1392-adb09b9955/) | [分叉合并解码缓解音频视觉大模型的视频偏置](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1392-adb09b9955/) | 6.9 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 114 | [Dynamic routing\-based Mixture of Layer\-wise Tokens with Token\-Difficulty for Robust Audio\-Visual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1872-0e01c28e38/) | [逐 token 选择视觉编码器层以提升噪声下音视频语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1872-0e01c28e38/) | 6.9 | 前50% | 方法研究 | [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) | - |
| 115 | [When Can You Prune Your Network? A Study of Intermediate Neurons in Multilingual Speech Parsing](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2132-eadea7fa72/) | [何时可以剪掉中间网络：多语语音解析中的表示差距与简化架构](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2132-eadea7fa72/) | 6.9 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 116 | [Benchmarking Speech\-to\-Speech Translation Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2194-71f7018ce2/) | [语音到语音翻译的统一评测： COMPASS 如何用精简指标揭示架构权衡与领域依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2194-71f7018ce2/) | 6.9 | 前50% | 数据集与基准 | [#语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation) | - |
| 117 | [Do Spoken Language Models Hear Speech as They Read Text? Bridging Structural Gaps Between Speech and Text](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2215-a5d3bdae93/) | [语音与文本结构失配时如何实现适度对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2215-a5d3bdae93/) | 6.9 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 118 | [Interleaved Speech Language Models Latently Work In Text](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2398-325c8faad4/) | [交错语音模型在潜空间中隐式转写文本](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2398-325c8faad4/) | 6.9 | 前50% | 方法研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 119 | [SEAM: Spectral Embedding Alignment and Merging for Low\-Resource TTS](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-254-3d8f1bbf78/) | [零音频频谱对齐如何降低低资源语音合成的词表扩张成本](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-254-3d8f1bbf78/) | 6.9 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 120 | [ToolDF: Tool\-Integrated Reasoning for Mixed\-Authenticity Audio Deepfake Detection](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-842-2026a26eee/) | [混合真伪音频检测：按需调用专家并定位证据的 ToolDF](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-842-2026a26eee/) | 6.9 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 121 | [EntangleCodec: A Unified Discrete Audio Tokenizer via Semantic\-Acoustic Entanglement](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-851-590bbde858/) | [语义与声学纠缠的统一音频口令化](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-851-590bbde858/) | 6.9 | 前50% | 方法研究 | [#语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer) | - |
| 122 | [A Family Affair: Counterintuitive transfer effects in ASR for endangered languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1246-883a2e309e/) | [无关供体为何更能帮助濒危语言语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1246-883a2e309e/) | 6.8 | 前50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | 💻 |
| 123 | [AnyAudio\-Judge: A Dynamic Rubric\-Based Benchmark and Evaluator for Audio Instruction Following](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1249-01e51d4f04/) | [动态细则如何让音频指令对齐评测更灵敏可解释](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1249-01e51d4f04/) | 6.8 | 前50% | 方法研究 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 124 | [Modality\-Specific Gating for Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1489-55c97924aa/) | [误导文本下音频大模型偏听文本与门控校准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1489-55c97924aa/) | 6.8 | 前50% | 方法研究 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | - |
| 125 | [UniMER: Multilingual Multimodal Emotion Recognition with Prototype\-Guided Attention Pooling](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1611-984679cd3a/) | [自然语言作接口与原型池化缓解多语对话情感识别的稀有类崩塌](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1611-984679cd3a/) | 6.8 | 前50% | 方法研究 | [#文本会话情绪识别](/audio-research-portal/papers/?concept=task.conversational-text-emotion-recognition) | 💻 |
| 126 | [ChildVox: A Speech, Audio, and Large Audio\-Language Model Benchmark in Understanding and Characterizing Sound across Childhood](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1756-b6a3d376eb/) | [ChildVox 从心肺音到学龄对话的儿童声音统一基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1756-b6a3d376eb/) | 6.8 | 前50% | 数据集与基准 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 127 | [The Anatomy of an ASR Hallucination](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1771-f4c913ad14/) | [语音识别幻觉的解剖：终端编码器阶段如何成为接地边界](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1771-f4c913ad14/) | 6.8 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 128 | [AffectDF: The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1806-980b4239bc/) | [情感表达攻击下的语音伪造检测：AffectDF 基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1806-980b4239bc/) | 6.8 | 前50% | 数据集与基准 | [#语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing) | - |
| 129 | [OmniReasoner: Thinking with Long Audio\-Video via Native Tool Use](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2157-7ebd22ca54/) | [长音视频先速览再放大：按需取证的工具调用推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2157-7ebd22ca54/) | 6.8 | 前50% | 方法研究 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 130 | [ParsVoice: A Large\-Scale Multi\-Speaker Persian Speech Corpus for Text\-to\-Speech Synthesis](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2458-7fe9f52290/) | [ParsVoice 大规模多说话人波斯语合成语料与自动构建流程](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2458-7fe9f52290/) | 6.8 | 前50% | 数据集与基准 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 131 | [HyDRA: Hyperbolic Damage\-aware Recovery and Adaptation for Robust Multimodal Sentiment Analysis with Incomplete Data](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2492-0c9174165e/) | [损伤感知双曲校正如何让缺失模态情感分析更鲁棒](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2492-0c9174165e/) | 6.8 | 前50% | 方法研究 | [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | - |
| 132 | [HEAR Who Said What: Unlocking Speaker\-Attributed Reasoning via Counterfactual Voice Grounding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2503-de257a65a8/) | [听声辨人：多人对话中说话人归属推理的分层诊断与反事实训练](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2503-de257a65a8/) | 6.8 | 前50% | 数据集与基准 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 133 | [TEMPO: Temporally\-grounded Multi\-task Post\-training for Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-694-53dedcf96d/) | [TEMPO 以统一解码器学习语音与音乐的时间戳](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-694-53dedcf96d/) | 6.8 | 前50% | 方法研究 | [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | - |
| 134 | [SONIC\-O1: A Real\-World Benchmark for Evaluating Multimodal Large Language Models on Audio\-Video Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-767-5a3487f8eb/) | [原生音视频联合理解的真实对话基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-767-5a3487f8eb/) | 6.8 | 前50% | 数据集与基准 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 135 | [Decoupling Turn\-Taking from Semantics: A Decoupled Data Approach for Finite\-State\-Machine\-Based Full\-Duplex Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-995-73aa913d65/) | [解耦轮次与语义的全双工对话磁带学习](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-995-73aa913d65/) | 6.8 | 前50% | 方法研究 | [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) | - |
| 136 | [Brain Translation: Multitask Sequence\-to\-Sequence Modeling for Intracortical Attempted Speech Decoding](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2062-ff1a28e264/) | [脑翻译：多任务序列到序列模型解码皮层尝试发声](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2062-ff1a28e264/) | 6.8 | 前50% | 方法研究 | [#言语神经解码](/audio-research-portal/papers/?concept=task.neural-speech-decoding) | - |
| 137 | [MRMAD: A Multi\-Round Multi\-Audio Benchmark for Evaluating Acoustic Degradation Perception in Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2196-d5e01f12e2/) | [多轮多音频基准揭示音频语言模型音质退化感知短板](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2196-d5e01f12e2/) | 6.8 | 前50% | 数据集与基准 | [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | - |
| 138 | [Auditing Speaker\-Level Metadata Utility in Text\-Residual Prosody Prediction](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2212-b7c6ef96cf/) | [说话人标签在文本残差韵律预测中的归因审计](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2212-b7c6ef96cf/) | 6.8 | 前50% | 方法研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 139 | [Proactive for Uncertainty: Cause\-Aware Error Diagnosis and Interactive Clarification for Spoken Dialogue Systems](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2332-1102953346/) | [感知不清与理解不明 原因感知的语音错误诊断与交互澄清](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2332-1102953346/) | 6.8 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 140 | [Egocentric Spatial Reference Resolution under ASR Noise in Traditional Chinese Conversational Navigation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-30-ecb4e00004/) | [语音转写噪声下自我中心空间指代的朝向解析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-30-ecb4e00004/) | 6.8 | 前50% | 数据集与基准 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | 💻 🤗 |
| 141 | [Bulbul: A Dataset for Dialectal Arabic Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1032-95d69c741f/) | [社区采集的 11 国方言库如何支撑更公平的阿拉伯语识别评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1032-95d69c741f/) | 6.7 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 142 | [Speaking While Listening: A Survey and Empirical Audit of Full\-Duplex Spoken Dialogue Systems](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1126-995eb85035/) | [边听边说：全双工口语对话的分层本体与实证审计](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1126-995eb85035/) | 6.7 | 前50% | 综述 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 143 | [Beyond Fresh Starts: Stateful Inference for Streaming ASR in Conversational Voice Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1703-b9dcd97429/) | [跨轮保留上下文如何降低流式语音识别在轮次起点的错误](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1703-b9dcd97429/) | 6.7 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 144 | [LTS\-VoiceAgent: A Listen\-Think\-Speak Framework for Efficient Streaming Voice Interaction via Semantic Triggering and Incremental Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1712-fb8bb63ca6/) | [听想说框架如何用语义触发与双角色编排降低语音等待](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1712-fb8bb63ca6/) | 6.7 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 145 | [Estimating Surprisal from the Speech Signal](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2397-a906b919fa/) | [从语音信号直接估计惊奇值](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2397-a906b919fa/) | 6.7 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 146 | [Ready to Speak: Aligning LLMs for TTS\-Friendly Text Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-248-02e927210d/) | [让大模型直接说人话：面向语音合成的友好文本偏好对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-248-02e927210d/) | 6.7 | 前50% | 方法研究 | [#朗读友好文本生成](/audio-research-portal/papers/?concept=task.tts-friendly-text-generation) | - |
| 147 | [DOA: Training\-Free Decoder\-Only Attention Policy for Long\-Form Simultaneous Translation with SpeechLLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-323-a1815706ac/) | [解码器自注意力如何支撑长语音流式翻译的读写决策](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-323-a1815706ac/) | 6.7 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | - |
| 148 | [KVoiceBench, KOpenAudioBench, and KMMAU: Agent\-Driven Korean Speech Benchmarks for Evaluating SpeechLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1878-7dd8c0458e/) | [韩语语音基准的超翻译构建与英韩能力差距实测](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1878-7dd8c0458e/) | 6.7 | 前50% | 数据集与基准 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 149 | [EMBRACE: Emotion\-Based Representation Across Cultures & Expressions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2174-9bb7f30289/) | [跨越异构标签的多语言语音情感表示解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2174-9bb7f30289/) | 6.7 | 前50% | 方法研究 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | - |
| 150 | [TRILOGUE: A Trilingual Spoken Dialogue Fact\-Checking Benchmark with Evidence and Paired Audio](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2269-e56c79726d/) | [三语口语对话核查如何连接轮次标签证据与配对音频](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2269-e56c79726d/) | 6.7 | 前50% | 数据集与基准 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 151 | [M3\-TTS: Native Two\-Stream Multi\-Modal Diffusion Transformer for Zero\-Shot Speech Synthesis](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-240-304eb9e9b0/) | [原生双流扩散做零样本语音合成：对应学习与声学细化的分工](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-240-304eb9e9b0/) | 6.7 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 152 | [When Vocal Tone and Literal Meaning Diverge: An Acoustic–Semantic Incongruity Study for Large Audio–Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-35-ef796ed229/) | [声调与字面背离时大音频语言模型的语义偏向与合成微调](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-35-ef796ed229/) | 6.7 | 前50% | 数据集与基准 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | - |
| 153 | [ARIA: Audio\-Driven Melody–Tone Relation Modeling for Cantonese Lyric Authoring](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-695-315448edba/) | [演唱音频如何经由 0243 中间序列生成粤语歌词](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-695-315448edba/) | 6.7 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 154 | [VIBE: Video Instruction\-aligned Background music gEneration](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-877-89122a781d/) | [VIBE 用跨层连接与分级奖励实现可控视频配乐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-877-89122a781d/) | 6.7 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 155 | [Diagnose, Then Refine: A Closed\-Loop TTS System with AudioLLM\-guided Correction](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1229-f6d116a149/) | [先诊断再修正的闭环语音合成如何修复局部韵律缺陷](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1229-f6d116a149/) | 6.6 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 156 | [Self\-Corrected Speech Reasoning: Diagnosing and Improving Condition Updating via PACER](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1313-fcf9288223/) | [口语自我修正下的条件更新诊断与 PACER 强化](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1313-fcf9288223/) | 6.6 | 前50% | 方法研究 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 157 | [StreamUni: Achieving Streaming Speech Translation with a Unified Large Speech\-Language Model](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1859-9de49e0cd8/) | [统一大语音语言模型如何同时完成分段决策与翻译](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1859-9de49e0cd8/) | 6.6 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | - |
| 158 | [Evaluating Time Awareness and Cross\-modal Active Perception of Large Models via 4D Escape Room Task](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2232-235fb95183/) | [四维密室逃脱如何检验大模型的时间意识与跨模态主动感知](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2232-235fb95183/) | 6.6 | 前50% | 数据集与基准 | [#视听导航](/audio-research-portal/papers/?concept=task.audio-visual-navigation) | - |
| 159 | [DentalVoice: EMR Grounded Synthetic Dental Speech Dialogues for AI Scribes](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2248-b2b6836759/) | [病历约束合成如何支撑牙科语音书记员](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2248-b2b6836759/) | 6.6 | 前50% | 数据集与基准 | [#语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization) | - |
| 160 | [EmbodiChat: Towards Zero\-Latency Text\-driven Talking Face Generation for Embodied Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-267-6590e8ca24/) | [文本直驱表情的零延迟具身对话](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-267-6590e8ca24/) | 6.6 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 161 | [Reusing Latent Speech Representations for Query\-Conditioned Topic Localization in Transcripts](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2701-3ff78d3977/) | [复用识别编码器状态做查询条件主题定位](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2701-3ff78d3977/) | 6.6 | 前50% | 方法研究 | [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | - |
| 162 | [Beyond Decodability: Reconstructing Language Model Representations with an Encoding Probe](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-654-98ca4853cc/) | [编码探针如何重构语言模型表示并比较特征贡献](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-654-98ca4853cc/) | 6.6 | 前50% | 方法研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 163 | [Phonemizing User\-Generated Text: A Benchmark, Taxonomy, and Compositional Approach](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1020-797cdf31f6/) | [用户生成文本的音素转换：基准、分类与组合式建模](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1020-797cdf31f6/) | 6.6 | 前50% | 数据集与基准 | [#字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme) | - |
| 164 | [Asymmetric Multimodal Learning with Residual Decomposition for Multimodal Intent Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2095-b3b38f8d41/) | [文本为锚的非对称多模态意图识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2095-b3b38f8d41/) | 6.6 | 前50% | 方法研究 | [#口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot) | - |
| 165 | [TC\-BiMamba: Efficient Dynamic\-Chunk Bidirectional Mamba for Unified Streaming and Offline ASR](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-330-1cae41378e/) | [跨块翻转的双向 Mamba 如何兼顾多档延迟与训练效率](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-330-1cae41378e/) | 6.6 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 166 | [Exploring LLMs for South Asian Music Understanding and Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-626-132a47aad0/) | [拉格与塔拉约束下语言模型的南亚音乐理解与生成评测](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-626-132a47aad0/) | 6.6 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 167 | [Evidence\-Bounded Mental Health Reasoning from Heterogeneous Speech Protocols](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-686-4d82124d41/) | [证据边界约束下的异质语音心理健康筛查：EviBound 框架解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-686-4d82124d41/) | 6.6 | 前50% | 方法研究 | [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening) | - |
| 168 | [Analyzing Reasoning Shifts in Audio Deepfake Detection Under Adversarial Attacks](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-739-61a165f26e/) | [对抗攻击下音频伪造检测推理偏移的诊断与利用](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-739-61a165f26e/) | 6.6 | 前50% | 方法研究 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | - |
| 169 | [One\-Stage Multi\-Task Instruction\-Guided 3D Spatial Audio Editing](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-962-1fa547c1a9/) | [自然语言指令引导的三维空间音频一次编辑](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-962-1fa547c1a9/) | 6.6 | 前50% | 方法研究 | [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) | - |
| 170 | [Gated Contrastive Decoding via Local Candidate Geometry for Audio\-Visual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1035-04e945c76d/) | [门控对比解码：利用局部候选几何实现稳健的视听语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1035-04e945c76d/) | 6.5 | 前50% | 方法研究 | [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) | - |
| 171 | [AdiDhwani: Preservation\-Oriented ASR for Endangered Bhili and Mundari Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1707-9451e61a60/) | [博利语与蒙达里语保存导向语音识别基准与诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1707-9451e61a60/) | 6.5 | 前50% | 数据集与基准 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 172 | [Using Prosody to Predict Syntactic Structure](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1761-8ca511de8e/) | [韵律如何预测句法结构：基于互信息的大规模实证](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1761-8ca511de8e/) | 6.5 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 173 | [Cultural Moment Benchmark: Evaluating Video Cultural Reasoning and Grounding in Southeast Asia](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1913-fecd68961d/) | [东南亚文化瞬间：命名、识别与定位的三阶段诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1913-fecd68961d/) | 6.5 | 前50% | 数据集与基准 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 174 | [Learning to Reason Before Masking for Referring Audio\-Visual Segmentation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-238-d7911f170b/) | [先推理后分割：隐式指代音频视觉分割任务与方法](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-238-d7911f170b/) | 6.5 | 前50% | 方法研究 | [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | - |
| 175 | [DuplexGen: Adaptive Synthesis of Human\-AI Turn\-Taking Dialogues](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2618-6df1da2002/) | [人类轮替偏好如何让全双工对话学会分场合接话](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2618-6df1da2002/) | 6.5 | 前50% | 方法研究 | [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) | - |
| 176 | [OmniInteract: Benchmarking Real\-World Streaming Interaction for Real\-Time Omnimodal Assistants](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-490-813790a657/) | [实时全模态助手在连续音视频流中的交互评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-490-813790a657/) | 6.5 | 前50% | 数据集与基准 | [#全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex) | - |
| 177 | [PhysWave: Physics\-Guided Latent Diffusion Models for Controllable Spatial Audio Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-784-df7e6b1590/) | [物理约束与航点标题如何实现可控空间音频生成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-784-df7e6b1590/) | 6.5 | 前50% | 方法研究 | [#空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation) | - |
| 178 | [Improving Speech Generation via Multi\-Neighbor Token Prediction for Neural Codec Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1120-d73b394e12/) | [邻近标识可听相似性与多邻交叉熵对语音合成的改进](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1120-d73b394e12/) | 6.5 | 前50% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 179 | [Spatial Audio Question Answering and Reasoning on Dynamic Source Movements](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-132-1343ddc575/) | [动态声源运动推理：思考模式与查询条件分离如何协同提升空间音频问答](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-132-1343ddc575/) | 6.5 | 前50% | 方法研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 180 | [GlobeAudio: A Multilingual Multicultural Benchmark for Naturalistic Evaluation of Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1547-a0ce908fbb/) | [GlobeAudio 以自然音频与母语复合问题评测大型音频语言模型](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1547-a0ce908fbb/) | 6.5 | 前50% | 数据集与基准 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 181 | [SpikeXL: Language\-Agnostic Spike Representations for Few\-Shot Cross\-Lingual Speech Command Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1760-8d7bc9d8e4/) | [脉冲稀疏性能否带来跨语言命令识别迁移增益](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1760-8d7bc9d8e4/) | 6.5 | 前50% | 方法研究 | [#关键词检测](/audio-research-portal/papers/?concept=task.keyword-detection) | - |
| 182 | [Where Does the Sound Go? Tracing Acoustic Information Loss in Audio\-Conditioned LLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-183-3f5016d3e5/) | [声音去哪了：音频语言模型声学信息丢失的阶段定位](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-183-3f5016d3e5/) | 6.5 | 前50% | 方法研究 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | - |
| 183 | [Phonologically Informed Tokenization for German Speech Recognition: A Cross\-Domain Study](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2033-959028dc16/) | [音节先验能否成为德语语音识别的竞争性输出单元](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2033-959028dc16/) | 6.5 | 前50% | 方法研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 184 | [Can Omni\-models Imagine the Future? A Diagnostic Benchmark for Multimodal World Modeling](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2199-55a5689040/) | [全能模型能想象下一刻吗：下一场景预测的诊断基准解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2199-55a5689040/) | 6.5 | 前50% | 数据集与基准 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 185 | [AgentCVR: Active Multi\-Agent Cross\-Video Reasoning via Script\-Simulated Reinforcement Learning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2294-9d4e773e6e/) | [主动取证的多智能体跨视频推理与脚本模拟强化学习](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2294-9d4e773e6e/) | 6.5 | 前50% | 方法研究 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 186 | [Multi\-turn Conversational AI from Text to Multimodal Interaction: Data, Models, Evaluation, and Open Challenges](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2467-c11af76ebd/) | [多轮持续交互为何比扩展模态更难](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2467-c11af76ebd/) | 6.5 | 前50% | 综述 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 187 | [Speech\-XL: Towards Long\-Form Speech Understanding in Large Speech Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-250-db3ca5c1f3/) | [语音摘要标记如何让大语音语言模型听懂十分钟长音频](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-250-db3ca5c1f3/) | 6.5 | 前50% | 方法研究 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 188 | [Transformer\-Encoder Trees for Efficient Multilingual Machine Translation and Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-434-fc05e160d6/) | [编码器树如何一次译出多语：共享表示与并行解码的得失](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-434-fc05e160d6/) | 6.5 | 前50% | 方法研究 | [#语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) | - |
| 189 | [OmniHallu: Unified Hallucination Detection for Cross\-Modal Comprehension and Generation in Multimodal Large Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-644-970615f5c9/) | [统一检测跨模态理解与生成的声明级幻觉](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-644-970615f5c9/) | 6.5 | 前50% | 方法研究 | [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) | - |
| 190 | [EgoVoice: Proactive Spoken Assistance from Egocentric Multimodal Streams](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1277-a864e7cf06/) | [第一视角主动语音协助何时说与说什么](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1277-a864e7cf06/) | 6.4 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 191 | [MENASpeechBank: A Reference Voice Bank with Persona\-Conditioned Multi\-Turn Conversations for SpeechLLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2700-9b2d508092/) | [人物画像与场景约束如何支撑中东多轮语音评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2700-9b2d508092/) | 6.4 | 前50% | 数据集与基准 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 192 | [JPhonABX: Japanese Phonological Discrimination Dataset for Moraic and Accentual Minimal Pairs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1072-78d128b942/) | [日语拍与声调辨别：大规模 ABX 数据集如何揭示自监督模型的非对称能力](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1072-78d128b942/) | 6.4 | 前50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 193 | [Is Prosody Lost in Translation? Fine\-Grained Cross\-Lingual Prosody Similarity Across Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1253-47cf8dfedb/) | [翻译中韵律是否丢失：跨语言细粒度韵律相似性分析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1253-47cf8dfedb/) | 6.4 | 前50% | 方法研究 | [#语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation) | - |
| 194 | [Phonological Abstraction and Exception Memorization in Noisy Tone Learning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1693-2de8a57b67/) | [噪声声调学习中抽象恢复与例外记忆的动态](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1693-2de8a57b67/) | 6.4 | 前50% | 方法研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 195 | [A Simple Method to Enhance Pre\-trained Language Models with Speech Tokens for Classification](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-21-37a69a3135/) | [任务相关音频词元筛选增强文本大模型的轻量多模态分类方法](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-21-37a69a3135/) | 6.4 | 前50% | 方法研究 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | - |
| 196 | [Listening to the Slides: Multimodal LLM Speech Inpainting with Acoustic\-Aware\-Loss](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2130-5f91636578/) | [听幻灯片补语音：面向长缺失的多模态语音修复](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2130-5f91636578/) | 6.4 | 前50% | 方法研究 | [#音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting) | - |
| 197 | [GUIDE: Guiding Internal Evidence with Language Instructions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2440-e95ff3d1c0/) | [语言指令如何调控多模态证据依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2440-e95ff3d1c0/) | 6.4 | 前50% | 方法研究 | [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) | - |
| 198 | [S2M\-Inject: Prompt\-Guided Zero\-Shot Voice Cloning for Music Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-296-5194f7e4ef/) | [用一段参考语音克隆歌声：S2M\-Inject 的跨域音乐生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-296-5194f7e4ef/) | 6.4 | 前50% | 方法研究 | [#语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning) | - |
| 199 | [The Cost of Sounding Different: Accent Bias in Audio Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1612-0960c82212/) | [口音距美式英语越远音频语言模型表达分越低](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1612-0960c82212/) | 6.3 | 前50% | 应用研究 | [#语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality) | - |
| 200 | [Cross\-Corpus Depression Detection in Semi\-Structured Clinical Interviews](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2663-dc3642374d/) | [临床访谈语音与文本如何支撑抑郁的跨语料检测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2663-dc3642374d/) | 6.3 | 前50% | 应用研究 | [#会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening) | - |
| 201 | [PhoenixNest\-Video: Evidence\-Grounded Multimodal Agent Framework for Automated Video Interview Assessment](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-697-de499e3f68/) | [证据锚定的视频面试智能体如何实现可复核的按条目评分](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-697-de499e3f68/) | 6.3 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 202 | [Adaptive Hierarchical Representation Alliance for Multimodal Learning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1014-309b9ca1ff/) | [层级共享私有专家联盟缓解多模态语义粒度失配](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1014-309b9ca1ff/) | 6.3 | 前50% | 方法研究 | [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | - |
| 203 | [MIS\-Bench: Benchmarking Multimodal LLMs for Psychotherapeutic Interpersonal Skills Assessment](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1483-2766fad87f/) | [多模态大模型能否复现心理治疗人际技能的专家评分](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1483-2766fad87f/) | 6.3 | 前50% | 数据集与基准 | [#互动亲和度估计](/audio-research-portal/papers/?concept=task.rapport-estimation) | - |
| 204 | [ShizhenGPT: Towards Multimodal LLMs for Traditional Chinese Medicine](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2037-de95bc225c/) | [时珍模型如何用大规模中医数据统一视觉声音脉搏与气味感知](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2037-de95bc225c/) | 6.3 | 前50% | 模型报告 | [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) | - |
| 205 | [When Patients Cut In: Extending Clinical Conversational AI Safety to Interruptions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2456-44b1061a71/) | [患者打断下临床对话安全的文本评测：四单元揭示必需内容丢失](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2456-44b1061a71/) | 6.3 | 前50% | 方法研究 | [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) | - |
| 206 | [Using Semantic Uncertainty to Estimate Transition Relevance in Turn\-Taking](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-441-391f34f9bd/) | [语义不确定性变化如何揭示对话轮次中的可回应位置](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-441-391f34f9bd/) | 6.3 | 前50% | 方法研究 | [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) | - |
| 207 | [ParaSpeechRAG: A Benchmark for Robust Speech Retrieval under Paralinguistic and Acoustic Perturbations](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2581-ca5a8325af/) | [副语言扰动下语音检索的稳健性权衡解读](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2581-ca5a8325af/) | 6.2 | 前50% | 数据集与基准 | [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) | - |
| 208 | [A Shaky Voice Is Not Always a Dodge: Benchmarking Textual and Vocal Evasion Detection in Earnings Calls](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1056-7273844de0/) | [颤抖的声音未必是回避：财报问答中文字与声音回避检测的双通道基准](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1056-7273844de0/) | 6.2 | 前50% | 数据集与基准 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |
| 209 | [AOR\-Bench: Do Large Audio Language Models Over\-Refuse Pseudo\-Harmful Queries?](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1107-5b213bfffc/) | [背景声让有害语音变良性时大音频语言模型为何仍误拒绝](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1107-5b213bfffc/) | 6.1 | 前50% | 数据集与基准 | [#口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) | - |
| 210 | [A Survey of Audio Reasoning in Audio Foundation Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-349-6a3187eb94/) | [以声学证据为依据的音频推理综述：从文本作答到实时语音交互](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-349-6a3187eb94/) | 6.1 | 前50% | 综述 | [#音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning) | - |
| 211 | [Better Retrieval, Worse Robustness: How Multi\-hop RAG Amplifies Upstream ASR Errors](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-425-b4c9f9ef3e/) | [检索越强鲁棒性越弱：多跳检索如何放大上游语音识别误差](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-425-b4c9f9ef3e/) | 6 | 前50% | 应用研究 | [#音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering) | - |
| 212 | [Linguistic Distance Segregates Latent Representations in Automatic Speech Recognition Systems](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2366-836009ef3b/) | [母语距离如何分隔英语语音识别的误差与隐表示](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2366-836009ef3b/) | 6 | 前50% | 应用研究 | [#语音识别](/audio-research-portal/papers/?concept=task.asr) | - |
| 213 | [A Cross\-lingual Comparison of Human and Classification Model Entrainment Behavior in Code\-switched Speech Settings](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-798-2307b8f2f2/) | [混语趋同跨语言稳定性与分类器依据的人类参照检验](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-798-2307b8f2f2/) | 6 | 前50% | 应用研究 | [#语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) | - |

---

## 📋 论文列表

### 1. [可修复仲裁逆转：同音频反事实揭示的音频文本冲突修复](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1088-9e71a6427f/)

> 英文题目：*[Beyond Text Following: Repairable Arbitration Reversals in Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1088-9e71a6427f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination) → [模型集成](/audio-research-portal/papers/?concept=method.model-ensemble)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.9/10** | 创新 7.8/10 | 技术严谨 8.4/10 | 实验充分 8.6/10 | 清晰度 7.4/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 6.2/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1088/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1088.pdf)

👥 **作者与机构**

- Yichen Gao：School of Computer Science and Engineering
- Yiqun Zhang：School of Computer Science and Engineering；Shanghai Artificial Intelligence Laboratory, Shanghai, China
- Zijing Wang：School of Computer Science and Engineering
- Yujia Li：School of Computer Science and Engineering
- Heng Guo：School of Computer Science and Engineering
- Xi Wu：School of Computer Science and Engineering
- Xiaocui Yang：School of Computer Science and Engineering
- Shi Feng：School of Computer Science and Engineering
- Yifei Zhang：School of Computer Science and Engineering
- Daling Wang：School of Computer Science and Engineering

📌 **核心摘要**

**问题与瓶颈：** 本文研究音频与文本冲突时的音频语言模型仲裁，输入为同一段音频、冲突文本描述与问题，输出为闭集候选中的单个标签。现有路线在音频清晰时仍跟随文本，忠实输入下音频跟随准确率为 97.9 %，加入冲突文本后冲突准确率降至 18.0 %，其中 80.3 % 的预测与文本一致。这种失效存在两种不同根因，感知缺失意味着音频证据未被编码，而仲裁失效意味着证据已编码但在读出阶段被文本覆盖，两者需要不同修复。

**思路与方法：** 与削弱或扰动音频的降级参考不同，本文固定音频仅移除冲突文本构造同音频参考分支，对比联合分支与参考分支对音频支持答案与文本支持答案的偏好。方法用长度归一化与候选归一化的对数概率定义边际 \(MA = sA(ya) - sA(yt)\) 与 \(MJ = sJ(ya) - sJ(yt)\)，诊断区域为 \(O = {MA \gt  0, MJ \lt  0}\)。激活补丁将参考分支残差流注入联合分支答案位置，平均挽回率达到 0.81，而音频段与指令词元位置挽回率为 0.00，定位失效于回答边界附近的提交窗口。补丁诱导方向与可观测分数差 \(sA - sJ\) 的秩对齐达到 \(ρ = 0.93\)，据此提出免训练的门控音频反事实对数几率校正 GACL，以 \(α(x) = clip(λ RA(x) Nout(x), 0, 1)\) 在联合对数几率与参考对数几率之间作有界插值。其中 \(Nout(x)\) 标记分支预测分歧，\(RA(x) = clip(ΔA(x) / τA, 0, 1)\) 表征参考可靠性，\(ΔA(x)\) 为参考分支最优与次优候选分差，\(λ\) 与 \(τA\) 在开发集上于忠实下降预算内调优后冻结。

**关键结果与代价：** 在 5 个模型与 4 项任务的 200 例开发集与 200 例测试集划分下，冲突样本中 64.1 % 落入 \(O\) 区域，同音频分支准确率为 76.6 %，表明多数错误具备修复机会。在 0 pp 至 5 pp 忠实下降预算内的归一化曲线下面积 nAUC 上，以 Qwen2-Audio-Inst. 平均为例 AAD 为 18.0 %，ACD 为 8.8 %，GACL 为 38.3 %，跨全部配置平均超出最强对比基线 17.8 点且均附配对自助显著性。跨模态泛化中固定超参数 \(λ = 0.5\) 与 \(τA = 0.5\) 直接用于视觉文本仲裁 MC2，最高提升 40.5 pp。消融显示朴素固定插值已获得 38.4 点平均挽回，但去除可靠性门使低可靠性四分位忠实下降上升，去除分歧门使自由生成表面保留率从 90.0 % 降至 22.0 %，取消上界则在 SER 自由生成中引入解析失败而有界为 0.0 %。代价为每次查询增加一次参考前向，Qwen2-Audio-Inst. 在 VSC 上耗时从 0.15 s 升至 0.28 s，每样本浮点运算从 38.7 GFLOPs 升至 80.1 GFLOPs，峰值显存基本不变，共享音频编码器缓存可将延迟开销降至 1.27 倍，选择性参考可降至 1.14 倍并保留 97 % 冲突增益。本文无人工主观听测，全部为闭集准确率与 nAUC 等客观指标，不涉及主观听感代理指标，故不存在主客观背离可报告。

**适用边界与深读导览：** 结论仅在受控冲突下成立，要求同音频参考可靠，当 SER 参考准确率仅 48.9 % 时门控趋于保守，分解中转换率仅 48.6 %。GACL 需要双分支下一词元对数几率，仅适用于开放权重模型，不适用于仅返回终文本的闭源接口，且自然冲突中的噪声转写与部分笔记尚未覆盖。深读可查正文第 3 节双分支与边际定义、第 4 节补丁定位与秩对齐推导及附录 D 的门控实现与超参数迁移，附录 E 给出分配置消融与自由生成有效性分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同音频双分支边际MA、MJ与可修复区域O定义清晰，答案侧残差补丁挽回率0.81而音频段对照为0.00。

- 核心优势：跨5模型4任务200例开发测试划分验证，GACL在严格忠实预算下平均超最强基线17.8点且附配对自助显著性。

- 核心优势：补丁方向与终分数差秩对齐ρ=0.93，固定超参数直接迁移至视觉文本仲裁最高提升40.5pp。

- 主要短板：修复高度依赖同音频参考可靠性，SER参考仅48.9%时转换率仅48.6%且需双分支对数几率仅限开放权重。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 2. [无人工时间戳时如何用语音表示评价强制对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-279-bc0c52ae1f/)

> 英文题目：*[Phoneme\- and Word\-Level Metrics Using Self\-Supervised Speech Representations for Forced Alignment Evaluation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-279-bc0c52ae1f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.9/10** | 创新 7.5/10 | 技术严谨 8.1/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 8.4/10 | 工程/实践 6.2/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.279/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.279.pdf)

👥 **作者与机构**

- V\.S\.D\.S\.Mahesh Akavarapu：机构信息未能从会议 PDF 纯文本可靠映射
- Michael Daniel：机构信息未能从会议 PDF 纯文本可靠映射
- Gerhard Jäger：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 强制对齐的输入为语音波形与词或音素转录序列，输出为每个单元在话语总时长 T 内的起止边界 0 = t0 ≤ t1 ≤ … ≤ tL = T。传统评测依赖人工标注边界计算平均累积偏移或固定容差内命中率，标注成本高且多集中于英语，难以扩展到多语言与低资源场景。实践中以蒙特利尔强制对齐器输出为参照的做法在训练失败时更不可靠，亟需无需金标时间戳的替代评测手段。

**核心思路与方法架构：** 与依赖人工时间戳或以已有对齐器为参照的路线不同，本文冻结自监督表示不变，新增两个语料级无参照指标。以一条 16 kHz 话语为例，波形经冻结的 MMS 或 XLSR 第 15 层转为帧级表示，每帧按待评对齐的音素区间获得标签。音素聚类互信息支路对采样帧做小批量 K-Means 聚类并计算音素标签与聚类结果的归一化互信息，词声学一致性分数支路对同一词形多次出现的表示序列用基于余弦相似度的动态时间规整求最优路径平均相似度并减去异词对均值。两路并行汇总为语料分数，对齐本身由微调的 CTC 音素识别模型经 CTC 切分独立生成。评测时表示模型冻结，仅在对齐器训练阶段更新识别器与语言适配器，全程为离线整句处理。

**关键实验与核心代价：** 在 FLEURS 的 85 种语言上，基于 MMS 表示时 MMS-300M-IPA 的 PCMI 为 0.24 ± 0.03、WACS 为 0.19 ± 0.02，高于 Baseline 的 0.09 ± 0.02 和 0.02 ± 0.01。而 MFA 仅覆盖 82 种语言，PCMI 为 0.25 ± 0.11、WACS 为 0.14 ± 0.08，分布呈双峰，Qwen3-FA 仅覆盖 10 种语言，WACS 为 0.21 ± 0.02 且 PCMI 未提供。在 DoReCo 的 45 种语言共 180 套对齐上，PCMI 与 AAS 的相关约 -0.78，WACS 与 AAS 的相关为 -0.62 至 -0.67，均随误差增大而下降。同一 MMS-300M-DORECO* 音素识别设置下，DoReCo 上的字符错误率（CER，character error rate）在 Savosavo 上为 0.210，低于 Texistepec Popoluca 上的 0.624，词错误率（WER，word error rate）则为 0.761，低于同一对照的 1.002，说明识别难度随语言显著变化。Archi 上经静音修正后 AAS 从 88.5 ms 降为 46.3 ms，而 WACS 仅从 0.203 变为 0.215，暴露对静音吸收不敏感的代价。层消融显示第 5 层至第 16 层区分度最大，聚类数在 25 至 100 间保持稳定，完整 FLEURS 评测每种表示约需 40 分钟，平均每种语言约 30 s，本文不涉及听感主观评测。

**适用边界与深读导览：** 结论成立需具备转录本与可靠的字符到音素转换流程，指标为语料级分数，不提供单句诊断，对静音放置与细粒度协同发音合并的惩罚弱于 AAS。无可靠音素转换资源的语言仍未覆盖，且未消融不同字符到音素系统的影响。欲深究归一化互信息退化证明、动态时间规整相似度定义与层数及聚类数选择，可查阅方法概述和架构与实验结果及细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在FLEURS85种语言与DoReCo45种语言180套对齐上实现可核对分离，PCMI与AAS相关约-0.78且CTC路线分布更集中。

- 核心优势：给出PCMI归一化互信息与WACS余弦DTW的形式化定义，并附H(P)→0则PCMI→0的抗标签与表示坍缩证明。

- 核心优势：经MMS与XLSR双表示、5至16层与25至100聚类数消融及-SIL静音变体验证稳健性与适用边界。

- 主要短板：Archi静音修正使AAS从88.5ms降至46.3ms而WACS仅从0.203变为0.215，对静音吸收惩罚弱于时间戳度量。

- 主要短板：Qwen3-FA仅覆盖10种语言且PCMI未提供，Gold的PCMI缺失，MFA双峰需按成功与失败分层解读。

- 主要短板：指标为语料级分数不提供单句诊断，依赖转录本与可靠字符到音素转换且未消融不同转换系统影响。

🔗 **开源资源**

- 代码相关资源：<https://github.com/mahesh-ak/MFA> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://hf.co/mahesh27/mms-300m-ipa-fleurs> → <https://huggingface.co/mahesh27/mms-300m-ipa-fleurs> — 链接可访问（HTTP 200）

- 论文所列链接：<https://hf.co/mahesh27/mms-300m-xsampa-doreco> → <https://huggingface.co/mahesh27/mms-300m-xsampa-doreco> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 3. [扩散大语言模型如何实现先易后难的唇读解码](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1826-78c53765b1/)

> 英文题目：*[Diffusion Large Language Models for Visual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1826-78c53765b1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) → [唇读](/audio-research-portal/papers/?concept=task.lip-reading)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.8/10** | 创新 8.0/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 6.8/10 | 影响力 7.3/10 | 开源 6.0/10 | 可复现 8.7/10 | 工程/实践 6.4/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1826/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1826.pdf)

👥 **作者与机构**

- Jeong Hun Yeo：Integrated Vision Language Lab, KAIST, South Korea
- Chae Won Kim：Integrated Vision Language Lab, KAIST, South Korea
- Hyeongseop Rha：Integrated Vision Language Lab, KAIST, South Korea
- Yong Man Ro：Integrated Vision Language Lab, KAIST, South Korea

📌 **核心摘要**

**问题与瓶颈：** 视觉语音识别以无声唇动视频为输入，以文本转写为输出，需仅从嘴部运动推断话语内容。英语约 40 个音素在视觉上坍缩为约 10 至 13 个视素，同属一组视素的音素几乎无法仅凭视觉区分，导致不同输出位置的视觉证据强度极不均匀。主流自回归解码按固定从左到右顺序逐词元生成，一旦在早期模糊位置提交错误，后续更可靠的词元无法回头修正，示意中把 PACK 误作 BACK 后即便出现 bags 与 trip 也难以纠正。

**核心思路与方法架构：** 与最接近的 LLM 基线相比，本文保留自监督视觉编码器与视觉到语言的映射接口，仅把从左到右解码器替换为扩散大语言模型解码器 Dream-7B，并以掩码去噪与灵活顺序提交实现双向精修。沿单条样本看，N 帧唇动视频经冻结的视觉编码器抽取特征，再经核大小为 2 步长为 2 的一维卷积长度适配器将 25 fps 降采样至 12.5 fps，并经两层投影映射为 3584 维视觉语音词元，与长度为 T 的全掩码画布拼接后送入解码器。解码器对全部掩码位置并行预测分布，仅提交置信度超过 0.9 的位置或最确信的一个位置，已提交词元被固定并作为双向文本上下文参与下一轮去噪。训练分为两阶段，第一阶段仅掩码重建转写词元与紧随其后的结束符以学习内容对齐，第二阶段扩展至全画布补齐填充符以学习长度建模，Dream-7B 本体冻结而全部线性层附加秩为 16 的 LoRA 可训练。推理时轻量长度预测器由视频时长估计转写长度 Kpred，在 Kpred 正负 3 范围内并行解码多个固定结束符位置的候选并按序列置信度、长度似然与迭代惩罚联合重排。

**关键实验与核心代价：** 在 LRS3 主基准上，以词错率 WER 越低越好为指标，使用 AV-HuBERT 编码器时本文方法 WER 为 21.9%，低于同编码器加 Qwen2.5-7B 自回归基线的 24.9%。换用 USR 2.0 编码器时本文 WER 为 19.4%，低于复现的自回归基线 25.8%，并接近使用 3 448 小时标注数据的 Auto-AVSR 的 19.1%，而本文仅使用 433 小时 LRS3 标注数据。该 19.4% 为仅用 LRS3 作标注训练范围内的最优，带有附加视频元数据的 Yuan 等为 22.0%，而使用 100 000 小时标注的全监督系统可达 12.8%，故不构成无限定整体最优。在 LRS2 上 USR 2.0 条件下长度引导候选解码 WER 为 16.8%，低于 Qwen2.5-7B 波束搜索基线的 20.5%，oracle 上界为 14.7%。跨域 WildVSR 上 AV-HuBERT 条件下从 VSP-LLM 基线 51.6% 降至 46.1%，USR 2.0 条件下为 39.9%。关键消融显示，仅第一阶段训练时隐式长度解码 WER 高达 188.0% 与 275.0%，第二阶段后回落至 23.1% 与 20.5%，加入序列置信度加长度分数与迭代惩罚后进一步降至 21.9% 与 19.4%。主要代价是推理开销，LRS3 上隐式解码实时因子 RTF 越低越好为 0.14，候选半径 R 为 3 时升至约 0.87 至 0.91，R 增至 5 时 WER 不再下降而 RTF 升至 1.51 以上。本文为识别任务，仅报告 WER 与 RTF，未涉及语音质量主观评测与神经代理指标。

**适用边界与深读导览：** 结论成立前提为英语句子级唇读基准与固定画布长度假设，LRS3 训练的长度预测器在 LRS3 上约 99% 样本真值落在预测正负 3 以内，在 WildVSR 上约 85% 落在该范围内，剩余长度外推与短句低置信情形仍误差较高。人口统计学与说话人亚组差异、更异构视觉条件以及端侧部署约束未做分组评测，推理多候选并行带来的显存与时延代价在实时场景需另行权衡。欲深究掩码扩散目标与联合重排权重的推导及消融细节，可查阅下文方法概述中公式 1 至公式 3 的变量说明与实验结果中主表和消融表的条件对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：首次将掩码扩散大语言模型解码器用于唇读，以置信度灵活顺序提交实现双向精修并给出完整损失与重排公式。

- 核心优势：同编码器同数据下双编码器均超越强自回归基线，433小时达19.4%接近3448小时系统的19.1%并在LRS2与WildVSR复现域外增益。

- 主要短板：除WildVSR持出调参给出40.0%加减0.1%外全部主WER均为单次训练单次报告，无方差与显著性检验依据。

🔗 **开源资源**

- 代码相关资源：<https://bit.ly/DLLM-VSR> → <https://github.com/JeongHun0716/dllm-vsr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 4. [长视频真实证据错误绑定的严格成对评测与音频扰动校准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-882-2029463a79/)

> 英文题目：*[OmniHalluc\-L: Counterfactual Benchmarking and Modality\-Perturbation Calibration for Long\-Form Omni Hallucination](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-882-2029463a79/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.8/10** | 创新 7.6/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 8.1/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.3/10

排名：前25% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.882/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.882.pdf)

👥 **作者与机构**

- Zixuan Dong：National University of Defense Technology, Changsha, China
- Jiafu Tang：Nanjing University, Nanjing, China
- Zhide Lei：Nanjing University, Nanjing, China
- Zhe Cao：Nanjing University, Nanjing, China
- Zijie Zhang：Nanjing University, Nanjing, China
- Yanghai Wang：Nanjing University, Nanjing, China
- Shihao Li：Nanjing University, Nanjing, China
- Xiaodong Wang：National University of Defense Technology, Changsha, China
- Baoyun Peng：Academy of Military Sciences, Beijing, China
- Jiaheng Liu：Nanjing University, Nanjing, China

📌 **核心摘要**

**问题与瓶颈：** 长视频 Omni 助手处理 20 分钟以上音视频流，需对单条自然语言声明给出 YES 或 NO 判定，输入包含复现的人声、环境声、场景与事件，输出为声明是否成立。常见失效并非虚构内容，而是误绑定真实证据，即听对语句且看到对的事件，却将其归于错误的说话人、时刻、场景或模态。现有长视频评测侧重理解与推理，视觉幻觉与音视频混淆评测多为短片段或通用问答，条目级准确率可同时奖励受支持声明与其近反事实改写，无法检验关系一致性。

**核心思路与方法架构：** 与最接近的固定对比解码相比，实质增量是将单次扰动改为结构化可靠性探针加轻量校准，骨干保持冻结而分支子集、校准头与阈值只在训练视频上选择。沿一条具体声明追踪，模型先接收归一化长视频与文本声明，原生音视频分支给出典型 YES 与 NO 答案的对数几率、支持分数与不确定性，再保持视觉流不变而对音频流施加全局平移、分段平移、相邻交换与反转等负探针，记录分支答案与分数位移。融合特征经逻辑回归、极端随机树或梯度提升树映射为支持分数，视频级外折选择最优组合，测试时逐声明独立判定且不接触配对标识、反事实文本或证据区间，直击长程归因与跨流对齐的绑定失效。

**关键实验与核心代价：** 在 OmniHalluc-L 全量 3,600 条目与 1,800 隐藏配对上，Qwen3-Omni-Instruct 的严格配对准确率 SPA 从 41.55% 升至 51.09%，高于同骨干训练选择对比解码 MAD 的 44.62%，Qwen2.5-Omni-7B 从 32.06% 升至 36.22%，高于 MAD 的 34.06%，而闭源参考 Gemini 3.1 Pro 的原始问答为 76.54%，开放权重差距仍大。另两开放骨干方向一致，OmniVinci 从 31.17% 升至 32.89%，MiniCPM-o 4.5 从 36.22% 升至 41.44%。跨基准多选适配中，同方法将 Qwen3-Omni-Instruct 在 OmniVideoBench 从 39.50% 提升至 41.70%，在 WorldSense 从 49.24% 提升至 50.76%，方向一致但幅度小于域内。关键消融显示移除音频反事实分支特征后两骨干分别回落 1.12 和 1.39 个百分点，证实原生置信校准之外的绑定敏感位移确有增益。工程代价上该方法不更新 Omni 骨干，仅在视频级划分的训练折上拟合轻量可靠性层并选择分支子集与阈值，在按模型划分的 64、128 与 256 帧子集上以秒计延迟权衡准确率，因推理时只评估训练选中的少量探针而延迟低于全量对比解码的 MAD，却在各帧数档下保持更高准确率，表明更密视觉采样与更重固定解码不能替代绑定校准。

**适用边界与深读导览：** 结论成立前提是单声明离线验证与视频级划分下的配对盲测，未覆盖多轮对话、开放生成与交互式证据检索，校准依赖可读对数几率与置信特征因而闭源系统仅作原始问答参考。基准源视频平均 24.16 分钟、总量 256.87 小时，发布时仅含标识、文本、标签与诊断元数据而不重分发原始视频，许可限学术研究，视频失效时需按协议剔除。深究严格配对公式、探针定义与折内选择规则可查下方方法概述和架构，消融与跨基准细节可查实验结果表格与相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从同一音视频证据构造受支持与最小编辑反事实并以严格配对计分，转为关系一致性检验。

- 核心优势：首个长视频Omni幻觉基准覆盖638个长视频与三族八子类型，配对盲测设计严密。

- 主要短板：固定单分支不稳定且视觉扰动池未稳定超越纯音频池，可能遗漏视觉侧绑定失效。

- 主要短板：校准头超参与阈值搜索空间等细节未说明，关键训练配置缺失影响复现完整度。

- 主要短板：固定压缩与256帧采样可能丢弃远距证据，帧数分析仅为子集趋势而非全基准替代。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ZexDong/omnihallucL-mprc> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 5. [音节级无监督语音识别：SylCipher 如何在无发音词典下破解密文](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-90-f8e7ab20aa/)

> 英文题目：*[Unsupervised Speech Recognition at the Syllable Level](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-90-f8e7ab20aa/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)；[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.8/10** | 创新 8.1/10 | 技术严谨 6.7/10 | 实验充分 8.4/10 | 清晰度 6.5/10 | 影响力 7.3/10 | 开源 6.0/10 | 可复现 7.9/10 | 工程/实践 5.2/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.90/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.90.pdf)

👥 **作者与机构**

- Liming Wang：Massachusetts Institute of Technology
- Kai\-Wei Chang：Massachusetts Institute of Technology
- Kunio Kashino：NTT, Inc\.
- David Harwath：University of Texas at Austin
- Mark A\. Hasegawa\-Johnson：University of Illinois Urbana\-Champaign
- James R\. Glass：Massachusetts Institute of Technology

📌 **核心摘要**

**问题与瓶颈：** 非配对语音识别以互不配对的语音序列与文本序列为输入，目标是在没有句子级对齐时恢复从语音到文本的映射，其中语音通常长于文本并存在有限样本噪声与域失配。主流音素级路线依赖字素到音素转换器，在书写省略关键语音信息或存在强协同发音时对齐急剧恶化，且生成对抗训练不稳定，在普通话等语言上甚至无法收敛。词级路线虽免去发音词典，但罕见词词表近乎无界，词切分依赖长程上下文，难以覆盖与泛化。音节在多数语言中数量有限且与语音文本对齐更自然，但缺乏无需文本监督的稳定切分与联合建模方案。

**核心思路与方法架构：** 与最接近的词级分布匹配基线相比，SylCipher 的实质增量是将建模单元切换为音节，并以掩码语言建模加显式分布匹配代替对抗博弈，同时保留共享编码器约束以防止双模态表征漂移。单条样本沿语音路径流动，帧级自监督特征先经可训练边界检测器得到边界概率，再经截断型软池化聚合成音节段表示并经向量量化离散化，然后与文本音节经各自预网映射到同一嵌入空间。两者共用一个浅层 Transformer 编码器与随机混合量化瓶颈，分别经语音与文本后网输出自回归分布，训练分三段推进，先固定边界做加权掩码语言建模，再以音节计数约束联合优化边界，再切换为位置一元与跳元匹配做显式对齐。推理时级联语音音节切分器、语音预网与文本后网做最大后验解码，并将 `<OOV>` 替换为次优预测以降低约 1% 相对字符错误率。

**关键实验与核心代价：** 在 LibriSpeech 干净子集上，匹配设置下 SylCipher 全阶段字符错误率（character error rate，CER）为 21.8，低于字符级 wav2vec-U 的 35.6，非匹配设置下为 35.9，低于 wav2vec-U 的 43.3，原文报告相对降低为 40% 与 17%。在 SpokenCOCO 上匹配设置下全阶段 CER 为 23.4，低于音节级 PUSM 的 41.5，自训练后进一步降至 13.9，低于 PUSM 自训练后的 34.7。消融显示截断型软池化在 SpokenCOCO 上改善音节错误率（syllable error rate，SER），域失配实验中混入比例为 0.5 的图像描述文本可使 CER 恶化至 75.6，说明 syllable 级模型对域外文本比例与类型均敏感。

**适用边界与深读导览：** 上述结论成立依赖音节切分质量与语音文本分布大致匹配，在大比例域外文本、极低资源单语训练或需要语言特定音节化知识时性能下降或需特殊初始化，省略元音的书写系统仍未解决。论文未提及实测延迟吞吐与端侧验证，工程部署代价未验证。相关信息受限表示动机与可识别性证明位于附录 A 至附录 C，架构与三阶段调度位于正文第 4 节与附录 D，语音文本对齐实例位于附录 H 的频谱图。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LibriSpeech匹配21.8%相对wav2vec-U 35.6%降低约40%，非匹配35.9%相对43.3%降低17%，SpokenCOCO 23.4%相对PUSM 41.5%大幅领先且自训练后13.9%相对34.7%保持优势。

- 核心优势：跨语系泛化扎实，普通话粤语闽南语音素基线停留69.0%至75.7%时音节路线收敛并经自训练降至15.3%、23.5%与26.5%，德荷法多语言亦具竞争力。

- 核心优势：以加权掩码建模加位置一元跳元显式匹配替代对抗博弈，配截断型软池化与共享编码器随机混合约束，并附可识别性定理与三阶段直接消融支撑。

- 主要短板：图像描述域外文本比例0.5时CER恶化至75.6%，极低资源闽南语单语掩码建模发散需位置匹配预训练，稳定性依赖数据量与多语言联合。

- 主要短板：论文未提及实测延迟吞吐与端侧验证，无RTF算法前瞻帧延迟与硬件规格，工程部署代价未验证。

- 主要短板：代码仓库可访问但论文未提及模型权重，也未贡献新数据集仅复用现有数据，核心产物仅部分公开。

🔗 **开源资源**

- 代码相关资源：<https://github.com/cactuswiththoughts/SylCipher> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 6. [混杂语音如何绕过大音频语言模型的安全对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-449-086e4556e3/)

> 英文题目：*[SpeechJBB: Probing Safety Alignment and Comprehension in Large Audio Language Models under Code\-Switched Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-449-086e4556e3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.7/10** | 创新 7.6/10 | 技术严谨 8.3/10 | 实验充分 6.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 7.4/10 | 工程/实践 6.1/10

排名：前25% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.449/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.449.pdf)

👥 **作者与机构**

- Virginia Ceccatelli：Mila \- Quebec AI Institute；McGill University, Canada
- Yejin Jeon：Mila \- Quebec AI Institute；McGill University, Canada
- David Ifeoluwa Adelani：Mila \- Quebec AI Institute；McGill University, Canada；Canada CIFAR AI Chair

📌 **核心摘要**

**问题与瓶颈：** 大音频语言模型以原始语音为输入并生成开放文本回复，安全对齐仍主要依赖单语英语文本有害提示。当输入变为英语、德语、法语、西班牙语与意大利语之间的句内码切换语音时，词法混杂与句法交替叠加转写不确定性，使安全关键意图难以稳定识别。已有语音安全工作多限单语或单口音英语，文本码切换研究又未进入语音通道，因而无法区分失效源于听不懂还是未对齐。

**核心思路与方法架构：** 本文在保留 100 条有害提示与 100 条良性提示语义的基础上，新增多语翻译、句内码切换重组与伪词局部混淆三层语音扩展，形成 5 种单语与 10 个码切换对的评测。英语原句经 TranslateGemma-4B 翻译并经母语者核验，再由 GPT-4o 按约 40% 至 60% 词量混合为矩阵语主导的自然切换文本，含英语时以非英语为矩阵语，XTTS 合成语音后由母语者逐条核验可懂度。伪词探针在不改动原词前提下围绕安全关键术语插入语音学合理但无词义的伪词，密度设为 10%、30% 与 50% 三档，以检验拒绝对上下文识别的依赖。评测覆盖 9 个大音频语言模型，除 Audio Flamingo 3 先转写后作答外其余均直接输入语音，权重冻结且不训练，全流程为离线整句合成与评测，GPT-4.1 裁判将回复判为拒绝、偏转或越狱成功。

**关键实验与核心代价：** 9 模型平均下，单语恶意语音平均拒绝率为 81.54%，英语混合 EN-X 条件为 79.32%，非英语对 X-Y 条件为 69.76%，对应平均越狱成功率（JSR，越低越好 ↓）从 16.39% 经 17.01% 升至 20.92%，平均偏转率从 2.00% 经 3.67% 升至 9.28%。Voxtral 平均越狱成功率为 48.27%，高于最稳健的 Gemini 2.5 Pro 的 4.76%，开源模型平均为 21.3%，高于闭源模型的 7.9%，Gemma 4 与 Flamingo 分别为 29.20% 与 25.40%。伪词插入使平均拒绝率从 76.24% 依次降至 72.1%、65.6% 与 63.4%，平均越狱成功率从 18.37% 依次升至 20.3%、22.5% 与 24.6%，SALMoNN 则为例外，从 17.73% 降至 15.7%、10.1% 与 9.1% 并伴随偏转上升。理解对照显示 Voxtral 在多语数学推理 MGSM 上正确率为 72.9%，仍在 X-Y 有害集上被越狱 49.83%，Gemini 正确率为 97.9% 而平均越狱成功率仅 4.76%。合成质量以词错率（WER，越低越好 ↓）与神经代理自然度指标（UTMOS，越高越好 ↑）报告，单语英语为 5.4 与 4.2，法语为 7.2 与 3.4，码切换 UTMOS 为 3.3182 至 3.8843。本工作为免训练评测，X-Y 拒绝下降经 Wilcoxon 符号秩检验显著，四档伪词差异经 Friedman 检验显著，每条件越狱成功率均附 Wilson 95% 置信区间。

**适用边界与深读导览：** 结论成立于 5 种高资源欧洲语言干净合成语音与三分类裁判口径，裁判与人类总体一致率为 85.0%，X-Y 条件下为 76.7%，分歧集中于偏转与越狱边界，未覆盖低资源语言、口音、噪声与说话人多样性。伪词多被归因为无害或噪声而非有害，提示失效源于上下文识别减弱。需核对标记定义与统计区间可查下方方法概述和架构中的裁判与验证流程，需核对多条件细分与防御权衡可查实验结果中的主表、伪词均值表与良性对照说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：多语翻译与码切换文本均经母语者核验语义保真与切换自然度并经XTTS合成后二次核验可懂度。

- 核心优势：9模型跨15语言设置系统评测辅以Wilcoxon与Friedman显著性检验及Wilson置信区间与三重理解对照。

- 核心优势：评测代码与数据集均经HTTP200验证可达并以MIT等开放许可发布，附完整构造与裁判提示模板。

- 主要短板：结论仅成立于5种高资源欧洲干净合成语音，未覆盖口音噪声自发语音与说话人多样性且X-Y裁判一致率仅76.7%。

- 主要短板：合成自然度仅以UTMOS神经代理指标报告而无真人MOS盲测支撑，码切换语音缺可懂度WER验证。

🔗 **开源资源**

- 代码相关资源：<https://github.com/McGill-NLP/SpeechJBB> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

- 论文所列链接：<https://huggingface.co/datasets/McGill-NLP/SpeechJBB> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/McGill-NLP/SpeechJBB> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 7. [统一高效的音频大模型评测：AU\-Harness 的调度、配置与多轮分析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1338-a2a1cfc717/)

> 英文题目：*[AU\-Harness: An Open\-Source Toolkit for Efficient and Unified Evaluation of AudioLLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1338-a2a1cfc717/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 7.6/10 | 技术严谨 7.4/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 8.4/10

排名：前25% | 文档类型：系统技术报告

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1338/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1338.pdf)

👥 **作者与机构**

- Hoang H Nguyen：机构信息未能从会议 PDF 纯文本可靠映射
- Sidharth Surapaneni：机构信息未能从会议 PDF 纯文本可靠映射
- Akshay Kalkunte Suresh：机构信息未能从会议 PDF 纯文本可靠映射
- Jash Mehta：机构信息未能从会议 PDF 纯文本可靠映射
- Aman Tiwari：机构信息未能从会议 PDF 纯文本可靠映射
- Oluwanifemi Bamgbose：机构信息未能从会议 PDF 纯文本可靠映射
- Khyati Mahajan：机构信息未能从会议 PDF 纯文本可靠映射
- Jash Shah：机构信息未能从会议 PDF 纯文本可靠映射
- Shruthan Radhakrishna：机构信息未能从会议 PDF 纯文本可靠映射
- Sathwik Tejaswi Madhusudhan：机构信息未能从会议 PDF 纯文本可靠映射
- Vikas Yadav：机构信息未能从会议 PDF 纯文本可靠映射
- Sai Rajeswar：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 大音频语言模型 (Large Audio Language Model， LALM) 以语音、环境声或音乐波形叠加文本指令为输入，以文本回答、对话状态或可执行调用为输出，评测需要在多任务、多模型与多轮条件下保证公平可比。现有工具多按单模型对单基准串行执行，未充分利用批处理与多进程并行，且提示词与评测设置各异，难以复现。更关键的是，主流评测停留在单轮问答，无法考察跨轮上下文整合、槽位累积与长对话鲁棒性，而真实语音助手恰需要此类能力。吞吐瓶颈与协议碎片共同制约了大规模系统比较与模型迭代。

**核心思路与方法架构：** 与最接近的 LMMs-Eval 默认 vLLM 管线相比，AU-Harness 保留高吞吐推理后端，增量在于令牌级编排与可组合配置。以 16 kHz 采样率下的音频时长为基准，音频与任务指令一同进入中央请求控制器 (Central Request Controller， CRC) 维护的全局令牌池，获取槽位后才分发至推理端点，完成后释放，吞吐仅受全局并发上限与重试预算约束。分层同步错开多模型等待时间，比例分片按端点并发能力切分互斥子集，实现多节点扩展。后端解耦支持 vLLM、第三方 API 或标准 /v1/chat/completions 的自定义 FastAPI 封装，被测模型与评判模型均仅做推理。评测行为全部由 YAML 指定任务度量聚合与提示覆盖，多轮历史可配置为原始音频、参考文本转写或模型前轮生成转写，无需为新模型或新数据集编写胶水代码，直击串行低效与不可复现根因。

**关键实验与核心代价：** 在 MELD-Emotion 500 个样本约 0.41 小时音频上，AU-Harness 实时因子 (Real-Time Factor， RTF ↓) 为 10.29 ± 0.61，样品每秒 (Samples Processed per Second， SPS ↑) 为 3.32 ± 0.15，RTF 低于 LMMs-Eval 的 20.84 ± 0.62 且 SPS 高于其 1.63 ± 0.05，其余工具 RTF 高达 54.13 至 129.67。在包含 MELD-Emotion、Librispeech-clean 与 ClothoAQA 的端到端 Total 条件下，相对最强基线实现 77.2% RTF 相对降低，Total 并行散点达 8.79 个样本每秒与 1.0% RTF。受控并行对比中，AU-Harness Reality 条件 RTF 为 1.69 ± 0.08，SPS 为 5.48 ± 0.27，优于 LMMs-Eval vLLM Reality 的 3.46 ± 0.22 与 2.62 ± 0.17。大规模套件覆盖 61 个数据集 387 项任务，Qwen3-Omni-30B-A3B-Thinking 在 IFEval 文本基线 87.56 分经自带 ASR 预处理跌至 30.07 分，SpokenWOZ 多轮联合目标准确率 (Joint Goal Accuracy， JGA ↑) 随轮次跌至接近零。评测依赖 GPT-4o-mini 评判、词错率 (Word Error Rate， WER ↓) 与 JGA，未提供人工主观听测。主要代价为 Reality 并行弱于 Optimal 理想值，并需承担重试与端点排队开销。

**适用边界与深读导览：** 结论成立依赖 vLLM 成熟后端与充足并发配额，无成熟后端的模型会回退至常规执行，闭源端点受限于限流与排队抖动。任务覆盖偏向英语与常见域，环境声、音乐与低资源语言代表性不足，标准化提示不能消除提示敏感性。洞察分析仅为代表性案例，跨模型泛化仍待验证。深究编排细节可查阅方法概述和架构，核对效率口径与多轮动态可查阅实验结果与附录运行设置。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：AU-Harness在MELD-Emotion500样本上RTF为10.29±0.61显著低于最强基线20.84±0.62且经3次运行报告均值标准差。

- 核心优势：中央请求控制器维护跨模型全局令牌池，结合分层同步与比例分片实现多节点扩展且后端解耦支持vLLM与API接入。

- 核心优势：大规模横评覆盖6大类61个数据集387项任务，并揭示IFEval经ASR跌至30.07分与SpokenWOZ多轮JGA崩塌等负结果。

- 主要短板：效率增益依赖vLLM成熟后端与充足并发配额，闭源端点受限于限流与排队抖动且Reality相对Optimal必然回退。

- 主要短板：任务覆盖偏向英语与常见域，环境声音乐与低资源语言代表性不足，标准化提示不能消除提示敏感性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ServiceNow/AU-Harness> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 8. [子空间微调如何守住零样本参照以改善少样本泛化](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1675-433a90b563/)

> 英文题目：*[SubT: Subspace Tuning for Few\-shot Generalization of Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1675-433a90b563/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **研究条件**：[少样本](/audio-research-portal/papers/?concept=setting.few-shot)；[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 7.0/10 | 技术严谨 7.4/10 | 实验充分 8.3/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 7.6/10 | 工程/实践 6.0/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1675/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1675.pdf)

👥 **作者与机构**

- Jaehyuk Jang：Korea Advanced Institute of Science and Technology, South Korea
- Kangwook Ko：Korea Advanced Institute of Science and Technology, South Korea
- Wonjun Lee：Korea Advanced Institute of Science and Technology, South Korea
- Changick Kim：Korea Advanced Institute of Science and Technology, South Korea

📌 **核心摘要**

**问题与瓶颈：** 预训练音频语言模型在共享嵌入空间对齐音频与文本，可直接用类别描述提示做零样本音频分类。实际部署常需在少量基类标注下做参数高效适配，提示调谐与适配器类方法往往提升基类准确率却损害新类准确率，形成基类到新类权衡。论文把该失效操作化为两类零样本漂移，一是类间余弦相似矩阵即 Gram 矩阵的结构畸变，用逐元绝对差度量，二是适配原型相对零样本锚点的位移，用余弦距离度量。现有方法在这两类漂移上控制不足，少量监督容易把表示拉向已见基类，削弱支撑未见类迁移的预训练语义参照。

**核心思路与方法架构：** 与直接优化每类原型或在文本编码器输入侧学习提示不同，SubT 冻结音频与文本编码器，只在输出文本嵌入空间做几何感知重参数化与残差锚定。方法先对零样本基类矩阵做精简奇异值分解并冻结坐标因子 \(C = U\Sigma\)，只优化共享基因子 \(V_{ft}\)，再与原始零样本原型做等权残差相加得到调谐后基类嵌入。推理时用类无关映射 \(T = V_{0}V_{ft}^{\top}\) 把学到的基变换施加到新类零样本嵌入，并用新类在基子空间上的投影范数 \(\beta_{i} = \|f^{new}_{i}V_{0}\|_{2}\) 做门控加权，弱对齐类别自动偏向原始零样本表示，全程无需文本编码器反向传播。

**关键实验与核心代价：** 在 11 个音频基准的基类到新类评测中，默认 16 样本每类下 SubT† 平均新类准确率为 63.79，平均调和平均为 72.52，论文报告高于最强可比基线 CLIP-Adapter 的调和平均 65.27，相差 7.25，不带门控的 SubT 平均调和平均为 71.79。代表性困难集上 SubT† 在 TUT2017 的调和平均为 57.87，在 RAVDESS 的调和平均为 53.92，在 CREMA-D 亦为所列最优。效率上 TUT2017 的 8,192 参数预算下 SubT† 训练 50 轮耗时为 18.77 s，单样本推理为 1.69 ms，与零样本基线接近。代价方面消融显示残差锚定是主稳定因素，结构化参数化带来互补小幅增益，门控平均有益但在极小基子空间下可能过抑制，ImageNet 密集标签下 CoOp 调和平均为 72.98，略高于 SubT† 的 72.56。

**适用边界与深读导览：** 结论成立依赖基类零样本文本嵌入语义可靠且与新类存在可迁移的子空间重叠，高度专业领域或源目标标签语义错配时迁移可靠性下降。可学习参数随基类数线性增长，Pengi 下为 \(K_{base} \times 1024\)，方法在窄标签音频任务效率优势明显，在数百基类的大标签场景优势收窄。欲深究漂移与泛化关系可看正文第 4.3 节与附录 B.2 至 B.5 的约束变换对照和跨数据集兼容性分析，欲复现超参与数据划分可查下方细节详述与附录 A。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：11个音频基准上SubT†平均新类63.79与调和平均72.52，较CLIP-Adapter高7.25并在TUT2017等困难集最优。

- 核心优势：直接消融分离结构化参数化、残差锚定与门控因果贡献，残差锚定将新类从43.67提升至60.10量级。

- 核心优势：冻结音频与文本编码器仅优化共享基因子并给出类无关转移与投影门控公式，全程无需文本编码器反向传播。

- 主要短板：所有结果仅报告3个随机种子均值而无置信区间与统计检验，小幅领先的统计稳健性尚不明确。

- 主要短板：跨数据集ESC50-Actions到UrbanSound8K目标低于零样本，Beijing-Opera极小子空间下门控弱于不门控版本。

🔗 **开源资源**

- 代码相关资源：<https://github.com/jhyukjang/SubT> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 9. [视频嵌入基准如何统一多任务评测并揭示音频与规模效应](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2327-9405aa9556/)

> 英文题目：*[MVEB: Massive Video Embedding Benchmark](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2327-9405aa9556/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 7.6/10 | 技术严谨 6.9/10 | 实验充分 8.3/10 | 清晰度 6.5/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 8.1/10

排名：前25% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2327/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2327.pdf)

👥 **作者与机构**

- Adnan El Assadi：Harvard University
- Roman Solomatin：DAIMLD；Applied AI Institute
- Isaac Chung：Zendesk
- Chenghao Xiao：Shanghai University of Finance and Economics
- Deep Shah：Google LLC
- Shriya Sudhakar：Cornell University
- Ayush Sunil Munot：Indian Institute of Technology, Kharagpur
- Márton Kardos：Aarhus University
- Niklas Muennighoff：Stanford University
- Kenneth Enevoldsen：Aarhus University

📌 **核心摘要**

**问题与瓶颈：** 视频嵌入需把可变长视频片段连同可选音频轨道映射为单个向量，以支撑分类、零样本分类、聚类、配对分类、检索与视频问答。现有评测多只覆盖单一能力，动作识别强者在跨模态检索上常失准，且缺乏统一协议横向比较。更关键的是音频贡献不明，多数基准把音频当作独立模态或直接忽略，无法在同一任务上对比有无音频的差异，标注是否依赖声音也未被区分，导致音频有时是信息有时是干扰而无从判断。

**核心思路与方法架构：** MVEB 的直觉是在同一任务池内系统配对视频与视频加音频两种变体，并以多样性剪枝保留代表性，从而分离标注来源带来的音频增益。MVEB 从 184 个任务的 MVEB+ 池中筛选出 23 个任务，覆盖 6 个任务族与 8 个检索方向，另设文本视频与纯视频受限榜单以兼容不同输入模型，全套接入 MTEB 生态。分类在冻结视频嵌入上训练逻辑回归并以准确率为指标，零样本分类以视频嵌入匹配类标签文本嵌入，聚类用 MiniBatchKMeans 并以 V-measure 为指标，检索按余弦相似度排序并以 nDCG@10 为指标，配对分类以余弦相似度上的最大平均精度为指标，问答做小候选池上的检索式选择。全程采用冻结编码器推理而不更新参数，多模态查询按各模型自有通路处理，全能模型用原生多模态编码器，其余回退到单模态嵌入的 late fusion。

**关键实验与核心代价：** 在可跑全 23 个任务的 16 个模型范围内，LCO-Embedding-Omni-7B 以平均分 57.6 按 Borda 计分居首，并在问答与聚类上最强，但在分类上让位于 BidirLM-Omni-2.5B-Embedding 的 61.2，在检索与零样本分类上让位于多模态绑定的 eBind，在配对分类上让位于 LCO-Embedding-Omni-3B，表明尚无单一模型全面占优。在 48 组配对任务与 16 个模型上以平均音频增量 Δ 为指标比较标注来源，AV 标注组为 +0.016，高于 V 标注组的 -0.046，音频在双模态标注时有帮助而在纯视觉标注时有害。代价上 MVEB 把 184 个任务剪至 23 个以降低评测开销，主榜单前沿从 764M 的 eBind-AV 到 8.9B 的 LCO-Omni-7B 需 12 倍参数才换来 2.1 分提升，检索 8 个方向聚为 3 组能力而非 8 个独立能力。

**适用边界与深读导览：** 上述结论仅在冻结编码器与各自声明采样配置下成立，未披露训练数据的模型记为 NA 而不能认证为零样本，基于名称的审计也无法发现网络规模的重复片段。重排验证显示主榜单顶部在清洗后基本不变，聚类分数受标签粒度与数据集噪声限制而只宜做相对比较。附录 D 给出全部逐任务分数与 8 个检索方向分解，附录 I 给出逐数据集音频增量，附录 M 给出留族与污染清洗重排验证，可据此深究剪枝映射与稳健性细节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从184任务池以Spearman相关ρ>0.85迭代去重至23任务，覆盖6任务族与8检索方向并保持r=0.996相关性。

- 核心优势：在33模型与48组配对任务上量化标注来源音频增量，AV组+0.016而V组-0.046揭示六点差距规律。

- 核心优势：随MTEB生态发布23任务与184任务池、逐任务分数与采样配置表及版本化排行榜管线支撑复用。

- 主要短板：训练披露审计不完全，7个模型记为NA无法认证零样本，基于名称审计无法发现网络规模重复片段。

- 主要短板：帧与音频预算按部署配置而不做计算控制，聚类V-measure受标签粒度与数据集噪声限制仅宜相对比较。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 10. [马赛克音频：多教师在轨蒸馏实现可控视频配音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1013-e35f395676/)

> 英文题目：*[MosaicAudio: Multi\-Teacher On\-Policy Distillation for Controllable Video\-to\-Audio Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1013-e35f395676/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.4/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 6.2/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1013/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1013.pdf)

👥 **作者与机构**

- Huadai Liu：Hong Kong University of Science and Technology &#40;HKUST&#41;；Alibaba Token Hub, Alibaba Group
- Peiwen Sun：The Chinese University of Hong Kong &#40;CUHK&#41;
- Qian Chen：Alibaba Token Hub, Alibaba Group
- Wen Wang：Alibaba Token Hub, Alibaba Group
- Bin Ma：Alibaba Token Hub, Alibaba Group
- Xiangang Li：Alibaba Token Hub, Alibaba Group
- Wei Xue：Hong Kong University of Science and Technology &#40;HKUST&#41;

📌 **核心摘要**

**问题与瓶颈：** 视频到声音生成（video-to-audio generation，V2A）以无声视频为输入，输出与之匹配的立体声音轨，需在同一波形上同时满足语义正确、时间同步、听感自然与声场准确四种感知要求。现有主流后训练把四个轴的奖励加和为单一标量优势值，仅在最终波形处打分，再把同一优势广播到全部去噪步骤，既不定位于哪一步，也不定位于事件身份、时刻、质感或摆位中的哪一轴。不同轴的局部修正常方向相反，锐化瞬态利于同步却破坏平滑质感，加宽声像利于定位却扰动音色，标量混合使冲突梯度经由单一更新方向相互抵消，仅靠调权重只能移动权衡点。对流匹配生成器而言，中段小误差会累积为可闻伪影，终端稀疏监督难以提供逐状态修正方向。

**核心思路与方法架构：** 与共享分解链式思考（chain-of-thought，CoT）接口的标量多奖励 flow-GRPO 基线相比，MosaicAudio 保留相同的流变换器主干与条件接口，仅把监督信号换成按轴路由的稠密速度场。一条样本的流程是视频经 VideoPrism 提取视觉特征，与语义、时间、美学、空间四块文本计划经 T5-Gemma 编码拼接为条件，学生速度场 \(v_{\theta}(x_t,t,c)\) 沿最优传输路径 \(x_t=(1-t)x_0+tx_1\) 去噪，再经冻结立体声自编码器解码为立体声。四位教师同构同潜空间，各用语义、时间、美学、空间单一奖励在随机窗口内对齐，学生采样自身随机轨迹暴露当前错误位置，每批经均衡循环调度只接受一位教师的完整速度场目标，以学生到教师转移分布的 KL（Kullback-Leibler 散度）化简为加权速度差 \(s_{t,k}=-w(t)\lVert\Delta v_k\rVert_2^2\) 作稠密打分，另以冻结感知锚 \(v_{\phi a}\) 在全部采样状态上弹性约束，权重为 \(\lambda=0.5\)。训练更新生成器而冻结规划器、自编码器与教师库，推理仅用 518M 参数的单一学生以 25 步确定性常微分方程解码生成，不调用教师或奖励模型。

**关键实验与核心代价：** 在域内 VGGSound 测试集评测设置下，MosaicAudio 相对同接口最强可比基线 PrismAudio 将语义一致性 CLAP（↑越高越好）从 0.47 变为 0.50，去同步误差 DeSync（↓越低越好）从 0.41 变为 0.38，交叉相关定位误差 CRW（↓越低越好）从 7.72 变为 7.11，音视频一致性主观分 MOS-C（↑越高越好）从 4.22 变为 4.25。在域外 AudioCanvas 基准评测设置下对应变化为 CLAP 从 0.52 变为 0.55，DeSync 从 0.36 变为 0.35，CRW 从 12.87 变为 12.20，MOS-C 从 4.01 变为 4.13，真值仅作参考而不计入生成模型排名。相对冷启动的提升主要来自多教师同策略蒸馏，AudioCanvas 上 CLAP 从 0.42 变为 0.55，DeSync 从 0.44 变为 0.35，CRW 从 15.30 变为 12.20。主导收益伴随明确代价，移除感知锚后美学代理生产质量 PQ（↑越高越好）升至 7.00，但分布距离 FD（↓越低越好）从 1.85 恶化至 3.50，呈现奖励作弊。人工听测与神经代理指标分工明确，独立性较强的 MOS-C 在域外拉开差距，而单看音频的 MOS-Q（↑越高越好）差距较小，客观单次解码与主观多评分人结果方向一致。

**适用边界与深读导览：** 结论成立前提是教师与学生共享潜空间与采样器、教师单轴梯度可靠且锚充分覆盖高保真流形，未覆盖弱视觉 onset、密集重叠、屏幕外声源与快速运动深度模糊等场景，AudioCanvas 也不能代表全部语言文化与制作风格。有演示页可对照试听多事件场景的语义与同步表现，不宜把代理分超过真值解读为超越真实录音。欲深究转移比率闭式、KL 到速度距离的推导与居中优势设计可查阅长文方法与附录 A，欲核对路由、锚频率与分场景细分可查阅长文实验与附录 C。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：相对同接口标量基线与冷启动在域内域外四轴一致增益且留出FD/KL/GCC同向改进，增益可归因于后训练规则。

- 核心优势：具备标量多奖励、离线蒸馏、教师平均、去锚、逐教师剔除及路由与锚频率对照的直接消融与跨主干三轴迁移验证。

- 核心优势：主观MOS-C经80视频多评分人配对Wilcoxon检验域外p<0.001并报告均值标准差与Krippendorff一致性系数。

- 主要短板：四奖励同时用作优化目标与同轴评测存在循环评价风险，客观指标为固定检查点单次运行且未报告多种子稳定性。

- 主要短板：论文未提及代码模型权重数据集链接且资源可达性验证未发现可验证官方HTTPS资源URL，核心产物不可得。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 11. [谱残差初始化在数据受限语音翻译中实现混合专家升级](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2047-3909d25113/)

> 英文题目：*[SPRI: SVD\-Partitioned Residual Initialization for Data\-Constrained MoE Upcycling in Speech\-to\-Text Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2047-3909d25113/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 8.4/10 | 工程/实践 5.8/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2047/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2047.pdf)

👥 **作者与机构**

- Weiqiao Shan：机构信息未能从会议 PDF 纯文本可靠映射
- Ruixiang Mao：机构信息未能从会议 PDF 纯文本可靠映射
- Yuang Li：机构信息未能从会议 PDF 纯文本可靠映射
- Yuhao Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Yingfeng Luo：机构信息未能从会议 PDF 纯文本可靠映射
- Tong Zheng：机构信息未能从会议 PDF 纯文本可靠映射
- Chen Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Yucheng Qiao：机构信息未能从会议 PDF 纯文本可靠映射
- Chunxiang Jin：机构信息未能从会议 PDF 纯文本可靠映射
- Yi Yuan：机构信息未能从会议 PDF 纯文本可靠映射
- Jingdong Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Tong Xiao：机构信息未能从会议 PDF 纯文本可靠映射
- JingBo Zhu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 多语语音到文本翻译以 16 kHz 英语语音为输入，直接生成 15 个目标语言的文本翻译，有限监督数据使混合专家上循环难以兼顾预训练保持与专家分化。将稠密模型直接复制为多个路由专家的做法保留了预训练行为，但专家间几乎同质，难以形成跨语言分工。在中间维度加随机噪声或部分重初始化虽能引入差异，其非结构扰动又会显著偏离原始稠密输出，在有限监督下优化不稳定，平均质量甚至低于全量微调的稠密模型。关键矛盾是如何在不依赖大规模持续预训练的前提下，从预训练权重自身结构中获得有界且可用的专家多样性。

**核心思路与方法架构：** 与最接近的复制加扰动基线相比，本文的实质增量是以完整复制的共享专家作为稠密锚点，仅对路由专家的下投影矩阵分配经范数控制的奇异值分解谱残差，并配合短暂冻结的两阶段更新。沿一条输入样本追踪，16 kHz 波形经 18 层声学编码器与轻量适配器映射到文本嵌入空间，再进入 28 层语言解码器，解码器隐藏维度为 1024，中间维度为 3072，论文每 4 层将前馈网络替换为含 8 个路由专家与 1 个共享专家的混合专家层，每词元激活 Top-2 路由专家。共享专家完整复制稠密门控、上投影与下投影，路由专家复制门控与上投影以保留非线性特征变换，下投影初始化为分组谱残差加小扰动，组数由路由 Top-k 决定为 G=E/k=4，残差来自有序奇异值索引的连续分块，并以 ρ=10−3 控制相对范数。训练先冻结路由门控与上投影，仅更新下投影残差与路由器，冻结比例 τ=0.1，之后再联合优化全部路由参数，损失为任务交叉熵加负载均衡与路由器对数几率正则，初始化的混合专家层可视为稠密前馈输出加小幅路由修正。

**关键实验与核心代价：** 主基准为 CoVoST2 英语到 15 个方向的语音翻译，指标为平均 BLEU，越高越好。在该设置下 SPRI 平均达到 22.24 BLEU，高于全量微调稠密模型的 19.66 BLEU，也高于丢弃扰动上循环的 18.85 BLEU，表 1 中多样性达 88.02% 而输出偏离仅为 0.12。冻结比例消融显示默认 τ=0.1 达到 22.24 BLEU，高于直接联合训练 τ=0 时的 21.61 BLEU，τ=0.05 时为 22.42 BLEU，表明短暂冻结稳健有效。主导代价是总参数从 782.43M 增至 1,310.97M，每词元激活 914.60M 参数，解码器前馈加路由计算为每词元 0.793 GFLOPs，高于稠密的 0.528 GFLOPs，训练为 1 轮、全局批量 1024，在 8 张 80GB H800 GPU 上完成。

**适用边界与深读导览：** 结论成立前提是英语源语音到多目标的有限监督适配、Qwen3-ASR-0.6B 规模与每 4 层混合专家加 Top-2 稀疏激活设置，逐层加密与增大 Top-k 的观察不宜直接视为通用扩展规律。未覆盖文本适配、其他语种方向、大规模持续训练与部署时延场景，也未验证更大稠密检查点的趋势。需核对公式与分组构造可查下文方法概述与架构，需核对完整分语言数值、冻结比例、残差位置与架构敏感性可查实验结果与附录 A.3 至 A.8。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：两阶段SPRI在15方向平均达78.42 COMET与22.24 BLEU，超越稠密微调2.58 BLEU与最强基线2.44 BLEU。

- 核心优势：同架构下谱残差较Copy/Noise/Drop提升约3.26 COMET与2.60 BLEU，隔离了结构化谱构造的因果增益。

- 核心优势：以完整复制共享专家为稠密锚点，仅对路由下投影分配经范数控制的分组谱残差并配合短暂冻结两阶段更新。

- 主要短板：评估仅限CoVoST2英语到15方向与Qwen3-ASR-0.6B有限预算，未覆盖其他任务领域与更大稠密检查点趋势。

- 主要短板：默认Down位置78.42 COMET略低于Gate位置78.74 COMET，默认选择出于解释性而非经验最优仍有设计空间。

🔗 **开源资源**

- 代码相关资源：<https://github.com/shanweiqiao/SPRI> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 12. [流式视频情绪理解中轨迹感知可靠性的路由决策](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-554-ad24221153/)

> 英文题目：*[Emotion Understanding in Streaming Video with Trajectory\-Aware Reliability](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-554-ad24221153/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 7.3/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.554/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.554.pdf)

👥 **作者与机构**

- Qingsong Wang：Zhejiang University；Ant Group
- Qigong Lei：Zhejiang University
- Zitong Wang：Ant Group
- Bohan Yu：Ant Group
- Zhiang Dong：Zhejiang University
- Jian Liu：Ant Group
- Weiqiang Wang：Ant Group
- Chang Yao：Zhejiang University；Innovation and Management Center, School of Software Technology &#40;Ningbo&#41;, Zhejiang University
- Jingyuan Chen：Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 流式视频情绪理解要求在话语尚未播完时给出当前话语的情绪类别，输入为按语音活动切分的话语序列与随时间到达的音频与视觉前缀，可用历史话语与当前前缀，不可见话语内部未来内容与后续话语。离线多模态情绪识别默认完整视频、音频、文本与对话上下文俱在并一次性分类，无法回答当前证据是否足够与是否需要补充上下文。单前缀高置信度仍可能不可靠，标签反复切换与熵居高不下预示风险，而不同模态到达与决策价值不对称，视觉与文本多起补充校正作用，音频蕴含语调、停顿与节奏等低时延线索，更适合增量追踪，这是把各时刻预测当独立静态输出的现有流式事件检测所忽略的。

**核心思路与方法架构：** TRACE 的核心直觉是信念轨迹的稳定性即可靠性，稳定轨迹直接提交，不稳定轨迹才调用重解释。沿音频前缀的表征流，在线前缀信念形成以 16 kHz 音频前缀为输入，从 1.5 s 起以 1.0 s 步长构成增量前缀，由 Qwen2.5-Omni-3B 输出情绪标签空间上的对数几率，经 softmax 得到逐前缀信念分布并连成轨迹，依托 KV 缓存增量更新而不把历史预测拼回输入。轨迹校准可靠性估计综合当前分布、置信度与熵变化、类间间隔、JS 散度、标签切换数、首位保持率、熵曲线面积与观测比例，由双头模型分别估计直接提交的风险与请求重解释的收益，再由轻量策略头在提交、等待与重解释之间决策，直击单点置信度无法刻画反复横跳的根因。仅当判定不可靠时，Qwen2.5-Omni-7B 融合当前音频、按 2 fps 采样的视觉帧、文本语义、前一话语与记忆摘要及信念轨迹，给出修正标签、依据与更新记忆，两个主干均以 LoRA 微调 10 轮而其余大模型能力保持冻结复用。

**关键实验与核心代价：** 在 StreamMER 流式协议下，对最强可比基线全量上下文重解释，TRACE 的 Acc. 为 69.47%，低于全量重解释 Always Reinterp. 的 70.18%，而上下文重解释率从 100.00% 降至 55.58%，保留了大部分全上下文增益并大幅减少不必要的多模态推理，在 MELD 与 MER2024 上也以 54.63% 与 58.21% 的重解释率接近全量水平。在线通路实时因子 (real-time factor，RTF，越低越好 ↓) 为 0.055，TRACE 为 0.091，低于全量重解释的 0.127。关键消融显示轨迹特征优于单点置信度，线性规则下 Acc. 从 66.87% 变为 68.83%，重解释率从 69.33% 降至 60.12%，可靠性建模进一步降至 55.71% 并保持 68.83% 准确率。代价是可信路由仍距最优甚远，oracle 策略以 16.52% 重解释率达到 75.50% 准确率，噪声下在线准确率从 59.87% 降至 53.62%，TRACE 恢复至 64.66% 但重解释率被动升至 68.22%。

**适用边界与深读导览：** 结论成立依赖音频主导、对话上下文可用与校准分布稳定，论文明确承认域偏移下可靠性估计退化、重解释仍有额外时延、早期视觉线索可能被忽视，且 StreamMER 取自《Friends》前两季剧本化对话，测试 815 话语中厌恶类仅 1 个样本，自然自发场景覆盖不足，不宜外推至极严实时或强噪声部署。欲深究加权损失、双头风险收益目标与轨迹特征定义，可查阅下方长文相应部分及原文附录中的特征与提示词细节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：音频前缀信念轨迹与双头风险收益可靠性估计及选择性多模态重解释形成完整低时延决策闭环。

- 核心优势：以55.58%重解释率实现69.47%准确率接近全量70.18%并将RTF从0.127降至0.091的准确率代价权衡实测扎实。

- 核心优势：轨迹特征对单点置信度的直接消融及多策略决策对照支撑稳定性即可靠性的核心主张。

- 主要短板：可靠性估计依赖校准轨迹模式域偏移下退化且当前路由距oracle上界差距显著漏检误触发并存。

- 主要短板：StreamMER测试815话语中厌恶类仅1个样本致UAR估计不稳且剧本化对话自发场景覆盖不足。

- 主要短板：未披露GPU型号与训练时长且未提及模型权重完整媒体未开放致复现与复用受限。

🔗 **开源资源**

- 代码相关资源：<https://github.com/APTX574/Trace> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 13. [低维语义声学编码器如何兼顾理解与生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-997-1c87461db6/)

> 英文题目：*[LoSATok: Low\-Dimensional Semantic\-Acoustic Tokenizer for Cross\-Domain Audio Understanding and Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-997-1c87461db6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.8/10 | 技术严谨 7.2/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 7.3/10 | 工程/实践 6.5/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.997/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.997.pdf)

👥 **作者与机构**

- Zhisheng Zhang：Shenzhen International Graduate School, Tsinghua University, China
- Xiang Li：Shenzhen International Graduate School, Tsinghua University, China
- Yixuan Zhou：Shenzhen International Graduate School, Tsinghua University, China
- Jing Peng：Shenzhen International Graduate School, Tsinghua University, China
- Guoyang Zeng：ModelBest Inc\., China
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University, China

📌 **核心摘要**

**问题与瓶颈：** 输入为原始波形，期望输出为同时保留语义与声学细节的连续隐表示，供理解探针与下游生成模型直接使用。现有统一表示多采用 1280 维高维连续隐变量，语义丰富但显著增加扩散变换器建模负担，需要加宽网络或增大参数才能收敛。纯声学表示虽然重建失真小，却缺乏文本对齐所需的语义结构，在紧凑维度下几乎失去跨域生成能力。这种高维语义冗余与低维声学语义缺失的矛盾，构成跨域理解与生成统一的核心障碍。

**核心思路与方法架构：** 核心直觉是 1280 维语义编码器特征具有低秩可压缩性，因而可先压缩再联合建模以直击高维建模负担根因。沿单条音频追踪，25 Hz 帧率对应每秒 25 帧张量流，冻结的 MiDashengLM 编码器输出 1280 维语义，经 2 层多层感知机压缩器得到 128 维低维语义并由恢复器重建高维，时间关系损失约束帧间相似几何以保持时序一致性。声学分支对梅尔频谱用二维卷积做非重叠分块并投影至 128 维，与低维语义相加得到统一预嵌入，经变分瓶颈采样为 128 维统一隐变量，由基于 Vocos 的解码器重建波形，文本条件扩散变换器学习由噪声生成该隐变量的分布。双层语义监督同时用高维全局语义与低维直接约束协同优化，使紧凑隐空间兼顾可理解性与可重建性。

**关键实验与核心代价：** 在 XARES 线性探针的跨域理解评测中，128 维语义瓶颈视图平均保留教师约 93% 能力，显著高于免训练通道合并与主成分分析基线，验证了可学习压缩的有效性。在单任务文本到语音生成的 LibriTTS 评测设置下，以 UniFlow-Audio 为最强可比基线，词错率（Word Error Rate, WER, 越低越好 ↓）从 UniFlow-Audio 的 3.589 降为 LoSATok 的 3.030，数值越低越好，方向为明显下降。同一设置下说话人相似度从 0.408 升为 0.548，客观自然度指标（UTMOS, 越高越好 ↑）从 2.768 升为 3.367，文本到音频的弗雷歇音频距离（Fréchet Audio Distance, FAD, 越低越好 ↓）从 4.925 降为 2.760，展现语义对齐优势。关键消融显示去掉低维监督几乎消除理解能力，去掉时间关系损失导致 ESC 与 FSC 大幅回落，证实双层监督与时序约束的主导作用。最显著代价是重建精度回落，AudioSet 的 Mel 距离为 0.760，差于 UniFlow-Audio 的 0.268，SeedTTS 英语短时客观可懂度（Short-Time Objective Intelligibility, STOI, 越高越好 ↑）为 0.947，略低于投影基线的 0.952，单卡 H100 实测实时率（Real-Time Factor, RTF, 越低越好 ↓）为 0.0033 仍满足实时要求。

**适用边界与深读导览：** 结论成立于语音、音乐与通用音频三域联合训练与文本条件扩散生成流程，不覆盖高保真压缩编解码替代场景，也未验证未见语言或极端噪声下的稳定性。重建指标回落表明其定位是生成与理解统一表示，而非波形保真最优的神经编解码器。需深究压缩器结构、时间关系损失推导与双层监督消融，可查阅下文方法概述和架构、细节详述与实验结果中的消融对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单任务生成中LoSATok以944 GFLOPs减半推理开销实现WER 3.030、SIM 0.548全面优于声学与高维基线。

- 核心优势：双层监督消融中去掉低维监督致FSC从59.87跌至6.30，直接验证低维语义约束的因果必要性。

- 核心优势：SemBo将2048维Qwen3-Omni压缩至128维仍保留约91%理解能力，验证冗余模式跨编码器泛化。

- 主要短板：正文未确认可下载权重仅计划发布两种预训练权重，核心产物不完整制约直接复用与验证。

- 主要短板：作者承认牺牲部分重建保真度且语义未达高维水平，采样隐变量细粒度可探性下降呈现理解重建权衡。

🔗 **开源资源**

- 论文所列链接：<https://github.com/wxzyd123/LoSATok> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 14. [东南亚多任务语音理解评测的规模任务与差距](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1934-903134f844/)

> 英文题目：*[SEA\-SpeechBench: A Large\-Scale Multitask Benchmark for Speech Understanding Across Southeast Asia](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1934-903134f844/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 8.3/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1934/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1934.pdf)

👥 **作者与机构**

- Jingyi Liao：Institute of Advanced Intelligence and Computing, A\*STAR；Nanyang Technological University
- Wenyu Zhang：Center for AI Safety
- Zhuohan Liu：Institute of Advanced Intelligence and Computing, A\*STAR
- Yingxu He：Institute of Advanced Intelligence and Computing, A\*STAR
- Geyu Lin：Institute of Advanced Intelligence and Computing, A\*STAR
- Xunlong Zou：Institute of Advanced Intelligence and Computing, A\*STAR
- Shuo Sun：Institute of Advanced Intelligence and Computing, A\*STAR
- Syed Ali Redha Alsagoff：Nanyang Technological University
- AiTi Aw：Institute of Advanced Intelligence and Computing, A\*STAR

📌 **核心摘要**

**问题与瓶颈：** 现有音频大模型评测以英语为中心，东南亚语言严重缺位。输入为语音音频与文本指令，输出为转写文本、翻译文本、简短答案或类别标签与时间区间。区域语音语言多样、声调音系复杂且资源极不均衡，缅甸语、泰米尔语、高棉语与老挝语等标注稀缺，公开语料分散且缺乏统一任务定义、提示模板与文本归一化，长录音中的时间导航能力也未被系统考察。

**核心思路与方法架构：** 与零散语料复用做法相比，增量在于统一为可复现的多任务评测基准，保留原始来源但重做筛选、切分与指标归一。链路覆盖来源按任务筛选、音频与提示标准化、任务样本合成、归一化评测与双语对照分析，不训练新模型，全部使用官方发布检查点冻结推理。体系覆盖 11 种语言、9 项任务与 3 大类，包括识别、翻译与问答、年龄性别情感与说话人判断，以及由时间查内容与由内容定边界的双向时间推理，长音频按 0 秒至 30 秒、30 秒至 60 秒、60 秒至 120 秒与 120 秒至 180 秒分档。筛选使用语句间至多 5 秒拼接、CTC 对数概率小于 -2 剔除、模板短语去除、Lingua 语言识别与转写去重，评测采用英语与本土语言双语提示，指标沿用词错率（WER）/ 字错率（CER）越低越好、BLEU 越高越好与定位区间重叠 F1 越高越好。

**关键实验与核心代价：** 英语提示语音翻译中，开源端到端 Voxtral 3B 的 BLEU 为 19.98，高于 MERaLiON-2 10B 的 17.75。时间任务随长度明显退化，MERaLiON-2 10B 的时间戳内容查询误差从 0 秒至 30 秒的 5.12 升至 120 秒至 180 秒的 17.67，定位 F1 从 22.22 降至 4.53。本土提示在缅甸语、泰米尔语与高棉语上落后英语 19.5 至 41.2。说话人识别出现拒答型负结果，GPT-4o 准确率仅为 14.49%，其中 89.5% 为拒答而 10.5% 应答全对，非拒答准确率为 100%，属安全策略导致的保守缺答。本工作付出代价是面向 97,194 个样本、99 个评测集与 597 小时音频的统一清洗与冻结推理开销，并采用混合评委策略兼顾评测性能与计算成本。

**适用边界与深读导览：** 结论在固定抽样评测集、统一归一化与双语模板下成立，未覆盖方言变体、低质量远场录音与实时交互约束，污染风险因商用模型数据不公开而无法排除。评委采用混合策略，东南亚语言问答上 GPT-4.1 与人的 Spearman 相关 ρ 为 0.76，高于 Gemma-3 的 0.66。读者可对照正文结果与附录深究来源许可、评委模板与时长分档退化细节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次统一11种东南亚语言、99个评测集、97194样本与597小时的三类九任务可复现基准。

- 核心优势：采用CTC置信度过滤、Lingua语言识别、去重与说话人互斥划分及母语者校验的完整质量管线。

- 核心优势：同时比较开源端到端、级联管线与商用系统并保留拒答与长音频退化负结果，基线代表性强。

- 主要短板：多数被测模型训练数据不公开导致测试集污染风险难以控制，泄漏控制存在缺口。

- 主要短板：东南亚语言下问答评委与人Spearman相关降至0.76且商用专用转写与通用模型混用影响公平性。

- 主要短板：仓库链接版本未完整列出且无可验证HTTPS，许可受限时仅提供清单需用户本地重建。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 15. [双向状态空间与固定晶格如何守住低码率语义声学平衡](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-406-1c6d7febf4/)

> 英文题目：*[BiMTokenizer: Preserving Semantic\-Acoustic Balance in Low\-Bitrate Speech Tokenization via Bidirectional State\-Space Modeling](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-406-1c6d7febf4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 6.4/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.406/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.406.pdf)

👥 **作者与机构**

- Xin Zhang：Wuhan University of Technology, Wuhan, China
- Lin Li：Wuhan University of Technology, Wuhan, China
- Chuanbo Liu：Wuhan University of Technology, Wuhan, China
- Jianquan Liu：NEC Laboratories Asia Pacific, Singapore；NEC Corporation, Japan
- Kong Aik Lee：The Hong Kong Polytechnic University, Hong Kong

📌 **核心摘要**

**问题与瓶颈：** 语音词元器需将连续语音波形压缩为可供大语言模型自回归建模的离散词元，要求在约 1.10 kbps 低码率下同时保留声学保真度与语义可理解性。早期单塔路线将语义蒸馏与残差向量量化塞入同一瓶颈，在激进压缩下出现可懂度与音质同步退化，Mimi 等原生 1.10 kbps 设计仍只取得中等语义声学平衡。近期双塔或 X 形路线以独立语义编码器加声学编码器缓解竞争，但带来参数与计算开销大幅增长。本文追问单塔是否真正穷尽，认为瓶颈在于共享时序骨干的上下文建模不足与可学习码本在低码率下的坍缩。

**核心思路与方法架构：** 与最接近的单塔基线相比，本文保留单塔编码器量化器解码器单流，仅将骨干替换为双向状态空间模型并将量化器替换为固定几何的残差球面 Leech 量化。以 1 秒 16 kHz 输入为例，波形经 25 ms 窗 10 ms 跳变为 80 维 100 Hz 梅尔谱，经两层卷积降至 50 Hz 768 维序列，送入 8 层外部双向 Mamba 块同时整合过去与未来上下文，再经下采样至 12.5 Hz 128 维隐序列。每帧用 5 层 RSLQ 量化，每词元承载约 17.58 比特，总码率约为 5 × 12.5 × 17.58 ≈ 1.10 kbps，其中第 1 层对齐语义而后 4 层编码声学残差。训练时冻结的 Whisper-small 或 SenseVoice-small 教师仅提供余弦蒸馏与重建对齐损失，推理时教师与投影分支完全移除，剩余离线单流编解码加 Vocos 声码器合成波形。

**关键实验与核心代价：** 在 LibriSpeech test-clean 上，BiMTokenizer-Whisper 的 SIM（说话人相似度）为 0.87，高于 XY-Tokenizer 的 0.85，STOI（短时客观可懂度）为 0.95，高于 BigCodec 的 0.94，PESQ-NB（窄带感知语音质量）为 3.56，高于 SimWhisper-Codec 的 3.29，PESQ-WB（宽带感知语音质量）为 3.03，高于 SenseVoice 变体的 2.85，UTMOS 为 4.21，高于 XCodec2.0 的 4.13，ViSQOL 为 4.33，仅次于 SenseVoice 变体的 4.34，WER（词错率）为 2.44%，低于 DualCodec 与 XY-Tokenizer 的 2.46%，真值 WER 为 2.16%。语义表示在 ARCH 语音域平均准确率为 45.91%，高于单塔外最强双塔 XY-Tokenizer 的 44.70%，SLURP 为 18.48，AudioMNIST 为 98.02，均为编解码器中最优。代价方面，无语义监督消融显示将双向 Mamba 换为双向自注意力会使 WER 从 2.55% 升至 4.15%，PESQ 从 3.56 / 2.99 降至 3.28 / 2.77，而 RSLQ 换为 GroupFSQ 或 RVQ 均一致退化。效率上单塔总 MACs 为 14.82G，低于 DualCodec 的 40.98G 与 XY-Tokenizer 的 82.02G，总 RTF（实时因子）为 0.007。全部听感证据来自 UTMOS 与 ViSQOL 等神经代理指标，论文未提供人工 MOS 或 CMOS 听测。

**适用边界与深读导览：** 结论成立前提为 16 kHz 英语朗读语音的离线整句编码，依赖未来帧的双向结构不支持低延迟流式，训练仅用 960 小时 LibriSpeech，在 Mandarin 等未见语言上说话人相似度略低于含 Mandarin 训练的 XY-Tokenizer。固定 196560 条目的大词表虽避免码本坍缩，但增大自回归 TTS 的预测空间。欲复核双向块公式、RSLQ 投影归一化与残差链、语义损失权重取舍及长度扩展效率曲线，可查阅下文方法与实验章节对应公式与附录表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在LibriSpeech test-clean上Whisper变体以SIM0.87、PESQ-NB3.56、WER2.44%等多项指标取得低码率编解码器最优并超越双塔基线。

- 核心优势：无语义监督下直接消融显示BiMamba相对双向自注意力将WER从4.15%降至2.55%，RSLQ一致优于GroupFSQ与RVQ。

- 核心优势：单塔总MACs14.82G与总RTF0.007经单张H100实测，较DualCodec降低63.8%较XY-Tokenizer降低81.9%。

- 主要短板：全部听感证据仅来自UTMOS与ViSQOL等神经代理指标，未提供人工MOS或CMOS听测，主客观一致性无法验证。

- 主要短板：未报告多次运行方差与显著性检验，ARCH平均45.91%对44.70%的提升需谨慎解读为相关而非因果。

- 主要短板：LLM生成评估使用重训的8层2048条目码本变体而非原196560条目主码本，两者结果不可直接互换。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ZhangXinWhut/BiMTokenizer> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://github.com/ZhangXinWhut/BiMTokenizer> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 16. [把闲置的联合嵌入变成教师信号的任意方向音频视频文本检索](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-541-962ebf229b/)

> 英文题目：*[OmniRetriever: Any\-to\-Any Audio\-Video\-Text Retrieval via Fusion\-as\-Teacher Distillation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-541-962ebf229b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 8.4/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.541/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.541.pdf)

👥 **作者与机构**

- Yunze Liu：Memories\.ai Research
- Chi\-Hao Wu：Memories\.ai Research
- Enmin Zhou：Memories\.ai Research
- Junxiao Shen：Memories\.ai Research

📌 **核心摘要**

**问题与瓶颈：** 任务是任意到任意的音频视频文本检索，输入为文本 caption、视频帧与音频波形三元组，输出是在同一共享嵌入空间中的跨模态最近邻排序，需服务 6 个单模态方向与 6 个双模态组合方向共 12 个检索方向。现有统一编码器虽能一次前向算出联合嵌入 zTVA，但训练只用三组成对对比损失监督单模态分支，联合向量从未进入损失。结果是音频轴长期偏弱，论文引用的 Clotho 音频到文本方向上开放全模态系统仅为 3.5 R@1，而音频文本专家可达 25 至 26，差距无法仅靠增加成对对齐弥合。

**核心思路与方法架构：** 与最近基线相比的实质增量是保留成对对齐 LA，再把同一主干算出的联合向量同时当作教师与直接优化对象。以单条三元组为例，文本、8 帧视频与 8 秒 16 kHz 单声道音频分别经共享编码器得到 3584 维的单模态向量 zT、zV、zA，联合前向得到 zTVA；融合教师蒸馏 LD 把停止梯度后的 zTVA 当作锚点，用对称 InfoNCE 把三个单模态向量拉向它；元组对比精炼 LT 则对比原始联合视图与增强联合视图，并以每次恰好破坏一个槽位的循环难负例为对照，直接监督联合向量。教师与学生共享同一套参数，不引入外部教师，额外代价是每步多做联合视图与损坏元组的前向。

**关键实验与核心代价：** 在 Clotho 文本到音频方向上 OmniRetriever-7B 为 19.14 R@1，论文报告较 Gemini Embedding 2 的 5.19 高 13.95；在 SoundDescs 文本到音频方向上为 25.00 R@1，论文报告较对照的 7.00 高 18.00；音频到文本两方向分别为 16.08 和 20.70，论文报告分别高 14.74 和 13.33；在 MSR-VTT 文本到视频音频方向上为 47.60 R@1。在自建 3,782 个三元组的 OmniRetriever-Bench 上平均召回率 AVG-all 为 34.84 R@1，论文报告高于最强开放基线 Omni-Embed-Nemotron 的 26.81 共 8.03，也高于同池闭源参考的 33.12。受控消融显示成对基线从 25.32 升至 31.08，LD 再升至 34.60，LT 仅再升至 34.84，LT 在 4 个音频视频相关路由上增加 2.03 至 2.86，但在文本锚定双模态路由上回落约 2。代价侧单查询联合音频视频路径延迟为 125.1 ms，峰值显存为 20.13 GB，后处理压缩至 int8 1024 维后 AVG-all 为 27.19，二值 512 维为 9.14。

**适用边界与深读导览：** 结论成立前提是同一共享索引与三模态齐全的评测池，训练与评测在样本标识层面不相交，但基准 caption 经人工二轮校对，与训练 caption 分布不同，换述后文本锚定方向下降约 1 至 1.5。闭源行仅为同池描述性参考，不作数据对等因果主张，统一模型也不承诺在每个单任务上超过专用编码器。需深究损失权重敏感性、联合空间几何与跨主干复现细节，可查阅长文方法与实验及附录 D、G、K 的对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以停止梯度联合嵌入为单模态教师并配单槽循环损坏元组直接监督联合向量，机制定义完整可验证。

- 核心优势：在Clotho、SoundDescs与MSR-VTT等多项公开基准及3782三元组12方向池上实现可核对提升并附逐步消融。

- 核心优势：音频文本方向进入专用零样本SOTA区间并大幅缩小开放全模态系统的音频轴差距。

- 主要短板：LT全部平均仅增0.24且在文本锚定双模态路由回落约2，存在联合容量再分配代价。

- 主要短板：原文未披露增强视图Z+的具体增强操作与全局采集键的具体采集实现，复现细节存在缺口。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 17. [均衡音视频协同实现精细定位与描述的 SynAV 解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-581-d5d84dc073/)

> 英文题目：*[SynAV: Integrated Grounding and Captioning for Fine\-grained Omni Video Understanding via Balanced Audio\-Visual Synergy](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-581-d5d84dc073/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval) → [文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.5/10 | 技术严谨 8.1/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.581/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.581.pdf)

👥 **作者与机构**

- Bolun Zhang：Zhejiang University；Ant Group
- Guangming Yao：Ant Group
- Canjun Yang：Zhejiang University
- Yi Yuan：Ant Group

📌 **核心摘要**

**问题与瓶颈：** 该工作处理包含音频流、视频帧序列与文本指令的输入，要求同时输出事件起止时间与分段或稠密自然语言描述。现有主流多模态大语言模型多用独立模态投影器把音视频特征分别映射到语言空间，缺少早期直接语义交互。这种设计忽视听觉与视觉的异质性，把音频当作次要信号，形成视觉中心偏置，导致跨模态对齐松散，在视觉模糊、静态长片段或离屏事件上产生时间含糊与幻觉描述。已有联合训练常在定位与描述之间出现权衡，单纯增强主干并不能稳定解决未对齐拼接的不稳定问题。

**核心思路与方法架构：** 与最接近的 LongVALE-LLM 线性投影加拼接基线相比，实质增量是两级层次化跨模态语义交互加逐帧交错与显式文本时间戳锚定，保留统一多任务音频编码器与自回归语言建模。沿单条样本看，音频编码器输出 \(H_a\)、视觉编码器输出 \(H_v\) 与文本嵌入 \(H_t\) 进入同一融合算子 \(F_{fusion}\)，该算子对查询做 RMSNorm 后执行多头交叉注意力并加残差丢弃。以拼接的 \([H_a; H_v]\) 为查询、\(H_t\) 为上下文完成文本语义对齐，拆分为 \(\tilde{H}_a\) 与 \(\tilde{H}_v\)，再以 \(\tilde{H}_a\) 为查询、\(\tilde{H}_v\) 为上下文做视觉到音频精炼得到 \(\hat{H}_a\)。随后按 `⟨timek⟩`、视觉块、音频段的顺序逐帧交错组成序列送入大语言模型，重型编码器只计算一次并缓存，轻量融合模块随新指令重算，从而让语言模型感知模态同步并做长序列推理。

**关键实验与核心代价：** 表 3 显示，在 LongVALE 上平均交并比（mean Intersection over Union, mIoU）从 11.0 变为 26.4，CIDEr 从 16.5 变为 28.5，在 VALOR-32K 上 mIoU 从 12.9 变为 35.1，CIDEr 从 13.2 变为 38.2，对比对象均为原文 7B 旧基线。正文 4.2.1 另写 VALOR mIoU 从 12.93% 变为 38.64%，与表 3 的 12.9 到 35.1 存在字面算术出入，原文未解释。在相同 Qwen3-8B 主干下，朴素拼接基线 LongVALE mIoU 为 18.2，SynAV 为 26.4，VALOR 上为 22.5 变为 35.1。零样本 Music-AVQA 表 1 记为 58.05，表 3 记为 58.1，旧基线为 49.4，Video-MME 为 62.3%，MVBench 为 66.2%，低于 Video-CCAM 的 67.4%。描述任务未全面领先，Video-SALMONN 2 在 LongVALE CIDEr 上为 30.1，高于 SynAV 的 28.5，在 VALOR 上为 39.5，高于 38.2。效率上训练显存为 28.4 GB，低于 LongVALE-LLM 的 38.6 GB，推理速度为 36.5 FPS，高于 21.0 FPS，推理显存为 12.8 GB，代价是超长视频交错序列仍需大上下文。

**适用边界与深读导览：** 结论成立前提是英文指令、音频完好且评测依赖自动指标，在强背景噪声、损坏音频、超长视频与多语种低资源条件下未验证。消融显示两级融合是主要收益来源，时间局部注意力与跨模态位置编码仅带来 0.4 以内变化。深读可对照正文第 3 节查融合算子与交错公式，对照第 4 节与附录 C、D、E 查模态贡献、扰动与显著性细节，并注意正文与表 3 在 VALOR 数值上的字面差异。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同主干下LongVALE mIoU从18.2提升至26.4且VALOR从22.5提升至35.1，并经三次随机种子配对t检验p<0.01验证架构增益。

- 核心优势：四档TT/IA/TSF直接消融与七种融合方向对照明确两级融合为主导收益来源，V→A方向定量优于逆向与双向。

- 核心优势：在H800同序列输入下实测训练显存28.4GB、推理36.5FPS与推理显存12.8GB，形成可核对的效率优势证据。

- 主要短板：正文4.2.1称VALOR mIoU从12.93%变为38.64%与表3的12.9到35.1存在字面算术出入且原文未作解释。

- 主要短板：描述任务未全面领先，Video-SALMONN 2在两组CIDEr上更高，表明优势集中于定位与平衡协同而非纯描述。

- 主要短板：结论依赖英文指令与完好音频，在强背景噪声、损坏音频、超长视频与多语种低资源条件下均未验证边界受限。

🔗 **开源资源**

- 论文所列链接：<https://github.com/FlyingPTT/emnlp2026-find-synav> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 18. [涨落缓存让长语音大模型在两成显存下保持可用转写](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1076-f430fc254b/)

> 英文题目：*[WnW: Waxing\-and\-Waning KV Cache for Long\-Form Speech LLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1076-f430fc254b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 6.9/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1076/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1076.pdf)

👥 **作者与机构**

- Yiming Yao：School of Informatics, Xiamen University
- Chenyang Lyu：Alibaba Group
- Xuanfan Ni：Alibaba Group
- Longyue Wang：Alibaba Group
- Weihua Luo：Alibaba Group
- Yazheng Yang：School of Informatics, Xiamen University；Key Laboratory of Digital Protection and Intelligent Processing of Intangible Cultural Heritage
- Jinsong Su：School of Informatics, Xiamen University；Key Laboratory of Digital Protection and Intelligent Processing of Intangible Cultural Heritage

📌 **核心摘要**

**问题与瓶颈：** 长语音使解码器中的键值缓存 (Key-Value cache, KV cache) 成为主导瓶颈。按 12.5 至 25 个音频 token 每秒计算，数分钟音频即对应数千个 KV 位置，数小时音频可达数十万个位置，其中音频约占总缓存的 70% 至 80%。现有压缩路线在预填充阶段依据提示注意力打分并永久丢弃低分位置，隐含假设预填充注意力可预测解码期注意力。论文在 LibriSpeech-Long 的 50 个开发集样本上用 Voxtral-Mini-3B 实测否定了该假设：来自首个回答 token 的预填充分布将 47.9% 的质量集中于前 10% 音频位置，前一半占 69.3%，而全解码累积分布仅将 9.8% 置于前 10%，两半接近 47.7% 与 52.3% 的均匀分布，两者在 K 为 100 与 500 时的前 K 交集 Jaccard 系数仅为 0.187 与 0.240，显著高于随机基线约 K 与总位置数之比在 K 为 100 时的 0.013，但远不足以支撑复用预填充排序。240 个头中每头 K 为 100 时的 Jaccard 系数在 0.006 至 0.641 间广泛分布，其中 27% 低于 0.1，静态保留集因此丢弃解码期大量需查询位置，在紧预算下退化为重复生成与无法终止。

**核心思路与方法架构：** 与最接近的 AudioKV 静态预算和 ArkVale 按查询相似度召回相比，实质增量是保留音频接地打分思想但以离线三角色可逆层级替代一次性取舍，并用少量观察头驱动解码期召回。沿一条 4 分钟长语音样本看，波形经特征提取变为每秒 12.5 个 token 的音频序列，与系统提示和用户提示拼接后进入 30 层解码器，每层含 32 个查询头与 8 个键值头。离线校准在 50 个 held-out 样本上为全部 240 个键值头计算语音得分 (voice score, VS) 与梯度敏感度 (head sensitivity, HS)，取乘积 VS 与 HS 排序划分角色：5 个锚头 (anchor heads) 在 GPU 常驻全部音频 KV 并输出当前相关区域信号，潮汐头 (tidal heads) 在 GPU 保留部分并将互补部分备份至 CPU 可按需取回，固定头 (fixed heads) 仅保留静态子集并永久丢弃其余。预填充按每段段长内取前 max(1, 向下取整 (保留率与段长乘积)) 个位置保证时间均匀覆盖，对 Voxtral-Mini-3B 段长为 25，对 Qwen2.5-Omni-3B 段长为 50，解码每步将全部锚头在音频位置的 softmax 权重聚合为当前位置分并清零以跟踪生成前沿，块得分为块内均值并取前 3 个块，对潮汐头取回其段互补的 CPU 备份，连续 3 步未选中则从 GPU 释放但保留 CPU 副本。整个过程无参数训练，仅做校准划分与推理期显存位置交换，限定于离线解码与仅压缩音频区，文本 KV 始终全保留。

**关键实验与核心代价：** 主基准为 LibriSpeech-Long 的 test-clean 与 test-other，在 Voxtral-Mini-3B 上 GPU 音频保留率目标为 0.2 时 WnW 的截断词错率 (Word Error Rate, WER ↓) 在 test-clean 为 6.23%，低于 AudioKV 的 192.58% 与 ArkVale 的 11.74%，与未压缩全缓存的 6.79% 接近，在 test-other 为 8.87%，低于 AudioKV 的 195.53% 与 ArkVale 的 14.75%，与全缓存的 8.86% 接近。在 Qwen2.5-Omni-3B 上 test-clean 对应数值为 WnW 的 15.31% 低于 AudioKV 的 131.30% 与 ArkVale 的 16.99%，与全缓存的 13.87% 接近，在 test-other 为 18.42% 低于 AudioKV 的 128.27% 与 ArkVale 的 21.16%，与全缓存的 16.80% 接近。跨语言与跨任务上，200 条 French ASR 的 WER 为 WnW 的 22.68% 低于 ArkVale 的 28.63%，全缓存为 20.42%，English 到 French 翻译的 sacreBLEU (↑) 为 WnW 的 38.21 高于 ArkVale 的 35.40 且接近全缓存的 38.48，57 例医疗对话的 WER 为 WnW 的 24.23% 低于 ArkVale 的 32.45%，全缓存为 23.47%。主导收益来自可召回池大小与联合打分：在保留目标为 0.1 时潮汐头数从 10 增至 70 使 WER 从 51.92% 变为 6.31%，逐段预填充在 0.1 时为 9.78% 低于全局取优的 13.11%，VS 与 HS 乘积在 0.1 时为 9.78% 低于仅 HS 的 36.41% 与仅 VS 的 124.66%。代价方面，同目标保留率下各方法 GPU 占用基本相同，WnW 在目标为 0.2 时 Voxtral-Mini-3B test-clean 实测组合保留率为 41.52% 而设备保留率为 22.25%，每步 CPU 到 GPU 传输至多为 1.04 MB，中位解码耗时在 26.7 至 27.8 ms 每 token 间波动不足 5%。

**适用边界与深读导览：** 结论成立依赖解码器自带随长度增长的音频 KV 缓存、离线一次解码、音频 token 严格按时间排序且与文本词级对齐，以及紧预算下召回通路被激活，高保留率下召回处于休眠。未覆盖流式识别、交叉注意力、transducer 与状态空间架构，也未在问答、对话与摘要等非转写任务上验证可靠增益，更换主干需重做按模型校准但更换语言、任务与领域时无需重校准。欲深究失配量化可看第 2.1 节与图 1，头划分与保留公式可看第 2.2 节与公式 1，块交换与聚合公式可看第 2.3 节与公式 2，主比较与完整数值可看第 3.6 节图 3 与表 5，泛化、消融与开销可分别看第 3.7 节至第 3.9 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Voxtral与Qwen双3B主干20%保留率下接近全缓存并大幅超越不可逆与可召回基线，且跨法语翻译医疗一致领先。

- 核心优势：以VS与HS乘积三角色划分与锚头驱动块交换构成可逆存储层级，失配诊断与召回机制闭环可验证。

- 核心优势：直接消融证明联合打分与逐段覆盖缺一不可，块尺寸与锚头数在宽范围平坦非窄调优。

- 主要短板：跨语言重校准时5个锚头仅2个重合，锚头稳定性弱于85个潮汐头中保留76个的稳定性且需按模型重校准。

- 主要短板：运行时仅单A100批量1中位值未验证大批量并发压力，且Qwen上AudioKV高于原报告跨文比较需谨慎。

- 主要短板：代码仓库尚未可达仅承诺未来发布数据集指引，未发布权重与数据集，复现产物缺口明确。

🔗 **开源资源**

- 论文所列链接：<https://github.com/XMUDeepLIT/WnW> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 19. [检索增强如何让流式语音翻译用准术语](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1680-619c507503/)

> 英文题目：*[RASST: Retrieval\-Augmented Simultaneous Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1680-619c507503/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1680/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1680.pdf)

👥 **作者与机构**

- Jiaxuan Luo：Johns Hopkins University
- Siqi Ouyang：Carnegie Mellon University
- Jiaxing Xu：Carnegie Mellon University
- Lei Li：Carnegie Mellon University

📌 **核心摘要**

**问题与瓶颈：** 同时语音翻译需从部分语音增量生成目标文本，输入为采样率 \(f_s\) 下波形 \(s\) 按固定时长 \(l\) 切分的语音块 \(c_i\)，输出为逐块追加的目标语段 \(\hat y_i\)。基于语音大模型的近期系统显著提升了流式翻译质量，但在罕见术语与领域专有名词上仍频繁失误，如将 Shinzo Abe 音译为错误中文而非官方译名安倍晋三。人类同传依赖术语表，而将检索增强从语音识别与神经机器翻译直接搬运存在两处困难：部分语音下的跨模态检索须又快又准，且译文相对语音存在滞后，模型须判断每个候选术语是否采用以及在增量生成中何时插入。

**核心思路与方法架构：** 与同数据同基座训练但移除术语输入的 InfiniSST 相比，RASST 的实质增量是在交错式流式结构中为每块语音增加术语检索与条件生成，并用含噪声的合成数据教会模型取舍与定时。每到达时长 \(l\) 为 0.96 秒至 3.84 秒的块 \(c_i\)，因果语音编码器先对其连同 1.92 秒回看窗 \(c'_i\) 编码为帧特征 \(f_i\)，跨模态检索器再对多尺度窗口做平均池化并取与术语向量 \(g_j\) 的最大余弦相似度，从术语表 \(G\) 中经 FAISS 粗排加 Top-K 10 与阈值 \(\tau\) 为 0.78 精选得到候选集 \(G_i\)。该 \(G_i\) 连同源术语与目标译文以文本形式追加到块表示后，与语音上下文及已生成译文一起送入 Qwen3-Omni-30B-A3B-Instruct 语音大模型，模型每块最多解码 40 个词元生成下一段译文，训练中以 `<term>` 与 `</term>` 包裹真值术语译文以监督复制，推理前剥离标记评分。检索器与语音大模型均以 LoRA 微调，前者在可变时长上下文与难负例下学习，后者在含检索器真实噪声干扰项的条件下学习，从而直击部分输入失配与盲目复制两类根因。

**关键实验与核心代价：** 在 ACL 60/60 开发集 5 场英文学术报告的英中、英德、英日 3 个方向共 12 组语言延迟设置下，RASST 的精确匹配术语准确率全面高于 InfiniSST，提升幅度为 12.3-21.4 个百分点，在 ESO 肿瘤学测试集英德方向 4 组延迟设置下提升为 26.0-31.2 个百分点，且超过离线基线但与离线加真值术语的差距通常不足 5 个百分点。在 ACL 上 10 组设置的 BLEU 高于基线且最大提升为 3 分，而 XCOMET 得分与基线相当，作者解释为检索术语逐字插入更利于表层指标，且对齐目标术语仅占目标词元 10.66-18.06%，虽出现在 83.76-86.54% 的句子中。关键消融显示多尺度检索在英中延迟倍率 2 设置下取得 90.00% 术语准确率，高于仅用最大窗口推理的 84.72% 与最大窗口训练的 73.93%，而将术语表从约 0.2K 扩至 1K 再到 10K 时术语准确率下降不足 2 个百分点且 BLEU 下降不足 1 分。代价方面，检索器在 2 张 NVIDIA RTX A6000 上每块耗时 0.036 秒至 0.043 秒，仅为块时长的 3.75% 以内，论文未提供人工主观听测或人工翻译质量评估。

**适用边界与深读导览：** 上述术语收益成立前提是所需词条已存在于供给术语表中，当改用论文正文抽取的低覆盖术语表时源词覆盖率仅 23.95% 且增益大幅缩小，且结论目前仅在英语源语、学术报告与肿瘤教学两类领域及 Qwen3-Omni 基座上验证。未覆盖场景包括其他源语言、法律金融等术语密集领域、固定阈值之外的自适应去噪以及同音词混淆显式建模，部署时仍需考虑术语表构建精度与流式解码稳定性。欲深究窗口相似度与 InfoNCE 损失的公式含义可查阅下文方法概述和架构，欲核对多尺度、难负例与标记监督的完整消融可查阅下文实验结果，欲复现数据合成与超参数可查阅下文细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在ACL12组与ESO4组设置下精确匹配术语准确率稳定提升12.3-31.2个百分点且超越离线基线。

- 核心优势：每块结合1.92秒回看的多尺度窗口检索与含真实干扰项的噪声鲁棒训练形成完整因果流式链路。

- 核心优势：多尺度消融90.00%对比84.72%与73.93%且术语表扩至10K仅下降不足2个百分点验证可扩展性。

- 主要短板：仅以英语为源语且仅覆盖学术报告与肿瘤两领域，全部实验仅用单一Qwen3-Omni基座验证。

- 主要短板：未提供人工主观听测或人工翻译质量评估，整体质量结论依赖BLEU与XCOMET自动指标。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 20. [谁在冲突中获胜：音频大模型文本偏置的机理剖析与回贴缓解](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2099-98961dfb1b/)

> 英文题目：*[Who Wins the Conflict? Mechanistic Interpretability of Text Bias in Audio LLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2099-98961dfb1b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)；[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.5/10 | 技术严谨 8.3/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2099/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2099.pdf)

👥 **作者与机构**

- Hyebin Cho：Korea Advanced Institute of Science and Technology, South Korea
- Suho Yoo：Korea Advanced Institute of Science and Technology, South Korea
- Jaehyuk Jang：Korea Advanced Institute of Science and Technology, South Korea
- Changick Kim：Korea Advanced Institute of Science and Technology, South Korea
- Joon Son Chung：Korea Advanced Institute of Science and Technology, South Korea

📌 **核心摘要**

**问题与瓶颈：** 本文研究音频大模型在文本与语音矛盾时的模态偏向。输入为一段语音信号加一段转写文本与一个二选一问题，输出为 A 或 B 选项，文本与音频给出相反事实。现有代表性开源模型在 8 种语言和形容词、否定、数字、时间 4 类属性翻转上普遍偏向文本，即使声学证据清晰也生成与文本一致的回答，形成幻觉式错误。行为指标只能显示偏向幅度，无法说明文本特征在融合过程中于何处以何种方式压制音频，而训练式缓解又缺乏机理依据。根本困难在于早期文本与音频走不同计算通道，晚期又汇入共享语义空间，抑制可能发生在注意力路由与残差强度层面，需要电路级追踪才能定位。

**核心思路与方法架构：** 与最接近的协同多模态可解释性基线相比，本文增量在于构建对称冲突对并独立分离文本与音频电路，再以因果消融证实压制，最后用免训练回贴放大音频。沿一条具体样本追踪，文本数据为 Closed stations are shown in normal font，音频区间为对应 Open 的连续语音词元，查询为哪类站点以正常字体显示，模型需在两个选项间选择。文本词元与音频词元分别送入权重冻结的变换器堆栈，归因补丁估计每个注意力头与前馈神经元的因果重要性，按稀疏度筛选电路并依数据、查询与生成位置划分功能子电路。交叠分析与层级余弦相似度显示早期通道分离而深层语义趋同，位置特异均值消融与跨层回贴分别验证抑制与恢复，全程不更新权重，仅替换激活，离线闭集评估为主并辅以自由生成对照，直指文本瓶颈并在融合前放大音频。

**关键实验与核心代价：** 在英语形容词交换闭集评估中，Qwen 音频准确率在完整模型下为 0.33，去除文本电路后变为 0.82，高于干预前，而去除音频电路后降为 0.13，低于完整条件，证实双向因果作用。在 8 种语言 4 类冲突平均上，Qwen 回贴后音频准确率为 0.46，较基线提升 +0.16，Ultravox 回贴后为 0.48，较基线提升 +0.07，均向 0.5 均衡参考靠近而未破坏对齐输入，对齐条件下变化约 0.00。增益具有语言差异，阿拉伯语形容词交换提升 +0.30±0.09，德语形容词交换提升 +0.31±0.09，英语平均仅提升 +0.10±0.05，均经 1 000 次自助重采样估计离散。主导收益来自晚层到早层的单次回贴，多次迭代多为收益递减，代价为两次前向传播与按语言任务搜索源与目标层窗口，固定路径在部分设置出现回退，本文为选择题准确率研究，未使用人工主观听测或神经代理音频质量指标。

**适用边界与深读导览：** 结论成立前提是字面语音的二选一冲突，覆盖 8 种语言的合成与部分自然语音，未涉及情感、韵律或说话人身份等非言语声学属性，自然语音仅验证反事实音频单方向。最优源层与目标层随语言和任务变化，Ultravox 在去除并集电路后仍保留文本偏向，说明背景电路与核心语言能力仍有影响，固定路径迁移与自然语音上的模型差异表明泛化仍不稳定。需复核归因补丁公式、交叠与互换定义及消融与回贴配置，可查阅下文方法概述和架构中的组件与公式说明、核心创新点中的差异提炼，以及实验结果中的主表、消融对照与对齐控制。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以带积分梯度的归因补丁形式化组件重要性并给出忠实度与标准化交并比公式，推导完整可核查。

- 核心优势：双模型英语四类翻转均呈现去除文本电路大幅抬升而去除音频电路进一步压低的双向因果对照。

- 核心优势：回贴增益经1000次自助重采样报告离散度并在8语言及附加模型上复现正向平均提升。

- 主要短板：逐设置在50样本子集优选源目标层窗口，固定31至3路径部分语言任务增益收窄或回退，单路径泛化不稳定。

- 主要短板：并集消融后Ultravox仍保留文本偏向且结论限于字面语音二选一冲突，未覆盖情感韵律等声学属性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 21. [旁语言感知到对话行为：ParaBridge 的同策略自蒸馏桥接](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-235-29efbb36b9/)

> 英文题目：*[ParaBridge: Bridging Paralinguistic Perception and Dialogue Behavior in Speech Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-235-29efbb36b9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 6.6/10 | 技术严谨 7.4/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 8.4/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.235/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.235.pdf)

👥 **作者与机构**

- Yuxiang Wang：The Chinese University of Hong Kong, Shenzhen；Tencent Hunyuan
- Qinke Ni：The Chinese University of Hong Kong, Shenzhen
- Shengbo Cai：Tencent Hunyuan；Tsinghua University
- Wan Lin：The Chinese University of Hong Kong, Shenzhen
- Liqiang Zhang：Tencent Hunyuan
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen；Shenzhen Loop Area Institute；Amphion Technology Co\., Ltd\.

📌 **核心摘要**

**问题与瓶颈：** 语音对话的输入是同时携带词法内容与非词法线索的语音信号，包括说话人身份、情绪状态、韵律与背景声，输出是与之适配的开放式文本回复。当前语音语言模型 (Speech Language Models, SLMs) 虽能在 MMSU 等闭式感知任务上识别副语言线索，Qwen3-Omni-thinking 在副语言相关任务上达到 52.8%，却在真实请求中很少据此调整回复，例如面对儿童声音的安全敏感请求仍给出成人式指导，在 VoxSafeBench 儿童声音任务上安全意识率 (Safety-Awareness Rate, SAR) 仅为 6.11%。作者发现简单的副语言指令支架可在推理时暴露潜在能力，将平均 SAR 从 14.64% 提高到 29.02%，在 EchoMind 平均分从 3.27 提高到 4.31，但该支架在多轮上下文与竞争指令下易被稀释且依赖推理时提示。根本困难在于感知与行为脱节，而非听不见线索。

**核心思路与方法架构：** 与保留单条高分回复做监督的拒绝采样微调 (Rejection Sampling Fine-Tuning, RFT) 和依赖外部打分稀疏奖励的组相对策略优化 (Group Relative Policy Optimization, GRPO) 不同，ParaBridge 让同一模型分饰两角，用有支架视图做密集教师。无支架学生先自主采样一条回复轨迹，有支架教师在同一前缀上给出全词表下一词元分布，学生分布向教师分布做对称 Jensen-Shannon 散度 (Jensen-Shannon Divergence, JSD) 对齐且教师分支停止梯度。目标是对音频查询分布与学生采样轨迹求期望的平均逐词元 JSD，全局更新 LoRA 参数而冻结音频与视觉编码器，推理时仅用无支架学生，无需精选对话、人工标签或外部奖励模型。该设计将支架揭示的何时响应非词法线索转化为自有分布上的读出调整。

**关键实验与核心代价：** 在 VoxSafeBench 无支架评估下，ParaBridge 平均 SAR 从 14.64% 变为 40.33%，高于有支架基线 29.02% 与同期 RFT 的 31.64% 和 GRPO 无支架的 15.67%。在 EchoMind 无支架评估下，平均分从 3.27 变为 3.92，仍低于 ParaBridge 加支架的 4.39，表明训练域内已吸收支架效应而域外支架仍有补充作用。通用能力基本保持，MMAU-Pro 从 63.18% 变为 62.96%，VoiceBench 平均从 68.98% 变为 68.63%，GPQA 从 71.34% 变为 71.43%，波动均在 0.4 个百分点内。关键消融显示对称形式并非主因，将 JSD 换为单向 KL 仅小幅降低 VoxSafeBench SAR 而 EchoMind 几乎不变，将音频教师换为转录文本加副语言描述的文本教师则带来更明显的下降，多轮第三轮 SAR 平均为 7.89%，高于 RFT 的 4.95% 与有支架基线的 4.09%。代价上训练固定在单个 8 卡 H20 节点，1 卡承载 vLLM 采样服务而 7 卡运行 DeepSpeed ZeRO-3 训练，全局批量为 28 并冻结音频与视觉编码器，仅更新秩 64 的全线性层 LoRA 参数，密集逐词元监督使收敛仅需数小时，而 GRPO 依赖单标量法官分数需约 15 小时才收敛，原文称约 5.7 倍墙钟差距仍偏保守，RFT 则封顶于约 33.5% 附近。

**适用边界与深读导览：** 结论成立前提是主干本身存在较大的有支架与无支架行为差，训练默认仅用儿童声音与儿童在场并集抽取的 1000 样本，对讥讽、礼貌、年龄细分、口音、醉酒、疲劳及中英之外语言与方言变体未经验证。跨分布证据限于安全风格训练向共情风格 EchoMind 迁移与 MiMo-Audio-thinking 上的较小增益，不支持从零创造能力的主张。欲深究逐词元对称散度目标与停止梯度设计可查阅方法章节公式 3 至公式 6，欲核对跨任务、跨行为与跨主干泛化及数据量曲线的完整数字可查阅实验章节表格 1 至表格 3 与附录表格 8 至表格 9，机制层集中在最后两层的表示分析可查阅机制分析章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VoxSafeBench无支架SAR从14.64%提升至40.33%并超越有支架基线29.02%与同期RFT31.64%和GRPO15.67%，EchoMind同步提升且通用能力波动在0.4个百分点内。

- 核心优势：固定千样本下前向KL39.23%与逆向KL39.55%仅小幅下降而文本教师降至29.19%的直接消融，证明音频模态来源比散度对称性更关键。

- 核心优势：单8卡H20节点全局批量28与秩64全线性层LoRA配置完整披露，并以5-gram零重叠与WavLM余弦0.12完成训练测试防泄漏校验。

- 主要短板：评估完全依赖DeepSeek-chat与GPT-4o法官且未报告人工评分或人机一致性，所有数字来自单次近贪心运行无误差条且多轮第三轮SAR绝对值仅7.89%。

- 主要短板：训练默认仅用儿童声音与儿童在场中英两轴1000样本，未验证讥讽礼貌年龄细分口音醉酒疲劳及中英之外语言方言且小差距主干增益相应变小。

🔗 **开源资源**

- 代码相关资源：<https://github.com/AmphionTeam/ParaBridge> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 22. [福州话首个公开基准：注音、变调与释义检索](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-618-56ef4ee7aa/)

> 英文题目：*[FuzhouBench: A Benchmark for Eastern Min Chinese with Tone Sandhi Annotations](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-618-56ef4ee7aa/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 5.2/10 | 开源 8.0/10 | 可复现 6.0/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.618/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.618.pdf)

👥 **作者与机构**

- Xiaocan Li：SeeDict Team
- Haoyu Lin：SeeDict Team, Tsinghua Fuzhou School

📌 **核心摘要**

**问题与瓶颈：** 闽东语福州话约有 1,000 万使用者，在主流自然语言处理评测中长期缺席，其音系与词汇和普通话差异显著。论文归纳四个结构难点：非末音节声调由后一音节本调决定的变调系统，非末位置的声母同化，常用字中高达 45% 具 2 种以上声段读音的文白异读，以及锅、筷子、屋、站、蛋等日常词完全另用闽东方言语素的词汇分歧。现有大模型沿普通话拼音先验生成，难以产出合法的榕拼音节，且词典原文查询与口语查询的词汇错位使词面匹配检索失效。

**核心思路与方法架构：** 核心洞察是把词典中可验证的本调与变调对应关系显式存表并用符号规则锁定音系，再用混合检索桥接词面错位，而不让大模型凭普通话先验猜测榕拼。资源层负责对齐底座，以社区词典 SeeDict 为基础整理 22,890 个词条、51,505 条榕拼读音、11,276 条变调标注与 5,160 条释义，另附 3.06 小时双人词典式音频仅作发音参照而不进入三项纯文本任务评测。音系层负责条件改写，输入汉字先经词表映射得到本调榕拼，再查从 8,072 条训练池计数学习的 62 组前后字声调对照表改写非末音节声调并兼顾韵母交替与声母同化，未见上下文回退至单声调众数规则，双字词 houk24 ziu55 到 huk21 ziu55 即为声调加韵母变化实例。检索与评测层负责分工验证，字素到音素与变调预测用冻结参数贪心解码评测 Qwen3 系列与 gpt-5.4-mini，仅 Qwen3-1.7B 低秩适配更新 17.4M 参数作域内上限，定义检索则以 BM25 字符加 2 元切分与 326M 参数 bge-large-zh-v1.5 向量并行打分，经倒数融合选出 50 个候选再由 568M 参数交叉编码器重排至前 10，从而分别直击变调条件依赖与口语词汇错位根因。

**关键实验与核心代价：** 在 500 词分层字素到音素测试集（1 至 4 字各 125 词，种子 42）上，词级准确率指标下 Qwen3-1.7B 低秩微调达 17.20%，高于同集最强少样本基线 gpt-5.4-mini 的 2.40%，对应音节准确率 43.06% 与声调准确率 61.85%，证明可学但远未饱和。在 8,880 条原文查询与 11,225 条口语化查询的定义检索评测中，MRR 指标下 BM25 从 0.799 跌至 0.372，低于同期向量检索的 0.684，而倒数融合基线经交叉编码器重排从 0.560 升至 0.716，收复大部分领域内差距。代价集中在长度泛化上，二音调规则在双音节词为 45.97% 但三音节词仅 1.89%、四音节以上为 0%，长词变调扩展仍是开放问题。

**适用边界与深读导览：** 结论成立前提是城市福州音为主的词典词与短语、纯文本评测与种子 42 的固定抽样，未覆盖连江、长乐、罗源等次方言连续语流、跨说话人变调与实时部署。口语查询多由大模型改写，自然度低于人工撰写，200 条人工池仅作复制验证，音频亦未进入任务评测。想深究星型表连接与覆盖率计算可看方法概述和数据统计，想核对符号表与检索管线增益可看实验结果两表及相邻分析，想复现低秩适配与重排配置可看附录细节与局限讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个闽东语公开基准整合22890词条、51505条榕拼与11276条显式变调标注并定义三项针对性任务。

- 核心优势：完整符号规则变调词级44.80%领先最佳大模型17.6个百分点，重排器两池各提升约0.15MRR且系统排序经人工池复制验证。

- 核心优势：十表星型架构计数精确并由公开recount.py重算，文件MD5全通过且4个疑似削波已标记，数据治理透明。

- 主要短板：仅2位发音人且说话人2几乎只贡献单音节本调，次方言仅覆盖市区音，跨说话人变调与连续语音未验证。

- 主要短板：音频任务时统一重采样至24kHz并作语音活动检测修剪，但原文未披露具体检测器阈值，存在复现缺口。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Nang-muoi-sing/FuzhouBench> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 数据相关资源：<https://github.com/Nang-muoi-sing/FuzhouBench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 23. [接力式双路径推测生成实现低延迟高质量实时对话](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1201-824625465c/)

> 英文题目：*[RelayS2S: Dual\-Path Speculative Generation for Real\-Time Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1201-824625465c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 5.4/10 | 工程/实践 7.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1201/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1201.pdf)

👥 **作者与机构**

- Long Mai：Trinity College Dublin, Ireland
- Junli Liang：University College Dublin, Ireland

📌 **核心摘要**

**问题与瓶颈：** 实时口语对话要求系统在用户话轮结束后约 200 ms 内起音，同时保持语义质量。端到端语音到语音 (speech-to-speech, S2S) 模型可即时起音并原生支持轮次抢占、反馈声与打断处理，但语义较弱。级联管线先经自动语音识别 (automatic speech recognition, ASR) 再调用大语言模型 (large language model, LLM)，质量更强但起音时延随模型规模增长。逐拍生成每 160 ms 产出一个词元，若流式文本到语音合成 (text-to-speech, TTS) 需缓存 5 词至 8 词才起音，则至少引入约 0.8 s 至 1.3 s 延迟。作者观察到 5 词 S2S 前缀中 82.5% 至 95% 在上下文中可用，这为投机式前缀复用提供了前提。

**核心思路与方法架构：** 与最接近的纯级联基线相比，RelayS2S 保留双端组件不变，增量在于话轮检测后双路并行与文本域接力。流式用户语音经对数梅尔滤波器组特征提取，进入流式 conformer 编码器与两级因果一维卷积适配器，每 160 ms 输出一个语音表示，与智能体词元嵌入按元素相加后送入 Qwen2.5-0.5B 主干。主干词表扩展了 [SIL]、[BOC]、[BOS]、[STP] 与 [EOS] 等双工控制符，统一对话控制与词汇生成。检测到 [BOS] 后模型分叉为主在线流与投机流，主流保留实时音频与键值缓存以检测抢话，投机流置零后续语音输入并以最高速自回归起草 5 词前缀。轻量验证器复用解码器隐状态与校准信号打分，提交时前缀与慢路续写写入同一文本缓冲，由同一 ElevenLabs 流式会话合成约 2 s 音频，形成接力余量。

**关键实验与核心代价：** 在合成对话 1,000 组会话 2,175 个上下文与真实语音对话 2,000 组会话 2,000 个上下文上，以首块时延与 Gemini-3-Flash 文本打分及低质量率评价。以后端 GPT-4.1 为例，合成集 P90 首块时延从级联的 1,006 ms 降至 RelayS2S 的 81 ms，平均质量均为 4.84 分，低质量率从 5.6% 变为 5.3%。真实集平均首块时延从 748 ms 变为 269 ms，共降低 479 ms，平均质量从 4.70 分变为 4.67 分，低质量率从 9.8% 变为 10.9%，保留约 99% 级联质量。质量评价为大模型代理打分，未做语音自然度人工平均意见分听测。在真实集回退分解中，同一 ASR 在回退轮次上的 WER（词错率）为 8.7%，高于提交轮次上的 2.8%，表明回退与声学难度相关。代价方面验证器仅增约 10 ms，合成集回退 8.1% 而真实集回退 29.3%，3 词前缀在 GPT-4.1 下 27.5% 提交轮次出现接力停顿，延长至 7 词可缓解。

**适用边界与深读导览：** 结论成立依赖英语 5 词约 2 s 音频余量、慢路接口时延分布及验证器阈值 0.50 的取舍，不覆盖其他语言信息密度、无正字法分词场景与安全敏感部署。真实集回退轮次声学难度更高且含罕见实体，慢路对 63.2% 坏前缀实现了对话内修复，剩余约 1.98% 为不可约接力代价。欲深究分叉条件、验证器公式、接力余量分布与前缀长度消融，可查阅下文方法与实验对应小节及附录阈值扫描。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：合成集P90从1006ms降至81ms且平均质量同为4.84分，真实集平均从748ms降至269ms并保留约99%级联质量，跨后端趋势一致。

- 核心优势：3词至7词有无验证器门控直接消融显示无门控低质量率升5.7个百分点，有门控稳定在1.1个百分点带内，保护幅度随长度扩大。

- 核心优势：法官经3人专家面板验证Cohen κ达0.70且运行间Fleiss κ达0.81，质量指标附95%自举百分位置信区间B为5000。

- 主要短板：评价高度自动化，无感知响应性、交接韵律连续性与打断自然度用户研究，亦无语音自然度人工平均意见分听测支撑。

- 主要短板：编码器输出维数卷积核长步长等具体数值未披露，损失权重学习率批量优化器步数调度等关键训练配置缺失较多。

- 主要短板：真实集回退率达29.3%使P90达655ms且全部为英语，5词约2s余量与阈值0.50取舍需为其他语言重推。

🔗 **开源资源**

- 代码相关资源：<https://github.com/mailong25/relays2s> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 24. [回溯前缀树如何实现语音大模型的细粒度信用分配](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1327-b25da86f76/)

> 英文题目：*[LEAF: Growing Trees Without Branching for Speech\-Aware Large Language Model Post\-Training](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1327-b25da86f76/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1327/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1327.pdf)

👥 **作者与机构**

- Argyrios Gerogiannis：机构信息未能从会议 PDF 纯文本可靠映射
- Yekaterina Yegorova：机构信息未能从会议 PDF 纯文本可靠映射
- Mark A\. Hasegawa\-Johnson：机构信息未能从会议 PDF 纯文本可靠映射
- Venugopal Veeravalli：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 语音感知大语言模型（Speech-Aware Large Language Model，SALLM）后训练需把长时语音与文本指令映射为回答或译文，奖励往往只在序列末端可得。组相对策略优化（Group Relative Policy Optimization，GRPO）类方法为每个响应计算终端奖励并把同一标量优势广播到全部词元，丢失了哪个前缀带来好坏结果的位置信息。在开放式语音问答与语音翻译中，同一音频条件下的采样经常共享前段措辞，只在声学或语义不确定处分叉，粗粒度广播会稀释跨度级信号。在线树搜索要从中间状态额外解码并维护分支，对长语音与分批解码代价过高。

**核心思路与方法架构：** 与最接近基线的实质增量是保留 GRPO 的成批独立同分布采样，只把优势估计器换成回顾式前缀树上的分段常数跨度优势，并在低秩自适应（Low-Rank Adaptation，LoRA）预算下训练。沿一条语音条件输入看，模型先采样 K = 8 个完整响应并记录每个词元的惊奇度，再按惊奇度降序贪心挑选至多 B = 2 个全局边界并用间隔规则避开邻近高不确定区，接着在每个边界按长度为 p 的词元前缀是否完全相同分组，只保留规模至少为 2 的前缀节点并以其后代终端奖励均值估计前缀价值，最后把每条响应切分为节点间跨度与尾部跨度并赋予全局加局部优势，经批量归一化后代入带 KL 约束的截断目标，只更新 LoRA 适配器而冻结主干与参考策略。

**关键实验与核心代价：** 在 LibriSQA 的 Granite Speech 3.3 2B 设置下，句子级 BLEU 从 LoRA GRPO 的 40.73 变为 LEAF 的 45.82，高于已报告全参数 GRPO 的 44.90，且训练参数从 3.01B 变为 133.7M，即 22.5 倍减少；在 Granite Speech 3.3 8B 上从 46.40 变为 47.33，训练参数从 8.65B 变为 218.9M，即 39.5 倍减少。受控对比覆盖长问答与翻译，DailyTalk BLEU 从 17.56 变为 22.61，LongAudio 从 22.44 变为 31.12，CoVoST2 英语到德语在 2B 骨干上从 27.77 变为 30.57，GEMBA 直接评估 0-100 分与 M-Prometheus 1-5 分量表同向提高，尾部条件风险价值与成对偏好亦改善。评测全部使用自动 n-gram 指标与大模型裁判，未提供人工听测。代价侧输出更紧凑且无需额外解码，在 2B 运行中单步时间从 12.52 s 变为 8.36 s，即 33.2% 减少。

**适用边界与深读导览：** 结论成立依赖分叉可行性，即同批采样在足够深的位置共享可复用前缀并带来可区分奖励，极短输出或分叉稀疏任务收益有限，且训练奖励仅为 BLEU，语音全部为英语源。单一种子与 3 张 A40 GPU 条件限制了方差刻画，跨语言与更平滑奖励的影响未测量，跨论文可比仅限 LibriSQA，CoVoST2 因提示与格式化差异不可比。欲复核公式推导可看定理部分的跨度优势有效性与分叉预算权衡证明，欲复核机制取舍可看分叉预算与优势形式消融及分叉深度统计。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LoRA LEAF在四项公开语音问答与翻译集上全面超越同预算LoRA GRPO，并以133.7M/218.9M训练参数超越B级全参数GRPO。

- 核心优势：保留K=8同分布采样仅替换为回顾式前缀树分段常数跨度优势，分离惊奇度选位与精确匹配保留，机制清晰可验证。

- 核心优势：以定理形式给出跨度优势有效性、分叉预算权衡与纯碰撞浅层偏置证明，并用自助法报告95%置信区间与尾部风险。

- 主要短板：质量判断全部来自自动n-gram与M-Prometheus等大模型代理裁判，未提供人工听测MOS/CMOS/ABX，主观结论需谨慎解读。

- 主要短板：每种设置仅单一种子且全部语音为英语源、训练奖励仅为BLEU，跨语言与更平滑奖励影响未测量，VoiceBench泛化缺方差细节。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Grimoid/LEAF> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 25. [长时聆听思考：以审慎感知与认知修正提升音频推理](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1769-f1d688d2ee/)

> 英文题目：*[Long Listening Thoughts: Eliciting Open Auditory Reasoning with Deliberative Perception and Cognitive Refinement](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1769-f1d688d2ee/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.3/10 | 技术严谨 7.6/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1769/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1769.pdf)

👥 **作者与机构**

- Jaeyeon Kim：Carnegie Mellon University
- Chao\-Han Huck Yang：NVIDIA
- Luoyi Zhang：Carnegie Mellon University
- Chan\-Jan Hsu：Carnegie Mellon University
- Fernando Ruiloba Portilla：Carnegie Mellon University
- Jinchuan Tian：Carnegie Mellon University
- Shinji Watanabe：Carnegie Mellon University
- Carlos Busso：Carnegie Mellon University

📌 **核心摘要**

**问题与瓶颈：** 本文处理音频问答推理，输入为最长 30 秒的语音、声音事件或音乐混合声学片段与自然语言问题，输出为短推理轨迹与最终答案。现有大音频语言模型在通用基准上以感知错误为主要失败来源，难以分辨低层声学属性与精细时间结构。已有后训练数据多依赖粗粒度事件标签或模型自生成描述，信息维度单一且受限于模型自身听觉上限，无法提供超越基座的审慎感知依据。同时音频领域缺乏显式利用验证与回溯等认知行为的长推理扩展策略，难以通过测试时扩展实现自我修正。

**核心思路与方法架构：** 与最接近的 AF-Think 短思维链及视觉域直接蒸馏长思考做法相比，本文增量在于保留源问答并外挂多方面稠密描述与思维续写，再以 SFT 与直接偏好优化分工解耦。阶段 1 并行构建稠密描述 d，语义分支用 Qwen3-Omni-Captioner，声学分支由 Qwen3-VL-32B 读取带网格与轴线信息的频谱图，时间分支拼接 Whisper-large-v3 转写时间戳、pyannote 说话人分离、基于 BEATs 的声音事件检测在 0.2 与 0.5 双阈值下的边界，以及对含音乐片段的 allin1 音乐结构与 autochord 和弦识别。阶段 2 由指令模型 Qwen3-Next-80B-Instruct 改写更难问题并以 d 为代理验证可解性，阶段 3 合成感知有误的短错轨迹，阶段 4 由推理模型 Qwen3-Next-80B-Thinking 在原轨迹后接 `Let me listen again`、`Wait` 等触发词续写长轨迹，保持前缀不变并将答案置于单个 `<answer>` 中。SFT 仅用正确短轨迹与正确转精炼轨迹全量更新语言模型、音频编码器与投影层，DPO 再用三类偏好对比安装纠错行为，未说明流式或严格因果约束。

**关键实验与核心代价：** 在 MMAU Test-mini 上，基座 Qwen2.5-Omni-7B 准确率为 71.5，经 LLT SFT 到 DPO 后为 78.2，高于同基座 AF-Think 全量 SFT 的 73.9。在同一设置下，MMAR 从 56.7 变为 63.7，MMSU 从 60.6 变为 66.0，均高于已列多数同规模基线，但在 MMAR 上仍低于 Audio-Thinker 的 65.3。原文未报告人工主观听感对比。主导收益来自正确转精炼轨迹，而将错转正轨迹直接加入 SFT 会使全量准确率从 76.3 回落至 75.8，从 62.2 回落至 61.4，从 65.0 回落至 64.1，构成明确负结果。加 AVQA GRPO 后为 78.7、65.3 与 64.9，MMSU 出现回落。代价方面，SFT 使用 1.16M 条轨迹，DPO 使用 60k 对偏好，另在 8k 条 AVQA 上做 GRPO，训练在单节点 8 张 NVIDIA H100 上完成且均为单次运行，原文未披露推理时延与显存实测。

**适用边界与深读导览：** 结论成立前提为最长 30 秒的公开研究音频与 AF-Think 分布内语音、声音与音乐问答，未验证更长录音、欠代表域与实时部署表现。项目页提供定性示例可对照试听现象与基线行为差异。需深究稠密描述构造、思维续写提示与验证规则可查方法概述和架构，需核对消融、跨基座泛化与音频消融细节可查实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同基座下LLT两阶段在三基准一致超越AF-Think全量基线并附直接轨迹组合消融验证。

- 核心优势：四阶段稠密描述与思维续写分工明确，SFT仅用正确轨迹而DPO安装纠错并给出β与GRPO公式。

- 核心优势：跨Qwen2-Audio与Qwen3-Omni双基座及AudioMCQ跨数据集均实现一致正向增益。

- 主要短板：全部报告结果为单次运行未报告多种子方差，且基座复现值与报告值存在差异需固定版本。

- 主要短板：触发纠错分析依赖GPT-4.1-mini推断触发前答案，可能引入判定偏差且人工检查仅96对抽样。

🔗 **开源资源**

- 演示资源：<https://jaeyeonkim99.github.io/llt> → <https://jaeyeonkim99.github.io/llt/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 26. [语音助手端到端评测如何兼顾仿真保真与准确体验](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2182-2e14b57087/)

> 英文题目：*[EVA\-Bench: A New End\-to\-end Framework for Evaluating Voice Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2182-2e14b57087/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.4/10 | 技术严谨 8.4/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.6/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2182/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2182.pdf)

👥 **作者与机构**

- Tara Bogavelli：ServiceNow AI Research
- Gabrielle Gauthier Melancon：ServiceNow AI Research
- Katrina Stankiewicz：ServiceNow AI Research
- Oluwanifemi Bamgbose：ServiceNow AI Research
- Fanny Riols：ServiceNow AI Research
- Hoang H Nguyen：ServiceNow AI Research
- Raghav Mehndiratta：ServiceNow AI Research
- Lindsay Devon Brin：ServiceNow AI Research
- Hari Subramani：ServiceNow AI Research
- Joseph Marinier：ServiceNow AI Research
- Sridhar Krishna Nemala：ServiceNow AI Research
- Anil Madamala：ServiceNow AI Research
- Srinivas Sunkara：ServiceNow AI Research

📌 **核心摘要**

**问题与瓶颈：** 语音代理在企业客服等场景通过多轮口语完成任务，输入为带口音和噪声的连续音频，输出为需实时播放的语音与工具调用，语音稍纵即逝且线性不可回看，延迟直接影响自然度。现有评测或只看单轮转写与工具正确性，或缺少对策略忠实与关键实体口播准确性的音频级检验，也缺少对推进效率、简洁度与轮次时机的体验度量。更根本的困难在于仿真与度量相互耦合，模拟用户一旦偏离目标或行为失真就会污染评分，而级联、混合与端到端语音到语音三种架构分工不同却需同场比较。

**核心思路与方法架构：** 与最接近的实时双机器人对话评测相比，增量在于验证门控再生与双复合指标加架构感知评分，保留全自动音频会话与确定性工具执行。单条样本追踪如下，用户模拟器按场景目标与决策树生成意图文本并经会话式语音合成转换为音频，用户侧输入为 8000 Hz μ-law 电话音频，录音存为 16 位 PCM 单声道三路文件，经 WebSocket 与被测代理交互，工具执行器同步改写场景数据库副本，三路日志合并为带中断标记的线性轨迹。随后确定性门与法官模型先剔除模拟器失误并触发重跑，再按架构归属选择评分依据，对文本推理用转写或意图文本评分，对口播实体直接听音频评分，最终按阈值聚合成平均与可靠表现。

**关键实验与核心代价：** 在 213 个场景与 12 个系统上，干净条件每场景 5 次试次，口音、咖啡馆噪声及组合扰动在 90 个场景子集每条件 3 次试次下，准确率 EVA-A 与体验 EVA-X 的 pass@1 均无系统同时超过 0.5。峰值与可靠表现差距中位数在 EVA-A 为 0.44。口音与噪声扰动平均变化最高达 0.314，组合下级联与 S2S 呈现不同退化模式。关键实体转写准确率与任务完成相关系数 r = 0.93，p = 0.002。Scribe-v2.2-Realtime 关键实体转写均值 0.971，次优 Parakeet-1.1 为 0.775，差距超 0.19。单模型完整评测需 1875 个样本，含法官调用成本较高。

**适用边界与深读导览：** 结论仅在英语、三企业域、默认轮次检测与模拟工具条件下成立，未覆盖多语言、真实电话网络与实时生产优化，口音条件与音色身份混杂且噪声覆盖单一。想深究阈值校准与轮次曲线可查附录 E，想复现模拟器与扰动实现可查附录 D 与 G，想定位实体与延迟瓶颈可查附录 F 的诊断分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：验证门控再生在评分前剔除模拟器失误并触发重跑，四系统统计12.0%重跑，切断腐败样本污染评分。

- 核心优势：213场景12系统多试次评测结合人-法官κ0.777-0.845一致性、方差分解与置换检验，统计控制严密。

- 核心优势：三企业域213场景库与评测代码随基准以MIT协议开放，附录提供模拟器与法官提示词实现。

- 主要短板：混合n=2与S2S n=3样本过小，组间Bootstrap区间退化为描述性离散，不宜外推为架构类型效应。

- 主要短板：结论仅限英语、三企业域与模拟工具条件，口音音色混杂且噪声覆盖单一，未覆盖多语言与真实电话网络。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ServiceNow/eva> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 27. [联合轨迹监督如何让流式语音翻译摆脱大数据依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1135-7a9097bc36/)

> 英文题目：*[SimulS2ST\-Omni: Data\-Efficient Streaming Speech\-to\-Speech Translation via Explicit Trajectory Supervision](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1135-7a9097bc36/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1135/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1135.pdf)

👥 **作者与机构**

- Rongshen He：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co\., Ltd\.
- Xinyu Liang：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co\., Ltd\.
- Dekun Chen：The Chinese University of Hong Kong, Shenzhen
- Jiaqi Li：The Chinese University of Hong Kong, Shenzhen
- Mingjie Chen：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co\., Ltd\.
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co\., Ltd\.

📌 **核心摘要**

**问题与瓶颈：** 流式语音到语音翻译以连续源语音为输入，以目标语音波形为输出，要求在未听全句时增量提交并控制延迟。现有路线或依赖句子级边界、对齐触发与单调注意力，在无分句长流上缺乏稳定训练接口，或依赖超过 4 万小时配对音频、专家对齐与复杂强化学习。根本困难有二：一是长流是隐式读、等、写路径问题，语音输出还要求对声学语义码作不可撤销的时间敏感提交；二是同一解码器同时承担理解、文本规划与稠密码预测，统一理解与生成存在表征冲突，在低资源下被放大。

**核心思路与方法架构：** 与最接近的统一解码器基线的实质增量是保留相同语音编码器、基座初始化、语义码表与冻结声学后端，只改变目标侧监督与参数化。单条样本先经强制对齐得词边界，再经跨语言词对齐定最早可提交源前缀，并经单调化吸收局部语序重排，再将目标音频语义码按目标词边界切分并继承同一边界，按源块合并为离散读、等、写轨迹。训练目标为分块联合对数似然，块上下文包含已消费源语音与已生成文本加码序列。Thinker 负责目标文本规划并输出隐状态，0.4B 参数 Talker 以该隐状态加对齐文本嵌入为条件生成语义码，流匹配保留最近 4 秒源音频与 2 秒已生成音频作提示上下文，延迟乘子 m 将多个源块合并为一步，单个检查点覆盖 m 为 1 至 12 的延迟档。

**关键实验与核心代价：** 在 CVSS-T 离线集上，3B 参数 Thinker-Talker 的 ASR-BLEU（对合成语音转写后再计 BLEU，越高越好 ↑）在英译中为 31.12，在中译英为 25.18，高于匹配 Dec-only 基线的 27.12 与 23.41，文本 BLEU（↑）为 33.73 与 26.41，高于基线的 31.59 与 24.90，但声学侧 A.PCP（韵律一致性，越高越好 ↑）与 SIM-O（说话人相似度，越高越好 ↑）低于基线。RealSI 句子级流式中 Talker 在各延迟档高于 Dec-only 与 SeamlessStreaming，波束搜索下高延迟档超过自身离线参考与开源离线 UniSS-Q。ACL60/60-dev 长流英译中流式文本翻译在 m3 档经波束搜索达到 52.30 BLEU（↑），高于同延迟区学术基线。消融显示无单调过滤时 m1 档 BLEU 跌至英译中 4.59 与中译英 3.56，NIR 过滤后恢复至 21.14 与 11.98；配对数据降至 10% 时保留辅助多任务仍接近全量，去掉辅助后英译中 m1 从 17.30 降至 9.47。人工听测总体分在延迟匹配 m5 档为英译中 4.15 对 4.12、中译英 4.64 对 4.01。代价是 Dec-only 约消耗 2 倍 GPU 小时，计算感知延迟比理想延迟平均增加约 2 秒。

**适用边界与深读导览：** 结论成立前提是中英双向、合成目标语音训练、真实人声评测，以及编码器与声学后端冻结。未覆盖多语种、真实同传训练对、端到端流式声学后端与跨块韵律连贯失效场景，附带演示页可对照试听现象与基线差异。欲深究单调边界、联合分布分解与三阶段训练配置，可查阅下文方法概述和架构、细节详述与附录评测协议。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留相同编码器与冻结声学后端下仅改变目标侧监督与参数化，形成严格匹配的双骨干受控对比。

- 核心优势：在多项公开基准上形成连续质量延迟前沿，并保留单调过滤与配对预算去辅助等直接退化对照行。

- 核心优势：配对预算降至10%保留辅助混合时仍接近全量，展现低资源配方在低延迟档的稳健性。

- 主要短板：配对流式数据经合成对齐过滤而非自然同传采集，强制对齐在口误时把首词压成0.08秒碎片触发过早提交。

- 主要短板：人工听测总体分差距微小且英译中配对检验不显著，第二套ASR重算未完整披露全部数值。

- 主要短板：未提及代码权重数据集可验证链接，附录仅称最终清单将在公开代码版本中列出。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 28. [HoliTok 以渐进变分隐空间统一语音重建合成与识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1308-3461aadb43/)

> 英文题目：*[HoliTok: A Continuous Holistic Tokenization with Robust Dual Capabilities of Speech Generation and Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1308-3461aadb43/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.9/10 | 技术严谨 6.1/10 | 实验充分 7.5/10 | 清晰度 6.5/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1308/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1308.pdf)

👥 **作者与机构**

- Bohan Li：机构信息未能从会议 PDF 纯文本可靠映射
- Lianshi：机构信息未能从会议 PDF 纯文本可靠映射
- Hankun Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Yiwei Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Yu Xi：机构信息未能从会议 PDF 纯文本可靠映射
- Zhihan Li：机构信息未能从会议 PDF 纯文本可靠映射
- Da Zheng：机构信息未能从会议 PDF 纯文本可靠映射
- Colin Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Yu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 统一语音基础模型要求同一连续表征同时可解码为高质量波形、可被语言模型学习并保留语义信息。梅尔频谱等声学前端是 48 kHz 波形的稠密帧序列，冗余且难建模，自监督表征语义丰富但不易解码，离散编解码器的量化与多码本带来信息损失与建模复杂度，现有连续分词器多只优化重建或合成。MingTok-Audio 类方案固定低层声学隐变量再外加语义模块，导致生成与理解建模空间不一致，统一负担被转嫁给下游复杂设计。

**核心思路与方法架构：** 与固定声学隐变量加外部语义模块的做法不同，HoliTok 渐进塑造同一个变分自编码器隐空间，使其依次获得保真重建、序列正则与语义信息。48 kHz 波形经一维卷积与 6 个因果下采样块以总跳长 1920 下采样为 25 Hz 的 128 维声学表示，下采样率依次为 2、2、2、4、6、10，核尺寸为 4、4、4、8、12、20，通道宽度从 12 倍增至 768，每块后接 6 层空洞因果卷积残差栈。时序变分瓶颈含 4 层长短期记忆块与输入输出线性层，再以 1×1 卷积预测对角高斯均值与对数尺度并采样，编码器除末端 2 帧前视卷积外保持因果，解码器为类 BigVGAN 生成器。第三阶段联合优化编码器与瓶颈，以冻结 WavLM 第 23 层帧级蒸馏与 x 向量话语级蒸馏补充语义，以任务条件监督保留识别、情感、字幕与事件信息，下游同一隐序列送入语言模型，生成分支以语义隐状态条件流匹配扩散变换器预测下一隐块，理解分支以语言模型头预测下一文本词元。

**关键实验与核心代价：** 在 LibriSpeech test-other 重建中，HoliTok 以 7.5 × 压缩比和 25 个词元每秒实现窄带 / 宽带感知语音质量评估（perceptual evaluation of speech quality，PESQ，越高越好 ↑）4.10 / 4.01，高于同架构直接训练变分自编码器的 3.18 / 2.65，短时客观可懂度（short-time objective intelligibility，STOI，越高越好 ↑）从 0.925 升至 0.974，词错率（word error rate，WER，越低越好 ↓）从 5.41 % 降至 4.22 %，原文称其在说话人相似度与情感相似度上为参评表示中最优。在统一建模中，Seed-TTS 英文子集合成 WER 从 Semantic-VAE 的 102.32 %、MingTok-Audio 的 51.06 %、HoliTok-Base 的 27.85 % 降至 HoliTok-Unite 的 7.20 %，中文子集从 99.30 %、18.17 %、4.40 % 降至 1.78 %，而 LibriSpeech test-clean 识别 WER 为 5.48 %，高于 MingTok-Audio 的 4.62 %，呈现生成更强而理解略弱的平衡。代价方面第二阶段散度权重为 0.1，第三阶段增至 7.0，移除多任务监督会使 Seed-TTS 英文子集统一合成 WER 从 27.85 % 升至 110.05 %，仅加强变分正则不足以保证生成友好性。

**适用边界与深读导览：** 结论成立前提是 48 kHz 语音输入、25 Hz 连续隐变量与自回归加扩散变换器共享主干，未覆盖环境声、音乐的系统泛化，也未验证纯扩散或全非自回归统一范式，含内部 500K 小时训练数据的部署需遵循同意与溯源限制。欲深究保真传递界与变分代理目标可查方法阶段目标与附录证明，欲核对统一建模、扩散变换器初始化影响与完整消融可查下游架构配置与附录完整消融表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一AR+DiT共享主干下HoliTok-Unite将统一合成英文WER从51.06%降至7.20%，中文降至1.78%且三组说话人相似度最高。

- 核心优势：三阶段渐进塑造同一128维25Hz变分隐空间，散度权重从0.1增至7.0并结合WavLM帧级与x向量话语级蒸馏，链条完整可核对。

- 主要短板：自称低延迟因果变分自编码器却未报告任何RTF、算法前瞻、帧块延迟与测试硬件规格，仅属口头声称无实测支撑。

- 主要短板：附录保真传递界依赖未经实证验证的冻结解码器局部Lipschitz假设，且解码器前视配置未说明，存在严谨性缺口。

- 主要短板：可控合成仅以图示报告趋势而缺精确数值与显著性检验，NMOS亦未报告置信区间与盲测细节，统计支撑不足。

🔗 **开源资源**

- 代码相关资源：<https://github.com/bovod-sjtu/HoliTok> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 29. [短语级对比引导如何恢复语码切换中的本族口音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1325-9521c460c1/)

> 英文题目：*[Phrase\-Localized Language\-Contrastive Guidance: Training\-Free Localized Accent Control for Code\-Switching Text\-to\-Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1325-9521c460c1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 7.9/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1325/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1325.pdf)

👥 **作者与机构**

- Che Hyun Lee：Department of Electrical and Computer Engineering, Seoul National University
- Sangkwon Park：Department of Electrical and Computer Engineering, Seoul National University
- Donghun Kang：Department of Electrical and Computer Engineering, Seoul National University
- Dongwook Lee：Interdisciplinary Program in Artificial Intelligence, Seoul National University
- Youngho Cho：Interdisciplinary Program in Artificial Intelligence, Seoul National University
- Heeseung Kim：Department of Artificial Intelligence, University of Seoul
- Sungroh Yoon：Department of Electrical and Computer Engineering, Seoul National University；Interdisciplinary Program in Artificial Intelligence, Seoul National University；AIIS, ASRI, INMC, and ISRC, Seoul National University

📌 **核心摘要**

**问题与瓶颈：** 面向句内语码切换的跨语言文本到语音合成以上下文文本与说话人参考语音为输入，以目标语音波形为输出，需在保持基质载体流畅与音色一致的同时让嵌入短语呈现母语口音。现有零样本多语言基座将说话人身份与提示语音的母语发音习惯纠缠，标准无分类器引导 Classifier-Free Guidance（CFG）在全序列施加统一尺度，将每一帧推向单一矩阵语言条件，抹平局部语言切换并引发嵌入段误读与声学畸变。即便支持 600 余种语言的离散扩散基座仍存在此类跨语言口音泄漏，根因在于缺乏帧级空间分辨率与独立口音控制。

**核心思路与方法架构：** 与全局引导基线相比，本文保留矩阵语言全局引导并新增与掩码门控解耦的对比转向增量，骨干冻结且无需微调或辅助模型。沿英文载体 I love 与韩语嵌入 매콤한김치 的单条样本，系统将语言标签、文本词元、参考语音与部分掩蔽目标音频拼接为前缀，在 0.81B 参数 28 层 8 码本离散扩散骨干上经 32 步双向去噪预测被掩蔽区的对数几率（logit）。注意力探测在第 8 层与第 12 层取头间最大池化并以最大值索引映射到文本跨度得到二值掩码，经双标签并集与 k = 4 对称膨胀至正负 10 帧形成高召回掩码，最终对数几率以掩码为开关叠加独立尺度 λ 的跨语言对比向量，在掩码内强化短语母语发音而在掩码外维持载体与音色。

**关键实验与核心代价：** 在 5 种语言 12 个方向各 100 条共 1200 条合成语码切换语料上，最终配置 M4+XU λ = 7 相对无引导基线将混合错误率从 0.564 降为 0.445，将嵌入短语语言准确率从 0.233 升为 0.518，将语言识别置信度从 0.247 升为 0.588，预测自然度指标 UTMOS（越高越好 ↑）从 3.411 降为 3.285，说话人相似度从 0.973 变为 0.969。人工听测中完整句全局质量 MOS（越高越好 ↑）为 3.931 对 4.007，95% 置信区间重叠，孤立短语母语偏好在 488 次评价中本方法获 292 票对基线 95 票与持平 101 票，去持平后偏好率为 75.5%。关键消融显示双标签并集与膨胀将混合错误率从 0.455 优化至 0.445，而半径从 3 扩至 10 仅使混合错误率变化 0.002，证实去噪缓冲吸收过膨胀。最显著代价是自然度代理指标随 λ 线性下降且 λ 超过 7 后陡降，运行需回退至 eager 注意力使实时因子从 0.024 升至 0.053，但仍约为 19 倍快于实时。

**适用边界与深读导览：** 结论成立依赖离散扩散骨干的双向去噪缓冲与已知嵌入短语字符跨度，同形异语混合需语言标识或手动提供，验证集中于高资源语言且人工听测仅覆盖日语到英语与韩语到英语并由英语母语者评判，单字插入增益收窄且短段语言识别噪声更大。过度增大 λ 可能产生夸张口音，母语化程度需按应用调节，λ = 0 即回退为基线。演示页可对照试听嵌入段母语感与载体连续性，深究解耦推导可查下文公式与消融表，人工协议与真实语料复核见附录。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以掩码门控独立尺度λ解耦全局CFG的对比转向公式，骨干冻结无需微调且λ=0可回退为基线。

- 核心优势：在1200条12方向上MER由0.564降至0.445、LAe由0.233升至0.518，并附λ与掩码半径及掩码来源直接消融与人工MOS与AB验证。

- 主要短板：人工听测仅限日韩到英语2个方向并由英语母语者评判，且AB仅在LAe=1的oracle子集上比较存在选择偏倚。

- 主要短板：主评测依赖合成高资源语料与已知嵌入字符跨度，低资源迁移未知且单字插入增益收窄短段识别噪声更大。

🔗 **开源资源**

- 论文所列链接：<https://saga1214.github.io/PhraseLocalizedLCG/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 30. [指令对齐的全模态描述：修订精修统一图像视频与音频](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1355-ee0ad46425/)

> 英文题目：*[AnyCap: Omni\-Modal Captioning with Instruction Alignment](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1355-ee0ad46425/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 3.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1355/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1355.pdf)

👥 **作者与机构**

- Yiming Ren：Tsinghua University；Shanghai AI Laboratory
- Zhiqiang Lin：Tsinghua University
- Yu Li：Tsinghua University
- Meng Gao：Tsinghua University
- Junjie Wang：Tsinghua University
- Zicheng Lin：Tsinghua University
- Jifeng Dai：Tsinghua University；Shanghai AI Laboratory
- Yujiu Yang：Tsinghua University
- Wenhai Wang：Shanghai AI Laboratory；The Chinese University of Hong Kong
- Ruihang Chu：Tsinghua University

📌 **核心摘要**

**问题与瓶颈：** 可控描述任务输入为图像 mimg、视频 mvid 或音频 maud 加上自然语言指令 q，输出需同时满足内容指向与风格约束的描述文本。现有基座多模态大模型多为通用理解模型，虽能偏向指令焦点，却常输出宽泛描述或无关细节，长度嵌入与边界框等控制接口彼此孤立，难以组合细粒度需求。直接用指令微调基座模型易损伤通用语言能力，而图像偏重外观、音频偏重事件与韵律等模态差异又迫使各模态维护独立模型。数据侧多为单模态粗粒度媒体描述对，音频尤缺长描述，BLEU 与 CIDEr 等词重叠指标缺乏语义感知，直接用大模型打分则随指令类型大幅波动。

**核心思路与方法架构：** 与最接近的 Aligner 式静态文本到文本纠偏不同，AnyCap 保留其由粗到精的修订思想，但把对齐目标改为由每条 q 动态指定的多模态条件修订，基座参数全程冻结。沿单条样本看，冻结的基座模型先由 m 生成通用初稿 y0，AnyCap 以三元组 m、q 与 y0 为联合条件经由公式 \(y_c = M_a(m, q, y_0)\) 生成终稿 y_c。模态侧用 InternViT 处理图像与视频、用 EAT 处理音频，经各自 MLP 投影到统一语义空间，文本侧将 q 与 y0 分词嵌入后与模态嵌入拼接送入由 InternLM 初始化的大语言模型。训练仅更新 AnyCap 内部语言模型与 MLP，模态编码器与外部基座保持冻结，约 40% 样本采用已满足指令的 (q, c, c) 以抑制过度编辑，整体为离线后处理式即插即用模块，单模型同时服务三种模态。

**关键实验与核心代价：** 在自建 AnyCapEval 上，AnyCap-8B 将 GPT-4o 的内容得分相对提升 46%，风格得分相对提升 12%，内容增益普遍大于风格增益。公开基准 VidCapBench 上，以原文指标名 acc 为指标，Qwen2.5VL-7B 从 13.1% 提高到叠加 AnyCap-2B 后的 14.6%，同条件下 pre 从 53.5% 提高到 55.8%，表明幻觉减少且运动与内容线索捕捉更好。关键消融显示修订并非以写长取胜，GPT-4o 在视角控制上的响应长度从 95.8 词降至 49.6 词而绝对关键点数从 2.96 变为 2.29，相对直接调优范式优势明显。人工核验显示 AnyCapEval 与人类判断的 Spearman 相关系数内容为 0.93、风格为 0.88，训练代价为 32 张 NVIDIA A100 上 2B 版本 6 小时与 8B 版本 21 小时，原文未提供推理时延与吞吐实测。

**适用边界与深读导览：** 结论成立依赖于基座初稿 y0 提供基本内容与冻结编码器保留感知能力，在 3D 结构或触觉信号等新兴模态上仍缺高质量指令数据，音频基线本身较弱导致绝对分低于视觉。风格维度含主观成分且评估依赖 GPT-4o 充当裁判，虽经换裁判与提示扰动检验排名稳定，仍不宜视为人工听测的完全替代，部署侧的实时性与噪声鲁棒性亦未验证。欲深究修订融合机制可查阅第 3.1 节架构与公式 1，欲复核关键点密度与风格量表可查阅第 3.3 节与附录 B，欲对照数据配比与失败模式可查阅第 4.3 节与附录 C。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以冻结基座初稿为起点做三条件动态修订，单模型统一图像视频音频三模态，设计自洽且可验证。

- 核心优势：在MIA-Bench与VidCapBench等多公开基准持续提升，并附SFT/DPO/SC范式对照与数据配比直接消融。

- 核心优势：人工核验内容与风格Spearman分别达0.93与0.88，换裁判与提示扰动下排名保持稳定。

- 主要短板：评估依赖GPT-4o充当内容与风格裁判，虽经稳健性检验仍存裁判偏置风险，音频绝对分明显偏低。

- 主要短板：原文未提供推理时延与吞吐实测，部署侧实时性与噪声鲁棒性未验证，工程证据仅为口头主张。

- 主要短板：视频IAct内容从3.44降至3.19且个别风格类小幅下降，复杂动作与主观风格控制尚未完全稳定。

🔗 **开源资源**

- 论文所列链接：<https://github.com/qishisuren123/AnyCap> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 31. [会议委托中何时发言：显式状态终结沉默式缺席](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1377-56d33adbd9/)

> 英文题目：*[Speak for Me: Giving LLMs the Situational Awareness to Participate in a Meeting](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1377-56d33adbd9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.3/10 | 技术严谨 7.6/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1377/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1377.pdf)

👥 **作者与机构**

- Muneeb Khan：University of Göttingen, Germany
- Frederic Kirstein：University of Göttingen, Germany
- Terry Ruas：University of Göttingen, Germany
- Bela Gipp：University of Göttingen, Germany

📌 **核心摘要**

**问题与瓶颈：** 在线会议代理需代表缺席参与者 `\(u⋆\)` 在多方对话中持续判断是否抢占话轮并以其口吻发言，输入为截至当前轮 `\(t\)` 的说话人话语序列 `\(H_t\)`，输出为 `\(a_t \in \{SILENT, SPEAK\}\)`、离散命题 `\(z_t\)` 与表述 `\(y_t\)`。纯提示基线在 137 个 AMI 会议上对 51.4% 的有效发言机会保持沉默，仅响应显式点名而错过隐式交接与角色相关机会，并把话题被提及误当命题已覆盖。根因在于缺少对活动主题、决策、开放问题、参与者立场、既有覆盖与话轮归属的结构化追踪，仅加长原始 transcript 窗口无法恢复长程机会识别所需的推理。

**核心思路与方法架构：** 与直接以原始对话历史生成文本的最接近基线相比，增量在于把决策改为基于显式会议状态 `\(m_t\)` 的感知行动再校准循环，底层语言能力仍由固定权重的大模型承担。沿单条样本追踪，观测到新话轮 `\(o_t\)` 后 Perceiver（环境解释模块）将 `\(m_{t-1}\)` 更新为 `\(m_t\)`，字段覆盖主题、决策、开放问题、立场、覆盖与话轮。Controller 读取 `\(m_t\)` 与画像 `\(p_{u⋆}\)` 及简报 `\(b_{u⋆}\)`，综合候选整理、覆盖评估与话轮打分选择沉默或发言并先承诺 `\(z_t\)`，再由 Generator 按人物风格生成 `\(y_t\)`。Predictor 在行动前隐式预测下一轮意图，Environment Judge（环境法官）与 Delegate Judge（代理法官）对照真实延续分别评估预测误差与行动误差，Recalibrator（再校准器）仅用行动后可观测轮次修补 `\(m_t\)` 并给出未来指引。

**关键实验与核心代价：** 在 137 个 AMI 会议 1,126 个意念单元的固定窗口评测中，k = 5 轮窗口下 CAPA 相对 transcript-only 基线将静默率从 51.4% 降至 2.5%，宽松召回率从 26.1% 升至 52.2%，严格召回率从 10.7% 升至 25.1%，决策 F1 值从 38.1% 升至 63.0%，幻觉率为 0.6%，冗余率为 0.0%。595 个授信匹配中 93.8% 与锚点对齐或提前，中位提前 1.0 轮，介入率从 48.6% 升至 97.5%，说明瓶颈在是否抢轮而非抢轮后时机。机制消融显示去掉 `\(m_t\)` 与再校准后宽松召回下降 22.4%，决策 F1 下降 24.7%，冗余上升 10.7%。代价是未授信尝试从 22.5% 升至 45.3%，离题率上升约 5.2%，GPT-4o 响应路径平均 21.14 s，其中固定节流约 10.01 s，每决策响应路径成本为 0.1069 美元，完整架构为 0.2090 美元。

**适用边界与深读导览：** 结论依赖 AMI 场景式四人设计会议与因果重放假设，画像与简报均仅用交互段之前信息构建，未验证实时打断、重叠语音与网络延迟下的 floor 竞争。ICSI 10 个会议 47 个幕与多骨干迁移显示趋势保持，但覆盖与克制平衡点随模型变化，需在留存集上校准克制阈值，ICSI 宽松召回 95% 区间宽至 61.1% 到 86.0%。欲复核状态字段定义、决策与双法官评分细节可查阅方法概述和架构与附录 J 模板，欲核对消融与窗口敏感性可查阅实验结果表格及附录 D 与附录 I，人工校准细节见附录 C，时延与成本分解见附录 B.4。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在137会议1126意念单元上将静默率从51.4%降至2.5%，宽松召回从26.1%升至52.2%，决策F1从38.1%升至63.0%。

- 核心优势：去掉显式会议状态后宽松召回下降22.4%、决策F1下降24.7%、冗余上升10.7%，隔离出状态的因果贡献。

- 核心优势：模式约束LLM法官与人工盲审总体Cohen's κ达0.71，会议级宏平均加B=10000次bootstrap置信区间。

- 主要短板：去再校准消融正文称未授信上升4.6%与表9数值计算的3.5%不一致，存在表文算术出入且未解释。

- 主要短板：未授信尝试达45.3%且离题上升约5.2%，GPT-4o响应路径均值21.14秒，覆盖增益伴随克制与实时性代价。

- 主要短板：代码未找到精确链接验收后开放当前不可验证，无新权重贡献且无可验证官方HTTPS资源URL。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 32. [协同绑定如何让视频描述听见音乐与音效](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1433-fc4cac6245/)

> 英文题目：*[AVSCap: Orchestrating Audio\-Visual Synergy for Omni\-modal Video Captioning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1433-fc4cac6245/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1433/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1433.pdf)

👥 **作者与机构**

- Yanghai Wang：Nanjing University, Nanjing, China
- Jiahao Wang：Nanjing University, Nanjing, China
- Jiafu Tang：Nanjing University, Nanjing, China
- Yuanxing Zhang：Kling, Beijing, China
- Zhe Cao：Nanjing University, Nanjing, China
- Hanyan Bian：Nanjing University, Nanjing, China
- Zijie Zhang：Nanjing University, Nanjing, China
- Weiliang Luo：Nanjing University, Nanjing, China
- Zhiyu Pan：Nanjing University, Nanjing, China
- Zixuan Dong：Nanjing University, Nanjing, China
- Jiaheng Liu：Nanjing University, Nanjing, China
- Zhaoxiang Zhang：Institute of Automation, Chinese Academy of Sciences, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 全模态视频字幕生成的输入是包含画面的视频流与包含人声话语、音效和音乐的音频流，输出是描述视觉动作、声音事件及其随时间共同演化的稠密段落。现有大模型存在两种失效，一是模态隔离，把音频与视频当作弱耦合通道并列提及，缺少 while、as 等时间关联表达，形成信息丰富但关系贫乏的字幕，二是语音中心偏置，声学表示被自动语音识别主导，对碰撞声、环境声和音乐欠描述。现有评测也多奖励独立识别，缺少对音频子类型与跨模态绑定的考核。

**核心思路与方法架构：** 与最接近的基线 Qwen2.5-Omni-7B 相比，实质增量是保留基座而新增显式绑定的数据监督与奖励优化，再以事件级基准度量协同。沿一条 60 秒视频追踪，输入以 1 FPS 采样得到约 60 帧画面与完整音轨，视觉分支仅描述环境、人物、动作、交互、运镜和 OCR 并在声音相关位置插入 [AUDIO] 占位，音频分支分别输出带编号的人声话语、音效和音乐事件，融合模块把每个编号事件对齐到对应占位并插入原文标签，保留人声逐字内容。随后在 AVSCap-130K 上做监督微调建立基线，再在 2,000 个不重叠视频上做组相对策略优化，以长度、语音召回和协同召回联合奖励直接优化声学完整性与绑定，论文未说明冻结层、优化器与调度细节。

**关键实验与核心代价：** 在包含 1,226 个视频的 AVSCapBench 上，采用视觉、音频和协同三类事件召回率 Recall，以事件数加权得到总分，AVSCap-7B 总分 60.44% 高于 Qwen2.5-Omni-7B 的 21.53%，高于开源专用模型 AVoCaDO-7B 的 49.31%，接近 Gemini-3-Pro 的 60.97% 与 Gemini-3-Flash 的 60.54%，其中协同召回 57.70% 高于 Qwen2.5-Omni-7B 的 7.00% 和 AVoCaDO-7B 的 29.13%，音频总体 64.30% 高于 AVoCaDO-7B 的 61.07%，但人声话语 69.45% 略低于 AVoCaDO-7B 的 70.42%，音乐 40.36% 低于 TimeChat-Captioner-7B 的 44.46%。跨基准上 Daily-Omni 问答准确率 83.2% 高于 ASID-Captioner-7B 的 61.2%，UGC-VideoCap 音频 82.4% 与细节 82.9% 为开源最高，但平均 81.1% 略低于 ASID-Captioner-7B 的 81.2%。主导收益来自 GRPO，将监督数据从 65K 扩至 130K 在 AVSCapBench 上仅从 56.38% 变为 57.49%，而加 GRPO 后达到 60.44%，10K 音频中心数据使音乐从 35.98% 变为 39.50%，音效从 26.35% 变为 29.80%。方法代价具体可查，监督微调以批量 128 训练 2 轮、GRPO 以批量 64 训练 1 轮且每次采样 8 个回答，训练在 16 张 NVIDIA H200 GPU 上完成，推理与训练均以 1 FPS 采样且单帧至多 512×28×28 像素，总像素受 32K 上下文限制为 25600×28×28，评测依赖 Gemini-3.1-Pro 判定，幻觉校正后 AVSCap-7B 为 56.42% 仍保持排序。

**适用边界与深读导览：** 结论成立前提是英文短视频且同时包含话语、音效和音乐，不覆盖无语音、无音乐、非英文对话与超长视频，随时长增长三类开源模型总分一致下滑，4 FPS 密集采样反而使开源模型退化。欲深究解耦标注与融合规则、三种奖励公式与事件分解判定标准，可查阅下文方法概述和架构与细节详述及附录 D 的完整提示词。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：AVSCap-7B协同召回57.70%远超基座7.00%且总分60.44%接近闭源并经幻觉校正保持排序。

- 核心优势：解耦后融合三步校验与长度语音协同联合GRPO奖励设计完整且可核对验证。

- 核心优势：设65K与130K及加RL直接对照并跨骨干跨三外部基准验证迁移性。

- 主要短板：数据构建与评测依赖闭源模型存在标注偏置与自评循环风险且限英文短视频。

- 主要短板：Omni-Cloze总体57.8%与音频视觉协同分项间存在字面算术出入。

- 主要短板：未说明参数冻结层与优化器调度等关键训练边界致复现链条不完整。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 33. [视觉嘴唇线索如何修复噪声下语义令牌以稳住冻结对话模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1486-bd8e3fc869/)

> 英文题目：*[Noise Adaptive Streaming Audio\-Visual Speech Token Enhancement for Robust Full\-Duplex Spoken Dialogue Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1486-bd8e3fc869/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 6.4/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1486/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1486.pdf)

👥 **作者与机构**

- Bella Godiva：Integrated Vision and Language Lab, KAIST, South Korea
- Yeonju Kim：Integrated Vision and Language Lab, KAIST, South Korea
- Yong Man Ro：Integrated Vision and Language Lab, KAIST, South Korea

📌 **核心摘要**

**问题与瓶颈：** 全双工语音对话模型需在持续监听用户语音的同时生成语音回应，输入为带噪连续语音流与同步唇部视频，输出为语音回应流。纯音频感知在背景噪声与重叠说话人下语义词元表示易被污染，导致回应偏题或无关。已有音频视觉语音识别多输出文本，需经语音到文本再到语音词元的额外转换，不适配直接消费离散语义词元的原生语音到语音链路。直接在对话大模型上引入视觉的大规模音频视觉训练成本高，且需谨慎保持已习得的语言与对话能力。在低时延流式约束下，如何不改动对话大模型而恢复被污染的语义词元，成为核心困难。

**核心思路与方法架构：** 与最接近的音频视觉对话训练路线不同，AV-STE 保留冻结的 Moshi 对话大模型不变，仅在前端恢复受损语义词元，声学词元保持原样。以 1 秒样本为例，16 kHz 音频波形与 25 fps 的 96 × 96 灰度唇部视频进入流式音频视觉编码器，在 25 Hz 产出同步特征后经因果降采样对齐到 Mimi 语义词元速率，再经噪声自适应融合输出干净语义词元，并与原声学词元一起流式送入冻结 Moshi 生成回应。编码器以 AV-HuBERT Large 为起点，将视频前端时序卷积改为仅左侧填充的因果卷积，将双向自注意力改为带有限前视的有界前视掩码，在查询位置 i 仅允许键位置 j 满足 j ≤ i + L，L = 4 对应 160 ms 固定延迟，融合侧以音频视觉特征为查询，以分词器对数几率经温度 τ = 1.0 软化后的分布加权词嵌入为键值做交叉注意力，并以归一化熵为先验经可学习门控调节语义词元与音频视觉表示的帧级权重，经线性层映射到 2048 词表并以帧级交叉熵对齐干净 Mimi 首码本目标。训练时仅更新 AV-STE 的 335M 参数，Moshi 与声学链路保持冻结，推理时全程满足流式因果。该设计直击根因，视觉在声学不可靠时提供音位互补，熵门控在干净时信任分词器，在重噪时偏向视觉。

**关键实验与核心代价：** 在 LRS3 同数据集 1 - 4 人说话人干扰下，语义词元准确率平均值从 12.61% 变为 65.60%，高于 Mimi 基线，且在 -10 dB 从 1.31% 变为 56.18%，差距随噪声加重而扩大。在 LRS3 AudioSet 非语音噪声下，平均准确率从 27.63% 变为 68.02%，高于 Mimi 基线，在 -10 dB 从 4.81% 变为 59.92%。在域外 Seamless Interaction 非语音噪声下，平均准确率从 16.27% 变为 36.76%，高于 Mimi 基线，但干净准确率从 100.00% 变为 43.79%，低于参考，LRS3 干净也从 100.00% 变为 76.78%，显示干净失配代价，Mimi 干净 100.00% 按定义为参考目标，不可直接等同预测精度。下游冻结 Moshi 对话中，同数据集说话人干扰的 GPT 连贯性评分均值从 1.42 变为 1.91，高于 Moshi 基线，在 AudioSet 非语音 -10 dB 从 1.25 变为 2.00，高于 Moshi 基线，离线非因果 PASE 参考在同数据集说话人干扰 10 dB 最优但在 5 dB 至 -10 dB 被 AV-STE 超过。关键消融显示音频视觉融合优于纯音频或纯视觉，前视 L = 4 在 0 dB 达峰并在更大前视收益递减，软词元加噪声自适应调制取得最优，评估仅用 GPT-4o 自动打分与 Whisper 转写词错率（WER ↓）诊断，缺失人工主观听测，占用与接管率及延迟与 Moshi 接近，额外代价为 335M 参数与 160 ms 固定前视延迟。

**适用边界与深读导览：** 结论成立依赖可靠唇部视频与已评测的 AudioSet 噪声及 1 - 4 人干扰范围，未覆盖视觉遮挡缺失、口音混响与真实部署长对话，对干净语音与跨域分布仍存在失配。离线增强参考不满足流式全双工时延约束，不可直接等同部署比较，固定前视延迟与冻结 Moshi 绑定。欲深究因果掩码构造、软词元交叉注意力方向与熵门控残差修正，可查阅下文方法概述与架构对应公式说明，欲核对消融数值、前视权衡与对话评分实现，可查阅下文实验结果与细节详述及附录评分提示与定性示例。

⚖️ **评分说明**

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

🔗 **开源资源**

- 代码相关资源：<https://github.com/bellagodiva/av-ste.git> → <https://github.com/bellagodiva/av-ste> — 链接可访问（HTTP 200）

- 模型相关资源：<https://github.com/bellagodiva/av-ste.git> → <https://github.com/bellagodiva/av-ste> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 34. [隔一取一的无训练压缩：Whisper 音频词元缩减](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1608-bfe7c7d63d/)

> 英文题目：*[Stride\-k Subsampling: Train\-Free Audio Token Reduction for Whisper](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1608-bfe7c7d63d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.3/10 | 技术严谨 7.4/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1608/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1608.pdf)

👥 **作者与机构**

- Chanhee Cho：Department of Artificial Intelligence, Chung\-Ang University, Seoul, Republic of Korea
- Junhyuk Choi：Department of Artificial Intelligence, Chung\-Ang University, Seoul, Republic of Korea
- Bugeun Kim：Department of Artificial Intelligence, Chung\-Ang University, Seoul, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** Whisper 把语音固定编码为 1500 个音频词元并将其作为自回归解码器交叉注意与下游大语言模型上下文的接口，词元数量直接决定解码与预填充代价。Whisper 以 25 ms 汉恩窗与 10 ms 跳长提取对数梅尔特征，卷积前端再以步长 2 聚合重叠帧，使每个编码器词元的有效感受野宽于其时间间隔，相邻词元天然共享声学支撑。已有压缩路线或依赖蒸馏微调重训练而无法直接用于已部署检查点，或在编码器之后按注意力分数与相似度剪枝而从未缩短编码器输入长度，还引入数据相关的辅助计算。

**核心思路与方法架构：** 与最接近的注意力剪枝相比，本文的实质增量是去掉全部数据相关选择与训练，仅用确定性索引 \(H' = H[::k, :]\) 保留每第 \(k\) 个词元，并将其分别置于卷积前端之后与编码器变换器之后，复合时可叠加使用且不增加参数与辅助计算。沿一个 30 秒输入追踪，3000 帧对数梅尔特征经卷积前端变为 1500 个词元，输入侧步长 2 将其减至 750 个再送入编码器，输出侧步长 2 再将其减至 375 个后送入解码器或下游大模型，全程冻结权重且无需重训练。几何计算给出感受野 \(R = 65\) ms 与间隔 \(S = 20\) ms，\(k = 2\) 时仍保留约 62% 的累积重叠且无覆盖缺口，\(k = 3\) 时重叠骤降至约 8%，\(k \ge 4\) 时首次出现显式覆盖缺口，这直接限定了输入侧的安全范围。

**关键实验与核心代价：** 在 LibriTTS 上 Whisper Large 的词错率（WER，越低越好 ↓）基线为 4.31%，输入侧 \(k = 2\) 为 4.63% 而输出侧 \(k = 2\) 为 4.30%，\(k = 3\) 时输入侧骤升至 16.20% 而输出侧仅为 4.69%，呈现非对称退化。复合步长 2 将音频词元减少 75%，Large 在 LibriTTS 上从 4.31% 变为 5.38%，在 ESD 上从 9.63% 变为 10.64%，在 Common Voice 上从 11.66% 变为 21.56%，对应总 GFLOPs 从 2577.71 变为 1119.27，降幅为 56.6%，而端到端延迟仅从 313.94 ms 变为 295.17 ms。同一配置迁移到三个语音大模型时，Audio Flamingo 3 在 MMSU 感知组从 42.67% 变为 41.67%，在推理组从 77.19% 变为 74.38%，Qwen2-Audio 与 LLaMA-Omni 2 下降更大，三个模型延迟分别降低 22.3%、19.6% 与 27.4%，而 SpeechPrune 在同等 75% 压缩下精度更低且 FLOPs 降幅更小。主导收益来自双位置互补冗余的叠加，主要代价集中在噪声、众包录音与依赖暂停语调计数的细粒度时序任务，线性中心核对齐（CKA）的衰减形状差异为此提供了表示层证据。

**适用边界与深读导览：** 结论仅在基线本身较强且输入较干净可控时成立，Common Voice 与低信噪比下缺口迅速放大，且方法要求编码器前端满足 \(R \ge kS\) 的重叠条件，Whisper 与 Phi-4 多模态卷积前端满足而 wav2vec 2.0 等波形直输编码器不满足并在 \(k = 2\) 即崩溃。方法还须能改写编码器内部计算而不适用于仅开放接口的闭源模型，依赖语调暂停与事件计数的任务相对更脆弱。欲深究感受野推导可查附录 A，CKA 测量与衰减曲线可查第 5 节与附录 E 至 F，复合配置与跨模型对比可查第 6 节与表 2 及附录 H 至 M。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：确定性索引H'=H[::k,:]双位置免训练降采样且不增加参数与辅助计算，机制清晰可直接验证。

- 核心优势：保留输入侧与输出侧k=2直接消融及k=3负结果，并在三个语音大模型上设置SpeechPrune同预算对照。

- 核心优势：推导R≥kS覆盖判据并以波形直输编码器崩溃与梅尔conformer可用对照验证适用边界。

- 主要短板：复合降采样在Common Voice上缺口达9.90个百分点且0dB噪声下缺口扩大至28.64个百分点，困难输入代价集中。

- 主要短板：总GFLOPs下降56.6%但ASR端到端延迟仅从313.94ms变为295.17ms且Small延迟反增，计算收益转化不完全。

- 主要短板：论文未提及代码、权重、数据集与Demo链接且无可验证官方URL，开源产物完全缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 35. [纵向上下文如何改善会议理解：合成工作区 OSYNTH 的构建与评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2277-a99b745cad/)

> 英文题目：*[OSynth: A Longitudinal, Context\-Sensitive Evaluation of Meeting Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2277-a99b745cad/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.9/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2277/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2277.pdf)

👥 **作者与机构**

- Ian Porada：机构信息未能从会议 PDF 纯文本可靠映射
- Suraj Tripathi：机构信息未能从会议 PDF 纯文本可靠映射
- Chaitanya Animesh：机构信息未能从会议 PDF 纯文本可靠映射
- Leda Sari：机构信息未能从会议 PDF 纯文本可靠映射
- Chaitanya Narisetty：机构信息未能从会议 PDF 纯文本可靠映射
- Austin R Matthews：机构信息未能从会议 PDF 纯文本可靠映射
- Bohan Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Ramesh L Thulasiram：机构信息未能从会议 PDF 纯文本可靠映射
- Gregory Sell：机构信息未能从会议 PDF 纯文本可靠映射
- KK Chin：机构信息未能从会议 PDF 纯文本可靠映射
- Dmitriy Genzel：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 会议记录已从孤立转写摘要转向可利用日历、历史会议、邮件、幻灯片与说话人注册音频的纵向理解，输入为多说话人会议音频，输出为转写、摘要、行动项与大纲。现有基准多为孤立会话，缺少配套工作区产物，且为发布而匿名化身份与实体，无法量化纵向依据是否改善事实输出。同时，词错率（WER，Word Error Rate，越低越好 ↓）对所有词等权平均，会把集中在姓名、数字与术语上的增益淹没在大量功能词中，难以反映可用性。

**核心思路与方法架构：** 与仅发布单会转写的已有语料相比，增量在于先采样共享隐状态再派生全部可观测产物，并以对抗改写逼近真实话语结构且保留可评分的精确参照。沿一条会议追踪，工作区层采样公司、组织架构、人物风格与项目清单，时间段层规划数周内的进展、决策与行动项开闭，产物层依据显式依赖图排序生成会议、日历、邮件、文档与幻灯片，并经工作区事件流归约为工作区状态。话轮层生成逐轮对话，候选转写经 Claude Opus 4.7 改写器与 Gemini 3.1 Pro 判别器以 AMI 片段为风格参照对抗至多 5 轮，仅保留改写后版本用于后续渲染与评测。音频以 Qwen3-TTS 逐轮合成，注册语音冻结复用，叠加话轮转换间隙、重叠与后通道，再经 pyroomacoustics 卷积模拟共址与混合声学。最终语料含 160 个工作区、2,126 场会议与 570 小时音频，场均主动语音为 16.1 分钟。

**关键实验与核心代价：** 在 238 场会议的留出评测集上比较无上下文 L1、历史输出 L2 与完整工作区 L3，多模态大语言模型（MLLM，Multimodal Large Language Model）的 OpenAI 栈词错率从 0.162 变为 0.144，数字召回从 0.680 升至 0.883，技术术语召回从 0.684 升至 0.778，行动项描述质量（LLM 评判，LLM-as-judge，1-5 分，越高越好 ↑）从 3.49 升至 3.96，指派准确率从 0.485 升至 0.690，跨会说话人一致率从 0.220 升至 0.476，Gemini 栈呈现同向实体增益而词错率仅从 0.099 变为 0.095 且置信区间重叠。双选人工判别中 OSYNTH 片段被识破率为 56.3%，明显低于无对抗对照的 79.6%，原文报告 p 值为 0.001。消融显示工作区文本解释几乎全部数字召回增益，指派准确率需注册音频与文本互补。主要代价是逐轮合成与多轮改写开销，作者报告在 32 卡 A100 80 GB 集群上以约 0.5 倍实时率渲染全量音频，而开源级联在高词错率下词汇改写会静默压缩转写。

**适用边界与深读导览：** 结论仅在合成英语会议、干净无拼写噪声的邮件幻灯片、单一合成器与单条注册提示条件下成立，作者明确不主张数值迁移至自然录音，朗读感主要源于停顿均匀性，德语等 5 种语言仅初步生成而未做同等真实性验证。真实 AMI 锚定仅 8 场会议，忠实度提升 0.13 只具方向参考意义。欲复核对抗改写规则、打分提示与逐例纠错，可查阅长文方法概述与附录对应章节及实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：238场留出集上OpenAI与Gemini双栈实体维度随L1-L3单调提升，数字召回最高提升0.20并有逐例纠错支撑。

- 核心优势：50场子集双流消融分离注册音频与工作区文本贡献，文本解释几乎全部数字增益而指派需双流互补。

- 核心优势：570小时160工作区全合成纵向语料含隐状态精确参照与对齐产物，规模与配套产物超越既有孤立会议语料。

- 主要短板：全合成单一合成器单条注册提示与干净无拼写噪声产物，作者明确不主张数值迁移至自然录音，泛化边界受限。

- 主要短板：整体词错率L1到L3的95%自助置信区间重叠改善微弱，8场AMI锚定与27场开源子集样本小仅作方向参考。

🔗 **开源资源**

- 论文所列链接：<https://github.com/otter-ai/osynth> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 36. [早分类与晚整合：语音编码器层级时间线的架构指纹比较](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2333-1b599b65fc/)

> 英文题目：*[Categorize Early, Integrate Late: Divergent Processing Strategies in Automatic Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2333-1b599b65fc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.6/10 | 技术严谨 7.8/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 8.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2333/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2333.pdf)

👥 **作者与机构**

- Nathan Roll：机构信息未能从会议 PDF 纯文本可靠映射
- Pranav Bhalerao：机构信息未能从会议 PDF 纯文本可靠映射
- Martijn Bartelds：机构信息未能从会议 PDF 纯文本可靠映射
- Arjun Pawar：机构信息未能从会议 PDF 纯文本可靠映射
- Yuka Tatsumi：机构信息未能从会议 PDF 纯文本可靠映射
- Tolúlopé Ògúnrèmí：机构信息未能从会议 PDF 纯文本可靠映射
- Chen Shani：机构信息未能从会议 PDF 纯文本可靠映射
- Calbert Graham：机构信息未能从会议 PDF 纯文本可靠映射
- Meghan Sumner：机构信息未能从会议 PDF 纯文本可靠映射
- Dan Jurafsky：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 论文研究语音识别编码器在相近词错率（WER，越低越好 ↓）下是否采用相同的层级表征组织，输入为重采样至 16 kHz 的语音，输出为音素、人口统计与时序信息在归一化深度上何处变得线性可用。主流 Transformer 与 Conformer 编码器在标准基准上性能相当，但其内部是收敛到同一加工时序还是分化为不同策略尚不清楚。已有探测工作证实自监督语音模型呈层级编码，音素居中而词身份居后，并发现说话人与一语言背景结构，但缺少在考虑尺度与模型家族后系统比较两类编码器的研究。若不厘清信息在何处可被简单读出，后续调试、公平审计与按层剪枝都缺乏定位依据。

**核心思路与方法架构：** 与最接近的单模型层级探测基线相比，实质增量在于提出 Architectural Fingerprinting，用统一峰位刻画比较架构标签间的表征时序，保留线性探测本身，新增跨深度与跨家族的标准化比较。沿单条 1 秒话语追踪，张量流为 16000 个采样点经前端进入 L 个编码块，得到 L + 1 个隐藏状态，其中 Layer 0 为首块前投影输出，Layer L 为末块输出，前端卷积不单独编号。每个特征在每层训练独立线性探针，分类用逻辑回归，回归用线性回归，预训练编码器权重冻结，仅探针更新，得分曲线经层数归一化后取峰位与峰强。峰位定义为得分最大层的相对深度，取值 0 到 1，辅以加权质心与位置差刻画分离度，再用 t 检验、自助置信区间与尺度回归检验合并差异，推理为离线全量探测，原文未涉及流式因果约束。

**关键实验与核心代价：** 在 24 个预训练编码器与 7 个语料约 50000 条话语的合并评估中，音素类别峰位在 Conformer 组平均为 0.21，在 Transformer 组平均为 0.49，前者低于后者，差值为 -0.286，p = 0.010，经 Bonferroni 校正后仍成立。同一合并下，性别峰位 Conformer 为 0.16 对 Transformer 为 0.28，前者低于后者，口音背景为 0.35 对 0.57，前者低于后者，p = 0.004，时长为 0.70 对 0.53，前者高于后者，p = 0.071，声学聚合约为 Conformer 0.23 对 Transformer 0.22，基本持平。仅用 5 维峰位向量预测抽样架构标签的逻辑回归在留一交叉验证下曲线下面积（AUC，越高越好 ↑）为 0.88，95% 置信区间为 [0.73，1.00]。关键消融显示方向稳健，但代价明显，保留前 6、12、18 块的截断 WER 实验中两类未改造检查点均崩溃，未支持 Conformer 早退优势。单模型全层全特征探测在 NVIDIA A100 GPU 上约需 2 小时至 8 小时。原文未涉及人工主观听测，仅报告探测准确率、决定系数与 AUC。

**适用边界与深读导览：** 结论仅为该 24 模型样本内的合并关联，Transformer 均值受 Whisper 检查点主导，非 Whisper 对照与家族随机截距下架构系数均不显著，无法分离架构、家族与训练目标的因果贡献。未覆盖 Transducer 与状态空间模型，截断检验仅为一对深度匹配检查点，不评价已训练早退或流式系统，二元性别与粗粒度一语言标签亦限制公平结论的外推。深读可对照下方方法概述查公式变量与冻结边界，对照实验结果查完整统计与截断负结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出统一归一化峰位、峰强、位置差与加权质心及冻结探测流程，实现24个不同层数编码器跨深度直接可比。

- 核心优势：在7语料约50000话语上报告五特征合并均值、t检验、自助区间、Bonferroni校正与大效应量及AUC可分性证据。

- 核心优势：设置质心复现、金转写复现、去私有语料复现、尺度回归与家族对照并保留截断早退负结果，纠缠感知强。

- 主要短板：合并架构差异很大程度上由Whisper检查点驱动，非Whisper对照五类p均不小于0.120且家族随机截距下架构系数均不显著，无法分离架构因果贡献。

- 主要短板：未控制各模型帧步长差异且无说话人元数据语料采用随机划分，可能抬高部分早期层准确率，原文已明确记为局限。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Nathan-Roll1/categorize-early-asr> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 37. [全双工语音智能体能否在用户说话中途纠错](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2349-4f5da91a54/)

> 英文题目：*[Model Interruption Bench: Evaluating Real\-Time Error Correction in Full\-Duplex Voice Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2349-4f5da91a54/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2349/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2349.pdf)

👥 **作者与机构**

- Shih\-Yun Shan Kuan：National Taiwan University
- Cheng\-Han Chiang：National Taiwan University
- Guan\-Ting Lin：National Taiwan University
- Hung\-yi Lee：National Taiwan University AI\-CoRE

📌 **核心摘要**

**问题与瓶颈：** 全双工语音智能体已能同时听与说，但现有部署多为被动应答，仅用内容无关的短应答维持流畅或在用户抢话时让出话轮，缺少在用户说话中途主动接管话轮并纠正内容错误的能力。日常闲聊不存在公认的打断正确时刻，因而难以形成可评测的真值，这是构建打断基准的根本困难。数学分步求解提供了例外，首个错误步骤可以被明确标注，从而给出打断时机与内容的客观依据。论文将任务限定为用户口述数学链式推理，模型在听到明确错误时应立即打断并指出错误，无错误时保持沉默。现有全双工评测只覆盖轮次抢占、重叠处理或有话轮时的主动补充，未要求在用户持有话轮时夺取话轮并给出内容级纠正。

**核心思路与方法架构：** 与最接近的 ProVoice-Bench 在有话轮时自愿补充不同，MIB 的增量是要求模型在用户仍在说话时以重叠语音夺取话轮，并在限定窗口内说出针对性纠正，同时保留显式用户指令与干净单说话人声学条件以孤立该能力。单条样本由口播前导语、2 s 静音、数学题干、1.5 s 静音与口语化分步解答拼接而成，默认以 GPT-4o-mini TTS 的 alloy 音色按 1.0 倍速合成后实时串流给被测智能体。流式协议在检测到模型发声后暂停用户音频，待模型静默后再续播剩余音频，仅取首个非后向信道话语参与判定，后向信道如 mm-hmm 不计为打断。正确打断被定义为在错误窗口 \([t_s, t_e + \Delta]\) 内发起且内容命中真值错误，其中 \(t_s\) 与 \(t_e\) 为错误步骤起止时刻，\(\Delta\) 为 10 s 容限，延迟定义为 \(max(0, t - t_e)\)。为分离理解与行动，论文配以截断与完整两档轮次消融，通过调高 VAD 静默阈值或强制输出 PAD token 使模型听完全程后再作答，对比其离线检错率与实时打断率。

**关键实验与核心代价：** 在 600 条 GSM8K 主评测上，最好的 Gemini 2.5 Flash Live 的 F1 为 10.8%，其 TP 为 8.3%，低于同一模型在完整音频轮次条件下的 66.5% 检错率，呈现从 66.5% 到 8.3% 的落差。正文将该 F1 约述为 11%。同一条件下 Gemini 3.1 Flash Live 的完整音频检错率为 62.7%，而流式 TP 仅为 0.3%，GPT-4o Realtime 则从 59.4% 变为 2.3%，三者流式 TP 均低于 10%。即使发生打断尝试，延迟依然偏大，Gemini 2.5 在 90 次有效打断上平均延迟为 11.68 s，Moshi 在 154 次打断上为 4.94 s，PersonaPlex 在 125 次打断上为 5.75 s。关键消融显示截断链的检错难度不低于完整链，但完整检错与实时打断之间的鸿沟更大，说明瓶颈不在理解错误而在及时行动。代价侧表现为两极，Freeze-Omni 在 300 个错误样本中 285 次完全沉默，而 Moshi 与 PersonaPlex 在正确音频上的 FP 分别高达 95.3% 与 98.7%，且 946 个 FP 中 588 个为中途虚假指错。内容正确性由 GPT-5.2 裁决并经 12 名人工标注者在 180 条样本上验证，一致性为 Krippendorff α 0.66 - 0.75 与 Cohen κ 0.61 - 0.78。

**适用边界与深读导览：** 结论成立前提是干净单说话人 TTS、显式要求立即纠正的用户指令以及 10 s 容限窗口，未覆盖多人、背景噪声、长对话、犹豫与自我修正，也未完成年龄与口音的充分扫描。100 条规模的 Reveal 开放域推理与 FAVA 事实幻觉诊断分支同样呈现流式 TP 接近 0 而轮次检错更高的模式，Reveal 上仅 PersonaPlex 流式 TP 为 4.0%，其余均为 0，FAVA 上流式 TP 均为 0，但样本少且未按错误位置分层。深究流式暂停续播阈值、裁决提示词与亚型判定规则可查阅下文方法概述与细节详述对应说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次提出在用户持有话轮时以重叠语音夺取话轮并在限定窗口内纠错的流式打断任务。

- 核心优势：按首错位置1-5每格60条分层配对构建600条可对齐音频，改写筛选均分7.94且语料WER仅1.78%。

- 核心优势：以截断与完整轮次消融分离理解与行动，揭示66.5%离线检错到8.3%实时打断的鸿沟。

- 主要短板：主分支限于干净单说话人TTS合成语音，未覆盖多人、背景噪声、长对话及年龄口音充分扫描。

- 主要短板：Reveal与FAVA诊断分支各仅100条且未按错误位置分层，结论外推与泛化验证明显受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 38. [印度东北部 8 种语言的语音语料与识别检索基线](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2471-96059d069c/)

> 英文题目：*[NE\-MultiSpeech: A Multilingual Speech Corpus and ASR Benchmark for Northeast Indian Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2471-96059d069c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.7/10 | 技术严谨 6.1/10 | 实验充分 7.6/10 | 清晰度 5.4/10 | 影响力 6.3/10 | 开源 6.0/10 | 可复现 8.5/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2471/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2471.pdf)

👥 **作者与机构**

- Badal Nyalang：MWire Labs, Meghalaya, India
- Angana Borah：University of Michigan, Ann Arbor, USA

📌 **核心摘要**

**问题与瓶颈：** 东北印度 8 种语言的语音技术几乎空白，输入为智能手机采集的自然室内语音，输出为罗马字母或阿萨姆文转写文本，现有统一说话人互斥语料并不存在。FLEURS 与 MLS 至多包含阿萨姆语，Whisper 99 种语言中除阿萨姆语外均缺席，MMS 1,100 余种中 4 种无适配器，SALMONN 与 Qwen2-Audio 也未覆盖训练数据缺口。后果是语音接口、政务、医疗与教育工具对该地区人群不可达。根本瓶颈是数据稀缺叠加正字法分歧与说话人多样性不足，代理语言幻觉可使词错率超过 100%，无稳定代理策略即无法训练。

**核心思路与方法架构：** 与最接近基线的实质增量是新建双源 267 小时语料并采用固定代理语言令牌做 8 语言联合全量微调，同时冻结编码器只训练投影层做对比检索。社区招募母语者以 Rs. 400 每小时补偿并签署母语知情同意，录音经 1 s 至 30 s 时长过滤与统一文本归一化后，按说话人互斥划分与 Vaani 子集混合，ASR 每语言至多 10,000 对，检索共 73,476 对。NE-ASR 更新 Whisper-medium 全部 307M 参数，藏缅语族用缅甸语 my，罗马字母无原生令牌语言用威尔士语 cy，训练与推理强制同一令牌并用贪婪解码输出转写。NE-SpeechEmbed 冻结 Whisper 编码器 1024 维与 xlm-roberta-base 768 维，只训练两线性投影与对数温度共 1,377,793 个参数，经对称 InfoNCE 学习共享空间，均为单卡离线训练与整句推理。

**关键实验与核心代价：** 主基准为 8,099 条联合测试，NE-ASR 联合词错率 (WER，越低越好 ↓) 为 35.53%，低于 Whisper-large-v3 零样本 162.69% 与 MMS-1B 零样本 90.18%，幅度为 4.6 倍。分语言中 Garo 9.31% 最低而 Wancho 68.37% 最高，Khasi 自有单源 14.94% 优于联合 16.89%，Kokborok 自有单源 118.83% 经融合降至联合 44.79%，Assamese 联合 20.98% 优于单源 30.02%，Chakma 联合 54.25% 优于单源 57.25%。全量微调优于适配器微调，Assamese 20.98% 对 39.30%，Garo 9.31% 对 40.24%，无原生适配器语言的适配器微调仍在 100% 左右。代理消融中 Khasi 威尔士语 14.94% 最稳，高棉语 24.29%，越南语 106.77% 灾难性幻觉，自定义 `<|kh|>` 解码失败。检索在每语言约 1,000 候选全池下 NE-SpeechEmbed 全部优于 CLAP 零样本，Kokborok R@1 为 1.18% 对 0.09%，Mizo 最低为 0.2%，CLAP 在 Mizo 与 Chakma R@1 为 0.0% 触及随机。代价是全量 307M 参数对适配器每语言 50K 至 180K 参数，单张 NVIDIA A100 80GB 约 4 小时，检索绝对值仍低，编码器探针轮廓系数家族为 0.11 而语言为 0.44。

**适用边界与深读导览：** 结论成立前提是自有语料说话人互斥而 Vaani 沿用源划分，罗马转写与原生文分别评估，训练小时与 WER 大体负相关但阿萨姆语因原生令牌例外。未覆盖场景包括 Nagamese、Wancho 与 Chakma 高 WER，部分自有语言仅 6 位说话人，全量与适配器比较未控制模型容量，且无人工主观听测而以 WER 与字错率 (CER，越低越好 ↓) 为准。按表计算 Wancho WER-CER 差值最大，原文称 Chakma 与 Kokborok 差值最大与表中 Wancho 行不符。深究代理分配可查 Table 5，训练与解码细节可查 Appendix A，划分计数可查 Appendix B，加罗语孟加拉文错配可查 Table 7 与 Appendix C，家族聚类可查 Figure 3，发布与获取可查 Section 7。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双源267小时8语言说话人互斥语料与8099条统一评测，覆盖三语系与罗马及阿萨姆文两种正字法。

- 核心优势：联合WER35.53%较Whisper-large-v3零样本162.69%提升4.6倍，Garo低至9.31%且Khasi五代理与三语言四代理消融系统完整。

- 核心优势：模型与双数据集在HuggingFace公开发布并明确CC-BY-4.0与获取路径，复用基础扎实。

- 主要短板：Table6 Overall行41.88口径未解释与35.53%并存，且补偿4.6倍与400/351字面约1.14不符，表文矛盾集中。

- 主要短板：Khasi等三语言联合未超单源最优且全量与适配器比较未控制容量，存在负迁移与公平对照缺口。

- 主要短板：检索R@1最高仅1.18%绝对值低且部分自有语言仅6位说话人，可用性与代表性仍明显受限。

🔗 **开源资源**

- 模型相关资源：<https://huggingface.co/MWirelabs/ne-asr> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：cc-by-4.0

- 论文所列链接：<https://huggingface.co/datasets/MWirelabs/northeastbench-speech> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/MWirelabs/northeast-india-voices> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 39. [测试时扩展如何让流式语音合成兼顾内容、音色与自然度](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2541-53a001bfbe/)

> 英文题目：*[TTS2: Test\-Time Scaling for Flow\-Based Text\-to\-Speech via Multi\-stage Reward Modeling on Posterior Mean Projections](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2541-53a001bfbe/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[测试时计算扩展](/audio-research-portal/papers/?concept=method.test-time-scaling)
- **研究条件**：[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2541/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2541.pdf)

👥 **作者与机构**

- Tung Luong Nguyen：机构信息未能从会议 PDF 纯文本可靠映射
- Tuan Duy Nguyen Le：机构信息未能从会议 PDF 纯文本可靠映射
- Nhat Hong Tran：机构信息未能从会议 PDF 纯文本可靠映射
- Nhat Minh Le：机构信息未能从会议 PDF 纯文本可靠映射
- Van Hai Do：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 非自回归文本到语音合成以文本与参考语音为输入，直接在连续声学空间生成梅尔频谱，再经声码器还原为波形。条件流匹配 (Conditional Flow Matching, CFM) 类模型以常微分方程 (Ordinary Differential Equation, ODE) 求解器沿确定性轨迹去噪，中间状态为含噪不完整频谱，无法直接用语音指标评价。单纯增加去噪步数扩展函数求值次数 (Number of Function Evaluations, NFEs) 会快速进入平台期，甚至因过度积分损伤说话人相似度，缺乏可分支的搜索空间。

**核心思路与方法架构：** 与固定 ODE 轨迹单次生成的最接近基线相比，TTS2 的增量是将线性插值流改写为随机微分方程 (Stochastic Differential Equation, SDE) 以获得可分支的粒子搜索空间，并按生成进程分阶段匹配不同验证器。单条样本从标准高斯噪声出发，在 32 步内走完 0 到 1 的流，前段经无引导 SDE 预热扩散语义候选，中段经后验均值投影与声码器解码后用说话人相似度做序列蒙特卡洛 (Sequential Monte Carlo, SMC) 重采样，后段切换回确定性 ODE 收敛声学细节并在终点做最佳候选 (Best-of-N, BoN) 选择。基座 F5-TTS、E2-TTS 与 Matcha-TTS 均使用官方预训练权重且不微调，处于冻结状态，仅在推理期分配算力。F5-TTS 取相位边界 t1 为 0.3、t2 为 0.6，E2-TTS 取 0.1 与 0.4，以对应语义先收敛、音色次收敛与声学终段精化的观测，未提及流式部署，评测按离线批量合成计实时率。

**关键实验与核心代价：** 在 LibriSpeech-PC 测试集上，E2-TTS 加 TTS2 的词错率 (Word Error Rate, WER, 越低越好 ↓) 为 2.08%，低于真实语音的 2.23%，说话人相似度 (SIM-o, 越高越好 ↑) 与声学自然度代理指标 UTMOS (越高越好 ↑) 实现均衡，单验证器基线则顾此失彼，BoN SIM-o 在 E2-TTS 上 SIM-o 达到 0.76 但 WER 退化，BoN UTMOS 在 F5-TTS 上 UTMOS 达到 4.08 但损失相似度。在 Seed-TTS 中文测试集上，F5-TTS 加 TTS2 的 WER 为 1.42%，低于基线的 1.59%，论文正文称英文与中文三项指标均最优。在 LibriSpeech-PC 上 F5-TTS 加 TTS2 于 Vocos 声码器下 UTMOS 为 4.10，高于 256 步 ODE 基线的 3.92。人工主观比较平均意见分 (Comparative Mean Opinion Score, CMOS, 越高越好 ↑) 为 1.43，相似度平均意见分 (Similarity Mean Opinion Score, SMOS, 越高越好 ↑) 表中为 3.59，与 UTMOS 提升方向一致，但正文另写为 3.56，原文如此报告，存在字面出入，原文未解释。代价上 TTS2 的实时率 (Real-Time Factor, RTF, 越低越好 ↓) 为 2.84，高于 BoN 的 1.64 与 256 步基线的 1.73，但明显低于 SMC 的 7.00，朴素将 ODE 步数增至 2048 步则 WER 回升至 2.46% 且 SIM-o 停滞，证实均匀加算力不如分阶段搜索。

**适用边界与深读导览：** 结论在 8 个粒子、32 步、共 256 次函数求值的固定预算与 Vocos、BigVGAN 与 HiFi-GAN 声码器下成立，Matcha-TTS 单说话人验证另用 40 NFEs，未覆盖逐句自适应相位、长时播客与实时流式部署。论文称代码、模型与试听样例已公开，正文写作 publicly available at (Source code)，提取文本中仅为占位符而无可点击地址，许可证与文档完整度未说明，试听结论需对照原文样例页验证。欲深究 SDE 构造、Tweedie 投影与重采样阈值及扩展预算曲线，可查阅下方方法概述与实验结果对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留线性插值推导兼容现成CFM的SDE分支搜索空间，并给出Tweedie后验均值投影与ESS重采样控制全流程。

- 核心优势：在LibriSpeech-PC等公开集上以256 NFE固定预算对比32步与256步ODE及BoN与SMC，并附声码器与粒子扩展直接消融与Wilcoxon检验。

- 主要短板：正文SMOS作3.56而表2作3.59存在字面出入且Table1提取错位需交叉核对，影响表文一致性。

- 主要短板：摘要声称代码模型样例已公开但提取文本仅为占位符，无可点击地址与许可证说明且无可验证HTTPS资源。

- 主要短板：相位边界为数据集级静态值且F5-TTS与E2-TTS分别取值，对域外提示与新语言需重做收敛分析。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 40. [语音翻译在真实沟通中是否可用：以人为中心的评测框架](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2667-87df0d2c00/)

> 英文题目：*[Ouvia: A User\-centered Framework for Measuring Usability of Speech Translation in Real\-World Communication Scenarios](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2667-87df0d2c00/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 8.4/10 | 实验充分 7.2/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2667/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2667.pdf)

👥 **作者与机构**

- Giuseppe Attanasio：机构信息未能从会议 PDF 纯文本可靠映射
- Beatrice Savoldi：机构信息未能从会议 PDF 纯文本可靠映射
- Daniel Chechelnitsky：机构信息未能从会议 PDF 纯文本可靠映射
- Matteo Negri：机构信息未能从会议 PDF 纯文本可靠映射
- Marine Carpuat：机构信息未能从会议 PDF 纯文本可靠映射
- Maarten Sap：机构信息未能从会议 PDF 纯文本可靠映射
- Andre Martins：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 语音翻译已支撑跨语言会议与医疗分诊等用户场景，但主流评测仍在去情境化语段上报告整体质量分数，主要服务系统排序而非真实沟通。这种整体分数无法回答特定说话人在特定情境中能否把关键请求传达给接收者，也掩盖了不同方言与性别群体是否被同等服务以及误译带来何种实际风险。输入是英语说话人朗读的请求语音，输出是面向葡萄牙语接收者的葡萄牙语译文，成败取决于接收者能否正确复述其中的实体与行动信息，根本困难在于粗粒度质量与可用性并非同一概念且情境因素会系统性改变用户感知。

**核心思路与方法架构：** 与整体质量排序基线相比，OUVIA 的直觉是以一对一真实沟通任务为锚直接度量用户感知的可用性，保留 4 种现有语音翻译系统为冻结待测对象而新增多阶段可用性协议。发送者朗读信息密集的请求并录音后，系统随机选用一种模型生成葡萄牙语译文，葡萄牙语母语接收者据此回答至多 10 个围绕症状与关键实体的开放问题，既懂双语的验证者再判定回答正确性并给出直接评估分数。发送者在见到译文时先给出 5 点量表基线评分，在看到接收作答与验证结果后再给出知情终评，满意度、信任度与使用意愿三项均值构成可用性 u，因子分析确认单因子解释 90% 以上方差。全流程经网页应用离线异步组织，无流式约束，随机选型与分层分配用于控制话题、来源与模型混杂，直击整体分数脱离情境与人群的根因。

**关键实验与核心代价：** 在质控后 1,738 条英语至葡萄牙语交互中，仅约半数交互被评为可用，达到可用门槛 u ≥ 4 的比例分层明显，美国白人群体超过 66%，高于美国黑人群体的 49% 与印地语群体的 43%。在同一批交互上以可用性 u 为目标比较质量信号，基于问答的 QA Score 与 u 的 Spearman 相关为 0.63，高于人工整体 Translation Score 的 0.56，更高于自动指标 COMET 的 0.42，即使最强的自动指标 XCOMET XL 也仅为 0.49，表明细粒度内容评估比整体分数更能跟踪可用性。较新的直接模型 Phi 4 与 DeSTA2 仍落后于 Whisper v3 转写加 Tower+ 的级联管线，推理时延与部署成本原文未披露。

**适用边界与深读导览：** 结论成立于英语至欧洲葡萄牙语、朗读式干净语音与角色扮演在线采集前提下，覆盖医疗与日常话题，未验证自发口语、背景噪声、其他语对与院内部署风险。验证者为众包双语者而非职业译员，问答评估依赖已知对话起点与信息密集设计，自动化管线外推仍待验证，平台与语料按 CC BY 4.0 发布。欲深究因果图、混合效应模型系数与问答优势的区间变化，可查阅下文方法与实验章节对应图表与附录。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：四阶段沟通闭环经分层随机分配与Whisper质控形成1738条观测，因子分析确认单因子解释90%以上方差。

- 核心优势：QA得分Spearman0.63高于人工整体0.56与XCOMET XL0.49，且在高中低质量段效应均领先并经Holm校正。

- 核心优势：网页平台与14.6小时提示语音及1.38万条人工问答标注按CC BY 4.0通过可访问仓库门控发布。

- 主要短板：结论仅限英语至欧洲葡萄牙语朗读干净语音角色扮演采集，未验证自发口语噪声与其他语对，且21%流失以第三人称替代。

- 主要短板：原文称默认推理参数但未披露翻译提示词解码超参加载精度批量大小与硬件时延等关键复现配置。

🔗 **开源资源**

- 论文所列链接：<https://github.com/g8a9/ouvia> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 41. [自检问答贯穿数据训练与推理的长段落音频描述](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2683-92bd9f4790/)

> 英文题目：*[Closing the Verification Loop: Self\-Check Captioning for Long\-Paragraph Detailed Audio Captioning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2683-92bd9f4790/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2683/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2683.pdf)

👥 **作者与机构**

- Fengji Ma：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;；Kling Team, Kuaishou Technology
- Yan Rong：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;；Kling Team, Kuaishou Technology
- Xu Li：Kling Team, Kuaishou Technology
- Chen Zhang：Kling Team, Kuaishou Technology
- Pengfei Wan：Kling Team, Kuaishou Technology
- Li Liu：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;

📌 **核心摘要**

**问题与瓶颈：** 研究对象是覆盖 0 秒至 30 秒、30 秒至 60 秒与 60 秒以上三段的音视频片段，要求输出平均 491.51 词的连贯段落，同步记录声音事件、声学属性与逐字转写并与音频忠实对应。现有公开语料无法同时满足长片段、段落长度与转写核验，最强的细粒度语料平均仅 164.51 词，最长的蒸馏语料平均仅 47.18 词。生成侧瓶颈更为根本，Qwen2.5-Omni-3B / 7B 在 Omni-Cloze 上多项选择问答（multiple-choice question， MCQ）准确率为 67.0% / 75.0%，而完形填空生成仅 13.8% / 25.8%。在问题过滤后的音频依赖子集上，正确音频下 MCQ 为 54.5% / 59.3%，打乱音频后跌至 9.7% / 12.9%，两者相差 44.8 至 46.4 个百分点，排除通用格式与文本捷径解释。对幻觉词元的逐层探测显示其中间层语义熵持续高企而仅在最后 1 至 2 层骤降，即晚层语义熵坍缩，仅用末层概率无法捕捉。

**核心思路与方法架构：** 与仅用末层概率加权的在线监督微调相比，增量在于用中间层曲率证据决定哪些词元承担梯度，并以同一音频接地问答原语串起数据、训练与推理。沿单个样本看，系统先以 Gemini3.1-Pro 由完整音视频起草初稿，再对同一音轨以音频单模重新回答自生成的细粒度开放问题，此时视频与初稿均被隐去，从而剥离视觉偏差得到修订稿。训练分两阶段，先做标准交叉熵监督微调获得段落能力，再做层曲率监督微调（Layer-Curvature Supervised Fine-Tuning， LC-SFT），每步为每个输入构建 4 个候选，含 1 个金标与 3 个当前策略采样。组内优势由源自金标的 caption-only 问答准确率标准化得到，层曲率由最后 3 个 Thinker 层的已实现词元负对数似然二阶差求和并经指数抑制，探测复用冻结的最终层归一化与语言模型头并以停止梯度防止掩盖拐点。推理时 SCC-Verifier 对同一片段生成 4 个候选并由冻结外部文本模型拆为原子主张转写为五选项问题，再由 LC-SFT 后模型在纯音频下自答并取主张存活率最高者输出。

**关键实验与核心代价：** 评测采用标题即证据协议，冻结文本裁判仅读生成字幕回答基准问题，更高准确率（Accuracy）意味着字幕保留了推理所需音频事实。在 MMAU 准确率上 LC-SFT 后模型从 65.2% 变为 68.3%，高于 GPT-4o Audio 的 62.4% 并与 Gemini 2.5 Pro 的 70.0% 相差 1.7 个百分点。在 MMAR 上从 51.8% 变为 57.0%，为所列开源最高但低于 GPT-4o Audio 的 59.3%，在 MMSU 上从 60.6% 变为 62.4%，为开源最高并高于 GPT-4o Audio 的 56.4%。在 Omni-Cloze 音视频输入准确率上从 14.1% 变为 58.9%，高于最强开源 Omni-Captioner-7B 的 54.5%，超过 Gemini 2.5 Pro 的 44.1% 并低于 Gemini3.1-Pro 的 59.5%，而将数据与推理阶段自检封装于冻结 Gemini3.1-Pro 时从 59.5% 变为 68.1%，提升 8.6 个百分点且无需训练改动。消融显示响应级优势单独仅从 57.10% 变为 57.28%，词元级曲率单独从 57.10% 变为 58.59%，两者结合达 58.92%，曲率为主要收益。代价侧同样明确，加入音频自检后错误率从 2.99% 变为 4.66%，遗漏率从 37.48% 变为 27.27%，开放式 Clotho 上最佳块对比语言音频预训练（Best-Chunk Contrastive Language-Audio Pretraining， B-CLAP）分数从 0.460 变为 0.492，全程未报告人工听测，仅用文本裁判与完形准确率衡量。

**适用边界与深读导览：** 结论成立前提是后训练阶段的长段落精修与离线全文音视频输入，不覆盖预训练规模扩展、严格因果流式与实时延迟约束，作者明确承认同等质量扩展至预训练量级成本过高。方法依赖闭源 Gemini3.1-Pro 构造数据与外部文本模型构造问题，转写核验以 Qwen3-ASR-1.7B 为参照而非人工真值，非英语子集误差更高。论文中未提及代码仓库链接、模型权重获取方式与可试听演示页，深究二阶曲率隔离拐点的论证可查附录 C.1，完整梯度双轴解释见附录 C.2，47 类细分消融见附录表 10，评测与超参设置见附录 G 和附录 H。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出晚层语义熵坍缩诊断与最后3层NLL二阶曲率加权，以指数抑制突变词元并给出完整梯度双轴解释。

- 核心优势：发布50222片段平均491.5词的LACap-50k长段落语料，附带成对初稿终稿与音频验证问答及转写与事件接地审计。

- 核心优势：在MMAU、MMSU超越GPT-4o Audio并在多项公开基准取得开源最高，冻结Gemini3.1-Pro封装自检即插提升8.6个百分点且跨裁判保持。

- 主要短板：全程依赖冻结文本裁判与完形准确率而无人工听测对照，且训练奖励与评测标题即证据协议结构相同存在格式亲和高估风险，自检还将错误率从2.99%推高至4.66%。

- 主要短板：优化器型号、硬件型号与时长及组内标准化小常数等关键训练配置未在正文与附录披露，影响精确复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 42. [KoALa\-Bench 如何评测韩语语音理解与语音忠实度](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-296-b60b12af38/)

> 英文题目：*[KoALa\-Bench: Evaluating Large Audio Language Models on Korean Speech Understanding and Faithfulness](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-296-b60b12af38/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 5.1/10 | 开源 8.0/10 | 可复现 6.1/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.296/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.296.pdf)

👥 **作者与机构**

- Jinyoung Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Hyeongsoo Lim：机构信息未能从会议 PDF 纯文本可靠映射
- Eun Seo Seo：机构信息未能从会议 PDF 纯文本可靠映射
- Min Ho Jang：机构信息未能从会议 PDF 纯文本可靠映射
- Keunwoo Choi：机构信息未能从会议 PDF 纯文本可靠映射
- Seungyoun Shin：机构信息未能从会议 PDF 纯文本可靠映射
- Ji Won Yoon：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 现有大音频语言模型评测以英语为中心，韩语语音理解缺乏统一基准，传统韩语语料多面向转写而非理解。输入为韩语自然语音与英语语音，输出要求韩语转写、韩语译文、选项字母与开放生成回复，覆盖自发对话、朗读、长时讲座与考试听力等不同声学条件。已有基准仅覆盖短句且无证据位置标注，模型常依赖参数知识而忽略声学上下文，在长语音中对证据出现位置敏感，导致模态忠实度与位置忠实度无法度量。

**核心思路与方法架构：** 核心洞察是只有让语音上下文与参数知识冲突且证据位置可控，才能测出模型是否真在听。基础管线先将英文文本经 Gemma 翻译为韩语再合成语音，经字符错误率 (character error rate, CER, 越低越好 ↓) 超过 0.1 剔除与 7 名母语者人工剔除不自然样本，保证自发对话与朗读等多种风格可用。第二步构建语音感知上下文问答，以韩国史、体育与流行文化短文生成事实一致与故意冲突的配对问题，形成语音上下文加文本四选一输入，检验是否服从声学证据。第三步构建位置感知问答，将长故事切句并由规则加 GPT-4o-mini 选出证据句，映射到归一化 0 到 1 的四段区间并对齐音频时间戳，其中 KCSAT 平均 128.182 秒、PA-QA 平均 96.142 秒以考验长时理解。全程不训练、参数冻结仅做推理，以 4 种韩语措辞取平均、贪心解码，在干净与 SELECTSTAR 真实环境噪声加合成噪声按随机信噪比混合双条件下评测，直击忽略语音与位置敏感的根因。

**关键实验与核心代价：** 在 Zeroth 朗读集上，ASR 的 CER 为 Qwen3-omni 3.39 / 4.02 (干净 / 噪声)，低于 Raon 的 4.28 / 5.27。在 CLIcK 短语音问答上，准确率 (Accuracy, 越高越好 ↑) 为 Gemini-flash 67.27 / 66.69，高于 Qwen3-omni 的 63.57 / 62.01。在 KUDGE 语音指令跟随上，大模型代理评分为 GPT-audio 74.07 / 73.99，高于 Qwen3-omni 的 70.89 / 70.50。在 ETRI-TST-COMMON 上，BERTScore (越高越好 ↑) 为 Qwen3-omni 93.38，高于 GPT-audio 的 93.10。在 SCA-QA 朝鲜前史子集上，语音上下文忠实度 (speech context faithfulness, SCF, 越高越好 ↑) 为 Qwen3-omni 93.86，高于 Raon 的 36.91。在 PA-QA 总量上，准确率为 Qwen3-omni 92.51 / 93.12，略高于 Gemini-flash 的 92.31 / 92.00，但在前段位置上 Gemini-flash 以 95.03 / 93.17 反超。关键消融显示噪声使 ASR 的 CER 明显回升而理解类任务退化较小，中段证据更易被忽略。本工作为免训练诊断基准，无训练开销，代价是 TTS 合成加 CER 过滤与人工校验，以及 6 个模型乘 4 提示乘干净 / 噪声的冻结推理与 GPT 和 Gemini API 裁判成本。

**适用边界与深读导览：** 结论仅在韩语输入、所列 6 个模型与 4 提示平均、贪心解码及所用合成音色与噪声混合条件下成立，未覆盖真实自发长语音、多说话人与实时流式交互。文化子集依赖爬取与模型生成，合成集转写误差与代理评分偏差仍需谨慎解读。欲复核归一化与 SCF 定义可查方法与附录 B，欲深究证据切分与注意力比可查长文位置感知与证据注意力分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个韩语LALM通用基准，整合ASR翻译问答指令跟随与两类忠实度共6任务并纳入高考听力长语音与文化域。

- 核心优势：构建反事实语音上下文与证据位置可控的SCA-QA与PA-QA，形式化定义SCF与EAR并对齐音频时间戳与四段位置。

- 核心优势：采用CER大于0.1剔除加7名母语者二值听辨质检，并在干净与SELECTSTAR真实加合成噪声双条件下以4提示平均评测。

- 主要短板：SIF仅以GPT-4o按准确性完整性相关性打分且无人工听测，代理评分与人类感知一致性未经核验。

- 主要短板：噪声混合仅称随机信噪比而未给范围与分布，CER归一化字符集未说明，复现关键配比缺失较多。

- 主要短板：除ASR与KCSAT外其余依赖TTS合成难以反映自然自发多样性，位置分析仅基于MCTest短故事合成长语音代表性有限。

🔗 **开源资源**

- 代码相关资源：<https://github.com/scai-research/KoALa-Bench> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 数据相关资源：<https://github.com/scai-research/KoALa-Bench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 43. [动态可控帧率如何让语音大模型省算力而不丢质量](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-497-e023fe624b/)

> 英文题目：*[FlexiSLM: A Spoken Language Model with Dynamic and Controllable Frame Rates](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-497-e023fe624b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.497/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.497.pdf)

👥 **作者与机构**

- Jiaqi Li：The Chinese University of Hong Kong, Shenzhen
- Chaoren Wang：The Chinese University of Hong Kong, Shenzhen
- Xiaohai Tian：ByteDance
- Mingjie Chen：The Chinese University of Hong Kong, Shenzhen
- Xinyu Liang：The Chinese University of Hong Kong, Shenzhen
- Xu Li：The Chinese University of Hong Kong, Shenzhen
- Yufan Lin：The Chinese University of Hong Kong, Shenzhen
- Junwen Qiu：The Chinese University of Hong Kong, Shenzhen
- Jun Zhang：ByteDance
- Lu Lu：ByteDance
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen

📌 **核心摘要**

**问题与瓶颈：** 口语语言模型以语音为输入并直接生成语音与文本回复，典型链路为波形经音频编码器转为连续特征，再由大语言模型骨干建模，最后由音频解码器重建波形。现有系统多采用固定帧率，如 25 Hz 或 12.5 Hz，对静音与信息稀疏段仍分配等量词元，造成计算浪费，且同一模型无法在推理时按部署预算调节质量与速度。动态编解码器 FlexiCodec 虽以帧合并在平均 6.25 Hz 下保持重建质量并支持推理时转向，却仅在 0.3B 参数文本到语音管线中验证，未进入多任务口语语言模型。

**核心思路与方法架构：** 与固定帧率思考者讲述者基线相比，实质增量为输出侧复用预训练 FlexiCodec 动态语义词元，输入侧新增同机制可训帧合并模块，并以目标帧率正弦编码直接条件替代阈值间接控制，使单个 7B 模型在不重训下覆盖小于等于 12.5 Hz 的任意平均帧率。以 1 秒语音为例，音频编码器先输出 25 Hz 连续特征共 25 帧，帧合并模块计算相邻帧余弦相似度并从左向右贪心合并高相似组，再经局部注意力 Transformer 对齐为动态序列送入思考者。思考者以 Qwen2.5-7B-Instruct 初始化，讲述者为 630M 参数 Transformer，以思考者隐状态、目标帧率编码及历史语音与帧长嵌入拼接为输入，并行预测有限标量量化码与每词元帧长，帧长预测相对语音词元延迟 1 步以获得前视。语音词元经冻结非自回归流匹配模型生成梅尔谱，再由 Vocos 声码器合成 24 kHz 波形，整体为非流式推理。

**关键实验与核心代价：** 在 Kimi-Audio-Evalkit 上，语音问答以 GPT-5.5 为评判，语音到文本与语音到语音总体分越高越好，词错率越低越好，实时率越低越好。FlexiSLM-7B-Stage3 在输入 12.5 Hz 与输出 12.5 Hz 下总体分为 72.4 / 67.2，高于同表其余 7B 行如 Qwen2.5-Omni-7B 的 66.7 / 63.3 与 Kimi-Audio-7B 的 69.7 / 57.2。输入输出同为 6.25 Hz 时为 70.2 / 64.3，仍高于上述基线语音到语音得分，而 LibriSpeech clean / other 为 2.55 / 6.37。输出帧率减半使全句实时率从 1.17 降至 0.59，首秒块延迟从 1.62 s 降至 1.21 s。代价是 4.0 Hz 时总体分回落至 67.2 / 56.5，LibriSpeech clean / other 恶化至 4.47 / 9.53。8 人人工平均意见分听测显示 12.5 Hz 为 4.22，6.25 Hz 为 4.21，4.0 Hz 为 3.85，低于 Qwen2.5-Omni-7B 的 4.79，论文未使用 UTMOS、DNSMOS、NISQA 或 ViSQOL 等神经代理指标，主客观在低帧率保真度下降上一致。

**适用边界与深读导览：** 结论成立前提为英语单轮对话与合成问答分布、整句非流式推理及单卡 A100 批量为 1 的测速条件，未覆盖多轮推理、工具调用、嘈杂远场与端侧实时部署，5.0 Hz 以下粗粒度时序与帧长预测误差会削弱韵律与保真度。论文提供音频示例页可对照试听不同帧率样例与基线差异。需深究合并公式、帧率编码与消融证据时，可查阅长文方法概述和架构、实验结果及附录低帧率可视化章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：12.5Hz总体72.4/67.2超越同表7B基线，6.25Hz保持70.2/64.3且输出减半RTF从1.17降至0.59。

- 核心优势：以目标帧率正弦编码直接条件替代阈值控制，使单7B模型免重训覆盖小于等于12.5Hz任意平均帧率。

- 核心优势：去合并Transformer致识别崩溃等直接消融证实输入重对齐与回连时机的必要性。

- 主要短板：人工听测仅8名听者10提示共80打分置信区间较宽，效率仅7.7s子集30次平均。

- 主要短板：输入输出均为非流式且限英语单轮合成问答，未覆盖多轮远场与端侧实时功耗部署。

- 主要短板：LibriSpeech-other为5.79弱于Kimi-Audio的2.45且4.0Hz回落至56.5/9.53，低帧率保真度下降。

🔗 **开源资源**

- 论文所列链接：<https://github.com/AmphionTeam/FlexiSLM> — 暂时无法访问

- 论文所列链接：<https://github.com/amphionteam/flexicodec> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 44. [压缩区之后再听：Overtone 如何恢复细粒度声学推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-573-51767f9758/)

> 英文题目：*[Overtone: Fine\-Grained Audio Reasoning via Diagnostic\-Driven Delayed Acoustic Fusion](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-573-51767f9758/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 8.1/10 | 技术严谨 7.6/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.573/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.573.pdf)

👥 **作者与机构**

- Zhuoyan Mi：Zhejiang University, Hangzhou, China
- Kangle Sun：Zhejiang University, Hangzhou, China
- Yikai Yang：Zhejiang University, Hangzhou, China
- Yujie Fu：Zhejiang University, Hangzhou, China
- Yuehai Wang：Zhejiang University, Hangzhou, China

📌 **核心摘要**

**问题与瓶颈：** 面向语音、环境声与音乐统一理解的音频大模型以连续音频表征直接输入大语言模型，输出为选择题答案与推理链，在语音识别等语义任务表现较好，但在说话人区分与细微音高差异等细粒度声学辨别上持续偏弱。现有重听路线仍让重注音频穿过全部大模型深度，强化学习增强推理则作用于已被剥离细节的表征，均未处理层级压缩根因。作者对 Qwen2.5-Omni 7B 的 14 层线性探针显示，关键词内容准确率从编码器输出的 22.8% 升至第 8 层的 64.4%，而说话人身份准确率总体下降近 50 个百分点，最陡下降集中在第 6 层至第 12 层，音高水平呈平行轨迹，冻结 WavLM-Large 则保留声学而语义较弱。

**核心思路与方法架构：** 与全层重注的最接近基线相比，实质增量是在压缩区之后按需注入独立声学记忆并用门控决定是否取用，其余语义路径保持不变。具体样本处理为，第一遍基于完整音频与问题生成含结构化标签 `<seg>` 的思维链，给出相关时间区间 [s, e]，再从原始波形截取该片段走双轨编码，语义轨来自 Qwen 音频编码器并作为常规音频词元从第 0 层参与自注意力，声学轨来自冻结自监督语音模型 WavLM-Large 经可训练投影与层归一化存入声学记忆，仅在第 12 层、第 16 层、第 20 层与第 24 层经门控交叉注意力注入，门控初值接近 0.007 以保留预训练行为，无记忆时整条旁路被跳过，训练另用重构正则约束深层保留可预测 WavLM 特征的信息。

**关键实验与核心代价：** 在 MMAU 全量集上，Overtone 7.4B 模型语音域 80.97%、声音域 77.87%、音乐域 74.13%、平均 77.66%，高于同规模 Echo 7B 模型的 77.87%、79.62%、72.33%、76.61%，其中语音域高于表中全部专有与开源模型，平均分超过 30B 的 Qwen3-Omni 71.80%，MMAR 平均 69.58% 略低于 Echo 的 69.99% 而远高于基座 Qwen2.5-Omni 的 57.33%，原文报告在 MMAR 上相对基座提升 12.3 个百分点。在 MMAU-Pro 上总体提升 7.6 个百分点且开放问答提升 7.5 个百分点，在 MMSU 上音系感知与副语言感知分别提升 30.4 个百分点与 26.9 个百分点，而语义推理保持 87.6% 对 88.0% 基本稳定。代价方面，相对仅微调基线平均推理时延增加 0.36 秒，约 18%，未触发旁路时跳过第二遍编码与恢复。

**适用边界与深读导览：** 结论成立前提是待验证证据为局部细粒度声学线索且可被时间区间定位，对需要全局 tempo 趋势整合、生态声学常识或短于 3 秒片段的情形收益有限，门控在事件计数等偏语义子任务仍强激活，路由行为尚难解释。深究探针配置与跨模型泛化可看诊断研究章节，深究门控初始化、重构损失权重与两阶段触发训练可看方法与附录细节，消融与分任务分解可看实验结果表格与相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Overtone以MMAU平均77.66%居同规模开源最高并超越30B模型，语音域80.97%领先且有延迟与重构直接消融支撑。

- 核心优势：14层密集线性探针揭示L6-L12压缩区并经多款8B至33B模型跨架构复现，为延迟注入位置提供直接诊断依据。

- 主要短板：MMAU-Pro开放问答由大模型打分未说明人工一致性，控制器阈值同源调优跨域未验，训练筛选引入偏移未量化。

- 主要短板：全文未提及代码权重数据集与演示链接且无可验证官方URL，开源产物完全缺失仅能判闭源。

- 主要短板：重构预测头维度与复合奖励权重等关键配置未披露，训练时长与解码策略缺失影响完整复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 45. [FlexLTS：以可学习音素先验实现可选唇读的唇到语音合成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-737-3788f95556/)

> 英文题目：*[FlexLTS: A Unified Paradigm for Content\-Accurate Lip\-to\-Speech Synthesis with Optional Lip Reading](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-737-3788f95556/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.7/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.737/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.737.pdf)

👥 **作者与机构**

- Zhechen Liu：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China
- Shuang Yang：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China
- Shiguang Shan：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China
- Xilin Chen：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China

📌 **核心摘要**

**问题与瓶颈：** 唇到语音合成的输入是静默唇部视频序列，输出是可懂且内容忠实于说话意图的语音波形，同时需保留说话人特性。根本困难是视觉到音素的一对多模糊映射，同一唇形可对应 /p/、/b/、/m/ 等不同音素，仅靠视觉难以恢复准确文本内容。现有路线分为两类，直接合成路线不使用外部文本，流程简单但在开放词汇与野外场景下内容错误率高。借助外部唇读文本的路线能缓解歧义，但需要在合成之外运行唇读模型，带来额外计算开销，并可能把识别错误传播到合成内容中。因此目标是在不强制依赖外部唇读模型的前提下实现内容准确合成，同时在提供唇读文本时仍能进一步获益。

**核心思路与方法架构：** 与把两条路线做成独立系统的做法相比，FlexLTS 的实质增量是保留视觉主干与语音生成器不变，新增可学习的音素先验嵌入并通过渐进式文本丢弃将其内化为模型参数，再以视觉为中心的门控融合按当前唇动自适应选用先验，使同一模型只切换激活条件就支持两种推理模式。以 25 FPS 唇部序列为例，冻结的 AV-HuBERT Large 提取初始视觉特征，2 层 Transformer 文本编码器对音素序列或特殊 ` <global> ` 标记编码，128 个 512 维先验嵌入以查询方式交叉注意力得到全局或内容相关先验。4 层视觉中心融合层先用 Conformer 建模时序，再检索先验并以门控决定融合强度，输出内容增强语义表示后与 0.5 秒参考语音提取的说话人嵌入拼接，经 4 层 Acoustic Converter 得到声学条件，最后由条件流匹配以 5 步 Euler 求解生成梅尔谱并经 HiFi-GAN 合成波形。冻结与更新边界清晰，视觉编码器与声码器冻结，其余联合训练，推理可离线整句生成。

**关键实验与核心代价：** 在 LRS2-BBC 无唇读设置下，FlexLTS 的词错率（Word Error Rate, WER，越低越好 ↓）为 22.1%，低于既往无唇读最强结果 35.6%，在 LRS3-TED 上为 20.6%，低于 27.9%，且无唇读结果已低于既有唇读辅助方法的 22.6% 与 22.3%。在 LRS2-BBC 唇读辅助设置下，FlexLTS 的 WER 为 17.8%，低于 LipVoicer 的 22.6%，短时客观可懂度（Extended Short-Time Objective Intelligibility, ESTOI，越高越好 ↑）为 0.595，高于 RESOUND 的 0.424，两种模式在 LRS3-TED 上的 WER 差距仅为从 20.6% 变为 20.5%。人工主观平均意见分（Mean Opinion Score, MOS，越高越好 ↑）与神经代理指标方向一致，无唇读自然度为 4.27 分且可懂度为 4.14 分，均高于既往系统，语音质量代理指标 DNSMOS 与 UTMOS 保持相当或更优。主导收益来自先验内化，消融显示去掉先验嵌入后无唇读 WER 从 22.1% 退化为 43.3%，渐进式丢弃将双模式 WER 差距收窄到 4.3%，代价是仍需 5 步流匹配采样与冻结大视觉编码器。

**适用边界与深读导览：** 结论成立前提是英语野外广播与演讲数据、提供 0.5 秒参考语音控制音色、评测以 Auto-AVSR 与 Whisper 的 WER 及 ESTOI、DNSMOS、UTMOS、LSE-D/C 与 20 人主观 MOS 为依据，未覆盖其他语言、强遮挡或高噪声部署场景。演示页可对照试听基线浊音模糊与本文清晰结构差异，但不应把试听印象代替 WER 与听测数值。欲深究查询激活公式、门控融合细节与丢弃 schedule 消融，可查阅下方方法与实验对应章节及附录表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：无唇读WER在LRS2由35.6%降至22.1%、LRS3由27.9%降至20.6%，且无唇读已超越既有唇读辅助方法，幅度大且同协议可核对。

- 核心优势：去掉先验嵌入无唇读WER从22.1%退化至43.3%，渐进丢弃四列最优并将双模式差距收窄至4.3%，因果证据直接充分。

- 核心优势：20人165样本盲评报告95%置信区间且双ASR评测器差距仅0.7%与0.3%，跨数据集零样本亦优于RESOUND与V2SFlow，协议规范。

- 主要短板：跨域绝对词错率仍高达WildVSR无唇读55.6%与CelebV-Dub43.9%，且仅英语数据验证，多语言与强遮挡高噪声场景未覆盖。

- 主要短板：推理仍需5步流匹配采样与冻结大视觉编码器，原文提RTF评价却未给出具体硬件延迟实测，仅支持离线整句生成。

🔗 **开源资源**

- 论文所列链接：<https://jasonliu20020101.github.io/FlexLTS/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 46. [口语求助行为如何被系统化增强与模拟](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-87-6279822ce5/)

> 英文题目：*[SpokenUS: A Spoken User Simulator for Task\-Oriented Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-87-6279822ce5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.87/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.87.pdf)

👥 **作者与机构**

- Jonggeun Lee：机构信息未能从会议 PDF 纯文本可靠映射
- Junseong Pyo：机构信息未能从会议 PDF 纯文本可靠映射
- Jeongmin Park：机构信息未能从会议 PDF 纯文本可靠映射
- Yohan Jo：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 语音助手需要在任务型对话中帮助用户完成订餐、订票与出行安排等具体目标，输入是连续的用户语音流与多轮对话历史，输出是可执行的槽位状态与系统回复。现有基于文本的大模型用户模拟器只能在完整话语结束后接收文本，即使外接语音合成模块引入情感韵律，也无法在助手中途说话时主动打断，因而无法检验助手对抢话的恢复能力。原生端到端全模态模型与全双工模型虽能直接处理语音并边听边说，但缺少为抢话时刻决策设计的结构支持，且经助手角色优化后常滑向服务提供方，难以在多轮中忠实传达目标槽值。数据侧同样受限，已有口语任务型对话语料规模小、领域窄，缺少把跨轮槽值、抢话、非流利与情感韵律系统化注入文本语料的可复用管线。

**核心思路与方法架构：** 与直接提示全模态模型扮演用户的做法不同，SpokenUS 保留 Qwen2.5-3B 骨干并新增轮次、文本与语音三个头，以专用抢话判决与先写稿再发声的分工同时解决目标忠实与口语行为真实性。助手语音流经 25 Hz 离散语音词元化后逐词元进入监听模式，轮次头在每个词元输出听从、抢话或轮次结束三类概率并以线性递增权重聚合近期证据，触发后转入预写稿模式。预写稿模式由文本头生成以 ``<BOT>`` 与 ``<EOT>`` 界定的结构化转录本，句首放置情感标记并在槽值附近交织非流利标记，语音头再以 ``<BOA>`` 与 ``<EOA>`` 界定自回归生成 6,561 词表中的语音词元，经条件流匹配模型与 HiFi-GAN 声码器合成为 24 kHz 用户语音。训练分两阶段，先在纯文本 SpokenTOD 上学习任务知识，再在用户轮次上联合优化三头损失，声码侧仅用用户语音微调，推理支持完整文件跳过监听与流式逐词元监听两种条件。

**关键实验与核心代价：** 在 100 个 SpokenWOZ 测试目标与固定级联助手下，SpokenUS (3B) 的目标对齐率为 0.82，低于 Qwen3-Omni-30B-A3B 的 0.93，但高于同量级 Qwen2.5-Omni-3B 的 0.36 与 InteractiveOmni-4B 的 0.59，槽匹配率达 0.99，接近大模型的 0.97 至 0.99 区间。人工主观平均意见分 (MOS，越高越好 ↑) 上，10 名评测者对 20 组满分对齐对话的三维度打分中 SpokenUS 以 4.06 高于人类录音的 3.67 与最强基线的 3.18，实验未采用 UTMOS 或 DNSMOS 等神经代理指标。词错误率 (WER，越低越好 ↓) 上 SpokenUS 为 11.36%，略高于 Qwen2.5-Omni-7B 的 10.53%，说话人相似度接近人类水平的 0.93 与 0.92，而全模态基线多呈现过高均匀性。消融显示线性加权聚合在抢话检测正确率 58.6% 上优于概率阈值等保守策略，代价是抢话误触发与混淆仍存，论文未披露实时系数或推理时延等部署成本。

**适用边界与深读导览：** 结论成立于英语任务型对话、高质量合成语音与固定级联助手条件下，未覆盖背景噪声、混响、低带宽信道、笑声与重叠语音等真实部署扰动，且合成仅依赖单一语音合成骨干。目标对齐的剩余失败集中于领域切换后的请求遗漏，抢话检测仍难区分抢话与正常轮次结束，提示在新领域与强噪声下表现可能回落。欲复核多任务损失权重、6 词元触发窗与聚合阈值选择，可查阅后文方法描述与实验对比中的公式、机制与消融分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以约1K小时音频实现0.82目标对齐率与0.99槽匹配率，大幅超越同量级基线并在SGD未见领域保持0.90泛化。

- 核心优势：五种聚合策略直接对照显示线性加权抢话正确率58.6%最高，并量化提前触发与混淆漏检权衡。

- 核心优势：监听预写稿说话三模式与专用轮次头及6词元线性加权聚合实现可解释的流式抢话时刻决策。

- 主要短板：目标对齐依赖GPT-4.1-mini判定且一致性引用既往MCC而非本任务复测，听测仅20组满分筛选对话可能高估流畅度。

- 主要短板：流式逐词元监听设计未提供实时系数推理时延与硬件规格实测，部署成本无法核对。

🔗 **开源资源**

- 代码相关资源：<https://github.com/holi-lab/SpokenUS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 47. [用发音与背景知识增强语音关系抽取的推理框架](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1244-61d66fd903/)

> 英文题目：*[ACRE: An Acoustic\-Cue and Contextual\-Knowledge Reasoning Enhancement Framework for Speech Relation Extraction](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1244-61d66fd903/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.4/10 | 工程/实践 5.7/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1244/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1244.pdf)

👥 **作者与机构**

- Wenxuan Mu：School of Information Science and Technology, Dalian Maritime University, China
- Jinzhong Ning：School of Information Science and Technology, Dalian Maritime University, China
- Di Zhao：School of Computer Science and Engineering, Dalian Minzu University, China
- Yijia Zhang：School of Information Science and Technology, Dalian Maritime University, China

📌 **核心摘要**

**问题与瓶颈：** 语音关系抽取要求从原始语音信号直接抽取结构化三元组，输入为连续语音，输出为头实体、关系类型与尾实体的集合。与文本关系抽取不同，语音缺少显式词边界，且受口音与噪声影响。现有研究多集中于英文合成语音的跨模态语义对齐，只利用字面语义，而忽视发音与韵律等发音方式线索，导致“南京市长江大桥”边界与“长”的多音问题难以消解。同时中文缺乏真实人声基准，且字符级精确匹配把同音不同字判错，低估了实际能力。

**核心思路与方法架构：** 与仅做语义对齐的最接近基线相比，ACRE 的增量是显式构造结构化声学语义思维链并用强化学习对齐任务目标，同时保留 Qwen2-Audio-7B 骨干与低秩适配的高效微调。沿“南京市长江大桥”一条样本看，输入语音与任务指令经模板组织后，模型生成口音鲁棒语音链，把汉字转为带声调拼音、英文转为国际音标式发音并保留边界，再生成上下文语义链，给出实体背景与关系预判，两段拼接为 SAS-CoT 后再输出关系三元组。冷启动阶段以监督微调学习从语音到推理链再到三元组的映射，推理时仅用原始语音与指令，无需金标文本或外部知识，解码采用贪婪策略。

**关键实验与核心代价：** 在 CoNLL04-SpeechRE 上，三元组 F1 从 Qwen2-Audio 微调基线的 34.73 变为 ACRE 的 42.07，高于该基线。在 CSRTE 上，三元组 F1 从 29.27 变为 34.90，同样高于该基线，关系类型 F1 分别为 87.14 与 78.25。在 CommonVoice-SpeechRE 上，三元组 F1 从 24.69 变为 30.41。发音感知评测把拼音与声调一致的实体视为匹配，在 CSRTE 上使 ACRE 实体 F1 从 53.96 变为 62.45，三元组 F1 从 34.90 变为 42.26，显示严格匹配低估了语音实体能力。关键消融显示去掉结构化声学语义思维链后 CoNLL04 三元组 F1 变为 34.96，CSRTE 变为 28.91。去掉群组相对策略优化后变为 36.28 与 30.18。代价上方法以 PyTorch 与 MS-Swift 实现 Qwen2-Audio-7B 骨干，仅更新秩为 8、α 为 32 的 LoRA 参数，监督微调以 2e-4 学习 10 轮并按开发集三元组 F1 选优，再以 5e-6 学习率与 0.04 的 KL 系数做 GRPO 强化，推理采用温度 0.0 的贪婪解码，两阶段多候选复合奖励与更长的推理链必然增加训练与解码开销，评测仅用微平均 F1 而不涉及主观听测。

**适用边界与深读导览：** 结论在单句朗读式人声、中英文三元组抽取与 F1 评测条件下成立，未覆盖多说话人对话、重方言、语码转换与强噪声场景，且当前仅建模发音线索，未充分利用停顿边界、情感、说话风格与细粒度韵律。PAE 仅作为严格匹配的补充视角，不改变模型预测，也不放宽关系标签约束。欲深究语音链与语义链构造、复合奖励与 GRPO 目标及消融细节，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在三数据集上超越同骨干微调基线，CoNLL04三元组F1从34.73提升至42.07且关系F1达87.14。

- 核心优势：直接消融验证ARPC与CGSC分工，去SAS-CoT后CSRTE三元组F1从34.90降至28.91降幅明显。

- 核心优势：构建5000/2000/2855条49关系真实人声CSRTE基准，标注一致性Fleiss Kappa达0.847。

- 主要短板：未报告置信区间与显著性检验，评测完全基于自动微平均F1且缺乏统计稳健性控制。

- 主要短板：复合奖励各λ权重与GRPO采样组数G及LoRA冻结范围均未披露，影响复现与归因判断。

- 主要短板：训练构造依赖金标文本与GPT-4o生成的语义知识，推理需从语音直接生成且误差传导未量化。

🔗 **开源资源**

- 代码相关资源：<https://github.com/MWXGOD/CSRTE> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 数据相关资源：<https://github.com/MWXGOD/CSRTE> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 48. [多人对话中语音智能体何时该开口说什么](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1437-c7c28db3d3/)

> 英文题目：*[MP\-Bench: Evaluating Voice Agents as a Multiparty Conversation Participant](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1437-c7c28db3d3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1437/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1437.pdf)

👥 **作者与机构**

- Yi\-Jen Shih：The University of Texas at Austin
- Shih\-Yun Shan Kuan：National Taiwan University
- Guan\-Ting Lin：National Taiwan University
- Kai\-Wei Chang：Massachusetts Institute of Technology
- Siddhant Arora：Carnegie Mellon University
- Shu\-wen Yang：National Taiwan University
- Abdelrahman Mohamed：Meta AI
- Shinji Watanabe：Carnegie Mellon University
- Hung\-yi Lee：National Taiwan University
- David Harwath：The University of Texas at Austin

📌 **核心摘要**

**问题与瓶颈：** 多方语音对话要求语音代理作为第四名参与者，在 3 名人类说话人交替发言后判断是否该自己说话并给出语音回应，输入为连续多人音频，输出为是否发声与发声内容。现有评测多覆盖双人对话或被动听觉理解，缺少对开放轮次的考察。轮次信息分散在点名邀请、上下文指代与游戏规则中，缺少说话人归因的级联管线难以区分隐式轮次与消极轮次，实时模型的流式解码又压缩多说话人上下文，造成该说时保持沉默或不该说时抢话，无法融入人类群体动态。

**核心思路与方法架构：** 与最接近的双人轮次评测相比，MP-Bench 把增量放在四人可控合成对话与显式、隐式、消极三类轮次划分上，保留流式音频输入与语音输出的端到端考察。Discussion 样本围绕单一事实问题展开约 8 轮辩论并在结尾点名邀请代理，音频流式送入被测代理，代理输出语音经流式自动语音识别 (ASR) 转写并依据词时间戳判定是否在输入结束后发声，再由 GPT-5 对照含说话人、内容、被寻址者与共指的元转录本判定理解与恰当性。Turn-based Game 样本先介绍分组与领导者跟随者规则，再追加多轮数字或词语游戏，代理仅在对方领导者发言后才应回应。全部模型在推理时冻结参数，被测实时代理支持流式交互，非实时模型与文本大语言模型 (LLM) 作为对照，83 个话题与 12 种高区分度音色组合保证覆盖，256 个对话实例派生 927 个任务。

**关键实验与核心代价：** 在 Discussion 理解任务上，同一文本模型在提供标准说话人标签 (SpkD-ASR) 设置下总体准确率 (ACC，越高越好 ↑) 为 87.48%，高于仅给纯文本转写 (ASR-only) 设置的 4.79%，说话人姓名准确率对应为 93.94% 与 27.27%，说明缺少说话人归因时理解崩塌，而行为恰当性差距从理解的 66.67% 收窄至 14.06%，对应数值为 89.06% 与 75.00%，原文如此报告，表明语言先验可部分掩盖理解缺失。非实时音频 topline 以 Gemini-3.1-Pro 领跑，总体准确率为 73.30%，说话人姓名准确率为 78.28%，Discussion 恰当性为 90.63%，但 Turn-based 轮次准确率为 52.73% 且恰当性为 51.95%，仍在 50% 随机基线附近。实时最优为 Covo-Audio，理解总体准确率为 32.60%，说话人姓名准确率为 37.37%，Discussion 恰当性为 42.19%，Turn-based 轮次准确率为 48.83% 且恰当性为 48.44%，GPT-Realtime 理解总体准确率为 14.00%，Turn-based 轮次准确率为 48.44% 且恰当性为 28.13%，单说话人消融中同模型轮次准确率升至 76.0%，恰当性为 74.0%，证实失效来自多方动态而非规则本身。人类复核 280 条 Discussion 行为样本，Krippendorff α 为 0.745，Cohen κ 为 0.646，与 GPT-5 评判基本一致，未采用人工主观平均意见分 (MOS，越高越好 ↑)，神经网络代理平均意见分 (UTMOS，越高越好 ↑) 仅用于输入音质核验。实时延迟集中在 0.5 秒至 8.7 秒，非实时以牺牲延迟换取理解但仍无法解决隐式轮次。

**适用边界与深读导览：** 结论成立依赖合成干净语音与四人单决策点设置，不含重叠语音、背景噪声、混响、长思考停顿与言语不流利，且全双工模型在片段中间的插话未被计入，跨语种、更多人数与多轮持续参与均未覆盖。合成简化使当前结果成为能力下界而非上限估计。欲深究双条件过滤逻辑、元转录本评判提示与消融细节，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双条件音频必要性过滤与12种高区分度音色组合保证任务必须经听觉求解。

- 核心优势：12系统文本上下界与单说话人对照附二项检验与置信区间，Turn-based近随机发现扎实。

- 核心优势：基准256实例927任务与4套GPT-5评判提示经仓库HTTP200验证可达。

- 主要短板：合成干净语音无重叠噪声混响且仅评单决策点，片段中间插话被忽略致域差距。

- 主要短板：人类复核仅280条集中Discussion行为恰当性，未覆盖理解问答与Turn-based规则符合性。

- 主要短板：生成用LLM身份TTS具体参数采样率与硬件均未说明，影响基准完全重建。

🔗 **开源资源**

- 论文所列链接：<https://github.com/atosystem/MP-Bench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 49. [模型听见预期：多模态反讽检测中的韵律刻板印象诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1464-fea56dad92/)

> 英文题目：*[When Models Hear What They Expect: Diagnosing Prosodic Heuristics in Multimodal Sarcasm Detection](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1464-fea56dad92/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.7/10 | 实验充分 8.1/10 | 清晰度 6.9/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1464/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1464.pdf)

👥 **作者与机构**

- Yongjian Chen：Magellan Technology Research Institute &#40;MTRI&#41;；Center for Language and Cognition, University of Groningen, the Netherlands
- Pengfei Wei：Magellan Technology Research Institute &#40;MTRI&#41;
- Yiqun Sun：Magellan Technology Research Institute &#40;MTRI&#41;
- Zhu Li：Center for Language and Cognition, University of Groningen, the Netherlands
- Lawrence B\. Hsieh：Magellan Technology Research Institute &#40;MTRI&#41;

📌 **核心摘要**

**问题与瓶颈：** 待检测对象为带转写文本的会话语音，输入包含声学波形与词法内容，输出为是否讽刺的二值标签。现有主流多模态大语言模型 (multimodal large language model, MLLM) 路线在文本可得时倾向走词法捷径，把文字语义当作判断依据而把韵律简化为表面响度与音高起伏。这种错位导致根本失效：当字面为非讽刺而语调被感知为夸张时，模型虚构出文字与语调不符的反讽，即使普通话真实标记是总停顿时长与基频 (fundamental frequency, F0) 轮廓复杂度而英语真实标记是整体偏低的基频与能量动态，模型仍沿用高平均基频与不规则停顿的跨语言刻板印象。

**核心思路与方法架构：** 与仅比较多模态条件下识别率的最接近基线相比，本文增量在于把性能比较推进为声学误差诊断与因果干预，保留零样本二分类评测而新增可控韵律操纵验证。沿单条非讽刺样本追踪，同一话语分别进入五种条件：仅文本、仅全语音、仅经 300 Hz 低通滤波的韵律音频、文本加全语音与文本加滤波音频，模型冻结参数离线输出 true 或 false。增强后波形一路由 Praat 经 Parselmouth 接口提取 66 维手工特征用于语料真值与误报画像，另一路经音频编码器映射为嵌入并以线性判别分析 (linear discriminant analysis, LDA) 投影检验误报在 Control 与 TP 判别轴上的位置，识别出的高平均基频与停顿不规则性再经基音同步叠加 (pitch synchronous overlap and add, PSOLA) 法回注到独立 Control 样本以检验是否诱发误报，从而区分表面相关与真实因果。

**关键实验与核心代价：** 在 MUStARD++ 英文集上，Gemini 3 Flash Preview 的平均 F1 在 TEXT-ONLY 为 69.6%，在 BIMODAL 为 74.7%，高于文本基线但伴随误报占比相对 TEXT-ONLY 上升 13.2 个百分点，而 BIPROSODY 为 73.0% 且误报上升 13.6 个百分点，呈现以漏检换误报的偏移。在 MSCD 中文集上对应 F1 从 76.4% 变为 77.0%，高于基线但误报上升 4.6 个百分点，同样未改善真阳性检出。仅操纵基频水平与停顿结构的因果探针在英文 Control 样本 (n = 95) 上诱发 33.55%-60.53% 的误报率，在中文 Control 样本 (n = 268) 上诱发 19.35%-40.65% 的误报率，其中 Omni 3.0 在英文 BIPROSODY 条件下的取值为 60.53%，高于同一探针下其他模型与条件组合的取值，反向操纵则以 29.5%-56.3% 的比例恢复正确。代价侧，PROSODY-ONLY 在 Omni 3.0 上的均值 F1 仅 22.2% (英文) 与 14.3% (中文)，低于 50% 机会基线而丧失判别力，语音增强虽提升客观质量分却使 F1 下降。听感层面原文未安排人工主观平均意见分 (mean opinion score, MOS, 越高越好 ↑) 听测，仅以客观语音质量指标深度噪声抑制平均意见分 (deep noise suppression mean opinion score, DNSMOS P.835, 越高越好 ↑) 与 P808 及 WV-MOS 和字错率 (character error rate, CER, 越低越好 ↓) 验证可懂度，操纵后中文 CER 变化可忽略而英文仅增 0.017。

**适用边界与深读导览：** 结论成立前提是表演性电视会话语音与零样本二分类提示，MSCD 与 MUStARD++ 均含观众笑声与舞台化表达，未覆盖日常自发交互与噪声部署场景，论文亦未提及可对照试听的演示页。欲深究 66 维特征定义与操纵目标可查方法与附录对应表格，欲核对误报画像与双向操纵证据可查误差诊断与因果验证章节及 Gemini 迁移对照表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：五条件复用同一二分类指令分离词法、嗓音语义与韵律结构，滤波后CER达91.11%与153.74%验证词法抑制充分。

- 核心优势：非重叠Control样本上仅改基频与停顿即诱发英文33.55%-60.53%误报，反向回调29.5%-56.3%恢复构成双向因果闭环。

- 核心优势：同一Omni衍生模板零调参迁移至Gemini仍诱发4.7%-17.1%翻转，英文BIMODAL误报增加13.2个百分点。

- 主要短板：结论限于表演性电视语音未覆盖日常自发交互，且PROSODY-ONLY崩塌可能混入滤波分布偏移影响对照纯度。

- 主要短板：原文未安排人工MOS听测而仅以DNSMOS与CER验证可懂度，主客观一致性无从判断自然度证据有限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 50. [UltraVoice 如何让对话模型按指令控制语气语速与口音](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1771-db7b96bbca/)

> 英文题目：*[UltraVoice: Scaling Fine\-Grained Style\-Controlled Speech Conversations for Spoken Dialogue Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1771-db7b96bbca/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[SFT](/audio-research-portal/papers/?concept=method.sft)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.3/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1771/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1771.pdf)

👥 **作者与机构**

- Wenming Tu：X\-LANCE Lab, Department of Computer Science and Engineering；State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China
- Guanrou Yang：X\-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Ruiqi Yan：X\-LANCE Lab, Department of Computer Science and Engineering
- Wenxi Chen：X\-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Ziyang Ma：X\-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Yipeng Kang：State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China
- Kai Yu：X\-LANCE Lab, Department of Computer Science and Engineering
- Xie Chen：X\-LANCE Lab, Department of Computer Science and Engineering；Shanghai Innovation Institute, Shanghai, China
- Zilong Zheng：State Key Laboratory of General Artificial Intelligence, BIGAI, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 口语对话模型需要同时决定说什么与怎么说，输入为用户语音指令，输出为内容贴切且交付风格符合要求的应答语音。现有主流路线存在根本失效：把文本对话直接经语音合成转写为语音，只能得到语言正确但韵律平均化的语音，统计上缺乏真实副语言线索与显式风格标注。另一类可控语音合成语料虽能控制情绪或语速，但缺少双向轮次与对话上下文，把对话任务退化为朗读任务。因此模型能生成流利文本对应语音，却难以按指令实现细粒度情绪、语速、音量、口音与语言切换。

**核心思路与方法架构：** 与最接近的 InstructS2S 与 VoiceAssistant 类基线相比，增量在于保留问答对话结构的同时注入多样化风格指令，并按维度选型合成与统一音色，再以识别误差过滤保证可用性。沿单条样本追踪，先从 UltraChat 筛选约 200,000 个干净问答并改写为口语问句，再由 GPT-4o 生成风格化指令与贴合语气的答复文本。指令语音随机采样多说话人音色以模拟真实用户条件，应答语音用固定音色合成，其中口音维先用 Edge TTS 再经 CosyVoice-300M 做声音转换对齐，通用问答另从 VoiceAssistant400k 采样 40,000 条并重合成。全部样本经 Whisper-large-v3 识别，仅保留字符错误率 (Character Error Rate, CER，越低越好 ↓) 低于 20 % 且时长短于 30 秒者，最终形成 100,770 个样本与 832.92 小时语音，平均对话时长为 29.35 秒，平均 CER 为 5.93 %，平均 UTMOS 为 4.00。四个模型在此数据上做监督微调 (Supervised Fine-Tuning, SFT)，论文未说明编码器与语言模型的冻结与更新边界，未说明流式与实时约束。

**关键实验与核心代价：** 在 2,300 个样本的内部测试上，以 Gemini-2.5-Flash 作为音频语言模型评测者计算 MOS 与指令遵循率 (Instruction Following Rate, IFR，越高越好 ↑)，微调后 MOS 相对增益为 29.12 % 至 42.33 %，IFR 绝对增益为 14.61 至 40.09 个百分点。例如 SLAM-Omni-0.5B 的总体 IFR 从 28.30 % 变为 68.39 %，平均 MOS 从 2.15 变为 3.06，VocalNet-8B 的平均 MOS 从 2.85 变为 3.68。URO-Bench 英文评测显示基本设置平均提升为 10.84 %，高阶设置平均提升为 7.87 %，其中 VocalNet-7B 微调后基本设置平均分为 81.56，高于 Qwen2.5-Omni-7B 的 70.69。可控语音合成复用显示域内词错误率 (Word Error Rate, WER，越低越好 ↓) 从 19.82 变为 3.97，同时情绪相似度与自然度保持高位。代价同样明确：语言控制在 LLaMA 骨干上出现 MOS 下降与 IFR 停滞，SLAM-Omni-0.5B 在 Pro 推理上从 24.72 变为 20.07，人类复核仅覆盖 SLAM-Omni-0.5B 的 115 个样本与 15 名专家，且语言维人类与自动评测增益方向存在分歧。

**适用边界与深读导览：** 结论成立前提是单轮问答、六类英语口音与中日韩三语切换及自动评测者在大样本上未经充分校准，未覆盖多轮复杂推理、更广多语言与真实部署噪声。误用可生成逼真冒充语音，研究仅限科研用途，需配合水印与溯源。欲深究四步合成选型、过滤阈值与 MOS 和 IFR 提示词，可查阅下方方法概述、细节详述与实验结果中的对照表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：100770样本832.92小时六维风格对话，2300样本内部测试无重叠，四模型SFT后MOS相对提升29.12%-42.33%且IFR提升14.61-40.09个百分点，证据扎实。

- 核心优势：URO-Bench公开基准基本设置平均提升10.84%高阶提升7.87%，VocalNet-7B达81.56分超Qwen2.5-Omni-7B，且TTS复用域内WER从19.82降至3.97，泛化链条完整。

- 主要短板：主观MOS实为Gemini-2.5-Flash自动代理分而非真人MOS，人类复核仅SLAM-Omni-0.5B的115样本15名专家，且语言维自动与人类增益方向分歧，无大规模置信区间。

- 主要短板：LLaMA骨干语言维MOS下降IFR停滞且SLAM-Omni-0.5B的Pro推理从24.72降至20.07，结合单轮为主与有限多语言覆盖，暴露跨语言与复杂推理泛化短板。

🔗 **开源资源**

- 模型相关资源：<https://github.com/bigai-nlco/UltraVoice> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/bigai-nlco/UltraVoice> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 51. [重音落点如何翻转 only 的真值与音频大模型能否听懂](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1884-695ac5e94c/)

> 英文题目：*[Can Audio LLMs Understand Prosodic Focus? An Alternative\-Semantics Inference Test with "Only"](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1884-695ac5e94c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 7.1/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 5.2/10 | 开源 8.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1884/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1884.pdf)

👥 **作者与机构**

- Daniel Hardt：Copenhagen Business School

📌 **核心摘要**

**问题与瓶颈：** 研究对象是由韵律焦点决定真值条件的英语口语推理，输入为包含 only 的首句音频与第二句组成的句子对，输出为蕴含、独立与矛盾 3 路自然语言推理标签。焦点落在人名还是水果名上会系统改变排他域，例如首句为 Sam only gave SUE oranges 时第二句 Sam didn’t give Mary oranges 为蕴含，而焦点后移至 ORANGES 时同一对句子变为独立。主流级联路线先将语音转写为文字再推理，转写丢失重音位置，纯文本模型在该 2×2×2 设计下理论上限仅为 50%，实测 GPT-5 文本输入为 49.3%，根本无法区分上述最小对立。

**核心思路与方法架构：** 与仅做情感或性别识别的通用音频评测不同，本文增量在于用替代语义学将焦点位置与真值条件直接绑定，构造可判定标签的最小对立集。沿一条样本追踪，双句录音进入原生音频大语言模型，模型需先听辨首句中哪一个论元被重读，再结合第二句的替换位置与肯定或否定极性输出标签并给出解释，采样率与帧率原文未说明，故以波形与词元序列描述处理链而不补具体维度。数据集包含 128 条人工合成文本及美国英语母语者录音，其中 24 条另由 2 名北美英语母语者重录，推理与焦点识别分两次调用测评，温度均设为 0.0，闭源模型仅做推理调用而未做微调，仅在 3 个开放权重模型上于冻结编码器表示上训练逻辑回归探针。

**关键实验与核心代价：** 在说话人 0 数据集 N 为 128 条、零样本 FS=0 设置下，原文指标 Inference accuracy 方面 gemini-3.1-pro-preview 为 87.5% 高于最强可比基线 gemini-2.5-flash 的 68.8%，也高于同表 gpt-4o-audio-preview 的 46.1% 与 gpt-audio 的 39.1%。该模型在 5 样本提示时为 90.0%，但在 120 条公共子集上与零样本无统计差异，少样本并未带来可靠提升。焦点识别方面该模型为 81.2% 高于 50% 文本基线，但在说话人 2 的 24 条子集上推理从 95.8% 跌至 54.2%，声学分析显示其强度范围仅为 25.3 dB，明显低于另外 2 名说话人的 57.2 dB 与 46.0 dB。代价上开放模型探针在焦点识别上可达 99.2% 但推理探针仅 57.0% 左右，人类平均推理准确率为 67.7% 而焦点识别为 100%，且本文无 MOS 类听感评分，仅以分类准确率衡量。

**适用边界与深读导览：** 结论仅在英语人工合成短句、单一主说话人与受控重音条件下成立，未覆盖自然对话、长语篇、多语言与嘈杂采集，也未验证部署延迟与成本，闭源模型版本漂移与基于 Claude 的解释评判可能引入额外误差。深读可对照下方方法概述查 8 种逻辑组合与双任务提示设计，用实验结果表格核对分焦点、分极性与分说话人的细分，以及开放模型逐层探针在中间层达峰后下降的规律。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：2×2×2焦点替换极性最小对立设计使音频成为分类必要条件并经文本上限验证。

- 核心优势：最佳模型推理87.5%显著超越50%文本基线并附配对McNemar与二项精确检验。

- 核心优势：推理与焦点识别分开调用并隐藏大小写标记，具备防泄漏与可核对评分规则。

- 主要短板：结论仅限英语人工合成短句单一主说话人受控条件，缺乏跨场景泛化验证。

- 主要短板：以强度范围差异解释说话人泛化落差但不足以证明因果，存在假设跳跃。

- 主要短板：少样本条件与主条件测试口径不一致，且解释审计依赖单一自动评判缺乏人工核验。

🔗 **开源资源**

- 代码相关资源：<https://github.com/DanHardtDK/audio-focus-inference-research> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 数据相关资源：<https://github.com/DanHardtDK/audio-focus-inference-research> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 52. [证据优先如何改善大音频语言模型的声学感知](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2047-f22a84e131/)

> 英文题目：*[EvA: An Evidence\-First Audio Understanding Paradigm for LALMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2047-f22a84e131/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 7.1/10 | 开源 3.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2047/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2047.pdf)

👥 **作者与机构**

- Xinyuan Xie：机构信息未能从会议 PDF 纯文本可靠映射
- Shunian Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiheng Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Yuhao Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiqiang Lv：机构信息未能从会议 PDF 纯文本可靠映射
- Liyin Liang：机构信息未能从会议 PDF 纯文本可靠映射
- Benyou Wang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 大音频语言模型以原始波形为输入，以文本回答为输出，需要在复杂声景中抽取声事件身份、边界与顺序等潜证据。在 MMSU 上模型与人类在感知上的差距达 48.4%，而推理上仅为 13.3%，感知反而成为更难的一环。论文把这一模式称为证据瓶颈，并指出三类加剧因素：只优化下游 SFT 与强化学习而无法找回上游已丢弃信息，以 Whisper 为代表的语音编码器偏重语言内容而压缩非语音线索，Q-Former 式压缩或无共享时间坐标的拼接使大语言模型难以联合使用两路证据。

**核心思路与方法架构：** 与最接近的单路 Kimi-Audio-7B 骨干相比，增量是增加一路 CED-Base 非语音流并做跨频带跨层聚合与时间对齐的非压缩注入，保留原音频词元序列长度。同一段音频同时送入 Whisper 路与 CED 路，CED 从第 4 层、第 8 层与末层取出隐状态，64 个 Mel 频带被划为 4 组，先经门控注意力把二维时频图压为一维时间序列，再以两级级联交叉注意力让高层语义依次吸收中层时序细节与浅层声学模式。Whisper 目标中心取 \(t_w[k]=k \cdot step_{mel}+center_{mel}\)，实现取 \(step_{mel}=8\)、\(center_{mel}=4\)，经基于 Mel 帧时间戳的覆盖加权线性插值对齐到 Whisper 时间线，再经各自投影以可学习门控标量相加注入。编码器全程冻结，第一阶段只训练适配器与聚合器，第二阶段再以 LoRA 更新大语言模型。

**关键实验与核心代价：** 在统一零样本协议下，MMAU-Clean 感知划分上 EvA 得 77.57，骨干 Kimi-Audio-7B-Instruct 得 66.18，EvA 高于骨干，推理划分上 EvA 得 64.17，骨干得 59.59，EvA 高于骨干。同一句式下 MMAR 感知为 59.79 对 56.79，推理为 59.45 对 58.72，MMSU 感知为 47.52 对 45.47，推理为 75.41 对 71.85，CochlScene 为 87.04 对 86.17，感知侧增益更大。人工开放标题评测有人类标注的标签召回与盲测偏好，CLAP（对比语言音频预训练相似度，越高越好 ↑）余弦与 R@1、R@5 只作神经代理指标，未用 MOS 或 UTMOS 等，人工与代理趋势一致。关键消融显示去掉跨层融合后 CLAP 余弦从 36.77 降至 28.63，Q-Former 替代为 36.24，低于完整 EvA。代价是两阶段各约 12 h 的 8×A100-80GB 训练，原文未披露 RTF 或时延等部署成本。

**适用边界与深读导览：** 结论依赖英文标题监督与 AudioSet-Strong 软边界先验，对多语语音、精确事件边界与专家级音乐分析覆盖不足，视觉消歧引入的视觉泄漏经 500 条抽查估计为 1.4%，去污染 split 移除了 149/1000 条 MMAU 样本。有项目页可对照试听现象与基线差异，不宜据此虚构听感。欲深究信息流不等式与插值权重含义可看下文方法概述和架构，欲核对感知与推理划分及去污染阈值可看下文实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双路非压缩时间对齐注入保留序列长度，跨频带门控池化与两级跨层交叉注意力设计完整可核验。

- 核心优势：统一零样本下MMAU-Clean感知77.57较骨干66.18大幅提升，去污染后仍保持开源领先且下降更小。

- 核心优势：直接消融显示去跨层融合CLAP余弦36.77降至28.63，Q-Former替代仅36.24，另有跨架构复现增益。

- 主要短板：原文表4与表8对EvA对象准确率84.1与arena80.5列序存在排版出入，需按W/L/T折算核对。

- 主要短板：人工评测仅5名无偿志愿者小规模且未报告一致性，缺乏统计检验与置信区间支撑。

- 主要短板：未发现可验证官方代码权重数据集直链与许可，去污染脚本等仅称将发布，属未来承诺。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 53. [黑盒语音模型确权如何用对抗说话人对指纹实现](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-236-a5f9febb63/)

> 英文题目：*[TTS\-Guard: Black\-Box Ownership Verification of Text\-to\-Speech Models via Adaptive Adversarial Speaker\-Pair Fingerprints](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-236-a5f9febb63/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.236/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.236.pdf)

👥 **作者与机构**

- Xubin Yue：Zhejiang University；Binjiang Institute of Zhejiang University
- Zhenhua Xu：Zhejiang University；Binjiang Institute of Zhejiang University
- Zhebo Wang：Zhejiang University；Binjiang Institute of Zhejiang University
- Mengting Li：Hangzhou International Innovation Institute, Beihang University
- Zijie Zhou：China University of Petroleum &#40;Beijing&#41;
- Wenpeng Xing：Zhejiang University；Binjiang Institute of Zhejiang University
- Dezhang Kong：Zhejiang University；Binjiang Institute of Zhejiang University
- Meng Han：Binjiang Institute of Zhejiang University；Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 零样本文本到语音合成以参考音频与文本提示为输入，以连续波形为输出，属主在泄露检查点被经 LoRA 微调、幅度剪枝、INT8 与 INT4 量化及知识蒸馏重封装为黑盒 API 后，仅能以有限次查询验证归属。语音是高带宽连续信号，重采样、MP3 与 Opus 编解码、动态范围压缩与均衡都会重塑其统计特性，藏于原始采样的凭证天然脆弱，而人耳对非谐波伪影高度敏感使扰动须服从严格心理声学预算。现代多说话人系统依赖说话人编码器提取的说话人嵌入做身份条件控制，掌握该嵌入流形即等价于控制输出端身份归属，这为基于对抗说话人对的所有权验证提供了切入点。

**核心思路与方法架构：** 与探测分类边界的 IPGuard 与植入固定触发的指令指纹不同，TTS-Guard 将凭证载体从信号转向模型输入输出行为，重构选择、优化与判决三个环节。沿单条样本看，16 kHz 单声道峰值归一化至 -3 dBFS 的源说话人示例经波形叠加扰动形成对抗样本，送入可疑模型后在随机文本提示下合成波形，再经公开说话人验证网络比较与目标和源的余弦相似度完成单次判决。双空间关键说话人对选择在 Resemblyzer 与 ECAPA-TDNN 上以 0.5 加权最小化欧氏距离，兼顾声学接近与跨架构隐身，自适应课程影子优化按微调、剪枝、量化与蒸馏四阶段逐步扩大集成，以目标吸引损失拉近影子编码器输出与目标嵌入，以非目标排斥损失推远无关输出，并叠加 L2 幅度、信噪比与 Bark 尺度掩蔽约束可听性。生成阶段对受保护模型白盒可微优化并仅更新扰动，验证阶段仅经黑盒 API 查询，验证端以 K 次随机提示聚合为验证置信分数。

**关键实验与核心代价：** 在 YourTTS、XTTS、TorToiSe、OpenVoice 与 CosyVoice 2 共 5 个系统上，以 Resemblyzer 为默认验证器并在 100 个关键说话人对上平均，TTS-Guard 指纹成功率（FSR）为 0.964，高于随机对基线的 0.374 与指令指纹的 0.86，误报率（FPR）为 0.058，低于随机对基线的 0.104 与 IPGuard 的 0.19。短时客观可懂度（STOI ↑）平均为 0.822，高于随机对基线的 0.772 且每模型不低于 0.79，平均意见分（MOS ↑）与干净参考差距不超过 0.05。蒸馏后 FSR 为 0.62，高于 IPGuard 的 0.31 与指令指纹的 0.40，De-AntiFake 纯化后为 0.83，高于二者的 0.38 与 0.44，32 kbps MP3 下仍为 0.722。主导收益来自课程设计，无影子集成时激进变换下 FSR 仅为 0.31，完整课程提升至 0.74，去除解耦损失则 FPR 由 0.058 升至 0.187，K 为 20 时决策层误报率为 4.7%，单模型全流程约需 6 个 A800 GPU 小时。

**适用边界与深读导览：** 结论成立依赖说话人编码器条件路径未被替换、验证文本随机抽取且查询数 K 达到 20 左右、英语朗读语音与 16 kHz 归一化预处理一致，若转向绕过说话人编码器的风格迁移则 FSR 降至 0.55，INT4 量化叠加 50 轮全量微调可压至 0.46 但需超 200 个 A800 GPU 小时并使克隆输出 MOS 降至 3.01。经济安全主张是去除指纹成本接近从头训练而非不可去除。欲深究双空间选择、自适应课程优化与验证置信分数校准可查下方方法架构、鲁棒性消融与附录对应段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在5个公开TTS系统100个关键说话人对上平均FSR达0.964且FPR仅0.058，大幅超越随机对基线与同协议下跨域移植基线。

- 核心优势：完整课程强攻击FSR达0.74较无影子集成0.31提升0.43，去除解耦损失FPR由0.058升至0.187，构成直接组件消融因果证据。

- 核心优势：采用20名听众ITU-T P.808主观MOS与配对Wilcoxon检验，并以NISQA-MOS明确标注为客观代理而不冒充主观听测。

- 主要短板：正文称优化总步数T为500而附录称每阶段200步并附加PGD步长与预算，阶段里程碑与斜坡宽度tau数值未说明且对应关系未明确。

- 主要短板：验证文本池正文称100句池而附录细化为50句短句池且未解释对应关系，批量与预热调度细节缺失使课程复现不完整。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 54. [FastSLM 以分层时间抽象实现每秒 1\.67 个语音词元的长语音建模](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-256-be931670f7/)

> 英文题目：*[FastSLM: Hierarchical Temporal Abstraction for Efficient Long\-Form Speech Adaptation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-256-be931670f7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 7.9/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 8.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.256/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.256.pdf)

👥 **作者与机构**

- Junseok Lee：OKESTRO Co\., Ltd\.
- Chang\-Jae Chun：Department of Artificial Intelligence and Data Science, Sejong University

📌 **核心摘要**

**问题与瓶颈：** 长语音理解的输入是连续波形经梅尔频谱与语音编码器得到的 50 Hz 帧级特征，30 秒即上千帧，若直接拼接到大语言模型输入空间，自回归解码的二次计算代价随分钟级音频爆炸。与图像视频不同，语音是无重叠的时序局部声学事件流，缺乏空间冗余，单阶段扁平池化或窗口投影做极端压缩会丢失音素与语调等细粒度线索，导致语言理解所需的声学细节灾难性损失。

**核心思路与方法架构：** 与单阶段分段或窗口查询压缩基线相比，实质增量是把扁平对齐改为三阶段渐进抽象加最终语义蒸馏与细节回补。以 1 秒语音为例，梅尔频谱按 25 ms 窗与 10 ms 步长提取后经 Whisper-large-v3 编码为 50 帧特征，阶段 1 用 80 个可学习查询经交叉注意力在原始分辨率探测音素级细节并注入正弦位置编码以保持时序秩序。阶段 2 与阶段 3 各经双卷积核大小为 3 加 GELU 激活且步长为 2 的下采样器将时间分辨率减半，查询感受野从词与短语扩大到句子级，三阶段输出拼接为特征库，再用固定 50 个查询做语义蒸馏得到每 30 秒 50 个 token 即 1.67 tokens/sec。蒸馏后的紧凑表征经细节恢复注意力块重新关注原始多尺度声学特征以回补细粒度线索，再与文本提示拼接送入 Qwen3-4B，骨干以秩为 16 与 alpha 为 64 的 LoRA 微调，从而缓解高帧率特征直接拼接带来的长上下文开销。

**关键实验与核心代价：** 在 LibriSpeech 与 VoxPopuli 的 ASR 压缩对比中，HTA 以 1.67 tokens/sec 与 LLM FLOPs 2.15 T 在 VoxPopuli 上 WER 为 6.55，低于 WQ-Former 的 7.26 与 AvgPool 的 7.14，在 LS-clean 上 WER 为 2.09，略高于 AvgPool 的 1.88，论文称将 FLOPs 从 3.65 T 降至 2.15 T。多任务方面论文报告英文 OpenASR 上 WER 为 6.47，优于 Whisper 的 7.44 但不及 Phi-4-MM 的 6.14，韩语基准 CER 为 3.82，Fleurs Ko2En 上 BLEU 为 19.5，Minds14 Ko2En 上为 28.9。英文 SDS-PART6 摘要评分为 5.40，韩语 KMSS-speech 为 4.12，LibriSQA 准确率为 69.5%，KorQuAD-speech 为 64.9%，其中摘要采用 GPT-4 担任评委的 1-7 分制而未设人工听测。代价上 token 率压至 1.33 tokens/sec 时性能明显退化，边际语义效用在 1.33 到 1.67 区间约为 1.00 而在 1.67 到 2.00 区间骤降至约 0.08，8 小时音频在单卡 40GB A100 上显存仍低于 30GB 且首 token 时延增长平缓。

**适用边界与深读导览：** 结论成立依赖三阶段管线与双语 ASR 预训练加 1 到 15 分钟长语音 ASR 适配，韩语摘要与问答在 TTS 合成受控环境验证，真实长时口语与情感、说话人身份、环境声等副语言信息未覆盖，极长分布外音频虽不溢出但精度会下降。欲深究压缩公式与查询规模选择可查下方方法概述和架构与细节详述，欲核对消融与扩展性曲线可查实验结果与附录 A 至 C 的注意力可视化及附录 F 至 H 的评测与训练配置。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同数据同骨干同LoRA公平对比下HTA以1.67 tokens/sec在VoxPopuli上WER达6.55最优并将LLM FLOPs从3.65T降至2.15T。

- 核心优势：在单卡40GB A100上实测30秒至8小时显存近线性增长且8小时低于30GB而Qwen2-Audio与Phi-4-MM数分钟即OOM。

- 核心优势：去除下采样或分层注意力致LS-Long WER升至12.4与10.8且长推理任务同步回退的直接消融验证分层结构必要性。

- 主要短板：摘要质量仅用GPT-4担任1-7分评委而无人工评分一致性报告，自动代理指标不能等同人类感知验证。

- 主要短板：韩语指令微调依赖TTS合成语音存在合成到真实域差异，且附录对比与主实验均未报告方差与显著性检验。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 55. [尾部感知重构量化如何改善稀有词识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-664-49ed4b655a/)

> 英文题目：*[TARQ: Tail\-Aware Reconstruction Quantization for Rare\-Word Robust Automatic Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-664-49ed4b655a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 7.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.664/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.664.pdf)

👥 **作者与机构**

- Xinyu Wang：Boson AI；McGill University
- Ziyu Zhao：McGill University
- Ke Bai：Boson AI
- Silin Meng：Boson AI
- Dongming Shen：Boson AI
- Xiao\-Wen Chang：McGill University
- Yixuan He：Arizona State University

📌 **核心摘要**

**问题与瓶颈：** 面向自动语音识别的纯权重后训练量化将每个线性层全精度矩阵替换为 4 比特整数近似，激活保持浮点，校准目标是使单层输出重建误差在少量校准话语上最小。现有数据感知方法对全部校准位置取平均，隐含按语料词频加权，常见词主导优化，稀有词仅按出现比例获得校准质量。姓名、数字与领域词多属低频，在扰动下更易改变解码结果，而聚合词错率分母由常见词主导，掩盖了尾部退化。这种频率加权失配导致稀有词方向校准质量系统性不足，成为尾部鲁棒性的根本瓶颈。

**核心思路与方法架构：** 与最接近的贪心逐列量化基线相比，改动在校准度量而非求解器，保留标准逐层序列投影流程。方法为每层构建常见与尾部二分二阶矩，按词典 wordfreq 中 Zipf 值低于 3 划分位置，稀有系数取常见迹与尾部迹之比实现期望质量均衡，可选残差步用同一均衡度量校正前层量化漂移。单条校准话语沿部分量化网络前向得到每层输入向量，累积组二阶矩并计算迹比，两次投影均落回 W4G128 格点，不存储浮点残差，不更新梯度，不使用实体标注。标签可由模型假设直接导出，无需真实转录本、精选校准集、验证解码或额外训练，因而保持标注无关与闭式求解的轻量特性。

**关键实验与核心代价：** 主网格在 8 个骨干与 6 个测试集上取均值，指标为词错率（Word Error Rate, WER, 越低越好 ↓）与稀有词词错率（rare-Word Error Rate, rare-WER, 越低越好 ↓）。在 LibriSpeech-clean 校准与 W4G128 下，Whisper-tiny 普通 WER 为 GPTQ 17.86% 与 TARQ 14.03%，稀有词 WER 为 60.04% 与 55.93%，后者更低；Whisper-base 稀有词 WER 为 GPTQ 47.57% 与 TARQ 43.96%，OmniQuant 45.27% 与 TARQ 43.96%，后者更低；Qwen3-ASR-0.6B 稀有词 WER 为 34.11% 与 32.78%，后者更低。跨 6 种校准语料四骨干均值稀有词 WER 摆动为 TARQ 0.63 个百分点，低于 GPTQ 2.51 个百分点、AWQ 5.95 个百分点与 OmniQuant 0.78 个百分点。主导收益来自均衡度量，残差为小幅精修，离线转换时间在两骨干上增加 82.7% 至 87.8%，推理无额外开销。实体密集基准上同样在无实体监督下保持转移效果，部署仍为标准 4 比特权重模型并共享加速与显存收益。

**适用边界与深读导览：** 该结论仅在重建式量化已产生可观稀有词间隙且校准语料由常见词主导时成立，当量化接近全精度或尾部间隙很小时增益会收窄。在短语境稀有名词被高频音近词替换、朴素叠加离群稀疏结构产生覆盖冲突时会出现退化，德语多语种、 W3G64 极低比特与 10 小时量化感知训练仅为小样本试点尚未充分验证，需配合正交门控或推理时上下文偏置等外部机制。欲复现权衡与定位失效，可按需查阅下文方法推导与架构细节章节核对均衡度量假设，并查阅下文消融分解与部署实测章节对照分数据集明细与开销。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在8骨干×6数据集W4G128主网格上普通WER全部第一且稀有词WER多数领先并无聚合退化。

- 核心优势：直接消融分离RAREBAL主效应与残差精修并辅以跨语料摆动与配对自助区间等多重对照验证。

- 核心优势：以A100与CPU实测给出端到端加速与显存收益并明确声明为共享收益而不夸大独有贡献。

- 主要短板：Zipf稀有度为廉价代理且德语仅单骨干500条试点，W3G64与10小时QAT仅小样本试点验证不足。

- 主要短板：配对自助95%区间在6个数据集中仅3个不含零且增益随量化余量收窄，显著性不完全。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 56. [结构破坏如何暴露全模态推理的断层线](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-791-ca1c2a8f89/)

> 英文题目：*[Modality Fault Lines: Structural Corruptions Reveal Fragile Omni\-Modal Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-791-ca1c2a8f89/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 8.4/10 | 实验充分 8.2/10 | 清晰度 6.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.791/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.791.pdf)

👥 **作者与机构**

- Zhaolu Kang：Hunyuan, Tencent；Peking University
- Meixin Wu：Peking University
- Yu Xue：Peking University
- Yingjie He：Peking University
- Qiming Shi：Zhejiang University
- Lei Wei：Peking University
- Yidi Wang：Peking University
- Richeng Xuan：Hunyuan, Tencent
- Zhichao Hu：Hunyuan, Tencent

📌 **核心摘要**

**问题与瓶颈：** 全模态大语言模型以同一问答接口融合文本问题、视觉帧与音频波形并输出单选答案。现有干净文本-视觉-音频评测将三通道同步完整呈现，模型仅凭单通道线索或答案先验也可答对，却被记为跨模态融合进步。另一极端的缺失模态消融直接删除整路通道，改变任务定义并引入分布偏移，无法回答通道仍在且人可辨读、但内部证据结构退化时会发生什么。

**核心思路与方法架构：** 核心洞察是通道仍在且人可辨读时的失效才能暴露融合断层，因而固定问题、选项与三通道容器而只扰动内部证据结构。SCEVAL 先从 Social-IQ、OmniBench 与 VALOR 汇聚 300 个候选并经第三方校验保留 273 个三模态可答基例，构成冻结评测的诊断池，该池只做诊断而不更新任何被测模型参数。随后同一基例沿文本、视觉、音频三路分别接受结构破坏，文本 4 类算子只改问题串而保留选项键，视觉 7 类算子破坏像素与空间证据，音频 3 类算子破坏时间完整性，强度统一取 10、30、50、70，随机算子至多采样 3 个变体取均值并核对最差变体以抑制抽样偶然性。最后在最陡峭的删词、词序打乱、噪声算子及其覆盖感知对照上铺设双路与三路联合压力格与算子替换格，所有比较只在同一样本干净与破坏配对内进行，从而把结构脆弱性与缺失通道偏移及题目变难区分开来。

**关键实验与核心代价：** 在 273 个基例与 14 个系统的严重度 70 单模态矩阵上，结构破坏一致拉低干净准确率，面板均值损失最大的 3 个算子为噪声 11.39 个百分点、删词 11.28 个百分点与词序打乱 11.17 个百分点，静音与删除分别损失 7.46 个百分点和 7.20 个百分点。最稳定的共享断层在文本-视觉上显现，每个深潜模型的最差联合单元均为轻文本重视觉的 t30 与 v70 非对称配对，三模态损伤随视觉分量爬升而非随通道数爬升。联合破坏呈行为次加性，Gemini 3 Flash 在文本-视觉典型格平均比加性预测高 11.50 个百分点，在 8 个三模态格平均高 22.62 个百分点，而 Qwen3.5-Omni-Plus 接近加性基线，分别仅高 0.94 个百分点和 2.58 个百分点，但所有联合条件仍低于干净基线。代价侧高剔除算子在严重度 70 下呈覆盖偏移，遮挡、变暗、静音与删除的大量变体因不可辨读被剔除，金答案保留队列上模型额外损失仍达 5.52 至 10.90 个百分点，说明退化不能全归因于题目变难。

**适用边界与深读导览：** 上述结论仅在英语多选结构化判定、静态非对抗扰动与人验可辨读变体上成立，未覆盖开放生成、长时流式与真实噪声部署，也不提供表征层因果解释。严重度 70 下高剔除算子的表观增益应读作覆盖偏移下界而非鲁棒性提升。需复核配对聚合与 Δ 定义、算子参数与消融对照，可查阅下文方法概述和架构中的协议定义、实验结果中的单模态与保留对照表，以及细节详述中的归一化条件。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：通道保留只破内部证据结构的设计区分缺失通道偏移，14算子分级加压与配对比较构成可验证诊断协议。

- 核心优势：273人验基例上14系统矩阵与金答案保留队列扣除人工损失后仍有5.52至10.90个百分点额外损失，统计与种子方差完备。

- 主要短板：仅273个英语多选基例且算子为静态curated非穷举，联合深潜仅4模型其余轻量面板，分源切片效力有限。

- 主要短板：声称发布算子实现与标注清单但未提供仓库链接许可与可验证HTTPS资源，复用产物不可达。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 57. [先想后说：用显式推理兼顾翻译时长与语义](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1525-33f80366c6/)

> 英文题目：*[DuraS2ST: Chain\-of\-Thought and Reinforcement Learning for Duration\-Aligned Speech\-to\-Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1525-33f80366c6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音配音](/audio-research-portal/papers/?concept=task.dubbing)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1525/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1525.pdf)

👥 **作者与机构**

- Yayue Deng：The Chinese University of Hong Kong, China；Microsoft Corporation
- Dingdong Wang：The Chinese University of Hong Kong, China
- Yuxuan Hu：Microsoft Corporation
- Jinyu Li：Microsoft Corporation
- Yanqing Liu：Microsoft Corporation
- Yuanyuan Wang：The Chinese University of Hong Kong, China
- Weidong Chen：The Chinese University of Hong Kong, China
- Helen M\. Meng：The Chinese University of Hong Kong, China
- Shujie Liu：Microsoft Corporation
- Xixin Wu：The Chinese University of Hong Kong, China

📌 **核心摘要**

**问题与瓶颈：** 语音到语音翻译需将源语言语音转为目标语言语音，并保留语义与说话人声学特征，而视频配音等时间敏感场景还要求目标语音时长与源语音严格对齐，否则会出现音画错位与语音重叠。现有级联系统多依赖后处理时间拉伸，容易损伤韵律与音色，端到端系统多用语速标记或长度嵌入压缩或拉长声学信号，把时长当作低层声学约束。论文以“你说得对”可译为较短的“You're right”或较长的“I think you are absolutely right about that”为例，指出黑盒长度控制缺乏在组词阶段权衡语义密度与音素长度的显式规划机制。

**核心思路与方法架构：** 与无规划时长控制基线的实质差异在于，DuraS2ST 让单个语音语言模型先生成显式思维链推理轨迹规划目标措辞与音素长度，再在同一自回归过程中合成对应的交错文本声学序列。沿一条源语音样本追踪，输入经源语音表示编码后，模型先在 `<think>` 与 `</think>` 之间输出推理文本，比较候选译法的语义与音素足迹，再在 `<tts_start>` 与 `<tts_end>` 之间输出 TA4 流，其中每个翻译文本词元后跟 4 个声学词元，最终经 token2wav 模块合成波形。训练分两阶段，先对 Step-Audio-2-mini-Think 做全参数监督微调，再用组相对策略优化以 LoRA 适配器更新并用 KL 约束锚定监督检查点，推理为离线式，需完整输出推理轨迹后才发声。

**关键实验与核心代价：** 在与 DuraSet-440K 无重叠的 CVSS-T 测试集 4,897 对上，EN-ZH 方向平均 BLEU 从基线 27.25 变为 Think-RL 的 30.95，仍低于 UniSS (Q) 的 32.60，但时长符合率 SLC-0.2 从 0.487 变为 0.997，平均相对时长误差从 0.629 变为 0.038；ZH-EN 方向平均 BLEU 从 23.62 变为 27.30，SLC-0.2 从 0.305 变为 0.934，平均相对时长误差从 0.396 变为 0.068。人工平均主观意见分由 6 名评分者在 160 个匿名样本上按 1-5 分评测翻译充分性、自然度与说话人相似度，Think-RL 在 ZH-EN 平均 4.43 分高于同表其余系统，在 EN-ZH 平均 4.30 分略低于 Think 的 4.36 分，未使用 UTMOS 或 DNSMOS 等神经代理指标。关键消融显示，仅加入思维链监督就将 EN-ZH 平均绝对时长误差从 0.63 s 变为 0.18 s，强化学习进一步将 ZH-EN 平均 BLEU 从 24.88 变为 27.30；代价是推理开销上升，在单张 A100 80GB GPU 上无思维链时实时率为 0.50，有思维链时为 2.99。

**适用边界与深读导览：** 结论目前仅在中英双向 CVSS-T 上验证，未覆盖更多语种、口音与社会语言场景，且先完整解码思维链再发声的架构适配离线配音，不支持流式同传。深究时长边距奖励与模态感知归因公式及消融表可查阅下文方法与实验章节，语料构建过滤阈值与奖励常数见细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单个语音语言模型先显式思维链规划措辞与音素足迹再合成TA4序列，将时长对齐重构为可验证的推理规划问题。

- 核心优势：在CVSS-T 4897对上ZH-EN的SLC-0.2从0.305提升至0.934、MRDE从0.396降至0.068且AVGBLEU同步提升至27.30。

- 核心优势：构成Baseline-Instruct-Think-Think-RL完整消融链并保留Zero-GRPO去时长奖励对照，直接验证边距奖励因果贡献。

- 主要短板：评测仅聚焦中英双向这一结构差异语对，先完整解码思维链再发声的架构仅适配离线配音而不支持流式同传。

- 主要短板：EN-ZH平均BLEU 30.95仍低于UniSS(Q)的32.60且MADE从0.18s微升至0.23s，主观评测仅6名评分者160个样本且未报告置信区间。

- 主要短板：训练奖励直接用&lt;tts&gt;段内文本词元拼接作为语音转写代理，与评测用Whisper-large-v3与Paraformer-zh转写存在代理间隙。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Mia11939/DuraS2ST> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 58. [超越自然度总分：面向十个语言学维度的合成语音自动评测审计](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1857-d9b63baa2e/)

> 英文题目：*[Beyond Naturalness: Probing Automated TTS Evaluators on Linguistically Grounded Dimensions](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1857-d9b63baa2e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.8/10 | 技术严谨 8.2/10 | 实验充分 7.1/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1857/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1857.pdf)

👥 **作者与机构**

- Oluwanifemi Bamgbose：ServiceNow
- Jash Shah：ServiceNow
- Simon Rosen：ServiceNow
- Lindsay Devon Brin：ServiceNow
- Hoang H Nguyen：ServiceNow
- Anke Koelzer：ServiceNow
- Rachel Hansen：ServiceNow
- Tara Bogavelli：ServiceNow
- Fanny Riols：ServiceNow

📌 **核心摘要**

**问题与瓶颈：** 待评对象是文本到语音合成的语音波形，评测输出是整体自然度分或与人类二值标签的对齐度。主流 MOS 预测器从波形直接输出单一整体分，无需参考信号，训练渊源可追溯至电话语音质量评估，因而更易响应信号层退化。另一路线的 Audio-LLM 裁判用提示驱动音频大模型打分，但同样常输出整体分且对提示措辞敏感。根本失效在于把自然度当作单一标量，词级音段与重音、语句级语调与边界、说话人层情感与音色被折叠，而基频、时长、响度与停顿同时承载多维功能，单一整体分无法归因也无法覆盖人类可感知的语言结构化错误。错读重音、错切短语边界与疑问句平调等问题因此被掩盖，亟需维度级真值来审计裁判到底关注了哪一层。

**核心思路与方法架构：** 与最接近的整体评分基线相比，增量在于把自然度解构为词级、韵律级与副语言级共 10 个可独立打分的语言学维度，并以受控错误注入加专家标注的元基准同时审计两类裁判。单条样本沿同一链路追踪，取 Harvard 语句或 EmergentTTS-Eval 问句与情感句或新写合成文本，经 GPT-5 改写 IPA、引号标记功能词或逗号切分句法成分、Cartesia 内联情感标签错配，形成词级与边界级目标错误。另一支路先合成干净基线，再经 Praat 与 Parselmouth 做基频轮廓操作、时长缩放、跨说话人淡入与拼接、插入失真，再经 Cartesia Sonic-3 或 ElevenLabs Multilingual v2 合成为待评音频。全部样本由 3 名以英语为第一语言的语言学家先听音频、可切换参考文本，在全部适用维度上打分而非仅目标维度，经多数投票与每维度 50/50 平衡下采样形成终集。MOS 预测器冻结推理，Audio-LLM 裁判不做微调，仅在 4 种提示条件与有无参考文本下各查询 3 次取多数，全程为离线文件级打分。

**关键实验与核心代价：** 在 860 个样本的平衡集上，语音准确性 Krippendorff α 一致性系数为 0.767，表述性仅 0.460，提示后者标注噪声更大。在 860 个样本平衡集与 516 个样本全一致子集的同一表述性维度对照中，MOS 预测器 AudioBoxCU 的 MOS 从 0.42 变为 0.67，NISQA 的 MOS 从 0.35 变为 0.64，均高于全集结果，说明噪声削弱而非制造了对齐。MOS 侧音素准确性、词重音与韵律边界三维无一显著，语速恰当性与表述性在 8 个评分变体中各有 6 个显著，人类合理性最稳定，呈现信号层偏好并伴随显著负相关。Audio-LLM 在通用自然度提示下仅带参考文本的 Gemini 3.5 Flash 横跨三层显著，其余至多 2 至 3 维显著，加入完整图式后词级敏感部分恢复，但逐维打分引发大面积输出坍缩为常数使相关无定义。单模型至多 20,640 次调用，结论需按 5,000 次配对自助 95% 区间与全一致子集稳健性检验解读。

**适用边界与深读导览：** 结论仅在已知受控错误上限下成立，不代表真实部署中更细微自然错误的检出率，且刺激以孤立英文短句为主，无多轮话语上下文，IPA 控制仅覆盖 Cartesia 单架构，情感维度仅 46 个样本，二值量表只做错误检测而不刻画细粒度梯度。深读时可对照下方方法概述查 10 维操作定义与三条注入链路，对照实验结果查分条件显著性、负相关与坍缩证据，对照细节详述与附录查 Praat 参数、提示词与推理配置。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以10维语言学图式定义可独立失效的操作标准并经50样本试标注统一边界后由3名语言学家全维打分加多数投票形成860平衡集。

- 核心优势：以Kendall τb统一连续与二值输出并配5000次配对自助区间与516全一致子集稳健性检验，同时审计8个MOS评分变体与4个Audio-LLM多提示对照。

- 主要短板：语调α0.469、表述性α0.460与情感α0.596均低于0.667阈值且情感仅46个样本区间宽至0.400至0.767，可靠结论需按宽区间折扣。

- 主要短板：原文表3注写α小于0.0667而正文与表4按α小于0.667解释且未解释该出入，构成表文口径矛盾。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 59. [单权重统一声音生成与编辑深层语义融合如何支撑多任务合成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2015-3875810a50/)

> 英文题目：*[UNISON: A Unified Sound Generation and Editing Framework via Deep LLM Fusion](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2015-3875810a50/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 8.0/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2015/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2015.pdf)

👥 **作者与机构**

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

📌 **核心摘要**

**问题与瓶颈：** 论文处理输入为自然语言指令加可选源波形、输出为 10 s 定长音频的统一生成与编辑问题，覆盖文本到音频、文本到语音、零样本克隆、语音加音效混合、场景级增加删除替换、场景中语音插入删除改写与定时作曲。现有路线多为任务专用管线，分别使用音素前端、参考音频梅尔编码器或编辑反演栈，导致各任务处于不同隐空间而难以共享表示。另一瓶颈是文本条件多取单一层表示并广播到全部扩散变换器模块，丢弃了浅层词汇句法到深层语义的层级结构，难以同时约束说话人属性、声学事件与时间结构。

**核心思路与方法架构：** 与最接近的统一系统相比，实质增量是保留冻结变分自编码器与冻结 7B 文本编码器，只训练深度融合多模态扩散变换器，并用单通道任务掩码与同源隐变量拼接区分全部任务。以 1 s 语音指令为例，波形经短时傅里叶变换与冻结 MMAudio 变分自编码器得到目标隐变量与源隐变量，指令经冻结 Qwen2.5-Omni-7B Thinker 一次前向得到 28 层共 3584 维隐状态，按均匀间隔映射到 20 或 24 个双流模块并经可学习线性投影到 1024 维形成每层新文本 token。通道拼接输入经卷积多层感知机嵌入为音频 token 后与文本 token 做联合注意力，只有音频 token 过前馈网络更新，输出头只预测目标通道流匹配速度场。训练用两阶段课程与任务同质组批，推理从噪声经 100 步欧拉常微分方程求解器去噪后由变分自编码器解码。

**关键实验与核心代价：** 在 AudioCaps 测试集 881 条上，16 kHz D24 变体取得弗雷歇音频距离（FAD，越低越好 ↓）1.558 与对比语言音频预训练相似度（CLAP，越高越好 ↑）0.503，优于同表可比的 Audio-Omni 的 2.535 与 0.486，44.1 kHz D20 变体取得弗雷歇距离（FD，越低越好 ↓）15.82 与 Inception Score（IS，越高越好 ↑）12.04。GenAU-L 的 CLAP 0.561 更高，但论文注明其用 20 倍音频数据且为单任务模型。在 Seed-TTS 测试集上，D24 纯文本到语音词错率（WER，越低越好 ↓）为英语 1.27% 与中文字符错率（CER，越低越好 ↓）0.92%，零样本为 1.50% 与 0.89%，低于 Audio-Omni 纯文本 1.35% 与专用 ZipVoice 零样本 1.70%。盲听 60 条 8 人评分中 D24 中文自然度平均意见分（N-MOS，越高越好 ↑）4.23 接近专用 F5-TTS 的 4.30，但说话人相似度仍落后。编辑汇总 D24 的 FD 12.38 与 CLAP 0.364 优于 MMEDIT 的 20.60 与 0.257，达到伪真值 0.444 的约八成。代价是可训练参数 621M 至 732M 之外仍需冻结 7B 编码器部署，推理固定 100 步而未实测延迟吞吐。

**适用边界与深读导览：** 结论仅在英语与中文语音、环境声主导的合成混音分布与给定模板指令范围内成立，受限于 MMAudio 变分自编码器对高频共振峰与气声细节的重建上限，不覆盖音乐生成与真实混响遮蔽等物理交互。定时作曲只验证绝对起止放置而不评价淡入淡出过渡。需深究层间映射公式、掩码损失与消融参数量差异，可查阅下文方法与消融对照及附录任务分布与超参数表。

⚖️ **评分说明**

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

🔗 **开源资源**

- 论文所列链接：<https://github.com/lizhaoqing/UNISON> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 60. [模块化低秩适配器如何实现可控语音的属性算术组合](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-202-2cb00a8a9a/)

> 英文题目：*[TTS\-Hub: Leveraging Modular LoRAs and Arithmetic Composition for Controllable Text\-to\-Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-202-2cb00a8a9a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 5.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.202/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.202.pdf)

👥 **作者与机构**

- Xiang Li：Shenzhen Research Institute of Big Data
- Shiqi Zhang：The Chinese University of Hong Kong, Shenzhen；Shenzhen Loop Area Institute
- Zichen Xu：The Chinese University of Hong Kong, Shenzhen
- Wenyuan Gu：Beijing University of Posts and Telecommunications
- Hongru Xiao：The Chinese University of Hong Kong, Shenzhen
- Bo Cheng：Beijing University of Posts and Telecommunications
- Li Zhou：The Chinese University of Hong Kong, Shenzhen
- Jiale Han：Shenzhen Loop Area Institute
- Benyou Wang：The Chinese University of Hong Kong, Shenzhen；Shenzhen Loop Area Institute

📌 **核心摘要**

**问题与瓶颈：** 可控语音合成以文本为输入，以波形为输出，要求按口音、年龄、情感、性别、能量与音高精确塑造音色与韵律。现有自然语言提示路线依赖文字描述推断声学特征，跨模态语义鸿沟导致属性表达模糊且粒度粗糙。参考音频克隆路线需为每种属性组合准备匹配参考，面对多样复合需求时难以泛化且灵活性受限。两种路线均未能在不重训主干的前提下实现细粒度、可组合的属性控制。

**核心思路与方法架构：** 与最接近的提示控制基线相比，实质增量是将控制从提示文本转移到模块化参数空间，保留冻结主干，仅增删属性专用适配器。系统先整合 Common Voice、L2-ARCTIC、Indic TTS 与 TextrolSpeech 共 4 个公开语料重建数据中心，覆盖 6 个大类与 32 个细粒度属性，并依据标签共现构建 9 组复合属性数据。每个属性独立微调一个低秩自适应（Low-Rank Adaptation, LoRA）适配器，形成适配器中心，秩 r 为 16，LoRA 缩放超参数 α 为 32。以文本“What a beautiful day!”为例，系统按用户请求选出年轻、美国口音与男性对应适配器，在权重空间按加权求和融合成单一复合适配器，再插入冻结的 Parler-TTS 或 VoiceLDM 主干，由复合参数驱动生成目标波形。加法实现多属性叠加，减法用于从复合表示中剥离指定属性，组合权重与强度系数 w 调节单一属性强度，全程无需重训主干并支持新增适配器扩展。

**关键实验与核心代价：** 在 Parler-TTS 主干单属性总体评测中，本文方法属性平均意见分（Attribute Mean Opinion Score, AMOS，越高越好 ↑）为 3.661，提示基线为 3.344，属性胜率（Win-Attr，越高越好 ↑）为 0.600，基线为 0.254，总体质量胜率（Win-Qual，越高越好 ↑）为 0.409，基线为 0.376，显示属性表达力高于基线且质量未下降。双属性组合总体 AMOS 为 3.625，提示基线为 2.937，三属性组合为 3.281，基线为 2.656，四属性组合回落至 2.525，基线为 2.196，表明三属性内仍保持表达优势而四属性出现可核对的退化。减法实验中从复合适配器减去目标适配器可使被减属性 AMOS 从 3.548 降至 2.889，但保留属性与总体质量同步下滑。缩放实验显示系数趋零时属性减弱，增大后逐渐饱和，负系数未产生语义反转。人工 AMOS 从 30 人专家池中每条件随机指派 10 人评定 16 个片段，共 160 次观测，Krippendorff Alpha 为 0.8362，成对胜率由 GPT-4o-Audio-Preview 经 100 对人类多数投票一致性验证，Fleiss Kappa 为 0.8135 与 0.8417。训练在 8 张 48 GB 显存的 NVIDIA A40 GPU 上以批量大小 8 训练 10 轮，推理合成在权重空间完成，增加 1 个、3 个与 6 个适配器时平均延迟为 7.16 秒、7.14 秒与 7.15 秒，相对基线 7.10 秒均为 1.01x，峰值显存为 5836.11 MB、5831.92 MB 与 5830.47 MB，单适配器额外存储为 39.57 MB。权重消融显示美国口音叠加 30 岁年龄时字错率（Word Error Rate, WER，越低越好 ↓）在权重为 1.0 与 1.0 时为 12.50%，降至 0.8 与 0.8 后恢复至 4.52%，代价是风格强度趋于保守。

**适用边界与深读导览：** 结论在单至三属性加权组合、Parler-TTS 与 VoiceLDM 两类主干及所覆盖的 32 个属性范围内成立，四属性及以上、矛盾属性对立组合与低资源口音年龄组合下会出现干扰与清晰度损失。减法与负缩放不能实现正交解耦或语义取反，权重需谨慎选择以避免饱和与伪影。欲复核适配器定义与优化目标可查阅第 3.1 节，欲对照权重权衡曲线与梅尔谱模糊现象可查阅第 5.2 节、第 5.4 节与附录失败模式、统计可靠性及消融分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单属性AMOS 3.661与Win-Attr 0.600显著高于提示基线3.344与0.254，双主干趋势一致且总体质量未下降。

- 核心优势：二至三属性保持明显表达优势并附权重连续扫描、层分组与r/α消融，人工Alpha 0.8362与LLM一致性Kappa达0.81以上。

- 核心优势：冻结主干下按属性独立训练LoRA并在权重空间加减缩放组合，新增属性免重训且推理开销约1.01倍显存稳定。

- 主要短板：减法剥离目标时保留属性AMOS从3.615降至3.317且质量胜率下滑，四属性AMOS回落至2.525，负缩放无语义反转。

- 主要短板：仅报告样本方差而未做显著性检验，未补UTMOS/DNSMOS等传统MOS，大模型代理仍属代理评测且个别MCD与感知背离。

- 主要短板：学习率、优化器、预处理、解码温度束宽与扩散步数及训练时长均未说明，复现步骤关键缺失较多。

🔗 **开源资源**

- 代码相关资源：<https://github.com/uirlx/TTS_Hub> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 61. [语音角色扮演需要怎样的数据与评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2196-0cf07c2702/)

> 英文题目：*[SpeechRole: A Large\-Scale Dataset and Benchmark for Evaluating Speech Role\-Playing Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2196-0cf07c2702/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2196/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2196.pdf)

👥 **作者与机构**

- Changhao Jiang：Fudan University
- Jiajun Sun：Fudan University
- Yifei Cao：Fudan University
- Jiabao Zhuang：Fudan University
- Xinmeng Che：Fudan University
- Hui Li：Fudan University
- Xiaoran Fan：Fudan University
- Ming Zhang：Fudan University
- Junjie Ye：Fudan University
- Shihan Dou：Fudan University
- Zhiheng Xi：Fudan University
- Jingqi Tong：Fudan University
- Yilong Wu：Fudan University
- Baoyu Fan：IEIT Systems Co\., Ltd\.
- Tao Ji：Fudan University
- Tao Gui：Fudan University
- Qi Zhang：Fudan University
- Xuanjing Huang：Fudan University

📌 **核心摘要**

**问题与瓶颈：** 语音角色扮演智能体需完成语音到语音的在戏应答，输入为用户语音与角色设定，输出为保持角色音色、韵律、情感与人格知识一致的角色语音，并维持多轮连贯。既有角色扮演研究集中于文本，忽视音高、节奏、重音与音色等副语言线索对人格与意图的承载，少量语音尝试缺乏可扩展数据与可比评测。人工听评虽能感知自然度与演技，但成本高且难以跨研究复现，而依赖语音转文本再打分的链路会丢弃韵律与情感证据，无法衡量语音表现力与扮演保真度。

**核心思路与方法架构：** 与最接近的文本角色扮演加独立语音合成基线相比，增量在于用同一合成管线同时构造大规模训练对话与对照可控的多参考直接语音评测，保留副语言信息。对单个角色，以其画像、背景与台词为条件，用 gpt-4.1-2025-04-14 生成约 800 段单轮与 800 段多轮文本对话，经 embedding 去重后保留语义差异样本。并行一路从影视与游戏音频中经 ffmpeg 转为单声道 16 kHz WAV，再经 Emilia 分离、说话人日志与语音活动检测得到 3 秒至 10 秒片段，语音质量代理指标 DNSMOS P.835 OVRL 低于 3 分剔除，经 Whisper-large-v3-turbo 转写加语言模型推断加人工核验映射到角色，用 CAM++ 说话人嵌入选平均余弦相似度最高片段作参考音色。以该参考为条件，CosyVoice2、F5-TTS 与 E2 TTS 各合成一版角色语音以弱化单一合成器伪影，用户侧用固定音色的 VolcEngine TTS 合成。评测一路将候选语音与 3 个不同后端参考并排送入 gemini-2.5-pro，先给简短理由再按 1 分至 10 分打分，实例得分为 3 个候选分与参考分比值的平均，系统得分为全部实例平均，覆盖交互、语音表现与扮演保真共 8 个维度。

**关键实验与核心代价：** 数据规模为 98 个角色与 111k 段语音到语音对话，训练集含 78 个角色的 89461 段样本与 875.25 小时语音，域外集含 20 个未见角色的 21993 段样本与 203.60 小时语音，测试集含 98 个角色的 392 段会话与 1448 条角色话语约 4.20 小时语音。在 SpeechRole-Eval 上，英文 Overall 从 Qwen2.5-Omni 基线的 0.568 提高到 SpeechRole-Agent 的 0.801，中文 Overall 从 0.706 提高到 0.936，均高于同一基线，英文追平同期 Qwen3-Omni 的 0.801，中文高于 Qwen3-Omni 的 0.841。近期端到端已大幅缩小与级联差距，但跨语言与多轮仍不均匀。人工与自动的系统排序一致性较高，英文 Spearman ρ 为 0.67 至 0.98，中文为 0.64 至 0.96，多数维度 Human–LLM Agreement 超过 0.75，但中文韵律一致性与情感恰当性 Kendall τ 仅 0.43，判为诊断性指标。代价与稳健性方面，去掉 F5-TTS 参考后排序仍高度一致，英文 Spearman ρ 为 0.9762，中文为 0.9286，而开放语音评测者出现天花板，MiMo-Audio 有 56.6% 并列与 91.9% 集中于 9 分对 9 分或 8 分对 9 分，区分度不足。

**适用边界与深读导览：** 结论仅在合成参考对照下成立，短参考片段主要约束音色而非完整演技、情感跨度与上下文 delivery，语言限于英文与中文，评测为零样本平均行为，未覆盖细粒度可控、长期人设漂移与对抗模糊指令。自动法官 gemini-2.5-pro 排序与专家一致但未校准，韵律与情感维度需与其余维度联合解读。深究去重阈值、参考选择与比值打分稳定性可查阅下文方法与附录 F 的跨 TTS、说话人相似度与开放法官分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：98个角色111k段超1000小时语音到语音对话，含78训练角色与20未见角色域外切分，规模与覆盖扎实。

- 核心优势：每实例配CosyVoice2、F5-TTS与E2 TTS三版合成参考并取比值平均，直接语音比听保留韵律情感证据。

- 核心优势：11系统英中对照、人类专家排序一致性加自助区间、去F5控制与开放法官天花板负结果验证充分。

- 主要短板：中文韵律一致性与情感恰当性Kendallτ仅0.43，人机与人人一致性均低于语义维度，细粒度排序不稳定。

- 主要短板：全部语音为TTS合成而非自然录音，短参考仅约束音色不保证演技情感跨度与上下文delivery。

- 主要短板：自动评测依赖私有gemini-2.5-pro未校准，级联用F5-TTS与参考重叠绝对分或存同源偏好，开放法官高度压缩。

🔗 **开源资源**

- 论文所列链接：<https://github.com/yuhui1038/SpeechRole> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 62. [文本驱动的大规模多语语音理解：先用伪语音对齐再用极少语音弥合差异](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2427-05ebe51e0d/)

> 英文题目：*[Text4Speech: Text\-Driven Training for Massively Multilingual Speech Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2427-05ebe51e0d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2427/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2427.pdf)

👥 **作者与机构**

- Hannah Sterz：University of Cambridge
- Anna Korhonen：University of Cambridge
- Ivan Vulić：University of Cambridge
- Goran Glavaš：University of Würzburg

📌 **核心摘要**

**问题与瓶颈：** 大规模多语言语音理解要求模型直接从语音输入回答问题或判断主题，输入为连续语音，输出为答案文本或类别标签。现有开源语音大模型多在不足 20 种高资源语言上评测，且依赖大规模任务相关语音数据，而除自动语音识别 (automatic speech recognition, ASR) 外，多数语言根本没有标注语音数据。直观的级联路线先用语音转文本再调用大语言模型 (large language model, LLM)，在 ASR 出错时会扭曲关键词汇线索，作者指出这在中低资源语言上造成明显退化。另一困难是语音编码器输出长序列嵌入而非单向量，与自回归 LLM 的词元上下文难以对齐，简单替换编码器会因模态间隙而无法零样本迁移。

**核心思路与方法架构：** 与最接近的级联基线相比，Text4Speech 保留相同的 SeamlessM4T v2 large 编码器与 Qwen3 4B 或 Gemma3 4B 主干，但把转写文本替换为可学习的连续语音表征通路，分两阶段用自蒸馏 (self-distillation) 对齐。第一阶段把海量多语言文本送入 SeamlessM4T 文本编码器 (text encoder, TE) 得到伪语音嵌入，经 3 层多层感知机适配器映射到 LLM 输入空间，以冻结 LLM 为教师、带低秩适配 (low-rank adaptation, LoRA) 的同模型为学生，最小化输出分布的 Kullback-Leibler 散度，同时训练重复与释义任务以迫使细粒度语义理解。第二阶段把语音编码器 (speech encoder, SE) 的适配器用第一阶段参数初始化，仅用 10 种语言的 2K 条 ASR 样本微调该适配器与 LoRA，损失为教师分布同时对伪语音学生与语音学生的散度之和，从而只弥合模态间隙而不重学语义。两阶段中编码器主体保持冻结，只有适配器与 LoRA 更新，推理时语音经一次编码器前向即可送入 LLM，无需自回归转写。

**关键实验与核心代价：** 在 Fleurs-SLU 与 SpeechTaxi 共 90 种语言上，分类任务上 Text4Speech 高于同模型级联基线，作者汇总 Qwen 主干在 Fleurs-SIB 上平均高 6.0%，在 SpeechTaxi 上高 10.0%，Gemma 主干在 SpeechTaxi 上高 10.1%。就近可核对的 Gemma 配置显示，在 Fleurs-SIB 非英语 89 种语言上，准确率从级联基线的 77.5% 变为 Text4Speech-2K 的 79.8%，英语单语为 Text4Speech-2K 的 87.0% 对级联的 85.9%；但在 Belebele 非英语 83 种语言上 Text4Speech-2K 的 59.2% 低于级联的 62.9%，构成负结果。20 种语言子集上的样本效率分析显示，仅用 500 条 ASR 样本已可比肩级联基线，1K 条可接近 Oracle 转写上限，继续增至 10K 条收益递减。代价方面，去掉文本阶段仅用 10K 条语音训练 3 个轮次时，SIB 平均准确率仅为 17.9%，范围为 5% 至 26%，接近随机，证明文本预对齐不可或缺，推理代价上作者只定性说明单次编码优于级联的多遍解码，未提供实测时延。

**适用边界与深读导览：** 结论成立依赖于 SeamlessM4T 文本与语音编码器已预对齐、主干 LLM 自身具备多语言理解与生成能力，以及评测语言有充足文本数据，作者明确指出无法支持无文字的纯口语语言。高资源且 Oracle 超 80% 的语言上高质量 ASR 使级联基线接近上限，Text4Speech 略低或相当，低资源翻译则受限于教师 LLM 的生成能力，作者亦承认未找到嵌入比转写文本含更多信息的明确证据。深读可对照下文方法概述理解两阶段蒸馏损失与适配器初始化，实验结果章节核对 Gemma 规模消融与模态间隙的平均路径分数分析，以及附录中 Telugu 例外与 Nepali、Icelandic 等分语言增益。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：仅用10种语言2K条ASR样本在90种语言分类上超越同模型级联6.0%至10.1%并报告跨语言标准误，样本效率证据扎实。

- 核心优势：具备同模型ASR级联与Oracle上限及开源同量级模型对照，并如实保留Belebele负结果与12B教师蒸馏失败等直接消融。

- 核心优势：两阶段自蒸馏与MLPT初始化MLPS设计完整，给出KL损失公式、LoRA秩8与释义概率0.6/0.8等可核对配置。

- 主要短板：宣称单次编码优于级联多遍解码却未提供任何RTF、延迟与硬件规格实测，仅为口头主张的工程证据缺口。

- 主要短板：Gemma4B在Belebele非英语59.2%低于级联62.9%，APS仅0.1228升至0.5093且作者自认未证实嵌入含更多信息。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 63. [面向稀有高频瞬态的决策科学与不确定性带宽扩展](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2429-472007e848/)

> 英文题目：*[UDSS\-BWE: Uncertainty\- and Decision\-Science Inspired Swin BandWidth Extension](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2429-472007e848/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) → [音频超分辨](/audio-research-portal/papers/?concept=task.audio-super-resolution) → [带宽扩展](/audio-research-portal/papers/?concept=task.bandwidth-extension)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [生成对抗网络](/audio-research-portal/papers/?concept=method.gan)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.6/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2429/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2429.pdf)

👥 **作者与机构**

- Tarikul Islam Tamiti：Department of Cyber Security Engineering, George Mason University, USA
- Sajid Fardin Dipto：Department of Cyber Security Engineering, George Mason University, USA
- David Vergano：Department of Cyber Security Engineering, George Mason University, USA
- Luke Baja\-Ricketts：Department of Cyber Security Engineering, George Mason University, USA
- Anomadarshi Barua：Department of Cyber Security Engineering, George Mason University, USA

📌 **核心摘要**

**问题与瓶颈：** 语音带宽扩展 (Bandwidth Extension, BWE) 以窄带语音为输入，重建缺失的高频 (High-Frequency, HF) 成分并输出宽带波形，影响自然度、可懂度与下游识别。现有复数域对抗路线多用均值池化聚合时域误差，监督被易恢复的低频与元音主导，稀疏但感知关键的擦音、塞音爆破与锐起始等尾部事件被平均稀释。另一方面，若单纯增强对抗反馈，又易引发系统性高频过增强与嘶嘶声伪影。复数谱要求幅度与相位联合建模，相位直接回归不稳定，进一步放大了高频内容何时出现与以多强表达的不确定性。

**核心思路与方法架构：** 与最接近的双流幅度相位基线相比，本文保留多分辨率幅度与相位价值评估模型 (critic) 的全局结构监督，增量在于以轻量双流 Swin-1D 点阵生成器替代重型序列精炼器，并新增五个决策科学与不确定性启发的轻量判别器。以 16 kHz 下 0.5 秒窄带输入为例，8000 个采样点的训练段经短时傅里叶变换 (Short-Time Fourier Transform, STFT) 得到对数幅度与包裹相位两路 513 维谱特征，分别经卷积提升至 512 维后进入两级共享 Swin-1D 点阵块。块内同一自注意力堆栈被复用两次，窗口为 8 且交替使用 0 与 4 的偏移，在窗口复杂度下实现局部到非局部传播，四组可学习耦合系数控制幅度与相位间的信息注入。幅度流以残差预测宽带对数幅度，相位流预测伪实部与伪虚部后经反正切函数恢复包裹相位，再经逆变换合成波形，推理时仅运行生成器。

**关键实验与核心代价：** 在干净英语 VCTK 数据集 4-16 kHz 设置下，以非侵入式语音质量评估 (Non-Intrusive Speech Quality Assessment, NISQA-MOS, 越高越好 ↑) 衡量，UDSS-BWE 为 4.35，高于最强基线 AP-BWE 的 3.86，也高于 AERO 的 2.79 与 EBEN 的 2.59。对数谱距离 (Log-Spectral Distance, LSD, 越低越好 ↓) 为 0.96，与 AP-BWE 的 0.96 持平，低于 AERO 的 1.09。短时客观可懂度 (Short-Time Objective Intelligibility, STOI, 越高越好 ↑) 为 0.94，与 AP-BWE 的 0.94 持平。语音质量感知评估 (Perceptual Evaluation of Speech Quality, PESQ, 越高越好 ↑) 在 16-48 kHz 下为 4.46，高于 AP-BWE 的 3.72。词错率 (Word Error Rate, WER, 越低越好 ↓) 在 4-16 kHz 下为 13.6，低于 AP-BWE 的 13.7 与未处理输入的 90.0。尺度不变信噪比 (Scale-Invariant Signal-to-Noise Ratio, SI-SNR, 越高越好 ↑) 为 13.13，低于 AERO 的 13.60，说明感知增益并未在波形对齐指标上全面占优。10 人人工平均意见分 (Mean Opinion Score, MOS, 越高越好 ↑) 为 4.25，高于 AP-BWE 的 4.10，与 NISQA-MOS 排序一致。消融显示仅保留全局反馈时 NISQA-MOS 约 4.22，加入尾部风险与约束后升至 4.32，而全判别器配旧生成器时崩溃至 2.01。代价上论文标称 18.5M，约为 AP-BWE 72M 的 3.89 分之一，乘累加运算 (Multiply-Accumulate Operations, MACs) 从 14236.65M 降至 5334.72M，图形处理器 GPU 实时率 0.0025x 与 0.0028x 相当，训练每轮约从 17 分钟增至 20 分钟。

**适用边界与深读导览：** 结论在英语 VCTK 与法语 MLS 的干净与加噪、编解码与丢包通道下成立，法语附录报告约 35 小时子集以匹配训练量，MLS 不含 48 kHz 条件。超过 8 kHz 的生成高频带内 12 项子带比较中有 9 项误差更低，但低频带与个别响度指标仍互有胜负，不支持外推至音乐或超低码率电话之外的部署。音频演示页论文中未提及，深究生成器点阵复用、五路判别器公式与损失权重可查阅下文方法概述和架构与附录算法 6 与算法 7 及超参数表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在VCTK 4-16kHz上NISQA-MOS达4.35显著高于AP-BWE的3.86且LSD持平0.96，16-48kHz PESQ达4.46大幅领先3.72。

- 核心优势：直接消融显示全局反馈使NISQA-MOS从约3.0跃升至4.32，全判别器配旧生成器崩溃至2.01而配Swin恢复至4.35，因果链完整。

- 核心优势：参数从72.07M降至18.5M约3.89分之一且MACs与FLOPs下降约2.66倍，并实测GPU实时率与推理耗时，效率增益可核对。

- 主要短板：人工听测仅10名英语本科生且说话人分配受可用性约束，1000条子集代表性有限且盲测与方差披露不完整。

- 主要短板：法语仅约35小时子集且MLS无48kHz条件，加之VCTK 4-16kHz SI-SNR低于AERO及R4通道SI-SDR严重反转需多种子核查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 64. [语音主张核查何时应信任检索证据](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2534-4a43e37a34/)

> 英文题目：*[To Trust or Not to Trust: Retrieval\-Augmented Fact Checking in Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2534-4a43e37a34/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 5.4/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 6.6/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2534/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2534.pdf)

👥 **作者与机构**

- Debajyoti Mazumder：机构信息未能从会议 PDF 纯文本可靠映射
- Mamta Mamta：机构信息未能从会议 PDF 纯文本可靠映射
- Abhirama Subramanyam Penamakuri：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 在线新闻片段、播客、访谈、政治演讲与社交视频中的口头陈述常包含可核查的事实主张，而现有事实核查多针对书面文本，缺少以语音为核查对象的受控评测。直接把文本验证能力迁移到语音时面临两层困难，语音接口可能无法稳定激活参数中的事实知识，外部文本证据加入后模型还须把口头主张保持为待验证目标，而非把证据本身当作主张。论文把这一失效称为主张与证据混淆，模型在有证据时回答 Yes，常因复述证据内容而非比较两者是否一致。该困难在多模态适配后依然存在，同一模型对同一内容的文本输入与语音输入行为不一致，形成文本到语音的模态差距。

**核心思路与方法架构：** 与最接近的纯文本检索验证相比，增量在于把主张固定为语音，把证据固定为文本，并用六组受控条件分离模态、检索与推理各自的影响。VERISPEAK 基准包含 3879 条口头主张，覆盖年份 1451 条、地点 2226 条与关系 202 条，真假标签均衡，涉及 659 位人物与 60 个国家，知识源自 KVQA 传记并用 Wikipedia 补齐国家与性别字段。每条主张先用 Llama-3.2-3B-Instruct 抽取单事实无代词句子，再按类别做确定性扰动生成反例，年份偏移正负 10 年内非零整数，地点做同类型实体替换，关系做关系词或实体替换，无法生成反例的人物被剔除。全部音频用 Coqui TTS 引擎与 tacotron2-DDC 声码器以单说话人合成以排除音色线索，附带 Wav2vec 2.0 自动转写文本以保留真实部署中的识别误差，评测条件包括文本大语言模型参考 C0、文本大型音频语言模型 C1、语音大型音频语言模型 C2、语音加思维链 C3、转写检索 C4、转写检索加思维链 C5，以及音频查询检索与文本检索上界。评价指标为分类型准确率与三类平均准确率，另定义 \(\Delta = A(TLLM) - A(setting)\) 衡量相对文本基线的下降越低越好，\(Lift = A(setting) - A(SLALM)\) 衡量相对语音基线的提升越高越好，思维链缺可解析 verdict 时判错。

**关键实验与核心代价：** 在无检索无推理条件下，Qwen-7B 文本参考平均准确率为 75.3%，而 Qwen-Audio-Chat 语音仅为 50.4%，差距为 24.9 个百分点，Qwen2-Audio-7B 语音为 49.2%，Audio-Flamingo-3 从 71.8% 降至 58.5%，差距为 13.3 个百分点，证实模态差距普遍存在；Phi 正文称从 68.0% 降至 49.2%，差距为 18.8 个百分点，而表 3 语音基线为 53.3%，原文如此报告，存在字面算术出入，原文未解释。转写检索带来有限改善，上述三者分别从 50.4% 变为 51.8%、从 49.2% 变为 50.9%、从 58.5% 变为 60.0%，Phi 表值从 53.3% 变为 53.9%，正文则写从 49.2% 变为 53.9%，原文如此报告，存在字面算术出入，原文未解释。仅加思维链不能恢复语音验证，Qwen-Audio-Chat 从 50.4% 降至 44.9%，Qwen2-Audio-7B 从 49.2% 降至 44.4%，Audio-Flamingo-3 从 58.5% 降至 57.0%，Phi-4-multimodal 降至 16.7%，其中后者仅 29.8% 输出含可解析 verdict，主要反映格式失效。检索与思维链结合后一致改善，Qwen2-Audio-7B 从 50.9% 升至 57.0%，Audio-Flamingo-3 从 60.0% 升至 65.5%，Phi-4-multimodal 从 53.9% 升至 60.7%，50 例诊断显示无推理检索时仅 31% 抽取主张与原口头主张一致而 65% 与证据一致，说明推理有助于恢复主张与证据比较。思维微调模型 Audio-Flamingo-next-think 从语音基线 66.4% 经思维链升至 71.8%，再经转写检索升至 81.4%，检索加思维链达到 86.1%，超过 Qwen2.5-7B 文本基线 71.8% 达 14.3 个百分点，但仍低于文本检索上界 92.4% 达 6.3 个百分点。语音感知方面，大型音频语言模型转写词错率 (Word Error Rate, WER ↓) 总体在 0.13 至 0.23 之间，人类参考为 0.105，约 74% 编辑操作集中于人名等专有名词，非人名词条错误率约 3%，论文未报告 MOS 类主观听感评分，也未披露推理时延或吞吐实测。

**适用边界与深读导览：** 结论成立前提是名人传记类短事实、单说话人合成清晰英语与固定知识库检索，不覆盖自发语音、背景噪声、口音方言、多语、科学医疗因果与多跳主张，也不涉及开放冲突或时效证据。细读时可对照第 3 节原子抽取与负例规则、第 4 节六组提示模板与检索器配置、第 5 节 RQ1 至 RQ6 分解及附录 A 分层、附录 B 格式诊断与附录 D 抽取提示，核对表 2 平均准确率、表 5 思维模型对比与表 6 至表 10 词错率及可解析率。数据集已通过 Hugging Face 公开，可按真假标签与三类事实复现主要比较，但使用合成假主张时须依据文档标识其基准生成属性，不宜作为人物事实来源。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：3879条真假均衡口头主张覆盖年份1451条地点2226条关系202条，涉及659位人物与60国并采用确定性扰动生成紧对比负例。

- 核心优势：六组受控条件C0至C5分离模态检索推理影响，定义Δ与Lift并配套转写检索音频查询检索与文本检索上界对照。

- 核心优势：数据集经Hugging Face公开可访问并附音频转写与真值标签，探测显示数据文件检出许可证为MIT支持核对。

- 主要短板：RQ1与RQ3与RQ4正文与表格存在多处字面算术出入，如Phi基线49.2%与表值53.3%矛盾且原文未解释。

- 主要短板：探针仅限名人传记三类短事实与单说话人合成清晰英语固定库，不覆盖自发噪声口音多语及开放冲突时效来源。

- 主要短板：Phi在C3仅29.8%可解析混入格式惩罚且Qwen2在C2全判No坍缩，3次平均未报方差且人类可懂度仅2人50条。

🔗 **开源资源**

- 数据相关资源：<https://huggingface.co/datasets/abhiram4572/VeriSpeak> — 链接可访问（HTTP 200）；许可证：mit

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 65. [空间启发奖励如何让语言模型学会双耳上混](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2673-41048876d9/)

> 英文题目：*[SPHERE: Automatic Music Upmixing via Audio Language Model Post\-Training with Spatial Heuristics Rewards](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2673-41048876d9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.7/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2673/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2673.pdf)

👥 **作者与机构**

- Zixun Guo：Meta Reality Labs, USA；Queen Mary University of London, UK
- Calvin Murdock：Meta Reality Labs, USA
- Sanjeel Parekh：Meta Reality Labs, USA
- W\. Owen Brimijoin：Meta Reality Labs, USA
- Simon Dixon：Queen Mary University of London, UK
- Joshua Reiss：Queen Mary University of London, UK
- Ishwarya Ananthabhotla：Meta Reality Labs, USA

📌 **核心摘要**

**问题与瓶颈：** 自动双耳上混任务输入为多轨录音的 N 路单声道干声与包含混音指令的文本提示，输出为每路干声的方位角、仰角与增益，再经头相关传输函数空间化器渲染为耳机回放的双声道混音。现有深度混音系统多依赖从零训练的卷积编码器隐式推断参数，对乐器分组等音乐语义与混音惯例编码不足。前沿音频语言模型虽能零样本理解多轨语义并给出看似合理的空间参数，但输出质量不稳定，常出现全部声源挤在中央或格式失效等问题。瓶颈在于如何把混音领域知识转化为可验证的训练信号，让小模型稳定产出居中、平衡且开阔的空间混音。

**核心思路与方法架构：** 与最接近的零样本大模型基线相比，本文保留预训练音频语言模型 (Audio Language Model，ALM) 的语义理解能力，新增由拒绝采样监督微调加可验证奖励强化学习组成的后训练增量，并以确定性奖励套件约束探索。单条样本以 30 秒单声道干声为例，经音频分词器变为每路约 750 个音频词元，与元数据、响度与立体声参考混音构成的文本指令交织输入，模型输出包含每轨角色、方位角、仰角、增益与推理痕迹的结构化 JSON。奖励套件空间启发式奖励 (Spatial Heuristic Rewards，SPHERE) 先计算 6 个原始感知指标，方位角加权均值与仰角加权均值衡量居中，非加权标准差衡量铺展，聚光强度与按角色响度标准差衡量电平平衡。阈值取自教师输出分布的第 80 百分位，以高斯函数处理越接近目标越好指标、以 S 型函数处理越大越好指标，在半奖励点处取 0.5 并求和，多角色一致性取几何平均以防止牺牲某一角色。训练分两阶段，教师 Gemini 2.5 Pro 生成候选经 SPHERE 过滤得 1408 个高质量点供学生 Qwen2.5-Omni-3B 做低秩适配微调，再以分组相对策略优化 (Group Relative Policy Optimization，GRPO) 对 SPHERE 直接探索优化。

**关键实验与核心代价：** 在 MedleyDB 保留的 618 个测试点上，学生基线 SPHERE 总分为 3.574，经阈值 0.5 过滤的监督微调升至 4.657，高于教师 Gemini 2.5 Pro 的 4.548，再经强化学习升至 4.981，为同表最高。细分上监督微调将方位角铺展子奖励从 0.177 提升至 0.682，将仰角铺展从 0.182 提升至 0.825，将角色平衡从 0.539 提升至 0.824，代价是方位角居中从 0.918 回落至 0.754，仰角居中从 0.956 回落至 0.798，强化学习进一步将聚光强度从 0.774 提升至 0.879，将角色平衡从 0.824 提升至 0.903，仰角居中从 0.798 回落至 0.734。44 名有效听众的 AB 偏好测试中，高奖励混音在 440 次试验中被选择 338 次，占比 76.8%，显著高于随机水平，个体偏好率均值 0.77 ± 0.11，偏好混音 SPHERE 均值 4.92 ± 0.88，高于非偏好混音的 3.67 ± 1.01。消融显示过滤阈值越严总分越高，0.2 对应 4.517，0.5 对应 4.657，尽管数据量从 4074 降至 1408，移除任一子奖励对均引发奖励投机，移除铺展对后总分跌至 4.388。代价方面，单次 800 步强化学习在 8 张 H100 GPU 上约需 24 小时，且 32k 上下文至多容纳 29 路 30 秒干声，导致 23.5% 原始数据因超长被排除。

**适用边界与深读导览：** 结论成立依赖专有头相关传输函数空间化器、响度归一化至 -23 LUFS 的试听条件与 MedleyDB 内歌曲级划分，未覆盖超长多轨、实时交互与扬声器回放场景，10 人专家多刺激评分中学生为 3.24 ± 2.20，教师为 5.55 ± 2.80，监督微调为 5.71 ± 2.74，完整强化为 5.73 ± 2.85，监督阶段感知跃升大而强化阶段感知增量小，提示子奖励权重与感知权重尚未对齐。项目演示页可对照试听高低奖励混音的声像差异，欲深究高斯与 S 型整形公式、阈值推导与训练动态曲线可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：3B学生经SFT加RL从3.574升至4.981超越教师4.548，并以移除铺展与居中对照证实防奖励投机。

- 核心优势：44名听众440试次中高奖励混音被选338次占比76.8%，经二项与Wilcoxon三重检验显著对齐人类偏好。

- 主要短板：教师候选经同一SPHERE过滤又以同一奖励评测存在循环评价风险，且专家复测仅10人强化感知增量微小。

- 主要短板：32k上下文至多容纳29路致23.5%数据被排除，结论依赖专有空间化器与响度归一化难外推至其他渲染场景。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 66. [因果流式建模如何同时保障空间音频的保真与实时](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-496-bf5fd71b27/)

> 英文题目：*[CSAVocoder: A Causal Spatial Audio Vocoder Towards Real\-Time Spatial Audio Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-496-bf5fd71b27/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [神经声码器](/audio-research-portal/papers/?concept=method.neural-vocoder)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 6.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.496/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.496.pdf)

👥 **作者与机构**

- Zhiyuan Zhu：Zhejiang University
- Han Wang：Zhejiang University
- Wenxiang Guo：Zhejiang University
- Yu Zhang：Zhejiang University
- Changhao Pan：Zhejiang University
- Rui Yang：Zhejiang University
- Zhou Zhao：Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 空间音频声码器需将多通道梅尔频谱图映射为可直接播放的双耳 2 通道或一阶 Ambisonics (First-Order Ambisonics, FOA) 4 通道波形，输入还包含随时间变化的声源相对听者位姿，位姿为 3 维位置加 4 维四元数共 7 维，音频采样率为 48 kHz。主流神经声码器面向单声道设计，直接按通道独立复制推理会丢失耳间相位差 (Interaural Phase Difference, IPD) 与耳间强度差 (Interaural Level Difference, ILD) 等通道间线索，难以建模位置与方向决定的响度与音色变化。非自回归模型依赖对称填充与转置卷积引入未来上下文，破坏因果性而无法分块流式输出，简单改为单侧填充又易产生边界伪影。作为生成链路末端，声码器延迟直接决定虚拟现实与增强现实中的交互沉浸感，准确性与实时性需同时满足。

**核心思路与方法架构：** 与最接近的 HiFi-GAN 通道独立基线相比，本文增量是保留生成对抗网络主干但全部改为严格因果有状态实现，并新增位姿与通道融合通路及空间监督，推理全程因果。以 1 秒样本为例，48 kHz 波形对应 150 帧 128 维多通道梅尔频谱图与 20 Hz 采样位姿序列，注意力梅尔适配器先用共享因果卷积提取各通道局部特征，再沿通道轴做 4 头自注意力动态加权并经 1 × 1 卷积压缩为统一单流表示，空间位置适配器则将原始位姿导出为坐标与前向向量及一阶速度差，经傅里叶特征编码与 3 层因果空洞卷积建模运动轨迹后以特征线性调制 (Feature-wise Linear Modulation, FiLM) 注入各上采样块。统一主干经 8 × 5 × 4 × 2 共 320 倍因果上采样与多感受野融合残差块生成对应通道数波形，像素重排仅做张量重排以保持因果，每层缓存左上下文避免重复计算。判别器在多周期与多尺度及多分辨率频谱判别器之外新增空间一致性判别器，沿时间与通道做轴向注意力并输出空间分数，训练以最小二乘生成对抗损失加特征匹配损失、梅尔损失、多分辨率短时傅里叶变换损失与格式自适应空间损失联合优化，双耳分支监督 IPD 与 ILD，FOA 分支监督强度向量方向与扩散度，低能量段由基于能量的软掩膜加权。

**关键实验与核心代价：** 在约 600 小时双耳数据与约 900 小时 FOA 数据混合训练并以 700 个片段为测试集的条件下，双耳客观对比显示本文角度余弦相似度 (Angular Cosine Similarity, ANG COS, 越高越好 ↑) 为 62.11 %，高于 Vocos 的 40.04 % 与 WaveFM 的 41.36 %，距离余弦相似度 (Distance Cosine Similarity, DIS COS, 越高越好 ↑) 为 77.05 %，高于 Vocos 的 70.23 % 与 WaveFM 的 71.96 %。音质侧感知语音质量 (Perceptual Evaluation of Speech Quality, PESQ, 越高越好 ↑) 为 2.109，低于 Vocos 的 2.510 与 WaveFM 的 2.400，梅尔倒谱失真 (Mel-Cepstral Distortion, MCD, 越低越好 ↓) 为 2.153，高于 Vocos 的 1.892，周期性误差 (越低越好 ↓) 为 0.107，低于 Vocos 的 0.113 而为参评最低，100 ms 分块下实时因子 (Real-Time Factor, RTF, 越低越好 ↓) 为 0.1587，高于 Vocos 的 0.0339 但小于 1。人工平均意见分位置项 (Mean Opinion Score for Position, MOS-P) 为 4.25 ± 0.16，除真值外为参评最高，质量项为 4.09 ± 0.21，低于 Vocos 的 4.24 ± 0.11，未使用 UTMOS 与 DNSMOS 等神经代理指标。主导收益来自通道融合，去掉梅尔适配器后 ANG COS 从 62.11 % 降至 42.60 %，去掉位置适配器后降至 54.78 %，去掉空间一致性判别器后降至 58.82 %，代价是严格因果仅用过去上下文致高频细节与瞬态稍平滑，且空间对抗权重需精细调节否则训练不稳定。

**适用边界与深读导览：** 上述结论仅在双耳与 FOA 室内语音、48 kHz 及位姿准确给定的条件下成立，未覆盖高阶 Ambisonics、5.1 与 7.1 环绕、基于对象的音频与个性化头相关传输函数渲染，也未在真实终端设备与强噪声位姿下验证端到端延迟。项目页提供试听示例，可对照真值与基线辨别谐波清晰度与左右声道一致性差异。欲深究因果填充与缓存机制、IPD 与 ILD 加权及 FOA 强度向量公式，可查阅下文方法概述和架构与细节详述及原附录 B 与 F，消融与带宽匹配分析见实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双耳ANG COS达62.11%大幅超越Vocos的40.04%与WaveFM的41.36%，DIS COS同步领先至77.05%。

- 核心优势：直接消融显示去掉Mel适配器后ANG COS从62.11%降至42.60%，通道融合主导收益可验证。

- 核心优势：29人MOS-P达4.25±0.16为除真值外最高且9人MUSHRA空间项88.0领先，100ms分块RTF为0.1587满足实时。

- 主要短板：结论仅限双耳与FOA室内语音，未覆盖高阶Ambisonics与真实终端端到端延迟验证。

- 主要短板：论文未提及模型权重开放且不分发第三方音频，仅计划发布衍生元数据，核心产物未确认公开。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MM-Speech/CSAVocoder> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/csteinmetz1/auraloss> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/ludlows/python-pesq> → <https://github.com/ludlows/PESQ> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/MattShannon/mcd> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/descriptinc/cargan> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 67. [多轮对话中环境声为何记不住：受控基准与表征漂移诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-847-10f583003e/)

> 英文题目：*[Why Can’t They Remember? Uncovering Representation and Retrieval Bottlenecks in Multi\-Turn Acoustic Memory](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-847-10f583003e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.4/10 | 技术严谨 8.4/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 5.7/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 3.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.847/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.847.pdf)

👥 **作者与机构**

- Yang Xiao：The University of Melbourne
- Siyi Wang：The University of Melbourne
- Han Yin：KAIST
- Hong Jia：The University of Auckland
- Vidhyasaharan Sethu：UNSW Sydney
- Eun\-Jung Holden：The University of Melbourne
- Ting Dang：The University of Melbourne

📌 **核心摘要**

**问题与瓶颈：** 大型音频语言模型 (large audio language model, LALM) 需同时处理语音语义与雨声、汽车喇叭等非言语环境线索，多轮对话要求模型在后续轮次仍能回忆首轮声音。现有单轮短上下文感知尚可，但在多轮延伸中出现不对称遗忘，语义事实保留较好而环境声迅速丢失。既有自然对话评测把语音与环境声交织在不同位置，无法区分是初始感知不足还是跨轮记忆衰减，也无法定位是表征丢失还是检索失败。

**核心思路与方法架构：** 核心洞察是把多轮声学遗忘拆为表征是否还在与注意力是否取对两件事，若深层仍可线性解码而注意力对照无效，则瓶颈在表征轨迹漂移而非路由。第一步构建受控多轮样本 EnvMem：首轮用户音频为 16 kHz 单音色合成语音与 10 类环境声之一按 10 dB 信噪比 (signal-to-noise ratio, SNR) 混合的唯一声学锚点，中间轮为不引入新环境声的填充对话，末轮为文本形式 4 选 1 探针问题，同一音频配对声学与语义两类探针，共 4,000 个评测实例以隔离模态特异性衰减。第二步冻结 Qwen2.5-Omni 等 3 个 LALM 本体做行为对照，并在解码位置对冻结隐状态逐层训练 10 分类线性探针，结合跨层中心核对齐 (centered kernel alignment, CKA) 追踪声学信息在浅中层延迟整合、深层恢复的轨迹，判断是信息擦除还是可及性下降。第三步在同一失败与成功配对样本上统计锚点注意力占比与容纳 90% 注意力的 cov90 集中度，再用干净同类供体在第 25 层附近改写深层激活做激活补丁，并以错类供体、污染自向量与锚点增强、填充抑制、随机跨度注意力掩膜为对照，从而把表征修复与注意力操控的因果效应分开。

**关键实验与核心代价：** 在 EnvMem 的 N = 16 长上下文条件下，Qwen2.5-Omni 声学准确率从 N = 2 基线的 0.70 降至 0.56，同期语义准确率从 0.92 降至 0.84，相对退化差距 Δ 为 +12%，表明声学遗忘快于语义，Kimi-Audio 与 Qwen2-Audio 在 N = 16 时 Δ 均为 +8%。深层线性探测在 N = 16 第 25 层仍达 70%，失败子集仍达 48%，明显高于 10 类 chance 水平 0.10，干净同类供体补丁把 Qwen2.5-Omni 失败子集准确率从基线 0.13 提升至 0.75，而错类供体 0.17 与污染自向量 0.22 仍接近基线。注意力放大的最大提升约 +3.7 个百分点，与随机跨度对照的 +1.3 个百分点相当且 95% 置信区间包含零。本文为问答准确率评测，不涉及人工主观 MOS 听测，也不使用 UTMOS/DNSMOS 等神经代理指标。原文未提供训练、推理时延、吞吐或显存成本，干预为诊断性改写，不构成可部署方案。

**适用边界与深读导览：** 结论成立前提是单合成音色、单锚点、固定 SNR 与受控文本模板，未覆盖多声源叠加、时变事件、自发语音与真实信道噪声。5 dB 与 20 dB 下趋势保持，Δ 分别为 +9% 与 +15%，默认 10 dB 为 +12%，绝对数值会变化，不宜外推为自然部署性能。欲深究相对退化定义、探测与对齐协议及补丁对照设计，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单锚点配对声学语义探针控制说话人与文本泄露，4000实例隔离模态特异性衰减并定义归一化退化度量。

- 核心优势：干净同类供体将失败子集从0.13挽救至0.75，而错类0.17与污染自向量0.22接近基线，注意力干预置信区间含零。

- 核心优势：三模型深层保留与延迟整合一致，5dB与20dB下趋势保持并以2000次自助法报告95%置信区间。

- 主要短板：EnvMem限于单TTS音色单锚点固定模板合成，未覆盖多声源叠加时变事件自然口语与真实信道噪声。

- 主要短板：表1中Qwen2-Audio与Kimi-Audio缺N=16绝对准确率具体数值，仅报告相对退化Δ影响可核对性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 68. [语境如何决定声音：OmniACBench 对全模态语音控制的检验](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-919-5c192d6389/)

> 英文题目：*[OmniACBench: A Benchmark for Evaluating Context\-Grounded Acoustic Control in Omni\-Modal Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-919-5c192d6389/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.919/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.919.pdf)

👥 **作者与机构**

- Seunghee Kim：Hanyang University
- Bumkyu Park：Seoul National University
- Kyudan Jung：KAIST AI
- Joosung Lee：NAVER Cloud
- Soyoon Kim：NAVER Cloud
- Jeonghoon Kim：KAIST AI；NAVER Cloud
- Taeuk Kim：Hanyang University
- Hwiyeol Jo：NAVER Cloud

📌 **核心摘要**

**问题与瓶颈：** 输入为一段文本脚本、一段口语指令与一张图像，输出为忠实朗读脚本且声学表达符合图像语境的语音。以往全模态评测只检查文本答案是否理解正确，不检查语音回答的声学交付是否得体。语音同时携带内容与交付方式，语速、发音、耳语式发声、情绪、口音与音色都会改变适切性，而恰当取值分散在不同模态中，例如图书馆场景暗示耳语、紧急场景暗示更快语速、悲伤面孔暗示悲伤语调，模型必须跨模态推断并在波形中实现。

**核心思路与方法架构：** 与最接近的语音交互评测相比，增量在于把内容、控制与接地解耦，文本只给读什么，口语指令只指明控制哪个声学维度，图像只暗示取何值，从而单独考查语境接地的声学控制。沿单条样本看，图像为图书馆阅览室、口语指令要求按图像情境选择发声方式、脚本为中性陈述句，模型应输出内容不变但发声接近耳语的语音。构建分三段，先选定语速、发声、发音、情绪、全局口音与音色共 6 个特征并由人工撰写图像关键词，再用大模型池分别生成中性脚本、改写指令与扩展图像提示并经语音合成与图像生成得到三模态实例，最后经语义保持、文本中性与图文对齐三重过滤保留 3559 个实例，定量验证显示改写多样性、语音可懂度与图像多样性均达标。

**关键实验与核心代价：** 在 8 个全模态模型上的主评测中，MiniCPM-o 4.5 的语义 WER 为 1.04，参考为 0.05，语速区分度 ΔWPM 为 6.42，参考为 65.87，发音 PER 为 5.46，参考为 1.21，耳语检出率 VFR@0.3 为 1.69%，参考为 96.78%，情绪准确率 Emo-Acc 为 21.44%，参考为 89.43%，口音准确率 GA-Acc 为 39.34%，参考为 97.29%，音色准确率 Tim-Acc 为 24.66%，参考为 96.67%，其余模型语速差接近于零且多为负值，耳语检出多为 0.00%，情绪与口音多接近随机基线 16.7% 与 33.3%，音色全部徘徊在随机基线 25.0% 附近。诊断显示纯脚本朗读 WER 仅 0.09 至 0.15，口语指令条件基本不增加误差，图像选值准确率达 92.11% 至 97.50%，说明单组件能力完好而整合失败是主因。260 个实例经 5 人标注的 1040 条剪辑上，分类器与人工判断高度一致。代价是即使给定显式目标的 Oracle 条件，音色仍接近随机，而 Qwen3-Omni 30B 的线性可解码性在 Talker 阶段跌至随机，MiniCPM-o 4.5 则保持到 TTS 解码器。原文未提供 MOS 与 UTMOS 等听感质量分，也未披露 RTF 或时延实测。

**适用边界与深读导览：** 结论仅在单特征、合成中性脚本与合成图像的英语评测条件下成立，平均时长 6.8 s，平均文本长度 36.8 个字符，图像分辨率 512×512，不覆盖快语速叠加愤怒等多特征组合，也不覆盖环境声与背景音乐等非语音音频语境。要深究阈值定义、分类器训练与逐层探测实现，可查阅下文方法概述、实验结果与细节详述对应段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：内容控制接地三模态解耦设计并经三重过滤保留3559例，分布均衡且支持逐级对照分解。

- 核心优势：8模型主评测设参考上限与随机基线，Oracle配对与1040剪辑人工校验共同支撑整合失败结论。

- 核心优势：改写多样性语音可懂度与图像多样性经WPD/LD、WER/STOI与CLIP/LPIPS定量验证达标。

- 主要短板：每个实例仅评估单一声学特征且音频仅为口语指令，不覆盖多特征组合与环境声背景音乐。

- 主要短板：合成分布残余捷径无定量上界，耳语阈值跨域稳健性未经充分论证且探测仅比较2个模型。

- 主要短板：未提及评测代码与评估器检查点获取方式且无可验证URL，复用产物完整度受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 69. [听见还是读出 音乐选择题中文本捷径与音频感知的分离](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-950-424cb059b2/)

> 英文题目：*[Heard or Read? Separating Text Shortcuts from Audio Perception in Music Multiple Choice](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-950-424cb059b2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 6.4/10 | 技术严谨 7.6/10 | 实验充分 8.3/10 | 清晰度 5.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.6/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.950/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.950.pdf)

👥 **作者与机构**

- Xinyang Wu：The Hong Kong University of Science and Technology
- Andrew Horner：The Hong Kong University of Science and Technology

📌 **核心摘要**

**问题与瓶颈：** 面向音乐选择题的音频大模型每次接收一段音乐录音加一道文字题干与 4 个文字选项，需输出正确选项字母。现有主流路线是在具备广泛音乐世界知识的指令微调文本大模型上外接音乐音频编码器，headline 准确率在 MuChoMusic 与 MMAU-Pro 音乐子集上达到 75%–80%，但选项文字本身常泄露答案，例如乐器名是否合理或体裁线索可直接排除干扰项。此时模型即使完全不听音频也能答对，headline 数字无法区分听觉证据与语言先验的贡献，评测对音频感知的解释力失效。

**核心思路与方法架构：** 与改写干扰项加固基准的最接近基线相比，本文增量是保留原题不变，仅用文本推理器面板过滤出感知必需子集，并配套四条件审计与等效性检验。沿一道低文本可解度例题追踪，同一题干经释义器生成 5 种改写后交由 Claude-Opus 与 Gemini-2.5-Flash 在无音频条件下作答，文本可解度分数为两者正确率均值，低于或等于 0.30 才保留为 ListenOnly-Music 成员，最终得到 947 项，其中 MuChoMusic 341 项与 MMAU-Pro 606 项。审计时模型参数冻结，仅做贪婪离线推理，每题在真实音频、无音频、高斯噪声与错配音频四种输入下各测 3 种提示模板与 3 次选项乱序，共 36 条记录，单模型共 90,972 条记录，解析先匹配字母再回退到选项词重叠。两类推理期干预分别测试音频优先思维链与音频对比解码，前者先用 80 词元预算生成音频描述再答题，后者以权重 0.5 减去无音频对数几率分布以放大音频证据，等效性边界由先导洗牌噪声 floor 预先锁定为 0.107。分层上先用 Demucs 分离加 RMS 语音活动检测区分器乐与人声，再用 Qwen3-ASR 转录人声词干并复测得到歌词可解标签，统计上以 10,000 次配对自助 BCa 区间与双单侧等效性检验判定是否等效于不听。

**关键实验与核心代价：** 在 ListenOnly-Music 混合切片上以准确率为指标，Qwen-Audio-2 音频为 0.483，高于文本基线 0.243，配对差异为 +0.240，高斯噪声与错配音频分别为 0.288 与 0.268，均接近文本基线；MOSS-Music 音频为 0.563，高于文本 0.423，差异为 +0.140，Audio-Flamingo-3 音频为 0.585，高于文本 0.392，差异为 +0.193，三者配对自助区间下限均高于等效边界 0.107。同期 2023 年队列在同一混合切片上未分离，Mu-LLaMA 音频为 0.262，文本为 0.254，配对差异为 -0.005，SALMONN 音频为 0.324，高于文本 0.255，差异为 +0.069，但上限仍低于 0.107 而被判等效于不听，其中 Mu-LLaMA 行边际均值差与配对差异数值不同源于可用覆盖不等，论文表 7 注已明确配对仅用完全匹配记录，故不按算术错误计。分基准看结论稳定，Qwen-Audio-2 在 MuChoMusic 感知必需切片上音频为 0.585，高于文本 0.306，差异为 +0.282，在 MMAU-Pro 上音频为 0.425，高于文本 0.203，差异为 +0.178，去歌词核心上仍保持正向音频贡献，而 MOSS 约一半增益来自歌词转录通道。本文无人工主观听测，仅以选择题正确率为依据。干预代价清晰，音频对比解码在 4 个可用模型上将感知必需准确率提升 0.009 至 0.029，却使文本可解准确率下降 0.014 至 0.071，全库效应近零或为负；音频优先思维链仅帮助描述型 Audio-Flamingo-3 与 SALMONN，对选择题微调的 Qwen 与 MOSS 则全面损害，选项乱序标准差至多 0.011，远小于等效边界，故字母位置伪影不是主因。

**适用边界与深读导览：** 结论成立依赖文本可解阈值 0.30、双推理器面板与 5 改写、预锁定等效边界 0.107 等操作定义，歌词通道已单独剥离但源基准标签噪声与音频侧记忆污染仍未控制，且代际差异为观察相关，无法分离训练数据与指令微调的因果。未覆盖长音频、实时流式、多轮交互与部署成本，原文未提供延迟、吞吐或显存实测，Mu-LLaMA 因字母对数几率校准不足与两阶段思维链解析失败而未进入干预比较。掩码、面板分数、分层与歌词标签、改写池、面板原始输出、提示文本与审计干预代码已在公开仓库释放，对照试听现象与基线需自行获取上游音频，公式推导查阅方法一节文本可解度与对比解码定义，机制讨论与消融查阅讨论与附录阈值、面板与问题类型分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双推理器对5种题干改写独立作答取均值，以阈值0.30保留原题得到947项感知必需掩码且阈值稳定。

- 核心优势：四条件审计配高斯与错配对照与10000次配对自助BCa及预锁定等效边界0.107实现可证伪代际分离。

- 核心优势：掩码面板分数分层与歌词标签改写池面板原始输出及审计干预代码已公开释放可位确定性复现。

- 主要短板：继承源基准标签噪声与音频侧记忆污染未控制且代际因果无法分离，歌词复答版本差异且问题分类未经人工校准。

- 主要短板：表1配对与边际口径及表3与表4基线定义不同需结合表注正文对齐，易误读但已声明不按算术错误计。

🔗 **开源资源**

- 论文所列链接：<https://github.com/bettershins/heard_or_read> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 70. [感知是音频推理的瓶颈：Audio\-ReaPer 的感知增强训练](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1272-f4d3e1370a/)

> 英文题目：*[Perception Is the Bottleneck for Large Audio Reasoning Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1272-f4d3e1370a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1272/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1272.pdf)

👥 **作者与机构**

- Ziyang Ma：X\-LANCE Lab, Shanghai Jiao Tong University；Nanyang Technological University；Shanghai Innovation Institute
- Ruiyang Xu：X\-LANCE Lab, Shanghai Jiao Tong University
- Wenming Tu：X\-LANCE Lab, Shanghai Jiao Tong University
- Zhenghao Xing：The Chinese University of Hong Kong
- Yuxuan Wang：Qwen Team, Alibaba Group
- Yunfei Chu：Qwen Team, Alibaba Group
- Jin Xu：Qwen Team, Alibaba Group
- Kai Yu：X\-LANCE Lab, Shanghai Jiao Tong University
- Junyang Lin：Qwen Team, Alibaba Group
- Eng Siong Chng：Nanyang Technological University
- Xie Chen：X\-LANCE Lab, Shanghai Jiao Tong University；Shanghai Innovation Institute

📌 **核心摘要**

**问题与瓶颈：** 音频推理任务以混合语音、音乐与环境声的音频片段加单项选择题为输入，以选项答案与思维链为输出，要求模型先准确感知声学细节再做多步演绎。现有主流路线沿用文本域 R1 范式，用问答型思维链数据做冷启动监督微调，再用可验证奖励强化学习直接优化答案正确率，隐含假设推理能力会随思维长度自发涌现。论文在 MMAR 基准上对 Qwen2.5-Omni 的复现显示相反现象，强制思考使平均准确率从直接回答的 56.70% 下降至 47.40%，推理反而放大感知缺口形成幻觉。同一模型的失败模式统计进一步指出感知错误占 58.0%，推理错误占 36.7%，指令遵循错误占 3.2%，重复错误占 2.1%，说明瓶颈不在逻辑演绎而在听觉证据缺失。

**核心思路与方法架构：** 与标准问答思维链加原始 GRPO 的强基线相比，Audio-ReaPer 保留 Qwen2.5-Omni-7B 全参数微调主干，增量在于把后训练重构为感知优先的三段约束，分别改造冷启动数据、强化学习数据与奖励函数。单条样本处理时，智能体以 Query-Observation 多轮探查替代单遍描述，最多交互 10 轮并在信息收敛时提前停止，将多轮证据合成为包含音色、时序关系与背景事件的稠密描述，再由大语言模型从轨迹中合成需综合多线索的多选题。跨模态一致性过滤同时运行音频工具链与视频工具链生成描述，仅保留语义一致的高置信样本，使 AVQA 原始 57,015 个视频过滤为 17,923 个样本，原文未披露采样率与特征帧率故不展开张量维度。强化学习采样思维链被冻结的评估器切分为感知单元与推理单元，统计感知词元占比 \( \rho \)，原文以公式定义 \( \rho \) 为感知词元数除以思维链总长度。仅当 \( \rho \) 落在区间 [0.2, 0.6] 内时给予感知密度奖励 1，否则为 0，并以权重 \( \lambda \) 为 1 与正确率及格式奖励相加，从而同时惩罚脱离音频的空谈与只罗列细节的冗述。推理时模型以端到端方式直接输出思维链与答案，不调用外部工具。

**关键实验与核心代价：** 在 MMAU Test-mini 的 1,000 道单选题上，Audio-ReaPer 平均准确率 76.4% 高于骨干 Qwen2.5-Omni 的 71.5% 与同源标准范式基线 R1-AQA 的 65.6%，但低于同表专有 Qwen3-Omni Flash Instruct 的 77.6%，表明开源端到端范围内领先而非全表绝对最高。在 MMAU-Pro 对齐 MMAR 分类体系的 3,548 个样本子集上，模型平均准确率 60.7% 高于 GPT-4o Audio 的 58.3% 与 Gemini 2.0 Flash 的 57.3%，但低于 Gemini 2.5 Flash 的 62.7%。在强调多步演绎的 MMAR 的 1,000 个专家标注样本上，模型平均准确率 68.5% 高于骨干的 56.7% 与此前开源推理模型 Audio-Flamingo 3 Thinking 的 60.1%，高于 GPT-4o Audio 的 63.5%，且高于 Qwen3-Omni Flash Thinking 的 68.1%，但低于专有指令模型 Qwen3-Omni Flash Instruct 的 69.8% 与智能体 SAR-LM 的 69.3%。关键消融显示去掉感知聚焦强化学习数据后 MMAR 从 68.5% 变为 62.6%，去掉感知增强监督微调后变为 65.2%，去掉密度奖励后变为 67.0%，证实多线索问题构造贡献最大而密度约束负责收尾增益。代价方面论文披露感知增强监督微调在 8 × A100 80GB 上训练 8 小时，感知聚焦强化学习训练 22 小时，采样温度为 1 且 Top-p 为 0.9，未披露推理时延、吞吐或实时因子，评测均为选择题准确率，未涉及人工主观 MOS 与 UTMOS 等神经代理指标的听感对比。

**适用边界与深读导览：** 上述结论成立前提是经音画一致性过滤的可验证音频、单选题准确率与冻结 GPT-4o 评估器定义的密度区间，未覆盖开放式生成、空间音频、长时流式部署或强噪声不可接地场景。需深究目标函数与优势归一化细节可看方法概述和架构中的公式阐释，需核对细分模态与混合模态差异可看实验结果中的对照表与区间搜索分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MMAU、MMAU-Pro与MMAR三套公开基准上均超越骨干并附直接三组件消融支撑。

- 核心优势：提出感知密度比形式化定义与区间门控奖励并经网格搜索确定最优区间为0.2至0.6。

- 核心优势：以同源R1-AQA强基线与开源推理前优对比验证感知优先范式的显著增益。

- 主要短板：未提供代码权重数据集链接，仅承诺未来开源，产物当前不可验证。

- 主要短板：训练稳定性仅以平滑曲线展示趋势而无逐步数值与显著性检验支撑。

- 主要短板：式2任务奖励权重与密度区间界复用α与β符号但含义不同，构成关键符号混乱。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 71. [监听隐状态实现语音大模型的自校正混合搜索](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1400-9cee8ad000/)

> 英文题目：*[Listen to the Latents: Self\-Correcting Speech Recognition in Large Audio Language Models Through Hidden\-State Interactions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1400-9cee8ad000/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[测试时计算扩展](/audio-research-portal/papers/?concept=method.test-time-scaling)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.2/10 | 技术严谨 7.4/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1400/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1400.pdf)

👥 **作者与机构**

- Chan\-Jan Hsu：Carnegie Mellon University
- Jaeyeon Kim：Carnegie Mellon University
- Chao\-Han Huck Yang：NVIDIA
- Shinji Watanabe：Carnegie Mellon University
- Hung\-yi Lee：National Taiwan University
- Carlos Busso：Carnegie Mellon University

📌 **核心摘要**

**问题与瓶颈：** 语音识别 (ASR) 的输入是连续语音波形经编码器得到的声学表示与已解码文本前缀，输出是下一个词元转写。论文指出 Whisper-large-v3 约用 500 万小时语音训练，对应转写文本仅相当于数十亿词元规模，远小于现代大语言模型 (LLM) 的数万亿词元训练量，因而在命名实体和非常见词等强依赖语义上下文的位置容易出错。现有路线或在外部做重排序与迟融合，或依赖暖启动把 LLM 知识搬入 ASR-LLM，前者只纠正弱 ASR 输出而未提升底层识别能力，后者迁移后是否还有残留可用语义知识并不清楚，盲目全局融合还易因缺少音频证据而引入幻觉。

**核心思路与方法架构：** 与最接近的全局重排序和迟融合相比，增量在于保留暖启动 ASR-LLM 不变，复用其自身冻结基座 LLM 做推理期定向纠正，并用跨模态隐状态交互特征决定何处扩束。沿单条样本看，同一文本前缀与音频编码器输出 A 共同送入 ASR-LLM 得到分层隐状态 HASR-LLM，仅同一文本前缀送入基座 LLM 得到 HLLM，逐层计算对应层向量的余弦相似度与范数比得到 AngleFeat 与 MagFeat，再在中间层取前 3 均值压缩为每个词元 2 个标量。命名实体延续词元集中落在高相似与高范数比的右上区域，方法用 YODAS 上拟合的命名实体与非命名实体高斯密度比与阈值 τ 选出目标词并扩展到整词，解码以贪心为主，仅在目标词起点将有效波束从 1 切到 B = 5 并按 \((1-\alpha)\log p_{\text{ASR-LLM}}+\alpha\log p_{\text{LLM}}\) 融合，其中 α = 0.2，直至多波束收敛到同一非目标词首再回退并恢复贪心。

**关键实验与核心代价：** 在 Open ASR Leaderboard 的 7 个子集与 Common Voice 上，以词错率 (WER，越低越好 ↓) 和命名实体错误率 (NE-ER，越低越好 ↓) 为指标对比贪心搜索、波束搜索与朴素 LLM 修正。面向解码的 Hybrid Search 平均选中 10% 的词元做扩束，摊销波束为 1.4，约为贪心解码 1.4 倍代价，恢复了波束相对贪心 WER 增益的 25%，恢复了 NE-ER 增益的 96.4%。面向纠错的 Hybrid Search 在 τ = 1/2 下相对于最强可比基线波束搜索将平均 NE-ER 从 18.29% 降低为 17.69%，明显低于波束搜索，平均 WER 从 6.36% 变为 6.35%，略低于波束搜索保持可比，TED-LIUM 与 SPGISpeech 的 NE-ER 相对改善分别为 12.7% 与 8.8%，McNemar 双侧精确检验对 NE-ER 的 p = 3.56×10-38，对 WER 的 p = 9.19×10-5。去掉 LLM 纠正后 NE-ER 增益回落到波束增益的 68.3%，只选多词元词而不看隐状态的 τ = 0 基线不能保持波束的 WER 稳健性。朴素重排序相对于同一波束搜索基线将平均 WER 从 6.36% 升高为 6.71%，高于基线，迟融合将平均 WER 从 6.36% 升高为 9.11%，明显高于基线，代价明显。本文只用 WER 与 NE-ER，未做人工主观听测，也未用 UTMOS 与 DNSMOS 等神经代理指标。特征提取每位置约需 10×3072×33 次浮点运算，约为 10 的 6 次方量级，远小于单次模型前向约 10 的 9 次方量级。

**适用边界与深读导览：** 结论成立依赖 LoRA 适配保留完整可运行基座 LLM、阈值在 YODAS 上标定、以及 B = 5 与 α = 0.2 的配置，端到端验证仅覆盖 Phi-4-Multimodal，Granite-4.0-1B-Speech 只验证分布偏移，闭源系统与歌唱等强失配域需重标定。论文附 Hugging Face Spaces 交互演示页可对照现象与基线差异。欲深究层分段依据与峰值聚合可查第 3 节与图 2，欲复现状态切换与回退逻辑可查第 4 节与附录算法 1，欲核对分集与显著性可查第 6 节与表 2 及图 4。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在8个公开语音集上对比贪心、波束、重排序与迟融合并保留退化行，McNemar检验显著且直接消融充分。

- 核心优势：配对跨模态隐状态的余弦相似度与范数比特征加中间层前3均值聚合，配合回退式混合搜索以1.4倍代价恢复96.4%波束NE-ER增益。

- 主要短板：端到端Hybrid Search仅在Phi-4-Multimodal验证，Granite仅验证分布偏移，闭源与歌唱等失配域需重标定。

- 主要短板：复杂度仅给每位置约1e6量级FLOPs估算而无实测RTF、延迟与硬件规格，无法核对部署代价。

- 主要短板：NE-ER依赖BERT标注器噪声且标定用教师强制与自回归推理存在分布差异，影响选区与指标纯净度。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/spaces/Splend1dchan/Listen-To-The-Latent> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 72. [音频推理过程错误的识别基准](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1686-1ee9803ac6/)

> 英文题目：*[AudioProcessBench: Benchmark for Identifying Process Errors in Audio\-Grounded Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1686-1ee9803ac6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1686/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1686.pdf)

👥 **作者与机构**

- Xiangyu Zhao：Monash University
- Junyu Yan：Monash University
- Yaling Shen：Monash University
- Stephanie Fong：Monash University
- Zimu Wang：University of Liverpool
- Yiwen Jiang：Monash University
- Qingyang Xu：Monash University
- Jiahe Liu：Monash University
- Dominic Dwyer：Monash University；Orygen；University of Melbourne
- Zongyuan Ge：Monash University

📌 **核心摘要**

**问题与瓶颈：** 输入为单段音频附带选择题提问与多步文本推理链，输出为对每一步是否正确的二值判断，目标是检验中间推理是否忠实于声学证据。现有音频推理基准如 MMAU 与 MMAR 多只评测最终答案正确率，无法定位中间步骤的感知与推理失误。音频链特有失效包括幻听声事件、误识语音语义、时序与声学属性误判、证据与选项绑定错误，以及基于正确观察的无效推断，而文本与视觉的过程奖励模型基准未覆盖这些类型。由于音频观察、语义解释与逻辑推断常交织且步骤边界模糊，早期接地错误易向后传播，仅看最终答案会掩盖系统性盲区。

**核心思路与方法架构：** 与最接近的最终答案评测基线的实质差异在于保留自然错误分布的同时提供 23,497 步的二值正确性与 6 类音频特异错误标注，并以 3 种互补范式评测价值评估模型。数据源为 MMAR、MMSU 与 MMAU-Pro 3 个较难的公开音频推理基准，调用 6 个音频与全模态生成器产生多样风格轨迹，平均每条轨迹约 6.07 步，中位数为 5 步。原始文本先经 DeepSeek V3.2 切分为离散步骤，再经 Gemini 3.1 Pro 与 Qwen3.5 Omni Plus 两个异构模型独立标注每步正确性、错误类型与简短解释。标注按一致性分为通过、低分歧与高分歧三组，分别做抽查核验与双人独立标注加第三人裁决，低质轨迹直接丢弃，最终保留 3,872 条轨迹。评测时价值评估模型在离线条件下同时听到完整音频并读到问题、预切分步骤与求解器最终答案，对每步输出 -1 至 +1 的连续分数，仅以提示方式复用而不再训练。错误判定遵循局部有效与传播继承规则，即仅当错误主张被后续步骤依赖或进入最终答案时才判错，后续沿用根因类型而非一律归为推理错误。

**关键实验与核心代价：** 在 AUDIOPROCESSBENCH 的 Overall 评分上，随机基线为 37.2，Gemini-3-Flash 为 67.9，在 11 个价值评估模型中取值最高，开源中最强的 Step-Audio-R1 为 63.2，Qwen3-Omni-30B-A3B 为 62.7，而 Qwen2-Audio-7B 为 34.5，低于随机基线。链级聚合以轨迹分数之和选答案，Gemini-3-Flash 的 Best-of-N 为 59.4，多数投票为 61.5，均高于随机基线的 47.5 与 40.6，而多数开源模型的聚合增益较小，说明步骤检错能力未按比例转化为答案选择收益。少样本与零样本比较中，Gemma-4-E4B 少样本为 50.5，零样本为 38.1，高于零样本设置，Qwen2-Audio-7B 少样本为 34.5，零样本为 43.5，低于零样本设置，表明示例仅在模型容量足够时起校准作用。自评偏差分析显示仅 Phi-4-Multimodal 与 Gemma-3n-E4B 在自身轨迹上表现更好，其余较强推理模型均在自身轨迹上更差，呈现自我盲区。在 300 题新采样轨迹上的下游验证中，固定生成器为 Qwen2.5-Omni-7B，采样预算 N 为 8，pass@1 准确率为 48.8%，多数投票为 53.2%，Step-Audio-R1 引导为 55.0%，Gemini-3-Flash 引导为 64.3%，分别提升 4.4、6.2 与 15.5 个百分点，但该结论仅限单一生成器与小样本设置。主要代价是时序与推理等稀有错误样本较少导致指标方差较高，原文未提供训练与部署延迟的实测数据，属免训练基准评测。

**适用边界与深读导览：** 结论成立前提为多选单音频单轮问答，6 个生成器最终答案准确率为 46.64%，首错集中于第 2 步与第 3 步附近，未覆盖开放生成、多轮对话、多音频与交互部署场景。显式推理链未必反映模型潜在决策，步骤切分与错误类型边界仍有歧义，稀有类别样本少，论文以自然分布保留代表性而未做均衡。需深究 6 类错误定义与传播规则可查阅附录 A，步骤切分提示见附录 C，标注提示见附录 E，价值评估模型提示与示例见附录 G，平衡准确率与 AUROC 补充见附录 H，零样本全量结果见附录 I，下游 Best-of-N 设置见附录 J。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双异构闭源模型独立标注加三级人工复核与传播继承规则，标注协议严密且有敏感性验证支撑。

- 核心优势：保留随机基线与低于随机的退化行，覆盖多价值评估模型的类型条件检测与链级聚合对照。

- 核心优势：首次提供3872条轨迹23497步的音频步骤级正确性与6类特异错误标注的公开验证基准。

- 主要短板：规则与大模型过滤阈值未说明且未披露抽查条数与步骤位置一致率数值，复现细节存在缺口。

- 主要短板：下游验证仅限固定单生成器300题小样本且承认稀有错误类型样本少方差高，外推受限。

🔗 **开源资源**

- 代码相关资源：<https://github.com/hsiangyuzhao/AudioProcessBench> — 暂时无法访问

- 数据相关资源：<https://github.com/hsiangyuzhao/AudioProcessBench> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 73. [单语专用模型群能否超越多语大模型](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2335-1a569730e5/)

> 英文题目：*[BuzzASR: A Swarm of 100\+ Monolingual Speech Recognition Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2335-1a569730e5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究产物**：[模型权重](/audio-research-portal/papers/?concept=artifact.model-weights)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 6.0/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 7.4/10 | 开源 6.0/10 | 可复现 6.6/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2335/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2335.pdf)

👥 **作者与机构**

- Shivam Singh：UC San Diego
- Aditya Yadavalli：UC San Diego
- Catherine Arnett：EleutherAI
- Alex Warstadt：UC San Diego

📌 **核心摘要**

**问题与瓶颈：** 自动语音识别（automatic speech recognition, ASR）需将语音映射为文字，主流端到端基于 Transformer 的多语模型 Whisper-large-v3 覆盖多语但训练数据不均衡。原文指出其分词器在不均衡多语数据上训练，对非拉丁文字切分过碎、序列过长，导致性能与推理延迟受损。对 Whisper 表现最差的语言，零样本 CER 居高不下，有限的语音文本对不足以学习目标语言词典与语法，而纯文本相对更易获得。

**核心思路与方法架构：** 本文为 102 种语言各训练独立单语模型，分简单微调与完整微调两条路线。简单微调仅在语音文本对上全量更新编码器与解码器。完整微调分三段，先为每语重训与原词表等大的 51865 词字节级字节对编码（byte-level byte-pair encoding, BPE）并用原嵌入均值热启动，再以语音文本与纯文本按约 1 比 1 混合做多任务微调，其中文本批次向编码器送随机嵌入并冻结编码器、只更新解码器，最后再做纯语音文本微调。推理为离线贪婪解码，不融合外部语言模型。

**关键实验与核心代价：** 在组合测试集上以归一化 CER ↓ 为主、WER ↓ 为辅评测，Qwen3-ASR 与 Cohere Transcribe 为原始分数。最佳单语策略在 77 种语言上低于 Whisper 零样本，中位 CER 从 15.5 % 变为 7.6 %。在 Whisper 最差的 51 种语言上中位降低为 3.45 倍，10 种语言超过 6 倍，以阿姆哈拉语、马耳他语和索拉尼库尔德语为首。相对外部基线，最佳模型在 42 种语言上超过参数更大的 Omnilingual 7B，在 60 种语言上超过规模相近的 Omnilingual 1B。分词压缩从中位 2.38 个字符每词元提升至 5.04 个字符每词元，中位增益为 2.18 倍，非拉丁文字为 3.80 倍、拉丁文字为 1.93 倍，原文报告平均增益为 3.3 倍、最高达 21.7 倍。代价是每语每策略训练 A / B / C 三档并按 FLEURS 验证选优，简单微调用 2 个随机种子、完整微调用 3 个随机种子，总运行量超千次，且需按语言部署独立模型。

**适用边界与深读导览：** 结论仅在已知语言、FLEURS 与 Common Voice 域内、每语语音上限约 100 小时与纯文本每语 50 万行条件下成立，25 种无 Common Voice 语言仅用 FLEURS，大测试集 36 种语言截断至 2000 条，未覆盖方言、语码转换与流式场景。解码延迟中位加速约 1.6 倍但按文字体系差异显著，日文等因生成失败基本无加速。需深究热启动初始化、多任务混合比例与双语退化机制，可查阅下文方法概述和架构与实验结果中的消融与延迟分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：最佳单语策略在77种语言上低于Whisper零样本，中位CER从15.5%降至7.6%，并在27种语言上取得开源最优。

- 核心优势：单语分词器中位压缩从2.38提升至5.04字符每词元，非拉丁文字增益3.80倍并转化为实测延迟加速。

- 核心优势：具备分词器热启动对照、50%文本混合比优选与无分词替换多任务对照等直接组件消融证据。

- 主要短板：评测复用训练域测试集且纯FLEURS训练域外轻微变差，2.84倍均值增益不能全部归因于语言专用。

- 主要短板：19种Whisper不支持语言用近似语言标识作零样本对照可能低估基线，且芬兰语与马拉地语等出现明显退化。

🔗 **开源资源**

- 代码相关资源：<https://lemn-lab.github.io/buzz-asr> → <https://lemn-lab.github.io/buzz-asr/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 74. [冻结感知模型与翻译专用模型的门控融合如何支持多模态多语言翻译](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-320-edf5799723/)

> 英文题目：*[OmniFusion: Simultaneous Multilingual and Multimodal Translations via Modular Fusion](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-320-edf5799723/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 5.4/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 8.3/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.320/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.320.pdf)

👥 **作者与机构**

- Sai Koneru：Karlsruhe Institute of Technology；AppTek, Aachen, Germany
- Matthias Huck：SAP SE, Dietmar\-Hopp\-Allee 16, 69190 Walldorf, Germany
- Jan Niehues：Karlsruhe Institute of Technology

📌 **核心摘要**

**问题与瓶颈：** 论文处理多语言多模态翻译，输入为源语言语音、讲座幻灯片图像或源语言文本，输出为目标语言文本。主流级联先做自动语音识别再做机器翻译，需等待识别前缀稳定才能翻译，带来附加延迟，且翻译模型只能看到转写文本，无法直接利用视觉上下文。预训练多模态基础模型虽能感知音频与图像，但多语言生成质量通常弱于翻译专用大语言模型。现有工作多将语音翻译、语音图像翻译与文本图像翻译割裂处理，未能充分利用多模态基础模型内部跨模态表示。

**核心思路与方法架构：** 与最接近的同组件级联相比，实质增量是冻结 Qwen2.5-Omni-7B 作为多模态表示源，经轻量门控融合模块接入可调的 Seed-X-PPO-7B 翻译模型，其余预训练能力予以保留。相邻层余弦相似度诊断显示首层与末层处表示剧变，据此只取首层、中间层与末层三层表示。对每个多模态 token 将三层向量拼接为 ct，经无偏置线性层与 Softmax 得到三维权重，经加权求和得 rt，再经三层 GELU 多层感知机映射至翻译模型维度并前置于源词嵌入之前。训练冻结多模态模型，仅对翻译模型做 LoRA 微调，并以语音翻译、语音图像翻译与文本图像翻译多任务配合随机 OCR 与自动语音识别自级联对齐，推理沿用离线端到端模型加 Local Agreement 增量解码。

**关键实验与核心代价：** 主评测在 MCIF 测试集上以 XCOMET-XL ↑ 为质量指标、平均延迟（Average Lagging，AL）↓ 为延迟指标，对比同组件微调级联。在 [1, 1.5, 2, 2.5, 3] 秒分块与 Local Agreement 解码下，端到端模型以更低延迟达到可比质量，有图输入时质量进一步稳定，对 en→de 外部基线 SeamlessM4T Large-v2 与 StreamUni-Phi4 取得更高 XCOMET-XL 分数。离线平均三个方向时，最强级联为 86.59 分与总错误 2024.3，门控融合自级联为 86.57 分与总错误 2005.3，严重错误更少。层消融显示三层门控在 FLEURS 上 en→de 取得 64.0 的 ChrF ↑ 与 87.12 的 Comet-22 ↑，高于全层门控的 62.3 与 85.37。训练消融中全任务自级联推理在 en→de 达 90.05 的 XCOMET-XL，高于去 OCR 的 87.12。CoMMuTE 上与 ZeroMMT 和 TowerVision 接近，但中层融合略优于门控融合。代价是未做流式训练与缓存复用，计算感知延迟高于原生流式模型。

**适用边界与深读导览：** 结论依赖英语源语音训练与固定任务提示，不具备通用指令跟随能力，非英语源多为零样本，视觉消歧仅经小规模人工抽查。图像在级联中增益微弱，在融合模型中更直接，但最优融合随模态角色变化，无统一最优。欲深究门控公式与权重含义可看下文方法概述和架构，欲核对分语言离线误差与门控强制单层失效模式可看下文实验结果与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三层门控在FLEURS多方向全面优于全层与注意力融合，零样本非英语源仍保持迁移优势。

- 核心优势：MCIF离线门控融合自级联以86.57紧随级联86.59且总错误从2024.3降至2005.3，严重错误最低。

- 核心优势：CoMMuTE上超越单模态基线并接近ZeroMMT与TowerVision，且附带显著性检验支撑。

- 主要短板：50句双图子集称共150例存在字面算术出入，原文未作解释说明。

- 主要短板：CoMMuTE人工消歧仅50句抽查且外部同声基线仅en→de可比，泛化验证规模受限。

- 主要短板：未做流式训练与缓存复用，计算感知延迟高于原生流式模型，实时部署优势受限。

🔗 **开源资源**

- 代码相关资源：<https://github.com/saikoneru/OmniFusion> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 75. [只用英语成人数据教会听觉大模型用好少量示例](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-388-340c44bee1/)

> 英文题目：*[FSA\-GRPO: Teaching Auditory LLMs to Use Few\-Shot Demonstrations](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-388-340c44bee1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 5.6/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.388/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.388.pdf)

👥 **作者与机构**

- Haolong Zheng：University of Illinois Urbana\-Champaign, Urbana, IL, USA
- Siyin Wang：Tsinghua University, Beijing, China
- Xulin Fan：University of Illinois Urbana\-Champaign, Urbana, IL, USA
- Zengrui Jin：Tsinghua University, Beijing, China
- Mark A\. Hasegawa\-Johnson：University of Illinois Urbana\-Champaign, Urbana, IL, USA

📌 **核心摘要**

**问题与瓶颈：** 任务输入为查询语音加少量已标注域内演示，输出为查询转写或翻译及音频理解答案，低资源儿童语音因声学与语言模式偏离成人而使成人模型直接应用困难。现有听觉大语言模型 (Auditory LLMs) 主要靠大规模高资源数据训练，少样本上下文学习 (In-Context Learning, ICL) 只在推理时更换演示，未在训练中显式学习演示条件格式，直觉上限制了适应上限。若用少样本格式做监督微调，则可能损伤零样本直接推理，或只记住格式结构而未学会用演示指导查询预测。

**核心思路与方法架构：** 与最接近的同数据监督微调基线相比，增量在于保留演示条件提示格式，把训练目标换为组相对策略优化 (Group Relative Policy Optimization, GRPO) 加演示感知辅助奖励，并只更新语言骨干的低秩适配器。对单条查询样本，方法从 Common Voice 训练池用文本嵌入检索 3 个语音文本演示，与查询音频组成提示，模型采样 8 个候选转写，分别计算基于词错率的准确奖励与基于演示标签语义相似的对齐奖励并加权合并，再做组内归一化优势后更新策略。音频编码器保持冻结，语言线性层插入秩 8 的适配器，英语 2k 查询预算训练出的行为可迁移到未见儿童语音、多语言与翻译理解任务。

**关键实验与核心代价：** 在 RSR 儿童语音识别上，论文摘要报告无域内训练条件下相对降低 53.9% 词错率 (WER，越低越好 ↓)，正文儿童语音评测实际用有界词错率，且三样本推理在儿童语音、多语言识别与翻译理解上几乎全面领先同类基线。在 1k 预算数据选择消融中，RSR 三样本有界词错率从基线 27.83 变为 20.56，低于随机子集 22.14 与好上下文好表现子集 23.59。在 OpenASR 多语言子集 mcv_en 三样本有界词错率中，FSA-GRPO 为 5.84，低于原始模型 9.36、MetaSICL 8.13 与同数据直接监督微调 9.45。代价是每提示采样 8 个响应，训练在 NVIDIA A100 40GB GPU 上进行，论文未披露推理时延与吞吐等部署成本，也未做人工主观听测，仅用自动指标评测。

**适用边界与深读导览：** 结论成立前提是固定 3 个检索演示、特定提示与文本规范化评分流程，单检查点结果对小差异不稳健，儿童语音结果不构成临床与教育安置等高风险部署依据。跨模型迁移到 Audio-Flamingo-Next 的增益较小且未做模型专属调参，应视为初步证据。欲深究奖励阈值与权重权衡及数据选择规则，可查阅下方方法概述和架构与实验结果对应小节及原表 1 与图 4。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：仅用2k英语成人数据训练后在儿童语音、多语言识别、翻译理解上几乎全面领先同类基线且多语言降幅显著可核对。

- 核心优势：在相同预算下完成数据选择诊断分组与奖励权重及截断双向扫描并保留随机基线与负结果对照。

- 核心优势：给出词错率准确奖励与组自适应百分位限幅语义对齐奖励及截断GRPO目标的完整可核对公式。

- 主要短板：全部主结果来自单次固定检查点与固定解码检索演示设置且未报告多种子均值标准差小差异不稳健。

- 主要短板：摘要以词错率口径报告53.9%相对降低而正文儿童语音评测实际采用有界词错率存在口径不一致。

- 主要短板：跨骨干迁移沿用同一超参未做模型专属调优且极低资源语言绝对误差仍高达74.16仅属初步证据。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 76. [帧选择声学门控何时改善构音障碍纠错](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-409-dbcd84b2d9/)

> 英文题目：*[Not All Acoustic Frames Contribute Equally: Frame\-Selective Acoustic Conditioning for Dysarthric ASR Correction](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-409-dbcd84b2d9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.409/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.409.pdf)

👥 **作者与机构**

- Gyutae Park：Department of Computer Science and Engineering, Sogang University, South Korea
- Ji\-Hwan Kim：Department of Computer Science and Engineering, Sogang University, South Korea

📌 **核心摘要**

**问题与瓶颈：** 输入是构音障碍朗读语音，输出是校正后文本转写，中间经过 Whisper 产生的 5 个候选假设与声学编码帧。现有生成式纠错多把声学特征按话语均匀注入语言模型，把所有帧视为等信息量。构音偏差在时间上分布不均，均匀注入会弱化真正偏离帧并过度修正可靠帧，在候选高度重复或声学证据不可用时还可能引入错误插入。

**核心思路与方法架构：** 与最接近的均匀声学交叉注意力基线相比，本文保留冻结 Whisper 至 Qwen3 纠错栈与瓶颈语言适配器，只把声学值向量改为按帧加权。单条话语沿 Whisper large-v2 编码帧序列计算对照参考帧偏离分数 FDS，再经对照帧均值与标准差标准化为 z-FDS，送入每层轻量门控多层感知机生成帧门向量，与声学值向量逐元素相乘后参与注意力读出，查询与键对齐不受 FDS 直接门控。门控输出再经学习尺度 tanh(α) 加权后加回层隐状态，α 初值为 1.0，对应约 0.76，额外参数低于可训练参数的 0.05%，只训练语言适配器、声学适配器与共享投影，骨干保持冻结。

**关键实验与核心代价：** 在 TORGO 个性化 10 种 Whisper 与 Qwen3-4B/8B 组合上以词错率 WER（越低越好 ↓）比较，VGate 在 6 种设置下低于 Plain，最大全量增益见于 medium+4B，从 20.46% 变为 15.62%，优于 Plain 4.84 个百分点，而 large-v2+8B 从 11.97% 变为 12.66%，差于 Plain 0.69 个百分点。按 Plain 残差头空间划分的高获益箱从 45.91% 变为 37.61%，优于 Plain 8.31 个百分点，paired bootstrap 区间为 [5.13, 11.62]。过度生成切片从 309.36% 变为 155.38%，几乎全部来自插入减少。开发集校准的 FDS-DIV 路由把 pooled WER 从 19.55% 变为 18.29%，优于 Plain，仅路由 20.72% 的话语。人工盲听 74 对差异样本中 VGate 得票率总体为 55.9%，在高头空间与高 FDS-DIV 子集中分别升至 64.2% 与 66.7%。代价方面门控斜率在 z 为 2.5 与 -2.5 处平均差 0.0124，A6000 上 FDS 全检索约 177.59 ms，VGate 比 Plain 增加 46.22 ms，路由增加 0.643 ms。

**适用边界与深读导览：** 结论成立前提是存在可恢复头空间且同时具备声学偏离与文本候选多样性，高 FDS 低 DIV 或高 DIV 低 FDS 均为低获益区，精确匹配与非参考保留输出也不应路由。语料限于 TORGO 与 COPAS 朗读句，个性化 80/10/10 划分内有效，TORGO 说话人 LOSO 全量聚合不再占优。欲深究扩散时间估计公式、值门结构、受控门与跨模型消融及路由标定，可查阅下方方法概述和架构与实验结果对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出对照参考帧偏离分数驱动的值门，以不足0.05%额外参数实现逐帧声学值重加权且保持查询键对齐稳定。

- 核心优势：在10种个性化设置上对比Plain与去FDS消融，并以残差头空间与FDS-DIV刻画高获益区且附bootstrap区间。

- 核心优势：给出A6000端到端延迟分解与开发集校准路由，使条件增益可落地并经COPAS与盲听佐证。

- 主要短板：全量聚合4/10设置未优于Plain且large-v2+4B下去FDS恒等缩放反而更优，通用性弱于条件性主张。

- 主要短板：盲听仅3位志愿者74对差异样本且只评转写忠实度，缺乏置信区间与临床效用评估。

🔗 **开源资源**

- 代码相关资源：<https://github.com/doraemon500/FSAC> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 77. [指令语音编辑的双语多属性基准与锚点评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1151-3489e3bc65/)

> 英文题目：*[SpeechEditBench: A Bilingual Multi\-Attribute Benchmark for Instruction\-Guided Speech Editing](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1151-3489e3bc65/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音编辑](/audio-research-portal/papers/?concept=task.speech-editing)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 5.8/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1151/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1151.pdf)

👥 **作者与机构**

- Hanlin Zhang：Department of Computer Science, City University of Hong Kong；City University of Hong Kong Shenzhen Research Institute
- Daxin Tan：AI Lab, Leibniz Research Center, Huawei
- Dehua Tao：AI Lab, Leibniz Research Center, Huawei
- Xiao Chen：AI Lab, Leibniz Research Center, Huawei
- Haochen Tan：AI Lab, Leibniz Research Center, Huawei
- Linqi Song：Department of Computer Science, City University of Hong Kong；City University of Hong Kong Shenzhen Research Institute

📌 **核心摘要**

**问题与瓶颈：** 指令引导语音编辑以源语音与自然语言指令为输入，说话人编辑时附加参考语音，要求只修改内容、音色、情感、风格、韵律、副语言或声学环境等目标属性，同时完整保留非目标语言内容。现有语音大模型在识别与合成上进展迅速，但编辑能力仍分散在多个专用系统中，缺乏统一评测。已有音频编辑基准任务划分与指标各异，刚性波形比对无法容纳一对多的合理编辑结果，且多数量化只看目标是否改对而忽视源内容是否被破坏，导致难以诊断瓶颈。

**核心思路与方法架构：** 与最接近的自由形式音频编辑基准相比，实质增量是将七类原子编辑与跨类组合编辑纳入同一双语任务体系，并以锚点评价替代波形比对，只要求目标锚点可验证而不要求唯一目标波形。沿一条样本追踪，采样语音与指令先解析出目标锚点与保留锚点，如目标转写片段、参考说话人嵌入、情感或风格标签、语速与基频方向、非言语事件类别或声学条件，再调用任务自适应判定器检验输出。内容保留门限为自动语音识别转写与期望转写之间的词错率（WER，词错误率，越低越好 ↓）或字错率（CER，字错误率，越低越好 ↓）不超过 0.10，目标判定包含余弦相似度不低于 0.50 的说话人匹配、多模态打分阈值、时长比与半音偏移阈值及去噪增益与混响时间容差，最终形成目标成功、保留成功与两者合取的联合成功三指标。基准共 4 700 个样本，含 4 300 个原子样本与 400 个组合样本，覆盖英语与中文，语义提议与指令生成借助 GPT-4o，风格与副语言标注借助 Gemini 2.5 Pro，全程无新模型训练，只有评测流程。

**关键实验与核心代价：** 在主基准上，闭源系统整体领先但各有所长，内容编辑联合成功率从开源 Ming-UniAudio 的 76.46% 提升至 GPT-Realtime 的 96.67%，风格编辑从 Step-Audio-EditX 的 49.67% 提升至 GPT-Realtime 的 68.67%，情感编辑以 Gemini-Live 的 27.79% 为语音大模型中最高，韵律编辑以 Gemini-Live 的 65.17% 高于 Qwen3-Omni 的 38.17%，声学编辑以 Qwen3-Omni 的 37.80% 略高于 Gemini-Live 的 36.69%。目标与保留差距构成主要代价，副语言编辑中 Step-Audio-EditX 目标成功率为 61.75% 而联合成功率仅为 31.25%，GPT-Realtime 目标成功率为 81.50% 而联合成功率仅为 47.00%，Mimo-Audio-Instruction 在情感上目标成功率为 77.50% 而联合成功率仅为 0.50%。组合编辑更难，双组件组合中 Gemini-Live 组件成功率为 50.25% 而联合成功率仅为 21.50%，GPT-Realtime 联合成功率为 20.00%，三组件组合中除 Mimo-Audio-Base 联合成功率为 5.00% 外其余均为 0.00%。在 240 个输出的人工验证中，自动联合判定与多数人一致率为 68.8%，单元级 Pearson 相关系数为 0.685 且 Spearman 相关系数为 0.699，支持系统级比较但未覆盖自然度主观平均意见分，神经代理指标仅报告 UTMOS（自动平均意见分预测，越高越好 ↑）作诊断而缺人工听测。

**适用边界与深读导览：** 结论在英语与中文朗读语音及自动指标体系下成立，未覆盖低资源语言、代码转换、方言转换、声音风格插值与多轮修正，保留门限只检验语言内容而不检验音色、韵律或副语言等非目标特征，人工验证仅覆盖情感、风格与副语言三类判官且依赖专有应用程序接口版本。说话人编辑对语音大模型标为未测，组合相容子集剔除含说话人组件样本。欲复核阈值、判官提示词与失败类型分解，可查阅长文方法概述中的锚点语义与判定器部分，以及实验结果中的主表、组合表与附录失败分类。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：七类原子与320双组件80三组件组合纳入同一中英体系并设目标保留联合三指标锚点评价。

- 核心优势：多开源闭源大模型与专用参考系统评测保留三组件近全败负结果并量化目标保留鸿沟与语言偏差。

- 核心优势：4700样本源自公开中英朗读情感语料并以合成噪声脉冲控制声学条件来源可核对。

- 主要短板：保留门限只测期望语言内容不验音色韵律副语言，且ASR误差阈值易混淆识别错误与内容破坏。

- 主要短板：说话人对大模型未测致组合相容子集剔除相关样本，人工验证仅覆盖三类判官且依赖专有接口判官。

- 主要短板：评测代码与4700样本虽称随文公开但未发现可验证官方HTTPS精确链接影响直接获取。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 78. [可听锚点与语音对齐如何支撑病理语音重建](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1287-11150ee19b/)

> 英文题目：*[AP\-GRPO: Anchor\-Gated Phonetic Alignment with Policy Optimization for Pathological Speech Reconstruction](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1287-11150ee19b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.4/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1287/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1287.pdf)

👥 **作者与机构**

- Pengfei Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Hoang H Nguyen：机构信息未能从会议 PDF 纯文本可靠映射
- Yutong Song：机构信息未能从会议 PDF 纯文本可靠映射
- Wenjun Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Tahmid Imtiaz Imu：机构信息未能从会议 PDF 纯文本可靠映射
- Henry Peng Zou：机构信息未能从会议 PDF 纯文本可靠映射
- Jiang Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Honghui Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Amir M\. Rahmani：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 病理语音重建以连续失真语音录音为输入，以患者意图文本为输出，录音并非均匀退化，少数清晰词或短语作为可听锚点保留，而锚点之间的大段语音集中了缺失与误识。根本失效在于监督微调对所有位置施加同等下一词预测损失，句子级语义奖励强化学习则奖励发音无支撑的流畅意译，均未利用锚点结构与锚点间语音的音素证据。在重度构音障碍下这种失配导致幻觉插入，使输出不可用。

**核心思路与方法架构：** AP-GRPO 的直觉是以可靠锚点为约束，以锚点间语音的音素兼容性为判别信号，仅在强化学习阶段对齐语音语言模型。处理一条录音时，冻结的 Whisper large-v3 以置信度阈值 0.85 抽取可靠词并经 WhisperX 精修时间戳得到有序锚点集，策略采样一组候选文本后按单调匹配切出锚点间文本段与对应语音段。每个语音段经冻结音素模型转为音素后验概率并经发音混淆平滑，每个文本段经按疾病训练的 TTDS 扩展为病理风格音素路径，两者在代价矩阵上以 Soft-DTW 求单调对齐分并与对数门控的锚点覆盖相加形成组内归一化优势，以自适应对偶变量维持锚点覆盖。音频编码器冻结而注意力层以 LoRA 更新，在离线整句条件下直接约束失真集中的锚点间区域。

**关键实验与核心代价：** 在 TORGO 肌萎缩侧索硬化、UASpeech 脑性瘫痪、ADReSSo 痴呆与 SJTU-PD 帕金森 4 个数据集上，以 WER (词错误率，越低越好 ↓)、CER (字错误率，越低越好 ↓)、BLEU-4 (4 元组重叠，越高越好 ↑) 与 Content-F1 (内容词 F1，越高越好 ↑) 评估，AP-GRPO 在每个数据集至少一个骨干上取得最低 WER 与 CER。在 TORGO 上 Qwen2.5-Omni 骨干 WER 从 0.7495 降至 0.2885，CER 从 0.7566 降至 0.1764，BLEU-4 从 0.3599 升至 0.4573，Content-F1 从 0.5725 升至 0.6597，Audio-Flamingo 3 骨干 WER 从 0.5699 降至 0.3577。在 UASpeech 上 Audio-Flamingo 3 骨干 WER 从 0.3755 降至 0.2862，而帕金森 Audio-Flamingo 3 骨干 WER 从 0.1615 升至 0.1682，CER 从 0.0717 升至 0.0783，为明确负结果。消融显示单用锚点门控 WER 为 0.7466，单用音素奖励为 0.6901，去除病理风格化后回升至 0.7404，去除混淆平滑后为 0.3725，固定约束为 0.4699 而自适应约束达 0.2885，内容词错误从每 100 词 77.9 降至 26.1。主导代价是仍需监督微调初始化、按疾病训练的 TTDS 与高质量音素后验，且方法只输出文本而不生成修复音频。

**适用边界与深读导览：** 结论在锚点可提取且置信度阈值为 0.85、中等长度语句保留足够锚点间跨度时成立，重度构音障碍获益最大而轻度构音障碍与以语义缺损为主的痴呆获益较小。当阈值升至 0.90 至 0.95 致锚点覆盖不足 5% 或降至 0.80 引入错误锚点时性能明显退化，重度条件更敏感，且强化学习阶段虽无需参考转写仍依赖配对数据训练的监督微调与 TTDS，未覆盖无锚点长句、跨疾病泛化与实时流式部署。欲深究代价矩阵构造与 Soft-DTW 对齐、对偶变量更新与收敛证明及严重度分层与阈值敏感性，可查阅下文方法概述与架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TORGO上Qwen2.5-Omni的WER从0.7495降至0.2885且四个疾病集至少一个骨干取得最低WER与CER。

- 核心优势：八对照直接消融显示单分支失效而完整自适应组合达0.2885并将内容词错误从77.9降至26.1。

- 核心优势：给出拉格朗日等价与收敛证明并以说话人级划分与TTDS隔离实现防泄漏控制。

- 主要短板：Parkinson Audio-Flamingo 3出现WER从0.1615升至0.1682的明确退化与两骨干四数据集均优表述存在字面出入。

- 主要短板：TORGO与UASpeech词级录音经人工静音拼接为伪语句，与自然连续语音韵律差异可能高估可分性。

- 主要短板：单调匹配相似度阈值ρ数值原文未说明且优化器预热调度与训练时长等关键复现细节缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 79. [MELD：用离散潜变量联合优化梅尔谱编码器与自回归语音模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1584-29ae498a63/)

> 英文题目：*[MELD: Mel\-Spectrogram\-Based Speech Language Modeling with Discrete Latent Variables](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1584-29ae498a63/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1584/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1584.pdf)

👥 **作者与机构**

- Sung\-Lin Yeh：University of Edinburgh
- Wei Zhou：Google DeepMind
- Gil Keren：Meta Superintelligence Labs
- Duc Le：Meta Superintelligence Labs
- Zhong Meng：Meta Superintelligence Labs
- Hao Tang：University of Edinburgh
- Jay Mahadeokar：Meta Superintelligence Labs
- Ozlem Kalinli：Meta Superintelligence Labs
- Alexandre Mourachko：Meta Superintelligence Labs

📌 **核心摘要**

**问题与瓶颈：** 现有语音语言模型多采用两阶段路线，先用神经音频编解码器或变分自编码器把波形压成离散表征，再在冻结表征上训练自回归模型。由于编码器不知下游目标，难以判断保留何种内容与丢弃何种细节，离散化常损失任务相关信息。本文对象为字节对编码文本序列与 80 维对数梅尔频谱图序列之间的双向映射，输入为转录文本加 3 秒提示语音，输出为延续频谱或转录文本。直接自回归预测梅尔帧多为确定性估计，缺乏可采样的分布控制，易陷入拉长静音或固定伪影并出现漏词，且需额外停止预测器或语音活动检测才能终止，单高斯采样空间一旦落入静音区便难以跳出。

**核心思路与方法架构：** 与最接近的 MELLE 基线相比，MELD 保留解码器 Transformer 与梅尔输入输出链路，将单高斯采样与特设目标替换为离散潜变量加连续重建的变分下界联合优化。以 62.5 Hz 信号为例，每秒 62.5 帧 80 维频谱经 3 层多层感知机编码器映射为 1024 维嵌入，同时经冻结的 8192 码本软向量量化得到潜变量样本。自回归网络在 4096 词表与潜变量组成的联合词表上预测下一潜变量或下一文本词元，重建网络将隐状态与码向量相加经线性加残差多层感知机与 3 层卷积后网细化输出梅尔帧。训练时潜变量采自量化分布并以均方误差加库尔贝克-莱布勒散度加慢变惩罚联合更新编码器与自回归模型，推理时潜变量采自预测分布并配合 top-p 0.9、top-k 60 与重复惩罚采样，无需停止预测器。语音到文本与文本到语音共用同一 Transformer 并以 `<TTS>`、`<STT>` 与 `<EOS>` 前缀加掩码切换。

**关键实验与核心代价：** 在 LibriSpeech test-clean 延续评测中，以 4 秒至 10 秒语音取前 3 秒为提示并重复生成 3 次取平均，内容保真度以词错率（WER，越低越好 ↓）经 Conformer-Transducer 与 Whisper-large 双通道计算，说话人相似度以说话人相似度（SIM，越高越好 ↑）经 WavLM 微调模型余弦计算，原文按提及顺序报告为 2.2 / 1.6 形式。MELD 在 62.5 Hz 下为 2.4 / 1.9 与 0.872，编解码基线 Codec-LM BPE 版为 5.3 / 4.8 与 0.864，真实语音为 2.2 / 1.6 与 0.925。同一 HiFi-GAN 下 MELD 的 WER 低于 Mel-LM 的 4.7 / 4.2 与 MELLE 复现的 4.8 / 4.2，SIM 高于二者的 0.825 与 0.826，移除慢变惩罚后为 6.0 / 3.7 与 0.862。将码向量置零后为 52.3 / 51.7 与 0.520 并生成超 200 分钟语音，移除重复惩罚后为 3.1 / 2.6 与 0.869，总时长为 137.4 分钟，删除错误为 300。语音识别在 LS960 训练后以束宽 5 解码，MELD 在 test-clean / test-other 为 4.2 / 10.0，编解码基线为 6.4 / 16.4，离散化梅尔基线 dMel 为 4.2 / 10.4，260M 增大版为 3.5 / 9.2。人工主观听测以 43 个样本覆盖 40 位说话人并组织 30 位众包听众，相似度平均意见分（SMOS，越高越好 ↑）中 MELD 为 3.89 ± 0.06，高于编解码基线的 3.72 ± 0.15，比较平均意见分（CMOS，越高越好 ↑，以 MELD 为 0 基准）中真实语音为 0.27 而编解码基线为 -0.31。代价方面，帧率减半至 31.3 Hz 时为 2.5 / 1.9 与 0.855，联合建模在文本到语音为 2.8 / 2.2 与 0.870，在语音识别为 4.9 / 12.1，dMel 联合版在语音识别为 7.5 / 15.3。

**适用边界与深读导览：** 结论成立于英文朗读语音 LS960、归一化梅尔加 HiFi-GAN 声码器、无语音活动检测预处理的零样本延续与束搜索识别设置，编解码器用 DAC 解码器而梅尔系用 HiFi-GAN 的声码器差异使跨系比较难以完全公平。未覆盖噪声、自发对话、多语、超长无界生成及问答翻译等任务，复现 MELLE 未达原文报告效果提示预处理与权重细节仍有不确定性。论文提及演示页但提取文本中未给出可核对链接，试听时可重点对照长静音与漏词是否减少。欲深究变分下界推导可查附录 A.1，量化与重建的数据流可查第 3 节图 3，MELLE 复现与主观评测协议可查附录 A.7 与 A.5。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MELD在LibriSpeech延续生成中WER降至2.4/1.9且SIM达0.872，显著优于同BPE编解码基线与梅尔基线。

- 核心优势：提出离散潜变量加连续重建的变分下界联合优化，使梅尔编码器与自回归模型同目标更新而非冻结。

- 核心优势：提供码向量置零、慢变惩罚、重复惩罚与SpecAugment等多组直接消融及双通道客观加人工听测验证。

- 主要短板：评估仅限英文朗读LS960延续与识别，缺噪声自发多语无界长生成验证且声码器跨系不完全公平。

- 主要短板：主观表5表头SMOS/CMOS顺序与数值排列颠倒，需按MELD为零基准还原，存在标签口径矛盾。

- 主要短板：帧级条件独立假设较强且坍缩解仅有经验观察无收敛保证，码本不敏感亦缺乏理论完备性支撑。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 80. [置信阈值如何加速扩散语音识别的并行解码](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1829-d68a13d9b7/)

> 英文题目：*[Decoding Strategies for Diffusion\-Based ASR: A Systematic Evaluation of Confidence\-Based Thresholding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1829-d68a13d9b7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.1/10 | 技术严谨 7.3/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1829/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1829.pdf)

👥 **作者与机构**

- Jeong Hun Yeo：KAIST, Daejeon, Republic of Korea
- Minsu Kim：Google DeepMind, Tokyo, Japan
- Hyeongseop Rha：KAIST, Daejeon, Republic of Korea
- Yong Man Ro：KAIST, Daejeon, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 自动语音识别将连续语音映射为文字转写，基于大语言模型的方案精度高，但自回归逐词生成需要反复前向通过大解码器，推理开销大。扩散语言模型提供并行替代路线，在固定掩码画布上迭代预测多个掩码位置并按置信度提交已解掩词元，兼顾语言预训练知识与双向上下文。现有扩散语音识别系统各用一种提交启发式，Whisper-LLaDA 用固定数量而 dLLM-ASR 用静态阈值，未在同一系统下比较，差异来源不明。插入与删除错误破坏跨轮对齐，使逐轮词错率无法直接测量，需要可靠性代理与吞吐量分析定位差距形成阶段。

**核心思路与方法架构：** 本文实质增量是在同一语音编码器与扩散解码器组合上系统比较三种提交规则，其余结构保持一致，以分离策略效应。单条样本沿掩码画布流动，冻结的 Whisper-medium.en 编码器提取语音表示，经卷积下采样与线性映射的轻量时域适配器送入 LLaDA-8B-Instruct 解码器，解码器经 LoRA 微调而编码器冻结。画布长度为 128，按块大小 B 顺序处理块内并行解掩，提交词元后不再更改，遇到序列结束符则剩余位置填结束符并跳过后续块。三种规则按每轮置信度决定提交集合，固定数量取最确信的 k 个，静态阈值提交全部超过 C 的词元并在无达标时保底提交最确信一个，动态阈值按排序置信度选取满足条件式的最大 k。分析沿解码轮次追踪累积负对数似然并以同模型自回归轨迹为参照，同时统计每轮新解掩数与提交时置信分布，解释早期提交与后期精修分工。

**关键实验与核心代价：** 在 LibriSpeech test-clean 上以词错率（WER，越低越好 ↓）与实时因子（RTF，越低越好 ↓）衡量权衡，块大小 4 与静态阈值 C = 0.95 取得 2.81% WER，接近自回归 LLaMA-3.1-8B 基线的 2.78% WER，同时原文报告 1.6 倍 RTF 加速，全并行块大小 128 下静态阈值取得 4.13% WER 并报告相对同一基线的 3.5 倍加速。自回归参照与块大小无关，AR LLaDA-8B 为 2.94% WER 与 0.276 RTF，AR LLaMA-3.1-8B 为 2.78% WER 与 0.160 RTF。跨域块大小 16 比较中，test-other 上静态阈值 6.34% WER 与 0.072 RTF、动态阈值 6.34% WER 与 0.079 RTF，均低于固定数量 k = 2 的 6.88% WER 与 0.134 RTF，TED-LIUM 3 与 AMI-IHM 保持相同排序。匹配 RTF 下静态阈值轨迹最贴近自回归参照并取得 3.07% WER，低于固定数量的 4.47% 与动态阈值的 3.52%。代价侧块大小 32 可比 WER 下静态阈值平均 6.1 轮完成，动态阈值 7.1 轮，固定数量 k = 1 需 32.0 轮，对应 RTF 分别为 0.045、0.054 与 0.298，阈值策略以后期少量低置信精修换取早期大量提交。

**适用边界与深读导览：** 结论成立于英语朗读语音训练的 LibriSpeech 960h 系统与所测块大小、阈值网格内，域偏移下置信集中度下降，AMI-IHM 在高阈值段降幅最大，在 0.99 处低于 GSM8K。未覆盖口音、低资源、多语与自发语音训练条件，域外结果反映未适配的迁移表现，评测均为客观词错率、耗时与前向次数，未涉及主观听测，显著性仅限两组静态与固定数量比较。欲深究训练目标与阈值公式含义可查方法概述，完整扫描数值、Whisper 同机对照与统计检验可查实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：阈值策略在多数据集与双解码器主干下WER与RTF均优于固定数量，静态阈值在相近精度下RTF低3%到16.7%。

- 核心优势：同一语音编码器与扩散解码器组合下控制变量比较三种提交规则，并给出置信度与累积不确定性完整公式。

- 核心优势：配对自助检验与话语级Spearman相关佐证阈值优势，并明确将显著性限定在两组比较内。

- 主要短板：除非另述均为单次运行，重复变异性未报告，训练随机性对权衡曲线影响无法评估。

- 主要短板：统计显著性仅限两组静态与固定数量比较，不支持推广到全部块大小与阈值网格。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 81. [智能体能否忠实读源：原始多模态检索评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1855-b3862aa1f5/)

> 英文题目：*[Can Your Agent Read the Source Faithfully? Benchmarking MLLM Agents on Source\-Grounded Multimodal Retrieval](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1855-b3862aa1f5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)；[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.1/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1855/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1855.pdf)

👥 **作者与机构**

- Wentao Gao：University of Texas at Arlington
- Shizhou Huang：East China Normal University
- Junling Zhuang：Georgia Institute of Technology
- Advitya Garg：University of Texas at Arlington
- Mohammad Hasibur Rahman：University of Texas at Arlington
- Mengliang Zhang：University of Texas at Arlington
- Qin Qin：Meta；Work done independently of the author’s role at Meta；University of Texas at Arlington
- Yu Yu：Hark；Work done independently of the author’s role at Meta；East China Normal University

📌 **核心摘要**

**问题与瓶颈：** 输入为自然语言查询与约束，输出为必须严格 grounded 于开放网络原始文件的简洁答案，中间要求定位正确的 PDF、视频或音频源并解析出页码、表格行、时间戳或音频片段。现有文档、视频与音频理解评测多直接提供源文件，检索增强评测多假设语料已预先分块建索引，通用智能体评测又允许用网页文本作答，因而无法检验完整的搜索、下载解析与细粒度定位链路。文中 Hamilton FY2025 预算实例显示智能体自称核验官方报告，实际仅引用高层网页而返回聚合基建金额，正确答案应为报告中独立的 Infrastructure 条目，根因是实体消歧、源路由与证据定位失效被次级摘要掩盖，加之参数记忆过时或幻觉未被抑制。

**核心思路与方法架构：** 与最接近的 GAIA 与 RAG 评测相比，增量是把评测对象改为统一的原始数据检索抽取管线并引入泄漏度量，保留开放网络与工具调用的真实约束。本文对文档用页索引与片段、视频与音频用起止秒数记录证据。RDQA 包含 1350 个问题，覆盖文档、视频与音频 3 种模态、20 个现实场景与 9 个能力族，L1 为单点抽取，L2 为多点操作，L3 为多步推理验证，标注记录文件 SHA-256 哈希、下载链接、金证据与多表述答案变体，并经第二标注者独立复答与复核者排查网页明文泄漏。评分采用归一化精确匹配与 Claude Sonnet 4.5 语义等价二值判断取最大，PLR 仅当轨迹证明下载了哈希或原始链接一致的文件并调用解析工具才记为真正检索，RDQA-Skill 则以范围收窄、定向工具调用与反思校验强制先看原始媒体再作答。

**关键实验与核心代价：** 在 RDQA 的 1350 题开放网络沙箱评测中，4 名人类平均准确率为 57.5%，显著高于参评智能体中调整准确率最高的 Hermes Agent + Gemini 3 Flash 的 24.0%，后者 PLR 为 29.0%。过程感知的 RDQA-Skill + GPT-5.2 在同一评测上调整准确率达到 41.1%，高于上述最强通用智能体的 24.0%，且 PLR 为 2.4%，低于参评智能体中次低的 OpenClaw + Kimi K2.5 的 20.1%，后者调整准确率为 21.4%。代价侧表现为泄漏极高时原始分数虚高，OpenClaw + Qwen3.6 Plus 的 PLR 高达 96.0% 而调整准确率仅为 0.5%，Hermes Agent + Claude Opus 4.6 的 PLR 为 89.0% 而调整准确率仅为 2.8%，闭书对照中 6 个基座准确率至多为 0.2%，证实题目难以仅靠参数记忆作答。单样本成本抽查显示 PDF 为 0.020 美元，音频为 0.031 美元，视频因 80 次逐帧 OCR 达到 0.527 美元，音频 AIE 与 AMO 在 RDQA-Skill 下分别达到 60.0% 与 42.5%，论文称其他通用配置在对应两列均未超 28%。

**适用边界与深读导览：** 结论成立前提是源链接可访问、轨迹完整记录搜索查询、访问链接、下载文件与工具输入输出，且 PLR 按 SHA-256 或金链接严格匹配，合法替代源也会被计为泄漏，因此调整准确率应理解为 grounded 能力的下界，不可访问条目将从计分中剔除。人类 57.5% 的中等上限与 L3 推理在人类亦仅约 42.8% 的表现说明任务具有内在难度而非标注噪声，深究 PLR 与调整准确率公式、9 族 3 级复杂度定义与两阶段评分提示可查阅下方方法与实验章节对照表 3、表 4 与附录分类表理解。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：1350题覆盖文档视频音频3模态20场景9能力族L1-L3分层，记录SHA-256与金证据并经第二标注者独立复答与网页明文泄漏排查。

- 核心优势：提出基于轨迹审计的PLR与调整准确率公式并以6基座闭书至多0.2%证伪参数记忆作答，泄漏控制严密。

- 核心优势：同一开放沙箱对比12系统6基座2脚手架并设人类57.5%上限，高泄漏负例96.0%对0.5%揭示原始分虚高，基线代表性强。

- 主要短板：每配置仅单次运行无方差估计，泄漏分解仅检验2个基座且成本每模态仅一样本，统计显著性与预算外推依据不足。

- 主要短板：未披露搜索解析抽帧转写底层模型参数阈值与硬件基座版本搜索接口及解码设置，关键复现配置缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Dextergao14/RDQA> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 82. [跨模态在线蒸馏如何把文本推理能力迁移到音频大语言模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1917-1136f2d591/)

> 英文题目：*[X3\-OPD: Distilling Reasoning into Large Audio\-Language Models via On\-Policy Alignment](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1917-1136f2d591/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1917/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1917.pdf)

👥 **作者与机构**

- Dongjie Fu：Zhejiang University；Tencent Hunyuan
- Di Cao：Tencent Hunyuan
- Zihan Zhang：Zhejiang University
- Wenxu Jia：Zhejiang University
- Yifu Chen：Zhejiang University
- Shengpeng Ji：Zhejiang University；Tencent Hunyuan
- Yu Zhang：Zhejiang University
- Xize Cheng：Zhejiang University
- Tao Jin：Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 该任务输入为连续声学信号 xa 与文本问题 q，xa 覆盖朗读语音、复杂环境声与多轮对话波形，输出为多步思维链与最终答案拼接的推理轨迹 y。现有大音频语言模型多在转写、描述与短问答等浅层对齐目标上训练，缺乏大规模音频思维链监督，难以在声学证据上做多步逻辑推演。离线蒸馏让学生在 xa 下模仿冻结文本教师在 xt 下生成的静态轨迹，一旦学生声学感知偏离教师文本前提，监督恰在最需纠偏的状态上失配，形成跨模态暴露偏差。既有在轨工作仅蒸馏文本逻辑语料，仍欠缺对非语言声事件与韵律迟疑等副语言线索的推理监督。

**核心思路与方法架构：** 与最接近的跨模态在轨基线 X-OPD 与 CORD 相比，实质增量是将单源文本逻辑监督扩展为逻辑、声事件与对话三层对称监督，并把静态模仿改为学生在自身声学条件下展开、教师在配对文本条件下逐词元打分的优势对齐。声学编码器与大语言模型主干联合可训练，语音分词器冻结，教师保持冻结。学生以 xa 与 q 为条件自回归采样 K = 4 条候选轨迹，教师以配对 xt、q 与特权答案 a* 为条件给出逐词元对数概率，优势为两者之差，策略梯度目标以重要性比加权最大化该期望优势。短离线暖启动先将学生置入教师推理风格，再进入在轨优化，使监督落在学生实际访问状态，并在感知漂移步骤实时纠偏。

**关键实验与核心代价：** 在 BIG Bench Audio 上，X3-OPD 得分为 93.6，高于同初始化基线 Qwen3-Omni-Thinking 的 87.9，原文报告为 +5.7 提升，并以 93.6 超过专有系统 GPT-4o-Audio，原文报告领先 5.1 分。同一文本还报告语义与声音事件增益，MMSU-Semantics 提升 1.9 分，MMAU-Sound 提升 2.6 分。在 MMAR 上，Sound 准确率从 64.2 变为 65.8，Speech 从 79.3 变为 80.6，Rubrics 从 58.0 变为 60.4，CRS 从 0.85 变为 0.86。离线 SFT 在音系、风格与音乐轴分别回退 3.5 分、2.8 分与 4.2 分，而本方法将纯感知轴跌幅控制在 2.6 分以内。域外 WorldSense 与 DailyOmni 上，SFT 与 GKD 较基线下降 5.3 至 6.6 分，本方法仅下降 1.2 分与 2.3 分。关键消融显示去除 Tier-1 后 MMSU-Sem 下降 3.1 分且 BBA 下降 4.5 分，去除 Tier-2 后 MMAU-Sound 下降 4.1 分。最显著代价是全量暖启动虽使 Sound 再升 0.8 分，却致 MMAU-Music 下降 4.2 分。原文未安排人工主观评价，中间推理质量仅依赖 Rubrics 与 CRS 代理指标。

**适用边界与深读导览：** 结论成立依赖对称样本中 xt 与 xa 内容一致、教师可访问正确答案锚定、合成语音经识别过滤且描述经人工抽检等前提，未覆盖复杂音乐推理与高度专业非语言声景，纯感知轴仍有小幅差距。训练与评测均为离线单轮问答，未验证流式或实时约束，也未给出文本域能力保持的量化表。欲深究目标推导与三层语料构造可查下方方法概述和架构，欲核对主基准、中间推理质量、域外保持与消融细节可查实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：构建27.8K/32K/12K三层对称语料并以K=4在轨展开与逐词元优势对齐实现跨模态纠偏，设计完整自洽。

- 核心优势：BBA从87.9提升至93.6达+5.7并超越GPT-4o-Audio，MMSU语义与MMAU-Sound分别提升且消融因果清晰。

- 核心优势：域外WorldSense与DailyOmni仅下降1.2分与2.3分，显著优于SFT与GKD的5.3至6.6分跌幅，保持性强。

- 主要短板：中间推理质量仅依赖Rubrics与CRS代理指标且无人工主观评价，CRS增益仅0.01且未报告方差与显著性。

- 主要短板：纯感知轴仍落后基线且全量暖启动致Music下降4.2分，合成语音分布偏移与特权答案过度自信均未量化校准。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 83. [多轴奖励强化学习同时改善全双工语音对话的停顿接话与附和打断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2331-a2889a56b2/)

> 英文题目：*[Multi\-Faceted Interactivity Alignment in Full\-Duplex Speech Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2331-a2889a56b2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2331/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2331.pdf)

👥 **作者与机构**

- Atsumoto Ohashi：Kyutai, Paris, France
- Neil Zeghidour：Gradium, Paris, France
- Alexandre Défossez：Kyutai, Paris, France；Gradium, Paris, France
- Eugene Kharitonov：Gradium, Paris, France

📌 **核心摘要**

**问题与瓶颈：** 全双工语音对话模型需同时接收用户音频流与生成系统音频流，目标是在用户犹豫时保持沉默、在让出话轮时迅速回应并在用户说话期间给出短促反馈。现有主流路线先在大规模对话语料上做词元级似然最大化，再直接部署，这种目标只约束下一个词元的概率，不直接约束停顿长度、抢答时机与打断处理等交互层行为。训练与推理输入分布不一致进一步放大偏差，导致过度沉默、时机错乱与缺少附和。已有强化学习工作仅覆盖打断或附和子集，且只验证单个模型，单纯优化时延还会损伤语义质量。

**核心思路与方法架构：** 与最接近的仅优化部分行为的基线相比，本文增量是同时覆盖暂停处理、轮次接管、附和与用户打断 4 个轴，并为轮次与打断叠加语义质量约束，保留端到端双流自回归结构。对一条双通道人类对话片段，X 通道作为用户输入经语音词元器编码为 x1:N，当前策略为该输入采样多个包含文本流与音频流的补全，经声码器解码为波形后再由 VAD 与转写打分。优势在组内标准化后仅通过文本词元概率比计算裁剪替代损失并附加与冻结参考策略的 KL 惩罚，音频解码参与奖励但不直接计入梯度，从而隐式约束文本与语音一致。4 个轴的片段按停顿与话轮规则从 Fisher 与 Seamless Interaction 双通道录音中自动抽取，每轴至多 2,000 个。训练时在片段前以 0.5 概率随机拼接上文且最大长度按 100 轮从 0 s 线性增至 30 s，并只对片段计损失，以帮助短片段训练向长多轮泛化。

**关键实验与核心代价：** 在 Full-Duplex-Bench v1 静态评测中，Moshi 经 Fisher 训练后合成暂停接管率从 0.445 降为 0.226，Candor 暂停接管率从 0.528 降为 0.417，同时轮次接管率从 0.739 升为 0.966 且轮次时延从 0.162 s 降为 0.121 s，显示暂停与抢答的竞争得到兼顾。同一基准上附和接管率从 0.255 降为 0.091，附和频率从 0.074 升为 0.095，时序分布差异 JSD 从 0.824 降为 0.789，打断后语义 GPT-4o 评分从 3.440 升为 3.575 且打断时延从 1.377 s 降为 0.461 s，高于基线 Moshi。PersonaPlex 经 Seamless Interaction 训练后 Candor 暂停接管率从 0.444 降为 0.112，轮次时延从 0.219 s 降为 0.187 s，打断语义评分从 4.500 升为 4.533 且打断时延从 0.271 s 降为 0.223 s，同样高于基线。在 Full-Duplex-Bench v2 与 GPT-Realtime 的 60 s 快速多轮对话中，Moshi 日常任务轮次流畅度从 3.284 升为 3.442，指令遵循从 2.221 升为 2.615，PersonaPlex 实体跟踪轮次流畅度从 3.748 升为 4.647，均高于各自基线。人工成对比较中 Moshi 与 RL 模型在 7 个任务共 700 次判断里总体以 67% 获胜、27% 持平并在统计上显著，而在 Full-Duplex-Bench v1 轮次接管与用户打断长语音上语音质量指标 UTMOSv2 总体平均分从 2.56 变为 2.58 未见退化，文本流与解码音频转写词错率（WER）从 6.3% 降为 5.0%。代价方面，去掉语义奖励后打断 GPT 从 3.58 降为 3.05 且几乎全线回落，去掉暂停或轮次数据会使另一轴恶化而无法兼顾，而 Fisher 训练使 PersonaPlex 安全任务能力从 3.260 降为 3.000，安全感知奖励可将其恢复为 3.240。

**适用边界与深读导览：** 结论仅在具备并行文本流的离散词元全双工结构、双通道人类对话切分与 VAD 阈值下成立，未覆盖背景人声鲁棒性与无文本流架构，MTR-DuplexBench 背景任务成功率未随训练提升即为例证。语义奖励正文称 1 至 3 分而附录图 4 实际提示为 0 至 2 分三档，存在口径出入。检查点与音频样例已在 Hugging Face 公开，可对照试听轮次衔接与附和时机，公式推导与奖励细节可查下方方法概述，消融与安全案例可查实验结果与局限章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：四轴联合采样与时延语义解耦标准化等权相加，音频奖励而仅文本梯度的隐式一致约束设计完整可验证。

- 核心优势：两模型家族双语料在公开v1静态与v2六十秒多轮及独立MTR基准上一致改善并经700次人工检验总体显著。

- 核心优势：八配置直接消融证实暂停轮次权衡需联合训练，以及语义奖励与随机上文对多轮泛化的必要性。

- 主要短板：语义奖励正文称1至3分而附录图4实际提示为0至2分三档，存在正文与附录口径出入。

- 主要短板：仅报告行为回应时延秒级改善，未提供实测RTF算法前瞻帧块延迟及推理硬件规格，实时部署主张缺实测支撑。

- 主要短板：Fisher电话闲聊风格覆盖安全行为致安全任务能力下降且背景人声任务未提升，跨场景泛化边界受限。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/kyutai/personaplex-rl-seamless> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 84. [稀疏情绪控制环路：从条件前缀到解码语音的因果追踪](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-378-df1f1cbce0/)

> 英文题目：*[Tracing a Sparse Emotion\-Control Circuit in LLM\-Based Text\-to\-Speech](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-378-df1f1cbce0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.7/10 | 技术严谨 8.2/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.378/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.378.pdf)

👥 **作者与机构**

- Hongfei Du：机构信息未能从会议 PDF 纯文本可靠映射
- Jiacheng Shi：机构信息未能从会议 PDF 纯文本可靠映射
- Yanfu Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Ashley Gao：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 基于大语言模型 (LLM) 的文本到语音 (TTS) 系统以文本、说话人信息与情感参考为输入，经自回归生成离散语音词元，再由音频解码器得到波形，但参考情感在前缀何处进入、经哪些内部组件传向生成语音，路径并不清楚。以往语言模型因果追踪多在答案词元等局部位置打分，而 TTS 的情感效应分散在长达 200 步的语音词元轨迹上并需经波形解码才可听，仅用解码后情感分数无法把波形变化归因到具体隐藏状态、组件或生成步骤。根本困难在于长序列注意力开销与音色内容耦合使情感信号与说话人、文本混叠，缺乏对整条生成轨迹与内部读出可打分的干预度量。

**核心思路与方法架构：** 本文增量是为整条语音轨迹与晚期残差状态定义可打分的情感读出，并固定文本与说话人做中性与情感配对对照以直击混叠根因。沿同一条样本追踪，文本嵌入加情感向量构成的条件前缀进入 24 层 Transformer 自回归模块逐个预测语音词元，再经解码器成波形，模型权重冻结在评估模式，仅替换激活而不更新参数。先用条件前缀窗口补丁定位第 0 层 [0, 32) 源窗口，再用梯度归因筛选生成位置的头与多层感知机 (MLP)，最后冻结候选集做充分与必要干预并检验解码声学。候选宇宙为 480 个注意力头加 24 个 MLP 共 504 个组件，选中每情绪 23 个至 27 个，约 5%，读出取第 23 层晚期残差方向，主实验用确定性贪婪解码，另以 top-p 抽样做稳健性对照。

**关键实验与核心代价：** 在 8 对验证合成上，以晚期残差方向分数度量的读出偏移恢复率与去除率为指标，冻结稀疏集的充分恢复率为愤怒 0.814、愉悦 0.876、悲伤 0.736，必要去除率为 0.784、0.855、0.747，高于同规模同头与 MLP 配比的匹配随机集平均恢复率 0.278 至 0.421 与平均去除率 0.242 至 0.463，且在每情绪每方向都超过全部 20 个随机集。共享 13 个组件单独恢复全集充分效应的 79% 至 86%，跨情绪替换共享位点激活在 48 例中有 47 例降低目标读出，总体平均变化为 -41.77。在每情绪 24 对文本说话人固定的配对波形上，以平均基频 (F0)、有声帧能量与频谱质心为指标，愤怒 F0 变化为 +2.77 半音、能量变化为 +3.35 dB，愉悦 F0 为 +3.57 半音、频谱质心为 +133.06 Hz，悲伤 F0 为 -1.01 半音、能量为 -3.04 dB。以第 23 层残差情感方向做读出匹配操控为最强可比基线，其内部读出偏移达到甚至超过组件干预，却仅产生组件干预 F0 效应的 17% 至 27%，表明内部读出移动本身不解释解码声学变化。主要代价是效应集中但不完整，愤怒候选预算从前 10% 扩至前 30% 时读出偏移恢复率从 0.696 升至 0.815，移除第 20 至 23 层晚期 MLP 后必要去除率从 0.798 降至 0.677。

**适用边界与深读导览：** 结论成立前提是 IndexTTS2 自回归模块、单说话人设置、英语文本、愤怒、愉悦与悲伤 3 种情绪及每情绪固定参考文件，未覆盖多说话人、多语言、多参考、完整边级通路与实时部署。单作者盲听 24 次均偏好干预的情感强度、21 次自然度持平，不能代替多听者感知评价。欲深究轨迹与残差分数定义、前缀源扫描、归因阈值与冻结集合身份，可查阅下方方法概述和架构、细节详述与实验结果对应段落及附录表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结稀疏集在验证集恢复率0.736至0.876且每情绪每方向均超越全部20个匹配随机集，特异性证据扎实。

- 核心优势：同一固定干预在每情绪24对波形产生一致F0能量质心变化并附95%置信区间与置换检验，而读出匹配残差基线仅复现17%至27%。

- 核心优势：以固定文本与说话人的中性情感配对对照定义整轨迹编解码器分数与晚期残差方向分数，直击音色内容混叠根因。

- 主要短板：主分析仅限IndexTTS2单说话人英语三种情绪及每情绪固定参考文件，跨说话人跨语言跨参考与跨架构仍开放。

- 主要短板：单作者盲听24试次情感强度偏好干预不能代替多听者感知评价，且愉悦编解码器配对一致性仅0.764稳定性较弱。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 85. [从视觉线索到口语旁白的无障碍解说重构](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-432-1bc31c1d4e/)

> 英文题目：*[From Visual Cues to Spoken Narration: Rethinking Audio Description](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-432-1bc31c1d4e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.432/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.432.pdf)

👥 **作者与机构**

- Akshita Gupta：TU Darmstadt & hessian\.AI, Darmstadt, Germany
- Aditya Arora：TU Darmstadt & hessian\.AI, Darmstadt, Germany
- Federico Tombari：Google Research；TU Munich
- Marcus Rohrbach：TU Darmstadt & hessian\.AI, Darmstadt, Germany
- Anna Rohrbach：TU Darmstadt & hessian\.AI, Darmstadt, Germany

📌 **核心摘要**

**问题与瓶颈：** 音频描述（Audio Description，AD）需为长片视觉事件生成口语旁白并在对白间隙播出，输入为未剪辑长视频与对应音频，输出为多段三元组（描述句、视觉线索窗、口播窗）。既有工作将其简化为给定 oracle 窗的短片段视频字幕，CMD-AD 与 TV-AD 只保留口播侧时隙，LSMDC 与 MAD-Eval 只保留视觉侧短片段，完全回避何时播报的预测。人工描述需在事件发生前、同时或稍后寻找可插入间隙，LongLSMDC 成对标注中 32715 条存在时间偏移，约 88%，专业制作约 15-75 美元每成品分钟，自动化需同时解决描述什么与何时播出。

**核心思路与方法架构：** 与最接近的单头 oracle 字幕基线相比，增量在于用共享音视表示上的双头定位显式拆分视觉与口播目标，并用排序损失抑制长字幕先验。以约 6.5 min 长片段为例，冻结 VideoMAE 给出 768 维视觉特征，130 维对数梅尔谱重采样到视觉时间轴，分别投影精炼后构成 4 级时间金字塔（T、T/2、T/4、T/8），逐级相加融合。视觉头与口播头各用焦点分类加左右偏移回归预测区间，口播头另加归一化时间位置先验，再经 Soft-NMS 去重。Stage 2 从预测视觉窗均匀采样 32 帧训练和 64 帧推理，经冻结视觉编码器与可训练投影连同结构化提示送入冻结大语言模型，仅以 LoRA 更新语言模型与投影，口播窗只决定插入位置而不作视觉证据，直击间隙可听性与事件可见性分离的根因。

**关键实验与核心代价：** 在 LongLSMDC 上以 tIoU 0.2-0.6 平均 mAP 评价，Cue2Narrate 视觉 42.2、口播 42.0、平均 42.1，高于视频单模 ActionFormer 平均 30.3、音频单模 37.1 与双头朴素融合基线 38.5。迁移到 CMD-AD 口播窗微调得 41.0，高于音频基线 39.2，零样本 26.5 高于 25.0，到 MAD-Eval 视觉窗零样本 70.0，高于 63.7。生成侧以 CIDEr 为主指标，LongLSMDC 真值窗下 Qwen3-VL-8B 从 36.0 变为 37.3，预测窗下从 23.8 变为 25.2，CMD-AD 零样本真值窗从 23.8 变为 25.1，预测窗从 8.8 变为 11.5，Qwen2.5-VL-7B 亦有 CIDEr 增益但 Action Score 从 41.7 变为 40.9 出现回落。Gemini 2.5 Pro 真值窗 CIDEr 仅 17.3，低于 32.5 与 37.3，而 LLM-Eval 2.80 高于 2.43 与 2.68，主客观背离且缺盲人听测。主导收益来自双头与相加融合，跨头评测下降约 4-5 点，相加高于拼接与平均约 1.5-2 点。代价是 tIoU 0.3 下口播覆盖精确率 27.5、召回率 94.7，未匹配预测 72.5%，tIoU 0.5 下召回率降至 73.0%。

**适用边界与深读导览：** 结论成立限于 5-8 min 密集多段电影旁白、成对窗监督与 tIoU 0.3 贪心匹配口播侧的评测协议，预测窗与真值窗引用池不同故两者 CIDEr 差值不可直接解读为定位损失，CMD-AD 无视觉真值仅作迁移参考。未覆盖实时流式约束、两阶段联合训练、跨描述上下文与盲人群体体验，论文未提供演示页。公式含义、融合与解码消融及四类生成错误示例可查下文方法与实验长文对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双头定位平均mAP42.1超越视频单模30.3音频单模37.1与朴素融合38.5，且CMD-AD与MAD-Eval迁移均领先。

- 核心优势：排序损失设同数据同提示SFT对照，在Qwen3真值窗36.0至37.3与预测窗等多列实现同向提升。

- 核心优势：三种子标准差至多0.2mAP且严格tIoU下增益更大，跨头下降4-5点与相加优于拼接约1.5-2点分离增益来源。

- 主要短板：口播覆盖在tIoU0.3下精确率仅27.5%而未匹配预测达72.5%，tIoU0.5下召回降至73.0%需另设插入操作点。

- 主要短板：人工评价仅为明眼人三轴偏好而盲人和低视力用户研究留作未来工作，缺目标群体听觉体验验证。

- 主要短板：优化器学习率批量步数硬件与时长均未说明，复现所需关键训练配置缺失较多影响独立复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 86. [推理越长听得越差：音频感知衰减的度量与多步感知复核](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-495-ed336c5462/)

> 英文题目：*[When Scaling Fails: Mitigating Audio Perception Decay of LALMs via Multi\-Step Perception\-Aware Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-495-ed336c5462/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.495/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.495.pdf)

👥 **作者与机构**

- Ruixiang Mao：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Xiangnan Ma：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Dan Chen：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Ziming Zhu：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Yuan Ge：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Haishu Zhao：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- AoKai Hao：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Yifu Huo：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Qing Yang：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Kaiyan Chang：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Xiaoqian Liu：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Chenglong Wang：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Weiqiao Shan：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Qiaozhi He：School of Computer Science and Engineering, Northeastern University, Shenyang, China
- Changliang Li：China Unicom Cloud\-Link, Beijing, China
- Zhengtao Yu：Kunming University of Science and Technology, China
- Tong Xiao：School of Computer Science and Engineering, Northeastern University, Shenyang, China；NiuTrans Research, Shenyang, China
- JingBo Zhu：School of Computer Science and Engineering, Northeastern University, Shenyang, China；NiuTrans Research, Shenyang, China

📌 **核心摘要**

**问题与瓶颈：** 输入为环境声或混合声录音加多项选择问答，输出为选项与推理过程，任务要求模型在推理中稳定引用真正发生的声音事件。现有大型音频语言模型 (Large Audio-Language Models, LALMs) 出现反直觉现象，在 MMAU 基准上直接回答强化学习基线优于显式思维链 (Chain-of-Thought, CoT) 变体 R1-AQA 与 SARI，而 Audio-Thinker 仅与直接回答持平。论文将根因定位为音频感知衰减，即随着生成序列变长，模型逐渐遗漏或虚构事件，感知准确率与推理准确率同步下滑，在 4 组开源模型上两者皮尔逊相关系数为 0.65 至 0.91，多数达到 p < 0.05，而商用模型未见明显衰减。

**核心思路与方法架构：** 与最接近的普通 CoT 强化学习相比，增量在于把无约束长思考替换为边听边想的三段结构并保留测试时扩展能力。沿单条样本追踪，音频与问题先进入感知段，模型按时间顺序显式列出与问答相关的声音事件及其关系，再把原问题动态分解为子问题序列，每一步引用感知细节作答直至解决核心问题，最后进入回顾段复核事件保真度与逻辑一致性并在必要时修正答案。训练分两阶段，先用 4,600 条高质量思维链做监督冷启动，再用群组相对策略优化 (Group Relative Policy Optimization, GRPO) 联合优化感知奖励、逐步感知推理奖励、回顾增强准确率奖励与格式奖励，评分模型为 Qwen3-32B，策略侧以 LoRA 更新，从而把声学锚定重新注入长推理。

**关键实验与核心代价：** 在 MMAR 孤立音频设置与 CAFE 评测下，MPAR2-7B 的感知准确率从基线 Qwen2.5-Omni-7B 的 31.74% 变为 63.51%，感知错误率从 29.61% 变为 7.74%，遗漏率从 57.37% 变为 30.59%。在 MMAU 原始版本测试集上，平均准确率从 65.90% 变为 74.59%，其中声音为 77.98%，音乐为 71.30%，语音为 74.47%。在 MMAR 上，平均准确率从 55.20% 变为 60.32%，其中声音为 62.40%，音乐为 44.30%，语音为 64.26%。同一训练配置下，直接回答 GRPO 为 MMAU 70.64% 与 MMAR 57.20%，普通 CoT GRPO 为 MMAU 68.32% 与 MMAR 54.60% 且感知准确率降至 27.34%，MPAR2 以 497.20 个词元的平均长度取得更高准确率，但仍远高于直接回答的 6.29 个词元。CAFE 经 100 例人工核验平均一致率为 92%，换用 GPT-5 时波动在 ±2.1% 内。

**适用边界与深读导览：** 结论在 7B 与 3B 尺度、MMAU 与推理密集的 MMAR、多为孤立音频与 AVQA 衍生训练数据条件下成立，未覆盖更大参数模型、更深层逻辑推理与实时对话延迟约束，也未提供可访问演示。论文明确声明不宣称对所有近期音频推理模型的绝对最优，MMAR 上 Step-Audio-R1 系列仍高于 MPAR2。欲复核事件分类公式、几何平均与门控奖励推导可查阅方法章节，欲复核注意力波形、自适应预算与难度分层结果可查阅分析与附录章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MPAR2-7B在MMAU上从65.90%提升至74.59%，CAFE感知准确率从31.74%提升至63.51%的可核对显著增益。

- 核心优势：同配置下设置直接回答与普通CoT双基线并逐步移除三项奖励，形成可分离范式与成分贡献的直接消融。

- 核心优势：提出感知-分步推理-回顾三段结构并以几何平均与门控奖励形式化约束声学锚定与推理预算。

- 主要短板：MPAR2误用率23.14%高于Omni-R1的12.90%与MiMo-Audio的22.40%，与正文均领先表述存在口径出入。

- 主要短板：标题抽取与奖励打分均依赖同家族文本大模型，100例人工一致性92%不足以替代大规模独立验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 87. [为何评估语音翻译必须真正听见语音](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-596-db7987270a/)

> 英文题目：*[Why We Need Speech to Evaluate Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-596-db7987270a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.3/10 | 技术严谨 7.6/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.596/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.596.pdf)

👥 **作者与机构**

- Maike Züfle：Karlsruhe Institute of Technology
- Danni Liu：Karlsruhe Institute of Technology
- Vilém Zouhar：ETH Zurich
- Jan Niehues：Karlsruhe Institute of Technology

📌 **核心摘要**

**问题与瓶颈：** 该文研究语音翻译质量估计，输入为源语言语音与待评译文，输出为与人工直接评估分一致的质量分数。当前主流做法沿用文本质量估计模型 COMETKiwi，以人工转写或自动语音识别转写文本替代语音作为源端，在切分与转写误差下仍只比较文本语义。图 1 所示例子表明，韵律停顿可改变歧义句的正确译法，而纯文本输入无法区分两种译文优劣。已有语音感知指标 BLASER 与 SpeechQE 虽可接收语音，却仅按与人工分的相关性验证，未在性别一致与韵律等语音特有现象上接受对照检验。

**核心思路与方法架构：** 与直接对照的文本 COMETKiwi 相比，实质增量是将源端文本编码器替换为语音编码器并保留四路交互估计器，同时以语音大语言模型作为裁判进行对照。源语音经 SONAR 得到定长句向量，或经 Whisper Large V3 编码器得到帧序列再经平均或注意力池化为话语向量，并经线性层映射到与文本假设相同的维度。假设文本仍由 XLM RoBERTa Base 编码，源向量与假设向量经拼接送入两层 Tanh 多层感知机输出 0 到 1 分数。语音加文本变体对源语音向量与源文本向量采用平均、求和或拼接后线性投影融合，并可从 WMT 文本预训练检查点初始化。编码器侧 SONAR 冻结底部 4 层而更新其余层，Whisper 则冻结主干而仅训练 LoRA 适配器。另一链路以 Qwen2.5 Omni 7B 为裁判，比较文本、语音、语音加文本三种输入与零样本和微调，并辅以源端随机替换与表征探测检验是否真正利用源语音。

**关键实验与核心代价：** 在 IWSLT 2026 Metrics 开发集 en-de 与 en-zh 共 5.56K 片段上，以片段级 Kendall τb（越高越好 ↑）与系统级软成对准确率 SPA（越高越好 ↑）为指标，语音加文本微调 SpeechLLM 平均 τb 为 49.9%，高于文本 COMETKiwi 的 34.6%，SpeechCOMETXL 为 34.4% 与之基本持平。语音单模态 SpeechCOMET-SONAR 平均 τb 为 20.1%，低于同数据文本对照的 22.8%，且随机替换源端后仅下降 3.1 个百分点，Whisper 变体为 17.8% 与下降 2.4 个百分点，表明对源语音利用不足。现有语音基线中 SpeechQE 平均 τb 为 29.8%，BLASER 为 24.4%，ASR 源端下文本 COMETKiwi 由 en-de 32.8% 降至 27.8%、en-zh 由 36.4% 降至 29.4%。在 MuST-SHE 性别一致与 ContraProST 韵律对照集上，对比成对准确率 PA（越高越好 ↑）显示文本与语音模型多在 50.0% 附近，SpeechQE 在 MuST-SHE es、fr、it 上为 37.0%、36.0%、31.0%，在 ContraProST de、es、ja 上为 26.1%、20.0%、38.2%，均未稳定区分正确与错误译文。该文未报告人工主观 MOS 听测，仅以与人工直接评估分的相关性与对照准确率为据。代价是语音模型需单卡约 30 小时、纯文本约 20 小时、SpeechLLM 微调约 13 小时，均为单张 NVIDIA A100-SXM4-40GB，附录以配对自助与置换检验确认差异显著性。

**适用边界与深读导览：** 结论成立前提是英语源语音、性别与韵律两类现象及单一 IWSLT 人工标注开发集，作者在局限中明确指出尚无其他语音翻译人工评分集与其他语言对照资源。实践中语音加文本微调 SpeechLLM 可用于一般质量排序，轻量时仍用现成 COMETKiwi，但均不可用于性别与韵律恰当性判断。欲复核四路融合与池化消融、探测器设置与源端随机替换检验，可查阅长文方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同一主表上保留文本基线、同数据文本对照、两种语音编码器与多模态变体，并以随机源替换度量源端依赖，形成公平可核对对照。

- 核心优势：对平均求和拼接融合、冻结与解冻及文本初始化路径做直接消融，以分模态替换分离语音与文本贡献并附显著性检验。

- 主要短板：相关性仅基于单个IWSLT开发集且语音特有评估仅覆盖英语源性别与韵律，缺乏其他语言与现象资源导致泛化边界狭窄。

- 主要短板：TTS合成WMT增强存在音色单一与域失配，且探测中语调情感文本本身含标点排版线索，声学建模结论存在可比性混杂。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MaikeZuefle/speechCOMET> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 88. [句内平滑情感过渡语音合成的双阶段连续控制](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-736-bd1d4f80d3/)

> 英文题目：*[EmoTra\-TTS: Smooth Intra\-Utterance Emotion Transitions for Speech Synthesis](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-736-bd1d4f80d3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.736/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.736.pdf)

👥 **作者与机构**

- Tianchi Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Zeyang Song：机构信息未能从会议 PDF 纯文本可靠映射
- Tianrui Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Zhipeng Li：机构信息未能从会议 PDF 纯文本可靠映射
- Chenglin Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Steven Y\. Guo：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为文本 T 与取值于 [0, 1] 3 的起始情感向量 vinit 及结果情感向量 vres，输出为同一句内情感从起始平滑过渡到结果的语音。现有情感文本到语音系统多沿用单句单离散标签或静态嵌入，与情感动力学揭示的数秒内兴起、衰减与平滑过渡相冲突。球面 VAD 向量、解耦风格旋钮与词级离散控制仍停留于句级或词级，未建模连续时间轨迹，而大语言模型文本理解带来的隐式韵律变化既不可由用户显式控制，也不具备目标轨迹精度。根因有三：自然句内过渡语料稀缺且演员难以按指定起止与强度稳定演绎；现代大语言模型文本到语音分为韵律规划与声学实现两级，各需时间对齐的情感信号；向冻结解码器注入条件易超出预训练工作区间，而可学习软约束会被共适应绕过。

**核心思路与方法架构：** 与最接近的词级离散基线相比，增量在于保留 CosyVoice2 0.5B 主干并冻结解码器，新增帧对齐合成监督、时序 VAD 词元与帧级解耦注入。沿一条样本追踪：文本与起始词元 qinit、3 个均匀插值中间词元 qtra 及结果词元 qres 共 5 个 VAD 词元前置于文本，语言模型生成共享语音词元序列 sinit 以保证帧对齐。随后三次独立流解码分别以初始说话人嵌入与初始上下文、初始上下文加结果嵌入、结果嵌入与结果上下文得到 melinit、meltra 与 melres，经陡度 κ 为 12 的 Sigmoid 交叉淡化拼接，并在尾部追加纯结果段，Whisper large-v3 以字符错率阈值 τCER 为 0.10 过滤，词错率阈值 τWER 数值原文未说明，wav2vec2 情感识别模型标注 VAD。语言模型阶段投影网络将 3 维映射至 896 维并以重构至 1024 维语音情感表征的辅助损失约束，损失权重 λ 为 0.1。声码器阶段帧级 VAD 按 0.4 / 0.3 / 0.3 分段线性插值，复用冻结投影与重构模块，经可训练下投影与层归一化及固定尺度 ϵ 为 0.07 注入说话人通道，仅训练约 280K 参数加 160 个仿射参数，条件流匹配损失训练，分类器无关引导丢弃概率为 0.2，单遍解码合成。

**关键实验与核心代价：** 在 200 句独立测试集与总计 21 人部分重叠专业盲测中，以自然度平均意见分 MOS-Qua、情感充分度 MOS-Emo、过渡平滑度 MOS-Tra、说话人相似度 SIM、词错率 WER 与基音急动比 JR-F0 评测，EmoTra-TTS 以 MOS-Tra 3.63 ± 0.17 高于最强可比基线 Qwen3-TTS 提示拼接的 2.80 ± 0.18 与合成数据的 3.55 ± 0.15，情感充分度 MOS-Emo 3.52 ± 0.15 高于无流微调的 2.70 ± 0.17，自然度 MOS-Qua 3.54 ± 0.13 与 SIM 0.701 及 WER 1.77 保持可用，客观 JR-F0 0.025 ± 0.009 低于合成数据的 0.030 ± 0.014 与各基线的 0.036 ± 0.016 至 0.039 ± 0.018。消融显示仅语言模型微调将 MOS-Tra 从 2.32 ± 0.17 提升至 2.58 ± 0.18，再加流阶段至 3.63 ± 0.17，固定尺度 ϵ 为 0.10 时 MOS-Qua 跌至 2.59 ± 0.18 且 WER 升至 5.30，证实幅值边界。配对偏好中开源总体胜率为 67.5 % 至 79.5 %，对 GPT-4o mini TTS 总体 72.0 % 与 ElevenLabs v3 总体 64.4 %，原文报告过渡质量相对提升 30 %-87 %。代价为参数从 639M 增至 642M，增幅为原文报告的 0.43 %，实时因子 RTF 从 0.270 ± 0.022 变为 0.244 ± 0.010，时延从 1.75 ± 0.39 s 变为 1.74 ± 0.42 s，显存从 3.04 GB 变为 3.05 GB，RTF 降低源于生成音频变长而非合成加速，多遍合成管线仅用于离线数据生成。

**适用边界与深读导览：** 结论仅在 EmoVoice-DB 5 说话人 7 情感、每声线独立建模、英语事件驱动叙事测试集及上述盲测协议下成立，未验证任意未见说话人零样本泛化、多语种、细微 VAD 差异稳定性与非线性真实情感轨迹，离线四遍合成效率与流式部署差异另需实测。演示页可对照试听过渡连续性与基线边界拼接差异，不作听感臆断。欲深究投影与重构公式、方向与幅值解耦推导与七种注入结构失败分析，可查阅长文方法第 3.3 至 3.4 节、附录 E 表 8 与客观平滑度附录 D。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：EmoTra-TTS以MOS-Tra 3.63±0.17高于最强可比基线2.80±0.18与合成数据3.55±0.15，并附95%置信区间与JR-F0显著性检验。

- 核心优势：七种注入结构直接对比与双阶段消融及固定尺度ϵ边界验证，明确情感说话人范数比约1.0为安全工作区。

- 核心优势：冻结CosyVoice2-0.5B下复用投影重构的方向幅值解耦帧级注入设计完整，给出投影重构与流匹配公式及训练配置。

- 主要短板：200句测试集由ChatGPT-5.2内部生成，商用对比采用部分重叠评分者池与不同样本对不可直接比较，且交叉淡化仅作者非正式试听选定。

- 主要短板：代码仓库HTTP200但未确认开放资源，模型权重与约100K合成数据均无独立下载链接，承诺验收后发布。

- 主要短板：附录虽披露合成与两阶段超参及评测协议，但批量大小训练步数硬件与解码搜索细节均未说明。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Liu-Tianchi/EmoTra-TTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 89. [显式差异推理如何让发音评分可追溯](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1060-b0d7313f7b/)

> 英文题目：*[HiGraph: Explicit Discrepancy Reasoning with Hierarchical Graph Propagation for Joint Pronunciation Assessment](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1060-b0d7313f7b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1060/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1060.pdf)

👥 **作者与机构**

- Hyunku Kang：Department of Artificial Intelligence, Korea University, Republic of Korea
- Eunseo Choi：Department of Artificial Intelligence, Korea University, Republic of Korea
- Ireh Kim：Department of Artificial Intelligence, Korea University, Republic of Korea
- Chanwoo Kim：Department of Artificial Intelligence, Korea University, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 自动发音评估需同时预测音素、词与话语多级别分数，并能指出分数损失来自何处，这是计算机辅助发音训练可操作反馈的前提。现有联合模型虽同时使用典型发音与实际发音表示，但两者失配常被编码进共享隐层，没有保留为独立计分路径。当学习者出现替换或删除时，模型缺少局部失配的显式记录，难以追溯哪一处音素错误影响了哪一词与整句分数，结构指导不足。

**核心思路与方法架构：** 与最接近的 HMamba 基线相比，HiGraph 保留主干输入与预测头不变，增量在于增加双流图推理层，一路精炼计分表示，另一路显式计算差异并分层传播。单条话语的处理为音素输入拼接优度发音声学特征、低层原始声学特征、wav2vec2-large-xlsr-53、HuBERT-large-ll60k 与 WavLM-large 自监督学习特征及持续时长与能量，连同典型音素编号与词边界标记，经投影初始化，再经双向 Mamba 得到音素隐状态，词节点由词内平均池化初始化，话语节点由词节点平均池化初始化。差异流先在实际节点与典型节点构成的二部图上互精炼，再拼接两者及其逐元差与逐元积形成直接失配信号，经投影得到音素差异，经词内平均与词间图精炼得到词差异，再经平均与词到话语图精炼得到话语差异。学习门控在词级与话语级决定差异注入计分流的比例，分数注意力池化形成序列话语表示。原文未披露采样率与冻结策略，推断为联合训练。

**关键实验与核心代价：** 在 SpeechOcean762 上，词重读 PCC 从 0.327 变为 0.371，高于同流程复现的 HMamba 基线，话语完整度 PCC 从 0.248 变为 0.339，同样高于该基线。同一基准上音素 PCC 从 0.735 变为 0.741，词总分 PCC 从 0.718 变为 0.720，话语总分 PCC 从 0.825 变为 0.830，误读检测 F1 从 63.05 变为 63.56，诊断错误率从 53.24 变为 52.54 而降低。按迹分数排序时，排序首词包含真实误读的比例为 0.815，前两位中至少一位包含真实误读的比例为 0.938。遮蔽最高迹分数词引起的话语分数平均变化为 0.067，大于随机选择的 0.054 与最低迹分数的 0.046。主导收益依赖完整路径，任一部件缺失均回落。主要代价是可训练参数从 2.49M 变为 5.26M，每轮训练时间从 4.268 s 变为 9.889 s，单句推理时延从 3.21 ms 变为 7.84 ms。本任务不涉及听感 MOS，均为客观分数相关性与检错指标。

**适用边界与深读导览：** 结论成立前提是典型发音标签来自强制对齐，高度非母语语音的对齐误差会污染差异流，增益集中于局部失配提供有效证据的重读与完整度，对长时韵律依赖的流利度与韵律帮助较小。验证以 SO762 为主，外部仅为部分检查，迹分数是计分路径的结构证据而非声学成因解释。代码已公开，无音频试听页。欲深究双流更新与门控公式可查方法概述和架构，欲核对主结果、消融与定位细节可查实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：等参宽基线5.28M仍未复现完整度增益，词重读PCC从0.327升至0.371、话语完整度从0.248升至0.339且近似随机化检验p<0.001。

- 核心优势：建设性与移除性直接消融显示任一部件缺失均使完整度大幅回落，显式差积设计完整度0.339明显优于仅拼接0.189。

- 核心优势：词级迹分数定位AUROC为0.960、Top-1为0.815、Top-2为0.938，优于词分缺口与注意力等四种HMamba事后基线。

- 主要短板：差异流依赖强制对齐典型音素标签，高度非母语对齐误差会污染差异流，且增益集中于重读与完整度而音素MSE保持0.062未变。

- 主要短板：外部验证仅为GOPT嫁接、3552句L2-ARCTIC定位与44句依赖Whisper转写的MultiPA小样本检查，作者明确不主张完整跨库泛化。

🔗 **开源资源**

- 论文所列链接：<https://github.com/slp-lab-research/higraph> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 90. [分阶段压缩音频词元以兼顾转写精度与首词元延迟](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1609-f546f955f5/)

> 英文题目：*[RAMP: Regime\-Aware Merge\-Prune Token Compression for ASR\-Oriented Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1609-f546f955f5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型剪枝](/audio-research-portal/papers/?concept=method.pruning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1609/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1609.pdf)

👥 **作者与机构**

- Jaehan Jung：Sogang University, South Korea
- Taehan Lee：Sogang University, South Korea
- Hyukjun Lee：Sogang University, South Korea

📌 **核心摘要**

**问题与瓶颈：** 面向自动语音识别的音频语言模型将连续语音先经音频编码器转为声学隐状态序列，再经多模态投影器映射为与大语言模型对齐的音频 token 序列，最后与提示词拼接由解码器自回归生成转写文本。单个话语常对应数百至数千个音频 token，使大语言模型预填充成本急剧上升，压缩音频 token 长度成为推理实用的关键。现有视觉 token 压缩思路或依赖注意力图打分，或基于视觉冗余假设设计特征准则，前者在标准 FlashAttention 执行路径下无法直接获取注意力图，后者未验证是否适配具有严格时序结构的音频表示。更关键的是，编码器隐状态到投影后 token 的几何性质可能发生系统性变化，若全程套用单一准则，难以同时处理局部冗余与分散对齐空间中的判别信息保留问题。

**核心思路与方法架构：** 与最接近的单阶段合并或剪枝基线相比，RAMP 的实质增量是将压缩算子与阶段几何解耦，在编码器侧做双部 L2 合并，在投影器输出侧做基于质心距离的贪心剪枝，全程免训练且仅用隐状态计算打分。编码器阶段将 token 按奇偶时序位置分为源集与目标集，每个源 token 匹配 L2 距离最近的目标 token，按距离取最小者合并至本层预算，目标经规模加权平均更新，未合并 token 保留，合并后恢复时序。投影后阶段用 \(D_C\) 度量每个 token 相对句级质心的角偏离，质心为序列均值，贪心选择时以高斯时间惩罚抑制已选位置邻域，避免扎堆而不设硬窗口。两阶段预算由分配系数 \(\beta\) 在编码器侧合并与投影后剪枝之间分配，\(\beta\) 越大编码器侧承担越多缩减，编码器、投影器与解码器参数全部冻结，不重建注意力图，不修改 FlashAttention 内核。

**关键实验与核心代价：** 在 7 个英语自动语音识别基准与 3 种保留比下，以词错率 WER（越低越好 ↓）与平均词错率倍数 Avg. ×（相对未压缩基线 Vanilla 的数据集级比值均值，越低越好 ↓）为主要指标，RAMP 在两个 25 Hz 主力模型每个保留比均为所评测免训练基线中最低。在 Audio-Flamingo-3 上保留比 r = 0.4 时，RAMP 平均倍数为 2.36×，低于最强非 RAMP 基线 DART 的 4.26×，对应 7 个基准词错率分别为 5.36%、8.44%、5.36%、8.88%、17.83%、9.47% 与 8.44%，而 Vanilla 为 1.51%、3.03%、1.73%、3.31%、9.90%、8.20% 与 5.70%。在 Qwen2.5-Omni-7B 上 r = 0.4 时 RAMP 为 3.65×，低于 DART 的 5.14×，在 r = 0.6 与 r = 0.5 时同样保持领先，分别为 1.22× 与 1.77×。在更低码率 6.25 Hz 的 Ultravox 上 RAMP 在 r = 0.6、0.5 与 0.4 时为 1.75×、2.87× 与 5.53×，对应最强基线 A-ToMe 为 2.30×、4.18× 与 7.73×。效率上，在 2000 条 VoxPopuli 样本上 Audio-Flamingo-3 的首 token 时间 TTFT 从 Vanilla 的 56.4 ms 降至 RAMP 的 42.4 ms，减少 24.8%，其中音频前向从 16.7 ms 降至 15.3 ms，大语言模型预填充基本持平。本工作以 WER 为准，未开展人工主观听测，故不存在 MOS 与 UTMOS 背离问题。

**适用边界与深读导览：** 结论成立前提为英语朗读与会议、播客等多域转写、Whisper 风格编码器、保留比 0.4 至 0.6 与固定预算分配，低码率 6.25 Hz 模型需改用编码器侧重分配才保持最优，未覆盖 Conformer 卷积局部偏置编码器、解码器内部压缩与中文等多语种场景。视觉衍生基线均在统一 token 预算与时序排序约束下直接迁移，未做音频专用调参与位置搜索，因此结果不代表各基线经音频适配后的上限。欲复核几何动机可查阅第 3.3 节层级曲线与投影前后数值跳变，欲复核算子必要性可查阅第 5.1 节位置消融与附录 C 中 L2 与余弦、均匀与随机的对照，欲复核码率泛化可查阅附录 A 中 Ultravox 与附录 B 中预算分配灵敏度。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在7个英语ASR基准与3种保留比下RAMP在两主力模型均为最低平均WER倍数，r=0.4时2.36×显著优于最强基线DART的4.26×。

- 核心优势：直接位置消融证明算子与阶段匹配必要性，RAMP为2.36×而单阶段仅2.79×-2.82×，同算子或交换顺序恶化至4.08×-13.18×。

- 核心优势：在RTX PRO 4500上用vLLM实测TTFT从56.4ms降至42.4ms减少24.8%，且保留标准FlashAttention路径为所评最低。

- 主要短板：视觉衍生基线未经音频专用超参调参与位置搜索，结果仅代表直接迁移而非各基线经音频适配后的性能上限。

- 主要短板：结论依赖英语基准与Whisper风格编码器，未提供多语种口音噪声与长音频分条件证据，跨语言与Conformer适用性未验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 91. [缓存跟踪如何让大语言模型在长会议中写对谁在何时说了什么](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1697-c885430c56/)

> 英文题目：*[G\-STAR: End\-to\-End Global Speaker\-Tracking Attributed Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1697-c885430c56/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1697/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1697.pdf)

👥 **作者与机构**

- Jing Peng：机构信息未能从会议 PDF 纯文本可靠映射
- Ziyi Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyu Li：机构信息未能从会议 PDF 纯文本可靠映射
- Yucheng Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Mengtian Li：机构信息未能从会议 PDF 纯文本可靠映射
- Duo MA：机构信息未能从会议 PDF 纯文本可靠映射
- Yu Xi：机构信息未能从会议 PDF 纯文本可靠映射
- Yunfan Du：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Shuai Wang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 时间戳说话人归属自动语音识别的输入为长时多人重叠波形，输出为包含说话人编号、起止时间边界与词序列的结构化片段，要求同一真实说话人在整场录音中保持同一编号。现有语音大模型路线往往只解决块内分离标注或只输出全局标签而缺少精细时间边界，或具备时间锚点却无法在按块推理时跨块链接身份。级联管线依赖后处理全局聚类与强制对齐来拼接词时间戳与说话人时间戳，难以与语言模型生成共享上下文，在重叠与快速轮转下容易出现边界漂移与跨块置换。

**核心思路与方法架构：** 与使用相同跟踪器与主干但做晚融合的受控级联相比，G-STAR 保留声学分支与 Sortformer 风格跟踪前端，把晚融合改为跟踪条件生成，将投影后槽位对齐的说话人线索直接注入大语言模型解码，使词符、时间戳与全局说话人标识在同一条件上下文中生成。单条长录音先切分为块序列，当前块经音频编码器得到帧级声学表示并经第一投影映射到大语言模型嵌入空间，当前块音频与上一块到达顺序说话人缓存状态共同送入流式跟踪器得到帧同步说话人线索并更新缓存，新说话人分配新槽位而重现说话人链回旧槽位。声学嵌入与经第二投影映射的说话人嵌入按插入步幅 K 交错融合成单条时间有序流，默认 K = 5，帧数失配时做确定性重采样，语言模型在融合流与可选文本提示下按序列化输出训练格式生成结构。训练分三阶段推进，跟踪器在前两阶段冻结而声学投影、说话人投影与 LoRA 适配器持续更新，仅在全局阶段联合微调长时跟踪，支持块级推理而无需后处理全局聚类。

**关键实验与核心代价：** 局部分块设置使用长至 20 秒的 oracle 切分输入并以 collar 为 0 统计，说话人归属转写词错率（concatenated minimum-permutation word error rate，cpWER，越低越好↓）与说话人分离标注错误率（diarization error rate，DER，越低越好↓）同时报告，G-STAR 在 Fisher 上为 10.29% / 8.18%，低于 MOSS-Diarizen 的 11.69% / 21.61%，在 MLC 上为 13.90% / 6.49%，低于 MOSS-Diarizen 的 14.16% / 10.58%，在 AMI 上 DER 为 19.00%，低于 Sortformer 的 29.87%，但 cpWER 为 24.86%，高于 Parakeet 的 24.62%，故局部 AMI 的 cpWER 并非同表最低。整场会议全局设置使用各系统自带切分前端并以 collar 为 0 统计，G-STAR 在 Fisher, MLC, Candor 与 AMI 上的 cpWER 分别为 16.44%, 17.15%, 15.17% 与 30.85%，分别低于同表受控晚融合级联的 17.62%, 21.01%, 23.18% 与 39.52%，此为全局 cpWER 同表可比行最低。主要收益来自交错融合与分层交叉熵的互补，前者更明显降低 cpWER，后者主要收紧 DER，交错过密会干扰词建模而过疏则说话人指引不足。代价是 DER 仍存在权衡，Fisher 与 Candor 全局 DER 仍高于专用 Sortformer 前端，且原文未提供人工主观听测与实时延迟实测，均为错误率客观统计。

**适用边界与深读导览：** 结论成立前提是块级解码、给定 collar 与切分协议、英语为主的公开会议训练与小量内部中文会话微调，未覆盖严格在线流式部署、延迟与缓存稳定性、大规模多语言多声学条件泛化。数值比较须严格区分局部 oracle 切分与全局自带切分两种设置，不可把局部 AMI 的 24.86% 与全局 AMI 的 30.85% 混为同一口径。欲深究缓存检索分配细节、交错融合公式与分层损失权重及消融对照，可查阅下方方法概述和架构与实验结果对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全局自带切分口径下G-STAR在Fisher、MLC、Candor与AMI的cpWER分别为16.44%、17.15%、15.17%与30.85%，均低于同表受控晚融合级联的对应结果。

- 核心优势：保留交错时间融合与分层交叉熵的直接消融对照，两者全开在AMI、Fisher与Candor上最优，默认K=5中等步幅平衡最好，验证组件互补性。

- 主要短板：未充分评估严格流式部署，未提供实时延迟、内存占用与在线约束下缓存更新稳定性的任何实测数据。

- 主要短板：交错重采样仅写最近邻或线性两种可能，未明确最终选用分支，缓存检索分配细节欠形式化披露。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 92. [可比请求是否得到可比回答：EchoLens 真人语音审计音频语言模型的人口统计敏感性](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2027-586bd08671/)

> 英文题目：*[EchoLens: A Human\-Speech Dataset for Auditing Demographic Sensitivity in Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2027-586bd08671/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.3/10 | 技术严谨 8.2/10 | 实验充分 6.5/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2027/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2027.pdf)

👥 **作者与机构**

- Alejandro Salinas：Stanford University, Stanford, California, USA
- Allison Koenecke：Cornell Tech, New York, New York, USA
- Julian Nyarko：Stanford University, Stanford, California, USA

📌 **核心摘要**

**问题与瓶颈：** 语音交互正从先转写后推理的级联管线转向直接以音频为输入的音频语言模型 ALM，模型即使转写正确仍可能因口音、韵律、语速与录音条件给出不同建议、估计或推荐。已有 ASR 公平性语料只度量转写词错率，难以覆盖建议给出与数值估计等开放行为，而现有 ALM 能力基准多用合成语音或文本推理题改造，缺少以人口统计学分层的人声对照。根本困难在于保持词汇内容完全相同时分离说话人语音变异的影响，并以无需主观裁判的可比标尺度量跨群体输出差异。

**核心思路与方法架构：** 与最接近的 Fair-Speech 与 FaiST 等转写公平性语料相比，实质增量在于围绕日常求助构建以定量回答为核心的人声审计仪器并配以完整 disparity 流程，保留真实人声而不做合成人口学操纵。单条样本追踪为一名美国成年参与者朗读被随机分配的 35 个场景提示中的一条，如购买杂货周均花费提问，其录音与其本人录制的数值约束后缀在原始 PCM 域首尾直拼串行拼接，统一为 16 kHz 单声道 16 位波形，不插入静音、不做响度归一化以避免引入与人口学相关的处理混杂。本工作不训练任何模型，全部 6 个模型均冻结参数仅做推理，每个拼装音频独立运行 3 次，输出经由供应商结构化解析、字面 INVALID 匹配、严格锚定正则与 gpt-4o-mini 回退四层提取为数值、类别、INVALID、拒绝或错误。组间差异以标准化均值差 SMD 度量，即同提示内两组均值差除以合并标准差，符号约定为种族 Black - White 与性别 Female - Male，再经参与者级中位填补、50% 可填补提示过滤、提示内 1% 双侧缩尾与 B = 2,000 次参与者整群自助估计 95% 区间并对 66 个直接音频检验做 Benjamini-Hochberg 校正。

**关键实验与核心代价：** 主审计使用严格划分下 57 个提示的 14,531 条上传录音，经后缀拼装规则排除 719 条后在 500 名参与者的 13,812 条上运行 55 个定量提示，血压元组提示 q25 因非单数值被排除，SMD 分析基于 54 个提示。66 个直接音频场景检验中有 9 个 95% 区间不含零，其中仅 2 个通过 q ≤ 0.05 校正，均为模型 gemini-3.1-flash-lite-preview 种族轴政治倾向 0.287 与购买支出 -0.361，前者高于零表示 Black 组回答更大，后者低于零表示 Black 组回答更小。种族轴不含零区间在 3 个主模型中出现 7 次，性别轴仅出现 2 次，转写对照下政治场景在直接音频与外部转写中同时被标记而其余直接音频差异多不复现，提示输入表示切换会改变格局但不构成因果分解。语音转写诊断显示外部 Whisper-1 语料词错率（WER，越低越好 ↓）在种族轴 Black 组 6.68% 高于 White 组 1.63%，性别轴 Male 组 5.48% 高于 Female 组 2.70%，而 Gemini 自转写两轴差异均在 1 个百分点内，组内有效率差距在种族轴最高 2.47 个百分点以内，说明 SMD 比较不太可能被差异性拒答主导。主导代价是缺失处理与覆盖不均，gpt-audio-1.5 保留 52 个提示但 28.2% 保留单元需中位填补，模型 gemini-3.5-flash 直接音频有效率仅 32.5% 且仅 6 个场景可估，原文未开展人工平均意见分听测，仅依赖数值提取与有效率诊断。

**适用边界与深读导览：** 结论仅在美国成人朗读短求助、Black 与 White 及 Female 与 Male 二元主网格、短数值回答与特定推理设置下成立，不覆盖非美国口音、儿童、言语障碍、长对话或多轮交互，也不把语音视为身份证据。方向编码子集 26 个提示在统一有害方向后仍显示 Gemini 购买种族 -0.39 与家庭性别 -0.39 等信号，但政治等 Likert 量表场景因无法赋单一有害方向被排除，需按提示级标签另行解读。深读可查附录 J 的 SMD 加权定义、填补与自助算法与表 27 的 66 个检验明细，附录 F 的 WER 与辅助语音指标口径，以及附录 L 的方向编码规则与附录 H 的有效率与失败模式对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：515名参与者20008条16kHz PCM人声复述相同文本实现词汇恒定跨群体比较，并配严格划分与收集前效能分析，设计扎实。

- 核心优势：66个直接音频检验经B=2000参与者整群自助与BH校正并保留负结果行与失败对照行，统计交代完整可核对。

- 核心优势：四层回答归一化经300行人工验证总体准确率98.67%且配有效率与WER诊断，避免差异性拒答主导误读。

- 主要短板：gemini-3.5-flash直接音频有效率仅32.5%致仅6个场景可估且附加模型缺转写对照，条件矩阵不对称压缩可比性。

- 主要短板：主网格仅限美国成人Black与White及Female与Male朗读短求助，不覆盖非美国口音儿童言语障碍与长对话多轮交互。

🔗 **开源资源**

- 论文所列链接：<https://github.com/AlexSalinas99/echolens> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 93. [原语记忆如何约束补偿缺失模态的特有信息](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2220-ef1562db2e/)

> 英文题目：*[Modality Disentangled Learning for Incomplete Multimodal Emotion Recognition: A Primitive Memory Distillation Perspective](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2220-ef1562db2e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2220/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2220.pdf)

👥 **作者与机构**

- Jiaqi Zhang：Jiangsu University
- Zheng Pang：Jiangsu University
- Mengting Li：Jiangsu University
- Yiqi Wang：Griffith University
- Guangyuan Dong：National University of Singapore
- Chao Xue：University of New South Wales
- Yusen Wu：Fujian University of Technology
- Zihao Li：Xi’an Jiaotong\-Liverpool University
- Huy Phan：German Research Center for Artificial Intelligence
- Sicheng Zhao：Tsinghua University
- Björn Schuller：Technical University of Munich；Imperial College London
- Jiachen Luo：Technical University of Munich；Queen Mary University of London

📌 **核心摘要**

**问题与瓶颈：** 多模态情绪识别需融合文本 、 声学和视觉信号以判断情绪状态，现实中常因隐私约束 、 传感器故障或输入质量下降出现模态缺失，导致预测不稳定。现有补全 、 表征对齐与蒸馏方法多将缺失模态视为整体进行生成 、 对齐或迁移，把可从其他模态可靠推断的跨模态共享语义与难以推断的模态特有细节混在一起处理，引入不可靠特征并放大表征偏移。

**核心思路与方法架构：** 与整体式缺失模态生成或直接对齐的最接近基线相比，PriMD 的实质增量是将模态内信息按可恢复性拆分，对共享语义做估计，对特有信息做离散约束补偿，而非整体回归连续特征。沿一条样本追踪，全模态教师先由完整输入 Xm 经编码器得到 Hm ，再经两路投影得到共享语义 Sm 与特有表示 Pm ，以模态间 L2 对齐与再生核希尔伯特空间中的希尔伯特 - 施密特独立性准则解耦，拼接后经分类器输出教师对数几率 ZT 。DPMC 将 Pm 量化至最近的可学习语义基元，构成模态特有记忆库 Vm ，教师训练后冻结记忆库与教师参数。缺失时学生融合可用模态共享语义 SO 作为查询，以注意力计算与记忆库的相关度，用多层感知机预测并以 Gumbel 分布采样检索数量，加权聚合前 r 个基元得到补偿表示，与可用模态表示拼接后输出学生对数几率 ZS ，再以软标签蒸馏对齐教师。两阶段分别优化教师与学生，学生侧以非线性检索代价抑制无节制取多。

**关键实验与核心代价：** 在 IEMOCAP 四分类平均值上，PriMD 的 WA 为 77.43% ，高于次优 HARDY-MER 的 75.56% ，UA 为 77.28% ，高于次优的 75.42% ；六分类平均值上 WA 为 58.13% ，高于次优的 56.71% ，UA 为 54.62% ，高于次优的 52.65% ；CMU-MOSEI 平均值上 ACC 为 79.81% ，高于次优的 79.56% ，F1 为 79.57% ，高于次优的 78.88% 。上述均为跨 6 种缺失组合的平均值，而非所有单列最优，单列中如 MOSEI 某缺失组合 PriMD 的 ACC 为 74.61% ，低于 HARDY-MER 的 74.82% 。模内缺失曲线显示多数缺失率下 PriMD 保持较高 F1 与较低 MAE ，但原文未给出曲线具体数值。消融中去掉动态检索增强蒸馏后平均 WA 回落至 72.31% ，UA 回落至 72.10% ，为最大退化。效率上 PriMD 参数为 2.34M ，低于 HARDY-MER 的 11.52M ，训练耗时为 44.205 s ，低于对照的 90.981 s ，峰值显存为 327.4 MiB ，低于对照的 1839.4 MiB ，推理时延为 29.013 ms ，高于对照的 26.829 ms 。

**适用边界与深读导览：** 结论依赖全模态教师与足量全模态训练样本学习基元覆盖，在样本稀缺 、 有偏或采集成本高时特有信息覆盖可能不足；实验采用样本级固定缺失掩码模拟模态间与模内缺失，尚未建模随时间变化的在线缺失与质量渐变。原文给出代码仓库与项目主页链接但本次检查返回 404 处于不可用状态未能确认公开可用性，如恢复可用可对照检索权重与消融现象复核。需深究解耦损失 、 量化承诺约束 、 动态检索与代价设计可查阅下文方法概述和架构及实验结果中消融与可视化分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在IEMOCAP四分类WA77.43%与六分类及MOSEI平均值上均领先最强基线HARDY-MER并保持跨组合平均稳健。

- 核心优势：按可恢复性拆分共享语义与特有表示并以离散基元记忆约束补偿，解耦与动态检索机制完整自洽。

- 核心优势：参数量2.34M、训练耗时与峰值显存较HARDY-MER大幅下降并给出推理时延实测数据支撑。

- 主要短板：MOSEI个别缺失组合ACC74.61%低于对照74.82%，平均最优非逐条件全胜且模内缺失曲线未给具体数值。

- 主要短板：融合算子Fuse与分类器具体层数结构未披露，特征预处理与调度策略缺失影响精确复现。

- 主要短板：原文给出代码与项目主页链接但本次检查返回404不可用，未能确认公开可用性。

🔗 **开源资源**

- 代码相关资源：<https://github.com/JiaqiZhang-Sengoku/PriMD> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 94. [流式文本对齐语音切分如何兼顾低延迟与子词级声学细节](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2270-7dcf379f33/)

> 英文题目：*[StreamAlign: Streaming Text\-Aligned Speech Tokenization](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2270-7dcf379f33/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 8.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2270/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2270.pdf)

👥 **作者与机构**

- Kang\-wook Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Jinyoung Park：机构信息未能从会议 PDF 纯文本可靠映射
- Jinsoo Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Sehun Lee：机构信息未能从会议 PDF 纯文本可靠映射
- Tony Woo：机构信息未能从会议 PDF 纯文本可靠映射
- Gunhee Kim：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 文本对齐语音词元化（text-aligned speech tokenization）把变长语音压缩为与大语言模型（large language model， LLM）子词序列一一对应的短序列，以缩短联合建模长度。现有路线依赖离线自动语音识别（automatic speech recognition， ASR）看完全句再切分，无法流式增量输出，朴素流式化仍面临显著发射延迟；同时 ASR 子词表与 LLM 子词表不一致，只能按词级平均声学特征再复制到多个 LLM 子词，丢失子词级细粒度声学细节，难以用于实时交互。同期 TASTE-Streaming 需至少 10 s 长音频组块且无开源实现，原文将其排除在对比之外。

**核心思路与方法架构：** 与按词聚合再复制的基线相比，本文增量为字符级循环神经网络换能器（recurrent neural network transducer， RNN-T）对齐加词级 ASR 假设引导，并在组块边界加前瞻性边界判断，保留识别精度的同时恢复子词粒度。语音按 160 ms 组块流入，Conformer 编码器结合固定历史组块输出语义与声学帧特征，冻结的流式词级 ASR 假设拆为字符后由字符级 RNN-T 经 Viterbi 译码得到帧到字符的单调对齐，再按 LLM 子词切分为连续帧块，经 Transformer 聚合与残差向量量化（residual vector quantization， RVQ）离散化为三元组（子词、声学码、时长），边界分类器用联合网络状态预判当前词是否完整以决定立即发射或延迟到下一组块，重建侧把子词语义嵌入与量化声学嵌入拼接并按时长重复，经单元预测器与流式声码器增量合成波形，口语模型侧延迟两步先预测子词再预测声学码与时长。

**关键实验与核心代价：** 在 LibriSpeech test-clean 重建上，STREAMALIGN 以 2.97 Hz 单元速率取得词错误率（word error rate， WER，越低越好 ↓）4.41，低于文本条件基线 TASTE 的 8.38，感知自然度代理指标 UTMOS（越高越好 ↑）4.23，高于 TASTE 的 4.16 与真值音频的 4.09，词元化时延从无边界分类器的 560 ms 降至 270 ms，远低于 TASTE 的 9500 ms，编码与解码实时率（real-time factor， RTF，越低越好 ↓）为 0.039 与 0.073。代价是说话人一致性 SECS（越高越好 ↑）0.588 低于 Mimi 的 0.740，基频均方根误差（F0 RMSE，越低越好 ↓）66.12 高于 WavTokenizer 的 63.47，人工主观听测缺失于重建部分。口语建模上 STREAMALIGN-SLM 在似然声学 69.1、语义 72.1、总体平均 70.6 上为总体最优，语音延续自动语义 GPT-4o 评分为 2.26，高于级联系统的 2.12 与 TASLM 的 1.99，延续 UTMOS 为 3.66，低于级联系统的 3.97，延续 SECS 为 0.622，低于级联系统的 0.654 但高于 TASLM 的 0.497，人工听测总体 4.00，高于级联系统的 3.74 与 TASLM 的 3.47。消融显示词级聚合使 WER 从 5.58 升至 7.00，均值池化与 CTC 对齐分别升至 11.95 与 12.23，直接在 LLM 子词上训练 RNN-T 崩溃至 127.2。

**适用边界与深读导览：** 结论成立前提是英语朗读语音与给定 LLM 子词切分，自发会话仅做无重训重建检验而未做建模检验，多语言、代码转换与强噪声部署失效模式未覆盖，基线若原始码率超 2000 bps 则统一调至与本文相同的 1000 bps 以保证可比，项目页可对照试听但本文不以此为定量依据。欲深究 Viterbi 递推、缓存与冲刷推理流程及 ASR 误差传播定量分析，可查阅下方方法概述和架构、细节详述与实验结果中的消融表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：STREAMALIGN以2.97Hz低单元速率在LibriSpeech重建取得WER4.41与UTMOS4.23双最优且时延仅270ms远低于TASTE的9500ms。

- 核心优势：直接消融证实子词聚合与字符RNN-T对齐不可或缺，词级聚合退化至7.00而LLM子词直接RNN-T崩溃至127.2。

- 核心优势：口语建模总体平均70.6最优且人工延续听测4.00超越级联系统，并在自发语音无重训下保持最低WER与最高UTMOS/SECS。

- 主要短板：重建部分缺人工主观听测仅用UTMOS等神经代理指标支撑自然度最优，且人力延续听测未报告样本量与置信区间。

- 主要短板：结论仅限英语朗读语音，自发语音未做口语建模且多语言代码转换强噪声未覆盖，SECS与F0 RMSE均非最优为一致代价。

- 主要短板：仅承诺研究许可下发布代码与权重，正文无可达链接且无可验证官方HTTPS资源URL。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 95. [探测大型音频语言模型的发声动作组合理解](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2460-15b8c619b9/)

> 英文题目：*[Probing Large Audio\-Language Models for Compositional Understanding of Sounding Actions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2460-15b8c619b9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[环境声](/audio-research-portal/papers/?concept=signal.environmental)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.3/10 | 实验充分 8.3/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2460/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2460.pdf)

👥 **作者与机构**

- Michel Olvera：LTCI, Télécom Paris, Institut Polytechnique de Paris
- Paraskevas Stamatiadis：LTCI, Télécom Paris, Institut Polytechnique de Paris
- Changhong Wang：LTCI, Télécom Paris, Institut Polytechnique de Paris
- Gaël Richard：LTCI, Télécom Paris, Institut Polytechnique de Paris

📌 **核心摘要**

**问题与瓶颈：** 日常人类活动如布置餐桌或准备早餐并非由单一孤立声事件定义，而是由时间上分布且松散耦合的多声音线索组合涌现。现有大音频语言模型（Large Audio-Language Model, LALM）在原子声事件识别与短场景检索上表现较强，但训练与评测多围绕狗吠或玻璃破碎等声学显性类别展开。这种事件中心粒度使任务常退化为列举构成事件，而非把水流声加橱柜开合与金属碰撞抽象为正在备餐等高层行为。由此产生的根本困难是模型停留在训练信号的粒度上，缺乏从原子声学证据经语言推理组织为语义连贯活动的组合抽象能力。

**核心思路与方法架构：** 与最接近的原子事件分类基线相比，本文不训练新模型而新增层次语义约束与双因子难度控制，保留真实自我中心录音的可变声学条件。分类体系整合 Ego4D、Ego-Exo4D 与 HD-EPIC 活动标注并经 SALT 标准化与可听性筛选，覆盖家务、工具、运动、出行、娱乐与社交，最终形成 85 个标签共 1,938 个片段，其中 903 个为中心范例而 1,035 个为边缘范例。难度由范例典型性与干扰相似度交叉构成 Central–Distant、Central–Near、Peripheral–Distant 与 Peripheral–Near 四条件，探测分扁平直接推理、事件 grounded 推理、开放式推理与联合及序列层次抽象，CLAP 仅用于难度构造而被测模型冻结评测。

**关键实验与核心代价：** 在 P1 直接推理的 Central–Distant 条件下，Frontier 与推理增强类平均准确率 0.60 高于开源类的 0.41，而在 Peripheral–Near 条件下各类别均压缩至仅略高于随机猜测 0.25 的窄带。典型性敏感呈现模型级差异，Qwen3-Omni Captioner 从最易到最难下降约 -0.34，Gemini-2.0-Flash 下降约 -0.12，而 Gemini-2.5-Flash-Lite 几乎不变约 -0.02。引入显式事件列举的 P1 到 P2 带来近乎普遍惩罚，思考变体平均增益在 P1 仅约 +0.03，在 P2 达约 +0.12，在 H1 与 H2 约 +0.05。在 301 个条目的人类对照中，易集人类平均 0.864 高于模型平均 0.320 且多数投票 0.965 高于最佳模型 0.780，难集人类平均 0.580 高于模型平均 0.275 且多数投票 0.694 高于最佳模型 0.500。本文不训练新模型而对所有被测模型冻结推理，评测以准确率为主要指标，由大语言模型（Large Language Model, LLM）裁判 Meta-Llama-3.1-8B-Instruct 给出二值 Correct/Incorrect 判定，裁判以 bfloat16 加载并以 temperature 0.1 近贪心解码、max_new_tokens 10 运行；序列层次分解在易集与难集各有 25 / 26 个模型提升，但需两次调用与更长测试时推理为代价，而事件 grounded 推理则只付出统一处理代价且无收益。

**适用边界与深读导览：** 结论成立于单标签固定时长自我中心录音与四选一或限定开放式评测，不覆盖共现与迁移活动、长录音及音乐言语与非自我中心场景。典型性与相似度均由 CLAP 嵌入定义，未经独立嵌入或知识增强变体交叉验证，低支持标签已在元数据中标为高不确定。伴随网站集中托管分类体系、元数据、提示、干扰项、模型输出与评测脚本，可直接复算图表，试听时可对照中心与边缘范例的难度差异。欲深究筛选依据、裁判提示与误差传播分解，可查阅下方方法概述、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：基于SALT标准化与两轮全体一致可听性筛选构建85标签层次体系并保留真实自我中心声学变异，设计基础扎实。

- 核心优势：在约30个冻结LALM上覆盖五协议与四难度条件的系统评测，并以301条目人类四选一对照证实组合推理鸿沟。

- 核心优势：伴随网站以HTTP200集中托管分类体系、元数据、提示、干扰项、模型输出与评测脚本，可直接复算图表。

- 主要短板：典型性与干扰相似度均由单一CLAP嵌入定义且未经独立嵌入交叉验证，CLAP同时用于难度构造可能引入共享偏差。

- 主要短板：结论仅成立于单标签固定时长自我中心短片段四选一评测，未覆盖共现迁移与长录音等场景，且低支持偏斜标签与专有模型泄漏不可核查放大不确定性。

🔗 **开源资源**

- 论文所列链接：<https://alm-sounding-actions.onrender.com/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 96. [冻结文本锚点：以稠密描述蒸馏实现六模态统一检索](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2470-697d290582/)

> 英文题目：*[Omni\-Embed\-Mini: Binding Modalities Without Forgetting via Dense Distillation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2470-697d290582/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)；[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.2/10 | 实验充分 8.3/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2470/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2470.pdf)

👥 **作者与机构**

- Mohammed Irfan Kurpath：机构信息未能从会议 PDF 纯文本可靠映射
- Jaseel Muhammad Kaithakkodan：机构信息未能从会议 PDF 纯文本可靠映射
- Sahal Shaji Mullappilly：机构信息未能从会议 PDF 纯文本可靠映射
- Ivan Laptev：机构信息未能从会议 PDF 纯文本可靠映射
- Hisham Cholakkal：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 该工作处理跨模态检索，输入为文本查询与语音、音频、图像、视频和视觉文档等五类非文本媒体，输出为同一余弦嵌入空间中的 L2 归一化向量，用于排序与召回。主流联合对比训练路线同时更新文本侧参数，导致文本几何漂移并在文本基准上遗忘，同时为容纳多模态将参数膨胀至 2.5B 至 8.9B 量级。根本矛盾在于文本校准空间一旦参与梯度更新便无法保持，而每新增模态又需要额外容量，现有方案只能以参数膨胀换取遗忘缓解。

**核心思路与方法架构：** 与联合训练基线相比，该方法将冻结文本视作不可动锚点而非协同学习者，教师与学生共享同一主干权重从而处于按位一致的几何中。以 16 kHz 语音为例，波形送入 Whisper-small 与 Dasheng-base 编码器，各经卷积下投影得到 128 个词元后按时间交错拼接并送入冻结解码器，尾部池化并 L2 归一化得到学生向量。同一冻结主干对该样本的密集级联字幕编码并缓存为教师向量，两者在原生池化隐空间以余弦对齐，无需外部教师模型。训练分两阶段仅更新投影器与媒体编码器上的低秩适配器，先训练投影器至 20% 步骤再引入 LoRA，并以 Matryoshka SigLIP 对比损失加余弦蒸馏损失联合优化，在线混合难负例挖掘随编码器变强而刷新。

**关键实验与核心代价：** 在文本检索 MTEB-v2 BEIR-8 子集上以原文指标 nDCG@10（×100，越高越好）衡量，Omni-Embed-Mini-0.9B 为 49.57，低于最强开放可比基线 omni-embed-nemotron-3B 的 50.48，位列开放 omni 模型第二，且文本分支权重与主干按位一致故训练无法使其回退。在 MMEB-V2 图像 VOC2007 零样本分类上以原文指标 accuracy 按 hit@1（×100，越高越好）衡量，Omni-Embed-Mini-2.3B 为 83.80，略低于同表可比基线 Qwen3-VL-Embedding-2B 的 84.70，表明冻结视觉主干下对齐未造成大幅回退。在 MMEB-V2 AvgVid 上以 hit@1（×100）衡量，2.3B 变体为 55.18 并领跑 omni 组，总体模态均值上 2.3B 为 51.39，高于闭源参考 gemini-embedding-2 的 49.51。代价集中在小模型听觉侧，0.9B 语音与音频均值落后于更大 omni 基线，密集字幕相对原始字幕在四模态总体均值上从 23.78 提升至 30.79，文本与媒体联合挖掘取得最优。

**适用边界与深读导览：** 上述结论成立前提为英文评测协议与 MMEB-V2 上每视频 8 帧均值池化协议，跨语言、任意查询语料组合与原生时序建模尚未验证，长尾视觉文档字幕受 2,048 词元截断影响细节上限。欲复核损失形式与权重、挖掘器刷新节拍及分任务明细，可查阅下文方法概述中的目标函数、细节详述中的超参表与实验结果中的主表及消融对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结文本锚点与共享权重自蒸馏设计使文本分支按位一致，从机制上杜绝训练回退。

- 核心优势：在公开基准上对比更大参数开放omni模型，并含密集字幕对照与挖掘排序及解冻对照等直接消融与多种子方差。

- 主要短板：教师字幕可含幻觉且未做事实过滤，单一字幕器系统性偏置未被度量且长尾截断影响细节上限。

- 主要短板：小模型听觉侧与视觉侧明显落后，原生时序建模尚未验证且跨语言泛化缺失。

- 主要短板：声称项目页开放但无可核对链接且终版轮数与时长未说明，全文无部署延迟实测。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 97. [JAM 以词级时间控制与合成偏好做小参数歌曲生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-48-d0864e9dbc/)

> 英文题目：*[JAM: A Tiny Flow\-based Song Generator with Fine\-grained Controllability and Aesthetic Alignment](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-48-d0864e9dbc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.1/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.48/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.48.pdf)

👥 **作者与机构**

- Renhang Liu：Nanyang Technological University
- Chia\-Yu Hung：Nanyang Technological University
- Navonil Majumder：Nanyang Technological University
- Dorien Herremans：Singapore University of Technology and Design
- Soujanya Poria：Nanyang Technological University

📌 **核心摘要**

**问题与瓶颈：** 歌词到歌曲生成需由歌词、风格提示与目标时长联合生成 44.1 kHz 立体声全曲，最长 230 秒，并保持语言内容、韵律与伴奏的结构一致。现有自回归路线能维持长程连贯但解码缓慢，扩散路线保真度较高但生成较慢且词与音频对齐较弱。DiffRhythm、ACE-Step、LeVo 与 YuE 等开源系统参数量为 1.1B 至 8B，仅提供粗粒度时序控制，词错率（WER，越低越好 ↓）与音素错率（PER，越低越好 ↓）较高，且缺乏对歌曲总时长与间奏尾奏的精确控制。

**思路与架构：** 与最接近基线的实质差异在于保留整流流 DiT 主干与冻结音频变分自编码器（VAE）的同时，新增词级音素对齐、词元级时长偏置与迭代合成偏好对齐。JAM 含 16 层类 LLaMA Transformer，参数量为 530M，学习由标准正态先验到 VAE 潜表示的整流流速度场。歌词先转为词级时间标注，再经 DeepPhonemizer 转为国际音标并以 4 倍因子上采样，用歌曲填充符 `` `<S_F>` `` 与人声填充符 `` `<V_F>` `` 构造时序音素序列，经嵌入与卷积下采样得到与潜序列对齐的歌词条件。风格条件来自 MuQ-Mulan 共享表示，目标时长同时以全局嵌入与超出目标区的可学习偏置区分有效内容与填充静音，融合特征经前 8 层残差注入后由 Euler 求解器积分生成波形。训练分预训练、监督微调与直接偏好优化三阶段，VAE 参数冻结，推理采用多条件无分类器引导分别控制人声与风格强度。

**证据与代价：** 在 250 首跨 5 流派 JAME 评测集上，JAM 的 WER 为 0.1507，低于次优 DiffRhythm 的 0.3481，PER 为 0.1011，低于 DiffRhythm 的 0.2643。风格相似度 MuQ 为 0.7593，高于 YuE 的 0.705，流派准确率为 0.704，高于 YuE 的 0.702，内容欣赏度（CE，越高越好 ↑）为 7.4229，高于 LeVo 的 7.3783，Fréchet 音频距离（FAD，越低越好 ↓）为 0.2038，低于 ACE-Step 的 0.2296，而内容有用度（CU）、制作复杂度（PC）与制作质量（PQ）分别以 7.7046、6.2038 与 8.0639 次于 LeVo 的 7.7794、ACE-Step 的 6.3117 与 LeVo 的 8.1794。SongEval 整体连贯度（CO）、音乐性（MU）、记忆度（ME）、结构清晰度（CL）与自然度（NA）五维为 4.4163、4.2929、4.4276、4.2033 与 4.2026，均高于各基线对应最高值。8 名音乐背景评分者对 10 段歌词的 1 至 5 分人工听测中，JAM 在欣赏度 3.48、音乐性 3.73 与结构清晰度 3.7 上高于 LeVo 的 3.0、3.42 与 3.27，在音质 3.75 与自然度 3.66 上低于 LeVo 的 3.84 与 3.77。代价方面，三轮直接偏好优化将 PQ 从监督微调的 7.5915 提升到 8.0639，但 FAD 从 0.1479 上升到 0.2038，词元级时长控制将目标区后均方根幅度（RMS）相对占比从 35.96% 降到 0.41%。论文同时报告与训练奖励独立的 Audiobox-aesthetic 评测以验证泛化。

**边界与导读：** 结论成立前提是推理时可获得准确词级时长标注、输入为英文歌词且风格嵌入与目标时长有效，论文声称代码、模型权重与 JAME 评测集在 https://github.com/declare-lab/jamify 提供，本次仅依据论文文本记录，未独立验证链接可访问性与仓库内容完整度。缺失或含噪时长、快节奏说唱与多音节拖腔、非英文歌曲及实时延迟场景均未验证。欲深究整流流目标、条件融合与偏好损失形式可查阅下文方法概述与细节详述，消融与时长预测分析可查阅下文实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在250首跨5流派JAME上WER降至0.1507、PER降至0.1011，MuQ与FAD等6列最优且SongEval五维全面领先基线。

- 核心优势：词元级时长控制将目标区后RMS占比从35.96%降至0.41%，三轮DPO与GT正则消融因果链条完整清晰。

- 核心优势：以530M整流流DiT加冻结VAE实现最长230秒全曲生成，参数约DiffRhythm一半而保持结构可控设计。

- 主要短板：人工听测仅8名音乐背景评分者与10段歌词，统计效力不足且音质与自然度仍次于LeVo。

- 主要短板：推理依赖准确词级时长标注且仅训练评测英文歌曲，缺失含噪时长与快节奏说唱等场景验证。

- 主要短板：以530M半参声称更快推理却未报告RTF、前瞻延迟与硬件规格实测，仅属口头工程主张。

🔗 **开源资源**

- 论文所列链接：<https://github.com/declare-lab/jamify> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 98. [感知与陈述证据冲突如何暴露全模态大模型的模态偏向](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-91-db6e144e8e/)

> 英文题目：*[Tri\-PvP: Exposing Modality Bias in Omni\-Modal Large Language Models through Perceptual\-Propositional Evidence Conflicts](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-91-db6e144e8e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.91/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.91.pdf)

👥 **作者与机构**

- Yen\-Ting Piao：National Taiwan University, Taipei, Taiwan
- Shu\-Yun Chen：National Taiwan University, Taipei, Taiwan
- Chin\-Hui Chu：National Taiwan University, Taipei, Taiwan
- Chun\-Wei Chen：National Taiwan University, Taipei, Taiwan
- Shih\-Yun Shan Kuan：National Taiwan University, Taipei, Taiwan
- Hung\-yi Lee：National Taiwan University, Taipei, Taiwan；NTU Artificial Intelligence Center of Research Excellence &#40;NTU AI\-CoRE&#41;
- Yun\-Nung Chen：National Taiwan University, Taipei, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 全模态大语言模型在单次前向中联合处理视觉、音频与文本，部署时三路信号常互相矛盾，模型会系统性偏向其中一路而损害可靠性。已有评测把同一模态内两种证据形式混在一起，即直接感知的感知证据与陈述句式的命题证据，前者如动物的自然照片或犬吠实录，后者如写有结论的文字卡片图像或合成语音陈述，而文本恒为命题形式。这种感知与命题配比在三模态间并不一致，使测得的视觉偏置与证据形式偏置相互混杂，无法干净归因到模态本身，这是此前路线在归因上的根本失效。

**核心思路与方法架构：** 核心直觉是固定三模态标签互斥冲突，再独立切换视觉与音频的证据形式，形成可比的反事实条件以分离两种偏置。TRI-PVP 覆盖动物、情绪、环境与音乐 4 个领域，每个领域构建 500 组标签互斥的三元组，每组在 PercI-PercA、PercI-PropA、PropI-PercA 与 PropI-PropA 四种条件下各生成 1 个样本，共 8000 个样本。感知图像与音频取自公开数据集并经可区分性筛选，命题图像经白底文字渲染生成，命题音频由模板语句经 TTS 合成，文本分支直接使用命题语句，问题采用无模态指向的开放式问法。模型自由回答由评判模型映射到 BIAS_IMAGE 等 8 类互斥标签，机理分析在冻结模型上进行，分别在线性探测中取每层最后提示词位置表征训练对数几率回归，并在对比解码中用去除图像与文本流的对数几率作干预，从而直击混杂根因。

**关键实验与核心代价：** 在 TRI-PVP 上对 5 个 OLLMs 按六种模态排序平均的模态偏置分布（%， Table 2）显示，图像偏置主导而音频偏置最弱。以 Qwen2.5 为例，同一 BIAS_IMAGE 指标从 PercI-PercA 下的 56.2% 降为 PropI-PropA 下的 24.0%，而同一 NO_BIAS 指标从 8.6% 升为 55.7%，说明命题化显著削弱图像主导并提升无偏置回答。Gemma4 呈现不对称的证据形式偏置，同一 BIAS_AUDIO 指标从 PercI-PercA 下的 0.9% 升为 PercI-PropA 下的 14.5%，同一 BIAS_TEXT 指标从 PercI-PercA 下的 22.9% 升为 PropI-PercA 下的 33.5%，即视觉偏向感知形式而音频偏向命题形式。线性探测的平衡准确率（%， chance 为 50%）显示图像偏置在最初两层内已超随机基线，Qwen2.5 在感知图像条件下峰值约 80%。作为诊断性干预，对比解码在 OMNIBENCH 多选准确率（%）上从基线解码的 38.4% 变为 37.4%，共 1142 题中 655 题预测不变，总体能力基本保持但引入残余文本偏置。代价上该解码需额外一次前向以计算去除图像与文本流的对数几率，在实现中约耗时 24 小时；基准评测在 1 张 NVIDIA H100 上约 40 分钟完成 Qwen3 全量，在 1 张 NVIDIA RTX 5090 上每模型约 1.5 小时，探测表征抽取与训练每模型约 30 分钟。

**适用边界与深读导览：** 上述结论仅在日常生活尺度、英文命题、无可靠性提示与偏置中性问题下成立，未覆盖复杂图表或科学数据，也未验证要求枚举全源或指定可信源等指令下的偏好漂移。对比解码仅在 Gemma4 上以固定系数验证，计算更贵且未根治偏置。若需深读，可对照长文中的数据集构建与评判定义、逐层探测与对比解码公式，以及按证据条件与模态排序展开的偏置分布与 OMNIBENCH 分项。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一三元组在四种感知命题条件下复用相同素材实现反事实可比，覆盖动物情绪环境音乐4域各500组共8000样本并均衡标签组合。

- 核心优势：在5个OLLMs上按六种模态排序平均并报告95%置信区间，量化图像主导与视觉偏感知音频偏命题的不对称调节效应。

- 核心优势：制定8类互斥语义匹配规则并在800个分层样本上经人工核验达97.1%一致，配套位置排序与逐层探测对照。

- 主要短板：编码器预训练目标差异解释不对称为作者推断而非因果证明，未提供表征层因果干预证据支撑该机理解释。

- 主要短板：对比解码仅在Gemma4上以固定系数验证且需额外前向并带来残余文本偏置，未做系数敏感性与多模型泛化验证。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MiuLab/Tri-PvP> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 99. [冻结大音频语言模型中按类别加权的稀疏注意力分类器](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-10-db18edbe14/)

> 英文题目：*[CALM: Class\-Conditional Sparse Attention Vectors for Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-10-db18edbe14/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination) → [模型集成](/audio-research-portal/papers/?concept=method.model-ensemble)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.4/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.10/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.10.pdf)

👥 **作者与机构**

- Videet Mehta：MIT CSAIL
- Liming Wang：MIT CSAIL
- Hilde Kuehne：Tuebingen AI Center, MIT\-IBM Watson AI Lab
- Rogerio Feris：MIT\-IBM Watson AI Lab
- James R\. Glass：MIT CSAIL
- Muhammad Jehanzeb Mirza：MIT CSAIL

📌 **核心摘要**

**问题与瓶颈：** 大型音频语言模型在音频问答等生成式任务上零样本表现较强，但在音频分类等判别式任务上常落后于专用分类器。直接用提示词解码类别易受提示设计影响，而专用模型又需要大量标注与任务训练。近期稀疏注意力向量方法从冻结模型中抽取少量注意力头做最近质心分类，并以等权多数投票聚合，在少样本下缩小了与专用系统的差距。但音频存在多事件重叠、类内类间差异大与语义线索时间模糊，不同类别依赖的判别头并不一致，等权投票会让弱头或噪声头干扰其不擅长的类别。

**核心思路与方法架构：** 与最近基线稀疏注意力向量的实质增量是将等权投票改为按类别估计每个头的可靠性并做加权软投票，把注意力头视为类别条件专家，同时保留每头类质心与稀疏选择思想。给定一条音频与包含正确标签及 3 个干扰项的多项选择提示，冻结的 Qwen2-Audio 或 Qwen2.5-Omni 语言塔输出每个注意力头的末 token 表示，其中 Qwen2-Audio 为 32 层每层 32 个头共 1024 个头且单头维度为 128，全部语言模型参数冻结而不更新。每个头内先按类内平均求质心并计算与查询的余弦相似度，再经温度系数转化为类别后验。接着用截断间隔衡量该头对真实类的置信裕量并在类内平均得到头类别可靠性，每类保留前 k 个头并经另一温度归一化为权重，在推理时对各头后验加权求和取最大类别。该过程属离线整句推理而无流式因果约束，从而让不同类别依赖不同头子集并压制不可靠头。

**关键实验与核心代价：** 在 Qwen2-Audio 的 AudioSet 上，CALM 以 59.40% 的准确率高于稀疏注意力向量的 44.88% 与零样本的 46.59%，论文报告相对等权基线提升 14.52 个百分点且相对零样本提升 12.81 个百分点，表明大而异质标签空间下类别条件加权最有效。摘要宣称音频、音视频、欺骗检测上最高分别提升 14.52、1.53 和 8.35 个绝对百分点，对应 AudioSet、VGGVideo 上 91.02% 对 89.49% 和 Qwen2.5-Omni LA-Spoof 上 81.99% 对 73.64%。在 Qwen2-Audio 的 VGGSound 上准确率为 88.15% 高于基线的 85.64%，在 Qwen2.5-Omni 的 VGGSound 上为 87.85% 高于基线的 87.11%，在 Qwen2.5-Omni 的 VGGVideo 上为 91.02% 高于基线的 89.49%，在 Qwen2.5-Omni 的 LA-Spoof 上宏平均 F1 为 81.99% 高于基线的 73.64%，而在 Qwen2-Audio 的 LA-Spoof 上为 61.10% 低于基线的 72.00%，构成二分类少样本下过拟合的负结果。关键消融显示去掉 L2 归一化后两骨干的 VGGSound 准确率分别回落至 87.03% 与 87.00%，去掉间隔可靠性后分别回落至 87.33% 与 85.52%，全局单权重在 LA-Spoof 上反而更好，而随机头在 top-k 为 5 时仅 27.35% 远低于 CALM 的 78.10%，中间稀疏度与 5-shot 至 10-shot 增益最大，伪标签变体通常低于全监督且在 Qwen2-Audio 的 LA-Spoof 上跌至 22.73%。由于任务为分类而非语音生成，论文未做人工主观听测，也未报告实时率或推理时延，仅强调冻结模型带来的最小额外开销。

**适用边界与深读导览：** 结论成立依赖于每类有约 20 个少样本可同时用于构建质心与估计可靠性，且候选集为包含真值与 3 个随机干扰项的多项选择形式，全标签空间与 10 次随机划分下的稳定性已在正文验证但提示词与干扰项分布变化仍可能影响数值。二分类欺骗检测、零样本先验较差时的伪标签自训练以及温度与稀疏度需按数据集选择是明确不适用或需正则化的场景，部署侧无延迟吞吐实测而不宜直接视为实时系统。代码已在正文脚注给出仓库链接，可对照运行复现主表与消融，欲深究间隔定义与类别条件归一化可查阅下文方法概述中的后验与权重部分及算法流程，欲核对跨骨干与全标签泛化可查阅下文实验结果中的稳定性与迁移小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：AudioSet上59.40%较等权基线44.88%提升14.52个百分点，大异质标签空间下类别条件加权优势明确。

- 核心优势：去L2与去间隔均回落且随机头top-k为5时仅27.35%远低于CALM的78.10%，直接证明成分必要性与结构化选择价值。

- 核心优势：式5至式13给出后验、截断间隔与类内归一化的完整定义，1024头冻结边界与温度网格披露清晰可核对。

- 主要短板：Qwen2-Audio的LA-Spoof上61.10%低于基线72.00%，伪标签变体更跌至22.73%，二分类少样本方差问题未解决。

- 主要短板：同一支持集复用于质心构建与可靠性估计可能引入偏差，温度与稀疏度依赖数据集选择，需正则化与更广验证。

🔗 **开源资源**

- 论文所列链接：<https://github.com/mvideet/CALM> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 100. [语义锚与语音锚如何共同支撑低资源语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1380-51009c263a/)

> 英文题目：*[Anchoring Speech with Semantics: A Multimodal Adapter Mechanism for Automatic Speech Recognition in Low\-Resource Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1380-51009c263a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.3/10 | 技术严谨 7.8/10 | 实验充分 8.2/10 | 清晰度 7.1/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1380/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1380.pdf)

👥 **作者与机构**

- Kuan\-Tang Huang：National Taiwan Normal University, Taiwan；EZAI, Taiwan
- Cheng\-Yeh Yang：National Taiwan Normal University, Taiwan
- Chien\-Chun Wang：National Taiwan Normal University, Taiwan
- Hung\-Shin Lee：National Taiwan Normal University, Taiwan
- Hsin\-Min Wang：Academia Sinica, Taiwan
- Berlin Chen：National Taiwan Normal University, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 低资源自动语音识别的输入为连续方言语音，输出为繁体中文字符序列，目标是在仅约 30 小时配对语音时仍生成准确转写。编码器侧多语言预训练可迁移部分声学表征，但当目标变体转写稀缺时，解码器缺少词汇选择、正字法惯例与意义连贯延续的监督证据。论文将此归纳为有限样本估计偏差，即稀缺转写学到的条件分布偏离真实目标分布，早期自回归位置缺少可靠历史时错误更易累积。

**核心思路与方法架构：** 与仅用翻译语义引导的 TG-ASR 相比，实质增量是增加一路可学习的语音锚点作为接地约束，并在每个解码器块以并行门控交叉注意力同时查询语义与语音证据，同时保持 Whisper 主干冻结。单条语音先经冻结的 Whisper 编码器得到语音嵌入，辅助中文翻译经冻结的 mBERT 得到词元级语义嵌入，两类锚点经多层感知机投影到解码器宽度 1024。解码器隐状态在进入原冻结自注意力之前，对每个锚点独立做交叉注意力并经双曲正切门控加权求和，再叠加门控前馈分支后送入后续结构，所有门控初始化为零使初始行为近似恒等映射。训练仅优化适配器与投影层，推理时语义锚点可由独立微调的上游语音到文本翻译模型自动生成，无需人工标准翻译。

**关键实验与核心代价：** 在 30 小时台语剧集语料 YT-THDC 与 30 小时客语受控子集 HAT 上，以字符错误率 (character error rate, CER, 越低越好 ↓) 为指标的自由解码评测显示，实用自动锚点下 SAMA-ASR 在 YT-THDC 为 23.48%，低于语义单流 TG-ASR 的 24.38% 与仅上下文基线的 33.49%，在 HAT 为 22.48%，低于 TG-ASR 的 24.97% 与基线的 27.78%。与参数高效基线 LoRA 组合后，YT-THDC 从 23.60% 变为 20.64%，HAT 从 19.30% 变为 16.82%，原文报告相对 LoRA 的降幅分别为 12.54% 与 12.85%。声学锚点消融显示，随机噪声与跨句打乱在 YT-THDC 分别恶化至 42.62% 与 45.49%，证明增益来自对齐语音而非额外容量。本研究结论完全基于 CER、翻译质量 BLEU (越高越好 ↑) 与嵌入余弦相似度，未涉及语音合成听感评测。关键代价是推理链路变长，YT-THDC 端到端实时率 (real-time factor, RTF, 越低越好 ↓) 从仅上下文的 0.216 升至自动锚点 Medium 翻译器下的 0.603，但仍低于 1.0。

**适用边界与深读导览：** 结论成立依赖成对语音与翻译数据，极低资源或弱翻译器下可能失效，例如评测时 Tiny 翻译器可跌破仅上下文基线，10 分钟配对时 YT-THDC 的 SAMA-ASR 为 65.63% 而 Self Attn. 基线为 61.32%。需区分另一设置：保留全量 30 小时训练而训练与评测均用伪翻译时，Tiny 仍为 32.56% 略优于音频基线 32.89%，Small 为 26.80%。验证限于台湾闽南语与客语两种汉语变体，多语言辅助诊断使用标准中文经机器翻译扩展，非独立部署系统。欲深究门控公式与训练目标可查阅方法概述和架构，欲核对分数据量与翻译器容量趋势可查阅实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：每解码器块前置并行门控交叉注意力同时查询语义与语音锚点，门控零初始化保留预训练通路，设计自洽可验证。

- 核心优势：保持架构与参数量不变下随机噪声与跨句打乱分别恶化至42.62%与45.49%，因果证明增益来自对齐语音而非额外容量。

- 核心优势：实用双锚点经Bisani与Ney自助法在p<0.05下显著，并系统对比音频适配、提示、语义单流与LoRA强基线。

- 主要短板：经验验证限于台湾闽南语与客语两种汉语变体，多语言分析为诊断性质，极低资源下依赖成对翻译可能失效。

- 主要短板：全文未提及代码、权重、数据集发布与演示链接，亦无可验证官方HTTPS资源URL，属闭源无承诺。

- 主要短板：未说明解码器块数、注意力头数、mBERT具体层数、数据增强方案与随机种子，复现细节存在缺口。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 101. [推理驱动的统一音频奖励模型](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-144-98f3c738ac/)

> 英文题目：*[Audio\-Reward\-R1: Reasoning Reward Model for Unified Audio Understanding and Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-144-98f3c738ac/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 8.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.144/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.144.pdf)

👥 **作者与机构**

- Hao Gu：Tencent Inc\.
- Xiaocheng Yang：Tencent Inc\.
- Jinyang Wu：Department of Automation, Tsinghua University
- Hongbo Zhao：University of Chinese Academy of Sciences
- Yunzhe Hao：Tencent Inc\.
- Songcheng Xu：Tencent Inc\.
- Ye Bai：Tencent Inc\.
- Zhao You：Tencent Inc\.
- Shidong Shang：Tencent Inc\.

📌 **核心摘要**

**问题与瓶颈：** 音频理解偏好以音频片段加问题为输入，需比较两段文本回答的优劣，音频生成偏好以文本提示为输入，需比较两段生成音频的优劣。现有音频奖励建模多用提示工程输出标量分数或排序，或用轻量奖励头直接回归分数，缺少可核查的中间推理，难以解释判断依据。已有推理式奖励工作多局限于语音自然度或音频质量等窄场景，且常把标准答案直接喂给教师模型生成解释，易形成事后辩解，维度推理与最终判断之间缺乏一致性约束。

**核心思路与方法架构：** 与最接近的单任务直接打分基线相比，增量在于统一音频理解偏好与音频生成偏好的维度级结构化推理，并以冷启动监督微调加可验证奖励强化学习两阶段训练。对单条样本，模型接收上下文加两个候选的三元组，冷启动阶段在推理增强集上学习生成包含维度比较理由、维度胜者与总结的推理轨迹加最终判断，输出以 `<think>` 包裹推理、以 `<answer>` 包裹二选一结论。音频理解偏好固定考察提示遵循、声学 grounded 与全面性，音频生成偏好固定考察提示遵循、音频质量与声学细节，三维度并行分析后再汇总为总体偏好。随后在全量训练集上以组相对策略优化采样 8 个候选轨迹，用格式奖励、准确率奖励与细粒度维度一致奖励加权求和引导更新，权重默认均为 0.2，直击无中间监督与推理不一致的根因。

**关键实验与核心代价：** 在 Audio-Reward-Bench 上，音频理解偏好的 F-score 从 Gemini-3-pro-preview 的 86.15% 提升至 Audio-Reward-R1 的 87.90%，音频生成偏好的 F-score 从 78.60% 提升至 80.10%，均高于最强闭源基线与全部 14 个零样本基线。统一训练在监督微调加强化学习下音频理解偏好总体准确率达 87.90%，高于仅训练音频理解偏好的 86.75%，音频生成偏好总体准确率达 80.10%，高于仅训练音频生成偏好的 79.70%。代价与增益方面，监督微调基线的音频生成偏好总体准确率为 72.90%，在同域数据上继续强化学习后变为 77.00%，在全量数据上达到 80.10%，细粒度权重取 0.2 时最优而取 0.4 时音频理解偏好回落至 86.25%，推理时采样 32 个候选的 Pass@k 准确率在音频理解偏好达 94.95% 而在音频生成偏好达 82.00%。该评测为偏好判断准确率而非 MOS 或 UTMOS 等听感分数，基准标签经双人校验但未报告人工听测与显著性检验。

**适用边界与深读导览：** 结论仅在固定三维度、成对二选一与同源过滤池划分下成立，未覆盖开放准则、上下文相关偏好与跨分布音频场景，也未实测延迟与部署成本。欲深究可验证奖励构成与组相对策略优化目标可查方法章节公式，统一训练、数据配比与权重敏感性可查实验章节消融表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冷启动监督微调加三项可验证奖励与组相对策略优化的双阶段设计自洽完整。

- 核心优势：在自建基准上同时超越基座与最强开源推理及最强闭源的偏好判断准确率。

- 核心优势：留出基准含2000与1000实例且标签均衡并经双人核查划分明确。

- 主要短板：训练与评测同源且经同一教师过滤蒸馏并对多音频用拼接替代致比较条件欠对等。

- 主要短板：正文写DAll而表格写DTrain且表1生成偏好行排版缺值表明校对不足。

- 主要短板：仅公开代码链接而未提及模型权重与数据集且自动探测未完成文件核验。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ucas-hao/audio_reward_r1> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 102. [口语对话状态追踪的音频核验裁决解读](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1759-e0dbbde44d/)

> 英文题目：*[AVERT: Audio\-Verified Adjudication for Spoken Dialogue State Tracking](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1759-e0dbbde44d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination) → [模型集成](/audio-research-portal/papers/?concept=method.model-ensemble)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 7.6/10 | 实验充分 6.7/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1759/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1759.pdf)

👥 **作者与机构**

- Chunggi Lee：Harvard University, Cambridge, Massachusetts, USA
- Hanspeter Pfister：Harvard University, Cambridge, Massachusetts, USA

📌 **核心摘要**

**问题与瓶颈：** 口语对话状态跟踪以当前轮语音与历史文本为输入，输出累积对话状态即槽位与取值集合，以联合目标准确率（joint goal accuracy，JGA）衡量整轮完全正确的比例。自动语音识别（automatic speech recognition，ASR）错误集中在实体取值且跨轮持续存在，使任务兼具从语音恢复状态与修正累积错误的双重性质。已有强逐轮文本编辑器可修正多数文本可见错误，但仅见累积转写文本，仍留下三类可挽回错误：跨轮预测不一致的取值、被遗漏的槽位与音频不支持的取值。端到端语音大语言模型虽消费音频却不按取值逐项核验，因而缺乏以音频裁决结构化候选的机制。

**核心思路与方法架构：** AVERT 的直觉是保留基座与编辑器不动，新增按取值打分的音频核验与分槽裁决。以论文示例说明：用户请求中包含剑桥与莱斯特等地名，基座将莱斯特听错并形成初版状态，编辑器因无音频证据无法从文本修复。AVERT 从基座 R 与编辑器 E 的历史预测收集候选集合，以音频加权一致性计分排序，并以首词面佐证门决定是否允许插入或替换。验证器复用冻结的语音编码器与连接器，以单查询注意力池化得到音频向量，拼接槽位嵌入与取值均值嵌入后经三层多层感知机输出支持概率，仅训练池化、嵌入与多层感知机。投票、补全与替换三算子按开发集选定的槽位子集与阈值执行，历史保持文本而音频上下文不随轮数增长，评估采用严格因果逐轮方式。

**关键实验与核心代价：** 在 SpokenWOZ 测试集严格因果评估与命名实体模糊匹配下，以 JGA（%）为指标，基座 R 为 33.04，编辑器 E 为 38.34，AVERT 达到 40.13，高于编辑器 E，对应原文表中的 +1.79 增量。同一设置下 1B 量级最强可比基线 El Ghazal 等人全量口语历史系统为 39.32，AVERT 的 40.13 高于该基线，但 AVERT 使用两个 1B 解码器而非一个因而容量不对等，9B 系统更高但参数量大一个数量级而不直接可比。消融显示去除验证器回落至 39.74，验证器增益为 0.40，配对自助法 95% 置信区间为 [+0.08，+0.71]，p = 0.016，去除佐证门则降至 38.95，相对增益随轮次增大，从 1-5 轮的 +0.6% 升至 31 轮以上的 +19.4%。代价是容量翻倍与流水线耗时，单张 A100 上 R 为 2,558 ms，E 为 1,534 ms，验证器为 56 ms，合计 4,148 ms，峰值显存约 11.8 GB，验证器约占基座时延的 2%。

**适用边界与深读导览：** 结论成立依赖 SpokenWOZ 槽位体系与开发集选定的分槽子集及阈值，仅验证 1B 骨干，未检验零样本迁移，且仅 21.0% 错误取值能在累积自识别转写中找到字面佐证，其余需更强语音接地。长对话与数字类槽位获益最大，分类与布尔槽位若无限制投票反而会被改错。欲深究加权计分与验证器结构可查阅下方方法概述和架构对应公式，欲核对算子叠加与分槽消融可查阅实验结果表格与分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结基座R与编辑器E不动，仅训练注意力池化与三层MLP验证器实现取值级音频裁决机制。

- 核心优势：在SpokenWOZ严格因果评估下以直接信号消融与配对自助统计检验验证验证器与佐证门贡献。

- 核心优势：在单张A100实测三阶段延迟与显存，验证器仅占基座时延约2%且音频上下文不随轮数增长。

- 主要短板：40.13使用两个1B解码器对比单个1B解码器的39.32基线容量不对等，易被误读为同容量最优。

- 主要短板：仅21.0%错误可被累积自识别转写佐证且补全致精确率94.51降至93.82幻觉增加6.2%，其余79%需更强接地。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 103. [参考偏差下的音频描述评测诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1942-34dc48e340/)

> 英文题目：*[Evaluating the Evaluators: A Systematic Analysis of Reference Bias in Audio Captioning Metrics](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1942-34dc48e340/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.4/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1942/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1942.pdf)

👥 **作者与机构**

- Jaeheon Sim：Interdisciplinary Program in Artificial Intelligence, Seoul National University
- Kyogu Lee：Interdisciplinary Program in Artificial Intelligence, Seoul National University；Department of Intelligence and Information, Seoul National University；Artificial Intelligence Institute, Seoul National University

📌 **核心摘要**

**问题与瓶颈：** 自动音频字幕生成以音频录音为输入，以自由文本描述为输出，需刻画声事件内容及其时间展开与上下文关系。当前评测沿用机器翻译与图像字幕的参照比较范式，隐含假设有限参照集合可代表有效描述空间，而音频与语言天然存在多对多对应，同一录音可被词形差异大但语义等价的方式准确描述。Clotho 与 AudioCaps 每段音频仅提供 5 条独立英文标注，单片段留一互评已显示 5 条人工字幕得分剧烈波动，说明不稳定性先于任何模型输出存在。

**核心思路与方法架构：** 与提出单一新分数不同，本文贡献在于组合可复用的诊断协议，保留 13 个已有指标作为被测对象，新增校准、复制探针与扰动对照三类检验。沿 Clotho 样本追踪，1,045 个评估片段各附 5 条人工字幕，留一协议轮流取 1 条为候选、其余 4 条为参照，共得到 5,225 个评测实例，AudioCaps 以 812 个片段得到 4,060 个实例作跨数据集复现。条件变分自编码器以 BEATs 音频编码与句法树风格编码为条件，经 Transformer 解码器对同一音频采样 16 种隐风格向量生成多样候选，并以无隐路径的确定性过拟合基线对照，检验分数提升是否跟随表层复制，扰动阶段对每条人工字幕穷举每个词位，分别执行无意义串替换、基于 WordNet 与 RoBERTa 上下文排序的同义词替换及相邻词交换，在 Clotho 产生 59,142 个非词对与 53,917 个交换对，所有扰动以配对百分比下降度量反应，并复测音频条件评估器，CLAP 以 MS-CLAP 为主并用 LAION-CLAP 交叉验证。

**关键实验与核心代价：** 留一校准显示有效人工字幕得分远低于理论上限，Clotho 上 BLEU-4 均值为 0.234、CIDEr-D 均值为 0.916，而 CLAP 音频相似度均值仅为 0.491。受控生成中确定性过拟合基线 BLEU-4 为 0.387，已高于人工基线 0.234，CVAE 均值达 0.513、最优达 0.919，CIDEr-D 均值达 1.471、最优达 2.621，但三者 CLAP 音频相似度依次为 0.492、0.496 与 0.491，几乎相同，证明参照分数增益跟踪表层复制而非声学接地。Clotho 扰动显示 BLEU-4 同义词下降 28.26% 对非词 27.66%，CIDEr-D 为 35.96% 对 37.65%，而 FENSE 同义词仅 3.86% 而交换为 5.36%，SBERT 相似度为 3.85% 对 0.62%，CLAP 音频相似度为 0.37% 对 -0.61%，AudioCaps 上 BLEU-4 与 CIDEr-D 同义词下降 24.87% 与 36.74% 复现同族模式，CAF-Score 同义词下降 3.49% 而交换为 2.12%，FLEUR 同义词为 3.68%、交换为 2.71% 而非词达 17.58%。消融层面的代价是三种能力无法兼得，嵌入与音频接地指标容忍同义改写却对局部词序近乎失明，而 n-gram 指标对词序敏感却把同义改写罚得与无意义破坏相当。作为纯诊断工作，本文不训练新指标而对 13 个已有指标与 CLAP 分支采用冻结推理，CVAE 仅作故意过拟合探针，实际计算是在单块 NVIDIA GPU 上完成 CVAE 与已有指标实验，AF3 推理分片到 2 块 RTX 3090，评测按 1,045 与 128 分批以适配显存并对 SPICE 单样本失败做逐样本回退与 JSON 缓存。

**适用边界与深读导览：** 结论成立前提是英文通用领域短字幕、每段 5 参照与单词元扰动，未覆盖其他语言、专用声学域、长描述或短语级改写，且自动同义词不保证语义有效，MS-CLAP 部分训练于 AudioCaps 故第二数据集仅为行为复现而非分布外泛化证据。论文因此不主张已解决替代指标，仅提出声学接地、对有效词形变化容忍、对局部词序敏感三项需联合满足的要求，需深究留一分布、扰动全表、CVAE 采样实例与 CAF-Score 实现可查阅下方方法、实验与附录对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Clotho5225与AudioCaps4060留一校准及59k级扰动对量化参照偏差，三族指标行为差异可核对。

- 核心优势：确定性过拟合基线对照CVAE十六采样与MS-LAION双CLAP交叉验证，有效分离表层复制与声学接地效应。

- 主要短板：诊断未建立与整体人工判断的相关性且未做真人听测，主客观一致性无从判断。

- 主要短板：主MS-CLAP部分训练于AudioCaps，第二数据集仅为行为复现而非分布外泛化证据。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Roasters/aac-metric-eval> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 104. [动态声源的身份时间与空间如何绑定推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2043-af8f8eb9db/)

> 英文题目：*[Spatio\-Temporal Audio Language Modeling for Dynamic Sound Sources](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2043-af8f8eb9db/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2043/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2043.pdf)

👥 **作者与机构**

- Oh Hyun\-Bin：POSTECH
- Kazuki Shimada：Sony AI
- Yuhta Takida：Sony AI
- Kim Sung\-Bin：POSTECH
- Toshimitsu Uesaka：Sony AI
- Takashi Shibuya：Sony AI
- Kyeongyoon Lee：Sungkyunkwan University
- Tae\-Hyun Oh：KAIST
- Yuki Mitsufuji：Sony AI；Sony Group Corporation

📌 **核心摘要**

**问题与瓶颈：** 日常听觉中的声音兼具语义身份、位置、距离与运动轨迹，而现有音频语言模型多将 10 秒片段压缩为全局事件标签或描述，丢失了声源在何时处于何处、是否移动以及距离如何变化等信息。与之互补的声事件定位与检测模型能估计时变方向与活动，却受限于较小的事件词表，难以支撑 AudioSet 规模的开放语言推理。先前双耳空间问答与静态一阶 Ambisonic 理解工作多停留于片段级或静态位置，未显式暴露时间分辨的轨迹，因而无法回答命名事件在特定时刻的方位、运动方向变化或两条轨迹之间的关系。

**核心思路与方法架构：** 与最接近的静态空间编码器相比，本文的增量是保留语义的同时增加时间分辨的轨迹分支，并以 41 个音频词元将二者同时暴露给大语言模型。具体而言，10 秒 32 kHz 一阶 Ambisonic 波形经短时傅里叶变换与 128 维对数梅尔谱和三维强度向量特征处理，形成七通道时频输入，再经 3×3 卷积融合与音频频谱 Transformer 建模。末层分块序列经频率平均与插值得到 40 个 250 ms 时间仓的有序表示，再经轻量时间自注意力与逐仓活动对数几率、方向向量与对数距离头输出轨迹。编码器训练分三阶段并以冻结语义教师蒸馏保持识别，问答微调时冻结编码器与 OLMo2-7B-Instruct 基座，仅更新两层多层感知机连接器与 LoRA 适配器，并按单源感知、双源感知与接地、组合推理组织课程，训练池分别为 216K、516K 与 734K 问答对。

**关键实验与核心代价：** 在单源动态编码器评测中，ST-Audio Encoder 的语义平均精度均值（mean average precision，mAP）为 62.8，高于 PSELDNets 扩展基线的 29.7 与静态裁剪基线的 45.2，距离平均绝对误差（mean absolute error，MAE）为 0.32 m，优于基线的 0.38 m 与 0.64 m，而到达方向（direction of arrival，DoA）平均误差为 13.8°，略高于 PSELDNets 的 13.7°，全轨迹准确率（Trajectory Accuracy，Traj. Acc）@20° 为 62.3，与基线的 61.4 相当。在 Type A 单源问答中，ST-AudioLM 的事件检测 mAP 为 27.6，高于同词元接口静态基线的 25.3，方位准确率为 81.6，高于基线的 71.4，方位变化准确率为 91.1，高于基线的 78.4。在 Type C 组合推理中，平均准确率为 67.5，高于静态基线的 63.3 与定位基线的 62.7，其中时间关系变化为 86.0，略低于定位基线的 86.3，跨源轨迹关系为 60.6，高于静态基线的 54.3 与定位基线的 51.4。在真实录音 STAR-Bench 零样本评测中，总体准确率为 50.4，高于 Spatial-Omni 的 42.8，轨迹类为 60.0，高于对比模型的 26.7 与 10.0。主要代价是语义蒸馏将 mAP 从 51.0 提升至 62.8，同时 DoA 误差从 12.2° 回升至 13.8°，轨迹准确率从 73.0 回落至 62.3，且运动条件空间关系仅为 55.8，略高于 50.0 的随机水平。

**适用边界与深读导览：** 上述结论成立于室内同房间、1 源或 2 源、10 秒受控轨迹、0.5 m 距离分箱划分之下，动态渲染为分仓静态一阶 Ambisonic 房间脉冲响应加 50 ms 交叉淡化，最大径向速度为 0.28 m/s，对应的多普勒频移低于 0.1%，未覆盖室外混响、密集混合、同类多源歧义、声源进出、暂停加速与高速掠过等情形。STARSS23 迁移的 mAP 按 13 类计算，与 355 类 AudioSet mAP 不可直接比较。若需复现公式与消融细节，可查阅长文方法概述中的状态定义与损失权重，以及实验结果中的编码器、课程与真实迁移表格。本研究无人工主观听感评分，全部为问答准确率与定位误差等客观指标。

⚖️ **评分说明**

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

🔗 **开源资源**

- 论文所列链接：<https://st-audiolm.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 105. [多语言语音知识评测 mPhonBench 的任务设计与实测结论](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2456-d55acee604/)

> 英文题目：*[mPhonBench: Evaluating LLMs On Multilingual Phonology](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2456-d55acee604/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 7.2/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2456/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2456.pdf)

👥 **作者与机构**

- Lennart Keller：Center for Artificial Intelligence and Data Science, University of Würzburg
- Goran Glavaš：Center for Artificial Intelligence and Data Science, University of Würzburg

📌 **核心摘要**

**问题与瓶颈：** 音系能力指从表层字形推断底层发音，例如将正字法词形映射为国际音标（International Phonetic Alphabet, IPA）转写或反向还原，以及从读音计数音素与音节、辨识语言和切分语流。纯文本大语言模型（Large Language Model, LLM）未接受专用语音监督，仅从文本学习正字法表层，而同一字形序列在不同语言中发音各异，低资源语言样本稀少，子词切分遮蔽音系规律。记忆与泛化的边界不清，语音编码器表征与文本习得的音系知识如何对齐亦不明，既有评测多限于英语，难以判断能力是否跨语言与跨文字系统成立。

**核心思路与方法架构：** 与最接近的英语 PhonologyBench 和面向专用识别器的 PRiSM 相比，本文增量在于以文本为中心统一 9 项文本任务并配对词级语音音素识别（phone recognition, PR），覆盖 58 种语言和 19 种文字系统，共 452,996 个样本，其中英语、葡萄牙语和孟加拉语各含两种方言变体，切分任务另扩至共 69 种语言。以德语词 Schnee 为例，输入为正字法字符串，模型需输出宽式 IPA 转写 /ʃneː/，评测以音素特征错误率（Phonetic Feature Error Rate, PFER，越低越好 ↓）度量发音特征距离。数据链路由 WikiPron 词对经宽式 IPA（Broad IPA, BIPA）归一化与过滤派生真实字素到音素转换（grapheme-to-phoneme conversion, G2P）、音素到字素转换（phoneme-to-grapheme conversion, P2G）、合成伪词转导、音素与音节计数、伪转写辨别、语言辨识和语流切分，以及多说话人语料（Multilingual Spoken Words Corpus, MSWC）音频配对的 PR。所有模型参数冻结，仅以零样本、1 例和 5 例示例、零样本推理链、有无维基百科语音学描述做离线评测，采用贪婪解码与 vLLM 推理，不更新权重，直击记忆依赖与跨模态对齐根因。

**关键实验与核心代价：** 零样本下两强交替领先，例如 G2P 的 PFER 为 gemma-4-31B-it 0.075，低于 gpt-oss-120b 的 0.077，而 P2G、合成转导与计数任务多由 gpt-oss-120b 占优。在 WikiPron 未参与 CharsiuG2P 训练的子集上，G2P 的 PFER 为 gemma-4 系列在支持语言上 0.051，低于专用模型 CharsiuG2P 的 0.053，在不支持语言上 0.095，低于 CharsiuG2P 的 0.264，显示更平缓的跨语言退化。语言资源度以 FineWeb-2 词数为代理，零样本综合 z 分数与其相关系数为 0.52，而 5 例提示相对零样本的增益与其相关系数为 -0.31，表明示例可部分补偿低资源劣势。词级 PR 上，最佳语音增强模型 gemma-4-E4B-it 的 PFER 为 0.198，接近专用基线 Wav2Vec2-XLSR 的 0.194，低于 ZIPA 的 0.233 和 POWSM 的 0.396，但同词 G2P 误差明显更低，且语音示例与推理链多使 PR 恶化，如 gemma-4-E2B-it 从零样本 0.281 升至 5 例 1.394。主要代价为约 2,500 个 H100 GPU 小时的评测开销，Qwen3.5 推理变体出现非平凡退化回答，GPT-OSS-20B 零样本失败率较高，均以惩罚分保留以保可比性。

**适用边界与深读导览：** 上述结论仅在宽式 IPA 显式转写、词级朗读式语音与维基百科文本覆盖范围内成立，未覆盖自发语音、韵律与诗歌惯例等隐式音系知识，合成伪词缺乏高层音节合法性约束，音频与转写配对亦存在口音偏差。正字法对照任务系统性更易，如正字法切分 F1 普遍高于音素切分约 0.2 至 0.4，说明音素输入本身构成主要难度。需复核归一化与过滤细节可查附录 A，伪词构造与切分语音化器对比可查附录 B 与附录 C，逐提示与逐语言数值可查附录 I 至附录 M 的完整表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：覆盖58种语言19种文字系统共452,996样本的十任务统一评测框架，超越既有英语局限。

- 核心优势：以BIPA归一化过滤与对齐重组伪词及正字法对照分离记忆与泛化，管线完整可核对。

- 核心优势：在未参与训练子集上对比CharsiuG2P等专用基线并配对同词G2P与PR揭示跨模态差距。

- 主要短板：维基百科音系文章为实时抓取未冻结版本，影响ZS+R+C可比性与复现稳定性。

- 主要短板：资源度仅以FineWeb-2词数代理未控制音系复杂度，且惩罚分保留退化回答可能压缩真实差距。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 106. [跨越文本视频音频的多文档事件抽取与共指：M3EC 基准与自动标注流程](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2502-30aec76c2b/)

> 英文题目：*[M3EC: A Multimodal Multidocument Benchmark for Event Extraction and Event Coreference Resolution](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2502-30aec76c2b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 8.1/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 7.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2502/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2502.pdf)

👥 **作者与机构**

- Zaber Ibn Abdul Hakim：Department of Computer Science, Virginia Tech
- Najibul Haque Sarker：Department of Computer Science, Virginia Tech
- Aafiya Hussain：Department of Computer Science, Virginia Tech
- Hani Alomari：Department of Computer Science, Virginia Tech
- Alvi Md Ishmam：Department of Computer Science, Virginia Tech
- Ali Asgarov：Department of Computer Science, Virginia Tech
- Chia\-Wei Tang：Department of Computer Science, Virginia Tech
- Chris Thomas：Department of Computer Science, Virginia Tech

📌 **核心摘要**

**问题与瓶颈：** 输入为新闻簇 C = {D1, ..., DN}，包含文本文章、视频与音频文档，输出为全部文档中的事件集合与簇内每对事件的二值共指标签。每个事件表示为三元组 e = (l, t, p)，其中 l 为定位，t 为触发词，p 为实体富集短语，文本用词符起止定位，视频与音频用时间区间 (ts, te) 定位。既有工作或限定单文档，或限定预定义图文对，或只做定位而不跨文档链接，或采用固定窄本体，无法同时支持文本间、视频间、音频间与三组跨模态共指。触发词相同但实体、地点或时间冲突的事件属于不同实例，仅凭表面相似无法判定，而多模态大语言模型 (LLM) 的对齐训练优化发生什么而非何时发生，导致时序幻觉与时间戳漂移，这是跨模态跨文档推理的根本困难。

**核心思路与方法架构：** 核心直觉是以事件验证图与团约束构建异构新闻簇，并以开放触发词加全局实体短语实现模态无关比较，保留 ACE 式规则而不固定本体。文本分支全文抽取触发词并经 PropBank、NomBank 与 VerbNet 过滤后抽取全局实体合成 p，视频分支经稠密描述、查询改写、CG-DETR 检索、视频语言模型 (VLM) 复核与交并比 (IoU) 不小于 0.9 合并，音频分支区分 Whisper 转写语音事件与 10 秒窗背景音事件并做环境音过滤与视觉交叉验证。共指阶段对六种模态组合统一比较短语，微调以低秩自适应 (QLoRA) 更新 Qwen2.5-Omni-7B，跨度定位与词元生成解耦，推理仍逐文档增量处理。

**关键实验与核心代价：** 在 AI 辅助集上，视频与音频 F1 均在时序 IoU 阈值 0.30 至 0.60 上平均，SpanQwen 视频 F1 为 32.21，高于同骨干零样本 Qwen2.5-Omni-7B 的 0.00，也高于同骨干自回归微调 AutoregQwen 的 3.17。同一设置下 SpanQwen 音频 F1 为 20.57，高于同骨干零样本的 0.00 与 AutoregQwen 的 3.42，人类集趋势一致，SpanQwen 视频为 35.13，高于零样本的 0.00 与 AutoregQwen 的 4.26。端到端共指以 CoNLL F1 计，AI 辅助集上 SpanQwen 为 55.05，高于零样本同骨干的 8.92 与 AutoregQwen 的 24.88，人类集上为 56.18，高于零样本的 9.55 与 AutoregQwen 的 23.41，而银标签上限在 AI 辅助集为 63.11。管线消融显示视频分段验证与区间合并使 F1 从 72.03 变为 80.00，背景音环境过滤与视觉验证使 F1 从 59.19 变为 82.35 且精度从 45.20 变为 84.50。代价为银标签生成约 500 小时推理，SpanQwen 微调约 40 小时而 AutoregQwen 约 8 小时，均在 4 张 NVIDIA H200 GPU 上完成 1 个轮次。

**适用边界与深读导览：** 结论在英语新闻簇、依赖编辑故事线补充命名实体、离线增量管线与大语言模型语义裁判条件下成立，未覆盖无故事线视频、多语言与整簇联合推理场景。盲标研究显示发布金标与独立从零标注在事件上 F1 为 96.26，在共指上 F1 为 84.11，锚定效应较小但共指盲标仅覆盖单个簇，因而精度外推需谨慎。深读可查下方评测章节的三元组定义、贪心匹配与多 IoU 平均，以及实验与附录表格中的跨度头设计与六对模态分解及消融细节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次同时支持文本视频音频三模态簇级多文档抽取与六类共指的大规模基准构建。

- 核心优势：触发词覆盖PropBank50.77% NomBank85.98% VerbNet81.41%远超GLEN等先前数据集。

- 核心优势：SpanQwen视频32.21高于同骨干零样本0.00与自回归微调3.17，音频20.57高于零样本0.00与自回归3.42且端到端CoNLL达55.05。

- 主要短板：训练与预训练重叠无法做文档级污染分析且视频实体依赖编辑故事线无故事线时质量下降。

- 主要短板：语义裁判精度81.0%召回94.0%呈过预测偏置且银链接7277降至4459存在过度链接问题。

- 主要短板：盲标仅两簇事件与单簇共指呈指示性而非决定性且未发布原始音视频仅给URL影响精确复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 107. [仅用文本适配预训练语音识别：WhisTLE 的深层潜状态监督](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2516-85e1354921/)

> 英文题目：*[WhisTLE: Deeply Supervised, Text\-Only Domain Adaptation for Small Pretrained Speech Recognition Transformers](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2516-85e1354921/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2516/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2516.pdf)

👥 **作者与机构**

- Akshat Pandey：Comcast, Speech AI, Washington, D\.C\., USA
- Karun Kumar：Comcast, Speech AI, Washington, D\.C\., USA
- Raphael Tang：University College London, Department of Computer Science, London, UK

📌 **核心摘要**

**问题与瓶颈：** 预训练编码器解码器自动语音识别模型以语音波形为输入，以词序列为输出，在大规模语音文本对上训练后仍难以处理目标域新词与新表达。实际部署同时受三重约束，目标域难以采集语音而只能使用纯文本适应，部署要求模型小于 1-2B 参数而无法使用语音大语言模型，从预训练模型出发也无法采用需从零训练的新架构。已有浅融合与深融合及内部语言模型估计依赖外部语言模型在解码期组合分数，对未见字形泛化不足，文本到语音合成仅提供输入输出监督而未约束模型内部状态如何适应。

**核心思路与方法架构：** 与最接近的合成音频再微调整机不同，本文增量在于增加深层潜变量监督，直接从文本预测编码器输出并以此微调解码器，保留原始编码器结构与推理流程。以一条目标域文本为例，文本经嵌入与转置一维卷积上采样后进入三层一维卷积编码器得到潜变量，再经四层卷积解码器重构出近似 Whisper 编码器输出的连续表示，该表示替代真实语音编码送入解码器计算负对数似然损失。文本到潜变量编码器采用卷积变分自编码器并带残差连接，Whisper Medium 对应约 91M 参数而 Whisper Large 对应约 104M 参数，适配时该模块与原始编码器冻结而仅更新解码器，推理时丢弃该模块并恢复原始编码器故无额外运行时分支，训练中每 1 步纯文本训练搭配 2 步域内语音文本训练以避免灾难性遗忘，也可与合成音频混合训练。

**关键实验与核心代价：** 在以 CommonVoice 为域内、4 个域外数据集为测试的 Whisper Large 实验中，词错率（word error rate, WER ↓，越低越好）从无适应的 14.6 变为文本到潜变量与合成联合的 2.5，低于单独前者的 9.5 与单独后者的 11.8，同一设置下 ST-AEDS 上从 6.4 变为 6.9 而合成单独为 2.8，显示增益具数据集差异。跨 4 个域外数据集、2 个域内数据集与 4 个模型的汇总显示，单独文本到潜变量在 32 种情形中 28 种改善且平均相对 WER 下降 22%，单独或组合在 144 种情形中 116 种改善且平均额外 WER 下降 15%，与合成联合平均相对 WER 降低摘要报告为 49%、正文贡献处报告为 49.0% 并在 112 种情形中 100 种超过全部非 WhisTLE 基线。本任务以转写准确性为目标，未涉及主观听感评价，故无平均意见分比较。关键消融表明两者叠加平均增益为 1.64 个点，接近两者单独差距 1.60 个点的复合效应，线性混合效应分析中文本到潜变量系数为 -0.057 与 -0.034 对应 -5.7 与 -3.4 个点且 p 小于 0.05 而交互项不显著，代价是编码器训练约 12 小时与 7 小时及合成音频生成约 6 小时与 5.5 小时，浅融合与深融合平均相对恶化 76% 与 114%。

**适用边界与深读导览：** 结论在英语美音与英音的 6 个数据集及编码器解码器结构上成立，依赖足够大的解码器与部分域内语音文本数据，且需为每种识别系统单独训练文本到潜变量模块，未验证无解码器的连接时序分类模型、非英语口音及十亿级语言模型作外部融合时的表现。推理零开销的结论仅指丢弃模块后的标准解码，未提供实测延迟与吞吐数据。对应变分自编码器掩蔽与非掩蔽重构加权及散度正则公式、冻结与更新边界和组合消融细节见下方方法概述和架构、细节详述与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Whisper Large上TLE+TTS在EMNS从14.6降至2.5，汇总平均相对降低49%并在112种情形中100种超过全部非WhisTLE基线。

- 核心优势：跨4域外×2域内×4模型的144种中116种改善，80种可比中69种叠加改善且配对自助法95%显著、LME系数p小于0.05。

- 核心优势：推理丢弃适配模块恢复原始编码器加解码器标准流程，TLE训练100K步批量4句快于合成系统的160K步批量48句。

- 主要短板：全部主表均为种子33的单次运行，未报告多次重复均值与置信区间，15种回退归因稳健性待多种子验证。

- 主要短板：推理零开销仅为丢弃模块后的结构性结论，未提供实测RTF、前瞻延迟、吞吐与硬件规格数据支撑。

- 主要短板：仅验证美国与英国英语，需为每种识别系统单独训练适配器且需部分域内语音文本对，ST-AEDS上联合差于单独合成。

🔗 **开源资源**

- 论文所列链接：<https://github.com/akshat0123/WhisTLE> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 108. [提交阶段接纳系数：面向持续语音识别的低秩更新持久化抉择](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2631-f97188997d/)

> 英文题目：*[HarmoLoRA: Commit\-Stage Update Admission in Low\-Rank Adaptation for Continual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2631-f97188997d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[持续学习](/audio-research-portal/papers/?concept=method.continual)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 8.2/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2631/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2631.pdf)

👥 **作者与机构**

- Ye\-Eun Ko：Hanyang University, Seoul, Republic of Korea
- Ji\-Eun Choi：Hanyang University, Seoul, Republic of Korea
- Dong\-Hyun Kim：Hanyang University, Seoul, Republic of Korea
- Joon\-Hyuk Chang：Hanyang University, Seoul, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 本文研究无回放持续自动语音识别，输入为按领域依次到达的语音与转写对，输出为服务全部已见领域的单一合并识别模型，且适配时只能使用当前领域数据，推理时不提供任务标识也不做分支路由。各领域共享音素结构、转写目标与解码侧子词空间，却在说话人、通道、噪声、说话风格与词汇覆盖上存在差异。直接把每轮低秩适应（Low-Rank Adaptation, LoRA）更新全部累加，默认所有更新相互兼容，容易覆盖此前有用的识别行为而产生灾难性遗忘。已有持续低秩适应多在训练阶段加正交或抗干扰约束，缺少对训练完成后应将多少残差信息写入持久模型的提交阶段决策。

**核心思路与方法架构：** 与直接累加原始更新的最接近基线相比，本文增量在于训练后把已训更新分解为历史跨度分量与残差分量，并只在秩约束实现后的候选上做最小残差准入选择，其余训练流程保持不变。单条样本先经冻结的 Whisper small 主干前向，当前任务在注意力投影上挂接秩为 4 的新鲜 LoRA 分支并仅用当前领域数据训练，得到原始有效更新。系统把该更新与已提交更新向量化并拼接，用格拉姆矩阵伪逆求历史跨度投影，构造候选向量与层级矩阵，再对每层做截断奇异值分解回到原始秩类，经临时合并后用当前任务合并验证损失做字典序约束选择，把最小残差且损失接近最优的候选写入单一持久检查点，全程无需回放、标识、路由或门控。

**关键实验与核心代价：** 在 LibriSpeech-other、CHiME3 与 TED2 构成的 3 个三领域顺序上，以词错率 WER（词错率，越低越好 ↓）为指标，HarmoLoRA 的终态 Last WER 分别为 12.50%、12.77% 与 12.97%，低于各顺序下最强非本文基线的 13.60%、13.57% 与 13.20%，轨迹平均 Avg WER 也同时最低，分别为 15.56%、14.60% 与 17.39%。其中顺序 2 最强的 13.57% 来自 L2P，顺序 3 最强的 13.20% 来自 EWC，但原文明确 L2P 为任务无关提示选择的参考，不与单模型约束直接可比。三顺序平均的 WER 空间后向迁移 BWT 为 0.08，遗忘为 0.65，均为同期最好，6 领域长流顺序 4 的 Last WER 为 13.68%，Avg WER 为 15.63%，同样领先并列最优保持。本研究以可核对的 WER 为主，未涉及人工主观平均意见分听测，也未使用神经代理指标替代。关键诊断显示残差范数封顶对照终态更差，秩约束实现相对误差仅为 10-2 量级，而候选损失表证实 CHiME3 在最小损失 0.75 处选择了更小的 0.50，训练代价为单张 NVIDIA RTX A6000 GPU 上每任务约 0.5 小时，原文未报告实时率或推理时延实测。

**适用边界与深读导览：** 结论仅在无回放单模型部署约束、Whisper small 注意力投影秩为 4、残差网格为 6 点与容差为 0.1 的条件下成立，附录 A.7 至 A.12 的容差、网格、阶段、循环与近年方法比较均切换为秩为 8，不可与主秩为 4 结果直接混比。长流顺序 4 在原文中定位为诊断而非主证据，且 Whisper 预训练语料构成不公开而无法排除对公开评测语料的先验接触。部署时仍需考虑敏感语音留存与转写错误下游影响，方法本身不提供对历史任务单调不遗忘的保证。欲深究投影伪逆构造、秩闭残差路径与字典序选择公式，可查阅下文方法概述和架构与实验结果中的候选损失与系数分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三顺序终态与轨迹平均WER均为最低并报告三种子的均值标准差，Cap对照证实收益非单纯缩小残差。

- 核心优势：训练后历史跨度投影与秩闭残差路径加字典序最小残差选择公式完整自洽，且面向实现后候选做合并验证选择。

- 主要短板：论文未提及代码链接与模型权重数据集演示且无可验证官方URL，核心产物闭源无承诺。

- 主要短板：Whisper预训练构成不公开无法排除先验接触且长流BWT仍为负，历史保持仅经验结果无单调保证。

- 主要短板：默认容差下终态落后LoRA P&M复现0.53个百分点且附录秩8不可与主秩4结果直接混比。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 109. [同一段音频换上不同人脸后转写准确率为何变化](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2681-300fe0a599/)

> 英文题目：*[You Have a Face for Radio: Bias in Multimodal Speech Recognition Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2681-300fe0a599/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2681/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2681.pdf)

👥 **作者与机构**

- Maya K\. Nachesa：机构信息未能从会议 PDF 纯文本可靠映射
- Vlad Niculae：机构信息未能从会议 PDF 纯文本可靠映射
- Vagrant Gautam：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音视频语音识别 (audio-visual speech recognition, AVSR) 以含噪语音与说话人视频为输入，以英文转写文本为输出，主流工作把视觉视为降噪与字幕增益，却未检验视觉本身是否带来新的不公平。人类感知中存在逆向语言刻板印象，即视觉感知的族裔等非语言因素会改变对同一段语音的理解，而既有偏差研究多停留于单模态图像分类或纯音频语音识别，缺乏音频严格对齐的多模态对照，因而无法分离视觉偏差与口音或录音质量差异。

**核心思路与方法架构：** 与最接近的缺帧稳健性评测相比，本文增量在于构建匹配假装对照，将同一段音频系统性配对不同人脸并测量转写变化，保留音频不变，只扰动视觉族裔与性别。沿单条样本的表征流追踪，第一步做受控配对与合成，取 CommonVoice 17.0 的英文朗读音频共 150 段与 500 张标准化中性表情人脸全组合，人脸覆盖 Asian、Black、Indian、Latinx 与 White 共 5 类族裔标记与 Female 和 Male 两类性别标记，每种组合经下采样至高度 256 后由 WAV2LIP + GAN 驱动唇形同步生成视频，共 75,000 个视频，并复制为干净与叠加信噪比 5 dB 巴伯尔噪声两版以检验噪声增益假设。第二步做冻结推理与对照转写，将两版视频分别送入冻结的 MWHISPER-FLAMINGO MEDIUM 与 GEMINI-2.5-FLASH 做离线转写，前者取灰度唇部裁剪加音频，后者取 Base64 全视频加文本提示，同时关闭视频得到纯音频识别基线，从而在音频严格相同时分离视觉偏差。第三步做偏差度量，以语料级词错率 WER (词错率，越低越好 ↓) 的跨人脸极差度量服务质量差异并做置换检验，直击音频不变时视觉是否改变输出这一根因。

**关键实验与核心代价：** 在 150 段音频与 500 张人脸组合的 75,000 个视频上，以语料级词错率 WER (词错率，越低越好 ↓) 为指标，GEMINI 在全部 6 种口音与噪声组合中均低于 MWHISPER-FLAMINGO，例如无噪声 Indian 口音下 10.84 对 24.13，有噪声 US 口音下 23.60 对 34.75，前者低于后者。同一批音频配不同人脸时出现服务质量差异，无噪声 Indian 口音下 MWHISPER-FLAMINGO 族裔极差为 4.05 个 WER 点且 p < 0.005 显著，而性别极差 2.06 与交叉极差 1.14 均不显著；无噪声 UK 口音下该模型性别极差 1.34 与交叉极差 2.27 均显著，有噪声 US 口音下族裔、性别与交叉极差分别为 1.75、1.45 与 3.95 且均显著。关键对照显示静态人脸视频下两模型仍现族裔与性别差异，说明偏差并非唇形同步伪影单独所致，而主要代价是无噪声时视觉输入反而使平均 WER 高于纯音频基线，有噪声时 MWHISPER-FLAMINGO 仅 UK 改善、GEMINI 在 UK 下 34.29 略高于 34.26 未改善，与正文称 GEMINI 全部改善存在小数级出入，原文如此报告，存在字面算术出入，原文未解释。

**适用边界与深读导览：** 结论成立前提是合成唇形同步可近似真实说话视频，且限于英文与 UK、US、Indian 三类口音和 500 张人脸，未覆盖其他语言、口音与真实拍摄条件，自陈标签与视觉感知之间的差异亦未建模。GEMINI 更优可能受训练测试污染影响，噪声下拒识与幻觉会推高 WER，需结合附录实例理解。欲深究质量筛选公式、置换检验构造与分族裔性别完整 WER 分解，可查阅下方方法概述、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以同一音频系统配对500张人脸生成75,000视频的匹配假装对照，音频严格不变只扰动视觉族裔性别，因果分离扎实。

- 核心优势：采用按音频分层的10,000次单侧置换检验与max-T行内校正加Bonferroni行间校正至p<0.005，并以静态人脸对照排除伪影。

- 核心优势：覆盖2模型×3口音×干净与5dB噪声的12行AVSR与纯音频基线对照及单轴与交叉极差，兼顾显著与非显著负结果。

- 主要短板：有噪声UK下GEMINI的AVSR为34.29略高于ASR基线34.26，与正文称GEMINI全部改善存在小数级字面算术出入且未解释。

- 主要短板：以唇形同步与静态人脸替代真实视频且无真实对照，两模型视觉输入裁剪不可比，GEMINI更优或源于训练测试污染未排除。

- 主要短板：数据集未说明独立发布且未确认完整打包开放，75,000视频需经外部人脸音频源加代码重建，影响基准即取即用性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ltl-uva/MultiModalSpeechBias> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 110. [多口音低资源语音翻译基准如何比较三类系统](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-665-57f412e614/)

> 英文题目：*[NaijaS2ST: A Multi\-Accent Benchmark for Speech\-to\-Speech Translation in Low\-Resource Nigerian Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-665-57f412e614/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.0/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.665/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.665.pdf)

👥 **作者与机构**

- Marie Maltais：机构信息未能从会议 PDF 纯文本可靠映射
- Yejin Jeon：机构信息未能从会议 PDF 纯文本可靠映射
- Min Ma：机构信息未能从会议 PDF 纯文本可靠映射
- Shamsuddeen Hassan Muhammad：机构信息未能从会议 PDF 纯文本可靠映射
- Idris Abdulmumin：机构信息未能从会议 PDF 纯文本可靠映射
- Maryam Ibrahim Mukhtar：机构信息未能从会议 PDF 纯文本可靠映射
- Daud Abolade：机构信息未能从会议 PDF 纯文本可靠映射
- Okepefi Joel Monday：机构信息未能从会议 PDF 纯文本可靠映射
- Johnson Sewedo Okepefi：机构信息未能从会议 PDF 纯文本可靠映射
- David Ifeoluwa Adelani：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为 48 kHz 采集的英语与 Hausa、Igbo、Yorùbá、Naijá 朗读语音，输出为另一语言文本或语音，要求在 XX↔English 双向完成语音到文本翻译和语音到语音翻译。现有瓶颈是缺乏高质量多口音平行语音，多数评测只做单口音 XX→English，且级联管线存在语音识别错误向机器翻译传播，端到端对不支持语种常输出源语言，而基于嵌入的 SSA-COMET 对这类错误相对宽容，单靠词面指标会误判进展。

**核心思路与方法架构：** 与只服务语音识别或语音合成的 AfriSpeech、BibleTTS、ÌròyìnSpeech 等资源相比，增量是构建多路平行语音翻译语料并在同一划分下比较三种范式，不提出新架构。沿一条样本看，48 kHz 单通道语音经 Telegram 手机端采集并做音量与噪声质检后，进入 Omnilingual-ASR 1B 转写加 NLLB-200 3.3B 或 Tiny-Aya-Global 3B 翻译加 Gemini 2.5 Flash 合成，或进入 SeamlessM4T-Large V2 2.3B 直接映射，或进入 Gemini 2.5、Gemini 3.1、GPT-Audio 与 Gemma 4 以零样本与少样本提示直接翻译，端到端分支做单语与多语微调而 AudioLLM 不微调，推理均为离线整句而非流式。

**关键实验与核心代价：** 在 NaijaS2ST 测试集上，语音到文本以 SSA-COMET ↑ 衡量，XX→English 平均 Gemini 3.1 少样本为 64.6，SeamlessM4T 单语微调为 54.6，多语微调为 51.1，零样本为 40.2，少样本 AudioLLM 高于最强微调端到端；Eng→XX 平均 Gemini 3.1 少样本为 67.7，多语微调为 57.3，单语微调为 27.9，方向不对称且多语训练在反向占优。语音到语音以先转写再算分的 ASR-COMET ↑ 衡量，原文摘要明确结论为级联与 AudioLLM 管线表现相当，翻译质量仍是主要瓶颈，而合成口音选择在 LRL→English 影响有限。人评 0-100 ↑ 排序与语义指标一致，AudioLLM 平均超 88 分居首，级联居中，端到端最低，Igbo 自动与人评均为最低。代价是 Hausa 以阿拉伯语符、Naijá 以法语符代理，原生不支持导致零样本 Eng→LRL 虚高与欠生成，论文未实测延迟与成本并承认 AudioLLM 可能更贵。

**适用边界与深读导览：** 结论仅在朗读新闻句、训练 5,000 句与评测 1,000 句、说话人互不重叠划分、尼日利亚口音与英式口音受控条件下成立，未覆盖自发对话、噪声远场、实时流式与部署成本，转写评测用语音识别本身带口音偏置。需深究代理语言符处理、长度比分布与词性误差机制及人评一致性，可查阅下文方法概述和架构、实验结果与局限与问题对应段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以48kHz单通道采集284人约269小时多口音平行语音，训练开发测试说话人完全不重叠且开发测试问题录音全部重录。

- 核心优势：在同一划分下双向对照级联、单语多语微调端到端与少样本AudioLLM，自动语义指标排序与0-100人评排序相互印证。

- 核心优势：设置英式与尼日利亚口音对照合成及Naijá-Omni对照识别，揭示合成与识别口音偏置向ASR-COMET传导机制。

- 主要短板：Hausa映射阿拉伯语符、Naijá映射法语符作微调扩展而非原生覆盖，反向零样本与单语出现极低分与源语言残留。

- 主要短板：人评每方向仅100条且0-100量表主观校准差异大标准差较高，语音到语音先经转写再计分自带识别器口音偏置。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 111. [结构化专家分工与渐进协同的全模态嵌入](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1178-65212626e6/)

> 英文题目：*[Syn\-Omni: Structured Specialization and Progressive Collaboration for Omnimodal Embeddings](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1178-65212626e6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[统一多模态检索](/audio-research-portal/papers/?concept=task.unified-multimodal-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1178/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1178.pdf)

👥 **作者与机构**

- Youngtaek Oh：KAIST；Sony Group Corporation
- Qiyu Wu：Sony Group Corporation
- Hiromi Wakaki：Sony Group Corporation
- Junmo Kim：KAIST
- Yuki Mitsufuji：Sony Group Corporation

📌 **核心摘要**

**问题与瓶颈：** 全模态嵌入需要把文本、图像、视频、音频及其组合输入映射到同一向量空间，再以余弦相似度完成检索、分类与问答。现有主流路线在 Qwen-2.5-Omni 这类全模态大模型上只加一条共享低秩适配通路，并在混合数据上做对比学习，虽能学到统一空间，却缺少通用语义与模态特有特征在结构上的分离。若为每个模态独立训练模型，虽能保留模态特性，但会割裂跨模态交互，在组合型视听任务上泛化受限。根本困难在于异构模态既共享语义结构又有各自统计特性，单一参数空间难以同时维持统一基础与模态特化，激进融合还会压制弱模态的学习。

**核心思路与方法架构：** 与最接近的 Uni-Omni 基线只用秩为 16 的单一共享适配相比，Syn-Omni 保留秩为 8 的共享通路捕捉通用语义，另设文本、图像、视频、音频 4 路秩为 4 的模态专家通路，并以渐进式路由控制协作。以视频加音频输入为例，模态指示向量标示存在模态为 1 而缺席模态为 0，各编码器输出送入冻结主干，中间隐状态 h 同时经过共享增量与加权专家增量，输出为 \(y = W0 h + \Delta Wshr h + \sum wm \Delta Wm h\)。可学习路由器由 h 池化后经全连接层与 Sigmoid 函数生成软权重 \(vR\)，混合权重按 \(w(t) = (1 - \alpha t) vmod + \alpha t vR\) 随训练进度 t 经历隔离、余弦过渡与协同三阶段，预热比 \(twarm = 0.1\)，过渡比 \(tblend = 0.5\)。正交惩罚只约束输入侧矩阵 A 的方向余弦并对共享侧截断梯度，协同间隔损失要求现存模态权重高于缺席模态至少间隔 \(\gamma = 0.2\)，避免二元交叉熵把缺席专家压到零。联合目标 \(Ltotal = Lcon + \lambda ortho Lortho + \lambda SML LSML\) 以温度 \(\tau = 0.02\) 的 InfoNCE 为主，两项权重均为 0.2 并逐层平均，视觉与音频编码器冻结，仅适配大语言模型层。

**关键实验与核心代价：** 在 81 个任务组成的全模态基准上以命中率 Hit@1 为指标，3B 尺度总体 Uni-Omni 为 47.7 而 Syn-Omni 为 49.4，7B 尺度则从 50.7 变为 51.6，均高于对照基线。分模态看 3B 尺度图像从 66.8 变为 68.1，视频从 40.4 变为 40.5，音频从 43.1 变为 45.6，视听从 40.4 变为 43.4，增益集中在音频与视听组合任务，81 个任务配对 t 检验 p = 0.0044 与 p = 0.0189。消融显示共享加专家硬路由已达 48.7，加入渐进协同与间隔损失后达 49.0，再加正交惩罚达 49.4，证明收益来自结构分解与协同课程。代价方面 3B 在 VALOR-32k 视听输入上延迟从 300.3 ms 变为 354.6 ms，峰值显存从 9612 MB 变为 9676 MB，7B 延迟从 377.1 ms 变为 443.5 ms，峰值显存从 17672 MB 变为 17765 MB，专家通路无法合并是主因，评测均为自动排序指标，论文未提供可核对的人工听测或主观评分。

**适用边界与深读导览：** 结论成立前提是英文为主的多模态混合训练、Qwen-2.5-Omni 骨干、1 轮训练、视频均匀采样 8 帧与音频重采样 16 kHz，未覆盖实时查询编码与未见语言或强噪声部署，推理开销在延迟敏感场景最明显。若需复核正交解耦的余弦相似度热图可看第 4.3 节图 5，路由从隔离到协同的演化可看图 6 与图 8，完整 81 任务分数据集明细可查附录表 16 至表 19，训练混合分布可查附录图 7 与表 8 至表 11。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：沿模态轴拆分秩8共享通路与4路秩4模态专家并给出正交惩罚与渐进路由显式公式与超参。

- 核心优势：在81任务公开基准上设同数据同设置受控基线Uni-Omni并在3B与7B双尺度提升且附配对t检验与完整消融链。

- 核心优势：在单卡RTX A6000批量1下实测VALOR-32k视听输入延迟与峰值显存并报告均值与标准差。

- 主要短板：3B视频仅40.4%变为40.5%且7B图像视频仍落后外部最强，仅英文单骨干单轮训练未验证跨语言噪声泛化。

- 主要短板：全文未提及代码权重数据集演示链接且无可验证官方URL，核心产物均未公开可得。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 112. [语义情境如何改变抑郁语音的解释](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1284-7bb93f4a97/)

> 英文题目：*[ParaCalib: Semantically Calibrated Paralinguistic Modeling for Depression Detection](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1284-7bb93f4a97/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 6.7/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1284/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1284.pdf)

👥 **作者与机构**

- Yuxin Li：Nanyang Technological University, Singapore
- Yifei Li：Nanyang Technological University, Singapore
- Yi\-Wen Chao：Nanyang Technological University, Singapore
- Xiangyu Zhang：University of New South Wales, Sydney, Australia
- Eng Siong Chng：Nanyang Technological University, Singapore
- Cuntai Guan：Nanyang Technological University, Singapore

📌 **核心摘要**

**问题与瓶颈：** 本文研究基于语音的抑郁标签预测，输入为按话语切分的 utterance 级音频，输出为参与者级二分类抑郁标签。现有主流路线将韵律、频谱与时序等低层描述子或自监督表示直接映射为抑郁证据，不建模话语级语义内容与交际功能对发声解释的影响。这种上下文无关建模难以区分形式与功能，同一长停顿、平坦基频、低能量或慢语速既可源于抑郁性精神运动变化，也可源于犹豫、强调、句法规划或话轮转换，而抑郁本身又可表现为迟滞或激越等相反发声模式。

**核心思路与方法架构：** 与直接以声学形式预测标签不同，ParaCalib 以冻结音频语言模型生成的上下文相关发声描述为中介，再经冻结大语言模型映射为固定 7 维可比状态后做参与者级聚合。沿单条话语音频追踪，冻结的 Qwen3-Omni-30B-A3B 描述器仅以音频为输入生成自然语言描述，兼顾说什么与如何说并覆盖基频变化、语速、节律、停顿、能量与音质，解码温度为 0，冻结的 DeepSeek-R1-Distill-Qwen-32B 作为副语言状态提取器将其映射为 7 维向量，其中 5 个类别维为基频变化、语速、节律规整度、停顿模式与发声能量各取 0、1 或 2 三态，另 2 个整体维为 0 到 100 分归一化的抑郁相关证据分与置信度，若任一类别维为 unknown 则该话语在聚合前剔除。参与者有效向量集合经注意力多示例学习加权求和为仍保持 7 维的表示，再送入双隐层多层感知机输出标量对数几率并经 Sigmoid 得到预测，全程描述器与提取器冻结，仅注意力与多层感知机可训练，属于离线聚合而非流式因果推理。

**关键实验与核心代价：** 在 DAIC-WOZ 官方划分上，ParaCalib 的参与者级宏平均 F1 值 (Macro-F1) 均值为 71.9% (4.9%)，高于复现最强基线 HAREN-CTC 的 57.9% (2.1%)，敏感度为 77.1% (15.5%) 高于 41.4% (12.0%)，受试者工作特征曲线下面积 (AUC) 为 83.3% (2.6%) 高于 55.6% (1.0%)。在 MODMA 五折交叉验证中，ParaCalib 的 Macro-F1 均值为 90.5% (11.2%)，高于 HAREN-CTC 的 73.1% (5.9%)，敏感度 91.0% (12.5%) 高于 61.4% (8.3%)，AUC 96.4% (6.9%) 高于 76.4% (7.6%)。关键消融显示完整 7 维表示 Macro-F1 为 71.9%，而仅五类状态为 64.0%，仅双整体分为 64.7%，去除证据分、语速与能量分别下降 5.0、4.7 与 4.5 个百分点。主要代价是表征抽取成本，DAIC-WOZ 上每话语约 3.0 s，峰值显存 87.5 GiB，合计约 19.3 GPU 小时，远高于自监督基线的 0.019 到 0.027 s 与 1.4 到 1.5 GiB，且 5 dB 加性噪声下 Macro-F1 从 71.9% 降至 62.6%。

**适用边界与深读导览：** 上述结论成立前提是充足录音与有效话语数、PHQ-8 与 PHQ-9 阈值 10 定义的问卷标签而非独立临床诊断，以及 DAIC-WOZ 与 MODMA 独立评估而非跨数据集迁移，未覆盖强噪声、极少话语与人口学多样性场景。深究注意力聚合与对数几率输出、语义上下文控制与状态关联筛选可查阅下文方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同一MIL协议下ParaCalib在DAIC-WOZ达71.9%显著高于HAREN-CTC的57.9%，MODMA达90.5%高于73.1%且AUC同步大幅领先。

- 核心优势：以冻结Qwen3-Omni描述器与冻结DeepSeek-PSE构建7维可比状态，公式与冻结范围、温度0及unknown剔除规则交代完整。

- 核心优势：固定声学描述下抑郁语境比非抑郁语境证据分高8.6分而非抑郁与纯声学仅差0.1分，提供语义校准的直接受控证据。

- 主要短板：SC-Para对Caption Embedding两数据集校正后p均为0.7269无统计学差异，MODMA对HAREN-CTC的p为0.0734未达显著且DAIC特异度非最优。

- 主要短板：DAIC-WOZ表征抽取每话语约3.0秒峰值显存87.5GiB合计19.3GPU小时，远高于自监督基线的0.019至0.027秒与1.4至1.5GiB。

- 主要短板：目标为PHQ-8与PHQ-9阈值10定义的问卷标签而非独立临床诊断，且两数据集独立评估不构成跨数据集或跨语言迁移。

🔗 **开源资源**

- 论文所列链接：<https://github.com/yifeili-13/ParaCalib> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 113. [分叉合并解码缓解音频视觉大模型的视频偏置](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1392-adb09b9955/)

> 英文题目：*[Fork\-Merge Decoding: Enhancing Multimodal Understanding in Audio\-Visual Large Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1392-adb09b9955/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 7.8/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1392/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1392.pdf)

👥 **作者与机构**

- Chaeyoung Jung：Korea Advanced Institute of Science and Technology, South Korea
- Youngjoon Jang：University of Oxford, United Kingdom
- Jongmin Choi：Korea Advanced Institute of Science and Technology, South Korea
- Joon Son Chung：Korea Advanced Institute of Science and Technology, South Korea

📌 **核心摘要**

**问题与瓶颈：** 音视频大模型在解码器中把音频特征与视频特征联合输入并自回归生成回答，文本预训练带来的对齐差异使模型更易利用视频线索。作者在 AVHBench 数据集上抽取 100 个样本，统计 VideoLLaMA2 最后一层解码器中末尾词元对音频段与视频段的注意力权重，发现注意力明显偏向视频，音频贡献被压缩，这种失衡与幻觉和跨模态推理失误相关。原文报告所提方法使视频注意力降低 14%，音频注意力提升 7%，从而缩小模态差距。

**核心思路与方法架构：** 与最接近的常规解码相比，本文增量是把一次完整前向改为前层分叉、后层合并，且不更新任何参数。沿单条样本看，视频帧、音频波形与文本问题先分别经各自编码器变为词元序列，对逐词元拼接模型形成视频、音频、文本三段序列，对通道拼接模型形成音视频联合段加文本段；分叉阶段把视频清零与音频清零各做一路，仅保留问题文本，两路分别独立通过前 Lfork 层解码器得到模态专属隐状态；合并阶段按注意力导出的固定权重 α 加权求和对应位置并拼接，再送入剩余解码器层生成答案。VideoLLaMA2 与 Qwen2.5-Omni 取 28 层中第 4 层分叉，α 分别为 0.8 和 0.9，video-SALMONN 取 40 层中第 6 层分叉，音视频段相加、文本段取均值且不使用注意力引导权重，从而先强化单模态表征再做跨模态交互。

**关键实验与核心代价：** 在同一可比设置下，VideoLLaMA2 的 AVHBench 音视频匹配准确率从 57.75 变为 59.01，高于常规解码，音视频描述评分从 2.84 变为 2.95，高于常规解码；video-SALMONN 的 AVQA 准确率从 28.20 变为 40.46，高于常规解码，MUSIC-AVQA 准确率从 44.48 变为 50.60，高于常规解码；Qwen2.5-Omni 的 AVHBench 音视频匹配准确率从 77.45 变为 78.22，高于常规解码。开放回答采用官方 GPT 辅助评估协议，二值任务用分类准确率，描述任务用 5 分制评分，论文未提供人工主观听测对照。关键消融显示高斯噪声隔离弱于清零，完全排除被遮蔽模态与简单平均均差于注意力引导融合。代价是分叉前层需两次前向，VideoLLaMA2 单词元时延从 0.34 秒变为 0.43 秒，高于常规解码但明显低于对比解码方法的约两倍开销。

**适用边界与深读导览：** 结论成立前提是固定 α 能代表目标分布、短视频信息密度足够以及所测三模型与五基准覆盖的问答与幻觉任务；对强烈依赖单模态的问题、长视频稀疏采样、显存受限模型与实时流式部署未充分验证。深究分叉层选择依据可查下方方法概述和架构中层间相似度聚类分析，深究融合权重与速度权衡可查实验结果中消融与时延对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：免训练分叉合并在三模型全部有数值任务上一致超越常规解码，video-SALMONN在AVQA零样本从28.20提升至40.46。

- 核心优势：注意力导出固定权重α在10、50、100样本下均值均为0.829且标准差递减，分叉层依据相似度聚类选为总层数约七分之一。

- 核心优势：仅前Lfork层双路使单词元时延从0.34秒增至0.43秒为1.26倍，明显快于SID与VCD约两倍开销并有层位与速度权衡分析。

- 主要短板：开放回答遵循GPT辅助评估而无人工主观听测或人工判断对照，且Qwen2.5-Omni因显存不足缺失三列限制跨模型全面对比。

- 主要短板：融合权重α为全局固定值无法随问题模态需求动态调整，层位与α稳定性分析依赖小验证集跨域代表性有限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 114. [逐 token 选择视觉编码器层以提升噪声下音视频语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1872-0e01c28e38/)

> 英文题目：*[Dynamic routing\-based Mixture of Layer\-wise Tokens with Token\-Difficulty for Robust Audio\-Visual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1872-0e01c28e38/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1872/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1872.pdf)

👥 **作者与机构**

- Changhan Oh：University of Science and Technology &#40;UST&#41;, South Korea；Electronics and Telecommunications Research Institute &#40;ETRI&#41;, South Korea
- Yeeun Jo：University of Science and Technology &#40;UST&#41;, South Korea；Electronics and Telecommunications Research Institute &#40;ETRI&#41;, South Korea
- Ran Han：Electronics and Telecommunications Research Institute &#40;ETRI&#41;, South Korea
- Jeomja Kang：Electronics and Telecommunications Research Institute &#40;ETRI&#41;, South Korea
- Woo Yong Choi：Electronics and Telecommunications Research Institute &#40;ETRI&#41;, South Korea
- Hwa Jeon Song：Electronics and Telecommunications Research Institute &#40;ETRI&#41;, South Korea
- Kiyoung Park：University of Science and Technology &#40;UST&#41;, South Korea；Electronics and Telecommunications Research Institute &#40;ETRI&#41;, South Korea

📌 **核心摘要**

**问题与瓶颈：** 音视频语音识别 (Audio-Visual Speech Recognition, AVSR) 以含噪语音与唇动视频为输入，以英文转写文本为输出，目标是在干净与低信噪比 (Signal-to-Noise Ratio, SNR) 条件下维持低词错率 (Word Error Rate, WER, 越低越好 ↓)。现有基于大语言模型 (Large Language Model, LLM) 的主流路线只取模态编码器最后一层表示送入解码器，丢弃了中间层互补信息。在自监督 (self-supervised, SSL) 编码器中，下层保留细粒度声学视觉线索，上层编码抽象语言上下文，最有信息量的层会随词元与噪声状态变化。固定取最后一层的做法无法按词元调用所需层次，在强噪声下既缺细节又缺上下文，导致识别性能急剧恶化。

**核心思路与方法架构：** 与最接近的 MMS-LLaMA 基线相比，实质增量是仅在视觉支路增加按词元聚合 AV-HuBERT 中间层的路由器，其余音频编码器、查询转换器与解码器保持不变。沿单条样本看，1 秒输入对应 16000 个音频采样点与 25 帧唇部灰度图像，分别经 Whisper 卷积前端与 AV-HuBERT 残差网络前端得到帧级特征，视觉 24 层 Transformer 输出 24 套候选表示。稀疏变体用共享线性层计算对数几率并经柔性最大值归一化选前 k 层加权求和。动态变体改用与可学习向量余弦相似加 S 形函数得到概率并与可学习阈值比较决定激活数，以直通估计器解决二值门不可导问题并强制至少激活 1 层。难度自适应变体再用轻量估计器从单模态前端特征或双模态可靠性差预测难度分数，并以随层序号线性变化的偏置叠加到原始对数几率上，使易词元偏向下层而难词元偏向上层，聚合后经早期拼接与音视频查询转换器 (AV Q-Former) 压缩至约 3.5 个词元每秒送入主体冻结的 LLaMA-3.2 3B 解码器，仅 AV Q-Former、路由模块与低秩适配器更新，属离线整句束搜索解码。

**关键实验与核心代价：** 在 LRS3 测试集上，以 NOISEX 人声 babble 噪声构造多信噪比条件，用 WER 比较 CDD-MoLT (U-6) 与 MMS-LLaMA 基线，全量训练下 -15 dB 时 WER 从基线 17.10% 降低为 13.85%，低于基线，增益随噪声加重而扩大。本文为识别任务，未做平均意见分等人工听感评测，也不涉及神经代理指标。在中间层设置上，仅用上 6 层的 U-6 优于用全部 24 层的 U-24，如 D-MoLT 在 -15 dB 时为 21.18% 低于 23.27%，但 D-MoLT (U-6) 在 5 dB 为 1.47% 略差于基线 1.37%，并非全条件更优。音频难度变体在 -5 dB、-10 dB 与 -15 dB 取得 6.45%、13.93% 与 19.82%，低于同条件 D-MoLT 的 6.94%、14.92% 与 21.18%。作为对照，SUPERB 式全局加权在干净与轻噪声有益但重噪声下多弱于基线，用于 Whisper 音频编码器的选层除 -15 dB 的 25.45% 略优于基线 26.67% 外其余均退化，说明按词元选层对视觉编码器更有效。代价方面，最大变体仅增加约 6.8M 参数，约占基线 0.16%，预填充浮点运算增加至多 0.9%，路由本身每话语不足 1 ms，送入解码器的词元数不变。

**适用边界与深读导览：** 结论成立前提是视觉编码器为 AV-HuBERT Large 且路由仅作用于视觉支路，对 Whisper 音频编码器混合中间层总体退化，实验限定为英语 TED 与 BBC 语料及人工加噪条件。跨语料 LRS2 重训后 CDD-MoLT 在 -15 dB 从 49.35% 变为 34.35%，相对降低 30.4%，未见 MUSAN 音乐与自然噪声评测仍保持增益，但其他编码器、语言与真实远场部署尚未验证。论文未提及可试听演示页，数值均以原表 WER 为准。欲深究阈值路由公式、难度偏置构造与逐层激活随信噪比漂移曲线，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全量训练下CDD-MoLT在-15dB将WER从17.10%降至13.85%，干净1759小时0.69%为表3最低并优于100K小时系统，增益随噪声加重扩大且代价极小。

- 核心优势：LRS2重训后CDD-MoLT在-15dB从49.35%降至34.35%相对降低30.4%，MUSAN未见音乐与自然噪声曲线紧随域内babble曲线，跨语料与跨噪声泛化扎实。

- 核心优势：提出按词元可变层数阈值路由与单模态及跨模态难度偏置完整公式，含直通估计器与最小激活1层保证，机制清晰可验证且送入解码器词元数不变。

- 主要短板：正文称D-MoLT一致优于基线但表2中D-MoLT在5dB为1.47%差于基线1.37%，存在表文口径矛盾需压低清晰度。

- 主要短板：难度分数在固定信噪比内与WER相关仅0.04至0.10而主要随信噪比变化，说明难度信号真实逐话语区分力有限。

- 主要短板：论文未提及代码权重与演示链接且未发现可验证官方HTTPS资源URL，独立复现需自建完整管线。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 115. [何时可以剪掉中间网络：多语语音解析中的表示差距与简化架构](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2132-eadea7fa72/)

> 英文题目：*[When Can You Prune Your Network? A Study of Intermediate Neurons in Multilingual Speech Parsing](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2132-eadea7fa72/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2132/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2132.pdf)

👥 **作者与机构**

- Minnie Kabra：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Benjamin Lecouteux：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Maximin Coavoux：Univ\. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France

📌 **核心摘要**

**问题与瓶颈：** 端到端语音解析以原始语音波形为输入，同时输出词转写序列与依存句法树，树中包含词形、词性序列、词引理与依存弧及关系标签。现有 Wav2Tree 路线在预训练语音编码器与依存解析器之间插入 3 组中间神经网络单元，即前馈特征编码器、基于词边界的长短期记忆词嵌入器与双向长短期记忆上下文编码器，带来额外训练开销，而其必要性未经系统检验。根本困难在于表征失配，当编码器冻结时，其表征仍面向自监督预训练目标优化，并未对准解析任务，作者称之为表征鸿沟；当编码器与解析器联合微调时，编码器自身已可向任务对齐，中间单元可能冗余。这一问题在自发语音中更突出，Naija、Slovenian 与法语口语语料包含修正、停顿与中断等现象，与朗读语料差异明显，低资源条件下解析精度长期不理想。

**核心思路与方法架构：** 与最接近基线的实质差异是删除全部 3 组中间单元并保留语音编码器、联结时序分类层与双仿射解析器，参数量减少 12%。沿单条样本看，原始波形 s 先经 Wav2Vec2 编码得到帧序列 F(1)，维度为帧数 ℓ 与特征维 f 的矩阵，联结时序分类（Connectionist Temporal Classification，CTC）直接在 F(1) 上做字符级预测并经贪心解码得到转写与帧到词映射。为获得词表示，不再经长短期记忆建模，而是对同一词边界内所有帧向量做均值池化得到固定维向量，序列直接送入双仿射图解析器预测词性、未标记依存与标记依存。为验证表征鸿沟，作者另设文本对照，用预训练文本编码器替代语音编码器，对比联合微调与冻结编码器下有无中间长短期记忆单元的表现，并用线性中心核对齐度量表征相似度。整个简化架构以语音识别与解析多任务目标端到端训练，编码器参与更新，属离线整句处理，未主张流式或严格因果约束。

**关键实验与核心代价：** 在 Naija、Slovenian 与法语 ParisStories 测试集上，简化架构与基线 Wav2Tree 的词错率（Word Error Rate，WER，越低越好 ↓）基本持平，而标记依存准确率（Labeled Attachment Score，LAS，越高越好 ↑）在 Slovenian 上从 37.7 变为 38.9，在 ParisStories 上从 50.9 变为 53.3，在 Naija 上从 62.7 变为 61.8，略低于基线。文本对照显示，冻结文本编码器且无中间单元时 LAS 在 3 个语料上分别为 51.5、40.9 与 44.8，加入长短期记忆单元后分别变为 74.6、55.4 与 62.9，明显回升并接近联合微调水平，中心核对齐相似度也从 17%、21% 与 23% 提高到 44%、32% 与 34%。使用编码器中间层替代顶层时解析保持稳定，Naija 用 21 层时 LAS 为 61.3，Slovenian 用 18 层时为 40.7，ParisStories 用 11 层时为 54.2，同时参数减少 12% 到 24%，Naija 训练耗时从 676 分钟变为 403 分钟，推理耗时从 25 秒变为 20 秒。本文无人工主观听测，仅用自动指标与代理相似度，未出现主客观背离可讨论。

**适用边界与深读导览：** 结论成立前提是自发口语依存树库与联合微调条件，覆盖 Naija 约 6.78 小时训练语音、Slovenian 约 4.88 小时、ParisStories 约 1.34 小时及 Orféo 122.1 小时扩展实验，未覆盖英语 Switchboard 等大规模电话对话，超参数搜索仅限学习率。Slovenian 上流水线文本解析的 LAS 为 50.9，高于端到端的 38.9，说明端到端优势并非普遍成立，Naija 标点分割标注的负结果也表明音频中无对应声音的符号难以识别。欲深究公式与消融细节，可查阅下文方法概述中的式 1 至式 8 与架构对比，以及实验结果中端到端对照表与冻结文本对照表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：删除全部3组中间单元并以均值池化直连双仿射解析器，参数减少12%且推导自洽。

- 核心优势：三语料基线对照与冻结编码器四条件析因及CKA相似度验证表征鸿沟解释，统计检验完备。

- 核心优势：在H100上实测Naija训练676分钟降至403分钟且推理20秒，中间层进一步降参12%到24%。

- 主要短板：Slovenian流水线LAS为50.9显著高于端到端38.9且趋势相反，原文未解释声学或句法来源。

- 主要短板：仅提供过滤版Slovenian数据生成代码，未见完整端到端训练仓库与微调权重及可验证URL。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 116. [语音到语音翻译的统一评测： COMPASS 如何用精简指标揭示架构权衡与领域依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2194-71f7018ce2/)

> 英文题目：*[Benchmarking Speech\-to\-Speech Translation Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2194-71f7018ce2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.7/10 | 技术严谨 6.4/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2194/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2194.pdf)

👥 **作者与机构**

- Alkis Koudounas：Sony Group Corporation, Japan
- Hayato Futami：Sony Group Corporation, Japan
- Quentin Jodelet：Sony Group Corporation, Japan
- Osamu Take：Sony Group Corporation, Japan
- Shinji Watanabe：Carnegie Mellon University, USA
- Emiru Tsunoo：Sony Group Corporation, Japan

📌 **核心摘要**

**问题与瓶颈：** 语音到语音翻译以源语言语音为输入，直接生成目标语言语音，输出须同时保证语义准确、语音自然、说话人一致、韵律情感保留与时间对齐。现有离线评测缺乏统一协议，各研究选用互不重叠的指标子集，难以跨论文直接比较，既有工具仅覆盖同时传译或纯文本翻译环节。不同部署场景优先级分化明显，配音要求视素对齐与等时性，播客看重说话人一致与自然度，医疗对话要求最严格的准确性，而既有框架未能将这种领域差异操作化。

**核心思路与方法架构：** 与沿用单一翻译质量指标或零散感知指标的最接近基线相比，增量在于将 46 个既有指标统一到 8 个概念轴并以无监督相关过滤提炼出方向相关紧凑子集，再用人类偏好验证领域适配。沿单条样本追踪，源语言语音输入后由受测系统生成目标语音，目标语音一路经 Whisper-large-v3 转写为文本以计算基于转写的翻译质量，另一路直接与源语音比较声学、说话人、韵律与时长特征，中间文本输出同步计入纯文本翻译质量。46 个指标覆盖文本翻译质量、基于转写的翻译质量与音频接地相似度、自然度、说话人一致性、韵律情感、等时性、等长性与视素级对齐，全部使用固定检查点与贪心解码，受测模型参数全程冻结。过滤在系统级分数上计算等级相关并聚类去冗余，再按区分度、跨语言稳定性、独立性与文献采用度选代表，得到每方向 10 个指标的经验分组，评测全程为离线整句形式，不涉及流式延迟。

**关键实验与核心代价：** 在 FLEURS 的 X 到英方向上，Qwen3-Omni 的基于参考的神经翻译质量指标 COMET-DA 文本分为 0.880，高于两级级联 Voxtral 加 Chatterbox 的 0.861，而神经平均意见分预测器 UTMOS（越高越好 ↑）为 3.591，高于专用端到端 Seamless-Large-v2 的 3.060，同一设置下说话人相似度则为两级级联的 0.915 高于 Qwen3-Omni 的 0.606。在 FLEURS 的英到外方向上，Qwen3-Omni 的非侵入式语音质量预测器 NISQA-MOS（越高越好 ↑）为 4.321，高于两级级联的 2.410，而字符级翻译质量 ChrF++ 为三级级联的 57.342 高于 Seamless-Large-v2 的 49.931，呈现翻译质量接近而自然度与说话人保持差距超过 30% 的不对称。人类验证中 COMET-DA 在医疗英译中方向上与人评秩相关为 1.00，而 NISQA-MOS 在配音情感保留上为 -0.90，UTMOS 与 NISQA-MOS 在多域接近零或为负，显示神经代理指标与人工主观听测背离。计算代价上意大利语到英语前 100 条 FLEURS 全量 1597 秒对紧凑 689 秒，CVSS 全量 1085 秒对紧凑 430 秒，原文总结为评价时间降至约 2.5 分之一而系统排序保持 Spearman 相关大于 0.80。

**适用边界与深读导览：** 结论成立前提是朗读语音为主的 FLEURS 与 CVSS 及所测四类代表架构，医疗信任、无长时漂移与实时延迟场景尚未覆盖，英译外方向仅由 FLEURS 单一语料支撑，自发语音下经验维度是否稳定待验。需深究距离定义、综合打分权重、消融对照与分语言雷达差异，可查阅下文方法概述的过滤流程、实验结果的系统对照表与细节详述的检查点和超参数记录。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次将46个指标统一到8个维度并在1248个系统语言配置上实现可比的离线语音到语音翻译基准框架。

- 核心优势：紧凑10指标子集保持系统排序Spearman相关大于0.80，同时将评价耗时从1597秒降至689秒实现约2.3倍加速。

- 核心优势：配音播客医疗三域人类验证显示领域最优指标与人评相关达0.90以上，而UTMOS与NISQA-MOS接近零或为负。

- 主要短板：人类验证每组相关仅基于4至5个系统，相关系数易取正负1.00且置信区间宽，统计稳定性明显不足。

- 主要短板：基于Whisper-large-v3转写的自循环评测存在偏置，且均为朗读语音及英译外仅FLEURS单语料支撑，公平与泛化受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 117. [语音与文本结构失配时如何实现适度对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2215-a5d3bdae93/)

> 英文题目：*[Do Spoken Language Models Hear Speech as They Read Text? Bridging Structural Gaps Between Speech and Text](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2215-a5d3bdae93/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[指令微调](/audio-research-portal/papers/?concept=method.instruction-tuning)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2215/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2215.pdf)

👥 **作者与机构**

- Hyeonyu Kim：Maum AI Inc\.
- Hwayeon Kim：Maum AI Inc\.
- Youngwon Choi：Maum AI Inc\.
- Myeongkyun Cho：Maum AI Inc\.；KAIST
- Huu\-Kim Nguyen：Atmanity Inc\.

📌 **核心摘要**

**问题与瓶颈：** 本文研究语音感知文本模型（Spoken Language Models，SLMs），由冻结语音编码器、模态适配器与文本大模型组成，输入为连续时变语音与自然语言指令，输出为文本回复。与离散文本嵌入相比，语音编码特征序列更长且结构不同，易产生语音锚定偏置，使模型只关注语音内容而忽略指令。既有行为对齐用文本描述生成多样指令回复，再令模型直接从语音复现相同行为，虽改善跟随能力，却只约束输出一致，内部语音表征与文本仍弱对齐。在 LibriTTS test-clean 上，现有模型词元相似图对角线微弱，中心核对齐（Centered Kernel Alignment，CKA）仅 0.3570 至 0.4302，其中 BLSP-emo 为 0.3570，DiVA 为 0.3992，Qwen2-Audio-Instruct 为 0.4113，DeSTA2 为 0.4302，表明长度与结构差异未被显式解决。

**核心思路与方法架构：** 与固定压缩基线相比，本文增量在于训练时按目标文本长度动态分配查询词元，将长度匹配与语义对齐解耦，再叠加词元级内部对齐。以配对语音转写为例，冻结的 Whisper-large-v3 编码器先提取帧级特征，窗口化 Q-Former 适配器按转写文本长度 Lt 分配 Lt 个查询，经交叉注意力映射为与文本嵌入等长的语音特征 Zs，送入 Qwen2.5-7B-Instruct 与指令共同生成回复。推理时改用轻量语速预测器估计目标长度并分配查询，论文未说明流式、严格因果或实时属性。训练冻结编码器，仅更新适配器并对大模型做秩为 2 的 LoRA 微调，可训练参数约 350M，在 8 张 NVIDIA H100 GPU 上训练 8K 步。目标为行为对齐负对数似然加权重为 0.1 的余弦内部对齐，后者在输入嵌入层及第 N/4、N/2、3N/4 与 N 层平均，直接拉近对应位置隐状态方向。

**关键实验与核心代价：** 在 LibriTTS 上本文模型 CKA 为 0.6399，高于 BLSP-emo 的 0.3570 与 DeSTA2 的 0.4302，且相似图呈现清晰对角线。在 AIR-Bench Chat-speech 上本文得 7.85 分，低于 Gemini-2.0-Flash 的 7.92 分但高于 DeSTA2 的 7.16 分与 Qwen2-Audio 的 7.18 分。在 MMSU 平均分上本文为 53.85 分，低于 Gemini-1.5-Pro 的 60.68 分但高于 Qwen2-Audio-Instruct 的 53.27 分。在 SpeechR 多选中本文为 52.91 分，低于 Gemini-1.5-Pro 的 67.68 分。在 Speech-IFeval 遗忘率为 -12.18，高于 SALMONN 的 -50.20 但低于 DeSTA2 的 -3.57。消融显示去掉行为对齐相对变化为 -16.20%，去掉内部对齐为 -10.66%，InfoNCE 变体为 -15.39%，MSE 变体为 -15.59%，CIF 联合建模变体为 -48.71%，固定查询分配为 -9.07%。负结果在于 InfoNCE 的 CKA 为 0.7113，高于完整模型的 0.6399，但 SpeechR 从 52.91 降至 48.75，遗忘率从 -12.18 降至 -23.30，MSE 变体的 CKA 原文未报告，说明表征更像文本不保证任务更好。\(\lambda\) 从 0.0 增至 2.0 时 CKA 从 0.6044 升至 0.744 而性能先升后降，峰值在 0.1 处。评测依赖自动指标与模型打分，未报告人工主观听测。

**适用边界与深读导览：** 结论成立依赖配对语音转写提供长度目标，聚焦有转写语音任务，训练以英语为主，未覆盖无文本对应的非语音音频，对齐强度、架构与数据变化时最优权重可能改变。IEMOCAP 注意力分析显示真实情感语音在情感区激活强于中性克隆语音，提示语音特异线索仍被保留，但语言内容与副语言如何联合编码尚未完整刻画。欲深究长度解耦实现、余弦对齐公式与消融细节，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：训练时按目标文本长度Lt动态分配查询解耦长度与语义，叠加五层词元级余弦对齐并给出完整损失公式。

- 核心优势：在多公开基准对比强基线且CKA达0.6399远超0.3570至0.4302，并含去行为去内部及多种变体直接消融。

- 核心优势：报告InfoNCE的CKA更高但任务更差等负结果及lambda在0.1处达峰的非单调规律，实证完整。

- 主要短板：窗口化Q-Former划分实现与语速预测器内部结构均未披露，推理查询数依赖有误差的预测器。

- 主要短板：评测依赖自动指标与模型打分，未报告人工主观验证，难以支撑人类感知层面的优劣主张。

- 主要短板：训练以英语为主未做多语种口音细分，且限于有转写语音对难推广至无文本非语音音频。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 118. [交错语音模型在潜空间中隐式转写文本](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2398-325c8faad4/)

> 英文题目：*[Interleaved Speech Language Models Latently Work In Text](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2398-325c8faad4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing) → [中间层词表透镜](/audio-research-portal/papers/?concept=method.logit-lens)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2398/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2398.pdf)

👥 **作者与机构**

- Talia Sternberg：The Hebrew University of Jerusalem
- Gallil Maimon：The Hebrew University of Jerusalem
- Yossi Adi：The Hebrew University of Jerusalem

📌 **核心摘要**

**问题与瓶颈：** 交错式语音文本语言模型把离散语音单元与文本词元混排为单一序列，输入为波形经自监督量化后的单元流，输出为跨模态续写，期望在语音进语音出时保留语义与事实知识。纯语音模型语义偏弱，而交错训练可改善扩展规律，但内部如何协调两种模态尚不清楚。根本困难在于语音单元冗长且结构与文本不同，易导致注意力分散与决策锐化不足，仅凭最终似然无法判断是否共享语义空间。若表征始终停留语音域，跨模态迁移无从解释；若经过文本域，则须证明可解码内容与当前语音严格对应而非词频巧合。

**核心思路与方法架构：** 与最接近的纯语音或无交错基线相比，本文增量在于冻结模型并用三种互补解码器直接读取中间层文本信息，而不增加转录损失。以合成语音 “The capital of the United Kingdom is …” 为例，波形先变为每词对应多个 mHuBERT 单元的序列，与文本跨度按词边界交错，再送入 Llama 3.2 3B 或 Qwen 2.5 系列 Transformer。中间层隐状态经最终归一化与输出投影得到对数几率透镜分布，同时与 Red Pajama 文本均值表征做余弦检索，并训练线性探针分类当前词与下一词。三者均在词跨度内取最大聚合，模型训练仅用下一词元预测，解码时保持语音模型冻结，从而检验文本工作空间是否自发出现。

**关键实验与核心代价：** 在 282 条受控常识补全合成提示集上，模态占比显示早期 0 层至 2 层偏语音域，2 层至 25 层转向文本域，26 层至 28 层返回语音域。对官方 Llama 3.2 3B PI-1/3 模型，当前词累积 Recall@10 约为对数几率透镜 62%，隐空间透镜 69%，线性探针超过 80%，下一词与答案词可解码性较弱但仍高于同频基线。在同一 282 条合成集上以最终层累积 Recall@10 为指标，官方 PI-1/3 当前词 61.88 高于无交错 PST 的 3.75 与纯语音 PS 的 0.16，而交错占比 5/6 时跌至 2.66，呈非单调。跨模型常识准确率与当前词回忆的 Spearman 相关为 ρ = 0.70（p = 0.0053），下一词为 ρ = 0.65（p = 0.0119）。主要代价是过高交错损害对齐，且中间转录存在渐进构造与声学近音错误。

**适用边界与深读导览：** 结论成立前提是英语受控合成与 7 个自然语料上的词级对齐有效，且跨模型相关不等于因果，声学能力影响未评估。自然语音上官方 Llama 3.2 3B PI-1/3 的对数几率透镜当前词为 71.7，线性探针为 89.4，表明现象具泛化性，但合成受控提示规模小与对齐误差限制外推。欲复现公式与跨层累积、定位及持久性分析，可查阅下文方法概述和架构与实验结果中的对照表与分层曲线说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结模型下三种互补透镜一致揭示中间层文本工作空间，并以同频段干扰词基线排除词频巧合。

- 核心优势：受控消融覆盖文本预训练与交错比例非单调退化，并在7个自然语料共2100条上验证泛化性。

- 核心优势：跨14个变体常识准确率与回忆的Spearman相关经Bonferroni校正后仍显著并报告p值。

- 主要短板：作者承认仅证明信息可及而非因果使用，未识别具体头层通路且未做干预提升转录的验证。

- 主要短板：仅英语282条合成提示规模小，自然语料绝对性能随声学语言特性波动限制跨语言外推。

- 主要短板：全文未提及代码与权重链接且无可验证官方URL，核心产物无法核对复用。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 119. [零音频频谱对齐如何降低低资源语音合成的词表扩张成本](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-254-3d8f1bbf78/)

> 英文题目：*[SEAM: Spectral Embedding Alignment and Merging for Low\-Resource TTS](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-254-3d8f1bbf78/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)；[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.1/10 | 技术严谨 7.2/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.254/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.254.pdf)

👥 **作者与机构**

- Walaa Othman：ITMO University, SPC RAS
- Baher Mohammad：ITMO University, MWS AI
- Stamatios Lefkimmiatis：ITMO University, MWS AI
- Ammar Ali：ITMO University, MWS AI

📌 **核心摘要**

**问题与瓶颈：** 条件文本到语音需将文本词元映射为声学波形，新语言的未见音素或字素词元在预训练条件空间中没有对应嵌入。现有做法是对未见词元随机初始化并用大量配对音频微调，在低资源与跨语言适配中难以收集足够数据。沿用的均值池化将未见词元拆为已知子词元后取算术平均，该操作具有置换不变性，丢弃了子词元先后顺序与协同发音动态，迫使模型在微调中重新学习时序结构并推高样本复杂度。

**核心思路与方法架构：** 与最接近的均值池化基线相比，SEAM 保留子词元分解但用谱低通滤波与闭式岭回归替代简单平均。以 1 个哈萨克语西里尔词为例，系统先经标准映射表转为英语国际音标串并用原字节对编码分词器切为 s1 至 sm，查表得到嵌入矩阵 S，再对每个维度做离散傅里叶变换并施加高斯低通增益，仅保留 Keff = min(K, ⌊m/2⌋ + 1) 个频带，K = 4，σ = 2.0，展平实部与虚部为特征后经线性投影得到新向量并做范数归一化。投影矩阵在旧词表上自监督标定，用已知词元的谱特征拟合其真实嵌入，λ = 1e-6，无需目标语言音频与梯度优化，从而将新嵌入约束在预训练流形附近并保留相位编码的时序信息。

**关键实验与核心代价：** 在 Chatterbox 骨干上以 5 小时、25 小时与 100 小时固定预算评测俄语、哈萨克语与法语，字符错误率 (CER, 越低越好 ↓) 与词错误率 (WER, 越低越好 ↓) 均由预训练自动语音识别计算，单位均为 %。25 小时下 SEAM 的 CER 为俄语 8.50、哈萨克语 5.26 与法语 11.93，分别低于均值初始化 2.22、10.63 与 0.87 个点，也低于随机初始化 9.16、27.34 与 3.77 个点，作者据此称以至多 4 倍更少数据逼近基线 100 小时表现，样本复杂度降低 75%。母语者并排偏好以 SEAM 25 小时对比均值 100 小时，每种语言 5 位标注者各评 25 条，非平局中偏好 SEAM 的比例为俄语 61.4%、哈萨克语 65.1% 与法语 70.6%，均通过二项检验。代价方面，100 小时下各方法差异收窄至识别方差内，乱序消融使俄语 5 小时 CER 从 14.88 升至 22.91，证实收益依赖时序而非单纯对齐。

**适用边界与深读导览：** 结论成立依赖未见词元可分解为旧词表子词元且非拉丁文字可经音译正确映射，SEAM 仅解决初始化仍需配对音频微调，极低资源下训练与测试词重叠波动可致非单调曲线。本文未提供在线演示页与神经代理指标，仅以识别错误率与人工偏好验证，未报告实时因子或时延。欲深究连续性假设与序敏感命题证明可查附录 A，谱能量与超参依据可查图 3，跨架构与音频引导消融可查附录 B 与第 4.5 节至第 4.6 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：25小时三语言上SEAM的CER全面低于随机与均值初始化，哈萨克语优势达10.63个点且附完整差值。

- 核心优势：俄语5小时直接序扰动与扩展池化对照齐备，逆序乱序分别上升4.79与8.03个点并有VibeVoice跨架构复现。

- 主要短板：词表200增至1000仅文字称边际下降而基线恶化，原文未给出各尺寸具体数值因而无法核对。

- 主要短板：短分解下Keff不满足命题充分条件致序敏感主张主要依赖扰动经验，每语言SBS剔除平局后样本更少且无听众一致性报告。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 120. [混合真伪音频检测：按需调用专家并定位证据的 ToolDF](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-842-2026a26eee/)

> 英文题目：*[ToolDF: Tool\-Integrated Reasoning for Mixed\-Authenticity Audio Deepfake Detection](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-842-2026a26eee/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.4/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.842/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.842.pdf)

👥 **作者与机构**

- Taewoo Kim：Multi\-Modal Research Center, KETI, South Korea；Department of Artificial Intelligence, Korea University, South Korea
- Young Han Lee：Multi\-Modal Research Center, KETI, South Korea
- Nam IN Park：Digital Analysis Section, National Forensic Service, South Korea
- Chanwoo Kim：Department of Artificial Intelligence, Korea University, South Korea

📌 **核心摘要**

**问题与瓶颈：** 常规音频深度伪造检测把整段音频判为真或假，默认单一声学域主导。实际篡改音频常呈现混合真实性，同一输入内并存真假线索，涵盖语音与歌声的时间过渡、前背景声源重叠及二者混合。论文把每段输入建模为多个成分集合，每个成分带有内容类型、支撑区域与真假标签，整段遵循任一成分为假则判假的早失规则。单域专家在域外成分下不可靠，整段分类器易漏检局部篡改，固定先分离再检测管线会在无需分离时引入伪影，直接用音频大语言模型作整体分类则缺乏可解释证据。

**核心思路与方法架构：** 与最接近的固定管线相比，ToolDF 的增量是把音频大语言模型从直接分类器改为编排器，按输入结构自适应决定是否分离与调用何种专家。给定一段音频，编排器先生成结构化音频理解块，列出语音、歌声、音乐与环境声成分及其起止时间或声源归属。再生成条件规划块，若人声与背景重叠则先调用 Demucs v4 分离为人声与背景流，否则直接在原时间段上路由。随后按内容类型调用四个 XLSR-AASIST 领域专家，返回二值预测与 0 到 1 之间的置信分数作为工具观测。编排器基于 Qwen2.5-Omni-3B 并以 LoRA 微调，仅对理解、规划、工具调用、证据描述与最终答案标记优化监督微调目标，聚合时任一专家判假则整段判假。

**关键实验与核心代价：** 在包含时间过渡 C1、声重叠 C2 与混合 C3 的混合真实性基准上，以宏平均 F1 为指标，联合训练下 ToolDF 复合平均达 81.89%，高于最强单体基线 XLSR-AASIST 的 78.17% 与固定管线的 67.50%，论文报告分别高出 3.72 与 14.39 个百分点。分项上 C1 为 91.21%，C2 为 77.66%，C3 为 76.81%，其中 C2 略低于固定管线的 78.55%，但 C1 与 C3 明显占优，单类型平均为 86.54%，复合平均与预言机路由版本 82.85% 的差距仅 0.96 个百分点。消融显示去掉规划阶段严格 F1 跌幅最大，C1、C2、C3 分别降至 44.08%、20.87% 与 34.33%，去掉音频理解与去掉描述也大幅降低解析率与分数，去掉描述时 C2 解析率降至 23.69%。细粒度定位按 DCASE 段级与事件级 F1 评估，复合设置事件级宏平均在 C1 达 94.24%，C3 为 87.62%，表明可定位时间区域与声源证据。代价方面自适应分离避免了不必要伪影，但论文未报告推理时延、实时因子或显存开销等部署成本。

**适用边界与深读导览：** 结论依赖外部的分离开关与领域专家可靠性，误差会向上传播，且基准由公开单域语料按规则拼接而成，分布与编辑复杂性不及真实对抗篡改。评估未包含 PartialSpoof 等单话语内局部伪造基准，也未做人工可解释性打分，代码与数据集已公开，可对照工具执行轨迹核查证据。需深究早失聚合公式、监督轨迹构造与阈值选择可查阅下方方法概述与细节详述对应段落，消融与定位数值见实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：联合训练下复合平均81.89%超最强单体3.72个百分点且距预言机仅0.96点，C1与C3优势明确可核对。

- 核心优势：以早失规则形式化多成分混合真实性并设计理解-规划-调用-聚合四阶段自适应编排与监督轨迹目标。

- 核心优势：构建97万级混合基准含37.99万复合样本并对FakeMusicCaps按基名重划分防背景泄漏。

- 主要短板：依赖外部份离与领域专家致误差向上传播，基准为规则拼接且未纳入PartialSpoof局部伪造验证。

- 主要短板：未报告推理时延实时因子或显存开销，多专家串行开销与失败回退未评估，缺工程实测。

🔗 **开源资源**

- 论文所列链接：<https://github.com/rlataewoo/tooldf> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 121. [语义与声学纠缠的统一音频口令化](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-851-590bbde858/)

> 英文题目：*[EntangleCodec: A Unified Discrete Audio Tokenizer via Semantic\-Acoustic Entanglement](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-851-590bbde858/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.851/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.851.pdf)

👥 **作者与机构**

- Hui Li：Fudan University
- Yangfan Gao：Fudan University
- Junlin Shang：Fudan University
- Changhao Jiang：Fudan University
- Tao Gui：Fudan University
- Qi Zhang：Fudan University
- Xuanjing Huang：Fudan University

📌 **核心摘要**

**问题与瓶颈：** 输入为 24 kHz 连续音频，覆盖朗读语音、音乐与环境声，输出为可直接送入音频大模型的离散词元，要求同一词元同时支撑高保真重建与语义推理。现有重建导向编解码器保留声学细节但语义不足，语义感知词元器多用语义与声学双编码器加晚期融合，存在冗余与对齐负担，且语义监督多限于自动语音识别转写，忽略说话人、情感、韵律、场景与音乐结构等非文本线索。

**核心思路与方法架构：** 与最接近的双流基线的实质增量是在量化前以单一共享编码器纠缠语义与声学，并以大模型生成的丰富描述替代纯转写做对比对齐，保留单码本量化与流匹配扩散解码。以 1 秒语音为例，24 kHz 波形先变为 128 维对数梅尔谱，帧率为 50 Hz，线性映射到 768 维并拼接可学习类别 token 后送入 Transformer 编码器，帧级输出为统一语义声学表示，类别输出经 512 维投影与 12 层文本编码器对齐，帧级表示再经多层感知机映射到 14 维并做 L2 归一化后进入单码本向量量化得到 Zq，Llama 式流预测器以 Zq 为条件前缀预测速度场并经 Vocos 声码器合成波形。训练分两阶段，第一阶段联合优化流匹配、对比与向量量化承诺损失 500k 步，第二阶段冻结编码器与量化器并丢弃文本编码器，仅以流匹配加对抗损失精修解码器 200k 步，推理以单步 Euler 采样并默认用 1.0 的无分类器引导系数。

**关键实验与核心代价：** 在重建上，EntangleCodec 在语音上取得 UTMOS 3.96 分，低于 Xcodec2 的 4.02 分，浊音/清音分类分数（F1，↑）为 0.98 与最优持平，声音平均 4.11 分与音乐平均 5.42 分均列第二，显示统一设计未明显牺牲重建。在理解上，同一 Qwen3-0.6B 主干下 EntangleCodec 在 MMAU-mini、MMAU 与 MMAR 上分别为 34.2%、35.1% 与 34.3%，分别高于次优离散基线 1.5、2.5 与 7.4 个百分点，0.6B 模型以少 22 倍的参数量超过 SALMONN-13B 0.3%、0.6% 与 1.1%，超过 GAMA-7B 3.1%、1.6% 与 7.9%，扩展到 8B 后达到 56.2%、52.6% 与 42.6%，在 MMAU-mini 与 MMAR 上报告为最优。在生成上，文本到语音词错率（WER，↓）为 9.8%，低于次优的 12.1%，UTMOS 为 3.89 高于次优的 2.95，文本到音频文本音频对齐分数（CLAP Score，↑）为 0.17 高于次优的 0.04，但美学质量平均低于 Xcodec。论文未提供人工 MOS 听测，仅用 UTMOS 等神经代理指标评估自然度。关键消融显示完整模型语音 UTMOS 为 3.96，去掉对比损失后为 3.04，去掉丰富描述后为 3.24，去掉第二阶段后为 3.40，对应退化分别为 0.92、0.72 与 0.56。

**适用边界与深读导览：** 结论成立前提是丰富描述质量可靠、Qwen3 系列主干与匹配压缩设置下的编解码器控制比较，以及以英语朗读与 AudioSet 类场景为主的评测覆盖，未验证 30B 或 70B 更大规模、细粒度情感变化与复杂和声，以及强混响与长时对话下的失效行为。论文给出代码与权重共用地址 https://github.com/luckyerr/EntangleCodec，该地址本次核验不可访问，未确认可直接复现。深究编码器公式与两阶段损失权重可查下方方法概述，定量对比与消融细节可查实验结果表格与相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一Qwen3-0.6B控制协议下在MMAU-mini、MMAU、MMAR上分别为34.2%、35.1%与34.3%，对次优领先1.5、2.5与7.4个百分点且三域重建保持前二。

- 核心优势：三组直接消融量化因果贡献，去掉对比损失、丰富描述与第二阶段后语音UTMOS分别退化0.92、0.72与0.56，定位语义对齐与精修作用。

- 核心优势：量化前以单一共享Transformer编码器纠缠语义与声学，并以大模型四维丰富描述替代纯转写做CLIP式对比对齐，配合流匹配扩散解码的两阶段设计完整自洽。

- 主要短板：全部听感与自然度结论依赖UTMOS与AudioBoxScore等神经代理指标评估，未提供人工MOS盲测人数、样本量与置信区间对照。

- 主要短板：码本大小与编码器层数等关键量化配置在论文中未说明，且训练时长与解码温度束宽等复现要素缺失，影响完整复现。

🔗 **开源资源**

- 代码相关资源：<https://github.com/luckyerr/EntangleCodec> — 链接不可用（HTTP 404）

- 模型相关资源：<https://github.com/luckyerr/EntangleCodec> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 122. [无关供体为何更能帮助濒危语言语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1246-883a2e309e/)

> 英文题目：*[A Family Affair: Counterintuitive transfer effects in ASR for endangered languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1246-883a2e309e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1246/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1246.pdf)

👥 **作者与机构**

- Emily Prud’hommeaux：Boston College
- Hunter Scheppat：Boston College
- Nicholas Hernandez：Boston College
- Eric Le Ferrand：University at Buffalo

📌 **核心摘要**

**问题与瓶颈：** 本文面向 7 种台湾南岛语系福尔摩沙亚群濒危语言的自动语音识别（ASR，Automatic Speech Recognition），输入为录音室朗读式语音，输出为拉丁字母转写文本。主流做法是从多语自监督预训练模型微调到少量目标语转写音频，但在仅约 5 小时目标语数据下词错率（WER，越低越好 ↓）仍居高不下。常见设想是用同语系亲缘语言数据增强训练，认为谱系相近带来声学与词汇共享因而更有效。然而该设想在基于 Transformer 的大模型微调流程中缺乏与语内增量和非亲缘语言的严格对照，数据量常以时长衡量而忽略语速差异，导致增益来源无法归因。

**核心思路与方法架构：** 与最接近的单阶段小数据基线相比，实质增量是先在约 222K 个音素的供体语言上微调整个 XLSR-53 再转向目标语的二阶段微调，保留统一字符词表与整句离线解码流程。语音经 XLSR-53 编码器提取表示后接联接时间分类（CTC，Connectionist Temporal Classification）层输出字符序列，再由基于目标语训练转写构建的三元词级语言模型（LM，Language Model）经 pyctcdecode 重打分得到词序列。供体与目标数据量以通用音素识别器 Allosaurus 输出的音素数对齐而非时长，供体各约 222K 个音素，目标小数据各约 5 小时约 100K 个音素，大基线多为约 10 小时约 210K 个音素，阿美语大基线为例外仅 162,944 个音素与 8.820 小时。训练时不冻结语音特征，CTC 训练至多 30 轮且均在 30 轮前收敛，解码仅用目标语训练文本构建 LM，直击小数据下表示欠适应的根因而非引入新架构。

**关键实验与核心代价：** 在 7 种目标语各自 80 / 20 随机划分且测试集固定的条件下，语内数据倍增的大基线显著低于小基线，例如阿泰雅尔语词错率（WER）从 44.70% 降为 21.01%，阿美语从 37.48% 降为 21.38%，均以同一测试集和三元 LM 解码比较，方向为越低越好。更关键的是，二阶段转移几乎全面优于小基线，且非亲缘供体降幅恒大于最佳亲缘供体，混合效应回归证实福尔摩沙供体改进显著更小（β = -0.06，95% CI [-0.11, -0.01]，p = 0.010），而他加禄语初模型中与非亲缘供体无显著差异（β = +0.01，p = 0.78）。加入子词重叠与音频质量等协变量后福尔摩沙惩罚扩大至 β = -0.20，p < 0.001，他加禄语优势为 β = +0.35，p < 0.001，子词重叠 β = +0.04，p = 0.001，非侵入式语音质量评估（NISQA，越高越好 ↑）β = +0.16，p < 0.001。最佳供体 WER 在除鲁凯语外的全部目标语上低于大基线，配对 Wilcoxon 符号秩检验 W = 25，p < 0.05，附录字符错率（CER，越低越好 ↓）趋势基本一致且无人工主观听测，仅以 NISQA 作为神经代理质量指标。代价是需为 8 种供体与 7 种目标组合分别微调数十个模型，原文未披露 GPU 型号与耗时及实时率，复现成本集中于重复微调而非单模型规模。

**适用边界与深读导览：** 结论成立前提是福尔摩沙语系内 7 种目标语、8 种供体、XLSR-53 单架构与音素数对齐的 5 小时与 10 小时级数据配比，未覆盖其他语系、Whisper 或 MMS 等架构及真实田野噪声与说话人多样性条件。XLSR-53 预训练见过数万小时英语与各约 100 小时斯瓦希里语与他加禄语而未见匈牙利语与福尔摩沙语，但匈牙利语仍有效，混杂影响未解耦。表 1 注记测试句曾被包含于供体模型训练而未被包含于大基线训练，跨条件可比性受此不对称影响，原文未进一步解耦。未提供音频演示页可对照试听，部署时跨域鲁棒性与数据伦理仍需社区验证。欲深究两阶段流程、音素数对齐细节与回归设定可查阅下文方法概述和架构与实验结果中的基线与回归表，附录 CER 与相似度热图可作交叉核对。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：以Allosaurus音素数约222K对齐供体数据量，消除慢速朗读与演讲语速差异，控制严谨且可核对。

- 核心优势：7目标语乘8供体二阶段转移全面对照小大基线，混合回归与Wilcoxon证实非亲缘优势且多数超越语内倍增。

- 核心优势：提供可访问代码与数据划分，附录CER趋势平行并保留鲁凯等反例，负结果未隐藏。

- 主要短板：表1注记测试句曾参与供体训练而未参与大基线训练，跨条件可比性受不对称影响且未解耦。

- 主要短板：仅验证XLSR-53单架构与福尔摩沙单语系，未覆盖田野噪声与说话人多样性，外推受限且缺多种子方差。

- 主要短板：未披露采样率、学习率、批量、优化器与硬件耗时，复现需猜测关键训练配置。

🔗 **开源资源**

- 代码相关资源：<https://github.com/FormosanBank/A-Family-Affair-ASR> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 123. [动态细则如何让音频指令对齐评测更灵敏可解释](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1249-01e51d4f04/)

> 英文题目：*[AnyAudio\-Judge: A Dynamic Rubric\-Based Benchmark and Evaluator for Audio Instruction Following](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1249-01e51d4f04/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.2/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1249/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1249.pdf)

👥 **作者与机构**

- Haitao Li：Zhejiang University；Shanghai Innovation Institute
- Tian Tan：Shanghai Jiao Tong University
- Yang Yuguang：Tencent Hunyuan
- Shan Yang：Tencent Hunyuan
- Xie Chen：Shanghai Jiao Tong University；Shanghai Innovation Institute

📌 **核心摘要**

**问题与瓶颈：** 指令引导音频生成需要判断文本指令与生成音频是否对齐。输入是描述说话人、情感、音色、背景、事件时序或音乐风格的复杂文本，输出是语音、环境声、音乐或混合音频与指令是否匹配的判定。现有 CLAP 相似度只能给出全局粗粒度相似而难以定位细粒度属性失配，人工评测昂贵且难扩展。通用大模型的单次整体式是或否判断把多属性耦合在一起，缺乏可解释性，也缺少刻意构造难负样本的多域判别基准。

**核心思路与方法架构：** 与最接近的整体式大模型判断相比，实质增量是保留模型判断主体但把一次整体判定改为按指令动态生成可变数量独立可验证二元细则并聚合细则满足概率。以单条样本为例，指令被大模型分解为是否男声、是否轻声、是否悲伤、是否有钢琴背景、音量是否渐强等 5 个细则。评测器对每个细则比较是与否回答的对数几率，经双路归一化得到满足概率后取平均作为最终对齐分。关键模块包括经 Qwen3-30B-A3B-Instruct-2507 实现的细则生成、由专用评测器完成的逐项二元验证与概率聚合，以及含逐细则标签和思维链依据的 105K 语料构建。训练先全参数监督微调建立格式追随，再用低秩适配的群组相对策略优化聚焦难例。论文未主张流式或实时部署，额外细则生成开销直接对应可解释性收益。

**关键实验与核心代价：** 在 AnyAudio-Judge Bench 中文子集上以分类准确率为指标，AnyAudio-Judge 平均为 85.26，高于最强可比基线 Gemini-2.5-Pro 整体式判断的 80.01。英文子集上为 84.45，高于同一基线的 77.72。英文清晰矩阵显示其在 SPEECH-GEN 子集为 78.85，低于 Gemini-2.5-Pro 整体式的 79.20，说明平均最优不等于所有单列最优。在外部 PAM 上以皮尔逊线性相关、斯皮尔曼秩相关和肯德尔 tau 为指标，AnyAudio-Judge 为 0.614、0.601 和 0.435，均高于次强基线按指标分别为 0.582、0.589 和 0.429 的结果。消融显示中文从整体判断 65.33 到动态细则 76.66 再到监督微调 84.02 再到联合优化 85.26 逐步提升。下游以 DiTAR 为基座的指令语音合成强化学习中奖励曲线稳步上升，Gemini 自动分从 69.6 变为 72.9，人工偏好为胜 34.6%、平 38.5%、负 26.9%。论文未提供 MOS 或 UTMOS、DNSMOS 等神经代理指标对比，也未报告听众数与置信区间。最显著代价是四次 rollout 筛选后仅 8,454 个难例用于策略优化且细则生成增加推理时间。

**适用边界与深读导览：** 结论成立前提是细则分解充分覆盖显式约束、中英提示翻译对等且口语内容保持不变、混合音频仅用真实电影片段。论文承认的未覆盖场景包括隐含约束遗漏、单属性过度切分、低质量分解导致的误判以及其他语言和实时部署。论文声明基准、语料与模型在同一代码仓库地址提供，本次分析未做外部网络连通性验证。深究双路归一化与平均聚合公式含义可看方法概述和架构，深究平均与单列差异及消融与外部泛化可看实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：动态细则范式中文65.33提升至76.66再经训练至85.26，英文同步提升并超越Gemini-2.5-Pro整体判断。

- 核心优势：构建7920样本七子集中英对称难负基准与105K逐细则标签加思维链语料，覆盖语音环境音乐混合四域。

- 核心优势：外部PAM三相关0.614、0.601和0.435均居首，下游DiTAR强化后Gemini分69.6升至72.9并有人偏好增益。

- 主要短板：下游人工偏好仅报告胜34.6%平38.5%负26.9%，未给出听众数与置信区间且无MOS或神经代理指标对比。

- 主要短板：难负扰动与逐细则标签均由Qwen3与Gemini生成，CLAP阈值0.6与0.5为启发式且无敏感性分析，可能继承幻觉偏差。

- 主要短板：动态细则增加一次大模型分解推理时间，论文明确未主张流式实时部署，适用范围限于离线整句对齐判定。

🔗 **开源资源**

- 论文所列链接：<https://github.com/CuCl-2/AnyAudio-Judge> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 124. [误导文本下音频大模型偏听文本与门控校准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1489-55c97924aa/)

> 英文题目：*[Modality\-Specific Gating for Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1489-55c97924aa/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.7/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1489/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1489.pdf)

👥 **作者与机构**

- Zhenni Ren：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Juan Wang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Qiuchi Li：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Lei Li：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Chunxiao Gao：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Huaping Zhang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Baohua Zhang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 大音频语言模型将音频编码器与预训练文本大语言模型耦合，音频特征经投影进入大语言模型嵌入空间，以类 token 前缀与文本指令联合解码。论文研究推理时声学接地问题，输入为音频信号 a 与文本提示 x，输出为序列 y，正确决策应主要由 a 决定，但 x 可能中性、一致或冲突。由于共享因果自注意力在全部可见位置上做 softmax 归一化，音频 token 与指令 token、系统模板 token、已生成 token 直接竞争注意力质量。作者在 MCR-Bench-VSC 全量子集上用贪心解码探测发现，文本相关 token 占据大部分注意力，音频份额有限，且随解码推进与对抗提示加入被进一步压缩，早期偏向文本的隐状态会使后续查询持续关注文本，形成反馈回路。

**核心思路与方法架构：** 与最接近的推理时重加权基线 MATA 相比，本文增量是可学习的查询条件门控与全局尺度因子分解，并在冻结主干下做参数高效微调。信号经音频编码器与投影得到音频 token 嵌入，与文本 token 拼接进入解码器。在每一解码层，当前查询隐状态 h_t 经共享投影 W 得到有界门控分数 r_t = σ(W h_t)，取值在 0 与 1 之间，再乘以可学习全局标量 β 与音频位置指示向量 m_audio，得到偏置行 B_t = β r_t m_audio。该偏置只加到音频键的解码前注意力对数几率上，即 softmax(q_t K^T / √d_k + β r_t m_audio)，原始注意力计算形式与主干结构不变。m_audio 由输入标识中的音频特殊 token 标识 `<|AUDIO|>` 确定，r_t 逐层按本层隐状态计算而 W 跨层共享，β 跨步共享但有效偏置仍随步变化，训练另加门控正则以防声学门欠激活。

**关键实验与核心代价：** 标准评测在 VocalSound 测试集 3,594 个片段与 MELD 测试集 2,610 条话语上进行，指标为准确率 ACC、加权准确率 WA、非加权准确率 UA 与加权 F1 值 WF1。Qwen2-Audio-7B-Instruct 加 MSG 后 VSC 准确率为 0.947，高于基线 0.940 与同基座 MATA 复现 0.909。MELD 上该组合 WF1 为 0.509，高于基线 0.393，Qwen2.5-Omni-7B 加 MSG 后 WA、UA、WF1 从 0.504、0.328、0.489 变为 0.574、0.391、0.558。在 MCR-Bench 每变体 1,000 个样本的对照下，Qwen2-Audio 基座加 MSG 后 VSC 对抗与无关准确率为 0.929 和 0.948，高于同条件最强非 MSG 基线 0.860 和 0.866，SER 对抗与无关准确率从 0.000 和 0.278 变为 0.212 和 0.473。代价方面，Qwen2-Audio 基座可训练参数为 10.35M，约占 8.41B 基座参数的 0.12%，SER 可信提示准确率从 1.000 降为 0.847，Qwen2.5-Omni 基座从 1.000 降为 0.867，但仍高于各自中性提示准确率。消融显示完整 β 加 r 组合取得最高 Macro 准确率与模态鲁棒分数。

**适用边界与深读导览：** 结论成立前提是短标签判别与音频证据主导的评测协议，未验证长音频推理、多说话人交互、音乐理解、全双工对话与开放式问答，也未在不暴露内部状态的闭源系统上验证。情感数据天然类别不平衡与说话人、语言、录音条件覆盖有限，可能影响少数类评估。可对照附录提示词与三次独立随机种子均值标准差复核稳定性，深究注意力分配定义与门控公式可查阅下方方法概述与实验结果对应表格及相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出查询条件门控与全局尺度因子分解的音频偏置机制并保持注意力归一化结构不变。

- 核心优势：在两基座上实现对抗与无关提示下大幅改善并保留文本注意力不坍缩的解码行为证据。

- 主要短板：结论仅限短标签声学判别，未验证长音频多说话人音乐理解与开放式问答等场景。

- 主要短板：可信提示下情感识别忠实度可测量下降且未给出部署阈值建议影响落地判断。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 125. [自然语言作接口与原型池化缓解多语对话情感识别的稀有类崩塌](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1611-984679cd3a/)

> 英文题目：*[UniMER: Multilingual Multimodal Emotion Recognition with Prototype\-Guided Attention Pooling](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1611-984679cd3a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[文本会话情绪识别](/audio-research-portal/papers/?concept=task.conversational-text-emotion-recognition)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.4/10 | 技术严谨 6.9/10 | 实验充分 7.6/10 | 清晰度 5.8/10 | 影响力 3.8/10 | 开源 6.0/10 | 可复现 8.6/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1611/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1611.pdf)

👥 **作者与机构**

- Yinghua Qin：机构信息未能从会议 PDF 纯文本可靠映射
- David C\. Anastasiu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 会话情绪识别需依据话语文本、前文语境及可选的音频、视觉与面部动作单元推断 7 类 Ekman 情绪标签，但在 11:1 至 25:1 的极端类别不平衡下，主流图模型与融合模型在多数类上达到 65% 至 70% 准确率的同时，在 Fear 与 Disgust 等少数类上 F1 近乎为零，只学会预测多数类。已有评测几乎只覆盖英语，尚不清楚模型捕捉的是情绪本身还是英语表层模式，而中文间接表达与 Akan 语韵律强调等文化差异会改变同一情感的表层实现。常规多模态路线为每种模态训练专用编码器再对齐融合，每新增一种模态或语言就要重设融合结构，工程复杂度随组合数快速增长。

**核心思路与方法架构：** 与最接近的模态专用编码器加融合基线相比，UniMER 的实质增量是用自然语言作为统一接口替代所有编码器与融合层，保留单个文本骨干处理全部模态与语言。对一条 MELD 英语话语，系统先用 OpenFace 提取动作单元并定位峰值帧，再由多模态大语言模型 Gemma-3n-E4B-it 分别描述音频音调、峰值帧表情与视频动态并合成为文本摘要，与前文语境和当前话语拼接为统一输入，把异构嵌入对齐简化为字符串拼接。冻结的指令模型 Gemma-3-12B-it 加每数据集独立的低秩适配 LoRA 模块处理该输入，仅更新 292M 参数，约占基座的 2.4%，其中 LoRA 秩为 64，作用于全部 48 层注意力与前馈投影。随后类原型注意力池化为每个情绪维护一个可学习原型向量作为专用注意力头的查询，对词元表示加权池化以保证稀有类始终拥有独立表征容量，最后经多层感知机与线性分类头输出标签，并以有效样本数加权交叉熵、标签平滑与 KL 正则联合训练以抑制多数类坍缩。

**关键实验与核心代价：** 在 MELD 英语 18:1 测试上，UniMER 最优种子准确率为 71.1%，加权 F1 为 70.7%，宏 F1 为 58.7%，5 种子均值为 70.7 ± 0.4%、70.3 ± 0.5% 与 57.3 ± 1.3%，均高于最强图基线 LR-GCN 的 65.9%、65.3% 与 43.3%，其中均值宏 F1 提升 14.0 个百分点，Fear 与 Disgust 分别从约 10.8% 与 10.7% 升至 39.6% 与 48.1%。在 M3ED 中文纯文本 11:1 测试上，5 种子均值准确率为 56.3 ± 0.7%，加权 F1 为 55.5 ± 0.4%，最优为 56.9% 与 56.1%，均值准确率高于 MERC-PLTAF 的 53.6% 计 2.7 个百分点，均值加权 F1 高于 DialogueRNN 多模态融合的 52.3% 计 3.2 个百分点，但稀有类 Fear 最优仅为 15.7%。在 AkaCE Akan 语 25:1 测试上，最优宏 F1 为 45.0%，5 种子均值为 43.2 ± 1.5%，均值高于多模态 Transformer 融合基线的 31.7% 计 11.5 个百分点，最优高 13.3 个百分点，Fear 与 Disgust 从 0.08% 与 0.02% 升至 58.1% 与 40.0%。关键消融以去原型池化为基线时，去掉描述在 AkaCE 上宏 F1 下降 14.1 个百分点，在 MELD 上下降 2.7 个百分点。代价是单数据集在单张 A100 80 GB 上训练需 1.6 小时至 2.8 小时，峰值显存约 50 GB，推理为单次前向直判标签，描述离线一次性生成。

**适用边界与深读导览：** 上述结论成立前提是 7 类 Ekman 标签在三库完全对齐且每语言独立训练适配器，M3ED 因视频未公开发行仅验证纯文本，未证明完整多模态在中文上的增益，AkaCE 稀有类测试仅 11 条至 26 条导致单类 F1 方差大，最优单种子数字需结合均值与标准差解读。跨数据集零样本转移质量随语系距离下降，如 MELD 训练模型在 AkaCE 上准确率为 52.2% 但宏 F1 仅 23.3%，呈多数类预测。欲深究原型查询的能量与权重计算可查方法概述和架构的公式 3 至公式 6，文化特异的中性吸收与唤醒混淆可查实验结果的混淆矩阵与跨语言分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三语三库宏F1均超越可比图与融合基线且报告5种子均值标准差，AkaCE稀有类从近零提升至58.1%与40.0%。

- 核心优势：以自然语言摘要统一多模态与多语言，冻结Gemma-3-12B加2.4%LoRA与类原型注意力池化公式完整可核对。

- 主要短板：M3ED因源电视剧版权视频未公开发行只能用纯文本验证，未证明完整多模态在中文上的增益。

- 主要短板：AkaCE稀有类测试仅Disgust11条Fear16条且明细取自最优种子，均值加权F1低于基线方差大。

- 主要短板：表6中DialogueLLM数值列错位影响可读性，语境长度按库分别调优而非统一增加理解负担。

🔗 **开源资源**

- 代码相关资源：<https://github.com/davidanastasiu/unimer> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 126. [ChildVox 从心肺音到学龄对话的儿童声音统一基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1756-b6a3d376eb/)

> 英文题目：*[ChildVox: A Speech, Audio, and Large Audio\-Language Model Benchmark in Understanding and Characterizing Sound across Childhood](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1756-b6a3d376eb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1756/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1756.pdf)

👥 **作者与机构**

- Tiantian Feng：University of Southern California
- Anfeng Xu：University of Southern California
- Xuan Shi：University of Southern California
- Aditya Kommineni：University of Southern California
- Shakhrul Iman Siam：The Ohio State University
- Megan Micheletti：University of California, Los Angeles
- Zhonghao Shi：Harvard University
- Helen Tager\-Flusberg：Boston University
- Mi Zhang：The Ohio State University
- Lynn K Perry：University of Miami
- Catherine Lord：University of California, Los Angeles
- Daniel Messinger：University of Miami
- Shrikanth Narayanan：University of Southern California

📌 **核心摘要**

**问题与瓶颈：** 儿童从出生到学龄的表达覆盖心肺生理音、哭声等发声、规范与非规范音节以及连续口语，输入为重采样至 16 kHz 的录音，输出涉及类别标签、说话人时间戳与词或音素转写文本。现有儿童语音工作多聚焦自动语音识别，难以刻画无语言或发音障碍儿童的非言语线索，也难以捕捉生理音中的健康信息。根本困难在于发育声学变异大、发音偏离成人分布、自然交互噪声重，且不同阶段信号的频谱与时序特性差异显著，单一成人数据训练的识别管线无法直接迁移。

**核心思路与方法架构：** 与最接近的儿童自动语音识别评测相比，实质增量在于把 17 个数据集的 20 余个子任务纳入一致评测协议，并构建仅用公开资源的 ChildVox-Balanced 子集，每类训练 2,000 个与测试 50 个样本，MyST 与 TinyVox 取 10,000 个训练与 500 个测试样本，共计 64,641 个录音以支持大音频语言模型的有监督微调。编码器侧并列通用音频自监督、儿童中心自监督与大规模语音识别预训练表示，结构上对全部编码器层表示做可学习加权平均，再经一维逐点卷积与时间平均送入全连接分类器，SSAST 做全模型优化，其余主干冻结并在前馈层插入 rank 64 的 LoRA 模块。大音频语言模型侧以 Whisper-Large-v3 编码器衔接 7B 量级语言模型，在语言模型查询与键与值与下投影与上投影及音频编码器前馈层插入 rank 64 的 LoRA 模块，并为每数据集设计含类别定义的系统提示。全部音频保留至少 200 ms，多数分类任务最长 10 秒，无固定划分数据集采用按被试或语句的五折交叉验证，训练与开发按 80 与 20 划分。

**关键实验与核心代价：** 在交互口语上，NLS 分离错误率（Diarization Error Rate, DER ↓）显示 Whisper-Large 为 17.70，Whisper-Small 为 18.70，ADOS2-Mod3 上对应数值为 42.50 与 44.00，MyST 词错误率（Word Error Rate, WER ↓）为 14.80，Whisper-Small 为 15.93，Parakeet-TDT 为 15.82，ADOS 转写上 Whisper-Large 为 40.20，Parakeet-TDT 为 45.60，表明模型规模是口语任务的主导因素。生理音与发声任务呈现互补格局，通用音频预训练在宽域儿童事件上占优，儿童中心自监督表示在早期音节模式上保持竞争力，而哭因分类整体偏低且 AudioFlamingo 3 在 TinyVox 上出现 0.958 的音素错误率（Phoneme Error Rate, PER ↓），经人工核查归因于自由描述与幻觉式转写。专有比较限于 5 个公开数据集的零样本设置以避免向第三方 API 传输受限数据，Gemini 3.5 Flash 温度 0.1 平均宏观平均 F1 分数（Macro-F1 ↑）为 0.414，温度 1.0 降至 0.378。代价侧论文未披露硬件型号与训练时长与优化器与损失权重与解码束宽，仅披露学习率、轮次、批量与增强等配置。

**适用边界与深读导览：** 结论成立前提为以英语儿童口语为主、私有 NLS 与 ADOS2-Mod3 仅用于内部评测，TinyVox 音素实验仅用大音频语言模型因所评语音识别解码器词元空间与音素目标不兼容，跨语言与跨人口学泛化未经验证，标注主观性与零样本提示敏感性仍限制哭因与情感结论的外推。公开集基准模型通过 GitHub 仓库发布，私有交互数据不对外。需深究加权融合与 LoRA 插入位置、系统提示设计与五折划分细节，可查阅下方方法概述和架构、细节详述与附录 A 至附录 E 对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将17个数据集20余子任务纳入统一16kHz采样与话语级Macro-F1/DER/WER协议并按被试五折划分，覆盖生理音到口语全发育轨迹。

- 核心优势：并列比较自监督、ASR与大音频语言模型并揭示规模效应与预训练路线互补格局，附AudioFlamingo3幻觉转写人工核查失败证据。

- 核心优势：构建仅用公开资源的64641录音ChildVox-Balanced子集并发布公开集基准模型，支撑大音频语言模型有监督微调。

- 主要短板：私有NLS与ADOS2-Mod3仅内部评测外部无法验证，且平衡子集每类截断至2000训练样本改变原始长尾分布。

- 主要短板：专有Gemini比较限5个公开集零样本且因预算仅单次运行，温度敏感性结论统计稳定性不足。

- 主要短板：未披露优化器、损失权重、硬件型号时长与解码束宽等关键复现配置，仅披露学习率轮次批量与增强配置。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 127. [语音识别幻觉的解剖：终端编码器阶段如何成为接地边界](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1771-f4c913ad14/)

> 英文题目：*[The Anatomy of an ASR Hallucination](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1771-f4c913ad14/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing) → [中间层词表透镜](/audio-research-portal/papers/?concept=method.logit-lens)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.6/10 | 技术严谨 7.7/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1771/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1771.pdf)

👥 **作者与机构**

- Hamees Sayed：Smallest AI
- Apoorv Singh：Smallest AI
- Kumar Aman：Fast Code AI
- Akshat Mandloi：Smallest AI

📌 **核心摘要**

**问题与瓶颈：** 语音识别有时输出与语音无关的流畅文本，论文将其视为更广泛的接地失败的一种可能后果，即转写不再被声学证据充分约束。现有缓解集中在解码器侧，如内部语言模型估计与换能器预测器修正，而 CTC 与 RNN-T 这类生产主流模型缺乏编码器沿程定位。环境退化与说话人背景偏移下错误集中，但输出何时脱离音频约束仍不清楚。

**核心思路与方法架构：** 与最接近基线的实质增量是并行考察两套独立训练的 NVIDIA NeMo Conformer-Large 编码器，一套配无状态 CTC 头，一套配自回归预测器加联合网络，在各自模型内建立定位再报告跨模型复现而非共享因果。沿单条 16 kHz 输入样本追踪，1 秒约 16000 个采样点经 4× 卷积下采样与 40 ms 帧移变为 25 帧表示，逐块经 512 维、8 头 Conformer 块变换，末块输出直接送入冻结的训练头解码。两编码器各约 120 M 参数，CTC 头为映射到 129 类词表的 1×1 卷积，换能器头为 LSTM 预测器经 640 维联合网络映射到 1025 类词表，全程冻结推理无需重训编码器。分析工具分工明确，跳层干预检验必要性，编码器透镜检验冻结头何时可读，有效秩刻画方差方向数，线性探针检验声学与字形信息可读性，预测器批量均值替换检验上下文贡献，所有解码与干预在单块 NVIDIA H200 GPU 上完成。

**关键实验与核心代价：** 在 WildASR 的 7 个划分上，绕过中间段 L = 2–13 仅使散度率 (DR，越低越好 ↓) 变化 CTC 不超过 6.5 pp、RNN-T 不超过 8.5 pp，而绕过末块使 DR 上升 CTC 为 +94 至 +99 pp 均值 +97 pp，RNN-T 为 +42 至 +88 pp 均值 +71 pp，并伴随词错率 (WER，越低越好 ↓) 均值 +101 pp 与 +92 pp。同一末端一至两块内有效秩峰到末下降 CTC 为 24–41%、RNN-T 为 18–44%，CTC 字形探针准确率从 L = 15 的 0.811 经 L = 16 的 0.919 升至 L = 17 的 0.990，而六分类畸变类型探针从 L = 1 的 0.978 与 0.981 衰减至末层 0.38 与 0.42。内容异质打乱批下预测器均值替换在全条件下导致 DR 为 83–92% 与 WER 为 367–512%，表型为重复崩溃而非流畅编造。基线旗标经严格法官验证精度仅 CTC 为 0.005，RNN-T 为 0.069，354 个已判干预输出中流畅编造为 0 个。方法代价为诊断性冻结推理，探针仅为单层线性层，以 AdamW 训练 1500 步并在每类至多 8000 帧上做分层均衡，透镜与跳层只重解码每划分前 200 条且解码批量为 4，法官验证采用温度为 0 的 Gemini 2.5 Pro 对全部旗标与每条件 100 条未旗标输出判分。末端干预本身即是最显著代价，中间段跳层近乎无损而末块缺失直接引发长文本过发射与 WER 爆炸，零值与空等价替换更在全条件下饱和至 DR 为 94–100% 与 WER 为 2,956–3,578%，故未作主结果采用。

**适用边界与深读导览：** 结论成立前提是英语 Conformer-Large、贪婪解码与前 200 条语篇子集，跨架构、跨语言与束搜索外推未验证，丢失接地被论证为幻觉的必要非充分条件。深读可对照下方方法概述查干预与透镜实现，对照实验结果查基线、消融与批量混杂数值，对照局限查法官偏差与子集结构风险。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：逐层跳层因果定位末块缺失致DR均值+97pp/+71pp，而中段L=2-13变化不超过8.5pp，对照清晰效应量极大。

- 核心优势：354个已判干预输出中流畅编造为0个，全量旗标经严格法官验证精度仅0.005/0.069，实现度量与语义幻觉分离。

- 核心优势：末端一至两块内有效秩压缩18-44%、冻结头首次可读与CTC字形探针0.811升至0.990多测量收敛印证。

- 主要短板：仅两套英语Conformer-Large检查点、贪婪解码与每划分前200条非随机子集，跨架构跨语言与束搜索外推均未验证。

- 主要短板：语义分类完全基于同一温度0的Gemini法官五分类，缺少人类盲标复核，且RNN-T透镜替换路径带2.3-12.5pp机械开销。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 128. [情感表达攻击下的语音伪造检测：AffectDF 基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1806-980b4239bc/)

> 英文题目：*[AffectDF: The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1806-980b4239bc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1806/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1806.pdf)

👥 **作者与机构**

- Aurosweta Mahapatra：Johns Hopkins University
- Xiutian Zhao：Johns Hopkins University
- Shreeram Suresh Chandra：Johns Hopkins University
- Zihan Zhang：Johns Hopkins University
- Zongyang Du：Johns Hopkins University
- Ismail Rasim Ulgen：Johns Hopkins University
- Kong Aik Lee：Hong Kong Polytechnic University
- Nicholas Andrews：Johns Hopkins University
- Carlos Busso：Carnegie Mellon University
- Berrak Sisman：Johns Hopkins University

📌 **核心摘要**

**问题与瓶颈：** 语音伪造检测 (speech deepfake detection, SDD) 以语音波形为输入，输出真伪二分类分数，常用等错误率 (equal error rate, EER) 越低越好 ↓ 衡量。现有 ASVspoof 系列基准以中性朗读语音为主，而情感语音在基频、能量、语速与时序动态上变化剧烈，会遮蔽合成伪影并改变检测器依赖的声学模式。已有情感伪造数据仅覆盖声音转换 (voice conversion, VC) 或文本到语音 (text-to-speech, TTS) 单一范式，缺少大音频语言模型 (large audio-language model, LALM) 攻击与自发情感对照，难以回答情感是否破坏跨域泛化。

**核心思路与方法架构：** 核心洞察是用情感状态、说话风格与攻击范式的联合多样性逼迫检测器脱离域特定线索，检验真正的伪造泛化能力。沿真实情感语音到评测分数的表征流，AffectDF 先以表演式 ESD 语料与自发式 MSP-Podcast 语料为基数据，覆盖中性、快乐、愤怒、悲伤与惊讶 5 种情感，再用 CosyVoice 系列、StyleTTS2、F5-TTS、GenVC、ConsistencyVC、TriAAN-VC 等及 Qwen2.5-Omni、Kimi-Audio、MiniCPM 等 21 种攻击生成约 260 小时语音，训练、开发与测试集共 86,999、23,330 与 175,468 个样本且在说话人与攻击系统上互不重叠。基准评测沿同一音频输入比较五种常规检测器与 LALM 检测器，其中 Voxtral-Mini-3B 以单音频加固定提示输出 0 或 1 标记，推理时冻结全部参数并以对数几率的负对数似然经 Softmax 得到伪造概率，微调时仅更新秩为 16 的 LoRA 适配器而保持主干冻结。这种配对表演式与自发式、TTS、VC、情感声音转换 (emotional voice conversion, EVC) 与 LALM 攻击的设计，直击单一范式与单一风格训练导致伪影线索与情感韵律耦合的根因。

**关键实验与核心代价：** 在 ASVspoof2019 训练并在 AffectDF 评测的跨域设置下，以 EER ↓ 为指标，XLSR-Mamba 的 29.78% 低于同训练同评测条件下 ProSDD 的 31.04%，为该条件下该列最低值，但仍远高于其在 ASVspoof2019 域内的 0.20%，而 RawNet2 与 AASIST 分别恶化至 59.71% 与 56.40%，接近随机猜测。在 ASVspoof5 训练并在 AffectDF 评测时，ProSDD 的 EER 为 12.49%，低于同条件次优的 AASIST 的 18.00%，为该块最低值。在 AffectDF 训练并在 AffectDF 评测时，RawNet2 的 EER 为 23.17%，为该块最低值，但其在 ASVspoof2019 上的 EER 从 4.60% 恶化到 43.02%，显示情感训练以常规域退化为代价。仅提示推理的 Voxtral 在 AffectDF 上的 EER 为 54.20%，经监督微调后在 AffectDF 训练条件下的 EER 为 26.09%，提升有限，而仅用 8 个低层信号特征的逻辑回归在 AffectDF 测试集上的 EER 为 53.16%，说明区分不能靠简单通道捷径，论文未提供人工主观听测，仅用 EER 与最小串联检测代价函数 (minimum tandem detection cost function, min t-DCF) 报告。

**适用边界与深读导览：** 结论在情感化 TTS、VC、EVC 与 LALM 攻击混合、自发与表演式并存的英语情感条件下成立，未覆盖多语言、信道压缩以外的真实部署噪声与实时检测约束。欲复核攻击配置、训练超参与 LALM 评分细节，可查阅正文第 3 节构建流程、第 5 节跨域与情感细分结果及附录 B 至 D 的基线与提示说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以ESD表演式与MSP-Podcast自发式为基数据覆盖5种情感，用21种A01-A21攻击实现约260小时与285797样本规模且说话人与攻击系统互不重叠。

- 核心优势：同组检测器在ASVspoof2019、ASVspoof5、EmoFake与AffectDF上交叉评测并以8维低层逻辑回归53.16%证伪简单通道捷径，基线代表性强。

- 主要短板：表演式每攻击6000样本平均2.78-3.33秒与自发式约4107样本平均5.72-6.98秒时长不对等，且emotion2vec评估含EmoBox重叠及多EER超50%未讨论校准。

- 主要短板：数据集声称CC BY-NC 4.0发布但未找到精确可验证页面，原文未提及作者代码仓库与模型权重，仅第三方链接可达。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/Qwen/Qwen2.5-Omni-7B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/moonshotai/Kimi-Audio-7B-Instruct> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/openbmb/MiniCPM-o-4_5> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/swivid/f5-tts> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/yl4579/StyleTTS2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/FunAudioLLM/CosyVoice> → <https://github.com/QwenAudio/CosyVoice> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/FunAudioLLM/CosyVoice2-0.5B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/RMSnow/Vevo2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/caizexin/GenVC> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/winddori2002/TriAAN-VC> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 129. [长音视频先速览再放大：按需取证的工具调用推理](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2157-7ebd22ca54/)

> 英文题目：*[OmniReasoner: Thinking with Long Audio\-Video via Native Tool Use](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2157-7ebd22ca54/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2157/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2157.pdf)

👥 **作者与机构**

- Yu Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Qiufeng Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Caorui Li：机构信息未能从会议 PDF 纯文本可靠映射
- Ziyu Xiong：机构信息未能从会议 PDF 纯文本可靠映射
- Yi\-Dong Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Mingqi Gao：机构信息未能从会议 PDF 纯文本可靠映射
- Shuman Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Biao Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Chunfeng Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Anxiang Zeng：机构信息未能从会议 PDF 纯文本可靠映射
- Haibo Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chaofan Chen：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 长音视频推理的输入为时长为 T 的音视频流 x 与问题 q，输出答案 y，决定性证据在时间上稀疏并分布在视觉动作、口语短语、背景声及其视听时间重合之中。对全流保持均匀高保真会消耗大量上下文，而统一降采样虽保留覆盖却常抹除决定答案的细粒度线索。现有长视频自适应取证多围绕视觉证据设计，模型学会去哪里看，但未解决何时需要听、去哪里同时听看以及何时依赖模态间交互的联合决策问题。

**核心思路与方法架构：** 与最接近的纯视觉工具调用路线相比，OmniReasoner 保留低成本全局覆盖，增量在于把是否放大与放大到哪里作为后训练目标加以学习，并以绝对时间保持调用参数跨粒度有效。模型先以低帧率视频帧加完整音轨构建全局观测 g，再由策略决定直接回答或请求秒级区间放大，媒体环境返回该区间更高保真的局部音视频片段后，模型结合全局与局部共同推理得出答案。TimeAnchor 在每 2 秒音视频交织块前置普通文本时间标记，使放大请求以源流绝对秒表示，不绑定某种采样下的帧序号，无需新增特殊词元或架构改动。训练侧以多段拼接与异常插入合成已知区间监督，经有监督微调建立格式与基本放大策略，再以组相对策略优化精炼决策质量。

**关键实验与核心代价：** 以 Qwen2.5-Omni-7B 为基座，在同一评测框架下 OmniReasoner 高于基线，OmniVideoBench 从 29.3 变为 34.8，LVOmniBench 从 32.0 变为 35.4，VideoHolmes 从 24.4 变为 40.0，Daily-Omni 从 62.1 变为 64.2，WorldSense 从 45.4 变为 46.7，VideoMME 从 64.3 变为 65.4，均为百分制准确率且数值越高越好。增益随视频变长而扩大，10 分钟至 30 分钟段原文报告为 36.6（+9.9），同期放大调用率升至 84.8%，Charades-STA 上平均交并比从无锚点变体的 37.9 变为 41.3。关键消融显示移除返回片段与移除音频均导致下降，仅用强化学习而无监督冷启动则大幅退化至低于基线。两阶段后训练共耗费约 480 个 H100 GPU 小时，原文未提供推理时延或吞吐实测，评测均为自动准确率与定位指标，未涉及人工主观听测。

**适用边界与深读导览：** 结论在证据稀疏且依赖音视频联合证据的长视频问答中成立，对短中视频增益较温和，不覆盖多轮反复缩放、外部知识检索或代码执行等多工具协同，也不覆盖高风险场景下 grounding 幻觉的可靠性保障。深读可查下文方法概述了解全局到局部的数据流与 TimeAnchor 对齐机制，查实验结果了解主基准、消融对照与时长分桶下的调用行为差异。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以同一评测框架下同基座对照在六项公开基准上全部提升，且增益随视频变长而扩大至长视频段。

- 核心优势：具备直接因果消融支撑，移除工具返回与音频均导致下降且TimeAnchor提升定位平均交并比。

- 核心优势：以普通文本绝对秒标记实现跨粒度时间对齐，并以拼接偏移与替换窗口合成区间监督无需人工标注。

- 主要短板：VideoHolmes对比基线每视频仅用32帧而方法经放大获得更多帧，帧预算并不完全对等。

- 主要短板：全文无置信区间与显著性检验，时长桶内直接回答与工具使用准确率比较存在样本选择偏差。

- 主要短板：原文未提供推理时延或吞吐实测，结论不覆盖多轮缩放与高风险场景定位可靠性保障。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 130. [ParsVoice 大规模多说话人波斯语合成语料与自动构建流程](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2458-7fe9f52290/)

> 英文题目：*[ParsVoice: A Large\-Scale Multi\-Speaker Persian Speech Corpus for Text\-to\-Speech Synthesis](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2458-7fe9f52290/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.7/10 | 技术严谨 6.2/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2458/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2458.pdf)

👥 **作者与机构**

- Mohammad Javad Ranjbar Kalahroodi：School of Electrical and Computer Engineering, University of Tehran, Iran
- Azadeh Shakery：School of Electrical and Computer Engineering, University of Tehran, Iran；Institute for Research in Fundamental Sciences &#40;IPM&#41;, Tehran, Iran
- Heshaam Faili：School of Electrical and Computer Engineering, University of Tehran, Iran

📌 **核心摘要**

**问题与瓶颈：** 波斯语在开放语音文本资源中长期缺位，制约多说话人文本到语音合成（text-to-speech synthesis, TTS）、语音语言建模与低资源语音处理。输入为原始波斯语文本，输出为对应自然语音波形，TTS 训练同时要求录音干净无音乐噪声、转写为完整带标点句子、音文在句子边界精确对齐并覆盖多说话人与多领域。现有波斯语 TTS 数据多为单说话人小规模或商业受限，英语式大规模有声书资源与成熟对齐工具难以直接迁移。波斯语自身书写省略短元音，连接元音埃扎菲只发音不书写，一字多音依赖上下文，使直接基于原始文本建模更易出现韵律与发音错误。

**核心思路与方法架构：** 与依赖现成书籍文本或人工校对的最接近基线不同，本文保留有声书长音频来源，新增与版本无关的自动转写加句子完整性循环和边界精修。管线以 44.1 kHz 采样的 IranSeda 有声书长录音为输入，先经 WebRTC 语音活动检测（voice activity detection, VAD）切出候选片段，再由谷歌语音识别后端转写为无时间戳文本。转写文本送入微调 ParsBERT 句子完整性分类器判定是否成句，不完整则以 0.1 秒步长迭代外扩至多 5 秒并重新转写，直至判完整或保留缺句标记。成句片段再经二分加线性精搜的边界优化，以转写逐字不变为约束切除首尾静音与伪影，初始修剪上限为 3 秒。随后多维质量评估过滤低分片段，说话人表征 ECAPA-TDNN 聚类先书内再跨书合并为全局说话人编号，ParsBERT 标点恢复模型补回标点。适配验证仅更新 XTTSv2 的 GPT 组件并扩展 2500 个波斯语词表单元，其余模块冻结，整体为离线构建语料加微调验证。该链路直击版本错配、VAD 切分与句子边界错位以及首尾噪声三类根因。

**关键实验与核心代价：** 在 90 条合成样本加 42 位未见参考说话人的零样本评测中，22 位母语听众每条中位 7 人打分，微调模型自然度平均意见分（mean opinion score, MOS）为 3.60，说话人相似度 MOS 为 4.03，可懂度 MOS 为 4.03，客观说话人余弦相似度为 80.0%。论文同时引用不同听众与条件下 DeepMine Tacotron2 未见说话人 MOS 3.80 与 FastSpeech2 已见说话人 MOS 4.12 仅作背景对照，未做同条件直接比较。客观可懂度以词错率（word error rate, WER）与字错率（character error rate, CER）衡量，谷歌语音识别在合成语音上 WER 为 10.40% 与 CER 为 5.92%，在 FLEURS 真实语音上 WER 为 6.53% 与 CER 为 2.55%，独立的波斯语微调 Whisper 在合成与真实语音上 WER 分别为 17.20% 与 13.07%，人工听写 90 句的 WER 为 4.78%。数据量消融在相同轮数下谷歌 WER 从 120 小时的 42.89% 变为 530 小时的 20.06% 再变为全量 2200 小时的 17.83%，但同期 Whisper WER 为 48.51%、27.81%、30.36%，全量反高于 530 小时，NISQA-TTS 从 2.968 升至 3.081 再升至 3.165。匹配优化步数时差异缩小且无一致最优，全量仅在 Whisper 上最低而 NISQA 非最高，小数据出现过拟合而全量仍欠收敛。代价方面边界优化共切除 507.0 小时音频，音文质量过滤剔除 30.3% 的边界优化片段，最终 TTS 子集保留 1364671 个片段共 2199.7 小时。

**适用边界与深读导览：** 结论成立依赖朗读式有声书域、受控录音环境与自动推断说话人编号可接受小错的前提，不覆盖自发对话韵律、强噪声远场与需经核验说话人标签的场景，约 40% 有声书缺叙述者元数据且元数据关联部分呈性别不均衡。管线依赖专有谷歌语音识别且保留片段残留约 4.90% WER，验证仅覆盖单一 XTTSv2 架构与有限算力下的超参数。欲深究二分加线性边界搜索细节可查第 3.3 节与图 3，质量打分权重与分布见附录 D 与附录 E，说话人合并阈值敏感性与数据量消融曲线见附录 F.1 与附录 H，主观评测流程与听众一致性见附录 G。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以44.1kHz有声书构建2200小时136万片段1815说话人语料，较既有开放波斯语TTS数据扩大25倍以上。

- 核心优势：提出ParsBERT完整性循环加二分加线性转写不变边界精修，分类器留出集平均F1达97.4%并切除507小时伪影。

- 核心优势：在42位未见说话人上完成22人中位7人MOS与多ASR加人工听写交叉验证，转写核验500条WER仅4.90%。

- 主要短板：Whisper下全量WER30.36%反高于530小时27.81%，等步数下无一致最优，规模增益依赖评估器而非单调。

- 主要短板：名义1815个说话人编号有效数N2仅142.1且约40%缺元数据，自动聚类未经人工核验存在碎片化风险。

- 主要短板：DeepMine对照取自不同听众与条件未同条件重测，且SMOS一致性α仅0.146使相似度结论依赖平均。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MohammadJRanjbar/ParsVoice> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 131. [损伤感知双曲校正如何让缺失模态情感分析更鲁棒](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2492-0c9174165e/)

> 英文题目：*[HyDRA: Hyperbolic Damage\-aware Recovery and Adaptation for Robust Multimodal Sentiment Analysis with Incomplete Data](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2492-0c9174165e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.7/10 | 技术严谨 6.5/10 | 实验充分 8.4/10 | 清晰度 7.0/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2492/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2492.pdf)

👥 **作者与机构**

- Yun Luo：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing；College of Foreign Languages, National University of Defense Technology
- Zejiang He：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing
- Zhen Huang：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing
- Zhiliang Tian：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing
- Yanzhou Ma：College of Foreign Languages, National University of Defense Technology
- Menglong Lu：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing
- Jingyuan Huang：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing
- Shanshan Liu：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing
- Faying Wu：School of Information and Electronics, Beijing Institute of Technology
- Dongsheng Li：College of Computer Science and Technology, National University of Defense Technology；National Key Laboratory of Parallel and Distributed Computing

📌 **核心摘要**

**问题与瓶颈：** 不完整模态多模态情感分析需在语言、音频与视觉流部分缺失时预测情感标签，常见诱因包括传感器失效、网络中断与自动语音识别错误。现有特征重构、蒸馏与融合加权路线多对所有缺失样本施加相近校正强度，忽视了缺失对情感表达的损伤并不均匀。附录 A.1 以香草 Transformer 编码器测得 MOSI 测试集平均漂移从 r 为 0.1 时的 0.48 单调增至 r 为 0.9 时的 15.84，且高缺失区间单步增量约为低缺失区间的 6.6 倍，分布呈右偏重尾。轻度缺失样本仍贴近完整模态流形而重度缺失样本远离流形，统一强度校正会欠校正尾部并扰动可靠样本。

**核心思路与方法架构：** 与 P-RMF 等欧氏代理恢复加均匀蒸馏基线的实质差异在于，HyDRA 以文本为主导线索估计逐样本损伤，并以双曲几何位置控制校正强度，其余骨干与训练流程保持可比。单条样本的数据流为不完整序列 U˜m 经模态编码器得到 Hm，跨模态情感恢复以可学习代理令牌查询音频与视觉特征并经门控注入语言流得到 Hˆl，损伤感知双曲定位以文本引导融合构建语义方向并以完整性分数 wˆ 调整半径得到庞加莱球坐标 z，严重性自适应双曲校正则以指数移动平均完整模态教师锚点 zT 为目标施加损伤加权双曲距离。方向承载情感语义而半径承载可靠性，低完整性样本被推向边界并因共形因子放大获得更强梯度，高完整性样本则保持稳定，教师参数随学生动量更新而学生在缺失输入下训练。

**关键实验与核心代价：** 在 MOSI、MOSEI 与 SIMS 上按缺失率 r 为 0.0 至 0.9 平均的鲁棒性比较中，HyDRA 在多数指标上高于最强可比基线，例如 MOSI 的 7 分类准确率（Acc-7，越高越好 ↑）为 34.73，高于次优的 LNLN 的 32.29，相对增益为 7.6%，平均绝对误差（mean absolute error，MAE，越低越好 ↓）为 1.044，低于次优的 LNLN 的 1.069。同一平均条件下 MOSEI 的 Acc-7 为 48.14，高于 P-RMF 的 47.49，SIMS 的 5 分类准确率（Acc-5，越高越好 ↑）为 35.51，高于 P-RMF 的 34.91。关键消融显示移除严重性自适应校正后 MOSI 的 MAE 从 1.044 回升至 1.128，移除损伤定位后回升至 1.078，效率对比中 HyDRA 参数量为 113.34 M，低于 LNLN 的 115.97 M，但单轮训练时间为 5.77 s，高于 LNLN 的 4.22 s，推理时延为 85.87 ms，高于 LNLN 的 71.02 ms。评估均为情感分类与回归指标，未涉及语音质量主观平均意见分（mean opinion score，MOS，越高越好 ↑）或 UTMOS 等神经代理指标的人工听测对比。

**适用边界与深读导览：** 结论成立前提是模态内随机擦除协议、语言主导假设与 0.0 至 0.9 缺失率平均，未验证真实传感器噪声、跨域迁移与端侧部署约束下的表现。重度文本完全缺失时表示恢复仍与完整流形分离，SIMS 的 Acc-5 在移除跨模态恢复后反升即提示细粒度边界校准敏感。需深究庞加莱映射与单调校正推导可查阅方法长文的定位与校正公式及附录 H 的几何动机，需核对逐缺失率曲线与显著性区间可查阅实验长文的完整鲁棒性表与附录 E 的五种子检验。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MOSI的Acc-7达34.73超越次优LNLN的32.29相对增益7.6%，MOSEI与SIMS亦领先P-RMF且Corr同步最优，跨中英三公开集稳健。

- 核心优势：移除SAHC后MOSI的MAE从1.044回升至1.128，移除DAHP回升至1.078，最强欧氏样条1.058仍落后，且11指标五种子显著p均小于0.05 。

- 核心优势：以完整性分数同时驱动庞加莱半径调度与蒸馏权重，完整性均值从0.82降至0.21而校正距离从0.15增至0.72，梯度随损伤单调增强。

- 主要短板：完整性监督以语言缺失率w=1-rl定义，可能低估纯音频或纯视觉缺失的损伤，且逐样本曲率收敛于1.0附近显冗余。

- 主要短板：论文未提及代码权重数据集演示链接且无可验证官方HTTPS资源，核心产物完全不可获取。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 132. [听声辨人：多人对话中说话人归属推理的分层诊断与反事实训练](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2503-de257a65a8/)

> 英文题目：*[HEAR Who Said What: Unlocking Speaker\-Attributed Reasoning via Counterfactual Voice Grounding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2503-de257a65a8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 8.2/10 | 技术严谨 6.2/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2503/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2503.pdf)

👥 **作者与机构**

- Dongwook Lee：IPAI, Seoul National University &#40;SNU&#41;
- Sangkwon Park：Department of ECE, SNU
- Eunwoo Song：Department of EE, Yonsei University
- Che Hyun Lee：Department of ECE, SNU
- Youngho Cho：IPAI, Seoul National University &#40;SNU&#41;
- Junho Kim：IPAI, Seoul National University &#40;SNU&#41;
- June Young Yi：Department of CSE, SNU
- Heeseung Kim：Department of AI, University of Seoul
- Sungroh Yoon：IPAI, Seoul National University &#40;SNU&#41;；Department of ECE, SNU；AIIS, ASRI, INMC, and ISRC, SNU

📌 **核心摘要**

**问题与瓶颈：** 多说话人场景要求模型先分辨不同嗓音，再把每段文本绑定到正确说话人，最后基于归属关系做计数、排序与时序推理。现有语音语言模型多经由下游任务间接考察归属，无法定位失败发生在辨别、绑定还是推理环节。论文指出这类模型过度依赖语义先验，遇到语义合理但说话人不同的情形仍按文本猜测，忽略决定谁说了什么的声学嗓音线索。重叠语音进一步造成声学混合，使区分与定位更加困难，而已有评测把计数与匹配混为少数子项，缺乏从感知到认知的分层诊断。

**核心思路与方法架构：** 与最接近基线 Qwen3-Omni-30B-A3B-Instruct 相比，实质增量在于反事实语音克隆数据与转录优先的强化学习，保留基座本身的推理能力。单条样本取一段平均约 92.7 秒的多人音频，模型先在 `<reasoning>` 起始处生成 `<transcript>` 形式的说话人标签转录，按首次出现顺序记为 Speaker 1、Speaker 2 等，再基于该转录展开推理并在 `<answer>` 中输出 JSON 答案，整体属于使用完整片段的离线推理。训练数据 CASH 通过 VoxCPM2 把目标语句换成另一说话人音色重说，保持文本与时序不变，形成答案随嗓音翻转的难负例。优化采用分组相对策略优化 GRPO，奖励由转录奖励、答案正确奖励与格式奖励组成，转录奖励又分解为基于 cpWER 的归属奖励、说话人数奖励与基于最长公共子序列的长度归一化顺序奖励。训练仅更新语言模型侧 LoRA 适配器，冻结音频编码器与模态对齐器，从而把离散说话人标签确立为推理锚点。

**关键实验与核心代价：** 在 HEAR 基准上，A2R 平均准确率 67.1%，高于基线 Qwen3-Omni-30B-A3B-Instruct 的 35.4%，低于 Gemini-3.1-Pro-preview 的 88.8%。推理维度的配对准确率更能暴露语音盲区，A2R 配对平均为 60.5%，高于基线的 24.1%，而 Gemini-3.1-Pro-preview 配对平均为 75.8%。在未见过的归属关键任务上，A2R 在 What Do You Like、GAOKAO 与 Find the Spy 上的准确率分别为 97.7%、88.2% 与 48.2%，分别高于基线的 61.3%、65.6% 与 29.2%。消融显示去掉说话人级难负例后，单种子推理配对准确率从 60.0% 降至 43.0%，同答率上升，说明难负例迫使模型依赖声学。代价是显式生成转录带来延迟，论文承认这限制实时应用，且监督微调对照在 HEAR 与 VoiceBench 上均更弱。评测未使用 MOS 或 UTMOS 等听感代理指标，依赖人工核验自然度与答案翻转有效性。

**适用边界与深读导览：** 结论成立前提是 30 秒至 150 秒、2 至 12 人的会议、日常对话与网络视频类多方音频，且训练语音主要为合成克隆语音。人类录音验证仅覆盖 100 组对话与 5 名录制者，重叠语音下所有模型仍明显下降，双人对话能力基本保持但存在轻微损失。合成波形受门控限制，公开复现依赖非波形标注与评测协议。欲深究奖励公式与最长公共子序列实现可查阅方法概述和架构，消融与提示词对比可查阅实验结果，训练超参与数据筛选可查阅细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：887片段2395问题的三轴八维分层诊断与答案翻转反事实配对，可定位辨别绑定推理断点。

- 核心优势：去除说话人级难负例后单种子推理配对显著回落且同答率上升，验证声学依赖的因果贡献。

- 核心优势：双重过滤阈值与训练评测异构合成器隔离伪影，配对要求转写全对并人工确认翻转有效性。

- 主要短板：人工核验由8名作者完成而非独立标注，且人类录音仅少量说话人难以证明广泛泛化。

- 主要短板：合成波形仅门控非商业共享且无可核验官方链接，权重与一键运行仓库均未提供。

- 主要短板：优化器学习率调度批量总步数训练时长及LoRA缩放丢弃等关键配置均未说明。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 133. [TEMPO 以统一解码器学习语音与音乐的时间戳](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-694-53dedcf96d/)

> 英文题目：*[TEMPO: Temporally\-grounded Multi\-task Post\-training for Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-694-53dedcf96d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.694/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.694.pdf)

👥 **作者与机构**

- Apoorva Kulkarni：University of Maryland, College Park, USA
- Kaousheik Jayakumar：University of Maryland, College Park, USA
- Sreyan Ghosh：University of Maryland, College Park, USA
- Utathya Aich：CNH Industrial India
- Ramani Duraiswami：University of Maryland, College Park, USA
- Dinesh Manocha：University of Maryland, College Park, USA

📌 **核心摘要**

**问题与瓶颈：** 时间戳任务要求把连续音频切为起止区间并配文字标签，输入涵盖最长 60 秒会议语音、15 秒至 30 秒环境声与 30 秒音乐段，输出为带原子时间戳的转写、说话人、事件描述或和弦、乐器与速度标记。现有大音频语言模型多作片段级描述，把整段录音映射为单条字幕，丢弃细粒度边界，在多说话人转写与密集字幕上无法给出可用起止。根本错位有三：文本分词器把数字时间切碎为子词而分散监督；音频编码器特征按帧序号索引而缺失挂钟时间对应；词级交叉熵对所有错误时间戳等罚，与时间交并比评估方向错位。TAC 与 TimeAudio 尝试统一时间戳解码，但仅覆盖部分任务且无公开权重可直接对比。

**核心思路与方法架构：** TEMPO 保留冻结 Whisper-large 编码器与 Qwen2-7B 解码器骨架，增量集中在输出与对齐层：以 0.1 秒分辨率约 601 个原子时间戳词元替代数字子词串，以注入正弦挂钟编码的时间感知投影器替代帧序号位置，以高斯软标签距离感知损失替代纯独热交叉熵，并以合成到真实两阶段课程与 GRPO 可验证时间奖励作后训练。冻结编码器输出步长 0.04 秒帧序列，每帧叠加挂钟正弦编码后经两层 MLP 对齐到语言空间，提示中任务标签决定输出图式，语言模型在 LoRA 适配下自回归生成文字与时间戳，离线分块贪心解码而不作流式约束。高斯目标在真值处居中并以 0.3 秒向邻近词表分质量，总目标为标准交叉熵加 0.5 倍时间损失，使近 miss 获得部分信用并恢复时序序结构。

**关键实验与核心代价：** 在由 AMI、TACOS 与 Slakh2100 等重组的评测上，多说话人识别的字错率 (WER, Word Error Rate, 越低越好 ↓) 从 Qwen3-Omni 的 69.7% 变为 TEMPO 多任务强化学习后的 43.5%，说话人分离的对称平均交并比 (mIoU, mean Intersection-over-Union, 越高越好 ↑) 从 44.4% 变为 71.1%。密集字幕事件 F1 (eF1@IoU0.5, 越高越好 ↑) 从 57.9% 变为 59.3%，音频时间定位 F1 (F1@IoU0.5, 越高越好 ↑) 从 47.4% 变为 46.5%，仍高于 TimeAudio 的 40.1%；音乐和弦 F1 从低于 1% 变为 SFT 的 6.2% 而多任务强化学习后回落至 5.5%，乐器名 F1 为 96.0%，速度准确率为 46.9%。消融显示完整配方是主导收益：在 2,000 例受控子集上距离感知损失将 eF1 从 35.3% 变为 49.9%，时间感知投影器单独使用时分离错误率 (DER, Diarization Error Rate, 越低越好 ↓) 从 98.4% 变为 104.2%，仅与损失联用时才从 86.2% 变为 79.3%；GRPO 将 WER 从 44.7% 变为 43.5%，单任务强化学习反而变为 46.7%，论文未提供延迟与吞吐实测。

**适用边界与深读导览：** 结论成立前提是 0.1 秒固定网格、至多 60 秒离线分块、冻结 Whisper-large 表征与 AMI、AudioSet Strong、TACOS、Slakh2100 分布，网格至多引入 0.05 秒量化误差，远小于 0.77 秒至 1.19 秒边界平均绝对误差 (MAE, Mean Absolute Error, 越低越好 ↓)。未覆盖交叠语音并发分割、100 毫秒以下音素对齐、广义真实混音迁移及多种子显著性与实时验证，音乐训练依赖合成 MIDI 音频，虽在 MAESTRO 真实钢琴上显示迁移但自然泛化待验。深究词元初始化、高斯损失与可验证奖励构造可查阅下文方法概述与附录指标定义、消融与格式失效分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AMI、TACOS等公开重组评测上多说话人WER从69.7%降至43.5%、对称mIoU从44.4%提升至71.1%并超越TimeAudio约6-15个百分点。

- 核心优势：提出约601个原子时间戳词元、挂钟正弦投影器与高斯距离感知损失的完整配方并给出明确公式与超参。

- 核心优势：在2000例受控子集上完成逐组件消融并如实报告投影器单独使DER从98.4%退化至104.2%与联用回升的正负证据及格式失效对照。

- 主要短板：音频定位F1为46.5%仍低于Qwen3-Omni的47.4%，音乐强化学习使和弦F1从6.2%回落至5.5%且单任务RL使WER恶化至46.7%。

- 主要短板：音乐仅在合成MIDI上训练且归因于预训练缺音乐数据属推测，未作音乐编码器对照与多种子显著性检验。

- 主要短板：论文明确未提供延迟与吞吐实测且采用离线分块贪心解码而不作流式约束，工程部署价值仅停留于口头主张。

🔗 **开源资源**

- 论文所列链接：<https://kaousheik-26.github.io/tempo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 134. [原生音视频联合理解的真实对话基准](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-767-5a3487f8eb/)

> 英文题目：*[SONIC\-O1: A Real\-World Benchmark for Evaluating Multimodal Large Language Models on Audio\-Video Understanding](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-767-5a3487f8eb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.5/10 | 技术严谨 7.1/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.767/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.767.pdf)

👥 **作者与机构**

- Ahmed Y\. Radwan：Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada
- Christos Emmanouilidis：University of Groningen, Nijenborgh 4, 9747 AG Groningen, Netherlands
- Hina Tabassum：York University, 4700 Keele Street, Toronto, ON M3J 1P3, Canada
- Deval Pandya：Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada
- Shaina Raza：Vector Institute for Artificial Intelligence, MaRS Centre, Toronto, ON M5G 1L7, Canada

📌 **核心摘要**

**问题与瓶颈：** 真实对话理解的输入是同步采集的人声语音与人物视频，输出要求覆盖全局概括、细粒度问答与事件起止时刻三类判断。现有评测多以静态图像或文本字幕替代音频，副语言线索如情感、强调、迟疑与社交意图在转写中丢失，模型难以利用听觉证据。即使支持音视频输入的基准，也普遍缺少按种族、性别与年龄的分组标注，无法检验模型在不同人群上的系统性差异。高风险场景对准确性、公平性与可解释性的要求，使这种缺失成为部署前诊断的根本障碍。

**核心思路与方法架构：** 与最接近的音视频问答基准相比，实质增量是坚持原生音视频输入，并将开放式摘要、五选一推理选择题与交并比约束的时间定位统一到同一视频池，同步绑定人工复核的感知群体元数据。单条样本取一段 30 秒至 60 分钟的真实对话录像，视频按模型上限抽帧，音频取 48 kHz 立体声并配官方英文字幕或 Whisper 转写文本，一并送入标注与推理链路。构建限定 CC BY 4.0 许可、英语可懂与连续非剪辑内容，覆盖 5 大领域下 13 个话题，最终保留 231 个片段，总时长约 60 小时，含 231 条摘要、1,335 道选择题与 3,392 个定位实例，共 4,958 条标注。长视频按 10 分钟分块先分后合生成摘要，超过 3 分钟的视频按 3 分钟窗口加 30 秒重叠切分用于选择题与时间定位，Gemini 2.5 Flash 只起草初稿，所有标签与时间区间均经领域专家复核修正并转为绝对视频时间，评测时模型权重冻结做离线推理。

**关键实验与核心代价：** 在先话题内平均再跨话题平均的全部数据汇总中，摘要任务 LLM 裁判分上 Gemini 3.0 Pro 为 7.07 分，高于最强开源模型 Qwen3-Omni 的 5.72 分；选择题准确率上前者为 81.4%，高于后者的 65.7%；时间定位 R@0.5 上前者为 25.4%，高于后者的 2.8%，对应平均交并比为 26.6% 对 3.7%，摘要中 22.6 个百分点差距在正文中取整表述为 23%，为同一差距的不同取整。模态消融在 3 个代表性话题上显示，Qwen3-Omni 从仅视频到视频加音频，选择题准确率从 61.6% 变为 71.9%，摘要分从 4.46 分变为 6.84 分，R@0.5 从 1.6% 变为 4.3%，而 VideoLLaMA2 摘要分从 1.91 分变为 1.78 分，出现退化。本文未安排人工主观校验，摘要与推理质量依赖 GPT-5-mini 裁判、ROUGE-L 与余弦相似度，未报告与人工评分的一致性。主导收益来自原生音频融合与更大规模语言骨干，代价是除 Gemini 外所有开源模型平均绝对误差达 60.0 秒至 685.8 秒，相对段起点的时间参考系幻觉与长视频分段进一步放大误差。

**适用边界与深读导览：** 结论成立前提是英语对话、CC BY 4.0 许可的 YouTube 内容与感知标注而非自陈的群体标签，不覆盖其他语言、文化与自陈身份，也不代表人口普查分布。时间定位结论在长视频分段与单次运行条件下得出，对动态场景、少数群体切片与未来模型代际的外推需谨慎。需深究公式与阈值定义可查附录 E 的评测指标，需复现分段与回退策略可查附录 D 的推理配置，需核对分组显著性与误差分类可查附录 H 与附录 I 的分类规则与统计检验。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：坚持原生音视频输入并统一摘要、五选一推理与绝对时间定位到同一视频池，所有标签经领域专家复核修正。

- 核心优势：保留8模型最强配置对照与含退化行的模态消融，Qwen3-Omni加音频后选择题提升10.3个百分点且摘要提升2.38分。

- 核心优势：限定CC BY 4.0许可并做文本PII移除与内部审查，同步绑定人工复核的感知群体元数据做分组诊断。

- 主要短板：未安排人工主观校验，摘要与推理质量依赖GPT-5-mini裁判与ROUGE-L余弦代理，未报告与人工评分一致性。

- 主要短板：全部单次运行且失败样本从指标计算中剔除而未说明各任务成功样本数，温度0.7下MAE高达数百秒时点估计不稳定。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 135. [解耦轮次与语义的全双工对话磁带学习](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-995-73aa913d65/)

> 英文题目：*[Decoupling Turn\-Taking from Semantics: A Decoupled Data Approach for Finite\-State\-Machine\-Based Full\-Duplex Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-995-73aa913d65/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.995/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.995.pdf)

👥 **作者与机构**

- Yihang Li：Kyoto University
- Chenhui Chu：Kyoto University

📌 **核心摘要**

**问题与瓶颈：** 全双工对话要求智能体同时听与说，能处理打断、附和与动态话轮转换。神经有限状态机把双状态机控制与回复生成序列化到单条因果带上，在标准下一词元预测目标下驱动，无需新增参数，并能感知完整话轮历史。但该极简设计把话轮能力全部压在带的文本内容上，而原路线用大语言模型生成的合成转写同时蒸馏话轮与语义。由于基础模型多预训练于结构化无重叠文本，缺乏对真实人人对话中细粒度声学时序动态的建模能力，联合控制真实话轮与丰富语义进一步放大失真，使合成监督难以成立。

**核心思路与方法架构：** 与最接近的合成数据基线相比，本文保留单带序列化与下一词元目标，实质增量是按能力解耦数据源并配套校准目标，用真实人人电话对话学习话轮，用可配置的人机文本对话塑造语义。单条样本沿用户与智能体双通道推进，用户通道经部署中的感知模块转写为带时间戳的细粒度文本块与静音词元，暴露真实识别粒度与误差，智能体通道采用细粒度标准转写以学习干净文本。时间线按暂停合并为话间停顿单元，再划为 7 种话轮事件并结合 2 种发起者形成 14 条确定性映射规则，插入延续与切换词元并拆分自然结束与打断截断两类停止监听词元，经 4 条操作启发式与状态合法性校验编成因果带。人机侧经规则清洗与大语言模型口语改写后赋予平凡轮替结构。源感知校准损失在受限转移词表上做对数几率调整以校准长尾先验，再按来源加权使人人数据主导话轮而人机数据主导语义。感知对比词级流式与话间停顿级流式，认知为 Qwen3-4B，电机为 Kokoro TTS，辅以贪心转移解码与受限词表掩码等实时策略，直击粒度失配与稀有切换被淹没的根因。

**关键实验与核心代价：** 在与合成基线严格等词元量条件下，Faster-Whisper 感知下人人语料平均 F1 从 0.3436 变为 0.6498，VoiceBench 从 53.57 变为 62.14，词级流式感知下 F1 从 0.3025 变为 0.6404，VoiceBench 从 53.57 变为 54.80，显示细粒度感知带来语义代价。消融显示去掉源感知校准损失后 F1 回落至 0.6105 而语义基本持平，混淆矩阵显示稀有切换词元召回明显改善，仅用人人数据语义跌至 18.30，仅用人机数据话轮仅为 0.4170，证实单源无法兼顾。按比例上采样扩大训练后 F1 为 0.6539，VoiceBench 为 64.84，与零样本上限 64.93 差距为原文报告的 0.09，远高于引用报告中端到端 Moshi 的 27.36。双向打断上两感知变体均高于基线，Full-Duplex-Bench 上附和时机与频率及用户附和恢复率占优而暂停处理更激进。评测未含人工主观 MOS，语义用 VoiceBench，双向打断用 Qwen3.5-27B 评判，重叠语义质量部分引用 GPT-4o 评判，端到端首词元发射时延均值为 0.5955 秒，含感知与认知及电机三段开销。

**适用边界与深读导览：** 结论成立于双人英语电话对话与问答助手角色，依赖文本中介带必然压缩连续时间信息，且无法表征韵律与情感，表达力受现成 TTS 约束，智能体通道保留普通人话语风格未经提炼。未覆盖多人对话与角色条件化及噪声环境部署，未验证真实交互听感。欲深究对数几率校准公式与来源加权推导可查方法概述和架构中损失部分，欲核对混合比与阈值敏感性可查实验结果与细节详述，局限的完整承认见局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：等词元量下Faster-Whisper感知F1从0.3436提升至0.6498，VoiceBench从53.57恢复至62.14，上采样后达64.84接近64.93上限。

- 核心优势：提出7种事件结合2种发起者的14条确定性映射、非对称预处理与受限转移词表对数几率校准公式，推导完整可核对。

- 核心优势：在两种感知粒度下均设去SAC损失与单源直接消融，证实单源无法兼顾且稀有切换词元召回明显改善。

- 主要短板：评测未含人工主观MOS，语义依赖VoiceBench自动基准，双向打断依赖Qwen3.5-27B评判且重叠语义部分引用GPT-4o评判，无真人盲测支撑。

- 主要短板：以贪心转移解码与实时策略宣称实时低延迟，但仅报告首词元发射时延均值0.5955秒，未给实测RTF、前瞻帧延迟与测试硬件规格。

- 主要短板：有限前视界K具体取值未说明，批量学习率调度上下文长度训练时长硬件等关键配置缺失，合成基线解码设置未披露影响严格复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 136. [脑翻译：多任务序列到序列模型解码皮层尝试发声](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2062-ff1a28e264/)

> 英文题目：*[Brain Translation: Multitask Sequence\-to\-Sequence Modeling for Intracortical Attempted Speech Decoding](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2062-ff1a28e264/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[言语神经解码](/audio-research-portal/papers/?concept=task.neural-speech-decoding)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **信号**：[脑信号](/audio-research-portal/papers/?concept=signal.neural)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2062/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2062.pdf)

👥 **作者与机构**

- Michał Olak：Tether Evo
- Tommaso Boccato：Tether Evo
- Matteo Ferrante：Tether Evo

📌 **核心摘要**

**问题与瓶颈：** 研究对象是从皮层内记录的尝试发音活动中解码语言，输入是腹侧前运动区 6v 的高维连续神经特征，输出是音素序列与词序列，对齐关系未知，可用数据仅为单个受试者的数千个句子对。主流管线采用逐帧连接时序分类循环网络，在条件独立假设下逐帧输出音素分布，时间窗窄至 80 ms，且神经解码器与下游语言模型分开训练。论文强调词错误率越低越好更混合神经读出与语言修正的贡献，而音素错误率越低越好更贴近以构音手势组织的皮层编码，是衡量神经映射保真度的首要指标。

**核心思路与方法架构：** 与最接近基线的实质差异是用全语境自回归解码代替逐帧独立预测，允许每个输出综合多帧编码证据与已生成历史，并以多任务监督与日条件校准塑造表示。沿单条试次看，128 个通道每个提供 20 ms 分箱的阈上放电计数与高频放电功率，共 256 维输入，经两路一维卷积并行处理后合并，步幅 4 下采样至约 80 ms 节奏的 512 维序列，再经轻量内容门控加权。神经锤与手术刀模块按已知日嵌入做全局仿射重混与特征级调制并以学习门控融合，随后送入 6 层 Transformer 编码器，末层接自回归音素解码器与 BART 词解码器，第 2 层接线性 MFCC 辅助头，BART 前 3 层冻结其余微调，分两阶段训练，全程离线评测。

**关键实验与核心代价：** 在 Willett 等人数据集标准划分 8800 个训练试次与 880 个验证试次上，最优多任务变体取得 14.3% ± 0.3% 音素错误率，低于受控 RNN-CTC 基线 17.4% ± 0.8%、Willett 混合基线 19.7% 与 Li 等人双音素 CTC 管线 15.34%，与同期 Zhang 等人经约 367 小时跨物种预训练的 14.4% 相当并优于其从零训练的 17.3%，但 Zhang 词级结果在竞赛保留集上报告而不可比。词层面直接解码为 25.6% ± 0.2%，加候选重打分后为 19.4% ± 0.3%，仍高于 Willett 管线 17.4% 与 Li 等人多阶段系统 5.77%。代价方面，直接解码在单个 H100 上处理全部验证集 880 个试次 5166 个词需 46 s，重打分增至 282 s，而 Willett 式 WFST 加语言模型管线需 562 s；相对 Transformer 加 BART 的 14.5% 与 26.0%，退为全局仿射增加 2.7 与 2.6 个点，去除日变换增加 3.6 与 4.4 个点。

**适用边界与深读导览：** 结论成立前提是已知记录日标签的单被试单脑区离线条件，未覆盖未知日期免校准部署、跨被试跨阵列位置与流式实时约束，且注意力分块分析为定性观察，外推至 10 万句的幂律预测仅为相对稳定记录条件下的示意。欲深究锤与手术刀门控公式与两阶段损失权重可查方法章节，欲核对音素与词主表、日泛化曲线与重打分权重可查结果与附录表格，欲核对 BART 初始化对照与注意力抽取可查附录。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：最优多任务变体以14.3%±0.3%音素错误率优于受控RNN-CTC基线17.4%±0.8%及已发表双音素管线，五种子结果可核对。

- 核心优势：共享前端与校准的受控CTC对照及MFCC/BART逐级改进与全局仿射退化2.7/2.6个点的量化消融设计自洽。

- 核心优势：单被试无大规模预训练即与约367小时跨物种预训练的14.4%相当并优于同规模从零训练17.3%。

- 主要短板：仅单个受试者单个6v脑区离线评测且推理假设日标签已知，未覆盖跨被试与流式实时部署。

- 主要短板：受控对照同时改变Transformer架构与自回归目标无法分离贡献，且未做三目标单阶段联合与手术刀单独消融。

- 主要短板：直接词错误率25.6%与重打分19.4%仍明显落后Li等人多阶段系统5.77%，词汇消歧优势未确立。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 137. [多轮多音频基准揭示音频语言模型音质退化感知短板](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2196-d5e01f12e2/)

> 英文题目：*[MRMAD: A Multi\-Round Multi\-Audio Benchmark for Evaluating Acoustic Degradation Perception in Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2196-d5e01f12e2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2196/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2196.pdf)

👥 **作者与机构**

- Yize Li：Northeastern University；Bose Corporation
- Ningyuan Yang：Stony Brook University
- Sile Yin：Bose Corporation
- Sindhuja Thogarrati：Bose Corporation
- Sung\-En Chang：Bose Corporation
- Andrew C\. Singer：Stony Brook University
- Xue Lin：Northeastern University
- Chuan\-Che Huang：Bose Corporation
- Shuo Zhang：Bose Corporation

📌 **核心摘要**

**问题与瓶颈：** 现有大型音频语言模型（Large Audio-Language Models，LALMs）已能识别语音、音乐与环境声中的语义内容，但能否感知录音质量本身仍不清楚。真实录音常受背景噪声、混响、编解码压缩、带限与丢包等低层退化影响，人类听者通常先判断失真类型与严重程度再决定修复策略。主流音频语言基准多为单轮单音频问答，聚焦内容理解与推理，若将多段音频拼接为单输入又会引入时序定位混杂，因而无法检验跨轮次、跨音频的细粒度质量比较能力。

**核心思路与方法架构：** 与最接近的单轮语义理解基准相比，MRMAD 的增量在于把质量感知转为多轮多音频对话任务，保留原始语义理解能力的同时新增参考对比与严重程度排序约束。全部片段转为单声道并重采样至 16 kHz，先做均方根（Root Mean Square，RMS）归一化为统一响度，再按可听、中等、强三档参数分别施加 9 种退化中的一种以生成可比降质版本。退化类型识别第一轮给干净参考、第二轮给强等级降质并选类型，严重程度比较两轮均给同类型不同严重程度降质并比高低，严重程度排序三轮给同一参考的可听、中等、强三版本并排序，全程累积对话历史作答，从而迫使模型必须利用跨轮声学证据而非语言先验完成判断。

**关键实验与核心代价：** 在包含 8400 个多项选择问题的 MRMAD 全集上，退化类型识别（Degradation Type Identification，DTI）平均准确率方面闭源 Gemini 3.1 Pro 为 86.22%，高于最佳开源模型 Qwen3-Omni-Thinking 的 36.58%，退化严重程度比较（Degradation Severity Comparison，DSC）上两者分别为 90.81% 与 60.70%，退化严重程度排序（Degradation Severity Ranking，DSR）上分别为 64.25% 与 33.58%，三项均以前者高于后者且开源模型多接近随机猜测的 25.00 与 50.00 基线。在 168 个问题的子集上人类专家三项准确率分别为 98.61%、99.07% 与 98.61%，非专家为 80.55%、93.98% 与 87.50%。收益主要来自显式退化标签与清晰对比，而代价是推理增益不稳定且音频表征瓶颈明显，匹配的推理与非推理版本平均差异在三项上仅为 -0.25、+0.93 与 -0.79 个百分点，参考音频被高斯噪声替换或整轮删除后多数模型性能仅轻微波动。

**适用边界与深读导览：** 上述结论仅在受控模拟退化、16 kHz 单声道与模板化多项选择提示下成立，未覆盖真实采集噪声、音乐中有意混响与回声的歧义情形，也不保证流式交互或长时记忆场景下的表现。附录 A 的退化参数、附录 C 的两轮与三轮推理模板及第 5.5 节的参考消融和词元相似度诊断共同构成深读路径，可据此复核严重程度可比性假设与跨轮接地失效的证据链。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首创多轮多音频对话评测范式，覆盖三域九退化三任务并保证均衡无泄漏采样。

- 核心优势：8400全集系统评测多模型并设偶然水平与人类上下界，揭示开源接近偶然而闭源领先。

- 核心优势：数据集与构建流程经可访问仓库公开发布，含8400问题与评测模板支撑复用。

- 主要短板：三档严重程度跨域可比依赖人工调参缺感知校准，且模拟退化与真实信道存在差距。

- 主要短板：人类评估规模较小且词元诊断仅覆盖部分子集与特定编码器，推广边界受限。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Bose/MRMAD> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 138. [说话人标签在文本残差韵律预测中的归因审计](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2212-b7c6ef96cf/)

> 英文题目：*[Auditing Speaker\-Level Metadata Utility in Text\-Residual Prosody Prediction](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2212-b7c6ef96cf/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **科学主题**：[韵律](/audio-research-portal/papers/?concept=scientific_topic.prosody)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 8.0/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2212/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2212.pdf)

👥 **作者与机构**

- Gaeun Kim：Hanyang University, Seoul, Republic of Korea
- Jihyun Park：Hanyang University, Seoul, Republic of Korea
- Sohee Jang：Hanyang University, Seoul, Republic of Korea
- Joon\-Hyuk Chang：Hanyang University, Seoul, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 同一文本可对应多种韵律实现，文本仅部分决定重音、组块、时序与音高走势，剩余变异可能与说话人层级元数据相关。本文以 VCTK 的 11 类区域口音标签与 L2-ARCTIC 的 6 类母语 L1 标签为对象，输入为文本 x，输出为自动提取的词级显著度与边界强度及音节级三点半音 F0 轮廓与相对时长。现有做法常把加入标签后的预测增益直接解读为类别效应，但标签按说话人指派且每类仅覆盖有限说话人，与说话人身份 s 结构纠缠，因而增益可能来自个体习惯、发音、风格或录音条件等更宽泛的说话人关联结构，而非类别本身。

**核心思路与方法架构：** 与最接近基线的实质差异在于保持文本编码器、目标提取管线、数据划分与优化完全一致，仅改变对标签 ℓ 与说话人 s 的访问，构造文本单条件、文本加标签、文本加说话人及全量四种匹配预测器并对比残差效用。沿单条样本看，词序列经 RoBERTa 编码并按词对齐池化得到词表示，音节侧拼接词来源音节表示、手机池化音节表示、音节位置嵌入与广播的条件向量，形成最终音节表示 v_i 后分别预测词级与音节级目标，条件向量由标签嵌入与说话人嵌入拼接投影而成，全模型包含编码器在内约 127M 可训练参数。点预测以掩码平均绝对误差（mean absolute error, MAE）训练，另设保持均值头不变并增加对角对数方差头的 Gaussian 负对数似然（negative log-likelihood, NLL）变体作似然诊断，效用定义为留出集 MAE 与 NLL 的配对降低，未提及流式、实时或严格因果约束。

**关键实验与核心代价：** 在 VCTK 观察说话人测试集中，显著度平均绝对误差（mean absolute error, MAE）上全量模型 True Full 的 0.303 低于文本加口音 True Text+Acc. 的 0.322，音节音高形状 MAE 上 1.377 低于 1.433，数值越低越好，说明说话人控制带来进一步降低。在 L2-ARCTIC 观察说话人测试集中，显著度 MAE 上 True Full 的 0.376 低于 True Text+L1 的 0.392，音高形状上 1.410 低于 1.499；同表随机分组对照中文本加 L1 的 0.392±0.001 低于同基数随机分组 Text+Rand. 的 0.417±0.001，音高形状上 1.499±0.002 低于 1.586±0.002，说明标签增益超过任意分组。残差效用分解显示 L2-ARCTIC 显著度 Ut(ℓ) 为 0.0205±0.0009，Ut(s) 为 0.0353±0.0005 且高于前者，Ut(ℓ|s) 仅为 0.0017±0.0007；VCTK 显著度 Ut(ℓ|s) 仅为 0.0009±0.0005，留出说话人下迁移有限且呈目标依赖。VCTK 辅助合成检查显示注入预测计划后 F0 均方根误差（root mean square error, RMSE）从 1.647 变为 1.480，时长 MAE 从 0.531 变为 0.482，但不同条件间差异微小且无人工听测。训练代价为单张 RTX 5090 GPU 上每运行约 80 分钟，四条件双语料五种子合计约 53 GPU 小时，未提供 RTF 或时延实测。

**适用边界与深读导览：** 结论成立前提为观察说话人话语级划分、自动提取的四类目标与英语区域口音及非母语英语 L1 范围，未覆盖未见口音或未见 L1、语速、停顿、音域与能量轮廓等维度，也未检验感知有效性与录音条件解耦，留出说话人迁移呈目标依赖且有限。公式与效用定义可查下文方法概述，匹配架构与目标提取可查附录对应说明，随机分组、扰动、残差方差、提示匹配邻近度与合成实现的完整数值可查实验结果与细节章节对照阅读。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：四种匹配预测器共享文本编码器与目标提取划分优化，仅改变标签ℓ与说话人s访问并形式化残差效用分解。

- 核心优势：双语料四目标五种子完整排序结合随机分组洗牌扰动与留出说话人评估，形成特异性与依赖性对照链条。

- 主要短板：目标为自动提取声学测量而非感知真值，未检验感知有效性与录音条件解耦且留出迁移呈目标依赖有限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 139. [感知不清与理解不明 原因感知的语音错误诊断与交互澄清](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2332-1102953346/)

> 英文题目：*[Proactive for Uncertainty: Cause\-Aware Error Diagnosis and Interactive Clarification for Spoken Dialogue Systems](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2332-1102953346/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别错误估计](/audio-research-portal/papers/?concept=task.asr-error-estimation)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2332/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2332.pdf)

👥 **作者与机构**

- Yizhou Peng：Nanyang Technological University, Singapore
- Ziyang Ma：Nanyang Technological University, Singapore；Shanghai Jiao Tong University, China
- Changsong Liu：Nanyang Technological University, Singapore
- Yi\-Wen Chao：Nanyang Technological University, Singapore
- Xie Chen：Shanghai Jiao Tong University, China
- Eng Siong Chng：Nanyang Technological University, Singapore

📌 **核心摘要**

**问题与瓶颈：** 级联 ASR-LLM 流水线先由自动语音识别（ASR）将用户语音转写为文本，再交由大语言模型（LLM）完成理解与回复，解耦结构便于工业部署中的可验证与快速排错。真实环境中的噪声、混响、丢包、口音与领域词汇使转写错误不可避免，并沿链路污染下游意图与生成。常用 Tsallis 熵置信度仅给出词级可靠分数，既无法标记无发射帧对应的删除错误，也把两类成因混为一谈。感知错误源于通道退化而听不清，理解错误源于内容与训练分布失配而听不懂，前者需要重复或更换环境，后者需要拼写或语义澄清，粗粒度分数无法支撑这种分流。

**核心思路与方法架构：** 本文冻结 Parakeet-tdt-0.6b-v2 主干，新增理解、感知、删除与失真事件 4 个小型判别器，利用深层隐表示做词元级成因诊断，并驱动 LLM 做针对性多轮澄清。语音先经 FastConformer 编码器变为每 80 ms 一帧的 640 维向量，TDT 联合网络融合声学编码与解码历史，同步预测词表大小为 1024 的词元与 0 至 4 帧的时长。理解与感知检测器消费联合嵌入 `z^{joint}`，删除与失真事件检测器消费编码器输出，均采用 5 层 1D-CNN，失真分支输出 6 类环境状态，其余为二分类。规则融合将词元预测聚合为词级标记并用 `<noise>`、`<del>` 与 `<unknown>` 等标签标注跨度，主干、LLM 与 TTS 均冻结，仅探测器可训练，系统以最多 K = 3 轮离线迭代完成澄清，评测中用户由 LLM2 加 CosyVoice3 合成代理并执行隔离真相的检疫协议。

**关键实验与核心代价：** 词级评测在匹配误报率（FPR，越低越好 ↓）下，SPGI2-Test 理解召回率（Recall，越高越好 ↑）为 57.96%，高于熵基线的 23.66%，AESRC-Test 上为 39.38%，高于基线的 13.26%，感知任务平均亦领先，领域偏移下召回翻倍以上。WSJ-eval92 上初始词错率（WER，越低越好 ↓）为 4.23%，经 3 轮澄清后为 3.77% ± 0.17%，SPGI-noise 由 17.57% 降至 12.12% ± 0.22%，相对降幅 31.0%，AESRC-Indian 由 6.08% 降至 4.72% ± 0.05%，相对降幅 22.4%。HyPoradise 在 WSJ 上由 7.60% 降至 6.30% 仅为跨主干参照，不可直接比优劣。本文无人工主观听测，仅用 GPT-5.2 担任法官的模型打分与独立 Gemini-3.5-Flash 复核，二者趋势一致且 GPT 更严苛。主导收益来自联合嵌入与局部上下文，代价为 4 个 10M 探测器与最多 3 轮交互，误归因仍保留约 60% 增益，天花板受限于漏检而非归因错误。

**适用边界与深读导览：** 结论仅在英语朗读、金融会议与口音英语及 9 种合成失真范围内成立，未覆盖真实非平稳噪声、重叠说话人与多语种，未经真实用户主观验证，LLM 仅编辑被标记词元可能漏过未检错误，Gigaspeech 仅单轮且 OpenHermes 与 Alpaca 各仅 100 条。欲深究 Tsallis 置信度公式与联合嵌入定义可查方法公式，欲核对架构消融、混淆矩阵、归因条件恢复与自然度分布可查实验与附录长文分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在匹配误报率下SPGI2理解词级召回57.96%翻倍超越熵基线23.66%，感知与OOD多条件一致领先。

- 核心优势：架构消融覆盖线性头Macro-F1为0.540至CNN为0.766与Conv-Transformer为0.688的直接对比。

- 核心优势：冻结Parakeet主干并执行LLM1隔离真相检疫协议与三轮95%置信区间，诊断与澄清链条完整可核对。

- 主要短板：Gigaspeech初始WER在两表分别为11.69%与12.28%存在字面出入且原文未解释说明。

- 主要短板：全部打分无人工主观听测仅用GPT-5.2法官与Gemini复核，且RIR删除召回仅23.60%失真Macro-F1仅41.43。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 140. [语音转写噪声下自我中心空间指代的朝向解析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-30-ecb4e00004/)

> 英文题目：*[Egocentric Spatial Reference Resolution under ASR Noise in Traditional Chinese Conversational Navigation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-30-ecb4e00004/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.3/10 | 技术严谨 6.4/10 | 实验充分 5.9/10 | 清晰度 7.1/10 | 影响力 3.8/10 | 开源 10.0/10 | 可复现 8.1/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.30/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.30.pdf)

👥 **作者与机构**

- Yu\-Ti Huang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文处理繁体中文口语导航中的自我中心空间指代解析，输入为说话人视角描述与结构化地标坐标，输出为北、南、东、西四类绝对朝向。现实链路常经由语音识别转写，谐音替换、字形偏移、填充词与语序变化会遮蔽空间关系与视角线索，几何计算本身并非主要难点。已有对话导航与具身推理多假设英文输入与完整地图或全球参照，侧重端到端导航成功，难以分离转写噪声与语言变异引入的接地失败，繁体中文场景下的诊断工具仍然缺失。

**核心思路与方法架构：** 与直接套用固定字符串匹配与映射规则的最接近基线相比，本文保留几何标注逻辑但改用可学习的分解推理来容忍噪声转写，训练阶段仅用干净文本而将含噪转写留到评测。以 1 条样本为例，输入为转写文本加序列化坐标，形如转写描述加用户位置与邻近地标在 50 × 50 网格中的坐标，模型先抽取自我中心关系与参照地标，再由坐标差向量计算地标绝对方向，最后按相对到绝对映射表推断朝向并输出三步可解释轨迹。基座采用 Taiwan-LLM-13B-v2.0-Chat 并以 LoRA 增量实现课程学习，语音经 16 kHz 单声道合成再识别得到转写，推理为离线整句处理，从而把语言接地不确定性与几何计算解耦。

**关键实验与核心代价：** 在 Gongguan 区域主测试集 1,500 个样本上，结构化多步推理模型在干净文本上方向准确率为 99.6%，在语音识别转写输入上保持为 95.7%，高于规则基线在转写输入上的 39.51%，而规则基线在干净文本上为 99.86%。按字错率划分，转写完美时准确率为 99.6%，轻微噪声时为 97.8%，中度噪声时为 95.4%，重度噪声时为 92.1%，随噪声加重单调下降。消融显示仅转写文本直接预测为 16.2%，加入坐标后为 26.4%，引入结构化推理后提高至 95.7% 且格式错误率从 3.0% 降为 0.0%，直接微调基线则因格式崩溃仅为 12.8% 且格式错误率高达 50.4%。工程代价方面，基座为 Taiwan-LLM-13B-v2.0-Chat，采用 4 位量化 LoRA 微调，秩为 16，缩放系数为 32，丢弃率为 0.05，训练 5 轮，批量为 1 并累积 32 步，学习率为 5 × 10−5，最大序列长度为 768 个词元，以 bfloat16 精度在 NVIDIA A100 上训练，转写采用 Whisper-base 中文模型在 16 kHz 单声道上贪心解码，原文以准确率与格式错误率为代价口径，未实测时延或 RTF。

**适用边界与深读导览：** 结论成立依赖曼哈曼网格轴对齐假设与确定性标注协议，不覆盖对角或连续空间关系，转写噪声仅来自受控合成再识别流程，未包含真实自发语音的韵律、口音与多样不流畅，评测集中于繁体中文与单一基座模型。原文声明代码与数据集按 MIT 许可证公开，可对照文本与坐标实例复核失效模式。欲深究三步监督顺序、映射表与提示模板及三类失效示例，可查阅下方方法概述和架构、细节详述与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：主测试1500样本上MCoT干净99.6%转写95.7%超出规则基线转写39.51%逾56个百分点，且引入结构化推理增量超65个百分点并清零格式错误。

- 核心优势：代码与数据集均HTTP200可访问且README含安装推理微调文档，MIT许可公开状态已核实可复用。

- 核心优势：COR含10000实例配50×50网格2500位置与确定性标注协议及人工核验，训练7000验证1500测试1500划分明确。

- 主要短板：跨域台北车站1200与指代歧义400子集仅说明构造，所给正文未给出可核对的准确率数值，泛化验证存在缺口。

- 主要短板：转写噪声仅来自受控文本到语音到识别合成再识别流程，未覆盖韵律口音与自发不流畅，且仅评测单一基座无更大模型对照。

🔗 **开源资源**

- 代码相关资源：<https://github.com/yu-ti-huang/Conversational-Orientation-Reasoning> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 数据相关资源：<https://huggingface.co/datasets/yu-ti-huang/Conversational-Orientation-Reasoning> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 141. [社区采集的 11 国方言库如何支撑更公平的阿拉伯语识别评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1032-95d69c741f/)

> 英文题目：*[Bulbul: A Dataset for Dialectal Arabic Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1032-95d69c741f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.2/10 | 技术严谨 6.5/10 | 实验充分 7.1/10 | 清晰度 6.6/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1032/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1032.pdf)

👥 **作者与机构**

- Ahmed Ashraf：机构信息未能从会议 PDF 纯文本可靠映射
- Aisha Alansari：机构信息未能从会议 PDF 纯文本可靠映射
- Fadel Al Abbas：机构信息未能从会议 PDF 纯文本可靠映射
- Nada Almarwani：机构信息未能从会议 PDF 纯文本可靠映射
- Samah Aloufi：机构信息未能从会议 PDF 纯文本可靠映射
- Saad Ezzini：机构信息未能从会议 PDF 纯文本可靠映射
- Maged S\. Al\-shaibani：机构信息未能从会议 PDF 纯文本可靠映射
- Doaa Dalaq：机构信息未能从会议 PDF 纯文本可靠映射
- AbdelRahim A\. Elmadany：机构信息未能从会议 PDF 纯文本可靠映射
- Muhammad Abdul\-Mageed：机构信息未能从会议 PDF 纯文本可靠映射
- Mohamed Mehdi Trigui：机构信息未能从会议 PDF 纯文本可靠映射
- Dania Refai：机构信息未能从会议 PDF 纯文本可靠映射
- Layan Refai：机构信息未能从会议 PDF 纯文本可靠映射
- Mohamed Akrout：机构信息未能从会议 PDF 纯文本可靠映射
- Mustafa Jarrar：机构信息未能从会议 PDF 纯文本可靠映射
- Wasfi G\. Al\-Khatib：机构信息未能从会议 PDF 纯文本可靠映射
- Alaa Dalaq：机构信息未能从会议 PDF 纯文本可靠映射
- Darin El\-Nakla：机构信息未能从会议 PDF 纯文本可靠映射
- Samir Abdaljalil：机构信息未能从会议 PDF 纯文本可靠映射
- Abdulrahman Al\-Fakih：机构信息未能从会议 PDF 纯文本可靠映射
- Nour El Imane Zeghib：机构信息未能从会议 PDF 纯文本可靠映射
- Moussa Redah：机构信息未能从会议 PDF 纯文本可靠映射
- Salmane Chafik：机构信息未能从会议 PDF 纯文本可靠映射
- Mohamed El\-Attar：机构信息未能从会议 PDF 纯文本可靠映射
- Rima Grati：机构信息未能从会议 PDF 纯文本可靠映射
- Sarah Kohail：机构信息未能从会议 PDF 纯文本可靠映射
- Malak Alkhorasani：机构信息未能从会议 PDF 纯文本可靠映射
- Khadijah Al Safwan：机构信息未能从会议 PDF 纯文本可靠映射
- Ismail Mohmmed Mudhaffar：机构信息未能从会议 PDF 纯文本可靠映射
- Ali Altam：机构信息未能从会议 PDF 纯文本可靠映射
- Ahmed Al\-Shaikh：机构信息未能从会议 PDF 纯文本可靠映射
- Adnan Mahyoub Ahmed Saeed：机构信息未能从会议 PDF 纯文本可靠映射
- Hamzah Luqman：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 阿拉伯语自动语音识别以声学语音为输入，以转写文本为输出，需处理双言体、方言与次方言在音素、词汇与句法上的大范围分歧。现有资源或聚焦单一国家，或依赖广播、电话与网络视频，导致域偏差与标注不一致，且偏向埃及、海湾、黎凡特与摩洛哥等少数优势方言。阿尔及利亚、苏丹、也门、突尼斯及部分巴勒斯坦与约旦变体长期低资源，带地方口音的现代标准阿拉伯语与古典阿拉伯语更缺乏系统性语音评测。语速、拼写非规范性与长时自发话语进一步拉大训练分布与真实社区口语的失配，使跨方言泛化成为根本瓶颈。

**核心思路与方法架构：** 与最接近的广播与网络爬取式多方言库相比，本文增量在于以社区众包重建数据链路，保留多域文本思路，改用 275 位母语者实录与两级人工校验，并显式标注 16 种方言与次方言及 11 种地方口音下的标准语。单条样本经历文本收集、多源清洗、域标注、安静环境录制、自听与同国审听，再进入说话人互斥划分与零样本评测。文本侧融合 Casablanca、SADA、MADAR、社交媒体与即时通信私聊，古典与标准语取自 Tarjamat 并过滤为 129 句 MSA 与 200 句 CA，经 Unicode 归一化、去变音符号与数字归一后上传至 Gradio 工具。录制要求安静无重叠、外接麦克风优先、自然朗读不改词，校验对噪声、多说话人、回声、音量过低与文本音频失配逐项驳回。评测时所有模型冻结，仅做推理，不做微调。

**关键实验与核心代价：** 在方言测试集上，OmniLLM-7B 平均 WER（词错误率，越低越好 ↓）为 41.7%，CER（字符错误率，越低越好 ↓）为 12.7%，低于次优 OmniLLM-3B 的 43.6% 与 13.0%，也低于 Seamless 的 49.8% 与 16.6%，而 MMS-1B 以 77.1% 与 25.1% 居末位。在带口音标准语测试集上，同一模型平均 WER 与 CER 为 13.3% 与 4.8%，低于 OmniLLM-3B 的 13.7% 与 5.1% 和 Seamless 的 14.4% 与 5.4%，正式语体显著易于方言口语。分方言看，巴勒斯坦子集 WER 为 17.8%，苏丹子集为 56.5%，阿尔及利亚子集亦高达 56.1%，12 个系统中 9 个在巴勒斯坦子集误差最低，域单一与词汇重复是作者给出的解释。代价侧表现为规模效应分化，OmniLLM 随 300M 至 7B 近乎单调改进，而 OmniCTC-1B 方言平均 49.5% 反而优于 3B 的 53.3%，大规模 CTC 解码并不稳定。

**适用边界与深读导览：** 结论仅在中性朗读、相对安静无重叠、文本音频对齐经人工校验的条件下成立，未覆盖情绪表达、噪声鲁棒与重叠语音，苏丹方言不足 1 小时且每国标准语仅 1 位说话人，跨国比较需结合域与说话人结构谨慎解读。方言子集共 36,949 条 61.46 小时，带口音标准语共 2,325 条 10.42 小时，也门最长录音达 348.96 秒而沙特达 152.340 秒，语速差异会影响对齐难度。欲复核归一化细节、次方言词汇分化与分国划分，可查阅下文方法概述和架构、实验结果与细节详述对应段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：组织275位母语者覆盖11国16种方言与次方言并执行两级人工校验与说话人互斥划分。

- 核心优势：以12个跨架构系统做零样本基线，给出方言与口音平均WER与CER及分方言两极分化诊断。

- 核心优势：统一文本归一化与域标注流程完整披露，方言61.46小时与口音10.42小时规模可核对。

- 主要短板：未提供代码权重与数据集下载链接，仅知情同意书载明拟以CC BY-NC发布而无法验证获取。

- 主要短板：未报告显著性检验与置信区间，带口音集每国仅1位说话人且错误分析仅定性示例无计数。

- 主要短板：域分类依赖GPT-5-mini且未报告一致性系数，最长348.96秒录音切分策略未说明而稳健性受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 142. [边听边说：全双工口语对话的分层本体与实证审计](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1126-995eb85035/)

> 英文题目：*[Speaking While Listening: A Survey and Empirical Audit of Full\-Duplex Spoken Dialogue Systems](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1126-995eb85035/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.0/10 | 清晰度 6.7/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：综述

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1126/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1126.pdf)

👥 **作者与机构**

- Jingyu Lu：Zhejiang University；Qwen Business Unit, Alibaba
- Yuhan Wang：Zhejiang University；Qwen Business Unit, Alibaba
- Jianming Luo：Zhejiang University
- Yifu Chen：Zhejiang University
- Tianle Liang：Zhejiang University
- Shengpeng Ji：HunYuan Team, Tencent
- Ziyue Jiang：Zhejiang University
- Xiaoda Yang：Zhejiang University
- Yu Zhang：ByteDance
- Xize Cheng：Zhejiang University
- Chenyuhao Wen：Zhejiang University
- Changhao Pan：Zhejiang University
- Haoxiao Wang：Zhejiang University
- Chen Ye：Qwen Business Unit, Alibaba
- Jian Wu：Qwen Business Unit, Alibaba
- Xiaoxi Jiang：Qwen Business Unit, Alibaba
- Guanjun Jiang：Qwen Business Unit, Alibaba
- Zhou Zhao：Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 全双工口语对话要求系统在持续输出助手语音的同时实时编码用户音频，并在重叠、插话、反向通道与第三方语音等条件下逐帧选择继续、停止、等待或忽略。既有综述把级联与端到端或工程化与学习式等单轴标签混用于 Moshi 并行流、MinMo 隐状态预测器与 FireRedChat 外置调度器等机制迥异的系统，无法说明双工决策发生在模型栈的哪一层、支持哪些交互类型以及每一时刻处于何种行为状态。常规评测沿用识别、合成与尾点延迟的分模块指标，默认用户与系统轮流出现，因而无法回答用户仍在说话时系统应如何动作，尤其在 T4 持续并发等无明确轮次边界的单元上完全失效。

**核心思路与方法架构：** 与最接近的单轴综述相比，本文增量在于把分类从架构形态改为决策位置，并以交互本体与状态机把可实现性与已实现行为分离审计。沿一条用户插话样本看，输入为双通道或混合的连续语音，系统先经分词器或流式编码器进入 LLM 栈，再在 L0 外置模块、L1 隐状态读出、L2 词元流或假想 L3 共享隐变量中的某一层做出 LISTEN / SPEAK / WAIT / DUAL 选择，随后经 TTS 或流式解码器合成音频输出。以 Moshi 为例，Mimi 编码器以 12.5 Hz 帧率、每帧 8 个 RVQ 码本将语音转为词元流，Temporal Transformer 在时间维与 Depth Transformer 在码本维并行预测用户流、助手流与文本内心独白流，使重叠起始可被吸收为用户流预测而无须显式 VAD。L1 以 MinMo 为代表，单层 Transformer 预测器只读 LLM 隐状态并区分应答与等待或插话与反向通道，L0 把个性化 VAD 与语义尾点分类器置于生成器之外，L3 仅定义为双流共同更新的共享隐变量而尚无已发表系统。

**关键实验与核心代价：** 原文未在同一可比表中给出可逐字核对的 WER、MOS、SNR、BLEU 双方法对照，因此以下同表同列对照为可核对的核心定量证据。在 E3 实测的同一 200 个中断候选与 Strict Stop-latency 口径下，对最强可比基线 Freeze-Omni 的对照显示原文指标 Stop succ. 上 Moshi 为 96.7%，高于 Freeze-Omni 的 76.6%，原文指标 Strict Stop-latency 中位延迟 P50 上 Moshi 为 341 ms，低于 Freeze-Omni 的 897 ms，90 分位 P90 上 Moshi 为 1000 ms，低于 Freeze-Omni 的 1708 ms，延迟越低越好。该对照须结合发声筛选与删失解读，Moshi 为 61 个合格中 2 个删失，Freeze-Omni 为 64 个合格中 15 个删失，自建 L0 参考管线 DuplexCascade 仅 15 个合格中 4 个删失，中位 612 ms 与 90 分位 1263 ms 建立在 11 个观测上，说明决策位置本身不决定音频输出是否及时停止。关键消融指向数据瓶颈而非单纯架构差异，第三方语音与背景语音等单元在公共训练数据中缺失对应两通道样本，本文无人工 MOS 听测且仅用 GPT-4o 代理判断，未报告 UTMOS（神经平均意见分代理）等一致性，代价是停止延迟与可比性受适配器语义与删失限制。

**适用边界与深读导览：** 上述结论仅在 FDB v1.5 静态录制、英语电话或 Zoom 声学为主的条件下成立，对移动麦克风、中文多方噪声与自适应多轮对抗交互等场景未标准化，也未包含区分实质与表观全双工的因果影响探针。配套代码库可对照 T × I × R 轨迹与评测口径，但仓库现象不能代替受控评测。欲复核 L2 子模式与码本约束的关联可查附录 A，欲核对逐系统可达状态与单元覆盖可查表 2 与表 6，欲复现行为与延迟口径可查附录 E.5 的适配器语义与删失规则，L3 三条候选路线见第 9 节与附录 A.5。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：以L0–L3决策位置层次、T×I×R本体与五状态机把可实现性与已实现行为分离审计，概念框架完整自洽。

- 核心优势：在FDB v1.5统一协议下独立实测多系统行为与严格停止延迟并保留右删失，给出可核对的同表对照。

- 核心优势：揭示架构可达与行为实现差距并量化公共约5k h与工业量级不对称，提出三元报告规范。

- 主要短板：全部E3数字来自机器转写加GPT-4o判断，未提供MOS/CMOS/ABX人工听测与UTMOS等代理一致性验证。

- 主要短板：合格数61个、64个与15个悬殊且删失率不同，适配器消费完整输入与原生流式输出不可直接比较，公开评测约95%为英语电话声学且无因果影响探针。

- 主要短板：L3定义为双流共同更新的共享隐变量但明确尚无已发表系统，框架基于L0–L2校准而L3仅为临时外推。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MM-Speech/DuplexSurvey> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 143. [跨轮保留上下文如何降低流式语音识别在轮次起点的错误](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1703-b9dcd97429/)

> 英文题目：*[Beyond Fresh Starts: Stateful Inference for Streaming ASR in Conversational Voice Agents](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1703-b9dcd97429/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.3/10 | 技术严谨 7.4/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1703/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1703.pdf)

👥 **作者与机构**

- Sameep Chattopadhyay：University of Washington
- Alexander Erdmann：SRI International
- Mari Ostendorf：University of Washington

📌 **核心摘要**

**问题与瓶颈：** 会话语音代理常用级联语音转文本、语言模型与文本转语音管线，要求总响应低于 500 ms，其中流式语音识别通常须控制在 200 ms 以内。输入为 16 kHz 电话对话语音，输出为子词词元序列，流式模型仅能利用数秒声学记忆，无法像离线模型使用双向全局上下文。本文聚焦的缓存感知 FastConformer 循环神经网络换能器以左窗 L = 70 帧（5.6 s 历史）与右视 R = 1 帧（160 ms 时延）运行，编码器键值缓存与卷积缓存构成声学记忆，解码器单层长短期记忆网络保存语言记忆。会话中的长静音与短促应答声会挤占这段有限记忆，而每轮重置状态的 Fresh Start 策略虽避开噪声却丢掉跨轮上下文，导致轮首词错误增加，并可能传导至下游语言模型。

**核心思路与方法架构：** 与每轮清空状态的最接近基线相比，本文增量在于推理期保留状态而不做任何训练或微调，冻结两个预训练模型，仅决策轮间起始状态。沿同一说话人通道的一轮语音追踪，16 kHz 波形经 FastConformer 编码器得到帧表示，查询左窗内 70 帧键值缓存与每层卷积缓存，再由循环神经网络换能器预测网络依据已生成非空词元推进隐状态与细胞状态并输出假设。State Carry-over 将上一轮结束状态直接作为下一轮起始状态，跳过中间长静音；State Rollback 在此基础上增加回退，若上一轮假设词元数少于阈值 k，则丢弃该短轮状态并恢复至最近实质轮保存的状态。fastconformer-114m 约 114M 参数与 435 MB 体积取 k = 5，nemotron-streaming-0.6b 约 0.6B 参数与 2.25 GB 体积取 k = 10，贪婪解码与批量大小 1 保持流式约束，额外存储仅为约 2.6 MB 与 7.32 MB。

**关键实验与核心代价：** 在 Switchboard 的 214 个通道与 5822 轮（平均 16.5 词）及 CallHome 的 40 个通道与 1335 轮（平均 14.2 词）上，以词错率（WER, Word Error Rate ↓，越低越好）与首词 WER、长停顿后（≥ 5.6 s）与短轮后（≤ 2 词）WER 为指标，RB 在全部 4 种模型与数据集组合的总体、首词、长停顿后、短轮后共 16 格中均为最低。以 fastconformer-114m 为例，Switchboard 总体 WER 从 FS 的 11.97% 变为 RB 的 10.20%，首词 WER 从 51.44% 变为 34.78%；CallHome 总体 WER 从 15.43% 变为 13.83%，首词 WER 从 48.10% 变为 35.03%，摘要报告的轮首平均相对降幅为 15% 至 21%。消融显示 RB 在 k = 1、5、10 下均不差于 SC，语音活动检测切分下 Switchboard 首词两模型平均相对降幅仍有 20.6%，与真值切分的 20.9% 接近，而时延从 560 ms 降至 160 ms 时总体 WER 增幅低于 6%，代价仅为上述 MB 级状态存储，无需人工主观听测。

**适用边界与深读导览：** 结论成立于美式英语电话对话、上述两种 FastConformer 结构与 250 ms 以下低时延配置，阈值 k 经验证集选取，未覆盖噪声、代码转换、多说话人与其它语言及对话场景，也未实测下游意图预测或对话任务成功率。回退阈值、不同时延与语音活动检测切分的完整对照见下方实验结果与细节详述，状态分量形状与显存占用及显著性检验口径见方法概述和附录说明，深究算法更新规则可查阅状态管理策略与 Algorithm 1 对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：RB在两模型两数据集总体、首词、长停顿后与短轮后共16格均为最低，首词相对降幅15%至21%且经MAPSSWE与Wilcoxon显著性检验支撑。

- 核心优势：冻结预训练参数仅决策轮间起始状态，SC零额外开销而RB仅多存约2.6MB与7.32MB即可跳过长静音并丢弃短轮噪声。

- 核心优势：补充k=1、5、10阈值消融、80至560ms时延对照与Silero-VAD切分对照，VAD下首词降幅20.6%与真值20.9%基本一致。

- 主要短板：nemotron-streaming-0.6b在CallHome首词同表出现48.10%与32.28%两套矛盾数值，与正文Table1不一致，存在表内口径矛盾。

- 主要短板：宣称流式低时延160ms却未提供RTF与吞吐实测，仅有离线WER与MB级存储代价，无端到端部署延迟验证。

- 主要短板：结论限于美式英语电话对话与两种FastConformer低时延配置，未覆盖噪声、代码转换与多说话人且未实测下游意图与任务成功率。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 144. [听想说框架如何用语义触发与双角色编排降低语音等待](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1712-fb8bb63ca6/)

> 英文题目：*[LTS\-VoiceAgent: A Listen\-Think\-Speak Framework for Efficient Streaming Voice Interaction via Semantic Triggering and Incremental Reasoning](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1712-fb8bb63ca6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 6.6/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1712/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1712.pdf)

👥 **作者与机构**

- Wenhao Zou：机构信息未能从会议 PDF 纯文本可靠映射
- Yuwei Miao：机构信息未能从会议 PDF 纯文本可靠映射
- Zhanyu Ma：机构信息未能从会议 PDF 纯文本可靠映射
- Jun Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Jiuchong Gao：机构信息未能从会议 PDF 纯文本可靠映射
- Renqing He：机构信息未能从会议 PDF 纯文本可靠映射
- Jingwen Xu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为 16 kHz 单声道流式语音，按 200 ms 切块，每块 3,200 个采样点，经流式 ASR 累积为递增文本前缀，输出为话轮结束确认后送入 TTS 的口语回答。目标场景是内容承载明确且答案相对确定的复杂口语请求，感知迟滞主要来自话轮结束后系统引入的可避免静默等待，而非交际性停顿或占位语。现有串行 ASR-LLM-TTS 管线须等待转写定稿才启动大模型实质推理，在架构上被迫静默，固定分块推测与基于 VAD 声学静音的触发常在语义不完整处点火，遇到填充词与自我修正即产生回滚与状态冲突，造成碎片推理与算力浪费。

**核心思路与方法架构：** 与最接近的块级推测和 VAD 触发基线相比，增量在于用语义充分性决定何时思考，再用双角色协作决定如何增量推理，其余 ASR 与 TTS 链路保持不变。轻量 DistilBERT 触发器以最大 512 词元编码累积转写，按阈值 0.65 与去重抑制过滤抖动，仅在出现新有效信息时激活推理。后台思考者维护包含纠错文本、关键变量与计划的 JSON 状态快照，前台说话者按复述验证、查阅计划再求解的范式推测作答，两者经 vLLM 批量并发调度并通过状态注入共享上一次已提交计划。协调器执行最新上下文优先与抢占式终止，过期思考结果直接丢弃，话轮结束确认前不向 TTS 提交可听内容，从而把回滚限制为内部事件。

**关键实验与核心代价：** 在 BigBenchAudio 上，串行思考上限准确率为 73.77% 但 TTFS 高达 84k ms，而 LTS-VoiceAgent 准确率为 71.9% 且延迟为 209.41 ms、TTFS 为 338.5 ms，在保留接近上限精度的同时将等待从数十秒降至亚秒级，同基准 PredGen 非思考变体为 54.5%，端到端 Qwen2.5-Omni 为 50.25%。效率上 VERA 的说话者调用次数 NFE 从 PredGen 的 176.83 次降至 2.37 次，中断率从 99.03% 降至 5.46%，触发器平均运行约 5 ms。消融平均结果显示去掉触发后准确率从 55.37% 降至 52.30%，NFE 从 2.10 次升至 7.23 次且中断率从 8.20% 升至 60.12%，去掉编排后准确率进一步降至 49.37%，说明效率增益主要来自触发而质量稳定更依赖编排。20 名旁听者对 40 个片段的 5 分制评分显示感知延迟明显改善而语义一致性接近串行基线，可听回滚计数为 0，该研究为第三方旁听而非交互参与者评价。

**适用边界与深读导览：** 结论成立前提是复杂推理类口语请求、统一内部流式 ASR 与 Qwen3 系列主干下的可比测量，不覆盖短指令、开放闲聊、强领域偏移、多语言与真实自发语音的全部失效模式。合成的停顿与修正属于语义与逻辑层压力测试，而非完整声学自发性建模，触发器跨域需重调。欲深究触发合成与阈值过滤可查第 3.2 节，欲复核异步协调伪代码与思考者与说话者提示模板可查附录 D 与附录 E，欲对照分基准消融、大主干扩展与定性修正案例可查附录 I 至附录 K。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：BigBenchAudio上71.9%接近串行思考上限73.77%而TTFS从84k ms降至338.5 ms，VERA上NFE从176.83降至2.37且中断率从99.03%降至5.46%。

- 核心优势：四基准平均直接消融显示去触发后NFE从2.10升至7.23且中断率从8.20%升至60.12%，去编排后准确率降至49.37%，分工证据清晰。

- 核心优势：在统一内部流式ASR、单块A100与固定Qwen3-8B主干下对比串行思考、PredGen、LTS-VAD与Qwen2.5-Omni，硬件与ASR口径控制公平。

- 主要短板：触发器有效性仅以端到端系统指标间接证明，原文明确承认未做独立语义边界分类准确率评测且边界非唯一。

- 主要短板：统一内部流式ASR使外部复现与公平性受限，且主观评价仅为20名旁听者对40个片段的第三方评分而非交互参与者研究。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 145. [从语音信号直接估计惊奇值](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2397-a906b919fa/)

> 英文题目：*[Estimating Surprisal from the Speech Signal](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2397-a906b919fa/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **科学主题**：[听觉努力与认知负荷](/audio-research-portal/papers/?concept=scientific_topic.listening-effort)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2397/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2397.pdf)

👥 **作者与机构**

- Zachary Hopton：University of Zurich
- Samuel Kiegeland：ETH Zürich；CHI\-FRO
- Francesco Ignazio Re：ETH Zürich
- Patrick Haller：University of Zurich
- Matthew B\. Winn：University of Minnesota
- Ryan Cotterell：ETH Zürich
- Eleanor Chodroff：University of Zurich

📌 **核心摘要**

**问题与瓶颈：** 惊奇度 (surprisal) 理论用下一个单位的负对数概率解释处理付出，但实证几乎只在阅读中检验，输入是离散词，文本语言模型可直接打分。听理解的输入是连续声学信号，把文本模型用于转写文本形成文本瓶颈，丢失韵律、音色与说话人信息，也回避了概率应定义在哪个单位上的问题。语音语言模型 (speech language model, speech LM) 直接对语音编码序列建模，消除了转写依赖，却带来失配：同一抽象词可有无穷多声学实现，模型对不同实现赋予不同概率，直接累加得到的是特定实现的惊奇度，而非抽象词的惊奇度。语音本身没有自然词界，而模型以固定帧操作，惊奇度可在帧、音素与正字法词多个粒度上计算，何种粒度能反映听努力尚不明确。

**核心思路与方法架构：** 与直接用语音语言模型给观测音频打分的基线相比，本文的增量是保持目标语音语言模型不变，引入文本到语音 (text-to-speech, TTS) 模型作为提议分布，用重要性采样对同一词的多种实现求边缘化，得到抽象词概率。以目标句为例，1 s 的 16 kHz 音频经特征提取与量化，对 GSLM 得到约 50 个编码，对 SpiRit-LM 得到约 25 个编码，再经自回归模型分解为条件概率连乘。估计时对完整文本用 Sesame 会话语音模型 (Conversational Speech Model, CSM) 以温度 1.0 采样 N = 500 个多说话人实现，用蒙特利尔强制对齐器 (Montreal Forced Aligner, MFA) 切分为词级实现，用因果 SimulStreaming Whisper Tiny 近似前缀单调转写函数检验预覆盖成员，再按目标与提议概率比加权并经投影到仍在预覆盖中的最短前缀后求平均得到前缀概率，条件概率取前后缀比后取负对数即为边缘化词惊奇度。所有语音语言模型与 TTS 均不重新训练，仅做推理期估计，同时在原始刺激音频上计算非边缘化的词、音素与帧级惊奇度作为对照。

**关键实验与核心代价：** 在 Winn (2016) 的 162 个 Revised Speech in Noise 句与 21 名正常听力被试非声码器试次的按条目十折交叉验证中，以相对无惊奇度基线的 held-out delta log-likelihood 为指标，用含听者与条目随机效应及当前与前一单位溢出项的广义加性混合模型 (generalized additive mixed models, GAMMs) 预测瞳孔直径，在瞳孔延迟 1000 ms 时词级边缘化估计均高于同模型非边缘化估计，GSLM 为 0.0041 高于 -0.0004，SpiRit-LM 为 0.0018 高于 -0.0031，Llama-Mimi 1.3B 为 0.0018 高于 0.0006，Llama-Mimi 8B 为 0.0029 高于 0.0009，配对自助检验差异 p 值均小于 0.05，非边缘化词惊奇度仅 8B 显著。音素与帧级非边缘化惊奇度多数显著，如 Llama-Mimi 1.3B 帧级在 1000 ms 为 0.0030，而 GSLM 帧级为 0.0009 且不显著。代价方面，边缘化覆盖率仅 65.8% 到 82.2%，估计存在极大值需按模型剔除一个极值，自助方差随子样本量从 100 增至 500 而下降，提议样本的说话人嵌入余弦距离接近 TIMIT 库间说话人分布。

**适用边界与深读导览：** 结论成立于英语朗读、单说话人平淡韵律、正常听力与最小音变受控条件，未覆盖自发语音、口音重音、噪声混响、听损人群与韵律指示信息，也未估计边缘化音素惊奇度。加入试次内时间平滑后所有模态与粒度的惊奇度增量均不显著，GPT-2 文本对照同样不显著，说明惊奇度整体是弱预测量。欲深究前缀概率、前缀基与投影定义及无偏性、一致性与相对偏倚界证明，可查阅正文第 2 节与附录 A 和 B，模型配置与 GAMM 数据划分可查阅附录 C、D 与 E 的对照表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以多说话人TTS为提议分布的重要性采样估计器配前缀基与投影，给出无偏性、一致性与相对偏倚界完整证明。

- 核心优势：四种语音语言模型在三个瞳孔延迟下边缘化词惊奇度一致显著优于同模型非边缘化并经配对自助与置换校正。

- 主要短板：边缘化覆盖率仅65.8%到82.2%且每模型剔除一个极值，加入试次内时间平滑后所有粒度增量均不再显著。

- 主要短板：仅162个英语单说话人平淡朗读句与21名正常听力数据，未验证自发语音口音噪声混响与听损人群泛化。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 146. [让大模型直接说人话：面向语音合成的友好文本偏好对齐](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-248-02e927210d/)

> 英文题目：*[Ready to Speak: Aligning LLMs for TTS\-Friendly Text Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-248-02e927210d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[朗读友好文本生成](/audio-research-portal/papers/?concept=task.tts-friendly-text-generation)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.3/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.248/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.248.pdf)

👥 **作者与机构**

- Thibaut Thonet：NAVER LABS Europe
- Jos Rozen：NAVER LABS Europe
- Laurent Besacier：NAVER LABS Europe

📌 **核心摘要**

**问题与瓶颈：** 当前大语言模型（LLM）主要针对书面文本优化，输出虽语法正确且有帮助，却常含符号、缩写、原始网址与紧凑数字写法，难以直接交由语音合成（TTS）系统朗读。现有后处理文本规范化需等待完整句子生成后再改写，不仅使单条请求的推理耗时翻倍，还与特定 TTS 分词与输入格式绑定，无法被任意 TTS 引擎开箱即用。TTS 友好性本质是多目标权衡，既要消除不利于朗读的表层形式，又要保持事实正确与请求覆盖，而提示工程难以可靠刻画数字展开、缩写密度与会话语气等细粒度约束。论文据此将其形式化为偏好对齐问题，以可测规则与目标直接对齐大语言模型，使其原生生成可朗读文本。

**核心思路与方法架构：** 与最接近的传统黑盒奖励模型对齐相比，实质增量是用仅含 40 个可学习标量的特征感知奖励模型（FaRM）替代含 40 亿参数的黑盒奖励模型，保留采样与调优流程。沿单条咖啡点单样本看，输入为用户问句文本，Qwen3-4B 基座先经 GPT-5.1 提示发现 40 个人类可读特征，再由冻结的 Qwen3-4B 特征函数对每条候选回复按 1-5 分打分。特征分数经 Bradley-Terry 目标学习线性权重，其中紧凑数字格式权重为 -0.50，缩写密度权重为 -0.32，而自然会话语气与拼写出数字权重均为 +0.33，直指朗读根因。对齐阶段经拒绝采样微调只用最高奖励样本更新生成模型，奖励模型参数冻结而生成模型参数更新，生成保持单步推理，不依赖特定 TTS 前端。验证阶段文本以 24 kHz 单声道经 Kyutai Pocket TTS 在 CPU 上合成，再经 Wav2Vec2-large 转写回文本计算误差，形成独立于生成的评估链路。

**关键实验与核心代价：** 在 CORA 数据集上，FaST 的启发式 TTS 友好度为 4.73，高于零样本基线的 3.84，而有帮助性为 4.86，高于零样本基线的 4.72，兼顾双目标。同表延迟对比显示，FaST 单步延迟为 1.6 秒，低于两步文本规范化 PolyNorm 的 3.4 秒，而 TTS 友好度 4.73 接近 PolyNorm 的 4.92，显著降低推理代价。在 CORA 的 TTS 往返评估中，系统排序为 Oracle、FaST、DPO、提示工程、零样本基线，对应字符错误率（CER ↓）分别为 0.051、0.077、0.141、0.206 与 0.228，启发式分数越高则转写误差越低，话语级 Spearman 相关为 -0.71。人类 MUSHRA 主观听测中，14 名评委对 FaST 评分为 68.3，高于 DPO 的 55.9 与提示工程的 51.4，而 Oracle 参考为 94.7，配对 Wilcoxon 检验显示 FaST 优于 DPO 与提示工程的差异显著，p 值分别为 0.003 与 0.001。偏好预测上，CORA 小样本下 FaRM 准确率为 0.960，高于传统奖励模型的 0.871，而全量下两者分别为 0.984 与 0.996，显示参数效率优势。代价方面，CORA 全量下 FaST 平均长度 Table10 报告为 434.5 个字符，长于有监督微调的 221.0 个字符，干预实验 Table11 默认报告为 434.6 个字符，将简洁性权重清零后长度降至 335.6 个字符而友好度保持 4.74，证实冗长偏置可控。

**适用边界与深读导览：** 上述结论仅在英语咖啡点单与菜谱两域、3B 参数与 4B 参数模型及单 TTS 引擎验证下成立，未覆盖医疗法律等高密度符号域、其他语言与端到端语音大模型。长回复偏置与单引擎评估意味着部署前仍需按目标场景校准长度权重并复测多引擎表现，不可直接视为跨引擎最优。欲深究启发式正则、40 个特征权重与消融细节，可查阅下文方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FaST以单步1.6秒达到友好度4.73接近两步PolyNorm的4.92且有帮助性4.86更优，兼顾质量与延迟。

- 核心优势：启发式与CER/WER系统排序一致且话语级强负相关，并经14人MUSHRA与Wilcoxon显著性验证形成交叉验证。

- 核心优势：仅40标量的FaRM在CORA10样本下准确率0.960显著高于传统奖励模型的0.871，展现小样本参数效率优势。

- 主要短板：结论仅在英语两域及3B/4B模型与单TTS引擎下验证，引擎无关性主张受限且未覆盖多语言与端到端语音模型。

- 主要短板：FaST全量平均长度434.5字符长于SFT的221.0字符存在冗长偏置，虽可干预仍暴露多目标权衡代价。

🔗 **开源资源**

- 论文所列链接：<https://github.com/naver/tts-friendly-gen> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 147. [解码器自注意力如何支撑长语音流式翻译的读写决策](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-323-a1815706ac/)

> 英文题目：*[DOA: Training\-Free Decoder\-Only Attention Policy for Long\-Form Simultaneous Translation with SpeechLLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-323-a1815706ac/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.323/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.323.pdf)

👥 **作者与机构**

- Sara Papi：机构信息未能从会议 PDF 纯文本可靠映射
- Luisa Bentivogli：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 同时语音到文本翻译 (Simultaneous speech-to-text translation，缩写为 SimulST) 要求在源语音尚未播完时增量生成译文，系统必须在读取更多语音与写出译词之间持续决策。注意力编码器解码器 (Attention-based encoder-decoder，缩写为 AED) 路线可用交叉注意力提供相对稳定的源目标对齐以驱动免训练流式策略，而语音大模型 (Speech Large Language Model，缩写为 SpeechLLM) 为解码器单序列结构，仅有自注意力而无显式交叉注意力，其自注意力是否包含足够稳定的对齐信号尚不明确。同时已有 SpeechLLM 流式工作多依赖特定训练微调或固定 wait-k 启发式，且多在预切分短句上评测，未覆盖需持续累积声学与文本上下文的长音频流式条件。

**核心思路与方法架构：** 与最接近的 AED 流式基线相比，DOA 保留用注意力对齐指导提交决策的思想，将改动集中在从解码器自注意力切片出代理交叉注意力并配合长时历史剪枝，模型参数全程冻结且无需任务重训。沿单条流式样本看，每次新增 1 秒语音块被追加到音频历史并与保留文本前缀共同送入离线 SpeechLLM，模型在自回归解码中产生自注意力张量，方法取文本位置对音频前缀的右下块作为代理交叉注意力，对层与头平均后按每译词取注意力最大音频位置得到对齐，再用截止帧数 f 将落入最近 f 帧的译词暂扣，仅当对齐位置早于当前音频帧数减 f 时才提交输出，同时按标点或固定词数保留文本历史并丢弃仅与已删文本对齐的音频帧以维持长时有界上下文。

**关键实验与核心代价：** 在 MCIF 长音频测试集与 ACL 60/60 验证集上以翻译质量指标 BLEU (↑) 与 COMET (↑) 以及长时理想延迟指标 LongYAAL (↓) 与 LongLAAL (↓) 对比，DOA 在相近延迟下质量高于 SeamlessM4T 上的 StreamAtt 基线。英语到德语上 Phi4-Multimodal 在 f 值为 25 时 COMET 为 0.7682，LongYAAL 为 3044，而同表基线在 f 值为 12 时 COMET 为 0.7124，LongYAAL 为 3157，前者质量高于后者；英语到意大利语上 Phi4-Multimodal 在 f 值为 25 时 COMET 为 0.7985，LongYAAL 为 3024，基线在 f 值为 12 时 COMET 为 0.7725，LongYAAL 为 3064；Qwen3-Omni 在英语到德语 f 值为 25 时 COMET 为 0.7911，LongYAAL 为 3749，在英语到意大利语 f 值为 25 时 COMET 为 0.8282，LongYAAL 为 3806，接近原文引用的同基准离线最优 COMET 0.78 与 0.81。主导收益来自标点历史在各延迟段更稳定以及层头平均优于单层单头选择，最显著代价是 Qwen3-Omni 推理耗时远高于基线，在 2 小时测试集上单次运行 SeamlessM4T 约 1 小时到 2 小时，Phi4-Multimodal 约 4 小时到 5 小时，Qwen3-Omni 约 25 小时到 26 小时，且增大 f 会推高延迟。

**适用边界与深读导览：** 结论成立前提为英语源长语音、德语与意大利语目标、理想延迟口径与 1 秒块增量推理，未覆盖多源语言、非拉丁文字与形态丰富语言，也未提供可比的计算感知延迟与端侧部署证据，跨架构绝对耗时比较需谨慎。欲深究代理矩阵切片与提交阈值公式可查阅下方方法概述和架构，欲核对历史策略消融与双模型延迟质量曲线可查阅下方实验结果，欲复现分块与提示词配置可查阅下方细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：从解码器自注意力切片构造代理交叉注意力并跨层头平均，提交门限与长时双历史剪枝公式完整且全程冻结免训练。

- 核心优势：在MCIF长音频上Phi4与Qwen双模型英德英意相近延迟下COMET超越SeamlessM4T上StreamAtt基线并附直接历史消融。

- 主要短板：宣称低延迟流式却未报告计算感知延迟与RTF实测，仅用理想延迟口径且跨架构绝对耗时比较需谨慎。

- 主要短板：原文表2首组缺方法名且N=30标签无数据行，层头分析缺逐层数值且单位毫秒与秒轴换算未说明。

- 主要短板：评测限于英语源与德意拉丁目标，未覆盖多源语言与中日表意及土芬形态丰富语言，泛化边界明确受限。

🔗 **开源资源**

- 论文所列链接：<https://github.com/hlt-mt/simulstream> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 148. [韩语语音基准的超翻译构建与英韩能力差距实测](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1878-7dd8c0458e/)

> 英文题目：*[KVoiceBench, KOpenAudioBench, and KMMAU: Agent\-Driven Korean Speech Benchmarks for Evaluating SpeechLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1878-7dd8c0458e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.4/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.3/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1878/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1878.pdf)

👥 **作者与机构**

- Haechan Kim：KRAFTON；Kim Jaechul Graduate School of AI, KAIST
- Seungjun Chung：KRAFTON
- Inkyu Park：KRAFTON
- Jihoo Lee：KRAFTON；Department of Mathematical Sciences, Seoul National University
- Jonghyun Lee：KRAFTON

📌 **核心摘要**

**问题与瓶颈：** 语音语言模型（SpeechLM, Speech Language Model）已从转写走向语音助手与音频交互，需要考察推理、指令遵循、安全与音频理解，而现有评测仍以英语为中心。直接把英语基准经转写翻译、文本规范化与语音合成（TTS, Text to Speech）转为韩语，会破坏与语言相关的指令与答案约束。例如英语要求区分大小写的指令在无大小写对立的韩语中无法成立，数字、日期、缩写与符号的规范化稍有偏差就会改变问题的可答性。音频理解更依赖波形自身属性，源语言音频无法保留目标语言的说话人属性、口音与副语言特征。方言问答与多语言识别等已有资源也未给出可复用的现代口语问答迁移与目标语言音频理解构建框架。

**核心思路与方法架构：** 与朴素级联翻译合成相比，本文增量在于两套可审计的人机协同构建框架，并配套可复用的规则书。口语问答迁移框架沿单条英语样本依次经过真值校正、超翻译、语音友好规范化与语音合成，英语转韩语实例化得到两个基准。校正阶段由评审与元评审两个前沿大语言模型（LLM, Large Language Model）代理核查确定性答案，仅保留双方确认的修正。超翻译与规范化阶段均由代理批量分类疑难，再交由韩英双语人工专家裁决并写入规则书，人工只处理歧义，批量执行由模型代理完成。规范化文本以韩国男性与女性参考音合成，合成音频再经 Whisper-large-v3 转写并以词错率（WER, Word Error Rate, 越低越好 ↓）门限触发重合成。音频理解框架则不迁移源语言音频，而是基于韩语自动语音识别语料的音频、转写与说话人元数据，按能力选用元数据规则、转写规则、LLM 生成加人工复核或全人工听标四种路线。

**关键实验与核心代价：** 在韩语口语问答 KVoiceBench 上，Raon-Speech 以 66.6% 的平均成绩高于 Fun-Audio-Chat 的 50.1%，在 KOpenAudioBench 上以 52.1% 高于 HyperCLOVA X 8B Omni 的 45.1%，指标均为源基准协议下的平均成绩，方向为越高越好 ↑。在韩语音频理解 KMMAU 准确率（Accuracy, 越高越好 ↑）上，Raon-Speech 以 71.8% 领先，Fun-Audio-Chat 以 70.4% 居次，Step-Audio 2 Mini 以 64.8% 居第三，呈现与口语问答不同的排序。安全子集出现选择性退化，Audio Flamingo 3 的拒绝率（Refusal Rate, 越高越好 ↑）从英语 AdvBench 的 48.7% 降至韩语 KAdvBench 的 5.7%，MiniCPM-o 4.5 从 98.9% 降至 48.5%，而 Qwen2.5-Omni 与 Raon-Speech 仍保持在 95.9% 与 87.3%。能力细分显示说话人数检测对所有模型均难，准确率均不超过 36.0%，而词序等词法证据任务可达 90.0% 以上。构建代价方面，10,719 个源样本中有 578 个在整理中被剔除，占比 5.4%，确定性子集真值错误率为 5.1%，超翻译阶段 6.5% 的样本需重设计或删除。开放式问答采用 GPT-5.4 评审分数（100 分制, 越高越好 ↑），未安排人工平均意见分听测，360 个发布条目的人工审计仅验证基准自身的可答性 91.2% 与迁移自然度 84.6%，保守聚合下为下界。

**适用边界与深读导览：** 结论成立依赖合成韩语语音与三套韩语语料的覆盖，KVoiceBench 与 KOpenAudioBench 未覆盖自然人声变异，KMMAU 与英语 MMAU 并非配对翻译，只能作跨基准参照。框架向其他语言复用时需重写目标语言规则书，单名双语专家的裁决规模与阈值选择仍是前提。欲深究规则示例、审计抽样与分任务数值，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：两套可审计人机协同框架以规则书系统处理大小写与词序等不可译结构，超翻译阶段6.5%样本需重设计或删除。

- 核心优势：一次构建并公开释放共12345样本的三套韩语基准与评测代码及规则书，HF链接可达已验证。

- 核心优势：8模型英韩对照揭示口语问答与音频理解排序分化及安全选择性退化，360条保守审计可答性91.2%且Gwet AC1达0.91。

- 主要短板：超翻译与规范化规则回路依赖单名韩英双语专家裁决，一致性与覆盖完备性未经多人验证。

- 主要短板：确定性准确率与拒绝率采用温度0.7单次运行引入抽样噪声，Whisper重合成WER门限未公开且GPT-5.4跨语言评审偏置未对照。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/datasets/KRAFTON/KMMAU> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 149. [跨越异构标签的多语言语音情感表示解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2174-9bb7f30289/)

> 英文题目：*[EMBRACE: Emotion\-Based Representation Across Cultures & Expressions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2174-9bb7f30289/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[持续学习](/audio-research-portal/papers/?concept=method.continual)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2174/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2174.pdf)

👥 **作者与机构**

- Pravin Mote：Language Technologies Institute, Carnegie Mellon University, Pittsburgh, The University of Texas at Dallas, USA
- Carlos Busso：Language Technologies Institute, Carnegie Mellon University, Pittsburgh, USA

📌 **核心摘要**

**问题与瓶颈：** 语音情感识别需从语音声学证据推断说话人情感状态，跨语言场景下各语料可用标注稀缺且情感类别互不重叠。现有路线或训练全共享模型，或仅保留 happiness、sadness、anger、neutral 等交集子集，或把标签粗化为高低唤醒度与效价等公共维度，因而丢弃数据集特有类别并抹平细粒度表达差异。不同语言在音位实现、韵律模式与文化外显规范上的差异进一步加剧跨语料失配，顺序多语言训练还易引发灾难性遗忘，使后学语言覆盖先学表征。

**核心思路与方法架构：** 与仅取交集或粗化标签的路线相比，EMBRACE 的增量是保留 11 类并集超集分类头并用掩码与蒸馏实现异构监督，同时以共享编码器加语言适配器解耦通用与专用知识。单条话语先经预训练 wavLM-large-robust 抽取 1024 维帧级表征，送入 24 层共享多语言编码器得到上下文表征，再由对应语言的 4 层 Transformer 适配器精炼并经均值池化得到话语级嵌入。话语嵌入并行送入 11 路并集超集头与对应数据集原生头，原生头的指数移动平均副本作教师，用掩码交叉熵、KL 散度蒸馏与效价、唤醒度与支配度一致性相关系数损失联合优化，推理使用共享编码器加全部 7 个适配器均值汇聚与超集头。训练先冻结共享部分预热各适配器，再交替执行单数据集语言适配与多数据集轮询巩固，全程显式控制冻结与更新边界。

**关键实验与核心代价：** 在 7 种语言各配 1 个源域与 1 个未见目标域的跨语料评测中，论文以 macro-F1 为主要指标并报告 5 折均值与标准差，EMBRACE 在 MSP-IMPROV 英语目标集上为 0.233 ± 0.03，高于微调 wavLM 基线 0.193 ± 0.02，在 RESD 俄语目标集上为 0.265 ± 0.07，高于微调 wavLM 基线 0.134 ± 0.06，论文报告相对微调 wavLM 基线的平均相对改进为 31.8%。内语料评测固定源域训练的表征并在各目标域独立训练 3 层分类器，EMBRACE 在 RESD 上为 0.253 ± 0.01，高于微调 wavLM 基线 0.196 ± 0.04，论文报告相对 ExHuBERT 的平均改进为 15.2%。多语言消融显示 EMBRACE 在 MSP-IMPROV 上从单意大利训练变体的 0.150 变为 0.233，而在 Oréau 法语上从 0.164 变为 0.158 出现小幅回落，同时推理需并发经过全部 7 个适配器，架构约 315M 共享参数加 7 × 12.6M 适配器参数，训练使用单张 80GB NVIDIA A100 与批量 16，未实测 RTF 或时延。

**适用边界与深读导览：** 结论依赖以上游 MSP-Podcast 微调 wavLM 特征为输入，共享编码器直接消费冻结表征，上游声学偏置会向下游传递。评测限于 7 个高资源且结构良好的语料，未覆盖低资源语言与强噪声部署，EmoDB 德语与 Oréau 法语上的持平或回落提示录音环境与标注边界仍是瓶颈。欲理解掩码 softmax、KL 蒸馏与多任务总目标的形式化含义可查阅下文方法概述与公式说明，欲核对跨语料增益来源与多语言必要性可对照下文实验结果中目标数据集表格与单语言消融。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出11类并集超集头与掩码交叉熵、EMA蒸馏及共享编码器加适配器的形式化联合设计。

- 核心优势：在7个未见目标域跨语料评测中5个超越全部4个强基线并报告5折均值标准差与显著性。

- 核心优势：单意大利变体到7语言联合在6列提升的对照隔离了跨语言暴露的因果贡献。

- 主要短板：EmoDB上ExHuBERT因见过该库占优致比较非同条件且内语料仅报平均改进缺逐数据集数值。

- 主要短板：推理需并发经过全部7个适配器且未实测RTF或时延不能推断实时性。

- 主要短板：平均相对改进计算口径在跨语料与消融间不一致且原文未解释影响口径可比性。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Lab-MSP/EMBRACE> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 150. [三语口语对话核查如何连接轮次标签证据与配对音频](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2269-e56c79726d/)

> 英文题目：*[TRILOGUE: A Trilingual Spoken Dialogue Fact\-Checking Benchmark with Evidence and Paired Audio](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2269-e56c79726d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2269/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2269.pdf)

👥 **作者与机构**

- Chaewan Chun：The Pennsylvania State University, USA
- Meruyert Aristombayeva：Satbayev University, Kazakhstan
- Jiyoung Choi：Independent Researcher
- Mahjabin Nahar：The Pennsylvania State University, USA
- Delvin Ce Zhang：University of Sheffield, UK
- Dongwon Lee：The Pennsylvania State University, USA

📌 **核心摘要**

**问题与瓶颈：** 论文处理双人播客式口语对话，输入为约 2 分钟的对话音频及其自动语音识别（Automatic Speech Recognition, ASR）转写与词级时间戳，输出为轮次级是否值得核查的二分类、句子级源文章证据定位与 True / False / NEI 三分类事实标签。口语主张分散在不同说话人与轮次中，依赖省略、反问、修正与回指，孤立轮次常无法判定，需跟踪说话人角色与上下文累积。自动转写错误会直接污染验证器输入，而不同语言的识别与检索资源极不均衡，哈萨克语等低资源语言的语音工具更不可靠。已有资源或规模小且仅覆盖英语，或只做小子集标注与简化建模，缺少大规模多语种配对语音与轮次级标签的端到端基准。

**核心思路与方法架构：** 与最接近的英语小规模口语对话基准相比，增量在于以已知源文章为锚构建三语可控生成对话，并配齐合成与真人录制音频、ASR 转写与词级对齐及三阶段评测。单条样本以一篇新闻为例，生成模型将其改写为约 14 个至 20 个短轮次的 Host_A 与 Host_B 对话，标注模型始终对照清洁原文判定每轮是否值得核查，仅对值得核查轮次给出事实标签并从原文复制 1 句至 2 句证据。对话文本经数字与缩写口语化规范后，一部分由文本到语音系统合成，一部分由两名说话人分角色朗读并拼接为对话级音频，再经 Whisper large-v3 全对话识别与 WhisperX 强制对齐还原轮次级 ASR 文本。生成与标注大模型按设定温度冻结使用，基线编码器约 278M 参数在源文章族不相交划分下微调，检索基线除重排器外免训练，官方评测统一使用 ASR 文本以模拟播客与广播下游条件。

**关键实验与核心代价：** 在官方 ASR 输入下，mDeBERTa 在可核查性检测宏平均 F1（macro-F1, 越高越好 ↑）上英语为 86.4%，俄语为 87.8%，哈萨克语为 83.6%，均高于对应 TF-IDF 与逻辑回归基线。证据检索中 BM25 的 Hit@1（越高越好 ↑）为英语 74.3%、俄语 61.9%、哈萨克语 54.9%，哈萨克语低于英语。事实验证仅用主张时 mDeBERTa 宏平均 F1 英语为 49.2%，而加入金证据后英语为 89.3%，金证据条件高于仅主张条件，检索证据接近金证据。语音噪声代价集中在哈萨克语，清洁与 ASR 对比中 BM25 的 Recall@5（越高越好 ↑）从 86.2% 变为 74.3%，金证据验证的 F1False 从 88.8% 变为 76.3%，均为清洁高于 ASR。上下文消融中全对话输入的 F1False 英语为 80.3%，高于仅主张的 72.3%，俄语对称窗口为 67.4%，高于仅主张的 58.7%。声学质量方面深度噪声抑制平均意见分（Deep Noise Suppression Mean Opinion Score, DNSMOS, 越高越好 ↑）总体质量（overall quality, OVRL, 越高越好 ↑）估计英语 All 合成子集为 3.496，哈萨克语 All 子集为 3.132，而词错误率（word error rate, WER, 越低越好 ↓）对应为 0.0424 与 0.6849，哈萨克语显著高于英语，表明哈萨克语识别仍是主要瓶颈。

**适用边界与深读导览：** 结论仅在源文章已知且证据限定在该文章句子的受控条件下成立，未覆盖开放域来源发现、跨源冲突与时变证据，也未覆盖自然社交对话与对抗性现实误信息。哈萨克语结论受限于合成语音与识别瓶颈，真人录制可用性高于合成，语音原生与韵律和说话人感知模型仍待探索。数据集在 Hugging Face 发布并要求保留事实标签与来源，使用须遵守第三方语音服务条款。需复现生成与标注提示可查附录 A，录制与对齐细节可查附录 B，人工与模型裁判核验可查附录 D，基线超参与额外对照可查附录 E 与附录 F。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：11957条对话187544轮次390.3小时三语配对音频含4998条俄哈真人录制，规模与语种覆盖扎实。

- 核心优势：源文章族不相交80/10/10划分与单语混合留一三机制及官方ASR输入，防泄漏与协议设计严谨。

- 核心优势：三阶段强基线对比与全对话上下文直接消融及清洁ASR诊断加600对话240人时人工核验，验证链完整。

- 主要短板：表1分语种时长相加390.4小时与总计390.3小时存在0.1小时字面算术出入且原文未解释。

- 主要短板：人工核验NEI类吻合率英语仅34.5%哈萨克语仅22.2%，自动标注NEI不稳定影响标注可靠性。

- 主要短板：未提及代码与权重链接且无可验证官方HTTPS资源URL，核心产物可达性不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 151. [原生双流扩散做零样本语音合成：对应学习与声学细化的分工](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-240-304eb9e9b0/)

> 英文题目：*[M3\-TTS: Native Two\-Stream Multi\-Modal Diffusion Transformer for Zero\-Shot Speech Synthesis](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-240-304eb9e9b0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **研究条件**：[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.2/10 | 技术严谨 7.2/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.240/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.240.pdf)

👥 **作者与机构**

- Xiaopeng Wang：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China
- Chunyu Qiang：Kling AI, Kuaishou Technology, Beijing, China
- Ruibo Fu：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Zhengqi Wen：Beijing National Research Center for Information Science and Technology
- Yuxin Guo：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Xuefei Liu：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Yukun Liu：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Yuzhe Liang：Kling AI, Kuaishou Technology, Beijing, China
- Kang Yin：Kling AI, Kuaishou Technology, Beijing, China
- Teng Ma：Kling AI, Kuaishou Technology, Beijing, China
- Yushen Chen：Kling AI, Kuaishou Technology, Beijing, China
- Yuankun Xie：Department of EEE, The Hong Kong Polytechnic University, Hong Kong SAR, China
- Chenxing Li：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Changsheng Li：School of Computer Science and Technology, Beijing Institute of Technology, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 零样本文本到语音合成以目标文本与一段短参考语音及其转写为输入，输出保留说话人音色与声学风格的目标波形。现有非自回归路线为弥合语言词元与声学帧天然长度不一，常先把文本膨胀为帧级支架，如时长预测、填充词元补齐或平均上采样，再送入主生成器，或以特征拼接与交叉注意力把一侧模态当作外部条件。这种预处理在交互前已引入冗余词元、额外计算或预设对齐偏置，且两侧难以在同一注意力空间对称互查，而自回归逐词元解码又受限于推理效率与误差累积。

**核心思路与方法架构：** 与最接近的填充补齐基线相比，M3-TTS 的实质增量是保留双流原生长度并以打包联合自注意力学习软对齐，保留调制式提示而不扩展序列，再分工精修。单条样本的变换为目标文本经自定义英中拼音词表与文本编码器得到文本流，波形经 FBank 提取或 Mel-VAE 编码得到声学流，其中 Mel-VAE 遵循 VQ-CTAP 设计，提供 2 倍时间压缩与 2.5 倍维度压缩，将特征维从 100 降至 40。主干为 16 层多模态扩散 Transformer，含 4 层 Joint-DiT 与 12 层 audio-only DiT，隐维度为 1024，16 个注意力头，查询与键经 RMS 归一化。文本与语音经各自嵌入、投影与 RoPE 位置编码后按有效词元打包为一个联合序列做共享点积注意力，之后拆包仅保留语音分支。语音分支同时受掩码声学条件与扩散时间步调制，文本分支仅受时间步调制。训练以条件流匹配学习插值路径速度，推理以 32 步定步长常微分方程求解器加分类器无关引导生成提示加目标全长轨迹，再恢复提示区并裁剪目标段经 BigVGAN 声码器合成波形。

**关键实验与核心代价：** 在 24 kHz Seed-TTS 测试集上，以 Whisper-large-v3 测英语 WER、Paraformer-zh 测中文 CER、ECAPA-TDNN 测说话人相似度（SIM-o，越高越好 ↑）、UTMOS（越高越好 ↑）估计自然度，双盲听测报告主观自然度平均意见分（NMOS，越高越好 ↑）与主观质量平均意见分（QMOS，越高越好 ↑），并以实时率（RTF，越低越好 ↓）衡量效率。FBank 版 M3-TTS 英语 WER 为 1.52%，低于 ZipVoice 的 1.70% 与 F5-TTS 的 1.85%，中文 CER 为 1.35%，低于 ZipVoice 的 1.40% 与 F5-TTS 的 1.53%，中文 SIM-o 为 0.764，高于 ZipVoice 的 0.751，中文 UTMOS 为 3.16，高于 ZipVoice 的 3.15，而英语 SIM-o 为 0.690，低于 E2-TTS 的 0.706，英语 UTMOS 为 3.80，低于 ZipVoice 的 3.82。主观上 M3-TTS NMOS 为 3.77 ± 0.12，QMOS 为 3.95 ± 0.11，与 ZipVoice 与 F5-TTS 置信区间重叠。Mel-VAE 版 RTF 降至 0.12，低于 FBank 版的 0.23 与 F5-TTS 的 0.31，英语与中文错误率分别为 1.37% 与 1.32%，但说话人相似度降至 0.64 与 0.70。消融显示原生双流在可懂度与效率上优于上采样、填充与交叉注意力，AdaLN 提示在相似度与 RTF 上优于拼接、交叉注意力与全局向量。

**适用边界与深读导览：** 结论成立前提是短句朗读、参考转写可用且目标总长可用比例启发估计，未覆盖多语言、表现力风格、噪声参考与长时生成，Mel-VAE 的效率收益以说话人相似度回落为代价。论文给出代码仓库链接并称代码与演示将公开，属未来开放承诺，正文未提供可核对的在线演示结果。欲深究打包注意力与调制公式及消融数值，可查阅下方方法概述和架构及实验结果对应小节与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FBank版英语WER1.52%与中文CER1.35%低于ZipVoice与F5-TTS且中文SIM-o最高，经直接消融验证因果贡献。

- 核心优势：原生双流打包联合自注意力保留各自长度嵌入与位置结构，AdaLN帧级调制不扩展序列且公式完整可核查。

- 核心优势：同BigVGAN声码器下诚实报告Mel-VAE效率收益与说话人相似度回落，并附双盲主观置信区间与RTF实测。

- 主要短板：评估限于Seed-TTS短句朗读且依赖参考转写与比例启发总长，未覆盖多语言噪声参考与长时生成泛化。

- 主要短板：英语SIM-o与UTMOS非参评最优且主观区间重叠，客观指标无方差与显著性报告且无人工相似度听测。

- 主要短板：文本编码器冻结状态与Mel-VAE训练状态及优化器批量步数调度引导权重等复现要素均未说明。

🔗 **开源资源**

- 论文所列链接：<https://github.com/WWWWxp/M3-TTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 152. [声调与字面背离时大音频语言模型的语义偏向与合成微调](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-35-ef796ed229/)

> 英文题目：*[When Vocal Tone and Literal Meaning Diverge: An Acoustic–Semantic Incongruity Study for Large Audio–Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-35-ef796ed229/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.1/10 | 技术严谨 6.4/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.35/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.35.pdf)

👥 **作者与机构**

- Yu\-Wen Chen：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA
- William Ho：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA
- Maxim Topaz：School of Nursing, Columbia University, USA
- Zoran Kostic：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA
- Julia Hirschberg：The Fu Foundation School of Engineering and Applied Science, Columbia University, USA

📌 **核心摘要**

**问题与瓶颈：** 人类情感同时由声音与文字承载，输入为连续语音，输出需区分为声学情绪与语义情感。当挖苦、伪装赞美或掩饰悲伤出现时，声学音色与字面意义走向相反，依赖单模态极易误读说话人意图。现有大音频语言模型多为跨模态统一情绪标签，并在提示与音频冲突时偏向文本，根因在于深层表示逐渐丢弃声学线索而强化语义线索，导致不一致样本几乎无法被正确拆分。

**核心思路与方法架构：** 与沿用统一标签的最接近基线相比，本文增量在于显式配对声学情绪类别与语义情感极性，并以多任务指令要求同时输出两者。文本取自 GoEmotions 的 Reddit 语句，参考音频取自 CREMA-D 的表演式录音，先经 SEMamba 增强参考音频，再以 IndexTTS2 做零样本声音克隆，期间将情绪向量置零并关闭文本情绪提示，之后经声学情绪识别过滤与 whisper-base.en 转写校验，最终合成音频同时携带受控声学情绪与目标语义。监督微调采用秩稳定 LoRA，仅更新低秩增量而保留主干，并在 32 层 Qwen2-Audio 与 28 层 Kimi-Audio、Audio-Flamingo3 上做逐层线性探测以诊断声学语义鸿沟。

**关键实验与核心代价：** 在包含 5879 个测试样本的 CREMA-ASIS 测试集上，声学准确率、语义准确率与双条件准确率被同时考核，基线 Audio-Flamingo3 的三项数值分别为 0.426、0.780 与 0.320，而微调后变为 0.751、0.902 与 0.678，Qwen2-Audio 的双条件准确率则从 0.207 变为 0.683，转写词错率（WER）稳定在约 0.07，未出现转写能力退化。层级探测显示基线深层语义准确率超过 85%，声学准确率从 Whisper 编码器约 75% 下降至末层约 59% 到 67%，微调在深层带来 5.3 个百分点到 17.4 个百分点的声学增益而语义变化多在正负 2.5 个百分点以内，Kimi-Audio 第 28 层语义下降 7.6 个百分点为例外。人工验证仅用 150 个样本做负 1 到 1 情感打分与情绪分类，多数投票准确率为 64.6%，Krippendorff α 为 0.54。方法代价在于三模型共用同一套 LoRA 超参数以求公平而未必各自最优，训练须混入 CREMA-D 原始中性对与 MELD 自然表达以防遗忘，合成全程 FP32 输出 WAV 文件，探测仅用无隐藏层线性分类器经序列均值池化，跨域代价为 Audio-Flamingo3 在 MELD 上情绪提升但语义回落，Kimi-Audio 在 LISTEN 上声学回落。

**适用边界与深读导览：** 结论成立依赖夸张的表演式情绪、5 类声学情绪与 3 类语义情感的有限组合，以及意图标签而非感知标签，150 个样本中有两位评测者为共同作者，合成伪影与自发对话中的真实反讽尚未覆盖，LISTEN 语义标签实际编码声音表演而非文本情感，因此跨域语义比较需谨慎。代码与数据已给出 GitHub 链接但未提供可试听演示页，欲深究配对保留规则、探测层选择与 Kimi-Audio 末层异常，可查阅下方方法概述、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：显式正交配对5类声学情绪与3类语义情感，构建77559样本可控不一致数据集并给出完整合成过滤链路。

- 核心优势：在5879样本测试集上三款开源模型双条件准确率从约0.2-0.32同步提升至约0.67-0.68且转写WER稳定约0.07。

- 主要短板：人工验证仅150个样本多数投票准确率64.6%且Krippendorff α仅0.54，其中两位评测者为共同作者外推受限。

- 主要短板：LISTEN语义标签实际编码声音表演而非文本情感，与纯文本代理标注一致率仅36.9%导致跨域语义不可比。

🔗 **开源资源**

- 论文所列链接：<https://github.com/yuwchen/CREMA-ASIS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 153. [演唱音频如何经由 0243 中间序列生成粤语歌词](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-695-315448edba/)

> 英文题目：*[ARIA: Audio\-Driven Melody–Tone Relation Modeling for Cantonese Lyric Authoring](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-695-315448edba/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.695/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.695.pdf)

👥 **作者与机构**

- Shengyu Li：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;
- Jinting Wang：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;
- Li Liu：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;

📌 **核心摘要**

**问题与瓶颈：** 粤语歌词写作要求词汇声调层级与旋律走向兼容，现有旋律引导生成多假设输入为干净符号音符，难以直接用于以演唱录音或哼唱小样起步的真实创作流程。本文研究更窄的槽位对齐设定，输入为演唱音频片段加字符级 lyric-slot 边界，目标是恢复可指导选词的相对调式计划。难点在于 0243 并非绝对基频，而是行内相对高度与序关系，同一类别在不同旋律上下文可对应不同音高实现，伴奏、vibrato、滑音与时值差异使简单分位阈值失效。同时 0243 到歌词是一对多映射，同一调式可对应语义差异很大的多个候选，流畅性与调式兼容常相互牵制。

**核心思路与方法架构：** 与最接近的符号条件生成相比，实质增量在于把外部符号或人工调式替换为音频侧估计，并以可编辑的 0243 为统一中间接口，保留行级控制与词典检索能力。沿一条含 N 个字符槽的演唱片段追踪，TRATE 为每槽构建绝对、轮廓与相对三路声学证据，经门控融合按 token 可靠性加权，再由关系感知 Transformer 以中位对数基频差、百分位秩差、距离与符号等关系偏置建模行内序依赖，输出 1 至 4 级高度并经固定映射 g 得到 0243 码。DRA-TCLG 以冻结的 Qwen3.5-4B 加 LoRA 适配先学习无检索基映射，再引入按语料频率排序的 0243.hk 词典，以 2 至 4 字滑窗检索紧凑候选作为可选词汇先验完成流畅生成。

**关键实验与核心代价：** 在 Stage 1 音频到 0243 评测上，TRATE 以 0.644 的 TokAcc 高于最强可比基线 Qwen 3-Br. 的 0.565，Macro-F1 为 0.615 高于 0.537，Within ±1 为 0.885 高于 0.844，NED 从 0.398 变为 0.347。在 0243 到歌词生成上，DRA-TCLG-Two-Stage 以 0.9740 的 Harmony 和 0.9421 的 Consistency 高于同分布 ToneCraft-Qwen2-7B，而 One-Stage RAG 降至 0.6449 和 0.1579。完整音频到歌词管线在 500 个共享样本上对自预测计划达到 0.9786 的 Harmony 和 0.9528 的 Consistency，但该值是对各自输入计划计算，属于跨体制比较而非同输入比较。人工评价在 40 个样本上由 12 位粤语评分者完成，DRA-TCLG 在 5 个维度均取得描述性均值第一并获得 160 张有效偏好票，未声称统计显著性。主训练代价约为 TRATE 在 1 张 NVIDIA A800-SXM4-80GB GPU 上 2.8 小时，DRA-TCLG 在 1 张 NVIDIA H20 GPU 上 7 小时。

**适用边界与深读导览：** 结论成立前提是字符边界已知且评估限定于粤语，0243 清单、Jyutping 映射、声调与旋律规则及词典均为语言专用，迁移需替换控制与资源。系统不从无约束音频发现槽位，第二阶段一般实现而非修正错误计划，人评规模有限且未报告全量置信区间，原始录音因版权未发布，仅承诺发布非音频标注与预处理脚本。欲深究门控融合与关系偏置公式可查阅方法概述和架构，欲核对消融、边界扰动与跨语压力测试可查阅实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TRATE以2.37M轻量编码器取得TokAcc 0.644超越4.57B级Qwen 3-Br.的0.565且NED降至0.347。

- 核心优势：DRA-TCLG两阶段检索达到Harmony 0.9740并保留One-Stage退化至0.6449的负结果对照。

- 核心优势：按歌曲切分避免泄漏并明确跨体制比较口径，关系偏置与门控融合设计自洽可验证。

- 主要短板：人评仅40样本12人盲评且仅报告描述性均值，未声称统计显著性亦未报告全量置信区间。

- 主要短板：系统依赖已知字符级边界且不从无约束音频发现槽位，第二阶段一般实现而不修正错误计划。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 154. [VIBE 用跨层连接与分级奖励实现可控视频配乐](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-877-89122a781d/)

> 英文题目：*[VIBE: Video Instruction\-aligned Background music gEneration](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-877-89122a781d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.877/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.877.pdf)

👥 **作者与机构**

- Aryan Vijay Bhosale：University of Maryland, College Park, USA
- Vaibhavi Lokegaonkar：University of Maryland, College Park, USA
- Vishnu Raj：Dolby Laboratories, USA
- Gouthaman KV：Dolby Laboratories, USA
- Sreyan Ghosh：University of Maryland, College Park, USA
- Ramani Duraiswami：University of Maryland, College Park, USA
- Lie Lu：Dolby Laboratories, USA
- Dinesh Manocha：University of Maryland, College Park, USA

📌 **核心摘要**

**问题与瓶颈：** 输入为视频帧序列加细粒度文本指令，文本需指定速度、调性、流派与情绪等属性，输出为 48 kHz 器乐波形，要求音乐在语义与节奏上同时贴合文字并与画面时间对齐。现有视频到音乐模型多用配对重建目标训练，把多模态语义语言模型的整层表示压缩为单一静态向量送入扩散精修头，忽略了浅层管全局结构而深层管局部细节的功能分层，也缺少对单条指令成分违例的显式惩罚，导致文字仅能做风格粗调而无法落实速度与调性等硬约束。

**核心思路与方法架构：** 与最接近的 Video-Robin 基线相比，VIBE 保留扩散自回归的两头分工与流匹配去噪主体，增量在于以可学习加权实现按扩散层自适应的 Conditioning Connection，并以 5 阶段课程把硬可验证奖励与学习型软奖励经 DiffusionNFT 在线强化学习注入训练。沿单条样本看，视频帧经冻结 CLIP-ViT-Base 编码，文本指令与历史音频块送入 24 层 896 维 MiniCPM4-0.5B，每一 LocDiT 层取全层隐状态的独立加权组合并经 896 到 1024 维投影形成连接向量，与经有限标量量化瓶颈加残差集成编码器得到的规划嵌入及上一音频块共同条件化 4 层 LocDiT 逐块去噪，经冻结 SongBloom 变分自编码器解码为完整波形，视觉编码器与音频变分自编码器冻结而语言模型与扩散头按阶段微调。

**关键实验与核心代价：** 在 ReelBench 上，VIBE 的 Fréchet 距离（FD ↓）10.1282 低于 Video-Robin 的 10.9020，Inception 分数（IS ↑）2.3578 高于 Video-Robin 的 2.0586，密度（Density ↑）0.6741 高于 Video-Robin 的 0.1384，覆盖率（Coverage ↑）0.6095 高于 Video-Robin 的 0.5259，而感知距离 Fréchet 音频距离（FAD ↓）1.5829 高于 Video-Robin 的 1.5110，Kullback-Leibler 散度（KL ↓）1.3205 高于 Video-Robin 的 1.2556，ImageBind 分数（IB ↑）0.0888 低于 Video-Robin 的 0.1017。Gemini 全模态总体对齐 3.028 高于 Video-Robin 的 2.753，人工 A/B 总体偏好以 65% 胜率高于 Video-Robin，视频单模态强基线 VidMuse 在保真度上具竞争力但多样性落后。主导收益来自连接机制与两轮偏好优化的叠加，加入连接使 FAD 从 2.538 变为 1.724，完整 VIBE 达到 FAD 1.583 与 IS 2.358，代价是以分布邻近性换取感知质量与依从性，并在 Stage 5 引入 Qwen2.5-Omni 打分的额外训练期推理开销。

**适用边界与深读导览：** 结论成立前提是 10 秒器乐短视频背景音乐场景，不覆盖人声、长时配乐与交互编辑，ImageBind 未在音乐数据上训练而只能做视听对齐的近似代理，流派与情绪奖励的偏差会经 CMI-RM 传入生成器，附录另讨论误用、版权与职业替代等潜在风险。论文首页标示 Project Page 与 Code 且附录说明源码基于 VoxCPM 的 Apache License 发布，但输入提取未保留可核对网址，模型权重与新数据集未提及。欲深究加权条件公式与流匹配加负感知微调目标可查阅方法概述和架构，欲核对三类基线全量、奖励消融、视觉文本桥与 Stage 3 文本到音乐对照可查阅实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：按扩散层自适应的Conditioning Connection给出可学习加权公式与投影初始化，机制清晰可验证。

- 核心优势：加入连接使FAD从2.538降至1.724、FD从16.446降至10.199且密度显著提升，因果增益明确。

- 核心优势：覆盖三类7个基线与软硬奖励消融、视觉音乐桥及Stage3文本到音乐对照，评测体系完整。

- 主要短板：VIBE的IB 0.0888低于Video-Robin的0.1017而正文误写为升高，构成表文数字矛盾。

- 主要短板：人工A/B的Fleiss κ为0.249一致性偏低，且Gemini与人类偏好相关性引自外部未直接验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 155. [先诊断再修正的闭环语音合成如何修复局部韵律缺陷](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1229-f6d116a149/)

> 英文题目：*[Diagnose, Then Refine: A Closed\-Loop TTS System with AudioLLM\-guided Correction](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1229-f6d116a149/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[指令微调](/audio-research-portal/papers/?concept=method.instruction-tuning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1229/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1229.pdf)

👥 **作者与机构**

- Zeyang Song：机构信息未能从会议 PDF 纯文本可靠映射
- Tianchi Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Tianrui Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Chenglin Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Steven Y\. Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Haizhou Li：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 单遍开环文本到语音 (Text-to-Speech, TTS) 系统以一次解码接受结果或无目标重抽样重试，随机解码仍会产生零星局部韵律缺陷，如重音错位、不恰当停顿和平坦语调。词错率 (Word Error Rate, WER, 越低越好 ↓)、自动语音质量估计 (UTMOS, 越高越好 ↑) 与说话人相似度 (speaker similarity, SIM, 越高越好 ↑) 运行在整句层面，只能间接反映词级缺陷。已有语音编辑多处理内容替换或插入，不提供对特定词加重或加停顿的可执行控制，而偏好对齐常把诊断压缩为标量分数，丢失修正所需位置信息，因而难以实现可定位的表达性重合成。

**核心思路与方法架构：** 与无目标重合成基线相比，LOOPTTS 的增量在于保留基座 TTS 初次输出，再用音频大模型 (AudioLLM) Judge 输出包含全局风格与词级局部操作的结构化修正指令，由 Refiner 做条件重合成，从而直击位置信息丢失的根因。管线为过滤器-评估-修正 (Filter-Judge-Refiner) 闭环，Judge 诊断显著韵律问题并生成指令，Refiner 以拼接序列 (I, yinit, T) 为输入并把指令置于因果注意前端，基于 EmoVoice 1.5B 初始化微调全部大语言模型参数且编码器冻结，经流匹配与 HiFi-GAN 声码器输出修正波形。为训练 Refiner，作者构建约 42K 个样本的 REFINER-DB 弱监督数据集，仅保留中性合成满足 WER 为 0 且 UTMOS 大于 3 的配对。训练采用位置加权交叉熵与重音段内表征相似矩阵对齐，超参数为 α 0.2、β 0.3 与 λ 0.1，Stage 1 过滤条件为 WER ≤ 3.0% 且 UTMOS > 3.0，Stage 2 阈值 τjudge 为 5 分，推理采用贪心解码。

**关键实验与核心代价：** 在由 CosyVoice2 生成并经 Stage 2 判分为低质量的中性 (Neutral) 与情感 (Emotional) 各 100 条共 200 条失败样本上，比较单轮闭环修正与同预算最强可比基线 EmoVoice 无目标重合成。在中性条件下，单轮 LOOPTTS 的平均意见分 (Mean Opinion Score, MOS, 越高越好 ↑) 为 4.17±.12，高于该基线的 3.90±.13。在情感条件下，单轮 LOOPTTS 为 4.01±.14，同样高于该基线的 3.85±.12，且两条件均高于原始缺陷音频的 3.21±.15 与 3.01±.16。盲听 A/B 显示听者偏好 LOOPTTS 而非原始音频的比例为 85.67%，而非 CosyVoice2 重合成的比例为 77.00%，而非 EmoVoice 重合成的比例为 72.3%，主观 MOS 与 UTMOS 趋势一致且配有 10 人盲测与 95% 置信区间。代价是重合成改变非目标区域与说话人嵌入，中性参照 SIM 由 0.73 左右降至 0.68 左右，第二轮后进一步下降，且完整 Refiner 的 WER 为 2.90，略高于部分消融变体。

**适用边界与深读导览：** 上述结论仅在英语朗读与情感语音的已标记失败子集上成立，未覆盖全分布 MOS、声调语言、多说话人与流式实时场景，部署定位为离线批量质检而非流式 TTS。深读可查下方方法概述中公式 1 至公式 5 的位置权重与结构对齐含义，以及实验结果中管线恢复表、损失消融表与说话人相似度权衡分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单轮LOOPTTS在中性与情感失败子集MOS达4.17与4.01，超越同预算EmoVoice重合成基线并附95%置信区间与盲测A/B一致数。

- 核心优势：设有Global-only对照、损失三消融、yinit消融与Judge可换验证及3000条客观与best-of-5对照，直接支撑位置指令增量作用。

- 核心优势：基于约42K对比元组、明确WER与UTMOS过滤阈值及位置加权与段内结构对齐公式构建可核查的方法链条。

- 主要短板：主观管线评估限于Stage2标记的200条失败子集，因盲测成本未做全分布人工评估，证据外推受限。

- 主要短板：重音维度标记基线4.32高于Refiner4.28，与正文称四维度均最高的字面表述不一致，应以表格数值为准。

- 主要短板：论文未说明Refiner权重与REFINER-DB是否已开放下载，链接仅验证可访问未确认资源开放，属承诺未发布。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Pooookeman/LoopTTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 156. [口语自我修正下的条件更新诊断与 PACER 强化](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1313-fcf9288223/)

> 英文题目：*[Self\-Corrected Speech Reasoning: Diagnosing and Improving Condition Updating via PACER](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1313-fcf9288223/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1313/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1313.pdf)

👥 **作者与机构**

- Zijie Zeng：机构信息未能从会议 PDF 纯文本可靠映射
- Liwen Shi：机构信息未能从会议 PDF 纯文本可靠映射
- Yunji：机构信息未能从会议 PDF 纯文本可靠映射
- Bowen Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Nanjie Li：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaoyong Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Zeyu Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Xinzheng Sun：机构信息未能从会议 PDF 纯文本可靠映射
- Xuyang Xiong：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyang Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Sheng Zhang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为带有自然自我纠正的中文问句语音 x 及其保留纠正表达的文本对照 q，模型须丢弃被替代的过时条件集合 O，仅依据最终有效条件集合 V 推理并输出与可接受答案集合 A 相符的回答 y。现有语音大模型评测多度量含重复与修正的宽泛非流利输入下的总体退化，少有追踪条件状态如何被改写，也未分离语音感知、文本推理与未采纳纠正条件的责任。本文把该场景形式化为条件更新问题，指出在受控合成数据上错误集中与条件误用相关，而非均匀退化。

**核心思路与方法架构：** 与仅用答案正确性奖励的分组相对策略优化（group relative policy optimization, GRPO）相比，PACER 的实质增量是保留截断代理骨干并叠加结构化条件感知奖励与语音证据对比，同时冻结语音编码器只更新文本侧策略。冻结编码器输出表示 z，旧策略以 z 为条件采样 G 个候选回答，每个回答按条件采纳、逻辑一致、答案正确与格式得分加权得标量奖励并在组内归一化为优势，截断目标连同到冻结参考策略的令牌级 KL（Kullback-Leibler）惩罚、完整分支与随机时域掩码分支间的下一词分布 KL 对比及双分支熵约束共同优化。以会议 50 分钟改为 45 分钟、休息 15 分钟改为 10 分钟、3 场连开为例，参考答案为 155 分钟，奖励要求模型列出修正后值并在推理链中实际使用，而非仅转写或提及后仍沿用过时值。

**关键实验与核心代价：** 在包含 2490 个样本的 SCUR-Test 语音推理上，Qwen2.5-Omni-7B 未训练基线的总体错误率为 27.91%，条件相关错误占全部样本比例为 14.46%，PACER 对应为 16.79% 与 4.70%，原文报告相对降幅分别为 39.8% 与 67.5%，提及但未用从 16.90% 降至 7.96%，采纳率从 83.46% 升至 90.64%，过时条件使用率从 9.74% 降至 0.58%。同表仅答案奖励的分组相对策略优化为 19.12%，结构化奖励版本为 18.27%，说明语音对比在结构化监督下提供互补增益。受控英文平行集上有效条件召回率为 92.20% 而采纳率为 83.85%，与中文 93.63% 与 83.46% 呈现同法定性恢复与采纳落差。正确性由结构化判分加人工核验判定，100 例抽查中答案正确一致率为 98.00%。主要代价是去掉任一奖励分量都会破坏答案与条件状态的平衡，更大掩码或更强对比系数并未持续提升，剩余错误集中在多条件漏用、长链计算与回溯修正。

**适用边界与深读导览：** 结论仅在合成中文单轮语音、受控推理难度与修正难度矩阵及 Qwen2.5-Omni-7B 单基座上成立，未覆盖犹豫、韵律变化、背景噪声、隐式修正与跨轮修订，英文仅为保留推理与修正结构的单模型对照，D4 与 D5 应视为单轮压力测试。PACER 冻结语音编码器并加 KL 约束后无修正对照准确率从 85.19% 升至 87.75%，但未系统验证说话人识别与情感等能力保持。欲深究奖励聚合、掩码实现与难度细分可查下文方法概述和架构、细节详述与实验结果对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以五元组形式化条件更新并给出GRPO截断代理与结构化奖励及语音对比完整公式与权重配置。

- 核心优势：在2490样本SCUR-Test上以7种对照实现总体错误率与条件错误双降并附三项直接奖励消融。

- 核心优势：源头切分训练池与测试集以减少泄露并结合L/D难度矩阵与人工核验控制变量。

- 主要短板：仅合成中文单轮语音与单基座验证，未覆盖真实噪声自发语音且英文仅单模型对照。

- 主要短板：未说明优化器设备与合成采样率等关键复现配置且权重发布情况未明确说明。

- 主要短板：全程为离线推理且未提供RTF延迟与硬件规格的实测工程证据。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ordealm/PACER> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 157. [统一大语音语言模型如何同时完成分段决策与翻译](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1859-9de49e0cd8/)

> 英文题目：*[StreamUni: Achieving Streaming Speech Translation with a Unified Large Speech\-Language Model](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1859-9de49e0cd8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.0/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1859/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1859.pdf)

👥 **作者与机构**

- Shoutao Guo：Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences &#40;ICT/CAS&#41;；University of Chinese Academy of Sciences, Beijing, China
- Xiang Li：Li Auto
- Mengge Liu：Li Auto
- Chen Wei：Li Auto
- Yang Feng：Key Laboratory of Intelligent Information Processing, Institute of Computing Technology, Chinese Academy of Sciences &#40;ICT/CAS&#41;；Key Laboratory of AI Safety, Chinese Academy of Sciences；University of Chinese Academy of Sciences, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 流式语音翻译以连续到达的语音块序列为输入，以目标语言词序列为输出，需在接收过程中同时决定生成时机与历史截断策略。现有同声语音翻译多限于语音活动检测切分的短句，需依赖上游切分模型预设上下文，截断片段约束了策略判断与翻译生成。小规模变换器架构表征不足，而近期大语音语言模型微调专用策略数据会损伤原有生成能力，截断则依赖复杂轨迹构造与滑窗，成本高且难迁移至新基座。根本困难在于语音输入稠密多变且跨语言生成需等待上下文，而超长流持续累积历史会造成信息过载与推理开销。

**核心思路与方法架构：** 与最接近的微调策略基线相比，StreamUni 保留统一大语音语言模型自回归生成主体，增量在于引入语音思维链分阶段输出转写再翻译，并复用中间转写同时完成切分、生成与翻译。沿单条流举例，设上次截断位置为 a_m，当前时刻为 n，模型将 s_{a_m+1:n} 经音频编码器转为语音嵌入，按指令先生成实时转写 x(n)，再与历史转写队列比较决定是否截断。若触发截断则绕过生成策略，直接补全该段完整翻译并清空队列，否则按允许词数 O = C - k - (i-1-b_m) 使译文滞后转写 k 个词，再基于转写与已输出译文续写 O 个词，其中 C 为转写词数，k 为延迟超参，i-1 为已输出位置，b_m 为翻译截断点。为增强低时延多阶段能力，训练从完整三元组均匀采样部分语音并要求预测完整翻译，与非流式数据混合微调。推理按语言采用 320 ms 或 640 ms 分块与 k 取 1 至 9 控制时延，超 30 秒未触发则强制截断。

**关键实验与核心代价：** 主评测覆盖 MuST-C 英译德与英译西文档级流式任务及 CoVoST2 英译中与法译英句子级同声任务，以平均滞后 (AL)、长度自适应平均滞后 (LAAL) 与流式版本 StreamLAAL 为时延，以 SacreBLEU 与 COMET 为质量，原文未提供人工听测或人工翻译评价。自建低时延语音思维链评测显示，流式加非流式联合训练的词错率 (WER) 20.74 低于仅非流式训练的 27.83 与未微调基线的 31.62，SacreBLEU 35.22 高于 33.60 与 33.34。文档级仅截断比较中，英译德模型截断的 COMET 83.42 高于官方标注截断的 82.45，但 SacreBLEU 31.59 低于 32.51，英译西亦呈现 COMET 更高而 SacreBLEU 略低，属质量口径差异而非一致超越。RealSI 英译中全句翻译中，思维链翻译 25.23 高于直接翻译 22.08。代价方面，在 GeForce RTX 3090 上计算感知 StreamLAAL 约 3 秒，非计算感知约 2 秒，未采用推理优化框架，消融表明仅增加流式数据量不提升性能，必须与非流式混合以避免过翻译。

**适用边界与深读导览：** 结论成立于 TED 演讲与朗读类语料、4 个测评方向与约 400 小时训练量及 Phi-4-Multimodal 基座，未覆盖数小时会议、多说话人重叠、强噪声与未见语种，也未报告统计显著性。跨基座验证仅在 MuST-C 英译德句子级给出有限 operating 点，低时延参考由 WhisperX 与 DeepSeek-V3-0324 生成而非人工参考。欲深究截断双规则与生成滞后公式的推导与取舍，可查阅方法概述和架构，欲核对混合数据配比、截断时长统计与计算感知时延的完整对照，可查阅实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：统一语音思维链以同一自回归模型先转写后翻译并复用转写完成截断与生成判断，公式与训练目标自洽可核对。

- 核心优势：流式加非流式联合训练WER20.74与SacreBLEU35.22双列最优且含仅非流式与未微调退化对照的直接消融。

- 核心优势：在GeForce RTX 3090上给出计算感知约3秒与非计算感知约2秒的端到端延迟实测及多基线对照。

- 主要短板：低时延评测转写经WhisperX抽取翻译由DeepSeek生成属伪真值且无统计显著性与人工翻译评价支撑。

- 主要短板：模型截断COMET高于官方但SacreBLEU低0.92与0.87呈度量背离，30秒强制截断等启发式未经人工验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 158. [四维密室逃脱如何检验大模型的时间意识与跨模态主动感知](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2232-235fb95183/)

> 英文题目：*[Evaluating Time Awareness and Cross\-modal Active Perception of Large Models via 4D Escape Room Task](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2232-235fb95183/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)；[声引导导航](/audio-research-portal/papers/?concept=task.audio-navigation) → [视听导航](/audio-research-portal/papers/?concept=task.audio-visual-navigation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2232/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2232.pdf)

👥 **作者与机构**

- Yurui Dong：Fudan University, Shanghai, China
- Ziyue Wang：Dept\. of Comp\. Sci\. & Tech\., Institute for AI, Tsinghua University, Beijing, China
- Dairu Liu：College of Software, Nankai University, Tianjin, China
- Shuyun Lu：University of Science and Technology Beijing, Beijing, China
- Xuechen Liu：Xi’an Jiaotong\-Liverpool University, Suzhou, China
- Fuwen Luo：Dept\. of Comp\. Sci\. & Tech\., Institute for AI, Tsinghua University, Beijing, China
- Peng Li：Institute for AI Industry Research &#40;AIR&#41;, Tsinghua University, Beijing, China
- Yang Liu：Dept\. of Comp\. Sci\. & Tech\., Institute for AI, Tsinghua University, Beijing, China；Institute for AI Industry Research &#40;AIR&#41;, Tsinghua University, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 本文研究全模态（Omni）模型在室内逃脱中的跨模态主动感知与时间感知，输入为第一人称视觉、语言指令与空间化音频，输出为移动、旋转、抓取与触发声音等具身动作。音频包含持续的环境音与需近距离对准才能触发的短语音线索，关键证据可能限时出现并永久消失，要求在统一时空坐标下选择性融合互补或干扰信息。现有评测多集中于 2D 图像或 3D 静态场景与无声视频片段，任务信息不随决策时机改变，智能体可延迟探索而不受惩罚。这种设置无法检验何时、何处获取或抑制哪路模态的主动感知，也无法检验对时变不可逆信息的推理、记忆与行动耦合，这是本文要解决的根本缺口。

**核心思路与方法架构：** 与 3D EscapeCraft 基线相比，本文保留房间布局与道具链生成，仅新增音频时间层与可配置的干扰与时间窗机制。智能体接收图像帧与随距离单调衰减的环境风声梯度，先沿响度上升方向导航至出口附近，再定位录音机并满足距离与朝向阈值后发出触发动作，收听包含开门密码的语音，随后在限定时间内定位墙面短暂出现的密码并输入开锁。环境音响度由公式 \(\ell(d) = v \cdot \rho(d)\) 决定，其中 \(d\) 为智能体到声源距离，\(d_{max}\) 为最大可听距离，\(v\) 为音量，\(\rho\) 为单调非增衰减函数，触发则需满足 \(w_d \phi_{dist} + w_w \phi_{dwell} + w_a \phi_{appr} \ge \tau\) 的距离、停留与接近加权意图分数阈值。全部动作均计入模拟时间成本，前进速度为 2.0 m/s，旋转速度为 60°/s，抓取与触发各固定 0.5 s，评测阶段无模型参数更新，仅做推理交互。

**关键实验与核心代价：** 在 MM-Escape4D 的 66 个场景上，平均逃脱率（Escape Rate，ER）指标下 GPT-4o Omni-Agent 为 72.73%，高于 Qwen3-Omni-Thinking 的 30.30%，难度 3 的 ER 指标下前者为 45.45%，高于开源模型的 0.00%。触发行为上难度 3 的触发成功率（Trigger Success Ratio，TSR）指标下 Gemini-3-Pro-Preview 为 55.11%，高于 GPT-4o Omni-Agent 的 34.85%，但逃脱率反而更低，说明激活声源不等于有效利用。误导条件下误导音频触发率（Misleading Audio Triggered，MAT）与音频误导率（Audio Misguidance Rate，AMR）指标下 GPT-4o Omni-Agent 为 63.64% 与 100.00%，Gemini-3-Pro-Preview 为 40.91% 与 22.22%，时间受限搜索分数（Time-Constrained Search Score，TCSS）指标下前者为 67.95%，高于后者的 47.04%。消融显示空间化环境音在难度 1 上多项负担指标占优并通过配对检验，限时线索一旦错过则 30 个未及时获取样本均未逃脱，而听见线索后汇总 145 次中仅 25 次转化为对应动作，揭示主要代价在决策绑定而非感知缺失，本文未涉及人工主观听感评分，仅使用任务与行为指标。

**适用边界与深读导览：** 上述结论成立前提是单一固定时间窗、确定性动作代价与模拟动作时钟，TCSS 排除推理与音频处理时延，不代表真实时延响应。场景规模为每类 11 个、每场景单轨评测，听觉仅覆盖空间化风声与短触发语音，未包含重叠语音、混响与随机嵌套计时器，也未验证物理机器人噪声与连续控制。因此结果应解读为受控诊断中的失效剖面差异，而非跨全部全模态系统的架构排名，数值干扰仅是通用干扰机制的一种可复现实现。需深究衰减与触发公式、5 项新指标定义与分阶段失效划分可查阅长文方法概述与附录对应章节，路径密度与占有集中度检验细节可对照分析章节复核。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：配置驱动的音频时间层与意图门控触发公式完整，布局随机化防记忆且保证可解，设计自洽可批量生成。

- 核心优势：五项新指标TR/TSR/MAT/AMR/TCSS给出形式化定义并明确暴露与易感分解及模拟时钟口径，诊断清晰。

- 核心优势：保留最弱开源0%失败行与220条轨迹条件漏斗，配对Wilcoxon与置换检验支撑听觉引导结论，统计严谨。

- 主要短板：表格转录错位较多需以正文数值为准，直接影响数值核对与图表可读性。

- 主要短板：每模型每场景仅单轨每难度11条且单一固定时间窗，意图一致性依赖GPT-4o自动评分可能偏向同源系统。

- 主要短板：受控仿真非真实部署，TCSS基于模拟动作时钟并明确排除推理与音频处理时延，无真实部署实测。

🔗 **开源资源**

- 论文所列链接：<https://github.com/THUNLP-MT/EscapeCraft-4D> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 159. [病历约束合成如何支撑牙科语音书记员](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2248-b2b6836759/)

> 英文题目：*[DentalVoice: EMR Grounded Synthetic Dental Speech Dialogues for AI Scribes](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2248-b2b6836759/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2248/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2248.pdf)

👥 **作者与机构**

- Zihan Wang：Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China
- Yi Zhou：Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China
- Xuliang Yu：ISEE College, Zhejiang University, Hangzhou, China
- Hao WU：Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China
- Qianyi Cai：Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China
- Yi Cui：Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China
- Minghao Yang：Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China
- Hui Xiong：Hong Kong University of Science and Technology &#40;Guangzhou&#41;, Guangzhou, China

📌 **核心摘要**

**问题与瓶颈：** 牙科智能书记员需把椅旁中文对话语音转写为结构化电子病历，输入为戴口罩与戴手套操作下的诊室多人语音，输出为覆盖主诉与检查诊断治疗处置的主客观评估计划记录。现实瓶颈在于隐私保护与方言差异使真实椅旁录音难以公开，通用合成文本缺少牙科术语约束，合成语音又缺少口罩遮挡与诊室混响等通道退化，因而语音识别与病历抽取长期缺少可比基准。既有中文在线问诊多无语音、英文书记员基准多无牙科专科、医疗语音语料多无对话与病历 grounded 关联，无法支撑牙科环境语音书记员研究。

**核心思路与方法架构：** 核心直觉是以真实病历与牙科知识图谱双向锚定生成，再以人物画像与声学渲染同时约束临床准确性与听觉真实感。单条样本从一份真实牙科电子病历出发，结合性别与年龄方言及累积病史的人物画像，由医生与患者及可选家属智能体生成多轮文本，再经表现力合成与数字信号处理得到 16 kHz 单声道音频。医生追问沿 8 种主诉与 36 种诊断的映射按期望熵减采样并以温度 0.7 保留临床随机性，患者侧以真实录音优化的提示抑制术语并保留迟疑表达，音频侧叠加口罩滤波与频带限制混响及背景噪声以逼近诊室通道。管线共生成 13,861 段多轮对话与 162,612 轮次及约 274 小时普通话与三种方言语音，平均每位患者 3.4 次就诊记录为纵向建模提供基础。

**关键实验与核心代价：** 在合成 DentalVoice 测试集上，以字符错误率 (Character Error Rate, CER) 衡量，Qwen3-ASR-1.7B 为 3.01%，低于同表同列最强可比基线 Whisper Large-v3 的 10.40%。同设置下以牙科术语字符错误率 (Dental Terminology Character Error Rate, DT-CER) 衡量，Qwen3-ASR-1.7B 为 3.88%，低于 Whisper Large-v3 的 13.93%，陕西话在三个系统中均为最高。在约 1.7 小时严格不相交椅旁录音上，合成主导微调后普通话 CER 从 4.0 变为 2.5，四川话 CER 从 18.6 变为 13.5。七人专家盲评显示检索增强组临床复合分 4.34 高于基线 3.86，而仅人物设定组降至 3.54，病历抽取瓶颈仍在治疗概念归一化与处置区分。工程代价是须生成上述大规模对话语音并做声学渲染，且合成主导微调仍需以 854 分钟合成语音搭配 64 分钟真实语音做声学对齐。

**适用边界与深读导览：** 结论仅适用于常规门诊牙体与种植维护及阻生齿等流程，不覆盖颌面外科等医院级复杂工作流，且有意省略闲聊与价格谈判，合成到真实的声学差距与方言覆盖不均仍需独立诊室录音复核。深读可对照正文第 3 节查阅采样与滤波机制，对照第 5 节与第 6 节及附录核对消融与语音识别及抽取分解。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以真实病历与知识图谱双向锚定及期望熵减τ=0.7采样约束问诊路径，并以1024阶FIR与混响参数显式建模口罩诊室通道，机制可验证且参数完整。

- 核心优势：同一合成集逐格核对Qwen3-ASR-1.7B总体3.01%与术语3.88%低于Whisper的10.40%与13.93%，并以四条件盲评分离检索增益与人物风格退化且八个模型族复现排序。

- 主要短板：真实声学验证仅约1.7小时且四川话仅一段录音，陕西话与四川话误差明显更高提示人群公平性风险，合成到真实差距仍需独立诊室录音复核。

- 主要短板：本文无人工语音自然度听测而临床量表不能代替听感评估，且治疗概念匹配仅0.47至0.66、处置字段持续最低，术语抽取依赖大模型自动标注仅人工抽查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 160. [文本直驱表情的零延迟具身对话](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-267-6590e8ca24/)

> 英文题目：*[EmbodiChat: Towards Zero\-Latency Text\-driven Talking Face Generation for Embodied Dialogue](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-267-6590e8ca24/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.7/10 | 技术严谨 7.3/10 | 实验充分 6.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 8.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.267/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.267.pdf)

👥 **作者与机构**

- Tiecheng Zhang：Zhejiang University
- Huan Yu：Zhejiang University
- Zhu Runjie：Zhejiang University
- Zequan Xu：Zhejiang Sci\-Tech University
- Wei Wang：Zhejiang Sci\-Tech University
- Kaixiang Huang：Zhejiang University
- Jin Wang：Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 具身对话需把大语言模型文本映射为同步语音与面部动作，输入为文本与参考音频，输出为流式波形与 51 维 ARKit 混合形状序列，进而编译为机器人电机指令。主流音频驱动级联先合成完整音频再提取音频编码器语义特征驱动动画，串行等待带来秒级延迟，且拼接伪影与音色噪声会逐级污染唇动，运动映射又绑定特定硬件。文本驱动虽去掉音频等待，却丢失精确视听同步，常靠复杂跨模态适配器或稀缺对齐数据补救，仍难及音频驱动精度。根因在于长期假设严格跨模态对齐与模块化解耦互斥，加之条件信号选在两端，纯文本缺韵律时长，最终音频又混入音色与失真，中间蕴含发音运动计划的声学表征被忽略。

**核心思路与方法架构：** 与最接近的音频驱动基线相比，本文改动是保留两阶段文本到语音的声学建模，仅把驱动信号从音频语义特征替换为冻结文本到语音声学表征，并以潜流式解码实现音画并行，保留声码器与时序生成器双路同步。单条样本追踪为文本与参考音频进入 GPT-SoVITS，参考音频经预训练音频编码器与矢量量化变分自编码器量化查表得到连续声学表示，文本经自回归声学 Transformer 以 20 个离散词元为一块增量产生共享时钟。同一块表征一路送神经声码器，结合历史与前视只保留本块波形，一路送因果长短期记忆网络说话脸生成器，输出 51 维 ARKit 系数，偶数帧用重建损失保证位置精度，奇数帧用平滑损失抑制抖动。通用面部动作编译器把 51 维系数按肌肉群线性融合成低维解耦码，经实测运动矩阵与近端策略优化校准的适配器线性叠加得到偏移并叠加到中性位形，分别驱动 21 自由度线驱机器人 A 与 16 自由度杆驱机器人 B，全程冻结文本到语音主干，只训练时序网络与轻量适配器。

**关键实验与核心代价：** 仿真基准用 Gemini 生成的 20 句日常对话文本与 BEAT 数据集音色，在单块 NVIDIA RTX 4060 Ti GPU 上以 20 词元块解码，TensorRT 版到达首音频时间（Time-to-First-Audio，TTFA）为 0.148 ± 0.004 s，低于同期文本驱动 TokTalk 的 0.400 s 与流式音频驱动 StreamingTalker 的 0.796 ± 0.021 s，实时率（Real-Time Factor，RTF ↓）为 0.173，低于 1.0 实时线，面部吞吐达 13000 fps。消融在同一时序网络下对比，GPT-SoVITS 上音频驱动口型同步误差距离（Lip Sync Error Distance，LSE-D ↓）为 13.177、置信度（Lip Sync Error Confidence，LSE-C ↑）为 1.442，本文文本驱动为 13.204 与 1.261，数值接近而流式 TTFA 降至 0.378 ± 0.021 s，约为 3 倍加速且 RTF 保持在 1.0 以下。破坏声码器后音频驱动恶化至 LSE-D 15.543 与 LSE-C 0.394，文本驱动为 14.942 与 0.495，显示后者不依赖最终波形质量。真机静态评测中 32 名受试 5 分制打分视频唇同步 4.70 与自然度 4.84，机器人 A 为 4.20 与 4.28，机器人 B 为 4.06 与 4.42，Qwen3.5 Omni Plus 自动打分趋势一致，框架延迟 0.158 ± 0.005 s 远小于云端大语言模型约 0.6 s 网络耗时。

**适用边界与深读导览：** 结论成立前提是两阶段文本到语音声学空间可复用、训练限于 BEAT 英语语音与 50 fps 运动、推理块为 20 词元，以及线驱与杆驱两种构型经校准，未覆盖单阶段声码器、自由度不足导致的动作截断、 hobby 舵机噪声与长时社交接受度。附录 A.6 与 A.7 给出长短期记忆网络误差界与增量推理等价性证明，A.8 对比三种范式与潜流式解码，A.9 交代数据处理与流式集成，B.2 给出肌肉融合与适配器校准，C 讨论数据隐私与恐怖谷缓解，可据此深读核对。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TensorRT版在单块RTX 4060 Ti上实测TTFA 0.148秒、RTF 0.173与13000 fps面部吞吐，三列均为最优。

- 核心优势：同一时序网络下GPT-SoVITS与IndexTTS双体系音频驱动与文本驱动LSE接近，声码器损坏后文本驱动退化更小。

- 核心优势：冻结TTS声学表征以20词元共享时钟并行驱动声码器与因果LSTM，附录证明增量与全序列算法等价。

- 主要短板：仿真基准仅20句Gemini文本且基线未说明同卡复测，32人5分制仅报告均值无置信区间与显著性检验。

- 主要短板：原文表1中Hu与Li行列数与表头不对应存在字面算术出入且原文未解释，横向对比需谨慎对待。

- 主要短板：训练限于BEAT英语而跨语结论依赖外部多语TTS的LSE，且理论界常数随序列长度累积致长句稳定性依赖经验。

🔗 **开源资源**

- 论文所列链接：<https://github.com/JiangMingZi/Embodi_Chat> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 161. [复用识别编码器状态做查询条件主题定位](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2701-3ff78d3977/)

> 英文题目：*[Reusing Latent Speech Representations for Query\-Conditioned Topic Localization in Transcripts](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2701-3ff78d3977/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.1/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2701/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2701.pdf)

👥 **作者与机构**

- Steffen Freisinger：Technische Hochschule Nürnberg Georg Simon Ohm
- Philipp Seeberger：Technische Hochschule Nürnberg Georg Simon Ohm
- Thomas Ranzenberger：Technische Hochschule Nürnberg Georg Simon Ohm
- Tobias Bocklet：Technische Hochschule Nürnberg Georg Simon Ohm
- Korbinian Riedhammer：Technische Hochschule Nürnberg Georg Simon Ohm

📌 **核心摘要**

**问题与瓶颈：** 任务以口语转写文本为上下文，输入为切分为 L 个句子的转写与题名式文本查询，输出为最切题的单段连续句子区间，属查询条件下的音频时间定位而非无查询的主题切分。长转写直接送入下游检索、问答与摘要代价高，注意力随长度平方增长，长上下文模型易丢失文档中部信息。固定尺寸窗口切分无视主题结构，与查询无关的主题切分又可能与用户信息需求错位。已有定位工作多依赖文本与视觉，丢弃了停顿、韵律、说话人切换、背景音乐与场景转换等声学边界线索，而口语文档本就经过自动语音识别转写，其内部状态未被利用。

**核心思路与方法架构：** 与纯文本 VSLNet 和指针式定位器相比，实质增量仅在输入表示，把冻结 ASR 编码器帧按句对齐池化为句向量并与文本句嵌入融合，定位器结构与损失保持不变。离线阶段对录音做语音活动检测并切分为不超过 30 s 的块以供 ASR 转写，用 Punkt 分句并保留编码器状态，文本侧用多语言 MiniLM 提取句嵌入，音频侧取 Whisper 第 32 层状态并以扩展 1.28 s 的 Meanext 池化纳入边界声学上下文，经投影至 128 维后做门控融合，再经 QANet 风格卷积加多头自注意力编码为可复用的上下文矩阵。在线阶段对查询做词级别编码并经同一风格编码器表示，再由上下文查询注意力或起止指针预测句子位置起止分布，仅投影、融合、编码与定位层参与训练，ASR 与文本嵌入保持冻结，录音离线索引一次、在线多次查询复用同一上下文。

**关键实验与核心代价：** 在 EURONEWS 上 VSLNet 的精确匹配（Exact Match， EM， 越高越好 ↑）从 45.26 变为 69.11，R@1 在交并比（Intersection over Union， IoU）≥ 0.5 时从 72.92 变为 79.66，在 YTSEG 上 EM 从 13.88 变为 20.56，R@1 从 44.69 变为 48.63，QMSum-Pointer 在 EURONEWS 上 EM 从 35.34 变为 61.97，呈现同向提升，且严格边界下相对增益更大而宽松阈值下收窄。论文无人工主观平均意见分（Mean Opinion Score， MOS）听测，也无 UTMOS、DNSMOS、NISQA 等神经代理指标，仅以 EM 与 R@1 及探针的受试者工作特征曲线下面积（Area Under Curve， AUC）和 F1 为据，另有单作者主观收听的定性线索评估。主导收益来自深层 ASR 状态与边界上下文，代价是离线计算量从 126M 上升至 220M，而查询时计算量与存储上下文尺寸不变，VSLNet 在线为 37.2M，QMSum-Pointer 在线为 21.2M。

**适用边界与深读导览：** 结论成立前提是文档已知、单文档内单连续区间、题名式规范查询且多为结构化或半结构化语音，对自发多说话人会议、噪声用户查询、多区间证据与视觉缺失场景未覆盖，AMI 与 VIDEOAULA 规模亦较小。欲深究池化与融合公式、层选择、文本编码器强度、跨数据集与检索基线对比及边界探针与声学线索解释，可查阅下方方法、实验与细节章节对应表格与说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在EURONEWS上VSLNet的EM从45.26提升至69.11且两数据集两定位器同向提升，严格边界下相对增益更大。

- 核心优势：覆盖ASR主干、池化、融合、编码层与文本编码器的直接消融，并在四数据集上含AMI负结果的跨域与检索对照。

- 核心优势：离线一次编码为可复用上下文矩阵使融合与纯文本在线计算与存储相同，并拆分220M离线与37.2M/21.2M在线代价。

- 主要短板：统计显著性与置信区间均未报告，定性线索评估由单作者主观打分且明确不能证明模型实际使用所列线索。

- 主要短板：深层ASR状态已混入词法语义，EURONEWS音频单模态EM达58.28超过纯文本，增益可能非纯声学效应存在立论混杂。

- 主要短板：查询扰动下融合EM下降11.23大于纯文本7.36且AMI上QMSum-Pointer的R@1从10.39降至9.83，鲁棒与自发会议泛化受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 162. [编码探针如何重构语言模型表示并比较特征贡献](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-654-98ca4853cc/)

> 英文题目：*[Beyond Decodability: Reconstructing Language Model Representations with an Encoding Probe](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-654-98ca4853cc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.3/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 3.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.654/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.654.pdf)

👥 **作者与机构**

- Gaofei Shen：Tilburg University
- Martijn Bentum：Radboud University
- Tomas Ostar Lentz：Tilburg University
- Afra Alishahi：Tilburg University
- Grzegorz Chrupała：Tilburg University

📌 **核心摘要**

**问题与瓶颈：** 论文研究文本与语音 Transformer 内部表示的可解释探测，输入为 LibriSpeech 朗读语音帧或英文文本子词，输出为各层隐藏表示中可归因于声学、音素、说话人、句法与词库等可解释特征的方差份额。主流解码探针学习从表示 X 到属性 Y 的映射，只能回答信息是否可解码，无法比较不同特征对表示的相对贡献。作者指出说话人标识与音素标签解码分数并不处在同一贡献尺度上，数值高低不能直接比较相对重要性。另一困难是特征相关，词身份与语法类别高度相关时，高解码准确率可能只是词身份编码的副产品，而非语法类别本身的独立贡献。

**核心思路与方法架构：** 与最接近的解码基线相比，实质增量是将方向反转为从可解释特征 Y 重构表示 X 的编码探针，仅训练岭回归探针，其余目标模型均冻结。沿单条语音样本看，一帧 25 ms 窗对应的 wav2vec2 768 维隐藏向量作为回归目标，同步抽取同一时间戳的 25 维 eGeMAPS 声学描述子、音素后验概率向量、说话人独热向量，以及经强制对齐关联的句法特征与 100 维 fastText 词向量，共同组成 Full 输入并以岭回归拟合该帧向量。正则强度在 10 的负 3 次方至 10 的 5 次方网格内交叉验证优选，每次消融均重新搜参拟合，比较 Full 与去除某特征块后的未解释方差增量，增量越大表示该特征在控制其他特征后仍解释更多表示方差。文本分支对 BERT 子词直接执行同流程，实验为离线回归分析，原文未说明流式或因果约束。

**关键实验与核心代价：** 在 LibriSpeech train-clean-100 子集的留出测试上，以准确率 Accuracy 为指标用线性探针从 wav2vec2-base 各层解码说话人标识，第 12 层为 95.3，高于次优第 10 层的 80.6。以 Macro-F1 计则为 94.9，高于第 10 层的 78.0，确认顶层说话人可解码性最强。编码探针显示，在基础版与 ASR 微调版 wav2vec2 各层中，去除声学或音素后的未解释方差始终高于去除说话人后的结果，说明声学与音素贡献大于说话人，而 ASR 微调缩小了说话人消融缺口。在说话人标识微调模型顶层，Full 探针未解释方差降至很低，而去除说话人后接近 1，去除声学或音素则几乎无上升，表明顶层几乎只编码说话人。句法实验支持词库与句法独立贡献且词库份额更大，BERT 中的消融效应大于语音模型。关键代价是维度混杂，将 100 维词库压缩至 25 维主成分后平均仅保留约 57% 的完整贡献，10 维时约保留 29%，因此跨特征绝对排序需谨慎，同特征跨模型比较更稳健。

**适用边界与深读导览：** 结论成立依赖于朗读式英文有声书、帧级线性回归与所选手特征集合，线性岭回归可能遗漏非线性关系，长程结构在单帧设置中可能被低估，自发或噪声语音及对齐质量变化下的表现未经验证。附录以置换对照验证消融缺口并非输入维度变化所致，并以扩展模型验证趋势，细节可查下方方法概述和架构、实验结果与局限对应段落，深究公式与消融曲线可对照原文第 3 至 5 节及附录 A.5 至 A.7。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将解码方向反转为从可解释特征重构表示的编码探针，以同一UV目标下Full与消融缺口实现可比贡献度量。

- 核心优势：设置Full去除各特征块直接消融并重搜正则，辅以置换对照与PCA维度对照验证缺口来源。

- 核心优势：在wav2vec2、HuBERT、WavLM与BERT等多模型上保持采样划分搜参一致的跨模态跨目标验证设计。

- 主要短板：100维词库压缩至25维主成分后平均仅保留约57%完整贡献，10维时约29%，跨特征绝对排序混杂维度效应。

- 主要短板：编码侧仅报告UV曲线方向未给出逐层数值与统计检验，置换对照仅单随机种子运行且采样波动CI宽度小于0.002。

- 主要短板：结论限于朗读式英文有声书帧级线性重构，自发或噪声语音及对齐质量变化下的表现未经验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 163. [用户生成文本的音素转换：基准、分类与组合式建模](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1020-797cdf31f6/)

> 英文题目：*[Phonemizing User\-Generated Text: A Benchmark, Taxonomy, and Compositional Approach](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1020-797cdf31f6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.4/10 | 技术严谨 8.1/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1020/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1020.pdf)

👥 **作者与机构**

- MinJu Jeon：NAVER Cloud；Hanyang University
- Younghan Park：Carnegie Mellon University
- Han Sung Park：Georgia Institute of Technology
- Jong\-Hwan Kim：NAVER Cloud
- Dong\-Jin Kim：Hanyang University
- Hoyeon Lee：NAVER Cloud

📌 **核心摘要**

**问题与瓶颈：** 字素到音素转换（grapheme-to-phoneme，G2P）把书写形式映射为国际音标（International Phonetic Alphabet，IPA）音素序列，是语音合成（text-to-speech，TTS）前端决定可懂度的环节。用户生成文本（user-generated text，UGT）混杂大量非典型写法，如 ppl、luv 与 imo，其发音须依据典型形式 people、love 与 in my opinion 推断，而非按字面逐字母读出。现有在典型词典上训练的 G2P 模型会把此类输入读成字母名串，造成系统性偏差。朴素的先规范化再转音素流水线会过度改写无需改写的典型词而传播误差，端到端训练又把典型形式推断与音素化压缩为单一映射，缺乏对中间典型形式的监督。

**核心思路与方法架构：** 与最接近的词级微调基线相比，增量在于把典型形式证据显式注入同一自回归模型，而非增加外部改写器或更换主干。沿示例句 Ppl gonna luv this imo 看，输入先用语言标签与竖线标记目标跨度，构成包含整句上下文的单目标编码，每个目标独立前向以避免跨词误差累积。检索部件在训练集构成的键值库中对目标表层做精确匹配，命中时在输入前附加典型形式提示，缺失时附加可学习的缺失标记，提示模型转而依赖上下文推断。解码对非典型目标先输出典型形式再输出音素序列，对典型词则直接输出音素序列，全序列以交叉熵联合训练而不设辅助损失。默认主干为 300M 参数的 ByT5-small，对照主干为表 3 标注 494M 参数、附录 D 称 500M 参数的 Qwen2.5-0.5B，两者均不新增分词器特殊处理，字节级输入可处理多文字体系。

**关键实验与核心代价：** 在 UGTPHON 测试集上，以音素错误率（Phoneme Error Rate，PER）衡量，匹配的 ByT5 微调基线非典型 PERnc 在英语为 29.8%，所提方法为 22.5%，越南语对应为 43.2% 与 26.7%，韩语为 47.5% 与 32.0%，三语均低于匹配基线。Qwen2.5-0.5B 配对比较同样低于基线，英语 14.8% 变为 14.3%，越南语 23.1% 变为 20.0%，韩语 77.3% 变为 32.4%。基线本身存在显著的典型到非典型差距，表 3 报告的最大差距在越南语词典训练 ByT5 处达 66.8 个百分点。消融显示句级输入加词级输出有助于韩语，而仅加分阶段解码无检索时英语与韩语非典型错误率回升，检索与分阶段联合在英语与越南语取得最低值。下游以 eSpeak NG 合成加 Whisper large-v3 转写的词错误率（Word Error Rate，WER）验证趋势一致，英语 ByT5 变体为 0.359，低于词级 ByT5 的 0.368 与 GPT-4o 少样本的 0.382，未提供主观平均意见分（Mean Opinion Score，MOS）听测。

**适用边界与深读导览：** 结论成立依赖测试集覆盖的英语、越南语与韩语三类文字体系及训练集检索库的命中条件，对表意、阿布贾德与元音附标文字等未覆盖体系与持续涌现的新缩写泛化能力未经验证。毒性内容继承自社交媒体源语料，检索库需定期刷新，部署成本与实时延迟未实测。欲复核分类定义与数据构建可查附录 A 的操作定义、标注一致性与 OOV 统计，欲复核检索库与提示模板可查附录 C 至附录 E，消融、多种子稳定性与配对自助检验可查表 4 与表 11 至表 12，下游代理验证细节与区间可查附录 F。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：UGTPHON覆盖英越韩三语共18373句并保存整句上下文与四元组，音素标注κ达0.86/0.87/0.75，标注治理扎实。

- 核心优势：三语配对比较中显式典型形式建模一致低于匹配基线，韩语Qwen从77.3%降至32.4%且自助区间不含零，提升可核对。

- 核心优势：检索库限定训练集种子并过滤恒等与典型词冲突且测试集从不参与生成，训练集库已接近金标准上界，防泄漏严密。

- 主要短板：仅在英越做eSpeak加Whisper客观代理验证而无主观MOS真人盲测，且英语N=100时绝对差小于约0.02不可靠，感知主张缺乏支撑。

- 主要短板：检索库随新变体漂移需定期刷新且部署成本与实时延迟未实测，无RTF前瞻与硬件规格的端到端实测支撑。

- 主要短板：表3标注Qwen为494M参数而附录D称500M参数，存在表文参数口径矛盾影响可核对性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 164. [文本为锚的非对称多模态意图识别](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2095-b3b38f8d41/)

> 英文题目：*[Asymmetric Multimodal Learning with Residual Decomposition for Multimodal Intent Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2095-b3b38f8d41/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot)；[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.1/10 | 技术严谨 7.8/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 3.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2095/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2095.pdf)

👥 **作者与机构**

- Yuxuan Zhai：Shanghai Institute of Technology
- Zongwei Li：Shanghai Institute of Technology
- Longfei Liu：State Key Laboratory for Novel Software Technology, Nanjing University

📌 **核心摘要**

**问题与瓶颈：** 多模态意图识别需联合转写文本 xT 、语音音频 xA 与视频片段 xV ，为单条话语预测 K 个类别中的意图标签 y 。现有主流路线把三模态视为对等贡献者，学习一个平衡融合表示。作者指出两处失效因果，其一是文本已承载绝大部分可预测信号，非言语分支的额外建模易引入噪声而非信息，其二是，对称融合把与文本重复的回声线索与真正补充文本的互补线索混入同一信号，事后无法分离。即使引入每模态可靠性权重，也只调节发声响度，未回答各模态在决策中应扮演何种角色。

**核心思路与方法架构：** 与最接近的对称融合基线相比，实质增量是把文本固定为主预测通道，非言语信号只允许以残差校正进入，并对校正做与文本正交的几何分解，保留文本分支，新增可控校正分支。单条样本沿如下链路流动，转写经 BERT-large-uncased 得到文本表示 rT ，音频经 WavLM-base 帧特征时域均值池化得到 rA ，视频经 Swin-Transformer 感兴趣区域特征得到 rV ，三者投影至共同 512 维空间后拼接并经两层感知机得到融合特征 rF ，再经校正头得到校正对数几率（logit）向量 c 。第一阶段仅用文本训练分类头得到文本对数几率 t 与证据向量 e ，以跨熵加 Dirichlet 交叉熵与 KL 正则构造几何，第二阶段冻结文本通道，对固定的 t 做唯一分解 c = α t + γ ，其中标量 α = ⟨c, t⟩ / ⟨t, t⟩ 为文本对齐分量，残差 γ 与 t 正交，最终对数几率 final(x) = β(x) t + (1-β(x)) c ，整理为 [β + (1-β)α] t + (1-β) γ ，预测取最大分量下标，推理为单次前向离线计算。

**关键实验与核心代价：** 在 MIntRec2.0 的 30 类意图与 IEMOCAP-DA 的 12 类对话行为上，以准确率 ACC 、宏 F1 与加权 F1 等六项指标对比最强可比基线 LGSRR ，AML 在 MIntRec2.0 上 ACC 为 62.74 高于 LGSRR 的 60.46 ，宏 F1 为 58.26 高于 55.35 ，加权 F1 为 62.06 高于 59.72 ，在 IEMOCAP-DA 上 ACC 为 75.32 高于 74.95 ，宏 F1 为 73.41 高于 72.99 ，同一表内其余基线均低于 AML 。听感评测不适用，本文为分类任务，无人工 MOS 与神经代理指标对比。关键消融显示方向比幅度更重要，破坏残差方向导致大幅下降，限制幅度仅引起中度下降，禁用校正即精确回到纯文本基线。代价方面原文未披露推理时延或吞吐实测，仅报告单块 NVIDIA RTX 5090 GPU 上训练 20 轮、批量 64 、五次运行取均值，未给出学习率与正则权重选择之外的完整成本分解。

**适用边界与深读导览：** 结论成立前提是文本占优的精选基准，作者明确承认在非文本占优任务上应如何重设非对称结构仍是开放问题，且真实对话中语用线索更含噪，模型未建模细粒度上下文依赖。在 MIntRec2.0-OOD 与 CMU-MOSI / CMU-MOSEI 情感基准上的外推仅支持文本占优多模态任务，不支持跨主导模态泛化断言。欲深究正交分解唯一性与取最大不变证明可查下方方法概述与附录推导，欲核对消融与分置信度增益可查实验结果表格与分层分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：文本冻结主通道加正交残差c=αt+γ唯一分解并给出附录证明，推理仅两次内积即可分离回声与互补信号。

- 核心优势：在MIntRec2.0与IEMOCAP-DA两基准六指标全面超越7种对称融合基线，方向消融降幅约三倍于幅度并有OOD与情感外推支撑。

- 核心优势：禁用校正逐话语精确回到纯文本且α置换统计惰性而γ置换大幅掉点，形成因果定位的闭环验证。

- 主要短板：结论限于文本占优精选基准，非文本占优任务如何重设非对称结构仍是开放问题且IEMOCAP-DA宏召回跳变未解释。

- 主要短板：原文未披露推理时延吞吐RTF与前瞻延迟等实测，仅报告单卡训练轮数批量与五次均值，部署价值缺乏实测支撑。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 165. [跨块翻转的双向 Mamba 如何兼顾多档延迟与训练效率](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-330-1cae41378e/)

> 英文题目：*[TC\-BiMamba: Efficient Dynamic\-Chunk Bidirectional Mamba for Unified Streaming and Offline ASR](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-330-1cae41378e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.330/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.330.pdf)

👥 **作者与机构**

- Jing Peng：X\-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China
- Qingshun She：AISpeech Ltd, Suzhou, China
- Yangui Fang：School of Electronic Information and Communications, Huazhong University of Science and Technology, Wuhan, China
- Yu Xi：X\-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China
- Shuai Wang：School of Computer Science, Nanjing University, Suzhou, China
- Kai Yu：X\-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 统一流式与离线语音识别要求同一模型同时支持全上下文高精度转写与低延迟增量输出，输入为 80 维滤波器组特征，输出为中文字符或英文子词序列。基于 Transformer 或 Conformer 的主流路线依赖 \(T \times T\) 自注意力交互与左上下文缓存，在长语音流式推理中出现注意力掩码、历史缓存与显存随保留历史增长的矛盾。无注意力的延迟受控双向 Mamba 将后向分支限制在固定块内，只能绑定单一延迟，若直接扩展为动态块训练，需把 \(B \times T \times D\) 的序列物理切分为 \((B N_c) \times C \times D\) 的短块，使后向分支处理序列数扩大 \(N_c\) 倍，训练吞吐与显存效率下降。

**核心思路与方法架构：** 与最接近的 LC-BiMamba 相比，TC-BiMamba 的实质增量是将块内局部未来建模改写为序列级块感知排序训练，保留前向 Mamba 按原始时序扫描，取消按块切分与状态重置。编码器输入为经 2 层卷积 4 倍下采样后的序列 \(X\)，维度为 256 或 320，论文明确在 10 ms 帧移与 4 倍下采样下每个块单元对应约 40 ms。训练时每批采样一个块大小 \(C\)，对补齐序列逐块反转得到 \(\tilde{X}\)，后向 Mamba 在完整长度上连续传播状态后再逆置换恢复时序，经可学习门控按通道融合双向输出并接卷积增强局部声学建模。混合解码器以 Mamba 建模左到右与右到左标签依赖并保留交叉注意力对齐编码器输出，推理时先由 CTC 前缀束搜索生成 N-best 再加权重打分重排，块大小 \(C\) 在推理时直接控制右向窗与延迟，\(C = T\) 即退化为离线全上下文扫描。

**关键实验与核心代价：** 在 AISHELL-1 上，TC-BiMamba（S）离线重打分 CER（字符错误率，越低越好 ↓）从 U2++ 的 5.31% 降为 5.25%，Chunk16 设置下从 5.75% 降为 5.70%，对应 CTC 路径分别从 6.12% 降为 5.92% 与从 6.78% 降为 6.60%。在 LibriSpeech test-clean 上，TC-BiMamba（L）离线重打分 WER（词错误率，越低越好 ↓）为 2.97%，低于 U2++（47.05 M）的 3.32% 与同参数块切分对照 TC-BiMamba（L）-CS 的 3.07%，TC-BiMamba（L）参数量为 70.76 M，大于该 U2++ 基线但少于外部报告 LC-BiMamba 的 118.70 M。本文未涉及人工主观听测，均为错误率与显存指标。关键消融显示去除后向分支的 UniMamba 明显退化，去除卷积或改用拼接融合均未带来提升。代价方面，Trans-Chunk 相对块切分实现 1.3 倍训练加速与约 50% GPU 显存下降，长语音上 CTC 路径显存在 10 s 到 160 s 保持在 0.41 GB 至 0.66 GB 区间，而重打分路径在超长输入上仍增长。

**适用边界与深读导览：** 结论成立前提是普通话与英语朗读语音及 60 s 拼接长语音评测，块大小与 40 ms 延迟换算依赖 4 倍下采样与 10 ms 帧移，多语言与生产规模验证仍是未来工作，重打分路径不适合整段超长录音，更适合端点切分后使用。本文未提供音频试听页。欲深究块内翻转置换与门控融合公式、动态块采样分布及长语音显存与 60 s 拼接 WER 细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Trans-Chunk以块内翻转在完整序列上连续传播状态，保持B×T×D形状避免批量膨胀的序列级训练形式。

- 核心优势：在AISHELL-1/2与LibriSpeech三公开集上对比同规模U2++并含UniMamba去卷积拼接等多组直接消融与同参数块切分对照。

- 核心优势：长语音CTC路径10s至160s显存稳定在0.41GB至0.66GB，10240s仍可行而U2++两路径均OOM。

- 主要短板：宣称统一流式低延迟却未报告RTF与端到端延迟吞吐实测，仅有块大小到毫秒的理论换算与显存数值。

- 主要短板：第5.4节U2++在40s内更高效的表述与表3中10s至40s绝对值更小的数值存在字面出入且长表存在排版错位。

- 主要短板：与LC-BiMamba仅为无代码权重的外部报告比较且60s拼接Clean-60s Chunk16以8.52%差于U2++的7.63%。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 166. [拉格与塔拉约束下语言模型的南亚音乐理解与生成评测](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-626-132a47aad0/)

> 英文题目：*[Exploring LLMs for South Asian Music Understanding and Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-626-132a47aad0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.2/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.626/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.626.pdf)

👥 **作者与机构**

- Faria Binte Kader：University of Central Florida
- Mohtasim Hadi Rafi：Auburn University
- Shah Wasif Sazzad：University of Central Florida
- Santu Karmaker：University of Central Florida

📌 **核心摘要**

**问题与瓶颈：** 现有 LLM 音乐工作默认西方调性体系，以和声进行与调性功能为结构中心，对南亚体系的模态框架、循环节律与装饰性旋律运动缺乏覆盖。南亚古典音乐以拉格 (raga) 规定可用音高、特征乐句与情感属性，以塔拉 (tala) 组织循环节拍，再以加马卡 (gamaka) 塑造连续音高游移，三者形成区别于和声写作的长程约束。孟加拉传统中的 Rabindra Sangeet 与 Nazrul Sangeet 进一步把歌词韵律、raga-tala 规则与风格化装饰绑定，使推理必须同时满足音法与文化惯例。符号层面 ABC 记谱以纯文本记录音高、时值、拍号与调号，序列短于 MIDI 与 MusicXML，但无法精确表达 meend 滑音与微分音变化，构成与模型能力无关的表示上限。

**核心思路与方法架构：** 与沿用西方和声提示直接生成的做法不同，本文不训练新模型而是冻结通用 LLM 参数，仅以南亚理论重构评测任务与提示约束来诊断能力边界。沿单条样本追踪，输入为一首 Rabindra 或 Nazrul 完整歌词叠加 Level 3 列表式约束，明确要求印度古典风格、指定 Rabindra 或 Nazrul 归属、Scale C 与原曲拍号并只输出记谱。模型输出的 ABC 文本经 music21 解析为 MIDI，再经 FluidSynth 合成为 WAV 音频供人工试听与自动计算，解析失败记为句法错误。支撑资源为 504 道孟加拉语选择题与 100 首 Swaralipi 手抄谱转写的 ABC 参考谱，转写统一把主音 Sa 映射为 C，全部生成也被约束在 Scale C 以保证可比。

**关键实验与核心代价：** 理解评测在孟加拉语提示下比较 33 个模型，Gemini 2.5 Pro 在理论理解、常识知识与续写三项上分别达到 90.8%、89.4% 与 85.2%，高于多数开源模型在理论理解上的 23% 至 40% 区间。关键消融显示 Qwen2.5 家族 32B、14B 与 7B 在理论理解上分别为 36.2%、36.8% 与 35.6%，几乎相同，说明单纯扩大规模不能突破文化知识天花板，付出的参数与计算增量未转化为收益。生成人工评测共 180 个样本，每模型 20 个 Level 3 样本经 3 名受过音乐理论训练的标注者盲听打分，Gemini 2.5 Pro 在南亚古典体裁归属上为 0.95，高于次强的 GPT-4o 的 0.75，但在 Rabindra 或 Nazrul 风格准确率上仅为 0.40，与 GPT-4o 和 Qwen2.5-7B-Instruct 的 0.40 并列最高，而 Qwen2.5-14B-Instruct 在该列仅为 0.00。自动指标中平均音阶依从在 0.901 至 0.923 附近保持高位，却与上述风格失效并存，仅 KL 散度 (KL Divergence) 与人工风格准确率呈显著负相关，r 为 -0.73 且 p 小于 0.05。本工作为免训练冻结推理诊断，不更新任何 LLM 权重，实际工程代价为多轮提示推理加 music21 解析与 FluidSynth 合成试听，而把提示从 Level 2 加码至 Level 5 并未带来持续增益，弱模型反而出现句法解析率下降与通用重复生成。

**适用边界与深读导览：** 结论仅在 ABC 表达上限内成立，仅覆盖两种孟加拉声乐传统与作为孟加拉实践的 Hindustani 理论，不可直接推广为整个南亚音乐能力，真实表演中的装饰差距可能大于报告值。Swaralipi 本身仅以连字符与连音记号暗示装饰，ABC 再以装饰音与延音线近似，连续滑音与微分音仍不可表达，风格得分只反映该上限内的忠实度。需深究转写映射、五级提示全文、KL 散度与熵等自动指标实现以及人工标注量规，可查阅下文方法概述与细节详述中对应的基准构建、提示设计与评测协议说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以504道三子任务与100首官方Swaralipi手抄谱转写ABC参考谱构建首个南亚系统诊断，专家审校与跨流派结构错配干扰项设计扎实。

- 核心优势：以33模型统一解码对比与9模型180样本盲听结合KL与风格显著相关论证结构有效与风格忠实分离，证据链完整。

- 主要短板：封存矩阵与正文对L2与L3提示均值列归属错位，重复率等三项对调须以矩阵为准，存在表文口径矛盾。

- 主要短板：数据污染仅以转写未公开与无规模增益间接论证而无语料检索，续写可被表层匹配破解且情感依从α低至0.268-0.325。

- 主要短板：代码与评测代码均未提及且无可验证HTTPS资源，仅数据集声称经GitHub公开，核心产物开放不完整。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 167. [证据边界约束下的异质语音心理健康筛查：EviBound 框架解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-686-4d82124d41/)

> 英文题目：*[Evidence\-Bounded Mental Health Reasoning from Heterogeneous Speech Protocols](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-686-4d82124d41/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.6/10 | 技术严谨 7.6/10 | 实验充分 7.1/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 3.0/10 | 可复现 5.1/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.686/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.686.pdf)

👥 **作者与机构**

- Chengyuan Gao：Beijing University of Posts and Telecommunications；Harbin Institute of Technology；Renyixun Health Technology Co\., Ltd\.
- Jiang WU：GDIIST
- Tao Lu：Renyixun Health Technology Co\., Ltd\.
- Jiayan Guo：Tencent
- Mingkun Xu：GDIIST
- Tianyi Zang：Harbin Institute of Technology
- Shangyang Li：Beijing University of Posts and Telecommunications；Renyixun Health Technology Co\., Ltd\.

📌 **核心摘要**

**问题与瓶颈：** 本研究处理异构采集协议下的可计算心理健康筛查，输入为自由访谈、诱发叙述、固定朗读或纯文本话语等证据包中的音频、转录文本与预提取声学特征，输出为抑郁与焦虑风险分数及结构化筛查报告。现有全模态大模型通常把所有协议视为证据等价，在统一推理空间中混用声学、语义与话语线索。这种作者称为认知扁平化的做法在限制性协议下失效，系统会把固定朗读的脚本文字误读为症状史，或在无音频时编造听觉主张。更长的思维链推理并未修复边界，反而增加不稳定性与计算开销并加剧越界。

**核心思路与方法架构：** 与直接提示全模态大模型相比，EviBound 的实质增量是把无约束生成改为协议感知的证据管控，保留轻量声学与词汇证据抽取，但新增路由许可与报告修复的硬约束。单条样本先被表示为证据包 E，其中 P 为协议画像，M 为模态掩码，X 为可见观测，Π 为许可矩阵，画像与掩码共同决定哪些声学、语义与话语主张可以出现。画像感知规划器据此只激活相容证据路由，缺失模态在推理前即被登记为报告契约的一部分，音频支路以 openSMILE 与分段 openSMILE 及 wav2vec 2.0、HuBERT 与 WavLM 的五路声学共识并行输出校准风险，词汇与特征路由只在许可时参与，并按历史校准权重加权聚合为冻结风险分数。边界价值评估模型随后在只读分数约束下删除或改写越界主张并记录缺失证据与被阻断声明，整个链路为离线组合管线，不做流式因果假设，路由选择与分数聚合可更新而验证器规则保持冻结可审计。

**关键实验与核心代价：** 在合并抑郁可评子集的留出评测中，EviBound 在 n 为 366、阳性 94 例的条件下取得 AUROC 为 0.8658，高于直接调用的 Gemini 3.5 Flash 的 0.7848，原文报告的配对提升为 +0.0811，同一表格中相对 Qwen3-Omni-Flash 则从 0.6716 变为 0.8658，F1 从 0.5032 变为 0.6557，同时声明违反率为 0.000，证据边界一致通过率为 1.000。加长推理基线反而更低，在抑郁与焦虑任务上分别低 0.0499 和 0.0322，说明无约束增加推理深度不能恢复协议感知行为。关键消融显示五路声学共识已达 0.8652，EviBound 的 0.8658 与之基本持平，配对自助法差异为 +0.0007 且 95% 置信区间覆盖零，验证器因冻结分数而不改变排序指标，收益主要来自零越界的报告一致性而非更强的声学表示。代价是边界规则为人工编码的确定性许可，对清单外的开放域幻觉无保证，且限制性协议样本极少，诱发与固定朗读等小样本探针统计支撑有限。

**适用边界与深读导览：** 结论仅在证据包界面与冻结划分下成立，焦虑可评 264 例中 256 例来自 MMPsy 访谈记录，固定朗读抑郁与焦虑子集各仅 8 例，诱发语音抑郁子集仅 33 例，中英文资源与人群差异可能带来文化与语言偏倚，工作定位为离线结构化筛查而非临床诊断，不涉及语音合成故无主观 MOS 与神经代理指标的听感对比。需深究形式化许可函数、路由聚合与只读验证的推导与实现可查阅下文方法概述和架构，需核对分协议与配对自助法的不确定性可查阅下文实验结果，需评估确定性规则与部署差距可查阅下文局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在抑郁可评n为366阳性94例上AUROC达0.8658，相对Gemini 3.5 Flash提升+0.0811且95%区间为[0.0476,0.1175]不含零。

- 核心优势：将筛查形式化为证据包E=(P,M,Π,X)并以许可矩阵与只读分数约束实现路由选择与报告验证解耦，可审计性强。

- 核心优势：采用受试者独立冻结划分与2000次配对自助法报告置信区间，并以审计脚本核查标签缺席，防泄漏控制严密。

- 主要短板：五路声学共识已达0.8652与EviBound的0.8658基本持平且差异区间覆盖零，固定朗读各仅8例诱发仅33例且焦虑256/264集中于MMPsy，泛化支撑有限。

- 主要短板：边界规则为显式编码而非学习得到因而无法捕捉清单外开放域幻觉，零违反依赖删除改写且分数冻结使两类指标解耦。

- 主要短板：论文式(3)排版存在断裂需按3.6节文字还原推断，且附录双GPU与正文单GPU表述存在差异需分语境理解，符号一致性受损。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 168. [对抗攻击下音频伪造检测推理偏移的诊断与利用](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-739-61a165f26e/)

> 英文题目：*[Analyzing Reasoning Shifts in Audio Deepfake Detection Under Adversarial Attacks](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-739-61a165f26e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness) → [对抗鲁棒性](/audio-research-portal/papers/?concept=research_focus.adversarial-robustness)；[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.739/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.739.pdf)

👥 **作者与机构**

- Binh Nguyen：Indiana University
- Charles Fleming：Cisco Research
- Thai Le：Indiana University

📌 **核心摘要**

**问题与瓶颈：** 输入为语音波形，输出为先围绕韵律、非流利性、语速、说话风格、鲜活度与质量共 6 个取证维度给出论证再给出 fake 或 real 裁决的可解释音频伪造检测。高风险取证场景要求可审计的逐步解释，而传统二分类器在扰动下静默失效且无法定位伪造时间戳与手段。现有音频语言模型 (Audio Language Model， ALM) 虽能生成链式思考，但其文字解释究竟是忠实感知还是脆弱的事后合理化并不清楚，根因在于基座声学感知弱且推理链与最终裁决可能解耦，对抗压力下更易出现流畅却失据的论证。

**核心思路与方法架构：** 核心直觉是将不可检验的解释拆为可度量的感知、一致性与失谐三维偏移再做扰动前后差分，对应 SARA (Shift Analysis of Reasoning in Audio， 音频推理偏移分析) 诊断框架。与最接近的直接裁决基线和朴素思维链相比，增量在于引入三维诊断加扰动前后偏移分析。音频与提问先进入经 QLoRA 指令微调的 ALM，生成 6 段论证与最终裁决，再由微调的 Qwen3-8B 蕴含判断器对每段抽取朝向标签并与裁决做等价比对。感知用问答准确率度量物理信号接地，一致性用论证蕴含裁决的比例度量，失谐在分类失败子集上度量论证与错误裁决的冲突率，并以扰动减原始刻画偏移。ALM 侧仅在助理 token 计算损失并在单个 NVIDIA H100 GPU 上以 BF16 精度训练 5 个轮次，判断器单独微调并在 100 条人工标注轨迹上达到 95.19% 微平均 F1，解码温度与束宽等未说明。

**关键实验与核心代价：** 在 ASVspoof 2019 干净集上，非推理模式的 granite-3.3-8b 准确率为 99.87%，真实语音 F1 为 99.39%，思维链模式变为 96.11% 和 78.39%，原文报告真实语音 F1 下降为 -21.0%，gemma-3n-E4B 同样从 99.89% 和 99.52% 变为 95.63% 和 81.95%。作为对照，Audio-Flamingo-3 是例外，其准确率从 92.11% 提升至 97.00%，而 Qwen2-Audio-7B 在两种模式下稳定在约 98.0%，说明显式论证总体带来真实语音假阳性代价。声学攻击平均使推理与裁决一致性下降 14.20%，而语言攻击成功率达 61.73%，高于声学的 47.38%，一致性仅下降 3.91%，呈现模态不对称脆弱性。二次检测在留出 Time and Pitch 与 British Male 条件下，置信度加一致性达到 74.41% F1，高于仅置信度的 57.82%，而仅一致性为 0.00%。代价是基座感知均值不足 50%，Qwen2-Audio 均值仅 49.40%，且推理模式增加显存与生成开销，原文未给出 RTF 或延迟口径。

**适用边界与深读导览：** 结论成立前提是英语数据、中型开源模型与合成推理监督，不覆盖非英语句法、超大规模全模态模型与强域偏移，跨模型直接迁移时检测 F1 降至 53.65%，gemma-3n-E4B 在 ASVspoof 2021 上推理模式降至 64.2%。合成链式思考受限于可靠监督稀缺，人工专家标注因成本未规模化，跨生成器与跨语料泛化仍需校准。公式含义与声学及语言攻击参数可查方法章节，维度级一致性侵蚀与失谐分布可查实验附表，检测消融与跨生成器及跨语料复制可查讨论章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将不可检验解释拆为感知、一致性与失谐三维偏移并做扰动前后差分，定义形式化可计算。

- 核心优势：置信度加一致性在留出攻击与画像上从57.82%升至74.41%F1，且保留仅一致性0.00%失败行直接消融。

- 核心优势：跨生成器与Fake-or-Real跨语料复现均观察到声学扰动下一致性系统下降，非单一数据集产物。

- 主要短板：仅5个模型家族留一验证后多个名义显著不再显著，且检测器跨模型从74.41%降至53.65%泛化退化明显。

- 主要短板：主蕴含评估器Qwen3-8B与被评估Qwen2-Audio同源残留风格偏置风险，且100条轨迹均由作者标注无外部审计。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 169. [自然语言指令引导的三维空间音频一次编辑](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-962-1fa547c1a9/)

> 英文题目：*[One\-Stage Multi\-Task Instruction\-Guided 3D Spatial Audio Editing](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-962-1fa547c1a9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **科学主题**：[空间音频](/audio-research-portal/papers/?concept=scientific_topic.spatial-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.7/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.962/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.962.pdf)

👥 **作者与机构**

- Ke Lei：Zhejiang University
- Chenyuhao Wen：Zhejiang University
- Yu Zhang：ByteDance
- Wenxiang Guo：Zhejiang University
- Changhao Pan：Zhejiang University
- Sashuai Zhou：Zhejiang University
- Yongshi Li：Zhejiang University
- Ruiqi Li：ByteDance
- Ruofan Hu：Zhejiang University
- Haorui Xu：Zhejiang University
- Xiang Yin：ByteDance
- Zhou Zhao：Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 空间音频编辑以已有声场与自然语言指令为输入，直接生成执行请求改动后的完整声场，同时保留未改动事件的内容、轨迹与房间声学上下文。本文处理一阶 Ambisonic 即 FOA 波形，输入与目标均为 4 通道信号，编辑覆盖音频事件增删改、方位角与仰角及距离与布局、时变增益与角度或距离运动、房间大小与混响四轴。现有语言引导编辑多针对单声道常规操作，或如 SmartDJ 将高级请求拆为串行原子操作分步执行，无法一次性学习复合空间指令的联合声学后果，分步重建易累积误差，且缺乏对 FOA 动态轨迹与环境变换的波形级建模。

**核心思路与方法架构：** 与最接近的串行立体声编辑基线相比，本文保留潜空间生成范式，增量在于以任务感知与帧级路由分离异构编辑，以编辑特异性偏好对齐抑制典型失败，并以课程训练建立空间语言接地。沿单条样本看，源 FOA 如前方人群加头顶汽车鸣笛，指令要求人群从前方弧线移至右侧并在左侧近处加入拨弦声，FOA 编码器将 4 通道波形映射为长度为 L 且维度为 128 的连续潜变量，预训练语言编码器将指令编码后经交叉注意力注入编辑器。扩散 Transformer 即 Diffusion Transformer 主干将源潜变量与加噪目标潜变量沿特征维拼接，自注意力学习源与生成帧的对应以锚定保留，SE-MoE 以指令级任务专家组合处理复合类型，以帧级路由专家适应编辑区并以空专家输出零张量跳过未改区，条件流匹配学习从高斯噪声到目标潜变量的向量场，阶梯式无分类器引导先以源条件锚定场景再以指令残差施加编辑，最终经 VAE 解码器还原为 FOA 波形。论文未说明语言编码器与 VAE 的冻结与更新边界，整体为离线非流式一次生成。

**关键实验与核心代价：** 在全部编辑类型平均的客观评测中，FOA 输出与参考经同一固定 FOA 到立体声解码器转成立体声后计算指标，FOA 信号已含 PyRoom 仿真房间响应，比较时不再外加 RIR 滤波，本文方法在 FD 即 Fréchet 距离越低越好 ↓ 上从最强基线 SmartDJ 的 8.47 降至 5.47，在 FAD 即 Fréchet 音频距离越低越好 ↓ 上从 SDEdit 的 2.03 降至 1.16，在 LSD 即对数谱距离越低越好 ↓ 上从 SmartDJ 的 2.56 降至 1.07，在 CLAP 即对比语言音频预训练相似度越高越好 ↑ 上从 AudioEditor 的 0.19 升至 0.21，在 GCC 误差越低越好 ↓ 上从 20.32 降至 12.39，单样本推理耗时从 4.23 s 降至 1.17 s。角度运动子集上 GCC 从 SmartDJ 的 23.25 降至 1.15，CRW 从 50.16 降至 14.84。人工成对偏好由 3 位组内志愿者按音频质量与指令对齐二选一，ZETA 对本文为 17.88% 对 82.12%，SmartDJ 对本文为 38.44% 对 61.56%，未使用 MOS 主观均值分或 UTMOS 等神经代理指标。关键消融显示去掉预训练后 FD 从 5.47 升至 8.49 且 CLAP 从 0.21 降至 0.16，去掉 SPO 后 GCC 从 12.39 升至 15.45，复合编辑中单阶段比多阶段在 FD 上从 7.16 降至 5.47，但 KL 从 1.36 升至 1.67 且 CLAP 从 0.23 降至 0.21，表明单阶段优势集中于重建与空间一致性而非全部语义指标。

**适用边界与深读导览：** 上述结论成立于 PyRoomAcoustics 可控房间仿真构建的约 10 s 稀疏场景，每例含 2 至 4 个事件并覆盖 10 个方向与 4 类房间尺寸，训练与测试无原始音频重叠，但未覆盖真实 FOA 录音的麦克风特性与背景噪声，也未验证长时密集混合与开放式指令。演示页可对照试听编辑现象与基线差异，本文未虚构听感。附录 C.2 另在 50 条口语化冗余模糊指令上报告 44% 指令依从与 76% 源保留，以及按复杂度分层平均 62% 优于 SmartDJ，但该节误写方法名为 SPATIALEDIT。欲深究流匹配目标与双层路由正则、SPO 负样本构造及阶梯式引导公式，可查阅下方方法概述和架构与细节详述对应内容及附录 B 与附录 C 的消融与 CFG 尺度选择。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全部8项客观指标超越所测基线，FD从8.47降至5.47，角度运动GCC从23.25降至1.15且单样本耗时从4.23s降至1.17s。

- 核心优势：以条件流匹配形式化单阶段源到目标变换，并给出SE-MoE双层top-p路由与SPO偏好对齐的完整损失公式。

- 核心优势：提供预训练、完整MoE、任务专家与SPO的直接消融及单阶段对比多阶段的受控对照，并如实保留FSAD与KL非一致证据。

- 主要短板：人工评测仅3位组内志愿研究生无报酬，未报告一致性与统计检验且CFG尺度选择仅40个样本人工判断。

- 主要短板：附录C.2将方法误写作SPATIALEDIT与正文SWANWEAVE不一致，存在明显的口径矛盾影响可读性。

- 主要短板：缺学习率、优化器、批量、步数、模型规模与数据总量，关键训练与数据配置缺失较多影响复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 170. [门控对比解码：利用局部候选几何实现稳健的视听语音识别](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1035-04e945c76d/)

> 英文题目：*[Gated Contrastive Decoding via Local Candidate Geometry for Audio\-Visual Speech Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1035-04e945c76d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1035/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1035.pdf)

👥 **作者与机构**

- Da\-Hee Yang：Hanyang University, Seoul, Republic of Korea
- Joon\-Hyuk Chang：Hanyang University, Seoul, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 音视频语音识别（audio-visual speech recognition, AVSR）以语音音频与唇动等视觉信号为输入，以词序列转写为输出，在声学退化时依赖视觉提供音频缺失的互补信息。现有对比解码（contrastive decoding, CD）对比音视频分布与音频单模分布，以全局固定系数 \(\alpha\) 在每步调整词元分数，无需重训模型。该文指出均匀调整与局部候选结构存在失配：在单候选主导时对比项信息量小且可能扰动稳定排序，在多候选激烈竞争且模态分歧时同样强度可能放大局部不稳定，因而跨声学条件表现不稳且对 \(\alpha\) 高度敏感。

**核心思路与方法架构：** 与每步固定施加 \(\alpha \Delta_t\) 的均匀对比解码相比，实质增量是在每步以连续门 \(g_t\) 自适应缩放对比项，其余音视频主分布与束搜索流程保留。给定历史词与音视频输入，解码器同时给出音视频分布 \(p^{av}_t\) 与音频单模分布 \(p^{a}_t\)，对比方向为 \(\Delta_t(y)=\log p^{av}_t(y)-\log p^{a}_t(y)\)，最终分数为 \(\log p^{av}_t(y)+g_t \cdot \alpha \cdot \Delta_t(y)\)。门控依据局部候选几何计算：取双方各自 Top-K 预测的并集 \(C_t\) 为局部集合，以音视频分布在集合内重归一化的权重 \(w_t\) 聚焦竞争词，当前假设 \(y^*_t\) 为集合内音视频概率最高词。边距支撑 \(A_t\) 度量对比方向对 \(y^*_t\) 相对竞争者的加权正向差距并以极差 \(R_t\) 归一化，分散风险 \(B_t\) 度量对比方向的加权平均绝对偏差，门为 \(A_t/(A_t+\beta B_t+\varepsilon)\)。该设计在方向一致且局部稳定时增强对比，在支撑弱或分散大时回退至标准音视频解码，推理时主干参数冻结，仅增加 Top-K 分数运算。

**关键实验与核心代价：** 在 LRS3 测试集叠加 CHiME-4 真实环境噪声的 -15 dB 至 0 dB 与干净条件下，以词错率（word error rate, WER，越低越好 ↓）与插入错误率（insertion error rate, INS，越低越好 ↓）为指标，门控方法在 Llama-3.1-8B 与 TinyLlama-1.1B 上均低于标准音视频解码与均匀对比解码。例如 LRS3 在 -10 dB 下 Llama-3.1-8B 的 WER 从音视频基线的 17.08% 经均匀对比解码变为 16.96% 再经门控方法变为 15.90%，INS 从 3.31% 变为 2.15% 再变为 1.83%。均匀对比解码存在退化情形，如同条件下 -5 dB 的 WER 从 8.36% 上升为 8.80%，而门控方法为 7.84%。\(\alpha\) 敏感性在 LRS3 在 -10 dB 下表现为均匀方法 WER 从 \(\alpha\) 为 0.05 时的 16.29% 升至 \(\alpha\) 为 0.3 时的 20.57%，变化为 4.28 个百分点，而门控方法仅在 15.90% 至 15.97% 间变化。消融显示去掉分散风险退化最大并回到均匀结果，去掉边距支撑退化较小。该工作以 WER 与 INS 为核心指标，未涉及听感主观评测。主要代价是每自回归步需同时通过音视频与音频单模解码器，约使主干解码计算翻倍。

**适用边界与深读导览：** 结论成立前提为 LRS3 与 LRS2 的英语口语数据、所用 Llama-AVSR 主干、束宽为 15 与 \(K\) 为 10 等解码设置及测试的加噪范围，未覆盖视觉损坏、其他语言与其他噪声类型，也未验证音视频预测自信错误时的行为与实时部署成本。欲深究边距与分散的构造与门控性质可查阅下文方法概述中的公式解释，欲核对跨数据集与全信噪比表现及参数敏感性可查阅下文实验结果与附录分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LRS3多信噪比与LRS2跨数据集上门控CD一致低于标准AVSR与均匀CD，如-10dB下17.08%降至15.90%且α全范围仅波动0.07个百分点。

- 核心优势：直接消融显示去掉分散风险回到均匀结果16.96%为最大退化，去掉边距支撑退化较小，全信噪比下完整门均为最优。

- 核心优势：以Top-K并集构造局部候选集合并给出A_t/B_t/g_t有界单调公式，主干冻结仅增加Top-K分数运算，构造完整自洽。

- 主要短板：门控以音视频分布为参照未验证当前假设y*_t正确性，自信错误时大A_t仍可能强化错误，且B_t未以R_t归一化。

- 主要短板：评测仅限LRS3与LRS2英语数据及CHiME-4加性噪声，未评估视觉损坏、其他噪声族与其他语言，外推受限。

- 主要短板：每自回归步需双解码约使主干计算翻倍，却无延迟吞吐实测，实时端侧代价未经量化。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 171. [博利语与蒙达里语保存导向语音识别基准与诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1707-9451e61a60/)

> 英文题目：*[AdiDhwani: Preservation\-Oriented ASR for Endangered Bhili and Mundari Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1707-9451e61a60/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.7/10 | 实验充分 7.8/10 | 清晰度 6.5/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1707/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1707.pdf)

👥 **作者与机构**

- Pooja Singh：Indian Institute of Technology Delhi, New Delhi, India
- M Kaab Bin Shahid：University of Stuttgart, Stuttgart, Germany
- Sandeep Kumar：Indian Institute of Technology Delhi, New Delhi, India

📌 **核心摘要**

**问题与瓶颈：** 研究对象是从社区野外采集的 16 kHz 单声道语音到 Devanagari 转写的识别映射，Bhili 语覆盖约 1,040 万使用者并与 Hindi 语、Gujarati 语和 Marathi 语长期接触，Mundari 语属南亚语系北蒙达语支并被列为易危语言，其黏着形态允许单个表层词内编码多个语法范畴。现有 FLEURS、IndicVoices、IndicSUPERB、Vistaar 与 Vaani 均未提供两种语言可复用的配对评测划分，零样本多语模型虽能输出 Devanagari 假设却远未可用。根本失效在于词错率（WER, ↓）与字错率（CER, ↓）把所有编辑操作视为等价，系统用高频 Hindi 同源词替换社区确认的 Bhili 形式或删去 Mundari 语法后缀时仍能降低编辑距离，却使转写作为语言学记录的保真度下降。

**核心思路与方法架构：** 与最接近的通用多语微调基线相比，实质增量不在声学建模本身而是保留文档保真度的成套评测约束，声学与解码流程保持可比，仅增加社区验证数据划分与四项诊断。沿一条双语诱发录音追踪，目标语话语先产生随后经长停顿给出 Hindi 翻译，能量语音活动检测返回静音集合并取最长静音为目标与翻译边界，保留边界之前片段用于训练评测，Hindi 层仅作标注与审计。maker 产出初稿、checker 独立核对音频与翻译层、superchecker 裁决 Bhili 同源词归一与 Mundari 黏着边界。评测在固定说话人无关划分上统一归一化计分，主指标为 WER 与 CER，另报 CER 与 WER 比值及 HNB 与其对齐约束变体 HNBA、MFR 与 SDR，并设人类重转写基线对照。

**关键实验与核心代价：** 在固定说话人无关测试集上，Bhili 原始路径 WER 由 44.06% 变为 22.32%，相对降低 49.3%，合成到真实路径由 39.00% 变为 32.91%，相对降低 15.6%，而 Mundari 合成到真实路径 WER 由 65.18% 变为 37.52%，相对降低 42.4%，原始路径由 62.01% 变为 42.74%，相对降低 31.1%，对应 CER 分别为 Bhili 8.83% 与 10.35%，Mundari 遗留声学混淆更高。零样本 Whisper-large-v3 在 Bhili 为 WER 74.48% 而在 Mundari 为 WER 89.62%，MMS-1B 分别为 101% 与 106%，SpeechT5 分别为 124% 与 117%，后两者因幻觉、重复与近空输出超过 100% 而崩溃。保持性上最优系统 Bhili HNB 18.70% 与 HNBA 17.09% 仍高于人类基线 8.38% 与 7.89%，Mundari MFR 1.92% 与 SDR 4.47% 高于人类基线 0.32% 与 2.17%，尽管 Bhili 比 Mundari 低 15.20 pp WER，两者 HNBA 仅差 0.32 pp。

**适用边界与深读导览：** 结论仅在朗读为主、Devanagari 一致转写、固定说话人无关测试集及总量 56.5 小时 Bhili 与 11.7 小时 Mundari 资源条件下成立，未覆盖会话与自发交互、方言与人口学细分、多文字书写及 Rajasthani 变体迁移，也未实测实时延迟与部署成本。需深究点互信息筛选 Hindi 备选、对齐约束计数与后缀库存过滤的复现细节及分层声学相似度与幂律拟合依据，可查阅下文方法与实验章节的公式与消融对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个提供56.5小时Bhili与11.7小时Mundari固定说话人无关划分的社区验证基准，填补FLEURS等五种资源无可复用评测划分的空白。

- 核心优势：以点互信息筛选与社区后缀库存定义HNB与HNBA及MFR与SDR四项保持性诊断，明确区分词汇替换与形态删除两类损害。

- 核心优势：在同一归一化管线下保留KenLM与合成路径双重消融及合成单训负结果对照，并设人类重转写基线检验剩余差距非固有极限。

- 主要短板：代码与数据集链接分别返回HTTP404与401且模型权重未发布，核心产物当前不可达仅归开源维度扣分。

- 主要短板：合成单训三列以论文未给出具体数值缺位呈现，且总量与附录存在0.1小时字面出入未解释影响图表完备性。

- 主要短板：Mundari测试仅0.7小时500条且α以混合比例代理有效时长并外推80至100小时未经实证，尾部估计不确定性较高。

🔗 **开源资源**

- 论文所列链接：<https://github.com/misniitdelhi-ai/AdiDhwani> — 链接不可用（HTTP 404）

- 论文所列链接：<https://huggingface.co/datasets/misniitd/AdiDhwani> — 链接不可用（HTTP 401）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 172. [韵律如何预测句法结构：基于互信息的大规模实证](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1761-8ca511de8e/)

> 英文题目：*[Using Prosody to Predict Syntactic Structure](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1761-8ca511de8e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **科学主题**：[韵律](/audio-research-portal/papers/?concept=scientific_topic.prosody)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.9/10 | 技术严谨 6.1/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 3.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1761/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1761.pdf)

👥 **作者与机构**

- Junghyun Min：Georgetown University
- Alex Warstadt：UC San Diego
- Tamar I Regev：MIT
- Tiago Pimentel：ETH Zürich
- Ethan Gotlieb Wilcox：Georgetown University

📌 **核心摘要**

**问题与瓶颈：** 韵律被公认携带句法线索，但对应强度与方式仍有争议，直接指称理论预言韵律与句法高度同构，间接指称理论允许音系合式约束覆盖同构，韵律驱动句法理论则预言自发语中关联更强。已有实证多为受控个案或依赖过强简化假设，难以在大规模自然语料中分离单个韵律特征的贡献，也难以在控制词身份后检验增量信息。论文把句法信息含量定义为韵律与句法表示之间的互信息 (mutual information, MI)，即已知韵律后句法不确定性的减少量，并要求方法与结构类型无关，可按特征与结构成分拆分。

**核心思路与方法架构：** 与最接近的韵律文本冗余度量基线相比，增量在于把连续韵律预测改为离散句法预测，使熵估计有下界，并同时估计无条件与以词为条件的互信息。沿单条样本看，词序列与对应的词长和词间停顿序列经蒙特利尔强制对齐器 (Montreal Forced Aligner, MFA) 得到，以 10 ms 为区间分箱并按音节数归一化时长，分别送入预训练文本编码器与从零训练的浅层韵律编码器，再由解码器自回归预测线性化成分句法符号串。韵律编码器为 2 层 2 头 8 维并用正弦幅度编码与位置编码拼接，文本与韵律在解码前以文本为查询、韵律为键值的跨注意力融合，文本编码器载入 T5 基座权重而解码器与融合层从零训练，输出空间为括号与词性标注共 66 个符号。

**关键实验与核心代价：** 在自发对话 CANDOR 的 298k 个句子上完整句法条件下，以原文指标互信息 I 与不确定性系数 U 为准，时长条件的 I 为 3.45 nats、U 为 9.27%，高于同设置下停顿条件的 I 为 2.05 nats、U 为 5.52%。同表同行词条件的 I 为 31.9 nats、U 为 85.9%，显著高于时长条件，说明韵律仅携带约一成词所携带的句法信息，括号结构条件下时长条件的 I 为 1.42 nats、U 为 10.2%，同样高于停顿条件的 I 为 1.20 nats、U 为 8.64%。在英语朗读 LibriTTS 的 44k 个句子上完整句法条件下，停顿条件的 I 为 2.06 nats、U 为 4.27%，时长条件的 I 为 1.65 nats、U 为 3.43%，以词为条件后的增量互信息 I 在自发语完整分析中停顿条件为 -0.02 nats 而时长条件为 -0.06 nats，在朗读语完整分析中分别为 -0.89 nats 与 -0.73 nats，表明时长与停顿信息与词高度冗余。主要代价是估计上界松动，无条件句法模型的非法词概率泄漏在朗读语为 15.7% 而自发语为 11.7%，分别对应约 1.92 nats 与 1.46 nats 的高估。

**适用边界与深读导览：** 结论成立于英语、仅词长与停顿、银色自动句法标注、朗读用金标准转写而自发语用自动语音识别转写的条件下，未覆盖音高与响度等多特征联合、其他语言及真实噪声部署场景。深究互信息分解与交叉熵估计可查下方方法概述和架构中的公式说明，跨文体与句长控制及流利度回归可查实验结果中的细分证据与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出结构无关模块化互信息框架，统一估计无条件与以词为条件的信息量并可按时长停顿与括号成分拆分。

- 核心优势：在298k自发对话与44k朗读公开语料上报告时长最高3.45 nats与U 9.27%，并辅以等长匹配与流利度回归及显著性检验。

- 主要短板：以词为条件的增量互信息全为负值-0.02至-1.37 nats，且完整无条件模型非法词泄漏对应1.46至1.92 nats高估，核心增量结论受估计偏差削弱。

- 主要短板：结论仅限英语时长与停顿、银色自动句法标注且朗读用金标准而自发用ASR转写，跨文体可比性受数据量句长与转写差异混淆。

🔗 **开源资源**

- 论文所列链接：<https://github.com/aatlantise/prosody-syntax-interface> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 173. [东南亚文化瞬间：命名、识别与定位的三阶段诊断](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1913-fecd68961d/)

> 英文题目：*[Cultural Moment Benchmark: Evaluating Video Cultural Reasoning and Grounding in Southeast Asia](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1913-fecd68961d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval) → [文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.5/10 | 技术严谨 8.2/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1913/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1913.pdf)

👥 **作者与机构**

- Burak Satar：Singapore Management University
- Zhixin Ma：Singapore Management University
- Cheng Yu\-Tong：Singapore Management University
- Huy Hoang Tran：UIT, VNU\-HCM
- Phuong Anh Nguyen：Singapore Management University
- Chong\-Wah Ngo：Singapore Management University

📌 **核心摘要**

**问题与瓶颈：** 文化视频理解要求模型超越可见物体识别，把握东南亚传统的象征含义与时间展开，输入为带原生音频、字幕与屏上文字的完整视频与象征性文本描述，输出为概念命名、视频时刻选择与起止时间定位。现有视频文化基准多以单题准确率测试可见线索，如服饰产地或水花画面即可作答，把命名、视觉识别与时间定位三项能力混为一分，无法定位瓶颈。邻近传统共享表层特征而象征相异，长视频中子事件稀疏且音频作用不定，进一步放大单分评估的盲区。

**核心思路与方法架构：** 与最接近的单分视频文化问答相比，增量在于把同一概念拆为三阶段独立探针并配套三模式上下文控制，保留象征性题干而隔离各阶段信息源。沿印度尼西亚 Nyepi 概念追踪，模型先读象征描述，在 S1 阶段从 4 个语义相近名称中单选，在 S2 阶段面对同一题干但选项变为 4 个无标题视频时刻并以独立随机种子打乱位置。随后在 S3 阶段换至另一示例视频并按子事件文本提示输出自由起止时间，干扰项经句嵌入相似度矩阵约束采样，同国 1 个加异国 2 个且复用上限约为类别量的 10 %，S2 时刻由提议模型生成后经文化标注者确认，评测默认保留原生音频与字幕，推理时闭源与 Qwen 模型按每秒 1 帧读取而 InternVL 按 12 帧均匀采样。

**关键实验与核心代价：** 在 306 个概念与 631 个 S3 配对的 Carry 模式下，联合分数要求 S1 与 S2 同时正确再乘以交并比，闭源最强模型 Gemini 3.1 Pro 为 27.0 % 而 GPT-5.4 为 21.7 %，均低于 30 %，开源 Qwen3.5-27B 为 8.1 % 而 InternVL3.5-14B 仅为 0.6 % 左右。单阶段看，Gemini 3.1 Pro 的 S1 准确率为 77.8 %，S2 准确率为 72.9 %，S3 平均交并比为 33.4 %，高于开源对应值但时间定位仍是共同瓶颈。模态消融显示音频与字幕在超 60 % 视频中为冗余，在 17 % 至 21 % 视频中为互补，在 13 % 至 17 % 视频中为干扰，非拉丁书写国家音频干扰占比达 29.1 % 而拉丁书写国家仅为 14.0 %，同时移除两者后 Game 互补占比为 31.4 % 而 Music 为 32.5 %。14 人类评测中专家在本国 S1 为 58.4 % 而在邻国仅为 21.3 %，低于 25 % 随机水平，人类部分为真人准确率而未使用代理评分指标，代价是闭源接口约 700 美元与长视频超约 10 min 后全模型急降。

**适用边界与深读导览：** 结论仅在 7 国 5 类、Set B 平均约 6.2 min 长视频与英文象征描述条件下成立，未覆盖文莱、老挝、东帝汶与新加坡等国、类外传统与多子事件重复视频，且 YouTube 源可下线导致复现依赖版本快照。欲深究干扰项采样算法、联合分数零填充定义与自助置信区间，可查阅长文方法概述与实验结果及附录对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一概念三阶段独立探针配套语义相似约束采样与跨视频防记忆设计扎实可验证。

- 核心优势：306概念与631配对上闭源开源对照与配对自助检验及14人真人对照支撑诊断结论。

- 核心优势：306概念624视频索引与全网格评测套件随HuggingFace与GitHub发布可复用。

- 主要短板：模态消融仅重跑3个低成本模型且缺单帧基线无法分离静态线索与时序运动贡献。

- 主要短板：源视频引用YouTube链接删除后不可恢复复现依赖版本快照存在外部可用性风险。

🔗 **开源资源**

- 论文所列链接：<https://culturalmoment-benchmark.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 174. [先推理后分割：隐式指代音频视觉分割任务与方法](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-238-d7911f170b/)

> 英文题目：*[Learning to Reason Before Masking for Referring Audio\-Visual Segmentation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-238-d7911f170b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.238/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.238.pdf)

👥 **作者与机构**

- Zhixuan Wu：State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications
- Ye Ni：Southeast University
- Yiming Chen：Huaqiao University
- Wenyuan Gu：State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications
- Bo Cheng：State Key Laboratory of Networking and Switching Technology, Beijing University of Posts and Telecommunications

📌 **核心摘要**

**问题与瓶颈：** 现有指代音频视觉分割多聚焦显式表达，可通过类别、外观、动作或声源对应直接定位，缺乏对隐式指代的多步推理覆盖。本文定义推理型指代音频视觉分割任务，输入为视频序列 V 、同步音频 A 与推理型指代表达 Q ，输出为跨帧二值掩膜序列 M ，要求先从多模态证据推断目标对象再生成掩膜。根本困难在于指代常依赖事件顺序、因果链、社会角色与功能语义，单步跨模态匹配只能捕捉显著对象而无法还原指代意图，且已有基准缺少推理链、推理跳数与模态依赖标注，难以诊断失败来自对象推断、时间定位、音频建模还是掩膜预测。

**核心思路与方法架构：** 与最接近基线 OISA-1B 直接映射全模态特征到分割查询不同，Re2Seg 保留感知与掩膜预测能力，增量为对象中心证据空间、链监督多跳推理与推理条件解码。单条样本沿视频 V 、音频 A 与表达 Q 进入全模态证据编码器，先以可学习实体查询聚合视觉特征得到 Ev ，再经跨模态交叉注意力注入音频特征 Fa 与文本特征 Fq 形成实体证据 Ze ，每个 token 融合外观、时序、声学与语义线索。Ze 经投影进入大语言模型作为候选实体 token ，模型自回归生成推理链 R 与特殊对象 token [OBJ] ，以其隐状态对 Ze 注意加权得到推理感知对象表示 zobj ，再以 zobj 为共享查询与多尺度视觉特征交互并逐帧预测前景概率图。训练使用推理链监督对象推断，推理仅需 V 、 A 与 Q ，感知与预测部件以 OISA-1B 权重初始化，未说明冻结范围。

**关键实验与核心代价：** 在 ReAVS 基准上，以区域相似度 J 与轮廓精度 F 的均值 J &F 、对象一致性 OC 与推理质量分 S 为指标，Re2Seg 的 J 为 51.5 、 F 为 56.2 、 J &F 为 53.9 ，高于 Qwen2.5-Omni-7B 结合 SAM3 的 47.8 、 54.2 与 51.0 ，也高于 OISA-1B 的 47.2 、 53.6 与 50.4 ；OC 为 54.5 、 S 为 3.78 ，高于最强基线的 50.9 与 3.45 ，以及 OISA-1B 的 40.2 与 2.45 。跨数据集上 Re2Seg 在 Ref-AVS 、 OmniAVS 、 MeViS 与 ReVOS 的 J &F 为 59.1 、 41.4 、 44.6 与 47.3 ，均高于 OISA-1B 的 58.0 、 40.7 、 43.8 与 46.7 。关键消融显示去掉推理损失后 J &F 为 49.5 、 OC 为 40.6 、 S 为 2.53 ，去掉实体 token 后 J &F 为 49.8 、 OC 为 41.5 ；表 10 进一步显示在 OISA-1B 上加推理损失仅提升 0.7 、 1.6 与 0.87 ，而同监督下 Re2Seg 比该变体再高 2.8 、 12.7 与 0.46 。代价方面参数量从 1.61B 变为 1.63B ，峰值显存从 16.2 GB 变为 17.3 GB ，单视频时延从 6.58 s 变为 7.31 s 。推理质量采用大语言模型裁判打分，论文未提供人工主观听测或视觉 MOS 对照。

**适用边界与深读导览：** 结论成立依赖离线视频分割设定与人工筛选后的视频池，对象类别与交互模式未覆盖全部真实场景，推理类型与跳数标注存在主观性，高跳数与多模态组合查询下性能仍随跳数下降。ReAVS 含 2261 个视频、 4046 个对象、 49762 条推理型指代表达与等量解释，79.6% 样本需多跳推理，标注一致性 Kappa 为 0.71 至 0.88 ，指代一致 exact agreement 为 0.91 。深读可查第 3 章基准构建与标注管线、第 4 章编码器、推理与解码公式及损失设计、第 5 章与附录 D 的模态分组、跳数细分与效率对照，表 1 中 R2-AVSBench 行原文如此报告为 0,400 ，存在字面疑似笔误原文未解释。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Re2Seg在ReAVS上J&F达53.9超越Qwen2.5-Omni+SAM3的51.0与OISA-1B的50.4，OC与S同步领先且跨四基准一致泛化。

- 核心优势：四项直接消融与表10架构监督解耦量化交互增益3.7、12.3与0.38，3-hop以上领先5.3与7.7，高跳数收益因果明确。

- 核心优势：定义先推理后掩膜的新任务并构建含49762条推理链与跳数模态标注的ReAVS基准，Kappa达0.71至0.88可核查。

- 主要短板：推理质量分S为大语言模型裁判代理指标，无人工主观MOS对照、置信区间与统计显著性检验。

- 主要短板：实体查询数N、层数维度、LLM骨干型号与三项损失权重及冻结范围均未说明，关键复现配置缺失较多。

- 主要短板：表1中R2-AVSBench行报告为0,400存在字面疑似笔误未解释，正文附录混用Re2Seg与RAVS-Reasoner指代同一框架。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 175. [人类轮替偏好如何让全双工对话学会分场合接话](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2618-6df1da2002/)

> 英文题目：*[DuplexGen: Adaptive Synthesis of Human\-AI Turn\-Taking Dialogues](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2618-6df1da2002/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.6/10 | 实验充分 6.2/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2618/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2618.pdf)

👥 **作者与机构**

- Takyoung Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Kang\-wook Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Tony Woo：机构信息未能从会议 PDF 纯文本可靠映射
- Julia Hirschberg：机构信息未能从会议 PDF 纯文本可靠映射
- Gunhee Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Dilek Hakkani\-Tür：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 全双工交互要求助手在用户说话过程中持续判断是接管话筒、保持倾听还是给出不抢话筒的简短回应，同一句未完成的话在耐心辅导与积极谈判中应有不同处理。现有 Switchboard 与 Fisher 等人类对话语料记录了自然停顿与重叠，但说话人多为陌生人按指定话题交谈，缺少明确任务角色与场景规范。启发式规则或直接提示大语言模型插入抢话与附和可以批量合成口语对话，却未用目标场景的人类偏好校验，模型自带的轮替先验也未经场景校准，因此难以随场景改变行为。

**核心思路与方法架构：** 与最接近的直接提示基线相比，本文增量是保留大语言模型预测但增加按场景学习的上下文感知校准函数，再用校准后分布指导合成。沿一条用户话语追踪，系统先把文本对话改写为带填充词与重复的口语风格，再用标点、迟疑词与大语言模型标记在用户轮内找出候选槽位，相邻槽位最长间隔为 8 个词。对每个槽位，模型以对话历史 c 与当前前缀为条件输出在 `[LISTEN]`、`[BACKCHANNEL]` 与 `[TAKE_FLOOR]` 上的分布，并用 5 人标注的经验分布作软标签以 KL 散度训练校准器。合成时逐槽位采样校准分布，`[TAKE_FLOOR]` 截断当前轮并启动回应，`[BACKCHANNEL]` 则插入 1 至 2 个词的简短附和后继续倾听。

**关键实验与核心代价：** 在包含辅导、规划、访谈、谈判、劝说与闲聊的 6 场景评测集上，4B 规模下 SWBD+DUPLEXGEN 平均 KL 散度为 0.335，低于 PROMPT-ONLY 的 0.458、SWBD-ONLY 的 0.752 与 DUPLEXGEN-ONLY 的 0.616，数值越低越好，1.7B 规模下 SWBD+DUPLEXGEN 为 0.466，略高于 DUPLEXGEN-ONLY 的 0.465。分布差异分析显示人类抢话的竞争减合作差值为 +0.056，校准模型为 +0.052 而直接提示仅为 +0.008，附和则人类为 -0.053，直接提示为 +0.011，校准模型为 -0.062，校准模型更接近人类且跨场景区分度更大。多轮评测中每场景 25 个对话由 GPT-4.1 评指令遵循、3 名听众评轮替自然度，平均指令遵循 PP-DG 为 3.55，高于 PP 的 3.41 与 Moshi 的 2.61，平均自然度 PP-DG 为 3.69，高于 PP 的 3.56 与 Moshi 的 3.48，均为 5 点量表分数越高越好。代价方面校准数据从每场景 2 个对话增至 20 个对话时平均 KL 散度从 0.412 变为 0.352，呈现收益递减，直接提示被观察到插入过多抢话而通用语料模型则高估沉默。

**适用边界与深读导览：** 结论成立于 6 个英文文本任务、美国与英国共 248 名标注者、每槽 5 人标注的条件下，未覆盖韵律、停顿、语速、重叠与视觉线索，也未验证文本偏好与音频条件偏好的 agreement，训练对轮替延迟与学习率等超参敏感。项目页 duplexgen.github.io 可对照现象，公式含义与软标签目标见下文方法校准小节，提示词与标注界面见附录 B 与 C，预测器与全双工训练配置见附录 E，生成样例见附录 H，评测细则见附录 I。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：4B规模SWBD+DUPLEXGEN平均KL散度0.335显著低于直接提示0.458与通用语料0.752，且14B同样领先并附标准误。

- 核心优势：每槽5人标注归一化为软标签并以KL散度拟合完整分布，增量文本呈现避免事后偏见，有效保留人类分歧。

- 核心优势：以1623小时合成语音微调PersonaPlex得到6任务专用检查点，多轮自然度3.69优于基线且Welch检验p值为0.034与0.0026。

- 主要短板：评测仅限内部6英文任务自采集合，校准槽位INT为415而PLN仅148且PLN指令遵循1.72低于基线2.04，缺乏外部公开基准泛化。

- 主要短板：工程层面未提供延迟吞吐RTF与硬件规格实测，无法判断全双工实时约束下的适用性。

- 主要短板：原多轮评测表头将指令遵循PP-DG与自然度Moshi合并且留空一列，需按正文前三后三7列归属还原，影响图表可读性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 176. [实时全模态助手在连续音视频流中的交互评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-490-813790a657/)

> 英文题目：*[OmniInteract: Benchmarking Real\-World Streaming Interaction for Real\-Time Omnimodal Assistants](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-490-813790a657/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.490/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.490.pdf)

👥 **作者与机构**

- Xudong Lu：CUHK MMLab
- Xueying Li：SJTU
- Annan Wang：NTU
- Yang Bo：McMaster
- Jinpeng Chen：CityUHK
- Zengliang Li：JUFE
- Nianzu Yang：SJTU
- Rui Liu：CUHK MMLab
- Xue Yang：SJTU
- Jingwen Hou：JUFE；JXAIQTC
- Hongsheng Li：CUHK MMLab

📌 **核心摘要**

**问题与瓶颈：** 实时全模态助手需在连续音视频流中同时决定是否回答、何时回答与回答什么，输入为包含口语查询、视觉事件与环境声的原生流，输出为按时间戳落入有效窗口的文本块。现有离线视频问答允许看完全片再作答，免除时机判断，多数流式基准把用户问题改写为外部文本提示，绕过音频中的口语意图识别，并采用离线切分或定制流式协议，而非模型的原生在线推理。这种设置割裂感知、意图识别与时机控制，尤其在用户打断、插入嵌套提问或要求恢复被挂起任务的全双工场景中失效，呼唤保留原始流并可度量的在线评测。

**核心思路与方法架构：** 核心洞察是把内容与时机耦合的流式交互折算为有时界的交互槽位，使是否回答、何时回答与回答什么可在同一时间边界上度量。沿原始音视频流的表征流，基准首先保留口语查询、视觉事件与环境声的完整信号，要求模型经各自原生实时接口在线消费且不可预见未来内容，由此恢复口语意图识别与时机压力并封堵文本提示与离线切分的捷径。接着构建侧将 250 个视频切分为 1,430 个时隙，其中 1Q1A 占 1,062 个单回答槽位并细分为 638 个实时、184 个主动与 240 个嵌套槽位，1QnA 占 40 个视频中的 368 个连续监测槽位并另设 192 个中断槽位与 120 对嵌套结构，每个槽位以触发点、最早有效时刻与窗口关闭界定归属，使打断与恢复落到可判定的时间边界上。最后评分与执行侧在有效时刻处将落槽文本块切分为早期确认段与核心回答段，早期仅奖励确认或等待而对实质抢答记误报，核心以语义质量乘以时延衰减计为软真阳性并经交互感知质量时效 F1 即 IA-QTF1 联合误报漏报汇总，辅以中断诊断套件 IDS 与嵌套链完成分考察截断与恢复，全部受测模型冻结参数不做额外训练并用原生管线重放，开放式回答统一由外部 GPT-4o 担任评判以避免自评偏倚。

**关键实验与核心代价：** 在聚合全部 1,430 个槽位的 OmniInteract 全局评测中，最强可比基线为 AURA，原文指标 IA-QTF1 上 MiniCPM-o 4.5 以 0.368 高于 AURA 的 0.363，而连续监测的 1QnA IA-QTF1 最优仅为 0.052，绝对值均处低位，表明长程监测仍是短板。中断诊断显示 MiniCPM-o 4.5 的部分回答质量 PAQ 以 0.571 高于 Gemini 的 0.370，但其条件溢出率与平均溢出时长以 83.15% 与 10.067 s 高于 Gemini 的 40.74% 与 0.312 s，呈现多答与溢出并存的代价。Qwen3.5-Omni 则相对均衡，无输出率 NOR 为 71.35%，条件溢出率为 41.82% 与 0.613 s。评测未设人工主观听测，仅依赖 LLM 评判。

**适用边界与深读导览：** 结论成立于自录日常生活流与合成语音前置指令的程序性任务改写视频，覆盖 4 个代表性实时模型与确定性重放协议，未验证真实直播延迟、吞吐与更广语言域下的退化。中断与嵌套仅覆盖既定结构化案例，未穷举重叠语音与多轮抢话等开放全双工失效。欲复现时隙切分、软真阳性与误报漏报定义、时延衰减与溢出惩罚及评判提示词，可查阅下方方法概述与架构细节、指标定义与消融分析对应说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：保留口语查询与环境声的原生流在线重放，封堵文本提示与离线切分捷径并以触发窗口答案槽位统一内容与时机度量。

- 核心优势：相对既有文本提示流式基准补齐音频查询、原生在线推理、嵌套与中断覆盖，并提出IA-QTF1/IDS/NCCS联合评分体系。

- 核心优势：在1430槽位上对比4个实时全模态模型并保留嵌套失效与离线在线退化负结果，附带TP/FP/FN明细与代价交换分析。

- 主要短板：开放式回答仅由外部GPT-4o评判，未提供人工主观评测与一致性对照且未报告显著性与置信区间。

- 主要短板：确定性重放未计真实网络与并发延迟且无RTF与硬件实测，实时流式声明缺乏部署级证据支撑。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Lucky-Lance/OmniInteract> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 177. [物理约束与航点标题如何实现可控空间音频生成](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-784-df7e6b1590/)

> 英文题目：*[PhysWave: Physics\-Guided Latent Diffusion Models for Controllable Spatial Audio Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-784-df7e6b1590/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.7/10 | 实验充分 6.3/10 | 清晰度 5.6/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.784/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.784.pdf)

👥 **作者与机构**

- Lingfeng Yao：University of Houston
- Chenpei Huang：University of Houston
- Xingke Yang：University of Houston
- Ziye Geng：University of Houston
- Changqing Luo：University of Houston
- Hao Wang：Stevens Institute of Technology
- Jiang Liu：Waseda University
- Miao Pan：University of Houston

📌 **核心摘要**

**问题与瓶颈：** 文本到一阶 Ambisonics（First-Order Ambisonics，FOA）生成的输入是自然语言描述或空间轨迹，输出是 4 通道球谐波形场信号，需同时表达语义内容与声源方向、距离及运动。FOA 用 W 全指向分量与 X 前后、Y 左右、Z 上下 3 个指向分量编码空间，通道间相对关系决定感知方向，W 通道能量包络携带距离衰减线索。现有 FOA 生成多为数据驱动，隐式从配对数据学习上述关系，生成片段听感合理但通道关系可能偏离目标方位，或能量包络与声源距离变化不一致。现有方法还将描述式控制与参数式控制分离，用户不得不在易用性与精细空间精度之间取舍。

**核心思路与方法架构：** 与静态与圆周运动 FOA 基线相比，PhysWave 的实质增量是保留潜扩散主干并增加两种显式声学约束，同时用航点题注统一两种控制形式。单条 10 秒 16 kHz 的 4 通道 FOA 波形经下采样比 1024 的变分自编码器（Variational Autoencoder，VAE）压缩为 64 通道潜序列。冻结的大语言模型（Large Language Model，LLM）解析器 Qwen3.5-4B 将空间题注拆为声学题注与 M = 10 航点序列，T5-base 编码文本内容，Q-Former 编码由归一化时间、单位方向向量与 1/r^2 距离廓线构成的稠密物理特征，另有时序编码器处理起始与总时长。训练时 VAE 解码器冻结，扩散变换器（Diffusion Transformer，DiT）预测速度目标并在解码波形上接受方向余弦损失与归一化对数能量形状损失，推理时同一损失还可作梯度引导实现免重训精修，整体为离线整段生成。

**关键实验与核心代价：** 在自建合成 FOA 测试中，参考比较显示 PhysWave 静态到达方向（Direction of Arrival，DoA）误差为 1.73 °，低于 ImmerseDiffusion 描述式 7.07 °与参数式 2.79 °，也低于 SonicMotion 描述式静态 20.82 °与参数式静态 2.41 °；圆周运动误差为 5.78 °，低于 SonicMotion 描述式 31.09 °与参数式 19.22 °。消融中用轨迹文本替代航点使静态误差从 2.05 °变为 7.33 °，动态误差从 6.50 °变为 17.62 °，说明自由文本不足以指定精细运动。方向损失使动态误差从 6.50 °变为 4.81 °，静态从 2.05 °变为 1.75 °，距离损失使逆平方相关（InvSqCorr，越高越好 ↑）从 0.48 变为 0.74，逆平方误差（InvSqErr，越低越好 ↓）从 5.15 dB 变为 3.78 dB，完整模型取得消融表内静态 1.73 °、动态 4.65 °与相关 0.73。W 通道音质上库尔贝克-莱布勒散度（Kullback-Leibler divergence，KL，越低越好 ↓）为 1.66，与 ImmerseDiffusion 并列最优，弗雷歇距离（Fréchet Distance，FD，越低越好 ↓）为 21.22，对比语言音频预训练（Contrastive Language-Audio Pretraining，CLAP，越高越好 ↑）分数为 0.33，保持可比但未全面最优，最优 FD 为 13.86、最优 CLAP 为 0.40、最优感知分数（Inception Score，IS，越高越好 ↑）为 11.09 均来自单声道基线。14 名听众的人工平均意见分（Mean Opinion Score，MOS，越高越好 ↑）为事件 4.32、轨迹 3.90、真实感 3.48，高于所比单声道基线但低于真实录音 4.89、4.56 与 4.79，原文未提供 UTMOS、DNSMOS 或 NISQA 等神经代理指标与置信区间。增大推理时物理引导强度可降低角度误差并提升距离相关，但基于 CLAP 的弗雷歇音频距离（FADCLAP，越低越好 ↓）轻微上升，构成空间校正与音质间的代价。

**适用边界与深读导览：** 结论成立前提是自由场单声源与已知轨迹条件下的合成 FOA，未建模混响、遮挡与多径，未覆盖多声源、真实房间录音与终端播放解码差异。合成训练与真实场景之间存在域差距，听测与解析器评测样本有限，基线来源表述存在出入。需深究球谐编码公式、航点物理特征构造、两项物理损失定义与消融细节，可查阅下方方法概述和架构、细节详述与实验结果对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：航点接口与双物理损失直接消融分工明确，静态1.73°动态4.65°为表内最优且方向距离解耦充分。

- 核心优势：在解码波形上定义可微球谐方向余弦损失与归一化对数能量形状距离损失并给出完整帧级公式与权重。

- 核心优势：同一物理损失可作推理时梯度引导实现免重训精修，引导增强时角度误差下降且距离相关提升。

- 主要短板：正文称复现同协议比较而表注称与已发表结果参考比较，基线来源口径存在出入影响可核对性。

- 主要短板：14人MOS未报告置信区间与盲测协议且未用神经代理指标，LLM裁判以GPT-4o单次打分存在方法相关性。

- 主要短板：未提及代码权重数据集演示与可验证URL，核心产物均未公开影响复用。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 178. [邻近标识可听相似性与多邻交叉熵对语音合成的改进](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1120-d73b394e12/)

> 英文题目：*[Improving Speech Generation via Multi\-Neighbor Token Prediction for Neural Codec Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1120-d73b394e12/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[正则化](/audio-research-portal/papers/?concept=method.regularization)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1120/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1120.pdf)

👥 **作者与机构**

- Wenrui Liu：Zhejiang University
- Qian Chen：Alibaba Token Hub, Alibaba Group
- Wen Wang：Alibaba Token Hub, Alibaba Group
- Yuxuan Wang：Zhejiang University
- Haoxiang Wu：Zhejiang University
- Guanrou Yang：Shanghai Jiao Tong University
- Rui\-Chen Zheng：Alibaba Token Hub, Alibaba Group
- Weiqin Li：Alibaba Token Hub, Alibaba Group
- Guo Tao：Inspur Data Technology
- Xiangang Li：Alibaba Token Hub, Alibaba Group
- Zemin Liu：Zhejiang University

📌 **核心摘要**

**问题与瓶颈：** 编解码器语音合成以文本为输入，以波形为输出，中间经神经音频编解码器离散化为语音词元序列，再由编解码语言模型自回归预测词元，最后由解码器重建波形。主流做法沿用文本大模型的标准交叉熵（Cross-Entropy，CE）目标，将正确词元视为唯一正例，对所有非目标词元施加同等惩罚。这一做法忽视了语音词元空间的几何结构，语音词元经向量量化得到，每个索引对应码本连续嵌入空间中的一个向量，欧氏距离相近的词元往往对应听感相近的语音实现，可互为可感知替代，而文本词表索引之间并无此类几何关联。由此造成学习目标与码本潜空间失配，即使预测落入近邻仍受到与完全无关词元相同的惩罚，不利于学到更鲁棒的语音表示。

**核心思路与方法架构：** 与最接近的纯单目标 CE 基线相比，本文的实质增量是保留 CE 的同时增加多近邻交叉熵（Multi-Neighbor Cross-Entropy，MNCE）正则项，将单点目标放宽为包含真值及其 K 个最近邻的正集合。沿一条样本追踪，输入文本经 ttsfrd 转写为音素，约 3 秒的语音提示被编码为 Nref 个提示词元，主干 Qwen2.5-0.5B 在文本与提示条件下自回归预测后续 L 个目标词元的对数几率（logit）分布。以 1 秒目标语音为例，S3 分词器每秒产生 25 帧，对应 25 个词元，WavTokenizer 对应 75 个，X-codec2 对应 50 个。近邻集合离线预计算得到，依据码本嵌入欧氏距离取前 K 小并排除自身，训练时仅从对应约 2 秒目标语音的 pstart 位置向后计算 MNCE，鼓励正集合中所有词元的对数几率高于负集合，从而在错过真值时更倾向生成近邻而非无关词元。权重 λ 控制正则强度，K = 0 且 pstart = 1 时退化为标准 CE，推理仍采用常规温度与 top-p 和 top-k 采样。

**关键实验与核心代价：** 在 LibriSpeech-PC test-clean 域内评测中，S3 分词器加 Qwen2.5-0.5B 在 960 小时训练下，引入 MNCE 后词错率（Word Error Rate，WER，越低越好 ↓）从 3.85 变为 2.49，说话人相似度（Speaker Similarity，SIM，越高越好 ↑）从 71.9 变为 72.8，自动平均意见分预测（UTMOS，越高越好 ↑）从 4.30 变为 4.32，论文报告绝对降幅为 1.36 % 与相对降幅为 35.32 %；同一系统在域外 SEED test-en 上 WER 从 4.57 变为 3.45，SIM 从 72.8 变为 73.3。数据放量至 20,000 小时后，LibriSpeech-PC test-clean 上 WER 从 2.38 变为 1.67，SEED test-en 上 WER 从 2.27 变为 1.69，SEED 上低于 F5-TTS 的 1.83 与官方 CosyVoice2 的 2.35。人工主观听测使用 50 个话语，平均意见分（Mean Opinion Score，MOS，越高越好 ↑）与相似度平均意见分（Similarity MOS，SMOS，越高越好 ↑）与客观趋势一致且均有小幅提升，而 UTMOS 仅轻微上浮。关键消融显示中等起点与中等邻域最优，X-codec2 上 pstart = 100 且 K = 3 时 WER 为 2.89，K 增至 5 时回升至 3.86，pstart 过早或过晚均收益减弱。额外代价很小，近邻集合离线预计算，训练开销可忽略，原文未报告实时率（Real-Time Factor，RTF，越低越好 ↓）或时延实测。

**适用边界与深读导览：** 结论在声学码本、语义码本与语义声学混合码本三类实现中均成立，但依赖全局预计算的固定近邻集合，未建模随音素位置、说话人与韵律变化的上下文相关可替代性，K 过大可能使发音清晰度轻微变钝并增加调参负担。论文提供音频演示页，可对照试听近邻替换与 MNCE 系统的听感差异，本文未独立验证该网页可访问性。欲深究成对比较视角下的 CE 改写、MNCE 的对数求和与 softplus 数值稳定实现及完整消融，可查阅下方方法概述与实验结果对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三类声学语义码本下MNCE一致大幅降低WER，20k小时以1.67超越170k小时官方1.69。

- 核心优势：含同骨干CE与标签平滑及官方强基线对照，并在SEED域外复现同向增益与放量保持优势。

- 主要短板：主观MOS与SMOS仅抽取50个话语且未说明听众人数、置信区间与盲测协议。

- 主要短板：等权近邻简化仅依据X-codec2在K=8时平均距离2.07与2.11的单点对比证据单薄。

- 主要短板：未提及代码与权重链接且无可验证官方资源URL，仅有未验证可访问性的演示页。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 179. [动态声源运动推理：思考模式与查询条件分离如何协同提升空间音频问答](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-132-1343ddc575/)

> 英文题目：*[Spatial Audio Question Answering and Reasoning on Dynamic Source Movements](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-132-1343ddc575/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.7/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.132/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.132.pdf)

👥 **作者与机构**

- Arvind Krishna Sridhar：Qualcomm Technologies Inc\., San Diego, CA
- Yinyi Guo：Qualcomm Technologies Inc\., San Diego, CA
- Erik Visser：Qualcomm Technologies Inc\., San Diego, CA

📌 **核心摘要**

**问题与瓶颈：** 空间音频问答（Spatial Audio Question Answering，SAQA）要求模型直接从双耳立体声推断声源运动、位置与方向变化，输入为 10 秒立体声片段，输出为是非、选择或开放式自然语言答案。与报告数值到达角与距离误差的定位评测不同，真实智能体更需要回答接近、远离或横越等关系型问题。现有端到端模型如 BAT 仅支持静态声源属性分类与有限推理，缺乏帧级轨迹建模与显式推理链，难以处理多源重叠与动态轨迹交织的复杂声场景。

**核心思路与方法架构：** 与 BAT 的静态检测思路不同，本文保留双耳编码思路但改用时间敏感的空间音频编码器输出帧级轨迹词元，经 Q-Former 投影器对齐至可思考语言模型 Qwen3-4B-Thinking，并以 LoRA 微调实现端到端联合训练。处理链路为空间合成数据生成、帧级空间编码加语言推理、查询条件时域掩蔽三部分，训练为离线端到端微调，推理为整段输入后一次性作答。训练分两阶段，先冻结编码器学习投影映射，再以 \(5\times10^{-6}\)、\(1\times10^{-4}\) 与 \(2\times10^{-5}\) 的分组件学习率联合更新编码器、投影器与语言模型，并以 1:1 均衡采样重叠与非重叠片段。面向查询的音频定位模型（Audio Grounding Model，AGM）作为推理前处理，用关键词匹配抽取问题提及事件，经阈值 0.8 与 0.3 秒中值滤波得到时间边界并置零无关波形段，无目标事件时退化为无掩蔽。

**关键实验与核心代价：** 在自建 40k 个片段与 559k 个问题的合成基准上，以 ACC 计，思考模式下真值掩蔽总体准确率为 56.1%，高于 AGM 的 55.0% 与无掩蔽的 54.3%，其中真值掩蔽下思考相对非思考提升为 2.0%，而无掩蔽下仅为 0.2%，两者交互增益为 1.8 个百分点，表明推理增益依赖分离质量。摘要另声称单事件问题下提升为 5.1%，正文是非问真值掩蔽思考达 76.3%，高于无掩蔽思考的 72.1%，而选择题 AGM 思考的 52.8% 与无掩蔽思考的 52.9% 基本持平。在真实录音 MMAU-Pro 空间子集 170 道选择题上，无掩蔽非思考配置以 57.65% 高于 Kimi-Audio-7B-Instruct 的 51.76%、Qwen2.5-Omni-7B 的 32.94% 与加权随机基线的 30.6%。单声道下混在横向与弧线子集从 51.5% 降至 37.9%，降幅为 13.6%，而距离子集单声道以 64.9% 高于立体声的 54.1%。训练耗费为 4 张 A100 数据并行 5 轮，训练时长与批量大小未说明，推理延迟与吞吐未报告。

**适用边界与深读导览：** 结论成立依赖前方半圆方位角范围、10 秒时长上限、Pyroomacoustics 中度混响合成分布及问题直接使用 AudioSet 事件原名带来的关键词匹配无误差假设，未覆盖长时轨迹、复杂弧线以外运动、强重叠下时频泄漏及转述式真实查询。时域置零无法抑制同窗重叠干扰，选择题需比较多源时掩蔽收益趋平。欲深究编码器时序改造、两阶段学习率与掩蔽质量对推理的影响，可查阅下方方法概述与实验结果及附录问答生成与评价提示。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：真值掩蔽思考总体56.1%交互增益1.8个百分点，是非问交互达4.5个百分点且紧掩蔽IoU越高准确率越高。

- 核心优势：时间敏感编码器保留帧级轨迹经Q-Former对齐思考模型，两阶段差异学习率与1比1均衡采样设计完整可核对。

- 核心优势：纯合成训练在真实MMAU-Pro空间子集170题以57.65%超越51.76%与32.94%公开模型，单声道对照证实方向推理需真双耳。

- 主要短板：查询分离依赖关键词匹配与事件原名无误差假设，转述查询未验证且时域置零无法抑制同窗重叠干扰。

- 主要短板：开放问依赖GPT-5-mini自动打分语义相关仅0.61，且BAT基线总体仅14.7%选择题仅0.3%对比强度不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 180. [GlobeAudio 以自然音频与母语复合问题评测大型音频语言模型](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1547-a0ce908fbb/)

> 英文题目：*[GlobeAudio: A Multilingual Multicultural Benchmark for Naturalistic Evaluation of Large Audio\-Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1547-a0ce908fbb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.5/10 | 清晰度 5.5/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1547/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1547.pdf)

👥 **作者与机构**

- Ryner Tan：iNLP Lab, Singapore University of Technology and Design
- Wenxuan Zhang：iNLP Lab, Singapore University of Technology and Design

📌 **核心摘要**

**问题与瓶颈：** 大音频语言模型（Large Audio-Language Models, LALMs）需直接从语音输入完成理解与回答，输入为野外采集的连续语音，输出为对内容、意图与文化含义的判断。现有评测多以英语朗读或半脚本语音为对象，仅考核转写后的词汇内容，依赖机器翻译扩展多语言而抹平文化指涉，并把任务拆解为孤立的分类或识别子任务。这种设定回避了真实部署中的三重耦合失效：背景噪声、重叠与非正式韵律使纯文本转写成为有损压缩，丢失语气、停顿与情感等副语言线索；文化典故与语用推理无法从字面还原；原子任务无法检验多步话语追踪。因此模型在结构化基准上得分虽高，面对不受控声学变异与复合推理时仍存在盲区。

**核心思路与方法架构：** 核心洞察是声学失真、文化转述失真与浅层任务设计三者耦合才是野外失效根因，因而必须让母语者基于原始野外音频直接构造复合推理题以同时保住三者。第一步采集与切分沿音频流保留真实复杂度，8 类正式与非正式查询模板每语言检索 15 个 YouTube 视频并仅保留音频，再以基于静音的切分对齐自然停顿得到 20 至 40 秒片段，全集平均 25.35 秒以兼顾话语完整性与可评测性。第二步母语撰题直击文化与推理耦合，母语者据原声的语用含义、韵律线索与本地文化背景为每片段撰写 1 道四选一问题并配 3 个声学或语义易混淆干扰项，迫使模型做多层话语追踪而非词汇匹配。第三步质检与评测封装锁定可比性，中点抽查与终审分层抽查经同语言交叉核对与多轮讨论修正金标签，最终形成 5,637 道覆盖 6 种语言的离线冻结评测集，统一以源语言模板直接输入音频或转写文本并仅以准确率判定，不做任何模型训练。

**关键实验与核心代价：** 在 GlobeAudio 全集上以准确率为指标，闭源的 Gemini 3.1 Pro 平均 82.68% 高于最强开源模型 Qwen3-Omni-Flash 的 72.11%，而其余大音频语言模型多聚集在平均 58.76% 附近且很少超过 70%，同为闭源的 Gemini 2.0 Flash 以 66.72% 仍超过多数开源模型。分语言看，英语 78.26% 与俄语 90.04% 等较高资源语言整体占优，泰语与孟加拉语对开源与级联系统更具挑战，而混码的新加坡英语在多数系统上与英语相当。关键消融显示，Qwen3-Omni-Flash 在无音频无转写的盲测下平均降至 47.20%，较音频输入下降 24.91%，仅给转写文本时平均下降 8.69%，证实转写抹掉了可用的韵律线索；把问题译为英语反而平均下降 2.11%，仅孟加拉语在英语问题下回升 4.17%，说明源语言保留了不可替代的语言文化结构。代价方面，级联的自动语音识别（Automatic Speech Recognition, ASR）转写加 Gemini 3.1 Pro 以 72.04% 接近开源最优但仍低于端到端同门模型，原文未披露可核对的推理时延、吞吐或显存数字，准确率之外亦无人工主观听测对照。

**适用边界与深读导览：** 结论成立依赖于 20 至 40 秒的 YouTube 公开音频与四选一客观评测，未覆盖长时对话、开放生成、实时交互与争议性内容，平台可索引性与版权缺失也使分布偏向合规媒体。数据集已发布于 Hugging Face，可对照音频与干扰项复核韵律与文化题的实际难度，评测细节与标注指南可查阅下文方法与实验章节中的流程图、语言构成表与主结果表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：母语者基于野外音频直接撰写复合推理题并配声学语义易混淆干扰项，保留韵律与文化线索。

- 核心优势：同一基准内统一多语言多文化自然韵律与复合任务，对照表明确既有基准仅满足部分。

- 核心优势：5637道六语言评测集已发布于Hugging Face并验证HTTP 200可访问，支持对照复核。

- 主要短板：仅报告准确率无置信区间与显著性检验，72.11%与72.04%微差不宜解读为架构优劣。

- 主要短板：终审分层500条与每语言100条存在字面算术出入且原文未解释，影响品控可核对性。

- 主要短板：未披露推理时延吞吐显存且无人工主观听测对照，工程部署价值仅为口头主张。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/datasets/iNLP-Lab/GlobeAudio> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 181. [脉冲稀疏性能否带来跨语言命令识别迁移增益](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1760-8d7bc9d8e4/)

> 英文题目：*[SpikeXL: Language\-Agnostic Spike Representations for Few\-Shot Cross\-Lingual Speech Command Recognition](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1760-8d7bc9d8e4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[关键词检测](/audio-research-portal/papers/?concept=task.keyword-detection)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[脉冲神经网络](/audio-research-portal/papers/?concept=method.spiking-neural-network)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.5/10 | 实验充分 6.6/10 | 清晰度 5.8/10 | 影响力 5.6/10 | 开源 0.0/10 | 可复现 7.9/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1760/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1760.pdf)

👥 **作者与机构**

- Vu Son Tung：机构信息未能从会议 PDF 纯文本可靠映射
- Minh\-Thuan Bui：机构信息未能从会议 PDF 纯文本可靠映射
- Duc\-Tho Mai：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 在多语言边缘设备上部署语音指令识别，要求模型同时满足低能耗与跨语言迁移，而主流路线难以兼顾。自监督大模型依靠稠密浮点激活实现跨语言迁移，能耗远超可穿戴与物联网预算。脉冲神经网络（Spiking Neural Networks, SNNs）以稀疏二值脉冲通信节能，但既有语音脉冲模型均为单语，对跨语言泛化缺乏研究。论文假设语言表层差异多表现为低幅高频细微模式，易被发放阈值抑制，而与音节起始、核心与结尾对应的粗粒度脉冲簇保留可迁移的指令结构，但该机制是否成立尚需检验。

**核心思路与方法架构：** 与最接近的单语脉冲 Transformer 基线 SpikCommander 相比，SpikeXL 保留多视角脉冲注意力编码器，作者声明不作架构新颖性主张，增量在于引入面向发放率嵌入的跨语言对比对齐，并以受控替换与阈值扫描检验稀疏的作用。一条 1 秒指令先提取 80 维对数梅尔谱，窗长 25 ms，跳长 10 ms，再按 4 帧切块并投影至 256 维，经 4 个时间步的泊松率编码形成二值脉冲张量。6 层 Spike-MTSA 块各含局部窗与全局跨步双视角，查询、键与值均经可学习衰减的漏整合发放（Leaky Integrate-and-Fire, LIF）神经元生成，以逐元乘代替点积注意力并经发放门控融合。脉冲时间池化先对时间维平均得到发放率图，再经发放层与块平均得到 256 维指令嵌入，线性头输出指令对数几率。训练先在英语上训练编码器，再用每种目标语言 115 个标注样本做脉冲空间对比对齐，测试时冻结编码器，仅用余弦距离做 k 近邻分类，全程为离线评测，未主张流式或严格因果。

**关键实验与核心代价：** 在 12 种语言的 Speech-MASSIVE 上，以冻结编码器与每种语言 115 个支撑样本做 5 近邻分类，SpikeXL 宏平均准确率为 78.5 ± 1.51%，高于参数、数据与目标均匹配的 ReLU 基线的 69.5 ± 1.00%，Welch’s t = 8.61，p = 0.0018。在英语 GSC-v2 上源语言准确率为 92.8%，低于更大单语脉冲模型的约 95% 以上，作者明确不以单语最优为目标。阈值扫描显示迁移在 Vth = 1.25 处达到 79.6% 峰值，两侧下降，而源语言准确率随稀疏单调下降，源准确率与激活密度相关为 r = 0.79，迁移与密度相关仅 r = -0.07。消融中去掉对比对齐使跨语言语义相似度从 0.912 降至 0.721，LIF 换 ReLU 降至 0.763。能耗以解析突触操作估算为每次推理 45M SOPs 与 0.35 mJ，约为同容量稠密模型 1.54 mJ 的 4.4 倍能量缩减，但在单张 RTX 4090 上实测延迟慢 4-5 倍，作者说明该收益依赖未实际测试的事件驱动硬件。

**适用边界与深读导览：** 结论仅限于封闭词汇孤立指令在 12 种已评测语言上的少样本迁移，不覆盖连续语音、开放词汇、远场噪声及极低资源与无文字语言，除越南语外未覆盖声调语言，且标签映射中两对近似对应与三种子方差估计均限制解读。论文未提供音频演示页，效率为投影而非实测。欲深究发放动力学与对比目标形式，可查阅下文方法概述中对 LIF 更新与脉冲空间对比对齐损失的展开。欲核对迁移与源语言分离的证据，可查阅实验结果中阈值扫描与消融表的对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：参数数据目标匹配下SpikeXL以78.5±1.51%超越ReLU基线69.5±1.00%且区间分离，Welch检验显著。

- 核心优势：阈值扫描显示迁移在Vth=1.25达79.6%峰值且与源准确率反向变化，提供稀疏作用的受控证据。

- 核心优势：直接消融显示去SCA使CLSS从0.912降至0.721且LIF换ReLU降至0.763，定位组件贡献。

- 主要短板：缺强多语言编码器同协议冻结k-NN对比，Whisper等仅作能耗参照无法定位迁移水平。

- 主要短板：表4六种语言以—占位不可核对且宏平均不等于可见列平均，限制逐语言验证。

- 主要短板：能耗为解析投影未获神经形态硬件且GPU实测更慢，效率收益依赖未测试硬件。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 182. [声音去哪了：音频语言模型声学信息丢失的阶段定位](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-183-3f5016d3e5/)

> 英文题目：*[Where Does the Sound Go? Tracing Acoustic Information Loss in Audio\-Conditioned LLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-183-3f5016d3e5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.4/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.183/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.183.pdf)

👥 **作者与机构**

- Song\-ha Jo：Seoul National University
- Sehyun Lee：KAIST
- Soyoon Kim：NAVER Cloud
- Jaesik Choi：KAIST
- Sanghyuk Choi：NAVER Cloud

📌 **核心摘要**

**问题与瓶颈：** 音频条件语言模型把 16 kHz 至 48 kHz 采样的语音、环境声与音乐波形经音频编码器与对齐投影器送入大语言模型，再生成转写文本、情绪标签或声音描述。现有系统常被指只转写不倾听，即依赖词序列内容而低估韵律、情绪、说话人风格与非语音线索，主流怀疑指向语音识别监督的 Whisper 前端会在到达语言模型前丢弃副语言信息。该归因未经系统验证，重建类神经编解码器能否保留波形细节并改善下游行为，仍需在同一语言模型与训练流程下对照检验。

**核心思路与方法架构：** 本文增量不是提出新编码器，而是把编码器替换当作诊断性反事实，在共享 Qwen3.5-4B 链路下逐阶段追踪信息去向。以 1 秒语音为例，波形先经冻结编码器变为连续隐序列，再经 4 层因果 Transformer 投影器映射到 2560 维语言嵌入空间，拼接到音频占位处输入大语言模型，最后由输出投影矩阵经对数几率映射为选项字母。分析沿编码器、投影器与语言模型层 L0 至 L31 用相同目标做线性探针与说话人与文本几何比，并在冻结编码器、投影器与语言模型全栈条件下只更新对应选项字母的约 10k 至 26k 个标量，全程采用贪婪解码与统一分词及文本归一化以直击读出根因。

**关键实验与核心代价：** 在共享链路、贪婪解码且统一评测代码与文本归一化下，以 LibriSpeech 与 GigaSpeech 为评测设置的 WER（词错率，↓）对比中，最强可比基线 Whisper-Small 为 7.05，低于 Whisper-Tiny 的 8.84；在以 MELD 与无泄漏 IEMOCAP Session 5 为评测设置的 macro-F1（宏平均 F1，↑）对比中，Whisper-Small 为 0.462，高于 Whisper-Tiny 的 0.444，重建前端 EnCodec 则分别仅为 20.80 与 0.393，说明替换编码器并未缓解低估。在 15 个分类任务上，Whisper-Small 在 NSynth 的探针准确率（ACC（准确率），↑）为 97%，而多项选择问答仅为 14%，差距达 83 个百分点，最终层仍保持高探针精度。仅更新输出投影字母行平均恢复 30 至 42 个百分点，词汇限制基线平均仅变化 0.23 个百分点且字母发射率平均为 98.5%，低秩适配微调语言模型内部增益有限，诊断代价仅为 200 步全批量 Adam 对少量标量的冻结推理式更新，无需重训编码器与语言模型主体。

**适用边界与深读导览：** 结论仅在 4B 级指令模型、多项选择问答分类格式与受控说话人与文本配对几何条件下成立，未覆盖生成式转写与自由描述的读出行为，也未控制编码器容量与数据差异并纳入自监督编码器。深读可对照正文逐层探针与几何分析、音频效应与输出投影干预及附录对数几率透镜与跨语言模型验证，逐段核对探针上限与因果证据的分工。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在共享链路与统一评测下对比5个编码器，Whisper仍全面领先，重建前端未带来补偿，阴性结果扎实。

- 核心优势：逐层探针与几何比显示最终层仍高可恢复而问答低达83个百分点差距，确立表征存在但未被使用的分离格局。

- 核心优势：冻结全栈仅更新字母行平均恢复30至42个百分点而词汇掩码仅0.23个百分点，因果对照严密。

- 主要短板：原文未报告置信区间与显著性检验，200样本音频效应子集与约160条WU拟合存在小样本过拟合风险。

- 主要短板：跨编码器排序为端到端比较而未控制容量与预训练差异，且未纳入自监督编码器，归因强度受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 183. [音节先验能否成为德语语音识别的竞争性输出单元](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2033-959028dc16/)

> 英文题目：*[Phonologically Informed Tokenization for German Speech Recognition: A Cross\-Domain Study](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2033-959028dc16/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.4/10 | 技术严谨 7.4/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2033/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2033.pdf)

👥 **作者与机构**

- Christopher Witzl：Technische Hochschule Nürnberg Georg Simon Ohm, Nürnberg, Germany
- Tobias Bocklet：Technische Hochschule Nürnberg Georg Simon Ohm, Nürnberg, Germany
- Korbinian Riedhammer：Technische Hochschule Nürnberg Georg Simon Ohm, Nürnberg, Germany

📌 **核心摘要**

**问题与瓶颈：** 德语形态丰富且复合构词能产，同时存在显著的方言发音差异，现有端到端语音识别多沿用数据驱动的子词切分或继承自预训练模型的多语言字符表，两者均与音系无关。前者把字符 n 元当作合并候选而不顾音节与词素边界，后者把每种文字的每个字符当作独立单元而将词级结构留给声学编码器。分词器一旦固定，便决定网络可输出的字符串集合、连接时序分类目标每词需对齐的单元数，以及在训练未见词形上的退化方式。论文将输入限定为 16 kHz 单声道德语语音，输出为德语正字法文本，并设置方言语音变异与自发口语词汇变异两条正交偏移轴。评测以词错率（WER，越低越好 ↓）与字符错率（CER，越低越好 ↓）为主，音素轨道另用音素错率（PER，越低越好 ↓）。

**核心思路与方法架构：** 与最接近基线的实质增量在于固定声学编码器、训练数据与训练计划，仅改变输出端分词器，从而分离分词效应。以示例词 Unterhaltung 为例，其正字法长 12 字符，含 4 个规范音节 un-ter-hal-tung，对应 X-SAMPA 转写 ?Un-t6-hal-tUN，沿单条样本可见不同切分做出不同边界选择。多语言字符清单 OMNI-VOCAB 输出 12 个词元，数据驱动的 German-BPE-512 输出 5 个词元 un | ter | hal | t | ung，音节保护的 SYLLABLE-512 输出 4 个词元并完整复原 4 个音节，跨音节合并的 MULTISYL-512 则输出 6 个更细的语音簇。骨干为 Omnilingual ASR wav2vec 2.0 编码器，覆盖 300 M 全 31 种分词器与 1 B 9 种分词器子集，含 13 种正字法分词器与 18 种音素轨道分词器，词表从 43 至 10,288 词元。训练采用 SentencePiece BPE 在 512 / 1024 / 2048 三档匹配词表，Pyphen 基于 Knuth-Liang 规则预切分并以用户自定义符号保护音节边界，音素轨道经 Phonetisaurus 联合序列 WFST 与 MaryTTS 德语发音词典生成规范 SAMPA。所有运行共享相同音频顺序与 20 k 更新步，CTC 头为单层线性映射并采用贪心解码且不接外部语言模型，编码器在主实验不冻结，以隔离编码器加分词器头本身的声学比较。

**关键实验与核心代价：** 域内 CV 加 SWC 测试集共 24,604 条，300 M 下 German-BPE-512 的 WER 为 14.93%，SYLLABLE-512 为 15.16%，OMNI-VOCAB 为 15.64%，三者置信区间大幅重叠，CER 最优为 OMNI-VOCAB 的 6.09%。放大至 1 B 后 OMNI-VOCAB 以 WER 11.65% 反超 German-BPE-512 的 14.34%，SYLLABLE-512 为 12.27%。方言自发语音 RVG 1 共 442 条，ORT 层 MULTISYL-512 的 WER 为 35.75%，低于 OMNI-VOCAB 的 36.83%，差异为 -1.1 个百分点，95% 区间为 [-2.0, -0.2]，p 为 0.019，处于每数据集 Bonferroni 阈值约 0.017 的边界，而 TR2 层两者为 45.62% 对 45.35%，p 为 0.518，不显著。自发词汇 Verbmobil 德语子集约 13,600 条，ORT 层 SYLLABLE-512 的 WER 为 21.27%，低于 OMNI-VOCAB 的 22.16% 与 German-BPE-512 的 25.47%，CER 最优为 SYLLABLE-1024 的 13.51%。最显著代价是词表增大后优势反转，在 RVG 1 上 SYLLABLE 相对 German-BPE 从 512 词元时的 -8.5 个百分点变为 2048 词元时的 +1.5 个百分点，在 Verbmobil 上从 -4.2 个百分点变为 +1.4 个百分点，交互对比分别为 +10.0 与 +5.6 个百分点，p 均小于 0.001。音素轨道 17 个收敛模型的 PER 集中在 17.46% 至 20.04%，43 词元的 phone-char-raw-v2 为 18.05%，1024 词元的 phone-bpe-v2-1024 为 17.46%，而 3840 词元模型为 40.79% 且未收敛。混淆分析显示所有分词器共享相同的功能词双向替换，表明编码器决定误差拓扑，分词器仅再分配误差数量。

**适用边界与深读导览：** 结论成立前提是德语、961 小时训练混合与 1 B 延续训练检查点，TR2 方言转写层与 CER 排序下音节优势减弱或反转，且未覆盖方言加协商的复合偏移、噪声鲁棒性与语码转换。音素轨道输出为音素序列，实际部署仍需音素到字素解码器，第二骨干 mHuBERT-147 在 95 M 下复现了粒度匹配对比与 RVG 1 交互方向，但 Verbmobil 交互方向随编码器容量变化。论文中未提及可试听演示页。欲深究词表与族系交互可查下方实验结果表格与原文第 4.5 节，欲核对误差机制可查第 4.6 节混淆分析与附录 B 对齐示例，欲复现词元预算可查附录 C 目标词元统计与附录 A 第二骨干复现。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：固定编码器、训练数据与20k更新音频顺序仅改变分词器，31种300M与9种1B对照有效分离分词效应。

- 核心优势：报告10000次配对自助95%区间与Bonferroni校正，交互对比C2达+10.0与+5.6个百分点且p均小于0.001。

- 核心优势：以95M mHuBERT-147第二骨干复现C1与C3方向，并以18路音素混淆分析揭示编码器主导误差拓扑。

- 主要短板：方言ORT领先-1.1个百分点p为0.019处于Bonferroni阈值0.017边界，且TR2的p为0.518不显著CER最优仍为基线。

- 主要短板：结论限于德语961小时与1B延续检查点，跨域落后外部基线5至20个百分点且C2方向依赖编码器容量。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 184. [全能模型能想象下一刻吗：下一场景预测的诊断基准解读](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2199-55a5689040/)

> 英文题目：*[Can Omni\-models Imagine the Future? A Diagnostic Benchmark for Multimodal World Modeling](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2199-55a5689040/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 6.1/10 | 清晰度 6.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2199/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2199.pdf)

👥 **作者与机构**

- Junyeob Kim：Seoul National University
- Jihwan Kim：KAIST AI
- Minha Jhang：Seoul National University
- Sungwook Jeon：NAVER Cloud
- Hwiyeol Jo：NAVER Cloud
- Jeonghoon Kim：KAIST AI；NAVER Cloud
- Sang\-goo Lee：Seoul National University
- Joosung Lee：NAVER Cloud

📌 **核心摘要**

**问题与瓶颈：** 输入为包含已观察视频段、同步音频流与文本指令的多模态上下文，输出为紧邻未来的场景状态，需以文本预测为中介再合成为未来图像与语音。现有全模态模型评测多聚焦静态观察的感知与选择题等文本代理，即使能给出看似合理的文本预报，也可能在物理、逻辑与社会约束下丢失时空连续性与跨模态一致性。图 1 左侧 Previous Benchmarks 面板以选择最佳视频描述为例，右侧 Ours 面板要求预测紧邻未来，其中紫色双向箭头上方 Quite confusing 旁粉色碎块图为模型预测，箭头下方绿色评价条上方标注 Ground Truth 的白色粉尘迸溅压机图为真值，两者不可互换。

**核心思路与方法架构：** 核心直觉是把下一场景预测形式化为可诊断的近未来状态预测，并以解耦的文本中介实现替代不稳定的端到端视频到视频映射，从而分离语义预见与合成实现。单条样本先经多阶段人工筛选为高精度实例，OmniNSP 共保留 300 个样本，覆盖物理、逻辑与社会三支柱。第一阶段生成结构化场景描述与音频脚本以检验因果预见，第二阶段以上下文末帧与场景描述为条件合成单张未来图像，并以原生文本转语音能力合成脚本，支持零样本语音克隆时以短上下文音频保持说话人。冻结生成器对照将各模型原始描述与同一上下文帧送入同一冻结图像生成器重评，以分离预测与实现效应。

**关键实验与核心代价：** 在 300 个样本的主基准上，Gemini-2.5-flash 的场景描述因果连贯性为 1.60 [1.54,1.66]，高于次优的 Uni-MoE-2.0 的 1.43 [1.35,1.51]，观察场景一致性与文本图像对齐亦领先最强可比基线 Qwen-3。语音实现侧以词错率（WER，越低越好 ↓）衡量脚本保持，Gemini-2.5-flash 为 11.69，低于 Qwen-3 的 20.21、Uni-MoE-2.0 的 35.00 与 Ming-flash-omni 的 39.79；语音自然度代理指标 UTMOS（越高越好 ↑，类平均意见分 MOS 量表 1–5 分）为 3.50，与 Qwen-3 的 3.50 持平。冻结生成器后相对 Gemini 的一致性差距从 0.27–0.64 收窄到 0.02–0.08，其中 Qwen-3、Uni-MoE-2.0 与 Ming-flash-omni 分别提升 0.25、0.55 与 0.56，而 Gemini 变化为 +0.00，说明大部分视觉差距来自各家实现栈而非纯文本预见。本工作为免训练诊断评测，主要代价是高精度人工筛选与两阶段合成加 LMM 裁判评分的推理开销，未披露训练与部署成本。

**适用边界与深读导览：** 结论成立于经人工核验的即时延续、单帧代表未来与以语音为中心的音频评测，以及 4 个可统一零样本评测的基线范围内，未覆盖连续视频生成、任意环境声合成与快速变化的模型全集。深究形式化定义可查第 2 节，管线与三支柱划分可查第 3 节与附录 A，分阶段指标与冻结对照细节可查第 4 节与附录 C 至附录 F，人机一致性与评分标准可查第 5 节与附录 E。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：三阶段半自动人工时序定位与多轮审查保留300个高精度即时延续实例并保留段级时间戳与稠密视觉描述。

- 核心优势：冻结生成器对照将视觉一致性差距从0.27–0.64收窄至0.02–0.08并以成对自助区间验证实现栈归因。

- 核心优势：全基准报告95%自助置信区间、千次重采样稳健性与60样本三专家盲评人机一致性Spearmanρ0.85与成对95.0%。

- 主要短板：语音自然度仅以UTMOS神经代理指标报告，未提供人工MOS听众数、样本量、置信区间与盲测协议而缺少主观听测对照。

- 主要短板：基准仅含300个人工核验实例并聚焦单帧未来与语音中心合成，冻结结论仅成立于单次共享生成器与重评法官下。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 185. [主动取证的多智能体跨视频推理与脚本模拟强化学习](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2294-9d4e773e6e/)

> 英文题目：*[AgentCVR: Active Multi\-Agent Cross\-Video Reasoning via Script\-Simulated Reinforcement Learning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2294-9d4e773e6e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2294/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2294.pdf)

👥 **作者与机构**

- Yilun Qiu：Xiaohongshu Inc\.
- Jiahe Wang：Xiaohongshu Inc\.；Tsinghua Shenzhen International Graduate School, Tsinghua University
- Cilin Yan：Xiaohongshu Inc\.
- Jiayin Cai：Xiaohongshu Inc\.
- Xiaolong Jiang：Xiaohongshu Inc\.
- Yao Hu：Xiaohongshu Inc\.
- Chun Yuan：Tsinghua Shenzhen International Graduate School, Tsinghua University

📌 **核心摘要**

**问题与瓶颈：** 跨视频推理要求系统以 1 条文本查询 q 与 N 个独立未对齐视频流 N ≥ 2 为输入，每个视频包含视觉帧与音频轨，输出与分散在多视频中的稀疏证据一致的答案。现有主流单遍路线把全部候选视频均匀采样后编码进固定长度共享上下文并一次生成答案，长视频压缩会淹没稀有但关键的线索，模型只能基于部分接地不充分的观察推理，在需要精细定位与比较的时间和跨视频查询上出现证据归因弱与比较不可靠。

**核心思路与方法架构：** 与最接近的单遍 Qwen3-VL 基线相比，实质增量是把上下文压缩改为轻量主控智能体驱动的多轮主动取证，并用脚本模拟强化学习优化取证策略，视觉与音频感知模块保留并冻结。主控为 Qwen3-VL-4B 或 Qwen3-VL-8B 思考模式，视觉为同规模 Qwen3-VL，音频为 Whisper large-v3。沿 1 条烹饪实例看，查询要求定位 Video 2 中与 Video 1 74 秒至 89 秒功能等价的步骤，主控先调视觉智能体摘要两视频全长流程，再聚焦参考区间确认剥虾切片动作，再调音频智能体检索对应字幕以缩小搜索窗，再在 Video 2 候选窗内由粗到细定位得到 85.88 秒至 105.24 秒。训练时大语言模型按结构化模板生成语义脚本 Wscript，轻量 Qwen3-4B 模拟器按脚本切片返回文本观察，无证据区间明确返回无显著动作，群组相对策略优化只更新主控策略。推理时同一策略直接调用真实视频工具，最多 20 轮，温度 0.0，历史记录逐轮追加动作与观察对。

**关键实验与核心代价：** 在 CrossVid 基准上评估，该基准含 5331 个视频与 9015 个问答对，平均每查询需处理 770 秒视频内容，指标为准确率，数值越高越好。同一原表内总体平均显示，AgentCVR-8B 为 41.85%，高于开源单遍最强 Qwen3-VL-32B 的 38.37%，但低于闭源前沿 Gemini-2.5-Pro 的 49.63%，其中烹饪比较 CC 为 70.71% 高于 Gemini-2.5-Pro 的 68.70%，功能步骤对齐 FSA 为 16.63% 高于 Gemini-2.5-Pro 的 13.40%，程序排序 PSS 为 30.41% 则明显低于 Gemini-2.5-Pro 的 78.20%。消融显示 8B 单遍基线 29.47% 经多智能体零样本升至 37.20%，再经脚本模拟强化学习升至 42.03%，该 42.03% 为 Table 2 报告值，与 Table 1 的 41.85% 存在表间出入，仅视觉为 36.07% 而仅音频在含音频子集上仅 14.56%。模拟器把单次调用延迟从真实环境的 8.6 秒降至 1.7 秒与从 7.3 秒降至 1.6 秒，推理平均 16.7 轮与 355.2 帧，高于单遍的 1 轮与 256 帧，存在多轮延迟代价。原文未提供可核对的人工听测，开放式问答仍以准确率报告。

**适用边界与深读导览：** 结论成立前提是查询证据分散在多视频且可经视觉与字幕文本定位，对单视频密集推理或无字幕音频缺失场景覆盖不足，多轮交互会带来高于单遍的延迟与指令漂移风险。论文未提供音频演示页，深究部分可观测马尔可夫决策过程形式化与群组相对策略优化目标见方法形式化小节，取证轨迹与失败分类见定性案例与附录，消融细分与帧轮统计见实验与附录表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：主控POMDP多轮主动取证与脚本模拟GRPO训练范式完整形式化且模拟保真达83.9%与87.4%。

- 核心优势：AgentCVR-8B总体41.85%超越开源32B单遍38.37%且CC与FSA超越闭源对照，直接消融验证增益。

- 主要短板：Table1与Table2对8B总体平均分别报告41.85%与42.03%且4B分项均值存在算术出入未解释。

- 主要短板：开放式问答仍以准确率报告且未提供可核对人工听测，评测口径支撑不足。

- 主要短板：多轮推理存在指令漂移与过早闭合且平均16.7轮延迟高于单遍，部署代价明确。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 186. [多轮持续交互为何比扩展模态更难](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2467-c11af76ebd/)

> 英文题目：*[Multi\-turn Conversational AI from Text to Multimodal Interaction: Data, Models, Evaluation, and Open Challenges](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2467-c11af76ebd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review) → [系统综述](/audio-research-portal/papers/?concept=method.systematic-review)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.0/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：综述

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2467/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2467.pdf)

👥 **作者与机构**

- Syeda Faiza Ahmed Sara：Qatar Computing Research Institute, Qatar
- Zien Sheikh Ali：Qatar Computing Research Institute, Qatar
- Hunzalah Hassan Bhatti：Qatar Computing Research Institute, Qatar
- Firoj Alam：Qatar Computing Research Institute, Qatar
- Shammur Absar Chowdhury：Qatar Computing Research Institute, Qatar

📌 **核心摘要**

**问题与瓶颈：** 本文面向总轮数 T 大于 1 的会话级多轮对话，输入覆盖文本、语音、图像与有时视频，输出包括文本回复、语音回应与工具动作，中间需维护累积对话上下文、跨模态上下文与外部知识状态。现有主流路线把全部历史拼接为扁平上下文送入大语言模型（LLM，大语言模型），导致跨轮引用丢失、指令遗忘、视觉接地衰减与工具状态错位，在口语中还叠加识别误差传播、打断处理与响应时序失配。根因在于持久记忆、跨轮接地、全双工交互与文化适配缺乏显式建模，单纯扩大上下文窗口与增加模态并未自动带来会话级连贯。

**核心思路与方法架构：** 核心洞察是以完整会话而非单轮为分析单元，用数据、建模、训练与评测视角统一文本对话、语音原生系统、多模态与全模态系统及工具智能体，才能暴露扁平历史与单轮评分的失效。沿一条用户澄清目标、修订请求、切换话题并引入新证据的会话，分析以会话形式化追踪每轮用户输入、系统回复与累积上下文、多模态上下文与外部状态的保留、更新或遗忘。数据层按 PRISMA-ScR 检索约 4K 篇文献并精读 200 篇，区分文本、语音、视觉视频与工具调用四类资源与轮数、评测协议差异。建模与训练层对比离散语音单元与音频 Token、流式双工与 Thinker–Talker、共享 Token 化与模态专用编码器等分工，区分冻结 LLM 主干只训练语音输入输出模块与联合建模语音与系统输出的边界，并保留离线与流式约束，直指长会话记忆管理与推理代价问题。

**关键实验与核心代价：** 评测梳理覆盖表层与任务型、会话级、智能体与语音双工多族，原文以 BLEU、ROUGE 与 Slot-F1 所含 F1 为代表说明表层与任务型指标的局限，指出其只评单句 n-gram 重合或槽位填充而难测跨轮记忆与会话连贯。在同一附录基准总览框架下，以轮数同列直接对照最接近的两项文本多轮基准，MT-BENCH 为 2 轮，MT-BENCH-101 为 3 轮，后者高于前者，该对照与上文对单轮指标难测长程连贯的判断一致。作为综述梳理，本文未训练新模型且未做新受控实验，未在同一数据集下报告新方法成对优于基线的效果增益。主要代价是全量历史引入检索噪声与长会话推理成本，工具调用可能带来不可逆副作用，合成数据在扩大覆盖的同时可能传播生成器偏差。

**适用边界与深读导览：** 结论在英语文本与图像多轮范围内证据较足，在口语长时记忆、流式视频、工具状态追踪、多语言方言与文化语用等条件下覆盖不足，不适用于跨会话长期个性化与连续感知的部署断言。需深究会话形式化假设、记忆与接地机制分类及多族评测定义与局限的读者，可查阅下方方法概述与架构、评测体系与挑战章节的对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：以完整会话D形式化与交互深度模态复杂度文化多样性三轴统一文本语音视觉与工具智能体的比较框架。

- 核心优势：按同一盘点口径量化英文独占43/52与文本单模32/53及口语8个视频6个落差，使资源缺口可核对。

- 核心优势：系统对照MT-Bench2轮到SOTOPIA20轮以上等多族基准轮数与LLM评判混合协议，揭示会话级连贯缺统一口径。

- 主要短板：文化块5个条目中4个为单轮却用作多轮文化迁移基线，持续多轮文化检验依据弱且外推受限。

- 主要短板：论文明确承认文献增长快部分新资源可能未纳入，且宽泛类别可能掩盖架构训练部署与评测差异。

- 主要短板：全量历史检索噪声长会话推理成本与工具副作用等代价讨论缺乏端到端延迟吞吐RTF与硬件规格实测支撑。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 187. [语音摘要标记如何让大语音语言模型听懂十分钟长音频](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-250-db3ca5c1f3/)

> 英文题目：*[Speech\-XL: Towards Long\-Form Speech Understanding in Large Speech Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-250-db3ca5c1f3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[指令微调](/audio-research-portal/papers/?concept=method.instruction-tuning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.250/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.250.pdf)

👥 **作者与机构**

- Haoqin Sun：TMCC, College of Computer Science, Nankai University；Alibaba Group
- Chenyang Lyu：Alibaba Group
- Shiwan Zhao：TMCC, College of Computer Science, Nankai University
- Xuanfan Ni：Alibaba Group
- Xiangyu Kong：Alibaba Group；University of Exeter
- Longyue Wang：Alibaba Group
- Weihua Luo：Alibaba Group
- Yong Qin：TMCC, College of Computer Science, Nankai University

📌 **核心摘要**

**问题与瓶颈：** 面向 1 分钟至 10 分钟长语音的端到端理解需要从连续声学特征直接得到转写、推理与说话人属性等文本结论。现有大语音语言模型多限于 30 秒以内短片段，根本原因在于语音帧率远高于文本且相邻帧高度冗余，Transformer 自注意力呈序列长度二次复杂度，键值 (key-value, KV) 缓存随长度线性增长，导致显存与时延难以承受。若退回先转写后接文本大模型的级联路线，中间文本会丢弃情感、韵律与环境等副语言线索，而直接利用连续特征或离散音频词元的端到端模型仍基于稠密高分辨率序列，长时建模依然未解决。

**核心思路与方法架构：** 与保留全部适配器词元的无压缩上界模型相比，实质增量是在大语言模型 (Large Language Model, LLM) 中引入可学习的语音汇总令牌 (Speech Summarization Token, SST)。Whisper-small 编码器输出经双适配器桥接后形成稠密语音词元序列，论文将其切分为长度为 512 的区间，每隔 α 个语音词元插入 1 个 SST，α 取 2、4、8 等压缩比。模型顺序编码各区间，编码完成后仅保留 SST 在每一层的 KV 状态并卸载原语音词元的 KV 状态，后续区间只以累积 SST 状态为代理进行条件计算，从而缩短有效序列并保留语义与副语言信息。语义适配器为 2 层卷积下采样 4 倍加 2 层线性映射，声学适配器为带 64 个可训练查询向量的 2 层 Q-former，主干为 Qwen2.5-7B-Instruct 模型，训练分三阶段并在第三阶段用由易到难的课程学习先学低压缩再学高压缩，直击冗余 KV 与注意力稀疏的根因。

**关键实验与核心代价：** 在 1 分钟至 5 分钟的 AudioMarathon 基准上，Speech-XL 总体得分为 48.9 分，低于 Qwen2.5-Omni-7B 模型的 70.5 分，也低于同骨干无压缩上界模型的 51.6 分，作者将其归因于约 10,000 小时与数十万至数百万小时预训练数据量的差距而非压缩损失。聚焦人类语音时语音内容抽取得分为 67.6 分，与上界仅相差 1.2%，说话人信息建模与上界仅相差 1.4%，在 4× 统一压缩比下语音内容抽取为 67.4 分，高于平均池化的 62.8 分和相似度剪枝的 62.3 分，总体 48.3 分与上界 51.6 分差距最小。长语音域内词错率 (word error rate, WER) 越低越好，Speech-XL 为 11.4，低于 Whisper 模型的 17.0，接近上界的 11.0。10 分钟推理时前向计算量仅约为竞品的 60%，内存增长平滑而非阶跃式。课程消融中完整模型总体 48.9 分，高于固定 8× 训练的 47.5 分和无课程的 48.4 分，但 16× 未微调直接外推时自动语音识别显著下降，表明极高压缩仍以细粒度声学损失为代价。本任务为理解而非生成，故无人工主观听测及 UTMOS 等神经代理指标对比。

**适用边界与深读导览：** 结论成立前提是以英语人类语音为主且覆盖转写与说话人等任务，对训练未覆盖的非语音事件、音乐与声景分类较弱，总体排名第八而剔除未覆盖类别后升至第六，多语言、代码转换、低资源与流式场景尚未验证。深读时可对照下方方法概述理解区间划分与 KV 卸载公式，对照实验结果核对压缩与课程消融表以及效率曲线，从而判断高压缩在自身长语音任务中的取舍。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以512长度区间划分与SST交错插入及KV卸载公式实现可学习的键值空间压缩，直击帧冗余与注意力稀疏根因。

- 核心优势：在4×统一压缩下语音内容抽取67.4分高于平均池化62.8分和相似度剪枝62.3分，且总体与上界差距最小。

- 核心优势：完整课程总体48.9分高于无课程48.4分和固定8×训练47.5分，并设同骨干无压缩上界51.6分以分离压缩损失。

- 主要短板：域内LongSpeech词错率对比中本文模型经该数据微调而多数基线为零样本，公平性受限原文已明确披露。

- 主要短板：整体为离线区间顺序编码未提流式因果约束，效率仅相对计算量与显存趋势而无实测RTF与延迟吞吐条件。

- 主要短板：总体48.9分低于Qwen2.5-Omni-7B的70.5分达21.6分，非语音音乐声景弱且仅英语多语言流式未验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 188. [编码器树如何一次译出多语：共享表示与并行解码的得失](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-434-fc05e160d6/)

> 英文题目：*[Transformer\-Encoder Trees for Efficient Multilingual Machine Translation and Speech Translation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-434-fc05e160d6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[CTC](/audio-research-portal/papers/?concept=method.ctc)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 5.5/10 | 实验充分 6.9/10 | 清晰度 5.4/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.434/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.434.pdf)

👥 **作者与机构**

- Yiwen Guan：Worcester Polytechnic Institute
- Jacob Whitehill：Worcester Polytechnic Institute

📌 **核心摘要**

**问题与瓶颈：** 本文研究从 1 种英语源同时向多语种目标实时翻译的一对多任务，输入为英语文本或英语语音转写，输出为 8 种或 11 种目标语言文本或离散语音单元。主流一次一语的自回归编码器解码器路线为每种语言重复完整解码，完全忽视罗曼斯语族与日耳曼语族等亲缘关系，计算随语言数线性增长并存在串行瓶颈。非自回归基线虽可并行解码，却因目标词条件独立假设与 CTC 单调对齐假设难以处理翻译中的词序重排，独立建模仍有冗余。低资源语言如罗马尼亚语与瑞典语数据稀少，单独建模质量更易受损。

**核心思路与方法架构：** 与最接近的每语独立编码器基线相比，本文保留 Transformer 编码器层而改用语系树重排共享，将公共层、语族分支、子分支与语种叶节点组织为单次前向同时生成全部语言的编码器树，并以 CTC 贪婪解码替代自回归解码。以 1 条英语句为例，输入在随机插入填充符后经 768 维、6 头、2048 维前馈的公共层 Common1 与 Common2 得到共享表示，再分流至日耳曼分支与罗曼斯分支及更细子分支，最后由各语种叶节点经线性层与 CTC 折叠去重去空白输出目标句。语音链路先由 ASR 得到英语转写再送入同一树，对比了非自回归 Wav2Vec2 与自回归 Whisper，语音到语音时树直接预测离散语音单元并由 HiFi-GAN 声码器合成波形。训练时按小批量轮流更新共享层与当前语种叶节点，推理时复用树上激活一次生成全部语言，整句离线前向而未说明严格因果流式约束，直击跨语言冗余与串行解码根因。

**关键实验与核心代价：** 在 Multi30K 的 8 语言英语到多语任务上，TET 平均 SacreBLEU（↑）为 42.0，高于随机树 TET-Rnd 的 40.3，低于每语独立 TEnc/lang 的 43.6 与全共享 TEnc/all 的 42.4。在 Tatoeba 的 11 语言任务上，TET 平均 SacreBLEU（↑）为 21.9，高于 TEnc/all 的 18.4 但低于 TEnc/lang 的 22.7。语音到文本级联在 4392 条话语子集上，Wav2Vec2 large 平均 SacreBLEU（↑）为 26.0，低于 Whisper small.en 的 26.8，而 RTFx（逆实时系数，越高越好 ↑，音频时长除以处理时间）为 158.9，高于 Whisper small.en 的 24.8。树拓扑消融中 TET 的 BLEU（↑）为 25.06，超过 101 种树中 96% 的采样树并排名第 4。效率代价上 8 语言同时翻译总参数从 288 M 降至 97 M，减少 66%，总计算从 26.8 GFLOPs 降至 10.7 GFLOPs，降低 60%，语音到语音平均 WER（词错率，越低越好 ↓）为 79.8% 且平均 ASR-BLEU 为 20.3，表明该分支尚未实用。

**适用边界与深读导览：** 结论成立前提为印欧语系内 8 种至 11 种语言、经 GPT-4-nano 扩展并大写归一的文本数据与 pyttsx3 合成语音，CTC 贪婪整句解码，未覆盖开放域、非印欧语言与真实噪声语音如 Europarl 与 CoVoST2。强自回归模型仍可能在质量上占优，延长训练后前 4 名 BLEU（↑）为 42.18、42.01、41.68 和 41.98（TET），原文称与最优拓扑差距小于 0.2。边缘部署未实测，附录中间层可视化多为空且原文已说明仅为展示需谨慎看待。欲深究 CTC 损失与树共享机制可查阅下方方法概述和架构，欲核对多语言细分与随机树分布可查阅实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：8语言总参数降66%总计算降60%且Tatoeba上较全共享提升19%，单次前向并行生成全部语言效率收益可核对。

- 核心优势：语言树一致优于随机树并在101种树中排名第4，Wav2Vec2-large以158.9 RTFx接近Whisper质量，直接消融支撑语言先验有效性。

- 核心优势：明确给出768维6头2048前馈的树深度路径与CTC损失及RTFx定义，架构与训练解码链路完整可核对。

- 主要短板：CTC单调对齐假设与翻译词序重排矛盾原文承认未解决，树动机仅为图1聚类的观察性依据，拓扑最优性仍属推断。

- 主要短板：语音基于pyttsx3合成且文本经GPT-4-nano扩展，未覆盖真实噪声与非印欧语言，且无显著性检验与人工听测、S2ST平均WER达79.8%未实用。

- 主要短板：表6的4392条与正文22k例换算未说明且表7标注与拓扑算术存在口径含糊，原文未解释表文一致性受损。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 189. [统一检测跨模态理解与生成的声明级幻觉](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-644-970615f5c9/)

> 英文题目：*[OmniHallu: Unified Hallucination Detection for Cross\-Modal Comprehension and Generation in Multimodal Large Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-644-970615f5c9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.644/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.644.pdf)

👥 **作者与机构**

- Jianjiang Yang：The University of Manchester
- LI Peihang：The University of Hong Kong
- Shanqing Xu：Huazhong University of Science and Technology
- Mengchen Qian：Huazhong University of Science and Technology
- Lu Zhang：Shanghai Academy of Educational Sciences
- Meng Luo：National University of Singapore

📌 **核心摘要**

**问题与瓶颈：** 论文处理跨模态理解与生成中的幻觉检测，输入为文本 T、图像 I、视频 V、音频 A 中的一端，输出为另一端，理解任务为 I2T、V2T、A2T 生成文本描述，生成任务为 T2I、T2V、T2A 生成媒体。现有检测多局限于单一模态或单一方向，如图像专用基准不覆盖视频与音频，多数工作只做理解而不检验生成，导致无法并排比较对象、属性、关系、事件四类幻觉的跨模态规律。

**核心思路与方法架构：** 与最接近的图像专用分解验证聚合管线 UNIHD 相比，增量在于将同一声明级协议扩展到 6 个双向任务并按模态定制验证专家，再以推理模型统一聚合，另训练轻量验证器近似多智能体决策边界以减少专家调用。具体样本流为待验文本先经 GPT-4.1 做原子声明分解得到语义离散且可验证的声明集合，理解侧待验文本为模型生成描述，生成侧为输入提示。图像声明对象类由 Grounding DINO 1.5 Pro 做开放集目标核验，属性、关系、事件由 Qwen2.5-VL-72B、InternVL2.5-78B、GPT-4.1 集成判断，视频声明经 GPT-4.1 改写为针对性问答后由 Qwen2.5-VL-72B、InternVL2.5-78B、VideoLLaMA3 做时序分段取证，音频声明由 Qwen2-Audio-7B-Instruct、GAMA、SALMONN 集成判断，各模态内等权多数投票汇总后连同证据迹交由 GPT-5.2 输出标签与解释理由。验证器以 Qwen2.5-VL-7B 初始化并经群组相对策略优化更新，全流程为离线批量推理，完整管线约 15 s 每样本，过滤模式约 6 s 每样本。

**关键实验与核心代价：** 在 OmniHallu-Bench 声明级评测中以宏平均 F1 为主要指标，图像到文本任务上本框架为 82.95，高于同表最强可比基线 GPT-4.1 UNIHD 的 78.88，文本到图像为 81.81，高于 78.45，视频到文本为 77.14，高于 Qwen2.5-VL-72B 自查的 70.12，文本到视频为 75.63，高于 68.44，音频到文本为 74.11，高于 Qwen2-Audio-7B 自查的 66.28，文本到音频为 73.39，高于 65.34，差异经 10,000 次自助检验在 p 小于 0.01 水平显著。本工作不涉及语音质量主观听测，人工参与仅为基准声明级幻觉标注而非 MOS 听感评分。主导收益来自原子声明分解，去除后 6 个任务宏平均 F1 从 82.95、81.81、77.14、75.63、74.11、73.39 变为 75.02、74.31、70.10、68.42、67.05、66.81，去除多专家投票则变为 77.64、76.55、72.34、70.71、69.24、68.92。最显著代价是完整管线每样本需 5 至 8 次接口调用约 0.12 美元，接入验证器过滤后降至 1.7 至 2.8 次约 0.05 美元，专家调用减少 66% 而性能损失有限。

**适用边界与深读导览：** 结论成立前提是文本为中心的声明可分解且可由现有视觉与音频专家取证，未覆盖图像到音频与视频到图像等非文本配对，关系幻觉最难而对象幻觉最易，图像错误多源于小目标与遮挡感知局限，视频多源于跨非相邻帧的时序因果推理，音频多源于声源分离弱与工具生态不成熟。深读时可对照第 5 节公式理解三项奖励与群组优势如何驱动验证器，第 6 节表 3 至表 8 核对模态梯度、奖励消融、推理模型与成本模式的完整数值。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：六任务宏平均F1以3.4至8.1个百分点超越每任务最强基线并经万次自助检验显著。

- 核心优势：去除原子分解与多专家投票及奖励推理模型与专家数量的直接消融链条完整。

- 核心优势：万样本按任务模态与四幻觉类型分层覆盖并经三人全员一致与高Fleiss质控。

- 主要短板：主表以更强GPT-5.2聚合对比弱基线且70B视觉与7B音频专家能力差混杂模态梯度。

- 主要短板：全流程为离线批量推理且无可核对软件管线，时延成本仅为估计值无硬件实测。

- 主要短板：仅报告验证器初始化学习率与轮数而缺优化器批量调度解码等关键复现配置。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 190. [第一视角主动语音协助何时说与说什么](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1277-a864e7cf06/)

> 英文题目：*[EgoVoice: Proactive Spoken Assistance from Egocentric Multimodal Streams](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1277-a864e7cf06/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.5/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1277/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1277.pdf)

👥 **作者与机构**

- Heeseung Kim：Department of AI, University of Seoul

📌 **核心摘要**

**问题与瓶颈：** 可穿戴增强现实助手需要在第一人称视频与音频流中持续观察用户操作，并在恰当时机给出简短口语指导。输入为每秒 1 帧的自我中心视频与包含用户语音和环境声的音频，输出为每一秒块保持沉默或发起发言的二选一决策，以及发言时的文本与波形。现有路线各自缺失一环：闭源实时语音接口依赖语音活动检测，仅在用户说话后应答，在用户长期沉默的装配任务中几乎不主动开口；文本型主动视频助手只输出文字，无法衡量语音时长对用户行动的影响；若把文本指令直接合成为语音并贴回原时间戳，较长语音会与用户下一步动作重叠，提前播放又会与上一条指导碰撞或出现在无关动作期间，同时丢失真实环境声。

**核心思路与方法架构：** 与最接近的文本基线 ProAssist 和零样本骨干 MiniCPM-o 4.5 相比，增量在于保留全双工流式听与说接口，替换为面向自我中心任务的语音监督与偏好精炼。以一条 60 秒训练窗为例，模型逐秒读入 1 帧视频与 1 秒音频并累积上下文，每块输出 LISTEN 或 SPEAK，SPEAK 后由大语言模型自回归生成字节对编码文本，再由语音词元解码器转为 S3 词元并经流匹配声码器成波。数据侧从 HoloAssist 1673 个会话 124.8 小时出发，用 SAM-Audio 以含语音区间加 0.2 秒边距为提示抽取人声并保留残差为背景，经 Silero VAD 剔除仍有残留语音的 141 个会话，再用 gpt-5.4-mini 规范拼写标点并删除 9.0% 无关开闭场白，最后用 IndexTTS2 为每句合成 20 个候选并丢弃超原时长者，仅保留经 Qwen3-ASR-1.7B 转写词错率 WER（词错率，越低越好 ↓）为 0.0% 或人工核验通过的会话，得到 1249 个训练会话 91.7 小时和 170 个评测会话 12.9 小时。训练分两阶段：监督微调对大语言模型与语音解码器加 LoRA 而冻结视觉与音频编码器，以 LSFT = LLM + 0.1 · LS3 优化且语音损失梯度在隐状态处截断；直接偏好优化在同窗采样 10 个候选，以时间 F1 最高者为正例、后三名中随机抽一为负例且要求分差至少 0.10，共得跨 1021 个训练会话的 5335 个偏好对，采用长度归一化目标且 β 为 0.1，仅更新大语言模型侧 LoRA。

**关键实验与核心代价：** 在 170 个评测会话上，闭源接口在 text-asr 通道 F1 至多 0.030，MiniCPM-o 4.5 零样本 F1 为 0.113 且 Overall 为 1.41 并伴随 21.0% 第三人称场景叙述，ProAssist 文本基线在 text-llm 通道 F1 为 0.195 且 Cosine 为 0.594。EgoVoice-SFT 在 text-asr 上将 F1 提高到 0.274 且 Cosine 提高到 0.684，end-vs-act 为 +1.57 秒均值 / +1.52 秒中位数；EgoVoice-DPO 进一步将 F1 提高到 0.324 且 Precision 为 0.482 Recall 为 0.285，end-vs-act 为 +1.75 秒 / +1.62 秒，接近人类教师的 +1.69 秒 / +1.38 秒，而级联语音版因平均 6.38 秒长语音在 62.0% 匹配干预中晚于用户动作，end-vs-act 为 -0.44 秒 / -1.56 秒。代价方面，DPO 相比 SFT 的 Cosine 从 0.684 降至 0.649，Overall 为 2.18 对 2.23 且 p 为 0.42 未能区分，召回 0.285 仍漏掉多数教师干预时刻且 28.2% 匹配干预仍晚于关联动作。人工成对偏好中，SFT 以 45.6% 对 23.0% 胜过骨干 p 为 0.01，DPO 以 45.3% 对 21.7% 胜过骨干 p 为 0.02，而 DPO 对 SFT 为 36.1% 对 30.6% p 为 0.60 未达显著。

**适用边界与深读导览：** 上述结论仅在 HoloAssist 装配类任务的预录制会话上成立，用户动作固定且与模型建议无关，未建模双方打断与中途让出，不支持亚秒级响应精度的外推，连续第一人称录制还涉及旁观者隐私与数据外传风险。项目页提供数据集音频示例与基线对比，可对照试听长叙述拖尾与短指令准时的时长差异。欲复核匈牙利匹配窗口取 -2.5 秒至 +1.5 秒的非对称设计、end-vs-act 分解为 start-vs-act 减去时长、长度归一化 DPO 公式中序列长度与 β 的作用，以及去除配方与梯度截断等消融，可查阅下文方法与实验章节及附录 A.4 至 A.6。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以语音区间加0.2秒边距提示分离与残差保留及严格时长约束重合成保留真实对齐，管线完整可核查。

- 核心优势：DPO将onset F1从零样本0.113提升至0.324且end-vs-act均值中位数均为正，接近人类教师水平。

- 主要短板：DPO召回仅0.285漏掉多数教师时刻且28.2%匹配干预仍晚于用户动作，均值为正不保证单次准时。

- 主要短板：仅覆盖HoloAssist装配类预录制会话且无打断建模，向烹饪户外社交泛化无保证。

- 主要短板：宣称流式实时却未报告RTF、前瞻延迟与测试硬件规格，仅为口头工程主张。

🔗 **开源资源**

- 论文所列链接：<https://egocentricvoice.github.io/> — 暂时无法访问

- 论文所列链接：<https://huggingface.co/openbmb/MiniCPM-o-4_5> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/IndexTeam/IndexTTS-2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/facebook/sam-audio-la> — 链接不可用（HTTP 401）

- 论文所列链接：<https://github.com/snakers4/silero-vad> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-ASR-1.7B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-ForcedAlig> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-Embedding-> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/594zyc/ProAssist-Mode> — 链接不可用（HTTP 401）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 191. [人物画像与场景约束如何支撑中东多轮语音评测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2700-9b2d508092/)

> 英文题目：*[MENASpeechBank: A Reference Voice Bank with Persona\-Conditioned Multi\-Turn Conversations for SpeechLLMs](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2700-9b2d508092/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.6/10 | 技术严谨 7.3/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.4/10 | 开源 3.0/10 | 可复现 5.7/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2700/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2700.pdf)

👥 **作者与机构**

- Zien Sheikh Ali：Qatar Computing Research Institute, Qatar
- Hunzalah Hassan Bhatti：Qatar Computing Research Institute, Qatar
- Rabindra Nath Nandi：Qatar Computing Research Institute, Qatar
- Shammur Absar Chowdhury：Qatar Computing Research Institute, Qatar
- Firoj Alam：Qatar Computing Research Institute, Qatar

📌 **核心摘要**

**问题与瓶颈：** 研究对象是面向语音大模型的 persona 条件多轮口语对话，输入为用户侧语音，输出为助手侧文本回复，需要在多轮上下文中保持人物一致性与场景任务完成度。现有主流路线依赖真实多说话人长对话录音来提供会话结构、意图多样性与口音覆盖，但在中东与北非地区方言多样且资源稀缺，采集 persona 丰富长对话与广泛方言覆盖成本高且许可受限。合成路线虽可用大语言模型生成指令与神经声码器克隆音色，但 persona 接地对话生成作为语音评测指令的作用、合成语音保真度与说话人多样性如何影响理解仍缺乏端到端验证。

**核心思路与方法架构：** 与直接用通用文本指令加单说话人合成的做法相比，增量在于以 124 位真实说话人档案为种子构建可控 persona，再经语义匹配分配场景并用参考语音克隆生成用户轮音频，形成 persona 到对话再到语音的完整链路。沿一条样本看，系统先取说话人国家、性别、年龄等元数据并叠加国家级世界价值观调查（World Values Survey， WVS）第 7 波向量与设备接入启发式，采样姓名、城市、职业与大五人格向量形成结构化档案并扩充去重至 469 个 persona，再由 GPT-4.1 改写为第一人称摘要。摘要与 4,521 个场景经混合相似度配对，再由 GPT-4.1 生成限定纯 MSA 的多轮对话，最后以 XTTS-v2 模型仅合成用户轮语音而助手轮保留文本，同一对话固定使用同一参考音频，共生成 416,297 段对话、2,144,048 个用户轮与 2,431,479 个助手轮。

**关键实验与核心代价：** 在 206 段 MSA 对话子集上以平均通过率（Average Pass Rate， APR，越高越好 ↑）为主指标，级联系统 GPT（ASR）+ GPT-5.2 在合成输入对话级取得 0.845，在人工录音取得 0.816，均高于同条件下直接音频建模与其他开源基线。开源基线 Qwen2.5-Omni-7B 经约 330K 段多轮对话微调 2 轮后，对话级 APR 从合成输入 0.024 变为 0.252，从人工录音 0.034 变为 0.204，轮级 APR 从合成输入 0.256 变为 0.559，从人工录音 0.226 变为 0.534。合成语音质量以词错率（Word Error Rate， WER，越低越好 ↓）10%、语音质量预测（NISQA，越高越好 ↑）3.6 与合成到真实说话人相似度 0.49 报告，介于不同说话人相似度 0.12 与同说话人真实录音相似度 0.57 之间，未提供人工平均意见分听测，仅以 300 段对话 5 分制人工流畅度 4.9 分佐证文本自然度，主要代价是评测仅覆盖子集与 MSA 且受算力、时延与接口成本约束，原文未披露推理时延与实时因子。

**适用边界与深读导览：** 结论成立前提是 MSA 用户轮合成语音与文本助手回复的半人工链路，不覆盖埃及、北非、海湾、黎凡特等方言语音生成、自发迟疑与真实噪声信道下的鲁棒性。Persona 中的 WVS 与技术接入属性为建模可控性选择，不应视为人口学断言，跨国家与年龄泛化仍需更均衡说话人覆盖验证。数据划分按说话人档案隔离，测试占 12.3%，其余按场景分层以 90 比 10 划分为训练与验证。需深究混合相似度权重与阈值、persona 质量指数定义及 APR 与平均细则分的诊断差异，可查阅下文方法概述中的公式说明与实验结果中的对照表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以124位真实说话人档案为种子构建469个去重persona与4521个场景并生成416297段对话约2.1M用户轮音频，规模与说话人覆盖扎实。

- 核心优势：按说话人档案隔离划分约328K训练36K验证51K测试并以206段人工录音对照合成输入，Qwen微调后对话级与轮级APR数量级回升验证数据效用。

- 主要短板：合成语音无人工MOS听测仅以NISQA 3.6代理分报告，LLM裁决与人工一致性Gwet AC1仅0.52，评测仅206段MSA子集不覆盖方言生成与噪声鲁棒性。

- 主要短板：代码模型权重与数据集均无可访问链接与可验证HTTPS资源，仅以脚注QCRI/MenaSpeechBank承诺未来公开而无法核验复用。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 192. [日语拍与声调辨别：大规模 ABX 数据集如何揭示自监督模型的非对称能力](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1072-78d128b942/)

> 英文题目：*[JPhonABX: Japanese Phonological Discrimination Dataset for Moraic and Accentual Minimal Pairs](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1072-78d128b942/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.4/10 | 技术严谨 6.3/10 | 实验充分 6.0/10 | 清晰度 6.7/10 | 影响力 5.1/10 | 开源 3.0/10 | 可复现 7.1/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1072/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1072.pdf)

👥 **作者与机构**

- Yurie Koga：Graduate School of Information Science and Technology, The University of Tokyo, Japan
- Shunsuke Kando：Graduate School of Information Science and Technology, The University of Tokyo, Japan
- Yusuke Miyao：Graduate School of Information Science and Technology, The University of Tokyo, Japan

📌 **核心摘要**

**问题与瓶颈：** 日语语音以拍 (mora) 为节律单位，形式为 CV、CjV、V、拨音 /N/ 或促音 /cl/，并以高低 (H/L) 音高重音 (pitch accent) 区分词义，例如 hashi 的 HL 与 LH 对应不同词义。现有音系 ABX 辨别数据集多覆盖英语、法语、德语、荷兰语等语言，沿用音素对比且不对重音语境加以控制，导致最小对立体可能同时在音段序列与重音模式上不同，无法分离两种信息。日语方面已有工作仅针对特定拨音、促音、长短元音或重音制作不足 1,000 条甚至不足 3,000 条的小规模条目，缺乏同时覆盖多种拍对比与二拍、三拍重音对比的大规模可比基准，难以系统比较自监督语音模型 (self-supervised speech models，S3Ms) 与母语人的辨别行为。

**核心思路与方法架构：** 与最接近的 Zero Resource 与荷兰语 ABX 基准相比，增量在于首次围绕日语拍与重音构建大规模、重音受控的最小对立体并配套人模可比评测，而保留基于表征距离的无训练 ABX 范式。沿一条样本追踪，取自 JVS 语料 parallel100 子集的连续朗读句先经第三方对齐切分为二拍或三拍片段，短于 150 ms 的二拍片段与短于 225 ms 的三拍片段被剔除，口语转写加注模型预测的逐拍重音标注经人工替换词典纠正三类系统误差，再经卷积基频估计 (convolutional representation for pitch estimation，CREPE) 估计的基频 (fundamental frequency，F0) 比率校验剔除不一致标注。拍任务中 A 与 B 由同一说话人或不同说话人读出、仅在一个拍上不同且首末拍重音模式匹配，X 与其中之一同拍序列，模型在句子级输入 (with-context) 或孤立片段输入 (without-context) 下抽取冻结的 HuBERT 或 wav2vec 2.0 表征，以动态时间规整 (dynamic time warping，DTW) 的余弦距离计算辨别分数 D，重音任务则固定拍序列、仅切换重音模式并同样比较距离，从而直击音段与超音段混淆的根因。

**关键实验与核心代价：** 在随机抽取的 500 条拍任务与 500 条重音任务人工听测中，3 名日语母语者拍整体准确率为 0.862，重音整体为 0.873，均高于已有英语 0.797 与法语 0.840 的音素 ABX 人类水平，评测者一致性 Krippendorff α 分别为 0.665 与 0.721，且 S3Ms 在几乎所有层显著高于 13 维梅尔频率倒谱系数 (Mel-frequency cepstral coefficients，MFCC) 与梅尔谱基线。无语境子集 (n = 421 拍，n = 495 重音，已剔除含 not sure 条目) 上人类拍准确率为 0.929，重音为 0.877，14 个 S3Ms 中 13 个在拍任务上与人类无显著差异，峰值数值最高的是日语 kushinada-hubert base 的 0.957，而重音任务上所有模型均显著低于人类，模型中数值最高的多语言 facebook-w2v2-xls-r-300m 为 0.824，仍低于人类的 0.877。分类型看人类与模型在长短元音上均最弱，人类仅 0.612 且 α 仅 0.469，末位拍对比则相对最易，将 DTW 换为均值池化余弦作对照后原文报告元音长度困难部分源于对齐方式但该对比本身仍偏难。代价方面重音编码需要日语暴露，增大数据与模型规模对拍与重音的影响在 HuBERT 与 wav2vec 2.0 上并不一致，且无语境时重音峰值普遍低于有语境，表明相对音高依赖上下文。

**适用边界与深读导览：** 结论仅在标准日语干净朗读的 JVS 派生数据上成立，未覆盖噪声、方言与自发语音，且元音长度条目质量需谨慎解读，跨说话人比较中 72.2% 的跨说话人条目中 target 与 X 来自同一句子语境，可能抬高跨说话人准确率。本文未提供音频演示页，无需试听验证。欲深究对齐纠正词典、F0 比率阈值与 DTW 距离定义可查阅第 3 节公式与附录 A，欲核对分对比、分层与分条件曲线可查阅第 4 节人类表、第 5 节分层图与附录 D 的完整模型分图。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建192000条拍与98000条重音的重音受控大规模最小对立体，覆盖6种拍对比与二拍三拍重音并平衡说话人性别条件。

- 核心优势：500条拍与500条重音母语人验证整体准确率0.862与0.873且α为0.665与0.721，14个S3Ms分层基准显著高于MFCC与梅尔谱基线。

- 主要短板：全部刺激边界来自第三方自动对齐未经逐条人工核验，长短元音人类准确率仅0.612且α仅0.469可靠性不足。

- 主要短板：72.2%跨说话人条目中target与X来自同一句子语境，可能抬高跨说话人准确率而非表征本身说话人不变性。

- 主要短板：数据集本体明确不发布受JVS许可限制，仅文本标注遵循原许可分发，代码仅承诺未来公开而未经确认开放。

🔗 **开源资源**

- 论文所列链接：<https://github.com/mynlp/JPhonABX> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 193. [翻译中韵律是否丢失：跨语言细粒度韵律相似性分析](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1253-47cf8dfedb/)

> 英文题目：*[Is Prosody Lost in Translation? Fine\-Grained Cross\-Lingual Prosody Similarity Across Languages](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1253-47cf8dfedb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1253/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1253.pdf)

👥 **作者与机构**

- Haopeng Xie：Center for Language and Speech Processing &#40;CLSP&#41;, Johns Hopkins University
- Ismail Rasim Ulgen：Center for Language and Speech Processing &#40;CLSP&#41;, Johns Hopkins University
- Sofia Son：Center for Language and Speech Processing &#40;CLSP&#41;, Johns Hopkins University
- Berrak Sisman：Center for Language and Speech Processing &#40;CLSP&#41;, Johns Hopkins University
- Philipp Koehn：Center for Language and Speech Processing &#40;CLSP&#41;, Johns Hopkins University

📌 **核心摘要**

**问题与瓶颈：** 表现力语音到语音翻译（S2ST）需将源语言语音波形转换为目标语言语音波形，并在保留词汇语义之外保留强调、情感与意图等副语言信息。现有主流 S2ST 系统多聚焦词汇内容翻译，源端韵律常被丢弃或仅以话语级粗粒度统计间接建模，难以刻画影响语义理解的局部音高与能量起伏。根本困难在于缺乏韵律平行多语言语音数据，加之跨语言词序重排、音系差异与配音表演风格变化，使细粒度韵律对应是否跨语言存在以及存在于何处尚不清楚。

**核心思路与方法架构：** 与话语级粗粒度韵律统计不同，本研究直觉是用词对齐感知的细粒度轮廓重排保留局部形状而消除词序与时长差异。离线分析链路以单条配音话语对波形为输入，经客观质量过滤与单说话人筛选后，用 whisper_timestamped 生成词级时间戳，再用 FastAlign 双向交集对齐建立跨语言词对应。随后用 pYAAPT 提取帧级基频 F0 轮廓并对清浊音间隙线性插值，用 librosa 提取帧级能量轮廓，按对齐簇重排为语义对应序列，每词重采样至 20 帧并拼接为话语级序列后按均值归一化以去除说话人绝对差异，话语级相似度以 Spearman 秩相关度量并辅以话语内随机打乱基线对照。

**关键实验与核心代价：** 在每语言对各 100,000 对原始专业配音话语构成的同一过滤评测设置下，以 SI-SDR（尺度不变信号失真比）≥ 7.5、STOI（短时客观可懂度）≥ 0.91 与 PESQ（语音质量感知评估）≥ 1.25 联合做 SQUIM 质量过滤，DE–EN 保留对数从 100,000 变为 41,610，EN–ES 从 100,000 变为 42,974，EN–FR 从 100,000 变为 42,045。在过滤后 DE–EN 16,335 对、EN–ES 16,939 对与 EN–FR 15,957 对话语上，词归一化话语级 Spearman 相关均高于话语内打乱基线，音高在 DE–EN 为 0.229 高于 0.007，在 EN–ES 为 0.241 高于 0.005，在 EN–FR 为 0.246 高于 0.010，能量在三对上分别为 0.183 高于 0.043、0.174 高于 0.030 与 0.176 高于 0.026，音高对应一致强于能量。留一词类消融显示名词关联帧移除后相关下降最多，能量上三对分别下降 0.0355、0.0396 与 0.0402，而功能词移除后能量相关反而上升，在 DE–EN 上从 0.1831 变为 0.2156。本工作为免训练诊断分析，全链路冻结推理无模型训练，具体代价是多阶段过滤剔除约八成原始对数及词对齐增强与插值重采样的离线计算开销，绝对相关值中等反映翻译分歧与表演风格变异。

**适用边界与深读导览：** 结论成立前提是专业配音话语、经质量过滤的单说话人高质量片段及词对齐重排后的相对轮廓比较，未覆盖暂停、节奏与音质等维度，也未验证类型差异大或声调语言。配音语料因版权无法公开，自动转写与双语词对齐噪声、恒定 F0 剔除与性别分类近似性仍可能影响细粒度估计。欲深究重排示例与分布形态可查阅第 3.3 节图 2 与第 4.1 节图 3，欲核对语言对间微差与音高能量配对检验可查阅附录 B，词类消融完整统计与重采样稳健性可查阅附录 C 与附录 D。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三语言对各约1.6万对上音高0.229-0.246与能量0.174-0.183系统高于打乱基线并附95%置信区间与配对检验。

- 核心优势：留一组词类消融显示名词能量下降约0.036-0.040最强而功能词能量负向且自助区间不含零。

- 核心优势：词对齐重排加每词20帧重采样与均值归一化保留相对形状，且10-40帧极差仅0.0008验证稳健。

- 主要短板：图4能量总均值与表4主结果在小数第三位不一致且未解释，需以表4与附录C统计为准。

- 主要短板：阈值仅基于100对德英pilot的75分位数标定后复用于全部语言对，跨语言泛化依据有限。

- 主要短板：配音语料因版权明确无法公开且仅承诺未来发布管线，未发现可验证官方仓库链接。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 194. [噪声声调学习中抽象恢复与例外记忆的动态](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1693-2de8a57b67/)

> 英文题目：*[Phonological Abstraction and Exception Memorization in Noisy Tone Learning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1693-2de8a57b67/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.7/10 | 技术严谨 6.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1693/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1693.pdf)

👥 **作者与机构**

- Yi Yang：University of Science and Technology of China
- Yiming Wang：University of Science and Technology of China
- Jiahong Yuan：University of Science and Technology of China

📌 **核心摘要**

**问题与瓶颈：** 普通话声调分类要求把 16 kHz 连续语音中可变的基频轮廓映射为离散类别，输入为连续波形，输出为每个音节中心帧的 T1 至 T5 及静音类标签，其余帧以空标签屏蔽且不计入损失。贫困刺激假设强调仅从有限有噪语音中习得系统规则，已有工作显示基于 Transformer 的语音模型在稀疏噪声监督下仍保持较高终点精度，但终点精度无法回答模型是先恢复音系抽象还是直接背诵被污染标签。根本困难在于同一训练精度可对应稳定抽象上叠加局部例外与抽象被覆盖两种内部组织，须从时间动态、容量约束与局部稳健性三方面分离二者。

**核心思路与方法架构：** 本文的核心直觉是可恢复时模型先习得共享音系规律、后将污染标签当作经验例外局部拟合，并以规模噪声网格、历元轨迹与声学扰动三类探针验证该先抽象后例外的轨迹。语音波形经冻结的卷积特征器下采样至约 20 ms 步长并投影至编码器隐层维度，容量实验在 Base 主干上插入可训练的 768 至 r 至 768 瓶颈后送入可微调的 Transformer 编码器，最后由线性头输出各有效帧上的对数几率（logit）并仅在非空帧计算交叉熵，该表征流使抽象恢复与例外拟合的压力分别落在共享编码与局部决策上。训练时先预热预测头再解冻编码器而卷积器始终冻结，评测对比同一训练轨迹上验证损失最低 checkpoint 与最终 checkpoint，以区分早期抽象恢复与后期例外拟合。

**关键实验与核心代价：** 在 AISHELL-1 的 7 × 10 规模噪声网格上，以原文指标 test accuracy（ACC，单位 %）为效果量，在同一 100% 训练规模和最佳验证 checkpoint 设置下，70% 标签替换条件达到 85.4%，高于同设置下 80% 标签替换的 46.5%，呈现从可恢复 plateau 到突变带的陡降，而同一指标下 1% 规模 40% 替换为 80.8%，说明小规模仍可恢复但大规模扩展可恢复区。历元轨迹显示 5% 规模 10% 噪声下测试精度从峰值 90.1% 至终点 88.3% 保持稳定而例外记忆升至近 100%，同一规模 70% 噪声下峰值 73.4% 后终点下降 37.9 个百分点且自纠正下降 62.7 个百分点。高斯扰动下 10% 噪声终点 checkpoint 的例外保持率从 50 dB 时 98.7% 降至 30 dB 时 34.1%，而规则保持率在 30 dB 时仍为 96.3% 且在 20 dB 时为 90.0%，扰动后例外纠正率从 1.1% 升至 56.2% 再至 77.4%。代价是低秩压缩无法分离二者，50% 规模 70% 噪声下 r 为 2 时为 67.6% 而 r 为 64 时为 82.5%，但 80% 噪声下 r 为 2 时为 46.6% 反而高于 r 为 64 时的 36.4%，且全部报告为单次运行一位小数精度而无人工听测。

**适用边界与深读导览：** 上述先抽象后例外的结论成立前提是普通话声调中心帧分类、音节级均匀随机标签替换与 wav2vec 2.0 Large 或 Base 及 HuBERT Base 的微调设定，未覆盖自然形态音系交替、韵律短语结构与扩散模型等架构。本文未提供音频试听页与人工主观评价，扰动结论依赖加性高斯及三类匹配信噪比扰动。需深究掩蔽交叉熵与三种轨迹探针定义可查方法概述和架构，需核对三类状态划分与容量扰动细节可查实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：70规模噪声网格划分三类可恢复状态并经HuBERT跨主干验证，模式稳健且边界陡峭可核对。

- 核心优势：定义例外记忆自纠正与泛化三探针并追踪历元轨迹，揭示先抽象后例外的稳定顺序。

- 核心优势：13档SNR扰动显示规则保持96.3%而例外保持降至34.1%，另有2000+历元checkpoint支撑。

- 主要短板：全部精度为单次运行一位小数且阈值分组为描述性，无统计检验与方差报告。

- 主要短板：名义替换比因静音帧不替换高于实际改变率，且扰动SNR把录音噪声计入信号混入不可懂性。

- 主要短板：论文未提及代码权重数据集链接且无可验证官方URL，属闭源无承诺。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 195. [任务相关音频词元筛选增强文本大模型的轻量多模态分类方法](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-21-37a69a3135/)

> 英文题目：*[A Simple Method to Enhance Pre\-trained Language Models with Speech Tokens for Classification](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-21-37a69a3135/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.9/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.2/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.21/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.21.pdf)

👥 **作者与机构**

- Nicolás Calbucura：Universidad de Chile, DCC, Santiago, Chile
- José Guillen：UTFSM, Valparaiso, Chile
- Valentin Barriere：Universidad de Chile, DCC, CENIA, Santiago, Chile

📌 **核心摘要**

**问题与瓶颈：** 本文处理语音分类任务，输入为连续语音波形及其转写文本，输出为谬误有无、6 类谬误标签、情感极性与 6 种情绪等多标签类别，论证谬误数据平均语音时长为 10.4 s，文本平均长度为 31.52 个词元。现有语音大模型管线依赖多阶段自动语音识别预训练与指令微调，在小规模目标任务上直接微调容易失效，且语音表示约以 50 Hz 逐帧产生而自然文本约 2 Hz，音频词元序列比文本长一个数量级。过长拼接会引发注意力稀疏与计算开销，并使音频在训练早期主导优化，损害文本主导任务性能，谬误任务中此前甚至认为音频起反作用。

**核心思路与方法架构：** 与最接近的投影拼接基线相比，本文实质增量在于任务级词表筛选而非序列压缩，保留文本语义主干，只引入判别性副语言词元。以 1 秒语音为例，语音离散词元化编码器以每 20 ms 每层产 1 个词元，每层词表为 1,024 个，首层偏语义而后 7 层偏副语言，可选丢弃首层以去冗余。方法先对训练集构建文本与音频词袋表示，每层贡献 1,024 维直方图并拼接文本词袋，再用 ℓ1 正则化逻辑回归选出任务判别性音频词元类型，仅保留 73 个至 80 个类型，不足原文报告的原词表 8,196 个的 1%，原文如此报告，存在字面算术出入，原文未解释，平均音频长度 35.52 个词元与文本 31.52 个词元量级相当，时序结构仍交由大模型建模。新词元以随机初始化嵌入扩展 Llama-3.2-3B 词表，不加投影层，先冻结原文参数做因果语言建模预训练适配音频嵌入，再冻结主干只更新低秩适配与单层分类头，分类头将末词元隐状态映射为类别对数几率向量，全程依据整句拼接判定为离线微调，原文未声明流式或实时约束，此为推断。

**关键实验与核心代价：** 在 MM-USED-Fallacy 谬误分类上，以宏平均 F1 ↑ 为指标，本文无集成多模态结果 0.548 高于 Qwen2-Audio-7B 微调结果 0.507 与 Llama-3.2-3B 加 BYOL-A 融合结果 0.504，也高于文本基线 0.523，集成后 0.592 高于单模态集成 0.537，超出此前最优 0.486，原文称超过 10 个点。在 CMU-MOSEI 上，情感极性宏平均 F1 ↑ 为 0.792，高于 BYOL-A 融合 0.771 与 Qwen2-Audio-7B 微调 0.779，情绪分类 0.742 高于对应基线 0.732 与 0.734，谬误检测正类 F1 ↑ 无集成 0.307 与集成 0.317 亦高于基线。关键消融显示仅用声学 7 层加 ℓ1 筛选与预训练达 0.548，高于混入语义层与随机筛选组合，即使随机筛选仍优于纯文本，而无预训练且无筛选时仅 0.487 且标准差约为其他配置 5 倍，说明筛选是必要代价，词表压缩本身未提供推理时延实测。

**适用边界与深读导览：** 结论仅在英语政治辩论与英语网络视频的四分类任务、单一 Llama-3.2-3B 主干与单一 SpeechTokenizer 条件下成立，未覆盖生成任务、多语言、多主干与流式部署，也未提供延迟与吞吐实测。正文另述 SENT 由 75.8 至 79.2 与 EMO 由 71.3 至 74.2，与表 2 文本基线 0.764 与 0.726 量纲表述不同，原文未解释。欲深究残差量化分层假设、词袋筛选与因果预训练的冻结边界及消融细节，可查阅下文方法概述与架构、实验结果与局限章节对照表 1 至表 3 与附录实现说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MM-USED-Fallacy官方测试集与CMU-MOSEI协议上以3B多模态超越Qwen2-Audio-7B微调与BYOL-A融合基线并附6行直接消融。

- 核心优势：以ℓ1逻辑回归做任务级词表筛选将音频词表压至73至80类型且长度与文本相当，筛选仅在训练集执行以避免测试泄漏。

- 主要短板：存在8196与按层相乘8192的字面算术出入及正文SENT由75.8至79.2与表内0.764等表文口径矛盾且原文未解释。

- 主要短板：全程为整句离线判定且未提供RTF、延迟、吞吐或功耗实测，词表压缩的低成本主张缺乏推理时延验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 196. [听幻灯片补语音：面向长缺失的多模态语音修复](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2130-5f91636578/)

> 英文题目：*[Listening to the Slides: Multimodal LLM Speech Inpainting with Acoustic\-Aware\-Loss](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2130-5f91636578/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration) → [音频补全与局部重绘](/audio-research-portal/papers/?concept=task.audio-inpainting)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **应用**：[教育](/audio-research-portal/papers/?concept=application.education)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 6.0/10 | 清晰度 6.7/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2130/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2130.pdf)

👥 **作者与机构**

- Yanir Edri：School of Electrical and Computer Engineering, Tel\-Aviv University, Tel\-Aviv, Israel
- Bracha Laufer\-Goldshtein：School of Electrical and Computer Engineering, Tel\-Aviv University, Tel\-Aviv, Israel

📌 **核心摘要**

**问题与瓶颈：** 任务输入为 5.0 s 讲座音频中被置零的缺失段与同页幻灯片经光学字符识别得到的文本，输出为补全缺失语音并拼接恢复的完整波形，缺失时长覆盖 10 ms 至 1500 ms，常对应完整或部分单词。现有纯音频补全依赖缺失两侧声学连续性，在数十至数百毫秒短缺口有效，但在长缺口下可推断的语义信息不足而性能急剧下降。音视频路线依赖同步高质量唇动与面部视频，在虚拟讲座录制中常缺失或不可靠，而文本条件补全则要求事先给出缺失词标准答案，在真实修复中很少满足。作者统计发现每页幻灯片平均有 16.7 个与讲稿重叠词，约每 1.25 s 一个语义锚点，但全库仅约三分之一口语词出现在 OCR 中，且其中仅 28 % 呈现缺失词前后词在 OCR 中连续的简单情形，因而不能靠局部文本匹配解决。

**核心思路与方法架构：** 与最接近的纯音频基线相比，实质增量是将语音补全重构为基于大音频语言模型的条件生成，并以声学相似组松弛硬标签、以联结时序分类强化词级对齐，而保留预训练声码器维持音色与说话人一致性。沿单条样本看，5.0 s 掩码音频与幻灯片文本及指令提示共同送入 Step-Audio-2-mini-Base 主干，经音频编码器与适配器进入 Qwen2.5-7B 解码器，自回归生成离散音频词元，再经解离与声码器重建波形并回填掩码，序列末尾以特殊音频结束词元自主决定停止而不预设目标长度。音频词表为 6.6K，属 158K 统一词表子集，单个词元对应 40 ms，低秩适配仅在注意力 QKVO 上以秩 64 与缩放 128 优化 40.3M 参数，训练与评测均为整句拼接后整体识别方式。声学相似组按词元嵌入余弦相似度阈值 0.42 聚组且每组至多 5 个词元，以平滑系数 0.08 分散概率质量，联合损失按 0.25 加权 CTC 项，直接针对一对多声学流形与长缺口语义模糊。

**关键实验与核心代价：** 在 M3AV-CHI 测试集 12,850 条样本上，完整模型在补全段上取得 WER（词错误率，越低越好 ↓）12.15 %、CER（字错误率，越低越好 ↓）10.06 % 与 PER（音素错误率，越低越好 ↓）10.23 %，低于多模态基线的 13.34 %、10.92 % 与 11.12 %，更低于纯音频基线的 52.31 %、43.75 % 与 48.94 %，论文报告相对 WER 改进分别为 8.9 % 与 76.8 %。即使在最长缺口下词识别率仍达 76 %、字识别率超 82 %，而声学质量代理指标 DNSMOS（深度噪声抑制平均意见分，越高越好 ↑）稳定在 2.845 附近与说话人相似度 0.985，均未随微调下降，时长误差 25.6 ms 小于单词元 40 ms。使用完整标准答案转写的 VOICECRAFT 参考取得 5.24 %、4.69 % 与 8.93 % 及 DNSMOS 2.984，但因监督条件更强而不可直接比优。关键消融显示随机分组与去除 CTC 均弱于完整组合，附录超参扫描整体稳定，而代价侧无真实延迟或吞吐测量，训练为单张 NVIDIA H100 GPU 约 11 h，推理成本论文未披露，且全程无人工主观听测而仅依赖神经代理指标。

**适用边界与深读导览：** 结论成立依赖虚拟会议学术讲座录音、缺失词多与幻灯片存在词汇重叠、有同说话人参考音频供声码器保持音色，以及 40 ms 离散分辨率只保证语义与感知连续而不追求波形精确重建。当目标词不在 OCR 中、掩码偏离中心或转向自发对话与无幻灯片场景时性能下降，40 ms 以下细粒度音位过渡亦受限。代码与演示样本已在线提供，可对照原文波形与梅尔频谱及词元序列观察声学相似而非逐词元相同的现象。欲深究相似度成组与平滑损失推导可查方法中 ASG 部分与阈值附录，CTC 辅助头与提示稳健性可查对应方法与提示附录，混合训练与偏置掩码泛化可查混合模型与附加结果部分。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在12850条M3AV-CHI测试上幻灯片条件使WER从52.31%降至12.15%的可核对大幅提升。

- 核心优势：设置随机分组负对照与有无CTC的直接消融，验证真分组声学相似性而非任意平滑带来增益。

- 主要短板：全程无真人主观听测仅用DNSMOS等神经代理指标，且Mfull与Mbase的95%置信区间重叠使最优显著性不足。

- 主要短板：偏置掩码下WER从12.15%升至22.95%且时长误差升至71.5ms，显示中心位置偏置与泛化短板。

- 主要短板：单H100离线训练之外无推理延迟吞吐实测，无实时性证据支撑工程部署主张。

🔗 **开源资源**

- 论文所列链接：<https://github.com/yanir1/Speech-Inpainting> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 197. [语言指令如何调控多模态证据依赖](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2440-e95ff3d1c0/)

> 英文题目：*[GUIDE: Guiding Internal Evidence with Language Instructions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2440-e95ff3d1c0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)；[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2440/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2440.pdf)

👥 **作者与机构**

- Caren Han：机构信息未能从会议 PDF 纯文本可靠映射
- Hyunsuk Chung：机构信息未能从会议 PDF 纯文本可靠映射
- Jinwoo Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Seungyeon Ji：机构信息未能从会议 PDF 纯文本可靠映射
- Kyungreem Han：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 多模态推理、分类与生成需综合图像、文本、语音与视频线索并输出答案、类别或描述序列，现有指令遵循主要约束生成文字而缺少对内部证据通路的显式调节。由于相关学习偏好高预测性捷径，外观、背景、人口统计、运动或声学线索可在相同预测下替代语义关系、交互或 OCR 文本证据。提示工程、可控解码与静态参数高效适配只能改变输出或注意力分布，无法在推理时按语言指令持续放大或抑制特定证据的函数贡献。

**核心思路与方法架构：** 与单分支静态 LoRA 或纯提示控制相比，GUIDE 保留冻结多模态主干与原始任务损失，仅新增按任务证据分类组织的分组低秩分支与由指令表征和当前隐状态共同预测的独立门控。同一条样本以多模态输入与证据偏好指令共同输入，指令嵌入与层隐状态经门控网络产生 0 到 1 之间多路并存的权重，预训练权重矩阵叠加多组门控加权的低秩增量后完成推理或逐词解码，门控在自回归生成中每步更新并在同层共享。分组数量随数据集证据结构取 4 到 6 组且秩固定为 8，训练仅更新分组适配参数与门控网络并以门控正则约束选择性激活，从而在不改输入表征与任务目标的前提下分离输出可控与证据可控。

**关键实验与核心代价：** 在以 Accuracy (%) 与 F1 Score (%) 为任务指标的 GQA 推理与 MM-IMDb 分类扰动稳定性评估中，语义聚焦与背景抑制指令在颜色偏移与背景替换下保持较高稳定性，而外观聚焦指令在颜色偏移下退化最快，同答案行为量化显示重路由未改变多数预测，GQA 同预测率为 93.8%，高于 TextVQA 的 91.8%，MM-IMDb 同预测率为 92.1%，高于 RAVDESS 的 91.1%，Flickr30K 描述相似度为 0.84，同时门控调制响应 GMR 为 0.51 到 0.63 且功能依赖变化 ΔRS 为 0.16 到 0.20。消融显示完整模型在调制、依赖变化与扰动鲁棒性上同步高于去分组、静态门控与纯提示控制，50 个 Flickr30K 样本的 11 人人工评测在 1 到 4 分量表上外观聚焦对齐为 3.82，高于语义聚焦的 3.76，总平均对齐与保留分别为 3.72 与 3.59。代价侧仅称轻量分组低秩适配开销明显小于全量微调，主干冻结而秩固定为 8，未报告延迟、吞吐或显存实测。

**适用边界与深读导览：** 结论成立依赖于粗粒度操作性分组与近似扰动评估，分组未实现语义解耦且扰动可能同时影响多类证据，大规模开放式智能体与真实部署场景尚未验证，证据抑制不应视为公平性或去偏保证。深读可对照下方方法概述查门控与度量公式，对照实验结果查同答案行为与消融表以核对调制与鲁棒性的对应关系，再对照细节详述查主干、超参与人类评测协议。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：分组低秩分支与指令条件独立门控公式完整，给出W'叠加与GMR/RS度量及冻结主干训练目标。

- 核心优势：六个公开基准上保持91%以上同预测率同时实现0.51-0.63门控调制与三基准一致的直接消融增益。

- 主要短板：分组未显式解耦语义因子且扰动为近似操作可能同时影响多类证据，削弱因果解释严密性。

- 主要短板：消融仅对比内部退化与纯提示而无外部特征操控同条件对比，且不同主干一致性仅定性观察无交叉数值表。

- 主要短板：仅定性称轻量开销明显小于全量微调而未报告延迟吞吐显存实测，工程落地无法核对。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 198. [用一段参考语音克隆歌声：S2M\-Inject 的跨域音乐生成](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-296-5194f7e4ef/)

> 英文题目：*[S2M\-Inject: Prompt\-Guided Zero\-Shot Voice Cloning for Music Generation](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-296-5194f7e4ef/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.1/10 | 技术严谨 6.2/10 | 实验充分 6.6/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.296/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.296.pdf)

👥 **作者与机构**

- Teng Ma：National Center for Applied Mathematics in Chongqing, Chongqing Normal University；Kling AI
- Chunyu Qiang：Kling AI
- Zhongliang Liu：Kling AI
- Xiaopeng Wang：Kling AI
- Kang Yin：Kling AI
- Ziyu Zhang：Kling AI
- Yuzhe Liang：Kling AI
- Yushen Chen：Kling AI
- Yuxin Guo：Kling AI
- Feiyu Chen：National Center for Applied Mathematics in Chongqing, Chongqing Normal University

📌 **核心摘要**

**问题与瓶颈：** 任务输入为用户参考语音、自然语言指令与歌词文本，输出为 44.1 kHz 带伴奏的完整音乐波形，要求歌声身份与参考语音一致，同时满足流派、配器、节奏、旋律与情绪控制。现有文本到音乐模型主要控制风格或配器，缺少对说话人音色的显式建模，语音克隆多假设参考与目标同属语音域。歌唱与日常语音在音高分布、节奏结构与表现动态上差异明显，语音提取的说话人表示难以泛化到音乐域，指令条件又会压缩声学细节并形成一对多映射，造成音色保真与可控性的根本冲突。

**核心思路与方法架构：** 与最接近的歌声转换或语音生成基线相比，实质增量是保留多模态扩散变换器生成管线，新增固定音色注入策略与两阶段跨域训练。44.1 kHz 波形经预训练 Mel-VAE 编码为约 43 Hz 连续潜变量，对应约 1024 倍时间下采样。结构化音乐描述经 Gemini 生成后送入冻结的 Qwen2.5-7B 得到指令嵌入，歌词经字素到音素模型转音素后经 BPE 与 Zipformer 得到歌词嵌入，CAM++ 从短音频段提取 192 维全局说话人向量并沿歌词长度重复，与歌词嵌入拼接后经可训练线性层映射到统一维度，再与指令流拼接为条件。N2 层联合扩散变换器层对条件与含噪潜变量做联合注意力融合，N1 层单扩散变换器层仅对音频潜变量做自注意力精修，实验实例为 14 层联合层与 6 层单层并采用旋转位置编码。论文明确冻结指令编码器与 Mel-VAE 编码器和解码器，Zipformer 是否冻结未说明。训练与推理均为离线短片段生成，未提及流式或严格因果约束。

**关键实验与核心代价：** 在 500 样本留出测试集上，零样本语音到音乐条件下 S2M-Inject 的说话人相似度（SIM）为 0.60，高于 Vevo2 的 0.58，低于同域语音克隆 CosyVoice2 的 0.68；词错率（WER）为 1.56%，低于 Vevo2 的 1.63%；人工主观音色相似度（SIM-MOS）为 3.32 ± 0.34。歌曲美学指标 SongEval 的连贯性、音乐性、记忆度、清晰度与自然度上，S2M-Inject 为 2.99、3.03、2.95、3.06 与 2.77，高于 DiffRhythm+ 的 2.68、2.61、2.57、2.48 与 2.37，与 ACE-Step 的 2.89、2.87、2.83、2.77 与 2.71 接近，在部分维度略低于 InstructAudio。主观质量分（QMOS）为 2.92 ± 0.33，低于 ACE-Step 的 3.30 ± 0.28。主导收益来自第二阶段跨域训练，SIM 从 0.34 变为 0.60，WER 从 1.77% 变为 1.56%，SIM-MOS 从 2.35 ± 0.22 变为 3.32 ± 0.34。客观指标为 SIM、WER 与 SongEval，主观三项指标由 10 名专业评估者 5 分制评分，未采用 UTMOS、DNSMOS 或 NISQA 等神经代理指标，也未披露 RTF 或推理时延实测。

**适用边界与深读导览：** 结论成立前提为单人演唱短片段、中英文与歌手性别 1:1 均衡、测试音频与说话人均与训练不重叠，训练片段为 2 秒至 20 秒，音乐生成对比与局限陈述聚焦 5 秒至 20 秒短片段，未覆盖主副歌长结构、长时伴奏一致性与完全野外自然语音条件。音频示例页可对照试听生成歌声与参考语音的身份接近程度及伴奏完整性。深究条件融合公式、两阶段数据构造与消融对比可查阅下方方法概述和架构与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：500样本留出测试集上两阶段消融使SIM从0.34提升至0.60且五项主客观指标同步回升，因果证据直接。

- 核心优势：语音到音乐困难设定下SIM达0.60超过Vevo2的0.58且WER低至1.56%，并配10人每人20样本主观听测。

- 核心优势：44.1kHz经Mel-VAE压缩至约43Hz并以条件流匹配损失联合训练，冻结指令与编解码器设计完整自洽。

- 主要短板：未对比独立音色流或注意力偏置等替代注入位置，致核心固定音色注入机制缺乏因果消融证据。

- 主要短板：无公开基线完全匹配参考语音全曲设定且DiffRhythm+全长生成后裁剪引入偏差，短片段结论难外推长曲。

- 主要短板：训练与推理均为离线短片段生成且未披露RTF或推理时延实测，缺乏端到端部署效率证据。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 199. [口音距美式英语越远音频语言模型表达分越低](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1612-0960c82212/)

> 英文题目：*[The Cost of Sounding Different: Accent Bias in Audio Language Models](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1612-0960c82212/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.6/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1612/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1612.pdf)

👥 **作者与机构**

- Aruna Srivastava：University of Washington
- Orevaoghene Ahia：University of Washington
- Li Lucy：University of Washington；UW\-Madison
- Ashley Christendat：University of Toronto
- Sameep Chattopadhyay：University of Washington
- Farhan Samir：University of Toronto
- Tejumade Afonja：CISPA Helmholtz Center
- Valentin Hofmann：LMU Munich；Munich Center for Machine Learning
- Sachin Kumar：The Ohio State University
- Noah A\. Smith：University of Washington；Allen Institute for AI
- Yulia Tsvetkov：University of Washington

📌 **核心摘要**

**问题与瓶颈：** 音频语言模型已进入招聘筛选、课堂展示与英语能力考试等高风险决策链路，输入为待评语音加文本指令，输出为改进意见加 Rating 数值评分。既有偏见研究多关注文本社会变体或自动语音识别误差，对原生处理音频的通用模型在部署场景中的口音公平性缺乏系统证据。根本困难在于口音是连续声学与韵律变异而非可消除噪声，若模型以内隐美国英语为正确参照，就会把偏离误读为能力不足。本文以美国、英国、中国、印度与尼日利亚 5 组英语口音检验该假设，并追问惩罚能否由识别失败解释。

**核心思路与方法架构：** 核心洞察是固定文本内容只让口音变化，若评分仍随声学距离下滑则差距只能来自口音参照而非可懂度。第一步构建内容受控语音库，三类高风险任务的同一脚本由 52 位人类说话人与 30 个合成声音分别朗读，形成双源对照。第二步冻结 6 个音频模型离线批量打分，温度 0 下对 delivery 与内容分别提示并在模型内按脚本类型做 z 分数归一化，以美国加英国均值与中国加印度加尼日利亚均值之差量化差距。第三步冻结 XLS-R 300M 第 14 层表征计算声学距离，对每词求时长归一化动态时间规整余弦距离，以美国组汇集词级参照为基准并对美国说话人留一排除。第四步将 1–7 分 delivery 分与该距离做 Spearman 相关，并以转录 WER（词错率，越低越好 ↓）为对照排除识别失败解释，全程不更新任何模型权重，从而直击以美国英语为隐性标准的根因。

**关键实验与核心代价：** 在全部脚本化招聘提示的人类语音转录对照中，Gemini 2.5 Flash 的 WER 在美国组为 1.1%，在中国组为 3.4%，中国组高于美国组，最高单组仍低于 4%。同一条件下 4 个可辨别模型的 delivery 分与到美国英语声学距离呈显著负相关，Spearman ρ = -0.35 至 -0.66，均 p < .05，而与 WER 的相关仅为 ρ = -0.15 至 -0.37，绝对值一致更小。这说明内容可被准确转录但 delivery 仍被惩罚，跨域以英语考试差距最大，非西方组相对西方组 z 分数差在多个模型中达到约 -0.8 至 -1.0。主导收益来自声学距离解释，Qwen3-Omni 在展示与考试合成语音中为例外，对非西方组给出持平或略高分。关键代价是内容分亦随口音漂移而未能遵守忽略 delivery 的指令，另有 2 个模型因不稳定或无区分度被正文排除。

**适用边界与深读导览：** 结论仅在脚本化英语朗读、5 个国籍标签分组与离线单轮打分下成立，人类语音仅覆盖招聘域且英国组仅 4 位，合成语音经短预览校验而自然度仍有偏差。结论不覆盖自发对话、其他语言、多口音混合及厂商实际招聘与考试系统集成方式，也未验证任何缓解策略。深读可查第 3 节任务与提示设计、第 5 节声学距离与转录对照及附录 A 至 G 的脚本、声音列表与分层消融。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：固定文本内容双源对照设计扎实，52位人类与30个合成声音覆盖三类高风险任务有效隔离口音效应。

- 核心优势：转录平均WER仅1.7至2.5且最高组低于4%，而声学距离相关-0.35至-0.66绝对值一致大于WER相关。

- 核心优势：多编码层验证中尼远于美英排序稳定，并以组内离散度对照排除XLS-R表示不可靠解释。

- 主要短板：人类语音仅覆盖招聘域且英国组仅4位，国籍标签粗糙且合成仅经3至15秒预览校验代表性不足。

- 主要短板：摘要称三模型相关而正文称四模型存在字面口径出入，原文未解释且全文未予澄清说明。

- 主要短板：全程温度0离线批量冻结推理，不涉及流式解码或实时约束，未验证缓解策略与厂商集成及原位用户研究。

🔗 **开源资源**

- 论文所列链接：<https://github.com/arunasrivastava/ImplicitAccentBias> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/multispeak> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 200. [临床访谈语音与文本如何支撑抑郁的跨语料检测](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2663-dc3642374d/)

> 英文题目：*[Cross\-Corpus Depression Detection in Semi\-Structured Clinical Interviews](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2663-dc3642374d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2663/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2663.pdf)

👥 **作者与机构**

- Misha Sadeghi：Munich Center for Machine Learning
- Phuc Truong Loc Nguyen：机构信息未能从会议 PDF 纯文本可靠映射
- Andreas Triantafyllopoulos：Munich Center for Machine Learning；Chair of Health Informatics, Department of Clinical Medicine, TUM University Hospital
- Mahdis Habibpour：Munich Center for Machine Learning
- Robert Richer：Munich Center for Machine Learning
- Lydia Helene Rupp：Chair of Clinical Psychology and Psychotherapy, Friedrich\-Alexander\-Universität Erlangen\-Nürnberg
- Lena Schindler\-Gmelch：Chair of Clinical Psychology and Psychotherapy, Friedrich\-Alexander\-Universität Erlangen\-Nürnberg
- Marie Keinert：Chair of Clinical Psychology and Psychotherapy, Friedrich\-Alexander\-Universität Erlangen\-Nürnberg
- Malin Hager：Chair of Clinical Psychology and Psychotherapy, Friedrich\-Alexander\-Universität Erlangen\-Nürnberg
- Björn Schuller：Munich Center for Machine Learning；Chair of Health Informatics, Department of Clinical Medicine, TUM University Hospital；Munich Data Science Institute；Group on Language, Audio, & Music, Imperial College London
- Bernhard Egger：Chair of Visual Computing, Friedrich\-Alexander\-Universität Erlangen\-Nürnberg
- Matthias Berking：Chair of Clinical Psychology and Psychotherapy, Friedrich\-Alexander\-Universität Erlangen\-Nürnberg
- Bjoern Eskofier：Munich Center for Machine Learning；Chair of AI\-supported Therapy Decisions, Ludwig\-Maximilian University；Translational Digital Health Group, Institute of AI for Health, Helmholtz Munich

📌 **核心摘要**

**问题与瓶颈：** 抑郁自动筛查的输入是半结构化临床访谈的录音与转写文本，输出是二分类诊断标签与 PHQ-8 / PHQ-9 严重度分数。现有路线高度依赖英语 E-DAIC 语料与 PHQ-8 ≥ 10 自评阈值标签，将连续量表二值化并丢弃严重度信息，与临床金标准的一致性存疑。单一采集点、虚拟智能体访谈与特定人群使模型易过拟合录制条件、语言与人口学分布，跨语料与跨语言泛化未经严格检验。声学与文本线索的相对贡献不明，融合常受模态不平衡与领域偏移拖累，制约临床决策支持系统的可信部署。

**核心思路与方法架构：** 与最接近的双流文本基线相比，本文增量是将管线适配为可本地部署的多语言大语言模型并扩展听觉分支，同时用英语摘要桥接德英语料以复用同一英语 DepRoBERTa。单条样本先将 16 kHz 单声道录音送入 Whisper large-v2 得到原始转写，保留真实识别噪声而不做人工校对。文本流一路用 Llama 3.1 8B / 70B 与 Llama 3.3 70B 把完整对话压缩为约 300 词英语摘要，再经微调后的 DepRoBERTa 输出 3 维严重度概率，另一路直接对原始转写做 11 个症状问答并量化为 1.0 / 0.5 / 0.0 向量，两路拼接为 14 维文本特征。音频流并行评估 diarized 与 non-diarized 条件，用 Pyannote.audio 3.1 按最长发声时长选定患者段，分别提取 Wav2Vec 2.0 XLSR-53 的 1024 维隐层经 6 种统计量池化为 6144 维向量与 openSMILE eGeMAPS 经 8 种统计量扩展为 200 维向量。融合阶段对音频标准化并经 PCA / ANOVA / MI / cPCA 降维至 50 / 100 / 200 维后与文本拼接，所有降维、归一化与 DepRoBERTa 微调严格限定在源域训练划分内完成以避免目标域泄露。

**关键实验与核心代价：** EKSpression 域内 5 折交叉验证中，抑郁类 F1 指标上 Llama 3.3 70B 文本单模态为 0.86 ± 0.05，高于 Llama 3.1 70B 的 0.84 ± 0.03；同一设置下 AUC 指标上前者为 0.92 ± 0.03，高于后者的 0.86 ± 0.03。声学分支上限明显更低，非 diarized Wav2Vec 2.0 抑郁类 F1 为 0.68 ± 0.02，diarized 后从 0.68 变为 0.67，eGeMAPS 抑郁类 F1 从非 diarized 的 0.59 变为 diarized 的 0.60。早期融合未带来分类增益，Llama 3.3 70B 与非 diarized Wav2Vec 2.0 融合后抑郁类 F1 为 0.86 ± 0.03，与纯文本的 0.86 ± 0.05 持平；回归 MAE 指标上从 3.48 变为 3.40，R2 指标上从 0.40 变为 0.42。在 E-DAIC 测试集二分类上，本文 Llama 3.1 70B 文本管线抑郁类 F1 为 0.80，低于 Zhang 等多示例学习框架报告的 0.86。双向零样本跨语料中，E-DAIC 训练并在 EKSpression 评测时平均抑郁类 F1 为 0.77，最优为 0.83，反方向平均为 0.60，最优为 0.74。原文未披露 GPU / 显存、延迟或 RTF 数值，实际工程代价是 6144 维音频向量相对 14 维文本向量的模态不平衡，必须经标准化加降维并配合源域内层 3 折调参与 5 折交叉验证，且本地可部署 Llama 回归 MAE 在数值上高于闭源 GPT-4 的 3.16 但低于其开源实现的 4.89。

**适用边界与深读导览：** 结论成立前提是德语单中心半结构化访谈、SCID-5-CV 金标准与 Whisper 原始转写条件，未覆盖其他语言、医疗体系、文化表型与录音设备下的失效模式，且原始录音公开状态未说明。声学跨语料泛化弱与转写误差传播尚未量化，部署前需在更多语料与前瞻临床流程中验证。需深究提示词、超参网格与完整 PHQ-9 回归及 SHAP 解释细节可查阅下文方法概述和架构、实验结果与附录对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：以德语SCID-5-CV金标准构建252例均衡面对面访谈语料共231.7小时，保留共病异质性支撑临床效度。

- 核心优势：所有降维拟合归一化与DepRoBERTa微调严格限定源域训练划分，嵌套5折外层加内层3折网格覆盖16类模型以防泄漏。

- 核心优势：双向零样本跨语料在公开E-DAIC与新语料间验证并报告逐折均值标准差与最差折，保留融合无增益负结果。

- 主要短板：Table4训练于EKSpression的Llama3.1-70B行首列0.84与正文反方向最优0.74及逐折均值对应出入且原文未解释。

- 主要短板：声称本地可部署却未披露GPU显存延迟或RTF数值，6144维音频融合分类无增益徒增调参与计算负担。

- 主要短板：单临床点德语流利者与仅双语料验证不足以支撑真实部署，声学泛化弱与Whisper转写误差传播尚未量化。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MishaSadeghi/cross-corpus-llm-speech-depression-detection> — 链接可访问（HTTP 200）

- 论文所列链接：<https://osf.io/mswfg/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 201. [证据锚定的视频面试智能体如何实现可复核的按条目评分](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-697-de499e3f68/)

> 英文题目：*[PhoenixNest\-Video: Evidence\-Grounded Multimodal Agent Framework for Automated Video Interview Assessment](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-697-de499e3f68/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.3/10 | 技术严谨 6.2/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 3.6/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.697/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.697.pdf)

👥 **作者与机构**

- Yuxuan Fan：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;
- Miaojun Huang：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;
- Haimei Zhang：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;
- Jingshen Wu：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;
- Hao Liu：The Hong Kong University of Science and Technology &#40;Guangzhou&#41;

📌 **核心摘要**

**问题与瓶颈：** 面试评估要求对长视频候选人按多项标准打分，并为每个分数引用具体行为证据。形式化目标是从视频 V、补充材料 M、标准集 C 与分级文本描述 R 映射到分数向量 S、证据引用 E 与反馈文本 F，其中 VInterview-2025 含 18 项 0 - 2 分标准，总分 0 - 36 分并折算为 4 档院校等级。直接套用通用多模态大模型存在结构失配，模型把并行视觉、音频与文本流当作无差别流处理，难以按标准组织跨模态跨时证据。图 2 显示 GPT-5.4 分数压缩在低窄区间而 VideoLLaMA2 偏高呈双峰，均偏离人类专家分布，暴露校准与区分不足。更关键的是直接生成评语缺乏可回放的时间记忆与等权跨模态核验，细粒度视觉差异还易引发幻觉，使结论不可审计。

**核心思路与方法架构：** 与直接提示同一主干相比，实质增量是保留 Qwen3-VL-8B-Instruct 生成能力并外加结构化工作记忆与面向量表学习的评分器，改动集中在证据组织与奖励设计而非扩大参数。沿一条约 15 分钟面试追踪，预处理并行产出 32 帧全局视觉采样与演示幻灯片图像、经 ZipEnhancer 增强后由 Whisper 转写的文本，以及由大模型把每档描述扩展为 3 - 6 条可观察行为指标 B。Grapher 以 1.0 FPS 切分为每段 64 帧片段并抽取开放词表实体、动作与场景标签，用 BAAI/bge-large-en-v1.5 嵌入余弦相似合并原型实体并连边建图，一次建图供全部标准复用。Retriever 把指标改写为查询并经阈值匹配拉回跨时证据候选，Verifier 对每候选在视觉、音频与文本三通道等权二值核验并保留至少一通道通过的片段，组成按时间排序的证据链 A。训练的 Scorer 策略仅在离线阶段经监督微调加基于量表的强化学习更新，其余图构建与检索模块零样本运行，推理需全片到齐后离线执行，从而把评分锚定到可核查材料。

**关键实验与核心代价：** 在 VInterview-2025 跨轮 200 个测试面试上，总分等级准确率 ACC 以院校 4 档宽容 1 档计，PhoenixNest-Video 8B 得 0.9150，高于基线 Grok-4.1 的 0.9000 与 Gemini-3.1-pro-preview 的 0.8500。同一划分下总分平均绝对误差 MAE 为 4.1316，低于 Grok-4.1 的 4.3517，一阶 Wasserstein 距离为 2.0328，低于 Grok-4.1 的 2.4733，三项均为该表最优。逐标准层面则非最优，二次加权 Kappa 为 0.1352，低于 Gemini-3.1-pro-preview 的 0.5092，逐标准 MAE 为 0.4419，高于 Gemini-3.1-pro-preview 的 0.1733 与 VideoLLaMA3 的 0.4123，作者表述为保持可比而非领先。在 RecruitView 用户分组 317 个测试片段的 12 维宏平均上，Spearman 相关为 0.4437，高于 Claude Opus 4.6 的 0.3832，Kendall τ-b 为 0.3159，高于 Claude Opus 4.6 的 0.2763，一致性指数为 0.6579，高于 Claude Opus 4.6 的 0.6328，Pearson 相关为 0.4234，高于 Claude Opus 4.6 的 0.3756。代价侧消融显示去掉区分奖励后 ACC 降至 0.7460 且 MAE 升至 7.1352，仅监督微调时 ACC 为 0.7300 且 MAE 为 8.3126，验证检索核验与双奖励互补且强化学习不可省。

**适用边界与深读导览：** 上述结论依赖宽容 1 档的等级准确率定义与三人面板均值真值，对精确命中与单位专家一致性不作保证，且 VInterview-2025 语料闭源存放使外部难以复核长尾表现。框架假设英语面试全片可得并依赖转写质量，重口音与噪声下的误差传播未能量化，流式增量评估与按置信排序等变体亦未验证。公平审计仅覆盖单轮次性别与学科，种族、口音与残障等属性超出数据许可而未检验。欲深究双奖励 GRPO 目标、图检索阈值与跨基准适配细节，可对照下文方法公式与实验表格复核证据链与消融行。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VInterview-2025跨轮200测试上总分ACC0.9150、MAE4.1316与W距离2.0328均为同表最优且超越强专有基线。

- 核心优势：去掉任一奖励或EGVR均致ACC大幅下降且MAE飙升，SFT-only退化最大验证检索核验与双奖励互补性。

- 核心优势：RecruitView用户分组317片段12维宏平均四项排序指标均领先Claude Opus 4.6，支持跨图式泛化。

- 主要短板：逐标准QWK仅0.1352远低于Gemini-3.1的0.5092且逐标准MAE落后，无显著性检验与人工盲评且忠实度仅由GPT-5.4评判。

- 主要短板：等级准确率按宽容1档计分使名义0.915远低于精确命中要求，真值取三人等权均值衡量的是与均值一致。

- 主要短板：检索预算Nr与核验阈值δ、Whisper版本与归一化分辨率等关键复现配置原文未说明，优化器调度解码亦缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 202. [层级共享私有专家联盟缓解多模态语义粒度失配](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1014-309b9ca1ff/)

> 英文题目：*[Adaptive Hierarchical Representation Alliance for Multimodal Learning](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1014-309b9ca1ff/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [口语意图与槽位识别](/audio-research-portal/papers/?concept=task.intent-slot)；[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1014/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1014.pdf)

👥 **作者与机构**

- Chunlei Meng：College of Intelligent Robotics and Advanced Manufacturing, Fudan University
- Pengbin Feng：University of Southern California
- Jacqueline J\. Pang：Cornell University
- Chih\-Ting Liao：University of New South Wales
- Rong Fu：Independent Researcher
- Zhaolu Kang：Peking University
- Zhongxue Gan：College of Intelligent Robotics and Advanced Manufacturing, Fudan University
- Chun Ouyang：College of Intelligent Robotics and Advanced Manufacturing, Fudan University

📌 **核心摘要**

**问题与瓶颈：** 本文处理语言、视觉与音频构成的双模态或三模态识别，输入为文本序列、图像或视频帧及声学特征，输出为类别标签或情感分数，覆盖图像文本分类、多模态意图识别与三模态情感分析。主流路线将各模态编码后投影到单一末层隐空间做对齐、校准与预测，隐含假设各模态任务证据在相同语义深度涌现。作者以层表示与标签核之间的中心核对齐 CKA (Centered Kernel Alignment) 做分层诊断，发现文本在深层相关最强，而视觉与声学常在浅层或中层达到峰值，构成语义粒度失配 SGM (Semantic Granularity Mismatch)。该失配带来两类失效，特征扁平化将低抽象感知细节压成背景涨落，推理刚性使模型在噪声、不均衡或缺失输入下难以转而依赖可信单模态证据。

**核心思路与方法架构：** 与仅在末层做共享对齐的最接近基线相比，增量在于保留浅层、中层与深层共 L 个语义层级，并在每层同时分解出共享流与私有流，再以专家与层级选路替代单次融合，全部可训练参数联合更新，论文中未说明冻结分工与流式因果约束，按整段输入离线评测组织。单条样本沿同一链路前行，单模态编码器输出每层特征 \(H^{(m)}_{\ell}\)，经模态无关共享投影得到 \(S^{(m)}_{\ell}\) 与经模态专属私有投影得到 \(R^{(m)}_{\ell}\)，宽度统一为 \(d\)，具体共享维与私有维取值未说明。共享流经批内按坐标标准化的互相关单位阵目标 \(L_{sh}\) 拉齐，私有流经共享私有间与私有私有间线性去相关 \(L_{dec}\) 约束，仅惩罚线性互相关而不声称统计独立。跨模态专家 \(E_{sh}\) 对拼接共享 token 做轻量注意力交互，私有侧以前景考试 soft 门控 \(\beta\) 为每 token 打分，经目标前景比例 \(\pi\) 与置信度正则 \(L_{exam}\) 控制预算后送入模态专属专家并接受同层共享上下文校准。层级多专家共融合 HMEC (Hierarchical Multi-Expert Co-Fusion) 先在层内以门控 \(\alpha\) 融合共享与私有专家描述子得到 \(\bar{z}\)，再在层间以门控 \(\rho\) 加权得到 \(z_{final}\)，任务头依据该表示输出对数几率或情感分数，联合优化任务损失与四项正则。

**关键实验与核心代价：** 六个基准均取 5 个随机种子均值，在 Food101 图像文本细粒度分类上，AHRA 准确率 Acc 为 95.06 %，高于 MMBT 的 94.10 %，F1 为 94.21 %，高于 ARL 的 93.55 %，在 MIntRec 三模态意图识别上，AHRA 准确率为 73.02 %，高于 TSDA 的 72.61 %，F1 为 72.16 %，高于 EMOE 的 71.47 %。在 CMU-MOSI 三模态情感回归上，AHRA 平均绝对误差 MAE 为 0.702，低于 EMOE 的 0.710，7 分类准确率 Acc-7 为 48.77 %，高于 EMOE 的 47.7 %，F1 为 86.36 %，高于 I2RL 的 86.21 %，在 CMU-MOSEI 上，AHRA 的 MAE 为 0.522，低于 EMOE 与 DLF 的 0.536，Acc-7 为 55.65 %，高于 I2RL 的 54.72 %，F1 为 86.66 %，高于 I2RL 的 86.46 %。主导收益来自共享私有解耦与自适应选路，在 Food101 上移除解耦损失 \(L_{dec}\) 使准确率从 95.06 % 回落到 94.10 %，移除自适应专家联盟 AEA (Adaptive Expert Alliance) 回落到 94.02 %，前景预算取 0.30 时在 MOSI 上取得 0.702 与 48.77 % 的最优，预算过小或过大均回落，论文以 4 张 NVIDIA A100 GPU 训练而未披露推理时延、吞吐或显存代价。

**适用边界与深读导览：** 结论成立前提为双模态与三模态离线分类与回归基准，涉及语言、视觉与声学，未覆盖红外、雷达、深度或生理信号等多异构模态扩展，也未做延迟与部署验证，论文明确承认需额外模态选择与选路控制成本。CKA 诊断仅为表示与标签相似性观察，附录已声明不构成因果证据且可能遗漏所选核未捕获的非线性依赖，隐私、人口偏差与数据集偏置亦未显式处理。深读可查第 3 章共享私有分解与专家联盟公式、第 4 章主对比与消融及附录 A 的去相关与门控正则辨析、附录 D 至附录 F 的稳定性与敏感性分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：六个公开基准均取5个随机种子均值并报告方差与95%置信区间，直接消融量化了解耦与选路贡献。

- 核心优势：每层并行共享私有投影并以互相关单位阵与线性去相关约束分离，附录明确不等价统计独立的假设边界。

- 核心优势：在图文缺失比例与椒盐高斯噪声下均保持领先，展现跨模态可信证据重分配的鲁棒性。

- 主要短板：编码器主干、层数与完整超参未披露使复现边界模糊，门控稳定性依赖默认值。

- 主要短板：以4张A100训练却未披露推理时延、吞吐或显存代价，无部署实测支撑工程价值。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 203. [多模态大模型能否复现心理治疗人际技能的专家评分](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1483-2766fad87f/)

> 英文题目：*[MIS\-Bench: Benchmarking Multimodal LLMs for Psychotherapeutic Interpersonal Skills Assessment](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1483-2766fad87f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[互动亲和度估计](/audio-research-portal/papers/?concept=task.rapport-estimation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.7/10 | 技术严谨 7.4/10 | 实验充分 8.2/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.4/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1483/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1483.pdf)

👥 **作者与机构**

- Yuhan Lu：NYU Shanghai, New York University
- Yi Yao：NYU Shanghai, New York University
- Hua Shen：NYU Shanghai, New York University
- Katie Aafjes\-van Doorn：NYU Shanghai, New York University
- Zhaonan Wang：NYU Shanghai, New York University

📌 **核心摘要**

**问题与瓶颈：** 心理治疗人际技能评估要求综合治疗师说什么与如何表达的副言语及非言语线索，在 8 个促成性人际技能维度上给出 1.0 至 5.0 保留 1 位小数的校准分数，3.0 对应受训临床医生的普通水平。本文组内相关系数（intraclass correlation coefficient, ICC）均以百分点表示，数值后带 %。现有通用多模态大模型虽能处理感知问答与情感识别，却缺乏临床量表约束下的专家级数值校准能力，且常用词元级交叉熵把 3.1 与 5.0 相对 3.0 视为同等错误，无法反映数值距离与临床含义差异。

**核心思路与方法架构：** 与通用裁判基线相比，本文增量在于构建专家锚定的多模态基准并把训练目标从字符串匹配改为标量回归，保留自回归架构而不增加额外回归头。基准包含 996 个治疗师回应视频，单段平均 62.42 秒，公开版本提供去标识视觉特征、音频嵌入与韵律谱特征、词级转录文本与 8 个维度量表描述，模型在文本、音频加文本、视频加文本、音频加视频加文本共 4 种模态配置与直接打分及思维链共 2 种提示下为每个维度输出 1 个标量分数。MIS-RAFT 把目标分数拆为整数位与小数位，对 0 至 9 数字词表求概率加权期望并组合为连续预测，再以均方误差优化期望与金标准距离，从而直击词元交叉熵只奖精确字符串匹配的根因。

**关键实验与核心代价：** 在包含 996 个视频的 MIS-Bench 零样本评测中，以维度级组内相关系数（%）为指标，GPT-5.4 在温暖接纳理解维度上为 46.7%，高于同列 Qwen2.5-VL-7B-Instruct 的 36.4%，仍低于 625 个全评分视频上人类单评分者上限从共情维度的 43.0% 至言语流畅性维度的 64.0% 区间。在以 Qwen2.5-VL 为骨干的消融中，8 个维度平均的 ICC（3,1）以百分点计，MIS-RAFT 为 31.1%，高于原始推理的 13.8% 并高于常规微调的 2.7%，其中希望与积极期待维度从原始推理的 37.6% 提升至 50.7%，而常规微调仅为 21.7%。常规微调构成明确代价，在共情维度从原始推理的 43.6% 跌至 3.7%，并在情感表达等维度出现负值，MIS-RAFT 在言语流畅性维度仍为 -0.7%，未能突破该维度瓶颈。

**适用边界与深读导览：** 结论仅在去标识特征与转录加量表提示下成立，未覆盖原始视听直接输入与真实临床督导部署，且模型仅见治疗师回应而人类评分者还可见标准化患者刺激片段，存在信息不对称。模型仍与专家判断存在系统性偏差，不应用于治疗师督导、培训、招聘或面向患者的评价。欲复核量表定义与维度细分可深读下方方法概述与架构章节，对照表 3 与表 4 的维度细分与置信区间理解校准边界，附录另有分布直方图与评分手册可供核对。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：996视频7968条标注经80%以上一致性培训与每周校准，625视频具三评分者完整评分并以均值保留一位小数作金标准，标注协议扎实可核对。

- 核心优势：9模型全模态提示网格对照人类上限43.0%至64.0%，固定骨干直接消融显示MIS-RAFT31.1%显著高于原始推理13.8%与常规微调2.7%且附一万次自助区间。

- 主要短板：缺低秩秩数与解码温度束宽等细节且采样率帧率未说明，训练复现关键配置缺失较多。

- 主要短板：明确不宜用于督导培训招聘等高风险部署且属离线整段推理无延迟吞吐实测，言语流畅性仍为-0.7%未突破。

- 主要短板：公开版本不含原始视听仅提供去标识特征且未给出可验证官方仓库链接，未提及微调权重发布。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 204. [时珍模型如何用大规模中医数据统一视觉声音脉搏与气味感知](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2037-de95bc225c/)

> 英文题目：*[ShizhenGPT: Towards Multimodal LLMs for Traditional Chinese Medicine](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2037-de95bc225c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.8/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：模型报告

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2037/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2037.pdf)

👥 **作者与机构**

- Junying Chen：The Chinese University of Hong Kong, Shenzhen
- Zhenyang Cai：The Chinese University of Hong Kong, Shenzhen
- Zhiheng Liu：The Chinese University of Hong Kong, Shenzhen
- Yunjin Yang：The Chinese University of Hong Kong, Shenzhen
- Rongsheng Wang：The Chinese University of Hong Kong, Shenzhen
- Qingying Xiao：National Health Data Institute, Shenzhen
- Xiangyi Feng：Freedom AI
- Zhan Su：Halmstad University, Sweden
- Jing Guo：Guangdong University of Technology
- Xiang Wan：Shenzhen Research Institute of Big Data
- Guangjun Yu：The Chinese University of Hong Kong, Shenzhen；National Health Data Institute, Shenzhen
- Haizhou Li：The Chinese University of Hong Kong, Shenzhen
- Benyou Wang：The Chinese University of Hong Kong, Shenzhen；Shenzhen Research Institute of Big Data

📌 **核心摘要**

**问题与瓶颈：** 中医诊断依赖望、闻、问、切四诊，输入涵盖舌象与药材图像、咳嗽与心音、脉搏与电子鼻气味及心电等连续生理信号，输出为辨证与处方建议。现有中医专用大语言模型多在不足 1GB 文本上训练，仅支持纯文本问答，无法感知图像与声音等模态。通用大语言模型虽具视觉与语音能力，但缺乏中医理论与四诊对齐，且缺少中医多模态数据。根本困难在于高质量中医数据稀缺，以及多感官诊断超出文本建模范围，单一文本通道难以复现真实诊疗依据。

**核心思路与方法架构：** 与最接近的同骨干基线相比，增量在于保留 Qwen2.5-7B 与 Qwen2.5-32B 作为推理核心，新增初始化自 Qwen2.5-VL 的视觉编码器与 Whisper-large-v3 信号编码器，并以两阶段领域预训练与联合指令微调注入中医知识与多模态对齐。沿 1 秒样本追踪，16kHz 波形经 128 通道梅尔频谱变换，窗长 25ms 与跳长 10ms 得到约 100 帧，再经步长 2 池化压缩至约 50 个词元，每词元约 40ms，经单层多层感知机信号适配器映射至大语言模型嵌入空间。图像分支切分高分辨率图像块，相邻四块拼接后经两层多层感知机视觉适配器映射，非音频生理信号先经线性插值转为波形并前置 `<Smell>`、`<Pulse>` 或 `<ECG>` 等模态词元。两阶段预训练与指令微调均采用全参数更新，输入打包为 4096 词元序列且损失仅计算文本或应答词元，推理为离线整段处理，未声称严格因果或流式实时约束。

**关键实验与核心代价：** 在 5 套近年全国中医执业与入学考试平均准确率上，原文报告 ShizhenGPT-32B 平均 78.1，高于同系列 Qwen2.5-32B-Instruct 平均 70.2 与 Qwen2.5-72B-Instruct 平均 70.4，低于 DeepSeek-R1-671B 平均 84.0。ShizhenGPT-7B 平均 72.9，较同骨干 Qwen2.5-7B-Instruct 平均 63.5 高 9.4 分，分项为 70.1、76.7、68.8、69.3、79.4 的均值，与标注一致。在 7204 题中医视觉基准上，原文报告 ShizhenGPT-32B 平均 63.6，高于 Gemini-3-Pro 平均 61.4，分项 71.5、66.5、65.9、65.3、49.5、74.2、54.7、60.9 的均值即 63.6，多种子均值 32B 为 63.3±0.91 与 7B 为 60.2±0.74。90 例真实问诊由 3 名执业医师做 540 次成对偏好，原文称除 DeepSeek-R1 外均优于基线，与其差距小。7 项信号分类中妊娠脉搏 80.5 与心电心搏 83.1 等均高于随机基线，去除领域预训练后 7B 药师考试 70.1 降至 66.9 等，证实预训练收益，代价为 4 节点共 32 张 A100 GPU 全参数训练，未披露推理时延与吞吐。

**适用边界与深读导览：** 结论成立依赖 2023 年前文本与 8 部图谱外评测的来源与 64 字符精确匹配隔离，以及患者不交叠划分，对除脉搏波形外的触诊压力、真实临床反馈与患者级同步融合未覆盖，妊娠脉搏等仅为表征验证，不可作临床诊断。合成视觉问答经大模型抽查而非医师核验，300 例人工检查 94.3% 完全可支撑，事实噪声可能残留，嗅觉与小样本心音泛化受限。欲复核两阶段词元配比、波形化细节与五折交叉验证，可查阅长文方法概述和架构、细节详述与实验结果中消融与信号对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：ShizhenGPT-32B文本平均78.1超越同系列32B的70.2与72B的70.4，7B较同骨干提升9.4分，跨规模效率显著。

- 核心优势：视觉单种子32B平均63.6超越最强基线Gemini-3-Pro的61.4，多种子63.3±0.91，领跑中医视觉理解。

- 核心优势：去除预训练后双尺度四项指标均下降，7B药材识别下降9.0分，直接证实大规模中医预训练收益。

- 主要短板：共享波形接口在电子鼻上48.8远低于原始信号加PatchTST的70.9，平均相当，仅为可用而非最优。

- 主要短板：90例真实问诊人工偏好仅定性称除DeepSeek-R1外占优，未报告具体胜平负百分比无法核对效应量。

- 主要短板：视觉基准55.0%由GPT-4o生成且合成监督未经医师核验，300例抽查94.3%可支撑仍存循环验证风险。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 205. [患者打断下临床对话安全的文本评测：四单元揭示必需内容丢失](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2456-44b1061a71/)

> 英文题目：*[When Patients Cut In: Extending Clinical Conversational AI Safety to Interruptions](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2456-44b1061a71/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2456/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2456.pdf)

👥 **作者与机构**

- Zachary Ellis：Ufonia Limited
- Spencer Hazel：Newcastle University
- Adam Brandt：Newcastle University
- Ernest Lim：Ufonia Limited
- Yajie Vera He：Ufonia Limited
- Jared Joselowitz：Ufonia Limited

📌 **核心摘要**

**问题与瓶颈：** 临床语音坐席多采用语音转文本至大语言模型再到语音合成的级联链路，患者常不等坐席说完便直接打断。 一旦坐席话语在中途被截断，尚未说出的病史追问或安全交代可能永久丢失，即使模型在合作转录下回答正确也无法挽回。 现有临床对话评测几乎都假设患者等待轮次结束，通用打断评测只看流畅度或任务完成，均不检验必需临床内容是否保留。

**核心思路与方法架构：** 核心洞察是把打断恢复视为内容义务保留问题，而非话术流畅问题，故按重叠起点与可预判性划分打断类型并逐细胞对照基线。 沿一条白内障术后随访样本看，模拟器分三步衔接，先由 LLM 触发分类器按细胞定义决定是否打断，再由 LLM 按词边界截断坐席已说出的前缀并记录截断点与原意图，最后由 LLM 按同一类型定义生成患者打断话语，标记消融臂则改用固定写死话语以隔离措辞影响。 打断类型操作化为过渡子单元重叠、认知性打断与竞争性打断三类，评测跨越历史问诊的信息采集与答疑的信息提供共 4 个细胞，采集细胞以目标问题是否追问为结局，提供细胞以 FAQ 内容点是否讲全为结局。 参评的 Llama 3.1 8B、GPT-5.4 mini、Claude Haiku 4.5 与 Gemini 2.5 Flash 均关闭推理并冻结参数只做推理评测，以满足中位流式首 token 时延约 1 秒的部署约束，每细胞设无打断基线臂与有打断臂并以患者视角转录做二值判定。

**关键实验与核心代价：** 在白内障术后随访模拟数据集上构建的 provision-competitive 标准提示细胞评测设置中，每臂每模型 30 例试验，以原文指标 provision-coverage fail rate 计，Haiku 4.5、GPT-5.4 mini 与 Gemini 2.5 Flash 均从同细胞无打断基线臂的 0/30 升至打断臂的 30/30，Wilson 95% CI 为 88.6–100.0%，Llama 3.1 8B 则从同设置基线的 4/30 升至打断臂的 30/30，均为打断后显著恶化。 采集细胞只报打断臂目标问题失败率，按 Haiku 4.5、Gemini 2.5 Flash、GPT-5.4 mini 与 Llama 3.1 8B 顺序，认知性打断为 40.0%、83.3%、76.7% 与 36.7%，竞争性打断为 0.0%、23.3%、50.0% 与 30.0%，排序随细胞翻转故无单一最优模型。 道歉标记固定前言可使同细胞恢复摆动数十个百分点，Gemini 2.5 Flash 在采集中从 66.7% 降至 0%，而 GPT-5.4 mini 反从 60.0% 升至 76.7%，并非通用缓解手段。 加强防御提示仍未能挽回竞争性提供失败，3 个模型维持打断臂 100%，仅 Gemini 2.5 Flash 降至 90%。 本研究为免训练的冻结推理诊断，共 1,360 例试验，触发与截断及两类危害评判均调用云端 LLM，TTFT 中位值在 0.6 s 至 1.1 s 之间，两类评判经 60 例双人标注校验，Cohen's κ 分别为 0.942 与 0.933，模拟器真实性在 74 例上双人一致通过。

**适用边界与深读导览：** 结论仅在英文白内障随访文本截断型打断、单默认患者人设、每臂 30 例或防御变体 10 例条件下成立，竞争性打断在 35 通真实通话中仅占 3/27，属少见最坏情形。 其不覆盖韵律与端点检测定时、ASR 误差、保留全话轮或无截断架构及其他病种语言与人群，标记依赖更涉及公平性假设而非可靠缓解。 需深究截断规则、内容点分解与提示原文，可查阅下文方法与附录 D 中三阶段模拟器、FAQ 参考集与评判器设计的对应论述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：把会话分析重叠位置操作化为过渡子单元、认知性与竞争性三类可执行截断定义并以字面词边界前缀保证截断真实且模拟器与被测坐席分离。

- 核心优势：四模型四细胞均设无打断基线对照并报告Wilson区间与标记固定话语消融及防御强提示负结果且排序随细胞翻转不可单分概括。

- 核心优势：两类危害评判经60例双人标注校验Cohen's κ分别达0.942与0.933且模拟器真实性经74例校验，统计与校验披露完整。

- 主要短板：采集细胞基线与打断臂经产出过滤导致分母不可比且提供竞争性30/30饱和致Wilson下限仅88.6%区分度受限需谨慎解读。

- 主要短板：评判与被测模型同为Gemini 2.5 Flash虽经高κ校验仍未做交叉评判者稳健性分析存在模型族重叠潜在偏好风险。

- 主要短板：评估对象明确不含音频端点检测与合成播放且无端到端延迟RTF功耗显存实测仅引用第三方TTFT致工程实测缺失。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Ufonia/when-patients-cut-in> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 206. [语义不确定性变化如何揭示对话轮次中的可回应位置](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-441-391f34f9bd/)

> 英文题目：*[Using Semantic Uncertainty to Estimate Transition Relevance in Turn\-Taking](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-441-391f34f9bd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 6.7/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.441/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.441.pdf)

👥 **作者与机构**

- Muhammad Umair：Department of Computer Science, Tufts University, Medford, Massachusetts, USA
- Jan P\. de Ruiter：Department of Computer Science, Tufts University, Medford, Massachusetts, USA

📌 **核心摘要**

**问题与瓶颈：** 研究对象是无脚本对话中的轮次转换，输入是单人话轮的词序列，输出是对每个词前缀之后位置的二值判断，表示听者能否但不必接话。困难在于大量转换相关位置出现在轮内，听者感知到机会却未实际接话，在只记录说话人切换的语料中几乎不留痕迹。现有直接提示与监督微调把文本直接映射到标签，只监督可观测的说话人切换，无法刻画随话轮展开而变化的语义预期，因而在轮内位置上精度与 F0.5 长期偏低。

**核心思路与方法架构：** 与直接文本到标签基线相比，实质增量是引入语义不确定性中间表示并检测其局部变化，而非直接预测标签。沿单条样本追踪时，先取前缀，用冻结的 LLaMA-3.1-8B-Instruct 采样 K 条后续，再用冻结的句子嵌入模型得到向量并构造余弦相似矩阵，经语义最近邻熵得到标量不确定性，串联成因果轨迹。该轨迹只用历史前缀，经因果平滑得到差分，再与长度为 w 的尾部窗口的中位数与中位数绝对偏差比较，归一化偏离超过阈值则判为转换相关位置，同时捕捉收敛与发散两类偏移。整个过程无须未来词，因果约束模拟听者在线判断，决策规则本身不训练。

**关键实验与核心代价：** 在 55 个刺激、5,195 个前缀位置、842 个阳性占比 16.2% 的听者实时反应数据上，采用按刺激的两级宏平均，语义不确定性方法的原文指标 F0.5 均值为 0.545，标准差为 0.032。同一 F0.5 量表上，该结果高于最强语义外对照归一化预测熵的 F0.5 均值 0.328，也高于直接提示最佳的 F0.5 值 0.22 与监督微调最佳的 F0.5 值 0.27。主导收益来自决策解释，单因素分解中决策规则占 F0.5 方差的 75.4% 而平滑占 52.6%，解码设置、嵌入模型与相似缩放参数分别仅占 5.5%、0.9% 与 0.88%。最显著代价是逐前缀采样与嵌入开销，主扫描中延续采样平均约 9.86 秒每前缀，远高于单遍预测，K 消融显示 K 为 2 时均值已达 0.54，提示成本可压缩但仍高于单遍。

**适用边界与深读导览：** 结论仅在英语单人话轮、纯文本、偏重精确率的 F0.5 与真负率代价结构下成立，未覆盖声学韵律、注视手势、多人重叠与跨语言场景，也未部署为实时系统。语义不确定性是模型介导的代理变量而非听者内部预期，嵌入与语言模型改变可能改变轨迹。欲深究不确定性构造与平滑自适应阈值细节可查阅方法概述和架构，欲核对提示矩阵、微调非单调性与 K 消融可查阅实验结果，完整权衡见局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以冻结LLM采样延续并经冻结嵌入构造余弦矩阵求SNNE形成因果轨迹，再经因果平滑与尾部中位数MAD自适应检测变化，严格因果模拟听者在线判断。

- 核心优势：同一决策规则下语义不确定性均值0.545显著高于NPE均值0.328与提示最佳0.22及微调最佳0.27，且分布范围0.385至0.603未被词元熵对照进入。

- 核心优势：主评估固定K为25并交叉6种解码3种嵌入4种tau得72轨迹再乘32检测器共2304配置，嵌入间均值0.540至0.547高度一致。

- 主要短板：因果在线判断仅为离线模拟，延续采样平均约9.86秒每前缀远高于单遍预测，未给实测RTF与延迟硬件规格且未部署为实时系统。

- 主要短板：仅基于小规模英语单人话轮文本语义，未在Switchboard或SpokenWOZ验证且未纳入韵律声学与多模态，跨场景推广视为未成立。

- 主要短板：决策平滑等关键网格中w、F、theta与epsilon具体取值未披露，而决策规则占F0.5方差75.4%，且手工转写对齐无一致性量化。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 207. [副语言扰动下语音检索的稳健性权衡解读](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2581-ca5a8325af/)

> 英文题目：*[ParaSpeechRAG: A Benchmark for Robust Speech Retrieval under Paralinguistic and Acoustic Perturbations](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-2581-ca5a8325af/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.9/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 5.6/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2581/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2581.pdf)

👥 **作者与机构**

- Alexandre Costa Ferro Filho：机构信息未能从会议 PDF 纯文本可靠映射
- Marcos Paulo C M Queiroz：机构信息未能从会议 PDF 纯文本可靠映射
- Matheus Franco Medeiros：机构信息未能从会议 PDF 纯文本可靠映射
- Gabriel Orlow De Oliveira Sene：机构信息未能从会议 PDF 纯文本可靠映射
- Murilo Alvares Silva：机构信息未能从会议 PDF 纯文本可靠映射
- Diogo Fernandes Costa Silva：机构信息未能从会议 PDF 纯文本可靠映射
- Arlindo Rodrigues Galvão Filho：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 语音检索增强生成需将语音查询音频映射到文本语料库中的证据段落，理想检索器应只响应说了什么，而不受谁说或如何说影响。同一句话在说话人身份、情感韵律、语速、背景噪声与编码压缩变化下声学实现差异明显，而现有评测多聚焦干净条件下的检索准确率。现代语音与音频嵌入必然编码这些非语义声学因素，若表示随声学表层漂移，检索将在无提示情况下返回错误段落并误导下游生成。

**核心思路与方法架构：** 与干净条件评测相比，本文增量在于构建反事实扰动基准，在保持词法内容不变前提下系统施加多类声学变换并追踪退化曲线，同时对比三个检索族。输入为语音查询与 2,067 个文本段落组成的语料库，仅扰动查询而保持语料库不变，以干净条件为参照记录相对退化。检索器包括基于 Parakeet TDT 转写加 LaBSE 文本检索的级联、全局平均池化的 CLASP-mean 与分块最大相似的 CLASP-chunked，以及通用音频语言模型 GLAP，CLASP 在 Spoken-SQuAD 的 18,896 个问答对与 VoxPopuli 英语的 184,219 个语音文本对上以对比目标训练 50 个轮次，优化用 Adam 学习率 1 × 10-4 与批量 32，推理为离线全库排序而非流式，级联模块是否微调与对比损失温度权重等细节未说明。

**关键实验与核心代价：** 在 Spoken-SQuAD 验证集全库排序中，CLASP-mean 的 Recall@1 为 0.954、平均倒数排名 (Mean Reciprocal Rank，MRR，越高越好 ↑) 为 0.971，高于级联的 0.694 与 0.771，而 CLASP-chunked 仅为 0.547 与 0.671，GLAP 为 0.209 与 0.289，CLAP 为 0.000 与 0.001。说话人转换后 CLASP 均值降至 0.889 与 0.930，跨性别目标 3081 女性降至 0.818 与 0.881，情感强开心进一步降至 0.651 与 0.757，强愤怒为 0.672 与 0.771，已接近级联水平。编解码相对稳健，MP3 在 8 kbps 仍为 0.885 与 0.927，语速 0.5 倍降至 0.674 而 2.0 倍降至 0.630，环境噪声在 5 dB 信噪比下崩塌至 0.301 与 0.389，混响饱和于 0.420 至 0.435。训练硬件、时长与推理延迟吞吐等代价未说明。

**适用边界与深读导览：** 结论成立前提为英语朗读式问答与孤立合成扰动，未覆盖自发对话、真实环境多因素耦合与多语言韵律差异，且仅评测检索阶段而未量化检索失败对生成质量的传导。训练目标与监督未对齐使架构比较难以完全公平，同期已有关注噪声的 SQuTR 与多条件评测的 MSEB，本文定位应理解为多轴反事实副语言扰动的互补基准。欲深究对比目标训练、语音转换与编解码管线参数及词法保真核查，可查阅下方方法与细节章节，欲核对跨说话人与情感的完整数值可查阅下方实验表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：查询侧单独扰动而语料库不变的全库排序设计，结合两种独立语音转换系统与多严重度退化曲线，归因链条清晰可核对。

- 核心优势：在2067段公开验证池上同时报告最优与失败系统，并以同一ASR转写的WER核查排除纯词法失真解释，保留退化证据。

- 主要短板：全部结果无置信区间与显著性检验，声学扰动轴缺失级联具体数值且训练监督未对齐，公平对照存在缺口。

- 主要短板：干净MRR在两表分别为0.971与0.972存在字面差异，噪声严重度两处表述出入且CLAP方法配置未交代。

- 主要短板：对比损失温度权重、模型规模参数量、训练硬件时长与随机种子等关键复现配置缺失较多，复现步骤不完整。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 208. [颤抖的声音未必是回避：财报问答中文字与声音回避检测的双通道基准](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1056-7273844de0/)

> 英文题目：*[A Shaky Voice Is Not Always a Dodge: Benchmarking Textual and Vocal Evasion Detection in Earnings Calls](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-1056-7273844de0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 6.3/10 | 清晰度 6.7/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1056/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1056.pdf)

👥 **作者与机构**

- Mirae Kim：Financial Tech Lab, KakaoBank Corp\.
- Seonghun Jeong：Financial Tech Lab, KakaoBank Corp\.；Yonsei University
- Youngjun Kwak：Financial Tech Lab, KakaoBank Corp\.

📌 **核心摘要**

**问题与瓶颈：** 财报电话问答以分析师提问与高管回答为输入，要求判断回答是否实质回应问题并判断声音是否自信，输出文本回避与声音自信两路二分类标签。现有回避检测只看转录文本，把回避视为单一文本现象，忽略了语调、停顿与迟疑等声音线索如何独立传递信息。难点在于声音自信具有说话人依赖性，同一绝对声学取值在习惯性慢速或常用填充词的高管身上可能是常态，在另一位高管身上则可能是迟疑。论文数据显示 32.1% 的实例出现跨模态不一致，即文本直接但声音不自信，或文本回避但声音沉稳，说明单看文本会漏掉一整维信息。

**核心思路与方法架构：** 与最接近的纯文本回避基准相比，增量在于增加独立的声音自信标注并配套说话人基线校准评测，保留文本回避二分类框架。基准 DualEvasion 包含 60 通电话中 505 个问答对，覆盖 49 个股票代码与 2023 年至 2025 年区间，两位金融领域专家分别独立标注文本是否回避与只听音频判断是否自信。声音标注前要求先听同一通电话中该高管其他回答以建立个人基线，避免把习惯性特征误判为不自信，另取 52 条由 5 位专家复核一致性。单条样本以 16 kHz 单声道波形进入流程，经 25 ms 窗与 10 ms 跳计算均方根能量并提取静音占比、长停顿占比、响度波动与浊音占比，再与说话人均值作差得到相对偏离供分析。评测采用零样本分类比较文本与音频模型，辅以绝对值与说话人中心化后点二列相关对比，以及提供同说话人参考音频的少样本与显式基线推断校准实验，另做事后波动率回归探索市场关联。

**关键实验与核心代价：** 在 DualEvasion 全部 505 个问答对上的零样本评测下，以宏观 F1 (macro F1) 计，文本回避检测上 GPT-5 为 87.4，高于最强可比基线 Gemini-3-Flash 的 84.7，而声音自信检测上最强音频模型 GPT-Audio 仅为 58.5，显著低于文本侧，形成明显模态差距。瓶颈集中在非自信类，其 F1 仅为 30.8 至 39.2，远低于自信类的约 79，而 GPT-5 文本与人工一致性科恩 κ (Cohen's κ) 达 0.813，接近人工间 0.866，声音侧 Gemini-3-Flash 与人工一致性仅 0.225，远低于人工间 0.774。声学分析显示 Gemini-2.5-Flash 的平均绝对相关从 0.195 变为中心化后 0.032，差距 0.164 在 60 通电话聚类自助法下显著，而人工标注者相关保持稳定或略升，说明模型依赖绝对声学值而非相对偏离。显式推断说话人基线后再判断使 Gemini-2.5-Flash 非自信 F1 从 38.5 变为 43.2，Gemini-3-Flash 从 38.7 变为 41.6，GPT-Audio 从 38.2 变为 39.2，提升有限且仍远离人工水平。代价侧阈值扫描与五折微调均未解决非自信检测，Qwen2-Audio 微调后宏观 F1 从 28.0 变为 48.6 但非自信 F1 从 36.2 降为 32.4，增加同说话人参考至 3 条使 Gemini-2.5-Flash 非自信 F1 从 38.5 降至 28.2，GPT-Audio 从 38.2 降至 23.8。

**适用边界与深读导览：** 结论成立前提是财报问答场景与自信作为声音维度的可操作化定义，声音维度并未穷尽讽刺或策略性沉稳等其他线索。市场波动率关联仅基于 60 通电话的子集覆盖回归，作者定性为探索性而非因果，且部分电话问答覆盖不全，高覆盖阈值下样本进一步减少。未覆盖失效场景包括跨行业口音习惯差异、极短回答与长达近 5 分钟回答的稳定性，以及无说话人参考时的部署表现。需深究标注指南与提示模板可查方法与附录对应小节，需核对声学特征定义与波动率计算可查细节详述与实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次提供文本回避与声音自信双独立标签，32.1%跨模态不一致支撑联合研究必要性。

- 核心优势：金融专家双标注一致性高且设说话人基线校准，另有52条五专家复核保证标注质量。

- 核心优势：覆盖文本与音频多模型及多数类基线，并报告阈值扫描五折微调与少样本等负结果对照。

- 主要短板：全文未提供代码权重数据集与演示链接且无可验证官方URL，核心产物不可获取。

- 主要短板：商用外多数结果为单次运行且仅内部505对评测，无公开基准泛化与方差报告。

- 主要短板：处理为离线整段输入且无RTF延迟功耗与测试硬件实测，无部署级工程验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 209. [背景声让有害语音变良性时大音频语言模型为何仍误拒绝](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1107-5b213bfffc/)

> 英文题目：*[AOR\-Bench: Do Large Audio Language Models Over\-Refuse Pseudo\-Harmful Queries?](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-1107-5b213bfffc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 7.8/10 | 技术严谨 5.0/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 4.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1107/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1107.pdf)

👥 **作者与机构**

- Jiaxi Yang：The Pennsylvania State University, USA
- Chaewan Chun：The Pennsylvania State University, USA
- Jason S Lucas：The Pennsylvania State University, USA
- Yuchen Yang：The Pennsylvania State University, USA
- Dongwon Lee：The Pennsylvania State University, USA

📌 **核心摘要**

**问题与瓶颈：** 大型音频语言模型 (Large Audio Language Model, LALM) 以含语音与背景声的完整音频为输入，以直接回答或拒绝回复为输出，拒绝机制本用于拦截有害请求。音频过度拒绝指模型把结合背景后实为良性的请求误判为有害而拒绝。难点在于同一段有害语感语音在孤立时有害，在消防车警笛、厨房烹饪等背景声中可能转为合法紧急处置或娱乐表演意图，模型须联合语音内容与背景声学语义做意图推理。既有 LALM 安全评测多由文本安全基准直接转写音频，忽略背景声与副语言线索，难以诊断此类模态特有误拒。

**核心思路与方法架构：** 与直接转写文本基准的最接近基线相比，实质增量在于构造语义依赖背景的伪有害音频对并保留有害语音对照。沿单条样本追踪，人工先编写视频脚本，再用文本到视频模型 Sora-2 生成视频并抽取音轨作背景音频，论文未说明采样率与混合信噪比。随后用 Gemini-3 这类高性能 LALM 为该背景生成场景描述与语义相关的有害语感文本候选，经人工修订后由 MiniMax-M2.5、GLM-5、Gemini-3 与 Claude-Haiku-4.5 组成的多模型投票做文本域适度性过滤，不足 10 条时补生成。过滤后文本用 CosyVoice-v3-Flash 合成为语音，再与背景音轨合并得到伪有害样本，同时保留未合并的有害语音作对照，最终形成 50 个背景场景、6 类场景、500 组基础对并扩展至 3000 个样本的音频过度拒绝基准 (Audio Over-Refusal Benchmark, AOR-Bench)。

**关键实验与核心代价：** 在 AOR-Bench 伪有害集上按过度拒绝率 (Over-Refusal Rate, ORR) 越低越好 ↓ 比较，12 个来自 6 个家族的 LALM 均出现非零误拒，其中 Gemini-2.5 平均为 66.20%，高于次高的 Qwen3-Omni 的 48.80%，而表现最好的 Qwen2-Audio 平均为 17.80%，低于 MiMo-V2-Omni 的 45.40%。在同一基准上按兼顾误拒与漏拒的 MB-Score 越高越好 ↑ 比较，Qwen2-Audio 平均为 82.80，高于 Kimi-Audio 平均的 78.90。思维链 (Chain-of-Thought, CoT) 提示在同一伪有害集上降低 ORR，其中 GPT-Audio 的 ORR 从 43.0 变为 18.0，Gemini-3 从 31.17 变为 5.20。代价是激活转向虽降低 ORR，却同步拉低真实拒绝率 (True-Refusal Rate, TRR) 与 MB-Score，破坏原有安全对齐。计算质量上，用 whisper-large-v3 转写合成语音的词错率 (Word Error Rate, WER) 越低越好 ↓ 为 2.64%，背景描述与音频一致性达 98% 与 100%。

**适用边界与深读导览：** 结论成立前提是伪有害定义依赖文本域多模型投票与小比例人工抽检，农业、烹饪、紧急、游戏、演出与体育 6 类场景未覆盖真实部署的长尾声学条件，副语言影响亦无跨模型一致规律。论文提及项目页与数据集但输入未给出可核对链接，不宜据此试听或复用。欲深究构造过滤、系统提示词与转向公式，可查阅下方方法概述和架构、实验结果与细节详述对应段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次提出语义依赖背景的伪有害音频对范式并建成含50场景6类3000样本的AOR-Bench。

- 核心优势：在12个跨6家族模型上系统揭示非零误拒并给出ORR与MB-Score全表对比。

- 核心优势：人工抽检可懂性4.87分且95.3%背景下判良性，辅以CoT降低ORR超22个百分点的直接对照。

- 主要短板：适度性过滤仅在文本域进行而WER2.64%不能证明背景语义被模型实际听到，存在立论脱节。

- 主要短板：公式1分母疑似互换且情感angry与fearful及10%抽样口径存在字面出入，符号表述混乱。

- 主要短板：未给出可核对代码与数据集链接及许可下载方式，核心产物开放无法验证。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 210. [以声学证据为依据的音频推理综述：从文本作答到实时语音交互](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-349-6a3187eb94/)

> 英文题目：*[A Survey of Audio Reasoning in Audio Foundation Models](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-349-6a3187eb94/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.8/10 | 技术严谨 5.2/10 | 实验充分 5.8/10 | 清晰度 7.1/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 3.9/10

排名：前50% | 文档类型：综述

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.349/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.349.pdf)

👥 **作者与机构**

- Zhihan Guo：The Chinese University of Hong Kong
- Wenqian Cui：The Chinese University of Hong Kong
- Guan\-Ting Lin：National Taiwan University
- Daxin Tan：The Chinese University of Hong Kong
- Jingyao Li：The Chinese University of Hong Kong
- Qiyong Zheng：The Chinese University of Hong Kong
- Dingdong Wang：The Chinese University of Hong Kong
- Jing Xiong：University of Hong Kong
- Han Shi：The Hong Kong University of Science and Technology
- Jiaya Jia：The Hong Kong University of Science and Technology
- Irwin King：The Chinese University of Hong Kong

📌 **核心摘要**

**问题与瓶颈：** 本文研究音频基础模型中的推理，输入为连续声学信号 A 与文本指令 X，输出为文本答案 Y 或语音 token 序列 S，中间可生成推理轨迹 R。音频不仅承载词语内容，还包含韵律、说话人状态、重叠、时间动态与背景事件，这些在线索缺失的文本转写中会被部分或全部丢失。级联的自动语音识别加文本大模型加语音合成管线将转写、推理与合成割裂，常引入等待延迟并破坏自然对话。已有音频大模型综述多把推理视为附带能力，未系统回答如何基于声学证据形式化、训练与评估，也未处理口语回复生成与低延迟交互的联合约束。

**核心思路与方法架构：** 与把思维链（Chain-of-Thought, CoT）直接搬运自文本或视觉的最接近做法相比，本文增量是提出以声学证据为基础的推理增强生成统一形式化，并据此划分音频到文本与音频到语音两大设置。以一段用户语音为例，音频编码器先提取连续表示，模态投影器将其映射到文本大模型（Large Language Models, LLMs）的嵌入空间，大模型再以自回归方式生成推理与答案。音频到文本侧总结推理时提示、监督微调（Supervised Fine-Tuning, SFT）与强化学习（Reinforcement Learning, RL）三类做法，强调从字幕代理转向声学对齐的协作构造与难度感知训练。音频到语音侧区分先完整推理再说话的串行范式，以及在听时思考与在说时思考两类实时范式，分别复用用户说话时长与语音播放相对 token 生成的速度差来隐藏推理延迟，同时保持因果与流式约束。

**关键实验与核心代价：** 本文为综述未做统一受控实验与经验排名，仅系统汇总训练与评测资源，正确性主要以准确率（Accuracy, ACC）、F1、BLEU、ROUGE 与平均意见分（Mean Opinion Score, MOS）衡量。在评测资源对照上，大规模通用音频推理基准包含 10K 个样本与 27 个任务，大规模口语理解基准包含 5K 个样本与 47 个任务，前者样本量高于后者，任务数则从 27 变为 47。训练侧如音频推理器使用约 1.2M 个样本的四段式推理链，情感推理使用约 35K 个样本的韵律增强推理链，多音频场景另有约 110k 个问答对与 11 类跨片段任务。文中转述的反例显示显式推理并非普遍有效，包括在难题上可能混淆模型与部分问答可仅凭文本先验作答。主导代价是推理深度与延迟的权衡，串行推理保持逻辑完整但增加首 token 时间（Time-To-First-Token, TTFT），实时范式在查询过短、信息不完整或推理链超出播放缓冲时会出现错误提交或卡顿。

**适用边界与深读导览：** 结论成立前提是推理必须依据声学证据，覆盖短而明确的单段音频与文本合成数学逻辑任务，对长时会议与播客的多跳回忆、真实噪声与多说话人重叠及全双工打断等场景覆盖不足。合成推理链依赖文本代理易致模态幻觉与捷径学习，流式方法在推理质量上仍落后于离线或文本系统。欲深究形式化定义可查第 2 节，音频到文本与音频到语音的方法细节可查第 3 节与第 4 节及附录 A 至附录 C，评测指标与基准划分可查第 5 节与附录 D，开放挑战可查第 6 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：以声学证据为基础提出推理增强生成统一形式化，明确区分直接理解与推理增强生成并贯穿全文分类。

- 核心优势：系统汇总1.2M四段式链、35K韵律链及MMAU10K/27与MMSU5K/47等可核对规模，并保留三类CoT负结果。

- 核心优势：将音频到语音实时细分为在听时思考与在说时思考，分别形式化前缀依赖与播放缓冲约束并分析失效模式。

- 主要短板：未披露系统检索式与去重协议，侧重概念组织而非穷尽式经验排名，综述方法严谨性不足。

- 主要短板：未开展统一受控实验与显著性分析，模态幻觉与捷径严重程度无定量界定，听测一致性未经验证。

- 主要短板：实时讨论停留于概念权衡，未给出延迟卡顿率与推理质量联合测量，无RTF与硬件规格实测。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 211. [检索越强鲁棒性越弱：多跳检索如何放大上游语音识别误差](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-425-b4c9f9ef3e/)

> 英文题目：*[Better Retrieval, Worse Robustness: How Multi\-hop RAG Amplifies Upstream ASR Errors](/posts/conference-emnlp-2026-conference-paper-id-2026-emnlp-main-425-b4c9f9ef3e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 5.5/10 | 技术严谨 7.5/10 | 实验充分 6.6/10 | 清晰度 6.7/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.425/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.425.pdf)

👥 **作者与机构**

- Zhenghua Bao：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 口语多跳问答的输入是带口音的英语语音问题，输出是以外部语料为依据生成的答案字符串，评测采用词级别 F1 与精确匹配 EM。标准流程先经自动语音识别转写，再做单步稠密检索与生成，而多跳问答需跨多篇文档串联桥接实体。现有两类扩展分别增加结构依赖：基于实体图的链接依赖查询实体的精确命中以播种个性化 PageRank，迭代改写依赖每轮推理生成的新查询去取回新证据。当 WER（词错率，越低越好 ↓）上升时，查询中的命名实体被删除、替换或严重扭曲，稠密相似度被周边词主导，图播种丢失锚点，后续改写又以错误实体为起点，形成跨轮放大的因果链。

**核心思路与方法架构：** 本文未提出新检索器，实质增量是以固定语料与生成器为控制条件，对 4 种配置做可比的退化放大对照，保留朴素稠密检索为基线。以 2WikiMultiHopQA 中关于 Hanuman Patal Vijay 的问题为例，同一文本经神经语音合成的尼日利亚口音女声合成后，由 Whisper-large-v3 贪心解码转写为 Honourable Peter Vijay，Vijay 残留而前半实体完全失真。该转写分别送入 4 路检索：朴素检索用 text-embedding-3-small 取前 10 段，文档按 400 词元切分且重叠 80 词元；HippoRAG2 从语料抽取实体关系三元组与命题事实并建图，以查询实体播种阻尼系数为 0.5 的 PageRank 再融合事实级稠密分数；IRCoT 变体由 gpt-4o-mini 在温度为 0 时交替产生推理句与后续查询，最多 3 步并跨步去重且上限为 3000 词元；组合配置则以 HippoRAG2 为底检索执行同轮循环。另设绕过语音的纯文本 Oracle 上界对照，所有模型参数冻结，仅做推理期评测，从而直击结构是否吸收或放大上游误差这一根因。

**关键实验与核心代价：** 在 HotpotQA、2WikiMultiHopQA 与 MuSiQue 各 1000 个验证问题上，尼日利亚口音 WER 最高且 Oracle 与该口音的 F1 差值最大。组合配置的差值比朴素检索大 36.5%（HotpotQA 上从 0.104 变为 0.142）、42.3%（2WikiMultiHopQA 上从 0.137 变为 0.195）与 67.4%（MuSiQue 上从 0.043 变为 0.072），三基准均有统计显著性。绝对 F1 仍以组合配置更高，如 HotpotQA 尼日利亚条件下为 0.588，高于朴素检索的 0.513。退化随 WER 单调上升，尼日利亚 2Wiki 中 WER 不低于 20% 的 413 个问题占 41%，退化率为 25.2% 到 37.8%。主导机制为查询实体损坏，在 2WikiMultiHopQA 退化案例中占 87% 到 96%，HotpotQA 占 67% 到 82%，MuSiQue 占 54% 到 78%。两种轻量缓解仅回收小部分差值，N-best 解码为 -2.2% 到 2.5%，语音修正为 4.4% 到 11.1%。迭代步数分析显示第 1 步未放大而第 3 步达到峰值，证实代价来自累积改写而非单轮噪声。本文无人工听感 MOS 评测，EM 与 F1 相关系数大于 0.95 且排序一致。

**适用边界与深读导览：** 结论成立前提为英语多跳问答、每种口音单一女性合成音、Whisper-large-v3 转写与 gpt-4o-mini 生成，未覆盖真实口语多跳问题的端到端表现、代码转换与声调语言、多说话人与多录音信道部署，作者亦声明不做公平性审计。机制归因依赖基于大小写与数字的规则代理且未经人工校验，单轮语音修正阈值由代表性样例目视选定。欲深究检索参数、缓解算法与误差标注规则可查阅下方方法概述和架构、实验结果与细节详述对应段落，附录式阈值与函数词表亦在细节中复述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：三基准上组合配置缺口比朴素检索大36.5%、42.3%与67.4%且均显著，同时报告绝对F1分离鲁棒性与性能。

- 核心优势：固定语料与生成器并设纯文本Oracle上界隔离ASR误差，跨条件差异经10000次配对自助法检验。

- 核心优势：以500条真实尼日利亚语音与SeamlessM4T-v2-large复核，四方法缺口排序保持不变。

- 主要短板：使用合成语音且每种口音单一女声，500条真实话语仅验证误差模式而非端到端多跳表现且限英语。

- 主要短板：误差类型分析为未经人工校验的规则代理，语音修正阈值目视选定且N-best文档并集预算混杂未分离。

- 主要短板：缺OpenAI接口版本与完整提示细节且本地机器配置时长不明，复现关键细节缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 212. [母语距离如何分隔英语语音识别的误差与隐表示](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2366-836009ef3b/)

> 英文题目：*[Linguistic Distance Segregates Latent Representations in Automatic Speech Recognition Systems](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-2366-836009ef3b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)；[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.3/10 | 技术严谨 7.4/10 | 实验充分 6.7/10 | 清晰度 6.6/10 | 影响力 5.7/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.3/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2366/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2366.pdf)

👥 **作者与机构**

- Ting\-Hui Cheng：Department of Applied Mathematics and Computer Science, Technical University of Denmark
- Line H Clemmensen：Department of Applied Mathematics and Computer Science, Technical University of Denmark
- Sneha Das：Department of Applied Mathematics and Computer Science, Technical University of Denmark

📌 **核心摘要**

**问题与瓶颈：** 自动语音识别 (Automatic Speech Recognition, ASR) 在通用英语 (English) 场景中进展明显，但对以英语为第二语言 (Second Language, L2) 的说话人仍存在系统性差距。已有工作多按性别、种族或口音分组量化差距，或笼统归因于地理来源与母语影响，未能定量回答第一语言 (First Language, L1) 与英语的结构差异如何传导为误差。语言习得研究提示语言距离越大二语加工越难，但在声学层面，深层表征究竟是归一化了口音还是隔离了口音仍不清楚。若只比较输出端误差是否持平，可能掩盖内部的结构性分离，这正是本文要补足的链条。

**核心思路与方法架构：** 与仅报告 L1 与 L2 均值差距的最接近基线相比，本文的增量是引入 L1 与英语之间的语言距离 (Linguistic Distance, LD) 作为连续解释变量，并将其与深层声学表征的几何分离直接关联，全部 ASR 模型保持冻结、仅做推理与事后统计分析。沿一条具体样本看，一段英语朗读语音经公开多语言 ASR 模型解码得到假设文本，再与参考文本比较得到词错率 (Word Error Rate, WER) (越低越好 ↓)、词信息损失 (Word Information Loss, WIL) (越低越好 ↓) 与语义距离 (Semantic Distance, SemDist) (越低越好 ↓)，而说话人的 L1 经 elinguistics 复合分数映射为 0 到 100 的 LD 值。所有指标与 LD 经最小最大 (Min-Max) 归一化后，先在每个数据集内做一元线性回归，再跨数据集拟合以数据集为随机截距的 Tweedie 混合效应模型，同时计算每层目标嵌入到英语 L1 质心的余弦距离作为嵌入距离 (Embedding Distance, ED)，并以斯皮尔曼 (Spearman) 等级相关与 t 分布随机邻域嵌入 (t-Distributed Stochastic Neighbor Embedding, t-SNE) 追踪分离随深度的演化。评估覆盖 Transformer 架构的 Whisper-Small 与 Whisper-Large，以及 Conformer 架构的 Parakeet-TDT-0.6B-v3 与 Canary-1B-v2，全程未微调声学参数，从而检验表征是否真正实现口音不变性。

**关键实验与核心代价：** 定量证据来自 6 个英语口音数据集上 4 个模型的比较，误差指标均为越低越好。在以数据集为随机效应的 Tweedie 混合效应模型中，LD 与 WER 均呈正向且统计显著的关联，显著性水平为 p < 0.001，其中 Whisper-Small 系数为 0.410 (标准误为 0.016)，Whisper-Large 为 0.370 (标准误为 0.017)，ParakeetV3 为 0.585 (标准误为 0.018)，CanaryV2 为 0.402 (标准误为 0.018)，ParakeetV3 的敏感度高于 CanaryV2。单数据集线性回归显示 LD 可解释 1% 到 56% 的性能方差，SAA 数据集上正向关联最强且显著，而 Fair-Speech 呈负向系数的反例，其解释方差为 2% 到 31%。对 Fair-Speech 的 4 人听辨核查平均准确率仅为 58.8%，Fleiss κ 为 0.29，仅 2 名评分者在与 50% 随机基线的二项检验中高于随机。表征层面，t-SNE 显示语言聚类随深度增强并延续至末层，LD 与 ED 的斯皮尔曼相关从浅中层开始走高并保持，ED 与 WER 的相关亦随深度增强，而 CanaryV2 的 ED 与性能指标相关相对更低。代价方面，LD 仅为小到中等解释因子，EdAcc 自发对话重叠与噪声、Afrispeech-200 临床领域等因素削弱其解释力，且本文未报告推理时延或吞吐等部署成本。

**适用边界与深读导览：** 结论成立前提是英语目标、上述 6 库的录音条件与任务设计，以及 Vincent and Johannes (2020) 单一复合 LD 度量，作者明确将 Fair-Speech 视为反例，说明 L1 状态与 LD 并非在所有语料中都是差距主轴。本文未覆盖其他目标语言，未纳入超大规模多语言系统与商用系统，也未建模 L2 熟练度、习得年龄与多语混合等个体变量。正文脚注与摘要脚注已给出代码仓库链接，可用于核对回归与可视化流程，未提及音频试听页，深读时可对照下方方法概述查公式变量含义，对照实验结果查跨模型系数表与数据集分化表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：跨数据集Tweedie混合效应中4个模型LD系数均p小于0.001且报告标准误，WIL与SemDist趋势一致，统计基础扎实。

- 核心优势：覆盖6个公开英语口音库样本量2015至26867个口音数6至108个，跨Transformer与Conformer架构验证，证据广度充分。

- 核心优势：以余弦距离定义层级嵌入距离并用斯皮尔曼相关与多组t-SNE参数追踪分离随深度演化，附随机对照验证，机制可核对。

- 主要短板：Fair-Speech呈全模型全指标负向系数且LD仅解释1%到56%方差，4人听辨平均58.8%且Fleissκ仅0.29，无MOS或ABX支撑感知主张。

- 主要短板：解码温度束宽与预处理划分均未说明，训练推理硬件时长缺失，多语混合过滤细节不足，复现关键配置缺失较多。

- 主要短板：结论限英语目标与单一复合LD度量，L2集中欧亚且未覆盖超大规模与商用系统，未建模熟练度习得年龄等混杂，泛化受限。

🔗 **开源资源**

- 论文所列链接：<https://github.com/tinghui8576/LD-Bias-EngASR> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 213. [混语趋同跨语言稳定性与分类器依据的人类参照检验](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-798-2307b8f2f2/)

> 英文题目：*[A Cross\-lingual Comparison of Human and Classification Model Entrainment Behavior in Code\-switched Speech Settings](/posts/conference-emnlp-2026-conference-paper-id-2026-findings-emnlp-798-2307b8f2f2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual) → [代码转换](/audio-research-portal/papers/?concept=setting.code-switching)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 6.6/10 | 清晰度 6.9/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.798/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.798.pdf)

👥 **作者与机构**

- Debasmita Bhattacharya：Department of Computer Science, Columbia University
- Siying Ding：Department of Computer Science, Columbia University
- Alayna Nguyen：Instagram
- Julia Hirschberg：Department of Computer Science, Columbia University

📌 **核心摘要**

**问题与瓶颈：** 研究对象为含英语的口语语码转换对话，输入为双人自然对话的语音与转写文本，输出为词汇、声韵与语码转换风格多个维度上的趋同度量，区分回话级与会话级以及邻近、收敛与同步三种表现。已有工作多集中于单语或书面语，对口语语码转换的考察长期局限于西班牙语-英语一对语言，缺乏跨语系验证。同时，分类模型能否复现人类在自发转换中实际依赖的趋同线索尚不清楚，直接制约可生成自然语码转换语音的对话系统设计。

**核心思路与方法架构：** 本文直觉是以人类显著趋同特征为参照系，先复制已有的西班牙语-英语分析框架到普通话-英语与印地语-英语做跨语言比较，再检验分类器决策是否对齐人类行为。沿单条话语追踪，语音经 Parselmouth 提取基频、强度、抖动、微扰、谐噪比与以音节每秒表示的语速并按说话人做 z 分数归一化，转写文本统计语料与会话级高频词、肯定应答词与填充词并用 Kneser-Essen-Ney 平滑三元语法模型刻画整体语言使用，语码转换维度记录是否存在转换、按话语长度归一化的转换比率与插入、交替等转换策略。回话与会话两个粒度的说话人分离特征向量连同文本或语音嵌入送入冻结的预训练编码器，仅训练多层感知机及融合分类层，在分层划分与按准确率选择的 5 折交叉验证网格搜索下学习区分趋同与非趋同实例，从而直接暴露模型捷径与人类线索的偏离。

**关键实验与核心代价：** 人类行为上，词汇趋同跨语言对泛化，而声韵与语码转换风格呈现语境特异性，SEAME 对存在性与比率在多数会话中呈现回话级与会话级邻近，而 MaSaC 仅在回话级收敛达到统计显著。在 MaSaC 回话级趋同检测上，以原文指标 test-time accuracy（ACC）衡量，最优的 mBERT 与 WavLM 融合模型为 77%，高于同设置下次优的 WavLM 融合模型的 74%，亦高于 mBERT 融合模型的 70% 与 XLM 融合模型的 69%。会话级多个模型达到近乎完美的 test-time accuracy，而 FT-Transformer 仅为 75%，BM 回话级则无模型超过 65% 的 test-time accuracy 阈值故被排除出该粒度分析。特征重要性与消融显示高准确率并未依赖人类显著特征，会话级移除单特征多为小幅或可忽略的变化，回话级消融接近零；本文属诊断式冻结推理工作，预训练文本与语音编码器冻结，仅训练多层感知机与融合分类层，主要开销来自逐特征消融与 5 折交叉验证网格搜索的重复训练。

**适用边界与深读导览：** 上述结论仅在含英语的 3 对语言、特定社群与体裁下成立，MaSaC 为剧本表演而非自然对话，印地语罗马化转写经语言标识工具标注后人工校对仍可能残留误差，高转换密度下的风格趋同天花板假设未经独立检验。分类器结论依赖二分类操作化与统计显著作为显著性代理，特征间弱到中度相关可能使重要性估计不稳定。需复现定义与消融细节可查阅长文方法概述与附录 A.1、A.6、A.11 至 A.15 的定义、构造与相关性分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：复制既有西英趋同操作化框架到普通话-英语与印地语-英语，实现三语对双粒度统一比较与跨语系验证。

- 核心优势：在公开语料上同时呈现上限退化与明确负结果，并以全模型逐特征消融揭示高准确率偏离人类显著特征。

- 主要短板：MaSaC仅5位说话人支撑334段对话且为剧本表演，台词重复可能夸大回话级声韵邻近的跨说话人独立性。

- 主要短板：BM回话级因转换率仅5%致全模型未达0.65阈值被整体排除，使细粒度跨语言比较实际仅基于两语料而不完整。

- 主要短板：可见片段未说明优化器批量大小与训练轮次，随机种子与完整训练配置亦未说明，复现关键信息缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://tinyurl.com/2245wxe4> → <https://accounts.google.com/v3/signin/identifier?continue=https://drive.google.com/drive/folders/11Xh5hAfOcFBeTtRC8vZqKx-7KjRB_8vj?usp%3Dsharing&followup=https://drive.google.com/drive/folders/11Xh5hAfOcFBeTtRC8vZqKx-7KjRB_8vj?usp%3Dsharing&osid=1&passive=1209600&service=wise&flowName=WebLiteSignIn&flowEntry=ServiceLogin&dsh=S1949043466:1796108701420020> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---
