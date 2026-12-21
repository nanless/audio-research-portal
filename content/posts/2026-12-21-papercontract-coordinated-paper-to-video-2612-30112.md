---
title: "PaperContract: Coordinated Paper-to-Video Generation and Localized Revision via a Persistent State"
date: 2026-12-21
draft: false
tags: [音视频生成, 规则与词典方法, 高效推理, 音视频, 软件工具]
categories: [论文速递]
description: "PaperContract 以持久、可机读的契约状态统一幻灯片、旁白、字幕、光标与说话人视频，在 Paper2Video 上取得 43.0% 的 PresentArena 胜率和 72.5% 的 IP Memory，并把一轮局部修订压到全量约 29% 的词元、47% 的时间和 21% 的费用，但其主要证据是自动评分、未报方差的受控消融和由错题触发的分布内修复。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.30112"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "持久契约如何协调论文转讲解视频与局部修订"
paper_digest_original_title: "PaperContract: Coordinated Paper-to-Video Generation and Localized Revision via a Persistent State"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.30112v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.30112v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.30112v1.pdf"
paper_digest_version_manifest_sha256: "77867c39c49017834bc2aa83131c9c5bfe287d85a54cf2905ddda60381c651ce"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"artifact","id":"artifact.software","label":"软件工具"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "PaperContract 以持久、可机读的契约状态统一幻灯片、旁白、字幕、光标与说话人视频，在 Paper2Video 上取得 43.0% 的 PresentArena 胜率和 72.5% 的 IP Memory，并把一轮局部修订压到全量约 29% 的词元、47% 的时间和 21% 的费用，但其主要证据是自动评分、未报方差的受控消融和由错题触发的分布内修复。"
paper_digest_reader_sections: [{"heading":"松耦合阶段为何造成跨模态漂移与一次编辑全量重跑","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"持久契约把论文变成有序演示单元和字段依赖图","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"受契约约束的幻灯片渲染与阈值门控修订循环","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"一次旁白对齐驱动字幕、光标与说话人，并支持选择性失效","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结模型边界、行动评分器的在线更新与整片式执行","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"Paper2Video 上的主结果、人工评分与不确定区间","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"移除契约、共享时间记录与一轮局部修订的消融证据","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据边界、复现门槛和工程选型","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Engineering, Southern University of Science and Technology","Zhongguancun Academy, Beijing, China"],"name":"Jingqi Wu"},{"affiliations":["Li Auto Inc."],"name":"Zheng Li"},{"affiliations":["VCIP, CS, Nankai University","NKIARI, Shenzhen Futian"],"name":"Xiang Li"},{"affiliations":["VCIP, CS, Nankai University","NKIARI, Shenzhen Futian"],"name":"Ming-Ming Cheng"},{"affiliations":["Zhongguancun Academy, Beijing, China","Zhongguancun Institute of Artificial Intelligence, Beijing, China"],"name":"Shikun Feng"},{"affiliations":["Department of Computer Science and Engineering, Southern University of Science and Technology"],"name":"Shiqi Yu"},{"affiliations":["College of Foreign Languages, Fujian Normal University"],"name":"Qinghe Huang"}]
paper_digest_abstract_sha256: "92aeb786d32cdb8b97ee09990a3ccff6d1abea0275dfc472d60f3eb66af1a5e7"
paper_digest_sidecars: {"citation.bib":{"sha256":"ffa4c7234a7567dd8df31fdbae4df18b6dab9f1cd98f856a90c69d84a0222a95","url":"/audio-research-portal/client/papers/2026-12-21/2612-30112/citation.bib"},"citation.json":{"sha256":"4486e34ad69902e17ccdf09703acaa465391a3d892713735b1a3e278096d7bda","url":"/audio-research-portal/client/papers/2026-12-21/2612-30112/citation.json"},"citation.ris":{"sha256":"9b2a514da278d000aa28e0eaef56ab862f51aaa4229461ee84f9caca5e7742b4","url":"/audio-research-portal/client/papers/2026-12-21/2612-30112/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f8ea91abe2e4594508a40fdc057c595dee32857bc68f39a456af5fcc203bda85","url":"/audio-research-portal/client/papers/2026-12-21/2612-30112/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5fc907f01c58ee9c02ae1da82d7e02a2ab4d7689f48731f7921a82ea7f82ab09"
paper_digest_api_reader_plan_sha256: "7f2e61a5f2e7fc543d5bdfcadb357dcc0cdacf1ac4b33cf5ce8c51738c0cced2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9be42d2d92b4a5622e62eff48b7ab0f840dd04477b1730c4d0c840eb92a92790"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2bef30856bf71ce693525a02daa88151897804bd34b6981784e08ca624ade5c2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b6189925a1ab9ce73349d6f2935cb974ae731dcf2a47ac365f4af94468bbad42"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "412b588cc40284d20d9263651094b12e0193fde464f23325567e4941c9a26409"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 持久契约如何协调论文转讲解视频与局部修订

> 英文题目：*[PaperContract: Coordinated Paper-to-Video Generation and Localized Revision via a Persistent State](https://arxiv.org/abs/2612.30112v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 6.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Jingqi Wu：Department of Computer Science and Engineering, Southern University of Science and Technology；Zhongguancun Academy, Beijing, China
- Zheng Li：Li Auto Inc.
- Xiang Li：VCIP, CS, Nankai University；NKIARI, Shenzhen Futian
- Ming-Ming Cheng：VCIP, CS, Nankai University；NKIARI, Shenzhen Futian
- Shikun Feng：Zhongguancun Academy, Beijing, China；Zhongguancun Institute of Artificial Intelligence, Beijing, China
- Shiqi Yu：Department of Computer Science and Engineering, Southern University of Science and Technology
- Qinghe Huang：College of Foreign Languages, Fujian Normal University

## 📌 核心摘要

**问题与瓶颈：** 论文研究从科研论文生成包含幻灯片、旁白、字幕、光标运动和讲解人头像的演示视频。现有流水线把幻灯片、语音、字幕、光标和人像拆成松耦合阶段，后一阶段需重新读取论文或上游输出，作者称之为“语义再推导”问题；它既可能造成跨模态漂移，也让局部修改触发大范围重算。瓶颈因而不只是单个生成器质量，而是跨模态关系没有被持久记录。

**核心思路与方法架构：** PaperContract 把中间表示改为生成与修订期间持续存在的机器可读契约状态，记录每页旁白、可见文字、图像引用及字段级依赖。输入论文先转成含结构信息和图像路径的 Markdown，再由大语言模型形成有序演示单元；幻灯片由视觉语言模型按契约字段和模板渲染，并在有限质量检查循环中由视觉语言模型判分、反馈，动作评分器选择“精修”或“重生成”。旁白按页合成一次，一次强制对齐产生词级时间戳，并抬升到全局时间线，共享给字幕、光标定位和说话人头像合成。局部修订把自然语言请求转成契约更新，通过字段哈希和依赖闭包只让受影响资产失效，其余资产复用缓存。本地模块在两块 NVIDIA A100-80GB GPU 上运行。

**关键实验与核心代价：** 在 Paper2Video 上，PaperContract 配合 Gemini Flash 的 PresentArena（视频大模型成对偏好胜率）为 43.0%，高于 PaperTalk 的 17.0%，但低于人工参考行的 50.0%；IP Memory（作者可见性与记忆度）从 50.0% 升到 72.5%，PresentQuiz（内容问答）细节与理解准确度分别为 0.866 和 0.960。按视频时长 20%、50%、80% 处抽帧并与自动语音识别（ASR）窗口匹配，其一致性为 68.56%，高于人工视频的 57.80%，原文报告 \(p=0.0062\)。去掉契约后，内容相似度从 2.22 降到 1.88，生成时间从 18.3 分钟升到 26.2 分钟。7 名标注者对 30 组论文—视频材料做 1–5 分盲评，PaperContract 平均 3.93，PaperTalk 为 3.84，人工视频为 3.81，原文未报告该比较的显著性检验。一次局部修订把细节/理解准确度从 0.866/0.960 提到 0.926/0.976，消耗 24K tokens、8.6 分钟和 0.274 美元，约为完整生成的 29% tokens、47% 时间与 21% API 成本。

**适用边界与深读导览：** 结论主要成立于 Paper2Video 的 100 篇同行评审会议论文（排除 1 篇教程论文）以及 GPT-4.1、Gemini Flash、Qwen2.5+Python-ppt 等已测配置；局部修订的修改指令由答错的 PresentQuiz 项转换而来，作者明确称其为分布内恢复而非留出指令泛化，因此 0.926/0.976 不能直接推广到一般编辑请求。选择性失效依赖稳定标识、字段哈希和依赖闭包；若插入、删除或重排改变全局时间线，或旁白、引用图像等共享字段发生变化，失效范围会扩大，缓存复用与成本优势相应缩小；质量检查循环在阈值未满足且重试预算耗尽时接受当前最佳候选，此时输出质量受视觉语言模型判分和重试上限约束。系统还依赖外部大语言模型、视觉语言模型、语音合成、强制对齐和说话人生成工具，论文未逐一披露所有组件的完整配置，也未报告独立的语音或头像主观听测。深读时可重点核查契约字段、词级时间记录、依赖闭包与缓存键，判断局部修订在何种编辑规模和共享依赖下仍能限制重算并保持质量。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/bjzgcai/PaperContract> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 松耦合阶段为何造成跨模态漂移与一次编辑全量重跑

论文转视频要把论文内容同时落实为讲解旁白、页面文字、图示引用、字幕、光标落点和说话人视频；这些对象既需语义一致，也需在时间上对齐。若系统把幻灯片、语音、字幕和光标拆成松散衔接的阶段，后续模块便会重新阅读论文或上游输出并各自解释一次内容，偏差由此累积：旁白可能讲到页面之外，字幕可能偏离实际语音，光标也可能指向无关区域。

论文把这一根因称为“语义重复推导”。系统输入是一篇论文、一张说话人图像和一份参考音色，输出为带旁白、字幕、鼠标动作和数字人画中画的演示视频。难点在于一次小编辑会牵动哪些语义、时间与媒体资产；若这些关系只存于临时流程，缩短方法章节之类的要求就可能迫使整条链路重算。论文将生成期的跨模态漂移与编辑期的全量重跑视为同一问题的两个后果。

下面这幅对照图把传统分阶段流程与 PaperContract 并置。上半部分先由论文生成幻灯片，再分支到语音与光标，随后汇入字幕和说话人；下半部分以持久契约状态为中心，幻灯片与共享时间实现都从它展开，用户编辑请求经大语言模型回流为更新。结构差异决定了后续编辑是全链路重算，还是只让受影响分支失效。

![原论文 Figure 1：Comparison between conventional stage-wise paper-to-video pipelines and PaperContract.](/audio-research-portal/images/papers/2612.30112/figure-1-7be97a1996611f32.png)

*论文图 1：传统分阶段流程与 PaperContract 对照：持久契约状态承担共享语义并支持局部修订（原论文 Figure 1）。*

上半部分的警示符号对应生成期跨模态漂移，以及小改动引发的全量重跑；下半部分把契约状态放在论文与下游媒体之间，并让语音、字幕、光标和说话人共享同一时间实现。系统处理的是生成完成后由逐词时间戳形成的展示时间线；字段内容来自输入论文、说话人参考与模板。

### 持久契约把论文变成有序演示单元和字段依赖图

相对分阶段系统，PaperContract 保留显式字段与依赖，使计划在生成后仍可持续使用。输入论文先由 PDF 转成 Markdown，保留正文、章节结构和抽取出的图片路径；随后大语言模型按顺序生成演示单元序列。每个单元写成 \(c_i=(id_i,z_i^{nar},z_i^{text},z_i^{fig})\)：\(id_i\) 是重排后仍保持的持久标识，三个 \(z\) 字段分别承载旁白脚本、页内文字和图片引用。整体契约写成 \(C=(M,U,G)\)：\(M\) 是论文元数据，\(U\) 是有序单元序列，\(G=(V,E)\) 是字段及资产之间的有向依赖图。

依赖记在字段上，并以幻灯片编号为辅。原文把文本字段、图片字段指向幻灯片资产，把旁白字段指向音频资产。删除或改写某字段时，系统可沿图上的有向边找到必须重做的后代；新增单元的字段则按修订后的依赖图实例化。关键是为语义、顺序、图像引用和下游媒体保留稳定节点。字段的序列化格式、标识符编码方式与图的数据结构留待原文说明；本段据此只说明节点与边的组织关系。

下面的四联总览把契约构建、受约束渲染、时间实现和局部修订放在同一张流程中。沿箭头可看到契约字段如何先约束幻灯片，再进入语音与时间戳分支，最后在编辑请求下分成复用、失效和新增 3 条路径。读者可关注共享节点与流程分工，尤其是中部的问答反馈回路，以及下方独立的缓存分支。

![原论文 Figure 2：Overview of PaperContract.](/audio-research-portal/images/papers/2612.30112/figure-2-dffcc8ddfd4bbcf4.png)

*论文图 2：PaperContract 四阶段总览：契约构建、受约束渲染、时间实现与局部修订（原论文 Figure 2）。*

图中（a）先由论文经 Markdown 得到大语言模型输出，形成含元数据、演示单元与依赖的持久契约状态；（b）把文字和图片字段送入视觉语言模型渲染器，经视觉语言模型评审、问答反馈和行动评分器形成有界循环，接受后的幻灯片进入下游；（c）由文本转语音与自动语音识别或对齐得到逐词时间戳，写入共享时间记录，再驱动语音、光标、字幕和说话人视频；（d）由用户编辑请求经大语言模型更新契约，再分流为复用、失效和新增。图中的语音由时间记录驱动的播放资产呈现，字幕使用同一时间记录。

### 受契约约束的幻灯片渲染与阈值门控修订循环

幻灯片渲染以接受后的单元字段为条件：视觉语言模型读取页内文字、图片引用与版式模板 \(T\)，并把引用图与机构标志放入页面，生成第 \(i\) 个候选页 \(x_i\)。随后视觉语言模型评审器对第 \(r\) 次尝试 \(x_{i,r}\) 输出内容分 \(s_c\)、风格分 \(s_s\)，以及关于内容、风格、布局和文字缺口的结构化反馈。评审同时考虑总分与结构缺口，并把缺口回送给下一轮渲染或重绘；页面需兼顾美观与契约指定的文字和图片。

系统保留当前最佳尝试时，以内容和风格的均衡得分为主，平均分与尝试序号可在并列时裁决；尝试序号取大或取小留待原文说明。当最高尝试达到内容阈值 \(\tau_c=10\) 与风格阈值 \(\tau_s=8\) 之前，反馈进入行动评分器；两者都达到或重试预算耗尽即停止，并接受当时最佳候选。显式比较符、分数恰等于阈值时的归类和阈值量纲与单位留待原文说明，重试预算数值也留待披露。行动评分器在线性分数中选择继续精修或重新生成中较高者；两者分数相等时的处理留待说明。

下面的原始幻灯片与精修幻灯片展示一次文字缺口如何被补上。中间反馈指出模板要求的任务条目待补，阅读时可对照上下两页的任务列表，观察修订后是否把数据、任务与指标三项具体化，以及配色与字号是否变化。图中还保留了公式与小型曲线图，说明修订在既有页面上做局部改动。

![原论文 Figure 3：Slide visualization of QA-guided refinement.](/audio-research-portal/images/papers/2612.30112/figure-3-23d095ce02c4bdbe.png)

*论文图 3：问答引导修订的幻灯片示例：反馈指出任务条目缺失，精修页补入条目并保留公式与图示（原论文 Figure 3）。*

原始页包含实验设置、指数跟踪示意、跟踪误差与超额累计收益公式以及右上的小型表现曲线；反馈明确指出缺少“Task: Enhanced index tracking” 的条目。精修页补入任务说明，并把数据来源、任务和指标写成 3 条下方的项目符号，同时保留主要公式与示意图。这个例子支持问答引导修订主要修复视觉实现错误的解释；跨论文统计与有限重试下的修复范围仍需另行评估。

### 一次旁白对齐驱动字幕、光标与说话人，并支持选择性失效

#### 旁白、字幕与光标共享时间轴

通过问答循环后，每个单元 \(c_i\) 只合成一次旁白音频 \(a_i\)，该步由文本转语音（TTS）在旁白脚本 \(z_i^{nar}\) 和说话人参考音色 \(A\) 条件下完成；随后对该音频与旁白脚本执行一次强制对齐，得到 \(m_i\) 个词级记录 \((w_{i,j},t^s_{i,j},t^e_{i,j})\)，分别表示词、起始时间与结束时间。为了把各页拼成整片，系统计算前面所有单元音频时长之和 \(\Delta_i\)，再把本页词级时间整体加上 \(\Delta_i\)。字幕直接使用这些全局时间，共享时间记录由此同时服务多个视觉通道。

光标分支先把旁白切成半句单元 \(g_{i,k}\)，再用 UI-TARS 在接受后的幻灯片 \(x_i^*\) 上为该半句寻找落点 \(p_{i,k}\)。光标在该半句首词开始至末词结束的时间区间内移动到落点；具体坐标格式和插值方式留待原文披露。说话人分支用 Ditto 结合说话人图像 \(I\) 与音频 \(a_i\) 生成数字人片段，再按画中画合成。这些动作都消费同一套词级时间记录，以保持语音节奏一致。

以一个具体单元为例：假设论文生成演示单元 \(c_1\)，其文字字段和图片引用先得到接受页，旁白字段得到一条音频，强制对齐返回词表与起止时间；首个单元的前序时长按零计，后续单元使用前序累计偏移。字幕读取全局时间，光标从半句映射到页面落点，数字人读取同一音频。音频采样率、帧率、帧长、步长、码率、波形与特征维度以及神经编解码码本等实现细节留待原文说明；可确认的是字段级到时间戳、再到各视觉通道的汇合关系。

#### 字段级差异与选择性失效

更新时，用户指令先与当前契约一起送入大语言模型，得到修订契约与操作计划；系统按字段哈希做结构差异，区分删除、替换、插入、重排和元数据变化。失效范围由被改字段沿依赖图的可达资产生成闭包决定，再从缓存取键匹配的旧资产。只改文字或图片会重做幻灯片及依赖它的光标定位，同时保留旁白音频、对齐记录和数字人片段；只改旁白会保留幻灯片，同时重做音频、对齐、字幕、依赖旁白的鼠标落点与数字人。若音频时长改变，还要沿全局时间线传播到后续单元。

新增的排序变化会单独更新全局时间线的输入字段；元数据变化也作为自身字段节点进入差异。音频缓存键按旁白脚本与说话人配置计算，并以幻灯片位置为辅，所以前面插入单元并改变页码时，内容保持的音频仍可复用。哈希函数、缓存淘汰策略和并发执行方式留待原文说明，这些属于实现细节。缓存复用条件为直接输入与生成配置哈希一致，作用是减少重复计算。

### 冻结模型边界、行动评分器的在线更新与整片式执行

端到端训练大语言模型、视觉语言模型、文本转语音、强制对齐模型或 Ditto 的损失函数与数据留待原文报告；GPT-4.1 与 Gemini-3.1-Flash-Image-Preview 经外部接口调用，Qwen2.5 变体也作为现成模型使用。能确认的参数更新发生在问答回路的行动评分器：它把四类反馈缺口编码为上下文向量，按动作维护偏置和线性权重，并用选后动作的奖励做带截断的梯度更新，学习率为 0.08。离线训练集、优化器名称、批大小、初始化、截断阈值或训练曲线等细节留待原文披露。

奖励是内容分与风格分相对各自阈值的归一化差值平均；直觉上，某个动作把页面从低于阈值拉向阈值，且提高更多，就得到更正奖励，更新后会增加同类反馈上下文下被选中的倾向。动作分数本身是偏置项加线性权重与反馈上下文向量内积，系统执行分数较高的动作。两个动作分数相同时的并列裁决，以及奖励在分差大时的截断规则，留待原文说明。更新发生在生成期间的每次尝试之后，并在独立训练阶段完成后固定模型。

这里的多次尝试是推理时的候选渲染，反馈分数服务于动作选择；时间戳表示最终展示时间。流程从多次渲染中选出一个接受候选，内容来源为输入论文与模板。大语言模型负责契约构建、修订与计划，视觉语言模型负责渲染和评审，文本转语音、强制对齐与 Ditto 负责各自媒体生成，它们通过契约字段和时间记录交接。

从依赖关系看，这是整片式执行：逐单元渲染并通过问答门控，旁白只合一次，强制对齐一次，再把统一时间记录分发给字幕、光标和数字人。局部修订时，系统以存活缓存为备忘录，只执行缺失或被依赖闭包判失效的节点。原文称本地模块运行在 2 块 NVIDIA A100-80 GB GPU 上，闭源接口负责语言与视觉模型调用；实时流式、前瞻窗口、首字延迟、实时率与失败重试分布等系统指标留待评估。以上描述限于整片式执行。

### Paper2Video 上的主结果、人工评分与不确定区间

#### 评测口径与自动结果

评测使用 Paper2Video 基准，原文称其配对 100 篇同行评审会议论文与作者录制视频，并排除 1 篇不符合标准科研论文格式的教程论文；逐项样本量留待原文列出。指标包括元数据相似度、PresentArena（以视频语言模型对作者录制视频做成对偏好比较得到的胜率）、PresentQuiz（细节与理解两类内容问答题准确率）、IP Memory（作者可见性与记忆度）以及 PPTEval 的内容、设计和连贯性。旁白与画面一致性按视频时长的 20%、50%、80% 抽帧，并与自动语音识别窗口匹配。PresentQuiz 的逐题合并顺序与宏平均口径留待原文说明；同一模型多次运行的标准差也留待报告。

下面逐字来源表汇总正文中可直接核对的主要结果、与 PaperTalk 的对比、旁白画面一致性以及一轮局部修订的数字。表内按原文已经报告的条件分列，自动指标与人工评价各表呈现，局部修订标注为错题驱动结果。

| 结果项 | 原文报告的数值与条件 |
| --- | --- |
| PaperContract 搭配 Gemini Flash | PresentArena 胜率 43.0%；细节准确率 0.866；理解准确率 0.960；IP Memory 72.5% |
| 相比 PaperTalk | PresentArena 从 17.0% 到 43.0%；IP Memory 从 50.0% 到 72.5% |
| 旁白与画面一致性 | PaperContract 68.56%；人工制作视频 57.80%；\(p=0.0062\) |
| 一轮局部修订（错题驱动） | 细节准确率从 0.866 到 0.926；理解准确率从 0.960 到 0.976；语音相似度 0.729 |

表中显示，PaperContract 搭配 Gemini Flash 达到 43.0% 的 PresentArena 胜率、0.866 的细节准确率、0.960 的理解准确率与 72.5% 的 IP Memory；在机器生成方法中，PresentArena、细节准确率和 IP Memory 为最高，理解准确率 0.960 并列最高。与 PaperTalk 相比，PresentArena 从 17.0% 升到 43.0%，IP Memory 从 50.0% 升到 72.5%。旁白与画面一致性为 68.56%，高于人工制作视频的 57.80%（\(p=0.0062\)）；该显著性属于一致性检验，PresentArena 与人工评分的显著性留待原文报告。PresentArena 采用视频语言模型判胜，人工评分另表呈现。端到端生成器 Wan2.2 与 Veo3 产生 4 到 8 秒短片，PresentQuiz 较低；多智能体基线保留更多内容，在 PresentArena 与 IP Memory 上相对落后。

#### 人工评分与不确定区间

自动评分可能偏向特定模型，因此下表给出盲法人工评分。评分对象是从 30 组抽样论文与视频中由 7 名标注者按 1 到 5 的离散量表给出的整体呈现质量均分，阅读时可把差值大小与样本规模一起看。

| Method | Human Rating↑ |
| --- | --- |
| HumanMade | 3.81 |
| PaperTalk | 3.84 |
| PaperContract | 3.93 |

人工评分均值从 PaperTalk 的 3.84 升到 PaperContract 的 3.93，HumanMade 为 3.81；PaperContract 在表中这三个对象里均值最高，比 PaperTalk 高 0.09。该表的置信区间、评分者一致性或逐项检验留待原文报告，因此这里的结论限于样本内均分比较，向全部论文类型的推广仍需更多抽样。人工评分覆盖整体呈现质量，旁白自然度、情感或声学质量各自留待单独测听。

下面列出原文用自举重采样得到的 95% 置信区间，覆盖所列自动指标；人工评分另表呈现。区间宽度不同，尤其是 IP Memory 和 PresentArena，阅读时需结合点估计。

| Metric | Mean [95% CI] |
| --- | --- |
| Content Similarity | 2.220 [2.080, 2.350] |
| Speech Similarity | 0.722 [0.704, 0.748] |
| PresentArena | 0.430 [0.380, 0.480] |
| PresentQuiz Detail | 0.866 [0.857, 0.876] |
| PresentQuiz Understanding | 0.960 [0.955, 0.966] |
| IP Memory | 0.725 [0.575, 0.850] |

表中 PresentQuiz 的细节准确率区间为 0.866 [0.857, 0.876]，理解准确率为 0.960 [0.955, 0.966]，区间较窄；IP Memory 为 0.725 [0.575, 0.850]，区间宽得多，说明其点估计的不确定性更大。原文把较窄的 PresentQuiz 区间解释为逐论文准确率稳定，这反映抽样波动小；题面覆盖真实讲解的程度与评分模型偏置留待进一步检验，宏平均口径也留待原文说明。

### 移除契约、共享时间记录与一轮局部修订的消融证据

#### 契约与幻灯片质量消融

受控消融表在保持其他模块的前提下移除契约字段，改为用原始文本和上游输出直接提示下游，并与保留 PaperContract 的条件比较。它同时列出质量、词元消耗、时间和平均视频时长，便于把质量收益和计算代价一起看。

| Variant | Similarity↑ Speech | Content | Detail | PresentQuiz Acc.↑ Understand. | Tokens (K) ↓ | Time (min.)↓ | Cost (\$)↓ | Avg. Dur.(s) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w/o Contract | 0.713 | 1.88 | 0.859 | 0.952 | 85 | 26.2 | 1.375 | 281.21 |
| PaperContract | 0.722 | 2.22 | 0.866 | 0.960 | 84 | 18.3 | 1.333 | 239.48 |

表中移除契约后，语音相似度从 0.722 降到 0.713，内容相似度从 2.22 降到 1.88，细节准确率从 0.866 降到 0.859，理解准确率从 0.960 降到 0.952；同时词元数从 84,000 升到 85,000、生成时间从 18.3 分钟升到 26.2 分钟、费用从 1.333 美元升到 1.375 美元、平均视频时长从 239.48 秒升到 281.21 秒。质量四项分别对应语音、内容与两类问答，差异大小各有不同；该消融的方差、显著性或重复次数留待原文报告，当前按单次受控设置报告，各项变化与具体机制的对应关系也需进一步检验。

幻灯片质量方面，原文报告 Gemini Flash 版在 PPTEval 的内容、设计和连贯性三项得到 4.80/4.74/4.91，均为三项最高；原文报告 GPT-4.1 搭配 Python-ppt 的变体仍达 0.722 语音相似度与 0.864/0.960 的细节与理解准确率，Qwen2.5 版的语音相似度为 0.727，略高于 Gemini Flash 版的 0.722，其 PresentArena 与 IP Memory 等指标留待评测。问答引导修订把设计分从 4.71 提升到 4.74，内容仍为 4.80、连贯性仍为 4.91，作者据此认为它主要修复视觉实现错误。这里的“主要” 属于模式解释，错误类型的人工分类统计留待补充。

#### 时间记录与局部修订代价

去掉共享时间记录的简化版本，生成时间从 18.3 分钟增到 25.9 分钟，词元消耗和应用程序编程接口（API）费用大致相同；作者报告单一强制对齐与共享记录使生成时间降低 29.3%。这个比较支持复用中间时间记录减少重复对齐的解释；证据限于时间指标，组间硬件占用、并发与多次运行方差留待原文列出。

一轮局部修订由 PresentQuiz 错题转成编辑提示，细节准确率从 0.866 升到 0.926，理解准确率从 0.960 升到 0.976，语音相似度保持 0.729；该轮消耗 24,000 个词元、8.6 分钟和 0.274 美元，约为全量运行的 29% 词元、47% 时间和 21% 费用。编辑提示来自现有失败题，因此属于分布内修复；用户指令留出评测的泛化成绩留待未来评测，原文已将留出用户指令列为未来工作。多数修订时间落在文本转语音与对齐，作者据此认为费用随差异大小增长；跨差异规模的曲线证据留待补充。

按原文数值复算，24,000 ÷ 84,000 ≈ 28.57%，8.6 ÷ 18.3 ≈ 46.99%，0.274 ÷ 1.333 ≈ 20.56%，与原文取整后的 29%、47%、21% 一致。这个复算说明算术口径自洽；单轮模拟、失败题来源与多次运行分布的约束仍适用。若一次编辑同时改动契约字段、旁白时长与全局顺序，失效闭包会扩大，上述比例随编辑范围变化。

### 证据边界、复现门槛和工程选型

把证据放在一起，PaperContract 的强项是减少跨阶段重复解释，并把局部编辑变成字段级依赖传播；主结果在自动 PresentArena、PresentQuiz 与 IP Memory 上优于论文列出的机器生成基线，人工均分也略高。当前强证据主要来自自动视频语言模型评分、系统运行记录和由失败题驱动的修订模拟。人工评分来自 7 名标注者和 30 组抽样，区间与一致性留待报告；3.93 与 3.84 的差值适合表述为样本内均分差异，统计显著性留待检验。

尚待回答的实现与评测细节包括：阈值的精确比较符号与等号边界、重试预算、行动分数并列时的动作、缓存哈希与失效实现、音频采样率与帧率、码率、前瞻窗口、实时率（RTF）、首字延迟（TTFA）、生成温度、采样步数、生成分布与多次运行方差。渲染器与评审器使用同一 Gemini Flash 时的自评偏置，以及问答评审与人工判断的一致性，也留待检验。上述门槛关系到读者复核音频时间精度、流式实时性与生产环境成本的程度。

复现条件分三点看。第一，作者代码仓库当前可访问，公开说明覆盖安装与推理，完整度有限；第二，模型权重、说话人参考、说话人图像与评测数据的下载情况留待原文说明；第三，完整流程同时依赖 GPT-4.1、Gemini-3.1-Flash-Image-Preview 或 Qwen2.5 等模型调用和本地 2 块 NVIDIA A100-80 GB GPU。仓库地址为 <https://github.com/bjzgcai/PaperContract>。

工程选型上，若修改主要落在单页文字或图片且依赖图清晰，按差异失效比重跑整片更省时；若编辑改变旁白时长、文档元数据或整体顺序，全局时间线及其后代仍会扩散失效，节省比例会收缩。上线前应在独立用户指令、多种论文版式与多轮编辑上比较局部修订和全量重算，并同时记录人工主观质量、音频时间误差和真实接口费用。原文目前支持的是存在一套可追踪的共享状态和能报告成本收益的局部修订机制；所有编辑的节省比例与全部指标的胜出结论仍需进一步验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧率或帧长与步长、码率、前瞻窗口、首字延迟与实时率（RTF）；只说明每个演示单元的旁白合成一次，再经一次强制对齐产生逐词起始和结束时间，并由全局偏移量驱动字幕、光标与数字人。没有神经编解码码本或特征维度数据，不能据常见配置补值。
- **训练与评测数据**：原文未报告模型训练阶段或离线训练数据；评测使用 Paper2Video，配对了 100 篇同行评审会议论文与作者录制视频，并排除 1 篇不符合科研论文格式的教程论文。实际划分、逐篇题目数、随机种子与重复次数未披露。
- **算力与训练耗时**：本地模块在 2 块 NVIDIA A100-80 GB GPU 上运行；GPT-4.1 与 Gemini-3.1-Flash-Image-Preview 通过外部接口调用，另有 Qwen2.5 搭配 Python-ppt 的变体。训练步数、训练时长和模型总参数量未披露。
- **核心超参数与配置**：问答门控的内容分阈值为 10、风格分阈值为 8，行动评分器学习率 0.08，奖励按内容与风格相对阈值的归一化差值平均，更新称带截断梯度；比较符是否取等、并列动作取舍、重试预算、优化器、批大小、层数或维度、温度与采样步数均未披露。
- **推理速度与部署开销**：PaperContract（GPT-4.1 与 Gemini Flash）的生成运行报告为 84,000 个词元、18.3 分钟、1.333 美元，平均视频时长 239.48 秒；一轮由错题驱动的局部修订报告为 24,000 个词元、8.6 分钟、0.274 美元，相当于全量的 29%、47% 与 21%。RTF、首字延迟、吞吐与显存未披露。
- **开源产物与协议状态**：作者代码仓库当前可访问（<https://github.com/bjzgcai/PaperContract>），公开说明文件覆盖安装与推理但完整度有限；模型权重、评测数据、说话人参考与演示是否提供下载，原文均未说明。完整系统还需外部模型接口和 2 块 NVIDIA A100-80 GB GPU，不能据此认定可直接一键运行。
- **附录与补充材料要点**：所给材料未见附录；正文给出的消融、成本、人工评分与置信区间并不等同于完整复现实验，采样率、实时率、训练细节和留出编辑指令评测均未提供。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.30112v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：给出持久契约、字段级依赖图、稳定标识与依赖闭包失效机制，并把局部修订映射为可追踪的结构差异。

- 核心优势：在 Paper2Video 上相对 PaperTalk 将 PresentArena 从 17.0% 提高到 43.0%、IP Memory 从 50.0% 提高到 72.5%，契约消融亦支持内容一致性提升。

- 核心优势：报告共享时间记录消融、QA 精修消融、95% bootstrap 区间及修订成本，形成较完整的系统级证据链。

- 主要短板：PresentArena 43.0% 仍低于 HumanMade 的 50.0%，IP Memory 区间较宽，不能宣称整体优于人工演示。

- 主要短板：局部修订仅由 PresentQuiz 错题构造且属分布内恢复，缺少留出用户指令验证及同类基线局部编辑对照。

- 主要短板：人工盲评仅 7 人、30 组且未报告显著性、置信区间或一致性，并缺少旁白、字幕和说话人头像的独立主观听测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-21 音频研究日报](/audio-research-portal/posts/2026-12-21/)
