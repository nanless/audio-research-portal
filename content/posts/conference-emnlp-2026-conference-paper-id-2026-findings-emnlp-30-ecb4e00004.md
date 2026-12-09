---
title: "Egocentric Spatial Reference Resolution under ASR Noise in Traditional Chinese Conversational Navigation"
date: 2026-12-07
draft: false
description: "针对繁体中文导航对话中自我中心表述经语音转写后难以对应绝对方向的问题，论文构建 10,000 例 COR 诊断基准并用分阶段训练的结构化三步推理实现干净文本 99.6% 与转写输入 95.7% 的准确率，代价是依赖离散曼哈顿网格与合成语音噪声而未覆盖真实自发语音与连续几何。"
tags: ["基准测试", "数据集", "课程学习", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音转写噪声下自我中心空间指代的朝向解析"
paper_digest_original_title: "Egocentric Spatial Reference Resolution under ASR Noise in Traditional Chinese Conversational Navigation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.30"
paper_digest_workbench_source_sha256: "ae012b190fa3c58c421736bcdeb202a4b179b70136f8208eab35521970b06f0b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.30/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.30.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对繁体中文导航对话中自我中心表述经语音转写后难以对应绝对方向的问题，论文构建 10,000 例 COR 诊断基准并用分阶段训练的结构化三步推理实现干净文本 99.6% 与转写输入 95.7% 的准确率，代价是依赖离散曼哈顿网格与合成语音噪声而未覆盖真实自发语音与连续几何。"
paper_digest_reader_sections: [{"heading":"说话人视角表述为何在语音转写下难以对应绝对方向","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三段式流程如何把转写文本与坐标拼成朝向判断","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分阶段课程与三步推理如何稳定学习","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主测试与不同转写损伤下准确率如何变化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉坐标与结构化推理后性能如何崩塌","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"网格简化与合成语音带来哪些适用边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yu-Ti Huang"}]
paper_digest_abstract_sha256: "81be5fb8a33d76f92b1a6647cc635bec9f3f4d6acd3f92c00e9573362403233d"
paper_digest_sidecars: {"citation.bib":{"sha256":"18a60d5e465e5a54e01f461d1eef47d78f64b3fafa0a7a3ce34b9d10d65d7dc7","url":"/audio-research-portal/client/papers/2026-12-07/conference-ecb4e0000470dfe3188d0e62/citation.bib"},"citation.json":{"sha256":"1ff00ebea4ce41730895a16795d1356b8df59fe08268ba4c7a1e4aea660d9031","url":"/audio-research-portal/client/papers/2026-12-07/conference-ecb4e0000470dfe3188d0e62/citation.json"},"citation.ris":{"sha256":"42d4f5dce21fb672f199b855a20bd876024e8e47d6cb5b5e393903f786e76e53","url":"/audio-research-portal/client/papers/2026-12-07/conference-ecb4e0000470dfe3188d0e62/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9d91be736df0036f7de27bf31d2f5af3a251a1ef0bbef19dd0f6093b27cb63f4","url":"/audio-research-portal/client/papers/2026-12-07/conference-ecb4e0000470dfe3188d0e62/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.30"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.30"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.30"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.30/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.30.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3532baaf08ffc18ea8c3600325cdf5260608862ffb9ae47e8ceb1c41aca26c5a"
paper_digest_api_reader_plan_sha256: "82aa199c286cb02283e0dcdbed3433769929d9678e3690659137adf3af21111a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "67440789ffa51c73794183ae26f3a9cdac94625e29d47867a577e587e44a4793"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b13053d17973656ab3d5d1ecabb04c6de5a760dca95b9d3cddfab6c277bca560"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "29a6d00edccd41f00ead99b7af300920ff3bbcf6194458759e4ba5e2ccd6a7d2"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c6fbe977a27de51730fb288c3c1fc776382b53be2aabde24d05347cb89f674d5"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "课程学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语音转写噪声下自我中心空间指代的朝向解析

> 英文题目：*Egocentric Spatial Reference Resolution under ASR Noise in Traditional Chinese Conversational Navigation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.30`
> DOI：`10.18653/v1/2026.findings-emnlp.30`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.30/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.30.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.3/10 | 技术严谨 6.4/10 | 实验充分 5.9/10 | 清晰度 7.1/10 | 影响力 3.8/10 | 开源 10.0/10 | 可复现 8.1/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Yu-Ti Huang：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 本文处理繁体中文口语导航中的自我中心空间指代解析，输入为说话人视角描述与结构化地标坐标，输出为北、南、东、西四类绝对朝向。现实链路常经由语音识别转写，谐音替换、字形偏移、填充词与语序变化会遮蔽空间关系与视角线索，几何计算本身并非主要难点。已有对话导航与具身推理多假设英文输入与完整地图或全球参照，侧重端到端导航成功，难以分离转写噪声与语言变异引入的接地失败，繁体中文场景下的诊断工具仍然缺失。

**核心思路与方法架构：** 与直接套用固定字符串匹配与映射规则的最接近基线相比，本文保留几何标注逻辑但改用可学习的分解推理来容忍噪声转写，训练阶段仅用干净文本而将含噪转写留到评测。以 1 条样本为例，输入为转写文本加序列化坐标，形如转写描述加用户位置与邻近地标在 50 × 50 网格中的坐标，模型先抽取自我中心关系与参照地标，再由坐标差向量计算地标绝对方向，最后按相对到绝对映射表推断朝向并输出三步可解释轨迹。基座采用 Taiwan-LLM-13B-v2.0-Chat 并以 LoRA 增量实现课程学习，语音经 16 kHz 单声道合成再识别得到转写，推理为离线整句处理，从而把语言接地不确定性与几何计算解耦。

**关键实验与核心代价：** 在 Gongguan 区域主测试集 1,500 个样本上，结构化多步推理模型在干净文本上方向准确率为 99.6%，在语音识别转写输入上保持为 95.7%，高于规则基线在转写输入上的 39.51%，而规则基线在干净文本上为 99.86%。按字错率划分，转写完美时准确率为 99.6%，轻微噪声时为 97.8%，中度噪声时为 95.4%，重度噪声时为 92.1%，随噪声加重单调下降。消融显示仅转写文本直接预测为 16.2%，加入坐标后为 26.4%，引入结构化推理后提高至 95.7% 且格式错误率从 3.0% 降为 0.0%，直接微调基线则因格式崩溃仅为 12.8% 且格式错误率高达 50.4%。工程代价方面，基座为 Taiwan-LLM-13B-v2.0-Chat，采用 4 位量化 LoRA 微调，秩为 16，缩放系数为 32，丢弃率为 0.05，训练 5 轮，批量为 1 并累积 32 步，学习率为 5 × 10−5，最大序列长度为 768 个词元，以 bfloat16 精度在 NVIDIA A100 上训练，转写采用 Whisper-base 中文模型在 16 kHz 单声道上贪心解码，原文以准确率与格式错误率为代价口径，未实测时延或 RTF。

**适用边界与深读导览：** 结论成立依赖曼哈曼网格轴对齐假设与确定性标注协议，不覆盖对角或连续空间关系，转写噪声仅来自受控合成再识别流程，未包含真实自发语音的韵律、口音与多样不流畅，评测集中于繁体中文与单一基座模型。原文声明代码与数据集按 MIT 许可证公开，可对照文本与坐标实例复核失效模式。欲深究三步监督顺序、映射表与提示模板及三类失效示例，可查阅下方方法概述和架构、细节详述与实验结果章节。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/yu-ti-huang/Conversational-Orientation-Reasoning> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 数据相关资源：<https://huggingface.co/datasets/yu-ti-huang/Conversational-Orientation-Reasoning> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说话人视角表述为何在语音转写下难以对应绝对方向

自我中心空间指代要求把“我右侧的出口” 这类以说话人为原点的描述，转换为北、南、东、西这类与世界坐标固定的朝向标签。论文用公馆捷运出口 2 的例子说明，若用户说餐厅 5 在我的右侧，则标注面向为北方。这种转换看似简单几何，却依赖两个前提能够同时成立，一是正确抽取出空间关系词与参照地标，二是正确算出地标相对用户的绝对方向。

#### 三步推理的分工

论文把朝向推断拆成 3 个环节。第一是关系抽取，从转写文本中识别自我中心关系与参照地标，关系覆盖前、后、左、右 4 类，模糊表达则允许多个合理解释。第二是坐标方向判定，根据用户位置与地标坐标求相对向量，取绝对值较大的主轴定出东、西、南、北。第三是朝向综合，把绝对方向与自我中心关系按映射规则对齐，得到说话人面向。训练时按课程顺序逐段引入，推理时保留完整推理痕迹以便归因，但不强制模型逐步执行。

为分离语言噪声与几何计算，空间侧固定为公馆地区的真实布局投影，网格提供 2,500 个可能位置，避免模型靠记忆坐标映射取巧，也排除对角情形。语音侧先由清晰文本合成语音再转写，保持空间语义不变，只引入可刻画的转写误差，字符错误率作为噪声代理指标。输入把转写文本与坐标序列化为统一序列，训练只用清晰文本，转写文本仅在评测时出现，由此观察语言理解在噪声下的退化，而非录音条件带来的额外变化。

#### 评测条件的安排

已有主流路线难以诊断这类瓶颈。多数导航工作假设可以直接获得全球定位信号、详细地图或固定参考系，主要处理英文输入，并以端到端导航成功率作为评价。多模态推理与大型语音语言模型多关注已知朝向下的规划、转写质量或意图识别，即使引入思维链，也未把语音转写后的文本当作带噪声的语言模态来研究。于是，当系统在噪声下走错方向时，研究者无法区分是几何算错还是语言理解错，尤其缺乏非英文对话场景的受控证据。

为此，论文提出诊断基准 COR，用 10,000 个实例把几何固定下来，只让语言噪声变化。每个实例包含一句繁体中文自我中心话语、离散 50 × 50 网格上的结构化地标坐标，以及北、南、东、西中的朝向标签或标签集合。真实城市布局只决定坐标，真值标注遵循主轴规则，人工标注人员再核对正确性。评测除公馆主测试集外，还在台北车站未见区域构建跨域集合，并在模糊指代集合中纳入省略、迟疑与欠具体表述，研究围绕转写输入下的准确率、转写文本坐标与结构化输出各自的贡献，以及语言变体与未见环境下的行为展开。

### 三段式流程如何把转写文本与坐标拼成朝向判断

整体设置包含 3 个部分，先是语音合成与转写，再是多模态输入准备，最后是朝向推理。干净描述记为 A，先经文本转语音合成音频，再经语音识别得到转写文本 A′，语义保持不变但字面引入受控噪声。转写文本与结构化坐标 T 序列化为统一输入 M，形式为音频部分加坐标部分，模型据此生成结构化推理过程与最终朝向 D。关键在于把语音识别输出视为带噪声的文本模态，而非继续优化声学模型，从而隔离语言理解误差。

下图把上述 3 段用具体单例串起来，左侧从原始描述出发经合成与识别得到转写，中间把文本与坐标拼接，右侧给出三步推理与答案，适合对照张量与字符流动阅读。

[![原论文 Figure 1：Pipeline of our setup: (1) speech synthesis and transcription, (2) multimodal input preparation…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-1.png)

*论文图 1：三段式流程示意，从语音合成转写到多模态拼接再到三步朝向推理（原论文 Figure 1）。*

从像素看，左侧灰框自上而下为原始描述、文本转语音、语音识别与转写文本，箭头单向向下。中间蓝框上方并列转写文本与坐标文本，下方融合为 M，示例为用户在公馆捷运出口 2 且餐厅 5 在右侧，坐标记为出口 2 在 (5,4) 而餐厅 5 在 (6,4)。右侧橙框为 Taiwan-LLM-13B-v2.0-Chat 经 LoRA 微调后的三步推理，第一步抽取右侧关系与餐厅 5，第二步算出向量 (6,4) 减 (5,4) 等于 (1,0) 对应东方，第三步由东方加右侧推出面向北方。

几何侧的标注规则是固定的诊断协议，并非模型在推理时执行的程序。给定参照地标，先算相对向量差值，若横向绝对值大于纵向则取东或西，否则取北或南，符号由差值正负决定。再按清晰关系的前后左右旋转，得到唯一朝向。对于“略偏左前方” 这类模糊表达，则得到多个可能朝向的集合，真值记为集合形式，评测时看预测是否与集合相交。所有实例均经人工核对，网格为曼哈顿式且仅有四邻，不出现对角情形。

### 分阶段课程与三步推理如何稳定学习

模型训练采用分阶段课程，基座为 Taiwan-LLM-13B-v2.0-Chat，全部训练阶段只用干净文本，转写文本仅在评测时出现。第一阶段学习关系抽取，从干净描述得到关系与参照地标。第二阶段学习基于坐标的方向识别，从用户与地标坐标算出绝对方向。第三阶段学习最终朝向推断，由绝对方向与自我中心关系推出朝向排序。第四阶段做端到端整合，输入为转写文本与坐标的拼接，输出包含三步的完整推理过程。课程只控制子任务引入顺序，不改变数据分布，也不把标注规则硬编码为推理约束。

训练目标对中间步骤与最终预测同时施加监督，采用自回归对数似然按词元求和，梯度流经全部推理字符。实现上使用 4 比特 LoRA 微调，秩为 16，缩放系数为 32，丢弃率为 0.05，优化器为 AdamW，学习率为 5 × 10-5，批大小为 1 并累积 32 步，共训练 5 个轮次，最大序列长度为 768 个词元，精度为 bfloat16，硬件为 NVIDIA A100。输入遵循对话聊天模板，转写部分与坐标部分均转为词元，输出要求符合三步格式，格式违例会被计为格式错误率。

下图展示任务环境的空间离散方式，有助于理解坐标从真实地标到网格的映射，以及单例中位置与方向的对应关系。

[![原论文 Figure 2：Task environment. Real-world landmarks in the Gongguan MRT area are projected into a discrete…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-2.png)

*论文图 2：公馆地区投影到离散网格的任务环境与单例朝向示例（原论文 Figure 2）。*

从像素看，底图为细密网格，红色大框圈出有效推理区，左下角另有红色小框经箭头放大示意网格粒度。框内每个大格标注地标名与局部坐标，如公馆捷运出口 2 与餐厅 5 相邻。中间气泡复述“我在公馆捷运出口 2，餐厅 5 在我的右侧”，人物图标标注面向北方，右侧指北箭头标出 N。按坐标差可得餐厅在东侧，东侧加右侧对应北方，与标注一致。该图共提供 2,500 个可能位置，既扩大状态空间以避免记忆特定映射，又去除对角歧义，使误差可归因于语言侧。

### 主测试与不同转写损伤下准确率如何变化

#### 评测口径与噪声构成

评测以朝向准确率为主要指标，定义为预测与真值一致的比例，模糊方向子集采用集合相交判定。对生成推理过程的方法，另报格式错误率，即输出违背预期格式的比例。数据划分为 7,000 个训练、1,500 个验证与 1,500 个主测试，训练在关系组合上均衡覆盖单关系与多关系搭配，另有 800 例受控语言变体分布于各划分。主测试外还设 1,200 例台北车站跨域集与 400 例指代模糊集，前者使用未见过的地标布局，后者包含泛指、省略与欠明确表达。主测试中英文地标名占 4.7%，跨域占 46.5%，转写还会引入简体变体。

任务几何被刻意固定以分离语言噪声。真实公馆一带的地标被投影到 50 × 50 曼哈顿网格，共提供 2,500 个可能位置，地标只占据网格上的有效稀疏点。对角情形被排除，标注流程只保留 4 个正方向的判断。模型在推理时并不执行标注所用的映射表，须从带噪声的文本与坐标中自行建立对应。这种设定使几何计算不再是瓶颈，性能差距集中反映语言理解是否稳健。

推理过程分解为 3 个前后衔接的步骤。第一步从描述中抽取自我中心关系与参照地标，第二步依据用户位置与地标坐标计算绝对方向，第三步结合绝对方向与自我中心关系推断朝向。训练采用分阶段课程稳定上述分工，所有训练阶段只用干净文本，语音转写只在评测时出现。规则方法则先用模式匹配抽取关系与地名，再按主轴判断绝对方向并套用映射表，该流程在干净文本有效，但在转写下易被同音替换与字形变化阻断。

语言变体与转写流程的控制同样关键。变体覆盖语序变化与同义替换，模糊集覆盖泛指、不完整表达与语义欠明确，含糊方向按集合标注而非单标签。语音先由干净描述合成再转写，噪声不改变底层空间语义，也不引入额外的录音条件差异，使分析可聚焦下游语言接地。跨域评测换用台北车站一带的新布局并保持同样的网格分辨率，用于检验空间逻辑是否依赖特定坐标记忆。

下表对比规则方法与结构化推理模型在两种文本条件下的朝向准确率，可先看干净文本反映上限，再看转写条件反映稳健性，注意两行差距随噪声的变化。

| 方法 | 干净文本准确率 | 语音转写准确率 |
| --- | --- | --- |
| 规则方法 | 99.86% | 39.51% |
| 多步推理模型 | 99.6% | 95.7% |

上表显示规则方法在干净文本接近满分，但在转写下骤降至约 40%，而结构化推理模型在干净文本为 99.6%，在转写下仍保持 95.7%。这组对比说明几何本身已被固定，差距主要来自语言侧。原文还报告零样本直接预测仅约 25.0%，少样本无推理链约 25.9%，少样本有推理链约 21.1% 且格式错误率高达 39.2%，微调直接分类仅 12.8% 且格式错误率达 50.4%，均远低于结构化模型。规则方法在转写下约 40.8% 的案例在抽取阶段即失败，模糊匹配也仅能小幅回升，表明问题超出简单字串损坏。

消融对比进一步说明结构化分工的必要性。仅用干净文本直接预测、仅用转写文本直接预测以及转写加坐标直接预测的准确率均处于低位，格式错误率在纯转写时明显升高。加入坐标后格式错误下降，引入结构化推理后准确率大幅抬升并消除格式错误，表明坐标提供几何锚点而分步推理提供稳定支撑。失败模式按方向理解、关系抽取与转写误识 3 类划分，转写示例中模型在第二步仍能正确计算坐标方向，瓶颈仍在第一步的语言接地。

#### 损伤分级与计数分布

下图与下表共同刻画转写损伤的分布与影响，阅读时先看占比构成，再看随字符错误率上升的性能曲线。

[![原论文 Figure 3：ASR error severity distribution in the two evaluation sets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-3.png)

*论文图 3：主测试与跨域测试中五档转写损伤占比的并列分布（原论文 Figure 3）。*

该图纵轴为样本百分比，横轴分为公馆主测试与台北车站跨域两组，每组内五根由浅至深的蓝色柱形依次对应完美、轻微、中度、重度与严重。左侧主测试中中度柱最高，约为 37.1%，轻微次之，重度约 14.7%，完美约 14.5%，严重仅约 1.9%。右侧跨域中轻微柱最高，约为 38.3%，完美约 26.5%，中度约 28.9%，重度与严重明显更少。这种分布表明两套评测集的噪声强度并不相同，跨域整体转写更干净。

下表按字符错误率区间给出结构化模型的准确率，划分依据在区间列中列明，表后将说明退化幅度与估计稳定性。

| ASR Severity | CER (%) | MCoT Acc. (%) |
| --- | --- | --- |
| Perfect | 0 | 99.6 |
| Minor | 0 < CER ≤5 | 97.8 |
| Moderate | 5 &lt; CER ≤15 | 95.4 |
| Severe | CER &gt; 15 | 92.1 |

该表显示完美转写时准确率为 99.6%，轻微损伤降至 97.8%，中度为 95.4%，严重仍有 92.1%，整体随字符错误率上升而平缓下降，未出现断崖式失效，严重区间样本较少使估计波动相对更大。

下表列出两套评测集的损伤计数，列数与原表一致，数值为原文报告的计数与百分比。

| Set | Severity | Count | % |
| --- | --- | --- | --- |
|  | perfect | 218 | 14.5 |
|  | minor | 478 | 31.9 |
| Main (Gongguan) | moderate | 556 | 37.1 |
|  | major | 220 | 14.7 |
|  | severe | 28 | 1.9 |
|  | perfect | 318 | 26.5 |
|  | minor | 460 | 38.3 |
| Cross-domain (Taipei) | moderate | 347 | 28.9 |
|  | major | 71 | 5.9 |
|  | severe | 4 | 0.4 |

两组分布均以轻微与中度为主，严重占比最低，主测试中度占比最高而跨域轻微占比最高，跨域完美比例明显高于主测试，重度与严重在跨域大幅减少，说明跨域语音转写整体更干净而主测试噪声压力更大。

### 去掉坐标与结构化推理后性能如何崩塌

消融对比直接预测与结构化推理，输入从纯文本逐步增加到坐标与推理链。下表列出全部 4 种设置的准确率与格式错误率，列数与原表一致，表后将拆解每一步的增益与代价。

| ID | Setting | Acc. | Err. |
| --- | --- | --- | --- |
| A1 | Clean text only | 25.0 | 0.7 |
| A2 | ASR text only | 16.2 | 35.8 |
| A3 | ASR + coordinates | 26.4 | 3.0 |
| A4 | MCoT (Clean) | 99.6 | 0.0 |
|  | MCoT (ASR) | 95.7 | 0.0 |

下图用一个具体失败案例说明瓶颈仍在语言接地而非几何计算，导读提示关注第一步抽取与第二步计算的分离。

[![原论文 Figure 5：Example of an ASR misrecognition error with original output.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bdffe9750c71/figure-5.png)

*论文图 5：繁体中文同音替换引发关系抽取错误的三步推理过程示例（原论文 Figure 5）。*

从像素看，该图左右并列繁体中文原文与英文翻译，上方蓝底为模型输入，下方橙底为三步输出，底部灰条为最终答案。输入中饮料店 4 与面包店 3 被标红，英文侧对应 yin-liu-dian 4 与 nian-bao-dian 3。第一步把前后两个关系都抽取为同一误写地标，第二步却仍能正确算出各坐标向量对应的东、西、南、北，第三步按映射规则自洽推出面向东方。最终答案为东方，但第一步已错，说明正确几何不能弥补错误抽取。原文另按方向、关系与转写 3 类统计失败，并指出规则方法中 40.8% 的案例卡在抽取阶段，即使加编辑距离与拼音归一化也仅提升至约 40.2%，因同音异形与碎片句法无法用字面相似度弥合。

### 网格简化与合成语音带来哪些适用边界

#### 受控简化的边界

结论成立依赖若干受控简化。空间侧采用离散 50 × 50 曼哈顿网格且地标轴对齐，排除对角与连续关系，状态虽有 2,500 个位置但几何歧义被刻意移除。语音侧经文本转语音再转写引入噪声，未包含真实自发语音的韵律、口音、重叠与多样不流利，字符错误率只是转写环路的代理指标。语言侧聚焦繁体中文及台湾常见的多语混用，未覆盖更广的多语泛化。更大的通用语言模型、真实录音条件与澄清式交互均未评测，模糊表达的集合判定也只覆盖近似方向的一小部分。

几何固定是有意为之。同一套相对转绝对标注规则生成全部朝向标签，模型在推理时并不执行该规则。对角情形在曼哈顿邻接下不会出现，实例经人工核对正确性。语音合成只为构造可控变体，底层空间语义保持不变，转写噪声因此可被单独考察。这种设定把语言关联失败与几何计算失败分开，但也意味着连续地图与自发对话中的表现仍需另行验证。

#### 训练执行与复现信息

训练执行按课程顺序推进，先做关系抽取与坐标方向判定，再做朝向综合，最后整合转写文本与坐标序列做端到端整合，全程监督中间步骤与最终朝向。第一阶段从清晰描述抽取自我中心关系与指称地标，第二阶段依据用户与地标坐标判定绝对方向，第三阶段结合绝对方向与自我中心关系推断朝向，第四阶段把转写文本与坐标序列化为统一输入并生成完整推理轨迹。课程只控制子任务引入顺序，不改变数据分布与监督信号，早期阶段先学局部构件，以减少语言处理与几何推理之间的相互干扰。

基座模型为台湾繁体中文对话模型，微调采用 LoRA 低秩适配与 4 比特量化，秩取 16 并配缩放系数 32，丢弃率取 0.05，训练共 5 轮，批量取 1 并配累积步数 32，学习率为 5 × 10−5，序列长度上限为 768 个词元，计算使用 NVIDIA A100 GPU 加速并采用 bfloat16 混合精度。语音侧以 Whisper-base 中文模型做贪心解码，音频为 16 kHz 单声道，转写误差以 CER（字符错误率）度量，合成仅用于构造可控变体。训练全程只用清晰文本，转写文本仅在评测时引入，以考察噪声影响。

复现核对上，作者代码与数据集已按 MIT 许可证开放，代码仓库包含安装、推理与微调说明，数据集可在公开平台访问，训练与转写细节在附录有完整参数表。需要区分的是，开放的是本研究的基准与微调流程，而非语音识别本身的训练，推理延迟与显存占用原文未披露。附录还给出 3 类错误的代表性推理过程、训练提示词、规则求解器的算法草图与模糊匹配无效性分析，可用于对照现象与对照行为，但不应据此虚构听感或网址之外的演示效果。

#### 选型与迁移提醒

规则方法在清晰文本下达 99.86% 准确率，转写下仅 39.51% 准确率，模糊匹配仅提升至约 40.2% 准确率，约 40.8% 案例卡在抽取阶段，说明瓶颈在语言关联而非几何计算。工程选型上，若目标是在清晰文本下快速验证几何逻辑，规则求解器已足够且可解释性强。若必须处理转写噪声与语言变体，则需要坐标输入加结构化推理的组合，单纯增加模糊匹配或直接微调分类器的收益有限。部署前应在真实录音、未见城区与模糊指代上补测，并报告多次运行的方差与人工核对，因为当前高准确率是在固定网格与合成噪声下取得，迁移到连续地图与自发对话时仍可能出现语言关联失败。

比较条件值得重申。规则求解器与学习模型面对同一几何协议，清晰文本下两者均接近满分，转写下差距拉开。直接预测在缺少结构化推理时准确率分别为 25.0%、16.2% 与 26.4%，格式错误率最高达 35.8%，加入坐标可小幅改善，加入结构化推理后提升至 99.6% 与 95.7% 并消除格式错误。这表明坐标提供空间依据，结构化推理提供语言到空间的稳定映射，两者缺一不可，单纯依赖字符串匹配难以跨越同音与字形变化带来的断裂。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道合成语音经文本转语音再转写引入噪声，帧率步长与码率原文未披露，坐标为离散网格词元而非声学特征，评测按字符错误率划分五档。
- **训练与评测数据**：COR 基准共 10,000 个实例，划分为 7,000 个训练、1,500 个验证与 1,500 个主测试，均源自台北公馆布局并投影到 50 × 50 网格，另设 1,200 个台北车站跨域样本与 400 个指代模糊样本，训练仅用干净繁体中文文本，评测引入语音合成转写文本。
- **算力与训练耗时**：使用 NVIDIA A100 在 bfloat16 混合精度下训练 5 个轮次，批大小为 1 并累积 32 步，学习率为 5 × 10-5，最大序列长度为 768 个词元，基座为 Taiwan-LLM-13B-v2.0-Chat 并采用 4 比特 LoRA 微调。
- **核心超参数与配置**：LoRA 秩为 16，缩放系数为 32，丢弃率为 0.05，优化器为 AdamW，语音转写采用 Whisper-base 繁体中文模型并使用贪心解码，字符错误率作为噪声度量。
- **推理速度与部署开销**：原文未披露延迟吞吐或显存开销，推理时将转写文本与坐标序列化为单一输入并生成三步推理过程与最终朝向，未限定必须遵循中间步骤。
- **开源产物与协议状态**：作者代码与数据集已按 MIT 许可证开放，代码地址为 <https://github.com/yu-ti-huang/Conversational-Orientation-Reasoning> 数据集地址为 <https://huggingface.co/datasets/yu-ti-huang/Conversational-Orientation-Reasoning> 说明覆盖安装推理与微调。
- **附录与补充材料要点**：附录给出三类失败示例与完整提示词，阶段课程设计说明，规则求解器与模糊匹配分析，以及两套评测集的转写损伤计数，主测试中度损伤占比最高而跨域完美转写更多。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 6.3/10 | 技术严谨 6.4/10 | 实验充分 5.9/10 | 清晰度 7.1/10 | 影响力 3.8/10 | 开源 10.0/10 | 可复现 8.1/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.30`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.30/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.30.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.30`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：主测试1500样本上MCoT干净99.6%转写95.7%超出规则基线转写39.51%逾56个百分点，且引入结构化推理增量超65个百分点并清零格式错误。

- 核心优势：代码与数据集均HTTP200可访问且README含安装推理微调文档，MIT许可公开状态已核实可复用。

- 核心优势：COR含10000实例配50×50网格2500位置与确定性标注协议及人工核验，训练7000验证1500测试1500划分明确。

- 主要短板：跨域台北车站1200与指代歧义400子集仅说明构造，所给正文未给出可核对的准确率数值，泛化验证存在缺口。

- 主要短板：转写噪声仅来自受控文本到语音到识别合成再识别流程，未覆盖韵律口音与自发不流畅，且仅评测单一基座无更大模型对照。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
