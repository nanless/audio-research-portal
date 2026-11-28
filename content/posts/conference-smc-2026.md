---
title: "smc-2026 论文深度解读"
date: 2026-11-28
draft: false
layout: "posts"
paper_digest_pipeline_owned: true
tags: ["案例研究与实践报告","变分自编码器","表示探测","大语言模型","端侧运行","多任务学习","多通道","房间脉冲响应估计","符号音乐生成","工具增强与约束解码","规则与词典方法","环境声","检索增强","节拍跟踪","进化优化","开源工具","空间音频","空间音频信号","空间音频渲染","领域适应","流匹配","流式处理","模型评估","评测协议","迁移学习","强化学习","人类参与评测","人类视觉注意预测","软件工具","深度估计","生成模型","生理信号","声音感知情感估计","声音合成器反演","声源定位","实时处理","视觉音乐转录","视频到声音生成","数据标注","数据集","数据集构建","数据声化","数字乐器接口设计","听觉与音乐认知","通用多模态问答","统计分析","无障碍","信号处理","形式化分析","音高与旋律提取","音乐","音乐分析","音乐后期制作","音乐检索","音乐结构分析","音乐生成","音乐推荐","音乐转录","音频编辑","音频分类","音频分离","音频交互","音频理解","音频生成","音频特征提取","音频质量评估","音视频","音视频生成","硬件系统设计与验证","用户研究","语音","语音转换","约束数值优化","主观评测","自回归模型","自监督学习","CNN","MIDI力度估计","Transformer"]
categories: ["smc-2026 论文"]
description: "共收录 58 篇 smc-2026 会议论文深度解读"
paper_digest_page_type: index
paper_digest_reader_quality: "reader-facing-page"
paper_digest_reader_quality_schema_fingerprint: "0591bc89faa58048aa97bb75ab5c5fb13dd2c03caf24e0268ff442a5049b9d01"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.musical-interface-design","label":"数字乐器接口设计"},{"facet":"task","id":"task.audio-interaction","label":"音频交互"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"},{"facet":"task","id":"task.sonification","label":"数据声化"},{"facet":"task","id":"task.beat-tracking","label":"节拍跟踪"},{"facet":"task","id":"task.spatial-rendering","label":"空间音频渲染"},{"facet":"task","id":"task.audio-affect-estimation","label":"声音感知情感估计"},{"facet":"task","id":"task.synthesizer-inversion","label":"声音合成器反演"},{"facet":"task","id":"task.music-structure-analysis","label":"音乐结构分析"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"task","id":"task.rir-estimation","label":"房间脉冲响应估计"},{"facet":"task","id":"task.human-visual-attention-prediction","label":"人类视觉注意预测"},{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"task","id":"task.visual-music-transcription","label":"视觉音乐转录"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"task","id":"task.pitch-melody","label":"音高与旋律提取"},{"facet":"task","id":"task.music-post-production","label":"音乐后期制作"},{"facet":"task","id":"task.music-retrieval","label":"音乐检索"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.audio-feature-extraction","label":"音频特征提取"},{"facet":"task","id":"task.audio-quality","label":"音频质量评估"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.voice-conversion","label":"语音转换"},{"facet":"task","id":"task.midi-velocity-estimation","label":"MIDI力度估计"}]
paper_digest_tags_scope: "aggregate-primary-task-counts"
---

# smc-2026 论文深度解读

本汇总收录已核验计划中全部 58 篇已完成分析、标签分配和单篇页面生成的论文。

🏷️ 标签说明：本期标签来自新版词表；热门方向只统计主任务。

## ⚡ 会议概览

计划入选的 58 篇论文已完成深度分析、读者文章和单篇页面生成。

### 🧭 会议研究脉络

- **焦点方向**：[#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)（8 篇，最高 5.9 分）、[#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)（7 篇，最高 5.5 分）、[#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)（5 篇，最高 6.6 分）、[#音乐生成](/audio-research-portal/papers/?concept=task.music-generation)（4 篇，最高 6.2 分）。
- **阅读与开源快照**：共 58 篇完成评分（精读必看 0 篇 · 重点关注 1 篇 · 速览参考 57 篇）；资源覆盖 💻 代码 0 篇、🤗 模型或数据 0 篇、🔊 试听演示 0 篇。

### 🎯 三档阅读分级

- **📌 重点关注（7.0–7.9 分）**（共 1 篇）：[双振荡器交叉调制为何不能只加一个延迟：从隐式方程到四种实时解法](/posts/conference-smc-2026-conference-paper-id-zenodo-24023798-929174f033/)（7 分）
- **⚡ 速览参考（7.0 分以下）**（共 57 篇）：[时域精确反向如何让反馈延迟网络支撑流式混响学习](/posts/conference-smc-2026-conference-paper-id-zenodo-24021608-41cbf546d5/)（6.8 分）、[借助乐谱修正钢琴转录中的 MIDI 力度](/posts/conference-smc-2026-conference-paper-id-zenodo-24021321-771a17d97e/)（6.7 分）、[调性连贯的二维刻画：聚焦与连通如何区分古典与流行](/posts/conference-smc-2026-conference-paper-id-zenodo-24025187-3e6a4841ee/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[手绘曲线引导的因果旋律续写：Curve2Melody 的样条轮廓与轻量结…](/posts/conference-smc-2026-conference-paper-id-zenodo-24022229-a455d610ff/)（6.5 分）、[从真实小提琴录音转录 MIDI CC1 表情曲线的可微分析合成路径](/posts/conference-smc-2026-conference-paper-id-zenodo-24022590-a44c81481c/)（6.5 分）、[冻结通用音频嵌入能否支撑无监督音乐结构边界检索](/posts/conference-smc-2026-conference-paper-id-zenodo-24024236-5d360259ba/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[生成式嵌入能否度量音乐相似度](/posts/conference-smc-2026-conference-paper-id-zenodo-24022980-3e4589e3f0/)（6.4 分）、[单参考乐句的免训练风格伴奏：约束离散优化如何保留音高进行](/posts/conference-smc-2026-conference-paper-id-zenodo-24023186-c767d635a1/)（6.4 分）、[MuSA Voice 用特化分类器支撑歌唱技巧的描述性反馈](/posts/conference-smc-2026-conference-paper-id-zenodo-24023468-0fbb8101f4/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[小而精的巴洛克乐谱文本如何训练音乐理解模型](/posts/conference-smc-2026-conference-paper-id-zenodo-24025569-30f059e5f6/)（6.4 分）、[面向交互的低延迟音乐生成：统一文本生成、续写与指令编辑的流匹配框架](/posts/conference-smc-2026-conference-paper-id-zenodo-24024008-6927261414/)（6.2 分）、[朝上听还是往下听：音频语言模型有无频率高度映射](/posts/conference-smc-2026-conference-paper-id-zenodo-24025070-7d197fc878/)（6.2 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[用可解释音色画像补充分布距离评估乐器合成器](/posts/conference-smc-2026-conference-paper-id-zenodo-24021991-a9de2d8538/)（6.1 分）、[只找等间隔精确重复：数学形态学的复节拍结构分析](/posts/conference-smc-2026-conference-paper-id-zenodo-24023277-a6c3e5422f/)（6.1 分）、[格式塔三特征如何预测电子舞曲 buildup 的紧张感](/posts/conference-smc-2026-conference-paper-id-zenodo-24023747-6c0d1e4e92/)（6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[多尺度潜在轨迹建模如何实现高质量可延长的音频纹理合成](/posts/conference-smc-2026-conference-paper-id-zenodo-24023913-7a04985c03/)（6 分）、[西方节拍跟踪向卡纳蒂克音乐的适配](/posts/conference-smc-2026-conference-paper-id-zenodo-24025314-2ddd6613bd/)（6 分）、[不用搭网络也能玩的无线 MIDI：ESP\-NOW 传输与免代码工具箱](/posts/conference-smc-2026-conference-paper-id-zenodo-24023840-01a42b83d6/)（5.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[进化算法自动匹配吉他放大器： 33 个参数灰盒模型的快速调参路径](/posts/conference-smc-2026-conference-paper-id-zenodo-24024442-7201a1e45f/)（5.9 分）、[爵士即兴再和声的十条可组合重写文法](/posts/conference-smc-2026-conference-paper-id-zenodo-24024521-d50139428f/)（5.9 分）、[恐怖游戏中自适应音乐何时出现：以应用为单位的结构化观察](/posts/conference-smc-2026-conference-paper-id-zenodo-24024053-6fad077e8a/)（5.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[看不见琴键时如何只靠手机相机弹对右手单音](/posts/conference-smc-2026-conference-paper-id-zenodo-24024262-254b6c9eed/)（5.7 分）、[生效时刻调度如何支撑分布式视线音乐表演](/posts/conference-smc-2026-conference-paper-id-zenodo-24025681-1fcfcac4c0/)（5.7 分）、[视谱演奏机器：和声与旋律可视化如何把人机跟随变成共创纠缠](/posts/conference-smc-2026-conference-paper-id-zenodo-24021932-fcb4d0b868/)（5.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[潜空间音频生成支撑数据可听化的探索](/posts/conference-smc-2026-conference-paper-id-zenodo-24023376-b30d2e9256/)（5.6 分）、[五十种压缩：用可听特征空间比较插件与参数](/posts/conference-smc-2026-conference-paper-id-zenodo-24024795-171e652bbb/)（5.6 分）、[分层检索增强如何支持多模态音乐问答](/posts/conference-smc-2026-conference-paper-id-zenodo-24025216-8c04ef5f63/)（5.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[类人音乐机器人作为音乐情绪研究的可控实验界面](/posts/conference-smc-2026-conference-paper-id-zenodo-24025420-285afa1a5c/)（5.6 分）、[实时计算与广播声音描述符的开源多宿主方案](/posts/conference-smc-2026-conference-paper-id-zenodo-24021420-bf7429ae1a/)（5.5 分）、[多协议回退如何让浏览器实现纯律调音](/posts/conference-smc-2026-conference-paper-id-zenodo-24022642-850b0d7027/)（5.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[用对话代替脚本：在声音分析软件中安全调用本地大语言模型](/posts/conference-smc-2026-conference-paper-id-zenodo-24024340-aacf3d33ec/)（5.5 分）、[同一随机源同时谱写声音与图像的跨端实时视听作曲](/posts/conference-smc-2026-conference-paper-id-zenodo-24025327-a10ca9b65d/)（5.5 分）、[实时人机即兴中的 MIDI 拍点追踪：速度易准而定位难稳](/posts/conference-smc-2026-conference-paper-id-zenodo-24025598-1780fd3ca8/)（5.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[观众作为表演者：用手机录音实时共创的参与式演出系统](/posts/conference-smc-2026-conference-paper-id-zenodo-23876271-d5367550bc/)（5.4 分）、[从 SPRAWL 到 MESH：为巡演而生的无线分散音乐系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24023125-37e302b938/)（5.4 分）、[以音色计分组织双人噪声对战的网络音乐系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24025030-b6c93c9e82/)（5.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[视唱时眼睛为何紧贴当前音符：自然乐谱眼动的试点探索](/posts/conference-smc-2026-conference-paper-id-zenodo-24021748-1a00234dfc/)（5.3 分）、[爵士吉他独奏中可移调音程模式的对比挖掘](/posts/conference-smc-2026-conference-paper-id-zenodo-24021833-600668aff1/)（5.3 分）、[准自主吉他如何用反馈延音与电机调弦实现长时间无人值守演奏](/posts/conference-smc-2026-conference-paper-id-zenodo-24022100-8c50dead19/)（5.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[人机共创电声音乐的数据从哪来：一次黑盒四重奏演出的关键数据案例解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24022427-c053953b84/)（5.3 分）、[从空间化到空间结构：电声作曲中可迁移的空间语法](/posts/conference-smc-2026-conference-paper-id-zenodo-24022547-57d150042f/)（5.3 分）、[转盘选曲与机器人指法结合的混合萨克斯演出系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24022810-c5119a2202/)（5.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[以协商求共存：发声智能体如何学习寻找声学生态位](/posts/conference-smc-2026-conference-paper-id-zenodo-24024953-b752054314/)（5.3 分）、[深度轮廓如何变成波表音色：Vigil 17 嵌入式实时声景解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025103-da568d043e/)（5.3 分）、[室内空间音频与全景视频的可视化工具箱解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025268-dd70c42cb4/)（5.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[为游荡的头脑与笨拙的双手编程音乐演奏乐器](/posts/conference-smc-2026-conference-paper-id-zenodo-24022732-88e80016da/)（5.2 分）、[用声音分离与转换渲染流行音乐未曾发生的录音史](/posts/conference-smc-2026-conference-paper-id-zenodo-24023325-eb5ea85a33/)（5.2 分）、[低层视觉特征驱动的实时程序化情绪配乐](/posts/conference-smc-2026-conference-paper-id-zenodo-24024376-8582746d4b/)（5.2 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[廉价单片机网络如何分算高阶沉浸声](/posts/conference-smc-2026-conference-paper-id-zenodo-24024979-24171f540c/)（5.2 分）、[从被动收听到可动手的声音环境：Musitopia 交互式音乐健康平台解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025129-32e89fc6c6/)（5.2 分）、[笔记本乐团如何把三套研究乐器磨成一部 20 分钟作品](/posts/conference-smc-2026-conference-paper-id-zenodo-24024669-d5b647692b/)（5.1 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[最小响度掩蔽能否改善办公室声音舒适度](/posts/conference-smc-2026-conference-paper-id-zenodo-24024596-18b4c1078d/)（5 分）、[生物控制论音乐：当身体信号成为共同演奏者](/posts/conference-smc-2026-conference-paper-id-zenodo-24023944-70584e9629/)（4.9 分）、[把 MIDI 映射写进代码文本的现场编码控制](/posts/conference-smc-2026-conference-paper-id-zenodo-24024550-aa6feacafc/)（4.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[脑电连续调制与面部离散选择如何共建免手演奏生态](/posts/conference-smc-2026-conference-paper-id-zenodo-24022874-7c3b675df5/)（4.8 分）、[不安分机器：以持续多稳态重演阿什比恒稳器的反馈乐器](/posts/conference-smc-2026-conference-paper-id-zenodo-24023865-2d89703af0/)（4.8 分）、[故意犯错的声音算法与增强萨克斯的策略性音乐实践](/posts/conference-smc-2026-conference-paper-id-zenodo-24024484-da1f0e3d96/)（4.8 分）

### 🌟 会议精选焦点

> 🥇 **[双振荡器交叉调制为何不能只加一个延迟：从隐式方程到四种实时解法](/posts/conference-smc-2026-conference-paper-id-zenodo-24023798-929174f033/)** · 总分 **7**/10（前50% · 方法研究 · [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation)）
>
> 突出维度：技术严谨 8.4/10 · 清晰度 8.1/10 · 工程/实践 7.9/10

### 🏷️ 热门方向

| 方向（仅主任务） | 数量 | 分布 |
|---|---:|---|
| [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | 8 篇 | ████████ |
| [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | 7 篇 | ███████ |
| [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | 5 篇 | █████ |
| [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | 4 篇 | ████ |
| [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | 3 篇 | ███ |
| [#数据声化](/audio-research-portal/papers/?concept=task.sonification) | 3 篇 | ███ |
| [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking) | 2 篇 | ██ |
| [#空间音频渲染](/audio-research-portal/papers/?concept=task.spatial-rendering) | 2 篇 | ██ |
| [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation) | 2 篇 | ██ |
| [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion) | 2 篇 | ██ |
| [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | 2 篇 | ██ |
| [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | 2 篇 | ██ |
| [#房间脉冲响应估计](/audio-research-portal/papers/?concept=task.rir-estimation) | 1 篇 | █ |
| [#人类视觉注意预测](/audio-research-portal/papers/?concept=task.human-visual-attention-prediction) | 1 篇 | █ |
| [#声源定位](/audio-research-portal/papers/?concept=task.localization) | 1 篇 | █ |
| [#视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription) | 1 篇 | █ |
| [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | 1 篇 | █ |
| [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) | 1 篇 | █ |
| [#音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody) | 1 篇 | █ |
| [#音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) | 1 篇 | █ |
| [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) | 1 篇 | █ |
| [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | 1 篇 | █ |
| [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 1 篇 | █ |
| [#音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction) | 1 篇 | █ |
| [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | 1 篇 | █ |
| [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 1 篇 | █ |
| [#语音转换](/audio-research-portal/papers/?concept=task.voice-conversion) | 1 篇 | █ |
| [#MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation) | 1 篇 | █ |

### 🏷️ 多级标签统计

每个层级都统计本期论文数：`直接` 是成员页面直接标记该标签的篇数，`含子树` 是该标签及其全部下级标签的去重论文数（registry 共 9 个分面，本期只列出有论文的分面）。各级链接进入论文库，按该概念及其下级筛选全站论文；这里的计数仅统计本期。

#### 研究任务

- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) — 直接 11 篇 · 含子树 15 篇
  - [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) — 直接 4 篇 · 含子树 4 篇
- [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) — 直接 12 篇 · 含子树 12 篇
- [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) — 直接 6 篇 · 含子树 12 篇
  - [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking) — 直接 2 篇 · 含子树 2 篇
  - [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) — 直接 2 篇 · 含子树 2 篇
  - [#音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody) — 直接 1 篇 · 含子树 1 篇
  - [#音乐转录](/audio-research-portal/papers/?concept=task.transcription) — 直接 1 篇 · 含子树 1 篇
  - [#MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation) — 直接 1 篇 · 含子树 1 篇
- [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) — 直接 9 篇 · 含子树 9 篇
- [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) — 直接 4 篇 · 含子树 5 篇
  - [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) — 直接 1 篇 · 含子树 1 篇
- [#数据声化](/audio-research-portal/papers/?concept=task.sonification) — 直接 3 篇 · 含子树 3 篇
- [#空间音频渲染](/audio-research-portal/papers/?concept=task.spatial-rendering) — 直接 2 篇 · 含子树 2 篇
- [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation) — 直接 2 篇 · 含子树 2 篇
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) — 直接 2 篇 · 含子树 2 篇
- [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) — 直接 2 篇 · 含子树 2 篇
- [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) — 直接 1 篇 · 含子树 2 篇
  - [#音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) — 直接 1 篇 · 含子树 1 篇
- [#声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation) — 直接 0 篇 · 含子树 2 篇
  - [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion) — 直接 2 篇 · 含子树 2 篇
- [#房间脉冲响应估计](/audio-research-portal/papers/?concept=task.rir-estimation) — 直接 1 篇 · 含子树 1 篇
- [#人类视觉注意预测](/audio-research-portal/papers/?concept=task.human-visual-attention-prediction) — 直接 1 篇 · 含子树 1 篇
- [#深度估计](/audio-research-portal/papers/?concept=task.depth-estimation) — 直接 1 篇 · 含子树 1 篇
- [#声源定位](/audio-research-portal/papers/?concept=task.localization) — 直接 1 篇 · 含子树 1 篇
- [#视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription) — 直接 1 篇 · 含子树 1 篇
- [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) — 直接 1 篇 · 含子树 1 篇
- [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) — 直接 1 篇 · 含子树 1 篇
- [#音乐推荐](/audio-research-portal/papers/?concept=task.music-recommendation) — 直接 1 篇 · 含子树 1 篇
- [#音频分离](/audio-research-portal/papers/?concept=task.audio-separation) — 直接 1 篇 · 含子树 1 篇
- [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) — 直接 1 篇 · 含子树 1 篇
- [#音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction) — 直接 1 篇 · 含子树 1 篇
- [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) — 直接 1 篇 · 含子树 1 篇
- [#语音转换](/audio-research-portal/papers/?concept=task.voice-conversion) — 直接 1 篇 · 含子树 1 篇

#### 研究方法

- [#信号处理](/audio-research-portal/papers/?concept=method.signal-processing) — 直接 23 篇 · 含子树 23 篇
- [#人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) — 直接 1 篇 · 含子树 8 篇
  - [#主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation) — 直接 6 篇 · 含子树 6 篇
  - [#用户研究](/audio-research-portal/papers/?concept=method.user-study) — 直接 1 篇 · 含子树 1 篇
- [#案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study) — 直接 7 篇 · 含子树 7 篇
- [#规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based) — 直接 7 篇 · 含子树 7 篇
- [#硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design) — 直接 6 篇 · 含子树 6 篇
- [#生成模型](/audio-research-portal/papers/?concept=method.generative) — 直接 1 篇 · 含子树 5 篇
  - [#变分自编码器](/audio-research-portal/papers/?concept=method.vae) — 直接 3 篇 · 含子树 3 篇
  - [#流匹配](/audio-research-portal/papers/?concept=method.flow-matching) — 直接 1 篇 · 含子树 1 篇
  - [#自回归模型](/audio-research-portal/papers/?concept=method.autoregressive) — 直接 1 篇 · 含子树 1 篇
- [#统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis) — 直接 4 篇 · 含子树 4 篇
- [#迁移学习](/audio-research-portal/papers/?concept=method.transfer) — 直接 3 篇 · 含子树 4 篇
  - [#领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) — 直接 1 篇 · 含子树 1 篇
- [#评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) — 直接 3 篇 · 含子树 3 篇
- [#数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation) — 直接 3 篇 · 含子树 3 篇
- [#约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization) — 直接 2 篇 · 含子树 2 篇
- [#Transformer](/audio-research-portal/papers/?concept=method.transformer) — 直接 2 篇 · 含子树 2 篇
- [#表示探测](/audio-research-portal/papers/?concept=method.representation-probing) — 直接 1 篇 · 含子树 1 篇
- [#多任务学习](/audio-research-portal/papers/?concept=method.multitask) — 直接 1 篇 · 含子树 1 篇
- [#工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation) — 直接 1 篇 · 含子树 1 篇
- [#检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented) — 直接 1 篇 · 含子树 1 篇
- [#进化优化](/audio-research-portal/papers/?concept=method.evolutionary-optimization) — 直接 1 篇 · 含子树 1 篇
- [#强化学习](/audio-research-portal/papers/?concept=method.reinforcement) — 直接 1 篇 · 含子树 1 篇
- [#数据标注](/audio-research-portal/papers/?concept=method.data-annotation) — 直接 1 篇 · 含子树 1 篇
- [#形式化分析](/audio-research-portal/papers/?concept=method.formal-analysis) — 直接 1 篇 · 含子树 1 篇
- [#自监督学习](/audio-research-portal/papers/?concept=method.self-supervised) — 直接 1 篇 · 含子树 1 篇
- [#CNN](/audio-research-portal/papers/?concept=method.cnn) — 直接 1 篇 · 含子树 1 篇

#### 研究条件

- [#流式处理](/audio-research-portal/papers/?concept=setting.streaming) — 直接 2 篇 · 含子树 2 篇
- [#端侧运行](/audio-research-portal/papers/?concept=setting.on-device) — 直接 1 篇 · 含子树 1 篇
- [#多通道](/audio-research-portal/papers/?concept=setting.multichannel) — 直接 1 篇 · 含子树 1 篇
- [#实时处理](/audio-research-portal/papers/?concept=setting.real-time) — 直接 1 篇 · 含子树 1 篇

#### 信号

- [#音乐](/audio-research-portal/papers/?concept=signal.music) — 直接 25 篇 · 含子树 25 篇
- [#音视频](/audio-research-portal/papers/?concept=signal.audiovisual) — 直接 5 篇 · 含子树 5 篇
- [#环境声](/audio-research-portal/papers/?concept=signal.environmental) — 直接 2 篇 · 含子树 2 篇
- [#空间音频信号](/audio-research-portal/papers/?concept=signal.spatial-audio) — 直接 1 篇 · 含子树 1 篇
- [#生理信号](/audio-research-portal/papers/?concept=signal.biosignal) — 直接 1 篇 · 含子树 1 篇
- [#语音](/audio-research-portal/papers/?concept=signal.speech) — 直接 1 篇 · 含子树 1 篇

#### 应用

- [#无障碍](/audio-research-portal/papers/?concept=application.accessibility) — 直接 1 篇 · 含子树 1 篇

#### 研究重点

- [#模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) — 直接 1 篇 · 含子树 1 篇

#### 研究产物

- [#软件工具](/audio-research-portal/papers/?concept=artifact.software) — 直接 5 篇 · 含子树 8 篇
  - [#开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool) — 直接 3 篇 · 含子树 3 篇
- [#数据集](/audio-research-portal/papers/?concept=artifact.dataset) — 直接 4 篇 · 含子树 4 篇

#### 科学主题

- [#空间音频](/audio-research-portal/papers/?concept=scientific_topic.spatial-audio) — 直接 1 篇 · 含子树 1 篇
- [#听觉与音乐认知](/audio-research-portal/papers/?concept=scientific_topic.auditory-cognition) — 直接 1 篇 · 含子树 1 篇

#### 模型家族

- [#大语言模型](/audio-research-portal/papers/?concept=model_family.llm) — 直接 1 篇 · 含子树 1 篇

## 📊 论文评分排行榜

| 排名 | 论文 | 中文导览 | 总分 | 分档 | 文档类型 | 主任务 | 资源 |
|---|---|---|---:|---|---|---|---|
| 🥇 | [ZERO\-DELAY FEEDBACK FOR FM CROSS\-MODULATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023798-929174f033/) | [双振荡器交叉调制为何不能只加一个延迟：从隐式方程到四种实时解法](/posts/conference-smc-2026-conference-paper-id-zenodo-24023798-929174f033/) | 7 | 前50% | 方法研究 | [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | - |
| 🥈 | [DIFFERENTIABLE FEEDBACK DELAY NETWORKS VIA CLOSED\-FORM TIME\-DOMAIN BACKPROPAGATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24021608-41cbf546d5/) | [时域精确反向如何让反馈延迟网络支撑流式混响学习](/posts/conference-smc-2026-conference-paper-id-zenodo-24021608-41cbf546d5/) | 6.8 | 前50% | 方法研究 | [#房间脉冲响应估计](/audio-research-portal/papers/?concept=task.rir-estimation) | - |
| 🥉 | [SCORE\-INFORMED TRANSFORMER FOR REFINING MIDI VELOCITY IN AUTOMATIC PIANO TRANSCRIPTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24021321-771a17d97e/) | [借助乐谱修正钢琴转录中的 MIDI 力度](/posts/conference-smc-2026-conference-paper-id-zenodo-24021321-771a17d97e/) | 6.7 | 前50% | 方法研究 | [#MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation) | - |
| 4 | [DIACHRONIC MODELING OF TONAL COHERENCE ON THE TONNETZ ACROSS CLASSICAL AND POPULAR REPERTOIRES](/posts/conference-smc-2026-conference-paper-id-zenodo-24025187-3e6a4841ee/) | [调性连贯的二维刻画：聚焦与连通如何区分古典与流行](/posts/conference-smc-2026-conference-paper-id-zenodo-24025187-3e6a4841ee/) | 6.6 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 5 | [CURVE2MELODY: SKETCH\-GUIDED MELODY GENERATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022229-a455d610ff/) | [手绘曲线引导的因果旋律续写：Curve2Melody 的样条轮廓与轻量结构](/posts/conference-smc-2026-conference-paper-id-zenodo-24022229-a455d610ff/) | 6.5 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 6 | [FROM MUSIC AUDIO TO EXPRESSIVE DYNAMICS CONTROL: TRANSCRIBING MIDI CC1 FROM REAL MUSIC PERFORMANCES VIA DIFFERENTIABLE ANALYSIS\-BY\-SYNTHESIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24022590-a44c81481c/) | [从真实小提琴录音转录 MIDI CC1 表情曲线的可微分析合成路径](/posts/conference-smc-2026-conference-paper-id-zenodo-24022590-a44c81481c/) | 6.5 | 前50% | 方法研究 | [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion) | - |
| 7 | [UNSUPERVISED EVALUATION OF DEEP AUDIO EMBEDDINGS FOR MUSIC STRUCTURE ANALYSIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24024236-5d360259ba/) | [冻结通用音频嵌入能否支撑无监督音乐结构边界检索](/posts/conference-smc-2026-conference-paper-id-zenodo-24024236-5d360259ba/) | 6.5 | 前50% | 方法研究 | [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | - |
| 8 | [MUSIC SIMILARITY ESTIMATION FROM JUKEBOX EMBEDDINGS](/posts/conference-smc-2026-conference-paper-id-zenodo-24022980-3e4589e3f0/) | [生成式嵌入能否度量音乐相似度](/posts/conference-smc-2026-conference-paper-id-zenodo-24022980-3e4589e3f0/) | 6.4 | 前50% | 方法研究 | [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) | - |
| 9 | [STYLE\-SPECIFIC ACCOMPANIMENT GENERATION VIA CONSTRAINED DISCRETE OPTIMIZATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023186-c767d635a1/) | [单参考乐句的免训练风格伴奏：约束离散优化如何保留音高进行](/posts/conference-smc-2026-conference-paper-id-zenodo-24023186-c767d635a1/) | 6.4 | 前50% | 方法研究 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 10 | [MUSA VOICE: AN INTELLIGENT PLATFORM FOR AUTOMATED, REFLECTIVE VOCAL TECHNIQUE ANALYSIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023468-0fbb8101f4/) | [MuSA Voice 用特化分类器支撑歌唱技巧的描述性反馈](/posts/conference-smc-2026-conference-paper-id-zenodo-24023468-0fbb8101f4/) | 6.4 | 前50% | 系统技术报告 | [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) | - |
| 11 | [BMDATASET: A MUSICOLOGICALLY CURATED LILYPOND DATASET](/posts/conference-smc-2026-conference-paper-id-zenodo-24025569-30f059e5f6/) | [小而精的巴洛克乐谱文本如何训练音乐理解模型](/posts/conference-smc-2026-conference-paper-id-zenodo-24025569-30f059e5f6/) | 6.4 | 前50% | 数据集与基准 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 12 | [TOWARD INSTRUCTION\-GUIDED INTERACTIVE LOW\-LATENCY GENERATION FOR ACOUSTIC MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24024008-6927261414/) | [面向交互的低延迟音乐生成：统一文本生成、续写与指令编辑的流匹配框架](/posts/conference-smc-2026-conference-paper-id-zenodo-24024008-6927261414/) | 6.2 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 13 | [THIS WAY UP: EVALUATING FREQUENCY–ELEVATION MAPPING IN AUDIO–LANGUAGE MODELS](/posts/conference-smc-2026-conference-paper-id-zenodo-24025070-7d197fc878/) | [朝上听还是往下听：音频语言模型有无频率高度映射](/posts/conference-smc-2026-conference-paper-id-zenodo-24025070-7d197fc878/) | 6.2 | 前50% | 方法研究 | [#音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody) | - |
| 14 | [PREDICTING TIMBRE TRAITS FOR INTERPRETABLE ASSESSMENT OF MUSICAL SOUND SYNTHESIZERS](/posts/conference-smc-2026-conference-paper-id-zenodo-24021991-a9de2d8538/) | [用可解释音色画像补充分布距离评估乐器合成器](/posts/conference-smc-2026-conference-paper-id-zenodo-24021991-a9de2d8538/) | 6.1 | 前50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 15 | [MUSICAL PATTERN DISCOVERY AT REGULAR TIME INTERVALS THROUGH MATHEMATICAL MORPHOLOGY: AN APPLICATION TO POLYMETRIC STRUCTURE ANALYSIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023277-a6c3e5422f/) | [只找等间隔精确重复：数学形态学的复节拍结构分析](/posts/conference-smc-2026-conference-paper-id-zenodo-24023277-a6c3e5422f/) | 6.1 | 前50% | 方法研究 | [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | - |
| 16 | [A COMPUTATIONAL MODEL FOR PREDICTING PERCEIVED TENSION IN ELECTRONIC DANCE MUSIC BUILDUPS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023747-6c0d1e4e92/) | [格式塔三特征如何预测电子舞曲 buildup 的紧张感](/posts/conference-smc-2026-conference-paper-id-zenodo-24023747-6c0d1e4e92/) | 6 | 前50% | 方法研究 | [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation) | - |
| 17 | [MULTI\-SCALE LATENT TRAJECTORY MODELLING FOR AUDIO TEXTURE SYNTHESIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023913-7a04985c03/) | [多尺度潜在轨迹建模如何实现高质量可延长的音频纹理合成](/posts/conference-smc-2026-conference-paper-id-zenodo-24023913-7a04985c03/) | 6 | 前50% | 方法研究 | [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | - |
| 18 | [ADAPTING DEEP LEARNING\-BASED METER TRACKING TO CARNATIC MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24025314-2ddd6613bd/) | [西方节拍跟踪向卡纳蒂克音乐的适配](/posts/conference-smc-2026-conference-paper-id-zenodo-24025314-2ddd6613bd/) | 6 | 前50% | 应用研究 | [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking) | - |
| 19 | [ESP\-NOW MIDI PROTOCOL AND ENOMIK &#40;ESP\-NOW MIDI KIT&#41;: WIRED AND WIRELESS MIDI DEVICES WITH AN OPTIONAL CODE\-FREE WORKFLOW](/posts/conference-smc-2026-conference-paper-id-zenodo-24023840-01a42b83d6/) | [不用搭网络也能玩的无线 MIDI：ESP\-NOW 传输与免代码工具箱](/posts/conference-smc-2026-conference-paper-id-zenodo-24023840-01a42b83d6/) | 5.9 | 后50% | 系统技术报告 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |
| 20 | [AN EVOLUTIONARY ALGORITHM FOR AUTOMATIC GUITAR AMPLIFIER MODELING](/posts/conference-smc-2026-conference-paper-id-zenodo-24024442-7201a1e45f/) | [进化算法自动匹配吉他放大器： 33 个参数灰盒模型的快速调参路径](/posts/conference-smc-2026-conference-paper-id-zenodo-24024442-7201a1e45f/) | 5.9 | 后50% | 方法研究 | [#声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion) | - |
| 21 | [REHARMONISATION GRAMMAR RULES IN JAZZ IMPROVISATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24024521-d50139428f/) | [爵士即兴再和声的十条可组合重写文法](/posts/conference-smc-2026-conference-paper-id-zenodo-24024521-d50139428f/) | 5.9 | 后50% | 方法研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 22 | [DYNAMIC GAME AUDIO ANALYSIS IN THE CONTEXT OF HORROR GAMES](/posts/conference-smc-2026-conference-paper-id-zenodo-24024053-6fad077e8a/) | [恐怖游戏中自适应音乐何时出现：以应用为单位的结构化观察](/posts/conference-smc-2026-conference-paper-id-zenodo-24024053-6fad077e8a/) | 5.7 | 后50% | 方法研究 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 23 | [INVISIBLEPIANO: ENABLING GESTURE\-BASED RIGHT\-HAND MONOPHONIC PIANO PERFORMANCE USING A SMARTPHONE CAMERA VIA STATISTICAL MACHINE TRANSLATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24024262-254b6c9eed/) | [看不见琴键时如何只靠手机相机弹对右手单音](/posts/conference-smc-2026-conference-paper-id-zenodo-24024262-254b6c9eed/) | 5.7 | 后50% | 方法研究 | [#视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription) | - |
| 24 | [EFFECT\-TIME CUE SCHEDULING FOR DISTRIBUTED GAZE\-BASED MUSICAL PERFORMANCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24025681-1fcfcac4c0/) | [生效时刻调度如何支撑分布式视线音乐表演](/posts/conference-smc-2026-conference-paper-id-zenodo-24025681-1fcfcac4c0/) | 5.7 | 后50% | 系统技术报告 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |
| 25 | [STRATEGIES FOR MUSICAL ENTANGLEMENT SHAPING CO\-CREATIVE INTERPLAY THROUGH HARMONIC AND MELODIC VISUALIZATION OF INTENT IN SOMAX2](/posts/conference-smc-2026-conference-paper-id-zenodo-24021932-fcb4d0b868/) | [视谱演奏机器：和声与旋律可视化如何把人机跟随变成共创纠缠](/posts/conference-smc-2026-conference-paper-id-zenodo-24021932-fcb4d0b868/) | 5.6 | 后50% | 应用研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 26 | [EXPLORING LATENT SPACE AUDIO GENERATION FOR DATA SONIFICATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023376-b30d2e9256/) | [潜空间音频生成支撑数据可听化的探索](/posts/conference-smc-2026-conference-paper-id-zenodo-24023376-b30d2e9256/) | 5.6 | 后50% | 方法研究 | [#数据声化](/audio-research-portal/papers/?concept=task.sonification) | - |
| 27 | [FIFTY SHADES OF COMPRESSION](/posts/conference-smc-2026-conference-paper-id-zenodo-24024795-171e652bbb/) | [五十种压缩：用可听特征空间比较插件与参数](/posts/conference-smc-2026-conference-paper-id-zenodo-24024795-171e652bbb/) | 5.6 | 后50% | 应用研究 | [#音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production) | - |
| 28 | [HIERARCHICAL RETRIEVAL\-AUGMENTED GENERATION FOR MULTIMODAL MUSIC QUESTION–ANSWERING USING VECTOR\-BASED SEMANTIC RETRIEVAL](/posts/conference-smc-2026-conference-paper-id-zenodo-24025216-8c04ef5f63/) | [分层检索增强如何支持多模态音乐问答](/posts/conference-smc-2026-conference-paper-id-zenodo-24025216-8c04ef5f63/) | 5.6 | 后50% | 系统技术报告 | [#通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa) | - |
| 29 | [HUMANOID MUSICAL ROBOTS AS EXPERIMENTAL INTERFACES FOR MUSIC\-EVOKED EMOTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025420-285afa1a5c/) | [类人音乐机器人作为音乐情绪研究的可控实验界面](/posts/conference-smc-2026-conference-paper-id-zenodo-24025420-285afa1a5c/) | 5.6 | 后50% | 方法研究 | [#声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation) | - |
| 30 | [AN OPEN SOURCE SOLUTION FOR LIVE COMPUTATION AND BROADCASTING OF SOUND DESCRIPTORS](/posts/conference-smc-2026-conference-paper-id-zenodo-24021420-bf7429ae1a/) | [实时计算与广播声音描述符的开源多宿主方案](/posts/conference-smc-2026-conference-paper-id-zenodo-24021420-bf7429ae1a/) | 5.5 | 后50% | 系统技术报告 | [#音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction) | - |
| 31 | [A MULTI\-PROTOCOL ADAPTIVE MICROTUNING ARCHITECTURE: BRIDGING MTS, MPE, AND MIDI 2\.0 FOR STRUCK\-STRING JUST INTONATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022642-850b0d7027/) | [多协议回退如何让浏览器实现纯律调音](/posts/conference-smc-2026-conference-paper-id-zenodo-24022642-850b0d7027/) | 5.5 | 后50% | 系统技术报告 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |
| 32 | [NEURALYZER: AN AI CHATBOT IN PARTIELS](/posts/conference-smc-2026-conference-paper-id-zenodo-24024340-aacf3d33ec/) | [用对话代替脚本：在声音分析软件中安全调用本地大语言模型](/posts/conference-smc-2026-conference-paper-id-zenodo-24024340-aacf3d33ec/) | 5.5 | 后50% | 系统技术报告 | [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | - |
| 33 | [ORGANIC REFLECTIONS: A STOCHASTIC FRAMEWORK FOR REAL\-TIME AUDIOVISUAL COMPOSITION ACROSS AR, VR, AND PROJECTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025327-a10ca9b65d/) | [同一随机源同时谱写声音与图像的跨端实时视听作曲](/posts/conference-smc-2026-conference-paper-id-zenodo-24025327-a10ca9b65d/) | 5.5 | 后50% | 系统技术报告 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 34 | [BEAT TRACKING FOR REAL\-TIME HUMAN\-COMPUTER LIVE IMPROVISATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025598-1780fd3ca8/) | [实时人机即兴中的 MIDI 拍点追踪：速度易准而定位难稳](/posts/conference-smc-2026-conference-paper-id-zenodo-24025598-1780fd3ca8/) | 5.5 | 后50% | 方法研究 | [#节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking) | - |
| 35 | [AUDIENCE AS PERFORMER: A SMARTPHONE WEB\-APPLICATION FOR REAL\-TIME SOUND CONTRIBUTION](/posts/conference-smc-2026-conference-paper-id-zenodo-23876271-d5367550bc/) | [观众作为表演者：用手机录音实时共创的参与式演出系统](/posts/conference-smc-2026-conference-paper-id-zenodo-23876271-d5367550bc/) | 5.4 | 后50% | 应用研究 | [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | - |
| 36 | [FROM SPRAWL TO MËSH: NETWORKED MUSIC SYSTEMS FOR TOURING AND STAGE INTEGRATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023125-37e302b938/) | [从 SPRAWL 到 MESH：为巡演而生的无线分散音乐系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24023125-37e302b938/) | 5.4 | 后50% | 系统技术报告 | [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | - |
| 37 | [Xplosive Collision: DESIGNING A NOISE\-ORIENTED NETWORKED MUSIC SYSTEM BASED ON DYADIC, INTERDEPENDENT GAME MECHANICS](/posts/conference-smc-2026-conference-paper-id-zenodo-24025030-b6c93c9e82/) | [以音色计分组织双人噪声对战的网络音乐系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24025030-b6c93c9e82/) | 5.4 | 后50% | 系统技术报告 | [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | - |
| 38 | [CHALLENGES FOR EYE\-TRACKING IN NATURALISTIC MUSIC\-READING SETUPS: A PILOT STUDY](/posts/conference-smc-2026-conference-paper-id-zenodo-24021748-1a00234dfc/) | [视唱时眼睛为何紧贴当前音符：自然乐谱眼动的试点探索](/posts/conference-smc-2026-conference-paper-id-zenodo-24021748-1a00234dfc/) | 5.3 | 后50% | 方法研究 | [#人类视觉注意预测](/audio-research-portal/papers/?concept=task.human-visual-attention-prediction) | - |
| 39 | [MINING CONTRAST PATTERNS IN JAZZ GUITAR SOLOS](/posts/conference-smc-2026-conference-paper-id-zenodo-24021833-600668aff1/) | [爵士吉他独奏中可移调音程模式的对比挖掘](/posts/conference-smc-2026-conference-paper-id-zenodo-24021833-600668aff1/) | 5.3 | 后50% | 应用研究 | [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) | - |
| 40 | [CHELYS SONORUM: A QUASI\-AUTONOMOUS GUITAR](/posts/conference-smc-2026-conference-paper-id-zenodo-24022100-8c50dead19/) | [准自主吉他如何用反馈延音与电机调弦实现长时间无人值守演奏](/posts/conference-smc-2026-conference-paper-id-zenodo-24022100-8c50dead19/) | 5.3 | 后50% | 系统技术报告 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |
| 41 | [A CRITICAL DATA CASE STUDY IN HUMAN\-MACHINE CO\-CREATION OF ELECTRO\-ACOUSTIC MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24022427-c053953b84/) | [人机共创电声音乐的数据从哪来：一次黑盒四重奏演出的关键数据案例解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24022427-c053953b84/) | 5.3 | 后50% | 应用研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 42 | [FROM SPATIALIZATION TO SPATIAL STRUCTURE: A SPATIAL GRAMMAR FOR ELECTROACOUSTIC COMPOSITION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022547-57d150042f/) | [从空间化到空间结构：电声作曲中可迁移的空间语法](/posts/conference-smc-2026-conference-paper-id-zenodo-24022547-57d150042f/) | 5.3 | 后50% | 理论研究 | [#空间音频渲染](/audio-research-portal/papers/?concept=task.spatial-rendering) | - |
| 43 | [INTERACTIVE MELODY GENERATION AND ROBOTIC SAXOPHONE PERFORMANCE: THE ROBOSAX MELODY SLOT MACHINE](/posts/conference-smc-2026-conference-paper-id-zenodo-24022810-c5119a2202/) | [转盘选曲与机器人指法结合的混合萨克斯演出系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24022810-c5119a2202/) | 5.3 | 后50% | 系统技术报告 | [#符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music) | - |
| 44 | [CONVERSING FOR COEXISTENCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24024953-b752054314/) | [以协商求共存：发声智能体如何学习寻找声学生态位](/posts/conference-smc-2026-conference-paper-id-zenodo-24024953-b752054314/) | 5.3 | 后50% | 应用研究 | [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | - |
| 45 | [VIGIL 17: EMBEDDED MONOCULAR DEPTH ESTIMATION AND GRADIENT SONIFICATION IN SITE\-SPECIFIC PRACTICE](/posts/conference-smc-2026-conference-paper-id-zenodo-24025103-da568d043e/) | [深度轮廓如何变成波表音色：Vigil 17 嵌入式实时声景解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025103-da568d043e/) | 5.3 | 后50% | 应用研究 | [#数据声化](/audio-research-portal/papers/?concept=task.sonification) | - |
| 46 | [AMBIVIZ: A PYTHON TOOLBOX FOR AMBISONIC AUDIO AND 360\-DEGREE VIDEO VISUALIZATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025268-dd70c42cb4/) | [室内空间音频与全景视频的可视化工具箱解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025268-dd70c42cb4/) | 5.3 | 后50% | 系统技术报告 | [#声源定位](/audio-research-portal/papers/?concept=task.localization) | - |
| 47 | [PROGRAMMING A MUSIC PERFORMANCE INSTRUMENT FOR A WANDERING MIND AND CLUMSY HANDS](/posts/conference-smc-2026-conference-paper-id-zenodo-24022732-88e80016da/) | [为游荡的头脑与笨拙的双手编程音乐演奏乐器](/posts/conference-smc-2026-conference-paper-id-zenodo-24022732-88e80016da/) | 5.2 | 后50% | 系统技术报告 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |
| 48 | [RENDERING ALTERNATIVE RECORDED HISTORIES OF MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24023325-eb5ea85a33/) | [用声音分离与转换渲染流行音乐未曾发生的录音史](/posts/conference-smc-2026-conference-paper-id-zenodo-24023325-eb5ea85a33/) | 5.2 | 后50% | 应用研究 | [#语音转换](/audio-research-portal/papers/?concept=task.voice-conversion) | - |
| 49 | [A REAL\-TIME PROCEDURAL MUSIC GENERATION SYSTEM BASED ON AFFECTIVE CONTENT OF LOW\-LEVEL VIDEO FEATURES](/posts/conference-smc-2026-conference-paper-id-zenodo-24024376-8582746d4b/) | [低层视觉特征驱动的实时程序化情绪配乐](/posts/conference-smc-2026-conference-paper-id-zenodo-24024376-8582746d4b/) | 5.2 | 后50% | 系统技术报告 | [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | - |
| 50 | [AMBISONICS: INTRODUCING AN ACCESSIBLE, DISTRIBUTED APPROACH](/posts/conference-smc-2026-conference-paper-id-zenodo-24024979-24171f540c/) | [廉价单片机网络如何分算高阶沉浸声](/posts/conference-smc-2026-conference-paper-id-zenodo-24024979-24171f540c/) | 5.2 | 后50% | 系统技术报告 | [#空间音频渲染](/audio-research-portal/papers/?concept=task.spatial-rendering) | - |
| 51 | [MUSITOPIA: DESIGNING INTERACTIVE MUSICAL ENVIRONMENTS FOR HEALTH AND WELLBEING](/posts/conference-smc-2026-conference-paper-id-zenodo-24025129-32e89fc6c6/) | [从被动收听到可动手的声音环境：Musitopia 交互式音乐健康平台解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025129-32e89fc6c6/) | 5.2 | 后50% | 应用研究 | [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | - |
| 52 | [THE MTU LAPTOP ENSEMBLE: INTEGRATING HYBRID SYNTHESIS, SPECTRAL SONIFICATION AND GESTURE ANALYSIS INTO PRACTICE\-BASED PERFORMANCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24024669-d5b647692b/) | [笔记本乐团如何把三套研究乐器磨成一部 20 分钟作品](/posts/conference-smc-2026-conference-paper-id-zenodo-24024669-d5b647692b/) | 5.1 | 后50% | 系统技术报告 | [#数据声化](/audio-research-portal/papers/?concept=task.sonification) | - |
| 53 | [TOWARDS MINIMAL LOUDNESS SOUND MASKING TO ENHANCE SOUND COMFORT IN OFFICES: AN EXPLORATORY EXPERIMENT](/posts/conference-smc-2026-conference-paper-id-zenodo-24024596-18b4c1078d/) | [最小响度掩蔽能否改善办公室声音舒适度](/posts/conference-smc-2026-conference-paper-id-zenodo-24024596-18b4c1078d/) | 5 | 后50% | 方法研究 | [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | - |
| 54 | [BIOKYBÉRNĒSIS: CASE STUDIES ON BIOMUSIC AND BIOAESTHETICS IN CONTEMPORARY SOUND PERFORMANCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24023944-70584e9629/) | [生物控制论音乐：当身体信号成为共同演奏者](/posts/conference-smc-2026-conference-paper-id-zenodo-24023944-70584e9629/) | 4.9 | 后50% | 应用研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 55 | [TIDALBIND: TOWARDS INTERACTIVE REAL\-TIME CONTROL AND DECLARATIVE MAPPING IN LIVE CODING](/posts/conference-smc-2026-conference-paper-id-zenodo-24024550-aa6feacafc/) | [把 MIDI 映射写进代码文本的现场编码控制](/posts/conference-smc-2026-conference-paper-id-zenodo-24024550-aa6feacafc/) | 4.9 | 后50% | 系统技术报告 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |
| 56 | [INCLUSIVE PERFORMATIVE ECOSYSTEMS: AI, BCI, AND BIOFEEDBACK FOR ACCESSIBLE MUSICAL INTERACTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022874-7c3b675df5/) | [脑电连续调制与面部离散选择如何共建免手演奏生态](/posts/conference-smc-2026-conference-paper-id-zenodo-24022874-7c3b675df5/) | 4.8 | 后50% | 系统技术报告 | [#音频交互](/audio-research-portal/papers/?concept=task.audio-interaction) | - |
| 57 | [MACHINA INQUIETA – RESTAGING ASHBY'S HOMEOSTAT](/posts/conference-smc-2026-conference-paper-id-zenodo-24023865-2d89703af0/) | [不安分机器：以持续多稳态重演阿什比恒稳器的反馈乐器](/posts/conference-smc-2026-conference-paper-id-zenodo-24023865-2d89703af0/) | 4.8 | 后50% | 系统技术报告 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |
| 58 | [ALGORITHM\-BENDING AS TACTICAL MUSICKING: DSP DEVIANCE AND AUGMENTED SAXOPHONES IN THE ERRO\. PROJECT](/posts/conference-smc-2026-conference-paper-id-zenodo-24024484-da1f0e3d96/) | [故意犯错的声音算法与增强萨克斯的策略性音乐实践](/posts/conference-smc-2026-conference-paper-id-zenodo-24024484-da1f0e3d96/) | 4.8 | 后50% | 应用研究 | [#数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design) | - |

---

## 📋 论文列表

### 1. [双振荡器交叉调制为何不能只加一个延迟：从隐式方程到四种实时解法](/posts/conference-smc-2026-conference-paper-id-zenodo-24023798-929174f033/)

> 英文题目：*[ZERO\-DELAY FEEDBACK FOR FM CROSS\-MODULATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023798-929174f033/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.4/10 | 技术严谨 8.4/10 | 实验充分 6.1/10 | 清晰度 8.1/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24023798) · [官方 PDF](https://zenodo.org/api/records/24023798/files/Paper_136.pdf/content)

👥 **作者与机构**

- DÖBEREINER, Luc：Freelance Composer, Vienna, Austria
- SANFILIPPO, Dario：Freelance Composer, Vienna, Austria

📌 **核心摘要**

**问题与瓶颈：** 本文对象是双振荡器交叉调制，即两个离散正弦振荡器输出同时互为相位调制，满足 \(x = \sin(\varphi_c + \beta \cdot y)\) 与 \(y = \sin(\varphi_m + \beta \cdot x)\)，其中 \(\beta\) 为双向等增益峰值相位偏移，相位 \(\varphi_c\)、\(\varphi_m\) 每采样独立推进。常规数字实现为解代数环而插入单采样延迟，用上一采样输出代替当前调制项。在弱耦合且信号相对采样率变化缓慢时 \(y_{n-1} \approx y_n\)，延迟是相容近似。进入强耦合后延迟成为结构记忆，双路径延迟形成两采样往返环并支持近周期 4 行为，在 48 kHz 下表现为自 \(\beta \approx 1.2\) 起位于约 12 kHz 的持续 \(f_s/4\) 亮带，同时改变不动点结构、稳定边界与吸引子几何，使延迟映射成为与隐式系统分岔结构不同的独立动力系统。

**核心思路与方法架构：** 与保留延迟的最接近基线相比，本文实质增量是借鉴虚拟模拟滤波器零延迟反馈 (zero-delay feedback, ZDF) 思想，将交叉调制重写为每采样隐式系统并直接求解，保持无延迟拓扑。对比的四种实现为双路径单采样延迟显式映射、从上一采样解出发交替迭代 \(N = 16\) 次的固定点迭代 (fixed-point iteration, FPI)、把瞬时耦合改为两点平均 \(\beta/2 \cdot (y_n + y_{n-1})\) 并推进到半步相位的梯形式平均系统配合 \(N = 8\) 次牛顿 - 拉弗森 (Newton-Raphson) 求解，以及直接求解原方程并按与上一采样最近原则跟踪分支的根跟踪求解器。其中前三种在原生 48 kHz 与 64× 过采样下评估，根跟踪仅在原生率下评估，平均将收缩保证从 \(\beta \lt  1\) 扩展到 \(\beta \lt  2\)，代价是对调制路径引入在奈奎斯特处有零点的一零点低通。无神经训练，实现与迭代次数可在运行时切换并支持实时流式渲染。

**关键实验与核心代价：** 主评估为 \(f_c = 200\) Hz、\(f_m = f_c \cdot \phi\)（\(\phi = (1+\sqrt{5})/2\) 为黄金比例）、\(f_s = 48\) kHz 下 \(\beta\) 在 4 秒内从 0 扫到 3.5 的分岔图、语谱图、波形与相图，以及相同相位驱动下双轨迹重归一化估计的条件李雅普诺夫指数。在 \(\beta = 1.4\) 处以 20 Hz–20 kHz Welch 对数功率谱平均绝对差衡量，延迟实现相对连续跟踪解的谱偏差从原生 9.0 dB 降为 64× 过采样后 1.9 dB，低于原生但仍非零。延迟的 \(f_s/4\) 伪影在 64× 下消失，因内部 \(f_s/4\) 移至约 768 kHz，远高于抽取后奈奎斯特频率，但三种过采样实现依然动态不同。作者报告根跟踪在全部测试 \(\beta\) 未见指数分离而延迟与定步数 FPI 仅在高 \(\beta\) 分别自约 2.3 与约 2.0 起出现正指数，梯形牛顿在测试范围保持收缩。代价上单核每样本耗时为延迟约 31 ns、FPI 约 440 ns、梯形约 430 ns、根跟踪在 \(\beta = 1.4\) 约 440 ns 而 \(\beta = 3.5\) 最坏约 660 ns。本文未提供人工主观 MOS（平均意见分）与 UTMOS / DNSMOS 等神经代理指标对比，仅提供仓库中编号音频示例 1–7 供试听。

**适用边界与深读导览：** 结论成立前提是每采样解存在且 \(\beta \lt  1\) 时原系统解唯一、平均系统在 \(\beta \lt  2\) 时解唯一并以机器精度收敛。超出后单采样密集扫描最多在 \(\beta = 1.4\) 检出 3 个解、在 \(\beta = 3.5\) 检出 7 个解，每种实现隐含分支选择因而是作曲选择而非中立求解。连续时间两振荡器对应二维环面自治流不可能混沌，作者以数值积分确认准周期或锁定，并以三振荡器环初步实验说明额外维度才可致混沌。未覆盖非对称耦合、真频率调制微分方程形式、三振荡器以上网络，以及过采样渐近是否归零，比较亦限定于连续性跟踪规则。仓库含共享 C++ 核、SuperCollider UGen、JUCE 插件与 Python 分析脚本，可对照试听延迟伪影与隐式解平滑演变。欲深究隐式方程、收缩边界与分岔证据，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将交叉调制重写为每采样隐式系统并以Brouwer不动点定理与Banach收缩定理交代任意β解存在且β<1唯一，理论基础扎实。

- 核心优势：在原生48kHz与64×过采样下系统对比四种实现的分岔图、语谱图、波形、相图与条件Lyapunov指数，动态与频谱证据链完整。

- 核心优势：在Ryzen AI 9 365单核实测每样本耗时与实时倍率，延迟约31ns而迭代与跟踪约430-440ns且可实时运行，部署实测具体可核对。

- 主要短板：定量谱偏差仅在β=1.4单点报告9.0dB降至1.9dB且无置信区间与人工主观MOS/ABX，仅编号音频示例供试听，感知验证缺失。

- 主要短板：评估固定为fc=200Hz与黄金比例频率比且Lyapunov重归一化间隔与轨迹长度未披露，未检验有理比锁定区与多β泛化稳定性。

🔗 **开源资源**

- 代码相关资源：<https://github.com/lucdoebereiner/ZDFFMSMC> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 2. [时域精确反向如何让反馈延迟网络支撑流式混响学习](/posts/conference-smc-2026-conference-paper-id-zenodo-24021608-41cbf546d5/)

> 英文题目：*[DIFFERENTIABLE FEEDBACK DELAY NETWORKS VIA CLOSED\-FORM TIME\-DOMAIN BACKPROPAGATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24021608-41cbf546d5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[房间脉冲响应估计](/audio-research-portal/papers/?concept=task.rir-estimation)
- **研究方法**：[形式化分析](/audio-research-portal/papers/?concept=method.formal-analysis)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.4/10 | 技术严谨 8.2/10 | 实验充分 6.3/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24021608) · [官方 PDF](https://zenodo.org/api/records/24021608/files/Paper_59.pdf/content)

👥 **作者与机构**

- SALMONA, Antoine：STMS Lab \- IRCAM, Sorbonne Université, CNRS &#40;UMR9912&#41;, Paris, France
- MIGNOT, Rémi：STMS Lab \- IRCAM, Sorbonne Université, CNRS &#40;UMR9912&#41;, Paris, France

📌 **核心摘要**

**问题与瓶颈：** 反馈延迟网络 (Feedback Delay Network, FDN) 是常用的人工混响结构，输入为单通道激励，输出为单通道混响，内部由 N 条延迟线经反馈矩阵循环耦合，形成无限冲激响应 (Infinite Impulse Response, IIR)。可微数字信号处理希望把这类经典结构放入自动微分框架以优化参数并向前级回传梯度，但直接展开循环会形成极深计算图，训练缓慢。主流频率采样 (Frequency Sampling, FS) 法在有限频点求传输函数以近似梯度，每帧独立处理，丢失跨段 IIR 动态，对缓慢衰减的混响尾易引入时间混叠，若增加频点保真则计算开销剧增。

**核心思路与方法架构：** 与 FS 基线相比，本文保留前向延迟反馈结构不变，把反向由频域近似改为时域精确递归，直接求解多输入多输出反馈环的梯度闭式。单通道激励经输入增益向量扩展为 N 通道序列，依次经过互质对数分布延迟线、混合矩阵 U 与对角衰减滤波器循环，再由输出增益合成为单通道混响。反向利用转置系统对时翻梯度做一次滤波再翻转，即得输入梯度，矩阵梯度则复用该结果做一次相关乘法。延迟长度固定不训练，三角权重 WTr、输入输出增益 b、c、直接增益 d 以及每通道 K 个双二阶均衡器的增益、中心频率与品质因数可训练，U 经 skew-exp 保持正交，均衡器增益约束为负以保证稳定，记忆缓冲使状态可跨块传递，支持任意长序列流式处理。

**关键实验与核心代价：** 在 ChurchIR 数据集 90 条约 7 秒脉冲响应下采样至 24 kHz 的房间脉冲响应匹配任务中，N 为 8，每通道含低架、高架与峰值共 K 为 3 个滤波器，初始混响时间为 2.0 s，Adam 学习率为 0.1，迭代 50 次，同机 CPU 对比时域闭式反向与频率采样基线，以原文指标名 Final loss 衡量任务效果，时域法为 0.6901 ± 0.0585，低于频率采样法的 0.6955 ± 0.0684，效果相当且略优，同时训练时间从 188.11 ± 2.75 s 降至 34.89 ± 0.98 s，内存占用 1078.6 ± 51.0 MB 与 1099.9 ± 56.4 MB 相当。在 IRCAM 音乐厅 48 kHz 单条响应上按 1 秒非重叠分块重复 100 次训练，梅尔能量衰减图显示时域流式仍收敛到满意包络，而按块长取频点的频率采样法无法建模跨块依赖。主导代价是前后向逐点串行，无法数据并行，且流式存在前块状态过期与块内梯度孤立两处近似。

**适用边界与深读导览：** 结论成立前提是线性时不变 FDN、固定延迟与负增益稳定约束，以及以早期 50 ms 反射作激励的匹配设定，未覆盖时变反馈、盲估计与实时部署验证。实现代码见 aqua-dfx 模块，未提供可试听演示页，深究转置恒等式证明可查附录，矩阵与频率相关梯度推导可查第 3.1 至 3.3 节，损失与稀疏正则细节可查第 4.4 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：推导MIMO时域精确反向闭式，经转置系统一次滤波求解输入与矩阵梯度，附录给出转置恒等式完整证明。

- 核心优势：同机CPU下90条RIR各10次初始化对比FS基线约5.4倍训练加速且损失相当，并报告均值标准差与流式跨块优势。

- 主要短板：仅用多分辨率频谱损失与能量衰减图评价，未做人工主观听测无法验证金属共振听感改善且基线单一。

- 主要短板：延迟具体采样数与STFT的FFT尺寸跳长及均衡器频率范围等关键配置缺失，影响独立复现。

- 主要短板：宣称流式任意长序列处理却无RTF与延迟实测，且流式存在前块状态过期与块内梯度孤立两处近似。

🔗 **开源资源**

- 论文所列链接：<https://github.com/AQUA-RIUS/aqua-dfx> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 3. [借助乐谱修正钢琴转录中的 MIDI 力度](/posts/conference-smc-2026-conference-paper-id-zenodo-24021321-771a17d97e/)

> 英文题目：*[SCORE\-INFORMED TRANSFORMER FOR REFINING MIDI VELOCITY IN AUTOMATIC PIANO TRANSCRIPTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24021321-771a17d97e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.7/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24021321) · [官方 PDF](https://zenodo.org/api/records/24021321/files/Paper_38.pdf/content)

👥 **作者与机构**

- HE, Zhanhong：机构信息未能从会议 PDF 纯文本可靠映射
- TOGNERI, Roberto：机构信息未能从会议 PDF 纯文本可靠映射
- HUANG, David：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 乐谱辅助的 MIDI 力度估计以演奏音频与时间对齐的参考乐谱为输入，以每个音符起始处的力度值为输出，用于还原演奏的强弱表现。现有主流路线依赖 FiLM 条件层在音频特征处理阶段融合乐谱信息，需要从零设计专用端到端架构，难以复用已有的钢琴自动转录系统。纯音频转录系统的力度分支易受录音环境与乐器声学特性影响，跨数据集泛化误差较高。实际应用还常面临音频与乐谱时间未完全同步的问题，进一步考验模型对错位的容忍能力。

**核心思路与方法架构：** 与最接近的 FiLM U-Net 从零建模相比，本文的实质增量是保留原有转录系统的力度分支并在其后外挂轻量 Transformer 校正器，只修正起始位置的残差。沿一条 10 秒切段追踪，22.05 kHz 采样音频经 2048 点 FFT、100 FPS、Hann 窗与 229 个梅尔滤波器组得到 1001 × 229 对数梅尔谱，其中 1 秒约对应 100 帧，故 1001 帧约对应 10 秒。力度分支先输出 1001 × 88 的初步力度图，模型内部为 0 至 1 归一化表示，评测时换算至 0 至 127 的 MIDI 尺度计算 MAE 与 STD，图示中 20 至 82 量级整数与右侧 0 / 21 / 42 / 64 / 96 / 127 色条均为该 MIDI 尺度下的显示值。校正模块仅将乐谱起始坐标集合作为变长词元，每个词元融合可学习时间与音高嵌入及该位置的初步力度与乐谱持续特征，经 128 维、2 层、4 头的轻量 Conformer 变体编码器建模上下文后，由线性头预测残差，经 α 为 0.2 的 tanh 有界更新并裁剪至 0 至 1，仅替换起始位置的估计，非起始位置保持不变。

**关键实验与核心代价：** 在 MAESTRO 测试集上，HPT 的 MAE 为 4.6、STD 为 6.1，Score-HPT 最优变体的 MAE 为 3.9、STD 为 4.7，参数量从 4.1 M 变为 5.0 M。在 SMD 数据集上，Score-HPT 与 Score-DynEst 的 MAE 均为 8.0、STD 均为 6.9，低于 FiLM U-Net 的 9.9 与 7.8，也低于 HPT 的 10.0 与 8.8 以及 hFT-Transformer 的 9.9 与 7.3。学习曲线显示 Score-HPT 在 MAESTRO 验证集与 SMD、MAPS 的 10% 预留子集上均优于 HPT，但论文未给出 MAPS 测试集的可核对数字。关键消融显示 MAESTRO 测试表上起始加去起始持续特征最优，起始加帧表现接近，验证曲线上起始加帧略优，差异均不大。代价为增加约 1 M 参数，未进行人工主观听测，评价依赖音符级 MAE 与 STD 客观误差。鲁棒性测试在 ± 0.1 秒至 ± 2.5 秒人工错位下退化较小，原文称 MAE 或 STD 增加约 6 个单位相对 0 至 127 量程偏差很小，微小错位甚至略有改善。

**适用边界与深读导览：** 结论在仅用 MAESTRO 训练集训练且提供时间对齐乐谱的钢琴场景下成立，未覆盖其他乐器与无乐谱场景，长时间训练还会过拟合 MAESTRO 声学而损害跨数据集泛化。论文未提供可试听的音频演示页，效果需以客观误差表为准。欲深究嵌入公式、有界残差与混合损失设计及消融与错位评测细节，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MAESTRO测试集上以直接消融证明校正模块使MAE从4.6降至3.9且STD从6.1降至4.7。

- 核心优势：仅用MAESTRO训练在SMD上以MAE8.0与STD6.9并列最优，低于FiLM U-Net与hFT-Transformer强基线。

- 核心优势：保留原转录力度分支并外挂128维2层4头轻量Conformer变体，仅修正起始残差且在三骨干上通用。

- 主要短板：MAPS仅60首学习曲线无可核对测试数字且全表无显著性检验与逐点错位数值，泛化证据不完整。

- 主要短板：长期训练过拟合MAESTRO声学损害域外泛化且统一对数梅尔使HPPNet与DynEst基线退化，公平性需谨慎解读。

🔗 **开源资源**

- 论文所列链接：<https://github.com/zhanh-he/score-informed-amt> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 4. [调性连贯的二维刻画：聚焦与连通如何区分古典与流行](/posts/conference-smc-2026-conference-paper-id-zenodo-24025187-3e6a4841ee/)

> 英文题目：*[DIACHRONIC MODELING OF TONAL COHERENCE ON THE TONNETZ ACROSS CLASSICAL AND POPULAR REPERTOIRES](/posts/conference-smc-2026-conference-paper-id-zenodo-24025187-3e6a4841ee/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.4/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24025187) · [官方 PDF](https://zenodo.org/api/records/24025187/files/Paper_229.pdf/content)

👥 **作者与机构**

- XU, Weilun：机构信息未能从会议 PDF 纯文本可靠映射
- HALL, Edward：机构信息未能从会议 PDF 纯文本可靠映射
- ROHRMEIER, Martin：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 调性连贯指音高关系围绕主音形成可理解组织，是西方音乐理论的核心问题。既有计算方法多用一维音级分布刻画调中心，难以区分靠主音附近集中维持连贯与靠音程路径系统探索远关系两种不同机制。单维视角把跨传统差异压缩为复杂或半音化程度的高低，无法解释流行音乐中循环与重音维持中心与古典音乐中长距离调性漫游仍保持可理解性的分野。

**核心思路与方法架构：** 核心洞察是将调性连贯解耦为引力式集中与路径式可达两个部分独立机制，前者看音高是否堆在主音附近，后者看远关系是否经由规范音程一步步走回主音，从而把单维复杂性争论转为二维策略区分。方法链沿整曲时长统计展开，第一步将单曲符号乐谱或 MIDI 折算为沿五度链排列的 35 维时长比例向量，其中 C 位于索引 17，范围从降 F 索引 0 到升 A 索引 34，古典集沿用专家标注全局调而流行集用 Krumhansl-Schmuckler 算法估计调中心并用 partitura 库推断拼写。第二步算调性聚焦，即以主音 c 为中心正负 k 个位置窗口内的时长占比，主阈值 k = 3 取自然音阶尺度的对称窗，直接度量向心集中程度。第三步拟合调性扩散模型得到调性连接，假设音高由从主音出发的音网随机漫游生成，步数服从泊松均值 λ，单步按 6 维概率向量 w 在纯五度与大三度与小三度中选择，以最大似然逐曲求解路径长度 λ* 与权重 w*，并由 w* 导出五度主导度与权重熵与超额峰度以刻画五度骨干层级导航还是扁平均匀探索。全链为无神经网络训练的离线整曲静态拟合，不建模时序声部进行，正以聚焦管集中、连接与权重结构管可达的分工直击单维分布无法区分两种连贯机制的根因。

**关键实验与核心代价：** 在 DLC 古典集 1,280 件与 LMD 流行采样 1,569 件上，流行音乐聚焦更高而古典音乐连接更高且分布更窄，但两维仅弱负相关，古典 r = -0.20 而流行 r = -0.06，决定系数 r2 低于 0.04，说明两维基本独立。以两维联合中位数划分的四原型不对称分布，高连接低聚焦的半音探索原型占古典 47% 而仅占流行 15%，低连接高聚焦的织体自然音原型占流行 41% 而仅占古典 15%，双高系统自然音原型占古典 23% 与流行 18% 基本相当，双低调性边缘原型占流行 26% 高于古典 14%。权重结构上古典五度权重约 79% 高于流行约 74%，超额峰度 -0.09 高于流行 -0.56，Cohen d 分别为 0.30 与 0.63，而权重熵差异可忽略。历时轨迹从巴洛克紧凑高聚焦向浪漫派与 20 世纪初发散，Wagner 与 Mahler 拉低聚焦而 Poulenc 接近古典规范。稳健性上聚焦差异在 k = 2 到 k = 7 均成立，12 维坍缩重分析效应不减反增，拼写噪声削弱而非制造差异，调中心估计偏向集中调但界定影响小于组间差距。主要代价是单全局主音假设对转调频繁的古典不利并可能夸大聚焦差距，且静态分布无法直接证实声部进行实践，全文无听众感知连贯评分验证。

**适用边界与深读导览：** 结论成立依赖整曲单主音与时长比例静态表示，适用于西方调性语料的风格倾向比较，不覆盖频繁转调段落的局部调性追踪与节奏音色主导的连贯机制，也未做感知连贯评分验证。对生成系统的聚焦与连接连续控制设想仍属推论，未经合成实验检验。欲深究似然拟合细节与阈值扫描及调制分层检验，可查阅下方方法概述和架构与实验结果及局限与问题对应说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以35维五度链分布与对称窗聚焦公式及TDM最大似然拟合给出清晰可操作的二维定义。

- 核心优势：在1280件古典与1569件流行上以四原型不对称占比与五度权重峰度及熵负结果支撑结构化探索结论。

- 核心优势：以k=2到7阈值扫描与12维坍缩重分析及调制分层验证拼写与调中心噪声未制造组间差异。

- 主要短板：两语料均假设单全局主音且静态时长分布不建模时序声部进行，转调古典存在系统性偏差。

- 主要短板：全文无听众感知连贯评分验证，历时离群贡献与流派聚合敏感性在正文未量化界定。

- 主要短板：拟合程序与阈值扫描及调制分层细节引未提供的附录C，且无随机种子与置信区间与硬件时长说明。

🔗 **开源资源**

- 论文所列链接：<https://github.com/alunxu/tonal-coherence> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 5. [手绘曲线引导的因果旋律续写：Curve2Melody 的样条轮廓与轻量结构](/posts/conference-smc-2026-conference-paper-id-zenodo-24022229-a455d610ff/)

> 英文题目：*[CURVE2MELODY: SKETCH\-GUIDED MELODY GENERATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022229-a455d610ff/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.7/10 | 实验充分 6.0/10 | 清晰度 6.5/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24022229) · [官方 PDF](https://zenodo.org/api/records/24022229/files/Paper_80.pdf/content)

👥 **作者与机构**

- JORDA I CUSTAL, Cristina：机构信息未能从会议 PDF 纯文本可靠映射
- KELKAR, Tejaswinee：机构信息未能从会议 PDF 纯文本可靠映射
- FASCIANI, Stefano：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** Curve2Melody 处理单声部 4/4 拍、约 2 个八度音域的单小节符号旋律生成，输入为 1 个前文小节提供的调性、音域与节奏模式加 1 条手绘轮廓，输出为跟随轮廓走向的新小节，可递归作为下一次上下文。现有 Draw and Listen 面向前后双小节补全，最多接受 pitch 曲线、rhythm 曲线与 2 个滑动条共 4 类用户输入，相对音高函数为 512 点归一化向量，模型庞大且非因果，难以直接用于仅凭过去生成任意长度乐段的创作流程。轮廓虽为时间的单变量函数，但直接以高维采样点为条件易引入局部抖动与过拟合，且节奏需用户额外指定，增加了使用负担。

**核心思路与方法架构：** 与最接近基线相比，本文保留变分自编码器（variational autoencoder, VAE）多任务思想，改为仅用单过去小节的因果条件与单条音高曲线输入，并以样条导数替代原始 512 点函数，同时将编码器与解码器规模同步压缩。单条样本流为上下文小节的 48 个位置 MIDI 向量与第二小节提取的 512 点相对音高函数，经最小二乘拟合得到 12 个控制点三次 B 样条、8 个内部结点与长度为 16 的结点向量，再取一阶导数在 256 个或 512 个等间隔点采样为 Xcurve。曲线编码器为一维卷积神经网络（convolutional neural network, CNN）残差块堆叠，上下文编码器为 128 维嵌入加 2 层双向门控循环单元（gated recurrent unit, GRU），分别得到 85 维潜变量 Zp 与 Zc。音高解码器以 Zp 在 24 个等分位置输出 7 级量化音程 Tpitch，MIDI 解码器拼接 Tpitch 与 Zc 在 24 个位置输出 130 类词元 Tmidi，色度解码器以线性层从 Zc 输出 12 维 Vchroma，逐小节生成并可递归扩展，几何拟合抑制了采样密度与局部波动的影响。

**关键实验与核心代价：** 在 455,766 个过滤后爱尔兰传统音乐双小节片段加 1,000 个 C4 到 B5 随机合成片段的合并集上，按 70%、20%、10% 划分训练、验证与测试，并在测试集重复 1,000 次随机抽取 M_11 作上下文、M_22 作输入曲线与真值，以动态时间规整（dynamic time warping, DTW）代价越低越好与调性一致率越高越好衡量相关小节。对最强可比基线 Draw and Listen，原文指标 Pitch matching with rhythm enforcing 从 6.1 ± 5.2 降至最终 Experiment 3 的 1.3 ± 1.4，Rhythm matching 从 8.4 ± 13.1 降至 0.2 ± 0.7，Context matching 从 86% 升至 93%，其中 Experiment 1 与 Experiment 2 的同列数值分别为 1.8 ± 1.6、1.4 ± 1.4 与 0.9 ± 1.4、0.4 ± 1.0 与 95%、94%，证实样条导数替换带来主导收益。主导压缩将可训练参数从 581,220,741 个降至 17,571,973 个，训练耗时从约 1 周降至约 3 天，代价是相关调性一致率较 Experiment 1 的 95% 微降至 93%，论文亦未提供平均意见分（mean opinion score, MOS）等听测验证。

**适用边界与深读导览：** 结论成立前提限于单声部 4/4 拍、约 2 个八度、单小节分辨率与合成曲线输入，未覆盖真实手绘抖动、多小节长程依赖、休止符建模与非爱尔兰风格泛化，也未实测推理时延与部署成本。论文未提供可试听演示页，仅在脚注给出代码仓库链接，无法对照听感验证轮廓跟随与风格保持。欲深究 B 样条基函数与钳位结点定义、总损失四项构成与变分贝塔加权，可查阅下方方法概述和架构与细节详述对应公式及超参数说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以12控制点三次B样条一阶导数替代512点相对音高函数，几何正则保留走向并抑制局部抖动与采样密度影响。

- 核心优势：参数从581220741降至17571973超30倍，训练约1周降至约3天且相关节奏代价降至0.2±0.7保持轮廓跟随。

- 核心优势：采用Experiment1基线适配、Experiment2仅换表示、Experiment3再压缩的直接对照及相关与参考双轨DTW验证区分力。

- 主要短板：未提供MOS等真人听测与代理指标，仅以DTW代价宣称轮廓跟随，无法验证人类感知优劣且合成曲线未反映真实手绘抖动。

- 主要短板：以单过去小节因果条件递归生成却未报告RTF、算法前瞻、帧延迟与推理硬件实测，工程声明缺实测支撑。

- 主要短板：原Draw and Listen为前后双小节补全而本文为单上下文因果生成，任务不同条件直接对比需谨慎且Experiment3无约束音高缺失。

🔗 **开源资源**

- 论文所列链接：<https://github.com/CrisJorda/melodic-contour-generation-based-on-sketches> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 6. [从真实小提琴录音转录 MIDI CC1 表情曲线的可微分析合成路径](/posts/conference-smc-2026-conference-paper-id-zenodo-24022590-a44c81481c/)

> 英文题目：*[FROM MUSIC AUDIO TO EXPRESSIVE DYNAMICS CONTROL: TRANSCRIBING MIDI CC1 FROM REAL MUSIC PERFORMANCES VIA DIFFERENTIABLE ANALYSIS\-BY\-SYNTHESIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24022590-a44c81481c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation) → [声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 6.3/10 | 清晰度 6.5/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24022590) · [官方 PDF](https://zenodo.org/api/records/24022590/files/Paper_91.pdf/content)

👥 **作者与机构**

- XIE, Yifan：Centre for Digital Music, Queen Mary University of London, London, England
- BARTHET, Mathieu：Aix Marseille Univ, CNRS, PRISM, Marseille, France；Centre for Digital Music, Queen Mary University of London, London, England

📌 **核心摘要**

**问题与瓶颈：** 任务是从真实弓弦乐器音频估计连续 MIDI CC1 控制轨迹，输入为小提琴独奏录音，输出为 0 到 127 范围内随时间变化的 CC1 曲线，该曲线在 Spitfire Audio 出品的 BBC SO 琴库中通过不同动态层的交叉淡化同时控制响度与音色明亮度。现有主流路线存在两处根本失效，一是真实录音不存在与钢琴触键速度类似的 CC1 真值记录机制，直接监督学习不可行，二是 BBC SO 为非可微专有采样库，无法提供梯度，而此前基于 FluidSynth 的 Sim2Real 方案只把表情映射为响度，无法恢复音色维度的变化。合成预训练与真实演奏之间还存在录音声学与演奏风格的域差距，仅靠合成数据训练难以泛化。

**核心思路与方法架构：** 与最接近基线相比，实质增量是保留合成预训练的 ConvBiLSTM 转录网络，再增加一个在紧凑表达特征空间中可微的代理渲染器，并以该代理为桥梁对每条目标真实录音做无标注荒野自适应。以采样率为 22,050 Hz 的小提琴录音为例，信号先变为 128 维对数梅尔频谱并拼接经 z 归一化的帧级均方根能量（RMS），再经两层 Conv1d 与两层双向 LSTM 及线性头输出逐帧 CC1 预测值。代理渲染器以对齐 MIDI 乐谱中的归一化音高与音符激活标志及 CC1 的 z 分数三维输入，预测二维表达特征 phi 为均方根能量（RMS）与频谱质心（SC），第三阶段冻结代理而微调转录网络，联合保留合成监督以防止灾难性遗忘，按第 3 节定义自适应属于推理的一部分，未声称流式或严格因果。

**关键实验与核心代价：** 在 34 首 URMP 小提琴录音上的分析合成评测中，对每首按条件生成含预测 CC1 的 MIDI 并经真实 BBC SO 渲染为音频，再以渲染音频与原始录音间 RMS 包络 Pearson 相关 r 为主指标，该评测使用与代理渲染器分离的真实合成器以验证迁移效果。合成预训练基线 Stage 1 为 0.675，野生自适应后 Stage 3 的 RMS 与 RMS 加 SC 版本分别为 0.845 与 0.844，高于基线且标准差从 0.121 降至 0.037 到 0.045，34 首全部提高，对应 Wilcoxon 检验 p 为 1.82 × 10-7，Cohen 的 d 为 1.90。音色侧以预测 CC1 与真实录音频谱质心的相关 rCC1-SC 衡量，仅用 RMS 自适应时为 -0.087，加入频谱质心后恢复为 +0.125，提高量为 +0.21 且 34 首全部改善，而 RMS 性能未下降，两者比较 p 为 0.585。本文未做人工主观 MOS 听测，也未报告 UTMOS 与 DNSMOS 等神经代理指标。最显著代价是每条新录音都需要单独微调 20 个轮次，且评测依赖专有渲染器与已知对齐乐谱。

**适用边界与深读导览：** 结论成立前提是具有逐音符对齐的 MIDI 乐谱、评价对象为受控录音条件下的小提琴独奏、渲染器固定为 BBC SO，未覆盖无乐谱自适应、held-out 曲目泛化与其他琴库及合奏与噪声场景。深读可对照第 5 节三阶段目标函数与代理输入输出定义理解梯度来源，对照第 6.4 节分析合成协议与两张对照表核对 RMS 与音色权衡的成立范围。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以冻结可微代理渲染器连接转录网络与表达特征空间，提供稳定梯度并以真实BBC SO外部分离验证迁移效果。

- 核心优势：在34首URMP录音上RMS相关从0.675提升至0.844，34首全部改善并附Wilcoxon检验p为1.82×10-7与Cohen的d为1.90。

- 核心优势：设置Constant下限、最强合成基线与去SC单目标消融，直接揭示音色退化并验证SC项恢复作用。

- 主要短板：同一批34首同时用于荒野自适应与最终评测，未验证留出曲目与其他琴库的跨样本泛化能力。

- 主要短板：双目标音色对齐仅恢复至+0.125仍低于合成预训练+0.262，且未做人工主观MOS听测验证可听改善。

- 主要短板：每条新录音需单独微调20轮次且依赖已知对齐乐谱与专有渲染器，未报告延迟与硬件实测。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 7. [冻结通用音频嵌入能否支撑无监督音乐结构边界检索](/posts/conference-smc-2026-conference-paper-id-zenodo-24024236-5d360259ba/)

> 英文题目：*[UNSUPERVISED EVALUATION OF DEEP AUDIO EMBEDDINGS FOR MUSIC STRUCTURE ANALYSIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24024236-5d360259ba/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24024236) · [官方 PDF](https://zenodo.org/api/records/24024236/files/Paper_171.pdf/content)

👥 **作者与机构**

- MARMORET, Axel：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音乐结构分析要求把完整乐曲切成互不重叠的有意义段落，例如前奏、主歌、副歌与桥段，并输出其时间边界序列，输入为整曲音频波形，输出为边界时刻集合。主流有监督深度方法直接从标注学习边界，虽在公开基准上领先，但依赖耗时费力的大规模精细标注，而音乐形式天然具有层次性与多解性，单一 ground truth 会丢弃其他合理阐释并限制跨分布泛化。专用自监督结构模型引入结构归纳偏置，仍需为结构量身定制架构与训练管线。通用音频基础模型经掩码重建或对比学习捕获音色、时序与语境信息，理论上可能附带编码结构线索，但已有验证多用线性探测，仍需在冻结嵌入上训练有监督线性头，未能摆脱标注依赖。

**核心思路与方法架构：** 与最近的线性探测基线相比，本文增量在于完全冻结 9 个开源通用预训练模型并仅用无监督分割算法在小节尺度上做边界检索，保留通用表示而去掉任何任务相关训练。单条样本链路为原始音频经 Beat This! 估计下拍点后按小节切块，每块送入各模型最后一层隐表示并沿时间维平均得到每小节一个向量，再由 RBF 与余弦计算小节级自相似矩阵，LSD 例外使用自带强调对角条纹的亲和矩阵，最后分别经 Foote 棋盘核新颖性检测、谱聚类 LSD 与相关块匹配 CBM 动态规划输出边界，全程冻结嵌入、无监督下游、离线整曲处理。9 个模型覆盖掩码声学建模、神经编解码与图文对比三类，其中 MERT、MusicFM 与 MuQ 仅用音乐训练，M2D 与 MuQ 另有单模态与多模态两种空间，CoDiCodec 同时给出连续与离散表示，CBM 关闭强制段长惩罚以更纯粹反映嵌入判别力。

**关键实验与核心代价：** 在 Harmonix 上 CBM 与跨数据集固定超参条件下，MATPAC++ 的 F0.5s 为 55.30% 高于 Barwise TF CBM 的 48.28%，F3s 为 73.79% 高于基线的 68.84%；在 RWC-Pop 上对应为 69.26% 高于 58.51% 与 82.13% 高于 71.27%，而在 SALAMI 上则为 38.90% 低于 40.02% 与 53.74% 低于 55.98%，说明深度嵌入总体占优但非系统性。与 Harmonix 上线性探测基线相比，本文 CBM 管线使 CLAP 的 F0.5s 从 29.21% 变为 49.32%，MERT 从 42.23% 变为 52.43%，提升明确。CBM 在 36 组嵌入与数据集组合中 33 组最优，离散空间明显偏弱，CoDiCodec 连续优于离散，仅音乐训练的三模型多处居中下游；去首尾修剪使 SALAMI 上 Barwise TF CBM 的 F0.5s 大幅回落，双重修剪进一步去除首尾静音段后 MATPAC++ 在 SALAMI 上从 38.90% 变为 28.20%，揭示标准指标被平凡边界虚高。代价上本工作属免训练诊断评测，全程冻结嵌入而不更新任何网络权重，仅以每小节前向推理加自相似矩阵计算与动态规划完成分割。下游仅做轻量网格搜索，Foote 在 8、12、16 间， LSD 在 4 至 16 间， CBM 在全核与 7 带核间选优并关闭段长惩罚，跨数据集固定超参即模拟一次调参后直接部署，原文未披露 GPU、显存或 RTF 实测口径。

**适用边界与深读导览：** 结论成立前提是西方流行音乐小节对齐、下拍点估计基本正确且仅评价边界位置而不做段落标注，跨流派、弱节拍音乐与实时流式场景未经验证，离散词元与多模态空间的失效机理亦未深入。深读可查下方方法概述和架构了解三类分割算法与小节级自相似矩阵构造，实验结果中对照表核对跨数据集定量与修剪影响，细节详述复现超参与局限与问题对照评估边界。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Harmonix与RWC-Pop上MATPAC++免训练超越传统基线并大幅优于线性探测，CLAP从29.21%升至49.32%。

- 核心优势：提出修剪与双重修剪对照量化平凡边界虚高，SALAMI上MATPAC++从38.90%降至28.20%证据扎实。

- 核心优势：冻结9模型覆盖掩码建模编解码对比三类并系统对照Foote/LSD/CBM，CBM在36组中33组最优且保留负结果。

- 主要短板：各表标准差多在11%至22%之间却未报告显著性检验，且SALAMI取双标注最优可能抬高绝对值。

- 主要短板：RBF与余弦具体参数未披露且超参影响细节指向未提供的补充材料，下拍点版本与静音判定阈值亦缺失。

🔗 **开源资源**

- 论文所列链接：<https://github.com/ax-le/msa_deep_embeddings> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/SonyCSLParis/codicodec> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/nttcslab/m2d> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/aurianworld/matpac> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/minzwon/musicfm> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 8. [生成式嵌入能否度量音乐相似度](/posts/conference-smc-2026-conference-paper-id-zenodo-24022980-3e4589e3f0/)

> 英文题目：*[MUSIC SIMILARITY ESTIMATION FROM JUKEBOX EMBEDDINGS](/posts/conference-smc-2026-conference-paper-id-zenodo-24022980-3e4589e3f0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐推荐](/audio-research-portal/papers/?concept=task.music-recommendation)；[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24022980) · [官方 PDF](https://zenodo.org/api/records/24022980/files/Paper_119.pdf/content)

👥 **作者与机构**

- GRAFINGER, Johannes：机构信息未能从会议 PDF 纯文本可靠映射
- WIDMER, Gerhard：机构信息未能从会议 PDF 纯文本可靠映射
- SCHLÜTER, Jan：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 基于内容的音乐相似度估计以音乐音频为唯一输入，输出两首乐曲相似程度，定义为距离的负值或倒数，可绕开无用户交互时协同过滤失效的冷启动困境。手工路线依赖 MFCC 与 Fluctuation Patterns 等频谱特征并人工决定取舍，单高斯或混合高斯建模难以覆盖音色、节奏与结构多面相似。近期度量学习与分类表征依赖艺人或三元组标签，且从未与 MIREX 时代手工最优方法同场对比。生成式音乐模型能续写可接受的乐段，暗示其内部表征蕴含丰富音乐知识，但该表征能否直接用于相似度估计尚无证据，问题本身又将多维相似压成一维且缺乏客观正解。

**核心思路与方法架构：** 与最接近的手工高斯距离路线相比，JukeSim 保留歌曲级分布建模与模型间距离思想，仅把手工频谱特征替换为冻结 Jukebox 生成模型的第 36 层嵌入，并以主成分分析与单高斯适配高维神经表征。以中央约 24 秒片段为例，单次 Jukebox 前向以 344 帧每秒产生 8192 帧编码，每帧 72 层各输出 4800 维向量。取第 36 层并经 librosa 重采样至 100 Hz 后得到约 2378 × 4800 矩阵，矩阵按数据集标准化至零均值单位方差后投影至前 150 个主成分。再按歌曲拟合 150 维均值与 150 × 150 协方差的单高斯，Jukebox 的 8B 参数全程冻结，仅估计数据集相关 PCA 与歌曲级高斯，属离线整曲处理。歌曲间 AltJSD 闭式距离经距离空间归一化后取反即得相似度，以分布差异替代均值点距。

**关键实验与核心代价：** 在人工标注的 dim-sim 干净集 879 组三元组上，三元组准确率 ↑ JukeSim 为 0.8146，高于 DEEPSIM 的 0.8050。在 MagnaTagATune 533 组三元组去除 97 组最大票数并列后的评测上，约束满足率 ↑ JukeSim 为 0.9683，略高于 DEEPSIM 的 0.9665 并与重实现的 RTBOF 持平，未采用 MOS 主观评分。流派检索代理评测在 Ballroom、Homburg、1517-artists 与 Unique 上仅以 P@k 曲线展示而无可核对数值，总体呈 JukeSim 与 DEEPSIM 位于手工方法之上，但 DEEPSIM 在强调节奏的 Ballroom 上落至末位。距离上 AltJSD 在多数面板居首，但 Ballroom 低位为均值三线加 FID 共 4 线纠缠，不能无条件复述高斯类全面占优。代价是 Jukebox 推理沉重且 Homburg 10 秒短片段使协方差估计不稳，跨库 GTzan PCA 在 Ballroom 上带来可见回落。

**适用边界与深读导览：** 结论成立依赖整曲可用、中心片段代表全局及流派标签或三元组判断可代理感知相似，未覆盖短视频片段、强噪声、跨文化曲库与实时检索部署，也未提供可试听 Demo 页对照。欲深究 AltJSD 近似混合分布的闭式推导可查方法距离小节与公式，欲核对层、维度与 PCA 泛化取舍可查调参与对比章节的图与三元组表，需注意正文对图 1 的概括与像素存在两处字面出入。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在879组dim-sim上三元组准确率0.8146居首并在MagnaTagATune上0.9683并列最高，与DEEPSIM持平并拉开手工方法差距。

- 核心优势：冻结8B Jukebox第36层经标准化与PCA至150维拟合单高斯，并给出矩匹配AltJSD闭式从而省去采样估计。

- 核心优势：在Ballroom等四库完成72层逐层与P维度及GTzan跨库PCA系统调参，形成可核对的层维定型依据。

- 主要短板：正文对图1概括与像素存在两处字面出入，Ballroom低位实为均值三线加FID共4线纠缠而非高斯全面占优。

- 主要短板：流派检索四库P@k仅曲线展示无可核对数值，且缺统计显著性检验与真人MOS盲测，代理与感知关联仅引文献。

🔗 **开源资源**

- 论文所列链接：<https://github.com/rodrigo-castellon/jukemirlib> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/justinsalamon/musicseg> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 9. [单参考乐句的免训练风格伴奏：约束离散优化如何保留音高进行](/posts/conference-smc-2026-conference-paper-id-zenodo-24023186-c767d635a1/)

> 英文题目：*[STYLE\-SPECIFIC ACCOMPANIMENT GENERATION VIA CONSTRAINED DISCRETE OPTIMIZATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023186-c767d635a1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[约束数值优化](/audio-research-portal/papers/?concept=method.constrained-numerical-optimization)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.4/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24023186) · [官方 PDF](https://zenodo.org/api/records/24023186/files/Paper_126.pdf/content)

👥 **作者与机构**

- LEW, Stephanie：Department of Computer Science, National University of Singapore, Singapore
- LEOW, Wee Kheng：Department of Computer Science, National University of Singapore, Singapore
- AGRES, Kat R\.：Centre for Music and Health, Yong Siew Toh Conservatory of Music, National University of Singapore, Singapore

📌 **核心摘要**

**问题与瓶颈：** 风格特定伴奏生成要求为给定旋律按目标风格生成和声支撑的伴奏，输入为十六分音符分辨率的 MIDI 音高阶梯函数与和弦进行，输出为半小节片段级伴奏序列，风格横跨音符、乐句与段落多个层级。现有隐马尔可夫模型（Hidden Markov Model, HMM）与深层神经网络（Deep Neural Network, DNN）路线按风格分别训练导致总训练时间增加，在混合风格数据上训练则产生风格稀释与不一致，且缺乏对乐句闭合与全曲结构的显式处理。更根本的失效在于 DNN 以加权损失的软约束近似生成，相邻半音即对应最大不协和度，微小音高误差即可破坏伴奏与旋律的和谐关系。

**核心思路与方法架构：** 与最接近的参考选择加变分自编码器或扩散调整基线相比，实质增量是取消训练并以保持参考音高方向与音高差的逐音高离散优化替代学习式调整。沿单条样本看，旋律片段 h_j 与和弦 c_j 确定目标片段 g_j，参考片段 f_l 经 l = j mod eta 循环复用，先按和弦最低音 q 与参考最低音 r 计算移调量 theta = r - q + 12 gamma 并减去该量完成整体移调，其中 gamma 通常取 1 或 2 使伴奏位于旋律下方 1 或 2 个八度，再在 r'_i、r'_i + 12 与 r'_i - 12 范围内穷举三和弦 9 个或七和弦 12 个候选并保留与参考相同的 sign（p_i - p_{i-1}）方向。结构标签 lambda_j 为 C 时复制旋律闭合处的持续音起音与时值并置为和弦低音，为整数 j' 时直接复制 g_{j'} 以实现重复，整体轮廓一致性由离散余弦变换（Discrete Cosine Transform, DCT）向量差衡量，全曲共 n 个片段故时间为 O（n）。

**关键实验与核心代价：** 主评测以 Pop909 的 857 首 11,041 个乐句作训练验证并以 Wikifonia-Music-Text 的 80 首 189 个乐句作测试，按 10:1:1 划分并统一为 120 BPM 与 12 个调，公平比较时所有方法共用单一参考短语且定量仅评测主段落 A，对比 FF1 与最强可比基线 AccoMontage（AM）。在低音命中率 B 上 FF1 为 1.00，高于 AM 的 0.67，在和弦音占比 R0 上 FF1 为 0.99，高于 AM 的 0.93，在平均不协和度 D 上 FF1 为 0.39，低于 AM 的 0.40。在轮廓差 C 上 FF1 为 15.22，低于 AM 的 29.81，在闭合修正后轮廓差 C' 上 FF1 为 9.54，低于 AM 的 26.77，在比值 C'/C 上 FF1 为 63%，低于 AM 的 90%。40 位受试者成对和谐度选择中 FF 对 AM 以 70 票对 53 票即 56.9% 对 43.1% 更和谐，对 Whole Song Generation（WSG）以 84 票对 39 票即 68.3% 对 31.7% 更和谐，FF2 以 R0 降至 0.71 与 C 升至 39.31 为代价将 D 降至 0.32，FF1.5 取中间值 D 为 0.34，方法本身免训练但原文未披露实测延迟与吞吐。

**适用边界与深读导览：** 结论成立前提是 4/4 拍主段落、用户提供合适参考短语并人工选定八度，方法除闭合外保留参考节奏且可能沿用平行五八度，跨调性与 3/4 拍仅以定性示例展示而未经同等定量验证。在线试听页可对照闭合与段落对比现象理解谱例差异，公式推导与穷举细节可查下方方法概述，完整数值对比与听测分组可查下方实验结果两表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：FF1在B为1.00、R0为0.99、C为15.22等五项指标上优于AM与WSG，和声贴合与轮廓保持优势明确。

- 核心优势：免训练逐音高离散优化保持参考音高方向与音高差，并给出O(n)复杂度与DCT轮廓度量，推导完整可核对。

- 核心优势：保留FF1/FF1.5/FF2三版对照揭示降不协和度以和弦偏离与轮廓变化为代价，权衡关系清晰可验证。

- 主要短板：主观听测表分项合计与总票数存在1到2票字面算术出入且总量远少于40人乘20对设计票数，原文未解释。

- 主要短板：定量仅评测4/4拍主段落A单参考条件，未报告显著性检验与置信区间，3/4拍与多参考优势仅定性展示。

- 主要短板：仅有O(n)复杂度分析而无实测延迟吞吐与硬件规格，且需人工选定八度与参考短语，无端到端部署验证。

🔗 **开源资源**

- 论文所列链接：<https://tinyurl.com/flexflow-db> → <https://drive.google.com/drive/folders/1HriVw3CiSjV98JuiBZlsOL8vihAOg_n3?usp=drive_link> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 10. [MuSA Voice 用特化分类器支撑歌唱技巧的描述性反馈](/posts/conference-smc-2026-conference-paper-id-zenodo-24023468-0fbb8101f4/)

> 英文题目：*[MUSA VOICE: AN INTELLIGENT PLATFORM FOR AUTOMATED, REFLECTIVE VOCAL TECHNIQUE ANALYSIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023468-0fbb8101f4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.6/10 | 技术严谨 6.3/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24023468) · [官方 PDF](https://zenodo.org/api/records/24023468/files/Paper_133.pdf/content)

👥 **作者与机构**

- HÄÄRÄ, Suvi：机构信息未能从会议 PDF 纯文本可靠映射
- OKTAY, Isabelle：机构信息未能从会议 PDF 纯文本可靠映射
- RAMÍREZ\-MELÉNDEZ, Rafael：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 该任务输入为单声道清唱人声录音，输出为沿时间轴的声乐技巧使用分布与可视化反馈，目标是支撑课后自主练习中的反思。现有主流反馈工具只覆盖音高一类信号级属性，对颤音、直声、腰带音、气声等富有表现力的技巧缺乏自动反馈，无法形成技巧感知的人机互动。研究层面既有声乐技巧分类沿用 10 路统一分类，把依赖不同发声物理机制且可共现的音高调制与音色调制技巧混为互斥标签，共现技巧会被判错，同时将声学特性不同的男声与女声混合建模。教学层面每周一次面对面师徒制使学习者长期独自练习，易固化错误习惯，而实时反馈会挤占演唱注意力，非实时工具又偏计算或研究导向且需要较高技术素养。更关键的是既往工作只在 VocalSet 受控元音音阶录音内评测，未检验向真实演唱的跨数据集泛化，制约了教学可用性。

**核心思路与方法架构：** 与最接近的从零训练或自监督前端基线相比，本文增量是首次把大规模预训练音频模型直接用于声乐技巧分类并按性别与调制类型拆分建模，其余评测划分与分类目标保持可比。以 16 kHz 单声道清唱为例，信号先按 3 秒或部署用 500 ms 窗长以 25% 重叠切分，CLAP 分支编码为 512 维嵌入后经冻结编码器接单隐层多层感知机分类，Whisper base 分支则计算 80 通道对数梅尔谱后对编码器输出做时间平均池化再经线性层分类，前者冻结、后者端到端更新。训练按女声、男声与音高调制技巧、音色调制技巧分别组织子集，剔除产生机制不明确的唇颤音，使互斥假设只在物理机制相近的子空间内成立。推理为离线整曲分析，500 ms 窗以小幅精度代价换取更细的技术演变曲线，平台以钢琴卷帘映射音高、以 BPM 纵轴映射速度展示技巧激活，并用参考录音与演唱录音的相似度分数支撑描述性反思而不做对错判定。

**关键实验与核心代价：** 在 VocalSet 歌手独立划分 3 秒窗 10 分类任务上，Whisper 的 F1 为 0.771，高于既往最强基线 RAT + ALA + cRT 的 0.692，平衡准确率为 0.809，高于该基线的 0.716，准确率为 0.802，高于该基线的 0.701，Top-3 准确率为 0.967，高于该基线的 0.922。CLAP 的准确率为 0.714，高于该基线的 0.701，Top-3 准确率为 0.936，高于该基线的 0.922，但 F1 为 0.685，低于该基线的 0.692。调制类型拆分带来收益，Whisper 混合 PMT 的 F1 为 0.854，混合 TMT 的 F1 为 0.886，女声 10 分类的 F1 达到 0.936，而男声 10 分类的 F1 为 0.705，低于混合建模效果。跨数据集检验显示脆弱性，在 GTSinger 自然演唱摘录上所有 Whisper 模型的 F1 落到 0.092 至 0.353 区间，远低于 VocalSet 内水平，其中 PMT 模型泛化好于 TMT 模型。部署用 500 ms 窗模型在 VocalSet 验证集上准确率保持在 0.656 至 0.821 区间，CLAP 仅适度落后于 Whisper；代价集中在延迟上，13 秒女高音样本 10 次平均的端到端延迟为轻量特征不足 5 秒，而声乐音色与音高调制分析需 92.32 秒至 93.04 秒，其中 Whisper 后端推理约 67.52 秒至 68.65 秒，CLAP 后端推理约 22.98 秒至 23.37 秒。本文无人工主观听测，仅用分类准确率类指标与系统延迟表征性能。

**适用边界与深读导览：** 上述结论成立前提是受控录音、清唱输入与数据集内歌手独立划分，一旦转向自然曲目、混音伴奏或超过 30 秒的长录音，当前 8 GB 内存与 2 vCPU 部署难以保证输出，且跨数据集 F1 大幅回落表明可靠性下降。论文明确指出 GTSinger 采用摘录级而非音素级标注、VocalSet 片段级标签也只覆盖部分技巧实例，因此跨库数字应视为领域差距指示而非精确基准，平台为此采用描述性可视化而非纠错判定。论文给出在线平台与演示视频链接，可对照同一录音下技巧激活曲线与相似度分数的呈现方式，不以听感断言替代指标。欲深究冻结与微调边界、性别与调制拆分依据及延迟构成，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：Whisper在VocalSet歌手独立3秒窗10分类上F1达0.771全面超越既往最强基线0.692且Top-3达0.967。

- 核心优势：首次在GTSinger自然演唱摘录上做跨数据集泛化检验并如实报告F1跌至0.092至0.353的领域差距。

- 核心优势：在真实8GB内存2vCPU部署服务器上实测13秒样本10次平均的前后端延迟与CPU与RAM占用，形成可核对的精度延迟权衡。

- 主要短板：跨库后所有Whisper模型F1大幅回落至0.092至0.353且系统延迟结论仅基于13秒单一声部样本难以推广到其他音域与长录音。

- 主要短板：原文表注写验证集而正文写测试集存在字面口径出入，且未提供置信区间与显著性检验及人工主观验证支撑反思有效性。

🔗 **开源资源**

- 论文所列链接：<https://analyzer.appskynote.com/musa-voice> — 链接可访问（HTTP 200）

- 论文所列链接：<https://youtu.be/DhFouk8CSaE> → <https://www.youtube.com/watch?v=DhFouk8CSaE&feature=youtu.be> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 11. [小而精的巴洛克乐谱文本如何训练音乐理解模型](/posts/conference-smc-2026-conference-paper-id-zenodo-24025569-30f059e5f6/)

> 英文题目：*[BMDATASET: A MUSICOLOGICALLY CURATED LILYPOND DATASET](/posts/conference-smc-2026-conference-paper-id-zenodo-24025569-30f059e5f6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://zenodo.org/records/24025569) · [官方 PDF](https://zenodo.org/api/records/24025569/files/Paper_271.pdf/content)

👥 **作者与机构**

- SPANIO, Matteo：机构信息未能从会议 PDF 纯文本可靠映射
- GULER, Ilay：机构信息未能从会议 PDF 纯文本可靠映射
- RODÁ, Antonio：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 符号音乐理解长期依赖 MIDI 数据集，如 Lakh MIDI 与公共领域 MusicXML 数据集 PDMX，但 MIDI 会丢弃雕版指令、发音记号位置与多乐章层次结构。MusicXML 保留了更丰富的乐谱信息，却仍绑定 XML 工具链。文本雕版系统 LilyPond 以人类可读且可版本控制的文本标记同时编码音乐内容与排版结构，其嵌套块、反斜杠命令与变量宏定义更接近编译型形式语言，但此前既无音乐学 curated 数据集，也无基于该表示的表示学习基线，社区众包的 Mutopia 语料仅有 2 123 个文件与粗粒度风格标签，难以检验代码预训练先验是否真正利用了乐谱结构。

**核心思路与方法架构：** 与直接沿用代码预训练编码器 CodeBERT 的最接近基线相比，实质增量是保留 12 层 RoBERTa 编码器主体，仅扩展词表并做领域掩码语言建模 masked language model (MLM) 适配。解析器先按 header 中的 `\include` 依赖顺序拼接宏定义、乐章与总谱文件为自包含文件，再切分为 512 个 token 的非重叠块并在首尾加 `[CLS]` 与 `[SEP]`，扩展后分词器将 115 个 LilyPond 专用命令保持为原子单元，词表从 50,265 增至 50,380，新增嵌入随机初始化并在预训练中更新，探测时冻结编码器并对全部块做均值池化得到文件级表示。该设计直击分词碎片化与结构失配根因，训练分大规模通用与领域自适应两阶段，均为离线无监督方式且不使用任何标签。

**关键实验与核心代价：** 在域外 Mutopia 语料上的线性探测直接比较了 4 个变体，任务为 30 类作曲家分类共 1 438 个样本与 10 类风格分类共 1 972 个样本，第 6 层 5 折分层交叉验证报告准确率、宏平均精确率与召回率。等规模约 90M token 对比中，BMdataset 变体作曲家准确率 0.829 高于 PDMX 90M 子集的 0.817，风格准确率 0.837 高于 0.823，原文报告为 +1.2pp 与 +1.4pp，两阶段组合的作曲家准确率 0.843 为 4 个变体中最高且两任务召回率最优，而风格准确率仍以单阶段 BMdataset 的 0.837 为最高。本工作不涉及听感评测，无人工主观 MOS 与 UTMOS 等神经代理指标对比。关键代价是全量 PDMX 约 15B token 仅训练 1 轮，而 BMdataset 约 90M token 训练 10 轮，两者轮数与规模混杂，推理时延与 RTF 原文未披露。

**适用边界与深读导览：** 结论成立前提是巴洛克弦乐协奏曲分布，Vivaldi 占 30.5%，小提琴出现在 91.6% 文件中，晚期巴洛克占 76.4%，浪漫派钢琴与 20 世纪记谱实践基本未覆盖，长文本以独立块均值池化处理而不建模全局曲式，更适合乐章级表示而非全曲结构，自动转换的 PDMX-LilyPond 冗余覆盖与风格接近性影响尚未解耦，乐谱纠错与风格补全等实用预期尚未实测。深究分词六类划分与两阶段超参可查下文方法概述与细节详述，层间动态与混淆矩阵可查下文实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：解析拼接后经LilyPond可执行文件编译验证得到391个可编译文件，332个音符计数1比1匹配。

- 核心优势：在独立公开Mutopia域外语料上设置约90M等规模对照，BMdataset两任务分别领先1.2pp与1.4pp。

- 核心优势：首次提出音乐学curated的LilyPond原生数据集，附作曲家体裁乐器调式等结构化可追溯元数据。

- 主要短板：数据分布高度偏斜且curation与风格接近性未解耦，长文本仅独立分块均值池化不建模全局曲式。

- 主要短板：评估仅为冻结线性探测且无显著性检验标准差重叠，风格两阶段0.829低于单阶段0.837呈退化。

- 主要短板：文头与正文zenodo编号字面不一致且摘要对全量比较的表述与正文指示性定性存在口径差异。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/csc-unipd/lilybert> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 12. [面向交互的低延迟音乐生成：统一文本生成、续写与指令编辑的流匹配框架](/posts/conference-smc-2026-conference-paper-id-zenodo-24024008-6927261414/)

> 英文题目：*[TOWARD INSTRUCTION\-GUIDED INTERACTIVE LOW\-LATENCY GENERATION FOR ACOUSTIC MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24024008-6927261414/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 5.4/10 | 清晰度 7.1/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24024008) · [官方 PDF](https://zenodo.org/api/records/24024008/files/Paper_159.pdf/content)

👥 **作者与机构**

- MA, Yinghao：机构信息未能从会议 PDF 纯文本可靠映射
- GAMPER, Hannes：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文处理 10 秒立体声音乐的交互生成，输入为自然语言描述、可选的 10 秒前文音频提示与加、删、分离乐器的文本指令，输出为 44.1 kHz 采样率的 2 通道波形。现有大自回归模型与隐扩散模型面向离线合成优化，逐词元顺序解码或多步去噪带来明显推理延迟，且控制多集中于初始提示，难以在创作循环中继续前文或定点修改声部。基于流匹配的快速文本到音频模型虽降低延迟，但多聚焦通用音频质量，缺少对延续连贯性与乐器级保持的统一交互设计。

**核心思路与方法架构：** 与最接近的 TangoFlux 文本到音频基线相比，本文增量是保留其隐流匹配主干并加入双层音频上下文条件与多任务微调，使同一模型覆盖文本生成、音频延续与指令编辑。沿单条样本看，10 秒立体声对应 2 × 441000 波形张量，经冻结的 Stable Audio Open 变分自编码器压缩为隐变量序列。FLAN-T5 编码器将文本映射为词元嵌入序列与池化嵌入，目标时长经小型网络映射为时长嵌入，前文 10 秒提示经同一冻结变分自编码器编码后投影，一路与池化文本融合为全局向量，另一路经交叉注意力注入提供局部细节。主干为 FluxTransformer，前段多模态扩散变换器模块处理多条件融合，后段扩散变换器模块精炼隐表示，骨干参数量为 515M，变分自编码器保持冻结，推理时从高斯先验出发以常微分方程求解器积分少量步数得到目标隐变量再解码。作者界定的实时指短片段生成足够快以支撑听后修改的交互循环，而非严格因果流式。

**关键实验与核心代价：** 在 500 条 MusicCaps 描述的推理比较中，以 CLAP 2023 提取特征并以 fma-pop 为参考计算的 Fréchet 音频距离 (Fréchet Audio Distance, FAD) ↓ 越低越好，IMF 为 267.9，MusicGen 1.5B 为 284.7，两者接近，而以 MusicCaps 自身为参考时 IMF 为 998.2，高于 MusicGen 1.5B 的 441.5，表现为更差。同一比较中实时率 (Real-Time Factor, RTF) ↓ 越低越好，IMF 为 0.2，低于 MusicGen 的 1.8，作者表述约为 7 倍更快，10 秒片段在 NVIDIA A100 上不足 2 秒生成。延续与编辑侧作者报告 IMF 的 RTF 保持最低，但在感知保真与文本音频对齐上落后于 MusicFlow 等离线强基线，乐器移除全部指标落后，乐器分离的 FAD 与特征距离更优。全部评测使用 FAD、KL 散度 (Kullback-Leibler Divergence, KL) ↓、PANN 特征距离 (FD (PANN)) ↓ 与语言音频对比分数 (Contrastive Language-Audio Pretraining Score, CLAP) ↑ 等客观指标，未设人工主观平均意见分 (Mean Opinion Score, MOS) 听测，也未使用 UTMOS 等神经代理指标，主客观一致性无法判断。关键代价是音色漂移与声源保持不足，移除操作常连带抑制非目标成分。

**适用边界与深读导览：** 结论成立前提是 10 秒短片段、44.1 kHz 立体声、NVIDIA A100 单样本推理与客观分布指标，不覆盖长时结构、节拍对齐、音色细节保持与严格低延迟现场演出。定点移除与细粒度控制仍不可靠，延续的节拍与旋律连贯未被现有指标直接度量。欲深究隐直线插值与速度回归目标可查下方方法概述和架构，欲核对三任务的分布指标与延迟权衡可查实验结果与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在500条MusicCaps描述上以0.2的RTF实现约7倍于MusicGen的单样本推理速度并给出多参考集FAD对照。

- 核心优势：以冻结Stable Audio Open变分自编码器隐空间直线插值与速度回归统一文本生成、延续与编辑三任务条件构造。

- 主要短板：多组件统一模型未提供任何直接消融对照，无法分离双层音频条件与多任务微调各自的因果贡献。

- 主要短板：全部任务仅依赖FAD、KL、FD与CLAP等客观代理指标而无人工MOS听测、无置信区间与显著性检验，主客观关系无法判断。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 13. [朝上听还是往下听：音频语言模型有无频率高度映射](/posts/conference-smc-2026-conference-paper-id-zenodo-24025070-7d197fc878/)

> 英文题目：*[THIS WAY UP: EVALUATING FREQUENCY–ELEVATION MAPPING IN AUDIO–LANGUAGE MODELS](/posts/conference-smc-2026-conference-paper-id-zenodo-24025070-7d197fc878/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.6/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.4/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 3.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24025070) · [官方 PDF](https://zenodo.org/api/records/24025070/files/Paper_218.pdf/content)

👥 **作者与机构**

- LOSTANLEN, Vincent：Nantes Universit´e, Centrale Nantes, CNRS, LS2N, UMR 6004, F\-44000, Nantes, France
- LAGRANGE, Mathieu：Nantes Universit´e, Centrale Nantes, CNRS, LS2N, UMR 6004, F\-44000, Nantes, France

📌 **核心摘要**

**问题与瓶颈：** 心理声学中的频率-高度映射指高音与低音带有上与下的空间隐喻，如上行与下行音阶。音频语言模型以音频编码器与文本编码器将声音与文字映射到同一嵌入空间，并以跨模态检索实现零样本分类，近期被讨论是否真正理解听觉概念。以往对对比语言音频预训练的探查或用字面意义的事件描述，或用比喻意义的音色词，缺少对同一高度概念两种用法的对照。根本困难在于文本嵌入可能只保留词形的部分含义，字面高度是否在音频侧对应频率高低，需要可控声学证据才能判定。

**核心思路与方法架构：** 与最接近的直接提示检索基线相比，本文的增量是固定预训练权重，仅增加一条由下方提示嵌入指向 上方提示嵌入的仿射轴，并以投影值同时做音高排序与上下二分类，保留零样本、无微调的约束。沿孤立乐音样本看，音频波形先经音频编码器得到音频嵌入，两句高度提示经文本编码器得到上方嵌入与下方嵌入，三者按点积投影公式计算投影值 z，z 随基频升高而增大即视为出现映射。MS-CLAP 沿用 14 层卷积的预训练音频神经网络与 110M 参数的双向 Transformer，LAION-CLAP 沿用分层词元语义音频 Transformer 与 RoBERTa，两者权重均冻结，样本均短于 10 s 而不用特征融合。该设计直接针对编码器间是否对齐，若音频侧可分而提示轴不正交，则判定为对齐失效而非听觉特征缺失。

**关键实验与核心代价：** 在 2913 个孤立乐音、14 种乐器的 TinySOL 上，以 MIDI 音高为真值、Spearman’s ρ 越高越好，MS-CLAP 的最优线性 topline 为 0.998，LAION-CLAP 为 0.995，均高于同一图内所有提示对的数值，说明音频编码器自身均能按音高排列。同一集合上，主提示对 This sound source is located above (below) my ears 在 MS-CLAP 得 0.124，低于比喻提示 This sound has a high (low) pitch 的 0.882，而在 LAION-CLAP 得 0.673，低于比喻提示 This is a high-frequency (low-frequency) sound 的 0.912，呈现相反分离。左右对照在两模型均为负值，前后对照在 LAION-CLAP 得 0.682 而在 MS-CLAP 得 0.579。环境声子集按图 1 为 8 类、每类 40 个，共 320 个，每超类 160 个，正文另有 N = 160、每类 80 个的写法，原文如此报告，存在字面算术出入，原文未解释，同一主提示对的符号分类在 MS-CLAP 得 70.6%，1.3 节另作 72% 报告，原文如此，高于 50% 的抛硬币基线，在 LAION-CLAP 得 50%，与基线持平且全部投影为正。关键代价是提示极敏感与对齐失配，LAION-CLAP 音频特征经支持向量机检查原文称完全线性可分，却与提示轴夹角大，本文未做人工主观听测，仅用排序与准确率度量。

**适用边界与深读导览：** 结论仅在两个已发布权重实例、特定英文提示措辞、孤立 ordinario 乐音与 8 类环境声条件下成立，不覆盖多声源、混响、长时音乐与实时部署，也未验证微调后能否兼顾两种意义。环境声按图注口径为共 320 个、每超类 160 个，正文 160 的说法存在出入，已注明。未设可对照试听的音频演示页，深读可查下方方法概述和架构中的投影公式与提示变体清单，以及实验结果中两张对照表对字面与比喻分离的完整数值。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：固定双编码器权重，仅以文本上下嵌入差向量构建仿射投影轴，公式明确且全程零样本无微调。

- 核心优势：以2913孤立乐音最优线性上限0.998/0.995锚定音频侧能力，同一主提示呈现MS-CLAP 0.124与LAION-CLAP 0.673的相反分离。

- 核心优势：设置my head/me/listener变体及左右前后对照与法语提示，系统检验措辞敏感性与多义保留情况。

- 主要短板：环境声总量图注320个每超类160个与正文N=160每类80个矛盾，准确率72%与70.6%并存未解释。

- 主要短板：支持向量机称完全线性可分却无核函数与数据划分数字，最近邻近乎完全正确无总体数字且无不确定性报告。

🔗 **开源资源**

- 论文所列链接：<https://github.com/microsoft/CLAP> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/LAION-AI/CLAP> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 14. [用可解释音色画像补充分布距离评估乐器合成器](/posts/conference-smc-2026-conference-paper-id-zenodo-24021991-a9de2d8538/)

> 英文题目：*[PREDICTING TIMBRE TRAITS FOR INTERPRETABLE ASSESSMENT OF MUSICAL SOUND SYNTHESIZERS](/posts/conference-smc-2026-conference-paper-id-zenodo-24021991-a9de2d8538/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.6/10 | 技术严谨 6.2/10 | 实验充分 6.4/10 | 清晰度 5.6/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24021991) · [官方 PDF](https://zenodo.org/api/records/24021991/files/Paper_74.pdf/content)

👥 **作者与机构**

- HASLE CAUCHY, Theo：机构信息未能从会议 PDF 纯文本可靠映射
- TAILLEUR, Modan：机构信息未能从会议 PDF 纯文本可靠映射
- REYMORE, Lindsey：机构信息未能从会议 PDF 纯文本可靠映射
- ROCHE, Fanny：机构信息未能从会议 PDF 纯文本可靠映射
- LAGRANGE, Mathieu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 神经音频合成器的常规评价依赖 Fréchet 音频距离（Fréchet Audio Distance, FAD, 越低越好 ↓），它比较真实与合成音频嵌入分布的统计距离，只能给出整体排序，无法说明哪种听感属性导致差距。音色是乐器感知的核心维度，但难以形式化，既有多维尺度映射不解释维度含义，信号描述子与语义标签之间关系复杂，现有音乐合成评估缺少可操作的、可解释的音色维度指标。

**核心思路与方法架构：** 与直接计算音频文本相似度的零样本基线相比，本文实质增量是冻结大规模预训练音频嵌入，仅训练浅层多层感知机对嵌入特征做重加权，再映射到 20 维音色特质廓形。单条样本的变换为一段 RWC 孤立音符音频进入冻结的对比语言音频预训练（Contrastive Language-Audio Pretraining, CLAP）编码器得到嵌入向量，再经无隐藏层线性映射加 Sigmoid 输出 20 个归一化到 [0, 1] 区间的特质值，训练时以乐器级平均人类评分为真值计算均方误差并只更新感知机权重。该过程覆盖 31 种乐器约 11 小时 ordinario 典型演奏样本，采用留一乐器交叉验证，原文未提及流式、因果或实时约束。

**关键实验与核心代价：** 在 RWC 31 种乐器共 620 个乐器特质均值点上，皮尔逊相关系数（Pearson correlation, 越高越好 ↑）显示 TTP-RANE 加 CLAP 为 0.663，高于 CLAP-Music 的 0.631、VGGish 的 0.581、MERT 的 0.578 和无训练 T2ASim 加 CLAP 的 0.101，仍低于人类评分者间一致性 0.698，全部 p 值小于 0.001。在以 RWC 为参考的 TokenSynth 评估中，FAD 显示音频条件 0.53 低于文本音频混合条件 0.54，混合条件低于文本条件 0.57；平均绝对误差（Mean Absolute Error, MAE, 越低越好 ↓）显示音频条件 0.172 ± 0.123 低于混合条件 0.173 ± 0.124，混合条件低于文本条件 0.180 ± 0.128，两者排序一致，而 RWC 自身 MAE 仅为 0.058 ± 0.056。合成器缺陷分析未使用人工主观平均意见分或神经代理指标，仅用特质预测加频谱图与伴随页面试听举例说明。关键消融显示无隐藏层泛化最好，含 256 维隐藏层或 256 维加 128 维隐藏层的结构在训练集过拟合，交叉验证下降，最显著代价是木块 MAE 达 0.24 且代表性不足，原文未披露训练推理或部署成本。

**适用边界与深读导览：** 结论成立前提是典型西方管弦乐器、典型演奏法与基于想象典型音色的平均人类评分，未覆盖扩展技巧、非典型音区力度与非西方乐器，也未验证多合成器与正式听测一致性，伴随页面音频示例可对照试听木块持续音与大提琴拨奏偏差现象。需深究嵌入选择、留一乐器验证流程与逐样本谱图诊断细节，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TTP-RANE加CLAP在620个乐器特质均值点上Pearson达0.663，远超无监督T2ASim的0.101并接近人类一致性0.698且p均小于0.001。

- 核心优势：三种合成条件的MAE排序与FAD排序一致，并以木块与大提琴雷达图加频谱图实现单样本单维度的可解释诊断。

- 主要短板：同一乐器所有音符共享乐器级平均真值忽略音区力度与演奏法差异，木块样本最少且MAE高达0.24提示代表性不足。

- 主要短板：三种合成条件间MAE无显著统计差异且仅验证单一TokenSynth合成器，未做多合成器比较与正式人工听测验证。

- 主要短板：声明代码已提供却无仓库地址版本许可证与可验证HTTPS链接，模型权重未提及是否发布且复现细节缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 15. [只找等间隔精确重复：数学形态学的复节拍结构分析](/posts/conference-smc-2026-conference-paper-id-zenodo-24023277-a6c3e5422f/)

> 英文题目：*[MUSICAL PATTERN DISCOVERY AT REGULAR TIME INTERVALS THROUGH MATHEMATICAL MORPHOLOGY: AN APPLICATION TO POLYMETRIC STRUCTURE ANALYSIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023277-a6c3e5422f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.4/10 | 技术严谨 6.8/10 | 实验充分 5.4/10 | 清晰度 7.1/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24023277) · [官方 PDF](https://zenodo.org/api/records/24023277/files/Paper_127.pdf/content)

👥 **作者与机构**

- DANIEL, Mathys：机构信息未能从会议 PDF 纯文本可靠映射
- LASCABETTES, Paul：机构信息未能从会议 PDF 纯文本可靠映射
- ANDREATTA, Moreno：机构信息未能从会议 PDF 纯文本可靠映射
- BLOCH, Isabelle：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音乐模式发现需从符号表示中找出重复材料以揭示作曲意图与结构，本文输入为由起始时刻 (onset) 与音高构成的二维点集 X，输出为以固定时间间隔严格重复的子模式三元组。传统 SIA 与 SIATEC 等几何路线穷举全部平移等价模式，常返回大量音乐上无关的结果，且计算开销大，人工核查困难。在复节拍段落中多层拍号叠加，人耳难以分辨各声部周期，穷举输出与高开销使节拍归因与大规模研究受阻。

**核心思路与方法架构：** 与穷举思路不同，本文将结构元限定为时间轴上等距的四点集，只找以周期 L 严格重复的模式，直击无关模式过多与搜索空间过大的根因。对每个时间间隔 L 取结构元 O_L 为 {(0, 0), (L, 0), (2L, 0), (3L, 0)}，固定对应 4 次重复，用形态学腐蚀提取该模式在 X 中的全部出现位置，L 直接对应拍号分子含义。腐蚀结果可能横跨全曲并混入多个子模式，方法按长度 L 开窗切分为子候选，再用平移包含检验合并连续且无间断的重复并统计确切重复次数，最后以紧凑度保留非重叠代表，偏好高频且内部一致的紧凑描述。该流程针对时长 44 分钟的 10 首 Polygondwanaland 专辑约 100 条音轨的符号处理离线运行，无神经网络训练与参数更新，代码已开源。

**关键实验与核心代价：** 在 Lmax 为 20 的专辑结构分析中，本文方法相比同机同数据的 SIA 实现提取模式更少且执行时间增长更平缓，8 条音轨计时曲线的回归拟合优度分别为 0.876 与 0.898，前者低于后者。以同时模式长度分布占比 Proportion (%) 为指标，Deserted Dunes Welcomes Weary Feet 中单一长度 7 条件为 54.4% (114.0 s)，高于三重组合 (2, 3, 7) 条件的 30.1% (63.1 s)。Searching 有 92% 时段呈现复节拍，且过半时段同时出现 9, 10, 11, 12, 13 共 5 层，Innercell 过半为 3 对 5 复节拍，本工作为符号精确匹配的结构描述，未做音频听感评测。代价是需人工剔除仅含孤立音或长持续音的无关音轨，且引子中单次出现的四拍插入因低于 4 次阈值被漏检。

**适用边界与深读导览：** 结论仅在严格等距精确重复与量化后符号匹配下成立，未覆盖带装饰变化的近似重复、未量化音频与含人声的完整复节拍感知，也未在多风格大库验证部署泛化。深读可对照下方方法章节理解腐蚀开窗与紧凑度公式的衔接，对照实验章节核对复节拍分布与计时对比的条件与数值。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以等距四点结构元O_L直接编码周期假设并给出腐蚀与开窗合并的完整链路推导。

- 核心优势：在同机同数据上较SIA平均加速11.8倍且模式量减少252倍并报告拟合优度。

- 核心优势：在三首曲目上量化复节拍组织如Searching 92%复节拍与Innercell 3对5占比50.4%。

- 主要短板：多组件串行链路无直接消融对照行且无真值评估，模式减少不能等同精度更优。

- 主要短板：评测仅限单专辑周期性发现场景且缺声乐转录，需人工剔除无关音轨并漏检低频段落。

- 主要短板：计时仅覆盖有限点数区间且未披露机器配置，作者自述不应视为渐近界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 16. [格式塔三特征如何预测电子舞曲 buildup 的紧张感](/posts/conference-smc-2026-conference-paper-id-zenodo-24023747-6c0d1e4e92/)

> 英文题目：*[A COMPUTATIONAL MODEL FOR PREDICTING PERCEIVED TENSION IN ELECTRONIC DANCE MUSIC BUILDUPS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023747-6c0d1e4e92/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 5.7/10 | 清晰度 6.9/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24023747) · [官方 PDF](https://zenodo.org/api/records/24023747/files/Paper_134.pdf/content)

👥 **作者与机构**

- BILIOUSIS, Stefanos：Department of Architecture, Design and Media Technology, Aalborg University, Copenhagen, Denmark
- DAHL, Sofia：Department of Architecture, Design and Media Technology, Aalborg University, Copenhagen, Denmark

📌 **核心摘要**

**问题与瓶颈：** 电子舞曲 (Electronic Dance Music, EDM) 中的张力指听者感受到的期待释放的需求，其典型载体是由 breakdown 进入 8 小节至 16 小节 build-up 再在 drop 处释放的段落结构。输入为包含部分 breakdown、完整 build-up 与部分 drop 的商用扩展音频片段，输出为随时间变化的感知张力标量曲线。既有张力模型多基于离散音高序列的协和度、粗糙度与调性距离建立，依赖记谱与和弦进行，难以处理 build-up 中连续上滑音高、高通滤波器扫频与军鼓滚奏加速等连续音色与节奏操作，因而在和声静止但频谱与密度剧烈变化的 EDM 段落中失效。

**核心思路与方法架构：** 与 Farbood 参数模型及 TenseMusic 等宽特征回归路线相比，本文的实质增量是以格式塔 (Gestalt) 分组原则为机制解释，仅用音高邻近性、音色相似性与时间邻近性三路违背来构建张力，其余宽泛动力学与调性特征均舍去。沿单条样本追踪，单声道 48000 Hz 波形经帧长 4096 个采样点、跳长 512 个采样点的短时傅里叶变换分帧后并行进入三路：谐波打击源分离加 YIN 基频估计跟踪合成器上滑音的基频，谱质心 (spectral centroid) 跟踪高通扫频带来的亮度上移，起始点检测加逆 onset 间隔 (inverse inter-onset interval, inverse IOI) 跟踪滚奏密度。三路各经稳健百分位归一化后按等权重做缺失值感知的加权平均得到 Tension(t)，无训练过程，属离线整段分析，直接对应三类制作手法对分组原则的系统性破坏。

**关键实验与核心代价：** 在 12 首曲目的在线连续评分中，14 名听众用垂直滑块实时评分，经 0.5 s 网格重采样与 2.0 s 组级延迟校正后，模型张力指数与个人评分序列的 Pearson 相关均值为 0.57，95% 自举置信区间为 [0.51, 0.62]，p < 0.001，高于零相关。本文全部来自人工连续评分，未使用神经代理指标，故不存在代理指标背离问题。分曲目看，TrackID 10 上模型 Pearson r 为 0.93，高于同一表中线性斜坡基线的 0.87，而 TrackID 02 上模型为 0.37，低于斜坡基线的 0.90，TrackID 08 上模型为 0.59，低于斜坡基线的 0.67，说明平均而言稳态上升弧解释力更强。去线性趋势后模型仍保留显著残余预测力，但乱序置换检验不显著，且留一听众噪声上限仍明显更高，核心代价是等权重合成在人声主导与旋律和声主导曲目上出现大幅偏离。

**适用边界与深读导览：** 结论成立前提是具有典型 riser、滤波器扫频与滚奏并行的 break 段落，以及高组内一致性的平均评分作为真值，对以歌词期待、和声进行与编曲对比为主的曲目与弱节奏加速风格覆盖不足，也未验证生理唤醒、运动同步与现场部署效果。代码与分析脚本已在正文给出仓库链接，可对照复现三路特征与合成曲线，深究归一化与加权平均公式可查下方方法概述，基线与分曲目细节可查实验结果与局限章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：14名听众连续评分经Fisher z变换与10000次自举得均值r为0.57且CI为[0.51,0.62]，ICC达0.85至0.95构成可靠真值。

- 核心优势：以格式塔三原则违背对应riser、滤波扫频与滚奏的三路可解释管线，辅以稳健百分位归一化与NaN感知加权合成。

- 核心优势：保留全部12轨含弱拟合负结果并设线性斜坡基线、去趋势、错配置换与留一听众上限，形成诚实可核对的基准框架。

- 主要短板：无三路去除式直接消融，且线性斜坡平均优于模型、错配置换不显著、TrackID 12去趋势后近零，曲目特异解释有限。

- 主要短板：等权重为简化假设且忽略掩蔽与特征相关性，在人声主导TrackID 02与旋律和声TrackID 11上仅r为0.37大幅偏离。

- 主要短板：起始点检测函数算法与阈值及三路NaN滑动平均窗长均未说明，商用音频需自行获取，精确复现受限。

🔗 **开源资源**

- 论文所列链接：<https://github.com/stefbil/tensionmodel> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 17. [多尺度潜在轨迹建模如何实现高质量可延长的音频纹理合成](/posts/conference-smc-2026-conference-paper-id-zenodo-24023913-7a04985c03/)

> 英文题目：*[MULTI\-SCALE LATENT TRAJECTORY MODELLING FOR AUDIO TEXTURE SYNTHESIS](/posts/conference-smc-2026-conference-paper-id-zenodo-24023913-7a04985c03/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)
- **信号**：[环境声](/audio-research-portal/papers/?concept=signal.environmental)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 5.9/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24023913) · [官方 PDF](https://zenodo.org/api/records/24023913/files/Paper_155.pdf/content)

👥 **作者与机构**

- DEES, Aaron：Technological University of Dublin, Dublin, Ireland
- MCKEEVER, Susan：Technological University of Dublin, Dublin, Ireland
- O'LEARY, Seán：Technological University of Dublin, Dublin, Ireland

📌 **核心摘要**

**问题与瓶颈：** 音频纹理合成要求由一段上下文声景生成听感连贯且可延长为任意时长的同类纹理，输入为 44.1 kHz 采样波形，输出为同采样率的延续波形。本文把建模放在预训练神经音频编解码器 Music2Latent 的隐轨迹上，其 4096 倍压缩把 30 秒音频变为 321 帧隐序列，帧率约 10.8 Hz，隐动态上限约 5.4 Hz。现有单尺度直接预测路线把秒级起伏与帧间随机混在一起建模，难以同时保持长期结构与局部细节，而隐扩散路线需多步迭代采样且难以直接操控演变过程。传统统计纹理合成又假设平稳，只复现时均特性而忽略动态纹理的长期演变，导致延续段纹理身份漂移。

**核心思路与方法架构：** 与直接预测完整隐轨迹的单尺度基线相比，本文唯一增量是用核宽 15 的高斯低通把隐轨迹近似拆为慢结构分量与快残差分量，并分别用变分自编码器和条件自回归高斯建模，其余编解码器保持冻结。编码上下文经 Music2Latent 得到隐序列后，低通滤波得到平滑慢轨迹，相减得到快残差，推理时慢模型先由 10 秒上下文生成 5 秒慢延续，快模型再逐帧结合慢帧、前一残差与时间嵌入经循环网络输出对角高斯均值与方差并采样，两者相加后经解码器重建波形。慢变分自编码器以双向门控循环单元编码上下文慢轨迹为高斯隐变量 e，经重参数化采样后结合学习的时间嵌入由循环网络解码慢延续，隐变量 e 构成可插值的连续控制接口，快自回归模型则在慢条件下建模局部随机性，实现结构与变化的解耦。两模型分阶段训练，先训慢模型再训快模型，编解码器全程冻结，任意长生成靠把已生成慢轨迹拼回上下文并滑动窗口递归延长，论文未分析递归误差累积。

**关键实验与核心代价：** 在自建 Freesound 环境纹理集的 10 秒上下文延续 5 秒任务上，以 VGGish 嵌入计算的 Fréchet 音频距离（Fréchet Audio Distance，FAD，越低越好 ↓）显示，联合训练的多尺度模型平均 1.430 低于单尺度模型的 3.572，其中海浪 1.396 对 2.825、雷声 1.5298 对 3.2678、雨声 1.364 对 4.623。分类型训练的多尺度模型进一步降至平均 0.939，与隐扩散基线 LDM 的 0.918 接近可比，其中海浪 0.882 对 0.754、雷声 0.852 对 1.271、雨声 1.080 对 0.728，即海浪与雨声列最低为 LDM，雷声列最低为分类型多尺度，平均列最低仍为 LDM。纹理身份保持以耳蜗包络矩、通道间相关、调制功率与调制相关四类概要统计的上下文距离衡量，多尺度延续在海浪与雷声上接近参考延续的归一化距离 1，雨声偏离较大，而 LDM 在雨声边际矩与跨带相关上偏离更显著，白噪声距离则远大于 1，但以上均为客观统计距离，原文未提供人工主观平均意见分（Mean Opinion Score，MOS，越高越好 ↑）听测。核宽 9 到 25 的分解分析支撑了核宽 15 的选择，联合训练劣于分类型训练则暴露了泛化代价，而慢模型单次前向加快速模型自回归的效率优势仅为定性描述，原文未实测延迟、吞吐或实时因子（Real-Time Factor，RTF，越低越好 ↓）。

**适用边界与深读导览：** 结论仅在 3 类环境纹理、海浪、雨声与雷声的人工精选高质录音及 5 秒短延续客观指标上成立，未覆盖长时递归漂移、含次级声源的野外录音、多样纹理泛化与真实听感验收。慢隐变量 e 的线性插值仅以补充网页试听展示频谱能量与时序的平滑过渡，未能量化可控性，试听时可对照该网页比较基线现象。欲深究加性拆分假设、低频能量比、谱平坦度与去相关滞后如何支撑核宽选择，以及慢快损失与在补实验细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：联合多尺度平均FAD1.430大幅低于单尺度3.572，直接消融验证分解必要性。

- 核心优势：在核宽9到25范围以低频能量比谱平坦度与去相关滞后系统论证核宽15选择。

- 核心优势：海浪与雷声纹理概要统计距离接近参考延续1，分类型平均0.939接近LDM0.918。

- 主要短板：仅凭VGGish-FAD与概要统计代理感知质量而无真人MOS盲测支撑人类听感主张。

- 主要短板：慢快效率优势仅定性描述，未实测RTF延迟吞吐与硬件规格致部署价值无法核验。

- 主要短板：LDM仅联合训练却与分类型多尺度直接比较且未报告置信区间与显著性检验。

🔗 **开源资源**

- 论文所列链接：<https://aaron-dees.github.io/multi-scale-latent-trajectory-model/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/SonyCSLParis/music2latent> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/gudgud96/frechet-audio-distance> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/archinetai/audio-diffusion-pytorch> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 18. [西方节拍跟踪向卡纳蒂克音乐的适配](/posts/conference-smc-2026-conference-paper-id-zenodo-24025314-2ddd6613bd/)

> 英文题目：*[ADAPTING DEEP LEARNING\-BASED METER TRACKING TO CARNATIC MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24025314-2ddd6613bd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 5.6/10 | 技术严谨 6.2/10 | 实验充分 7.1/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24025314) · [官方 PDF](https://zenodo.org/api/records/24025314/files/Paper_247.pdf/content)

👥 **作者与机构**

- PRABHU, Satyajeet：机构信息未能从会议 PDF 纯文本可靠映射
- NUTTALL, Thomas：机构信息未能从会议 PDF 纯文本可靠映射
- VIJAYAN, Vivek：机构信息未能从会议 PDF 纯文本可靠映射
- ROCAMORA, Martín：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 节拍与下拍联合跟踪以音乐音频为输入，输出拍点与小节首拍在时间轴上的位置，是节奏分析与结构分析的基础。卡纳蒂克音乐以塔拉体系组织节奏，阿瓦尔塔那循环对应小节，萨姆对应下拍，常用 8 拍的阿迪、3 拍的鲁帕卡、7 拍的米斯腊查普与 5 拍的坎达查普包含非常见节拍，并伴随即兴、微时值偏差、切分、相位偏移与多节奏交织，且节奏常由人声提示与手势而非连续打击乐维持。西方数据训练的主流模型依赖固定节奏型与连续打击乐线索，在此类结构上出现失配，尤其下拍远弱于拍点，成为跨文化泛化的瓶颈。

**核心思路与方法架构：** 与最接近的西方预训练基线相比，实质增量是保留时间卷积网络 (Temporal Convolutional Network, TCN) 与基于 Transformer 的系统 Beat This! 的主体结构，改用卡纳蒂克数据做微调或从头训练，并以音乐学知识约束划分与后处理。单条曲目经时频表示进入卷积前端提取音色与节奏特征，再由 TCN 的扩张卷积或 Transformer 的注意力建模长时依赖，经拍点与下拍分类头输出激活函数；TCN 路线以动态贝叶斯网络 (Dynamic Bayesian Network, DBN) 联合后处理施加时序一致性，Beat This! 路线以求和头与容移加权二元交叉熵损失直接输出位置而省去后处理。西方预训练共用约 39 小时音频，卡纳蒂克训练采用 Carnatic Music Rhythm 数据集约 16.61 小时 176 首，全部含打击乐，按塔拉分层划分并做二折交叉验证，每折 70 首训练与 18 首验证，固定种子做 3 次运行，以验证损失早停；TCN 约 72.3 k 参数，Beat This! 约 20.3 M 参数，TCN 微调从验证损失最低的西方检查点继续更新，Beat This! 微调从 final0 检查点继续更新，论文未说明冻结层，按未提及冻结推断为全参数更新，全程未说明流式因果，按整曲解码描述理解为离线推理。后处理将每小节拍数设为 [3, 5, 7, 8] 并将 tempo 范围收窄至 55 bpm 至 230 bpm，直接对应 4 种塔拉与实测分布，从搜索空间上缓解非常见节拍失配。

**关键实验与核心代价：** 在 CMR_f 以容差 ± 70 ms 的 F-measure 与连续性指标正确节拍层级总数 (Correct Metrical Level-total, CMLt) 及允许节拍层级总数 (Allowed Metrical Levels-total, AMLt) 评价，数值越高越好，本任务为客观时间点检测，未使用人工主观听测。开箱模型拍点接近基线而下拍明显落后，TCN 基线下拍 F 值为 28.9，Beat This! 基线下拍 F 值为 27.6，均低于小节指针模型辅助混合粒子滤波的 57.4；经领域适配后微调 Beat This! 拍点 F 值为 90.3，高于 82.5，下拍 F 值为 66.8，高于 57.4，从头训练 TCN 拍点 F 值为 84.6，高于 82.5，下拍 F 值为 64.2，高于 57.4，其中正文另有一处将后者写作 63.9，原文如此报告，存在字面出入，原文未解释。连续性上微调 TCN 拍点 AMLt 为 91.9，高于 90.6，从头训练 TCN 下拍 AMLt 为 67.1，高于微调 Beat This! 的 53.7，显示 DBN 后处理带来更全局一致的预测。分塔拉看米斯腊查普最易建模，而阿迪与鲁帕卡因分组变体多而偏难；按塔拉收窄后处理 tempo 范围后 TCN 在对应塔拉上反超，如阿迪与鲁帕卡在低速区间拍点 F 值分别达 86.5 与 93.1。代价是 Beat This! 以约 20.3 M 参数换取局部精度，原文仅定性提及更高计算需求，未提供实测延迟或吞吐。

**适用边界与深读导览：** 结论成立前提是 CMR_f 的 4 种常见塔拉、全部含打击乐的录音、二折交叉验证与固定容差评价，未覆盖 175 种理论塔拉、无打击乐与强 metric 调制等极端曲目，也未验证实时部署。论文未提供音频试听页，长周期分析指向阿迪中值周期 5.4 s 及其 2.9 s 至 7.1 s 大范围可能是下拍偏难的原因之一，留待后续检验。欲深究前端与序列模型分工、DBN 参数设置、塔拉分表与 tempo 分区结果，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：领域适配后BeatThis-FT拍点90.3与下拍66.8均超越BP-AMPF基线82.5与57.4，保留开箱退化行对照扎实。

- 核心优势：按塔拉分层划分并将DBN每小节拍数改为[3,5,7,8]且tempo收窄至55至230bpm覆盖约99%实测分布。

- 核心优势：分塔拉分tempo与周期统计及半拍半周期偏移误差分析完整保留负结果，诊断链条透明。

- 主要短板：总表TCN-FS下拍64.2与正文63.9字面出入未解释，且表6排版错乱需语义重组。

- 主要短板：仅二折交叉验证无显著性检验与置信区间，仅覆盖4种全含打击乐塔拉，未验无打击乐与175种理论塔拉。

- 主要短板：仅定性提及更高计算需求而无延迟吞吐硬件实测，按整曲离线推理理解，轻量实用性未获支撑。

🔗 **开源资源**

- 论文所列链接：<https://github.com/satyajeetprabhu/tcn-carnatic-tracker> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/satyajeetprabhu/beat-this-carnatic> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/CPJKU/beat_this> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 19. [不用搭网络也能玩的无线 MIDI：ESP\-NOW 传输与免代码工具箱](/posts/conference-smc-2026-conference-paper-id-zenodo-24023840-01a42b83d6/)

> 英文题目：*[ESP\-NOW MIDI PROTOCOL AND ENOMIK &#40;ESP\-NOW MIDI KIT&#41;: WIRED AND WIRELESS MIDI DEVICES WITH AN OPTIONAL CODE\-FREE WORKFLOW](/posts/conference-smc-2026-conference-paper-id-zenodo-24023840-01a42b83d6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 7.0/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.2/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24023840) · [官方 PDF](https://zenodo.org/api/records/24023840/files/Paper_138.pdf/content)

👥 **作者与机构**

- GEISSL, Thomas：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 分布式乐器与交互系统需要在多台异构设备之间交换演奏控制，输入是手势、弯曲与加速度等物理量，输出是驱动合成器与执行器的标准乐器数字接口 (Musical Instrument Digital Interface, MIDI) 消息。现有低功耗蓝牙 (Bluetooth Low Energy, BLE)、经由路由器的无线局域网与基于实时传输协议的乐器数字接口传输 (RTP-MIDI) 多依赖外部接入点、配对或会话配置，丢包与时延波动大。每次搭建原型都要重写通信层与调试基础设施，创作过程被网络拓扑与补偿策略主导，尤其不适合不依赖场馆网络的移动即兴合奏。

**核心思路与方法架构：** 与最接近的蓝牙或 Wi-Fi 承载 MIDI 路线相比，实质增量是保留标准 MIDI 语义不变，只把 MIDI 字节流封装进乐鑫直连无线协议 (ESP-NOW) 的厂商专用 802.11 动作帧中做免关联直发，并在边缘还原为标准 MIDI 流。沿一条样本看，客户端弯曲传感器电压经模拟输入读取并映射为控制变更消息，经 ESP-NOW 发往通用串行总线桥接器 (USB MIDI) 的 dongle，再作为普通 USB MIDI 进入数字音频工作站 (Digital Audio Workstation, DAW) 或图形化音频编程环境 (Pure Data, Pd) 映射到滤波器截止频率等参数。定长通道语音消息直接透传字节，可变长系统专有消息 (System Exclusive, SysEx) 按 128 字节分块以适配载荷预算且仅用于配置等非实时用途。库接口紧贴 Arduino MIDI 库，支持音符开关、控制变更与弯音，辅以可配置 SysEx 客户端设置对端介质访问控制地址 (Media Access Control, MAC)，并可同时走 USB MIDI 做混合运行。同一射频层支持点对点、广播、以 dongle 为中心的星形与反应链拓扑，切换只改寻址与应用逻辑。Enomik 套件以 0.96 英寸有机发光二极管显示屏 (OLED) dongle 做监视与地址显示，以 Grove I2C 加数字与模拟输入输出客户端接传感器，以 16 针排线连接器 (IDC16) 扩展板扩展，通过临时 USB 连接由网页乐器数字接口 (WebMIDI) 界面下发引脚到 MIDI 映射，配置后可拔线用移动电源独立运行。

**关键实验与核心代价：** 主基准在 macOS 的 MacBook Air M4 主机加两块 Lolin ESP32-S2 Mini 上，用 Pd 补丁 benchmark_client-echo_rtt.pd v0.10.8 做请求响应循环，ESP-NOW 每种条件采集 1000 个样本，RTP 明确 1000 个样本，USB 与 BLE 样本量原文表注未逐项说明，报告平均值、样本标准差 (\(\sigma\))、中位数、分位数 p95 与 p99、四分位距 (IQR) 与中位数绝对偏差 (MAD) 及最小值到最大值。室内 15 m 内平均往返时延 (round-trip time, RTT) 为 13.41 ms 到 14.90 ms，例如 3 m 无遮挡时 ESP-NOW 平均 14.49 ms，低于同条件 BLE 平均 50.03 ms，也低于经移动路由器的 RTP-MIDI 平均 30.86 ms 与 p99 118.00 ms，而纯 USB 环回平均仅 1.25 ms，表 1 极小值 6.00 ms 反映了含 dongle 与射频的完整桥接下限。室外 20 m 到 75 m 平均升至 16.30 ms 到 18.98 ms，室内样本标准差约 9.31 ms 到 10.28 ms，室外升至约 11.38 ms 到 14.21 ms，分布右偏故中位数与尾部更关键。原文未提供移除式消融，以距离与遮挡分条件揭示代价。本工作无人工主观听测与神经代理指标，只测控制时延。主导代价是距离与遮挡推高中心值、尾部与抖动，且 SysEx 不适合实时演奏，作者明确基线路径不同而不主张普遍最优。

**适用边界与深读导览：** 结论仅在视距与一至两堵内墙、75 m 内、特定开发板与 macOS 主机调度下成立，未覆盖多干扰场馆、非 macOS 主机、更多蓝牙外设重复测试与功耗续航，正式用户研究仍待开展。系统暂不支持复音表情 (MPE) 与乐器数字接口 2.0 通用乐器数字接口包 (Universal MIDI Packet, UMP)，单设备最多 20 个对端，且受专有链路层限制而无标准主机直收方案。深读可查第 3 节协议分块与拓扑、第 4 节图 3 路径与表 1 表 2 分布、第 5 节抖动分解与网关设想，仓库 benchmarks 目录可复核分析文本。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：ESP-NOW每条件1000样本报告均值、标准差、中位数、p95/p99、IQR、MAD与最值共10条件，中心与尾部退化可核对。

- 核心优势：Arduino库经Library Manager以LGPL发布含多拓扑示例，Pd补丁v0.10.8与benchmarks目录已验证可访问。

- 核心优势：保留标准MIDI语义边缘还原为标准流，同一对等射频支持点对点、广播、星形与反应链四种拓扑复用。

- 主要短板：原文未提供移除式模块消融与统计显著性检验，USB与BLE样本量未逐项说明且基线路径不可比。

- 主要短板：结论仅在视距与一至两堵内墙、75m内特定开发板与macOS调度下成立，未覆盖多干扰场馆、非macOS主机与功耗续航。

🔗 **开源资源**

- 论文所列链接：<https://github.com/grantler-instruments/ESP-NOW-MIDI/tree/main/benchmarks> — 链接可访问（HTTP 200）

- 论文所列链接：<https://klanglichtstrom.de> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 20. [进化算法自动匹配吉他放大器： 33 个参数灰盒模型的快速调参路径](/posts/conference-smc-2026-conference-paper-id-zenodo-24024442-7201a1e45f/)

> 英文题目：*[AN EVOLUTIONARY ALGORITHM FOR AUTOMATIC GUITAR AMPLIFIER MODELING](/posts/conference-smc-2026-conference-paper-id-zenodo-24024442-7201a1e45f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声学系统参数估计](/audio-research-portal/papers/?concept=task.acoustic-parameter-estimation) → [声音合成器反演](/audio-research-portal/papers/?concept=task.synthesizer-inversion)
- **研究方法**：[进化优化](/audio-research-portal/papers/?concept=method.evolutionary-optimization)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.9/10 | 技术严谨 6.1/10 | 实验充分 5.4/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24024442) · [官方 PDF](https://zenodo.org/api/records/24024442/files/Paper_186.pdf/content)

👥 **作者与机构**

- QUIÉDEVILLE, Benjamin：Grame, Grame\-CNCM, INSA Lyon, Inria, CITI, UR3720, 69621 Villeurbanne, France
- RISSET, Tanguy：INSA Lyon, INSA Lyon, Inria, CITI, UR3720, 69621 Villeurbanne, France
- MICHON, Romain：INRIA, Inria, INSA Lyon, CITI, UR3720, 69621 Villeurbanne, France
- LETZ, Stéphane：Grame, Grame\-CNCM, INSA Lyon, Inria, CITI, UR3720, 69621 Villeurbanne, France

📌 **核心摘要**

**问题与瓶颈：** 吉他放大器失真依赖真空管在非线性区工作，电子管体积大、功耗高、寿命短且价格贵，数字化替代需求明确。白盒模型需求解完整电路方程，黑盒神经网络如 Neural Amp Modeler 虽能学习输入输出映射，但计算开销大且权重不可解释，训练信号常需约 3 分钟。灰盒路线保留管级先验再自动估计参数，兼顾效率与可调性，但高层音频专用语言结合进化算法的方案尚未被探索。现有手动调参插件难以快速匹配不同硬件的饱和与音色，低频与高频平衡及动态压缩特性尤其难兼顾。

**核心思路与方法架构：** 与最接近的手动灰盒插件基线相比，本文保留 4 级非线性增益与音色滤波拓扑，将全部 33 个参数交由进化策略自动搜索，而不依赖梯度或人工试听。48 kHz 电吉他干声先经输入高通进入串行链路，每级三极管级依次完成栅流波形整形、极性反转、管截止二次整形、低频搁架衰减、低通与高通滤波及级间衰减，再经 tonestack 均衡、共鸣与临场感搁架提升及总音量输出，训练时不含箱体脉冲响应卷积，推理时可另行卷积。栅流阈值与管偏置等阈值参数直接改变非对称削波的线性区宽度与饱和量，直击音色与压缩耦合根因。280 Hz、550 Hz 及共鸣与临场感特征频率按原文固定，仅表 1 范围内增益、阈值与滤波参数被更新，Faust 代码生成 Julia 程序后在 Julia 科学计算生态中离线优化，同一代码可导出为 C、C++、WebAssembly、LLVM IR 或 Rust 用于实时运行。

**关键实验与核心代价：** 在 94 个来自 Tone3000 的 Neural Amp Modeler 无箱体目标上，约 13 秒捕获信号大幅短于 Neural DSP 约 1 分钟与 Neural Amp Modeler 约 3 分钟的常规方案，默认参数初始损失在 500 至 1000 之间，训练后平均最终损失为 96.00，最小 39.74，最大 308.26，数值越低表示频谱与动态越接近目标。平均迭代 125.4 次后收敛，最少 54 次，最多 249 次，单步平均 4.41 s，总耗时平均 550 s，最短 239 s，最长 1202 s，均在 Intel Ultra 7 165H CPU 以 8 线程测得。非正式听感认为全部模型接近目标但仍有可闻差异，高增益失真量接近，低增益在失真量与低高频平衡上偏离更明显，论文未提供人工 MOS（平均意见分，越高越好 ↑）或 UTMOS 等神经代理指标对照，也未提供模块消融。损失权重 15、30 与 10 经长期试错手动设定以突出扫频与稳态噪声谱损失，模型未采用抗混叠与上采样，混叠抑制与计算量的权衡未量化。

**适用边界与深读导览：** 结论在 4 级高增益拓扑与无箱体目标、48 kHz 离线 CPU 优化前提下成立，对仅需 2 级至 3 级的清音与低增益目标、涉及后级饱和与低频精细结构的场景覆盖不足，也未验证实时延迟与部署成本。优化后参数保持界面可读，可手工微调并在 Faust 编译时固化以降低运行开销，兼具实验灵活性。欲深究双波形整形公式与进化自适应细节可查阅下文方法概述和架构，进化收敛分布与失效假设可查阅实验结果与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留管级先验的33参数Faust灰盒拓扑，双波形整形公式与滤波链路完整可核对。

- 核心优势：约13秒分段捕获信号配合频谱与动态复合损失，在94个公开目标上均收敛至平均损失96.00。

- 核心优势：同一Faust代码可导出C、C++、WebAssembly等多后端，优化后参数保持界面可读可手工微调。

- 主要短板：未与Neural Amp Modeler并排定量对比且仅凭非正式听感主张接近目标，缺听测人数置信区间、代理指标与组件消融。

- 主要短板：表2标题称含标准差却未报告且进化自适应式排版缺损，μ、ρ、λ与σ初值等关键超参缺失影响可核对性。

- 主要短板：声称Faust导出可实时运行却未提供RTF、前瞻延迟与硬件规格实测，仅为口头工程主张。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 21. [爵士即兴再和声的十条可组合重写文法](/posts/conference-smc-2026-conference-paper-id-zenodo-24024521-d50139428f/)

> 英文题目：*[REHARMONISATION GRAMMAR RULES IN JAZZ IMPROVISATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24024521-d50139428f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 5.2/10 | 清晰度 7.2/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24024521) · [官方 PDF](https://zenodo.org/api/records/24024521/files/Paper_195.pdf/content)

👥 **作者与机构**

- KONSTANTELAKIS, George：机构信息未能从会议 PDF 纯文本可靠映射
- ANAGNOSTOPOULOU, Christina：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 爵士即兴再和声指演奏和声在连续片段内偏离标准谱面进行直至重新对齐的现象，输入是 lead-sheet 给出的参考和弦序列，输出是演奏中由左手铺底与导音支撑的替代和弦序列，作用是重塑终止驱动、局部张力与和声方向。既有 Steedman 与 Rohrmeier 式语法多刻画标准曲底层句法而非演奏改写，教学口诀停留于技巧罗列，学习式改编则绕过功能逻辑且不给推导路径。根本困难在于改写常伴随扩展、压缩、延长与省略，时值并不等价，且同一片段常容许多种合理的和弦标记，单标签替代难以如实记录。

**核心思路与方法架构：** 与最接近的 Steedman 与 Rohrmeier 语法相比，本文保留功能与层级思想，增量在于把对象改为演奏改写本身并写成可执行的局部重写算子，共 10 条生成规则、19 条含子规则。记号中 X 为根音音级，q 为和弦性质，X + k 表示按半音模 12 移调，三全音根记为 Xsub = X + 6，并列表示和弦拼接，括号表示可选延长，/ 表示备选改写，罗马数字按每次事件的局部主音理解。沿一条具体样本看，Dm7 Bm7b5 E7 可被读作 Dm7 经 R8a 扩展出 G7，再对 E7 作 R2 三全音替代得到 Bb7，并用 R7 为 Bm7 补入 C#m7 F#7 式 ii–V 准备，最终形成 Dm7 G7 C#m7 F#7 Bm7 Bb7 的多步链。10 条规则按渊源分为 Steedman 派生、Rohrmeier 派生、本文扩展与本文新设四组，覆盖性质重释、三全音替代、终止准备、减七插入、对称扩展、省略压缩与半音趋近，宽规则由语境谓词与排序选择约束，整体为离线符号分析与生成，无神经训练。

**关键实验与核心代价：** 源语料为 30 首即兴中的 192 个事件，在同一作者标注协议下规则表在原文指标覆盖率上为 192/192，其中在原文指标多规则主解释占比上多规则为 97/192 即 50.5%，平均每事件 1.71 条不同规则，49/192 即 25.5% 容许第二解释，共 241 条解释路径中 60.2% 为多规则。在外部 30 首 350 个事件中，冻结后的固定词表在同一覆盖率指标上仍为 350/350 即 100.0%，且在同一多规则主解释占比指标上多规则 212/350 即 60.6% 高于单规则 138/350 即 39.4%，91/350 即 26.0% 容许第二解释，共 441 条路径中 66.7% 为多规则，平均每主解释 2.04 条，3 步及以上占 26.9%。同一外部 441 条路径的规则出现占比指标上加属准备 R7 为 185 条即 42.0%，高于三全音替代 R2 的 157 条即 35.6% 与性质重释 R1 的 130 条即 29.5%，而源语料同一口径下 R1 为 70 条即 36.5%，高于 R2 的 51 条即 26.6% 与 R7 的 40 条即 20.8%，显示可迁移但风格侧重不同。方法代价上原型 Reharmonizer 为免训练符号系统，以有界派生搜索加规则语境谓词、硬约束过滤与紧凑性加权排序实现可执行改写与推导迹一致性检验，未做独立生成质量评测与人工主观听测，原文未披露 GPU、显存、延迟或 RTF 等部署开销，全部覆盖数字均为作者标注而无标注者间验证。

**适用边界与深读导览：** 结论仅在功能调性再和声域内成立，不覆盖无单一功能根的复调性织体、非功能调式改写、十二音操作与纯音色选择，语料追求风格多样而非统计代表性，且全部标注为作者标注而无标注者间验证。教学与计算价值在于把结果写成带规则编号与中间进行的推导迹，使跨独奏比较落实到机制而非和弦标签表面差异。欲深究重写式原文与分组依据可看第 3 节与表 1，歧义双路径示例可看图 1 与图 2，覆盖与组合性数字可核对第 5 节表 2 至表 5，原型搜索与排序说明见第 4.2 节，域边界与排除案例见第 6 节，语料入口与标注表见 Zenodo 补充材料 https://doi.org/10.5281/zenodo.21373487。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以统一X→Y重写式与模12根运算形式化10条19含子规则并按与Steedman/Rohrmeier渊源分组，给出可执行语境谓词与推导迹。

- 核心优势：冻结词表在外部30首350事件上仍实现350/350覆盖且60.6%需多规则解释，显示跨语料可迁移与组合性。

- 核心优势：用左手铺底与导音作和声意图证据并设7阶段标注流程与补充worked example，使标记与推导可按步骤复核。

- 主要短板：无与其他重配系统的直接对照基线且无显著性检验与人工听测，原型仅证可实现性而非独立生成质量评测。

- 主要短板：全部覆盖数字均为同一团队作者标注而无标注者间验证，宽规则R1/R4/R10的形式包容性可能抬高覆盖率。

🔗 **开源资源**

- 论文所列链接：<https://doi.org/10.5281/zenodo.21373487> → <https://zenodo.org/records/21373487> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 22. [恐怖游戏中自适应音乐何时出现：以应用为单位的结构化观察](/posts/conference-smc-2026-conference-paper-id-zenodo-24024053-6fad077e8a/)

> 英文题目：*[DYNAMIC GAME AUDIO ANALYSIS IN THE CONTEXT OF HORROR GAMES](/posts/conference-smc-2026-conference-paper-id-zenodo-24024053-6fad077e8a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[数据标注](/audio-research-portal/papers/?concept=method.data-annotation)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.2/10 | 技术严谨 6.7/10 | 实验充分 5.2/10 | 清晰度 5.0/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24024053) · [官方 PDF](https://zenodo.org/api/records/24024053/files/Paper_168.pdf/content)

👥 **作者与机构**

- SCHMAEDECKE, Victor：机构信息未能从会议 PDF 纯文本可靠映射
- COSTA, Genaro：机构信息未能从会议 PDF 纯文本可靠映射
- CARVILHE, Claudio：机构信息未能从会议 PDF 纯文本可靠映射
- Silla Jr\., Carlos：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 恐怖游戏中的自适应音乐 Adaptive Music (AM) 要求音乐随玩法叙事信号实时变化，输入包括玩家位置、叙事进度、对手行为与环境切换，输出为连续变化的音乐声信号。既有理论区分响应玩家输入的交互音频、响应内部状态的自适应音频与游玩中合成的程序化生成音频，本文聚焦其中随内部状态调整的 AM。既有研究多为对 Journey 与 Songs for a Hero 的单游戏案例深描，缺乏跨作品可比的结构化采集。由此，恐怖题材中哪些标准化情境集中使用 AM，以及水平重排序 Horizontal Re-sequencing (HS)、垂直分层 Vertical Layering (VL) 与实时混音 Run-Time Mixing (RTM) 三种作曲实现技术是否存在情境倾向，尚缺乏大样本证据。

**核心思路与方法架构：** 与单游戏案例深描相比，本文增量在于提出一套面向多游戏大样本的中立结构化分析模型，并用 10 款恐怖游戏验证，保留人工完整试玩后的聆听判定。模型区分中立与评价性、必要与辅助字段，以多选标签与利克特量表 Likert scale 为主体，避免开放文本，并用玩法叙事元素与情境字段归纳触发状态。以一次环境切换应用为例，同一段游戏录像先被标记触发状态与玩法叙事元素组合，再判定所用技术为 HS、VL 或 RTM，继而对动态变化 Dynamics、贴合度 Cohesion 与重复度 Repetitiveness 按 1 分到 5 分记录，并标注是否连续与是否源于游戏世界内声源。采集剔除小于 10 秒音乐、小型强调音、程序化生成音频与明确预渲染段落，仅保留首次实例并以重复度记录复现，录像剪辑至最长 4 分钟并取过渡前约 5 秒为时间戳，二次检查剔除无自适应成分与重复录制。

**关键实验与核心代价：** 在 10 款恐怖游戏共 221 个独立应用构成的采集数据集上，以情境频次 Count 为指标，6 种主要情境共占全部应用的 76%，呈现高度集中。其中环境间过渡 Transition between Environments 为 49 次，高于次高位的叙事情景 Narrative Scene 的 29 次，亦高于叙事铺垫 Narrative Build-up 的 28 次、声源装置 Diegetic Device 的 28 次、追逐 Chase 的 24 次与战斗事件 Combat Event 的 10 次。在同一数据集上以技术使用占比为指标，HS 占 52%，高于 VL 的 24%，RTM 则因连续空间声大量用于声源装置而居中；仅 27 个应用使用一种以上技术，其中仅 2 个同时使用三种技术，HS 与 VL 混用仅 7 例。作者单人 Likert 评分显示动态变化集中于 3 分附近，世界内声源案例平均动态低 0.27，贴合度中位数与众数达最大值而重复度偏低，不同技术未显著改变上述取值，且无独立听众对照与一致性检验。

**适用边界与深读导览：** 结论仅在所选恐怖类型、2013 年后发行、可在 PlayStation 4 运行且时长小于 20 小时的 10 款游戏范围内成立，属探索性描述而非可推广因果，且受单人主观判定与高数量游戏主导影响。未覆盖其他类型游戏、辅助玩法循环、多人可选内容与程序化生成音频，也未验证部署成本与实时性能，未来工作为在更多类型中评估并修订模型。深究标签定义、Likert 刻度锚点、采集剔除标准与情境技术交叉细节，可查阅下方方法概述和架构、实验结果与细节详述对应说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出中立多选加Likert结构化分析模型，字段定义与采集剔除标准完整，可支撑跨游戏汇总比较。

- 核心优势：在10款恐怖游戏221个独立应用上给出情境频次与技术拆分，6种主要情境占76%呈现高度集中。

- 主要短板：追逐计数24但HS/VL/RTM均为0等多处表文算术出入，摘要29与正文27多技术联用矛盾未解释。

- 主要短板：作者单人Likert判定无听众数置信区间与独立盲测对照，无显著性检验与一致性检验，主客观一致性无法判断。

- 主要短板：技术判定仅靠聆听音色动态无引擎实现真值，高数量游戏主导分布未加权，结论仅为探索性描述。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 23. [看不见琴键时如何只靠手机相机弹对右手单音](/posts/conference-smc-2026-conference-paper-id-zenodo-24024262-254b6c9eed/)

> 英文题目：*[INVISIBLEPIANO: ENABLING GESTURE\-BASED RIGHT\-HAND MONOPHONIC PIANO PERFORMANCE USING A SMARTPHONE CAMERA VIA STATISTICAL MACHINE TRANSLATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24024262-254b6c9eed/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视觉音乐转录](/audio-research-portal/papers/?concept=task.visual-music-transcription)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.4/10 | 技术严谨 5.6/10 | 实验充分 6.0/10 | 清晰度 5.4/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24024262) · [官方 PDF](https://zenodo.org/api/records/24024262/files/Paper_178.pdf/content)

👥 **作者与机构**

- MITA, Chihiro：机构信息未能从会议 PDF 纯文本可靠映射
- WATANABE, Kento：机构信息未能从会议 PDF 纯文本可靠映射
- NAKATSUKA, Takayuki：机构信息未能从会议 PDF 纯文本可靠映射
- NAKANO, Tomoyasu：机构信息未能从会议 PDF 纯文本可靠映射
- GOTO, Masataka：机构信息未能从会议 PDF 纯文本可靠映射
- ITOH, Takayuki：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** InvisiblePiano 处理的对象是从智能手机摄像头视频中捕获的右手手势，输出是右手单音钢琴演奏的音高序列与合成音频，限定为白键单音且相邻转移在一个八度以内。现有虚拟键盘路线把空间绝对位置直接映射为音高，演奏者须注视虚拟键或叠加显示才能对准位置，因而依赖视觉呈现且便携性受限。基于监督学习的空中钢琴把多样手形直接映射为固定音高，需要大量标注来覆盖手尺寸与运动差异，且可解释性弱，报道范围仅限 10 个音符。依赖实体 MIDI 键盘的错触纠正则须专用硬件，无法解决无琴、无视觉引导下的可及演奏问题。

**核心思路与方法架构：** 与最接近的按 x 坐标绝对位置判定音高的基线相比，实质增量是直接采用现成 MediaPipe Hands 手部跟踪模块，把音高判定改为统计机器翻译（Statistical Machine Translation，SMT）框架下的相对位移加指法翻译加音乐先验。沿单次按键事件 n 追踪，系统以前视指尖侧拍摄的手部图像为输入，用静息时相对 y 坐标阈值判定按下与释放，按下时记录起始 x 坐标 \(x_n^{start}\)、上一次释放 x 坐标 \(x_{n-1}^{stop}\) 与指号 \(f_n\)，进而计算水平位移 \(\Delta g_n = x_n^{start} - x_{n-1}^{stop}\) 与指法二元组 \(F_n = (f_n, f_{n-1})\)，位移以虚拟白键宽度 \(W\) 归一化并限幅至 \([-7W, 7W]\)。翻译模型（Translation Model，TM）假设位移与指法在给定音程 \(\Delta p_n\) 下条件独立，分解为高斯动作模型 \(P(\Delta g_n \mid \Delta p_n)\) 与频率计数指法模型 \(P(F_n \mid \Delta p_n)\)，音高语言模型（Pitch Language Model，PLM）以 N-gram 先验抑制不合乐理的序列，二者以权重 \(\alpha = 2/3\) 与 \(\beta = 1/3\) 加权并经波束搜索逐拍实时输出，经 FluidSynth 合成发声。仅统计表的均值方差与 N-gram 计数从训练数据估计，初始音高 \(p_0\) 假设已知，解码无需等待完整序列，直接针对相对运动建模而不再依赖绝对位置与视觉键盘。

**关键实验与核心代价：** 离线仿真在 13 首测试曲与 4 套专家指法下评测序列匹配率，已知旋律的完全包含集平均音高准确率为 98.43%，部分包含集平均为 32.63%，未见古典集平均仅为 18.07%，表明结论仅在音乐上下文已知时成立。关键消融显示仅用动作模型而无指法模型时多组准确率大幅走低，例如某完全包含曲在指法 a 下从 100.00% 降至 18.75%，证实经指法中间表示的必要性，把 PLM 从 10-gram 降至 2-gram 时相对音程匹配率最高提升 45.95 个百分点，说明高阶稀疏 N-gram 限制了新颖序列的泛化。用户研究以 C 大调《Happy Birthday to You》11 个音符为任务，18 名参与者在不可视键盘条件下基线平均匹配率为 61.83% 且中位数为 64%，InvisiblePiano 平均为 87.88% 且中位数为 100%，高于基线，同一批演奏仅按 x 位置重判的基线逻辑降至 49.61% 且中位数为 55%，Wilcoxon 符号秩检验报告 \(p \lt  0.01\)，18 人中 15 人评价新系统更易演奏。主导代价是计算纠正带来的轻微输出延迟与把未按下手指误判为按下等手势识别错误，原文未提供可核对的延迟毫秒数与人工主观听测，仅用音高匹配率评价，未使用平均意见分（Mean Opinion Score，MOS，越高越好 ↑）听测。

**适用边界与深读导览：** 结论成立前提是右手单音、白键、无临时升降号、转移在一个八度内且 \(p_0\) 已知，训练集中于 392 首 C 大调儿歌，测试噪声为按位移分段的均匀随机扰动而非真实跟踪噪声，未见古典与部分包含集的低准确率揭示了跨体裁泛化失效。用户证据限于 20 余岁女性 18 人、固定先基线后系统的顺序、桌面纸键盘触觉锚点与单一短曲，基线无补偿机制且较弱，尚不能推广至双手、复调、黑键、力度音色控制或真实舞台部署。论文未提及音频试听演示页与代码权重获取方式。欲深究高斯动作分布的动态方差设定、指法条件分布构造与波束搜索 15% 修正的作用，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：完全包含集平均98.43%且直接消融显示去指法后多组从100.00%跌至个位数，证实指法中间表示必要性。

- 核心优势：同批演奏基线逻辑重判仅49.61%而新系统达87.88%中位数100%且Wilcoxon检验p<0.01，增益来自模型补偿。

- 主要短板：宣称低延迟实时却未提供延迟毫秒数与RTF及硬件规格，属无实测的实时声明。

- 主要短板：部分包含平均32.63%而未见古典平均仅18.07%，且离线噪声为合成均匀扰动而非真实跟踪误差，泛化存疑。

- 主要短板：W在20mm与2.0mm之间字面矛盾且式5对数加权文字与概率加权公式不一致，原文均未解释。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 24. [生效时刻调度如何支撑分布式视线音乐表演](/posts/conference-smc-2026-conference-paper-id-zenodo-24025681-1fcfcac4c0/)

> 英文题目：*[EFFECT\-TIME CUE SCHEDULING FOR DISTRIBUTED GAZE\-BASED MUSICAL PERFORMANCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24025681-1fcfcac4c0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.0/10 | 技术严谨 6.6/10 | 实验充分 5.1/10 | 清晰度 7.0/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 4.3/10 | 工程/实践 6.2/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24025681) · [官方 PDF](https://zenodo.org/api/records/24025681/files/Paper_273.pdf/content)

👥 **作者与机构**

- JUNG, Doohyun：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 分布式视线协同演奏要求异地表演者通过视线响应共享视觉目标并各自发声，输入为网络摄像头估计的注视点与指挥端实时选定的网格目标，输出为本地合成的 MIDI 钢琴音高与全场共享的形式时间参考。已有遥距音乐研究多把延迟视为需消除的同步障碍，视线乐器研究多聚焦本地可演奏性与无障碍控制，两者叠加后校准漂移、头部位姿、视觉语境与操作熟练度会削弱注视采集，而网络延迟抖动与会话状态不一致会进一步破坏协同。若视觉提示按消息到达即激活，延迟将直接扰动合奏基准，若把提示调度、视线发声与重连状态混为单一音符时序指标，则无法定位真正的脆弱环节。

**核心思路与方法架构：** 核心洞察是把视觉时间基准与视线发声解耦，用服务器下发的未来效应时刻统一激活而非到达即执行，使到达抖动不再扰动合奏参考。指挥端实时挑选稀疏网格目标并经云端服务器为每个目标打包前提示起点、效应时刻与失效时刻，表演端以 1500 ms 准备窗显示前提示，在效应时刻激活主提示并上报提示生命周期事件，提示在效应时刻后 5000 ms 失效，全程依赖服务器统一下发而非独立同步的本地时钟。表演界面经 4 × 4 校准后在 5 × 10 音高平面上工作，水平移动切换相邻音阶步进而垂直移动切换大跨度寄存器，注视选择满足本地选择与本地时序条件即完成本地 MIDI 合成，提示激活本身不发声而音符可在效应时刻前后出现。该链条不涉及模型训练，云路由与服务器计时将到达抖动隔离在视觉基准之外，而发声与缺失重复上报则留在各自层内分别观测。

**关键实验与核心代价：** 在同一云路由架构下的 3 次指挥与表演者二重奏实地部署中，以韩国与韩国同地熟练参考会话为最强可比基线，对比印度与南非首次远程会话，提示计数分别为 39、45 和 60 且日志口径一致而熟练度与地域混杂。在提示生命周期误差 p95 指标上，基线为 9.5 ms，印度为 10.4 ms，南非稳态值为 11.1 ms，均高于基线但仍维持在 10 ms 附近，而往返时延中位数 RTT p50 从基线的 164 ms 增至印度的 253 ms 与南非的 357 ms。南非 p95 为剔除初始热身阶段 1 个 2532 ms 离群值后的稳态值且不改变覆盖与缺失重复计数，误差定义为参与端上报时刻减去服务器下发效应时刻且不度量可听 MIDI 起始。视线命中率从基线的 59% 降至印度的 38% 与南非的 28%，印度在 45 个提示中出现 8 次缺失上报与 8 次断连，南非在 60 个提示全覆盖下出现 53 次重复上报对应总计 113 条触发记录，基线为 39 个提示零缺失零重复与 2 次断连，主导收益是调度层稳定而代价是会话状态与视线采集脆弱，且本文未安排正式听感评估使音乐充分性未验证。

**适用边界与深读导览：** 结论成立前提是提示消息在效应时刻前到达、采用服务器统一下发的稀疏指挥跟随范式与单二重奏配置，熟练度与地域混杂使视线差异仅为描述性观察而不支持地理因果推断。未覆盖密集即兴、多表演者、固定长度重复试验、重连安全的单次触发保障与 MIDI 起始精度，断连与重复上报的因果机制亦未分离。深究效应时刻调度与生命周期定义可查阅下方方法概述和架构，定量对照与缺失重复失效模式可查阅实验结果表格，局限与复现条件可查阅局限与问题及细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：服务器统一下发未来效应时刻统一激活而非到达即执行，将到达抖动隔离在视觉基准之外的设计自洽可核对。

- 核心优势：同架构三会话完整对照并保留8次缺失与53次重复等负结果，南非2532ms离群值剔除透明且不改变计数。

- 主要短板：仅3个单二重奏会话且熟练度与地域完全混杂，提示数39/45/60不等长而不支持地理因果推断。

- 主要短板：提示误差不度量可听MIDI起始且无正式听感评估，视线窗口边界不可重建使59%/38%/28%仅为描述性指标。

- 主要短板：云服务器位置拓扑与视线选择阈值等关键复现条件未披露，重连与阈值对缺失重复的贡献无法分离。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 25. [视谱演奏机器：和声与旋律可视化如何把人机跟随变成共创纠缠](/posts/conference-smc-2026-conference-paper-id-zenodo-24021932-fcb4d0b868/)

> 英文题目：*[STRATEGIES FOR MUSICAL ENTANGLEMENT SHAPING CO\-CREATIVE INTERPLAY THROUGH HARMONIC AND MELODIC VISUALIZATION OF INTENT IN SOMAX2](/posts/conference-smc-2026-conference-paper-id-zenodo-24021932-fcb4d0b868/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.4/10 | 技术严谨 6.6/10 | 实验充分 4.9/10 | 清晰度 7.1/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24021932) · [官方 PDF](https://zenodo.org/api/records/24021932/files/Paper_68.pdf/content)

👥 **作者与机构**

- FIORINI, Marco：机构信息未能从会议 PDF 纯文本可靠映射
- OKAZAKI, Miles：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 人机即兴常呈非对称跟随，机器监听人类音频并做出反应，人类只能在听到机器音频输出后才能理解其选择，由此产生反应滞后，只能被动追赶。基于语料的 Somax2 虽具高反应性与多智能体导航能力，其内部状态与选择不透明，导航兼具随机性而非简单模仿，但仍属反应式框架，难以支撑同步对位与共享行动。现有通用制作软件预设工作流与风格假设，难以围绕特定演奏者语言组织智能体与演奏者 interplay 逻辑，专业即兴者的乐谱素养也未被纳入反馈回路。

**核心思路与方法架构：** 与 Somax2 标准运行模式相比，本文保留核心生成引擎不变，增量在于并行外化其内部符号状态的可视解释层，提出 sight-reading the machine。和弦模块拦截智能体切片选择与实时转调量，用 \(C_{disp} = (C_{orig} + T) \pmod{12}\) 更新根音并保留原和弦性质，例如 C m7 经三全音转调显示为 F# m7，以爵士 lead sheet 时间线呈现移调和弦符号、事件类型与时间索引三路描述流，每路可独立门控以过滤语料。和声语料取自 Monk 的 Introspection 并以索引、类型、和弦符号三层标注，涵盖 mi、ma、dom、aug、line、amen、crunch、end、final 共 9 种质性类型。旋律模块将 Somax2 输出的 MIDI 事件先送入下方预览谱，经 4000 ms 固定延迟线后再移至上方发声谱，用垂直播放头标示此刻，采用无符干空间记谱以水平间距表达时值而不做网格量化，侧边提供和声快照与乐器切换。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，两场职业现场分别检验和声导航与旋律预判。Boston 场以 Introspection 为语料展开过滤器状态推进与吉他即兴，Paris 双人场由 Fiorini 操控生成引擎而 Okazaki 仅凭五线谱预读进行齐奏与对位回应。主导收益来自可视前视带来的可策划性，演奏者可提前接受、沉默拒绝或以对比线条重构机器命题，从被动跟随转为主动策展。最显著代价是 4 秒固定延迟牺牲即时性，和弦流过快时无法逐个解析而只能保持骨架关联，且演出中须保持缓冲恒定以稳定内在脉冲与预判注视。

**适用边界与深读导览：** 结论成立依赖爵士和声与五线谱识读带来的具身反应、固定 4 秒前视与双人分工等前提，未覆盖非识谱演奏者、可变缓冲、网络抖动与部署延迟测量，也未验证长期排练之外的泛化。Boston 现场未录调音台信号而以家庭工作室复现视频佐证，可对照两段 YouTube 现场视频观察预览谱与和弦标签现象。欲深究转调公式与标注体系可查下文方法中标签模块部分，缓冲四步与空间记谱可查五线谱模块部分，交互三模式与策展讨论可查演出分析与讨论部分。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：保留Somax2核心引擎并行外化符号状态，转调公式C_disp计算与三流门控过滤设计完整自洽。

- 核心优势：两场职业公开演出分别检验和声导航与旋律预判，给出5:45-9:15与1:04-1:34等时间戳行为对照及高速退化负结果。

- 主要短板：无定量基准与受控对照，Paris可变缓冲对照无具体数值，Boston未录音以复现替代且依赖作者自评。

- 主要短板：声称实时流式运行却未提供RTF、前瞻外延迟、帧块延迟与硬件规格实测，仅有4000ms人工延迟参数。

- 主要短板：论文未提及代码权重数据集链接且无可验证官方仓库，仅两段现象视频不构成可运行代码。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 26. [潜空间音频生成支撑数据可听化的探索](/posts/conference-smc-2026-conference-paper-id-zenodo-24023376-b30d2e9256/)

> 英文题目：*[EXPLORING LATENT SPACE AUDIO GENERATION FOR DATA SONIFICATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023376-b30d2e9256/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[数据声化](/audio-research-portal/papers/?concept=task.sonification)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [变分自编码器](/audio-research-portal/papers/?concept=method.vae)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.3/10 | 技术严谨 6.0/10 | 实验充分 5.1/10 | 清晰度 5.8/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24023376) · [官方 PDF](https://zenodo.org/api/records/24023376/files/Paper_131.pdf/content)

👥 **作者与机构**

- STÖTZNER, Ernst：机构信息未能从会议 PDF 纯文本可靠映射
- NÜRNBERGER, Andreas：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 数据声化常用参数映射把数据值直接送入合成器参数，如音高、衰减或混响，声音形态受限于固定合成结构，难以同时保留数据结构与更换美学风格。本文处理两类对象，一是 Iris 表格实例，含 4 个花萼与花瓣测量特征并分 3 个类别，本身无时间轴，二是 Air Passenger 月度客运量时间序列，覆盖 1949 年至 1960 年美国航空月度客运量，具有长期上升与季节波动，目标是生成短音频片段，使数据差异转化为可感知的音色与时变差异。已有潜在空间漫游多依赖示例音频人工导航，缺少从数据到解码器的直接可控映射，也缺少可重复的客观相似度评估。

**核心思路与方法架构：** 与传统参数映射基线相比，本文保留 RAVE 解码器不变，将映射目标从合成器参数改为潜空间轨迹，并允许更换解码器以改变整体音色。RAVE 为变分自编码器架构，沿单条样本看，标准化后的数据特征构成潜矩阵 \(\hat{Z}\)，再由解码器逐列合成为波形，采样率为 44 100 Hz 时每个潜向量生成 2 048 个采样点，约 46 ms，1 秒音频约需 22 个潜向量。Iris 实例取 \(T = 80\) 与 \(N = 4\)，生成约 4 秒片段，花瓣长度经最小最大归一化后控制前两维符号翻转间隔，其余 3 个特征连同花瓣长度经零均值单位方差标准化后分别填入 4 个维度，以适配高斯先验。Air Passenger 将标准化客运量直接填入 \(\hat{z}_{1,t}\)，其余维度置零，\(T\) 由月份数决定。自建人工音乐数据约 250 分钟用于训练定制模型，并用主成分分析（principal component analysis，PCA）按方差对潜维度排序。

**关键实验与核心代价：** 在 Iris 数据集实例声化评估中，表 1 以梅尔频率倒谱系数（Mel-frequency cepstral coefficient，MFCC）距离为原文指标，比较同一评估设置下类内距离与类间距离，人工音乐模型类内平均距离为 41.5±19.9，低于类间 94.5±22.5，Vintage Music 模型类内为 48.4±21.8，低于类间 95.5±25.8，Musicnet 模型类内为 64.9±30.1，低于类间 149.2±43.9，表明同类实例生成更相似的音频表示。时间序列声化以 Mel 频谱图展示频谱演化随客运量上升而变化，作者试听描述为从安静弦乐质感到人声质感的波浪式转变，但未提供人工主观 MOS 听测，也未报告 UTMOS/DNSMOS 等神经代理指标。关键分析为单维度加噪测试，对 35 个 C 大调片段在选定维度加 \(\sigma\) 为 0 至 3 共 100 档高斯噪声时，第 1 维和第 2 维加噪引起的 MFCC 距离上升最大，证实前两维主导输出，这也构成仅用 1 个或 4 个维度的代价，高维数据需额外特征工程或降维。

**适用边界与深读导览：** 结论仅在 Iris 三类与单变量航空客运序列上成立，未覆盖多变量时间序列、高维表格整集单片段声化及不同解码器美学下的可懂度，未经听者实验验证 MFCC 距离与感知可区分性的对应关系，部署时的实时性与 CPU 负载亦未实测。有示例音频时可对照试听同类相似与异类差异是否如 MFCC 所示，不宜直接推断临床或无障碍场景有效性。欲深究潜矩阵构造与标准化依据可查下方方法概述，欲核对类内类间数值与 PCA 散点重叠可查实验结果，欲复现训练与 MFCC 计算可查细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将数据特征映射为RAVE潜矩阵轨迹并保留解码器可替换，实现同一数据多音色声化的可验证机制。

- 核心优势：三个解码器均呈现类内MFCC距离低于类间距离的方向一致性，并保留versicolor与virginica重叠负结果。

- 核心优势：声化脚本、自训练人工音乐模型与示例音频同仓库经HTTP200验证可访问，支持试听核对。

- 主要短板：仅以MFCC统计向量代理感知相似度，无MOS/ABX真人听测且无传统参数映射基线，时间序列亦无数值验证。

- 主要短板：实时性与CPU负载仅为动机陈述，未提供RTF、前瞻、帧延迟及硬件规格实测，属口头声称。

- 主要短板：原文Table1排版换行错位需重整理对应人工音乐、Vintage与Musicnet三行，影响直接引用与核对。

🔗 **开源资源**

- 论文所列链接：<https://gitlab.com/n-tuc/latent-space-data-sonification> — 链接可访问（HTTP 200）

- 论文所列链接：<https://gitlab.com/n-tuc/latent-space-data-sonification/-/tree/main/artificial_dataset> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/acids-ircam/rave> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 27. [五十种压缩：用可听特征空间比较插件与参数](/posts/conference-smc-2026-conference-paper-id-zenodo-24024795-171e652bbb/)

> 英文题目：*[FIFTY SHADES OF COMPRESSION](/posts/conference-smc-2026-conference-paper-id-zenodo-24024795-171e652bbb/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 4.8/10 | 清晰度 7.1/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.7/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24024795) · [官方 PDF](https://zenodo.org/api/records/24024795/files/Paper_209.pdf/content)

👥 **作者与机构**

- SCHWARZ, Diemo：Ircam STMS, Paris, France
- MIGNOT, Rémi：Ircam STMS, Paris, France
- PELADEAU, Côme：LTCI, Télécom\-Paris, IP\-Paris, Paris, France
- SUN, Haoran：IBISC, Univ\. Evry Paris\-Saclay, Evry, France
- DEMOULIN, Étienne：Ircam STMS, Paris, France
- PEETERS, Geoffroy：LTCI, Télécom\-Paris, IP\-Paris, Paris, France
- MAAREF, Hichem：IBISC, Univ\. Evry Paris\-Saclay, Evry, France
- FOURER, Dominique：IBISC, Univ\. Evry Paris\-Saclay, Evry, France

📌 **核心摘要**

**问题与瓶颈：** 动态范围压缩（Dynamic Range Compression, DRC）将单声道离散时间信号 \(x[n]\) 映射为 \(y[n] = x[n] g[n]\)，增益 \(g[n]\) 由阈值、压缩比、检波与增益平滑的启动与释放时间等参数决定。混音与母带中大量使用电子管、光电、晶体管等不同原理的硬件及其软件仿真插件，它们呈现各异的非线性与时间响应。现有插件参数命名与实现高度个性化，阈值、比率、启动、释放等选择依赖工程师经验，插件数量与参数组合持续增长使系统比较其声音特性变得困难。

**核心思路与方法架构：** 与最接近的房间脉冲响应描述子浏览工作相比，本文的增量是将同一交互范式迁移到压缩器输出浏览，并统一压缩量轴与新增动力学描述子。处理沿单条样本展开：峰值归一化后的 5 个示例片段时长为 3.5 s 至 7.4 s，经 DawDreamer 批量送入 21 个 VST 插件，每个插件在 64 个拉丁超立方采样（Latin Hypercube Sampling, LHS）参数组合与 31 个主量参数线性步进下生成输出，记录峰值响度后归一化存为 24 bit FLAC 文件。输出再经 6 ms 周期瞬时描述子取文件均值、ITU-R BS.1770 综合响度与响度范围、5 ms 松弛的一极滤波增益起伏以及残差失真度量，进入 MAX 环境中基于 MUBU 容器与 CATART 模块的 2D 散点浏览，支持点击或悬停选择最近点并以 20 ms 交叉淡化保持播放位置循环试听。试听增益统一校准到 -14 dB 并用无失真前视限幅器抑制超标峰值，从而抵消绝对响度差异，工作全程为离线生成加交互试听，无模型训练与冻结更新之分。

**关键实验与核心代价：** 数据集规模为 6720 个 LHS 输出加 3255 个线性扫描输出，共 9975 个文件，压缩归一化版本占 3.8 GB，未压缩非归一化 32 bit 浮点版本占 8.5 GB。在 5 个峰值归一化输入片段的基线测量中，以综合响度 l 为指标，鼓循环 drumloop 为 -21.1 LUFS，低于电吉他 electric-guitar 的 -19.1 LUFS。以同一 5 片段设置下的综合响度范围 r 为指标，鼓循环为 2.0 LU，低于立式贝斯 upright-bass 的 4.8 LU。综合响度范围在 0 LU 至 7 LU 内随统一压缩量变化，但映射关系因插件与输入频谱响度内容而高度分散，部分模拟插件在最大参数下出现高达 80 dB 的峰值。挤压度描述子随压缩量上升且多与失真残差能量同向变化，音色类描述子除带音调控制影响谱质心与极端失真降低周期性外几乎无可用尺度变化。主要代价是全参数 LHS 显示输出特性呈强非线性，线性调参难以覆盖，印证了按内容导航的必要性。

**适用边界与深读导览：** 结论成立前提是每次只浏览同一输入文件的输出集合，所有输出样本对齐且经响度校准，抽象掉了与混音其余部分相关的绝对响度决策。未覆盖场景包括未见商业插件预测、实时输入驱动的元压缩器、跨插件参数插值与交叉淡化部署以及正式听音验证，演示视频可对照试听多样性但不替代受控评测。欲深究前馈压缩公式与平滑逻辑可查下方方法概述和架构，欲核对挤压度与失真度量的构造与曲线行为可查实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：21插件双轨采样与统一压缩量轴使异构插件线性扫描可比，9975文件批量处理流程完整自洽。

- 核心优势：新增5ms松弛挤压度与重加增益残差失真度量构造清晰，曲线随压缩量上升且可核对。

- 核心优势：MAX/MUBU/CATART二维浏览保持播放位置循环试听并做-14dB校准，交互链路完整可演示。

- 主要短板：无定量基线对比、无消融对照、无正式MOS/ABX与统计检验，听感结论仅来自非正式浏览试听。

- 主要短板：全程离线生成加交互试听无RTF与硬件实测，实时输入元压缩与跨插件插值仅列为未来工作。

- 主要短板：采样率、参数范围、随机种子、Matlab脚本参数、MAX补丁版本与许可证均未说明，复现细节缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://github.com/AQUA-RIUS/fifty-shades-of-compression> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/DBraun/DawDreamer> — 链接可访问（HTTP 200）

- 论文所列链接：<https://zenodo.org/records/21383068> — 暂时无法访问

- 论文所列链接：<https://ircam-ismm.github.io/max-msp> → <https://ircam-ismm.github.io/max-msp/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 28. [分层检索增强如何支持多模态音乐问答](/posts/conference-smc-2026-conference-paper-id-zenodo-24025216-8c04ef5f63/)

> 英文题目：*[HIERARCHICAL RETRIEVAL\-AUGMENTED GENERATION FOR MULTIMODAL MUSIC QUESTION–ANSWERING USING VECTOR\-BASED SEMANTIC RETRIEVAL](/posts/conference-smc-2026-conference-paper-id-zenodo-24025216-8c04ef5f63/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 5.6/10 | 技术严谨 6.5/10 | 实验充分 5.4/10 | 清晰度 5.5/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.3/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24025216) · [官方 PDF](https://zenodo.org/api/records/24025216/files/Paper_233.pdf/content)

👥 **作者与机构**

- CHRISTODOULOU, Anna\-Maria：机构信息未能从会议 PDF 纯文本可靠映射
- GLETTE, Kyrre：机构信息未能从会议 PDF 纯文本可靠映射
- JENSENIUS, Alexander Refsum：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 多模态音乐数据集同时包含音频与视频录制、符号化 MIDI、结构化与非结构化文本以及演出中采集的生理测量，分布在命名不一致的文件夹中且文档缺失，传统基于文件或元数据驱动的工具难以跨类型浏览。既有元数据、音乐信息检索与可视化方法多局限于单一数据类型或需要多套专用软件协同，探索一首作品常需同时操作音频分析、记谱编辑与数值处理。通用大语言模型存在幻觉与语言偏置且缺乏音乐领域术语，直接问答基线准确率低，跨模态语义鸿沟与技术门槛构成根本障碍。

**核心思路与方法架构：** 与标准检索增强生成相比，本文增量在于分层检索，先建立文件夹级全局结构理解再融合文件级细粒度证据，其余嵌入与本地生成管线保持轻量。沿单条查询追踪，音频经 librosa 提取时长、速度、起音密度与频谱和色度轮廓并序列化为描述文本，文本与 CSV 全文经关键词概括后切分为 150 词片段，MIDI 记录时长、乐器、音符数与音高范围，视频记录运动量指数，PDF 由 PyPDF2 解析，MIDI 由 pretty midi 处理，视频由 Musical Gestures Toolbox 处理，文件夹自底向上递归聚合文件类型分布、数量与关键词形成目录摘要。所有文本化描述统一由 all-MiniLM-L6-v2 句子编码器映射到稠密向量并存入 ChromaDB 向量数据库，查询时取最相关的 3 个文件夹摘要与 5 个文件文档拼接结构与内容两段上下文，一次调用经 Jan 本地服务的 Jan-v3-4b-base-instruct 模型并强制输出包含问题、文件类型、描述、音乐材料、结构关系与结论的 JSON 对象，解析失败则返回原始文本。系统冻结预训练嵌入与本地模型参数，仅构建索引与提示，全程 CPU 执行，查询时延通常为 1 - 4 秒，兼顾隐私与标准硬件可复现性。

**关键实验与核心代价：** 在 MusicLab Abels KORK 与 Greek Folk Music 两个数据集上评估，KORK 含 147 个音频文件、19 个文本文件、12 个表演视频与 126204 个 Equivital 生理 CSV 文件，GFMD 含 7 个音频文件、53 个文本文件、292 个 MIDI 文件、700 张 PNG 曲线图与 166 张 PDF 乐谱图，共用 28 个问题分别在两个数据集上构成 56 组查询。模态级检索准确率为 0.78，调整后完整率为 1.00，剔除目标模态不存在的负检索后准确率升至 1.00，平均每查询综合 8.96 个文件夹、文件与格式实体，摘要称交互成本降低超过 50% 但未给出可核对的人工基线耗时。5 名跨学科标注者在 5 分制上给出正确性 4.09 分、完整性 4.00 分、清晰度 3.76 分、有用性 3.93 分，跨模态检索 4.08 分与数据集摘要 4.20 分，4 项通用标准的平均组内相关系数 ICC(2,k) 为 0.6058，单评分者 ICC(2,1) 为 0.2351。主导收益来自文件夹与内容双路检索对跨类型证据的整合，关键代价是 4 例 JSON 解析失败致清晰度最低、Aegina 等地名误归 Dodecanese 群岛等事实错误，以及计数与阈值类查询仅在 top-5 上下文内推理而非全库验证。

**适用边界与深读导览：** 结论仅在模态类型匹配层面成立，相关性按文件扩展名启发式判定，会高估真实语义正确性，负检索惩罚虽低但系统解释缺失模态的行为被作者视为正确。未覆盖更大检索深度、全库计数验证与云端大模型对比，硬件限制使大检索集仅有定性观察。原文表格与正文在 KORK 摘要一致性数值上存在字面出入，原文未解释，使用时应以启发式为模态级指标而非语义真值。深究向量索引、分层提示模板与评分者一致性细节可查阅下方方法、实验与局限章节的公式与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：分层检索先取3个文件夹摘要建立全局结构再融合5个文件证据，固定提示强制JSON结构化输出，链路完整可核对。

- 核心优势：在56组查询上报告模态准确率0.78与调整后完整率1.00，并配5人Likert评分与ICC可靠性分析，度量定义透明。

- 主要短板：声称文件夹与内容双路增益却无双路消融，亦无云端大模型或强基线公平对照，检索增益无法归因。

- 主要短板：KORK摘要一致性正文称0.5294而表格记0.00，字面出入原文未解释，直接损害表文可核对性。

- 主要短板：计数阈值查询仅在top-5上下文内推理，伴随4例JSON解析失败与Aegina等地名误归，部署鲁棒性受限。

🔗 **开源资源**

- 论文所列链接：<https://github.com/MuTecEn/hierarchical-rag-multimodal-music-qa/tree/main> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 29. [类人音乐机器人作为音乐情绪研究的可控实验界面](/posts/conference-smc-2026-conference-paper-id-zenodo-24025420-285afa1a5c/)

> 英文题目：*[HUMANOID MUSICAL ROBOTS AS EXPERIMENTAL INTERFACES FOR MUSIC\-EVOKED EMOTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025420-285afa1a5c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声音感知情感估计](/audio-research-portal/papers/?concept=task.audio-affect-estimation)
- **研究方法**：[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **科学主题**：[听觉与音乐认知](/audio-research-portal/papers/?concept=scientific_topic.auditory-cognition)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.6/10** | 创新 6.6/10 | 技术严谨 6.2/10 | 实验充分 4.8/10 | 清晰度 7.1/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 3.9/10 | 工程/实践 4.4/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24025420) · [官方 PDF](https://zenodo.org/api/records/24025420/files/Paper_268.pdf/content)

👥 **作者与机构**

- CHEUNG, Vincent：机构信息未能从会议 PDF 纯文本可靠映射
- LIN, Jia\-Yeu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音乐诱发情绪研究以现场演奏中的声学振动、视觉动作与人际同步为输入，以感知与感受到的情绪评分及生理行为反应为输出，目标是解释从音乐结构到效价与唤醒等情感反应的映射。主流范式依赖预选、预录的听觉刺激，经扬声器或耳机在实验室条件下播放并观测反应，隐含听觉信息足以诱发情感反应的假设。该假设在机制层面失效：音乐感知本质上是多模态、具身与交互的，涉及视觉、体感与社会线索，而固定录音无法在保持实验控制的同时系统操控身体运动、情绪传染与社会协同变量，导致期待、夹带与传染等机制难以分离验证。

**核心思路与方法架构：** 本文的核心洞察是把人形音乐机器人从表演系统重新定义为实验接口，用可参数化、可复现的具身来补充而非替代人类乐手，从而把难分离的多模态机制暴露为可操控变量。沿 WAS-5 吹奏标准中音萨克斯的表征流看，第一步由气泵与比例阀模拟呼吸道向笛头定量送气，苯乙烯热塑弹性体舌与唇在口内以高仿生精度调节气流。第二步由 8 方向唇机构模拟人类嘴型的周向接触与径向施力，配合手指、眼睛、眼睑与眉毛共 31 个自由度的协同动作，实现对振动特性与表情动作的解耦控制。第三步基于视频追踪实时估计听众动作拍速并回授调制演奏速度，支持引导与跟随的闭环交互，使听觉、视觉与交互分量可独立设定、重复演出并重组，直接针对试次变异与变量耦合的根因。

**关键实验与核心代价：** 在声学可控性上，以吹奏音高 E4 与 F4 为评测设置，以可达声压范围与动态范围为原文指标，8 方向唇机构相比仅限两个对向的前代配置可达声压范围最高增加 33.8%，动态范围在 E4 时达到 24.3 dB，在 F4 时达到 26.5 dB，方向均为增大。在交互可行性上，以六音旋律踩脚任务为设置，对照条件以 60 bpm 与 120 bpm 固定速度在 60 s 区间演奏，跟随条件根据被试自选快慢实时调速，引导条件主动调速将被试带向 60 bpm 或 120 bpm 目标拍速，拍速调制均经视频追踪实时估计实现。结果显示跟随条件能可靠跟住被试变化而引导条件能系统牵引被试拍速，验证了对能动性与人际同步的受控操控。代价与缺口同样明确：该踩脚实验仅评估行为同步而非音乐诱发情绪本身，未报告被试量、拍速误差、统计检验与任何情绪评分，且声学对比仅报告相对提升最大值，机器人仍受材料、传感与驱动限制并需承担建造校准成本。

**适用边界与深读导览：** 上述结论仅在把机器人视为可控可复现的补充性具身这一前提下成立，适用于需精确复现、参数化改变拟人线索与多智能体同步的机制分离问题。其不覆盖开放曲目、自然表情丰富性、恐怖谷效应与个体文化差异导致的跨地域跨时间泛化失效，部署前需权衡实体机器人与虚拟现实在灵活性上的取舍。本文仅证明参数操控与闭环交互的技术可行性，未提供经验证的主观情绪问卷与生理证据，后续需结合此类测量建立情绪调制证据；欲深究音调与节拍表征、BRECVEMA 框架及三类范式的变量操作，可查阅下文对认知机制、WAS-5 实现与可检验范式的展开。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将人形音乐机器人从表演系统重新定义为参数化、可复现、可解耦重组的实验接口，概念链条完整且有HCI定义支撑。

- 核心优势：以WAS-5给出可核对可行性数据：8方向唇可达声压最高增加33.8%，E4/F4动态范围达24.3dB与26.5dB，跟随与引导双条件实现闭环调速。

- 核心优势：基于BRECVEMA与多模态理论提出具身、情绪传染、社会协同三类可检验范式并明确因变量与操作对照。

- 主要短板：声学对比缺前代绝对动态范围无法换算，仅有两个音高点且无重复变异与统计检验，适用范围受限。

- 主要短板：踩脚实验仅评估行为同步而非音乐诱发情绪本身，未报告被试量、拍速误差与任何情绪生理指标，仅为代表性轨迹示意。

- 主要短板：三类范式均为未来设想无预注册与样本规划，扬声器对照仅表述为尽量接近匹配响度距离而未操作化为可核对协议。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 30. [实时计算与广播声音描述符的开源多宿主方案](/posts/conference-smc-2026-conference-paper-id-zenodo-24021420-bf7429ae1a/)

> 英文题目：*[AN OPEN SOURCE SOLUTION FOR LIVE COMPUTATION AND BROADCASTING OF SOUND DESCRIPTORS](/posts/conference-smc-2026-conference-paper-id-zenodo-24021420-bf7429ae1a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.1/10 | 技术严谨 6.6/10 | 实验充分 4.0/10 | 清晰度 7.0/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24021420) · [官方 PDF](https://zenodo.org/api/records/24021420/files/Paper_53.pdf/content)

👥 **作者与机构**

- ORLANDINI, Valerio：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音频描述子把波形样本映射为时域与频域的低层数值刻画，输入为单声道或多声道波形，输出为峰值、均方根（Root Mean Square, RMS）、偏度、峰度、过零率、基频及频谱质心、滚降、平坦度、通量等特征。现有工具多散落在 Max/MSP 扩展、Python 库与离线可视化软件中，实时插件形态少，早期广播方案依赖老旧框架与多重依赖。根本瓶颈在于跨宿主复用困难，同一套定义在效果器宿主、模块合成器、浏览器与离线管线间难以保持一致，表演所需的实时分发与科研所需的可复现定义难以兼顾。

**核心思路与方法架构：** 本文把计算沉淀为无外部依赖的 C++ 头文件库，再以同一引擎派生多宿主形态并统一用开放声音控制协议（Open Sound Control, OSC）分发，直击定义不一致与分发割裂。插件以 48 kHz 为界缓存音频分块，至 48 kHz 时用 4096 个样本为一帧，更高采样率改用 8192 个样本，帧间 50% 重叠并加汉恩窗后经 JUCE 内置快速傅里叶变换（Fast Fourier Transform, FFT）得到频谱。时域分支直接对波形求峰值、均方根、方差、偏度、峰度、过零率并用 YIN 算法估计基频，频域分支对幅度谱求峰值频率、波峰因数、滚降、平坦度、斜率、衰减、质心、扩展、偏度、峰度、熵、通量与不规则度，其中斜率输出放大 100 倍。输出按 /[root]/[channel]/[domain]/[descriptor] 组装 OSC 消息约 20 次 / 秒发送，支持最多 64 个通道，混音取平均而峰值类取跨通道最大值，另提供 2 至 16 个等倍频程简化频谱并可在 [0.0, 1.0] 内归一化，VCV Rack 模块、Max/MSP 外部对象、Python 与 JavaScript 绑定均复用该库，全系统无训练参数。

**关键实验与核心代价：** 本工作为资源型系统而无外部方法基线对照，在同一 50% 重叠分块与汉恩窗及 JUCE 内置 FFT 计算设置下，以分块样本数为原文指标名比较采样率条件对照，采样率至 48 kHz 时分块样本数为 4096 个样本，高于 48 kHz 时分块样本数为 8192 个样本，从 4096 个样本增加为 8192 个样本以维持约 20 次 / 秒更新，单实例覆盖单声道至最多 64 个通道。主导收益来自同一头文件库被插件、VCV Rack 模块、Max/MSP 外部对象及 Python 与 JavaScript 绑定复用，保证跨环境定义一致。最显著代价是归一化依赖经验估计的典型极值并声明侧重艺术实用而非严谨测量，静音时未定义描述子统一置零，最后一路奈奎斯特频点默认舍去。

**适用边界与深读导览：** 结论成立前提是输入幅值落在 [-1.0, 1.0] 内且信号非静默，频域默认采用幅度谱并舍去奈奎斯特频点，归一化区间仅在艺术映射意义下有效。未覆盖与 librosa 或 Essentia 的数值一致性、不同宿主与操作系统下的实时稳定性、高通道数与高采样率下的资源占用，以及噪声与混响下的鲁棒性。欲深究公式推导与边界取值可查阅下文方法概述，欲复现分块、窗函数与消息格式可查阅细节详述，欲评估开放程度与缺失验证可查阅局限与开源章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：单头文件无外部依赖C++模板库被插件、Rack模块、Max外部对象及Python与JavaScript绑定共同复用，保证跨宿主定义一致。

- 核心优势：明确给出4096/8192分块、50%重叠、汉恩窗、JUCE内置FFT、约20次/秒OSC组装与最多64通道汇总规则。

- 核心优势：集中给出时频域二十余项描述子数学公式、静音置零与平坦度加微小量等鲁棒约定，便于教学与复现。

- 主要短板：宣称实时计算与分发却未给出任何CPU占用、内存、延迟、吞吐或测试硬件实测，无法判断实时余量。

- 主要短板：未设基准数据集、基线方法、评价指标与统计检验，亦无主观听测或代理指标，属于无对照功能报告。

- 主要短板：YIN阈值、经验归一化极值、JUCE版本与测试硬件缺失，且未验证与librosa或Essentia数值一致性，严格复现受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 31. [多协议回退如何让浏览器实现纯律调音](/posts/conference-smc-2026-conference-paper-id-zenodo-24022642-850b0d7027/)

> 英文题目：*[A MULTI\-PROTOCOL ADAPTIVE MICROTUNING ARCHITECTURE: BRIDGING MTS, MPE, AND MIDI 2\.0 FOR STRUCK\-STRING JUST INTONATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022642-850b0d7027/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.2/10 | 技术严谨 6.4/10 | 实验充分 4.6/10 | 清晰度 5.5/10 | 影响力 5.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24022642) · [官方 PDF](https://zenodo.org/api/records/24022642/files/Paper_96.pdf/content)

👥 **作者与机构**

- SU, Rui：Maynooth University, Maynooth, Ireland
- TIMONEY, Joseph：Maynooth University, Maynooth, Ireland
- KELLER, Damián：Federal University of Acre, Brazil；Ubiquitous Music Group

📌 **核心摘要**

**问题与瓶颈：** 本文处理从浏览器发出的乐器数字接口消息到外部合成器可发声频率的映射，目标是在击弦类音色下随调性中心变化实现纯律自适应重调，系统名为 Instant Harmonies。现有两条主流路线各有根本障碍，MIDI 调音标准 (MIDI Tuning Standard, MTS) 依赖系统独占消息 (System Exclusive, SysEx)，分辨率足够但硬件支持极少且浏览器默认拦截发送，MIDI 复音表达 (MIDI Polyphonic Expression, MPE) 的复音弯音方式兼容性好却在默认弯音范围下粒度不足并带来通道管理负担。根因在于默认十二平均律管线缺少音高到频率的可改写映射，且 MIDI 1.0 单连接无回传通道与能力查询握手，无法自动探知对端是否支持 MTS，形成精度与兼容难以兼得的僵局。

**核心思路与方法架构：** 与仅用单一协议的基线不同，本文保留调音先于合成的干预位置，增量在于按 SysEx 许可状态在同一会话内切换三层协议。浏览器经 Web MIDI 接口 (Web MIDI API) 接收音符后，先检查 SysEx 许可，若可用则发送 MTS 音阶 / 八度 2 字节消息把 12 个音级一次性重调为相对于当前调性中心的 5-limit 纯律比率，若不可用或无效则转入 MPE 成员通道 2 至 16，以注册参数号 (Registered Parameter Number, RPN) 0 把弯音灵敏度锁定为 ±2 半音并逐音符发送弯音加音符开消息，15 路占满时按最近最少使用 (Least Recently Used, LRU) 策略驱逐最久未激活音符，面向未来的 MIDI 2.0 引擎则以通用 MIDI 包 (Universal MIDI Packet, UMP) 结构与逐音符控制器索引 3 的 32 位 7.25 定点格式在文件导出模式下生成调音数据。该链路不训练神经网络，全为确定性规则映射，MPE 分支仅用标准通道语音消息因而兼顾兼容与浏览器安全，MTS 分支负责常数开销的音阶级精度，MIDI 2.0 分支负责前向兼容。

**关键实验与核心代价：** 本文以感知阈值为参照讨论分辨率与传输开销的权衡，分析 MTS 常数开销与 MPE 逐音符开销在稀疏与密集织体下的相对优劣，并指出合成器对灵敏度设置的响应差异与浏览器传输环境的保守估计。原文未提供可核对的关键定量结果。代价方面，系统为确定性规则映射而不训练神经网络，主要开销在于 MPE 成员通道有限带来的复音上限与按使用顺序驱逐的误驱逐风险，以及合成器忽略灵敏度设置时的精度回落，同时工作未包含正式主观听测与神经代理指标评价，也未给出真实链路下的实测时延。

**适用边界与深读导览：** 结论成立依赖调性中心已知且采用 5-limit 纯律语义、合成器正确响应 MTS 与 RPN 0，以及 Chromium 系浏览器具备 Web MIDI API 支持，不覆盖无调性与非谐频谱按音色自适应、Safari 无实现与 Firefox 需额外组件的部署情形，也不解决按键识别约一拍以上时窗带来的重调延迟与全自动设备发现缺失需手动切换的问题。随文 Zenodo 存档 https://doi.org/10.5281/zenodo.21251590 提供 JI 与平均律对比及自适应重调音频示例与术语表，可对照试听调音差异而不替代正式听测，深究分辨率推导可查第 2.2 节公式，协议机制可查第 3.1 至 3.3 节，时延与分辨率对照可查第 4 节表 1 表 2 与图 1 图 2，限制与后续方向可查第 5 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：按SysEx许可在MTS音阶级重调、RPN0锁定±2半音的精度优化MPE与MIDI 2.0文件导出间分级切换，条件逻辑完整。

- 核心优势：给出MTS约0.0122音分、MPE约0.0244音分与MIDI 2.0约0.000003音分的可核对分辨率推导及33字节等消息结构。

- 主要短板：无正式主观听测、无代理指标与显著性统计，仅以3音分阈值解析论证可闻性，主张与验证脱节。

- 主要短板：宣称实时浏览器调音却仅给31.25k波特串行保守上界，无USB与Web MIDI端到端延迟与硬件规格实测。

- 主要短板：原文称MPE仅用标准四分之一范围与400音分占9600音分实际1/24存在字面算术出入，且LRU感知不相关性未量化。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 32. [用对话代替脚本：在声音分析软件中安全调用本地大语言模型](/posts/conference-smc-2026-conference-paper-id-zenodo-24024340-aacf3d33ec/)

> 英文题目：*[NEURALYZER: AN AI CHATBOT IN PARTIELS](/posts/conference-smc-2026-conference-paper-id-zenodo-24024340-aacf3d33ec/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 4.8/10 | 清晰度 7.1/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 4.2/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24024340) · [官方 PDF](https://zenodo.org/api/records/24024340/files/Paper_179.pdf/content)

👥 **作者与机构**

- GUILLOT, Pierre：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** Partiels 是承载 Vamp 插件的声音分析宿主，以文档、组与分析轨组织结果，支持 CSV、JSON 导出与开放声音控制（OSC，Open Sound Control）互操作，并以 IRCAM Vamp 扩展补足链式分析与多维结果传输。成熟功能仍留下两类瓶颈，一是离散傅里叶变换（DFT，Discrete Fourier Transform）的窗长、窗型、交叠与过采样需在频率分辨率与时间分辨率之间权衡，非专家难以操作，过采样还需转写为零填充等直观表述。二是 PM2 等谐波分音分析每条分音需独立建轨并共享除分音序号外参数，还需先做基频估计再逐轨链接输入，完成 20 条分音涉及建组、建轨、改序号、重命名与链接等重复易错步骤。远端大语言模型（LLM，Large Language Model）接口路线需上传含文档状态的超大提示，带来费用、数据隐私与网络流量成本，且难以可靠改写完整文档。

**核心思路与方法架构：** 本文增量是将交互由整文档改写改为本地推理加模型上下文协议（MCP，Model Context Protocol）类型化工具调用，以直击整文档重写易出现语法与一致性错误的根因。用户以自然语言提出请求后，冻结的 Ministral 3 与 Qwen 3.5 等开源模型在本地 llama.cpp 中离线推理，不再直接改写文本，而是依据方法描述制定策略并调用插件、文档结构、音频文件、组与分析轨等受控方法。所有调用经调度器以 JSON 格式校验并返回错误描述或结构化变更报告，模型据此迭代修正，修改均封装为可撤销命令以便回退。系统提示限定角色、可用插件与 `<response>` 与 `<document>` 输出规范，默认沿用 GGUF 内嵌对话模板并允许自定义上下文尺寸、批尺寸与温度等参数。

**关键实验与核心代价：** 在 MacBook Pro M4 Max 36 GB 内存上以 Qwen3.5-35B-A3B-Q4_K_M.gguf、上下文 131,072 tokens、批 2,048 tokens 测试频谱精度保持与 20 条分音分析两类请求时，原文未提供可核对的关键定量结果。作者仅定性判断该配置优于同期测试的 Qwen2.5、Qwen3 与 Ministral 3，自述几乎全部成功且失败少于 20 次中 1 次、需用户修改少于 10 次中 1 次，但无同表同列可比的指标名与双方数值对照。实例上，第一类请求将 Fast Fourier Transform 轨窗长增至 50.0 ms 并将交叠设为 4x，第二类请求以一句提示生成基频轨加 20 条 PM2 分音轨并完成序号设置、输入链接与重命名。主导代价是长依赖链更易出现插件选择或文档状态同步错误，需拆分为多步或请求用户澄清，且完整数值传输易致上下文过载。

**适用边界与深读导览：** 目前结论仅在 Partiels 文档结构操作与上述模型、上下文与硬件组合下成立，未覆盖弱算力设备、大规模数据、完整数值建模与课堂多机部署等场景，也不评价音频内容理解本身。欲深究协议方法划分、调度器校验与可撤销机制可查阅下文方法与架构，欲核对两类请求的执行细节与失败模式可查阅实验与未来工作。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：本地冻结开源模型经MCP类型化工具调用与JSON调度校验迭代修正，全程离线运行并以可撤销命令保障文档一致性。

- 核心优势：针对DFT频率时间分辨率权衡与20条PM2分音重复建轨痛点，给出窗长50.0ms交叠4x与一句提示生成21轨的可核对操作实例。

- 主要短板：无正式数据集划分、无对照指标表与统计检验，仅有定性优劣判断与无法核对的自述成功率，验证严重不足。

- 主要短板：理想时延仅定性表述为数秒或数分钟，无实测RTF、前瞻延迟、吞吐与硬件对照，工程部署实测完全缺失。

- 主要短板：缺音频文件、完整系统提示、温度取值与评测步骤，仅披露模型文件名与上下文批配置，复现关键信息缺失较多。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Ircam-Partiels/Partiels> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 33. [同一随机源同时谱写声音与图像的跨端实时视听作曲](/posts/conference-smc-2026-conference-paper-id-zenodo-24025327-a10ca9b65d/)

> 英文题目：*[ORGANIC REFLECTIONS: A STOCHASTIC FRAMEWORK FOR REAL\-TIME AUDIOVISUAL COMPOSITION ACROSS AR, VR, AND PROJECTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025327-a10ca9b65d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 6.2/10 | 技术严谨 6.5/10 | 实验充分 4.6/10 | 清晰度 6.8/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24025327) · [官方 PDF](https://zenodo.org/api/records/24025327/files/Paper_259.pdf/content)

👥 **作者与机构**

- CAGLARCAN, Deniz：University of California, Santa Barbara, CA, USA

📌 **核心摘要**

**问题与瓶颈：** 视听作曲追求声音与图像在结构层面同源耦合，而非事后对齐。主流路线一是跨域手工迭代，以视改声再以声改像，依赖反复试错形成联觉粘合（synchresis）；二是参数映射（parameter mapping），在声像属性间建立显式对应；三是同生（co-generation），由单一数学过程派生双模态。现有实时环境如 TouchDesigner、Max/MSP with Jitter 常需经 OSC、MIDI 或共享内存桥接音频与视觉子系统，易引入模态间延迟，且增强现实（AR）、虚拟现实（VR）与投影多需维护多套代码，难以在一次演出中保证同一耦合关系。

**核心思路与方法架构：** 与最接近的分离式管线相比，本文增量在于将平稳无记忆加权随机调度同时作为合成选择与视觉驱动的唯一源头，并把音频合成引擎（MetaSounds）、GPU 粒子系统（Niagara）与可视化脚本层（Blueprint）及 XR 部署管线收拢至单一游戏引擎 Unreal Engine 5 工程，保留异构合成与粒子渲染本身，改掉跨应用通信与多代码库分支。沿单条触发事件看，调度器以固定权重从 4 个常规引擎中独立抽选一个或多个并可抽中静默，另以低概率独立触发干涉引擎 Engine 5，再为激活引擎随机分配 5 种振幅包络之一；各引擎经包络整形后由包络跟随器（Envelope Follower）输出连续振幅流，经以 10 为底的对数压缩与 Map Range Clamped 重映射为 Niagara 用户变量如 User.Envelope1 与 User.curl，控制网格速度、粒子出生率、作用力与尺寸。原文披露的定量锚点包括渐强约 5 秒、带锯齿渐强 5.2 秒、包络跟随器起音 0.01 s 与释放 0.2 s、水琴触发间隔指数分布均值 0.1 s、单发射器重映射区间为 0 粒子至 300 粒子、抖动引擎将 X 与 Y 轴由 1.0 压缩至 0.2 而将 Z 轴拉伸至 1.0 至 4.0 至 10.0 随机上限；音频到视觉为单向运行时映射，权重在单场演出内固定，无跨事件记忆。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，未报告与最强可比基线的指标对比、消融、统计检验或人工主观 MOS 与 UTMOS、DNSMOS、NISQA 等神经代理指标，亦未说明客观听测条件。唯一实证为 2024 年 1 月 22 日至 26 日在 Nevada 大学 Reno 分校 Sheppard Contemporary 举办的 Shadows 沉浸艺术节展演，同一生成输出同时驱动 Oculus Quest 2 头显内的 VR 漫游与画廊墙面投影，供头显内外观众共享一次现场演出。作者明确标注观察为非正式而非受控研究，转述观众常用有机或生物描述声音驱动的视觉手势，并在全部 5 个引擎下感知到声像强绑定，但未给出听众数、问卷或置信区间，正式跨 AR、VR 与投影的感知评估列为未来工作。主要代价是权重依赖多次开发过程以耳调参，稀疏与稠密、姿态与纹理的平衡缺乏可复现的消融支撑。

**适用边界与深读导览：** 结论成立前提是将其视为特定美学的作曲乐器而非通用视听工具，单向音频振幅驱动视觉、手势与纹理分工及无限非重复装置形态均为作曲抉择而非缺失功能，宏观权重时变层亦未实现。AR 以手机相机透视叠加粒子场并以立体声经手机扬声器或耳机播放，VR 以 Meta Quest 2 或 3 包围式沉浸加空间化音频支持头部追踪漫游，投影以外部扬声器配合墙面成像，三者保留同一振幅耦合但重塑空间关系。有在线演示视频与 Zenodo 存档文档可对照试听结构耦合现象，深究指数延迟推导、包络与粒子模块堆栈及部署差异可查阅下文方法概述和架构与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：将平稳无记忆加权调度作为合成选择与视觉驱动唯一源头并收拢至单一UE5工程，机制描述完整自洽。

- 核心优势：披露渐强约5秒、包络跟随器起音0.01s释放0.2s、延迟均值0.1s及0-300粒子等多处可核对定量锚点。

- 核心优势：以同一生成输出同时驱动Quest 2内VR漫游与墙面投影，验证单核心双模式同源呈现的可行性。

- 主要短板：无基准数据集、无对照基线、无消融、无统计检验、无MOS与UTMOS等代理指标，仅有非正式观察。

- 主要短板：调度权重经以耳调参但具体数值未披露，映射区间除出生率外未说明，样本来源与尝试次数缺失致不可复现。

- 主要短板：宣称实时与AR/VR/投影部署却无RTF、前瞻、帧率延迟与硬件规格实测，AR模式未在展演中验证。

🔗 **开源资源**

- 论文所列链接：<https://youtu.be/AJKcg9nryEQ> → <https://www.youtube.com/watch?v=AJKcg9nryEQ&feature=youtu.be> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 34. [实时人机即兴中的 MIDI 拍点追踪：速度易准而定位难稳](/posts/conference-smc-2026-conference-paper-id-zenodo-24025598-1780fd3ca8/)

> 英文题目：*[BEAT TRACKING FOR REAL\-TIME HUMAN\-COMPUTER LIVE IMPROVISATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025598-1780fd3ca8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.5/10** | 创新 5.2/10 | 技术严谨 6.6/10 | 实验充分 6.0/10 | 清晰度 5.7/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 3.9/10 | 工程/实践 4.4/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24025598) · [官方 PDF](https://zenodo.org/api/records/24025598/files/Paper_272.pdf/content)

👥 **作者与机构**

- MONNET, Joris：Digital and Cognitive Musicology Lab &#40;EPFL&#41;, Lausanne, Switzerland
- WOLLNY, Michael：Hochschule f¨ur Musik und Theater Felix Mendelssohn Bartholdy, Leipzig, Germany
- ROHRMEIER, Martin：Digital and Cognitive Musicology Lab &#40;EPFL&#41;, Lausanne, Switzerland

📌 **核心摘要**

**问题与瓶颈：** 节拍跟踪（beat tracking）需从演奏信号估计潜在周期脉冲与拍点时刻，输出包括速度与拍点序列。现有主流离线方法依赖完整乐曲的未来上下文做平滑与回溯，在人机合奏即兴系统 LARS 所需的增量低延迟条件下失效。论文聚焦 MIDI 输入，直接给出音符 onset 时刻、音高与力度，虽避免音频 onset 检测误差，但表情化 timing、速度起伏、变拍子与复节奏仍破坏周期性假设。稀疏织体下的切分与爵士即兴中的微 timing 偏移使自相关峰值模糊，导致八度错误与相位漂移。因此需要在流式约束下同时保证速度估计与拍点对齐稳定，而非仅离线平均准确。

**核心思路与方法架构：** 与最接近的离线基线相比，本文增量在于保留经典非神经估计子、改用 3 s 与 5 s 滑动窗口的模块化流式管线做统一实时评测，未引入神经模型训练。单条 MIDI 流被切分为滑动窗口，重叠与步长未说明，窗口内 onset 被编码为离散脉冲串 s[n]，归一化自相关 R[τ] 在时滞 τ 上搜索显著峰值得到周期 T，再由 Tempo = 60·fs /（T·H）换算为速度，其中 fs 为采样率，H 为跳长，T 以帧为单位。同一脉冲表示复用于快速傅里叶变换频域周期检测、香农熵周期性判断与动态规划对齐，参考周期 Tref 由平均 onset 间隔得到，转移惩罚 P（τ）约束偏离，递推累积分数 A（n）回溯得到拍点序列 B。局部主脉冲 PLP 方法则用加窗正弦核计算多候选频率的局部周期性并加权聚合，再对 PLP[n] 做自相关求主峰换算速度。全流程无训练与梯度更新，所有参数为固定信号处理算子，按流式增量输出，不使用完整乐曲未来上下文。该设计直击离线依赖未来上下文的根因，用短窗局部周期性替代全局平滑，以可控延迟换取响应性。

**关键实验与核心代价：** 在 ±50 ms 容差与 ASAP 及 126 首扩展爵士集上，Ellis 方法 3 s 窗 F1 为 0.35，高于 PLP 方法 3 s 窗的 0.05，而 Cemgil 分数分别为 0.29 与 0.07，表明速度相近时对齐精度差异明显。IOI/Vel 方法 3 s 窗 Cemgil 为 0.38，高于 Oscillator 方法 3 s 窗的 0.29，但 Goto 分别为 94.82% 与 9.66%，说明连续长段稳定与单点对齐并不一致。平均速度误差 µTEE 方面，Oscillator 方法 3 s 窗为 0.083 s，低于 PLP 方法 3 s 窗的 0.259 s，而 Ellis 方法 3 s 窗为 0.125 s，证实多数方法速度估计可用而拍点定位失效。连续性上 PLP 方法 3 s 窗 AMLc 为 14.40%，高于 Ellis 方法 3 s 窗的 7.24%，但其 F1 与 Cemgil 最低，形成结构保持与精确定位的背离。窗口消融显示 Naive IOI 方法 F1 从 3 s 窗的 0.24 降为 5 s 窗的 0.20，且原文定性指出 5 s 窗计算更耗时，3 s 窗为精度与延迟的更好折中；本文未开展人工主观听测，均为客观对齐指标。

**适用边界与深读导览：** 结论仅在 MIDI 钢琴、古典加短爵士、中度变速条件下成立，未覆盖音频输入、自由即兴、复节奏与非西方节拍及真实舞台部署延迟。地面真值分别来自 ASAP 自动对齐与爵士开头重复音估计后外推，均含容差调整，不等同人工逐拍标注。未与神经节拍跟踪基线对比，实时性无 RTF 或毫秒级延迟实测，5 s 窗更耗时的说法无具体数值。需深究公式推导可查下方方法概述和架构对应小节，需核对多指标背离可查实验结果表格与 Single Beat Comparison 讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一滑动窗口管线统一复现多类经典估计子并给出自相关、FFT熵与动态规划完整公式推导。

- 核心优势：在ASAP公开集与126首扩展爵士集上以±50ms容差同时报告F1、Cemgil、Goto与µTEE多指标背离。

- 核心优势：新提平均速度误差µTEE与半拍归一化Single Beat Comparison分离速度估计与拍点定位失效模式。

- 主要短板：宣称实时流式低延迟却仅定性称5s窗口更耗时，未给出RTF、前瞻、帧延迟及硬件规格实测。

- 主要短板：地面真值依赖ASAP自动对齐与爵士开头重复音外推，且缺神经基线、统计检验与分数据集具体数值。

- 主要短板：方法节容差为10%到20%或±70ms而结果统一用±50ms，且µTEE均值对象表述含混并误标PLP文献编号。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 35. [观众作为表演者：用手机录音实时共创的参与式演出系统](/posts/conference-smc-2026-conference-paper-id-zenodo-23876271-d5367550bc/)

> 英文题目：*[AUDIENCE AS PERFORMER: A SMARTPHONE WEB\-APPLICATION FOR REAL\-TIME SOUND CONTRIBUTION](/posts/conference-smc-2026-conference-paper-id-zenodo-23876271-d5367550bc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [用户研究](/audio-research-portal/papers/?concept=method.user-study)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.4/10** | 创新 5.3/10 | 技术严谨 6.5/10 | 实验充分 5.6/10 | 清晰度 5.4/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.6/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/23876271) · [官方 PDF](https://zenodo.org/api/records/23876271/files/Paper_185.pdf/content)

👥 **作者与机构**

- VINCZE, Davor：机构信息未能从会议 PDF 纯文本可靠映射
- OESER, Maurice：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 现有技术中介观众参与系统多把智能手机当作分布式扬声器阵列或预作声音的触发与效果控制器，输入是触屏点按与滑动，输出是预作电子声音经手机扬声器或现场扩声播放，观众无法提供新的声音素材，创作权仍在作曲者手中。本文面向现场电子音乐表演，目标是让观众在演出中用手机录制短声音并在数秒内回放进音乐织体，根本困难在于浏览器录音格式分散、音频数据远大于控制消息、演出需同步开启与关闭录音窗口并快速转换格式以供粒子与拼接合成实时调用。

**核心思路与方法架构：** 本文沿用 Freedom Collective 分布式播放与 Exo Signals 触发控制的前两代设计，新增 RECORD 模块实现从控制到声音生成的增量，其直觉是把观众人声直接变为可演奏的乐器素材。观众在指定交互窗口内按话筒图标录制至多 3 秒声音，浏览器原生 MediaRecorder Web API 编码为 OPUS 等压缩格式并经双向 WebSocket 同步与上传至 Node.js 服务器，转码为 WAV 并存储后数秒内通知 Max/MSP 环境调用定制粒子合成与拼接合成处理，经现场高保真扬声器与手机扬声器分频播放。全曲约 13 分钟分 4 个约 3 分钟乐段，分别对应粒子、点按人声点击、滑动滤波嘶声与拼接重组，固定电子与交互材料均取自耳语、歌唱、言语与舌弹等非言语人声，形成作曲者与观众声音模仿的共享声世界。系统无模型训练，故无参数冻结与更新边界，约束为近实时集成而非严格采样级实时。

**关键实验与核心代价：** 在澳大利亚国立大学约 100 人、埃默里大学约 15 - 20 人与斯坦福 CCRMA 约 15 - 20 人三场演出后约 10 分钟内回收 42 份问卷的评测设置下，原文指标模块偏好占比上录音模块为 52.4% 高于最强可比基线点按模块的 35.7%，滑动模块仅为 9.5%，另有 23 人描述录音模块更投入佐证该偏好。同期原文指标直观易用评分为均值 6.29 / 7 点量表，代理感或共创感评分为均值 4.24 / 7 点量表，手机使用舒适度评分为均值 3.19 / 4 点量表。个体贡献辨认中清楚辨认 11.9% 低于未辨认 42.9%，可能辨认 28.6%，未察觉使用 16.7%，音乐结果评价有趣 57.1% 高于有意义 21.4%、有力 7.1% 与未注意到 11.9%。探索性 Spearman 秩分析显示辨认与代理感弱且不显著（ρ = .15，p = .34，n = 42），录音投入与代理感亦不显著（ρ = .20，p = .23，n = 38），样本小且为顺序类别需谨慎解读。主导收益是录音偏好与高直观易用，最显著代价是可辨识度低与统计效力不足，且原文未提供延迟、传输成功率或计算成本实测。

**适用边界与深读导览：** 结论仅在人声共享声世界、至多 3 秒短录音经抽象化处理、愿意参与的小至中型音乐厅场景成立，未覆盖大群体网络拥塞、不当言语内容过滤、低频缺失的手机扬声器累积声压与注意力分散等部署失效，偏好与代理感为演出后即时自陈，无对照组与纵向追踪。欲深究录音上传转换链路与粒子和拼接映射细节可查方法概述和架构，欲核对偏好分布、评分均值与不显著相关可查实验结果，欲看承认局限与潜在问题可查局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：观众至多3秒人声经浏览器录制上传转码后数秒内接入粒子与拼接合成的三场真实演出闭环，实现了从控制到声音生成的参与增量。

- 核心优势：三场演出42份问卷显示录音模块偏好52.4%高于点按35.7%，直观易用均值6.29且如实报告两组不显著相关，评估过程透明可核对。

- 主要短板：以近实时与数秒内回放为核心主张却未提供延迟传输成功率或计算成本实测，实时声明缺乏实测支撑。

- 主要短板：三项偏好与四项音乐结果占比合计均不足100%原文未解释余量，且42与38样本差异原因未说明，存在表文算术出入。

- 主要短板：无对照组与外部最强基线对比使录音偏好无法排除新奇效应，且未报告传输失败率并发上限与转码延迟分布，部署鲁棒性未知。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 36. [从 SPRAWL 到 MESH：为巡演而生的无线分散音乐系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24023125-37e302b938/)

> 英文题目：*[FROM SPRAWL TO MËSH: NETWORKED MUSIC SYSTEMS FOR TOURING AND STAGE INTEGRATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24023125-37e302b938/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)
- **研究方法**：[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.4/10** | 创新 5.2/10 | 技术严谨 6.4/10 | 实验充分 4.8/10 | 清晰度 6.9/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24023125) · [官方 PDF](https://zenodo.org/api/records/24023125/files/Paper_122.pdf/content)

👥 **作者与机构**

- WINDISH, Henry：Georgia Institute of Technology, Atlanta, United States
- VON COLER, Henrik：Georgia Institute of Technology, Atlanta, United States

📌 **核心摘要**

**问题与瓶颈：** 分布式电声合奏要把乐器拾音、声音合成、参数控制与空间扩散分散到演奏者与场地各处，输入为各节点乐器信号、演奏手势与观众移动，输出为多点声场、同步乐谱与生成视觉，摆脱固定扩声的集中声场。 主流路线依赖中央服务器集中混音与空间化，并以有线以太网承载音频与开放声音控制（Open Sound Control，OSC）消息，虽获得稳定低时延，却因线缆数量随规模增长而限制站位与布点。 在陌生或临时场馆中运输与布线开销直接挤占排练与巡演机会，暴露出去中心化不足与部署流程笨重的根本矛盾。

**核心思路与方法架构：** 核心洞察是以本地发声加共享控制替代集中混音加远端音频流，用无线组网与自包含节点把带宽需求与布线复杂度同时卸掉。 乐器或话筒信号先进入各音频节点的音频接口，由独立运行的 SuperCollider 实例在本地完成合成、处理与扩声，仅把时序、参数变化与交互事件经专用无线局域网以 OSC 广播给全网，从而兼顾紧同步合奏与涌现式分散行为。 每个音频节点围绕 Raspberry Pi 5 构建，集成 10.1 英寸 ROADOM 触屏、Focusrite Scarlett 2i2 音频接口与场馆有源扬声器，运行 Debian 13 Trixie 系统，视频链路则由运行 Ubuntu 24.04 LTS 的 Beelink S12 Mini PC 承担，同网接收 OSC 消息后以 Processing 生成视觉或展示图形乐谱。 观众侧由 EMEET C960 摄像头与 OpenCV 像素运动分析把身体移动转为控制数据回灌声场，全套系统配置与曲目分发由 Ansible 剧本自动化下发，当前实现冻结为无节点间音频流模式以保障无线鲁棒性。

**关键实验与核心代价：** 主评估为跨场地实地部署而非受控基准对比，覆盖亚特兰大固定场地演出、华盛顿工作坊以及吉隆坡与汉堡国际会议的装置与演出，验证无线布点、快速建网与自动化配置在陌生场馆的可行性。 安装模式下各节点摄像头以像素运动量代理观众移动并经 OSC 全网共享驱动 SuperCollider 声场，触屏以运动方向可视化引导交互，演出模式下同一图形乐谱被同步部署至各触屏与视频节点供演奏者与观众共读。 原文未提供可核对的关键定量结果。 主导收益来自去中心化与自动化带来的便携性与布设灵活性，最显著代价是当前版本不支持节点间音频流而仅共享控制数据，紧密耦合合奏仍需未来工作补足。

**适用边界与深读导览：** 结论仅在短距离专用无线网畅通、场馆供电与扬声器供给完备且软件栈预装一致时成立，未验证大尺度场馆拥塞、强干扰下 OSC 丢包、跨广域低时延合奏与高保真多通道空间化等场景，拥塞与丢包下的退化行为亦未量化。 深读可沿下文系统演进脉络对照有线前身与无线重构取舍，查阅节点软硬件链路与网络配置细节，再对照多地部署记录与未来音频流扩展讨论定位代价与边界。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：以本地发声加OSC共享控制替代集中混音音频流，明确降低无线带宽需求并在第4节陈述权衡取舍。

- 核心优势：跨亚特兰大华盛顿吉隆坡汉堡多地实地部署，以8节点托运与2人2小时搭建验证便携快速建网可行性。

- 核心优势：给出Raspberry Pi 5触屏声卡视频节点与Ansible一键部署的完整软硬件链路与双模式复用说明。

- 主要短板：宣称低时延高分辨OSC通信却无RTF时延抖动丢包功耗实测与硬件规格，仅属口头声称的工程价值。

- 主要短板：多组件系统无受控基线直接消融统计检验与压力测试，未与JackTrip对照且未报告失败退化证据。

- 主要短板：当前实现不支持节点间音频流仅共享OSC控制数据，紧耦合合奏受限且拥塞丢包退化行为未量化。

🔗 **开源资源**

- 论文所列链接：<https://hvc.berlin/discount/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 37. [以音色计分组织双人噪声对战的网络音乐系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24025030-b6c93c9e82/)

> 英文题目：*[Xplosive Collision: DESIGNING A NOISE\-ORIENTED NETWORKED MUSIC SYSTEM BASED ON DYADIC, INTERDEPENDENT GAME MECHANICS](/posts/conference-smc-2026-conference-paper-id-zenodo-24025030-b6c93c9e82/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.4/10** | 创新 6.3/10 | 技术严谨 6.0/10 | 实验充分 5.0/10 | 清晰度 7.0/10 | 影响力 4.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24025030) · [官方 PDF](https://zenodo.org/api/records/24025030/files/Paper_216.pdf/content)

👥 **作者与机构**

- MORINO, Luca：F\. A\. Bonporti Conservatory of Music, Trento, Italy
- DAL RÍ, Francesco：DISI \- Dept\. of Information Engineering and Computer Science, University of Trento, Trento, Italy
- CIFARIELLO CIARDI, Fabio：F\. A\. Bonporti Conservatory of Music, Trento, Italy
- CONCI, Nicola：DISI \- Dept\. of Information Engineering and Computer Science, University of Trento, Trento, Italy

📌 **核心摘要**

**问题与瓶颈：** 网络音乐既是传输声音的技术设施，也是组织演奏关系的符号结构，网络拓扑与协议直接限定行动可能与音乐形态。互联音乐网络 (Interconnected Musical Networks, IMNs) 强调网络本身作为生态系统塑造双人实时互依，但在噪声与实验音乐范式下，如何把音色判定、相对位置与竞争目标稳定绑定为可复用规则仍缺少设计。已有游戏化尝试多围绕单人即兴、采样参与或既有素材竞争，未把声音同时作为演奏材料与导航反馈，也未以可测量的音色特征驱动得分与互依事件，导致集体即兴易松散为各自演奏。

**核心思路与方法架构：** 核心洞察是把可测量的音色锐度作为唯一涨分依据，并让双人相对距离直接改写合成与分数，从而迫使听觉定向与竞争策略同构。信号流从手持旋转开始，加速度计在横纵两轴上从 -10 到 10 的读数映射为全屏游乐场上的黑点坐标，坐标进一步映射为合成参数。合成在本地由以 RNBO 实现的数字无输入反馈回路引擎完成，经滤波器、延迟与失真调制并针对智能手机扬声器优化，分析级持续计算以 acum 为单位的锐度 (sharpness)，能量越集中于从 0 到 24 的 Bark 刻度高频区涨分越快。位置经 soundworks 共享状态实时同步，由部署于专用无线局域网 (Wireless Local Area Network, WLAN) 的 Node.js 服务器计算距离并触发互依事件，当相对距离进入 30% 至 15% 外围、15% 至 5% 接近与小于 5% 碰撞时分别施加声音调制或随机改写乐器内部参数，报警模式下的碰撞则触发高分破坏性事件并交换双方分数，会话以一方先达目标分结束且界面不提供对方位置视觉信息。整个系统无机器学习训练，合成与分析算法固定冻结，仅共享状态与分数逻辑在线更新，本地实时发声与局域网实时同步共同保证仅凭声音追踪对方。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果。探索性研究在声学中性的空房间与实验室中组织成对参与者背靠背进行完整对局，开始前提供训练模式熟悉操作，对局中禁止观看与交谈以保证互动完全经由系统，结束后结合系统日志与开放评论开展李克特问卷与质性回访。行为层面参与者有效依靠自身设备声音定向并有意调用互动机制达成目标，整体呈现强目标导向并更倾向把系统视为音乐游戏而非乐器，但注意力集中于个体设备与自身声音。对对方声音与全局合声结果关注有限，集体音乐结果的塑造弱于规则驱动。主要代价来自反馈合成的不确定性与碰撞随机改写，意向性控制感被削弱，竞争性计分与分数交换进一步把注意从集体音乐结果拉向奖励与规则。

**适用边界与深读导览：** 结论成立依赖同室共处、专用局域网与自有手机浏览器发声、声学中性且背靠背隔绝视觉交谈、单局先达目标分即止以及参与者多具音乐与实验音乐经验等前提，未覆盖公共演出与观众在场、异质设备与网络抖动、长期参与与创作迁移等场景。想深究锐度定义与互依事件触发逻辑可细读下文系统描述，想核对问卷结构与日志行为解读可细读下文实证与讨论，想复现部署条件与局限可细读下文方法与不足。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：以可测量锐度S公式与30%至15%、15%至5%、小于5%三段距离阈值稳定绑定音色判定与互依事件，逻辑完整可核对。

- 核心优势：保留7次会话日志计数与10项问卷均值标准差，并如实保留对方与全局关注缺失的负结果证据。

- 主要短板：无外部基线与对照组、无消融与显著性检验，仅14人内部描述性比较，无法分离分数交换与约束各自效应。

- 主要短板：未提供时延吞吐等部署成本实测，本地实时发声与局域网实时同步宣称缺乏RTF与硬件规格支撑。

- 主要短板：未发现可验证官方HTTPS资源URL，未说明许可证与文档完整度，日志与问卷原始数据未说明开放。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 38. [视唱时眼睛为何紧贴当前音符：自然乐谱眼动的试点探索](/posts/conference-smc-2026-conference-paper-id-zenodo-24021748-1a00234dfc/)

> 英文题目：*[CHALLENGES FOR EYE\-TRACKING IN NATURALISTIC MUSIC\-READING SETUPS: A PILOT STUDY](/posts/conference-smc-2026-conference-paper-id-zenodo-24021748-1a00234dfc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[人类视觉注意预测](/audio-research-portal/papers/?concept=task.human-visual-attention-prediction)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 6.2/10 | 技术严谨 5.4/10 | 实验充分 4.7/10 | 清晰度 5.6/10 | 影响力 4.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 3.5/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24021748) · [官方 PDF](https://zenodo.org/api/records/24021748/files/Paper_64.pdf/content)

👥 **作者与机构**

- SCHNEIDER, Charlotte：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 语言阅读研究已习惯从大型语料库按词频与长度抽取刺激并控制难度，而音乐阅读研究长期缺乏这类兼顾控制与生态效度的材料。视唱要求被试在持续伴奏下把两行声乐谱面实时解码为歌唱发声，同时维持听觉监控与重奏同步，眼动既反映视觉加工也反映感知与动作协同。既有注视持续时间、注视次数与眼声跨度等多来自语言阅读或被动看谱，其在同步合唱视唱中的解释力未经检验，歌手是否提前读谱以及何种经验塑造扫视策略仍不清楚。

**核心思路与方法架构：** 核心洞察是用风格一致的真实复调材料与持续同步约束还原合唱视唱的时间压力，从而直接检验既有眼动指标是否可用。方法链分四步衔接，第一步建库筛选，从同一风格弥撒语料中计数音符与音节并按音符密度排序，保留原调与高密度片段以保证难度可比与生态效度。第二步呈现与同步视唱，将两行谱面显示于笔记本屏幕并经眼动仪记录注视，管风琴音色伴奏经扬声器播放，被试在短暂预备拍后跟唱并保持同步，全程约一小时并允许试次间校准。第三步逐帧处理注视与嗓音，以暂停后落在音符的首个稳定注视为起点、以音频波形人工判定的嗓音重起为终点计算眼声跨度，并同步统计注视持续时间与注视次数，舍弃受版式干扰的眼跳指标。第四步离线关联经验变量，将三类眼动指标分别对照正式声乐训练与合唱及职业演唱经验做探索性相关分析，全程无模型训练与参数更新，所有判读均为离线事后人工完成。该链条直击根因，以可比的真实材料控制视觉与语言负荷，以同步约束还原纵横双向读谱负荷，以暂停事件的眼声跨度算法避开行切换处的高错误与含混哼唱干扰。

**关键实验与核心代价：** 探索性试点发现歌手整体紧贴当前谱面位置而非大幅提前读谱，与语言阅读中常见的提前注视模式形成反差。定性趋势上正式声乐训练似与更少但稍长的注视相关，而合唱年限与职业演唱经验未显示稳定关联，其中行切换处的眼声跨度因错误集中与哼唱含混无法获得可用值，仅基于歌唱暂停的算法得到可用区间。唯一达到常规显著水平的关联受个别被试驱动，作者已提示谨慎解读，加之小样本与多重比较未校正使结论仅具探索性。原文未提供可核对的关键定量结果，主导代价在于样本有限、同步合唱下的视觉重定向频繁以及眼跳指标因版式操纵而舍弃导致的证据完整性受限。

**适用边界与深读导览：** 结论仅在伴奏合唱视唱、高音符密度与原调保留的高难度、两行谱面显示及恒定光照录音室条件下成立，未覆盖独唱、无伴奏、其他风格时期、大样本或群体同步追踪等场景，亦未验证注视指标与演唱准确性的因果联系。欲深究语料筛选标准、暂停事件眼声跨度算法与经验变量关联的完整含义，可查阅下方方法概述与实验结果对应章节的推导与消融讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：基于1013个片段总库与106个候选摘录按音符数与音节数双计数筛选，形成风格一致的高难度生态刺激集。

- 核心优势：完整报告9组Pearson相关含r、p、95%CI与Fisher z，正负结果并陈且主动提示显著效应受个别被试驱动。

- 主要短板：样本仅14人且9组检验未做多重比较校正，唯一显著关联受2名被试驱动，假阳性风险未量化。

- 主要短板：tempo仅以单拍时长相除校正而未验证假设，且tempo个体化混淆难度，缺乏演唱准确性联合分析。

- 主要短板：正文同时出现Dell G15-5530与Lenovo笔记本却未解释显示设备是否一致，影响设备链条可核对性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 39. [爵士吉他独奏中可移调音程模式的对比挖掘](/posts/conference-smc-2026-conference-paper-id-zenodo-24021833-600668aff1/)

> 英文题目：*[MINING CONTRAST PATTERNS IN JAZZ GUITAR SOLOS](/posts/conference-smc-2026-conference-paper-id-zenodo-24021833-600668aff1/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 5.2/10 | 技术严谨 5.4/10 | 实验充分 5.9/10 | 清晰度 5.0/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24021833) · [官方 PDF](https://zenodo.org/api/records/24021833/files/Paper_65.pdf/content)

👥 **作者与机构**

- EIGENFELDT, Arne：School for the Contemporary Arts, Simon Fraser University, Vancouver, Canada
- CONKLIN, Darrell：Computer Science and Artificial Intelligence, University of the Basque Country EHU, San Sebastian, Spain；IKERBASQUE, Basque Foundation for Science, Bilbao, Spain

📌 **核心摘要**

**问题与瓶颈：** 本研究处理符号化爵士独奏，输入为单声部音符高程序列，输出为以半音计的变长旋律音程模式及其在正负集合中的过表征程度。既有 WJazzD 数据库含 456 首独奏但吉他仅 6 首，萨克斯与小号占一半以上，无法支撑对 5 位吉他手的个体风格比较。文献把贝波普即兴归纳为可移调短乐句的记忆、变化与重组，吉他指板平移使移调比管乐容易，作者据此推测吉他独奏更依赖基于模式的即兴，但缺少移调不变的统计检验。另一困难是统计显著不等于音乐意义，如上行大二度在 Metheny 独奏中达 1.5 倍且 \(p = 1.5e-18\)，却难称具有音乐趣味性，因此需要在显著性之外做音乐学筛选。

**核心思路与方法架构：** 与最接近的 WJazzD 爵士独奏挖掘相比，本文增量是新建 27 首吉他语料并沿用基于 Fisher 精确检验 (Fisher's exact test) 的对比模式挖掘 (contrast pattern mining)，未提出新挖掘算法。具体链路沿单条独奏展开，先对含双音或三音的段落做单声部化，取上方声部或进行最多的声部，Montgomery 的八度段落取高音，再将音高转为半音音程序列，使模式具有移调不变性。挖掘在正集与负集之间比较相对概率，比值即过表征因子 \(\Delta\)，并以 Fisher 精确检验计算 \(p\) 值，按 \(p\) 值排序取前 10 个模式与前 10 个跳跃模式 (jumping pattern)，后者指仅见于正集的模式。全部挖掘为离线符号统计，计数允许多次出现与自重叠，并要求每个模式在正集中至少出现 2 次且分布于至少 2 首独奏，以抑制单首内的偶发重复。作者明确更看重排序而非精确 \(p\) 值，故未做多重假设校正。

**关键实验与核心代价：** 在 27 首共 13440 个音符的吉他语料与 450 首共 196817 个音符的非吉他 WJazzD 子集对比中，原文以过表征因子 \(\Delta\) 与 \(p\) 值为指标，单音重复模式 P0 [0] 在吉他正集中出现 1178 次并分布于 27 首，\(\Delta\) 为 1.7× (\(p = 1.1e-66\))，高于其他乐器负集。同一吉他对比其他乐器设置下，七连重复模式 P8 [0 0 0 0 0 0] 在 8 首中出现 106 次，\(\Delta\) 为 2.8× (\(p = 5.0e-18\))，高于 P0 的 1.7×，表明更长的重复更具吉他特异性。个体层面以各吉他手为正集、其余吉他手为负集，Metheny 下行半音模式 P0 [-1 -1 -1 -1] 在 7 首中出现 79 次，\(\Delta\) 为 12.1× (\(p = 6.9e-21\))，Montgomery 跳跃模式 J0 [0 -1 0 -1] 在 2 首中出现 10 次，\(\Delta\) 为无穷大 (\(p = 2.0e-08\))，其子模式 P2 [-1 0 -1] 的 \(\Delta\) 为 16.2× (\(p = 3.5e-06\))，Hall 大六度跳进 P0 [9] 在 4 首中出现 54 次，\(\Delta\) 为 4.1× (\(p = 1.0e-13\))。阈值设计构成主要稳健性控制，但本文未设人工主观听测，全部证据为符号计数的统计显著性而非感知评价。计算代价方面，原文未提供运行时间、硬件配置或复杂度测量，属免训练的离线挖掘。

**适用边界与深读导览：** 结论成立前提限于 5 位吉他手的 27 首转录、单声部化编辑规则与上述阈值，未覆盖和弦主导独奏、其他时期吉他手与现场演奏变体，也未验证模式在听感或教学中的有效性。后续深读可对照下方方法概述查语料编辑与挖掘公式含义，对照实验结果查表 2 模式的计数、分布与 \(p\) 值，并注意跳跃模式对负集规模的敏感性。论文提出未来比较 Metheny 与 John Scofield 及 Michael Brecker，有助于判断半音化究竟是吉他特性还是个人风格延续。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在27首吉他与450首非吉他公开对照上完整报告计数分布倍数与p值，吉他重复音证据可核对。

- 核心优势：采用半音音程序列实现移调不变表示，并以至少2次且分布于至少2首的门限抑制单首偶发。

- 主要短板：未做多重假设校正且单声部化依赖主观取舍，未给出自动化规则与站点清单影响严密性。

- 主要短板：Montgomery装饰音计数与Green分solo计数与表2总数存在字面算术出入且原文未解释。

- 主要短板：每位吉他手仅4至10首且无人工听测与独立测试划分，结论限于转录符号分布。

🔗 **开源资源**

- 论文所列链接：<https://tinyurl.com/ykuv2ee7> → <https://www.dropbox.com/scl/fi/c3z1gvxtms3wpmdnrvztu/Jazz_guitar_transcription_midi_files.zip?rlkey=u72fgex8p36f2tjs6pl8yr8d7&dl=0> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 40. [准自主吉他如何用反馈延音与电机调弦实现长时间无人值守演奏](/posts/conference-smc-2026-conference-paper-id-zenodo-24022100-8c50dead19/)

> 英文题目：*[CHELYS SONORUM: A QUASI\-AUTONOMOUS GUITAR](/posts/conference-smc-2026-conference-paper-id-zenodo-24022100-8c50dead19/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 5.8/10 | 技术严谨 6.6/10 | 实验充分 4.6/10 | 清晰度 7.0/10 | 影响力 4.3/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24022100) · [官方 PDF](https://zenodo.org/api/records/24022100/files/Paper_78.pdf/content)

👥 **作者与机构**

- DIANA, Guglielmo：Conservatorio Statale di Musica ”Giuseppe Verdi” di Torino, Turin, Italy

📌 **核心摘要**

**问题与瓶颈：** 输入为改制自受损闲置 Yamaha RGX121Z 电吉他的 6 根琴弦振动与六通道电磁拾音信号，输出为经电磁激励维持的自共振声流与电机调弦后的连续演化声音。现有路线存在结构性断裂，移动式 E-Bow 无法固定并行维持多弦，商用 Sustainer 只维持延音而不控制张力，机器人吉他常将演奏与调音割裂，而固定拾音位置会压制特定模态，并在系统锁定高次谐波时使基频估计失稳，难以实现长期自主演化。

**核心思路与方法架构：** 核心洞察是把电磁自共振、描述符分析与电机调弦闭合成慢速演化的准自主环路，让反馈维持发声、分析决定滤波与调弦、调弦反过来扰动反馈，从而直击延音与调音割裂及高次谐波锁定的根因。第一步做六弦并行维持，每弦配独立拾音-激励对，拾音约 6500 匝 42 AWG 线、激励约 450 匝 32 AWG 线并辅以 Neodymium 磁体增强耦合，ABS 支架耐热至约 100 ℃ 并经浸蜡抑制话筒效应，6 路 5 W LM386 放大器以 9 V DC 2 A 供电并工作于约三分之一量程，经 DB25 连接驱动琴弦自共振。第二步做响度、音高与频谱描述，HPS 谱域重合经 fluid.pitch~ 估计基频以容忍上谐波强于基波，配合 2 kHz 低通、2048 个采样点窗与 50% 重叠降低高频干扰，对最近 250 次估计取众数并以 fluid.ampgate~ 在静音段暂停分析，响度以 LUFS 度量开合 lores~ 共振低通以凸显基波或高次谐波。第三步做张力控制，Max 以 M D SSS 五位 ASCII 帧经串口发往 Arduino 并由 TB6612FNG 输出 PWM，速度为 0 - 255 且以 coll 对象存储上下限防过紧或过松，系统无训练与参数更新，延迟因无人实时演奏而不关键。第四步以约 60 首流行 riff 的 chroma 与 HPCP 库计算形状相似距离并分配弦序与空间化，以文化负载片段持续打破稳态。

**关键实验与核心代价：** 主评估为 To Listen To 2025 委约的装置 I’ve Used to Play It，配置 Antelope Orion 32 音频接口与 6 台 Genelec 8040 扬声器，原文未提供可核对的关键定量结果，无基线对照、无统计检验、无消融比较。在近两周、每日约 4 小时运行中，拾音器未达临界温度，琴弦未松脱至脱离固定，仅更换 2 个调音转接头并在搭建期断裂 1 根 .009 高音 E 弦。语料库约 60 个流行 riff 片段在 chroma 距离驱动下仅起扰动触发作用，因反馈锁定高次谐波导致基频不稳，源材料多不可辨。未开展人工主观听测，也未报告 UTMOS / DNSMOS / NISQA 等神经代理指标。主要代价为电机转接件磨损、断弦风险与对外部 Mac Pro 的依赖。

**适用边界与深读导览：** 结论仅在无人值守画廊装置、单开关上电与长期无人时自动挂起等约束下成立，未覆盖精确音准控制、鲁棒基频跟踪或嵌入式便携部署。文中提及官方页面与 YouTube 宣传视频但未给出可核对链接，不宜据此推断听感。深究弦模态压制推导可查方法概述中公式说明，硬件选型与部署细节可查实验结果与细节详述对应表格与参数段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：六弦独立拾音-激励对配6500匝拾音与450匝激励及耐热浸蜡结构，硬件选型细节完整可核对。

- 核心优势：基于HPS谱域重合与250次投票平滑的基频估计链路结合弦模态压制公式，论述自洽并承认非线性边界。

- 核心优势：在画廊近两周每日约4小时无人值守运行中完整记录高温、松脱、转接头更换与断弦等稳定性观察。

- 主要短板：主评估无受控基准、无对照方法、无统计检验与无消融比较，且无任何可核对的性能指标数值。

- 主要短板：连续反馈锁定高次谐波导致基频估计失稳，源材料多仅部分可辨甚至不可辨，核心分析链路失效未量化。

- 主要短板：未报告RTF、算法前瞻、延迟与功耗实测且依赖外部Mac Pro，实时调弦仅属口头声称无实测支撑。

🔗 **开源资源**

- 论文所列链接：<https://github.com/bachfamily/dada> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 41. [人机共创电声音乐的数据从哪来：一次黑盒四重奏演出的关键数据案例解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24022427-c053953b84/)

> 英文题目：*[A CRITICAL DATA CASE STUDY IN HUMAN\-MACHINE CO\-CREATION OF ELECTRO\-ACOUSTIC MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24022427-c053953b84/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 6.3/10 | 技术严谨 5.6/10 | 实验充分 4.8/10 | 清晰度 6.9/10 | 影响力 5.0/10 | 开源 1.5/10 | 可复现 3.8/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24022427) · [官方 PDF](https://zenodo.org/api/records/24022427/files/Paper_83.pdf/content)

👥 **作者与机构**

- FLEXER, Arthur：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本研究对象是 2024 年 9 月奥地利格拉茨 Black Box Music 音乐会上 4 件电声乐器所用数据的来源、处理与合规方式，核心问题是直接使用数据者的动机与法律伦理遭遇难以从文献推断。既有最大规模审计由 Morreale 等完成，覆盖 2013 年至 2022 年 ISMIR 的 121 篇论文与 116 个数据集，发现约 40% 为在线爬取，另约 20% 为复用已有数据，仅约 15% 由乐手演奏或创作，116 个中仅 3 个获明确许可，仅 4 个包含伦理声明，劳动者贡献被系统性遮蔽。该审计聚焦古典与流行等商业导向音乐，缺少对实验电声场景中制作者本人的访谈证据，难以解释艺术决策如何塑造数据遭遇。

**核心思路与方法架构：** 与文献审计基线相比，本文保留其 6 条负责任数据建议作为框架，改动是将数据集描述分析替换为对 4 位乐器制作者的直接结构化专家访谈，并聚焦实验电声人机共创。作者据此设计 12 个问题，覆盖数据内容、来源建档、乐手参与、自用与外部数据动因、生成记录、公开、预期用途、许可、原始意图一致性、法律与伦理认知及伦理讨论。4 件乐器分别为 A Castelló 的旧收音机与磁带机组合，B Döttlinger 基于机器聆听导航样本库的级联合成 (concatenative synthesis) 系统，C Grill 基于 RAVE 自编码器 (autoencoder) 的 wheel.ts 人声模型与 MIDI 控制器潜空间 (latent space) 调制乐器，D Lechner 的 FM 广播传输数字仿真装置，音乐会有意让制作者演奏他人乐器以强化黑箱不透明性。访谈于 2026 年 2 月 23 日在大学研讨室进行，全程录音并获知情同意，引文由访谈者译为英文，约 24 分钟四重奏演出视频可公开查阅。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，本研究为定性访谈而非对照实验，主发现是 4 件乐器均混合使用自录与外部来源，均未在伴随论文中充分记录来源，其中 Grill 提供的下载链接已失效，均未实质公开数据，外部声音除直接合作者外基本未获许可。艺术家清楚法律风险但以艺术遮蔽缓解，Castelló 承认存在可辨认的 Elvis 与 ABBA 片段，Döttlinger 称输出以不足 1 秒的颗粒发声使原声难辨认，Lechner 所用约 5 分钟材料含 Scientology 广告语料，其可辨认度随仿真接收质量变化且从未独奏，Grill 则推测权利已澄清但也怀疑下架与纠纷有关。伦理上对合作者数据无异议，对外部数据分别以超级明星已属文化共有、合作未失控、质疑版权法或对方不会在意辩护。本研究为免训练访谈工作，未训练模型且未报告训练、推理或部署成本，也未开展听测评测。

**适用边界与深读导览：** 结论仅成立于单场音乐会 4 人协作、熟人信任关系、德语访谈转译及回忆性陈述条件下，Lechner 记不清下载出处、Grill 记不清模型细节等记忆缺口限制了来源精度，不可推广至商业音乐生成或一般实验实践。小数据控制以不公开为代价，Q5 至 Q7 因无公开数据而不适用，作者建议未来可省略。深究 12 问逐项回答与结论讨论可查阅下文方法概述和架构、实验结果及局限与问题章节，并可对照公开演出视频理解声音形态。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：将6条负责任数据建议转写为12问结构化访谈，实现4位制作者自述与逐题可比对照。

- 核心优势：完整保留4行否定性证据，呈现自有与外部混用、低建档低许可共性与艺术辩护差异。

- 主要短板：访谈者与受访者相识多年，德语引文由访谈者自译无独立核校，叠加记不清出处等回忆缺口。

- 主要短板：无基线对照与统计检验，未开展任何主客观听测，仅凭4人回溯性陈述支撑结论。

🔗 **开源资源**

- 论文所列链接：<https://github.com/Sma1033/amgdatasetethics> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 42. [从空间化到空间结构：电声作曲中可迁移的空间语法](/posts/conference-smc-2026-conference-paper-id-zenodo-24022547-57d150042f/)

> 英文题目：*[FROM SPATIALIZATION TO SPATIAL STRUCTURE: A SPATIAL GRAMMAR FOR ELECTROACOUSTIC COMPOSITION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022547-57d150042f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[空间音频渲染](/audio-research-portal/papers/?concept=task.spatial-rendering)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)
- **科学主题**：[空间音频](/audio-research-portal/papers/?concept=scientific_topic.spatial-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 6.2/10 | 技术严谨 5.5/10 | 实验充分 2.8/10 | 清晰度 6.9/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 3.8/10 | 工程/实践 2.5/10

排名：后50% | 文档类型：理论研究

会议来源：[官方记录](https://zenodo.org/records/24022547) · [官方 PDF](https://zenodo.org/api/records/24022547/files/Paper_88.pdf/content)

👥 **作者与机构**

- PAVIA, Marcela：Conservatorio di Musica Umberto Giordano, Foggia, Italy

📌 **核心摘要**

**问题与瓶颈：** 电声作曲以多通道扬声器系统、Ambisonics 与波场合成（Wave Field Synthesis, WFS）等渲染技术组织声音的空间分布与运动，输入为声音对象及其合成变换链路，输出为特定扬声器布局下的可听声场。现有主流做法把空间化当作声音处理之后的渲染环节，直接在某一系统内设计位置与轨迹，因而空间决策与该系统的坐标系、扬声器分布及重建原理深度绑定。当作品从波场合成环境迁移到 8 通道等离散扬声器配置时，连续声场重建退化为扬声器间的幅度分配，空间连续性、定位精度与参数几何关系难以保持，原有空间结构失去可移植性，根源在于结构表示与渲染实现未分离。

**核心思路与方法架构：** 与空间化跟随声音处理的最接近传统模型相比，本文的实质增量是把空间参数前移为驱动声音生成与变换的作曲要素，并以空间语法把参数变换何时获得结构意义显式化，其余声音合成与处理链路保持不变。以作品 Risonanze 开篇为例，单个主声音对象与共鸣体轨迹在 WFS Collider 嵌套功能结构中由位置、运动、宽度与扩散等对象线索，以及扩展、包围与环绕等声场线索共同描述，轨迹分叉先形成可界定的空间手势，再把声场从整合统一重组为外化复数，并通过持续、调制、断裂与叠置等句法过程参与段落划分。该过程为离线作曲约束，原文未披露采样率等音频实现参数，本文无机器学习训练故不涉及训练计算。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，未报告原波场合成版本与 8 通道改编版之间的任何指标对照数值，也未开展人工主观听测或神经代理指标评测，评估仅通过作曲使用判断功能组织是否在音乐形式中保持成立。作者以开篇共鸣体轨迹与主对象轨迹渐进分叉为例，称两种渲染下从整合统一到外化复数的功能重组保持对应，但承认参数精确实现已经改变。主要代价是翻译链路仍需多步手工操作，WFS Collider 导出的 `.wfspath` 轨迹经中间 CSV 再由数字音频工作站 Reaper 中 Lua 脚本重建为多通道控制，且基于矢量基幅度声像定位（Vector Base Amplitude Panning, VBAP）的近似无法保留波前物理重建的连续性与精度。

**适用边界与深读导览：** 结论仅在以轨迹为主要空间表征、且以功能对应而非参数精确复现为成功标准的作曲场景下成立，未覆盖更多渲染系统的实测迁移，未验证听者感知的等价性，也未实现自动渲染转换与实时部署，文中亦未提及可试听的音频演示页。欲深究四层次定义与相互作用可查阅第 3 节及图 2，欲复现轨迹导出与重建链路可查阅第 4 节及图 3，并对照 Risonanze 从波场合成到 8 通道的改编讨论理解功能保持的判断依据。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（理论研究）：创新 26% · 严谨 30% · 实验 12% · 清晰 12% · 影响 14% · 复现 6% · 工程 0%（开源上限加分 +0.2）

- 核心优势：四层次空间语法定义明确且强调相互依存，手势被赋予主动中介地位而非仅作结构终端产物。

- 核心优势：清晰辨析WFS波前物理重建与VBAP幅度分配原理差异，并给出.wfspath经CSV到Reaper重建的中间表示链路。

- 主要短板：全文无可核对定量结果与双方指标对照，既无人工主观听测也无神经代理指标，单实例作曲观察不足以支撑可移植结论。

- 主要短板：功能保持判据缺少操作化显著性标准，单部作品开篇实例不足以支撑跨风格跨系统泛化，且WFS嵌套结构或引入新的隐性系统偏置。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 43. [转盘选曲与机器人指法结合的混合萨克斯演出系统](/posts/conference-smc-2026-conference-paper-id-zenodo-24022810-c5119a2202/)

> 英文题目：*[INTERACTIVE MELODY GENERATION AND ROBOTIC SAXOPHONE PERFORMANCE: THE ROBOSAX MELODY SLOT MACHINE](/posts/conference-smc-2026-conference-paper-id-zenodo-24022810-c5119a2202/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 5.6/10 | 技术严谨 6.5/10 | 实验充分 5.2/10 | 清晰度 5.5/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24022810) · [官方 PDF](https://zenodo.org/api/records/24022810/files/Paper_106.pdf/content)

👥 **作者与机构**

- HAMANAKA, Masatoshi：RIKEN, Kyoto, Japan
- KOUTAKI, Gou：Kumamoto University, Japan

📌 **核心摘要**

**问题与瓶颈：** 非专业用户参与作曲与管乐演奏需同时跨越乐理知识、记谱识读与身体技巧三重门槛，其中萨克斯要求吹气、吐音与复杂指法精确协同，常规练习难以快速进入。已有算法作曲多停留在符号生成或屏幕试听，机器人乐器多追求全自动精度或超人技巧，两者在可访问创作与具身吹奏之间缺少同一回路连接。本文面向该断点，试图让无指法基础者也能选择结构合理的旋律并以真实管体发声。

**核心思路与方法架构：** 与最接近的独立旋律变形或独立机器人指法基线相比，实质增量是把预计算的结构保持变体浏览、MIDI 传输与半自动指法执行固定为同一分工回路，保留人工吹气与吐音。调性音乐生成理论（Generative Theory of Tonal Music， GTTM）提供层级结构表示，时间跨度树（time-span tree）表达音符相对结构重要性，约简低层分支而保留结构音。沿单条乐句看，用户在 iPad 平板转盘界面旋转浏览预先生成的旋律候选并选中其一，该乐句转为 MIDI 消息，经 M5Stack 微控制器与 Servo2 模块以 I2C 通信并输出 PWM 信号，驱动 19 台 AGFRC A20BHS 伺服电机经细线牵拉对应按键，完成约 32 个半音约两个半八度的指法，演奏者同步供气与吐音形成混合发声，播放中仍可继续选曲实现实时共同创作，同管线可分声部分发高音、中音、次中音与上低音四种 RoboSax 组成合奏。

**关键实验与核心代价：** 在以 240 Hz 高速相机测量原型中音萨克斯闭键时间的评测中，以有经验演奏者同动作测量为最强可比基线，原文指标名为操作速度（operating speed，单位 ms），机器人平均值为 32.3 ms，低于人工基线的 46.9 ms，其中 Oct 键双方同为 29.2 ms，其余各键机器人均更快，原文文字称每个键更快与该同值存在字面出入。声学对比在跟随节拍器录音下显示两者波形与恒 Q 变换（Constant-Q transform）大体相似，机器人泛音更强，作者推测与附加金属框架改变声学特性有关。10 人小规模听测在给人工录音加入类似机械噪声后，正确辨认人工、机器人与无差异分别为 4 人、3 人与 3 人，偏好人工、机器人与无差异分别为 2 人、7 人与 1 人，作者明确声明不具统计推广力。2 名无萨克斯经验且不识谱的学生经 30 分钟吹奏介绍后可演奏简单曲调，7 名大学管乐团成员经 2024 年 3 月至 2025 年 3 月月度合奏与 2024 年 11 月公开演出验证了可行性，但暴露了呼吸与键动作时延、合奏中难以操作图形界面与负重疲劳等代价。

**适用边界与深读导览：** 结论仅在单演奏者单曲目、10 人听测与定性用例条件下成立，不支持机器人指法普遍提升演奏质量的推广，且用户只能从预计算集合中选择而不能实时细改单个音符，也不替代需协调呼吸与指法的常规训练，实际演出依赖时延补偿、纸谱提示、支架与单耳节拍监听等配套。欲深究层级约简如何保留结构音、线驱指法与电压权衡及三类用例的失效与改进，可查阅下方方法概述和架构、实验结果与局限与问题对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：将GTTM时间跨度树约简浏览、MIDI传输与19台伺服线驱指法固定为保留人工吹气吐音的同一分工回路。

- 核心优势：以240Hz高速相机实测8键闭键时间并以同动作有经验演奏者为基线，给出机器人32.3ms与人工46.9ms可核对均值。

- 核心优势：以7名乐团成员一年月度SATB合奏与公开演出及零基础学生定性用例验证了混合演奏可行性。

- 主要短板：宣称实时重塑与实时驱动却未测量从选曲到按键执行的端到端时延与RTF，仅有单键闭合速度支撑。

- 主要短板：多组件系统未提供直接消融对照，且测速仅1名演奏者、听测仅10人，作者明确声明不具统计推广力。

- 主要短板：正文称每个键更快但表1中Oct键双方同为29.2ms，存在表文数字字面矛盾，应以除Oct同值外其余更快为准。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 44. [以协商求共存：发声智能体如何学习寻找声学生态位](/posts/conference-smc-2026-conference-paper-id-zenodo-24024953-b752054314/)

> 英文题目：*[CONVERSING FOR COEXISTENCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24024953-b752054314/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)；[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 5.6/10 | 技术严谨 6.1/10 | 实验充分 4.8/10 | 清晰度 6.8/10 | 影响力 5.0/10 | 开源 1.5/10 | 可复现 4.2/10 | 工程/实践 4.6/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24024953) · [官方 PDF](https://zenodo.org/api/records/24024953/files/Paper_214.pdf/content)

👥 **作者与机构**

- LECHNER, Patrik：机构信息未能从会议 PDF 纯文本可靠映射
- DÖTTLINGER, Marco：机构信息未能从会议 PDF 纯文本可靠映射
- GRILL, Thomas：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文研究共享声场中的多智能体共存式声音交互，输入为环境话筒拾取的混合声与观众声响，输出为各扬声器智能体的持续合成声，目标是在无固定曲式下维持可区分的声学生态位。现有音乐用强化学习多在符号层 MIDI 上优化或以人类反馈对齐文本贴合度与审美目标，其奖励隐含收敛到单一目标，难以解释去中心化聆听与相互避让中的动态非平衡。作者将声学生态位假说转写为技术与美学组织原则，指出当声场饱和时智能体须退让、变形或重塑行为，否则将被掩蔽或抹除。

**核心思路与方法架构：** 与审美对齐式强化学习路线相比，本文保留通用 Gymnasium 接口与 stable-baselines 系列的 A2C 优化器，改动在于把奖励函数与特征提取本身当作作曲行为，以增大自身与环境特征距离驱动生态位分化，并以 OSC 封装为可接入常见声音艺术工作流的轻量工具。沿单条环境声 \(x(t)\) 追踪，时域特征模块 \(F(x)\) 提取均方根能量、过零率与谱质心 3 维向量，自身合成声 \(y(t)\) 经同一模块得到 \(F(y)\)，二者拼接为观测向量，奖励模块 \(R(\vec{o})\) 计算二者欧氏距离并对极端动作施加小惩罚与缩放。Python 侧 RL OSC 工具经用户数据报协议（User Datagram Protocol, UDP）/ OSC 接收观测与奖励并回送动作，动作直接改变合成器参数，初步丰富引擎为窄脉冲方波振荡器驱动 3 路并联共振器共 8 个可控参数，A2C 在运行中实时学习，整体为实时在线交互而非离线渲染。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，未报告语音或音频客观指标与人工主观听测对照，仅以频谱图定性展示 2 个智能体在真实空间与简化仿真中的行为。图 1 给出 7 秒双智能体交互谱例，可见较复杂的频谱移动与滑音，简化白噪声加带通单频控制实验中 1 个智能体趋于极低频而另 1 个频繁重启并偏向高频，最终进入分离后不再继续优化的稳态。加入 8 kHz 处 3 阶高通滤波白噪声后，系统稳定耗时增加并整体趋向低频，仅在更窄范围内保持分离，构成唯一的干扰对照。主导现象来自距离奖励驱动的分离趋势，代价是极简时域特征与欧氏距离仅为生态位分化的最小代理，作者明言只能示意协商与社会性而无法准确建模，且未披露训练、推理延迟或吞吐实测。

**适用边界与深读导览：** 结论成立依赖特定房间混响、观众参与与现场噪声构成的在地反馈环，每次展演均不可完全复制，轻量时域特征与 8 参数合成限制了手势表达，未覆盖多于 2 个智能体、大规模长时间运行与外部强噪声下的稳定性。研究目录展览页提供当前音频示例，可对照试听分离与趋低频现象，但原文未附可核对的听感评分。欲深究智能体数据流与奖励定义可查下方方法概述和架构中观测与奖励部分，欲核对简化与加噪对照可查实验结果中对图 1 与图 4 的说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：已提供Max/MSP原型仓库与RL OSC工具仓库两份Zenodo存档及Research Catalogue音频示例与现场演示页，形成可接入常见艺术工作流的轻量脚手架。

- 核心优势：基于Gymnasium标准接口扩展自定义奖励与多智能体训练并经UDP/OSC桥接合成与特征提取，单智能体数据流与合成结构披露完整，链路清晰可核对。

- 主要短板：未报告客观声学指标与人工主观听测对照，未对比强基线与统计检验，仅7秒谱图定性展示与单一加噪干扰对照，基线消融与验证严重不足。

- 主要短板：宣称实时轻量Raspberry Pi部署却未披露训练推理延迟吞吐显存功耗实测，实时主张与工程验证脱节。

- 主要短板：奖励缩放与极端惩罚权重、学习率与智能体速度、采样率窗口与A2C网络结构等关键训练复现配置均未说明，复现缺口较大。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 45. [深度轮廓如何变成波表音色：Vigil 17 嵌入式实时声景解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025103-da568d043e/)

> 英文题目：*[VIGIL 17: EMBEDDED MONOCULAR DEPTH ESTIMATION AND GRADIENT SONIFICATION IN SITE\-SPECIFIC PRACTICE](/posts/conference-smc-2026-conference-paper-id-zenodo-24025103-da568d043e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[深度估计](/audio-research-portal/papers/?concept=task.depth-estimation)；[数据声化](/audio-research-portal/papers/?concept=task.sonification)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[端侧运行](/audio-research-portal/papers/?concept=setting.on-device)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 6.3/10 | 技术严谨 5.2/10 | 实验充分 4.8/10 | 清晰度 5.5/10 | 影响力 4.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 6.0/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24025103) · [官方 PDF](https://zenodo.org/api/records/24025103/files/Paper_223.pdf/content)

👥 **作者与机构**

- MANZ, Daniel：机构信息未能从会议 PDF 纯文本可靠映射
- HEARN, Daniel：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 深度刻画观察者与环境的几何关系，是导航与空间推理的基础信号，现有视觉听觉感觉替代 (Sensory Substitution of Vision by Audition，SSVA) 多将原始距离直接转写为音高、强度或声像，依赖专用深度硬件或逐像素扫描，在非结构化户外难以部署，且对轮廓与边界等空间结构线索表达不足。深度学习单目深度估计 (Monocular Depth Estimation，MDE) 虽可从单相机提取深度，但在嵌入式端侧实现连续稳定的深度流与声音调制仍受算力与稳定性制约。同时，深度作为程序化作曲与场域声音艺术的材质仍少被挖掘，如何在实时约束下提取可听的空间结构并形成可演化的声音景，构成核心瓶颈。

**核心思路与方法架构：** 本文核心直觉是将映射对象由原始深度值改为深度梯度轮廓，以轮廓位移直接驱动波表几何，从而突出等距面交界而非绝对远近。单帧处理沿同一相机画面展开，SC-DepthV3 在端侧输出深度矩阵，经积累率为 α = 0.05 的指数滑动平均背景建模与中值滤波分离前景残差，再经 Sobel 算子与 5 × 5 高斯核平滑得到梯度图。系统按列取梯度最大值并经现场标定阈值保持或更新形成轮廓，再经宽度为 k = 15 的均匀核空间平滑与系数为 β = 0.3 的帧间指数滑动平均得到稳定轮廓，并与正弦基底及 Tukey 窗加权叠加后归一化，经 OSC 发送至 SuperCollider 波表引擎。整个管线在 Raspberry Pi 5 与 HAILO 加速上在线流式运行，未做模型微调，仅做端侧推理与随流更新，直击轮廓缺失与嵌入式实时性两处根因。

**关键实验与核心代价：** 系统在户外电气箱点位做公开短时部署，通过 WebSocket 将深度可视化与音频回传至浏览器同步呈现，并提供放慢摘录演示以对照观察映射关系。主导收益来自梯度轮廓映射，呈现出弦乐式的连续颤动质感，但作者承认深度到声音的映射可读性模糊，不完美深度被接纳为美学伪影，在助听场景则会构成信号退化。原文未提供可核对的关键定量结果，部署依赖稳定供电与热点网络，行人驻留有限且环境干扰未系统对照，无法外推为导航有效性。

**适用边界与深读导览：** 结论成立依赖日间户外固定视角、现场标定阈值与持续网络连接，夜间、强逆光、恶劣天气、大客流遮挡及长时间无人值守部署均未验证，助听所需的精度与可读性约束亦未覆盖。欲深究前景分离与轮廓稳定公式可查下文方法中连续公式推导，欲复现嵌入式管线与合成联动可查系统架构与声音合成小节，欲理解生态隐喻与失败权衡可查讨论与结论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：给出从深度矩阵经α=0.05背景建模、Sobel梯度与k=15平滑到Tukey加权波表叠加的完整连续公式链路。

- 核心优势：在同一Raspberry Pi 5约束下对比报告Depth Anything V2约1至2fps与部署系统约27fps及续航差异。

- 核心优势：以32缓冲环、20Hz读头回报与4缓冲安全裕量隔离读写冲突，并集成8路失谐与双路WebSocket同步回传。

- 主要短板：无公开数据集划分与对照基线，未组织任何MOS/CMOS/ABX听测亦未报告代理指标，映射优劣无法核对。

- 主要短板：仅依赖单站点日间固定视角单次约1小时15分钟部署，夜间逆光雨雾大客流遮挡与长期值守均未验证。

- 主要短板：现场标定阈值τ等具体取值缺失且式(6)排版残缺致s(x)不可辨认，关键符号与配置缺失影响核对复现。

🔗 **开源资源**

- 论文所列链接：<https://github.com/danhearn/vigil-17-app> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 46. [室内空间音频与全景视频的可视化工具箱解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025268-dd70c42cb4/)

> 英文题目：*[AMBIVIZ: A PYTHON TOOLBOX FOR AMBISONIC AUDIO AND 360\-DEGREE VIDEO VISUALIZATION](/posts/conference-smc-2026-conference-paper-id-zenodo-24025268-dd70c42cb4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.3/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 3.8/10 | 清晰度 7.0/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24025268) · [官方 PDF](https://zenodo.org/api/records/24025268/files/Paper_244.pdf/content)

👥 **作者与机构**

- GUO, Jinyue：机构信息未能从会议 PDF 纯文本可靠映射
- RIAZ, Maham：机构信息未能从会议 PDF 纯文本可靠映射
- JENSENIUS, Alexander Refsum：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 近年 Ambisonic 环绕声空间音频与 360 度视频被用于沉浸式艺术、城市规划与多模态机器学习，研究者常需概览大量或长时外场录音。商用数字音频工作站 (digital audio workstation, DAW) 插件如 IEM 套件 EnergyVisualizer 与 ab Advanced Visualiser HOA 虽专业准确，却缺乏编程接口，难以调参、落盘输出与批量处理数据集。Python 生态中 librosa 与 torchaudio 擅长时间频谱分析与 GPU 批量特征提取，却不支持 Ambisonic 输入与空间可视化，且现有可视化难以刻画静态室内环境。

**核心思路与方法架构：** 与最接近的分散研究脚本相比，Ambiviz 的实质增量在于把 Morgado 等人提出的音频能量图 (audio energy map, AEM) 代码形式化为简单函数接口，保留球谐解码原理，增加 PyTorch GPU 张量加速、matplotlib 后端可改样式与音视频同步裁剪参数，并新增面向室内环境的指向源与环境声可视化。输入为 Ambisonic 音频文件与可选 360 度视频，处理经 torchaudio 与 MGT-Python 载入为 torch.Tensor，核心解码矩阵亦改为张量以支持 GPU，输出为叠加全景图像的能量图视频、角度图与指向图。AEM 先在方位角 -180 度至 178 度与俯仰角 -90 度至 90 度上以可调步长取向，对每方向以球谐分量加权合成波形，再做滑动均方根得到能量，角度图 (anglegram) 对每帧取能量最大方向形成时间序列，指向图 (directogram) 取水平面能量并按每 5 度分箱累加各帧最大方向能量。gpu 布尔开关控制是否使用 GPU，verbose 开关控制进度条或完全静默以利大批量处理。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果。论文以定性图展示功能，图 1 为叠加等距柱状全景图的能量图视频帧，红色高能量区位于白色抽屉附近声源处，并附全向通道音频，图 2 为人物绕话筒转圈发声的角度图，上方方位角显示水平位移而下方俯仰角保持水平稳定。图 3 为 3 个房间各 10 分钟环境声的指向图，SS#001 能量分散而 SS#051 与 SS#126 指向特定角度，图 4 将指向图与站立者微晃动捕捉结合，图 5 以动捕真值评估 Zoom H3-VR 的空间精度并显示误差。论文未设置可比基线对照，未报告参数量、显存、RTF 或推理时延，也未开展人工主观听测或 UTMOS、DNSMOS 等神经代理指标评测，故收益主要体现为流程可用性而非性能数字，代价未量化。

**适用边界与深读导览：** 结论成立前提为拥有 Ambisonic 录音与可选 360 度视频的室内声景分析或机器学习特征需求，目前仅 aem() 函数支持高阶 Ambisonics (higher-order Ambisonics, HOA)，GoPro MAX 近似 Ambisonic 流、Soundfield SPS200 一阶与 ZYLIA ZM-1 高阶话筒支持及球体旋转等仍在计划中。未覆盖场景包括异设备音视频同步误差量化、大规模长时高保真多通道文件的鲁棒性与性能边界。欲深究滑动均方根与球谐解码公式可查下方方法概述和架构中 AEM 三步与角度图、指向图推导，欲对照室内比较与设备评估实例可查实验结果中图 3 至图 5 说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：将球谐解码与滑动均方根能量计算形式化为aem等简单函数接口，并改为PyTorch GPU张量支持批量处理。

- 核心优势：提供能量图叠加全景视频、角度图与指向图三类可视化，给出完整公式与matplotlib可改样式及音视频同步裁剪参数。

- 核心优势：工具箱源码经GitHub链接验证可达HTTP200，采用uv与ruff及GitHub Actions保证跨平台可获取性。

- 主要短板：全文无可核对定量结果，未设与IEM等插件基线对比，无消融统计检验与主客观听测支撑。

- 主要短板：声称GPU加速应对小时级多通道文件却未报告加速比、内存占用、RTF或处理耗时等实测。

- 主要短板：目前仅aem支持高阶Ambisonics，角度图指向图高阶支持未说明，依赖版本与示例数据未公开。

🔗 **开源资源**

- 论文所列链接：<https://github.com/fisheggg/ambiviz> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 47. [为游荡的头脑与笨拙的双手编程音乐演奏乐器](/posts/conference-smc-2026-conference-paper-id-zenodo-24022732-88e80016da/)

> 英文题目：*[PROGRAMMING A MUSIC PERFORMANCE INSTRUMENT FOR A WANDERING MIND AND CLUMSY HANDS](/posts/conference-smc-2026-conference-paper-id-zenodo-24022732-88e80016da/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.2/10** | 创新 6.3/10 | 技术严谨 5.3/10 | 实验充分 4.8/10 | 清晰度 6.8/10 | 影响力 4.6/10 | 开源 0.0/10 | 可复现 4.0/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24022732) · [官方 PDF](https://zenodo.org/api/records/24022732/files/Paper_98.pdf/content)

👥 **作者与机构**

- Drecourt, Jean\-Philippe：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 传统乐器要求毫米与毫秒级精度，需经数千次重复同一曲目才能稳定演奏，这对平均灵巧度与注意力易游移的人构成双重约束。电声音乐常用的固定媒介加现场空间化模式，把具体声音锁死在作品里，现场只剩扩散控制，难以把声音本身带入即兴。数字乐器虽可重写程序，却可能把设计者的音乐观冻入代码，产生表现闭合，而界面与声源分离又让映射成为额外变量，机器中介越深，身体参与与风险选择越弱，按下播放键不构成表演。论文面对的输入是演奏者经 MIDI 控制器发出的手势与城市田野录音等具体声音素材，期望输出是可即兴塑形的现场立体声，根因在于一阶控制直接触发单个事件，精度要求与习得所需的稳定线索与反馈重复条件都落在模糊身体之外。

**核心思路与方法架构：** 与保留身体学徒制的手势乐器不同，论文的增量是反转适应方向，用身体已熟悉的标准 MIDI 控制器打开无界声音空间，把人的作用上移到塑形声音涌现条件的二阶控制。以渡口金属浮筒轰鸣一段长事件样本为例，它先进入 16 组采样器库中的一组，随机定时器按泊松计数交替抽取快慢事件数，再经伯努利门按密度旋钮设定的通过比例决定实际触发，演奏者拧动只改变节奏疏密而无法指定下一击时刻。触发的声音经路由矩阵选择性送入 8 个插件槽组成的效果库，如共振带通与混响互馈走向饱和高潮，再经每声源增益的输出混音器求和与母带链输出，演奏者只碰 MIDI 控制器并靠聆听闭环。近 200 个采样与效果参数加 24 路混音推子无法一一映射，MIDI 虚拟化让同一物理旋钮按频率、共振、时间常数、饱和等类别恒定对应抽象音乐动作，随曲式切换所指采样器与效果器，Max/MSP 全程只接受 MIDI，不碰键盘鼠标。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，没有对照基线的基准数据集、声学指标对照表与人工主观听测，也无神经代理指标，无法写出双方数值与高低方向，本文无模型训练过程，故无训练计算代价可报告，现场为实时人机交互但未报告块大小、延迟与 CPU 负载。定性证据来自约 2 年的独奏与合奏实践，以 Barreiro Improvised 为主线，用 Barreiro 城市场域录音与鼓、嗓音和发声物体对话，项目获选 2024 年 OUT.RA 创作资助，另有一段独奏演出视频可对照编制与手势。主导收益是短促刀刮贝壳声在高事件密度下，因触发时刻、起点与长度的随机变化形成紧凑而新颖的有机打击织体，能与现场鼓呼应。最显著代价是各采样器相互独立、无跨通道相关，唯一重复是样本的或疏或密再现，早期独奏听感如无目的并置，作者试过的重采样器只起到现场乐器的回声作用，未补足结构连续性。

**适用边界与深读导览：** 结论成立依赖可做随机触发与 MIDI 路由的环境、容忍随机重复叠加的具体声音素材，以及接受把毫秒决策委托给机器的表演观，在有人声部提供律动与结构的合奏中补偿最明显，对需要精确动机再现与总谱同步的曲目不适用。系统未经受控比较、消融统计与系统无障碍验证，延迟、吞吐与复用成本也未实测，不宜直接当作普适可访问性方案。存档的独奏视频与项目页面可对照聆听随机织体如何与鼓手互动，但论文未设听众数与置信区间，不宜引为听感证明。欲深究映射分层与虚拟化一致性可看第 3 节架构与图 1 信号流，欲理解设计、练习、表演循环如何封口可看第 4 节以 Barreiro 为线的个案，动词缺失与二阶边界的讨论集中在第 5 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：以泊松交替快慢事件数加伯努利门放行的随机定时器明确界定演奏者只重塑节奏分布而不指定下一击时刻的二阶控制机制。

- 核心优势：以类别恒定的MIDI虚拟化让同一物理旋钮恒定对应频率共振等抽象音乐动作，解决近200参数加24路推子与有限控制器的动态重映射矛盾。

- 核心优势：以约2年Barreiro Improvised独奏与合奏实践坦诚报告短声高密度有机打击织体与动机记忆缺失的正负观察及失败的重采样器尝试。

- 主要短板：全篇无可核对定量结果、无对照基线、无消融统计、无人工主观听测与神经代理指标，无法判定任何声学优势方向。

- 主要短板：以单作者自我民族志加一位鼓手个人通信支撑可访问性主张，未做对照盲听与系统可用性或无障碍评估，不宜外推至平均灵巧度人群。

- 主要短板：现场为实时人机交互却未报告块大小、延迟与CPU负载，实时流式声明无RTF与硬件实测支撑，仅属口头声称。

🔗 **开源资源**

- 论文所列链接：<https://youtu.be/p2HJeEnBQB4> → <https://www.youtube.com/watch?v=p2HJeEnBQB4&feature=youtu.be> — 链接可访问（HTTP 200）

- 论文所列链接：<https://cidadesom.pt/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 48. [用声音分离与转换渲染流行音乐未曾发生的录音史](/posts/conference-smc-2026-conference-paper-id-zenodo-24023325-eb5ea85a33/)

> 英文题目：*[RENDERING ALTERNATIVE RECORDED HISTORIES OF MUSIC](/posts/conference-smc-2026-conference-paper-id-zenodo-24023325-eb5ea85a33/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[语音转换](/audio-research-portal/papers/?concept=task.voice-conversion)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.2/10** | 创新 5.4/10 | 技术严谨 6.1/10 | 实验充分 4.9/10 | 清晰度 6.8/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.0/10 | 工程/实践 4.3/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24023325) · [官方 PDF](https://zenodo.org/api/records/24023325/files/Paper_130.pdf/content)

👥 **作者与机构**

- COLLINS, Nick：Department of Music, Durham University, UK
- BROWN, Andrew：Department of Music, Durham University, UK

📌 **核心摘要**

**问题与瓶颈：** 150 年左右的录制音乐史在录音室与现场录音中形成海量文献，其具体声音形态高度依赖社会文化偶然，若关键决策稍有不同便可能呈现另一面貌。现有音乐学极少以反事实（counterfactual）为框架讨论录音史，流行深伪翻唱虽多却不受历史偶然约束，常脱离原风格边界与艺术家偏好。主流文本到音乐生成在隐空间内插值新建音频，训练数据偏向近年西方流行且日期标签不一致，缺乏历史不准确的训练代价，因而容易模糊年代质感。输入为已混音歌曲成品，输出应为替换主唱或重建伴奏后的可听替代版本，瓶颈在于如何在保留曲式与时代制作逻辑的同时让演唱人格与编曲框架自洽。

**核心思路与方法架构：** 与最接近的任意深伪翻唱基线相比，本文增量在于以历史偶然锚定改动范围并保留发行编曲或考据伴奏，仅替换演唱者或补足缺失伴奏，以合成进行分析（analysis by synthesis）检验意义是否稳定，本身不推进工程模型。沿 Depeche Mode 未正式录音的 Addiction 一例追踪，作者先以茎分离（stem separation）从现场 bootleg 混合中取出人声与伴奏，因泥泞录音导致人声分离串音，转而在 Dave Gahan 男中音区自行清唱旋律以获得干净引导，再经检索式语音转换（retrieval-based voice conversion，RVC）的 Gahan 模型转换音色，与 Ferdinando Maggio 的器乐重建在数字音频工作站中重新对齐并加少量混响后混音。茎分离、语音转换（voice conversion）与文本到音乐生成（text-to-music，TTM）均直接调用已有开源或商用实现并冻结参数，作者仅做手工编辑与对齐，全程为离线制作而非流式系统，直击随意插值导致年代失真这一根因。

**关键实验与核心代价：** 本文在 The Beatles、Depeche Mode、New Order 与 Radiohead 四组案例上做概念验证，原文未提供可核对的关键定量结果，未报告工程指标、人工主观听测统计或神经代理指标，因而无法以高于或低于表述量化领先幅度。定性上，Good Night 与 Yellow Submarine 在保留发行编曲而换入 John Lennon 主唱后，演唱人格将前者推向与 show-tune 编曲的张力，将后者推向讽刺或疏离，与 Ringo Starr 的集体儿歌框架冲突。Only You 由 Dave Gahan 在原调与低八度替代 Alison Moyet，在本文探索的替换中较令人信服，但仍有可信度 uncanny valley 并出现 yesterday 误为 yet today 等含混。Addiction 的人工伴奏重建更具 1980 年至 1981 年录音室质感，而 Suno 即使以 100% 引导跟随原伴奏仍不匹配同期声音并幻觉新增材料，Björk 替代 Thom Yorke 则因模型质量不足成为本文最不令人信服之列。主导收益来自干净自唱引导加人工伴奏的人工链路，最显著代价是分离串音、歌词含混与时代错位，原文亦未报告延迟、吞吐或能耗等工程代价，仅在讨论中提及生成式 AI 的环境影响。

**适用边界与深读导览：** 结论仅在非商业、研究性合理使用（fair use / fair dealing）、明确标注合成操作且限定于历史偶然而不做远距时代错置的前提下成立，案例集中于白人男性摇滚传统并承认需从 Alison Moyet 等视角与更广风格拓展。论文注明的网盘补充音频可对照试听各渲染与基线的质感差异，但未做面向公众的大规模评测，不支持将替代版本误作原始历史记录发行。欲深究茎分离、RVC 转换与 Suno 生成的具体取舍及各案例的伦理讨论，可查阅下文方法概述和架构、实验结果与局限与问题对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：以历史偶然锚定改动范围并保留发行编曲，仅替换演唱或补足伴奏形成可听反事实检验框架。

- 核心优势：在四组乐队六案例中保留人工伴奏与Suno对照及w/o退化行，诚实保留串音与时代错位等负结果。

- 主要短板：茎分离与语音转换及生成模块均冻结调用已有实现，仅手工编辑对齐，本身不推进工程模型。

- 主要短板：未组织人工主观听测与统计检验，未报告MOS及代理指标，亦承认未做公众大规模评测。

- 主要短板：未提及本文代码权重数据集，仅复用第三方RVC模型且未说明来源许可，无核心产物开放。

🔗 **开源资源**

- 论文所列链接：<https://github.com/sigsep/open-unmix-pytorch> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/deezer/spleeter> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/voicepaw/so-vits-svc-fork> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/IAHispano/Applio> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 49. [低层视觉特征驱动的实时程序化情绪配乐](/posts/conference-smc-2026-conference-paper-id-zenodo-24024376-8582746d4b/)

> 英文题目：*[A REAL\-TIME PROCEDURAL MUSIC GENERATION SYSTEM BASED ON AFFECTIVE CONTENT OF LOW\-LEVEL VIDEO FEATURES](/posts/conference-smc-2026-conference-paper-id-zenodo-24024376-8582746d4b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.2/10** | 创新 5.3/10 | 技术严谨 5.0/10 | 实验充分 6.0/10 | 清晰度 5.5/10 | 影响力 4.6/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24024376) · [官方 PDF](https://zenodo.org/api/records/24024376/files/Paper_181.pdf/content)

👥 **作者与机构**

- GIABELLI, Filippo：机构信息未能从会议 PDF 纯文本可靠映射
- AVANZINI, Federico：机构信息未能从会议 PDF 纯文本可靠映射
- PRESTI, Giorgio：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为任意视频流的主相机画面，输出为随画面演化的程序化配乐，目标是在实时交互中保持视听情绪一致。现有视频条件音乐生成多依赖重型多模态神经网络，参数可解释性弱，计算负载易危及实时音频渲染。作曲实践常只关注数字环境的总体氛围，难以响应细粒度视觉事件。本文把瓶颈定位为轻量可解释的实时情感关联缺失，而非单纯生成质量不足。

**核心思路与方法架构：** 与重型神经映射思路相比，本文增量是舍弃大模型，保留低层颜色、光照与运动特征到愉悦度-唤醒度-支配度 Pleasure-Arousal-Dominance（PAD）模型的可解释映射，再驱动 Unreal Engine 5.4 内置 MetaSounds 声源。单条样本沿主相机输出到 72 x 128 像素纹理传递，在 2 FPS 下由 AsyncReadRT 插件并行读取颜色数组，由异步 C++ 函数计算颜色活跃度、颜色热量与颜色重量并归一化到 0 到 1 区间，同时以光照键值与前后帧变化像素占比分别修正愉悦度和唤醒度。所得 PAD 值经用户可调时长插值后控制全局 BPM（每分钟节拍数）随唤醒度单调变化、调式由愉悦度决定、混响与打击乐垂直混音据此演化，全部为规则公式与用户可调参数，异步计算不阻塞主线程，满足实时流式约束。

**关键实验与核心代价：** 性能对比以类 Pong 示例工程为测试场景，在 Windows 10 工作站上使用 AMD Ryzen 7 5700G CPU 与 NVIDIA GeForce RTX 2060 GPU，分析纹理设为 72 x 128 像素、2 FPS 刷新与 2 秒参数插值，原文指标 FPS 在开启音频生成时为 120 FPS，与关闭时的 120 FPS 持平，开销可忽略。情感一致性以 1 到 5 分 Likert 量表提问音频在情绪上反映视频的程度，第二轮由 20 名新参与者评价游戏、电影与抽象类片段的正确匹配与错配音频，正确匹配的 mov 1 平均评分为 2.90 分，高于错配 wrong mov 1 的 2.65 分，而抽象片段 abs 2 正确匹配为 3.40 分，低于错配 wrong abs 2 的 3.80 分。聚合 Wilcoxon 符号秩检验 p < 0.001，其中电影 p < 0.001，游戏 p < 0.05，抽象片段 p = 0.555 未通过检验。迭代代价包括加入亮度与饱和度泄漏积分、重录鼓循环并重调归一化区间，但未报告缓冲欠载或端到端时延。

**适用边界与深读导览：** 结论在总体氛围主导的游戏与电影片段上成立，依赖低层统计量，对黑色背景为主的抽象视频、高层语义与显著性区域会退化，且仅与错配音频比较，未设恒定情绪、随机 PAD 或静音等严格基线。原型声称已通过 GitLab 仓库公开，另以短链接共享第二轮正确音频片段，许可证与文档完整度未说明。如需核对颜色公式与映射逻辑、打击乐控制规则及两轮评分明细，可按需查阅下方方法概述与实验结果章节中的架构与表格分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：低层颜色光照运动到PAD的可解释映射与异步并行管线设计完整且公式明确。

- 核心优势：在类Pong工程上实测120FPS开销低于1%并完整保留颜色反转等负结果与迭代修正。

- 主要短板：宣称实时却仅测视频FPS未测RTF与端到端音频延迟及缓冲欠载。

- 主要短板：表1排名与均值字面矛盾且颜色反转多项高于原始匹配暴露映射缺陷。

- 主要短板：仅与错配音频比较缺恒定情绪随机PAD或静音严格基线且抽象组p=0.555失效。

🔗 **开源资源**

- 论文所列链接：<https://bit.ly/44shXOu> → <https://www.youtube.com/playlist?list=PL6oZyCyoDslXGm5PrfKy-ymwfVJFbcSQO&si=6i7YAwypT1vqe5rZ> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 50. [廉价单片机网络如何分算高阶沉浸声](/posts/conference-smc-2026-conference-paper-id-zenodo-24024979-24171f540c/)

> 英文题目：*[AMBISONICS: INTRODUCING AN ACCESSIBLE, DISTRIBUTED APPROACH](/posts/conference-smc-2026-conference-paper-id-zenodo-24024979-24171f540c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[空间音频渲染](/audio-research-portal/papers/?concept=task.spatial-rendering)
- **研究方法**：[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel)
- **信号**：[空间音频信号](/audio-research-portal/papers/?concept=signal.spatial-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.2/10** | 创新 5.2/10 | 技术严谨 6.4/10 | 实验充分 4.2/10 | 清晰度 7.0/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24024979) · [官方 PDF](https://zenodo.org/api/records/24024979/files/Paper_215.pdf/content)

👥 **作者与机构**

- RUSHTON, Thomas：机构信息未能从会议 PDF 纯文本可靠映射
- MICHON, Romain：机构信息未能从会议 PDF 纯文本可靠映射
- RISSET, Tanguy：机构信息未能从会议 PDF 纯文本可靠映射
- WEGENER, Clemens：机构信息未能从会议 PDF 纯文本可靠映射
- LECOMTE, Pierre：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** Ambisonics 是一种基于截断球谐函数基分解与重建声场的空间音频技术，单声源编码把单声道信号按方位角与仰角投影为多个通道，解码再经矩阵运算映射到多个扬声器信号，可准确重建的甜点半径由波数与阶数共同决定，阶数越高所需通道与扬声器越多。现有主流路线依赖集中式架构，要覆盖大听音区并保证空间分辨率就需数十路严格同步输出，导致高通道数音频接口与集中式数字信号处理硬件成本高企，大规模部署门槛居高不下。更根本的制约在于多块商用接口之间缺乏同步手段，而现场可编程门阵列虽擅长并行计算却受开发板成本与编程门槛限制，难以兼顾可负担性与可扩展性。

**核心思路与方法架构：** 本文保留 Ambisonics 编码与解码数学，仅把渲染侧改为数字音频工作站（Digital Audio Workstation, DAW）插件描述虚拟声场加同步微控制器网络分担解码，每块微控制器（Microcontroller Unit, MCU）只负责对应扬声器的解码矩阵行，从而直击集中式通道与算力瓶颈。沿单条样本追踪，插件为单声源计算球谐加权得到 Ambisonics 通道编号（Ambisonics Channel Numbering, ACN）向量，经用户数据报协议（User Datagram Protocol, UDP）组播发送多帧音频加包头，包头携带时间戳与通道计数以支持同步还放，包长仍在最大传输单元（Maximum Transmissible Unit, MTU）约束内。硬件侧采用低成本嵌入式模块各取部分解码系数作点积并经音量环节输出到所辖扬声器，时间权威模块兼作通用计算机的通用串行总线（Universal Serial Bus, USB）音频设备与精确时间协议时钟源，交换机作边界时钟，模块再以精确时间协议恢复媒体时钟并周期校正音频子系统偏移，利用锁相环寄存器作采样率微调以维持同步流式还放，算法由 Faust 编写的 Ambisonics 工具改编实现并行解码。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，原文明确说明生成声场仅经初步合理性检查而无定性测量或实证评估，因此不构成与最强可比基线的受控声学对比。主导收益在于以分布式低成本模块验证了并行解码思路的功能可行性与模块化扩展逻辑，主导代价则集中在配置与扩展层面，模块需经人工指派扬声器位置且单模块输出通道有限，时分复用扩展与高密度阵列部署仍未实现，大规模时需级联交换机并引入额外同步开销。系统无需训练解码器参数，推理侧为冻结系数下的实时流式点积渲染，成本主要体现为组网配置人力与通道扩展受限而非模型训练开销。

**适用边界与深读导览：** 结论仅在有线局域网与精确时间协议同步的低阶下限扬声器配置下成立，未覆盖自动校准、大规模高密度阵列、无线传输与感知验证，未验证失效与部署场景仍需未来工作。欲深究球谐编码与伪逆解码推导可查下方方法概述对变量与矩阵关系的说明，欲核对报文结构与扩展讨论可查实现与展望章节，欲复现硬件选型与同步机制可查细节详述与局限分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：DAW插件集中编码加MCU按解码矩阵行并行分担渲染，第三阶523字节与第五阶1163字节MTU核算完整且地址端口可核对。

- 核心优势：Teensy 4.1加PTP边界时钟与每秒音频子系统偏移校正结合PLL纳秒级微调，形成统一时间框架且设计自洽。

- 主要短板：生成声场仅经初步合理性检查而无定性测量或实证评估，无可比基线受控声学对比、消融对照与主客观听测支撑。

- 主要短板：系统以冻结系数实时流式点积渲染自居却未提供RTF、帧块延迟与端到端吞吐实测，高密度与第五阶仅为报文核算而非实测。

- 主要短板：采样率、缓冲与扬声器阵列精确坐标未披露致式(1)至式(4)无法完整复算，长期漂移与丢包抖动统计缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 51. [从被动收听到可动手的声音环境：Musitopia 交互式音乐健康平台解读](/posts/conference-smc-2026-conference-paper-id-zenodo-24025129-32e89fc6c6/)

> 英文题目：*[MUSITOPIA: DESIGNING INTERACTIVE MUSICAL ENVIRONMENTS FOR HEALTH AND WELLBEING](/posts/conference-smc-2026-conference-paper-id-zenodo-24025129-32e89fc6c6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.2/10** | 创新 5.6/10 | 技术严谨 6.5/10 | 实验充分 4.7/10 | 清晰度 5.2/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.3/10 | 工程/实践 4.9/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24025129) · [官方 PDF](https://zenodo.org/api/records/24025129/files/Paper_225.pdf/content)

👥 **作者与机构**

- LUCENA, Raquel：机构信息未能从会议 PDF 纯文本可靠映射
- ORTEGA, Mario：机构信息未能从会议 PDF 纯文本可靠映射
- PEREIRA, Ariana：机构信息未能从会议 PDF 纯文本可靠映射
- RAMÍREZ, Rafael：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 数字音乐健康干预的输入是用户当前情绪与聆听行为，期望输出是能持续调节情绪的个性化声音环境，但主流系统仍是单向被动播放预置音频。根本失效在于缺少治疗师与来访者式的闭环调谐，系统不根据情绪意图与交互持续调整输出，难以支持主动参与、即兴与响应式反馈，也限制了个性化与临床依据的透明度。

**核心思路与方法架构：** Musitopia 保留类流媒体网页界面与 300 余个治疗目标策展资源，核心直觉是用可塑交互声音模块与行为响应环路替代固定播放。新用户先完成描述当前情绪与期望目标的简短问卷，规则模块据此初始化情绪画像并与基于播放历史与内容偏好的协同过滤推荐结合，随行为持续适应。无限声景由基于规则的自动作曲按既定和弦进行与拍号生成旋律、琶音与贝斯线并经 MIDI 合成渲染，再依据音乐信息检索所得 BPM 与弱起拍度量排序兼容片段并按 BPM 计算交叉淡化拼接，同时排除当前播放曲目以避免即时重复。双耳节拍提供对应不同频带意图的预设并允许调节基频与频差，呼吸练习提供 4 种模式并允许独立设定吸气、呼气与屏息时长，麦克风估计强度用于驱动视觉反馈。引导冥想由认证音乐治疗师合作录制西班牙语指导并与 Logic Pro 制作的空间化音乐合成，文件经 Cloudinary 分发，交互日志以毫秒时间戳写入 MongoDB，平台另支持自建歌单、专家预约管理与 4 种语言界面。

**关键实验与核心代价：** 在受控现场 10 名参与者约 30 分钟自由探索的前后测对照中，以同组前测为最强可比基线，自报指标 valence 均值从 5.9 升至后测 7.4，后测高于前测，原文报告增量为 +1.5，自报指标 arousal 均值从 6.6 降至后测 3.1，后测低于前测，原文报告变化为 -3.5，方向为效价升高而唤醒度降低。同一评测中自报指标 usability 评分为 8.1/10 分，行为日志显示音乐收听时间占比均值为 41.8%，标准差为 18.4%，范围从 User 10 的 5.8% 至 User 4 的 65.3%，其中 User 4 与 User 7 分别为 65.3% 与 63.5% 并分别交互 26 首与 17 首曲目。原文未设外部对照组与显著性检验，未报告消融对照与延迟、吞吐或成本测量，收益归因依赖短时前后测趋势，无法分离各模块贡献。

**适用边界与深读导览：** 结论仅在 10 名以音乐技术背景为主、平均年龄 26.3 岁、标准差为 2.9 岁的年轻便利样本单次短时使用下的自报与行为趋势内成立，作者已明确其为形成性可用性评估而非临床疗效证据，未覆盖临床人群、长期随访与部署失效模式，且引导冥想以西班牙语为主限制跨语言泛化，论文未提供代码、权重与数据集获取方式。需深究规则作曲与 BPM 同步拼接细节可查阅下文方法与架构，需核对前后测分布与多模态时间分配可查阅下文实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：与认证音乐治疗师合作录制西班牙语引导冥想并结合空间音频与情绪轨迹作曲，保留纯人声选项保证治疗完整性。

- 核心优势：受控现场10人约30分钟自由探索结合前后测自报与毫秒级行为日志，完整记录多模态时间分配与个体差异趋势。

- 核心优势：以类流媒体界面整合情绪推荐、无限声景、可调双耳节拍与呼吸练习，形成闭环交互声音环境并获多模态参与支撑。

- 主要短板：仅10名年轻音乐技术背景单组前后测，无外部对照组、无显著性检验与置信区间，无法分离各模块贡献。

- 主要短板：治疗目标标签以%报告合计达108%且原文未解释，存在表文算术口径矛盾并伴随图编号不一致问题。

- 主要短板：协同过滤相似度计算、规则条件分支、BPM估计器阈值公式与麦克风强度估计算法等关键实现细节均未披露。

🔗 **开源资源**

- 论文所列链接：<https://musitopia.appskynote.com/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 52. [笔记本乐团如何把三套研究乐器磨成一部 20 分钟作品](/posts/conference-smc-2026-conference-paper-id-zenodo-24024669-d5b647692b/)

> 英文题目：*[THE MTU LAPTOP ENSEMBLE: INTEGRATING HYBRID SYNTHESIS, SPECTRAL SONIFICATION AND GESTURE ANALYSIS INTO PRACTICE\-BASED PERFORMANCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24024669-d5b647692b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)；[数据声化](/audio-research-portal/papers/?concept=task.sonification)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.1/10** | 创新 5.6/10 | 技术严谨 5.1/10 | 实验充分 4.5/10 | 清晰度 6.9/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 3.9/10 | 工程/实践 5.2/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24024669) · [官方 PDF](https://zenodo.org/api/records/24024669/files/Paper_204.pdf/content)

👥 **作者与机构**

- Ó NUANÁIN, Cárthach：MTU Cork School of Music, Munster Technological University, Cork, Ireland
- BROWNE, Eric：MTU Cork School of Music, Munster Technological University, Cork, Ireland
- SHEEHAN, Brian：MTU Cork School of Music, Munster Technological University, Cork, Ireland
- CLAFFEY, Aoife：MTU Crawford College of Art & Design, Munster Technological University, Cork, Ireland
- MARTINEZ, Juan：Nimbus Research Centre, Munster Technological University, Cork, Ireland

📌 **核心摘要**

**问题与瓶颈：** 笔记本乐团以笔记本电脑、控制器与扬声器为乐器，输入为演奏手势、预置声音与算法状态，输出为多路声场与同步视觉。普林斯顿笔记本乐团以半球形扬声器逼近原声乐器的扩散辐射，而多数团体仍依赖指向性扬声器或集中调音，难以兼顾个人声源可辨识性与空间融合。现有创作常在完全记谱与自由即兴两极摆动，控制、指挥与网络协同缺乏稳定范式，而 MTU 笔记本乐团的直接瓶颈是三条并行研究各自为政，颗粒质感、语音频谱变换与身体动作缺乏统一结构与可排练叙事弧。

**核心思路与方法架构：** 本文保留笔记本作为主控与个人声源分立的基本形态，以扁平共创替代固定总谱与单一指挥，将三位成员的独立工具收敛为同一部作品的可控声族。颗粒与马尔可夫混合系统以 Max/MSP 补丁实现，颗粒合成器控制颗粒位置与时长并保留随机播放，外部 ml.markov 对象在演出前以 MIDI 素材训练并在演出中按可控节拍自主产生音符流，声码器以该音符流控制颗粒声源，再经 8 通道混音器叠加混响与故障处理形成不同视角。频谱声化工具 Spec-son 构建于 plugdata 环境，对输入语音做短时傅里叶分析，以 rfft~ 求取幅度与相位再以 rifft~ 重合成并将各频点相位置零，配合夸大的傅里叶变换点数与分频峰值拾取，在可懂语音与抽象共振之间连续变形。手势链路以轻量蓝牙低功耗惯性测量单元采集三轴加速度与磁力计数据并以 100 Hz 发送、陀螺仪数据以 25 Hz 发送，辅以 9 自由度绝对朝向，经 JUCE 应用 MetaOSC 按 JSON 配置以开放声音控制协议分发，分别驱动颗粒扫描与混沌合成器参数并以急动特征触发重置，其中马尔可夫训练离线完成。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，全篇无受控实验与可比基线对照，主导收益来自迭代排练与两场公开展演的真实场景验证。作者以白板结构勾勒持续音与噪声两大声族的弧线，经中央手机录音整理后在 SoundCloud 存档并反复试听修订，关键改动是将马尔可夫系统由多条交互链简化为单模型，并在颗粒引擎中加强时间行为控制与混音扩展。白盒画廊 Soft Cells 演出借助落地投影与分立扬声器获得清晰可控声像，而数月后的 Le Chéile 课堂招待会则因硬反射表面、环境交谈与自然光压制导致房内过响而房外难闻，代价集中于半自主算法的部分可预测性、排练负担与仍处原型的视觉部分，且论文未披露计算成本与实时延迟测量。

**适用边界与深读导览：** 现有结论仅在小型固定三人编制、特定声源与分立单声道监听条件下成立，未覆盖半球形扬声器扩声、观众佩戴传感器参与以及更复杂的开放场地，长期规划的环境光、空气质量与肌电、脑电、心电等多模态控制亦未实现。随文提供的排练录音与宣传视频可对照试听织体演变与现场声像，但论文未附正式听测数据，不宜据此推断普遍音乐偏好或技术优越性。欲深究颗粒与声码耦合细节可查第 2.1 节与配套代码库说明，频谱重合成逻辑见第 2.2 节，手势采集与映射见第 2.3 节，共创排练与两场展演反思见第 3 节至第 4 节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：三条乐器链路均给出可核对实现环境与数据流参数并收敛为20分钟可排练作品完整走通。

- 核心优势：在吸声白盒与开放教室两种真实场地对照呈现成功与失效细节形成诚实部署反思。

- 核心优势：三个核心代码仓库经验证HTTP 200可访问并配有排练录音与演示视频可对照试听。

- 主要短板：全篇无定量指标与可比基线对照且未安排正式主观听测与统计检验验证。

- 主要短板：宣称实时手势控制与低功耗选型却未披露任何延迟吞吐与功耗实测数据。

- 主要短板：颗粒数转移阶数傅里叶点数回归训练数据等关键复现参数系统性缺失致独立复现困难。

🔗 **开源资源**

- 论文所列链接：<https://github.com/plurdist/markovular_synth> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/carthach/MetaOSC> — 链接可访问（HTTP 200）

- 论文所列链接：<https://youtu.be/qLPgHpRKu_w> → <https://www.youtube.com/watch?v=qLPgHpRKu_w&feature=youtu.be> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 53. [最小响度掩蔽能否改善办公室声音舒适度](/posts/conference-smc-2026-conference-paper-id-zenodo-24024596-18b4c1078d/)

> 英文题目：*[TOWARDS MINIMAL LOUDNESS SOUND MASKING TO ENHANCE SOUND COMFORT IN OFFICES: AN EXPLORATORY EXPERIMENT](/posts/conference-smc-2026-conference-paper-id-zenodo-24024596-18b4c1078d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)
- **信号**：[环境声](/audio-research-portal/papers/?concept=signal.environmental)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.0/10** | 创新 5.6/10 | 技术严谨 5.2/10 | 实验充分 4.8/10 | 清晰度 6.8/10 | 影响力 4.2/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 3.8/10

排名：后50% | 文档类型：方法研究

会议来源：[官方记录](https://zenodo.org/records/24024596) · [官方 PDF](https://zenodo.org/api/records/24024596/files/Paper_202.pdf/content)

👥 **作者与机构**

- BOUKHEMIA, Clara：机构信息未能从会议 PDF 纯文本可靠映射
- MISDARIIS, Nicolas：机构信息未能从会议 PDF 纯文本可靠映射
- LAGRANGE, Mathieu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 开放式办公室中通风等稳态噪声即使达标仍损害舒适度，而常规声学处理侧重降低总声级，难以消除特定声源的显著性与不愉快感。传统能量掩蔽通过叠加愉悦声改善感知，其根本失效因果在于必然抬高总响度，掩蔽增益与响度代价直接冲突。本文聚焦在几乎不增加响度的前提下改善特定通风噪声的感知愉悦度，直指如何在最小响度添加下实现有效遮蔽的矛盾。

**核心思路与方法架构：** 核心洞察是以谱时相减补足噪声短板而非简单叠加，从而用更低添加量逼近目标愉悦声。沿混合声生成流，掩蔽器分支直接置 m = p，将噪声源 s 与掩蔽器 m 相加得到 s + m；遮蔽器分支先在短时傅里叶变换 (Short-Term Fourier Transform, STFT) 幅度域按 M_p(t,f) ≥ M_s(t,f) 时取 M_p(t,f) - M_s(t,f) 否则置零构造遮蔽器幅度谱 M_c(t,f)，再复用正向声相位 A_p 经逆变换得到时域遮蔽器 c 后与 s 相加。全过程为无训练参数的闭式信号构造，不涉及模型冻结与更新，仅依赖 STFT 分析合成。添加量以混合声与所用噪声源之间的 A 计权等效级差 ΔL_Aeq 度量，取 0 dBA 至 3 dBA 共 7 档、步长 0.5 dBA，噪声源定为 50 dBA，混合声控制在 50 dBA 至 53 dBA，2 种方法乘 2 种噪声乘 5 种水声乘 7 档量级共生成 140 个刺激经耳机呈现评价愉悦度。

**关键实验与核心代价：** 在 30 位参与者对 140 个混合声评价愉悦度的设置下，以愉悦度平均分的 T 检验 p 值为原文指标名，遮蔽器对最强可比基线掩蔽器的总体对比为 p = 0.07，原文判定为差异不显著；按添加量分层时 p 为 0.2 至 0.7，同样判定为不显著且数值上高于总体的 0.07，未能证实遮蔽器优势。以 A 计权等效级为指标，噪声源为 50 dBA，混合声为 50 dBA 至 53 dBA，随 ΔL_Aeq 从 0 dBA 变为 3 dBA 愉悦度几乎线性下降，水声类型排序为溪流声高于海浪声高于雨声高于喷泉声高于瀑布声，说明添加水声未能抵消响度负效应。最显著代价是任何为引入水声所需的增量均损害评价，与开放办公室中 45 dBA 以上被认为过响的文献结论一致，原文仅以曲线展示相对分数而未给出绝对分值对照表。

**适用边界与深读导览：** 结论成立依赖通风噪声足够烦人且水声在办公语境中足够愉悦的强假设，而事后显示稳态通风噪声更易被接受、部分参与者明确表达对水声的不适，加之缺少单独通风噪声愉悦度对照、样本中 21 人来自 Ircam 且中位年龄为 25 岁、耳机测听室呈现缺乏生态效度，限制了向真实办公室的推广。未覆盖非稳态声源、低于可察觉阈的添加量与长期现场适应等场景，也未验证部署成本与实时约束。欲深究遮蔽器构造公式与评价流程可查阅下文方法概述和架构中的信号推导，欲核对分量级与分水声证据可查阅下文实验结果中的对照与讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以闭式STFT幅度相减截断公式明确给出遮蔽器构造与逆变换步骤，信号流程可核对。

- 核心优势：诚实报告总体p=0.07不显著及分层p为0.2至0.7的负结果，并保留添加量增加愉悦度下降证据。

- 主要短板：总体对比p=0.07判定不显著且分层p升至0.2至0.7，未设单独通风噪声愉悦度对照，无法判断混合相对噪声是改善还是恶化。

- 主要短板：通风噪声稳态更易被接受且部分参与者不适水声，50至53dBA高于45dBA过响阈值，核心强假设事后不成立。

- 主要短板：未披露采样率窗长跳长窗型与归一化方式，刺激文件名时长均衡细节缺失，遮蔽器信号不可精确重建。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 54. [生物控制论音乐：当身体信号成为共同演奏者](/posts/conference-smc-2026-conference-paper-id-zenodo-24023944-70584e9629/)

> 英文题目：*[BIOKYBÉRNĒSIS: CASE STUDIES ON BIOMUSIC AND BIOAESTHETICS IN CONTEMPORARY SOUND PERFORMANCE](/posts/conference-smc-2026-conference-paper-id-zenodo-24023944-70584e9629/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.9/10** | 创新 5.6/10 | 技术严谨 5.0/10 | 实验充分 4.1/10 | 清晰度 5.8/10 | 影响力 4.7/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24023944) · [官方 PDF](https://zenodo.org/api/records/24023944/files/Paper_157.pdf/content)

👥 **作者与机构**

- ROGERSON, Matt：机构信息未能从会议 PDF 纯文本可靠映射
- BEKIARI, Penelope：机构信息未能从会议 PDF 纯文本可靠映射
- BARNELL, Lou：机构信息未能从会议 PDF 纯文本可靠映射
- ASKEY, Courtney：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文研究生物音乐系统，输入为脑电图（electroencephalography, EEG）、心率（heart rate, HR）、心电图（electrocardiography, ECG）、肌电图（electromyography, EMG）、呼吸与皮肤电反应（galvanic skin response, GSR）等生理信号，输出为实时声音合成与处理结果。现有简单思路把生理指标当作内部状态的直接表征或一对一控制流，例如 alpha ↑ = reverb ↑，忽视了信号调理、特征提取与映射本身的中介作用。生理信号存在漂移、噪声、延迟与阈值模糊，在现场演出中易出现电极脱落、运动伪影与分类不确定，直接映射会导致行为不可解释且难以形成连贯的音乐时间、质地与曲式。论文进一步指出，预测加工与具身聆听研究多基于稳定调性材料，难以解释以频谱变换与纹理为中心的电声实践，因而需要把不稳定性与反馈作为设计对象而非误差。

**核心思路与方法架构：** 与最接近的一对一映射基线相比，本文的实质增量是把生物音乐定义为生理介导的反馈环路，用自适应缩放、规则推断与系统调度替代直接参数绑定，保留声音作为干预手段反作用于下一次生理测量。以 Rhoē 所依托的 Hyponoia 框架为例，Muse 2 头环以 256 Hz 经实验室流层（Lab Streaming Layer, LSL）传输，取 AF7 通道在 2 秒滑动窗内用 Welch 法估计 theta、alpha、beta 与 gamma 频段功率谱密度，再对 60 秒滚动基线求 z 分数归一化，规则层检测跨频段共激活并分类为 alpha-gamma、beta-alpha、alpha-theta、beta-gamma 或 theta 主导等象征性神经情感状态，经开放声音控制（Open Sound Control, OSC）发往 Max/MSP 激活颗粒化、反向延迟或时间拉伸混响等作曲过程。Dromos/Autos 处理 8 通道 OpenBCI 脑电，把 delta、theta、alpha、beta 与 gamma 共 5 个频段的带限活动经对数平滑与基于近期缓存的自适应定界送入压缩反馈合成与流体语料操作工具链，alpha 频段还驱动随机游走调度器的间隔范围。JENNIFER 对比 Myoware 二值屈肌检测与 VoxEMG 连续肌电后最终选用前者，用 5 次屈肌触发录音等阈值规则保障可达性，Heart Throb 则把中介离线化，经 ECG 图纸打印、描摹与五线谱对齐完成手工转谱。原文未报告梯度训练流程，Dromos/Autos 与 Hyponoia 按实时运行描述，重叠窗保证状态平滑过渡，声音与视觉相互调制并回流至表演者。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，全篇无基准数据集、对照基线、声学或感知指标数值、统计检验与人工主观听测，仅以 4 个自述式艺术案例作定性观察，因此无法在同一可比表格内写出评测设置、指标名与双方数值及比较方向。全篇既无人工主观 MOS、CMOS 或 ABX，也无 UTMOS、DNSMOS 或 NISQA 等神经代理指标，主客观一致性无从判断。作者报告的主导定性收益是中介设计改变了美学逻辑，例如 JENNIFER 从连续肌电退回阈值计数后获得了可调节的颗粒尺寸、循环长度与密度控制，Rhoē 以状态式中介实现纹理与时间弥散的平滑切换而非突变参数跳变。最显著代价同样以失效现象呈现，包括电极受热与服装压迫导致的脱落、3 分钟无数据触发的紧急按钮响应、连续肌电难以干净阈值化，以及手工转谱中比例失调、间距不稳与演奏疲劳，这些都被作者保留为创作材料而非剔除的噪声。

**适用边界与深读导览：** 上述结论仅在特定情境的现场表演与工作室迭代观察范围内成立，前提是表演者、房间声学与特定硬件软件组合共同参与回路，未覆盖跨表演者泛化、长期稳定性、观众感知效应与临床级生理推断，论文亦明确将表演者与观众研究列为未来工作。未验证的部署场景包括多通道阵列长期演出、大规模观众测试，以及呼吸与 GSR 等在正文提及但未展开实现的信号链路。欲深究反馈控制与预测加工的理论推导可查阅第 2 章与第 3 章，欲对照阈值、平滑与规则推断的具体取舍可查阅第 4 章各案例架构与第 5 章关于 glitch 与涌现的讨论。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：Hyponoia给出256Hz经LSL、AF7通道、2秒Welch谱与60秒滚动基线z分数及OSC状态触发链条，参数具体可核对。

- 核心优势：Dromos/Autos详述8通道5频段对数平滑自适应定界与压缩反馈合成加FluCoMa频谱插值的完整闭环回路。

- 核心优势：以5次屈肌触发录音与3分钟无数据紧急响应等明确阈值保留电极脱落与运动伪影等负结果作诚实失效记录。

- 主要短板：全篇无基准数据集与声学或感知指标数值及统计检验，仅4个自述案例且无人工主观听测与代理指标验证。

- 主要短板：宣称实时运行却未提供RTF、算法前瞻、帧延迟与测试硬件规格实测，仅有窗长与采样率描述。

- 主要短板：呼吸与GSR列为框架输入却无对应实现且HR处理链缺失，生理波动与感知重组联系未建立可检验假设。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 55. [把 MIDI 映射写进代码文本的现场编码控制](/posts/conference-smc-2026-conference-paper-id-zenodo-24024550-aa6feacafc/)

> 英文题目：*[TIDALBIND: TOWARDS INTERACTIVE REAL\-TIME CONTROL AND DECLARATIVE MAPPING IN LIVE CODING](/posts/conference-smc-2026-conference-paper-id-zenodo-24024550-aa6feacafc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.9/10** | 创新 5.8/10 | 技术严谨 5.3/10 | 实验充分 3.9/10 | 清晰度 6.9/10 | 影响力 4.6/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.2/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24024550) · [官方 PDF](https://zenodo.org/api/records/24024550/files/Paper_197.pdf/content)

👥 **作者与机构**

- KREKOVIĆ, Gordan：机构信息未能从会议 PDF 纯文本可靠映射
- POŠĆIĆ, Antonio：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 该任务输入为 Tidal Cycles 文本模式与 MIDI 消息，输出为经 Haskell 环境与 SuperDirt 合成的音乐声音。MIDI 消息包括 0 至 127 号控制变化值、音符开与关事件、0 至 127 的力度值、最近一次按键力度与弯音等，文本模式如 `d1` 声部描述节奏与音色。现有主流路线把映射逻辑隔离在 SuperCollider 后端或预置模板中，以硬编码辅助函数、固定 DAW 工程或控制总线实现连续控制，映射与可见模式语言分离。这种分离造成钙化，接口僵化并脱离即兴代码流，表演者被压缩为打字动作，在编辑器与后端之间频繁切换上下文，观众也难以从屏幕建立手势与声音的因果联系。

**核心思路与方法架构：** 与最接近的控制总线与 Strudel 变量赋值基线相比，TidalBind 保留原有 Tidal Cycles 语言与 SuperDirt 发声链路，只把映射从隐藏后端改为驻留在活动文本缓冲区的声明式语义标记，使映射本身成为可即兴改写的乐谱材料。以 `d1 $ sound "bd sd" # lpf 0{-! map, cc74, 0, 127, 100, 9000 -}` 为例，Python 脚本监听 MIDI 控制器并解析 Tidal 源文件，在执行前把标记替换为原始值或线性缩放值，此例把 0 至 127 的 `cc74` 输入映射为 100 至 9000 的滤波截止频率，再经系统管道送入交互式 Haskell 环境执行。触发类函数采用 `{-! function, source, operator, value -}` 语法，支持 =、<、>、<=、>= 与 any 通配，初次求值后生成常驻监听器直至被显式重定义或会话结束，其中 `triggerBlock` 只求值所在块而不移动全局顺序指针，`triggerNextBlock`、`hush` 与 `resetCycles` 则在独立块中推进指针或执行全局动作。当前概念验证以无头模式顺序读取预写文件，演奏者用脚踏开关推进指针、用打击垫重触发已执行块，映射一旦求值便持续有效，未来设想通过 Pulsar Edit 插件实现编辑器内即时改写与可视化。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，未报告数据集划分、声学指标数值、基线对照分数或统计检验，也未开展人工主观 MOS 听测与 UTMOS、DNSMOS、NISQA 等神经代理指标评估。证据为结合现场编码、诗歌与钢琴的单人准备与演出叙述，硬件为笔记本电脑、钢琴与带琴键、打击垫和脚踏开关的 MIDI 控制器，曲目包括由 `note36` 与 `note37` 触发的两段 `d3` 弦乐纹理，演奏者自评脚踏推进减少手部切换、无键盘纯 MIDI 导航加快过渡并增强沉浸感。主导收益来自顺序读取与触发导航，而最显著代价是连续参数初始化缺失，若在首个控制值到达前执行含 `map` 标记的代码块，标记会被解析为空字符串，临时处理办法是在标记前补 0 或执行后迅速转动旋钮。

**适用边界与深读导览：** 结论仅在预先备好代码块、接受顺序工作流与脚踏加打击垫导航的前提下成立，未覆盖完全即兴现写代码、编辑器内实时改写、多人协作、长期稳定性与部署延迟测量，也不支持超出 4 个触发函数与 `map` 缩放的复杂逻辑。标记语法向后兼容标准 Tidal 环境但无 TidalBind 时不产生 MIDI 交互，连续控制仍需每次变化重执行代码。欲深究标记结构与函数语义可查阅下文方法概述中对触发与映射两类函数的拆解，欲对照演出动线与初始化处理办法可查阅实验结果中对用例与局限的复述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：把映射从隐藏后端搬进活动文本缓冲区的声明式语义标记，向后兼容标准Tidal环境且重写标记即重配乐器。

- 核心优势：触发与映射双函数分工明确，覆盖多种MIDI事件与比较算子，并给出cc74到100至9000等可核对缩放实例。

- 核心优势：如实保留w/o默认值初始化导致空字符串的负结果退化行，并限定结论仅在预写代码与顺序工作流前提下成立。

- 主要短板：宣称实时交互却未给出RTF、前瞻延迟、帧块延迟与硬件规格实测，实时性主张缺乏时延与抖动证据。

- 主要短板：未报告数据集划分、声学指标数值与基线对照分数，无统计检验与盲测，仅单人自评未经第三方验证。

- 主要短板：连续参数初始化缺失致首值到达前执行解析为空字符串，且每次连续变化需重执行代码块，稳健方案缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 56. [脑电连续调制与面部离散选择如何共建免手演奏生态](/posts/conference-smc-2026-conference-paper-id-zenodo-24022874-7c3b675df5/)

> 英文题目：*[INCLUSIVE PERFORMATIVE ECOSYSTEMS: AI, BCI, AND BIOFEEDBACK FOR ACCESSIBLE MUSICAL INTERACTION](/posts/conference-smc-2026-conference-paper-id-zenodo-24022874-7c3b675df5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[生理信号](/audio-research-portal/papers/?concept=signal.biosignal)
- **应用**：[无障碍](/audio-research-portal/papers/?concept=application.accessibility)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.8/10** | 创新 5.3/10 | 技术严谨 5.0/10 | 实验充分 4.1/10 | 清晰度 5.7/10 | 影响力 4.4/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24022874) · [官方 PDF](https://zenodo.org/api/records/24022874/files/Paper_116.pdf/content)

👥 **作者与机构**

- MONTAGNI, Sara：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文面向行动能力受限演奏者的免手音乐交互，输入为头戴式脑电与普通摄像头面部视频，输出为可在 Ableton Live 中发声的根音、音阶、琶音模式、速度划分与连续调制。纯脑电乐器依赖缓慢且部分非自主的谱功率漂移，信噪比低且意图波动难分，难以同时承担连续表情与离散结构选择。纯视线或面部指针方案受抖动、误触发与驻留等待时延困扰，快速触发与选择准确难以兼得。既有工作多将神经信号、机器学习与计算机视觉分立使用，缺少统一实时框架来兼顾稳定性、表现力与可及性。

**核心思路与方法架构：** 与最接近的单模态脑电或纯面部指针基线相比，本文增量在于以互补分工解耦控制，脑电负责缓慢连续调制，面部负责离散结构选择，二者经 OSC 汇入生成式演奏。以 1 s 脑电为例，OpenBCI Cyton 以 250 Hz 从 8 通道采集，Python 桥以 250 个采样点循环缓冲计算能量均方根、θ/α 比与 β/(α+θ) 参与度等谱与统计特征，经指数平滑后送入 Wekinator 中 k = 3 的 kNN 分类与回归模型，分类输入经 λ = 0.05 平滑，回归输出再经 λ = 0.02 平滑并经 60 帧迟滞稳定后以 OSC 映射为音符流开关与调制深度。并行链路取 MediaPipe FaceMesh 的 468 个关键点中鼻尖 4 号点作为指针驱动同心圆界面，外圈放置高频使用的速度划分，驻留 0.5 s 触发选择，眨眼经眼纵横比阈值 0.20 持续 2 帧判定，另以张口控制音符密度、微笑叠加预置钢琴层。FaceMesh 原文未提及再训练，Wekinator 侧需经标定训练更新，整体按流式实时约束运行以缓解波动误触与选择不稳。

**关键实验与核心代价：** 原文无外部对照基线、无消融、无统计检验与无听感评测，仅报告单点运行参数与非正式观察。在单名受试者佩戴 OpenBCI Cyton 以 250 Hz 经 8 通道与笔记本摄像头运行 FaceMesh 的同一 Python 桥接经 OSC 至 Wekinator 与 Ableton Live 链路内，最接近的同指标内部对照为指数平滑系数 λ，分类输入端取 0.05，回归输出端取 0.02，呈从 0.05 降至 0.02 的变化，该对照仅为平滑设置差异而不充当主任务优劣证据。原文报告从运动检出瞬间至 Ableton Live 中对应音乐参数激活的总系统时延低于 10 ms，口径含摄像头捕获、关键点推理、特征提取、OSC 传输与音频缓冲。分类器以每类约 30 个标注样本区分两态并经 60 帧迟滞稳定，回归器以约 3,200 个特征向量训练并输出 [0, 1] 区间的连续深度值，非正式测试称驻留与眨眼检测可靠且脑电层认知负荷低。本文未开展人工主观听测，也未使用 UTMOS、DNSMOS、NISQA 等神经代理指标，主客观一致性无从判断。主要代价是 0.5 s 驻留与 60 帧迟滞及 λ = 0.02 平滑以惯性换稳定，快速离散触发仍受限，单人非正式观察无法支撑泛化结论。

**适用边界与深读导览：** 结论仅在单人、短时标定、安静室内自由探索前提下成立，未覆盖多用户、长时佩戴漂移、头动伪迹、光照变化与真实舞台部署，也未验证呼吸带与心电扩展及爵士 Markov 风格引擎的有效性。离线复现需依赖同款头戴、Wekinator 与 Ableton Live 链路，迁移至其他采集或生成环境需重标定。欲深究能量与谱比公式推导与平滑参数含义可查阅下方方法概述和架构，欲核对时延口径、样本规模与非正式观察的证据限度可查阅实验结果与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：以脑电缓慢连续调制与面部离散选择互补分工解耦控制，给出RMS能量与θ/α比及参与度指数完整公式与平滑链路。

- 核心优势：基于468关键点鼻尖4号点驱动同心圆界面，外圈置高频速度划分，驻留0.5s与EAR阈值0.20持续2帧参数可核对。

- 主要短板：无外部对照基线、无消融、无统计检验与无听感评测，仅单名受试者非正式观察无法支撑泛化结论。

- 主要短板：宣称含采集推理与音频缓冲总时延低于10ms却未给分布重复次数测量工具与硬件规格，仅为口头声明。

- 主要短板：分类两态在闭眼专注与睁眼警觉、放松与专注间命名漂移，且加速度计与张口微笑判据及相对功率定义缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 57. [不安分机器：以持续多稳态重演阿什比恒稳器的反馈乐器](/posts/conference-smc-2026-conference-paper-id-zenodo-24023865-2d89703af0/)

> 英文题目：*[MACHINA INQUIETA – RESTAGING ASHBY'S HOMEOSTAT](/posts/conference-smc-2026-conference-paper-id-zenodo-24023865-2d89703af0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频交互](/audio-research-portal/papers/?concept=task.audio-interaction)；[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.8/10** | 创新 5.6/10 | 技术严谨 5.0/10 | 实验充分 3.8/10 | 清晰度 6.9/10 | 影响力 4.8/10 | 开源 0.0/10 | 可复现 4.2/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://zenodo.org/records/24023865) · [官方 PDF](https://zenodo.org/api/records/24023865/files/Paper_145.pdf/content)

👥 **作者与机构**

- DOETTLINGER, Marco：University of Music and Performing Arts Vienna, Vienna, Austria
- FLEXER, Arthur：Johannes Kepler University Linz, Linz, Austria
- LECHNER, Patrik：University of Music and Performing Arts Vienna, Vienna, Austria
- GRILL, Thomas：University of Music and Performing Arts Vienna, Vienna, Austria

📌 **核心摘要**

**问题与瓶颈：** 本文面向实验音乐中的反馈乐器演奏，输入为演奏者经由 360 度不回中摇杆给出的二维手势与系统自身发出的声音，输出为 4 个自治合成单元交织形成的持续演化音响。既有路线一方面沿用 Ashby 家用恒稳器式的超稳定性调节，以维持本质变量在可行界内并回归静息为目标，难以解释演奏者追求的野性、不可预期与多稳态行为，另一方面依赖从互联网抓取的大规模预训练音乐模型，易陷入法律争议、文化同质化与艺术能动性稀释。物理与方法层面的根因在于，均衡导向的随机重配与大规模统计平均都倾向于压平差异，而演奏需要的恰是在不饱和反馈条件下维持多吸引子间振荡的能力。

**核心思路与方法架构：** 与最接近的 Ashby 四单元互联基线相比，本文保留四单元递归加全局互联结构，改动在于以音色自分析加双多层感知机映射取代越界随机重配，并以手制小数据取代抓取式大数据，从而把求稳改为求持续失稳。具体而言，单个单元先以 16 个参数的合成器由二维控制界面 (XY 滑块) 位置生成声音，系统截取 0.25 秒音频切片并提取 13 维梅尔频率倒谱系数 (Mel-Frequency Cepstral Coefficients, MFCC) 均值，再经第二组多层感知机 (Multilayer Perceptron, MLP) 由音色推断新的 XY 位置，并经第一组 MLP 映射回 16 维合成参数以改变下一时刻声音。4 路音频求和后送入每单元的 MFCC 分析，形成内部自指与环境耦合并存的拓扑，摇杆介入时对应单元暂离自主环而由手势直控 XY，松开后恢复自聆听，其余单元则持续受含演奏影响的全局混音扰动。论文未披露 MLP 层数、隐藏维度与训练超参，也未说明冻结与更新边界，系统在 SuperCollider 环境中面向实时交互运行，但未提供延迟或吞吐实测。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，未设置可比基线、评测划分与方向性指标，无法在同一基准上报告双方数值与高低关系。行为证据来自第一人称演奏记述与媒体示例摘录，描述了可辨识的行为区域、微小手势触发状态跃迁而用力干预未必有效等非线性响应，以及单元 u4 较少躁动等单元间差异。听感层面既无正式人工主观听测，也无平均意见分 (Mean Opinion Score, MOS，越高越好 ↑) 的听众数与置信区间报告，更未使用 UTMOS、DNSMOS、NISQA (越高越好 ↑) 等神经代理指标，主客观一致性无从判断。主导代价在于声音可能性被有意收窄，每单元沿用同一合成定义与两组固定 MLP 模型，作者亦承认未来需增加合成选项与随时间变化的可变模型。

**适用边界与深读导览：** 现有结论仅在四单元原型、手制小数据形貌与演奏者具身介入的条件下成立，未覆盖长时间运行稳定性、不同场地声学、硬件摇杆之外的控制方式与部署成本等失效场景。论文提供了媒体示例存档，可对照试听以观察多稳态振荡与介入扰动的实际现象，本文不据此推断普适听感优劣。欲深究双 MLP 自聆听环、全局求和耦合与摇杆介入逻辑，可查阅后文对合成、数据制造与互联拓扑的展开，表演者视角的区域描述与配置汇总可查阅后文实验展开。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：四单元递归自聆听加全局求和耦合拓扑描述完整，摇杆介入暂离自主环与松开恢复逻辑交代清晰。

- 核心优势：每单元36点手制数据经6×6均匀排布线性上采样至50×50形成2500点训练集的制造流程披露完整可核对。

- 主要短板：未设公开基准划分与方向性指标，无可比基线与消融对照，无主观听测与代理指标，仅第一人称记述支撑。

- 主要短板：声称SuperCollider实时交互运行却未提供延迟吞吐RTF与硬件规格实测，工程价值仅停留于口头声称。

- 主要短板：未披露MLP层数隐藏维度与训练超参，未说明冻结更新边界与控制音频速率调度，无法独立复现训练。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 58. [故意犯错的声音算法与增强萨克斯的策略性音乐实践](/posts/conference-smc-2026-conference-paper-id-zenodo-24024484-da1f0e3d96/)

> 英文题目：*[ALGORITHM\-BENDING AS TACTICAL MUSICKING: DSP DEVIANCE AND AUGMENTED SAXOPHONES IN THE ERRO\. PROJECT](/posts/conference-smc-2026-conference-paper-id-zenodo-24024484-da1f0e3d96/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[数字乐器接口设计](/audio-research-portal/papers/?concept=task.musical-interface-design)
- **研究方法**：[案例研究与实践报告](/audio-research-portal/papers/?concept=method.case-study)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)

<!--paper-tag-hierarchy-v1:end-->

评分：**4.8/10** | 创新 5.6/10 | 技术严谨 5.1/10 | 实验充分 4.3/10 | 清晰度 5.7/10 | 影响力 4.6/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.0/10

排名：后50% | 文档类型：应用研究

会议来源：[官方记录](https://zenodo.org/records/24024484) · [官方 PDF](https://zenodo.org/api/records/24024484/files/Paper_188.pdf/content)

👥 **作者与机构**

- BARBERIS, Alberto：University of Huddersfield, Huddersfield, United Kingdom；Conservatorio della Svizzera italiana &#40;SUPSI&#41;, Lugano, Switzerland
- ROMAIRONE, Bera：Hong Kong Baptist University, Hong Kong, Hong Kong SAR, China

📌 **核心摘要**

**问题与瓶颈：** 本文处理混合音乐表演中的实时声音生成与处理，输入为增强萨克斯演奏声与预置声音素材，输出为经弯曲数字信号处理（Digital Signal Processing， DSP）算法变换的混合声材料与 40 分钟多媒体演出结构。现有优化导向的音频工程追求故障容忍与效率，将误差视为待消除的偶发事故，掩盖了计算过程内嵌的规范操作。同时电路弯曲（circuit-bending）常在未完全掌握电路功能时动手，反叛性故障美学易被收编为新正典，单纯符号层篡改仍生成可被同化的功能技术，难以在算法层面实现可复现的具身批判。

**核心思路与方法架构：** 与最接近的电路弯曲和神经网络弯曲（network bending）相比，本文要求充分理解算法数学结构与代码硬件实现，新增的实质增量是有意设计的算法层偏离与萨克斯具身操控的反馈回路。本文提出五步法，先兼顾数字对象与文化释义分析选中音频 DSP 算法，再以 C/C++ 在 Max SDK 框架内实现，再植入功能、逻辑、过程、性能与随机性偏离，最后分别用作离线固定媒介作曲与实时增强演奏的声音工具。论文称共开发 4 个对象，即 erro.convolution∼、erro.psola∼、erro.wiener∼ 与 erro.circular∼，其中 3 个被部署用于作曲，正文详述前两者。以 erro.convolution∼ 为例，输入进入直接型有限脉冲响应（Finite Impulse Response， FIR）卷积，内核 h(n) 取自 Max buffer∼ 中脉冲响应（Impulse Response， IR）并按 bend IR percentage 在 1% 到 100% 截断，配合 bend index offset 扰乱延迟线对齐与 bend loop stride 跳采内核。以 erro.psola∼ 为例，时间域基音同步叠加（Time Domain Pitch-Synchronous Overlap and Add， TD-PSOLA）经两阶段实现变调，再经输出缓冲重采样实现变速，基音跟踪采用快速提升小波变换（Fast Lifting Wavelet Transform， FLWT）多次低通平滑后检测周期思路，开放 bend levels、bend mode 与 bend detection hop 制造错误分析。全程无神经网络训练，为实时音频线程处理。

**关键实验与核心代价：** 原文未提供可核对的关键定量结果，无公开数据集划分与基线对照，未设客观声学指标与统计检验。定性证据为离线扫参筛选固定媒介音轨、中音与上低音萨克斯的自发即兴与系统化动作探测、表演者与固定媒介与实时弯曲互作形成的特定语法，以及含 Post-corale、La folla、The stack、Dividuo、Bending-war 与 Proto-linguaggio 标题的叙事与含闭合开放段落的乐谱，演出含交互灯光雕塑。主导代价为有意低效带来的计算负荷，长脉冲响应与高截断比例易使音频线程中央处理器 CPU 过载产生卡顿，erro.psola∼ 的音高跟踪失稳则造成涂抹、冻结、卡顿、错音高颗粒、静音与合成空隙，原文未披露延迟、吞吐、CPU 占用率或内存实测。

**适用边界与深读导览：** 结论仅在 Max 生态、两支传感器增强萨克斯与实时交互语境下成立，未验证其他乐器、其他 DSP 家族、大规模听众感知与长期部署稳定性。项目网站 https://www.erro.zone 为跨媒介收集页，提供作品、文献与相关代码工作线索，不代表作者弯曲库已开放，未来工作为扩展更多弯曲算法并发布 Max 批判编码开源库、发展弯曲策略分类学与系统化增强手势。欲核对卷积公式变量与弯曲参数分工可查方法概述和架构，欲核对定性证据缺口、原文重复命名与未来开源计划可查实验结果、局限与问题与开源详情。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：以C/C++在Max SDK内实现直接型FIR卷积与TD-PSOLA变调变速，给出公式变量与3个及5个弯曲参数分工及可听现象链。

- 核心优势：落地40分钟多媒体演出组织，可核对计数为4个对象已开发、3个已部署、2支增强萨克斯与6个叙事标题及传感贴放。

- 核心优势：明确要求掌握算法数学结构与代码硬件实现再设计有意偏离，区别于不掌握电路功能即动手的电路弯曲做法。

- 主要短板：无定量基准对比、无公开数据集划分、无客观声学指标、无基线对照数值、无统计检验与听测规模，主张与验证严重脱节。

- 主要短板：宣称实时音频线程处理却未披露延迟、吞吐、CPU占用率或内存实测，长IR高比例过载仅作定性警告。

- 主要短板：两处重复使用同一参数名bend mark update hop描述不同标记更新功能且未解释是否为笔误，4个开发3个部署未说明具体构成。

🔗 **开源资源**

- 论文所列链接：<https://www.erro.zone> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/terrykong/Phase-Vocoder> — 链接可访问（HTTP 200）

- 论文所列链接：<https://cycling74.com/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://learn.bela.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---
