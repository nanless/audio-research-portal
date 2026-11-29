---
title: "Large Language Models’ Internal Perception of Symbolic Music"
date: 2026-11-28
draft: false
description: "本文检验只经文本预训练的大模型能否从流派风格提示直接生成结构化符号音乐，通过合成 16,250 个 MIDI 文件并只用合成数据训练分类与补全模型，发现合成训练的流派 F1 达 0.453 与风格 F1 达 0.352 显著高于随机，但仍大幅落后于在真实数据上训练的 MusicBERT 的 0.784 与 0.645。"
tags: ["数据集", "数据集构建", "音乐分析", "符号音乐生成"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只用文本训练的大模型能感知符号音乐吗"
paper_digest_original_title: "Large Language Models’ Internal Perception of Symbolic Music"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.733"
paper_digest_workbench_source_sha256: "3e1a2df9e8a2a9ca5c8bf0a3321e68dfd0643540b1c90fb66ce4f6ef5c1d2867"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.733/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.733.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 5.7
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文检验只经文本预训练的大模型能否从流派风格提示直接生成结构化符号音乐，通过合成 16,250 个 MIDI 文件并只用合成数据训练分类与补全模型，发现合成训练的流派 F1 达 0.453 与风格 F1 达 0.352 显著高于随机，但仍大幅落后于在真实数据上训练的 MusicBERT 的 0.784 与 0.645。"
paper_digest_reader_sections: [{"heading":"只用文本训练的大模型能否直接感知符号音乐","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四条实验路径总览：从提示生成到分类与旋律补全","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"受控提示如何生成 16,250 个四声部 MIDI 文件","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"只用合成数据训练的卷积网络与变换器","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合成训练高于随机但大幅落后于真实数据训练","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"固定约束与严格匹配下的结论边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Keio University"],"name":"Andrew Shin"},{"affiliations":["Keio University"],"name":"Kunitake Kaneko"}]
paper_digest_abstract_sha256: "a6aa2b8012744b32f0c911a70fc15253b0cf2316ad721dc02d554ff57b7c6162"
paper_digest_sidecars: {"citation.bib":{"sha256":"1c3b4046503728f4e723f439fbe2e6c391b0ccd54e3d11105e639ec59741d3ee","url":"/audio-research-portal/client/papers/2026-11-28/conference-ad0aacaa1007c05ad2d6bbde/citation.bib"},"citation.json":{"sha256":"b0dee1b06cf7fda310da23b8300997d748be4b6b43b40ab2bf2dd95fd10b905a","url":"/audio-research-portal/client/papers/2026-11-28/conference-ad0aacaa1007c05ad2d6bbde/citation.json"},"citation.ris":{"sha256":"4a4f74dada6586aaff6135b131701d2c15b68eccfa90aa0691a14ba2c9026fce","url":"/audio-research-portal/client/papers/2026-11-28/conference-ad0aacaa1007c05ad2d6bbde/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bcd7a9df2e6bce8529e5e16e84958701c505c49704b413e768771e687771b44e","url":"/audio-research-portal/client/papers/2026-11-28/conference-ad0aacaa1007c05ad2d6bbde/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.733"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.733"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.733"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.733/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.733.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f6c3b6d5352aeaf370abd2b11fe646f4fb264a5c94bdee7334b0d832513bd633"
paper_digest_api_reader_plan_sha256: "67428c9ac05aff3f968efba196a4e2a3745cece25858a007415cd4084d960c04"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8b4573f357eab1844ca03154b9939adef35dc9f6fbaa6b0b29e118b994bce97e"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dc5df130c6ce101a686b4cae964dae22ac9c35640b8eb0279e4678b03296ad9c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cdf345c982515037928687b6a2ab570a7cf569874c4bb32a816c3db1c6d0417b"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ed58cc4e5b2f604ae141ffebff868c6a319710033234b9b7778b04f2397951db"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 只用文本训练的大模型能感知符号音乐吗

> 英文题目：*Large Language Models’ Internal Perception of Symbolic Music*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.733`
> DOI：`10.18653/v1/2026.lrec-1.733`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.733/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.733.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.6/10 | 技术严谨 5.6/10 | 实验充分 5.4/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 3.5/10

排名：后50% | 文档类型：方法研究

## 👥 作者与机构

- Andrew Shin：Keio University
- Kunitake Kaneko：Keio University

## 📌 核心摘要

**问题与瓶颈：** 本文考察仅经文本预训练的大语言模型 LLM 能否从文字提示中处理与生成结构化符号音乐，输入为描述流派与风格组合的自然语言，输出为包含音高、时长、力度与起始时间的 MIDI 文件。代码与数学等符号域已显示 LLM 可由字符串关系迁移结构知识，但音乐兼具层级结构与时间动态，其非语言抽象性使直接生成 MIDI 序列的能力尚不明确。现有文本到符号音乐路线多依赖专用编码器解码器、音乐预训练或规则后处理，无法分离通用 LLM 自身的字符串建模能力，因而缺少对未改造通用模型基线能力的直接探针。

**核心思路与方法架构：** 与 Text2MIDI 等专用架构不同，本文保留单个未改造的 GPT-4 并去掉音乐预训练与规则后处理，仅以纯 JSON 字符串输出直接探针其生成能力。以 8 小节提示为例，形如为浪漫风格流行歌曲指定快乐情绪的文本经 LLM 生成 4 个音轨的元组列表，旋律约 16 个事件、和弦与贝斯各约 8 个事件、节奏约 16 个事件，取值限定为音高 0 至 127、时长 240、480 或 960 个 tick、力度 0 至 127、起始 0 至 7680 个 tick，节奏音高仅限 35、38 与 42，输出经解析校验后由 mido 库转为 8 小节、120 BPM 的 MIDI 文件。遍历 13 种流派与 25 种风格的 325 种组合、每种 50 首共得到 16250 个文件，正文称 780k 个音符事件、表 2 记为 783928 个音符事件、约 7.3M 个词元，LLM 不做音乐微调，仅在其合成数据上以后续 4 × 128 × 128 钢琴卷帘为输入训练下游卷积神经网络 CNN 与编码器解码器 Transformer，均为整段输入，未说明流式或实时处理，从而检验文本关系能否诱导出可分类的初级音乐结构。

**关键实验与核心代价：** 在 TOP-MAGD 流派分类上以加权 F1 为指标，CNN + LLM-MIDI 数据训练模型得 0.453，低于同表 MusicBERT 的 0.784，但高于直接向 LLM 提问的 0.150 与随机基线的 0.077；在 MASD 风格分类上同指标为 0.352，低于 MusicBERT 的 0.645 与 PiRhDy 的 0.471，却高于 melody2vec 的 0.299 与 tonnetz 的 0.253，显示合成数据可学到部分可分特征但远未达到人类作曲数据训练的水平。在 PiRhDy 旋律补全评测中以平均精度均值（Mean Average Precision，MAP）与 HITS@k 为指标，Transformer + LLM-MIDI 得 MAP 0.153 与 HITS@1 0.085，低于 MusicBERT 的 0.985 与 0.975，仅高于随机基线的 0.078 与 0.020，而 HITS@25 为 0.725 仍低于 pianoroll 的 0.995。论文未安排人工主观听测，仅用上述分类与排序指标。代价方面，固定的 8 小节、4/4 拍、3 种鼓音色与 120 BPM 约束简化了复调与配器，直接分类与合成训练均在复杂流派上退化明显，且下游模型训练 20 个轮次后仍与专用模型存在大差距。

**适用边界与深读导览：** 上述高于随机基线的结论仅在 8 小节四音轨、限定音高时长力度取值的合成 MIDI 与 TOP-MAGD、MASD、PiRhDy 评测划分内成立，未覆盖自由爵士等不规则节拍、多样配器、长结构乐曲，也未验证实时或部署条件，论文未提供可试听的音频演示页。欲深究提示模板与取值约束可查第 3 节与表 1、表 2，CNN 与 Transformer 结构与训练设置可查第 4.1 节，分类与补全的完整对照可查表 3 与表 5 及第 4.2 节讨论。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/salu133445/pypianoroll> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只用文本训练的大模型能否直接感知符号音乐

近年来只用文本字符串训练的大语言模型在代码生成与数学证明等符号领域显示出跨领域泛化能力，其关键在于学习字符序列之间的关系。视觉领域已有研究把图像转写为代码，再让模型生成与识别，以此检验文本训练能否带来对非语言结构的把握。音乐与语言一样具有层次与时间组织，但抽象程度更高，直接生成包含音高、时值与力度的结构化序列仍缺乏系统检验，这构成本文的出发点。

本文把输入输出定义得很具体。生成方向输入是包含流派、风格与情绪的自然语言提示，例如某种流派以某种风格演奏的 8 小节歌曲，输出是 JSON 字符串描述的 4 声部序列，每个音符为音高、时值、力度与起始时间的四元组，再经转换得到 MIDI 文件。识别方向则相反，把已有 MIDI 文件转回 JSON 字符串，连同询问流派或风格的提示一起输入模型，输出标签文本。下游再用合成数据训练分类器与补全模型，并在真实数据集上评测。

已有主流路线多依赖显式音乐训练或规则后处理，因而无法分离出纯文本训练本身的能力。例如端到端文本到 MIDI 模型配有自回归解码器并学习乐理术语，混合方法再用遗传算法与概率规则保证多分钟结构，预训练模型则在大规模 ABC 记谱或古典乐谱上微调。这些设计虽然提升音乐质量，却引入额外架构与领域知识。本文坚持使用单个未改动的通用模型直接输出字符串，不加模板与后处理，以此探测字符串建模的原始边界。

作者据此提出两个问题。第一，只经文本预训练的模型能在多大程度上隐式编码音乐信息，从而从提示中处理并生成结构化符号音乐。第二，这样生成的符号音乐能否有效训练神经网络完成分类与生成任务。文中同时澄清，感知、推断或建模仅指对结构化序列的计算处理能力，并非人类式理解，这一区分呼应了关于人工智能理解的争论，也限定了结论的解释范围。

### 四条实验路径总览：从提示生成到分类与旋律补全

全文实验围绕 4 条路径展开。第一条是生成，用流派、风格与情绪提示驱动大模型输出 JSON，再转为 MIDI 文件，积累成 LLM-MIDI 数据集。第二条是零样本识别，把真实 MIDI 转为 JSON 后直接询问模型其流派或风格。第三条是用合成数据训练卷积网络做流派与风格分类，再在真实文件上推理。第四条是用合成旋律训练编码器解码器变换器做下一乐句补全，并在 50 选 1 的候选集中排序。

为一次看清 4 条路径的输入输出形状与分支汇合位置，建议先浏览本次收到的工作流程总览原图。该图自上而下排列 4 个子图，分别对应上述生成、识别、分类与补全，每个子图用不同底色区分提示、模型输出与预测结果，灰色箭头标出数据流向，黑色竖线区分训练与推理阶段。

[![原论文 Figure 1：Illustrations of the workflow of our experiments.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/8d714eecde4b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/8d714eecde4b/figure-1.png)

*论文图 1：四条实验路径总览：生成识别分类补全的数据流向与模型分工（原论文 Figure 1）。*

图面内容与文字描述完全对应。顶部生成子图从左侧蓝色提示框经绿色 LLM 方块到粉色 JSON 方块，框内可见音高 62 与鼓音高 42 等示例数字，箭头最终指向右侧 4 行五线谱，谱首标有速度记号。识别子图方向相反，左侧 4 行谱面经粉色 JSON 方块叠加蓝色提示框后进入模型，输出黄色结果框中的流行或巴洛克标签。分类子图左侧标注流行与古典的合成谱进入 CNN，右侧真实谱进入同一 CNN 输出爵士预测。补全子图左侧合成旋律进入蓝色变换器方块，右侧输入乐句经模型指向绿色方框标出的正确候选乐句并附对号。

理解公平性前提对解读结果很关键。所有外部基线均在目标基准数据集上训练，而本文的卷积网络与变换器只在合成的 LLM-MIDI 上训练，从未见过真实目标数据。分类用加权 F1（精确率与召回率的调和平均），数值越大越好，补全用平均精度 MAP 与不同截断的命中率，同样越大越好。全程没有人工听测，主张仅限于符号层面的可分性与排序能力，不涉及听感优劣。

### 受控提示如何生成 16,250 个四声部 MIDI 文件

合成数据集覆盖 13 种流派与 25 种风格，分别来自 TOP-MAGD 分类体系与 MASD 框架。提示模板为某种流派以某种风格演奏的 8 小节歌曲并随机附加开心、悲伤、充满活力、平静或神秘等情绪词。全部 325 种流派风格组合各生成 50 首，共得到 16,250 个文件，平均到流派为每类 1,250 首，到风格为每类 650 首，共含 783,928 个音符事件，约消耗 7,300,000 个词元。温度参数按歌曲序号模 10 以 0.04 步长在 0.6 至 1.0 间循环，最大输出限制为 1,200 个词元，以减少截断。

#### 受控 JSON 的信号规格

每首乐曲限定为旋律、和弦、贝斯与节奏 4 轨。每个音符记为音高、时值、力度与起始时间的四元组，音高范围为 0 至 127，时值仅允许 240、480 或 960 三档，分别对应八分音符、四分音符与二分音符，力度范围为 0 至 127，起始时间范围为 0 至 7,680 个刻度，对应 8 小节在 120 BPM 下的长度。节奏轨鼓音高仅允许 35、38 与 42，分别对应底鼓、军鼓与踩镲。解析成功后用 mido 工具包转为 MIDI，旋律与和弦分配钢琴，贝斯分配电贝斯，节奏固定在通道 10。

以一首 8 小节样本为例，JSON 中的起始时间直接决定事件在时间轴上的落点，时值决定延续长度。分类时 4 轨被光栅化为 4 × 128 × 128 的 4 通道钢琴卷帘张量，其中 4 为通道数，128 个时间步近似覆盖 8 小节，128 个音高位置覆盖全部 MIDI 音高。补全时只取旋律轨，转为 64 × 128 的二值矩阵参与相似度计算。这种固定网格既保证批量训练可行，也丢弃了变速、复调细节与音色信息。

#### 生成样本的谱面形态

为直观感受合成数据在谱面上是否具备声部层次与风格差异，请查看本次收到的谱例原图。该图左右并列两个 4 行谱例，左侧标注流行流派浪漫风格，右侧标注摇滚流派极简风格，每行对应一个声部，便于对照旋律密度、低声部进行与节奏型的异同。

[![原论文 Figure 2：Example songs from LLM-MIDI dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/8d714eecde4b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/8d714eecde4b/figure-2.png)

*论文图 2：两种流派风格组合的合成谱例：声部层次与节奏型差异对照（原论文 Figure 2）。*

图面显示两侧均为 4 行五线谱且均标记为公共拍。左侧谱例高音声部音符密集且含连音与装饰形态，中部两行以较长时值支撑和声，底行节奏密集而规律。右侧谱例高音声部同样流动但中部两行以长音持续，底行出现大量休止加短促鼓点交替。子图注分别写明流行加浪漫与摇滚加极简的组合，说明同一生成约束下模型仍试图产出不同织体，但节奏与配器变化范围有限。

作者明确承认这些约束严重限制表达范围。固定 8 小节、固定四四拍、仅三档时值、固定 120 BPM、仅 3 种鼓音色与固定配器，与 TOP-MAGD 与 MASD 中的自由爵士或复杂电子等类别的实际需求不兼容。部分情绪词与流派风格搭配在音乐上也不自然。这些为保证 JSON 可解析而做的简化会压低下游任务上限，解读时须将其视为受控探测而非真实作曲能力。

### 只用合成数据训练的卷积网络与变换器

两类下游模型均只用合成数据训练，大模型本身保持冻结。GPT-4 仅负责生成 JSON 与零样本回答标签，不做任何音乐微调。卷积网络与变换器从随机初始化开始学习，训练 20 个轮次，批量大小为 32，采用 Adam 优化器。这种设置把文本预训练的隐式知识与合成数据可训练性分离开来。

#### 卷积分类器的输入与输出头

分类器输入为 4 × 128 × 128 的 4 通道钢琴卷帘，第一卷积层含 32 个 3 × 3 卷积核，第二层含 64 个卷积核，后接 2 × 2 最大池化。展平后经 128 单元全连接层与 50% 随机失活，再经线性头输出 13 类流派或 25 类风格的对数几率。双头共享卷积主干，分别对应两套标签体系，损失梯度只更新卷积与全连接参数，不回传至大模型。评测采用加权 F1 分数，兼顾类别不均衡。

推理时把 TOP-MAGD 与 MASD 测试集中的真实 MIDI 光栅化为同样形状后送入网络，直接输出预测标签。训练与测试分布完全不同，合成数据的多轨结构是否保留可迁移的流派线索，正是该路径要检验的核心。固定网格与浅层两层卷积意味着模型只能利用局部时频模式，难以捕捉长程曲式。

#### 变换器补全的训练与排序

补全模型为编码器解码器变换器，编码器与解码器各 2 层，每层 4 个注意力头，前馈维度为 512，128 种音高线性映射为 128 维嵌入。训练采用教师强制，把真实目标序列作为解码器输入，依据此前真实音符预测下一步，学习合成旋律中的短时延续与长时依赖。评测时每个测试样本含 1 个正例与 49 个负例，各候选转为 64 × 128 二值矩阵，与解码器概率矩阵算余弦相似度后排序。

零样本识别不训练任何参数，仅把真实 MIDI 转为 JSON，连同询问流派或风格的提示一起输入大模型。正确性按严格字符串匹配判定，即输出必须与分类体系中的单个标签逐字相同。这种苛刻口径会惩罚音乐上合理但措辞不同的答案，理解分数时须考虑该偏差。

### 合成训练高于随机但大幅落后于真实数据训练

评测协议须先讲清，否则数字无法比较。分类在 TOP-MAGD 与 MASD 测试集上进行，补全在 PiRhDy 数据集上进行，每个补全样本为 1 个正确后续乐句加 49 个干扰乐句。指标方向均为越大越好，分类看加权 F1 分数，补全看平均精度 MAP 与 HITS 在 1、5、10、25 截断处的命中比例。所有外部基线均在目标真实数据上训练，而 LLM 直接分类与 CNN 加 LLM-MIDI、变换器加 LLM-MIDI 均未见过目标真实数据，因此属于跨分布的说明性对照，而非同分布的最优竞争。

#### 主结果表的跨行趋势

下表为流派与风格分类的主结果，列为流派 F1 与风格 F1，行覆盖 5 个外部基线、随机 Chance、直接询问大模型与用合成数据训练的卷积网络。阅读时先看最强的 MusicBERT，再看合成路线相对随机的提升，最后看合成路线与各基线的差距。

| Model | Genre F1 | Style F1 |
| --- | --- | --- |
| melody2vec | 0.649 | 0.299 |
| tonnetz | 0.627 | 0.253 |
| pianoroll | 0.640 | 0.365 |
| PiRhDy | 0.668 | 0.471 |
| MusicBERT | 0.784 | 0.645 |
| Chance | 0.077 | 0.040 |
| LLM | 0.150 | 0.108 |
| CNN + LLM-MIDI | 0.453 | 0.352 |

数字趋势清晰。MusicBERT 在流派上达到 0.784，在风格上达到 0.645，为展示表中最强。PiRhDy 次之，分别为 0.668 与 0.471。用合成数据训练的 CNN 取得 0.453 与 0.352，明显高于随机 Chance 的 0.077 与 0.040，也高于直接询问大模型的 0.150 与 0.108。在风格列上该成绩超过 melody2vec 的 0.299 与 tonnetz 的 0.253，但仍低于 pianoroll 的 0.365。在流派列上则低于所有基线，最低基线 tonnetz 也有 0.627。原文完整表格共 9 行，本表完整呈现，未裁剪行列，结论基于全部可比行逐格核对。

旋律补全呈现同样形态。变换器加 LLM-MIDI 取得 MAP 为 0.153，HITS 在 1、5、10、25 处分别为 0.085、0.229、0.357 与 0.725，均高于随机 Chance 的 0.078、0.020、0.100、0.200 与 0.500，说明学到基本的音高延续与节奏流动。但与在真实数据上训练的模型差距巨大，MusicBERT 的 MAP 为 0.985，PiRhDy 为 0.971，pianoroll 为 0.762。补全只用单旋律轨，失去和弦与节奏的上下文支撑，合成延续的不稳定性被放大，因而排序分数偏低。

#### 方差缺失与未胜出项

公平性核查须指出三点缺失。第一，全文未报告方差、置信区间与多次随机种子结果，也未说明听众规模，因为根本没有人工听测，神经代理指标如 UTMOS 或 DNSMOS 同样缺席，结论只在符号匹配层面成立。第二，正确性依赖严格字符串匹配，示例思考过程显示模型能分轨讨论级进、I-IV-V-I 进行、根音贝斯与反拍节奏，并给出流行或民谣等多候选，但在计分时非精确措辞即判错。第三，未胜出项明确，合成路线在流派上不敌任何基线，在风格上也不敌 pianoroll 以上模型，且未评测更长乐句、变速与多复调场景。消融实验缺席，提示词、表示形式与模型规模的影响均未分离。

### 固定约束与严格匹配下的结论边界与复现前提

首要边界来自生成约束。

其次是评测口径边界。严格字符串匹配惩罚合理但非精确的回答，多标签音乐被迫单选，速度、力度虽在输入中出现却常被模型忽略，音色与长程结构在文本输入中根本缺席。没有人工听测意味着无法判断可分特征是否对应可听的风格差异，也无法用听感验证补全的连贯性。所有结论应理解为符号模式可分性，而非审美质量证明。

复现前提须区分三件事。第一，代码是否开源，原文未披露作者代码仓库与运行脚本，不满足直接复现。第二，权重是否提供下载，GPT-4 为专有模型，卷积与变换器权重也未说明发布渠道。第三，系统是否可直接运行，答案是否定的，需自行实现提示循环、mido 转换、钢琴卷帘构建与两类网络训练。第三方工具 pypianoroll 在参考文献中被提及且当前可达，但仅证明论文提到该链接，不证明作者已开源。

工程选型上，若目标是探索文本预训练的跨域能力或用于教学演示，该流程提供低成本起点，可快速获得 16,250 个带标签样本并验证高于随机的结构信号。若目标是可部署的分类或作曲系统，应优先选择在真实音乐数据上预训练的专用模型，并放宽时值、节拍与配器约束，引入更灵活的评测与人工听测。本文无试听页可对照，阅读时以谱例原图的子图差异为准，不宜脑补听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号音乐实验无音频采样率与帧率披露，MIDI 约束为 8 小节共 7,680 个刻度，速度固定在 120 BPM，时值仅 240、480 与 960 三档，鼓音高仅 35、38 与 42，分类输入为 4 × 128 × 128 钢琴卷帘，补全候选为 64 × 128 矩阵，延迟与 RTF 原文未披露
- **训练与评测数据**：LLM-MIDI 合成集共 16,250 个文件，覆盖 13 种流派每类 1,250 首与 25 种风格每类 650 首，325 种组合各 50 首，共 783,928 个音符事件约 7,300,000 个词元，评测用 TOP-MAGD 与 MASD 测试集及 PiRhDy 旋律补全集每样本 1 正 49 负
- **算力与训练耗时**：原文未披露 GPU 型号与数量及训练耗时，仅说明两类模型均训练 20 个轮次，批量大小为 32，采用 Adam 优化器，大模型 GPT-4 保持冻结不做微调
- **核心超参数与配置**：生成温度在 0.6 至 1.0 间按序号模 10 以 0.04 步长循环，最大输出 1,200 个词元，分类卷积为 32 与 64 个 3 × 3 卷积核加 2 × 2 池化加 128 单元全连接加 50% 随机失活，变换器为编码器解码器各 2 层 4 头 512 维前馈与 128 维音高嵌入
- **推理速度与部署开销**：原文未披露 RTF、首包延迟、吞吐与显存占用，仅报告加权 F1、MAP 与 HITS 排序指标，推理为离线整曲光栅化后前向计算，无流式分块说明
- **开源产物与协议状态**：原文未提供作者代码仓库、权重下载与数据集下载链接，系统不可直接运行，需自行实现提示生成与网络训练，参考文献提及的第三方 pypianoroll 工具当前可达但仅为引用链接，不代表作者资源已公开
- **附录与补充材料要点**：原文无独立附录，伦理声明讨论民主化创作、西方音乐偏置与商业滥用风险，参考文献列出文本到音乐与符号音乐预训练相关工作，未提供补充消融与失效案例细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.7/10** | 创新 6.6/10 | 技术严谨 5.6/10 | 实验充分 5.4/10 | 清晰度 7.0/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 3.5/10
- 排名：后50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.733`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.733/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.733.pdf)
- DOI：`10.18653/v1/2026.lrec-1.733`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以单个未改造GPT-4直出可解析JSON转MIDI，去掉音乐预训练与规则后处理，直接探针通用字符串建模能力。

- 核心优势：在TOP-MAGD、MASD与PiRhDy公开划分上对比MusicBERT等强基线，合成训练高于随机基线且数值完整可核对。

- 主要短板：原文未提供消融对照行与显著性检验，对照均在目标数据训练而本文模型仅在合成数据训练，公平控制不足。

- 主要短板：仅验证GPT-4却表述为任一LLM均可用，未报告JSON解析成功率与丢弃量，温度按序号模10步进表述含糊。

- 主要短板：补全用解码器概率矩阵与二值矩阵余弦相似度排序较为粗糙，严格字符串匹配可能惩罚合理的非精确分类。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
