---
title: "PEACE: Joint Embeddings of DSP Effects Code and Audio"
date: 2026-12-14
draft: false
description: "针对湿音频难以找回产生它的效果器代码问题，PEACE 以 SLAP 双分支目标联合训练 AFx-Rep 音频编码器与 T5 或 BoxGraph 代码编码器，在混合链、单效果、跨域混响与全参数掩蔽拓扑检索上验证权衡与代价。"
tags: ["图神经网络", "多模态学习", "Transformer", "音频检索"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "效果器代码与湿音频的联合嵌入：拓扑与参数如何被一起检索"
paper_digest_original_title: "PEACE: Joint Embeddings of DSP Effects Code and Audio"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-141"
paper_digest_workbench_source_sha256: "664d4edb418db89bc421c90f588ad21eed3f7faeb8e51b6c1f854715b9b76bf1"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_141.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1lnL-vP8gJB1sTZPb-OG42f-AZZiZHRDw&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频检索"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对湿音频难以找回产生它的效果器代码问题，PEACE 以 SLAP 双分支目标联合训练 AFx-Rep 音频编码器与 T5 或 BoxGraph 代码编码器，在混合链、单效果、跨域混响与全参数掩蔽拓扑检索上验证权衡与代价。"
paper_digest_reader_sections: [{"heading":"湿音频为何难以找回产生它的效果器代码","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支在线预测与目标投影如何完成跨模态对齐","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"源码分词与盒图消息传递如何分别编码参数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"合成链的渲染筛选、冻结边界与优化配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"混合链、单效果、跨域混响与拓扑检索的权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"仿真差距、未验证范围与复现选型","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Princeton University"],"name":"David Braun"},{"affiliations":["Princeton University"],"name":"Adam Finkelstein"}]
paper_digest_abstract_sha256: "3815f5315d141158af52a15e5afa161d194d2f587f6dd900ea6ee56beede0048"
paper_digest_sidecars: {"citation.bib":{"sha256":"8a5a460438c9088a26ecb9835de4999c077e99b2106ded36a6ff17c124f63738","url":"/audio-research-portal/client/papers/2026-12-14/conference-21489336a9067b2ec2ac7e6b/citation.bib"},"citation.json":{"sha256":"f57f1e504c16bec7bcc6b4793378f2de489f7ad333f071e6b36563efa03686bf","url":"/audio-research-portal/client/papers/2026-12-14/conference-21489336a9067b2ec2ac7e6b/citation.json"},"citation.ris":{"sha256":"a6118b83a4b8bc74e1e47fb6beea85e82d98369554daa50a34b3cc37968e5050","url":"/audio-research-portal/client/papers/2026-12-14/conference-21489336a9067b2ec2ac7e6b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8b915b51a3318bce3d10e549c5c80bffacedadef5d7d05f503616ac94cd5bdd7","url":"/audio-research-portal/client/papers/2026-12-14/conference-21489336a9067b2ec2ac7e6b/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-141"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_141.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1lnL-vP8gJB1sTZPb-OG42f-AZZiZHRDw&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "aeab4634d3cbe03cd5bc08603322ded10e0898ae05c131cfc97f2e7b41140cbc"
paper_digest_api_reader_plan_sha256: "1288dcd38294251089857dad8632b4c7dfbe9f3bea94da392edd6eb740d47f06"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "235dd9336fe98b1a3e4a60dd00944897a9eba0c428646ef06e540d05d53e9d5b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b1eb20db4286bbeff13983ba21ce4e83610bdb4671c0f0e3f838ea896db3ae2e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "758185ea85c5044e2fa0e54460efbe94655ae2cab281a6718115f2dcd123673f"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9f3769a2d893cb9d04d6e842a426773afee9803be9b8085066b7781d9190144d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.gnn","label":"图神经网络"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 效果器代码与湿音频的联合嵌入：拓扑与参数如何被一起检索

> 英文题目：*PEACE: Joint Embeddings of DSP Effects Code and Audio*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-141`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_141.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1lnL-vP8gJB1sTZPb-OG42f-AZZiZHRDw&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- David Braun：Princeton University
- Adam Finkelstein：Princeton University

## 📌 核心摘要

**问题与瓶颈：** 输入为 Faust 效果代码与立体声湿音频，期望输出为同一向量空间中可直接比较程序与声音的嵌入，以支持音频到代码与代码到音频双向检索。Faust 是一种面向音频信号处理的功能性领域专用语言，其程序兼有结构拓扑与参数取值。现有文本引导方法依赖“寒冷洞穴中的闪亮混响”这类自然语言，会丢失区分配置的细节；直接回归参数是不适定的，因为重排时不变效果等不同设置可产生不可区分的输出；分类与图生成只输出固定标签或图，而非可比较程序相似度的嵌入；已有音频效果编码器只表征湿信号，不提供程序相似度量。

**核心思路与方法架构：** 与最接近的单模态效果编码器相比，实质增量是保留音频编码器架构并引入孪生语言音频预训练 (Siamese Language-Audio Pretraining, SLAP) 的非对比目标，同时对齐代码与音频，并提供源码 Transformer 与编译器中间表示图网络两种互补编码。沿一条样本看，10 秒 48 kHz 立体声湿音频 (2 通道 × 480000 采样点) 经音频效果表征编码器 (AFx-Rep) 得到 1024 维音频隐变量，Faust 源码经微调文本到文本转换 Transformer (T5) 或盒图神经网络 (BoxGraph) 得到 512 维代码隐变量，双方再经投影头得到 768 维归一化表示。训练以在线分支预测与动量目标分支投影之间的余弦距离为目标，包含两项模态间损失与两项模态内损失，本文不做跨模态融合；推理检索则用预测输出之间的余弦相似度，而非投影输出。BoxGraph 在训练以 10% 概率掩码参数值，推理可掩码全部参数以仅编码效果选择与顺序。

**关键实验与核心代价：** 在 1,831 个候选的房间脉冲响应 (Room Impulse Response, RIR) 失配检索中，端到端 PEACE scratch BoxGraph 的预测输出 R@10 为 54.1%，高于预训练 AFx-Rep 的 28.3%，也高于 Fx-Encoder++ 的 11.6% 与 LAION-CLAP 的 10.7%。在同一 RIR 评测上，冻结 AFx-Rep 结合 BoxGraph 的 R@10 从编码隐变量的 28.7% 变为预测输出的 38.8%，表明跨模态对齐改善了冻结音频表示。在 420 个有序效果对、参数全掩码的拓扑检索中，AFx-Rep scratch 结合 BoxGraph 的精确 R@1 为 17.7%，高于结合 T5 的 12.7%，而最强监督分类器 scratch 的精确 R@1 为 21.7%，检索仍落后于监督上限。本工作无人工主观听测，仅用召回率与排序等客观检索指标。代价方面，T5 结合从零训练音频编码器约需 11.5 小时，BoxGraph 结合对应设置约需 8.5 小时，均在 4 张 Nvidia L40 上测得；链长超过训练分布后检索下降，T5 下降较缓而 BoxGraph 下降更明显。

**适用边界与深读导览：** 结论成立前提是 1-3 级串联效果链、离线整段检索与 Faust 效果库内分布，随机预设、随机配对与非全干源音频带来的仿真差距尚未消除，失配验证仅覆盖混响而未覆盖通用商业插件。论文提供代码库、模型权重与交互式嵌入探索工具，可对照拓扑检索与参数可见检索的现象差异，不宜据此推断听感偏好。下文值得核查的是参数可见与全掩码如何分离拓扑理解与参数理解，以及预测输出为何一致优于编码隐变量。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/DBraun/PEACE> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 湿音频为何难以找回产生它的效果器代码

#### 跨模态缺口与输入表示

现代音乐制作广泛使用软件效果器，但受影响音频与生成它的代码之间一直缺少可直接比较的联合嵌入。图像与文本有 CLIP，音频与文本有 CLAP，效果器领域尚无把湿信号映射回程序的相似度量。PEACE 希望让检索、分类与生成都能直接比较程序本身，而不只是比较声音，没有这种度量，效果差异只能停留在听感描述，难以进入可检索的程序空间。

输入是一对 Faust 代码 \(c\) 与立体声湿音频 \(x_{wet}\)，两者被映射到同一 \(d\) 维共享空间。推理时无论音频查代码库还是代码查音频库，都用余弦相似度排序。Faust 是面向音频信号处理的形式语言，其块图代数天然给出图结构，并可编译到 C、C++、LLVM、JAX 与 Wasm 等多种后端，部署覆盖广，因而能同时表达程序结构与参数取值。

#### 备选路线的局限与双编码器分工

已有路线各有难以回避的瓶颈。文本引导依赖自然语言，即使写出寒冷洞穴中的闪烁混响，也会丢失区分具体配置的细节，且人工标注成本高昂。直接回归参数是不适定的，因为多种不同设置可以产生不可区分的输出，例如交换时不变效果的顺序。分类与自回归图生成只输出固定标签或图结构，纯音频编码器只恢复湿信号中的效果表示，都无法给出程序之间的相似度量。

PEACE 把 AFx-Rep 音频编码器与两种 Faust 代码编码器配对。一种是在 Faust 源码上微调的 T5 变换器，另一种是在编译器中间表示上做消息传递的 BoxGraph 图网络。训练时保留参数取值可同时学习拓扑与参数，推理时掩蔽全部界面参数则只保留效果选择与先后顺序。两种编码器在长度 1 至 3 的混合链检索中大体持平，在单一效果库中各有胜负，全掩蔽时仍能远超随机水平恢复有序链拓扑，并改善冻结的纯音频表示，为按代码检索、生成与条件控制打下基础。

两种代码编码器的分工不同。T5 直接读取 Faust 源码字符序列，均值汇聚词元表示，对浮点数保留 2 位小数并保留参数注释，依靠通用文本预训练迁移到形式语言。BoxGraph 则读取编译器块图，节点区分参数、库函数与组合操作，边携带参数位置编码，经四层共享权重消息传递后汇聚序列组合节点与库函数节点的均值，天然保留拓扑与界面参数的对应关系。训练时以 10% 概率掩蔽参数数值学习缺失下的表示，推理时可掩蔽全部参数只比拓扑，或保留参数同时比拓扑与取值，两种方向均比较音频预测与代码预测的余弦相似度。

训练目标沿用无负样本的孪生预训练目标，每路编码投影器先给出特定模态隐变量 \(y_{M}\) 再投影为 \(z_{M}\)，在线分支经预测器得到 \(q_{M}\)，指数滑动平均目标分支只给出止梯度投影。损失把在线预测与目标投影之间的余弦距离相加，兼顾模态间两项与模态内两项，权重取 \(\lambda = 0.5\)，滑动系数取 \(\tau = 0.98\)。这种设计不需要批量内负样本，可做梯度累积，并保持更小的模态间隙，检索时直接比较 \(q\) 的余弦相似度。

### 双分支在线预测与目标投影如何完成跨模态对齐

每个模态 \(M\) 都有在线分支与目标分支。在线编码投影器 \(E_M\) 先给出模态隐变量 \(y_M\) 再投影为 \(z_M\)，预测器 \(P_M\) 进一步给出 \(q_M\)。目标分支 \(\bar{E}_M\) 只给出停止梯度的 \(\bar{z}_M\)，没有预测器。所有 \(z\) 与 \(q\) 都做 L2 归一化，检索打分统一用预测输出 \(q\) 而不用投影输出 \(z\)。

为了分清训练时间梯度去向与推理时间检索去向，先看双分支结构中实线前向、虚线损失与虚线平均的配合，再追踪张量从频谱与源码到共享空间的完整路径。

[![原论文 Figure 1：SLAP architecture. Each modality’s online branch pairs encoder-projector EM (producing yM then…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/70fb23224a4a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/70fb23224a4a/figure-1.png)

*论文图 1：音频与代码双分支对齐示意：在线编码投影与预测分支对照指数滑动平均目标分支（原论文 Figure 1）。*

上路输入是彩色频谱，依次经过 \(E_A\) 得到 \(z_A\)，再经 \(P_A\) 得到 \(q_A\)。中路同一音频进入 \(\bar{E}_A\) 得到带停止梯度标记的 \(\bar{z}_A\)。下路 Faust 代码示例含混响与失真两段，分别进入 \(E_C\) 与 \(\bar{E}_C\) 得到 \(z_C\)、\(q_C\) 与 \(\bar{z}_C\)。四项虚线损失为模态内 \(L_A\)、\(L_C\) 与跨模态 \(L_{A→C}\)、\(L_{C→A}\)，梯度只经预测器流入在线分支。

目标参数 \(\bar{θ}_M\) 以 \(τ = 0.98\) 跟随在线参数 \(θ_M\) 做指数滑动平均。损失是四项余弦距离的加权和，模态间与模态内权重由 \(λ = 0.5\) 平衡。该目标不需要批量负样本，允许梯度累积，且模态间距更小。推理时不再走目标分支，直接比较已建库的 \(q_A\) 与 \(q_C\)，这与训练时用在线预测逼近目标投影的方向正好互补。

### 源码分词与盒图消息传递如何分别编码参数

T5 分支取最小的 T5.1.1 编码器，约 35M 参数，使用默认分词器读 Faust 源码。原文比较后选择对词元做平均池化而不用分类词元，把浮点数舍入到 2 位小数，并保留参数注释。训练评估微调与从零训练两种，冻结 T5 效果很差。分词器切分数值本就困难，舍入与注释保留是缓解该问题的工程选择。

为了理解 BoxGraph 为何不是传统音频处理图，先看一个只有混响的立体声例子中参数如何与总线并行再与库函数串行，边上序号决定了组合语义。

[![原论文 Figure 2：BoxGraph of a stereo effect where reverb is defined in the library.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/70fb23224a4a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/70fb23224a4a/figure-2.png)

*论文图 2：立体声混响的盒图表示：参数、总线与组合节点按位置序号构成函数变换（原论文 Figure 2）。*

顶部标题为 process ＝ reverb（0.1，0.8）。左上与中上两个橙色参数节点分别为 0.1（0→1）与 0.8（0→1），右上绿色总线节点为 bus（2→2），右侧蓝色库函数为 reverb（4→2）。3 条边以 0、1、2 指向黄色并行节点 par（2→4），该节点再以 0 与库函数以 1 共同指向黄色串行节点 seq（2→2）。左下图例说明四色分别对应参数、立体声总线、组合操作与库函数。

BoxGraph 节点是 Faust 编译器盒接口中的盒。常量 0.1 是 0→1，单线是 1→1，立体声总线是 2→2，带两个参数的立体声混响是 4→2。并行把两个参数与立体声总线拼成 2→4，再与混响串行得到 2→2。原文只用并行与串行，留下切分、合并与递归给未来工作，并说明递归不会带来循环，因为操作的是类函数盒，后续编译以单样本延迟消解递归。

节点初特征维度 \(d_{graph} = 1024\)，由类型嵌入、库函数词表嵌入与参数值嵌入三者按需拼接投影构成。连续参数先归一化到 \([0,1]\) 再重映射到 \([-1,1]\) 后线性投影，离散参数每个槽位建独立嵌入表并多留一行给掩蔽符号。训练时每个参数值以 10% 概率被掩蔽，推理时可掩蔽全部参数以得到只感知拓扑的嵌入。消息传递共 \(L = 4\) 层共享权重，边带位置嵌入，聚合取逐元素最大值，更新时每层丢弃旧隐状态而重注初特征。对大于训练图的输入可把层数长到图的直径，信息传遍后加层不再改变输出。池化只对串行组合节点与库函数节点子集 \(V_s\) 取平均，再线性映射到 \(y_C\)，维度在 \(R^{512}\)，该子集优于全节点平均、求和与取根节点。

### 合成链的渲染筛选、冻结边界与优化配置

#### 干声与预设构造

训练、验证与测试分别构建 200,000 条、8192 条与 4096 条音频代码对。训练与验证干声横跨 9 类，来自 23 个公开数据集，测试干声沿用 AFx-Rep 的划分，取鼓、吉他、歌声与语音。使用 21 种 Faust 效果实现，每种包含 1 至 18 个参数，连续参数归一化到 \([0, 1]\)，离散参数取整数。

每种效果随机采样参数，直到 30,000、4096 与 4096 个预设在白噪声参考上引起正负 35 LU 以内的响度变化，参考自身 LUFS 服从 \(U(-30, -10)\)，响度度量遵循 ITU-R BS.1770-4。以 DawDreamer 渲染 10 秒 48 kHz 片段，效果链由 1 至 3 个效果顺序串联且链长均匀采样，剔除 LUFS 落在 \([-40, 40]\) 之外的样本，直到凑齐上述对数。湿音频统一归一化到 -18 LUFS，使编码器无法利用压缩或失真带来的响度线索，并预计算中侧对数梅尔频谱与 AFx-Rep 隐变量以加速训练。

#### 编码器结构与训练执行

音频编码器沿用 AFx-Rep 结构，77.6M 参数 CNN14 主干在中侧通道共享权重，通道专用多层感知头输出两个 512 维 L2 归一化向量，拼接为 \(y_{A}\)，取值在 \(R^{1024}\) 中。评估冻结 ST-ITO 权重、微调与从零训练 3 种初始化。代码侧为 15.5M 参数 BoxGraph 或 35M 参数最小 T5.1.1 编码器，后者使用默认分词器。选用通用 T5 而不用代码预训练编码器，是因为后两者均未在 Faust 上预训练，冻结的 T5 表现不佳，只比较微调与从零训练。

T5 侧以平均池化汇聚词元，优于加入分类词元，将浮点数舍入到 2 位小数并保留参数注释时效果最好，FFN、跳连、注意力权重及模块出入口均使用 10% 丢弃率。BoxGraph 侧先经超参数搜索确定掩蔽率、聚合与池化等配置，以预计算隐变量作为快速代理，锁定最优配置后再做端到端训练。双塔投影器为 768 宽单隐层，预测器为 4096 宽单隐层，共享维度为 768，投影器与预测器分别使用 10% 与 20% 丢弃率并经线性整流激活，含头部的 AFx-Rep 与 BoxGraph 联合模型共 108M 参数。

优化使用 AdamW，权重衰减为 \(6 \times 10^{-4}\)，2000 步线性预热，峰值学习率为 \(2 \times 10^{-4}\)，余弦衰减到 \(1 \times 10^{-4}\)，共训练 50000 步，有效批量为 256，以验证平均倒数排名选择模型。在 4 张 L40 上，从零训练的 AFx-Rep 加 T5 约需 11.5 小时，加 BoxGraph 约需 8.5 小时。遵循原文设定，检索打分使用预测器输出 \(q\) 而非投影器输出 \(z\)，湿音频仍以 10 秒 48 kHz 片段经中侧频谱与共享主干得到 \(y_{A}\) 后再映射到 \(q_{A}\)，代码侧同样映射到 \(q_{C}\) 后以余弦相似度排序。

### 混合链、单效果、跨域混响与拓扑检索的权衡

评测统一用跨模态检索的召回率 Recall@K（\(K\) 取 1 与 10）与中位数、平均归一化排名，打分用预测输出 \(q\)。嵌入空间另报三项：质心欧氏距离越小表示共享越紧，模态可分性是线性探针区分音频与代码的准确率，内容可分性是对 4 种声源各做一对多探针再取平均平衡准确率。两类可分性越低越好，内容探针用干片段路径分组的 5 折交叉验证，避免利用同一片段捷径。

#### 单效果库内的双向平均检索

下表为原文完整 Table 2 在 1,024 库中的分效果双向平均检索，单位为 %，随机基线约为 R@1 为 0.1% 与 R@10 为 1.0%，比较时同一指标另起一句并紧跟模型名。

| Effect | R@1 (↑) Box | R@1 (↑) T5 | R@10 (↑) Box | R@10 (↑) T5 |
| --- | --- | --- | --- | --- |
| AutoPan | 20.5 | 19.7 | 62.8 | 60.8 |
| Chorus | 27.8 | 34.3 | 74.4 | 78.3 |
| Compressor | 2.5 | 2.6 | 16.8 | 14.6 |
| Delay | 31.3 | 35.2 | 71.4 | 74.2 |
| Distortion | 4.5 | 3.7 | 21.0 | 20.8 |
| EQ | 5.6 | 4.8 | 23.1 | 19.2 |
| Filter | 6.2 | 4.6 | 22.2 | 20.1 |
| Flanger | 29.7 | 32.1 | 74.1 | 77.1 |
| Gate | 0.3 | 0.1 | 2.7 | 2.3 |
| KlonCentaur | 3.1 | 2.1 | 18.7 | 16.0 |
| Limiter | 0.5 | 0.2 | 2.8 | 2.4 |
| Panner | 0.9 | 2.7 | 7.9 | 8.4 |
| Phaser | 28.8 | 25.3 | 68.3 | 69.0 |
| PitchShift | 11.6 | 9.7 | 48.4 | 44.2 |
| ReverbDattorro | 29.7 | 35.0 | 70.8 | 76.7 |
| ReverbFreeverb | 43.4 | 42.4 | 84.5 | 84.1 |
| ReverbSpring | 34.6 | 35.6 | 74.7 | 74.4 |
| ReverbVital | 18.1 | 26.2 | 52.8 | 64.2 |
| ReverbZita | 45.1 | 55.1 | 83.4 | 87.7 |
| ReverseEcho | 7.9 | 9.2 | 49.2 | 54.1 |
| StereoWidth | 0.2 | 0.3 | 0.9 | 1.0 |
| Overall | 16.8 | 18.1 | 44.3 | 45.2 |

总体平均上 T5 的 R@1 为 18.1%，BoxGraph 的 R@1 为 16.8%。总体平均上 T5 的 R@10 为 45.2%，BoxGraph 的 R@10 为 44.3%。分效果看 T5 在 21 种中的约半数占优，BoxGraph 在 R@10 上赢下 11 种。时间类上 T5 占优，如 Chorus 的 R@1 为 27.8% 对 34.3%，Delay 的 R@10 为 71.4% 对 74.2%，Flanger、Phaser 与 ReverseEcho 亦类似。动态与非线性类 BoxGraph 占优，如 Compressor、Distortion、Gate 与 Limiter。极端上 ReverbZita 的 R@1 为 45.1% 对 55.1%，StereoWidth 的 R@1 仅 0.2% 对 0.3%，Limiter 与 Gate 接近零，说明部分效果在特定输入下几乎不改变声音，构成检索硬上限。

#### 未见插件混响的声声检索

下表为原文完整 Table 3 在 1,831 库中的房间脉冲响应检索，单位为 %，干声取 250 条旋律人声，候选混响来自与训练无关的 4 个专业插件，比较时 \(y_A\) 与 \(q_A\) 分开陈述。

| Model | Code | R@1 (↑) yA | R@1 (↑) qA | R@10 (↑) yA | R@10 (↑) qA |
| --- | --- | --- | --- | --- | --- |
| PEACE scratch | BoxGraph | 19.4 | 22.8 | 50.5 | 54.1 |
| PEACE scratch | T5 | 18.8 | 19.2 | 46.4 | 48.6 |
| PEACE frozen | BoxGraph | 8.2 | 13.5 | 28.7 | 38.8 |
| PEACE frozen | T5 | 8.2 | 13.2 | 28.7 | 37.0 |
| AFx-Rep | – | 8.4 | – | 28.3 | – |
| Fx-Encoder++ | – | 2.3 | 2.3 | 11.6 | 10.9 |
| LAION-CLAP | – | 1.8 | 1.8 | 10.7 | 10.2 |

从零训练的 BoxGraph 的 \(y_A\) 的 R@1 为 19.4%，\(q_A\) 的 R@1 为 22.8%。从零训练的 BoxGraph 的 \(y_A\) 的 R@10 为 50.5%，\(q_A\) 的 R@10 为 54.1%。从零训练的 T5 的 \(q_A\) 的 R@10 为 48.6%，低于 BoxGraph。冻结 AFx-Rep 加 BoxGraph 的 \(y_A\) 的 R@10 为 28.7%，\(q_A\) 的 R@10 为 38.8%。预训练 AFx-Rep 的 R@10 为 28.3%，Fx-Encoder++ 的 R@10 为 11.6% 与 10.9%，LAION-CLAP 的 R@10 为 10.7% 与 10.2%。预测输出 \(q_A\) 在各 PEACE 行都高于编码隐变量 \(y_A\)，说明跨模态训练即使冻结音频主干也能提升声内混响理解。

#### 全参数掩蔽下的有序拓扑检索

下表为原文完整 Table 4 在 420 个有序效果对中的拓扑检索，单位为 %，随机基线为 R@1 为 0.24% 与 R@10 为 2.4%，监督行只训练音频臂并平均 3 个种子，种子间 R@1 相差可达 4.9 个百分点。

| Method | Exact R@1 | Exact R@10 | Order-tolerant R@1 | Order-tolerant R@10 |
| --- | --- | --- | --- | --- |
| Retrieval (no chain supervision) |  |  |  |  |
| AFx-Rep frozen + Box | 13.0 | 48.9 | 19.9 | 56.7 |
| AFx-Rep scratch + Box | 17.7 | 61.5 | 27.2 | 67.4 |
| AFx-Rep scratch + T5 | 12.7 | 43.7 | 20.7 | 49.3 |
| Supervised classifier (cross-entropy) |  |  |  |  |
| AFx-Rep frozen | 12.9 | 50.8 | 21.0 | 61.2 |
| AFx-Rep scratch | 21.7 | 66.1 | 32.5 | 73.6 |
| AFx-Rep fine-tune | 20.4 | 65.1 | 31.5 | 72.1 |
| PEACE Box init | 21.2 | 63.0 | 31.5 | 70.1 |

无链监督的检索中，从零训练的 BoxGraph 的精确 R@1 为 17.7%，T5 的精确 R@1 为 12.7%。无链监督的检索中，从零训练的 BoxGraph 的精确 R@10 为 61.5%，T5 的精确 R@10 为 43.7%。顺序宽容把同集合异序也算正确时，BoxGraph 的 R@1 为 27.2% 与 R@10 为 67.4%，T5 为 20.7% 与 49.3%，部分源于线性时不变效果可交换而不改变输出。监督分类器中冻结为 12.9% 对 50.8%，从零训练为 21.7% 对 66.1%，微调为 20.4% 对 65.1%，以 PEACE 权重热启动为 21.2% 对 63.0%。最佳检索行仍落后最佳监督行，但检索不受固定标签集限制，且链长泛化实验显示训练分布 \(N\) 为 1 至 3 时在 \(N = 3\) 达峰，超出后 T5 轻微下降而 BoxGraph 下降更重。

### 仿真差距、未验证范围与复现选型

与此前效果感知研究类似，本文训练流程存在三处仿真到真实的距离。参数值随机采样而非人工整理，预设与干声随机配对，干声本身并不保证完全干燥。单效果检索方差提示音频编码器与数据质量仍需改进，当前中侧视图与对数梅尔谱加卷积结构更利于混响与延迟等时基效果，而压缩与失真可能需要时域信息，声像处理可能需要完整立体声信息。这种差异为后续改进指明了方向，而非单一模型的偶然波动。

#### 数据构造与评估边界

训练与验证干声覆盖贝斯、鼓、吉他、乐器独奏、多轨分轨、音乐、钢琴、歌声与语音等九类来源，测试干声则沿用鼓、吉他、歌声与语音四类已公开语料。效果库包含 21 种 Faust 实现，每种带有 1 种至 18 种参数，连续参数归一化到 0 到 1 区间，离散参数取整数。每个效果先在白噪声参考上采样预设，直至响度变化落在正负 35 LU 以内，再经由 1 至 3 段串联渲染为 10 秒 48 kHz 片段，渲染工具采用 DawDreamer ，响度测量遵循国际响度标准。

响度控制是数据流程的关键一环。渲染时剔除响度超出负 40 至 40 LUFS 区间的片段，直至累积 200,000 个训练对、8192 个验证对与 4096 个测试对。湿声统一归一化到负 18 LUFS ，使编码器无法利用压缩或失真带来的响度线索。为效率起见，原文预计算中侧对数梅尔谱与音频表征潜变量。训练时每个参数值以 10% 概率被掩蔽，推理时则可全部掩蔽以检索拓扑，训练目标与检索方向在此分开，前者学习成对嵌入，后者采用余弦相似度比较音频查询与代码画廊。

评估指标的含义需要分开理解。跨模态检索采用召回率与中位、平均归一化秩，检索打分使用预测输出 \(qA\) 与 \(qC\) 而非投影输出。间隙距离指两类预测质心之间的欧氏距离，越小表示共享区域越紧。模态可分性指用线性探针预测模态的准确率，内容不变性则按声源类型做一对多线性探针并取平均平衡准确率，机会水平为 50% ，两者越低越好，表明嵌入编码效果而非内容或模态，探针划分按干声文件路径分组以避免同一片段捷径。

跨域验证目前只覆盖混响而非通用插件。评估用 1831 个立体声房间脉冲响应来自四款专业混响插件，与训练所用 Faust 混响无关。干声仅用 250 条旋律性歌声，按 50 首歌曲乘以 5 种声部构成，每条脉冲响应卷积两条不同歌声，给定一条湿声需从 1831 个候选中找回同一脉冲响应的另一条湿声。该设置检验音频端表征，但不能外推到压缩、均衡或调制类插件，原文亦未报告用户听测。

链检索只做到二阶有序对，共 21 种效果中去掉同种效果相邻重复后得到 420 种有序组合，每种组合在四类测试声源上各渲染一条查询，共 1680 条音频查询。部分低分效果存在物理上限，限幅器对安静输入与噪声门对响亮输入可能几乎不改变声音，立体声宽度对单声道输入同样难以改变声场，声像器在中侧视图下信息受限。这些情形并非模型完全失效，而是输入与参数组合本身不可分辨，原文亦未给出失效案例的完整分布。

#### 后续扩展与复现注意

未来工作首先指向 BoxGraph 的图表达能力。当前仅使用并行与串联两种组合算子，后续可加入切分、合并与递归，并为模块化合成新增包络与低频振荡器等终端库函数。原文强调该图并非传统音频处理图，而是函数式变换的组合，每个组合节点产生新的类函数盒，组合节点的输入输出签名由算子与子节点签名完全决定，因此扩展算子意味着更丰富的非链式图结构。

另一方向是沿苦涩教训试探通用代码编码器与多模态大语言模型架构。当前比较已显示微调后的 T5 与 BoxGraph 在混合链长检索上接近，但在单效果画廊中各有胜负，在更长链外推与全掩蔽拓扑检索中分工不同。通用架构是否能在保持拓扑敏感的同时更好地处理参数注释与数值舍入，仍需在同一划分与同一指标下逐项核对，而不能把混合趋势直接当作逐组结论。

嵌入的下游用法已在原文中给出具体衔接。在已有估计流程中，可先用音频查询检索前 \(K\) 个链拓扑，再将候选交给进化策略做参数搜索，也可用嵌入条件化效果去除网络，或以嵌入为目标空间做风格迁移与多轨混音条件。检索得到的是可比较的程序相似度，而非固定标签集合，因此有可能扩展到训练未见的更长链，这是监督分类受限于固定标签集合所不具备的作用。

复现需区分训练目标、推理方向与资源现状。训练采用成对目标学习音频与代码的联合嵌入，推理采用余弦相似度做跨模态检索与音频端检索，两者不可混为融合或分类准确率。论文文末给出了代码链接，但模型权重与交互工具是否已经公开尚无法确认，读者应以实际可见的公开内容为准。数据需按 48 kHz 采样、链长分布、响度筛选与归一化重建，冻结与微调边界需与超参一并固定。所给材料未见附录。

动手顺序上可先复现单效果画廊与混响检索两组对照，再试全掩蔽下的拓扑检索。单效果对照能暴露时基效果与动态效果的差异，混响检索能检验音频端在未见插件上的泛化，全掩蔽检索则检验拓扑理解是否脱离具体参数值。对照冻结与从零两条音频初始化，有助于理解跨模态训练带来的收益来源，而更换基线或同时改变多个因素时不宜做单项归因。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：渲染为 10 秒 48 kHz 立体声湿音频并归一化至 -18 LUFS，预计算中侧对数梅尔频谱与 AFx-Rep 隐变量，原文未披露 FFT 点数、跳长与梅尔通道数，推理检索用预测输出的余弦相似度。
- **训练与评测数据**：200,000 条训练、8,192 条验证与 4,096 条测试音频代码对，干声覆盖 9 类，测试干声取鼓、吉他、歌声与语音，21 种 Faust 效果每种 1 至 18 个参数，链长 1 至 3 均匀采样并以 DawDreamer 渲染。
- **算力与训练耗时**：4 张 Nvidia L40 训练 50,000 步，T5 联合从零训练约 11.5 小时，BoxGraph 联合从零训练约 8.5 小时，有效批量 256。
- **核心超参数与配置**：SLAP 权重 λ ＝ 0.5，指数滑动平均 τ ＝ 0.98，AdamW 权重衰减 6 × 10-4，2,000 步线性预热，峰值学习率 2 × 10-4 余弦衰减至 10-4，投影器 768 宽，预测器 4,096 宽，BoxGraph 训练掩蔽率 10%。
- **推理速度与部署开销**：原文披露 77.6M 参数音频主干、15.5M 参数 BoxGraph 与 35M 参数 T5 编码器，联合含投影预测头共 108M 参数，未披露单条延迟、RTF 与显存。
- **开源产物与协议状态**：论文正文给出代码链接，所给核验将其标为第三方可达，权重与交互工具的下载状态需按正文说明自行核对后复现。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 1831 候选 RIR 失配 R@10 上端到端 PEACE scratch BoxGraph 预测输出达 54.1%，大幅超越预训练 AFx-Rep 的 28.3% 与 Fx-Encoder++的 11.6%。

- 核心优势：在 420 有序对参数全掩码拓扑检索中 scratch 加 Box 精确 R@1 达 17.7% 显著高于 T5 的 12.7% 并远超 0.24% 机会水平，且冻结设置预测输出 38.8% 明显改善编码隐变量 28.7%。

- 主要短板：最佳无监督拓扑检索精确 R@1 为 17.7% 仍落后于最佳监督分类器的 21.7%，且单效果平均 T5 略领先而 BoxGraph 仅赢 21 种中 11 种 R@10，未实现全面领先。

- 主要短板：失配验证仅覆盖混响而未覆盖通用商业插件，且链长超出 1-3 训练分布后检索下降而 BoxGraph 下降更明显，限制超长链部署。

- 主要短板：T5 与 BoxGraph 在 35M 与 15.5M 名义参数量及预训练起点上多因素同变，混合链结果只报告联合差异而不单独归因于架构，因果证据不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
