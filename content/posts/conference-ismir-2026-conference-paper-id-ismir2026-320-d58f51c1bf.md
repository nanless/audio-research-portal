---
title: "Explore This! Beat and Downbeat Tracking From a Learned Tatum Grid"
date: 2026-12-15
draft: false
description: "独立逐帧概率无法编码歧义，本文以可微棱网格加子网格提升下拍连续性，尤其在变拍子上更稳，但仍落后最优后处理且受漏拍与不一致限制"
tags: ["混合专家模型", "信号处理", "Transformer", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从棱网格到拍与下拍的节拍跟踪新路径"
paper_digest_original_title: "Explore This! Beat and Downbeat Tracking From a Learned Tatum Grid"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-320"
paper_digest_workbench_source_sha256: "255ac475057700426bc2d669b588637cf6a705899077b7b64ec41947af0b0df4"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_320.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1f2kS2j0EPMN90ZLuxNycFYPVUZHcnvgB&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "独立逐帧概率无法编码歧义，本文以可微棱网格加子网格提升下拍连续性，尤其在变拍子上更稳，但仍落后最优后处理且受漏拍与不一致限制"
paper_digest_reader_sections: [{"heading":"逐帧独立概率为何记不住节拍歧义","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先学棱网格再分组到拍的双变换器流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"12 路非重叠候选如何用软召回锁定局部速度相位","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"280 类联合状态如何同时算出拍与下拍并保持小节一致","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"变拍子子集与 GTZAN 上的连续性收益与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"漏拍网格与跨窗不一致仍待探索的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Robert Kihlborg"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"André Holzapfel"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jan Schlüter"}]
paper_digest_abstract_sha256: "c0b074456d3147e7445b8d89d854df798655bf21e8f14cd7900739881a68843d"
paper_digest_sidecars: {"citation.bib":{"sha256":"8672264eadaaace8636ed138c62e87379573e61562f25ec9bf6f98a795b33300","url":"/audio-research-portal/client/papers/2026-12-15/conference-d58f51c1bf2abe8db5648f2f/citation.bib"},"citation.json":{"sha256":"5d769a9f49807ef467b4309262cbfdbd5a905feaba3cf54c92e62b37a42ae45b","url":"/audio-research-portal/client/papers/2026-12-15/conference-d58f51c1bf2abe8db5648f2f/citation.json"},"citation.ris":{"sha256":"d660661eaf45bf60251c7e8d3b782ca0237660660bce1d073824317e74d945de","url":"/audio-research-portal/client/papers/2026-12-15/conference-d58f51c1bf2abe8db5648f2f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e13801f925bb976f1cbc9e13f13febda01a55c9ebf1d9bc062f078f9fc663d0d","url":"/audio-research-portal/client/papers/2026-12-15/conference-d58f51c1bf2abe8db5648f2f/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-320"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_320.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1f2kS2j0EPMN90ZLuxNycFYPVUZHcnvgB&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d162822a8eb640b547c210791334fa5c8ce42b0ee23348ef0a9de1360a8dee95"
paper_digest_api_reader_plan_sha256: "d483aeb42314a71eddf91aeffbba1e6d22ba589de813a5509ad5c8258bba6879"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ffe35fc767d4c672a6443885e250032b80f8bb83e746f04dcd0b81c3f24dc2d7"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "367a60a6627aec404404cfeec9b94c0f2b4b8cac59e2ca8a3378923b2be214d9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9048516f8adfec0b8eeec23185123216e6d44218795c82746a66c726b5971ca9"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e1e3bca11cc6e290c44c08e3fcc6e922f589e83619eff9bc990e5711d1a2855d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "信号处理"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 从棱网格到拍与下拍的节拍跟踪新路径

> 英文题目：*Explore This! Beat and Downbeat Tracking From a Learned Tatum Grid*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-320`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_320.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1f2kS2j0EPMN90ZLuxNycFYPVUZHcnvgB&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.1/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Robert Kihlborg：机构信息未能从会议 PDF 纯文本可靠映射
- André Holzapfel：机构信息未能从会议 PDF 纯文本可靠映射
- Jan Schlüter：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 拍子与下拍跟踪以音乐录音为输入，输出拍子与下拍在时间轴上的位置。主流路线先将音频转为频谱图，用神经网络输出逐帧拍子与下拍激活，再以动态贝叶斯网络（Dynamic Bayesian Network，DBN）或峰值提取得到离散事件。该路线把各帧与各层级的概率独立建模，难以表达层级依赖与节拍模糊性，局部概率相同的输出可能对应完全不同的节拍解释。有 DBN 的系统常假设恒定拍号，无 DBN 的系统易出现重复或缺失下拍，而常用 F1 同样把拍子与下拍当作独立事件评分。训练与评测数据高度偏向恒定拍号，97.7% 训练曲目每分钟少于一次拍号变化，其中 85% 为 4/4 拍、9.6% 为 3/4 拍，连续性指标 AMLt 仅考虑二或四分组，对 12/8 拍与 4/4 拍的互释直接判错。

**核心思路与方法架构：** 与最接近的 Beat This 相比，本文保留前端与 6 层 Transformer 主干并将中间维度 K 取为 256，以可微 tatum 网格加子网格的联合分布代替独立逐帧概率。对 30 秒输入，128 维 mel 频谱图以 50 帧 / 秒给出 1500 帧，先经前端变为 1024 维序列再投影到 256 维，经过前 3 层 Transformer 后按 1 秒窗口估计 tatum 网格。每个窗口从 12 个覆盖 30–480 脉冲 / 分钟的候选正弦波中选出最可能者，拼接并以 3 帧标准差高斯平滑后取峰值得到 tatum 点，正弦、余弦与 tatum 点掩膜投影到 256 维后加回主流，再经后 3 层 Transformer 在每个 tatum 点预测节拍周期与相位的联合分布。图 2 中弯曲箭头起点为前三层 Transformer 输出端、跨过 Grid 直达加号的主流残差旁路，直箭头为 Grid 模块输出到加号的网格分支，两路相加后进入后三层，该设计显式保留多速度与多拍号假设。推理支持阈值与维特比两种方式且维特比不确定常数 s = 3/10，流式与实时属性论文未说明。

**关键实验与核心代价：** 在 GTZAN 留出测试集上，拍子 F1 指标下本文阈值推理为 87.9 ± 0.8，低于 Beat This 的 89.1 ± 0.3。在排除无下拍标注的交叉验证变拍号子集（59 首，占 1.6%）上，下拍 CMLt 阈值推理为 46.9，高于 Beat This 的 36.4，而纯 4/4 子集上阈值推理为 84.0，高于 Beat This 的 78.9。终测网格召回为 90.5 ± 2.0，构成终值上限，交叉验证中 Candombe 召回为 99.3 而 ASAP 仅为 80.9，差异极大。主要代价是子网格被迫用均方误差代替二元交叉熵，网格仅允许每秒变速一次且对每拍 tatum 数不规则无直接惩罚，超参数敏感。

**适用边界与深读导览：** 结论成立依赖网格包含真拍且拍号相对稳定，对古典乐的速度起伏、拍号突变与 SMC 类采样仍易失效，网格过快或减半都会拉低正则性。维特比与阈值总体接近，说明联合分布的表达力尚未释放，或现有数据模糊样本太少，任一环节改善都可能提升上限。值得深读的线索是网格召回天花板如何形成，以及子网格随时间不一致的 KL 约束在变拍号处为何松动，这决定了网格加子网格路线能否真正超越独立逐帧建模。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/CPJKU/explore_this> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 逐帧独立概率为何记不住节拍歧义

拍点与下拍点跟踪要从音乐录音中估计每一拍与每一小节首拍出现的时间位置。近十年主流做法可归纳为三步。第一步把音频变为频谱并送入神经网络，逐帧输出拍点与下拍点激活。第二步用损失把真值处推高、其余处压低，使激活可读作局部出现概率。第三步在推理时后处理激活，或用动态贝叶斯网络强制音乐一致性，或直接取大幅局部极大。Beat This 用位移容忍二元交叉熵把无后处理分数推到很高，成为本文直接对照的基线。

要理解独立逐帧概率为何无法表达层级依赖，可先对照两种歧义的构造。上排给出在两种稀疏节拍解释之间犹豫的样本，下排给出在一个稠密解释与 3 种稀疏解释之间犹豫的样本，中排为两者共用的局部概率形状。这一对照直接引出混合分布无法还原成分的结论，也为后文引入棱网格埋下动机。

[![原论文 Figure 1：Illustration of how independent framewise probabilities can never encode ambiguity.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-1.png)

*论文图 1：独立逐帧概率无法区分两种全局歧义的示意，上排两种稀疏解释与下排四种解释坍缩为同一局部混合（原论文 Figure 1）。*

中排横向为时间，纵轴为概率，刻度从 0.0 经 0.5 到 1.0，共 6 个等高三角峰，峰值均为 0.5。上排蓝色圆点分 A 行与 B 行交错出现，下排红色圆点中 C 行占满 6 处，D 行、E 行与 F 行各占两处且位置互补。上下两组黑箭头同时指向同一中排形状，说明两种完全不同的全局歧义会坍缩为同一局部混合。仅看逐帧数值已无法判断当前是两种解释各占一半，还是 4 种解释按不同比例混合，更无法恢复相位与分组。

这种独立建模还带来一致性与评测偏置。动态贝叶斯网络常假设拍号不变，无网络后处理则可能出现重复或缺失下拍点。常用 F 分数把拍与下拍当独立事件打分，延续同一盲区。训练与评测数据高度集中于不变拍号，97.7% 训练乐曲每分钟少于一次拍号变化，其中 85% 为 4/4 拍，9.6% 为 3/4 拍。AMLt 只为二或四分组设计，对 12/8 记作 4/4 等三分组情形会判全错。理想做法应对 30 秒、每秒 50 帧的三分类标注建模完整分布，共 3 的 1500 次方种可能，只能分解为 2 乘 1500 个逐帧概率。本文折中为局部规则脉冲即棱网格与以棱表达的局部速度拍号即子网格。甲壳虫 Here Comes the Sun 桥段可在恒定八分音符棱上交替取每棱或每两棱为一拍，刻画 4/4、2/4、3/8 与 5/8 交替。

### 先学棱网格再分组到拍的双变换器流程

输入为 30 秒梅尔频谱，含 128 个频带与 1500 帧，帧率为 50 帧每秒。前端交替使用卷积与频率方向、时间方向 Transformer，把序列变为 1024 维向量，再投影到 \(K\) 维。Beat This 大模型取 \(K\) 为 512，小模型取 \(K\) 为 128，本文取中间 \(K\) 为 256。主干共 6 个完整 Transformer 块，前三个在网格之前，后三个在网格之后，网格与子网格为新增可微理论模块，其余沿用 Beat This 开源实现。

要一次看清张量如何在主流与网格分支之间分合，可沿架构图自左向右追踪。左侧频谱经前端与前三层进入分叉点，中部网格分支与主流旁路在加号处汇合，再经后三层到达子网格并输出拍与下拍。下段将对照原图逐一说明两条箭头的真实归属与汇合后形状。

[![原论文 Figure 2：The overall architecture of the model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-2.png)

*论文图 2：双分支节拍跟踪架构示意，频谱经前后两组变换器在加号处与网格分支汇合（原论文 Figure 2）。*

架构图自左向右依次为频谱输入、前端、三层 Transformer 块、网格、加号、三层 Transformer 块、子网格与拍和下拍输出。弯曲箭头起点为前三层 Transformer 块输出端，跨过网格直达加号，属于携带音频特征的主流旁路。直箭头为网格模块输出到加号，属于网格分支。网格分支把正弦、余弦与棱点掩码投影到 256 维后与主流 1500 乘 256 张量相加，再送入后三层。两路在加号处汇合是全文唯一的显式融合点，后续不再分叉。

以 1 秒为例可建立量级感。30 秒共 1500 帧，1 秒对应 50 帧。网格块输入为 1500 乘 256，切分为 \(W\) 为 30 个窗，每窗取对应 50 乘 256 片段。36 个特征描述每窗的 12 路候选，选中一路后拼接并以标准差为 3 帧的高斯平滑拼接缝，局部峰即为棱点。正弦、余弦与掩码补回主流后，子网格在每个棱点输出联合分布。训练时前向计算软召回与一致性损失，推理时再用阈值或维特比物化拍点，两阶段方向不同。

### 12 路非重叠候选如何用软召回锁定局部速度相位

网格块需同时满足 3 条要求。第一，网格对真拍的召回须为 100%，漏掉的拍在最终预测中必然丢失。第二，网格不宜过快，以控制后续子网格预测维度。第三，网格应反映一致的节拍层级，如八分音符或十六分音符，除非底层结构剧变。为使第三条可微，网格不用逐帧独立概率，而用速度与相位表达，并切分为 1 秒窗分别预测，以容纳局部起伏。

网格块把每窗 50 乘 256 特征变为 12 组权重、频率与相位，每组渲染正弦波并以软召回训练。为看清从特征切片到多层感知机再到多峰正弦与最终正余弦特征的四步，可先对照下图各面板的分工，再读训练目标如何兼顾召回与正则。

[![原论文 Figure 4：For a 1-second window of features (a), the grid block estimates weight, frequency and phase of 12…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-3.png)

*论文图 3：单秒窗内 12 路候选正弦的权重频率相位估计与胜出者正余弦特征生成过程（原论文 Figure 4）。*

左端面板记为 (a)，纵轴标注 256，横轴标注 50，青绿色底上深色竖条为当前 1 秒窗。中部方框标注 MLP，向右分出 12 路参数，记为 (b)，每路含权重 \(w\)、频率 \(f\) 与相位 \(ρ\)。右侧小图记为 (c)，横轴 0 至 50 左右，纵轴 0.0 至 1.0，红色虚线标相位中心，低频候选呈宽单峰，高频候选呈多峰。最右面板记为 (d)，纵轴从负 1.0 到 1.0，横轴 0 至 40 左右，为胜出者的正弦余弦叠加，黑色虚线标棱点位置。

训练时把局部速度相位的正弦波平移到 0 到 1 范围，定义软召回为该波在真拍处的均值，可微地实现高召回，还因偏爱宽波而抑制过快网格。但单波软召回非凹，随窗内真拍数出现多个大小不一的局部极大。为改善凸性，模型设 12 路非重叠候选，每路覆盖三分之一倍频程，共 4 个倍频程从 30 至 480 脉冲每分钟，路内速度经 S 形函数钳制，相位另设参数，12 路权重经 Softmax 归一。加权均值在窗内凸化，反向时混入均匀成分使每路皆得梯度。

窗间不一致经边界相位跳变与速度差度量，大跳变后经软钳制不再细分，66 对两两不一致再经 Sinkhorn 固定迭代算搬土距离。每窗经三层线性与 50 隐单元 GELU 激活得 \(W\) 乘 12 乘 3 张量，选中最大权重一路拼接并平滑，峰即棱点，波形回注主流。本文无检索模块，不涉及检索与融合之分，平均方式原文未明示为宏平均还是按样本合并，不作猜测。

### 280 类联合状态如何同时算出拍与下拍并保持小节一致

子网格状态用四个整数描述当前位置。以棱计的拍周期记为 \(T_B\)，当前棱在拍内的序号记为 \(φ_B\)，取值从 1 到 \(T_B\)。以拍计的下拍周期记为 \(T_D\)，当前拍在小节内的序号记为 \(φ_D\)，取值从 1 到 \(T_D\)。4/4 拍第二拍后弱拍可记为 \(T_B\)、\(φ_B\)、\(T_D\)、\(φ_D\) 等于 2、2、4、2，若棱取更密也可记为 4、3、4、2。限定 \(T_B\) 不大于 4 且 \(T_D\) 不大于 7，状态空间共 280 种可能。

子网格在每个棱点输出 280 类分布，求和即得拍与下拍概率，并用隐含状态比较一致性。为看清整数周期与相位如何组织成联合分布，可先对照下图缩小示例的百分比布局与红框放大关系，再读损失与两种推理的取舍。

[![原论文 Figure 5：A scaled-down example subgrid prediction for single grid point.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/53580a23b5f0/figure-4.png)

*论文图 4：单棱点缩小示例的拍与下拍联合分布，左侧拍号维度右侧棱拍维度及红框放大关系（原论文 Figure 5）。*

左方大方行标 \(T_D\) 为 1 至 4，列标 \(φ_D\) 为 1 至 4，共 16 格。首行首列为 1%，首行余格为短横，第二行第二列为 18%，余类推，末行末列为 80% 并以红框标出。右方小方行标 \(T_B\) 为 1 至 2，列标 \(φ_B\) 为 1 至 2，四格分别为 95%、短横、4% 与 1%，经红色虚线与红框相连。图注说明此为缩小示例，真输出左方为 7 乘 7，右方为 4 乘 4。拍概率为所有满足 \(φ_B\) 等于 1 的格求和，下拍概率为同时满足 \(φ_B\) 与 \(φ_D\) 等于 1 的格求和。

预测损失把真值吸附到最近棱点，再比较求和后的拍与下拍概率与吸附真值。原文因数值不稳定未用二元交叉熵而用均方误差，棱好时可容忍标注抖动，棱差时几乎无指导。一致性损失比较每棱隐含于他棱的状态与估计分布的 KL 散度，为允许换拍号而视所有下拍槽等价。推理有两路，维特比把棱点序列看作转移完全已知的马尔可夫链，以不确定常数 \(s\) = 3/10 控制意外跳变概率并求最优全路径。阈值推理把每棱拍与下拍总概率铺成稀疏帧激活，在帧级概率上应用 0.5 阈值物化结果，忽略棱间依赖但更快。

### 变拍子子集与 GTZAN 上的连续性收益与代价

评测沿用与 Beat This 相同的数据、划分、增强与超参，训练 100 轮次，批大小为 8。先做 8 折交叉验证考察网格与分拍表现，再用全量训练的 3 个种子模型在保留测试集 GTZAN 上与现有方法比较。指标为 F1、CMLt 与 AMLt，采用 mir_eval 默认参数并忽略每首前 5 秒。网格召回统计 70 ms 以内有网格点的真拍占比，网格 AMLt 把网格点当拍预测打分，仅为规则性的不完美代理，对 3 倍或 4 倍速棱会误判为差。F1 把拍当独立事件，连续性则看 CMLt 与 AMLt，本文无人工听测，不涉及听感代理之争。

#### 网格召回与交叉验证连续性

交叉验证显示网格总体召回为 91.1，AMLt 为 83.5，但分库差异明显。Ballroom 召回 96.8，AMLt 89.9，Candombe 召回 99.3，AMLt 97.7，HJDB 召回 95.8，AMLt 96.6，出现 AMLt 高于召回，说明棱速约为拍速一半。ASAP 召回 80.9，AMLt 56.3，SMC 召回 69.1，AMLt 51.0，召回尚可而规则性差，说明棱过快或不规则。JAAH 召回 84.1，AMLt 85.6，同样呈半速特征。定性分析指古典乐速度起伏难处理，因棱每秒只许变速一次，且未直接惩罚每拍棱数突变，减速常以加速棱补额外棱来追下一拍。

同批模型的拍与下拍 CMLt 显示，拍上本文与 Beat This 相当或略低，下拍上本文明显更好。阈值推理在多数库略优于维特比，说明联合建模的正则已体现在逐点求和中。Simac 与 SMC 无下拍标注，对应下拍格以短横占位，不参与比较。古典与爵士等起伏大的库提升有限，与网格漏拍与跨窗不一致的诊断一致。训练时沿音频到网格到子网格前向计算损失，推理时维特比求最优路径，非扩散模型的反向采样，两方向不可混淆。

#### 变拍子子集与最终测试

为看清拍号偏置的影响，交叉验证按每小节拍数是否恒定与是否每分钟多于两次小节长度变化划分子集。Pure 指每小节拍数恒定，4/4 指每小节 4 拍，Changing 指每分钟多于两次小节长度变化。下表完整保留原文三列与三行策略的 Downbeat CMLt 数值，Share 行带百分号，策略行仅为分数。

|  | Pure 4/4 | Pure non-4/4 | Changing |
| --- | --- | --- | --- |
| Share of data | 75.7% | 13.3% | 1.6% |
| No. of pieces | 2836 | 499 | 59 |
| Downbeat CMLt |  |  |  |
| Threshold | 84.0 | 56.0 | 46.9 |
| Viterbi | 82.6 | 54.3 | 47.3 |
| Beat This [2] | 78.9 | 54.4 | 36.4 |

Pure 4/4 占 75.7%，对应 2836 首，阈值推理得 84.0，维特比得 82.6，Beat This 得 78.9。Pure 非 4/4 占 13.3%，对应 499 首，阈值推理得 56.0，维特比得 54.3，Beat This 得 54.4。Changing 占 1.6%，对应 59 首，阈值推理得 46.9，维特比得 47.3，Beat This 得 36.4。所有模型在非 4/4 上大跌，本文在变拍子上更稳。例外是 Pure 非 4/4 列维特比 54.3 略低于 Beat This 54.4，未能胜出。Changing 列维特比 47.3 反超阈值 46.9，与多数库阈值略优的总体趋势相反。极小子集仅 59 首，结论需谨慎，分母为交叉验证中剔除无下拍标注后的乐曲集合。

GTZAN 最终测试分无后处理与有动态贝叶斯网络两类比较。无后处理中本文两路下拍连续性大幅超过 Beat This 与多假设对照，拍 F1 与 CMLt 仍略低。维特比在各列略优于阈值，下拍连续性改善最大。有网络类中本文仍全面落后最优者。表外网格召回为 90.5 ± 2.0，网格 AMLt 为 89.6 ± 0.6，与交叉验证总体趋势一致。未评测范围包括实时流式与极端风格，方差仅以多次种子标准差报告，All 行的平均方式原文未明示，不猜为宏平均或按样本合并。

### 漏拍网格与跨窗不一致仍待探索的边界

估计的棱网格有时未包含真实节拍点，这是当前天花板的第一处来源。子网格的节拍与下拍概率只在棱点上有明确定义，真值需就近贴合到最近棱点后计算损失。当网格质量较好时，这种贴合可以容忍标注时间的细小抖动。当网格漏掉真拍时，后续再准确也无法找回，预测损失几乎无法提供有效引导。最终估计的节拍分布常随时间不一致，变拍号乐曲尤为明显。解决漏拍与时变不一致中的任一处，都应提升总体成绩。

软召回把局部速度与相位渲染为取值在 0 到 1 之间的正弦波，取该波在真值节拍处的均值作为目标。该目标对相位与频率可微，优化时会偏向更宽的波形，以对抗标注噪声。单波形的软召回非凹，窗内真拍较少时会出现多个不完美局部极大。为恢复凸性，模型在每个 1 秒窗内并行估计 12 个非重叠速度区间的候选波，覆盖 30 至 480 脉冲每分钟，每段三分之一八度，区间内速度以有界挤压函数限幅，相位另设参数，加权平均后优化，并在反向时混入均匀成分保证每个候选都有梯度。

棱网格按 1 秒窗口分别估计速度与相位，意味着每秒只允许一次速度调整。古典音乐中常见的速度起伏因此难以处理，定性观察也指出这部分网格质量偏弱。模型并未直接惩罚每拍棱数的不规则变化，遇到突然减速时，常以加快棱速度并多生一个错误棱点的方式去追上下一拍。把窗口缩短到 1 秒以下，本可更好捕捉时间起伏，但单波形的软召回非凹，存在多个不完美局部极大，当前会破坏损失凸性。

为约束相邻窗口取一致的节拍层级，不一致度由边界处相位跳变与速度差定义，大到一定程度后以软截幅不再细分。对两窗各 12 个加权候选，先算 66 对两两不一致，再以输运距离度量分布间差异，并以固定轮次的辛克霍恩算法可微分批量计算。该正则与加权软召回共同决定网格，选出权重最大者拼接并以 3 帧标准差的高斯平滑，避免窗界双峰，取局部峰为棱点。

子网格在每个棱点上估计 280 种状态的类别分布，状态由每拍棱数、拍相位、每小节拍数与小节相位四个整数构成。按理该用二元交叉熵比较求和后的节拍概率与贴合真值，但因未解决的数值不稳定，被迫改用均方误差。呈现的模型对网格与子网格两处超参都很敏感。原文认为这些困难并非网格加子网格策略固有缺陷，通过进一步开发可以解决，几乎每个部件都还有改进余地。

#### 两种推理的异同与启示

两种推理都从棱点位置出发。阈值推理把蕴含节拍或下拍的全部状态概率求和，得到非常稀疏的逐帧激活，再以 0.5 为阈值直接取点，忽略相邻棱点之间的依赖，速度更快。维特比推理把棱点上的子网格状态序列看作概率已知的马尔可夫模型，以不确定常数 \(s = 3/10\) 刻画意外节拍跳变的概率，用维特比算法求最可能整条路径，该取值来自验证集试算。交叉验证中阈值略好，最终测试中维特比在各指标上略好，下拍连续性改善最大，但两者差距不大。

这种接近出乎意料。阈值推理本质上仍是逐帧概率变体，按假设应有明显局限。维特比未能明显更好，说明要么数据中歧义样本太少而无从拉开差距，要么设计限制了表达力。阈值推理仍能在连续性上超过 Beat This，恰说明理论先验具有正则作用。

原文指出，相关训练中 97.7% 乐曲每分钟少于一次拍号变化，其中 85% 为四四拍，9.6% 为三四拍。常用分数把节拍与下拍当独立事件计分，连续性指标也只在部分工作中报道。允许的连续性度量偏向二或四分组，对三分组的十二八拍等情形会把错误猜测判为全错。变拍号收益建立在很少的样本上，外推时需谨慎。

#### 可分性与后续探索方向

问题高度可分是该表述的优点。棱网格学习与子网格估计可以独立改进，学得的棱也有望替代主导局部脉冲等确定性脉冲方法中的脉冲提取环节。原文强调，独立逐帧概率无法编码歧义，介于两者之间的甲与乙的混合，会与丙、丁、戊、己四者混合产生相同的局部概率，无法回溯成分。显式建模分布之外，生成式采样也可隐式编码歧义，有望避开当前诸多挣扎，但自身也有挑战。独立逐帧概率终将难以承载节拍感知的丰富性。

评价边界也需说清。网格召回在 70 毫秒容差内计数有多少标注节拍落到棱点附近，最终测试报道为 90.5 ± 2.0。网格连续性把棱点当节拍预测计分，最终测试为 89.6 ± 0.6，仅为规则性代理，对 3 倍或 4 倍速棱会误判为差。全部评价默认忽略每段前 5 秒，与比较对象保持一致。子网格一致性以隐含分布与估计分布的散度度量，并把全部下拍槽位视为等价，以允许拍号切换。

复现前提需分清三件事。论文脚注给出代码链接并称公开代码以邀探索，所给材料未见附录，未说明权重下载与开箱运行状态。训练沿用 Beat This 数据划分与增强，训练 100 个轮次，批量大小为 8，推理阈值为 0.5，不确定常数 \(s = 3/10\)。原文未披露硬件型号、训练耗时、延迟与吞吐，选型时应按 30 秒输入与 1 秒窗口的约束实测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 30 秒梅尔频谱 128 频带 1500 帧 50 帧每秒，1 秒窗对应 50 帧，窗数为 30，高斯平滑标准差为 3 帧，12 候选覆盖 30 至 480 脉冲每分钟，阈值为 0.5，不确定常数 s 为 3/10，原文未披露采样率、前瞻延迟与 RTF
- **训练与评测数据**：训练与验证沿用 Beat This 所用数据，含 ASAP、Ballroom、Beatles、Candombe、Filosax、Groove MIDI、GuitarSet、Hainsworth、Harmonix、HJDB、JAAH、Simac、RWC 古典流行爵士、SMC 与 TapCorrect，划分增强与超参与原文一致，8 折交叉验证加全量 3 种子训练，GTZAN 为保留测试集
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅给出 100 轮次与批大小为 8，与 Beat This 设置一致
- **核心超参数与配置**：主干 K 为 256，前后各 3 层 Transformer，前端输出 1024 维，网格三层线性 50 隐单元 GELU 激活 12 路归一，拍周期不大于 4，下拍周期不大于 7，共 280 类，均方误差代替二元交叉熵，Sinkhorn 固定迭代，不确定常数 s 为 3/10，阈值为 0.5
- **推理速度与部署开销**：阈值推理快于维特比解码，原文未披露 RTF、延迟、吞吐与显存数值
- **开源产物与协议状态**：论文脚注给出代码链接 <https://github.com/CPJKU/explore_this> 并称公开代码以邀探索，所给材料未说明权重下载与开箱运行状态
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：变拍号 Changing 子集下拍 CMLt 阈值 46.9 高于 Beat This 的 36.4，纯 4/4 子集 84.0 高于 78.9，显示下拍连续性优势。

- 核心优势：以 12 候选可微正弦网格与 280 类节拍相位联合分布显式建模多速度多拍号假设，替代独立逐帧概率。

- 核心优势：GTZAN 下拍 CMLt 72.4±0.7 与 AMLt 85.1±0.6 超过同类无 DBN 基线 67.3±0.8 与 79.1±0.6，具可核对提升。

- 主要短板：拍子 F1 阈值 87.9±0.8 低于 Beat This 的 89.1±0.3，下拍 CMLt 维特比 72.7±0.8 低于最优 DBN 的 73.3±0.2，主指标未全面领先。

- 主要短板：终测网格召回 90.5±2.0 构成终值上限，SMC 召回仅 69.1 而 ASAP 仅 80.9，1 秒窗与 MSE 代 BCE 及超参数敏感限制鲁棒性。

- 主要短板：与 Beat This 差异为 K 取值与网格子网格多处同变联合差异不单独归因，且优化器学习率损失权重与 Sinkhorn 迭代数未说明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
