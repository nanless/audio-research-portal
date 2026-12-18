---
title: "SyDH: An Audiovisual Speech Corpus of Audio-Driven Digital Humans"
date: 2026-12-17
draft: false
tags: [音频驱动视频生成, 音视频语音识别, 数据集, 数据集构建, 音视频]
categories: [论文速递]
description: "SyDH 用 Character Creator、Audio2Face 与 Unity 构建可参数控制的 3D 数字人视听语料，以 AV-HuBERT 和 Auto-AVSR 的 WER 作为语音可懂度的代理；在强噪声和未知说话人条件下，合成数字人视频把纯音频 WER 从 71.69% 降至 14.34%，但自然视频仍略占优，且尚缺真人听测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.26353"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SyDH：音频驱动数字人语料及其噪声下视听识别增益"
paper_digest_original_title: "SyDH: An Audiovisual Speech Corpus of Audio-Driven Digital Humans"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.26353v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.26353v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.26353v1.pdf"
paper_digest_version_manifest_sha256: "8196bfecd08dbfe216c229715873f9ad0f72a43fd4bd45ef6b305bc448c33ddd"
paper_digest_primary_task: "音频驱动视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-driven-video","label":"音频驱动视频生成"},{"facet":"task","id":"task.av-asr","label":"音视频语音识别"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "SyDH 用 Character Creator、Audio2Face 与 Unity 构建可参数控制的 3D 数字人视听语料，以 AV-HuBERT 和 Auto-AVSR 的 WER 作为语音可懂度的代理；在强噪声和未知说话人条件下，合成数字人视频把纯音频 WER 从 71.69% 降至 14.34%，但自然视频仍略占优，且尚缺真人听测。"
paper_digest_reader_sections: [{"heading":"噪声通信中，合成数字人能否补回面部语音线索","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"工具链把语音转成 52 个面部系数，再送入三维引擎","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语料拆分、四类动画参数与受控语音来源","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"识别端的独立微调与噪声混合协议","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"低信噪比下视听识别向纯视频上限收敛","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"照明、表情幅度、对称性与平滑度的序贯取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"代理指标、生态效度与公开资源各自能支持到哪一步","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Technical University of Berlin, Berlin, Germany"],"name":"Dinh Nam Pham"},{"affiliations":["Technical University of Berlin, Berlin, Germany"],"name":"Alexander Wißmann"},{"affiliations":["Friedrich-Alexander University of Erlangen–Nuremberg, Erlangen, Germany"],"name":"Jasmin Riegel"},{"affiliations":["Friedrich-Alexander University of Erlangen–Nuremberg, Erlangen, Germany"],"name":"Tobias Reichenbach"},{"affiliations":["Technical University of Berlin, Berlin, Germany"],"name":"Dorothea Kolossa"}]
paper_digest_abstract_sha256: "173ac89fb73a483490a779769f72554489cd1ae0716453d845840698fcffb350"
paper_digest_sidecars: {"citation.bib":{"sha256":"8316f6b5db180bda977fa163c1dd7ad75cd7271485a446f21ddecc04f5f7b1e0","url":"/audio-research-portal/client/papers/2026-12-17/2612-26353/citation.bib"},"citation.json":{"sha256":"329d09023e3365f7118a18b34615168045906fc091fe327098ebcccf98e320b0","url":"/audio-research-portal/client/papers/2026-12-17/2612-26353/citation.json"},"citation.ris":{"sha256":"e3100cb6b100f6899d73f73a48ff32301dbf3947762c90671da977a1eb69df2e","url":"/audio-research-portal/client/papers/2026-12-17/2612-26353/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"eb441eac623b0746595f0f844a44ab201b77a484bfff2a27b2f8e5c1de287308","url":"/audio-research-portal/client/papers/2026-12-17/2612-26353/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4992b587f4dc2a2a6b754498649a9e37b8de926b5985acb5c5ff803f7a2ca89d"
paper_digest_api_reader_plan_sha256: "c04cf55a737ed99551185044c9c94ec875968c35d2d2f9d39d9a6d152e0f159a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "586ec658e3b287b6b651a732f3da5b5e260b18a7953b698a9375a7511d73e3e9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "013b06938697bc1c079bfee1a4a66c2a9e5ae7a1b86b17c0766213c6611df552"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e6f373f175f9befeaf94aca5fb51e0a62e97852270c326633a5d1153131e6328"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SyDH：音频驱动数字人语料及其噪声下视听识别增益

> 英文题目：*[SyDH: An Audiovisual Speech Corpus of Audio-Driven Digital Humans](https://arxiv.org/abs/2612.26353v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)；[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.6/10 | 技术严谨 6.2/10 | 实验充分 6.0/10 | 清晰度 6.8/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Dinh Nam Pham：Technical University of Berlin, Berlin, Germany
- Alexander Wißmann：Technical University of Berlin, Berlin, Germany
- Jasmin Riegel：Friedrich-Alexander University of Erlangen–Nuremberg, Erlangen, Germany
- Tobias Reichenbach：Friedrich-Alexander University of Erlangen–Nuremberg, Erlangen, Germany
- Dorothea Kolossa：Technical University of Berlin, Berlin, Germany

## 📌 核心摘要

**问题与瓶颈：** 在噪声、远程通话或面部遮挡下，听者会额外依赖说话人口型理解内容，这种由视觉补充带来的改善称为音视频语音收益。现有说话人头部视频合成研究多追求视觉真实感，现有语料又多使用真人或只评价视觉质量；合成数字人（可在三维引擎中编辑和渲染的虚拟人）能否保留有助于语音理解的视觉线索，缺少大规模、可控且可复现的研究对象。

**核心思路与方法架构：** SyDH 的增量不是提出新的生成网络，而是把 GRID 固定句式语音语料、可编辑三维数字人、Audio2Face（A2F，由语音生成面部表情权重的工具）和 Unity 三维引擎串成可复用流程。以一段 3 秒源语音为例，语音先下采样为 16 kHz，A2F 以 60 fps 输出 52 个范围为 0.0–1.0 的 ARKit 面部表情混合形状（blendshape）权重，脚本再将其逐帧映射到数字人的形态目标；权重还可经过幅度缩放、左右对称化和时间平滑处理，最终在 Unity 中渲染成 1920×1080、60 fps、带转写的 3 秒视频。主集合使用 8 个数字人和 8 位源说话人，共 8,000 段视频；消融集合固定相同 1,200 段语音，在 16 种光照与动画配置下生成视频，共 19,200 段。全语料因此包含 27,200 段、22.6+ 小时、12 个数字人，最终配置为 sunny 光照、表现力缩放 \(k=1.25\)、对称参数 \(d=0\) 和平滑系数 \(s=0.3\)；A2F 和渲染不做模型训练，自动音视频语音识别（AVSR）模型则按各子集单独微调。

**关键实验与核心代价：** 作者先用 AV-HuBERT 在全部信噪比水平上的平均词错率（WER，越低越好 ↓）选择参数。表现力为 0.00 时面部静止，平均 WER 为 7.92%；非零设置的差异多不显著，\(k=1.75\) 的 2.12% 虽为该表 9 个取值中最低，却经人工查看被判为不自然，故改选数值次低的 \(k=1.25\)（2.29%）；平滑系数从 0.3 增至 0.9 时，平均 WER 由 2.58% 变为 2.95%，差异同样不显著。在未知说话人、信噪比 -16 dB 条件下，数字人视频的音视频条件使 AV-HuBERT 的 WER 从仅音频的 71.69% 降至 14.34%，使 Auto-AVSR 从 73.89% 降至 13.80%；论文同时称合成视频的帮助略小于自然视频。自动视频质量指标给出 SimpleVQA 4.17/5、VSFA 3.46/5、UVQ 4.22/5，口型同步置信度 LSE-C 为 4.20、同步误差距离 LSE-D 为 8.96；这些不是人工主观平均意见分（MOS，越高越好 ↑），论文没有报告人工 MOS、听者人数或相应置信区间，而制作端为等待 Unity 初始化完成、避免音频先于动画开始还需加入 0.2 s 预卷延迟。

**适用边界与深读导览：** 结果成立的前提是 GRID 固定句式、3 秒片段以及用两个自动 AVSR 系统的 WER 作为语音可懂度代理；作者明确说明仍需人类参与者实验，故“提升人类可懂度”尚不能由现有证据直接成立，语料也未覆盖自然对话、长时交互或经实测的端到端时延。阅读时应重点核查两点：一是人工查看否决 \(k=1.75\)、改选 \(k=1.25\) 的自然度判据是否可复现；二是合成人脸与自然人脸分别微调后，连仅音频输入的 WER 也发生变化，这会如何影响把差异归因于视觉线索。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/mtec-TUB/SyDH> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；仓库仅见文档框架（未检出代码/权重文件），许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 噪声通信中，合成数字人能否补回面部语音线索

电话、语音留言、播客等场景中，听者常只拿到声音；背景噪声、多人竞争说话和口罩会削弱语音，口型和面部动作提供的补充信息随之减少。人脑在困难条件下会把听觉与视觉线索合并，视觉让语音识别率提升的现象称为视听增益。论文要回答：语音驱动的合成数字人视频能否在噪声中提供有用的视觉线索。

路线选择上，二维说话头视频可追求高视觉逼真度，结构编辑和三维引擎接入需要额外处理；原始三维扫描或神经渲染与标准制作流程的衔接也较复杂。SyDH 采用可重拓扑、已绑定骨骼的三维数字人，用 Character Creator 建角色、Audio2Face 从音频产生 ARKit 面部系数、Unity 实时渲染，并允许独立控制照明、口型强度、左右对称性和时间平滑度。

在可懂度评估上，论文以视听语音识别（AVSR）的词错误率（WER）作为语音可懂度的计算代理：WER 越低越好，加入视频后相对纯音频的 WER 降幅被解释为视听增益。这个代理把同一语音、同一数字人和同一噪声网格上的比较固定下来，便于重复。真人听测是独立环节，相关边界在实验部分统一讨论。

### 工具链把语音转成 52 个面部系数，再送入三维引擎

SyDH 的生成流程把现成工具按三维内容制作流程串联，继承 Audio2Face 的面部动画、Unity 的场景与渲染控制，并把每个环节的输入输出留在可检查的中间表示上：音频先变成 ARKit 系数，再映射为角色骨骼可驱动的混合形状，最后成为视频帧。

主链沿音频与角色两条分支在 Unity 中汇合，关键中间产物是 ARKit 系数与数字人角色。

![原论文 Figure 1：Overview of the pipeline for SyDH.](/audio-research-portal/images/papers/2612.26353/figure-2-84a30a5ff2f9b089.png)

*论文图 2：SyDH 生成流程：Audio2Face 与 Character Creator 两路进入 Unity，经参数和渲染输出说话头视频（原论文 Figure 1）。*

图中上半支从音频进入 Audio2Face，输出 ARKit 系数；下半支由 Character Creator 产生数字人；两支在 Unity 的载入场景环节汇合。Unity 内参数模块作用于角色动画，渲染模块输出说话头视频。参数模块对应照明、表情强度、对称性与时间平滑等后处理控制。整个生成端沿用已有模型与渲染资源，训练发生在后文的识别评测器一侧。

#### 1 秒语音如何走到 60 帧视频

Audio2Face 使用 Omniverse 中 Mark 模型 2023.2.0，原文将语音降采样到 16 kHz，把 ARKit 混合形状的目标帧率设为 60 帧/秒，并打开自动情绪检测。每帧有 52 个系数，每个代表一个面部特征，如噘嘴或张嘴，取值从 0.0（中性）到 1.0，可细粒度控制表情。Audio2Face 输出 USD，随后脚本逐帧抽取混合形状权重并存入 JSON，再交给 Unity。

用一个贯穿本节的 1 秒片段说明流程：按 16 kHz 采样率，1 秒对应 16,000 个采样点的时间长度；输入 Audio2Face 后得到 60 帧、每帧 52 个系数，可整理成形状为 \(60\times52\)、元素范围在 0.0 到 1.0 的张量。Unity 的 C# 脚本以自定义字典把这些 ARKit 名称映射到角色绑定目标，例如把 jawOpen 映射为 Merged_Open_Mouth。渲染端以 60 帧/秒输出 60 帧 1920 × 1080 px 画面，组成这 1 秒视频；可复核的中间表示到 ARKit 系数、JSON 与 Unity 映射这一层。

#### 渲染控制、前置延迟与实时性边界

Unity 场景把虚拟相机放在眼平高度，初始坐标为 X=0、Y=1.65、Z=0.42，并随角色身高调整 Y 轴；水平视场角为 82°。画面应用锐化强度为 2.0 的时间抗锯齿，并叠加来自 Virtual Human Project 工具包的轻微呼吸和上身摆动，以免角色完全静止。脚本按 60 帧/秒逐帧写入混合形状，并加入 0.2 s 前置延迟，避免音频先于动画开始。

论文称 Audio2Face 支持实时流式处理，脚本也按实时渲染设计，而且相较神经渲染所需算力更小。0.2 s 是启动对齐延迟；端到端前瞻窗口、语音到首帧时延、RTF、吞吐、显存和单条推理耗时属于另一组实时指标。整套流程是音频到面部动画的前向生成，训练集中在后文识别评测器，Audio2Face 权重保持已有状态。

### 语料拆分、四类动画参数与受控语音来源

#### 语料组成与拆分

SyDH 共含 27,200 条音频驱动数字人视频，来自 12 个数字人，总时长 22.6 小时以上；每条都是 3 秒 MP4，分辨率 1920 × 1080 px、帧率 60 帧/秒，并附转写文本。语料分两部分：SyDH-main 从 GRID 的 8 名说话人（9、10、11、12、14、15、16、18）各取 1,000 条，共 8,000 条、6.67 小时，按 80%、10%、10% 划分训练、验证和测试，并保持各划分中的说话人分布均匀；GRID 的 13 与 17 号被排除，因为原始数据至少各有 1 条面部不可见的问题片段。

消融集把 4 个数字人与 GRID 的 4、5、6、7 号说话人按性别匹配，每个说话人随机取 300 句，得到 1,200 条唯一音频；同一批音频在 16 种参数设置下各生成一次，共 19,200 条、16 小时。每个设置内按 70%、15%、15% 划分训练、验证和测试，而且各设置的语音材料、说话人、数字人、环境和划分保持一致，只有待考察参数不同。

选 GRID 的固定语法和标准化录制，以先控制混淆因素：GRID 的固定语法和标准化录制约束了词上下文、句长、词表、背景、照明与姿态；34 名说话人各提供 1,000 条长 3 秒的语句和自然说话头视频，既支持说话人特异实验，也让合成视频能与同一语音对应的自然视频比较。语句语义和语言多样性有限，结论适用于受控句法下的比较。

#### 参数公式与照明画面

可控后处理逐帧作用于混合形状系数。照明有 4 个预设；表情强度把系数 \(v_i\) 按 \(v'_i=\min\{v_i\cdot k,1.0\}\) 缩放，\(k\) 从 0.0 的静态脸到 2.0，以 0.25 递增，眼睛和眉毛保持原系数，以免产生不自然伪影。这里 \(v_i\) 是第 \(i\) 帧某面部特征的系数，\(k\) 是表情强度缩放因子，\(v'_i\) 是缩放后并截断到 1.0 的系数；下一动作是把新系数写回该帧混合形状。对称性参数 \(d\) 从 0 到 1：对左右成对系数 \(a_i\) 与 \(b_i\)，先算均值 \(c_i=(a_i+b_i)/2\)，再按 \(a'_i=\operatorname{lerp}(a_i,c_i,d)\) 与 \(b'_i=\operatorname{lerp}(b_i,c_i,d)\) 向完全对称插值，\(d=0\) 保留 Audio2Face 原始不对称，\(d=1\) 强制对称。\(c_i\) 是对称目标值，\(d\) 控制向该目标靠拢的步长比例。

时间平滑对每个系数 \(w_i\) 使用指数滑动平均 \(w'_i=\operatorname{lerp}(w'_{i-1},w_i,1-s)\)，\(s\in[0,1]\)；\(s=0\) 对应无额外平滑，\(s=1\) 会按递推完全保持上一帧状态。这里 \(w_i\) 是当前帧输入系数，\(w'_{i-1}\) 是上一帧平滑结果，\(1-s\) 是当前帧权重；计算得到 \(w'_i\) 后再作为下一帧的上一状态。平滑因子越大越能抑制抖动，口型响应也随之变慢；这一取舍在消融部分用 WER 和动画响应共同判断。第一帧初值及按系数分组的处理方式属于实现层细节。

照明差异在画面上最直观，可先用同一数字人的 4 种预设看变量如何改变口周可见性。

![原论文 Figure 2：A talking head of SyDH with different lighting presets.](/audio-research-portal/images/papers/2612.26353/figure-1-6adb5a4f2be4ee9e.png)

*论文图 1：同一数字人的四种照明预设：Shady、Neon、Sunny 与 Well-illuminated（原论文 Figure 2）。*

4 种预设中，Shady（A）用偏暗的暖色背景，脸部阴影更重；Neon（B）带紫色与青色侧光；Sunny（C）是蓝色渐变的日间背景；Well-illuminated（D）是均匀灰色照明。4 种预设只改变环境预设，语音与角色身份保持一致，因此可作为受控照明比较；阴影是否实际遮住口型要结合后面的识别结果判断。

### 识别端的独立微调与噪声混合协议

#### 冻结的生成端与受训识别端

SyDH 的生成端调用已训练的 Audio2Face、Character Creator 资源和 Unity 渲染，训练集中在作为评测器的 AVSR 模型：AV-HuBERT 先在大规模数据上预训练，并由 Anwar 等人在 MuAViC 上微调；SyDH 的每个动画设置再用对应子集训练一个独立实例。Auto-AVSR 作为结构不同的第二个评测器，用于检验结果是否依赖 AV-HuBERT。视听模型把音频和视频两路输入联合用于预测，内部融合层公式属于模型细节；这条流程属于多模态特征融合，SyDH 侧对应音频驱动的帧生成，候选片段检索模块位于另一类系统。

#### 噪声、解码与已知未知差异

AV-HuBERT 的预处理沿用原文：裁剪嘴部区域、转灰度、降采样到 25 帧/秒。微调使用自回归交叉熵损失，优化器为 AdamW，学习率为 \(10^{-4}\)，权重衰减 0.01，预热比例 0.08，训练 50 个轮次，并以验证集 WER 做耐心值为 5 的早停。它按时间顺序根据已见词元预测后续词元，属于识别端训练与解码；生成端对应音频到视频的前向流程。验证统一在 −9 dB 的含噪条件下进行，因为该信噪比接近 GRID 的 SRT50，即听者能正确理解 50% 词的信噪比，原文认为视觉线索的贡献在此附近最大。

训练时使用嘈杂人声噪声，把语音与从 MUSAN 语音子集（20.35 小时）中随机抽取的 3 个样本混合；每个训练轮次都给各样本重新生成噪声混合物，信噪比从 9、6、3、0、−3、…、−9 dB 中随机采样。微调后，模型在干净音频以及 12、9、6、…、−12 dB 的含噪测试集上评估；图 4 进一步展示到 −14 和 −16 dB。训练时每轮重新采样噪声混合物，而测试在同一组信噪比网格上比较，这区分了训练时随机增强与测试时的受控条件。

Auto-AVSR 采用不同的面部识别与解码流程，但按其协议复用 AV-HuBERT 的预处理、超参数和训练策略。其解码使用束宽 10、仅注意力解码得分、长度惩罚为 0，且不使用外部语言模型。这样可以在两个独立识别系统上观察视听增益；人体听测是后续独立环节。

每个参数设置都用自己的训练集微调一个模型，并在对应测试集上比较。主集测试说话人在训练中出现，故图 4 称已知说话人；消融集所用的 4 名 GRID 说话人属于主集训练之外，故称未知说话人。由于比较时保持源句、数字人、噪声和划分相同，差异主要落在视频或音频条件上；已知与未知同时对应不同子集大小和模型，二者的差值包含说话人和子集因素。

### 低信噪比下视听识别向纯视频上限收敛

#### 四个面板如何比较

结果部分先看主问题：在相同测试说话人与噪声网格上，纯音频、纯视频、视听 3 种输入，以及自然 GRID 视频与合成数字人视频，会给出怎样的 WER。WER 越低越好；信噪比从左侧的干净音频与 12 dB 向右降到 −16 dB。已知说话人使用 SyDH-main 测试集，未知说话人使用最终消融子集测试集；自然与合成模型各自在对应训练视频上微调，因此比较的是两种训练与测试视频条件，每套权重在对应视频条件上运行。

![原论文 Figure 4：WER across SNRs (including clean) for AV-HuBERT and Auto-AVSR, fine-tuned on SyDH-main (Syn.) and…](/audio-research-portal/images/papers/2612.26353/figure-4-8013fca72a332448.png)

*论文图 4：AV-HuBERT 与 Auto-AVSR 在已知、未知说话人及不同信噪比下的纯音频、视听与纯视频 WER（原论文 Figure 4）。*

这组四面板曲线按行分 AV-HuBERT 与 Auto-AVSR，按列分已知与未知说话人。每个面板中空心圆是纯音频、实心方块是视听、点状水平线是纯视频参照；蓝色与橙色分别对应自然与合成分支。纵轴截到 40%，低信噪比下纯音频曲线越过上界后，其具体数值超出图示范围；原文正文在特定点给出数值。纯视频只有视觉输入，其 WER 在各信噪比下为常数；视听曲线在极低信噪比下向对应的纯视频水平靠近，说明此时音频贡献减弱、识别主要依赖视觉。

干净和较高信噪比时，各条纯音频与视听曲线都在低 WER 区间，视觉线索提供的改进有限。随着信噪比下降，纯音频 WER 快速上升，视听曲线上升更慢，二者差距扩大；在最差条件，视听识别趋近纯视频所限定的水平。这个形状在 AV-HuBERT 与 Auto-AVSR、已知与未知说话人 4 组组合中都出现，支持视听增益在多个解码器与说话人条件下重复出现。

原文给出未知说话人在 −16 dB 的合成条件例子：AV-HuBERT 从纯音频的 71.69% 降到加入合成数字人视频后的 14.34%，Auto-AVSR 从 73.89% 降到 13.80%。已知说话人的整体 WER 低于未知说话人，但原文也指出，在强噪声下用数字人微调的模型其纯音频 WER 反而低于自然视频训练的基线；作者推测识别器学到了更稳健的听觉特征，以补偿信息较弱的合成视觉线索。这是对训练后模型的解释，对应识别器特征变化，音频信号本身保持同一来源。

自然视频与合成视频的对比需要保留代价。原文结论是合成说话头视频略不如自然视频有用；在低信噪比视听曲线上，自然分支通常更低，而合成分支的视听 WER 因纯音频基线也不同，单看视听绝对差会混入基线差异。共同点是两者都能在强噪声下把识别从灾难性错误拉回个位数到十几个百分点的区间；这些是合成或自然视觉与音频联合输入后的 WER，对应语音识别表现，与自然度评分和听者主观收益属于不同测量。

#### 质量与同步指标

论文还对 SyDH-main 测试集做无参考质量评估。图像方面每秒抽 1 帧，得到模糊检测累计概率 CPBD 0.537 和 NIQE 10.77；前者作者称超过既有说话头模型，后者作者称优于参考文献报告的方法。视频方面，VSFA、SimpleVQA 与 UVQ 的预测得分分别为 3.46、4.17、4.22，满分为 5；它们是对 MOS 的模型预测，听者打分属于另一类评估。同步方面，LSE-D 为 8.96（越低表示音视频特征距离越近），LSE-C 为 4.20（越高表示同步置信度越高）。这些数值对应画面清晰度、预测观感与同步性，语音可懂度的人体评测在实验部分单独讨论。

### 照明、表情幅度、对称性与平滑度的序贯取舍

#### 照明与对称性曲线

消融实验用 4 个数字人和 GRID 的 4 名说话人，共 1,200 条音频；每个候选设置单独生成子集、独立微调识别器，并在相同划分上测 WER。由于逐参数全组合搜索成本高，论文采用贪心顺序优化：从 \(k=1.0\)、\(d=0.0\)、\(s=0.0\) 出发，先只变照明，锁定结果；再依次考察表情强度、对称性与时间平滑，每步锁定当时选中的取值。这个设计隔离单步比较，参数交互作用由后续实验另行检查。

照明与对称性按信噪比画成两组曲线，纵轴均为 WER，越低越好。

![原论文 Figure 3：Test performance of fine-tuned AVSR models as a function of lighting and symmetry, evaluated at…](/audio-research-portal/images/papers/2612.26353/figure-3-2e4c8f947c7c2f81.png)

*论文图 3：四种照明与两种对称设置在干净音频到 −12 dB 下的 WER 曲线（原论文 Figure 3）。*

左面板比较 4 种照明，横轴从干净音频与 12 dB 向右降到 −12 dB；右面板比较 d=0 与 d=1。两个面板的纵轴上限均为 12%。在 −12 dB 端，左面板的 Shady 橙线最高，约 8.6%，其余预设约在 6% 到 7% 附近；右面板 d=0 的黑实线低于 d=1 的粉色虚线。这里的最高与最低对应相应面板和指定信噪比条件，外推到更高信噪比或完整参数空间需要额外数据。

照明上，Shady 明显最差，作者认为阴影部分遮住口型；Neon、Sunny、Well-illuminated 之间差异很小且统计上不显著。可能原因是 AV-HuBERT 需要裁剪嘴部并转灰度，削弱了照明作用，而且其训练数据含多种照明，模型可能对照明较不敏感。由于 Sunny 的 WER 表现被作者认为最好，加之已有研究提示用户偏好日间照明，后续固定选 Sunny。对称性上，原始的不对称输出在所有信噪比下表现优于强制对称，作者将其与自然说话时口腔运动存在不对称联系起来，因此保留 \(d=0\)。

#### 平均 WER 与选择规则

表情强度在各信噪比上的平均 WER 为：\(k=0.00\) 时 7.92%，非零设置介于 2.12% 到 2.91%，其中 \(k=1.75\) 最低为 2.12%，\(k=1.25\) 次低为 2.29%。静态脸 7.92% 明显更差，说明没有面部运动时缺失视觉线索；非零设置之间原文只称差异边际且不显著。人工查看又发现 \(k=1.75\) 的面部动作不自然，于是选择更自然且平均 WER 第二低的 \(k=1.25\)。时间平滑因子的平均 WER 分别为 \(s=0.00\) 时 2.65%、0.30 时 2.58%、0.60 时 2.84%、0.90 时 2.95%，差异不显著；论文选择数值最低且能抑制过度抖动的 0.30。

这些平均 WER 是各信噪比条件下模型 WER 的平均；若按样本合并后以总错误词数除以总参考词数重新计算，会得到另一种语料级 WER 口径。原文称对所有 WER 计算了 95% 置信区间，正文给出作者明说的显著性与不显著性判断；小数点后 2 位的差异需要结合区间解读。最终参数为 Sunny、\(k=1.25\)、\(d=0\)、\(s=0.30\)，它是序贯筛选与人工自然度检查的共同结果。

### 代理指标、生态效度与公开资源各自能支持到哪一步

#### 人体证据与实验边界

最关键的缺口是没有任何真人被试的语音识别率、主观 MOS 或脑电、行为读数。论文用两个大型预训练 AVSR 系统代理语音可懂度，虽然引用了它们表现人类样视听效应（包括 McGurk 效应）的研究，却也承认大规模训练可能忽略人的感知特点。因而，前述大幅 WER 下降证明的是该识别器在给定合成视觉输入下的改善，不能写成“数字人让人听懂了固定比例的语音” 或保证实际沟通收益。

实验范围也有限。GRID 的固定句法和有限词表刻意排除语境与语言多样性，只有 12 个数字人、4 种照明预设和离散动画取值；贪心锁定无法覆盖参数交互，−16 dB 等极端点还超出常规测试网格到 −12 dB 而出现在扩展图里，图中超过 40% 的音频曲线又被截断。原文没有给出逐点置信区间数值、真实部署环境的剂量效应或不同语言、年龄、设备与相机视角的系统测试，因此这些方向只能视为未验证范围。

#### 部署与复现条件

部署层面，论文说明 3 秒片段为 1920 × 1080 px、60 帧/秒，并声称工具链具备实时流式潜力，但没有给出 RTF、语音到首帧延迟、吞吐、显存、码率或低带宽传输实测；0.2 s 前置延迟只解决音频与动画起点错位。相机位置、固定视场角和受控照明也不是移动端或远场视频会议的完整条件。因而可以用它研究受控实验，却不能据此承诺交互式虚拟人服务已达到某种时延与算力预算。

开放状态需分项看。作者 GitHub 仓库当前可访问，README 对安装有说明但覆盖并不完整；论文声明公开完整 Unity 工程与 SyDH 语料并给出视频下载链接，采用 CC BY-NC 4.0 非商业许可。Character Creator 本身是授权工具，但论文称直接用项目中已有的角色可以不再依赖该商业软件进行复现。当前证据没有说明发布可独立运行的 Audio2Face 模型权重，也不能仅凭仓库可访问就保证所有资产、下载和 Unity 工程可在任意机器上直接运行；涉及商业部署还需自行核对第三方许可。

如果要在语音、音乐或音频研究中复用这套结果，合理做法是把识别 WER 作为筛选工具，而不是终点：同时保留纯音频、纯视频、视听和自然视频对照，报告已知与未知说话人、各信噪比及置信区间，并对最终参数做正式人体听测。SyDH 的价值在于把数字人外观、动画后处理和噪声条件做成可重复对照，同时暴露了一个重要代价：更低的代理 WER 可能对应作者人工查看后认为不自然的极端表情，因此统计最优、视觉自然与真实可懂度必须分开判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音在进入 Audio2Face 前降采样到 16 kHz；ARKit 混合形状目标帧率为 60 帧/秒；输出为 3 秒、1920 × 1080 px、60 帧/秒的 MP4，并带转写。Unity 脚本加入 0.2 s 前置延迟。原文称支持实时流式并采用实时渲染设计，但未披露音频码率、视频码率、端到端前瞻、RTF 或实际时延。
- **训练与评测数据**：语音取自 GRID。SyDH-main 使用 8 名说话人各 1,000 条，共 8,000 条、6.67 小时，按 80%、10%、10% 划分；消融集用 4 名说话人各 300 条，共 1,200 条，生成 16 个各 1 小时的变体、合计 19,200 条，并按 70%、15%、15% 划分。AV-HuBERT 在每个设置对应训练集上独立微调，训练噪声取自 MUSAN 的 20.35 小时语音子集；Auto-AVSR 复用该训练与预处理协议。
- **算力与训练耗时**：原文未披露训练、微调或生成所用 GPU/CPU 型号、数量和总耗时；生成端使用 NVIDIA Omniverse 中 Audio2Face 的 Mark 模型 2023.2.0，合成视频由 Unity 渲染。
- **核心超参数与配置**：Audio2Face 输入 16 kHz、输出 60 帧/秒与每帧 52 个 ARKit 系数，自动情绪检测开启；最终参数为 Sunny 照明、表情强度 1.25、对称参数 0、平滑 0.30。AV-HuBERT 微调使用 AdamW，学习率 0.0001，权重衰减 0.01，预热比例 0.08，训练 50 个轮次，以 −9 dB 验证集 WER 按耐心值 5 早停；批大小等其余设置沿用所引工作，原文未逐项列出。Auto-AVSR 使用束宽 10、长度惩罚 0、仅注意力解码得分且无外部语言模型。
- **推理速度与部署开销**：原文未报告 RTF、吞吐或显存；仅报告 Unity 脚本的 0.2 s 前置延迟，并声称 Audio2Face 可实时流式、脚本按实时渲染设计、总算力低于神经渲染。参数量、单条时延与整批耗时均未披露。
- **开源产物与协议状态**：作者 GitHub 仓库目前可访问，README 在安装方面有说明但当前内容不完整；论文声明公开完整 Unity 工程与 SyDH 语料并给出视频语料下载链接，许可为 CC BY-NC 4.0 非商业用途。Character Creator 为授权工具，但可用随项目提供的角色复现；未说明发布 Audio2Face 模型权重，仓库可访问不等于项目在所有机器上可直接运行。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.26353v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：构建 27,200 段、22.6+小时、12 个数字人的语料，主集与固定源语音的 16 配置消融集规模清楚。

- 核心优势：在未知说话人和 -16 dB 条件下，两个 AVSR 系统均显示音视频收益，AV-HuBERT 的 WER 由 71.69% 降至 14.34%。

- 核心优势：给出三维角色、Audio2Face 与 Unity 的可编辑生成链路及缩放、对称、平滑后处理公式，变量控制较清晰。

- 主要短板：核心语音可懂度结论仅由 AVSR WER 与自动质量指标代理，未报告人工听测、听者人数或 95% 置信区间端点。

- 主要短板：参数采用顺序锁定搜索而非全因子设计，k=1.75 改选 k=1.25 依赖人工查看自然度但缺查看者数量与评分尺度。

- 主要短板：合成视频与自然视频分别微调后仅音频 WER 也变化，现有设计未分离音频编码器变化与视觉线索本身的作用。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
