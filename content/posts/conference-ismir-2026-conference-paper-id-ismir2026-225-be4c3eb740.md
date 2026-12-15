---
title: "Phase-Based Onset Enhancement for Piano Transcription in Ensemble Settings"
date: 2026-12-15
draft: false
description: "合奏中强持续音在幅度上掩蔽弱钢琴起音，本文以相位差显著性增强区间打分，在三重奏与协奏曲上提升召回与 F1，代价是新增显著性分支与力度估计仍不稳定。"
tags: ["数据集", "时频分析", "Transformer", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "相位突变如何帮助合奏中的钢琴转录"
paper_digest_original_title: "Phase-Based Onset Enhancement for Piano Transcription in Ensemble Settings"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-225"
paper_digest_workbench_source_sha256: "fea4551ff86c11c4e8fdd97fbc55a9856f01bb09e57d2e599278a513ecd8acda"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_225.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1q6m5cB7E7MDnHnBZX1_LhNlSFO1Oy4nd&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "合奏中强持续音在幅度上掩蔽弱钢琴起音，本文以相位差显著性增强区间打分，在三重奏与协奏曲上提升召回与 F1，代价是新增显著性分支与力度估计仍不稳定。"
paper_digest_reader_sections: [{"heading":"合奏中弱钢琴起音为何被强持续音掩蔽","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支区间打分与相位显著性增强全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"相位差显著性计算、起音头与区间分数相加","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三重奏与协奏曲上的召回增益与踏板差异","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"一阶相位差、二阶相位差与纯响度对照","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Electronics and Telecommunications Research Institute (ETRI), Daejeon, South Korea","Kim Jaechul AI Graduate School, KAIST, South Korea"],"name":"Hyemi Kim"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Jiyun Park"},{"affiliations":["Kim Jaechul AI Graduate School, KAIST, South Korea","Graduate School of Culture Technology, KAIST, South Korea"],"name":"Juhan Nam"}]
paper_digest_abstract_sha256: "30765ab32b4a4be5dd21b86a3df905d7742c1824d902fa3f4f84f1f31dbf7caf"
paper_digest_sidecars: {"citation.bib":{"sha256":"5c1fe87f3c823dc149506d02de9e47dfc4d4d436599d0ad59d14d0eb84d1763d","url":"/audio-research-portal/client/papers/2026-12-15/conference-be4c3eb7403a6212ed1cf0d8/citation.bib"},"citation.json":{"sha256":"20898495e1c63746709f636d646dcb46bf46ccc589a92baac2b179873768e0cc","url":"/audio-research-portal/client/papers/2026-12-15/conference-be4c3eb7403a6212ed1cf0d8/citation.json"},"citation.ris":{"sha256":"d46f0b9ce1d349a8fa38b920557799b3aa043b0180006dade708d71d725ff494","url":"/audio-research-portal/client/papers/2026-12-15/conference-be4c3eb7403a6212ed1cf0d8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"29a62fe48c631a0a9e1e9d62df831e2501adb3847a8063a5a9e998920ade5311","url":"/audio-research-portal/client/papers/2026-12-15/conference-be4c3eb7403a6212ed1cf0d8/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-225"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_225.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1q6m5cB7E7MDnHnBZX1_LhNlSFO1Oy4nd&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0f993138450e56fa6f83261addea0c8afc702a148965c2b5e3d5b3b87322c7da"
paper_digest_api_reader_plan_sha256: "99184b267c558897f286048d9435de0d75652be33f5b8f90f687559c9303e1f7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d4a2b6aad0f4f0084b5b00cd85bbf22dbdd29b3d3787936b4714d09735ce360e"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "362083967dbc1ae7c0ce4d1bcfb6fda617c814d1e3a3215ed3acee4a1ac8c188"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d902f910545c39873e9d41120cdc544df21ddd3fcb384f27b639033e36a00a4b"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3877e4bf93a40f3e27c44c46b7fb5cbd846b5a22d07fdce3cf4104fb52e2c700"
paper_digest_api_reader_resource_count: 3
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.time-frequency","label":"时频分析"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "时频分析"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 相位突变如何帮助合奏中的钢琴转录

> 英文题目：*Phase-Based Onset Enhancement for Piano Transcription in Ensemble Settings*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-225`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_225.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1q6m5cB7E7MDnHnBZX1_LhNlSFO1Oy4nd&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing) → [时频分析](/audio-research-portal/papers/?concept=method.time-frequency)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.5/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Hyemi Kim：Electronics and Telecommunications Research Institute (ETRI), Daejeon, South Korea；Kim Jaechul AI Graduate School, KAIST, South Korea
- Jiyun Park：Graduate School of Culture Technology, KAIST, South Korea
- Juhan Nam：Kim Jaechul AI Graduate School, KAIST, South Korea；Graduate School of Culture Technology, KAIST, South Korea

## 📌 核心摘要

**问题与瓶颈：** 钢琴转录的输入是包含钢琴与其他乐器的混合录音，输出是钢琴音符的起音（onset，指音符起始时刻的能量突发）、偏移、音高与力度，以及延音踏板状态。独奏场景下基于对数梅尔谱或常数 Q 变换的幅度表示已取得很高精度，但在三重奏与协奏曲等合奏场景中，当乐队以高能量持续音保持而低能量钢琴起音同时出现时，两者在频域的幅度分量重叠，起音特征被掩蔽。同音高或谐波重叠时该失效更严重，仅靠多乐器数据增广仍难以区分钢琴与其他声部。相位在持续强音段相对稳定，而新的钢琴激励会带来任意初相，造成同频带内的突发相位变化，这为幅度失效提供了互补线索。

**核心思路与方法架构：** 本文的实质增量是保留 Transkun 半马尔可夫条件随机场（semi-CRF，将转录建模为非重叠时间区间序列的结构化预测，无需帧级后处理）的区间打分骨干与梅尔表示，仅增加一路相位起音显著性分支。沿一条 44.1 kHz 混合录音样本看，信号先经窗长 4096 点、跳长 1024 点的短时傅里叶变换（STFT，用于联合分析随时间变化的频率结构）得到极坐标表示 \(X(f, t) = |X(f, t)|e^{j\phi(f, t)}\)，其中 \(|X|\) 为幅度，\(\phi\) 为相位，下标 \(f\) 为频点，\(t\) 为帧序号。一阶相位差 \(\Delta\phi(f, t) = \arg e^{j(\phi(f, t)-\phi(f, t-1))}\) 度量相邻帧的相位变化，显著性定义为 \(S(f, t) = |\Delta\phi(f, t)| \cdot |X(f, t)|^{\gamma}\)，\(\gamma\) 取 1 以抑制噪声起伏并突出真实起音。\(S\) 经由层归一化加两层线性层与 GELU 激活的多层感知机起音头得到每一帧与 88 个琴键的起音概率 \(p_{onset}(i, p)\)，经对数变换的相位起音分以权重 \(\lambda_{phase} = 100\) 加到梅尔区间分上，且同一始发帧 \(i\) 的所有区间共享该加项。踏板仅改变衰减而不引入新激励，相位连续性得以保持，因此 2 个踏板控制的分数图不做该增强，训练以条件似然加属性损失加起音二元交叉熵联合优化，推理沿区间序列解码。

**关键实验与核心代价：** 在 MAESTRO v2 Trio 子集的音符起音 F1 上，Transkun 为 93.6%，Transkun-Phase 为 94.7%，后者高于前者。同一划分的音符起音加偏移 F1 为 82.2% 对 83.9%，后者高于前者，音符起音加偏移加速度 F1 为 80.8% 对 82.8%，后者高于前者。在 PCD-K 上的音符起音 F1 为 87.9% 对 90.5%，后者高于前者，音符起音加偏移 F1 为 68.1% 对 71.0%，后者高于前者。消融中 MAESTRO v2 Trio 的音符起音 F1 为纯幅度 93.96 对一阶相位组合 94.83，后者高于前者，而 PCD-K 的音符起音加偏移加速度 F1 为一阶组合 57.41 对纯幅度 57.85，后者略高于前者，构成例外。评测均采用 mir_eval 音符与踏板指标，起音容差为 50 ms，偏移容差为 50 ms 与音符时长 20% 中的较大者，力度容差为 0.1，未做人工主观听测。训练需 500K 次迭代、批量为 8，在单张 NVIDIA RTX 4090 上约 6 天，论文未报告推理时延或实时率。

**适用边界与深读导览：** 结论成立前提是古典三重奏与协奏曲的合奏录音、Disklavier 单房间录制与等电平混音，Symphony 增广的随机增益范围与真实舞台声平衡仍有差距，其他风格与真实音乐厅混响未覆盖。PCD-K 踏板与帧级在混合输入可比行中论文报告最优为环境声增广的 Transkun_Aug 而非本文方法，速度估计在复调下本身定义不清，作者将其归为推测而非实测因果。深读可沿持续强音下相位不连续如何挽回漏检的召回增益追踪起音头与区间分的相互作用，并对照踏板与速度两处例外判断相位线索的适用边界。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/yujia-yan/transkun> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/mimbres/YourMT3> — 链接可访问（HTTP 200）

- 论文所列链接：<https://zenodo.org/records/21528883> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 合奏中弱钢琴起音为何被强持续音掩蔽

独奏钢琴转录已在 MAESTRO 等高精度采集数据集上达到很高精度，区间结构预测等方法可直接优化音符级事件，无需帧级后处理。然而，当钢琴与小提琴、大提琴或完整管弦乐队同台时，响度占优的持续音会掩蔽相对微弱的钢琴起音，尤其当两者音高相同或泛音重叠时，幅度谱重叠使区分变得困难，这是本文要解决的核心矛盾。

下面的谱例取自拉赫玛尼诺夫第二钢琴协奏曲，上方两行是钢琴声部的快速上行经过句，下方两行是弦乐声部以极强力度保持的长音伴奏。请先对照上下声部的进入时刻与力度记号，体会弱起音与强持续音在同一时段重叠的掩蔽条件，并注意上方密集音型与下方长音在时值上的差异。

[![原论文 Figure 1：An excerpt from the score of Rachmaninoff’s Piano Concerto No.2, with piano (upper) and orchestra…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/103e4cdf37ae/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/103e4cdf37ae/figure-1.png)

*论文图 1：拉赫玛尼诺夫第二协奏曲谱例，上为钢琴经过句，下为弦乐持续伴奏（原论文 Figure 1）。*

该谱例中，钢琴在高音区以连续的快速音型爬升，每个新音的能量远低于已经建立的管弦乐背景。弦乐以长音维持和声，基频与泛音与钢琴部分重叠时，对数梅尔谱的幅度分量几乎看不到新增峰，起音在幅度轴上被淹没，这说明仅依赖响度难以在合奏中检出钢琴进入点。

相位变化提供互补线索，持续强音在同一频带内相位演变相对平稳，而钢琴击弦带来任意初相，使相邻帧间相位出现突变。即使幅度被压制，相位差仍可能跳变，因此联合幅度与相位有望增强起音显著性。为验证这一想法，需要毫秒级精确的合奏标注，而独奏数据集与乐谱对齐的近似标注均不满足要求，这推动了三重奏子集挖掘与协奏曲重录。

### 双分支区间打分与相位显著性增强全景

#### 区间打分基线与交响乐增广

本文以 Transkun 作为转录骨干，该模型把钢琴转录表述为基于神经半马尔可夫条件随机场的区间结构预测，不再分别估计起音、偏置与帧激活，而是对所有可能时间区间打分，在互不重叠的事件序列上定义概率模型。训练时最大化条件似然并附加力度与起止精修等属性损失，推理时直接输出音符事件，无需后处理，同时支持踏板预测，这是多乐器转录方法通常不具备的能力。

为提升合奏鲁棒性，训练时把 MAESTRO v3 中的钢琴音轨与管弦乐音轨按随机增益混合，控制相对电平。作者收集 Symphony 数据集，覆盖弦乐、木管、铜管与打击乐，包含 20 首曲目的 12 位作曲家并补充大量莫扎特交响曲，共 13 位作曲家，总时长约 25 小时。训练与验证按 9 比 1 划分，验证用混合一次生成后固定，保证选择检查点的标准稳定。

#### 双分支架构与比较配置

下面的架构示意展示了本文双分支流程，下路处理梅尔谱得到区间分数，上路利用短时傅里叶变换幅度与相位计算起音显著性，两路在加法节点汇合后送入解码器。请注意红色箭头与红色框标出的 88 个琴键增强位置，这是理解相位作用去向的关键。

[![原论文 Figure 2：Overview of the proposed model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/103e4cdf37ae/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/103e4cdf37ae/figure-2.png)

*论文图 2：双分支转录架构，上路增强起音显著性，下路计算区间分数后相加解码（原论文 Figure 2）。*

图中左侧输入为包含钢琴与弦乐等乐器的混合音频，下路梅尔谱经上下文模型与分数模型得到每个起止组合的区间分数，上路短时傅里叶变换幅度与相位经显著性模型得到每帧每音高的起音概率。两者相加后，解码器在 88 个琴键与 2 个踏板控制上选择互不重叠的事件序列，再经精修模块调整起音、偏置与力度，红色框强调增强仅作用于琴键而不作用于踏板。

下表梳理参与比较的系统在附加训练数据与推理输入上的差异，其中下界与上界分别对应同一 Transkun 在混合音频与独奏音频上的表现，前者反映合奏难度，后者反映独奏理论上限。为判断训练规模、数据增广类型与推理条件是否对齐，请重点对照附加数据集一列与输入一列，再进入后文的性能讨论。

| Model | Additional Datasets | Input |
| --- | --- | --- |
| Lowerbound Transkun [2] | − | Mixture |
| Kong [4] | Piano Trio | Mixture |
| YourMT3+ [16] | Multi Inst. | Mixture |
| Transkun_Aug [2] | Environmental Sound | Mixture |
| Transkun [2] | Symphony | Mixture |
| Transkun-Phase (Ours) | Symphony | Mixture |
| Upperbound Transkun [2] | − | Piano Solo |

从对照可见，除下界与上界不使用附加数据外，其余系统均在混合音频上推理。Kong 模型已在 MAESTRO v2 上见过三重奏子集中的 5 首曲目，因此在该子集上不参与公平比较。YourMT3+ 使用多乐器数据，Transkun_Aug 使用环境声音增广，而 Transkun 与本文 Transkun-Phase 均在 MAESTRO 与 Symphony 相同配置下训练，保证差异仅隔离相位分支。

### 相位差显著性计算、起音头与区间分数相加

#### 显著性计算与分数相加

输入音频的短时傅里叶变换可写为极坐标形式，幅度记为 \(|X(f, t)|\)，相位记为 \(\phi(f, t)\)，其中 \(f\) 为频率序号，\(t\) 为时间帧序号。一阶相位差通过复数 \(e^{j(\phi(f, t)-\phi(f, t-1))}\) 取辐角得到，记为 \(\Delta\phi(f, t)\)，它刻画相邻帧间相位变化大小。当乐队保持高能量持续音时对应频带相位相对稳定，相位差接近零，而钢琴击弦引入任意初相位，同一频带出现突变，该量随之增大。

显著性定义为 \(S(f, t)=|\Delta\phi(f, t)|\cdot|X(f, t)|^{\gamma}\)，其中 \(\gamma\) 取 1，用幅度加权压制噪声引起的抖动，突出真实起音事件，而非仅依赖相位变化。这种相乘分工使弱起音在幅度重叠处仍保留可检测线索，持续强音下的稳定相位则被压低。显著性图形状为频率维乘时间维，后续经起音头映射为概率，原文未给出起音头隐层宽度与数值稳定常数 \(\varepsilon\) 的具体取值。

显著性图经起音头得到每帧 \(i\) 与每个音高 \(p\) 的起音概率 \(p_{\mathrm{onset}}(i, p)\)，起音头为层归一化后接两个线性层、中间夹 GELU 激活的多层感知机，输出对数几率后经 S 形函数压缩。该分支只为 88 个琴键输出概率，不为 2 个踏板控制输出，因为踏板只改变衰减而不破坏相位连续性。最终区间分数为梅尔分支分数与相位分支分数之和，相位项为起音概率取对数并加入极小常数，权重 \(\lambda_{\mathrm{phase}}\) 取 100 以匹配区间分数尺度。

这种只增强琴键而不增强踏板的划分来自激发方式差异。音符起音带来新的振动激发，初相位任意，因而在同一频带形成突变，相位差与幅度相乘后显著性抬升。踏板事件只延长已有振动的衰减过程，相位连续性得以保持，相位线索不再适用。幅度项负责音高归属，相位项只负责起音可信度，两者相加使弱起音在重叠谐波处仍能抬升对应区间的得分。

#### 区间解码与分段推理分工

作为转录骨干，本文沿用 Transkun 模型的半马尔可夫条件随机场区间打分框架，不再分别估计起音、偏移与帧激活再做后处理，而是对所有可能时间区间直接打分，并以非重叠事件序列的概率模型解码。新版以缩放内积代替多层感知机区间打分以提升计算效率，并采用仅编码器变换器骨干。梅尔谱分支提供常规音高与时值证据，相位分支只在起音处加分，两者相加后进入同一区间解码。

同一起始帧 \(i\) 的所有区间共享同一相位加分，使对齐到可能起音位置的区间整体抬升，解码器从中选择最优事件序列。这种融合不是从混合中反向分离出钢琴，而是前向增强疑似起音区间的得分，推理时直接对混合音频打分。幅度证据决定音高归属，相位证据决定起音可信度，两者分工使弱起音召回提升，而不直接改变力度与偏移精修的估计方式。

以 44.1 kHz 音频为例，每秒包含 44100 个采样点，按窗长 4096 点、跳长 1024 点做短时傅里叶变换，每秒得到约 43 帧，频率维为 2049 点。幅度经梅尔滤波压缩为 229 个频带，覆盖 30 Hz 至 8000 Hz，相位差保持相同帧率。该设计对应训练与推理的分工，训练以二元交叉熵监督起音头，以条件似然监督区间序列，推理则将两路分数相加后解码。

训练目标为 \(L=L_{\mathrm{CRF}}+L_{\mathrm{attributes}}+L_{\mathrm{onset}}\)，其中第一项最大化真实事件序列的条件似然，第二项覆盖力度与起止精修，第三项为预测概率与真实起音标签间的二元交叉熵。这里的混合是在训练时由干净钢琴与交响乐前向叠加得到，而非从混合中反向分离。原文未说明冻结范围，三个损失联合优化骨干与显著性分支。推理与训练均按 16 秒分段处理，偏置用踏板信息延长，验证集取起音 F1 最高检查点，流式前瞻与显存开销原文未披露。

训练时的叠加与推理时的打分方向相反，不可混淆。训练以干净钢琴叠加交响乐构成混合，用条件似然与二元交叉熵联合优化，验证时一次性生成固定混合并按起音 F1 选择检查点。推理不对混合做检索式分离，也不重估混合比例，而是直接计算梅尔分数与相位加分之和并解码。音符偏移在训练与推理中均用踏板信息延长，使时值标注与解码保持一致，所给材料未见附录。

### 三重奏与协奏曲上的召回增益与踏板差异

#### 评测协议与三重奏增益

评测采用 mir_eval 的帧级与音符级标准，起音容差为 50 ms，偏置容差取 50 ms 与音符时长 20% 中的较大者，力度容差为 0.1，训练与推理均用踏板信息延长偏置。比较覆盖混合输入的下界、独奏输入的上界与多个公开预训练模型，Kong 因见过三重奏子集多数曲目而在该子集上排除，保证公平。指标均为精确率、召回率与 F1，方向为越高越好，全程无人工听测，缺失的听感结论不做推测。

在 MAESTRO v2 三重奏子集上，下界 Transkun 起音精确率低而召回率高，说明多数钢琴起音能被捕捉但误报多。Transkun 基线在 MAESTRO 与 Symphony 上训练后，起音、起音加偏置、起音加偏置加力度三项 F1 分别达到 93.6%、82.2% 与 80.8%。本文 Transkun-Phase 进一步提升至 94.7%、83.9% 与 82.8%，踏板帧级 F1 为 93.0%，踏板起音 F1 为 69.0%，在该子集上均优于其他对照。

#### 协奏曲分布与踏板表现

在 PCD-K 上，下界起音精确率仅为 50.6%，预训练模型中 Transkun_Aug 整体较好，YourMT3+ 在起音上略优于 Transkun_Aug。在相同 MAESTRO 与 Symphony 训练下，Transkun 基线三项 F1 为 87.9%、68.1% 与 52.8%，Transkun-Phase 提升至 90.5%、71.0% 与 55.5%，增益主要来自召回提升。Transkun_Aug 在帧级与踏板上仍保持最好，原文归因于环境声音增广对衰减与混响等能量细节的鲁棒性。

下面的音高直方图展示 PCD-K 数据集中钢琴音符按音高的事件计数，横轴从 A0 延伸至 C8，纵轴为事件数。请先观察中音区柱群较高、两端极低的整体形态，再注意黑白两色柱并存的现象，为理解曲目覆盖范围与样本稀疏位置做准备。

[![原论文 Figure 3：Pitch histogram of piano notes in the PCD-K dataset](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/103e4cdf37ae/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/103e4cdf37ae/figure-3.png)

*论文图 3：PCD-K 数据集钢琴音符音高直方图，横轴为音高，纵轴为事件数（原论文 Figure 3）。*

该图仅包含单个面板，横轴为音高从 A0 到 C8，纵轴为音符事件数，中音区从 C3 到 G6 附近柱群较高，两端从 A0 到 B1 与 C7 到 C8 附近柱高接近零。黑色与白色柱在多数音高上并存，但原文未说明两色区分条件，不宜推测为混响版本或演奏分组，整体形态表明协奏曲选段集中覆盖中音区，极端音区评估样本很少。

两套数据的共同趋势是相位增强带来召回提升，原文以拉赫玛尼诺夫第二协奏曲片段为例，说明在起音容差内匹配的音符区间被计为真正例，本文方法找回了基线漏检的真正例。踏板方面，三重奏上相位方法最好，协奏曲上环境增广更好，说明踏板依赖的衰减与混响细节与起音突变线索分属不同机制，不宜用同一增益解释。

### 一阶相位差、二阶相位差与纯响度对照

下表为消融精简展示，保留 MAESTRO v2 三重奏的三行与 PCD-K 的两行相位变体，输入记号中 A 表示幅度，\(|\Delta\phi|\) 表示一阶相位差幅度，\(|\Delta^{2}\phi|\) 表示二阶相位差幅度，列为帧级、起音、起音加偏置、起音加偏置加力度与踏板两项 F1。原文完整 Table 5（本精简表未列出）还包括 PCD-K 上纯响度一行，阅读时注意本表未覆盖该行，不据此对该行下结论。

| Dataset | Input | Fr | Piano Note O | Piano Note OF | OFV | Sustain Pedal Fr | Sustain Pedal O |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | A × \|∆ϕ\| | 90.82 | 94.83 | 84.33 | 83.27 | 93.00 | 69.46 |
|  | A × \|∆2ϕ\| | 90.50 | 94.58 | 84.13 | 83.13 | 92.54 | 68.59 |
|  | A | 90.18 | 93.96 | 83.03 | 81.96 | 91.39 | 66.94 |
|  | A × \|∆ϕ\| | 75.68 | 90.33 | 71.11 | 57.41 | 84.44 | 63.31 |
| PCD-K | A × \|∆2ϕ\| | 74.81 | 89.66 | 69.98 | 57.27 | 82.86 | 63.10 |

在 MAESTRO v2 三重奏上，一阶组合三项钢琴音符 F1 为 94.83%、84.33% 与 83.27%，帧级为 90.82%，踏板帧级为 93.00%，踏板起音为 69.46%，均高于二阶组合的 94.58%、84.13% 与 83.13% 以及纯响度的 93.96%、83.03% 与 81.96%。在 PCD-K 上，一阶组合起音 F1 为 90.33%，高于二阶的 89.66%，帧级 75.68% 高于 74.81%，踏板起音 63.31% 高于 63.10%，总体仍以一阶最好，二阶接近，纯响度在起音与踏板起音上出现明显下降。

例外出现在 PCD-K 起音加偏置加力度上，纯响度取得略高分数，原文指出这可能源于力度评价本身在复调中定义不清，MIDI 力度不直接对应感知响度，且跨录音的力度分布漂移未被指标捕捉。结合三重奏上纯响度全面落后，说明相位对起音与踏板起音的隔离作用稳定，而力度仍受分布外条件影响，不宜把单列小幅反超视为相位无效。

### 假设边界、未验证条件与复现前提

#### 适用假设与相位增强分工

本文假设合奏掩蔽主要来自高能量持续音对弱起音的幅度压制，幅度谱重叠使弱起音难以分辨，而相位突变可作为相对独立的线索。短时傅里叶变换写成幅度与相位相乘的极坐标形式，相邻帧相位差取复数辐角，用以捕捉新击弦带来的任意初相位跳变。起音显著度为相位差绝对值与幅度的幂次相乘，\(\gamma\) 用于压制噪声起伏并突出真实起音，起音头由层归一化加两层线性层与中间 GELU 激活构成，对每一帧与每一个琴键输出起音概率。

踏板事件只改变已发声振动的衰减特性，不引入新的激励，因而保持相位连续，故增强仅用于 88 个琴键的起音分支，不用于 2 个踏板控制分支。训练目标在半马尔可夫条件随机场似然与力度、起音修正、偏移修正等属性损失之外，另加起音二元交叉熵损失，推理时仍按区间序列解码并用踏板信息延长音符偏移。这种分工解释了召回率提升的来源，也限定了相位项的作用边界，其对力度与偏移精度的改善并不直接，极端持续强音下仍需依赖幅度分支的音高证据。

#### 合奏数据的构成与录制执行过程

为贴近三重奏与协奏曲场景，训练时将 MAESTRO v3 的钢琴轨与交响乐轨随机混合，并以随机增益控制相对电平。交响乐部分排除了钢琴，涵盖弦乐、木管、铜管与打击乐，收集自公开视频与乐谱网站，覆盖 20 部作品与 12 位作曲家，再补充较多莫扎特交响曲，共计 13 位作曲家，总时长约 25 小时，训练与验证按 9 比 1 划分。验证时混合一次生成后固定不变，选取音符起音 F1 最高者作为评测用检查点，该混合为前向叠加而非分离，推理时直接对混合音频打分。

原 PCD 从 15 部协奏曲精选 81 个 12 秒多轨选段，提供钢琴与乐队分轨、混音、乐谱与同步 MIDI，钢琴覆盖 4 种声学环境，乐队来自伴奏音轨合集。由于该 MIDI 经音频对齐得到而非键动作传感捕获，精度不足以支撑转录评测，本文才以 Disklavier 重演重录并同步采集音频与演奏 MIDI，用高精度键动作替代对齐标签。

PCD-K 在隔音室用 2 支麦克风在开盖上方录制 Disklavier 钢琴，音频与演奏 MIDI 同步采集。8 位研究人员参与演奏，其中 2 位主修钢琴演奏，演奏者戴耳机听 12 秒管弦乐片段同步合奏，必要时以 Logic Pro 软件中的提示音引导开始，出现同步偏差时手工调整对齐，混合时将钢琴与管弦乐按相等电平平衡。原有多地点多版本选段在本数据集中统一为单一环境单版本，得到 59 个选段，再新增拉赫玛尼诺夫与肖邦协奏曲选段 11 个，共计 70 个选段，并由原数据集声学工程师制作了混响版本。音高直方图两端接近零，极端音区样本稀少，相关结论外推需谨慎。

#### 评测条件、复现规格与未验证范围

输入按 44.1 kHz 采样计算短时傅里叶变换，窗长为 4096 点，跳长为 1024 点，由幅度与相位共同参与起音增强，另由 229 个梅尔滤波器在 30 Hz 至 8000 Hz 范围内构成对数梅尔谱作为常用输入，每段音频按 16 秒切分离线处理。优化器、学习率调度与梯度裁剪沿用 Transkun 配置，采用 AdaBelief 优化器，最大学习率为 \(4 \times 10^{-4}\)，权重衰减为 \(1 \times 10^{-2}\)，余弦退火调度并在开始阶段安排 5% 预热，裁剪阈值取过去 10000 次迭代梯度范数的 80% 分位数。\(\lambda_{\mathrm{phase}}\) 取 100 以匹配区间分数尺度，\(\gamma\) 取 1，批量为 8，迭代 500000 次，在单张 NVIDIA RTX 4090 上约需 6 天。

评测沿用常用容差，起音容差为 50 ms，偏移容差取 50 ms 与音符时长 20% 中较大者，力度容差为 0.1，训练与推理均用踏板信息延长音符偏移。MAESTRO v2 三重奏子集共 6 段录音，含钢琴、小提琴与大提琴，总时长约 2 小时 33 分钟，其中 5 段用于训练，1 段门德尔松作品用于测试。论文正文列出了 Transkun 仓库、YourMT3+ 体验空间与 Zenodo 上 PCD-K 数据集的网址，供读者查阅论文所引用的第三方页面，本方法自身的代码与权重尚无法确认公开可用，复现时应以原文披露为准，所给材料未见附录。

未验证范围包括实时流式、前瞻窗口与缓存策略，原文未披露往返时延、实时系数与显存占用。力度估计在复调中本就欠定义，音符响度依赖复杂音乐上下文，MIDI 力度并不直接对应感知响度，不同录音之间的力度分布差异也未被评测指标完全刻画。原文提及可扩展至多乐器转录、乐谱跟随与声源分离，但均未实测，不应视为已验证能力，且全程无人工听测，相关推广结论需谨慎对待。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率为 44.1 kHz，短时傅里叶变换窗长为 4,096 点，跳长为 1,024 点，对数梅尔谱为 229 个频带并覆盖 30 Hz 至 8,000 Hz，每段音频按 16 秒切分处理，实时系数与前瞻时延原文未披露
- **训练与评测数据**：训练使用 MAESTRO v3 钢琴音轨与 Symphony 交响乐约 25 小时随机增益混合，Symphony 覆盖 13 位作曲家并按 9 比 1 划分训练与验证，评测使用 MAESTRO v2 三重奏约 2 小时 33 分钟与 PCD-K 共 70 个选段
- **算力与训练耗时**：单张 NVIDIA RTX 4090 训练 500,000 次迭代，批量为 8，耗时约 6 天，验证混合一次生成后固定并选取起音 F1 最高检查点
- **核心超参数与配置**：AdaBelief 优化器，最大学习率为 \(4 \times 10^{-4}\)，权重衰减为 \(1 \times 10^{-2}\)，余弦退火调度并含 5% 预热，梯度裁剪取过去 10,000 次迭代范数的 80% 分位数，相位权重为 100，幅度指数为 1
- **推理速度与部署开销**：按 16 秒分段离线解码并经精修输出 88 个琴键与 2 个踏板事件，偏置用踏板信息延长，参数量、实时系数、时延与显存占用原文未披露
- **开源产物与协议状态**：论文正文给出 Transkun 仓库、YourMT3+ 体验空间与 Zenodo 上 PCD-K 数据集网址，本方法训练代码与权重是否公开以及系统能否直接运行原文未明确说明
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 MAESTRO v2 Trio 音符起音 F1 由 93.6% 提升至 94.7%，起音加偏移由 82.2% 提升至 83.9%，同训练同输入隔离相位增益。

- 核心优势：在 PCD-K 音符起音 F1 由 87.9% 提升至 90.5%，起音加偏移由 68.1% 提升至 71.0%，跨三重奏到协奏曲泛化一致。

- 核心优势：经 Disklavier 重演同步采集 70 片段 PCD-K 精确 MIDI 并经 Zenodo 公开，提供可复用协奏曲评测基准。

- 主要短板：在 PCD-K 踏板帧级与起音预测上环境声增广 Transkun_Aug 最优，本文方法未在该两项上最优，存在适用边界。

- 主要短板：消融中 PCD-K 音符起音加偏移加速度 F1 一阶组合 57.41 低于纯幅度 57.85，构成相位未带来增益的例外。

- 主要短板：缺统计显著性检验，且 λ_phase 与 γ 无敏感性曲线，Symphony 增益范围与单房间等电平混合限制外推。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
