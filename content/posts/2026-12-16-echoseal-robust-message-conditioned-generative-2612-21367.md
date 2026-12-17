---
title: "EchoSeal: Robust Message-Conditioned Generative Speech Watermarking across Frozen Neural Vocoders"
date: 2026-12-16
draft: false
tags: [音频水印, Adapter, 注意力机制, 语音]
categories: [论文速递]
description: "冻结声码器难以兼顾合成保真与来源可溯，EchoSeal 以外挂门控残差与广播共识实现跨对抗网络与扩散模型的内生水印，干净恢复接近无误码且链式复合最优平均达 0.9778，代价是扩散分支保真下降更大且仅用神经代理评价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21367"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结声码器内生水印：在不改动合成主干下嵌入可恢复比特"
paper_digest_original_title: "EchoSeal: Robust Message-Conditioned Generative Speech Watermarking across Frozen Neural Vocoders"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21367v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21367v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21367v1.pdf"
paper_digest_version_manifest_sha256: "3532b7368eaf4e3725b69389a231d52e4f20961f3a970df0e265a261708b345d"
paper_digest_primary_task: "音频水印"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.watermarking","label":"音频水印"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "Adapter"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "冻结声码器难以兼顾合成保真与来源可溯，EchoSeal 以外挂门控残差与广播共识实现跨对抗网络与扩散模型的内生水印，干净恢复接近无误码且链式复合最优平均达 0.9778，代价是扩散分支保真下降更大且仅用神经代理评价。"
paper_digest_reader_sections: [{"heading":"冻结声码器扩展难：保真合成与可溯来源的矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"外挂适配总览：冻结主干与消息条件残差的双路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"令牌编码、门控注入与广播共识的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"保真保持、干净恢复与传输失真下的收益代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"五个消融对照隔离的因素与互补作用","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Yunnan University, Kunming, China"],"name":"Jihao Hou"},{"affiliations":["Yunnan University, Kunming, China"],"name":"Xue Ouyang"},{"affiliations":["Yunnan University, Kunming, China"],"name":"Sunwei Yan"},{"affiliations":["Yunnan University, Kunming, China"],"name":"Wenxuan Wei"},{"affiliations":["Yunnan University, Kunming, China"],"name":"Chaoxun Ma"},{"affiliations":["JD Explore Academy"],"name":"Chunhui Wang"},{"affiliations":["Yunnan University, Kunming, China"],"name":"Hao Li"}]
paper_digest_abstract_sha256: "6e96d0071068b8c7f0195a5d014ab86fa970f605feef9022bd91b96100aad732"
paper_digest_sidecars: {"citation.bib":{"sha256":"250562369cb5e8ce2d391296de4a70f1e7a65f0afbbdce858766e4334435db78","url":"/audio-research-portal/client/papers/2026-12-16/2612-21367/citation.bib"},"citation.json":{"sha256":"f0774ab486018150f8a7fd8968dac02b5ac2021140513baa1c2ae5599ef0094c","url":"/audio-research-portal/client/papers/2026-12-16/2612-21367/citation.json"},"citation.ris":{"sha256":"bf0bfe2c6b13fbba66b2a602bba0631747465599d2dc4f34a335a3dac918ef1a","url":"/audio-research-portal/client/papers/2026-12-16/2612-21367/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"57dec3a3f96b90e7cbad7b104c2d707f7c0e6ee8a3c58bbb055431c18a8cb922","url":"/audio-research-portal/client/papers/2026-12-16/2612-21367/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "30ee583a75de354cf1a03820f563817254baaf625fdefb041955b1ccaf79a0fc"
paper_digest_api_reader_plan_sha256: "a885f7374b618195d2cbdb6ce812fe6dbd99c4088bb9de10495061a54c6bc757"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "386461dbdd2cd9a73b824d7e2fa97606be3bcd51e9e19fd7ab47fc0d728d95f9"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d758923c4da616bc047039d9351d61f08b1dad215ed70289a070c835f53bdb96"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9a1f0ca71eb54631cd03ca125426a4fe3a47461a659b26928c84c65f233edc14"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fe048d6f445d30a854f7bc47ea394f0a594bfe4dfaa893a2dde0c11c42e0d7be"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结声码器内生水印：在不改动合成主干下嵌入可恢复比特

> 英文题目：*[EchoSeal: Robust Message-Conditioned Generative Speech Watermarking across Frozen Neural Vocoders](https://arxiv.org/abs/2612.21367v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频水印](/audio-research-portal/papers/?concept=task.watermarking)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Jihao Hou：Yunnan University, Kunming, China
- Xue Ouyang：Yunnan University, Kunming, China
- Sunwei Yan：Yunnan University, Kunming, China
- Wenxuan Wei：Yunnan University, Kunming, China
- Chaoxun Ma：Yunnan University, Kunming, China
- Chunhui Wang：JD Explore Academy
- Hao Li：Yunnan University, Kunming, China

## 📌 核心摘要

**问题与瓶颈：** 神经声码器指将梅尔频谱等声学条件转换为时域波形的合成后端，是文本到语音链路的关键模块。论文把水印添加视为在不改动已部署合成器的前提下扩展溯源能力的问题，输入为同一梅尔谱与 K 比特二进制消息，输出为携带可恢复消息的波形。现有主流路线存在结构性断裂，后处理水印在已生成波形上叠加扰动，无法利用合成器内部声学表示，生成式水印又多绑定特定架构，难以同时复用于前馈对抗网络与迭代扩散模型。全量微调代价高且可能改变原有映射，而传输中的噪声、重采样、滤波与有损编码常只破坏局部时段，单点判决易失效。

**核心思路与方法架构：** 与最接近的生成式基线相比，实质增量是保留预训练主干完全冻结，仅训练轻量外挂接口并共享同一套消息表示与恢复目标。冻结的 BigVGAN 定义原始合成路径，消息编码器将 16 比特消息映射为 16 个 128 维连续水印令牌，该令牌集合在各注入点共享。声码器中间特征作查询、令牌作键与值，经门控交叉注意力生成与特征同形的残差，以可学习标量门加权写回，门初值设为 0.02，特征维度与后续冻结层接口不变。BigVGAN 与 HiFi-GAN 在输入卷积后与前两级上采样后注入，DiffWave 则在第 10 与第 20 个残差块的最后两步逆扩散中注入，检测网络从波形重算梅尔谱并输出存在性对数几率与比特对数几率。关闭适配器即回到原始路径，开启则经同一冻结主干生成带水印语音，训练只更新编码器、适配器与检测器。

**关键实验与核心代价：** 在 LJSpeech 同一划分上，BigVGAN 原始路径与水印路径的感知语音质量评估（PESQ，越高越好 ↑）分别为 4.4089 与 4.3981，短时客观可懂度（STOI，越高越好 ↑）为 0.9969 与 0.9965，直接生成比特准确率（ACC，越高越好 ↑）为 1.0000。DiffWave 上本文方法 PESQ 为 3.3684，高于同条件 GROOT 的 3.2755，而 GROOT 的 ACC 为 0.9898，低于本文的 0.9995。8 组链式复合失真平均上，BigVGAN 实现 ACC 为 0.9778，高于 GROOT 的 0.8850。代价方面，DiffWave 配置需 1.22M 个可训练参数，HiFi-GAN 端到端时延为 20.72 ± 1.69 ms，低于 GROOT 的 123.89 ± 4.14 ms，而 DiffWave 水印路径 PESQ 较其原始路径从 3.4694 变为 3.3684。质量证据均为仪器与神经代理指标，非侵入式平均意见分预测器（DNSMOS，越高越好 ↑）与结构相似性（SSIM，越高越好 ↑）保持接近，原文未提供人工主观听测。

**适用边界与深读导览：** 结论成立依赖冻结主干、16 bps 主配置与已列攻击分布，跨域 LibriTTS 与 AISHELL-3 未再训练但仍限于朗读式语料，未覆盖强混响、真实重录与多人重叠等部署场景。时间广播假设每窗可独立解码，长静音或极端剪裁下的窗口有效性未经验证。建议对照下文同一声码器内消融与跨声码器失真分布，核查门控、注意力与共识各自在干净与压缩条件下的分工与失效点。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 冻结声码器扩展难：保真合成与可溯来源的矛盾

高保真神经声码器已成为文本转语音与音色转换系统的核心合成部件，实际部署时常以冻结参数运行以保证可复现性。这种冻结在稳定合成映射的同时，也锁死了来源追溯等下游能力的附加路径。若对整个生成器做全量微调，开销巨大且可能扰动原有声学映射。若在波形完成后外加后处理模块，则无法触及构造时频结构的上游表征。核心矛盾于是变为如何在不改动预训练主干的前提下为冻结模型附加可恢复的多比特水印能力。

事后水印把插入与合成割裂为两个独立阶段，代表性方法直接在完整波形上操作，黑盒移植方便，却无法利用声码器内部的中间声学表征。分发链路常包含压缩、移动端传输与剪裁等操作，叠加在波形表层的扰动容易在这些环节被削弱，导致来源判定不可靠。生成式水印把插入移入合成过程，但已有方案多绑定特定生成机制例如仅面向扩散合成的设计缺少同时覆盖前馈对抗网络与迭代扩散模型的通用接口。

理想的通用接口需要满足三项约束。其一把离散比特映射为连续条件以不改变特征维度的方式写入隐层声学特征并随局部声学上下文产生时变残差而非处处施加相同扰动。其二只优化消息编码器、注入适配器与检测恢复网络关闭适配器即精确回到原始合成路径实现参数级与输出级双重能力保留。其三把同一消息广播到整句语音的多个非重叠窗口并在判决端汇聚各区域证据以应对仅损伤局部时段的传输伪影。

原文把上述目标形式化为冻结声码器的能力扩展。给定梅尔频谱 \(m\) 与 \(K\) 比特消息 \(b\) 冻结参数 \(θ\) 定义原始合成路径可训练参数 \(φ\) 定义含水印合成路径输出分别记为原始波形与含水印波形。评测围绕四个问题展开分别为保真前提下的可恢复性跨前馈与迭代两类声码器的迁移能力对未见说话人与语种的泛化与传输失真承受力以及负载率与计算开销随配置的变化关系。

从贡献看方案同时覆盖生成内植入冻结适配多比特消息条件与跨架构共享接口四点。与事后系统操作完整波形不同与绑定特定合成机制或更新生成器的生成式方案也不同通用接口在前馈对抗网络与迭代扩散模型上保持令牌语义与恢复目标一致仅切换附着点从而避免为每种生成器重建消息通道。

### 外挂适配总览：冻结主干与消息条件残差的双路径

框架由四个耦合部分组成分别为冻结合成主干、消息条件特征适配接口、水印检测恢复网络与显式合成保持约束。梅尔频谱输入保持不变比特流先经编码器变为连续令牌再经多处适配器以门控残差写入中间特征。恢复网络从生成波形同时预测存在性与比特内容主干在整个训练中保持冻结。训练时对原始与含水印波形施加同一随机变换并在变换后计算窗口级、共识级与存在性损失梯度只更新水印侧模块。

为看清事后叠加与内生适配的本质差异需要对照 3 种范式的数据走向与传输后的判定结果。下图保留了压缩、移动端与剪辑操作环节并用不同底色区分来源未知、来源不可靠与来源可靠 3 条路径可据此定位改动发生在波形完成后还是中间特征层为理解冻结保留提供直观入口。

![原论文 Figure 1：Unlike post-hoc waveform processing, EchoSeal injects message-conditioned residuals into…](/audio-research-portal/images/papers/2612.21367/figure-1-30f71b551e6734a0.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：三种范式对照：普通生成、事后波形水印与冻结声码器内生适配的判定差异（原论文 Figure 1）。*

示意自上而下排列三个子图。上方普通生成从梅尔频谱经声码器得到生成波形经历传输后标注为来源未知。中间事后水印在生成波形后串接水印模块得到削弱的水印波形传输后标注为来源不可靠。下方内生适配把水印比特与梅尔频谱并行送入支持水印的冻结声码器直接生成稳健水印波形传输后标注为来源可靠。关键差异在于前者改动最终波形后者改动中间特征而保持输入不变。

双路径执行逻辑支撑能力保留。原始输出与含水印输出共享全部预训练主干参数仅消息编码器、适配模块与恢复网络可训练。第一阶段用无失真波形建立可解码的消息通道权重取 \(λ_{bit} = 10\)、\(λ_{pres} = 2\)、\(λ_{mel} = 0.5\) 与 \(λ_{stft} = 0.05\)。第二阶段从第一阶段初始化并引入攻击后监督时域广播模型追加 \(λ_{vote} = 10\) 优化重心从消息嵌入转向传输后可恢复性。推理时关闭适配器即走原始合成路径开启则在同一冻结主干上附加来源信息。

训练目标联合监督局部恢复共识解码存在判别与合成保持给定同一梅尔频谱原始输出作为加水印输出的参照目标以梅尔损失与多分辨率频谱损失约束声学与频谱偏离攻击感知训练时对两路波形施加同一随机变换并在变换后追加存在窗口级与共识损失梯度只更新水印侧模块与恢复网络。

### 令牌编码、门控注入与广播共识的分工

消息编码器把离散消息映射为连续水印令牌。三层感知机把 \(K\) 比特向量编码为 \(L_{p}\) 个 \(d_{p}\) 维令牌主配置用 16 个 128 维令牌表示 16 比特消息隐层维度为 256。同一套令牌向所有适配点共享为不同时间分辨率的隐特征提供统一消息表征各适配点仍使用独立投影层与独立可学习门以适配各自的特征分布与层级高度。

下图上半给出从比特到波形再到判决的完整闭环下半放大单个注入适配器的查询、键值与门控相加细节。图中用雪花标识冻结模块用火焰标识可训练模块并以实线与虚线区分前向数据流与损失信号流可据此追踪张量形状不变的写入位置与梯度更新边界。

![原论文 Figure 2：Overview of EchoSeal as a capability-preserving adaptation framework for frozen neural vocoders.](/audio-research-portal/images/papers/2612.21367/figure-2-7fa98cd430aad422.png)

*论文图 2：能力保留适配框架与单适配器放大：冻结主干多点注入与并行检测闭环（原论文 Figure 2）。*

上半显示梅尔频谱进入由多个连续块组成的冻结声码器主干每个块下方引出一个水印注入适配器令牌广播到全部适配器。主干输出分出适配器开启的水印波形与关闭的干净波形右侧检测器依次经过攻击增强、梅尔变换、卷积编码与全局池化再分出存在头与水印头并汇入训练损失。下半显示隐特征 \(H\) 经查询投影得到 \(Q\) 令牌 \(P\) 经键值投影得到 \(K\) 与 \(V\) 交叉注意力输出残差 \(ΔH\) 经门 \(g\) 缩放后与原特征相加得到 \(H'\) 形状保持一致可直接送入后续冻结层。

#### 门控交叉注意力与并行检测

设第 \(l\) 个适配点隐表征为 \(T_{l}\) 行 \(d_{l}\) 列查询来自声码器特征键与值来自水印令牌注意力结果经输出投影得到同形残差再乘以标量门 \(g_{l}\) 写回门初值为 0.02。时变查询使同一消息随局部声学上下文产生不同残差模式多处独立门在合成层级不同高度放置互补证据。恢复端把波形按对应声码器配置转回梅尔频谱经四阶段二维卷积编码器提取特征通道宽度为 32、64、128 与 256 全局平均池化后并行输出存在性对数几率与 \(K\) 维比特对数几率。两头并行而非硬门控避免一次存在误判压制本可恢复的消息。

#### 一秒信号走向与共识判决

以 1 秒输入为例追踪端到端走向。24 kHz 下 1 秒含 24,000 个采样点步长 256 对应约 93 帧 100 维梅尔频谱形状约为 100 行 93 列。22.05 kHz 下 1 秒含 22,050 个采样点约 86 帧 80 维梅尔频谱形状约为 80 行 86 列。前馈模型在输入卷积与前两次上采样后接适配器扩散模型在第 10 与第 20 个残差块的最后两次逆扩散步中启用适配器。标称负载率定义为 \(R = K / T\) bps 主实验统一在 16 bps 下比较。长语音被切分为多个完整窗口每窗独立输出比特对数几率共识在对数几率域取平均后经 S 形函数与阈值比较得到最终比特条件为输出 ≥ 0.5 时判为 1 等于 0.5 时同样判为 1。训练时窗口级与共识级同时受监督使各区域携带局部可解码证据又能互补支撑最终恢复。

共识估计取窗口对数几率平均后再经阈值判定训练同时监督窗口级与共识级预测使各区域携带局部可解码证据对数几率空间聚合则互补局部失真窗口交叉注意力从局部声学表示导出残差多附着点与独立门在不同层级放置互补证据检测器据此汇聚互补线索。

### 保真保持、干净恢复与传输失真下的收益代价

评测在训练与测试条件分离的前提下展开。训练用单说话人英语 LJSpeech-1.1 含 13,100 条约 24 小时语音。BigVGAN 用 24 kHz 下 100 维梅尔频谱 HiFi-GAN 与 DiffWave 用 22.05 kHz 下 80 维梅尔频谱步长均为 256。域外测试用多说话人英语 LibriTTS 与多说话人普通话 AISHELL-3 均未参与训练。保真用 PESQ、STOI、频谱 SSIM 与 DNSMOS 恢复用比特准确率存在检测用误报率、AUROC、EER 与低误报下的检出率。攻击训练用较轻子集测试用更强噪声网格、未见神经编解码与链式复合。本文未见人工听测仅用 DNSMOS 作为神经代理需与主观 MOS 区分看待。

#### 开销与参数压缩

为衡量轻量适配的实际代价下表完整呈现可训练参数量、水印模块体积与端到端推理时延的对照包含扩散基线与三个内生适配实现。该视角把参数压缩、存储占用与时延放在同一基准下比较可与后文保真收益对照阅读判断能力扩展是否真正轻量。

| Method | Trainable Params↓ | Watermark Module Size↓ | Inference Time↓ |
| --- | --- | --- | --- |
| GROOT | 250.28M | 954.75 MB | 123.89 ± 4.14 ms |
| Ours[DiffWave] | 1.22M | 4.82 MB | 103.14 ± 7.31 ms |
| Ours[HiFi-GAN] | 1.52M | 5.79 MB | 20.72 ± 1.69 ms |
| Ours[BigVGAN] | 1.98M | 7.55 MB | 95.15 ± 2.67 ms |

三个实现分别仅需 1.22M、1.52M 与 1.98M 可训练参数模块体积为 4.82 MB、5.79 MB 与 7.55 MB 相对 250.28M 参数与 954.75 MB 的 GROOT 约为 126 至 205 倍的参数压缩与 126 至 198 倍的存储压缩。时延上 Ours[HiFi-GAN] 最快为 20.72 ± 1.69 ms 低于 GROOT 的 123.89 ± 4.14 msOurs[DiffWave] 为 103.14 ± 7.31 msOurs[BigVGAN] 为 95.15 ± 2.67 ms。该压缩源于只训练外挂模块而不复制或更新完整合成主干关闭适配器即回到原始路径。

#### 干净恢复、保真与传输稳健

为聚焦无失真下的可恢复性下表精简汇总三个冻结主干上的干净语音比特准确率数值取自正文对主表的总结。该视角剥离传输失真与编解码重建的影响可与后文保真变化对照阅读判断内生适配是否在不损伤合成的前提下建立可靠消息通道。

| 实现 | 干净语音比特准确率 |
| --- | --- |
| DiffWave | 0.9995 |
| HiFi-GAN | 0.9968 |
| BigVGAN | 1.0000 |

三者在干净生成下均接近无误码 DiffWave 为 0.9995HiFi-GAN 为 0.9968BigVGAN 为 1.0000。相对各自冻结主干 BigVGAN 与 HiFi-GAN 的 PESQ 仅下降 0.0108 与 0.0039SSIM 下降 0.0072 与 0.0068。DiffWave 代价更大但仍比同主干的 GROOT 高 0.0929 的 PESQ 与 0.1189 的 DNSMOS。域外无额外训练时 LibriTTS 与 AISHELL-3 准确率分别为 0.9873 与 0.9710。16 种声学变换平均为 0.9810 至 0.991214 种编解码平均为 0.9703 至 0.98208 种链式复合平均为 0.9525 至 0.9778 最优 0.9778 高于 GROOT 的 0.8850。表末平均是对条件取宏平均整句共识是对窗口对数几率取平均两者层级不同。个别重采样与滤波下 AudioSeal 仍达 1.0000 略高于内生适配构成未胜出项。

攻击训练仅用较轻子集以免复现评测集例如高斯噪声训练多用 20 与 15 dB 条件测试则用 20、10 与 5 dB 的更强固定网格并额外加入未见神经编解码与链式复合每种复合先做一次声学变换再做一次编解码重建从而检验已变换波形上的二次退化。该分离使训练偏向保留经有损重建仍可存留的线索而非记忆评测组合。

### 五个消融对照隔离的因素与互补作用

消融在同一冻结 BigVGAN 与 16 bps 下进行，每次只替换或去掉一项设计，其余部件与超参保持不变。完整模型干净、声学平均与编解码平均准确率分别为 1.0000、0.9912 与 0.9820，PESQ 为 4.3981，SSIM 为 0.9677。该基准为后续单因素差异提供参照，多因素同变时只报联合差异，不做重复归因。

消息表征与注入方式决定保真与稳健的平衡。把三层感知机换为单层线性投影并在令牌位置复制，干净准确率跌至 0.8427，声学与编解码平均跌至 0.6335 与 0.5218，PESQ 与 SSIM 亦分别降至 4.2176 与 0.8874，说明共享连续令牌超出简单投影的价值。把令牌到特征的注意力换为通道级特征线性调制，干净准确率仍有 0.9820，但声学与编解码平均降至 0.9120 与 0.8780，PESQ 与 SSIM 降至 4.1540 与 0.9150。固定注入门在初值则使 PESQ 从 4.3981 降至 3.8126，编解码平均从 0.9820 降至 0.6643，表明固定残差尺度无法兼顾消息强度与合成保持。

时间维聚合与第二阶段监督互补。去掉窗口间对数几率共识，干净准确率仅变化 0.0005，声学与编解码平均分别下降 0.0840 与 0.1574，说明共识主要在传输失真后起作用。去掉攻击训练，PESQ 与 SSIM 反而微升 0.0054 与 0.0037，声学与编解码平均却下降 0.3088 与 0.5137，支撑两阶段策略。负载率从 8 bps 增至 64 bps 时，8 至 32 bps 无误码，48 bps 为 0.9986，64 bps 为 0.9772，PESQ、SSIM 与 DNSMOS 分别仅下降 0.0223、0.0144 与 0.0261，主配置 16 bps 在保真与容量间取得平衡。

### 假设边界、未验证条件与复现前提

#### 适配前提与部署边界

方法的有效性建立在冻结合成主干保持不变这一前提上。预训练声码器定义原始合成路径并在训练中保持冻结，仅消息编码器、注入适配器与恢复网络参与优化，参数级保持与输出级贴近共同约束合成行为。关闭适配器即回到原始路径，开启适配器则在同一冻结主干上附加可恢复的来源信息。这种分离使能力参数独立于合成参数，但也要求冻结主干事先确定，适配位置需按模型家族人工选定，无法自动发现最优插入点，跨设备部署仍需逐一确认接口一致。

前馈模型与扩散模型的接线方式不同，但共享同一水印接口。前者接在输入卷积与前两次上采样之后，后者接在第十个与第二十个残差块并作用于最后两次逆扩散步，所有实现共享同一令牌语义、交叉注意力运算与门控残差形式，区别仅在附着点。这种选点尚未在其他声码器上验证，也未覆盖分块流式、前视缓存与实时调度的部署约束，分辨率与传播动力学差异仍需逐一适配，跨架构迁移目前仍依赖人工经验而非统一搜索。

训练执行分为两个阶段，职责分工明确。第一阶段使用无失真波形，在合成保持损失下建立可解码的消息通道，约束加水印输出贴近原始输出，原始输出直接作为同一声学条件下的参照目标。第二阶段从前一阶段初始化并引入攻击后监督，将优化重心从消息嵌入转向传输后恢复，同一随机变换同时作用于原始与加水印波形。攻击训练仅用较轻子集，例如高斯噪声训练多用 20 与 15 dB 条件，而测试采用 20、10 与 5 dB 的更强固定网格，并额外加入未见神经编解码与链式复合情形，但仍无法穷举真实分发中的全部组合与说话风格。

时间广播与一致解码承担跨区域证据汇总，是应对局部失真的关键。同一消息被广播至多个互不重叠窗口，每个窗口独立产生比特对数几率，语句级估计取窗口平均后再经阈值判定，训练同时监督窗口级与一致预测。这种安排使各区域携带局部可解码证据，对数几率空间聚合则互补局部失真窗口，交叉注意力从局部声学表示导出残差，多附着点与独立门放置互补证据。该机制解释了链式失真下仍能保持恢复的原因，但窗口划分与聚合方式需与部署时长匹配，长短不一的语句仍需进一步验证。

#### 评测口径与复现说明

评测口径亦存在边界，需与主观听感区分看待。本文未见人工听测，仅用 DNSMOS 作为非侵入式平均意见分预测，客观保真仍以感知语音质量评估与短时客观可懂度等指标为辅，频谱结构相似性在各声码器原生采样率下计算。存在检测在域内误报率为 0.000，AUROC 为 1.000，域外最难的 LibriTTS 录制参考误报率为 0.008，AUROC 为 0.997，低误报下检出率仍保持 0.908 至 0.946，但存在性判决阈值的具体数值原文未披露。除时延以均值加减标准差报告外，准确率与保真指标未见方差与置信区间，失效案例也未系统归因。

数据配置决定了结论的适用范围。训练用 LJSpeech-1.1 单说话人英文语料约 24 小时语音，域外评估用多说话人英文 LibriTTS 与多说话人普通话 AISHELL-3 且均未参与训练，录制参考、无水印合成与加水印合成在同一梅尔输入下对比。BigVGAN 用 100 维梅尔频谱在 24 kHz 下合成，HiFi-GAN 与 DiffWave 用 80 维梅尔频谱在 22.05 kHz 下合成，三者跳长均为 256，主配置以 16 bps 比较各方法，跨语种与跨说话人的下降需结合声码器自身质量与水印引入变化一并理解。

复现需区分数据、算力与成品三类条件。冻结声码器、附加水印模块训练代码与权重下载的公开可用情况尚无法确认，读者不宜默认已有可直接下载的完整系统。训练需三块 NVIDIA GeForce RTX 3080 Ti GPU 以混合精度完成，批量大小为每卡一条语句，随机种子与优化器设置以正文记载为准。推理时延与模块体积以原文表格为准，前视延迟与实时率原文未披露，所给材料未见附录，缺失部分不宜自行补写替代配置，引用时应以正文记载的损失权重与两阶段安排为准。

负载与开销的权衡同样值得注意。BigVGAN 主干在 8 至 32 bps 区间未见比特错误，48 bps 准确率为 0.9986，64 bps 准确率为 0.9772，感知语音质量评估与结构相似性等随码率上升仅小幅下降，主配置在 16 bps 取得平衡。最轻配置仅需 1.22M 可训练参数，模块体积为 4.82 MB，HiFi-GAN 变体端到端时延最低，上述数值均以原文表格为准。未来工作设想把同一轻量接口推广到说话人、情感与口音控制，同时保持冻结合成质量，该方向尚未验证，不宜视为已有结论。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：BigVGAN 在 24 kHz 下用 100 维梅尔频谱，HiFi-GAN 与 DiffWave 在 22.05 kHz 下用 80 维梅尔频谱，步长均为 256，主实验标称负载率为 16 bps，扩展测试覆盖 8 bps 至 64 bps，前视延迟与 RTF 原文未披露
- **训练与评测数据**：训练用 LJSpeech-1.1 单说话人英语约 24 小时共 13,100 条，评测用多说话人英语 LibriTTS 与多说话人普通话 AISHELL-3 且均未参与训练
- **算力与训练耗时**：三块 NVIDIA GeForce RTX 3080 Ti GPU 混合精度训练，每块批大小为 1，随机种子为 1234，推理时延以均值加减标准差报告
- **核心超参数与配置**：AdamW 优化器学习率 10−4，动量参数为 0.8 与 0.99，权重衰减 10−4，梯度范数裁剪阈值为 100，干净训练损失权重为 10、2、0.5 与 0.05，时域广播模型追加 10，门初值为 0.02，注意力维度 128 四头
- **推理速度与部署开销**：可训练参数量 1.22M 至 1.98M，模块体积 4.82 MB 至 7.55 MB，端到端时延 HiFi-GAN 实现 20.72 ± 1.69 ms，DiffWave 实现 103.14 ± 7.31 ms，BigVGAN 实现 95.15 ± 2.67 ms，对照基线 123.89 ± 4.14 ms
- **开源产物与协议状态**：原文说明使用公开的预训练声码器作为冻结主干，附加水印模块的代码、权重与演示的公开状态原文未披露，所给材料未见可用下载，系统不可直接运行
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.21367v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：BigVGAN 水印路径 PESQ 仅降低 0.0108 且干净 ACC 达 1.0000，8 组复合失真平均 0.9778 显著高于 GROOT 的 0.8850。

- 核心优势：同一冻结 BigVGAN 下保留完整模型与五个变体的直接消融，量化了令牌编码器、门控与共识的分工差异。

- 核心优势：未再训练下 LibriTTS 达 0.9873、AISHELL-3 达 0.9710，三声码器干净 ACC 均不低于 0.9968 且声学平均不低于 0.9810。

- 主要短板：质量证据仅有 PESQ、STOI、SSIM 与神经代理 DNSMOS，原文未提供人工主观听测盲测协议与置信区间。

- 主要短板：EnCodec1.5 kbps 下三组 ACC 降至 0.8231 至 0.8691，且 DiffWave 水印 PESQ 较原始路径从 3.4694 降至 3.3684。

- 主要短板：ACC 分母按比特还是话语平均未明确，跨攻击平均权重未说明，存在性判决阈值具体数值亦未报告。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
