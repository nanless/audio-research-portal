---
title: "LaDA-Band: Language Diffusion Models for Vocal-to-Accompaniment Generation"
date: 2026-12-14
draft: false
description: "干声配乐需兼顾音质连贯与配器，LaDA-Band 以离散掩码扩散加双轨前缀与替换检测实现整曲生成，主观与消融显示占优但仍受上游分离与自由风格制约。"
tags: ["掩码生成建模", "神经编解码与离散单元", "语音", "音乐生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "人声如何长出整曲伴奏：离散掩码扩散的零样本配乐解读"
paper_digest_original_title: "LaDA-Band: Language Diffusion Models for Vocal-to-Accompaniment Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836200"
paper_digest_workbench_source_sha256: "ccc5b83f259878e47c556f0ed6c0511ef4334c985f8b1d82c86d87a070fbb668"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836200"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.11052v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐生成"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "干声配乐需兼顾音质连贯与配器，LaDA-Band 以离散掩码扩散加双轨前缀与替换检测实现整曲生成，主观与消融显示占优但仍受上游分离与自由风格制约。"
paper_digest_reader_sections: [{"heading":"干声到伴奏为何同时考验音质连贯与编曲","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"离散掩码扩散如何统一双轨表示与全局修整","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"掩码重建与替换检测如何分工弱锚定区","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段课程与数据筛选用了哪些数据与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主观听感与零样本泛化证明了什么代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉离散双轨与课程后哪项指标最先恶化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"上游误差与风格盲区限制了哪些复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["State Key Lab of AI Safety, Institute of Computing Technology, Chinese, Academy of Sciences (CAS), University of Chinese Academy of Sciences, Beijing, China"],"name":"Qi Wang"},{"affiliations":["Lyra Lab, Tencent Music, Entertainment, Shenzhen, China"],"name":"Zhexu Shen"},{"affiliations":["Lyra Lab, Tencent Music, Entertainment, Shenzhen, China"],"name":"Meng Chen"},{"affiliations":["Pengcheng Laboratory, Shenzhen, China"],"name":"Guoxin Yu"},{"affiliations":["State Key Lab of AI Safety, Institute of Computing Technology, Chinese, Academy of Sciences (CAS), University of Chinese Academy of Sciences, Beijing, China"],"name":"Chaoxu Pang"},{"affiliations":["Lyra Lab, Tencent Music, Entertainment, Shenzhen, China"],"name":"Weifeng Zhao"},{"affiliations":["Lyra Lab, Tencent Music, Entertainment, Shenzhen, China"],"name":"Wenjiang Zhou"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"88f02658a605cc8fa7707c04ce9c05b7ddfef97021d58501d1c05839e28ef24a","url":"/audio-research-portal/client/papers/2026-12-14/conference-10b1982af484e56c538a641a/citation.bib"},"citation.json":{"sha256":"6bb09b75fb9ed372db8de2878c28a7e9558968b0e0ee9028bed9a3fc87a846c8","url":"/audio-research-portal/client/papers/2026-12-14/conference-10b1982af484e56c538a641a/citation.json"},"citation.ris":{"sha256":"65c21586a02adf750f4b073fd4e26bef59b8315a1665074022df7d853f3a1dd2","url":"/audio-research-portal/client/papers/2026-12-14/conference-10b1982af484e56c538a641a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2d1fa04ee405a7740b5eabfc60842481dd72e1b2eb97c8b268ebfe8602857785","url":"/audio-research-portal/client/papers/2026-12-14/conference-10b1982af484e56c538a641a/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836200"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836200"
paper_digest_conference_doi: "10.1145/3767308.3836200"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836200"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.11052v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d25e1bbe00a04e433c8c0bbb533b6433e7dedbf49321b898d54ea3a4e62da87b"
paper_digest_api_reader_plan_sha256: "c2cfff32cc3c3b63b79743738c8ad4540d4570659f1ff77598ae207f32e3c2c4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e9be1f4b608df3ad83555fdafd4933bca8d9f4830320502b876c35fda1fb4f2a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ab527509ce924c2d7d80fe1ea8c3503e2a86f86c113c55e9d9020841fa7a63a9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "942e6f7f22c6e0f2504e4465bbfa575af50fb1604590dd580d32f46bd72006c7"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4aae008a7264754be81d5938542ea798d7cc5cd89efefd5c47ff5fc38032483b"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.masked-generative-modeling","label":"掩码生成建模"},{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.music-generation","label":"音乐生成"}]
paper_digest_primary_method: "掩码生成建模"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 人声如何长出整曲伴奏：离散掩码扩散的零样本配乐解读

> 英文题目：*LaDA-Band: Language Diffusion Models for Vocal-to-Accompaniment Generation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836200`
> DOI：`10.1145/3767308.3836200`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836200) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.11052v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [掩码生成建模](/audio-research-portal/papers/?concept=method.masked-generative-modeling)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 8.0/10 | 工程/实践 6.8/10

固定评分档：7.5–8.4 | 文档类型：方法研究

## 👥 作者与机构

- Qi Wang：State Key Lab of AI Safety, Institute of Computing Technology, Chinese, Academy of Sciences (CAS), University of Chinese Academy of Sciences, Beijing, China
- Zhexu Shen：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China
- Meng Chen：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China
- Guoxin Yu：Pengcheng Laboratory, Shenzhen, China
- Chaoxu Pang：State Key Lab of AI Safety, Institute of Computing Technology, Chinese, Academy of Sciences (CAS), University of Chinese Academy of Sciences, Beijing, China
- Weifeng Zhao：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China
- Wenjiang Zhou：Lyra Lab, Tencent Music, Entertainment, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 人声到伴奏生成以原始干声为输入，以全曲器乐伴奏波形为输出，要求同时满足原作者定义的伴奏三难，即保留细粒度音色细节的声学真实性、与人声严格同步且保持全曲结构的全局连贯性、随主歌副歌间奏演进的动态配器。离散自回归路线能保留局部细节但逐词元单向解码导致误差累积与编曲漂移，难以扩展到全曲。连续隐变量扩散路线能做长程建模但在稠密伴奏上易丢失高低频细节并出现塑料质感，且部分系统依赖参考伴奏或重生人声，偏离了仅用人声加文本的真零样本设定。

**核心思路与方法架构：** 与最接近基线的实质增量是保留离散音频编解码词元以保真重建，同时把生成从左到右自回归改为离散掩码扩散，即在离散词元上做全序列双向条件下去噪迭代精修的非自回归生成方式，辅以双轨拼接、前缀全局条件、替换词元判别与两阶段课程。以一条 48 kHz 立体声训练样本为例，人声与伴奏经冻结的 MuCodec 以 25 Hz 编为单流离散词元，码本为 1 × 16384，分别映射为 1024 维的人声嵌入与伴奏嵌入后沿特征维拼接为 2048 维双轨表示，再与长度 P = 2 的前缀沿时间维拼接输入 LLaMA 骨干。训练时伴奏侧按余弦计划随机掩码并用掩码重建加替换检测联合优化，推理时从全掩码出发经 60 步低置信重掩码由粗到精补全，全程可双向看到完整人声，属于离线非因果生成。冻结与更新边界清晰，CLaMP3 条件编码器与 MuCodec 编解码器始终冻结，仅骨干与前缀线性投影参与更新。

**关键实验与核心代价：** 在 Suno70k 学术集长曲全曲全条件比较中，FAD ↓ 上 LaDA-Band-3.0B 为 22.70，低于 SongEcho-3.6B 的 45.90。在同一划分同一指标 Onset F1 ↑ 上 LaDA-Band-3.0B 为 82.0，高于 SongEcho-3.6B 的 67.0。在同一划分同一指标 CLaMP ↑ 上 LaDA-Band-3.0B 为 14.83，高于 SongEcho-3.6B 的 10.20。人工双盲平均意见分 MOS ↑ 与 SongEval 神经代理指标同时报告，17 位听众对 20 个样本的总体 MOS 上 LaDA-Band-3.0B 为 3.396 ± 0.154，高于 ACE-Step-3.7B 的 3.221 ± 0.153，且代理指标的清晰度与自然度方向一致。代价方面，长曲下离散自回归基线出现内存溢出而无法完成全曲，LaDA-Band 表格内端到端实时因子为 0.26，优于 SongEcho-3.6B 的 0.31，但正文另写 0.12，原文如此报告且未解释，构成字面出入。消融显示去掉非自回归后 Onset F1 从 82.0 变为 14.2，证实全局迭代对同步的关键作用。

**适用边界与深读导览：** 结论成立依赖于 BSRNN 人声分离与 MuCodec 编解码流水线正确，上游误差会向下游传播，且爵士与放克等强律动自由风格仍是主要失败集中区。IHP 真实集覆盖用户干声与多种混音条件，可作为泛化对照，但乐器级细粒度编辑控制仍未解决。附带代码与试听页可对照频谱模糊与间奏稀疏现象核对，下文值得重点核查掩码重建与替换判别在弱人声锚定区的分工，以及离散词元加双轨建模相对连续隐变量的联合差异究竟来自表示还是骨干。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Duoluoluos/LaDA-Band> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 干声到伴奏为何同时考验音质连贯与编曲

人声到伴奏生成的输入是未经修饰的干声与可选的风格文本，输出是与人声在节拍与结构上严丝合缝的器乐伴奏，且推理时须保留原始人声而不重唱人声。这一任务同时提出三个要求，一是声学真实性，即音色自然且高低频细节清晰，二是全局连贯性，即微观对齐与整曲结构不漂移，三是动态配器，即乐器组合随段落与情绪演化。

离散自回归路线把伴奏切成离散码并从左到右逐个预测，每个新码都以前面已生成码为条件。这种训练时间的单向依赖在推理时只能看到左侧历史，一旦某步偏差就会向后累积并导致编曲漂移。即使完整人声全部可见，模型仍做局部短视决策，难以统筹全曲，长序列的显存与时间开销也使其难以扩展到 4 分 33 秒量级的整曲。

连续隐空间路线在压缩后的连续特征上做扩散或流匹配，更易扩展到长时长，但重建常抹平高频泛音与低频冲击，听感出现塑料质感。部分系统为维持结构而重唱人声，破坏保留原干声的前提，另一些系统严重依赖参考伴奏或歌词提示，在仅给人声与文本的零样本条件下同步精度与和声稳定性明显下滑。

为一次看清输入输出与三难的对应关系，建议先浏览任务示意上半部分 3 路输入如何汇入同一模型，再看下半部分如何把生成伴奏拆成配器变化，段落连贯与频谱细节三个角度。这种先总览后分述的顺序有助于理解零样本为何不依赖参考音频，以及长曲为何需要全局视野，下文将结合时间轴与放大部分展开。

[![原论文 Figure 1：LaDA-Band enables true zero-shot generation (i.e., generating full arrangements from only vocals…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-1.png)

*论文图 1：零样本任务与三难评价示意，含输入汇聚与配器连贯音质三维展开（原论文 Figure 1）。*

该示意顶部从左到右依次为描述文本，示例含城市流行，愉快情绪与钢琴，中间为人声波形，右侧为标注可选的参考音频。三者箭头汇入中部的 LaDA-Band，向下生成伴奏波形。左下动态配器用吉他钢琴提琴图标沿 0:00 至 4:33 的切换表示乐器演化，中部全局连贯用主歌副歌桥段三色箭头与 0:00，2:25，4:33 刻度表示段落推进，底部并排对比离散掩码扩散的高细节纹理与连续隐扩散的模糊频谱，横轴为时间，纵轴为频率，色标为功率。

### 离散掩码扩散如何统一双轨表示与全局修整

该工作把人声序列与伴奏序列记为长度同为 \(T\) 的离散码，全局条件记为 \(c\)，目标是学习分布 \(P(A \mid V,c)\)。传统自回归把联合概率按从左到右分解为连乘，而本文采用非自回归掩码建模，直接对被掩码伴奏子集的联合分布建模，从而支持并行生成与全局迭代修整。其中 \(V\) 为始终可见的人声条件，\(c\) 为低带宽风格偏置，不编码逐时刻的配器计划。

双轨表示把人声码与伴奏码分别映射为 \(E_{voc}\) 与 \(E_{acc}\)，形状均为 \(T\) 行 \(D\) 除以 2 列，沿特征维拼接为 \(E_{dual}\)，形状为 \(T\) 行 \(D\) 列。文本与参考音频经冻结的 CLaMP3 编码为 768 维向量，经线性映射到 2048 维得到长度 \(P\) 为 2 的前缀嵌入，沿时间维拼接到双轨序列之前，得到形状为 \(P\) 加 \(T\) 行 \(D\) 列的输入，供双向自注意力在全部时刻参考全局风格。

【教学例子】取 1 秒 48 kHz 立体声片段为例，MuCodec 前端以 25 Hz 输出单流码，则 1 秒对应 \(T\) 为 25 个码。此时双轨嵌入为 25 行 2048 列，前缀为 2 行 2048 列，模型输入为 27 行 2048 列。同理 40.96 s 对应 1,024 个码，输入为 1,026 行 2048 列，163.84 s 对应 4,096 个码，输入为 4,098 行 2048 列，参考片段取 20.48 s 且与训练片段无重叠，参考音频转单声道后编码。

为跟随张量从编码到预测再到解码的完整流向，建议先看训练侧 3 路编码器如何分别处理文本参考音频，人声轨与伴奏轨，再看推理侧掩码预测器如何通过迭代去掩码得到伴奏码。下段导引左右两栏的模块分工，随后结合像素解释冻结与可训练边界，重点区分特征维拼接与时间维拼接的不同去向。

[![原论文 Figure 2：Overview of the LaDA-Band framework, illustrating (a) the training of LLaMA backbone on dual-track…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-2.png)

*论文图 2：双轨表示训练与掩码扩散推理全流程，含冻结编码与可训练主干分工（原论文 Figure 2）。*

左栏训练在条件掩码建模下工作，描述文本与可选参考音频进入条件编码器得到前缀嵌入并经随机丢弃与线性映射，人声轨经人声编码器得到人声嵌入，伴奏轨经伴奏编码器加随机掩码得到被掩码伴奏嵌入，两路沿特征维拼接后再与前缀沿时间维拼接，送入可训练的 LLaMA 3.1 主干，损失为重建加判别两项。右栏推理从全掩码出发，经掩码预测器迭代去噪，高置信度保留低置信度重掩码，最终伴奏码经伴奏解码器回波形，图例区分可训练，冻结与掩码符号。

### 掩码重建与替换检测如何分工弱锚定区

掩码预测器以 LLaMA 3.1-1B 为主干，隐维为 2,048，输出到伴奏词表大小的对数几率，词表含 16,384 个音乐码加一个掩码与一个填充。前向过程以概率 \(t\) 在 0 到 1 区间内独立把每个真实伴奏码替换为掩码，训练时从 Sobol 引擎采样准随机进度并经余弦映射为掩码率。反向采样则从 \(t\) 为 1 的全掩码出发，逐步走向 \(t\) 为 0 的全观测，与训练时间的前向加噪方向正好相反，每步同时预测全部掩码位置而非逐个向左扩展。

主要目标是对掩码子集的重建，损失对掩码位置求平均并以 \(t\) 乘 \(T\) 归一，是负对数似然的上界，梯度回流到掩码预测器，驱动模型利用双向可见的人声与剩余伴奏上下文做相干去噪。当 \(t\) 接近 1 时可见码极少，任务接近从风格前缀与人声骨架生成，当 \(t\) 接近 0 时仅修补少量缺口，起精细抛光作用。

辅助目标是替换码检测，在前奏间奏等人声锚定弱的区域提供全序列逐码监督。做法是用采样替代码替换部分伴奏码，以二元标签指示是否为原码，判别器判断每码是否合理，本身即由掩码预测器兼任而不增额外开销。最终损失为重建加权重 \(\lambda\) 为 0.2 的判别项，替换采用取最大策略，温度为 1.0，旨在避免仅靠重建导致的稀疏单薄纹理。

推理采用余弦进度的低置信度策略，共 60 次迭代，置信度取该位置最大词概率，保留高分而把最低的 \(s\) 除以 \(t\) 比例重掩码，先定结构里程碑后修节奏细节。采样用 top-k 为 100，top-p 为 0.9，温度为 1.0，掩码温度为 10.5，生成码经冻结的流匹配解码器转回波形，全程非自回归且保持与人声的严格时间对齐。

### 两阶段课程与数据筛选用了哪些数据与冻结边界

训练分两阶段并配大规模多模态语料，第一阶段用约 100,000 小时歌曲数据学局部对齐，第二阶段在 Suno70k 与自有专业库构成的约 140,000 样本约 10,000 小时子集上做长曲精调，其中两库各留 1,000 样本做测试，余量做风格适配。自有库同时含棚录歌曲与用户清唱，文本描述含配器情绪风格，由 Qwen2.5-Audio 标注，人声分离用 BSRNN，结构切分用 SongFormer。

#### 数据来源与筛选门限

筛选流程先拉取库音频并做说话与歌唱二分类，非歌曲直接丢弃，是歌曲则进 SongEval 美学打分，总分大于或等于 3.5 分保留，小于 3.5 分丢弃，等于 3.5 分时按保留动作进入下一环节。达标歌曲并行做文本标注，人声乐器分离与结构提取，再对 20% 数据做 1.1 倍 1.2 倍 0.8 倍 0.9 倍变速与正负 1 度 2 度变调，前奏间奏过长缺副歌或混入播客的内容由专业人员剔除。伴奏与参考流以 0.5 概率做均衡增强而人声流不变，附录对同类增强给出 0.7 的激活概率，此处如实保留两种写法，增强后响度归一到均方根 -16 dB 且峰值不超过 -1 dB。

为说明主观评价的可复现性，下表展示双盲听测的文件命名与评分表示例，可据此核对匿名文件名与歌曲编号的映射方式及三个维度的记录格式，表头与数据格均按原文保留。

| Filename | Song ID Audio Quality Harmony & Alignment Arrangement |
| --- | --- |
| 0fc13f0f-jhl6ca.mp3 | 0fc13f0f |
| 0fc13f0f-plvvpo.mp3 | 0fc13f0f |
| 0fc13f0f-wn5w6r.mp3 | 0fc13f0f |

该精简表共 4 行 2 列，首行为表头，后 3 行示例文件名均对应同一歌曲编号 0fc13f0f，后缀区分不同模型输出，列方向分别记录音频质量，和声对齐与编曲三个维度的打分槽位。播放顺序对每位听者完全随机，文件名均为随机字符串，听者不知模型对应关系，仅管理员掌握映射，从而保证评分不受模型偏好干扰。

#### 冻结边界与课程设置

冻结边界清晰，CLaMP3 编码器与 MuCodec 编解码全程冻结，仅 LLaMA 主干可训练，前缀长度固定为 2，对应一个文本前缀与一个参考音频前缀。第一阶段裁 40.96 s 片段，第二阶段裁 163.84 s 全曲上下文，优化器为 AdamW，极小量为 0.00000001，权重衰减为 0.01，学习率为 0.00001 带余弦衰减与 10,000 步预热，精度为 bf16 混合，梯度裁剪为 1.0，单卡批量为 2 累积 4 步，共用 8 张 80G 的 A800，第一阶段 150,000 步，第二阶段 40,000 步。

### 主观听感与零样本泛化证明了什么代价

评测在 Suno70k 学术集与 IHP 真实集上进行，各留 1,000 样本做测试，短片段取首段主歌前 10 秒，长曲为大于 4 分钟的整曲，所有对照在统一语料上复现并匹配核心输入，参考音频均用分离后的伴奏，缺失歌词由 Qwen3-ASR 补齐。指标方向为 FAD 越低越好，起始点 F1，HPCP 相似度，连贯性，CLaMP，音乐性与记忆度越高越好，实时系数越低越好，且均为端到端含编码解码的墙钟时间除以音频时长，在单张 40 GB 的 A100 上测得。

#### 频谱细节与主观听感

为直观对比不同建模形式在长曲上的保真与结构差异，建议先纵览 5 条频谱的整体能量分布，再聚焦中高频纹理的清晰度与长时空白段的出现位置。下段先说明各子图的模型条件，随后解释离散掩码扩散为何更接近真实，横轴为 0 秒至 40 秒，纵轴为频率，色标为能量，条件相同而建模形式不同。

[![原论文 Figure 4：Spectrogram comparison of modeling formulations for long-form accompaniment generation](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-4.png)

*论文图 4：长曲频谱对比，含真实与四种建模形式及弱监督缺失的影响（原论文 Figure 4）。*

子图 (a) 为真实伴奏，谐波密集且高低频延续不断，子图 (b) 为本文离散掩码扩散，在复杂和声区与 (a) 最接近，横向条纹与竖向瞬态均得以保留。子图 (c) 为连续隐扩散，整体发糊并出现多处竖向间隙，乐器清晰度下降。子图 (d) 为离散自回归，约 2 秒后 3 kHz 至 6 kHz 出现大面积空白，仅低频残留，反映长程漂移，子图 (e) 为去掉替换检测的本文模型，在 9 秒至 24 秒出现大面积空白，说明弱锚定区缺逐码监督时会生成稀疏伴奏。

主观听感采用双盲平均意见分，共 20 首主流风格样本，17 位听者含 7 位专业与 10 位业余，从音频质量，音乐对齐与配器自然度三维按 5 分制打分，下表展示三系统在代表性全条件下的均值与 95% 置信区间。

| Method | AQ | MA | ON | Overall |
| --- | --- | --- | --- | --- |
| ACE-Step-3.7B | 2.217 ± 0.185 | 2.283 ± 0.198 | 2.017 ± 0.175 | 2.172 ± 0.155 |
| SongEcho-3.6B | 2.908 ± 0.172 | 3.354 ± 0.187 | 3.400 ± 0.169 | 3.221 ± 0.153 |
| LaDA-Band-3.0B | 3.338 ± 0.184 | 3.367 ± 0.187 | 3.483 ± 0.179 | 3.396 ± 0.154 |

该精简表共 4 行 5 列，首行为方法，音频质量，音乐对齐，配器自然度与总体四列指标名。LaDA-Band-3.0B 在三维与总体上分别为 3.338 ± 0.184，3.367 ± 0.187，3.483 ± 0.179，3.396 ± 0.154，在展示的三行同列中数值最高。SongEcho-3.6B 为 2.908 ± 0.172，3.354 ± 0.187，3.400 ± 0.169，3.221 ± 0.153，ACE-Step-3.7B 最低，但 LaDA-Band 与 SongEcho 在音频质量与对齐上均有失效案例且差距不大，爵士与放克等自由风格是主要失效来源。

### 去掉离散双轨与课程后哪项指标最先恶化

消融在 Suno70k 上替换核心组件与课程，观察起始点 F1 越高越好，FAD 越低越好，CLaMP 越高越好三列的变化，以隔离离散码，非自回归，双轨与替换检测各自的贡献，并核对采样调度与步数的代价。总体列为各样本各评分的算术平均，非按风格宏平均，失败风格占比的分母为 56 个低分样本，而非全部参考词数。

#### 核心组件隔离效果

下表共 7 行 3 列，首行为起始点 F1，FAD 与 CLaMP 三列指标名，后 6 行分别为完整模型与 5 种去掉或替换设置，可直接对比同一指标在不同行上的升降，无需跨表比较。

| Setting Onset | F1 FAD | CLaMP |
| --- | --- | --- |
| Full LaDA-Band 82.0 | 22.70 | 14.83 |
| w/o Stage 2 (Stage 1 only) 78.4 | 25.87 | 11.86 |
| w/o Discrete (Cont. latents) 71.4 | 38.65 | 10.20 |
| w/o NAR (AR decoding) 14.2 | 26.1 | 2.12 |
| w/o Dual-track (Single-stream) 28.7 | 29.35 | 4.55 |
| w/o RTD Loss 76.5 | 25.21 | 16.71 |

完整 LaDA-Band 为 82.0，22.70，14.83。去掉第二阶段长曲训练降至 78.4，25.87，11.86。改用连续隐空间降至 71.4，38.65，10.20。改用自回归解码则起始点 F1 崩至 14.2，CLaMP 仅 2.12，FAD 为 26.1。单流前缀降至 28.7，29.35，4.55。去掉替换检测为 76.5，25.21，16.71，其中 CLaMP 反而高于完整版，是唯一未胜出项，说明该损失主要改善弱锚定区密度而非风格对齐分数。即使去掉替换检测与第二阶段，离散掩码扩散仍优于连续隐对照，体现建模形式本身的优势。

#### 采样调度与步数权衡

下表对比余弦，线性与幂次 3 种重掩码进度在盲听子集上的生成实时系数与 SongEval 总分，可判断哪种进度在相同步数下兼顾效率与质量，生成口径仅计生成段，不含编解码全系统。

| Schedule | Generation RTF | SongEval Overall |
| --- | --- | --- |
| cosine | 0.3180 | 4.2303 |
| linear | 0.3214 | 4.1548 |
| power | 0.3221 | 4.2030 |

该精简表共 4 行 3 列，首行为调度，生成实时系数与 SongEval 总分。余弦为 0.3180，4.2303，线性为 0.3214，4.1548，幂次为 0.3221，4.2030。余弦在展示的三行中生成实时系数最低且总分最高，线性总分最低，幂次居中。附录指出 20 步前后效率质量权衡最佳，80 步附近总分达峰值 4.262 后波动甚至下滑，说明增加步数单调增加开销但不单调提升质量。

为看清步数增加带来的双轴走势，建议先看红色方形折线的生成实时系数如何随采样步数单调爬升，再看蓝色圆形折线的 SongEval 总分如何在 40 步与 80 步附近起伏并在 140 步附近急跌。下段结合双纵轴与盲听数据条件解释极值位置，避免把生成口径与端到端口径混比。

[![原论文 Figure 7：Effect of sampling steps on generation RTF and SongEval overall under the cosine schedule.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/59d852c82b9c/figure-7.png)

*论文图 7：余弦进度下采样步数对生成实时系数与听感总分的双轴影响（原论文 Figure 7）。*

在余弦进度与盲听数据条件下，横轴为 20 至 180 的采样步数，左轴蓝色为 SongEval 总分，右轴红色为生成实时系数。红色折线从 20 步附近最低点一路上升至 180 步附近最高点，单调性明显。蓝色折线在 40 步与 80 步附近形成两个高点，在 60 步附近回落，在 120 步前保持高位后在 140 步附近急跌至全程最低，再于 160 步回升，表明更多迭代不保证更好听感，工程选型需在质量峰值与实时性之间折中。

### 上游误差与风格盲区限制了哪些复现前提

#### 上游依赖与控制边界

当前性能仍受上游流程制约，BSRNN 分离误差与 MuCodec 编解码失真会向伴奏传播，CLaMP3 与 MuCodec 在训练中保持冻结，仅 LLaMA 主干参与更新，因此音质上限与时间对齐精度都与前端质量绑定。模型仅提供弱全局风格控制，前缀长度为 2，只携带风格，配器倾向与参考偏置，缺乏乐器级精细编辑能力，编曲演进主要依靠持续可见的人声轨与全序列双向去噪实现，控制粒度天然受限。

在风格适应上，律动紧密与和声浓厚的自由风格仍具挑战，爵士与放克类材料对节奏控制，伴奏互动密度与和声色彩要求更高，现有弱全局条件难以刻画细粒度配器变化。后续工作考虑引入交叉注意力编辑指令等更丰富的条件，以在保持端到端直接生成的同时补足细粒度可控性，这与当前弱全局条件下的直接生成目标互补，而非替代现有流程。

#### 失败分布与规模观察

56 个平均意见分（MOS）低于 3.0 分的失败案例中，放克爵士布鲁斯占 40 个约 71%，灵魂乐占 8 个约 14%，流行抒情占 5 个约 9%，摇滚金属占 3 个约 5%，合计因舍入为 99%。分布表明常规流行伴奏模式相对易处理，律动紧密与和声浓厚的风格明显更难，本任务不涉及说话人分离，无需标注谁在何时说话，难点集中在节奏与和声的细腻配合。

规模扩展的初步观察显示，在现有数据与预算下把主干从 1B 增至 3B 未在自动指标上带来单调提升，非正式试听仅感到配器稍丰富，伴奏质感稍饱满，差异更多体现在编曲丰富度而非客观分数。说明参数量本身不是当前瓶颈，数据质量，长曲优化与训练预算更关键，未来需更系统的规模与预算联合研究，才能释放更大主干的潜力。

#### 采样开销与复现前提

采样调度上余弦进度表现最好，生成段实时系数为 0.3180，SongEval 总分为 4.2303 分，线性进度为 0.3214 与 4.1548 分，幂次进度为 0.3221 与 4.2030 分。步数增至 180 步时开销单调上升，而质量在 80 步附近达峰约 4.262 分后波动，20 步附近效率质量权衡更佳，更多步数并不必然带来持续增益，实际部署需在延迟与听感之间折中。

通用翻唱系统不直接适配本任务，给 40 秒人声却生成 3 分 31 秒与 3 分 56 秒的整曲，需手工裁剪重排才能对齐原声，凸显端到端时间结构对齐的价值。效率上端到端实时系数为 0.12，低于连续隐对照并避免自回归整曲显存溢出，但附录生成段实时系数以 0.3180 起测，两者口径不同，前者含编码解码全系统，后者仅计生成段，不可直接混比。

数据侧的筛选与增强同样影响复现，流程先区分歌曲与语音并丢弃语音主导内容，再以 SongEval 多维评价过滤低质量音频，保留大于或等于 3.5 分的歌曲并并行抽取文本标注，音轨分离与结构切分。约两成标注数据经变速与变调增强，训练中伴奏与参考流还接受低频衰减与中高频提升的频谱均衡，以模拟真实音色差异，人声流则保持不变。

复现前提上，论文给出的代码仓库已公开，说明文档覆盖安装，推理与微调，自有专业库需联系作者或经演示站申请，模型权重尚无法确认公开可用。训练需统一语料与分离文本标注流程，复现时应按冻结 CLaMP3 与 MuCodec，仅训练 LLaMA 主干的边界执行，并保留 SongEval 大于或等于 3.5 分保留的筛选动作，音频样例随仓库发布，可对照试听而不编造听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频重采样至 48 kHz，MuCodec 前端以 25 Hz 输出单流离散码，码本为 1 × 16384，约 0.35 kbps，另设 16384 为掩码与 16385 为填充，训练裁 40.96 s 与 163.84 s 片段并取 20.48 s 无重叠参考，参考转单声道，前缀长为 2，推理经冻结流匹配解码器回波形
- **训练与评测数据**：约 100000 小时歌曲数据做首阶段训练，Suno70k 与自有专业库约 140000 样本约 10000 小时做第二阶段精调，各留 1000 样本测试，自有库含棚录与用户清唱，文本由 Qwen2.5-Audio 标注，分离用 BSRNN，结构用 SongFormer，SongEval 大于或等于 3.5 分保留，小于 3.5 分丢弃
- **算力与训练耗时**：训练用 8 张 80G 的 A800，第一阶段 150000 步，第二阶段 40000 步，精度为 bf16 混合，推理在单张 40 GB 的 A100 上端到端计时，含编码与解码
- **核心超参数与配置**：优化器为 AdamW，极小量为 0.00000001，权重衰减为 0.01，学习率为 0.00001 带余弦衰减与 10000 步预热，梯度裁剪为 1.0，单卡批量为 2 累积 4 步，替换检测权重为 0.2，推理 60 步，top-k 为 100，top-p 为 0.9，温度为 1.0，掩码温度为 10.5
- **推理速度与部署开销**：端到端实时系数为 0.12，低于连续隐对照并避免自回归整曲显存溢出，余弦进度生成段实时系数为 0.3180，线性为 0.3214，幂次为 0.3221，步数增至 180 步时开销单调上升而质量在 80 步附近达峰后波动
- **开源产物与协议状态**：论文给出的代码仓库已公开，说明文档覆盖安装，推理与微调，自有专业库需联系作者或经演示站申请，模型权重尚无法确认公开可用
- **附录与补充材料要点**：所见附录含五阶段筛选流程图，主观双盲设计与评分区，基线结构与复现协议，实时系数定义，采样调度与步数消融，规模扩展初步观察，失败风格分布与通用翻唱不适配示例

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Suno70k 长曲全曲全条件下 LaDA-Band 的 FAD 为 22.70 大幅低于 SongEcho 的 45.90 且 Onset F1 达 82.0 高于 67.0 的扎实领先优势。

- 核心优势：直接消融显示去掉非自回归后 Onset F1 从 82.0 骤降至 14.2 且去掉双轨后降至 28.7 的有力因果支撑。

- 核心优势：17 位听众 20 样本双盲 MOS 总体 3.396±0.154 高于 ACE-Step 的 3.221±0.153 且与 SongEval 代理方向一致。

- 主要短板：表格内端到端 RTF 为 0.26 而正文另写 0.12 且附录 Generation RTF 为 0.3180 口径不一致未解释，若计入 ACE-Step 疑似 0.07 则效率非最优。

- 主要短板：去掉替换检测后 CLaMP 回升至 16.71 高于完整模型的 14.83，构成与声称方向相反的并列反例需如实并列。

- 主要短板：频衡增强概率正文写 0.5 而附录写 0.7 且 LLaMA 版本 3.1 与 3.2 表述不一，零样本与 MOS 表存在标签错位致部分数值无法可靠归属。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
