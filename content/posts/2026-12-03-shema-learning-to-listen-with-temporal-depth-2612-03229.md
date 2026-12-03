---
title: "SHEMA: Learning to Listen with Temporal-Depth Prefixes for Frozen SpeechLLMs"
date: 2026-12-03
draft: false
tags: [音频问答, 音频推理, 前缀微调, 语音, 流式处理]
categories: [论文速递]
description: "针对流式语音大模型只调推理侧而忽视听取表征的问题，SHEMA 用时间深度双条件前缀在冻结编码器内转向中间表征，在两条骨干与三个问答推理任务上以约 150 万至 240 万可训练参数稳定超过同参数编码器 LoRA，多维扰动分析与推理时干预证明了时间深度分配的功能性，代价是最优时间分组随任务变化且多数设置仍不及解冻大模型的 LoRA。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.03229"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结语音大模型如何随时间调整听取方式"
paper_digest_original_title: "SHEMA: Learning to Listen with Temporal-Depth Prefixes for Frozen SpeechLLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.03229v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.03229v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.03229v1.pdf"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"method","id":"method.prefix-tuning","label":"前缀微调"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "前缀微调"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对流式语音大模型只调推理侧而忽视听取表征的问题，SHEMA 用时间深度双条件前缀在冻结编码器内转向中间表征，在两条骨干与三个问答推理任务上以约 150 万至 240 万可训练参数稳定超过同参数编码器 LoRA，多维扰动分析与推理时干预证明了时间深度分配的功能性，代价是最优时间分组随任务变化且多数设置仍不及解冻大模型的 LoRA。"
paper_digest_reader_sections: [{"heading":"只调推理侧为何不够：流式听取需要随时间变化","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SHEMA 总览：在冻结编码器内按时间组生成前缀","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"时间嵌入与层嵌入相加后如何映射为前缀","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"只用回答损失训练听取：冻结边界与优化细节","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同等参数下主结果能否稳定超过编码器 LoRA","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时间与深度条件缺一不可吗：消融与秩截断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of","Artificial Intelligence","Sungkyunkwan University"],"name":"Yunsu Kim"},{"affiliations":["Department of","Applied Artificial Intelligence","Sungkyunkwan University"],"name":"Eunil Park"}]
paper_digest_abstract_sha256: "07ac82bdc279800e1f2b2f4c34d884093a1ab2dc508a7c18314c31d5b4d6d66a"
paper_digest_sidecars: {"citation.bib":{"sha256":"5e98dfd316a0dda7bb856c48fba049712d8cfe16bd349388a02e4ddabb2eb770","url":"/audio-research-portal/client/papers/2026-12-03/2612-03229/citation.bib"},"citation.json":{"sha256":"a199b6c87e23ec9f00a88831b9d98151c122ccd899c20165bb688b481fab24f4","url":"/audio-research-portal/client/papers/2026-12-03/2612-03229/citation.json"},"citation.ris":{"sha256":"7197a181b81eff040994c74626e80d731593c00cc372b427ab630b1fa1337f4c","url":"/audio-research-portal/client/papers/2026-12-03/2612-03229/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4f7277c9c4b8304ae1b9fbfd3b951ed844608a0577ad51b8931d58fa2849e245","url":"/audio-research-portal/client/papers/2026-12-03/2612-03229/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "fcb6ffb238a023b4dc6c1e59c39c185193a3132ab7a612f4efde2ce79c826525"
paper_digest_api_reader_plan_sha256: "2312ef7b92e78ee130baf991a694ac7fc000f7d56ff87ada2a0f3530b5727d70"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cc64db6dd0f27f22040d60a354620cd15b9849306543c79ec9270e34e09386da"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "d32747554f6922a1772c054b5ba5c0894dda2f13eb9e8b187a7639873f122a6e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0a51ec45f56917286b986b11d1affd79154b973d86d5a132073159f3885c9cfd"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cebf531a51b457211cc3ea9b3ac76481f9e363e9a59e6125cd05a10ae285e8af"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结语音大模型如何随时间调整听取方式

> 英文题目：*[SHEMA: Learning to Listen with Temporal-Depth Prefixes for Frozen SpeechLLMs](https://arxiv.org/abs/2612.03229v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [前缀微调](/audio-research-portal/papers/?concept=method.prefix-tuning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Yunsu Kim：Department of；Artificial Intelligence；Sungkyunkwan University
- Eunil Park：Department of；Applied Artificial Intelligence；Sungkyunkwan University

## 📌 核心摘要

**问题与瓶颈：** 典型语音大语言模型（SpeechLLM）由语音编码器将输入语音转为表示，经模态投影器送入语言解码器生成回答，流式变体按原生窗口随到达顺序增量处理。现有任务适配多集中于语言侧推理，而编码器侧常用在全部时间位置共享的低秩适配或固定提示，未随话语展开改变处理方式。这使同一冻结编码器对不同片段施加相同偏置，忽视了进入解码器之前的听觉表示质量对回答的直接影响。

**核心思路与方法架构：** 与最接近的编码器低秩适配和深度提示微调相比，SHEMA 不改动任何预训练权重，转而学习从时间与深度坐标到前缀激活的共享映射。沿一条连续语音追踪，模型将连续原生窗口按每组 g 个归并为时间组 t，Qwen2.5-Omni 原生窗口为 2 秒而 Freeze-Omni 为 160 ms 组块，时间嵌入与层嵌入相加得到坐标表示，经共享两层多层感知机前缀生成器产生 K = 4 个前缀向量。在目标编码器层内，前缀临时前置参与自注意力后即被剥离，仅更新后的语音 token 表示继续前传，最终经投影器送入冻结解码器。训练仅用回答交叉熵更新生成器，推理保持流式增量，从而让同一编码器对不同时段施加不同偏置。

**关键实验与核心代价：** 在 2 个骨干与 HITOM、SocialMaze、SLUE-SQA5 共 6 个设置上，采用 SQuAD 风格词级别 F1 与精确匹配 EM 为指标，任务为自由生成回答而非语音质量评价，故未涉及人工主观听测。在参数量匹配下 SHEMA 的 F1 与 EM 均高于编码器 LoRA r = 8，如 Qwen2.5-Omni HITOM 上 F1 从 0.889 变为 0.927，高于对照，Freeze-Omni HITOM 上 F1 从 0.718 变为 0.786，高于对照。SHEMA 的 F1 在 6 个设置中的 5 个高于参数量约两倍的编码器 LoRA r = 16，唯一例外是 Freeze-Omni SocialMaze 上 0.925 低于 0.930，而语言侧 LoRA 在 6 个设置均更高。时间与层消融及推理时打乱均导致下降，有效秩分析显示更分散的多维扰动，但保留全部方向并非在 SLUE-SQA5 上总是最优，代价是需按骨干与任务选择时间分组。

**适用边界与深读导览：** 结论成立前提是原生流式编码器与冻结骨干，对非流式编码器需显式切分语音，可能降低效率，且 2 个任务使用合成语音，仅 SLUE-SQA5 为真实朗读，前缀条件与语音内容无关，未实现完全上下文自适应听觉。未披露真实延迟或吞吐实测，不宜直接推断部署收益。欲深究坐标到前缀的映射公式、窗口分组的前置剥离过程与分组消融取舍，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只调推理侧为何不够：流式听取需要随时间变化

典型语音大模型把输入语音先送入语音编码器，再经模态投影送入语言解码器生成回答。近期全模态模型采用流式编码器，使语音随到达逐步处理。论文选择的 3 个任务都要求先听懂语音内容再做推理问答，回答质量既取决于解码器如何推理，也取决于到达解码器之前的语音表征是否被恰当组织。

已有任务适配多集中在语言模型侧，例如在解码器加 LoRA 以增强推理与生成。语音编码器侧常见做法是对编码器加 LoRA，或在中间层加入跨时间共享的可学习提示。这类改动对同一层使用同一组参数，不随话语展开而变化，难以让同一冻结编码器对不同片段施加不同表征偏置。

理解这种动机差异需要先看清人类听取与两类机器适配的对照。上面板展示说话人逐块产生话语，听者在不同时刻关注会议记录、日程与待办等不同线索。下面板左侧保持编码器冻结而只调解码器推理，右侧则在冻结编码器内部随时间与层深度转向表征。该对照直接引出核心问题：能否不改权重而只改变听取过程来提升回答。

[![原论文 Figure 1：Motivation for SHEMA. (a) Human listening dynamically varies as speech unfolds, rather than…](https://arxiv.org/html/2612.03229v1/speechllm_first_figure.png)](https://arxiv.org/html/2612.03229v1/speechllm_first_figure.png)

*论文图 1：动机示意：人类听取随话语展开变化，先前方法固定听取而 SHEMA 随时间与深度转向表征（原论文 Figure 1）。*

原图上半部分左侧为说话人，右侧 4 个听者分别对应 t 为 0 至 3，对话气泡从 The meeting 到 Shall we Reschedule 逐步推进，思考图标也从文档变为日历与问号。下半部分左侧标注固定听取，雪花图标的语音编码器指向火焰图标的大模型解码器并带回路。右侧 SHEMA 在 t 为 0 与 t 为 1 处使用不同颜色前缀参与注意力，最终仍送入冻结解码器。

形式化后输入为按时间排序的原生语音窗口序列，骨干参数记为编码器、投影与解码器三部分，可训练参数仅为前缀生成器。训练时骨干全部冻结，评测使用 HITOM、SocialMaze 与 SLUE-SQA5，每库统一为 2,000 个训练与 100 个验证与 200 个测试，采用 SQuAD 风格 token 级 F1 与精确匹配 EM，方向均为越高越好，3 随机种子平均。

### SHEMA 总览：在冻结编码器内按时间组生成前缀

与最近基线相比，SHEMA 的实质增量是不更新任何骨干权重，只训练一个轻量前缀生成器。该生成器不看语音内容与中间隐状态，只看时间组编号 t 与编码器层号 l，输出 K 为 4 的前缀向量。所有目标层共享同一生成器，参数量与编码器 LoRA r 为 8 相当，远小于 r 为 16 的 2 倍配置。前缀注入全部编码器层，而大模型侧 LoRA 则作为更高上限的对照。

总览图把流式切分、前缀生成、层内拼接移除与冻结解码五部分放在一张流水线中。顶部波形按颜色切分为 w0 至 wT，中间为按 t 排列的冻结编码器列，右侧为独立的前缀生成器，底部为拼接后自注意力与移除细节，最终汇入编码器层与冻结解码器。沿该路径可一次看清时间分组在哪里产生、前缀在哪里进入注意力、语音 token 长度在哪里恢复。

[![原论文 Figure 2：Overview of SHEMA. Streaming speech is processed as temporally ordered groups by a frozen speech…](https://arxiv.org/html/2612.03229v1/speechllm_main_figures2.png)](https://arxiv.org/html/2612.03229v1/speechllm_main_figures2.png)

*论文图 2：SHEMA 总览：流式语音按时间组进入冻结编码器，前缀生成器按时刻与层号产生前缀并在注意力内临时拼接后移除（原论文 Figure 2）。*

像素层面顶部为 3 段彩色波形加省略号与灰色尾段，下方 w0 至 wT 方框逐一对应 t 为 0 至 T。中间大框标题为冻结流式语音编码器，每列包含编码器层与标有 P 的前缀加灰色语音方块。右侧红框为前缀生成器，时间嵌入与层嵌入相加后经 Linear 到 GELU 到 Linear，分别产生 P0 与 P1 与 P2 与 PT。左下放大显示前缀长度 m 与语音长度 N 拼接为 m 加 N，右下显示 H0 至 HT 进入编码器层再进入冻结解码器与文本提示。

以 1 秒语音为例理解张量流有助于把握帧率变化。Qwen2.5-Omni 原生窗口为 2 秒，1 秒不足一个完整窗口。Freeze-Omni 原生块为 160 ms，1 秒约含 6 个原生窗口，若按每组 4 至 16 个窗口分组，则 1 秒可能落入同一时间组。每组隐状态记为 Nt 行 da 列，前缀为 K 行 da 列，K 为 4。原文未披露采样率、帧长步长与 FFT 细节，因此无法换算每秒帧数，只能依据原生窗口与分组数讨论时间分辨率。

推理执行时每个时间组在目标层独立完成拼接、冻结层计算与前缀移除，语音 token 数保持 Nt 不变，不会随层数累积增长。前缀的影响通过被修改的语音 token 表征向上传递，最终经投影进入冻结解码器。分组越小前缀随话语变化越频繁，分组越大轨迹越平滑，论文对 Qwen 扫描 1 秒至 8 秒对应分组，对 Freeze 扫描 4 倍至 16 倍，按验证集 F1 为每设置选最优。

### 时间嵌入与层嵌入相加后如何映射为前缀

前缀生成只依赖两个可学习嵌入。每个时间组有一个时间嵌入，每个目标层有一个层嵌入，维度均为 64。两者相加得到时间深度联合嵌入，同一组内所有原生窗口共享同一时间条件，同一层共享同一层条件。生成器在所有时间组与层之间共享，因此不是为每个时间层对独立学习前缀，而是学习从坐标到前缀激活的映射。

\[e_{t,l}=e_{t}^{\mathrm{time}}+e_{l}^{\mathrm{layer}}.\]

该式目标是构造联合条件，符号中 t 为时间组编号，l 为层编号，上标区分时间与层来源。直觉是加法让时间进程与表征层级共同决定偏置方向，类似坐标编码。极端情形下若只保留时间部分，则同层不同时刻仍可变但跨层共享不足。若只保留层部分，则所有时刻使用同一前缀，失去随话语展开的变化。输出的联合嵌入直接驱动下游两层映射，梯度也经该加法分别回传两类嵌入。

生成器把联合嵌入映射为 K 个前缀向量，语音隐状态保持 Nt 行 da 列，前缀为 K 行 da 列。两层映射中间带非线性，隐维度按参数对齐设为 Qwen 侧 467 与 Freeze 侧 376。同一生成器为不同坐标产生不同前缀，因而能以少量参数实现随时间与深度变化的干预轨迹。

\[P_{t,l}=G_{\phi}(e_{t,l})\in\mathbb{R}^{K\times d_{a}}.\]

该式目标是说明共享映射的输出形状与条件来源，G 为前缀生成器，phi 为其可训练参数。直觉是把离散坐标连续化为注意力可用的键值偏置，不直接改权重而改变 token 间交互。极端情形下 K 过大会增加注意力计算并可能淹没原始语音，K 为 0 则退化为冻结骨干。输出的前缀只在当层当组内参与自注意力，随后即被移除，其作用保留在更新后的语音 token 中。

窗口分组与层内干预共同决定生效范围。原生窗口编号 i 经下取整除以 g 得到组号，g 为每组原生窗口数。给定组与层后，先拼接前缀与语音表征，再送入冻结层，最后丢弃前 K 行，只保留语音部分进入下一层。该先拼后删操作保证序列长度不变，避免多层插入导致长度膨胀。

\[\begin{aligned} \displaystyle\widetilde{H}_{t,l} \displaystyle=[P_{t,l};H_{t,l}], \\ \displaystyle\widetilde{H}_{t,l+1} \displaystyle=E_{l}(\widetilde{H}_{t,l}), \\ \displaystyle H_{t,l+1} \displaystyle=\widetilde{H}_{t,l+1}[K:]. \end{aligned}\]

该式目标是写清层内一次干预的 3 个步骤，波浪线表示含前缀的扩展序列，El 为冻结的第 l 层。直觉是前缀作为临时上下文参与注意力权重计算，可以重塑语音 token 之间的信息汇聚。极端情形下若不移除前缀，后续层输入会逐层变长并偏离预训练分布。若跨组共享同一前缀，则失去时间差异化。输出的语音部分已携带前缀影响，逐层累积后形成编码器输出端的整体扰动。

### 只用回答损失训练听取：冻结边界与优化细节

训练目标是标准自回归回答损失，对回答的 M 个 token 求负对数似然之和，条件为全部语音与已生成前缀。骨干参数 theta 保持固定，只有生成器参数 phi 参与更新。监督信号完全来自下游回答，没有语音重构或对齐辅助损失，因此听取调整必须通过冻结编码器、投影与解码器的前向传播间接获得梯度。

\[\mathcal{L}_{\mathrm{resp}}=-\sum_{i=1}^{M}\log p_{\theta,\phi}\left(y_{i}\mid y_{\lt i},x\right).\]

该式目标是最大化给定语音下正确答案的生成概率，yi 为第 i 个回答 token，y 小于 i 为历史，x 为连续音频。直觉是回答错误会通过解码器回传误差，迫使前缀改变上游语音表征以利于生成。极端情形下若回答完全正确则损失接近零，梯度很小。若回答完全偏离则损失很大，对早期时间组与深层前缀产生较强调整。输出的梯度只更新生成器与两类嵌入，冻结模块只负责传递激活与梯度而不改变自身权重。

参数更新采用梯度下降形式，eta 为学习率。优化器为 AdamW，学习率为 1×10−4，权重衰减为 0.01，梯度裁剪为 1.0，累积 8 个样本更新一次，共训练 2 个轮次，按验证集 F1 选最优检查点。Qwen 侧可训练参数为 2,429,843，对应编码器 LoRA r 为 8 的 2,621,440。Freeze 侧为 1,571,960，对应 LoRA r 为 8 的 1,572,864，r 为 16 则约为 2 倍，大模型侧 LoRA 也配成相近量级。

冻结边界十分清晰：语音编码器、模态投影与语言解码器全程冻结，只有时间嵌入、层嵌入与两层映射可训练。作为对照的内容感知变体不用时间层嵌入，而是用上一窗口末隐状态经截断梯度生成前缀，并在所有层广播相同前缀，需按窗口顺序处理并在窗口间截断回传。该变体引入顺序依赖与额外计算，总体表现一般不及 SHEMA，尤其在 Freeze 骨干上差距明显，因而论文坚持选择与内容无关的时间深度条件。

### 同等参数下主结果能否稳定超过编码器 LoRA

#### 评测协议与公平性前提

3 个数据集覆盖推理与语音问答，HITOM 与 SocialMaze 用 Kokoro 合成语音，SLUE-SQA5 用真实维基朗读，划分统一为 2,000 个训练与 100 个验证与 200 个测试且两种骨干共用。指标为小写去标点去冠词后的 token 级 F1 与 EM，方向越高越好，未做人工听测 MOS 与神经代理 MOS，无法反映自然度与听感。参数预算按编码器 LoRA r 为 8 对齐，另设 r 为 16 检验容量，大模型侧 LoRA 作为解冻上限。Qwen 为块式 2 秒窗口，Freeze 为 160 ms 有状态流式，两者均为原生流式而非离线整句。

主结果表同时给出两种骨干在三任务上的 F1 与 EM，包含未适配、解码器侧 LoRA、编码器 LoRA 两种秩与 SHEMA 多种分组。SHEMA 在 Qwen 侧按秒数分组，在 Freeze 侧按倍数分组，表中每格为斜杠分隔的 F1 与 EM，3 种子平均。阅读时应先看同参数的编码器 LoRA r 为 8，再看高容量 r 为 16，最后看解码器侧上限。

| Qwen2.5-Omni Method | Qwen2.5-Omni Scale | Qwen2.5-Omni SocialMaze | Qwen2.5-Omni HITOM | Qwen2.5-Omni SLUE | Freeze-Omni Method | Freeze-Omni Scale | Freeze-Omni SocialMaze | Freeze-Omni HITOM | Freeze-Omni SLUE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Raw | – | .723/.445 | .662/.560 | .537/.415 | Frozen | – | .001/.000 | .105/.080 | .076/.010 |
| LLM LoRA | r=8 | .965/.930 | .940/.920 | .648/.550 | LLM LoRA | r=5 | .950/.900 | .892/.875 | .622/.535 |
| LoRA | r=8 | .910/.820 | .889/.830 | .607/.510 | LoRA | r=8 | .907/.813 | .718/.608 | .477/.390 |
| LoRA | r=16 | .931/.850 | .862/.817 | .626/.530 | LoRA | r=16 | .930/.870 | .760/.677 | .503/.410 |
| SHEMA | 2s | .933/.867 | .903/.880 | .627/.537 | SHEMA | 4× | .915/.830 | .728/.635 | .447/.375 |
| SHEMA | 4s | .937/.873 | .920/.903 | .620/.528 | SHEMA | 8× | .925/.850 | .784/.708 | .509/.418 |
| SHEMA | 6s | .923/.847 | .927/.908 | .628/.528 | SHEMA | 12× | .918/.835 | .786/.710 | .444/.360 |
| SHEMA | 8s | .934/.868 | .915/.892 | .631/.537 | SHEMA | 16× | .902/.803 | .776/.702 | .479/.385 |

在可比参数下 SHEMA 在全部 6 个骨干任务组合上同时超过编码器 LoRA r 为 8 的 F1 与 EM，HITOM 上提升相对明显。Qwen 侧最优分组在 SocialMaze 为 4 秒的 0.937 与 0.873，HITOM 为 6 秒的 0.927 与 0.908，SLUE 为 8 秒的 0.631 与 0.537。Freeze 侧最优多为 8 倍或 12 倍。与更高容量的编码器 LoRA r 为 16 相比，SHEMA 在 5 个组合上 F1 更高，仅 Freeze SocialMaze 的 0.925 不及 0.930。大模型侧 LoRA 仍最高，但 SHEMA 在冻结大模型前提下多处接近，说明改进听取确能带来参数高效收益。最优分组随骨干与任务变化，表明合适时间分辨率取决于听取上下文。

#### 表征几何是否更多维

编码器输出与投影输出处的扰动有效秩可衡量变化分布在多少有效方向上，而非集中于少数主方向。该统计取 200 个测试样本的中位数，SHEMA 在编码器输出 6 个设置全部最高，在投影输入 5 个设置最高。唯一例外是 Qwen SocialMaze 投影处 LoRA r 为 16 的 163.42 高于 SHEMA 的 147.53，因此不可断言全表最高。更高有效秩本身不保证任务更好，SLUE 上中间秩偶尔超过完整扰动即是提醒，需结合秩截断看功能性。

### 时间与深度条件缺一不可吗：消融与秩截断

#### 前缀条件消融

为验证联合条件的必要性，论文比较仅时间、仅层与内容感知 3 种变体。SHEMA 与仅时间变体均取每设置平均 F1 最高的分组，其余变体按各自实现训练。数值均为 3 种子平均 token 级 F1。该对比直接回答时间与深度是否需要联合建模，以及是否必须引入语音内容。

| Model | Dataset | SHEMA | (a) | (b) | (c) |
| --- | --- | --- | --- | --- | --- |
| Qwen | SocialMaze | .937 | .907 | .920 | .928 |
| Qwen | HITOM | .927 | .860 | .899 | .882 |
| Qwen | SLUE | .631 | .609 | .596 | .605 |
| Freeze | SocialMaze | .925 | .848 | .909 | .830 |
| Freeze | HITOM | .786 | .687 | .704 | .708 |
| Freeze | SLUE | .509 | .433 | .489 | .504 |

SHEMA 在 6 个设置上均为最好，Qwen 三任务为 0.937 与 0.927 与 0.631，Freeze 三任务为 0.925 与 0.786 与 0.509。仅时间在 Freeze 上退化显著，SocialMaze 从 0.925 降至 0.848，SLUE 从 0.509 降至 0.433。仅层在两种骨干上普遍不及联合，内容感知在若干设置接近但总体偏低，尤其 Freeze SocialMaze 仅 0.830。内容感知还需顺序处理与额外计算，因此时间深度条件是更有效且高效的选择。

#### 推理时打乱前缀分配

即使扰动随时间变化，也需证明学到的时间深度对应关系对预测真正重要。论文在推理时做 4 种干预：随机打乱时间前缀、逆序时间前缀、首前缀复制到全窗、跨层打乱前缀。原始分数以百分比报告，4 种干预报告相对原始的百分点变化，200 个测试样本平均。该设计区分仅仅引入额外 token 与真正学到进程的差异。

| Setting | Original | (a) | (b) | (c) | (d) |
| --- | --- | --- | --- | --- | --- |
| Q / SocialMaze | 94.25 | -7.25 | -10.50 | -13.25 | -20.00 |
| Q / HITOM | 92.25 | -9.75 | -16.35 | -15.20 | -14.90 |
| Q/ SLUE | 64.06 | -1.04 | -3.47 | -4.31 | -8.33 |
| F / SocialMaze | 94.25 | -1.50 | -2.00 | -0.25 | -24.25 |
| F/ HITOM | 82.05 | -7.47 | -11.65 | -15.00 | -30.97 |
| F / SLUE | 53.18 | -1.80 | -7.79 | -2.59 | -33.09 |

4 种干预在 6 个设置上全部降低 F1，跨层打乱降幅最大，每设置达负 8.33 至负 33.09 个百分点，说明前缀与层深度的匹配最为关键。时间干预中逆序一般比随机打乱下降更大，例如 Qwen HITOM 逆序负 16.35 而随机负 9.75，表明学到的时间进程不只是要求各窗不同，还要求顺序正确。首前缀复制同样下降，排除用单一前缀即可的解释。

有效秩的直觉需要公式支撑。该比率用奇异值和的平方除以平方和，奇异值来自适配与冻结表征之差。若扰动集中于一个方向则比值接近 1，若均匀分布于多个方向则比值较大。它衡量的是扰动矩阵的维度分布，而非全量隐状态的维度。

\[r_{\mathrm{eff}}(\Delta H)=\frac{\left(\sum_{i}\sigma_{i}\right)^{2}}{\sum_{i}\sigma_{i}^{2}},\]

该式目标是量化扰动分散程度，sigma 为扰动矩阵的奇异值。直觉是多维扰动意味着 SHEMA 把语音送往冻结大模型的表示推向多个有效方向，而非沿固定方向缩放。极端情形下单方向扰动有效秩为 1，截断到秩 1 几乎无损。各向均匀时有效秩接近矩阵秩，截断到低秩会严重损伤。下游通过保留前 r 个奇异方向并保持范数不变做秩截断，观察 F1 恢复程度即可判断多维性是否功能相关。

秩截断曲线把上述思想可视化，横轴为保留秩 1 与 4 与 16 与 64 与 256 与完整，纵轴为 F1，橙色为 SHEMA，蓝色为 LoRA。六子图按骨干与数据集排列，可直接比较低秩敏感度与恢复斜率。该图是判断多维扰动是否被冻结解码器使用的关键证据。

[![原论文 Figure 5：Rank-truncation recovery across six backbone–dataset settings.](https://arxiv.org/html/2612.03229v1/rank_truncation_recovery2__.svg)](https://arxiv.org/html/2612.03229v1/rank_truncation_recovery2__.svg)

*论文图 5：保留不同扰动秩时 F1 恢复曲线：横轴为保留秩，纵轴为 F1，比较 SHEMA 与编码器 LoRA（原论文 Figure 5）。*

像素显示 Qwen SocialMaze 上橙色从约 0.60 经 0.72 爬升至 0.94，而蓝色始终在 0.83 至 0.90 平缓变化。Qwen HITOM 与 Freeze HITOM 呈现类似形态，SHEMA 秩为 1 时下降达 0.14 至 0.26，LoRA 仅下降约 0.06 至 0.17。SLUE 上两者差距缩小，Qwen SLUE 在秩 64 与 256 处橙色反超完整约 0.013，Freeze SLUE 同样出现中间秩略超完整，说明保留全部方向并非总是最优。总体上推理任务更依赖多方向信息。

| Stage | Method | SocialMaze | HITOM | SLUE |
| --- | --- | --- | --- | --- |
| Qwen2.5-Omni |  |  |  |  |
| HE | SHEMA | 56.16 | 143.03 | 116.68 |
| HE | LoRA8 | 53.83 | 91.66 | 60.54 |
| HE | LoRA16 | 49.63 | 83.31 | 53.28 |
| HP | SHEMA | 147.53 | 207.97 | 152.84 |
| HP | LoRA8 | 109.77 | 133.38 | 99.18 |
| HP | LoRA16 | 163.42 | 179.88 | 137.78 |
| Freeze-Omni |  |  |  |  |
| HE | SHEMA | 160.64 | 171.86 | 195.28 |
| HE | LoRA8 | 112.75 | 82.34 | 103.22 |
| HE | LoRA16 | 124.97 | 80.93 | 103.24 |
| HP | SHEMA | 89.16 | 101.85 | 97.11 |
| HP | LoRA8 | 65.14 | 87.11 | 65.07 |
| HP | LoRA16 | 64.05 | 86.06 | 56.46 |

完整数值显示 SHEMA 在编码器输出 6 个设置有效秩最高，例如 Qwen HITOM 为 143.03 对 91.66 与 83.31，Freeze SLUE 为 195.28 对 103.22 与 103.24。在投影输入 5 个设置最高，例外已在上节指出。结合截断曲线可得结论：SHEMA 的预测常依赖分布在多个方向上的信息，但更高的有效秩本身并不直接等同于更好的任务分数，SLUE 上出现的非单调恢复即是边界情形。

### 结论成立的前提代价与复现核对

评价覆盖两种流式骨干与 3 个任务，其中两个依赖合成语音，真实口音噪声与对话重叠等条件未被充分检验。SLUE-SQA5 采用真实朗读部分缓解该局限，但仍是单人朗读维基而非自然对话。SHEMA 只以时间与层坐标为条件，不看语音内容与前文语义，因此不是完全上下文自适应的听取。对非流式编码器需额外切分语音，可能损失效率。内容感知变体虽引入前窗隐状态，但在多数设置提升有限且带来顺序依赖。

未验证的部署条件较多。原文未报告延迟、TTFA、RTF 与显存占用，无法判断前缀生成与多层注入在流式实时系统中的开销。评测只有文本重叠度 F1 与 EM，没有人工 MOS 与 ABX，也没有 ViSQOL 与 STOI 等声学客观指标或 WER 等转写指标，无法推断听感与可懂度。方差与置信区间仅在内容感知因果干预中给出，秩截断在 SLUE 上出现中间秩反超完整，解码器中间层 LoRA 偶尔有效秩更高，说明多维性结论需限定为输出端而非全程。

复现核对上数据集划分与种子明确，HITOM 与 SocialMaze 按种子 0 重划，SLUE 保留官方边界后按种子 0 取样，两种骨干共用相同 2,000 与 100 与 200 划分，主结果为种子 0 与 1 与 2 平均，分析多用 200 个测试样本。超参数与参数量披露完整，便于按 r 为 8 对齐预算。代码、权重、数据下载与演示页均无可验证资源，不可声称已开源可直接运行。采样率、FFT、通道维度与硬件型号原文未披露，1 秒张量流只能以原生窗口与分组讨论。

工程选型上若必须保持大模型冻结且编码器为原生流式，SHEMA 是参数高效的选择，尤其 HITOM 这类推理任务收益明显，但需为每个骨干任务扫描分组，Qwen 侧在 2 秒至 8 秒之间，Freeze 侧在 4 倍至 16 倍之间。若允许解冻大模型且追求上限，大模型侧 LoRA 仍更高。若追求最简实现且时间差异化不重要，编码器 LoRA 更直接，但其扰动时间方差仅为 SHEMA 的 0.00 至 0.02 倍，相邻窗口余弦相似度多在 0.92 以上，方向几乎不变。内容感知仅在需追踪有序社交交互的 SocialMaze 上显示时间敏感，是否值得额外顺序代价需按任务权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Qwen2.5-Omni 采用 2 秒分块编码，Freeze-Omni 采用 160 ms 有状态流式块，SHEMA 按 g 个原生窗口分组，K 为 4，原文未披露采样率与帧长步长与码率与 RTF
- **训练与评测数据**：HITOM 规则生成 9,000 个故事后取样，SocialMaze 取简单配置，SLUE-SQA5 取自真实 Spoken Wikipedia，前两者用 Kokoro 合成语音，每数据集统一为 2,000 个训练与 100 个验证与 200 个测试，两种骨干使用相同划分
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅说明 AdamW 训练 2 个轮次与梯度累积 8 个样本
- **核心超参数与配置**：AdamW 学习率 1×10−4，权重衰减 0.01，梯度裁剪 1.0，前缀数 K 为 4，嵌入维度 64，生成器隐维度 Qwen 为 467 而 Freeze 为 376，注入全部编码器层，Qwen 分组取 1 至 4，Freeze 分组取 4 与 8 与 12 与 16，按验证集 F1 选最优
- **推理速度与部署开销**：原文未披露 RTF 与延迟与 TTFA 与显存，可训练参数 Qwen 侧约 2,429,843，Freeze 侧约 1,571,960，与编码器 LoRA r 为 8 量级相当
- **开源产物与协议状态**：原文未披露代码与权重与数据下载与演示页状态，本次未收到可验证的作者资源，不可声称已公开可运行
- **附录与补充材料要点**：附录 A 说明三数据集构造与种子 0 划分，附录 B 给出参数量对照，附录 C 给出内容感知变体与因果干预，附录 D 给出时间方差与相邻窗口余弦相似度，附录 E 给出完整秩截断数值

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.03229v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：参数量匹配下6个设置F1与EM均超过编码器LoRA r=8，且5个设置超过约两倍参数的r=16，对照公平扎实。

- 核心优势：时间深度联合条件在6个设置均为最高，推理时时间打乱与层打乱均导致下降且层打乱最大，功能验证完整。

- 核心优势：冻结编码器投影器解码器仅训练共享坐标到前缀映射，层内前置剥离保持序列长度不变并维持流式增量。

- 主要短板：宣称流式增量处理却未披露RTF算法前瞻帧延迟与硬件规格实测，不宜直接推断部署收益。

- 主要短板：主表每设置仅200个测试样本且无配对自举区间，最优时间分组随骨干任务变化并依赖验证集选择。

- 主要短板：其中2个任务使用TTS合成语音且正文称优于深度提示微调但主表未列其F1因而无法核对。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
