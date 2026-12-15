---
title: "MTVEdit-Bench: Benchmarking Editability and Audio-Visual Quality in Multi-Turn Video Editing"
date: 2026-12-15
draft: false
tags: [视频生成, 音频编辑, 基准设计, 知识蒸馏]
categories: [论文速递]
description: "多轮编辑把上一轮输出作下一轮输入并累积视听漂移 ， MTVEdit-Bench 以 350 条链共 2,375 轮跟踪成功与质量 ， MTVEdit 以自身展开训练保质量而让出部分成功率 ， 解码器微调与高精度转码各有前提与代价 。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20174"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多轮视频编辑为何越改越坏与质量保持的代价"
paper_digest_original_title: "MTVEdit-Bench: Benchmarking Editability and Audio-Visual Quality in Multi-Turn Video Editing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20174v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20174v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20174v1.pdf"
paper_digest_version_manifest_sha256: "325558f81ef3bc824b9b89db11eb2017d72dd069d3267b7c5d680c963e5fcf82"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "多轮编辑把上一轮输出作下一轮输入并累积视听漂移 ， MTVEdit-Bench 以 350 条链共 2,375 轮跟踪成功与质量 ， MTVEdit 以自身展开训练保质量而让出部分成功率 ， 解码器微调与高精度转码各有前提与代价 。"
paper_digest_reader_sections: [{"heading":"多轮越改越坏与单轮评测看不见的累积漂移","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两套基准的链条组织 、 参考挂接与逐轮打分口径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"自身展开训练 、 掩膜蒸馏与分频保持的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"成功率权衡与联合成功链上仍在的质量优势","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"保持指令漂移 、 解码器微调与转码精度的对照","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"权衡边界 、 工程选型与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Lovart Research"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haofan Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Song Wu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyu Lao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yichen Gong"}]
paper_digest_abstract_sha256: "53f06c948ac5af0b13cfa96dc70d475ce6097055a412682181576e971a72b59a"
paper_digest_sidecars: {"citation.bib":{"sha256":"d1897ab5a1f74a09cb671692e5e182ba62efaf788adcec3b29327f442203c25d","url":"/audio-research-portal/client/papers/2026-12-15/2612-20174/citation.bib"},"citation.json":{"sha256":"a697862fe91c8a6dc6f2b0b3c4293c1e01b348814322904dda913ae0878a9783","url":"/audio-research-portal/client/papers/2026-12-15/2612-20174/citation.json"},"citation.ris":{"sha256":"825b7e431f6b9d5cda13ae18fb5f903522f77f6e953ebe187dbade846dcddcd2","url":"/audio-research-portal/client/papers/2026-12-15/2612-20174/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"35369030f2079955566e69e5d152a05c3a3a50eb834bc2865174a1a79bb94117","url":"/audio-research-portal/client/papers/2026-12-15/2612-20174/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b00acfb2c5ead2cb68c1f400f06354312b70c126bd540345c395cd9287c05ff1"
paper_digest_api_reader_plan_sha256: "cbb8810979592ac73437f2caace2c1d745975b95a33b6c7a1db886e512665076"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "994c67e3b7f1bf1fcad84800fc90615669fadb11c4f38b1f9ee2b0a060b91ea1"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4c69b920494169bff83e65b34c1ca40cd9fb9127435d3cebe9a405264eaca575"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "eb8a9ce961f4d5aa6228ed8cb06d9c10f3c501c46dc2918ef78436643932f1d4"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f2ef148e5a4e4f647b681f6fa422f6954479166b80169b3af04b1d53a9d6f90a"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多轮视频编辑为何越改越坏与质量保持的代价

> 英文题目：*[MTVEdit-Bench: Benchmarking Editability and Audio-Visual Quality in Multi-Turn Video Editing](https://arxiv.org/abs/2612.20174v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)；[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.4/10 | 技术严谨 7.0/10 | 实验充分 6.2/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Lovart Research：机构信息未能从 arXiv PDF 文本可靠映射
- Haofan Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Song Wu：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyu Lao：机构信息未能从 arXiv PDF 文本可靠映射
- Yichen Gong：机构信息未能从 arXiv PDF 文本可靠映射

原作者元数据中有 1 项仅为分隔标点，未列为作者；其他作者与机构按原来源记录展示。

## 📌 核心摘要

**问题与瓶颈：** 多轮视频编辑把每轮输出直接作为下一轮输入，MTVEdit-Bench 以 350 条 5 轮和 10 轮链共 2,375 轮覆盖局部视觉、全局视觉、纯音频与视听混合改写，部分轮次附加单张静止图像参考。单轮评测无法反映跨轮累积的变暗、模糊、闪烁与声轨失真。论文固定内容做三组对照：在内存中反复编解码的变分自编码器（Variational Autoencoder，VAE）重建、绕开重复 VAE 与 MP4 而直接传递潜变量的扩散变换器（Diffusion Transformer，DiT）在固定保持指令下的编辑、H.264 MP4 反复转码。即使绕开前两类开销，直接潜变量交接下视频与音频仍在保持指令下漂移，指向模型自身是漂移来源之一。

**思路与架构：** MTVEdit 以 H3-Pika 初始化为学生，在自身多轮展开上训练保持能力。学生以前轮自身输出与当前指令为条件，冻结教师与可训练辅助分数模型则以源片段与复合指令为条件，对同一份加噪学生潜变量去噪。首步干净视频估计与输入潜变量的差经阈值化得到时空编辑掩码，掩码内施加掩码投影分布匹配蒸馏校正，掩码外用频率分离保持分别以运行参考锚定粗外观、以当前输入锚定细细节，另以输入声轨为目标做音频潜变量均方误差。学生用 rank-32 低秩适配，辅助分数模型用独立 rank-64 低秩适配，评测时与冻结 H3-Pika 同用 6 步重加噪采样，原 MiniMax-H3 用 20 步欧拉采样，全程直接传递视听潜变量。

**实测对比与代价：** 在 20 条 5 秒局部视觉 Bench 子集与伴随集全部 200 条文本链上，三模型共评估 1,565 轮局部视觉编辑得到 4,695 个编辑视频。原文报告 MTVEdit 在全部四组终轮技术质量（Technical Quality，TQ）、帧质量（Visual Quality Rating，VQR）与音频制作质量（Production Quality，PQ）均最高，但平均编辑成功率多组低于 H3-Pika。摘录可核对的成功数是伴随集 5 轮平均 79.1% 对 84.7%，10 轮 850 次编辑平均 84.9% 对 86.6%，10 轮终轮 82.4% 对 88.2%，全链成功率 ATSR@10 为 47.1% 对 44.7%。10 轮固定保持对照终轮 Bench 上平均结构相似度变化为 -0.099 对 -0.508，对数梅尔谱误差为 0.578 对 1.558，伴随集上分别为 -0.128 对 -0.560、0.763 对 1.713。VAE 微调 10 轮后 Bench 上峰值信噪比与尺度不变信干比分别提高 8.07 dB 与 3.77 dB，伴随集上分别提高 6.35 dB 与 2.87 dB。高精度 RGB 回读比标准路径提高 10.08 dB 与 8.78 dB，降码率因子仅提高 0.20 dB 与 0.30 dB。全部质量与成功判定均用自动指标与视觉语言模型二值判定，未提供人工平均意见分听测与人工看测。

**边界与导读：** 结论成立前提是局部视觉改写加声轨保持、Seedance 2.5 与 MiniMax-H3 生成片段、英文指令、5 轮与 10 轮链、直接潜变量交接而非渲染 MP4 往返。未在主编辑实验中覆盖全局视觉改写、请求改写音频、真实实拍与更长链，参考仅为单张静止图像。值得深读的是掩码内校正与掩码外保持如何分工，以及该分工为何伴随平均成功率回落，固定保持对照须与要求每轮变化的编辑成功率一起解读。

## 🔗 开源与复现资源

- 论文所列链接：<https://mtvedit-bench.github.io/> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/datasets/lovartai/MTVEdit-Bench> — 链接可访问（HTTP 200）；许可证：cc-by-nc-4.0

- 数据相关资源：<https://huggingface.co/datasets/lovartai/MTVEdit-Bench-H3> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/lovartai/MTVEdit-H3> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 模型相关资源：<https://huggingface.co/lovartai/H3-VAE-MT> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 数据相关资源：<https://huggingface.co/datasets/osunlp/MagicBrush> — 链接可访问（HTTP 200）；许可证：cc-by-4.0

- 数据相关资源：<https://huggingface.co/datasets/metazlb/LME-Bench> — 链接可访问（HTTP 200）；许可证：apache-2.0

- 数据相关资源：<https://huggingface.co/datasets/JiayiZhang14/ChatVE-Bench> — 链接可访问（HTTP 200）；许可证：apache-2.0

- 数据相关资源：<https://huggingface.co/datasets/ysicong/Sora100K> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多轮越改越坏与单轮评测看不见的累积漂移

多轮视频编辑把每一轮的输出直接作为下一轮的输入 。 即使单轮改字或换色一次成功 ， 亮度损失 、 视觉伪影与声音失真仍会在链条上累积 ， 直到片段无法交付 。 本文把可编辑性下降与感知质量下降分开 ， 前者指单轮能做的改动到后轮不再可靠 ， 后者指画面变暗 、 闪烁或配乐清晰度下降 。 单轮评测只看一次是否改对 ， 看不见这种跨轮累积 ， 也分不清是指令变难 、 前置失败连带 ， 还是质量本身在漂移 。

#### 单轮盲区与已有数据集的链规模

要定位新基准的位置 ， 需要先看已有编辑数据集在链长 、 链数与总轮次上的覆盖 。 下表精简自原文完整 Table 1 （本精简表未列出图像编辑三行与分辨率时长列） ， 列保留基准名 、 链长 、 链数 、 总轮次 、 来源与可用性 ， 行保留表头与视频编辑四行 ， 便于比较链规模与来源是否公开 。

| Benchmark | Chain length | Chains | Total turns | Source | Availability |
| --- | --- | --- | --- | --- | --- |
| Sora100K [26] | 2–39 | 8,024 | 33,799 | Sora | × |
| ChatVE-Bench [5] | 5–8 | 144 | 907 | VEFX-Bench [21] | ✓ |
| MTVEdit-Bench | 5 or 10 | 350 | 2,375 | Seedance 2.5 | ✓ |
| MTVEdit-Bench-H3 | 5 or 10 | 200 | 1,425 | MiniMax-H3 | ✓ |

精简表显示 MTVEdit-Bench 含 350 条链共 2,375 轮 ， 来源为 Seedance 2.5 ， 分辨率为 1080p ， 时长为 5 s 、 10 s 或 15 s ， 当前可用 。 MTVEdit-Bench-H3 含 200 条链共 1,425 轮 ， 来源为 MiniMax-H3 ， 分辨率为 1344 × 768 ， 时长为 5 s ， 当前可用 。 对照之下 Sora100K 虽有 8,024 条链共 33,799 轮 ， 但来源视频不可用 ， 只提供轨迹元数据 。 ChatVE-Bench 为 144 条链共 907 轮 ， 来源为 VEFX-Bench ， 分辨率约 720p ， 时长约 2 s ， 当前可用 。 链长跨度与来源公开状态决定可比性 ， 总轮次不同不能直接比成功率 。

#### 三路对照与训练推理的分布错位

为固定内容只看漂移 ， 原文做三组对照 。 第一组在内存中反复编码解码视频与音频 ， 不做任何编辑 ， 观察变分自编码器往返本身的保真损失 。 第二组用直接隐变量交接绕开重复编解码与 MP4 转码 ， 以固定保持指令让三个模型各做 10 轮保持 ， 比较解码输出与解码后起始隐变量的差异 。 第三组把源 RGB 帧以 H.264 导出为 MP4 再读回 ， 做 10 轮视频转码 ， 以帧对齐 PSNR （峰值信噪比） 衡量编码质量与读回时 RGB 转换的影响 。 三组都显示即使绕开编解码与转码 ， 模型自身仍会带来视听漂移 。

训练与推理的输入分布不一致会放大漂移 。 在干净来源或固定参考轨迹上训练的模型 ， 推理时却要编辑自身已带瑕疵的输出 ， 这种暴露偏差缺少配对真值 ， 因为视频目标还要跨帧连贯并与配乐同步 。 改招牌字母即使改对 ， 与来源的相似度也会下降 ， 因此必须把编辑是否成功与音画质量分开跟踪 。 完整协议要求视觉改动可见 、 音频改动可闻 、 无关视听内容保持 ， 若对白仍可懂只是稍欠清晰 ， 该轮可判成功而音频质量分下降 。

### 两套基准的链条组织 、 参考挂接与逐轮打分口径

MTVEdit-Bench 的 350 个源片段由 Seedance 2.5 生成并经人工筛除明显质量问题 ， 如物理上不合理的运动 。 片段含 1 至 3 个镜头 ， 标称 5 s 、 10 s 、 15 s 分别对应 121 帧 、 241 帧 、 361 帧 ， 涵盖横屏 16 ： 9 与竖屏 9 ： 16 ， 其中横屏 191 条 、 竖屏 159 条 ， 5 s 片 115 条 、 10 s 片 139 条 、 15 s 片 96 条 。 发布文件为 1080p HEVC 视频 ， 帧率为 24 fps ， 音频为 32 kHz 立体声 AAC 。 元数据记录提示词 、 片段属性与对白标注 ， 区分英语对白 、 中文对白或无标注对白 ， 即谁在何时说什么语言 ， 为后轮是否误删对白提供依据 。

#### 前向链 、 循环链与参考图挂接

每条链把一个源视频配 5 或 10 条指令 ， 每轮只提一个可观察改动并标操作类型与参考图 ， 被测模型用自身上一轮输出作为下一轮输入逐轮生成 。 前向链引入新目标 ， 记为 A 到 B 到 C 到 D ， 含局部前向 、 全局前向 、 混合前向 、 纯音频前向与视听混合前向五类 。 循环链在两种状态间反复切换 ， 记为 A 到 B 到 A 到 B ， 含局部循环与全局循环两类 ， 两种状态均可与原片不同 。 按参考可用性另分两组 ， 纯文本链只用文字 ， 参考链至少一轮配一张静帧并以标记 `<Picture 1>` 指代该轮图像 ， 同图可在后轮复用 。

参考图的稀疏程度决定评测对图文能力的依赖 。 下表完整呈现原文 Table 2 的四行六列 ， 列为分组 、 链数 、 编辑轮次 、 纯文本轮次 、 参考轮次与独立参考图数 ， 行含表头与纯指令组 、 参考组与合计 ， 独立图数已计复用 ， 可直接验算 52 条参考链与 100 个参考轮次的占比 。

| Subset | Chains | Edit turns | Text-only turns | Unique reference turns | Unique reference images |
| --- | --- | --- | --- | --- | --- |
| Instruction-based | 298 | 2,005 | 2,005 | 0 | 0 |
| Reference-based | 52 | 370 | 270 | 100 | 90 |
| Total | 350 | 2,375 | 2,275 | 100 | 90 |

表中纯指令组为 298 条链共 2,005 轮且全部为纯文本轮 ， 参考组为 52 条链共 370 轮 ， 其中纯文本 270 轮 、 参考 100 轮 、 独立图 90 张 。 合计 350 条链共 2,375 轮 ， 其中纯文本 2,275 轮 、 参考 100 轮 。 由此算得 52 除以 350 得 14.9% 的链含参考 ， 100 除以 2,375 得 4.2% 的轮次用参考 ， 每条参考链含 1 至 3 个参考轮 ， 90 张独立图说明 100 个参考轮次中存在复用 。 分母不同不能混用 ， 链占比不能当轮占比 。

#### 逐轮判定与三路质量的计算口径

局部视觉标准下由 gemini-4-carbon 在温度 0 下给出每轮二值判定 ， 输入为该轮完整输入与输出 MP4 、 原始指令与该轮参考图 ， 目标区间默认取全部打分窗 。 第 1 轮输入为处理后源片 ， 之后每轮输入为上一轮输出 ， 即使上一轮已失败也继续 。 无效回答会重提 。 仅当目标改动在正确对象上清晰可见并满足全部显式约束才判成功 ， 无变化 、 局部未改完或靠剪切藏起目标均判失败 。 无关改动仅在违反显式约束或遮挡验证时影响判定 ， 独立改动可在前轮失败后仍成功 ， 缺前置则失败 ， 缺失或不可读输出及中断后剩余轮次均计失败 。

成功率分 3 种分母 ， 平均成功率为全部 NT × T 个计划编辑中通过的百分比 ， 最终成功率只看每链最后一轮 ， 全轮成功率 ATSR 为每轮全过的链占比 。 技术质量 TQ （技术质量） 用 DOVER++ 技术分支检测空时块的模糊与压缩伪影 ， 在 121 帧与 124 帧窗内取 3 个 32 帧片段 ， 起始索引为 0 、 \(d\) 、 \(2d\) ， 其中 \(d\) 等于向下取整的 \(F\) 除以 3 ， 步长为 2 并在窗尾回绕 ， 每片段按 7 × 7 网格每格取 1 个 32 × 32 块并固定位置 ， 平均全部空时位置得 \(s\) 再换算到 0 到 100 。

帧质量 VQR （帧质量） 取 10 个均匀帧含两端点 ， 以质量 95 存 JPEG ， 用 VisualQuality-R1-7B 按 1 到 5 独立打分再平均 ， 不测时序一致性 。 音频制作质量 PQ （音频制作质量） 用 Meta Audiobox Aesthetics 按 1 到 10 打分 ， 反映清晰度 、 失真与动态 ， 预测器转 16 kHz 单声道 ， 按有效时长加权平均非重叠 10 s 窗 。 每链固定 TQ 空间采样种子与 VQR 生成种子 ， 源片作第 0 轮基线 ， 均值只在三模型均可打分的链上计算 ， PQ 排除故意静音片段 ， 变化量 \(\Delta Q\) 等于 \(Q_{T}\) 减 \(Q_{1}\) ， 以首个编辑输出为起点 。

### 自身展开训练 、 掩膜蒸馏与分频保持的分工

复制输入能保质量却完不成改动 ， MTVEdit 要在保持响应局部编辑的同时压住直接隐变量交接中观察到的漂移 。 训练让学生模型编辑自身的上一轮输出 ， 从而见到推理时的瑕疵输入 。 由于这类展开一般缺少配对真值 ， 方法沿用 ACEdit 的分布匹配蒸馏思路 ， 以冻结教师建模目标分布 ， 以可训练的价值评估模型建模学生的展开分布 。 以第 3 轮为例 ， 学生拿到已变红的夹克与加徽标指令 ， 教师与价值评估模型则拿到源片与复合指令 ， 即把夹克变红并加徽标 ， 价值评估模型通过对学生样本去噪来学习展开分布 。

#### 一秒输入的端到端张量流向

取贯穿全文的 1 秒输入为例 ， 视频为 24 fps 下的 24 帧 ， 音频为 32 kHz 立体声下每通道 32,000 个采样点 ， 双通道共 64,000 个采样点 。 视频与音频变分自编码器分别编码为视频隐变量 \(V_{0}\) 与音频隐变量 \(A_{0}\) ， 其通道数 、 帧数与空间尺寸原文未披露 。 之后每轮 \(t\) 学生以当前指令与自身上一轮输出 \(V_{t-1}\) 、 \(A_{t-1}\) 为条件 ， 对高斯噪声初始化的隐变量 \(z\) 在噪声水平 \(\sigma\) 下用预测速度 \(v\) 估计干净隐变量为 \(z\) 加 \(\sigma v\) ， 步间按模态加新噪声 ， 局部前向轮的首步预测决定编辑掩膜 ， 每条展开均匀采样一个去噪步 ， 该轮损失用该步的干净预测 ， 最终隐变量直传下一轮并在交接处截断梯度 。 教师与价值评估模型对同一加噪学生隐变量去噪 ， 掩膜内做蒸馏校正 ， 掩膜外做保持 ， 音频单独保输入音轨 ， 解码后进入下一轮 。

#### 掩膜蒸馏与分频保持的分工

首步干净视频估计 \(x_{0}\) 已能暴露改动位置 ， 局部前向轮在每个视频词元处取其与输入隐变量的平均绝对差并阈值化 ， 取学生与其冻结初值两套掩膜的逐词元最大值以补漏 ， 撤销轮比较输入与存档的改前状态 \(U_{t}\) ， 保持轮用零掩膜 ， 全局编辑的全掩膜代码支持但训练排除 。 空时掩膜 \(m\) 为每个视频词元赋 0 到 1 权重并向通道广播 ， 记教师减价值评估的差为 \(g\) ， 学生减价值评估的残差为 \(r\) ， 按掩膜加权投影去掉 \(g\) 中平行于 \(r\) 的分量 ， 再按掩膜内学生与教师预测的平均绝对差归一化 ， 仅在掩膜内把校正加到学生预测上形成截断目标 ， 掩膜外目标等于预测故蒸馏误差为零 ， 前向轮掩膜内蒸馏 、 掩膜外保持 ， 保持轮跳过蒸馏全图保持 ， 撤销轮掩膜内蒸馏 、 掩膜外保细节 、 全图保粗貌 。

为保灯光颜色与织物纹理 ， 方法把解包隐变量记为形状 C × F × H × W 的 \(X\) ， 其中 \(C\) 为通道数 、 \(F\) 为隐帧数 、 \(H\) × \(W\) 为空间尺寸 ， 每帧每通道按空间块取均值填充得粗分量 \(B\) ， 残差 \(D\) 等于 \(X\) 减 \(B\) 得细分量 ， 两者保持同形 。 粗貌用运行参考 ， 初值为源隐变量 \(V_{0}\) 且只在掩膜内更新 ， 使未改区有稳定目标 ， 细节用当前输入 \(V_{t-1}\) 以保留最新边缘与前轮改动 。 前向轮粗目标为轮前运行参考权重 1 减 \(m\) ， 保持轮为不变参考权重 1 ， 撤销轮为融入 \(U_{t}\) 后的参考权重 1 ， 加权均方在全张量平均 ， 学生目标对 N 轮平均蒸馏加保持加音频损失 ， 音频损失在共享时长上算采样音频预测与当前输入 \(A_{t-1}\) 的隐变量均方 ， 价值评估模型先在前向与撤销轮的多步 detached 估计上暖机 ， 每次学生更新后无梯度重跑同链训练价值评估模型 。

训练池含 1,071 条轨迹来自 736 个源片 ， 每条指定 3 个局部视觉编辑为前向或撤销 ， 随机插入 2 个保持轮组成 5 轮展开并保留原编辑顺序 。 前向在保留早改的基础上加新改 ， 保持要求原样返回以练幂等 ， 撤销逆转前一个同范围非撤销编辑并存其输入隐变量 \(U_{t}\) 等于 \(V_{s-1}\) 作恢复参考 ， 教师须在源片上一次执行全部有效编辑 ， 故连续前向会增加难度 ， 保持与编撤循环在延长展开的同时限制有效编辑数 。 学生自 H3–Pika 初始化并训练秩 32 的 LoRA ， 教师为冻结原 H3 主干 ， 价值评估模型为同主干上另训的秩 64 LoRA 。

推理时 MTVEdit 与冻结的直接基线 H3–Pika 用同一 6 步 Pika 重加噪采样器 ， 原 MiniMax-H3 作 20 步欧拉参考 ， 三者种子与源片匹配 ， 共用原始视频与音频变分自编码器且不做推理掩膜 ， 轮间直传视频与音频隐变量并把内存中解码帧供视觉语言条件使用 。 为控成本只测 MTVEdit-Bench 中 20 条 5 s 局部链 ， 其中 12 条 5 轮 、 8 条 10 轮 ， 半数为局部前向半数为局部循环 ， 源片经中心裁剪缩放到横屏 1344 × 768 或竖屏 768 × 1344 ， 再把末帧重复 3 次把 121 帧补到 124 帧后编码 ， H3 伴随集 200 条链用原生 124 帧与对应音频 ， 局部模板逐字保留原指令并要求保持其余内容 、 构图 、 运镜 、 时序与音频 ， 仅起生成引导作用 ， 2 条链各一轮配参考图且仅该轮可见 ， 保持对照用固定保持提示并保存全部提示 JSON 。

### 成功率权衡与联合成功链上仍在的质量优势

定量评测共用 220 条链的 1,565 个局部视觉轮次 ， 生成 4,695 个编辑视频 ， 含 MTVEdit-Bench 的 20 条 5 s 局部链与 MTVEdit-Bench-H3 的全部 200 条纯文本链 。 前者按打分窗只取前 121 帧与 121 除以 24 s 音频 ， 排除为 H3 推理补的 3 帧 ， 后者取全部 124 帧与对应音频 。 每轮处理源与轮输出各导出一次 ， 复用 Diffusers 0.43.0 的 encode_video 默认设置 ， 局部视觉裁判对比该轮输入输出与原始指令及该轮参考图 ， TQ 、 VQR 与 PQ 均算自同一批 MP4 。 分组按基准与链长 T 等于 5 或 10 报告 ， 同链固定采样种子 ， 均值只在三模型均可打分的链上计算 。

#### 招牌改字链的定性对照

先看样本 000124 的 10 轮局部循环链 ， 目标招牌文字在 MOON 与 SUN 间交替 ， 第 1 轮与第 5 轮应读 SUN ， 第 10 轮应读 MOON 。 下图三行分别为 MiniMax-H3 、 H3–Pika 与 MTVEdit ， 四列分别为源第 0 轮 、 第 1 轮 、 第 5 轮与第 10 轮的同一帧位置 ， 三模型在该链 10 轮全过 ， 适合只看质量分岔 。

![原论文 Figure 4：Qualitative comparison on MTVEdit-Bench sample 000124, a ten-turn local_loop chain with target…](/audio-research-portal/images/papers/2612.20174/figure-1-9583cd1ecf996981.png)

*论文图 1：招牌文字交替链的同帧对照 ， 三行模型在第 10 轮底色分岔（原论文 Figure 4）。*

图中第 10 列最能拉开差距 ， MiniMax-H3 的招牌出现不均匀变色 ， H3–Pika 出现紫绿条带 ， MTVEdit 更接近源帧的均匀招牌底色与地板反光 。 第 1 列三模型起点一致 ， 第 1 轮与第 5 轮三者字母均清晰 ， 说明改字成功不能保证底色不漂 ， 背景变暗 、 窗框失晰与配乐失真会在后轮累积 。 该例说明即使每轮都判成功 ， 未改区域的粗貌与细节仍可能持续劣化 ， 需用后文均值与保持对照量化 。

#### 成功率 、 终轮质量与首末变化

编辑成功率上 MTVEdit 在 MTVEdit-Bench-H3 的 5 轮 115 条链上平均成功率为 79.1% ， 对照 H3–Pika 为 84.7% ， 10 轮 85 条链共 850 个计划编辑上为 84.9% 对照 86.6% ， 差距小于单看第 10 轮的 82.4% 对照 88.2% 。 全轮成功率 ATSR 在 10 轮上为 47.1% 对照 44.7% ， 因失败数 128 对照 114 分布在 45 对照 47 条链 ， MTVEdit 失败更集中故整链全过率反高 。 在 MTVEdit-Bench 上 MTVEdit 在 5 轮平均领先而在 10 轮落后 ， 平均数会掩盖失败是集中少数链还是分散多链 ， 需结合 ATSR 与终轮成功率一起读 ， 且成功率受指令难度与前轮失败连带影响 。

为排除成功与否对质量均值的干扰 ， 下表取两模型每轮全过的联合成功链 ， 只看从第 1 轮到末轮的均值变化 。 下表完整呈现原文 Table 4 的五行九列 ， 列为基准 、 轮数 、 联合成功链数除以计划链数 、 H3–Pika 的 ∆TQ 、 ∆VQR 、 ∆PQ 与 MTVEdit 的对应三项 ， 行含表头与两基准各两种链长 ， 加粗为较高值 ， 方向均为越高越好 。

| Benchmark | Turns | Chains | H3–Pika ∆TQ ↑ | H3–Pika ∆VQR ↑ | H3–Pika ∆PQ ↑ | MTVEdit ∆TQ ↑ | MTVEdit ∆VQR ↑ | MTVEdit ∆PQ ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MTVEdit-Bench | 5 | 5/12 | −2.53 | −0.267 | −1.15 | +0.14 | +0.100 | +0.06 |
|  | 10 | 3/8 | −4.17 | −1.562 | −1.81 | −1.09 | +0.002 | −0.20 |
| MTVEdit-Bench-H3 | 5 | 43/115 | −0.21 | −0.125 | −0.69 | +0.28 | 0.000 | −0.12 |
|  | 10 | 29/85 | −3.22 | −0.786 | −2.76 | −0.39 | +0.051 | −0.55 |

表中 12 组变化量均偏向 MTVEdit 。 在 MTVEdit-Bench-H3 的 10 轮 29 除以 85 条联合成功链上 ， H3–Pika 的 ∆TQ 为 −3.22 ， MTVEdit 为 −0.39 ， ∆VQR 为 −0.786 对照 ＋0.051 ， ∆PQ 为 −2.76 对照 −0.55 ， 其中 MTVEdit 在 29 条链的 ∆VQR 上全部领先 ， 均值为 ＋0.051 对照 −0.786 ， ∆PQ 上全部领先 ， 均值为 −0.55 对照 −2.76 ， ∆TQ 上 23 条领先 。 MTVEdit-Bench 的 5 除以 12 与 3 除以 8 子集只支持描述性比较 ， 但方向一致 ， 说明即使双方每轮全过 ， 质量保持优势仍在 ， 只是编辑幅度可能不同 。

音画质量上 MTVEdit 在四个分组的终轮 TQ 、 VQR 、 PQ 均领先 ， 且从第 1 轮到末轮的平均 ∆TQ 、 ∆VQR 、 ∆PQ 均优于 H3–Pika ， 10 轮组差距更大 。 MTVEdit 的平均 VQR 持平或微升 ， H3–Pika 则下降 ， 在 85 条 H3 10 轮链上 MTVEdit 在第 1 轮三项略低 ， 到第 4 轮反超并拉大 ， 第 1 到第 10 轮 TQ 下降 0.30 对照 3.35 ， 虽全为视觉编辑 PQ 仍下降 0.60 对照 2.53 。 缺人工听测是短板 ， 神经代理分与人工 MOS 可能背离 ， 此处只有代理分 ， 未验证听感 。

### 保持指令漂移 、 解码器微调与转码精度的对照

保持对照固定指令要求原样保留当前输入的视频与音频 ， 不做成功失败判定 ， 含意外跳切的输出也纳入 ， 以同一起点第 0 轮为参考测累积漂移 。 来源固定在看输出前选定 ， 为 MTVEdit-Bench 的 20 个 5 s 片与 H3 集的 200 个片 ， 每片三模型从同一视频与音频隐变量出发各做 10 轮保持并直传输出隐变量 。 参考帧与立体声波形由共享起始隐变量解码得到 ， 每片记 \(s_{t}\) 为第 t 轮与第 0 轮时间对齐 RGB 帧的平均 MS-SSIM （多尺度结构相似性） ， \(s_{0}\) 等于 1 ， 报告 \(\Delta\)MS-SSIMt 等于 \(s_{t}\) 减 1 ， 越负结构损失越大 ， 音频 log-Mel L1 （对数梅尔谱平均绝对误差） 为输出与参考在双通道 32 kHz 立体声 、 128 个梅尔带上的平均绝对差 ， 越大谱漂移越大 ， 第 0 轮均为零 ， 各片等权且只计三模型均可打分的片 。

两基准上平均视觉相似度随轮下降 、 音频谱距离随轮上升 ， 三模型皆如此 。 虽只在 5 轮展开上训练 ， MTVEdit 在 10 轮保持中每轮都最接近第 0 轮 。 第 10 轮在 MTVEdit-Bench 上平均 ∆MS-SSIM 为 MTVEdit −0.099 即平均 0.901 ， 对照 H3–Pika −0.508 ， 平均 log-Mel L1 为 0.578 对照 1.558 。 在 H3 集上分别为 −0.128 对照 −0.560 与 0.763 对照 1.713 ， 端点比较含全部源片 。 直接复制输入可得完美保真 ， 故须结合每轮必改的成功率一起读 ， 保持好不等于改得对 。

#### 解码器微调十轮往返的得失

渲染片段在轮间传递还会叠加编解码与转码漂移 ， 需单独测 10 轮无编辑往返 。 解码器微调固定编码器与隐变量接口 ， 只训视频与音频解码器及其输入投影 ， 用源隐变量与在线多轮解码重编码展开训练 。 评测用固定编码器后验众数并在内存中传重建张量 ， MTVEdit-Bench 先中心裁剪缩放到 768p 即横屏 1344 × 768 或竖屏 768 × 1344 ， 5 s 、 10 s 、 15 s 片在每次编码前补末帧到 124 帧 、 243 帧 、 362 帧 ， 解码后裁回原帧数打分并作下一轮输入 ， H3 集保留原生 124 帧 ， 各片等权 ， 每轮先算各片全 RGB 帧均方再平均转 PSNR ， 另有 SSIM （结构相似性） 、 LPIPS （学习感知相似度） 、 SNR （信噪比） 、 SI-SDR （尺度不变信号失真比） 、 MR-STFT （多分辨率短时傅里叶变换误差） 与 log-Mel L1 。 下图分上下两大块对比原始与微调解码器 。

![原论文 Figure 7：Video and audio fidelity relative to the source over ten VAE round trips on (a) MTVEdit-Bench…](/audio-research-portal/images/papers/2612.20174/figure-2-5992137ae7ccc26e.png)

*论文图 2：十轮编解码往返的视频三项与音频四项保真度 ， 橙色为微调解码器（原论文 Figure 7）。*

子图（a） 为 MTVEdit-Bench 的 350 片 ， 子图（b） 为 H3 集的 200 片 ， 每块上行视频三列为 PSNR 分贝越高越好 、 SSIM 越高越好 、 LPIPS 越低越好 ， 下行音频四列为 SNR 分贝越高越好 、 SI-SDR 分贝越高越好 、 MR-STFT 越低越好 、 log-Mel L1 越低越好 ， 横轴均为重建轮 1 到 10 ， 深色为原始变分自编码器曲线 ， 橙色为微调曲线 ， 各指标纵轴跨数据集共享 。 微调在两基准每轮三项视频指标全优 ， 音频在第 1 轮起点较低 ， H3 子图（b） 下行 SNR 与 SI-SDR 第 1 轮橙色低于深色 ， 首轮谱误差更高 ， 到第 5 轮后四项音频全优 ， 第 10 轮 PSNR 与 SI-SDR 分别提升 8.07 dB 与 3.77 dB 于（a） 、 6.35 dB 与 2.87 dB 于（b） ， 末尾单位覆盖整组数值 。

#### 转码路径中码率与转换精度的主次

转码对照只做视频 MP4 导出读回 ， 用 x264 按 Diffusers 0.40.0 的 encode_video 视频设置以 24 fps 导出 H.264 ， 默认恒定质量因子 CRF 为 23 ， CRF 为 18 以更低量化损失更高码率导出 ， 读回均用 PyAV 解 H.264 ， 标准路径用 FFmpeg 的 libswscale 转 RGB ， 高精度路径计信号范围 、 双线性色度上采样并一次舍入到 8 位 RGB ， 导出为 8 位 4 ： 2 ： 0 H.264 ， 高精度按标签用 BT.709 否则回退 BT.601 。 350 个源片解码后中心裁剪缩放到 768p ， H3 集保留原生 ， 所得 RGB 作第 0 轮参考 \(x_{0}\) ， 两种 CRF 乘两种转换共 4 条件各传自身解码帧做 10 轮 ， 每轮算各片对 \(x_{0}\) 在全范围 RGB 0 到 1 上的均方 ， 片间等权平均再转 PSNR 。 下图左右并列两种数据集 。

![原论文 Figure 8：RGB PSNR relative to the preprocessed source over ten MP4 round trips on (a) MTVEdit-Bench (350…](/audio-research-portal/images/papers/2612.20174/figure-3-036efc275a4a3d5e.png)

*论文图 3：十轮 MP4 转码的 RGB 保真度 ， 虚线蓝色为低量化加高精度转换（原论文 Figure 8）。*

子图（a） 为 MTVEdit-Bench ， 子图（b） 为 H3 集 ， 横轴转码轮 1 到 10 ， 纵轴 PSNR 分贝共享刻度 ， 实线深色为 CRF 23 标准转换 ， 实线蓝色为 CRF 18 标准转换 ， 虚线深色为 CRF 23 高精度转换 ， 虚线蓝色为 CRF 18 高精度转换 。 虚线蓝色在两子图每轮最高 ， 第 10 轮在 CRF 23 下由标准切高精度提升 10.08 dB 于（a） 、 8.78 dB 于（b） ， 保持标准路径把 CRF 由 23 降到 18 仅增 0.20 dB 与 0.30 dB ， 说明读回转换精度主导 ， 单降 CRF 代价在码率而收益小 。 另有掩膜引导推理可在每去噪步按 \(M\) 混合预测干净隐变量与本轮输入隐变量 ， 终步掩膜零处等于输入 ， 掩膜可自干净差分 、 SAM 3 跟踪或注意力图映射并做时序稳定与边缘羽化以减边界闪烁 。

### 权衡边界 、 工程选型与复现前提

当前策略在质量保持与编辑响应间存在权衡 ， MTVEdit 终轮三项质量领先而平均编辑成功率在三组落后于 H3–Pika ， 全轮成功率仅 10 轮 H3 组略高 。 训练与主实验只覆盖局部视觉编辑并保输入音轨 ， 全局视觉编辑与要求改音频的链需另评 ， 风格大改或大面积背景替换后劣化观感回升的非正式观察未定量 ， 且劣化多在未改区 ， 恢复发生在何处 、 何因仍待测 。 基准源片分别来自 Seedance 2.5 与 MiniMax-H3 ， 指令均为英语 ， 链长只有 5 或 10 ， 真实实拍 、 20 或 50 轮长链 、 视频音频多参考均未验证 。

#### 工程选型与复现口径

工程上 3 条经验各有代价 ， 微调解码器改善 10 轮往返的视频与音频重建 ， 但音频起点一度更低 ， 需到第 5 轮后才全优 。 高精度 RGB 转换改善 10 轮转码 PSNR 远超单降 CRF ， 后者提 0.20 dB 与 0.30 dB 而码率更高 。 掩膜引导需能进采样器并有可靠编辑区 ， 否则边界闪烁难免 。 凡在轮间传渲染片段的工作流 ， 都会在模型漂移上再叠编解码与转码漂移 ， 直接隐变量交接虽避开后两者 ， 仍压不住模型自身漂移 ， 需与成功率联合解读 。

复现须对齐打分窗与分母 ， MTVEdit-Bench 子集取前 121 帧与 121 除以 24 s 音频 ， H3 集取全部 124 帧与对应音频 ， 三模型种子与源片匹配 ， 无推理掩膜 ， 裁剪缩放与补帧如上 。 裁判温度为 0 ， 无效重提 ， 缺失输出计失败 ， 质量均值只计三模型均可打分链 ， PQ 排除故意静音 ， 变化量自第 1 轮起算而保持漂移自第 0 轮起算 ， 联合成功子集在 MTVEdit-Bench 仅 5 除以 12 与 3 除以 8 ， 只支持描述性比较 。 VAE 处 PSNR 为先算各片 PSNR 再片间平均 ， 转码处为先片间平均均方再转 PSNR ， 口径不同不可混比 。

公开状态上 ， 数据集 MTVEdit-Bench 与 MTVEdit-Bench-H3 在 Hugging Face 当前可用 ， 模型 MTVEdit-H3 与 H3-VAE-MT 当前可用 ， 项目页链接论文已给出但为第三方页 ， 原文未披露代码仓库与可直接运行系统 ， 权重下载与代码开源 、 系统可运行是三件不同的事 ， 不可混称 。 所给材料未见附录 ， 无演示试听可引导 ， 不做听感判断 。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：发布片为 1080p HEVC 视频 24 fps 与 32 kHz 立体声 AAC ， 打分窗取前 121 帧与 121 除以 24 s 音频或原生 124 帧与对应音频 ， 训练片为 124 帧 480p ， VAE 对照在 768p 下补帧到 124 帧 、 243 帧 、 362 帧 ， TQ 取 3 个 32 帧片段步长 2 按 7 × 7 网格取 32 × 32 块 ， VQR 取 10 帧存质量 95 JPEG ， PQ 转 16 kHz 单声道按 10 s 窗加权 ， 保持对照用 32 kHz 立体声 128 梅尔带 log-Mel L1 ， 转码用 H.264 与 CRF 23 或 18 ， 原文未披露码率 、 前瞻延迟与 RTF
- **训练与评测数据**：训练池含 1,071 条轨迹来自 736 个源片 ， 含生成片与实拍素材 ， 每条 3 个局部视觉编辑为前向或撤销加 2 个保持轮组成 5 轮展开 ， 片长 124 帧 480p ， 评测用 MTVEdit-Bench 的 350 条链共 2,375 轮与 MTVEdit-Bench-H3 的 200 条链共 1,425 条指令 ， 源分别为 Seedance 2.5 的 1080p 5 s 、 10 s 、 15 s 片与 MiniMax-H3 的 1344 × 768 5 s 片 ， 指令均为英语 ， 链长 5 或 10 ， 局部 、 全局与音频操作共 14 类
- **算力与训练耗时**：原文未披露 GPU 型号数量 、 训练步数与耗时 ， 亦未披露推理所用 GPU 与显存 ， 仅知学生自 H3–Pika 初始化并训练 LoRA ， 教师冻结 ， 价值评估模型另训 LoRA
- **核心超参数与配置**：学生为秩 32 LoRA ， 价值评估模型为秩 64 LoRA ， 教师冻结原 H3 主干 ， 推理用 6 步 Pika 重加噪采样器 ， 参考用 20 步欧拉 ， 裁判为 gemini-4-carbon 温度 0 无效重提 ， TQ 换算用 0.1107 与 0.07355 ， VQR 用 10 帧平均 ， PQ 用 1 到 10 分 ， 训练每展开均匀采样一个去噪步 ， 原文未披露优化器 、 学习率与批大小
- **推理速度与部署开销**：推理三模型种子与源片匹配 ， 共用原始视频与音频变分自编码器且无推理掩膜 ， 轮间直传隐变量 ， MTVEdit 与 H3–Pika 用 6 步采样 ， MiniMax-H3 用 20 步 ， 评测只取 20 条 5 s 局部链与 200 条 H3 链 ， 原文未披露 RTF 、 延迟 、 吞吐与显存开销
- **开源产物与协议状态**：数据集 MTVEdit-Bench 与 MTVEdit-Bench-H3 在 Hugging Face 当前可用 ， 模型 MTVEdit-H3 与 H3-VAE-MT 当前可用 ， 项目页链接论文已给出 ， 原文未披露代码仓库 ， 是否开源 、 权重是否可下载与系统是否可直接运行是三件不同的事 ， 所给材料未见可运行系统与演示
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.20174v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：350 条 5/10 轮共 2375 轮覆盖局部视觉 1151 轮、全局 765 轮与音频 459 轮，52 条链含 100 个参考轮次去重 90 张图，协议完整。

- 核心优势：10 轮固定保持对照终轮 Bench 上 -0.099 对 -0.508、0.578 对 1.558，伴随集 -0.128 对 -0.560、0.763 对 1.713 全程更接近起点。

- 核心优势：VAE 微调 10 轮 PSNR 提高 8.07 dB 与 6.35 dB，高精度 RGB 回读提高 10.08 dB 与 8.78 dB，固定内容三对照溯因扎实。

- 主要短板：伴随集 5 轮平均 79.1% 对 84.7%、10 轮平均 84.9% 对 86.6%、终轮 82.4% 对 88.2% 低于 H3-Pika，且 TQ/VQR/PQ 全为自动分无真人听测看测。

- 主要短板：主 Bench 模型对比仅 20 条链且 Bench10 轮组仅 8 条计划链，主编辑对比未报告不确定性，训练与主实验仅局部视觉加声轨保持。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
