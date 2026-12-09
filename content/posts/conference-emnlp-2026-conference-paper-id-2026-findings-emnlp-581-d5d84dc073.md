---
title: "SynAV: Integrated Grounding and Captioning for Fine-grained Omni Video Understanding via Balanced Audio-Visual Synergy"
date: 2026-12-01
draft: false
description: "针对视觉中心偏置与模态异质性导致的定位模糊与描述幻觉，SynAV 以两阶段文本引导融合加逐帧交错时间戳实现均衡协同，在定位与音乐问答上大幅领先而效率更优，代价是对音频质量与长上下文仍敏感且纯描述未全面占优。"
tags: ["注意力机制", "多模态学习", "音频字幕生成", "音视频问答", "文本查询视频时段检索"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "均衡音视频协同实现精细定位与描述的 SynAV 解读"
paper_digest_original_title: "SynAV: Integrated Grounding and Captioning for Fine-grained Omni Video Understanding via Balanced Audio-Visual Synergy"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.581"
paper_digest_workbench_source_sha256: "279dc3d4b476bc8ebe233cf1bb2f54768a8c56abdafc5d205cfcbf49c52ea56d"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.581/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.581.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本查询视频时段检索"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视觉中心偏置与模态异质性导致的定位模糊与描述幻觉，SynAV 以两阶段文本引导融合加逐帧交错时间戳实现均衡协同，在定位与音乐问答上大幅领先而效率更优，代价是对音频质量与长上下文仍敏感且纯描述未全面占优。"
paper_digest_reader_sections: [{"heading":"视觉偏置与模态异质性为何阻碍精细音视频理解","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段语义交互与交错时间锚定的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"文本引导融合与视觉到音频精炼如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"单阶段联合训练的目标冻结边界与数据构成","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"公平对比下定位与描述提升是否成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"组件排列与扰动稳健性的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"开销依赖与复现选型的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University","Ant Group"],"name":"Bolun Zhang"},{"affiliations":["Ant Group"],"name":"Guangming Yao"},{"affiliations":["Zhejiang University"],"name":"Canjun Yang"},{"affiliations":["Ant Group"],"name":"Yi Yuan"}]
paper_digest_abstract_sha256: "deb315b37e03a50299cc015e7ab1be23396ba932c805f8da6dcd52c651697557"
paper_digest_sidecars: {"citation.bib":{"sha256":"03c04db7b0cf1bb76eef4834c190574bdfbb440df652ed739d6df0dde510ec6f","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5d84dc073123ec6a6837611/citation.bib"},"citation.json":{"sha256":"d5e2e49543539600306f0f8ef58617b78230e1aaa9d3890758327207f1bc2286","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5d84dc073123ec6a6837611/citation.json"},"citation.ris":{"sha256":"e7626edd2a91d924e99b229b37e6cf2a7898b7012f8dc1be089f2e05eaeb9698","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5d84dc073123ec6a6837611/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7dae7488af34168bf1452f717dd05834afbf586bdab47d9415a7e8b6df80b853","url":"/audio-research-portal/client/papers/2026-12-01/conference-d5d84dc073123ec6a6837611/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.581"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.581"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.581"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.581/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.581.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "75b4d8f0f491f50f962fbd163988bceb0c8b985b759b602f11bee3f98ae5bdc5"
paper_digest_api_reader_plan_sha256: "42f501abada43f413bb20777a54dcf181db1e17ae38ba96a475548281083dc5a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0d6afd18f3c180d45860760eb6515436753d84e281fb62780918b8cd06197e58"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "630bed2107aefc8373833282775aad6720d30941507aa79e81f8302e47a00c42"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3eb43e59b0cbc08a8606ff989357db0ed24abda9c95af047f0c6212fa776cdb4"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7b0f4d53ffe79d54dde9206ad9a46d6a82a0063ca6ba953fb1c7d4030b7e0b6b"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.video-moment-retrieval","label":"文本查询视频时段检索"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 均衡音视频协同实现精细定位与描述的 SynAV 解读

> 英文题目：*SynAV: Integrated Grounding and Captioning for Fine-grained Omni Video Understanding via Balanced Audio-Visual Synergy*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.581`
> DOI：`10.18653/v1/2026.findings-emnlp.581`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.581/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.581.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval) → [文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.5/10 | 技术严谨 8.1/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Bolun Zhang：Zhejiang University；Ant Group
- Guangming Yao：Ant Group
- Canjun Yang：Zhejiang University
- Yi Yuan：Ant Group

## 📌 核心摘要

**问题与瓶颈：** 该工作处理包含音频流、视频帧序列与文本指令的输入，要求同时输出事件起止时间与分段或稠密自然语言描述。现有主流多模态大语言模型多用独立模态投影器把音视频特征分别映射到语言空间，缺少早期直接语义交互。这种设计忽视听觉与视觉的异质性，把音频当作次要信号，形成视觉中心偏置，导致跨模态对齐松散，在视觉模糊、静态长片段或离屏事件上产生时间含糊与幻觉描述。已有联合训练常在定位与描述之间出现权衡，单纯增强主干并不能稳定解决未对齐拼接的不稳定问题。

**核心思路与方法架构：** 与最接近的 LongVALE-LLM 线性投影加拼接基线相比，实质增量是两级层次化跨模态语义交互加逐帧交错与显式文本时间戳锚定，保留统一多任务音频编码器与自回归语言建模。沿单条样本看，音频编码器输出 \(H_a\)、视觉编码器输出 \(H_v\) 与文本嵌入 \(H_t\) 进入同一融合算子 \(F_{fusion}\)，该算子对查询做 RMSNorm 后执行多头交叉注意力并加残差丢弃。以拼接的 \([H_a; H_v]\) 为查询、\(H_t\) 为上下文完成文本语义对齐，拆分为 \(\tilde{H}_a\) 与 \(\tilde{H}_v\)，再以 \(\tilde{H}_a\) 为查询、\(\tilde{H}_v\) 为上下文做视觉到音频精炼得到 \(\hat{H}_a\)。随后按 `⟨timek⟩`、视觉块、音频段的顺序逐帧交错组成序列送入大语言模型，重型编码器只计算一次并缓存，轻量融合模块随新指令重算，从而让语言模型感知模态同步并做长序列推理。

**关键实验与核心代价：** 表 3 显示，在 LongVALE 上平均交并比（mean Intersection over Union, mIoU）从 11.0 变为 26.4，CIDEr 从 16.5 变为 28.5，在 VALOR-32K 上 mIoU 从 12.9 变为 35.1，CIDEr 从 13.2 变为 38.2，对比对象均为原文 7B 旧基线。正文 4.2.1 另写 VALOR mIoU 从 12.93% 变为 38.64%，与表 3 的 12.9 到 35.1 存在字面算术出入，原文未解释。在相同 Qwen3-8B 主干下，朴素拼接基线 LongVALE mIoU 为 18.2，SynAV 为 26.4，VALOR 上为 22.5 变为 35.1。零样本 Music-AVQA 表 1 记为 58.05，表 3 记为 58.1，旧基线为 49.4，Video-MME 为 62.3%，MVBench 为 66.2%，低于 Video-CCAM 的 67.4%。描述任务未全面领先，Video-SALMONN 2 在 LongVALE CIDEr 上为 30.1，高于 SynAV 的 28.5，在 VALOR 上为 39.5，高于 38.2。效率上训练显存为 28.4 GB，低于 LongVALE-LLM 的 38.6 GB，推理速度为 36.5 FPS，高于 21.0 FPS，推理显存为 12.8 GB，代价是超长视频交错序列仍需大上下文。

**适用边界与深读导览：** 结论成立前提是英文指令、音频完好且评测依赖自动指标，在强背景噪声、损坏音频、超长视频与多语种低资源条件下未验证。消融显示两级融合是主要收益来源，时间局部注意力与跨模态位置编码仅带来 0.4 以内变化。深读可对照正文第 3 节查融合算子与交错公式，对照第 4 节与附录 C、D、E 查模态贡献、扰动与显著性细节，并注意正文与表 3 在 VALOR 数值上的字面差异。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/FlyingPTT/emnlp2026-find-synav> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视觉偏置与模态异质性为何阻碍精细音视频理解

多模态大语言模型正从单图理解走向长视频的全模态融合，典型任务要求模型同时完成时间区间定位与片段级或稠密级描述生成。输入通常包含连续音频流、多帧画面与自然语言指令，输出则是起止时刻与对应的事件叙述。LongVALE 与 VALOR-32K 等基准进一步要求在数分钟级视频中精确定位多个事件，并在 11 个问答与通用视频基准上检验零样本泛化，兼顾定位精度与描述质量两个维度。

核心困难来自听觉与视觉流之间的语义异质性，以及长期存在的视觉中心偏置。当音频被当作次要信号，语言模型难以捕捉同步事件的细粒度对应，容易产生时间模糊或与画面不符的描述。特别是在画面静止或语义含糊的时段，若缺乏听觉线索，模型只能依赖文本先验进行猜测，从而出现时刻幻觉与边界漂移。

既有主流路线多采用独立模态投影或孤立交叉注意，将特征映射到统一文本空间后简单拼接。LongVALE-LLM 使用线性投影加简单拼接，Video-SALMONN 缺少面向长视频的显式时刻标记，Qwen-Omni 连接模态但缺少细粒度精炼，TimeMarker 则完全舍弃音频。这类设计缺少早期直接的跨模态语义交互，也缺少由文本引导的精确时间锚定，难以弥合特征空间差异。

因此需要解决的问题可归纳为三点。第一，如何在文本语义空间先建立一致的上下文基线，再利用时间敏感的音频线索引导视觉注意。第二，如何让语言模型感知模态同步性并进行长序列逻辑推理。第三，如何在统一自回归框架下联合优化定位与描述，使二者相互增强而非相互干扰。本文提出的 SynAV 正是围绕这三点展开。

SynAV 的总体思路是在文本语义空间先对齐，再做视觉到音频的精炼，并以逐帧交错与显式文本时间戳组织输入。文本指令先为音视频特征建立一致的上下文基线，随后以时间敏感的音频特征为查询、视觉特征为上下文进行精炼，增强事件边界表达。交错序列让语言模型直接看到同一时刻的视觉块与听觉分段及其时间戳，从而感知同步关系并展开长序列推理。定位与稠密描述在统一自回归目标下联合优化，使精确定位为描述提供上下文，丰富语义又帮助界定边界。论文强调视觉流构成基础事实上下文，而深度对齐并利用听觉模态对稳健的时间推理尤为关键。

### 两阶段语义交互与交错时间锚定的总体设计

与最近的 LongVALE-LLM 相比，SynAV 保留了编码器加语言模型的总体骨架，但替换了三处核心设计。其一，采用单一统一多任务音频编码器替代双音频编码器，简化跨模态对齐。其二，用两阶段分层语义交互替代线性投影加简单拼接。其三，用逐帧交错排列加显式文本时间戳替代串行长上下文拼接。整体流程分为模态特征提取、分层令牌融合、交错排列后送入语言模型 3 个阶段。

为看清信息如何自下而上汇合，可先浏览总体框架图，沿底部输入向上追踪箭头，注意不同颜色方块代表的模态来源与融合程度，以及中间两条融合横条的位置关系。重点观察前缀、帧块与文本令牌如何汇入顶部交错框，再进入语言模型生成输出。

[![原论文 Figure 1：Overview of our proposed multimodal understanding framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fe82bdfeaed2/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fe82bdfeaed2/figure-1.png)

*论文图 1：总体框架中编码器融合交错排列与语言模型的汇合路径与令牌颜色含义（原论文 Figure 1）。*

框架图底部为音频编码器、视觉编码器与文本嵌入，分别输出黄色音频令牌、蓝色视觉令牌与浅绿文本令牌。中部第一条横条为文本引导的音视频令牌融合，输出混合色的初步对齐令牌并拆回两路。第二条横条对两路初步对齐特征做第二次交叉注意，得到深度融合的精炼音频与视觉令牌。顶部虚线框显示交错排列，前缀之后每帧依次放置时间戳、视觉块与音频块，最后送入紫色语言模型生成绿色输出文本，右侧图例明确了 6 种颜色的含义。

以一段视频为例，设音频特征为 \(H_a\)，视觉特征为 \(H_v\)，文本特征为 \(H_t\)，原文仅以符号维度说明其形状，未披露具体令牌数与采样率、帧率、步长。第一阶段将音频与视觉拼接为 \(H_{cat}\)，以文本为上下文做融合再拆回。第二阶段以精炼音频为查询、视觉为上下文做精炼。最后将前缀、显式时间戳、每帧视觉块与对应音频段交错拼接为序列 \(S\) 送入语言模型，音频在融合前经过 8 倍均值池化压缩，视觉保留原令牌数并结合骨干自带 2 乘 2 空间合并。

### 文本引导融合与视觉到音频精炼如何分工

该框架按提取、融合、排列 3 段推进。音频、视觉与文本先经各自编码器得到初始令牌序列，其中音频采用单一统一多任务编码器，替代以往按任务区分的双编码器做法，从源头简化对齐难度。随后两阶段融合完成语义衔接与时空精炼，最后以逐帧交错加显式时间戳组织输入，供语言模型直接推理同步关系与长序列逻辑。

#### 语义衔接与时空精炼的分工

统一融合模块以 \(Q\) 为主要信号、\(C\) 提供键与值，在查询侧施加均方根归一化并保留残差与丢弃，以约束算子范数、稳定梯度并防止模态间激活爆炸。该设计在联合训练中尤为关键，避免未对齐异质特征直接拼接时出现的训练不稳定。两个阶段共用同一结构但参数独立，分别学习不同的跨模态关联，从而兼顾语义衔接与时空精炼，这是稳定利用强大语言模型能力的前提。当查询范数过大或模态分布差异显著时，归一化使查询与键的内积保持在可控范围，下游自回归生成因此能同时兼顾定位精度与描述丰富度。

第一阶段为解耦的语义到时空对齐路径。模型将音频与视觉令牌拼接为查询序列 \(H_{cat}\)，以文本令牌为上下文，引导音视频编码特征聚焦于与时间描述相关的文本元素，弥合概念差异。输出按原拼接顺序拆回为一次融合的音频与视觉令牌，初步建立以语言指令为基线的连贯上下文。这一轮对齐先解决概念层面的异质，再把时间层面的细化留给后一步，使语言指令真正成为跨模态交互的起点而非事后拼接。

第二阶段执行视觉到音频的精炼，以一次融合的音频令牌为查询、一次融合的视觉令牌为上下文，利用音频的时间敏感性增强事件边界表达，兼顾同步与互补状态。音频作为查询去关注视觉上下文的做法，更有利于捕捉时间动态与边界线索。精炼后得到两次融合的音频令牌、一次融合的视觉令牌，连同原始文本嵌入共同进入后续排列，避免信息在早期即被压缩丢失。两阶段互补而非冗余，分别对应概念弥合与边界锐化。

#### 逐帧交错与时间戳锚定

随后采用逐帧交错排列，每对音视频令牌前插入显式文本时间戳，形成前缀加时间戳与帧块交替的长序列。每个时间戳嵌入与对应帧的视觉块、按时间切分的听觉分段相邻，使语言模型在推理时直接感知同步关系与先后顺序。这种时间语义锚定让模型不再把模态看作独立长上下文，而是看到同一时刻的多模态证据，从而更好地进行长序列逻辑推理。缺少时间戳时模型易把事件放错位置，而仅增加局部注意力或位置编码只能带来微弱变化，说明朴素时间戳加交错已是必要且充分的锚定方式。

#### 缓存复用与压缩控制

多轮对话时，重型模态编码器仅执行一次并缓存深层特征，每轮新指令只需重新执行轻量融合模块，避免重复提取。效率还来自压缩设计，音频令牌序列经 8 倍平均池化后再参与融合，视觉令牌数保持不变，并结合骨干原生的 2 乘 2 空间合并。这种解耦与压缩使序列长度不再爆炸，有效缓解语言模型自注意二次复杂度的压力，为长视频处理保留上下文窗口与显存余量。联合优化则以统一自回归目标同时覆盖时间定位与描述生成，融合模块与适配层参与更新而编码器保持冻结，使预训练表达在稳定对齐下得到复用。

### 单阶段联合训练的目标冻结边界与数据构成

训练采用 LongVALE、VTimeLLM 与 VALOR-32K 的组合数据。LongVALE 按标准划分约含 120,000 个训练样本、1,500 个验证样本与 1,000 个测试样本。VALOR-32K 含 25,000 个训练视频、3,500 个验证视频与 3,500 个测试视频，其中测试子集与训练严格互斥。零样本评测严格使用各基准官方测试集，每集含 1,000 至 5,000 个实例，训练阶段未接触这些实例，保证泛化评估的可信度。

在数据组织上，LongVALE 与 VTimeLLM 的原始标注天然贴合细粒度定位与描述目标，其结构化事件描述与精确时间边界可直接纳入交错音视频排列，无需语义改写。VALOR-32K 虽然标注丰富，但原始格式需要整理，论文抽取片段级描述与对应时刻，重排为显式文本时间戳序列。对 VALOR-32K 遵循严格划分协议，保留专用子集仅用于测试，确保报告性能反映对同步音视频理解的真实泛化能力。

训练为单阶段端到端联合方式，采用统一自回归交叉熵损失同时覆盖定位与描述，促使精确定位为语义描述提供上下文，丰富语义又反过来帮助界定边界。编码器侧，视觉编码器采用 SigLIP-2，音频编码器采用 Qwen3-Omni 中的音频变换器，文本骨干基于 Qwen3-VL。所有模态编码器与文本嵌入层冻结以保留预训练表达，融合模块、投影层与语言模型侧解冻参与更新，避免破坏已学到的表征能力。

优化器为 AdamW 配合余弦学习率调度，峰值学习率为 2 × 10-5 并衰减至 1 × 10-6。全部实验在 32 张 H800 GPU（图形处理器）上进行，总批量为 32，每卡 1 个样本，并使用全分片数据并行节省显存。所有定量结果为 3 个随机种子的平均值，显著性采用配对 t 检验，阈值为 p 小于 0.01，附录给出均值与标准差，从而排除随机波动对结论的干扰。

评测提示词沿用 LongVALE 的模板，分为时间定位、稠密描述与片段描述 3 种。定位要求给出从某时刻到某时刻的区间，稠密描述要求按时间分段列出事件，片段描述要求直接描述给定区间。推理采用采样解码，温度为 0.7，top-p 为 0.8，top-k 为 20，重复惩罚为 1.0，以兼顾多样性与自然度。单阶段联合训练让两任务相互增强，定位提供准确上下文，语义帮助界定边界，整体优于分阶段先后微调的替代方案。

### 公平对比下定位与描述提升是否成立

评测覆盖细粒度定位与描述两类任务。定位采用不同交并比阈值下的召回率与平均交并比，描述采用 BLEU-4、ROUGE-L、METEOR、CIDEr 与 SODAc，零样本问答采用首位准确率。公平性核查依赖同一 Qwen3-8B 骨干的复现对照，其原生融合为线性投影加简单拼接，在数值上等同于朴素拼接与串行排列对照，从而分离结构增益与骨干增益。

#### 公平对比与雷达总览

为一次性看清定位与描述的整体格局，可先观察左右两幅雷达图，注意外圈紫色轮廓与其他颜色轮廓的相对位置，以及横轴标签中 L 与 V 分别代表的两个数据集。左侧聚焦定位的召回率与平均交并比，右侧聚焦片段与稠密描述的多项自动指标，图例区分了不同参数规模的对照方法。

[![原论文 Figure 2：Comparison of (a) temporal grounding and (b) captioning performance on LongVALE (L) and VALOR-…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fe82bdfeaed2/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fe82bdfeaed2/figure-2.png)

*论文图 2：左右雷达图分别展示定位与描述多指标上本文方法与其他对照的相对位置（原论文 Figure 2）。*

左侧定位雷达的 8 个轴上，本文方法在 LongVALE 的 R@0.3 达到 41.34，R@0.5 为 27.61，R@0.7 为 15.49，在 VALOR-32K 的 R@0.3 为 39.25，R@0.5 为 38.67，R@0.7 为 37.98，平均交并比分别为 28.37 与 38.64，紫色面积在全部轴向上位于最外圈。右侧描述雷达同样显示紫色轮廓居外，例如片段描述的 CIDEr 在 LongVALE 为 31.46，在 VALOR-32K 为 42.09。两图共同表明定位与描述获得均衡提升，而非单侧优化。

#### 模态增益与泛化表现

为量化音频加入带来的绝对增益，下表对比仅视频、仅音频、简单拼接与本文方法的定位与描述分数，并给出相对仅视频的差值。该表保留了原表的全部行列与数值精度，可直接比较同列不同行的高低与方向。

| Architecture Modality | mIoU (G) | LongVALE CIDEr (C) | mIoU (G) | VALOR CIDEr (C) | AVQA | Zero-shot Acc. Music-AVQA |
| --- | --- | --- | --- | --- | --- | --- |
| Video Only | 17.1 | 24.5 | 22.4 | 26.8 | 68.4 | 28.2 |
| Audio Only | 4.2 | 8.6 | 5.1 | 10.4 | 50.1 | 31.5 |
| Naive Concat Baseline |  |  |  |  |  |  |
| Video + Audio | 18.2 | 24.1 | 22.5 | 18.9 | 70.1 | 35.4 |
| ∆audio (Concat) | +1.1 | −0.4 | +0.1 | −7.9 | +1.7 | +7.2 |
| Video + Audio | 26.4 | 28.5 | 35.1 | 38.2 | 85.0 | 58.1 |
| SynAV (Ours) |  |  |  |  |  |  |
| ∆audio (SynAV) | +9.3 | +4.0 | +12.7 | +11.4 | +16.6 | +29.9 |

在所展示的 6 个指标列中，简单拼接的音频增益微弱甚至为负，LongVALE 描述 CIDEr 下降 0.4，VALOR 描述 CIDEr 下降 7.9，VALOR 定位仅提升 0.1，说明语言模型空间未能有效利用原生听觉特征。相比之下，本文方法的增益在全部 6 列均为正，LongVALE 定位提升 9.3，VALOR 定位提升 12.7，VALOR 描述提升 11.4，音乐问答准确率提升 29.9，达到 58.1%。仅音频行分数远低于仅视频，证实视觉仍提供基础事实，但深度融合后听觉成为稳健推理的关键。

除上表外，原文完整 Table 3（本精简表未列出）报告的公平对比显示，传统方法在 LongVALE 的平均交并比为 11.0，换用更强骨干后复现对照升至 18.2，而本文方法达到 26.4，证实增益主要来自结构而非骨干。原文完整 Table 1 与 Table 2（本精简表未列出）报告的零样本结果显示，音乐问答达 58.1%，通用视频的 Video-MME 为 62.3%，MVBench 为 66.2%，后者略低于 Video-CCAM 的 67.4%，且在描述 CIDEr 上 Video-SALMONN 2 以 30.1 对 28.5 和 39.5 对 38.2 略占优，表明优势集中于定位与均衡协同而非纯描述。所有增益在 3 次运行下 p 小于 0.01，且评测均为自动指标，未含人工听测。

### 组件排列与扰动稳健性的消融证据

消融首先检验文本时间戳、交错排列与两阶段融合各自的贡献。下表从无任何机制的基线出发，逐步叠加 3 种设计，观察定位平均交并比与描述 CIDEr 在两个数据集上的变化。基线将未对齐异质特征直接拼接送入大语言模型，容易诱发训练不稳定，后续叠加旨在分离时间锚定与深度融合各自的作用。

| TT | Comp. IA | TSF | LV G | LV C | VA G | VA C |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  | 7.8 | 20.5 | 9.4 | 6.8 |
| ✓ |  |  | 11.5 | 22.1 | 14.2 | 12.4 |
| ✓ | ✓ |  | 16.2 | 25.4 | 21.5 | 25.6 |
| ✓ | ✓ | ✓ | 26.4 | 28.5 | 35.1 | 38.2 |

上表显示每种组件均带来一致提升。仅加入时间戳后，LongVALE 定位从 7.8 升至 11.5，VALOR 从 9.4 升至 14.2。再加入交错排列后分别升至 16.2 与 21.5。完整组合达到 26.4 与 35.1，其中融合阶段相对仅交错带来约 10.2 与 13.6 的定位提升，描述 CIDEr 也同步升至 28.5 与 38.2。基线 7.8 低于传统方法的 11.0，原文将其归因于模态干扰与时刻幻觉，幻觉率达 34.6% 对 8.7%。下表进一步对比串行与交错两种排列，固定融合配置仅改变顺序。

| Strategy | G | LV C | G | VA C |
| --- | --- | --- | --- | --- |
| Serial [Video; Audio] | 18.2 | 24.1 | 22.5 | 18.9 |
| Serial [Audio; Video] | 17.5 | 23.8 | 21.0 | 17.4 |
| Interleaved [V, A, V, A...] | 26.4 | 28.5 | 35.1 | 38.2 |

排列对比显示两种串行顺序性能接近，LongVALE 定位为 18.2 对 17.5，VALOR 为 22.5 对 21.0，说明语言模型将其视为独立长上下文而缺少跨模态感知。交错排列跃升至 26.4 与 35.1，定位提升约 8 至 14 个百分点，描述 CIDEr 也分别升至 28.5 与 38.2。这种同步感知使模型直接在序列内对齐语义与时刻。下表通过遮蔽实验检验模型是否真正依赖双流，而非偏向单一视觉。

| Model | V-Mask | LongVALE (mIoU ↓) A-Mask | V-Mask | Music-AVQA (Acc. ↓) A-Mask |
| --- | --- | --- | --- | --- |
| Naive Concat | 8.5 | 17.1 | 14.2 | 28.2 |
|  | (−9.7) | (−1.1) | (−21.2) | (−7.2) |
| SynAV (Ours) | 16.8 | 17.1 | 42.6 | 29.5 |
|  | (−9.6) | (−9.3) | (−15.5) | (−28.6) |

遮蔽结果显示简单拼接在视觉受损时崩溃，音乐问答从 35.4% 跌至 14.2%，下降 21.2 个百分点，而音频静音时仅下降 7.2 个百分点，证实其视觉中心偏置。相比之下，本文方法在视觉受损后仍保持 42.6%，音频静音后跌至 29.5%，下降 28.6 个百分点，表明对听觉流存在实质依赖。定位侧同样从 26.4 在两种遮蔽下分别降至 16.8 与 17.1。为直观理解这种依赖，可观察下图的时间定位条带与注意力分布，注意横轴时间与纵轴密度的对应关系。

[![原论文 Figure 4：Qualitative results of our framework discussed in the main paper.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fe82bdfeaed2/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fe82bdfeaed2/figure-4.png)

*论文图 4：单案例的时间区间预测条带与跨模态注意力沿时间的分布形态（原论文 Figure 4）。*

上半条带显示真值区间为 224.1 秒至 342.8 秒，本文方法预测为 200.5 秒至 350.5 秒，交并比达 0.79，而对照仅覆盖 195.0 秒至 255.0 秒，交并比为 0.21。下半直方图横轴为 0 秒至 420 秒，纵轴为概率密度，黄色为音频令牌，蓝紫为视频令牌。两者峰值均集中于 200 秒至 280 秒，与真值区间高度重合，且音频峰稍滞后于视频峰，反映先以视觉建立事实再以听觉锚定边界的协同过程。

### 开销依赖与复现选型的边界

尽管精度提升明显，上下文与显存开销仍是部署前提。交错密集令牌加显式时间戳使长视频序列变长，对语言模型上下文窗口提出更高要求。若直接处理超长视频，仍需在分块策略与显存预算之间做出安排，否则难以发挥其定位优势。下表在 H800 GPU 上以相同视频序列对比训练显存、推理速度与推理显存，可作为选型依据。

| Method | Train Mem (GB) | Speed (FPS) | Inf Mem (GB) |
| --- | --- | --- | --- |
| Video-SALMONN | 42.5 | 15.2 | 18.4 |
| LongVALE-LLM | 38.6 | 21.0 | 16.5 |
| SynAV (Ours) | 28.4 | 36.5 | 12.8 |

上表显示本文方法训练显存为 28.4 GB，低于对照的 42.5 GB 与 38.6 GB，推理速度达 36.5 FPS，高于 15.2 FPS 与 21.0 FPS，推理显存为 12.8 GB，低于 18.4 GB 与 16.5 GB。效率源于融合前 8 倍音频池化、视觉 2 乘 2 合并与编码器缓存。但遮蔽实验已表明模型重度依赖音频，在极端噪声或音频损坏时性能可能下降，实际部署需评估麦克风质量与压缩损伤的影响。

语言覆盖亦存在边界，当前指令调优以英语为主，多语与低资源语言的跨模态语义对齐尚未充分评估。复现方面，训练需 32 张 H800 GPU 与全分片并行，数据划分与提示词模板已公开，代码链接在论文中给出，资源清单标注为第三方可访问，未确认为作者官方维护，权重与一键运行状态原文未明确，复现需自行组织环境与数据。

工程选型上，若任务以精确定位与音视频协同问答为主，且音频质量可靠，本文的两阶段融合加交错时间戳值得优先考虑。若以纯描述生成为主，或音频经常缺失，则需权衡其在 CIDEr 上略低于描述专精模型的现象，并准备音频缺失时的回退策略。阅读附带定性案例时，可对照预测区间与注意力峰值是否落在真值附近，判断听觉是否真正参与决策。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长码率与通道数等信号规格，仅说明融合前对音频序列做 8 倍均值池化压缩，视觉令牌数保持不变并结合骨干自带 2 乘 2 空间合并，时间戳以文本形式逐帧插入序列
- **训练与评测数据**：组合训练使用 LongVALE 约 120,000 个训练样本 1,500 个验证样本 1,000 个测试样本，VALOR-32K 含 25,000 个训练视频 3,500 个验证视频 3,500 个测试视频并保留严格互斥测试子集，另含 VTimeLLM，零样本评测使用各基准官方测试集每集 1,000 至 5,000 个实例且训练未接触
- **算力与训练耗时**：32 张 H800 GPU 每卡 80 GB 显存，总批量 32 每卡 1 个样本，使用全分片数据并行，编码器输出缓存以支持多轮高效推理
- **核心超参数与配置**：AdamW 优化器配合余弦调度，峰值学习率 2 × 10-5 衰减至 1 × 10-6，推理采样温度 0.7 top-p 0.8 top-k 20 重复惩罚 1.0，结果为 3 个随机种子平均并做配对 t 检验
- **推理速度与部署开销**：H800 GPU 上训练显存 28.4 GB 推理速度 36.5 FPS 推理显存 12.8 GB，对照分别为 42.5 GB 15.2 FPS 18.4 GB 与 38.6 GB 21.0 FPS 16.5 GB，多轮时仅重算轻量融合模块
- **开源产物与协议状态**：论文脚注提及代码链接 <https://github.com/FlyingPTT/emnlp2026-find-synav> 资源清单将其记为第三方提及未确认为归属明确的作者资源权重提供与运行状态原文未明确说明
- **附录与补充材料要点**：附录给出效率对比扩展消融含归一化训练策略与时间锚定变体，三次运行均值方差与显著性分析，模态遮蔽稳健性，注意力计算方式，提示词模板，定性案例与风险伦理说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.4/10** | 创新 7.5/10 | 技术严谨 8.1/10 | 实验充分 8.4/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.581`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.581/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.581.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.581`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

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

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
