---
title: "Spot, Spell, Score: Rule-Aligned Fine-Grained Figure Skating Assessment"
date: 2026-12-17
draft: false
tags: [视频动作识别, 多模态学习, 音视频, 音乐]
categories: [论文速递]
description: "把技术分拆成元素定位、205 类精确名称检索、基础分值查表与执行分评估，并以时间中央凹、原子补丁和独立音视频节奏分支改进预测，但结果仅限 FineFS 与当前规则，时延、参数和部分训练细节仍未披露。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.26562"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先定位、再拼名、后评分：花样滑冰规则对齐评分如何工作"
paper_digest_original_title: "Spot, Spell, Score: Rule-Aligned Fine-Grained Figure Skating Assessment"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.26562v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.26562v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.26562v1.pdf"
paper_digest_version_manifest_sha256: "bcd4b797f3a1d2855c1e924bb7b72d5f74d07bc93c2e55879f2f2a50cff7a316"
paper_digest_primary_task: "视频动作识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-action-recognition","label":"视频动作识别"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"signal","id":"signal.music","label":"音乐"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "把技术分拆成元素定位、205 类精确名称检索、基础分值查表与执行分评估，并以时间中央凹、原子补丁和独立音视频节奏分支改进预测，但结果仅限 FineFS 与当前规则，时延、参数和部分训练细节仍未披露。"
paper_digest_reader_sections: [{"heading":"直接回归总分遮蔽了规则链，快动作与长尾名称仍难辨","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支流程让 TES 沿规则查表，PCS 用音视频节奏融合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"时间中央凹补回秒下细节，原子补丁把名称周数变成共享方向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"评分头组合查表值、残差和参考差分，冻结编码器不参与更新","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"在 FineFS 上统一重训后，TES 六列领先，PCS 仅一列让位","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融显示检索、时间细节、BV 修正与参考评分各有作用，但并非每格都改善","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据止于 FineFS、205 个名称与当前规则，复现还缺训练和部署细节","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Han Hu"},{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Dongheng Lin"},{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Jianbo Jiao"}]
paper_digest_abstract_sha256: "04b337182f150a678dabb777fecf98bfc11b8484a74e5cb43b9db3dc0dfc4550"
paper_digest_sidecars: {"citation.bib":{"sha256":"f239b57412bca62cec093c61e133e7565a963aed17804895e88743266f8a593b","url":"/audio-research-portal/client/papers/2026-12-17/2612-26562/citation.bib"},"citation.json":{"sha256":"ee06ccbc9c292769ac95d414f794b5b789f7dc5c80e95648cb5551f10641cd4e","url":"/audio-research-portal/client/papers/2026-12-17/2612-26562/citation.json"},"citation.ris":{"sha256":"05fa4e46fdcf7ed16682f5a94a6aa36fe13243f45684bc38f2b7a30efeb3a875","url":"/audio-research-portal/client/papers/2026-12-17/2612-26562/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"730119282453f2759950e020d5e912a0c44c2fb3743700c1f0c906a38a26c058","url":"/audio-research-portal/client/papers/2026-12-17/2612-26562/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2ad1eb71ba6a3e9f9e4c36e4294ac313002efc43e17f1aa1bca8bf4ab8d7e418"
paper_digest_api_reader_plan_sha256: "7ae9ef9feb656212a34e14c82dbae97f88a0db9b3b955eb9d500d2da28e3984f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3841095bd51dcca0eb99a4d3eb30914d7dd7708aad239776cac0ff757070eeea"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "eba108b7a2b32f8342ab6ab914c0a4ecaa97b3648fe0e3bda0044adca30633d6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5b5aeec5856072a34c0b5d72f4564a9b261509d9353805c972c506c7b3d59d7d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "10d8a60035d44d47288b5170987fb405f8eea1425c148b48e20caa65440c36df"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 先定位、再拼名、后评分：花样滑冰规则对齐评分如何工作

> 英文题目：*[Spot, Spell, Score: Rule-Aligned Fine-Grained Figure Skating Assessment](https://arxiv.org/abs/2612.26562v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频动作识别](/audio-research-portal/papers/?concept=task.video-action-recognition)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.2/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 6.9/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 5.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Han Hu：The MIx Group, School of Computer Science, University of Birmingham, UK
- Dongheng Lin：The MIx Group, School of Computer Science, University of Birmingham, UK
- Jianbo Jiao：The MIx Group, School of Computer Science, University of Birmingham, UK

## 📌 核心摘要

**问题与瓶颈：** 花样滑冰技术元素分（TES）由规则逐项构成：先定位元素并给出精确名称，再按名称查官方基础分（BV），同时单独评定执行等级（GOE）并换算成执行分，最后相加；节目内容分（PCS）另行评价整套节目与音乐的关系。已有自动评分多把整段视频回归为最终分，把规则固定的 BV 与需要判断的执行质量混在一起。论文报告，在 FineFS 上直接用标注元素名称查 BV 并求和，与官方 TES 的 Spearman 秩相关系数达到 0.93，Fis-V 上相关结果为 0.76，因此把视觉观察与规则表之间的精确命名视为缺失环节。这一环节的难点在于单个旋转等关键证据可能短于节目级特征的时间分辨率，且 205 个精确名称呈长尾，并共享跳跃族、转体数和技术等级等部件与序关系。

**核心思路与方法架构：** 本文提出规则对齐的 Spot–Spell–Score 链，让 TES 经过逐元素定位、精确名称检索、官方 BV 查表、BV 残差修正与独立 GOE 估计。冻结视频—语言编码器分别以 1 秒和 0.2 秒间隔产生上下文特征与细节特征；Spot 用无锚框时序检测器定位固定数量的元素并判断粗类，Spell 在预测粗类内比较元素特征与冻结文本原型，Temporal Foveation 让细节令牌关注上下文令牌以补充亚秒信息，Atom Patch 则把共享属性及规则序关系作为可学习原子叠加到名称原型。Score 在训练和推理阶段都使用 Spot、Spell 的实际输出，按规则查表并预测执行差；PCS 支路由视频与音乐共同预测，把连续拍内进度、四拍位置、邻近节拍和起音强度投影到视听令牌，再以门控联合注意力融合。

**关键实验与核心代价：** 在 FineFS 与既有工作相同的划分上，本文在全部 TES 列取得最好结果，并在 PCS 的三个均方误差（MSE）列及短节目、总体 SRCC 上领先；总体 TES 的 SRCC 为 0.929、MSE 为 56.322，总体 PCS 的 SRCC 为 0.963、MSE 为 22.625。精确名称准确率在标注测试片段上统计，完整模型的总体前 1 候选命中率为 63.7%，高于全连接分类头的 51.7%，前 3 候选为 84.7%，高于 77.2%。收益也有边界：自由滑 PCS 的 SRCC 为 0.843，低于 LUSD-Net 的 0.867；去掉 Temporal Foveation 时短节目 TES 的 MSE 为 30.100，低于完整模型的 32.286；序列精确代码准确率在去掉 Atom Patch 时反而为 70.2%，高于完整模型的 67.9%。原文未给出参数量、显存、吞吐、时延或实时因子，新增分支的部署代价无法量化。

**适用边界与深读导览：** 结论只覆盖 FineFS、205 个名称词表及文中引用的国际滑冰联盟（ISU）2018 规则值，跨数据集与其他规则版本尚未验证，作者也把这一点列为未来工作。精确名称分数来自真值片段，未直接报告经 Spot 定位后的完整链路命名准确率；PCS 支路没有单独移除音乐、节拍或相位编码的消融，因此 PCS 提升不能只归因于相位表示。项目页只给出网址，正文未说明代码、权重或演示是否可获取。深读时应重点核对元素选取与并列规则、名称错误如何进入 BV/GOE、BV 残差对查表偏差的吸收，以及各子组例外和缺失的不确定性统计。

## 🔗 开源与复现资源

- 论文所列链接：<https://happy-new-bears.github.io/spot-spell-score/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 直接回归总分遮蔽了规则链，快动作与长尾名称仍难辨

花样滑冰评分先按规则逐项组装，最终总分由此累加。国际滑冰联盟（ISU）的流程要求技术组找出每个技术元素，给出例如三周半跳（Triple Axel，规则代码 3A）的精确名称；每个名称对应当季规则表中的一个基础分值（BV），裁判另行给出 −5 到 +5 的执行等级（GOE）原始等级，去掉最高与最低后取平均，再按 BV 比例换算成执行分。基础分值与执行分逐元素相加形成技术分（TES），另有节目内容分（PCS）评价整套节目与音乐、节奏和编排的关系。

过去大多数动作质量评估模型把数分钟节目压成一个长时序信号，直接回归最终分数。这样做把“名称决定 BV” 这种规则固定量与“裁判判断执行质量” 混进同一预测，也使各元素的贡献难以逐项核查。原文在 FineFS 上用真值元素名称查 BV 并直接求和，完全不使用 GOE 或视频特征，得到的基础分总和与官方 TES 的 Spearman 秩相关系数为 0.93。这说明名称到 BV 的链条本身承载很强的分数信息；执行分仍须另行判断。

真正困难的是从完整节目视频中恢复这条中间链。时间上有两难：跳跃可能不足 1 秒，单个旋转只占其中一部分，而节目级特征常见为每秒 1 个；步法序列可能持续较久，精确名称仍会受一次旋转影响。结构上也难：FineFS 有 205 个精确名称，分布呈长尾，名称之间共享跳跃类型、旋转周数和技术等级等组成部分，并有 2A 与 3A 相差一整圈的序数关系；平坦的 205 类分类器缺少共享这些证据的显式结构，罕见名称因此更难学。

PCS 也有独立的信号问题。动作与编排是否符合音乐节奏，需要音频与视频共同判断；通用音频特征提供声学和节拍线索，而每个动作处在节拍周期内的连续相位需要额外编码。离本文最近的 RCS 已使用提供的元素名称查 BV，并从评分细则文本学习 GOE，它的名称来自输入。本文保留“BV 查表、GOE 单独判断” 的结构，把从视频恢复精确名称变成必须完成的视觉任务，并另设分支显式表示节拍相位。

### 双分支流程让 TES 沿规则查表，PCS 用音视频节奏融合

输入是一段节目视频 \(V\) 与伴奏音轨 \(A\)，输出为预测 TES 和 PCS。原文用两条分支：TES 分支只看视频，可写为 \(X_c\rightarrow\hat S\rightarrow\hat C\rightarrow\hat E\)，再对 \(\hat N\) 个元素求和；PCS 分支同时读取视频与音乐。Spot 固定选出 \(\hat N=12\) 个自由滑元素或 7 个短节目元素；每个元素带预测起止时间和跳跃、旋转或序列粗类，Spell 在 205 个精确名称中给出候选排序，Score 用候选名称查 BV 并预测 GOE，最后逐元素组装 TES。

#### 从 1 秒片段追踪特征

以 1 秒音视频片段作教学切片，观察单步张量如何对应整场流程。冻结视频语言编码器把视频映射为按秒抽取的上下文特征库 \(X_c\in\mathbb{R}^{T\times D}\) 和每 0.2 秒抽取的细节特征库 \(X_d\in\mathbb{R}^{5T\times D}\)。对这 1 秒片段，\(T=1\)，上下文只有 1 个时间标记，细节有 5 个时间标记；特征宽度 \(D\) 原文未披露。定位器只读上下文并回归元素起止边界与粗类；若定位到跳跃或旋转，就把区间内的上下文标记与细节标记一并送入命名器，若是序列则只用上下文。

要评完整场比赛，Spot 固定选出 12 个或 7 个元素。对第 \(i\) 个元素，Spell 给出候选名单 \(C_i\)，Score 用排名第 1 的名称查规则表得到 \(b_i\)；对跳跃则按归一化置信度把前 3 名候选的 BV 加权平均，同时以同样方式加权执行分的计算基数。Score 再从元素区间内的视觉、姿态和节目上下文预测执行等级，并按规则组合为该元素得分。原文明确说明，训练与推理时 Score 接收的都是 Spot 和 Spell 的实际预测；元素区间或名称采用模型自己的输出，真值只用于训练目标。这样命名错误会沿链路进入评分，评分结果也对应可部署的预测过程。

#### 音轨节拍与整场评分

音频支路的具体采样率、帧长、声道数和码率在原文中留白，因此同一 1 秒音轨对应的采样点数和音频标记数只能保留符号。可确定的是，原文从伴奏提取通用声学与节拍线索，把每个视觉上下文标记的时间 \(t\) 映射到相邻节拍 \(\beta_j\) 与 \(\beta_{j+1}\) 之间，计算拍内进度、整拍相位、小节相位、局部拍数、离最近拍距离和起音强度等 8 个节奏分量；投影后加到时间对齐的音频与视觉表示，连同一个节目级分数标记送入门控联合注意力，最后由节目级标记回归 PCS。由于音频特征维度与节拍数量未披露，这条支路的完整张量形状只能保留符号。

要区分检索与融合：Spell 用元素视觉特征与规则文本原型做余弦相似度检索，输出候选排序；时间中央凹和 PCS 门控注意力才把多路表示融合成新特征。整体是整场节目的一次前向计算。原文给出的推理路径到此前向为止，实时性与显存的量化指标留白。

### 时间中央凹补回秒下细节，原子补丁把名称周数变成共享方向

#### 定位与候选名称检索

定位阶段采用 ActionFormer 风格的无锚点时间检测器，在上下文特征金字塔的每个时间位置回归候选元素到起点、终点的距离，并判断其属于跳跃、旋转还是序列。原文为每个粗类写一份规则书引导的视觉描述，交给冻结文本编码器并归一化，得到类别原型 \(p_k\)；金字塔位置上的归一化视觉特征 \(z_{\ell,t}\) 与 \(p_k\) 的余弦相似度作为类别分数，分类用焦点损失，边界用平滑 L1 损失。网络层数、通道数、峰值筛选阈值和损失权重未披露。

命名阶段把 205 个精确名称逐一写成规则书引导的视觉描述，用同一冻结文本编码器编码并归一化为 \(p_f\)。给定定位区间，Spell 先得到该元素的归一化视觉特征 \(x_i\)，只在粗类与预测 \(\hat k_i\) 相同的候选集 \(F_i\) 内计算 \(s_{i,f}=\langle x_i,p_f\rangle\)，再按余弦相似度从高到低排列成 \(C_i\)。这是原型检索；与普通全连接分类相比，共享文本编码器让相关名称共享一部分表示。原文对相似度温度、交叉熵损失、边距和负样本采样方式保持留白，复现时应按这一检索式理解其得分。

#### 时间细节、旋转原子与示意

时间中央凹为每个已定位的跳跃或旋转并行构造两路表示。上下文流取整场 1 Hz 的 \(X_c\)，保留节目与相邻动作；细节流取元素执行区间内 5 Hz 的 \(X_d\)，补回秒下旋转。两路按同一时间坐标系加入位置编码，细节标记作为查询、上下文标记作为键和值做交叉注意力，使局部证据能对照定位阶段形成的上下文；随后把两路拼接，过一层自注意力，再由可学习查询汇聚成元素级视觉特征 \(x_i\)。步法序列只需要上下文；所有操作沿原时间顺序进行。

原子补丁解决冻结文本原型的拥挤。2A 与 3A 的文本往往只差旋转周数这一短语，冻结编码器会把它们压到近乎平行的方向，而规则上两者恰好相差一整圈。原文为旋转周数、技术等级等共享属性设可学习原子向量 \(\theta_a\)，初值为 0；某个名称中该属性的数值直接作为系数，再与其它原子贡献相加得到该名称的补丁 \(\Delta p_f\)。修正后的原型写成 \(p_f+\alpha\Delta p_f\) 后再按范数归一化，\(\alpha\) 控制补丁幅度，其数值原文未披露。由于初值为零，训练开始时仍是冻结文本原型，随后才学习出共享方向。

下面的示意图聚焦原子补丁中的旋转周数部分，用来呈现 2A 与 3A 在补丁前后的方向关系；完整评分流程还包括时间中央凹与后续查表、执行分判断。

![原论文 Figure 3：The two mechanisms in Spell.](/audio-research-portal/images/papers/2612.26562/figure-3-6aa9a0bbc5855eef.png)

*论文图 3：2A 与 3A 仅旋转周数不同；共享旋转向量分别乘 2 与 3 后，两原型由近乎平行变为张开（原论文 Figure 3）。*

图中，2A 的 2½ 圈与 3A 的 3½ 圈只改一个短语，未加补丁的 \(p_{2A}\) 与 \(p_{3A}\) 几乎平行；分别加上 \(2\theta_{\mathrm{rot}}\) 与 \(3\theta_{\mathrm{rot}}\) 后，向量末端张开到更宽角度。读图时把这一局部几何作用与时间中央凹及其它属性原子的效果分开理解。

### 评分头组合查表值、残差和参考差分，冻结编码器不参与更新

#### 评分特征、查表残差与参考差分

Score 先把元素执行证据变成评分特征 \(h_i\)。跳跃和旋转从细节库 \(X_d\) 的区间特征过一时间编码器，序列从上下文库 \(X_c\) 过对应编码器；另一路把 HRNet 从同一区间提取的二维人体姿态再过时间编码器。这些表示本身缺少元素顺序信息，模型因此拼接一个条件向量，编码元素序号、节目内相对位置、粗类及其它评分相关属性，最后与视觉、姿态表示拼接并投影为 \(h_i\)。原文未给出各编码器维度、层数及条件向量的全部字段。

名称检索得到 \(b_i\) 后，最终 BV 还包含一个从 \(h_i\) 预测的残差 \(\Delta b_i\)，修正值写成 \(\hat b_i=b_i+\Delta b_i\)。这一项对应两类偏差：Spell 可能挑错精确名称，不足周、起跳刃错误等执行问题也会改变 BV。对跳跃，查表值取前 3 名候选的置信度加权平均，执行分基数也按同样权重；对旋转与序列用排名第 1 的名称。原文只给出这一构造，BV 残差项的独立损失函数留白。

执行等级通过参考差分学习。对训练元素 \(i\)，设裁判等级去掉最高、最低后平均为 \(g_i\)；参考优先从同名训练元素随机抽取，同名样本缺席时退到同一粗类。成对头预测 \(\delta(h_i,h_r)\)，用平方误差同时约束 \(g_i-g_r\) 和交换输入顺序后的 \(g_r-g_i\)。这里的双向是同一对特征交换输入次序，用于约束差分的反对称性，视频时间顺序保持正向。

推理时，对每个元素按同样规则选 10 个固定训练参考，分别把预测差加到参考的已知等级上再取平均，得到 \(\hat g_i\)。规则因子 \(m_i\) 对晚段跳跃加成乘 1.1、对重复动作 REP 扣分乘 0.7，但只作用于 BV；执行分写成 \(0.1\beta_i\hat g_i\)，其中 \(\beta_i\) 不含 \(m_i\)，并按修正后的 BV、连跳中的最高价值跳跃或编排序列的 5 来确定。最终每个元素得分为 \(m_i\hat b_i+0.1\beta_i\hat g_i\)，再对 Spot 选出的 \(\hat N\) 个元素求和。

#### 冻结边界与推理方式

PCS 分支把 8 个节奏量投影后加到时间对齐的音频与视觉表示。音频标记 \(H_a\)、视觉标记 \(H_v\) 和节目分数标记 \(s_{\mathrm{PCS}}\) 拼成序列后，经过若干门控联合注意力块；每一块用依赖内容的门控逐标记调制联合注意力更新，最后由最终节目分数标记过回归头输出标量 PCS。

冻结边界上，视频语言编码器与文本编码器均冻结，时间检测器、命名注意力与投影、原子向量、评分头、门控融合和 PCS 回归头属于需要学习的部分。定位损失原文明确为焦点损失加平滑 L1，执行等级明确为成对平方损失；PCS 回归、原子补丁、名称检索以及各阶段如何安排优化顺序的目标和权重在原文中只作部分说明。原文还强调 Score 训练时使用自身预测，使训练误差沿真实预测链传播。

评分头在推理时使用 10 个固定参考，PCS 分支一次处理整场节目；原文的推理描述到一次前向计算为止。可训练参数量、总参数量、GPU 型号和显存开销在原文中留白。

### 在 FineFS 上统一重训后，TES 六列领先，PCS 仅一列让位

#### 同划分重训与统计口径

评测使用 FineFS，输入含原始节目视频、逐元素代码、时间边界、裁判等级以及官方 TES 与 PCS；采用与 Wang、Wang 和 Zhao（2025）相同的训练集与测试集划分。原文强调所有对比方法都在同一划分上从头训练，以统一比较条件；各自论文原数字仅作背景。样本数、节目时长分布、重复训练次数、置信区间和显著性检验等信息留白，因此小数点后差异的稳定性尚待确认。

每个节目类型报告 Spearman 秩相关系数（SRCC，越高越好）和原始官方分数的均方误差（MSE，平方分制，越低越好）。自由滑与短节目分别统计，“总体” 列把两类节目合并后按节目样本汇总，计算时使用合并样本自身的秩与均值；它等于对两类节目的两个 SRCC 或 MSE 做等权算术平均仅属特例，实际以样本合并为准。由于两类样本数未披露，总体列数值按原表保留，复现时也应以同一测试清单计算。不同表列对应不同节目集合与分数分布，比较 MSE 时以同列同设置为准。

#### TES 与 PCS 的逐列差异

TES 的 6 列均由本文方法领先。自由滑 SRCC 从最强对比方法 Mamba Pyramid 的 0.762 提到 0.830，MSE 从 131.115 降到 101.723；短节目 SRCC 从 0.774 提到 0.812，MSE 从 LUSD-Net 的 54.354 降到 32.286；总体 SRCC 从 LUSD-Net 的 0.859 提到 0.929，MSE 从 MS-LSTM 的 102.536 降到 56.322。TSA 的对应 SRCC 只有 0.483、0.444、0.545，MSE 为 604.143、175.810、324.079，体现统一重训下的表现；这些数字限用于本表设置。

PCS 上，本文方法在 3 类设置的 MSE 都最低：自由滑 47.960 对 MS-LSTM 的 56.539，短节目 9.213 对 LUSD-Net 的 13.124，总体 22.625 对 MS-LSTM 的 28.413。SRCC 在短节目为 0.892，高于 LUSD-Net 的 0.854；总体为 0.963，高于 LUSD-Net 的 0.953。自由滑 SRCC 则是 0.843，低于 LUSD-Net 的 0.867，也仅略高于 MS-LSTM 的 0.840，因此本文方法在多数 PCS 指标领先，自由滑 SRCC 的排序以表内数值为准。

这些结果说明显式规则链在 FineFS 同划分重训下很有效；元素级误差拆分、不同随机种子方差或人工复核等信息留白。Mamba Pyramid 的短节目 TES MSE 为 581.852，远高于其自由滑的 131.115，原文对此跨列现象的说明留白。自由滑与短节目的 MSE 对应不同节目集合，应各自在本列内比较。总体列按样本合并，节目类型比例会影响总体结果；复现时以论文同一测试清单为准。

### 消融显示检索、时间细节、BV 修正与参考评分各有作用，但并非每格都改善

#### 消融对比与例外

为了隔离各部件，原文给出 TES 消融结果。第一组改变 Spell 阶段，并让 Score 使用该变体的实际拼写输出重新训练；第二组只改变 Score 阶段，拼写输出保持完整模型固定。前一组反映整条预测链的联合差异，后一组对应单独替换评分模块。

| Mechanism | Free skating SRCC↑ | Free skating MSE↓ | Short program SRCC↑ | Short program MSE↓ |
| --- | --- | --- | --- | --- |
| Spell-stage ablations |  |  |  |  |
| w/o retrieval | 0.790 | 125.785 | 0.754 | 41.570 |
| w/o Foveation | 0.788 | 116.530 | 0.806 | 30.100 |
| w/o Atom Patch | 0.830 | 116.965 | 0.784 | 37.144 |
| Score-stage ablations |  |  |  |  |
| w/o BV residual | 0.826 | 105.996 | 0.812 | 33.517 |
| w/o reference | 0.799 | 119.559 | 0.800 | 33.150 |
| Ours | 0.830 | 101.723 | 0.812 | 32.286 |

逐列看，表中最后一行完整模型在自由滑 MSE 为 101.723，为组内最低；短节目 MSE 为 32.286，低于去掉检索、原子补丁、BV 残差或参考评分的行。去掉时间中央凹时短节目 MSE 为 30.100，低于完整模型，同时短节目 SRCC 从 0.812 降到 0.806，这一行构成需要保留的例外。自由滑 SRCC 上，完整模型 0.830 与去掉原子补丁的 0.830 并列；短节目 SRCC 0.812 与去掉 BV 残差的 0.812 并列。去掉检索在自由滑和短节目录得 SRCC 0.790、0.754，MSE 为 125.785、41.570；去掉参考评分录得 SRCC 0.799、0.800，MSE 为 119.559、33.150，均差于完整模型。去掉 BV 残差使自由滑 SRCC 为 0.826、MSE 为 105.996，短节目 MSE 为 33.517，短节目 SRCC 保持 0.812。第一组还重训了 Score，因此差异包含误差向后传播的变化，解读时应把整条链的联合作用纳入。

#### 原型相似度的结构变化

原型几何分析用于检验原子补丁是否把名称相似度从拥挤的文本空间改成符合规则组成与序数差距的空间。下面的两幅热图展示全部 205 个名称的成对余弦相似度；顺序为跳跃 1–156、旋转 157–200、序列 201–205，色标从 −1 到 1。

![原论文 Figure 4：Pairwise cosine similarity among all 205 element prototypes w/o and w/ Atom Patch.](/audio-research-portal/images/papers/2612.26562/figure-4-7023e4cc41996f38.png)

*论文图 4：205 个元素文本原型的成对余弦相似度：左侧为冻结原型，右侧加入原子补丁；色标范围为 −1 至 1（原论文 Figure 4）。*

冻结原型子图多数区域落在深红色高正相似度，说明大量名称在文本编码器下挤在一起；加入原子补丁的子图出现更清楚的红蓝块状差异和对角线结构，同时保留部分块内相似性。热图反映表示几何发生变化，检索准确率的结论要结合元素级消融一起看。

序数曲线进一步检查跳跃旋转周数与旋转等级的相对位置。上排比较 5 种跳跃在旋转周数 1 到 4 时相对周数 1 原型的相似度，下排比较 5 种旋转在技术等级 1 到 4 时相对等级 1 原型的相似度；左列为冻结原型，右列为加入原子补丁，纵轴余弦相似度范围为 0 到 1。

![原论文 Figure 5：Ordinal prototype geometry for jumps (top) and spins (bottom) w/o and w/ Atom Patch.](/audio-research-portal/images/papers/2612.26562/figure-5-7d75b8d6509dfa28.png)

*论文图 5：冻结原型与加入原子补丁后的序数相似度：上排随跳跃旋转周数变化，下排随旋转技术等级变化（原论文 Figure 5）。*

冻结列中，无论跳跃还是旋转，相似度随周数或等级增加都保持高位且下降很缓；加入原子补丁后，右上与右下子图的 5 条曲线都随距离增大而下降。右上子图在旋转周数 4 时，蓝色 Flip 曲线最低，约为 0.2；右下子图在等级 4 时，蓝色 CCoSp 曲线最低，约为 0.16，绿色 LSp 曲线最高，约为 0.48。这些极值只针对图中已画的 5 条曲线和所示横轴条件。曲线说明序数距离在余弦相似度中更可见；不同初始化、\(\alpha\) 或训练种子下的稳健区间原文留白，几何图的直接结论限于表示空间。

### 证据止于 FineFS、205 个名称与当前规则，复现还缺训练和部署细节

#### 数据与规则边界

本文结论首先受数据与规则限制。所有定量结果只在 FineFS 的 205 个精确名称、自由滑与短节目划分上得到；BV、晚段加成、REP 扣分、执行分基数与编排序列处理依赖论文引用的 ISU 规则版本。换到其它数据集、不同赛季分值表或出现 205 类之外的名称时，查表与原子结构是否仍有效没有验证。原文也把扩展到其它数据集和规则版本列为后续工作。

评测仍不够细。主结果没有方差、置信区间或显著性检验；消融说明模块联合有用，却没有隔离所有因素，例如去掉时间中央凹在短节目 MSE 上反而更低，提示时间细节、定位精度与评分回归之间存在未解释权衡。原文没有给出 Spot 的逐类召回、边界误差、Spell 在预测区间上的误差传播分解，也没有报告规则边界条件或失败动作案例。

#### 复现、公开状态与部署前提

复现信息有多处空缺：冻结视频语言编码器与文本编码器的具体模型名、音频特征提取器、特征宽度 \(D\)、原始视频帧率与分辨率、音频采样率与帧长或码率、优化器、学习率、批大小、训练轮数、损失权重、\(\alpha\) 数值、温度或采样规则均未披露。计算方面仅致谢提到部分计算使用 Baskerville 2 级高性能计算服务，未说明 GPU 或 TPU 型号与数量、训练耗时、参数量、显存、RTF 或端到端时延，因此不能据此承诺可实时部署或给出资源下限。

公开状态要分三件事：论文给出项目页面，现有资源归属记录将该网址标为第三方链接且当前可达，但这只能证明论文提到了该网址，不能据此确认作者已公开代码、训练权重或可直接运行的系统。FineFS 本身来自 Ji 等人的数据集，论文没有说明项目页面是否包含复现实验所需的数据划分、冻结编码器权重与预处理脚本。若要在工程中评估该方案，应先核对规则版本、205 类清单、同划分训练代码和冻结编码器是否能取得，再谈复现数值与部署成本。

总体看，这项工作最有价值的证据是把评分拆成可核查的中间量，并用受控重训显示规则对齐链条在 FineFS 上有效；代价是引入更复杂的时间细节、原型结构和音视频分支，而这些复杂度的参数、时延与跨规则泛化代价尚未测量。它适合作为规则对齐评分的研究起点，不宜在当前证据下被当作可直接部署或跨赛季通用的裁判替代。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露伴奏的采样率、声道数、帧长或步长、码率、前瞻延迟与 RTF；仅说明以相邻节拍时间计算拍内进度、整拍相位、小节相位、局部拍数、离最近拍距离和起音强度等 8 个节奏分量。
- **训练与评测数据**：FineFS，提供原始节目视频、逐元素代码、时间边界、裁判等级及官方 TES 与 PCS；共 205 个精确名称，其中 156 个跳跃、44 个旋转、5 个序列；含自由滑与短节目，采用与 Wang、Wang 和 Zhao（2025）相同的训练测试划分。样本数、节目时长分布与各集合比例未披露。
- **算力与训练耗时**：原文仅说明部分计算使用 Baskerville 二级高性能计算服务；未披露 GPU 或 TPU 型号与数量、训练步数、训练耗时或推理硬件。
- **核心超参数与配置**：上下文特征 1 Hz、细节特征 5 Hz；Spot 固定选 12 个自由滑元素或 7 个短节目元素；205 个精确名称；原子向量初始为 0，α 数值未披露；裁判等级范围为 −5 到 +5；推理选 10 个固定参考；跳跃查表用前三候选加权，晚段跳跃加成 1.1、重复动作 REP 扣分 0.7，执行分系数 0.1。优化器、学习率、批大小、训练轮数、损失权重与相似度温度原文未披露。
- **推理速度与部署开销**：原文未披露参数量、可训练参数量、RTF、端到端时延、吞吐或显存开销；推理需对 Spot 选出的 12 或 7 个元素分别比较 10 个固定训练参考，并运行独立的 PCS 音视频分支。
- **开源产物与协议状态**：论文给出项目页面；现有资源归属记录将该网址标为第三方链接且当前可达，但这不能证明作者已公开代码、训练权重或数据，也不能确认系统可直接运行。原文未说明数据划分、预处理脚本或冻结编码器权重是否随项目提供。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.26562v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同一 FineFS 划分上重新训练强基线后，TES 自由滑、短节目与 Overall 的 SRCC 和 MSE 共六列均优于对应最强基线。

- 核心优势：精确名称总体 Top-1/Top-3 为 63.7%/84.7%，高于全连接头的 51.7%/77.2%，并报告 Temporal Foveation 与 Atom Patch 的直接消融。

- 核心优势：规则对齐 Spot–Spell–Score 链使区间、精确名称、查表 BV 与 GOE 分别输出，Temporal Foveation 和 Atom Patch 分别针对亚秒证据与长尾序关系。

- 主要短板：仅验证 FineFS、205 个名称和文中 2018 规则，跨数据集及规则版本未测；精确名称仅在标注片段上统计，未报告 Spot 定位后的全链路准确率。

- 主要短板：PCS 支路未单独移除音乐、节拍或相位编码做消融；自由滑 PCS SRCC 为 0.843，低于 LUSD-Net 的 0.867，且若干子组反向结果无样本量或置信区间。

- 主要短板：固定元素数筛选阈值、候选并列处理、10 个参考选法及后段跳跃与 REP 触发条件未说明，并缺参数量、训练资源和推理时延测量。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
