---
title: "Zero-Effort Image-to-Music Generation: An Interpretable RAG-based VLM Approach"
date: 2026-12-14
draft: false
description: "图像配乐映射模糊且难解释，本文用冻结视觉语言模型读写 ABC 记谱，以多模态检索与评估器提炼实现零训练生成，并用文本动机与注意力热力提供双模态解释，机器与人工评测显示质量与一致性占优但记忆度与真实感存在例外且部署代价未充分验证。"
tags: ["多模态学习", "检索增强", "可解释性", "音乐生成"]
categories: ["icmr-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "零训练图像到音乐：检索增强视觉语言模型的可解释生成"
paper_digest_original_title: "Zero-Effort Image-to-Music Generation: An Interpretable RAG-based VLM Approach"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810723"
paper_digest_workbench_source_sha256: "c16c2192e21e5c56d5699038ea2a18f4ef8f2f4d931694b4547821df921e8a28"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810723"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2509.22378v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "图像配乐映射模糊且难解释，本文用冻结视觉语言模型读写 ABC 记谱，以多模态检索与评估器提炼实现零训练生成，并用文本动机与注意力热力提供双模态解释，机器与人工评测显示质量与一致性占优但记忆度与真实感存在例外且部署代价未充分验证。"
paper_digest_reader_sections: [{"heading":"图像到音乐为何模糊难判且难解释","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"零训练三阶段总览：检索初生成、质量提炼与双模态解释","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多模态检索如何为视觉语言模型补音乐知识","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无训练冻结边界与评估器驱动的自我提炼","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"机器与人工评测如何证明质量与一致性收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、部署代价与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Hong Kong University of Science and Technology, Hong Kong, China"],"name":"Zijian Zhao"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong, China"],"name":"Dian Jin"},{"affiliations":["The University of Hong Kong, Hong Kong, China"],"name":"Zijing Zhou"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"533a2d117552c0aa8896dcf06bb186f91663ca6e1e77a8cd3d65c02eb5451737","url":"/audio-research-portal/client/papers/2026-12-14/conference-b4b83ca88b34501d9d67ec86/citation.bib"},"citation.json":{"sha256":"5017833c961b302e02b2cb30c7b67370928fc1958115e84ee70295a1a49b89f6","url":"/audio-research-portal/client/papers/2026-12-14/conference-b4b83ca88b34501d9d67ec86/citation.json"},"citation.ris":{"sha256":"7e85c171423791306dfab9d64f4131eaf18609fc704159fee485507b7424d91a","url":"/audio-research-portal/client/papers/2026-12-14/conference-b4b83ca88b34501d9d67ec86/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a4e2d2fe4efc9d3d9f4b15317621bd34ff2bc2249faa4020819229a3d1e262e9","url":"/audio-research-portal/client/papers/2026-12-14/conference-b4b83ca88b34501d9d67ec86/rethink-context.json"}}
paper_digest_paper_id: "conference:icmr:2026:conference-paper-id:icmr2026-3810723"
paper_digest_source_kind: conference
paper_digest_conference_id: "icmr-2026"
paper_digest_conference_name: "icmr-2026"
paper_digest_doi: "10.1145/3805622.3810723"
paper_digest_conference_doi: "10.1145/3805622.3810723"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3805622.3810723"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2509.22378v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "279deb3fca9e383f4083c1822a123a068e488a54fbba0c93c2f60408a8390dfd"
paper_digest_api_reader_plan_sha256: "e17af93c0f37faea9eec5c5becaf1602ff873677cdfbecad45320504669c8501"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cfd67bac4b3a1e850096a24c9565a9e63ff88b957fe7aaa78b839366bb25dcc9"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f722fc6df40ff4c4f879370e4567aa76065575898c8e58faa19271895e1865ac"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c481335f6781c3359acad731492edf1d6889dec4dc9238e2d81ad2e7f459d1bf"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9ea677071f510195a8ffe8fd6958c0d831df6db9ab14fdb19f1e959dbb584aa2"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 零训练图像到音乐：检索增强视觉语言模型的可解释生成

> 英文题目：*Zero-Effort Image-to-Music Generation: An Interpretable RAG-based VLM Approach*

> 会议身份：`conference:icmr:2026:conference-paper-id:icmr2026-3810723`
> DOI：`10.1145/3805622.3810723`
> Track：ACM ICMR 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3805622.3810723) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2509.22378v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.2/10 | 技术严谨 6.4/10 | 实验充分 6.8/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Zijian Zhao：The Hong Kong University of Science and Technology, Hong Kong, China
- Dian Jin：The Hong Kong Polytechnic University, Hong Kong, China
- Zijing Zhou：The University of Hong Kong, Hong Kong, China

## 📌 核心摘要

**问题与瓶颈：** 图像到音乐生成的输入是单幅图像，输出是可转换为 MIDI 的符号音乐，图像与音乐之间不存在唯一正确映射，主观性强。现有端到端路线依赖复杂架构与大规模配对数据训练，学到的关联难以向用户解释。基于情绪映射的路线只刻画艺术的单一维度，全面性存疑。数据集质量难评估，微调大预训练模型的资源需求阻碍普通用户使用，开放可复现的图像到符号音乐方法很少。

**核心思路与方法架构：** 本文直接使用预训练视觉语言模型（VLM），增量在于用 ABC 记谱作为文本与音乐之间的可读中间表示，加入多模态检索增强生成与基于评估器的自反思，并提供双模态解释。沿单条样本看，输入图像 I 先由 Keye-8B 生成文本描述 T，T 与 I 分别经 LongCLIP 编码得到嵌入。用余弦相似度在 MidiCaps 库的 168,385 个 MIDI 配对描述嵌入中检索最相关的若干乐曲，将其 ABC 与描述拼入提示，要求模型为 I 生成对应 ABC，再经解析器转 MIDI 做语法检查与 MusPy 8 项指标回写精修。文本解释直接询问模型创作动机，图像解释对注意力矩阵按层、头与生成词元平均得到每图像词元权重，全程无外部训练。

**关键实验与核心代价：** 在 [34] 测试图像上，SongEval 平均分 Ours 为 2.72，高于 Mozart's Touch 的 2.71 与 Synesthesia 的 2.21。连贯性 Ours 为 2.90，高于 Mozart's Touch 的 2.84，音乐性 Ours 为 2.84，高于 Mozart's Touch 的 2.82，自然度 Ours 为 2.60，高于 Mozart's Touch 的 2.59，清晰度 Ours 为 2.66，高于 Mozart's Touch 的 2.63，记忆性 Ours 为 2.60，低于 Mozart's Touch 的 2.66。消融 SongEval 平均分 w/o RAG 为 2.58，w/o Refinement 为 2.67，w/o RAG, Refinement 为 2.56。以 Grok4 为评委的 1 到 7 分打分中，音乐质量平均分 Ours 为 5.2，高于 Mozart's Touch 的 4.3，图文一致性平均分 Ours 为 5.7，高于 Mozart's Touch 的 5.0。31 人人工评测音乐质量平均分 Ours 为 3.93，图文一致性平均分 Ours 为 3.82，真实感 Ours 为 3.68，低于 Synesthesia 的 4.04。注意力全矩阵追踪占用较高 GPU，论文未给出 RTF 或时延实测。

**适用边界与深读导览：** 结论成立前提是符号音乐评测、ABC 可解析范围与单 A100 推理环境，未覆盖波形级音质、实时交互与失效图像类型，可对照公开代码复现现象而不虚构听感。值得深读的线索是检索用余弦相似度与提示拼接融合的分工、MusPy 风格无关指标如何被模型自主解读，以及注意力权重能否忠实反映创作依据，人测为减轻疲劳省略消融需结合机器消融一起看。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/RS2002/Image2Music> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 图像到音乐为何模糊难判且难解释

#### 任务来源与映射难点

图像到音乐生成可用于游戏配乐、广告与多模态艺术创作，也可帮助视障人群感受视觉艺术，还可支撑音乐专辑等人机交互工具与引导想象音乐疗法。这一映射固有模糊与主观，同一张海面日落图可配安静和弦，也可配起伏旋律，难以用唯一正确答案衡量。以情绪为桥的方法只抓住艺术的单一侧面，原文指出其缺乏全面性与合理性，色彩明亮不等于欢快，画面平静也不等于低能量，情绪标签难以承载调式、节奏与配器的全部选择。正因如此，用户常困惑生成结果从何而来，评价也难以统一到单一分数上。

原文把困难归为三点，彼此衔接。主观映射难以穷举，相关数据集数量较少且质量难评，在其上训练的端到端模型易受数据牵引，生成结果与输入图像之间的关联说不清，用户困惑音乐为何如此生成。复杂架构与微调大预训练模型需要大量算力与大数据，普通用户难以企及，数据与算力门槛限制了方法的普及。即使数据可用，黑箱系统仍缺少对创作动机的交代，无法回答模型看了图中何处、为何选此节奏与调式。所给材料中相关数据集的获取方式尚无法确认，读者不宜将其视为已公开可取，本文的讨论只围绕论文所述方法展开。

#### 桥梁选择与零训练思路

输入为单张图像，输出为可发声的音乐，中间需跨越视觉、文字与音乐 3 种形态。本文选择 ABC 记谱作为文字与音乐之间的桥梁，ABC 用字母 A 到 G 与数字表示音高与时值，人与机器均易读写，区别于 MIDI 二进制事件与 MusicXML 冗长标签。流程上先生成 ABC 文本，再经解析器转为 MIDI 文件以便检查语法与计算质量指标。直接让大模型输出音频文件困难，符号桥把连续声学问题转为离散文本生成问题，视觉语言模型得以沿用原有的图像理解与文本生成能力，无需另起音频建模。

方法按三阶段展开，分工明确。先以多模态检索增强生成补音乐知识，模型先为输入图像写出文字描述，再用图文两路在外部曲库中找到相近范例并写入提示词，弥补预训练语料中音乐知识不足。找到的范例既是可仿写的乐谱样子，也帮助模型理解图像与音乐的对应方式。再以解析器与质量评估器做自我提炼，语法有误则提示重新生成，音域、复调、熵值与空拍率等指标结果连同说明一并交回模型，由模型结合图像与描述自行斟酌修改，使乐谱在风格无关的度量下逐步向合理区间靠拢。

解释同样分为文字与图像两路。文字路请模型直接给出创作动机，说明为何选用某种速度、调式与织体。图像路利用模型在生成时的注意力图，沿层、注意力头与生成词位平均后落到图像词位上，从而定位作曲时被重点利用的画面区域，但完整记录注意力矩阵会占用较多显存，需结合设备与模型规模取舍。论文给出代码链接，作者代码当前已公开，读者可按链接自行获取。理解这一分工后，再看检索如何补知识、提炼如何改乐谱、评测如何证明收益与代价。

### 零训练三阶段总览：检索初生成、质量提炼与双模态解释

总体流程分为三个阶段。第一阶段为带多模态检索的初次音乐生成，输入图像先得文本描述，再与原图一起检索知识库中的参考曲目，拼成提示后由视觉语言模型生成 ABC。第二阶段为基于评估器的音乐提炼，先做语法校验，再做质量指标评估与回送修改。第三阶段为双模态解释生成，文本动机来自模型输出，图像解释来自模型内部注意力平均。全程无权重更新，属纯冻结推理加提示驱动与规则校验。

下面这张总体流程图把三阶段串成一条闭环，有助于一次看清检索、生成、转谱、评估与解释的去向，阅读时可先对照左侧数据库与检索提示、中间两次转谱回路、右侧动机文本与热力图的位置关系。

[![原论文 Figure 1：Overall Workflow of Proposed Framework](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/d390c22a71bd/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icmr-2026/d390c22a71bd/figure-1.png)

*论文图 1：零训练图像到音乐总体流程：检索增强初生成、转谱校验与质量提炼、文本动机与注意力热力解释闭环（原论文 Figure 1）。*

该图左侧为输入图像与输入提示，日落海面示例经视觉语言模型得到文本描述，再与数据库分支在 LongCLIP 处汇合。左上数据库框内同时存放 MIDI 与波形示意、图像与文本描述，并统一转为 ABC 音乐。蓝色检索提示框内写明按图生成 ABC 并给出动机，附有检索文本、对应音乐与 ABC 示例，示例含 X：1 与 Q：1／4 等记谱头信息。中部上方为初次结果积木方块，经由转 MIDI 到解析器，成功进入 MIDI 并向下经 MusPy 评估质量，失败沿蓝色箭头返回重新生成。第二轮提炼结构对称，精炼提示框内列出音域等指标占位符与精炼后 ABC，同样经转谱成功与失败回路。最右为动机文本文档与叠加热力的注意力图，热力峰值落在右下人物与水面反光处。

贯穿一张图像的端到端张量流为图像到描述到向量到参考曲到提示到乐谱到声音符号。图像与描述经 LongCLIP 编码为向量，与库中 168,385 条向量比余弦相似度，取前 k 条 ABC 片段。提示融合后，Keye-8B 自回归生成 ABC 字符串，解析器做成功与失败二分支动作，成功才允许进入 MIDI，失败必须重新生成。质量指标回送后再次生成精炼 ABC，最终附带动机文本与热力图。热力只解释关注位置，不直接改谱，改谱只靠提示回送实现。

### 多模态检索如何为视觉语言模型补音乐知识

知识库把音乐统一为 ABC 记谱，记为 \(M\)，内含 \(m_{1}\) 到 \(m_{n}\) 共 n 首，其中 n 为 168,385。对应描述记为 \(D\)，内含 \(d_{1}\) 到 \(d_{n}\)，可以是文本或图像。用训练好的对比语言图像预训练模型把描述编码为嵌入 \(E\)，属于 \(R^{n,h}\)，其中 h 为隐藏特征维度，原文未披露具体数值。这一矩阵是检索的全部比对对象，行数为曲目数，列数为向量维度。

查询侧先由视觉语言模型看图生成文本描述 \(T\)，再用同一编码器分别对原图 \(I\) 与文本 \(T\) 编码，得到 \(E_{I}\) 与 \(E_{T}\)。两者均为一维隐藏向量，与库中每个 \(e_{j}\) 算余弦相似度，分子为点积，分母为两个欧几里得范数乘积，取值越高表示方向越一致。方法受相关检索研究启发，同时对文本描述与原始图像取相似度最高的前 k 条，k 值原文未披露。检索只负责排序挑参考，融合则把挑出的曲目连同描述拼入提示词，权重不做任何更新。

提示融合是本文替代微调的关键。检索提示中同时放入给定图像、生成文本描述、若干示例图像与描述及对应 ABC，明确要求按图生成 ABC 并给出动机。大模型训练语料中音乐生成知识有限，直接写 ABC 困难，检索示例既示范记谱语法，也示范图文到音乐的关联方式。消融中去掉检索后平均分下降最多，说明示例的双重作用难以被单纯提炼替代。温度等采样超参原文未披露，此处不做惯例补充。

若跟踪一首曲子的解释张量，生成片段记为 \(t\)，其对图像的注意力记为 \(A\)，属于 \(R^{l,h,|I|,|t|}\)，其中 \(l\) 为层数，\(h\) 为头数，\(|I|\) 与 \(|t|\) 分别为输入图像与生成文本的词元数。对第零维、第一维与第三维取平均后得到 \(\hat{A}\)，属于 \(R^{|I|}\)，长度等于图像词元数，可重排为热力图。采样率、帧长、码率与通道维度原文未披露，此处仅能讲清符号类型与去向，不编造信号规格。

### 无训练冻结边界与评估器驱动的自我提炼

#### 冻结边界与三阶段分工

本文为无模型训练阶段的纯冻结推理。视觉语言模型 Keye-8B、跨模态编码器 LongCLIP、ABC 到 MIDI 解析器与 MusPy 评估工具均冻结，不更新参数，无梯度流，无优化器与学习率。所谓零训练指不做任何外部训练，只靠提示词、检索库与规则校验驱动生成。复现时需自备上述模型与 168,385 条知识库环境，而非从零训练新权重。

三阶段按顺序串行执行，先做带检索的初谱生成，再做基于评估器的音乐提炼，最后生成文本与图像 2 模态解释。ABC 记谱以字母与数字表示音高与时值，人与机器均可读，区别于 MIDI 与 MusicXML，因而承担文本与音乐之间的桥梁作用。模型不直接生成音频文件，而是先生成 ABC 文本，再经解析器转为 MIDI 文件，保证语言模态与符号音乐模态衔接。

大模型直接生成音乐面临两重困难，一是难以直接生成音频文件，需用符号音乐桥接语言与音频模态，二是训练语料中音乐生成知识有限，难以直接产出合格 ABC。微调与检索增强是两类主流领域化手段，前者需要大量训练资源与数据，后者即插即用且灵活高效。本文选择后者，因而无需外部训练即可让视觉语言模型获得足够音乐知识。

#### 检索参照与两层提炼

检索侧先由视觉语言模型为输入图像生成文字描述，再用 LongCLIP 分别编码图像与文字描述，得到图像嵌入与文本嵌入。数据库侧已将 168,385 首乐曲转为 ABC 记谱，并将其配对描述编码为嵌入向量。两端嵌入之间按余弦相似度计算相似分，选取与图像和描述均最相似的前 \(k\) 首乐曲连同描述一起写入提示词，供模型参照生成对应音乐。

相似度一步运算为余弦相似度，分子为两向量点积，分母为各自欧氏范数乘积，取值越高表示图像或描述与库中乐曲越接近。方法同时兼顾图像相似与文字描述相似，各取前列后合并为提示上下文。这种做法既给生成提供可模仿的乐曲范例，也帮助模型通过范例理解图像与音乐之间的对应关系，而非把多源特征融合成单一向量。

提炼包含两层先后关卡。第一层为语法关，解析器把生成 ABC 转为 MIDI 文件，若存在语法错误则报告错误并令视觉语言模型重新生成，成功才放行。第二层为质量关，MusPy 对已通过语法的 MIDI 计算 8 项指标，包括音域、音高数、音级数、复调、调式一致性、音高熵、音级熵与空拍率。这些指标风格无关，高熵适合追求无调平等的序列主义，低熵适合追求可预测旋律的流行乐。指标数值连同文字解释回送模型，由模型按图像与描述自主裁决如何修改，无固定阈值公式。

#### 文本动机与图像注意力解释

解释生成与提炼解耦。文本模态直接要求模型用文字陈述创作动机，说明为何选此调式与节奏。图像模态对每段生成文本取注意力平均，得到每个图像词元的平均关注强度，可定位模型生成该段时主要利用了图中何处。该计算需在推理时跟踪完整注意力矩阵，会导致 GPU 占用较高，原文提醒需按实际设备能力与模型规模取舍。

图像解释的一步运算为多维平均，注意力张量维度涵盖层数、头数、图像词元数与生成文本词元数，对层、头与文本维度取均值后保留图像词元维度，得到每块图像区域的平均关注强度。生成哪一段音乐就对应观察哪一段文本的注意力分布，从而定位该段主要利用了图中何处。该解释在推理完成后呈现，不参与改谱决策。

推理执行路径为串行两轮转谱。第一轮初谱经语法校验，第二轮精炼谱再经语法校验，两次失败均走重新生成分支，两次成功才产出最终 MIDI。采样步数、分块流式窗口、前瞻延迟、实时率与显存占用原文未披露。动机文本与热力图为事后解释产物，不回流改谱。理解冻结边界后，可知性能增益来自检索示例与指标回送的提示效应，而非参数拟合。

### 机器与人工评测如何证明质量与一致性收益

评测协议需先讲清公平性。机器侧用 SongEval 基准评估连贯性、音乐性、记忆度、清晰度与自然度，分数越高越好。另一路用最新多模态大模型 Grok4 做裁判，把音乐转为 ABC 后输入打分，量表为 1 分到 7 分，分数越高越好，音乐质量含总体、旋律、节奏、真实感与和声及平均，图文一致性含总体、语义、情绪及平均。基线为开源 Synesthesia 与现有最优 Mozart's Touch，前者用残差网络编码图像并以循环神经网络或 Transformer 生成，后者先生成图像描述再生成音乐并做大模型提炼，且按本文对齐设置。测试图像取自既有图像情绪数据集，人工侧 31 位听众经社交媒体与现场音乐场所招募，历时半个月，问卷与机器裁判同题。平均均为跨指标算术平均，而非跨样本合并，人工听测与神经代理结果分开解读，原文未报告方差与置信区间。

#### SongEval 初生成质量与消融代价

下表为 SongEval 5 维机器评测，分数越高越好，可重点对照平均分与记忆度例外，消融行可看检索与提炼各自代价。

| Metrics Methods | Coherence | Musicality | Memorability | Clarity | Naturalness | Average |
| --- | --- | --- | --- | --- | --- | --- |
| Synesthesia [24] | 2.31 | 2.38 | 2.10 | 2.15 | 2.10 | 2.21 |
| Mozart’s Touch [13] | 2.84 | 2.82 | 2.66 | 2.63 | 2.59 | 2.71 |
| Ours | 2.90 | 2.84 | 2.60 | 2.66 | 2.60 | 2.72 |
| w/o RAG | 2.78 | 2.63 | 2.54 | 2.49 | 2.48 | 2.58 |
| w/o Refinement | 2.81 | 2.79 | 2.56 | 2.63 | 2.57 | 2.67 |
| w/o RAG, Refinement | 2.76 | 2.62 | 2.52 | 2.46 | 2.41 | 2.56 |

连贯性上 Ours 为 2.90 分，Mozart's Touch 为 2.84 分，Synesthesia 为 2.31 分。音乐性上 Ours 为 2.84 分，Mozart's Touch 为 2.82 分，Synesthesia 为 2.38 分。记忆度上 Mozart's Touch 为 2.66 分，Ours 为 2.60 分，Synesthesia 为 2.10 分，本列为 Ours 唯一低于 Mozart's Touch 的主指标。

清晰度上 Ours 为 2.66 分，Mozart's Touch 为 2.63 分，Synesthesia 为 2.15 分。自然度上 Ours 为 2.60 分，Mozart's Touch 为 2.59 分，Synesthesia 为 2.10 分。平均上 Ours 为 2.72 分，Mozart's Touch 为 2.71 分，Synesthesia 为 2.21 分。消融平均上 w/o RAG 为 2.58 分，w/o Refinement 为 2.67 分，双去为 2.56 分，去检索降幅更大，说明检索示例兼顾语法示范与图文关系理解。

#### 大模型裁判的基线对照

下表为视觉语言模型裁判对两条可运行基线的打分，分数越高越好，原文完整表格另含其余行，本精简表未列出者不在此判最优。

| Metrics Methods | Overall | Melody | Music Quality Rhythm | Music Quality Authenticity | Harmony | Average | Overall | Music-Image Consistency Semantics | Music-Image Consistency Emotion | Average |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Synesthesia [24] | 3.0 | 2.4 | 3.6 | 2.8 | 2.2 | 2.8 | 3.8 | 2.8 | 3.8 | 3.5 |
| Mozart’s Touch [13] | 4.4 | 3.8 | 4.6 | 4.6 | 4.2 | 4.3 | 5.4 | 4.0 | 5.6 | 5.0 |

音乐质量总体上 Mozart's Touch 为 4.4 分，Synesthesia 为 3.0 分。旋律上 Mozart's Touch 为 3.8 分，Synesthesia 为 2.4 分。节奏上 Mozart's Touch 为 4.6 分，Synesthesia 为 3.6 分。真实感上 Mozart's Touch 为 4.6 分，Synesthesia 为 2.8 分。和声上 Mozart's Touch 为 4.2 分，Synesthesia 为 2.2 分。音乐质量平均上 Mozart's Touch 为 4.3 分，Synesthesia 为 2.8 分。

图文一致性总体上 Mozart's Touch 为 5.4 分，Synesthesia 为 3.8 分。语义一致性上 Mozart's Touch 为 4.0 分，Synesthesia 为 2.8 分。情绪一致性上 Mozart's Touch 为 5.6 分，Synesthesia 为 3.8 分。一致性平均上 Mozart's Touch 为 5.0 分，Synesthesia 为 3.5 分。原文完整 Table 2 本精简表未列出 Ours 与消融行，故不在此表内称最高，原文文字称 Ours 在质量与一致性两大类一致占优，具体数值以该表完整行与前后两表为准。

#### 人工听测趋势与例外

下表为人工问卷结果，量表与机器裁判一致，分数越高越好，可重点看真实感例外与总体趋势是否与机器一致。

| Metrics Methods | Overall | Melody | Music Quality Rhythm | Music Quality Authenticity | Harmony | Average | Overall | Music-Image Consistency Semantics | Music-Image Consistency Emotion | Average |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Synesthesia [24] | 3.65 | 3.52 | 4.10 | 4.04 | 3.47 | 3.75 | 2.80 | 2.75 | 2.83 | 2.79 |
| Mozart’s Touch [13] | 3.69 | 3.57 | 4.06 | 3.53 | 3.82 | 3.73 | 3.40 | 3.14 | 3.53 | 3.35 |
| Ours | 4.02 | 3.73 | 4.22 | 3.68 | 4.02 | 3.93 | 3.88 | 3.58 | 4.01 | 3.82 |

音乐质量总体上 Ours 为 4.02 分，Mozart's Touch 为 3.69 分，Synesthesia 为 3.65 分。旋律上 Ours 为 3.73 分，Mozart's Touch 为 3.57 分，Synesthesia 为 3.52 分。节奏上 Ours 为 4.22 分，Mozart's Touch 为 4.06 分，Synesthesia 为 4.10 分。真实感上 Synesthesia 为 4.04 分，Ours 为 3.68 分，Mozart's Touch 为 3.53 分，本列为 Ours 未胜出的关键例外。和声上 Ours 为 4.02 分，Mozart's Touch 为 3.82 分，Synesthesia 为 3.47 分。音乐质量平均上 Ours 为 3.93 分，Mozart's Touch 为 3.73 分，Synesthesia 为 3.75 分。

图文一致性总体上 Ours 为 3.88 分，Mozart's Touch 为 3.40 分，Synesthesia 为 2.80 分。语义一致性上 Ours 为 3.58 分，Mozart's Touch 为 3.14 分，Synesthesia 为 2.75 分。情绪一致性上 Ours 为 4.01 分，Mozart's Touch 为 3.53 分，Synesthesia 为 2.83 分。一致性平均上 Ours 为 3.82 分，Mozart's Touch 为 3.35 分，Synesthesia 为 2.79 分。人工绝对分低于大模型裁判，但三者排序与机器一致，且人工为防疲劳省略消融对照，未评测范围与失效案例原文未展开。

### 假设边界、部署代价与复现前提

方法假设质量指标需模型自主裁决。8 项指标风格无关，高熵与低熵各有利弊，不存在统一越高越好，模型需按图像与描述自行权衡。文本动机与注意力平均提供事后解释，而非因果证明，热力高亮右下人物不等于该区域必然决定调式，只能说明生成该段时该处获得更高平均关注。情绪仅为艺术单一侧面，语义与情绪一致性打分仍带主观性。

未验证的部署条件较多。更强视觉语言模型或音乐领域专用模型的效果仅为展望，以大模型为裁判的强化学习后训练也仅为未来方向。流式分块、前瞻窗口、采样步数、实时率、首音延迟与显存占用原文未披露，跟踪完整注意力矩阵的高占用提示了工程代价，但未给出可复现的延迟数字。测试图像范围有限，听众 31 位以 18 岁到 30 岁为主，多数有音乐或视觉背景，13 位无相关经验，结论外推到更广人群需谨慎。

复现前提需区分三件事。代码链接经检查当前可用，说明文档完整度为部分，权重与数据依赖外部开源模型与数据集，需自备 Keye-8B、LongCLIP、MidiCaps 与 MusPy 环境。隐藏维度、前 \(k\) 条中的 \(k\) 值、采样超参与信号规格原文未披露，缺值不按惯例补充。建议先跑通两次转谱的成功与失败回路，再验证检索拼提示与指标回送两处增益，平均权重不明时不猜测总人数或总时长。

工程选型上，零训练适合无算力用户快速验证图文配乐，代价是记忆度上 Mozart's Touch 为 2.66 分高于 Ours 的 2.60 分，人工真实感上 Synesthesia 为 4.04 分高于 Ours 的 3.68 分。若应用看重抓耳记忆点或逼真质感，需另做针对性提炼。对照基线试听时应同时核对质量平均与一致性平均，不以单列论全表最优。

按原文分工补一步执行过程更稳妥。首版生成先由视觉语言模型写出图像文字描述，再与原图分别计算余弦相似度检索前 \(k\) 条乐曲连同描述拼入提示词，检索只给参考例，真正谱面仍由模型按图像与描述自主融合生成，全程无需外部训练。提炼阶段先过解析器转 MIDI 报错重生，再把 MusPy 八项指标结果与说明回送模型自判，解释阶段对注意力在层、头与生成词位取平均得到图像关注，所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数与前瞻延迟，音乐以 ABC 记谱文本与 MIDI 符号形式流转，不涉及波形采样与频谱帧率，解析器负责 ABC 到 MIDI 的语法校验
- **训练与评测数据**：外部知识库采用 MidiCaps 的 168,385 个 MIDI 文件及配对文本描述，评测图像取自文献中的测试图像集合，人工评测招募 31 位听众，机器评测采用 SongEval 与 Grok4 裁判
- **算力与训练耗时**：PyTorch 框架，Ubuntu 22.04.5 LTS 系统，Intel Xeon Gold 6133 CPU 主频 2.50 GHz，单张 NVIDIA A100 GPU，未披露训练步数与耗时，属无模型训练阶段
- **核心超参数与配置**：视觉语言模型采用 Keye-8B，跨模态编码采用 LongCLIP，检索取相似度最高的前 \(k\) 条，\(k\) 值与隐藏维度原文未披露，提炼采用 MusPy 的 8 项指标，裁判打分范围为 1 分到 7 分
- **推理速度与部署开销**：原文未披露实时率、首音延迟、吞吐与显存数值，仅说明跟踪完整注意力矩阵会导致 GPU 占用较高，需按设备能力与模型规模取舍
- **开源产物与协议状态**：论文给出代码地址，资源检查显示代码链接当前可用，说明文档完整度为部分，权重与数据依赖外部开源模型与数据集，未说明一键运行脚本
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SongEval 平均 2.72 高于 Mozart's Touch 的 2.71，连贯性 2.90 等四项胜出，但记忆性 2.60 落后于 2.66 并非全面最优。

- 核心优势：三组 SongEval 直接消融从 2.72 降至 2.58 与 2.67 与 2.56，直接隔离 RAG 与精修各自作用且去除 RAG 损失更大。

- 核心优势：Grok4 音乐质量 5.2 高于 4.3 且 31 人人测音乐平均 3.93 高于 3.75、一致性 3.82 高于 3.35，形成机器与人工互证。

- 主要短板：SongEval 记忆性 2.60 低于 Mozart's Touch 的 2.66，人工真实感 3.68 低于 Synesthesia 的 4.04，存在关键子集落后短板。

- 主要短板：Grok4 评委可能存在偏好且绝对分高于人类，31 人为社交媒体便利样本年龄集中 18 至 30 岁且人测为减疲劳省略消融。

- 主要短板：双路相似度合并方式与 top-k 值及提示模板均未披露，注意力热图解释忠实度未经独立验证且全矩阵追踪 GPU 占用高。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icmr-2026 论文汇总](/audio-research-portal/posts/conference-icmr-2026/)
