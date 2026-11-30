---
title: "HumanCtrl-Bench: Evaluating Controllability in Human-Centric Audiovisual Generation and Editing"
date: 2026-11-30
draft: false
tags: [音视频生成, 语音克隆, 基准设计, 基准测试]
categories: [论文速递]
description: "针对可辨认人物与嗓音在新对白新动作与选择性编辑中的控制问题，HumanCtrl-Bench 用 606 个单多人实例与 3,030 个输出建立属性转移与演员绑定及源保留的统一评测，发现 Wan 3.0 在任务条件与 MiMo 清单的总体平均名次上居首而 Kling 4.0 在多项视觉与音频制作质量估计量上居首，代价是各结论仅在其各自可比子集与原生量纲下成立且小样本与缺测限制推广。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.36824"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以人为中心的声音画面生成与编辑可控性评测"
paper_digest_original_title: "HumanCtrl-Bench: Evaluating Controllability in Human-Centric Audiovisual Generation and Editing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.36824v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.36824v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.36824v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对可辨认人物与嗓音在新对白新动作与选择性编辑中的控制问题，HumanCtrl-Bench 用 606 个单多人实例与 3,030 个输出建立属性转移与演员绑定及源保留的统一评测，发现 Wan 3.0 在任务条件与 MiMo 清单的总体平均名次上居首而 Kling 4.0 在多项视觉与音频制作质量估计量上居首，代价是各结论仅在其各自可比子集与原生量纲下成立且小样本与缺测限制推广。"
paper_digest_reader_sections: [{"heading":"以人为中心的可控生成要同时管住像谁像什么嗓音和改动范围","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"八个家族与 606 个实例把参考角色绑定到具体演员","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从参考证据核查到可比均值的条件测量链路","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"不同量纲的差值如何变成可加权的组内名次","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"条件分数与独立清单在各自可比子集上各有所长","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"质量估计、人工评分与范围外改动的诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、复现核对与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["JD Technology, JD"],"name":"Xiyang Li"},{"affiliations":["JD Technology, JD"],"name":"Tengjie Li"},{"affiliations":["JD Technology, JD"],"name":"Tao Liu"},{"affiliations":["JD Technology, JD"],"name":"Rong Qin"},{"affiliations":["JD Technology, JD"],"name":"Ke Lin"},{"affiliations":["JD Technology, JD"],"name":"Youzheng Wu"},{"affiliations":["JD Technology, JD"],"name":"Xiaodong He"}]
paper_digest_abstract_sha256: "37aaa6e9e52c3ddb3c29b10352f8d6e0904cc1087a853d1e0391867222a0f3c9"
paper_digest_sidecars: {"citation.bib":{"sha256":"553ec09e9025a44ab340b7cf9719b2b9364601d918eb97b8ba0e55cea922f51b","url":"/audio-research-portal/client/papers/2026-11-30/2611-36824/citation.bib"},"citation.json":{"sha256":"3856843bd3187dc42d6e3166e33c7af440ab8983af5f4c48954c9a9ed31bfee4","url":"/audio-research-portal/client/papers/2026-11-30/2611-36824/citation.json"},"citation.ris":{"sha256":"1c0cbd1acb1ec554bb950a6ba2e55959d9abc996dbc4f5a1c4273b32097a858b","url":"/audio-research-portal/client/papers/2026-11-30/2611-36824/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2b7dabfe6eb998b016930c3c20f9551c8140ad410d1b9ac3ad67e61a65f455e0","url":"/audio-research-portal/client/papers/2026-11-30/2611-36824/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6ca724f2bf9fd0890aa4777636333b3723b052415a78f7d764f4916b58a7a8de"
paper_digest_api_reader_plan_sha256: "75e62ce4ccdcc96eecdc60c6888e4574fba2cc12bd215fa6e05015c0133f3d41"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3cbea9bc3c21ae93b3e5d1ad6c9616409f4cd6d7f8cfdfc7e80bbe86389c6f4f"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "9f77299eefe72d3df8c60ee4dd016214e6a8df0a17bca502ffb58fb4914f62f6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7605c1f1e74f3aaff26cbc338fc7e03eed7377b300a95d9e74a620fee9fda8d8"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c86c92d67b9eae350e03fa2bde5fd353f7f08b0dcb79ccf4b698e2991b72aa2d"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 以人为中心的声音画面生成与编辑可控性评测

> 英文题目：*[HumanCtrl-Bench: Evaluating Controllability in Human-Centric Audiovisual Generation and Editing](https://arxiv.org/abs/2611.36824v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Xiyang Li：JD Technology, JD
- Tengjie Li：JD Technology, JD
- Tao Liu：JD Technology, JD
- Rong Qin：JD Technology, JD
- Ke Lin：JD Technology, JD
- Youzheng Wu：JD Technology, JD
- Xiaodong He：JD Technology, JD

## 📌 核心摘要

**问题与瓶颈：** 以人为中心的音视频制作需在保留可识别身份与音色的同时更换对白、动作与场景，输入涵盖人物肖像、表演参考视频、音色参考音频、文本说明与待编辑源视频，输出为新表演或改写后的视频与配音。现有参考条件模型常将同一参考中的多属性耦合，如表演视频同时携带示范者身份与场景，音色样本同时携带原台词，因而难以只取动作或只取音色并绑定到目标人物，多人轮替时更易错配。编辑还要求明确保留未指定内容，如换脸时保留服装与原声，换背景时保留前景交互，而已有基准多只覆盖单侧生成或编辑，缺少对属性转移、人物绑定与源保留的统一检验。

**核心思路与方法架构：** 核心洞察是将可控性拆为属性转移、人物绑定与源保留三维，并用共有案例均值与组等权平均名次分别刻画单项保真与总体排序。基准构建先统一 8 个家族共 606 个案例，其中 298 个单人、308 个多人，每个案例标注参考角色、目标人物、对白归属与受保护范围，并按 5 个模型接口改写提示与保存映射以便溯源。条件测量沿生成信号选用 ArcFace 身份、DINO 人体与服装、CLIP 外观、字符错误率（character error rate, CER, ↓）与词错误率（word error rate, WER, ↓）、ECAPA-TDNN 音色余弦、端点姿态与开场偏移等指标，只在五模型均有完整记录的共有案例上取均值。核查与质量层用多模态大语言模型（multimodal large language model, MLLM）按 0-4 分核查表独立打分，并用 MUSIQ、DOVER++ 与 Audiobox 等冻结估计量补充视觉、运动与音频质量，所有被测生成模型均作冻结推理而不更新参数。

**关键实验与核心代价：** 在 503 个可排序案例的任务条件比较中，Wan 3.0 以平均名次 1.625 低于 Seedance 2.0 的 3.000 与 Seedance 2.5 的 3.250，居总体第一，该名次经 16 个任务与单双人组等权平均并与各指标共有均值使用不同案例集。在 131 个共有音色参考案例上 Wan 3.0 音色余弦为 0.622 居最高，而全部 137 个案例的 CER 以 Kling 4.0 的 2.02% 最低，MiMo 核查的总体平均名次同样以 Wan 3.0 居首。在 606 个共有案例的质量估计中，Kling 4.0 的 MUSIQ-SPAQ 为 65.762 高于 Seedance 2.0 的 63.152，Audiobox 生产质量为 7.287 高于 Seedance 2.0 的 7.074。代价方面端点姿态仅 303/410 个适用视频有完整记录，唇编辑 29/90 个视频触发对白门限而无五模型全覆盖的计时比较。

**适用边界与深读导览：** 上述结论仅在各自共有案例集、原生量纲与固定容差下成立，身份与发型体型替换等细分组仅个位数案例，且测量依赖人脸、姿态、语音识别与同步等学习估计量，短语音、遮挡与近帧恢复带来异质支撑。单系统单输出、源素材复用与待审核发布也限制了外部复现，需独立标注校准才能等同完整任务满足。欲深究组内成对比较权重、容差与区间求秩公式可查附录 B.7，覆盖统计、核查表锚定与失败示例可查附录 B、附录 C 与正文质量章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 以人为中心的可控生成要同时管住像谁像什么嗓音和改动范围

以人为中心的视频生产需要反复使用可辨认的角色与嗓音，同时更换对白、动作与场景。电商展示、游戏角色制作与虚拟陪伴都要求人物在新对白与新交互中保持身份与嗓音可辨，现有片段的表演与其他指定内容也需要在编辑中保留。近期音视频模型接受图像、表演视频、声音样本与文字组合输入，编辑接口进一步把这些控制延伸到已有表演，评测必须确认每种控制是否作用于目标人物。

#### 属性分工与归属衔接

原文把控制拆成 3 个相互关联的要求。属性转移说明每个参考提供什么，例如表演视频提供动作过程，音色样本提供音色而不照抄原词。演员绑定说明这些属性与台词归属哪一位人物，多人场景需要在移动与轮流发言中保持归属。源保留说明编辑必须保留什么，例如服装、表演、机位与完整声轨。三者共同决定一次生成是否既改对地方又留对内容。

困难来自参考本身包含多种共现属性。表演参考同时带有示范者身份与场景，声音样本同时带有音色与原词，模型需要抽取所需部分并与目标人物重新组合。双人对话还要在遮挡、走位与静默参与者存在时维持身份、外观、动作与声线的对应，相似度必须与归属一起判断。编辑把范围说得更明确，换脸或换身份时不得带入参考服装，换背景时不得改变前景人物与手持物接触。

#### 家族划分与 3 类评测视角

已有评测分别覆盖部分问题。外观与多实体组合评测关注身份保真与绑定，编辑评测关注修改执行、源保留与音频处理，但缺少在同一任务套件中同时覆盖单人与多人外观、音色控制与选择性源修改的方案。HumanCtrl-Bench 为此组织 8 个家族与 606 个实例，其中 298 个单人实例与 308 个多人实例，4 个生成家族组合外观、表演与音色条件，4 个编辑家族限定人物、声音与背景的修改范围。

基准还设置对照子集以分离词句变化与音色保持。10 个配对沿用相同参考媒体与说话人归属而更换目标对白，检验模型在新词下保持参考嗓音的能力。18 个唇形编辑实例构成 9 个早晚配对，偏移相隔 0.6 秒并保持录音内容与语速不变，要求输出跟随给定录音的语速与停顿。39 个背景编辑区分结构引导与自然适配，两种变体均保留前景人物、服装、表演、手持物与声轨。

基准对 5 个系统产出 3,030 个输出并用 3 类视角分别检验条件满足与质量。任务条件测量按参考角色与编辑范围选用对应指标并保留原生尺度与可比覆盖，大模型清单判断提供独立的任务条件核查，质量估计量刻画外观、动作与音频制作属性。

组内成对比较经固定方向、尺度与容差转换后按任务权重合并，未知项保留区间界，全部 10 组配对可解时才计入名次，503 个可排位实例支撑总体平均名次。总体平均名次由 Wan 3.0 领先，多个视觉与音频制作质量估计量由 Kling 4.0 领先，两类领先分属不同证据与可比子集，不可互相替代。

### 八个家族与 606 个实例把参考角色绑定到具体演员

任务按生成与编辑分为 8 个家族共 11 项细粒度任务，形成 22 种任务与单多人组合设置。生成侧 4 个家族接受图像、表演视频、音色样本与对话文字，编辑侧 4 个家族从源视频出发并限定修改与保留范围。单人实例共 298 个，多人实例共 308 个，每个实例记录参考角色、目标演员、对白归属与受保护属性，模型适配后的请求与输入映射保留生成来源。下表显示分类与数量分布。

| Family | Control task | Reference inputs | Single | Multi | Total |
| --- | --- | --- | --- | --- | --- |
| Reference-conditioned generation 4 families, 4 tasks |  |  |  |  |  |
| Appearance | Text-directed performance | Images | 58 | 49 | 107 |
| Performance | Transfer performance | Images, performance video | 41 | 52 | 93 |
| Voice | Speak with assigned timbre | Images, timbre samples | 59 | 78 | 137 |
| Joint control | Combine appearance and performance with timbre | Images, performance video, timbre samples | 19 | 18 | 37 |
| Source-video editing 4 families, 7 tasks |  |  |  |  |  |
| Appearance | Replace face; retain clothing | Source video, images | 9 | 10 | 19 |
|  | Replace identity, hair and visible build; retain clothing | Source video, images | 2 | 2 | 4 |
|  | Text edit; retain source audio | Source video | 52 | 40 | 92 |
| Appearance and voice | Edit appearance and voice | Source video, timbre samples | 28 | 32 | 60 |
| Lip editing | Match speech; retain recording | Source video, full recording | 10 | 8 | 18 |
| Background | Adapt to source camera and lighting | Source video, background image | 10 | 10 | 20 |
|  | Match structures and layout | Source video, background image | 10 | 9 | 19 |
| Total | 11 tasks, 22 task/subject settings | 11 tasks, 22 task/subject settings | 298 | 308 | 606 |

上表显示外观生成 107 个实例，表演迁移 93 个实例，音色参考生成 137 个实例为数量最多的家族，联合控制 37 个实例为数量最少的生成家族。编辑侧人物替换共 115 个实例并进一步分为换脸 19 个、身份发型体型 4 个与文字外观 92 个，外观加嗓音编辑 60 个，唇形编辑 18 个，背景编辑 39 个，总计 606 个实例。单人与多人两列说明每项任务均含两种设置。为看清输入与输出的对应，下图按行展示 8 个家族的单人与双人示例，左侧为单人控制，右侧为双人控制，每行用加号连接参考输入并用箭头指向保存的模型输出。

![原论文 Figure 2：The eight task families of HumanCtrl-Bench, illustrated by one-person and two-person cases.](/audio-research-portal/images/papers/2611.36824/figure-2-28aab18dcf537987.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 2）

*论文图 2：八个任务家族的单人与双人示例，展示参考输入与生成输出的对应关系（原论文 Figure 2）。*

图中每一行对应一个家族。外观生成用图像加文字提示指定身份与动作，表演迁移增加表演视频，音色参考生成增加波形图标表示的音色参考，联合控制同时使用图像、表演视频与两个音色参考。编辑行以带有胶片齿孔边框的源视频为起点，人物编辑加入身份肖像或文字定义外观，唇形编辑加入完整复用的音频波形，背景编辑加入环境照片。文字提示为浓缩显示，输出右下角标注 MiniMax H3、Seedance 2.0、Seedance 2.5、Kling 4.0 与 Wan 3.0 等系统，箭头区分供给输入与生成输出。

### 从参考证据核查到可比均值的条件测量链路

#### 参考证据与接口适配

实例构建从角色肖像、影视片段、说话人关联语音与可编辑源视频中筛选素材，表演池包含合成演示，联合编辑素材包含外观编辑片段与派生配音。每个实例按目标视频路径分组去重并轮流跨标题采样，参考清单记录每个文件的角色、位置、关联人物与视频是否含音频。外观图像绑定目标演员，表演视频演员绑定应复现动作的人，音色片段核对说话人归属，对白按说话人分配并保留静默与画外声，10 对配对对话共享参考与归属但更换台词。下图展示核查与适配流程。

[![原论文 Figure 4：Caption construction and adaptation to five generation interfaces.](https://arxiv.org/html/2611.36824v1/caption-construction-reader-zh.png)](https://arxiv.org/html/2611.36824v1/caption-construction-reader-zh.png)

*论文图 4：从参考证据核查到五种模型接口的说明文字适配流程（原论文 Figure 4）。*

图中左侧为身份肖像、源视频与语音参考，中间经过视觉筛选、Qwen3-ASR-1.7B 转录核对请求对白与 Qwen3-Omni-30B-A3B 视听证据核对说话人归属，下方 2 人口型编辑示例把每张肖像绑定到源演员并分离转移的面部、发型与体型与保留的服装、动作与完整声轨，右侧把同一要求写成 MiniMax H3、Seedance 2.0、Seedance 2.5、Kling 4.0 与 Wan 3.0 各自的标签与指令结构。为在缺测与门控下仍可比较，任务条件测量先定义适用项与证据状态，仅当 5 个系统在某实例上均有完整数值且无内容门控或确认缺声时才进入可比子集。

\[\mathcal{C}_{gk}=\{i\in g:\ \forall m,\ b_{imk}=1\},\qquad\mu_{gmk}=\frac{1}{|\mathcal{C}_{gk}|}\sum_{i\in\mathcal{C}_{gk}}x_{imk}.\]

#### 可比均值与端点几何

上式中 𝒞 为任务组内对指标可比的实例集合，b 表示该实例对全部系统均有已测量或邻近帧恢复的有效记录，x 为该实例的记录聚合值，μ 为组内等权平均。字符错误率与词错误率取实例级错误率的宏平均并可因插入超过 100%，姿态取 0-100 端点代理，时延取毫秒有符号值，同步取绝对值，缺失值不填充。不同指标的可比子集不同，例如端点代理在 410 个适用视频中有 303 个完整代理约占 73.9%，另有 48 个部分与 59 个无证据。端点几何用下式度量。

\[M_{i}=\min_{(e,j)\in\mathcal{E}_{i}}100\max\left(0,1-\frac{|z^{G}_{ej}-z^{R}_{ej}|}{\max(b_{j}^{\min},|z^{R}_{1j}-z^{R}_{0j}|)}\right).\]

上式对选定端点特征计算生成与参考的归一化距离，特征包括相对头腕高度与手到头肩距离等二维姿态量。分母取下限与参考动作幅度中的较大者，避免微小动作幅度放大误差，分子为生成与参考差的绝对值，1 减距离后截断于 0 并乘以 100，多个端点取最小值即最弱项。重复人物框先合并，背景画像与镜面反射不参与绑定，无效端点可在 0.5 s 内向内取最近有效帧并记录偏移，其中首端点 7 个与末端点 29 个为邻近恢复，遮挡或出画部位不因检测器高置信而采纳。该值只反映选定端点几何，目标身份是否转移需另行证据。

### 不同量纲的差值如何变成可加权的组内名次

组内名次把每个指标的数值差先按方向、尺度与容差转换。字符与词错误率取尺度 0.5 与容差 0.01，原始音色余弦取 1 与 0.05，端点姿态取 100 与 5，两种时延幅度取 400 ms 与 40 ms，和声与录音亲和取各自尺度，身份 ArcFace 取 0.974691 与 0.051435，人物与服装 DINO 取 0.477492 与 0.036705 及 0.540999 与 0.015271，背景差取 0.263377 与 0.032922。任务权重固定，例如外观生成目标身份 0.550、人物 0.300 与服装 0.150，音色参考余弦 0.700 加字符错误率 0.300，背景差 0.650 加源身份 0.250 加和声 0.100，不适用项移除，未知适用项保留不确定界。

\[q_{iabk}=\operatorname{sgn}(\delta_{iabk})\min\!\left(1,\max\!\left(0,\frac{|\delta_{iabk}|-\epsilon_{k}}{s_{k}-\epsilon_{k}}\right)\right),\qquad\delta_{iabk}=d_{k}(x_{iak}-x_{ibk}).\]

上式中 δ 为按偏好方向调整后的差值，d 取 1 或负 1 表示越大越好或越小越好，s 为固定差值尺度，ϵ 为容差。绝对差小于容差时输出为 0，超过后线性爬升并在尺度处饱和为 1，符号保留方向。加权后与未知项的不确定界形成区间，完全高于 0.05 判胜，完全低于负 0.05 判负，完全落在负 0.05 到 0.05 内判平，否则未决。文字外观需至少两个区域方向一致，唇形编辑先经过对白门控，词错误率严格大于 50% 门控后续音色与同步，未知分词时门控状态未知。

每个可比实例按胜 1 分平 0.5 分累计并按并列取平均名次，再在 16 个任务与单多人组内平均并以 0.20 为组内并列带宽形成组位置，最后跨组等权平均得到总体平均名次。可排名要求 10 个模型对的比较全部可决，可经由区间界判定而不要求每个指标均有数值，因此与按指标的完整记录数不同。总体可排名 503/606 个实例，单人 264/298 个约占 88.6%，多人 239/308 个约占 77.6%。多模态大语言模型侧对任务分在可比实例内排名并同样以 0.20 成组，其中唇形家族无五系统完整任务比较。

### 条件分数与独立清单在各自可比子集上各有所长

#### 按条件聚合的互补分布

3 类评测保留各自量纲与可比子集。条件测量按参考角色与编辑范围选用指标并报告原生尺度与五系统完整记录数，字符与词错误率取百分比且方向向下，余弦与 CLIP 及和声保留原始尺度且方向向上，姿态为 0-100 端点代理且方向向上，唇形开口为毫秒有符号值，同步取绝对时延。每个实例等权，主表按任务合并单多人组，附录再按 16 组细分，缺失不填充，未胜出项与未评测范围单独说明。

| Task | Measurement | C/A | MiniMax H3 | Seedance 2.0 | Seedance 2.5 | Kling 4.0 | Wan 3.0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Appearance | Target identity ↑ | 82/107 | 0.686 | 0.751 | 0.772 | 0.705 | 0.823 |
|  | Person DINO ↑ | 100/107 | 0.836 | 0.834 | 0.826 | 0.833 | 0.887 |
|  | Garment DINO ↑ | 91/107 | 0.749 | 0.747 | 0.719 | 0.720 | 0.803 |
| Performance | Target identity ↑ | 90/93 | 0.344 | 0.782 | 0.775 | 0.742 | 0.825 |
|  | Endpoint pose ↑ | 49/72 | 54.300 | 39.000 | 52.700 | 45.800 | 46.200 |
| Voice | Timbre cosine ↑ | 131/137 | 0.601 | 0.551 | 0.505 | 0.315 | 0.622 |
| reference | CER (%) ↓ | 137/137 | 4.620 | 4.070 | 2.490 | 2.020 | 6.240 |
| Person | Target identity ↑ | 23/23 | 0.415 | 0.500 | 0.485 | 0.553 | 0.696 |
| replacement | Source garment ↑ | 22/23 | 0.882 | 0.912 | 0.916 | 0.718 | 0.798 |
|  | Appearance CLIP ↑ | 85/92 | 0.255 | 0.252 | 0.237 | 0.267 | 0.257 |
| Joint | Target identity ↑ | 37/37 | 0.352 | 0.791 | 0.816 | 0.766 | 0.836 |
| reference | Endpoint pose ↑ | 8/10 | 46.100 | 29.200 | 26.700 | 46.200 | 32.400 |
|  | Timbre cosine ↑ | 33/37 | 0.585 | 0.541 | 0.490 | 0.275 | 0.584 |
|  | CER (%) ↓ | 37/37 | 6.070 | 3.970 | 5.420 | 5.400 | 11.280 |
| Appearance | Appearance CLIP ↑ | 53/60 | 0.234 | 0.237 | 0.232 | 0.248 | 0.241 |
| + voice | Timbre cosine ↑ | 57/60 | 0.602 | 0.469 | 0.281 | 0.238 | 0.531 |
|  | CER (%) ↓ | 60/60 | 1.630 | 1.490 | 1.650 | 1.000 | 2.400 |
| Lip editing | WER (%) ↓ | 18/18 | 65.490 | 16.250 | 5.180 | 120.070 | 13.510 |
| Background | Background difference ↑ | 35/39 | -0.113 | 0.008 | 0.208 | 0.357 | 0.135 |
|  | Source identity ↑ | 31/39 | 0.892 | 0.915 | 0.969 | 0.889 | 0.891 |
|  | Harmony ↑ | 36/39 | 0.643 | 0.688 | 0.708 | 0.684 | 0.702 |
| Overall mean rank ↓ | Overall mean rank ↓ | 503/606 | 3.594 | 3.000 | 3.250 | 3.531 | 1.625 |

上表显示互补分布。Wan 3.0 在外观目标身份 0.823、表演目标身份 0.825、人物替换目标身份 0.696 与联合目标身份 0.836 上为同列最高，音色余弦在音色参考 0.622、联合 0.584 与外观加嗓音 0.531 上也居前，但其字符错误率在音色参考 6.240%、联合 11.280% 与外观加嗓音 2.400% 上均为同行最高。Kling 4.0 在音色参考字符错误率 2.020%、外观加嗓音 1.000% 与背景差 0.357 上为同列最优，MiniMax H3 端点姿态 54.300 在 49/72 个可比实例上居首，Seedance 2.5 源服装 0.916 在 22/23 个实例上居首。总体平均名次 Wan 3.0 为 1.625 居首，Seedance 2.0 为 3.000 次之，覆盖 503/606 个可排名实例。

| Task | C/N | MiniMax H3 | Seedance 2.0 | Seedance 2.5 | Kling 4.0 | Wan 3.0 |
| --- | --- | --- | --- | --- | --- | --- |
| Appearance | 106/107 | 3.519 | 3.670 | 3.585 | 3.604 | 3.708 |
| Performance | 91/93 | 3.253 | 3.176 | 3.165 | 3.165 | 3.121 |
| Voice reference | 113/137 | 3.735 | 3.832 | 3.903 | 3.938 | 3.655 |
| Person replacement | 102/115 | 3.157 | 3.265 | 3.118 | 3.343 | 3.441 |
| Joint reference | 24/37 | 3.000 | 3.375 | 3.208 | 3.375 | 2.792 |
| Appearance + voice | 49/60 | 3.000 | 3.061 | 2.918 | 3.000 | 3.143 |
| Background | 28/39 | 2.071 | 2.893 | 3.464 | 3.464 | 3.500 |
| Overall mean rank ↓ | 513/606 | 3.536 | 3.036 | 3.000 | 2.750 | 2.679 |

上表为 MiMo 清单在 0 到 4 分量级上的可比汇总，覆盖 513/606 个实例，总体平均名次越低越好。Wan 3.0 以 2.679 居首，Kling 4.0 以 2.750 次之，Seedance 2.5 与 Seedance 2.0 分列其后，MiniMax H3 居末。分任务看，Wan 3.0 在外观、人物替换、外观加嗓音与背景上领先，Kling 4.0 在音色参考上领先并与 Seedance 2.5 在背景上接近，MiniMax H3 在表演上领先，联合参考由 Seedance 2.0 与 Kling 4.0 并列领先，呈现不同控制要求的互补分布。该汇总只计五系统均有完整评分的实例，唇形家族因精确对齐证据不足未计入总体，比较条件与覆盖范围与条件测量保持分离。

#### 清单评分与跟随时间的细节

独立清单由 MiMo-V2.6-Flash-MOPD 在 0-4 量级上直接视听打分，每请求用新上下文并以 8 fps 有序面板加原始音频输入，对白门控来自转录，唇形精确对齐与同步在门控外推迟，唇形家族因此不计入总体。Wan 3.0 在外观 3.708、人物替换 3.441、外观加嗓音 3.143 与背景 3.500 上为同行最高并以总体 2.679 居首，Kling 4.0 在音色参考 3.938 上居首，Seedance 2.5 以 3.903 次之，MiniMax H3 在表演 3.253 上居首。联合参考 Seedance 2.0 与 Kling 4.0 以 3.375 并列居首，覆盖 513/606 个实例。下图用一例动作迁移展示端点分数之外的跟随差异。

[![原论文 Figure 5：Reference-performance following across five models on one appearance-conditioned motion-transfer…](https://arxiv.org/html/2611.36824v1/motion-following-comparison.png)](https://arxiv.org/html/2611.36824v1/motion-following-comparison.png)

*论文图 5：同一动作迁移任务下五个系统在相对进度上的手势时间差异（原论文 Figure 5）。*

图中首行为参考表演，女性低头摆弄念珠后在 4.94 s 抬眼并在 6.25 s 举起右手，右上肖像指定目标人物为光头男性。MiniMax H3 到 4.94 s 才持珠抬手并在 6.25 s 举起，Seedance 2.0 在 5.32 s 举手并保持到 6.74 s，Seedance 2.5 在 5.30 s 仍低头仅在 6.72 s 举起，Kling 4.0 与 Wan 3.0 在 5.28 s 举手指向但在 6.69 s 已放下。采样列比较相对进度而不做运动时间对齐，暴露手势时机与持续时间的差异，这是单一端点代理无法描述的。

### 质量估计、人工评分与范围外改动的诊断

#### 客观质量与人工听看的分离

质量视角在 606 个实例上等权描述输出属性而非条件满足。视觉与美学用 MUSIQ-SPAQ、DOVER++ 技术与美学、Aesthetic Predictor V2.5 与 LAION 美学，时间用 AMT-S 平滑、相邻帧 CLIP 与 DINO 一致性及主体与背景一致性，动态程度仅描述运动量而不排名，音频用 Audiobox 生产质量。人工评价在复核子集上按 1-10 分别记录视觉、音频与独立总体分并给出任务分层配对自举区间，模型名称对评分者可见。下表为质量估计量。

| Measurement | MiniMax H3 | Seedance 2.0 | Seedance 2.5 | Kling 4.0 | Wan 3.0 |
| --- | --- | --- | --- | --- | --- |
| Visual quality and aesthetics |  |  |  |  |  |
| MUSIQ-SPAQ | 57.555 | 63.152 | 56.985 | 65.762 | 60.728 |
| DOVER++ technical ×100 | -0.429 | 0.237 | -0.935 | 1.623 | 0.588 |
| DOVER++ aesthetic (raw) | 0.054 | 0.059 | 0.051 | 0.066 | 0.064 |
| Aesthetic Predictor V2.5 | 4.591 | 4.683 | 4.703 | 5.071 | 4.865 |
| LAION aesthetic /10 | 0.573 | 0.600 | 0.576 | 0.594 | 0.583 |
| Temporal consistency and motion |  |  |  |  |  |
| AMT-S smoothness | 0.996 | 0.996 | 0.996 | 0.996 | 0.995 |
| DINO adjacent-frame consistency | 0.960 | 0.970 | 0.967 | 0.964 | 0.960 |
| CLIP adjacent-frame consistency | 0.970 | 0.975 | 0.972 | 0.971 | 0.968 |
| Subject consistency | 0.960 | 0.967 | 0.965 | 0.966 | 0.960 |
| Background consistency | 0.964 | 0.961 | 0.968 | 0.969 | 0.964 |
| Dynamic degree (%, descriptive) | 37.954 | 25.083 | 26.403 | 32.838 | 34.818 |
| Audio quality |  |  |  |  |  |
| Audiobox production quality | 7.046 | 7.074 | 6.773 | 7.287 | 7.068 |

上表显示 Kling 4.0 在 MUSIQ-SPAQ 65.762、DOVER++ 技术 1.623、DOVER++ 美学 0.066、Aesthetic Predictor V2.5 5.071 与 Audiobox 生产质量 7.287 上为同行最高，Seedance 2.0 在 DINO 相邻帧 0.970、CLIP 相邻帧 0.975 与主体一致性 0.967 上为同行最高但动态程度 25.083% 为最低，MiniMax H3 动态 37.954% 为最高。LAION 美学 Seedance 2.0 以 0.600 居首，背景一致性 Kling 4.0 以 0.969 居首。估计量反映画面与制作属性，与音色相似或录音保留属于不同性质。下表为人工评分，评分者可见模型名称，区间为任务分层配对自举。

| System | Visual ↑ | Audio ↑ | Overall ↑ |
| --- | --- | --- | --- |
| MiniMax H3 | 6.750[6.500,7.020] | 7.440[7.200,7.680] | 6.690[6.460,6.930] |
| Seedance 2.0 | 7.810[7.610,7.990] | 8.230[8.020,8.420] | 7.660[7.490,7.830] |
| Seedance 2.5 | 8.270¯[8.110,8.430] | 8.770[8.640,8.910] | 8.240[8.100,8.390] |
| Kling 4.0 | 8.610[8.460,8.770] | 7.240[7.060,7.420] | 7.700[7.550,7.850] |
| Wan 3.0 | 8.220[8.060,8.390] | 8.390¯[8.220,8.560] | 8.140¯[7.980,8.300] |

上表为复核子集上视觉、音频与独立总体三项人工评分，评分者可见模型名称并采用任务分层配对自举区间。视觉 Kling 4.0 以 8.610 居首而 Seedance 2.5 以 8.270 次之，音频 Seedance 2.5 以 8.770 居首而 Wan 3.0 以 8.390 次之，总体 Seedance 2.5 以 8.240 居首而 Wan 3.0 以 8.140 次之。MiniMax H3 在视觉与总体处于末位而音频处于次末位，Kling 4.0 音频偏低而视觉占优，表明画面观感与声音制作优势分属不同系统，需与条件满足分开理解。

#### 省略与越界修改的抽帧证据

人工总表显示 Kling 4.0 视觉 8.610 [8.460，8.770] 为最高，Seedance 2.5 视觉 8.270 [8.110，8.430] 次之，音频 Seedance 2.5 以 8.770 [8.640，8.910] 居首，Wan 3.0 以 8.390 [8.220，8.560] 次之，总体 Seedance 2.5 以 8.240 [8.100，8.390] 居首，Wan 3.0 以 8.140 [7.980，8.300] 次之，MiniMax H3 视觉与总体最低而音频次低。人工家族均值与平均名次的进一步细分见原文完整 Table 26 与原文完整 Table 27（本精简表未列出），此处不基于未展示行断言排序。下图展示 5 例不同的省略与越界修改，输出取 1 s 与 3 s 抽帧并与源细节并列。

[![原论文 Figure 6：Omitted edits and unintended clothing changes in sampled frames from five distinct cases.](https://arxiv.org/html/2611.36824v1/model-control-failures-dense-zh.png)](https://arxiv.org/html/2611.36824v1/model-control-failures-dense-zh.png)

*论文图 6：五个不同实例中省略修改与范围外服装变化的抽帧对比（原论文 Figure 6）。*

图中每行来自不同实例，列为源 1 s、目标参考、输出 1 s、输出 3 s、源细节 3 s 与输出细节 3 s。MiniMax H3 保留源大厅，Seedance 2.0 保留源办公室，均未引入目标餐厅与空旷走廊等环境。Seedance 2.5 在源夹克下引入参考白色连衣裙，Wan 3.0 以参考背心替换源西装外套，Kling 4.0 在背景编辑中把带花纹源服装变为素色深夹克。任务要求换背景保留前景服装与接触，换身份保留源服装，红色标注区分省略修改与范围外改动，所有面板保持纵横比，人物细节保留面部与服装。

### 结论成立的前提、复现核对与选型建议

任务规模不均衡与素材共享限制推广。全集共 606 个实例，其中单人 298 个、多人 308 个，8 个家族下设 11 个控制任务，生成与编辑各占 4 个家族。音色参考 137 个实例与联合控制 37 个实例在组内权重相同，身份发型体型替换仅 4 个实例，共享片段降低实例独立性，每系统每实例仅有一个输出。可比子集偏向易测输出，端点代理在 410 个适用视频中仅 303 个完整，唇形 29/90 个视频触发对白门控且无五系统完整时序可比，时序结果只能按系统可用实例分别报告。

#### 估计支持与测量边界

测量有效性依赖已学习估计量的异质支持。检测、转录、对齐、说话人嵌入与同步模型提供估计值，人工确认的时序或归属、短语音、遮挡与部分句窗形成不同证据强度。独立外观匹配与单帧证据对绑定与时序稳定性的说明有限，端点与共享前缀只覆盖表演与录音保留的选定部分，唇形同步只覆盖较长话语，清单判断依赖有限采样证据。演员对应区分 3 类记录，身份对应记录参考人物到输出轨迹的一对一指派，表演对应记录指定表演者到目标角色与端点关键点，语音对应记录参考音频到对白角色与同角色语音片段，沉默与画外音按任务掩码处理。

人工评分为 1 分至 10 分视觉、音频与总体分而非 MOS（平均意见分），神经代理估计量与人工听看背离时需分别解读。人工评分子集任务构成不均且模型名称可见，Seedance 2.5 总体与音频居首而 Kling 4.0 视觉居首的结论须与条件测量分开解读。平均人序同样显示 Seedance 2.5 居首、Wan 3.0 次之，但区间与任务构成不均提示不宜直接推广为部署排序，重复生成与更均衡的人工覆盖才能加强泛化。

#### 复现核对与选型含义

复现核对区分三件事。代码权重数据均无可验证公开链接，原文称原始视频与相关材料的公开待公司审核，未给出下载与可直接运行说明。请求侧保留模型适配说明文字与输入映射，评测侧保留参考角色、演员归属、编辑范围与覆盖记录，可追踪任务定义到生成记录。选型上需音色相似选 Wan 3.0，需对白准确选 Kling 4.0，需服装保留选 Seedance 2.5，需背景替换选 Kling 4.0 但需检查前景服装，需动作跟随同时看端点分与抽帧时机。

已观察的失败案例把保留要求具体化。抽帧显示部分背景编辑未执行替换，部分身份编辑带入参考裙装或背心，背景替换改变前景图案服装。条件测量同样分离不同维度，语音参考中 Wan 3.0 在 131 个可比实例音色余弦居首而 Kling 4.0 在全部 137 个实例字符错误率最低，人物替换中身份余弦与源服装相似分属不同可比子集，背景编辑中目标减源差值与源身份保留指向不同能力。

#### 质量控制区分与后续补强

质量与控制属于不同性质，不宜互相替代。Kling 4.0 在多项质量估计量居首不能证明条件满足，Wan 3.0 在条件名次居首也不能保证每例时序与服装保留。两类排序使用各自可比实例与原生尺度，解读时须同时说明覆盖与量纲。条件测量按参考角色与编辑范围选用适用指标并保留原生尺度，清单判断提供任务级核对分，质量估计量描述外观动作与音频制作，三者分开报告才能避免以画质代替控制。后续需补充条件级独立标注与留出校准，明确训练暴露与演员不交叠状态，并公开可运行的评测流程与覆盖统计，才能把当前诊断推进为可部署的选型依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道用于说话人嵌入与录音比较，频谱用 512 点变换 256 点交叠与对数幅度刻画比较区间，25 fps 与 40 ms 步长用于同步估计且需 12 个公共窗口与 0.6 覆盖，8 fps 有序面板加原始音频用于清单判断，邻近帧恢复限 0.5 s 内向内取值并记录时间偏移，首三字对齐为开口统计主体，早晚唇形对相差 0.6 s，原文未披露生成视频采样率与码率及 RTF。
- **训练与评测数据**：606 个实例含 298 个单人实例与 308 个多人实例，覆盖 8 个家族 11 项任务与 22 种任务单多人组合，其中 374 个生成实例与 232 个编辑实例，5 个系统各产出 1 个输出共 3,030 个输出，素材来自角色肖像影视片段说话人关联语音与可编辑源视频，单引用 150 个双引用 265 个三引用 94 个四引用 79 个五引用 18 个，源音频条件在 154 个源视频实例启用另有 78 个独立音频引用，10 对配对对白共享引用与说话人指派，早晚 9 对相差 0.6 s，外部肖像与背景图记录来源与许可信息。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，无模型训练阶段，仅为 5 个商用系统的推理生成，推理所用 GPU 与 CPU 配置及耗时未披露，不涉及训练算力报告。
- **核心超参数与配置**：字符与词错误率尺度 0.5 容差 0.01，音色余弦尺度 1 容差 0.05，姿态尺度 100 容差 5，时延尺度 400 ms 容差 40 ms，胜负区间界 0.05，组内并列带宽 0.20，对白门控为词错误率严格大于 50%，清单为 0-4 分人工为 1-10 分，外观生成权重身份 0.550 人体 0.300 服装 0.150，动作迁移姿态 0.500 身份 0.300，语音引用音色 0.700 字符错误率 0.300，背景编辑背景差 0.650 源身份 0.250 和声 0.100，唇形编辑词错误率 0.500 开口与同步各 0.250。
- **推理速度与部署开销**：原文未披露延迟吞吐显存与参数量及 RTF，仅知每系统每实例 1 个输出共 3,030 个输出，时延与同步结果按系统可用实例分别报告，无 5 系统完整时序可比子集，任务条件总排序用 503 个可排序实例，MiMo 清单用 513 个共评实例，质量估计用 606 个完整实例等权重平均。
- **开源产物与协议状态**：未发现可验证公开链接，原文称原始视频与相关代码数据的公开待公司审核，未提供下载运行说明与许可细节，不写作者资源可用，不引第三方链接为已开源。
- **附录与补充材料要点**：附录给出 3,030 个输出的覆盖率与人物动作语音对应核查，两种问答清单在 578 个与 461 个共评实例上的聚合与覆盖，成对比较的顺序冲突率与固定输入审计，39 项准则在 6 组诊断与配对对白分析，人物替换 3 变体与录音波形频谱亲和诊断，质量尺度与 1-10 分人工家族均值名次，单多人分组名次与代表性提示词，局限与合规说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.36824v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：统一8个家族606个案例并标注参考角色目标人物对白归属与保留范围，298单人308多人加十组对白与九组偏移对照支撑控制变量。

- 核心优势：对5个系统3030个输出做条件测量MLLM核查与质量估计三视角评估，每行报告共有与适用数并以503与513个可排序案例形成总体名次。

- 主要短板：固定任务权重与部分比较尺度未经独立校准，联合参考等小样本组仍等权，固定输入顺序冲突率从35%升至50%且人工评分可见模型名。

- 主要短板：端点姿态仅303/410个适用视频有完整记录，唇编辑29/90个视频触发对白门限而无五模型全覆盖的计时比较，可比性受限。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
