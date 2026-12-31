---
title: "GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction"
date: 2026-12-30
draft: false
tags: [音视频生成, 知识蒸馏, 注意力机制, 实时处理, 音视频]
categories: [论文速递]
description: "论文以可增量更新的多模态参考序列连接视觉语言模型规划器与 33B 因果声画渲染器，用分段评分、四步蒸馏和多 GPU 流水线统一七类交互任务，但最强实时数字只覆盖关闭音频去噪的视频路径，多数质量结论来自自动与模型评审而非人工听测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45408"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从多轮意图到四步声画流：GWM-Elysium-v1 的规划与实时渲染"
paper_digest_original_title: "GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45408v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45408v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45408v1.pdf"
paper_digest_version_manifest_sha256: "cb026d9ca3239114a72f60672967b09eda7dee049eb6fde6582c398bac7fa75e"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.7
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "论文以可增量更新的多模态参考序列连接视觉语言模型规划器与 33B 因果声画渲染器，用分段评分、四步蒸馏和多 GPU 流水线统一七类交互任务，但最强实时数字只覆盖关闭音频去噪的视频路径，多数质量结论来自自动与模型评审而非人工听测。"
paper_digest_reader_sections: [{"heading":"实时世界模型为何不能沿用整段双向生成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"规划器、参考序列与共享因果渲染器构成统一闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多轮记忆只改动受影响条件，并保住先前主体绑定","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"17 帧一块如何编码条件、执行因果去噪并复用历史","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"从双向教师到自生成轨迹：四阶段训练与跨指令评分","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"六项基准的领先项、未胜出指标与实时性代价","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"分段评分与步内噪声匹配分别改善接缝和音频，但代价不同","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"实时可比性有明确边界，复现还需补足未披露项","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dianyi Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Leheyi De"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shu Yao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wenhan Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wenhao Fan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiangzhao Hao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaotian Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhiyue Zhao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhongyao Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zongbao Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bo Peng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chaofan Ma"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Gengxiong Zhuang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ji Zhao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junshu Pan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qian Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xianghao Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuehai Bai"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yan Hu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuanyang Yin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuhan Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ziyang Chu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zongyang Qiu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Huipeng Deng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bin Fu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qiaosheng Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kaipeng Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tong Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yu Qiao"}]
paper_digest_abstract_sha256: "26ae2f9bbbf6de40f2cf09f4dd3ffb12c353ce27ab15744ae7f271995ef16303"
paper_digest_sidecars: {"citation.bib":{"sha256":"5dd4ccb243653b0aad998b9ce6dcfa3d26563662560175502159548ff7dbaa9c","url":"/audio-research-portal/client/papers/2026-12-30/2612-45408/citation.bib"},"citation.json":{"sha256":"8b759e70c3c831f86b74cead9df9c2b71c91aa472a11b26240ed172e714f5167","url":"/audio-research-portal/client/papers/2026-12-30/2612-45408/citation.json"},"citation.ris":{"sha256":"1e1647ce873afbec91acf9b15745c6ee9cd9ebeb727f7a1e2fa23b85be3392c0","url":"/audio-research-portal/client/papers/2026-12-30/2612-45408/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"111b35fe22096cae3a9330515f1a52896e9b60be1a7ccaf7aea47076a4748ea7","url":"/audio-research-portal/client/papers/2026-12-30/2612-45408/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c35c7047f88f247f1ef75fc65c8f04ee6e4c9ce999680f124791ca83d95cd9a2"
paper_digest_api_reader_plan_sha256: "fff4fa5b633efde96e27a5ac0c69bb2f3805a505cec2f7a4e3f329134b71d7a6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "04944bc80e99b4bc88e670b5fd4f366ba1cc31c640f4a7b47b3a4d6018efd531"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "482466f2b380e1a90fcc6191270c8dde7e894c817c390d12c7996d3bbda902fc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a587156e6f3b8f2e887d3023b6311a071b7d96d8eb6bebc8ad6ee2b8a6fe212c"
paper_digest_api_reader_author_count: 29
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4ae8f6fcaca0b7a9581192cbcf3278f50772586207e643daf3cc9dd54cb464f3"
paper_digest_api_reader_resource_count: 11
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从多轮意图到四步声画流：GWM-Elysium-v1 的规划与实时渲染

> 英文题目：*[GWM-Elysium-v1: Towards Agent-Driven World Models for Real-Time Omni Streaming Interaction](https://arxiv.org/abs/2612.45408v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.7/10** | 创新 7.7/10 | 技术严谨 7.3/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 7.9/10 | 开源 6.0/10 | 可复现 5.3/10 | 工程/实践 7.8/10


## 👥 作者与机构

- Dianyi Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Leheyi De：机构信息未能从 arXiv PDF 文本可靠映射
- Shu Yao：机构信息未能从 arXiv PDF 文本可靠映射
- Wenhan Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Wenhao Fan：机构信息未能从 arXiv PDF 文本可靠映射
- Xiangzhao Hao：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaotian Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Zhiyue Zhao：机构信息未能从 arXiv PDF 文本可靠映射
- Zhongyao Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Zongbao Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Bo Peng：机构信息未能从 arXiv PDF 文本可靠映射
- Chaofan Ma：机构信息未能从 arXiv PDF 文本可靠映射
- Gengxiong Zhuang：机构信息未能从 arXiv PDF 文本可靠映射
- Ji Zhao：机构信息未能从 arXiv PDF 文本可靠映射
- Junshu Pan：机构信息未能从 arXiv PDF 文本可靠映射
- Qian Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Xianghao Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Xuehai Bai：机构信息未能从 arXiv PDF 文本可靠映射
- Yan Hu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuanyang Yin：机构信息未能从 arXiv PDF 文本可靠映射
- Yuhan Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Ziyang Chu：机构信息未能从 arXiv PDF 文本可靠映射
- Zongyang Qiu：机构信息未能从 arXiv PDF 文本可靠映射
- Huipeng Deng：机构信息未能从 arXiv PDF 文本可靠映射
- Bin Fu：机构信息未能从 arXiv PDF 文本可靠映射
- Qiaosheng Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Kaipeng Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Tong Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Yu Qiao：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 交互世界模型的输入包括文本、参考图像、首帧、源视频或几何控制视频，输出规格为连续 24 fps 的 720p 视频与同步立体声音频。若沿用整段双向注意力，流式生成会看到未来帧；跨轮约束若只写在指令里，后续请求容易丢失主体身份或场景布局；把双向模型压成少步自回归后，误差会沿历史累积，并在指令切换的块边界产生可见跳变。论文要解决的是让高层计划、持续状态和因果渲染在同一控制协议下工作。

**核心思路与方法架构：** 相对单纯扩展现有音视频扩散模型，论文把改动落在“状态化多模态参考序列”和共享的 33B 因果音视频扩散 Transformer（DiT）上。Omni Planner 只改写受当前请求影响的主体绑定、目标、保留项和参考媒体，再把完整序列交给渲染器；渲染器以 17 帧、对应 708.3 ms 的块为单位联合生成 720p 视频与同步立体声音频潜变量，块内双向，块间只读最近 7 个干净块。语义条件由 Qwen3-VL 编码，视觉外观与几何由 3D VAE 进入共享潜空间；分段键值缓存和滑动位置编码让参考更新或新事件无需重建全部历史，稳态每块用 4 步去噪。训练依次经过双向多任务教师、因果教师强迫、多事件交错，以及结合自梯度强迫（SGF）与分布匹配蒸馏（DMD）的短时程和长时程阶段；训练后段用自生成历史暴露误差传播，推理时历史块也由学生自己的估计写入。

**关键实验与核心代价：** 在 StreamAV-Bench 交互赛道 11 个维度中，GWM-Elysium-v1 领先 8 个；其视觉更新达成率为 0.714，约为 TaoMate-HD-preview 的 0.284 的 2.5 倍；对已达成的更新，视频和音频响应时间分别为 4.238 s 和 2.350 s。Physics-IQ Verified 上，它在四次运行中得 39.58 ± 0.29 分，比 MiniMax-H3-33B 高 4.96 分、比 Pika-H3-33B 高 4.73 分。关键消融采用四步生成并比较评分协议：段对齐评分加切换前帧把会话级内容执行率（CER）从固定窗口的 0.53 提到 0.68，并把接缝断裂率（SBR）从 0.175 降到 0.006。最显著代价是实时开销：在 2 个 H200 节点、1344×768、八上下文块、四步稳态且关闭音频去噪的纯视频通路条件下，流水线中位时间 T 为 442.3 ms，对 24 fps 的 708.3 ms 播放预算为 1.60× 余量，但客户端中位时延 L 为 927.2 ms。

**适用边界与深读导览：** 空间部署依赖预渲染的 3DGS（三维高斯泼溅）与固定相机条件；用户原地转头时可用旋转重投影并混合视频边缘，离开视点后视频淡出并恢复六自由度（6-DoF）导航，但所给证据未展示随视角变化的新视角生成、空间音频或全双工打断。系统只在块边界响应新指令，音频结果主要来自自动指标与模型评判，所给证据未含人工听测；实时数字也对应纯视频通路和关闭音频去噪的稳态条件，不能外推到含音频生成或非稳态场景。深读时应重点核查统一参考序列如何约束因果信息流、少步蒸馏在指令切换处的机制，以及“实时”数字在纯视频、稳态与客户端时延之间的边界。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/OpenGWM/GWM-Elysium> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/OpenGWM/GWM-Elysium-v1> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 演示资源：<https://opengwm.github.io/GWM-Elysium-v1> → <https://opengwm.github.io/GWM-Elysium-v1/> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/Qwen/Qwen4-35B-A3B> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/Qwen/Qwen3.6-27B> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/Qwen/Qwen3.8-27B> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/nv-tlabs/vipe> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/facebook/sam3> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/facebook/sam2.1-hiera-large> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/LAION-AI/aesthetic-predictor> — 链接可访问（HTTP 200）

- 第三方资源：<https://github.com/showlab/Kiwi-Edit> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 实时世界模型为何不能沿用整段双向生成

交互式世界模型需要在用户探索三维场景、引入参考角色、修改环境并与角色对话的过程中，持续预测环境如何变化。一次请求中的外观或布局约束会在后续回合继续生效，即使新指令没有再次提到；规划器需识别仍有效的旧约束，并把新动作与正在进行的运动、声音和说话协调起来，最终输出连续的 720p 视频与同步立体声。

这里交织着四类约束。规划器把回合级指令与持续存在的主体参考、逐帧视觉输入合成为可执行控制；因果关系贯穿参考编码和声画联合去噪，使每个块只依据当前信息和过去信息计算，防止未来源泄漏；长序列在指令切换处保持运动连续，并抑制自回归漂移；时延则分为两种尺度，视频需要跟住 24 fps 下每块 17 帧、约 708.3 ms 的播放预算，头显中的转头响应则要在相邻块之间完成。

双向扩散模型对整段片段做注意力，质量基础较强，但实时流要求每块在未来观测到来前生成。已有因果编辑、相机控制、代理渲染与智能体修改模拟的路线各自覆盖部分任务，其条件常由调用者每次提供。为把多轮意图、持久参考和统一渲染器连接起来，本文让规划器维护一份可增量修改的世界状态，并让同一个因果渲染器读取这份状态。

### 规划器、参考序列与共享因果渲染器构成统一闭环

GWM-Elysium-v1 将高层意图与细粒度生成分开。全模态规划器（Omni Planner）是视觉语言模型智能体，读取用户指令、图像或视频、语音转写、最新渲染帧和可选的三维高斯场景视角，维护意图、状态与交互记忆；它输出更新后的控制表示，像素由渲染器生成。流式渲染器（Omni Streaming Renderer）是 33B 的声画扩散 Transformer（DiT），基于 MiniMax-H3 改造，按块因果地联合生成 720p 视频与同步立体声。

文章的数据流是：多模态输入与用户反馈进入规划器，中间的参考序列构成统一控制接口，渲染器把连续声画交给应用。

![原论文 Figure 4：Overview of GWM-Elysium-v1 architecture.](/audio-research-portal/images/papers/2612.45408/figure-2-c848deb66ab45cd8.png)

*论文图 2：规划器把多模态输入写入参考序列，统一 DiT 渲染器按块生成声画，并把用户反馈接回下一轮（原论文 Figure 4）。*

图中下方规划器把意图、状态、记忆合成为结构化文本、参考图、首帧、RGB 视频、姿态、深度、语义与代理等条件；上方同一 DiT 覆盖文本生成、图像加文本生成、实时编辑、参考生成与编辑、对话头像、空间视频渲染和代理渲染，各任务共享这套生成能力。右侧应用产生的语音、动作与控制再回到规划器，形成下一轮反馈。

参考序列写作 \(R_t=(P_t,I_t,F_t,V_t,S_t)\)。其中 \(P_t\) 是结构化文本，完整形态含主体定义、目标摘要、保留分析、逐镜头动作与对白、整体环境声和非叙事音乐；\(I_t\) 是按主体索引的参考图，提供跨块身份、外观与风格引导，并在条件编码阶段与结构化文本融合；\(F_t\) 是锚定首帧；\(V_t\) 是编辑所需的源 RGB 视频；\(S_t\) 是动作、空间或几何代理。不同任务按需取用条件，例如对话头像采用文本加参考图或首帧，代理渲染采用文本加代理视频及可选首帧。

规划器在回合 \(t\) 只给出增量计划 \(\Delta_t\)，组合函数将 \(\Delta_t\) 并入上一份序列并保留未受影响的条目。若请求保持渲染目标与生效条件，\(\Delta_t\) 为空，旧序列继续使用；发生更新时，渲染器在下一块边界切换，复用已缓存的声画历史，已经输出的块保持不变。相对双向 MiniMax-H3，论文保留声画主干，并加入块级因果注意力、只看七个先前干净块的滑窗、四步去噪、分段键值缓存以及规划器与实时服务；这些改动共同支撑跨任务复用。

### 多轮记忆只改动受影响条件，并保住先前主体绑定

回合 \(t\) 的用户输入 \(x_t\) 可包含语音、文字、图像或视频；语音先由轻量自动语音识别转写，空间交互时还可附带从当前相机姿态渲染的三维高斯视图。规划器读取 \(x_t\)、上一轮渲染帧 \(o_{t-1}\)、旧参考序列 \(R_{t-1}\) 和交互记忆 \(m_{t-1}\)，输出关于目标、效果、时机及新参考的更新计划；记忆记录每个主体对应的持续视觉参考，以及最近指令对它的修改。

文章用一个 3 轮头像示例说明增量维护：第一轮选择头像，第二轮加眼镜，第三轮再加帽子，眼镜参考在第三轮继续沿用。

![原论文 Figure 5：The Omni Planner pipeline and multi-turn reference binding.](/audio-research-portal/images/papers/2612.45408/figure-3-1b2c6faf4d3b66e4.png)

*论文图 3：三轮头像绑定逐次加入身份、眼镜和帽子，后续块保留旧条件并复用最新参考序列（原论文 Figure 5）。*

图中 3 轮分别写入身份、眼镜和帽子参考；第三轮执行保留眼镜再加帽子，随后没有新指令的一个块直接复用第三份序列。上方流程显示，已渲染帧沿虚线回到下一轮，组合步骤把变化项并入旧序列，使长期约束在提示词缩短后仍可追踪。

这套接口也约束生成语义。对话头像中，增量计划指定头像回复与伴随动作的结构化文本，渲染器据此同时生成语音和动作；交错式实时编辑把新编辑与仍适用的旧编辑合并，并继续用源视频约束运动；主体可被指定为保持身份、迁移属性或替换对象，替换时还需定位源视频中的原对象。单轮或离线使用由独立条件规划器覆盖 6 种底层输入模式，多轮头像与实时空间渲染复用同一批条件原语。

控制序列在存储上按角色和时间范围区分条件，并随采样保存准确时间戳、帧索引和同步流偏移；流式样本的块边界决定每个时刻可用的参考。实时视频流可以在同一计划下继续送入新帧。原文披露的参数范围止于这些接口信息，语义编码器的隐藏维度、规划器参数规模与完整提示模板字段长度仍为空缺。

### 17 帧一块如何编码条件、执行因果去噪并复用历史

#### 用 1 秒、24 fps 的 1344×768 片段追踪张量

设目标为 1 秒、24 fps、1344×768 的带参考声画流；StreamAV-Bench 的评测波形口径为 48 kHz 立体声，模型内部音频潜序列的时间率为 40 Hz，两者属于不同层级。目标需 \(N=24\) 帧，按每块 17 帧得到 \(k=\lceil N/17\rceil=2\) 块；推理请求 \(A(N)=5+17k=39\) 帧，解码 \(17k=34\) 帧后保留前 24 帧，第二块多出的 10 帧丢弃。

规划器先产出 \(R_t\)。设 \(B_t\) 含参考图与首帧，文本首指令为 \(P_0\)，事件指令为 \(P_e\)。冻结的 Qwen3-VL 编码器把 \(P_0\) 与 \(B_t\) 变成全局语义特征 \(G_0\)，把每个新视频区间单独编码成 \(G_k\)，并取事件提示后缀得到 \(E_e\)；三维变分自编码器把 \(B_t\) 与所选源或代理流编成视觉潜变量 \(D_0,D_k\)。文本进入语义分支，视觉输入同时进入语义分支与潜变量分支。1344×768 经 16 倍空间下采样和 1×2×2 分块后，每个潜帧有 42×24 个位置，每块 5 个潜帧合 5,040 个视频词元位置；注意力共 56 个头，语义维度与音频词元数在原文中留空。

每声道 40 Hz 音频潜序列在第 \(k\) 块覆盖区间 \([b_{k-1},b_k)\)，其中 \(b_k=\lceil 40\cdot 17k/24\rceil\)。对这个 1 秒样本，第一块覆盖 29 个音频潜时刻，第二块覆盖 28 个，共 57 个；解码结果对应 34 个视频帧，最终 1 秒播放对尾部音频的裁剪方式原文未说明。每块的有效条件拼成全局语义与潜变量、当前事件提示、当前源语义与潜变量的联合序列。任务含源 RGB 视频或代理视频时，它与目标从同一开始时间按 24 fps 取同样帧数。

生成时，当前块的有噪视频与音频词元记作 \(N_k\)，过去已经提交的干净声画块记作 \(H\)。同一块内视频与音频双向互看；跨块时当前块读取当前条件以及至多七个先前干净块，当前块的干净副本与未来块按掩码隐藏。全局词元只在全局条件内互看，当前源条件读取当前与更早源区间；语义精炼器与 DiT 执行同一限制，以阻断未来源帧经条件路径进入。当前块加七个历史块构成八块滑窗，17 帧一块时直接可见至多 119 个历史帧，约 4.96 s 声画。

#### 分段键值缓存与四步流式推理

分段键值缓存把这套可见性落实为可复用的存储布局，使每个去噪步直接复用条件与历史键值。

![原论文 Figure 8：Segmented KV cache for an eight-chunk window.](/audio-research-portal/images/papers/2612.45408/figure-5-d95ea9ad476e0297.png)

*论文图 5：八块滑窗的键值缓存按全局前缀、活动事件、当前源与干净历史分段装配（原论文 Figure 8）。*

图中全局前缀保留至少 4,096 个语义位置与 4 个右对齐视觉槽，活动事件后缀、当前源与干净历史各占独立缓存段，历史最多七块。全局键与事件键保存旋转前坐标，按照 \(\Delta r=r_{\ell_k}-r_1\) 平移；活动事件尾词元排在 \(\max\{r_{s_e},r_{\ell_k}\}\) 之前；历史键保留旋转后坐标。50 层键值每块装配一次并跨四步复用；事件后缀含 20–60 个词元，在关闭音频去噪时约需 60 ms 预填。

缓存布局支持在块边界原地替换 1 至 4 张参考图或修改首指令，历史缓存保持完整；训练时参考图可达 1 至 9 张，运行时切换超过 4 张需新开会话。对没有源视频的文本或图像生成，新事件只替换活动指令后缀，并复用视觉语言模型前缀缓存。四步去噪从独立高斯噪声开始，按共享的 \(u\) 网格由 1 向 0 走；每一步预测干净端点，再加入下一档噪声，最终估计写入历史并进入流。第一块用 8 步，之后稳态每块 4 步。实时流采用轻量 TAEH3 解码，离线导出可使用原生因果三维变分自编码器；音频与视频在每块联合去噪。

### 从双向教师到自生成轨迹：四阶段训练与跨指令评分

#### 数据标注与四个训练阶段

训练前把目标视频与推理时可得条件配对：生成任务占记录 57.0%，带源或控制时序的任务占 43.0%，48.3% 的目标含音轨，其余提供视觉监督。视频目标保持 24 fps，与目标偏差超过 0.5 fps 的素材重采样或丢弃；跨越镜头切换的窗口被拆开，窗口取 \(17n+5\) 帧且 \(n\) 为正整数，最短 22 帧。音频检查采样率、声道布局并拒绝削波，同时区分无音轨与有效录音中的静音；无音轨片段只提供视觉监督。语音识别估计每位说话人的发声时段，完成“谁在何时说话” 的分离标注，并在关联明确时结合画面把话语绑定到可见人物。

第一阶段在多任务数据上训练双向教师。它以 MiniMax-H3 为底，在注意力和前馈投影上加共享低秩适配器（LoRA），并用声画耦合的条件流匹配训练：每个片段抽共享 \(u\)，视频位移参数 12、音频位移参数 3，噪声水平按模态变换；时间变量 \(\tau_m\) 朝干净数据增大，速度目标为干净潜变量减高斯噪声，无音轨片段只计算视频损失。单遍引导训练用带与不带文本指令的预测构造均方误差，并对无条件支路停梯度；评分学生时只需条件支路。

第二阶段做块级因果教师强制。每个声画块同时保留干净副本作历史、提供有噪副本作目标；当前有噪块读取至多七个先前干净块，自己的干净副本与未来块按掩码隐藏；所有有噪副本共用一个 \(u\)，仅这些副本计入速度损失。冻结的 Qwen 侧特征在因果训练与推理时使用常数时间步 0，使四步去噪可以复用条件键值。第三阶段混入指令随时间改变的声画序列：相邻片段与波形在相同边界连接，指令变化在最近块边界生效，新后缀替换旧后缀，首指令与全局参考持续可见，干净历史把切换前的姿势和声音带过边界；损失覆盖切换两侧，音频微调时继续使用条件引导，视频引导系数取 1。

第四阶段让学生沿自生成轨迹训练，并接入冻结双向教师与从同权重初始化的辅助分数模型。学生从独立高斯噪声按 \((u_0,\ldots,u_4)=(1,5/7,3/7,1/7,0)\) 做四步；每块保存某一步的输入，无梯度跑完四步，并把最终估计写入历史。随后只对抽样的一步，在停梯度历史键值上重算并开启梯度回放，使后块损失能够改变前块编码方式，同时把梯度截在前块生成过程之外。辅助分数模型先在独立轨迹上学习速度并预热，之后每次学生更新配五次辅助模型更新；投影分布匹配分别处理视频和音频，双声道音频联合处理。训练时向干净潜变量加噪，\(\tau_m\) 沿 \(u\) 增大而靠近干净数据；采样时从噪声出发沿 \(u\) 网格走向干净端点，二者对应同一扩散桥的两端。

#### 跨指令切换时让评分器看到切换前最后帧

若固定的八块评分窗跨两条指令，教师和辅助分数模型会把新指令作用到切换前动作。文章改为对每个多事件轨迹只抽一个落在单一指令下的区段评分：开头段保留原提示和首帧；后续段由学生解码出切换前的最后生成帧，把它与新指令一起作为评分器的首帧条件，学生本身继续保留自己的声画历史。评分噪声时刻从被回放步实际经过的区间内抽取，并严格满足 \(0.02<\sigma_v(s)<0.99\)；取到 0.02 或 0.99 的边界值时不进入该区间。视频与音频共享同一个 \(s\) 抽样，各有独立高斯噪声，只有末端步可能抽到 \(s<1/7\)。

具体地，这一数据流可用指令在第五块切换的八块学生轨迹直观看清。

![原论文 Figure 10：Scoring an event after an instruction change.](/audio-research-portal/images/papers/2612.45408/figure-6-b8be32c26daf0563.png)

*论文图 6：新指令在第五块生效时，以第四块最后生成帧作首帧条件，只评分第五至第八块（原论文 Figure 10）。*

图中前四块沿旧指令生成，第五至第八块换用新指令；第四块最后视频帧经解码后成为教师和辅助分数模型的新首帧条件，学生仍从自己的前四块历史继续。评分器只重放并重新加噪第五至第八块，使新指令与切换前动作分开，并让每个评分窗对应单一指令。

### 六项基准的领先项、未胜出指标与实时性代价

#### 评测范围、基线与公平性前提

实验覆盖五类任务、六个基准。为看清可比模型，原文先按模型族与任务范围分组；下表编译其完整分组表。

| Model family | Models | Task scope |
| --- | --- | --- |
| General-purpose models (6) |  |  |
| Commercial systems | Wan 3.0 [60], Seedance 2.5 [61] | All except Text-to-AV |
| generation (streaming) |  |  |
| Bidirectional omni AV | MiniMax-H3-33B [3] | All except Text-to-AV |
|  | Pika-H3-33B [62] | generation (streaming) |
|  | LynnReal-Omni 2.0 [4] |  |
| Bidirectional omni video | OmniWeaving-8.3B [5] | All except Text-to-AV |
| generation (streaming) |  |  |
| Specialist models (9) |  |  |
| Causal streaming | JoyAI-Video-Edit-16B [6] | Live video editing, |
| video editors | Vidu S3 Editing Pro + Director [12] | reference-guided editing |
| Bidirectional video editors | Bernini-R-14B [63] | Live video editing, |
|  | Wan2.1-VACE-14B [23] | reference-guided editing |
| Causal streaming | SolarRenderer-33B [8] | Proxy video rendering |
| proxy renderers | StreamRender-H3-33B [10] |  |
|  | CWM 2.0 [9] |  |
| Causal streaming | TaoMate-HD-preview [58] | Text-to-AV generation |
| AV generators | TaoMate-H3 (3-Step LoRA) [59] | (streaming) |
| Agent-driven causal | GWM-Elysium-v1 (ours) | All five tasks |
| streaming omni AV |  |  |

分组表显示，通用模型覆盖的任务范围各异，四类专门编辑器、代理渲染器与流式声画生成器各自覆盖部分任务；GWM-Elysium-v1 在表中覆盖全部五类任务。比较时同时核对任务范围、步数和分辨率，并只在任务范围可比的模型之间排序。

评测数据规模分别为 OpenVE-Bench 308 个编辑、RefVIE-Bench 120 个（主体 80、背景 40）、WorldDraft 48×9 个条件、SolarRenderer-Bench 泛化集 208 个、Physics-IQ Verified 66 个实验×3 视角×4 随机种子，以及 StreamAV-Bench 交互轨道 160 条 180 s 流、800 次中途更新。GWM 推理首块 8 步、后续 4 步，音频位移 3、末步尺度 0.5，只使用条件预测；基线按各自原生步数和分辨率运行。五个编辑、代理与物理基准的评估副本缩放到 1344×768 或 768×1344，StreamAV 在原生分辨率直接评。提示适配由 Gemini 3.8 Flash 用于 GWM 与部分基线，覆盖范围按各自配置确定；无种子控制的接口每重复一次算一次请求。给定评测结果采用模型评审与自动指标两类口径。

下面把正文明确报告的主结果和关键对照压成一张精简表；本精简表的范围限于正文报告的主结果与关键对照，完整模型和列见原文表 3 至表 8。

| 基准 | GWM-Elysium-v1 | 原文对照 | 口径说明 |
| --- | --- | --- | --- |
| OpenVE-Bench | 3.66 | 比 LynnReal-Omni 2.0 Flash 高 0.40 分，比 JoyAI-Video-Edit-16B 高 0.06 分 | 开源模型第一、总第三 |
| RefVIE-Bench | 4.68 | LynnReal-Omni 2.0 Flash 4.32；Bernini-R-14B 4.31；背景导向 4.24 对 Seedance 2.5 3.78 | 主体与背景按样本数合并 |
| WorldDraft | 67.44 | 比 Seedance 2.5 高 2.71 分，比 Wan 3.0 高 4.08 分 | 十模型总体第一 |
| SolarRenderer 泛化集 | 1359.69 Elo | MiniMax-H3-33B 1346.27、Wan 3.0 1333.08、Seedance 2.5 1329.92 | 总体偏好 Elo |
| Physics-IQ Verified | 39.58 ± 0.29 | 比 MiniMax-H3-33B 高 4.96 分，比 Pika-H3-33B 高 4.73 分 | 四个种子，只评视觉，总第二 |
| StreamAV-Bench 交互 | 11 项中 8 项领先 | 视觉更新实现率 0.714 对 0.284；音频 0.689 对 0.396 与 0.590；时延 4.238 s 与 2.350 s | TaoMate 用原始提示，GWM 用结构化条件 |

逐项看，GWM 在若干基准领先，同时有明确的分项差距。OpenVE 总分低于 Wan 3.0 的 4.22 与 Seedance 2.5 的 3.81，位于原文评估的开源模型首位和总第三；RefVIE 的主体平均 4.90 略低于 Seedance 2.5 的 4.91，总体 4.68 来自主体 80 题与背景 40 题按题数合并，计算为 \((80\times\text{主体}+40\times\text{背景})/120\)，两组子集的权重由题数决定。WorldDraft 总体 67.44 领先，其中保持项 66.02 低于 CWM 2.0 的 66.38，实现项 78.40 低于 LynnReal 的 82.64，视觉质量与持续性也各有更强对手。

SolarRenderer 的视觉质量 1329.21 低于 MiniMax 的 1345.87，结构 1095.68 也非最高；Physics-IQ 的 39.58 ± 0.29 居第二，低于 Seedance 的 39.93 ± 0.81，这里的 ± 表示 4 个随机种子的样本标准差。StreamAV 在更新边界视觉连续性、音频连续性和音频状态保持三项居第二，8/11 表示 11 个维度中的领先计数；TaoMate 基线的更新实现率较低，可能反映更保守的中途更新，这三项连续性仍需结合执行率解读。OpenVE 的总体是 5 个类别均值的非加权平均，RefVIE 按题数合并，StreamAV 按维度计数，三者采用不同汇总口径。

#### 每块预算、服务流水线与音画代价

实时预算由 24 fps 播放决定：17 帧块提供 \(B=17/24\ \mathrm{s}\simeq708.3\ \mathrm{ms}\)。论文用块中位流水线时间 \(T\) 取主机准备、DiT 工作进程以及从派发到汇聚解包的主机调用三者最大值的块中位数；输出解码与下一块重叠，计入客户端时延 \(L\)，与 \(T\) 分列。下表只列正文能对齐的几组，条件默认 1344×768、八块上下文、稳态四步、选择性 FP8、块融合和预计算自适应层归一化表；其余争用与会话行见原文完整表 11。

| 配置 | 块中位流水线时间 | 相对 708.3 ms 预算余量 | 中位客户端时延 | 限制 |
| --- | --- | --- | --- | --- |
| 双节点，编译原生源编码，TAEH3 输出，四步 | 442.3 ms | 1.60× | 927.2 ms | 视频路径，音频去噪关闭 |
| 单节点，编译原生源编码，四步 | 663.4 ms | 1.07× | 该句未列 | 由 DiT 662.0 ms 主导 |
| 双节点，两步调度 | 278.7 ms | 2.54× | 原文未列 | 仅时延研究，未评估视觉质量 |

最小时延一行来自仅测时延的研究，该研究的视觉质量留待另行评估；采用 TAEH3 源编码和两步调度后，\(T\) 降到 278.7 ms。稳态双节点编译后 \(T\) 为 442.3 ms，相对 708.3 ms 预算有 1.60× 余量；客户端 \(L\) 为 927.2 ms，高于 708.3 ms 的块时长，它衡量从发送该块最后输入帧到收到解码输出的往返，与头显转头时延属于不同环节。单节点 663.4 ms 已接近预算，双节点未编译为 571.6 ms；继续编译并优化输出后，\(T\) 降 22.6%、\(L\) 降 10.3%。

时延瓶颈随配置转移：单节点由 DiT 主导；双节点时主机编码分立，瓶颈转到源编码。编译后源编码从 571.3 ms 降到 441.8 ms，解码加传输从 45.1 ms 降到 32.9 ms，其中设备到主机传输从 28.0 ms 降到 15.2 ms。只测时延的研究里，编译原生源编码下将去噪从四步减至两步，DiT 从 344.8 ms 降到 241.8 ms，流水线几乎不变（442.5 ms 对 443.8 ms），因为源编码限速；源块改用 TAEH3 后，源编码 13.3 ms、四步 \(T\) 为 350.0 ms（2.02×），两步再降到 278.7 ms（2.54×），对应视觉质量未纳入该研究。

离线导出原生因果三维变分自编码器单块解码中位 746.1 ms（单节点）或 609.4 ms（双节点）；单节点 746.1 ms 超过 708.3 ms 播放预算，双节点 609.4 ms 低于预算，因此实时路径采用 TAEH3。158 帧离线剪辑的总实际耗时为 12.64 s 或 9.93 s，双节点 TAEH3 降到 5.82 s。相对原生解码，图化 TAEH3 输出为 31.28 dB 峰值信噪比（PSNR）；优化与未优化双节点配置互比为 27.95 dB PSNR 和 0.904 结构相似度（SSIM），这些指标衡量解码替代的保真差距，与生成内容相对真值的质量分开理解。

并发也会侵蚀预算：文本视觉编码器与原生三维变分编码器共享一块主机 GPU（图形处理器）时慢 3.7×，与原生解码共享时慢 2.2×；源编码器旁并发三维高斯泼溅（3DGS）栅格时到 763–841 ms，而参考为 577.0 ms，超过 708.3 ms，因此空间混合部署把一块 GPU 专给 3DGS。缓存图把 736×1280 会话就绪从 3,465 ms 降到 213.5 ms，四参考更新从 1,063 ms 降到 562 ms，事件后缀 20–60 词元约 60 ms；序列并行度 14 时每个 DiT 工作进程分配 34.6 GiB 显存，序列并行度 7 时为 45.7 GiB，释放自适应层归一化投影后每进程省 24.2 GiB。

服务块把六个线性投影量化为 FP8，并按查询尾波拆分注意力；自动调优的保留条件为最大绝对误差至多 \(10^{-2}\)，且运行时间严格低于未切分版本的 97%，耗时恰好为 97% 时维持原实现。独立 H200 内核测试中，尾波切分把两类目标注意力耗时分别降低 28.6%（469 μs 到 335 μs）与 16.6%（661 μs 到 551 μs）。

### 分段评分与步内噪声匹配分别改善接缝和音频，但代价不同

#### 音频评分区间：参考相似度升，低频嗡声变差

论文先比较两种评分噪声时刻。两组使用相同任务顺序、投影分布匹配和四步去噪；全范围组让评分时刻独立于回放步，在 \(0.02<\sigma_v(s)<0.98\) 内均匀抽；步区间组把它限制在被回放步经过的 \((u_{h+1},u_h)\) 内。两组都在辅助分数模型预热后采用各自规则，且都早于把上界改为 0.99 的版本，因此评分时刻的总体分布及其与回放步的依赖同时变化。

在相同 64 个声画提示上，步区间采样在每个检查点都让 64 个提示中的 41–45 个更接近参考录音。到 100 次更新时，参考音频相似度平均增益为 0.0264，95% 置信区间 [0.0122,0.0408]；与文本提示的相似度增益为 0.0142，区间 [−0.0016,0.0296]。持续音噪声评分的点估计降 0.125，区间 [−0.359,0.109]；低频嗡声评分升 0.313，区间 [0.063,0.563]。原文还报告，音色噪声均值在每个检查点都更低，而低频嗡声在后三个检查点更高。

这里 CLAP（对比语言音频预训练）相似度与 Qwen3-Omni 的 0–2 评分都是自动代理指标，评价对象是音频表征与评分模型输出。0 表示没有，2 表示强。70 次更新时有一条无效评分，音色与嗡声两项余下 63 个配对提示，其余均值为 64 个；在 100 次更新时参考相似度提高的 45 个提示中，模型判定低频嗡声更强、更弱与不变分别为 14、8 与 23 个。因此参考相似度上升可与背景嗡声变强同时出现。

#### 跨指令蒸馏与接缝检测

交错蒸馏在相同 238 场多轮会话上比较 50 步教师强制、固定八块窗的四步学生、只按指令分段且缺少切换前帧的学生，以及把切换前最后帧给评分器的分段对齐学生。下表为原文完整的教师与四步对照矩阵。

| Method | Steps | CER | SBR | PVR |
| --- | --- | --- | --- | --- |
|  |  | ↑ | ↓ | ↑ |
| Teacher Forcing | 50 | 0.56 [0.53,0.59] | 0.029 | 0.54 |
| Fixed-window scoring (eight chunks) | 4 | 0.53 [0.50,0.57] | 0.175 | 0.42 |
| Segment-aligned scoring without the pre-switch frame | 4 | 0.60 [0.57,0.63] | 0.997 | 0.39 |
| Segment-aligned scoring with the pre-switch frame (ours) | 4 | 0.68 [0.65,0.71] | 0.006 | 0.63 |

固定窗学生的内容执行率为 0.53，低于 50 步教师的 0.56；只对齐指令把内容执行率升到 0.60，同时接缝断裂率从固定窗的 0.175 升到 0.997；补上切换前最后帧后，内容执行率 0.68、保留率 0.63、接缝断裂率 0.006，三项均优于其他四步学生，接缝率也低于 50 步教师的 0.029。这组对比在相同分段评分下隔离了是否提供切换前帧的差别；固定窗与分段评分还同时改变了评分覆盖长度，因此两部分变化分别对应不同因素。

指标口径影响解读。内容执行率由大语言模型评审读取指令、上一回合末帧与本回合 16 帧，统计动作回合里请求变化完成且末帧处于目标状态的比例，保持回合不计入分母。接缝断裂率在 64×64 灰度帧上取 \(c\in[e-1,e+5]\)：若 \(d[c]>1.56\max(d[c-1],d[c+1])\) 或 \(J[c]>1.56\max(J[c-2],J[c+2])\)，且触发差严格大于周围 ±12 帧中位数的 2 倍并至少达到 8 个灰度级，就记边界断裂；阈值处的“大于” 取严格形式，“至少 8” 包含 8。保留率是动作执行率与保持率的平均，其分母对保持回合只纳入前一动作成功的样本。

在 170 场核心集上，以 2 s 窗配对峰值帧差做判别，分段对齐加切换前帧相对固定窗的受试者工作特征曲线下面积（AUC）提高 0.101，95% 置信区间 [0.042,0.157]，原文报告 \(p<0.05\)。用 SigLIP-so400m 给每回合末帧对会话指令排序时，各变体把本回合指令排在第一位的准确率为 0.49–0.57，随机水平 0.274，原文明说两两差异未达统计显著。这里检索检验衡量末帧与指令的匹配排序；前面参考条件融合由生成器在条件编码与去噪阶段接收参考信息，二者处于不同评价环节。表中只有内容执行率给出置信区间，接缝率与保留率的点估计按原样报告。

### 实时可比性有明确边界，复现还需补足未披露项

#### 尚未达到的交互与空间边界

论文最有力的证据是同一因果渲染器在五类任务上相对双向基线的可迁移收益、分段评分对多轮接缝的明确改善，以及限定视频路径上每块 442.3 ms 对 708.3 ms 预算的余量。这些结论各有前提：质量分数多来自模型评审或自动评分；最强时延关闭音频去噪并只评路径时延；测试固定在特定分辨率与硬件配置。把这些结果外推到全双工语音、人耳听感或任意网络部署需要额外证据。

作者明确说明当前只在块边界应用控制更新，全双工同时感知、打断和重定向属于后续目标，规划器与渲染器也留待联合训练；下一步计划降低端到端生成时延、提升原生分辨率，并实现视角一致视频与随用户位置和朝向变化的空间音频。当前空间交互支持用户原地转头，用服务器与头显的双阶段旋转重投影以及周边三维高斯补边；事件结束或用户离开该视点时视频淡出并恢复 6 自由度导航，生成的动态事件从固定相机姿态出发，任意位姿的实时生成仍超出当前系统。

工程边界同样清楚：上下文让当前块直接读取七个过去干净块，17 帧一块时是 119 帧、约 4.96 s，更早内容依靠已提交历史与持久条件延续；运行时可原地更换 1 至 4 张参考图，超过 4 张需要新会话；单节点已接近预算，原生解码超过播放预算，实时采用 TAEH3 时接受约 31 dB PSNR 的保真折中；多数服务数据在关闭音频去噪时测得，音频去噪成本、真实端到端同步与网络抖动留待补充评估。音频消融还出现低频嗡声上升，人工听测可用于判断其可闻程度。

#### 复现所需条件与公开状态

复现前提中，训练数据总时长与样本总量、优化器、学习率、批大小、采样温度、语义编码器隐藏维度、训练硬件型号和耗时在所见正文与附录中未披露，相关数值保持空缺。评测还需保留自动评审模型、提示适配差异、种子规则、截取与缩放方式；SolarRenderer 比较中一次胜或平算胜，两序偏好相或两次平局算平，WorldDraft 只评前 5 秒并按 24 fps 取样，这些口径都会影响分数。

代码、权重与可直接运行系统需要分开判断。论文给出代码仓库、模型页和项目演示页；来源清单把代码仓库链接记为第三方资源且当前可访问，模型页与演示页也记为可访问。仓库资源归属为第三方，因此只能确认该链接可达，作者开源状态仍需另行核对。模型页面在资源核查中显示含权重文件（.safetensors）且可访问；许可及完整系统能否按说明直接运行，给定材料没有说明。即使资源可下载，也仍需外部视觉语言模型、三维高斯泼溅、TAEH3 解码器、评审模型与多 GPU 环境，复现成本还需计入这些组件。

论文还给出演示页，可用于对照试听同一输入下本文与表中流式或双向基线的语音清晰度、动作发生时机和块边界接缝。页面演示提供样例观察，统计结论以受控的 238 场会话与 160 条流结果为准；页面展示与受控统计各自回答不同问题。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频目标 24 fps，只有帧率偏差 &gt;0.5 fps 才重采样或丢弃；不受镜头切换影响的采样窗为 17n+5 帧（n 为正整数），最短 22 帧。渲染器每块 17 个像素帧、5 个变分自编码器潜帧；音频为 40 Hz 潜序列，按累计取整边界分块。评测音频为 48 kHz 立体声，输出为 720p 声画与 24 fps。八块滑窗含当前块与最多七个历史块，直接可见约 4.96 s，单块播放预算 708.3 ms。
- **训练与评测数据**：训练设定分六类：文本生成、首帧加文本生成、实时编辑、参考生成、代理渲染与参考编辑；生成类占 57.0% 记录，带时序输入占 43.0%，48.3% 的目标含音轨，其余仅视觉监督，并区分无音轨与有效录音中的静音。正文未披露总样本数与总时长。评测含 OpenVE 308、RefVIE 120、WorldDraft 48×9、SolarRenderer 泛化集 208、Physics-IQ 66×3×4 种子、StreamAV 160 条三分钟流。
- **算力与训练耗时**：训练硬件型号、卡数与训练耗时未披露，仅致谢提供计算资源。推理评测在 2 个 NVIDIA H200 节点上进行，分辨率 1344×768；单节点用 1 个主机 GPU 与序列并行度 7，双节点用 2 个主机 GPU 与序列并行度 14，并连接 InfiniBand。混合三维高斯部署时另用一块 H200 专做栅格化与合成。多数时延测量关闭音频去噪。
- **核心超参数与配置**：主干 33B、基于 MiniMax-H3，含 50 层扩散 Transformer 与 56 个注意力头；第一阶段共享 LoRA，后续为块级因果教师强制、多事件交错和自生成轨迹蒸馏。声画流匹配位移视频 12、音频 3；因果阶段条件时间步取 0；首块 8 步、稳态 4 步，噪声网格为 1、5/7、3/7、1/7、0。评分噪声满足 0.02&lt;σ_v(s)&lt;0.99，视频与音频共享抽样但噪声独立；辅助分数模型预热后每次学生更新配五次其更新。八块滑窗最多看七个历史块，运行时原地可换 1–4 张参考图，超过 4 张需新会话。优化器、学习率、批大小与温度原文未披露。
- **推理速度与部署开销**：双节点、编译原生源编码、TAEH3 输出、四步视频路径在 1344×768 下每块中位流水线时间 442.3 ms，相对 708.3 ms 预算余量 1.60×，客户端时延 927.2 ms；单节点为 663.4 ms（1.07×），双节点未编译为 571.6 ms。序列并行度 14 时每个扩散工作进程分配 34.6 GiB，并行度 7 时为 45.7 GiB；事件后缀预填约 60 ms。TAEH3 源编码加两步调度可测到 278.7 ms，但未评视觉质量。
- **开源产物与协议状态**：论文给出代码仓库、模型页与项目演示页。所给资源状态显示模型页和演示页可访问，代码仓库链接仅为第三方记录，不能据此确认作者已经开源代码；是否提供可直接下载的权重、许可证，以及完整系统能否按说明直接运行，原文未说明。
- **附录与补充材料要点**：附录 A 给出单轮或离线的独立条件规划器：实时编辑走确定性快速路径并生成三节紧凑文本，其余任务由多模态语言模型规划六节结构化文本，包含严格结构核验与失败修复。附录 B 说明首块 8 步、后续 4 步，音频位移 3、末步尺度 0.5、适配器强度 1；目标帧数为 N 时块数为 ceil(N/17)，请求 5+17k 帧，解码 17k 帧后保留前 N 帧。还列出六个基准的输入、种子、缩放、截取和评审模型，以及 SolarRenderer 的 Bradley–Terry Elo 与 StreamAV 的 11 项指标定义。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.45408v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 RefVIE、WorldDraft 及 SolarRenderer 总体等公开基准取得整体第一或开源前列，同时 OpenVE 总分和 Physics-IQ 点值仍低于部分商用模型。

- 核心优势：四步蒸馏在 238 个多轮会话上给出 CER 0.68、SBR 0.006 及置信区间，支持段对齐评分加切换前帧相对固定窗口的改进。

- 核心优势：33B 块因果音视频 DiT 结合分段 KV 缓存、事件后缀原位更新与论文给出的代码仓库、模型页及资源核查所列权重文件（.safetensors），构成可复用的系统产物。

- 主要短板：“实时”仅覆盖关闭音频去噪的稳态纯视频流水线，442.3 毫秒流水线与 927.2 毫秒客户端时延不能代表完整音视频交互。

- 主要短板：StreamAV 比较同时改变结构化提示条件，且缺去除 Omni Planner 或状态化参考序列的主消融，性能归因不完整。

- 主要短板：音频仅有自动指标与模型评判，缺人工听测、可懂度和同步误差，且部分置信区间跨零、低频嗡声在部分检查点变差。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
