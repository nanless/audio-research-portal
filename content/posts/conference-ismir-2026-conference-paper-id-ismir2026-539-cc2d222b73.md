---
title: "Assessing AI-Generated Music Detection in Real-World Broadcast Monitoring"
date: 2026-12-15
draft: false
description: "清晰训练与仿播出训练的同容量卷积检测器在清晰前台接近完美，却在合成与真实播出中逐级退化，真实电视上前景背景均出现严重得分重叠，仿播出训练仅部分缓解。"
tags: ["基准测试", "数据集", "CNN", "音频深度伪造检测"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "真实广播中的合成音乐检测为何仍然困难"
paper_digest_original_title: "Assessing AI-Generated Music Detection in Real-World Broadcast Monitoring"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-539"
paper_digest_workbench_source_sha256: "ad0c3c9ed648a5e277c25569c74cbe42f95c20e4751506d52ee150b552ee49c2"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_539.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1fLsBSInprjMPnIDcZrEQK7As_xH4mFzO&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "清晰训练与仿播出训练的同容量卷积检测器在清晰前台接近完美，却在合成与真实播出中逐级退化，真实电视上前景背景均出现严重得分重叠，仿播出训练仅部分缓解。"
paper_digest_reader_sections: [{"heading":"真实广播为何让合成音乐检测失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"BAMM 构建流程与三级评测总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"参考标签如何经集成筛选确立","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"共享结构与双训练域的预处理细节","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三级退化与前景背景差异","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"得分重叠与漏检诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"David López-Ayala"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Fernando Garcia de la Cruz"},{"affiliations":["BMAT Licensing S.L., Barcelona, Spain"],"name":"Pablo Zinemanas"},{"affiliations":["BMAT Licensing S.L., Barcelona, Spain"],"name":"Emilio Molina"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Martín Rocamora"}]
paper_digest_abstract_sha256: "e800a24d60c6befbc3422e7ac5965fcde6bcb5831f7e4ff20c4309b82ff788f9"
paper_digest_sidecars: {"citation.bib":{"sha256":"413871ea9f5923a7031dc2b908c075352c324cc0e25a95cd1705e31846eb866b","url":"/audio-research-portal/client/papers/2026-12-15/conference-cc2d222b733b4ce9bb1768ff/citation.bib"},"citation.json":{"sha256":"8b511ebc1b91466722da9830140b3516fcd7bf168d0538a04959c7c2ad08686c","url":"/audio-research-portal/client/papers/2026-12-15/conference-cc2d222b733b4ce9bb1768ff/citation.json"},"citation.ris":{"sha256":"e8ec67d3e1f328b470c54304347bb70915239b15d91ec1de6aaa1a0f58ac8642","url":"/audio-research-portal/client/papers/2026-12-15/conference-cc2d222b733b4ce9bb1768ff/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a7e635fec646f4fde8e2c63e659c0415bc073b3572d0df731cd148da96a611fb","url":"/audio-research-portal/client/papers/2026-12-15/conference-cc2d222b733b4ce9bb1768ff/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-539"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_539.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1fLsBSInprjMPnIDcZrEQK7As_xH4mFzO&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "993cd3bb7f4be714da08b33a88680e62267dd176c5748c129ec20e770c7238a3"
paper_digest_api_reader_plan_sha256: "171b0e3001be95261302e855462eea7a69bfe6827789e319dac2dcf12af64d31"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "40591579e32901bda9a8500769612f95a3f6df83c14aa4c85da8e7ab2979bbb5"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f26d1ddcc9e7674405533b3e66c2911b19c157de9dfc049cd187ef5cbc5a36b0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "83df01f2c734f09300ae7e971bc2a4f85297a6e5c513f1f318ace614dd4a70ac"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6c6cb5fa3a66a758d29d030f0e43d096683d0eab10da81efe33100e799901207"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "CNN"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "763122ed2f90e665782b4a77925a9f9f4935b0577eb25464f851c63ac8f63453"
paper_digest_publication_view_derivation_sha256: "df2851298f2c76f0ca3a5e49da7de3d57825d1408fe9165ae34ef5736e94704b"
paper_digest_publication_view_article_sha256: "a09828be79b38eba2896c9c3eba174f77e5c43b0c204a426e0b6d86aac0639a3"
---

# 📄 真实广播中的合成音乐检测为何仍然困难

> 英文题目：*Assessing AI-Generated Music Detection in Real-World Broadcast Monitoring*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-539`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_539.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1fLsBSInprjMPnIDcZrEQK7As_xH4mFzO&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- David López-Ayala：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Fernando Garcia de la Cruz：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Pablo Zinemanas：BMAT Licensing S.L., Barcelona, Spain
- Emilio Molina：BMAT Licensing S.L., Barcelona, Spain
- Martín Rocamora：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

## 📌 核心摘要

**问题与瓶颈：** 待判对象是电视广播中的音乐片段，需判断其中音乐由生成模型合成还是由人类创作，输入为 5 s 至 60 s 的单声道广播音频，输出为 AI 生成概率及二分类标签。广播中的音乐常变短并退居背景，与占主导的语音和音效混合，再经 8 kHz 采样与 AAC-LC 低码率压缩，生成器在解码阶段留下的可检测痕迹易被掩蔽或削弱。现有检测器在孤立高保真前景音乐上接近满分，但在合成广播混合上已大幅退化，而真实电视内容的音效、转场、混音策略与传输约束更复杂，此前评估多依赖合成混合，未能度量真实域差距。

**核心思路与方法架构：** 与最接近基线相比，本文固定卷积神经网络容量不变，仅改变训练域，以干净前景音乐训练的 CNN Clean 对照以广播混合数据训练的 CNN Broadcast，从而隔离训练分布的影响。方法沿单条广播片段串行处理，先将音频转为单声道并重采样至 8 kHz，再经窗长 2048 与跳长 1024 的短时傅里叶变换求功率谱，映射至 20 Hz 至 4 kHz 的 128 个梅尔频带并转对数分贝表示，以全局均值 -4.0 与标准差 3.0 标准化后切分为 5 s 窗输入网络。网络为用于判别 AI 痕迹的卷积神经网络 (convolutional neural network, CNN)，含 6 层卷积且滤波器数依次为 16、32、64、128、256 与 512，核尺寸为 3，后接平均池化与 2 层全连接并输出 AI 生成概率，训练与推理均为离线整段处理。广播训练侧保留同源音乐并混入语音，按 70% 混合与 30% 干净配比并在 -30 dB 至 +30 dB 随机信噪比下混音，再以单声道 8 kHz 与 40 kbps 编码后送入同一预处理，以此让模型在掩蔽下学习残留痕迹。

**关键实验与核心代价：** 在由 476 对风格匹配的人类-AI 干净配对构成的干净前景音乐 (clean foreground music, CFM) 上，CNN Clean 与 CNN Broadcast 的 F1 分数 (F1-score，精确率与召回率的调和平均，越高越好 ↑) 均为 0.992，两者持平，ROC 分别为 0.998 和 0.996，同样接近满分，说明低质训练学到的痕迹在高质量前景音乐中仍可检出。在由同一批源材料经受控混音生成的 3,294 条共 54.9 小时合成广播 AI-OpenBMAT 构成的合成电视广播 (synthetic TV broadcast, STB) 上，F1 从 CNN Clean 的 0.342 提升至 CNN Broadcast 的 0.661，ROC 从 0.909 提升至 0.926，后者高于前者，说明广播混合训练缓解了掩蔽。在由 40 小时真实电视录制 BAMM 构成的真实电视广播 (real TV broadcast, RTB) 上，F1 从 CNN Clean 的 0.186 提升至 CNN Broadcast 的 0.472，ROC 从 0.707 提升至 0.775，后者高于前者，但较 STB 进一步大幅回落。RTB 内前景音乐 AUC 从 CNN Clean 的 0.782 提升至 CNN Broadcast 的 0.858，背景音乐 AUC 从 0.667 提升至 0.745，组内前景均高于背景，说明掩蔽仍是主因且音质退化与真实混音带来额外代价。

**适用边界与深读导览：** 结论成立前提是目标生成器为 Suno v3.5、检测器为固定容量的 6 层 CNN、音频为 8 kHz 采样与 40 kbps 级低码率条件，且片段时长为 5 s 至 60 s，未覆盖其他商用生成器、高保真广播链路与跨架构检测器的泛化。STB 至 RTB 的比较同时改变了混合真实性与采样率和码率，不能单归因于某一项。深读时可围绕参考曲目筛选的零误报校准是否引入选择偏置、广播混合训练保留了多少可检测痕迹，以及真实录制中的音效与混音策略如何进一步抹除这些痕迹来核查性能权衡。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/DaveLoay/BAMM-dataset.git> → <https://github.com/DaveLoay/BAMM-dataset> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 真实广播为何让合成音乐检测失效

生成式音乐的门槛降低同时带来了透明度与报酬分配难题，涉及训练数据来源、作者界定与欧盟人工智能法案对合成内容可识别性的要求。Deezer 报告曾出现单日新增上传中 50% 被判定为完全合成，电视监测方也报告合成音乐占比上升。对入门者而言，任务输入是混有语音与音效的播出音频，输出是对其中音乐片段判定为合成或人工创作，直接关系到版税归属与标注义务。围绕 Suno 与 Udio 的诉讼与授权谈判进一步凸显了可靠检测的紧迫性。

在孤立高保真曲目上，基于神经音频编解码痕迹的卷积检测器曾报告接近完美的准确率，依赖解码阶段残留的伪影与频域规律。但广播环境完全改变了信号形态，音乐常以 5 s 至 60 s 的短片段出现，频繁退居背景并被占主导的语音或音效遮蔽，还要经历转场、剪辑、动态处理与低码率存储。本工作面对的工业监测代理流为单声道 8 kHz 与至少 40 kbps 的 AAC-LC 编码，远低于消费级播出标准，构成最坏情形挑战。

已有广播研究用人工混合模拟播出条件，按真实电视的时长分布与响度关系将人工制作音乐与风格匹配的 Suno 延续片段混合，形成可控基准并观察到显著退化。但合成混合仍无法复现真实录制的全部复杂性，包括多样的混音策略、音效与传输损伤。为此本文引入 BAMM 数据集，收录约 40 小时真实电视录制并保持约 20 小时合成与约 20 小时人工的平衡，覆盖全球 4,200 个频道的 2025 年 1 月至 2026 年 3 月播出，直接在目标环境中检验检测器。所有片段保留原始播出音视频，未经人工重混，因而更贴近版税监测的实际输入。

为分离训练分布与信号可见性的影响，作者固定模型容量并对比两种训练域，设置由易到难的 3 级场景。第一级为清晰前台音乐，第二级为合成电视播出混合，第三级为真实电视播出。比较的两个卷积模型结构与输入表达完全相同，仅在清晰前台与仿播出混合数据上训练不同，聚焦回答仿真训练能否迁移到真实播出，以及遮蔽在多大程度上本质降低了伪影可见性。这种设计使性能差异可归因于训练域而非参数规模。

#### 参考系从解码伪影到播出混合的延伸

解码伪影思路认为生成系统在解码阶段留下可检测痕迹，卷积模型在受控条件下利用梅尔谱捕捉这类纹理，后续傅里叶分析进一步解释了商用平台曲目中类似模式的存在。另一条路线采用空时表征区分合成与人工歌曲，在受控数据上同样报告接近完美的表现。但采样率与码率变化可能诱导模型依赖数据特有捷径，域内完美并不保证跨条件泛化，这为播出评估埋下伏笔。

播出研究则把焦点转向混合本身。相对响度估计刻画音乐在混合中的前景背景关系，深层音乐检测器沿用前景音乐、背景音乐与语音的三分类以剔除音效与误匹配。音频指纹以地标匹配在电视录制中定位参考曲目，已有基准专门检验播出条件下的匹配能力。合成电视数据沿用真实电视的时长分布与响度关系组织混合，虽能复现遮蔽与转场剪辑的部分影响，仍属于人工控制的近似。

#### 从清晰参考到真实播出的取数思路

为获得可信的真实播出标签，作者先在清晰前台条件下组织五模型集成。人工类限定为 2020 年 1 月至 2022 年 12 月发行，早于 Suno v3.5 及同等质量商用系统的出现。合成候选须同时越过五个模型的各自校准阈值，要求全体一致同意。五个模型覆盖不同采样率与特征，全部在清晰前台二分类上达到 98% 以上 F1 值，校准集包含 5,000 首 Da-TACOS 人工曲目与 500 首合成对照，校准目标为人工集零误报。

参考曲目确定后，地标指纹在 2025 年 1 月至 2026 年 3 月的全球存档中定位播出位置，直接截取原始音视频而不再重混。存档覆盖全球 4,200 个频道，片段时长为 5 s 至 60 s，音频为单声道 8 kHz 与至少 40 kbps 的 AAC-LC 编码。深层音乐检测器保留含音乐片段并给出前景背景划分，剔除纯音效与错误匹配。时间维度的检验显示集成打分在 Suno v3.5 发布前保持低值，发布后明显抬升，随后因同系列新模型出现而回落，与真实采用过程一致。

### BAMM 构建流程与三级评测总览

要理解数据可信度，先看清从播出中出现的音乐到最终数据集的完整走向。下图左侧给出两个原始来源，上方虚线框完成参考曲目的类别划分，下方蓝色框完成定位与过滤，右侧为最终数据集。注意两个漏斗分别对应合成与非合成筛选，以及中间汇合点的含义。

[![原论文 Figure 1：Generation pipeline for BAMM dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5d69d82ccaa2/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5d69d82ccaa2/figure-1.png)

*论文图 1：BAMM 数据集生成流程示意，从参考筛选经指纹定位到音乐检测过滤（原论文 Figure 1）。*

该流程由上方选择与下方检索过滤两阶段构成。播出中出现的音乐分别经过智能检测分支与按日期筛选分支，得到合成音乐参考与非合成音乐参考后在加号节点汇合。汇合后的参考集合与电视录制一同进入指纹与播出检索，以地标指纹在存档中找到精确播出位置，再经深层音乐检测器过滤掉音效与错误匹配，仅保留含前景或背景音乐的片段。这种设计保留了原始播出音频与视频的真实损伤与制作语境，而非人工重混。图中机器人图标表示智能检测，日历图标表示按日期筛选，指纹图标表示匹配，服务器图标表示过滤。

#### 增量与信号规格如何界定

相对最近的合成播出基准，本文的实质增量是将评估从受控混合推进到真实电视录制，并提供 40 小时平衡数据与前景背景标注。信号规格全程统一在低资源监测条件下，存档音频为单声道 8 kHz 与 40 kbps 代理流，最终片段为 5 s 至 60 s 的 .mp4 原始播出音视频。评测保留 22.05 kHz 与 353 kbps 的清晰与合成材料作为对照，使退化可归因于混合与真实损伤而非单纯重采样。

#### 3 级场景如何隔离训练域效应

评测设置 3 级递进场景并固定模型容量以隔离训练域效应。清晰前台音乐提供伪影检测的受控上限，合成电视播出引入可控的音乐语音混合，真实电视播出则纳入全部实际复杂性。两个卷积模型共享六层卷积与两层全连接结构与 5 s 窗输入表达，仅训练数据不同，分别对应清晰训练与含 70% 混合的仿播出训练，检验方向为训练分布能否补偿遮蔽带来的可见性损失。

### 参考标签如何经集成筛选确立

参考曲目的标签错误会直接污染后续检索，因此需先看集成判断随时间的变化。下图横轴为合成概率得分，取值范围为 0.0 至 1.0，纵轴为 2021 年至 2026 年的上下半年行。注意早期蓝色分布集中在低分区，而 2024 年下半年后红色与橙色分布在高分区隆起，并标注了 Suno 各版本发布时间。

[![原论文 Figure 2：Distribution of AI-probability scores produced by the detector ensemble for tracks released from…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5d69d82ccaa2/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5d69d82ccaa2/figure-2.png)

*论文图 2：集成检测器合成概率随年份半年的分布演变与版本标注对照（原论文 Figure 2）。*

该分布验证了保守标注策略的合理性。在 Suno v3.5 于 2024 年夏季发布前，各半年行的得分均紧贴 0.0 附近，仅有微小拖尾。2024 年下半年起高分区出现明显隆起并在 2025 年保持，之后随新版本出现而略有回落，与 Suno v3.5 的真实采用节奏一致。图中标注了 Suno v3.5 于 2024 年夏季、Suno v4 于 2024 年 11 月、Suno v4.5 于 2025 年 5 月、Suno v4.5+ 于 2025 年 7 月与 Suno v5 于 2025 年 9 月，说明高门限能够捕捉新出现的合成风格。

#### 集成构成与校准如何保证零误报

集成由五个在不同数据、采样率与特征上训练的二分类器构成。第一个为本文评估的 8 kHz 梅尔频谱图卷积模型，第二个为 16 kHz 时空令牌模型并在对照集上表现最优，第三个为 16 kHz 梅尔频谱图卷积模型，第四个为基于伪影指纹的逻辑回归，第五个为同特征上的多层感知机。五者在清晰前台条件下 F1 均高于 98% 并经 5,000 首 Da-TACOS 人工曲目与 500 首合成对照校准，使人工集合上的错误数为零。人工类限定为 2020 年 1 月至 2022 年 12 月发行以早于高质量合成系统，合成类仅当五个门限全部超过时纳入。

#### 检索汇合与过滤如何分工

标签确定后区分检索与汇合的不同作用至关重要。检索指用地标指纹在 2025 年 1 月至 2026 年 3 月的存档中定位参考曲目的精确播出位置，属于跨库匹配而非特征融合。汇合仅指将合成与非合成参考名单在加号节点合并为统一查询集合。随后深层音乐检测器将每段判为前景音乐、背景音乐或语音，仅保留含音乐的片段并复用前景背景标注供后续分组评估，从而剔除音效与错误匹配。

### 共享结构与双训练域的预处理细节

两个模型共享完全相同的卷积结构与输入表达，以保证容量一致。网络含六层卷积，滤波器数量依次为 16、32、64、128、256 与 512，卷积核尺寸为 3，其后为平均池化与两层全连接。预处理先将音频转为单声道并重采样至 8 kHz，再以窗口长度 2048 与跳长 1024 作 STFT（短时傅里叶变换），将功率谱投影到 20 Hz 至 4 kHz 范围内的 128 个 Mel 频带，取对数分贝并以全局均值 －4.0 与标准差 3.0 标准化，最后切分为离散时间窗作为网络输入张量。

清晰训练仅用清晰前台音乐，人工类取自约 25,000 首的 FMA 中规模集合，合成类取自约 19,000 首的 SONICS 中 Suno v3.5 子集，每批从每首曲目随机抽取五个 5 s 片段。仿播出训练沿用相同音乐来源并加入 360 小时 LibriSpeech 清晰语音，按每类 70% 混合样本与 30% 清晰样本构成，语音拼接至铺满整首音乐并以 －30 dB 至 ＋30 dB 内随机信噪比混合，再以单声道 8 kHz 与 40 kbps 编码后进入同一预处理。

固定结构与固定音乐来源使差异只能来自训练分布，而非参数规模或曲目风格。70% 与 30% 的配比既让模型充分见到语音遮蔽，又保留清晰伪影的原型，避免完全遗忘孤立音乐的特征。信噪比区间覆盖音乐占优到语音占优的两端，拼接铺满保证长音乐全程都有竞争声，低码率压缩则让训练提前适应代理流的频带缺损与编码痕迹。

#### 一秒信号如何走完全程

以 1 s 输入为例跟随张量形态走一遍。1 s 在 8 kHz 下对应 8,000 个采样点，记波形为 \(w\)。经窗口长度 2048 与跳长 1024 分帧后，有效帧数约为 6 帧，投影到 128 个频带即得 128 行 6 列的对数梅尔谱。标准化将每格分贝值减去 －4.0 再除以 3.0，输出仍为浮点矩阵并送入卷积堆叠提取伪影纹理，最终经全连接输出对数几率并转为合成概率。5 s 窗则对应 40,000 个采样点与约 38 帧，构成网络的实际输入单元。教学例子中帧数由公式直接推导，未引入外部数值。

128 个频带只覆盖 20 Hz 至 4 kHz，恰好对应 8 kHz 采样可保留的有效频段，迫使模型只在低频分量中寻找伪影。减均值除方差把不同响度的分贝谱拉到同一量级，避免音量大小主导判断。5 s 窗是唯一的判定单元，长片段需靠多窗合并，原文未说明窗间取平均还是按片段合并，因此复现时须明确聚合方式才能对齐分数。

#### 前向更新与推理聚合如何区分

训练与推理均为单向前馈，不存在反向采样或扩散去噪过程。训练时前向计算二分类损失并反向更新全部卷积与全连接参数，未冻结任何模块。推理时以 5 s 窗滑动打分，对长片段需合并窗级得分，原文未披露窗间聚合为宏平均还是按样本合并，也未披露优化器、学习率、批大小与计算硬件。部署开销如延迟与吞吐同样未披露，仅能确认输入为低码率单声道流。

需要区分两组不同动作。训练目标是区分人工与合成的前台二分类，推理方向是从播出混合中估计合成概率，两者输入分布并不一致。检索指用地标指纹在存档中定位参考曲目的播出位置，融合指把音乐与语音按信噪比叠加为训练混合，前者决定评测标签的来源，后者决定仿播出训练的遮蔽强度，不可混为一谈。

### 三级退化与前景背景差异

#### 主表如何显示逐级落差

评测公平性先看数据与指标口径。清晰前台用 476 对人工合成配对，采样率为 22.05 kHz 与码率 353 kbps，风格、音色与调性高度匹配。合成播出用 3,294 首共 54.9 小时的受控混合，沿用相同源材料。真实播出用 BAMM 的 40 小时平衡录制，采样率为 8 kHz 与 40 kbps 的 AAC-LC 编码。指标同时报告阈值相关的 F1（精确率与召回率的调和平均）与阈值无关的 ROC（受试者工作特征）及 AUC（曲线下面积），方向均为越高越好。原文未报告方差、置信区间与人工听测，仅有自动打分。下表按原表行列呈现三行四列对照，同一划分下逐项比较，数值后均紧跟模型名。

| Scenario | CNN Clean F1 | CNN Clean ROC | CNN Broadcast F1 | CNN Broadcast ROC |
| --- | --- | --- | --- | --- |
| CFM | 0.992 | 0.998 | 0.992 | 0.996 |
| STB | 0.342 | 0.909 | 0.661 | 0.926 |
| RTB | 0.186 | 0.707 | 0.472 | 0.775 |

表中清晰前台两模型 F1 均为 0.992。同场景 ROC 分别为 CNN Clean 的 0.998 与 CNN Broadcast 的 0.996。进入合成播出后 F1 降至 CNN Clean 的 0.342 与 CNN Broadcast 的 0.661。同场景 ROC 分别为 CNN Clean 的 0.909 与 CNN Broadcast 的 0.926。真实播出 F1 进一步降至 CNN Clean 的 0.186 与 CNN Broadcast 的 0.472。同场景 ROC 分别为 CNN Clean 的 0.707 与 CNN Broadcast 的 0.775。仿播出训练在后 2 级同时提升 F1 与 ROC 但绝对值仍有限，且在清晰前台 ROC 上略低于清晰训练，构成未胜出项。

#### 曲线如何分化前景背景

阈值无关的排序能力需看 ROC 曲线形状。下图分设全部片段、仅前景音乐与仅背景音乐三个子图，横轴均为误报率，纵轴均为真正率，红色为 CNN Broadcast，蓝色为 CNN Clean，灰色虚线为随机猜测。重点对比红色是否全面高于蓝色，以及前景与背景子图间的整体下移。

[![原论文 Figure 3：ROC curves for the clean-trained and broadcast-trained CNN models when evaluated on all BAMM…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5d69d82ccaa2/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/5d69d82ccaa2/figure-3.png)

*论文图 3：真实播出下全部、前景与背景三组 ROC 曲线与阈值无关排序对比（原论文 Figure 3）。*

全部片段子图中 AUC 分别为 CNN Broadcast 的 0.775 与 CNN Clean 的 0.707。前景音乐子图中 AUC 分别为 CNN Broadcast 的 0.858 与 CNN Clean 的 0.782。背景音乐子图中 AUC 分别为 CNN Broadcast 的 0.745 与 CNN Clean 的 0.667。红色曲线在三图中均位于蓝色之上，但由前景到背景整体下移，说明遮蔽是主要退化源而低码率损伤同样存在。

### 得分重叠与漏检诊断

阈值判定的失效模式需看得分直方图。下图分设 CNN Clean 与 CNN Broadcast 在全部与背景条件下的四格，横轴为合成概率，取值范围为 0.0 至 1.0，纵轴为片段计数，蓝色为人工制作，红色为合成。重点观察低分区重叠程度与高分区小峰的保留情况。

[![原论文 Figure 4：Score distributions for the CNN models under Real TV Broadcast conditions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fff64ac2937e/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/fff64ac2937e/figure-4.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 4（完整原页；图注未完整抽取，以原页为准）。

*论文图 4：真实播出下两模型在全部与背景条件中的合成概率得分分布（原论文 Figure 4）。*

四格均显示人工与合成在 0.0 附近高度重叠，说明大量合成片段得分偏低而非人工被误判。全部条件下 CNN Clean 在 1.0 附近仅保留微弱合成小峰，CNN Broadcast 在高分区保留更多合成计数。背景音乐条件下重叠更严重，CNN Clean 几乎全部挤在低分区，CNN Broadcast 虽在高分区仍有小峰但主体仍偏低。这解释了 F1 远低于 ROC 的原因，即排序部分可分但阈值难以兼顾查全与查准。

以前景背景分组作为自然对照，可隔离遮蔽因素但缺失关键对照。原文未做码率、混响或分离增强的单独消融，多因素同变时仅能报联合差异。未胜出项除清晰前台 ROC 外，还包括前景有限的绝对值与背景下大量漏检。未评测范围涵盖 Suno v4 系列、Udio 与其他编解码痕迹，以及多次运行方差与人工听测，神经代理打分与人耳感知的背离无从判断。

### 边界、代价与复现前提

当前结论的边界首先在于生成器与结构覆盖。基准仅聚焦 Suno v3.5，论文明确指出模型无关检测仍是开放问题，未验证 Suno v4 系列与 Udio 等新系统的伪影是否一致。结构上仅固定容量的卷积模型，未涉及长时建模或声源分离辅助，无法说明更大容量或时序结构能否弥合差距。BAMM 本身为低码率代理流的最坏情形，5 s 至 60 s 短片段与单声道条件可能放大退化，不宜直接外推到消费级立体声播出。

数据条件同样构成明确边界。BAMM 收录约 40 小时真实电视录制并保持合成与人工各约 20 小时的平衡，覆盖全球 4,200 个频道在 2025 年 1 月至 2026 年 3 月的播出。音频为单声道 8 kHz 与至少 40 kbps 的 AAC-LC 编码，片段时长为 5 s 至 60 s 且保留原始音视频。这种代理流规格低于消费级播出标准，虽能代表工业监测的最坏情形，也意味着在高码率立体声或长时完整曲目上的表现仍需另行验证。

#### 声学复杂性带来的双重退化

真实播出的复杂性不只来自语音遮蔽。音效、转场、剪辑手法、动态变化与低质量音频编码都会进一步掩盖合成痕迹，多样的混音策略使同一首参考曲在不同播出位置呈现不同面貌。合成混合虽能控制信噪比与混合比例，却难以复现这类生产与传输环节的叠加损伤，因此由合成混合得到的稳健性不能直接等同于真实播出的稳健性。

前景与背景的划分进一步说明了遮蔽的作用。两类模型在前景音乐上保留一定的区分能力，在背景音乐上更加困难，说明音乐显著性下降会直接削弱伪影可见性。但前景片段的有限表现也表明问题不止于遮蔽，频带缺损与其他播出声同样影响伪影的呈现。主要的困难在于找回合成音乐，而非排除人工内容，许多合成片段同样得到较低的合成概率，尤其在背景条件下更为明显。

#### 统计、部署与复现需要确认的事项

未验证的部署条件还包括统计与感知层面。原文未报告多次运行的方差、置信区间与人工听测，无法判断小幅差异的稳定性，也无法对比自动打分与人耳感知的背离。指纹检索与深层音乐检测器的错误会引入标签噪声，而前景背景分组本身依赖该检测器的输出，存在循环评估风险。流式因果与离线非因果的延迟权衡、RTF（实时率）与显存同样未披露，工业部署的实时代价仍未知。

复现需区分三件事。数据层面，训练用 FMA 中规模集合、SONICS 合成子集与 LibriSpeech 语音可按描述重建混合，评测用清晰配对、合成混合与 BAMM 的时长、采样率与码率已明确。代码层面，论文称基线代码与评测脚本在 Github 仓库提供，CNN Clean 的权重与推理代码在项目仓库提供。系统层面，能否直接运行、权重是否完整可下载与环境依赖均需按仓库实际文件确认，不宜仅凭提及即认定开箱可用。所给材料未见附录，超参与优化细节以原文披露为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：单声道 8 kHz 输入，STFT 窗长 2048 与跳长 1024，128 个 Mel 频带覆盖 20 Hz 至 4 kHz，对数分贝以均值 －4.0 与标准差 3.0 标准化，判定窗为 5 s，BAMM 片段时长为 5 s 至 60 s，存档与评估码率为 40 kbps 的 AAC-LC 或 MP3，对照材料为 22.05 kHz 与 353 kbps
- **训练与评测数据**：人工类约 25,000 首 FMA 中规模集合与合成类约 19,000 首 SONICS 中 Suno v3.5 子集，语音取 360 小时 LibriSpeech 清晰训练分区，校准用 5,000 首 Da-TACOS 人工与 500 首合成对照，评测用 476 对清晰前台、3,294 首共 54.9 小时合成播出与 40 小时平衡 BAMM 真实播出
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量与训练步数耗时，仅说明预处理与训练数据构成
- **核心超参数与配置**：六层卷积滤波器为 16、32、64、128、256 与 512，核尺寸为 3，平均池化后接两层全连接，每批每首抽五个 5 s 片段，混合比为 70% 混合与 30% 清晰，信噪比在 －30 dB 至 ＋30 dB 内随机，优化器、学习率与批大小原文未披露
- **推理速度与部署开销**：以 5 s 窗滑动打分，原文未披露 RTF、延迟、吞吐与显存占用，仅能确认单声道 8 kHz 低码率输入条件
- **开源产物与协议状态**：论文称电视录制 .mp4 见 Zenodo，基线代码与评测脚本见 Github 仓库，CNN Clean 的权重与推理代码见项目仓库，具体文件与可运行性需按仓库实际确认
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以地标音频指纹定位全球 4200 以上频道存档并经深层音乐检测过滤，构建 40 小时两类均衡真实广播数据集 BAMM。

- 核心优势：合成广播 STB 上 CNN Broadcast 的 F1 为 0.661 较 CNN Clean 的 0.342 提升 0.319，ROC 为 0.926 高于 0.909，验证广播混合训练缓解掩蔽。

- 核心优势：干净前景 CFM 上双模型 F1 均为 0.992 且 ROC 分别为 0.998 和 0.996 近满分，表明低质广播训练未损害干净痕迹可检测性。

- 主要短板：真实广播 RTB 上最优 F1 仅 0.472、ROC 仅 0.775，较 STB 大幅回落且背景 AUC 同列最低，说明掩蔽缓解不等于克服可见度与音质退化。

- 主要短板：参考筛选要求 5 检测器全体一致且人类零误报，仅 2 个成员可核对而阈值数值与私有指纹误差未量化，可能仅保留易检样本。

- 主要短板：CFM 行 F1 与 ROC 指标归属存在表文错位，记为 F1 为 0.996 与 0.998 而与封存原表记为 F1 均为 0.992，属口径矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
