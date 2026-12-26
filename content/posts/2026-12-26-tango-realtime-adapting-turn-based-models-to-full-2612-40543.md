---
title: "Tango-Realtime: Adapting Turn-Based Models to Full-Duplex Streaming Interaction"
date: 2026-12-26
draft: false
tags: [全双工语音交互, 多任务学习, 流式处理, 实时处理, 音视频]
categories: [论文速递]
description: "Tango-Realtime 通过共享参数的双分支协议，把每个决策步的流式控制与基于冻结快照的连续回复生成分开，再用双模拟器数据与联合训练补上交互能力；多项理解与交互基准较强，但主动介入、严格任务完成和真实端到端延迟仍有代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40543"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Tango-Realtime 如何把轮次模型适配为全双工流式助手"
paper_digest_original_title: "Tango-Realtime: Adapting Turn-Based Models to Full-Duplex Streaming Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40543v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40543v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40543v1.pdf"
paper_digest_version_manifest_sha256: "2e676287deaa069806d4525c18077ecb61a358b925f55fe759f1f801130dc8fa"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "多任务学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "Tango-Realtime 通过共享参数的双分支协议，把每个决策步的流式控制与基于冻结快照的连续回复生成分开，再用双模拟器数据与联合训练补上交互能力；多项理解与交互基准较强，但主动介入、严格任务完成和真实端到端延迟仍有代价。"
paper_digest_reader_sections: [{"heading":"常开交互为何挡住轮次式模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支协议把流式决策和连续生成分开","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"历史提交、可选转写与异步委派的接口边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四阶段双模拟器数据与联合训练目标","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"理解、交互时机与任务完成的主结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论的适用边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mengze Hong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Brian Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hongyu Shan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ethan Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Liang Zhu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Aaron Zecheng Qiu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Minlong Peng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xianjie Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chengzhi Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhanghao Hu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiawei Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Robin Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jessica Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuansong Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tao Huang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yulong Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yufei Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jing Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Lin Gui"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Di Liang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haoran Huang"}]
paper_digest_abstract_sha256: "9eb23ef197fdbf4744cbb1bf99d3bb8756b6c1213ae3c64ac60e2bf510ace4f8"
paper_digest_sidecars: {"citation.bib":{"sha256":"bec60efc56b1c12ef71f842fd6ea38950dd9a4d9d637d5d8609d33300b336246","url":"/audio-research-portal/client/papers/2026-12-26/2612-40543/citation.bib"},"citation.json":{"sha256":"67a412f263b2a357ed763466d017bc61c3650b713d370f5a543df9a27334d96e","url":"/audio-research-portal/client/papers/2026-12-26/2612-40543/citation.json"},"citation.ris":{"sha256":"6f93b0625507155f9160261e8600296f73a194588d5920a3c2609efeb3bcf67a","url":"/audio-research-portal/client/papers/2026-12-26/2612-40543/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"048feed3920ecf3b88a8869fcd66a9598593d6f875516c8d139b5ed30ce96984","url":"/audio-research-portal/client/papers/2026-12-26/2612-40543/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "571fa5d3b877a8b7c80d70a6f2d4293c8a815535c4891e1f5db8632bcc2f717b"
paper_digest_api_reader_plan_sha256: "7c8839f0c56728f6f6ceebab17291fa2c64d2e84e76bf1561ce19c8ee0e75161"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b1136f6ac894542778a1e43de23dd647ab4681a0576d50b917bbdf78d49b62df"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9f2905246c4940699113d99cceb54983e88f860a1f4ee6a39544dc75d7beb089"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "936361bd19d8ae8ac5b6e93b3d830ca099cc09635ef3959298bc3f0fd451275f"
paper_digest_api_reader_author_count: 21
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "da69fbb819ba738c684ef01526a397d93a1df6a8ed007d2d86351e2f74c13d0f"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Tango-Realtime 如何把轮次模型适配为全双工流式助手

> 英文题目：*[Tango-Realtime: Adapting Turn-Based Models to Full-Duplex Streaming Interaction](https://arxiv.org/abs/2612.40543v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 4.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Mengze Hong：机构信息未能从 arXiv PDF 文本可靠映射
- Brian Li：机构信息未能从 arXiv PDF 文本可靠映射
- Hongyu Shan：机构信息未能从 arXiv PDF 文本可靠映射
- Ethan Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Liang Zhu：机构信息未能从 arXiv PDF 文本可靠映射
- Aaron Zecheng Qiu：机构信息未能从 arXiv PDF 文本可靠映射
- Minlong Peng：机构信息未能从 arXiv PDF 文本可靠映射
- Xianjie Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Chengzhi Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Zhanghao Hu：机构信息未能从 arXiv PDF 文本可靠映射
- Jiawei Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Robin Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Jessica Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Yuansong Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Tao Huang：机构信息未能从 arXiv PDF 文本可靠映射
- Yulong Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Yufei Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Jing Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Lin Gui：机构信息未能从 arXiv PDF 文本可靠映射
- Di Liang：机构信息未能从 arXiv PDF 文本可靠映射
- Haoran Huang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 人类对话持续进行，助手需在听话、看视频和说话之间实时切换；多数强全模态模型仍按回合交互，而把新观测和逐窗控制词元插入回复序列的流式协议会打断连续生成，并使下一词元分布偏离原骨干。难点是以有限适配成本，在保留多模态理解与生成路径的同时，学会沉默、开口、被打断、纠正和异步委派。

**核心思路与方法架构：** Tango-Realtime 把交互控制与连续回复分成两个共享参数的分支。运行时每 400 ms 接收一个决策时间步，先回填上一时间步已提交回复和新到达音频、视频、工具消息，再由决策分支决定沉默、内容、打断或委派；内容决定可开启输出分支。输出分支冻结开启时的历史快照 \(H_\tau\)，只按该快照与已生成前缀自回归续写，直至自然结束或被打断，从而不让新观测插入当前句子。打断时丢弃未提交尾稿，已提交片段以 `chunk_eos` 分隔回填，活动输出分支释放；同一时刻最多保留一个。可选自动语音识别（ASR）转写只在新回复开启时注入，修订本身不改变活动分支。前台还可用 `delegate` 把长任务交给共享持久上下文的后台模型，结果作为工具消息返回。训练数据由四阶段双模拟器管线产生，覆盖多轮动作采样、用户、助手与后台委派模拟、逐轮事实、上下文、时序和委派审查，以及语音和视频合成后的时间步校准；失败轮至多重写一次或屏蔽损失。共享参数联合优化决策损失与冻结快照上的自回归输出损失，并对发言起始和状态转换加权。

**关键实验与核心代价：** 在 Daily-Omni 的准确率（Accuracy）上，Tango-Realtime-36B 为 83.46，高于最强可比开放基线 Venus 的 80.87，也高于 Qwen3.8-Omni-Flash-Realtime 的 79.78。在 OmniInteract 的交互感知质量与时延 F1（IA-QTF1）上，36B 的 53.79 与 9B Lite 的 45.29 均高于 Qwen 的 43.14，Gemini 3.8 Live 为 42.97。Full-Duplex-Bench v3（FDB v3）的工具选择 F1 上，36B 的 96.73 高于 MOSS-Live 的 95.68 与 Qwen 的 91.80；但严格 Pass@1 为 49/100，低于 Qwen 的 52/100。负结果出现在 StreamArena track A 的近期感知准确率：Tango 为 37.64，低于 Qwen 的 44.49 和 Gemini 的 42.97。共享语音任务的人评均分 3.39/4，高于 Qwen 的 3.31，但低于 GPT Live 1 的 3.60。可见证据未给出双分支相对单序列交错协议的受控消融，也未给出端到端可听起始或打断延迟；主要代价还体现在工具参数执行与部分流式感知落后。

**适用边界与深读导览：** 上述结论限定于论文列出的十个基准族、匹配版本与评测轨，以及评审者用普通话发起的脚本任务。400 ms 是决策间隔，不是最终可听时延；实际打断还受语音合成、音频队列和客户端播放影响，可见证据未给出这些环节耗时或部署硬件。人评的 3.39/4 是按任务等权计算的共享语音任务均分，不是全部 80 个脚本的总体分数，也未报告评审者一致性或显著性。主动干预仍需谨慎：Tango 在 Omni-Life 的 297 个需干预片段中成功 83 个（27.95%），但在 103 个无需协助片段中仅 57 个保持沉默（55.34%），低于 Lite 的 98/103（95.15%）。可见证据不足以核对具体骨干、数据配比、损失权重和采样参数；深读应重点检查双分支能否维持输出分布、联合训练能否与骨干能力分开归因，以及主动干预、流式感知和工具执行的实际边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 常开交互为何挡住轮次式模型

现实中的语音与视听助手在用户说话过程中即持续工作：一边听、一边看，还会给出简短附和、在被纠正后改口、在危险出现时主动提醒。轮次式模型把回答理解为收齐输入后生成整段文本，延迟与交互节奏难以匹配。全双工交互要求模型持续接收音频、视频、已提交文本和工具消息，并在离散决策步区分沉默、开始、继续或打断。

一种直接做法是在回复词元序列中交错插入新观测和每步控制标记。句子会在不同观测下开始并继续，插入动作会打断连续生成，并将下一个词元的概率分布推离原轮次式主干所学分布，适配代价随之上升，多模态理解与推理也容易受扰动。Tango-Realtime 的核心取舍是将交互控制与连续回复生成拆成两个共享参数的分支，直接复用强轮次式主干。

数据侧还有因果约束：训练目标只使用当时可见的信息，包括当前可见视频帧、已说出的用户话语和已提交的草稿前缀。普通离线对话或事后拼接语料容易让控制标签与真实可见历史错位。原文因此将输入分成文本材料与真实音频、视听媒体，用多轮模拟、异步委派模拟、逐轮审查和事后语音、视频同步构造按决策步对齐的轨迹。

评价需超越回答正确性。系统可能在显式提问下答对，却难以判断何时主动开口或保持沉默；也可能选对工具却未按严格标准完成任务。理解、时机控制、工具选择和任务收尾因此分别评测，并区分全部回合合并的成功率、需要介入回合上的成功率，以及无需说话回合上的沉默率。

### 双分支协议把流式决策和连续生成分开

#### 保留生成路径与替换交互控制

与近期全双工流式协议相比，实质增量在控制面与生成面的拆分。轮次式主干原有的连续自回归回复路径得到保留：系统决定开口时，输出分支从当时主历史的一个冻结快照出发，按原有条件生成方式持续下写。交互控制由流式决策分支承担：它在每个决策步读取最新音频、可见视频、已提交回复片段和已到达的工具消息，判断沉默、开始或继续说话、打断以及是否委派后台任务。两支共享模型参数，推理时仅保留一个活动输出分支。

原文披露的运行时规格主要是语音、音乐或应用示例中报告的 400 ms 决策间隔。音频采样率、视频帧率或抽帧步长、码率、通道数、特征维度、上下文长度与内部码本大小在原文中留白；具体决策步相位的换算规则同样留待补充。输入对象可归为音频流、可见视频帧序列、已提交文本、自动语音识别（ASR）转写以及工具消息；输出对象是沉默、打断、内容或委派等离散决策，加上连续回复词元和异步工具调用。此处将 1 秒音频仅作为时间长度示意，采样点数或矩阵形状按原文披露范围处理。

#### 一次 1 秒输入的教学追踪

下面用一段长度为 1 秒的连续音视频流作教学示意，采样率、帧率或码率沿用原文留白状态。每个决策步先把上一决策步之后已提交的回复文本和工具消息，与当前窗口的音频、视频一道并入主历史，再运行决策分支。若决策为沉默，空闲系统继续等待，活动输出分支继续解码；若为内容，空闲系统冻结当前主历史并打开输出分支，活动系统继续生成。输出分支只依赖开说快照、可选转写和自身已生成前缀，中间观测保留在决策分支。跨决策步时，已提交片段连同分块结束符回填主历史；发生打断时丢弃未提交尾部，合入已提交片段与打断标记后关闭分支。

这段流的拆分汇合点有两个：每步输入汇入决策历史，以及输出分支的已提交词元按步回填。训练时两条路径都从共享参数接收监督，推理时只执行前向过程，参数与梯度保持固定。关闭输出分支后，运行时立即释放它的冻结快照、解码状态和独立键值缓存，因此任一时刻至多保留一个活动输出分支；新的回复从已合并纠正后的主历史重新开始。

#### 流式执行、打断与示例

下面用请求、短暂附和声与用户纠正构成的序列观察状态切换。读图时分别看三行：音频与视频波形何时进入，决策行何时变化，以及输出分支何时打开、持续或关闭；每个决策步先回填上一段已提交输出，再运行本步决策。图中的浅色块表示已提交并回填的片段，棕色块表示打断加结束符，虚线框表示未提交尾部。

![原论文 Figure 3：Lifecycle of an output branch across discrete ticks.](/audio-research-portal/images/papers/2612.40543/figure-2-636a8e37f49f4dc2.png)

*论文图 2：请求、附和声与纠正下的输出分支生命周期：回填、持续生成、打断丢尾和关闭（原论文 Figure 3）。*

图中前两个决策步为沉默，输出分支空闲；启动后多个决策步维持内容决策，输出分支持续生成，同时每个决策步只回填上一段已提交文本。纠正到来时决策切为打断，剩余已提交词元连同打断与分块结束符写回主历史，右侧虚线框标出的未提交尾部被丢弃，分支关闭。该图的重点在“先生成、按步提交、遇打断丢尾部” 的时序关系；图注说明波形为示意。

再看一个主动提醒的具体场景。视频中一名行人正接近没有盖子的井口，音频波形只是同步示意的连续流；助手在危险进入可见画面后自行判断开口时机，等待用户发问的情形在此场景中由主动提醒取代。请留意决策行从沉默转为内容的决策步，以及末尾词元和 EOS 在哪一步回填。

![原论文 Figure 4：Pedestrian assistance near an open manhole.](/audio-research-portal/images/papers/2612.40543/figure-3-29fc357bcc359817.png)

*论文图 3：行人接近无盖井口时，助手在离散决策步中打开预警、持续生成并在下一决策步回填 EOS（原论文 Figure 4）。*

图中前两个决策步保持沉默；随后连续内容决策让输出分支从“Careful,” 开始，继续生成“open manhole”“ahead.” 并以 EOS 结束。最后一段词元和 EOS 在下一决策步回填主历史，之后决策回到沉默，输出分支关闭。分块结束符只用于把已提交片段串回决策历史，完整回复的结束由输出分支产生并回填的 EOS 确认。

推理时，前台模型每个决策步读入新输入并运行决策分支；若打开回复，则输出分支冻结开说快照并持续自回归解码。可选 ASR 转写只在一次新开口时加入：已接受的当前轮转写放在助手起始头之前，随后保留在主历史中；已经活动的输出分支保持原有上下文，只有发生打断并在之后的新内容决策中重新开口，修订转写才被采纳。原文也提醒，真正可听的打断还取决于语音合成、音频队列与客户端播放，决策间隔与端到端可听延迟分属不同量。

### 历史提交、可选转写与异步委派的接口边界

#### 提交规则与特殊标记

决策分支与输出分支各自维护键值缓存，所以每次切换都要靠显式回填同步。每个决策步执行两个阶段：先把上一决策步以来已提交的输出片段和新观测并入主历史，再运行本步决策。沉默在系统空闲时表示继续听，主历史保持原样；沉默在回复活动时允许输出分支继续。内容在空闲时打开快照，在活动时维持生成。打断则关闭活动分支，把已提交前缀与打断标记合并回主历史并丢弃未提交尾部。自然完成由输出分支发出结束符并关闭，所有已提交文本已经通过逐步回填留在主历史中。

这些动作的含义依赖当前状态，解释时需结合输出分支状态。原文把分块结束符定义为序列化中间片段的边界，整条回复的终止来自输出分支的消息结束与采样结束标记。打断时保留已提交部分，让下一次开口看到纠正和此前已经说出口的内容；丢弃未提交尾部，避免把草稿当成用户已经听到的事实。

#### 转写可见性与后台委派

原始音频仍是决策的主证据，ASR 转写属于可选支持。转写只在决策准备说话且新开输出分支时注入，随后随所在轮保留在主历史中，位置在该轮音频之后、对应已提交回复之前。若用户在回复中途纠正，新音频先影响下一决策步；转写修订本身保留到下一轮，只有决策先打断、之后又在新内容决策中开口时，修订转写才进入新快照。这样既方便模型利用文本处理实体、数字、领域词与噪声语音，也保持单次回复解码上下文稳定。

当请求需要查资料或执行长任务时，前台把任务交给后台执行器，交互继续推进。下图把一次查找会议起始时间、随后追加太平洋时区和会议室约束的委派过程画在 7 个决策步上；虚线箭头指向后台，实线返回把工具结果送入主历史。请重点看第二、第三、第四和第七决策步。

![原论文 Figure 5：Asynchronous delegation across 7 ticks.](/audio-research-portal/images/papers/2612.40543/figure-4-6c9f44ff8c4c2738.png)

*论文图 4：跨七个决策步的异步委派：确认、两次后台调用、工具结果回填与答案输出（原论文 Figure 5）。*

图中第二决策步为内容，打开输出分支给出“Checking…” 确认；第三、第四决策步连续发出 2 次委派，进入同一个后台上下文，所以后一次追加“太平洋时间和会议室” 时可直接承接原任务。第五、六决策步前台保持沉默，后台模型继续运行；合并后的结果在第七决策步前进入主历史，第七步的内容决策再打开输出分支给出答案。后台可接不同工具执行器，前台交互与后台执行通过委派接口和工具消息解耦。

这里的工具结果回填是异步任务结果进入主历史，检索片段保留在后台执行侧；输出分支只在自己打开时读取已经到达的工具消息。委派查询要写明日期等具体参数，后台上下文可以承接后续约束；结果到达前，前台保持未完成状态，这一因果规则也进入数据审查。工具运行失败、取消或延迟时，后台模拟器会把相应结果与时机送入对话，前台据此继续。

### 四阶段双模拟器数据与联合训练目标

#### 数据构造和因果审查

数据构造将文本材料与真实媒体放进同一个多轮模拟闭环。文本来源包括公开主题、知识段落、历史对话和转写，用于驱动脚本到媒体的合成对话；真实音频与真实视听录制提供真实声学和视觉场景。视频条件下，来源视频向模拟器只暴露到当前时间戳为止的可见帧，辅助文本只用于提示构造和核查；这样构造的数据与推理时可见历史保持一致。

多轮模拟由动作采样器在当前历史上选择普通交流、短暂附和声、打断、停顿、纠正、话题切换和约束更新，动作变化由历史决定，连续同动作也属自然情况。用户模拟器在给定有效历史、主题材料和采样动作后产生自然用户话语与动作标签；助手模拟器读取当前用户话语、已提交历史和因果可见的视频前缀，输出候选回复、交互决策与可选委派调用，未来续话与已丢弃草稿留在可见历史之外。后台委派模拟器产生执行、返回时机与成功、失败或取消等结果，使前台在等待期间继续对话。

每轮先过审查与修订门：检查事实依据、上下文连贯、交互合理性和委派有效性，包括参数、取消处理和返回时机，并要求助手在结果到达后才声称完成。未通过的一轮最多修订并复查一次；仍失败时用零损失掩码屏蔽监督，避免坏目标写进训练。只有最终审查通过的输出才提交为下一轮的输入历史，被中断截断且未提交的草稿尾部留在有效历史之外。这个审查粒度是轮级，逐词元在线验证留给其他环节。

下面这张流程图将材料、双模拟器循环、审查与事后渲染放在一条线上。上半部看有效历史如何逐轮提交，下半部看脚本完成后如何生成并再度校验音视频轨迹；模拟阶段与事后渲染阶段在图中分开呈现，步骤编号从 01 到 04。

![原论文 Figure 6：Unified dual-simulator pipeline for multi-turn interaction data construction.](/audio-research-portal/images/papers/2612.40543/figure-5-db068de1601b5169.png)

*论文图 5：四阶段双模拟器数据管线：材料、多轮模拟、审查修订与音视频渲染对齐（原论文 Figure 6）。*

图中动作采样器和异步委派模拟器驱动用户、助手模拟器；助手输出经审查与修订门后，只有有效历史被送回下一轮。达到目标轮数后，完整脚本分流到文本转语音与视频合成及同步两条路径，最终渲染成决策与输出两类训练轨迹。文字和真实媒体都从材料端进入，审查失败时通过零损失掩码排除，审查记录保留。

#### 双分支损失与参数训练边界

决策分支在每个决策步针对交错主历史接受监督，目标包括沉默、打断、启动或维持回复的内容决策以及委派调用。由于沉默步在持续收听区间占多数，原文对开口和关键状态转移的决策步提高权重；决策流只监督交互控制边界，完整回复续写由输出分支承担。输出分支则在冻结的开说快照上做标准自回归语言建模，启用可选转写时条件中加入该轮转写，全程保持中间观测与控制标记在决策侧；通用多模态理解样本只对输出损失有贡献。两个分支的损失按决策损失加 λ 倍输出损失相加，原文只说明 λ > 0，具体数值、权重表和优化器设置留白。

两支共享参数并联合训练，原文披露范围限于联合目标与分支监督；冻结层、分阶段解冻、各阶段可训练参数量、学习率、批大小、训练步数和采样温度均留待补充。训练方向是从审查后的目标向前计算损失并更新共享参数；推理方向则是已提交生成文本进入后续历史、未提交尾部被丢弃，未来目标保留在训练侧。数据中的零损失掩码只屏蔽坏目标，运行时可见历史按协议推进。

### 理解、交互时机与任务完成的主结果

评测覆盖 10 类基准：理解类包括 MMAU-Pro 的 5,304 个计分项、Daily-Omni 的 1,197 个问题、WorldSense 的 3,172 个视听问题和 StreamArena A 的 263 个近期感知问题；交互类包括 OmniInteract 的 250 个视频与 1,430 个响应槽、OmniMMI 的 1,400 个示例、OmniPro 的 2,700 个示例、ProactiveVideoQA 的 1,427 个问题和 StreamArena E 的 774 个事件；工具与应用类包括 Full-Duplex-Bench v3 的 100 个口语请求和 Omni-Life 的 400 个回合。对照系统是能处理连续输入流的实时系统，兼有开源模型与闭源接口模型。

主表中的 P 上标表示来自原发表或官方技术报告的数值，其余数值来自本文评测，横线保留为缺失分数。阅读时将横线视作缺失，并将不同来源的分数变化与模型设计效应分开看。3 张主表的方差或置信区间留白，闭源系统的推理版本与评估条件受各自接口限制。以下按表中可比的同组同项比较，并直接指出反向结果；OmniMMI 的六任务平均按任务汇总，StreamArena A 与 E 的微平均按样本合并，二者口径不同。

#### 理解与感知的收益和例外

先看语音、音乐、环境声和视听理解。下面的完整主表保留全部基准分组、指标行与 8 组模型列，空白分组行用于标出基准家族，横线保留为缺失标记；带 P 的数值来自原发表或官方技术报告，其余数值来自本文评测。所有向上箭头表示越高越好。

| Benchmark / metric Size / version | Tango 36B | Tango-Realtime Tango-Lite 9B | MiniCPM 9B | Venus 9B | Open-source Gander 9B | MOSS-VL 11.3B | API-based Qwen 3.8 Flash | Gemini 3.8 Live |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MMAU-Pro |  |  |  |  |  |  |  |  |
| Weighted score ↑ | 66.66 | 60.27 | 60.00P | 62.00P | 57.91 | -- | 64.22 | -- |
| Speech ↑ | 72.17 | 66.67 | 59.48P | -- | -- | -- | 70.59 | 71.60 |
| Daily-Omni |  |  |  |  |  |  |  |  |
| Accuracy ↑ | 83.46 | 79.70 | 79.11 | 80.87 | 78.61 | 55.30 | 79.78 | -- |
| AV Event Alignment ↑ | 80.67 | 78.15 | 80.25 | 81.93 | 77.73 | -- | 79.83 | -- |
| Event Sequence ↑ | 83.99 | 74.51 | 72.55 | 77.12 | 75.16 | -- | 75.16 | -- |
| Reasoning ↑ | 84.00 | 83.43 | 82.86 | 82.86 | 80.57 | -- | 85.71 | -- |
| WorldSense |  |  |  |  |  |  |  |  |
| Accuracy ↑ | 58.98 | 56.53 | 47.73 | 54.00P | 48.74 | 35.91 | -- | -- |
| StreamArena |  |  |  |  |  |  |  |  |
| Recent perception (A) ↑ | 37.64 | 30.04 | 25.86 | 28.52 | 28.14 | 23.60P | 44.49 | 42.97 |

在表内可比的 MMAU-Pro 计分项中，Tango 的加权得分为 66.66，高于 Qwen 的 64.22、Venus 的 62.00P、Lite 的 60.27 与 MiniCPM 的 60.00P；语音子项中 Tango 为 72.17，Gemini 为 71.60，Qwen 为 70.59，Lite 的 66.67 高于 MiniCPM 的 59.48P。Daily-Omni 的准确率中 Tango 为 83.46，Venus 为 80.87，Qwen 为 79.78，Lite 为 79.70；事件序列中 Tango 为 83.99，Venus 为 77.12。

例外是视听事件对齐中 Venus 的 81.93 高于 Tango 的 80.67，推理子项中 Qwen 的 85.71 高于 Tango 的 84.00。WorldSense 准确率中 Tango 为 58.98、Lite 为 56.53，Venus 为 54.00P；StreamArena A 的近期感知则是 Qwen 44.49、Gemini 42.97 高于 Tango 37.64、Lite 30.04、Venus 28.52。这些反向结果表明理解总分与逐项表现存在差异，视听对齐、推理和长视频近期感知仍有提升空间。

#### 交互时机的强项与短板

接着看交互时机。交互感知质量—时机 F1（IA-QTF1）同时看是否在响应窗口内给出预期回答；OmniMMI 报六任务平均及各子任务；OmniPro 另分在线联合 F1 与探针配对准确率；StreamArena 的 A 与 E 子集还报告按样本合并的微平均。这些指标各有分母；任务平均与按样本合并需按各自口径阅读。

| Benchmark / metric Size / version | Tango 36B | Tango-Realtime Tango-Lite 9B | MiniCPM 9B | Venus 9B | Open-source Gander 9B | MOSS-VL 11.3B | API-based Qwen 3.8 Flash | Gemini 3.8 Live |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OmniInteract |  |  |  |  |  |  |  |  |
| IA-QTF1 ↑ | 53.79 | 45.29 | 37.44 | 20.19 | 34.17 | -- | 43.14 | 42.97 |
| Real-time questions ↑ | 59.81 | 42.22 | 33.7P | 20.65 | 43.12 | -- | 63.14 | 68.77 |
| Proactive initiation ↑ | 76.90 | 71.00 | 60.7P | 41.27 | 46.42 | -- | 23.56 | 15.67 |
| Nested questions ↑ | 76.35 | 71.04 | 59.9P | 22.53 | 40.56 | -- | 52.52 | 44.99 |
| One question, one answer ↑ | 67.12 | 55.01 | 45.6P | 24.43 | 43.07 | -- | 53.05 | 52.27 |
| OmniMMI |  |  |  |  |  |  |  |  |
| AVG6 ↑ | 46.56 | 39.14 | 11.92 | 20.05 | 27.80 | -- | -- | -- |
| AVG5 (excl. PT) ↑ | 35.87 | 27.17 | 12.31 | 19.56 | 22.97 | 32.70P | -- | -- |
| Proactive alert (PA) ↑ | 60.50 | 50.50 | 19.50 | 25.00 | 48.00 | 66.00P | -- | -- |
| Proactive turn-taking (PT) ↑ | 100.00 | 99.00 | 10.00 | 22.50 | 52.00 | -- | -- | -- |
| Scene grounding (SG) ↑ | 16.33 | 15.67 | 9.00 | 10.70 | 12.71 | 21.67P | -- | -- |
| Action prediction (AP) ↑ | 32.50 | 24.50 | 19.50 | 25.50 | 22.50 | 33.50P | -- | 30.00 |
| Multi-turn dialogue (MD) ↑ | 23.00 | 10.67 | 5.05 | 6.10 | 5.12 | 10.67P | -- | -- |
| Speaker identification (SI) ↑ | 47.00 | 34.50 | 8.50 | 30.50 | 26.50 | 31.50P | -- | 24.50 |
| OmniPro |  |  |  |  |  |  |  |  |
| Online Joint F1 ↑ | 35.67 | 28.91 | 23.09 | 18.00 | 14.79 | 15.54 | -- | -- |
| Cumulative counting ↑ | 30.85 | 36.21 | 24.77 | 14.34 | 2.96 | 13.60 | -- | -- |
| State monitoring ↑ | 40.94 | 38.25 | 24.35 | 14.83 | 10.16 | 25.17 | -- | -- |
| Probe paired accuracy ↑ | 44.34 | 37.79 | 25.80P | 29.00P | 24.37 | 17.38 | -- | -- |
| ProactiveVideoQA |  |  |  |  |  |  |  |  |
| PAUC ↑ | 44.11 | 38.47 | 32.49 | 46.20P | 31.91 | 47.20P | 58.10P | -- |
| StreamArena |  |  |  |  |  |  |  |  |
| Proactive response (E) ↑ | 37.47 | 35.01 | 25.45 | 18.99 | -- | 11.80P | -- | -- |
| A/E microaverage ↑ | 37.51 | 33.75 | 25.55 | 21.41 | -- | 14.75 | -- | -- |

在 OmniInteract 的 IA-QTF1 上，Tango 为 53.79、Lite 为 45.29，高于 Qwen 的 43.14、Gemini 的 42.97、MiniCPM 的 37.44、Gander 的 34.17 与 Venus 的 20.19；主动发起子项中 Tango 为 76.90、Lite 为 71.00，而 Qwen 为 23.56、Gemini 为 15.67。反向项是实时问题，Gemini 的 68.77、Qwen 的 63.14 高于 Tango 的 59.81，Lite 只有 42.22。OmniMMI 的六任务平均为 Tango 46.56、Lite 39.14，高于 Gander 的 27.80、Venus 的 20.05、MiniCPM 的 11.92；主动警报中 MOSS-VL 的 66.00P 高于 Tango 的 60.50、Lite 的 50.50、Gander 的 48.00，而主动轮流发言中 Tango 为 100.00、Lite 为 99.00，高于 Gander 的 52.00。

在 OmniPro 上，在线联合 F1 为 Tango 35.67、Lite 28.91，高于 MiniCPM 的 23.09、MOSS-VL 的 15.54、Venus 的 18.00、Gander 的 14.79；累计计数则是 Lite 的 36.21% 高于 Tango 的 30.85%，状态监控为 Tango 的 40.94%、Lite 的 38.25%，探针配对准确率为 Tango 的 44.34%、Lite 的 37.79%。ProactiveVideoQA 的 PAUC 中，Qwen 的 58.10P、MOSS-VL 的 47.20P、Venus 的 46.20P 都高于 Tango 的 44.11，Lite 为 38.47，Gander 为 31.91。StreamArena E 的主动响应为 Tango 37.47、Lite 35.01、Venus 18.99、MOSS-VL 11.80P；A/E 微平均为 Tango 37.51、Lite 33.75，它按样本合并，与六任务平均属于不同口径。OmniMMI 的说话人识别这一子项要判断哪一位说话人在何时发言，Tango 为 47.00、Lite 为 34.50、MOSS-VL 为 31.50P；该指标与日志模型诊断分属不同测量。

#### 工具、应用与主观体验

最后看工具选择、严格任务完成和日常主动协助。这里的分母尤其不同：工具选择 F1、严格通过率与语义通过率各有口径；Full-Duplex-Bench v3 的 100 个请求上，选对工具、参数严格匹配与语义上可用会给出不同结果。Omni-Life 的干预成功率只除以需要介入的回合，沉默表现另有分母，回合准确率再按全部回合合并。

| Benchmark / metric Size / version | Tango 36B | Tango-Realtime Tango-Lite 9B | MiniCPM 9B | Venus 9B | Open-source Gander 9B | MOSS-VL 11.3B | API-based Qwen 3.8 Flash | Gemini 3.8 Live |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Full-Duplex-Bench v3 |  |  |  |  |  |  |  |  |
| Strict Pass@1 ↑ | 49.00 | 49.00 | 40.00P | -- | -- | -- | 52.00 | 49.00 |
| Semantic Pass@1 ↑ | 53.00 | 50.00 | 56.00P | -- | -- | -- | 61.00 | 60.00 |
| Tool-selection F1 ↑ | 96.73 | 87.70 | 78.80P | 86.00P | 75.90P | -- | 91.80 | 88.10 |
| Omni-Life |  |  |  |  |  |  |  |  |
| Episode accuracy ↑ | 35.00 | 30.50 | 27.00 | 25.50 | 28.00 | 27.75 | 26.50 | -- |
| Intervention success ↑ | 27.95 | 8.08 | 3.03 | 3.70 | 3.37 | 9.76 | 4.71 | -- |

在 Full-Duplex-Bench v3 中，Tango 的工具选择 F1 为 96.73，高于 Qwen 的 91.80、Gemini 的 88.10、Lite 的 87.70、Venus 的 86.00P 等；严格通过率为 49.00，与 Gemini 和 Lite 同为 49.00，Qwen 为 52.00；语义通过率中 Qwen 为 61.00、Gemini 为 60.00、MiniCPM 为 56.00P，高于 Tango 的 53.00、Lite 的 50.00。工具选择与参数及整项任务完成分别反映不同侧面。

Omni-Life 的回合准确率中 Tango 为 35.00%、Lite 为 30.50%，高于 Gander 的 28.00%、MOSS-VL 的 27.75%、MiniCPM 的 27.00%、Qwen 的 26.50%、Venus 的 25.50%；干预成功率中 Tango 为 27.95%、Lite 为 8.08%、MOSS-VL 为 9.76%、Qwen 为 4.71%。原文说明干预成功率的分母是需要介入的 297 个回合，Tango 成功 83 个，Lite 成功 24 个；要求保持沉默的 103 个回合中，Tango 沉默成功 57 个（55.34%），Lite 为 98 个（95.15%）。回合准确率按全部 400 个回合计算，成功干预与成功沉默都计入分子，因此 297 与 103 两个分母对应不同判断，解释模型倾向时需分别查看：Lite 更保守，Tango 更愿意主动介入。

论文另做 80 个脚本化语音与视听任务的人工体验评测，覆盖 34 个能力标签，其中 51 个脚本同时需要理解与交互控制；语音与视频各 40 个脚本，每个脚本至少有 2 个观察检查点。原文提到 3 名人工评审参与共享语音与视听任务，并按 0 到 4 分评分；Tango 的平均分为 3.39，Qwen3.8-Omni-Flash-Realtime 为 3.31，GPT Live 1 为 3.60，Seed Realtime 1.0 为 3.74。该结果支持 Tango 相对 Qwen 的体验优势，同时它仍落后于另外两个对照；基准中的时机与任务完成指标提供另外维度的证据。

3 张主表共同显示一个模式：理解与交互时机的总分较强，各项表现存在差异；工具选择与严格完成率呈现不同走势；模型规模增大在部分理解项上带来增益，可靠任务执行仍与理解增益分开观察。表中误差条、方差与置信区间均为缺失状态；人类评估采用评审复看与对连接或录制问题会话重做的规则，评分者间一致性、盲法或顺序平衡尚待补充。横线缺测项、带 P 的外部来源分数与本文自评分混排，跨模型差异按表内同组项作有限解释。

### 结论的适用边界与复现前提

#### 模型与数据假设

该方法的前提是已有一个足够强的轮次式多模态主干。双分支协议保留其连续生成路径，再用数据与联合训练补上流式决策，因此主干需要具备音频、视频与工具调用理解能力。合成数据用多轮模拟器和轮级审查逼近真实交互，真实环境中的噪声、重叠说话、设备回声、网络抖动与长时后台状态漂移仍需外部验证。可选转写保持已打开输出分支的上下文稳定，纠正经打断并在重新开口后进入新回复。

评测覆盖面较广，但每项仍有边界。OmniInteract 的连续多答、Omni-Life 的主动介入识别与沉默控制、ProactiveVideoQA 的主动事件时序都暴露出强项之外的代价；表中若干组别只有部分系统可比值，横线保持为缺失值。原文披露范围止于均值与汇总分数，10 类基准的方差、置信区间或跨轮次误差分解留待补充，小差异的稳定性仍需进一步判断。人类评估规模以 80 个脚本为限，适合补充体验判断，全天候部署中的长尾交互仍需扩展验证。

#### 部署、复现与证据边界

400 ms 的决策间隔与端到端可听起始或打断延迟分属不同量。真正打断还要经过语音合成、音频排队和客户端播放，原文明确把这些因素列在决策节奏之外；到首个可听音频的时间（TTFA）、实时因子（RTF）、吞吐、显存占用和推理硬件等运行时指标在原文中留白。判断车载、可穿戴或实时客服的延迟预算，或比较 2 个模型规模的实际服务成本，还需这些运行时指标。

复现还要分别核对代码、权重与系统 3 层状态：代码是否公开、权重或检查点是否可下载、系统是否已经能直接运行，三件事需分别核对。所给论文只给出项目页链接，上述任一项的公开状态仍待确认；项目页是否可达、归属如何、是否包含训练数据与推理脚本，均需另行核实。训练与推理配置中的缺项按原文披露范围记录，常规默认值仅作待核实项。

论文末尾把后续工作放在收紧语音合成与客户端播放的端到端可听延迟、提高主动触发召回、加强前台与多种后台工具执行器的长时协调，以及扩展到可穿戴、汽车和实时服务场景。这些属于作者提出的后续方向，与本文已完成的部署结果分列。对入门读者而言，较稳妥的结论是：双分支协议提供了一个可解释的适配框架和较强的离线、回放式基准证据，主动介入的稳定性、真实端到端延迟和完整可复现性仍需独立验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、通道与特征维度、视频帧率或抽帧步长、码率、前瞻窗口与实时因子；可确定的运行时规格是 400 ms 的决策间隔，以及可选自动语音识别转写只在新开口时注入。可听打断还依赖语音合成、音频队列与客户端播放，原文未给到首个可听音频的时间。
- **训练与评测数据**：四阶段双模拟器管线把公开文本主题、知识文档、历史对话与转写，和真实音频、真实视听录制送入多轮模拟；动作采样器覆盖附和声、打断、纠正、话题切换与约束更新，后台委派模拟器产生成功、失败或取消及返回时机；逐轮审查只提交有效历史，随后文本转语音与视频合成同步，在离散决策步上复核时间并输出决策与输出训练轨迹。训练集规模、混合比例、语种分布与验证划分未披露；评测含 10 类基准与 80 个脚本化人工任务。
- **算力与训练耗时**：训练硬件、GPU 或 TPU 型号与数量、分布式并行方式、训练步数、浮点类型、训练时长和成本原文均未披露；推理硬件、显存占用与吞吐也未披露。
- **核心超参数与配置**：两个模型为 Tango-Realtime-36B 与 9B 的 Tango-Realtime-Lite，共享参数并联合训练流式决策分支与输出分支。联合目标为决策损失加 λ 倍输出损失，原文仅给 λ &gt; 0，数值未披露；开口和关键状态转移决策步的加权值、优化器、学习率、批大小、层数、维度、码本、上下文长度、采样温度与核采样参数均未披露。
- **推理速度与部署开销**：推理时每个决策步读取新音视频、已提交文本和工具消息，决策为内容时打开输出分支并冻结开说快照，自回归生成到结束或被打断；任一时刻最多一个活动输出分支，关闭时释放快照、解码状态与键值缓存。原文给出 400 ms 决策间隔，未给端到端可听起始与打断延迟、到首个可听音频的时间、实时因子、吞吐、显存或推理硬件。
- **开源产物与协议状态**：所给材料没有确认代码、权重、训练数据或演示的公开状态，只出现项目页链接；不能据此声称作者已开源。代码是否开源、权重是否可下载、系统是否可直接运行是三项不同核验，均需另行确认。
- **附录与补充材料要点**：所给材料未见附录；训练数据规模、算力与超参数配置、推理延迟测量、误差条或附录实验未提供，不能从正文补造。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.40543v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在多个公开主列取得可核对领先：MMAU-Pro 加权分 66.66 高于 Qwen 64.22，Daily-Omni 准确率 83.46 高于 Venus 80.87 与 Qwen 79.78；但 StreamArena A 仅 37.64，低于 Qwen 44.49 和 Gemini 42.97，并非全指标领先。

- 核心优势：OmniInteract IA-QTF1 上 36B 为 53.79、Lite 为 45.29，高于 Qwen 43.14 与 Gemini 42.97；但实时提问 36B 的 59.81 低于 Qwen 63.14 和 Gemini 68.77。

- 核心优势：双分支冻结快照、因果审查管线与共享参数联合训练构成完整技术路线，36B 工具选择 F1 96.73 高于 Qwen 91.80，但严格 Pass@1 为 49/100，仍低于 Qwen 的 52/100。

- 主要短板：未报告双分支相对单序列交错协议、数据审查阶段或 λ 与 w_t 的受控消融，核心机制增益无法与骨干和数据能力分开归因。

- 主要短板：400 ms 仅是设计决策间隔，未实测端到端可听开口和打断延迟、部署硬件、吞吐或并发，实时部署主张缺少关键测量。

- 主要短板：多项关键条件退化：StreamArena A 为 37.64，低于 Qwen 的 44.49 与 Gemini 的 42.97；ProactiveVideoQA 为 44.11，低于 Qwen 的 58.10；Omni-Life 保持沉默 57/103 低于 Lite 的 98/103；人评仅 3 名评审者且一致性与覆盖范围未明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
