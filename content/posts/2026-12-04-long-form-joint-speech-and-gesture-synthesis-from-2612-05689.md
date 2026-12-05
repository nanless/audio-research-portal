---
title: "Long-Form Joint Speech and Gesture Synthesis from Text with Diffusion Forcing"
date: 2026-12-04
draft: false
tags: [文本到语音, 语音驱动手势生成, 流匹配, Transformer, 自回归模型]
categories: [论文速递]
description: "Mahjong 针对文本到长时语音与 3D 手势联合生成的音色漂移与边界断裂，提出固定干净参考加轻度加噪历史的三层扩散强制与内置引导，在 BEAT2 上取得同协议最低 FGD 与可比主观真实感，代价是时长系统性偏短约 5.8% 与边界平滑仍不及真值。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05689"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长时语音与手势联合生成：Mahjong 的三层扩散强制"
paper_digest_original_title: "Long-Form Joint Speech and Gesture Synthesis from Text with Diffusion Forcing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05689v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05689v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05689v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "Mahjong 针对文本到长时语音与 3D 手势联合生成的音色漂移与边界断裂，提出固定干净参考加轻度加噪历史的三层扩散强制与内置引导，在 BEAT2 上取得同协议最低 FGD 与可比主观真实感，代价是时长系统性偏短约 5.8% 与边界平滑仍不及真值。"
paper_digest_reader_sections: [{"heading":"长时联合生成为何困难：从级联失配到分段漂移","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双变换器与共享时钟：从文本到声动流的总体流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"干净参考与含噪历史的分工：三层调度与内置引导","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"整段录制的客观质量：语音可懂度与手势分布对照","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"逐段稳定性与人工感知：长链是否随轮次退化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"边界连续、引导强度与风格模仿：消融揭示的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界与复现前提：时长偏差、数据质量与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Sen Yan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Éva Székely"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jonas Beskow"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Gustav Eje Henter"}]
paper_digest_abstract_sha256: "b452df347aefd1d1dcdcc8c4eb99106822030558cae0483f3a922ef002999934"
paper_digest_sidecars: {"citation.bib":{"sha256":"214090c3de81b412f0adffb78ed540b3e15b79f0df1e62be738a3737f1275155","url":"/audio-research-portal/client/papers/2026-12-04/2612-05689/citation.bib"},"citation.json":{"sha256":"c2b8d7078a0c8624c0d0d016642508a2b51c498b18e48613535b42f93b7a6bab","url":"/audio-research-portal/client/papers/2026-12-04/2612-05689/citation.json"},"citation.ris":{"sha256":"337d8647192abd0a5b86e2dc3b6cd32f2750ee9830a05b97f86a083182cb38e8","url":"/audio-research-portal/client/papers/2026-12-04/2612-05689/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4f72069f545718cb318c984497d1a56a732a0083c0cd93193c2e440a6e622d29","url":"/audio-research-portal/client/papers/2026-12-04/2612-05689/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f0877779f1b20a62b11912eda83e43e0a08c1d8d7fb7a47ea8ceaafd5d085688"
paper_digest_api_reader_plan_sha256: "c1764b552e29c91b199dbac7d87ecd0904f2772cde8a672e538d2ecc0351caf5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "aa569f0fb1abc3ae0ac5f7943b3d3a55862b98e3e3dedd3640ff7cd6fd692b5a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "26955ec34348874b4b8fd7a76144baaa3f306d32b5c31d6d84932b8aa5067458"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6e38a1d1174ef6f49b141b5b4d2792f75c7d23141a6cbaf4161ae9ed1d8e8ca5"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "12bb9f5d4537a0da12b273b55419d862be18374c54e2ab257a3d20f4ef1349f0"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长时语音与手势联合生成：Mahjong 的三层扩散强制

> 英文题目：*[Long-Form Joint Speech and Gesture Synthesis from Text with Diffusion Forcing](https://arxiv.org/abs/2612.05689v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Sen Yan：机构信息未能在本次解析中与作者逐人可靠绑定
- Éva Székely：机构信息未能在本次解析中与作者逐人可靠绑定
- Jonas Beskow：机构信息未能在本次解析中与作者逐人可靠绑定
- Gustav Eje Henter：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 输入为待朗读文本与约 5 s 的配对语音手势参考，输出为 24 kHz 语音波形与 12.5 Hz 的 3D 人体手势运动，要求内容、音色、风格与时序跨模态一致。级联路线先合成语音再由语音驱动手势，训练与部署阶段存在朗读语音与自发语音、配音演员与舞台演员之间的域失配，且合成语音与训练所见自然语音不一致，难以在规划阶段联合协调。长时场景进一步暴露说话人漂移、分段误差累积与模态失同步，现有联合语音手势工作多按孤立话语生成与评测，不支持数十秒至数分钟的连贯续写。

**核心思路与方法架构：** 与最接近的联合自回归基线相比，增量在于保留音素时长建模与多模态联合生成分工，并引入干净参考、轻噪历史与待生成目标的三层噪声调度来稳定分块续写，历史与参考分工分别承载上下文延续与身份风格锚定。沿单条样本看，文本经归一化与 eSpeak-NG 转为音素序列，音素时长模型在 Box-Cox 变换空间采样时长并累加得到以秒为单位的音素起始时刻，多模态模型再生成语音与手势。每帧含 512 维 Mimi 连续语音隐变量与 319 维 SMPL-H 运动特征，语音手势双流经联合自注意力双向交互，经交叉注意力读取共享音素键值，并以秒级旋转位置编码 RoPE 对齐三模态时间轴。生成时 63 帧干净参考全程固定，上一段尾部名义 26 帧按词边界截取并重加噪至 0.15 作为历史，普通边界插入 6 帧无音素衔接帧吸收停顿与过渡，语音与手势分别以 6 与 2 的引导强度经内置无分类器引导一次前向完成预测。

**关键实验与核心代价：** 在 BEAT2 完整录音上，Mahjong 在 other-ref 设置下词错率 (Word Error Rate, WER, 越低越好 ↓) 为 3.07，在 conti 设置下为 3.35，接近真实语音的 2.45，神经代理语音质量 UTMOS (越高越好 ↑) 为 3.155 与 3.148，达到或高于真实语音的 3.051，NISQA (越高越好 ↑) 为 4.637 与 4.632，高于真实语音的 4.411。手势在同协议可比行中 conti 设置弗雷歇手势距离 (Fréchet Gesture Distance, FGD, 越低越好 ↓) 为 0.138，语义相关手势召回 (Semantic Relevance Gesture Recall, SRGR, 越高越好 ↑) 为 0.579，节拍对齐 (Beat Alignment, BA) 为 0.646，接近动作捕捉的 0.645。主观按 GENEA 协议收集 411 次真实感判断与 678 次视听对齐判断，真实感 Elo 为 1075，对齐加权偏好率为 0.610，高于 chance 水平的 0.5。长时按段评测显示语音与手势质量未随段索引明显下降，边界峰值加加速度由直接拼接的 0.507 降至保留衔接帧的 0.126。代价是预测总时长中位数仅为强制对齐的 0.942，模型主体约 306.5 M 参数、含预训练编解码器约 0.4 B 参数，生成需 16 步与 32 步欧拉积分，原文未提供实测延迟与吞吐。

**适用边界与深读导览：** 结论限于英语 BEAT2 与 Seamless Interaction 的会话与表演场景，Seamless Interaction 下半身重建噪声较大使主要手势评测聚焦 43 个上半身关节，未建模表情与视线，输入为预定文本而不建模对话意图。衔接帧多为近静音但允许随相邻塞音与鼻音变化的上下文过渡，语音引导强度 6 超出训练采样上限，跨语言与强交互泛化仍未验证。需深究流匹配目标、引导蒸馏与时长自洽训练细节可查阅下文方法与训练配置，需核对长尾稳定性与样本量偏差可查阅下文实验与补充分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://yansen0508.github.io/Mahjong-project-page/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/espeak-ng/espeak-ng> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长时联合生成为何困难：从级联失配到分段漂移

#### 任务设定与表征基础

人类面对面交谈同时使用语音与手势，头部、手臂、手部与身体动作既强化口语内容，也能补充新的含义。这种视觉通道被认为有助于人与人以及人与机器的交互，因此仅以文本为输入同时产生语音音频与 3D 手势，成为虚拟人与社交机器人的一项关键能力。与先合成语音再生成动作的级联做法不同，联合生成希望让两种模态在规划阶段就相互协调。

输入是待朗读的文本语句，输出是时间对齐的语音与手势两路信号。文本经规范化转为音素序列，音素时长决定后续帧数与起始时刻。语音侧以 24 kHz 音频为基础，经预训练 Mimi 编解码器在 12.5 Hz 下得到 512 维连续隐变量。手势侧以 SMPL-H 关节点旋转等构成 319 维特征，重采样至相同帧率后与语音共享以秒为单位的时间轴。长录音按词时间戳切为 4 秒至 15 秒的片段，长时评测再把多段首尾相接形成 36 秒至 145 秒的链条。

#### 联合建模与时间对齐

时长预测由音素时长模块承担，该模块含 2 个变换器块，隐维度为 256，注意力头数为 4，支持最长 384 个音素的位置编码。它在幂参数为 -0.09 的变换域内以流匹配建模时长分布，采样经逆变换还原为秒，并累加得到各音素起始时刻与总帧数。词尾、标点后与句首 3 类二值标记与说话人嵌入共同作为条件，使停顿与音素延长在时长层面先行安排。

多模态联合模块含 12 个双流变换器块，隐维度为 768，注意力头数为 12，每块包含联合自注意力、音素交叉注意力和前馈网络。语音与手势各为一路残差流，在联合自注意力中双向交互，在交叉注意力中以各自查询访问共享音素键值。两类注意力均使用以秒为单位的旋转位置编码，语音与手势共享帧位置，音素位置取其起始时刻，从而形成 3 模态公共时间轴。两模块合计约 306,544,191 个参数。

#### 长时延续的三层调度

为稳定分块延续，训练采用干净参考段、轻噪历史段与待生成目标段的三层区域调度。参考段保持干净且不计入流匹配损失，提供音色与风格锚点。历史段取目标段前 10 % 至 50 % 帧，单独采样历史噪声等级，训练时 75 % 样本含历史段，其中 75 % 从 0 至 0.25 均匀采样，其余从 0 至 1 采样。目标段使用当前流时间噪声并承担主要监督。3 段以区域标记 1、0.5 与 0 区分，参考段另用独立局部时间轴。

生成时文本按段依次推进，音素时长模块先定时间线，多模态模块再以固定干净参考段为条件联合产生语音与手势。参考段固定为 63 帧，即 5.04 秒，后续段取上一段尾部 26 帧经词边界调整后作为历史，并重加噪至 0.15，随目标一同去噪，去噪后的历史被丢弃。普通边界插入 6 帧共 0.48 秒的无文本连接帧一同生成，句内受限切分则省略。语音侧与手势侧引导强度分别取 6 与 2，积分步数分别为 16 步与 32 步，语音隐变量最终由 Mimi 解码为波形。

### 双变换器与共享时钟：从文本到声动流的总体流水线

Mahjong 由两个联合训练的扩散变换器构成。音素时长变换器沿音素序列预测每个音素的持续时间，确立生成时间线。多模态变换器在该时间线上同时生成语音与手势。两者共享音素嵌入表与说话人投影，总参数约 306,500,000 个，其中多模态侧约 303,390,783 个，时长侧约 3,153,408 个。时间对齐依赖旋转位置编码，语音帧、手势帧与音素起始均换算为秒级位置，干净参考使用独立局部轴以避免干扰主时间线。

为看清数据形态，取 1 秒朗读为例。在 12.5 Hz 下它对应约 12 帧，每帧语音侧输入为 513 维，手势侧为 324 维。下幅架构示意左侧为双变换器内部结构，右侧为分块自回归三区划分，阅读时可先锁定从文本预处理到时长再到声动输出的主路径，再观察参考、历史与目标的噪声标注与虚线回路。

![原论文 Figure 1：Overview of the Mahjong architecture (left) and chunk-wise autoregressive generation (right).](/audio-research-portal/images/papers/2612.05689/figure-1-b491584570af4558.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：双变换器架构与分块自回归流程，干净参考与含噪历史在目标生成中汇合（原论文 Figure 1）。*

左侧面板中，音素嵌入经时长输入构造进入 2 块时长模块，采样时长经位置换算得到起始时刻，并送入右侧 12 块多模态模块。每块包含联合自注意力、音素交叉注意力与前馈网络，语音与手势各有门控与缩放平移分支，语音流以绿色系、手势流以蓝色系区分。右侧面板把一次生成分为参考、历史与目标三栏，参考为无文本的干净语音与手势，历史为上一轮尾部经轻度加噪的片段，目标为待去噪区，首部窄条为 6 帧连接帧，底部红色虚线表示本轮新生成将作为下一轮历史。

多模态变换器的训练建立在流匹配插值之上。记干净数据为向量 \(x\)，标准高斯噪声为 \(\epsilon\)，流时间为 \(t\)，\(t\) 等于 0 对应数据，\(t\) 等于 1 对应噪声，中间状态为两者线性插值。该构造为三区调度提供了统一噪声坐标，时长模型在 Box-Cox 变换空间中采用同样形式，只是对象变为标量时长。

\[\mathbf{z}_{t}=(1-t)\mathbf{x}+t\boldsymbol{\epsilon},\qquad\boldsymbol{\epsilon}\sim\mathcal{N}(\mathbf{0},\mathbf{I}),\]

该式的直觉是沿直线路径把数据逐渐推向噪声，速度向量即为噪声减去数据，模型只需学习该速度即可通过积分实现生成。当 \(t\) 接近 0 时输入几乎干净，监督接近去噪方向，当 \(t\) 接近 1 时输入几乎纯噪声，模型必须依赖音素、参考与历史重建结构。预测速度直接驱动欧拉积分的每一步更新，历史与目标帧的误差据此计算梯度，干净参考帧则排除在损失之外，从而保留稳定的音色与风格锚点。

### 干净参考与含噪历史的分工：三层调度与内置引导

三层调度的核心是给不同时间区分配不同噪声水平。训练窗最多包含 3 段，干净配对参考不配文本且不计损失，历史为前文语音手势及其音素上下文并采样独立历史噪声水平，目标为当前待生成帧并使用采样流时间。每区内部各帧与双模态共享同一噪声水平，参考区使用独立局部旋转编码轴，历史与目标共享主时间轴。区标记以标量通道拼入输入，参考为 1，历史为 0.5，目标为 0，手势流另有三维质量标记与无条件视图标记。

#### 条件视图与引导强度如何设置

条件与无条件视图的差异决定了引导的学习信号。条件视图保留音素、说话人嵌入与干净参考，无条件视图把音素换为 4 个可学习空标记，把语音侧说话人嵌入换为空嵌入并移除参考，但保留相同的含噪历史。训练以 0.1 概率选用无条件视图，含参考的条件样本以 0.775 概率丢弃说话人嵌入，迫使模型从参考语音推断音色。每模态独立采样引导强度，训练时在 1 至 4 间均匀采样，另采样生效区间，半数样本用全区间，推理时固定用全区间且语音取 6，手势取 2。

引导目标的构造需要区分普通流匹配速度与条件差异。记普通目标为噪声减数据，条件预测与无条件预测分别为两种视图下的速度，有效引导强度在区间内取采样值、区间外取 1。下式把三者合成为带停止梯度的自蒸馏目标，推理时只需一次前向即可直接预测引导速度。

\[\widetilde{\mathbf{v}}^{m}=\operatorname{sg}\!\left[\mathbf{v}^{m}+\left(1-\frac{1}{\omega_{m}^{\prime}}\right)(\mathbf{v}_{c}^{m}-\mathbf{v}_{u}^{m})\right],\]

该式的直觉是把条件与无条件预测之差作为额外修正，系数随引导强度增大而增大。当有效强度为 1 或两预测相等时修正消失，退化为普通流匹配，保证区间外与无引导样本的稳定性。当强度增大时，文本、音色与参考的影响被放大，但历史上下文不受影响。合成目标只监督条件视图的目标帧，历史帧与无条件样本仍用普通目标，梯度不回传至构造目标的 2 次辅助前向。联合优化把语音、手势与时长三项损失放在同一优化器下，记 2 模态在有效帧上平均的平方误差为各自损失，时长损失在有效音素上平均，自适应权重用损失除以其停止梯度加 0.01 的和实现归一，时长项乘以 0.1 后相加。

\[\mathcal{L}=\mathbb{E}_{\mathrm{batch}}\left[\sum_{m\in\{sp,g\}}\mathcal{A}(\ell_{m})\right]+0.1\mathcal{L}_{d},\]

#### 自适应权重与时长自洽如何收尾

该权重的直觉是让量级不同的模态损失贡献均衡，避免某一模态主导梯度。当某项损失较大时分母同步增大，归一后仍保持可比，分母中 0.01 防止除零爆炸。归一后的语音与手势损失共同更新共享变换器与输入投影，但各模态专属输出投影只收对应梯度，时长损失只更新时长模块与共享嵌入。为缓解时长失配，训练在预热后以 0.5 概率用采样时长替换对齐起始，仅当总时长比在 2/3 至 3/2 内才替换，接受率约 94%，对应约 47% 样本使用采样起始。

### 整段录制的客观质量：语音可懂度与手势分布对照

评测围绕 4 个方面展开，长时稳定性、整段质量、边界连续与参考模仿，本文先看整段客观质量。公平性前提是遵循 GENEA 排行榜协议，在 265 个 BEAT2 完整测试录音上计算整段指标，每条件生成 5 个样本。语音侧用语料级 WER、UTMOS 与 NISQA，手势侧用 FGD、几何 FIDg、BA 与 SRGR，方向分别为越低越好、越高越好、越低越好、接近真值 0.645 为好与越高越好。联合系统从文本生成双模态，级联基线以真实语音为输入，训练数据与输入条件不同，仅评估生成质量而非孤立结构贡献，灰色行结果因协议不同不可直接比较。

| Method | WER ↓ | UTMOS ↑ | NISQA ↑ | SpkSim ↑ |
| --- | --- | --- | --- | --- |
| Ground truth | 2.45 | 3.051 | 4.411 | 0.720 |
| Mahjong (other-ref.) | 3.07 | 3.155 | 4.637 | 0.692 |
| Mahjong (conti.) | 3.35 | 3.148 | 4.632 | 0.695 |

语音对照显示，Mahjong 在两种参考选择下 WER 为 3.07 与 3.35，接近真值 2.45，UTMOS 为 3.155 与 3.148，NISQA 为 4.637 与 4.632，均达到或超过真值预测分数，说话人相似度为 0.692 与 0.695，接近真值 0.720。需要提醒的是，UTMOS 与 NISQA 属于神经代理预测，并非人工听测，高于录音分数不代表超越真实语音的感知质量。下表转向手势分布与跨模态同步，同一批整段录音上的对比更能反映联合生成的难度。

| Models | FGD ↓ | BA → | SRGR ↑ | 𝐅𝐈𝐃𝐠 ↓ |
| --- | --- | --- | --- | --- |
| Motion capture | 0.000 | 0.645 | 1.000 | – |
| AMUSE [10] | 0.785 | 0.757 | 0.394 | 0.997 |
| ConvoFusion [35] | 0.600 | 0.611 | 0.448 | 0.817 |
| DiffuseStyleGesture [56] | 7.110 | 0.608 | 0.312 | 10.130 |
| HoloGest [9] | 0.625 | 0.539 | 0.469 | 0.972 |
| RAG-Gesture [34] | 0.515 | 0.648 | 0.427 | 0.660 |
| Seamless [1] | 4.743 | 0.626 | 0.348 | 7.397 |
| SemanticGesticulator [61] | 0.473 | 0.681 | 0.398 | 0.749 |
| Gelina (conti.)† [15] | 2.833 | 0.674 | 0.488 | 4.595 |
| Mahjong (other-ref.)† | 0.211 | 0.642 | 0.465 | 0.376 |
| Mahjong (conti.)† | 0.138 | 0.646 | 0.579 | 0.239 |
| PASPA [24] | 0.233 | 0.645 | – | – |
| DynaConTalk [65] | 0.175 | 0.536 | – | – |
| DualTrack† [17] | 6.889 | 0.567 | – | – |

手势对照中，除动作捕捉参考行之外，Mahjong 在 conti. 下 FGD 为 0.138，other-ref. 下为 0.211，为同协议生成系统行中最低，FIDg 为 0.239 与 0.376 同样为生成系统行中最低，SRGR 在 conti. 下为 0.579，为生成系统行中最高，BA 为 0.646 接近真值 0.645。other-ref. 的 SRGR 为 0.465，略低于 Gelina 的 0.488，是本文未胜出的单项。Gelina 的 FGD 为 2.833，DualTrack 为 6.889，差距明显。灰色行的 PASPA 为 0.233 与 DynaConTalk 为 0.175 因分块与采样不同仅供参考，不可与主行混合排序。

### 逐段稳定性与人工感知：长链是否随轮次退化

主观评测遵循 GENEA 成对比较协议，分别考察静音下的动作真实感与相同动作配匹配或错配语音时的同步感知。真实感收集 411 次判断，来自 14 名评分者，与官方投票联合拟合 Elo 分数。同步感知收集 678 次判断，来自 34 名评分者，以正确匹配的加权偏好率度量，0.5 为随机水平。括号内为 95% 置信区间。下表先给出 BEAT2 上的主观结果，再结合逐段曲线看长链是否退化。

| Models | Realism (Elo ↑) | SGA (WPR ↑) |
| --- | --- | --- |
| Motion capture | 1103 [1082, 1124] | 0.739 [0.712, 0.765] |
| Seamless | 1096 [1074, 1118] | 0.751 [0.714, 0.787] |
| Mahjong (conti.) | 1075 [1032, 1120] | 0.610 [0.564, 0.655] |
| ConvoFusion | 1067 [1050, 1085] | 0.495 [0.468, 0.522] |
| RAG-Gesture | 1049 [1030, 1068] | 0.491 [0.462, 0.521] |
| SemanticGesticulator | 1039 [1020, 1058] | 0.573 [0.545, 0.600] |
| HoloGest | 1046 [1028, 1065] | 0.600 [0.573, 0.626] |
| AMUSE | 802 [766, 836] | 0.518 [0.488, 0.546] |
| DiffuseStyleGesture | 667 [622, 707] | 0.609 [0.581, 0.637] |

Mahjong 的真实感 Elo 为 1,075，置信区间为 [1,032, 1,120]，与 Seamless 的 1,096 高度重叠，低于真动作的 1,103 但差距有限。同步偏好率为 0.610，区间为 [0.564, 0.655]，高于随机水平 0.5，与 HoloGest 的 0.600 相近，低于真动作的 0.739 与 Seamless 的 0.751。人工判断与神经代理形成互补，UTMOS 与 NISQA 预测偏高时，主观同步仍显示与真值的距离。下幅逐段曲线进一步检验稳定性，横轴为段索引 k，纵轴共享刻度，误差条为多种子标准差。

[![原论文 Figure 2：Per-segment speech and gesture quality during long-form generation on BEAT2 (left) and Seamless…](https://arxiv.org/html/2612.05689v1/beat2_conti_gelina_only_seamless_split_all.svg)](https://arxiv.org/html/2612.05689v1/beat2_conti_gelina_only_seamless_split_all.svg)

*论文图 2：BEAT2 与 Seamless Interaction 上逐段语音与手势质量，长链未见系统性退化（原论文 Figure 2）。*

面板显示，左侧 BEAT2 上 Mahjong 的 WER 维持低位，UTMOS 与 NISQA 平稳，说话人相似度稳定，而 Gelina 的 WER 更高且随段数上升，静态 FD 在后期明显抬升。右侧 Seamless Interaction 上 701 条链覆盖 1 至 7 段，230 条延伸至 11 段，Mahjong 的静态与动态 FD 及速度比围绕 1 波动，无系统性上漂。内部对照中，去掉扩散强制的模型语音退化更明显，前一段替代参考的模型则出现音色渐进漂移。语料级 WER 的定义如下，分子累加替换、删除与插入，分母累加参考词数。

\[\mathrm{WER}=\frac{\sum_{i}(S_{i}+D_{i}+I_{i})}{\sum_{i}N_{i}},\]

该式的直觉是在全语料上累计词错而非先平均每句，避免短句主导结果。当某样本词数极少时，分母加权自然降低其影响。当删除与插入增多时分子同步增大，极端下空转录会导致高 WER。该指标直接检验文本内容是否被准确实现，是联合生成区别于纯手势生成的根本要求。Mahjong 在 BEAT2 整段上保持低 WER，在 11 段链上未见随轮次放大，与手势分布稳定共同支撑长时可用的判断，但后期段样本减少使分布指标方差增大，需结合多指标解读。

### 边界连续、引导强度与风格模仿：消融揭示的代价

边界连续考察分段拼接是否引入可听停顿错位与动作突跳。语音侧看 6 帧无文本连接帧的帧级均方根电平，手势侧看边界峰值加速度，越低越平滑。Mahjong 在普通段边界插入 6 帧即 0.48 s 的连接帧，与目标联合生成，段内切分则省略以避免无故停顿，不做后处理平滑。下表对比保留与去掉连接帧的峰值加速度，数值为 other-ref. 与 conti. 两种参考选择。

| Setting | Boundary ↓ | Mid ↓ |
| --- | --- | --- |
| Mahjong | 0.127/0.126 | 0.056/0.057 |
| Mahjong w/o junction | 0.512/0.507 | 0.056/0.057 |
| Ground truth | 0.05947 | 0.05949 |

保留连接帧后边界峰值从 0.512 与 0.507 降至 0.127 与 0.126，段内约为 0.056 与 0.057，真值边界为 0.05947，说明连接帧大幅缓解突跳但仍高于真值与段内水平。语音侧中央连接帧中位电平在 Seamless Interaction 上为 -54.1 dBFS，在 BEAT2 上为 -59.2 dBFS，远低于邻近语音的 -20 dBFS 至 -25 dBFS，主体为近静音。下幅 2 例展示连接帧并非简单静音，须结合频谱与音素上下文理解。

[![原论文 Figure 3：Examples of generated speech junctions on Seamless Interaction: (a) an audible inhalation-like…](https://arxiv.org/html/2612.05689v1/pause_spectrograms_2samples.png)](https://arxiv.org/html/2612.05689v1/pause_spectrograms_2samples.png)

*论文图 3：连接帧处两种声学过渡，吸气样凸起与近静音停顿的能量与语谱（原论文 Figure 3）。*

面板显示，上方面板在 stuff 与 We 之间出现吸气样能量凸起，下方面板在 to 与 But 之间渐入静音，灰色区为 6 帧插入位置，横轴每帧 80 ms，能量、语谱与词音素标注对齐。这种上下文相关过渡与按双唇塞音与鼻音分组的统计一致。风格模仿上，合并集风格距离为 3.727，优于无手势参考的 4.614，换异说话人升至 5.114，主观偏好率总体为 0.728。下幅热图说明引导强度的权衡。

[![原论文 Figure 9：Ablation of speech and gesture guidance strengths on the BEAT2 development set.](https://arxiv.org/html/2612.05689v1/guidance_sweep_final_checkpoint.png)](https://arxiv.org/html/2612.05689v1/guidance_sweep_final_checkpoint.png)

*论文图 9：BEAT2 验证集上语音与手势引导强度的权衡，橙框为所选 6 与 2 组合（原论文 Figure 9）。*

面板显示 6 幅热图横轴手势引导 1 至 4，纵轴语音引导 1 至 6，数值越低颜色越浅。语音引导从 1 增至 3 时 WER 大幅下降，手势引导对 WER 影响较小，手势引导取 2 时静态与动态 FD 多数最低。橙框所选语音 6、手势 2 在 other-ref. 下取得 WER 为 0.022，静态 FD 为 0.050，动态 FD 为 0.88 × 10-3，在 conti. 下为 0.025、0.049 与 0.87 × 10-3，兼顾可懂度与分布质量。历史噪声取 0.15 同样是折中，取 0 会略降参考相似度，取 0.3 与 0.5 则边界峰值升至 0.1056 与 0.1511。

### 适用边界与复现前提：时长偏差、数据质量与选型建议

#### 时长偏差与累积偏移

时长建模存在系统性偏差。采样总时长与强制对齐之比中位为 0.942，平均短约 5.8 %，词尾音素缺口占主体，99 分位对齐时长在三集上为 785 ms、880 ms 与 780 ms，采样为 711 ms、732 ms 与 692 ms。音素起始误差中位从 0 秒至 2 秒的 281 ms 累积至 10 秒至 15 秒的 1,424 ms，2 次独立采样间差异也达 269 ms 至 991 ms，说明随机采样本身带来波动。6 帧连接帧能容纳停顿但不修正段内累积偏移，更准确的停顿建模仍待探索。

变换域采用幂参数为 -0.09 的形式，先验均值为 -3.068、标准差为 1.042，采样约束在变换后对应 0.001 秒至 1.526 秒区间内。训练中以 0.5 概率尝试用采样时长替换对齐起始时刻，仅当总时长比值落在 2/3 至 3/2 内才保留，实际接受率约为 94 %，对应约 47 % 样本使用采样位置。采样与对齐时长的相关系数在首阶段从 2,000 步时的 0.049 升至 30,000 步时的 0.205，微调后在 BEAT2 上稳定至 0.440 附近，说明偏差并非单纯由测试偏移引起。

#### 数据质量与泛化边界

动作质量受数据与表征限制。Seamless Interaction 重建在下半身存在可察误差，训练虽加入三维质量标记并在生成时置零，主评测仍聚焦 43 个上半身关节。模型不显式表示表情与注视。下半身在 BEAT2 上按协议评测，在 Seamless Interaction 展示时固定。训练与评测仅覆盖英语及两类交互场景，4,000 小时原始录音经质量过滤保留 2,187.8 小时，对其他语言、对话情境与风格的泛化未经验证。

过滤规则同时约束语音与动作质量，例如有效动作帧占比、词覆盖率、动作能量、词置信度与语速等，不满足阈值的片段被剔除，两类子集分别剔除 21.95 % 与 28.14 % 训练片段。说话人去重进一步移除跨子集重叠约 2,500 个片段。BEAT2 另以转写词错误率高于 15 % 为界剔除不可靠录音，保留 7 段经核查为转写错误的极高错误率录音。手势以 52 个关节的 6 维旋转加根速度与触地标记构成 319 维特征，语音以响度归一化后提取 192 维说话人嵌入。

#### 统计效力与工程选型

长时结论的统计基础需谨慎解读。11 段链有 230 条支撑，16 至 28 段的最长探索仅 30 条，总目标时长 2.31 分钟至 4.11 分钟，平均 3.2 分钟，后期段样本锐减。分布距离存在有限样本偏置，9,000 段时生成与录音距离为 0.0270，30 段时升至 0.174，即使两组均为真实录音，30 段时距离仍达 0.203，因此后期距离抬升不能单独作为退化证据。

复现需 2 台至 4 台 NVIDIA GH200，有效批量为 256，学习率为 0.0001 并经 6,000 步与 1,500 步两段预热，预训练 300,000 步再微调 40,000 步。引导强度经开发集优选为语音侧 6、手势侧 2，历史长度 26 帧与历史噪声 0.15 在可懂度、音色保持与边界平滑间取得折中。原文称将公开代码、脚本与派生标注，须受原数据集许可约束，本次未确认作者仓库可用，项目页可对照现象试听，不虚构听感。

选型上，若任务必须从文本同时保证可懂度与动作自然度，且能接受约 306,544,191 个参数与 32 步多模态积分的开销，固定干净参考加轻度加噪历史的方案值得优先考虑，它在语音词错误率与音色保持上优势最明显。若仅需单句手势且已有高质量录音，级联仍更简单。部署长链时建议保留 26 帧历史与 0.15 历史噪声，普通边界保留连接帧，句内切分省略，并监控总时长偏短与边界能量，必要时以后处理对齐补充停顿控制。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：24 kHz 音频，12.5 Hz 帧率约 80 ms 步长，Mimi 32 码本 512 维连续隐变量，手势 319 维 12.5 Hz，参考 63 帧 5.04 s，历史 26 帧，连接 6 帧 0.48 s，历史噪声 0.15，RTF 原文未披露
- **训练与评测数据**：Seamless Interaction 即兴与自然子集经质量过滤保留 2,187.8 小时，训练 2,132.8 小时，验证 28.6 小时，测试 26.37 小时，测试 139 名说话人中 128 名未见，长时子集 65 名中 60 名未见，BEAT2 英语训练 4,694 段 14.51 小时，验证 540 段 1.65 小时，测试 1,589 段 4.88 小时
- **算力与训练耗时**：2 台至 4 台 NVIDIA GH200，Seamless Interaction 上 300,000 步优化，BEAT2 与 Seamless Interaction 混合微调 40,000 步，有效批量 256，指数滑动平均用于生成
- **核心超参数与配置**：AdamW，贝塔 0.9 与 0.95，权重衰减 0，学习率 1 × 10-4，预热 6,000 步与 1,500 步，梯度裁剪 1.0，时长损失权重 0.1，Box-Cox 拉姆达 -0.09，引导训练采样 1 至 4，推理语音 6 手势 2
- **推理速度与部署开销**：音素变换器 16 步欧拉积分，多模态变换器 32 步欧拉积分，单步单次前向实现内置引导，总参数约 306,500,000 个，延迟与吞吐原文未披露
- **开源产物与协议状态**：原文称将公开源代码、训练与评测脚本、配置与派生标注，受原数据集许可约束，本次未确认作者仓库可用，项目页可对照现象与基线
- **附录与补充材料要点**：附录详述切分与质量过滤、架构与输入维度、时长评测、样本量偏置、边界能量分组、引导与历史噪声消融、伦理与知情同意说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.05689v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：conti设置FGD为0.138、SRGR为0.579、BA为0.646接近动作捕捉并在同协议可比行中全面领先所列基线。

- 核心优势：三层扩散强制区分干净参考、轻噪历史与生成目标并以秒级RoPE统一音素与12.5Hz双模态时间轴，设计完整可核查。

- 核心优势：长时按段语音手势质量未随段索引明显下降，保留6帧衔接帧将边界峰值加加速度由0.507降至0.126。

- 主要短板：语音自然度仅凭超真值的UTMOS与NISQA代理指标主张而无真人语音听测，主观样本有限且w/o DF对照自认不分离贡献。

- 主要短板：生成需16步与32步欧拉积分却未提供任何延迟吞吐RTF显存功耗实测与硬件规格，工程价值仅停留于口头主张。

- 主要短板：语音引导强度6超出训练采样上限1至4构成外推，且音素时长中位比仅0.942长尾低估未解决。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
