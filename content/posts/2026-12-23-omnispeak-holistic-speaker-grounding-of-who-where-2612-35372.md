---
title: "OmniSpeak: Holistic Speaker Grounding of Who, Where, and When in the Wild"
date: 2026-12-23
draft: false
tags: [可见活跃说话人检测, 说话人分离标注, 数据集, 端到端学习, 自监督学习]
categories: [论文速递]
description: "OmniSpeak 通过同步预训练和查询式集合预测把整帧人脸定位与说话判别合在一起，在多项定位与说话人分离基准上取得收益，但需 2.56 s 上下文、逐域校准与额外音频分离组件。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.35372"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "OmniSpeak：从整帧音视频联合定位并判别说话人"
paper_digest_original_title: "OmniSpeak: Holistic Speaker Grounding of Who, Where, and When in the Wild"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.35372v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.35372v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.35372v1.pdf"
paper_digest_version_manifest_sha256: "ee485aeb5a166ecb887dbd36dc5ae2ce6825a6be289c80427e79fce0fe052c2f"
paper_digest_primary_task: "可见活跃说话人检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.active-speaker-detection","label":"可见活跃说话人检测"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "OmniSpeak 通过同步预训练和查询式集合预测把整帧人脸定位与说话判别合在一起，在多项定位与说话人分离基准上取得收益，但需 2.56 s 上下文、逐域校准与额外音频分离组件。"
paper_digest_reader_sections: [{"heading":"电影镜头里的说话人很小、侧身或不在画面内，先检脸再判说话为何会丢证据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以音频视频令牌为条件，200 个可学习查询同时给出人脸框、存在性与说话概率","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒波形到逐帧集合输出：重采样、令牌化、空间条件化与解码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"先学同步再联合预测：损失如何约束绝对分数、位置与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一模型在定位、端到端速度与说话人分离上的收益和代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"同步预训练和对照损失的不可替代性：误报减少在哪里","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"哪些结论可以外推，哪些部署条件仍需验证","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Visual Geometry Group, University of Oxford"],"name":"Zhongrui Gui"},{"affiliations":["Visual Geometry Group, University of Oxford"],"name":"Junyu Xie"},{"affiliations":["Visual Geometry Group, University of Oxford"],"name":"Tengda Han"},{"affiliations":["Visual Geometry Group, University of Oxford","School of Artificial Intelligence (SAI), Shanghai Jiao Tong University"],"name":"Weidi Xie"},{"affiliations":["Visual Geometry Group, University of Oxford"],"name":"Andrew Zisserman"}]
paper_digest_abstract_sha256: "9458cef2b1122b2ecb551f792603c9436879f6d43b282f2c75a982fae27a6860"
paper_digest_sidecars: {"citation.bib":{"sha256":"3509ca95b705bf10f6e745d098780761dc46026f49c977f0d8a6620556eb7e5d","url":"/audio-research-portal/client/papers/2026-12-23/2612-35372/citation.bib"},"citation.json":{"sha256":"727639555d0496298941aa88b76255c8907adbf23e65bd03b742cc752c16af9e","url":"/audio-research-portal/client/papers/2026-12-23/2612-35372/citation.json"},"citation.ris":{"sha256":"b2552c1c36dc7a135215329dd65fe912808755f7abcb7e051d0e3b8432934238","url":"/audio-research-portal/client/papers/2026-12-23/2612-35372/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2502137b59068a7fd38928935c6b9e81caa0f757c4db195536a27af29143dd3d","url":"/audio-research-portal/client/papers/2026-12-23/2612-35372/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c138ceec78b9edd2cade81f93b83dde2a7ceeec173b4824354b00e401426a0fb"
paper_digest_api_reader_plan_sha256: "48b0173d207c882d81f27b3a05019c2045ebee6c39fe45ebc307fa02acef6389"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "baa2c2291e8176e11c50ea1eec6a1241bc975d4a0e53986a0d6021e649d62cce"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "331c386ed78b1de4765b3030bf90d3deca00bd26613a5717d3eab66545b74ca8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "94975e01697c87a8ee0a9a0c21e48621971883ed390f7b70db4ce6b56b779ec9"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b1d354fada160fe216e41367f0781fae37687932dcf8e9427e9acc7d191bcfaa"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 OmniSpeak：从整帧音视频联合定位并判别说话人

> 英文题目：*[OmniSpeak: Holistic Speaker Grounding of Who, Where, and When in the Wild](https://arxiv.org/abs/2612.35372v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [可见活跃说话人检测](/audio-research-portal/papers/?concept=task.active-speaker-detection)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 7.8/10 | 技术严谨 7.3/10 | 实验充分 8.0/10 | 清晰度 5.8/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.6/10


## 👥 作者与机构

- Zhongrui Gui：Visual Geometry Group, University of Oxford
- Junyu Xie：Visual Geometry Group, University of Oxford
- Tengda Han：Visual Geometry Group, University of Oxford
- Weidi Xie：Visual Geometry Group, University of Oxford；School of Artificial Intelligence (SAI), Shanghai Jiao Tong University
- Andrew Zisserman：Visual Geometry Group, University of Oxford

## 📌 核心摘要

**问题与瓶颈：** 给定同步音轨与整帧视频，可见活跃说话人检测要判断画面人物何时发声，活跃说话人定位还要给出说话者位置，音视频说话人分离则需跨时间关联说话者身份并处理离屏语音。常见的“先检测和跟踪人脸、再对每条人脸轨迹分类”流水线把“在哪里看”放在“听谁在说”之前，漏检或跟踪断裂的人脸不会进入音视频分类器，裁剪还会丢掉身体姿态与人物空间关系。离屏发声、静默听者与相机运动又使只看片段内相对匹配的对比预训练难以校准绝对同步分数。

**核心思路与方法架构：** OmniSpeak 把可见人脸检测、框定位和发声判断写成对整帧的集合预测：查询解码器在每帧用固定数量的可学习查询，经查询间自注意以及对音频-视觉词元、经音视频提示增强的 SAM3 空间词元的交叉注意，输出人脸框、存在分数和发声分数。同步预训练使用双向 InfoNCE（噪声对比估计）、绝对匹配项、片段对应分类，以及针对静默听者和离屏语音的负例学习空间同步。第二阶段接入 SAM3 空间分支，匈牙利匹配仅按人脸框与存在代价分配真值，不读取发声分数，并以指向真实发声人脸框的空间损失约束同步位置。训练中 DINOv3 与 SAM3 图像编码器保持冻结，音频-视觉流先在冻结阶段外训练融合与解码头，随后解冻微调。

**关键实验与核心代价：** 单个面部裁剪泛化模型在 7 个可见活跃说话人检测基准中的 6 个达到或超过各数据集专家，UniTalk 的平均精度（mean Average Precision，mAP）为 90.1，高于 GateFusion 的 86.1；Ego4D 为 77.7，略低于 GateFusion 的 77.8。全帧 OmniSpeakfull 在 6 个活跃说话人定位基准上超过文中各基线，其中 AVA 在交并比（Intersection over Union，IoU）0.5 阈值下的 mAP 为 84.7，高于 LoCoNet 的 84.3；UniTalk 为 80.0，高于 LR-ASD 的 73.5；WASD 为 86.9，高于 Light-ASD 的 77.2；Ego4D 零样本为 53.3，高于 LR-ASD 的 45.8。接入音频说话人分离器后，音视频说话人分离在 5 个基准中的 4 个误差最低或并列，Ego4D-AVD 的说话人分离错误率（diarization error rate，DER）为 48.3%，低于最强音视频基线 STHG 的 59.4%（低 11.1 个百分点，DER 越低越好），但比纯音频 DiariZen 的 48.2% 高 0.1 个百分点。代价上，单张 B200 GPU 实测 OmniSpeakfull 为每秒 9.51 帧（frames per second，fps），高于 SAM3 级联的 2.22 fps，却低于 S3FD+LoCoNet 的 24.3 fps，也未达到 25 fps 输入帧率。

**适用边界与深读导览：** MovieTalk 提供 21.9 小时、277 部电影、12,067 个片段与 53,642 条连续人脸轨迹的逐帧在屏和离屏监督，其中 38.6% 的人脸框不足画面面积的 0.5%，37.3% 为侧面；离屏语音占发声活动的 23.6%，并标有逐帧标签。它使小脸、侧面、多人同时说话与离屏发声可直接评测，但定位输出仍只覆盖可见人脸，离屏语音没有框，AVA 主要检测结果也采用非配音子集。方法仍依赖外部音频说话人分离与逐基准验证调参，MovieTalk 主要来自电影域。深读时宜沿“同步预训练如何抑制静默人脸—匹配为何排除发声分数—检测框与联合发声判断各贡献多少”核查，并注意多模态大模型对比只含 100 个测试片段且获得了真值人脸框，OmniSpeak 则自行检测，不能据此外推总体优劣。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 电影镜头里的说话人很小、侧身或不在画面内，先检脸再判说话为何会丢证据

看一段电影对白时，人几乎同时知道画面里谁在开口、声音是否来自画外，并把同一个人在不同时间说的话连起来。机器版本分别处理说话人活动检测（ASD）和活跃说话人定位（ASL）：前者判断给定人脸轨迹是否正在说话，后者给出说话者在帧中的位置；再把这些语音段连成“谁在何时说话”，就得到音视频说话人分离（AVD），输出 \(t_{\mathrm{start}},t_{\mathrm{end}},k\)，其中 \(k\) 是整段录音中一致的身份。

常见级联做法先用现成的人脸检测器和跟踪器截出人脸轨迹，再让音视频分类器逐帧标注。它先决定看哪里，再听声音：检测或跟踪漏掉的脸到不了分类器，下游音频证据无从补救；裁成小图还会丢掉身体姿态、手部动作、同框人物和空间布局，这些信息在小脸、遮挡、侧身或背对镜头时尤其重要。音频与可见面部运动的同步本可反过来提示位置，这要求模型在整帧上匹配，保留预先裁框之外的人脸与场景线索。

#### MovieTalk 的规模与难例分布

为衡量整帧需求，原文整理 MovieTalk：片段来自 277 部故事长片，共 21.9 h，逐帧标注所有可见人脸的框与二元说话状态，并额外标注画外语音；画外语音占全部说话活动的 23.6%，也占视频总时长的 12.2%。论文还强调它覆盖同框多人、很小的人脸、侧脸和画外声。下面的对照把 MovieTalk 与 AVA-ActiveSpeaker、UniTalk、WASD 放在同一统计口径，既看时长，也看人脸轨迹数、裁剪框数和每帧平均人脸数。

| Dataset | Off- screen | Duration | Face Tracks | Face Crops | Faces / Frame |
| --- | --- | --- | --- | --- | --- |
| AVA [62] | ✗ | 37.9 h | 37.7K | 3.44M | 1.46 |
| UniTalk [55] | ✗ | 20.4 h | 48.7K | 4.00M | 2.61 |
| WASD [63] | ✗ | 29.1 h | 9.6K | 7.40M | 2.58 |
| MovieTalk | ✓ | 21.9 h | 53.6K | 5.89M | 3.20 |

表中 MovieTalk 为 21.9 h、每帧 3.20 张脸，轨迹数高于列出的三套数据集，并且是四者中唯一带画外语音标注的数据集；WASD 的裁剪框数更高，AVA 的 37.9 h 最长。各表列沿用原文单位与精度，跨数据集比较以同一列为准；“标注更全面” 体现在画外语音一类标签上，规模数字则各有高低。

数量之外，信号处理者还关心人脸占比与同框人数怎样改变可用线索。下图上排给出不同复杂度的标注帧，绿色实线框表示正在说话，红色虚线框表示非说话脸；下图左侧统计每个片段的人脸轨迹数，右侧统计人脸框面积占整幅画面的百分比。它们决定小脸时嘴部还有多少像素，也决定同一帧里有多少干扰脸。

![原论文 Figure 3：Visualization and statistics of MovieTalk.](/audio-research-portal/images/papers/2612.35372/figure-2-2b14504c1e05f28f.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 3）

*论文图 2：MovieTalk 代表性画面与统计：同框人数、人脸面积分组以及说话者和非说话者的标注（原论文 Figure 3）。*

从分布看，按轨迹数分成单脸、少脸、多脸三组的比例为 26.4%、38.5% 和 35.0%，三项合计 99.9% 是原文舍入所致；按面积分成小、中、大三组为 38.6%、27.6% 和 33.8%。左下横轴分箱不等宽，右下面积轴按区间非线性排布；柱高读作各分箱占比，面积均值需另行计算。原论文另有 38.6% 的框不足画面面积 0.5%、37.3% 为侧脸的统计，这些统计表明许多场景中的嘴部像素有限。

### 以音频视频令牌为条件，200 个可学习查询同时给出人脸框、存在性与说话概率

OmniSpeak 的核心，是把定位与活动判断写成逐帧集合预测。输入为同步的整段音频 \(A\) 与视频帧 \(V=\{I_t\}_{t=1}^{T}\)，输出按每个查询帧给出一组 \((\hat b_{t,i},\hat y_{t,i})\)：\(\hat b\in[0,1]^4\) 是归一化人脸框，\(\hat y\in[0,1]\) 是说话概率。模型还为每个查询预测存在分数，使静默脸与说话脸都能稳定定位。若输入本来就是裁好的人脸图，这一形式自然退化为一个查询和覆盖整图的框 \([0,0,1,1]\)。

![原论文 Figure 2：Overview of OmniSpeak. Left: Whisper \[61\] audio features and DINOv3 \[67\] visual features provide…](/audio-research-portal/images/papers/2612.35372/figure-1-9bc3b6e4c9425d8e.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 1：双流编码与查询解码架构示意图：同步令牌条件化空间特征，三个输出头给出说话、框和存在性（原论文 Figure 2）。*

原图左半显示两条输入流如何汇合：Whisper 编码音频，DINOv3 编码视频，同步模块产生音频视频令牌 \(Z^{av}\)；同步令牌再作为隐式提示条件化 SAM3 的空间特征，得到 \(Z^{sam}_t\)，供可学习查询在 Transformer 解码器中读取。雪花图标标出冻结编码器，火焰图标标出可训练模块；三组输出头分别给出说话活动、框坐标和存在分数。右半放大同步模块：视觉特征先经时空头精化，再与音频特征做跨注意力，形成 \(T\) 个音频令牌和 \(T\times h\times w\) 个视觉令牌，其稠密相似度按空间汇聚后进入同步损失与对应关系损失。

与级联路线相比，变化体现在把“哪里有人脸” 和“这张脸是否在说” 一起交给集合查询，让音频视频同步先在全帧产生定位线索。这样，同一帧里的查询可通过自注意力互相抑制重复框，大型场景上下文、身体与手势也得以保留。还需区分两种相似度用途：同步模块的音频—视频内积与矩阵 \(S\) 用于学习匹配和空间锚定；特征融合则用这些令牌作为条件去改写 SAM3 特征，二者分别承担“对齐证据” 和“特征条件化”。

### 从 1 秒波形到逐帧集合输出：重采样、令牌化、空间条件化与解码

#### 1 秒输入的时间与空间组织

取 1 s 的 16 kHz 波形作贯穿例子，它包含 16,000 个采样点。视频重采样到 25 fps 后得到 25 帧；Whisper-base 特征被池化到每秒 25 步，因而这 1 s 对应 25 个音频时间步，能与 25 帧对齐。训练时每个输入片段长 2.56 s，即 \(T=64\) 个时间步；推理时视频按 16 帧非重叠查询块切分，每块居中放在 64 帧上下文窗口内，并运行一次音视频流编码。若这 1 s 是独立短片，实际只有 25 帧，余下窗口按原文从视频边界裁剪并用掩码帧补齐；若嵌在长视频中，则窗口会向两侧取邻帧。

在这个窗口里，DINOv3 ViT-B/16 逐帧编码，较长边缩放到 224 至 672 像素并保持长宽比，得到 \(T\) 帧、每帧 \(h\times w\) 个空间单元的视觉令牌；四个时空 Transformer 块在 16 帧段内引入运动信息。空间网格 \(h,w\) 随输入长宽比和缩放改变，原文未给统一常数，具体网格随输入变化。Whisper 的时间步与这些视觉令牌经跨注意力融合，再拼接成音频视频令牌 \(Z^{av}\)。与此同时，SAM3 对当前查询帧做高分辨率编码，全帧输入为 1008×1008 像素、裁剪输入为 224×224 像素；特征融合以 \(Z^{av}\) 为条件，经自注意力与跨注意力得到 \(Z^{sam}_t\)。

#### 逐查询输出与下游身份连接

对每个查询帧，解码器准备 200 个可学习查询，共 6 层。每层先让查询彼此做自注意力，再同时读取整个窗口的 \(Z^{av}\) 和当前帧的 \(Z^{sam}_t\)；每个查询最后由三只头输出存在概率、归一化框和说话概率。由于查询数固定而真实人数可变，推理时保留存在概率 ≥0.5 的查询作为检测，得到该帧可变数目的 \(N_t\) 张脸；训练时则用匈牙利匹配决定哪些查询对应真值框，未匹配查询仍受存在性负样本约束。

同步模块的口径需要单独说明：音频时间步 \(n\)、视频帧 \(t\) 和空间单元 \(s\) 的内积先组成 \(T\times T\times h\times w\) 的稠密相似度，再沿 \(s\) 取最大值，乘可学习标量 \(\alpha\) 并加偏置 \(\beta\)，得到 \(T\times T\) 的矩阵 \(S\)。\(Z^a_n\)、\(Z^v_{t,s}\) 是令牌向量，内积是标量，\(S_{n,t}\) 也是标量；这些分数用于训练与对齐约束，属于模型内部的同步匹配量。双向对比表示行方向与列方向都归一化匹配，音频保持原时间顺序；随机时移用于给对齐增加容错。空间特征融合与它不同，是把 \(Z^{av}\) 当作条件去生成定位特征。

逐帧输出回答“哪里有人脸、这张脸此刻是否在说”，跨帧身份由后续步骤连接。若要得到说话人分离所需的“谁在何时说话”，原文先把查询结果连线成人脸轨迹：可接 SAM3 传播器，也可在检测框间按交并比连线并填补短缺口；随后用 ArcFace 人脸嵌入对轨迹聚类为视觉身份。音频侧由现成说话人分离器给出音频簇及其语音区间，再按区间重叠把音频簇配到视觉身份；重叠不足时标成画外说话人。最终输出仍是 \((t_{\mathrm{start}},t_{\mathrm{end}},k)\)，画外人声没有框但保留身份与时间。

### 先学同步再联合预测：损失如何约束绝对分数、位置与冻结边界

#### 同步预训练与有、无同步对

第一阶段只训练同步表示，Whisper 与 DINOv3 保持冻结，数据来自 LRS2、Seamless-Interaction、AVSpeech、FineVideo 和 MovieTalk 训练划分。正对 \(y=1\) 是一段含可见说话人的视频与它自己的同步音频；负对 \(y=0\) 包含静默脸或错配语音。负例除随机换音频外，还按概率构造同说话人非重叠语音、只听不说片段与静默听者对，后两类权重为 0.5，以削弱“靠音色认出是谁就当作同步” 的捷径。音频还会随机时移至 \(\pm0.4\) s（至多 10 帧），用于增加时间容错。

得到分数矩阵 \(S\) 后，第一阶段同时约束三件事。对应关系损失 \(L_{\mathrm{corr}}\) 用轻量卷积网络从 \(S\) 预测片段级对数几率，再与 \(y\) 做二元交叉熵；当 \(y=1\) 时，\(L_{\mathrm{sync}}\) 只在 \(Q\) 上生效，\(Q\) 表示音频确有语音且对齐帧中可见人脸确在说话的步，双向 InfoNCE 拉高对角项 \(S_{n,n}\) 相对同行、同列非对角项的优势，匹配项再把 \(S_{n,n}\) 拉向 1；当 \(y=0\) 时，\(L_{\mathrm{null}}\) 把所有位置的 \(S\) 压向 0。存在时移 \(\delta\) 时，对角项相应改为 \(S_{n,n+\delta}\)。这样做的直觉是，InfoNCE 只看相对排名且对整体平移不敏感，而匹配与零目标把绝对尺度校准，在无可见说话人时压住静默脸。

#### 联合训练、匹配规则与冻结边界

第二阶段把检测、定位与说话判断一起训练，同时 DINOv3 与 SAM3 图像编码器始终冻结。先保持第一阶段音视频流不变，训练特征融合、解码器和各输出头；随后解冻音视频流（包括 Whisper 音频流）做较低学习率微调。每一层解码器用匈牙利匹配把查询配到真值人脸，匹配代价只含存在性二元交叉熵、框的 \(\ell_1\) 距离与广义交并比，说话分数留在匹配之外，因此“被分到哪个查询” 只随空间定位改变。说话二元交叉熵只施加于匹配且带说话标注的人脸，框损失只在匹配查询上计算。

空间锚定损失 \(L_{\mathrm{point}}\) 对当前有说话脸的真值框内空间单元与全图做温度 \(\gamma=0.1\) 的软最大归一化，最大化框内相似度质量，防止第一阶段学到的同步位置在第二阶段漂移；若某个真值说话框没有覆盖任何格心，则取最近格心补入框内单元。六层解码器的最终层和中间层都训练，辅助层等权计入，未匹配查询的存在负样本权重为 0.032。优化上，第一阶段用 Adam、批大小 16、20,000 次更新；第二阶段用 AdamW，基准学习率在冻结阶段为 \(10^{-4}\)、微调阶段为 \(2\times10^{-5}\)，音视频流再乘 0.25、预训练 SAM3 层乘 0.1，并先训练一个冻结轮次，再微调两个轮次。

### 统一模型在定位、端到端速度与说话人分离上的收益和代价

#### 评测口径与定位主结果

定位评测采用说话人脸平均精度均值（mAP），交并比（IoU）达到或超过 0.5 才算匹配：被匹配到活跃说话人的预测算真阳性，未匹配预测算假阳性，漏掉的活跃说话人算假阴性；检测与运行条件因此共同计入。检测任务按原协议报告 mAP 与受试者工作特征曲线下面积（AUC），Columbia 用 F1 分数；说话人分离报告错误率（DER，%，越低越好）。除 EasyCom 使用原论文公布或另行说明的条件外，定位基线由 SAM3 人脸轨迹送入分类器，而 OmniSpeakfull 直接从整帧预测框和状态，两者输入条件不同，解读优势时需保留这一点。

先看活跃说话人定位的定量主结果。下表同时列出逐数据集专用训练与统一多数据集训练；EasyCom 列是单通道音频下按原论文口径的视场内 mAP，† 表示 AVA 训练权重，‡ 表示零样本，短横线是原文未报告。不同方法采用的检查点或训练权重不同，本文模型的代码与权重在核实来源中没有确认可用的条目；读数时要连同这些符号一起看。

| Method | AVA | WASD | UniTalk | MovieTalk | Ego4D | EasyCom |
| --- | --- | --- | --- | --- | --- | --- |
| Specialist Setting (Per-Dataset Training) |  |  |  |  |  |  |
| TalkNet [68] | 80.9 | 75.2 | 67.1 | 78.3 | 37.0 | 69.1† |
| Light-ASD [50] | 81.2 | 77.2 | 70.6† | 79.1 | 44.6† | 71.6 |
| LR-ASD [51] | 82.9 | 74.9† | 73.5† | 75.6 | 45.8† | – |
| LoCoNet [69] | 84.3 | 75.7† | 71.3 | 83.5 | 43.2† | 71.8 |
| MuST [74] | – | – | – | – | – | 73.5 |
| Generalist Setting (Unified Multi-Dataset Training) |  |  |  |  |  |  |
| OmniSpeakfull | 84.7 | 86.9 | 80.0 | 86.7 | 53.3‡ | 76.4‡ |

在展示的行里，OmniSpeakfull 的 mAP 数值 84.7、86.9、80.0、86.7 和 53.3 分别高于对应列的最高基线，EasyCom 的 76.4（零样本）也高于表内 MuST 的 73.5。这些数字对应各自训练与输入条件：定位基线使用 SAM3 轨迹，有的还是 AVA 训练权重，OmniSpeakfull 是统一模型且自行检测；AVA 的领先幅度为 0.4，原文后面的换框实验还表明这部分差距中有一部分与检测质量有关。Ego4D 与 EasyCom 的优势较大，二者都带零样本标记，EasyCom 还是单通道设定，该口径只对应单通道视场内结果。

#### 定性预测与说话人分离

数字之外，可以看三个电影片段中相隔数帧的预测，理解整帧模型如何保留非说话脸并在对白轮换时改变活动标签。绿色实线框标出预测正在说话的人脸，红色虚线框标出预测非说话脸，下方波形上的框线是人工标注的语音区间，竖线标记采样的帧时刻；这些例子展示可见行为，总体错误率见定量表。

![原论文 Figure 4：Qualitative results of OmniSpeak.](/audio-research-portal/images/papers/2612.35372/figure-3-e9e9095827c58ee8.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 4）

*论文图 3：三个电影片段的逐帧预测：说话框随对白切换，波形显示人工标注的有语音区间与采样时刻（原论文 Figure 4）。*

三个片段都显示框随对白从一人切到另一人，而其余可见脸仍被定位为静默；这是定性示例，统计误差见相应定量结果。把逐帧输出接到说话人分离后，原文报告在五项音视频分离基准中四项达到最低或并列最低，并在 AVA-AVD 的 Oracle（理论上限）语音活动设定下与 CineSRD 并列。五项中 Ego4D-AVD 仍落后于最佳音视频基线，且比纯音频 DiariZen 略差一点，暴露画外摄像者说话与相机运动最难；LLR-TV 与 Bazinga!-gold-TV 的均值按剧集等权，而 Ego4D 是对片段 DER 取均值，两种平均口径分别对应各自基准。

#### 端到端速度与级联代价

另一项代价是推理吞吐。下表在单个 B200 GPU 上对 6 个 AVA 验证片段共 2,961 帧、25 fps 的条件下，把先跟踪再分类的级联与整帧单次前向放在同一计测中；表中的跟踪帧率、检测分类器帧率与端到端帧率列，分别表示各阶段和串联后能处理的视频帧率。

| Method | Tracking | ASD | End-to-end |
| --- | --- | --- | --- |
| S3FD + LoCoNet [69] | 26.6 | 281 | 24.3 |
| SAM3 + LoCoNet [69] | 2.23 | 350 | 2.22 |
| + compiled SAM3 | 3.03 | 350 | 3.00 |
| OmniSpeakfull | – | – | 9.51 |
| + compiled SAM3 trunk | – | – | 10.55 |

级联的瓶颈清楚可见：SAM3+LoCoNet 的 LoCoNet 单独可达 350 fps，但加入跟踪后端到端只有 2.22 fps；OmniSpeakfull 单次前向为 9.51 fps，约为其 4.3 倍，带编译 SAM3 主干可到 10.55 fps，而对应编译级联为 3.00 fps。S3FD+LoCoNet 为 24.3 fps，高于 OmniSpeakfull。上述数据测的是离线帧吞吐；首帧延迟或移动端时延尚未报告。9.51 fps 低于 25 fps 视频速率，实时部署仍需更强硬件、并行或工程优化。

### 同步预训练和对照损失的不可替代性：误报减少在哪里

#### 同步预训练缺失的代价

消融先回答：没有第一阶段同步预训练，只靠第二阶段有标注的说话数据能否补回来。对照协议保持 Whisper、DINOv3、SAM3 的初始权重、训练数据和更新预算一致；去掉预训练的一侧从零初始化同步模块，并从第一次更新起在联合目标中训练它，同时 Whisper 仍冻结。两者都停在同样的第二阶段冻结阶段，因此比较的是在这套协议下预训练流的作用。

| Pretraining | AVA† mAP | AVA† AUC | WASD mAP | UniTalk mAP | MovieTalk mAP | Talkies mAP | Columbia F1 | Ego4D mAP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ours | 94.8 | 97.5 | 95.5 | 87.4 | 91.9 | 96.6 | 96.8 | 67.1 |
| None | 93.4 | 96.9 | 94.9 | 83.6 | 90.1 | 94.0 | 90.2 | 64.9 |
| Loss | −1.4 | −0.6 | −0.6 | −3.8 | −1.8 | −2.5 | −6.6 | −2.2 |

完整预训练一行在八项指标上都高于无预训练对照；负的差值行表示去掉同步预训练后的下降，按四舍五入前计算。下降最大的是 Columbia 的 6.6 个 F1 百分点与 UniTalk 的 3.8 个 mAP 百分点，随后是 Talkies 的 2.5、Ego4D 的 2.2 和 MovieTalk 的 1.8；WASD 的 mAP 与 AVA 的 AUC 各降 0.6 个百分点。直接监督能在部分数据上接近预训练，整体上仍随基准出现明显下降。

#### 遮挡探针揭示的非唇部线索

空间锚定损失会保留同步热图而改变原始响应，因此要看模型是否只靠嘴，需要主动遮住输入区域并观察输出是否仍成立。下面探针在极小脸和背对镜头两类样本上，遮住嘴、全身、躯干与手、头肩或画面上方对照条，并同时显示音频—视频相似度热图与说话概率；这是干预性证据，热图只说明空间响应的一部分。

![原论文 Figure A.1：Figure A.1. Cues beyond the lips.](/audio-research-portal/images/papers/2612.35372/figure-4-ddfe5ec873c30f2c.png)

> **图片来源：** 原论文 PDF 第 17 页（含图 A.1）

*论文图 4：局部遮挡探针：遮去嘴、全身、躯干手部或头肩后，相似度热图与说话概率的变化（原论文 Figure A.1）。*

在子图（a）的两张极小脸行中，原始说话概率为 0.97 和 0.94；遮住全身后降到 0.10 和 0.23，只遮躯干和手也降到 0.44 和 0.42，均落到 0.5 以下；遮住颈部与肩部则为 0.97 和 0.95，遮住画面上方对照条为 0.97 和 0.96。子图（b）的两张背身说话人原始为 1.00 和 0.94，只遮嘴仍有 0.87 和 0.79，整脸遮住后不再检出，而第一阶段的同步热图移到抬起的手和前臂。结果支持在嘴不可靠时，头和上身、躯干、手势仍可携带同步线索；各样本的线索组合可随场景变化。

#### 只用 InfoNCE 时误报集中在哪里

另一个问题是对比目标本身是否足够。把完整第一阶段换成只做双向 InfoNCE：不按语音标注筛选时间步，不构造显式负对，也去掉对应关系、匹配和零目标；训练视频、增强、更新数和第二阶段设置保持一致。随后把全部正在说话的人脸与三类非说话脸配对，先在视频间汇集帧，再分别计算 ROC-AUC；三类是旁边有人说的听者、画面无人说而声音来自画外的帧，以及完全无声帧，此指标不依赖阈值且不受负类样本量影响。

| Pretraining | Listener | MovieTalk Off-screen | No speech | Listener | Ego4D Off-screen | No speech | AVA | Listener WASD | Listener UniTalk | Talkies |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ours | 96.1 | 96.4 | 98.1 | 76.4 | 77.8 | 91.2 | 95.5 | 97.4 | 95.3 | 98.5 |
| InfoNCE only | 95.5 | 95.8 | 97.7 | 71.8 | 74.0 | 89.8 | 95.1 | 97.2 | 95.2 | 98.2 |
| Loss | −0.7 | −0.7 | −0.3 | −4.6 | −3.9 | −1.4 | −0.4 | −0.2 | −0.1 | −0.3 |

完整第一阶段在全部十列都高于只做 InfoNCE。无声上下文本来已容易分开：MovieTalk 的无声帧为 98.1 对 97.7，Ego4D 为 91.2 对 89.8，差距较小；一旦有语音，听者与画外声成为主要误报源，MovieTalk 的 96.1 对 95.5、96.4 对 95.8，Ego4D 的 76.4 对 71.8、77.8 对 74.0，差距明显放大。AVA、WASD、UniTalk、Talkies 缺少逐帧画外语音标注，表中只报告听者列，另外两类在此不列。这里按帧配对；每一数据集先算一个 AUC 再做宏平均是另一种口径，因此分母与按剧集等权的 DER 均值分别计算。

### 哪些结论可以外推，哪些部署条件仍需验证

复现这套结论的最低前提包括 Whisper-base、DINOv3 ViT-B/16、SAM3 及其传播与嵌入组件、MovieTalk 高一致标注和多数据集混合。MovieTalk 训练划分用单标注，测试划分独立双标注并在不一致时复核，这支持测试金标准；训练标签的噪声水平仍需另行评估。论文给出项目页面，核实来源清单中没有确认可用的公开代码、权重或数据下载条目，资源可用性仍待确认；训练 GPU 型号与总能耗也未披露。

部署还要接受上下文和时延代价。模型每个查询块要读居中 64 帧窗口，而查询块只有 16 帧；按 25 fps 计算，内部块每侧多出 24 帧，即约 0.96 s 的前后上下文，短边界则被裁剪或掩码补齐。当前运行方式是离线成块预测，相邻查询块的 64 帧上下文会重叠；逐帧因果流式的表现尚未验证。实测单 B200 的 9.51 fps 低于 25 fps，原文未报告首帧延迟、流式排队、显存占用或移动端表现；实时可用性需另测这些指标。

说话人分离结果还需要外接组件：ArcFace 聚类、现成音频说话人分离器、跨模态重叠匹配与声音复核。原文在各基准验证划分上搜索说话阈值、聚类距离和合并策略，并要求视觉身份连续至少 3 帧、音频簇与视觉身份重叠至少 1 s 才视为匹配，另有声音检查阻止把画外音并到可见身份。于是四项最佳或并列最佳依赖逐基准校准和外接模型，跨域上线需重新校准；Ego4D-AVD 的弱点正暴露画外摄像者与相机运动场景的边界。

因此，对语音与音频方向的研究生而言，最可迁移的思想是让同步信号参与“看哪里” 的先验，再用集合预测把定位和说话判别联合监督；最需要警惕的是把不同检测器、不同训练集和不同平均口径的结果作简单大小比较。是否采用该方案，取决于能否承受 2.56 s 窗口、GPU 推理和逐域校准；若目标是低时延边缘设备或只有干净裁剪图，整帧优势需要在该设定下重新验证，原文也未覆盖这些部署条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频为 16 kHz 波形，经 Whisper-base 提取并池化为每秒 25 个时间步；视频重采样到 25 fps，训练和上下文窗口为 64 帧（2.56 s），查询按 16 帧非重叠块送入；全帧 SAM3 输入 1008×1008，裁剪分支 224×224。原文未披露压缩码率、首帧延迟（TTFA）与实时因子（RTF）。
- **训练与评测数据**：同步预训练使用 LRS2、Seamless-Interaction、AVSpeech、FineVideo 与 MovieTalk 训练划分；全帧通用模型在 AVA-ActiveSpeaker、MovieTalk、UniTalk、WASD 上训练，人脸裁剪模型另加 Talkies、TalkSet 与 Ego4D。MovieTalk 含 277 部影片、21.9 h；训练划分为 208 部影片、9,659 个片段、17.52 h。
- **算力与训练耗时**：论文只致谢 GPU 支持，未披露训练 GPU 型号、数量与总耗时；推理吞吐在单个 B200 GPU 上测得，样本为 6 个 AVA 验证片段共 2,961 帧、25 fps。
- **核心超参数与配置**：第一阶段 Adam、批大小 16、20,000 次更新，前 1,000 步线性预热到 10⁻⁴ 后余弦衰减至 10⁻⁶；第二阶段 AdamW、批大小 16、权重衰减 10⁻⁴、梯度范数裁剪 1，基准学习率冻结阶段 10⁻⁴、微调阶段 2×10⁻⁵，音视频流乘 0.25，解码器 6 层、每帧 200 个查询，先冻结 1 轮再微调 2 轮；未匹配存在负样本权重 0.032，空间锚定温度 0.1。
- **推理速度与部署开销**：视频按 25 fps 切成 16 帧非重叠查询块，每块读居中 64 帧（2.56 s）上下文并做单次前向，无测试时增强。单 B200 上全帧模型 9.51 fps，带编译 SAM3 主干为 10.55 fps；原文未报告首帧延迟、显存占用、RTF 或移动端表现。
- **开源产物与协议状态**：论文给出项目页面；代码、模型权重与 MovieTalk 数据的具体公开下载状态未获可核对来源证实，不能仅凭项目页认定已经公开。
- **附录与补充材料要点**：附录包含输入区域遮挡探针、含配音与不含配音的 AVA 结果、S3FD 与 SAM3 人脸轨迹上的定位对照、EasyCom 多通道比较、逐节目说话人分离、完整损失与跟踪阈值，以及 MovieTalk 标注工具、训练单标注和测试独立双标注复核。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.35372v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：完整同步预训练相对无预训练(None)将 AVA mAP 从 93.4 提高到 94.8、Ego4D mAP 从 64.9 提高到 67.1，支持预训练收益。

- 核心优势：全帧 OmniSpeakfull 在六个定位基准均高于表列基线，例如 WASD 86.9 对 77.2、UniTalk 80.0 对 73.5、AVA 84.7 对 84.3。

- 核心优势：将可见人脸检测、框定位和发声判断统一为查询式集合预测，并以不读取发声分数的匈牙利匹配解耦空间分配与发声分类。

- 主要短板：全帧 Ego4D 检测 61.8 明显低于裁剪专家，Ego4D-AVD 的 DER 48.3% 仍比纯音频 DiariZen 的 48.2% 高 0.1 个百分点。

- 主要短板：正文称 Ego4D 与 GateFusion“持平”，但表中为 77.7 对 77.8，存在 0.1 点表文叙述矛盾。

- 主要短板：未给出第一方代码、模型权重及 MovieTalk 获取链接且无未来开放承诺，限制外部复用。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
