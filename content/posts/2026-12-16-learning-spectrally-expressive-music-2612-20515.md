---
title: "Learning Spectrally Expressive Music Representations through Frequency-Dependent and Structure-Preserving Spectrogram Modeling"
date: 2026-12-16
draft: false
tags: [音频编码, 音乐生成, 神经编解码与离散单元, 自回归模型]
categories: [论文速递]
description: "音乐信息随频率非均匀分布且常规降采样易损瞬态，本文用子带骨干加双分支与自适应采样学谱码元并按谱依赖半自回归生成，在展示的频带误差与配对谱一致性上占优，代价是编码延迟与显存上升。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20515"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "按频率倾斜容量并保住瞬态的音乐谱表征与生成"
paper_digest_original_title: "Learning Spectrally Expressive Music Representations through Frequency-Dependent and Structure-Preserving Spectrogram Modeling"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20515v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20515v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20515v1.pdf"
paper_digest_version_manifest_sha256: "1ca15c121dd323640d952f71cd0cedae6968f00c9cb95527d7dae8217b693dea"
paper_digest_primary_task: "音频编码"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-coding","label":"音频编码"},{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.neural-codec","label":"神经编解码与离散单元"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"}]
paper_digest_primary_method: "神经编解码与离散单元"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "音乐信息随频率非均匀分布且常规降采样易损瞬态，本文用子带骨干加双分支与自适应采样学谱码元并按谱依赖半自回归生成，在展示的频带误差与配对谱一致性上占优，代价是编码延迟与显存上升。"
paper_digest_reader_sections: [{"heading":"宽频带非均匀分布与瞬态保持的矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MuseCodec 全景与分组量化版图","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"子带骨干、双分支采样与分阶段自适应选相","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三维结构化半自回归生成与交错推理","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"压缩保真、生成质量与时频动态一致性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"采样、量化与解码简化的增量贡献","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China"],"name":"Fei Shi"},{"affiliations":["National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China"],"name":"Weiping Tu"},{"affiliations":["National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China"],"name":"Yuhong Yang"},{"affiliations":["National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China"],"name":"Huiyu Zhang"},{"affiliations":["National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China"],"name":"Yang Yang"}]
paper_digest_abstract_sha256: "c57e4c51c2421297236650a861bdc4d95496691dfcbf861962607ad6f867bd99"
paper_digest_sidecars: {"citation.bib":{"sha256":"5fd4e0b6745aa35006fea85dc0ce81e7b677af89e1bc38d380e44a96bfd10084","url":"/audio-research-portal/client/papers/2026-12-16/2612-20515/citation.bib"},"citation.json":{"sha256":"8f135276c7c00b35e953b9785ceeb66f28baa15fc78fdb63d1b90d9925372391","url":"/audio-research-portal/client/papers/2026-12-16/2612-20515/citation.json"},"citation.ris":{"sha256":"c4e70608b2d8bf2fcd5ae0e8de4eb4fe985cbf7514f55325baa18396a1da32e5","url":"/audio-research-portal/client/papers/2026-12-16/2612-20515/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"79df23204c1cc68bc769bcf732cdedd73b752db2595f6fdc66c8c0ecfe782fbe","url":"/audio-research-portal/client/papers/2026-12-16/2612-20515/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "19d1e6b75bb519c57cee95be6ae9228056de407400794fbaae0002009399b16a"
paper_digest_api_reader_plan_sha256: "660d774672632d9717664f67184de3b98344bea280310b4f562420d68e7c53ae"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9b7042f99d5771c2773d77b06f2f6e8d836df10c25ac0493ba47ff2e357b61e7"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1090f0dbab6732d6b4d5ce33fcfbccbbdf4424cec364b3e535c04aa9e5ad9c67"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0d690b872bb393ea1de7391d5e4748ac14343a65e488b8ef9d850ef079a25737"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b26462a05fa6ba0497c0f8acccbaadfe0135f3ddf4164548c4b862f51bb3f462"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 按频率倾斜容量并保住瞬态的音乐谱表征与生成

> 英文题目：*[Learning Spectrally Expressive Music Representations through Frequency-Dependent and Structure-Preserving Spectrogram Modeling](https://arxiv.org/abs/2612.20515v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding)；[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization) → [神经编解码与离散单元](/audio-research-portal/papers/?concept=method.neural-codec)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 7.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Fei Shi：National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China
- Weiping Tu：National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China
- Yuhong Yang：National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China
- Huiyu Zhang：National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China
- Yang Yang：National Engineering Research Center for Multimedia Software, School of Computer Science, Wuhan University, China

## 📌 核心摘要

**问题与瓶颈：** 研究对象为 44.1 kHz 下混单声道音乐波形，涵盖宽频带、多声源及谐波、瞬态等精细时频结构。现有波形域与频谱域神经表示多采用统一跨步卷积降采样，难以体现音乐信息与感知重要性随频率非均匀分布的特性。常用降采样在约简后奈奎斯特极限降低时会引入混叠，并对稀疏局部结构的网格偏移敏感，导致高频瞬态模糊和谐波畸变。基于波形域词元的生成模型缺乏对频谱依赖的显式组织，直接展平三维词元会导致序列过长或依赖模糊，难以兼顾连贯与效率。

**核心思路与方法架构：** 本文保留短时傅里叶变换三通道频谱输入与端到端训练，增量在于频率依赖子带骨干、混叠控制与输入自适应采样及谱结构化生成。44.1 kHz 波形经 2048 点窗长与 512 点跳长的短时傅里叶变换形成三通道实值表示，按约 3.4 kHz 与 11 kHz 划分为低、中、高子带并分别以不同频率与时间比率降采样，最终块将低中边界移至约 0.8 kHz。双分支频谱采样分离轮廓与细节通路，低通分支经分阶段自适应多相采样稳定降采样，高通分支经卷积增强后独立采样，两路融合后送入子带对齐分组向量量化。生成侧冻结 MuseCodec 编码器与量化器作分词器，按低频到高频分组，以第一量化层为锚点在时频延迟网格上先预测锚点再并行补全剩余层，并以一步偏移交织两遍，每组仅需 F + T 步完成 K × F × T 结构。

**关键实验与核心代价：** 在 FMA 约 16 kbps 压缩上，MuseCodec 比特率为 15.46 kbps，FAD∞ (↓) 为 0.037，DAC 为 0.042，前者低于后者。在同一划分上，MuseCodec 的 MS-STFT (↓) 为 0.905，DAC 为 0.980，前者低于后者。在同一划分上，MuseCodec 的 LSD (↓) 为 5.747，DAC 为 6.542，前者低于后者。在同一划分上，MuseCodec 的 ViSQOL (↑) 为 4.488，DAC 为 4.310，前者高于后者。在同一划分上，MuseCodec 的 MUSHRA (↑，95% 置信区间) 为 93.62±1.50，DAC 为 90.33±1.98，前者高于后者，且接近 Ground Truth 的 93.91±1.67。在 JamendoMaxCaps 文本加 3 秒音频续写上，MuseGen 的 FAD∞ 为 0.200，MusicGen 为 0.363，前者低于后者。在同一生成设置上，MuseGen 的 Coverage (↑) 为 0.693，MusicGen 为 0.261，前者高于后者，但感知音频质量 PAQ (↑) 为 85.46±2.03，MusicGen 为 86.08±1.77，前者略低于后者，构成负结果。代价上，MuseGen 参数量为 522.14 M，MusicGen 为 420.37 M，前者高于后者，但生成步数为 456，MusicGen 为 504，前者少于后者，且 RTF (↓) 为 1.179，MusicGen 为 1.391，前者低于后者。

**适用边界与深读导览：** 结论成立前提为 44.1 kHz 单声道音乐、FMA 与内部中文流行音乐训练及 15.46 kbps 与 8.49 kbps 附近码率，未覆盖语音、通用声音及极低码率部署情形。生成兼容解码器将 SAPS 上采样替换为转置卷积，FAD∞ 为 0.099，完整版为 0.092，前者略高于后者，退化轻微。MuseGen 的 FLOPs 为 7642 G，MusicGen 为 4868 G，前者高于后者，峰值显存为 5.702 GiB，MusicGen 为 4.594 GiB，前者高于后者，效率优势来自并行而非算量减少。深读应紧扣容量按频率分配是否缓解低频与高频权衡，以及双分支分离与分阶段相位选择是否真正隔离混叠控制与细节保留，并对照时频包络一致性检验生成连贯性的来源。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 宽频带非均匀分布与瞬态保持的矛盾

#### 音乐宽频带与时频结构的表示难点

音乐信号常同时覆盖 0～22 kHz 宽频带，包含多声源叠加、丰富谐波、瞬态敲击与高频细节，信息量与感知重要性随频率非均匀分布，低频承载贝斯进行与基频骨架，中高频承载人声与乐器谐波主体，高频承载类似风铃的稀疏瞬态与空气感，紧凑表征需在十余 kbps 量级下同时保住轮廓与细节，而均匀分配分辨率的常规编码容易顾此失彼。频谱图使这种时频分布显式可见，重建对比显示既有方法易模糊细节、削弱高频瞬态并扭曲谐波形态。

波形域路线把原始波形压成时间序列隐变量，频谱域路线对短时傅里叶变换特征建模，两者都依赖步幅卷积降采样与转置卷积上采样，固定相位的规则采样在瞬态相对网格偏移时容易漏采，降采样后奈奎斯特界降低又会把未滤除的高频折叠进低频，常用低通虽能压混叠却会抹掉有用细节，细节与轮廓在单一路中直接混合后难以在解码端分离恢复。双分支设计因此将低频轮廓建模与细节建模分离，低通分支先衰减再采样以稳定轮廓，高通分支先经卷积增强局部结构再采样以保留细节，两路拼接融合为解码端重建留出结构分离依据。

#### 已有频率感知与生成组织的不足

已有频率感知设计只解决部分问题，按隐频率分配量化容量仍保留全带时间建模，分频带并行仍对各频带采用相同采样结构，分频带变通道仍仅对少数子带调整而多数子带均匀建模，对音乐感知权重的倾斜仍显不足，显式多频带建模若不考虑感知重要性差异，可能在改善高频的同时削弱低频保真度，频率划分与容量分配尚未形成随压缩加深而向低中频集中的层级关系。后续压缩在保持低中频更高分辨率的同时加强高频压缩，并在量化上向低中频倾斜，这种层级关系正是需要补足的关键。

生成侧多沿用波形码本的一维时间延迟模式，单一阶段变换器配合码本交错、自回归、遮蔽或并行策略虽能提升码元生成效率，却未把频率、时间与量化层三维依赖显式组织，若把全部时频码元展平成一维则序列过长，若把频点当独立流则丢失谐波结构，并行效率与结构保持之间存在矛盾，多频带扩散虽引入频率相关生成却仍保留时间码元，谱组织利用不足会增加建模复杂度并影响连贯性。锚点先行再并行补全的思路可在保持时间连续性与谐波结构的同时减少顺序步数，使高频生成对齐已生成的低频结构信息。

#### 本文框架的压缩与生成分工

本文框架因此分两步走，压缩侧用频率相关子带骨干按分布倾斜分辨率，首个模块在约 3.4 kHz 与约 11 kHz 处分界，低频、中频与高频分别采用不同降采样比并保持时间分辨率，后续模块逐步引入时间降采样与更强频率压缩，最终模块将低中分界移至约 0.8 kHz 以集中刻画贝斯与基频，双分支采样分离轮廓与细节，分阶段采样沿频率与时间轴独立选相，子带对齐分组量化向感知重要频带倾斜容量，形成 MuseCodec。编码器含三个降采样模块，子带特征拼接后经卷积融合，解码器镜像编码器结构，整体在重建、对抗与量化目标下端到端训练。

生成侧冻结编码器与量化器作为分词器，将码元组织为量化层、隐频率与时间的三维结构，按子带布局从低频到高频分组生成，每组先以时频延迟模式并行预测首层锚点，再并行补全其余层，两程以一步偏置交错从而仅需频率加时间步数，简化解码以转置卷积替代自适应上采样以适配生成，评测需同时看分布距离、逐样本谱误差、神经代理与人工听测，并在相同语料与相近码率下对照传统 Opus 与重训神经编解码，以检验增益是否来自结构而非数据或码率红利。交错后完整三维码元结构仅需频率加时间步数即可生成，外部文本与音频提示提供语义与局部音乐上下文，内部三维依赖则组织谱结构，两类条件共同支撑连贯延续。

### MuseCodec 全景与分组量化版图

输入为 44.1 kHz 单声道波形，短时傅里叶变换取窗长 2048 点、跳长 512 点，得到 1025 个频率分格的复谱 \(Z\)，维度记为 \(F \times T\)，再拼成 3 通道实数输入 \(X\)，通道分别为对数幅度、归一化实部与归一化虚部，教学例子取 1 秒约 44,100 个采样点，对应约 86 帧谱帧，经 8 倍时间压缩后约 11 帧隐变量，具体帧数与补边有关，此处仅为量级示意，频率自 0～22 kHz 全带进入 3 级下采样块。

下表给出 3 级下采样块的子带划分与降采样比，是理解容量倾斜的关键，需对照频率范围与 \(F↓\)、\(T↓\) 一起读，低频、中频与高频在各块承担不同压缩强度，原文完整 Table 4（本精简表未列出）其余两块的划分行，此处仅展示第一块以说明起点。

| Block | Subband | Frequency Range (Hz) | F↓ | T↓ |
| --- | --- | --- | --- | --- |
|  | Low | 0∼3.4k | 1 | 1 |
| 1 | Mid | 3.4k∼11k | 2 | 1 |
|  | High | 11k∼22k | 4 | 1 |

表中第一块在约 3.4 kHz 与约 11 kHz 处分界，低频 0～158 分格对应 0～3.4k 范围 \(F↓\) 为 1，中频 159～512 分格对应 3.4k～11k 范围 \(F↓\) 为 2，高频 513～1024 分格对应 11k～22k 范围 \(F↓\) 为 4，时间 \(T↓\) 均为 1，第二块时间 \(T↓\) 均为 2，第三块时间 \(T↓\) 均为 4 且低中分界移至约 0.8 kHz，集中刻画贝斯与基频，这种逐级向低中频倾斜的配置决定了隐频率 20 格按 5 格、6 格、7 格与 2 格分四组的版图。

编码器由二维卷积、下采样块与量化器串联，解码器镜像对称并经逆短时傅里叶变换回波形，下图展示三段式编码、分组量化与三段式解码的汇合位置，有助于定位子带分支与码本分组的对应关系，图中颜色区分编码、量化与解码 3 段流程。

![原论文 Figure 7：Architecture of MuseCodec. (a) Encoder: the input waveform is transformed into a time-frequency…](/audio-research-portal/images/papers/2612.20515/figure-6-1900a31896c299ff.png)

*论文图 6：MuseCodec 编码量化解码全景，左侧时频变换与下采样，中间子带分组量化，右侧上采样与波形合成（原论文 Figure 7）。*

图中左侧蓝色编码分支把时频表示逐步压紧，中间黄色量化分支按低频组、中频两组与高频组切分向量量化器，右侧绿色解码分支逐步上采样，MuseCodec 在 15.46 kbps 下对四组分别配置 7 层、8 层、7 层与 5 层量化深度，在 8.49 kbps 下配置 4 层、4 层、4 层与 3 层，码本均为 1024 条目，分组与子带对齐使量化容量向感知重要区域倾斜，解码侧为生成兼容将分阶段自适应多相上采样替换为转置卷积，替换代价后文消融量化为轻微下降。

### 子带骨干、双分支采样与分阶段自适应选相

子带骨干把每块输入沿频率切成低频、中频与高频 3 路，每路经残差网络、指数线性单元、二维卷积与门控单元后用各自降采样比独立处理，再沿频率拼接并经卷积融合，跨块逐步加深压缩但始终给低中频留更高分辨率，第一块保留时间分辨率，第二块与第三块引入时间压缩，这种设计把容量分配从均匀网格改为按音乐分布倾斜，融合点是 3 路信息重新对齐的唯一位置。

双分支频谱采样把混叠控制与细节保留拆成两条通路，下图上半为下采样管线，下半为上采样管线，先做近似分解再做可控展开与相加，是全文保持轮廓与瞬态的核心，需要先看懂低通分支与高通分支的分工与汇合方式。

![原论文 Figure 3：Dual-Branch Spectrogram Sampling.](/audio-research-portal/images/papers/2612.20515/figure-2-f7c02cf87fec2871.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 3）

*论文图 2：双分支频谱采样下采样与上采样流程，轮廓分支控混叠，细节分支保高频（原论文 Figure 3）。*

下采样时输入 \(X\) 按给定 \(s_{F}\) 与 \(s_{T}\) 经有限低通 \(L\) 得到轮廓分量 \(X_{lp}\) 与细节分量 \(X_{hp}\)，前者为张量浮点特征经降采样后混叠较小的稳定表示，后者为高频细节经卷积增强再采样的补充表示，两路在通道维拼接融合，解码时先投影拆分，低通分支稳定上采样恢复轮廓，高通分支先展开再经高通滤除虚假低频并经卷积修复细节，最后逐元素相加，这种分离使折叠产物不直接污染轮廓，输出去向为下一块或量化器。

分阶段自适应多相采样沿频率轴与时间轴独立选相位，大步幅拆成多个步幅为 2 的阶段逐级决策，每阶段对候选相位 \(p\) 按能量、非稳定高频抑制、梯度结构与跨阶段一致性四项加权打分，权重按子带调整，低频重能量保持，高频重局部变化保持，选中相位以二进制组合成总偏移并记录为边信息，解码按记录网格放回零填充再卷积精修，每序列仅 26 比特，约合 10 秒序列 0.0026 kbps，训练与推理共用同一选择准则，生成时因边信息难建模而改用转置卷积。

### 三维结构化半自回归生成与交错推理

MuseGen 冻结 MuseCodec 编码器与量化器作分词器，码本空间组织为 \(Y\)，维度为批量 \(B\)、量化深度 \(K\)、隐频率 \(F\) 与时间 \(T\)，元素为整数码本索引，生成按量化分组从低频到高频逐组进行，高频细节以低频结构为条件，每组内再分锚点与补全两遍，锚点为第一量化层负责骨架，补全为其余层负责残差细节，外部文本经 T5 编码作交叉注意力条件，音频提示作前缀码元，须与内部谱依赖区分，前者给语义风格，后者给三维上下文。

下图把三维码本拆成蓝色锚层与绿色残差层，中间给出时频延迟模式与两遍分离生成，底部给出交错后仅需 \(T+F\) 步的版图，是理解并行度来源的关键，需注意频率轴与时间轴同时延迟而非仅时间延迟。

![原论文 Figure 9：Visualization of the proposed 3D Structured Semi-Autoregressive Generation (3D-SSG).](/audio-research-portal/images/papers/2612.20515/figure-8-b881d0f90a8e7bdc.png)

*论文图 8：三维结构化半自回归生成，锚层定骨架，残差层并行补全，交错执行压缩步数（原论文 Figure 9）。*

锚点遍沿对角集合推进，每步并行预测同一对角线上全部时频点，条件为已生成的更早时间与更低频率邻居，补全遍沿同一模式预测其余量化层并以同位置锚点为强局部依据，因当前步补全仅需同一步锚点，两遍可错开一步交错执行，单组由分离执行的 2 倍量级压缩为 \(F_{g}+T\) 步，四组共 \(4T+20\) 步，10 秒样例对应数百步量级，分离执行约为 2 倍，训练时两遍为独立预测流并严格按推理可见性做教师强制，推理时沿批量维堆叠共享解码器同时算两步而不改依赖图。

这种训练时间方向为因果前向，推理为自回归前向，不存在反向扩散式去噪，检索指码本向量量化查表取最近条目，融合指双分支拼接后卷积或锚点与上下文在变换器隐空间合并，两者位置不同不可混淆，分布指标在嵌入空间整体比较分布，逐样本谱误差则按样本平均，两种口径回答不同问题，后文结果需分开解读，宏平均与按样本合并的差异在此体现为分布比较与样本平均的差异。

### 压缩保真、生成质量与时频动态一致性

#### 评测协议与公平性

压缩用 FMA-small 65.8 小时 8 流派加 FMA-medium 42 小时 4 流派加内部中文流行音乐，全部下混单声道并重采样至 44.1 kHz，神经编解码在相同语料重训至少 500k 步，Opus 按 48 kHz 重采样评测，码率分约 32 kbps、约 16 kbps 与约 8 kbps 三档，指标分分布距离 FAD∞、多分辨率谱 MS-STFT 与 MS-Mel、对数谱距离 LSD、感知代理 ViSQOL 与人工 MUSHRA，生成侧用音乐预训练 LAION-CLAP 嵌入算 FAD∞、KID、Density 与 Coverage，另加 10 位听众在 0～100 分上评感知质量与音频文本提示相关，需区分神经代理与人工听测。

#### 频带误差与谱细节

频率分段误差曲线按低频 0～3.4 kHz、中频 3.4～11 kHz 与高频 11～22 kHz 设底色分区，横轴为频率单位为 kHz，纵轴为谱重建误差，条件为约 16 kbps，8 条曲线中灰色 Opus 在高频 16 kHz 以上明显上扬，蓝色 MuseCodec 在中高频保持平直，低中频多条曲线缠绕需按频段分别解读。

![原论文 Figure 5：Frequency-wise averaged spectral reconstruction error at approximately 16 kbps.](/audio-research-portal/images/papers/2612.20515/figure-4-25f76342ab0153cb.png)

*论文图 4：约 16 kbps 下按频率平均的谱重建误差曲线，低中高频分区对照八种方法（原论文 Figure 5）。*

图中蓝色 MuseCodec 曲线在 3 kHz 后稳定于低位，在 5～15 kHz 中频与 16～22 kHz 高频段均位于最下方，低频 0～1 kHz 与其余模型交织但未塌陷，灰色 Opus 曲线在 16 kHz 后上扬至 2.0 附近为全图极值，粉色 EnCodec 与棕色 HILCodec 在高频 19～22 kHz 出现小幅回升，子带聚合柱状进一步显示 MuseCodec 在低频、中频、高频与全带四组均为最低，原文文字总结其跨数据集总体领先，此处仅转述原文结论，完整数值主表未在本轮结构化绑定中展示。

#### 生成延续的一致性与效率

生成延续是否跟随提示的能量起伏与谱包络，需看配对比较而非单值，下表把同一提示下参考续写与两种生成续写的时均谱包络做相关与误差，指标方向已标 ↑↓，可直接按行读出差异。

| Model | Profile Corr. (↑) | Profile MAE (↓) | Framewise Corr. (↑) |
| --- | --- | --- | --- |
| MusicGen | 0.9678 | 4.4452 | 0.9138 |
| MuseGen | 0.9887 | 3.0165 | 0.9399 |

表中 MuseGen 在轮廓相关 0.9887 对 0.9678、轮廓平均绝对误差 3.0165 对 4.4452、帧级相关 0.9399 对 0.9138 三列均优于 MusicGen，展示表同组同列两行已逐格核对，分母为梅尔通道与时间帧，误差越小表示谱能量分布越接近参考，相关越高表示形状越一致，三项一致指向 MuseGen 对宽带谱形状与演变的保持更好，但该表未给方差与样本量，需结合时域配对检验一起看。

推理效率需区分计算量与墙钟时间，下表对比分离执行与交错执行在相同 522.14M 参数下的步数、实时率与分布指标，步数指自回归步而非扩散步，实时率越小越快。

| Model | Params (M) | RTF | Generation Steps | FAD∞(↓) | KID (↓) | Density (↑) | Coverage (↑) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| MuseGen (separated) | 522.14 | 1.558 | 904 | 0.192 | 0.705 | 0.597 | 0.693 |
| MuseGen (interleaved) | 522.14 | 1.179 | 456 | 0.200 | 0.675 | 0.619 | 0.693 |

交错将生成步数从 904 步降至 456 步，实时率从 1.558 降至 1.179，FAD∞ 从 0.192 微升至 0.200，KID 从 0.705 降至 0.675，Density 从 0.597 升至 0.619，Coverage 均为 0.693 持平，说明效率增益未带来分布质量系统性塌陷，但 FAD∞ 一列分离更优，不能称交错全面最好，优势在步数与实时率，代价是浮点运算与峰值显存更高，原文另报预测耗时降低约 22.3% 与端到端吞吐提升约 17.9%，此为原文报告的相对百分比，仅供参考。

### 采样、量化与解码简化的增量贡献

消融在内部中文 15.46 kbps 上以 FreqCodec 为起点增量加组件，训练 150k 步，指标方向与主评测一致，下表截取起点与加入子带骨干两行，原文完整 Table 3（本精简表未列出）中间采样对照与后续行，仅看骨干本身增量。

| Model | FAD∞(↓) | MS-STFT (↓) | MS-Mel (↓) | LSD (↓) | ViSQOL (↑) |
| --- | --- | --- | --- | --- | --- |
| Codebase (FreqCodec) | 0.217 | 1.497 | 0.510 | 7.243 | 4.259 |
| + subband backbone | 0.161 | 1.163 | 0.410 | 7.080 | 4.482 |

起点码本基线 FAD∞ 为 0.217、MS-STFT 为 1.497、MS-Mel 为 0.510、LSD 为 7.243、ViSQOL 为 4.259，加入子带骨干后分别变为 0.161、1.163、0.410、7.080 与 4.482，展示两行五列已逐格核对均为改进，说明按频率倾斜分辨率本身即带来可分离增益，此时采样仍为常规，多因素未混杂，可归因于骨干，原文进一步报告在骨干上比较自适应多相采样、低通、可训练低通与分阶段自适应，其中完整分阶段自适应取得更好权衡，分组向量量化再降 MS-Mel 至 0.331 附近，双分支加入后达 0.092、0.877、0.309、6.606 与 4.563，简化解码器仅微降至 0.099、0.892、0.311、6.624 与 4.549，表明隐码元对生成兼容改动鲁棒。

容量对照显示双分支增益非单纯参数堆叠，原文在内部中文 15.46 kbps 上保留分阶段自适应而扩充常规采样至 65.06M 参数对照完整 65.70M，双分支仍在五项指标上全部更优，编码延迟从 83.18 ms 经 102.60 ms 升至 140.23 ms，解码从 30.47 ms 经 69.76 ms 升至 80.26 ms，说明保真提升伴随延迟代价，选型需按部署权衡，同一增量不重复归因，多因素同变仅报联合差异在此已通过容量匹配隔离。

未胜出与缺失项同样重要，左子图时域包络相关 \(p = 0.037\) 达显著，中子图归一化包络误差 \(p = 0.770\) 与右子图边界能量不连续 \(p = 0.275\) 均未达显著，说明动态优势集中于演变形状而非幅度绝对值，内部中文训练数据影响经检验，纯 FMA 训练在 FMA 评测上 FAD∞ 为 0.038 对 0.037、MS-STFT 为 0.899 对 0.905 等差异极小，表明主结论不依赖非公开数据，但听测每数据集仅 5 个 10 秒片段共 10 个样本、10 位专家听众，主观区间仍宽，长时结构与失效案例未系统评测。

### 假设边界、部署代价与复现前提

#### 固定划分与权重设定的适用边界

方法假设音乐感知重要性向低中频倾斜并据此固定分界与压缩比，对语音或环境声未验证，若频带能量分布不同则需重调权重与分界，短时傅里叶变换固定 2048 点窗与 512 点跳长决定了时频分辨率起点，1025 个频点对应约 44.1 kHz 采样下的子带分格，更换采样率或窗长需重算边界，首个模块与最终模块的分界移动均建立在该时频网格之上，不可直接搬用。

分阶段自适应依赖的四项权重按子带手设，低频、中频与高频分别取不同能量保持、非稳定高频抑制、局部变化保持与级间一致权重，未做端到端学习，边信息在压缩码流中每个序列仅 26 比特，对应 10 秒序列约 0.0026 kbps 可忽略，但在生成中被舍弃，简化解码以转置卷积替代自适应上采样，与训练解码不完全一致，存在训练推理轻微失配，消融显示失配退化较小但仍需在解读生成质量时保留该前提。

#### 计算代价与评测条件的保留前提

部署代价已部分量化，双分支使参数量从约 44.90 M 增至约 65.70 M，编码器延迟从约 83.18 ms 增至约 140.23 ms，解码器延迟从约 30.47 ms 增至约 80.26 ms，容量匹配的非双分支对照仍全面落后，说明增益来自轮廓与细节分离而非单纯扩参，生成侧浮点运算与峰值显存高于 MusicGen，实时率改善来自并行而非算量减少，显存受限设备需实测峰值 5.702 GiB 量级是否可容纳。

流式分块、前瞻缓存与 44.1 kHz 外采样率行为原文未披露，Opus 对照在 48 kHz 重采样下评测，跨采样率比较需注意重采样影响，多频带对照原为 24 kHz 设计，适配至 44.1 kHz 时频带划分为 0～4 kHz、4～8 kHz 与 8～22 kHz，可能处于非最优区，解读其中频段竞争力时应保留该前提，谱流对照采用官方预训练权重在相近码率下评测，未参与同语料重训，比较时需区分重训对照与预训练对照的不同口径。

#### 数据划分与复现起点

复现前提上，压缩训练约 203 小时训练、0.5 小时验证与 4 小时评测，语料含 65.8 小时 8 流派小集合与 42 小时 4 新增流派采样，另有以普通话流行为主、含少量粤语流行的内部集，优化器、学习率、批量与随机种子等已披露，评测用音乐预训练嵌入与三次多项式核最大均值差异等细节可复现，所给材料未见附录外独立代码库，所给材料未见权重下载与可直接运行系统说明，不视为已公开。

生成训练用约 15,000 小时片段与 10 小时评测，每段 30 秒裁 10 秒训练，硬件为 RTX 3090 与 A100，批量、丢弃率与种子等已披露，复现需同等算力与数据许可，建议先从纯 FMA 配置与简化解码器起步，再逐步加入双分支与分阶段采样以隔离增益，内部集缺失时可参照纯公开集对照，其重建指标与联合训练接近，仍能支撑主要结论的重复检验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 44.1 kHz 单声道，短时傅里叶变换窗长 2048 点、跳长 512 点，1025 分格，输入为对数幅度加归一化实部虚部共 3 通道，频率降采样比低频为 1、2、4、中频为 2、4、8、高频为 4、8、8，时间降采样比为 1、2、4，隐时间压缩 8 倍，隐频率 20 格按 5 格、6 格、7 格与 2 格分四组，码率 15.46 kbps 与 8.49 kbps，边信息每序列 26 比特约 10 秒序列 0.0026 kbps
- **训练与评测数据**：压缩用 FMA-small 65.8 小时 8 流派加 FMA-medium 42 小时 4 流派加内部中文流行音乐，训练约 203 小时、验证 0.5 小时、评测 4 小时，生成用 JamendoMaxCaps 约 20,000 小时音乐加字幕，训练约 15,000 小时、评测 10 小时，30 秒切片训练时随机裁 10 秒
- **算力与训练耗时**：MuseCodec 在 NVIDIA RTX 3090 上训练 500k 步总批量为 20，MuseGen 在 NVIDIA A100 上训练 250k 步总批量为 86，推理同硬件批量为 1 测实时率
- **核心超参数与配置**：MuseCodec 用 AdamW，β1 为 0.5、β2 为 0.9，初始学习率 3 × 10-4，权重衰减 0.01，指数调度衰减因子为 0.995，码本 1024 条目，高码率量化深度为 7、8、7、5，低码率为 4、4、4、3，分阶段采样权重低频为 1.0、0.4、0.1、0.2 等，MuseGen 文本丢弃率为 0.15，优化器为 D-Adaptation，β1 为 0.9、β2 为 0.95，权重衰减为 0.1，随机种子为 0 与 2036
- **推理速度与部署开销**：MuseCodec 参数量 65.70M，编码延迟 140.23 ms、解码 80.26 ms，对照常规采样编码 102.60 ms 与解码 69.76 ms，MuseGen 参数量 522.14M，10 秒样例交错 456 步实时率为 1.179，分离 904 步实时率为 1.558，峰值显存与浮点运算高于 MusicGen 但预测耗时降低约 22.3%，端到端吞吐提升约 17.9%
- **开源产物与协议状态**：所给材料未见代码、权重、数据或演示的公开下载说明，本轮未确认可用，不视为已公开，复现需按原文自行实现
- **附录与补充材料要点**：所见附录给出三块子带分格范围与频率近似区、采样权重、分组量化中频拆 6 格与 7 格、损失权重、基线适配与主观评测流程、频带聚合误差、隐能量可视化、包络一致性推导与容量对照延迟，生成侧给出延迟模式推导与交错证明

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.20515v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MuseCodec 在 15.46 kbps 压缩六项指标上均优于 DAC 与 32 kbps Opus，FAD∞0.037、MS-STFT0.905、LSD5.747、ViSQOL4.488、MUSHRA93.62±1.50 且中高频误差明显更低。

- 核心优势：MuseGen 在文本加 3 秒音频续写上 FAD∞0.200 优于 MusicGen 的 0.363，Coverage0.693 远高于 0.261，生成步数 456 少于 504 且 RTF1.179 低于 1.391。

- 核心优势：从 FreqCodec 基线 0.217 经子带骨干到 0.161 再经完整 SAPS 到 0.129 再经 DBSS 到 0.092，SAPS 优于 APS/LPF/TLPF 且有容量匹配 DBSS 对照支撑。

- 主要短板：MuseGen 感知音频质量 PAQ85.46±2.03 略低于 MusicGen 的 86.08±1.77 构成负结果，且 FLOPs7642G 高于 4868G、峰值显存 5.702GiB 高于 4.594GiB 效率仅来自并行。

- 主要短板：主观压缩每数据集仅 5 样本共 10 个、生成仅 10 样本覆盖窄且未报告听众一致性与功效分析，训练含未公开内部中文数据跨数据集影响未完整报告。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
