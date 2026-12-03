---
title: "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation"
date: 2026-12-02
draft: false
tags: [全双工语音交互, 语音代理规划与工具使用, 音视频理解, SFT]
categories: [论文速递]
description: "针对实时对话与长耗时任务难以兼顾的问题，Sage-Interaction 以前后端分层实现按秒决策与异步委派，在 FD-Bench V1.5 以 80.73 分领先对照并在日常委派以 80.47 的 F1 居首，代价是时延仍高于 1 秒且依赖云端后端与后训练框架。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02084"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "边聊边办的交互模型：全双工对话与异步委派如何协同"
paper_digest_original_title: "Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02084v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02084v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02084v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.sft","label":"SFT"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "针对实时对话与长耗时任务难以兼顾的问题，Sage-Interaction 以前后端分层实现按秒决策与异步委派，在 FD-Bench V1.5 以 80.73 分领先对照并在日常委派以 80.47 的 F1 居首，代价是时延仍高于 1 秒且依赖云端后端与后训练框架。"
paper_digest_reader_sections: [{"heading":"一边通话一边办事为何困难：持续感知与后台执行的断裂","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"前后端分层：持续对话的前端与异步执行的后端如何协同","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"每秒三选一：双工格式、委派记号与语音加权目标","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据构成与稀疏视频信号的放大：焦点加权目标与训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"全双工 80.73 分与委派 F1 80.47 分在何种对照下成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"流式视频四项领先与三项紧随：七项视频评测的完整画像","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"时延仍高于 1 秒阈值：后训练路线的边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Luxin Xu"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Zhiqiu Zhang"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Song Dai"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Futing Wang"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Yingpeng Ma"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Yun Luo"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Yansong Shi"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Haodi Lei"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Changlian Ma"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Yuhan Zhu"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Xuyang Hu"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Yang Yang"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Qi Zhang"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Yafu Li"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Tong Zhu"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Limin Wang"},{"affiliations":["Sage-Interaction Team, Shanghai AI Lab."],"name":"Yu Cheng"}]
paper_digest_abstract_sha256: "78d858a40408b2a158c329522a9573188b1f9eae44d539b868df69c08977e0db"
paper_digest_sidecars: {"citation.bib":{"sha256":"08f0f89a1dbeaa16352c855fd4c942d50216074f2f6283c0b4cd09062fb47aa6","url":"/audio-research-portal/client/papers/2026-12-02/2612-02084/citation.bib"},"citation.json":{"sha256":"f0e3b8ebc61d5ac25beabe3e4a8598227efa5d374882e324a3d1e300b38a86b5","url":"/audio-research-portal/client/papers/2026-12-02/2612-02084/citation.json"},"citation.ris":{"sha256":"30ebfe8dd6d7b3178ea70a90789c533623da28eb82407d37e4917b7b15625a5f","url":"/audio-research-portal/client/papers/2026-12-02/2612-02084/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"15e4dd3ab8a69236eb01b9cc27d76f78b50285504ff00149b1c6c8b9d3563dad","url":"/audio-research-portal/client/papers/2026-12-02/2612-02084/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7d3242f33e5c06474b4d3e0f9cebafc098dcfe99e2d26e95fc9875fd8944ac4e"
paper_digest_api_reader_plan_sha256: "c04f8a72a59648f101f1c0074bfe79f68a9023e79b2a998292328a193290c258"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8d229783e281753a0c4048d2a5a31bb2a82f0812461c4cc999c457ad92bfc834"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "37cfba9b680135098b0fc7e29446482ddaa39fcf87b4a81e87ea6391261d48fb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8b8605593f91d5e9900db18810ba1e84358082267ca8c77963d03747fc0f2b59"
paper_digest_api_reader_author_count: 17
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9925d771bd8cf4f5d7c278d043944170cef7eb9404dbdbdbdc88c85f5d65325f"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 边聊边办的交互模型：全双工对话与异步委派如何协同

> 英文题目：*[Sage-Interaction, an Omni Interaction Model with Agentic Task Delegation](https://arxiv.org/abs/2612.02084v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.1/10 | 清晰度 6.5/10 | 影响力 8.4/10 | 开源 6.0/10 | 可复现 7.3/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Luxin Xu：Sage-Interaction Team, Shanghai AI Lab.
- Zhiqiu Zhang：Sage-Interaction Team, Shanghai AI Lab.
- Song Dai：Sage-Interaction Team, Shanghai AI Lab.
- Futing Wang：Sage-Interaction Team, Shanghai AI Lab.
- Yingpeng Ma：Sage-Interaction Team, Shanghai AI Lab.
- Yun Luo：Sage-Interaction Team, Shanghai AI Lab.
- Yansong Shi：Sage-Interaction Team, Shanghai AI Lab.
- Haodi Lei：Sage-Interaction Team, Shanghai AI Lab.
- Changlian Ma：Sage-Interaction Team, Shanghai AI Lab.
- Yuhan Zhu：Sage-Interaction Team, Shanghai AI Lab.
- Xuyang Hu：Sage-Interaction Team, Shanghai AI Lab.
- Yang Yang：Sage-Interaction Team, Shanghai AI Lab.
- Qi Zhang：Sage-Interaction Team, Shanghai AI Lab.
- Yafu Li：Sage-Interaction Team, Shanghai AI Lab.
- Tong Zhu：Sage-Interaction Team, Shanghai AI Lab.
- Limin Wang：Sage-Interaction Team, Shanghai AI Lab.
- Yu Cheng：Sage-Interaction Team, Shanghai AI Lab.

## 📌 核心摘要

**问题与瓶颈：** 日常生活与科研协助要求助手在实时对话中完成耗时远超单轮回复的任务，输入为 16 kHz 音频流与 1 FPS 视频流，输出为连续语音回应与后台任务请求。现有轮流式对话在用户插话、旁人交谈与背景人声下容易打断或误响应，而长时推理与工具调用若阻塞对话则无法保持陪伴。更深层的困难在于音频监督稠密而视频监督稀疏，两者若同等对待则视觉时机学习不足，加之闭源实时服务不公开权重与训练方法，难以复现连续感知与异步执行如何协同。

**核心思路与方法架构：** 与最接近的 MiniCPM-o 4.5 基线相比，本文保留其双工推理模式与已有特殊标识，冻结视觉与音频编码器，对重采样器与语言模型做全参数监督微调并训练语音合成解码器，新增触发后台委派的动作标识符。单条流式样本按 1 秒切分，每单元携带该秒音频与视频嵌入，模型逐单元在继续听、开口说与发起委派之间三选一，委派时输出自然语言查询并分配任务编号，后端 DeepSeek-V4.1-Flash 仅见该查询独立执行，前端继续对话并在合适停顿处播报以工具消息插回的结果。新增标识的输入嵌入由块结束标识正交于开口标识的分量缩放至 0.3 倍范数后叠加初始化，训练以非对称目标平衡模态，语音分支对动作与文本加权交叉熵并辅以三类动作对数几率分类，视频分支对稀少动作采用焦点加权，语音合成分支以系数 1 更新解码器且截断回传，从而让稠密音频保住轮次控制，让稀疏视觉仍能学会触发时机。

**关键实验与核心代价：** 在 FD-Bench V1.5 四项连续性度量均值上，Sage-Interaction 为 80.73 分，高于 Moss-Live 的 79.28 分与 Realtime-Venus-Omni 的 78.84 分，在所列系统中居首，其中用户打断响应为 83.00 分，背景人声后恢复为 82.00 分，旁人交谈场景为 61.00 分则低于 Moss-Live 的 88.33 分。FD-Bench V1 回合响应得分为 84.87 分，时延为 1.29 秒，低于同表开源系统的 1.74 秒至 3.16 秒区间，知识参考 Llama Questions 准确率为 83.73 分，AlpacaEval 质量为 4.40 分，高于所列开源基线的 3.53 分至 4.26 分。委派任务上 Daily Delegation 委派 F1 为 80.47 分，高于 GPT-2.1-mini 的 67.61 分，TimeSpeak 委派 F1 为 85.96 分，低于 GPT-2.1 高推理档的 90.61 分，发声时延为 1.02 秒，低于 Moss-Live 的 1.33 秒。视频侧 OmniVideoBench 为 41.1 分，高于 Realtime-Venus 的 39.2 分，LVOmniBench 为 40.5 分，高于 Qwen3-Omni-30B-A3B 的 39.7 分，Charades 为 21.6 分，高于 JoyAI-Interaction 的 10.1 分。全部评测均为自动指标与模型打分，未提供人工 MOS 或 CMOS 听测，神经代理指标与人工听感的一致性无法核对，关键消融缺失使非对称目标的独立贡献不明，主要代价是后训练未改架构，轮次时延仍高于 1 秒门限。

**适用边界与深读导览：** 结论成立依赖所列全双工、委派与流式视频基准及前端 Sage-Interaction 加后端 DeepSeek-V4.1-Flash 的协同，未覆盖无后端独立运行、长时多任务并发过载与强噪声部署，也未验证英语之外语种与临床等高风险场景。旁人交谈与部分流式理解仍落后于个别基线，提示地址识别与视觉推理仍有边界。欲深究加权与焦点目标的公式含义可查下方方法概述中的训练目标，欲核对完整对照与视频细分可查实验结果表格，欲复现数据配比与优化设置可查细节详述。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/InternLM/Sage-Interaction> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 论文所列链接：<https://huggingface.co/internlm/Sage-Interaction/> → <https://huggingface.co/internlm/Sage-Interaction> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 一边通话一边办事为何困难：持续感知与后台执行的断裂

在日常生活与科研协助中，助手既要实时应答，又要完成耗时远超单轮回复的任务。用户可能在通话中提出需求，在工作进行中追加条件，或指向视频流中正在发生的事件，助手因此必须持续注意用户与环境，同时推进可能跨越多轮对话的推理或工具调用。只会一问一答的模型无法兼顾这两种时间尺度，这是论文要解决的核心矛盾。

为了把边聊边办具体化，下面的四格示意按信息查询、定时提醒、旅行规划与科学计算组织了对话与后台工作的关系，阅读时注意每格中用户话语、后台请求与最终播报的衔接方式。

[![原论文 Figure 1：Representative interaction scenarios for Sage-Interaction, spanning information retrieval,…](https://arxiv.org/html/2612.02084v1/assets/sage.png)](https://arxiv.org/html/2612.02084v1/assets/sage.png)

*论文图 1：四格场景示意：信息查询、定时提醒、旅行规划与科学计算中的对话与后台协作（原论文 Figure 1）。*

左上信息查询格中用户说搅拌机无法启动并要求只查保修不提交索赔，右侧列出保修状态、用电覆盖与购买凭证的查询请求，下方给出 2 年保修的结论并标注未提交索赔。右上定时提醒格中用户要求 60 秒后提醒拉伸，期间插入关于笔记本电脑的旁侧交谈，中间以虚线标注助手静默等待并在 60 秒后响铃播报拉伸时间。左下旅行规划格中用户先要伦敦可携犬且 4.5 分以上的酒店，助手列出 45 Park Lane 4.7 分与 Ace Hotel 4.3 分，随后回答 2019 年 3 月 7 日约 71 °F 气温、27% 降雨概率与约 3 mph 风速。右下科学计算格给出轮廓积分公式并在后台计算期间继续讨论拓扑，最后播报含余切差的结果。

已有路线各有缺口。闭源服务展示了较强的实时能力，但权重与训练流程未公开，难以独立复现。开放权重方面，有的通过混合专家融合多模态，有的以双流建模重叠语音，有的以共享时间轴对齐输入输出，但在需要持续推理或工具调用时仍缺少与后台异步执行的稳定衔接。两类视觉交互系统已尝试静默、应答或委派的三选一，以及双前端加后台的协调，但日常与科研场景下的委派准确性与流式视频理解仍有提升空间。

### 前后端分层：持续对话的前端与异步执行的后端如何协同

Sage-Interaction 以 MiniCPM-o 4.5 为起点，保留主干的推理模式与已有特殊记号，新增一个双工动作记号用于触发委派，其输入嵌入以块结束记号的嵌入为基础，取出与说话嵌入正交的分量，缩放到说话嵌入范数的 0.3 倍后再加回说话嵌入。推理时前端为 Sage-Interaction，后端为 DeepSeek-V4.1-Flash，前者负责实时交互，后者承担检索、计算与提醒类长耗时工作。视觉与音频编码器在训练中冻结，重采样器与语言模型做全参数微调，语音合成解码器单独训练且在输入处截断梯度。

要看清分工，可以沿左侧实时交互到右侧异步任务的箭头阅读系统框图，重点观察每秒一个动作的选择位置，以及委派请求发出后结果以何种消息形式回插前端。

[![原论文 Figure 3：Interaction system of Sage-Interaction.](https://arxiv.org/html/2612.02084v1/system.png)](https://arxiv.org/html/2612.02084v1/system.png)

*论文图 3：前后端系统框图：左侧按秒决策的前端与右侧异步执行的后端经任务标识回插结果（原论文 Figure 3）。*

左侧浅蓝框标注实时交互与全双工，用户侧分出音频、视频与文本 3 路，其中音频与视频以每秒一个视听单元的三格波形与图像示意送入标有每单元一个动作的 Sage-Interaction 框，框内并列听、说与委派 3 个选项，语音输出以回路返回用户，下方以波形表示交互延续。选择委派后箭头指向右侧浅绿异步任务框，先形成自足请求，再交由 DeepSeek-V4.1-Flash 执行检索、计算或提醒，最后返回含标识、状态与摘要的结果，经由后端消息插入前端上下文而不打断输入流。

完整流程可概括为按秒消费、按秒决策、按需委派与择机播报。前端以 1 秒为单元消费音频与视频嵌入，每单元只选听、说或委派其一，委派请求必须自足以便后端在不见对话历史时仍可执行，系统为每个请求分配任务标识并去重与限制并发数。训练时双工数据按 1 秒块对齐，视频取 1 FPS，音频取 16 kHz，闲聊格式最多保留 128 帧，最大上下文为 32,768 记号，全局批量为每步 512 个样本，语音数据在采样池中放大 10 倍。后端返回短小可说的结果，定时提醒也走同一机制，到时即回插。

### 每秒三选一：双工格式、委派记号与语音加权目标

双工格式以连续的单元块组织流式输入，块内在图像与音频占位处填入对应时刻的视觉与音频嵌入，块间不设显式时间戳记号，顺序即时间。模型在每个单元先决定动作，若输出听则继续等待，若输出说则后接回复文本并以轮结束与块结束收尾，若输出委派则后接结构化自然语言请求并以块结束收尾。原文示例中说的情形为报告信号灯为绿，委派示例为查询上海当日天气预报，动作选择本身决定了何时开口、何时让出以及何时忽略搭话或背景音。

以 1 秒样本贯穿一次前向过程为例，该秒内约 16,000 个 16 kHz 音频采样点与 1 帧 1 FPS 视频经冻结的编码器变为音频与视觉嵌入，与文本一起组成一个单元块送入语言模型。语言模型在该单元输出一个动作记号，若为说则继续生成回复文本，文本的最终隐状态作为条件驱动语音合成解码器逐个预测离散音频编解码记号直至语音结束记号，合成损失的梯度在解码器输入处截断而不回传主干。若为委派则生成自足请求交后台执行，前端先简短确认并继续倾听，结果以工具消息回插后择机播报。原文未披露编码器输出维度、重采样器结构、语言模型隐藏维度与编解码词表大小，帧率与采样率之外的张量形状无法进一步展开。

语音双工数据的训练目标需要同时管住内容与动作时机。记 \(\mathcal{I}\) 为一个微批量中全部有监督的下一记号位置，含普通文本、委派载荷、结束标记与动作记号，\(\mathcal{A}\) 为其中目标为听、说或委派的子集，每个位置 \(i\) 的目标为 \(y_{i}\)，全词表 Softmax 下的概率为 \(p_{i}\)，权重为 \(w_{i}\)，动作分类辅助项记为 \(\mathcal{L}_{\mathrm{act}}\)。下面给出语音目标的完整形式。

\[\mathcal{L}_{\mathrm{speech}}=\frac{\sum_{i\in\mathcal{I}}w_{i}(-\log p_{i})}{\sum_{i\in\mathcal{I}}w_{i}}+4\,\mathcal{L}_{\mathrm{act}}.\]

该式的直觉是以加权交叉熵压住高频的听动作，让稀少的说与更稀少的委派仍能获得梯度。听、说与委派的权重分别为 1、5 与 30，说恰逢真实用户话语结束时权重升为 10，委派载荷、轮结束与块结束分别取 3、8 与 2，普通文本取 1，分母以权重和归一，另以 4 倍系数叠加动作三分类项。若全部取听，模型虽在多数位置正确却会在该开口时沉默，较大的委派权重迫使模型在应委派时承担更高的漏报代价。辅助项只看 3 个动作的对数几率，输出直接决定下 1 秒是继续听、开始说还是发出后台请求，因而同时驱动内容生成与时机策略的更新。

### 数据构成与稀疏视频信号的放大：焦点加权目标与训练配置

训练数据分为语音与视频两大池，语音侧含全双工对话与委派共约 51.2k 个对话样本，视频侧含理解、前瞻交互与视觉委派共 877,231 个标注样本。下表按模态、类别列出规模与训练分工，阅读时先看视频 5 类与音频 7 类的划分，再对照语音在全局批量中放大 10 倍的配置，理解稠密音频监督与稀疏视频监督在数量上的不对称。

| Modality | Category | Size | Role |
| --- | --- | --- | --- |
| Video | Proactive video interaction | 358.1k | Event-triggered responses and localization |
| Video | Offline video/AV understanding | 273.4k | Video and AV comprehension |
| Video | Online video understanding | 193.1k | Streaming video QA |
| Video | Visual delegation | 27.2k | Visually grounded delegation |
| Video | Scientific video assistance | 25.5k | Scientific QA and procedure tracking |
| Audio | Full-Duplex Interaction | Full-Duplex Interaction | Full-Duplex Interaction |
| Audio | Conversational speech and QA | 9.1k | Voice assistance and QA |
| Audio | Turn taking and pause handling | 4.9k | Turn completion and pause handling |
| Audio | Talking to others and background speech | 5.2k | Addressee recognition and speech filtering |
| Audio | Agentic Delegation | Agentic Delegation | Agentic Delegation |
| Audio | Multi-agent role-playing synthesis | 17.6k | Task handoff and result reporting |
| Audio | Environment-grounded rollouts | 8.0k | Asynchronous execution and recovery |
| Audio | TimeSpeak | 6.4k | Timers and reminders |

视频池中前瞻交互 358.1k、离线理解 273.4k 与在线理解 193.1k 占主体，另有视觉委派 27.2k 与科学视频协助 25.5k。音频侧会话与问答 9.1k、轮次与停顿处理 4.9k、与他人交谈及背景音 5.2k 构成双工基础，委派侧多智能体角色扮演 17.6k、基于环境的展开 8.0k 与定时提醒 6.4k 覆盖任务移交、异步执行恢复与到时播报。语音总量远小于视频，因而训练时每种语音数据放大 10 倍，合成语音经转写核对与时间重校准，保持提交、等待与返回在同一时钟上。

视频前瞻交互大多时刻都在听，动作分布极不均衡。记 \(n_{c}\) 为微批量中动作类 \(c\) 的计数，\(K\) 为出现的动作类数，\(\alpha_{c}\) 为按 \(|\mathcal{A}| / K n_{c}\) 计算的类平衡系数，\(p_{i}\) 仍为全词表概率。下面给出视频目标的完整形式。

\[\mathcal{L}_{\mathrm{video}}=\frac{1}{|\mathcal{I}|}\left[\sum_{i\in\mathcal{A}}\alpha_{y_{i}}(1-p_{i})^{2}(-\log p_{i})+\sum_{i\in\mathcal{I}\setminus\mathcal{A}}(-\log p_{i})\right],\qquad\alpha_{c}=\frac{|\mathcal{A}|}{Kn_{c}}.\]

该式对动作位置施加焦点加权，以 \((1-p_{i})^{2}\) 放大难例与少数类的损失，同时以 \(\alpha\) 纠正听过多的偏差，非动作位置仍用普通交叉熵，辅助动作分类系数取零。若模型长期只输出听，焦点项会在偶发应说或应委派的位置产生大梯度，迫使模型关注视觉线索出现时刻的决策。文本与委派载荷取单位权重，输出的动作分布直接控制下 1 秒是否打破沉默，从而把稀疏视频监督转化为及时的前瞻响应。

优化层面在 64 张 NVIDIA H200 上以全分片数据并行训练，全局批量为每步 512 个样本，优化器为 AdamW，峰值学习率为 2×10-5，前 5% 步骤预热后按余弦衰减，最大上下文为 32,768 记号。闲聊格式视频取 1 FPS 并最多保留 128 帧，音频保留 16 kHz，双工格式按 1 秒块对齐。带对齐语音目标的样本另加系数为 1 的语音合成交叉熵，解码器以回复文本与语言模型最终隐状态为条件预测下一离散音频编解码记号，并对条件隐状态截断梯度，只更新合成模块。

### 全双工 80.73 分与委派 F1 80.47 分在何种对照下成立

评测沿全双工语音、委派与流式视频三维展开。语音用 FD-Bench V1 的轮次应答与时延，以及 FD-Bench V1.5 的打断应对、搭话后恢复、背景音后恢复与他人交谈时恢复四项均值作为综合分，另以 Llama Questions 准确率与 AlpacaEval 质量分作知识参考。委派用 Daily Delegation 的委派 F1 与质量分，以及 Time Speak 的委派 F1 与到语音时延。原文注明方差项为紧凑起见省略，且未报告人工听测的平均意见分或成对比较，神经代理与自动打分不能替代人耳判断，这是解读极值时的重要前提。

#### 全双工语音交互与知识参考

下表为全双工语音与知识评测的精简对照，保留闭源中的 Moss-Live、开源中的主干与视觉系统以及本文模型，列覆盖轮次应答、时延、四项连续性、均值与两项知识分，阅读时先看综合均值列的方向均为越高越好、时延越低越好，再逐列核对最优归属。

| Model | FD-Bench V1 Turn-taking TOR↑ | FD-Bench V1 Turn-taking Lat. (s)↓ | FD-Bench V1.5 User interruption Respond↑ | FD-Bench V1.5 User backchannel Resume↑ | FD-Bench V1.5 Background speech Resume↑ | FD-Bench V1.5 Talking to others Resume↑ | FD-Bench V1.5 Avg | Knowledge Llama Questions Acc↑ | Knowledge AlpacaEval Qual./5↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Moss-Live | 81.51 | 1.47 | 74.83 | 81.63 | 72.33 | 88.33 | 79.28 | 86.87 | 4.62 |
| Minicpm-o 4.5 | 67.23 | 2.04 | 68.17 | 96.94 | 63.33 | 49.00 | 69.36 | 80.00 | 3.53 |
| Realtime-Venus- Omni | 83.19 | 2.37 | 80.33 | 85.03 | 85.67 | 64.33 | 78.84 | 80.67 | 3.77 |
| Sage-Interaction | 84.87 | 1.29 | 83.00 | 96.94 | 82.00 | 61.00 | 80.73 | 83.73 | 4.40 |

在展示的精简表中，Sage-Interaction 以综合均值 80.73 分居首，高于 Moss-Live 的 79.28 分与视觉系统的 78.84 分，原文完整 Table 2（本精简表未列出）中其余闭源与开源行的均值均低于该值，因而综合最优在完整对照内成立。四项中打断应对 83.00 分、背景音恢复 82.00 分领先展示行，搭话恢复 96.94 分与主干持平，他人交谈恢复 61.00 分低于 Moss-Live 的 88.33 分，构成明确的未胜出项。轮次应答 84.87 分高于展示的开源行，但完整表中多行闭源的轮次分更高，不可误读为全局最高。时延 1.29 秒为展示开源行中最低，完整表中仍高于闪速版的 0.67 秒。知识侧 Llama 准确率 83.73% 与 AlpacaEval 4.40 分在展示开源行中占优。

#### 委派质量与语音时延

委派能力无法只看表格，需要结合条形对比观察 F1 与时延的相对位置，下图左侧为日常委派的 F1 与质量分，右侧为定时说话的 F1 与到语音时延，注意时延越短越好而 F1 越高越好。

[![原论文 Figure 4：Agentic delegation quality and response timing.](https://arxiv.org/html/2612.02084v1/delegation-benchmarks.svg)](https://arxiv.org/html/2612.02084v1/delegation-benchmarks.svg)

*论文图 4：委派质量与时延条形对比：日常委派与定时说话的 F1 与到语音时延（原论文 Figure 4）。*

图中条形显示日常委派中 Sage-Interaction 以 80.47 的 F1 居首，高于迷你版的 67.61 与标准版的 65.69，质量分 4.13 分与最强行持平，说明不是靠多发委派刷分。定时说话中其 F1 为 85.96，次于高推理版的 90.61，高于迷你高推理版的 83.33，到语音时延为 1.02 秒，仅比高推理版的 0.92 秒慢 0.10 秒，明显快于 Moss-Live 的 1.33 秒与视觉系统的 1.25 秒。两图共同表明前端能在移交后台的同时快速起答，但定时任务的最优 F1 仍属闭源高推理配置。

### 流式视频四项领先与三项紧随：七项视频评测的完整画像

视频评测同时考察前瞻时机与内容理解，前者以 Charades 的交并比与 ProactiveVideoQA 的曲线下面积衡量模型能否在证据出现时及时起答，后者以 5 个基准的准确率衡量流式与离线理解。对照包含主干、视觉系统、混合专家与两类交互模型，前瞻评测采用随视频展开即时标记起止的前瞻协议，而非看完全片再作答。

下表为七项视频评测的完整对照，列为各基准指标，阅读时注意交并比与曲线下面积越高越好，准确率越高越好，短横表示原文缺失而非 0 分，不可将其视为可比数值。

|  | Ours Sage- Interaction | Open-source MiniCPM- o 4.5 | Open-source Realtime- Venus | Open-source Qwen3- Omni-30B-A3B | Open-source Joy-AI- Interaction | Open-source VideoChat3 |
| --- | --- | --- | --- | --- | --- | --- |
| Charades mIoU↑ | 21.6 | 0.9 | 1.8 | – | 10.1 | 6.0 |
| ProactiveVideoQA PAUC↑ | 42.3 | 30.9 | 29.6 | – | 30.7 | 32.1 |
| StreamingBench Accuracy↑ | 69.1 | 68.0 | 70.2 | 64.3 | 63.3 | 60.2 |
| Daily-Omni Accuracy↑ | 80.1 | 79.4 | 81.3 | 72.6 | 54.1 | 56.2 |
| WorldSense Accuracy↑ | 52.9 | 52.0 | 54.0 | 49.6 | 43.0 | 45.8 |
| OmniVideoBench Accuracy↑ | 41.1 | 38.2 | 39.2 | 38.4 | 36.7 | 35.2 |
| LVOmniBench Accuracy↑ | 40.5 | 34.3 | 38.9 | 39.7 | 36.3 | 36.2 |

在展示行中，Sage-Interaction 在四项评测上居首：在 Charades 上以 21.6 mIoU 高于主干的 0.9 mIoU 与视觉系统的 1.8 mIoU；在 ProactiveVideoQA 上以 42.3 PAUC 高于主干的 30.9 PAUC 与视觉系统的 29.6 PAUC；在 OmniVideoBench 上以 41.1 Accuracy 高于主干的 38.2 Accuracy 与视觉系统的 39.2 Accuracy；在 LVOmniBench 上以 40.5 Accuracy 高于主干的 34.3 Accuracy 与视觉系统的 38.9 Accuracy。其余三项未胜出，StreamingBench 以 69.1 准确率次于视觉系统的 70.2 准确率，Daily-Omni 以 80.1 准确率次于视觉系统的 81.3 准确率，WorldSense 以 52.9 准确率次于视觉系统的 54.0 准确率，说明前瞻时机增强并未在所有理解基准上同步登顶。

混合专家列在两项前瞻指标为缺失，评价时只在有数值的行间比较最优。跨行看，本文模型在全部五项理解基准上均高于主干，最大增益在长视频基准，但三项紧随表明视觉系统的离线理解仍有优势。所有视频分均为自动指标，未报告置信区间与失效案例，前瞻标记的阈值与延迟容差也未披露，因而最优只在所列系统与所用协议内成立，换用不同提示或切分可能改变排序。

### 时延仍高于 1 秒阈值：后训练路线的边界与复现前提

论文在局限中明确，当前工作主要以后训练改造主干而未改动底层架构，应答时延仍被约束在 1 秒阈值之上，转向端到端训练、统一预训练与后训练并做架构优化是未来计划。这意味着 1.29 秒轮次时延与 1.02 秒到语音时延是在现有编码器冻结、按秒决策的框架下取得，低于 1 秒的实时性、更长并发任务与嘈杂实验室视频中的稳定性尚未验证。

部署层面，前端按秒消费与每单元一动作带来固定节拍开销，后端为闭源大模型且只见自足请求，请求不自足、重复或并发超限时的恢复依赖去重与数量限制，原文未披露前瞻窗口、缓存、采样步数与显存占用，也未给出 RTF 或吞吐，真实网络抖动与多人重叠语音下的表现不在评测内。科学计算与实验室协助的视频数据多为改写与合成时间戳，跨设备与跨语种的泛化仍需实测。

复现前提方面，核验记录了一条代码类资源，配套说明覆盖安装、推理与微调 3 类内容，同时未见到归属明确的模型权重资源记录；另一条托管地址在证据中标记为第三方提及，仅能说明论文提到该地址，不能据此认定权重归属，复用前需自行确认。训练使用 64 张 H200 与全局批量 512 的配置对多数实验室门槛较高，数据中多处合成语音与改写问答依赖外部模型与语音工具，复现需准备相应服务与时间重校准流程。

选型上，若任务以快速打断恢复与后台检索计算为主，且能接受约 1 秒级起答与云端后端依赖，该前后端分层值得参考。若需亚秒级打断、低功耗端侧运行或严格可复现的开放权重链路，则需等待端到端架构优化，或在现有主干上补做延迟剖析与人工听测后再定。阅读时建议对照原文完整表格与系统框图复核每列方向，避免把精简对照的最优误读为全场景最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频取 1 FPS，音频取 16 kHz，双工按 1 秒块对齐，闲聊格式最多保留 128 帧，最大上下文为 32,768 记号，码率与前瞻窗口原文未披露，RTF 与吞吐原文未披露
- **训练与评测数据**：语音约 51.2k 个对话样本，视频每轮 877,231 个标注样本，语音含 StreamAudio-2M 与 Everyday Conversations 及 WebQuestions 等，委派含 SGD 与 Taskmaster 及 MultiWOZ 2.2 与 SciQ 等科学种子，视频含 OneStreamer-1M 与 Streamo 等，划分与语种原文未披露
- **算力与训练耗时**：64 张 NVIDIA H200，以全分片数据并行训练，全局批量为每步 512 个样本，训练步数与耗时原文未披露，推理硬件原文未披露
- **核心超参数与配置**：优化器为 AdamW，峰值学习率为 2×10-5，前 5% 步骤预热后按余弦衰减，语音数据放大 10 倍，语音动作权重为 1 与 5 与 30，视频焦点为平方项，语音合成系数为 1
- **推理速度与部署开销**：轮次时延为 1.29 秒，到语音时延为 1.02 秒，前端按 1 秒单元决策，后端为 DeepSeek-V4.1-Flash，显存与吞吐及 RTF 原文未披露
- **开源产物与协议状态**：作者代码资源当前可用，文档覆盖安装、推理与微调，论文提及 Huggingface 链接但归属需自行确认，数据许可原文未披露
- **附录与补充材料要点**：原文未披露附录，证明、补充消融、许可与失效案例均无说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.02084v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：FD-Bench V1.5聚合80.73分居所列系统首位且轮次时延1.29秒为所列开源最低。

- 核心优势：每秒听说委派三选一与工具消息回插实现边聊边做的前后端异步委派协议。

- 核心优势：Charades 21.6分与ProactiveVideoQA 42.3分均大幅领先骨干与所列开源模型。

- 主要短板：非对称目标无独立消融且省略方差无统计检验，全部为自动指标与模型打分而无人工MOS/CMOS/ABX协议。

- 主要短板：宣称实时流式却未提供RTF、前瞻与推理硬件规格，轮次时延仍高于1秒门限。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
