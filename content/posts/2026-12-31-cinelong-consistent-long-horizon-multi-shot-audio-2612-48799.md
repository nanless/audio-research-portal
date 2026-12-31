---
title: "CineLong: Consistent Long-Horizon Multi-Shot Audio-Visual Generation"
date: 2026-12-31
draft: false
tags: [音视频生成, 检索增强, 基准测试, 数据集, 多模态学习]
categories: [论文速递]
description: "CINELONG 以长时与短时双记忆、目标驱动历史检索和音视频误差回放提升长时多镜头生成中的身份回忆与接缝连续，代价是每片段约 260 s 的生成时间、约 79 GiB 显存、外部多模态选择器依赖以及部分声音一致性和画质取舍。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.48799"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长时多镜头音视频生成中的远距回忆与边界连续"
paper_digest_original_title: "CineLong: Consistent Long-Horizon Multi-Shot Audio-Visual Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.48799v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.48799v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.48799v1.pdf"
paper_digest_version_manifest_sha256: "8712ab9ffa432171b4dc9c49e4d726fc23e7e24189e587596d3de64d7a41d306"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "检索增强"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "CINELONG 以长时与短时双记忆、目标驱动历史检索和音视频误差回放提升长时多镜头生成中的身份回忆与接缝连续，代价是每片段约 260 s 的生成时间、约 79 GiB 显存、外部多模态选择器依赖以及部分声音一致性和画质取舍。"
paper_digest_reader_sections: [{"heading":"长时多镜头音视频生成需要同时解决远距回忆和片段接缝延续","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双记忆、目标检索与误差回放组成完整条件链","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"全局到局部的标注把角色、场景和说话人绑定到同一叙事","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练注入自身误差，推理按片段自回归续写","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主对比显示回忆和接缝连续提升，画质与声音一致性仍有代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融把收益拆成片段选择、关键帧选择和双模态误差回放","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署成本、选择器依赖与复现条件限定适用范围","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong"],"name":"Minghong Cai"},{"affiliations":["The University of Hong Kong"],"name":"Zhenhao Yang"},{"affiliations":["The University of Hong Kong"],"name":"Kaixin Ding"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Xiao Fu"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Peiwen Sun"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Yilei Jiang"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Yuang Ai"},{"affiliations":["The University of Hong Kong"],"name":"Jiadi You"},{"affiliations":["The University of Hong Kong"],"name":"Xuyuan Xiong"},{"affiliations":["Peking University"],"name":"Kaiqi Liu"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Chuang Yu"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Xiangyu Yue"}]
paper_digest_abstract_sha256: "7ebe2268e4148c8387528efaff145c382061e9627586aee8cba66aafcf999a16"
paper_digest_sidecars: {"citation.bib":{"sha256":"0fd9defa5d0ec5b9e2938d168a75bf4b101444b0927e086813936efed0817162","url":"/audio-research-portal/client/papers/2026-12-31/2612-48799/citation.bib"},"citation.json":{"sha256":"59f217819995951f102b6b64991be76f21eeaa76f9d8db93f81ca2da51b56ce1","url":"/audio-research-portal/client/papers/2026-12-31/2612-48799/citation.json"},"citation.ris":{"sha256":"d02fea6512f1112d17c0d64a691fa0c489bd31594eab69078f1f9042d34c56ca","url":"/audio-research-portal/client/papers/2026-12-31/2612-48799/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cced343e5920abf2f5252db76d7e0714d76691541d7be38a631dbd5eff8a76c9","url":"/audio-research-portal/client/papers/2026-12-31/2612-48799/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "eaacdd9ed5d47af2715b9f1f14a1bbcd756144fb17d81b67b9287988ca5f3ce0"
paper_digest_api_reader_plan_sha256: "8e4618b0a048ff8260e4e7f6bdf38bdc7dea9fcfa8f899d1edcc49449a9eabb1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "55b6f186559ed5847d99629d2f2fecbc80b5f1477ba7828f355da2a4847984a2"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9f9dd41f32f2aee9ef84b25c72df8158649655f1d9693f07e3185bb9a1bf9721"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1987f4331fd729f8699ac1e6751b55ed4c3d4646e60ad613474134d1e4c96dc6"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "31e46d858cbb84dc1665c792a46d0adc1a1c526f9430a9921076f9a630919edc"
paper_digest_api_reader_resource_count: 6
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长时多镜头音视频生成中的远距回忆与边界连续

> 英文题目：*[CineLong: Consistent Long-Horizon Multi-Shot Audio-Visual Generation](https://arxiv.org/abs/2612.48799v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.6/10 | 技术严谨 7.5/10 | 实验充分 8.1/10 | 清晰度 7.1/10 | 影响力 7.5/10 | 开源 8.0/10 | 可复现 5.8/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Minghong Cai：The Chinese University of Hong Kong
- Zhenhao Yang：The University of Hong Kong
- Kaixin Ding：The University of Hong Kong
- Xiao Fu：The Chinese University of Hong Kong
- Peiwen Sun：The Chinese University of Hong Kong
- Yilei Jiang：The Chinese University of Hong Kong
- Yuang Ai：The Chinese University of Hong Kong
- Jiadi You：The University of Hong Kong
- Xuyuan Xiong：The University of Hong Kong
- Kaiqi Liu：Peking University
- Chuang Yu：The Chinese University of Hong Kong
- Xiangyu Yue：The Chinese University of Hong Kong

## 📌 核心摘要

**问题与瓶颈：** 任务是在给定脚本和已生成历史时继续生成多镜头音视频块，使离场后回归的人物、地点与声音保持身份，并让动作、对白和声场跨块续接。把不断增长的完整历史直接送入注意力会抬高计算成本，只保留最近窗口或固定记忆库又可能丢失远距离回归目标；整段一次性标注容易漏记跨块实体与讲者依赖，而推理时以模型自身不完美的输出作为历史，会让视觉和声学误差逐块累积。

**核心思路与方法架构：** 核心洞察是把长时一致性与接缝连续性解耦：不把完整历史直接回灌，而是按当前目标检索稀疏长时证据，再与最近块的密集尾部在带时间戳的联合序列中汇合。生成器以冻结的 MiniMax-H3 音视频模型为基座，仅更新少量低秩适配（LoRA）参数；历史块进入记忆时先为每个镜头保留多个候选视图并去除近重复与低质量帧，当前目标提示作为查询，由免训练的目标驱动记忆代理（GDMA）经多模态大模型（MLLM）评分历史块并选出每个镜头最相关的关键帧，在固定两块预算下连同整块音频与时间戳写入长时记忆（LTM）。与此同时，短时记忆（STM）保留上一块末尾的密集音视频尾部；LTM 的检索证据与 STM 尾部同当前目标共同构成条件序列，经时间戳感知旋转位置编码（TA-RoPE）保留记忆词元的原始时间戳，使基座区分紧邻过去与远距证据并生成下一多镜头音视频块。训练时随机抽取少量历史块作为 LTM 监督，并由音视频误差回收（AVER）按概率把模型自身产生的视觉和音频残差注入短时记忆及目标输入，使训练条件对齐推理时的不完美历史；LTM 负责恢复回归的人物与地点，STM 负责维持跨块声学接缝。

**关键实验与核心代价：** 在 CINELONG-BENCH 的完整 30 条脚本 × 10 块链、同一评测协议下，CineLong 的背景召回（BGR↑）为 4.07，高于 BGR 最强的仅视频基线 StoryMem 的 3.60，也高于共享基座 MiniMax-H3 的 2.35；角色召回（SBR↑）为 4.33，高于 MiniMax-H3 的 3.55；音频连续性（AC↑）为 0.486，高于 MiniMax-H3 的 0.328。同一基准上，CineLong 的音量跳变（LJ↓）7.55 dB 与静音间隙（SG↓）0.031 s 低于 MiniMax-H3 的 11.10 dB 与 0.074 s，但 Cut F1 为 0.893，低于 MiniMax-H3 的 0.915；语音一致性（VC↑）为 0.448，低于 JoyAI-Echo1.5 的 0.473。消融中，10 块历史下去掉 LTM 使 BGR/SBR 从完整模型的 4.07/4.33 降至 2.07/3.51；在相同数据、LoRA 配置和训练计划下，AVER 相对仅回收视频误差（VER）把脚本遵循自动评分（S-MLLM↑）从 3.763 提高到 3.948，但把 VC 从 0.467 降至 0.448。代价方面，每块生成时间 260 s、显存 79 GiB，高于 MiniMax-H3 的 194 s、74 GiB，这是运行开销而非质量指标。

**适用边界与深读导览：** 补充的 20–30 块链把时长延到 288–431 s，在同一协议下，CineLong 的 BGR/SBR 为 3.91/4.76，高于 MiniMax-H3 的 2.16/3.95，但最长链仍非小时级，且部分回归间隔超过最长训练视频。GDMA 依赖外部多模态大模型；在 7 分钟视频末端，限制最多 8 路并发时历史检索约 67 s，仍低于每块约 260 s 的生成时间；全部调用同时发出时至多 28 s。BGR 与 SBR 由 Gemini 3.1 Pro 按 1–5 分评分，S-MLLM 也属自动评判，不能当作主观 MOS；边界听测每项比较包含 160 个案例，报告成对偏好比例而非 MOS，可见材料已提供公开可访问的代码仓库与 CineLong 权重，但未给出数据集下载方式。深读时应核查外部选择器与自动评判的独立性、固定两块预算下召回与脚本遵循及音色指标的取舍，以及 AVER 在更长、多角色更密集场景中的稳健性。

## 🔗 开源与复现资源

- 第三方资源：<https://cinelong.github.io/project> → <https://cinelong.github.io/project/> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/onevfall/CineLong> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

- 模型相关资源：<https://huggingface.co/onevfall/CineLong> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 模型相关资源：<https://huggingface.co/MiniMaxAI/MiniMax-H3> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 模型相关资源：<https://huggingface.co/JusperLee/TIGER-DnR> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

- 模型相关资源：<https://huggingface.co/laion/clap-htsat-unfused> — 链接可访问（HTTP 200）；含权重文件（.bin），许可证：apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长时多镜头音视频生成需要同时解决远距回忆和片段接缝延续

长时多镜头叙事覆盖连续画面之外的多重关系：角色会离开多个镜头后再次出现，地点会重访，动作与对白也会跨镜头、跨片段延续。系统要同时守住两类关系：远距时脸、声音和场景要回到同一身份，近距时当前运动与话语要从上一刻接上。原文指出单次生成成本随视频时长快速上升，所以把叙事拆成多镜头片段，让当前片段只以已有历史为条件。

难点首先在数据。逐镜头标注局部准确，却容易把回归角色重新命名，并把跨界对白切碎；只给整片角色、场景清单或一次成文，又缺少对遗漏和矛盾的复核，也记不下跨片段依赖。长视频局部密集而全局纠缠，一个片段里有多个镜头、动作、台词和声音，角色还会在长缺席后返回。数据标注必须同时做到片段内可定位、全序列身份一致，并显式记录哪些内容跨了片段边界。

建模的核心问题是什么该进入条件。若把完整历史 \(\mathcal{H}_t\) 都送入注意力，代价随片段数二次增长；若只留最近窗口或固定容量关键帧库，则被目标点名、但离开已旧的角色和地点会被永久丢掉。原文用 \(Y_t=(V_t,A_t)\) 表示第 \(t\) 个对齐音视频片段，目标提示为 \(p_t\)，历史为 \(Y_0,\ldots,Y_{t-1}\)，并把条件概率近似成长时证据集与上一片段稠密尾部的联合条件。

另一难点是推理历史带有误差。后一片段以模型自己刚生成的音视频为条件，视觉与声学误差会沿链累积；训练若只看干净真值，模型就缺少从坏历史恢复的能力。已有误差回放主要针对视频，音频误差同样会破坏片段接缝。本文因此同时构建长时数据集、互补双记忆、推理时目标检索和训练时音视频误差回放，并在 30 个、每个 10 片段的脚本上检验。

### 双记忆、目标检索与误差回放组成完整条件链

相对最近的流式生成和固定记忆库路线，CINELONG 的实质增量是把历史分成互补两路。长时记忆 LTM 保存目标相关历史片段的每镜头关键帧、整段音频与时间戳，用来回忆人物、声音场景；短时记忆 STM 保存上一片段的稠密音视频尾部，用来续接运动与话语。推理时完整历史仍被保留，由目标驱动记忆智能体 GDMA 按当前提示检索；训练阶段改由随机采样历史片段，并用音视频误差回放 AVER 扰动短时记忆。

生成器基于 MiniMax-H3 的 33B 联合音视频扩散变换器，主干冻结，只在注意力与多层感知机投影加秩 128 的低秩适配 LoRA，共 0.6B 可训练参数。输出规格为 480×832、24 fps，片段内做 50 步去噪；训练片段平均 16.8 s、含 4.6 个镜头。音频采样率、编码码率、音频潜空间通道、文本编码细节和前瞻窗口中，原文能确认的范围以已披露内容为限，其余保持空缺。

#### 推理检索与训练回放如何汇合

原图把推理期检索与训练期误差回放并排放在生成器两侧，两者分属不同阶段。读图时应先看左侧 GDMA 如何从历史挑出片段、关键帧和对应音频，再看右侧误差缓冲如何把模型自己的残差送回短时记忆；两条路径最后由同一个音视频生成器汇合，生成结果再追加到推理历史。

![原论文 Figure 3：Overview of CINELONG. (a) The generator conditions on the target prompt, long-term memory (LTM) of…](/audio-research-portal/images/papers/2612.48799/figure-2-449bdbd457683077.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 3）

*论文图 2：目标驱动记忆智能体在推理期选择历史片段与关键帧，误差回放在训练期回灌音视频残差（原论文 Figure 3）。*

在推理侧，GDMA 作为固定模块读取已有音视频历史和目标提示，选出历史片段及每个镜头的代表帧，再取回整段音频填入 LTM。训练侧，AVER 从干净短时记忆出发，加上先前一步预测留下的音视频残差，再与随机抽样的 LTM 和含噪目标一起送入生成器。流匹配损失仍对干净目标计算，同时保存本轮误差供后续回放；两条支路由此共享同一生成器，并分别用于推理和训练。

#### 检索、拼接与时间位置的分工

需要区分检索与融合。GDMA 决定哪些历史片段和关键帧进入条件集，是生成器外部的按需筛选；真正的融合发生在生成器内部。LTM 和 STM 的潜变量词元保留自身身份，与含噪目标词元拼成一个序列，通过已有自注意力共同参与预测，省去独立的交叉注意力模块。STM 作为条件输入发挥作用，画面连续性由目标提示决定；目标提示要求切镜头时模型照常切。若历史片段总数少于预算，则保留全部可用片段；STM 单独附加，与 LTM 名额分开。

时间位置由时间戳感知旋转位置编码 TA-RoPE 指定：目标词元使用第 \(t\) 段时间戳，STM 词元使用紧邻其前的时间段，LTM 词元保留所选历史片段自己的时间戳。这样同一序列里，STM 在位置上表示紧接着继续，LTM 表示远处证据。若上一片段也入选 LTM，其音频会拆成一个 LTM 前缀和一个 STM 后缀，使每个音频词元只出现一次，并让受 AVER 扰动的 STM 后缀保有其独立位置。训练时最多 4 个、推理时最多 2 个历史片段属于实验实现；记忆形式本身允许其他预算。

### 全局到局部的标注把角色、场景和说话人绑定到同一叙事

数据来自 Condensed Movies、Short-Films 20K、OpenHumanVid 及 YouTube 等公开视频。初步过滤保留可完整解码、时长与空间分辨率符合范围、带可用音轨的片段，排除严重黑边、持续字幕叠字、片头片尾、黑场或近静态以及明显画面和声音损坏。随后用 RAFT 光流排除近静态候选，用视觉美学和 Audiobox-Aesthetics 音频美学阈值筛选，并用观看整段带声视频的音画模型给 1–5 分同步评分，只保留不低于 2 者。最后得到 708,794 个视频，单个时长 17–148 s，平均约 102 s，合计约 20,000 小时。

每个源视频先用 TransNetV2 检测镜头边界，再沿时间轴随机切成连续、不重叠且覆盖全片的片段。片段可以含多个镜头，边界也可落在连续镜头、动作或对白中；片段范围 8.0–25.0 s，平均 16.8 s、含 4.6 个镜头。标注记录每段和哪些镜头相交及镜头在片段内的时间范围，也记录本段是以硬切开始还是承接上一片段末镜头，使生成单位边界与叙事切点保持区分。按均值粗算 \(708{,}794\times102/3{,}600\approx20{,}083\) 小时，与原文约 20,000 小时同量级。

#### 五阶段标注与说话人归属

前四阶段由 Qwen3.6-27B 与程序化身份编号完成。第一步在整段视频上按约 1 fps 稀疏抽帧，一次登记人物、关键物体和场景及外观属性；编号由程序分配。第二步逐片段对照全局注册表，生成只含实际出现实体、当前状态、活跃场景与可见关系的在场表。第三步按镜头写受注册表约束的描述，统一用同一身份标签指代，并写入 TransNetV2 切点；每片段描述限 450 词。第四步回看整条序列，合并重复身份、纠正错标和场景矛盾，并区分有证据的换装等状态变化与描述漂移。

第五阶段处理说话人。WhisperX 先通过语音活动检测和强制对齐，转写并给出带时间戳的句子；Qwen3-Omni-30B-A3B 描述每位说话人的音色，以及片段的环境声、音效和音乐。随后另做一次跨模态绑定，把每句话分配给注册角色；超出注册角色匹配范围的台词标为“未知”。一句话若被镜头或片段边界截断，就在边界处拆开，前段加省略号，后段标注续接，使文本只保留一份。由此标注明确谁在何时说了哪一句，并与贯穿全片的同一人物身份相连。

#### 审核与评测基准

审核随机抽 100 个视频，每个 6–10 个片段，由 3 名人工标注者只看视频给出实体和说话人真值。单次整段填写时，实体精确率、实体召回率、身份一致准确率和说话人绑定依次为 75.2%、78.9%、64.7%、62.6%；加入全局注册与片段局部在场后为 92.5%、93.2%、81.7%、78.2%；再加入跨片段修订后为 95.1%、95.3%、92.1%、91.4%。

四列分母不同：实体精确率是已提及实体中真正出现者所占比例，实体召回率是真值实体被提及者所占比例，身份准确率是所有真值实体出现中带有自身一致编号的比例，说话人绑定是得到正确注册角色的台词比例。跨片段修订主要提升身份准确率和说话人绑定，实体注册范围仍以第一步为准；另抽 20 个视频由 2 名标注者复核自动匹配，95% 的匹配正确。

CINELONG-BENCH 含 30 个电影化脚本，每个连续生成 10 个片段，即 300 个片段、每链约 144 s，脚本包含场景转换、角色回归以及跨界对白和环境声。所有基准源序列在训练数据构建前剔除。片段平均时长和镜头数仅描述局部标注单元；完整源视频的时长和镜头统计另当别论，300 个基准片段仅属于评测集合，与训练视频数分列。

### 训练注入自身误差，推理按片段自回归续写

#### 近 1 秒短时记忆的张量流

固定短时记忆提供了接近 1 s 的已披露张量；原始音频波形到潜变量的全维度则超出原文披露范围。输出 480×832、24 fps 时，视觉变分自编码器给出 24 通道、空间 \(30\times52\) 的潜表示；主干的时间网格把视频 STM 限为 \(5k+2\) 个潜帧，对应 \(17k+5\) 个像素帧。固定 \(k=1\) 时得到 7 个视频潜帧和 22 个像素帧，\(22/24\approx0.92\) s，并有 37 个对齐音频潜帧。

这 7 个视频潜帧经 \(1\times2\times2\) 分块后，每个词元含 \(24\times2\times2=96\) 个通道，词元数为 \(7\times(480/32)\times(832/32)=7\times15\times26=2{,}730\)。音频编码器输出 37 个与视频对齐的音频潜词元，其通道数 \(d_a\)、输入采样率、码率、音频码本和编码细节均属原文空缺。推理时 GDMA 用最多 2 个历史片段时，原表报告 LTM 约含 2,531 个图像词元和 1,137 个音频词元；加上目标含噪词元及提示后，生成器输入约 48,000–50,000 个词元。

因此近 1 秒 STM 在条件序列中表现为 2,730 个 96 维视觉词元和 37 个维度属原文空缺的音频词元。LTM 的每镜头关键帧与整段音频另成一组，随镜头数量变化；两部分各自保留原始时间位置，与含噪目标词元一起经过自注意力，以完整序列参与计算。提示文本编码方式、目标片段完整帧数和音频潜词元总数属于原文空缺；总输入词元数也只能作为总量参照。

#### 含噪预测、误差回放与冻结边界

训练时，目标片段有干净真值潜表示，生成器在提示、随机抽取的 LTM 和 STM 条件下做流匹配回归；训练 LTM 从历史中均匀抽取最多 4 个不重复片段。AVER 把模型一步预测所隐含的干净潜变量与真值之差，经噪声系数缩放并停止梯度，存为残差 \(e^q\)；无需额外前向，缓冲按模态、潜形状和噪声等级分桶，每桶保留最近一个，加回时不重新缩放。

受扰动 STM 写成 \(\tilde{x}^{q}_{STM}=x^{q}_{STM}+b^q e^q\)，其中 \(q\) 取视频或音频，\(b^q\) 以概率 \(p^q=0.9\) 为 1。训练有 20% 的步保持干净，其余步均匀抽取残差加回 STM；同一噪声等级的残差也加到目标片段输入，但回归目标保持干净。因此模型学习在受污染历史上恢复干净目标，误差只作为输入扰动。

冻结边界清楚：MiniMax-H3 的 33B 主干不更新，只在注意力和多层感知机投影上训练秩 128 的 LoRA，共 0.6B 参数。优化器为 AdamW，学习率 0.00001，使用 32 块 GPU；批大小、GPU 型号、总训练步数和总耗时归入原文空缺。各消融变体共用同一数据、LoRA 配置和训练日程；只开视频残差称为仅视频误差回放 VER，视频音频全关称为无回放。

#### 反向采样、按需检索与部署代价

推理方向与训练相反：从噪声潜变量开始，在目标提示、GDMA 选中的最多 2 个历史片段和上一片段 STM 条件下做 50 步反向去噪，得到一个片段后立即追加到历史，再生成下一片段。第 0 片段以空记忆起步，只有另给初始参考时才附带参考。跨片段按时间自回归续写；原文对片段内逐帧流式、前瞻窗口、RTF（实时因子）与 TTFA（首次音频到达时间）的说明保持空缺。

GDMA 为固定规则模块，可直接执行。片段进入历史后，先在其每个镜头内把 24 fps 结果每 2 帧取一帧，得到 12 fps 候选；仅当某帧与最近保留帧的 CLIP-L 嵌入余弦距离超过阈值 τ 时保留该帧，阈值从 0.10 起，超过镜头预算时每次增加 0.05，直至 0.60。随后用 HPSv3 保留距该镜头最高分 1.5 以内的候选并保护最高分帧；分块级裁剪只从有多个代表的镜头删低分项。配置预算为 \(\min(12,\,S_j+\lfloor T_j/4\rfloor)\)，其中 \(S_j\) 为该段镜头数，\(T_j\) 为以秒计的时长。

选择器同时接收目标提示和各镜头候选，依据角色外观与可见性、场景布局与视角、目标相关物体，给出片段有用性标记、[0, 1] 内相关性分数及每镜头选帧。片段按相关性排序，填入 \(\min(K,t)\) 个 LTM 名额，并取回相应整段音频与时间戳；选中的片段编号和帧选择先校验再编码。报告结果全部使用 Gemini 3.1 Pro，原文也说可换本地 Qwen3.6-27B；选择器温度归入原文空缺。调用失败重试两次后若返回结果仍有缺失或缺少必需帧分配，系统直接停止生成，使故障显式暴露。

检索耗时主要来自外部模型调用次数：给每个过去片段评分就发一次独立调用，平均 18 s，统计覆盖 9,235 次调用；提示从第 1 片段约 8,000 词元增至第 29 片段约 22,000，单次调用平均耗时保持在 18 s 左右，与历史长度的关系有限。第 29 片段要发 29 次调用，全部并发约 27 s，限制最多 8 路并发约 67 s，而生成该片段本身约 258 s。全并发时任何已测历史长度的检索时间不超过约 28 s。

整链生成采用固定条件预算：CINELONG 每片段输入约 48,000–50,000 个词元，生成约 260 s、占约 79 GiB；固定记忆但无外部检索的策略为 258 s、79 GiB，未加记忆的 MiniMax-H3 为 194 s、74 GiB。10、20、30 片段总时分别约 44 分钟、1.61 小时、2.65 小时；原表固定记忆策略对应总时约 39 分钟、1.38 小时、2.07 小时，30 片段时 CINELONG 约 2.65 小时较其 2.07 小时多约 28%。保留供检索的提示、候选帧和音频潜变量在 30 片段时约 12.1 MiB，生成视频约 326 MiB。

### 主对比显示回忆和接缝连续提升，画质与声音一致性仍有代价

#### 评测协议与统计口径

评测覆盖 30 个脚本×10 片段，共 300 个片段；比较 2 个仅视频基线和 5 个联合音视频基线。所有方法接收同一脚本，并经确定性转换适配各自提示粒度；评审模型、提示和阈值一致。输出规格各有差异：CINELONG 为 480×832、24 fps、50 步，共享主干的 MiniMax-H3 评测为 768×1344、24 fps、49 步，LTX2.3 与 LTX2.5 为 1024×1536、24 fps、30 步，JoyAI-Echo1.5 为 736×1280、25 fps、8 步，仅视频和逐镜头模型多为 480×832、16 fps。因此画质分数对应各自原生规格与计算成本；仅视频方法在音频列留空，逐镜头方法由调度器放置切点，切点 F1 在这些行留空。

一致性指标中，背景召回 BGR 与主体召回 SBR 是 Gemini 3.1 Pro 在温度 0 下给的 1–5 分，检查地点或角色在缺席后的回归，属于模型评审分。输入静音并缩到短边 480 像素，提示不含方法名。声音一致性 VC 先用 TIGER-DnR 分离对白、Whisper-large-v3 转写；与脚本台词的字符级相似度至少 0.3 才继承说话人，片段至少 0.6 s 才用 CAM++ 嵌入。嵌入按说话人和镜头求均值，VC 是同一说话人所有镜头对余弦相似度的均值；对齐语音缺失的案例从该项统计中剔除。音频连续性 AC 在每片段接缝两侧各取 2 s，用 LAION-CLAP 嵌入余弦相似度并在接缝上平均。

接缝电平指标中，响度跳变 LJ 是缝前 0.5 s 与缝后 0.5 s 的电平差绝对值；静默间隔 SG 是紧邻接缝、连续 20 ms 帧的电平比周围 4 s 中位电平低至少 20 dB 的持续时间，均匀安静的场景与缺口区分开。附录还报告谱跳变与截断词比例：前者是接缝前后各 0.5 s 对数梅尔谱的平均绝对差；后者统计词尾落在缝前 0.5 s、词头落在缝后 0.5 s 或跨缝的语音相邻边界，边界词成碎片或置信度低于语音内部随机位置第 5 百分位的比例。四项均越低越好。

脚本遵循方面，脚本语义 S-MLLM 也由 Gemini 3.1 Pro 在温度 0 下评 1–5 分，只评每条链除第 1 片段外的片段；评分范围限于高层语义，身份、音色、精确切点、逐字对白和音画同步由其他指标覆盖。切点 F1 在 0.5 s 容差内一对一匹配脚本切点，案例内先汇总真阳性、假阳性和假阴性再计算。台词召回 SPR 用 Whisper-large-v3 转写并与该片段全部脚本台词比较；对齐后与脚本一致且保持原样的参考词元计为命中，命中数除以参考词元总数。CLIP 在每个脚本镜头时段均匀抽 8 帧，以 CLIP ViT-L/14 编码帧并与截到 77 词元的镜头描述余弦比较；描述仅保留画面部分，对白和声音从文本中移除，身份标签换成名词。

统计时多数指标先在每个脚本内求均值，再对指标有定义的脚本取平均，属于案例级宏平均；切点 F1 和 SPR 则先在案例内合并计数或命中与参考数再求比率，与逐片段宏平均区分开。影像质量 IQ、主体一致性 SBC、背景一致性 BGC 由 VBench 在镜头单元上计算：IQ 用 MUSIQ 并把长边缩到 512 像素，部分缓解分辨率差；SBC、BGC 分别比较相邻帧与首帧的 DINO、CLIP 特征。唇同步 LSE-C 用 SyncNet，因镜头多短于 4 s，采用较宽门槛：至少 25 帧轨迹和至少 64 像素人脸，官方常用门槛为 100 帧和 100 像素；因此绝对值低于既有文献。

#### 主对比、人工偏好与接缝听测

原文完整主对比还含仅视频的 ShotStream、StoryMem，以及 JavisDiT++、LTX2.3、LTX2.5、JoyAI-Echo1.5 等联合音视频基线。下表只摘出与 CINELONG 共享 MiniMax-H3 主干的直接对照，保留背景召回、音频连续性、响度跳变和静默间隔四项；其余方法与画质列紧跟正文说明，本子集对应共享主干的直接对照。

| 方法 | 背景召回 BGR↑ | 音频连续性 AC↑ | 响度跳变 LJ↓ | 静默间隔 SG↓ |
| --- | --- | --- | --- | --- |
| MiniMax-H3 | 2.35 | 0.328 | 11.10 dB | 0.074 s |
| CINELONG | 4.07 | 0.486 | 7.55 dB | 0.031 s |

在共享主干对照里，MiniMax-H3 只把上一片段最后一帧作为下一片段首帧，没有跨片段音频或其他上下文。CINELONG 把背景召回从 2.35 提到 4.07、音频连续性从 0.328 提到 0.486，并把接缝响度跳变从 11.10 dB 降到 7.55 dB、静默间隔从 0.074 s 缩到 0.031 s。这个对照同时改变输出分辨率和微调方法，属于综合对照；后面的消融分别隔离记忆与误差回放。

在完整主对比同组同方向的所有可比行中，CINELONG 的 BGR 4.07、SBR 4.33、AC 0.486、LJ 7.55 dB、SG 0.031 s 为最佳；SBR 最强基线为 MiniMax-H3 的 3.55，BGR 最强基线为 StoryMem 的 3.60，AC 由 LTX2.3 与 LTX2.5 并列 0.393。声音一致性 0.448 低于 JoyAI-Echo1.5 的 0.473，居第二。脚本语义 3.948、台词召回 0.993、CLIP 0.277、唇同步 LSE-C 2.66 为最高；切点 F1 0.893 低于 MiniMax-H3 的 0.915，居第二。

成像质量 IQ 0.702 低于 ShotStream 的 0.711 与 MiniMax-H3 的 0.710；主体一致性 0.940、背景一致性 0.949 在联合音视频方法中最高，但仅视频 ShotStream 的 0.975 与 0.968 更高，而 ShotStream 的脚本语义 1.737 又是有定义方法中最低。自动指标与整段观感之间另有距离，原文补充整体人工成对观看。20 名参与者合计判断约 1,200 对视频，每条结果以 CINELONG 的胜、平、负比例呈现；参与者比较 LTX2.5、JoyAI-Echo1.5、MiniMax-H3 与 StoryMem，胜和负均相对 CINELONG。

![原论文 Figure 4：Pairwise human preference.](/audio-research-portal/images/papers/2612.48799/figure-3-787b9d86726e4d9b.png)

*论文图 3：20 人成对观看中 CINELONG 相对四个基线的胜、平、负比例（原论文 Figure 4）。*

按原图从上到下 4 条比较，CINELONG 对 LTX2.5 的胜、平、负为 58.7%、17.7%、23.7%，对 JoyAI-Echo1.5 为 65.0%、18.7%、16.3%，对 MiniMax-H3 为 68.0%、22.0%、10.0%，对 StoryMem 为 73.7%、12.7%、13.7%。胜率最高是对 StoryMem 的 73.7%，最低是对 LTX2.5 的 58.7%。这是整体成对偏好，与 MOS（平均意见分）、CMOS（成对比较平均意见分）或 ABX（听辨测试）等带置信区间评分分属不同类型；LTX2.5 与 StoryMem 两行逐项之和均为 100.1%，保留各栏显示的一位小数舍入尾差。

为单独考察片段接缝，原文还让受试者只比较以同一接缝为中心的 6 s 音频并隐藏视频画面；每次方法比较收到 160 次判断，共 20 名参与者。子图 (a) 比较 CINELONG 对 MiniMax-H3 与 LTX2.5 的音频连续性，子图 (b) 比较 CINELONG 相对仅视频误差回放的音频连续性和声音一致性；胜、负仍以 CINELONG 为参照。

![原论文 Figure 6：Boundary-focused listening preferences.](/audio-research-portal/images/papers/2612.48799/figure-4-076addc1bba57db9.png)

*论文图 4：片段接缝处 6 秒音频的听测偏好，含相对仅视频回放的连续性与声音一致性比较（原论文 Figure 6）。*

在子图 (a) 的音频连续性中，CINELONG 对 MiniMax-H3 的胜、平、负为 56.3%、36.3%、7.5%，对 LTX2.5 为 38.1%、46.9%、15.0%。子图 (b) 相对仅视频回放时，音频连续性为 37.5%、43.1%、19.4%，声音一致性为 23.1%、56.9%、20.0%。4 条里胜率最高的是子图 (a) 对 MiniMax-H3 的 56.3%，最低的是子图 (b) 声音一致性的 23.1%；前者三档合计 100.1%，仍按显示精度看待。这个实验支持接缝听感的相对偏好；前面的整体偏好为胜、平、负成对比较，不能当作整段 MOS，整段 MOS 的效应量与置信区间在本听测中未给出。

#### 更长链上的复验

补充基准把链长增到 20 和 30 片段，即 288–431 s，共 15 个脚本、350 个片段，含 80 次角色回归和 35 次地点回归，缺席 72–359 s，其中 75 次超过最长训练视频 148 s。单种子结果显示，CINELONG 的 BGR 3.91、SBR 4.76，高于共享主干 MiniMax-H3 的 2.16、3.95；AC 0.394 仅次于 LTX2.3 的 0.449，LJ 8.99 dB 次于 JoyAI-Echo1.5 的 8.02 dB，SG 0.039 s 次于 JavisDiT++ 的 0.034 s。

对 MiniMax-H3 的配对自助法 95% 置信区间为 SBR [0.55, 1.07]、BGR [1.34, 2.16]，原文说增益在 5 个领域都保持。另用 3 个种子得到主体召回/背景召回均值±标准差，CINELONG 为 4.64 ± 0.13/3.87 ± 0.13，MiniMax-H3 为 3.75 ± 0.24/2.16 ± 0.02，逐种子增益的 95% 区间下限高于零。按缺席长度，CINELONG 主体召回在 72–129 s、158–244 s、288–359 s 分别为 4.90、4.77、4.67；主榜本身仍是单种子，方差结论依赖这次 3 种子复验。

### 消融把收益拆成片段选择、关键帧选择和双模态误差回放

#### 长时与短时记忆各管什么

消融分别考察推理时移除记忆与全程停用记忆重训两种情况，以区分训练与推理分布差异和模块贡献。仅用同一数据微调主干、全程停用记忆时，BGR/SBR 为 2.14/3.68，AC 0.332，LJ 10.92 dB，说明单纯更换训练数据的效果有限，记忆机制仍带来主要增益。若在训练后推理时去掉 LTM，BGR/SBR 降到 2.07/3.51，VC 降到 0.393，接近无记忆 MiniMax-H3 的 2.35/3.55；即使训练时也停用 LTM，重训后仍只有 2.49/3.51。该变体接缝反而最平，LJ 7.05 dB、SG 0.017 s，因为它只需延续上一片段。

去掉 STM 时，LTM 仍把 BGR/SBR 维持在 3.85/4.09，但 AC 从完整模型的 0.486 降到 0.427，切点 F1 从 0.893 降到 0.792，LJ/SG 从 7.55 dB/0.031 s 恶化到 9.68 dB/0.059 s。若训练时也停用 STM，重训后切点 F1 回到 0.893，说明只做推理移除时的该项下降来自训练与推理不一致；AC 仍只有 0.432。由此可看出 LTM 回答该重现谁与何地，STM 回答如何从当前运动与话语续上，两者职责互补。

#### 目标选择与预算相同性

在同样最多 2 个片段预算下逐项换选择策略：近期片段加每镜头中点帧的 BGR/SBR 只有 2.54/3.70；随机片段加中点帧升到 3.25/4.07；随机片段加最高 HPSv3 帧为 3.19/4.21；只让 GDMA 选片段、帧仍取中点是 3.77/4.16；完整 GDMA 为 4.07/4.33。背景召回的主要增量来自按目标选片段，再从每镜头候选按目标选帧主要补主体召回；最高画质与提示所需的脸、道具或视角之间仍有差别。

这些策略填入的都是 2 个片段、每镜头 1 帧和整段音频，原文报告的图像词元约 2,531–2,554、音频词元约 1,113–1,140，最大差距约 2%，所以召回差异主要来自选择内容，词元数量因素较小。10 片段链上，JoyAI-Echo1.5 的官方导演模块 BGR 3.79 低于 GDMA 的 4.07，而 SBR 4.43 高于 GDMA 的 4.33，呈现两项指标的取舍。

把链拉长到 20–30 片段，回归事件更难被固定预算命中：随机策略只检索到 17% 的地点回归和 20% 的角色回归，BGR/SBR 为 2.60/4.44；官方导演模块检索 26% 地点和 91% 角色，BGR/SBR 为 2.88/4.68；GDMA 检索 97% 地点和 90% 角色，BGR/SBR 为 3.91/4.76；不用 LTM 是 2.39/3.88。这里百分比的分母是发生回归的角色或地点事件，表示是否在 2 片段预算内被保留进 LTM；召回评分由同名指标单独给出，保留证据的实际利用情况另需考察。

#### 双模态误差回放与指标取舍

误差回放方面，无回放时 BGR/SBR 为 3.87/4.09，VC 0.455，AC 0.470，LJ 8.92 dB，SG 0.039 s，脚本语义 3.693；只回放视频残差把 SBR 提到 4.27、AC 0.480、脚本语义 3.763，但 BGR 维持在 3.84，与无回放接近。再加入音频残差后，BGR 4.07、SBR 4.33、AC 0.486、LJ 7.55 dB、SG 0.031 s、脚本语义 3.948，说明声学侧扰动也帮助模型适应跨片段状态。

代价同时存在：相对仅视频回放，完整音视频回放使 VC 从 0.467 降到 0.448、切点 F1 从 0.920 降到 0.893、LSE-C 从 2.72 降到 2.66，呈现指标间的取舍。为区分音频回放和一般扰动，原文训练强度匹配的高斯音频噪声对照：其 BGR/SBR 3.99/4.28、VC 0.452、AC 0.468、脚本语义 3.843、切点 F1 0.899。完整 AVER 在这几项召回、AC 和脚本语义上仍更高，切点 F1 与 LSE-C 则略低；VC 的小幅下降在两类音频扰动中都出现，原文将其归因于扰动音频记忆这一共同因素，与具体回放机制关系较小。

时间位置也做了鲁棒性检查。训练时 LTM 关键帧到目标首帧的偏移中位 24.0 s、最大 129.6 s，超过 140 s 的比例为 0%；20 片段推理时中位 65.7 s、最大 273.1 s、24.3% 超过 140 s，30 片段为 82.0 s、416.9 s、31.6%。对 40 个间隔 158–359 s 的回归只改记忆词元的时间索引，比较保留原时间戳、把超过 130 s 者钳到 130 s、按比例压进 130 s 3 种方案；原文报告主体与背景召回均无显著差异，检验为按脚本的配对符号翻转，并作 Holm 校正。

具体地，主体召回的 158–244 s 与 288–359 s 两组在原始、钳制、压缩索引下依次为 4.95 与 5.00、4.91 与 5.00、4.95 与 4.70；背景召回的 158–201 s 与 288–302 s 两组依次为 4.30 与 3.67、4.00 与 3.00、4.50 与 4.00。统计上显著差异缺失对应本检验结果；样本量为 40 个再生成目标片段。此处证据范围限于原文所述已测长间隔，小时级表现另当别论。

### 部署成本、选择器依赖与复现条件限定适用范围

#### 方法适用边界与证据限制

原文明确把 GDMA 依赖外部多模态模型列为限制：选择质量与调用成本随底层模型能力而变，更轻或与生成器联合训练的筛选器尚待研究；记忆目前按片段和镜头组织，密集多角色场景若要细化到单个说话人或物体还需更细粒度记忆。小时级叙事和交互生成也是后续方向；现有最长实测链是 30 片段、约 431 s，并非小时级。

评测证据也有边界。主对比表只给单值，主基准的种子方差与置信区间未报告；不同基线沿用各自原生分辨率、帧率和采样步数，IQ 缩小到长边 512 像素只能部分缓解分辨率差异，LSE-C 又放宽到至少 25 帧轨迹和至少 64 像素人脸，使绝对分数低于既有文献。补充基准主榜仍是单种子，3 种子复验只覆盖主体和背景召回；因此“最佳” 只在所列同组、同方向、已测条件下成立。

人工证据包括整段成对观看和接缝 6 s 听测，但没有整段 MOS、CMOS、ABX 的效应量或置信区间；SBR、BGR、脚本语义仍是模型评审，VC、AC、LSE-C、IQ 等是说话人、音频或视觉神经代理指标。原文验证了 LJ、SG、截断词等接缝量对故意增益、静默或截断缺陷的响应，但这不等于覆盖了不同噪声、压缩、声场和扬声器条件下的主观质量。

#### 复现资源与运行条件

部署上还需计入时延、并发和失败处理。每个历史片段发一次外部选择调用，长链要么增加并发，要么接受更长检索等待；前文成本显示单卡级显存与每片段分钟级生成，原文没有 RTF、TTFA、长期在线会话或严格实时测试。调用重试两次仍失败或缺少必需帧时会停止生成，而不是降级处理；这便于暴露问题，却要求选择服务稳定。选择器温度、GPU 型号、总训练步数和真实音频采样率未披露，不能补默认值。

公开资源方面，本次可访问论文列出的代码仓库、CINELONG 权重、基座 MiniMax-H3 权重，以及 TIGER-DnR 与 LAION CLAP 链接；代码说明文档只部分覆盖安装和推理。代码仓库可访问、模型权重可下载、系统可按说明直接运行是三件事：公开材料没有说明 CINELONG-709K 数据集是否可下载，也未证明无需外部 Gemini 3.1 Pro、约 79 GiB 级显存及全部评测依赖即可端到端复现。

若目标是离线长叙事中保持跨缺席的人物、地点和音频状态，CINELONG 的相对收益有主对比、消融、补充长链和人工偏好共同支持；若要求低显存、严格实时、不依赖外部多模态选择服务，或需要单个说话人与物体级记忆、小时级连续生成，现有证据不足。复现时应先固定分辨率、评测阈值和选择器版本，再复验种子方差与听测置信区间；不同原生规格的分数不能当作等成本的最优性证明。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露输入音频采样率、编码码率、音频潜空间通道和前瞻窗口。输出为 480×832、24 fps，CINELONG 以 50 步去噪生成；固定短时记忆包含 7 个视频潜帧、对应 22 个像素帧（22/24≈0.92 s），以及 37 个对齐音频潜帧。原文未给 RTF（实时因子）、TTFA（首次音频到达时间）或首个音频包延迟。
- **训练与评测数据**：CINELONG-709K 收录 708,794 个视频，时长 17–148 s，平均约 102 s，合计约 20,000 小时；片段范围 8.0–25.0 s，平均 16.8 s、含 4.6 个镜头。来源含 Condensed Movies、Short-Films 20K、OpenHumanVid 与 YouTube 公开视频，基准来源在构建前排除。主基准为 30 个脚本×10 片段，每链约 144 s；补充基准为 15 个脚本的 20–30 片段链。
- **算力与训练耗时**：训练使用 32 块 GPU，型号、总训练步数与总耗时不披露；推理成本在单块 GPU 上计时，型号不披露，CINELONG 单片段约需 79 GiB 显存。原文未披露 RTF、TTFA 或首个音频包延迟。
- **核心超参数与配置**：主干 MiniMax-H3（33B）冻结，对注意力与多层感知机投影加秩 128 的 LoRA，可训练参数 0.6B；优化器 AdamW、学习率 0.00001，批大小与训练步数不披露。训练时最多随机取 4 个不重复历史片段作长时记忆，推理由 GDMA 最多取 2 个；短时记忆固定为 7 个视频潜帧和 37 个音频潜帧。AVER 在 20% 训练步保持干净，其余步各模态以概率 0.9 回放误差，同噪声等级残差也加到目标输入而回归目标保持干净。评审模型温度为 0，选择器温度未披露。
- **推理速度与部署开销**：CINELONG 每片段输入约 48,000–50,000 个词元，生成约 260 s、占约 79 GiB 显存；固定记忆策略为 258 s、79 GiB，MiniMax-H3 为 194 s、74 GiB。10、20、30 片段总时分别约 44 分钟、1.61 小时、2.65 小时。选择器为每个过去片段发 1 次调用，平均 18 s；29 片段时全部并发约 27 s、限制 8 并发约 67 s，而生成该片段本身约 258 s。30 片段历史检索材料约 12.1 MiB，生成视频约 326 MiB。原文未报告 RTF 或 TTFA。
- **开源产物与协议状态**：论文列出的代码仓库当前可访问，其说明文档只部分覆盖安装与推理；Hugging Face 上的 CINELONG 与基座 MiniMax-H3 权重链接，以及 TIGER-DnR、LAION CLAP 模型链接均可访问。公开材料未说明 CINELONG-709K 数据集是否可下载，也不保证按说明即可直接完整运行。
- **附录与补充材料要点**：所给材料包含附录 A–D：五阶段标注与 100 个视频审核；记忆预算、LoRA 与 7 潜帧短时记忆对齐；GDMA 调用延迟、并发生成成本与 12.1 MiB 历史存储；TA-RoPE 超出训练时长的 40 次再生成比较；完整消融、评审实现、270 个片段接缝音频测量及 15 脚本长链补充基准。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.48799v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一 MiniMax-H3 基座上 BGR 由 2.35 升至 4.07、SBR 由 3.55 升至 4.33、AC 由 0.328 升至 0.486，且 20–30 块补充链仍保持对 MiniMax-H3 的召回增益。

- 核心优势：对 LTM、STM、GDMA 选块与选帧、视频/音视频误差回收给出直接消融，并配有强度匹配高斯音频噪声对照、配对置信区间和三生成种子核查。

- 核心优势：构建约 708,794 段、总时长约 20k 小时的视频数据及全局到局部跨块标注流程，并以 100 段审核和 20 段双人复核报告自动匹配正确率 95%。

- 主要短板：完整模型并非全指标最佳：VC 0.448 低于 JoyAI-Echo1.5 的 0.473，Cut F1 0.893 低于 MiniMax-H3 的 0.915，IQ 0.702 亦低于 MiniMax-H3 和 ShotStream；AVER 相对 VER 还降低 VC、LSE-C 和 Cut F1。

- 主要短板：SBR、BGR 和 S-MLLM 均由 Gemini 3.1 Pro 自动评判，未检跨评判模型稳健性；主表多数其余指标只有单一种子，人工偏好百分比未给置信区间且盲法、参与者重叠未交代。

- 主要短板：主系统比较允许不同原生分辨率、帧率、采样步数和提示粒度，不是单因素控制；超训练时域 TA-RoPE 检查仅含 40 个重访且未显示一致显著优势。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
