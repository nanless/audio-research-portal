---
title: "EvA: An Evidence-First Audio Understanding Paradigm for LALMs"
date: 2026-12-01
draft: false
description: "针对复杂声景中上游声学证据丢失先于推理成为瓶颈的问题， EvA 以冻结双编码器加分层聚合与时间对齐门控相加保留证据， 并在统一零样本下在 MMAU-Clean 感知子集取得 77.57% 的最佳开源感知成绩， 代价是保持全时长词元序列带来更长上下文开销。"
tags: ["数据集", "注意力机制", "模型融合", "音频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "证据优先如何改善大音频语言模型的声学感知"
paper_digest_original_title: "EvA: An Evidence-First Audio Understanding Paradigm for LALMs"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2047"
paper_digest_workbench_source_sha256: "86e42c3e68b20262d7a6fc39da52d4c5e81aea090d64b72b35c2c7961a3057d4"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2047/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2047.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频理解"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对复杂声景中上游声学证据丢失先于推理成为瓶颈的问题， EvA 以冻结双编码器加分层聚合与时间对齐门控相加保留证据， 并在统一零样本下在 MMAU-Clean 感知子集取得 77.57% 的最佳开源感知成绩， 代价是保持全时长词元序列带来更长上下文开销。"
paper_digest_reader_sections: [{"heading":"复杂声景中感知缺失为何先于推理成为瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双编码器时间对齐注入构成的证据优先总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分层聚合与门控相加如何在不压缩时长下保留证据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"事件有序字幕与证据问答如何支撑两阶段对齐微调","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一零样本评测下感知增益为何最突出","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分支消融与序列长度对比揭示非压缩价值","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"英语字幕与软边界等假设限制了何种部署复现","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xinyuan Xie"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shunian Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhiheng Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yuhao Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhiqiang Lv"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Liyin Liang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Benyou Wang"}]
paper_digest_abstract_sha256: "6bff0402a3386bd24a7ad4e01463e97d2e0c6bb5c5aa06834b7771b2b9294544"
paper_digest_sidecars: {"citation.bib":{"sha256":"f5b03464690c1dcb07ccb838e16d30f7b616924e2025ef0f4d9ed146e45c36fb","url":"/audio-research-portal/client/papers/2026-12-01/conference-f22a84e131cc3c055fa6404f/citation.bib"},"citation.json":{"sha256":"691eda9fc1d8a4efdf2c0b6c36e12f8b44305d89431401e136a40e287a559d57","url":"/audio-research-portal/client/papers/2026-12-01/conference-f22a84e131cc3c055fa6404f/citation.json"},"citation.ris":{"sha256":"4a7a6acc31d2ed154bbc9b758b07d391e6b82c336083bc9834fd228b01dcadb1","url":"/audio-research-portal/client/papers/2026-12-01/conference-f22a84e131cc3c055fa6404f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"eb71bf1bc2f8fbe9b3a01aa69a3ad1202fc9cfd1ec66214d45ff098eeed42566","url":"/audio-research-portal/client/papers/2026-12-01/conference-f22a84e131cc3c055fa6404f/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2047"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2047"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2047"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2047/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2047.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "590ac9ff38daeff0833e699c912bc33c2842a6e947494baa43b5534607ee4c7f"
paper_digest_api_reader_plan_sha256: "19d8fdd2367924c8ef88d790633492a952de7101294379911c394ac53b615e66"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "de6022fde2ca1ce826c515267b91ec9648456cfa2d27d01a66259821cf11ebec"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f4b9b39df1aea23031f62dca85b79a6448281dafda1f0136eceee1bf05e185b3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "65453e29950971c35c4e22af7004444fef4c5a9c0078213f0d9700d2034ca7bf"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "95420085e4821ef9e6f5debfc1dad66da8b46f3337b5992530ac50857a3fa682"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"}]
paper_digest_primary_method: "模型融合"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 证据优先如何改善大音频语言模型的声学感知

> 英文题目：*EvA: An Evidence-First Audio Understanding Paradigm for LALMs*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2047`
> DOI：`10.18653/v1/2026.findings-emnlp.2047`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2047/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2047.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 7.1/10 | 开源 3.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xinyuan Xie：机构信息未能从会议 PDF 纯文本可靠映射
- Shunian Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiheng Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Yuhao Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiqiang Lv：机构信息未能从会议 PDF 纯文本可靠映射
- Liyin Liang：机构信息未能从会议 PDF 纯文本可靠映射
- Benyou Wang：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 大音频语言模型以原始波形为输入，以文本回答为输出，需要在复杂声景中抽取声事件身份、边界与顺序等潜证据。在 MMSU 上模型与人类在感知上的差距达 48.4%，而推理上仅为 13.3%，感知反而成为更难的一环。论文把这一模式称为证据瓶颈，并指出三类加剧因素：只优化下游 SFT 与强化学习而无法找回上游已丢弃信息，以 Whisper 为代表的语音编码器偏重语言内容而压缩非语音线索，Q-Former 式压缩或无共享时间坐标的拼接使大语言模型难以联合使用两路证据。

**核心思路与方法架构：** 与最接近的单路 Kimi-Audio-7B 骨干相比，增量是增加一路 CED-Base 非语音流并做跨频带跨层聚合与时间对齐的非压缩注入，保留原音频词元序列长度。同一段音频同时送入 Whisper 路与 CED 路，CED 从第 4 层、第 8 层与末层取出隐状态，64 个 Mel 频带被划为 4 组，先经门控注意力把二维时频图压为一维时间序列，再以两级级联交叉注意力让高层语义依次吸收中层时序细节与浅层声学模式。Whisper 目标中心取 \(t_w[k]=k \cdot step_{mel}+center_{mel}\)，实现取 \(step_{mel}=8\)、\(center_{mel}=4\)，经基于 Mel 帧时间戳的覆盖加权线性插值对齐到 Whisper 时间线，再经各自投影以可学习门控标量相加注入。编码器全程冻结，第一阶段只训练适配器与聚合器，第二阶段再以 LoRA 更新大语言模型。

**关键实验与核心代价：** 在统一零样本协议下，MMAU-Clean 感知划分上 EvA 得 77.57，骨干 Kimi-Audio-7B-Instruct 得 66.18，EvA 高于骨干，推理划分上 EvA 得 64.17，骨干得 59.59，EvA 高于骨干。同一句式下 MMAR 感知为 59.79 对 56.79，推理为 59.45 对 58.72，MMSU 感知为 47.52 对 45.47，推理为 75.41 对 71.85，CochlScene 为 87.04 对 86.17，感知侧增益更大。人工开放标题评测有人类标注的标签召回与盲测偏好，CLAP（对比语言音频预训练相似度，越高越好 ↑）余弦与 R@1、R@5 只作神经代理指标，未用 MOS 或 UTMOS 等，人工与代理趋势一致。关键消融显示去掉跨层融合后 CLAP 余弦从 36.77 降至 28.63，Q-Former 替代为 36.24，低于完整 EvA。代价是两阶段各约 12 h 的 8×A100-80GB 训练，原文未披露 RTF 或时延等部署成本。

**适用边界与深读导览：** 结论依赖英文标题监督与 AudioSet-Strong 软边界先验，对多语语音、精确事件边界与专家级音乐分析覆盖不足，视觉消歧引入的视觉泄漏经 500 条抽查估计为 1.4%，去污染 split 移除了 149/1000 条 MMAU 样本。有项目页可对照试听现象与基线差异，不宜据此虚构听感。欲深究信息流不等式与插值权重含义可看下文方法概述和架构，欲核对感知与推理划分及去污染阈值可看下文实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 复杂声景中感知缺失为何先于推理成为瓶颈

大音频语言模型希望直接从声音中听懂事件与场景， 近年 Qwen2.5-Omni 与 Kimi-Audio 等系统在常规评测上表现亮眼， 但在包含细粒度时间线索的复杂声景中能力迅速下降。 论文把任务拆为感知与推理两类， 感知指抽取声学实体与事件顺序等任务相关证据， 推理指在已抽取信息上组合判断， 并用统一零样本流程对比模型与人类， 发现两者差距分布极不均衡。

为看清差距来源， 下段将展示官方像素图中的分组柱状对比， 横轴为 MMSU 与 MMAU ， 纵轴为性能得分， 每组包含模型感知人类感知模型推理人类推理 4 个柱并标注差值。 图中浅色柱为模型， 深色柱为人类， 蓝色系为感知， 橙色系为推理， 红色与灰色框分别标出感知与推理的人机差值， 可先关注 MMSU 感知柱的巨大落差。

[![原论文 Figure 1：Perception–reasoning performance gap comparison between models and humans.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a4e3d8a67ed/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a4e3d8a67ed/figure-1.png)

*论文图 1：模型与人类在感知与推理上的得分差距对比， 突出感知瓶颈（原论文 Figure 1）。*

像素显示 MMSU 左组中模型感知仅 42.8% 而人类感知达 91.2% ， 差值框标注 Δ48.4 ， 同组模型推理 73.5% 对人类推理 86.8% 差值仅 Δ13.3 。 MMAU 右组中模型感知 66.3% 对人类感知 81.1% 差值 Δ14.8 ， 模型推理 69.6% 对人类推理 82.8% 差值 Δ13.2 。 纵轴从 30% 起截断放大了视觉落差， 但数值本身表明感知差距远大于推理差距， 且模型分数为 Qwen2.5-Omni 与 Kimi-Audio 的平均。

作者据此提出证据瓶颈假说， 即当前系统更受限于上游感知而非下游推理。 论文归纳 3 类加重瓶颈的设计， 一是过度优化推理后端， 仅用监督微调与强化学习改进策略使用， 无法找回上游已丢弃的证据， 二是语音导向编码器偏好语言内容而压缩非语音线索， 三是双路径融合或经由查询模块有损压缩时序， 或未经共享时间坐标直接拼接， 都使大语言模型难以联合使用语音与非语音证据。

### 双编码器时间对齐注入构成的证据优先总体流程

EvA 以 Kimi-Audio-7B 为基座并保留其 Whisper 编码器与大语言模型主干， 新增一条以 CED-Base 为核心的非语音证据路径。 与最近基线相比， 实质增量是保留语音分支的同时引入跨频带跨层聚合器与时间感知插值对齐， 再经可学习门控相加注入， 全程不改变音频词元序列长度， 也无需改动主干结构。 Whisper 分支按 80 ms 步长对应词元时间线， 聚合后非语音分支有效步长为 160 ms ， 需上采样到同一时间线。

为建立端到端印象， 下段将展示官方架构像素图， 左侧大框为整体模型架构， 右侧小框为 EvA 路径放大， 底部为编码器多频带隐状态， 可沿箭头追踪从波形到文本输出的主路径与右侧支路的汇合点。 图中雪花标示冻结模块， 火焰标示可训练模块， 加号为融合点， 紫色条为大语言模型可观测序列， 建议先看左右虚线对应的放大关系。

[![原论文 Figure 2：Model architecture. The left half of the left panel shows the Kimi-Audio backbone, while the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a4e3d8a67ed/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a4e3d8a67ed/figure-2.png)

*论文图 2：双路径架构总览与 EvA 支路放大， 显示频率池化对齐与门控注入（原论文 Figure 2）。*

像素左侧下方音符波形同时送入 Whisper 编码器与 CED 编码器， 前者经适配器输出语音特征， 后者经聚合器输出多帧序列， 两路在加号处汇合为融合嵌入， 再经大语言模型可观测序列与带 LoRA 的大语言模型层得到文本输出。 右侧放大显示底部 4 个频带经频率池化门控汇聚， 再经两层交叉注意力得到聚合特征， 经时间感知加权线性插值得到对齐特征， 最后经门控与投影层注入主干。

取 1 秒音频为例， Whisper 按 80 ms 步长约产生 12 至 13 个音频词元位置， CED 按 160 ms 有效步长约产生 6 至 7 个聚合特征， 经插值后扩展为与 Whisper 相同的目标长度。 记批量与通道维度具体取值原文未披露， 频率聚合前为批量时间频带通道四维特征， 聚合后为批量时间通道三维特征， 对齐后为与目标长度一致的三维特征， 掩码标示音频词元位置并执行局部相加， 文本词元位置保持原嵌入不变。

### 分层聚合与门控相加如何在不压缩时长下保留证据

#### 频率域聚合分工

CED-Base 属于视觉变换器结构， 其隐状态天然保留频率轴， 论文利用这一二维频谱特性先做频率域聚合。 对浅层、中层与末层抽取的原始时频图， 模型在每一时刻对多个频带执行可学习的门控加权池化， 权重经归一化后动态聚焦当前最显著频带， 从而把二维时频图压缩为一维时间序列。 实现上 64 个梅尔频带被划为 4 组连续大组， 近似对应 0 至 8 kHz 范围内的 4 个频段， 加权在每一帧独立完成， 使瞬态与稳态线索在进入跨层融合前已按频率显著性重组。 两台编码器在训练中保持冻结， 聚合器从零训练， 使新模块稳定映射证据而不扰动预训练表示， 也为中浅层细节复用打下基础。

#### 跨层级联与时间对齐

跨层域采用自顶向下的 2 级级联交叉注意力， 先以高层语义特征为查询检索中层细节形成中间表示， 再以中间表示为查询检索浅层声学细节形成最终聚合特征， 每一步均带残差与层归一化。 这种内容自适应的检索允许高层语境按需找回低层瞬态与环境线索， 既避免仅用末层特征丢弃中浅层信息， 也不同于对所有输入共享同一组静态可学习查询的压缩做法。 聚合后的特征融合多频带与多抽象层级的声学证据， 为后续对齐提供更完整的非语音流。 对齐阶段采用时间感知覆盖加权线性插值， 把聚合特征放到 Whisper 时间线。 Whisper 侧步长约为 80 毫秒， 聚合后的非语音流有效步长约为 160 毫秒， 目标中心按每个词元 8 个梅尔帧与 4 帧偏移计算， 对每个目标时刻二分查找相邻非语音中心并求取钳制在 0 至 1 的插值系数。 分子按覆盖权重加权平均两侧特征， 分母按同样权重归一化， 覆盖权重衡量窗口与有效音频的重叠比例， 使填充或静音区贡献被压低， 边界附近仍能保持稳定。 当两侧均有效时为平滑过渡， 当系数取端点时退化为单侧取值， 实际以向量化实现避免逐帧循环， 并以极小常数保证数值稳定。

#### 等长注入与两类融合差异

2 分支各自经投影后在匹配的音频词元位置做门控相加， 序列长度保持不变， 无须改动大语言模型主干。 其中语音分支经由适配投影映射编码特征， 非语音分支经由聚合器内投影头映射对齐后特征， 掩码保证文本位置不受影响， 每个融合词元仍绑定具体时刻并同时携带语音与非语音证据。 可学习标量初值很小， 使训练初期接近原主干行为， 再逐步引入非语音证据， \(\alpha\) 的逐步放开保证注入过程平稳起步。 与之相比， SALMONN 式查询模块把长编码器序列映射为少量隐查询， 引入时序压缩瓶颈， 容易丢失短瞬态与细粒度结构。 GAMA 式拼接把异构流沿词元维直接拼接， 相邻词元可能来自不同编码器而非相邻时刻， 破坏单一有序时间线， 增加事件顺序建模负担， 而等长相加保留了短瞬态与事件顺序。

### 事件有序字幕与证据问答如何支撑两阶段对齐微调

#### 事件有序字幕与证据问答构建

数据侧先构建自有资源字幕集与问答集， 以 AudioSet-Strong 的时间定位标签为声学先验， 用 Gemini-2.5-Pro 转写为事件有序字幕， 再以 Whisper 提供语音存在判断， 以 OpenMu 提供音乐描述， 以 Qwen2.5-VL-72B 提供视觉消歧， 最后由 QwQ-32B 整合为音频聚焦字幕并派生问答。 该过程产生约 54,000 条字幕对应约 150 小时音频与约 500,000 条问答对， 闭合与开放比例为 2 比 3 。 字幕保留事件顺序与出现次数及音色响度等听觉特征， 问答仅以字幕为依据并附原文词句作为支撑片段， 避免编造听觉之外的事实， 也不在最终字幕中写入具体口语文本。

#### 两套混合与视觉泄漏审计

训练混合分为对齐与感知两套， 前者侧重把非语音证据映射到大语言模型输入空间， 后者侧重细粒度感知、时序理解与证据推理。 对齐混合在自有字幕之外还混入 AudioTime 等声音数据与 CommonVoice 等语音数据及音乐数据， 感知混合进一步加入计数、场景与音乐标签等问答， 总量分别达到十万级与百万级规模。 由于字幕流程曾用视频帧辅助消歧， 论文做事后视觉泄漏审计， 随机抽取 500 条字幕仅用文本判断是否含颜色衣着光照布局等纯视觉细节， 7 条被标疑似对应约 1.4% ， 部分如小型犬等仍可能从声音推断， 按保守口径计入， 未从训练中剔除。

#### 两阶段优化与评测执行

优化分两阶段， 均冻结 Whisper 与 CED-Base 以保留预训练表示。 第一阶段仅更新语音侧适配器与非语音侧聚合器及其投影头， 大语言模型冻结， 用文本词元上的下一词元交叉熵训练。 第二阶段继续更新 2 分支接口并经 LoRA 更新大语言模型查询键值输出投影， 不改多层感知机， 仍用同一文本交叉熵目标。 第一阶段训练 5 轮全局批量为 128 ， 第二阶段训练 2 轮全局批量为 256 ， 最大序列长度分别为 512 与 1024 ， 余弦衰减预热比例为 1% ， 优化器采用 AdamW ， 两阶段各在 8 张 A100 80 GB 上耗时约 12 小时。

推理与评测采用统一零样本流程与贪心解码， 最大生成长度为 1024 个词元。 对 MMAU 选项顺序做随机化以平衡正确答案位置， 避免模型偏好早期选项， 对 MMAU 去污染划分则用检索剔除疑似同源音频后再评测。 上述分工使对齐阶段先稳定融合接口， 微调阶段再提升复杂音频理解， 时序与细粒度感知能力在同一目标下逐步增强， 事件顺序与持续建模也更贴近真实声景。

### 统一零样本评测下感知增益为何最突出

评测覆盖 MMAU MMAR MMSU 3 套音频理解基准与 CochlScene 声景基准， 并按感知与推理重划子任务， 感知侧重声学实体抽取， 推理侧重组合判断。 为公平对比， 所有基线均在同一推理流程下复现， 贪心解码， MMAU 选项顺序已平衡， 并用 LAION CLAP 以 0.80 余弦阈值检索去重， 从 1,000 条中移除 149 条疑似同源音频得到 MMAU-Clean ， 其中感知移除 51 条推理移除 98 条， MMAR 与 MMSU 未发现确证同源而保留原划分。

#### 感知主导任务上的跨模态增益

下表展示 MMAU-mini 按声音语音音乐划分的细粒度结果， 指标为准确率方向越高越好， 对比包含 Qwen2-Audio 等强基线与 EvA ， 可先看平均列再分列比较声音与音乐等非语音相关增益。 该划分能检验非语音证据是否被保留， 声音与音乐列更依赖环境与乐器线索， 语音列更依赖语言内容， 若双路径有效则前两列应有更明显提升。

| Model | Sound | Speech | Music | Avg. |
| --- | --- | --- | --- | --- |
| Qwen2-Audio | 58.86 | 47.75 | 44.31 | 50.30 |
| Qwen2.5-Omni | 73.87 | 65.47 | 67.96 | 69.10 |
| Kimi-Audio | 74.77 | 62.35 | 64.24 | 67.12 |
| Audio-Reasoner | 65.77 | 66.07 | 66.17 | 66.00 |
| R1-AQA | 74.47 | 65.17 | 66.77 | 68.80 |
| EvA(Ours) | 80.78 | 68.47 | 74.65 | 74.63 |

在所展示的完整原表中 EvA 在声音 80.78% 语音 68.47% 音乐 74.65% 与平均 74.63% 四列均为最高， 相对 Kimi-Audio 基线优势明显。 论文原文完整 Table 2（本精简表未列出）还报告 EvA 在 MMAU-Clean 上 77.57% 与 64.17% ， 在 MMAR 上 59.79% 与 59.45% ， 在 MMSU 上 47.52% 与 75.41% ， 在 CochlScene 上 87.04% ， 感知增益普遍大于推理增益， 与证据优先预期一致。

#### 开放式字幕的人工评测与神经代理之分

下表为 AudioSet-Strong 开放式字幕的人工评测汇总， 含标签召回提及对象数对象准确率与盲测竞技场四列， 参评者为 5 名志愿者， 竞技场平局计半胜， 可先看召回与竞技场再看准确率是否以冗长换分。 与 CLAP 余弦等神经代理不同， 该评测直接判断字幕是否覆盖官方标签与可听对象是否真实可闻， 更贴近细粒度声学覆盖， 但样本与听众规模有限。

| Model | Label Recall | # Obj. Mentions | Obj. Acc. | Arena |
| --- | --- | --- | --- | --- |
| Step-Audio-2-mini | 58.6 | 191 | 67.5 | 43.2 |
| Qwen2.5-Omni | 57.9 | 166 | 78.3 | 55.1 |
| Audio-Reasoner | 51.9 | 128 | 85.9 | 64.2 |
| Audio-Flamingo-3 | 50.4 | 125 | 83.2 | 39.7 |
| R1-AQA | 47.4 | 123 | 84.6 | 39.1 |
| Kimi-Audio-7B | 31.6 | 80 | 71.3 | 25.3 |
| EvA | 60.2 +28.6 | 208 +128 | 84.1 +12.8 | 80.5 |

在所展示的完整原表中 EvA 标签召回 60.2% 提及 208 个对象与竞技场 80.5% 均为最高， 其中召回与对象数分别相对 Kimi-Audio-7B 高 28.6 个百分点与多 128 个， 对象准确率 84.1% 高 12.8 个百分点但并非最高。 Audio-Reasoner 对象准确率达 85.9% 与 R1-AQA 达 84.6% 均略高于 EvA ， 说明 EvA 以更多提及换来覆盖提升时仍保持较高准确， 而非单纯冗长， 且该人工评测未采用平均意见分等多听众量表。

### 分支消融与序列长度对比揭示非压缩价值

消融显示非语音分支在对齐与微调两阶段均带来增益， AudioCaps 上 CLAP 余弦等指标从无分支基线提升至双路径水平， 同数据第二阶段感知准确率在 3 套基准上分别提升 1.60 与 4.00 与 3.50 个百分点。 去掉自顶向下跨层融合后所有指标明显下降， 改用窗口级查询模块或去掉频率门控后首位检索质量下降， 频带遮蔽显示全 0 至 8 kHz 在多数基准最优， 仅语音导向的 MMSU 略有反复。

#### 去污染稳健性检验

为排除 AudioSet 同源音频的记忆效应， 论文以 LAION CLAP 为每条基准音频检索最近训练片段， 经人工核验确定 0.80 余弦为保守移除阈值， 仅 MMAU 发现确证同源而移除 149 条。 下表展示感知子集原始与去污染后得分及差值， 方向越高越好， 可先看 EvA 是否仍居首再看各模型下降幅度。

| Model | Original | MMAU-Clean | ∆ |
| --- | --- | --- | --- |
| EvA | 78.33 | 77.57 | −0.75 |
| Audio-Flamingo-3 | 76.78 | 73.90 | −2.88 |
| Qwen2.5-Omni-7B | 73.68 | 72.06 | −1.63 |
| R1-AQA | 73.99 | 72.06 | −1.93 |
| Step-Audio-2-mini | 70.28 | 66.54 | −3.73 |
| Kimi-Audio-7B-Instruct | 67.18 | 66.18 | −1.01 |
| Audio-Reasoner | 66.56 | 65.44 | −1.12 |

在所展示的完整原表中 EvA 去污染后 77.57% 仍为最高， 较原始 78.33% 仅下降 0.75 个百分点， 小于所有基线的下降幅度， 如 Audio-Flamingo-3 下降 2.88 个百分点与 Step-Audio-2-mini 下降 3.73 个百分点。 下表为推理子集的对应对比， 可对照观察是否同样保持优势， 以判断移除样本是否给 EvA 带来特异红利。

| Model | Original | MMAU-Clean | ∆ |
| --- | --- | --- | --- |
| Audio-Flamingo-3 | 74.15 | 71.50 | −2.65 |
| Step-Audio-2-mini | 71.79 | 68.58 | −3.21 |
| Qwen2.5-Omni-7B | 69.72 | 67.36 | −2.36 |
| EvA | 67.35 | 64.17 | −3.19 |
| R1-AQA | 65.88 | 62.87 | −3.01 |
| Audio-Reasoner | 65.73 | 63.39 | −2.35 |
| Kimi-Audio-7B-Instruct | 62.33 | 59.59 | −2.75 |

该表为推理子集原始与去污染对照， 7 个系统均回落约 2.35 至 3.21 个百分点， 最高仍为 Audio-Flamingo-3 的 71.50% ， EvA 以 64.17% 居中且回落 3.19 个百分点， 与各基线幅度相近， 表明移除样本未给 EvA 带来定向增益。

#### 序列长度对比的非压缩含义

为理解非压缩融合的上下文代价， 下图展示大语言模型输入词元数随音频时长变化的官方曲线， 横轴为音频时长， 纵轴为近似输入词元数， 可对比两条斜率差异， 判断全时序保留是否以更长上下文为代价。

[![原论文 Figure 8：Comparison of audio token sequence length after feature fusion.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a4e3d8a67ed/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6a4e3d8a67ed/figure-3.png)

*论文图 3：大语言模型输入词元数随音频时长变化， 对比非压缩与查询压缩斜率（原论文 Figure 8）。*

像素显示蓝色 EvA 按约 12.5 Hz 语义词元稳定爬升， 60 秒时达约 750 个词元， 橙色 SALMONN 查询窗口线斜率平缓得多， 60 秒时仅约 175 个词元。 两线均从原点出发单调递增无交叉， EvA 全程高于对照， 表明其保留全时序分辨率， 短瞬态与细粒度结构可直达大语言模型， 代价是长音频上下文更长， 而压缩做法虽省上下文却引入时序瓶颈。

### 英语字幕与软边界等假设限制了何种部署复现

#### 多语言监督与时序音乐局限

当前训练字幕与问答均为英文， 即使配对音频与评测基准包含多语言输入， 系统的多语言监督与评测仍显不足。 论文把更系统的多语言监督与评测列为未来工作， 在跨语言部署前需补充相应数据与检验， 不能默认英文证据能力直接迁移。 时序推理还受 AudioSet-Strong 软事件边界限制， 边界本身较粗糙使事件顺序与持续建模难以精确， 音乐分析也缺少音高和声等专家级概念， 这些短板与数据来源直接相关， 需在后续版本中补齐更精细的时序标注与音乐监督。

#### 频带划分与复现审计

附录频带试验把 64 个梅尔频带划为 4 个连续大组并对应约 2 kHz 的 4 个频段， 即 0 到 2 kHz、2 到 4 kHz、4 到 6 kHz 与 6 到 8 kHz， 在推理时以长度为 4 的二值向量决定各频段的遮蔽或保留， 试验共享同一单编码器主干且只改带掩码而不重训。 结果显示全频带在多数基准上占优， 在以语音理解为主的 MMSU 上个别受限频带组合略高， 说明宽带多带特征总体有益但贡献随任务而变。 场景识别对低频有温和依赖， 仅保留单窄带或遮蔽低频时表现趋弱， 但差异幅度较小， 低频需与中高频结合才最有效。

复现方面， 论文给出项目主页链接并表示将公开去污染脚本、匹配文件与划分元数据， 训练采用 8 张 A100 80 GB 且每阶段耗时约 12 小时， 两阶段均冻结编码器以保留预训练表示并稳定训练新模块。 推理采用贪心解码， 最大生成长度为 1024 个词元， 上述细节有助于对齐批量、序列长度与冻结策略并理解证据质量的边界。

视觉泄漏审计随机抽取 500 条字幕并以种子 42 固定抽样， 审计时仅提供字幕而不提供音频或视频， 若出现颜色外观衣着灯光布局等纯视觉细节则判为疑似泄漏， 而犬吠引擎钢琴掌声等可听来源不计入泄漏。 审计发现 7 条疑似纯视觉描述， 对应约 1.4%， 代表性短语包括复古式电话铃声、室内环境、小型犬与户外夜间氛围等， 按保守口径计入且仍保留在训练中， 审计本身既不能证明字幕完全无视觉信息， 也未移除此类样本。

#### 选型权衡与证据核验

选型上， 若任务集中于复杂声景的细粒度感知与事件顺序， 且希望在不改变序列长度的前提下增强非语音证据， 证据优先的双路径与等长注入更值得尝试。 若部署以推理为主且感知已足够， 或上下文与算力受限， 则需权衡全分辨率融合带来的开销， 并补做多语言与音乐专家概念等未评测范围的检验。 对于以语音问答为主的场景， 可先用单路径验证感知是否构成瓶颈， 再决定是否引入第二路径， 试听时可对照是否漏报非语音事件与语气转折， 从而判断增益是否来自证据补全， 避免把推理增益误记为感知增益。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Whisper 分支按 80 ms 步长对应音频词元时间线， 聚合后非语音分支有效步长为 160 ms ， 经时间感知线性插值上采样对齐， 目标中心按每词元 8 个梅尔帧与 4 帧偏移计算， CED 编码器 64 个梅尔频带划为 4 组， 融合后语义词元率约 12.5 Hz ， 采样率码率与通道维度具体取值原文未披露
- **训练与评测数据**：第一阶段对齐数据含约 54,000 条事件有序字幕对应约 150 小时音频及相关问答等共计 113,786 条， 第二阶段感知数据在字幕基础上加入约 500,000 条问答对等共计 1,063,172 条， 闭合与开放比例为 2 比 3 ， 字幕与问答均为英文， 评测用 MMAU MMAR MMSU CochlScene 与 AudioCaps 及 AudioSet-Strong ， 去污染后 MMAU-Clean 保留 851 条
- **算力与训练耗时**：两阶段均使用 8 张 A100 80 GB 以 torchrun 训练， 每阶段墙钟约 12 小时， DeepSpeed ZeRO-3 已准备但默认关闭， 编码器全程冻结以稳定训练新模块
- **核心超参数与配置**：第一阶段 5 轮全局批量 128 最大序列 512 学习率 1×10−3 ， 第二阶段 2 轮全局批量 256 最大序列 1,024 学习率 5×10−5 ， 优化器为 AdamW 二阶动量 0.95 权重衰减 0.1 余弦衰减预热 1% ， 大语言模型用 LoRA 秩 64 系数 64 丢弃 0.05 目标为查询键值输出投影且不改多层感知机
- **推理速度与部署开销**：评测用贪心解码最大生成 1,024 个词元， 融合保持原音频词元序列长度不增加额外长度， 延迟吞吐显存与参数量等原文未披露
- **开源产物与协议状态**：原文在摘要给出项目主页链接并表示将公开去污染脚本与划分元数据， 但本次未收到可验证的资源可用证明， 代码权重数据是否可下载与可运行原文未给出明确可验证状态， 附录说明数据仅限研究与复现并遵守原数据访问条件
- **附录与补充材料要点**：附录给出固定参数下数据处理不等式推导与链式法则直觉， 时间感知覆盖加权插值算法与向量化实现， 两阶段超参与 8 卡配置， 500 条字幕视觉泄漏审计 7 条疑似约 1.4% ， CLAP 余弦 0.80 去污染阈值与原始去污染对比， 频带遮蔽趋势与双路径结构对比

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.1/10 | 清晰度 5.5/10 | 影响力 7.1/10 | 开源 3.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2047`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2047/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2047.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2047`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：双路非压缩时间对齐注入保留序列长度，跨频带门控池化与两级跨层交叉注意力设计完整可核验。

- 核心优势：统一零样本下MMAU-Clean感知77.57较骨干66.18大幅提升，去污染后仍保持开源领先且下降更小。

- 核心优势：直接消融显示去跨层融合CLAP余弦36.77降至28.63，Q-Former替代仅36.24，另有跨架构复现增益。

- 主要短板：原文表4与表8对EvA对象准确率84.1与arena80.5列序存在排版出入，需按W/L/T折算核对。

- 主要短板：人工评测仅5名无偿志愿者小规模且未报告一致性，缺乏统计检验与置信区间支撑。

- 主要短板：未发现可验证官方代码权重数据集直链与许可，去污染脚本等仅称将发布，属未来承诺。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
