---
title: "Realtime-Venus-Omni-1.5: Faster Responses, Enhanced Streaming Understanding, and Native Tool Use in Full-Duplex Interaction"
date: 2026-12-30
draft: false
tags: [全双工语音交互, 语音代理规划与工具使用, 音视频理解, 多模态学习, 流式处理]
categories: [论文速递]
description: "Realtime-Venus-Omni-1.5 从 MiniCPM-o 4.5 后训练，以 500 ms 决策块、原生工具调用、OmniBus 和独立音视频记忆改善全双工交互，在模型侧切换时延和多项在线基准上取得明确收益，但由画质、时间准确性、每块推理开销及受限公开资源约束其适用范围。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45903"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "500 ms 决策块与双循环如何改善全双工多模态交互"
paper_digest_original_title: "Realtime-Venus-Omni-1.5: Faster Responses, Enhanced Streaming Understanding, and Native Tool Use in Full-Duplex Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45903v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45903v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45903v1.pdf"
paper_digest_version_manifest_sha256: "a789a924caaaf78646e40eea01626307a796050bc4871e0d5fb5cf5d5fc87fc0"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "Realtime-Venus-Omni-1.5 从 MiniCPM-o 4.5 后训练，以 500 ms 决策块、原生工具调用、OmniBus 和独立音视频记忆改善全双工交互，在模型侧切换时延和多项在线基准上取得明确收益，但由画质、时间准确性、每块推理开销及受限公开资源约束其适用范围。"
paper_digest_reader_sections: [{"heading":"全双工交互为何卡在决策间隔、工具转译与证据过期","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双循环模型把一秒音频改成两个 500 ms 因果块","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"原生工具、独立模态记忆与 OmniBus 传输如何协同","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"统一时间戳数据与 Duplex-STL 如何重塑训练目标","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"模型侧切换时延与网络到达年龄的实测收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"视频、音频、全双工与工具基准的收益及边界","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"流式记忆的召回提升伴随时延与时间准确性代价","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"训练效率与推理优化依赖的硬件和实现前提","index":8,"kind":"reproduction","roleLabel":"复现核对"},{"heading":"部署结论的适用边界与尚未验证的能力","index":9,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Enzhi Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiayi Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ruixiang Zhao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuandong Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiangkai Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jincenzi Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hualei Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Renhe Sun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wuxuan Shi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zihang Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junan Lin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Changhao Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yongshuo Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Nanjun Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuqian Ying"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yongxiang Xie"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zitong Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bowen Sun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kexin Shi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chenfan Qu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tong Niu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jingjing Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jinzhen Lin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dong Fan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hengshuo Chu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuhui Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jian Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuge Huang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junliang Xing"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuntao Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Weiqiang Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yanmei Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chun Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuanchun Shi"}]
paper_digest_abstract_sha256: "a276072f6da9c02031b1082dfd3edaa4b0a9068b34642966ea570ebcc4bd30de"
paper_digest_sidecars: {"citation.bib":{"sha256":"bfdca8dee7ddb1f001d2f6983025d17912a33b1841057ae0367e88f84d3410e6","url":"/audio-research-portal/client/papers/2026-12-30/2612-45903/citation.bib"},"citation.json":{"sha256":"cdaf871e02a1dac64ac5ed15ceb8148d34ced950b8d2c884cd0a6f32398504da","url":"/audio-research-portal/client/papers/2026-12-30/2612-45903/citation.json"},"citation.ris":{"sha256":"89db3e75f3ab153b48595356b6100108f10aa3eae721d031ed07448bb1c1fe0c","url":"/audio-research-portal/client/papers/2026-12-30/2612-45903/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"63eca570bcec60832af484421f0949efcfdead32574d3d670b73034570f83dd1","url":"/audio-research-portal/client/papers/2026-12-30/2612-45903/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7df4cf7e664e28f65bbb0cb8d913232e9becf424943ef67985c80907de1da8a6"
paper_digest_api_reader_plan_sha256: "9fe0203c29059225ed79b74d9234d0e63ebf606f314a718bbf34cc37e8dd9fdb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e443b0b211203d67b3ba74dc739133bc12bd87925832c27c7e314cf105c87e4d"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4331bb45df0f9be80791832a13d4c1d104cc8fa4116b149895ec8967b6bc0791"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "36bca9c44ac0c77f4249f8687dbf3aa8700ff48bf82d6baed4a797d207469e00"
paper_digest_api_reader_author_count: 34
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a85a55704b546c6946b35db33f68e14eabe81e5b7fee11c9086c5fcd3822e230"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 500 ms 决策块与双循环如何改善全双工多模态交互

> 英文题目：*[Realtime-Venus-Omni-1.5: Faster Responses, Enhanced Streaming Understanding, and Native Tool Use in Full-Duplex Interaction](https://arxiv.org/abs/2612.45903v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 6.7/10 | 清晰度 6.9/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Enzhi Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Jiayi Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Ruixiang Zhao：机构信息未能从 arXiv PDF 文本可靠映射
- Yuandong Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Jiangkai Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Jincenzi Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Hualei Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Renhe Sun：机构信息未能从 arXiv PDF 文本可靠映射
- Wuxuan Shi：机构信息未能从 arXiv PDF 文本可靠映射
- Zihang Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Junan Lin：机构信息未能从 arXiv PDF 文本可靠映射
- Changhao Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Yongshuo Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Nanjun Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuqian Ying：机构信息未能从 arXiv PDF 文本可靠映射
- Yongxiang Xie：机构信息未能从 arXiv PDF 文本可靠映射
- Zitong Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Bowen Sun：机构信息未能从 arXiv PDF 文本可靠映射
- Kexin Shi：机构信息未能从 arXiv PDF 文本可靠映射
- Chenfan Qu：机构信息未能从 arXiv PDF 文本可靠映射
- Tong Niu：机构信息未能从 arXiv PDF 文本可靠映射
- Jingjing Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Jinzhen Lin：机构信息未能从 arXiv PDF 文本可靠映射
- Dong Fan：机构信息未能从 arXiv PDF 文本可靠映射
- Hengshuo Chu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuhui Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Jian Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuge Huang：机构信息未能从 arXiv PDF 文本可靠映射
- Junliang Xing：机构信息未能从 arXiv PDF 文本可靠映射
- Yuntao Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Weiqiang Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Yanmei Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Chun Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuanchun Shi：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 全双工多模态助手需在用户与助手同时说、听时处理重叠语音、主动告警、流式音视频理解与工具请求。前代 Realtime-Venus-Omni 能在任务执行期间维持对话，但受交互时延与流式音视频理解缺口限制。时延来自 1 s 输入块（即每 1 s 做一次轮次判断）、每次工具请求先以自然语言交给后端，以及视频帧到达与模型采样时刻错位；回忆较早声音、给告警定时、区分简短附和与用户打断，仍是流式理解难点。

**核心思路与方法架构：** Realtime-Venus-Omni-1.5 保留前代双循环结构，以 MiniCPM-o 4.5 为起点后训练得到 9B 模型。Thinker 综合按时间对齐的音频、视频与对话历史，判断继续倾听、开始或继续回复、让出；Talker 根据回复文本与隐状态增量生成 S3 语音词元，再由流式流匹配（flow matching）解码器转成语音。输入块由 1 s 缩至 500 ms；在 16 kHz 单声道设置下，每块对应 8,000 个采样并独立编码，并与块起点最新可用视频帧配对。`<|speak|>`、`<|listen|>`、`<|interrupt|>`、`<|turn_eos|>` 与 `<|chunk_eos|>` 分别管理说话、倾听、打断、轮次结束和块结束。前端可直接调用已注册工具，也可用 `ask_backend` 异步委托复杂任务；双工状态转移学习（Duplex-STL）按倾听与说话状态转移分组监督，并保留显式打断信号。OmniStream Memory 独立保留音频与视觉词元；OmniBus 为音视频分配带宽，并按 Thinker 采样时刻安排采集、编码和传输。训练分两阶段：先只更新 Thinker，再冻结 Thinker 并调整 Talker 以适配 500 ms 输出。

**关键实验与核心代价：** 在 Full-Duplex-Bench v1 的成功平滑轮次设置下，从用户语音结束到助手开口的平均轮次切换时延，Realtime-Venus-Omni-1.5 为 0.82 s，相较前代 Realtime-Venus-Omni 的 1.87 s 缩短，原文报告降幅为 56.1%。在 OmniMMI-PA 的 200 个视频、8 s 视觉历史窗口设置中，原文采用按样本匹配的微 F1（精确率与召回率的调和平均）并由相邻帧把告警对齐至事件首次成立的 500 ms 边界，报告相较前代召回率由 40% 升至 72%，漏报由 120 次降至 56 次，误报由 289 次降至 281 次；在 Omni-Life 的 400 个日常场景中，口语指令下 Overall FC（整体完全正确率）提升 10.75 个百分点，书面指令下提升 3.50 个百分点，二者差距由 11.0 缩至 3.75 个百分点。传输代价方面，Normal 网络档案（上下行 3.15/4.50 Mbps、往返时延 RTT 60 ms、抖动 15 ms、丢包 0.1%）下，OmniBus（ρ=0.5357）将音频信息年龄（AoI）从 WebRTC 的 68.21 ms 降至 49.30 ms，但视频 PSNR（峰值信噪比）由 51.281 dB 降至 44.662 dB。端到端 OmniLab 测试以 100 个 StreamingBench 样本比较 Realtime-Venus-Omni-1.5 与 Doubao，平均端到端响应时延为 1.824 s 对 1.802 s，二者相当而本文并未更快；该测试排除超时、无回复或未检测到开口的试验。

**适用边界与深读导览：** 上述结论分别依赖原文设定的 500 ms 分块、16 kHz/24 kHz 音频采样、视频帧率、上下文窗、网络档案与 NVIDIA A100 等测试条件，不能把联合改动全部归因于 500 ms 分块或某一训练技术。在线视频交互的 OmniStream Memory 评测采用 2 fps 与 500 ms 块；文中说明前代部分旧结果曾用 1 fps，但这里的对照分数已按同一采样协议重评，跨模型比较仍需核查采样设置。网络恶化时低 ρ 配置的视频细节折损更明显，例如 Very Bad 档案下 OmniBus（ρ=0.5357）的 PSNR 为 32.225 dB，低于 WebRTC 的 37.102 dB。所给摘录未呈现若干基准的完整 F1/ACC 数值，也未见主观听音评价、置信区间或统计显著性检验；这些未列出项不能据此推断为未评测或未训练。深读时可重点追踪状态转移采样、显式打断监督、原生工具调用与 OmniBus 传输控制各自的可验证贡献，并区分在线模型内领先、开源范围领先和相对离线强模型的比较。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/inclusionAI/Realtime-Venus-Omni-1.5> — 链接不可用（HTTP 404）

- 第三方资源：<https://realtime-venus.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 全双工交互为何卡在决策间隔、工具转译与证据过期

全双工多模态助手要在持续朗读回答的同时接收并理解用户语音、环境声和视频。Realtime-Venus-Omni 已用 Thinker–Talker 双循环维持边听边说，轮次切换却只在 1 s 决策块边界判断；工具请求还需由后端把自然语言转成结构化调用，视频到达与模型采样也可能错位。由此，音频与画面证据已经到达时，响应仍要等待下一次边界或额外一轮推理，较早的警报、短暂应和与新问题也容易混同。

时延首先来自决策间隔。若用户话音在块内均匀结束，设块长 \(\Delta\)、结束位置距块首 \(U\) 秒，则到下一决策边界的等待为 \(W=\Delta-U\)，均匀分布下 \(E[W]=\Delta/2\)。论文把 \(\Delta\) 从 1 s 缩到 500 ms，使这个期望等待从 500 ms 降到 250 ms。该值只计等待边界的理论期望，端到端时延还包含编码、Thinker 推理、语音合成与播放。工具委托的额外后端推理，以及抖动缓冲和视频帧与采样时刻错位，又分别叠加等待与证据过期。

流式理解还有统计与记忆瓶颈。一边说一边听时，背景语音、旁人说话、简短应和、用户插话与新问题对应不同动作；事后仅按查询检索相关画面，再沿这些时间戳回找音频，会使纯声音事件容易遗漏，也在缺少新查询时缺少持续保留证据的机制。主动警报要求事件首次成立就应答，长暂停中的重复“聆听” 状态会压过少量“开始说、继续听” 目标。论文因此同时改小块因果处理、显式中断标记、独立音视频记忆与按状态转移重采样的训练损失。

### 双循环模型把一秒音频改成两个 500 ms 因果块

#### 500 ms 音频块与一秒样本的传递

Realtime-Venus-Omni-1.5 是 9B 模型，由 MiniCPM-o 4.5 后训练而来，保留 Omni-Flow 的 Thinker–Talker 结构。Thinker 把时间对齐的音频、视频、对话历史和可用工具说明汇合，决定何时听、何时开始或继续说、何时让出；Talker 以 Thinker 生成文本及隐藏状态为条件，预测 S3 语音词元，再由流式流匹配解码器转成波形。评测输入为 16 kHz 单声道并重采样，输出语音为 24 kHz；每个 500 ms 块含 8,000 个采样点，按块独立编码以阻断未来语音。原文未披露音频与视觉特征维度、视频编码分辨率、S3 词表规模与层宽。

以 1 s 音频为例，16,000 个采样点在第 500 ms 边界拆成两块各 8,000 点。每块在块首与当时最新可用视频帧配对，并连同对话历史进入 Thinker；视频存在时，未来帧留待后续块使用。每个边界输出一次状态，进入说话则生成相应文本与语音词元；处于播放条件时，Talker 按累计播放进度取得该块应说出的文本。训练时用时间对齐交错把文本块与 S3 词元块排成 \(Y_1,S_1,Y_2,S_2,\ldots\)，每块 500 ms。一个跨 480–640 ms 的词只把文本放入 \(Y_1\)，其语音词元横跨 \(S_1\) 与 \(S_2\)，因此每块文本数可随语速和停顿变化。

轮次结果由专用词元区分：<|interrupt|> 表示回答中途让出，<|turn_eos|> 表示完整结束回答，<|chunk_eos|> 只结束当前块。把中断与自然结束分开，既给中断检测直接监督，也让历史保留结束原因，便于插话后继续剩余内容、改写余下部分或转答新问题。简短应和通常维持说话状态，背景或对他人说的话通常保持原状态；让出与让出后重新开口分为两步决策。

#### 双循环运行时分工

运行时框图展示持续交互循环与异步能力循环如何围绕同一模型和会话汇合。下面先交代图中模块边界，再说明两循环之间的数据流。

![原论文 Figure 10：Realtime-Venus-Omni-1.5 runtime: full-duplex interaction with asynchronous delegation.](/audio-research-portal/images/papers/2612.45903/figure-5-c6cd048765244360.png)

*论文图 5：双循环运行时：交互前端经 OmniBus 汇入多模态流，能力循环异步跟踪委托任务并返回结果（原论文 Figure 10）。*

交互循环由前端经 OmniBus 接收用户音频、视频与文本，同时把回答送回用户；能力循环由 Realtime-Venus-Harness-1.5 接收委托任务，按排队、运行、完成、交付中、已交付推进，并把结果送回原会话。图中标出的本次新增部分包括 OmniBus、可配置助手名称与至多 16 个前端自定义工具，以及可挂接大语言模型接口或代理的用户后端；两条循环共享同一会话，交互在后台任务运行时继续推进。

### 原生工具、独立模态记忆与 OmniBus 传输如何协同

#### 原生工具调用与异步结果回送

会话建立时，前端把工具名称、自然语言说明和参数模式放入上下文；Thinker 从流式语音与对话历史中直接选择工具并生成参数，省去后端的自然语言转结构化调用环节。调用写在私有 `<delegate>` 片段中，可跨多个 500 ms 块；片段闭合时取出开启时允许的上下文进行身份与参数校验，再异步派发。复杂任务或前端注册范围之外的能力通过 ask_backend 转交，后端自行选工具并把结果以私有 `<backend>` 片段送回原会话；两个私有片段在语音合成与用户可见文本之外。结果在后续边界到达后，助手结合其间用户修正决定是否以及如何播报，运行时返回值到达前保持等待。

OmniStream Memory 在每个时间块到来时，用后续块对当前活窗口和短期记忆词元的注意力权重计分；分数先在同块各注意力头与输入多模态词元上平均，再跨块平均。活窗口保留全部音视频词元；块离开窗口时，短期记忆按每个视频帧保留得分最高的若干视觉词元，并在每个局部时间区间保留最高分音频词元。更早条目进入长期记忆后冻结分数，再分别按视觉词元单体和音频块平均分排序。两种模态各有固定键值（KV）预算；组装缓存时按时间顺序重排，并对键重新施加旋转位置编码（RoPE），值保持原样，从而省去查询时检索和旧块重新预填充。

#### OmniBus 的跨轨与轨内控制

OmniBus 用基于 QUIC 的 MoQ 在一个双向会话中同时承载音视频轨道与统一控制层。跨轨先给音频和必要数据预留带宽，再把余量给视频，并让音频包先于视频发送；轨内绕过各轨抖动缓冲，利用视频按需稀疏消费的特点，把每帧从采集到 Thinker 消费的等待反馈给设备以调整采集相位，同时按离目标采样帧的距离调节帧大小、前向纠错（FEC）与链路积压。下面框图概括五类控制。

![原论文 Figure 11：Architecture of OmniBus for unified multimodal transport.](/audio-research-portal/images/papers/2612.45903/figure-6-718f3d2841a7081f.png)

*论文图 6：OmniBus 总览：跨轨带宽与发送优先级配合采集、编码及传输控制来压缩信息年龄（原论文 Figure 11）。*

框图上部是设备与模型间经 QUIC 承载的 MoQ 轨道；下部左侧的跨轨控制先保证音频预算与发送次序，右侧轨内控制分为采集、编码和传输三部分。采集相位向消费时刻对齐可缩短早到等待，编码在临近目标帧时递减帧间隔与码率预算，传输则在早期清空积压、靠近目标帧时提高 FEC 冗余，三者共同压缩信息年龄，同时控制平均带宽。

在相邻两个目标帧之间，把前一目标之后的帧按采集顺序编号 \(j\)，\(d_j\) 为下一帧采集间隔，\(L_j\) 为比特预算，则助推因子满足 \(\rho=d_{j+1}/d_j=L_{j+1}/L_j\) 且 \(0<\rho\le1\)。\(\rho<1\) 时，靠近目标帧的后续帧间隔更短、预算更小，前面较大参考帧用于维持画质。该设计把传输、采集与编码从独立参数改成围绕 Thinker 每 500 ms 采样时刻的联动控制。

### 统一时间戳数据与 Duplex-STL 如何重塑训练目标

#### 从时间戳细粒度描述派生监督

数据流程先从 13 个数据集的 15 个视频集合抽取素材，用 Qwen3.8-Omni-Flash 按场景、动作、话题或声音变化切段，为每段生成带时间戳的细粒度描述，并把可见事件、语音内容与非语音声音分开标注。DeepSeek-V4.1-Flash 再据任务从整段描述生成问答和支撑时间区间；证据不足的问题会被丢弃。离线问答覆盖 4 类共 15 个任务。流式问答保持答案固定，把合成后的用户问题混入原视频声轨，并在最后支撑区间结束后立即或延后提问以考召回；助手答案另用 Qwen3-TTS 合成并由 Qwen3-ForcedAligner 对齐词起点，第一词落在问题结束后第一个 500 ms 决策边界。这里的延后提问只改变问题在时间轴上的调度，视频仍按原方向播放。

主动问答先给指令、等目标事件发生：用静音视频按 2 帧/秒提出候选回答和触发时刻，再由另一模型核对邻近帧，把过早或过晚的候选改正；无法确认时保留候选并标为未确认。训练标签在选中时刻后第一个 500 ms 边界由聆听切到说话。全双工与委托分支按时间合成用户插话、简短应和、未说完短语以及工具请求和结果，并记录谁在何时发声、助手应继续、让出还是修订请求。这里的标签是轮次状态与应答动作标注；声纹聚类属于另一类日志任务。部分样本跨来源复用，因此各行计数包含重叠。

全量训练数据报告 11,430,000 条标注，其中复用 1,971,000 条、新增 9,459,000 条；离线任务占 45.4%，流式任务占 54.6%。流式标注中 2,900,000 条使用 500 ms 块，其余使用 1 s 块；两组 Delegate 合计 397,788 条，127,380 条含工具或后端调用，270,408 条不含调用。保留 1 s 粒度，使模型同时见到旧轨迹和新的高频决策，形成混合训练分布。

#### 状态组采样与两阶段更新

500 ms 块会让长停顿产生远多于说话目标的重复 <|listen|>。Duplex-STL 先把连续目标按前态与现态分组，并对常规轨迹算 \(q=\max\{1,n_{\perp S},n_{LS},n_{SS}\}\)；每组最多保留 \(\min(n_{ab},q)\) 个位置。全部说话开始与继续位置以及首个状态都保留，返回聆听也因 \(n_{SL}\le n_{LS}\le q\) 而保留；组内超额的重复聆听均匀抽样，掩码位置仍留在上下文，状态损失权重为零。常规轨迹在采样前把尾部纯聆听块裁剪到 ≤ 3 s，主动全静音负例和带标注委托轨迹例外；委托中紧跟的 <|speak|> 加 `<delegate>` 另作 D 组。<|interrupt|> 不进分组而单独赋权 3，并连同 LoRA 适配器训练其嵌入和语言模型输出头行。

下面用原文给出的 11 个状态示例核对一次：该例同时包含长停顿、新音视频到来后的续说和返回聆听，开始说与续说各出现 1 次，因而组配额为 \(q=1\)，其余重复聆听只在状态损失中被抽样，仍保留在上下文中。

![原论文 Figure 4：Duplex-STL supervises 5 of 11 states in this example with 500 ms chunks.](/audio-research-portal/images/papers/2612.45903/figure-1-ff06ee22e1ac5b0a.png)

> **图片来源：** 原论文 PDF 第 10 页（含图 4）

*论文图 1：Duplex-STL 状态抽样示例：11 个状态中完全保留与抽样合计监督 5 个，其余从状态损失掩码（原论文 Figure 4）。*

示例中开始与续说各 1 个，所以 \(q=1\)：初始状态、t5 的开始说、t6 在收到新音视频后的续说以及 t7 的返回聆听全部保留，7 个重复聆听只抽中 t2，合计监督 5/11；虚线位置保留在上下文，其状态损失权重为零。这个安排既避免长停顿淹没少量说话决策，也完整保留被抽样位置的听觉证据。

每条样本的加权交叉熵先除以有效权重和，再跨批平均；上下文与掩码目标权重为 0，中断标记权重为 3，带前缀的委托轨迹还要把抽样前后的聆听总权重按比例回接到整个前缀。随后两阶段后训练：阶段一只对 Thinker 做监督微调，冻结声学解码器并联合训练多模态理解与实时交互；阶段二冻结 Thinker，微调 Talker 以适配 500 ms 输出。阶段二声学解码器是否更新，原文未说明。

### 模型侧切换时延与网络到达年龄的实测收益

#### 模型侧切换与设备端到端时延

模型侧结果来自 Full-Duplex-Bench v1 的成功顺畅轮次：在 NVIDIA A100 上，从用户话音结束计到助手开口首字，再对轮次求平均；失败或不顺畅轮次留在统计之外。设备端到端另用 OmniLab：取 100 个 StreamingBench 样本，在两部手机间交替重放同一视频与合成问题，由外置麦克风共同计时，并剔除超时、无回答或检测不到回答起点的试验，其余试验按答案对错全数计入。两者测的是不同链路，需要分别解读。

下方条形图对应上述模型侧切换时延口径，在同一坐标下列出论文实测与引用的十个系统；横轴从 0.0 到 3.5 s，越靠左越短。读图时把带星号的外部引用值和不带星号的本文测量值分开，同时注意该图属于模型侧结果，OmniLab 端到端结果在下一段另列，二者测量链路与时序端点不同。

![原论文 Figure 12：Mean turn-taking latency on successful smooth turns in Full-Duplex-Bench v1.](/audio-research-portal/images/papers/2612.45903/figure-7-a393df6ff382af37.png)

*论文图 7：在 Full-Duplex-Bench v1 成功顺畅轮次上，Realtime-Venus-Omni-1.5 的平均轮次切换时延为 0.82 s（原论文 Figure 12）。*

图中 Realtime-Venus-Omni-1.5 的条形为 0.82 s，是该图十个系统里最短；其前代 Realtime-Venus-Omni 为 1.87 s，缩减 56.1%，Freeze-Omni 为 0.95 s，Gander 为 3.16 s。带星号的 Gander、GPT-Realtime-2、MiniCPM-o 4.5、MOSS-Live 与 Sage-Interaction 来自 Sage-Interaction 原论文，其余为本文测量。该结果限定在成功顺畅轮次和 A100 模型侧计时，覆盖范围限于该口径。

OmniLab 同协议下，Realtime-Venus-Omni-1.5 的平均端到端响应时延为 1.824 s，Doubao 为 1.802 s，论文称二者可比，前者的数值略高。剔除超时、无回答或无可检测起点的试验使时延统计更干净；这些失败在真实使用中仍需另行处理，论文在该段也未报告剔除前后的数量或与正确率联立的时延，因此 1.824 s 对应通过筛选的试验集合。

#### 传输层的到达年龄与画质代价

传输实验用网络模拟器复现四档上下行、往返时延、抖动与丢包条件，并在基线上也绕过抖动缓冲以保证同口径；视频为 H.264、平均 10 帧/秒，音频为 Opus、20 ms 帧。下表保留完整网络表，列为平均视频与音频信息年龄、音视频偏斜和视频峰值信噪比（PSNR），前三者越低越好，PSNR 越高越好。

| Profile | Up/down (Mbps) | RTT (ms) | Jitter (ms) | Loss (%) | Method | Video AoI (ms) ↓ | Audio AoI (ms) ↓ | A/V skew (ms) ↓ | PSNR (dB) ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  | WebRTC | 111.19 | 16.18 | 95.01 | 64.626 |
|  |  |  |  |  | Vanilla MoQ | 173.75 | 11.98 | 161.77 | 64.562 |
| Ideal | 10.00 / 10.00 | 0 | 0 | 0 |  |  |  |  |  |
|  |  |  |  |  | OmniBus (ρ = 1) | 102.22 | 11.01 | 91.21 | 65.065 |
|  |  |  |  |  | OmniBus (ρ = 0.5357) | 30.13 | 9.49 | 20.66 | 54.103 |
|  |  |  |  |  | WebRTC | 198.34 | 68.21 | 130.13 | 51.281 |
|  |  |  |  |  | Vanilla MoQ | 194.43 | 101.80 | 92.63 | 51.486 |
| Normal | 3.15 / 4.50 | 60 | 15 | 0.1 |  |  |  |  |  |
|  |  |  |  |  | OmniBus (ρ = 1) | 160.19 | 66.79 | 93.41 | 53.440 |
|  |  |  |  |  | OmniBus (ρ = 0.5357) | 67.60 | 49.30 | 18.74 | 44.662 |
|  |  |  |  |  | WebRTC | 204.23 | 98.52 | 105.72 | 42.582 |
|  |  |  |  |  | Vanilla MoQ | 194.07 | 118.49 | 76.49 | 44.112 |
| Bad | 1.54 / 2.20 | 90 | 30 | 1 |  |  |  |  |  |
|  |  |  |  |  | OmniBus (ρ = 1) | 192.47 | 105.96 | 86.74 | 45.659 |
|  |  |  |  |  | OmniBus (ρ = 0.5357) | 100.15 | 77.00 | 23.55 | 38.951 |
|  |  |  |  |  | WebRTC | 271.87 | 141.55 | 130.32 | 37.102 |
|  |  |  |  |  | Vanilla MoQ | 242.81 | 148.65 | 94.87 | 34.355 |
| Very Bad | 0.70 / 1.00 | 140 | 50 | 2 |  |  |  |  |  |
|  |  |  |  |  | OmniBus (ρ = 1) | 246.33 | 150.18 | 96.59 | 37.094 |
|  |  |  |  |  | OmniBus (ρ = 0.5357) | 153.75 | 126.29 | 27.87 | 32.225 |

在 \(\rho=1\) 时，OmniBus 相对 WebRTC 将视频信息年龄降低 5.8% 至 19.2%，并在四档中的三档取得最高 PSNR；Very Bad 档里 WebRTC 的 37.102 dB 略高于 OmniBus 的 37.094 dB，因此四档中有一档画质略低。\(\rho=1\) 的音频信息年龄在 Bad 档 105.96 ms、Very Bad 档 150.18 ms，分别高于 WebRTC 的 98.52 ms 与 141.55 ms。把 \(\rho\) 设为 0.5357 后，视频信息年龄相对 \(\rho=1\) 再降 37.6% 至 70.5%，四档均取得最低视频和音频信息年龄，音视频偏斜最高 27.87 ms，小于 28 ms；代价是 PSNR 下降 4.87 至 10.96 dB。该配置用画质换时延，由固定采集调度与编码共同产生，协议本身只是其中一环。

### 视频、音频、全双工与工具基准的收益及边界

#### 视频与音频理解基准

视频结果分 4 个流式与 4 个离线基准，指标均为 0–100 且越高越好；流式基准包括标准的 16 s 滑窗配对，离线模型只作参照。Realtime-Venus-Omni-1.5 在标准设置下于在线模型中 7/8 第一，四项离线全居首，四项流式领先三项、在 ProactiveVideoQA 为第三；相对前代，流式提高 1.0–6.2 点，离线提高 0.7–2.5 点。16 s 滑窗让 StreamingBench 上 10 个在线模型全部上升，本模型从 72.1 到 75.4；OVO-Bench 上 10 个中有 8 个上升，本模型却从 66.8 降到 65.7，仍保持在线模型第一。窗口变短对每项任务的影响方向存在差异。

在线交互基准中，本模型相对前代在五项都提高，InteractionBench 从 27.7 到 45.1、ViSpeak 从 0.8718 到 2.8083（0–5 分），二者均在所列模型中最高；OmniMMI-PA 的 F1 从 28.12 到 46.08，其主动警报按一对一匹配计算微平均 F1，重复或窗口外警报算假阳性。同一 OmniMMI-PA 上召回从 40% 升到 72%，漏报由 120 降到 56，误报从 289 到 281，收益主要来自更少漏报，误报数量也有小幅下降。Omni-Life 在 400 个场景（297 个需介入、103 个需静音）上按整体全对率计，口述指令提高 10.75 点、文字指令提高 3.50 点，两者差距由 11.0 缩到 3.75 点。

音频理解用四个多选问答基准，越高越好。本模型 MMAR 66.8% 列第一，MMAU 77.0% 比 Qwen3-Omni 的 77.5% 低 0.5 点，MMAU-Pro 61.5% 比前代 62.0% 低 0.5 点，MMSU 65.8% 与 MiniCPM-o 4.5 持平，仍低于 Qwen3-Omni 69.0% 与 Fun-Audio-Chat 67.8%。这些分数衡量带文本问题与候选答案的选择准确率；语音自然度、噪声鲁棒主观分与 MOS 属于其他评测，音频理解排名对应理解能力。

#### 全双工细项与工具基准

在 Full-Duplex-Bench v1.5 上，本模型综合交互质量为 82.00%，较前代 81.75% 高 0.25 个百分点；该综合值是四个上行指标的非加权宏平均，按事件合并后的总体分数另作计算。细分后，用户插话时的应答率 0.62 高于前代 0.60，低于部分对照；插话后恢复率由 0.37 降到 0.32；简短应和后恢复率由 0.92 升到 0.97。对他人说话的恢复率由 0.90 降到 0.83，显示各场景表现有升有降。这些标签区分谁在说话以及助手应听、续说或让出，属于轮次场景判断；说话人分离日志属于另一类任务。

工具基准给每个会话 12 组工具定义，并以 100 段有停顿、改口等口语不流畅的录音评测，参数正确性由 GPT-4o 判定。本模型 Pass@1 为 69.0%、参数准确率 74.2%、工具选择 F1 86.3%；Pass@1 是表中最高，要求所有必需调用齐全、额外调用为零且每次参数正确；参数准确率略低于 Seeduplex 的 75.0%，工具选择 F1 也低于多款对照，因此三项并未全部领先。前代 43.0% 的 Pass@1 采用离线输入，此处为 500 ms 流式输入，二者条件不同。补充说明，摘要所称 29 个可用工具、运行时至多 16 个前端自定义工具和基准的 12 个定义属于不同配置口径，原文未给出 29 的组成。

### 流式记忆的召回提升伴随时延与时间准确性代价

#### 匹配预算下的召回与时间准确性

记忆消融先固定每层每模态的 KV 预算为等效 12 s 未压缩输入，并固定模型检查点。先进先出策略只留最近 12 s；OmniStream Memory 保留最近 6 s 全量，再把余下预算均分给短期与长期记忆。下表在 InteractionBench 整体集和 OmniVideoBench 的 1,000 题上比较；长期视觉记忆只取 156 题，两个早期子集 Early Audio 655 题与 Early Visual 527 题彼此重叠，且每题相关模态证据都在视频结束前 ≥ 19 s，已超出 12 s 先进先出窗口。

| Cache policy | Overall | Acc | InteractionBench TA | InteractionBench SC | LVM | All | OmniVideoBench Early Audio | OmniVideoBench Early Visual |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FIFO | 44.6 | 52.9 | 55.2 | 51.3 | 46.8 | 32.8 | 31.3 | 32.8 |
| OmniStream Memory | 45.9 | 55.0 | 54.7 | 53.8 | 69.9 | 35.3 | 35.3 | 35.5 |

相比先进先出，OmniStream Memory 把 InteractionBench 总评分从 44.6 提到 45.9，准确率项从 52.9 到 55.0，长期视觉记忆从 46.8% 到 69.9%；时间准确性 TA 反由 55.2 降到 54.7。OmniVideoBench 总准确率由 32.8% 到 35.3%，早期音频由 31.3% 到 35.3%，早期视觉由 32.8% 到 35.5%，两者是重叠加子集。这里最大收益在远时证据召回，部分子指标有所回落。

#### 回溯问答的时延与不同策略对照

回溯集合只取 InteractionBench 的 316 道 Type A 题，每个策略平均使用每层 1,536 个活动视觉 KV 槽，并在预热后对 152 个视频的 46,455 个块重放；每个问题在各策略间保持同一块 GPU，测量用 8 张 NVIDIA A100。下表另比较统一抽样、OmniMem 与前代记忆策略；其总体分数与上一表不同，原因在于题集、模态预算与统计口径不同，两表数值各自用于本表内部对照。

| Memory policy | Overall | Interaction quality ↑ Acc | Interaction quality ↑ TA | Interaction quality ↑ SC | LVM | ms/chunk ↓ Mean | ms/chunk ↓ P95 | Overhead (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FIFO | 75.7 | 61.7 | 92.9 | 94.8 | 46.8 | 174.7 | 179.4 | Ref. |
| Uniform sampling | 75.6 | 61.7 | 93.5 | 93.9 | 49.4 | 171.9 | 175.9 | −1.6 |
| OmniMem | 81.1 | 71.8 | 93.7 | 94.9 | 65.4 | 263.6 | 271.5 | +50.9 |
| Realtime-Venus-Omni memory | 79.5 | 70.2 | 92.9 | 93.9 | 62.2 | 387.9 | 568.5 | +122.1 |
| OmniStream Memory | 81.1 | 73.7 | 91.1 | 95.4 | 69.9 | 185.2 | 189.7 | +6.0 |

OmniStream Memory 总体 81.1 与 OmniMem 并列所列最高，长期视觉记忆 69.9% 为各列最高，准确率项 73.7% 也最高；但时间准确性 91.1 是五项中最低，显示记忆召回增强伴随部分时间判断代价。其每块平均时延 185.2 ms、P95 189.7 ms，相对先进先出平均高 6.0%，比前代记忆策略的 387.9 ms 与 568.5 ms 分别低 52.3% 和 66.6%，并在 156 道长期视觉记忆题上多答对 12 题。统一抽样时延 171.9 ms 更快，但总体 75.6 与长期记忆 49.4 明显低于本策略；同为 81.1 的 OmniMem 平均 263.6 ms、长期视觉记忆 65.4%，成本更高。

### 训练效率与推理优化依赖的硬件和实现前提

#### 昇腾 NPU 上的长视频训练效率

训练实现使用华为 Ascend 910C NPU、TorchTurbo 与 FSDP2。为缓解不同媒体长度引发的进程集合通信停顿，只对 Qwen3 Transformer 层分片，冻结的音频与视觉编码器以 BF16 在各进程复制；融合核函数覆盖 RMSNorm、RoPE 与交叉熵，并按图像块数的平方调度视觉负载。长视频压力测试采用纯 BF16、全局批大小 32 个样本、1 帧/秒视频、1 节点 16 个分片进程，每个分片进程占用一颗标称 64 GB 显存的 NPU 裸片；完整训练运行采用 2 节点 32 个分片进程。下表对比 DeepSpeed ZeRO-2 与 TorchTurbo。

| Setting | Metric | DeepSpeed ZeRO-2 | TorchTurbo (FSDP2) |
| --- | --- | --- | --- |
|  | Longest clip in a successful run | 6 min (≈28,100 tokens) | 10 min (≈46,900 tokens) |
| Long-video stress test |  |  |  |
|  | Peak memory per die (6-minute clips) | ≈63.9 GB | ≈60.2 GB |
| 1 node, 16 ranks |  |  |  |
|  | Peak memory per die (10-minute clips) | Out of memory | ≈63.9 GB |
| Full training run | Throughput relative to ZeRO-2 | 1.00× | ≈1.40× |
| 2 nodes, 32 ranks | NPU utilization | ≈20% | > 85% |

在压力测试中，TorchTurbo 将成功训练的最长片段由 6 分钟（约 28,100 词元）提升到 10 分钟（约 46,900 词元）；6 分钟片段的峰值显存由约 63.9 GB 降到约 60.2 GB，DeepSpeed ZeRO-2 在 10 分钟片段上出现显存不足。完整训练运行时，TorchTurbo 吞吐约为 DeepSpeed ZeRO-2 的 1.40 倍，NPU 活动率由约 20% 提高到超过 85%。这些数字反映特定 NPU、内核与批设置下的系统效率；模型收敛速度与最终精度需要另行比较。

#### 推理内核优化与可复现资源

推理优化包括增量更新音频特征、固定主机内存、音频编码器的 CUDA Graphs；Thinker 与 Talker 的线性层每 128 个权重为一组在线量化为 INT4，并保留 BF16 激活；量化矩阵乘使用 Humming 核，解码状态采用融合更新，流式解码器使用图重放，满足条件的操作在 FP16 声码器中启用 TF32。下表给出优化前后时延。具体推理 GPU 型号与实时率（RTF）原文未披露。

| Statistic | Baseline (ms) | Optimized (ms) | Reduction (ms) |
| --- | --- | --- | --- |
| Mean | 235.31 | 187.41 | 47.90 |
| P50 | 243.18 | 185.68 | 57.50 |
| P95 | 294.32 | 222.36 | 71.96 |

平均时延由 235.31 ms 降到 187.41 ms，减少 47.90 ms，降幅约 20.4%；P50 时延由 243.18 ms 降到 185.68 ms，减少 57.50 ms；P95 时延由 294.32 ms 降到 222.36 ms，减少 71.96 ms。P95 的缩短量 71.96 ms 大于均值的缩短量 47.90 ms，表明所列内核栈对长尾时延的压缩更明显；手机端与不同显卡上的表现需要单独测量。

公开资源方面，论文列出项目页与代码链接。项目页当前可访问，代码链接当前返回 404；来源登记将二者归为第三方。可核验的权重下载地址以作者后续发布为准。训练数据由多个模型合成；学习率、优化器、完整训练批量、LoRA 秩与温度等复现配置仍需向作者确认，复现还涉及受控网络与设备环境。

### 部署结论的适用边界与尚未验证的能力

这些结果有明确的比较边界。部分在线交互基准给本模型 2 帧/秒视频采样和每 500 ms 决策，而前代及五个开源基线用 1 帧/秒；许多基准还依赖 8 s 或 16 s 窗口、初始静听时长与 KV 淘汰策略。故全表提升是模型、采样策略与系统配置共同结果，不能全归因于架构。主要分数为单次点估计，未报告置信区间、重复运行方差或统计显著性；生成语音也没有 MOS、ABX 等人工听测的听众数与置信区间，因此语音自然度、音色稳定性和插话后的听感均未被证明。

时延数字也不能混用：500 ms 分块带来的 250 ms 只是块边界理论等待；模型侧 0.82 s、设备端 1.824 s、每块推理优化后 187.41 ms 与记忆策略每块 185.2 ms 各有条件。端到端实验还比 Doubao 的 1.802 s 略慢，并剔除了超时、无回答和无检测起点试验；传输低信息年龄配置牺牲 4.87 至 10.96 dB 视频 PSNR；记忆策略以约 6.0% 每块时延和较低时间准确性换召回；训练系统数据只证明特定硬件上的效率。部署到其他终端、带宽或后端工具时，这些成本可能更高。

论文尚未验证长会话中多步工具的持续修订、跨很长上下文的视听理解、多人重叠语音的细粒度说话人归属，以及工具返回延迟随机变化时的稳定性；这些被列为后续工作。原生前端有至多 16 个用户工具、后端可通过 ask_backend 扩展，但受参数模式校验、用户模板和外部服务可用性约束，不能等同于任意工具可靠执行。现有音频评价是多选理解与语音基准，视频评价也多在预录片段上，缺少真实开放环境长期在线、功耗、移动端内存占用与法规审计。复现实验的可信门槛在于先确认模型权重是否可得、补全未披露训练配置，并在相同采样率、块长、窗口和输入粒度下重测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道音频，500 ms 块含 8,000 个采样点，块间独立编码以排除未来语音；输出语音为 24 kHz。网络传输实验用 Opus 音频 20 ms 帧与 H.264 视频平均 10 帧/秒。在线交互评测采样视频 2 帧/秒，其他视频基准多处为 1 帧/秒。原文未报告 RTF 与固定前瞻窗口。
- **训练与评测数据**：从 13 个数据集的 15 个视频集合及音频数据构造 11,430,000 条训练标注，复用 1,971,000 条、新增 9,459,000 条；离线占 45.4%，流式占 54.6%。流式标注约 2,900,000 条用 500 ms 块，其余用 1 s；含离线、流式与主动问答、全双工对话、音视频及纯音频委托。部分样本跨来源复用。
- **算力与训练耗时**：训练使用华为 Ascend 910C NPU、TorchTurbo 与 FSDP2；长视频压力测试为 1 节点 16 个分片进程，完整训练为 2 节点 32 个分片进程，每颗裸片标称 64 GB。音频与视觉编码器以 BF16 在各进程复制。模型侧轮次切换时延在 NVIDIA A100 上测量，端到端设备测试用 vivo V2602A 与 nubia NX888J；其余推理测试硬件原文未完整披露。
- **核心超参数与配置**：模型从 MiniCPM-o 4.5 两阶段后训练：阶段一对 Thinker 做监督微调，冻结声学解码器与音视频编码器，并对 Thinker 加 LoRA，同时训练中断专用词元的嵌入及语言模型输出头对应行；阶段二冻结 Thinker、微调 Talker。Duplex-STL 用分组配额抽样，中断词元权重 3，有效权重逐样本归一化，训练块长 500 ms 与 1 s。优化器、学习率、完整训练批大小、LoRA 秩和温度原文未披露；压力测试的全局批大小 32 不等于完整训练设置。
- **推理速度与部署开销**：模型侧平均轮次切换时延为 0.82 s，前代为 1.87 s；OmniLab 端到端平均 1.824 s，Doubao 为 1.802 s。推理优化后平均时延 187.41 ms、P95 为 222.36 ms；OmniStream Memory 在回溯子集每块平均 185.2 ms、P95 为 189.7 ms，较先进先出平均高 6.0%。相关结果的条件不同；原文未报告 RTF。
- **开源产物与协议状态**：论文给出项目页和代码链接。本次可访问性检查中，项目页返回 200，代码链接返回 404；两者登记为第三方链接，不能据此认定作者已开源。原文没有可核验的权重下载地址，也未说明代码是否可直接运行、依赖哪些环境版本或采用何种许可。
- **附录与补充材料要点**：附录给出全双工与直接工具调用或后端委托的逐块轨迹、评测数据集与指标、交互传输和工具实验设置、推理优化及 OmniLab 物理测试台。测试台用控制电脑、网络模拟器、防摩尔纹显示屏、人体模型扬声器、外置麦克风和两部手机同步录音；附录还列出 46,455 块回溯重放与训练、推理表的数据条件。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.45903v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 Full-Duplex-Bench v1 将平均轮次时延由 1.87 s 降至 0.82 s，并在 8 个视频理解基准的 7 个上优于 Qwen3-Omni，在线模型综合位置靠前。

- 核心优势：给出 500 ms 分块、TAIL 交错和 Duplex-STL 配额与打断监督等可核对机制，并与原生工具调用和 OmniBus 传输协同。

- 核心优势：Full-Duplex-Bench v3 报告 69.0% Pass@1，OmniMMI-PA 召回率由 40% 提升至 72%，并在多个公开视频与交互基准上给出具体数字。

- 主要短板：未提供可核对的单项消融，500 ms 分块、训练数据、工具、记忆和传输同时变化，性能增益不能归因到单个组件。

- 主要短板：在线视频评测本文按 2 fps、前代和基线按 1 fps，且端到端 1.824 s 未优于 1.802 s 并排除失败试验，公平性与选择偏差存疑。

- 主要短板：未给主观听音、置信区间或显著性检验；传输上 AoI 降低伴随 PSNR 明显下降，且相对离线强模型并非全面领先。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
