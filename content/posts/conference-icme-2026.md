---
title: "icme-2026 论文深度解读"
date: 2026-12-14
draft: false
layout: "posts"
paper_digest_pipeline_owned: true
tags: ["半监督学习","唇读","对比学习","对抗攻击构造","多模态情感极性分析","多模态学习","多任务学习","多说话人语音识别","多语言","规则与词典方法","混合专家模型","基准测试","聚类与类别匹配","空间音频信号","跨语言","扩散模型","领域适应","流匹配","鲁棒性","轮次切换","偏好优化","神经编解码与离散单元","声场重建","视频到声音生成","数据集","数据集构建","说话人识别","提示学习","图神经网络","文本到音频生成","文本到语音","信号处理","异常声音检测","音乐结构分析","音乐生成","音频编辑","音频检索","音频驱动三维对象生成","音频深度伪造检测","音频事件检测","音频水印","音频系统攻击与防御","音频质量评估","音视频","音视频语音分离","语音","语音编码","语音对话系统","语音情感识别","语音驱动人像视频生成","语音驱动手势生成","语音识别","语音伪造检测","语音增强","知识蒸馏","主观评测","注意力机制","状态空间模型","自回归模型","自监督学习","CNN","Transformer"]
categories: ["icme-2026 论文"]
description: "共收录 26 篇 icme-2026 会议论文深度解读"
paper_digest_page_type: index
paper_digest_reader_quality: "reader-facing-page"
paper_digest_reader_quality_schema_fingerprint: "0591bc89faa58048aa97bb75ab5c5fb13dd2c03caf24e0268ff442a5049b9d01"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"task","id":"task.speech-coding","label":"语音编码"},{"facet":"task","id":"task.lip-reading","label":"唇读"},{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"task","id":"task.sound-field","label":"声场重建"},{"facet":"task","id":"task.speaker-identification","label":"说话人识别"},{"facet":"task","id":"task.text-to-audio","label":"文本到音频生成"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.anomaly-detection","label":"异常声音检测"},{"facet":"task","id":"task.music-structure-analysis","label":"音乐结构分析"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"},{"facet":"task","id":"task.audio-driven-3d-generation","label":"音频驱动三维对象生成"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.watermarking","label":"音频水印"},{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"task","id":"task.audio-quality","label":"音频质量评估"},{"facet":"task","id":"task.av-speech-separation","label":"音视频语音分离"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"task","id":"task.speech-enhancement","label":"语音增强"}]
paper_digest_tags_scope: "aggregate-primary-task-counts"
---

# icme-2026 论文深度解读

本汇总收录已核验计划中全部 26 篇已完成分析、标签分配和单篇页面生成的论文。

🏷️ 标签说明：本期标签来自新版词表；热门方向只统计主任务。

## ⚡ 会议概览

计划入选的 26 篇论文已完成深度分析、读者文章和单篇页面生成。

### 🧭 会议研究脉络

- **焦点方向**：[#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)（3 篇，最高 6.4 分）、[#语音编码](/audio-research-portal/papers/?concept=task.speech-coding)（2 篇，最高 6.7 分）、[#唇读](/audio-research-portal/papers/?concept=task.lip-reading)（1 篇，最高 6.7 分）、[#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)（1 篇，最高 6.7 分）。
- **阅读与开源快照**：共 26 篇完成评分（精读必看 0 篇 · 重点关注 4 篇 · 速览参考 22 篇）；资源覆盖 💻 代码 6 篇、🤗 模型或数据 3 篇、🔊 试听演示 2 篇。

### 🎯 三档阅读分级

<details>
<summary>展开完整三档阅读分级（精读必看 0 · 重点关注 4 · 速览参考 22）</summary>

- **📌 重点关注（7.0–7.9 分）**（共 4 篇）：[SongFormer：以异构监督扩展音乐结构分析](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791579-c7701aa221/)（7.6 分 💻 🤗）、[混合音频伪造检测：基准构建与多流提示调优](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791914-5d914da072/)（7.5 分 💻 🤗）、[SenSE：用语言模型净化语义再引导流匹配的通用语音增强](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791941-01efe058a4/)（7.2 分 💻 🔊）
- **📌 重点关注（7.0–7.9 分）**（续）：[混合引导如何同时改善音频生成的保真与对齐](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791990-1dd874efb3/)（7.0 分）
- **⚡ 速览参考（7.0 分以下）**（共 22 篇）：[整体说话人感知引导专家如何改进多人重叠语音识别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790524-10d501f402/)（6.9 分 💻）、[多尺度时间建模如何提升闭集说话人辨认](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791465-86705c3eac/)（6.9 分 💻）、[去掉拼接痕迹后部分伪造语音为何更难检](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791708-ea4ef92ac2/)（6.9 分 🤗）
- **⚡ 速览参考（7.0 分以下）**（续）：[特征对齐语音水印：在可听不出差别下抵抗重构抹除](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791693-ea66a73e10/)（6.8 分）、[双任务通用扰动如何同时骗过语音识别与说话人识别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791774-217c98ac04/)（6.8 分 💻）、[MMEdit 以音频语言模型统一六种音频编辑](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791988-c0a966056b/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[无级联中文唇语识别：语义引导的跨表示对齐](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790739-d02c72bcdc/)（6.7 分）、[旋律先验如何帮歌声编解码器保住音高](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791401-940e9df808/)（6.7 分）、[细粒度视听证据如何支撑稳健多模态情感推理](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791687-b43bf4f7b8/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[全局引导与非对称融合如何改善音视语音分离](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791856-65a594deb7/)（6.7 分）、[不用看图也能重建声场：AudioGS 的时频高斯与双耳渲染](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790881-2cc569ae5f/)（6.6 分）、[全自动标注如何让笑声叹息走进语音生成与理解](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791893-3cd76baaff/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[生成音频质量评价如何摆脱数据集指纹](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792002-5b5ff2d6b7/)（6.6 分）、[无标注音画检索的三层语义一致性：层次化掩码自编码器解读](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791867-8b2415598f/)（6.5 分）、[语音如何同时驱动口型与情绪：EmoFace 的双分支融合解读](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792020-4506f34497/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[超低码率语音编码中语义先验何时有效、何时退休](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790640-d17c55d111/)（6.4 分）、[曼巴增强隐式运动学习如何实现音频驱动肖像动画](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790736-e5a3713c61/)（6.4 分）、[空间音频惊讶如何提前预知 360 视频转头](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790810-ce89a0c7d2/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[只用 5 样本标注实现跨语言情绪共振](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790678-a86b51232d/)（6.3 分）、[语义感知打断检测：真实基准、时间代价与大模型判别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790681-596a8973d9/)（6.3 分）、[音素感知语音编码如何缓解唇音对准歧义](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791380-1a25b519e5/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[机器人如何唱歌：先合成会唱歌的虚拟形象再映射到电机](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791715-9667770992/)（5.9 分 🔊）

</details>

### 🌟 会议精选焦点

> 🥇 **[SongFormer：以异构监督扩展音乐结构分析](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791579-c7701aa221/)** · 总分 **7.6**/10（前25% · 方法研究 · [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)） · 资源 💻 🤗
>
> 突出维度：开源 10.0/10 · 实验充分 7.6/10 · 创新 7.2/10

### 🏷️ 热门方向

| 方向（仅主任务） | 数量 | 分布 |
|---|---:|---|
| [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | 3 篇 | ███ |
| [#语音编码](/audio-research-portal/papers/?concept=task.speech-coding) | 2 篇 | ██ |
| [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) | 1 篇 | █ |
| [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | 1 篇 | █ |
| [#多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr) | 1 篇 | █ |
| [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) | 1 篇 | █ |
| [#声场重建](/audio-research-portal/papers/?concept=task.sound-field) | 1 篇 | █ |
| [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) | 1 篇 | █ |
| [#文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio) | 1 篇 | █ |
| [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 1 篇 | █ |

> 仅展示 Top 10 热门主任务方向（本期共覆盖 23 个主任务方向）。

<details>
<summary>展开其余 13 个主任务方向</summary>

- [#异常声音检测](/audio-research-portal/papers/?concept=task.anomaly-detection)（1 篇）
- [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)（1 篇）
- [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)（1 篇）
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)（1 篇）
- [#音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation)（1 篇）
- [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)（1 篇）
- [#音频水印](/audio-research-portal/papers/?concept=task.watermarking)（1 篇）
- [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)（1 篇）
- [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)（1 篇）
- [#音视频语音分离](/audio-research-portal/papers/?concept=task.av-speech-separation)（1 篇）
- [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)（1 篇）
- [#语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)（1 篇）
- [#语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)（1 篇）

</details>

### 🏷️ 多级标签统计

每个层级都统计本期论文数：`直接` 是成员页面直接标记该标签的篇数，`含子树` 是该标签及其全部下级标签的去重论文数（registry 共 9 个分面，本期只列出有论文的分面）。各级链接进入论文库，按该概念及其下级筛选全站论文；这里的计数仅统计本期。

<details>
<summary>展开多级标签统计（共 6 个分面）</summary>

#### 研究任务

- [#语音识别](/audio-research-portal/papers/?concept=task.asr) — 直接 2 篇 · 含子树 4 篇
  - [#多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr) — 直接 1 篇 · 含子树 1 篇
  - [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) — 直接 0 篇 · 含子树 1 篇
    - [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) — 直接 1 篇 · 含子树 1 篇
- [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) — 直接 0 篇 · 含子树 3 篇
  - [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) — 直接 3 篇 · 含子树 3 篇
- [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) — 直接 2 篇 · 含子树 2 篇
- [#音频编码](/audio-research-portal/papers/?concept=task.audio-coding) — 直接 0 篇 · 含子树 2 篇
  - [#语音编码](/audio-research-portal/papers/?concept=task.speech-coding) — 直接 2 篇 · 含子树 2 篇
- [#音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) — 直接 0 篇 · 含子树 2 篇
  - [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) — 直接 1 篇 · 含子树 1 篇
  - [#语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing) — 直接 1 篇 · 含子树 1 篇
- [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) — 直接 1 篇 · 含子树 1 篇
- [#声场重建](/audio-research-portal/papers/?concept=task.sound-field) — 直接 1 篇 · 含子树 1 篇
- [#异常声音检测](/audio-research-portal/papers/?concept=task.anomaly-detection) — 直接 1 篇 · 含子树 1 篇
- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) — 直接 1 篇 · 含子树 1 篇
- [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) — 直接 1 篇 · 含子树 1 篇
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) — 直接 1 篇 · 含子树 1 篇
- [#音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation) — 直接 1 篇 · 含子树 1 篇
- [#音频事件检测](/audio-research-portal/papers/?concept=task.event-detection) — 直接 1 篇 · 含子树 1 篇
- [#音频水印](/audio-research-portal/papers/?concept=task.watermarking) — 直接 1 篇 · 含子树 1 篇
- [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) — 直接 1 篇 · 含子树 1 篇
- [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) — 直接 1 篇 · 含子树 1 篇
- [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) — 直接 1 篇 · 含子树 1 篇
- [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) — 直接 1 篇 · 含子树 1 篇
- [#语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement) — 直接 1 篇 · 含子树 1 篇
- [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) — 直接 0 篇 · 含子树 1 篇
  - [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) — 直接 1 篇 · 含子树 1 篇
- [#音频分离](/audio-research-portal/papers/?concept=task.audio-separation) — 直接 0 篇 · 含子树 1 篇
  - [#音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation) — 直接 0 篇 · 含子树 1 篇
    - [#音视频语音分离](/audio-research-portal/papers/?concept=task.av-speech-separation) — 直接 1 篇 · 含子树 1 篇
- [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) — 直接 0 篇 · 含子树 1 篇
  - [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) — 直接 1 篇 · 含子树 1 篇
  - [#文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio) — 直接 1 篇 · 含子树 1 篇
- [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) — 直接 0 篇 · 含子树 1 篇
  - [#文本到语音](/audio-research-portal/papers/?concept=task.tts) — 直接 1 篇 · 含子树 1 篇
- [#语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) — 直接 0 篇 · 含子树 1 篇
  - [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) — 直接 1 篇 · 含子树 1 篇
  - [#语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue) — 直接 1 篇 · 含子树 1 篇

#### 研究方法

- [#生成模型](/audio-research-portal/papers/?concept=method.generative) — 直接 0 篇 · 含子树 5 篇
  - [#扩散模型](/audio-research-portal/papers/?concept=method.diffusion) — 直接 4 篇 · 含子树 4 篇
  - [#流匹配](/audio-research-portal/papers/?concept=method.flow-matching) — 直接 1 篇 · 含子树 1 篇
  - [#自回归模型](/audio-research-portal/papers/?concept=method.autoregressive) — 直接 1 篇 · 含子树 1 篇
- [#多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning) — 直接 4 篇 · 含子树 4 篇
- [#自监督学习](/audio-research-portal/papers/?concept=method.self-supervised) — 直接 4 篇 · 含子树 4 篇
- [#对比学习](/audio-research-portal/papers/?concept=method.contrastive) — 直接 3 篇 · 含子树 3 篇
- [#注意力机制](/audio-research-portal/papers/?concept=method.attention) — 直接 3 篇 · 含子树 3 篇
- [#数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation) — 直接 2 篇 · 含子树 2 篇
- [#图神经网络](/audio-research-portal/papers/?concept=method.gnn) — 直接 2 篇 · 含子树 2 篇
- [#信号处理](/audio-research-portal/papers/?concept=method.signal-processing) — 直接 2 篇 · 含子树 2 篇
- [#知识蒸馏](/audio-research-portal/papers/?concept=method.distillation) — 直接 2 篇 · 含子树 2 篇
- [#半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised) — 直接 1 篇 · 含子树 1 篇
- [#对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack) — 直接 1 篇 · 含子树 1 篇
- [#多任务学习](/audio-research-portal/papers/?concept=method.multitask) — 直接 1 篇 · 含子树 1 篇
- [#规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based) — 直接 1 篇 · 含子树 1 篇
- [#混合专家模型](/audio-research-portal/papers/?concept=method.moe) — 直接 1 篇 · 含子树 1 篇
- [#聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering) — 直接 1 篇 · 含子树 1 篇
- [#偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization) — 直接 1 篇 · 含子树 1 篇
- [#提示学习](/audio-research-portal/papers/?concept=method.prompt-learning) — 直接 1 篇 · 含子树 1 篇
- [#状态空间模型](/audio-research-portal/papers/?concept=method.state-space) — 直接 1 篇 · 含子树 1 篇
- [#CNN](/audio-research-portal/papers/?concept=method.cnn) — 直接 1 篇 · 含子树 1 篇
- [#Transformer](/audio-research-portal/papers/?concept=method.transformer) — 直接 1 篇 · 含子树 1 篇
- [#迁移学习](/audio-research-portal/papers/?concept=method.transfer) — 直接 0 篇 · 含子树 1 篇
  - [#领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) — 直接 1 篇 · 含子树 1 篇
- [#人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) — 直接 0 篇 · 含子树 1 篇
  - [#主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation) — 直接 1 篇 · 含子树 1 篇
- [#向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) — 直接 0 篇 · 含子树 1 篇
  - [#神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec) — 直接 1 篇 · 含子树 1 篇

#### 研究条件

- [#多语言](/audio-research-portal/papers/?concept=setting.multilingual) — 直接 1 篇 · 含子树 1 篇
- [#跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual) — 直接 1 篇 · 含子树 1 篇

#### 信号

- [#语音](/audio-research-portal/papers/?concept=signal.speech) — 直接 8 篇 · 含子树 8 篇
- [#空间音频信号](/audio-research-portal/papers/?concept=signal.spatial-audio) — 直接 2 篇 · 含子树 2 篇
- [#音视频](/audio-research-portal/papers/?concept=signal.audiovisual) — 直接 1 篇 · 含子树 1 篇

#### 研究重点

- [#鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness) — 直接 2 篇 · 含子树 2 篇

#### 研究产物

- [#数据集](/audio-research-portal/papers/?concept=artifact.dataset) — 直接 7 篇 · 含子树 7 篇
- [#基准测试](/audio-research-portal/papers/?concept=artifact.benchmark) — 直接 6 篇 · 含子树 6 篇

</details>

## 📊 论文评分排行榜

| 排名 | 论文 | 中文导览 | 总分 | 分档 | 文档类型 | 主任务 | 资源 |
|---|---|---|---:|---|---|---|---|
| 🥇 | [SongFormer: Scaling Music Structure Analysis with Heterogeneous Supervision](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791579-c7701aa221/) | [SongFormer：以异构监督扩展音乐结构分析](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791579-c7701aa221/) | 7.6 | 前25% | 方法研究 | [#音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis) | 💻 🤗 |
| 🥈 | [MixFake: Benchmarking and Enhancing Audio Deepfake Detection in Diverse Real-world Mixed Audio](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791914-5d914da072/) | [混合音频伪造检测：基准构建与多流提示调优](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791914-5d914da072/) | 7.5 | 前25% | 数据集与基准 | [#音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake) | 💻 🤗 |
| 🥉 | [SenSE: Semantic-Aware High-Fidelity Universal Speech Enhancement](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791941-01efe058a4/) | [SenSE：用语言模型净化语义再引导流匹配的通用语音增强](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791941-01efe058a4/) | 7.2 | 前50% | 方法研究 | [#语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement) | 💻 🔊 |
| 4 | [AudioMoG: Guiding Audio Generation with Mixture-of-Guidance](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791990-1dd874efb3/) | [混合引导如何同时改善音频生成的保真与对齐](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791990-1dd874efb3/) | 7.0 | 前50% | 方法研究 | [#文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio) | - |
| 5 | [H-SAGE: Holistic Speaker-Aware Guided Experts for MoE-based Multi-Talker ASR](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790524-10d501f402/) | [整体说话人感知引导专家如何改进多人重叠语音识别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790524-10d501f402/) | 6.9 | 前50% | 方法研究 | [#多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr) | 💻 |
| 6 | [TARNet: A Temporal-Aware Multi-Scale Architecture for Closed-Set Speaker Identification](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791465-86705c3eac/) | [多尺度时间建模如何提升闭集说话人辨认](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791465-86705c3eac/) | 6.9 | 前50% | 方法研究 | [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) | 💻 |
| 7 | [HQ-MPDS: A Multilingual Artifact-Controlled Benchmark for Partial Deepfake Speech Detection](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791708-ea4ef92ac2/) | [去掉拼接痕迹后部分伪造语音为何更难检](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791708-ea4ef92ac2/) | 6.9 | 前50% | 数据集与基准 | [#语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing) | 🤗 |
| 8 | [Feature-Aligned Speech Watermarking for Robustness to Reconstruction Distortions](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791693-ea66a73e10/) | [特征对齐语音水印：在可听不出差别下抵抗重构抹除](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791693-ea66a73e10/) | 6.8 | 前50% | 方法研究 | [#音频水印](/audio-research-portal/papers/?concept=task.watermarking) | - |
| 9 | [DUAP: Dual-task Universal Adversarial Perturbations Against Voice Control Systems](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791774-217c98ac04/) | [双任务通用扰动如何同时骗过语音识别与说话人识别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791774-217c98ac04/) | 6.8 | 前50% | 方法研究 | [#音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense) | 💻 |
| 10 | [MMEDIT: A Unified Framework for Multi-Type Audio Editing via Audio Language Model](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791988-c0a966056b/) | [MMEdit 以音频语言模型统一六种音频编辑](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791988-c0a966056b/) | 6.8 | 前50% | 方法研究 | [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) | - |
| 11 | [Cascade-Free Mandarin Visual Speech Recognition via Semantic-Guided Cross-Representation Alignment](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790739-d02c72bcdc/) | [无级联中文唇语识别：语义引导的跨表示对齐](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790739-d02c72bcdc/) | 6.7 | 前50% | 方法研究 | [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) | - |
| 12 | [MeloCodec: Harnessing Melodic Priors for High-Fidelity Singing Voice Representation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791401-940e9df808/) | [旋律先验如何帮歌声编解码器保住音高](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791401-940e9df808/) | 6.7 | 前50% | 方法研究 | [#语音编码](/audio-research-portal/papers/?concept=task.speech-coding) | - |
| 13 | [Integrating Fine-Grained Audio-Visual Evidence for Robust Multimodal Emotion Reasoning](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791687-b43bf4f7b8/) | [细粒度视听证据如何支撑稳健多模态情感推理](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791687-b43bf4f7b8/) | 6.7 | 前50% | 方法研究 | [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | - |
| 14 | [GAANet: Global-guided Asymmetric Attention Network for Audio-Visual Speech Separation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791856-65a594deb7/) | [全局引导与非对称融合如何改善音视语音分离](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791856-65a594deb7/) | 6.7 | 前50% | 方法研究 | [#音视频语音分离](/audio-research-portal/papers/?concept=task.av-speech-separation) | - |
| 15 | [AudioGS: Spectrogram-Based Audio Gaussian Splatting for Sound Field Reconstruction](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790881-2cc569ae5f/) | [不用看图也能重建声场：AudioGS 的时频高斯与双耳渲染](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790881-2cc569ae5f/) | 6.6 | 前50% | 方法研究 | [#声场重建](/audio-research-portal/papers/?concept=task.sound-field) | - |
| 16 | [A Scalable Pipeline for Enabling Non-Verbal Speech Generation and Understanding](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791893-3cd76baaff/) | [全自动标注如何让笑声叹息走进语音生成与理解](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791893-3cd76baaff/) | 6.6 | 前50% | 数据集与基准 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | - |
| 17 | [Robust Generative Audio Quality Assessment: Disentangling Quality from Spurious Correlations](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792002-5b5ff2d6b7/) | [生成音频质量评价如何摆脱数据集指纹](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792002-5b5ff2d6b7/) | 6.6 | 前50% | 方法研究 | [#音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality) | - |
| 18 | [Hierarchical Semantic Correlation-Aware Masked Autoencoder for Unsupervised Audio–Visual Representation Learning](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791867-8b2415598f/) | [无标注音画检索的三层语义一致性：层次化掩码自编码器解读](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791867-8b2415598f/) | 6.5 | 前50% | 方法研究 | [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) | - |
| 19 | [EmoFace: Emotion-Content Disentangled Speech-Driven 3D Talking Face Animation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792020-4506f34497/) | [语音如何同时驱动口型与情绪：EmoFace 的双分支融合解读](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792020-4506f34497/) | 6.5 | 前50% | 方法研究 | [#音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation) | - |
| 20 | [SPG-Codec: Exploring the Role and Boundaries of Semantic Priors in Ultra-Low-Bitrate Neural Speech Coding](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790640-d17c55d111/) | [超低码率语音编码中语义先验何时有效、何时退休](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790640-d17c55d111/) | 6.4 | 前50% | 方法研究 | [#语音编码](/audio-research-portal/papers/?concept=task.speech-coding) | - |
| 21 | [Mamba-Enhanced Implicit Motion Learning for Audio-Driven Portrait Animation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790736-e5a3713c61/) | [曼巴增强隐式运动学习如何实现音频驱动肖像动画](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790736-e5a3713c61/) | 6.4 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 22 | [Self-Learning Surprise Detection in Spatial Audio for Viewport-Aware 360-Video Streaming](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790810-ce89a0c7d2/) | [空间音频惊讶如何提前预知 360 视频转头](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790810-ce89a0c7d2/) | 6.4 | 前50% | 方法研究 | [#异常声音检测](/audio-research-portal/papers/?concept=task.anomaly-detection) | - |
| 23 | [Semantic–Emotional Resonance Embedding: A Semi-Supervised Paradigm for Cross-Lingual Speech Emotion Recognition](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790678-a86b51232d/) | [只用 5 样本标注实现跨语言情绪共振](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790678-a86b51232d/) | 6.3 | 前50% | 方法研究 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | - |
| 24 | [Semantic-Aware Interruption Detection in Spoken Dialogue Systems: Benchmark, Metric, and Model](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790681-596a8973d9/) | [语义感知打断检测：真实基准、时间代价与大模型判别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790681-596a8973d9/) | 6.3 | 前50% | 数据集与基准 | [#轮次切换](/audio-research-portal/papers/?concept=task.turn-taking) | - |
| 25 | [PASE: Phoneme-Aware Speech Encoder to Improve Lip Sync Accuracy for Talking Head Synthesis](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791380-1a25b519e5/) | [音素感知语音编码如何缓解唇音对准歧义](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791380-1a25b519e5/) | 6.3 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 26 | [SingingBot: An Avatar-Driven System for Robotic Face Singing Performance](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791715-9667770992/) | [机器人如何唱歌：先合成会唱歌的虚拟形象再映射到电机](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791715-9667770992/) | 5.9 | 后50% | 系统技术报告 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | 🔊 |

---

## 📋 论文列表

### 1. [SongFormer：以异构监督扩展音乐结构分析](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791579-c7701aa221/)

> 英文题目：*[SongFormer: Scaling Music Structure Analysis with Heterogeneous Supervision](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791579-c7701aa221/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 10.0/10 | 可复现 6.6/10 | 工程/实践 7.2/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791579) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2510.02797v3.pdf)

👥 **作者与机构**

- Chunbo Hao：Audio, Speech and Language Processing Group
- Ruibin Yuan：Hong Kong University of Science and Technology；Multimodal Art Projection &#40;M-A-P&#41;
- Jixun Yao：Audio, Speech and Language Processing Group
- Qixin Deng：Northwestern University；Multimodal Art Projection &#40;M-A-P&#41;
- Xinyi Bai：Cornell University；Multimodal Art Projection &#40;M-A-P&#41;
- Yanbo Wang：University of New South Wales
- Wei Xue：Hong Kong University of Science and Technology
- Lei Xie：Audio, Speech and Language Processing Group

📌 **核心摘要**

**问题与瓶颈：** 音乐结构分析以整首歌曲波形为输入，输出按时间不重叠且穷举的序列，形如起始时间与功能标签的有序对，标签集含 intro、verse、pre-chorus、chorus、bridge、inst、silence 与 outro 共 8 类。现有公开语料规模小且标注体系与格式互不一致，多数方法仍从零训练而未复用自监督表示，并依赖节拍跟踪与声源分离等重预处理，难以扩展。多模态大语言模型虽能生成结构标注，但论文观察其时间分辨率粗糙且存在对齐与格式问题，无法满足精确边界检测。

**核心思路与方法架构：** 与最接近的 All-In-One 与 LinkSeg 等基线相比，实质增量是保留 Transformer 序列标注主干，新增短窗与长窗自监督表示融合与数据集来源条件建模。沿单首歌曲看，波形按 30 s 切分为局部块并按 420 s 切分为全局窗，分别经 MuQ 与 MusicFM 抽取维度为 1024 的表示，沿时间拼接为完整序列后再沿特征维拼接为 4D 融合表示，经深度可分离卷积与平均池化加逐点卷积的两路下采样相加融合，时间分辨率从 25 Hz 降至约 8.33 Hz。论文引入来源类别嵌入，对应 HX、E、H、G 四类数据来源，嵌入向量与下采样表示逐元素相加后送入 4 层隐藏维度为 512 的 Transformer 编码器，再经边界头与功能头得到边界对数几率与功能对数几率，推理时经 Sigmoid、局部极大值过滤与峰值拾取切分段落，段内取平均帧概率最高类为标签。本研究无检索分支，融合使用拼接与相加，不使用相似度排序。

**关键实验与核心代价：** 在 SongFormBench-HarmonixSet 上，SongFormer (HX+E+H+G) 的 ACC 为 0.807，高于 TA 的 0.787；在同一划分 HR.5F 下，SongFormer (HX) 为 0.703，高于 LinkSeg-7Labels 的 0.630。在 SongFormBench-CN 上，正文陈述 SongFormer (HX+E+H+G) 的 ACC 为 0.891，高于 All-In-One 的 0.834；在同一中文子集 HR.5F 下，正文陈述 SongFormer (HX+E+H) 为 0.690，高于 All-In-One 的 0.563。论文未做人工主观听测，不涉及 MOS 与 UTMOS/DNSMOS 等代理指标比较。主导收益的消融显示，在 300 首完整 SongFormBench 上完整配置 ACC 为 0.848，去掉来源嵌入后为 0.825，表明异构数据条件建模是标签精度的关键来源。最显著代价是扩大弱标签规模后严格边界小幅回落，以及下采样与长窗带来的分辨率权衡；单首端到端推理在单张 NVIDIA L40 上 SongFormer 为 2–4 s，低于 All-In-One 的 9–12 s 与 Gemini 2.5 Pro 的 30–90 s。

**适用边界与深读导览：** 结论成立前提是推理时固定使用 HarmonixSet 来源嵌入以保证 8 类一致性，正式对比统一折叠为 7 类评估，将 pre-chorus 并入 verse，因此过渡段的细粒度优势未在主分数中体现。未覆盖场景包括超长曲目截断处理、非流行体裁与低资源语言的长尾失效，以及弱标签时间戳噪声的显式校准。深读应重点核查多分辨率表示如何对齐自监督训练窗与整曲建模，以及来源嵌入在严格容限与宽松容限下对边界与标签的不同影响。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ASLP-lab/SongFormer> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 模型相关资源：<https://github.com/ASLP-lab/SongFormer> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/ASLP-lab/SongFormer> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/qiuqiao/SOFA> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 2. [混合音频伪造检测：基准构建与多流提示调优](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791914-5d914da072/)

> 英文题目：*[MixFake: Benchmarking and Enhancing Audio Deepfake Detection in Diverse Real-world Mixed Audio](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791914-5d914da072/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 7.1/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10

排名：前25% | 文档类型：数据集与基准

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791914) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2605.23201v2.pdf)

👥 **作者与机构**

- Qingcao Li：School of Cyber Science and Engineering, Nanjing University of Science and Technology, Nanjing, China；The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China
- Yipeng Lin：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China
- Weichen Lian：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China
- Zhongjie Ba：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China；Hangzhou High-Tech Zone &#40;Binjiang&#41; Institute of Blockchain and Data Security, Hangzhou, China
- Peng Cheng：The State Key Laboratory of Blockchain and Data Security, Zhejiang University, Hangzhou, China；Hangzhou High-Tech Zone &#40;Binjiang&#41; Institute of Blockchain and Data Security, Hangzhou, China
- Zhichao Lian：School of Cyber Science and Engineering, Nanjing University of Science and Technology, Nanjing, China

📌 **核心摘要**

**问题与瓶颈：** 本文处理混合音频中的音频深度伪造检测，输入为前景语音叠加背景音乐或环境声的单通道波形，输出为前景与背景各自真伪的二分类判定。现有主流路线是在自监督学习（Self-Supervised Learning, SSL，指利用输入自身构造监督信号学习表示，此处指 XLS-R 这类语音预训练编码器）骨干上微调，利用其语义先验提升跨域泛化。这一路线在干净语音上有效，但在混合场景下失效，因其预训练偏向语言语义信息，缺乏对无语言内容的音乐与环境声伪造痕迹的建模能力。攻击者可将合成内容藏入背景或篡改环境声以逃避只验前景的检测器，而标准基准多为干净语音，无法暴露该盲区。

**核心思路与方法架构：** 与直接微调 XLSR-AASIST 基线（结合 XLS-R 编码器与图注意力后端分类器的基线，保留其结构）相比，本文增量是冻结编码器并在每层注入三路可学习提示，其中频率流与纹理流分别携带瞬时频率与非线性能量先验。波形经特征编码器得到帧级特征序列后，与三路提示拼接后送入各 Transformer 层，层间重复注入以协同利用预训练表示与信号级伪造痕迹。基流为直接拼接的可学习向量，提供基础可调容量；频率流利用模拟多尺度 Hilbert-Huang 变换（Hilbert-Huang Transform, HHT，指为非平稳非线性信号提供瞬时频率信息的分析方法）求瞬时相位差得到瞬时频率（Instantaneous Frequency, IF），纹理流利用 Teager-Kaiser 能量算子（Teager-Kaiser Energy Operator, TKEO，指以高时间分辨率跟踪非线性能量起伏的算子）求能量与特征通量并经门控融合调制提示。训练时冻结 SSL 编码器全部原始参数，仅更新三路提示向量、信号分析模块与后端分类网络，论文未说明流式或因果约束与提示维度、层数等规模细节。

**关键实验与核心代价：** 在 MixFake 前景语音检测子任务（等错误率（Equal Error Rate, EER，指错误接受率与错误拒绝率相等处的错误率，越低越好 ↓）为指标）上，本文方法 EER 为 0.95%，低于 XLSR-AASIST 的 2.84%（原文表 II 标注差距 +1.89），也低于 XLSR-Mamba 的 1.37%（标注差距 +0.42）和 WPT-XLSR-AASIST 的 2.85%（标注差距 +1.90）。在更难的 MixFake 背景音频检测子任务（EER ↓）上，本文方法 EER 为 12.40%，低于 XLSR-AASIST 的 20.12%（标注差距 +7.72），也低于 XLSR-Mamba 的 17.86%（标注差距 +5.46）和 WPT-XLSR-AASIST 的 15.81%（标注差距 +3.41），作者报告相对前者的绝对改进为 7.72%。跨数据集泛化上，以 ASVspoof 2019 LA 训练集训练、在 In-the-wild 评测（EER ↓），本文方法为 6.24%，低于 XLSR-AASIST 的 9.60%（标注差距 +3.36）、XLSR-Mamba 的 6.71%（标注差距 +0.47）和 WPT-XLSR-AASIST 的 7.35%（标注差距 +1.11）。主导消融显示三流全量前景 0.95%、背景 12.40%，均优于仅基流的前景 3.05%、背景 14.31%，但背景单纹理流 14.89% 反而劣于单基流，说明能量先验单独使用并无稳定收益。最显著代价是背景检测残余误差仍高达 12.40%，在 20 dB 强前景遮蔽下升至 16.70%，且论文未披露参数量、可训练量、显存占用与推理时延或实时因子，无法评估部署成本。

**适用边界与深读导览：** 结论成立前提是前景为 ASVspoof 2019 LA 分布语音、背景为所用音乐与环境声池、信噪比（Signal-to-Noise Ratio, SNR，指前景与背景能量比）在 -5 dB 至 20 dB 范围内的合成混合，未覆盖真实同期录音混响、未知合成器与强压缩传输等失效场景。背景判定在前景主导时 EER 升至 16.70%，跨语言与跨音乐风格泛化未经验证，部署所需的延迟与鲁棒性阈值亦未给出。值得深读的线索是模拟瞬时频率与门控能量提示究竟在无语义背景中捕捉到何种可复现的相位与能量异常，以及三流融合在低信噪比与高信噪比下为何呈现相反的优劣趋势。

🔗 **开源资源**

- 代码相关资源：<https://github.com/saltfish233/MixFake> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 数据相关资源：<https://github.com/saltfish233/MixFake> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 3. [SenSE：用语言模型净化语义再引导流匹配的通用语音增强](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791941-01efe058a4/)

> 英文题目：*[SenSE: Semantic-Aware High-Fidelity Universal Speech Enhancement](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791941-01efe058a4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 7.2/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791941) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2509.24708v2.pdf)

👥 **作者与机构**

- Xingchen Li：Audio, Speech and Language Processing Group
- Hanke Xie：Audio, Speech and Language Processing Group
- Ziqian Wang：Audio, Speech and Language Processing Group
- Zihan Zhang：Huawei Technologies Co., Ltd., China
- Longshuai Xiao：Huawei Technologies Co., Ltd., China
- Shuai Wang：Nanjing University, China
- Lei Xie：Audio, Speech and Language Processing Group

📌 **核心摘要**

**问题与瓶颈：** 通用语音增强指用单一模型将受背景噪声、混响、削波与带限等多种退化影响的语音恢复为干净语音，输入为退化波形或梅尔谱，输出为高保真干净波形。判别式映射在重度退化下易引入额外失真与伪影，损害感知质量。生成式方法通过建模干净语音分布能生成更自然语音，但根本困难是退化语音中语音成分与干扰难以区分，导致生成输出与真值内容错配，表现为语义相似度与说话人相似度下降与幻觉。离散标记路线受量化信息损失与细粒度声学标记难预测限制，扩散或流匹配路线映射更直接，但在重度失真下仍存在成分混淆。

**核心思路与方法架构：** 与最接近的流匹配增强基线相比，SenSE 保留退化到干净的流匹配映射，实质增量是增加显式语义先验建模与双路径掩码条件训练，并可选利用同说话人参考语音。沿一条退化语音样本看，音频编码器将其转为连续语音嵌入，语义感知语音语言模型以随机初始化的 LLaMA 为骨干按下一标记预测生成对应干净语音的净化语义标记，其中 S3 Tokenizer 是在 SenseVoice 语音识别模型编码器中加入向量量化或有限标量量化的监督语义分词器，用于把语言相关语义编码为离散标记。第二阶段以高斯噪声与流步骤插值构造中间状态为输入，将掩码干净梅尔谱、掩码退化梅尔谱与经 ConvNeXt V2 对齐的语义线索拼接为条件，用 DiT 块预测速度场，经欧拉常微分方程求解器生成增强梅尔谱，再由预训练声码器合成波形。基础版用 Whisper-large-v3 编码器与 BigVGAN 声码器，SASLM 训练前 550K 步冻结编码器只更新语言模型，之后冻结语言模型只微调编码器，推理默认关闭采样并用 8 次函数评估。

**关键实验与核心代价：** 在 DNS Challenge GSR 测试集上，SenSEbase 的 dWER 为 6.70%，低于 AnyEnhance 的 12.25%。在同一测试集上，SenSEbase 的 SpeechBERTScore 为 0.922，高于 AnyEnhance 的 0.896。在同一测试集上，SenSEbase 的 DNSMOS 为 3.388，略低于 AnyEnhance 的 3.396。在 VCTK GSR 测试集上，SenSE 未用参考语音时 SIM-o 为 0.824，引入同说话人不同话语作参考后 SIM-o 为 0.873，高于未用参考设置。在 10 秒音频实时率上，SenSEtiny 的 RTF 为 0.049，低于 AnyEnhance 的 1.300。在同一比较中，SenSEtiny 的参数量为 248.5M，少于 AnyEnhance 的 366.2M。消融趋势显示去掉语义引导后 DNSMOS、SpeechBERTScore 与 SIM-o 均下降，去掉退化掩码后训练早期占优但后期被反超，感知质量仅用 DNSMOS OVAL 分与 NISQA 代理指标报告，未提供人工 MOS 听测。

**适用边界与深读导览：** 结论成立依赖 S3 监督语义标记质量、表 1 模拟退化分布、同说话人参考需额外干净话语以及输出重采样到 16 kHz 后评测，未覆盖真实采集长时混响与极低信噪比叠加失效，也未验证无参考且无语义先验时的部署下限，仓库同址提供演示可对照试听但输入未验证听感。值得深读核查的是净化语义标记误差如何传导到速度场估计，以及退化掩码比例如何在声学依赖与语义利用之间取得平衡。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ASLP-lab/SenSE> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

- 演示资源：<https://github.com/ASLP-lab/SenSE> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 4. [混合引导如何同时改善音频生成的保真与对齐](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791990-1dd874efb3/)

> 英文题目：*[AudioMoG: Guiding Audio Generation with Mixture-of-Guidance](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791990-1dd874efb3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [文本到音频生成](/audio-research-portal/papers/?concept=task.text-to-audio)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791990) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2509.23727v2.pdf)

👥 **作者与机构**

- Junyou Wang：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China；University of Science and Technology of China, Hefei, China
- Zehua Chen：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China
- Binjie Yuan：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China
- Kaiwen Zheng：Tsinghua University, Beijing, China
- Chang Li：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China；University of Science and Technology of China, Hefei, China
- Yuxuan Jiang：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China
- Jun Zhu：Tsinghua University, Beijing, China；Shengshu AI, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 文本到音频生成以自然语言提示为输入，视频到音频生成以视频特征为输入，两者均在压缩隐空间中以潜在扩散模型建模后再解码为波形。广泛采用的无分类器引导通过放大条件与无条件预测之差来增强条件对齐，但论文指出其将分数校正与条件对齐放大纠缠在一起，难以独立控制质量与多样性。自助引导改用弱模型与强模型之差来隔离与模型能力相关的校正方向，却对弱模型选择敏感，在音频生成中直接应用不及无分类器引导。如何同时保留条件感知与模型感知的增益并协调其相互作用，成为免重训采样改进的关键瓶颈。

**核心思路与方法架构：** 混合引导的核心直觉是将多种引导信号与其交互项联合加权以累积各自优势，仅在采样时替换噪声预测器而不改变扩散主干与训练目标。文本分支用 FLAN-T5 编码提示，视频分支用 CLIP 特征微调同一模型，变分自编码器基于 Oobleck 框架在 16 kHz 下训练，扩散骨干为 Diffusion Transformer。并行引导在每步并行加权条件方向与模型差异方向，分层引导则先对好模型与坏模型分别做无分类器引导，再以第三尺度做自助引导，并引入无条件坏版本作为交叉项以平衡两侧校正。好模型训练 1 M 步而坏模型同架构仅训练 0.1 M 步或取早期检查点，推理为离线方式并使用 DPM++ 2M SDE 迭代，分层在 w2 = 1 时退化为并行形式。

**关键实验与核心代价：** 在 VGGSound 测试集上以相同推理预算对比，弗雷歇音频距离（Fréchet Audio Distance， FAD）↓ 由 CFG-only 的 0.73 降低至 MoG-HG 的 0.68，低于最强可比基线；同期时间对齐准确率（Align Accuracy， AA）↑ 由 CFG-only 的 85.8 提升至 MoG-HG 的 86.6，高于基线，语义对齐指标 IBS 也由 32.8 提升至 33.1。上述 V2A 主表对比沿同一表头定位同一指标列，评测设置与聚合方式一致，HG 在质量与时序对齐上同时占优且优于并行变体。代价以函数评估次数对齐，T2A 主结果 NFE 为 400，其中 CFG 对应 200 个采样步而 HG 对应 100 个采样步，PG 取 NFE 为 300，原文未报告墙钟时延或实时因子（Real-Time Factor， RTF）↓。

**适用边界与深读导览：** 结论成立依赖于存在合适的弱模型、三个引导尺度经调参平衡保真度与多样性，以及 DiT 隐扩散与特定采样器的组合，未覆盖流式实时、低资源语言、长音频规划与终端部署，演示页试听仅供对照而不替代定量结论。值得深读的是条件与模型信号纠缠分解如何解释无条件模型变好反而削弱校正的推测、分层用额外交叉项实现累积增益的机制，以及 NFE 预算相同时步数与单步评估次数互换下的性能权衡。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 5. [整体说话人感知引导专家如何改进多人重叠语音识别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790524-10d501f402/)

> 英文题目：*[H-SAGE: Holistic Speaker-Aware Guided Experts for MoE-based Multi-Talker ASR](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790524-10d501f402/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790524) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.01566v1.pdf)

👥 **作者与机构**

- Yujie Guo：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Jiaming Zhou：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Yuhang Jia：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Yang Chen：TMCC, College of Computer Science, Nankai University, Tianjin, China
- Yong Qin：TMCC, College of Computer Science, Nankai University, Tianjin, China

📌 **核心摘要**

**问题与瓶颈：** 多说话人语音识别 (MTASR) 需从单通道混合波形中同时分离并转写多位说话人的重叠语音，输出为含说话人切换标记的序列化文本。单输入单输出的序列化输出训练 (SOT) 依赖注意力隐式解耦，在高重叠段易混淆说话人身份与内容。已有混合专家方案如 GLAD 采用帧独立投影做全局路由，存在时间近视，无法建模说话人活动的长时演化，且仅靠识别损失隐式学习声学状态。专家选择又偏重当前层局部表示，缺乏整体视角，难以应对复杂纠缠下的身份与内容耦合。

**核心思路与方法架构：** 与最接近的 GLAD 相比，H-SAGE 保留 Conformer 编码器内线性层替换为低秩专家混合的做法，新增显式声学监督与整体门控以直击上述根因。单条混合语音经卷积前端得到语音表示 Xspeech，形状为 T × D，送入说话人感知全局编码器，经多头自注意力与前馈网络建模长时依赖，得到全局上下文 Xglobal 与经线性加 Softmax 的全局路由概率 Pglobal。同一帧的局部表示经局部路由得到 Plocal，二者按整体视角融合，经线性加 Softmax 得到 2 维权重 β，再按 Pi = β0 ⊙ Plocal,i + β1 ⊙ Pglobal,i 加权得到 3 个专家的激活概率，并按低秩混合输出，其中秩 r 为 8，缩放 α 为 8。识别损失与重叠感知损失按 L = LASR + λ LOA 联合训练，λ 取 3，冻结范围与流式约束未说明。

**关键实验与核心代价：** 在 LibriSpeechMix 上以词错率 (WER) 为指标，域内 2 说话人测试集上 H-SAGE 为 5.7%，低于去监督变体 S6 的 5.8%。零样本 3 说话人测试集上 H-SAGE 为 19.5%，低于 S6 的 20.1%，也低于退化为帧独立投影的 S7 的 21.5%，显示显式监督与长时建模对泛化的作用。代价侧单人 LibriSpeech 测试集上 H-SAGE 为 3.8%，略高于 S6 的 3.7%，开发集上 H-SAGE 为 3.6%，略高于 S6 的 3.5%，作者解释为辅助任务在干净语音上引入优化噪声。辅助权重 λ 在 0、1、3、5、7、10 中取 3 时域内与零样本重叠感知词错率均最好，超过 3 后两类场景均回落，3 说话人侧呈 U 形，论文未给出曲线具体数值。所有模型均控制参数量 parity 并训练 35 个轮次，H-SAGE 在 8 张 NVIDIA GeForce RTX 3090 GPU 上训练，峰值学习率为 5e-4。

**适用边界与深读导览：** 结论成立前提为合成的 LibriSpeechMix 数据，训练仅含单人与 2 说话人混合，重叠率按重叠时长除以总时长定义并划为 Low (0, 0.2]、Mid (0.2, 0.5]、High (0.5, 1.0] 三档，3 说话人为未见说话人数的零样本考验。未覆盖真实会议、噪声与未知语种，也未实测延迟与吞吐，单人干净场景的轻微回落提示辅助监督并非全场景增益。值得深读的是显式重叠状态分类如何转化为更稳的专家分工，以及整体门控在高重叠下对全局与局部线索的权衡逻辑。

🔗 **开源资源**

- 代码相关资源：<https://github.com/NKU-HLT/H-SAGE> — 链接可访问（HTTP 200）；含权重文件（.onnx）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 6. [多尺度时间建模如何提升闭集说话人辨认](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791465-86705c3eac/)

> 英文题目：*[TARNet: A Temporal-Aware Multi-Scale Architecture for Closed-Set Speaker Identification](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791465-86705c3eac/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.5/10 | 技术严谨 7.2/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791465) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2605.07735v1.pdf)

👥 **作者与机构**

- Yassin Terraf：College of Computing, University Mohammed VI Polytechnic, Benguerir, Morocco；CID Development, Rabat, Morocco
- Youssef Iraqi：College of Computing, University Mohammed VI Polytechnic, Benguerir, Morocco

📌 **核心摘要**

**问题与瓶颈：** 闭集说话人识别 (closed-set speaker identification) 是将一段语音话语判给预先注册的固定说话人集合中的一人，输入为语音经时频变换得到的对数梅尔谱，输出为说话人类别，要求在噪声、信道与环境变化下保持判别性。早期深层神经网络 (Deep Neural Network, DNN) 对单帧做全连接映射，无法建模话语级时间依赖。卷积神经网络 (Convolutional Neural Network, CNN) 类 VGG-M 与残差变体依靠堆叠卷积深度隐式扩大感受野，将短、中、长期说话人线索混入单一帧级表示，有效感受野受限。常用最大池化或时间平均池化对所有帧赋予相等权重或只取极值，无法区分信息量不同的帧，限制了互补尺度特征的有效利用。

**核心思路与方法架构：** 与同样建模时间的 x-vector 和 ECAPA-TDNN 相比，TARNet 的实质增量是以三阶段膨胀配置显式分离短、中、长期建模并保留时间分辨率，再经通道拼接与注意力加权得到话语级嵌入，骨干仍为卷积而非 Transformer 自注意力。沿一条训练样本追踪，裁剪片段经短时傅里叶变换、梅尔滤波器组投影与对数压缩得到 80 维对数梅尔谱 X，记为 \(X \in R^{F \times T}\)，其中 F 为梅尔频带数，T 为帧数，分帧窗长与帧移原文未说明。X 经 1 × 1 卷积瓶颈投影为 \(X^{\prime} \in R^{C \times T}\)，依次进入膨胀因子为 {1, 2}、{4, 8} 与 {16, 32} 的短、中、长期阶段，每阶段将对应时间卷积网络 (Temporal Convolutional Network, TCN) 块序列重复 R = 3 次，块内含逐点 1 × 1 卷积、沿时间轴的深度可分离膨胀一维卷积、PReLU 非线性、全局层归一化与残差连接，输出 XS、XM 与 XL。除消融外主体端到端更新，自监督对照中冻结全部 Transformer 参数或仅微调最后一层编码器层。三者沿通道拼接后经 1 × 1 卷积与 ReLU 融合为 \(Zf \in R^{D \times T}\)，融合不使用显式相似度分数。注意力统计池化 (Attentive Statistics Pooling, ASP) 为每帧每通道预测独立注意力权重，加权求一阶均值与二阶标准差并拼接为话语表示，再经压缩投影与线性分类器加 softmax 输出类别概率，训练目标为预测正确说话人，损失函数类型原文未说明。推理在 VoxCeleb1 上使用完整长度话语，前 1 高概率用于 Top-1 判定，前 5 高概率用于 Top-5 判定，原文未声明严格因果或流式约束。

**关键实验与核心代价：** 在 VoxCeleb1 测试集 Top-1 准确率上，TARNet 为 96.25 ± 0.04%，ECAPA-TDNN 为 94.50 ± 0.07%，前者高于后者，近似随机化检验显示差异具有统计显著性。在 LibriSpeech 测试集 Top-1 准确率上，TARNet 为 99.25 ± 0.07%，ECAPA-TDNN 为 97.80 ± 0.19%，前者高于后者。在 VoxCeleb1 测试集同一指标上，完整多尺度为 96.25%，长期单阶段为 84.90%，前者高于后者，统计池化为 95.88%，注意力统计池化为 96.25%，后者高于前者。在可训练参数量上，TARNet 为 3.81M，ECAPA-TDNN 为 5.56M，前者低于后者。在同一测试集平均每话语前向时间上，TARNet 为 7.07 ms，ECAPA-TDNN 为 10.19 ms，前者低于后者，该时间为 VoxCeleb1 测试集全部样本逐话语前向时间的平均值，训练与测速在 Intel Xeon CPU 与 80 GB 显存 NVIDIA A100 GPU 上以批量 100 完成 300 轮次训练。

**适用边界与深读导览：** 结论成立前提为闭集识别，VoxCeleb1 为非受控 YouTube 访谈短语音，LibriSpeech 为 16 kHz 朗读英语干净语音，VoxCeleb1 训练随机裁剪 3 秒片段而推理用完整长度，LibriSpeech 按 70% 训练、10% 验证与 20% 测试随机划分话语并切分为 2 秒固定段，同一说话人出现在训练与测试中符合闭集设定。未覆盖加噪、混响、远场、跨语言与开集验证场景，未来工作亦明确提出将考察噪声与混响鲁棒性并扩展至更具挑战的识别场景。值得深读的线索是三阶段膨胀是否真正隔离尺度互补、注意力加权相对二阶统计的增量是否稳定，以及手工对数梅尔谱优于自监督表示的联合差异中有多少来自表示目标本身。

🔗 **开源资源**

- 代码相关资源：<https://github.com/YassinTERRAF/TARNet> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 7. [去掉拼接痕迹后部分伪造语音为何更难检](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791708-ea4ef92ac2/)

> 英文题目：*[HQ-MPDS: A Multilingual Artifact-Controlled Benchmark for Partial Deepfake Speech Detection](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791708-ea4ef92ac2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 7.0/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791708) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2512.13012v1.pdf)

👥 **作者与机构**

- Menglu Li：Shenzhen Key Laboratory of Ubiquitous Data Enabling, Tsinghua Shenzhen International Graduate School, Tsinghua University；Department of Electrical, Computer & Biomedical Engineering, Toronto Metropolitan University, Toronto, Canada
- Majd Alber：Department of Electrical, Computer & Biomedical Engineering, Toronto Metropolitan University, Toronto, Canada
- Ramtin Asgarianamiri：机构信息未能从会议 PDF 纯文本可靠映射
- Lian Zhao：Department of Electrical, Computer & Biomedical Engineering, Toronto Metropolitan University, Toronto, Canada
- Xiao-Ping Zhang：Shenzhen Key Laboratory of Ubiquitous Data Enabling, Tsinghua Shenzhen International Graduate School, Tsinghua University；Department of Electrical, Computer & Biomedical Engineering, Toronto Metropolitan University, Toronto, Canada

📌 **核心摘要**

**问题与瓶颈：** 部分深度伪造语音检测输入为 5 秒至 15 秒连续语音，输出为话语级真伪判断与 30 ms 非重叠帧级真实、合成、过渡三态定位，需在大量真实内容中找出仅占小段的合成替换。现有 PartialSpoof 与 Half-Truth 多用随机截取真伪短段直接拼接，不保证说话人一致与响度频谱兼容，常在拼接处留下可听可视的边界伪影。梅尔频谱图上可见明显不连续，使简单频谱检测器即可取得虚高精度，学到的是数据集构造缺陷而非真实合成痕迹。同时多数样本短于 5 秒且仅覆盖单语种洁净录音，缺乏长程韵律语义上下文，也无法检验跨语言与带噪混响下的泛化。

**核心思路与方法架构：** 核心直觉是以语言学连贯的拼接与声学归一消除可被投机的边界线索，迫使模型学习内在合成痕迹。源录音取自 Multilingual LibriSpeech 8 种语言有声书，切分为 5 秒至 15 秒话语并配转写，用 XTTSv2 以同句转写与对应真实音频为参考音色合成整句伪造语音，形成一对一语义配对与说话人匹配。真伪配对先做响度对齐与自适应预加重归一，再经 Whisper 转写一致性筛选与 Montreal Forced Aligner 词级强制对齐，在对齐词对中点放置替换边界并以 30 ms 交叠相加与余弦淡入淡出平滑，避免切断音素与韵律过渡。生成话语再与 OpenSLR 26 房间脉冲响应卷积并按 15 dB SNR（信噪比）混入 MUSAN 背景噪声，最终输出 350.8 小时、550 位说话人、约 155145 条话语的匹配三元组及多级标注，XTTSv2、Whisper 与对齐器按描述为直接调用现成工具。

**关键实验与核心代价：** 跨语言评测统一在 HQ-MPDS 英语训练集上训练并在英语内测与 7 个未见语言上测试，以 EER（等错误率，越低越好）为指标，同一 TDAM 从英语的 0.29% 变为法语的 28.88%，明显高于内测，检测能力大幅退化。同一评测下 W2v2-XLSR 结合图注意力网络从英语的 0.59% 变为荷兰语的 41.87%，明显高于内测，MFCC 结合图注意力网络从英语的 4.28% 变为西班牙语的 21.64%，同样高于内测，均显示跨语言泛化失效。跨数据集评测在 PartialSpoof 上训练并在 HQ-MPDS 英语子集上测试，以 EER 为指标，TDAM 的 51.38% 低于 Nes2Net 的 57.47%，但两者均高于 50% 随机猜测水平，表明去除拼接伪影后原有线索失效。感知质量以 DNSMOS（深度噪声抑制平均意见分代理，越高越好）报告的 MOS（平均意见分）为 3.58，原文称最高，但表 1 同列列出 PartialEdit 为 3.68 ± 0.12，原文如此报告，存在字面算术出入，原文未解释；原文未披露硬件、显存、延迟或 RTF 开销，工程代价体现为上述大规模合成、对齐与加噪混响流程及跨条件下的指标回落。

**适用边界与深读导览：** 结论成立前提是英语训练与多语言测试均处于同一人工构造流程与固定 15 dB SNR 中性背景效应之下，且具名合成器仅 XTTSv2，表 1 另标 TTS、VC 但 VC 具体模型与比例未说明，未覆盖真实野外多变信噪比、未见合成器与 8 语种之外语言。数据集已发布 Zenodo 记录 17929533，代码、权重与演示页未提及，深读应核查频谱图过渡平滑性与 DNSMOS 代理分能否替代人工主观听测。值得深读的是三步伪影控制中哪一步真正决定跨库失效，以及语言失配与声学失配各自贡献多少，因为跨数据集比较同时改变合成器、拼接策略与声学条件，仅能报告联合差异而无法单因素归因。

🔗 **开源资源**

- 数据相关资源：<https://zenodo.org/records/17929533> — 链接可访问（HTTP 200）；许可证：cc-by-4.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 8. [特征对齐语音水印：在可听不出差别下抵抗重构抹除](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791693-ea66a73e10/)

> 英文题目：*[Feature-Aligned Speech Watermarking for Robustness to Reconstruction Distortions](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791693-ea66a73e10/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频水印](/audio-research-portal/papers/?concept=task.watermarking)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791693) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.11828v1.pdf)

👥 **作者与机构**

- Haiyun Li：Shenzhen International Graduate School, Tsinghua University, China；Pengcheng Laboratory, China, 3Independent Researcher, China
- Shuhai Peng：Shenzhen International Graduate School, Tsinghua University, China
- Zhisheng Zhang：Shenzhen International Graduate School, Tsinghua University, China
- Jingran Xie：Shenzhen International Graduate School, Tsinghua University, China
- Xiaofeng Xie：机构信息未能从会议 PDF 纯文本可靠映射
- Hanyang Peng：Pengcheng Laboratory, China, 3Independent Researcher, China
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University, China

📌 **核心摘要**

**问题与瓶颈：** 音频水印指在音频中嵌入可识别比特信息同时保持人耳难以察觉，输入为原始语音波形，输出为携带 16 bit 水印的加水印音频，用于内容归属与版权保护。现有嵌入式方法为保不可感知性采用高保真低能量设计，将水印能量压到极小，使加水印音频与原始音频高度一致。语音重建模型指基于语音先验特征分布重建干净语音的去噪、神经编解码器与声码器，会把低能量成分当作噪声抑制，连带抹除水印。图 1 显示即使重建模型未见过水印目标，多种现有方法的解码准确率仍大幅下降，提高能量虽能提升鲁棒性却必然损害保真度，形成难以兼顾的权衡。生成式水印路线直接生成加水印音频，虽有抗重建潜力，但需同时优化生成任务，训练复杂且保真度通常低于嵌入式方法。

**核心思路与方法架构：** 本文实质差异在于不再单纯约束水印能量，而是使水印特征分布与原始语音对齐，从而允许稍高能量仍难以被人耳察觉，保留嵌入式架构同时换取更灵活的权衡。沿原始波形看，先经冻结的预训练语音编解码器编码器得到隐变量，再将 16 bit 水印映射求和后广播拼接，经可训练适配器变换后由冻结解码器生成伪语音水印音频，使水印音频特征紧贴原始语音。再将原始音频与伪语音水印分别经短时傅里叶变换得到复频谱，由 4 层二维卷积积分器预测帧频融合权重做加权求和，经逆变换得到最终加水印音频，语音活动检测损失提供时间引导，听觉掩蔽与说话人相似性等感知损失提供频谱引导，共同把水印压入浊音区。解码侧对失真后音频用拷贝自冻结编码器的可训练特征编码器提取隐变量，时序权重检测器预测每帧为浊音的可能性，特征金字塔以多尺度卷积捕捉细节，再经多层感知机映射为十六进制对数几率并按时序权重加权求和后取最大值与进制转换恢复比特，梯度可回传编码器与整个嵌入器使双方聚焦同一区域，原文未说明采样率与流式约束。

**关键实验与核心代价：** 在 VCTK、LibriSpeech、LJSpeech 各 200 样本共 600 样本约 1 小时且不做长度截断的测试集上，经 6 种语音重建平均比较中，本文方法 ACC 为 0.97，高于 VoiceMark 的 0.91；同一平均下 FAR 为 0.11，低于 VoiceMark 的 0.28。在 4 种未见重建中的 FACodec 下本文 ACC 为 0.93，高于 VoiceMark 的 0.88。人工主观 ABX 听测 20 位听众每方法 10 样本分数越接近 50% 越难区分中，本文为 51%，与 WavMark 的 50%、AudioSeal 的 49% 相当，优于 TimbreWM 的 57%、VoiceMark 的 72% 与 WMCodec 的 78%，误差条为 95% 置信区间。客观听感 VISQOL MOS 1 至 5 分越高越好中本文为 4.44，低于 AudioSeal 的 4.71，与 WavMark 的 4.43 相当，优于 TimbreWM 的 4.24、VoiceMark 的 3.21 与 WMCodec 的 3.90。代价侧 PESQ 本文为 3.03，低于 AudioSeal 的 4.37；SI-SNR 本文为 12.16，低于 WavMark 的 36.87。消融中去掉特征金字塔后所有失真平均 ACC 从 0.98 变为 0.76，FAR 从 0.05 变为 0.73，为最大退化。

**适用边界与深读导览：** 结论成立前提为测试的 6 种重建与 15 种传统失真、600 样本与 16 bit 设置，TimbreWM 仅有 10 bit 版本，WavMark 未检出按零处理，严重压缩与裁剪下本文略低于 TimbreWM，作者推测为移除含水印语音段所致，属推测而非实测证实。保真度指标低于嵌入式基线，原文承认混合重建伪语音会轻微损失信号级保真度。原文未披露训练推理设备耗时与实时延迟。论文提供音频 Demo 页，可对照试听浊音区集中与重建后仍可解码现象。深读可围绕伪语音分布对齐如何容纳更高能量、融合权重与 VAD 在浊音区的分工及特征金字塔的容量代价展开核查。

🔗 **开源资源**

- 论文所列链接：<https://hyli-research.github.io/AlignMark/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 9. [双任务通用扰动如何同时骗过语音识别与说话人识别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791774-217c98ac04/)

> 英文题目：*[DUAP: Dual-task Universal Adversarial Perturbations Against Voice Control Systems](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791774-217c98ac04/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)；[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.0/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791774) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.12786v2.pdf)

👥 **作者与机构**

- Suyang Sun：Beijing University of Posts and Telecommunications, China
- Weifei Jin：Beijing University of Posts and Telecommunications, China
- Yuxin Cao：National University of Singapore, Singapore
- Wei Song：University of New South Wales, Australia
- Jie Hao：Beijing University of Posts and Telecommunications, China

📌 **核心摘要**

**问题与瓶颈：** 语音控制系统 (Voice Control Systems, VCS) 以语音为输入，只有当自动语音识别 (Automatic Speech Recognition, ASR) 正确转写指令内容，且说话人识别 (Speaker Recognition, SR) 通过身份校验时才会执行命令。已有对抗攻击多为单任务通用对抗扰动 (Universal Adversarial Perturbations, UAP)，即用同一段固定噪声叠加到任意语音上，或只能破坏转写，或只能冒充身份，在另一关会被拦截。根本困难在于两类模型关注的声学线索不同，ASR 侧重语言内容而抑制音色变化，SR 侧重身份嵌入而忽略音素变化，联合优化是否互相冲突在事先并不清楚。

**核心思路与方法架构：** 与最接近的单任务通用扰动相比，DUAP 保留单扰动叠加形式，增量在于把目标化 ASR 破坏、面向迁移的 SR 集成与听觉掩蔽约束放在同一目标中联合优化。沿一条待攻击语音看，输入与扰动相加得到对抗音频 x_adv = x + δ，δ 为全部样本共享的唯一可训练变量，替代 ASR 与 SR 模型据优化对象推断为冻结打分器，原文未说明采样率与帧长。x_adv 一路送入替代 ASR，以目标转写 y* 的联结时序分类 (Connectionist Temporal Classification, CTC) 或交叉熵损失最小化其负对数似然，将语言表示拉向目标语义。一路送入 K 个异构 SR 替代模型，每个模型计算归一化嵌入与登录质心原型的点积相似度分 (对数几率)，再经动态归一化集成 (Dynamic Normalized Ensemble, DNE) 平衡梯度后取平均，驱使样本被判为目标说话人 s*。心理声学模块计算干净语音的频变掩蔽阈值，仅惩罚超过阈值的短时傅里叶变换幅度，使高能量扰动藏于可听阈下。最终以加权和经带 ℓ∞ 球投影的梯度更新迭代求解，推理时直接叠加，无需针对每条语音重新优化。

**关键实验与核心代价：** 在 150 条 LibriSpeech test-clean 语音的 ASR 评测中，以攻击成功率 (Success Rate of Attack for ASR, SRoA-ASR) 为指标时，Tencent 商用接口上 DUAP 为 0.840，高于 AdvDDoS 的 0.180。在同一划分与指标下，Alibaba 接口上 DUAP 为 0.842，高于 AdvDDoS 的 0.544，但两方法在目标函数、集成与掩蔽上多条件同变，只能报告联合差异。在 800 条 VCTK 非目标语音的说话人闭集辨认 (Closed-Set Identification, CSI) 评测中，以 SRoA-SR 为指标时，WavLM 模型上 DUAP 为 1.000，高于 Hanina 等方法的 0.048。在可感知质量上，以信噪比 (Signal-to-Noise Ratio, SNR) 与平均意见分 (Mean Opinion Score, MOS) 为指标时，表 II 中 DUAP 为 -6.96 dB 与 1.63，高于同具 ASR 破坏能力的 Zong 等方法的 -21.83 dB 与 0.85，其中 MOS 经 NISQA 模型估计得到，论文未提供人工听测。主导代价来自 ASR 破坏，去掉 ASR 损失后 SNR 为 3.296 dB，而去掉听觉掩蔽后 SNR 为 -7.037 dB 且表 III 中 SRoA-ASR 仅从 0.856 变为 0.860，说明掩蔽以不足 0.005 的攻击波动换得质量改善。

**适用边界与深读导览：** 结论成立前提是数字域直接叠加、CSI 与英文朗读语音，SR 登录集为含目标在内 81 个说话人各 5 条，评测限 80 个非目标说话人各 10 条，未覆盖开集拒识、说话人确认、重叠语音、远场混响与空中播放。扰动上限、步长步数、批量硬件与目标文本说话人细节缺失，商用接口版本限 2025 年 11 月快照，防御与实时性代价也未实测。值得细读的是梯度余弦集中于零附近的统计能否推广到未见结构，以及归一化集成缺单因素消融时如何在高能量需求下同时保住跨模型冒充与可听质量。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Susuyyyy1/DUAP> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 10. [MMEdit 以音频语言模型统一六种音频编辑](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791988-c0a966056b/)

> 英文题目：*[MMEDIT: A Unified Framework for Multi-Type Audio Editing via Audio Language Model](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791988-c0a966056b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791988) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2512.20339v3.pdf)

👥 **作者与机构**

- Ye Tao：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University；Shanghai AI Laboratory
- Wen Wu：Shanghai AI Laboratory
- Chao Zhang：Shanghai AI Laboratory
- Mengyue Wu：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University
- Shuai Wang：Nanjing University
- Xuenan Xu：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University；Shanghai AI Laboratory

📌 **核心摘要**

**问题与瓶颈：** 文本引导音频编辑指根据自然语言指令修改已有音频中特定声事件，同时严格保留非目标内容，输入为源波形加文本指令，输出为编辑后波形。免训练路线依赖扩散逆变换重建隐噪声再按新文本再生，推理代价高且依赖完整目标描述或手工掩膜，重生机制易破坏原结构与细节。基于训练的 AUDIT 以隐扩散学习指令条件生成，保真与速度较好，但数据侧多用整段混音合成，事件级可控性弱，仅覆盖基础操作。模型侧多用纯文本编码器处理指令，仅在生成器交叉注意力处与音频交互，难以在复杂声景中定位待编辑事件，这种解耦的后期融合设计难以实现上下文感知的理解。

**核心思路与方法架构：** 本文保留隐扩散编辑范式，改用音频语言模型联合编码源音频与指令，并以 MMDiT 联合注意力实现深层对齐，同时将操作扩展至 6 种并配套大规模合成管线。单条样本流为源波形 \(x_{in}\) 与指令 \(y\) 一起进入冻结的 Qwen2-Audio 编码器，得到跨模态对齐表示 \(H\)，经平均池化得全局语境 \(c_{global}\) 并保留序列特征 \(H_{seq}\) 作事件级线索。源波形与目标波形经冻结的波形变分自编码器映射为隐变量 \(z_{in}\) 与 \(z_{0}\)，训练时对 \(z_{0}\) 加噪得 \(z_{t}\)，再沿通道拼接 \(z_{in}\) 得 \(\tilde{z}_{t}\)，由 MMDiT 主干预测速度向量并以均方误差优化。推理时以 DDIM 采样器加无分类器引导生成隐变量，再经解码器还原波形，源隐变量始终作为参考以约束非编辑区。

**关键实验与核心代价：** 在合成测试集 Add 任务上，对数频谱距离（Log-Spectral Distance，LSD ↓）指标下 MMEdit 为 1.614，低于 AUDIT 的 1.962。在同一任务与划分下，Fréchet 音频距离（Fréchet Audio Distance，FAD ↓）指标下 MMEdit 为 0.826，低于 AUDIT 的 2.652。在同一任务与划分下，Inception 分数（Inception Score，IS ↑）指标下 MMEdit 为 8.348，低于 AudioEditor 的 10.492，呈现保真与多样性的权衡。在消融汇总对比中，Fréchet 距离（Fréchet Distance，FD ↓）指标下完整模型为 4.72，低于文本编码器变体的 6.29。在真实录音 Remove 任务人工主观平均意见分（Mean Opinion Score，MOS ↑）保真度（F-MOS）指标下 MMEdit 为 4.30，高于 AUDIT 的 1.82。训练时 Qwen2-Audio 编码器与变分自编码器冻结，仅训练 MMDiT 主干 80 个 epoch，优化器为 AdamW，引导尺度 \(w = 5.0\) 最优，原文未披露参数量、训练硬件时长与推理时延实测。

**适用边界与深读导览：** 结论成立依赖于前景与背景可分且可用 Scaper 工具混合的合成声景假设，对真实强重叠事件与细粒度时序对齐仍有限，作者已承认多样性与重叠事件对齐不足。未覆盖强混响、长时多事件并发及实时部署约束，输入中项目页仅为占位文字，未给出可核对网址。值得深读的是联合编码提供的事件级定位线索如何在 MMDiT 联合注意力中起作用，以及保留源隐变量的无条件分支设计是否以牺牲多样性换取了非编辑区保真。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 11. [无级联中文唇语识别：语义引导的跨表示对齐](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790739-d02c72bcdc/)

> 英文题目：*[Cascade-Free Mandarin Visual Speech Recognition via Semantic-Guided Cross-Representation Alignment](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790739-d02c72bcdc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) → [唇读](/audio-research-portal/papers/?concept=task.lip-reading)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790739) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.21808v1.pdf)

👥 **作者与机构**

- Lei Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Yi He：机构信息未能从会议 PDF 纯文本可靠映射
- Fei Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Shilin Wang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 普通话视觉语音识别 (Visual Speech Recognition, VSR) 以无声视频为输入，以汉字字符序列为输出，目标是在没有音频时仅从唇动与面部变化恢复语句，论文中亦称唇读。普通话为声调语言且词汇量大，汉字字形与视觉或听觉信号之间缺乏直接对应，使常规序列到序列模型难以学到稳定映射。既有中文系统常在级联结构中引入拼音音节与声调或声母韵母等中间表示，先预测中间符号再转写汉字。级联在推理时要求阶段串行执行，前一阶段的拼音错误会传导至汉字预测，且阶段间的投影与重嵌入会引入额外误差与梯度不连续，并增加时延。

**核心思路与方法架构：** 与最近的双阶段级联基线相比，本文保留音素 (phoneme) 与视素 (viseme) 两种中间表示的监督思想，改动在于取消阶段间投影与重嵌入的串行依赖，转为多任务并行学习加推理时按需激活，并以语义引导的局部对比损失实现跨表示时间对齐。以 CMLR 数据集中一条 T 帧无声语句为例，局部 3D 卷积先捕捉时空动态，再经预训练残差网络得到逐帧视觉表示 F，F 的形状为 \(B \times T \times C\)，其中 \(B\) 为批量大小，\(T\) 为帧数，\(C\) 为通道维。同一 F 并行送入 3 层音素编码器得到 P 与 3 层视素编码器得到 V，两分支各带多层感知机头并以 CTC 损失监督，以提供互补的发音与视觉口型视角。训练时的融合不使用相似度检索，而是以多分支 DropPath 按 \( \tilde{F} = \phi(F + (P \odot B_{p}) + (V \odot B_{v})) \) 相加聚合，其中 \(B_{p}\) 与 \(B_{v}\) 为服从 \(Bernoulli(1-p_{drop})\) 的独立随机掩码，\(\phi\) 为非线性激活，\(p_{drop}\) 的取值论文中未提及。对齐检索则另用余弦相似度 \(S_{i,j} = v_{i}^{T}p_{j} / (||v_{i}|| ||p_{j}||)\) 经温度系数 \(\tau\) 缩放形成局部分布，\(\tau\) 的取值论文中未提及，与融合的加法路径完全分开。融合后的表示送入 6 层字符编码器得到记忆 \(F_{mem}\)，再经 3 层字符解码器与分类头输出汉字，训练目标为混合 CTC 与注意力损失加中间表示 CTC 与对齐损失，推理时可只用 F 以求更快，也可并行启用 P 或 V 以求更准与可解释，预训练残差网络是否冻结论文中未说明，其余分支是否更新及冻结范围论文中未说明，论文中未说明严格因果或流式约束。

**关键实验与核心代价：** 在 CMLR 数据集可见说话人划分下以字符错误率 (Character Error Rate, CER，越低越好 ↓) 衡量，本文视频方法为 20.38%，低于同划分同指标下视频基线 CT-MIR-Net 的 21.45%。在同一数据集不可见说话人划分下以同一指标衡量，本文方法为 38.23%，低于同划分同指标下视频基线 LCSNet 的 46.98%。在同一不可见划分下以同一指标衡量，本文方法的 38.23% 也低于引入面部地标的 LipFormer 的 43.18%。主导消融显示，在可见划分下去掉语义引导局部对比损失后 CER 从 20.38% 变为 24.34%，在不可见划分下从 38.23% 变为 42.13%，同时去掉音素与视素监督后则变为 35.25% 与 49.78%，表明中间表示与对齐损失各自不可或缺。代价方面，在同一效率对比中仅用 F 时激活参数量为 86.79M 且推理时延为 79.1 ms，启用 F+P+V 后为 129.58M 与 95.2 ms，精度换取了参数与时延，论文未报告硬件型号与批量大小及测试协议与人工听感评测，仅以 CER 客观指标验证。

**适用边界与深读导览：** 上述结论成立前提是普通话语句级唇读与 CMLR 数据集的可见与不可见说话人划分，未覆盖其他语言与其他数据集，也未覆盖强噪声或真实部署中的实时与算力约束，且示例显示即使启用全部表示仍有同音字混淆，不可见说话人误差仍接近 4 成。后续深读可围绕语义映射与局部窗口究竟在多大程度上独立贡献于时间对齐，以及按需激活在不同精度与时延预算下的取舍是否稳定来核查证据链。

🔗 **开源资源**

- 论文所列链接：<https://github.com/mozillazg/python-pinyin> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 12. [旋律先验如何帮歌声编解码器保住音高](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791401-940e9df808/)

> 英文题目：*[MeloCodec: Harnessing Melodic Priors for High-Fidelity Singing Voice Representation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791401-940e9df808/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791401) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.03021v1.pdf)

👥 **作者与机构**

- Yizhong Geng：Beijing University of Posts and Telecommunications, Beijing, China
- Wenxin Fu：Beijing University of Posts and Telecommunications, Beijing, China
- Kecan Mao：Beijing University of Posts and Telecommunications, Beijing, China
- Qifei Li：Beijing University of Posts and Telecommunications, Beijing, China
- Yingming Gao：Beijing University of Posts and Telecommunications, Beijing, China
- Ruimin Wang：Li Auto, Beijing, China
- Chunfeng Wang：Li Auto, Beijing, China
- Hao Li：Li Auto, Beijing, China
- Ya Li：Beijing University of Posts and Telecommunications, Beijing, China；Li Auto, Beijing, China
- Wei Chen：Li Auto, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 神经音频编解码器已从波形压缩转向为大语言模型提供离散词元的 tokenizer，输入为连续波形，输出为可供自回归生成的量化词元与重建波形。现有路线一是融入自监督语音表示或语音识别监督等语义先验，虽提升语言可懂度，却丢失歌唱所需的精细频率结构，二是用隐式解耦建模声学细节，但缺乏刚性结构约束而易发生信息泄漏。若把色度图等确定性旋律先验直接拼接到编解码隐空间，会出现捷径学习，即声学支路因包含旋律支路的超集信息而使解码器忽略显式先验，同时确定性先验与灵活神经隐变量的梯度冲突导致优化不稳定。

**核心思路与方法架构：** 与最接近的单流声学编解码基线相比，实质增量是增加一条离散旋律支路并改为先锁定结构再融合，保留声学支路的重建能力。沿一条 44.1 kHz 歌唱波形样本看，输入波形 x 经短时傅里叶变换与音高类别投影得到色度图 C，再经卷积旋律编码器得到连续特征 M，经残差向量量化得到量化旋律 Mq，旋律解码器据此重建色度图，并行声学编码器从同一波形提取稠密特征 A，线性投影将 Mq 对齐为 Mp 后与 A 拼接为融合表示 U，再经残差向量量化得到统一传输词元 Uq 用于波形解码，辅助头从 Uq 预测旋律并送入旋律解码器施加监督。残差向量量化指用多级码本逐级量化残差的粗到细离散化，信息瓶颈指用离散化滤除音色等冗余细节，迫使声学流依赖旋律分支。训练分两阶段，推理仅传输 Uq 而将旋律词元记为先验而不计入码率，第一阶段独立训练旋律编码器、量化和解码器以锁定骨架，第二阶段冻结旋律编码器与量化码本并微调旋律解码器以适应分布偏移，同时端到端训练融合支路，推理采用 50% 重叠滑动窗保证连续性。

**关键实验与核心代价：** 在内部 5,500 小时普通话歌唱训练并在 Opencpop 测试集评测的条件下，高码率约 6.00 kbps 时 MeloCodec 的 ViSQOL 客观语音质量评价为 4.08，高于 DAC 的 3.97，F0-RMSE 为 0.96，低于 DAC 的 1.23。低码率约 1.50 kbps 时 MeloCodec 的 F0-RMSE 为 1.64，低于 DAC 的 4.12，ViSQOL 为 3.38，高于 DAC 的 3.05，Chroma-Sim 为 0.95，高于 MuCodec 的 0.92。主导消融显示低码率下增加辅助旋律损失将 F0-RMSE 从 4.12 变为 2.10，而直接端到端融合恶化至 5.95，本文两阶段方法回到 1.64。变调可控性中半音偏移正负 2 时目标 F0 相关系数为 0.72，高于直接融合的 0.40，目标 F0-RMSE 为 3.85，低于直接融合的 4.10，但绝对音高仍受固定声学支路牵制。15 名专家与 30 个样本的 MUSHRA 主观多刺激隐藏参考与锚点听测趋势与客观一致且在低码率保持优势，但论文未给出具体数值，仅给出 95% 置信区间图。

**适用边界与深读导览：** 结论成立前提是 44.1 kHz 普通话歌唱、Opencpop 划分与 75 Hz 词元率等条件，未覆盖多语种、乐器、噪声与实时部署，内部训练数据未开放使规模效应难以外推，演示页可对照试听旋律清晰度与音色保持现象。值得深读的线索是离散瓶颈究竟是在训练动力学上阻止声学梯度淹没旋律监督，还是仅靠冻结码本换来稳定性，以及该机制在更低码率与更大变调下的代价边界。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 13. [细粒度视听证据如何支撑稳健多模态情感推理](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791687-b43bf4f7b8/)

> 英文题目：*[Integrating Fine-Grained Audio-Visual Evidence for Robust Multimodal Emotion Reasoning](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791687-b43bf4f7b8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791687) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.18321v2.pdf)

👥 **作者与机构**

- Zhixian Zhao：机构信息未能从会议 PDF 纯文本可靠映射
- Wenjie Tian：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaohai Tian：机构信息未能从会议 PDF 纯文本可靠映射
- Jun Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Lei Xie：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 多模态情绪推理的输入为包含语音与画面的视频片段，输出为情绪判断及其因果解释，需综合韵律、微表情与社交语境。现有主流路线把视觉与听觉独立处理后再给出静态标签，模型易出现单模态主导，即过度依赖某一显著线索而忽略其他细微信号。当视听线索微妙、模糊或矛盾时，例如含笑却语气急促的调侃或礼貌但冷淡的语气，模型会产生幻觉并误判意图。论文把根因归于两点，一是缺乏讲清情绪为何发生的细粒度结构化数据，二是缺少强制显式感知的机制，使模型可用统计捷径绕过证据接地。

**核心思路与方法架构：** 新方法保留 Qwen2.5-Omni-7B 主干，增量在于把训练目标改为结构化三元组并增加一致性偏好对齐，显式分离感知与推理。以清代宫廷装女子近景片段为例，模型先抽取视觉证据，如嘴角上扬但眼神锐利直视，目光不含笑意，再以视觉语境为条件抽取听觉证据，如语速缓慢、吐字清晰、音高偏高、礼貌中带有试探感，最后综合两者判定为虚情假意下的试探与敌意，而非表面关心。结构化证据解耦 (Structured Evidence Decomposition, SED) 指按视觉证据、听觉证据、综合推理的顺序自回归生成，用监督微调注入先感知后推理的偏置。一致性感知直接偏好优化 (Consistency-Aware Direct Preference Optimization, CA-DPO) 指用偏好对惩罚忽视已抽取证据的推理，使模板变为可验证的证据链。论文未披露采样率与帧率，训练分两阶段离线完成，未声称流式或实时约束。

**关键实验与核心代价：** 在 EmoBench-M 综合平均准确率上，SABER-LLM 为 59.88，高于 Qwen3-Omni-30B 的 59.69。在 EMER 基准的线索重合度 (Clue Overlap, 0-10 分，越高越好) 上，SABER-LLM 为 8.25，高于 Gemini-2.5-Pro 的 8.07。在同一基准的标签重合度上，SABER-LLM 为 7.02，低于 Gemini-2.5-Pro 的 7.08。在 SABER-Test 非一致子集的声学特征描述 (AFD, 0-3 分，越高越好) 上，SABER-LLM 为 2.65，高于 Qwen2.5-Omni-7B 的 0.73，而后者从一致子集的 0.90 跌至非一致子集的 0.73。消融显示 3B 基线非一致 AFD 从 0.46 变为引入 SED 后的 2.57，7B 上 CA-DPO 使非一致 AFD 从 2.59 变为 2.65。评测依赖 ChatGPT 打分与准确率裸数值，未提供人工主观 MOS，也未用 UTMOS 等神经代理指标对照，训练在 8 张 A100 上完成，未实测推理时延与吞吐。

**适用边界与深读导览：** 结论成立于时长大于 0.5 秒且小于 30 秒的中英文影视、表演与混合视频片段，依赖大模型打分，对超长、强噪声与实时交互场景未验证。论文称数据集与模型见公开仓库，可对照仓库示例核查视听矛盾案例的推理是否真以声学不匹配否决表面判断。值得深读的线索是显式解耦带来的增益在不同规模下是否稳定，以及用 GPT-4o 构造偏好对是否把评价者偏好误当人类标准。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 14. [全局引导与非对称融合如何改善音视语音分离](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791856-65a594deb7/)

> 英文题目：*[GAANet: Global-guided Asymmetric Attention Network for Audio-Visual Speech Separation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791856-65a594deb7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音视频声源分离](/audio-research-portal/papers/?concept=task.av-source-separation) → [音视频语音分离](/audio-research-portal/papers/?concept=task.av-speech-separation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791856) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2610.02752v1.pdf)

👥 **作者与机构**

- Zhiyuan Zhang：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Jingyuan Xu：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Yiming Tang：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Liu Liu：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China
- Dan Guo：School of Computer Science and Information Engineering, Hefei University of Technology, Hefei, Anhui 230601, China

📌 **核心摘要**

**问题与瓶颈：** 音视频语音分离以混合波形与目标说话人唇部视频为输入，目标是估计干净目标波形。音频采样时间分辨率高且包含快速变化的细粒度模式，视觉唇动演化缓慢且语义相对稳定，两者时间特性天然不对称。主流多尺度方法对双模态做对称时间下采样并在匹配分辨率上融合，没有显式处理这种不对称。同时，仅靠局部时序对应难以刻画贯穿整句的说话人身份、发音模式与目标主导等全局语义，缺少跨尺度的稳定引导。

**核心思路与方法架构：** GAANet 的实质增量是保留视觉时间分辨率而仅对音频构建下采样层级，并以时间维度为 1 的紧凑全局令牌为全尺度提供跨模态语义引导。混合音频与唇部感兴趣区域帧经音频一维卷积编码器与沿用文献 [2] 的视频编码器得到初始表示。音频通路以核长 5 步长 2 的一维卷积加层归一化与 PReLU 逐级下采样形成深度 \(D = 4\) 的层级并累加为累积表示，视觉通路以核长 5 步长 1 的一维卷积保持帧率并扩大感受野后累加为另一累积表示。全局引导注意力先对两者做时间平均池化得到单点描述子，再经核长 3 与核长 5 的轻量卷积门控交叉调制并经三层卷积加全局层归一化的前馈网络生成音频与视觉全局令牌，最后广播回各尺度做门控残差调制。融合后的最细音频特征经 \(N_1 = 4\) 次参数共享的视听融合块迭代，再经 \(N_2 = 12\) 次轻量听觉模块精炼并经 ReLU 生成掩膜，与编码相乘后由转置卷积解码为目标波形，训练以尺度不变信噪比为优化目标。

**关键实验与核心代价：** 在 LRS2 上，GAANet 的尺度不变信噪比提升（SI-SNRi，越高越好 ↑）为 16.5 dB，高于 IIANet 的 16.0 dB 与 AVSepChain 的 15.3 dB；信号失真比提升（SDRi，越高越好 ↑）为 16.64 dB，高于 IIANet 的 16.2 dB 与 AVSepChain 的 15.7 dB。在 VoxCeleb2 上，GAANet 的 SI-SNRi 为 14.0 dB，高于并列的 IIANet 与 AVSepChain 的 13.6 dB，SDRi 为 14.7 dB，高于 IIANet 的 14.3 dB 与 AVSepChain 的 14.2 dB。感知语音质量评估（PESQ，越高越好 ↑）在 LRS2 上为 3.28，高于 AVSepChain 的 3.26 与 IIANet 的 3.23，在 VoxCeleb2 上为 3.15，高于 IIANet 的 3.12，均为客观代理指标，原文未提供人工主观 MOS 听测。消融显示 LRS2 上同时移除两核心组件时为 15.5 dB，仅保留全局引导注意力升至 16.2 dB，仅保留非对称融合为 15.9 dB，两者结合达 16.5 dB。代价上完整模型为 3.3 M 参数量与 19.8 G MACs，将融合迭代 \(N_1\) 从 4 增至 5 时 SI-SNRi 停留在 16.5 dB 而 MACs 增至 20.4 G，将深度 \(D\) 从 4 增至 5 时回落至 16.4 dB 而 MACs 增至 21.0 G。

**适用边界与深读导览：** 结论成立前提是双说话人按 -5 dB 至 5 dB 混合的 2 秒 16 kHz 音频与 88×88 灰度 25 FPS 同步唇部帧，且目标唇部可见，未覆盖缺失视觉、多于两说话人、强混响或实时部署验证。论文提供代码仓库链接但未报告实测延迟与吞吐，轻量结论仅基于参数量与 MACs，不宜直接推断端侧可用性。值得深读的是音频逐级压缩而视觉保持帧率的对齐方式如何与单点全局令牌的交叉门控分工，以解释跨尺度一致性增益与迭代饱和的来源。

🔗 **开源资源**

- 论文所列链接：<https://github.com/redizzy/GAANet> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 15. [不用看图也能重建声场：AudioGS 的时频高斯与双耳渲染](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790881-2cc569ae5f/)

> 英文题目：*[AudioGS: Spectrogram-Based Audio Gaussian Splatting for Sound Field Reconstruction](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790881-2cc569ae5f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声场重建](/audio-research-portal/papers/?concept=task.sound-field)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[空间音频信号](/audio-research-portal/papers/?concept=signal.spatial-audio)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790881) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.08967v1.pdf)

👥 **作者与机构**

- Chunhao Bi：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China
- Houqiang Zhong：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China
- Zhixin Xu：Institute of Cultural and Creative Industry, Shanghai Jiao Tong University, Shanghai, China
- Li Song：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China
- Zhengxue Cheng：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 新视角声学合成的输入是在参考听者位置录得的源双耳波形与目标听者位姿，输出是目标位姿处的双耳波形，需同时重建频谱包络与双耳空间线索。现有主流路线以视觉先验条件化的隐式神经表示建模声场，依赖跨模态学习推测房间声学，导致频谱估计过平滑而丢失瞬态与高频细节。另一失效是相位处理简单复用源相位，未建模传播时延，造成耳间时间差（Inter-Aural Time Difference，ITD）线索错位与空间失准。在 7 个位姿训练并插值到 1 个未见位姿的稀疏设置下，依赖视觉重建的方法还受相机标定与无纹理区域影响。

**核心思路与方法架构：** 与隐式视觉条件基线相比，AudioGS 保留源频谱作为能量载体，改动是将声场显式建模为与时频格点一一对应的可学习三维音频高斯集合，完全去掉视觉输入。单条样本取经 16 kHz 重采样与 150 Hz 高通后的 3 秒片段，其短时傅里叶变换（Short-Time Fourier Transform，STFT）采用 512 点快速傅里叶变换、窗长 400、跳长 160 与 Hamming 窗，得到 F × T 复数谱，源能量载体取左右耳幅度均值而相位保留双耳源相位。每个时频格点对应一个高斯，参数为三维位置、双路球谐（Spherical Harmonics，SH）系数与大于 0 的衰减系数，初始化位置在相机均值中心附近小半径内，SH 系数初始化为 0，衰减系数初始化为 1，训练时位置与剩余参数以不同学习率更新。推理到目标位姿时由高斯指向听者的相对方向求值 SH 得到共享单声道掩码与左右差异掩码，结合相对参考位姿的几何引导距离衰减调制单声道幅度，再经级联差分包络得到左右耳幅度，同时以刚性球模型计算的非负 ITD 幅度与有界残差修正双耳相位，最后经逆 STFT 合成波形。原文未说明流式、因果或实时约束，训练为按场景离线优化。

**关键实验与核心代价：** 在 Replay-NVAS 数据集 5 个场景共 660 秒评测音频上，总体幅度谱距离（MAG ↓）AudioGS 为 0.0893，低于次优 AV-Cloud 的 0.1044。总体深度感知音频度量（Deep Perceptual Audio Metric，DPAM ↓）AudioGS 为 0.0887，低于次优 ViGAS 的 0.1179。总体包络距离（ENV ↓）AudioGS 为 0.0300，低于 ViGAS 的 0.0318，而总体 LRE AudioGS 为 0.5269，高于 ViGAS 的 0.5137。消融显示去掉距离衰减后总体 LRE 从 0.5269 变为 0.8618，去掉相位修正后总体 LRE 从 0.5269 变为 0.7932。12 名参与者的 MUSHRA 主观听测以真实双耳为参考，AudioGS 平均基本音频质量最高，与 DPAM 趋势一致，但原文未给出具体数值。训练按场景优化 60 轮，原文未披露参数量、显存、RTF 或推理时延等部署代价。

**适用边界与深读导览：** 结论成立依赖静态室内场景、已知参考双耳与精确目标位姿，以及按场景拟合的表示，8 个位姿中留 1 个测试的插值设置未覆盖动态声源、长时移动与跨场景泛化。声源位置缺失时的替代精度、噪声鲁棒性与端侧实时性均未验证。深读可沿双路球谐分工与距离衰减、相位残差如何分别约束耳间强度差与时间差追踪，并对照 LRE 例外与消融退化判断空间与感知的取舍。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 16. [全自动标注如何让笑声叹息走进语音生成与理解](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791893-3cd76baaff/)

> 英文题目：*[A Scalable Pipeline for Enabling Non-Verbal Speech Generation and Understanding](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791893-3cd76baaff/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频事件检测](/audio-research-portal/papers/?concept=task.event-detection)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791893) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2508.05385v2.pdf)

👥 **作者与机构**

- Runchuan Ye：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Yixuan Zhou：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Renjie Yu：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Zijian Lin：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Kehan Li：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Xiang Li：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Xin Liu：ModelBest Inc, Beijing, China
- Guoyang Zeng：ModelBest Inc, Beijing, China
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University, Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 非言语发声指笑、叹气、咳嗽、清嗓等承载情绪与意图的非词性声音，是口语交互的重要信号。论文同时考察两类任务，非言语语音合成指在带标签文本指定位置生成对应非言语声音，输入为带标签文本加提示音频，输出为含非言语声音的波形；非言语语音理解指把语音中的文字内容与非言语声音联合转写为带标签文本。现有路线一靠人工标注或人工录制，成本高且难以扩展，二靠规则拼接或合成叠加，易出现不自然与音色断裂，三靠先人工标注种子集再模型扩展，仍依赖 costly 人工初始标注，制约了可控生成与联合转写。

**核心思路与方法架构：** 与人工先标注再模型扩展路线相比，本文增量是保留野外自然音频，只改用全自动检测加对齐做标注，不引入人工工作量。沿一条野外单说话人片段看，10 s 窗以 5 s 步长滑动送入预训练 wav2vec-bert 2.0 提取 25 层特征，经可学习加权和融合后进入 6 层 Transformer 编码器，再由可学习查询经 6 层 Transformer 解码器得到解码表示，帧级相似度经 Sigmoid 函数得到 10 类存在概率，并以二元交叉熵训练。推理侧丢弃短于 0.3 s、能量低于 -35 dB、CLAP 得分低于 0.3 的候选，只保留距最近语音区 1 s 内的片段。时序语义对齐指先在非言语边界切分后分段识别保证时间准确，再用编辑距离与整段识别结果对齐以恢复语义连贯的方法，不依赖词级时间戳，克服了基于时间戳排序易受识别时间戳漂移影响的问题。

**关键实验与核心代价：** 在自建的每标签 175 句中英文生成评测上，中文 F5-TTS 微调 NVS（TSA）的 CLAP 得分 ↑ 为 0.179，高于同系列 NVS（TBO）的 0.110，但低于 SMIIP-NV 对照的 0.281。在同一中文生成评测上，NVS（TSA）的 IMOS ↑ 为 3.71，高于 NVS（TBO）的 3.48 与 SMIIP-NV 的 3.57，呈现主观指令跟随更优而客观存在度并非最高的分化。在英文生成评测上，NVS（TSA）的 CLAP 得分 ↑ 为 0.187，高于 NVS（TBO）的 0.113，低于 SMIIP-NV 的 0.257。在英文 Whisper-Large-V3 理解评测上，NVS（TSA）的标签位置距离 TPD ↓ 为 0.740，低于 CapSpeech 对照的 3.380 与 NVS（TBO）的 8.490，表明 TSA 对位置精度的主导收益。代价侧中文 Whisper 理解上 NVS（TSA）的 TPD 为 1.110，高于 NVSpeech 对照的 0.904，且英文生成 WER（词错率）为 3.498%，高于 CapSpeech 微调的 2.791%，SSIM（说话人相似度）亦未领先。

**适用边界与深读导览：** 结论成立前提是野外娱乐与广播类中文语音为主，数据集中文 36,925 个样本占 95.4%，英文仅 1,793 个样本占 4.6%，跨语种与低频类型泛化仍受限，检测阈值多来自简单观察而非系统搜索。正文贡献小节称超越最强基线并列出 CLAP 得分 0.110 与 0.100、IMOS 3.22 与 0.33，该组基线实为部分对照行而非最强 SMIIP-NV 行，且 0.33 应为 3.33 量级，原文如此报告，存在字面出入，原文未解释。在线演示页可对照试听标签位置与自然度现象，但论文未提供可核对的推理时延。深读应重点核查 TSA 相对 TBO 的位置增益是否在生成与理解双任务稳定成立，以及 SMIIP-NV 在 CLAP 存在度上反超的适用条件。

🔗 **开源资源**

- 论文所列链接：<https://nonverbalspeech38k.github.io/nonverspeech38k/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/nari-labs/dia> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 17. [生成音频质量评价如何摆脱数据集指纹](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792002-5b5ff2d6b7/)

> 英文题目：*[Robust Generative Audio Quality Assessment: Disentangling Quality from Spurious Correlations](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792002-5b5ff2d6b7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频质量评估](/audio-research-portal/papers/?concept=task.audio-quality)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11792002) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.16201v1.pdf)

👥 **作者与机构**

- Kuan-Tang Huang：Dept. Computer Science and Information Engineering, National Taiwan Normal University, Taiwan
- Chien-Chun Wang：Dept. Computer Science and Information Engineering, National Taiwan Normal University, Taiwan；E.SUN Financial Holding Co., Ltd., Taiwan
- Cheng-Yeh Yang：Dept. Computer Science and Information Engineering, National Taiwan Normal University, Taiwan
- Hung-Shin Lee：United Link Co., Ltd., Taiwan
- Hsin-Min Wang：Institute of Computer Science, Academia Sinica, Taiwan
- Berlin Chen：Dept. Computer Science and Information Engineering, National Taiwan Normal University, Taiwan

📌 **核心摘要**

**问题与瓶颈：** 任务是为生成式音频做自动质量评估，输入覆盖语音、音乐与通用音频，输出是 4 个维度的平均意见分 MOS，即人类感知质量评分，包含生产质量 PQ、技术保真，生产复杂度 PC、结构密度，内容享受 CE、审美吸引，以及内容可用性 CU、功能效用。现有主流路线在小规模主观标注下容易学到虚假关联，把训练集中高分样本附带的乐器音色、环境氛围或房间混响等与质量无关的声学签名当作高质量代理，在未见过的生成式场景上预测不可靠。AES-Natural 的训练集仅含 2544 个自然录音片段，约 31.6 小时，验证集仅 232 个片段，约 3.2 小时，而评测集是 3060 个机器生成样本，约 7.9 小时，这种自然先验到生成场景的跨越放大了上述偏差。

**核心思路与方法架构：** 与最接近基线 MultiGauss 相比，实质增量是保留其多变量高斯预测头，只在共享表示 h 后并联一条经梯度反转层 GRL 连接的域判别分支，GRL 即在反向传播时翻转梯度符号以迫使编码器丢弃域信息。沿一条样本看，冻结的 XLS-R 2B 编码器先把波形变为帧级自监督表示，此处用作通用声学编码器，再经卷积与池化压缩为 utterance 级隐向量 h，MOS 分支由此预测多维度均值向量 m 与协方差矩阵 Λ，域分支由此预测 D 维域向量 d，训练目标为 \(L_{total} = L_{task} + \lambda L_{adv}\)，其中 \(L_{task}\) 是高斯负对数似然损失，用于估计 m 与 Λ，\(L_{adv}\) 是域分类交叉熵损失，经 GRL 反转后驱动 h 域不变，推理时仅保留 MOS 分支而关闭域分支。冻结边界为 MultiGauss 下 XLS-R 冻结而 Audiobox-Aesthetics 下 WavLM 全量微调以允许对抗梯度回传。

**关键实验与核心代价：** 在 AES-Natural 评测集、系统级平均后计算的均方误差 MSE 与斯皮尔曼等级相关系数 SRCC 上，生产复杂度 PC 维度基线 MultiGauss 的 MSE 为 1.093，DAT-Source 变为 0.747，低于基线。同一 PC 维度的 SRCC 基线为 0.947，DAT-Source 为 0.969，高于基线。生产质量 PQ 维度的 MSE 基线为 0.557，DAT-Source 为 0.413，低于基线。同一 PQ 维度的 SRCC 基线为 0.942，DAT-Kmeans 为 0.953，高于基线。域粒度消融显示 PQ 维度在 K = 8 处取得作者报告的最均衡增益，约 \(\Delta SRCC \approx 0.011\) 与 \(\Delta MSE \approx 0.08\)，而 K = 10 时 MSE 仍有增益但 SRCC 回落到基线之下。代价方面，提高随机性的 High Dropout 导致统计显著退化，传统 L2 与随机标签 DAT-Random 只能改善部分 MSE 而 SRCC 不及方面专用策略，原文未披露参数量、可训练参数量、显存占用、RTF 或推理时延等部署成本。真值来自 10 位音频工程或音乐理论背景专家的听音标注。

**适用边界与深读导览：** 结论成立前提是从自然录音训练并在 disjoint 生成音频上评测，且必须按维度选用域定义，内容型维度偏向显式来源标签，技术与功能维度偏向隐式声学聚类，尚无同时整合两者的统一多分支模型。未覆盖的场景包括跨语种与跨采集设备的稳定性、长音频流式约束以及真实部署成本，原文也未提供可试听的演示页。深读时值得核查域标签含义与 λ 取值耦合是否夸大了方面专用规律，以及隐空间可视化与线性探测中域可分性不降反升的现象如何与排序能力提升自洽。

🔗 **开源资源**

- 论文所列链接：<https://github.com/610494/domainGRL> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 18. [无标注音画检索的三层语义一致性：层次化掩码自编码器解读](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791867-8b2415598f/)

> 英文题目：*[Hierarchical Semantic Correlation-Aware Masked Autoencoder for Unsupervised Audio–Visual Representation Learning](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791867-8b2415598f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791867) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.04229v1.pdf)

👥 **作者与机构**

- Donghuo Zeng：KDDI Research, Inc., Saitama, Japan
- Hao Niu：KDDI Research, Inc.,Saitama, Japan
- Masato Taya：KDDI Research, Inc., Saitama, Japan

📌 **核心摘要**

**问题与瓶颈：** 本文研究无监督音视频跨模态检索，输入为预提取的音频 128 维向量与视觉 1024 维向量，输出为共享检索空间中的 L2 归一化嵌入，检索依据余弦相似度排序，mAP（平均精度均值，越高越好 ↑）按类别相关性判定。现实片段常含多事件并发与时间错位，单锚点单正样本假设歪曲局部邻域几何并带来确认偏误。仅提供紧凑描述符时无法使用图像块掩码，跨模态正样本天然模糊，传统单正样本对比与浅层相关分析难以同时兼顾全局分布对齐与细粒度邻域保持。

**核心思路与方法架构：** 与最接近的单正样本对比加掩码自编码基线相比，实质增量是增加深度典型相关全局对齐、教师挖掘的软 top-k 多正样本对比与指数滑动平均教师蒸馏，并以可学习多任务权重协调重建、相关与对比目标，保留共享编码器与跨注意力融合主干。沿一条配对样本看，音频 128 维向量经 [128,1024,1024,1024] 编码器与视觉 1024 维向量经 [1024,1024,1024,1024] 编码器分别编码，再经 64 头跨模态注意力融合与线性投影得到 32 维嵌入。训练时学生掩码路径按 AVE 为 0.2 与 VEGAS 为 0.3 的比例对特征维度置零并以重建与软对比为目标，教师典型相关路径使用完整输入且阻断梯度并以动量 0.95 至 0.999 更新。推理时双模态均用完整输入经编码器与 10 维线性典型相关投影后做余弦检索，融合阶段的多头注意力加权与检索阶段的余弦相似度分工不同，全程为离线检索，论文中未提及流式或实时约束。

**关键实验与核心代价：** 在 AVE 音频到视觉方向 mAP 指标下，Ours 为 0.7747，CAV-MAE 为 0.6123，前者高于后者。在 AVE 双向平均 mAP 指标下，Ours 为 0.7737，CAV-MAE 为 0.6165，前者高于后者。在 VEGAS 双向平均 mAP 指标下，表 1 中 Ours 为 0.8026，CAV-MAE 为 0.7535，前者高于后者，此处不复述正文括号内相对增益百分比，因其与表 1 原始数值存在实质出入。消融中 AVE 平均 mAP 从完整模型的 0.7737 变为仅保留重建配置的 0.5693，该比较同时改变多个约束故只报告联合差异而不归因于单一因素。掩码率从 0.0 增大时检索性能先升后降，过度掩码破坏跨模态语义，图示趋势论文未给出具体数值。本文为检索任务，无人工主观 MOS 听测，也不涉及 UTMOS 与 DNSMOS 等神经代理指标。训练代价仅报告单张 RTX 3080 GPU 与 100 轮等配置，论文中未提及 RTF 或推理时延实测。

**适用边界与深读导览：** 结论成立前提是依赖 VGGish 与 InceptionV3 预提取特征以及类别定义的检索评测，未覆盖原始波形与像素输入、大规模开放域与在线部署，剩余错误集中于公共汽车与卡车等声视觉相似类别，反映类别固有歧义而非完全错位。表 1 与表 2 的 VEGAS 完整模型平均 mAP 分别为 0.8026 与 0.8156，表 2 第 2 至第 4 行勾选相同但数值不同，原文未解释，此处照录。深读可围绕全局子空间、局部多正样本邻域与样本充分性三层约束如何分工塑造检索几何，并核查消融联合差异与掩码率权衡的证据边界。

🔗 **开源资源**

- 代码相关资源：<https://github.com/ZenzenDatabase/UnsupervisedMAE> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 19. [语音如何同时驱动口型与情绪：EmoFace 的双分支融合解读](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792020-4506f34497/)

> 英文题目：*[EmoFace: Emotion-Content Disentangled Speech-Driven 3D Talking Face Animation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11792020-4506f34497/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.9/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11792020) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2408.11518v3.pdf)

👥 **作者与机构**

- Yihong Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Liang Peng：机构信息未能从会议 PDF 纯文本可靠映射
- Xianjia Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Jianqiao Hu：机构信息未能从会议 PDF 纯文本可靠映射
- Xiandong Li：机构信息未能从会议 PDF 纯文本可靠映射
- Wenxiong Kang：机构信息未能从会议 PDF 纯文本可靠映射
- Songju Lei：机构信息未能从会议 PDF 纯文本可靠映射
- Huang Xu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文处理语音驱动的三维情感谈话脸动画，输入为语音波形、情绪强度与说话风格独热向量及人物模板网格，输出为与语音帧对齐的三维网格顶点偏移序列。既有主流路线多聚焦唇形同步而忽视情绪与面部运动关联，难以同时保证口型准确与全脸表情真实。情绪与内容在语音中耦合且面部网格具有非欧拓扑，抽象系数估计会丢失空间相关性，而变换器解码器自回归推理存在误差累积，教师强制训练在切换至推理时因见不到真实历史而出现暴露偏差。

**核心思路与方法架构：** 与最接近的 FaceFormer 类变换器基线相比，本文增量在于保留变换器解码器对齐音频与运动模态，同时新增情绪与内容双流解耦、中间监督与可学习时空融合，并以自生长策略替代单一教师强制。沿一条样本追踪，16 kHz 语音经预训练语音特征提取器 wav2vec 2.0 得到情绪特征与内容特征，再经各自变换器解码器生成情绪驱动与内容驱动的顶点偏移，论文未说明该提取器是否冻结。两路偏移由融合模块 Mesh Attention 加权求和，Mesh Attention 是用于估计两分支在时空各顶点贡献权重的融合模块，其核心算子 SpiralConv3D 是用于在网格空间邻域与时间邻域聚合特征的三维图卷积，最佳配置为扩张 2、核尺寸 18、时间窗 3，推理时以前序预测网格自回归生成后续帧并可用独热向量操控风格与强度。

**关键实验与核心代价：** 在 3D-RAVDESS 测试划分唇部顶点误差（Lip Vertex Error，LVE）↓ 指标下，EmoFace 为 4.8863 × 10-5 mm，SelfTalk 为 6.2560 × 10-5 mm，前者低于后者。在同一划分眼部与前额顶点误差（Emotional Vertex Error，EVE）↓ 指标下，EmoFace 为 0.9509 × 10-5 mm，SelfTalk 为 1.5685 × 10-5 mm，前者低于后者。在 VOCASET 测试划分 LVE ↓ 指标下，EmoFace 为 2.8669 × 10-5 mm，SelfTalk 为 3.2238 × 10-5 mm，前者低于后者。但在同一数据集 EVE ↓ 指标下，EmoFace 为 0.4664 × 10-5 mm，SelfTalk 为 0.4562 × 10-5 mm，前者高于后者，构成例外。在 3D-RAVDESS 消融中去掉融合模块的配置 LVE 为 10.7420 × 10-5 mm，完整 EmoFace LVE 为 4.8863 × 10-5 mm，前者高于后者。在同一消融中去掉自生长的配置 LVE 为 5.3898 × 10-5 mm，完整 EmoFace LVE 为 4.8863 × 10-5 mm，前者高于后者。用户研究采用人工平均意见分（Mean Opinion Score，MOS）↑ 而未用神经代理指标，情绪表达项 EmoFace 与 EmoTalk 并列 3.9，且未报告听众数与置信区间，计算代价仅定性提及三维图卷积开销大而未实测延迟或吞吐。

**适用边界与深读导览：** 结论成立依赖 FLAME 拓扑下 5023 个顶点、前视平滑网格、已知说话风格与情绪强度独热向量，以及对未见主体借用训练身份条件驱动的前提。未覆盖与音频无关的眨眼等运动、大计算量下的部署约束，以及野外长语音的定量误差，补充视频仅被提及而未提供可访问链接。值得深读的线索是交叉重建监督如何让内容分支管唇形而情绪分支管眼额运动，融合权重图在口部下颌与眼区的分布，以及三阶段调度如何缓解误差累积。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 20. [超低码率语音编码中语义先验何时有效、何时退休](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790640-d17c55d111/)

> 英文题目：*[SPG-Codec: Exploring the Role and Boundaries of Semantic Priors in Ultra-Low-Bitrate Neural Speech Coding](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790640-d17c55d111/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.6/10 | 技术严谨 6.8/10 | 实验充分 6.4/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790640) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.26296v1.pdf)

👥 **作者与机构**

- Mingyu Zhao：Tsinghua Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Zijian Lin：Tsinghua Shenzhen International Graduate School, Tsinghua University, Shenzhen, China
- Kun Wei：Tencent, Shenzhen, China
- Zhiyong Wu：Tsinghua Shenzhen International Graduate School, Tsinghua University, Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 神经语音编码 (neural speech coding) 的输入为 16 kHz 波形，输出为经离散码重建的同采样率波形，码率覆盖 1.5 kbps 至 12 kbps。在 1.5 kbps 左右的极低码率下，可用比特无法同时承载语言内容与音色韵律等声学细节，纯声学重建模型出现音素坍缩与含糊，即作者所称语义坍缩。此时瓶颈已从频谱失真最小化转向语言完整性保持，单纯增大声学码本难以恢复可懂度，编码器需要外部语义先验从压缩线索中约束或补全合理语音内容。

**核心思路与方法架构：** 与最接近的纯声学残差向量量化生成式基线相比，本文增量是保留卷积编解码骨干并增加冻结语义约束，再以随码率变化的权重调节语义强度。以 1 秒 16 kHz 输入为例，16000 个采样点经编码器下采样为隐表示 \(z\)，经残差向量量化 (Residual Vector Quantization, RVQ) 以可变层数 \(N_q\) 量化为离散码，再经基于 HiFi-GAN 的解码器重建波形。训练时同一冻结编码器实例以共享权重先后作用于原波形 \(x\) 与重建波形 \(\hat{x}\)，经层归一化后取 \(L_1\) 距离作为语义损失，不引入额外可学习参数，必要时重采样至先验要求的 16 kHz。冻结边界为 HuBERT-base 与 Whisper-base 编码器冻结而骨干与判别器可更新，推理时通过增减 \(N_q\) 切换 1.5 kbps、3.0 kbps、6.0 kbps 与 12 kbps，骨干采用因果卷积但论文未报告流式时延或实时测量。

**关键实验与核心代价：** 在 LibriSpeech 的 test-clean 与 test-other 划分上，词错率 (Word Error Rate, WER ↓) 以独立 Whisper-large-v2 转写评测，1.5 kbps 下基线 test-clean WER 为 43.4%，加入 HuBERT 先验后为 38.6%，后者低于前者。在同一 1.5 kbps 设置下，test-clean 到 test-other 的泛化差距基线为 +35.9%，加入 Whisper 先验后为 +19.7%，后者低于前者，但 Whisper 在 test-clean 上为 44.7%，高于基线的 43.4%。在 3.0 kbps 的 HuBERT 权重灵敏度分析中，甜点权重 \(α\) 在 0.05 至 0.1 附近，过约束 \(α = 0.2\) 时感知语音质量评估 (Perceptual Evaluation of Speech Quality, PESQ ↑) 从 ≈ 1.96 变为 ≈ 1.85。在 1.5 kbps 的打乱先验负对照中，正常 Whisper 先验余弦相似度为 0.968，打乱后为 0.374，后者低于前者。论文同时报告 6.0 kbps 处 WER 相对改善不足 1%，PESQ 相对改善接近零且 Whisper 略为负值，并报告 Whisper 在洁净 1.5 kbps 下幻听率降低约 26%。训练代价为 8 张 NVIDIA V100 上 100 轮、批量大小 64，推理时延与吞吐未报告。本文无人工主观平均意见分 (Mean Opinion Score, MOS ↑) 听测，感知结论仅依赖 PESQ、短时客观可懂度 (Short-Time Objective Intelligibility, STOI ↑) 与尺度不变信号失真比 (Scale-Invariant Signal-to-Distortion Ratio, SI-SDR ↑) 等客观指标。

**适用边界与深读导览：** 结论成立前提是英文朗读、16 kHz、train-clean-100 训练与上述四档码率及冻结 base 规模先验，未覆盖真实信道、多语种、音乐与通用音频、端侧实时部署与主观听感一致性。值得深读的是低码率必需与高码率冗余的切换点是否随说话人、噪声与先验类型漂移，以及声学纹理保持与语言一致性之间的权重取舍如何在可懂度不塌缩前提下守住自然度。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 21. [曼巴增强隐式运动学习如何实现音频驱动肖像动画](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790736-e5a3713c61/)

> 英文题目：*[Mamba-Enhanced Implicit Motion Learning for Audio-Driven Portrait Animation](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790736-e5a3713c61/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.0/10 | 技术严谨 6.0/10 | 实验充分 7.2/10 | 清晰度 5.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790736) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.03402v2.pdf)

👥 **作者与机构**

- Xuan Wei：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Jiahui Chen：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Kaiheng Li：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Mingyu Shao：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China
- Qingqi Hong：Department of Digital Media Technology, School of Film, Xiamen University, Xiamen, China；National Institute for Data Science in Health and Medicine, Xiamen University, Xiamen, China；Institute of Artificial Intelligence, Xiamen University, Xiamen, China

📌 **核心摘要**

**问题与瓶颈：** 音频驱动肖像动画以单张静态源图像与语音音频为输入，输出时间连贯的人像运动视频，需要同时保持身份一致、唇动同步、头部姿态与手势自然。显式关键点与薄板样条等线性运动建模对大姿态与遮挡敏感，易产生抖动、鬼影与身份特征误迁移。现有路线把运动预测与渲染耦合或仅用单一音频条件，难以兼顾细粒度时序连续与长时风格一致。

**核心思路与方法架构：** 与最接近的运动解耦扩散基线相比，本文保留运动预测与渲染解耦的两阶段管线，但把显式关键点改为隐式偏差场，并以深度分层注意力与 Mamba 全局/局部音频条件增强时序建模。沿单条样本看，256×256 源图像与对应音频段先经图像编码器与运动编码器得到运动特征，再经偏差图像 Transformer (Deviation Image Transformer， DIT) 生成空间偏移偏差图，经潜运动偏差解码器 (Latent Motion Deviation Decoder， LMDD) 融合深度与外观后变形渲染为视频帧。隐式深度特征估计把特征沿深度轴展开为 Sd 层并以 Sigmoid 权重加权以区分位移尺度，外观提取器编码身份向量以减少误迁移，运动特征维度为 768×(N+1) 并重排为 8×8×12，每帧生成 λ 张偏差图，变形特征维度为 H×W×Sd×N。第一阶段从零训练基座，第二阶段用 Mamba 全局分支维持跨段风格一致、局部分支刻画段内动态，并以前 4 帧运动特征作弱监督条件，推理时由扩散模型直接从音频与源图像预测运动特征再交由预训练基座解码，是否流式与因果约束论文中未说明，音频采样率未提及。

**关键实验与核心代价：** 在 MEAD 谈话头任务同一划分下比较图像质量，Ours 的 FID (Fréchet Inception Distance，越低越好) 为 30.501，MCNet 为 33.141，前者低于后者。在同一划分下比较视频质量，Ours 的 FVD (Fréchet Video Distance，越低越好) 为 92.179，LivePortrait 为 102.980，前者低于后者。在同一划分下比较 PSNR (Peak Signal-to-Noise Ratio，越高越好)，Ours 为 34.661，MCNet 为 32.804，前者高于后者。在同一划分下比较 LSE-C (Lip Sync Error Confidence，越高越好)，Ours 为 2.672，MCNet 为 1.812，前者高于后者。作为例外，在同一划分下比较 Headpose (越低越好)，LivePortrait 为 1.348，Ours 为 1.465，前者低于后者。在 PATS 共语手势测试集同一设置下，Ours 的 FID 为 19.246，S2G-MDDiffusion 为 25.325，前者低于后者。同一设置下 Ours 的 FVD 为 54.456，S2G-MDDiffusion 为 109.424，TANGO 为 168.313，前者低于后两者。同一设置下 Ours 的 DIV (Diversity，越高越好) 为 7.159，S2G-MDDiffusion 为 6.280，前者高于后者。同一设置下前四列 Ours 的 Headpose 为 1.115，S2G-MDDiffusion 为 1.333，前者低于后者；PSNR 为 28.835 对 28.500，SSIM (Structural Similarity，越高越好) 为 0.905 对 0.894，LPIPS (越低越好) 为 0.027 对 0.040，均以前者更优。代价方面，去掉 DIT 中 Transformer 后 PATS 的 FVD 从 54.456 变为 153.641，明显回升。生成 1 秒 25 fps 视频的音频到视频耗时 Ours 为 1.515 s，AniPortrait 为 11.816 s，Hallo2 为 22.088 s，前者低于后两者，但图像到图像耗时 FOMM 在摘录中显示为 0.828 s，LivePortrait 为 1.127 s，均低于 Ours 的 1.322 s，且硬件型号、批量与测量协议论文中未提及，不作实测高效断言。全文仅用 LSE-C/LSE-D 等同步指标与图像视频客观指标，未提供人工主观 MOS (Mean Opinion Score，越高越好) 或用户研究。

**适用边界与深读导览：** 结论成立前提为 256×256 25 fps 的驱动视频加源肖像输入与所测 MEAD、自采 DiverseHeads 及 PATS 四人子集划分，未覆盖大幅姿态外推、长时漂移与实时部署的系统验证。在 DiverseHeads 上 Ours 的 FID 为 23.718，FVD 为 77.267，PSNR 为 29.213，SSIM 为 0.908，LSE-D 为 9.248，LSE-C 为 2.777，均优于所列基线，仅 Headpose 上 LivePortrait 更优，与 MEAD 趋势一致。论文未提及代码、权重与 380 小时数据的获取方式，也未给出在线演示。建议深读时沿同一音频样本核对第一阶段重建目标与第二阶段推理预测的运动特征是否一致，并对照全局与局部 Mamba 条件及阈值掩码对遮挡与抖动的实际约束。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 22. [空间音频惊讶如何提前预知 360 视频转头](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790810-ce89a0c7d2/)

> 英文题目：*[Self-Learning Surprise Detection in Spatial Audio for Viewport-Aware 360-Video Streaming](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790810-ce89a0c7d2/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[异常声音检测](/audio-research-portal/papers/?concept=task.anomaly-detection)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **信号**：[空间音频信号](/audio-research-portal/papers/?concept=signal.spatial-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.8/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790810) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.02629v3.pdf)

👥 **作者与机构**

- Arman Nik Khah：Department of Computer Science, The University of Texas at Dallas, Richardson, TX, USA
- Ravi Prakash：Department of Computer Science, The University of Texas at Dallas, Richardson, TX, USA

📌 **核心摘要**

**问题与瓶颈：** 360 度视频覆盖全向球面，但头戴显示器每次仅可见其中视口小块，若整球高码率传输则带宽代价过高，系统须提前预测用户未来注视方向并预取对应分块。当前主流视口预测仅依赖视觉显著性、目标检测、运动矢量或历史头部轨迹，对发生在当前视野外的声音毫无感知。当身后出现汽车鸣笛、关门声或陌生人声时，用户会快速转头，而视觉模型无法预判转向，恰在注意力最高时出现质量跌落。人类听觉显著性具有上下文与时间依赖，持续警笛的起始比持续段更抓耳，寂静图书馆中的耳语比音乐会中的喊叫更意外，来自新方向的陌生声比已知方向的重复声更易引发注意，建模这种随适应而衰减的期望偏离是关键难点。

**核心思路与方法架构：** 与球面视觉 Transformer 显著性基线相比，本文增量是保留视觉热力图分支并新增一路自学习空间音频惊讶分支，再以惊讶度驱动门控融合。沿 FOA 输入追踪，24 kHz 四通道帧先经固定正交投影以 100 倍压缩至 240 帧每秒，再按方向权重投影到十二面体 20 个顶点上，每点得到 4 维方向调制特征。20 个节点以对应棱长的距离阈值连成 30 条边的稀疏球面图，边上保存三维位移向量。SE(3) 等变图网络以球谐分解边方向并经两次张量积传播，输出每节点 64 个旋转不变标量与 16 个旋转等变三维向量，合计 112 维，经平均池化得单帧嵌入。门控循环单元累积历史得到上下文并预测未来潜表示，双自监督目标联合训练使惊讶在事件起始处冲高并随上下文适应而衰减，直击能量持续高位却不再抓耳的根因。推理时用均方误差度量预测偏离得到惊讶分，再经可学习 Sigmoid 门映射为混合权重，低惊讶倚重视觉，高惊讶转向音频指向。

**关键实验与核心代价：** 在 AVTrack360 数据集上，以大于 30 °/s 角速度为阈值算法分离出 450 个音频触发转头事件，等于 30 °/s 时的归属原文未说明。在瓦片重叠率 TOR 越高越好指标下，一般观看子组中轨迹基线为 0.91 ± 0.04，视觉显著性基线为 0.93 ± 0.03，所提混合方法为 0.92 ± 0.03，三者基本持平。在惊讶事件子组中轨迹基线为 0.23 ± 0.11，视觉显著性基线为 0.46 ± 0.15，所提混合方法为 0.87 ± 0.08，高于两个基线，作者报告惊讶信号领先转头约 200 ms 出现，配对 t 检验 p < 0.01。在 4K 分辨率 4 × 8 分块的 MPEG-DASH 仿真中，码率越低越好，视觉基线为 15.2 Mbps，所提方法为 12.4 Mbps，低于基线，原文报告相对改善为 -18.4%。浪费带宽比越低越好，视觉基线为 38.2%，所提方法为 21.8%，低于基线，原文报告相对改善为 -42.9%。被观看内容的结构相似性指数 SSIM 越高越好，视觉基线为 0.86，所提方法为 0.94，高于基线，原文报告相对改善为 +9.3%。代价方面，论文未提供人工主观听测，未报告推理时延与吞吐，替代融合策略仅文字提及趋势相当而无可核对数字。

**适用边界与深读导览：** 结论成立前提是输入为四通道一阶 Ambisonics 空间音频并在服务端或边缘端于 ingest 阶段运行惊讶检测，而非在头戴端实时解码，同时评测集中于可分离的单主导声源转头事件。未覆盖多声源混叠、强混响与噪声下的方向模糊，以及新颖但不重要声音与重要但不新颖语音的语义区分，持续响亮事件的衰减曲线也仅以示意说明而无逐帧数值。值得细查的是球面采样权重与等变向量如何把惊讶分映射到球面坐标并驱动混合权重在响亮持续段保持低位，原文未给出该映射公式，这决定了带宽节省能否从受控转头事件推广到更杂乱的实景流。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 23. [只用 5 样本标注实现跨语言情绪共振](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790678-a86b51232d/)

> 英文题目：*[Semantic–Emotional Resonance Embedding: A Semi-Supervised Paradigm for Cross-Lingual Speech Emotion Recognition](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790678-a86b51232d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[半监督学习](/audio-research-portal/papers/?concept=method.semi-supervised)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.6/10 | 技术严谨 6.8/10 | 实验充分 6.7/10 | 清晰度 5.2/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790678) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.07417v1.pdf)

👥 **作者与机构**

- Ya Zhao：School of Computer Science and Technology, Xinjiang University, Urumqi, China；Pengcheng Laboratory Xinjiang Network Node；Xinjiang Multimodal Intelligent Processing and Information Security Engineering Technology Research Center；Joint Research Laboratory for Embodied Intelligence, Xinjiang University；Joint International Research Laboratory of Silk Road Multilingual Cognitive Computing, Xinjiang University
- Yinfeng Yu：School of Computer Science and Technology, Xinjiang University, Urumqi, China；Pengcheng Laboratory Xinjiang Network Node；Xinjiang Multimodal Intelligent Processing and Information Security Engineering Technology Research Center；Joint Research Laboratory for Embodied Intelligence, Xinjiang University；Joint International Research Laboratory of Silk Road Multilingual Cognitive Computing, Xinjiang University
- Liejun Wang：School of Computer Science and Technology, Xinjiang University, Urumqi, China；Pengcheng Laboratory Xinjiang Network Node；Xinjiang Multimodal Intelligent Processing and Information Security Engineering Technology Research Center；Joint Research Laboratory for Embodied Intelligence, Xinjiang University；Joint International Research Laboratory of Silk Road Multilingual Cognitive Computing, Xinjiang University

📌 **核心摘要**

**问题与瓶颈：** 跨语言语音情感识别的输入是不同语言的语音波形，输出是说话人的情感类别，目标是在未见语言上复用源语言的情感知识。现有主流路线依赖目标语言大量情感标注做监督学习，或依赖平行语料与人工对齐的特征翻译与对抗对齐，隐含假定存在与语言无关的静态情感特征空间。论文指出该假定忽视文化表达差异与声学多样性，且全局统计特征难以捕捉由基频骤升与能量骤降等瞬时声学爆发驱动的动态情感过程，导致低资源语言难以达到高资源语言性能。

**核心思路与方法架构：** 与最接近的静态特征加分布对齐基线相比，本文的实质增量是保留预训练语义编码的同时新增瞬时动态支路，并以情感高光处的共鸣相似度驱动无标注样本自组织，而非仅做标签扩展。沿一条源语言或目标语言的无标注样本看，异构编码器先输出上下文相关的高层嵌入序列 \(H = E(x) \in R^{T \times d}\)，其中 \(T\) 为帧数，\(d\) 为编码维度，标注路径使用 wav2vec2.0-base，无标注路径按语言选用 whisper-large-v3、wavlm-large、hubert-base 与 wav2vec2-large 并做部分微调且输出维度保持一致。瞬时动态特征提取器用于捕捉音高、响度与音色三要素的帧间突变，它从基频、能量包络、第二维梅尔倒谱系数与频谱质心组成静态向量并计算归一化帧差，再经语义门控加权得到动态向量并与语义嵌入拼接为 \(U(t) = [H(t); r(t)] \in R^{d+4}\)。瞬时共鸣场用于度量跨语言情感高光的共鸣强度并检索最共鸣帧，三重共鸣交互链损失则用欧氏距离做原型融合与双实例约束，共同将样本逐步引导入情感结构。

**关键实验与核心代价：** 在 EmoDB、eNTERFACE、CASIA 与 EMOVO 构成的 12 项跨语言任务上，以非加权平均召回率（unweighted average recall, UAR，越高越好 ↑）为指标并采用 5 折交叉验证，正文称 SERE 平均 UAR 为 47.75%，表 1 末列报告为 48.55%，表 2 末列报告为 47.75%，三者口径不一致，原文如此报告，存在字面算术出入，原文未解释。同一表内 C→E 任务上 SERE 为 40.52%，高于该列可比基线中较高的 JIASL 的 37.76%，E→C 任务上 SERE 为 40.05%，高于该列较高的 LRJDA-IS10 的 38.40%。反例上 B→O 任务 SERE 为 51.98%，低于同列 SimSiam 的 61.59%，O→B 任务 SERE 为 37.58%，低于同列 BYOL 的 78.96%。代价侧同一消融表内完整 SERE 平均为 47.75%，去掉 \(Lproto\) 与 \(Ldual\) 后降为 41.68%，论文未提供人工主观听测，未披露推理时延与显存等部署代价。

**适用边界与深读导览：** 结论成立前提是源语言仅需少量标注且目标语言无标注，并依赖与语言匹配的预训练编码器与一致的输出维度，论文称仅需源语言 5-shot 标注，但 5-shot 的类别采样方式与目标划分细节未说明。未覆盖噪声、远场、代码转换或语系外语言的失效情形，也未验证实时与端侧约束。论文中未提及音频演示页，无法对照试听验证高光共鸣现象。建议深读时紧扣同一无标注样本如何先被共鸣相似度检索锚定再被原型距离融合，以及表 1 与表 2 后 6 列错位时应以哪一表为准，原文未解释。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 24. [语义感知打断检测：真实基准、时间代价与大模型判别](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790681-596a8973d9/)

> 英文题目：*[Semantic-Aware Interruption Detection in Spoken Dialogue Systems: Benchmark, Metric, and Model](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11790681-596a8973d9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 6.5/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790681) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.24144v1.pdf)

👥 **作者与机构**

- Kangxiang Xia：Qwen Team, Alibaba
- Bingshen Mu：Qwen Team, Alibaba
- Xian Shi：Qwen Team, Alibaba
- Jin Xu：Qwen Team, Alibaba
- Lei Xie：Independent Researcher

📌 **核心摘要**

**问题与瓶颈：** 口语对话系统追求的全双工交互要求系统在说话的同时监听用户，并在用户真正抢话时及时让出话轮。现有主流路线两极分化：基于语音活动检测（VAD，Voice Activity Detection）的方法把任何人声能量都当作打断信号，常把起确认作用的后通道反馈误判为打断，频繁错误停止；端到端模型虽对后通道反馈更稳健，但从用户意图出现到停止输出的延迟过长，无法及时响应。更根本的瓶颈在评测侧：已有自动化基准多用大模型生成文本再经语音合成得到测试音频，缺少真实对话中的时机、韵律与情绪混合线索，且缺少把误触发鲁棒性与响应及时性统一为单一时间代价的综合指标，难以指导模型优化。

**核心思路与方法架构：** 本文与最接近基线的实质增量是从纯声学能量触发转向语义意图理解，并配套提供真实数据基准与统一代价指标。作者构建 SID-Bench 基准，全部取自真实人人对话，含中英双语约 10 h 音频共 3,700 个实例，覆盖开头打断、中间打断、非打断及噪声/静音条件。检测模型 SID-model 由音频编码器 Audio Transformer（AuT）与解码器 Qwen-0.6b 组成，正文作 Qwen-0.6b，图注作 Qwen3-0.6b，所引文献为 Qwen3 Technical Report，前者从原始信号抽取高维声学嵌入，后者对累积帧序列做二分类，判断是否已构成真正打断意图。训练采用两阶段范式，先在大规模语音识别数据上做模态对齐预训练，再在与 SID-Bench 同流程标注的双语对话语料上微调：对含真值中断点 Tbreak 的话语做随机时长裁剪，若片段终点晚于 Tbreak 则标为正例 Y，否则为负例 N。另设一词时移延迟确认与边界密集采样，要求每个原始话语至少有两个片段分跨 Tbreak 两侧。推理时把流式音频块累积拼接后输入，仅当连续 K 步均输出打断且 K = 3 时才下发停止指令，以抑制边界抖动。

**关键实验与核心代价：** 在 SID-Bench 平均条件下，SID-model 的平均惩罚时间 APT（Average Penalty Time）为 0.711 s，低于最强基线 Freeze-Omni 的 2.129 s；在同一平均条件下，SID-model 的误打断率 FIR（False Interruption Rate）为 0.138，高于 Moshi 的 0.118 但远低于 Freeze-Omni 的 0.532，而其打断响应延迟 IRL（Interruption Response Latency）为 0.389，高于 FSMN-VAD 的 0 但远低于 Moshi 的 2.517；在噪声/静音条件下，SID-model 的 FIR 为 0.026，低于 Freeze-Omni 的 0.154，其 APT 为 0.215，同样低于 Freeze-Omni 的 1.658。最显著代价在对照侧显现：FSMN-VAD 虽名义 IRL 为 0，但其平均 FIR 达 0.840，平均 APT 达 3.627 s，说明单纯求快带来整轮时长量级的误触发损失；Moshi 平均 IRL 达 2.517 s，平均 APT 达 3.192 s，说明过度谨慎同样不可用。

**适用边界与深读导览：** 上述结论成立于中英双语人人对话及拼接静音与雨声、键盘声等环境噪声条件下，未覆盖更多语种、远场混响或强重叠多说话人部署场景，且 APT 与人类感知判断的相关性尚未实测。本文未提供人工听测，训练语料规模与超参数披露不足，复现时需以公开仓库核对标注与评测细节。值得深读的是语义 `<break>` 如何把后通道反馈与实质意图切分、APT 如何把一次误触发折算为整轮时长损失，以及连续 3 步确认如何在意图证据不足时压住抖动而在证据充分时仍及时停止。

🔗 **开源资源**

- 论文所列链接：<https://github.com/xkx-hub/SID-bench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---

### 25. [音素感知语音编码如何缓解唇音对准歧义](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791380-1a25b519e5/)

> 英文题目：*[PASE: Phoneme-Aware Speech Encoder to Improve Lip Sync Accuracy for Talking Head Synthesis](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791380-1a25b519e5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791380) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2504.05803v3.pdf)

👥 **作者与机构**

- Yihuan Hunag：机构信息未能从会议 PDF 纯文本可靠映射
- Liu Jiajun：机构信息未能从会议 PDF 纯文本可靠映射
- Yanzhen Ren：机构信息未能从会议 PDF 纯文本可靠映射
- Wuyang Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Zongkun Sun：机构信息未能从会议 PDF 纯文本可靠映射
- Jun Xue：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 说话头合成以语音与参考视觉为条件输入，以视频为输出，唇形准确度高度依赖语音特征。现有主流路线直接复用为语音识别或说话人识别设计的声学特征，如 DeepSpeech、HuBERT、Wav2Vec 2.0 与 Whisper，目标是增强音素在声学域的可分性。音素指区分语义的最小声音单位，视位指与音素对应的典型唇形，两者呈多对多关系，例如 /t/ 与 /d/、/k/ 与 /g/ 唇形相近但声带振动不同，同一音素 /aɪ/ 在不同情绪下唇形也不同。Mel 频谱保留 0.3 kHz 至 4 kHz 共振峰而压制 4 kHz 以上高频，25 ms 级帧分辨率难以刻画 80 ms 至 120 ms 的爆破音闭合张开动态，渲染模型仅靠特征相加或注意力做弱对齐，导致唇形不准与模糊。

**核心思路与方法架构：** 与保留渲染模型、仅替换输入特征的最接近基线相比，增量是引入独立即插即用编码器 PASE，保留 SyncTalk 与 TalkingGaussian 渲染结构不变。PASE 用短时傅里叶变换频谱保留 0 至 8 kHz 全频带细节，用门控循环单元建模音素级时序，用多通道卷积网络提取唇时空特征。沿同一音素段样本追踪，音素区间语音经 STFT 与 8 层 GRU 得到音频锚点特征，同一区间 25 fps 唇图经 CNN 得到视觉特征，训练期对二者随机掩码并重建，音素标签嵌入后与音频特征相加形成查询向量，与视觉键值做交叉注意力融合，再以对比损失拉近正对、推远负对。训练目标为对比损失加带权重的重建损失，推理时以音频分支输出驱动渲染，视觉分支不再参与，该后半为依据即插即用描述的推断，冻结范围与音素标签在推理时的来源论文未说明。

**关键实验与核心代价：** 在 NeRF 渲染下 LSE-C（唇同步错误置信度，越高越好）指标上，HuBERT 为 7.6599，PASE 为 8.7098，高于前者，原文报告相对改善为 13.7%。在同一设置下 LSE-D（唇同步错误距离，越低越好）指标上，HuBERT 为 7.1402，PASE 为 6.1255，低于前者，原文报告相对改善为 14.2%，两者均接近真值 8.8302 与 6.0570，该 13.7% 与 14.2% 口径均为 NeRF 下相对 HuBERT，不适用于 3DGS。在 3DGS 渲染下 LSE-C 指标上，HuBERT 为 5.0660，PASE 为 8.3487，高于前者。在同一设置下 LSE-D 指标上，HuBERT 为 9.2126，PASE 为 6.6705，低于前者。人工平均意见分 MOS（越高越好）上，12 名志愿者对 20 个片段按 1 分至 5 分评分，唇同步准确度 PASE 为 4.27，高于次优 HuBERT 3.17，与 LSE-C 与 LSE-D 代理指标方向一致，图像质量 4.02 与视频真实感 3.82 也均为表 V 行内最高。消融在 NeRF LMD（关键点距离，越低越好）指标上，Mel 加 GRU 为 3.1194，STFT 加 GRU 为 2.8725，低于前者。代价上参数量 PASE 为 37.7M，低于 Wav2Vec 2.0 317M，推理时间为 4.72 ± 0.2 s，长于 Wav2Vec 2.0 3.41 ± 0.3 s，显存为 2051.5 MB，低于 4805.3 MB，原文同时报告 8.8 倍参数减少与 57.3% 显存降低，其中 8.8 倍与表中 317M 与 37.7M 字面相除存在出入，原文未解释。

**适用边界与深读导览：** 结论成立前提是 LRS2 训练、Montreal Forced Aligner 音素切分、同一 25 fps 与 512 x 512 且人物居中的精心剪辑视频，以及 SyncTalk 与 TalkingGaussian 两条链路。未覆盖多身份泛化、跨语言、真实噪声与遮挡定量，以及情绪导致的同一音素多唇形残余，论文未提及在线演示。值得深读的线索是音素锚点是否增加推理依赖、STFT 全频带与 GRU 时序各自贡献如何分离、代理指标与人工评分一致性在 NeRF PSNR 例外处如何取舍。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

---

### 26. [机器人如何唱歌：先合成会唱歌的虚拟形象再映射到电机](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791715-9667770992/)

> 英文题目：*[SingingBot: An Avatar-Driven System for Robotic Face Singing Performance](/audio-research-portal/posts/conference-icme-2026-conference-paper-id-icme2026-11791715-9667770992/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 6.2/10 | 技术严谨 6.5/10 | 实验充分 6.3/10 | 清晰度 5.8/10 | 影响力 5.0/10 | 开源 3.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：后50% | 文档类型：系统技术报告

会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791715) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2601.02125v1.pdf)

👥 **作者与机构**

- Zhuoxiong Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Xuanchen Li：机构信息未能从会议 PDF 纯文本可靠映射
- Yuhao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Fei Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Yichao Yan：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaokang Yang：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 唱歌要求机器人在旋律与节奏约束下持续咬字并联动表情，输入为 T 帧歌声音频，输出为 T 帧机器人动作序列，每个动作向量维度为 d 且控制值在 0 到 1 之间。已有预设表情插值路线受限于表情库规模，难以刻画长元音与细腻情绪变化。另一类从配对数据学习音频或图像到电机参数映射的方法多针对日常对话短句，其中稀疏 2D 关键点丢失外观而难以传达情绪，虚拟模仿器又因训练数据少而泛化不足。静态表情匹配更忽略时序连贯的情绪表达，已有评测多只看唇同步而缺少对情绪丰富度的定量刻画，无法满足歌唱对连贯性与情绪广度的要求。

**核心思路与方法架构：** 与直接回归基线相比，本工作保留以混合形状系数为中间表示的思路，改动在于用大规模人类先验的视频扩散模型生成虚拟歌唱头像作为驱动源，并以人工设计的语义分段映射代替黑盒学习，从而覆盖更大的表情空间。给定一段歌声与 1 张参考肖像及文本提示，预训练视频扩散模型合成 h×w×3 的 2D 肖像视频，再由特征提取器逐帧提取 52 维 ARKit 标准混合形状系数，该系数以肌肉动作语义量化表情强度且与身份无关，并经高斯平滑抑制抖动。对第 j 个语义的强度标量，以分段线性函数在阈值区间内映射到执行器增量，其中阈值与斜率截距均为人工设计，非对称共用执行器处取左右平均，无对应自由度的语义直接置零。最终控制将静息位姿与全部有效映射求和融合，并将 3 自由度头部位姿线性映射到颈部 3 个电机。原文仅称采用预训练模型与手动设计，据此推断生成与映射本身无训练，系统采用远端生成加本地执行的流程，未声称流式或实时。

**关键实验与核心代价：** 在 40 段时长 3 到 4 秒的多语言多情感歌声测试集上，以最强可比基线 Zhu 等的直接回归方法为对照，原文指标唇同步误差距离 LSE-D ↓ 越低越好，本文方法为 11.095，低于 Zhu 等的 12.428。在同一测试集上，原文指标唇同步置信度 LSE-C ↑ 越高越好，本文方法为 2.313，高于 Zhu 等的 1.504。在同一测试集上，原文指标情感动态范围 EDR ↑ 越高表示效价-唤醒空间情绪越广，本文方法为 0.0389，高于 Zhu 等的 0.0021，原文称之为一个数量级以上差异。消融中去掉头像驱动后 EDR 为 0.0038，去掉扩散先验后 EDR 为 0.0035，均远低于完整方法的 0.0389，但两消融均引入 EmoTalk 信号故不能单归因于某一项。40 名参与者对 7 秒片段的 1 到 5 分主观评分中，本文方法在真实感 3.02、情绪共鸣 3.05 与唇同步 3.57 上高于 Zhu 等的 1.94、1.73 与 2.21，原文未报告聚合方式与显著性检验，也未披露推理时延与算力代价。

**适用边界与深读导览：** 结论成立前提是 32 自由度硅胶蒙皮机器人与高质量头像生成及准确的混合形状提取，测试仅覆盖 3 到 4 秒短片段，30 秒连续演唱仅以补充视频展示时序稳定性而无定量指标。跨机器人平台泛化、强噪声歌声、极端头动与实时部署均未验证，手动设计的分段阈值也限制了向新表情的扩展。项目页提供了动态演示，可对照基线观察大张口长元音与嘴角上扬等微表情及同步效果。值得深读的线索是扩散先验的情绪细节如何经由语义分段映射保留而不被平滑抹平，以及情绪广度与唇同步精度之间的权衡在凸包面积与同步误差上的具体体现。

🔗 **开源资源**

- 演示资源：<https://droshown.github.io/SingingBot/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

---
