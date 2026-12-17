---
title: "SpeechForcing: Streaming Co-Speech Motion Generation for Humanoid Robots"
date: 2026-12-16
draft: false
tags: [语音驱动手势生成, 扩散模型, 语音, 流式处理]
categories: [论文速递]
description: "窗口式生成难以因果流式执行，SpeechForcing 以两阶段机器人原生潜变量与扩散强迫实现任意长合成，在说话人内以相对次优基线下降 53.3% 的分布距离与 0.807 的节拍一致性占优并以零跌倒可执行，代价是冷启动与尾延迟及对 G1 具身的依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21790"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "流式语音如何直接驱动人形机器人连续动作"
paper_digest_original_title: "SpeechForcing: Streaming Co-Speech Motion Generation for Humanoid Robots"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21790v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21790v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21790v1.pdf"
paper_digest_version_manifest_sha256: "95bd3054bc3b12d4107ccdde4d5845c1d430efffa10d2c56cbee5a6b26e3b8e6"
paper_digest_primary_task: "语音驱动手势生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "窗口式生成难以因果流式执行，SpeechForcing 以两阶段机器人原生潜变量与扩散强迫实现任意长合成，在说话人内以相对次优基线下降 53.3% 的分布距离与 0.807 的节拍一致性占优并以零跌倒可执行，代价是冷启动与尾延迟及对 G1 具身的依赖。"
paper_digest_reader_sections: [{"heading":"连续语音驱动人形机器人为何需要因果流式建模","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段因果流程与移动去噪视界总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"223 维机器人原生表示与因果动作变分自编码器","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"扩散强迫训练的目标、历史扰动与在线推理执行","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"说话人内与多说话人评测中的质量、同步与可执行性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"采样步数、特征维度与引导方式的取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University"],"name":"Chengqun Yang"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Fulong Liu"},{"affiliations":["Zhongguancun Academy, Beijing"],"name":"Liang Xu"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Tengjie Zhu"},{"affiliations":["ZTE"],"name":"Xuefeng Lu"},{"affiliations":["ZTE"],"name":"Fei Shi"},{"affiliations":["ZTE"],"name":"Siyuan Fan"},{"affiliations":["ZTE"],"name":"Weijie Dong"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Yao Mu"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Yichao Yan"}]
paper_digest_abstract_sha256: "23da9e9536b148b18d38862e5a99e7ae7efded92d3a56c7f4a0b806f94c980cd"
paper_digest_sidecars: {"citation.bib":{"sha256":"583c2031adb3e1d47a7f69c92ac4cc73ebf8199671bc436a9c9cf04569ac35d5","url":"/audio-research-portal/client/papers/2026-12-16/2612-21790/citation.bib"},"citation.json":{"sha256":"2102e59ae9359ca7c7054cfff00d88ed953616b7b2b34d2c7fefbb2b32384987","url":"/audio-research-portal/client/papers/2026-12-16/2612-21790/citation.json"},"citation.ris":{"sha256":"1ed5c4b492e44f979f35914efe6297e5ee1a6c8a8bd025622fe192f9764290b0","url":"/audio-research-portal/client/papers/2026-12-16/2612-21790/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"571814f4d7754ffbcd5723912085bbc316f8604069392c94cb5c1b2832c362df","url":"/audio-research-portal/client/papers/2026-12-16/2612-21790/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b50608f53ff0027010ddf240f8e7f7e63493b10e7ca0185ba2b647346655629c"
paper_digest_api_reader_plan_sha256: "bb8065b856ee7e91127365626ca8d380c40b4a9c7d4c4884fafeba23a46c963b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6f9d58a96ed6f2dfaa39ae22ece3712d9bd1420b662cc072a03a697f67a9273d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "21336deb9cf6c30f92dbcf40f054b533a3d8e7c8e2d3f41990194ffa34a63a72"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3062e3597e4f6c89ed46388d8f913d33eac1f1ae5610a4968ec48a3bf38f23b5"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "87ddd8510297479eb0dd632a297d69329667e561767f39dc0100fa88f2b37ded"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 流式语音如何直接驱动人形机器人连续动作

> 英文题目：*[SpeechForcing: Streaming Co-Speech Motion Generation for Humanoid Robots](https://arxiv.org/abs/2612.21790v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 7.2/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 1.5/10 | 可复现 5.8/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Chengqun Yang：Shanghai Jiao Tong University
- Fulong Liu：Shanghai Jiao Tong University
- Liang Xu：Zhongguancun Academy, Beijing
- Tengjie Zhu：Shanghai Jiao Tong University
- Xuefeng Lu：ZTE
- Fei Shi：ZTE
- Siyuan Fan：ZTE
- Weijie Dong：ZTE
- Yao Mu：Shanghai Jiao Tong University
- Yichao Yan：Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 本文研究流式共语音动作生成，输入为持续到达的语音流，输出为可在 Unitree G1 上直接执行的全身运动参考序列，每帧参考包含根位置、根四元数与 29 个关节角。物理人形要求输出严格符合自身构型并以低延迟连续执行，同时在长时交互中保持语义对应与时间连贯。现有数字人路线以人体运动学参数建模，再经重定向映射到机器人关节，易损失表现力或违反物理约束。已有人形路线多为固定长度片段或迭代式生成，依赖重叠窗口、重复处理历史或拼接独立片段，既需等待完整音频窗口带来启动延迟，又因重复再生过去帧产生冗余计算与累积不连贯，导致长序列抖动。

**核心思路与方法架构：** 与窗口式基线相比，本文保留语音驱动全身手势目标，增量是将重定向移到数据准备阶段并以因果序列延拓替代窗口独立生成。在数据流层面，48 kHz 立体声音频经冻结的 OpenMOSS 音频分词器变为 12.5 Hz 的 16 路离散码流并聚合成条件特征，对齐到 30 Hz 运动潜变量时间戳。同一时段机器人运动先表为 223 维特征，再经因果运动变分自编码器压缩为 4 维潜变量，压缩因子为 4，首潜变量解 1 帧、后续每潜变量解 4 帧。第一阶段训练变分自编码器，第二阶段冻结变分自编码器与音频分词器，仅训练 8 层扩散强迫变换器，其运动自注意力限于已暴露前缀内双向交互，语音交叉注意力限于对齐时刻前的 45 个历史 token。推理时移动去噪视界按位置相关噪声逐步提交干净潜变量，已提交历史保持不变，仅精炼未提交延续，经因果解码与积分恢复世界坐标后以 50 Hz 重采样送入 SONIC 跟踪策略与 500 Hz PD 环执行，从而不再生过去帧并支持任意长度。

**关键实验与核心代价：** 在 BEAT2 英语 Speaker-2 测试集同一重定向评估管线下，分布保真指标 FGD 越低越好，单位为 10-2，SpeechForcing 为 8.902，SynTalker 为 19.068，前者低于后者，原文报告相对降幅为 53.3%。在同一划分节拍一致性 BC 越高越好上，SpeechForcing 为 0.807，GestureLSM 为 0.811，前者低于后者居第二。在同一划分多样性接近度 L1Div 越接近真值越好，真值为 6.448上，SpeechForcing 为 8.299，SemTalk 为 7.106，前者距真值更远。消融显示 10 步采样 FGD 为 8.902，5 步为 11.730，前者低于后者，而 100 步为 11.695 且单帧延迟达 231.17 ms，未带来质量收益。流式实测在 RTX 4090 上首帧运动平均需 440.9 ms，后续平均更新需 102.2 ms，95 分位为 181.9 ms，133.3 ms 期限内命中率为 77.4%，实时因子为 0.769 且峰值显存为 1.04 GB。本文未提供人工主观 MOS 打分，仅用 FGD、BC、L1Div 与跟踪误差等客观代理指标。

**适用边界与深读导览：** 上述结论成立前提是 BEAT2 英语重定向数据、G1 单一构型、30 Hz 运动与 12.5 Hz 音频 token 对齐，以及同一冻结 FGD 评估器与 SONIC 跟踪器配置。未覆盖场景包括其他人形构型、强噪声与远场拾音、长时漂移与闭环扰动下的安全性，项目页可对照仿真与真机同序列快照及在线打断示例理解连续执行现象。值得深读的线索是位置相关噪声与扰动历史如何让训练期随机前沿泛化到推理期顺序提交，以及 223 维表示与历史引导尺度怎样在保真、多样与延迟之间取舍。

## 🔗 开源与复现资源

- 演示资源：<https://rex0191.github.io/SpeechForcing/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 连续语音驱动人形机器人为何需要因果流式建模

人形机器人要把连续到达的语音转成可执行的全身动作，输入是随时间逐渐可用的语音前缀，输出是给全身跟踪用的关节参考序列，每一帧包含根位置、根朝向四元数与 29 个关节角。数字人常用的骨骼参数不能直接驱动 Unitree G1 这类具身硬件，形态差异带来的重定向会损失表现力或违反物理约束。物理执行还要求严格符合机器人构型并保持低延迟，才能在长时间互动中维持语义对应与时间连贯。

为了看清输入输出与应用形态，可先对照示意。左侧顶部为流式语音波形，下方为三个不同时刻的 G1 生成姿态，标注为长期协同语音动作。右侧上方标注实时流与任意长度，中部为与人交互，下方为讲台后的机器人演讲者，箭头标示应用方向。

![原论文 Figure 1：SpeechForcing enables real-time co-speech motion generation for humanoid robots, supporting…](/audio-research-portal/images/papers/2612.21790/figure-1-b68ab83612bfd8a5.png)

*论文图 1：流式语音输入驱动长期协同动作并支撑互动与演讲两种应用（原论文 Figure 1）。*

该示意把因果流式的需求具象化。左侧波形连续不断，下方姿态从右手前伸过渡到双手收拢再到单手抬起，说明动作随语音推进而延展。右侧把实时性与任意长度并列为前提，两种应用都要求在只有语音前缀时即时给出动作，且已提交的动作不可改写。这正是窗口式方法难以满足的起点，也对应后文对启动延迟与时间不一致的分析。

现有做法多按固定长度窗口生成，再用重叠推理与拼接延长序列，重复处理历史带来冗余计算并累积时间不一致，首个窗口未集齐前无法出动作，启动延迟限制响应。因果的判定只看在线更新时是否仅用可用语音前缀且不改写已提交轨迹，吞吐量高并不等同于因果。评测沿用 BEAT2 英语子集，包含 25 位说话人，其中女性 12 位与男性 13 位，平均时长为 65.66 秒。主协议取英语说话人 2 的录音，该说话人在标注中为 Scott，扩展分析取全部英语的 265 条测试录音，两者分开评测。

### 两阶段因果流程与移动去噪视界总览

SpeechForcing 把重定向移到数据准备，用 GMR 结合逆运动学优化把人类协同语音动作离线转成 G1 关节轨迹，让生成模型直接学习机器人动作分布。动作以 30 Hz 采样，机器人原生特征结合关节构型、局部身体几何与时间增量，共 223 维。第一阶段训练因果动作变分自编码器，学习紧凑的机器人原生潜变量并支持增量解码。第二阶段冻结该自编码器与语音切分器，只训练语音条件扩散强迫变换器。推理时移动去噪视界逐步提交干净潜变量，再解码为动作参考交给全身控制器连续执行。

对照总览可追踪三栏的数据流。左栏为变分自编码器训练，中栏为生成器训练，右栏为流式人形动作生成。每栏顶部为不同姿态的 G1 序列，中部为因果编码器、潜变量方块与解码器，底部为重建或跟踪。注意火焰与雪花标记、噪声水平箭头与注意力类型标注，它们区分了冻结与更新的边界。

![原论文 Figure 2：Overview of SpeechForcing.](/audio-research-portal/images/papers/2612.21790/figure-2-8892014c29f2cdba.png)

*论文图 2：两阶段训练与流式推理总览，左侧学习紧凑潜变量，中部冻结编码器训练生成器，右侧逐步提交干净动作并驱动真机（原论文 Figure 2）。*

总览从左至右分为三栏，底部依次标示变分自编码器训练、生成器训练与流式人形动作生成。左栏上下各有四个不同姿态的人形序列，中部为因果编码器、潜变量方块与因果解码器，编码器与解码器旁标有火焰标记表示可训练。中栏顶部噪声水平箭头由浅蓝向深蓝渐变，中部为含均方根归一化与旋转位置编码、自注意力与因果交叉注意力的变换器模块，底部输出速度目标。右栏顶部为麦克风波形与语音切分器，右下绿色背景中为连续运动的真机快照。

因果体现在三处约束。运动自注意力只在已暴露前缀内双向作用，语音交叉注意力限定在每个潜变量对齐时刻之前的有限历史，已提交的运动保持不变。训练时随机采样全局进度以移动去噪前沿，推理时按步推进并顺序释放潜变量，两者共享噪声表、速度参数化与前缀可见性。在固定对齐音频码与初始噪声下，离线采样与增量发射给出一致的潜变量轨迹，该等价性适用于移动视界采样器。

### 223 维机器人原生表示与因果动作变分自编码器

机器人原生特征把关节构型、局部几何与时间增量拼在一起。根水平增量占 2 维，朝向增量经连续 6 维旋转表示占 6 维，朝向归一化后的身体位置为 30×3 占 90 维，其帧间增量再占 90 维，去朝向后的根倾斜占 6 维，关节位置占 29 维，合计为 223 维。投影选择水平分量，四元数乘法处理朝向组合，旋转矩阵实现朝向归一化。该设计去掉绝对水平位移与整体朝向，保留高度、局部几何与关节构型，显式增量把帧间变化暴露给学习目标。

教学例子，1 秒输入的端到端张量流。取 1 秒 48 kHz 立体声音频，经冻结的 MOSS 切分器以 12.5 Hz 输出约 12 至 13 个时刻的 16 路码本索引，每路码表大小为 1024，嵌入聚合后投影为条件特征并按 30 Hz 动作时间戳对齐。对应 1 秒 30 Hz 动作共 30 帧 223 维特征，因果编码器以 160 与 512 的宽度压缩，时间因子为 \(R=4\)。目标帧数为整数时，所需潜变量数为 1 加目标帧数减 1 除以 4 上取整，30 帧对应 9 个 4 维向量。第一个潜变量解一帧，其后每个解 4 帧，共解 33 帧再裁去多余 3 帧。

第一阶段编码器与解码器由因果卷积与残差块构成，把归一化特征映射为高斯后验，潜变量为连续 4 维，首帧约定下首个潜变量解一帧。重建损失只覆盖有效帧，特征项在六个归一化块内先算掩蔽平滑绝对误差再块间等权平均，避免 90 维身体块淹没根与关节。具身项监督根位姿、关节与连杆位置、时间导数及显式身体特征与可微正运动学的一致性，同时约束几何与演化。权重取 \(\lambda_{rec}=0.5\) 与 \(\lambda_{KL}=10^{-5}\)，训练 30,000 步后冻结指数滑动平均参数，以后验均值作为生成器的确定性目标，梯度不再流入编码器与解码器。

紧凑潜变量把序列长度缩为约 1/4，降低变换器负担，因果卷积支持用缓存特征增量解码，已提交潜变量可直接延续而不重算。与 OMG 125 维及 KiMoDo 417 维的对照在消融中讨论，三者在同一冻结评估器空间比较，原生空间数值不可直接比较。直接输出广义坐标使生成与跟踪栈衔接，测试时不再做重定向或逆运动学优化，这也是与窗口式做法的重要区别。

增量在完整录音上先算好再裁窗，保持裁剪边界处的连续性。恢复时从世界锚点积分根与朝向，从对应块取高度、倾斜与关节，身体块提供几何监督。首个潜变量解一帧的约定保证了流式启动时只需一个干净潜变量即可出首帧，后续每提交一个潜变量即展开 4 帧，这种拆分汇合点决定了 7.5 Hz 提交与 30 Hz 解码的对应关系，未披露维度已按原文说明保留。

### 扩散强迫训练的目标、历史扰动与在线推理执行

第二阶段在冻结潜空间训练。对有效长度为 \(L_{valid}\) 的序列采样全局进度变量 \(\tau\)，其服从 0 到有效长度除以 \(C\) 的均匀分布，\(C\) 取 5 控制去噪带宽。位置序号从零计数的噪声水平为 1 加序号除以 \(C\) 减 \(\tau\) 再截断到 0 到 1，固定进度时沿序列非递减，\(k_{i}=0\) 为干净历史，0 到 1 之间为活动去噪带，\(k_{i}=1\) 为纯噪未来。采样进度使前沿滑动。暴露前缀长度取有效长度与进度下取整加 1 的较小者，历史起点取暴露长度减 \(C\) 与 0 的较大者，之后及其语音特征均不参与计算。

为适应不完美的生成历史，以 0.5 的概率扰动历史。两种扰动等概出现，一种给历史位置独立采样 0 到 1 的噪声水平，另一种把较早历史全噪化并对最近的至多 5 个历史加随机噪声斜坡，越靠近活动边界保留越多信息，覆盖原有历史噪声水平，作为对实际展开历史的随机近似。加噪输入为 1 减噪声水平乘干净潜变量加噪声水平乘高斯噪声，速度目标为干净潜变量减噪声，方向指向去噪。预测速度记为变换器输出，监督活动区与被扰动历史，两处掩蔽误差先在所选位置与潜维度上分别归一化再按批平均，空历史掩蔽贡献为零。历史权重取 1，音频条件丢弃概率为 0.1，优化完全在冻结潜空间进行。

训练与推理共享噪声表、速度参数化与前缀可见性，区别在于前沿的走法。训练随机采样前沿位置，推理按进度除以 \(N_{d}\) 顺序遍历，\(N_{d}\) 取 10，每单位去噪进度分 10 步。推理时未提交区从高斯噪声出发而非观测未来，双向自注意力在暴露前缀内联合精化未提交延续，之后仍被排除。欧拉更新取噪声下降量为当前与下一步之差的正部，潜变量加上该步长乘预测速度，条件速度只在下降量为正的最远位置及之前缀上计算。当噪声水平为 0 时该潜变量被提交并固定，后续只精化延续而不改写已发射动作。初次去噪后约每两步释放一个新潜变量，这区分了训练时间的前向加噪与推理时的逆向采样。

已提交潜变量用缓存的因果卷积特征增量解码，首个解一帧，其后每个解 4 帧。目标帧数为整数时生成相应潜变量并裁去多余帧。去归一化后从初始世界锚点积分水平位移与朝向，从对应块恢复高度、倾斜与关节。轨迹重采样到 50 Hz，根位移与关节角用线性插值，根朝向用球面插值。动作编码器把滑动窗口内的参考关节与估计速度嵌为动作标记，结合本体感知在 50 Hz 输出 29 维关节动作，经默认角、动作缩放与硬件索引映射为目标角，再经 500 Hz 比例微分回路跟踪。语音边界处用短插值过渡到兜底姿态，并打开关节、速度与平台安全限制。

### 说话人内与多说话人评测中的质量、同步与可执行性

#### 评测协议与公平性前提

评测用 BEAT2 英语子集，主协议取英语说话人 2 的录音，扩展取全部英语的 265 条测试录音，其中带标记版本只覆盖其中 249 条，分母不同不可直接比最优。运动质量用 FGD↓，单位为 ×10−2，越小越好。同步用 BC↑，采用训练集标定的 G1 速度归一化与 7 个代表性上身连杆，两端各去 60 帧，越大越好。多样性用 L1Div→，对每条录音先求时间均值再算世界系 G1 正运动学身体位置的绝对误差，含根轨迹变化，越接近真值越好。多说话人追加平均关节位置误差、速度误差、加速度误差、跌倒率与关节限位率，后两者为百分比，越小越好。说话人内与多说话人的评估器各自训练，特征空间不同，数值从不平均或跨表比较。因果标记只看在线更新是否仅用可用语音前缀且不改写已提交输出，实时吞吐高不算因果。

| Method | Causal | FGD↓(×10−2) | BC↑ | L1Div→ |
| --- | --- | --- | --- | --- |
| GT | – | – | 0.686 | 6.448 |

原文完整 Table II（本精简表未列出）只在此呈现真值行，真值 BC 为 0.686，L1Div 为 6.448，不参与方法排序，仅用于标定量纲与理想位置。正文依据连续叙述报告，在 Speaker-2 主表中 SpeechForcing 取得最低 FGD，相对次优基线 SynTalker 下降 53.3%，并以 0.807 取得该主表次高 BC（低于 GestureLSM 的 0.811）；表示管线消融中 OMG 125-D 的 BC 0.813 属于另一评估对象，不参与主表排名，分布与同步仍双优。反例是单项高不代表整体可用，评估器分范围训练决定了跨表数值不可比，因此不能据此精简表判定全表最优，也不能把说话人内数值直接套用于多说话人。

#### 单说话人与多说话人对照

下表转入多说话人对照，行覆盖真值与已有方法及 SpeechForcing，列在前表基础上增加平均关节位置误差、速度误差、加速度误差、跌倒率与关节限位违反率，后两者为百分比。真值在生成侧为 0.645 与 3.198，在跟踪侧为 23.10、1.47、0.80、0.00 与 0.7，构成安全与精度的起点。基线中包含非因果方法与因果的 MIBURI，便于在同一量纲下看分布、同步与多样性，MIBURI 带标记版本仅 249 条需注意分母差异。

| Method | Causal | Motion Generation FGD↓(×10−2) | Motion Generation BC↑ | L1Div→ | MPJPE (mm)↓ | Humanoid Tracking Evel(mm/frame) ↓ | Humanoid Tracking Eacc(mm/frame2) ↓ | Fall (%)↓ | J-Limit (%)↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GT | – | – | 0.645 | 3.198 | 23.10 | 1.47 | 0.80 | 0.00 | 0.7 |

原文完整 Table III（本精简表未列出）只在此呈现真值行，完整比较依据正文连续叙述。在完整覆盖 265 条的方案中，SpeechForcing 的 BC 最高，StreamTalk 的 FGD 最低但 BC 仅 0.684。跟踪侧 SpeechForcing 取得次低平均关节位置误差且跌倒率与关节限位违反率均为 0.00%，无需额外重定向与逆运动学优化仍可安全跟踪。对照下，RAG 手势的加速度误差最低为 0.45，但跌倒 0.38% 且限位违反 2.64%，GestureLSM 取得最低平均关节位置误差 24.04 与速度误差 1.12 且零失败，StreamTalk 平均关节位置误差为 26.36 且零失败。该表说明无额外优化仍可安全跟踪，但不能据精简表判定各列最优，L1Div 须按距真值距离排序，上升未必更好。

#### 仿真与真机同步执行

下图为在线流式生成与真机部署的同步快照，上排为仿真，下排为真机，底行为流式语音时间线，可对照打断前后的连续性。六列快照从左到右展示动作延展，时间线两端标为静音，中段先为蓝色语音条，在用户打断箭头后转为红色语音条，表明系统在静音、说话与被打断间连续出动作。

![原论文 Figure 3：Online streaming generation and physical deployment.](/audio-research-portal/images/papers/2612.21790/figure-3-9275244a8e6766fe.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 3）

*论文图 3：仿真与真机同步快照及含用户打断的流式语音时间线（原论文 Figure 3）。*

六列快照中仿真与真机姿态一一对应，双臂从下垂到张开再到收拢，躯干保持直立，验证生成参考可直接执行。底行时间线中蓝色段为被打断前的原始流式语音，红色段为用户打断后新到达的语音，箭头标示打断时刻，打断后动作延续而非重算历史。两端静音时动作收敛，说明已提交历史固定而未提交延续随新前缀精化，红色段的持续也对应不改写已发射动作的因果执行。谁在何时说话可据颜色区分，蓝色为被打断的原说话流，红色为打断用户的新语音流。

### 采样步数、特征维度与引导方式的取舍

流式配置与耗时在 RTX 4090 上实测。音频切分到达后不再增加前瞻，标称 0 ms，采集间隔为 80 ms，切分组速率为 12.5 Hz，潜变量提交速率为 7.5 Hz，解码帧率为 30 Hz。首次出动作平均需 440.9 ms，后续更新平均 102.2 ms，95 分位为 181.9 ms，截止 133.3 ms 的命中率为 77.4%，实时系数为 0.769，峰值显存为 1.04 GB。下表完整列出这些测量。

| Measurement | Value |
| --- | --- |
| Additional post-token look-ahead | 0 ms |
| Audio acquisition interval | 80 ms |
| Nominal audio-token group rate | 12.5 Hz |
| Target motion-latent commit rate | 7.5 Hz |
| Nominal decoded motion frame rate | 30 Hz |
| Mean time to first motion | 440.9 ms |
| Mean / P95 update latency | 102.2 / 181.9 ms |
| Update deadline-hit rate (133.3 ms) | 77.4% |
| Real-time factor | 0.769 |
| Peak allocated GPU memory | 1.04 GB |

0 ms 前瞻意味着因果零前瞻合成，80 ms 对应 12.5 Hz 的切分节拍，7.5 Hz 提交与 30 Hz 解码对应每潜变量约 4 帧的展开。440.9 ms 为冷启动代价，102.2 ms 均值低于 133.3 ms 截止而 181.9 ms 尾部超出，77.4% 命中说明多数更新达标但约两成需优化，0.769 表示快于实时，1.04 GB 说明单卡可跑。代价在尾延迟与状态缓存，结论部分将此列为未来工作。该表为实测配置，不能据此推出质量最优，质量需结合分布与同步指标判断。

消融分三组对照。采样预算取 5 步、10 步与 100 步，引导对比音频条件引导与历史引导在 1.0 至 5.0 的扫描，表示对比 223 维、OMG 125 维与 KiMoDo 417 维。引导变体复用同一训练权重与固定测试种子，表示变体需各自重训变分自编码器与生成器，但统一投影到同一冻结评估器空间，原生空间数值不可直接比较。历史引导与音频引导在当前采样器中为二选一而非叠加。下图为引导强度扫描，上子图为 FGD，下子图为 L1Div，红色为音频引导，蓝色为历史引导。

![原论文 Figure 4：Guidance-scale sensitivity for audio CFG and history-based CFG.](/audio-research-portal/images/papers/2612.21790/figure-4-9275244a8e6766fe.png)

> **图片来源：** 原论文 PDF 第 7 页（含图 4）

*论文图 4：音频引导与历史引导随强度变化的分布距离与多样性趋势（原论文 Figure 4）。*

上子图中蓝色曲线在整个扫描范围内始终位于红色下方，历史引导取得更低 FGD，在 2.0 附近达最低，2.5 处保持近最低而下子图 L1Div 比 2.0 更接近真值，因此默认取 2.5 并关闭音频引导，更大强度可进一步压低 L1Div 但抬高 FGD。步数上 10 步 FGD 最低，5 步达 78.20 FPS 但分布稍差，100 步延迟达 231.17 ms 每帧且质量未升。检索与融合的差异在于 StreamTalk 需分段生成、检索关键姿态再精修，SpeechForcing 把语音、历史与未来放在同一因果序列联合预测，不依赖外部姿态库。

### 假设边界、部署代价与复现前提

当前结论仅依赖 G1 具身验证，29 个关节与 29 个非根连杆共 30 个身体位置构成 223 维，换形态需重做离线重定向与变分自编码器。语音切分器冻结在 48 kHz 立体声、16 路码本每路 1024、12.5 Hz，语言只验证英语，未用说话人编号与大语言模型先验。生成与跟踪为开环衔接，短过渡处理静音边界，未验证闭环全身控制下的漂移与抗扰。

人工听测缺失，质量只靠 FGD、BC 与 L1Div，跟踪只靠位置、速度、加速度误差、跌倒率与关节限位率，未报告方差与置信区间，失效案例除跌倒与限位外未细述。效率上 10 步与 2.5 引导在质量与延迟间折中，5 步更快但分布稍差，100 步更慢且无增益。尾延迟 181.9 ms 超过 133.3 ms 截止，约两成更新未命中，需要更好的缓存。不同口音、噪声与长时间演讲的稳定性仍未验证。

训练分两阶段各 30,000 步，编码解码宽度为 160 与 512，潜宽为 4，时间因子为 4，变换器 8 层 1024 维 8 头前馈 2048 维，音频上下文 45 个切分，权重取 0.5、\(10^{-5}\) 与 1，丢弃为 0.1 与 0.5，训练硬件原文未披露，推理在 RTX 4090 上 1.04 GB、实时系数 0.769。演示页当前可用，原文未说明代码库、模型权重与数据脚本的获取方式，也未说明系统是否可直接运行，复现需以公开页实际内容为准。所给材料未见附录。

两阶段分工明确，第一阶段以因果卷积学习紧凑机器人原生潜变量，首个潜变量解出一帧、其后每个潜变量解出 4 帧并支持缓存增量解码。第二阶段冻结变分自编码器与语音切分器，只训练语音条件扩散迫近变换器，以位置相关噪声划分清晰历史、活动去噪带与纯噪声未来，并以扰动历史模拟不完美延续。推理时移动去噪前沿逐个提交清晰潜变量，已提交运动保持不变，新到语音与既有历史共同延续轨迹，再经重采样送全身跟踪器在 Unitree G1 上连续执行。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 48 kHz 立体声，动作 30 Hz，语音切分 12.5 Hz，潜变量提交 7.5 Hz，解码 30 Hz，前瞻 0 ms，首次出动作 440.9 ms，更新均值 102.2 ms，95 分位 181.9 ms，截止 133.3 ms 命中率 77.4%，实时系数 0.769，峰值显存 1.04 GB，重采样 50 Hz 跟踪，比例微分 500 Hz，当噪声水平为 0 时提交并固定
- **训练与评测数据**：训练与评测用 BEAT2 英语子集，含 25 位说话人，其中女性 12 位与男性 13 位，平均时长为 65.66 秒，主协议取英语说话人 2 的录音，扩展取全部英语 265 条测试录音，其中带标记版本覆盖 249 条，动作经 GMR 结合逆运动学优化离线重定向到 Unitree G1，评测对齐到共享时长并向下取整到秒，特征评估器分范围各自训练，跨范围不比较
- **算力与训练耗时**：训练硬件原文未披露，流式实测在 RTX 4090 上进行，峰值显存为 1.04 GB，变分自编码器训练 30,000 步，扩散强迫模型训练 30,000 步，推理单卡可跑
- **核心超参数与配置**：因果变分自编码器编码宽度 160，解码宽度 512，潜宽 4，时间因子 4，重建权重 0.5，散度权重 10 的负 5 次方，历史权重 1，条件丢弃 0.1，历史扰动 0.5，变换器 8 层 1024 维 8 头前馈 2048 维，音频上下文 45 个切分，强迫块 5 潜变量，去噪带宽 5，每单位进度 10 步，历史引导强度 2.5 并关闭音频引导
- **推理速度与部署开销**：10 步配置为默认，5 步达 78.20 FPS，100 步延迟达 231.17 ms 每帧且质量未升，首次出动作 440.9 ms，更新均值 102.2 ms，95 分位 181.9 ms，截止 133.3 ms 命中率 77.4%，实时系数 0.769，峰值显存 1.04 GB，当噪声水平为 0 时提交并固定，已提交不再改写
- **开源产物与协议状态**：演示页已公开并可访问，原文给出项目页地址，原文未说明代码库是否公开，未说明模型权重是否提供下载，未说明系统是否可直接运行，复现需以公开页实际内容为准
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.21790v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Speaker-2 上 FGD 为 8.902 较次优 SynTalker 的 19.068 相对降低 53.3% 且优于因果基线 MIBURI 的 36.080，分布保真优势扎实可核对。

- 核心优势：提出 223 维机器人原生表示、因果 VAE 压缩与位置相关噪声扩散强迫变换器及提交冻结移动视界，实现不重生历史的任意长因果延拓。

- 核心优势：RTX4090 实测附加前视为 0 ms、实时因子为 0.769、峰值显存为 1.04 GB 并在物理 G1 上含在线打断连续执行，具备可核对部署实测。

- 主要短板：BC 为 0.807 落后于 GestureLSM 的 0.811 居第二，L1Div 为 8.299 距真值 6.448 远于 SemTalk，全说话人 FGD 为 8.234 落后于 StreamTalk 的 3.955，优势限于 Speaker-2 划分。

- 主要短板：全文未提供人工主观 MOS 打分，仅用 FGD 与 BC 及 L1Div 与跟踪误差等客观代理指标，且表示管线消融中 OMG 125-D 的 BC 0.813 高于主表 SpeechForcing 的 0.807，仅属另一评估对象，不参与 Speaker-2 主表排名，其 FGD 最差体现代理背离。

- 主要短板：流式实测 133.3 ms 期限命中率仅为 77.4%，95 分位达 181.9 ms 且首帧平均需 440.9 ms，实时性结论限于 RTX4090 测量条件尾延迟待优化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
