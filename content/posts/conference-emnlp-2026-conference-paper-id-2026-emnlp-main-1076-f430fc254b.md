---
title: "WnW: Waxing-and-Waning KV Cache for Long-Form Speech LLMs"
date: 2026-12-04
draft: false
description: "长音频预填充注意力集中于起始而解码注意力遍布全 clip 导致不可逆压缩崩溃为重复，WnW 以 5 个锚点头驱动潮汐头按块召回，在仅保留约 20% 音频词元时贴近完整缓存，代价是约 41% 合计存储与同步交换开销。"
tags: ["模型压缩", "高效推理", "语音", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "涨落缓存让长语音大模型在两成显存下保持可用转写"
paper_digest_original_title: "WnW: Waxing-and-Waning KV Cache for Long-Form Speech LLMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1076"
paper_digest_workbench_source_sha256: "3af5fcf86c1ffcaab8ba58a69a8d995c1db6019270c075704466fb885ed118f5"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1076/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1076.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "长音频预填充注意力集中于起始而解码注意力遍布全 clip 导致不可逆压缩崩溃为重复，WnW 以 5 个锚点头驱动潮汐头按块召回，在仅保留约 20% 音频词元时贴近完整缓存，代价是约 41% 合计存储与同步交换开销。"
paper_digest_reader_sections: [{"heading":"长音频使预填充保留集在解码时大面积失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三类头分工与可召回显存层次总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"离线分诊依据与按段保留的按步交换","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"百分之二十显存下贴近完整缓存的主线对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨语言跨任务与跨域的泛化表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"潮汐池容量与交换粒度的受控变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现核对及选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Informatics, Xiamen University"],"name":"Yiming Yao"},{"affiliations":["Alibaba Group"],"name":"Chenyang Lyu"},{"affiliations":["Alibaba Group"],"name":"Xuanfan Ni"},{"affiliations":["Alibaba Group"],"name":"Longyue Wang"},{"affiliations":["Alibaba Group"],"name":"Weihua Luo"},{"affiliations":["School of Informatics, Xiamen University","Key Laboratory of Digital Protection and Intelligent Processing of Intangible Cultural Heritage"],"name":"Yazheng Yang"},{"affiliations":["School of Informatics, Xiamen University","Key Laboratory of Digital Protection and Intelligent Processing of Intangible Cultural Heritage"],"name":"Jinsong Su"}]
paper_digest_abstract_sha256: "6c6d2324d45308f20d7f10fd71b87fb0622d2a6755574f901879b221f471d400"
paper_digest_sidecars: {"citation.bib":{"sha256":"088c900fc03f2983c4b533bd4973cce5d497dd2bd00b11a7816bfee940fcb2b8","url":"/audio-research-portal/client/papers/2026-12-04/conference-f430fc254b26253116ccd642/citation.bib"},"citation.json":{"sha256":"92618d07e3e73e493be6b4d442994696dd2327c5bec894b10bfaa5e86cdc7743","url":"/audio-research-portal/client/papers/2026-12-04/conference-f430fc254b26253116ccd642/citation.json"},"citation.ris":{"sha256":"fbbc7d61111093b14adbb23bf3fff9af74a9ff4357d265c07a73a91c2642d5d4","url":"/audio-research-portal/client/papers/2026-12-04/conference-f430fc254b26253116ccd642/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8c6d2c57416f8d3b79732d16c215f4fe6fa4d0410d9afd0660c99ec03967082d","url":"/audio-research-portal/client/papers/2026-12-04/conference-f430fc254b26253116ccd642/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1076"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1076"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1076"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1076/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1076.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c81825254bd8b307b2e1f8aa53796defe2d9f0b9c9d6e8fc7e0617ee15a8d15b"
paper_digest_api_reader_plan_sha256: "116ad0ca1f5e07190f182cde5f0a7b28b9064f80d4be8d870c656db202b66f2e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "851e4512aa2849a00aecc83ae0e025f688c8410a40a23052ade49d2546e35dd5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3da5a2bc76acaf6a7bd0f0b8ae9378eb41cdfc25ee9d5ccbc8f05ddf5f69dc8b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a7f2f5fbd3a760210ab83356d395929d18f3a3e98b4491c7ca96bb0d6ad0f728"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "33af7eba3a885ec819ae2e1d503e3b7759dc613dd1615d1b868ffaecb8c6b49c"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.compression","label":"模型压缩"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "模型压缩"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 涨落缓存让长语音大模型在两成显存下保持可用转写

> 英文题目：*WnW: Waxing-and-Waning KV Cache for Long-Form Speech LLMs*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1076`
> DOI：`10.18653/v1/2026.emnlp-main.1076`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1076/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1076.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 6.9/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yiming Yao：School of Informatics, Xiamen University
- Chenyang Lyu：Alibaba Group
- Xuanfan Ni：Alibaba Group
- Longyue Wang：Alibaba Group
- Weihua Luo：Alibaba Group
- Yazheng Yang：School of Informatics, Xiamen University；Key Laboratory of Digital Protection and Intelligent Processing of Intangible Cultural Heritage
- Jinsong Su：School of Informatics, Xiamen University；Key Laboratory of Digital Protection and Intelligent Processing of Intangible Cultural Heritage

## 📌 核心摘要

**问题与瓶颈：** 长语音使解码器中的键值缓存 (Key-Value cache, KV cache) 成为主导瓶颈。按 12.5 至 25 个音频 token 每秒计算，数分钟音频即对应数千个 KV 位置，数小时音频可达数十万个位置，其中音频约占总缓存的 70% 至 80%。现有压缩路线在预填充阶段依据提示注意力打分并永久丢弃低分位置，隐含假设预填充注意力可预测解码期注意力。论文在 LibriSpeech-Long 的 50 个开发集样本上用 Voxtral-Mini-3B 实测否定了该假设：来自首个回答 token 的预填充分布将 47.9% 的质量集中于前 10% 音频位置，前一半占 69.3%，而全解码累积分布仅将 9.8% 置于前 10%，两半接近 47.7% 与 52.3% 的均匀分布，两者在 K 为 100 与 500 时的前 K 交集 Jaccard 系数仅为 0.187 与 0.240，显著高于随机基线约 K 与总位置数之比在 K 为 100 时的 0.013，但远不足以支撑复用预填充排序。240 个头中每头 K 为 100 时的 Jaccard 系数在 0.006 至 0.641 间广泛分布，其中 27% 低于 0.1，静态保留集因此丢弃解码期大量需查询位置，在紧预算下退化为重复生成与无法终止。

**核心思路与方法架构：** 与最接近的 AudioKV 静态预算和 ArkVale 按查询相似度召回相比，实质增量是保留音频接地打分思想但以离线三角色可逆层级替代一次性取舍，并用少量观察头驱动解码期召回。沿一条 4 分钟长语音样本看，波形经特征提取变为每秒 12.5 个 token 的音频序列，与系统提示和用户提示拼接后进入 30 层解码器，每层含 32 个查询头与 8 个键值头。离线校准在 50 个 held-out 样本上为全部 240 个键值头计算语音得分 (voice score, VS) 与梯度敏感度 (head sensitivity, HS)，取乘积 VS 与 HS 排序划分角色：5 个锚头 (anchor heads) 在 GPU 常驻全部音频 KV 并输出当前相关区域信号，潮汐头 (tidal heads) 在 GPU 保留部分并将互补部分备份至 CPU 可按需取回，固定头 (fixed heads) 仅保留静态子集并永久丢弃其余。预填充按每段段长内取前 max(1, 向下取整 (保留率与段长乘积)) 个位置保证时间均匀覆盖，对 Voxtral-Mini-3B 段长为 25，对 Qwen2.5-Omni-3B 段长为 50，解码每步将全部锚头在音频位置的 softmax 权重聚合为当前位置分并清零以跟踪生成前沿，块得分为块内均值并取前 3 个块，对潮汐头取回其段互补的 CPU 备份，连续 3 步未选中则从 GPU 释放但保留 CPU 副本。整个过程无参数训练，仅做校准划分与推理期显存位置交换，限定于离线解码与仅压缩音频区，文本 KV 始终全保留。

**关键实验与核心代价：** 主基准为 LibriSpeech-Long 的 test-clean 与 test-other，在 Voxtral-Mini-3B 上 GPU 音频保留率目标为 0.2 时 WnW 的截断词错率 (Word Error Rate, WER ↓) 在 test-clean 为 6.23%，低于 AudioKV 的 192.58% 与 ArkVale 的 11.74%，与未压缩全缓存的 6.79% 接近，在 test-other 为 8.87%，低于 AudioKV 的 195.53% 与 ArkVale 的 14.75%，与全缓存的 8.86% 接近。在 Qwen2.5-Omni-3B 上 test-clean 对应数值为 WnW 的 15.31% 低于 AudioKV 的 131.30% 与 ArkVale 的 16.99%，与全缓存的 13.87% 接近，在 test-other 为 18.42% 低于 AudioKV 的 128.27% 与 ArkVale 的 21.16%，与全缓存的 16.80% 接近。跨语言与跨任务上，200 条 French ASR 的 WER 为 WnW 的 22.68% 低于 ArkVale 的 28.63%，全缓存为 20.42%，English 到 French 翻译的 sacreBLEU (↑) 为 WnW 的 38.21 高于 ArkVale 的 35.40 且接近全缓存的 38.48，57 例医疗对话的 WER 为 WnW 的 24.23% 低于 ArkVale 的 32.45%，全缓存为 23.47%。主导收益来自可召回池大小与联合打分：在保留目标为 0.1 时潮汐头数从 10 增至 70 使 WER 从 51.92% 变为 6.31%，逐段预填充在 0.1 时为 9.78% 低于全局取优的 13.11%，VS 与 HS 乘积在 0.1 时为 9.78% 低于仅 HS 的 36.41% 与仅 VS 的 124.66%。代价方面，同目标保留率下各方法 GPU 占用基本相同，WnW 在目标为 0.2 时 Voxtral-Mini-3B test-clean 实测组合保留率为 41.52% 而设备保留率为 22.25%，每步 CPU 到 GPU 传输至多为 1.04 MB，中位解码耗时在 26.7 至 27.8 ms 每 token 间波动不足 5%。

**适用边界与深读导览：** 结论成立依赖解码器自带随长度增长的音频 KV 缓存、离线一次解码、音频 token 严格按时间排序且与文本词级对齐，以及紧预算下召回通路被激活，高保留率下召回处于休眠。未覆盖流式识别、交叉注意力、transducer 与状态空间架构，也未在问答、对话与摘要等非转写任务上验证可靠增益，更换主干需重做按模型校准但更换语言、任务与领域时无需重校准。欲深究失配量化可看第 2.1 节与图 1，头划分与保留公式可看第 2.2 节与公式 1，块交换与聚合公式可看第 2.3 节与公式 2，主比较与完整数值可看第 3.6 节图 3 与表 5，泛化、消融与开销可分别看第 3.7 节至第 3.9 节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/XMUDeepLIT/WnW> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长音频使预填充保留集在解码时大面积失效

长语音把推理瓶颈从参数转向键值缓存。语音大模型以每秒 12.5 至 25 个音频词元的速度编码输入，数分钟录音可展开为数千个位置，音频部分常占总缓存的 70% 至 80%。在固定显存预算下压缩音频键值占用，是支持更大批量与更长录音的前提。此前文本与音频压缩多在预填充阶段一次性打分并永久丢弃低分位置，隐含假设预填充注意力能够预测解码时注意力。

在阅读具体数字前，请先看下一幅双面板曲线。上方面板展示逐位置注意力质量，下方面板展示累计质量，图例区分预填充与解码累积，灰色虚线标示均匀分布。横轴均为归一化音频位置，纵轴分别为质量与累计质量，平均来自 LibriSpeech-Long 开发集 50 个样本，可先对比两条曲线在起始与中段的相对高低。

[![原论文 Figure 1：Comparison of attention weights distribution on audio positions for both Prefill and Decode…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-1.png)

*论文图 1：预填充集中于起始而解码累积趋于均匀的注意力分布与累计曲线对比（原论文 Figure 1）。*

图中上方面板横轴为 0.0 至 1.0 的归一化位置，纵轴为注意力质量。偏红曲线为预填充，在最左端冲高超过 0.004 后迅速回落，中段长期贴近 0.0001 至 0.0002，末端再度上翘至 0.003 左右。偏蓝曲线为解码累积，从约 0.0017 回落后长期平稳在 0.0003 附近，仅末端小幅抬升。下方面板纵轴为累计质量，预填充曲线上凸并在起始段陡升，解码累积曲线紧贴均匀虚线，接近对角线，中段反而略高于预填充。

原文量化给出预填充质量的 47.9% 落在前 10% 位置，69.3% 落在前一半；解码累积仅 9.8% 落在前 10%，前后两半为 47.7% 与 52.3%，接近均匀。前 K 名位置的交叠以杰卡德系数衡量，在 K 为 100 时为 0.187，在 K 为 500 时为 0.240，远高于随机基线约 0.013，但远未达到可相互替代的程度。在 240 个头上该系数分布为 0.006 至 0.641，其中 27% 低于 0.1，说明错位普遍存在。

任何在解码前固定保留集且无恢复通道的方法，都会丢弃解码阶段实际需要的大量子集，与打分细节无关。失效形式在原文中记为重复与无法终止，极端压缩下截断词错率可超过 100%。语音的严格时序与词对齐结构提供了纠偏机会，注意力随生成前沿沿时间轴推进，若能把保留决策推迟到解码时刻并按需取回，就可修正预填充的误判，这正是后文 3 类头设计的动机。

### 三类头分工与可召回显存层次总览

与最近音频与文本压缩相比，改动集中在保留时机与存储层级。不可逆家族在预填充阶段固定集合，恢复通道缺失；可召回家族按每步查询相似度取回页面，缺乏音频结构感知；词元合并在预填充前融合相邻音频词元，同样提前承诺且误差逐层传播。WnW 保留词元身份，仅压缩音频区而文本提示与生成词元完整保留，通过离线分诊划分存储层级，再由锚点在解码时驱动按块取回，3 类头分别承担观测、机动存储与静态剪枝分工。

下一幅总览图概括完整流程，左侧为预填充阶段 3 类头的划分与备份去向，右侧为解码阶段按步选块与取回释放。图例用 4 种方块区分驻留、驱逐、召回与备份，虚线框标出一个选中块对应两段结构，可沿箭头跟踪取回路径，CPU 与 GPU 以水平虚线分隔。

[![原论文 Figure 2：Overview of WnW. Left (Prefill): KV heads are partitioned into three roles via offline VS×HS…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-2.png)

*论文图 2：三类头划分备份与锚点驱动按块取回释放的总览流程（原论文 Figure 2）。*

图中左侧以水平虚线划分上方 GPU 与下方 CPU。上方三行分别为锚点全蓝驻留，潮汐蓝粉相间并以红色箭头向下方灰色备份区复制互补部分，固定则以打叉标记永久丢弃。右侧上方为来自锚点的注意力驼峰，选中范围下方对应潮汐行的黄色取回块与粉色丢弃块交替出现，空位以虚线框表示。右侧虚线箭头按索引定位 CPU 备份，黑色实箭头将其装载回上方，CPU 副本在释放后依然保留以备重取。

以 Voxtral-Mini-3B 为例贯通 1 秒信号。1 秒音频约产生 12.5 个音频位置，解码器共 30 层，每层 8 个键值头，合计 240 个头，每个头持有约 13 组键向量与值向量，非音频键值完整保留。5 个锚点在该秒内全部驻留，其余头按比例保留。块宽 4 秒对应 50 个词元，步长 2 秒对应 25 个词元，装载与驱逐以段为粒度，1 秒样本不足一段时配额保证每段至少保留 1 个位置。Qwen2.5-Omni-3B 侧为 36 层每层 2 个键值头，1 秒对应 25 个位置，块与段分别对应 100 个与 50 个词元，隐层维度等细节原文未披露。

全模型权重在整个流程中冻结，不做梯度更新，仅在 50 个开发集样本上统计语音分数与敏感度以确定角色。推理采用半精度权重与贪心解码及默认对话模板。每解码步聚合全部锚点查询头的权重得到逐位置分数，块分数取段内均值后选取前 3 块，潮汐头取回其互补部分，连续 3 步未被选中则从 GPU 释放，CPU 副本始终保留。该节拍使保留决策随生成前沿推进而修正，弥补预填充早期固定集合的结构误差，新增取回只发生在潮汐头而不扩大 GPU 预算。

### 离线分诊依据与按段保留的按步交换

#### 分诊分数与 3 类划分

语音分数 \(VS_{l,k}\) 衡量注意力是否落在当前词的时间跨度内。对每个回答词元，强制对齐给出词级区间，经每秒词元数换算为音频索引区间，取该查询头前 K 名音频位置中落入区间者的比例，K 在 Voxtral 侧取 4，在 Qwen 侧取 8，约覆盖一个口语词。比例在回答词元与 50 个校准样本上平均，置信度低于 0.85 的词元舍去，再按分组查询的组大小 4 或 8 在组内平均，得到每个键值头的语音分数，例子为教学说明，不添加无来源数值。

头敏感度 \(HS_{l,k}\) 衡量回答损失对音频键的依赖强度，为损失对每个头音频键向量的梯度按二范数取模，再在音频位置、回答词元与校准样本上平均。两者乘积构成重要性，排序后前列语音头兼具音频贴合与损失关键，适合赋予召回能力，其余为固定头仅保留静态子集。语音头中前 5 个为锚点并全量驻留，提供最可靠的逐块信号，其余为潮汐头部分驻留互补备份至 CPU。语音头数随目标保留率调整，在 Voxtral 侧为 30、30、50、90，在 Qwen 侧为 9、9、15、27，分别对应 0.8、0.6、0.4、0.2 四档。

#### 块结构与交换节拍

音频位置按 4 秒窗与 2 秒步长划分为重叠块，每块含两段相邻段。Voxtral 侧每块 50 个词元每段 25 个词元，Qwen 侧每块 100 个词元每段 50 个词元。预填充时每个非锚点头按聚合的文本到音频注意力打分，在每段内取前列保留，数量为保留比例乘以段长向下取整且至少 1 个，保证无段被整体驱逐。潮汐头未选中部分送往 CPU 并保持可召回，固定头未选中部分永久丢弃，锚点头全部保留，非音频键值始终完整保留。

每解码步在全部层计算注意力后，把锚点查询头的权重在音频位置上求和，得到仅反映当前步的逐位置分数 \(A_{\tau}^{(s)}\)，步末清零以避免历史主导。块分数为块内均值，选取前 3 块。潮汐头在解码全程保持预填充选中部分常驻，移动的是 CPU 侧互补部分，选中块的互补段被取回，连续 3 步未被选中则释放，CPU 副本保留以备重取，滞后 \(\delta=3\) 缓冲了短期分数抖动并避免频繁抖动。

潮汐头与固定头共享比例式保留调度，保留比例为归一化重要性乘以系数 \(\lambda\) 后与 1.0 取小，非音频部分恒为 1。系数在校准集上调节以使实测显存占用 \(r_{GPU}\) 匹配目标。当系数较大时语音头全部饱和为 1，召回通路处于休眠，仅在显存预算收紧迫使系数脱离饱和后激活，这解释了高保留档下交换几乎不发生而低保留档下作用显著的现象，新增分工使有限取回预算集中于质量最敏感的头。

### 百分之二十显存下贴近完整缓存的主线对比

#### 双基座曲线与 24B 扩展

评测协议限定压缩范围为音频区，文本系统提示、用户提示与生成词元完整保留，实测保留率与目标可能相差数个百分点。主基座为 Voxtral-Mini-3B，跨模型检验为 Qwen2.5-Omni-3B，特征窗分别为拼接 30 秒窗与单一 300 秒窗。指标为经轻文本归一化后先截断至 1.2 倍参考长度再计分的截断词错率，翻译附加 sacreBLEU，替换删除插入以 jiwer 库统计。全部基线采用作者推荐超参，语音分数阈值统一为 0.85，推理为半精度贪心与默认对话模板。

下一幅双子图展示 LibriSpeech-Long 测试集整洁子集上截断词错率随显存保留率的变化，上为 Voxtral-Mini-3B，下为 Qwen2.5-Omni-3B。横轴自左向右保留率从 0.8 降至 0.2，纵轴为词错率，虚线为完整缓存，向上箭头表示超过 30% 的点，具体数值见原文附录，可先观察深蓝圆点与虚线的贴合程度。

[![原论文 Figure 3：Truncated WER vs. audio KV retention rGPU on LibriSpeech-Long test-clean.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-3.png)

*论文图 3：两种 3B 基座上截断词错率随音频显存保留率变化的双子图（原论文 Figure 3）。*

图中上图纵轴为 5% 至 30%，下图纵轴为 12% 至 30%。深蓝圆点代表本方法，在四档保留率下始终贴近虚线。上图浅蓝方块在 0.2 处抬升至约 12%，下图抬升至约 17%。黄色三角在 0.6 以下急剧上冲并很快超出显示上限，粉色叉号在多数档位位于顶部箭头区。两基座共同呈现不可逆方法随驱逐比例增大而急剧恶化、可召回方法避免不终止但仍有差距的排序，低保留档差距最为明显。

下表为 Voxtral-Small-24B 在约 20% 显存下的截断词错率，包含完整缓存与全部键值管理基线，整洁与混杂两列均越低越好。该表头数为 320，角色需重校准，块尺寸与锚点数沿用小模型配置，可检验优势是否随参数量保持，可直接对比各行在相同列上的相对位置。

| Method | 𝑟GPU | test-clean | test-other |
| --- | --- | --- | --- |
| Full Cache | 100% | 5.70 | 8.37 |
| WnW (ours) | ∼20% | 11.29 | 16.63 |
| ArkVale | ∼20% | 15.60 | 22.20 |
| Ada-KV | ∼20% | 110.51 | 113.05 |
| AudioKV | ∼20% | 95.02 | 98.74 |

表中完整缓存为 5.70% 与 8.37%，本方法为 11.29% 与 16.63%，可召回对比为 15.60% 与 22.20%，不可逆两行为 110.51% 与 113.05% 以及 95.02% 与 98.74%。在该展示表的压缩方法中本方法两列均为最低，但与完整缓存仍有约 5 至 8 个百分点差距，大于 3B 档的贴近程度，反映更强基座的下限更低。不可逆方法依然崩溃为重复与不终止。主线 3B 的完整数字见原文完整 Table 5（本精简表未列出），Voxtral 侧四档差距在 0.6 个百分点以内，Qwen 侧在 1.6 个百分点以内，高保留档可召回对比略优与其 100% CPU 镜像有关。

### 跨语言跨任务与跨域的泛化表现

为检验角色划分是否过拟合英语识别，原文在最激进的约 0.2 档下考察两个正交偏移与一个域偏移。LongSpeech 法语识别与英法翻译各取 200 条固定种子样本，医疗问诊 PriMock57 取全部 57 段模拟问诊，同一批样本跑遍所有方法。实测本方法在 LongSpeech 上为 22.25% 显存占用与 41.5% 合计，在医疗集上为 21.2% 与 40.46%，合计含可召回 CPU 部分，高保留档合计与显存占用重合。

下表汇总 3 种偏移下的自动指标，法语识别与医疗对话为截断词错率越低越好，翻译为 sacreBLEU 越高越好，保留率栏统一为约 20%。所有方法共享相同样本与截断规则，翻译截断方式与识别一致，缺人工听测，仅以自动指标为准，可对照完整缓存行的位置判断绝对损失。

| Method | 𝑟GPU | LongSpeech asr-fr↓ | en2fr↑ | PriMock57 WER↓ |
| --- | --- | --- | --- | --- |
| Full Cache | 100% | 20.42 | 38.48 | 23.47 |
| Ada-KV | ∼20% | 112.91 | 2.99 | 106.43 |
| AudioKV | ∼20% | 105.00 | 5.22 | 103.83 |
| ArkVale | ∼20% | 28.63 | 35.40 | 32.45 |
| WnW (ours) | ∼20% | 22.68 | 38.21 | 24.23 |

表中完整缓存为 20.42%、38.48 分与 23.47%，本方法为 22.68%、38.21 分与 24.23%，在该展示表的压缩方法中识别两列最低而翻译列最高。相对完整缓存损失为法语 2.3 个百分点、翻译 0.27 分、医疗 0.76 个百分点。不可逆两行词错率超过 100% 且翻译接近 0 分，表现为假设远长于参考而无法终止。可召回对比为 28.63%、35.40 分与 32.45%，在该展示表的三列中均落后于本方法，说明仅有召回而无分诊仍不足，角色划分未紧密过拟合校准分布。

词元合并基线的完整数字见原文完整 Table 1（本精简表未列出），在 20% 与 40% 处崩溃至 100% 以上，在 60% 处为 10.04% 与 11.00%，在 80% 处才回落至 6.47% 与 8.94%，接近本方法在 20% 处的 6.23% 与 8.87%，说明提前合并同样受限且层间误差传播加重损失。匹配的重校准研究显示英语变化至多 0.04 个百分点，法语变化 1.12 个百分点，85 个潮汐头中保留 76 个，阈值放宽后语音分数相关达 0.974，且法语重校准并未提升法语效果，表明角色反映稳定行为而非窄分布拟合，跨语言跨任务复用同一套角色仍能保持取回精度。

### 潮汐池容量与交换粒度的受控变化

#### 容量与粒度消融

消融均在 LibriSpeech-Long 整洁测试集上以截断词错率报告，前两项在 0.1 与 0.2 双档下对比以观察召回通路是否激活，第三项固定在 0.1 档。语音头数扫描时重调系数使显存占用对齐目标，锚点始终全驻留，因此质量变化反映潮汐池扩大而不扩大显存预算的效果。预填充粒度对比共享相同分诊、保留与交换，仅改变段内配额有无，解码交换逻辑保持一致。

下表为约 20% 显存下的超参敏感性扫描，左侧为块时长从 0.96 秒至 7.68 秒的词错率，右侧为锚点数从 1 至 20 的词错率。默认块为 4.00 秒与 5 个锚点，可观察宽范围内的波动幅度，判断默认配置是否为窄调优结果，表中数值为截断词错率越低越好。

| Chunk size Value | Chunk size WER | Anchor count Value | Anchor count WER |
| --- | --- | --- | --- |
| 0.96s | 6.45 | 1 | 6.22 |
| 1.92s | 6.29 | 3 | 6.23 |
| 4.00s (default) | 6.23 | 5 (default) | 6.23 |
| 5.76s | 6.26 | 7 | 6.20 |
| 7.68s | 6.23 | 10 | 6.21 |
|  |  | 15 | 6.23 |
|  |  | 20 | 6.22 |

表中块尺寸对应词错率为 6.45%、6.29%、6.23%、6.26%、6.23%，锚点数对应为 6.22%、6.23%、6.23%、6.20%、6.21%、6.23%、6.22%，8 倍块范围与 20 倍锚点范围内波动至多约 0.3 个百分点，表明默认配置非窄调优结果。容量与信号的完整消融见原文完整 Table 3（本精简表未列出），语音头从 10 增至 70 在 0.1 档将词错率从 51.92% 降至 6.31%，在 0.2 档仅移动不足 0.5 个百分点；按段与全局在 0.1 档为 9.78% 相比 13.11%，在 0.2 档差距收窄至 0.04 个百分点；乘积信号为 9.78%，仅敏感度为 36.41%，仅语音分数则无法终止。

#### 显存曲线与召回开销

下表为潮汐头数从 35 增至 235 时的运行时影响，测试条件为单张 A100 与批量大小 1 下 64 个样本。解码耗时为中位毫秒每词元，传输量为平均每步 CPU 到 GPU 的数据量，显存占用栏为实测值，可观察传输随潮汐规模的变化斜率。

| Config. | 𝑟GPU | ms/token | MB/step |
| --- | --- | --- | --- |
| 35 tidal heads | 21.7% | 27.2 | 0.05 |
| 75 tidal heads | 21.4% | 26.8 | 0.20 |
| 115 tidal heads | 21.0% | 26.7 | 0.40 |
| 155 tidal heads | 20.5% | 27.4 | 0.62 |
| 195 tidal heads | 20.1% | 27.5 | 0.82 |
| 235 tidal heads | 19.7% | 27.8 | 1.04 |

表中显存占用从 21.7% 缓降至 19.7%，传输量从 0.05 MB 每步线性增至 1.04 MB 每步，解码耗时在 26.7 ms 至 27.8 ms 每词元之间波动，6.7 倍潮汐范围内变化不足 5%。在固定显存预算下召回并非主要瓶颈，同步发出仍可维持该水平，重叠优化可进一步隐藏开销，潮汐头是唯一产生传输的头类型，锚点全驻留与固定头不参与交换因而无额外搬运。

下一幅曲线展示 4 分钟样本在解码步推进中的 GPU 键值缓存大小，每种方法在四档保留率下各有一条曲线。竖虚线标示真实文本长度，可观察超线延续表示未能终止，横轴为解码步，纵轴为缓存 GB 数。

[![原论文 Figure 4：GPU KV cache size across decoding steps for a 4-minute LibriSpeech-Long sample (VoxtralMini-3B).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/415876d4e9d9/figure-4.png)

*论文图 4：解码步推进中 GPU 缓存占用线性增长与终止情况（原论文 Figure 4）。*

图中横轴为解码步，刻度标至 800 但部分超线延续至约 900，纵轴为缓存 GB 数 0.0 至 0.3 以上。灰色虚线为完整缓存，起点约 0.30 GB 并随步线性爬升。4 组曲线随步上升因生成词元完整保留，同档足迹基本重合，词错率差异来自预算用法而非显存量。竖虚线约在 620 步处，超线延续者未能终止，低保留档下黄色与粉色明显超线。原文图注称本方法有轻微振荡反映块交换，但在现有像素下深蓝曲线均呈平滑直线，未见可辨认锯齿。

### 假设边界与复现核对及选型建议

方法假设离线解码与音频区限定压缩，非音频键值与生成词元完整保留，高保留档下召回通路休眠，需解耦语音头数与系数才能在富余显存下保持召回。离线分诊以语音得分与梯度敏感度乘积排序，5 个锚点头全量驻留显存并逐拍聚合注意力指示当前所需音频区，潮汐头按前 3 块召回互补部分并在连续 3 步未选中后释放，固定头仅保留预填充每段内优选子集且无召回通路。同步发出的 CPU 到 GPU 传输虽实测开销有限，仍可用计算流重叠隐藏。机制不迁移至交叉注意力、转换器与状态空间结构，因其无长度相关的音频键值缓存可管理，非转写问答、对话与摘要需基座在这些任务上先达到可靠质量。

评测均为自动指标，未设人工听测，截断规则先将假设截至 1.2 倍参考长度再计分，防止不终止假设的插入误差无限膨胀，同时隔离前缀转写质量。解码采用贪心策略与半精度权重并沿用默认对话模板，词错率以开源工具计分而翻译以公共翻译分数计分。Voxtral 侧贴近完整缓存 0.6 个百分点以内属贪心与截断波动，非真实质量差异。Qwen 侧音频基线高于文献记载，原文归因于非公开实现、分组查询粒度、提示模板与最大生成长度及计分差异，且全流程对所有方法一致。方差、置信区间与失效外案例未系统报告，失效集中表现为重复。

原文称代码、实验脚本、配置与数据集指引将发布于文内地址，本次证据显示该链接为第三方提及且暂时未能确认可达，归属未确认为作者资源，不宜径直写作作者已公开或可访问。数据集含 LibriSpeech-Long 整洁与混杂共 270 个与 207 个样本、LongSpeech 法语与翻译各 200 条、医疗问诊 57 段，校准集为 50 个开发集样本且与测试集不重叠。音频按 12.5 个与 25 个词元每秒切分为 4 秒宽 2 秒步长的交叠块，预填充在每段内按保留比例优选以保证时间均匀覆盖。关键超参为语音头数、5 个锚点、前 3 块与滞后 3 步，附录另给 24B 扩展、敏感性、跨集校准、校准细节与基线超参。

选型上显存收紧至约 20% 且需保持可用转写时优先考虑本方法，其 CPU 合计约 41% 至 42%，5 个锚点全驻留开销有限。显存充裕且愿保留 100% CPU 镜像时可召回对比亦可接受，但低保留档精度差距拉大。不可逆压缩在 0.6 以下急剧恶化，不宜用于长音频。流式识别需共享单调增长缓存并随输入追加，原文仅验证离线情形，部署前应在目标语言、任务与域上复测截断词错率与翻译分数，确认分诊角色与块节拍依然适用。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Voxtral-Mini-3B 每秒 12.5 个音频词元，块宽 4 秒 50 个词元，步长 2 秒 25 个词元；Qwen2.5-Omni-3B 每秒 25 个词元，块 100 个词元，段 50 个词元；目标显存占用 80%、60%、40%、20% 四档，约 20% 档合计约 41% 至 42%；解码耗时中位约 26.7 ms 至 27.8 ms 每词元，原文未披露采样率与 RTF。
- **训练与评测数据**：无模型训练阶段，仅冻结推理与校准统计；校准集为 LibriSpeech-Long 开发集整洁子集 50 个样本，与测试集不重叠；评测为测试集整洁 270 个与混杂 207 个样本，LongSpeech 法语识别与英法翻译各 200 条固定种子样本，PriMock57 医疗问诊 57 段。
- **算力与训练耗时**：无模型训练阶段，仅冻结推理与校准统计，原文未披露校准用硬件；运行时为单张 A100，批量大小 1，64 个样本测得中位耗时；推理采用半精度权重与贪心解码。
- **核心超参数与配置**：语音头数 Voxtral 侧 30、30、50、90，Qwen 侧 9、9、15、27，对应 0.8 至 0.2 四档，锚点 5 个，前 3 块，滞后 3 步，块宽 4 秒步长 2 秒，语音分数前 K 为 4 与 8，置信度阈值 0.85，贪心解码，截断比 1.2。
- **推理速度与部署开销**：约 20% 显存下单步传输 0.05 MB 至 1.04 MB，随潮汐头数线性增长；中位耗时 26.7 ms 至 27.8 ms 每词元，波动不足 5%；显存占用实测约 19.7% 至 22.4%，合计约 41% 至 42%；原文未披露吞吐与峰值显存。
- **开源产物与协议状态**：原文称代码、脚本、配置与数据集指引将发布于文内地址，本次证据显示该链接为第三方提及且暂时未能确认可达，归属未确认为作者资源；附录给出数据集来源与基线超参，是否可直接运行原文未明确。
- **附录与补充材料要点**：附录含完整主结果、24B 扩展、块与锚点敏感性、跨集校准稳健性、语音分数与敏感度计算细节、基线超参与合并基线阈值校准，以及仅做语言润色与代码排错的智能助手使用声明。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 6.9/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1076`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1076/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1076.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1076`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Voxtral与Qwen双3B主干20%保留率下接近全缓存并大幅超越不可逆与可召回基线，且跨法语翻译医疗一致领先。

- 核心优势：以VS与HS乘积三角色划分与锚头驱动块交换构成可逆存储层级，失配诊断与召回机制闭环可验证。

- 核心优势：直接消融证明联合打分与逐段覆盖缺一不可，块尺寸与锚头数在宽范围平坦非窄调优。

- 主要短板：跨语言重校准时5个锚头仅2个重合，锚头稳定性弱于85个潮汐头中保留76个的稳定性且需按模型重校准。

- 主要短板：运行时仅单A100批量1中位值未验证大批量并发压力，且Qwen上AudioKV高于原报告跨文比较需谨慎。

- 主要短板：代码仓库尚未可达仅承诺未来发布数据集指引，未发布权重与数据集，复现产物缺口明确。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
