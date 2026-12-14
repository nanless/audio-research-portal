---
title: "AudioGS: Spectrogram-Based Audio Gaussian Splatting for Sound Field Reconstruction"
date: 2026-12-14
draft: false
description: "针对稀疏观测下新视角双耳合成过平滑与相位失准问题，AudioGS 以每个时频格点对应一个音频高斯的显式声场实现无视觉渲染，在 Replay-NVAS 上将幅度误差与感知距离显著降低，但左右能量比并未全面最优且依赖逐场景优化。"
tags: ["信号处理", "空间音频信号", "语音", "声场重建"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不用看图也能重建声场：AudioGS 的时频高斯与双耳渲染"
paper_digest_original_title: "AudioGS: Spectrogram-Based Audio Gaussian Splatting for Sound Field Reconstruction"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790881"
paper_digest_workbench_source_sha256: "25f29f93842768f3b7bb7b260e12a9277f125a304b9bc30d9c2688979f624738"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11790881"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.08967v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "声场重建"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对稀疏观测下新视角双耳合成过平滑与相位失准问题，AudioGS 以每个时频格点对应一个音频高斯的显式声场实现无视觉渲染，在 Replay-NVAS 上将幅度误差与感知距离显著降低，但左右能量比并未全面最优且依赖逐场景优化。"
paper_digest_reader_sections: [{"heading":"扁平听感与新视角双耳合成的任务定义","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AudioGS 无视觉显式声场与两路渲染总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双球谐分工、几何衰减与传播时延校正","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"级联双耳合成与幅度相位损失的训练组织","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"稀疏位姿留出测试下的重建、空间与感知对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"距离衰减、方向性谐波与相位校正各自管什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"无视觉依赖的适用边界、工程选型与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China"],"name":"Chunhao Bi"},{"affiliations":["School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China"],"name":"Houqiang Zhong"},{"affiliations":["Institute of Cultural and Creative Industry, Shanghai Jiao Tong University, Shanghai, China"],"name":"Zhixin Xu"},{"affiliations":["School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China"],"name":"Li Song"},{"affiliations":["School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China"],"name":"Zhengxue Cheng"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"82bdd526d0484f0ca1bb1abc81a1f0fce2b88444df4567f5ab143e8d8c66f2b4","url":"/audio-research-portal/client/papers/2026-12-14/conference-2cc569ae5f4a3f6fd448f00b/citation.bib"},"citation.json":{"sha256":"1fc58a301157ef3e539522939c837c01e41e7b34bae3eacc6716c98cff5e6502","url":"/audio-research-portal/client/papers/2026-12-14/conference-2cc569ae5f4a3f6fd448f00b/citation.json"},"citation.ris":{"sha256":"f7cb492f2d0d9d7f143d45347b53da431ce0f43661635e20e98fbecc0c5d7e50","url":"/audio-research-portal/client/papers/2026-12-14/conference-2cc569ae5f4a3f6fd448f00b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"39b18545a2fe32a35fb428a24aad151251cd24f311020d11ef39628cce75599e","url":"/audio-research-portal/client/papers/2026-12-14/conference-2cc569ae5f4a3f6fd448f00b/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11790881"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11790881"
paper_digest_conference_doi: "10.1109/icme66108.2026.11790881"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11790881"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.08967v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5e2efc3376f9e1620d3d99755c33aad07a6af1bc593d870ac2df05e9311d5d42"
paper_digest_api_reader_plan_sha256: "e00668e824af02649af4701125924a47d060e38214d64f41f83faf1401ed275e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "02c798d3b797044ea3f5b4ebede1f96ff4d62068d3c3ceaf0d71d78bda9678e3"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "599664e4aceea02df09a21b73fd597c25d712ae3100d5391fe9ffc07df13ced2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d6a976a99eaa7bbd300076d957475ad445f5e97bd0e29a10bf559f749177f22d"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "bb39396449b6367647d570450487711acded755cdf1cf6625a6590bdeae778a6"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.spatial-audio","label":"空间音频信号"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.sound-field","label":"声场重建"}]
paper_digest_primary_method: "信号处理"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 不用看图也能重建声场：AudioGS 的时频高斯与双耳渲染

> 英文题目：*AudioGS: Spectrogram-Based Audio Gaussian Splatting for Sound Field Reconstruction*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11790881`
> DOI：`10.1109/icme66108.2026.11790881`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11790881) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.08967v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声场重建](/audio-research-portal/papers/?concept=task.sound-field)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[空间音频信号](/audio-research-portal/papers/?concept=signal.spatial-audio)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Chunhao Bi：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China
- Houqiang Zhong：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China
- Zhixin Xu：Institute of Cultural and Creative Industry, Shanghai Jiao Tong University, Shanghai, China
- Li Song：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China
- Zhengxue Cheng：School of Electronic Information and Electrical Engineering, Shanghai Jiao Tong University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 新视角声学合成的输入是在参考听者位置录得的源双耳波形与目标听者位姿，输出是目标位姿处的双耳波形，需同时重建频谱包络与双耳空间线索。现有主流路线以视觉先验条件化的隐式神经表示建模声场，依赖跨模态学习推测房间声学，导致频谱估计过平滑而丢失瞬态与高频细节。另一失效是相位处理简单复用源相位，未建模传播时延，造成耳间时间差（Inter-Aural Time Difference，ITD）线索错位与空间失准。在 7 个位姿训练并插值到 1 个未见位姿的稀疏设置下，依赖视觉重建的方法还受相机标定与无纹理区域影响。

**核心思路与方法架构：** 与隐式视觉条件基线相比，AudioGS 保留源频谱作为能量载体，改动是将声场显式建模为与时频格点一一对应的可学习三维音频高斯集合，完全去掉视觉输入。单条样本取经 16 kHz 重采样与 150 Hz 高通后的 3 秒片段，其短时傅里叶变换（Short-Time Fourier Transform，STFT）采用 512 点快速傅里叶变换、窗长 400、跳长 160 与 Hamming 窗，得到 F × T 复数谱，源能量载体取左右耳幅度均值而相位保留双耳源相位。每个时频格点对应一个高斯，参数为三维位置、双路球谐（Spherical Harmonics，SH）系数与大于 0 的衰减系数，初始化位置在相机均值中心附近小半径内，SH 系数初始化为 0，衰减系数初始化为 1，训练时位置与剩余参数以不同学习率更新。推理到目标位姿时由高斯指向听者的相对方向求值 SH 得到共享单声道掩码与左右差异掩码，结合相对参考位姿的几何引导距离衰减调制单声道幅度，再经级联差分包络得到左右耳幅度，同时以刚性球模型计算的非负 ITD 幅度与有界残差修正双耳相位，最后经逆 STFT 合成波形。原文未说明流式、因果或实时约束，训练为按场景离线优化。

**关键实验与核心代价：** 在 Replay-NVAS 数据集 5 个场景共 660 秒评测音频上，总体幅度谱距离（MAG ↓）AudioGS 为 0.0893，低于次优 AV-Cloud 的 0.1044。总体深度感知音频度量（Deep Perceptual Audio Metric，DPAM ↓）AudioGS 为 0.0887，低于次优 ViGAS 的 0.1179。总体包络距离（ENV ↓）AudioGS 为 0.0300，低于 ViGAS 的 0.0318，而总体 LRE AudioGS 为 0.5269，高于 ViGAS 的 0.5137。消融显示去掉距离衰减后总体 LRE 从 0.5269 变为 0.8618，去掉相位修正后总体 LRE 从 0.5269 变为 0.7932。12 名参与者的 MUSHRA 主观听测以真实双耳为参考，AudioGS 平均基本音频质量最高，与 DPAM 趋势一致，但原文未给出具体数值。训练按场景优化 60 轮，原文未披露参数量、显存、RTF 或推理时延等部署代价。

**适用边界与深读导览：** 结论成立依赖静态室内场景、已知参考双耳与精确目标位姿，以及按场景拟合的表示，8 个位姿中留 1 个测试的插值设置未覆盖动态声源、长时移动与跨场景泛化。声源位置缺失时的替代精度、噪声鲁棒性与端侧实时性均未验证。深读可沿双路球谐分工与距离衰减、相位残差如何分别约束耳间强度差与时间差追踪，并对照 LRE 例外与消融退化判断空间与感知的取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 扁平听感与新视角双耳合成的任务定义

沉浸式应用把视觉推向三维重建，音频却常停留在通道制式里。听者转动头部或变换位置时，声音不随空间改变，产生原文所说的扁平感知。对于初学者，关键直觉是，双耳线索主要藏在两耳幅度差与到达时间差里，前者决定响度侧向，后者决定相位先后。若合成只改变整体响度而不重建这两组随位姿变化的细节，空间感就立不住。幅度差来自方向性能量分布，到达时间差来自传播时延，两者都随听者位置与朝向变化，这正是后文用方向函数管幅度、用几何时延管相位的动机。

新视角声学合成要解决的正是位姿外推问题。输入是参考听者位置 \(p_{ref}\) 处录得的源双耳波形 \(x_{s}(t)\)，输出是目标位姿 \((p,R_{cam})\) 处的双耳波形 \(y(t)\)，其中 \(p\) 为三维位置，\(R_{cam}\) 为听者朝向。Replay-NVAS 数据集用 8 台环绕相机同步采集多视角视频与空间音频并构造 8 个听者位姿，训练用其中 7 个，留出 1 个完全未见的位姿做测试。这不是密集阵列插值，而是稀疏离散采样下的声场重建，要求模型从少量位置猜出未见位置的幅度与相位。所选 5 个室内日常场景各切分为 3 秒片段，共 660 秒评估音频，全部重采样至 16 kHz 并经 150 Hz 高通滤波，以压低低频噪声。训练只见 7 个离散位姿，测试位姿完全未见，模型必须在位姿之间内插声场，而不是记住固定映射。

#### 稀疏采样与跨模态平滑的矛盾

主流路线把视觉作为先验去条件化隐式神经表示。ViGAS 从源视角音视频线索渲染新视角音频，AV-NeRF 先渲染同位姿图像与深度再引导音频合成，AV-Cloud 用运动恢复结构重建稀疏视听锚点。这类做法的统计瓶颈是跨模态先验容易平均掉细粒度声学结构，造成频谱过平滑。物理瓶颈更直接，许多方法直接复用源相位到目标视角，等于放弃了随几何变化的相位偏移，于是双耳时间差线索失准，声像出现空间错位。AV-Cloud 与视听高斯类方法还依赖相机标定与纹理质量，在无纹理或标定不准环境中容易退化。比较前提也须对齐，ViGAS 使用官方预训练模型直接评价，AV-NeRF 与 AV-Cloud 则在相同划分下逐场景训练，声源位置缺失时取相机均值中心代替，这正是本文转向无视觉显式建模的起点。

#### 逐格点高斯与双通道分工的设想

由此得到本文要回答的问题，能否只用稀疏声学观测显式重建三维声场，并在不依赖视觉先验的条件下合成未见位姿的高保真双耳音频。AudioGS 的回答是把声场写成一组可学习的音频高斯，每个高斯绑定一个时频格点，用方向性函数与几何衰减管幅度，用传播时延管相位。语音在时频域具有稀疏性与近似互不重叠特性，声场系数可分解为源相关项与方向相关项，这为逐格点建模提供了依据。幅度侧把源能量 \(A(f,t)\)、距离衰减 \(G(f,t)\) 与共享掩码 \(M(f,t)\) 相乘得到单声道能量，再用差异掩码 \(D(f,t)\) 按比例分出左右耳，这是后文级联合成的一步核心。训练以对数幅度距离约束能量，以单位圆正余弦距离约束相位，并分别加权单声道与差异分量。双球谐分别承担共享能量与左右差异，衰减系数适配混响与直达，下一节沿音频追踪这套表示如何从频谱变为波形。

### AudioGS 无视觉显式声场与两路渲染总览

AudioGS 的输入只有音频与位姿，没有图像分支。源双耳波形先经短时傅里叶变换得到左右声道复数频谱 \(S_{src,k}(f,t)\)，其中 \(k\) 取左或右，\(F\) 为频率格数，\(T\) 为时间帧数。幅度载体取左右幅度平均 \(A(f,t)\)，相位保留每耳源相位 \(\angle S_{src,k}(f,t)\)。每个 \((f,t)\) 格点对应一个音频高斯，参数为三维位置 \(x_{f,t}\)、两组球谐系数 \(c^{mono}_{f,t}\) 与 \(c^{diff}_{f,t}\)、衰减系数 \(\alpha_{f,t}\)。渲染时目标位姿同时进入幅度路与相位路，最后逆变换回波形。

下图把上述分叉看清最有帮助，左侧为源音频与目标位姿输入，中央为高斯云，右侧为双耳合成与损失，阅读时先分清幅度调制框与相位校正框的输入输出。

[![原论文 Figure 2：Overview of the AudioGS framework. We explicitly represent the sound field by encoding the source…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-2.png)

*论文图 2：源音频经短时傅里叶变换初始化音频高斯，目标位姿分别驱动幅度调制与相位校正并经逆变换合成双耳波形（原论文 Figure 2）。*

该图中央立方体为高斯云，周围三幅频谱示意格点与高斯的一一映射。橙色框内距离衰减给出 \(G(f,t)\)，球谐求值给出单声道掩码 \(M(f,t)\) 与差异掩码 \(D(f,t)\)，三者与载体 \(A(f,t)\) 相乘相加得到左右幅度。绿色框内由头与声源几何算出双耳时间差并输出每耳相位校正 \(\Delta\phi_{L/R}(f,t)\)，再与源相位相加得到预测相位。灰框内幅度与相位经复指数合并后逆变换输出预测音频，真值分支同时给出幅度损失与相位损失。

以 1 秒 16 kHz 音频为例贯穿张量流，1 秒约 16,000 个采样点。按 512 点 FFT、窗长 400、跳长 160 计算，频率格数由 FFT 决定为 257，时间帧数约为跳长相除的 100 量级，于是 1 秒对应约两万余个时频格点，也即两万余个高斯。每个高斯位置是三维向量，球谐系数维度取决于未披露的阶数，衰减系数为正标量。渲染时对每个格点先算高斯到听者的相对方向 \(d_{f,t}\) 与距离，再查球谐基函数加权求和，帧率在频域保持不变，直到逆变换才回到 16,000 点波形。与视觉高斯泼溅相比，AudioGS 去掉各向异性协方差与不透明度，代之以物理衰减系数，把高斯理解为受波动传播约束的各向同性辐射体。

### 双球谐分工、几何衰减与传播时延校正

幅度路要同时回答能量有多大与左右差多少。AudioGS 用两组球谐系数解耦这两件事，共享单声道能量模式由 \(c^{mono}_{f,t}\) 经内积加 2 倍 S 形函数得到非负掩码 \(M(f,t)\)，左右差异由 \(c^{diff}_{f,t}\) 经内积直接得到可正可负的差异掩码 \(D(f,t)\)。前者只放大缩小整体能量，后者决定左加右减的比例。变量类型上，系数为可学习向量，基函数由相对方向 \(d_{f,t}\) 决定，输出掩码为每格点标量，直接相乘调制载体。

距离衰减显式写入波动物理。模型以参考位姿 \(p_{ref}\) 为基准，比较目标距离与参考距离的平方关系，并以可学习指数 \(\alpha_{f,t}\) 调节衰减快慢。当 \(\alpha\) 接近 0 时接近混响场的不衰减，当 \(\alpha\) 约为 1 时接近直达声衰减。公式中分母加数值稳定项 \(\varepsilon\) 避免除零，\(\alpha_{f,t}\) 恒为正。这种设计让每个格点自适应不同传播特性，而不是全局共用一个衰减指数。

相位路处理幅度建模无法恢复的水平定位线索。记听者坐标系下高斯方位角为 \(\theta_{f,t}\)，参考视角方位角为 \(\theta^{ref}_{f,t}\)，刚性球模型先给出非负双耳时间差幅度，再乘有界残差 \(\eta_{f,t}\) 修正个体与房间偏差，残差形式为 1 加系数乘双曲正切，范围受 \(\lambda\) 约束。每耳校正量正负号相反，对侧耳与同侧耳分别取负与正，再乘角频率 \(\omega_{f}\) 化为相位差。直觉是方位角越大、频率越高，相位修正越大，目标与参考方位差决定相对时延。

下图从优化结果反看位置参数的分工，左中右三幅按幅度由低到高筛选同一组高斯，颜色表示对数尺度归一化幅度，坐标轴为三维空间位置。

[![原论文 Figure 5：The spatial distribution of Audio Gaussians filtered by STFT magnitudes.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-5.png)

*论文图 5：按归一化幅度筛选的高斯空间分布：低能量点聚集于初始化中心而高能量点向外铺展（原论文 Figure 5）。*

该图左侧最低 20% 幅度子图点云收缩在初始化中心附近，对应静音或噪声格点，说明优化没有把无效成分推远。中间最低 50% 幅度子图范围扩大但仍围绕中心，右侧整体子图高能量点向外铺展并形成方向性结构。这支持显式表示的可解释性，有用声学成分学会占据空间以编码方向线索，无信息成分保持紧凑。需要注意，原文未披露球谐阶数、残差系数与稳定项取值，复现时只能保留符号与约束，不能按惯例补数值。

### 级联双耳合成与幅度相位损失的训练组织

为避免空间化走捷径，AudioGS 采用先单声道后差异的级联策略。先由载体、衰减与单声道掩码算预测单声道幅度 \(|\hat{S}_{mono}|\)，再以差异掩码按比例加减得到左右幅度，形式为单声道幅度乘 1 加减 \(D(f,t)\) 并经修正线性单元截负。其中单声道幅度与差异掩码之积即差异幅度 \(|\hat{S}_{diff}|\)，左耳取加，右耳取减。复数频谱由幅度乘复指数重建，指数内为源相位加每耳校正量，最后经逆短时傅里叶变换得到双耳波形。训练时间方向是从源频谱经高斯参数到预测波形再到损失，反向更新参数，推理时则固定已学高斯，只输入新目标位姿前向渲染。

损失在单声道与差异分量上分别计算。记左右复谱之和为单声道分量、之差为差异分量，预测与真值做相同变换。幅度损失取对数幅度谱的平方距离，强调人耳对响度的对数感知并抑制大能量格点主导，差异分支迫使模型学习左右侧向而非只拟合平均能量。相位损失为避免卷绕不连续，把相位角映射到单位圆矩形坐标，分别比较正弦与余弦的平方误差。总目标把单声道幅度损失、差异幅度损失与相位损失加权求和，权重 \(\lambda_{diff}\) 与 \(\lambda_{phs}\) 分别控制空间差异与相位项占比，具体数值原文未披露。

这里的融合发生在幅度路三项相乘与左右加减汇合处，不涉及外部检索。参数冻结边界清晰，没有视觉编码器需要冻结或微调。全部高斯位置、两组球谐系数与衰减系数均为可学习，另有相位残差中的可学习量。初始化时位置在相机均值中心附近小半径内，球谐系数为 0，衰减系数为 1。训练用 Adam 并对位置与其余参数设不同学习率，训练 60 个轮次，逐场景独立优化。这意味着换场景需重新训练，不具备跨场景直接泛化，复现时应按场景分别计时而非报告单次训练得到通用模型。

从极端取值看机制分工更清楚。单声道掩码经非负约束保证能量为正，差异掩码可正可负以表达左右偏向，距离衰减系数接近 0 时退化为混响场，接近 1 时接近直达声衰减。若去掉距离衰减，相对能量失去几何锚点，若去掉方向编码，左右差异只能靠平均能量硬猜，若去掉相位校正，幅度再准也补不回水平定位所需的时间差。三者分别对应能量基准、方向偏置与时延，缺一都会使声像侧向或定位稳定性下降。

### 稀疏位姿留出测试下的重建、空间与感知对比

评测协议与公平性先讲清。5 个代表性场景各切为 3 秒片段，共 660 秒评测音频。同一划分下 7 个位姿训练、1 个位姿留出测试，考验稀疏插值而非稠密拟合。基线含源双耳直接搬运、左右平均单声道、ViGAS 官方预训练模型、AV-NeRF 与 AV-Cloud 同划分重训练，其中 AV-NeRF 所需声源位置因数据集无标注而取相机均值中心。四个指标数值越小越好，幅度谱距离测时频幅度，包络距离测波形包络欧氏距离，左右能量比误差以分贝计测空间能量侧向，深度感知音频距离为神经代理指标，数值越小表示越接近人耳判断，但它不是人工听测本身。

#### 瞬态包络与左右能量比的波形证据

下图左侧两幅室内视角图仅提供空间上下文，AudioGS 推理并不使用这些图像，右侧六列波形按源、3 种视觉依赖基线、AudioGS、真值排列并分左右耳两行。

[![原论文 Figure 3：Comparison of binaural waveform synthesis.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-3.png)

*论文图 3：源与目标视角图像仅作空间参照，六种波形左右声道对照显示瞬态包络还原差异与场景指标（原论文 Figure 3）。*

该图红色方框标出同一瞬态事件，ViGAS 与 AV-NeRF 方框内振幅偏小且包络过平滑，AV-Cloud 虽保留部分高频但峰形与真值差异较大，AudioGS 方框内起伏与真值最贴合。内嵌表给出该场景数值，AudioGS 幅度距离为 0.044，包络距离为 0.014，左右能量比误差为 0.336，感知距离为 0.042。其中幅度距离、左右能量比误差与感知距离为该场景最优，包络距离最优为 ViGAS 的 0.013，AudioGS 的 0.014 为次优，说明上升未必更好需按越小越好方向判读。

跨场景整体看，AudioGS 整体幅度距离为 0.0893，整体包络距离为 0.0300，整体感知距离为 0.0887，均优于次优基线。按原文口径，幅度误差相对次优降低超过 14%，包络误差降低约 6%，感知距离相对次优改善约 25%。代价是左右能量比误差整体为 0.5269，未能胜出，最优为 ViGAS 的 0.5137。分场景亦有例外，例如 SC-1084 幅度距离最优为 AV-NeRF 的 0.0359，AudioGS 的 0.0370 为次优，SC-1107 幅度距离 AudioGS 为 0.1336 而 AV-NeRF 为 0.1477 则 AudioGS 更优。同一增量不重复归因，多因素同变时只报联合差异，显式点表示在保真与感知上占优的同时让出部分空间能量比精度。

#### 感知代理与人工听测的对照

下图为 12 名含专业音频经验听众对 6 个代表性新视角片段的基本音频质量评分，纵轴为 0–100，数值越大越好，误差棒为均值标准误差，真值双耳音频作参考。

[![原论文 Figure 4：MUSHRA listening test on Replay-NVAS dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/4085e309d3fd/figure-4.png)

*论文图 4：六个新视角样本上参考真值与四种方法的基本音频质量平均分及均值标准误差（原论文 Figure 4）。*

在该图所示六个样本条件下，灰色参考柱在每组最高，红色 AudioGS 柱在每个样本上均高于绿色 ViGAS、浅蓝 AV-NeRF 与橙色 AV-Cloud，且最接近参考。橙色 AV-Cloud 在部分样本上明显偏低，绿色与浅蓝柱居中波动。这与感知距离的排序一致，起到人工听测与神经代理相互印证的作用。但需区分口径，深度感知音频距离是模型预测的人耳接近度，基本音频质量是 12 人小样本主观均值，样本仅 6 个且未报告置信区间与方差细节，不能外推为大规模听音结论。缺少对应像素时不得猜测具体分值，解读以相对排序与误差棒重叠程度为准。

### 距离衰减、方向性谐波与相位校正各自管什么

下表为关键组件消融，完整保留方法列与四个越小越好指标列。表前说明，完整表共 5 行 5 列，首行为表头，其余四行为完整模型与三个逐一去掉距离衰减、球谐、相位校正的变体，数值保留原文 3 至 4 位小数。

| Methods | MAG ↓ | ENV ↓ | LRE ↓ | DPAM ↓ |
| --- | --- | --- | --- | --- |
| AudioGS | 0.0892 | 0.0300 | 0.5269 | 0.0887 |
| w/o DA | 0.1018 | 0.0341 | 0.8618 | 0.0930 |
| w/o SH | 0.0911 | 0.0309 | 0.6437 | 0.0896 |
| w/o PC | 0.0906 | 0.0302 | 0.7932 | 0.0893 |

表后解释紧扣同一划分逐项比较。完整 AudioGS 在该表报告幅度距离为 0.0892，包络距离为 0.0300，左右能量比误差为 0.5269，感知距离为 0.0887。去掉距离衰减后四项分别变为 0.1018、0.0341、0.8618、0.0930，幅度与空间误差恶化最大，说明显式能量衰减定律是建立左右相对能量与整体响度的基础。去掉球谐后四项为 0.0911、0.0309、0.6437、0.0896，重建质量与空间线索同步下降，支持方向性能量分布细化耳间强度差的作用。去掉相位校正后四项为 0.0906、0.0302、0.7932、0.0893，左右能量比误差明显上升而幅度变化较小，验证传播时延校正主要修复双耳时间差而非幅度本身。

该消融每次只隔离一个因素，未提供两两组合去掉或替换刚性球模型、不同球谐阶数的对照，因此不能把收益归因到更细的阶数选择。表中未定义误差棒，四个指标的差值区间是否跨零无法判断。结合前一节整体结果看，距离衰减决定下限，相位校正决定水平定位，球谐决定方向性纹理，三者缺一都会在空间或感知上付出代价。

### 无视觉依赖的适用边界、工程选型与复现前提

假设边界首先是静态场景与逐场景优化。模型为每个场景从 7 个位姿学一组高斯，不跨场景共享权重，动态声源与移动听者的连续轨迹未验证。Replay-NVAS 数据集选取 5 个有高质量音频与标定的室内日常场景，覆盖交谈与用餐等活动，每段 3 秒，共 660 秒评估音频。输入仍需参考位姿的源双耳音频与标定好的目标位姿，若位姿标定噪声大或只有单一声道，几何衰减与方位角计算的前提即不成立，长时混响变化与移动声源也不在本次验证之内。

无视觉既是优点也是代价，在无纹理或标定不准环境中避开了视觉失效，但在有可靠几何与语义先验时也放弃了可能的辅助信息。整体平均下 AudioGS 的幅度谱距离为 0.0893，优于 AV-Cloud 的 0.1044，感知指标为 0.0887，优于 ViGAS 的 0.1179。但左右能量比整体最优仍是 ViGAS 的 0.5137，AudioGS 以 0.5269 居其次。在 SC-1052 场景下 ViGAS 以 0.4802 优于 AudioGS 的 0.7521，在 SC-1084 场景下 AV-NeRF 以 0.4082 优于 AudioGS 的 0.4757，因此不能把整体领先读成逐场景全面领先。两者比较须在同一场景划分与同一指标下进行，不把个别场景的领先外推为全部场景的结论。

部署时注意训练时间方向是从源频谱到高斯再到损失更新参数，推理是固定高斯后给定新位姿前向渲染，两者不要混为一回事。本方法不使用外部检索，融合仅指幅度三项相乘与左右耳合成，整体指标为多片段平均，解读时应同时看整体与个别场景例外。听感评价来自 12 名参与者对 6 个新视角片段的多刺激测试，采用 0 到 100 分的基本音频质量评分并给出均值标准误差，与客观感知指标方向一致，但不宜把小样本主观均值直接等同于大规模听众结论。

复现前提按信号规格与缺失项分开说。所给材料未提供可验证的代码与数据链接，读者应按论文流程自行实现。信号规格是可复现的部分，音频重采样至 16 kHz 并经 150 Hz 高通滤波，短时傅里叶变换采用 512 点快速傅里叶变换、窗长 400、跳长 160 与汉明窗。不可补的是球谐阶数、残差范围、损失权重、学习率与硬件耗时，缺失处不按惯例补充。所给材料未见附录，未来工作指向四维高斯处理动态场景与视听联合体积流，当前结论仅限静态稀疏位姿插值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频重采样至 16 kHz 并经 150 Hz 高通滤波；短时傅里叶变换采用 512 点 FFT、窗长 400、跳长 160、汉明窗；每场景处理为 3 秒片段；目标位姿由位置与朝向给定，未披露球谐阶数与前瞻延迟及 RTF。
- **训练与评测数据**：Replay-NVAS 真实室内数据集，含对话与用餐等多视角同步视频与空间音频，8 个单反相机环绕布置；选用 5 个标定高质量场景，每场景 7 个听者位姿训练、剩余 1 个位姿留出测试；评测共用 660 秒音频。
- **算力与训练耗时**：原文未披露 GPU 或 CPU 型号数量与整批耗时，仅说明逐场景训练 60 个轮次并对位置与其余参数采用不同学习率，具体数值未披露。
- **核心超参数与配置**：音频高斯位置初始化于相机均值中心附近小半径内，球谐系数初始化为 0，衰减系数初始化为 1；优化器为 Adam；残差范围系数、相位与差异损失权重及学习率具体数值原文未披露。
- **推理速度与部署开销**：推理时给定目标位置与朝向逐时频格点求值球谐与衰减并经逆变换合成，原文未披露 RTF、延迟、吞吐与显存占用。
- **开源产物与协议状态**：所给材料未见代码、权重、数据下载或演示链接的有效公开说明，本次资源核验未发现可用作者资源，不得视为已开源或可直接运行。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：总体 MAG 0.0893 较次优 AV-Cloud 0.1044 降低约 14.5%，DPAM 0.0887 较 ViGAS 0.1179 降低约 24.8%，且全程无视觉输入。

- 核心优势：直接消融中去掉距离衰减 LRE 从 0.5269 升至 0.8618，去掉相位修正升至 0.7932，去掉 SH 升至 0.6437，支撑空间建模因果贡献。

- 主要短板：总体 LRE 0.5269 高于 ViGAS 的 0.5137 仅排第二，且 SC-1107 DPAM 等 4 组分场景指标反向，不支持全指标最优结论。

- 主要短板：AV-NeRF 对比以相机均值中心代替缺失声源位置引入非同等条件，且缺显著性检验，MUSHRA 缺具体评分与标准误数值。

- 主要短板：消融表 MAG 记为 0.0892 与总表 0.0893 存在字面出入且未解释，式 3 指数形式与总损失求和项缺失，缺参数量显存 RTF 与推理时延。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
