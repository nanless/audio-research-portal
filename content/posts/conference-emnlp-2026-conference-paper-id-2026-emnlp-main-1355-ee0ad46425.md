---
title: "AnyCap: Omni-Modal Captioning with Instruction Alignment"
date: 2026-12-04
draft: false
description: "AnyCap 用冻结基座加轻量修订统一服务图像视频与音频，以 28 种指令三元组与内容风格解耦评测证明内容提升最大约 46 % 而风格提升较小，代价是依赖数据配比与模型评测。"
tags: ["基准测试", "数据集", "多模态学习", "音频字幕生成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "指令对齐的全模态描述：修订精修统一图像视频与音频"
paper_digest_original_title: "AnyCap: Omni-Modal Captioning with Instruction Alignment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1355"
paper_digest_workbench_source_sha256: "9bc252f10d94b677cd73441d29d80980743ee841894168f28e47b4488c8d7855"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1355/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1355.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频字幕生成"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "AnyCap 用冻结基座加轻量修订统一服务图像视频与音频，以 28 种指令三元组与内容风格解耦评测证明内容提升最大约 46 % 而风格提升较小，代价是依赖数据配比与模型评测。"
paper_digest_reader_sections: [{"heading":"通用描述模型为何难以听从细粒度自然语言指令","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从直接生成转向修订精修的即插即用总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"数据感知指令与三元组如何为修订提供监督","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"内容风格解耦评测与图像模态的主结果","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"公开基准与音频模态的增益与局限","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"修订范式数据配比与篇幅控制的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界未验证部署与复现核对","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Tsinghua University","Shanghai AI Laboratory"],"name":"Yiming Ren"},{"affiliations":["Tsinghua University"],"name":"Zhiqiang Lin"},{"affiliations":["Tsinghua University"],"name":"Yu Li"},{"affiliations":["Tsinghua University"],"name":"Meng Gao"},{"affiliations":["Tsinghua University"],"name":"Junjie Wang"},{"affiliations":["Tsinghua University"],"name":"Zicheng Lin"},{"affiliations":["Tsinghua University","Shanghai AI Laboratory"],"name":"Jifeng Dai"},{"affiliations":["Tsinghua University"],"name":"Yujiu Yang"},{"affiliations":["Shanghai AI Laboratory","The Chinese University of Hong Kong"],"name":"Wenhai Wang"},{"affiliations":["Tsinghua University"],"name":"Ruihang Chu"}]
paper_digest_abstract_sha256: "b248db7f034b158907c5538dec0b7fd9d4327e31b87d9429aba4d8796b9b1945"
paper_digest_sidecars: {"citation.bib":{"sha256":"4764d97bc994f3c254a14aee9f81bbfe9c6bbfa0128323b034ccc025889883a5","url":"/audio-research-portal/client/papers/2026-12-04/conference-ee0ad464250508c57ac86641/citation.bib"},"citation.json":{"sha256":"9111567dda01e35b61be2ce924bdda45d85f88ccfcbefd744a4e0b4eaa9d1c91","url":"/audio-research-portal/client/papers/2026-12-04/conference-ee0ad464250508c57ac86641/citation.json"},"citation.ris":{"sha256":"ddef4499d91a68cec1e482e4c744eefb61cc6b6ae0c0616afa57201d409e7918","url":"/audio-research-portal/client/papers/2026-12-04/conference-ee0ad464250508c57ac86641/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3e99beae413782a2d4beb894d47c2a3cc4a2f617cd31f09447711250f6290521","url":"/audio-research-portal/client/papers/2026-12-04/conference-ee0ad464250508c57ac86641/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1355"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1355"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1355"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1355/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1355.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d006b6e5e83e255b2508123de5048302b719998c9394798a4d3640eab877e2cc"
paper_digest_api_reader_plan_sha256: "ecd0a246aaea360f44a8a5de8e7def0bf7cbbb0d8fbb633e3db25304d9a8a149"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e25577ee35d60661eee3533c4d67233394a3623438d95fcaa8a483027d02f41a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a6cf6f137375d4a975eb4f3590a29a3f8f20e739dfcf7008e0e920d00f9cc6e1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ec789093e946455974eee6683def60e696e008dcc75985969bf2325296cf47d9"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6546e241b0f42e6c5ec42e48b2f9b7b479182fe53dd4e91b2adb52c238e146be"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 指令对齐的全模态描述：修订精修统一图像视频与音频

> 英文题目：*AnyCap: Omni-Modal Captioning with Instruction Alignment*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1355`
> DOI：`10.18653/v1/2026.emnlp-main.1355`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1355/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1355.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 3.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yiming Ren：Tsinghua University；Shanghai AI Laboratory
- Zhiqiang Lin：Tsinghua University
- Yu Li：Tsinghua University
- Meng Gao：Tsinghua University
- Junjie Wang：Tsinghua University
- Zicheng Lin：Tsinghua University
- Jifeng Dai：Tsinghua University；Shanghai AI Laboratory
- Yujiu Yang：Tsinghua University
- Wenhai Wang：Shanghai AI Laboratory；The Chinese University of Hong Kong
- Ruihang Chu：Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 可控描述任务输入为图像 mimg、视频 mvid 或音频 maud 加上自然语言指令 q，输出需同时满足内容指向与风格约束的描述文本。现有基座多模态大模型多为通用理解模型，虽能偏向指令焦点，却常输出宽泛描述或无关细节，长度嵌入与边界框等控制接口彼此孤立，难以组合细粒度需求。直接用指令微调基座模型易损伤通用语言能力，而图像偏重外观、音频偏重事件与韵律等模态差异又迫使各模态维护独立模型。数据侧多为单模态粗粒度媒体描述对，音频尤缺长描述，BLEU 与 CIDEr 等词重叠指标缺乏语义感知，直接用大模型打分则随指令类型大幅波动。

**核心思路与方法架构：** 与最接近的 Aligner 式静态文本到文本纠偏不同，AnyCap 保留其由粗到精的修订思想，但把对齐目标改为由每条 q 动态指定的多模态条件修订，基座参数全程冻结。沿单条样本看，冻结的基座模型先由 m 生成通用初稿 y0，AnyCap 以三元组 m、q 与 y0 为联合条件经由公式 \(y_c = M_a(m, q, y_0)\) 生成终稿 y_c。模态侧用 InternViT 处理图像与视频、用 EAT 处理音频，经各自 MLP 投影到统一语义空间，文本侧将 q 与 y0 分词嵌入后与模态嵌入拼接送入由 InternLM 初始化的大语言模型。训练仅更新 AnyCap 内部语言模型与 MLP，模态编码器与外部基座保持冻结，约 40% 样本采用已满足指令的 (q, c, c) 以抑制过度编辑，整体为离线后处理式即插即用模块，单模型同时服务三种模态。

**关键实验与核心代价：** 在自建 AnyCapEval 上，AnyCap-8B 将 GPT-4o 的内容得分相对提升 46%，风格得分相对提升 12%，内容增益普遍大于风格增益。公开基准 VidCapBench 上，以原文指标名 acc 为指标，Qwen2.5VL-7B 从 13.1% 提高到叠加 AnyCap-2B 后的 14.6%，同条件下 pre 从 53.5% 提高到 55.8%，表明幻觉减少且运动与内容线索捕捉更好。关键消融显示修订并非以写长取胜，GPT-4o 在视角控制上的响应长度从 95.8 词降至 49.6 词而绝对关键点数从 2.96 变为 2.29，相对直接调优范式优势明显。人工核验显示 AnyCapEval 与人类判断的 Spearman 相关系数内容为 0.93、风格为 0.88，训练代价为 32 张 NVIDIA A100 上 2B 版本 6 小时与 8B 版本 21 小时，原文未提供推理时延与吞吐实测。

**适用边界与深读导览：** 结论成立依赖于基座初稿 y0 提供基本内容与冻结编码器保留感知能力，在 3D 结构或触觉信号等新兴模态上仍缺高质量指令数据，音频基线本身较弱导致绝对分低于视觉。风格维度含主观成分且评估依赖 GPT-4o 充当裁判，虽经换裁判与提示扰动检验排名稳定，仍不宜视为人工听测的完全替代，部署侧的实时性与噪声鲁棒性亦未验证。欲深究修订融合机制可查阅第 3.1 节架构与公式 1，欲复核关键点密度与风格量表可查阅第 3.3 节与附录 B，欲对照数据配比与失败模式可查阅第 4.3 节与附录 C。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/qishisuren123/AnyCap> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 通用描述模型为何难以听从细粒度自然语言指令

多模态大语言模型正在走向能够同时处理图像视频与音频的全模态智能，文本描述因此成为连接不同模态的统一语言接口。无论是跨模态检索问答还是内容生成，系统都需要先把所见所闻压缩为一句话或一段话。用户已不满足于一句泛化概括，而是希望用自然语言指令直接规定应当包含哪些内容与以何种风格呈现，这把描述从单一映射变成了以指令为条件的生成任务。

现有描述模型在这一任务上表现出明显的指令跟随不足。许多模型本质上是通用理解模型，面对开放提示容易偏向泛化内容，产出宽泛描述或与要求无关的细节。已有的可控手段多依赖特殊标记或边框来引导局部描述，接口彼此孤立且难以组合，无法表达例如排除画面中的干扰物或只讲树与钟楼相对位置这类细粒度要求。直接用指令微调基座又会削弱其通用语言能力，带来灾难性遗忘风险。

为降低直接生成的难度，论文把任务转为基于初稿的修订。冻结的基座模型先对输入给出初始描述，单个增强模型再联合原始模态观测、初始描述语义与用户指令生成终稿。实现上模态特征由专用编码器抽取并经线性变换映射到统一语义空间，再与指令及初稿的文本嵌入拼接后送入大语言模型。训练仍按终稿做下一词预测，学习重心放在补齐指令要点与修正事实偏差上，其中约 40% 样本本身已符合指令，用以抑制过度改写并稳定训练。

#### 模态差异与数据缺口

把指令对齐扩展到全模态会进一步放大难度。图像常需刻画实例外观，视频需处理动作时序与镜头运动，音频则涉及事件与声学线索，不同模态对内容与表达的要求并不一致。以往常为每种模态单独训练模型维护成本很高。论文系统梳理文献与下游需求按模态特点整理出 28 种指令类型，内容侧如背景事件实例动作外观位置视角区域风格侧如简洁详细体裁篇幅文风，覆盖 3 模态的不同组合。数据侧同样稀缺多数公开集只提供单模态粗粒度描述，音频尤其只有短句而缺少长描述。论文为此构建约 300,000 组三元组覆盖图像 125,000 组视频 100,000 组音频 75,000 组，每组包含贴合内容的指令、高质量描述与欠优描述，用以学习对照差异。

#### 评测缺口与解耦思路

评测侧也缺乏可靠标尺。机器翻译类指标如 BLEU 与 CIDEr 只度量词面重叠会给语义相反的句子打出相近分数，无法识别事实错误与指令违背。直接用大语言模型打分又随机性很大轻微改写提示或多次查询就可能大幅波动。基于模型抽取关键点再算准确率召回的路线同样不稳定抽取的数量与粒度每次不同，与人工标注的相关性很低。论文因此把多样指令归为内容与风格两个正交维度内容侧统计指令要求的关键点命中情况并按描述长度归一化为密度，奖励简洁命中而惩罚冗余风格侧对照人工参考按 0 至 4 分评定叙述方式与流畅度，二者分开计分以避免文辞润色掩盖事实偏差。

### 从直接生成转向修订精修的即插即用总体流程

AnyCap 的实质增量在于把难题从从零生成改为依据初稿修订。基座多模态大语言模型保持冻结先对模态输入给出初始描述，随后由一个轻量统一模型融合 3 路信息完成精修。与直接微调基座相比学习目标聚焦于如何补齐缺失要点删去违背指令的冗余并纠正幻觉。与仅做文本到文本纠偏的前人工作不同这里的对齐目标由每条用户指令动态指定，且必须同时立足于原始多模态观测，而非固定为单一偏好。

为看清 3 路信息如何汇合请沿下图从左向右阅读。左侧为工作流中间为编码器投影与大语言模型拼接结构右侧上方为雷达图展示的增强效果下方为人工对自动评测的认同度表格。注意冻结与可训练模块的图标区分以及雷达图中增强前后包络的扩张方向。

[![原论文 Figure 2：AnyCap framework. (a) AnyCap is stacked upon various MLLMs, refining their initial captions into…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95bc10aca276/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95bc10aca276/figure-1.png)

*论文图 1：工作流架构雷达图与人工认同表：冻结基座初稿经统一模型精修（原论文 Figure 2）。*

像素显示左侧指令与媒体同时送入冻结基座得到初始答案该答案与原始指令一起回送至 AnyCap 输出精修描述。中间视觉编码器与音频编码器均标记冻结经由各自投影层转为共享语义空间的标记再与指令加初稿的文本标记拼接后送入可训练的大语言模型。右侧雷达覆盖外观动作位置移动等十余个维度增强后的包络明显外扩。下方表格显示内容认同 95.8% 风格认同 96.5% 总体 96.2% 仅 2.2% 明确反对。

端到端可记为初始输入经冻结基座得到初稿再由增强模型结合指令与原始观测生成终稿其中输入覆盖图像视频或音频 3 种模态。具体实现先用视觉与音频编码器提取模态特征经多层感知机投影至共享空间同时对指令与初稿分词嵌入最后拼接送入大语言模型自回归生成。监督仍是标准的下一词预测但学习重心是初稿到目标的修订模式。约 40% 训练样本本身已满足指令用于让模型学会何时无需改动。

推理时 AnyCap 作为独立模块堆叠在任意基座之上无需修改基座参数也可用于数据集重标注。两个版本分别记为 2B 与 8B 内部语言模型与投影层可训练外部模态主干全程冻结。原文未披露采样率帧长步长码率与通道维度也未给出延迟与吞吐的实测数值因此无法复述 1 秒音频的精确张量形状只能确认模态与文本两路标记在模型输入处汇合后统一解码。

### 数据感知指令与三元组如何为修订提供监督

AnyCapData 围绕 28 种指令组织分为内容与风格两大正交维度。内容侧要求增删特定信息例如提供或抑制场景背景指明事件与时序变化强调或忽略特定实体以及刻画实例外观位置运动视角与区域限制。风格侧约束表达形态例如简洁详略诗歌叙事与主题文体还包括字数与句子数的长度限制。每种控制标注了适用模态图像视频与音频并非全部共享清单在原文指令表中完整给出。

为支撑修订学习每条样本组织为三元组记作指令优质描述与次优描述。优质描述严格服从指令次优描述或是未受控的泛化初稿或是注入了遗漏要点事实偏差与风格违背的幻觉版本。训练配比用 3 段数字表示 3 类样本的相对比例中间一段对应无需修改的完全正确样本。下表截取音频模态的 3 组配比展示内容与风格在该模态上的相对提升便于观察配比变化的影响。

| Data Ratio | Content | Audio Style |
| --- | --- | --- |
| 2B-121 | -3.2% | 0.3% |
| 2B-102 | 11.1% | -3.6% |
| 8B-221 | 18.2% | 11.7% |

表中音频内容在 2B-121 配比下出现 -3.2% 的倒退 2B-102 配比下风格出现 -3.6% 的倒退说明配比不当会在弱模态上暴露短板而 8B-221 配比下音频内容与风格分别达到 18.2% 与 11.7% 的相对提升。指令与优质描述由多模态大语言模型联合生成避免先定指令后补描述导致的文不对题音频提示时还附上参考描述以减少幻觉。每种模态类型先经约 20 例人工核验模板大规模生成后再抽查约 5% 样本认同度超过 95% 并辅以长度门限与自动检查过滤退化输出。

为理解修订而非重写的行为请看下图上下 2 例。上一例要求描述港口但排除船只下一例要求用简洁风格描述视频中的自行车。左侧为基座的初始输出其中红色片段为违背指令或与实景不符之处右侧为精修后的合规表达绿色片段为保留或补齐的关键信息中间箭头表示由 AnyCap 完成的转换。

[![原论文 Figure 6：AnyCap enables controllable captioning across modalities by refining base model outputs to better…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95bc10aca276/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95bc10aca276/figure-4.png)

*论文图 4：跨模态修订示例：删去幻觉冗余并补齐指令要求的事实（原论文 Figure 6）。*

像素显示上例初始描述虚构了葱郁树木与柔和云朵等自然景象精修后改为晴朗天空下整齐堆叠的彩色集装箱与平静水面远处山影隐约可见既去除了幻觉又落实了排除船只的要求。下例初始输出掺入大量营销话术精修后压缩为黄色自行车停放在潮湿人行道与背景可见停靠车辆等可验证事实体现了删减冗余与保留要点的修订特征。全程无需调整基座参数。

### 内容风格解耦评测与图像模态的主结果

AnyCapEval 把多样指令归纳为内容与风格两个维度分别打分避免文笔掩盖事实错误。内容侧先为每条指令标注关键点集再用 GPT-4o 作为匹配器判断预测描述命中了其中几项为降低方差把评测重构为受限二分类而非开放生成。风格侧将预测与人工参考在指令条件下对比按 0 至 4 分判分综合语义相似幻觉严重程度与文体符合度。训练仅使用官方训练划分评测使用官方测试划分并经过程序去重防止泄露。

下图用两个具体例子说明上述解耦。上方面板为内容评测下方面板为风格评测均给出指令关键点待评描述与打分理由。阅读时先看指令对长度与要点的限定再对照彩色高亮的命中情况最后核对右侧的逐点得分与总体评分规则。

[![原论文 Figure 3：Details of AnyCapEval. Examples for content evaluation via KPD and style evaluation via rules.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95bc10aca276/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/95bc10aca276/figure-2.png)

*论文图 2：内容关键点命中与风格对照打分示例：粉笔画与堡垒海景（原论文 Figure 3）。*

像素显示内容例要求 30 至 120 词描述地面粉笔画列出 8 个关键点待评描述命中其中 5 项遗漏了下方文字脸形与耳形三项。风格例要求 10 至 20 词简述堡垒海景参考答案提及远山与田野 InternVL2.5-8B 输出遗漏该细节得 2 分 GPT-4o 输出与参考相当且无幻觉得 3 分。内容分进一步经关键点密度归一化用命中数除以词数再乘以 100 促使模型以更短篇幅承载更多要点字数与人工信息量的相关性也支撑了这一设计。

下表截取图像模态在 AnyCapEval 上的子集包含 GPT-4o 及其叠加 2B 与 8B 精修模块的三行。每个单元格前半为绝对分后半为相对基座的增量内容侧覆盖位置外观等控制风格侧覆盖简洁详细等形态便于比较不同容量精修模块的效果。

| y Model | g g Content ↑ Style ↑ IPos. IApp. Ins. Per. Avg. Brf. Det. Thm. Poe. Nar. Avg. |
| --- | --- |
| GPT-4o | 1.55 3.25 3.84 2.94 2.89 1.91 1.86 2.59 2.74 2.59 2.26 |
| AnyCap-2B | 3.011.46 4.321.07 4.550.71 4.571.62 4.111.22 2.290.38 1.980.12 2.380.21 3.020.29 2.780.20 2.460.19 |
| AnyCap-8B | 3.481.93 4.811.56 4.891.06 5.002.05 4.541.65 2.380.47 2.350.49 2.820.24 3.100.37 2.870.28 2.650.39 |

表中 GPT-4o 内容平均为 2.89 风格平均为 2.26 叠加 2B 后分别升至 4.11 与 2.46 叠加 8B 后进一步升至 4.54 与 2.65。内容增益明显大于风格符合内容控制信号更明确而风格更主观的判断。原文还报告开源 InternVL2.5 经 2B 精修后图像风格超过未辅助的 GPT-4o 体现了轻量模块对强基座与弱基座的普适增益但风格绝对分仍低于内容提示文体控制更难。

### 公开基准与音频模态的增益与局限

为检验跨模态泛化原文还在 MIA-Bench 与 VidCapBench 等公开基准上测试。MIA-Bench 上 InternVL2.5 与 Yi-VL 均有指令跟随提升 GPT-4o 叠加 8B 后达到该评测设定下的最好表现。VidCapBench 上 Qwen2.5-VL-7B 叠加后准确率精确率与简洁度分别提升幻觉减少且运动内容捕捉更完整。人类偏好盲测与专家非专家手写对照也显示精修输出更贴近意图视觉任务已接近非专家水平。

音频公开集参考文本较短指标更为敏感下表展示 AudioCaps 与 Clotho 上的完整对比。评价采用 spice 与基于句嵌入的相似度行覆盖 GPT-4o 与两种容量的精修组合单元格后半为相对基座的增量便于观察小步改进在短参考下的表现。

| ( Model sp. | ) AudioCaps ↑ sbt. | sp. | Clotho ↑ sbt. |
| --- | --- | --- | --- |
| GPT-4o 0.06 | 0.41 | 0.07 | 0.37 |
| AnyCap-2B 0.060.00 | 0.450.04 | 0.070.00 | 0.400.03 |
| AnyCap-8B 0.070.01 | 0.450.04 | 0.080.01 | 0.400.03 |

表中 GPT-4o 在 AudioCaps 上 spice 为 0.06 句嵌入相似度为 0.41 叠加 2B 后后者升至 0.45 增量为 0.04 spice 基本持平。Clotho 上也有类似的小幅上移 8B 在两集上 spice 分别达到 0.07 与 0.08。绝对数值不大但考虑到音频基座本身较弱例如 MiniCPM-o 音频风格平均仅 0.71 远低于图像视频任何去幻觉与补全都会带来较大的相对增益最高可达约 70% 这也说明指令对齐音频仍处于欠发展阶段。

需要区分模型打分与人工判断。自动评测用 GPT-4o 担任法官并经 QwenVL3 替换与提示改写验证最大偏差不超过 0.03 排序保持稳定 Spearman 相关系数不低于 0.88 人工认同度超过 95%。即便如此风格一致性天然低于内容音频长描述稀缺与参考简短仍会放大方差。原文未提供大规模听众平均意见分等人工听测结论主要依赖模型评测加有限人工核验部署前需在目标场景补做人工复核。

### 修订范式数据配比与篇幅控制的消融证据

为何不直接微调基座是本节的核心问题。原文比较了 3 种替代路线。有监督微调在提示中加入指令后更新基座直接偏好优化用优选与非优选对训练基座自省路线则在测试时让基座自行检查并改写。AnyCap 的区别在于以初稿为参照只学习向指令的修订量而非从零生成完整对齐描述从而保留基座能力并实现单模型服务 3 模态。

下表给出在 MIA 基准上 4 种路线的相对提升均以各自原始基座为参照。列分别为有监督微调直接偏好优化自省与 AnyCap 数值为平均相对改进该对比使用相同的指令类型模态分布与数据量保证公平。

| SFT | DPO | SC | AnyCap |
| --- | --- | --- | --- |
| 1.2% | +7.0% | +2.8% | +16.9% |

表中有监督微调仅提升 1.2% 直接偏好优化提升 7.0% 自省提升 2.8% 而 AnyCap 达到 16.9%。在 AnyCapEval 上的分模态对比也呈现类似排序修订范式在内容与风格上均领先。原因在于强基座的错误多为违背指令而非事实错误频繁纠正未受控样本带来的收益大于纠正幻觉样本这一点在数据配比消融中得到呼应。

配比消融覆盖完全正确样本占比从 0% 至 50% 的多个取值分别考察图像视频与音频在内容与风格上的相对提升。原文在正文与附录中报告了多组配比的平均改进完全正确样本对应无需修改的正例用于让模型学会何时保持不动。观察峰值位置与在 50% 处的回落有助于理解保留纠错能力与抑制过度改写之间的平衡。

原文正文明确指出性能在约 40% 完全正确样本处达到峰值随后在 50% 处回落过多不动样本会导致过拟合而削弱纠错能力。附录多配比对比也显示增加未受控样本常比增加幻觉样本更有效这与强基座多为违背指令而非事实错误的观察一致。原文最终采用约 40% 的正确样本以稳定训练并抑制过度编辑。

### 假设边界未验证部署与复现核对

原文明确的主要局限在于高质量数据资源的可用性尤其是三维结构与触觉等新兴模态尚缺指令化语料。框架本身模块化可扩展一旦对应数据集就绪即可按开源流程扩展。当前结论仅覆盖图像视频与音频且音频绝对性能仍低开放音频基座明显弱于视觉基座跨领域部署时不能默认泛化到医疗工业等高风险场景需补做领域适配与安全评估。

#### 复现要点与训练配置

复现核对需区分三件事。训练使用 32 张 NVIDIA A100 80 GB 分布在 4 个节点 2B 版本约 6 小时收敛 8B 版本约 21 小时。优化器为 AdamW 学习率 0.000001 余弦调度预热比例 0.03 权重衰减 0.01 全局批大小 256 混合精度 BF16 最大序列长度 4,096。语言模型自 InternLM 初始化视觉编码器与音频编码器全程冻结仅更新语言模型与映射层。上述超参数与附录清单一致可作为复现起点。

数据配比直接影响修订行为。训练三元组包含未受控粗稿已达标正例与含幻觉负例 3 类约 4 成样本本身已符合指令用以抑制过度修订过多正例则会引起过拟合。构建时每种指令模板先经约 20 例人工核验大规模生成后再抽验约 5% 数据与人工偏好的一致率超过 95% 并辅以长度门限与自动检查过滤退化输出。评测侧与人工排序的等级相关系数不低于 0.88 更换评测模型与改写提示后排名保持稳定可作为可信度旁证。

#### 公开状态与选用建议

公开状态需如实表述。论文给出代码地址并称将公开本次第三方存档显示链接可达但第三方可达不等于作者已开源第三方仅证明链接可达不证明作者已公开权重需以作者仓库实际代码权重数据与说明为准。复现前先核对权重是否提供下载代码是否可直接运行以及许可限制不宜仅凭可达状态认定已完全开源。

选型建议上若基座已强但指令违背多优先叠加轻量精修而非重训基座既保留通用能力又获得内容与风格双增益。内容侧增益常大于风格侧严格长度与文体控制更主观难学需接受风格提升小于内容的现实并在评测中分别报告关键点密度与 0 至 4 分风格分避免用单一总分掩盖短板。下游生成可将精修描述作为更干净的提示视频与图像生成已见视觉语义更贴合的案例但须保留人工抽查防止细微偏差被放大。

人工对照进一步支撑实用性。盲测显示精修描述更贴合指令要求专家与非专家手写对照中模型在视觉任务上达到相当水平音频任务仍有差距。把精修描述用于下游生成时原有噪声提示被替换为更完整准确的描述有助于提升图文视频一致性但提升幅度受基座与任务类型影响不宜夸大为通用生成器改进。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长码率前瞻延迟与 RTF 视觉侧仅说明 448 像素与动态分块处理，音频侧仅说明采用音频编码器。
- **训练与评测数据**：AnyCapData 约 300,000 组三元组，含图像 125,000 组视频 100,000 组音频 75,000 组，来源为公开集训练划分并去重，覆盖 28 种内容与风格指令。
- **算力与训练耗时**：32 张 NVIDIA A100 80 GB 分布在 4 个节点，每卡配 10 核，2B 版本约 6 小时收敛，8B 版本约 21 小时。
- **核心超参数与配置**：AdamW 优化三轮，学习率 0.000001，余弦调度预热比例 0.03，权重衰减 0.01，全局批大小 256，混合精度 BF16，最大序列长度 4,096。
- **推理速度与部署开销**：原文未披露延迟吞吐显存与 RTF 实测，仅知 2B 与 8B 为轻量堆叠模块，推理时基座冻结直接调用。
- **开源产物与协议状态**：论文给出代码地址并称将公开本次第三方存档显示链接可达，但第三方可达不等于作者已开源，需以实际仓库为准。
- **附录与补充材料要点**：附录含数据集来源划分指令清单生成模板评测提示词法官替换与提示扰动验证以及下游生成与人工标注细节。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.3/10 | 开源 3.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1355`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1355/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1355.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1355`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以冻结基座初稿为起点做三条件动态修订，单模型统一图像视频音频三模态，设计自洽且可验证。

- 核心优势：在MIA-Bench与VidCapBench等多公开基准持续提升，并附SFT/DPO/SC范式对照与数据配比直接消融。

- 核心优势：人工核验内容与风格Spearman分别达0.93与0.88，换裁判与提示扰动下排名保持稳定。

- 主要短板：评估依赖GPT-4o充当内容与风格裁判，虽经稳健性检验仍存裁判偏置风险，音频绝对分明显偏低。

- 主要短板：原文未提供推理时延与吞吐实测，部署侧实时性与噪声鲁棒性未验证，工程证据仅为口头主张。

- 主要短板：视频IAct内容从3.44降至3.19且个别风格类小幅下降，复杂动作与主观风格控制尚未完全稳定。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
