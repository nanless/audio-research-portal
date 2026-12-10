---
title: "Learning Editorial Decisions as Executable Caption Programs for Unscripted Entertainment"
date: 2026-12-09
draft: false
tags: [音频字幕生成, 音视频理解, LoRA, SFT]
categories: [论文速递]
description: "论文把无台本综艺的编辑字幕学成可执行程序，先预测措辞与时间再补齐版式并用确定性渲染绘制，在韩日留出剧集上同时领先转写、零样本模型与编辑智能体，代价是分节目单独训练且依赖成片复原质量。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10873"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从成片学编辑：可执行字幕程序如何决定写什么、何时显示与放在哪里"
paper_digest_original_title: "Learning Editorial Decisions as Executable Caption Programs for Unscripted Entertainment"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10873v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10873v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10873v1.pdf"
paper_digest_primary_task: "音频字幕生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.sft","label":"SFT"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文把无台本综艺的编辑字幕学成可执行程序，先预测措辞与时间再补齐版式并用确定性渲染绘制，在韩日留出剧集上同时领先转写、零样本模型与编辑智能体，代价是分节目单独训练且依赖成片复原质量。"
paper_digest_reader_sections: [{"heading":"无台本综艺的编辑字幕为何不能只靠转写与事件描述","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"可执行字幕程序与从场景上下文到可编辑轨道的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从成片反推监督信号的字幕复原与输入构建","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两段式字幕学习与确定性渲染的执行边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双语留出剧集上的内容时间与版式颜色评测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、分节目训练代价与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["POSTECH"],"name":"Oh Hyun-Bin"},{"affiliations":["Sony Group Corporation"],"name":"Kazuki Shimada"},{"affiliations":["Sony Group Corporation"],"name":"Yuhta Takida"},{"affiliations":["Sony Group Corporation"],"name":"Takashi Shibuya"},{"affiliations":["KAIST"],"name":"Tae-Hyun Oh"},{"affiliations":["Sony Group Corporation"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: "d871cdb720fa5e74eb763aabe6cd55eb1e068bf9b4bd68271aad57c29db846c8"
paper_digest_sidecars: {"citation.bib":{"sha256":"b5855d95cd66fa1902365df28f27ea44a48a50ec0fa9e08338da1800b972fb6b","url":"/audio-research-portal/client/papers/2026-12-09/2612-10873/citation.bib"},"citation.json":{"sha256":"87357dd47c0618400b70efb294c2983020bf7a3a0bca57ecdc2f8fae645d20c9","url":"/audio-research-portal/client/papers/2026-12-09/2612-10873/citation.json"},"citation.ris":{"sha256":"0536b2e27606766581ceaec8b0bbbaa3f8a33e192be1e968d97cc79177f7279b","url":"/audio-research-portal/client/papers/2026-12-09/2612-10873/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"84139d0e02a26284dc668973245d3d224019fc597b1119e2e695eda7ac3aa9e3","url":"/audio-research-portal/client/papers/2026-12-09/2612-10873/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d2425983d895fe89edea6aab997f63604915834bac7e2b6922964cf5ec64b686"
paper_digest_api_reader_plan_sha256: "230b9a9d4585e7a66bf7cb4766000219cbe742b5e1ed2a0ee7c55576b5b0df4f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "77a33bdf065663957d2925eac1b5b99e8bc46c8981186e22ab98b9d926dc7cc7"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "99ccbccd76f9920d171bd35445fd968da01784261e98602992db5e4f3601d724"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a797f35d020a2a754939ac0da56f84b366c06797226bb5f17ac07bc34d9331f3"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "50223483ff50b171465fa621533b88f7f5ecd7bcaf2ea3788dfbf381e1dce565"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从成片学编辑：可执行字幕程序如何决定写什么、何时显示与放在哪里

> 英文题目：*[Learning Editorial Decisions as Executable Caption Programs for Unscripted Entertainment](https://arxiv.org/abs/2612.10873v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[SFT](/audio-research-portal/papers/?concept=method.sft)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 6.6/10 | 影响力 5.1/10 | 开源 3.0/10 | 可复现 7.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Oh Hyun-Bin：POSTECH
- Kazuki Shimada：Sony Group Corporation
- Yuhta Takida：Sony Group Corporation
- Takashi Shibuya：Sony Group Corporation
- Tae-Hyun Oh：KAIST
- Yuki Mitsufuji：Sony Group Corporation

## 📌 核心摘要

**问题与瓶颈：** 无剧本娱乐节目依赖参与者对话、活动与即时反应，编辑以同语编辑字幕传达对话、强调反应并评论事件。输入为去字幕视频、同步音频、带时间戳转写与将话语关联到可见人物的人物信息，输出为可执行字幕程序，规定每条字幕的措辞、起止时间、位置、尺寸、旋转与颜色。语音转写只能按发音时刻原样显示对话，无法决定引用原话、强调反应还是添加评论，更无法决定字幕停留时长与版式。零样本音视频多模态大语言模型（audiovisual multimodal large language model，MLLM）与带规划工具的编辑智能体虽能理解场景，却缺乏字幕监督，无法将场景理解转化为是否加字幕与何种版式的编辑决策。生成式视频编辑直接合成像素而非可编辑字幕轨，同样未解决措辞、时机与外观的联合决策问题。

**核心思路与方法架构：** 本文的实质增量是冻结同一预训练主干并用两个独立适配器分两阶段预测内容与外观，再由确定性渲染器执行，结果保持文本、时间与外观各自可编辑。以 P2 说“It’s not spicy”却伸手拿水为例，模型需在言语与动作的反差中生成评论式短字幕而非转写原话。每段 30 秒片段均匀采样 300 帧并附同步音频，帧率 10 fps，模型同时读入带时间戳转写与跨片段一致的人物标识，在同一片段相对时间轴上对照言语与画面。第一阶段预测整段内容程序，包含措辞、显示区间与行分组，第二阶段在读入场景上下文与该内容程序后预测外观程序，包含每行位置与颜色及每组尺寸与旋转。位置与尺寸按最终输出帧坐标表示而不随输入缩放改变，两阶段分别以标记级交叉熵监督对应参考字段，推理时外观阶段使用预测内容轨并经模式约束解码与区间坐标校验，最终渲染器在去字幕视频上逐帧绘制活动行而不重新生成画面。

**关键实验与核心代价：** 评测使用韩国 Mini Pinggyego 的 252 个训练片段与 30 个评测片段，以及日本 Tokai On Air 的 256 个训练片段与 30 个评测片段，均为剧集不相交划分且分节目独立训练。本次输入中主比较表以占位符呈现，SODArel、Time-F1 与 Spatial IoU 的确切数值无法逐格核对，论文文字报告 LED 在两档节目上均高于转写基线、零样本 MLLM 与编辑智能体，并获得更高的 Spatial IoU 与更低的位置、尺寸与颜色误差。可核对的数字是数据规模、失败基线与用户研究：开放权重指令视频编辑器 Kiwi-Edit 与 Lucy Edit 经光学字符识别（optical character recognition，OCR）提取的字幕轨在两档节目上均低于 0.3 SODArel，目检少见清晰新字幕，因而被排除在定量比较之外。16 名韩语与 12 名日语评述者在 8 个随机片段上做隐藏身份的成对比较，总体上更偏好本文方法而非每个基线，即使与编辑参考字幕相比，两种语言总体比较中均有 59% 被评为不差于参考。代价方面两阶段各用 rank 为 16、scale 为 32 的 LoRA 适配器并冻结主干，在 4 张 H100 GPU 上以 BF16、AdamW、\(10^{-5}\) 恒定学习率与 4 个片段有效批量分别训练 16 个与 8 个轮次，推理内容与外观标记上限分别为 5,120 与 8,192，原文未披露 RTF 或时延实测。

**适用边界与深读导览：** 结论成立前提是分节目学习同一节目的惯例，仅覆盖韩日两档娱乐节目与 30 秒片段内的短字幕决策，未验证跨节目泛化、长节目连续编辑与部署时延，也未扩展到动画特效等更丰富的编辑图形。重建依赖视觉语言模型、OCR、修复与声纹关联，残留误差仍可能存在，但论文报告对照实验显示预测不依赖修复痕迹，且渲染参考与预测均可在去字幕视频上目检。值得深读的是重建管线如何在保留台标与场景文字的同时去除编辑字幕，以及内容与外观分离如何既保留措辞时机又学会靠近相关人物与动作的版式。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 无台本综艺的编辑字幕为何不能只靠转写与事件描述

在无台本综艺中，编辑字幕又称 telop，既转述对话，也强调反应并对事件发表评论。它们帮助观众理解剧情并记住关键信息，还能引导观众如何解读场景情绪。制作这类字幕高度耗费人力，编辑需要反复挑选时刻、撰写或改写文案，并协调每条字幕的显示时间与视觉外观。同一句话配不同措辞、停留时长与版式，喜剧效果与信息指向完全不同。

论文把任务定义为从视听上下文直接做编辑决策。输入是去字幕视频、同步音频、带时间戳的转写文本以及把每句话链接到可见人物的人物信息，输出是一套可执行字幕程序。每条字幕需明确写什么、何时出现、以何种位置、尺寸、旋转与颜色呈现，且全程不提供逐条草稿或逐条指令。模型必须在没有人工逐条提示的条件下，自行决定是否引用原话、强调反应或增加评论。

已有路线各有明确瓶颈。语音转写只能按说话原样显示，转写时间即显示时间，给不出未说出口的评论。稠密视频描述追求覆盖发生了什么，而编辑字幕只选少数时刻引用、强调或吐槽，显示区间也不必与事件区间一致。已知文本的摆位与美化方法从给定台词出发，不解决选哪条。需要逐条请求的编辑智能体与直接生成画面的编辑模型，则分别依赖人工指令或失去可编辑轨道。

为此，论文提出学习编辑决策框架 LED。做法是从已播出的成片中复原字幕程序，再擦除这些字幕得到可训练的输入输出对，每个节目单独训练一个模型，无需人工标注。在韩国 Mini Pinggyego 与日本 Tokai On Air 的留出剧集上，模型需要在内容措辞、显示时间与版式颜色上同时接近编辑者的参考答案。

### 可执行字幕程序与从场景上下文到可编辑轨道的总体流程

可执行字幕程序记为 \(P\)，包含 \(N\) 个字幕事件，每个事件含一行或多行。每行记录措辞、显示区间、位置与填充色和描边色，一行内还可变色以强调个别词语。共享视觉风格的多行组成文本组，组内共享字号与旋转角，但各行保留各自位置与时间。位置与尺寸统一用最终输出帧坐标表示，因此改变送入模型的缩放分辨率不会改变成片中的落点与大小。

下面的官方原图用一个具体例子串起全流程。人物 P2 说出 It is not spicy 后立刻伸手拿水，言行反差需要超越转写的评论式字幕。模型在没有任何草稿的情况下，给出措辞、时间与外观，再由渲染器绘制，底部时间条明确标出可见区间，字段划分一目了然。

![原论文 Figure 1：From scene context to an editable caption track.](/audio-research-portal/images/papers/2612.10873/figure-1-513dc93bb3318c51.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：视听上下文经多模态大语言模型转为可执行字幕程序，再由渲染器绘制为带可见时间条的成片（原论文 Figure 1）。*

从左向右，左侧视听上下文并置了两格视频帧、连续音频波形与转写文本，并标注 reaches for water 与人物编号。中间多模态大语言模型输出可执行字幕程序，字段包括措辞 Instant regret、显示时间 1.4–3.0 s、位置坐标、尺寸与旋转角以及填充与描边颜色。右侧渲染器把该程序画到输入视频上，得到带红色可见时间条的成片，且每个字段后续仍可单独修改。

端到端以一个 30 秒片段贯穿。模型每次均匀采样 300 帧，即 10 fps 的视频连同同步音频、转写文本与人物信息构成场景上下文 \(X\)。其中 1 秒对应 10 帧，便于对照帧率变化。同一冻结主干先后运行两次，先由内容适配器预测全片段的措辞、时间与分组，再由外观适配器补齐位置与颜色。两段程序合并后，确定性渲染器逐帧绘制活动行，全程不生成新镜头画面。

### 从成片反推监督信号的字幕复原与输入构建

监督信号来自对成片的反推。视觉语言模型先在多帧上下文中定位候选文字，保留路牌等场景文字与台标等常驻标识，只回收传达对话、反应或评论的编辑字幕，再用盒引导的视频分割跟踪其区域与可见时间。措辞由视觉语言模型读取，行框与换行由光学字符识别提供，两者关联后还原每行的出现与消失顺序。外观估计以光学字符识别几何初始化尺寸、位置与旋转角，同组多行联合拟合以共享尺寸与旋转，再由视觉语言模型从放大行图像估计填充色与描边色，保留行内变色。

输入构建同步完成。视频修复沿每条字幕的变化范围与显示时间擦除编辑字幕与伴随图形，保留场景文字、常驻标识、原声与音画同步，并用另一轮视觉语言模型抽查残留文字与修复痕迹，对照实验证明预测并不依赖修复痕迹。语音与人物关联先由 MOSS 得到转写、时间戳与局部说话人标签，再检测跟踪人脸并按外观嵌入分组得到跨片段一致的人物编号，用视听说话人检测以唇音同步链接可见说话人，对不在场者用说话人嵌入相似度回连已建模的嗓音示例，最终把每句话与人物示例和屏幕位置连通。

为使复原结果可目检，论文用共享字体规范与与字号成比例的描边宽度执行渲染，把编辑决策与原字体鉴定解耦。记 \(t\) 为帧时刻，\(\widetilde{V}_{t}\) 为去字幕输入帧，\(P^{\mathrm{ref}}\) 为参考程序，\(Y^{\mathrm{ref}}_{t}\) 为渲染后的参考帧，则单帧渲染目标写成如下原式。

\[Y^{\mathrm{ref}}_{t}=\mathcal{R}(\widetilde{V}_{t},P^{\mathrm{ref}};t).\]

该式直觉是确定性绘制而非生成，输入帧提供背景，程序提供当前时刻应显示哪些行以及如何绘制。若程序为空，输出即原输入帧。若多行在同一时刻活动，则按程序逐行绘制。极端情况下显示区间越长，同一文案在更多帧中被重复执行。渲染还用于一致性校验，对程序编解码后重渲染应得到相同画面，从而保证序列化学习目标与其视觉执行一致。每条样本最终存为输入视频、音频、转写、人物信息与程序的配对，并附渲染后的参考成片。

### 两段式字幕学习与确定性渲染的执行边界

场景上下文记为 \(X\)，由去字幕视频 \(\widetilde{V}\)、音频 \(A\)、转写 \(U\) 与人物信息 \(H\) 组成，四者共享片段相对时间轴。视频均匀采样而非按参考字幕区间挑选，复原的字幕与定位区域不作为预测输入。模型收到的指令是直接产生程序定义中的字幕轨道，而非补全草稿或响应逐条请求，这保证了学到的是选择本身。

学习分为两段。第一段预测全片段的内容程序，明确措辞、显示区间与行分组。第二段在给定场景上下文与完整内容轨道的条件下，预测每行的位置与颜色以及每组的尺寸与旋转。把外观参数回填到对应行与组即得到完整程序，措辞、时间与分组保持不变。外观阶段只美化给定的轨道，不回头改写内容预测器。

记 \(f\) 为同一多模态大语言模型，\(\theta_{\mathrm{cont}}\) 与 \(\theta_{\mathrm{appr}}\) 为两段各自的低秩适配器参数，\(\widehat{P}_{\mathrm{cont}}\) 与 \(\widehat{P}_{\mathrm{appr}}\) 为两段预测，则两段计算写成如下原式。训练时外观阶段读入参考内容轨道，推理时读入模型自预测的内容轨道，这种差异正是需要验证泛化的地方。

\[\widehat{P}_{\mathrm{cont}}=f_{\theta_{\mathrm{cont}}}(X),\qquad\widehat{P}_{\mathrm{appr}}=f_{\theta_{\mathrm{appr}}}(X,\widehat{P}_{\mathrm{cont}}),\]

分开参数的直觉是保护措辞与时间决策不被版式学习覆盖。两段在同一冻结的 Qwen3-Omni-30B-A3B-Instruct 主干上各训练一个秩为 16、缩放为 32 的低秩适配器，均以各自参考程序字段上的词元级交叉熵为目标，渲染器不参与优化。推理采用模式约束解码并校验区间合法性、坐标有效性与内容轨道不变性。原文披露每段在韩语数据训练 16 个轮次、日语数据训练 8 个轮次，优化器为 AdamW，学习率为 \(10^{-5}\)，权重衰减为零，在 4 张 H100 上以 BF16 精度按 4 个片段的有效批量训练，推理内容与外观词元上限分别为 5,120 与 8,192。

### 双语留出剧集上的内容时间与版式颜色评测

评测围绕三个问题展开，内容与时间选得准不准，版式与配色学得像不像，哪些训练与输入选择真正起作用。数据集为韩国 Mini Pinggyego 的 252 个训练片段与 30 个评测片段，以及日本 Tokai On Air 的 256 个训练片段与 30 个评测片段，均为剧集不相交划分并分节目单独训练。比较公平性在于同一评测片段与同一参考，语音转写的外观记为未预测，直接画面编辑因低于 0.3 分且少有清晰新字幕而未进入定量比较。

#### 内容时间度量与匹配规则

内容与时间采用 SODA 的时间匹配与 F 值聚合，语义对应由冻结的 Qwen3.8-27B 仅用文本判定，记为 SODArel。评价单元是文本组的措辞加一段连续显示区间，预测有 \(m\) 个单元、参考有 \(n\) 个单元且 \(m+n>0\) 时按下式计分，0–100 分平均，无效输出记零。时间 F1 将语义分置为 1 后重算匹配以隔离时间，版式外观只在按内容与时间匹配成功的字幕上评测，不用外观建立对应。

\[S_{\mathrm{rel}}=\frac{2}{m+n}\max\nolimits_{M}\sum\nolimits_{(a,b)\in M}q_{ab}\,\mathrm{tIoU}_{ab},\]

该式的统计直觉是语义分 \(q_{ab}\) 与时间交并比 \(\mathrm{tIoU}_{ab}\) 相乘后再在保序一对一匹配 \(M\) 下取最优并归一化。两者缺一不可，措辞贴切但时间错位会被时间交并比拉低，时间重合但文不对题会被语义分拉低。极端取值为预测与参考完全对应且区间重合时接近满分，无任何重叠或语义全零时为 0 分。输出直接驱动跨模型排序，也决定哪些预测字幕有资格进入后续的位置、尺寸与颜色误差统计。

#### 韩语、日语主结果对照

下表为韩语节目精简子表，保留全部评价列与主要对照策略，方向以上升为好或下降为好标出，转写方法不预测外观。原文完整 Table 1（本精简表未列出日语部分），便于聚焦韩语绝对分。

| Method | Content / Timing SODArel ↑ | Time-F1 ↑ | Spatial IoU ↑ | Layout / Styling Position err. (%) ↓ | Size err. (%) ↓ | Color ∆E00 ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| MOSS [43] | 23.06 | 45.71 | – | – | – | – |
| Whisper large-v3 [29] | 21.97 | 41.56 | – | – | – | – |
| Qwen3-Omni [39] | 3.86 | 10.12 | 0.0110 | 23.17 | 67.89 | 18.89 |
| MiniCPM-o 4.5 [5] | 7.42 | 18.03 | 0.0000 | 37.30 | 71.43 | 22.57 |
| UniVA [21] + Qwen3-Omni | 12.24 | 28.51 | 0.0088 | 24.33 | 87.28 | 15.95 |
| ExpressEdit [35] + Qwen3-Omni | 7.52 | 18.33 | 0.0408 | 23.49 | 54.99 | 17.61 |
| LED (Ours) | 29.08 | 57.45 | 0.1135 | 13.11 | 34.19 | 14.56 |

韩语上 LED 的内容分 29.08 与时间分 57.45 均高于转写最强的 MOSS 的 23.06 与 45.71，零样本与智能体更低。版式上 LED 以 0.1135 的区域交并比大幅领先次优的 0.0408，位置误差 13.11% 与尺寸误差 34.19% 均为展示行中最低，颜色差异 14.56 同样为展示行中最低，说明学会选什么、何时显示之后，放在哪里与做多大也可从编辑示例中学到。

下表为同一原表的日语节目精简子表，行列含义与方向与上表一致，便于对照跨语言绝对分差异。原文完整 Table 1（本精简表未列出韩语部分），此处仅列日语区块。

| Method | Content / Timing SODArel ↑ | Time-F1 ↑ | Spatial IoU ↑ | Layout / Styling Position err. (%) ↓ | Size err. (%) ↓ | Color ∆E00 ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| MOSS [43] | 10.97 | 24.23 | – | – | – | – |
| Whisper large-v3 [29] | 9.67 | 24.39 | – | – | – | – |
| Qwen3-Omni [39] | 3.44 | 13.09 | 0.0209 | 34.33 | 71.53 | 35.22 |
| MiniCPM-o 4.5 [5] | 2.00 | 6.02 | 0.0002 | 42.21 | 188.29 | 43.53 |
| UniVA [21] + Qwen3-Omni | 7.53 | 23.00 | 0.0141 | 25.93 | 72.20 | 33.12 |
| ExpressEdit [35] + Qwen3-Omni | 5.05 | 17.99 | 0.0228 | 30.19 | 63.24 | 41.05 |
| LED (Ours) | 13.78 | 34.21 | 0.1739 | 12.55 | 34.85 | 25.11 |

日语绝对分整体更低，LED 仍以 13.78 与 34.21 领先 MOSS 的 10.97 与 24.23，区域交并比 0.1739 远高于对照行，位置误差 12.55% 与尺寸误差 34.85% 最低。颜色差异 25.11 虽为展示行最低，但数值明显高于韩语，说明跨节目配色习惯更难迁移。零样本 MiniCPM-o 4.5 在日语尺寸误差达 188.29%，属于未学到版式规范的失效例。

#### 人工偏好与参考对比

下表为人工偏好完整呈现，韩语 16 名、日语 12 名熟悉源语言的评分者在 8 个随机片段上比较上下文、时间、呈现与总体，方法身份隐藏且左右随机。为公平呈现 MOSS，其转写按训练字幕中位尺寸以白字黑边置底显示。需要区分的是，语义分来自冻结大语言模型的神经代理判定，并非人工听测，人工证据仅为小规模成对偏好，且原文未报告方差与置信区间。

| Ours vs. | Context | Win Timing | Tie Loss Presentation | Overall |
| --- | --- | --- | --- | --- |
| (A) Korean |  |  |  |  |
| MOSS [43] | 62 50 | 45 64 | 73 | 69 30 |
| Qwen3-Omni [39] | 112 | 108 | 123 | 117 |
| UniVA [21] | 110 | 94 32 | 122 | 116 |
| Reference | 39 51 38 | 31 63 34 | 46 56 | 44 32 52 |
| (B) Japanese |  |  |  |  |
| MOSS [43] | 39 33 24 | 29 31 36 | 44 30 22 | 48 27 |
| Qwen3-Omni [39] | 86 | 82 | 90 | 84 |
| UniVA [21] | 78 | 81 | 88 | 85 |
| Reference | 28 33 35 | 28 36 32 | 31 49 | 35 22 39 |

评分者总体更偏好 LED 而非每个对照策略。即使对照编辑者原稿，论文报告总体比较中约 59% 的情况下 LED 被评为不输，意味着偏离参考的字幕常是有效替代而非错误。定性例子也一致，面对度假计划提问，LED 如编辑者般把问题放在说话人旁边，而对照方法在顶部小字复述另一句话。在迪士尼场景中，LED 去掉语气词并采用编辑者的大号橙色风格，还能写出无人说出的 Thinking 与 Feeling nervous 类评论，这是纯转写给不了的。

### 假设边界、分节目训练代价与复现核对

结论成立的前提很具体。每个节目单独训练，学的是该节目的惯例，留出剧集评估不证明跨节目直接复用。监督来自已完成节目的复原程序，依赖视觉语言模型、光学字符识别、视频修复与说话人关联的准确性，任一环节的漏检或误链都会进入学习目标。

未验证的部署条件同样明确。渲染器只画静态行，没有动画特效与更丰富的编辑图形，字体用统一规范而非原字体鉴定。输入是 30 秒片段与均匀采样的 300 帧，超长节目、密集对话或多人同框下的稳定性未在主表量化。推理只披露模式约束解码与词元上限，未披露实时率、首帧延迟与显存占用，无法据此做实时播出选型。

复现核对需区分三件事。训练与评测数据来自 DdeunDdeun 与 Tokai On Air 的节目片段，代码在原文中写为即将发布，当前无可验证的公开代码、权重下载与可直接运行系统。原文未报告方差与置信区间。消融显示联合训练与课程学习虽把颜色差异压得更低，却以内容、时间与位置为代价，移除任一输入都会降低内容时间与区域交并比，其中去掉视频的跌幅最陡。

工程上可据此取舍。若目标是可编辑轨道且能收集少量成片，优先分节目两阶段训练，先保措辞与时间再学版式。若只有转写需求，MOSS 已是强内容时间对照，但不要指望零样本多模态大语言模型或无任务监督的智能体直接恢复编辑决策。目检应以渲染后的参考成片为准，对照同一时刻的措辞、停留时长与落点，而非只看文字是否转对。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率原文未披露，每片段 30 秒，视频均匀采样 300 帧即 10 fps，音频为原播出同步声，码率、前瞻延迟与实时率原文未披露
- **训练与评测数据**：韩国 Mini Pinggyego 252 个训练片段与 30 个评测片段，日本 Tokai On Air 256 个训练片段与 30 个评测片段，剧集不相交划分，输入为去字幕视频加同步音频加带时间戳转写加人物信息，目标为复原的可执行字幕程序
- **算力与训练耗时**：4 张 H100 以 BF16 精度训练，有效批量 4 个片段，韩语每阶段 16 个轮次，日语每阶段 8 个轮次，推理硬件原文未披露
- **核心超参数与配置**：主干为 Qwen3-Omni-30B-A3B-Instruct 并冻结，两段各训练秩 16 缩放 32 的低秩适配器，优化器为 AdamW，学习率为常量，权重衰减为零，推理词元上限内容 5120 与外观 8192
- **推理速度与部署开销**：参数量、实时率、延迟与显存原文未披露，仅披露模式约束解码与内容外观词元上限以及确定性渲染逐帧绘制
- **开源产物与协议状态**：原文称代码将发布，当前无可验证的公开代码、权重下载与可直接运行系统
- **附录与补充材料要点**：原文未提供附录细节，质量检查包括字幕完整性、显示区间与版式一致性以及编解码重渲染一致性，对照实验证明预测不依赖修复痕迹

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10873v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：论文文字报告两档节目内容时机与版式上高于转写、零样本与智能体，且生成式编辑 OCR 轨均低于 0.3 SODArel 被排除，显示监督必要性。

- 核心优势：韩日 16 人与 12 人评述者在 8 片段隐藏成对比较中总体偏好本文，对编辑参考亦有 59% 不差于参考，提示偏离多为有效替代。

- 核心优势：冻结 Qwen3-Omni 主干上两阶段独立 LoRA 分别预测内容与外观，位置尺寸按输出帧坐标解耦，确定性渲染器逐帧绘制可编辑轨。

- 主要短板：主比较表本次输入以占位符呈现，SODArel 与 Time-F1 及 Spatial IoU 确切数值无法逐格核对，消融确切数值亦未给出。

- 主要短板：外观仅在措辞时机匹配字幕上评测漏选误加不计版式误差，且用户研究无置信区间而转写呈现经人工统一为底部居中。

- 主要短板：仅韩日两档 30 秒片段分节目训练，未验证跨节目泛化与长时连续编辑，原文亦未披露 RTF 或时延等推理成本实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
