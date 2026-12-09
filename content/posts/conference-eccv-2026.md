---
title: "eccv-2026 论文深度解读"
date: 2026-12-09
draft: false
layout: "posts"
paper_digest_pipeline_owned: true
tags: ["病理语音评估","测试时自适应","唇读","动态计算与早退","对比学习","多模态情感极性分析","多模态学习","高效推理","光学乐谱识别","幻觉与忠实度","混合专家模型","基准测试","基准设计","检索增强","聚类与类别匹配","可见活跃说话人检测","可验证奖励强化学习","课程学习","扩散模型","联邦学习","流匹配","流式处理","鲁棒性","模型压缩","偏好优化","声源定位","时频分析","实时处理","视频到声音生成","视频动作识别","数据集","数据集构建","说话人分离标注","说话人识别","说话人验证","提示学习","伪造片段定位","文本到语音","向量量化","信号处理","形式化分析","一致性模型与少步蒸馏","音画同步","音乐","音乐驱动演奏动作生成","音乐生成","音乐文本检索","音频编辑","音频分类","音频检索","音频理解","音频驱动三维对象生成","音频驱动视频生成","音频生成","音频时间定位","音频字幕生成","音视频","音视频发声对象分割","音视频理解","音视频生成","音视频问答","音视频语音识别","语音","语音编辑","语音合成","语音克隆","语音配音","语音情感识别","语音驱动人像视频生成","语音驱动手势生成","语音识别","域泛化","长音频处理","知识蒸馏","注意力机制","状态空间模型","自回归模型","自监督学习","Adapter","LoRA","RNN","SFT","Transformer"]
categories: ["eccv-2026 论文"]
description: "收录 69 篇 eccv-2026 论文，覆盖 76 条会议记录，提供 76 个解读链接"
paper_digest_page_type: index
paper_digest_reader_quality: "reader-facing-page"
paper_digest_reader_quality_schema_fingerprint: "0591bc89faa58048aa97bb75ab5c5fb13dd2c03caf24e0268ff442a5049b9d01"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"},{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"},{"facet":"task","id":"task.video-action-recognition","label":"视频动作识别"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.audio-driven-3d-generation","label":"音频驱动三维对象生成"},{"facet":"task","id":"task.audio-driven-video","label":"音频驱动视频生成"},{"facet":"task","id":"task.pathological-speech","label":"病理语音评估"},{"facet":"task","id":"task.lip-reading","label":"唇读"},{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"},{"facet":"task","id":"task.optical-music-recognition","label":"光学乐谱识别"},{"facet":"task","id":"task.active-speaker-detection","label":"可见活跃说话人检测"},{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"task","id":"task.speaker-verification","label":"说话人验证"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.av-synchronization","label":"音画同步"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"},{"facet":"task","id":"task.dubbing","label":"语音配音"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_tags_scope: "aggregate-primary-task-counts"
---

# eccv-2026 论文深度解读

已完成 76 条官方会议记录的分析与单篇解读，涉及 69 篇独立论文。本页提供 76 个单篇解读链接。

🏷️ 标签说明：本期标签来自新版词表；热门方向只统计主任务。

## ⚡ 会议概览

独立论文数按封存的官方 PDF 去重。同一篇论文可以对应多条会议记录。以下评分、方向、标签和资源统计以会议记录为单位。

### 🧭 会议研究脉络

- **焦点方向**：[#音视频生成](/audio-research-portal/papers/?concept=task.av-generation)（12 条，最高 7.8 分）、[#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)（10 条，最高 7.6 分）、[#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)（8 条，最高 7 分）、[#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)（7 条，最高 7.1 分）。
- **阅读与开源快照**：共 76 条完成评分（精读必看 0 条 · 重点关注 25 条 · 速览参考 51 条）；资源覆盖 💻 代码 10 条、🤗 模型或数据 2 条、🔊 试听演示 7 条。

### 🎯 三档阅读分级

- **📌 重点关注（7.0–7.9 分）**（共 25 条）：[联合一次生成长相与嗓音：ID\-LoRA 音视频个性化解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3277-8d0a32a713/)（7.8 分 💻）、[并行自回归如何兼顾密集视频描述的定位质量与解码效率](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5745-71784e2d6e/)（7.6 分）、[MGM\-Omni：用脑嘴分轨实现长时理解与个性化长语音生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4836-31a6effe2f/)（7.5 分 💻 🤗）
- **📌 重点关注（7.0–7.9 分）**（续）：[从离线双流扩散到实时音画流：OmniForcing 因果蒸馏解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5147-f6b5a6daf7/)（7.4 分）、[单一共享编码器如何靠预测目标实现音视频互益](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5500-da2f5d0b2f/)（7.4 分）、[把双向音画扩散蒸馏为实时流式自回归生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6046-cdc7545b86/)（7.4 分 🔊）
- **📌 重点关注（7.0–7.9 分）**（续）：[多人对话中谁在何时说了什么：视觉配准评测与高帧率增量视觉建模](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b/)（7.2 分）、[MuSViT 面向乐谱图像的基础视觉表示模型](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4829-d6e1a23972/)（7.2 分 🔊）、[音频边界如何引导全模态词元压缩保持叙事连续](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4843-e0632cd01a/)（7.2 分 💻）
- **📌 重点关注（7.0–7.9 分）**（续）：[以参考测度编码边距的稀疏散度损失用于生物特征确认](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5481-e10378bb49/)（7.2 分）、[解耦文本条件与双向桥接如何实现同步发声视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3459-723ed2c64b/)（7.1 分 💻）、[视听时间对齐的三元任务与交错建模 ChronusOmni 解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4007-a5416c8c9e/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[FlowerDance 以区间平均速度与双向状态空间实现高效精致的音乐到…](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4239-5cfaf97d13/)（7.1 分）、[被动环境声如何辅助野外视频的相对相机位姿估计](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4578-9962450bc4/)（7.1 分）、[多粒度 RWKV 如何在长序列中同时看清全局真值与局部伪造边界](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4624-a2262c2d37/)（7.1 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[基于评分细则的多模态奖励模型：自动合成偏好与两阶段精炼](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4833-29e5ac089d/)（7.1 分）、[以单尾帧检索锚定抑制长时漂移的流式随语音手势生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3204-d976c9ef01/)（7 分）、[谁说了什么：DiaDem 让视听描述讲准对话](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3456-46f790d7d9/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[利用空间与模态非对称加速音频驱动肖像动画](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3830-ad22e64b01/)（7 分）、[含噪历史与分卡流水线如何实现万秒级实时数字人](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4171-7050c52aa0/)（7 分）、[实时倾听与说话化身如何兼顾因果交互与渲染保真](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4476-a5ef4e24f0/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[选择性收敛如何破解双声源视听定位的循环依赖](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4648-7910e32673/)（7 分 🔊）、[不让视频替声音做主：音频对比偏好优化缓解跨模态幻觉](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4991-1e3806a06f/)（7 分）、[语音到三维人脸动作的一步生成如何兼顾同步精度与实时性](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5577-b760cc5e81/)（7 分）
- **📌 重点关注（7.0–7.9 分）**（续）：[谁在何时说了什么：高频视觉增量如何支撑说话人绑定](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6180-b526b516d3/)（7 分）
- **⚡ 速览参考（7.0 分以下）**（共 51 条）：[神经形态事件流与直线流匹配如何实现多人实时唇语识别](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3216-ecc7177493/)（6.9 分）、[配音演员先听后看再开口：CoSyncDiT 如何分阶段实现音色克隆与唇形…](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3458-a81383dd51/)（6.9 分 💻）、[连续变化的声画环境中如何适应而不遗忘源知识](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4051-9daf662487/)（6.9 分 🔊）
- **⚡ 速览参考（7.0 分以下）**（续）：[文本定结构音乐饰节奏的可编辑舞蹈生成解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5082-90592360f8/)（6.9 分 💻 🤗）、[以原子动作为词表重写音乐到舞蹈的生成与编辑流程](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5601-908811e58e/)（6.9 分 💻）、[流式实时音频驱动数字人如何实现万秒稳定生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6104-5d71027bbc/)（6.9 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[以共享语义锚点统一多模态音乐生成与检索](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3607-70382889b6/)（6.8 分）、[边界与身份约束下的多镜头声画联合生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3954-edf8319f65/)（6.8 分）、[无声视频如何生成同步且语义相符的声音](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4130-c9c0a79b3d/)（6.8 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[解纠缠音频语义支撑的延迟双向对齐用于音视分割](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4151-2a5d97e112/)（6.8 分）、[浅层并行三模态注意力如何回答音乐视听问题](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4713-755e58209e/)（6.8 分 💻）、[长片视频如何转写为带时间戳的分场剧本](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6045-09aa22b0be/)（6.8 分 💻）
- **⚡ 速览参考（7.0 分以下）**（续）：[实时流式生成兼顾长时一致与意图动作的数字人框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3402-c8f3f41e92/)（6.7 分）、[三层一致性如何让说话人检测扛住噪声与遮挡](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4432-cbf39e43cc/)（6.7 分）、[统一视频音频生成与编辑的联合建模](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4518-503cdc9739/)（6.7 分 🔊）
- **⚡ 速览参考（7.0 分以下）**（续）：[动作语音音效如何走向同步的音视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4601-c5f3e4fe16/)（6.7 分）、[从相对偏好到绝对分值：面向生成式音视频同步的无参考评估](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4882-d7027b4fe7/)（6.7 分）、[单文本提示生成双人互动音视频对话的 CHAT 框架解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4941-31db152bf8/)（6.7 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[统一一维分词如何支撑整体音视频重建与生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5346-9150826751/)（6.7 分 🔊）、[用双通路调和语义与节奏的流式对话面部动画](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3789-7acba95439/)（6.6 分）、[DecepGPT 以结构化证据链与跨文化数据重塑多模态欺骗检测](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3797-78aeeb0a7f/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[仅用声音估计多人三维姿态的多尺度编码与逐帧查询](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3961-d2fcfbdd76/)（6.6 分 🔊）、[分步补全缺失事件：否定式音频引导的视频转音频合成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4191-1f9364ffff/)（6.6 分）、[VoCa：用共享自回归状态同时生成语音与会说话的人像视频](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4195-fc00b091f6/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[让人形机器人边说话边打手势：实时语义对齐与安全执行的完整环路](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5133-f36dc08f87/)（6.6 分）、[长视频如何转成带时间戳的分场剧本：OmniScript 解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5312-5f75283223/)（6.6 分 💻）、[语音与唇动如何在同一流匹配模型中联合生成与相互调节](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5470-527af0e11e/)（6.6 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[多镜头音画联合生成如何实现边界对齐与身份定制](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6109-be20e09610/)（6.6 分）、[物体即音频视觉模态声场：少样本冲击声重建与编辑](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3275-ed3aa6656e/)（6.5 分）、[结构化噪声掩码如何对齐视频与音频的模态结构](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3560-b48b22b3de/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[以规模化数据与可扩展模型推进野外舞蹈生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3684-a770f18a11/)（6.5 分）、[长视频为何听不见：视听证据推理与固定预算压缩解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4938-f394de7bc3/)（6.5 分）、[双人对话三维头像：用二维图像监督修正三维伪标签噪声](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5048-51ad672cc9/)（6.5 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[结构化噪声掩码如何适配视频与音频的重建学习](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6072-a9fb1f9c2f/)（6.5 分）、[体型决定动作： Odoriko 统一文本音乐视频生成的形状感知框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3176-3e3456e88b/)（6.4 分）、[统一动作合成与理解：共享词表自回归如何装下九种任务](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3374-b3b9dcdb22/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[多模态统一控制如何实现音视频联合生成中的身份音色与结构约束](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3470-ce80e40b8f/)（6.4 分）、[文本驱动的说话人偶如何在原场景中稳定交互](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4099-5dedce738e/)（6.4 分）、[多态症状下联邦原型为何需要保留拓扑结构](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4289-03b0e26a29/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[条件流匹配如何实现视觉引导的声学高亮](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4418-39523d4a35/)（6.4 分）、[缺失模态下先判可信再逐步对齐的情感分析框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4858-c0f596e409/)（6.4 分）、[说话人无关的文化感知手势生成：数据表示与实时扩散的协同](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4963-dcb2e838fd/)（6.4 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[音乐与文本如何共同驱动高保真舞蹈视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6108-950bc5a1c5/)（6.4 分）、[用错配样本教会流匹配生成语义一致的全身语音手势](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3630-06b1b0f05c/)（6.3 分）、[模态冲突与线索差异下说谎检测如何按样本加权与分工](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3964-6395921ed6/)（6.3 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[时间与跨模态对齐如何改善声画视频描述](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4311-6b5d21288e/)（6.3 分）、[分层扩散如何从流行音乐生成结构化编舞](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4335-b2f3f10392/)（6.3 分）、[音乐与文本共同驱动的高保真舞蹈视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4238-34ba9d092e/)（6.2 分）
- **⚡ 速览参考（7.0 分以下）**（续）：[以说话片段与均衡标注改善多模态情绪识别的迁移稳定性](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4511-1f5cc1bb2e/)（6.2 分）、[语音与文本如何同时驱动连贯全身动作](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4899-8de9739552/)（6.1 分）、[边说话边做事的动作可控生成：手势与动作解耦及大规模伴随语音数据集](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5059-71fbdcdfad/)（6 分）

### 🌟 会议精选焦点

> 🥇 **[联合一次生成长相与嗓音：ID\-LoRA 音视频个性化解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3277-8d0a32a713/)** · 总分 **7.8**/10（前25% · 方法研究 · [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation)） · 资源 💻
>
> 突出维度：实验充分 8.3/10 · 技术严谨 8.2/10 · 创新 7.6/10

### 🏷️ 热门方向

| 方向（仅主任务） | 数量 | 分布 |
|---|---:|---|
| [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 12 条 | ████████████ |
| [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | 10 条 | ██████████ |
| [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | 8 条 | ████████ |
| [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | 7 条 | ███████ |
| [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) | 6 条 | ██████ |
| [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | 4 条 | ████ |
| [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | 2 条 | ██ |
| [#视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition) | 2 条 | ██ |
| [#说话人分离标注](/audio-research-portal/papers/?concept=task.diarization) | 2 条 | ██ |
| [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 2 条 | ██ |
| [#音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation) | 2 条 | ██ |
| [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) | 2 条 | ██ |
| [#病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech) | 1 条 | █ |
| [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) | 1 条 | █ |
| [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | 1 条 | █ |
| [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) | 1 条 | █ |
| [#可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection) | 1 条 | █ |
| [#声源定位](/audio-research-portal/papers/?concept=task.localization) | 1 条 | █ |
| [#说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification) | 1 条 | █ |
| [#伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization) | 1 条 | █ |
| [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 1 条 | █ |
| [#音画同步](/audio-research-portal/papers/?concept=task.av-synchronization) | 1 条 | █ |
| [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | 1 条 | █ |
| [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) | 1 条 | █ |
| [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | 1 条 | █ |
| [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | 1 条 | █ |
| [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | 1 条 | █ |
| [#语音配音](/audio-research-portal/papers/?concept=task.dubbing) | 1 条 | █ |
| [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | 1 条 | █ |

### 🏷️ 多级标签统计

`直接` 统计标有该标签的会议记录，`含子树` 还纳入标有下级标签的记录。每条记录在同一项统计内只计一次。各级链接可在论文库中查看对应主题。

#### 研究任务

- [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) — 直接 11 条 · 含子树 17 条
  - [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) — 直接 4 条 · 含子树 4 条
  - [#可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection) — 直接 1 条 · 含子树 1 条
  - [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) — 直接 1 条 · 含子树 1 条
- [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) — 直接 12 条 · 含子树 13 条
  - [#音画同步](/audio-research-portal/papers/?concept=task.av-synchronization) — 直接 1 条 · 含子树 1 条
- [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) — 直接 3 条 · 含子树 13 条
  - [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) — 直接 10 条 · 含子树 10 条
- [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) — 直接 7 条 · 含子树 7 条
- [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) — 直接 7 条 · 含子树 7 条
- [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) — 直接 3 条 · 含子树 7 条
  - [#音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning) — 直接 3 条 · 含子树 3 条
  - [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) — 直接 1 条 · 含子树 1 条
- [#语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) — 直接 2 条 · 含子树 4 条
  - [#文本到语音](/audio-research-portal/papers/?concept=task.tts) — 直接 2 条 · 含子树 2 条
- [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) — 直接 1 条 · 含子树 4 条
  - [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) — 直接 3 条 · 含子树 3 条
- [#视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition) — 直接 3 条 · 含子树 3 条
- [#音频分类](/audio-research-portal/papers/?concept=task.audio-classification) — 直接 3 条 · 含子树 3 条
- [#语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning) — 直接 3 条 · 含子树 3 条
- [#语音识别](/audio-research-portal/papers/?concept=task.asr) — 直接 1 条 · 含子树 3 条
  - [#音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) — 直接 1 条 · 含子树 2 条
    - [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) — 直接 1 条 · 含子树 1 条
- [#声源定位](/audio-research-portal/papers/?concept=task.localization) — 直接 2 条 · 含子树 2 条
- [#说话人分离标注](/audio-research-portal/papers/?concept=task.diarization) — 直接 2 条 · 含子树 2 条
- [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) — 直接 2 条 · 含子树 2 条
- [#音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation) — 直接 2 条 · 含子树 2 条
- [#语音配音](/audio-research-portal/papers/?concept=task.dubbing) — 直接 2 条 · 含子树 2 条
- [#病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech) — 直接 1 条 · 含子树 1 条
- [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) — 直接 1 条 · 含子树 1 条
- [#说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification) — 直接 1 条 · 含子树 1 条
- [#说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification) — 直接 1 条 · 含子树 1 条
- [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) — 直接 1 条 · 含子树 1 条
- [#音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval) — 直接 1 条 · 含子树 1 条
- [#语音编辑](/audio-research-portal/papers/?concept=task.speech-editing) — 直接 1 条 · 含子树 1 条
- [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) — 直接 1 条 · 含子树 1 条
- [#音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) — 直接 0 条 · 含子树 1 条
  - [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) — 直接 1 条 · 含子树 1 条
- [#音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) — 直接 0 条 · 含子树 1 条
  - [#音乐文本检索](/audio-research-portal/papers/?concept=task.music-text-retrieval) — 直接 1 条 · 含子树 1 条
- [#音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) — 直接 0 条 · 含子树 1 条
  - [#伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization) — 直接 1 条 · 含子树 1 条

#### 研究方法

- [#生成模型](/audio-research-portal/papers/?concept=method.generative) — 直接 0 条 · 含子树 36 条
  - [#扩散模型](/audio-research-portal/papers/?concept=method.diffusion) — 直接 18 条 · 含子树 18 条
  - [#流匹配](/audio-research-portal/papers/?concept=method.flow-matching) — 直接 14 条 · 含子树 14 条
  - [#自回归模型](/audio-research-portal/papers/?concept=method.autoregressive) — 直接 8 条 · 含子树 8 条
  - [#一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation) — 直接 2 条 · 含子树 2 条
- [#多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning) — 直接 26 条 · 含子树 26 条
- [#注意力机制](/audio-research-portal/papers/?concept=method.attention) — 直接 12 条 · 含子树 12 条
- [#对比学习](/audio-research-portal/papers/?concept=method.contrastive) — 直接 7 条 · 含子树 7 条
- [#知识蒸馏](/audio-research-portal/papers/?concept=method.distillation) — 直接 6 条 · 含子树 6 条
- [#强化学习](/audio-research-portal/papers/?concept=method.reinforcement) — 直接 0 条 · 含子树 6 条
  - [#可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl) — 直接 6 条 · 含子树 6 条
- [#自监督学习](/audio-research-portal/papers/?concept=method.self-supervised) — 直接 5 条 · 含子树 5 条
- [#Transformer](/audio-research-portal/papers/?concept=method.transformer) — 直接 5 条 · 含子树 5 条
- [#参数高效微调](/audio-research-portal/papers/?concept=method.peft) — 直接 0 条 · 含子树 4 条
  - [#Adapter](/audio-research-portal/papers/?concept=method.adapter) — 直接 2 条 · 含子树 2 条
  - [#LoRA](/audio-research-portal/papers/?concept=method.lora) — 直接 2 条 · 含子树 2 条
- [#混合专家模型](/audio-research-portal/papers/?concept=method.moe) — 直接 3 条 · 含子树 3 条
- [#向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) — 直接 3 条 · 含子树 3 条
- [#检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented) — 直接 2 条 · 含子树 2 条
- [#聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering) — 直接 2 条 · 含子树 2 条
- [#课程学习](/audio-research-portal/papers/?concept=method.curriculum) — 直接 2 条 · 含子树 2 条
- [#模型压缩](/audio-research-portal/papers/?concept=method.compression) — 直接 1 条 · 含子树 2 条
  - [#动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation) — 直接 1 条 · 含子树 1 条
- [#信号处理](/audio-research-portal/papers/?concept=method.signal-processing) — 直接 1 条 · 含子树 2 条
  - [#时频分析](/audio-research-portal/papers/?concept=method.time-frequency) — 直接 1 条 · 含子树 1 条
- [#迁移学习](/audio-research-portal/papers/?concept=method.transfer) — 直接 0 条 · 含子树 2 条
  - [#域泛化](/audio-research-portal/papers/?concept=method.domain-generalization) — 直接 1 条 · 含子树 1 条
  - [#领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) — 直接 0 条 · 含子树 1 条
    - [#测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation) — 直接 1 条 · 含子树 1 条
- [#联邦学习](/audio-research-portal/papers/?concept=method.federated) — 直接 1 条 · 含子树 1 条
- [#偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization) — 直接 1 条 · 含子树 1 条
- [#数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation) — 直接 1 条 · 含子树 1 条
- [#提示学习](/audio-research-portal/papers/?concept=method.prompt-learning) — 直接 1 条 · 含子树 1 条
- [#形式化分析](/audio-research-portal/papers/?concept=method.formal-analysis) — 直接 1 条 · 含子树 1 条
- [#状态空间模型](/audio-research-portal/papers/?concept=method.state-space) — 直接 1 条 · 含子树 1 条
- [#RNN](/audio-research-portal/papers/?concept=method.rnn) — 直接 1 条 · 含子树 1 条
- [#SFT](/audio-research-portal/papers/?concept=method.sft) — 直接 1 条 · 含子树 1 条
- [#评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) — 直接 0 条 · 含子树 1 条
  - [#基准设计](/audio-research-portal/papers/?concept=method.benchmark-design) — 直接 1 条 · 含子树 1 条

#### 研究条件

- [#实时处理](/audio-research-portal/papers/?concept=setting.real-time) — 直接 7 条 · 含子树 7 条
- [#流式处理](/audio-research-portal/papers/?concept=setting.streaming) — 直接 4 条 · 含子树 4 条
- [#长音频处理](/audio-research-portal/papers/?concept=setting.long-audio) — 直接 1 条 · 含子树 1 条

#### 信号

- [#音视频](/audio-research-portal/papers/?concept=signal.audiovisual) — 直接 11 条 · 含子树 11 条
- [#语音](/audio-research-portal/papers/?concept=signal.speech) — 直接 6 条 · 含子树 6 条
- [#音乐](/audio-research-portal/papers/?concept=signal.music) — 直接 2 条 · 含子树 2 条

#### 研究重点

- [#高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency) — 直接 2 条 · 含子树 2 条
- [#幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness) — 直接 1 条 · 含子树 1 条
- [#鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness) — 直接 1 条 · 含子树 1 条

#### 研究产物

- [#数据集](/audio-research-portal/papers/?concept=artifact.dataset) — 直接 21 条 · 含子树 21 条
- [#基准测试](/audio-research-portal/papers/?concept=artifact.benchmark) — 直接 16 条 · 含子树 16 条

## 📊 论文评分排行榜（按会议记录）

| 排名 | 论文 | 中文导览 | 总分 | 分档 | 文档类型 | 主任务 | 资源 |
|---|---|---|---:|---|---|---|---|
| 🥇 | [ID\-LoRA: Identity\-Driven Audio\-Video Personalization with In\-Context LoRA](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3277-8d0a32a713/) | [联合一次生成长相与嗓音：ID\-LoRA 音视频个性化解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3277-8d0a32a713/) | 7.8 | 前25% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 💻 |
| 🥈 | [Parallelized Autoregressive Decoding for Omni\-Modal Dense Video Captioning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5745-71784e2d6e/) | [并行自回归如何兼顾密集视频描述的定位质量与解码效率](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5745-71784e2d6e/) | 7.6 | 前25% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 🥉 | [MGM\-Omni: Scaling Omni LLMs to Personalized Long\-Horizon Speech](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4836-31a6effe2f/) | [MGM\-Omni：用脑嘴分轨实现长时理解与个性化长语音生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4836-31a6effe2f/) | 7.5 | 前25% | 方法研究 | [#文本到语音](/audio-research-portal/papers/?concept=task.tts) | 💻 🤗 |
| 4 | [OmniForcing: Unleashing Real\-time Joint Audio\-Visual Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5147-f6b5a6daf7/) | [从离线双流扩散到实时音画流：OmniForcing 因果蒸馏解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5147-f6b5a6daf7/) | 7.4 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 5 | [MJEPA: A Simple and Scalable Joint\-Embedding Predictive Architecture for Audio\-Visual Learning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5500-da2f5d0b2f/) | [单一共享编码器如何靠预测目标实现音视频互益](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5500-da2f5d0b2f/) | 7.4 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 6 | [OmniForcing: Unleashing Real\-time Joint Audio\-Visual Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6046-cdc7545b86/) | [把双向音画扩散蒸馏为实时流式自回归生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6046-cdc7545b86/) | 7.4 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 🔊 |
| 7 | [HumanOmni\-Speaker: Identifying Who said What and When](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b/) | [多人对话中谁在何时说了什么：视觉配准评测与高帧率增量视觉建模](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b/) | 7.2 | 前50% | 方法研究 | [#说话人分离标注](/audio-research-portal/papers/?concept=task.diarization) | - |
| 8 | [MuSViT: A Foundation Vision Model for Sheet Music Representation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4829-d6e1a23972/) | [MuSViT 面向乐谱图像的基础视觉表示模型](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4829-d6e1a23972/) | 7.2 | 前50% | 模型报告 | [#光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition) | 🔊 |
| 9 | [DASH: Dynamic Audio\-Driven Semantic Chunking for Efficient Omnimodal Token Compression](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4843-e0632cd01a/) | [音频边界如何引导全模态词元压缩保持叙事连续](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4843-e0632cd01a/) | 7.2 | 前50% | 方法研究 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | 💻 |
| 10 | [Sparsity\-Inducing Divergence Losses for Biometric Verification](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5481-e10378bb49/) | [以参考测度编码边距的稀疏散度损失用于生物特征确认](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5481-e10378bb49/) | 7.2 | 前50% | 方法研究 | [#说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification) | - |
| 11 | [Taming Text\-to\-Sounding Video Generation via Advanced Modality Condition and Interaction](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3459-723ed2c64b/) | [解耦文本条件与双向桥接如何实现同步发声视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3459-723ed2c64b/) | 7.1 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 💻 |
| 12 | [ChronusOmni: Improving Time Awareness of Omni\-Modal Large Language Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4007-a5416c8c9e/) | [视听时间对齐的三元任务与交错建模 ChronusOmni 解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4007-a5416c8c9e/) | 7.1 | 前50% | 方法研究 | [#音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding) | - |
| 13 | [FlowerDance: MeanFlow for Efficient and Refined 3D Dance Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4239-5cfaf97d13/) | [FlowerDance 以区间平均速度与双向状态空间实现高效精致的音乐到舞蹈生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4239-5cfaf97d13/) | 7.1 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 14 | [Audio\-Visual Camera Pose Estimation with Passive Scene Sounds and In\-the\-Wild Video](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4578-9962450bc4/) | [被动环境声如何辅助野外视频的相对相机位姿估计](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4578-9962450bc4/) | 7.1 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 15 | [MG\-RWKV: Multi\-Grained Context\-Aware RWKV for Temporal Forgery Localization](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4624-a2262c2d37/) | [多粒度 RWKV 如何在长序列中同时看清全局真值与局部伪造边界](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4624-a2262c2d37/) | 7.1 | 前50% | 方法研究 | [#伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization) | - |
| 16 | [Omni\-RRM: Advancing Omni Reward Modeling via Automatic Rubric\-Grounded Preference Synthesis](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4833-29e5ac089d/) | [基于评分细则的多模态奖励模型：自动合成偏好与两阶段精炼](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4833-29e5ac089d/) | 7.1 | 前50% | 方法研究 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | - |
| 17 | [StreamTalk: Streaming Co\-Speech Gesture Generation with Key\-Pose Anchoring](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3204-d976c9ef01/) | [以单尾帧检索锚定抑制长时漂移的流式随语音手势生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3204-d976c9ef01/) | 7 | 前50% | 方法研究 | [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) | - |
| 18 | [DiaDem: Advancing Dialogue Descriptions in Audiovisual Video Captioning for Multimodal Large Language Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3456-46f790d7d9/) | [谁说了什么：DiaDem 让视听描述讲准对话](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3456-46f790d7d9/) | 7 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 19 | [SyncCache: Exploiting Asymmetric Dynamics for Fast Audio\-Driven Portrait Animation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3830-ad22e64b01/) | [利用空间与模态非对称加速音频驱动肖像动画](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3830-ad22e64b01/) | 7 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 20 | [Live Avatar: Streaming Real\-time Audio\-Driven Avatar Generation with Infinite Length](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4171-7050c52aa0/) | [含噪历史与分卡流水线如何实现万秒级实时数字人](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4171-7050c52aa0/) | 7 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 21 | [EmbodiedHead: Real\-Time Listening and Speaking Avatar for Conversational Agents](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4476-a5ef4e24f0/) | [实时倾听与说话化身如何兼顾因果交互与渲染保真](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4476-a5ef4e24f0/) | 7 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 22 | [Whence the Voice? Self\-supervised Dual\-source Audio\-Visual Localisation via Selective Convergence](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4648-7910e32673/) | [选择性收敛如何破解双声源视听定位的循环依赖](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4648-7910e32673/) | 7 | 前50% | 方法研究 | [#声源定位](/audio-research-portal/papers/?concept=task.localization) | 🔊 |
| 23 | [Don't Let the Video Speak: Audio\-Contrastive Preference Optimization for Audio\-visual Language Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4991-1e3806a06f/) | [不让视频替声音做主：音频对比偏好优化缓解跨模态幻觉](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4991-1e3806a06f/) | 7 | 前50% | 方法研究 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 24 | [MeanTalker: Efficient and Expressive Speech\-Driven 3D Facial Animation via Geometric\-Aware Mean Flow](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5577-b760cc5e81/) | [语音到三维人脸动作的一步生成如何兼顾同步精度与实时性](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5577-b760cc5e81/) | 7 | 前50% | 方法研究 | [#音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation) | - |
| 25 | [HumanOmni\-Speaker: Identifying Who said What and When](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6180-b526b516d3/) | [谁在何时说了什么：高频视觉增量如何支撑说话人绑定](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6180-b526b516d3/) | 7 | 前50% | 方法研究 | [#说话人分离标注](/audio-research-portal/papers/?concept=task.diarization) | - |
| 26 | [A First Exploration of Neuromorphic OT\-CFM for Multi\-Speaker VSR](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3216-ecc7177493/) | [神经形态事件流与直线流匹配如何实现多人实时唇语识别](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3216-ecc7177493/) | 6.9 | 前50% | 方法研究 | [#唇读](/audio-research-portal/papers/?concept=task.lip-reading) | - |
| 27 | [CoSyncDiT: Cognitive Synchronous Diffusion Transformer for Movie Dubbing](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3458-a81383dd51/) | [配音演员先听后看再开口：CoSyncDiT 如何分阶段实现音色克隆与唇形同步](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3458-a81383dd51/) | 6.9 | 前50% | 方法研究 | [#语音配音](/audio-research-portal/papers/?concept=task.dubbing) | 💻 |
| 28 | [Audio\-Visual Continual Test\-Time Adaptation without Forgetting](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4051-9daf662487/) | [连续变化的声画环境中如何适应而不遗忘源知识](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4051-9daf662487/) | 6.9 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | 🔊 |
| 29 | [Text Dictates, Music Decorates: Energy\-based Attention for Editable Dance Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5082-90592360f8/) | [文本定结构音乐饰节奏的可编辑舞蹈生成解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5082-90592360f8/) | 6.9 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | 💻 🤗 |
| 30 | [Music\-to\-Dance Generation via Atomic Movements](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5601-908811e58e/) | [以原子动作为词表重写音乐到舞蹈的生成与编辑流程](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5601-908811e58e/) | 6.9 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | 💻 |
| 31 | [Live Avatar: Streaming Real\-time Audio\-Driven Avatar Generation with Infinite Length](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6104-5d71027bbc/) | [流式实时音频驱动数字人如何实现万秒稳定生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6104-5d71027bbc/) | 6.9 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 32 | [Meric: A Unified Framework for Multimodal Music Generation and Retrieval via Representation Space Anchoring](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3607-70382889b6/) | [以共享语义锚点统一多模态音乐生成与检索](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3607-70382889b6/) | 6.8 | 前50% | 方法研究 | [#音乐生成](/audio-research-portal/papers/?concept=task.music-generation) | - |
| 33 | [MAVIN: Multi\-Shot Audio\-Visual Generation with Customized Narrative Control](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3954-edf8319f65/) | [边界与身份约束下的多镜头声画联合生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3954-edf8319f65/) | 6.8 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 34 | [Precise Video\-to\-Audio Generation with Cross\-Modal Alignment in Latent Space](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4130-c9c0a79b3d/) | [无声视频如何生成同步且语义相符的声音](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4130-c9c0a79b3d/) | 6.8 | 前50% | 方法研究 | [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | - |
| 35 | [Delayed Bidirectional Alignment via Disentangled Audio Semantics for Audio\-Visual Segmentation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4151-2a5d97e112/) | [解纠缠音频语义支撑的延迟双向对齐用于音视分割](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4151-2a5d97e112/) | 6.8 | 前50% | 方法研究 | [#音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation) | - |
| 36 | [Q\-TriM: Question\-Guided Tri\-Modal Attention for Audio–Visual Question Answering](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4713-755e58209e/) | [浅层并行三模态注意力如何回答音乐视听问题](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4713-755e58209e/) | 6.8 | 前50% | 方法研究 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | 💻 |
| 37 | [OmniScript: Towards Audio\-Visual Script Generation for Long\-Form Cinematic Video](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6045-09aa22b0be/) | [长片视频如何转写为带时间戳的分场剧本](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6045-09aa22b0be/) | 6.8 | 前50% | 模型报告 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | 💻 |
| 38 | [InteractiveAvatar: Real\-Time Streaming Video Generation for Consistent and Intent\-Aware Avatars](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3402-c8f3f41e92/) | [实时流式生成兼顾长时一致与意图动作的数字人框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3402-c8f3f41e92/) | 6.7 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 39 | [C3ASD: Multi\-Level Consistency\-Driven Representation Learning for Robust Active Speaker Detection](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4432-cbf39e43cc/) | [三层一致性如何让说话人检测扛住噪声与遮挡](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4432-cbf39e43cc/) | 6.7 | 前50% | 方法研究 | [#可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection) | - |
| 40 | [JoVA: Unified Multimodal Learning for Joint Video\-Audio Generation and Editing](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4518-503cdc9739/) | [统一视频音频生成与编辑的联合建模](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4518-503cdc9739/) | 6.7 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 🔊 |
| 41 | [Unison: Harmonizing Motion, Speech, and Sound for Human\-Centric Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4601-c5f3e4fe16/) | [动作语音音效如何走向同步的音视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4601-c5f3e4fe16/) | 6.7 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 42 | [Beyond Time Shifts: Adapting Omni\-LLM as a Reference\-Free Evaluator for Generative Audio\-Visual Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4882-d7027b4fe7/) | [从相对偏好到绝对分值：面向生成式音视频同步的无参考评估](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4882-d7027b4fe7/) | 6.7 | 前50% | 方法研究 | [#音画同步](/audio-research-portal/papers/?concept=task.av-synchronization) | - |
| 43 | [Conversational Human Audio\-visual Talking Dialogue Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4941-31db152bf8/) | [单文本提示生成双人互动音视频对话的 CHAT 框架解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4941-31db152bf8/) | 6.7 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 44 | [AVTok: 1D Unified Tokenization for Holistic Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5346-9150826751/) | [统一一维分词如何支撑整体音视频重建与生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5346-9150826751/) | 6.7 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | 🔊 |
| 45 | [MindFlow: Harmonizing Cognitive Semantics and Acoustic Dynamics for Facial Animation Generation in Dyadic Conversations](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3789-7acba95439/) | [用双通路调和语义与节奏的流式对话面部动画](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3789-7acba95439/) | 6.6 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 46 | [DecepGPT: Schema\-Driven Deception Detection with Multicultural Datasets and Robust Multimodal Learning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3797-78aeeb0a7f/) | [DecepGPT 以结构化证据链与跨文化数据重塑多模态欺骗检测](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3797-78aeeb0a7f/) | 6.6 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 47 | [Sound\-based Multi\-Person 3D Pose Estimation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3961-d2fcfbdd76/) | [仅用声音估计多人三维姿态的多尺度编码与逐帧查询](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3961-d2fcfbdd76/) | 6.6 | 前50% | 方法研究 | [#音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) | 🔊 |
| 48 | [Step\-by\-Step Video\-to\-Audio Synthesis via Negative Audio Guidance](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4191-1f9364ffff/) | [分步补全缺失事件：否定式音频引导的视频转音频合成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4191-1f9364ffff/) | 6.6 | 前50% | 方法研究 | [#视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio) | - |
| 49 | [VoCa: Unified Autoregressive Modeling for Talking Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4195-fc00b091f6/) | [VoCa：用共享自回归状态同时生成语音与会说话的人像视频](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4195-fc00b091f6/) | 6.6 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 50 | [RoboGesture: Real\-Time Semantic\-aligned Co\-Speech Gestures Generation for Humanoid Interaction](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5133-f36dc08f87/) | [让人形机器人边说话边打手势：实时语义对齐与安全执行的完整环路](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5133-f36dc08f87/) | 6.6 | 前50% | 方法研究 | [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) | - |
| 51 | [OmniScript: Towards Audio\-Visual Script Generation for Long\-Form Cinematic Video](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5312-5f75283223/) | [长视频如何转成带时间戳的分场剧本：OmniScript 解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5312-5f75283223/) | 6.6 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | 💻 |
| 52 | [JAM\-Flow: Joint Audio\-Motion Synthesis with Flow Matching](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5470-527af0e11e/) | [语音与唇动如何在同一流匹配模型中联合生成与相互调节](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5470-527af0e11e/) | 6.6 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 53 | [MAVIN: Multi\-Shot Audio\-Visual Generation with Customized Narrative Control](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6109-be20e09610/) | [多镜头音画联合生成如何实现边界对齐与身份定制](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6109-be20e09610/) | 6.6 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 54 | [Objects as Audio\-Visual Modal Sound Fields](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3275-ed3aa6656e/) | [物体即音频视觉模态声场：少样本冲击声重建与编辑](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3275-ed3aa6656e/) | 6.5 | 前50% | 方法研究 | [#音频生成](/audio-research-portal/papers/?concept=task.audio-generation) | - |
| 55 | [Structured\-Noise Masked Modeling for Video, Audio and Beyond](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3560-b48b22b3de/) | [结构化噪声掩码如何对齐视频与音频的模态结构](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3560-b48b22b3de/) | 6.5 | 前50% | 方法研究 | [#视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition) | - |
| 56 | [InfiniteDance: Scalable 3D Dance Generation Towards in\-the\-wild Generalization](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3684-a770f18a11/) | [以规模化数据与可扩展模型推进野外舞蹈生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3684-a770f18a11/) | 6.5 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 57 | [Video\-HolmesV2: Can MLLMs Reason with Spatio\-Temporal Audio\-Visual Evidence in Long Videos?](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4938-f394de7bc3/) | [长视频为何听不见：视听证据推理与固定预算压缩解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4938-f394de7bc3/) | 6.5 | 前50% | 数据集与基准 | [#音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering) | - |
| 58 | [RealDyadic: Synthesizing Realistic Dyadic 3D Dialogue with Neural Appearance Priors](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5048-51ad672cc9/) | [双人对话三维头像：用二维图像监督修正三维伪标签噪声](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5048-51ad672cc9/) | 6.5 | 前50% | 方法研究 | [#音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation) | - |
| 59 | [Structured\-Noise Masked Modeling for Video, Audio and Beyond](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6072-a9fb1f9c2f/) | [结构化噪声掩码如何适配视频与音频的重建学习](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6072-a9fb1f9c2f/) | 6.5 | 前50% | 方法研究 | [#视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition) | - |
| 60 | [Odoriko: A Shape\-Aware Multimodal Diffusion Framework for Human Motion](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3176-3e3456e88b/) | [体型决定动作： Odoriko 统一文本音乐视频生成的形状感知框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3176-3e3456e88b/) | 6.4 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 61 | [VersatileMotion: A Unified Framework for Motion Synthesis and Comprehension](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3374-b3b9dcdb22/) | [统一动作合成与理解：共享词表自回归如何装下九种任务](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3374-b3b9dcdb22/) | 6.4 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 62 | [MMControl: Unified Multi\-Modal Control for Joint Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3470-ce80e40b8f/) | [多模态统一控制如何实现音视频联合生成中的身份音色与结构约束](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3470-ce80e40b8f/) | 6.4 | 前50% | 方法研究 | [#音视频生成](/audio-research-portal/papers/?concept=task.av-generation) | - |
| 63 | [Making Avatars Interact: Towards Text\-Driven Human\-Object Interaction for Controllable Talking Avatars](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4099-5dedce738e/) | [文本驱动的说话人偶如何在原场景中稳定交互](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4099-5dedce738e/) | 6.4 | 前50% | 方法研究 | [#语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait) | - |
| 64 | [FedMental: Topology\-Aware Federated Prototype Learning for Polymorphic Multimodal Psychiatry](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4289-03b0e26a29/) | [多态症状下联邦原型为何需要保留拓扑结构](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4289-03b0e26a29/) | 6.4 | 前50% | 方法研究 | [#病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech) | - |
| 65 | [Conditional Flow Matching for Visually\-Guided Acoustic Highlighting](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4418-39523d4a35/) | [条件流匹配如何实现视觉引导的声学高亮](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4418-39523d4a35/) | 6.4 | 前50% | 方法研究 | [#音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) | - |
| 66 | [Progressive Representation Learning for Multimodal Sentiment Analysis with Incomplete Modalities](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4858-c0f596e409/) | [缺失模态下先判可信再逐步对齐的情感分析框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4858-c0f596e409/) | 6.4 | 前50% | 方法研究 | [#多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment) | - |
| 67 | [SICAGE: Speaker\-Independent Culture\-Aware Gesture Generation using TED4C\-L Dataset](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4963-dcb2e838fd/) | [说话人无关的文化感知手势生成：数据表示与实时扩散的协同](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4963-dcb2e838fd/) | 6.4 | 前50% | 方法研究 | [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) | - |
| 68 | [OmniDance: Multimodal Driven Dance Video Generation with Large\-scale Internet Data](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6108-950bc5a1c5/) | [音乐与文本如何共同驱动高保真舞蹈视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6108-950bc5a1c5/) | 6.4 | 前50% | 方法研究 | [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) | - |
| 69 | [HolisticSemGes: Semantic Grounding of Holistic Co\-Speech Gesture Generation with Contrastive Flow\-Matching](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3630-06b1b0f05c/) | [用错配样本教会流匹配生成语义一致的全身语音手势](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3630-06b1b0f05c/) | 6.3 | 前50% | 方法研究 | [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) | - |
| 70 | [MoMCE: Mixture of Modality and Cue Experts for Multimodal Deception Detection](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3964-6395921ed6/) | [模态冲突与线索差异下说谎检测如何按样本加权与分工](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3964-6395921ed6/) | 6.3 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 71 | [Temporal and Cross\-modal Alignment for Enhanced Audiovisual Video Captioning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4311-6b5d21288e/) | [时间与跨模态对齐如何改善声画视频描述](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4311-6b5d21288e/) | 6.3 | 前50% | 方法研究 | [#音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) | - |
| 72 | [HiChor: Hierarchical Choreography Generation from Pop Music with Choreographic Primitives](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4335-b2f3f10392/) | [分层扩散如何从流行音乐生成结构化编舞](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4335-b2f3f10392/) | 6.3 | 前50% | 方法研究 | [#音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion) | - |
| 73 | [OmniDance: Multimodal Driven Dance Video Generation with Large\-scale Internet Data](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4238-34ba9d092e/) | [音乐与文本共同驱动的高保真舞蹈视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4238-34ba9d092e/) | 6.2 | 前50% | 方法研究 | [#音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) | - |
| 74 | [SpEmoC: A Balanced Speaker\-Segment Multimodal Emotion Benchmark](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4511-1f5cc1bb2e/) | [以说话片段与均衡标注改善多模态情绪识别的迁移稳定性](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4511-1f5cc1bb2e/) | 6.2 | 前50% | 数据集与基准 | [#语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition) | - |
| 75 | [Multi\-Modal Controlled Coherent Motion Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4899-8de9739552/) | [语音与文本如何同时驱动连贯全身动作](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4899-8de9739552/) | 6.1 | 前50% | 方法研究 | [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) | - |
| 76 | [CtrlCoMo: Controllable Co\-Speech Motion Generation with Gesture–Action Disentanglement](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5059-71fbdcdfad/) | [边说话边做事的动作可控生成：手势与动作解耦及大规模伴随语音数据集](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5059-71fbdcdfad/) | 6 | 前50% | 方法研究 | [#语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture) | - |

---

## 📋 论文列表

封存的官方 PDF 相同时，论文详情只展开一次。标题编号对应代表记录在排行榜中的名次，其他会议记录的链接列在同一条目下。

### 1. [联合一次生成长相与嗓音：ID\-LoRA 音视频个性化解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3277-8d0a32a713/)

> 英文题目：*[ID\-LoRA: Identity\-Driven Audio\-Video Personalization with In\-Context LoRA](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3277-8d0a32a713/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.8/10** | 创新 7.6/10 | 技术严谨 8.2/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 7.4/10 | 开源 6.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3277) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/743.pdf)

👥 **作者与机构**

- Aviad Dahan：Tel Aviv University
- Moran Yanuka：Tel Aviv University
- Noa Kraicer：Tel Aviv University
- Lior Wolf：Tel Aviv University
- RAJA GIRYES：Tel Aviv University

📌 **核心摘要**

**问题与瓶颈：** 目标是从一段短参考音频、一张目标首帧与一句文本提示出发，在全新场景中同步生成特定人物的说话视频与声音，要求外观相似、音色一致，且说话方式与环境声遵循提示描述。主流级联路线先用语音克隆根据参考音频与文本生成干净语音，再驱动人像动画，克隆阶段看不到视觉场景与提示中的环境描述，因而会把安静录音室的混响与中性语调直接搬运到需要户外大风中愤怒喊叫的目标中。纯文本到音频模型能生成环境声却无法保持说话人身份，而同视频编辑方法只能在原视频内改口型与配音，无法更换场景与声学条件。根本困难在于外观与音色分属不同潜空间且参考与目标在时间上无对应，联合建模时容易混淆参考与生成标记并在去噪中稀释说话人特征。

**核心思路与方法架构：** 与最接近的 LTX-2 通用联合生成基线相比，实质增量是保留 48 层双流 Diffusion Transformer 主干与文本条件，仅新增音频侧参考上下文、负时间位置划分与推理时身份引导，并以秩为 128 的 In-Context LoRA 完成参数高效适配。沿一条样本看，目标首帧经 Video VAE 压缩为视频潜变量，参考音频经 Audio VAE 编码为参考音频潜变量，二者与加噪目标音视频潜变量按序列拼接后送入共享主干，文本提示同时约束两个模态，音频采样率与潜变量帧率原文未说明。参考音频标记被赋予负时间位置，满足 \(t^{\text{ref}} \in [-T_{\text{ref}}, 0)\) 而目标满足 \(t^{\text{target}} \in [0, T_{\text{target}}]\)，在 RoPE 空间中划出不交叠区间但保留参考内部时序，目标仍位于预训练位置。训练仅优化去噪目标，推理离线执行 30 步去噪并叠加视频、音频与身份引导，输出 1024×1024 分辨率、25 fps 下 121 帧的视频与同步音频，使环境声与说话风格由提示驱动而音色由参考驱动。

**关键实验与核心代价：** 在 CelebV-HQ 简单切分上，ID-LoRA 的说话人相似度为 0.573，高于 CosyVoice 3.0 + WAN2.2 的 0.510 与 Kling 2.6 Pro 的 0.487，CLAP 为 0.372 高于级联最优的 0.335，但 WER 为 0.106 弱于 Kling 的 0.046。在困难切分上，ID-LoRA 说话人相似度为 0.477，高于 CosyVoice 3.0 + WAN2.2 的 0.391 与 Kling 的 0.385，相对 Kling 提升约 24%，CLAP 为 0.363，高于最优级联的 0.258，差距拉大至 0.105。人工偏好中，困难切分上 73.1% 偏好 ID-LoRA 的声音相似度而 20.0% 偏好 Kling，65.2% 偏好其说话方式而 30.7% 偏好 Kling，环境声交互 MOS 总分为 3.05，高于 Kling 的 2.90，并在 10 个物理场景中赢下 8 个。关键消融显示单独加入负时间位置或身份引导仅带来 0.008 与 0.011 的说话人相似度提升，二者合用带来 0.047 提升且将 WER 控制在 0.113 以内，代价是仅用单块 H100 GPU 与约 3K 个训练对完成 6000 步训练，原文未披露 RTF 或端侧时延实测。

**适用边界与深读导览：** 结论成立前提是单说话人、短参考音频加首帧锚定与提示明确描述说话方式和环境，未覆盖多人对话、跨语言克隆与极端遮挡或强噪声下的身份保持。面部相似度与 SyncNet 距离会奖励少动嘴的静态帧，作者明确建议结合 WER 与身份联合判断，跨数据集测试显示 CelebV-HQ 检查点直接用于 TalkVid 仍保持 0.595 的说话人相似度，仅比域内 0.599 低 0.004。TalkVid 上 VoiceCraft + WAN2.2 的 CLAP 为 0.407，高于 ID-LoRA 的 0.385，Kling 在 TalkVid 的 WER 为 0.040，优于 ID-LoRA 的 0.054，均构成适用边界。配有项目页与补充视频可对照试听不同环境声与说话风格下的同步效果，深究位置划分、引导外推公式与 2×2 消融细节可查阅下方方法与实验章节对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：困难跨视频切分说话人相似度0.477与CLAP0.363全面领先最优级联与Kling并达p<0.001显著性，证据扎实可核对。

- 核心优势：2×2消融显示单组件仅提升0.008与0.011而双用提升0.047呈超可加交互，且跨数据集仅下降0.004显示可迁移性。

- 核心优势：困难集人工偏好声音相似度73.1%对20.0%及10场景物理交互MOS3.05对2.90赢下8个场景，双重人工验证充分。

- 主要短板：推理采用离线30步去噪且原文未披露RTF或端侧时延实测，缺乏部署效率证据支撑。

- 主要短板：原文未说明音频采样率码本大小与隐藏维度等关键音频配置，存在复现信息缺口。

🔗 **开源资源**

- 代码相关资源：<https://id-lora.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 2. [并行自回归如何兼顾密集视频描述的定位质量与解码效率](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5745-71784e2d6e/)

> 英文题目：*[Parallelized Autoregressive Decoding for Omni\-Modal Dense Video Captioning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5745-71784e2d6e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 8.1/10 | 技术严谨 7.2/10 | 实验充分 8.3/10 | 清晰度 7.0/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 7.8/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5745) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/12674.pdf)

👥 **作者与机构**

- Wenzheng Zeng：National University of Singapore, Singapore
- Siyi Jiao：National University of Singapore, Singapore
- Chen Gao：National University of Singapore, Singapore
- Hwee Tou Ng：National University of Singapore, Singapore
- Mike Zheng Shou：National University of Singapore, Singapore

📌 **核心摘要**

**问题与瓶颈：** 密集视频描述需要在未剪辑长视频中同时定位多个时间事件并为每个事件生成带时间戳的描述，输入为同步视频与音频流，输出为事件区间与多句文本。现有基于视频大语言模型的自回归方案将全部输出词元组织为单一从左到右因果链，每步只能依据前缀与已生成词元预测下一个词元。当视频变长且事件变密时，总解码步数随总词元数线性增长，长上下文串行依赖带来高延迟。跨事件词元间的细粒度因果并不强，强制全序列串行既引入冗余序列化，也使远距离事件的局部解码受到无关上下文干扰。

**核心思路与方法架构：** 与保留全序列因果注意力的基线不同，PadCaptioner 将跨事件弱依赖重构为事件因子化并行结构，事件内仍保留串行自回归以维持局部连贯。模型以 0.5 FPS 采样视频并至多保留 256 帧，视觉与音频流经各自编码器映射为隐维度为 D 的词元，并按采样间隔切分为 T 个多模态块 Ct，再与指令嵌入拼接为前缀 P。模型先自回归生成紧凑全局事件词元序列 G1 至 GK 与切换词元 S，事件数 K 由模型自适应推断而非预设，每个 Gi 经显式接地约束与对应真实事件段内多模态特征对齐，并通过注意力引导加权池化聚合段内显著音视频语义。随后解码进入并行阶段，各事件分支以对应 Gi 为锚点同步预测第 j 步局部词元，不同分支同一步共享位置索引并可独立遇到结束符停写，分支内可见本分支历史与全部全局词元，不可见其他分支局部词元。

**关键实验与核心代价：** 在 LongVALE 密集描述基准上，PadCaptioner 3B 的事件定位 F1 从 ChronusOmni 7B 的 49.7 变为 56.4，语义相似度 Sim 从 52.4 变为 58.5，SODA_c 从 3.7 变为 6.4，CIDEr 从 5.6 变为 13.7，METEOR 从 5.2 变为 8.6，均高于此前可比基线。在 ChronusAV 上 F1 从 60.1 变为 63.2，Sim 从 36.8 变为 40.0，SODA_c 从 8.6 变为 12.4，CIDEr 从 2.9 变为 9.6，METEOR 从 7.6 变为 12.4，同样高于该基线。效率以单张 NVIDIA A6000 实测墙钟时间为准，在 LongVALE 上总解码耗时从 16162.1 ms 降为 4283.8 ms，约 3.8 倍总体加速，单词元耗时从 41.3 ms 降为 13.4 ms，约 3.1 倍单步加速，ChronusAV 上趋势一致。消融显示仅加潜在规划可将 F1 从 32.7 变为 61.5，再加并行解码保持为 61.8 且单步耗时从 22.9 ms 降为 13.8 ms，而标准因果注意力并行则跌至 38.7，证明因子化注意力不可缺。评价均为 F1、Sim、CIDEr 等自动指标，论文未报告人工主观听测或 MOS。

**适用边界与深读导览：** 结论成立前提是事件可分离为弱耦合单元且全局词元能可靠接地，论文承认仅建模事件级结构，对长事件仍可能生成粗粒度描述，且修改后注意力模式与部分现成优化核不完全兼容。方法在 YouCook2 零样本与 LongVALE、ChronusAV 的时序接地和片段描述任务上仍具泛化，但未覆盖超过 256 帧均匀采样上限之外的极长视频失效与部署情形。欲深究接地损失、因子化条件分布与位置编码设计，可查阅下方方法概述和架构与实验结果中对应公式与消融表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：3B模型在LongVALE上F1从49.7提升至56.4、Sim从52.4提升至58.5，单张A6000实测约3.8倍总体加速，小规模超越7B与30B基线。

- 核心优势：12K预算直接消融分离规划与并行贡献，规划使F1从32.7升至61.5，标准因果并行跌至38.7，移除聚合跌至47.7，因果证据完整。

- 主要短板：未披露学习率、批量大小、优化器、LoRA秩与目标模块、损失权重及训练硬件时长，解码采样设置缺失使复现受限。

🔗 **开源资源**

- 论文所列链接：<https://github.com/showlab/PadCaptioner> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 3. [MGM\-Omni：用脑嘴分轨实现长时理解与个性化长语音生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4836-31a6effe2f/)

> 英文题目：*[MGM\-Omni: Scaling Omni LLMs to Personalized Long\-Horizon Speech](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4836-31a6effe2f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 8.1/10 | 技术严谨 6.5/10 | 实验充分 6.9/10 | 清晰度 5.5/10 | 影响力 8.4/10 | 开源 8.0/10 | 可复现 5.0/10 | 工程/实践 7.5/10

排名：前25% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4836) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7663.pdf)

👥 **作者与机构**

- Chengyao Wang：The Chinese University of Hong Kong
- Zhisheng Zhong：The Chinese University of Hong Kong
- Bohao PENG：The Chinese University of Hong Kong
- Senqiao Yang：The Chinese University of Hong Kong
- Yuqi Liu：The Chinese University of Hong Kong
- Haokun GUI：Hong Kong University of Science and Technology
- Bin Xia：The Chinese University of Hong Kong
- Jingyao Li：The Chinese University of Hong Kong
- Bei Yu：The Chinese University of Hong Kong
- Jiaya Jia：Hong Kong University of Science and Technology；SmartMore

📌 **核心摘要**

**问题与瓶颈：** MGM-Omni 面向任意到任意的全模态交互，输入覆盖文本、图像、视频与语音，输出为文本与可定制音色的语音。音频词元序列远长于文本且时间分辨率更细，论文以有限标量量化语音分词器为例，1 秒语音对应 25 个离散词元，而人每秒仅说出两三个词。失配带来三重困难，长音频理解难以在数十分钟跨度上维持连贯与语义准确，文本到语音存在一对多映射，语义词到长声学序列的对齐易出现韵律错位与节奏不自然。自回归生成随长度累积误差，音色漂移与音质退化加剧，现有短音频系统难以同时解决长理解、对齐与长生成问题。

**核心思路与方法架构：** 与最接近的思考者与讲述者级联基线相比，MGM-Omni 保留脑与口双路解耦，但以显式分块与并行解码缩小文本与语音速率差。一条 1 秒语音经 25 Hz 语音分词器变为 25 个离散词元，文本侧仅两三个词元，多模态大语言模型作为脑融合文本、图像、视频与双音频编码器特征并自回归生成文本，语音语言模型作为口以文本与参考音频为条件实时生成语音词元，再经流匹配模型转为梅尔频谱并由 HiFi-GAN 声码器合成波形。理解侧以 Qwen2-Audio 为主编码器、Belle-Whisper-large-v3 为辅助编码器，经信息挖掘注意力融合声学与语义线索，训练按长度分组并动态调整批量，两阶段均用 LoRA 微调。生成侧按句界与 50 词元缓冲、150 词元强制切分将长文本切为约 20 秒至 40 秒的块，块内延迟 4 个文本词元再起语音解码并保留全局上下文。词表扩展满足 \( |V| = |V_{\text{text}}| + k |V_{\text{speech}}| \)，每步并行预测 \(k = 4\) 个语音词元，预训练冻结 Qwen3 只更新 6 层 TTS-Adapter，后训练以 5 倍速率联合优化，流匹配支持分块流式解码以降低延迟。

**关键实验与核心代价：** 在 Seed-TTS-Eval 短语音上，4B 语音模型英文本字错率（WER，越低越好 ↓）为 2.22，低于 Higgs-Audio-v2 的 2.44，中文字符错误率（CER，越低越好 ↓）为 1.18，低于 Higgs-Audio-v2 的 1.66，说话人相似度（SIM，越高越好 ↑）英文为 0.686、中为 0.758，均高于 Higgs-Audio-v2 的 0.677 与 0.743。在自建 Long-TTS-Eval 长子集上，2B 语音模型实时因子（RTF，越低越好 ↓）为 0.19，低于 CosyVoice2 的 0.34 与 MOSS-TTSD-v0.5 的 0.23，英文 WER 为 4.98，低于 CosyVoice2 的 5.27 与 MOSS-TTSD-v0.5 的 8.69，中文 CER 为 5.58，低于 CosyVoice2 的 14.80 与 MOSS-TTSD-v0.5 的 6.82，长时音色一致性英文平均相似度为 84.66%，高于 VibeVoice 的 84.22%，标准差为 1.63，低于 VibeVoice 的 4.19。长音频理解采用插入问答的干草堆找针评测，可确认的评测时长上限为 4,500 秒，MGM-Omni 成功率为 94%，高于 Qwen2.5-Omni 的 58%，正文称 five long audio materials each longer than three hours，图 5 却写 FIVE DIVERSE LONG VIDEOS (> 60 MINS) 且 Presentation 示例为 1:22:27，音频与视频口径不一致，此处仅保留上限与成功率，不据此断定素材均超 3 小时。论文未提供人工主观平均意见分（MOS）听测，仅以 WER、CER、SIM 与 RTF 评价，未用 UTMOS、DNSMOS 或 NISQA 等神经代理指标对照。主导收益来自消融，并行尺寸从 1 增至 4 时 RTF 从 0.57 降为 0.19，英文 WER 从 1.86 变为 2.28，去除分块时长英文 WER 从 4.98 升至 31.84，代价是并行带来轻微误差上升。

**适用边界与深读导览：** 结论成立依赖中英文约 40 万小时语音训练、参考音频提供目标音色、有标点句界可切分及流式分块合成条件，未覆盖极长交互会话、细粒度风格控制与罕见声学条件，视觉理解弱于专用视觉语言模型，且暂不支持工具调用与全双工语音交互。论文未提及公开试听页，效果需以原表 WER、CER、SIM 与 RTF 为准，不以模型名或数据量代替效果。欲深究信息挖掘与并行解码公式含义可查阅下方方法概述和架构，欲核对长语音误差、音色方差与消融退化可查阅下方实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：自建长语音上2B模型RTF为0.19系所列最低且中英文误差最低，长时音色均值最高且方差最低。

- 核心优势：短语音4B模型WER2.22与CER1.18及相似度均优于6B Higgs-Audio-v2，长音频理解94%远高于Qwen2.5-Omni的58%。

- 核心优势：分块并行解码给出词表扩展与每步预测4词元完整公式，双编码器信息挖掘与延迟4词元对齐设计自洽可核对。

- 主要短板：未提供人工MOS/CMOS/ABX听测且未用UTMOS/DNSMOS等代理指标，仅以WER/CER与嵌入相似度支撑自然度主张。

- 主要短板：长音频评测正文称五段均超3小时，图5却写大于60分钟且示例仅1:22:27，音频与视频材料口径未交待清楚。

- 主要短板：学习率批量优化器步数调度、LoRA秩与目标模块、训练硬件数量时长及解码温度束宽等关键复现配置均未说明。

🔗 **开源资源**

- 代码相关资源：<https://github.com/dvlab-research/MGM-Omni> → <https://github.com/JIA-Lab-research/MGM-Omni> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://github.com/dvlab-research/MGM-Omni> → <https://github.com/JIA-Lab-research/MGM-Omni> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 4. [从离线双流扩散到实时音画流：OmniForcing 因果蒸馏解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5147-f6b5a6daf7/)

> 英文题目：*[OmniForcing: Unleashing Real\-time Joint Audio\-Visual Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5147-f6b5a6daf7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 8.3/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 7.5/10 | 开源 1.5/10 | 可复现 5.3/10 | 工程/实践 8.1/10

排名：前50% | 文档类型：方法研究

会议来源（eccv2026\-5147）：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5147) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9084.pdf)

同一论文的其他会议记录

- eccv2026\-6046（排行榜第 6 名） · [单篇解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6046-cdc7545b86/) · [官方记录](https://eccv.ecva.net/virtual/2026/oral/6046) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9084.pdf)

👥 **作者与机构**

- Yaofeng Su：机构信息未能从会议 PDF 纯文本可靠映射
- Yuming Li：机构信息未能从会议 PDF 纯文本可靠映射
- Zeyue Xue：机构信息未能从会议 PDF 纯文本可靠映射
- Jie Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Siming Fu：机构信息未能从会议 PDF 纯文本可靠映射
- Haoran Li：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyang Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Nan Duan：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 联合音频视频生成需从文本提示同步输出时间对齐的视频序列与音频波形，输出经各自变分自编码器解码为像素与声学信号。主流联合扩散 Transformer 依赖双向全序列注意力，必须同时处理整条物理时间线，教师首块时延高达 197 s，无法用于交互与流式播放。级联路线先生成视频再合成音频，切断联合时间分布，难以实现细粒度视听同步，且第二模态需等待第一模态累积上下文，从机制上阻断双路同步流式。单模态因果蒸馏直接搬到双流结构时，视频每秒仅 3 个潜帧而音频每秒 25 个潜帧，稀疏音频在因果截断下可见历史过短，Softmax 熵趋零并放大对数几率扰动，在半精度下引发梯度爆炸与训练崩溃。

**核心思路与方法架构：** 与最接近的单模态因果蒸馏基线 CausVid 与 Self-Forcing 相比，本文保留 LTX-2 教师的 14B 视频流与 5B 音频流权重，仅将注意力改造为非对称块因果并引入稳定器与自校正机制。沿一条 1 s 样本追踪，视频变分自编码器输出 3 个潜帧并展平为 3 × 384 个词元，音频变分自编码器输出 25 个潜帧且每帧对应 1 个词元，二者按物理秒对齐为宏块，首帧 V0 与 A0 合并为全局前缀 B0 并保持双向可见。查询与键按块序号经指示函数构成四路掩码，块内双向而块间严格因果，16 个可学习音频汇聚词元固定在 B0 并施加恒等旋转位置编码约束，使旋转变换退化为恒等映射。训练按双向分布匹配蒸馏、因果常微分方程轨迹回归、联合自强制展开三阶段推进，价值评估模型估计学生分布分数，冻结双向教师提供目标，滚动键值缓存将每步上下文控制在 O(L) 并支持两流并发与滑动窗口解码，推理端到端严格因果。

**关键实验与核心代价：** 在 JavisBench 相同提示下，OmniForcing 的 FVD（Fréchet 视频距离）为 137.2，数值上高于教师的 125.4 但低于最强联合基线 JavisDiT++ 的 141.5，FAD（Fréchet 音频距离）为 5.7，高于教师的 4.6 与 JavisDiT++ 的 5.5，CLIP（对比语言图像预训练分数）为 0.322，高于教师的 0.318 与 JavisDiT++ 的 0.316，CLAP（对比语言音频预训练分数）为 0.401，低于教师的 0.442 与 JavisDiT++ 的 0.424，AV-IB（基于 ImageBind 的跨模态一致性）为 0.269，低于教师的 0.298 但高于最近非教师基线的 0.198，DeSync（同步误差）↓ 为 0.392，接近教师的 0.384 且低于 JavisDiT++ 的 0.832，5 s 480p 片段运行时为 5.7 s，低于教师的 197 s，首块时延 TTFC 中位数为 0.71 s，吞吐中位数为 24.8 FPS，论文报告约 35 倍加速且为比较范围内唯一真流式方法。同提示 VBench 对比显示美学质量为 0.595，高于教师的 0.569，成像质量为 0.594，高于教师的 0.574，主体一致性为 0.955，高于教师的 0.945。消融显示汇聚池 S ≥ 4 稳定收敛而 S ≤ 2 出现 NaN，恒等约束损失为 0.081，低于增量位置编码的 0.402，QK 归一化损失为 0.232，Tanh 门控损失停滞在 1.258 并出现块状伪影，视频滑动窗口 W = 2 达 47.4 dB 且每块 288 ms，音频累积解码无损且每块不超过 14 ms。代价是因果感受野替代双向注意力带来一致性小幅回落，且全程未提供人工主观 MOS 听测，仅依赖客观与神经代理指标。

**适用边界与深读导览：** 结论成立于 5 s 480p 短片段、同提示蒸馏保真与单卡 H200 实测吞吐条件，未覆盖分钟级长 rollout 定量同步漂移、开放域长尾声音与复杂交互，也未验证累积音频重解码在数十秒下的延迟增长与多卡非对称并行扩展。项目页 https://omniforcing.com 提供示例可对照波形与梅尔谱图中的人声叠加环境声与瞬态猫叫等现象与基线差异，但不替代缺失的人工听测。欲深究块序号公式、四路掩码构造、汇聚词元与自强制损失推导，可查阅下方方法概述与实验结果对应表格与消融说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单卡H200含完整VAE解码实测5.7s对比教师197s约35倍加速，TTFC中位数0.71s与24.8FPS支撑真流式主张。

- 核心优势：针对25比3帧率失配给出宏块对齐与四路块因果掩码公式及恒等RoPE汇聚词元推导，机理完整可核查。

- 核心优势：在JavisBench上FVD137.2/CLIP0.322/DeSync0.392接近教师并超越最强联合基线，且含稳定器与解码策略直接受控消融。

- 主要短板：全程缺失人工主观MOS听测，音频感知保真仅由FAD与CLAP等客观与神经代理指标支撑。

- 主要短板：缺失置信区间与显著性检验，JavisBench第二名量级差异的统计稳健性无法确认，且长序列漂移未量化。

- 主要短板：分布匹配权重λv与λa具体数值及优化器调度等关键复现配置未披露，复现信息缺失较多。

🔗 **开源资源**

- 演示资源：<https://omniforcing.com> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 5. [单一共享编码器如何靠预测目标实现音视频互益](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5500-da2f5d0b2f/)

> 英文题目：*[MJEPA: A Simple and Scalable Joint\-Embedding Predictive Architecture for Audio\-Visual Learning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5500-da2f5d0b2f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 7.0/10 | 影响力 8.3/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5500) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11015.pdf)

👥 **作者与机构**

- Revant Teotia：FAIR at Meta, New York, USA；New York University, New York, USA
- Adrien Bardes：FAIR at Meta, Paris, France
- Michael Rabbat：FAIR at Meta, Montreal, Canada
- Sumit Chopra：New York University, New York, USA
- Matthew Muckley：FAIR at Meta, New York, USA
- Nicolas Ballas：FAIR at Meta, Montreal, Canada

📌 **核心摘要**

**问题与瓶颈：** 本文处理无标注视频中的音频与视觉联合表征学习，输入为 10 秒视频片段及其伴随音频，输出为可冻结复用于音频、视频与音视频分类的通用表征。主流音视频自监督路线为音频、视频各设专用编码器，再叠加对比损失、掩码重建与重数据增强，架构割裂使两种模态难以在同一空间协同，也难以吸纳异构单模态数据扩展。更根本的失效在于朴素参数共享不能自动对齐语义，同一组权重被两种模态目标向不同方向牵引。论文在 AudioSet-20K 冻结评估中观察到共享而无对齐时音频与视频均跌破单模态基线，说明缺少显式跨模态约束是共享架构退化的直接原因。

**核心思路与方法架构：** 与最接近的 V-JEPA 与 A-JEPA 单模态基线相比，实质增量是保留掩码嵌入预测范式，改为单一共享 ViT 编码器处理音频、视频与拼接音视频三种输入，并以同一 L1 联合嵌入预测损失同时约束模内与跨模态预测。沿单条 10 秒样本看，音频先转为对数梅尔谱、视频切为时空管块，分别经 2D 卷积与 3D 卷积投射到共享维度，再叠加可学习模态嵌入与正弦位置嵌入后送入共享上下文编码器。编码器设 ViT-L 300M 与 ViT-g 1B 两种规模，帧内预测器为 384 维窄 ViT，跨模态预测器为独立 3 层 MLP。编码器输出可见标记的多层特征经 2 层 MLP 融合，由共享预测器结合掩码标记预测 EMA 目标分支的被掩码表征，目标分支对完整输入编码并停止梯度。跨模态分支仅取末层特征做全局池化，再经轻量 MLP 从掩码源模态预测另一模态的池化表征，以高层语义对齐替代无自然对应的标记级对齐。训练时上下文编码器与两类预测器更新而目标编码器以指数滑动平均更新，评测时编码器冻结并训练轻量注意力探针，预训练与评估均为离线整段处理，不设因果或流式约束，从而解除无对齐共享的双向牵制。

**关键实验与核心代价：** 在 AudioSet-20K 冻结评估中，基础 MJEPA ViT-L 音频为 38.89 mAP，高于最强冻结基线 EquiAV 的 34.25 mAP，视频为 25.38 mAP，高于 EquiAV 的 18.60 mAP，音视频为 42.90 mAP，高于 EquiAV 的 38.60 mAP。数据与模型扩展后 ViT-g 达到 40.97 mAP、29.82 mAP 与 45.44 mAP，其中冻结视频单模态 29.82 mAP 高于全微调基线最高 25.70 mAP。音频侧冻结 ViT-g 在 ESC-50 上准确率为 96.9%，高于微调最优 XKD 的 96.5%，在 FSD50K 上为 65.8 mAP，高于微调最优 EquiAV 的 62.6 mAP。视频侧 ViT-g 在 Kinetics-400 上 top-1 准确率为 85.0，在 SSv2 上为 73.9，接近使用约 10 倍视频数据的 VJEPA2 ViT-g 的 86.6 与 75.3。主导收益来自跨模态对齐与联合编码，共享无对齐时音频从 30.87 mAP 降至 28.70 mAP、视频从 19.84 mAP 降至 17.90 mAP，加入跨模态预测后回升，联合编码与额外视频数据进一步同时改善音频与视频。最显著代价是扩展至 1B 参数与混合大规模训练，原文未披露训练、推理时延或吞吐实测，跨模态检索在无对比损失下仍与对比方法接近，验证了语义对齐质量。

**适用边界与深读导览：** 上述结论成立前提是冻结编码器加注意力探针的分类与检索评估，所用基准为 AudioSet-20K、ESC-50、FSD50K、Kinetics-400 与 SSv2，未覆盖生成、细粒度定位、缺失模态鲁棒性与端侧实时部署。所有基线均使用 ImageNet-1K 预训练而 MJEPA 从零训练，FSD50K 因多阶段人工校验被原文视为比 AudioSet-20K 更可靠的音频基准。欲深究掩码预测与跨模态损失形式可查阅下文方法概述中的公式与架构展开，欲核对渐进消融与跨基准对比可查阅下文实验结果中的关键表格与检索说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：含共享无对齐退化负对照的七步渐进消融完整，跨模态对齐与联合编码带来三态单调提升。

- 核心优势：冻结ViT-g在ESC-50达96.9%与FSD50K达65.8mAP超越全微调最优，视频以约十分之一数据接近VJEPA2。

- 核心优势：单一共享ViT统一三种输入的帧内与跨模态L1预测公式、掩码与多层融合架构披露完整自洽。

- 主要短板：未报告统计显著性与置信区间，检索用L1距离而基线多用余弦相似度，可比性与公平性受限。

- 主要短板：扩展至1B参数与混合大规模训练却未披露训练推理时延或吞吐实测，无部署验证支撑。

- 主要短板：论文中未提及代码链接、模型权重与数据集等任何资源，未发现可验证官方资源URL。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 7. [多人对话中谁在何时说了什么：视觉配准评测与高帧率增量视觉建模](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b/)

> 英文题目：*[HumanOmni\-Speaker: Identifying Who said What and When](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4632-87b9ce514b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 7.3/10 | 开源 3.0/10 | 可复现 4.6/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

会议来源（eccv2026\-4632）：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4632) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf)

同一论文的其他会议记录

- eccv2026\-6180（排行榜第 25 名） · [单篇解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6180-b526b516d3/) · [官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6180) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf)

👥 **作者与机构**

- Detao Bai：Tongyi Lab Alibaba Group
- Xihan Wei：Tongyi Lab Alibaba Group
- Zhiheng Ma：Shenzhen University of Advanced Technology；Guangdong Provincial Key Laboratory of Computility Microelectronics；Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences

📌 **核心摘要**

**问题与瓶颈：** 输入为多人对话音视频流与自然语言身份描述，输出为身份标签、起止时间与转写文本的结构化记录。现有全模态大模型多依赖 1 fps 至 2 fps 稀疏视觉采样，仅保留静态空间语义，丢失唇动视素与微表情等高频时序动态。常规评测又允许中央构图、手持麦克风与单人特写等视觉捷径，使模型仅凭单帧静态启发即可得分，形成伪多模态对齐的能力假象。若直接提升标准视觉变换器采样率，则面临二次词元膨胀并将微弱运动淹没于冗余背景噪声，难以实现跨模态空时身份绑定。

**核心思路与方法架构：** 与最接近的 Qwen2.5-Omni 微调基线相比，本文保留视觉基础编码器、音频编码器与语言解码器主干，实质增量是新增一路 25 fps 视觉增量编码器。以 1 s 视频为例，25 帧原始画面先经轻量 ResNet-18 提取局部运动特征，再由结构化视觉词元化器以 7×7 空间卷积与感受野 k 为 63 的时间卷积压缩为每帧 6 个结构化词元，随后由变换器编码器跨帧整合成连贯行为语义。双流设计让 1 fps 至 2 fps 基础流负责稳定身份与环境上下文，25 fps 增量流专职捕捉视素与说话人轨迹，所有模态词元经各自多层感知机投影对齐后送入大语言模型解码。训练分三阶段推进并严格冻结结构编码器，仅更新投影器与解码器浅层全参数加深层低秩适配，直击高频感知缺失根因。

**关键实验与核心代价：** 在自建 HumanOmni-Speaker Benchmark 上，以 VoxMM 来源约 464 段多人对话组成的视觉注册说话人日志与识别 Hard 考验为例，说话人归属词错率（SA-WER，越低越好 ↓）从 Qwen2.5-Omni-SFT 基线的 52.1% 降低为 47.1%，身份固定识别错误率（IER，越低越好 ↓）从表格值的 31.5% 降低为 28.5%，其中前者高于闭源 Gemini3-Pro 的 36.6%，后者低于 Gemini3-Pro 的 36.3%，综合均值 37.8% 略高于 Gemini3-Pro 的 36.5%。同一基准说话人定位任务漏检率（Miss Rate，越低越好 ↓）从 3.0% 降低为 0.8%，低于 Qwen3-Omni-flash 的 2.8% 与 Gemini3-Pro 的 12.8%；说话人识别 Hard 集错误率（Error，越低越好 ↓）从 33.2% 降低为 21.1%。唇读方面 LRS3 集视觉语音识别词错率（WER，越低越好 ↓）为 33.4%，接近需唇部裁剪的 AutoAVSR 的 33.0%，音视频语音识别进一步降至 0.76%，明显低于纯音频的 3.63%。关键消融显示单用增量流定位错误率为 1.2%，双流融合达 0.8%。代价上 25 fps 结构化设计使词元数从 2,257 增加为 3,111，推理时间从 2.62 s 增加为 3.13 s，峰值显存从 13.2 GB 增加为 17.2 GB，浮点运算量从 26.9 T 增加为 38.2 T，远低于朴素 25 fps 视觉变换器超 10 倍词元膨胀。全文仅用错误率与可视化验证，未提供人工主观平均意见分听测或神经代理指标一致性对比。

**适用边界与深读导览：** 结论在去除视觉捷径的多人非正对场景与整段输入解码前提下成立，说话人数从 2 增加为 3 时两项 VR-SDR 指标均明显退化，重叠语音仍是系统性挑战。残余 47.1% 中漏检约占 6%，身份误归约占 25% 与 Hard 识别错误一致，其余为转写错误，表明跨模态身份绑定是首要瓶颈。本文未覆盖实时流式部署与强混响远场条件。需深究 SA-WER 与 IER 公式推导可查方法概述和架构，完整基准对比、唇读与消融代价可查实验结果，复现配置与缺失超参可查细节详述与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：新增25fps视觉增量编码器以ResNet-18加7×7空间与k为63时间卷积压缩为每帧6词元，显式建模帧间残差并避免朴素ViT超10倍词元膨胀。

- 核心优势：自建Hard集上SL漏检率由3.0%降至0.8%、SI-Hard由33.2%降至21.1%，LRS3免裁剪VSR33.4%接近AutoAVSR的33.0%且AVSR达0.76%。

- 核心优势：保留Gemini3-Pro与多开源基线对照及仅基础、仅增量、双流与管线直接消融，并报告多公开集样本规模与残余误差分解。

- 主要短板：正文第12页基线When写作31.65%与表2和表5的31.5%存在字面出入且原文未解释，影响表文一致性。

- 主要短板：Easy与Hard依赖人工剔除视觉捷径但划分阈值未公开，且定位漏检率空间容差与坐标格式未细述。

- 主要短板：第二三阶段学习率批量优化器步数调度、LoRA秩数层划分及训练设备数量时长等关键复现配置均未说明。

🔗 **开源资源**

- 论文所列链接：<https://github.com/HumanMLLM/HumanOmni-Speaker> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 8. [MuSViT 面向乐谱图像的基础视觉表示模型](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4829-d6e1a23972/)

> 英文题目：*[MuSViT: A Foundation Vision Model for Sheet Music Representation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4829-d6e1a23972/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 8.0/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 1.5/10 | 可复现 6.0/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：模型报告

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4829) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7632.pdf)

👥 **作者与机构**

- Carlos Penarrubia：机构信息未能从会议 PDF 纯文本可靠映射
- Antonio Rios\-Vila：机构信息未能从会议 PDF 纯文本可靠映射
- Eliseo Fuentes\-Martinez：机构信息未能从会议 PDF 纯文本可靠映射
- Juan Martinez\-Sevilla：机构信息未能从会议 PDF 纯文本可靠映射
- Francisco Castellanos：机构信息未能从会议 PDF 纯文本可靠映射
- María Alfaro\-Contreras：机构信息未能从会议 PDF 纯文本可靠映射
- Jorge Calvo\-Zaragoza：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 乐谱图像是音乐语言的视觉编码，输入为整页或单行谱面彩色扫描图，输出要求转写为符号序列、检出每个符号的位置与类别或估计整本难度等级。现有光学乐谱识别（Optical Music Recognition，OMR）多为任务专用小数据模型，遇到不同时期刻版风格、手写体与版面伪影时性能急剧下降。通用视觉编码器如 DINOv3-7B、Qwen3-VL、PaliGemma 2 与 Kosmos-2.5 虽见过多类自然图像与图文对，但缺乏对符头、符干、变音记号与五线谱垂直位置等细粒度符号语法的显式建模。冻结编码器直接探针时，这类表示无法同时兼顾符号细节与整页阅读顺序，导致转写错误率居高不下，构成领域专用基础表示缺失的根本瓶颈。

**核心思路与方法架构：** 与通用视觉 Transformer 基线相比，MuSViT（Music Score Vision Transformer）保留 12 层视觉 Transformer（Vision Transformer，ViT）骨干，增量是面向乐谱的掩码自编码器（Masked Autoencoder，MAE）预训练、细粒度图像块、二维正弦位置编码与合成到真实的两阶段课程。单条样本输入 RGB 图像 \(x \in R^{3 \times H \times W}\)，切分为 \(P \times P\) 图像块，块数 \(N = H/P \times W/P\)，每块映射为 768 维向量并叠加二维位置编码，第一阶段在 DeepScoresV2 上用 512 × 512 裁剪、\(P = 16\) 得到 1 024 个图像块并遮蔽 50 %，第二阶段在国际乐谱图书馆计划（International Music Score Library Project，IMSLP）9.7 million 页上用 1 024 × 1 024 全页得到 4 096 个图像块并遮蔽 70 %，编码器仅处理可见块，轻量解码器对遮蔽块做像素均方误差（Mean Squared Error，MSE）重建后丢弃。高遮蔽迫使模型从邻域推断符头位置、时值与序列上下文，仅用随机缩放裁剪保护谱线，主版约 85M 参数、轻量版 384 维约 25M 参数，均为离线整页建模并支持冻结探针或解冻微调。

**关键实验与核心代价：** 整页转写在 Mozarteum 与波兰数字乐谱上，冻结探针符号错误率（Symbol Error Rate，SER ↓）MuSViT 为 16.4%，低于 PaliGemma 2 的 48.6%，微调后为 10.9%，低于任务专用最佳的 20.0%。行组转写在 5 个语料上冻结探针为 18.4%，低于 Qwen3-VL 的 21.0%，微调为 8.6%，略高于任务专用最佳的 8.0%。符号检测在 DeepScoresV2 上冻结探针平均精度均值（mean Average Precision，mAP ↑）为 79.7，高于 DINOv3-7B 的 70.4%，微调 mAP50 为 97.0%，高于当前最佳的 90.5%。难度分类冻结探针 Acc0 为 47.4，高于 PaliGemma 2 的 46.8%，Acc1 为 87.1，高于通用最优的 83.9%，微调 Acc0 为 54.2，高于当前最佳的 38.4%。嵌入与转写距离 Pearson 与 Spearman 相关 MuSViT 系列为 0.606 至 0.714 的正相关，通用编码器为 -0.153 至 -0.009 的负相关。补充材料对通用编码器解冻微调并对比计算量，MuSViT 仍占优且参数量为基线 5–82 倍更小、GFLOPs 为 16–260 倍更高效，但正文未给实测延迟，本文不涉及音频主观听测。

**适用边界与深读导览：** 现有结论成立于印刷与手写、mensural 与现代通用记谱及钢琴谱与多声部总谱覆盖的 11 个公开语料，依赖整页或已切分行组图像质量，对严重污损手稿、低分辨率手机拍摄与非五线谱体系未做验证，staff-level 微调未超越专用最佳也说明单行场景增益有限。项目页 https://grfia.dlsi.ua.es/musvit 集中提供预训练权重、预训练与评测脚本，可对照重建示例与注意力热图理解符号级聚焦。欲深究掩码重建目标、二维位置编码作用与课程必要性可查阅下文方法概述和架构，欲核对各任务平均值与细粒度按语料拆分可查阅下文实验结果与补充材料说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：整页冻结SER16.4%远低于通用最优48.6%，微调10.9%超越专用最佳20.0%，检测微调97.0%超越90.5%且四任务全面最优。

- 核心优势：在9.7M页IMSLP上采用合成到真实两阶段MAE预训练，坚持P=16细粒度与二维正弦编码并给出谱线保护的领域依据。

- 核心优势：补充材料对通用编码器解冻微调仍占优且参数量小5–82倍、GFLOPs高效16–260倍，并如实保留行组未超越的负结果。

- 主要短板：正文仅报告跨语料平均值，按语料拆分与课程定量谱分析仅在补充材料，且缺统计显著性与污损拍摄等退化压力测试。

- 主要短板：正文未披露学习率批量轮数调度权重衰减与训练硬件时长，解码束宽采样等关键复现配置缺失较多而指引补充材料。

🔗 **开源资源**

- 演示资源：<https://grfia.dlsi.ua.es/musvit> → <https://grfia.dlsi.ua.es/musvit/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 9. [音频边界如何引导全模态词元压缩保持叙事连续](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4843-e0632cd01a/)

> 英文题目：*[DASH: Dynamic Audio\-Driven Semantic Chunking for Efficient Omnimodal Token Compression](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4843-e0632cd01a/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 7.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4843) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7683.pdf)

👥 **作者与机构**

- Bingzhou Li：Shanghai Jiao Tong University, Shanghai, China；Tongji University, Shanghai, China
- Tao Huang：Shanghai Jiao Tong University, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 全模态大语言模型（Omnimodal large language models，OmniLLMs）需联合处理音频流与视频流并输出文本回答，单个视频片段可产生数万个多模态词元，自注意力二次复杂度使推理受显存与时延约束。现有压缩多在固定窗口内按注意力分数剪枝或合并词元，把序列视为平坦均匀结构。音频与视频语义密度沿时间高度不均，语音停顿、话题切换与说话人转换常对应场景或动作变化，固定切分会割裂连贯语义单元并在激进剪枝下丢弃过渡关键词元。音频嵌入在语义转折处分布变化更尖锐，时间配准下可为视频提供结构先验，但既有方法未利用该分段组织。

**核心思路与方法架构：** 与最接近的 OmniZip 相比，DASH 保留编码器后免训练即插压缩与交错时空剪枝思路，增量在于以音频语义边界替代固定分组并以三信号融合替代单一注意力选择。单条样本经音频编码器与视觉编码器得到音频序列与视频序列，视频词元数为帧数与每帧词元数之积，论文以每时间窗 50 个音频词元与 288 个视频词元组织输入。相邻音频嵌入余弦相似度下降被视为语义不连续，阈值 0.4 与最小块 30 个词元约 1 秒音频共同决定边界，得到变长音频块。边界按词元数比例映射至视频索引并经强度优先贪心精修，保证各段不小于 2 帧对应词元，形成软时间配准先验。每段内边界概率、代表性差异与注意力显著性按 0.4、0.3 与 0.3 加权融合后取 Top-K 保留，视频保留率随音频保留率自适应调整并对边界邻域适度保护。全部模块无可学习参数，编码器与大语言模型冻结，仅在推理期使用完整输入，直接针对位置规则割裂语义的问题。

**关键实验与核心代价：** 在 AVUT 上使用 Qwen2.5-Omni 7B 模型评估，AVUT 平均精度指标下 DASH 在 25 % 保留时为 60.9 %，高于 OmniZip 在 35 % 保留时的 60.6 %，对应计算量比例分别为 20 % 与 29 %。同一模型在 VideoMME 上 DASH 在 25 % 保留时为 66.0 %，与全词元基线 66.0 % 持平，DASH 在 35 % 保留时为 66.7 %，高于 OmniZip 的 66.0 %。在 WorldSense 上 7B 模型平均精度下 DASH 在 25 % 保留时为 44.9 %，高于 OmniZip 在 35 % 保留时的 44.7 %，对应计算量分别为 14.9T 与 21.4T。效率测量显示 7B 模型预填充加速为 3.5 倍且端到端加速为 1.7 倍，3B 模型分别为 3.8 倍与 1.4 倍，边界检测与评分开销小于 40 ms。消融显示 3B 模型 WorldSense 上静态分组加三信号融合与动态分块加注意力选择均为 44.4 %，高于 OmniZip 在 35 % 保留时的 44.1 %，完整 DASH 为 44.6 %，边界权重在 0.3 至 0.5 内稳定并在 0.4 处取峰值。评估均为问答精度与计算量，未涉及人工主观评测。

**适用边界与深读导览：** 结论成立前提为 Qwen2.5-Omni 3B 与 7B 模型、AVUT、VideoMME 与 WorldSense 三个音视频问答基准及音频与视频时间配准假设，投影边界为软先验而非硬视觉切分，极短序列回退至纯注意力选择。未覆盖其他全模态模型族、非问答任务、强噪声或音画弱配准场景的失效模式，论文未提供音频试听页与部署成本之外的感知评估。需深究余弦边界公式与最小块约束可查方法章节动态分块部分，需核对跨模态映射与三信号融合权重可查视频分割与词元评分部分，需复核主表与消融权衡可查实验章节对应表格与曲线。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：DASH在25%保留下AVUT达60.9%超过OmniZip35%的60.6%，计算量比例从29%降至20%且VideoMME持平全词元。

- 核心优势：在三个公开基准与7B/3B两规模下一致验证并附直接组件消融与余弦点积变化率边界度量对比。

- 核心优势：在H20上实测7B预填充加速3.5倍端到端1.7倍，显存35G降至26G且边界评分开销小于40ms。

- 主要短板：评估限于同一OmniLLM家族两规模且阈值权重固定，未测试噪声弱配准与非问答任务亦无显著性分析。

🔗 **开源资源**

- 代码相关资源：<https://github.com/laychou666/DASH> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 10. [以参考测度编码边距的稀疏散度损失用于生物特征确认](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5481-e10378bb49/)

> 英文题目：*[Sparsity\-Inducing Divergence Losses for Biometric Verification](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5481-e10378bb49/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification)
- **研究方法**：[形式化分析](/audio-research-portal/papers/?concept=method.formal-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 8.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5481) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10917.pdf)

👥 **作者与机构**

- Dimitrios Koutsianos：机构信息未能从会议 PDF 纯文本可靠映射
- Ladislav Mosner：机构信息未能从会议 PDF 纯文本可靠映射
- Yannis Panagakis：机构信息未能从会议 PDF 纯文本可靠映射
- Themos Stafylakis：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 人脸验证以 112 × 112 像素对齐图像为输入并输出身份嵌入向量，说话人验证以语音话语为输入并输出说话人嵌入向量，两者均需在开集条件下以真接受率 (True Acceptance Rate, TAR) 在低误接受率 (False Acceptance Rate, FAR) 下衡量区分能力。主流 CosFace 与 ArcFace 对对数几率 (logit) 施加几何惩罚再送入 Softmax 交叉熵，这种几何修改与概率建模相互脱离且难以推广到稀疏的广义概率映射。α 散度 (α-divergence) 在 α 大于 1 时能产生精确为零的稀疏后验，但标准角间隔与余弦间隔并非为该框架设计，直接套用会破坏其概率解释与稀疏计算优势。

**核心思路与方法架构：** 与最接近的 CosFace 基线相比，Q-Margin 保留缩放余弦相似度作为对数几率输入，而把间隔编码进参考测度 q，即对目标类取 q 下标 y 等于 exp(-s 乘 m)，以压低先验迫使目标对数几率显著高于非目标类，α 趋于 1 时数学上退化为 CosFace。以一条人脸样本为例，ResNet-100 骨干网络输出嵌入向量后与 2M 个身份原型计算余弦相似度向量 c，再经尺度 s 放大得到 θ 等于 s 乘 c，α-softargmax 结合 q 与阈值 τ 星号生成稀疏后验 p，仅约 1,020 个类别保留非零质量，损失对 θ 的梯度为 p 减去独热标签 y 并端到端更新网络与原型，τ 星号仅在按半精度排序后的前 5% 对数几率上用二分法精确求解。该设计直击几何间隔与概率框架脱节的根因并保留稀疏性带来的可扩展性。

**关键实验与核心代价：** 在 WebFace42M 数据集训练并在 IJB-B 与 IJB-C 数据集上以 TAR 在 FAR 等于 10-5 为指标评测时，最优配置 α 等于 1.25、s 等于 35、m 等于 0.2 在 IJB-B 取得 93.67% 且在 IJB-C 取得 96.35%，分别高于同配方 ArcFace 的 92.26% 与 95.70% 以及同配方 CosFace 的 93.15% 与 95.82%，在 IJB-B 与 IJB-C 的 10-4 与 10-5 四列受控比较中均高于 ArcFace、CosFace、EntMax 与 SparseMax。在 VoxCeleb2 开发集训练并在 VoxCeleb1-H 数据集评测时，Q-Margin 在 FAR 等于 10-3 处以 87.91% 高于 ArcFace 的 86.62% 与 CosFace 的 86.68%，在 FAR 等于 10-4 处以 74.60% 高于 EntMax 的 74.37% 与 ArcFace 的 72.08%，但两处最优分属不同 α 与 s 配置。主导收益来自适度间隔，固定 α 等于 1.25 与 s 等于 32 时把 m 从 0.2 增大到 0.5 会使 IJB-B 从 96.30% 变为 96.05% 且 IJB-C 从 97.76% 变为 97.51%，呈现退化，而全量 2M 类求解吞吐为 1466.45 样本每秒，低于 ArcFace 的 2005.13 样本每秒，前 5% 截断后回升至 1900.26 样本每秒，仅保留约 5% 开销且经命题保证精确等价。

**适用边界与深读导览：** 结论成立前提是 WebFace42M 配合 ResNet-100 与 α 等于 1.25 附近及 m 等于 0.2 的适度概率间隔，人脸最优尺度大于说话人最优尺度且多数大模型配置仅单次运行，未覆盖 ResNet-200 更深骨干、自适应质量间隔或人口统计公平性审计等部署场景。欲深究间隔构造与稀疏后验公式可查阅第 3 节的散度定义与命题 1 证明思路，欲核对尺度与间隔耦合可查阅表 2 与表 5 的网格结果，欲核对稀疏加速的实测条件可查阅第 4.4 节的吞吐统计。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将间隔编码进参考测度q压低目标先验，α趋于1时数学退化为CosFace并保留α大于1稀疏性，以命题1保证前5%截断精确等价。

- 核心优势：在相同ResNet-100与WebFace42M受控复现下四列均超同配方ArcFace、CosFace与EntMax，低FAR提升可核对且三种子最大标准差仅0.07。

- 核心优势：跨人脸与说话人两模态验证并实测训练吞吐从1466.45恢复至1900.26样本每秒，仅保留约5%开销且平均仅1020类非零。

- 主要短板：WebFace42M多数配置因成本仅单次训练缺乏置信区间，且说话人两处最优分属不同配置需按工作点选参，公平性分组审计缺失且O/E结果省略。

- 主要短板：未提供作者自有代码、模型权重与复现脚本，仅引用第三方InsightFace与WeSpeaker工具仓库且未确认作者开放资源。

- 主要短板：工程验证仅限WebFace42M训练吞吐从1466.45恢复至1900.26样本每秒，缺乏推理端到端延迟RTF显存与部署场景验证。

🔗 **开源资源**

- 论文所列链接：<https://github.com/deepinsight/insightface> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/wenet-e2e/wespeaker> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 11. [解耦文本条件与双向桥接如何实现同步发声视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3459-723ed2c64b/)

> 英文题目：*[Taming Text\-to\-Sounding Video Generation via Advanced Modality Condition and Interaction](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3459-723ed2c64b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 4.9/10 | 工程/实践 5.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3459) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1528.pdf)

👥 **作者与机构**

- Kaisi Guan：Renmin University of China；Apple
- Xihua Wang：Renmin University of China
- Zhengfeng Lai：Apple
- Xin Cheng：Renmin University of China
- Peng Zhang：Apple
- Xiaojiang Liu：Apple
- Ruihua Song：Renmin University of China
- Meng Cao：Apple

📌 **核心摘要**

**问题与瓶颈：** 文本到发声视频生成的输入为简短文本提示，输出为时间对齐的视频流与音频流，要求语义均与文本一致且视听事件在时间上同步。现有路线存在结构性失效，独立生成两路无法同步，文本到视频再到音频或反向管线把第一阶段误差直接传给第二阶段并放大，单塔从零联合建模数据需求大且难优化，双塔复用预训练主干虽成主流，但共享描述 TV = TA 把视觉属性噪声带入音频模型、听觉描述干扰视频模型，同时训练用密集描述与推理期简短用户提示存在分布偏移，跨塔信息交换的最优形式也未明确。

**核心思路与方法架构：** 与共享提示加单向控制的最接近双塔基线相比，本文增量是把文本条件解耦与交互桥接分开处理并保留双塔预训练能力。跨引用改写器 CRR 由语义检查器 Fsc 与跨模态改写器 Fcr 组成，先从原始视频与音频描述中提炼仅保留已验证实体、环境、动作与对应声音事件的语义锚点 A，再严格基于 A 生成视频专用 TV 与音频专用 TA，推理期同一管线把简短提示推断为锚点后再扩展为密集解耦描述。BridgeDiT 复用 Wan 2.1 1.3B 视频塔与 Stable Diffusion Audio Open 1.0 音频塔，生成规格为 81 帧、15 fps、480p 视频与 44.1 kHz 音频，时长 5.4 秒，经 VAE 编为潜变量后进入并行扩散变换器流，在早中层均匀插入的 4 个 BridgeDiT 块中经层归一化与线性投影做双向交叉注意力交换后返回各塔，主干基本冻结而桥接参数可训，属离线整段生成而不满足流式因果约束。

**关键实验与核心代价：** 在 AVSync15 上，BridgeDiT 视频质量 FVD 765.74 低于无交互基线 Wan + SDA 的 828.33，音频质量 FAD 5.34 低于管线基线 Wan + MMAudio 的 7.98，音频文本对齐 CLAP 35.95 高于 Wan + MMAudio 的 34.64，时间同步 AV-Align 0.275 高于 Wan + MMAudio 的 0.243，其中 FVD 与 FAD 越低越好而 CLAP 与 AV-Align 越高越好。同表存在两个例外，视频文本对齐 CLIPSIM 上 BridgeDiT 的 28.52 低于 JointDiT 的 29.94，语义同步 VA-IB 上 BridgeDiT 的 34.59 低于 SeeingHearing 的 35.87。在表 5 共 6 项指标的融合消融中，双交叉注意力 DCA 在 FAD 5.34、CLIPSIM 28.52、CLAP 35.95、VA-IB 34.59 与 AV-Align 0.275 五项居首，仅在 FVD 上以 765.74 次于单向 A2V-CrossAttn 的 746.37。人工评测在 150 个样本上由 20 名评分者按 0 到 5 分、0.5 分间隔打分，BridgeDiT 总体 3.34 高于 Wan + MMAudio 的 3.06 且五维均居首，论文未采用 UTMOS 或 DNSMOS 等神经代理指标，部分自动指标高分并未转化为人工偏好。主导代价来自提示扩展与交互，去掉推理期扩展后 FVD 升至 1463.81 且 FAD 升至 20.84，无融合基线在多数指标垫底，原文未披露 RTF 或推理时延等部署代价。

**适用边界与深读导览：** 结论成立前提是 Foley 与音效类短视频、经 CRR 扩展的密集模态专用描述以及 AVSync15、VGGSound-SS 与 Landscape 三个小规模基准，未覆盖语音、音乐、长时与复杂开放声场，也未验证实时部署。项目页 https://bridgedit-t2sv.github.io/ 可对照打铁敲击稀疏脉冲同步与萨克斯加鼓连续重叠声景两类示例试听基线差异，不引为定量证据。深究去噪与流匹配目标、桥接注意力公式与两组消融数值可查阅下方方法概述和架构、实验结果与细节详述对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：BridgeDiT在AVSync15上以FVD765.74、FAD5.34、CLAP35.95与AV-Align0.275四项居首，并在VGGSound-SS与Landscape上FVD、FAD与AV-Align均居首实现跨域泛化。

- 核心优势：表5共6项指标中DCA以FAD5.34、CLIPSIM28.52、CLAP35.95、VA-IB34.59与AV-Align0.275五项居首，仅FVD以765.74次于A2V-CrossAttn的746.37，且去掉提示扩展后FVD恶化至1463.81证实必要性。

- 核心优势：CRR以语义锚点A隔离原始描述与模态专用TV与TA并给出形式化定义，BridgeDiT以4个双向交叉注意力块保持双塔分离交换，扩散与流匹配公式自洽可核对。

- 主要短板：跨域测试抽样均为150个视频的小规模比较，人工评测虽有20名评分者150个样本但未报告置信区间方差与盲测协议，统计稳健性不足。

- 主要短板：训练学习率批量优化器步数调度、硬件型号数量时长与推理引导解码流程均未说明，冻结层数与可训参数量亦未披露，关键复现信息缺失较多。

- 主要短板：属离线整段5.4秒生成而不满足流式因果约束，原文未披露RTF、算法前瞻、帧块延迟与测试硬件规格等任何部署实测。

🔗 **开源资源**

- 代码相关资源：<https://bridgedit-t2sv.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 12. [视听时间对齐的三元任务与交错建模 ChronusOmni 解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4007-a5416c8c9e/)

> 英文题目：*[ChronusOmni: Improving Time Awareness of Omni\-Modal Large Language Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4007-a5416c8c9e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 7.0/10 | 影响力 8.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4007) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4065.pdf)

👥 **作者与机构**

- Yijing Chen：Renmin University of China, Beijing, China
- Yihan Wu：Renmin University of China, Beijing, China
- Kaisi Guan：Renmin University of China, Beijing, China
- Wenhui Tan：Renmin University of China, Beijing, China
- Yuchen Ren：Renmin University of China, Beijing, China
- Yuyue Wang：Renmin University of China, Beijing, China
- Ruihua Song：Renmin University of China, Beijing, China
- Liyun Ru：Baichuan Inc\., Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 全模态大语言模型需在长视频中联合理解视觉、音频与绝对时间，输入为持续数十至数百秒的视频流与其同步音轨，输出为事件边界或跨模态描述。既有工作多聚焦视觉显式定位，或仅用可学习时间嵌入与帧水印编码时间，前者丢弃对话、环境声与音乐等互补线索，后者需海量时间数据从零学习细粒度敏感性或依赖类似光学字符识别的操作恢复时间。有监督微调更把连续时间当作离散类别，忽略时间点之间的距离结构，并因训练期恒见标准前缀而偏向模式记忆，难以在音画交错的真实场景中建立稳健的边界映射。

**核心思路与方法架构：** 与最接近的音视频大模型基线相比，ChronusOmni 保留 Ola 与 Qwen-2.5-7B 骨干以及双音频编码器，增量在于把时间写成可读文本并与双模态逐单元交错，再以两阶段渐进优化强化时序。以 1 条 126 s 视频为例，模型按固定间隔均匀采样 64 帧，对每帧取 second{0.0} 至 second{126.0} 形式的时间戳文本词元，视觉分支经 OryxViT 编码，音频分支经 Whisper-Large-V3 与 BEATs 编码后在通道维拼接并降采样至 1/10，再经两层多层感知机适配器映射为统一词元。序列按时间词元、视觉词元与音频段词元在每个时间单元交错，拼接文本提示后送入大语言模型解码器，仅微调解码器而冻结全部编码器与适配器，推理使用完整视频且原文未声称流式或严格因果。该设计使绝对时间、画面与声音在同一时间轴上显式对齐，直接针对跨模态同步丢失与离散化偏差。

**关键实验与核心代价：** 在 ChronusAV 测试集的 2000 条视频与 12000 组问答上，ChronusOmni 在 6 个子任务全部领先，视频到时间召回 R@0.7 为 45.95，高于微调后次优基线的 38.05，音频到时间召回 R@0.7 为 79.85，高于次优的 56.55，时间到音频描述的 METEOR 为 4.50，高于次优的 3.90，论文报告相对次优平均增益为 17.3%。在 LongVALE 零样本评测中，全模态时间定位平均交并比 mIoU 为 34.5，高于次优零样本模型的 26.9，论文报告平均增益为 28.8%，但在有监督上限对比中其 BLEU-4 为 5.5，略低于 LongVALE-LLM 的 5.6。消融显示去掉交错词元后视频到时间与音频到时间召回分别大幅回落，缺少分组相对策略优化阶段同样导致全任务严重退化，代价是原文未披露训练耗时、显存占用与推理时延，描述质量仅用自动指标评价而无人工主观听测对照。

**适用边界与深读导览：** 结论成立前提是 60 s 至 600 s 的英文开放域长视频且带有完整音轨与精确三元组标注，平均时长 226 s，测试相关片段集中在 3 s 至 6 s，对小时级视频、实时交互与缺失音频场景未验证。由于训练混入含 Charades-STA 画面的对话数据，该基准仅报告单轮分组相对策略优化微调结果而非零样本。欲深究交错表示公式、奖励设计与消融细节，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：ChronusAV六子任务全面领先，A2T R@0.7达79.85大幅超越次优56.55，V2T亦明显领先。

- 核心优势：LongVALE零样本mIoU34.5超越次优26.9且密集描述全面领先，验证跨数据集泛化能力。

- 核心优势：直接消融显示去掉交错词元与GRPO后定位与描述严重退化，证明组件因果必要性。

- 主要短板：描述质量仅用BLEU/ROUGE/METEOR自动指标评价，无人工主观听测对照支撑感知主张。

- 主要短板：未提供代码、权重与数据集获取链接及许可证，无可验证官方URL致核心产物不可达。

- 主要短板：未披露学习率、优化器、批量、硬件时长与解码配置，训练代价与复现步骤缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 13. [FlowerDance 以区间平均速度与双向状态空间实现高效精致的音乐到舞蹈生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4239-5cfaf97d13/)

> 英文题目：*[FlowerDance: MeanFlow for Efficient and Refined 3D Dance Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4239-5cfaf97d13/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.9/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4239) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5049.pdf)

👥 **作者与机构**

- Kaixing Yang：Renmin University of China, Beijing, China
- Xulong Tang：Malou Tech Inc, Plano, Texas, USA
- Ziqiao Peng：Renmin University of China, Beijing, China
- Xiangyue Zhang：Wuhan University, Wuhan, China
- Chubin Chen：Tsinghua University, Beijing, China
- xukun zhou：Renmin University of China, Beijing, China
- Puwei Wang：Renmin University of China, Beijing, China
- Hongyan Liu：Tsinghua University, Beijing, China
- Jun He：Renmin University of China, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 音乐到舞蹈生成以音乐特征序列与舞种标签为输入，输出 SMPL 人体运动序列，其中音乐为每帧 35 维 Librosa 特征，舞蹈为每帧 147 维姿态参数，包含 3 维根位移与 144 维旋转表示。现有路线存在效率与质量冲突，GAN 易坍缩为单调重复动作，自回归模型受严格串行解码拖累延迟，扩散模型因弯曲去噪轨迹需数十步迭代才能恢复细节。论文指出端到端效率由采样步数与单步成本共同决定，仅压缩步数而单步昂贵或仅轻量化主干而仍需多步迭代都无法获得实际墙钟加速，同时大间隔更新易沿运动链累积误差，引发抖动、根漂移与脚滑。

**核心思路与方法架构：** 与最接近的扩散加 Transformer 基线相比，FlowerDance 保留音乐条件长序列生成目标，将瞬时速度预测改为区间平均速度预测，并以运动层物理约束与轻量双向序列主干替换重型注意力单步结构。沿单条样本追踪，FineDance 按 30 FPS 的 1 秒片段对应 30 帧音乐张量即 30 × 35 维与舞种独热向量，连同起止时间正弦嵌入与当前流状态进入速度估计器，经多层双向 Mamba 建模时序、FiLM 注入时间信息与无参数通道加法融合条件信息后输出区间平均速度，再以欧拉离散在 20 步内从噪声积分至 30 × 147 维舞蹈序列，全序列以非自回归一次前向完成。该设计以平均流对齐训练与推理的大间隔更新以直击轨迹失配根因，以正向运动学重建、速度与关节位置损失将预测拉回人体运动流形，同时以双向线性复杂度替代二次注意力以降低单步延迟与显存。

**关键实验与核心代价：** 在 FineDance 按 30 FPS 测试音乐上生成 1024 帧即 34.13 s 序列时，FlowerDance 的动力学分布距离 FIDk 为 29.73，低于同表 MEGA 与 Lodge 的 50.00，动力学多样性 DIVk 为 8.42，高于 EDGE 的 8.13，几何多样性 DIVg 为 7.18，高于 EDGE 的 6.45，节拍对齐分数 BAS 为 0.232，高于 Lodge 与 MEGA 的 0.226，而几何距离 FIDg 为 19.59，高于 MEGA 的 13.02，脚滑率 FSR 为 0.147，高于 Lodge 的 0.028。在 AIST++ 按 60 FPS 测试音乐上生成 1200 帧即 20.00 s 序列时，FlowerDance 的 FIDk 为 20.50，低于 Bailando 的 28.16，DIVg 为 6.52，高于 Bailando 的 6.34，而 FIDg 为 15.75，高于 Bailando 的 9.62，DIVk 为 6.95，低于 Bailando 的 7.83，BAS 为 0.227，低于 Lodge 的 0.242。在单张 NVIDIA RTX 3090 GPU 上，FlowerDance 参数量为 63M，略高于 EDGE 的 50M，1024 帧下推理速度为 2008 FPS，高于 FineNet 的 656 FPS，10240 帧下为 4145 FPS，高于 FineNet 的 1137 FPS。由 40 位有舞蹈背景的参与者对 40 段野外音乐生成的序列按 5 分制打分，FlowerDance 在舞蹈质量、同步性与创造性上为 4.18、4.41 与 4.33，均高于 MEGA 的 4.12、4.23 与 4.27，该评测为人工主观打分，原文未提供 UTMOS、DNSMOS 或 NISQA 等神经代理指标。消融显示去掉物理一致性约束后训练不收敛且指标为 NaN，平均流以 10 步可接近 20 步质量，而整流流与扩散需 50 步才接近该水平，5 步偶发可见抖动而单步崩溃，构成少步收益与稳定性的核心代价。

**适用边界与深读导览：** 上述结论成立前提为 FineDance 按 30 FPS 评测 1024 帧长序列与 AIST++ 按 60 FPS 评测 1200 帧长序列，在单张 NVIDIA RTX 3090 GPU 与 Intel Xeon Gold 5218 CPU 上以欧拉离散 20 步采样，未覆盖 3 分钟至 4 分钟野外长舞所需的超训练时长外推、单步生成与文本条件控制等场景。项目页声称提供代码与补充视频，可对照软掩膜与硬掩膜在拼接边界处的平滑差异及抖动现象理解编辑效果，深究区间平均速度恒等式推导、物理约束权重配比与主干和融合消融可查阅下方方法与实验章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以区间平均速度对齐大间隔更新并给出恒等式推导，辅以FK重建位置速度三项约束拉回人体流形。

- 核心优势：在FineDance与AIST++双公开集对比GAN自回归扩散及MEGA和Lodge强基线，FIDk与多样性节拍多项领先。

- 核心优势：以直接消融验证BiMamba融合PCC与平均流必要性并保留NaN失败行，单卡测得1024帧2008FPS三倍加速。

- 主要短板：训练超参损失权重数值主干层数与训练成本均未说明，限制复现与代价判断。

- 主要短板：用户研究仅40段野外音乐与40位评委且无置信区间，步数消融因抖动省略BAS且FIDg与FSR仍次优。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 14. [被动环境声如何辅助野外视频的相对相机位姿估计](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4578-9962450bc4/)

> 英文题目：*[Audio\-Visual Camera Pose Estimation with Passive Scene Sounds and In\-the\-Wild Video](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4578-9962450bc4/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4578) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6534.pdf)

👥 **作者与机构**

- Ikechukwu D Adebi：机构信息未能从会议 PDF 纯文本可靠映射
- Sagnik Majumder：机构信息未能从会议 PDF 纯文本可靠映射
- Kristen Grauman：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 本文研究野外视频中两帧间 6 自由度相对相机位姿估计，输入为源帧与目标帧共 2 张 RGB 图像及各自中心对齐的 1000 ms 多通道音频片段，输出为 3×4 位姿变化矩阵中的旋转与平移。演唱会等暗光、运动模糊、遮挡与弱纹理场景下，纯视觉对应匹配易失效，而麦克风随相机刚性运动时声源方位与双耳差异会随位姿可预测地变化。既有视觉路线如 SuperGlue、LoFTR、DUSt3R 与 Reloc3r 仅用图像，既有音频路线局限于主动发射声波的仿真回声定位或声源定位与建图，未利用真实视频中已存在的被动环境声。难点在于野外被动声源位置未知、多声源混叠且随时间突变，如何提取与位姿几何一致而非语义相关的空间线索并在视觉失效时仍互补。

**核心思路与方法架构：** 与最接近的视觉基线 Reloc3r 相比，实质增量是新增空间音频编码器并做视觉特征后期的拼接融合，保留原双分支编解码与跨注意力对应机制与双向位姿预测头。沿单条样本看，取 Ego-Exo4D 中 Aria 眼镜采集的 7 通道音频片段，经短时傅里叶变换得到 C×F×W 频谱张量，一路经 MUSIC++ 解析计算 360 维方向到达 (direction-of-arrival, DOA) 能量分布以显式指示声源方向，另一路经单声道到双耳声合成任务预训练的编码器抽取隐式双耳空间嵌入。两路拼接为空间音频特征后再与对应分支视觉特征拼接送入原位姿头，同时预测源到目标与目标到源两个方向位姿，损失为两方向旋转与平移误差之和。HM3D-SS 变体将通道数降为 2 以适配仿真双麦克风，论文未说明其音频窗口与帧对齐是否与 Ego-Exo4D 相同，亦未说明采样率、频点数与主干冻结范围。该设计直击根因，DOA 谱提供与旋转敏感的方向约束，双耳嵌入保留重叠声与混响的整体布局，后期融合使强视觉仍主导而弱视觉时音频可补充。

**关键实验与核心代价：** 在 Ego-Exo4D 划分上，总 AUC@5 / AUC@10 / AUC@20 从视觉基线 Reloc3r 的 0.57 / 2.33 / 7.33 提高到本文方法的 0.81 / 2.99 / 8.82，旋转 AUC@5 从 37.35 提高到 38.54，平移 AUC@5 从 0.73 提高到 1.03，原文报告总相对增益为 42.1% / 28.3% / 20.3% 且 p ≤ 0.05。表 1 标题写 validation split 而正文写 test split，存在字面表述出入，此处按表题计。在视觉扰动测试中，总 AUC@5 / AUC@10 / AUC@20 从 0.21 / 1.00 / 3.66 提高到 0.35 / 1.44 / 4.80，旋转与平移均高于拼接与跨注意力融合的音频视觉变体。在 HM3D-SS 测试划分上，旋转平均绝对误差从 Reloc3r 的 0.09° 降低到 0.06°，低于 SLfM 的 0.77°，视觉扰动下从 3.83° 降低到 2.46°。关键消融显示，去掉 DOA 谱或双耳嵌入均使总精度回落，而单声道嵌入变体更差，证明双耳化推断的必要性，高斯噪声音频下总 AUC@5 / AUC@10 / AUC@20 为 0.78 / 2.88 / 8.62，仍高于纯视觉基线。负对照进一步表明几何一致性是关键，同步音频为 0.81，1 至 5 秒偏移为 0.68，同场景打乱为 0.66，跨场景替换降至 0.50 且低于纯视觉的 0.57。代价是平移与总 AUC 绝对值仍低于 10，平移估计在视觉退化或声学复杂时依然困难，且单主导声源在帧间骤起骤停时易失效。

**适用边界与深读导览：** 结论成立前提是双耳或多麦克风与相机刚性共置且帧间环境声基本稳定，不覆盖近静音、漫射声场、后期配音破坏几何一致性以及跨数据集与跨设备泛化等场景，论文亦明确将平移难题、音频门控与跨设备泛化列为未来工作。论文未提及听感演示页或音频试听地址，不涉及主观听测，均以位姿精度为据。欲深究双耳合成训练与融合公式可查第 4 节与图 2，定量对比与场景细分可查表 1 至表 4 与图 3 及第 7 节补充分析，但第 7 节补充未包含在本次输入中。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Ego-Exo4D上总AUC@5从0.57提升至0.81且p≤0.05，去掉DOA或双耳嵌入均回落，验证两路特征互补。

- 核心优势：负对照同步音频0.81至跨场景替换0.50递减且低于纯视觉，证明利用几何一致性而非语义相关。

- 核心优势：首次在真实野外视频上利用被动环境声辅助相对位姿估计，区别于主动发射声波的仿真回声路线。

- 主要短板：表1标题写validation split而正文写test split，存在划分口径字面出入影响可核对性。

- 主要短板：平移与总AUC绝对值仍低于10且跨数据集跨设备泛化尚未探索，单主导声源骤变时易失效。

- 主要短板：未说明采样率窗长与频点数时间窗取值及主干冻结范围，HM3D-SS音频窗口对齐亦未说明。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 15. [多粒度 RWKV 如何在长序列中同时看清全局真值与局部伪造边界](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4624-a2262c2d37/)

> 英文题目：*[MG\-RWKV: Multi\-Grained Context\-Aware RWKV for Temporal Forgery Localization](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4624-a2262c2d37/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.5/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4624) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6740.pdf)

👥 **作者与机构**

- Jingchen Ni：机构信息未能从会议 PDF 纯文本可靠映射
- Cangjin Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Zytang Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Quan Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Keyu Lv：机构信息未能从会议 PDF 纯文本可靠映射
- Shannan Yan：机构信息未能从会议 PDF 纯文本可靠映射
- Linyue Pan：机构信息未能从会议 PDF 纯文本可靠映射
- Ke Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chun Yuan：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 时间伪造定位（Temporal Forgery Localization，TFL）以未剪辑序列特征为输入，对每时刻输出类别分与边界偏移并经后处理得到伪造片段起止与分数，需在数百至上千帧内捕捉语义替换与情感不一致等细微痕迹。卷积路线受限于局部感受野，难以跨越长时距建立真实上下文不一致性。Transformer 自注意力以二次复杂度建模全局，对 Lav-DF 约 1500 步序列单层即产生约 2.25 乘 10 的 6 次方量级两两计算，显存与算力瓶颈突出，局部窗口注意力又损失全局能力。线性模型需同时完成全局真实上下文平滑压缩与局部突变边界敏锐感知，常规固定或数据非依赖状态转移难以兼顾两者平衡。

**核心思路与方法架构：** MG-RWKV 保留 RWKV-7 数据依赖衰减与状态演化做线性递推，将二次自注意力替换为双向扫描加多粒度路由与跨粒度一致约束。输入先经预训练 TSN 视觉特征与 BYOL-A 音频特征融合投影为 T 乘 D 序列，经多层 MG-RWKV 块得到多尺度特征，再经自顶向下特征金字塔网络（Feature Pyramid Network，FPN）融合后由分类与回归头输出稠密分数与偏移，最后经柔性非极大值抑制（Soft Non-Maximum Suppression，Soft-NMS）保留前 100 个提议。双向 RWKV（Bidirectional RWKV，BiDir）以独立前向与后向参数分别扫描过去与未来上下文，保持 O（T）线性复杂度并获得类 Transformer 稠密长程有效感受野，为边界定位同时提供双侧证据。多粒度混合专家（Multi-Granularity Mixture of Experts，MG-MoE）把不同空洞率的双向 RWKV 分支定义为具明确感受野的专家，空洞率取 1、2、4 且核宽为 3，先经门控多尺度空洞卷积增强，再按通道均值与最大值经一维卷积加温度 Softmax 做逐时刻独立路由并取 Top-2 稀疏加权融合。跨粒度一致性（Cross-Granularity Consistency，CGC）仅在真实区域对相邻金字塔层级做余弦一致约束，并以扩张半径为 8 的真实掩膜与边界半径为 6 的 0.5 弱化权重及 5 轮预热调度避免早期坍缩，从而消除多尺度在真实区的矛盾预测而不损伤伪造区判别力。

**关键实验与核心代价：** 原表表头与单元格均未印百分号，以下平均精度（Average Precision，AP）、平均召回（Average Recall，AR）与平均 AP（mAP）均按 0 到 100 刻度逐字引用，不另加百分号。Lav-DF 视觉加音频条件下 MG-RWKV 的 AP@0.5 为 98.92 对 UMMAFormer 的 98.83，AP@0.95 为 38.47 对 37.61 高于对照，而 AP@0.75 为 94.81 对 95.54 低于对照，AR@100 为 93.41 对 92.48。TVIL 视觉条件下 MG-RWKV 的 AP@0.5 为 91.22 对 88.68，AP@0.75 为 87.44 对 84.70，AP@0.95 为 71.31 对 62.43，AR@100 为 92.24 对 91.16，全面高于同表可核对对照。Psynd 音频条件下 MG-RWKV 的 AP@0.5 为 100.00 与对照持平，AP@0.95 为 90.09 对 79.87，AR@100 为 98.61 对 97.60，显示跨视觉与音频伪造类型的泛化能力。消融全配置 mAP 在 Lav-DF 为 87.29，TVIL 为 85.91，Psynd 为 98.23，该组 mAP 属消融口径而非主表汇总。代价上全模型在 Lav-DF 为 73.4 ms 与 274 MB，同设置下 RWKV-7 以 82.43 对 Mamba 的 80.15 占优，CGC 仅作用于训练而推理零开销。

**适用边界与深读导览：** 结论成立依赖于 TSN 与 BYOL-A 预训练特征、锚框自由稠密预测与 Soft-NMS 后处理链路，未覆盖无预训练端到端原始波形或跨域压缩与强噪声下的失效评估，也未提供方差与显著性检验。深读可查下方方法概述对应公式与路由权重可视化，以及实验结果中主表与推理开销表的同条件对比与消融细节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MG-RWKV在TVIL视觉AP@0.95以71.31高于对照62.43及Psynd音频90.09高于79.87，严格边界提升显著且三组AR@100均保持不降。

- 核心优势：逐模块消融显示双向与多粒度专家提升mAP而CGC训练约束带来再增且推理时间显存几乎不变，代价收益可核对。

- 主要短板：Lav-DF视觉加音频AP@0.75为94.81低于对照95.54而正文仍作全面最优表述，存在表文口径自相矛盾。

- 主要短板：依赖TSN与BYOL-A冻结特征且未提供方差显著性检验、压缩噪声鲁棒性与跨数据集泛化验证，结论外推需谨慎。

- 主要短板：论文中未提及代码权重与数据集链接且无可验证官方资源URL，核心产物均未公开。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 16. [基于评分细则的多模态奖励模型：自动合成偏好与两阶段精炼](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4833-29e5ac089d/)

> 英文题目：*[Omni\-RRM: Advancing Omni Reward Modeling via Automatic Rubric\-Grounded Preference Synthesis](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4833-29e5ac089d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.6/10 | 影响力 8.3/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4833) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7646.pdf)

👥 **作者与机构**

- Zicheng Kong：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Dehua Ma：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Zhenbo Xu：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China；ShiFang Technology Inc\., Hangzhou, P\.R\. China
- Anwen Yang：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Yiwei Ru：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Haoran Wang：Tsinghua University, Beijing, P\.R\. China
- Zixuan Zhou：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Fuqing Bie：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Liuyu Xiang：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Huijia Wu：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China
- Jian Zhao：Institute of Artificial Intelligence &#40;TeleAI&#41;, China Telecom, P\.R\. China
- Zhaofeng He：Beijing University of Posts and Telecommunications, Beijing, P\.R\. China

📌 **核心摘要**

**问题与瓶颈：** 奖励模型需对多模态上下文 x 与一对候选回答 yA 与 yB 输出偏好胜者与可审计依据。现有路线多以视觉为中心，把细粒度偏好压缩为单一标量分数，自由文本批评又缺乏固定量表约束，难以跨模态审计与调试。高质量偏好监督依赖人工标注，在音频等低资源模态扩展缓慢。低间隔困难样本对奖励边界模糊尤为敏感，粗糙监督易使对齐脆弱，出现视觉 grounding 不稳、视频时间幻觉与音频误读。

**核心思路与方法架构：** 与最接近的自由形式推理奖励模型相比，增量在于用同一五维量表约束输出结构，再用自动化教师一致合成与量表感知强化学习收紧低间隔判别，保留 Qwen2.5-Omni-3B 与 7B 作为策略骨干。以一条来自 RLAIF-V 的图像问答样本为例，强生成器与弱生成器分别给出较优与较差回答，GPT-4o-mini 与 Gemini-2.0-Flash 两位冻结教师各自给出分数、分类 verdict 与五维依据，仅当 verdict 一致且与分数排序相符时保留样本。策略模型先经有监督微调内化结构化模式，再用组相对策略优化打磨判别，输出记录为整体分数、偏好标签、五维比较依据与冗余 verdict 副本，推理时直接用于 Best-of-N 两两比较选择。

**关键实验与核心代价：** 在五个偏好基准的同一可比表中，Omni-RRM-7B 在 ShareGPT-Video 上 80.2% 高于 Gemini-2.5-Pro 的 78.8% 与 UnifiedReward-think-7B 的 77.8%，在 Audio-HH-RLHF 上 66.8% 高于 Gemini-2.5-Pro 的 66.5%，在 TA2T 上 65.0% 高于 Gemini-2.5-Pro 的 64.9%，在 MM-RewardBench 上 72.9% 高于 R1-Reward-7B 的 72.3%，五基准 Overall 70.4% 略低于 Gemini-2.5-Pro 的 70.6%，但相对 Qwen2.5-Omni-7B 骨干的 60.2% 实现 +17.0% 相对增益。两阶段训练使 Overall 从有监督微调的 62.6% 变为 70.4%，困难子集平均增益 +12.0 个百分点高于容易子集的 +6.6 个百分点。N 为 10 时 Best-of-N 相对多数投票在 MMMU 从 54.5% 变为 56.4%，在 Video-MME 从 52.4% 变为 54.1%，在 AVQA 音频设置从 77.7% 变为 80.3%。代价是去掉五维依据与去掉量表奖励项均使四基准均值回落，且结构化依据带来额外奖励模型解码时延。

**适用边界与深读导览：** 结论成立于受控偏好准确率协议之下，Audio-HH-RLHF 为合成音频代理，TA2T 主评测包含平局情形，VL-Reward 上 67.1% 仍低于专有模型的 79.6%，未涉及真实噪声部署与人工听感 MOS 对照。项目页 https://tmfk418.github.io/Omni-RRM 集中提供数据集、代码与检查点，可对照试听与复现现象。欲深究量表实例化、合成过滤规则与分组优化目标，可查阅下方方法概述与实验结果对应小节及补充材料 A 与 B 章节说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在ShareGPT-Video达80.2%及Audio-HH66.8%与TA2T65.0%和MM-RewardBench72.9%均超同列次优，相对骨干提升17.0%。

- 核心优势：同一五维量表贯穿SFT目标与GRPO奖励计算并做模态感知实例化，双教师一致过滤保证合成保真度。

- 主要短板：未报告置信区间与显著性检验，音频领先仅0.3个百分点且Audio-HH-RLHF为合成音频代理需谨慎解读。

- 主要短板：未披露GRPO组大小与奖励权重取值及训练硬件时长与解码设置等关键复现配置。

- 主要短板：结构化依据引入额外奖励模型解码时延但正文无可核对时延数值，且未涉及真实噪声部署验证。

🔗 **开源资源**

- 论文所列链接：<https://tmfk418.github.io/Omni-RRM> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 17. [以单尾帧检索锚定抑制长时漂移的流式随语音手势生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3204-d976c9ef01/)

> 英文题目：*[StreamTalk: Streaming Co\-Speech Gesture Generation with Key\-Pose Anchoring](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3204-d976c9ef01/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 7.0/10 | 影响力 3.9/10 | 开源 3.0/10 | 可复现 5.8/10 | 工程/实践 8.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3204) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/359.pdf)

👥 **作者与机构**

- Jianfang Li：Alibaba Group
- Xiangyue Zhang：Alibaba Group；The University of Tokyo
- Jiaxu Zhang：Nanyang Technological University
- Kaixing Yang：Renmin University of China
- Steven Hoi：Alibaba Group

📌 **核心摘要**

**问题与瓶颈：** 实时随语音手势生成要求随语音流逐段输出 3D 人体动作，输入为语音声学嵌入与面部特征，输出为 SMPL-X 约定的关节转动与根平移序列。现有流式方法多为开环结构，每段仅以前一段尾帧为条件直接外推，缺乏对轨迹合理性的校验与回拉机制，单段小误差被锁定并向后传播，在分钟级长序列上累积为分布漂移，表现为偏离自然姿态分布、节奏失配与空间失稳。增大重叠或延长上下文只能平滑局部边界，无法给出每段应到达的合理终点，这是漂移的根因。

**核心思路与方法架构：** 与最接近的开环扩散或离散词元基线相比，StreamTalk 的增量是把逐段生成改写为带终点锚定的序列 inpainting，并以检索反馈校正方向，保留流匹配主干与分段流式约束。一个 60 帧对应 2 秒的片段对应运动张量为 60 × 333 维，语音经 WavLM 编码为 1024 维帧嵌入并拼接面部回归特征形成条件。部件感知扩散 Transformer（Part-aware DiT）将序列拆为手部、身体与位移三路残差分支，每路以说话人标识与扩散时间的风格向量做调制并以交叉注意力接入姿态或位移提示，再经融合块协调。推理时流式姿态引导生成（Streaming Pose-Guided Generation，SPG）执行生成 - 检索 - 精修循环，先以前段尾帧为头条件积分 N = 10 步得到粗片段，经正向运动学投影到关节空间检索说话人专属库中最邻近尾部关键姿态作为目的地锚点，仅替换姿态并保留原位移与全局旋转，再从缓存中间态重积分后半程完成校正，尾帧送入下一窗。训练时随机锚点掩码（Stochastic Anchor Masking，SAM）对姿态与位移帧独立随机掩码，迫使模型学会从稀疏边界补全完整动作，与推理时的稀疏锚点对齐。WavLM 是否冻结论文中未提及。

**关键实验与核心代价：** 在 BEAT2 数据集 1-Speaker 设置下，以 Fréchet 手势距离（Fréchet Gesture Distance，FGD，越低越好 ↓）衡量，StreamTalk 为 0.383，低于最强可比基线 GestureLSM 的 0.409 与 SemTalk 的 0.428。节拍一致性（Beat Consistency，BC，越接近真值越好 →）真值为 0.703，StreamTalk 为 0.704，为同表最接近真值者。多样性（Diversity，DIV，越接近真值越好 →）真值为 11.97，同表最接近真值者为 RAG-GESTURE 的 11.97（与真值相等），Di SHEG 的 11.91 次之，StreamTalk 为 13.18 偏离较远，故多样性最优不可归于本文方法。在 All-Speakers 设置下，StreamTalk 的 FGD 为 0.293，低于 RAG-GESTURE 的 0.487，DIV 为 7.27，接近真值 7.29，而 BC 真值为 0.477 时 RAG-GESTURE 的 0.514 比 StreamTalk 的 0.616 更接近真值，故 BC 优势仅限于 1-Speaker。速度与加速度直方图距离（VEL / ACC，越低越好 ↓）StreamTalk 为 2.15e2 与 2.33e2，为对比中最小。自相交帧数从无 SPG 时 387 帧降至有 SPG 时 39 帧。消融显示 1-Speaker 基线 FGD 为 0.478，单加 SAM 升至 0.503，单加 SPG 降至 0.455，双加降至 0.383。尾部单锚点 FGD 为 0.383，优于尾部 4 锚点的 0.443 与 8 锚点的 0.575，随机锚点恶化至 0.673。27 名受试者对 15 段约 60 秒视频的排序中 StreamTalk 在真实感与节奏一致性上以 Wilcoxon 符号秩检验 p < 10−3 显著占优。代价方面，V100 GPU 上单 60 帧块初次生成耗时 0.460 秒，正向运动学耗时 0.006 秒，检索耗时 0.033 秒，精修耗时 0.230 秒，对应 76 FPS，数据库扩大至 20 倍共 3.14M 帧与 332 MB 时仍为 36 FPS。

**适用边界与深读导览：** 结论成立依赖 BEAT2 数据集的 SMPL-X 动作与说话人标识输入，推理需目标说话人专属姿态库，未见说话人回退至全局库但论文未给出零样本定量结果，单尾锚与 60 帧 2 秒分块及 8 帧重叠为固定评估条件，跨语言与跨场景泛化论文中未提及。效率结论基于 V100 GPU 与精确最近邻检索，索引检索替代方案未实测。深究三路分支调制与流匹配加正向运动学及提示一致性损失的权重配合可查阅方法概述和架构，消融与长时稳定性细节可查阅实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在BEAT2的1-Speaker与All-Speakers两档中FGD均为同表最低并附SAM与SPG互补的直接消融支撑。

- 核心优势：在V100上给出初次生成与检索精修的逐阶段耗时分解与76FPS实测及20倍库下36FPS的扩展验证。

- 核心优势：提出生成-检索-精修闭环与姿态位移独立随机掩码对齐及手部分支解耦三路DiT的完整可验证机制。

- 主要短板：评估仅限BEAT2单一基准且未报告未见说话人零样本定量结果，跨语言跨场景泛化论文中未提及。

- 主要短板：检索阈值与DiT具体维度及WavLM是否冻结等关键配置未披露，影响独立复现的完整性。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 18. [谁说了什么：DiaDem 让视听描述讲准对话](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3456-46f790d7d9/)

> 英文题目：*[DiaDem: Advancing Dialogue Descriptions in Audiovisual Video Captioning for Multimodal Large Language Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3456-46f790d7d9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3456) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1522.pdf)

👥 **作者与机构**

- Xinlong Chen：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences；Kling Team, Kuaishou Technology
- Weihong Lin：Kling Team, Kuaishou Technology
- Jingyun Hua：Kling Team, Kuaishou Technology
- Linli Yao：Peking University
- Yue Ding：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences
- Bozhou Li：Peking University
- Bohan Zeng：Peking University
- Yang Shi：Peking University
- Qiang Liu：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences
- Yuanxing Zhang：Kling Team, Kuaishou Technology
- Pengfei Wan：Kling Team, Kuaishou Technology
- Liang Wang：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences

📌 **核心摘要**

**问题与瓶颈：** 视听联合视频字幕的输入为同步的视频画面与音频波形，输出为一段自然语言字幕，既要描述场景与事件，又要写清谁说了什么。现有模型多追求描述完整度，忽视对话准确度，在多人对话、可视人数众多、语音重叠、面部较小或画外音与画面人物错位时，常出现说话人张冠李戴与话语转写错误。图 1 示例显示已有模型把三人对话的归属混淆，而 DiaDemBench 上人类 REF 达到 97.9，Gemini-2.5-Pro 仅为 63.6，说明根本困难在于跨模态说话人与话语的精确对齐，而非单纯漏描述。

**核心思路与方法架构：** 与基座 AVoCaDO 相比，DiaDem 的增量是保留整体视听描述能力，针对性补强对话描述的合成数据与强化学习。处理一条不超过 20 s 的短片时，AVoCaDO 先生成包含场景与声音的基座字幕，Gemini-2.5-Pro 生成原始对话，Gemini-3-Pro 修正说话人描述后再将其融合为对话感知的完整字幕，由此得到 70K 条对话字幕与 15K 条非对话字幕用于监督微调。随后以 3K 条人工标注为奖励依据，采用难度划分的两阶段 GRPO，用 REF 与 ASR 之和加清单奖励与长度正则奖励优化策略，使转写与归属同时向人类标注靠拢。

**关键实验与核心代价：** 在 DiaDemBench 总体评测上，DiaDem 的 REF 为 65.9、ASR 为 79.3，高于 Gemini-2.5-Pro 的 63.6、74.8，也高于 Gemini-3-Pro 的 63.1、71.0，论文报告分别高出 2.3% 和 4.5%。在通用字幕基准 UGC-VideoCap 上，DiaDem 平均分为 75.6，高于 Gemini-3-Pro 的 73.2，论文报告高出 2.4%，在 video-SALMONN-2 测试集上总误差为 36.5，低于基座 AVoCaDO 的 37.3。消融显示 SFT 将总体从 38.7、51.7 提升到 59.3、74.0，第一阶段 GRPO 到 64.7、77.6，第二阶段到 65.9、79.3，而去掉对话奖励回落到 60.1、74.3。代价是 SFT 阶段曾使 SALMONN-2 总误差恶化到 42.0，论文称与基座无 GRPO 的 SFT 版本 41.4 相当，经两阶段 GRPO 才恢复，论文未报告 RTF 与显存等部署成本，未采用 MOS 主观听测，仅以 200 例 5 级人工打分验证排名一致性。

**适用边界与深读导览：** 结论成立于不超过 20 s、以对话为中心的短片字幕任务，不覆盖长视频、实时交互与三说话人以上及重叠语音等极难场景，后者仍略落后于 Gemini。项目页 https://diadem-captioner.github.io/ 提供示例可对照基线差异，不构成听感证明。欲深究自适应合并的动态规划、GRPO 目标与消融细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：7B模型在DiaDemBench上REF65.9、ASR79.3超越Gemini系列最强值并在通用基准保持领先。

- 核心优势：提供SFT、两阶段GRPO、分阶段过滤与去对话奖励的完整直接消融及增强奖励对照。

- 核心优势：给出归一化编辑相似度、自适应合并动态规划与GRPO裁剪目标的完整形式化定义。

- 主要短板：训练奖励与评测解析均依赖Gemini同系模型，困难划分仍落后且人工验证缺置信区间。

- 主要短板：合并窗口W、相似阈值γ与难度划分阈值及学习率批量硬件等关键配置未在正文披露。

🔗 **开源资源**

- 论文所列链接：<https://diadem-captioner.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 19. [利用空间与模态非对称加速音频驱动肖像动画](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3830-ad22e64b01/)

> 英文题目：*[SyncCache: Exploiting Asymmetric Dynamics for Fast Audio\-Driven Portrait Animation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3830-ad22e64b01/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 8.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3830) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3303.pdf)

👥 **作者与机构**

- Juncheng Ma：Shenzhen Graduate School, Peking University, China
- Yuxuan Du：Shenzhen Graduate School, Peking University, China
- Sun Yanan：Shanghai AI Laboratory, China
- Zhening Xing：Shanghai AI Laboratory, China
- Changlin Li：Tencent Hunyuan, China
- Zhenyu Tang：Shenzhen Graduate School, Peking University, China
- Bo Li：vivo, China
- Peng\-Tao Jiang：vivo, China
- Li Yuan：Shenzhen Graduate School, Peking University, China
- Daquan Zhou：Shenzhen Graduate School, Peking University, China
- Yonghong Tian：Shenzhen Graduate School, Peking University, China

📌 **核心摘要**

**问题与瓶颈：** 音频驱动肖像动画以单张身份参考图与一段语音为输入，输出与音频对齐的说话人视频，主流扩散 Transformer（Diffusion Transformer，DiT）基座插入轻量音频块注入高频控制，但数十步去噪在 8 × A800 GPU 上仍需数分钟，15 秒视频在 HunyuanVideo-Avatar 上约需 10 分钟，表 1 原始 50 步耗时 524 秒，严重制约创作迭代。现有免训练扩散缓存多为文本到视频设计，文本是低频全局条件，而本任务存在空间与模态非对称，人物区域是高频动态，背景是与参考图一致的低频静态锚点。时间步级缓存整步跳过并假设多模态同步演化，在高加速下中断高频音频注入，导致口型崩塌与手势模糊，模块级缓存对全部模块逐层存特征，将显存从 O(1) 推高至 O(L)，随分辨率与时长快速耗尽显存并触发内存溢出。

**核心思路与方法架构：** SyncCache 的直觉是只缓存时序稳定的重型视觉残差并持续刷新轻量音频流，主干全程冻结且无需训练，离线标定不引入在线开销。单条样本沿参考图加语音进入扩散 Transformer，第一块输出作轻量探针，计算相邻步相对 L1 误差并以人体掩膜加权，掩膜来自模型自带辅助输入或 46M 参数检测器，人体强调权重取 2，累计加权误差超过容忍阈值即强制全量前向并刷新缓存，否则复用缓存。完整步缓存音频块之间的块间残差，复用步直接复用该残差以绕过自注意力和多层感知机主干，同时逐步重算延迟占比不足 1% 的音频块以保持唇音同步。内存自适应选择以连续缓存比控制保留边界数，以全轨迹不稳定性为代价经动态规划离线选出最优边界子集，单样本一次标定即可复用。

**关键实验与核心代价：** 在 EMTD 数据集 HunyuanVideo-Avatar 50 步基线设置下，于 8 × A800 GPU 默认配置评测，SyncCache-slow 从 524 秒降至 157 秒，加速 3.34×，感知距离 LPIPS 为 0.1016，低于最强可比基线 Δ-DiT 的 0.1321，结构相似性 SSIM 为 0.8618，高于 DiCache 的 0.8490。同一设置下视频距离 FVD 为 234.86，低于最强可比基线 MagCache 的 235.87，FID 为 25.65，Sync-C 为 6.944，Sync-D 为 8.653，PSNR 为 24.93，低于 MagCache 的 25.76，并非最优。消融显示去掉空间探测后 LPIPS 从 0.1016 升至 0.1259，去掉模态解耦后 Sync-C 从 6.944 降至 6.822，去掉动态规划选界后 LPIPS 升至 0.1369。代价主要是音频块逐步重算的轻微延迟与单次离线标定，检测器仅增 0.07 秒，TaylorSeer 系列在 8 × 80 GB 上直接内存溢出。

**适用边界与深读导览：** 结论成立依赖人物为中心的高频先验、交错音频块结构、EMTD 单人半身场景与短片评测，未覆盖长视频与高分辨率下小缓存比衰减、掩膜遮挡失效、多人对话定量同步及端侧部署。掩膜低置信时退化为均匀探测，静音样本标定仍与全样本接近，但跨模型与跨语种泛化未经验证。深究第一块探针相关性可查方法第 3.2 节与图 4，残差稳定性与动态规划选界可查算法 1 与图 3，速度质量权衡与消融可查表 1 至表 4 与图 5 至图 6。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SyncCache-slow在EMTD上以3.34×加速实现LPIPS 0.1016与SSIM 0.8618均为加速方法中最优且同步接近原始。

- 核心优势：空间非对称探测与模态解耦缓存分离重型视觉残差与轻量音频流并以离线动态规划选界，设计完整可核对。

- 核心优势：在HunyuanVideo-Avatar与Wan-S2V双基座上验证并附SAP/MDC/DP直接消融，跨架构一致有效且加速达4.12×与3.75×。

- 主要短板：正文称Wan-S2V上全面最优但表2中FID与FVD分别落后于MagCache与Δ-DiT，存在明显的表文口径出入。

- 主要短板：同步仅用Sync-C与Sync-D客观指标且无人工MOS/ABX与置信区间，多人场景仅定性图无定量分数且无统计检验。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 20. [含噪历史与分卡流水线如何实现万秒级实时数字人](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4171-7050c52aa0/)

> 英文题目：*[Live Avatar: Streaming Real\-time Audio\-Driven Avatar Generation with Infinite Length](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4171-7050c52aa0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)；[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.2/10 | 技术严谨 6.6/10 | 实验充分 6.4/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 8.4/10

排名：前50% | 文档类型：方法研究

会议来源（eccv2026\-4171）：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4171) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf)

同一论文的其他会议记录

- eccv2026\-6104（排行榜第 31 名） · [单篇解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6104-5d71027bbc/) · [官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6104) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4782.pdf)

👥 **作者与机构**

- Yubo Huang：University of Science and Technology of China, China；Qwen Applications Business Group of Alibaba, China
- Hailong Guo：Qwen Applications Business Group of Alibaba, China；Beijing University of Posts and Telecommunications, China
- Fangtai Wu：Qwen Applications Business Group of Alibaba, China；Zhejiang University, China
- Weiqiang Wang：Monash University, Australia
- Shijie Huang：Qwen Applications Business Group of Alibaba, China
- Qijun Gan：Zhejiang University, China
- Shifeng Zhang：Qwen Applications Business Group of Alibaba, China
- Lin Liu：University of Science and Technology of China, China
- Sirui Zhao：University of Science and Technology of China, China
- Enhong Chen：University of Science and Technology of China, China
- Jiaming Liu：Qwen Applications Business Group of Alibaba, China
- Steven Hoi：Qwen Applications Business Group of Alibaba, China

📌 **核心摘要**

**问题与瓶颈：** 音频驱动人像生成以输入音频流与单张参考图为输入，输出与语音同步的光真实人脸视频，要求吞吐超过播放速度的实时、流式与无限时长生成，文中实时指生成吞吐超过播放速度（≥24 FPS），而非端到端对话延迟。现有大扩散模型依赖多步串行去噪，蒸馏前 14B 模型单卡仅约 5 FPS，且长时自回归通过干净历史缓存逐帧继承瑕疵，在数分钟内出现身份漂移与色彩伪影。已有自强制方法仍在分钟级快速退化，原生长时训练则面向文本到视频且难以扩展至 14B 规模，而小模型实时路线牺牲保真度，实时性、流式与长时稳定性难以兼得。

**核心思路与方法架构：** 与最接近的双向教师 WanS2V 相比，本文增量是将预训练模型蒸馏为因果少步流式模型并以有噪历史替代干净历史，同时以固定时间步并行打破串行采样。720×400 分辨率视频经因果 3D 变分自编码器（variational autoencoder, VAE）编码为隐变量，每 3 个隐变量组成 1 个块，当前噪声块与窗口 \(w=4\) 个块的有噪键值（key-value, KV）缓存共享同一噪声水平，干净沉槽帧提供身份外观，有噪缓存仅传递低频运动，音频嵌入与提示嵌入按块注入。第一阶段以流匹配损失训练块内全注意而块间因果的扩散强制模型并以加噪运动帧为廉价脚手架，第二阶段移除运动帧编码器并以分布匹配蒸馏做自强制展开，冻结 FramePack 编码器而以低秩适配（low-rank adaptation, LoRA）更新学生，第一生成块后以自适应注意力沉槽替换参考图并以滚动 RoPE 对齐沉槽相对位置，推理时时间步强制管线并行（Timestep-forcing Pipeline Parallelism, TPP）为每块 GPU 固定一个去噪时间步并将 VAE 解码卸载至独立 GPU，形成异步空间管线。

**关键实验与核心代价：** 在自建 GenBench-LongVideo 上本文 ASE 为 3.42，高于 OmniAvatar 的 2.36，IQA 为 4.76，高于 OmniAvatar 的 2.86，身份一致性（DINOv2 cosine similarity, Dino-S）为 0.97，高于 OmniAvatar 的 0.66，而音频视觉同步置信度（synchronization confidence, Sync-C）为 7.16，低于 OmniAvatar 的 8.00，作者指出后者伴随严重视觉崩塌可能虚高同步分。在 GenBench-ShortVideo 上本文 IQA 为 4.51，高于教师 WanS2V 的 4.29 与 OmniAvatar 的 4.49，Sync-C 为 7.03，高于 WanS2V 的 5.89，Dino-S 为 0.96，低于面部编辑模型 Ditto 的 0.99，吞吐（frames per second, FPS）为 45.2，远高于 Ditto 的 21.8 与其他基线不足 1 的水平。消融显示去掉历史污染（History Corrupt）后 ASE 降至 2.90，IQA 降至 3.88，Dino-S 降至 0.81，为最严重退化，去掉 AAS 后 ASE 降至 3.13 并出现灰化，去掉滚动 RoPE 后 Dino-S 从 0.97 降至 0.86。代价方面去噪步数从 2 增至 4 时 FPS 保持 45.2 不变而首帧延迟（time to first frame, TTFF）从 0.68 s 增至 1.21 s，5 个 H100 GPU 上函数求值次数从 80 降至 4，运动帧脚手架使第二阶段约 500 步收敛而基线需约 2500 步。评测仅用 Q-Align 的 IQA 与 ASE、Sync-C 与同步距离（synchronization distance, Sync-D）、DINO 相似度与时间闪烁等神经代理指标，未提供人工 MOS 或 CMOS 听测。

**适用边界与深读导览：** 结论成立依赖头像交互的静态场景先验，即身份外观可由持久沉槽帧锚定而历史仅需传递运动，覆盖 GenBench 中照片级真人、卡通与拟人非人类的正面、侧面、半身与全身构图与 720×400 分辨率条件，未验证剧烈背景变化与大运动场景，作者称约 3 s 片段训练可外推至 10,000 s 以上。项目页在 https://liveavatar.github.io/ 可对照长时稳定性与基线退化现象，10,000 秒外推与 AAS 和滚动 RoPE 细节在补充材料中，端到端约 3 s 延迟尚不满足无缝双向交互。欲深究流匹配与分布匹配蒸馏公式含义与管线时序可查下方方法概述和架构，欲核对长时消融与噪声调度对比可查实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：长视频ASE 3.42/IQA 4.76/Dino-S 0.97基本保持稳定，基线OmniAvatar等严重退化且45.2FPS远超不足1FPS基线。

- 核心优势：两阶段流匹配与自强制分布匹配蒸馏结合有噪KV缓存与固定时间步管线，给出完整公式与因果块设计。

- 核心优势：三项长时策略直接消融定位失效，去掉历史污染后ASE降至2.90等为最严重退化因果证据扎实。

- 主要短板：评测仅用Q-Align与Sync-C/DINO等神经代理指标，未提供人工MOS或CMOS主客观一致性无法核验。

- 主要短板：GenBench长视频仅15个合成样本域差距未知，且FPS对比本文用5卡而基线为单节点最大并行条件不对等。

- 主要短板：去掉滚动RoPE后IQA 4.82高于完整模型4.76且Sync-C更高，完整模型并非全指标最优存在质量同步身份权衡。

🔗 **开源资源**

- 论文所列链接：<https://liveavatar.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 21. [实时倾听与说话化身如何兼顾因果交互与渲染保真](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4476-a5ef4e24f0/)

> 英文题目：*[EmbodiedHead: Real\-Time Listening and Speaking Avatar for Conversational Agents](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4476-a5ef4e24f0/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 8.0/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.7/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4476) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6107.pdf)

👥 **作者与机构**

- Yu Zhang：School of Computer Science and Technology, East China Normal University
- Kaiyuan Shen：School of Computer Science and Technology, East China Normal University
- Yang Li：School of Computer Science and Technology, East China Normal University；Garabido Intelligence, Shanghai, China

📌 **核心摘要**

**问题与瓶颈：** 本文研究为大语言模型配备头部化身的实时会话交互，输入为麦克风采集的用户语音与模型生成的回复语音组成的单路音频流，输出为时序连贯的 3D 头部运动序列及其渲染图像，需同时满足实时生成、听与说统一行为与高渲染质量。现有听说一体化方法多采用双路音频条件，要求在同一窗口内获得对话对方的反应音频或视觉反馈，在用户与模型因果交互中形成对方前视依赖，实际退化为交替单音频驱动且听时模式推断不可靠。另一瓶颈是多数 3D 方法仅在系数空间训练与评测，单目跟踪噪声与偏差直接污染监督目标，报告的速度与精度不反映用户实际看到的渲染质量，而基于 DDPM 的扩散路线需多步采样，单步估计误差大使图像域损失难以落地。

**核心思路与方法架构：** 与最接近的双路音频加 DDPM 基线相比，本文改用单路音频加显式逐帧听说状态条件与整流流匹配，将多步扩散压缩至 4 步 Euler 积分并以可微渲染器做图像域联合精修，保留多样性的同时消除前视依赖。单条会话流经 Streaming Audio Scheduler 处理，该调度器维护麦克风滚动队列与模型语音单调消费队列，每拍优先消耗未消费的模型语音并以最近麦克风上下文补齐固定长度窗口，同时按来源逐帧标注听说状态。含状态通道的运动 token 与噪声窗口经 History Context Packing 将 75 帧历史压缩为 20 个 token，再与 100 帧当前窗口拼接送入 DiT，在每块中以状态调制的 FiLM 缩放帧级 mHuBERT 音频特征后做局部交叉注意力，并以含时间步、参考形状与运动、全局音频与运动幅度 2 维向量的 AdaLN 做全局条件，输出 FLAME 表情 100 维与位姿向量组成的运动增量，经单步端点估计送入解冻的 GAGAvatar 渲染器成像。mHuBERT 融合权重可学习但主体是否冻结论文中未说明，DiT 在第一阶段独立预训练，第二阶段与渲染器联合更新，从而以显式模式信号抑制听时张嘴幻觉，以直流路径使图像损失监督真实采样输出。

**关键实验与核心代价：** 在自建 EmbodiedHead 说话测试集的同一 GAGAvatar 渲染管线下，本文第二阶段 PSNR 为 18.28，高于 CodeTalker 的 17.68 与 ARTalk 的 16.81，SSIM 为 0.617，高于 CodeTalker 的 0.607 与 ARTalk 的 0.579，LPIPS 为 0.184，低于 CodeTalker 的 0.202 与 ARTalk 的 0.221，LVE 为 5.71，低于 ARTalk 的 6.86；第一阶段 LVE 为 5.70 与 BA 为 0.47，略优于第二阶段的 5.71 与 0.46，故第二阶段并非说话表全部 8 列唯一最优。在公开 DualTalk 测试集的听说交互模式下，本文 LVE 为 7.18，低于 DualTalk 的 7.94，MOD 为 2.57，低于 DualTalk 的 2.84，SID 为 2.67，高于 DualTalk 的 2.47，但 BA 为 0.39，略低于 DualTalk 的 0.42 与 TIMAR 的 0.41，原文亦承认该差距可能源于对方使用了对方视觉线索。22 名志愿者各完成 48 组跨听说场景的成对偏好比较，对 DualTalk、TIMAR 与 UniLS 的 4 项偏好率最低为 68.6%，最高达 91.8%，该评测为人工成对偏好而非 MOS 分值，未报告置信区间，也未使用 UTMOS、DNSMOS 等神经代理指标。主导收益来自听说状态注入与图像域精修，消融中 MOD 从 2.43 降至 2.10 再降至 1.99，代价是第二阶段需以 batch size 4 训练 150K 步，推理以 4 步达到与 1 步、25 步可比质量，端到端在单张 RTX 3090 GPU 上达 59 FPS，纯运动系数生成超 900 FPS。

**适用边界与深读导览：** 上述结论成立前提是统一单路音频加准确来源标注的调度器与 GAGAvatar 渲染管线，遮挡、运动模糊与极端位姿下的跟踪噪声虽经图像域校正但未量化极端失败率，也未覆盖真实大模型延迟抖动、远场噪声麦克风与多语言听感细分。项目页提供渲染示例，可对照查看听时抑制张嘴与说时口型细节，不宜据此推断未经评测的身份泛化或光照鲁棒性。欲深究整流流路径与单步端点估计依据可查阅下文方法概述中公式 2、公式 3 与公式 7 的变量说明，欲核对状态注入与步数权衡可查阅实验结果中主表与消融说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一GAGAvatar渲染管线下第二阶段PSNR18.28、SSIM0.617、LPIPS0.184全面超越CodeTalker与ARTalk等强基线。

- 核心优势：单路音频加逐帧听说状态经输入拼接与每块FiLM持续调制并以双队列调度器因果输出，消除对方前视依赖。

- 核心优势：4步Euler端到端59FPS且纯运动生成超900FPS，1步与25步高度可比，效率与质量折中经实测验证。

- 主要短板：自建测试仅100个说话片段加50个聆听片段无显著性说明，且22人偏好无置信区间，交互BA0.39低于DualTalk的0.42。

- 主要短板：原表存在列序错位需按列定义与正文BA描述还原，明确需以原表为准核对影响表文可读性。

- 主要短板：DiT块数隐维度优化器损失权重音频采样率与训练时长等关键复现细节缺失较多，mHuBERT冻结状态亦未说明。

🔗 **开源资源**

- 论文所列链接：<https://vpx-ecnu.github.io/EmbodiedHead-Website/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 22. [选择性收敛如何破解双声源视听定位的循环依赖](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4648-7910e32673/)

> 英文题目：*[Whence the Voice? Self\-supervised Dual\-source Audio\-Visual Localisation via Selective Convergence](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4648-7910e32673/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 5.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4648) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6849.pdf)

👥 **作者与机构**

- Han Hu：The MIx Group, School of Computer Science, University of Birmingham, UK
- Dongheng Lin：The MIx Group, School of Computer Science, University of Birmingham, UK
- Yuqi Hou：The MIx Group, School of Computer Science, University of Birmingham, UK
- Haotian LI：The MIx Group, School of Computer Science, University of Birmingham, UK
- Hyung Jin Chang：The MIx Group, School of Computer Science, University of Birmingham, UK
- Jianbo Jiao：The MIx Group, School of Computer Science, University of Birmingham, UK

📌 **核心摘要**

**问题与瓶颈：** 双声源定位的输入为混合音频频谱 Amix 与视觉帧 I，输出为两张连续定位热图 M1 与 M2，分别指示各自发声区域。音频域混合为线性叠加，视觉域混合为空排布，这种不对称使分离与定位互为前提，形成循环依赖，联合求解为严重欠定的逆问题。已有自监督路线在多声源同时发声时难以兼顾多个对应关系，弱监督路线依赖视频级类别标签或外部文本与大语言模型先验，难以实现无标注扩展。更深层的评测问题在于连续热图与矩形框标注直接比较会奖励背景过激活，对角放置乐器等非轴对齐目标系统性惩罚精确定位。

**核心思路与方法架构：** 与直接联合解耦的最近基线相比，SCAV 的实质增量在于把选择性收敛这一涌现偏置转为主机制，保留对比学习对齐，仅增加以后验掩码为条件的渐进解耦，将联合优化化为先后两次条件优化。沿单条样本看，224 × 224 图像经冻结 ResNet-18 编码得到 512 维视觉特征 V，3 秒 22.05 kHz 音频经短时傅里叶变换得到对数频谱 Amix，再经可训练 ResNet-18 与全局平均池化得到 512 维音频特征 a。第一阶段以可微阈值对比损失 Lstage1 对齐 a 与 V 中最响应区域，自然收敛到占优源并经后处理得到空间先验 Mdom，视觉编码器冻结而音频编码器更新。第二阶段将投影后特征按 Mdom 与 1 - Mdom 划分视觉，再以交叉注意力为音频解耦器按视觉引导分离混合音频，视觉解耦器为 4 层 8 头 Transformer 编码器，最后对两对解耦特征分别做源内对比并上采样内积得到 M1 与 M2，推理为单次前向，在单张 NVIDIA A100 GPU 上达到 43.2 FPS。

**关键实验与核心代价：** 在 VGGSound-Duet (BBox) 上，SCAV 的 CIoU@0.3 为 53.3%，高于自监督基线 DSOL 的 22.3%，AUC 为 32.0%，高于 DSOL 的 21.1%，CAP 为 53.0%，高于 Mix-and-Localize 的 16.3%，且在自监督范围内三项均为最好，同一基准上弱监督 OA-SSL 的对应三项为 55.2%、44.8% 与 45.9%，SCAV 仅在 CAP 一项超过该弱监督方法。在 MUSIC-Duet (BBox) 上 SCAV 的 CIoU@0.3 为 47.1%，高于 OA-SSL 的 45.9%，但 AUC 为 28.6%，低于 OA-SSL 的 36.1%，CAP 为 47.6%，低于 OA-SSL 的 64.1%，说明超越仅发生在部分指标。在像素级 VGGSound-DuetMask 上 SCAV 的 CAP 为 39.30%，CIoU@0.3 为 33.59%，AUC 为 23.52%，均高于弱监督 AVGN 的 33.61%、18.44% 与 17.39%，证实非粗糙空间启发。本任务为空间定位，无语音质量听测，仅用定位指标评测。关键消融显示联合端到端训练的 CIoU@0.3 为 41.84%，低于渐进训练的 53.27%，加入跨样本负例退化至 26.69%，均匀掩码替代先验退化至 28.94%，代价为两阶段训练与解耦器额外参数，推理仍保持实时。

**适用边界与深读导览：** 上述结论成立于双声源合成评测与冻结视觉表示条件下，未覆盖三声源以上、强遮挡混响或开放域部署失效情形，SAM 生成掩码未经人工逐像素核验也限制新基准的绝对精度。论文给出项目页地址可对照可视化热图理解残差激活现象，但本文未依据外部试听做主观判断。欲深究可微阈值对比公式与两阶段解耦细节可查阅下文方法概述和架构，欲核对跨基准与消融权衡可查阅下文实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MUSIC-Duet与VGGSound-Duet双公开基准上自监督范围内六项指标均为最高且部分超越弱监督，涨幅可逐列核对。

- 核心优势：直接消融证明渐进训练CIoU@0.3达53.27%显著高于联合训练41.84%与均匀先验28.94%，因果链完整。

- 核心优势：新建3951对220类像素级VGGSound-DuetMask基准并在四项指标上超越弱监督AVGN，消除框评测背景红利。

- 主要短板：SAM以原框为提示自动生成掩码未经人工逐像素核验与失败率说明，自动误差可能传入像素级评测。

- 主要短板：第一阶段后处理算法与理论证明指向补充材料正文未披露，训练步数调度增强缺失限制严格复现。

- 主要短板：占优性由模型偏置决定而非音频能量预定义且切换不可控，冻结ImageNet表示对220类依赖未消融。

🔗 **开源资源**

- 演示资源：<https://happy-new-bears.github.io/scav-project-page/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 23. [不让视频替声音做主：音频对比偏好优化缓解跨模态幻觉](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4991-1e3806a06f/)

> 英文题目：*[Don't Let the Video Speak: Audio\-Contrastive Preference Optimization for Audio\-visual Language Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4991-1e3806a06f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4991) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8339.pdf)

👥 **作者与机构**

- Ami Baid：机构信息未能从会议 PDF 纯文本可靠映射
- Zihui Xue：机构信息未能从会议 PDF 纯文本可靠映射
- Kristen Grauman：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音视频语言模型（Audio-Visual Language Model， AVLM）同时接收视频流、音频流与文本指令，输出问答或字幕文本，要求在双流冲突时正确归因到听觉或视觉证据。现有模型呈现非对称视觉主导，解码时音频 token 注意力权重偏低，在 AVHBench 视频驱动音频幻觉任务上增加视频帧会降低性能，而在视频问答任务上增加音频不造成同等损伤。根因有二，一是视听高度共现使模型依赖共现捷径，二是视觉编码器的数据与监督远强于音频编码器，冲突时视觉先验覆盖真实音频，静默警车被幻听为警笛即属此类。朴素偏好学习沿用固定联合上下文，模型仍可仅凭视觉猜对音频字幕，无法切断捷径。

**核心思路与方法架构：** 与最接近的加噪偏好方法 OmniDPO 不同，ACPO 的实质增量是以跨模态冲突构造双轴偏好并仅微调音频投影层，保留视频编码器、音频编码器与大语言模型主干。对单条 VALOR 联合字幕，先用 GPT-5 拆分为仅视觉可验证的 yvis 与仅听觉可验证的 yaud，再保留视频 vA 并替换为他片段音频 aB 构成错配输入（vA， aB），以 ImageBind 这类多模态嵌入模型度量视频与候选音频相似度并按经验分位数分为高相似与低相似两档。输出对比的音频归因对在（vA， aB）下对音频指令 xaud 偏好真实音频字幕而非视觉字幕，输入对比的音频敏感对对同一联合字幕 yav 偏好对齐输入（vA， aA）而非错配输入（vA， aB），两类对以直接偏好优化（Direct Preference Optimization， DPO）损失联合训练，迫使预测随听觉证据变化。

**关键实验与核心代价：** 在 AVHBench 音频幻觉任务上，ACPO 的 F1 为 80.4，高于基线的 77.3 与 OmniDPO 的 79.0，准确率为 79.9，高于基线的 74.0 与 OmniDPO 的 78.4，扭转了基线高召回低精确的过度肯定倾向。在 CMM 过度依赖视觉子项上，ACPO 的幻觉抵抗 HR 为 82.0，高于基线的 64.5 与 OmniDPO 的 77.5，且在音频语言与过度依赖视觉准确率上分别以 85.5 与 81.3 高于对照，AVHBench 总体准确率为 78.8，CMM 总体准确率为 83.4，均为表内最佳。在自建 400 对齐与 400 错配单模态字幕集上，音频 CIDEr 从基线的 27.9 变为 ACPO 的 43.6（对齐集）以及从 13.1 变为 30.6（错配集），均高于 SFT、DPO 与 OmniDPO，视频字幕略有回落。消融显示归因对提升精确率而敏感对提升召回率，低相似错配更适合归因对而高相似错配更适合敏感对，无错配训练信号最弱。代价上仅微调音频投影层，单张 NVIDIA GH200 120GB GPU 上约 3 小时完成 1 轮训练，推理无额外对比解码开销。评测均为自动指标，未提供人工 MOS 听测。

**适用边界与深读导览：** 结论成立于 VALOR 5000 对构造的似真错配与三款 7B 级 AVLM 主干，依赖大语言模型拆分质量与嵌入相似度分档，阈值与提示细节未完全披露。对短促微弱事件如硬币轻响仍全部漏检，联合字幕中有时以听觉细节泛化视觉细节。欲深究双轴损失形式与错配构造可查下方方法概述和架构，欲核对字幕增益与跨主干迁移可查实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：ACPO在AVHBench音频幻觉F1达80.4与CMM过度依赖视觉HR达82.0均为表内最佳，音频CIDEr从27.9与13.1大幅提升至43.6与30.6。

- 核心优势：双轴直接消融验证归因对提精确率而敏感对提召回率，并在video-SALMONN-2与Qwen2.5-Omni两款异构主干上均提升，针对通用接地失效。

- 主要短板：仅凭METEOR与CIDEr等自动代理指标主张音频描述与感知提升，未提供人工MOS盲测人数样本量与置信区间支撑。

- 主要短板：依赖GPT-5拆分与嵌入相似度分档但阈值与提示未公开，跨主干LoRA范围不一致且细节缺失，主观验证仅抽查10%难以复核。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 24. [语音到三维人脸动作的一步生成如何兼顾同步精度与实时性](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5577-b760cc5e81/)

> 英文题目：*[MeanTalker: Efficient and Expressive Speech\-Driven 3D Facial Animation via Geometric\-Aware Mean Flow](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5577-b760cc5e81/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 8.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5577) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11497.pdf)

👥 **作者与机构**

- Zhongyuan Zhao：School of Electronic and Computer Engineering, Peking University, Shenzhen；Pengcheng Laboratory, Shenzhen, China
- Zhihao Li：School of Electronic and Computer Engineering, Peking University, Shenzhen；Pengcheng Laboratory, Shenzhen, China
- Qing Li：Pengcheng Laboratory, Shenzhen, China
- Leidong Fan：Pengcheng Laboratory, Shenzhen, China
- KANGLIN LIU：Pengcheng Laboratory, Shenzhen, China

📌 **核心摘要**

**问题与瓶颈：** 任务由任意语音音频合成随时间变化的 3D 人脸网格序列，输出以 FLAME 拓扑 5,023 个顶点的位移或系数表示，并接受参考视频提供的风格与身份条件以控制表情与头部姿态。确定性回归把一对多的语音到动作映射压缩为条件期望，动作趋于过平滑而缺乏表情细节。基于扩散的概率方法能刻画表情分布，但需数十至上百次迭代去噪求解常微分方程，延迟难以满足实时交互。

**核心思路与方法架构：** 与最近基线相比，实质增量是把建模目标由瞬时速度改为区间平均速度并以几何约束校直轨迹，保留直线传输思想而实现一步生成。在 25 fps 下，1 秒对应 25 帧动作，每帧关联 FLAME 拓扑 5,023 个顶点的参数，语音波形经 HuBERT 音频编码器抽取声学特征并经线性映射对齐到动作帧率。双时间去噪 Transformer（Dual-Time Denoising Transformer，DTDT）把形状码与时序风格码拼接为身份前缀并叠加双时间嵌入，以双向自注意力建模全局上下文并以带对角对齐掩码的交叉注意力强制音素到口型同步，预测速度场。几何感知轨迹学习（Geometric-Aware Trajectory Learning，GATL）由预测的平均速度隐式恢复干净端点并经 FLAME 解码器施加顶点级约束，同时把潜速度误差经雅可比近似投影到网格流形分区约束。训练分两个阶段由瞬时速度过渡到平均速度，风格编码器冻结而主干更新，推理取参考时间 r 为 1 并以一步公式合成，无需迭代积分。

**关键实验与核心代价：** 在 TFHP 基准测试集 64 个未见说话人 120 个序列 3.15 小时上，以口唇顶点误差（Lip Vertex Error，LVE ↓）为口型同步主指标，MeanTalker 为 7.879 mm，低于最强可比基线 MSMD 同指标的 8.390 mm。同设置下平均顶点误差（Mean Vertex Error，MVE ↓）为 0.788 mm，低于 MSMD 同指标的 0.829 mm，张口差异（Mouth Opening Difference，MOD ↓）为 2.830 mm，低于 MSMD 同指标的 2.982 mm。上半脸动态偏差（Upper-face Dynamics Deviation，FDD ↓）为 5.189 ×10-5 m，低于次优基线 DiffPoseTalk 同指标的 5.458 ×10-5 m，在单个 NVIDIA RTX 3090 GPU 上测得实时率（Real-Time Factor，RTF ↓）为 0.004，低于 DiffPoseTalk 同指标的 0.919 与 MSMD 同指标的 1.015，含 HuBERT 特征抽取与顶点转换的全链路约为每秒音频 0.0048 s。用户主观评测中平均意见分（Mean Opinion Score，MOS ↑）的 Lip Sync 项上，MeanTalker 为 4.32 分，高于 MSMD 同项的 3.69 分，Style Sim 项为 4.05 分，高于 MSMD 同项的 3.63 分，Natural 项为 4.24 分，高于 MSMD 同项的 3.86 分。关键消融显示去掉几何约束后 LVE 回升至 8.735 mm，强制单步标准流匹配出现全脸几何畸变，提示一步直轨迹仍需几何锚定。

**适用边界与深读导览：** 结论成立前提是 TFHP 的 25 fps FLAME 参数与参考视频提供的形状与风格条件，未覆盖显式情绪类别控制、噪声与跨语言泛化及端侧部署验证。定性图显示在 hundreds 的开口元音上张口幅度接近真实值的大张口，而在 big 的双唇音上保持闭合或近中性口型而非大张口，与部分基线的欠张口或过平滑形成对照，不宣称 big 行需大幅张口。欲深究双时间课程与流形投影公式及消融对照，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在TFHP未见说话人上LVE7.879mm全面低于MSMD的8.390mm且RTF0.004实现200倍以上加速。

- 核心优势：五种直接消融证实组件必要性，去几何约束LVE升至8.735mm且强制单步出现面颊眉脊全局畸变。

- 核心优势：双时间编码支撑瞬时到平均速度两阶段课程并以双空间几何约束校直轨迹，NFE为1一步公式完整。

- 主要短板：用户MOS缺听众数样本量置信区间与盲测协议且无统计检验，主客观一致性无法核验。

- 主要短板：仅TFHP单一基准无跨数据集噪声跨语言验证，且MOD为自定三对唇缝顶点实现非公开标准。

- 主要短板：关键超参λ与ε及w批量层数维度与HuBERT版本冻结状态及训练时长缺失使独立验证受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 26. [神经形态事件流与直线流匹配如何实现多人实时唇语识别](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3216-ecc7177493/)

> 英文题目：*[A First Exploration of Neuromorphic OT\-CFM for Multi\-Speaker VSR](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3216-ecc7177493/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) → [唇读](/audio-research-portal/papers/?concept=task.lip-reading)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3216) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/408.pdf)

👥 **作者与机构**

- Lin Chen：Beijing Technology and Business University, China
- Jingping Fang：Beijing Technology and Business University, China
- Hairui Liu：Beijing Technology and Business University, China
- Chenyang Xu：Xidian University, China
- Junhao Chen：Tsinghua University, China
- Xiaorui Li：Beijing Technology and Business University, China
- Weidong Cai：The University of Sydney, Australia
- Xiaoming Chen：Beijing Technology and Business University, China

📌 **核心摘要**

**问题与瓶颈：** 唇读的输入为静默唇部视频，输出为文本转写，多说话人场景还需在遮挡与快速头动中维持身份一致。现有 RGB 路线多工作在 25 FPS 至 30 FPS，帧间位移大导致运动模糊，会丢失爆破音 /p/ 与 /b/ 等毫秒级闭合线索。事件相机以微秒级时间分辨率记录亮度变化，理论上可补足帧间细节，但已有事件型唇读多把异步事件聚合成稠密体素后送入同步主干，难以区分发音运动与咀嚼抖动等非语音口腔噪声。文本生成侧同样受限，自回归解码需逐词元推进，标准扩散模型则需 50 步至 1000 步随机采样，难以兼顾多说话人鲁棒性与实时性。

**核心思路与方法架构：** 与最近的事件型基线相比，本文最大增量是把生成重构为说话人条件下的最优传输条件流匹配，并以双层语义监督约束同音异形。管线先经 2×→2×→5× 级联插值得到 500 FPS 中间帧，再经可学习阈值量化器生成事件流。混合 3D-2D 编码器在 125 FPS 下输出 512 维事件特征，12 层 Conformer 建模长时依赖得到视觉特征。混合长度预测器估计词元数并对齐为 N 个槽位，TDNN 在事件特征上提取 256 维说话人嵌入。16 层 CFM-Former 以交叉注意力注入视觉条件，以自适应层归一化注入说话人与时间嵌入，沿直线概率流以 2 步欧拉求解器从高斯先验恢复语义表示，随后经 BERT 权重系结解码为文本。训练采用先冻结视觉前端 10 个轮次再端到端微调 20 个轮次，推理用贪心解码在首个终止符处截断。

**关键实验与核心代价：** 在 DVS-Lip 数据集上，LipsFlow 的 WER（词错误率，越低越好 ↓）为 22.3%，低于大模型增强的 Llama-AVSR 的 23.9%，也低于生成增强的 LipGen 的 26.1% 与事件型 MSTP 的 30.5%。VER（视素错误率，越低越好 ↓）为 19.8%，低于 Llama-AVSR 的 21.5%。效率上，LipsFlow 的 RTF（实时系数，越低越好 ↓）为 0.18，低于 SynthVSR 的 4.80，时延为 240 ms，低于 SynthVSR 的 6000 ms。消融显示 NFE 为 1 步时 WER 为 28.5%，增至 2 步时为 22.3%，4 步时为 22.1%。代价是参数量为 45.8 M，高于 SNN-Lip 的 12.1 M，时延 240 ms 也高于 SNN-Lip 的 230 ms。正文一处将 SynthVSR 记为 22.5%，与表 1 的 25.1% 不一致，原文如此报告，存在字面算术出入，原文未解释。本文未涉及人工主观听测，均为错误率与效率指标。

**适用边界与深读导览：** 结论成立依赖于 ByteTrack 跟踪、RetinaFace 与 Dlib 关键点对齐及 TalkNet 主动说话人检测均正常工作，且 DVS-Lip 提供真实事件流而 AVA 为管线合成事件流。在严重遮挡下 WER 升至 26.5%，低光照为 22.9%，快速运动为 24.1%，说明极端退化仍有损失。端侧部署与开放词汇泛化未验证。欲深究直线流建模、双条件注入与双层语义损失的公式含义，可查阅方法概述和架构，欲核对多条件退化与消融取舍，可查阅实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LipsFlow在DVS-Lip上WER为22.3%低于Llama-AVSR的23.9%，RTF为0.18远低于SynthVSR的4.80，精度与效率同时领先。

- 核心优势：具备仅视觉、朴素融合、跨注意力、扩散变体与OT-CFM的直接架构消融及NFE与损失配置消融，因果证据完整。

- 核心优势：首次将说话人条件最优传输流匹配引入唇读，以直线概率流实现2步欧拉求解并配双层语义监督约束同音异形。

- 主要短板：正文一处将SynthVSR记为22.5%与表1的25.1%不一致，存在未解释的字面算术出入，影响表文一致性。

- 主要短板：本文未做统计显著性检验，且AVA事件流为管线合成而DVS-Lip为真实，两者域差未量化，泛化证据受限。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 27. [配音演员先听后看再开口：CoSyncDiT 如何分阶段实现音色克隆与唇形同步](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3458-a81383dd51/)

> 英文题目：*[CoSyncDiT: Cognitive Synchronous Diffusion Transformer for Movie Dubbing](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3458-a81383dd51/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音配音](/audio-research-portal/papers/?concept=task.dubbing)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.7/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3458) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1527.pdf)

👥 **作者与机构**

- Gaoxiang Cong：Institute of Computing Technology, Chinese Academy of Sciences, Beijing, China；University of Chinese Academy of Sciences, Beijing, China
- Liang Li：Institute of Computing Technology, Chinese Academy of Sciences, Beijing, China
- Jiaxin Ye：Fudan University, Shanghai, China
- Zhedong Zhang：Hangzhou Dianzi University, Hangzhou, China
- Hongming Shan：Fudan University, Shanghai, China
- Yuankai Qi：Macquarie University, Sydney, Australia
- Qingming Huang：University of Chinese Academy of Sciences, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 电影配音以无声视频唇动序列、参考音频与配音文本为输入，输出保留参考音色且与唇动同步的高保真语音。与仅从视觉推测内容的视频到语音不同，该任务须同时克隆音色、准确发音并匹配动态唇动。显式对齐路线为每个音素预测整数倍时长并依赖 Montreal Forced Aligner 等外部强制对齐工具提取真值边界，把发音锁死在预设区间，难以实现帧级同步并损伤自然度与表现力。隐式对齐代表 AlignDiT 在全部 Transformer 层统一融合参考文本、目标文本、互补掩码音频与视觉特征，参考音频区域易与目标文本 token 错误关联，在参考来自任意说话人的开放场景中引发发音错误与同步退化，同质注入还增加对齐难度与计算负担。

**核心思路与方法架构：** 与最接近基线 AlignDiT 的实质差异在于保留最优传输条件流匹配与 Diffusion Transformer 主干，但把同质跨注意力替换为听、看、说三阶段渐进引导加联合语义与对齐正则。输入侧参考音频转为梅尔谱并经二值时域掩码保留参考段得到掩码声学特征，论文报告词级文本到梅尔级的填充与交叉注意力两种扩展策略以保留语言内容并提供粗时间先验，共同构成早期不接入原始视觉的语义声学先验。含噪语音与该先验经统一投影形成初始序列，CoSyncDiT 含 22 层、隐维度 1024 与 16 个注意力头。第一阶段声学风格适配用多头自注意力与时间自适应层归一化在无视觉干扰下建立音色与文本关系。第二阶段细粒度视觉校准把唇动编码器与级联上采样得到的视觉表示经零初始化可学习门以残差注入以校准节奏。第三阶段时间感知上下文对齐在底部用多头交叉注意力以 ConvNeXtV2 编码的文本表示为键值隐式检索语言上下文。联合语义与对齐正则对上下文输出施加帧级对比时间一致性，并对末端隐状态施加 Connectionist Temporal Classification 语义约束，推理用欧拉求解器经 32 次函数求值从高斯噪声生成目标梅尔谱，论文未说明所用声码器型号。

**关键实验与核心代价：** 在 CelebV-Dub 数据集配置 1 下，本文方法 SPKSIM（说话人相似度，越高越好 ↑）为 65.21%，高于 AlignDiT 的 59.71%，WER（词错误率，越低越好 ↓）为 4.29%，低于 AlignDiT 的 9.48% 并接近真值 4.15%，EMOSIM（情感相似度，越高越好 ↑）为 84.61%，高于 AlignDiT 的 84.54%，Sync-KL（时长散度，越低越好 ↓）为 0.392，低于 AlignDiT 的 0.402，DNSMOS（客观语音质量，越高越好 ↑）为 3.46，高于 AlignDiT 的 3.45。在 CelebV-Dub 配置 2 下，本文方法 SPKSIM 为 53.44%，高于 AlignDiT 的 49.49%，AlignDiT 的 WER 为 13.18%，但本文 WER 为 6.39%，仍高于 InstructDub 的 5.64%，而后者 SPKSIM 仅 22.85%。在零样本 CinePile-Dub 配置 1 下，本文 SPKSIM 为 60.04%，高于 AlignDiT 的 58.90%，WER 为 5.59%，远低于 AlignDiT 的 20.98%，但仍高于 InstructDub 的 4.61%。在零样本配置 2 下，本文 SPKSIM 为 47.24%，高于 AlignDiT 的 43.82%，WER 为 7.53%，低于 AlignDiT 的 23.92%，但 EMOSIM 为 70.12%，低于 AlignDiT 的 72.53%。消融显示去掉声学风格适配后 SPKSIM 从 53.44% 降至 19.64%，去掉视觉校准后 Sync-KL 从 0.381 升至 0.419，去掉全部联合正则后 WER 从 6.39% 升至 8.72%。人工评测在 CinePile-Dub 抽取 50 个片段，采用 1 到 5 分、步长 0.5 的绝对类别评分，MOS-N 为 4.04，高于 AlignDiT 的 4.02，客观 DNSMOS 与 UTMOS 趋势一致，论文未披露 RTF（实时因子，越低越好 ↓）与端侧时延。

**适用边界与深读导览：** 结论在生成时长接近真值时成立，Sync-KL 在总时长差异大时仅反映相对差异而非视听同步，评估覆盖 vlog、戏剧与实拍电影中的多说话人富有情感语音，未覆盖歌唱、重叠语音与强噪声部署场景。定性图另含 Chem 教学场景梅尔谱对比，但主定量表仅覆盖 CelebV-Dub 与 CinePile-Dub。论文仅给出代码仓库链接，未提及试听页与权重发布，无法对照听感验证细节。欲深究三阶段门控公式、联合正则的 InfoNCE 与 CTC 联合目标及消融与 LSE 对照，可查阅下方方法概述和架构、核心创新点与实验结果章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：CelebV-Dub配置1五项均超最强隐式基线AlignDiT，WER从9.48%降至4.29%接近真值4.15%。

- 核心优势：完整w/o直接消融因果清晰，去风格适配SPKSIM从53.44%跌至19.64%，去视觉校准Sync-KL升至0.419。

- 核心优势：仅在CelebV-Dub训练下CinePile-Dub零样本仍领先，配置1 SPKSIM达60.04%且LSE-C/LSE-D双优。

- 主要短板：人工听测仅抽取50个片段且未说明评分者人数与置信区间计算方式，主观协议关键要素缺失。

- 主要短板：未说明声码器型号、无分类器引导尺度λa与λs取值及唇动编码器训练中是否冻结。

- 主要短板：训练推理成本硬件学习率批量与损失权重缺失，未覆盖歌唱重叠语音强噪声与实时交互场景。

🔗 **开源资源**

- 代码相关资源：<https://github.com/GalaxyCong/CoSyncDiT> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 28. [连续变化的声画环境中如何适应而不遗忘源知识](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4051-9daf662487/)

> 英文题目：*[Audio\-Visual Continual Test\-Time Adaptation without Forgetting](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4051-9daf662487/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 1.5/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4051) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4294.pdf)

👥 **作者与机构**

- Sarthak Kumar Maharana：The University of Texas at Dallas, Richardson, TX 75080, USA
- Akshay Mehra：Dolby Laboratories, Inc\., San Francisco, CA 94103, USA
- Bhavya Ramakrishna：Dolby Laboratories, Inc\., San Francisco, CA 94103, USA
- Yunhui Guo：The University of Texas at Dallas, Richardson, TX 75080, USA
- Guan\-Ming Su：Dolby Laboratories, Inc\., San Francisco, CA 94103, USA

📌 **核心摘要**

**问题与瓶颈：** 论文研究无源音频视觉持续测试时自适应，输入为未标注音频谱图与视频帧组成的批量，输出为场景或动作类别，部署中按顺序遭遇单模态或双模态分布偏移且无任务边界与源数据。源模型以 CAV-MAE 为代表，先经音频编码器与视觉编码器得到词元，再拼接送入联合编码器融合后分类，跨模态关联在训练域成立。现有单域方法与视觉持续自适应思路在双模态强腐蚀下出现注意力在模态词元间失衡，伪标签误差随持续更新累积。持续覆写共享融合参数使模型逐渐过拟合，在 VGGSound-2C 这类长序列上性能甚至跌破源模型，形成灾难性遗忘。

**核心思路与方法架构：** 与持续微调并覆写同一套融合权重的做法不同，AVReCAP 保留 READ 的损失与仅更新融合层策略，新增基于输入统计的共享缓冲检索与合并，用历史快照的可迁移性替代漂移状态的继续更新。沿单批样本看，批量谱图与视频帧分别经冻结的音频编码器与视觉编码器得到音频词元与视觉词元，维度为 \(T_a \times D\) 与 \(T_v \times D\)，论文中 \(D\) 为 768，拼接为 \((T_a+T_v) \times D\) 后送入仅含 1 个注意力块的联合编码器。联合编码器中仅查询、键、值投影矩阵 \(W_Q\)、\(W_K\)、\(W_V\) 可更新，其余编码器与分类头冻结，当前批量先计算模态通道或频率维均值与对角协方差并建模为高斯分布。方法以双模态 KL 散度之和衡量当前统计与缓冲各元素距离，小于阈值 \(\tau\) 时检索最近元素并装入融合层再做一步梯度更新，同时以系数 \(\beta\) 为 0.99 的指数滑动平均回写统计与参数，否则直接更新当前参数并新增缓冲元素，满预算 \(\eta\) 时合并最相似对以控制内存。该设计直击根因，相似偏移复用已验证融合状态而非从漂移点继续漂移，冻结编码器保留表征，合并约束缓冲增长，严格在线单遍、无源数据、无任务边界。

**关键实验与核心代价：** 在 VGGSound-2C 的 15 个双模态腐蚀持续设置下，平均准确率越高越好，AVReCAP 为 43.51 %，SOURCE 为 37.23 %，原文报告前者高于后者 6.28 %。回测源测试集的遗忘评估中，VGGSound-2C 持续适应后准确率下降越小越好，AVReCAP 下降 2.9 %，READ 下降 27.9 %，前者明显低于后者。在 Kinetics50-C 音频腐蚀持续设置下，平均准确率越高越好，AVReCAP 在 \(\eta\) 为 50 时为 70.87 %，READ 为 71.01 %，两者相当且均高于源模型的 69.04 %，说明任务主导模态干净时收益有限。在 Kinetics50-2C 上 AVReCAP 比次优 READ 高 1.25 %。消融显示阈值 \(\tau\) 增大导致性能下降，双模态更敏感，距离需同时包含音频与视觉 KL 项，批量从 32 降至 8 时性能仍稳定，缓冲在 VGGSound-2C 上 \(\eta\) 为 200 时为 43.90 %，与无界 43.51 % 相当。代价方面，论文仅给出批量鲁棒性与缓冲规模分析，给出 NVIDIA RTX A5000 GPU 与批量 32 条件，未提供延迟、吞吐或显存实测，任务为分类准确率故无语音质量主观评测。

**适用边界与深读导览：** 结论成立依赖标签空间不变、各任务域互不相交、输入统计可用对角高斯近似及阈值与预算事先设定，未覆盖开放标签、强时序相关流或端侧实时部署验证。论文提供项目页地址但为占位符且正文未给出代码与权重链接，表 1 全部 AVReCAP 行与表 2 部分 AVReCAP 行均值列顺序与基线行不一致且存在字面算术出入，原文如此报告，存在字面算术出入，原文未解释，深读可查下方方法与实验章节对检索、合并与遗忘评估的展开。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VGGSound-2C平均准确率43.51%高于源模型37.23%，源集回测下降2.9%远低于READ的27.9%。

- 核心优势：双模态KL之和在视觉腐蚀62.37%与双模态50.29%均最优，缓冲200时43.90%与无界相当。

- 主要短板：表1全部AVReCAP行与表2部分行均值列顺序倒置且分项合计与均值存在字面算术出入原文未解释。

- 主要短板：仅NVIDIA RTX A5000与批量条件，未提供RTF延迟吞吐显存实测却涉及实时部署表述。

- 主要短板：正文未给代码与权重链接，项目页为占位符地址且无许可说明，仅演示页可访问。

🔗 **开源资源**

- 演示资源：<https://sarthaxxxxx.github.io/AVReCAP/index.html> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 29. [文本定结构音乐饰节奏的可编辑舞蹈生成解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5082-90592360f8/)

> 英文题目：*[Text Dictates, Music Decorates: Energy\-based Attention for Editable Dance Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5082-90592360f8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 5.1/10 | 开源 6.0/10 | 可复现 4.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5082) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8764.pdf)

👥 **作者与机构**

- Seong Jong Yoo：机构信息未能从会议 PDF 纯文本可靠映射
- Siyuan Peng：机构信息未能从会议 PDF 纯文本可靠映射
- Felix Gu：机构信息未能从会议 PDF 纯文本可靠映射
- Stratis Aloimonos：机构信息未能从会议 PDF 纯文本可靠映射
- Cornelia Fermuller：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 舞蹈生成需由音乐 cm 与文本 ct = {ch, cl} 生成全身运动 x1:L，其中 ch 为风格与舞步概念，cl 为细粒度身体描述，每帧 xi 含全局位移、24 关节 6D 转角与 10 维体形，以 30 FPS 采样并按首帧正则化。现有音乐驱动模型多为黑盒，仅支持关节微调、时域修复或流派标签，难以承接编舞的语义意图。当标准交叉注意力同时融合双模态时，稠密高频声学节奏会淹没稀疏高层文本语义，引发模态坍缩并忽略用户提示。日常动作与舞蹈在运动学与几何特征上分布分离，通用文本动作数据难以直接迁移至强节奏约束的舞蹈结构。

**核心思路与方法架构：** 与保留扩散变换器而直接拼接双条件的基线不同，STREAM 严格解耦路径，文本主导空间运动流形，音乐仅装饰时间节律，并以分层无分类器引导与非对称更新保证语义先行。沿单条 5 秒样本看，150 帧 SMPL 运动查询与 150 个 30 Hz Jukebox 音乐特征及 CLIP 文本嵌入同步输入，文本经自适应层归一化 Adaptive Layer Normalization (AdaLN) 以尺度与偏置将查询映射至语义流形，双模态能量注意力 Bimodal Energy-based Attention Module (BEAM) 最小化语义对齐与音乐自相似能量，仅以自相似矩阵 Sm 传递何时重复或变化而不携带覆盖文本的语义。模型堆叠 9 层 BEAM，隐维为 512，文本嵌入经最大后验估计迭代精化而音乐上下文严格冻结，推理以文本权重大于音乐权重的分层引导先立语义再加节奏，长时以 2.5 秒重叠拼接延续。

**关键实验与核心代价：** 在 Motorica++ 文本动作对交换评测中，STREAM 文本加音乐版 FIDk 为 7.32，低于 UniMuMo 文本加音乐版的 28.10，FIDg 为 6.87，低于 POPDG 音频版的 8.56，但同文 STREAM 纯文本版 FIDg 为 6.15 更低，Distk 为 10.30，接近真值 10.54，BAS 为 0.2528，高于 POPDG 的 0.2345 但低于 TM2D* 文本加音乐版的 0.2744，而后者 FIDk 为 126.46 且 FIDg 为 570.84，EDS 为 0.6539，仅高于 POPDG 的 0.6501 与纯文本 MDM 的 0.6467。在 AIST++ 仅音乐评测中，STREAM 音频版 FIDk 为 29.58，高于 Bailando 的 28.16，Distk 为 8.74，较 Bailando 的 7.83 更接近真值 10.03，BAS 为 0.2312，低于 Lodge 的 0.2513 与真值 0.2633。论文未提供人工主观 MOS，仅以 FID 与 BAS 及微调 TMR CLIP 分数组合的 EDS 代理语义与节律，缺少听测与显著性检验。关键消融显示去除双音乐项后 BAS 降为 0.2301，去除归一化后 FIDk 升至 10.37 且 BAS 降至 0.2251，去除 AdaLN 后 BAS 降至 0.2285，对音乐上下文做对称更新后 BAS 降至 0.2372，代价为节律与质量同步回落，原文未披露 RTF 或时延实测。

**适用边界与深读导览：** 结论成立于单人 5 秒片段、30 FPS SMPL 与按 BPM 低中高错配文本音乐对的交换评测，未覆盖多人队形、长时编排与实时部署，Motorica++ 表报 4.61 小时而正文报 4.62 小时且仅 97 个序列 8 个流派，泛化受限。论文给出代码与数据集同一链接，未提及试听页与权重，可对照定性图观察文本保真与节拍跟随。欲深究能量前向与贝叶斯更新推导可查下方方法概述，欲核对双条件权衡、POPDG 接近项与对称音乐更新退化可查实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以AdaLN定义语义流形并以音乐自相似矩阵Sm传递节律的解耦能量注意力设计完整且可验证。

- 核心优势：在Motorica++交换协议上双条件FIDk达7.32显著优于UniMuMo的28.10并附直接消融支撑。

- 核心优势：提出按BPM错配重组的交换评测协议与语义节律调和平均EDS量尺，任务定义明确。

- 主要短板：仅以FID/BAS与微调TMR组合的EDS代理语义节律而无人工听测与显著性检验，且EDS仅领先POPDG约0.0039。

- 主要短板：Motorica++表报4.61小时而正文报4.62小时存在表文数字出入，影响文档严谨性。

- 主要短板：优化器、采样步数、CFG掩除概率与引导权重具体值及硬件时长等关键复现配置均未披露。

🔗 **开源资源**

- 代码相关资源：<https://github.com/SeongJong-Yoo/STREAM> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 数据相关资源：<https://github.com/SeongJong-Yoo/STREAM> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 30. [以原子动作为词表重写音乐到舞蹈的生成与编辑流程](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5601-908811e58e/)

> 英文题目：*[Music\-to\-Dance Generation via Atomic Movements](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5601-908811e58e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 5.3/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5601) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11622.pdf)

👥 **作者与机构**

- Xinhao Cai：Wangxuan Institute of Computer Technology, Peking University
- Yixuan Sun：School of Electronics Engineering and Computer Science, Peking University
- Minghang Zheng：Wangxuan Institute of Computer Technology, Peking University
- Qingchao Chen：National Institute of Health Data Science, Peking University；State Key Laboratory of General Artificial Intelligence, Peking University
- Xin Jin：State Key Laboratory of General Artificial Intelligence, Peking University；Beijing Institute for General Artificial Intelligence
- Song\-Chun Zhu：State Key Laboratory of General Artificial Intelligence, Peking University；Beijing Institute for General Artificial Intelligence；School of Intelligence Science and Technology, Peking University
- Yang Liu：Wangxuan Institute of Computer Technology, Peking University；State Key Laboratory of General Artificial Intelligence, Peking University

📌 **核心摘要**

**问题与瓶颈：** 音乐驱动舞蹈生成以音乐序列为输入，以与之对齐的三维人体动作为输出，论文设定音乐长度为 L 时舞蹈长度为 F 且满足 F 等于 L 与固定帧率的乘积。真实编舞先规划可复用动作单元及其时序，再由舞者细化衔接与表现，音乐与动作均呈现跨小节的重复与变奏结构。现有端到端路线把任务当作稠密帧到帧的序列翻译，VQ 类词表只对应极短片段而近似静态姿态，扩散类方法受限于短时窗感受野而只能学习局部节拍对齐。这种建模丢掉了动作的过程性、重复性与可组合性，因而长段落易出现结构松散与过度平滑，且缺乏可解释的符号层供编辑。

**核心思路与方法架构：** 与最接近的端到端扩散基线相比，实质增量是引入可解释原子动作词表并把生成解耦为全曲符号规划加局部连续补全，保留扩散合成能力而新增结构层。沿单条音乐样本看，预训练音乐编码器先把整首音乐编码为条件特征，离散去噪扩散规划器据此为每一帧预测 0 至 K 的标号，其中 0 表示过渡，其余表示 100 类原子动作之一，经滑动窗口多数投票与最短时长合并消除碎片后形成符号舞谱。随后系统按预测时长以时长最近原则从原子库检索代表性片段并重缩放到目标长度，以掩码噪声覆盖原子段而过渡帧保持未初始化，再由条件去噪扩散补全器在音乐与草稿约束下重塑原子动作并合成过渡，同时以边界前后姿态差惩罚保证平滑。该设计让第一阶段捕捉乐句级结构，第二阶段兼顾多样性与连贯性，规划器与补全器均采用 512 维隐向量、8 层 Transformer、8 个注意力头与 1024 维前馈的结构并分别训练，TMR 与音乐编码器为预训练引入，原文未说明是否冻结，Gemini 标注仅作离线分析而不参与梯度更新。

**关键实验与核心代价：** 在 AIST++ 数据集上的定量比较中，本文方法对最强可比基线实现超越，运动保真度越低越好，FIDk 从 Bailando 的 28.16 降至 25.26，FIDg 从 9.62 降至 9.03。节拍对齐得分 BAS 越高越好，从 Lodge 的 0.2423 升至 0.2470，结构一致性 R 从 18.2 升至 26.6，运动多样性 Divk 为 8.01 而真值为 8.19，Divg 为 6.69 而真值为 7.45，呈现接近真值的多样性。论文未提供人工主观 MOS 或 ABX 听测与舞蹈观感评分，仅以 FID、Div、BAS、R 与 MultiModality 等客观与代理指标论证自然度与对齐，代理指标与人工感知的对应关系未经验证。主导收益来自语义重聚类与规划后处理，100 类下 LLM 重聚类把 FIDk 从 30.11 降至 25.26、R 从 23.3 升至 26.6，后处理把 FIDk 从 25.26 降至 24.02、R 从 26.6 升至 27.5，而允许重塑的弹性补全虽把 MultiModality 从固定拼接的 1.43 提升至 2.25，却使 FIDk 从 24.13 回升至 25.26，构成保真度与多样性的直接代价。

**适用边界与深读导览：** 结论成立前提是 AIST++ 的 5.2 小时、10 种舞风与 30 名受试者分布，未验证跨数据集、跨舞风泛化、长时稳定编舞与实时部署能力，且原子切分与聚类质量决定规划上限。论文未提供在线演示或试听页，深读可对照下方方法概述查 D3PM 规划与 DDPM 补全的公式含义与掩码机制，对照实验结果查主表与四组消融的取舍。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AIST++主表上对最强可比基线实现FIDk从28.16降至25.26且BAS与R最高并最接近真值多样性。

- 核心优势：构建100类可解释原子动作词表并以全曲离散扩散规划加掩码连续补全实现结构与多样性兼顾。

- 主要短板：摘要声称感知自然度提升却仅凭FID等客观代理指标论证，未安排人工MOS或ABX且对应关系未经验证。

- 主要短板：结论仅在AIST++单一5.2小时分布上验证，未做跨数据集跨舞风泛化且R仍远低于真值42.1。

🔗 **开源资源**

- 代码相关资源：<https://github.com/oceanflowlab/AtomicDance> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 32. [以共享语义锚点统一多模态音乐生成与检索](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3607-70382889b6/)

> 英文题目：*[Meric: A Unified Framework for Multimodal Music Generation and Retrieval via Representation Space Anchoring](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3607-70382889b6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音乐检索](/audio-research-portal/papers/?concept=task.music-retrieval) → [音乐文本检索](/audio-research-portal/papers/?concept=task.music-text-retrieval)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 1.5/10 | 可复现 5.2/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3607) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2169.pdf)

👥 **作者与机构**

- Xihua Wang：Gaoling School of Artificial Intelligence, Renmin University of China
- Yinbo Wang：Gaoling School of Artificial Intelligence, Renmin University of China
- Jingchao Zhang：Gaoling School of Artificial Intelligence, Renmin University of China
- Ruihua Song：Gaoling School of Artificial Intelligence, Renmin University of China

📌 **核心摘要**

**问题与瓶颈：** 跨模态音乐生成与检索要求从文本字符串、单张图像或多帧视频等任意查询出发，产生可听音乐波形或在曲库中返回排序列表，其对应关系具有主观一对多特性，如同一段落日视频既可配忧郁钢琴也可配昂扬管弦。现有主流路线存在三处根本制约，一是端到端依赖稀缺配对数据训练，无法利用大规模无标注单模态音乐语料，导致声学质量受限，二是仅靠生成噪声隐式处理歧义，缺少显式可解释的语义多样性机制，三是将生成与检索割裂为独立模型，未共享跨模态理解，也难以用检索候选辅助长尾生成。

**核心思路与方法架构：** 与 MusFlow 等端到端条件流匹配基线相比，Meric 保留冻结多模态编码器与生成解码器，但中间插入由专用音乐语义编码器定义的连续音乐语义锚点，将跨模态理解映射与声学合成解耦并分两阶段独立训练。以 1 张图像为例，冻结的 Qwen3-VL-Embedding 模型输出 2048 维查询嵌入，27 M 参数的扩散式 Music Head 以该嵌入为条件经去噪采样得到 512 维锚嵌入。该锚嵌入再经基于扩散 Transformer 的流匹配解码器由高斯噪声经常微分方程积分解码为压缩隐变量，最后由预训练变分自编码器波形解码器重建为 10 s、44.1 kHz 时域波形。同一锚嵌入直接与离线索引的音乐锚嵌入计算余弦相似度即完成检索，生成与检索共享至锚嵌入为止的同一前向通路，无需任务分支。

**关键实验与核心代价：** 在 MelBench 视觉到音乐生成上，Meric 的 FAD MERT 变体为 1.55，低于 GVMGen 的 3.55，FAD CLAP 变体为 0.127，低于 Qwen3VL 加 AudioLDM2-L 级联的 0.408，而语义一致性评分 Sem（越高越好 ↑）为 74.7，低于 Qwen3VL 加 MusicGen 级联的 80.6。在 MusicCaps 文本到音乐生成上，Meric 的 FAD MERT 变体为 1.87，低于 MusicGen-Large 的 3.51，FAD CLAP 变体为 0.110，低于 AudioLDM2-Large 的 0.178，Sem 为 74.2，低于 AudioLDM2-Large 的 76.7。检索方面，MelBench 图像到音乐 R@10（越高越好 ↑）为 8.62%，低于 ImageBind 的 18.00%，而在 ARIA 艺术子集图像到音乐 R@1 为 0.40%，高于 ImageBind 的 0.30%，文本到音乐 ARIA R@1 为 0.83%，高于 CLAP 的 0.17%。图 2 像素显示总体 Gemini 准确率为 44.0% 最高，Unsplash 子集 Top-1 以 34.0% 领先，WikiArt 子集 Top-1 为 Meric 的 31% 最高，Gemini 为 27%，仅 Top-3 以 76% 领先。投影器消融中对比线性检索略高但 FAD 灾难性恶化，人工平均意见分听测表明 Music Head 采样 1 步显著差而 5 步以上无显著差异。多样性上真值成对余弦为 0.255，10 步为 0.223，20 步为 0.222，两者均接近而 10 步数值略近。多种子平均在自然音频上为相对 4-10% 提升，绝对仅约半个到一个多百分点，在 ARIA 上无提升。

**适用边界与深读导览：** 结论成立前提为 10 s 短片段生成、离线锚索引检索及 ARIA 艺术微调域，未覆盖长曲结构、视频时序对齐、实时交互与商业曲库部署，检索绝对召回率仍处低位，长尾检索增强生成未实证。论文仅给出项目页链接，未说明其中内容与代码、权重、数据集开源状态，不替代系统级盲听。深究流匹配与扩散目标推导可查下方方法概述公式说明，投影器权衡、编码器替换与步数多样性细节可查实验结果表格与相邻分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MelBench上FAD MERT为1.55低于GVMGen的3.55且FAD CLAP为0.127大幅领先，六个基准两类FAD变体均为最低。

- 核心优势：固定冻结Qwen3VLE下五种投影头直接对照揭示可分性保真度权衡，仅扩散头同时实现最低FAD与可比检索。

- 核心优势：以512维MuQ锚空间解耦理解映射与声学合成并分两阶段训练，同一锚嵌入共享前向通路统一生成与检索。

- 主要短板：语义一致性Sem为Gemini代理评分而无系统级人工盲听，仅100图四步数MOS且5步以上无显著差异。

- 主要短板：正文称Gemini艺术域34.0%与27.0%领先与图2像素矛盾，WikiArt Top-1实为Meric31%最高而非Gemini27%。

- 主要短板：缺优化器学习率批量硬件与完整提示词等关键训练配置，MuQ与VAE结构及隐变量规格亦未说明。

🔗 **开源资源**

- 演示资源：<https://audiofool934.github.io/meric/> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 33. [边界与身份约束下的多镜头声画联合生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3954-edf8319f65/)

> 英文题目：*[MAVIN: Multi\-Shot Audio\-Visual Generation with Customized Narrative Control](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3954-edf8319f65/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源（eccv2026\-3954）：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3954) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf)

同一论文的其他会议记录

- eccv2026\-6109（排行榜第 53 名） · [单篇解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6109-be20e09610/) · [官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6109) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3830.pdf)

👥 **作者与机构**

- Kaiqi Liu：Peking University, Beijing, China；Kling Team, Kuaishou Technology, Beijing, China
- Yunyao Mao：Kling Team, Kuaishou Technology, Beijing, China
- Ziqi Cai：Peking University, Beijing, China
- Zheng Geng：Institute of Automation, Chinese Academy of Sciences, Beijing, China
- Jing Wang：Sun Yat\-sen University, Shenzhen, China
- Qiulin Wang：Kling Team, Kuaishou Technology, Beijing, China
- Xintao Wang：Kling Team, Kuaishou Technology, Beijing, China
- Pengfei Wan：Kling Team, Kuaishou Technology, Beijing, China
- Kun Gai：Kling Team, Kuaishou Technology, Beijing, China
- Shuchen Weng：Peking University, Beijing, China
- Boxin Shi：Peking University, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 多镜头影视创作要求在 3 秒至 15 秒、24 fps、480p 分辨率、1 个至 6 个镜头的时间轴上，同步控制场景切换、人物动作和对白区间。现有片段级音视频联合生成模型只用单条全局提示词驱动全部潜变量位置，导致镜头间语义泄漏、唇形与语音错位和转场处音频断裂。纯视频多镜头模型能保持画面一致，却缺乏对多人物声音音色的时间化约束，而已有故事规划智能体又常省略语音与音效的时间戳，无法指导联合生成。

**核心思路与方法架构：** 与最接近基线 OVI 相比，MAVIN 保留双塔扩散 Transformer 与流匹配联合预测，增量在于用边界感知注意力强制时间边界、用身份感知传播绑定外观与音色、并用多智能体脚本流水线把自由文本转为层次化描述。沿一条 5 镜头太空人示例看，自由提示与可选参考图像和参考音频先经结构解析、身份对齐和叙事细化，得到全局描述、带起止时间的分镜描述和分角色外观与声音描述。视频与音频经各自 VAE 压缩为潜变量，参考音频再经音色编码器提纯并广播，与可学习身份嵌入相加后拼接到目标潜变量，送入共享文本注意力、自注意力和跨模态交叉注意力的双塔网络，经路由矩阵与身份掩码约束后由 VAE 解码器输出同步的多镜头视频与音频。

**关键实验与核心代价：** 在 1K 个手动校验样本构成的 MAVINSet 评测集上，MAVIN 的弗雷歇视频距离 (FVD) 为 231.6，低于最强可比基线 CineTrans 的 254.2，弗雷歇音频距离 (FAD) 为 6.8，低于 OVI 的 8.3，文本视频相似度 (TVS) 为 0.2471，高于 IC-LoRA 的 0.2193，词错率 (WER) 为 0.048，低于 OVI 的 0.093，唇同步分数 (Sync) 为 6.032，高于 LTX-2 的 4.365，语音时间对齐指标 (TAMS) 为 0.8104，高于 LTX-2 的 0.5343，镜头切换准确率 (STA) 为 0.9897，高于 EchoShot 的 0.6002。主观偏好试验采用 20 个样本和 25 名志愿者的二选一投票而非平均意见分，未报告 UTMOS 或 DNSMOS 等神经代理指标，MAVIN 在音视频质量、身份一致和叙事遵循上分别获得 36.8%、42.2%、66.4% 和 64.6% 的偏好，均高于各基线不足 10% 的水平。关键消融显示去掉边界路由后 STA 回落至 0.5580，TAMS 回落至 0.582，代价是论文未披露训练算力、推理时延或实时因子，无法核算部署成本。

**适用边界与深读导览：** 结论成立依赖准确的分镜边界与对白区间输入，适用范围限于 15 秒以内和最多 3 个定制角色的电影化短片，长时叙事与密集群像未被验证。论文明确承认仍需迭代提示和人工后处理，未来需更强基座与更大参数。需深究路由可见性规则、身份掩码约束与消融量级，可查阅下文方法公式与主对比及消融表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：边界感知路由与身份掩码给出显式公式与可见性约束，机制设计完整可验证。

- 核心优势：在1K校验集上FVD231.6与STA0.9897等多项指标优于OVI与LTX-2等强基线。

- 核心优势：训练与评测按原始视频严格不相交且双标注者一致性κ达0.77，基准可靠。

- 主要短板：主观偏好仅20样本25志愿者二选一投票，未报告置信区间与显著性检验。

- 主要短板：VAE与音色编码器冻结状态及损失权重未说明，训练超参与硬件时长缺失较多。

- 主要短板：未提及代码权重数据集与演示链接，亦未发现可验证官方HTTPS资源URL。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 34. [无声视频如何生成同步且语义相符的声音](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4130-c9c0a79b3d/)

> 英文题目：*[Precise Video\-to\-Audio Generation with Cross\-Modal Alignment in Latent Space](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4130-c9c0a79b3d/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4130) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4611.pdf)

👥 **作者与机构**

- Thanh V\. T\. Tran：FPT Software AI Center, Vietnam
- Ngoc\-Son Nguyen：FPT Software AI Center, Vietnam
- Luong Tran：FPT Software AI Center, Vietnam
- Long\-Khanh Pham：FPT Software AI Center, Vietnam
- Paarth Neekhara：NVIDIA Corporation, USA
- Shehzeen Hussain：NVIDIA Corporation, USA
- Van Nguyen：FPT Software AI Center, Vietnam

📌 **核心摘要**

**问题与瓶颈：** 视频到声音生成（video-to-audio, V2A）要求由无声视频与文本提示合成语义一致且时间同步的声轨。现有路线分为两支，一支将视觉特征转写为文本后调用预训练文本到音频模型，细粒度时间线索在文本瓶颈处丢失，难以还原敲击与飞溅等瞬态的起止时刻。另一支采用多阶段训练，先以回归或对比目标学习声学线索或对齐模块，再训练生成器，带来额外计算开销与延迟，且文本条件易压制视觉信息。近期联合多模态方法仍依赖外部预训练音视频对齐编码器或 onset 与能量预测器，同步能力外挂而非内建。同时 VGGSound 等数据集多为 6 词至 10 词短标签，缺乏面向声音的细粒度描述，限制语义保真。

**核心思路与方法架构：** 与最接近的联合多模态基线相比，Flowley 保留流匹配 Transformer 主干与多流融合思路，增量在于把同步约束写入注意力内部并以声音感知字幕补齐语义。视频以 8 FPS 采样并经 CLIP 逐帧编码为视觉序列，文本经 FLAN-T5 编码为至多 77 个词元，音频降采样至 16 kHz 并转为梅尔频谱，再经变分自编码器压缩为音频隐变量。5 个多流块对三路表示做联合注意力融合，10 个单流块聚焦音频主流并以可学习权重融合文本交叉注意力与视觉渐进式软掩码交叉注意力。掩码按音频与视频帧率比确定对齐中心，硬窗口外以余弦衰减核保留邻帧上下文，并随层深线性收缩为硬滑窗，全局时间步条件经自适应层归一化注入。推理从高斯噪声出发，以欧拉法 25 步积分结合 7.5 强度的分类器无关引导求解流场，再经解码与 BigVGAN 声码器重建波形。

**关键实验与核心代价：** 在 VGGSound 测试集取前 8 秒评测，Flowley 以 169M 参数在核音频距离（Kernel Audio Distance, KAD, 越低越好 ↓）上以 0.42 低于 MMAudio 的 0.57，在 Fréchet 音频距离（Fréchet Audio Distance, FAD, 越低越好 ↓）上以 7.65 低于 MMAudio 的 7.89，在 Inception 分数（Inception Score, IS, 越高越好 ↑）上以 18.25 高于 MMAudio 的 12.68，在 ImageBind 分数（ImageBind Score, IB-Score, 越高越好 ↑）上以 29.32 高于 MMAudio 的 28.09。对齐准确率（Alignment Accuracy, Align Acc, 越高越好 ↑）上 Flowley 为 89.37，低于 Frieren 的 97.13 且略低于 MMAudio 的 89.73，论文指出该指标骨干与部分基线共享视频编码器可能带来偏置。引入声音感知字幕器后，Flowley 的 KAD 从 0.42 变为 0.39，IS 从 18.25 变为 19.68，KL 散度从 1.57 变为 1.56，MMAudio 的 KAD 从 0.57 变为 0.39，FAD 从 7.89 变为 7.09。人工 A/B 偏好评测过滤低对齐、低分辨率与含人声样本后保留 30 个视频组成 180 对，由 20 名受试者各评 36 对共 720 人次，时间同步上对 MDSGen 胜率达 76%，对 MMAudio 与 Frieren 在高平局率下以微弱优势胜出，与模型指标背离，评测未使用 MOS 而以胜平负统计呈现。消融显示移除双路交叉注意力后各项指标全面回落，移除层间渐进系数后 IS 与对齐准确率下降，扩大硬窗口与衰减区则对齐准确率走低。零样本 Movie Gen Audio Bench 上 Flowley 以约 400 小时数据取得 7.74 的 IS，接近约 1M 小时数据的 Movie Gen Audio 的 8.01，加入字幕后以 8.18 反超，但语义与同步仍落后。论文未报告延迟、吞吐或显存实测，25 步积分成本未量化。

**适用边界与深读导览：** 结论成立前提为 8 秒 VGGSound 片段与 16 kHz 梅尔隐变量管线，未覆盖长视频、强噪声与开放域音乐场景，人工评测子集另过滤人声与低分辨率样本，外推至含语音与长视频受限。噪声感知提示缺失时字幕质量与音频质量均下降。项目页 https://flowley-v2a.github.io 可对照试听现象与基线差异。深究流匹配目标与掩码衰减形式可查下方方法概述，消融与零样本细节可查实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Flowley以169M参数在VGGSound上KAD 0.42、FAD 7.65、IS 18.25全面领先157M MMAudio并超越约8倍参数VinTAGe。

- 核心优势：表2六行直接消融验证双路交叉注意力与渐进掩码分工，移除层间渐进系数后IS与对齐准确率同步下降。

- 核心优势：仅约400小时数据零样本IS达7.74接近约1M小时13B模型，加入SoundCap后以8.18反超且可迁移至MMAudio。

- 主要短板：人工评测仅30个过滤后视频组成180对共720人次，未报告MOS分值与置信区间及盲测协议，无法核对主客观一致性。

- 主要短板：论文未报告延迟吞吐显存或RTF实测，欧拉法25步积分成本未量化，高效单阶段主张仅停留于口头声称。

🔗 **开源资源**

- 论文所列链接：<https://flowley-v2a.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 35. [解纠缠音频语义支撑的延迟双向对齐用于音视分割](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4151-2a5d97e112/)

> 英文题目：*[Delayed Bidirectional Alignment via Disentangled Audio Semantics for Audio\-Visual Segmentation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4151-2a5d97e112/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4151) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4692.pdf)

👥 **作者与机构**

- Jingqi Tian：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Yiheng Du：Peking University, China
- Haoji Zhang：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Yuji Wang：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Isaac Ning Lee：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Xulong Bai：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Tianrui Zhu：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Jingxuan Niu：Tsinghua Shenzhen International Graduate School, Tsinghua University, China
- Yansong Tang：Tsinghua Shenzhen International Graduate School, Tsinghua University, China

📌 **核心摘要**

**问题与瓶颈：** 音视频分割以音频波形与伴随图像或视频帧为输入，输出发声对象在像素级的掩膜，要求时间与语义同时对齐。现有主流查询式路线用可学习查询抽取音频或视觉语义，再做音频到视觉的单向对齐，音频语义落在自组织隐空间，视觉无法回过来约束噪声较大的音频表征。门控缩放与早期全层融合进一步把浅层碎片噪声带入融合，弱源语义易被淹没。根本失效是多源纠缠与模态未对齐共同导致的支配偏置，即偏向更响或更大的显著目标，而漏检或误激活共存的次要声源、小远目标与画外音。

**核心思路与方法架构：** 核心直觉是用结构化语义先验锚定解耦查询，再把双向交互推迟到深层以过滤浅层噪声。单条样本流程为 16 kHz 波形经 HTSAT 音频编码器得到音频特征，经查询生成器产生 5 个解耦查询，与由单声源片段聚类固定的原型记忆库做交叉注意力得到锚定后查询，该记忆库在训练与推理中均冻结。训练期另有一条增强分支仅供对比优化模块使用，经混响、音高偏移、动态范围压缩与音量抖动的波形增强生成对照查询并计算对比损失，不进入分割主链路。视觉侧由 MiT-B5 编码得到多尺度特征，仅在第 3 块与第 4 块执行延迟双向对齐，每级先分别做自注意力，再做音频引导过滤与视觉引导增强的双交叉注意力并经 Transformer 精炼，逐阶段同步两模态。最后由轻量解码器将音频条件化的视觉特征解码为掩膜，库锚定提供全局一致先验，对比学习拉开类间间隔，深层双向交互直击噪声与错位根因。

**关键实验与核心代价：** 评测采用像素级 Jaccard 指数 (J)、边界 F 分数 (F) 及其均值 J &F，均以官方脚本计算，未做人工听测。在 VPO 基准上，以原文指标名 J &F 为比较量尺，DDAVS 在多源子集 VPO-MS 上为 76.11，高于次优基线 DDESeg 的 74.30。在多源多实例子集 VPO-MSMI 上，DDAVS 的 J &F 为 72.84，高于次优基线 RAVS 的 69.30。在单源子集 VPO-SS 上，DDAVS 的 J &F 为 75.03，略高于 RAVS 的 74.97。组件消融在 AVS-MS3 与 AVS-Semantic 上以 J &F 从基线的 69.71 与 48.63 变为全模型的 76.01 与 52.94，其中对比学习模块在推理时不增加开销。最显著代价是容量与计算小幅上升，全模型参数量为 150.29M，FLOPs 为 85.72G，较基线的 83.56G 仅增加 2.16G，训练在 8 张 NVIDIA RTX 4090 GPU 上完成。

**适用边界与深读导览：** 上述结论成立前提是基准内的已知类别与清晰界定的多源条件，依赖由单声源片段聚类构建的封闭原型库，未覆盖开放词汇、跨域未知声与流式实时部署，也未验证强混响与严重遮挡下的退化。欲深究原型库构建与查询锚定可查方法概述中音频查询模块，欲核对延迟双向注意力公式与注入位置可查对齐模块与注入块消融。欲核对库外鲁棒性与主干泛化可查实验结果中对应消融与表征分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AVSBench与VPO全部单源、多源及语义子集上以J&F全面超越最强基线且数值可核对。

- 核心优势：直接组件消融量化AQM、COM与AVAM各自增益且对比学习不增加推理开销。

- 核心优势：注入块位置、库外移除比例与主干组合等多维消融一致支撑深层延迟对齐结论。

- 主要短板：评测仅有像素J与F而无置信区间或显著性检验且查询数曲线缺可核对数值。

- 主要短板：效率仅报告参数与FLOPs而正文无FPS或延迟实测且未验证流式实时部署。

- 主要短板：分割损失权重、训练步数、温度与解码器结构等关键复现配置缺失较多。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 36. [浅层并行三模态注意力如何回答音乐视听问题](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4713-755e58209e/)

> 英文题目：*[Q\-TriM: Question\-Guided Tri\-Modal Attention for Audio–Visual Question Answering](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4713-755e58209e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.7/10 | 技术严谨 6.9/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4713) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7145.pdf)

👥 **作者与机构**

- SungHun Kim：Dept\. of Computer Science and Engineering, Korea University, Seoul, South Korea
- Seung Baek：Dept\. of Computer Science and Engineering, Korea University, Seoul, South Korea

📌 **核心摘要**

**问题与瓶颈：** 音视频问答（Audio-Visual Question Answering, AVQA）以自然语言问题文本、同步视频流与音频流为输入，以答案类别为输出，需要在时间与空间上联合定位与问题相关的证据。主流路线将文本、视频与音频的自注意力与交叉注意力（Cross Attention, CA）深层堆叠，每次注意力仅实现查询与单一键值源的两模态交互，协调三模态往往需要多阶段串行融合。逐层抽象压缩在保留关键信息的同时会丢弃细微跨模态线索，先处理模态的证据在深层不可用，误差随层数累积，在长尾与分布外问句下更为明显。

**核心思路与方法架构：** 与最近基线 QA-TIGER 使用 4 个串行交叉注意力块不同，Q-TriM 保留标准交叉注意力，新增查询、键与值分属不同模态的三模态注意力（Tri-Modal Attention, TMA），以单阶段四路并行融合替代深层堆叠。单条样本沿如下链路流动：问题编码为单个 CLIP 句子向量 t，视频按每 2 秒切分为 T 个片段并提取帧级全局向量与每帧 P = 256 个切块词元，音频以 ImageBind 提取帧对齐向量，共同映射至 D = 1024 维公共空间；问句引导的词元过滤以点积打分保留 K = P / 2 个切块并经直通估计器（straight-through estimator, STE）保持可训练，再对各流做自注意力精炼；融合阶段并行计算 Attn(t, Vp, Vp)、Attn(t, A, A)、Attn(t, A, Vp) 与 Attn(t, V, A)，经条件调制与问句门控加权后拼接推理分类。论文未说明 CLIP 与 ImageBind 编码器是否冻结更新，也未声明流式或实时约束，该并行设计直接在单层内建模三路交互以缓解深层信息丢失。

**关键实验与核心代价：** 在 MUSIC-AVQA-R 测试集上以总体准确率 70.89% 高于 QA-TIGER 的 67.99%，其中音频问答计数头尾类别分别为 85.68% 与 76.12%，视觉问答局部定位头尾类别分别为 89.45% 与 78.95%，音视频问答计数头尾类别分别为 81.43% 与 44.21%。在 MUSIC-AVQA 测试集上以总体准确率 77.68% 高于 QA-TIGER 的 77.62%，其中视觉问答平均为 85.76% 与音视频问答平均为 73.78%，音频问答平均为 77.84%。在 MUSIC-AVQA-v2.0 偏置训练下，偏置测试以 78.40% 高于 QA-TIGER 的 76.93%，均衡测试以 75.31% 高于 QA-TIGER 的 73.91%；均衡训练下偏置测试以 76.92% 保持最优，均衡测试以 76.29% 小幅落后。本工作为分类准确率评测，无人工主观平均意见分听测，也不涉及 UTMOS 与 DNSMOS 等神经代理指标。主导收益来自三模态与混合设计，去掉全部模块降至 66.96%，去掉三模态注意力降至 68.92%，去掉模态混合降至 67.85%。保留比 0.5 最优而仅保留 10% 切块仍达 70.11%，但论文未提供延迟、吞吐与显存等可核对成本实测。

**适用边界与深读导览：** 结论成立于音乐演出场景与官方划分下的分类准确率，覆盖 22 类乐器与合奏及长尾分布外测试，未验证开放域、强噪声、长时记忆与部署延迟。论文给出代码仓库链接，但本次探测仅见文档框架、未检出代码与权重文件，不可对照复现。欲深究条件相似度分数推导与门控混合细节，可查阅下方方法概述和架构，欲核对跨基准对比与消融退化，可查阅实验结果中两张汇总表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以条件相似度分数统一推导标准交叉注意力与查询键值分属三模态的新算子，并以单阶段四路并行融合替代深层串行堆叠。

- 核心优势：在MUSIC-AVQA-R以70.89%超越QA-TIGER的67.99%并在v2.0偏置训练两测最优，且去掉三模态与混合分别降至68.92%与67.85%的直接消融支撑。

- 主要短板：MUSIC-AVQA总体仅从77.62%微增至77.68%且均衡训练均衡测试以76.29%落后，无置信区间与显著性检验，增益边界不均。

- 主要短板：未披露初始学习率批量大小总轮数等关键训练配置，且编码器冻结状态与切块投影统一细节不明，复现信息缺失较多。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Sunghun95/Q-TriM> — 链接可访问（HTTP 200）；仓库仅见文档框架（未检出代码/权重文件）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 37. [长片视频如何转写为带时间戳的分场剧本](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6045-09aa22b0be/)

> 英文题目：*[OmniScript: Towards Audio\-Visual Script Generation for Long\-Form Cinematic Video](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6045-09aa22b0be/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：模型报告

会议来源（eccv2026\-6045）：[官方记录](https://eccv.ecva.net/virtual/2026/oral/6045) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf)

同一论文的其他会议记录

- eccv2026\-5312（排行榜第 51 名） · [单篇解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5312-5f75283223/) · [官方记录](https://eccv.ecva.net/virtual/2026/poster/5312) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf)

👥 **作者与机构**

- JUNFU PU：ARC Lab, Tencent, China
- Yuxin Chen：ARC Lab, Tencent, China
- Teng Wang：ARC Lab, Tencent, China
- Ying Shan：ARC Lab, Tencent, China

📌 **核心摘要**

**问题与瓶颈：** 本文研究长片影视视频到剧本任务，输入为数分钟至数十分钟未剪辑影视视频，含画面、语音、音效与背景音乐，输出为 JSON 式三级结构，覆盖视频级标题描述与人物表、场景级地点与日夜等粗时间属性、事件级时间戳与人物身份及对话、动作、表情与音频线索字段。现有短视频描述与问答难以处理多场景切换、人物重识别与长程叙事连贯，宏观情节分析缺乏细粒度时间锚点，结构化标注又难以形成可读连贯叙事。训练侧密集多模态标注极度耗时导致数据稀缺，评测侧开放词表长结构生成存在层次依赖与语义保真度量难题，推理侧自回归长度爆炸，原文称 2 分钟片段约需 4,000 个词元，随时长增长成本急剧上升。

**核心思路与方法架构：** 与 TimeChat-Captioner 等将动作意图与对话纠缠于粗段落的做法相比，本文增量在于严格时间对齐的音频支路、多层注入的听视觉融合与显式叙事推理脚手架，保留 Qwen3-VL 的视觉语言推理先验。单条样本沿视频帧与原始音频并行进入视觉编码器与 Whisper large-v3 音频编码器，在同一时间戳配对为表征对，每对经投影后通过 AV-DeepStack 模块在多个大语言模型层以残差多模态适配反复交互，而非仅在输入端拼接。解码器先生成情节推进概要与人物关系状态的思维链，再由粗到细先定场景上下文后按序输出带时间戳的事件字段，从而约束隐式说话轮次、画外音与人物关系歧义。训练分模态对齐、多模态预训练、思维链监督微调与 GRPO 强化学习四段推进，模态对齐仅更新音频投影并冻结 Whisper 编码器、视觉编码器与大语言模型，整体按离线整段推理设计，未声称流式或严格因果约束。

**关键实验与核心代价：** 在自建基准 200 个 5 分钟片段事件级评测中，本文 8B 模型总体 F1 为 37.7，tIoU@0.1 为 69.3，高于 Qwen3VL-235B-A22B 的 33.0 和 62.0，对话 72.2 高于 Gemini-3-pro 的 68.8 和 Seed-2.0-pro 的 68.1，但总体低于 Gemini-3-pro 的 38.9、Seed-2.0-pro 的 40.9、Gemini-2.5-pro 的 42.9 与 Gemini-2.5-flash 的 43.6，定位低于 Gemini-2.5-flash 的 74.3 与 Gemini-2.5-pro 的 73.4，呈现参数高效但未全面领先。场景级总体 F1 为 52.4，低于 Qwen3VL-235B-A22B 的 53.4 与多数专有模型的 55.1 至 57.2，仅与 Gemini-2.5-flash 的 52.3 相当，tIoU@0.1 为 74.6，高于 Qwen3VL-235B-A22B 的 72.8，但低于 Seed-2.0-pro 的 75.5 与 Gemini-3-pro 的 75.3。消融显示引入思维链后总体从 35.3 变为 37.0，对话从 68.2 变为 71.0，再经分段奖励达到 37.7，优于全局奖励的 37.0。代价是音频线索仅 11.6，环境与情绪等细粒度字段普遍偏低，评测依赖大语言模型语义相似度而无人工主观对照，原文未披露推理时延与吞吐实测。

**适用边界与深读导览：** 结论成立前提是中英双语影视与竖屏短剧叙事，评测覆盖 10 部作品共 19.9 小时，分解为 1.4K 个场景与 16.8K 个事件，平均每分钟 14.1 个事件，再切分为 200 个 5 分钟至 25 个 30 分钟片段，未覆盖数小时长片、非影视领域与多语种泛化，细粒度音频线索与边界敏感定位仍不可靠，不宜直接视为部署级日志工具。代码已给出 GitHub 链接，但模型权重、训练数据与基准获取方式及许可均未说明，深究配对对齐与分层注入公式、思维链构造与分段奖励匹配逻辑可查阅下方方法概述和架构与实验结果章节的对应表格与消融说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：8B模型事件总体37.7与定位69.3大幅超越235B开源模型的33.0和62.0，对话72.2超越部分专有模型，参数效率证据扎实。

- 核心优势：时间戳级配对表征与AV-DeepStack多层残差注入及先情节概要后事件字段的粗到细思维链解码设计完整可核对。

- 核心优势：思维链总体35.3升至37.0、分段奖励37.7优于全局37.0及音频注入对话提升16.2的直接消融链条完整。

- 主要短板：音频线索仅11.6远低于Gemini-2.5-flash的22.8，环境41.9与情绪49.5偏低，细粒度听视觉融合仍未解决。

- 主要短板：训练与思考数据经Gemini与DeepSeek蒸馏且评测语义字段同样依赖大语言模型打分，缺乏人工对照与统计检验。

- 主要短板：第6.1节误写三段实际四段且表3的11.12与表5的11.1精度口径不一致，存在表文瑕疵。

🔗 **开源资源**

- 代码相关资源：<https://github.com/TencentARC/OmniScript> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 38. [实时流式生成兼顾长时一致与意图动作的数字人框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3402-c8f3f41e92/)

> 英文题目：*[InteractiveAvatar: Real\-Time Streaming Video Generation for Consistent and Intent\-Aware Avatars](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3402-c8f3f41e92/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 6.2/10 | 清晰度 6.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3402) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1287.pdf)

👥 **作者与机构**

- Quanyue Song：机构信息未能从会议 PDF 纯文本可靠映射
- Yishan He：机构信息未能从会议 PDF 纯文本可靠映射
- Guo Zhi：机构信息未能从会议 PDF 纯文本可靠映射
- yanfei zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Shihao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Zhixiang He：机构信息未能从会议 PDF 纯文本可靠映射
- Chi Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Caigui Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Xuelong Li：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 论文处理音频驱动的人像视频生成，输入为一张参考人像图与用户语音，输出为与语音口型同步且身份与场景连续的视频流。现有实时流式方法多采用因果注意力，仅能看到邻近已生成块与参考图，当生成内容逐渐偏离初始参考时块间误差累积，形成长时间漂移与身份物体变形。另一条主流路线用大语言模型生成回复语音再驱动嘴部，并依赖音频与动作的粗粒度关联产生手势，缺少对用户意图的显式建模，难以生成看手表报时或怀抱介绍猫等细粒度意图对齐动作。

**核心思路与方法架构：** 与最接近的流式自回归扩散基线相比，实质增量是保留 Wan 2.2 5B 扩散主干与少步蒸馏的同时，增加可压缩的长短视觉记忆与由大语言模型驱动的推理反应控制。沿一条样本追踪，参考图经因果三维变分自编码器编码为隐变量，用户语音经语音识别转写为文本后送入大语言模型，模型同时输出动作提示与回复音频对应的稳定态提示，在回复音频播放期间扩散模型以动作提示加音频为条件合成嘴部与身体过渡，音频结束后切换为空音频加稳定态提示并保持静置。短时记忆以先进先出队列保存最近约 5 s 的压缩 token 以保证局部连贯，长时记忆保存固定容量 N 个全局代表 token，二者拼接为统一历史条件注入扩散变换器，推理时用语义多样性准则动态挑选关键帧，训练与推理均在流式块生成与键值缓存复用约束下运行。

**关键实验与核心代价：** 在自建的 500 个视频交互测试集上，于 H100 GPU 对比 7 个开源基线，本文方法对象级时间一致性 OBJ 为 85.2，高于 OmniAvatar 的 82.8、WanS2V 的 82.6 与 LiveAvatar 的 76.9，文本视频对齐 TV 为 25.93，高于 LiveAvatar 的 25.78，身份保持 ID 为 4.51，低于 LiveAvatar 的 4.53，唇音同步 SynC 为 4.86，低于 OmniAvatar 的 4.94 与 LiveAvatar 的 4.91，同步距离 SynD 为 7.91，优于 LiveAvatar 的 8.17 但次于 OmniAvatar 的 7.87，帧率 FPS 为 26.68，高于 LiveAvatar 的 21.94。帧级真实度 FID 为 80.2 与时空一致性 FVD 为 701.4，均非最优，最优为 HYAvatar 的 76.5 与 632.6，IQA 为 3.87 与 ASE 为 3.89 同样非最优。论文未提供人工主观 MOS 听测，仅用 Q-align 与美学分、FID 与 FVD、Gemini 判定的 OBJ、DINOv3 判定的 ID 与 VideoCLIP-XL v2 判定的 TV 等客观与模型代理指标评估。主导代价来自记忆与蒸馏，去除整个长短记忆后 OBJ 从 85.2 变为 78.4 而 FPS 从 26.68 变为 30.04，去除蒸馏后 FPS 从 26.68 变为 1.27 且无法完成长视频生成，端到端首帧时延约 2.6 s，其中扩散变换器约 450 ms、变分自编码器解码约 50 ms、大语言模型音频回复约 1600 ms、其余开销约 450 ms。

**适用边界与深读导览：** 结论成立前提是外观与动作偏离参考图幅度有限且记忆容量足以覆盖关键场景，作者承认长视频或大幅运动下早期隐变量被丢弃会导致退化与物体消失，首帧不存在的物体被指令提及时可能突兀出现。未覆盖场景包括大幅离身运动、复杂多物体交互与低延迟口语打断，部署仍受 H100 GPU 与大语言模型时延主导。欲深究压缩重建目标与动态选帧冗余度公式可查下方方法概述和架构，欲核对主对比与消融数值可查实验结果两表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在500视频交互集上OBJ达85.2与TV达25.93及FPS达26.68均居同表最高，速度优势可核对。

- 核心优势：直接消融覆盖长时记忆、动态选帧、状态循环、缓存切换与蒸馏，去除整体记忆后OBJ从85.2降至78.4因果明确。

- 核心优势：给出H100端到端首帧约2.6秒的DiT约450毫秒与LLM约1600毫秒等分项耗时及键值缓存流水线细节。

- 主要短板：未安排人工主观MOS或CMOS听测，交互自然度仅由Q-align与Gemini判定的OBJ等客观与模型代理指标间接反映。

- 主要短板：大语言模型具体版本与参数冻结边界及ASR型号未说明，公式8排版截断致完整求和与损失权重未披露。

- 主要短板：自建500视频对话集与三百万片段中自有部分未公开，长视频大幅运动下早期隐变量丢弃致退化限制公平核查。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 39. [三层一致性如何让说话人检测扛住噪声与遮挡](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4432-cbf39e43cc/)

> 英文题目：*[C3ASD: Multi\-Level Consistency\-Driven Representation Learning for Robust Active Speaker Detection](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4432-cbf39e43cc/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.4/10 | 技术严谨 7.1/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 6.3/10 | 开源 3.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4432) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5877.pdf)

👥 **作者与机构**

- Jin Hong：机构信息未能从会议 PDF 纯文本可靠映射
- Jisoo Park：机构信息未能从会议 PDF 纯文本可靠映射
- Junseok Kwon：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 可见活跃说话人检测（Active Speaker Detection， ASD）输入为可见人脸视频片段与同步语音，输出为逐帧是否说话的二分类标签。主流音频视觉融合多用相加或拼接后接分类目标优化，未显式约束两路表示应满足的关系，因而学到按模态聚类的脆弱捷径。当音频被 babble、音乐或环境噪声污染，或视觉出现遮挡、像素化与模糊时，损坏模态的嵌入漂移易越过决策边界，而另一模态无法锚定融合表示，导致性能大幅下降。

**核心思路与方法架构：** 与最接近基线轻量模型 Light-ASD 的实质增量是保留双编码器与相加融合及双向门控循环单元（Bidirectional GRU， BGRU）主体，仅增加三个训练期一致性损失与一个轻量音频分类头。模型取 T 个 112 × 112 灰度人脸裁剪与对应 4T 帧 13 维梅尔频率倒谱系数（Mel-Frequency Cepstral Coefficients， MFCC），分别编码为 T × 128 音频嵌入与视觉嵌入，相加得到融合嵌入后经共享权重的 BGRU 与全连接层输出二元对数几率。嵌入级模态间损失仅在说话帧最大化余弦相似度以实现方向对齐，序列级模态内损失在同一说话轨迹内做有监督对比以拉大说话与非说话簇间隔，预测级损失以高置信融合预测为教师蒸馏单模态预测，全部参数端到端更新且无冻结主干，双向建模隐含需要完整上下文，论文未主张流式或实时运行。

**关键实验与核心代价：** 在 AVA-ActiveSpeaker 验证集上，本文方法平均精度均值（mean Average Precision， mAP）为 93.8%，高于复现的 Light-ASD 的 93.6%，在 WASD 野外集上为 86.1%，高于 Light-ASD 的 85.3% 与 ADENet 的 85.6%。仅测试时加损坏且训练不用损坏数据的条件下，MUSAN 三类噪声 Babble、Music、Natural 平均 mAP 为 91.0%、90.5% 与 90.9%，分别高于 Light-ASD 的 90.7%、90.0% 与 90.4%，DEMAND 八环境平均为 90.7%，高于 Light-ASD 的 90.2%，视觉物体遮挡加噪声为 78.90%，高于 Light-ASD 的 76.86%，像素化为 93.47%，高于 Light-ASD 的 93.15%。主导收益来自三损失互补，干净集消融从基线 93.61% 提升至全组合 93.80%，而参数量与计算量保持 1.02M 与 0.62G 不变，代价是干净集绝对增益较小，鲁棒增益主要体现在重损坏与联合损坏条件。

**适用边界与深读导览：** 结论成立前提是说话帧音频与口唇运动确有同源对应、同一轨迹内身份一致、高置信教师预测更可靠，未覆盖训练分布外语种、大幅头部运动或端侧部署失效分析，附录提及随附训练评测代码与演示视频文件夹但输入未提供可核对网址。欲深究方向对齐梯度、对比损失与 Fisher 判别比的联系及置信掩膜风险分解，可查阅下方方法概述和架构与实验结果及附录理论部分对应说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在保留轻量双编码器与相加融合及共享BGRU基础上增加三级互补一致性损失并给出梯度与判别比理论分析，推理零增量。

- 核心优势：在AVA干净集、WASD零微调及MUSAN、DEMAND与视觉联合损坏下系统性超越复现Light-ASD，并在附录跨主干验证架构无关性。

- 主要短板：未报告显著性检验与置信区间，干净集0.19%量级提升稳定性难判断且缺少损坏条件下鲁棒专用基线对比。

- 主要短板：主文配对距离0.67到0.13与附录四配置下0.276到0.104量级不同且原文未解释投影口径，存在表文口径矛盾。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 40. [统一视频音频生成与编辑的联合建模](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4518-503cdc9739/)

> 英文题目：*[JoVA: Unified Multimodal Learning for Joint Video\-Audio Generation and Editing](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4518-503cdc9739/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音编辑](/audio-research-portal/papers/?concept=task.speech-editing)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 1.5/10 | 可复现 5.9/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4518) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6308.pdf)

👥 **作者与机构**

- Xiaohu Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyang He：机构信息未能从会议 PDF 纯文本可靠映射
- Hao Zhou：机构信息未能从会议 PDF 纯文本可靠映射
- Qiangpeng Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Min Zheng：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Han：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 该工作处理文本提示与编辑指令到同步视频与音频的映射，输入包含文本、参考图像或参考视频帧以及参考音频，输出为时间对齐的视频帧序列与音频波形。现有主流路线将视频生成、联合视频音频生成、视频编辑与唇形同步拆分为独立模型，或在双分支结构中以外加交叉注意力完成模态融合。这类新增对齐层往往只在远小于视频主干的跨模态语料上训练，容易扰动预训练视觉先验并增加系统复杂度。若直接拼接参考视频词元，序列长度会急剧膨胀，而口部区域仅占画面约 2.3%，缺乏针对性监督时难以学到精细唇音对齐。

**核心思路与方法架构：** 与最接近的双分支交叉注意力基线相比，JoVA 保留预训练视频主干并复制其参数初始化音频分支，取消新增跨模态对齐模块，改为将视频、音频与文本词元拼接后送入同一联合自注意力直接交互。对一条含说话人的样本，文本指令经 T5-XXL 与 Qwen2.5-32B 编码，目标视频经 Wan2.1 VAE 压缩，目标音频经 MMAudio VAE 压缩为频谱潜变量，参考视觉经 Video VAE 编码后与加噪目标潜变量及二值掩码沿通道拼接并经投影层融合，参考音频潜变量因长度不足视频词元长度的 1% 而直接按词元拼接，时间维度以同步旋转位置编码对齐。训练以视频与音频流匹配损失约束整体速度场，并以口部掩码约束的流匹配损失加强唇区，权重在含人声数据取 5.0 而在自然场景取 0，推理对视频与音频均使用 10.0 的无分类器引导权重，论文未说明流式或实时约束，按描述为离线整段生成。

**关键实验与核心代价：** 在自建的 JoVABench-Gen 上，JoVA 的唇同步置信度 LSE-C 为 6.70，高于 Ovi 的 6.41 与音频驱动的 Wan-S2V 的 6.43，运动幅度 MS 为 0.97，高于 Ovi 的 0.94，美学分数 AS 为 0.48，高于 Ovi 的 0.41 与 UniAVGen 的 0.44，生产质量 PQ 为 6.49，高于 UniAVGen 的 6.30，内容欣赏 CE 为 5.40，高于 UniAVGen 的 5.32，但分布距离 FD 为 0.67，高于 LTX-2 的 0.64，因 FD 越低越好故并未领先，身份一致性 ID 为 0.78，低于 UniVerse-1 的 0.82。在 Verse-Bench 的 600 个图文提示上，JoVA 的词错率（WER，越低越好 ↓）为 0.11，低于 Ovi 的 0.12，去同步误差 DeSync 为 0.16，低于 Ovi 的 0.49，LSE-C 为 6.65，高于 Ovi 的 6.61。在 JoVABench-Edit 上 JoVA 的 LSE-C 为 5.88，高于 Ditto 加 Wav2Lip 的 5.85，LSE-D 为 1.66，低于 OmniVideo 加 Wav2Lip 的 1.75。口部损失消融显示 LSE-C 从权重 0.0 时的 1.39 变为权重 2.0 时的 6.53，在权重 5.0 时为 6.70，在权重 8.0 时回落为 6.65，而 WER 与 PQ 保持稳定。融合方式对比中联合自注意力 LSE-C 为 6.70，高于序列式交叉注意力的 6.51 与无线性层的并行交叉注意力的 6.57，带线性适配的并行交叉注意力仅为 1.59。评测均为客观指标与神经代理美学分数，未见人工主观 MOS 听测，训练与推理时延与显存代价原文未披露。

**适用边界与深读导览：** 结论在人类说话场景与高质量视频音频文本配对条件下成立，依赖口部关键点检测与唇同步过滤，自然场景仅以环境声纯度过滤作保证。作者承认快速手部运动仍会出现手指伪影，富文本背景的文字在指令编辑中难以保持，通用场景的联合音视频编辑因缺乏配对数据而未覆盖，框架本身可随数据扩展。项目页提供生成视频结果，可对照波形与识别转写观察同步现象。需深究联合注意力公式、通道条件与口部损失实现及消融细节，可查阅下方长文对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：联合自注意力在相同容量数据下LSE-C达6.70，全面领先三种交叉注意力对照且WER、PQ、ID均不差于对照。

- 核心优势：口部权重从0.0到2.0时LSE-C从1.39跃升至6.53，在5.0达6.70而WER与PQ保持稳定，因果证据扎实。

- 核心优势：Verse-Bench600外域集上DeSync为0.16远低于Ovi的0.49，FD、KL、CS、CE、MS全面领先且WER保持优势。

- 主要短板：全部结论依赖客观指标与神经代理美学分数，未见人工MOS听测人数、样本量与置信区间，主客观一致性无法判断。

- 主要短板：原文称FD最佳0.67但同表LTX-2为0.64更优，并存在列错位与图注数值错位，最优表述需谨慎解读。

- 主要短板：论文未说明流式实时约束且未披露训练推理时延与显存代价，按描述为离线整段生成，无实测部署证据。

🔗 **开源资源**

- 演示资源：<https://visual-ai.github.io/jova> → <https://visual-ai.github.io/jova/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 41. [动作语音音效如何走向同步的音视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4601-c5f3e4fe16/)

> 英文题目：*[Unison: Harmonizing Motion, Speech, and Sound for Human\-Centric Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4601-c5f3e4fe16/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.7/10 | 清晰度 5.4/10 | 影响力 6.2/10 | 开源 3.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4601) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6636.pdf)

👥 **作者与机构**

- Shihao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Jiaxu Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Quanyue Song：机构信息未能从会议 PDF 纯文本可靠映射
- Shansong Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Guo Zhi：机构信息未能从会议 PDF 纯文本可靠映射
- Xiao\-Lei Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chi Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Xuelong Li：机构信息未能从会议 PDF 纯文本可靠映射
- Zhigang Tu：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 输入为描述性标题文本 κ 与转写文本 τ 及其平均池化语义向量 ca 与 cs，输出为 25 FPS 视频 ν 与包含语音和环境音效的音频 α，任务要求唇动、手势与声学事件在时间轴上对齐且语音不掩盖环境声。现有联合音视频生成多依赖隐式帧级交叉注意力，训练时缺乏显式同步目标，视频与音频分支使用相同去噪时刻，难以利用模态间不对称信息。论文指出两类失效因果，一是同一音频流内结构化语音在感知上掩蔽瞬态环境声，二是运动与音频仅靠架构交互而无训练期强制对应，导致口型、手势与声音起始点漂移。

**核心思路与方法架构：** 与最接近的细粒度交叉注意力基线相比，Unison 保留 Wan2.2-5B 视频分支与 MMAudio 音频分支的双分支加帧级双向交叉注意力，增量在于音频侧增加语音音效双流解耦与语义门控重组，训练侧增加去噪时刻解耦的双向强制与三阶段渐进课程。以街头艺人边弹吉他边演唱样本为例，标题与转写经 T5 与 Zipformer 等编码后，视频分支 29 层与音频分支 23 层以视频与音频隐变量互为查询交换信息，1 秒对应 25 帧视频与时间对齐的语音隐序列 hsp 和音效隐序列 hsfx，共享旋转位置编码时间索引并以可学习模态偏置区分双流。音频分支冻结与更新边界明确，联合训练时视频骨干冻结，仅优化音频分支与融合模块，推理采用 50 步流匹配采样与无分类器引导，离线生成整段音视频。

**关键实验与核心代价：** 在 1000 个 held-out 样本组成的 T2AV 与 TI2AV 评测上，论文报告 Unison 在感知质量与内容有用性等音频保真指标及词错率上领先最强可比基线，视觉纹理上 LTX-2 凭借约 4 倍参数的 19B 骨干略占优。组件消融显示完整模型感知质量 (Perceptual Quality, PQ ↑) 为 6.34，高于去除语义引导协调策略时的 6.12，同步指标去同步分数 (DeSync score, DS ↓) 为 0.08，优于去除跨模态强制时的 0.19，唇音同步指标 LSE-C (↑) 为 3.30，高于去除跨模态强制时的 3.02。40 样本乘 25 人的用户平均名次投票中，语音音效和谐度 Unison 为 1.55 优于 LTX-2 的 1.95，Gemini 一致性为 1.68 优于 LTX-2 的 2.05，而唇同步 1.86 次于 LTX-2 的 1.74，运动音频对齐 1.92 次于 LTX-2 的 1.89，呈两项第一与两项第二格局。人工排序与 Audiobox 美学等神经代理指标总体同向，但代理指标不能替代人工听测，且训练需 16 张 H100 且未报告延迟与吞吐实测。

**适用边界与深读导览：** 结论成立依赖于以人为中心且含清晰可见人脸的场景，因数据管线用唇部过滤算子加 SyncNet 只在人脸框内校验同步并过滤不同步片段与画外音，遮挡人脸、多人重叠与强混响等条件未单独验证。未覆盖实时流式部署与终端成本，19B 级基线的视觉纹理优势仍存在。原论文作者在 User Study 段关于运动音频对齐最高的表述与 Table 4 中 1.92 次于 1.89 的数值存在出入，应以表格为准。欲深究双流交互合并分裂循环与方向感知加权目标可查阅下文方法概述中对应公式与消融表，门控随层深与去噪进程的极化行为可对照门控分析与消融数值理解。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留Wan2.2-5B视频分支与MMAudio音频分支并新增语音音效双流解耦与语义门控重组机制完整可验证。

- 核心优势：完整模型与四个去除变体的直接消融显示PQ从6.34降至6.12与DS从0.08升至0.19功能互补明确。

- 核心优势：40样本乘25人共1000票用户排序在语音音效和谐度1.55与Gemini一致性1.68两列居首。

- 主要短板：原论文作者在User Study段称运动音频对齐最高与Table 4中1.92次于LTX-2的1.89居第二存在表文出入。

- 主要短板：评测未报告统计显著性且用户研究缺置信区间与盲测协议，Gemini标注可能引入代理偏差。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 42. [从相对偏好到绝对分值：面向生成式音视频同步的无参考评估](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4882-d7027b4fe7/)

> 英文题目：*[Beyond Time Shifts: Adapting Omni\-LLM as a Reference\-Free Evaluator for Generative Audio\-Visual Models](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4882-d7027b4fe7/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation) → [音画同步](/audio-research-portal/papers/?concept=task.av-synchronization)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4882) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7843.pdf)

👥 **作者与机构**

- Yijie Qian：Zhejiang University, Hangzhou, China；IROOTECH TECHNOLOGY, China
- Juncheng Wang：The Hong Kong Polytechnic University, Hong Kong, China
- Chao Xu：IROOTECH TECHNOLOGY, China；Wolf 1069 b Lab, Sany Group, China
- Huihan Wang：The Hong Kong Polytechnic University, Hong Kong, China
- Yuxiang Feng：Zhejiang University, Hangzhou, China
- Yang Liu：IROOTECH TECHNOLOGY, China；Wolf 1069 b Lab, Sany Group, China
- Baigui Sun：IROOTECH TECHNOLOGY, China；Wolf 1069 b Lab, Sany Group, China
- Yong Liu：Zhejiang University, Hangzhou, China
- Shujun Wang：The Hong Kong Polytechnic University, Hong Kong, China

📌 **核心摘要**

**问题与瓶颈：** 输入为一段真实视觉流 v 与一段生成音频 a，输出为刻画两者因果语义同步程度的连续标量。现有 SyncNet、PEAVS、AlignNet、AV-Align 与对比相似度路线隐含结构正确假设，只把同步归结为整体时间偏移或稀疏瞬态事件匹配。当生成输出出现语义幻觉、非对称缺失与时间弥散事件时，例如塑料杯落地配玻璃碎裂声、可视狗吠缺失对应音频、流水声调未随液面变化，这类方法仍做低层信号相关，无法判断视觉事件是否应产生物理一致的声音。

**核心思路与方法架构：** 与最接近的离散文本打分 LLM-as-Judge 基线的实质增量是彻底绕开词表解码，从隐变量流形直接回归标量，并以成对偏好蒸馏出跨锚点可比的绝对尺度，再以强化学习约束全局列表拓扑。沿单条样本看，5 s 时长、140×140 分辨率、12 FPS 帧率的视频与候选音频一同送入 Qwen2.5-Omni-3B 骨干，模型在多模态上下文中输出持久推理标记 [SCORE]，其末层隐表示 hscore 经专用 MLP 投影为标量 s，推理时无需参考音频即可独立打分。训练分两阶段，先以 Bradley-Terry-Luce 目标优化相对 margins 并按胜率聚合的全局排序距离组织课程，再把确定性输出重参数化为高斯策略均值做列表探索，直接优化整个候选分布的结构一致性。

**关键实验与核心代价：** 在 SynthSync 基准上，本文完整方法 NDCG 为 0.9435，高于最强可比基线 JavisScore 的 0.9284；Pair Acc 为 72.38，高于 JavisScore 的 69.36；Top-1 Acc 为 61.40，高于 VQ-Insight 的 52.80；Kendall τ 为 0.4899，高于去强化版本的 0.4515。同一表内 Bottom-1 Acc 为 55.00，低于 VQ-Insight 的 62.80，是唯一未领先的列，原文亦承认该点。真值来自专家成对比较，未采用 MOS 或 UTMOS、DNSMOS、NISQA 等代理指标，也未报告人工 MOS 听测。关键消融显示连续排序明显优于回归与文本解码，对偶奖励兼顾局部与全局，而纯列表奖励使 Kendall τ 下降 5.5% 并拖累成对精度，中间探索方差取得探索与稳定的平衡，但强化后训练带来额外采样与优化开销。

**适用边界与深读导览：** 结论成立前提是固定视觉锚点下的 V2A 生成失败分布、专家相对判断可传递为全局序，以及 5 s 短片段评估设置，未覆盖长时叙事、实时流式部署与端侧成本，也未验证训练域外物理场景的稳定性。欲深究连续头设计、课程采样与 R-GRPO 目标推导可查阅下文方法概述与架构对应公式说明，欲核对主榜单、分数表示消融与奖励消融可查阅下文实验结果两张精选表格及对图 3 与图 5 的辨析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以[SCORE]隐表示经MLP直接回归标量绕开离散词表量化，经课程化BTL诱导跨锚点绝对尺度再以R-GRPO优化列表拓扑，设计完整可验证。

- 核心优势：在SynthSync上NDCG达0.9435与Pair Acc达72.38，六列领先JavisScore等强基线，且分数表示与对偶奖励消融因果链条明确。

- 核心优势：以10个V2A模型真实失败构建约306K条专家成对偏好真值，并以Best-of-N跨指标非对角领先与SyncBench六模型榜单支撑因果同步主张。

- 主要短板：复合排序奖励完整公式与硬件训练细节置于未随文附录，20人三组标注未报告组间一致性与传递性检验，复现链条存在断裂。

- 主要短板：Bottom-1 Acc仅55.00低于VQ-Insight的62.80，且SyncBench仅185条提示覆盖6个模型，极端识别与开放域代表性明显不足。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 43. [单文本提示生成双人互动音视频对话的 CHAT 框架解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4941-31db152bf8/)

> 英文题目：*[Conversational Human Audio\-visual Talking Dialogue Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4941-31db152bf8/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4941) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8120.pdf)

👥 **作者与机构**

- Junhao Song：Department of Computing, Imperial College London, UK
- Lluis Guasch：Department of Earth Science & Engineering, Imperial College London, UK
- Xilin He：Mohamed bin Zayed University of Artificial Intelligence, UAE
- zhongyu yang：Department of Computer Science, Heriot\-Watt University, UK
- Yingfang Yuan：School of Computer Science, Northumbria University, UK
- Weicheng Xie：College of Computer Science & Software Engineering, Shenzhen University, China
- Linlin Shen：School of Artificial Intelligence, Shenzhen University, China；Guangdong Provincial Key Laboratory of Intelligent Information Processing, Shenzhen University, China
- Lin Haijun：School of Engineering and Design, Hunan Normal University, China
- Shizhe Liu：Department of Computer Science, University of Oxford, UK
- Wei Pang：Department of Computer Science, Heriot\-Watt University, UK
- Siyang Song：Department of Computer Science, University of Exeter, UK

📌 **核心摘要**

**问题与瓶颈：** 双人交互音视频对话（DIAD）指两人自然交谈中相互响应的成对语音与面部视频，是虚拟代理所需的基础数据，但大规模采集耗时昂贵且有隐私与人口覆盖偏差。现有路线或只能由预设文本或音频生成单人非交互视频，或只能生成面部反应而无成对音视频，或依赖预设对话文本生成交互对，未建模一方非言语声脸行为对另一方的影响。根本困难在于同时实现内容多样性、情感韵律恰当性、唇音同步与双向响应的时间对齐，而现有管线将对话、语音与视频割裂处理。

**核心思路与方法架构：** CHAT 的直觉是保留预训练大语言模型与说话人脸模型的单域能力，以可训练的交互式音频精修（IAR）与交互式面部行为精修（IFBR）将非交互输出转为情感化同步响应对。给定单个场景提示 P，文本对话生成调用 Gemini 生成 5-10 轮文本对话及两人身份描述，奇偶句分属两位说话人并配静默段。音频分支改写为口语化文本并以预设概率插入 uh-huh 等短回应词，同时输出情绪类别加韵律属性的结构化情绪表示、起止时间戳与声场环境，条件驱动冻结的预训练语音合成模型生成双人波形。视频分支先由说话人脸模型生成初始说话段，再经静默面部行为生成、响应式面部行为生成与时间连续性精修得到视频对，其中响应块融合对方前后三轮音视频并由粗到细注入，边界以 10 帧高斯权重混合以保持同步，仅说话人脸模型与两扩散块端到端优化。

**关键实验与核心代价：** 在 1000 个 5-10 轮对话、前 10 秒截断评测中，CHAT 的 FID（视觉质量，越低越好 ↓）为 17.33，低于次优 EDTalk 的 18.74，FVD（视频质量，越低越好 ↓）为 365.03，高于 Hallo3 的 362.23 位列第二；LSE-C（唇音同步置信，越高越好 ↑）为 6.89，高于 SadTalker 的 6.85，LSE-D（唇音同步距离，越低越好 ↓）为 8.07，低于 SadTalker 的 8.17；FRCorr（面部反应恰当性，越高越好 ↑，×10-2）为 50.02，高于 ReactDiff 的 48.05，FRDiv（面部反应多样性，越高越好 ↑，×10-2）为 15.34，高于 ReactDiff 的 15.31；CSIM（身份保持相似度，越高越好 ↑）为 0.85，高于 DIM 的 0.83，LPIPS（感知距离，越低越好 ↓）为 0.38，高于 EDTalk 的 0.36 位列第二。60 位受试者在 1-5 分量表上对视觉、音频、同步、表现力与交互性打出 4.6、4.8、4.6、4.6 与 4.8，均居首。消融显示去掉情绪表示使 MCD（梅尔倒谱失真，越低越好 ↓）从 4.23 升至 9.12、Emo-Acc（情绪准确率，越高越好 ↑）从 78.4% 降至 38.3%，去掉整个 IFBR 使 FID 升至 38.67，增幅为 123.1%；完整管线需依次运行大语言模型、语音合成与多轮视频扩散，作者承认逐片段成本高、可扩展指人口覆盖而非单片段低成本。

**适用边界与深读导览：** 结论在每段 5-10 轮、前 10 秒截断评测及 REACT 2024 相关分布内成立，FRCorr 与 FRDiv 仅评价面部行为恰当性与多样性而不反映轮次时机与对话语义，对话级交互质量度量仍缺失。IFBR 已在 REACT 2024 上预训练，故 CHAT-AVD-50k 的下游增益应理解为相关分布内规模与多样性扩充而非严格跨域迁移。欲深究条件注入与高斯边界混合细节可查阅下文方法章节，消融与下游增益对照可查阅下文实验章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在1000组对话上FID等6项指标居首且60人5维随机盲评均居首，客观与主观格局一致。

- 核心优势：提出IAR结构化情绪韵律表示与IFBR多尺度由粗到细注入及10帧高斯边界混合的形式化精修路径。

- 核心优势：直接消融显示去情绪使MCD从4.23升至9.12且Emo-Acc降至38.3%，去IFBR使FID升至38.67增幅123.1%。

- 主要短板：主客观均未报告置信区间与统计检验，直接音视频对话方法因代码不可得被排除且统一截取前10秒。

- 主要短板：IFBR本身已在REACT 2024上预训练，下游增益仅为相关分布内规模扩充而非严格跨域迁移且当前仅英语。

- 主要短板：完整管线需依次运行大语言模型语音合成与多轮视频扩散且无RTF延迟硬件实测，逐片段成本高。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 44. [统一一维分词如何支撑整体音视频重建与生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5346-9150826751/)

> 英文题目：*[AVTok: 1D Unified Tokenization for Holistic Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5346-9150826751/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)；[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 1.5/10 | 可复现 4.5/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5346) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10099.pdf)

👥 **作者与机构**

- Trung Kien Pham：机构信息未能从会议 PDF 纯文本可靠映射
- I \-Chieh Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Qifeng Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Long Chen：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 音视频生成需要从声音或画面合成时间同步且语义对齐的有声视频，涵盖音频到视频、视频到音频与类别条件联合生成三类任务。主流路线为每种模态各维护一套独立训练的预训练分词器与生成分支，再以外加跨模态模块交互，既带来双分支大参数训练负担，也因两个嵌入空间存在表征差异而易产生视听语义错位。论文以 16 帧 128 × 128 视频与单通道 98304 × 1 波形或 80 × 384 梅尔频谱为研究对象，直指三维时空隐表示与一维时序或二维频谱嵌入难以直接对齐的表征选择困难，以及如何在保留模态特有细节的同时实现有效跨模态融合的架构设计困难。

**核心思路与方法架构：** 与最接近的单模态一维视频分词器 LARP 相比，AVTok 保留基于可学习查询的整体式一维离散化与自回归先验思路，增量在于以共享编码器解码器加模态专属整体查询、补块查询与归一化层实现双流统一分词与统一码本。沿单条样本看，16 帧 128 × 128 视频经 (4, 8, 8) 分块展平为视觉嵌入，80 × 384 梅尔频谱经 (16, 16) 分块展平为听觉嵌入，两路分别以 1024 个与 128 个整体查询编码量化为共 1152 个整体离散词元，再经各自补块查询解码重建并由 HiFi-GAN 声码器恢复波形，单次前向只走对应模态流而共享参数实现隐式融合。训练采用视频优先音频随后分层策略，第 1 阶段只训视频流，第 2 阶段冻结视频与共享参数只训音频专属模块，第 3 阶段微调解码，全程离线处理 3.6 fps 短片段并以 xv∥xa 与 xa∥xv 双顺序的下一词元预测损失塑造因果友好的隐空间，直接针对信息密度不均与隐式交互不足的根因。

**关键实验与核心代价：** 在 VGGSound 测试集的重建对比中，AVTok 视频侧峰值信噪比 (PSNR ↑) 为 25.62，高于单模态 LARP 的 24.53 与单流 Vanilla 的 24.50，重建弗雷歇视频距离 (rFVD ↓) 为 12.80，低于 LARP 的 14.24 与 Vanilla 的 14.87，学习感知图像块相似度 (LPIPS ↓) 为 0.126，低于 LARP 的 0.137 与 Vanilla 的 0.140。音频侧尺度不变信号失真比 (SI-SDR ↑) 为 23.09，低于 Vanilla 的 35.45 与频谱编解码器的 29.30，弗雷歇音频距离 (FAD ↓) 的重建版本 rFAD 为 5.93，高于频谱编解码器的 5.56 但低于 Vanilla 的 10.26，多分辨率短时傅里叶变换损失 (MR-STFT ↓) 为 1.523，与同列最优 UniCodec 的 1.508 接近，呈竞争而非全面领先。下游生成中，音频到视频的生成弗雷歇视频距离 (gFVD ↓) 为 150.26，低于 TempoTokens 的 786.61，视频到音频的生成弗雷歇音频距离 (gFAD ↓) 为 49.47，低于除 MMAudio 的 17.09 之外其余基线的 80.06 至 210.07，联合生成的 gFVD 为 138.80 且 gFAD 为 56.58，均低于 Ovi 的 972.65 与 129.02，但去同步误差 (DeSync ↓) 与 ImageBind 语义分数 (IB-Score ↑) 未全面占优且原文未提供人工主观听测。消融显示去掉分层训练后重建升至 13.19 与 9.38 且生成升至 209.33 与 61.02 等，去掉自回归先验后重建降至 10.63 与 3.47 为全表最优而生成升至 266.82 与 67.84 等为全表最差，代价侧分词器为 208.4M 而生成器约 632.0M 至 632.4M，对比基线分词器为 76.4M 至 988.6M、生成器为 332.4M 至 17.3B，仅小于大扩散与流匹配模型而非全面最小，且原文未披露训练与推理耗时或显存实测。

**适用边界与深读导览：** 结论成立于 16 帧 3.6 fps 的 128 × 128 短片段与单通道 22 kHz 音频及梅尔频谱加声码器链路，依赖 VGGSound 类别分布与 TAVGBench 重建验证，未覆盖长时高分辨率、开放域文本控制、实时流式与终端部署失效场景。项目页提示可对照试听样例与基线现象，但本文分析不虚构听感。欲深究双流查询设计查第 3.2 节，欲核对分层训练与对齐损失查第 3.3 节，欲复核重建、生成与消融数值查第 4.2 至 4.4 节对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双流共享编码器解码器加模态专属整体查询与补块查询实现1152词元统一码本，结构完整可核查。

- 核心优势：视频侧PSNR25.62、rFVD12.80、LPIPS0.126全面超越LARP与Vanilla，去掉VFAL与Lrep后重建生成同步退化验证因果贡献。

- 主要短板：仅凭FAD与同步语义等客观代理指标主张生成听感优势而无人工主观听测与盲测协议支撑。

- 主要短板：原文表1将SI-SDR标为↓与越高越好事实矛盾，同列数值不变但方向判断冲突属表文符号错误。

- 主要短板：缺失损失权重、优化器、批量步数、硬件时长与码本大小等关键训练配置，复现链条不完整。

🔗 **开源资源**

- 演示资源：<https://hkust-longgroup.github.io/AVTok/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 45. [用双通路调和语义与节奏的流式对话面部动画](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3789-7acba95439/)

> 英文题目：*[MindFlow: Harmonizing Cognitive Semantics and Acoustic Dynamics for Facial Animation Generation in Dyadic Conversations](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3789-7acba95439/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 7.0/10 | 清晰度 6.6/10 | 影响力 5.7/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 5.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3789) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3124.pdf)

👥 **作者与机构**

- Hejia Chen：Beihang University
- Haoxian Zhang：Kling Team, Kuaishou Technology
- Xu He：Kling Team, Kuaishou Technology
- Xiaoqiang Liu：Kling Team, Kuaishou Technology
- Pengfei Wan：Kling Team, Kuaishou Technology
- Shoulong Zhang：Zhongguancun Laboratory
- Shuai Li：Beihang University；Zhongguancun Laboratory

📌 **核心摘要**

**问题与瓶颈：** 双人对话面部动画要求为作为交互者的虚拟形象同时生成说话与聆听状态下的面部运动，输入为双方连续原始音频流，输出为每一帧的表情混合形状系数与头姿。既有音频驱动路线直接由声学模式映射面部动态，虽能跟随节奏却缺乏显式语义理解，表情显得僵硬空洞。借助大语言模型的句子到动作路线将整句文本映射为预设点头或注视行为，存在两处根本失效，一是仅用文本模态必然丢弃韵律与副语言情绪线索，二是句子级切分过粗，无法捕捉句中情绪转变与细粒度时序动态，固定长度推理还会在长对话边界处产生伪影。

**核心思路与方法架构：** 与最接近的双说话人基线相比，实质增量是用细粒度音频组块状态替代句子级文本规划，并用未混合声学门控替代早期拼接融合，其余自回归生成骨干予以保留。系统将双方各 1.5 s 音频块送入多模态大语言模型 Qwen3-Omni-Instruct，结合不断扩展的历史音频与已预测情绪状态链，逐块解码 8 类情绪之一的当前状态，输出速率约 0.6 FPS。该状态经嵌入后附加到运动历史前端，经因果掩码注意力引导后续运动隐表示。运动历史同时作为查询，对交错拼接的双人未混合音频上下文做注意力选择，6 层风格时间调制器与选择性音频注入器交替堆叠后经线性投射得到条件，再由流匹配头经 5 步欧拉求解器生成 25 FPS 的 51 维 ARKit 系数与 3 维欧拉角头姿。音频编码器在训练中冻结，推理时双模块异步运行并复用情绪状态直至下一状态到达。

**关键实验与核心代价：** 在 HDTF 测试集说话状态下以同一运动表征重训的 A2P 为最强可比基线，本文方法同步距离 SyncD 为 0.333，低于 A2P 的 0.341，同步置信度 SyncC 为 0.520，高于 A2P 的 0.519，表情弗雷歇距离 FD 为 15.76，低于 A2P 的 17.64，姿态 FD 为 0.01，低于 A2P 的 0.03。在 VICO 测试集聆听状态下，表情 FD 为 13.86，低于 A2P 的 14.24，表情均方误差 MSE 为 0.30，低于 A2P 的 0.34。消融显示动态情绪引导的表情 FD 为 13.86，低于随机引导的 15.21，也低于固定句级引导的 14.15，加入选择性音频注入器后本文方法 SyncD 从 0.350 变为 0.333，SyncC 从 0.424 变为 0.520。代价方面，完整系统需 59 GB VRAM，Ventral 模块处理每个 1.5 s 音频块需 1.38 ± 0.10 s，Dorsal 模块以 25 FPS 实时输出，可维持 2 分钟序列无内存增长。

**适用边界与深读导览：** 结论成立前提是双人对称音频驱动与因果流式假设，且情绪以离散 8 类状态近似连续语义，未覆盖依赖眼神接触与身体语言的静默语义反应，也未验证多人、强噪声或跨语言泛化，高显存需求限制端侧部署。项目页提供了紧张对话与微笑回应等渲染示例，可对照基线的不稳定与空洞现象理解差异。欲深究因果公式、门控注意力相变与消融权衡，可查阅下方方法概述和架构与实验结果对应内容。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在HDTF说话态与VICO聆听态上以相同运动表征重训的最强基线A2P为对照实现表情与同步指标领先。

- 核心优势：对Ventral语义引导与选择性音频注入器均做直接交叉消融，去掉注入器同步置信度显著退化证实因果有效性。

- 核心优势：提出因果流式组块状态链与未混合交错门控注意力公式，配合6层交替骨干与5步流匹配求解器实现25FPS外推。

- 主要短板：感知研究仅收集24次评价且未报告听众数与置信区间，无统计显著性检验与划分细节，组块数值缺失统计支撑弱。

- 主要短板：论文未提及代码链接与模型权重，未贡献新数据集且无可验证官方资源URL，仅项目页渲染示例。

- 主要短板：完整系统需59GB显存且单块处理耗时1.38秒接近1.5秒窗长，实时余量小限制端侧部署实践价值。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 46. [DecepGPT 以结构化证据链与跨文化数据重塑多模态欺骗检测](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3797-78aeeb0a7f/)

> 英文题目：*[DecepGPT: Schema\-Driven Deception Detection with Multicultural Datasets and Robust Multimodal Learning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3797-78aeeb0a7f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3797) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3172.pdf)

👥 **作者与机构**

- JIAJIAN HUANG：Great Bay University, China
- Dongliang Zhu：Wuhan University, China
- Zitong Yu：Great Bay University, China；Dongguan Key Laboratory for Intelligence and Information Technology, China
- Hui Ma：Great Bay University, China
- Jiayu Zhang：Great Bay University, China
- Chunmei Zhu：Sun Yat\-sen University, China
- Xiaochun Cao：Sun Yat\-sen University, China

📌 **核心摘要**

**问题与瓶颈：** 多模态欺骗检测以音频与视频证据判断陈述为欺骗或诚实，输出需支撑取证与安检等高风险决策。现有基准仅提供二分类标签，缺乏连接视听线索与结论的中间推理依据，导致模型决策不透明且难以审计。已有数据集规模小且场景覆盖窄，身份假扮与跨文化变异等条件缺失，模型易学到与欺骗无关的捷径关联。通用多模态大模型虽能生成自由推理，但在细微表情与韵律证据弱或模糊时易产生幻觉论证，小数据下的梯度不均衡又会加剧单模态主导。

**核心思路与方法架构：** 与直接映射行为信号到二分类标签的最接近基线相比，增量在于引入模式约束的可审计报告生成，并以可学习全局先验与样本自适应残差稳定表示、以蒸馏一致性抑制单模态捷径，编码器冻结与解码器适配边界保持不变。单条样本沿视频与音频双路进入冻结的视觉与音频编码器，得到视觉词元与声学词元后经交叉注意力融合成长度为 L 且维度为 d 的融合词元，时间平均得到上下文向量后经两层全连接生成残差，再经门控融合全局向量形成正负极性权重，分别以整流线性单元增强或抑制特征维度，最后以系数 λ 加权保留原始输入。双路单模态经因果投影与共享蒸馏头得到欺骗或诚实上的预测分布，以与完整多模态上下文及模式约束下解码器教师分布的 KL 散度对齐，推理时丢弃蒸馏分支。解码器在融合表示条件下按固定顺序生成单行报告，字段为视频线索、音频线索、推理、预测，训练以报告生成的词级交叉熵与蒸馏损失联合优化，编码器冻结而大语言模型以 LoRA 微调，全片离线推理。

**关键实验与核心代价：** 在 DOLOs 数据集的域内评测中，DecepGPT 的 Acc 为 73.23，F1 为 76.13，高于任务专用模型 AFFAKT 的 68.10 与 70.73，也高于零样本 GPT-4o 的 66.38 与 64.21，比较方向均为越高越好。正文另报告相对零样本 GPT-4o 在三基准上 Acc 增益分别为 6.85%、6.32% 与 7.13%，相对微调 VideoLLaMA2 分别为 19.75%、15.81% 与 7.39%，相对任务专用模型分别为 5.13%、3.68% 与 3.61%。推理质量上，DecepGPT 的 METEOR 为 0.342，ROUGE-L 为 0.384，BERTScore 为 0.812，GPT-Score 为 6.96，均高于零样本 GPT-4o 的 0.284、0.312、0.765 与 5.42。消融显示 DOLOs 上基线 Acc 为 67.24，加入 SICS 后为 72.68，全模型为 73.23，表明两模块互补但 SICS 贡献主导。报告质量仅以文本相似度与 GPT-Score 等代理指标及 100 个输出的人工审计分布支撑，未报告显著性检验与置信区间。训练在单张 H100 上以批量 4 完成 200 轮，每视频采样 8 帧且分辨率为 224 × 224，原文未披露推理时延、吞吐或显存等部署成本。

**适用边界与深读导览：** 结论成立依赖于游戏节目与实验室采集的短片段条件，T4-Deception 平均时长为 3.65 s，越南与保加利亚子集分别仅含 66 个与 51 个样本，跨文化迁移在极小样本训练下的稳定性尚未充分验证。模式约束报告虽可审计，但线索正确性依赖人工校正与三阶段过滤，可靠性以 Cohen’s κ 为 0.73 表征，审计仅覆盖 100 个输出且未穷举有效观察。论文声称数据集与代码可用但输入中未给出可核对链接，不宜视为已验证的复现依据。欲深究极性加权与蒸馏目标的公式含义可查阅下方方法概述和架构，欲核对域内、跨域与跨文化数值及消融细节可查阅实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：DecepGPT在DOLOs、BoL、MU3D三基准6列上均高于所列任务专用与通用大模型，DOLOs达73.23与76.13。

- 核心优势：在三数据集上给出Base、单加DMC、单加SICS与全模型的直接消融，全模型最优且SICS主导互补明确。

- 核心优势：以统一赛制构建1695样本T4-Deception并经三阶段过滤与Cohen's κ为0.73的人工校正支撑可审计报告。

- 主要短板：推理质量仅依赖METEOR、ROUGE-L、BERTScore与GPT-Score代理指标，无显著性检验与置信区间且人工审计仅100个分布图。

- 主要短板：跨域评测表平均列存在排版缺损与多余数值无法核对，且极性聚合x'_i首项排版缺损影响公式核对。

- 主要短板：论文声称数据集与代码可用但输入中未给出可核对仓库链接与许可，且未提及权重开放致复现链断裂。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 47. [仅用声音估计多人三维姿态的多尺度编码与逐帧查询](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3961-d2fcfbdd76/)

> 英文题目：*[Sound\-based Multi\-Person 3D Pose Estimation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3961-d2fcfbdd76/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.7/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 1.5/10 | 可复现 5.9/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3961) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3848.pdf)

👥 **作者与机构**

- Yusuke Oumi：Keio University, Yokohama, Kanagawa 223\-8522, Japan
- Yuto Shibata：Keio University, Yokohama, Kanagawa 223\-8522, Japan
- Go Irie：Keio University, Yokohama, Kanagawa 223\-8522, Japan；Tokyo University of Science, Katsushika, Tokyo 125\-8585, Japan
- Akisato Kimura：NTT, Inc\., Keihanna Science City, Kyoto 619\-0237, Japan
- Yoshimitsu Aoki：Keio University, Yokohama, Kanagawa 223\-8522, Japan
- Mariko Isogawa：Keio University, Yokohama, Kanagawa 223\-8522, Japan

📌 **核心摘要**

**问题与瓶颈：** 本文处理主动声感知下的多人 3D 姿态估计，输入是一对扬声器发射时间拉伸脉冲（Time Stretched Pulse, TSP）后由 4 通道 Ambisonics 麦克风接收的声信号，输出是连续多帧中多人的 21 关节点三维坐标序列。单人时声变化可归因于个体运动，多人时多个运动相关变化在接收信号中叠加，加之人与人之间反射引入复杂传播延迟，直接的运动声学对应关系被遮蔽。RGB 方法怕遮挡、暗光与隐私问题，无线信号怕水与金属遮挡并在医疗与机舱等受限场景受限，既有声学方法仅支持单人，因而需要从重叠信号中解耦个体运动与帧间时序。

**核心思路与方法架构：** 本文保留 TSP 声源、对数梅尔谱表示与 DETR 式匈牙利匹配损失，增量在于多分辨率声谱编码与每人多查询时序解码。沿一条样本看，连续姿态帧对应的声信号按固定间隔 L 分段并经短时傅里叶变换与 Mel 滤波取对数得到谱，采样率与 L 绝对时长原文未披露，姿态真值为 20 fps。模型用窗口 L、2L 与 4L 配 Mel 组数 128、256 与 512 得到高时间、中间与高频率三种谱，再沿时间拼接并经线性层统一为 256 维嵌入，展平后送入 3 个编码器块。解码器为最多 15 个实例中的每一个分配 8 个姿态查询加 1 个实例查询，共 135 个查询，经 2 个解码器块的交叉注意力从声特征图中提取各帧姿态并经前馈网络回归坐标与置信度。编码器以时间自注意力与频率自注意力分别建模同分辨率时序与同段多分辨率关系，解码器以运动自注意力建模同一人跨帧动态，以交互自注意力建模不同人之间影响。模型用对应 24 帧的声信号同步估计后 8 帧，原文未声明因果、流式或实时约束，亦未说明冻结或预训练边界。

**关键实验与核心代价：** 主评测在自建 Acoustic Multi-person Pose 数据集上做跨组评测，训练用 2 组共 10 名受试者，测试用剩余 1 组共 5 名未见受试者，三折平均，指标为平均关节位置误差（Mean Per Joint Position Error, MPJPE，越低越好 ↓）、Procrustes 对齐后误差（Procrustes-Aligned MPJPE, PA-MPJPE，越低越好 ↓）与以头颈距离一半为阈值的正确关键点比例（Percentage of Correct Keypoints, PCKh@0.5，越高越好 ↑）。本文方法 MPJPE 为 106.5 mm，低于 Shibata 等的 121.7 mm 与 Yan 等的 119.9 mm，PA-MPJPE 为 65.0 mm，低于 71.5 mm 与 69.7 mm，PCKh@0.5 为 0.43，高于两基线的 0.36。关键消融显示去掉多尺度编码器后三项指标回退到 115.2 mm、67.5 mm 与 0.38，去掉时序姿态解码器后回退到 116.5 mm、69.0 mm 与 0.38，作者据此认为按帧分配查询的贡献最大。窗口选择中 L、2L 与 4L 组合优于更偏重时间的组合，高频分辨率被作者假设为对多人细微运动关键。跨模态 WiFi 验证用 0.27 s 序列即 T = 4，本文方法同样优于单帧与直接多帧扩展，后者出现明显退化。本任务为姿态回归，无人工主观听感对比，原文亦未披露训练、推理或部署成本实测。

**适用边界与深读导览：** 结论成立前提是固定房间、固定扬声器与麦克风布局、TSP 声源、1 至 3 人近距离活动与 20 fps 采集，未覆盖更大人数、强噪声与实时部署。反射特性改变的未见环境实验仅给出定性粗姿态图而无可核对数字，项目页 https://oumi03.github.io/sound-mhpe/ 可对照可视化与基线差异。欲深究多尺度谱构造与四种自注意力划分可查下方方法概述和架构，欲核对基线、消融与窗口选择可查实验结果表格与相邻说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同协议重训的两条适配基线对比中三项指标同时领先，MPJPE由约120mm降至106.5mm且为三折跨组平均。

- 核心优势：直接移除多尺度编码器与时序解码器均显著回退，任一侧退回标准注意力亦有损失，因果对应明确。

- 核心优势：在公开WiFi基准PiW上同样领先并如实报告直接多帧扩展退化，显示跨模态复用潜力。

- 主要短板：表1将声学限制写作隔音室而正文称房间存在噪声与混响，存在表文口径自相矛盾问题。

- 主要短板：绝对采样率、L时长、批量、硬件与置信度阈值未披露，复现关键配置缺失较多。

- 主要短板：隔板改变反射的未见环境实验仅有定性粗姿态图而无定量数字，且缺少方差与显著性分析。

🔗 **开源资源**

- 演示资源：<https://oumi03.github.io/sound-mhpe/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 48. [分步补全缺失事件：否定式音频引导的视频转音频合成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4191-1f9364ffff/)

> 英文题目：*[Step\-by\-Step Video\-to\-Audio Synthesis via Negative Audio Guidance](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4191-1f9364ffff/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4191) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4871.pdf)

👥 **作者与机构**

- Akio Hayakawa：Sony AI, Tokyo, Japan
- Masato Ishii：Sony AI, Tokyo, Japan
- Takashi Shibuya：Sony AI, Tokyo, Japan
- Yuki Mitsufuji：Sony AI, Tokyo, Japan；Sony Group Corporation, Tokyo, Japan

📌 **核心摘要**

**问题与瓶颈：** 视频到音频生成（video-to-audio, V2A）的输入为无声视频片段与描述目标声音事件的文本提示，输出为与画面在语义与时间上对齐的音频波形。现有主流模型多采用单遍生成整条音轨的范式，其联合分布建模未纳入已生成音轨作为条件，因而缺乏增量补充缺失事件而不重复已有事件的机制。实践中显著视觉事件易主导生成，例如麋鹿行走的水声会在多条音轨中反复出现，即使文本提示要求鸟鸣或风声，模型仍难以抑制已出现的脚步与水声。这一失效的根源在于多参考视频音频对难以规模化获取，而视觉引导的声源分离本身仍是未解决难题，直接训练条件加法模型缺乏可行数据。

**核心思路与方法架构：** 与最接近的基线即冻结 MMAudio 仅做独立多提示生成或文本负提示相比，本文的实质增量是新增可训练的音频条件分支并在采样时作负向引导，保留预训练视频文本到音频能力的同时获得排斥已生成声音的能力。沿单条 8 秒视频样本看，系统在第一步仅用无分类器引导（classifier-free guidance, CFG）由视频与第一条文本生成第一轨，在第 k 步将前 k-1 轨经响度归一化混合为条件音频 x(1)，与当前视频 V 及当前文本 C2 共同驱动流匹配（flow matching）采样。引导流由式 (7) 给出，其中 x_t 为中间状态，t 在 [0, 1] 内，θ 为冻结的 MMAudio 参数，ψ 为新增控制网络参数，α 取 4.5 与 β 取 1.5 分别控制视频文本保真与负音频排斥强度，音频分支以零卷积注入多模态 Transformer 以保持视觉接地并利用声学上下文。整个过程为离线多步合成，最终将 5 轨按 -20 LUFS 响度归一化相加得到复合音频，直击单遍模型无法引用历史声音的根因。

**关键实验与核心代价：** 在自建的 Multi-Caps VGGSound 评测集（含 15,221 个视频片段，每个视频由 Qwen2.5-VL 仅从视觉生成 5 条声音事件描述，取前 8 秒生成并混合）上，相对独立生成的 MMAudio-S-16k，复合音频的 Fréchet 距离（Fréchet Distance, FD，越低越好 ↓）等指标为 FD_PANNs 从 7.76 降为 6.47，FD_VGG 从 1.35 降为 0.98，Kullback-Leibler 散度（Kullback-Leibler divergence, KL，越低越好 ↓）PANNs 从 2.02 降为 2.01，PaSST 从 1.84 降为 1.76，Inception 分数（Inception Score, IS，越高越好 ↑）从 10.42 变为 10.58，ImageBind 分数（ImageBind score, IB-score，越高越好 ↑）从 28.13 升为 28.65，去同步误差（DeSync，越低越好 ↓）保持为 0.42。单轨层面 CLAP 音频间相似度（CLAP audio-audio similarity, CLAP A-A，越低越好 ↓）从 79.75 降为 71.38，IS 从 12.47 变为 12.01，CLAP 文本音频相似度（CLAP text-audio similarity, CLAP T-A，越高越好 ↑）从 28.36 升为 28.91，IB-score 从 27.76 变为 26.67，表明可分离性提高而质量基本保持，而文本负提示虽将 CLAP A-A 降为 75.57 却使 IS 降为 11.19 与 IB-score 降为 24.53。相对 MMAudio-S-16k 的人工听测复合音频胜率在音质、语义对齐与时间对齐上分别为 71.36、76.00 与 61.14，单轨可分离性评分从 2.24 升为 3.35。主要代价是推理量随轨数线性增长且原文未提供 RTF（实时因子，越低越好 ↓）实测，消融显示去掉负音频引导后重复生成问题重现。

**适用边界与深读导览：** 上述结论成立前提为 8 秒短片段、每视频 5 条视觉合理描述与 -20 LUFS 响度归一化混合，未覆盖长视频、密集重叠事件、响度归一化之外的混音策略与实时部署场景。单步融合参考的 IS 为 13.66 与 IB-score 为 29.45，均高于本文分步结果，故不能将本文 IS 与 IB-score 称为含融合参考在内的全局最优，原文除 IS 外最优亦需按可比的分步范围理解。欲深究概念否定推导、式 (7) 系数简化依据与 ControlNet 注入细节，可查阅下方方法概述和架构与细节详述对应段落，欲核对复合与单轨权衡可查阅实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：复合音频FD_PANNs从7.76降至6.47且FD_VGG从1.35降至0.98，在直接可比的分步基线上有可核对提升。

- 核心优势：单轨CLAP A-A从79.75降至71.38且单轨可分离性人工评分从2.24升至3.35，客观分离增益与听测趋势一致。

- 核心优势：冻结MMAudio仅训练音频控制分支并用同视频非重叠4秒片段构造训练对，免多参考数据的策略可验证。

- 主要短板：论文未提及代码链接与模型权重且未提供数据集下载，项目页可访问但未确认已开放核心资源。

- 主要短板：五轨串行生成计算随轨数线性增长且未给出RTF显存时延等部署实测，仅限8秒离线合成。

- 主要短板：人工评测置信区间较宽且样本与听众组织细节正文缺失，VGGSounder随描述数增益趋势未给具体数值。

🔗 **开源资源**

- 论文所列链接：<https://ahykw.github.io/sbsv2a/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 49. [VoCa：用共享自回归状态同时生成语音与会说话的人像视频](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4195-fc00b091f6/)

> 英文题目：*[VoCa: Unified Autoregressive Modeling for Talking Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4195-fc00b091f6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.1/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4195) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4895.pdf)

👥 **作者与机构**

- Zhuofan Zong：机构信息未能从会议 PDF 纯文本可靠映射
- Jiale Yuan：机构信息未能从会议 PDF 纯文本可靠映射
- Yufei Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Dongzhi Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Hao Shao：机构信息未能从会议 PDF 纯文本可靠映射
- Zimu Lu：机构信息未能从会议 PDF 纯文本可靠映射
- Ke Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Yunqiao Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Mingjie Zhan：机构信息未能从会议 PDF 纯文本可靠映射
- Hongsheng LI：机构信息未能从会议 PDF 纯文本可靠映射

📌 **核心摘要**

**问题与瓶颈：** 说话人音视频生成需要从文本转录与 1 张参考图像同步产生语音波形与说话人视频，输出须在口型、表情、手势与身份保持上严格对齐。主流级联路线先用文本到语音模型合成音频，再以音频驱动人像，合成误差会向后累积并引入额外时延，且视觉运动只以声学为条件，难以利用文本语义与韵律上下文。近期端到端双主干方案为音频与视频各训练一条扩散分支，训练开销大，又因缺少内置语言模型而需外挂语言模型满足交互需求。现有工作多缺乏按步推进的自回归协同能力，难以在流式场景下保持双流时间锁定。

**核心思路与方法架构：** 与最接近的双主干端到端基线相比，VoCa 的实质增量是用 1 个 3B 参数语言模型统一产生共享表征，并以语音解码器与视频解码器并行解码取代从零训练独立音频分支。输入 1 段文本与 1 张参考图像后，基于 Higgs-Audio-v2 初始化的语言模型逐词元自回归输出离散音频词元与对应隐藏状态，两者构成共享表征并进入长度固定的统一主动窗口，旧表征滑入历史窗口。语音分支以基于 DAC 的改进 RVQGAN 将词元还原为时域波形，可整句一次解码或仅解码主动窗口以保持并行同步。视频分支先经语音精炼器将语言模型表征线性插值到视频帧网格，再经一维卷积残差堆叠增强节奏与重音线索，并与隐藏状态拼接后经两层步长为 2 的时域卷积压缩及多层感知机映射为扩散条件向量，逐帧索引对齐。基于 Wan2.1-1.3B 与 Wan2.2-5B 的 3D 变换器在变分自编码器隐空间中运行，因果自注意力只访问当前帧与缓存的全局与局部上下文，音频交叉注意力限定单帧只看同一时刻的精炼输出，身份交叉注意力分别注入 DINOv2 整体外观与 InsightFace 面部几何特征并相加。三阶段训练中对齐预训练冻结语言模型与语音解码器，联合微调更新语言模型与视频解码器并冻结语音解码器，蒸馏阶段仅更新视频解码器。主动去噪窗口时长与语言模型主动窗口严格对齐，统一采用 5 个区块、每区块 3 个隐帧的滚动设置，参考图像编码为初始干净块并缓存为全局锚点，从而在每一步从同一自回归状态并发产生音频与视频。

**关键实验与核心代价：** 在 HDTF 数据集的音频驱动评测中，VoCa 的 Sync-C 得分为 8.054，高于 V-Express 的 7.744，FID 为 33.020，低于 Hallo 的 35.830，FVD 为 36.930，低于 Hallo 的 37.060，IDC 为 0.982，略高于 Hallo 的 0.981。在 CelebV-HQ 数据集上，VoCa 的 FID 为 44.480，低于 Hallo3 的 44.750，Sync-C 为 4.769，高于 HunyuanAvatar 的 4.494，FVD 为 91.170，低于 Hallo3 的 91.410。在 RAVDESS 数据集上，VoCa 的 FID 为 13.160，低于 EchoMimicV3 的 15.090，Sync-C 为 5.636，高于 HunyuanAvatar 的 5.214，但 FVD 为 48.710，高于 EchoMimicV3 的 44.360，未能保持全面领先。人工主观方面，40 名参与者在 0 到 5 分量表上给 VoCa 打出 4.46 分，高于 EchoMimicV3 的 4.02 分、Hallo3 的 3.64 分与 FantasyTalking 的 3.45 分，论文未报告 UTMOS、DNSMOS、NISQA 等神经代理指标，也未给出音频质量客观分数。主导收益的消融显示，同时使用音频词元与隐藏状态的 Sync-C 为 6.082，高于仅词元的 5.799 与仅隐藏状态的 3.773，移除辅助蒸馏损失后 Sync-C 从 6.082 降至 4.782。文本驱动音视频生成的 Verse-Bench 结果仅称见补充材料，正文未给出可核对数字。代价方面，训练使用 64 张 NVIDIA H800 GPU，全局批量为 64，论文未披露推理时延、RTF 或吞吐实测，少步蒸馏的加速效果仅以方法描述给出。

**适用边界与深读导览：** 结论成立前提是单说话人近景或半身口播场景，训练已剔除多说话人片段，动态背景与多风格角色仅以定性图示展示，未做量化。固定提示词 the person is talking 与训练描述性标题不匹配也被作者承认为性能不利条件，长时漂移与实时交互时延均未在正文验证。欲深究流匹配目标、辅助蒸馏与分布匹配蒸馏公式及窗口划分细节，可查阅下方方法概述和架构与细节详述对应章节。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以3B语言模型共享表征并行驱动语音与视频解码，统一主动窗口严格对齐实现因果同步。

- 核心优势：在HDTF上Sync-C达8.054超越次强基线且FID/FVD/IDC全面领先，并在CelebV-HQ保持领先优势。

- 核心优势：直接消融显示双路共享表征与辅助蒸馏不可或缺，移除后Sync-C从6.082大幅降至4.782。

- 主要短板：缺少UTMOS/DNSMOS等音频客观评分且Verse-Bench正文无可核对数字，主观听测缺置信区间与盲测协议。

- 主要短板：宣称流式并行同步与蒸馏加速却未披露推理时延RTF或吞吐实测，仅为方法描述。

- 主要短板：RAVDESS上FVD差于基线且8层精炼器部分指标更优，与6层整体最优及全面领先表述存在口径差异。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 50. [让人形机器人边说话边打手势：实时语义对齐与安全执行的完整环路](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5133-f36dc08f87/)

> 英文题目：*[RoboGesture: Real\-Time Semantic\-aligned Co\-Speech Gestures Generation for Humanoid Interaction](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5133-f36dc08f87/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.7/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 5.8/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 8.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5133) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9008.pdf)

👥 **作者与机构**

- Zifan Wang：Tsinghua University；Galbot Inc\.
- Ziang Ren：Galbot Inc\.；Beijing Institute of Technology
- Pengyang Shi：Tsinghua University；Galbot Inc\.
- Zirui Wang：Harbin Institute of Technology
- Chenghuai Lin：Galbot Inc\.
- Tianze Wang：Galbot Inc\.
- Zekun Qi：Tsinghua University；Galbot Inc\.
- Liangliang Zhao：Harbin Institute of Technology
- HE WANG：Galbot Inc\.；Peking University
- Li Yi：Tsinghua University；Galbot Inc\.；Shanghai Qi Zhi Institute

📌 **核心摘要**

**问题与瓶颈：** 本文处理流式语音到人形机器人上半身动作的映射，输入为连续到达的语音音频块，输出为 Unitree G1 上半身与灵巧手共 41 个自由度关节轨迹，需在 30 Hz 控制频率下跟随语音节拍与语义并避免自碰撞。现有路线面临三处根本困难：语义丰富的成对数据稀缺，BEAT 约 76 小时录制中显式语义手势处于长尾且标注稀疏。依赖文本中转会丢失韵律细节，在线生成易陷入运动惯性而忽略较弱音频信号，作者称之为模态遮蔽。虚拟人动作直接重定向部署易产生抖动与穿透，缺乏物理可行性保证。

**核心思路与方法架构：** 与 Semantic Gesticulator 等基线保留节奏加语义直觉但取消文本中转与事后检索，直接从原始音频学习到机器人关节空间连续轨迹的流式映射并以安全滤波收尾。沿一条样本看，流式音频先经层次化对齐器分流，浅层特征送入节拍头捕捉能量瞬变，深层特征经 300 类语义头压缩为可执行语义标签，兼顾韵律同步与语义可控。生成侧以历史运动与多尺度音频做交叉注意力实现帧级对齐，同时以 FiLM 仿射调制注入全局语义基调，驱动基于扩散变换器并以条件流匹配训练的连续生成器输出动作块。训练分两阶段，第一阶段冻结生成器只训练对齐器，第二阶段以 15% 概率掩蔽历史运动联合优化，推理时经模型预测控制二次规划做碰撞、速度与平滑约束的在线修正后送比例微分控制执行，从而直击数据失配、模态遮蔽与不安全执行三根因。

**关键实验与核心代价：** 在 BEAT 标准划分上，论文报告本文在分布距离 FGD、节拍一致性（BC）与均方误差（MSE）上优于全部可比基线，物理合理性上实现近零碰撞率。正文明确给出本文碰撞率为 BEAT 上 0.88% 与 SemanticBEAT 上 0.13%，低于同表 LivelySpeaker 的 21.41 与 13.36 以及 SemTalk 的 52.82 与 42.65，指标方向均为越低越好，而多样性（DIV）一项为 Semantic Gesticulator 更高，作者解释数值多样性可能被不稳定抖动虚增。在 20 个片段抽样共 200 对比较的人工成对评价中，BEAT 总体偏好本文为 0.3050，高于 Semantic Gesticulator 的 0.1137，语义准确性本文为 0.4270，高于该基线的 0.2264，物理与手部一致性本文为 0.4338，高于 SemTalk 的 0.1679，方向均为越高越好。该评价为相对优劣分而非平均意见分（MOS）绝对分。主导收益来自半合成数据与抗惯性训练，消融中去掉半合成数据后语义动作分从 7.175 跌至 4.281，手部细节分从 7.203 跌至 2.321。代价侧为运动栈本身约 120 FPS 即每 1 秒块约 0.25 秒生成加每帧 5.6 ms 安全滤波，仍快于 30 Hz 控制，但端到端首包延迟主要来自上游语音识别、大语言模型与语音合成的首音频块通常小于 1.5 秒加首块推理约 0.25 秒。

**适用边界与深读导览：** 结论成立前提限于上半身 17 个躯干手臂自由度加 24 个手部自由度的社交手势、Unitree G1 加 BrainCo 灵巧手的单一本体，以及经重定向与碰撞清洗的训练分布与流式大语言模型加语音合成的上游链路，未覆盖下肢移动、双人打断与强噪声下的识别错误传播。SemanticBEAT 的 1,000 个在线视频仅做语义区间人工标注而无真值动作，故 FGD 与 MSE 在该集上缺失，跨域泛化需谨慎解读。欲深究对齐器分层监督、生成器条件注入与安全滤波约束的取舍，可查阅下文方法与架构章节，欲核对成对评价与消融完整数值可查阅下文实验表格与分析。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：BEAT碰撞率0.88%与SemanticBEAT0.13%远低于LivelySpeaker21.41%与SemTalk52.82%，正文称FGD/BC/MSE最优且DIV反例已保留说明。

- 核心优势：9项直接消融覆盖半合成数据、上下文运动、FiLM、语义分类、CFG与动力学损失，去半合成后SA从7.175跌至4.281因果证据强。

- 核心优势：Unitree G1真机实测运动栈约120FPS每块约0.25秒加MPC滤波每帧5.6ms，快于30Hz控制且自碰撞降至0.13%量级。

- 主要短板：人工成对优劣评价仅报均值，未报听众数、置信区间与显著性检验，且为相对分而非MOS绝对分。

- 主要短板：表2本文行与部分基线数字粘连无法逐格复核FGD、BC与MSE全部最优，原表题均值±标准误但仅见均值。

- 主要短板：λ_beat、λ_kin、λ_sem取值及优化器学习率批量轮数、模型规模维度、训练硬件时长与解码配置均未说明。

🔗 **开源资源**

- 论文所列链接：<https://github.com/YanjieZe/GMR> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 52. [语音与唇动如何在同一流匹配模型中联合生成与相互调节](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5470-527af0e11e/)

> 英文题目：*[JAM\-Flow: Joint Audio\-Motion Synthesis with Flow Matching](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5470-527af0e11e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音配音](/audio-research-portal/papers/?concept=task.dubbing)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5470) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10841.pdf)

👥 **作者与机构**

- Mingi Kwon：Yonsei University, Seoul, Republic of Korea；TheFamiliarLab, Toronto, Canada
- Joonghyuk Shin：Seoul National University, Seoul, Republic of Korea
- Jaeseok Jeong：Yonsei University, Seoul, Republic of Korea；TheFamiliarLab, Toronto, Canada
- Jaesik Park：Seoul National University, Seoul, Republic of Korea
- Youngjung Uh：Yonsei University, Seoul, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 谈话头生成通常以音频为单向条件驱动静态肖像，而文本到语音合成则对面部动态不可见，两者在自然对话中本应耦合的口唇开合、面颊运动与语音被割裂建模。现有大规模音视频扩散变换器多沿单向音频到视觉建模，难以在同一模型内处理文本、参考音频与参考运动在全缺失、部分缺失或完整条件下的双向互条件。另一瓶颈是效率，扩散类谈话头方法常需数分钟生成数十秒视频，难以满足接近实时的交互需求。上述割裂使自动配音难以同时兼顾语义正确、音色一致与唇音同步。

**核心思路与方法架构：** 与最接近的单模态基线相比，实质增量是将预训练 F5-TTS 音频分支与基于 LivePortrait 隐式关键点的运动分支经一半层数的联合注意力耦合，并在绘制式流匹配目标下联合微调，保留各模态专用表示的同时学习跨模态依赖。沿单条样本看，文本与可选参考音频、参考运动进入联合多模态扩散变换器，其中 Motion-DiT 仅生成 4 个口部关键点的表情形变，维度为 Tframe × 4 × 3，Audio-DiT 生成梅尔谱序列，在 25 fps 下 1 秒对应 25 帧运动形变，两流经联合注意力交换中间特征后再分别由 LivePortrait 解码器与 Vocos 解码器重建像素视频与波形。时间对齐通过缩放旋转位置编码实现，使相同时刻的不同长度序列共享可比角度位置，非对称局部掩码让运动侧聚焦邻帧而音频侧保持全局自注意力。训练分两阶段，先单模态预训练再联合训练，第二阶段不再使用 wav2vec2 特征，Audio-DiT 允许微调以实现双向共适应，推理支持离线条件下的灵活缺失输入生成。

**关键实验与核心代价：** 在 HDTF 数据集谈话头评测中，视频到视频变体取得图像保真度（FID，越低越好 ↓）11.633，低于 Hallo3 的 20.359，视频保真度（FVD，越低越好 ↓）25.07，低于 Hallo3 的 160.838，唇同步置信度（LSE-C，越高越好 ↑）8.086，高于 SadTalker 的 7.885，唇同步距离（LSE-D，越低越好 ↓）7.181，低于 SadTalker 的 7.545，图像到视频变体 FID 为 17.571，仍低于 Hallo3。在 LibriSpeech-PC test-clean 文本到语音评测中，本方法词错误率（WER，越低越好 ↓）为 4.91%，高于 F5-TTS 的 2.42%，说话人相似度（SIM-o，越高越好 ↑）为 0.64，低于 F5-TTS 的 0.66，作者归因于 CelebV-Dub 的 Whisper 伪转录噪声与 Spleeter 分离伪影。在 CelebV-Dub 自动配音中，本方法说话人相似度（spkSIM，越高越好 ↑）为 0.410，高于 VoiceCraft-Dub 的 0.333，WER 为 6.39%，低于 VoiceCraft-Dub 的 7.01%，但 LSE-C 为 3.43，低于 VoiceCraft-Dub 的 6.05，作者提示 SyncNet 指标对合成音频不稳定。人工偏好方面，在 CelebV-Dub 上本方法以 62.6% 被偏好，高于 VoiceCraft-Dub 的 37.4%，HDTF 主观排序中两个变体列前两位，未报告 MOS 分值与置信区间，也未使用 UTMOS 或 DNSMOS 等神经代理指标。主导收益来自运动局部掩码与旋转位置编码对齐，无掩码时同步明显退化，全层联合虽数值略优但训练不稳定且计算更重，代价是联合训练后纯语音 WER 略高于专用系统。推理代价上，单张 RTX A6000 生成 20 秒视频需 45 秒，低于 Hallo 的 23 分钟，H100 上经工程优化可达 20 秒视频需 19 秒，接近实时，联合参数量约 500M，低于 Hallo 系列的 1B 至 3B。

**适用边界与深读导览：** 结论成立依赖于以 17 个非口部关键点为线索的视频到视频设置与 CelebV-Dub 配对数据，LivePortrait 建模集中于面部区域，难以覆盖全身或复杂场景，纯语音 WER 结论不适用于干净人工转录语料。未覆盖无参考音色下的长时稳定性、真实实时部署的端到端时延分解与强噪声配音失效模式，SyncNet 指标波动场景需以补充视频主观对照为准。欲深究流匹配目标、非对称掩码与两阶段训练细节，可查阅下方方法概述和架构与实验结果章节的公式与表格对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：HDTF上V2V以FID11.633与FVD25.07大幅低于Hallo3的20.359与160.838且LSE-C8.086居首，基线对比扎实。

- 核心优势：半层联合注意力耦合预训练音频分支与运动分支，缩放RoPE对齐异长序列与非对称掩码设计完整可核对。

- 核心优势：单张RTX A6000生成20秒视频仅需45秒，联合参数约500M远低于1B至3B基线，效率增益经实测验证。

- 主要短板：CelebV-Dub人工偏好62.6%未报告听众数样本量置信区间与盲测协议，且消融LSE改用真实音频致条件不一致。

- 主要短板：正文称冻结Audio-DiT略改善WER与表4微调行7.28%优于冻结行7.93%的字面结果矛盾，且消融与主表FID口径差异未解释。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 54. [物体即音频视觉模态声场：少样本冲击声重建与编辑](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3275-ed3aa6656e/)

> 英文题目：*[Objects as Audio\-Visual Modal Sound Fields](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3275-ed3aa6656e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 7.0/10 | 实验充分 6.4/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3275) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/737.pdf)

👥 **作者与机构**

- Zisen Shao：University of Maryland, College Park, USA
- Zihao Wei：University of Maryland, College Park, USA
- Derong Jin：University of Maryland, College Park, USA
- Ruohan Gao：University of Maryland, College Park, USA

📌 **核心摘要**

**问题与瓶颈：** 本文处理物体级撞击声建模，输入为标定多视角 RGB 图像与少量撞击录音，输出为物体表面任意新接触位置的撞击波形。玻璃与塑料酒杯外观相近但敲击声差异明显，材料、刚度与厚度信息藏于振动之中，纯视觉重建难以捕捉。现有物理路线依赖线性模态分析与高阶有限元逆渲染，对材质参数敏感且优化链长、计算昂贵，在真实录音下易累积误差。现有数据驱动路线依赖大规模模拟预训练与文本到音频先验，与瞬态接触声失配，少样本微调仍易幻觉失真，难以保留物理一致性与位置敏感性。

**核心思路与方法架构：** 与直接优化材质参数或微调扩散生成器的最接近基线相比，本文增量在于保留可微模态合成器，改用视觉先验驱动的隐式空间增益场加残差噪声表示，全局频率与阻尼刻画物体本征属性，位置相关增益刻画接触差异。多视角图像先重建三维高斯泼溅 (3D Gaussian Splatting, 3DGS) 点云，再将预训练视觉编码器 DINOv2 特征提升到三维并经对称感知对齐与区域聚类形成视觉先验。查询位置取最近高斯局部特征与到各聚类中心的相对偏移编码，经点积注意力汇聚全局上下文后由多层感知机预测各模态增益，与全局频率、阻尼及滤波残差噪声合成波形，两阶段优化先暖机对齐增益再端到端最小化多尺度短时傅里叶变换 (Short-Time Fourier Transform, STFT) 重建损失。DINOv2 是否冻结论文未明确说明，阻尼默认全局且可选空间变化，推理支持离线任意位置查询，未说明流式与实时约束。

**关键实验与核心代价：** 在 ObjectFolder Real 数据集上，本文方法 L1 距离为 0.013，低于 KNN 基线的 0.014 与 DiffSound 的 0.031，L1 Log 距离为 0.951，略高于 KNN 的 0.930，对比感知音频相似度指标 (Contrastive Learning for Perceptual Audio Similarity Metric, CDPAM) 为 1.35e-4，低于 KNN 的 1.53e-4 与 SonicGauss 的 2.01e-4。在 RealImpact 数据集上，本文方法 L1 距离为 0.021，低于 KNN 的 0.026，L1 Log 距离为 0.996，低于 KNN 的 1.036。听感方面仅用 CDPAM 作为感知代理，未提供人工主观平均意见分 (Mean Opinion Score, MOS) 听测与置信区间。主导收益来自残差与初始化，去除残差后 L1 Log 距离从 0.927 恶化到 5.764，接触定位相对平均欧氏距离从 38.4% 恶化到 43.8%。编辑任务中本文方法均匀流形近似与投影 (Uniform Manifold Approximation and Projection, UMAP) 嵌入空间分布距离为 2.753，低于直接生成的 3.077 与 Audio-SDS 的 4.234。

**适用边界与深读导览：** 结论成立前提是均匀材质物体与力归一化、峰值对齐并截断至 3 秒的采集协议，未覆盖非均匀材质、变化接触力度与强环境噪声下的部署场景，高对称与小尺寸物体的定位仍模糊并在图 4 给出失败案例。论文未提及音频演示页与延迟实测，不宜外推实时交互收益。深究模态分解假设、增益预测注意力与两阶段损失权重可查阅下方方法概述和架构与细节详述对应内容，消融口径与下游评测划分见实验结果表格前后说明。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在ObjectFolder Real与RealImpact两个真实数据集上对比6种方法，多项L1与CDPAM指标超越DiffSound与SonicGauss等强基线。

- 核心优势：在消融子集上完成视觉先验、初始化、对齐与残差四项直接对照，去除残差致L1 Log从0.927恶化至5.764因果清晰。

- 主要短板：感知结论仅依赖CDPAM代理，未提供人工MOS/CMOS/ABX听测人数、样本量与置信区间等盲测协议支撑。

- 主要短板：DINOv2是否冻结未明确说明，训练推理成本与模态数聚类数等关键配置缺失导致复现步骤不完整。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 55. [结构化噪声掩码如何对齐视频与音频的模态结构](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3560-b48b22b3de/)

> 英文题目：*[Structured\-Noise Masked Modeling for Video, Audio and Beyond](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3560-b48b22b3de/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 7.1/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源（eccv2026\-3560）：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3560) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf)

同一论文的其他会议记录

- eccv2026\-6072（排行榜第 59 名） · [单篇解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6072-a9fb1f9c2f/) · [官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6072) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1989.pdf)

👥 **作者与机构**

- Aritra Bhowmik：University of Amsterdam, The Netherlands
- Carlos Hinojosa：King Abdullah University of Science and Technology, Saudi Arabia
- Fida Mohammad Thoker：King Abdullah University of Science and Technology, Saudi Arabia
- Bernard Ghanem：King Abdullah University of Science and Technology, Saudi Arabia
- Cees Snoek：University of Amsterdam, The Netherlands

📌 **核心摘要**

**问题与瓶颈：** 自监督掩码建模把视频片段或音频语谱图切分为 token，遮蔽其中一部分后训练编码器解码器重建缺失内容，从而学习无需标签的表示。主流做法采用均匀随机丢弃 token，忽视了模态本身的结构特性。视频具有空间聚集与时间连续性，语谱图具有时间频率能量分布，随机管状或散点掩码会打断连贯结构，使重建监督偏离有效上下文。已有自适应掩码依赖语义、注意力、光流或运动向量，需要启发式规则、辅助网络或额外监督，带来计算开销并难以跨模态复用。

**核心思路与方法架构：** 与随机管状掩码相比，本文的增量是用与数据无关的有色噪声滤波生成模态对齐的结构化掩码，其余编码器解码器结构与重建目标保持不变。一条视频样本被切分为时空 token 后，三维白噪声经两个三维高斯核滤波相减得到中频 Green3D 噪声，阈值化生成随时间平滑演变的掩码，编码器仅处理可见 token，解码器重建全部输入并以均方误差训练，训练后解码器丢弃而编码器微调。一条语谱图样本对应二维时频 token，初始噪声阈值化得到候选掩码，再按四个方向可见块计数加权求和得到聚集分数，迭代保留分数最低的候选以均匀分散可见块，即正则化蓝噪声掩码。音视频联合训练时视频分支使用 Green3D 掩码而音频分支使用正则化蓝噪声掩码，所有掩码离线预计算为张量并经翻转、归一化和缩放匹配输入体，无需在线估计且训练流程不变，直接针对随机掩码与模态频谱失配的根因。

**关键实验与核心代价：** 在 SSv2 动作识别上，以 top-1 准确率为指标，VideoMAE 基线为 69.6，加入 Green3D 后为 70.8，高于基线，跨域 K400 预训练 SSv2 微调设置下基线为 68.5，本文方法为 69.7，同样高于基线，SIGMA 基线在 SSv2 上为 71.2，加入 Green3D 后为 72.0，高于基线，K400 上则从 81.5 变为 82.1。在音频分类上，AudioMAE 基线在 AS-20k 上为 36.1，加入正则化蓝噪声后为 36.8，高于基线，ESC-50 上从 94.1 变为 94.6，无监督视频对象分割 DAVIS 聚集评估中平均交并比从 29.5 变为 38.2，高于基线。关键消融显示视频端 Green 掩码在小规模 Kinetics 与 SSv2 上优于蓝噪声与红噪声，音频端蓝噪声优于绿噪声与红噪声，而正则化蓝噪声优于原始蓝噪声，三维 Green3D 优于逐帧二维 Green。代价方面掩码均为离线预计算，论文声称无额外计算开销，但未提供实测延迟、吞吐或显存数据，任务均为分类与分割准确率，未涉及人工主观听测。

**适用边界与深读导览：** 结论成立前提是 ViT-B 骨干、800 轮视频预训练及所列公开基准的离线预训练微调流程，未覆盖流式处理、端侧部署与强遮挡下的失效分析。音视频增益在 VGGSound 联合训练中一致但幅度较小，跨域泛化依赖 SEVERE 协议，其中 UCF-RC 为误差越低越好。深究三维高斯滤波公式、正则化优化伪代码与频域分析可查阅下方方法与消融章节及原文附录。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VideoMAE+Green3D在SSv2上69.6%提升至70.8%，SIGMA上71.2%提升至72.0%，DAVIS聚集从29.5%提升至38.2%且跨框架一致。

- 核心优势：音频正则化蓝噪声使Audio-MAE在AS-20k上36.1%提升至36.8%、ESC-50上94.1%提升至94.6%，并优于原始蓝噪声与红绿变体。

- 核心优势：以与数据无关的高斯滤波白噪声预计算结构化掩码，给出三维绿噪声与四方向聚集分数完整公式，即插替换无需改架构。

- 主要短板：全部公开基准比较均未报告置信区间与显著性检验，音频0.4%至1.1%小增益的稳定性难以判断。

- 主要短板：声称掩码预计算无额外计算开销，却未提供任何延迟、吞吐或显存实测数据支撑该结论。

🔗 **开源资源**

- 论文所列链接：<https://carloshinojosa.me/project/structured-noise-masking> → <https://carloshinojosa.me/project/structured-noise-masking/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 56. [以规模化数据与可扩展模型推进野外舞蹈生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3684-a770f18a11/)

> 英文题目：*[InfiniteDance: Scalable 3D Dance Generation Towards in\-the\-wild Generalization](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3684-a770f18a11/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 1.5/10 | 可复现 5.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3684) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2580.pdf)

👥 **作者与机构**

- Ronghui Li：Tsinghua University
- zhongyuan hu：Tsinghua University
- Li Siyao：S\-Lab, Nanyang Technological University
- youliang zhang：Tsinghua University
- Haozhe Xie：S\-Lab, Nanyang Technological University
- Mingyuan Zhang：S\-Lab, Nanyang Technological University
- Jie Guo：Peng Cheng Laboratory
- Xiu Li：Tsinghua University
- Ziwei Liu：S\-Lab, Nanyang Technological University

📌 **核心摘要**

**问题与瓶颈：** 任务输入为野外音乐片段，输出为与 tempo 与风格匹配的 3D 全身舞蹈序列，包含身体关节、手部手指与面部表情。现有路线一方面受限于 MoCap 数据仅数小时规模与舞种不均衡，单目重建又常伴随足部滑动、穿透、漂浮与抖动，物理仿真虽能压制穿透却因地面摩擦建模不准而引入足部抖动。另一方面已有生成器依赖手工音乐条件与高能量快节奏规则，在慢速或罕见音乐下易坍缩为无结构动作，难以兼顾物理合理性与跨舞种泛化。

**核心思路与方法架构：** 与最接近的 Lodge 等扩散基线相比，本文增量在于以大规模野外配对数据替代小规模受控数据，并以可学习的音乐与舞蹈连续嵌入替代手工节奏规则，再以外检索舞蹈先验与分频专家缓解未见音乐退化。单条样本沿链路流动为野外单人视频经 YOLOv8 切分后由 GVHMR 估计身体运动并由 SMPLest-X 补足 SMPL-X 手部与表情，再经物理仿真做动作模仿以消除穿透与漂浮，最后由足部修复扩散模型仅修正根节点、膝与足部而保持上身不变。生成侧以预训练 MuQ 提取音乐特征并经线性层得到音乐嵌入，以三层残差 RVQ-VAE 将舞蹈映射为离散索引与连续量化嵌入并投影到同一维度，基于 LLaMA3.2-1B 自回归预测舞蹈索引，检索模块从训练集取 Top-10 参考舞蹈加权求和后与音乐嵌入及舞种嵌入经 Cadence-MoE 按频带分专家融合，论文未披露音频采样率与动作帧率故不虚构每秒张量形状。

**关键实验与核心代价：** 在 InfiniteDance 测试集上，本文方法 FIDk 为 30.54，低于 Lodge 的 89.52、FineDance 的 94.39、EDGE 的 96.07 与 Bailando 的 117.38，为生成方法中最低但高于真值 2.55，FIDg 为 16.31 同样为生成方法中最低但高于真值 0.60，FSR 为 5.33%，低于 Lodge 的 6.72% 并为生成方法中最低但高于真值 5.09%，Divk 为 6.23，在生成方法中最高但低于真值 9.37，Divg 为 5.11，低于 Bailando 的 5.28 与真值 7.12，BAS 为 0.2342，高于真值 0.2332 与全部基线。50 名参与者的 40 组两两偏好中，本文对 Bailando、EDGE、FineDance 与 Lodge 的 Our Wins 分别为 88.7 ± 8.9%、76.4 ± 7.7%、74.8 ± 9.1% 与 68.1 ± 11.5%，对真值的 Our Wins 为 34.8 ± 22.6%。消融显示足部修复使 FSR 从 8.89% 变为 5.33% 而 FID 与 BAS 保持可比，检索与双频带专家分别带来 FIDk 从 62.87 变为 38.74 再变为 30.54 的收益，代价是更强调合理性时空间多样性受限。

**适用边界与深读导览：** 结论在 InfiniteDance 的 85% 训练划分与受控重建质量下成立，作者承认 BAS 不适合慢速抒情舞蹈，长静音或突兀舞种切换下跟随性下降，长序列结构因检索偏重 clip 内相似而减弱。项目页提供野外 OOD 可视化可对照试听式观察，公式推导可查下方方法概述中的式 1 与式 3 至式 7，消融与跨数据集数值可查实验结果两表及相邻文字。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在InfiniteDance测试集上FIDk从最强基线89.52降至30.54且FSR最低，并在AIST++、FineDance与未见音乐集上均大幅领先Lodge。

- 核心优势：直接消融分离连续嵌入、检索与双频带专家的增益，检索敏感性与生成到检索距离分析排除简单复制。

- 核心优势：全自动采集链路以GVHMR加SMPLest-X保留手部表情，经物理模仿与足部修复扩散模型将FSR从28.63%降至5.09%。

- 主要短板：无检索基线Divk在消融表为5.49而在检索敏感性表为4.68，FIDk与BAS相同而多样性口径不一致且原文未解释。

- 主要短板：论文未提及代码、权重与数据集获取方式与许可，项目页Demo验证为HTTP404且无未来公开承诺。

- 主要短板：未披露扩散步数T与阈值t_th具体数值，未说明MuQ本体是否冻结，损失权重与优化器类型亦未披露。

🔗 **开源资源**

- 演示资源：<https://infinitedance.github.io/> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 57. [长视频为何听不见：视听证据推理与固定预算压缩解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4938-f394de7bc3/)

> 英文题目：*[Video\-HolmesV2: Can MLLMs Reason with Spatio\-Temporal Audio\-Visual Evidence in Long Videos?](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4938-f394de7bc3/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4938) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8113.pdf)

👥 **作者与机构**

- Zhaoyang Wei：University of Chinese Academy of Sciences, China；Tencent, China
- Zipeng Wang：University of Chinese Academy of Sciences, China
- Yushe Cao：Tsinghua University, China
- Chenhui Qiang：Tencent, China
- Shuaibing Cheng：University of Chinese Academy of Sciences, China
- Xuesong Yang：University of Chinese Academy of Sciences, China
- Sen Nie：University of Chinese Academy of Sciences, China
- Bowen Jiang：University of Chinese Academy of Sciences, China
- Wenchao Ding：Tencent, China
- Yanchao Hao：Tencent, China
- Zheng Wei：Tencent, China
- Xuehui Yu：Tencent, China
- Zhenjun Han：University of Chinese Academy of Sciences, China

📌 **核心摘要**

**问题与瓶颈：** 多模态大语言模型（Multimodal Large Language Models, MLLMs）在短片段感知上表现突出，但长叙事理解仍困难。输入为 600 秒至 7500 秒长视频的图像帧与音频流，输出要求给出多选答案并附视觉与听觉时空证据。现有评测以视觉为中心，把听觉降为次要信号，使模型沦为静默观察者，仅靠视觉模式推测而忽视声学语义。为捕捉短暂易逝证据而增加采样帧数会引发证据与上下文权衡，词元爆炸导致注意力分散，仅看答案准确率无法区分真推理与视觉偏置幻觉。

**核心思路与方法架构：** 与最接近的视觉主导基准及本系列上一代相比，增量在于强制深度音视频耦合与基于证据的评测，并以双流压缩保留证据。构建从 3704 个 10 分钟至 150 分钟的 2024 年后影视叙事出发，经五维可分析性打分、Z 分数去偏、模态一票否决与分歧度分层，生成带时空证据的问答，再经单模态陷阱过滤与交并比大于 0.75 的多数一致校验，最后由专家复核难例。评测以高斯软对齐与 F0.5 语义分合成证据分，仅在答案正确时计入总分。压缩侧以 0.5B 轻量选择器蒸馏 72B 教师的文本相关分，以音频自注意力显著性选出 2048 个音频锚点并经最大余弦映射为视觉分，两路以 0.7 权重融合，在 8192 个视觉词元预算内区分核心集与背景集做细粒度去重与激进池化回补。

**关键实验与核心代价：** 在 Video-HolmesV2 上，Gemini-2.5-Pro 总体 73.2 高于 Gemini-2.5-Flash 65.3 与 GPT-4o 46.9，开源前沿 Qwen3-VL-235B-A22B 为 55.3，本文方法以 Qwen2.5-Omni-7B 为基座达到 44.5，原文标注高于 Qwen2.5-Omni-7B 的 40.7 与 Qwen2.5-VL-32B 的 43.6。证据联合评分显示 Qwen3-VL-235B-A22B 多选 55.1 但证据仅 8.5，总分 34.9，低于 Gemini-2.5-Pro 的多选 73.1、证据 35.2 与总分 54.2。在压缩泛化上，AVUTBench 平均从 64.5 变为 65.5，VideoMME 从 66.0 变为 67.8，ShortVid-Bench 从 70.5 变为 70.8，相对完整词元基线为 101.5%，WorldScene 从 46.8 变为 47.2。代价侧单独音频引导使 VideoMME 从基线 66.0 降至 63.3，扩大至 12288 个视觉与 4096 个音频词元反而降至 66.0，语义打分依赖大模型而无人工听测对照。

**适用边界与深读导览：** 结论成立于影视类富叙事长视频并排除新闻与体育等单模态稀疏类型，要求视觉与听觉缺一不可，未覆盖单模态主导、极端超长与实时部署场景，未提供在线演示与开源产物。摘要称强专有模型不足 60% 准确率，但表 2 总体最高 73.2，仅表 3 联合总分 54.2 不足 60，口径存在字面出入。欲深究构建流水线可查第 3 节，证据度量公式可查第 4 节，双流压缩与消融可查第 5 节表 6 与第 6 节表 4、表 5、表 7。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从3704个2024年后影视叙事经五维打分、Z分数去偏与一票否决筛选784长视频，奠定深度耦合基础。

- 核心优势：以证据条件总分揭露Qwen3-VL多选55.1但证据仅8.5的幻觉红利，凸显评测诊断价值。

- 核心优势：表6全消融保留单音频引导降至63.3的负结果，双流融合以101.5%相对性能超越完整词元基线。

- 主要短板：摘要称不足60%准确率与表2总体73.2存在字面口径出入，仅表3联合54.2不足60。

- 主要短板：语义打分依赖Qwen3大模型代理而无人工主观听测对照，难排除模型偏好。

- 主要短板：全文无真实延迟、吞吐或功耗实测，固定预算泛化与成本未经验证，工程证据仅为口头声称。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 58. [双人对话三维头像：用二维图像监督修正三维伪标签噪声](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5048-51ad672cc9/)

> 英文题目：*[RealDyadic: Synthesizing Realistic Dyadic 3D Dialogue with Neural Appearance Priors](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5048-51ad672cc9/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5048) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8597.pdf)

👥 **作者与机构**

- Lei Zhu：School of Electronic and Computer Engineering, Peking University, Shenzhen,China；International Digital Economy Academy &#40;IDEA&#41;
- Lijian Lin：International Digital Economy Academy &#40;IDEA&#41;
- Ye Zhu：International Digital Economy Academy &#40;IDEA&#41;
- Xuehan Hou：School of Electronic and Computer Engineering, Peking University, Shenzhen,China
- Jiahao Wu：School of Electronic and Computer Engineering, Peking University, Shenzhen,China；International Digital Economy Academy &#40;IDEA&#41;
- Yu Li：International Digital Economy Academy &#40;IDEA&#41;
- Yunfei Liu：International Digital Economy Academy &#40;IDEA&#41;
- Jie Chen：School of Intelligence Science and Engineering, Harbin Institute of Technology；Pengcheng Laboratory, Shenzhen, China；School of Electronic and Computer Engineering, Peking University, Shenzhen,China；AI for Science &#40;AI4S&#41;\-Preferred Program, Peking University Shenzhen Graduate School, China

📌 **核心摘要**

**问题与瓶颈：** 现有音频驱动 3D 头像多为单人说话或聆听单模式，难以在说话与聆听之间平滑切换。最接近的双人基线 DualTalk 直接以 Spectre 等跟踪算法的 3D 伪标签为真值监督，而动态对话中唇部开合快、遮挡多，伪标签存在过度平滑或夸张张开，导致闭唇不准并形成性能上限。原始 2D 视频帧保留像素级对齐的交互形态，可作为外观先验补偿几何误差，但此前 3D 对话工作未利用该信号。

**核心思路与方法架构：** 与仅用 3D 伪标签监督的 DualTalk 相比，本文增量是保留扩散式 3D 运动生成，新增经 3D 高斯泼溅 (3D Gaussian Splatting, 3DGS) 渲染的 2D 光度监督并以交替训练回传梯度。单条样本取等长智能体音频 Aself 与对话者音频 Aother，连同形状参数 β 与是否说话的二值指示 Iself 一起输入，HuBERT 编码得到 Hself 与 Hother，经 Transformer 融合再与 Hself 残差相加并拼接 Iself 得到 Hfuse。Hfuse 按 w 帧分块送入去噪 Transformer (Diffusion Transformer, DiT)，结合前文运动、当前噪声序列、扩散步 n 与 β 直接预测干净运动 X̂，含表情 ψ、颌姿态 θj 与头旋转 θh，每帧 56 维，再经 FLAME 生成顶点。随后以参考图像 Ir 经 DINOv2 提取外观、目标相机位姿 R 投影，经元高斯渲染得粗特征与粗 RGB，再由 StyleUNet 精炼为最终图像，2D 损失经渲染器回传以纠正 3D 运动。

**关键实验与核心代价：** 在 Real-Dialog 测试集 200 个片段身份训练未见条件下，3D 网格的唇部顶点误差 (lip vertex error, LVE, 越低越好) 由 DualTalk 的 2.083 降至本文方法的 1.741，平均顶点误差 (mean vertex error, MVE, 越低越好) 由 1.382 降至 1.225，语音唇强度相关系数 (Speech and Lip Intensity Correlation Coefficient, SLCC, 越高越好) 由 0.707 升至 0.791，平均时间错位 (Mean Temporal Misalignment, MTM, 越低越好) 由 4.321 降至 4.015。2D 质量上，分布真实感指标 (Fréchet Inception Distance, FID, 越低越好) 由 SadTalker 的 24.35 降至 21.31，身份余弦相似度 (identity cosine similarity, CSIM, 越高越好) 由 0.723 升至 0.832，唇同步误差置信度 (lip sync error confidence, LSE-C, 越高越好) 由 5.136 升至 5.382，唇同步误差距离 (lip sync error distance, LSE-D, 越低越好) 由 7.427 降至 7.296。人工平均意见分 (Mean Opinion Score, MOS, 15 名参与者，1-5 分越高越好) 与上述代理指标方向一致，如说话者唇同步准确度 (S-Lip Sync Accuracy) 由 DualTalk 的 4.0 升至本文方法的 4.1。消融显示双音频融合使 MVE 由 1.542 降至 1.401，引入第二阶段后峰值信噪比 (Peak Signal-to-Noise Ratio, PSNR, 越高越好) 由 18.97 升至 23.25，但需额外渲染与交替训练开销，原文未披露推理时延或实时因子。

**适用边界与深读导览：** 结论成立依赖双人同框视频、TalkNet 离线说话指示、FLAME 拓扑与参考图像外观，未覆盖多人对话、极端头部姿态与实时部署，作者亦承认非面部区域存在轻微伪影。身份泛化仅在同分布采集的未见身份上验证，演示页原文未提及。消融表基线的 LVE 为 0.269、本文方法为 0.174，而主表 Real-Dialog 测试集上 DualTalk 的 LVE 为 2.083、本文方法为 1.741，原文如此报告，存在字面量级出入，原文未解释。欲深究扩散去噪与交替训练目标可查下方方法概述和架构，欲核对主对比与消融数值可查实验结果表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Real-Dialog上LVE由2.083降至1.741且MVE等五项3D指标同步领先DualTalk等强基线。

- 核心优势：在2D六项指标上FID由24.35降至21.31且CSIM升至0.832实现真实感与唇同步同步领先。

- 核心优势：提出双音频融合加残差与说话指示并以3DGS渲染的2D光度损失交替回传纠正伪标签噪声。

- 主要短板：消融表LVE为0.174量级与主表1.741相差约10倍且多表存在排版错位无法逐格还原。

- 主要短板：主观MOS仅15名参与者且未报告置信区间与盲测协议，FD与SID表错位无法核对。

- 主要短板：扩散总步数、窗口长度、权重系数与硬件时长等关键训练配置缺失较多。

🔗 **开源资源**

- 代码相关资源：<https://github.com/Pixel-Talk/RealDyadic> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 60. [体型决定动作： Odoriko 统一文本音乐视频生成的形状感知框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3176-3e3456e88b/)

> 英文题目：*[Odoriko: A Shape\-Aware Multimodal Diffusion Framework for Human Motion](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3176-3e3456e88b/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 4.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3176) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/216.pdf)

👥 **作者与机构**

- Dongseok Shim：Sony Group Corporation
- Julian Tanke：Sony AI
- Kengo Uchida：Sony AI
- christian simon：Sony Group Corporation
- Koichi Saito：Sony AI
- Takashi Shibuya：Sony AI
- Shusuke Takahashi：Sony Group Corporation
- Yuki Mitsufuji：Sony Group Corporation；Sony AI

📌 **核心摘要**

**问题与瓶颈：** 人体动作生成需根据文本指令、音乐音频与视频观测合成关节运动时序，输出为包含根节点高度、平面速度与关节转角的姿态序列。以往单模态专家模型需为每种条件维护独立架构与训练管线，近期统一模型虽在单一骨干中兼容多条件，却将全部受试者视为形态等价。性别模板、肢体比例与质量分布等生物形态差异会系统改变步态与动力学，平均化处理使语义内容与形状相关运动学相互纠缠，难以实现与执行者一致的可控合成，且形状影响随语义表达与节奏动力而变化，统一建模仍缺乏探索。

**核心思路与方法架构：** 与最接近的统一基线相比，Odoriko 保留数据域扩散与冻结模态编码器思路，增量在于以形状感知运动变换器分阶段注入形态先验。文本经 T5-Base 编码器提取词级上下文并经 CLIP 编码器提取句级全局表示，音乐波形经 Jukebox 编码器与 EDGE 变换器编码并重采样对齐，视频经冻结 TRAM 编码器压缩，二维关键点经 DWPose 提取 18 关节点并经轻量 MLP 适配器投影。上述时序特征与加噪动作序列融合后送入混合变换器，前半建立跨模态语义对齐并注入性别模板 token，后半移除文本 token 以降低注意力开销并注入 β 变换 token 以调制精细运动学。形状条件模式直接给定性别与 SMPL 形状系数，形状估计模式以可学习 token 联合重建动作并预测性别与 β，缺失标注时以占位符实现形状不可知训练。推理采用 UniPC 高阶求解器迭代去噪，并在估计模式对全轨迹逐时刻预测取平均以稳定形状估计。

**关键实验与核心代价：** 在 HumanML3D 文本到动作基准上，Odoriko 以 44M 参数取得 Top-3 R-Precision 为 0.805，高于多模态基线 GENMO 的 0.632，且 FID 为 0.103，低于 GENMO 的 0.216。但 Top-3 R-Precision 仍低于同表专用方法 MoMask 的 0.807，且 FID 仍高于 MoMask 的 0.045，其中 R-Precision 越高越好而 FID 越低越好，两项均略逊于 MoMask。在 FineDance 音乐到舞蹈基准上，FIDk 为 37.73，低于 LODGE++ 的 40.77。FIDg 为 25.36，低于同表次优 Bailando 的 28.17。BAS 为 0.2496，高于 LODGE++ 的 0.2423。在 EMDB 相机空间估计上，PA-MPJPE 为 41.1，低于 GENMO 的 42.5。MPJPE 为 70.2，低于 GENMO 的 73.0。但加速度误差为 7.5，高于 GVHMR 的 3.6。形状消融显示以典型体形替代真实形态后生成与估计指标同步退化，采样在 25 步左右饱和且同预算下 UniPC 略优于 DDIM。本文未开展人工主观听测，均为客观运动指标与形状属性预测器评价。

**适用边界与深读导览：** 结论在具备 SMPL 性别与 β 标注或以占位符退化运行时成立，FineDance 缺乏形态真值故仅验证形状不可知生成，多人场景依赖二维关键点提供空间指引，加速度指标与实时部署成本尚未占优。项目页提供相同条件不同体形的可视化示例，可对照跳跃高度与窄板行走平衡差异。欲深究旋转不变表示、两阶段注入与损失权重及消融细节，可查阅下方方法概述与实验结果对应表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以形状感知运动变换器分阶段注入性别模板与连续β token实现形态与语义解耦且设计完整。

- 核心优势：在HumanML3D、FineDance与EMDB多公开基准上超越统一基线GENMO并附直接形状消融支撑。

- 核心优势：提出性别与β反射四项指标及生物力学验证，生成动作保留女性大于男性的真实运动学方向。

- 主要短板：EMDB加速度误差7.5显著差于GVHMR的3.6，且3DPW上PA-MPJPE为41.1差于GENMO的34.6存在平滑与泛化代价。

- 主要短板：未披露优化器学习率批量大小训练步数与硬件时长等关键训练配置，复现步骤存在缺口。

- 主要短板：全序列离线去噪且未声明流式因果约束，未提供RTF延迟与硬件实测，部署价值仅停留于口头。

🔗 **开源资源**

- 论文所列链接：<https://dsshim0125.github.io/odoriko.github.io/> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 61. [统一动作合成与理解：共享词表自回归如何装下九种任务](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3374-b3b9dcdb22/)

> 英文题目：*[VersatileMotion: A Unified Framework for Motion Synthesis and Comprehension](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3374-b3b9dcdb22/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)；[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 6.5/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3374) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1172.pdf)

👥 **作者与机构**

- Zeyu Ling：Zhejiang University, Hangzhou, China
- Bo Han：ByteDance, Hangzhou, China
- Shiyang Li：Zhejiang University, Hangzhou, China
- Jikang Cheng：University of Chinese Academy of Sciences, Hangzhou, China
- Hongdeng Shen：University of Chinese Academy of Sciences, Hangzhou, China
- Changqing Zou：Zhejiang University, Hangzhou, China；Zhejiang Lab, Hangzhou, China

📌 **核心摘要**

**问题与瓶颈：** 人体动作建模需同时处理文本到动作、音乐到舞蹈、语音到手势、动作到文本描述、动作预测、动作补间与多人交互，输入涉及文字、音频与历史动作，输出为三维人体运动序列。扩散类方法在姿态或隐空间去噪，每类条件常需专用编码与对齐结构，且只能由噪声映射到数据，无法自然完成由动作到语言的理解。离散自回归路线把动作量化为词元后做下一词元预测，理论上可共享词表与目标，但现有分词器多为根相对、非因果、帧级单向量编码，丢失世界坐标根轨迹，与前向解码不一致，且音频配对与多人带文本标注数据稀缺。

**核心思路与方法架构：** 与最接近的文本动作自回归基线相比，实质增量是保留世界坐标的因果二维体分词、约 380K 个片段的统一 SMPL 语料 MotionHub 与单解码器共享词表建模，保留下一词元预测而不增加任务专用结构。沿一条 30 fps 样本追踪，SMPL 状态经时域因果卷积与人体维度自注意力编码为低维体词元，一个词元打包根位置与速度，其余词元各存一个关节 6D 旋转，再经有限标量量化得到离散序列并展平为运动词元，与子词文本词元和音频 VQ 词元共享多模态词表。不同任务被编排为指令、条件与回复三段式，多人按智能体拼接并共享码本，训练分通用预训练与通用监督微调两阶段，分别采用数据比例与任务均匀双通道采样以兼顾广度与稀缺音频任务。

**关键实验与核心代价：** 在 HumanML3D 单人文本到动作上使用自训练 TMR 特征评测，VersatileMotion 的 FID 为 0.062，低于 MotionStreamer 的 0.065，R-Precision Top-3 为 0.692，低于 MotionStreamer 的 0.715，呈现保真度占优而检索精度互有高低的格局。在 MotionHub 上其 FID 为 0.098，低于 Go-To-Zero 的 0.101。在双人文本到动作上其 R-Precision 为 0.473，低于 InterMask 的 0.508，FID 为 0.51，高于 InterMask 的 0.43。在动作到文本上 HumanML3D 的 R-Precision 为 0.686，高于 TM2T 的 0.536。在单帧加文本补间上 FID 为 0.166，低于 MotionGPT3 的 0.276。在 AIST++ 音乐到舞蹈上 FID 为 0.152，动力学 FID 为 24.85，加入文本后 FID 变为 0.138。正文未报告人体动作主观自然度评价，舞蹈到音乐仅报告节拍对齐与 FAD 类客观指标而无人工听测。代价方面，二维体分词在生成上优于一维残差向量量化，64K 码本利用率降为 59.2%，更大语言骨干仅小幅降低 FID。

**适用边界与深读导览：** 结论成立依赖统一为 30 fps 的 SMPL 表示、自训练 TMR 特征与 MotionHub 划分，双人对比存在评测坐标不一致，跨模态组合如文本加音频到舞蹈缺乏独立基准约束，流式与任意长度声称无延迟实测支撑。未说明演示页与权重分发。深究因果分词与双通道采样可查下方方法概述和架构及实验结果中重建与消融对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：因果时空二维体分词保留世界坐标根轨迹并严格因果卷积，与前向自回归解码一致且支持多人拼接。

- 核心优势：单模型在HumanML3D与MotionHub上FID均为可比方法最低，且联合生成理解双向均改善并有随机初始化因果对照。

- 核心优势：覆盖文本动作互转、预测补间、长序列与音乐舞蹈等多任务，并在多项公开基准上对比强专用基线。

- 主要短板：双人评测中多数基线丢弃绝对根位置需回注真值根轨迹而本文直接世界坐标评测，比较条件不完全公平。

- 主要短板：声称支持流式与任意长度生成却无RTF、前瞻延迟与硬件实测支撑，仅为口头工程声明。

- 主要短板：舞蹈到音乐仅报告节拍对齐与FAD类客观指标而无人工听测，语音到手势正文未给出可核对具体数值。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 62. [多模态统一控制如何实现音视频联合生成中的身份音色与结构约束](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3470-ce80e40b8f/)

> 英文题目：*[MMControl: Unified Multi\-Modal Control for Joint Audio\-Video Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3470-ce80e40b8f/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 5.9/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3470) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1567.pdf)

👥 **作者与机构**

- Liyang Li：Zhejiang University, Hangzhou, China
- Wen Wang：Zhejiang University, Hangzhou, China
- Canyu Zhao：Zhejiang University, Hangzhou, China
- Tianjian Feng：Zhejiang University, Hangzhou, China
- Zhiyue Zhao：Zhejiang University, Hangzhou, China
- Hao Chen：Zhejiang University, Hangzhou, China
- Chunhua Shen：Zhejiang University, Hangzhou, China

📌 **核心摘要**

**问题与瓶颈：** 任务是从结构化文本提示 T 生成时间同步的视频 ν 与音频 α，并可选接受参考图像 Iref、参考音频 Aref 与结构序列 S 的约束，其中 S 在本文中实例化为深度图或姿态序列。现有路线多为视觉中心或音频中心，前者用旁路模块控制几何结构却欠建模声学条件，后者强调语音引导却难以产出自然对齐的音视频序列。分散在两个模态的解耦控制难以保持跨模态同步，而直接微调整个联合扩散变换器又会破坏预训练的生成先验与协同关联。

**核心思路与方法架构：** 与最接近基线的实质增量是冻结 LTX-2 19B 联合主干并新增统一接口与双路可调旁路，保留预训练联合先验，只训练模态专属的控制通路。沿一条样本看，参考图像经变分自编码器得到 zimg 并与结构帧隐变量拼接为视觉控制 V，参考音频隐变量与静音占位拼接为声学控制 A，各自附带二值掩码 Mv 和 Ma 以区分参考内容与待生成位置。融合序列经模态专属上下文投影器送入交错在偶数层主干旁的可训练旁路块，提炼的上下文提示经零初始化投影以门控残差方式注入主干，推理时用 γv 和 γa 独立调节视觉与声学影响强度。生成分两阶段进行，先在 h/2×w/2 低分辨率下建立语义与音色基座，再经上采样器与冻结蒸馏适配器以截断噪声表做 3 步精修并关闭无分类器引导。

**关键实验与核心代价：** 在各含 200 个样本的音频驱动与深度条件评测中，深度结构控制的原文指标 Mean MAE ×100 越低越好，最强可比基线 VACE 为 5.35，MMControl 为 4.52，低于 VACE，同口径下 VideoComposer 为 15.41，亦高于 MMControl。姿态结构控制的同指标上，最强可比基线 VACE 为 3.29，MMControl 为 3.07，低于 VACE，而 Text2Video-Zero 的 6.40 与 ControlVideo 的 6.59 更高。音频驱动方面正文称 MMControl 在同步指标 Sync-C 上最高，在文本 CLIP 相似度与主体 DINO 相似度上领先，而 Hallo3 在动态程度 Dynamic Degree 上更高。补充音频侧单点数值为说话人相似度 SIM-o 0.2574、自然度代理指标 UTMOS 3.49 与加权词错率 (Word Error Rate, WER) 7.96%，原文未给出可比基线对照。主导代价是训练本身较轻，在 4 张 H200 GPU 上以每卡批量 2 与 2 步梯度累积训练 7200 步约 12 小时，但原文未披露推理时延、实时率或显存占用，也未提供可核对的定量消融。

**适用边界与深读导览：** 结论成立前提是 Hallo3 的 30000 样本策展子集、时长不短于 2.0 s 且参考音频与目标视频段不重叠，以及 Grounded-SAM-2、Depth-Anything-v2、DWPose 与 Qwen2.5-Omni 构成的伪标签链路，作者未来工作明确指向多人或对话场景的跨说话人同步与长时连贯，以及多样控制模态与未见嗓音风格的适应。原文未说明代码、权重、数据集与演示页状态。欲深究公式含义与双流注入细节可查下方方法概述和架构，欲核对误差数值与基线范围可查实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结19B联合主干并以零初始化门控残差注入双路旁路，保留预训练联合先验只训练模态专属控制通路。

- 核心优势：深度MAE×100为4.52低于VACE的5.35，姿态3.07低于VACE的3.29，在同期强基线下取得可交叉核对的结构精度领先。

- 核心优势：以最短2.0s与参考音频目标段不重叠防止信息泄漏，并明确给出训练硬件批量步数与评测协议细节。

- 主要短板：多组件主张下无定量消融，掩码通道与双流独立性及γ连续调节贡献仅靠定性四格图示支撑。

- 主要短板：人类总体分3.58与SIM-o 0.2574、UTMOS 3.49及WER 7.96%缺听众数、置信区间与可比基线，仅凭代理指标难证感知更优。

- 主要短板：未披露推理时延、实时率或显存占用，无端到端部署实测，工程价值仅停留于主张层面。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 63. [文本驱动的说话人偶如何在原场景中稳定交互](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4099-5dedce738e/)

> 英文题目：*[Making Avatars Interact: Towards Text\-Driven Human\-Object Interaction for Controllable Talking Avatars](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4099-5dedce738e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4099) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4488.pdf)

👥 **作者与机构**

- youliang zhang：Tsinghua University；Tencent Hunyuan
- zhengguang zhou：Tencent Hunyuan
- Zhentao Yu：Tencent Hunyuan
- Ziyao Huang：Tencent Hunyuan
- Teng Hu：Shanghai Jiao Tong University；Tencent Hunyuan
- Sen Liang：University of Science and Technology of China；Tencent Hunyuan
- Guozhen Zhang：Nanjing University；Tencent Hunyuan
- Ziqiao Peng：Renmin University of China；Tencent Hunyuan
- Shunkai Li：Tencent Hunyuan
- Yi Chen：Tencent Hunyuan
- Zixiang Zhou：Tencent Hunyuan
- Yuan Zhou：Tencent Hunyuan
- Qinglin Lu：Tencent Hunyuan
- Xiu Li：Tsinghua University

📌 **核心摘要**

**问题与瓶颈：** 本文研究面向说话数字人的接地人-物交互视频生成，输入为 1 张参考图像、1 段结构化交互文本与 1 段语音音频，输出为保持初始场景完整并完成指定物体交互且口唇同步的全身说话人视频。现有音频驱动路线直接学习声学特征到像素的映射，缺乏对物体形态与环境布局的显式建模，只能生成以面部为主的低动态动作，难以执行拿起、放置与接触式交互。姿态驱动路线依赖预先给定的骨骼序列，获取成本高且常与参考图像场景错位，也未建模物体形变，主体一致性路线则借用参考主体外观生成全新场景，不保留原场景世界。由此形成两重困难，场景-动作接地要求从图像中定位文本所指物体并规划时空合理的交互，稀疏文本控制则引发可控性与视觉质量难以兼得的权衡。

**核心思路与方法架构：** 与最接近的单流音频或姿态驱动基线相比，本文增量在于将感知规划与视频合成解耦为同构双流并行共生，保留 Diffusion Transformer 主干而新增层间运动到视频对齐器实现结构引导。感知交互模块将参考图像以前置环境帧方式放在虚拟时刻 -1，并用重映射旋转位置编码避免干扰运动序列时序，文本编码器输出与 ACTION 或 HOI 任务嵌入拼接后经交叉注意力控制生成纯动作或人-物交互运动，运动被定义为骨骼关键点与物体框轨迹渲染成的 RGB 序列。音频交互感知生成模块用 Wav2Vec 提取当前帧前后语境窗内的语音特征并经交叉注意力注入，训练早期以人脸掩膜将音频影响约束在面部以稳定口唇同步学习。运动到视频对齐器取感知流每层输出残差，经双线性插值上采样到视频特征尺寸并经零初始化线性层逐层加到生成流对应块输入，使视频在生成全程跟随演进中的结构运动而不出现骨骼线重影。三阶段课程先独立预训练感知流的检测、续写与无先验混合生成能力，再让生成流先学较弱的音频条件后学较强运动结构约束，最后联合微调以支持文本、音频与运动的任意组合输入。

**关键实验与核心代价：** 在包含 400 张图像与 600 个测试用例的 GroundInter 基准上，50 个真实场景子集的对比显示 Ours 的 VLM-QA 为 28.49，高于 Wan-S2V 的 24.97，HQ 为 0.910，高于 Wan-S2V 的 0.851，OQ 为 0.135，高于 Wan-S2V 的 0.115，Syncconf 为 5.51，高于 Wan-S2V 的 5.36。原文另称音频驱动变体 TA2V 在交互指标上相对 Wan-S2V 取得约 180% 的 HQ 提升与约 111% 的 OQ 提升，同时 DINO 主体与参考一致性保持可比，口唇同步在人-物交互场景下亦优于全部音频驱动基线。消融显示环境感知训练中加入检测数据与检测加续写数据后 VLM-QA 从 26.36 升至 28.89，HQ 从 0.826 升至 0.925，联合生成显著优于冻结感知流的级联管线与无感知流的文本图像音频直接生成，且先音频后音频加运动的训练显著优于一开始就联合训练。代价方面感知流将运动短边约束为 256 像素以降低开销但仍增加参数量，联合微调与推理时延的完整对照置于补充材料，原文未披露 RTF 或端侧实测吞吐，人工评测仅为 20 名参与者在 50 组样本上的二选一偏好而无 MOS 均值与置信区间，神经代理指标与人工听测的一致性未做量化。

**适用边界与深读导览：** 结论成立前提为单人场景与参考图像中目标物体可见可定位，作者明确承认尚未处理多人参与的人-物交互，也未覆盖强遮挡、快速大位移或长时复杂多步交互的失效分析。评测以 jimeng4.0 生成图为主，仅 50 例真实场景验证泛化，图 1 以左 5 组日常物体交互加右 2 组动作与说话共 7 组实例展示形态，正文未提供可试听的音频演示页。需深究流匹配目标与残差注入公式可查阅下文方法概述和架构对式 1 至式 7 的逐式解读，需核对交互质量与对齐权衡可查阅下文实验结果对真实场景表与运动表示消融表的对照。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同构双流并行共生经层间残差上采样与零初始化线性层逐层注入，实现运动规划与视频合成协同演进。

- 核心优势：在真实场景50例与完整PIM消融链上VLM-QA交互与Syncconf同步指标全面领先Wan-S2V等强基线。

- 主要短板：仅报告Syncconf与20人50样本二选一偏好，无MOS均值置信区间与盲测协议，主客观一致性未量化。

- 主要短板：联合微调30%音频加15%运动加60%联合生成合计超100%且未解释互斥重叠，存在字面算术出入。

- 主要短板：原文未披露RTF或端侧实测吞吐，推理时延对照置于补充材料，工程部署证据缺失。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 64. [多态症状下联邦原型为何需要保留拓扑结构](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4289-03b0e26a29/)

> 英文题目：*[FedMental: Topology\-Aware Federated Prototype Learning for Polymorphic Multimodal Psychiatry](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4289-03b0e26a29/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[联邦学习](/audio-research-portal/papers/?concept=method.federated)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4289) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5276.pdf)

👥 **作者与机构**

- Haoyu Li：School of Computer Science, Wuhan University, Wuhan, China
- He Li：School of Computer Science, Wuhan University, Wuhan, China
- Wenke Huang：Nanyang Technological University, Singapore
- Yujing Rao：School of Computer Science, Wuhan University, Wuhan, China
- Xiaofen Zong：Renmin Hospital of Wuhan University, Wuhan, China
- Mang Ye：School of Computer Science, Wuhan University, Wuhan, China；Taikang Center for Life and Medical Sciences, Wuhan University, Wuhan, China

📌 **核心摘要**

**问题与瓶颈：** 精神科诊断正从主观量表观察转向基于音频、视觉和文本信号的多模态客观评估，而联邦学习 (Federated Learning, FL) 被视为多中心协作且不集中敏感患者数据的自然框架。本文将视图定义为传感模态与医院采集协议的组合，输入为各中心问诊片段的多视图序列，输出为健康对照与双相 I 型、双相 II 型、重度抑郁和精神分裂症等类别标签。现有原型联邦方法隐含单峰高斯假设，把同一类别内不同表现亚型的特征取平均，形成语义混杂的嵌合原型，例如把激越与迟滞等冲突信号中和，从而导致梯度冲突与表征坍缩。这一失效在精神科多中心数据中尤为严重，因为同一诊断内部存在多峰流形结构，而粗粒度平均在客户端均值阶段就已抹去中心内部的拓扑多样性。

**核心思路与方法架构：** 与最接近的 FPL 先在客户端取均值再聚类不同，FedMental 保留按类别与视图分组的亚采样样本级嵌入再到服务端做无参数聚类，同时保留客户端本地模型更新与服务端加权平均的基本联邦流程。沿一条三视图问诊样本追踪，共享的多分支特征提取器将音频、视觉和文本分别映射为视图表示 \(z^{(v)} \in \mathbb{R}^{d}\)，分类器给出类别概率，交叉熵损失维持任务监督。在每轮本地训练后，客户端以保留率 \(\gamma\) 随机亚采样高层嵌入并与模型参数一同上传，服务端按类别与视图汇成全局池，再用无参数 FINCH 按余弦相似度自适应划分簇并取簇内均值形成多模态原型库。客户端以视图内模式对齐 (Intra-View Mode Alignment, IVMA) 按温度 \(\tau_{agg}\) 计算软分配权重并构造混合原型锚定本地特征，同时以跨视图语义对比 (Cross-View Semantic Contrast, CVSC) 按温度 \(\tau_{cross}\) 用 InfoNCE 目标拉近同类跨视图原型并排斥异类原型，总目标为交叉熵与两项对齐损失的加权和。整个过程为离线多轮联邦优化，本地参数持续更新而全局原型库每轮重建，通信代价由嵌入保留率与模型参数量共同决定。

**关键实验与核心代价：** 在真实多中心 Psycare 基准上，FedMental 总体准确率为 46.32%，高于 FedAvg 的 37.49%，论文报告的绝对增量为 8.83 个百分点，且在健康对照、双相 II 型、重度抑郁和精神分裂症四个类别上均高于表中其余基线，仅在双相 I 型上低于 FPL 与 FedPLVM。在补充视觉基准上，Digits 平均准确率为 83.61%，高于 FedAvg 的 79.20%，论文报告增量为 4.41 个百分点，Office-Caltech 平均准确率为 66.32%，高于 FedAvg 的 54.90%，论文报告增量为 11.42 个百分点，同时高于原型基线 FedPLVM 的 59.33%。消融显示仅引入 IVMA 或仅引入 CVSC 均能高于基础配置，而两者结合在 Office-Caltech 上达到 66.32%，在 Psycare 上达到 46.32%，为三组评测中的最高值。代价方面，上传样本级嵌入增加了常规参数聚合之外的通信开销，亚采样用于控制该开销但具体保留率未在主文披露，超参数敏感性分析给出 \(\lambda_{1}\) 在 10.0 至 12.0 附近最优等区间结论，t-SNE 仅作定性诊断而定量拓扑指标与隐私泄露诊断均推迟至补充材料，主文未提供人工听测或延迟吞吐实测，本任务为分类准确率评测而不涉及语音质量主客观对比。

**适用边界与深读导览：** 上述结论成立前提为已评测的异构划分，即 Psycare 的 7 个客户端非重叠视图组合、Digits 的 20 个客户端按 4 个域分配以及 Office-Caltech 的 10 个客户端按 4 个域分配，未覆盖未见医院或未见视图的泛化、形式化隐私保证与端侧部署约束。论文明确将亚采样视为通信控制而非形式化隐私保证，且未主张临床诊断效力，补充视觉实验仅用于支撑拓扑保持聚合的一致性而非证明精神科特异性。欲深究 FINCH 聚类与双目标损失的公式含义可查阅方法概述和架构，欲核对分域细分与消融数值可查阅实验结果，欲复现训练配置与缺失项可查阅细节详述与局限与问题。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：与FPL先在客户端取均值再聚类不同，保留按类别视图分组的亚采样样本级嵌入再做服务端无参数FINCH聚类，完整保留中心内部拓扑多样性。

- 核心优势：在Psycare总体46.32%及Digits83.61%、Office-Caltech66.32%上同时超越FedAvg与FedPLVM等强原型基线，并含IVMA与CVSC四行直接消融验证协同必要性。

- 主要短板：主文未报告置信区间与显著性检验，t-SNE仅作定性诊断而定量拓扑指标与隐私泄露诊断均推迟至补充材料。

- 主要短板：主文未披露嵌入保留率γ与损失权重温度的确切取值及本地轮数T、特征维度d与预处理硬件时长等关键复现配置。

- 主要短板：样本级嵌入上传带来额外通信开销但主文未量化，且全过程为离线联邦优化而无延迟吞吐RTF与端侧部署实测。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 65. [条件流匹配如何实现视觉引导的声学高亮](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4418-39523d4a35/)

> 英文题目：*[Conditional Flow Matching for Visually\-Guided Acoustic Highlighting](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4418-39523d4a35/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 6.4/10 | 清晰度 6.9/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4418) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5822.pdf)

👥 **作者与机构**

- Hugo Malard：LTCI, Télécom Paris, Institut Polytechnique de Paris
- Gael Le Lan：Meta
- Daniel Wong：Meta
- David Alon：Meta
- YI\-CHIAO WU：Meta
- Sanjeel Parekh：Meta

📌 **核心摘要**

**问题与瓶颈：** 视觉引导的声学高亮（Visually-guided Acoustic Highlighting, VisAH）以失衡混音与伴随视频为输入，输出与画面显著性一致的均衡混音，本质是重调人声、音乐与音效三类声源的相对响度。已有判别式路线假设失衡输入与专业混音之间存在一一映射，直接回归目标波形，但在同一视频可对应多种合理高亮版本与多种退化版本的分布级多对多不确定下难以成立。流匹配类迭代生成进一步放大了早期决策风险，首步即须判定增强或压低哪一路声源，微小误差会沿后续步骤累积并偏离数据流形，导致整体失衡。

**核心思路与方法架构：** 与最接近的判别式 VisAH 基线相比，本文保留双 U-Net 谱图与波形主干并以其预训练权重初始化，将任务改为从失衡分布到均衡分布的条件流匹配（Conditional Flow Matching, CFM），新增推出损失与音频感知的视觉条件适配器。以 1 秒 44.1 kHz 单声道输入为例，约 44100 个采样点的波形与对应谱图进入双分支 U-Net，CLIP 视觉帧特征与 CLAP 音频特征在 CLIP 第 18 层经低维投影交叉注意力融合，再经时序 Transformer 交叉注意力注入 U-Net 隐空间，正弦时间嵌入提供流时刻条件，欧拉积分以 4 步从失衡音频走向均衡音频。CLIP 主干保留预训练权重不重训，适配器以零初始化可学习标量逐步融入音频线索，U-Net 向量场估计器与适配器联合学习，推理按整段离线执行，未主张流式或实时。

**关键实验与核心代价：** 在 Muddy Mix Dataset 上，VisAH-FM（CLIP-CLAP 条件）对最强可比判别式 VisAH（CLIP-CLAP 条件）的 ImageBind 分数（ImageBind score, IB Score, 越高越好 ↑）从 28.82 升至 29.12，KL 散度（Kullback-Leibler divergence, KLD, 越低越好 ↓）从 11.28 降至 9.70，响度差异（loudness difference, LDif, 越低越好 ↓）从 9.60 降至 7.77，幅度距离（magnitude distance, Mag, 越低越好 ↓）从 10.27 降至 8.28，包络距离（envelope distance, Env, 越低越好 ↓）从 3.56 降至 2.74，时间对齐 Wasserstein 距离（Wasserstein distance, Was, 越低越好 ↓）从 0.80 降至 0.63。去掉推出损失后 KLD 从 9.79 升至 10.99，LDif 从 7.87 升至 9.48，一致性损失反而使 KLD 升至 14.58 明显退化。定性可视化显示推出损失训练的模型能可靠增强语音而常规流模型不能，每步输出均为逼真音频因而步数可作为高亮强度调节旋钮。在压低过强音乐与音效的案例上该模型也优于判别式基线，轨迹曲率与方差明显降低并保持终点一致。4 步循环带来的额外开销较小，计算主要由每段运行一次的 CLIP 约 300 M 参数与 CLAP 约 31 M 参数主导，U-Net 估计器约 60 M 参数较轻。

**适用边界与深读导览：** 结论成立前提为电影域 Muddy Mix 伪造失衡数据与人声、音乐、音效三分类评价，依赖分离模型估计响度，未覆盖真实日常采集与强干扰部署场景，偶发伪影仍需改进，论文提及项目页可对照试听但输入未给出网址。欲深究流速度场目标与推出损失形式可查下方方法概述和架构，消融与轨迹线性分析可查实验结果。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以条件流匹配重构多对多分布输运并给出完整速度场目标与推出损失公式，设计自洽可验证。

- 核心优势：在六项信号与语义指标上均超越最强可比判别式基线，并附推出损失与多模态条件的直接消融支撑。

- 主要短板：人工评测仅13名参与者与9个视频且含MovieGen生成视频，未报告盲测协议与显著性检验。

- 主要短板：结论限于电影域伪造失衡与三类声源，LDif依赖分离模型估计，未验证真实日常与强干扰泛化。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 66. [缺失模态下先判可信再逐步对齐的情感分析框架](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4858-c0f596e409/)

> 英文题目：*[Progressive Representation Learning for Multimodal Sentiment Analysis with Incomplete Modalities](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4858-c0f596e409/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.4/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4858) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7751.pdf)

👥 **作者与机构**

- Jindi Bao：PCA Lab, School of Computer Science and Engineering, Nanjing University of
- Jianjun Qian：PCA Lab, School of Computer Science and Engineering, Nanjing University of
- Mengkai Yan：College of Computer Science and Software Engineering, Hohai University
- Jian Yang：PCA Lab, School of Computer Science and Engineering, Nanjing University of；PCA Lab, School of Intelligence Science and Technology, Nanjing University

📌 **核心摘要**

**问题与瓶颈：** 多模态情感极性分析以文本、语音和视觉三路信号为输入，输出情感极性或强度。现有生成式补全与蒸馏式迁移仍沿用平等融合范式，没有区分缺失模态与完好模态的重要性差异。论文用 Fisher 信息矩阵的迹度量有效信息，发现关键帧缺失会使梯度能量大幅下降，而直接融合会把方向偏离的辅助特征引入完好模态。随缺失率上升，缺失条件下特征与完好特征在高维空间的相位差持续增大，这是融合失稳的直接表现。

**核心思路与方法架构：** 与平等融合基线相比，实质增量是先用自适应模态可靠性估计器选出主导模态，再用渐进交互模块让辅助模态向主导模态逐步对齐，同时保留各模态独立编码器。语言采用 300 维 GloVe 嵌入与 768 维 BERT-base-uncased 隐状态，视觉为 Facet 提供的 35 维面部动作单元表示，语音为 COVAREP 提取的 74 维描述子，原文仅对 CMU-MOSEI 提及 20 Hz 与 15 Hz 采样，未指明对应模态。可靠性估计同时计算分类置信度和 Fisher 信息矩阵迹并按训练轮次动态加权，早期依赖置信度，后期转向 Fisher 信息。交互阶段按迭代步数调节单模态自精炼与跨模态交互的比重，分解器把主导特征投影到辅助空间并约束投影与残差正交，再用去噪网络清理残差后更新辅助特征。

**关键实验与核心代价：** 在模态间缺失下，CMU-MOSEI 平均 F1 分数 PRLF 为 76.24 高于 HRLF 的 75.63 与 UMDF 的 74.24，完备模态 PRLF 为 85.44 高于同表其他基线，SIMS 平均 PRLF 为 81.19 高于 LNLN 的 80.86 与 EMOE 的 80.12，MOSI 平均 PRLF 在表 1 中为 77.02、在表 4 至表 6 中为 77.11，原文如此报告，存在字面算术出入，原文未解释，均高于 HRLF 的 76.74 与 UMDF 的 75.56。模态内随机缺失下缺失率 0.9 时 PRLF 在 MOSI 与 MOSEI 的 F1 分数仍为 60 与 70，三数据集全缺失率平均 F1 分数 PRLF 为 72.48、78.82、75.04，均高于 EMOE 与 LNLN 对应值。主导代价是迭代步数增至 5 时性能回落，去除渐进交互后 MOSI 平均从 77.11 降至 71.32，完备模态从 85.78 降至 79.33。原文未披露训练设备、时长与推理时延等成本实测。

**适用边界与深读导览：** 结论成立前提是以零向量替代缺失特征、训练时缺失率恒定但每轮更换随机种子生成不同缺失模式、测试遵循 CorrKD 设置并在 5 个随机种子上平均，覆盖文本主导的中英文评论与影视视频，未覆盖真实硬件故障分布与强噪声部署场景。深究 Fisher 信息近似分解可查第 3.3 节公式 3 至公式 9，渐进对齐与相位约束细节可查第 3.4 节公式 13 至公式 22，迭代步数与模块消融可查第 4.3 节表格与图 5，动态权重与特征分布可查图 6 至图 7。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MOSI、MOSEI、SIMS三公开集模态间缺失平均F1均超越最强鲁棒基线且完备模态保持最优。

- 核心优势：去除渐进交互与可靠性估计器等直接消融降幅分层清晰，迭代步数4达峰支撑设计取舍。

- 主要短板：MOSI平均值在表1与表4至表6间77.02与77.11字面出入且单模态列转写错位未解释。

- 主要短板：全文未提及代码权重数据集链接且无可验证官方HTTPS资源URL。

- 主要短板：未披露优化器学习率批量轮数编码器层数与训练设备时长等关键复现配置。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 67. [说话人无关的文化感知手势生成：数据表示与实时扩散的协同](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4963-dcb2e838fd/)

> 英文题目：*[SICAGE: Speaker\-Independent Culture\-Aware Gesture Generation using TED4C\-L Dataset](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4963-dcb2e838fd/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [域泛化](/audio-research-portal/papers/?concept=method.domain-generalization)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4963) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8226.pdf)

👥 **作者与机构**

- Ariel Gjaci：Italian Institute of Technology, Genoa, Italy
- Antonio Sgorbissa：University of Genoa, Genoa, Italy
- Vittorio Murino：Italian Institute of Technology, Genoa, Italy

📌 **核心摘要**

**问题与瓶颈：** 随话手势生成需由语音与文本驱动合成与语义及节律协调的上半身动作，输入为音频波形与转写文本，输出为连续 3D 关节点运动序列。既有文化感知方法多在说话人相关划分下评测，同一说话人同时出现在训练与测试中，模型易记住个人风格而非群体级文化模式，文化标签的可迁移性无法验证。文化边界本身难以定义，既有数据集或规模小，或缺少公开文化标注，或每种文化仅约 20 位说话人，难以支撑跨说话人泛化研究。单靠离散文化标签或隐式注意力难以在未见说话人上同时保持动作真实感与文化一致性，这是本文要解决的失效因果。

**核心思路与方法架构：** 与最接近的无显式文化条件基线相比，本文增量在于以说话人无关文化嵌入显式条件化扩散手势生成器，其余音频文本与种子动作通路保持可比。为一条 5 秒样本追踪，16 kHz 音频提取 64 维对数梅尔谱、起始强度与 1024 维 wav2vec 特征，文本由 LaBSE 句嵌入表示，动作取 15 FPS 下 9 个上半身关节点的 75 帧 6D 表示并经 VQVAE 编为 25 个词元。文化分支对音频文本用独立前馈网络加注意力池化拼接投影，Fishr 或对抗目标加监督对比损失迫使嵌入判别文化而淡化说话人身份，运动不参与该分支以避免推理时不可得。ALaDiT 将 1 秒种子 5 个词元与加噪 4 秒目标 20 个词元拼接，低层音频上下文经窗口注意力池化对齐为 25 个词元做交叉注意力，高层句子与文化嵌入经 AdaIN 注入，10 层 Transformer 去噪后经 VQVAE 解码输出动作，50 步扩散下 4 秒动作可在 14 ms 内生成。

**关键实验与核心代价：** 在 TED4C-L 说话人不相交测试集上经 10 次抽样 3000 例评测，ALaDiT 加 Fishr 嵌入在 FGD 上从无文化条件的 1.60 变为 1.03 而低于对抗变体的 1.53，在文化表达 CE F1 上从 43.41 变为 44.61 而高于对抗变体的 42.71，节拍对齐 BAS 从 22.51 变为 22.63，语义相关 SRGR 从 67.72 变为 68.09，多样性从 109.50 变为 110.27。跨架构比较中同为 Fishr 条件时 MDM 的 FGD 从 15.58 变为 7.59，DSG+ 加对齐后 FGD 从 4.89 变为 2.52 但仍不及 ALaDiT 的 1.03。20 位参与者的 11 点人工评分中 Fishr 平均 6.06 高于对抗的 5.65，文化匹配 6.16 高于无文化条件的 5.81，真实动作仍最高，未使用 UTMOS 等神经代理指标。主导收益来自 Fishr 说话人无关嵌入与多模态对齐损失的组合，去除对齐后 FGD 回升至 1.36 且 CE F1 回落至 43.37，仅 SRGR 微升至 68.17，离散独热标签与无域正则变体均未同时达到最优。

**适用边界与深读导览：** 结论依赖国家加语言粗粒度文化分组，原文明确不视为内部同质，仅假设组间存在可检测的群体关联模式，细粒度文化、手部手指与语言韵律语义的解耦仍未解决。未覆盖长时对话、遮挡模糊下的可靠手部跟踪及端侧部署实测，实时性仅以 14 ms 断言而未披露硬件条件。项目页提供数据集、代码与生成示例，可对照日语紧凑与意大利语大幅度等定性现象查阅。欲深究 Fishr 梯度方差惩罚与对抗梯度反转的训练细节可查方法概述和架构，消融与跨基线显著性可查实验结果两表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一ALaDiT内Fishr将FGD从1.60降至1.03且CE F1升至44.61，附10次抽样与配对t检验及直接消融支撑。

- 核心优势：将每位说话人视为域，以Fishr梯度方差惩罚与对抗GRL加对比损失学习说话人无关文化嵌入。

- 核心优势：跨MDM与DSG+同特征同扩散步对照并保留FGD退化负结果与加对齐正向消融，证据链完整。

- 主要短板：50步扩散4秒动作14ms内生成仅为断言，未披露测试硬件与RTF延迟测量协议。

- 主要短板：文化仅为国家加语言粗粒度实用分组，运动分类仅约45%对25%基线，语言韵律语义解耦仍未解决。

🔗 **开源资源**

- 论文所列链接：<https://arielgjaci.com/sicage> → <https://arielgjaci.com/sicage/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 68. [音乐与文本如何共同驱动高保真舞蹈视频生成](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6108-950bc5a1c5/)

> 英文题目：*[OmniDance: Multimodal Driven Dance Video Generation with Large\-scale Internet Data](/posts/conference-eccv-2026-conference-paper-id-eccv2026-6108-950bc5a1c5/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 5.9/10 | 清晰度 7.0/10 | 影响力 5.6/10 | 开源 0.0/10 | 可复现 6.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

会议来源（eccv2026\-6108）：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6108) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf)

同一论文的其他会议记录

- eccv2026\-4238（排行榜第 73 名） · [单篇解读](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4238-34ba9d092e/) · [官方记录](https://eccv.ecva.net/virtual/2026/poster/4238) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf)

👥 **作者与机构**

- Kaixing Yang：Renmin University of China, Beijing, China
- Jiashu Zhu：AMAP, Alibaba Group, Beijing, China
- Xulong Tang：Malou Tech Inc, Plano, Texas, USA
- Ziqiao Peng：Renmin University of China, Beijing, China
- Xiangyue Zhang：Wuhan University, Wuhan, China
- Chubin Chen：Tsinghua University, Beijing, China
- Puwei Wang：Renmin University of China, Beijing, China
- Jiahong Wu：AMAP, Alibaba Group, Beijing, China
- Xiangxiang Chu：AMAP, Alibaba Group, Beijing, China
- Hongyan Liu：Tsinghua University, Beijing, China
- Jun He：Renmin University of China, Beijing, China

📌 **核心摘要**

**问题与瓶颈：** 舞蹈视频生成以单张参考图像加文本描述或音乐音频为输入，输出 5 秒、16 FPS 的全身舞蹈视频，要求人物身份稳定、画面保真且动作与音乐节拍对齐。现有两阶段路线先由音乐预测二维关键点或三维 SMPL 参数再驱动图像动画，受肢体遮挡与三维监督稀缺制约，难以兼顾表现力与视觉质量。端到端路线虽直接合成像素，但多在小规模数据上训练且未把无音频监督的视频生成基础模型与音乐条件做原理性结合，音乐与文本在全部网络层直接竞争表征，节拍级时间动态与全局语义布局相互干扰。

**核心思路与方法架构：** 与保留文本图像到视频主干并在所有层同等注入音乐的最接近基线相比，OmniDance 的增量是按深度渐进增强音乐残差并用由易到难课程与按时间分工的引导策略解耦两种模态。单条样本以 16 FPS、704 × 1280 的 77 帧片段为例，像素先经时空变分自编码器按 (4, 16, 16) 压缩为隐变量，首帧作为参考图像与编舞文本经 umT5-XXL 编码为语义条件，音乐波形经 MERT 编码为节拍与能量线索，三者在 30 个扩散 Transformer 块中交互。每个块在原有自注意力、文本交叉注意力和前馈网络之外新增一路音乐交叉注意力，其残差按 (ℓ / L) 的 γ 次方缩放，γ 取 1.5，浅层以文本主导建立动作布局，深层逐步放大音乐以精修节奏化位移。训练分三阶段推进，第一阶段只做文本图像到视频适配并冻结音乐分支，第二阶段联合文本图像到视频与音乐文本图像到视频并零初始化音乐残差投影，第三阶段加入纯音乐图像到视频以摆脱对文本的依赖。推理沿流匹配轨迹文本权重从 5 衰减至 1、音乐权重从 4 衰减至 2，两者均衰减但文本衰减更快，相对重心由文本转向音乐，并用滑动窗口复用上一片段末帧作为下一窗口起始帧以延长序列，原文未说明严格因果或实时流式属性。

**关键实验与核心代价：** 在 CIPE-Dance 自留 100 个片段测试集上，音乐图像到视频任务中 OmniDance 以成像质量 65.61 高于 Hallo2 的 64.09，以节拍对齐分数 0.293 高于 WAN-S2V 的 0.283 并略超真值 0.288，以几何保真度 FIDg 1.64 低于 Hallo2 的 1.81，但动力学保真度 FIDk 17.55 差于 Hallo2 的 16.49，美学质量 54.96 低于 WAN-S2V 的 55.81。文本图像到视频任务中 OmniDance 以成像质量 67.74 高于 WAN2.2-TI2V-5B 的 64.66，以运动平滑度 99.24 高于该基线的 98.08，以节拍对齐分数 0.259 高于该基线的 0.252，总体一致性 12.53 与 CogVideoX1.5-5B 的 12.53 并列。评测均为 VBench 代理指标与基于 ViTPose 关键点的运动特征计算，未提供人工主观 MOS 或 ABX 听测，无法验证听感与代理指标的一致性。消融显示去掉深度感知缩放后音乐文本图像到视频的运动平滑度从 99.22 回落至 93.74、节拍对齐分数从 0.287 回落至 0.257。代价方面，全量训练在 32 张 NVIDIA H20 GPU 上约 70 小时，单张 H20 推理 5 秒视频文本或纯音乐约 4.5 分钟，音乐文本双条件约 7.2 分钟，显存约 40GB，尚不支持实时生成。

**适用边界与深读导览：** 现有结论成立于单人、场景稳定且首帧人物清晰可见的短片段舞蹈，覆盖 30 余种舞种与影棚、舞台、街头和居家环境，未覆盖多人共舞、镜面反射、剧烈镜头运动与长时叙事编排。原文给出 https://github.com/AMAP-ML/OmniDance 项目页链接，具体代码与数据集下载及许可细节在正文中未详述。欲深究流匹配速度场与深度缩放公式、课程三阶段冻结边界与按时间分工的引导权重，可查阅下方方法概述和架构与实验结果中的消融表。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：每层新增音乐交叉注意力并以(l/L)^1.5深度缩放解耦文本全局语义与音乐节拍动态，公式与三阶段课程完整自洽。

- 核心优势：在MI2V/TI2V/MTI2V上对比Hallo2等强基线并给出架构与训练策略直接消融，节拍对齐达0.293接近真值0.288。

- 主要短板：全部质量与对齐结论仅基于VBench等代理指标，未提供任何人工MOS/CMOS/ABX听测人数与置信区间，主客观一致性未知。

- 主要短板：仅在CIPE-Dance自留100片段内部测试且无统计显著性与跨数据集验证，部分消融反超全模型且FIDk差于Hallo2暴露权衡未解决。

- 主要短板：项目页虽HTTP200可访问但账本明确未确认代码权重数据集已开放，正文未说明权重获取下载许可与演示，无法核对开放产物。

🔗 **开源资源**

- 论文所列链接：<https://github.com/AMAP-ML/OmniDance> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 69. [用错配样本教会流匹配生成语义一致的全身语音手势](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3630-06b1b0f05c/)

> 英文题目：*[HolisticSemGes: Semantic Grounding of Holistic Co\-Speech Gesture Generation with Contrastive Flow\-Matching](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3630-06b1b0f05c/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 6.4/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3630) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2271.pdf)

👥 **作者与机构**

- Lanmiao Liu：Max Planck Institute for Psycholinguistics；Donders Institute for Brain Cognition and Behaviour；Utrecht University
- Esam Ghaleb：Max Planck Institute for Psycholinguistics；Donders Institute for Brain Cognition and Behaviour
- asli ozyurek：Max Planck Institute for Psycholinguistics；Donders Institute for Brain Cognition and Behaviour
- Zerrin Yumak：Utrecht University

📌 **核心摘要**

**问题与瓶颈：** 任务输入为同步语音音频与文本转写，输出为 SMPL-X 参数表示的全身手势序列，覆盖手部、上身、下身与面部四个区域，需在时间轴上与语音节奏和语义保持一致。现有整体式管线多将运动按部位切分编码，并把语音语义分别注入各区域，缺乏指向单一全身复合表示的对齐，容易出现手部具语义而头脸保持中性的跨通道不一致。主导的扩散模型与流匹配方法以均方误差或似然类目标做分布拟合，训练仅见语义一致样本而未对比不一致备选，因而倾向生成与节奏对齐的通用摆动，难以形成稀疏的隐喻性与指示性手势。

**核心思路与方法架构：** 与最接近的流匹配基线相比，本文保留两阶段先量化后生成路线，增量在于引入语义感知复合模块与对比流匹配约束。沿一条样本追踪，原始波形经 HuBERT 编码为音频特征，转写经 BERT 编码为文本特征，四路运动经残差向量量化变分自编码器压缩为潜序列并拼接归一为全身复合潜变量，三者经投影头映射到同一维度并做 ℓ2 归一化。融合后的音频文本条件经时间交叉注意力注入带噪运动潜变量，流网络预测条件速度场，正样本速度指向真实轨迹，负样本速度来自错配音频文本对及复用同一噪声种子的错配手势潜变量，目标以吸引项减去排斥项的方式同时靠近正确方向并远离错误方向，推理时由噪声经微分方程积分得到全身潜变量，再拆分回各区域并经码本量化与解码器重建。

**关键实验与核心代价：** 在 BEAT2 全 25 人划分与 SHOW 全 4 人划分上，以 Fréchet Gesture Distance (FGD ↓)、Beat Consistency (BC ↑) 与 Diversity (↑) 为指标，对比 TalkSHOW、EMAGE、RAG-Gesture、GestureLSM 与最强可比基线 SemTalk，本方法在 BEAT2 上 FGD 为 2.247，低于 SemTalk 在同一指标上的 4.264。在同一 BEAT2 划分上本方法 BC 为 0.780，高于 SemTalk 在同一指标上的 0.727，Diversity 为 120，高于 SemTalk 在同一指标上的 116。在同一 SHOW 划分上本方法 FGD 为 18.92，低于 SemTalk 在同一指标上的 20.17，BC 为 0.831，高于 SemTalk 在同一指标上的 0.829，Diversity 为 112，高于 SemTalk 在同一指标上的 110。消融显示去掉复合对齐或改用标准流匹配均使 FGD 回升且多样性下降，30 名英美母语者在 24 段视频的 5 点量表上对自然度与内容时间对齐给出更高评分。代价为第一阶段 800 epochs 约 140 小时与第二阶段 1000 epochs 约 63 小时，均在单块 NVIDIA A100 GPU 上完成，原文未披露推理步数、求解器、RTF 或时延实测。

**适用边界与深读导览：** 结论成立于英语演讲类语音、SMPL-X 网格与上述两种数据集划分，未覆盖多语言、歌唱、强噪声或实时交互部署，也未验证长时一致性与面部细粒度表情。项目页提供示例视频，可对照基线观察话语标记与否定因果片段的手势差异。欲深究序列级余弦与 InfoNCE 对称损失、对比流匹配目标与采样解码细节，可查阅下方方法概述与实验结果章节的公式与表格。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在BEAT2与SHOW两库三指标上均领先最强基线SemTalk，BEAT2上FGD从4.264降至2.247且有直接消融支撑。

- 核心优势：提出SACM全身复合潜空间与对比流匹配吸引减排斥目标，机制完整并给出余弦与InfoNCE对称损失表述。

- 主要短板：主观评测正文未给出具体均值数值与置信区间，仅以星号标注显著性且细节置于补充材料。

- 主要短板：码本大小、层数与各λ、α、τ取值及推理步数求解器均未说明，关键复现配置缺失较多。

- 主要短板：标题在SemConFlow与HolisticSemGes间混用且项目页拼写为HoliticSemGes，存在命名口径不一致。

🔗 **开源资源**

- 论文所列链接：<https://marcos452.github.io/HoliticSemGes/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 70. [模态冲突与线索差异下说谎检测如何按样本加权与分工](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3964-6395921ed6/)

> 英文题目：*[MoMCE: Mixture of Modality and Cue Experts for Multimodal Deception Detection](/posts/conference-eccv-2026-conference-paper-id-eccv2026-3964-6395921ed6/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.9/10 | 技术严谨 6.5/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3964) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3859.pdf)

👥 **作者与机构**

- Dongliang Zhu：Wuhan University
- Ruimin Hu：Wuhan University
- Zitong Yu：Great Bay University；Dongguan Key Laboratory for Intelligence and Information Technology
- Xiaobao Guo：Nanyang Technological University
- Mei Wang：Wuhan University
- Shuo Ye：Great Bay University
- Fei Ma：Guangdong Laboratory of Artificial Intelligence and Digital Economy &#40;SZ&#41;
- Xiaochun Cao：Sun Yat\-sen University

📌 **核心摘要**

**问题与瓶颈：** 音视频欺骗检测以视频段的人脸视觉流与语音声学流为输入，输出是否说谎的二分类判定。心理学证据表明说谎者难以在多模态上保持一致，例如表情受控但声音紧张，或声音平稳但表情泄露，导致各模态贡献随样本变化。同一模态内线索也高度个体化，视觉上有人眼动明显、有人依赖细微表情，音频上有人语速停顿变化、有人依赖音调情绪变化。现有自适应融合多对所有样本采用相同策略，无法处理冲突样本的错误路由，而依赖单一特征空间的编码器难以覆盖多样化个体线索，泛化受限。

**核心思路与方法架构：** 与对所有样本采用固定融合的最接近基线相比，实质增量是把模态与线索均视为专家并用可学习提示做样本级路由，保留共享主干以控制成本。单条视频段 U 先经 AlphaPose 截取人脸并均匀采样 64 帧，缩放到 160 × 160 像素后由 2D-CNN 编为 256 维特征，音频流由 1D-CNN 编为 512 维特征，两路再线性投影到 768 维统一空间并用跨模态注意力构建第三路交互表示。对视觉与音频分支，每层在冻结的 ViT 或 W2V2 共享 Transformer 块前拼接门控提示与专家提示，门控提示经自注意力感知上下文后投影为路由分 \(s\) 并经 Softmax 得权重 \(\alpha\)，加权融合 8 个线索专家的输出得到模态表示 \(Y_{v}\)、\(Y_{a}\) 与交互表示 \(Y_{i}\)。模态级再抽取模态门控提示计算分数 \(u\) 与权重 \(\beta\)，加权得融合表示 \(Y_{c}\) 并经前馈网络输出预测，全过程为离线整段推理，未声称流式或严格因果。

**关键实验与核心代价：** 在 DOLOS 数据集上，准确率 ACC 从 DLF-BRAM 的 78.86% 变为 MoMCE 的 79.10%，F1 分数从 82.27% 变为 82.38%，AUC 从 77.72% 变为 78.09%，三项均高于所列最强基线。在 Bag-of-Lies 数据集上，ACC 从 60.05% 变为 61.09%，高于该基线，但 F1 为 52.91%，低于 FacialCueNet 的 63.26%，AUC 为 60.93%，略低于 DLF-BRAM 的 61.07%。在 MU3D 数据集上，ACC 从 57.64% 变为 58.58%，F1 从 60.07% 变为 60.35%，AUC 从 57.19% 变为 58.69%，三项均高于所列可比基线，合计 9 个指标中 7 项最好。跨域三组平均 ACC 从 PECL 音频分支的 54.58% 变为 MoMCE 的 57.75%，12 个指标中 8 项最好，但已较域内 79.10% 大幅回落。主导收益来自两路混合专家协同，完整模型在 DOLOS 上为 79.10%，而仅保留 MoME 的变体为 61.73% 与仅保留 MoCE 的变体为 65.62%，去除线索多样性损失后 Bag-of-Lies 的 F1 从 52.91% 变为 33.81%，明显回落。原文未提供可核对的参数量、显存占用、RTF 或推理时延，仅称效率分析见未提供的附录。

**适用边界与深读导览：** 结论成立前提是遵循原文的域内划分与人脸加音频双模态输入，未覆盖肢体动作丰富场景、强域偏移下的稳定性以及实时部署约束，跨域平均 ACC 已回落至 57.75% 即为例证。论文摘要声称代码可通过链接获取，但输入全文未给出可核验仓库地址，主张的稀疏路由与专家分工需结合可视化谨慎解读。欲深究提示路由与熵约束公式推导可查阅下方方法概述和架构，欲核对域内域外与消融细节可查阅下方实验结果与细节详述。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在DOLOS、BOL、MU3D三公开集域内9指标中7项最好且跨域12指标中8项最好，并保留BOL的F1负结果诚实披露。

- 核心优势：双层提示路由以可学习门控提示生成样本级模态与线索权重，并配一致性熵约束与多样性损失公式完整自洽。

- 主要短板：原文表1中MoMCE的BOL的AUC为60.93%而消融表为60.95%存在字面算术出入且CEDL与Ldiv命名不一致。

- 主要短板：跨域平均ACC从域内79.10%大幅回落至57.75%且BOL的F1仅52.91%远低于FCN的63.26%暴露泛化与召回短板。

- 主要短板：摘要声称代码可通过链接获取但输入全文未给出可核验仓库地址且权重脚本检查点均未提及。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 71. [时间与跨模态对齐如何改善声画视频描述](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4311-6b5d21288e/)

> 英文题目：*[Temporal and Cross\-modal Alignment for Enhanced Audiovisual Video Captioning](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4311-6b5d21288e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.1/10 | 技术严谨 6.6/10 | 实验充分 6.5/10 | 清晰度 5.2/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4311) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5342.pdf)

👥 **作者与机构**

- Chen Zhao：Nanjing University, State Key Laboratory for Novel Software Technology, China
- Jiajun Ma：Nanjing University, State Key Laboratory for Novel Software Technology, China
- Qilong Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Tiehan Fan：Nanjing University, State Key Laboratory for Novel Software Technology, China
- Hongyu Li：机构信息未能从会议 PDF 纯文本可靠映射
- Zhuoliang Kang：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaoming Wei：机构信息未能从会议 PDF 纯文本可靠映射
- Jian Yang：Nanjing University, State Key Laboratory for Novel Software Technology, China
- Ying Tai：Nanjing University, State Key Laboratory for Novel Software Technology, China

📌 **核心摘要**

**问题与瓶颈：** 视听视频描述任务以同步采集的视频帧与音频波形为输入，输出需交代人物外观动作、场景氛围、镜头运动、语音转写、音色情绪及声源归属与先后因果的稠密叙述。现有视觉中心路线将音频视为冗余，全模态大模型虽联合建模却出现模态脱离。一是按先视觉后听觉分段叙述，丢失声画交织的时序逻辑。二是在多人对话与瞬态撞击中将话语错配给错误人物或把环境声误作人物发声。这类模型无法处理声先画后 anticipation 与动作后跟声响 feedback 等细粒度因果，构成统一感知的核心障碍。

**核心思路与方法架构：** 与最接近的 Qwen3-Omni 基线相比，本文保留其统一 Transformer 音视频理解骨干，实质增量是以 Observer-Checker-Corrector 数据管线生产高保真对齐描述并以高密度交互语料做监督微调与解耦评测约束。沿一条 10 秒多人对话片段追踪，全局感知观察器以 Gemini-3-Pro 通读音视频流，按强制清单生成带亚秒时间戳与实体级指代的原始高密度描述。随后三路 forensic 核查并行工作，音频核查器独立审计音轨的转写保真与音色韵律，视觉核查器在静音视频上审计人物动态与时空逻辑并采用 Doubao-1.8，音视频片段核查器以 Gemini-3-Flash 按 2 秒滑窗逐段校验声源归属与先后顺序并输出违规清单。纠正器以 Gemini-3-Pro 融合原始描述与三份审计报告，修正幻觉并重建绑定与时序，最终语料用于对 Qwen3-Omni 30B-A3B 做 LoRA 监督微调，其中外部核查模型冻结，仅基座适配参数更新，整体为离线描述，不涉及流式因果约束。

**关键实验与核心代价：** 在 Video-SALMONN-2 基准上以 Miss ↓ 与 Total ↓ 衡量，TCA-Captioner 为 12.9 与 31.5，低于 AVoCaDO 的 21.1 与 37.3，但 Total 略高于闭源 Gemini-2.5-Pro 的 31.3，Miss 则为同表最低。在 UGC-VideoCap 基准上以 Audio ↑、Visual ↑ 与 Avg ↑ 衡量，TCA-Captioner 为 73.8、76.0 与 74.2，超过 AVoCaDO 的 73.0、74.6 与 73.2 以及基座 Qwen3-Omni 的 67.5、74.8 与 71.5，Detail 为 72.9。在自建 TCA-Bench 上以绑定准确率与时序 F1 衡量，TCA-Captioner 绑定总值 73.2 与时序总值 76.9，接近两倍于 Qwen3-Omni 的 42.5 与 47.9，接近闭源 Gemini-3.0-Pro 的 76.8 与 80.0 并全面超过 Gemini-3.0-Flash 的 70.1 与 72.0。关键消融显示全量 OCC 绑定 73.2 与时序 76.9 明显高于仅观察器的 66.5 与 69.8，音频核查将音频分从 57.6 提升至 61.5，视觉核查将视觉分从 56.1 提升至 64.8，但单加音频核查时序从 69.8 回落至 68.1，存在局部退化。主导代价为每 10 秒视频约 21949 个词元，其中片段核查占 8705 个，评测依赖 GPT-4.1 与 GPT-4o 担任裁判，未提供人工主观听测与延迟吞吐实测。

**适用边界与深读导览：** 结论成立前提为短时高密度多人交互片段，TCA-Bench 聚焦 5 秒至 30 秒的综艺与群像对话，训练语料亦筛选多说话人噪声对话与动作撞击等难例，对长视频、稀疏事件与非人物环境声的泛化未经验证。重度依赖闭源 Gemini 系列与 Doubao-1.8 生成与核查，且每 10 秒消耗上万词元，伦理声明限定为 CC BY-NC-SA 4.0 非商业研究并禁止生物识别与监控用途。欲深究三路核查分工与滑动窗口校验可查阅第 3.2 节，绑定对与时序三元组定义与解耦评分公式可查阅第 4.2 节至第 4.3 节，基座与 DPO 对比可查阅表 5 至表 6。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TCA-Captioner在Video-SALMONN-2上Miss降至12.9为同表最低并在UGC-VideoCap上Avg达74.2超越基座与最接近开源对照。

- 核心优势：自建TCA-Bench上绑定73.2与时序76.9接近翻倍于基座42.5与47.9，并设观察器与各核查器直接消融验证分工增益。

- 核心优势：提出观察器三路核查纠正器分工与绑定对时序三元组解耦评测公式，形成可核查的两阶段验证与覆盖率校正设计。

- 主要短板：评测依赖GPT-4.1与GPT-4o担任裁判且Mini偏置对照仅20样本，未提供人工主观评测与统计显著性检验。

- 主要短板：表4中AVoCaDO视觉三项为63.9、62.8与76.7但平均报告为36.8，存在字面算术出入且原文未解释。

- 主要短板：论文未提及代码权重数据集与演示链接且HuggingFace链接404不可用，核心产物均未实际公开。

🔗 **开源资源**

- 论文所列链接：<https://huggingface.co/TCA-Captioner-ECCV-2026> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 72. [分层扩散如何从流行音乐生成结构化编舞](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4335-b2f3f10392/)

> 英文题目：*[HiChor: Hierarchical Choreography Generation from Pop Music with Choreographic Primitives](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4335-b2f3f10392/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.3/10 | 技术严谨 6.2/10 | 实验充分 6.4/10 | 清晰度 6.7/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.6/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4335) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5442.pdf)

👥 **作者与机构**

- Jungsu Kim：Yonsei University, Seoul, Republic of Korea
- Jungwoo Huh：Yonsei University, Seoul, Republic of Korea
- Jeongwook Choi：Yonsei University, Seoul, Republic of Korea
- Wen\-Huang Cheng：National Taiwan University, Taipei, Taiwan
- Jian\-Yu Jiang\-Lin：National Taiwan University, Taipei, Taiwan
- Weisi Lin：Nanyang Technological University, Singapore
- Sanghoon Lee：Yonsei University, Seoul, Republic of Korea

📌 **核心摘要**

**问题与瓶颈：** 现有音乐驱动舞蹈生成多以任意切分的固定长度片段为单元，输入整首流行音乐音频，输出全身关节运动序列，优化目标集中于节拍同步或长序列连贯，却缺少对编舞理论中乐句独立性与能量起伏的显式建模。由此生成动作常在不同乐句重复相似模式，对音乐能量变化响应不足，更接近即兴拼接而非按 4 拍乐句组织、与节拍和能量对齐的专业编舞。根本困难在于单阶段模型将全曲直接映射为连续运动，未区分节拍触发的瞬时加速与能量控制的速度及用力，也未建立乐句级独立表示与乐句间平滑机制。

**核心思路与方法架构：** 与 EDGE 等单阶段扩散基线不同，HiChor 保留 Transformer 扩散主干，改为按 4 拍乐句逐句生成再拼接精修的分层流程。沿一条 30 FPS 下 5 秒共 150 帧的乐句样本看，Librosa 起始强度节拍特征与 RMS 能量特征作为条件，72 维 SMPL 序列为输出，先由节拍感知模型 Dbeat 从高斯噪声经 1000 步去噪生成节拍对齐动作，再由能量感知模型 Denergy 经 ChoreoEdit 加噪复噪注入能量特征，随后将全曲约 110 个乐句拼接后由冻结的 plausibility 模型 Dplausible 以 4800 维 Jukebox 深层特征平滑接缝。语义分支由 Mistral-7B 将高层文本分解为加速度等 6 维特征的高中低强度，经音乐舞蹈关联矩阵映射为节拍与能量贡献并调制各阶段时间戳，从而直击乐句独立性与多级对齐根因。

**关键实验与核心代价：** 在 10 首全曲、共 7,332 秒的 EvalPop 专业采集上，HiChor 乐句多样性 6.44 高于 MEGADance 的 6.29，节拍对齐 0.366 高于 LODGE 的 0.287，乐句级能量对齐 0.642 高于 MEGADance 的 0.603，运动学 FIDk 45.32 低于 SoulDance 的 58.11，但全局能量对齐 0.558 低于 MEGADance 的 0.581，几何学 FIDg 18.20 高于 EDGE 的 18.08，文本风格化 0.85 高于 TM2D 的 0.60，未报告人工主观听测或观感评分，仅以 FID 代理自然度。消融显示去掉能量模块后节拍对齐为 0.722 但能量对齐回落至 0.490 且 FIDk 恶化至 175.63，去掉 plausibility 后能量对齐为 0.710 但 FIDk 为 152.37，证实各阶段互补。代价方面节拍与能量模块共 47M 参数，平均每乐句 3.2 秒、显存 3,413MB，全曲约 6 分钟，plausibility 模块 49M 参数，平均每乐句 4.3 秒、显存 19,411MB，全曲约 8 分钟。

**适用边界与深读导览：** 结论成立依赖于 All-in-One Analyzer 的 4 拍切分准确、流行音乐节拍清晰及 AIST++ 训练覆盖目标动作，未覆盖非 4 拍结构、弱节拍音乐与实时部署，全曲推理耗时与显存远超实时约束。欲深究前向加噪与条件去噪公式、节拍能量相关性损失设计及乐句边界断裂可视化，可查阅下方方法概述和架构、核心创新点与实验结果对应段落。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在EvalPop上乐句多样性6.44、节拍对齐0.366、乐句能量对齐0.642与FIDk45.32四项优于最强可比行，但全局能量对齐0.558不及MEGADance的0.581、FIDg18.20不及EDGE的18.08。

- 核心优势：三模块逐一去除的直接消融显示交叉退化且FIDk恶化至96.70以上，证实节拍感知、能量增强与全局平滑阶段因果分工互补。

- 核心优势：文本风格化得分0.85高于TM2D的0.60与SmooDi的0.55，经LLM分解为6维强度并调制扩散时间戳实现语义可控增强。

- 主要短板：仅以FID代理自然度而未报告人工主观观感评分，且未给出显著性检验，EvalPop仅10首全曲共7332秒外推性弱。

- 主要短板：特征损失权重与softmax温度等关键取值原文未说明，且优化器学习率调度和训练步数等配置缺失较多影响复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 74. [以说话片段与均衡标注改善多模态情绪识别的迁移稳定性](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4511-1f5cc1bb2e/)

> 英文题目：*[SpEmoC: A Balanced Speaker\-Segment Multimodal Emotion Benchmark](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4511-1f5cc1bb2e/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.5/10 | 清晰度 5.3/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4511) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6281.pdf)

👥 **作者与机构**

- Sania Bano：CVPR Lab, Indian Institute of Technology Ropar, India
- Shahzad Ahmad：Østfold University College, Norway
- Santosh Kumar Vipparthi：CVPR Lab, Indian Institute of Technology Ropar, India
- Sukalpa Chanda：Østfold University College, Norway
- Subrahmanyam Murala：CVPR Lab, SCSS, Trinity College Dublin, Ireland

📌 **核心摘要**

**问题与瓶颈：** 口语对话情绪识别需从说话片段同步的视频、音频与文本信号中判别 7 种离散情绪，输入为 3 - 6 秒自然对话片段，输出为单主导情绪标签。现有 MELD 与 CAER 规模多在 13,000 条左右，Neutral 占比高达 34.7 % 至 48.1 %，而 Fear 与 Disgust 常仅占 1.9 % 至 5.5 %，模型易偏向多数类，在 MELD 与 CAER 上不均衡差距多为 6.48 至 23.31，且 Fear 与 Disgust 的 F1 常为 0.0。加之同一剧集角色跨划分复用，测试集并非真正未见，导致少数类建模与跨库泛化不稳定。

**核心思路与方法架构：** 与沿用任意切片、失衡分布并复用角色的已有基准不同，SpEmoC 保留 Ekman 7 类标签体系，改为以对话为中心的说话片段重建数据与划分为核心增量。从 3,100 部时长 ≥ 40 分钟的英文电影或剧集出发，Whisper 模型按词级时间戳切分出至少 12 词且以句末标点结尾的片段，同步抽取同窗口视频帧、FFmpeg 裁剪音频波形与转写文本，并以 YOLOv8 模型要求人脸在 ≥ 90 % 帧中可见，总量约 30 million 帧构成 306,544 个原始片段。对数几率融合将 DistilRoBERTa 模型文本对数几率与 Wav2Vec 2.0 模型音频对数几率经 Softmax 归一化后以 KL 散度惩罚项约束模态一致，取融合分数最大类为伪标签并以 Sigmoid 置信度过滤，再经中性阈值筛选至 50,000 条并由 20 位专家三票多数校验至 30,000 条均衡样本，最后按电影与系列级 70 % / 10 % / 20 % 划分训练、验证与测试，杜绝场景与演员泄漏。

**关键实验与核心代价：** 在 SpEmoC、MELD 与 CAER 的同协议域内评测中，EMOE 模型在 SpEmoC 上 W-F1 为 70.30、Macro-F1 为 70.25，高于其在 MELD 上的 59.04 与 38.19 及在 CAER 上的 36.52 与 15.54；TCL-MAP 模型在 SpEmoC 上为 73.67 与 73.34，高于在 MELD 上的 62.68 与 45.46 及在 CAER 上的 28.26 与 20.99。SpEmoC 上 5 个模型的不均衡差距为 0.05 至 3.28，明显低于 MELD 与 CAER 上的 6.48 至 23.31，且 Fear 与 Disgust 在 SpEmoC 上多为 36.00 至 71.13，而在另两库上常为 0.0。跨库直接迁移中 SpEmoC 训练模型保留非零少数类分数，SpEmoC 预训练后在 MELD 上微调 W-F1 从 59.04 变为 63.26，在 CAER 上从 36.52 变为 38.16，10 % 低数据下亦有提升。主要代价是 306,544 条经两步过滤仅保留 30,000 条，约 15 % 中性样本被有意保留，人口属性为视觉模型估计且经人工抽查，仍为近似值。

**适用边界与深读导览：** 结论成立于英文电影与剧集说话片段、人脸可见且 7 类单标签条件下，未覆盖多语种、自发对话、连续强度与多标签场景，也未验证部署端延迟与成本，数据集依 EULA 受限开放。欲深究对数几率融合公式与阈值筛选可查下方方法概述和架构，欲核对跨库与低数据细节可查下方实验结果。需注意正文称 SpEmoC 上差距均 ≤ 0.65，与表 4 中 MISA 的 3.28 和 EmotionCLIP 的 1.8 不符，以表 4 数值为准。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从3100部英文影视经Whisper对话切分与音视频同步校验构建306544个原始片段并以严格电影系列级划分防泄漏。

- 核心优势：EMOE与TCL-MAP在SpEmoC上Macro-F1达70.25与73.34且少数类Fear与Disgust达36.00至71.13远高于另两库常为0.0。

- 核心优势：20位专家经Ekman指南培训三票多数盲审达Fleiss κ=0.62并从50000条精炼至30000条均衡样本。

- 主要短板：正文称SpEmoC差距均≤0.65与表4中MISA的3.28和EmotionCLIP的1.8直接矛盾，且跨表同格数值多处出入以表格为准。

- 主要短板：中性与人脸阈值经人工试验确定且约15%中性保留较任意，全程未做说话人日志或活跃说话人检测。

- 主要短板：论文未提及代码权重数据集与演示链接且无可验证官方HTTPS资源URL，数据集仅依EULA受限承诺开放。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 75. [语音与文本如何同时驱动连贯全身动作](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4899-8de9739552/)

> 英文题目：*[Multi\-Modal Controlled Coherent Motion Generation](/posts/conference-eccv-2026-conference-paper-id-eccv2026-4899-8de9739552/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 6.9/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4899) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7905.pdf)

👥 **作者与机构**

- Yifei Liu：South China University of Technology；Joy Future Academy
- Qiong Cao：Joy Future Academy
- Hongwei Yi：Peking University
- Huaiguang Jiang：South China University of Technology
- Changxing Ding：South China University of Technology

📌 **核心摘要**

**问题与瓶颈：** 本文面向同一时段内多条件并发驱动的 3D 虚拟人全身动作生成，输入为语音音频、文本描述与 XY 平面轨迹，输出为每帧包含身体姿态与面部手部细节的运动序列。现有方法受对齐多模态数据稀缺限制，只能每次处理一种模态再顺序拼接或加权求和，语音到手势数据中站立姿态占优使语音分支修正力压制文本分支，伪文本以语音转写稿代替动作描述则在推理时难以泛化到行走与坐立等下肢动作。上述失衡导致上身手势与下身位移不匹配、轨迹漂移与动作跳变，难以实现边走边说等自然协同。

**核心思路与方法架构：** 与加权求和基线直接混合不同模态预测不同，MOCO 保留运动扩散模型 MDM 范式并将每步去噪按身体部位解耦，上身由语音驱动、下身由文本驱动并在下一步前重新加噪融合以迭代协调。沿一条样本观察，N 帧运动表示为 N × 491 维张量，其中身体姿态占 205 维、面部与手部细节占 286 维，文本经 CLIP 模型编码为 512 维向量、音频经 Wav2Vec2 模型编码为 N × 768 维特征、轨迹编码为 N × 2 维 XY 位置。四个基于 Transformer 的去噪器分别负责文本到动作、语音到手势、轨迹到速度与语音到细节，文本分支以自注意力融入语义、序列条件分支以交叉注意力建模对齐，前两者在 HumanML3D 数据集的 AMASS 子集上训练、后两者在 BEAT2 数据集子集上训练。轨迹分支先单独完成速度向量去噪并以可微分正运动学与 LBFGS 优化器贴合给定轨迹，再将其速度分量代入身体动作预测以约束全局位移，面部手部在无音频区间以空条件保持连续，整体为离线全序列生成并以 DiffCollage 方法平滑区间边界，从而让各模态在整体运动上下文中逐步对齐。

**关键实验与核心代价：** 在自建的 1000 个多模态测试片段（40 条下肢文本、694 个音频、8 位说话人）上，MOCO 在文本到动作的 FID+ 上以 0.862 低于加权求和的 1.335 与 SynTalker 的 0.985，在 R1 上以 24.6 高于 SynTalker 的 9.8 与加权求和的 6.8，在 M2T 上以 0.649 高于 SynTalker 的 0.601，在 M2M 上以 0.639 高于 SynTalker 的 0.603，显示文本对齐优势明确。语音到手势侧呈现分化，MOCO 的 FID-A 为 3.83 高于加权求和的 2.20，BC 为 2.72 低于加权求和的 4.08，L1div 为 8.62 低于 SynTalker 的 9.12，说明节拍同步与多样性未全面占优。关键消融显示每步融合不可或缺，仅在 t = 0 时合并的变体 TSR 从 0.90 升至 1.17 并出现时序断裂，身体掩码改用腿与脊柱时 FID+ 从 0.862 升至 1.234 且 R1 从 24.6 降至 7.9。用户偏好研究中 MOCO 在文本跟随上以 99.0% 优于伪文本基线的 1.0%，在节拍同步上以 74.5% 优于伪文本的 13.0%，训练与推理耗时与显存等代价原文未披露。

**适用边界与深读导览：** 结论成立依赖上身归语音、下身归文本的固定空间划分与受控组合一致性评测，当文本要求挥手等上肢动作或轨迹与语音节奏冲突时该划分不再成立，图 4 (d) 已显示起坐时脚部滑动等伪影。图 1 需对照阅读，图中共有 5 个英文文本标签分别对应行走、侧步后坐、保持坐姿、起身与前行，标为 Zoom In 的两处时间局部放大均位于左侧，右侧小图为给定轨迹的俯视图，左侧上下各有一条独立的浅蓝色音频波形，颜色用于区分文字标签且未提供以深浅编码时间或以波形标注节拍的图例。欲深究联合条件分解、速度引导优化与大语言模型时间线掩码组合可查阅下文方法概述与实验结果对应公式与消融表，补充视频可对照基线观察协调性差异。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：每步按身体部位解耦去噪并重新加噪融合，无需对齐多模态数据即可实现语音文本并发控制。

- 核心优势：文本到动作四列全面领先可比基线，FID+以0.862与R1以24.6大幅超越SynTalker的0.985与9.8。

- 核心优势：四组直接消融验证空间划分与每步融合因果必要性，仅t=0合并时TSR从0.90升至1.17并伴随时序断裂。

- 主要短板：语音侧FID-A以3.83与BC以2.72均未领先加权求和，轨迹控制仅定性展示无误差量化，用户研究无MOS与置信区间。

- 主要短板：表3中Variant2的BC以2.75略高于完整模型的2.72，与正文称显著降低节拍一致性的表述存在张力。

- 主要短板：引导强度s取值与编码器冻结状态未说明，学习率批量优化器硬件时长缺失，附录B推导与附录F复杂度未提供。

🔗 **开源资源**

- 论文所列链接：<https://feifeifeiliu.github.io/MOCO> → <https://feifeifeiliu.github.io/MOCO/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---

### 76. [边说话边做事的动作可控生成：手势与动作解耦及大规模伴随语音数据集](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5059-71fbdcdfad/)

> 英文题目：*[CtrlCoMo: Controllable Co\-Speech Motion Generation with Gesture–Action Disentanglement](/posts/conference-eccv-2026-conference-paper-id-eccv2026-5059-71fbdcdfad/)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 5.4/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5059) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8648.pdf)

👥 **作者与机构**

- Xinghan Wang：Peking University；ByteDance
- Ming Zhou：ByteDance
- Yanbo Zheng：ByteDance
- Youjiang Xu：ByteDance
- Yuan Zhang：ByteDance
- Mingyuan Gao：ByteDance
- Nan Zhuang：Peking University
- Yadong Mu：Peking University

📌 **核心摘要**

**问题与瓶颈：** 本文处理共语场景下的人体运动生成，输入为语音音频与描述动作的文本，输出为身体与手部的三维运动序列，需同时呈现与语音节律对齐的手势和与文本语义对应的动作。现有共语手势生成路线多从 TED 演讲或新闻播报数据学习，仅能产生节律性摆动，无法按文本执行开箱、调酒或持杯等具体动作。根本困难在于手势与动作在空间与时间上重叠交织，例如边演奏长笛边说话时手势会干扰演奏动作，使模型难以学到文本与动作的对应关系。另一瓶颈是数据缺失，动作数据集缺乏语音伴随，手势数据集缺乏语义丰富的动作，制约了可控共语运动的研究。

**核心思路与方法架构：** 与标准残差向量量化无约束堆叠多层相比，本文增量在于按时间分辨率组织量化层级并以语义正则与强度调制实现解耦与控制，其余卷积编解码骨干保持不变。单条样本流动时，176 帧运动经编码器 8 倍下采样得到 22 个全分辨率位置的隐表示，依次经 10 层金字塔向量量化由粗到细量化，其中浅层在低时间分辨率如 2 与 3 上捕捉全局动作，深层在高分辨率如 11 与 22 上补足局部手势细节，各层码本尺寸从 512 逐级减至 32 以匹配容量需求。浅层还接受来自对比语言图像预训练（Contrastive Language-Image Pre-Training, CLIP）文本嵌入的余弦相似约束，约束强度按 (1 - d / L) 平方随深度衰减，促使浅层对齐文本语义。生成侧采用身体与手部分立码本但共享隐状态的 12 层自回归变换器，按由粗到细顺序预测词元，并以交叉注意力引入 CLIP 文本嵌入与梅尔频率倒谱系数（Mel-Frequency Cepstral Coefficients, MFCC）音频特征，重建误差定义的强度标量经自适应层归一化零初始化（Adaptive Layer Normalization with Zero initialization, AdaLN-Zero）注入以调节手势幅度，论文未说明 CLIP 与 MFCC 提取器是否冻结，整体按离线整段方式生成。

**关键实验与核心代价：** 在自建共语运动数据集 CoHuMo 约 10 % 测试划分上，以弗雷歇手势距离（Frechet Gesture Distance, FGD）越低越好、平均关节误差（Mean Average Joint Error, MAJE）越低越好、多模态距离（Multimodal Distance, MM-Dist）越低越好与 R-Precision 越高越好为指标，CtrlCoMo 对最强可比基线的对比为 FGD 从 TalkSHOW 的 22.98 变为 22.27，MAJE 从 Syntalker 的 9.136 变为 8.932，MM-Dist 从 ProbTalk 的 1.270 变为 1.257，Top-1 R-Precision 从 ProbTalk 的 0.310 变为 0.373，Top-3 从 0.532 变为 0.608，在该表全部可比行中处于最优。将多尺度设计退化为同分辨率残差向量量化时 FGD 从 23.61 变为 109.63，Top-1 R-Precision 从 0.344 变为 0.308，证实层级分辨率是主收益来源。语义正则使 FGD 从 23.61 变为 22.27，但 MM-Dist 从 1.235 变为 1.257，未在全部指标上一致增益。模态缺失代价具体表现为仅推理时去掉文本则 Top-1 R-Precision 从 0.373 变为 0.102，训练与推理均去掉音频则 MAJE 从 8.932 变为 10.282。数据量从 10k 样本增至 200k 样本时 FGD 从 38.15 变为 22.27，Top-1 R-Precision 从 0.163 变为 0.373，但 20k 到 50k 区间 FGD 从 30.71 变为 30.80，呈非严格单调。论文未报告人工主观评分，仅以客观指标与定性可视化及补充视频佐证，未给出推理时延或实时因子等部署成本。

**适用边界与深读导览：** 结论成立前提是上半身相对静止且镜头稳定的室内共语场景，依赖 YOLO 可见性与包围盒占比、语音活动检测与唇音同步筛选，对大幅走动或剧烈镜头运动不适用，也未覆盖多语种分场景细分与跨数据集泛化验证。强度控制在 [0, 1] 区间训练，但可视化展示了 2.0 外推情形，其外推稳定性未经定量验证。如需复现分层量化与强度调制细节，可查阅下文方法概述中公式与数据流说明，并对照图 4 总体架构与图 8 的强度与层级重建说明理解由粗到细生成与手势幅度变化，补充视频可对照观察同文本不同强度下的动作保持情况。

⚖️ **评分说明**

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：十层金字塔向量量化按递增时间尺度与递减码本容量组织实现由粗到细解耦。

- 核心优势：同分辨率退化对照FGD从23.61恶化至109.63证实层级分辨率是主收益来源。

- 核心优势：自建370小时CoHuMo伪标注数据覆盖20余种场景类型与5种以上语言。

- 主要短板：语义正则使MM-Dist从1.235升至1.257与正文一致增益表述不完全相符存在权衡。

- 主要短板：验证仅限CoHuMo自有划分未做跨数据集测试且未报告人工主观评价与统计显著性。

- 主要短板：未给出重建与承诺损失具体形式权重且未说明CLIP与MFCC提取器是否冻结影响复现。

🔗 **开源资源**

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。


---
