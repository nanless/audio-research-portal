---
title: "Predicting Sight and Sound for Audio-Visual Perception, World Modeling and Intuitive Physics"
date: 2026-12-01
draft: false
tags: [视听导航, 声音关系与推理, 音频分类, 自监督学习, 基准测试]
categories: [论文速递]
description: "针对双流分离与片段级目标丢失时间对齐的问题, 单编码器 JEP-AV 以原型损失在记号与 500 ms 块上预测教师分配, 在音频分类与声音定位上领先并支撑 AVJ-WM 远期导航, 代价是单声道确定性预测与仿真评估且物理推理仍远低于人类."
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.37579"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "共享时间轴上的视听联合预测与跨模态物理导航"
paper_digest_original_title: "Predicting Sight and Sound for Audio-Visual Perception, World Modeling and Intuitive Physics"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.37579v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.37579v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.37579v1.pdf"
paper_digest_primary_task: "视听导航"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-visual-navigation","label":"视听导航"},{"facet":"task","id":"task.sound-reasoning","label":"声音关系与推理"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "自监督学习"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对双流分离与片段级目标丢失时间对齐的问题, 单编码器 JEP-AV 以原型损失在记号与 500 ms 块上预测教师分配, 在音频分类与声音定位上领先并支撑 AVJ-WM 远期导航, 代价是单声道确定性预测与仿真评估且物理推理仍远低于人类."
paper_digest_reader_sections: [{"heading":"视听共享时间轴为何需要联合编码与双流必解基准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单编码器加双层目标构成 JEP-AV 总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"原型损失以分布匹配替代逐点回归","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"块状态压缩与因果预测支撑多秒规划","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结编码器在分类与定位上领先而检索存在短板","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时间对齐大幅领先而物理属性与远期规划仍艰难","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"单声道确定性与仿真评估框定结论适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meta Superintelligence Labs"],"name":"Angel Villar-Corrales"},{"affiliations":["Meta Superintelligence Labs"],"name":"Phillip Rust"},{"affiliations":["Meta Superintelligence Labs","Hebrew University of Jerusalem"],"name":"Or Tal"},{"affiliations":["New York University"],"name":"Revant Teotia"},{"affiliations":["Meta Superintelligence Labs"],"name":"Dongyan Lin"},{"affiliations":["University of Copenhagen"],"name":"Jiaang Li"},{"affiliations":["Meta Superintelligence Labs"],"name":"Mahi Luthra"},{"affiliations":["Meta Superintelligence Labs"],"name":"Yosuke Higuchi"},{"affiliations":["Meta Superintelligence Labs"],"name":"Jiayi Shen"},{"affiliations":["Meta Superintelligence Labs","Université Paris Dauphine-PSL"],"name":"Tom Fizycki"},{"affiliations":["Meta Superintelligence Labs"],"name":"Charles-Éric Saint-James"},{"affiliations":["Meta Superintelligence Labs"],"name":"Surya Parimi"},{"affiliations":["Doctolib"],"name":"Balázs Kégl"},{"affiliations":["Meta Superintelligence Labs","École des hautes études en sciences sociales"],"name":"Emmanuel Dupoux"},{"affiliations":["Meta Superintelligence Labs"],"name":"Juan Pino"}]
paper_digest_abstract_sha256: "62959bb5e9501eecde1a1ce750285d748f5416a16e5b1a768a76a2ddd4450493"
paper_digest_sidecars: {"citation.bib":{"sha256":"198e504311c31bb994ee96563d928469c9ec45a923807304d0a6b5e08b4ede9d","url":"/audio-research-portal/client/papers/2026-12-01/2611-37579/citation.bib"},"citation.json":{"sha256":"fb4aa64aceebe491c004e716f81d498a1ac455a6ca338748944bcf97483e9e1e","url":"/audio-research-portal/client/papers/2026-12-01/2611-37579/citation.json"},"citation.ris":{"sha256":"7a80b44b632491f5e049a1b385d0b14119f6f05a2547c74f7555b5b2117ce342","url":"/audio-research-portal/client/papers/2026-12-01/2611-37579/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2c97498f9baebef48194aafe671e62a46a2c3f3a5f067fa5a3586c52ecb90b1d","url":"/audio-research-portal/client/papers/2026-12-01/2611-37579/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "88f26d2493341354ce7d49029966cb0509ea8c83af5a4a60b2e7481d9d33a780"
paper_digest_api_reader_plan_sha256: "d78b0905f5d8e0b81818726460848884af3889533fb3e596c3b58782eab22a6c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "196951fcd96b78d5d63cfb9d63911671a1fe9b965cd6929fe6bf73a46ae0cbd5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "64a75367345908f1c61f6d6710544d0f6a3a955d52240755ec1441654978dd3e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ebcf57ffe251738e9be95f4d164d4942bda9b7b8f7836139ceb1340204cfa8dc"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b19fec6dd7bd1e40fd6977fdd9ba359c821f29b1bb0c4e72e7431f020bbbbb6a"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 共享时间轴上的视听联合预测与跨模态物理导航

> 英文题目：*[Predicting Sight and Sound for Audio-Visual Perception, World Modeling and Intuitive Physics](https://arxiv.org/abs/2611.37579v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声引导导航](/audio-research-portal/papers/?concept=task.audio-navigation) → [视听导航](/audio-research-portal/papers/?concept=task.audio-visual-navigation)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [声音关系与推理](/audio-research-portal/papers/?concept=task.sound-reasoning)；[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.7/10 | 技术严谨 7.4/10 | 实验充分 8.5/10 | 清晰度 6.5/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Angel Villar-Corrales：Meta Superintelligence Labs
- Phillip Rust：Meta Superintelligence Labs
- Or Tal：Meta Superintelligence Labs；Hebrew University of Jerusalem
- Revant Teotia：New York University
- Dongyan Lin：Meta Superintelligence Labs
- Jiaang Li：University of Copenhagen
- Mahi Luthra：Meta Superintelligence Labs
- Yosuke Higuchi：Meta Superintelligence Labs
- Jiayi Shen：Meta Superintelligence Labs
- Tom Fizycki：Meta Superintelligence Labs；Université Paris Dauphine-PSL
- Charles-Éric Saint-James：Meta Superintelligence Labs
- Surya Parimi：Meta Superintelligence Labs
- Balázs Kégl：Doctolib
- Emmanuel Dupoux：Meta Superintelligence Labs；École des hautes études en sciences sociales
- Juan Pino：Meta Superintelligence Labs

## 📌 核心摘要

**问题与瓶颈：** 现有音视频自监督学习多用独立编码器分别处理视频与音频，仅在片段级对齐单个嵌入，无法对齐具体时刻发生的事件。音频常被固定为语谱图表示，时间频率分辨率在输入阶段即被锁定，难以与视频帧共享时间轴。视频世界模型多为纯视觉，无法利用被遮挡事件、方向与距离等声音线索，而直觉物理与导航评测多为纯视觉或依赖生成与问答，缺少必须联合双流才能求解的检验。上述割裂使跨模态时间关联与物理理解缺少可训练表示与可评测任务。

**核心思路与方法架构：** 与最接近的 M-JEPA 相比，JEP-AV 保留单编码器思想，实质增量是将语谱图改为原始波形、引入多模态旋转位置编码共享时间轴、并以 500 ms 密集块目标与原型分布预测替代片段级特征回归。4 s 输入对应 4 fps 采样下的 16 帧 224 px 视频与 16 kHz 单声道波形，波形经步进卷积分词得到每 20 ms 一个音频词元，视频按管状块切分后与音频词元置于同一 20 ms 步进时间轴。学生编码器对掩蔽后输入编码，指数滑动平均教师编码器编码完整片段，词元级变换器预测器处理模态内掩蔽位置，块级多层感知机对每 500 ms 内可见词元池化后预测另一模态教师表示。每个 0.5 s 块含 196 个视频词元与 25 个音频词元，经音视频结合器压缩为 64 个潜变量，冻结编码器输出的因果变换器预测下一块双流词元并经自身反馈展开多步，残差动作适配器以零初始化接入实现无动作预训练到有动作微调的过渡，规划时对候选动作序列 rollout 末端与目标的距离评分。

**关键实验与核心代价：** 在 AudioSet-20K 联合音频视频输入的平均精度均值上，JEP-AV-L 为 45.6% 高于同规模 M-JEPA-L 的 43.8%，FSD50K 上为 68.0% 高于 64.3%，ESC-50 上为 97.3% 高于 96.5%。在 ADE20K-Sounds 声音提示分割的平均精度均值上，JEP-AV-B 为 44.1% 高于专用基线 DenseAV 的 37.1%。在 AVNav-Bench 9 s 前终点目标单次规划中，图像终点成功率为 AVJ-WM 的 39.6% 高于扩散世界模型至多 26.9%，声音终点为 19.1% 高于至多 5.0%，而 2 s 近距离目标各模型均在 92.0% 以上且差距收窄。在 IntPhys-X 无上下文场景平均准确率上，JEP-AV 为 65.5% 与 Gemini-4 Argon 的 65.3% 持平，但各场景最优模型仍低于人类无上下文平均 94.8% 与上下文平均 86.5% 及 84% 至 99% 区间 20 个百分点以上。本文无感知质量主观平均意见分听测或 UTMOS 与 DNSMOS 等神经代理指标，人类参考为双选准确率而非质量打分。主要收益来自原型损失与块级目标的组合消融，单独波形或单独块级回归均退化，最显著代价是确定性单步预测与多步 rollout 规划的计算开销及远距离跨房间目标仍接近失败。

**适用边界与深读导览：** 结论在单声道音频、仿真室内行走与冻结编码器条件下成立，未覆盖立体声与双耳空间线索、真实机器人部署、移动声源与多目标组合任务。定位场景与 3-Cups 顺序 rollout 等需精细空间或时序推理的任务仍接近机遇水平，远距离跨房间目标的代价函数在 4 m 外趋于平坦。深读时可对照第 3 节原型目标公式与第 4 节世界模型 rollout 设计查阅第 6 节主表与附录 D、G、H、I、J 中的消融、语音泛化、人类评测与规划耗时分析。

## 🔗 开源与复现资源

- 论文首页资源：<https://github.com/facebookresearch/jep-av> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/facebookresearch/MJEPA> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/facebookresearch/vjepa2> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视听共享时间轴为何需要联合编码与双流必解基准

人类感知天然多模态，婴儿依声光联合事件定向，成人语音受唇形影响，声音指引注视与行走，2 流在同一时间轴上互为监督。现有自监督仅利用其一部分，图像视频自监督丢弃音频轨道，视听自监督多用独立编码器，频谱前端固定时频分辨率，片段级目标池化整段内容，只保留发生何事而丢失何时发生，这使时间对齐与物理因果难以习得。

输入定义为 4 秒片段，含 16 帧 224 px 视频与 16 kHz 单声道波形，输出为冻结编码器特征，供分类分割检索与世界模型规划使用。独立编码器使 2 流仅在池化后交互，频谱分块预设窗口形状，片段均值抹平 500 ms 级对齐，跨模态预测退为片段均值回归，难以捕捉计数同步与材质因果，亟需共享时间轴的联合编码与双流必解基准。冻结编码器输出最后一层归一化记号，后续分类分割检索与规划均在其上进行，探针训练时编码器参数保持不变，仅训练轻量探针。

两大缺口相互锁定，编码器若只在片段层对齐，基准若允许单流解答，则时间因果无从评估。新工作以单变换器同时处理视频记号与波形记号，在 20 ms 网格上对齐，再以必须双流融合的任务倒逼表征，使何事与何时在同一损失中学习，世界模型也因此能沿时间展开预测。

为看清新基准如何做到单流无解，下图概括 IntPhys-X 两大类共 8 个场景的查询与选项组织。左侧无上下文匹配划分时间事件物理属性与空间线索，右侧上下文推理安排灯音绑定随机游走与杯子推演递进，查询与选项分处 2 模态，仅同源者匹配，任何仅看画面或仅听声音的策略都无法稳定胜出。

![原论文 Figure 4：Illustration of all IntPhys-X scenarios.](/audio-research-portal/images/papers/2611.37579/figure-4-302f7a413b75a7aa.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 4）

*论文图 4：IntPhys-X 无上下文匹配与上下文推理场景划分, 含时间物理空间与三类绑定任务（原论文 Figure 4）。*

图中左侧查询为单模态静音视频或音频，选项为另一模态两候选，仅同源者匹配。时间事件考验数量与同步，物理属性考验尺寸材质，空间考验声源位置。右侧上下文先建立声音与动作的任意绑定，再以纯音频延续查询终态，其中杯子交换顺序不可交换，必须完整推演，任何单流捷径均无法超越偶然。评估时表征模型比较查询与选项的相似度，世界模型比较给定条件后的预测误差，多模态大模型作答单选题，所有方法仅在 100 例开发集上校准，评估集保持未见。

### 单编码器加双层目标构成 JEP-AV 总体流程

与最近既有基线 M-JEPA 相比，保留单变换器同时编码视频音频或两者，替换频谱输入为原始波形，替换逐记号与片段均值的最小绝对值回归为原型分配预测。跨模态目标从片段均值细化为每 500 ms 时间对齐块，并引入注意池化变体，在共享时间轴上同时学习何事与何时，这是实质增量所在。

信号规格上，预训练用 AudioSet-2M 中 1.81M 可用片段，每段取 4 秒，含 16 帧 4 fps 视频与 16 kHz 单声道波形。视频切分为 2×16×16 管，音频经卷积前端每 20 ms 产生一个记号，4 秒共 200 个音频记号，8 个 500 ms 块构成对齐网格。编码器分 ViT-B 86M 与 ViT-L 304M 两种规模，均用旋转位置编码区分时间与空间。位置编码采用多模态旋转位置编码，每个注意力头一半旋转维度分配给时间，高度与宽度各占 1/4，视频单用三维旋转位置编码。

掩码策略延续视频自监督做法，视频按空间块扩展至时间，音频按重叠时段遮挡，学生仅见可见记号，教师见全部记号并以滑动平均更新。记号级三项分管模态内预测，块级四项分管跨模态预测，方向覆盖音频到视频视频到音频以及联合到单模态，避免单向信息不足导致的竞争。

为跟踪遮罩输入如何变为原型目标，下图展示学生编码器见可见记号教师见全部记号的双路结构。沿底部波形与视频到学生教师的箭头看数据分叉，再看中部记号级预测器与顶部块级预测器的汇合，注意跨模态四项与模态内三项的标注位置，块池化与单层感知器的分工由此呈现。

![原论文 Figure 2：Overview of JEP-AV. The student predicts EMA teacher targets from masked inputs: per token within…](/audio-research-portal/images/papers/2611.37579/figure-2-b9c532ca54ca33f0.png)

*论文图 2：学生见可见记号教师见全部记号, 记号级与 500 ms 块级双路原型预测流程（原论文 Figure 2）。*

图中底部掩码只保留可见记号送入学生，教师由指数滑动平均更新并见全部记号。中部记号级预测器处理遮罩位置查询，顶部块池化先将每 500 ms 记号压缩再经单层感知器预测另一模态。两层均以原型损失度量学生与教师分配差异，右侧教师块池化为学生池化的滑动平均副本，预测器权重在三项记号任务间共享。

### 原型损失以分布匹配替代逐点回归

计算目标是将学生预测映射为教师原型分配。关键符号含学生特征 z 上标 s 与教师特征 z 上标 t ，原型矩阵 C 为 K×D 可学习参数，音视频码本取 4,096 ，共享跨模态码本取 1,024 ，批量归一化 BN 按原型维度标准化，温度 τ 下标 s 取 1 ，τ 下标 t 取 1 / 6 ，σ 为归一化指数函数，sg 为停止梯度。投影前对教师目标与学生预测施加无仿射层归一化，每个原型向量约束为单位范数，同一原型矩阵同时投影学生与教师记号，再经非仿射批量归一化与温度缩放归一化指数。

\[\mathbf{q}^{s}_{i}=\sigma(\operatorname{BN}(\mathbf{C}\mathbf{z}^{s}_{i})/\tau_{s}),\;\;\mathbf{q}^{t}_{i}=\sigma(\operatorname{BN}(\mathbf{C}\operatorname{sg}(\mathbf{z}^{t}_{i}))/\tau_{t}),\]

直觉是原型代表可复用视听事件，归一化指数将内积转为概率，教师温度更低使分配更尖锐，批量归一化防止某原型恒占优。若温度趋于零则独热，趋于无穷则均匀，前者梯度稀疏后者监督模糊。该分配经下一式与学生比较，驱动编码器保留可预测细节而非像素重建，编码器只经分配匹配更新，码本则另受熵项约束。

\[\mathcal{L}_{\mathrm{KL}}=\frac{1}{|\mathcal{I}|}\sum_{i\in\mathcal{I}}\mathrm{KL}\big(\operatorname{sg}(\mathbf{q}^{t}_{i})\,\|\,\mathbf{q}^{s}_{i}\big).\]

该式为集合平均的相对熵，教师停止梯度仅学生更新。直觉是分布匹配允许一对多未来，而最小绝对值回归被迫取均值。若学生完全复制教师则损失为零，若均匀猜测则损失恒高。为防坍缩到单一原型，下式引入双熵正则，分别作用于教师分配的尖锐性与均匀性，共同最大化条目与原型互信息。

\[\mathcal{L}_{\mathrm{proto}}=\mathcal{L}_{\mathrm{KL}}+\lambda_{\mathrm{H}}\,\mathcal{L}_{\mathrm{H}}+\lambda_{\mathrm{ME}}\,\mathcal{L}_{\mathrm{ME}}\,.\]

该式以权重 λ 下标 H 取 0.5 约束条件熵使每个分配尖锐，以权重 λ 下标 ME 取 10 最大化均值熵鼓励原型均匀使用，两者仅更新码本，编码器只经相对熵项更新。若去掉均匀项则仅用 2.3% 原型，若去掉尖锐项则最大概率仅 0.023 ，均损失 4.2 至 6.2 点平均精度。七项等权求和构成总损失，含三项模态内与四项跨模态。

### 块状态压缩与因果预测支撑多秒规划

#### 分块编码与状态压缩

例如取 1 秒片段，其含 16,000 个波形采样点与 4 帧视频，音频每 20 ms 产生一个记号，视频每 2 帧合成一个时间片。冻结编码器为每个 0.5 秒块补充前 1.5 秒视频与 0.5 秒音频作为上下文，既保留运动所需的历史，又避免整段 4 秒双向特征无法因果复用。每块保留 196 个视频记号与 25 个音频记号，共 221 个。学习型组合模块将 221 个记号压缩为 64 个潜状态，缺失模态以学习记号补齐，一致性项引导单模态状态向双模态状态靠拢，使声音缺失时仍能推断另一流。

\[\mathcal{L}_{\mathrm{pred}}=\sum_{t=1}^{T}\Big[\ell\big(\mathbf{\hat{e}}^{v}_{t+1},\mathbf{e}^{v}_{t+1}\big)+\ell\big(\mathbf{\hat{e}}^{a}_{t+1},\mathbf{e}^{a}_{t+1}\big)\Big],\]

该式对未来块逐流求和，ℓ 为层归一化后平均绝对误差与余弦距离之均值，上标 v 与 a 区分视频与音频，上标帽表示预测，无帽表示教师真值。其动机是在抽象特征而非像素上回归，兼顾幅度接近与方向一致。若预测直接复制上一块，则增益为零，若完全命中，则损失为零。训练时以前块真值作为输入，测试时将自身预测经组合模块回灌，实现多步自回归推演，每步一次前向并重用历史缓存。

#### 因果预测与辅助约束

预测器在块内双向注意，在块间只看历史块，并加入时间与空间旋转位置信息，最长支持 64 秒即 128 块，在长教学视频与自我中心视频上学习远距离依赖，在 10 秒短片段上学习密集视听对应。读出模块以交叉注意将 64 个潜状态映射回 221 个目标记号，每个目标记号对应一个学习查询，视频与音频各经一条线性投影输出。冻结 ViT-L 编码器配 629.7M 参数预测器与 39.4M 参数组合模块，基座版为 ViT-B 编码器配 85.1M 参数预测器。查询键归一化使长程展开中的注意分数保持稳定，目标为冻结编码器下一块记号并经停止梯度处理。

编码窗口的折中经过预实验验证，逐块独立编码丢失运动上下文，整段 4 秒编码又无法逐块因果推进。当前取 2 秒视频窗与 1 秒音频窗结尾对齐到当前块，视频与音频分两次通过编码器，使一流缺失时另一流记号保持不变。组合模块先将记号投影到预测器宽度并加入位置与音频类型信息，每个潜状态从 64 个等分窗的均值出发，视频占 56 窗，音频占 7 窗，另有 1 窗跨 2 流，再经两层变换器融合。这种设计使序列长度大幅缩短，规划时评估多条数秒候选轨迹仍可负担。

为抑制多步推演的误差累积，训练加入对自身预测回灌 1 秒至 8 秒的附加损失，最大回灌长度在前 500 步内逐步放开。仅训练时使用的远期预测头从当前块一步直接预测 2 块、4 块、8 块与 16 块后的自身输出，使远距离预测可用一次前向完成。为保持压缩状态的信息量，方差项与去相关项使每维活跃且互不冗余，重建项从池化投影恢复随机抽取的视频记号与全部音频记号。一致性项比较仅见视频、仅听音频与双模态齐备时的状态，并对一半片段隐藏音频输入仍要求预测音频。

#### 动作适配与规划执行

训练分三阶段衔接，首阶段完成视听联合编码，次阶段在约 100,000 小时无动作视频上预训练无动作预测器，涵盖 64 秒长窗教学视频与自我中心视频以及 10 秒短片段，来源包括教学视频、自我中心采集、声音事件与动作片段，长窗占比超过 80%。动作适配只在每个因果块后插入零初始化残差小网络，将隐状态与动作映射后叠加回主干，训练起点即为无动作模型。第三阶段冻结编码器与组合模块，仅微调预测器、适配模块与读出，在导航训练房屋的 9,702 条带动作行走上学习，仿真器交互仅用于强化学习对照，世界模型自身只用固定行走。

规划时对候选动作序列展开数秒并以 ℓ 比较末端预测与目标，声音目标对左右耳分别编码预测并同时比较，离线按固定候选池排序，闭环在仿真器中每秒重新规划并执行，目标包括 2 秒、4 秒与 6 秒图像目标以及 9 秒后的终点图像与声音目标。扩散对照在同一冻结特征上训练，每想象一步需 8 次去噪，在高维特征空间代价更高。单次 2 秒闭环规划在单卡上自回归基座版约 6.7 秒，完整版约 14.2 秒，而扩散模型约 22.6 秒至 2,203 秒。远距离终点目标上自回归模型的离线成功率明显占优，体现一步一次前向与误差控制的综合收益。

长历史的作用在重返场景时显现，见过场景可使下一块视频预测误差降低约 3.5 个百分点，约相当于后期训练四分之三的收益，而仅见于近 10 秒的视角几乎无增益。更早仅用 10 秒窗训练的对照一旦场景离开历史便失去该收益，表明 64 秒上下文确实被利用。跨模态推理的瓶颈不在记忆长度，而在绑定保持，模型能利用上下文改变选择，却难以在声音延续时维持光色、移动与杯子交换的对应，这是后续需要联合训练编码器与世界模型的原因之一。

### 冻结编码器在分类与定位上领先而检索存在短板

评测冻结指数滑动平均教师最后一层，仅训练注意力探针。AudioSet-20K 用 20,700 个训练片段与 19,000 个测试片段，共 527 个类别，音频用 10 秒全长波形，视频用 3 段 16 帧片段拼接，联合输入用对齐 4 秒窗。多标签任务用二元交叉熵报 mAP ，单标签任务用交叉熵报 top-1 准确率，2 个随机种子平均，无人工听测，均为自动指标，与人类感知仍有差距。探针由三层自注意块与一层交叉注意块加线性分类器构成，仅训练探针而编码器冻结，2 个随机种子平均后按音频与视频套件分别挑选检查点。

下表精简自原文 Table 1(a) 音频与视听事件分类，列为方法与三输入 mAP 及跨数据集迁移，行选 M-JEPA 与 JEP-AV 在 ViT-B 与 ViT-L 的对应结果。可直接比较原型损失与共享时间轴的增益，表头单位与数据格保持一致，先看音频列再看联合列与迁移列的排序，虚线分隔更大数据量视频基线。

| Method | AS-20K A | AS-20K V | AS-20K A-V | FSD mAP | ESC Acc. |
| --- | --- | --- | --- | --- | --- |
| M-JEPA [181] | 38.8 | 21.8 | 41.3 | 62.3 | 95.8 |
| JEP-AV | 40.1 | 22.9 | 43.2 | 66.4 | 96.7 |
| + ProtoLoss | 40.5 | 26.2 | 44.7 | 64.7 | 96.3 |
| JEP-AV | 41.7 | 27.1 | 45.6 | 68.0 | 97.3 |

ViT-B 上 JEP-AV 音频 mAP 为 40.1 ，联合 mAP 为 43.2 ，FSD50K mAP 为 66.4 ，ESC-50 准确率为 96.7% ，同规模 M-JEPA 对应为 38.8 ，41.3 ，62.3 ，95.8% 。ViT-L 上 JEP-AV 音频 mAP 41.7 联合 mAP 45.6 ，M-JEPA 为 40.7 与 43.8 ，注意池化变体音频 mAP 达 42.1 。增益在两规模与跨数据集上一致，但视频单模仍有个别大规模基线占优，且结果为两个种子平均未报告标准差。

下表精简自原文 Table 1(c) 跨模态分割与检索，列为分割 mAP 与双向召回率 R@1 ，行选稠密基线对比编码器与 JEP-AV 大小模型。可检验密集时间监督是否同时改善定位与全局匹配，先看分割列的排序再看检索两列的差异，注意随机检索仅 0.06% 的偶然水平。

| Method | Segm. mAP | Retr. R@1 A→V | Retr. R@1 V→A |
| --- | --- | --- | --- |
| DenseAV [87] | 37.1 | 27.6 | 26.3 |
| CAV-MAE Sync [8] | 22.6 | 27.9 | 35.2 |
| M-JEPA (B) | 35.0 | 25.8 | 27.0 |
| JEP-AV (B) | 44.1 | 24.2 | 22.6 |
| JEP-AV (L) | 42.8 | 31.5 | 30.7 |

JEP-AV-B 分割 mAP 达 44.1% ，较 DenseAV 的 37.1% 与 M-JEPA 的 35.0% 明显领先，JEP-AV-L 为 42.8% ，说明块级跨模态预测有助于声音接地。检索上 JEP-AV-L 音到视频 R@1 31.5% 视频到音频 R@1 30.7% ，低于 M-JEPA-L 的 33.7% 与 33.8% ，更低于 CAV-MAE Sync 视频到音频的 35.2% ，为明确未胜出项。检索随规模单调提升，但双向仍未同时最优，且无人工听测验证定位是否符合人耳判断。

### 时间对齐大幅领先而物理属性与远期规划仍艰难

IntPhys-X 每题为一查询配两选项的二选一，偶然为 50% ，合成每场景 5,000 例真实每场景 1,000 例上下文每场景 2,000 例。表征模型按余弦相似度，多模态大模型按文字提示选字母，世界模型按意外度即条件预测误差降低。所有选择仅在 100 例开发集上校准，人类在 2 fps 5 fps 30 fps 下各约 7,500 人次标注作参考。人类参考在 2 fps 、5 fps 与 30 fps 下分别呈现无上下文条目而音频不变，每场景每方向每帧率约 250 题，每题约 5 人作答，上下文场景仅在 30 fps 下评定，过滤后评分作为上限。

下表精简自原文 Table S16 场景统计，列为场景探测目标跨模态线索干扰选择与合成真实数量，行选计数同步定位与灯音绑定 4 例。可先看数量与同步的时间属性再看定位的双耳线索与上下文绑定的任意性，理解单流无解的构造，注意干扰选择保证仅关键属性不同。

| Scenario | What it probes | Cross-modal cue | Distractor selection | #Synthetic | #Real |
| --- | --- | --- | --- | --- | --- |
| Count | Event numerosity | Number of heard impacts must match the number of seen impacts | Different number of impacts; the shared impacts are in sync | 5,000 | 1,000 |
| Sync | Temporal alignment of individual events | Each impact sound must coincide with the seen contact | Same number of impacts; a single impact out of sync | 5,000 | 1,000 |
| Localization | Position of the sound source | Stereo interaural time and level cues must match the seen position | Impacts in sync; the position of the source is altered | 5,000 | – |
| Simon | In-context light–sound binding | Tones must follow the light–tone mapping set up in the context | A single different action | 2,000 | – |

计数要求听到撞击数与看到撞击数一致，同步要求单次撞击错位可辨，定位依赖立体声时间与强度差，上下文则在 10 秒内任意绑定六动作与声音再延续查询。合成以最小对保证仅关键属性不同，真实以人工录制检验迁移，上下文绑定超出训练分布，需在语境中学习再应用于延续，这正是后续准确率分化的根源。

下表精简自原文 Table 3 跨模态准确率，列为合成与真实的计数同步及上下文灯音绑定，行选人类 30 fps 与 JEP-AV 大小模型及最强多模态大模型与世界模型。先看人类近 99% 的上限再看联合编码在时间事件上的位置，注意偶然附近的置信区间宽度，其半宽合成 1.39 真实 3.10 上下文 2.19 个百分点。

| Model | Synthetic Cnt | Synthetic Sync | Real Cnt | Real Sync | In-context Smn |
| --- | --- | --- | --- | --- | --- |
| 30 fps | 98.7 | 95.0 | 99.3 | 94.5 | 90.3 |
| JEP-AV-B | 71.3 | 78.2 | 76.3 | 76.2 | – |
| JEP-AV-L | 74.2 | 83.7 | 76.9 | 78.4 | – |
| Gemini-4 Argon | 55.8 | 55.2 | 78.2 | 76.2 | 66.1 |
| AVJ-WM | 48.0 | 43.5 | 80.7 | 88.2 | 54.5 |

JEP-AV-L 合成计数 74.2% 合成同步 83.7% ，真实计数 76.9% 真实同步 78.4% ，领先所有表征模型并与 Gemini-4 Argon 的 65.5% 平均持平，自身平均 65.5% 。原文完整 Table 3 本精简表未列出的尺寸材质定位与另两上下文场景均近偶然，定位最高仅 52.6% 而人类达 94.5% ，杯子推演无模型超偶然。导航上 AVJ-WM 离线终点图像 39.6% 声音 19.1% ，较扩散模型至多 26.9% 与 5.0% 领先，但闭环中远目标仍近零，代价是确定性预测与大算力规划。

### 单声道确定性与仿真评估框定结论适用边界

编码与世界模型均处理单声道 16 kHz ，网络视频少有可靠空间音频，故定位依赖的双耳时间与强度差无法学习，这直接解释定位长期偶然。世界模型为确定性点预测，对不确定未来取平均而无似然，编码器双向编码 4 秒而世界模型需块因果，两者未联合训练，长窗记忆与绑定能力受限。

训练数据以无动作视频为主，动作仅经导航微调引入，规划需在潜空间展开多步并打分，算力随 horizon 增长。附录指出 horizon 头可在单次前向完成多秒预测，有望降低规划开销，但当前评测仍用逐步展开。真实房间部署尚未验证，仿真 binaural 渲染与现实仍有差距。

为理解纯视觉物理分数为何虚高，下图展示 IntPhys v1 的拼接伪影。先看左右两行可能与不可能场景在切点处的背景变化，再看右侧拼接检测器与世界模型误差曲线的跳变位置。注意跳变早于物理事件数秒，从而明白重建 v1.1 以像素复制消除噪声切换的必要性。

[![原论文 Figure S5：Figure S5: The IntPhys v1 splice artifact.](https://arxiv.org/html/2611.37579v1/intphys_splice_remake.png)](https://arxiv.org/html/2611.37579v1/intphys_splice_remake.png)

*论文图 9：拼接处背景切换早于物理事件, 检测器与模型误差均在切点跳变（原论文 Figure S5）。*

图中可见切中方块凭空出现又消失，遮挡切中仅渲染噪声切换而屏幕数秒后才倒，检测器仅凭背景均值变化即达 99.8% 配对准确率，世界模型误差亦在切点跳变。重建后 AVJ-WM 在 v1.1 上为 70.8% ，仍领先但远离天花板，而 IntPhys 2 与 InfLevel 固体与重力均在抛硬币区间，说明旧分数主要度量切点敏感而非物理理解。

复现需注意原文给出代码仓库链接，但本次证据将其标为第三方提及而非确认为作者归属可用，故代码权重数据是否可直接运行以原文说明为准，附录另有扩展消融语音与导航细节。工程上若需短窗分类分割可选冻结 JEP-AV 加注意力探针，若需多秒规划需接受自回归展开算力与双耳打分开销，远距离跨房间目标建议辅以探索策略，真实房间部署尚未验证。后续方向包括引入立体声与双耳录音以利用空间线索，将编码器与世界模型联合训练并采用块因果编码，探索随机生成式预测器以给出似然，以及为远距离目标配备探索策略与子目标规划。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道波形, 每 20 ms 一个音频记号, 视频 4 fps 共 16 帧 224 px, 管尺寸 2×16×16, 4 秒 8 个 500 ms 块, 每块 196 视频记号加 25 音频记号压缩为 64 潜状态, 上下文最长 64 秒
- **训练与评测数据**：AudioSet-2M 中 1.81M 可用片段与 VideoMix2M, 评估用 AudioSet-20K 含 527 类, FSD50K, ESC-50, ADE20K-Sounds 106 对, AudioSet 检索 1,718 对, IntPhys-X 合成每场景 5,000 例等, AVNav-Bench 150 HSSD 房子与 9,702 训练漫步
- **算力与训练耗时**：16 卡训练, JEP-AV 270k 步批 448, 世界模型二阶段约 6,400 H200 小时, 基座版约 225 小时, 导航微调约 900 小时与 200 小时
- **核心超参数与配置**：AdamW, 学习率 5.25×10-4 预热 35k 步, 教师动量 0.999 至 0.99995, 学生温度 1 教师温度 1 / 6, 熵权重 0.5 与 10, 预测器 12 层, 码本 4,096 与 1,024
- **推理速度与部署开销**：自回归逐块一次前向并重用缓存, 2 秒闭环单卡约 6.7 秒与 14.2 秒, 扩散基线约 22.6 秒至 2,203 秒, 原文未披露 RTF 与显存峰值
- **开源产物与协议状态**：原文给出代码仓库链接, 本次证据标为第三方提及未确认为作者归属可用, 权重数据演示是否可直接运行以原文说明为准, 附录含实现与评测细节
- **附录与补充材料要点**：附录含扩展相关工作, 实现与消融, 分割检索可视化, 编码器扩展, 语音实验, 世界模型细节与 IntPhys v1.1 修复, IntPhys-X 构建与人类评测, AVNav-Bench 构建与基线

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.37579v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：JEP-AV-L在AudioSet联合45.6%与FSD50K68.0%及ESC-5097.3%均居同表最高并附原型消融对照。

- 核心优势：单编码器波形共享时间轴与500ms块原型分布预测给出完整公式与掩蔽设计支撑。

- 核心优势：以波形代价与共享轴恢复及块目标与ProtoLoss交互的系统消融证明组合必要性。

- 主要短板：仅处理单声道无法学习耳间线索，定位场景所有模型接近50%机遇水平。

- 主要短板：跨房间中难与难目标至多1.7%与0.3%且代价在4m外趋平，检索R@1低于M-JEPA-L不得称最优。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
