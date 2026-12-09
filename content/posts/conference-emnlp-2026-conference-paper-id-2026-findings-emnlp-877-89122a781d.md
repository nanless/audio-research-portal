---
title: "VIBE: Video Instruction-aligned Background music gEneration"
date: 2026-12-03
draft: false
description: "VIBE 针对视频配乐中文字指令易被忽略与跨模态条件僵化问题，提出跨层条件连接与硬软分级奖励加五阶段训练，在 ReelBench 上以指令遵循提升为主、保真基本持平为代价，并经 18 人主观对比验证偏好。"
tags: ["扩散模型", "偏好优化", "音乐生成", "视频到声音生成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "VIBE 用跨层连接与分级奖励实现可控视频配乐"
paper_digest_original_title: "VIBE: Video Instruction-aligned Background music gEneration"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.877"
paper_digest_workbench_source_sha256: "ad7e63e4d484a93596375d883feeb2199ba10581682d780a3f4da7be8b07ad63"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.877/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.877.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "VIBE 针对视频配乐中文字指令易被忽略与跨模态条件僵化问题，提出跨层条件连接与硬软分级奖励加五阶段训练，在 ReelBench 上以指令遵循提升为主、保真基本持平为代价，并经 18 人主观对比验证偏好。"
paper_digest_reader_sections: [{"heading":"短视频配乐为何需要文字与画面共同约束","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双头规划精修与跨层连接的全景流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可验证硬奖励与主观软奖励的分工协作","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"五阶段课程与冻结边界的训练组织","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多维评测下可控性提升与保真代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界与落地选型的综合判断","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Maryland, College Park, USA"],"name":"Aryan Vijay Bhosale"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Vaibhavi Lokegaonkar"},{"affiliations":["Dolby Laboratories, USA"],"name":"Vishnu Raj"},{"affiliations":["Dolby Laboratories, USA"],"name":"Gouthaman KV"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Sreyan Ghosh"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Ramani Duraiswami"},{"affiliations":["Dolby Laboratories, USA"],"name":"Lie Lu"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Dinesh Manocha"}]
paper_digest_abstract_sha256: "4b6475add3d9539858e7d9d8d06616cbb46bb47ad60f07de569595884edde423"
paper_digest_sidecars: {"citation.bib":{"sha256":"0be811442dc887f959bf0aa332199ce3512a2165359b9bb7d79f47ad8d595fe1","url":"/audio-research-portal/client/papers/2026-12-03/conference-89122a781d34fa3bbd63c405/citation.bib"},"citation.json":{"sha256":"462ea55133bc1f17544fbed5bfeb32537ea1a0690e4bba005056bbf9cf4f5022","url":"/audio-research-portal/client/papers/2026-12-03/conference-89122a781d34fa3bbd63c405/citation.json"},"citation.ris":{"sha256":"a2e11ad613dd24dda823304ee3c8cb13f9d4b1504792b5b8dd48c3e9c89a075c","url":"/audio-research-portal/client/papers/2026-12-03/conference-89122a781d34fa3bbd63c405/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c850b6d136e5fd08370d7290b2ef7e5a2d5d6185f512cf5f86980bf709829b06","url":"/audio-research-portal/client/papers/2026-12-03/conference-89122a781d34fa3bbd63c405/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.877"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.877"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.877"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.877/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.877.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4d3e44ca2a14cc74d92305b2a7db32436afa8b472a5100ef04cffe4672ef5873"
paper_digest_api_reader_plan_sha256: "c97a83566f16088a4535c189a51170ab34e51aa721eb804fb19d5657b8bc5f83"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "876cb72b26a9b00b4e4d333d83ca4a49844b563572a774fabb61db496ce81896"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0a5e68d8fa23812a89dd9e1dafb733dd133eaecaa24cb4991b5d76a6cf06594b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "49ed6cdb9433b8f09c777e9c9db51c7607dd5dc2f63d05864cede333329b602f"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b19c9e8b1fbc70d911d3ea74979c1fbe6600d03643c703511ede8f241922294d"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "偏好优化"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 VIBE 用跨层连接与分级奖励实现可控视频配乐

> 英文题目：*VIBE: Video Instruction-aligned Background music gEneration*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.877`
> DOI：`10.18653/v1/2026.findings-emnlp.877`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.877/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.877.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Aryan Vijay Bhosale：University of Maryland, College Park, USA
- Vaibhavi Lokegaonkar：University of Maryland, College Park, USA
- Vishnu Raj：Dolby Laboratories, USA
- Gouthaman KV：Dolby Laboratories, USA
- Sreyan Ghosh：University of Maryland, College Park, USA
- Ramani Duraiswami：University of Maryland, College Park, USA
- Lie Lu：Dolby Laboratories, USA
- Dinesh Manocha：University of Maryland, College Park, USA

## 📌 核心摘要

**问题与瓶颈：** 输入为视频帧序列加细粒度文本指令，文本需指定速度、调性、流派与情绪等属性，输出为 48 kHz 器乐波形，要求音乐在语义与节奏上同时贴合文字并与画面时间对齐。现有视频到音乐模型多用配对重建目标训练，把多模态语义语言模型的整层表示压缩为单一静态向量送入扩散精修头，忽略了浅层管全局结构而深层管局部细节的功能分层，也缺少对单条指令成分违例的显式惩罚，导致文字仅能做风格粗调而无法落实速度与调性等硬约束。

**核心思路与方法架构：** 与最接近的 Video-Robin 基线相比，VIBE 保留扩散自回归的两头分工与流匹配去噪主体，增量在于以可学习加权实现按扩散层自适应的 Conditioning Connection，并以 5 阶段课程把硬可验证奖励与学习型软奖励经 DiffusionNFT 在线强化学习注入训练。沿单条样本看，视频帧经冻结 CLIP-ViT-Base 编码，文本指令与历史音频块送入 24 层 896 维 MiniCPM4-0.5B，每一 LocDiT 层取全层隐状态的独立加权组合并经 896 到 1024 维投影形成连接向量，与经有限标量量化瓶颈加残差集成编码器得到的规划嵌入及上一音频块共同条件化 4 层 LocDiT 逐块去噪，经冻结 SongBloom 变分自编码器解码为完整波形，视觉编码器与音频变分自编码器冻结而语言模型与扩散头按阶段微调。

**关键实验与核心代价：** 在 ReelBench 上，VIBE 的 Fréchet 距离（FD ↓）10.1282 低于 Video-Robin 的 10.9020，Inception 分数（IS ↑）2.3578 高于 Video-Robin 的 2.0586，密度（Density ↑）0.6741 高于 Video-Robin 的 0.1384，覆盖率（Coverage ↑）0.6095 高于 Video-Robin 的 0.5259，而感知距离 Fréchet 音频距离（FAD ↓）1.5829 高于 Video-Robin 的 1.5110，Kullback-Leibler 散度（KL ↓）1.3205 高于 Video-Robin 的 1.2556，ImageBind 分数（IB ↑）0.0888 低于 Video-Robin 的 0.1017。Gemini 全模态总体对齐 3.028 高于 Video-Robin 的 2.753，人工 A/B 总体偏好以 65% 胜率高于 Video-Robin，视频单模态强基线 VidMuse 在保真度上具竞争力但多样性落后。主导收益来自连接机制与两轮偏好优化的叠加，加入连接使 FAD 从 2.538 变为 1.724，完整 VIBE 达到 FAD 1.583 与 IS 2.358，代价是以分布邻近性换取感知质量与依从性，并在 Stage 5 引入 Qwen2.5-Omni 打分的额外训练期推理开销。

**适用边界与深读导览：** 结论成立前提是 10 秒器乐短视频背景音乐场景，不覆盖人声、长时配乐与交互编辑，ImageBind 未在音乐数据上训练而只能做视听对齐的近似代理，流派与情绪奖励的偏差会经 CMI-RM 传入生成器，附录另讨论误用、版权与职业替代等潜在风险。论文首页标示 Project Page 与 Code 且附录说明源码基于 VoxCPM 的 Apache License 发布，但输入提取未保留可核对网址，模型权重与新数据集未提及。欲深究加权条件公式与流匹配加负感知微调目标可查阅方法概述和架构，欲核对三类基线全量、奖励消融、视觉文本桥与 Stage 3 文本到音乐对照可查阅实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 短视频配乐为何需要文字与画面共同约束

#### 任务界定与已有路线

短视频创作者常在后期加入背景音乐，以强化情绪、节奏与美学。同一段画面可以搭配原声吉他、松弛节拍或悬疑钢琴，画面本身无法唯一确定意图。论文把输入定义为视频帧加细粒度文字提示，输出为 10 秒器乐波形，要求音乐在语义上服从文字中的速度、调性、风格与情绪，在时间上与画面运动和转场保持一致。

已有路线分为 3 类。纯视频模型从运动与语义特征直接生成波形或符号音乐，代表有 CMT、GVMGen 与 VidMuse。视频加辅助输入模型允许风格标签或文本编码器参与，代表有 Video2Music 与 M2UGen。文本加视频模型接受自由文本，代表有 Video-Robin 与 V2M-ZERO。它们大多在配对数据上做重构训练，没有机制对文字中某一属性的违背做显式惩罚。即使接受文本，也多用于高层风格引导，而非逐项落实速度与调号。

#### 表征瓶颈与目标分解

论文指出第一处瓶颈是静态跨模态条件。在扩散自回归结构中，自回归头负责全局语义规划，精修头负责逐补丁去噪。前者融合经冻结 CLIP 编码的视频帧、细粒度文字与历史补丁，经有限标量量化瓶颈与残差融合编码器形成规划向量。后者为局部扩散变换器，逐个去噪隐补丁并回送自回归。若把规划结果压缩为单一向量送入每一层，就会抹平深层网络浅层管全局结构、深层管局部细节的分工，使各去噪层拿到相同条件。

第二处瓶颈是训练目标对指令盲视。重构损失只关心整体似然，不分解速度、调性、流派与情绪逐项监督，模型可以整体听似合理，却在某一项上偏离提示而不受罚。为此论文按可验证性划分属性，把速度与调性归为可用信号处理客观度量的硬属性，把流派、情绪与视听契合归为需学习判断的软属性，分别设计高斯与梯形速度奖励、五度圈与色度相关调性奖励，以及跨模态与全模态学习型奖励，再经在线强化压入策略。

围绕上述两点，论文提出五阶段课程。第一阶段在 JamendoMaxCaps 约 1.6M 对文本音乐对上预训练生成主干，不接视频。第二阶段在 MusicBench 52,768 条上做指令微调。第三阶段在 CMI-Pref 3,527 条上用文本到音乐组合奖励做偏好优化。第四阶段引入冻结视觉编码器与可训练投影，在 V2M 与 HarmonySet 各 30,000 对上学习文本加视频生成，缺失的细粒度提示由 Gemini 抽取速度、调性、乐器、流派与氛围补齐。第五阶段按 1:2 抽取 8,000 个视频，用全模态裁判做对齐调优，每个视频由 Gemini-2.5-Flash 生成 4 条多样提示。抓住输入输出、两处瓶颈与分级奖励，即可进入后文设计。

### 双头规划精修与跨层连接的全景流程

VIBE 沿用扩散自回归分解。自回归头负责全局语义规划，精修头负责补丁级去噪。视频帧经冻结的 CLIP 编码器得到视觉特征，文本提示经词嵌入得到指令特征，已生成补丁经音频编码得到历史特征，三者在多模态语义语言模型中融合。该模型从 MiniCPM4-0.5B 初始化，有 24 层，隐维度 896，16 个注意力头。融合结果经有限标量量化瓶颈压缩为 256 维规划嵌入，再经 8 层残差集成编码器补充声学细节，形成每补丁规划表示。

为理解 1 秒信号的端到端走向，可取 48 kHz 下 1 秒共 48,000 个采样点为例。它们经冻结的 SongBloom VAE 编码为隐序列，再按补丁尺寸 4 切分为连续隐补丁。生成第 i 个补丁时，语义模型读入视频特征、文本嵌入与前 i-1 个已生成补丁，输出各层隐状态。跨层连接为精修头每一层定制一个加权组合，连同残差融合嵌入与历史补丁一起条件化去噪。当前补丁去噪完成后，重编码回送自回归头，推进到下一补丁，全部补丁完成后再经 VAE 解码为波形。原文未披露 VAE 每秒隐帧率与补丁对应毫秒数，故此处只保留结构顺序而不换算帧数。

下图展示了上述双头与中间加权矩阵的位置关系，阅读时可先看左侧 3 路输入如何进入黄色语义模型，再看中间紫色权重如何把 n 层语义表示重组为 m 层扩散条件。

[![原论文 Figure 1：VIBE Architecture. Video frames, text prompt, and previously generated patch embeddings are…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-1.png)

*论文图 1：VIBE 双头架构：多模态语义模型做全局规划，局部扩散模型逐补丁精修，跨层连接传递分层语义（原论文 Figure 1）。*

图中左侧绿色为上一补丁嵌入，橙色为视频特征与文本提示嵌入，均指向黄色多模态语义语言模型。模型右侧展开为第 1 层至第 n 层，中间蓝色权重矩阵按行对应扩散层、按列对应语义层，颜色深浅表示权重大小。右侧蓝色为局部扩散模型的第 1 层至第 m 层，每层都接收一行定制条件与顶部粉色残差融合分支。底部黄色为已生成补丁，经拼接形成音频隐表示，再经 VAE 得到波形。该图说明条件不再是单一向量，而是随深度变化的结构化表示，浅层扩散层可偏向全局结构，深层可偏向局部细节。

### 可验证硬奖励与主观软奖励的分工协作

#### 规划与精炼的分工

自回归头负责全局语义规划，将冻结视觉编码器输出的视频帧、细粒度文本指令与已生成补丁历史送入多模态语义模型。该表示经有限标量量化瓶颈压缩为每补丁规划嵌入，再由 8 层残差集成编码器补充残差声学细节。精炼头为 4 层局部扩散模型，逐补丁去噪，每步同时依据当前多模态条件与上一补丁历史生成，新补丁重编码后送回自回归头，全部完成后由冻结的预训练音频变分自编码器在 48 kHz 隐空间解码为完整波形。语义模型含 24 层变换器，隐维度为 896，条件连接为每扩散层配备 24 维路由向量并共享 896 到 1,024 维投影。

条件连接用可学习线性组合替代单向量静态条件。对第 k 层扩散层，其条件向量为语义模型全部层隐状态的加权和，权重为该层独有的标量系数且和为 1，再经共享投影映射到扩散维度，投影矩阵初始化为零以稳定起步。浅层扩散层可偏向早期语义层的曲式与配器走向，深层偏向晚期语义层的音色与瞬态细节，历史补丁同时输入每一层。这种按层定制使全局规划与补丁精炼分工明确，避免把表示层级坍缩为单一嵌入，也让多模态上下文贯穿去噪层级以增强连贯性。

#### 可验证性划分的奖励设计

奖励按可验证性分为硬奖励与软奖励。速度奖励先估计生成音频的每分钟节拍数，对精确目标用高斯奖励，对区间与模糊描述用梯形奖励，并取原估计值、2 倍与一半中的最大值以纠正八度误差。调性奖励平均两种信号，一是五度圈奖励，按预测调与目标调的弧距离加大小调式失配惩罚，再以检测置信度加权，尺度参数为 2.0，二是直接比较 12 维音高轮廓与目标调听觉层级模板的相关性，不依赖调检测器因而在检测模糊时更稳健。

软奖励处理流派、情绪与跨模态契合。文本到音乐阶段用跨模态指令奖励模型同时给出音乐性与文本音乐契合分，文本加视频到音乐阶段改用全模态裁判同时给出音乐性、文本音乐契合与视频音乐契合分，最终复合奖励为软奖励均值加速度与调性硬奖励之和。这种划分使客观偏差可用信号处理纠正，主观品质用学习型裁判引导，避免单一分数掩盖具体违背。

#### 损失与课程衔接

预训练与监督微调优化流匹配扩散损失以逼近目标速度场，偏好优化采用在线扩散强化，每条件采样 8 个候选并映射为 0 到 1 的最优概率，加速度空间近似散度约束以防奖励作弊，偏好阶段仅更新低秩适配参数并冻结视觉与音频编码器。视频投影从零训练，其余层从上一阶段继承并微调，查询与值投影为低秩适配的作用位置。

五阶段课程先在约 160 万文本音乐对上预训练建立生成主干，再用 52,768 条指令数据做文本到音乐监督微调，随后用 3,527 条偏好提示做在线偏好优化，接着引入冻结视觉编码器与可训练投影并用 60,000 个视频音乐对学习视听生成，最后用 8,000 个视频与每视频 4 条多样指令做全模态偏好校准。偏好阶段两处学习率分别为 \(2\times10^{-7}\) 与 \(1\times10^{-7}\)，引导强度为 0.5，推理步数为 20，末阶段将低秩适配秩提高到 64 并以每样本 4 帧送入全模态裁判。

### 五阶段课程与冻结边界的训练组织

课程共分 5 段。前两段不含视频。第一段在 JamendoMaxCaps 约 1.6M 文本音乐对上预训练，建立从多模态隐状态到音乐隐表示的映射。第二段在 MusicBench 52,768 条上做指令微调，该数据含速度与调性标注，人声经 Demucs 去除。第三段在 CMI-Pref 3,527 条上做文本到音乐偏好优化，提示分布与 CMI-RM 训练分布一致，多次采样加负感知微调扩大可控性。

后两段引入视频。第四段从 V2M 与 HarmonySet 各取 30,000 对，共 60,000 对做视听监督微调。因两库缺乏指令级文本，用 Gemini 抽取速度、调性、乐器、流派与氛围生成细粒度提示，视频投影层从零训练，其余层从第三段继承。第五段重采样 8,000 个无配乐视频，按 V2M 与 HarmonySet 约 1 比 2 混合，每个视频用 Gemini-2.5-Flash 生成 4 条多样化指令，再用全模态复合奖励做偏好调优。评测统一用 ReelBench，由作者直接提供。

下图用颜色区分各阶段冻结与更新，阅读时可对照文字看视频编码器何时接入。

[![原论文 Figure 2：Overview of our training curriculum](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-2.png)

*论文图 2：五阶段训练课程：前三阶段只用文本与音乐，后两阶段引入视频并做偏好调优（原论文 Figure 2）。*

图中横轴从左到右为 5 个阶段，纵轴从上到下为视频编码器、视频投影、音频编码器、自回归头、精修头与 VAE。灰色表示未使用或冻结，黄色与橙色表示视频通路接入，绿色红色蓝色表示音频与双头持续更新，右上角小图标区分冻结与可训练。前三列视频编码器与投影为灰色，第四列起变为彩色，说明视觉条件只在后两阶段加入。VAE 在全程保持冻结，自回归头与精修头在全程参与更新，第三与第五列虽同为偏好优化，但第五列额外接入视频，体现从纯文本可控到视听联合可控的递进。

### 多维评测下可控性提升与保真代价

评测公平性需先说明。客观音质用 FAD、FD、KL、IS、密度与覆盖率，视听契合用 ImageBind 分数与 Gemini 全模态裁判七轴打分，指令遵循用速度准确率与调性准确率。速度以相对误差 10% 为正确，八度等价允许半速或倍速，另报平均绝对误差。调性分精确与宽松，宽松额外接受关系大小调与同主音。对照包含纯视频、视频加辅助输入与文本加视频 3 类，不支持细粒度文本的模型统一用一句通用提示生成，以避免提示不公。人工听测有 18 名 18 岁至 30 岁短视频受众，每次比较同一视频下 2 个模型的音乐，按音质、音乐性、视听契合与总体四项二选一，每对由 3 名裁判多数表决，一致性 Fleiss κ 为 0.249，Krippendorff α 为 0.245。

#### 裁判打分中的整体领先与情绪例外

以下两张子表来自原文完整 Table 4，本精简表未列出全部 8 列，仅分别展示前半与后半，便于对照趋势而不堆叠过宽。第一张保留节奏、主题、情感与文化四列。

| Model | Rhythm | Theme | Emotion | Culture |
| --- | --- | --- | --- | --- |
| MuMuLLaMa | 2.490 | 2.731 | 3.000 | 3.255 |
| Video2Music | 2.622 | 2.744 | 2.744 | 3.293 |
| Video-Robin | 2.786 | 2.890 | 3.100 | 3.565 |
| VIBE | 2.816 | 2.910 | 3.028 | 3.581 |

上表显示 VIBE 在节奏 2.816、主题 2.910 与文化 3.581 上为展示行中最高，总体趋势是联合建模优于纯视频与辅助输入。但情感列为例外，Video-Robin 为 3.100，高于 VIBE 的 3.028，说明在情绪契合上 VIBE 未胜出。MuMuLLaMa 与 Video2Music 在多列明显偏低，印证结构化辅助输入与自由文本加偏好优化之间存在差距。需强调此处最优仅针对当前展示子表同列可比行，不扩展到原文完整 Table 4（本精简表未列出）的时间、乐器与总体列。

第二张子表展示同一原表的时间、乐器契合与总体三列，行与上一张相同，列仅重叠模型列，重叠不足 50%，故可并列而不构成重复展示。

| Model | Temporal | Instr. Fit | Overall |
| --- | --- | --- | --- |
| MuMuLLaMa | 2.143 | 3.100 | 2.724 |
| Video2Music | 2.268 | 3.090 | 2.677 |
| Video-Robin | 2.472 | 3.200 | 2.753 |
| VIBE | 2.589 | 3.240 | 2.843 |

该子表中 VIBE 在时间 2.589、乐器契合 3.240 与总体 2.843 三列均为展示行中最高。结合前后两张子表，VIBE 在 7 个维度中的 6 个维度领先，总体 2.843 高于 Video-Robin 的 2.753。情感维度的 3.028 低于 Video-Robin 的 3.100，须与总体 2.843 分开理解，不可将情感分误作总体分。原文指出全模态裁判不能替代人工判断，因此还需结合人工对比一起看。

#### 调性模板与指令柱状图的定量含义

调性评测依赖半音映射与大小调模板。下两张子表来自原文调性模板原表，本精简表分别只列出前半音与后半音，避免单表过宽。先看 C 至 F 的模板。

| Mode | C | C# | D | D# | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Major | 1 | 0 | 1 | 0 | 1 | 1 |
| Minor | 1 | 0 | 1 | 1 | 0 | 1 |

上表第一行为表头，第二三行为大调与小调在 C、C#、D、D#、E、F 上的 0 或 1 取值，1 表示该调式包含该音级。评测时把模板按目标主音循环移位，再与常数 Q 变换平均后的 12 维色度轮廓做余弦相似，取最高者为预测调。理解该表是理解精确要求主音与调式全同、宽松允许关系调与同主音的前提。原文完整 Table 8（本精简表未列出）的后半部分见下一子表。

后半音模板列出 F# 至 B 的取值，结构与前表相同。

| Mode | F# | G | G# | A | A# | B |
| --- | --- | --- | --- | --- | --- | --- |
| Major | 0 | 1 | 0 | 1 | 0 | 1 |
| Minor | 0 | 1 | 1 | 0 | 1 | 0 |

该表补全了 G、G#、A、A# 与 B 列，大小调在属音与下属音区的差异得以呈现。两张子表合在一起才是完整 12 半音模板，单独一张不能用于判定调性。原文完整 Table 8（本精简表未列出）的前半部分见上一子表，此处分开展示仅为排版清晰。

指令遵循的绝对数值见下图，阅读前注意纵轴非零截断与方向标注。

[![原论文 Figure 3：Instruction-following evaluation across tempo and key metrics.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-3.png)

*论文图 3：指令遵循柱状图：VIBE 在速度与调性五项指标上对照 Video-Robin 与去第五阶段变体（原论文 Figure 3）。*

图中分 5 个面板，面板 a 至 d 越高越好，面板 e 越低越好。横轴 3 组为 Video-Robin、去第五阶段 VIBE 与完整 VIBE。速度精确从 22.0 经 23.2 升至 24.2，速度八度等价从 29.7 与 29.6 跃至 31.4，调性精确从 2.7 与 2.6 升至 3.1，调性宽松从 10.1 与 9.9 升至 10.9，速度平均绝对误差从 33.43 经 32.77 降至 32.42。完整 VIBE 在五面板均为最优方向，且从基线到完整版单调改进，说明全模态偏好调优是指令依从的主要驱动，而非仅靠架构。需注意调性绝对值偏低，反映调性任务本身难度大。

保真与多样性方面，原文完整 Table 2（本精简表未列出）报告 VIBE 的 FAD 为 1.5829，FD 为 10.1282，KL 为 1.3205，IS 为 2.3578，密度为 0.6741，覆盖率为 0.6095，ImageBind 为 0.0888。VIBE 在 IS、FD、密度与覆盖率上为最优，但在 FAD 与 KL 上略高于部分对照，在 ImageBind 上也只居中。论文解释这是强化微调以分布邻近换取感知质量与指令遵循的代价。基线中 VidMuse 保真尚可但多样性不足，CMT 与 GVMGen 因缺乏细粒度条件多项偏低，M2UGen 高于 Video2Music 但仍低于 VIBE。

人工对比界面如下，理解其任务设计有助于判断主观结论的可信度。

[![原论文 Figure 4：Sample of the study shown to participants for A/B Testing results as shown in Table 5](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/04202acb2f75/figure-4.png)

*论文图 4：人工对比界面：同一视频配不同音乐并排播放，按四项标准分别二选一（原论文 Figure 4）。*

图中上半为并排的视频 A 与视频 B，同一舞者同场景，进度均显示 0 秒共 10 秒。下半为评分表，列为视频 A 与视频 B，行为音质、音乐性、视听契合与总体四项，每项需点选 A 或 B，底部有保存继续按钮。该设计保证每次只换音乐不换画面，四项分别判断可分离音质瑕疵与整体偏好。原文报告 VIBE 在四项总体胜率上领先，但一致性系数仅 0.249 与 0.245，说明裁判分歧较大，主观领先需结合客观指标一起理解，不宜夸大为全面压倒。

### 假设边界与落地选型的综合判断

#### 评测前提与误差来源

结论成立依赖若干前提。客观音质指标多在通用音频上校准，对音乐的泛化有限。ImageBind 未在音乐数据上训练，难以充分代表语义对应。Gemini 裁判在语义轴与人类相关性尚可，但不能等同人类偏好，论文因此补做了人工听测。指令评测依赖节拍跟踪与色度模板估计，本身存在八度与调检测误差，宽松口径会放大命中。训练中部分提示来自 Gemini，全模态奖励来自 Qwen2.5-Omni 7B，其自身偏好可能传导至生成结果。

未验证范围明确。模型只生成 10 秒器乐，不支持人声、长曲式与交互编辑。冻结的 VAE 与编码器限制小众风格表现力。流派与情绪奖励完全依赖 CMI-RM，其文化偏向会传导至生成结果，可能偏向西方调性而低估非西方传统。第五阶段全模态裁判带来可观训练开销，推理时虽不需裁判，但自回归逐补丁生成仍非单步直达，原文未披露延迟、吞吐与显存，部署前需实测。人工听测仅覆盖 18 位 18 岁至 30 岁志愿者、20 个视频与 7 种模型，每一对由 3 名裁判投票，结论外推至其他人群与曲风时需谨慎。

#### 复现核对与选型参考

复现核对要区分三件事。数据方面，JamendoMaxCaps、MusicBench、V2M 与 HarmonySet 均有公开渠道与许可，但 ReelBench 需向作者申请。代码与权重方面，原文给出项目页与代码占位，本次未确认可用性，不认定已公开，附录说明代码基于 VoxCPM 的 Apache 许可扩展，权重分属各自许可。运行方面，即使拿到权重，还需 48 kHz 隐变量自编码器、CLIP 视觉编码器与裁判模型配套，第五阶段需 Qwen2.5-Omni 7B 每次采样参考 4 帧画面，缺一即无法完整复现偏好调优。

选型建议是若任务以细粒度可控为首要目标，且能接受 FAD 与 KL 小幅回升，VIBE 的跨层连接加分级奖励路线值得参考。若任务只求分布保真或实时性，且无指令数据，则其五阶段与在线强化成本可能得不偿失。人工比较覆盖音质、音乐性、视听契合与总体偏好 4 项标准，自动裁判另从节奏同步、主题一致、情绪一致、文化适配、时序动态、配器贴合与总体对齐 7 个维度打分。试听时可对照项目页示例，重点听速度是否落在提示 10% 内、调式是否与目标一致，再判断情绪与画面是否自然融合，避免仅凭总体分做决策。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 采样 SongBloom 音频 VAE 隐空间，10 秒器乐片段，补丁尺寸 4，偏好优化采样 20 步，第五阶段裁判用 4 帧视频
- **训练与评测数据**：JamendoMaxCaps 约 1.6M 条预训练，MusicBench 52,768 条指令微调，CMI-Pref 3,527 条偏好优化，V2M 与 HarmonySet 共 60,000 对视听微调，8,000 条重采样做全模态偏好调优，评测用 ReelBench
- **算力与训练耗时**：冻结视觉编码器与 48 kHz 音频 VAE，语义模型 24 层 896 维 16 头，精修扩散模型 4 层，残差整合编码器 8 层，原文未披露设备型号与数量
- **核心超参数与配置**：监督阶段学习率 1×10-4 权重衰减 0.01 预热比例 0.1，偏好阶段低秩适配秩 8 缩放 16 作用于语言模型与扩散模型查询与值投影，学习率 2×10-7 与 1×10-7，组大小 8，引导强度 0.5，第五阶段秩 64，采样 20 步
- **推理速度与部署开销**：原文未披露延迟与吞吐数值，生成过程逐补丁自回归并重编码回送，全模态裁判增加第五阶段训练开销
- **开源产物与协议状态**：原文未披露
- **附录与补充材料要点**：附录说明风险与制品许可，调性评测用常数 Q 变换与模板相关，速度用节拍跟踪，宽松调性接受关系大小调与同主音，另有硬软奖励与视觉桥接消融及失败案例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.877`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.877/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.877.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.877`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：按扩散层自适应的Conditioning Connection给出可学习加权公式与投影初始化，机制清晰可验证。

- 核心优势：加入连接使FAD从2.538降至1.724、FD从16.446降至10.199且密度显著提升，因果增益明确。

- 核心优势：覆盖三类7个基线与软硬奖励消融、视觉音乐桥及Stage3文本到音乐对照，评测体系完整。

- 主要短板：VIBE的IB 0.0888低于Video-Robin的0.1017而正文误写为升高，构成表文数字矛盾。

- 主要短板：人工A/B的Fleiss κ为0.249一致性偏低，且Gemini与人类偏好相关性引自外部未直接验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
