---
title: "Sparsity-Inducing Divergence Losses for Biometric Verification"
date: 2026-12-09
draft: false
description: "论文以非均匀参考测度在阿尔法散度损失中编码概率边距，在相同配方下提升人脸与说话人确认在低误接受率下的通过率，代价是新增散度参数与联合调参及全量二分求根开销，并以精确截断恢复吞吐。"
tags: ["形式化分析", "高效推理", "语音", "说话人验证"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以参考测度编码边距的稀疏散度损失用于生物特征确认"
paper_digest_original_title: "Sparsity-Inducing Divergence Losses for Biometric Verification"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5481"
paper_digest_workbench_source_sha256: "3e81bcddf6c76143047a42b5fd04e8133d27d98f4dc6e768f0337aacc8e55201"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/5481"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10917.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "说话人验证"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以非均匀参考测度在阿尔法散度损失中编码概率边距，在相同配方下提升人脸与说话人确认在低误接受率下的通过率，代价是新增散度参数与联合调参及全量二分求根开销，并以精确截断恢复吞吐。"
paper_digest_reader_sections: [{"heading":"开放集确认为何在低误接受率下需要更强判别力","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从标准交叉熵到散度损失的概率框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"参考测度边距与稀疏后验的精确截断","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"相同配方下的低误接受率收益与文献对照边界","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"参数耦合规律与稀疏加速的实测代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单次训练假设与高安全部署前的复核清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Dimitrios Koutsianos"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ladislav Mosner"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yannis Panagakis"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Themos Stafylakis"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"3137bf072e3a612fe5768734b9271365e4e0b810259b5165c29f11349d8a8d7b","url":"/audio-research-portal/client/papers/2026-12-09/conference-e10378bb499eba13b11f6b78/citation.bib"},"citation.json":{"sha256":"b234d70928040623f043c6bb424b0292eb51e9d185e916727a91d6e25b04fa46","url":"/audio-research-portal/client/papers/2026-12-09/conference-e10378bb499eba13b11f6b78/citation.json"},"citation.ris":{"sha256":"8fa8aab9e7a9ae194b3b5eecf78b6425dc968143e349411dae50a3901c3d9c3d","url":"/audio-research-portal/client/papers/2026-12-09/conference-e10378bb499eba13b11f6b78/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"28f97ab2b2e34aa8a9da6fd7e8fc3c51823505ef6e05c80709aecc34dd7f4d8d","url":"/audio-research-portal/client/papers/2026-12-09/conference-e10378bb499eba13b11f6b78/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5481"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/5481"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10917.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "83a8d8c041a08fbc4c3346881296df73c02dca795a16d369c824217e6dd31e04"
paper_digest_api_reader_plan_sha256: "d018c9069f07ad69fe9011fe5e4d53d48524f7acad40cef2dcde8f38dbd28d4a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b2e3f6e077ba7b10f042256105a5cfc9453523495bda2bdda849747ba7744d9a"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ac168bebb6688fb9a9c9278a97776ca767c7db09d5f1df643c3d00326d3278a1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4c83943252fba01c59b796b31b8f10c6a5074b9f71e99395527ab0b64de987ff"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8cb55729187f9ae07d6916e0423ef0354b197985cbafb2c9dfdd125e54832e4d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.formal-analysis","label":"形式化分析"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speaker-verification","label":"说话人验证"}]
paper_digest_primary_method: "形式化分析"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 以参考测度编码边距的稀疏散度损失用于生物特征确认

> 英文题目：*Sparsity-Inducing Divergence Losses for Biometric Verification*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5481`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5481) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10917.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人验证](/audio-research-portal/papers/?concept=task.speaker-verification)
- **研究方法**：[形式化分析](/audio-research-portal/papers/?concept=method.formal-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.4/10 | 技术严谨 8.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Dimitrios Koutsianos：机构信息未能从会议 PDF 纯文本可靠映射
- Ladislav Mosner：机构信息未能从会议 PDF 纯文本可靠映射
- Yannis Panagakis：机构信息未能从会议 PDF 纯文本可靠映射
- Themos Stafylakis：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 人脸验证以 112 × 112 像素对齐图像为输入并输出身份嵌入向量，说话人验证以语音话语为输入并输出说话人嵌入向量，两者均需在开集条件下以真接受率 (True Acceptance Rate, TAR) 在低误接受率 (False Acceptance Rate, FAR) 下衡量区分能力。主流 CosFace 与 ArcFace 对对数几率 (logit) 施加几何惩罚再送入 Softmax 交叉熵，这种几何修改与概率建模相互脱离且难以推广到稀疏的广义概率映射。α 散度 (α-divergence) 在 α 大于 1 时能产生精确为零的稀疏后验，但标准角间隔与余弦间隔并非为该框架设计，直接套用会破坏其概率解释与稀疏计算优势。

**核心思路与方法架构：** 与最接近的 CosFace 基线相比，Q-Margin 保留缩放余弦相似度作为对数几率输入，而把间隔编码进参考测度 q，即对目标类取 q 下标 y 等于 exp(-s 乘 m)，以压低先验迫使目标对数几率显著高于非目标类，α 趋于 1 时数学上退化为 CosFace。以一条人脸样本为例，ResNet-100 骨干网络输出嵌入向量后与 2M 个身份原型计算余弦相似度向量 c，再经尺度 s 放大得到 θ 等于 s 乘 c，α-softargmax 结合 q 与阈值 τ 星号生成稀疏后验 p，仅约 1,020 个类别保留非零质量，损失对 θ 的梯度为 p 减去独热标签 y 并端到端更新网络与原型，τ 星号仅在按半精度排序后的前 5% 对数几率上用二分法精确求解。该设计直击几何间隔与概率框架脱节的根因并保留稀疏性带来的可扩展性。

**关键实验与核心代价：** 在 WebFace42M 数据集训练并在 IJB-B 与 IJB-C 数据集上以 TAR 在 FAR 等于 10-5 为指标评测时，最优配置 α 等于 1.25、s 等于 35、m 等于 0.2 在 IJB-B 取得 93.67% 且在 IJB-C 取得 96.35%，分别高于同配方 ArcFace 的 92.26% 与 95.70% 以及同配方 CosFace 的 93.15% 与 95.82%，在 IJB-B 与 IJB-C 的 10-4 与 10-5 四列受控比较中均高于 ArcFace、CosFace、EntMax 与 SparseMax。在 VoxCeleb2 开发集训练并在 VoxCeleb1-H 数据集评测时，Q-Margin 在 FAR 等于 10-3 处以 87.91% 高于 ArcFace 的 86.62% 与 CosFace 的 86.68%，在 FAR 等于 10-4 处以 74.60% 高于 EntMax 的 74.37% 与 ArcFace 的 72.08%，但两处最优分属不同 α 与 s 配置。主导收益来自适度间隔，固定 α 等于 1.25 与 s 等于 32 时把 m 从 0.2 增大到 0.5 会使 IJB-B 从 96.30% 变为 96.05% 且 IJB-C 从 97.76% 变为 97.51%，呈现退化，而全量 2M 类求解吞吐为 1466.45 样本每秒，低于 ArcFace 的 2005.13 样本每秒，前 5% 截断后回升至 1900.26 样本每秒，仅保留约 5% 开销且经命题保证精确等价。

**适用边界与深读导览：** 结论成立前提是 WebFace42M 配合 ResNet-100 与 α 等于 1.25 附近及 m 等于 0.2 的适度概率间隔，人脸最优尺度大于说话人最优尺度且多数大模型配置仅单次运行，未覆盖 ResNet-200 更深骨干、自适应质量间隔或人口统计公平性审计等部署场景。欲深究间隔构造与稀疏后验公式可查阅第 3 节的散度定义与命题 1 证明思路，欲核对尺度与间隔耦合可查阅表 2 与表 5 的网格结果，欲核对稀疏加速的实测条件可查阅第 4.4 节的吞吐统计。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/deepinsight/insightface> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/wenet-e2e/wespeaker> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 开放集确认为何在低误接受率下需要更强判别力

人脸与说话人确认属于开放集识别，训练身份与测试身份不重叠，系统需输出可比的嵌入向量并以余弦相似度判定是否为同一人。评测采用在给定误接受率下的通过率，即 TAR 在 FAR 为 10 的负 4 次方与 10 的负 5 次方等严格工作点下的取值，数值越高表示在极少误放行的前提下仍能认出更多正例。实际高安全场景更关心低误接受率区间的性能，而非平均准确率。

已有主流路线以 CosFace 与 ArcFace 为代表，在目标身份的对数几率上做几何修正，前者减去固定余弦边距，后者平移角度后再取余弦，并配合较大的缩放因子与交叉熵损失训练。这类方法把类间分离直接写在相似度数值上，训练稳定且效果显著，但边距与概率建模相互脱离，难以解释为何特定数值能在不同数据规模下持续有效。

另一条路线从信息论出发推广交叉熵损失，以芬切尔杨损失与散度族重写归一化映射与损失函数。其中阿尔法散度提供连续可调的稀疏性，当参数趋于 1 时回到香农熵对应的标准交叉熵，当参数等于 2 时对应可产生精确零值的稀疏映射，中间值如 1.5 则介于两者之间。当参数大于 1 时，过小的对数几率会被截断为零，后验分布自然稀疏，有助于形成更尖锐的决策边界。

本文要解决的核心矛盾是几何边距无法自然迁移到稀疏散度框架，而参考测度这 1 自由度此前仅被用于处理类别不平衡，从未被用于编码边距。作者提出 Q-Margin，把边距写进目标类的先验权重而非对数几率，通过压低目标类的参考测度迫使模型输出更高的目标相似度。在参数趋于 1 的极限情形下该形式回到 CosFace，从而在同一框架内统一几何视角与概率视角，同时保留参数大于 1 时的稀疏优势。

稀疏性同时带来可扩展训练的执行路径。后验中大量类别概率为精确零值，作者仅在排序靠前的对数几率子集上求解归一化常数，并给出命题保证当活跃支撑集落在该子集内时截断计算与全量计算结果一致。实验中活跃类别从未超过约 0.4%，远低于 5% 的保守截断阈值，因而截断是精确而非近似。人脸侧采用残差主干训练 20 轮，说话人侧采用较小主干训练 150 轮并配合边距退火与增广。工作在 WebFace42M 与 VoxCeleb 上验证，并在相同主干与数据配方下对照 ArcFace 与 CosFace，重点考察低误接受率工作点的增益，同时讨论稀疏计算对数百万身份训练开销的缓解作用。

### 从标准交叉熵到散度损失的概率框架

广义框架把归一化看作带正则的优化问题，在概率单纯形上最大化对数几率与分布内积减去散度正则项，其最优值定义广义对数配分函数，对其求梯度即得广义概率映射。损失函数由该最优值加上标签与参考测度之间的散度再减去目标对数几率构成，其中散度项与对数几率无关，不直接贡献梯度。标准交叉熵对应以均匀先验为参考的库尔贝克散度情形。

阿尔法散度是该框架的子类，由特定凸函数生成，参数控制熵的形态与映射的尖锐程度。参数趋于 1 时恢复标准指数型映射，参数增大则映射更集中，大量非目标类的后验被置零。直觉是缩放因子与散度参数沿同一尖锐轴起作用，同时增大两者会使优化不稳定，因此最优缩放因子随参数增大而减小，需要联合调节而非独立搜索。

端到端数据流以人脸为例，人脸图像经对齐缩放到 112 × 112 像素，送入 ResNet-100 得到嵌入向量，与超过 2,000,000 个身份中心计算余弦相似度向量，再乘以缩放因子得到对数几率向量。说话人分支以 VoxCeleb2 语音经噪声与混响增强后送入 ResNet-34 得到说话人嵌入，同样与 5,994 个说话人中心计算相似度。两条分支随后共用同一散度损失，只是缩放因子与边距的搜索范围因身份规模不同而不同。

训练时损失对对数几率的梯度等于后验概率减去独热标签，模型通过抬高目标相似度或压低竞争类相似度减小梯度。推理阶段以嵌入间余弦分数排序并在不同阈值下统计误接受率与漏检率，绘制检测误差权衡曲线并读取低误接受率下的通过率。原文未披露语音采样率与帧移等信号细节，因此无法给出以 1 秒为单位的逐帧张量形状，只能说明身份维度从数千到数百万量级的变化。

### 参考测度边距与稀疏后验的精确截断

Q-Margin 的实质增量是把边距从对数几率搬到参考测度。对于真值标签为目标类的样本，参考测度在目标位置取指数衰减值，其余位置保持为 1，衰减强度由缩放因子与边距乘积决定。压低目标先验等价于提高学习目标的严格程度，模型必须输出明显更大的目标对数几率才能补偿，从而在概率意义上形成间隔。当散度参数趋于 1 时，该构造退化为 CosFace，这是连接几何边距与概率边距的关键特例。

后验概率的直觉可从阈值截断理解，每类的后验正比于参考测度乘以经线性变换后的截断幂函数。当某类对数几率相对归一化阈值过低时，方括号内为负并被取零，概率恰为零而非极小值。参考测度在此既缩放非零概率的幅度，也通过目标位置的压低改变阈值位置。极端情形下参数过大或缩放因子过大都会使分布过度集中，只剩极少数类别保留质量，训练易震荡。

归一化阈值需经迭代二分求根得到，方程要求加权后的共轭导数之和等于 1，搜索区间由最大对数几率与凸函数导数确定。与标准柔性最大值的闭式指数计算不同，该迭代在数百万类别上逐样本执行会成为瓶颈。原文在 WebFace42M 上实测全量求根吞吐明显低于基线，说明稀疏性若不用于加速则反而带来额外代价。

作者利用稀疏性做精确而非近似的加速，先以半精度排序取出前 5% 的对数几率，仅在其上求解阈值。命题指出若全部正概率支撑集包含于前 K 个最大对数几率集合，则子集求解与全量求解给出相同阈值与后验。实测最大非零数为 7,976，约占 2,000,000 类的 0.4%，平均仅 1,020 个，远小于 5% 的保守截断，且运行时校验最小保留对数几率本身非活跃，该界在全部实验中从未被违反。

### 相同配方下的低误接受率收益与文献对照边界

#### 受控对照与文献对照的区分

评测公平性需先区分两种比较。受控重实现块共享 ResNet-100 主干与 WebFace42M 训练语料与最终轮次检查点，只改变损失函数，因而能分离损失本身的贡献。文献对照块则混入不同训练语料与主干，如部分方法使用更大主干或附加质量网络与采样策略，数值高低不能直接归因于损失。原文明确指出文献数值仅作背景，真正结论应看受控块。

人脸主指标为 IJB-B 与 IJB-C 在误接受率为 10 的负 4 次方与 10 的负 5 次方下的通过率，说话人为 VoxCeleb1-H 在 10 的负 3 次方与 10 的负 4 次方下的通过率。低误接受率工作点对应高安全应用的严格阈值，微小通过率差异意味着大量误接受的减少。开发集沿用 LFW 等 5 个集合在 10 的负 3 次方下的通过率，只作训练过程参考，最终结论以挑战集为准。

人脸训练用 WebFace42M 的约 42,000,000 张图像与 2,000,000 个身份，图像对齐并缩放到 112 × 112 像素。说话人训练用 VoxCeleb2 开发集的约 1,000,000 条语音与 5994 个说话人，评测用 VoxCeleb1-H 的 550894 组试验与 1190 个说话人，且试验限定同性别与同国籍，因而难度更高。两种模态身份规模相差悬殊，为检验概率边距是否跨模态成立提供了对照。

在 WebFace42M 上训练成本很高，多数配置只训练一次。为检验单次结论是否稳定，参考配置取散度参数 1.25、缩放因子 32 与边距 0.2，在 3 个随机种子下重复训练，并在 IJB-B 与 IJB-C 上复测。同时用较宽的参数扫描与跨人脸与说话人两个模态验证趋势，避免把单次波动误读为方法增益。

下表汇总该参考配置在 3 个随机种子下的均值与标准差，覆盖 5 个开发集与 2 个挑战集的 4 个低误接受率工作点。第一列为开发集整体，第二列与第三列分别为两个挑战集在两个严格阈值下的结果，数值单位均为百分比，波动以正负标准差表示。

| Benchmarks | IJB-B | IJB-C |
| --- | --- | --- |
| LFW CFP-FP AgeDB-30 CALFW CPLFW | 10−4 10−5 | 10−4 10−5 |
| 99.83±0.03 99.35±0.02 98.51±0.06 96.13±0.02 94.87 ± 0.04 | 96.38±0.07 93.43 ± 0.05 | 97.77±0.01 96.34 ± 0.02 |

表中最大标准差为 0.07，IJB-B 在两个阈值下为 96.38% 与 93.43%，IJB-C 为 97.77% 与 96.34%，开发集 5 项指标波动同样微小。3 次重复中与相同配方下 ArcFace 与 CosFace 基线的相对顺序始终保持，说明受控块中的提升来自目标函数本身，而非随机种子带来的偶然差异。

受控块中表现最强的配置取散度参数 1.25、缩放因子 35 与边距 0.2，在 IJB-B 的 10 的负 5 次方下达到 93.67%，在 IJB-C 的 10 的负 4 次方下为 97.78%，在 10 的负 5 次方下达到 96.35%，高于相同配方下的 ArcFace 与 CosFace 基线。在文献对照中该结果与 PartialFC 在 IJB-C 的 97.82% 与 96.46% 基本持平，低于使用 ResNet-200 的 UniFace 与 TopoFR，后者增益来自主干与结构而非单纯损失。训练中每例仅激活约 0.4% 类别，稀疏机制在作用上类似困难负例挖掘。

说话人方面最优配置在 10 的负 3 次方下达到 87.91%，对应散度参数 1.5、缩放因子 10 与边距 0.1，在 10 的负 4 次方下最高为 74.60%，对应散度参数 1.75、缩放因子 5 与边距 0.1，同样高于相同配方基线。人脸偏好 1.25 而说话人偏好 1.5 与 1.75，差异既与训练身份数 2,000,000 对 5994 有关，也与嵌入空间几何与类内变化有关。固定散度参数后增大缩放因子与增大散度参数同样使映射更尖锐，两者需联合调节，边距取 0.2 左右更稳健，取 0.5 则在人脸两挑战集上均下降。

说话人训练采用边距退火，边距从 0.0 起在第二十轮至第四十轮间指数增长到目标值后保持不变，配合前 6 轮线性热身与后续指数衰减的学习率。人脸训练采用分段衰减学习率，起始 0.1 并分阶段降至 0.01 与 0.001，共训练 20 轮。两种配方下基线与新方法共享主干与优化设置，差异只来自损失，因而低误接受率下的顺序差异具有可比性。

基线采用各自模态的经典设置，人脸为缩放因子 64 与边距 0.5，说话人为缩放因子 32 与边距 0.2，双方经历相当的搜索量。所有受控方法均评估最终轮次检查点 1 次，不做留出集模型选择，因而差异可归因于损失。从机制上看，把边距编码进参考测度后，对目标类先验降权，迫使模型输出更高的目标相似度以补偿，从而形成概率意义上的间隔，同时保留散度参数大于 1 时的稀疏后验。

#### 难例定性现象导读

以下定性图补足数字无法表达的失效模式，展示基线判错而 Q-Margin 方法判对的 14 组人脸对照，上排为同一人下排为不同人，覆盖年龄、姿态与妆造变化。所用配置为散度参数 1.25、缩放因子 32 与边距 0.2，对照基线为相同配方下的 ArcFace，图像来自 AgeDB-30、CALFW 与 CPLFW。观察时应注意每组两张图像是否确属同一人，以及误判是否集中于大类内差异或高类间相似，图中不含数值曲线，需与检测误差曲线分开理解。

[![原论文 Figure 1：Challenging pairs from AgeDB-30, CALFW, and CPLFW where our proposed method (Q-Margin, α=1.25,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7f678846afd2/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7f678846afd2/figure-1.png)

*论文图 1：基线判错而新方法判对的难例人脸对比，上排为同一个人下排为不同人（原论文 Figure 1）。*

图中上排包含儿童与成年对照、黑白与彩色对照及侧脸与正脸对照，下排包含外貌相近但身份不同的人像对照，Q-Margin 方法在两类情形下均给出正确判定。原文指出上排为被基线错误拒绝的正例，下排为被基线错误接受的负例，提示嵌入空间对大类内变化更鲁棒且类间边界更清晰。这种定性分离与受控表在低误接受率下的增益方向一致。

该图为个例展示，未报告统计显著性与选择标准，不能直接推断整体误接受率下降幅度，需与受控表的低误接受率增益联合阅读。结合检测误差曲线在低误接受率区的分离，可以看到新目标在严格阈值下保持优势，而文献对照中更大主干带来的数值差异不应误读为损失本身的差距。

### 参数耦合规律与稀疏加速的实测代价

#### 参数耦合与模态差异

超参数扫描显示边距与缩放因子不能独立调节。固定散度参数为 1.25 与缩放因子为 32 时，把边距从 0.2 增至 0.5 会在两个挑战集上同时下降，说明激进的概率边距超出稀疏框架的稳定区间。固定边距为 0.2 时，参数 1.25 随缩放因子增大而稳步提升，参数 1.5 则在较大缩放因子下停滞或退化。机制解释是两者都使映射更尖锐，需沿单一轴权衡。说话人最优偏向更大散度参数与更小缩放因子，如 1.5 配 10 或 1.75 配 5，同样符合该规律。

以下检测误差权衡曲线聚焦低误接受率区，左图同时包含 IJB-B 实线与 IJB-C 虚线，右图为 VoxCeleb1-H，横轴为误接受率纵轴为漏检率，越靠左下越好。阅读时需先确认坐标为对数刻度与百分比单位，再比较同数据集同横坐标下各曲线的纵坐标高低，避免把不同数据集的曲线混为一谈。

[![原论文 Figure 2：False acceptance vs missed detection probabilities for various losses on IJB-B and IJB-C (left)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7f678846afd2/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7f678846afd2/figure-2.png)

*论文图 2：人脸与说话人在低误接受区的漏检率随误接受率变化曲线（原论文 Figure 2）。*

像素显示左图中两条新损失曲线在低误接受率段位于 ArcFace 与 CosFace 曲线下方，右图中说话人新损失曲线同样与两条基线曲线分离且位置更低。原文强调基线两条曲线几乎重叠而新方法明显分离，支持低误接受率下更稳健的结论。但曲线差异幅度随阈值变化，在较高误接受率区差距收窄，因此结论限定于严格工作点，不能扩展为全阈值全面领先。

#### 吞吐开销的定量核对

下表为 WebFace42M 上 ResNet-100 的平均吞吐，单位为样本每秒，数值越大越快。四列分别为基线、全量新损失、取前 5% 与取前 1% 的加速版本，表头即方法名，数据格为吞吐数值。该表直接回答稀疏求根的代价与截断恢复程度，是判断可扩展性的关键证据。

| ArcFace | Q-Margin (1%) | Q-Margin (5%) | Q-Margin (100%) |
| --- | --- | --- | --- |
| 2005.13 | 1978.07 | 1900.26 | 1466.45 |

表中基线为 2005.13，全量新损失为 1466.45，下降约 27%，取前 5% 回升至 1900.26，仅比基线低约 5%，取前 1% 进一步达到 1978.07，差距约 1.3%。结合最大支撑集仅约 0.4% 的统计，5% 截断留有 10 倍以上余量，1% 截断同样保守。代价是每次仍需一次部分排序，且结论依赖本次观测到的稀疏度，若数据分布变化导致活跃集扩大则需重新校验包含关系。

### 单次训练假设与高安全部署前的复核清单

首要局限是 WebFace42M 多数配置仅训练一次，原因是 42,000,000 张图像与 2,000,000 个身份的计算成本过高。仅参考配置重复 3 个种子并报告标准差，其余超参数扫描为单轮数值，缺乏置信区间。原文在结论中承认增益虽跨基准与模态一致，但严格统计意义上的不确定性尚未完整刻画，复现时应关注种子波动与最终轮次选择的偶然性。

其次是调参与对照范围的局限。新损失比标准边距损失多一个散度参数，且与缩放因子强耦合，需要联合搜索，工程成本高于直接沿用基线常用设置。固定边距时散度参数为 1.25 的配置随缩放因子增大而提升，散度参数为 1.5 的配置则停滞或下降，因而两者不可独立调节。文献对照中更深主干与附加组件的增益不可比，缺失与自适应边距方法的组合实验，也未在除 VoxCeleb1-H 之外的试次表上展开，跨语种与跨采集设备的泛化仍未验证。

复现核对需区分三件事。代码方面作者自有实现链接原文未披露，仅能确认第三方工具 InsightFace 与 WeSpeaker 当前可达，但二者属于基线工具而非作者开源。权重与数据方面模型权重下载与完整复现脚本原文未披露，训练数据为公开大规模人脸与说话人语料但规模巨大，普通硬件难以复刻 20 轮与 150 轮全流程。开发阶段在多个人脸验证基准上观察趋势，最终在更具挑战的集合上报告严格工作点。系统可直接运行性原文未披露，吞吐数值基于特定加速卡与批量配置，不代表推理延迟。

工程选型上若目标为高安全的低误接受率工作点，可从散度参数 1.25 与边距 0.2 起步向上调节缩放因子，人脸侧较大缩放因子更有利，说话人侧宜从较小缩放因子与 0.1 边距起步。部署前应以经知情同意采集的数据审计不同人群在目标阈值下的误差差异，遵循适用隐私规范，不将人脸难例图的个案改善直接视为整体公平性证据。

后续方向包括依据样本难度动态更新参考测度，并与自适应边距策略组合后在更多语料上做完全受控比较。调参层面应将散度参数与缩放因子联合搜索，较高散度取值会使映射更尖锐，因而需要更小的缩放因子配合，不宜同时增大两者。伦理层面人脸与说话人数据具有难以撤销与群体误差不均等特点，低误接受率取向可能加剧监视挪用风险，部署时须配套人口统计公平性核查与隐私合规流程。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：说话人信号采样率、帧长与步长、特征维度与码率原文未披露，仅说明训练加入加性噪声与混响增强；人脸为 112 × 112 像素对齐图像，缩放因子与边距按模态分别搜索，吞吐单位为样本每秒。
- **训练与评测数据**：人脸训练为 WebFace42M 约 42,000,000 张图像与 2,000,000 个身份，评测为 IJB-B 与 IJB-C 及 5 个开发集；说话人训练为 VoxCeleb2 开发集约 1,000,000 条语音与 5,994 名说话人，评测为 VoxCeleb1-H 共 550,894 个试次与 1,190 名说话人。
- **算力与训练耗时**：人脸使用 8 卡 NVIDIA A100 40 GB 或 4 卡 AMD MI250X 对应 8 个逻辑设备，ResNet-100 训练 20 轮；说话人使用 4 卡 NVIDIA RTX A4000 16 GB，ResNet-34 训练 150 轮并做加性噪声与混响增强。
- **核心超参数与配置**：人脸优化为随机梯度下降，动量 0.9，权重衰减 0.0005，总批大小 1,024，学习率 0.1 分段降至 0.01 与 0.001；说话人动量 0.9，权重衰减 0.0001，前 6 轮线性预热后从 0.1 指数降至 0.00005，边距在第 20 轮至第 40 轮指数退火上升。
- **推理速度与部署开销**：WebFace42M 上 ResNet-100 吞吐为 ArcFace 2005.13 样本每秒，全量新损失 1466.45 样本每秒，取前 5% 对数几率 1900.26 样本每秒，取前 1% 为 1978.07 样本每秒；延迟与显存峰值原文未披露。
- **开源产物与协议状态**：论文正文引用的第三方工具链接非作者自有开源，包括 InsightFace 与 WeSpeaker 两处第三方工具链接；作者自有训练代码、模型权重与复现脚本链接原文未披露，系统是否可直接运行原文未披露。
- **附录与补充材料要点**：原文未设独立附录章节，关键推导与证明分散于正文，含参考测度退化关系、后验稀疏条件与截断精确性命题证明概要，许可限制原文未披露。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.4/10 | 技术严谨 8.2/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5481`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5481) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10917.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将间隔编码进参考测度q压低目标先验，α趋于1时数学退化为CosFace并保留α大于1稀疏性，以命题1保证前5%截断精确等价。

- 核心优势：在相同ResNet-100与WebFace42M受控复现下四列均超同配方ArcFace、CosFace与EntMax，低FAR提升可核对且三种子最大标准差仅0.07。

- 核心优势：跨人脸与说话人两模态验证并实测训练吞吐从1466.45恢复至1900.26样本每秒，仅保留约5%开销且平均仅1020类非零。

- 主要短板：WebFace42M多数配置因成本仅单次训练缺乏置信区间，且说话人两处最优分属不同配置需按工作点选参，公平性分组审计缺失且O/E结果省略。

- 主要短板：未提供作者自有代码、模型权重与复现脚本，仅引用第三方InsightFace与WeSpeaker工具仓库且未确认作者开放资源。

- 主要短板：工程验证仅限WebFace42M训练吞吐从1466.45恢复至1900.26样本每秒，缺乏推理端到端延迟RTF显存与部署场景验证。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
