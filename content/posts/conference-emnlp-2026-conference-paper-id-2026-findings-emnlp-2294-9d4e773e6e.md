---
title: "AgentCVR: Active Multi-Agent Cross-Video Reasoning via Script-Simulated Reinforcement Learning"
date: 2026-12-01
draft: false
description: "针对多视频证据稀疏错位导致单次压缩丢失关键线索的问题，AgentCVR 以轻量主控调度视觉与音频智能体进行多轮取证，并以脚本模拟强化学习低成本优化策略，在 CrossVid 上达到 42.03% 总体精度并接近闭源系统，代价是更高的交互轮次与帧处理量。"
tags: ["多模态学习", "工具增强与约束解码", "可验证奖励强化学习", "音视频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "主动取证的多智能体跨视频推理与脚本模拟强化学习"
paper_digest_original_title: "AgentCVR: Active Multi-Agent Cross-Video Reasoning via Script-Simulated Reinforcement Learning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2294"
paper_digest_workbench_source_sha256: "aafba1007dac0ac269995b480331fc3d33b30044856229487e2db21c115d038a"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2294/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2294.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频问答"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多视频证据稀疏错位导致单次压缩丢失关键线索的问题，AgentCVR 以轻量主控调度视觉与音频智能体进行多轮取证，并以脚本模拟强化学习低成本优化策略，在 CrossVid 上达到 42.03% 总体精度并接近闭源系统，代价是更高的交互轮次与帧处理量。"
paper_digest_reader_sections: [{"heading":"跨视频推理为何难以用单次压缩上下文解决","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"主动取证式多智能体总体设计与两阶段流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"脚本模拟训练与真实推理的执行闭环","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"CrossVid 基准上的总体精度与效率表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"模拟保真度与交互开销的定量剖析","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证条件与复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Xiaohongshu Inc."],"name":"Yilun Qiu"},{"affiliations":["Xiaohongshu Inc.","Tsinghua Shenzhen International Graduate School, Tsinghua University"],"name":"Jiahe Wang"},{"affiliations":["Xiaohongshu Inc."],"name":"Cilin Yan"},{"affiliations":["Xiaohongshu Inc."],"name":"Jiayin Cai"},{"affiliations":["Xiaohongshu Inc."],"name":"Xiaolong Jiang"},{"affiliations":["Xiaohongshu Inc."],"name":"Yao Hu"},{"affiliations":["Tsinghua Shenzhen International Graduate School, Tsinghua University"],"name":"Chun Yuan"}]
paper_digest_abstract_sha256: "f9ccb733ac4642d1405717a599cec9f23d4c8dc3526560597452fff25aa1a341"
paper_digest_sidecars: {"citation.bib":{"sha256":"d2339a8a68462c42f6a096ba8fc8394fcc01e6a1da7c792025b41b3bf462227d","url":"/audio-research-portal/client/papers/2026-12-01/conference-9d4e773e6e37dbdeddbeeef1/citation.bib"},"citation.json":{"sha256":"aa2cbf31ef608c323fcd853f3b712ffac76bc0f8ed163f34ce39eacffd64b901","url":"/audio-research-portal/client/papers/2026-12-01/conference-9d4e773e6e37dbdeddbeeef1/citation.json"},"citation.ris":{"sha256":"ade7600aee046cf95c979b4642ed3c1f4c70ff2a4635ad880ef1f0f80eab92d4","url":"/audio-research-portal/client/papers/2026-12-01/conference-9d4e773e6e37dbdeddbeeef1/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3519d74fc1b87579294c134874150c639f87b17916924d8240988e36abd44222","url":"/audio-research-portal/client/papers/2026-12-01/conference-9d4e773e6e37dbdeddbeeef1/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2294"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2294"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2294"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2294/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2294.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1a92699d5cca2ac14ef29fc860f927d18763ee1bee41447d72e5643d5f8bdfa7"
paper_digest_api_reader_plan_sha256: "6c97444b8efe4376fd8461fe6216e5b927280eb73064e8551bfc04f2a374f771"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3754f72d24bcaf256ecea376f018ba565df4b53ffb1bc7591cc4c79109784d94"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1a21c2612428341e879be0ad49eddd44005f1f7a95423254ed7f402dd6c40fbd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "902e3abe8b8fc1b5a996592dcd895793c448323a0d6d0a5339dc7189c9a317dc"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ca8f498afb389cb19d8b0354f64841e854a4506749df1caa10055dbcbd3240d2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 主动取证的多智能体跨视频推理与脚本模拟强化学习

> 英文题目：*AgentCVR: Active Multi-Agent Cross-Video Reasoning via Script-Simulated Reinforcement Learning*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2294`
> DOI：`10.18653/v1/2026.findings-emnlp.2294`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2294/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2294.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yilun Qiu：Xiaohongshu Inc.
- Jiahe Wang：Xiaohongshu Inc.；Tsinghua Shenzhen International Graduate School, Tsinghua University
- Cilin Yan：Xiaohongshu Inc.
- Jiayin Cai：Xiaohongshu Inc.
- Xiaolong Jiang：Xiaohongshu Inc.
- Yao Hu：Xiaohongshu Inc.
- Chun Yuan：Tsinghua Shenzhen International Graduate School, Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 跨视频推理要求系统以 1 条文本查询 q 与 N 个独立未对齐视频流 N ≥ 2 为输入，每个视频包含视觉帧与音频轨，输出与分散在多视频中的稀疏证据一致的答案。现有主流单遍路线把全部候选视频均匀采样后编码进固定长度共享上下文并一次生成答案，长视频压缩会淹没稀有但关键的线索，模型只能基于部分接地不充分的观察推理，在需要精细定位与比较的时间和跨视频查询上出现证据归因弱与比较不可靠。

**核心思路与方法架构：** 与最接近的单遍 Qwen3-VL 基线相比，实质增量是把上下文压缩改为轻量主控智能体驱动的多轮主动取证，并用脚本模拟强化学习优化取证策略，视觉与音频感知模块保留并冻结。主控为 Qwen3-VL-4B 或 Qwen3-VL-8B 思考模式，视觉为同规模 Qwen3-VL，音频为 Whisper large-v3。沿 1 条烹饪实例看，查询要求定位 Video 2 中与 Video 1 74 秒至 89 秒功能等价的步骤，主控先调视觉智能体摘要两视频全长流程，再聚焦参考区间确认剥虾切片动作，再调音频智能体检索对应字幕以缩小搜索窗，再在 Video 2 候选窗内由粗到细定位得到 85.88 秒至 105.24 秒。训练时大语言模型按结构化模板生成语义脚本 Wscript，轻量 Qwen3-4B 模拟器按脚本切片返回文本观察，无证据区间明确返回无显著动作，群组相对策略优化只更新主控策略。推理时同一策略直接调用真实视频工具，最多 20 轮，温度 0.0，历史记录逐轮追加动作与观察对。

**关键实验与核心代价：** 在 CrossVid 基准上评估，该基准含 5331 个视频与 9015 个问答对，平均每查询需处理 770 秒视频内容，指标为准确率，数值越高越好。同一原表内总体平均显示，AgentCVR-8B 为 41.85%，高于开源单遍最强 Qwen3-VL-32B 的 38.37%，但低于闭源前沿 Gemini-2.5-Pro 的 49.63%，其中烹饪比较 CC 为 70.71% 高于 Gemini-2.5-Pro 的 68.70%，功能步骤对齐 FSA 为 16.63% 高于 Gemini-2.5-Pro 的 13.40%，程序排序 PSS 为 30.41% 则明显低于 Gemini-2.5-Pro 的 78.20%。消融显示 8B 单遍基线 29.47% 经多智能体零样本升至 37.20%，再经脚本模拟强化学习升至 42.03%，该 42.03% 为 Table 2 报告值，与 Table 1 的 41.85% 存在表间出入，仅视觉为 36.07% 而仅音频在含音频子集上仅 14.56%。模拟器把单次调用延迟从真实环境的 8.6 秒降至 1.7 秒与从 7.3 秒降至 1.6 秒，推理平均 16.7 轮与 355.2 帧，高于单遍的 1 轮与 256 帧，存在多轮延迟代价。原文未提供可核对的人工听测，开放式问答仍以准确率报告。

**适用边界与深读导览：** 结论成立前提是查询证据分散在多视频且可经视觉与字幕文本定位，对单视频密集推理或无字幕音频缺失场景覆盖不足，多轮交互会带来高于单遍的延迟与指令漂移风险。论文未提供音频演示页，深究部分可观测马尔可夫决策过程形式化与群组相对策略优化目标见方法形式化小节，取证轨迹与失败分类见定性案例与附录，消融细分与帧轮统计见实验与附录表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 跨视频推理为何难以用单次压缩上下文解决

跨视频推理要求模型同时处理多个视频，并完成检索、比对与聚合，才能回答证据分散的问题。这类问题涉及行为理解、叙事比较、时序定位与多视角计数等多种形式，证据往往只出现在个别片段中，且在不同视频之间存在时间错位。模型不仅需要识别每个视频内的关键动作，还需要在视频之间建立功能或语义上的对应关系，任务难度明显高于单视频问答。

#### 稀疏分布与时间错位的证据特点

在烹饪、影视与空中巡视等场景中，决定答案的片段可能仅持续数秒，却淹没在长达数分钟的原始流中。不同视频记录同一类过程时，操作顺序、拍摄角度与背景噪声均存在差异，同一功能步骤在外观上可能完全不同。模型若仅依赖均匀采样得到的少量帧，容易错过剥虾、按压脱水或车辆遮挡等决定性细节，导致后续推理建立在不完整的观察之上。

时间错位进一步加大了难度。功能等价的动作在两个视频中出现的位置并不对齐，字幕中的关键词也可能使用不同表述，例如挤出水分与拍干等说法指向同一目的。模型需要在较长的时间轴上搜索候选区间，并结合视觉与语音线索缩小范围，任何单一路线的线索都可能因遮挡或表述差异而失效。

#### 单次压缩上下文的物理瓶颈

既有主流路线将多个长视频的帧均匀采样并压缩为固定长度的共享上下文，再由重型多模态大模型单次生成答案。这种做法把检索与推理耦合在一次前向过程中，有限的上下文容量被迫丢弃大量原始细节，稀有但关键的证据最先丢失。当压缩后的表征已经缺失目标动作的起止边界或工具材质等信息时，后续推理只能基于部分观察进行猜测，跨视频比对的可靠性随之下降。

改编自单视频的智能体虽然引入了多轮调用，但仍缺乏针对跨视频设计的协调策略，在需要精确定位与细粒度比对的任务上提升有限。根本矛盾在于，任务本质上是证据获取问题，而不仅是上下文长度问题。何时查看哪个视频的哪一段、以视觉还是语音方式查询、何时停止收集并作答，都需要显式的长期决策，而单次压缩范式无法提供这种主动调度能力。

### 主动取证式多智能体总体设计与两阶段流程

为把跨视频推理重构为主动证据获取，原文提出由轻量主控智能体统一调度的多智能体框架。主控智能体负责高层推理与决策，视觉智能体负责观察原始视频片段，音频智能体负责转写与检索语音字幕。三者通过多轮调用循环协作，使多模态处理始终聚焦于与问题相关的局部证据，而非一次性压入全部视频内容。这种分工将局部感知与全局推理分离，为跨视频比对提供了更明确的输入。

为理解新旧范式的差异，可先查看下方示意图的上半与下半部分。上半展示被动单次流程，下半展示主动多智能体流程，箭头标明数据流向，右侧分别用红色叉号与绿色对号标示输出效果。注意比较中间压缩模块与中间多轮交互框在信息保留方式上的不同，左侧均为两个长视频流及其波形示意。

[![原论文 Figure 1：Comparison between two formulations of Cross-Video Reasoning (CVR).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b3ed1e4733a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b3ed1e4733a/figure-1.png)

*论文图 1：被动单次压缩与主动多智能体取证两种跨视频推理范式的流程对比（原论文 Figure 1）。*

像素显示，上方分支将视频 A 与视频 B 的长视频流送入采样与压缩模块，形成标注为信息丢失的过载压缩上下文，再经重型多模态大模型得到低精度错误输出，并以红色叉号强调失败。下方分支将同一输入同时送向视觉智能体与音频智能体，二者与轻量主控智能体之间形成调用请求与清晰线索的双向循环，最终输出高精度精确答案并以绿色对号确认。两条路径的对比说明，保留原始视频并按需取证，比一次性压缩更利于捕捉稀有证据。

整体流程分为离线脚本模拟训练与真实视频推理两个阶段。训练阶段利用大语言模型生成语义脚本，并以纯文本模拟器代替真实视频交互，对主控策略进行优化。推理阶段将优化后的策略直接迁移到原始视频上，由主控智能体实际调用视觉与音频工具，迭代收集跨视频支持证据，直至满足终止条件后作答。

### 脚本模拟训练与真实推理的执行闭环

与最近的单次基线相比，改动在于保留原始视频不做全局压缩，新增按需调用的视觉与音频分支，并以轻量主控模型统一决策。视觉分支采用与主控相同规模的模型，推理时对目标片段均匀采样并将较长边缩至 360 像素，音频分支采用 Whisper large-v3，波束宽度为 5，解码温度为 0.0。仅主控智能体参与策略优化，感知分支参数保持冻结，梯度不回传至视觉与音频工具。

#### 模拟训练与真实推理的分工

下方示意图分为上下两栏，上栏为脚本模拟训练，下栏为真实推理。阅读时可先看上栏从左到右的 3 个方框，再看下栏从右侧用户问题出发经中间推理轨迹到左侧视频帧的调用回路。注意上栏蓝色箭头标示的模拟到真实迁移，以及下栏中观察与倾听两类调用的指向差异。

[![原论文 Figure 2：Overview of AgentCVR. (a) Script-Simulated RL Training: An LLM generator produces semantic scripts…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b3ed1e4733a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b3ed1e4733a/figure-2.png)

*论文图 2：脚本模拟强化学习训练与真实视频推理的双阶段总体流程及交互示例（原论文 Figure 2）。*

像素显示，上栏左侧通过任务与场景模板经生成器得到按时间分段的语义文本脚本，中间由纯文本环境模拟器读取脚本并与模拟多轮子智能体交互，右侧根据格式与正确性奖励进行策略更新，并将主控智能体向下迁移。下栏左侧展示两个视频的帧序列与音频波形，中间为视觉与音频智能体的返回信息，右侧为包含思考与调用语句的推理轨迹，最终由主控智能体综合为开放问答的对比结论。虚线框出的蓝色区域与紫色区域分别对应训练与推理，箭头清晰标示了观察与倾听的执行路径。

#### 奖励设计与定位案例的完整链路

训练时仅更新主控策略，模拟器根据脚本片段返回自然语言观察，若查询区间无相关事件则明确返回无证据，避免虚构。奖励由答案正确性稀疏奖励与格式辅助奖励组成，正确得 1 分，否则得 0 分，格式合规额外得 0.1 分，并采用分组相对策略优化更新。推理时主控在每一轮根据历史状态采样动作，实际调用视觉或音频工具获取真实观察，直至输出最终答案。

以前文烹饪视频为例，视频 1 全长为 247.78 s，视频 2 全长为 294.71 s，参考区间为 74 s 至 89 s。主控依次调用视觉智能体获取全流程摘要，确认参考动作为剥虾并切片，再调用音频智能体获取对应字幕，随后在视频 2 全文字幕中检索到 85.88 s 至 105.24 s 的功能同义描述，最后在 80 s 至 110 s 与 75 s 至 115 s 窗口内通过帧索引定位起止，预测区间与真实区间 86.0 s 至 104.0 s 的交并比达到 0.93。

### CrossVid 基准上的总体精度与效率表现

评测采用 CrossVid 大规模基准，包含 5,331 个视频和 9,015 个问答对，每个问题平均关联 770 s 的视频内容，涵盖比较分析、时序理解、多视角推理与开放问答 4 个维度共 10 项任务，指标为准确率，表头单位为 %。比较对象包括闭源前沿系统、开源单次模型与改编单视频智能体，改编智能体与本文框架在 8B 规模上使用相同基座模型，以保证公平。主控采用思考模式的轻量模型，视觉分支与主控同规模，音频分支独立转写。

#### 评测协议与组件贡献

下表完整保留原文 Table 2 的全部行列，展示多智能体结构与脚本模拟训练的增益，以及视觉与音频工具的协同效果。表格第三列同时包含 4B 与 8B 两种规模，或仅 8B 规模，需结合行首标注理解各单元格的对应关系。

|  | AgentCVR Components | O.Avg (%) |
| Multi-Agent | Script-Simulated RL | 4B 8B |
| ✗ | ✗ | 21.59 29.47 |
| ✓ | ✗ | 30.18 37.20 |
| ✓ | ✓ | 32.06 42.03 |
| Vision Tool | Audio Tool | 8B |
| ✗ | ✓ | 14.56† |
| ✓ | ✗ | 36.07 |
| ✓ | ✓ | 42.03 |

表中第三列存在多值单元格，第一组四行中左数值为 4B 规模，右数值为 8B 规模，例如首行 21.59% 与 29.47% 分别对应两种基座的单次基线。引入多智能体后提升至 30.18% 与 37.20% ，叠加脚本模拟训练后进一步达到 32.06% 与 42.03% 。第二组三行仅对应 8B 规模，仅音频为 14.56% ，仅视觉为 36.07% ，双工具协同为 42.03% ，说明视觉是跨视频证据的主力，音频提供互补线索。原文完整 Table 1（本精简表未列出）报告了 10 项任务的细粒度精度，AgentCVR-8B 总体为 42.03% ，接近闭源系统的 49.63% 与 45.19% ，并在功能步骤对齐与过程排序等定位任务上明显高于同规模单次模型。

#### 帧覆盖与交互轮次的开销

在交互开销方面，下表保留了原文 Table 6 的方法、帧数与轮次三列，覆盖闭源、开源单次、改编智能体与本文框架，便于对比单次前向与多轮取证的效率差异。单次模型均为单轮，改编智能体与本文框架均为多轮，帧数统计口径为最大允许或平均覆盖，需结合方法类型理解。

| Method | #Frame | #Turn |
| --- | --- | --- |
| Closed-source Frontier Models |  |  |
| Doubao-1.5-VL-pro | 256 | 1 |
| GPT-4.1 | 48 | 1 |
| Gemini-2.5-Pro | 128 | 1 |
| Open-source Single-pass Models |  |  |
| Qwen3-VL-4B | 256 | 1 |
| Qwen3-VL-8B | 256 | 1 |
| Qwen2.5-VL-32B | 256 | 1 |
| Qwen3-VL-32B | 256 | 1 |
| Adapted Single-Video Agents |  |  |
| VideoAgent-8B | 37.3 | 11.6 |
| VCA-8B | 70.5 | 16.6 |
| Our Proposed Framework |  |  |
| AgentCVR-4B | 306.8 | 14.4 |
| AgentCVR-8B | 355.2 | 16.7 |

数据显示，单次模型的帧数固定为 256 帧或更少，轮次均为 1 轮。改编智能体的平均帧覆盖为 37.3 帧与 70.5 帧，轮次为 11.6 轮与 16.6 轮。本文框架平均覆盖 306.8 帧与 355.2 帧，轮次为 14.4 轮与 16.7 轮，未达到预设上限 20 轮。结果表明，多轮框架以相近的轮次实现了更广的视觉覆盖，每轮检索效率更高，但总帧处理量与延迟仍高于单次前向，构成精度与开销之间的权衡。

### 模拟保真度与交互开销的定量剖析

为验证脚本模拟能否替代真实视频交互，原文从决策一致性与调用延迟两个角度对比模拟与真实环境，并记录强化学习阶段训练动态。主智能体负责多轮调度，视觉智能体聚焦目标片段外观与动作，音频智能体转写对应时段字幕，三者通过调用与观察循环完成跨视频证据采集。决策一致性关注两种环境下预测区间或选项是否相同，延迟关注每次调用平均耗时，训练动态则反映奖励、探索程度与策略偏移变化，共同支撑模拟到真实迁移可行性判断。消融部分进一步拆解结构与训练贡献，这种设计将重型视频推理从在线探索中剥离，以语义脚本与轻量文本模拟器替代，既降低开销又保留多轮取证结构，为策略直接迁移到真实推理流程创造条件。

#### 架构与工具消融的完整对照

下表完整复刻原文消融表全部九行三列，覆盖是否启用多智能体协作、是否启用脚本模拟强化学习，以及视觉工具与音频工具组合。上半部分对比基座模型、零样本多智能体与完整训练版本在 4B 与 8B 规模下总体平均得分，下半部分单独考察仅音频、仅视觉与双工具协同在 8B 规模下表现。总体平均得分越高代表跨视频综合能力越强，阅读时先纵向比较得分随组件增加的变化，再横向对比不同规模增益差异，从而定位关键模块作用。音频单独配置因缺失画面细节而受限，视觉单独配置已能覆盖多数关键动作，双工具结合则兼顾外观与解说，适合需要精确定位与细粒度对比的任务。

|  | AgentCVR Components | O.Avg (%) |
| --- | --- | --- |
| Multi-Agent | Script-Simulated RL | 4B 8B |
| ✗ | ✗ | 21.59 29.47 |
| ✓ | ✗ | 30.18 37.20 |
| ✓ | ✓ | 32.06 42.03 |
| Vision Tool | Audio Tool | 8B |
| ✗ | ✓ | 14.56† |
| ✓ | ✗ | 36.07 |
| ✓ | ✓ | 42.03 |

对比可见，引入多智能体结构后 4B 总体得分从 21.59 提升至 30.18，8B 从 29.47 提升至 37.20，加入脚本模拟训练后进一步升至 32.06 与 42.03，呈现逐级递增。仅音频配置总体仅为 14.56，且只在含音频轨道子集上统计，明显落后，说明缺少视觉依据难以完成跨视频定位。仅视觉已达 36.07，接近完整版本，说明视觉感知是跨视频证据主体，音频提供互补线索，双工具协同取得最均衡表现，未胜出单工具方案揭示模态缺失代价。

#### 模拟与真实环境的一致性

下表对应原文中的模拟与真实环境对比结果，列出推理与定位两类任务决策一致性与平均每次调用延迟。推理任务对应行为理解，以选项重合率衡量，定位任务对应功能步骤对齐，以区间交并比衡量。表头对齐单位采用百分号形式，延迟单位为秒，两类任务分别代表离散选择与连续区间预测，覆盖跨视频推理中判断与定位两种典型输出，便于检验文本模拟器在不同决策形式下保真度与加速效果。

| Task Category | Alignment (%) | Sim Lat. | Real Lat. |
| --- | --- | --- | --- |
| Reasoning (BU) | 83.9† | 1.6s | 7.3s |
| Localization (FSA) | 87.4∗ | 1.7s | 8.6s |

数据显示，行为理解任务一致性为 83.9%，模拟延迟为 1.6 s，真实延迟为 7.3 s。功能步骤对齐任务一致性为 87.4%，模拟延迟为 1.7 s，真实延迟为 8.6 s。模拟将每次调用耗时缩短至约五分之一，同时保持较高决策重合，说明基于脚本的文本反馈能够保留关键时序结构。定位任务一致性略高，表明转写脚本对区间边界保留较好，推理任务虽略低仍维持 80% 以上，为在线探索提供低成本且可靠的环境信号。

#### 训练动态的收敛特征

下方训练动态图包含左右两组面板，分别对应 4B 与 8B 规模，每组各有四幅子图，横轴均为训练步数，纵轴分别为总奖励均值、熵、散度与分解奖励。总奖励反映答案正确性与格式规范之和，熵反映策略探索程度，散度反映相对参考策略偏移，分解奖励区分格式掌握与正确性提升。阅读时可先对比左右两组总奖励上升斜率，再观察熵曲线下降幅度与波动，最后查看散度是否始终维持在极小范围，从而判断两阶段学习是否成立。

[![原论文 Figure 4：The RL training dynamics for (a) AgentCVR-4B and (b) AgentCVR-8B during the GRPO training phase,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b3ed1e4733a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b3ed1e4733a/figure-3.png)

*论文图 3：两种规模主控智能体在脚本模拟训练中的奖励熵与散度变化曲线（原论文 Figure 4）。*

像素显示，左侧 4B 模型总奖励随步数震荡上升，熵在早期攀升后缓慢回落但波动较大，分解奖励中格式奖励快速收敛而正确性奖励持续爬升。右侧 8B 模型总奖励上升更为平滑，熵从约 0.18 单调降至 0.08，表明探索向确定性策略过渡，容量较大时认知闭合更稳定。两组散度始终围绕零线小幅波动，量级维持在万分之一左右，说明策略优化稳定且未明显偏离基座能力。总体呈现先掌握格式再提升正确性的两阶段学习过程，与奖励分解预期一致。

### 假设边界未验证条件与复现选型建议

#### 主控分工与模拟训练

主动取证把跨视频问答视作证据采集问题，主控智能体逐轮决定查看哪段视频与调用哪路感知，视觉分支负责局部动作与时序边界确认，音频分支负责字幕与叙述线索核对，推理模块只在收集到查询相关线索后作答。训练时为避开原始视频反复推理的开销，用大语言模型生成语义脚本刻画事件与时序，再以轻量文本模拟器近似多轮取证，交互可表示为 \(o_{t}=M_{sim}(a_{t},W_{script})\)，无证据区间明确返回空结果而非虚构内容。主控与视觉分支采用同规模思考模式模型，音频分支采用专用语音转写模型，模拟器采用轻量语言模型，最大轮次上限为 20 轮。

模拟器对音频工具直接取用脚本中的字幕信息，对视觉工具则依据脚本与查询模拟分析行为，通过语义查找与组合生成自然语言反馈，并以系统指令约束行为一致性。这种表示把视频表示为结构化脚本，便于通过语言模型增强实现环境多样化，而无需额外采集视频。附录转写脚本对照显示，模拟与真实在连续区间与离散选择上保持一致，为长程策略学习提供稳定反馈。

#### 奖励优化与真实部署

奖励由答案正确性与交互格式两部分构成，总奖励为两者之和，格式正确仅给 0.1 分，答案正确才给主要分数，促使智能体先学会合法调用再学会找对证据。优化采用分组相对策略优化，每轮对同一问题采样 8 条轨迹并按组内均值与标准差计算优势，再以裁剪目标与散度约束更新主控策略。训练呈现两阶段特征，格式奖励早期快速收敛，正确性奖励随后稳步上升，散度长期维持在 \(10^{-4}\) 量级，说明推理能力提升而语言能力漂移较小。

真实推理时已优化的主控策略直接部署到原始视频上，每步采样动作后调用视觉或音频分支获取真实多模态观察，并把动作观察对追加到历史中继续决策，直至判定证据充分后终止并输出答案。附录统计显示智能体平均交互约 14.4 轮与 16.7 轮，对应帧覆盖约 306.8 帧与 355.2 帧，明显高于单次前向模型的 1 轮，最大轮次上限 20 轮实际并未打满。在推理任务与定位任务上，模拟环境分别把单次调用延迟从 7.3 秒降至 1.6 秒，以及从 8.6 秒降至 1.7 秒，约 5 倍加速显著降低了在线探索成本。

当前结论还受 3 类边界约束。长交互轨迹可能出现指令漂移与格式错误，多标签问题可能因过早收敛而漏选，模型有时过度依赖常识先验而忽视片段间的具体连续性，附录对 3 类失败均给出完整轨迹与分类。此外仅主控智能体参与优化，感知分支保持冻结，感知误差无法通过联合训练纠正，模拟与真实环境的细微失配依然存在。若需本地或隐私敏感部署，可优先考虑较小规模主控配合冻结感知分支，并结合任务类型选择调用方式。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与帧步长，视觉分支将较长边缩至 360 像素并保持宽高比，音频分支采用 Whisper large-v3，推理延迟以模拟与真实调用耗时衡量
- **训练与评测数据**：CrossVid 基准包含 5,331 个视频和 9,015 个问答对，平均每问关联 770 s 视频，覆盖 4 个维度 10 项任务，训练脚本由大语言模型合成，划分与语种细节原文未披露
- **算力与训练耗时**：单个计算节点配备 8 张 NVIDIA H800 80 GB GPU，训练与推理均使用 vLLM 加速，最大长度设为 8,192 个词元，温度设为 0.0
- **核心超参数与配置**：采用 GRPO 优化，每问题采样 8 条轨迹，最大轮次为 20，容忍区间为 10，4B 学习率为 1e-7，8B 学习率为 5e-7，KL 系数为 0.005，批量为 32，优化器为 AdamW
- **推理速度与部署开销**：模拟平均每次调用为 1.6 s 至 1.7 s，真实为 7.3 s 至 8.6 s，平均轮次为 14.4 轮至 16.7 轮，平均帧覆盖为 306.8 帧至 355.2 帧，原文未披露 RTF 与显存占用
- **开源产物与协议状态**：原文提到代码位于 <https://github.com/wang-jh24/AgentCVR>，但本次未验证可达，不作已公开断言，权重下载与数据许可状态原文未披露，附录覆盖提示模板与案例
- **附录与补充材料要点**：附录提供任务定义与超参表，子智能体配置，模拟与真实轨迹对比，训练曲线，细粒度消融，帧数与轮次统计，以及成功与失败的多轮推理案例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2294`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2294/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2294.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2294`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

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

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
