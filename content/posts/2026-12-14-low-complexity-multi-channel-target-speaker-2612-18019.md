---
title: "Low-Complexity Multi-Channel Target Speaker Extraction on Hearables with Seamless Speaker Enrollment"
date: 2026-12-14
draft: false
tags: [目标说话人提取, 语音增强, RNN, 实时处理]
categories: [论文速递]
description: "以正面 ±30° 短时交互完成因果注册与频率感知嵌入，在约 1.0 GMACs／s 量级上实现可部署的多通道目标提取与目标缺席抑制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18019"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无预录语音的助听目标说话人提取与无缝注册"
paper_digest_original_title: "Low-Complexity Multi-Channel Target Speaker Extraction on Hearables with Seamless Speaker Enrollment"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18019v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18019v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18019v1.pdf"
paper_digest_version_manifest_sha256: "d1e5a6fed55b94e03e54c436f1552609b1a12e17062e74801874cb70addea873"
paper_digest_primary_task: "目标说话人提取"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"task","id":"task.speech-enhancement","label":"语音增强"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "RNN"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以正面 ±30° 短时交互完成因果注册与频率感知嵌入，在约 1.0 GMACs／s 量级上实现可部署的多通道目标提取与目标缺席抑制。"
paper_digest_reader_sections: [{"heading":"正面宽区域约束如何替代预录注册语音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段在线流程与三网络分工总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"频率感知嵌入与门控调制的因果实现","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"联合损失、目标缺席构造与两阶段数据策略","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"仿真与实录条件下的目标存在提取与缺席抑制","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、部署条件与复现前提","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China"],"name":"Tongtao Ling"},{"affiliations":["Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China","College of Computer Science, Inner Mongolia University, Hohhot, China"],"name":"Pengjie Shen"},{"affiliations":["Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China"],"name":"Shulin He"},{"affiliations":["Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China"],"name":"Yuxuan Ma"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei, Shenzhen, China"],"name":"Yue Qiao"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei, Shenzhen, China"],"name":"Fan Fan"},{"affiliations":["Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China"],"name":"Zhong-Qiu Wang"}]
paper_digest_abstract_sha256: "78acd197c2a0a4040b2ae6b782002aefbc3ec939abcceac1021fd16fe10eee6f"
paper_digest_sidecars: {"citation.bib":{"sha256":"f27a870700a57eb4666f239ade5fe8b9f5bb6b1a5b12ec7712bd927ad996642a","url":"/audio-research-portal/client/papers/2026-12-14/2612-18019/citation.bib"},"citation.json":{"sha256":"730a4e4f79396e2a6bb9468f6b0d34be2204eb6db3fa512db49e57793bf6856e","url":"/audio-research-portal/client/papers/2026-12-14/2612-18019/citation.json"},"citation.ris":{"sha256":"8b884c7fc2ef4554584f9f40ba3ac5a05abb7e033581ffe45ad45bc03a9e610f","url":"/audio-research-portal/client/papers/2026-12-14/2612-18019/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6a9b1ec86b7cc015e0adfcc1fd1909fbfefe6d61f2570b9277f28e9dffd75010","url":"/audio-research-portal/client/papers/2026-12-14/2612-18019/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "109455e5bee05bc5256605c3a21152d3c96fb1945acad072f4a51e5e1bc83f8b"
paper_digest_api_reader_plan_sha256: "41d03f4213c2c5eee6d82ef2c1e1a979fbf70d9491c8fc58a7c93418039ff8b8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "707783765499c84f22005e7eadba37e7f12825f26f4fa426ee6cdf1ff959859d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ce40b16e58e297e16e80df447deed7f990a571219c75f0bdf3bcbb197384d5f6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "716a2e674ab34405bdee09acfb76b7557c757d508f66cc3e6c7b0ed70a653339"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d8cee6aeb2bd61d9a4ddc580cf9d6d6f2f37e71bc60e5aaade8b5a3b9e827b97"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 无预录语音的助听目标说话人提取与无缝注册

> 英文题目：*[Low-Complexity Multi-Channel Target Speaker Extraction on Hearables with Seamless Speaker Enrollment](https://arxiv.org/abs/2612.18019v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)；[语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)
- **研究方法**：[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Tongtao Ling：Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China
- Pengjie Shen：Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China；College of Computer Science, Inner Mongolia University, Hohhot, China
- Shulin He：Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China
- Yuxuan Ma：Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China
- Yue Qiao：Institute of Media Technology and Experience Design, Huawei, Shenzhen, China
- Fan Fan：Institute of Media Technology and Experience Design, Huawei, Shenzhen, China
- Zhong-Qiu Wang：Department of Computer Science and Engineering, Southern University of Science and Technology, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 输入为 8 通道含混响多说话人混合信号，目标是在助听等边缘设备上实时提取佩戴者想听的目标说话人直达声。现有目标说话人提取多依赖预先录制的注册语音得到说话人向量，使用不便，而 Look Once to Hear 虽利用面对目标的空间先验免去干净注册语音，但注册网络为非因果离线结构，需看到整段注册语音再做全局时间平均，且把整句压缩为单一全局向量，丢弃随频率变化的说话人特性，计算与运行内存难以装入助听设备。

**核心思路与方法架构：** 与最接近基线的实质增量是保留短时正前方空间先验但改为因果流式注册，并保留频率维度的说话人表示，再用轻量门控做条件融合，去掉耗时的自注意力与展开操作。以 16 kHz 8 通道信号为例，经 20 ms 窗长、10 ms 跳长的短时傅里叶变换得到 161 个频点的时频张量，注册增强网络逐帧估计幅度掩蔽并做个人语音活动检测（pVAD，用于逐帧判断正前方目标是否活动），得到的增强幅度经二维卷积编码与长短时记忆网络得到每帧频率相关表示，再用因果注意力统计池化递归累积一阶与二阶统计量形成频率相关说话人嵌入，提取阶段该嵌入经频率门控逐频调制混合表示后估计复数比掩蔽并经逆变换输出波形，注册完成后目标不再需要停留在正前方。

**关键实验与核心代价：** 在模拟目标存在集上，原文报告注册增强平均信号失真比（SDR，越高越好 ↑）改进约 1.0 dB、尺度不变信号失真比（SI-SDR，越高越好 ↑）改进约 0.5 dB，其中仅含噪声的 EE2 从 9.2 dB 变为 11.3 dB、SI-SDR 从 7.4 dB 变为 8.2 dB，仅含目标的 EE3 从 10.9 dB 变为 11.3 dB；提取阶段 SI-SDR 在全部测试集改进超过 3.0 dB，其中 TSE0 从 5.2 dB 变为 9.5 dB。在实录目标存在集上，TSE1 从 6.1 dB 变为 9.9 dB，TSE4 从 7.7 dB 变为 10.3 dB，仅含目标的 TSE3 的 SI-SDR 从基线 11.7 dB 变为 12.5 dB，表内差值为 0.8 dB，原文正文文字记为 0.7 dB。在目标缺失集上，EE5 的能量抑制比（ESR，越高越好 ↑）在模拟和实录分别改进 4.9 dB 和 3.8 dB，实录 TSE5 为 42.2 dB，高于基线的 33.3 dB。代价方面注册网络仅 0.12 M 参数与 1.05 GMACs/s，提取网络仅 0.11 M 参数与 0.94 GMACs/s，流式提取运行张量内存为 1.18 MB，低于基线提取的 10.32 MB。消融显示去掉 pVAD 后模拟 TSE5 的 ESR 从 51.3 dB 变为 13.6 dB，说明抑制能力高度依赖该分支。

**适用边界与深读导览：** 结论成立前提是注册期目标在正前方正负 30 度内停留数秒且干扰在区域外，若目标从未进入正前方或注册段极短则表示不可靠；实录仅涉及 10 名佩戴者分 2 个会话采集的约 8 小时数据，跨佩戴者与跨环境泛化仍有限，有音频演示页时可对照试听正前方注册与移位后跟踪现象。深读线索可围绕频率相关表示为何在低中频更具区分度而高频趋于饱和，以及注册时长与说话人相似度如何共同决定高混淆条件下的提取稳定性展开核查。

## 🔗 开源与复现资源

- 论文所列链接：<https://rickltt.github.io/seamless_tse/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 正面宽区域约束如何替代预录注册语音

助听选择性聆听要求佩戴者在多说话人噪声混响环境中实时听到想听的人。传统做法依赖目标说话人事先提供的注册语音，从中提取固定向量作为提取网络的身份线索。这种方式在日常交互中并不方便，佩戴者可能临时想听正在说话的人，而该人从未录制过干净注册语音。

已有思路利用佩戴者短暂注视目标的自然动作建立身份。注视期间目标位于正面，对应方法假设目标固定在 0° 方向，再以非因果网络对整段注册语音建模并压缩为单一全局向量。该路线存在三处代价，其一是需要看到未来帧，无法逐帧输出，其二是自注意力与展开操作带来较大计算与内存开销，其三是把时间与频率信息压缩为一个向量，丢失了随频率变化的说话人特征。

![原论文 Figure 1：Illustration of seamless speaker enrollment.](/audio-research-portal/images/papers/2612.18019/figure-1-de00f27987ced1f5.png)

*论文图 1：佩戴者正面宽区域注册示意，目标在 ±30° 内，干扰与背景噪声在区域外，混响路径同时存在（原论文 Figure 1）。*

上图把注册期的空间假设讲得很直白。佩戴助听设备的听者位于左侧，绿色扇形为正面注册区域，标注为 0° 与 ±30° 。目标女声站在扇形内并面向佩戴者，绿色箭头表示直达声，紫色虚线表示经墙面反射的混响。右侧 1 男 1 女为干扰说话人，右上黄色波纹为背景噪声，均位于扇形之外。该设计的含义是空间约束只在短暂注册期有效，注册完成后即使用目标离开正面，系统仍以身份嵌入跟踪提取。

本文提出的无缝注册把这几秒自然交互本身变成注册。注册网络只用当前帧与过去帧增强正面目标，同时逐帧累积频率感知嵌入。嵌入完成后，提取网络不再依赖方位，身份成为唯一线索。两阶段共用因果结构，目标是把参数量、计算量与运行时内存同时压到助听设备可接受范围，同时保留目标存在时的提取质量与目标缺席时的抑制能力。

### 两阶段在线流程与三网络分工总览

系统按时间分为注册与提取两个阶段。注册输入为 \(P\) 通道噪声混响混合 \(y_e\) ，经短时傅里叶变换得到 \(Y_e\) 。因果增强网络逐帧估计幅度掩蔽并乘到参考通道幅度谱上，得到估计目标幅度，同时输出帧级个人语音活动检测结果，取值为 0 或 1 ，用于抑制非目标残留帧。增强后的幅度帧立即送入因果说话人编码器，递归更新形状为 \(F\) × \(2H\) 的频率感知嵌入。

注册结束时刻的嵌入记为 \(E\) ，其频率维与后续提取网络的时频张量对齐。提取输入为后续混合 \(y_{mix}\) ，网络以 \(E\) 为条件逐帧估计复数比掩蔽并作用于参考通道频谱，再与检测概率相乘后经逆变换得到波形。三个网络为增强模型、嵌入模型与提取模型，联合端到端训练，推理时按帧前向推进，不需要等待整段注册结束再统一编码。

下表比较了轻量版本与原始量级版本的名义参数量、计算量与内存，是理解公平性的关键。表头单位已给出，参数量单位为 M ，计算量单位为 GMACs／s ，内存单位为 MB ，流式张量内存仅统计提取阶段。

| System | DNN | Causal? | #params (M) | GMACs/s | Model Memory (MB) | Run-time Tensor Memory of TSE (MB) |
| --- | --- | --- | --- | --- | --- | --- |
| LookOnceToHear-V1 | DNNenh&emb | ✗ | 0.76 | 1.05 | 2.89 | – |
| LookOnceToHear-V1 | DNNtse | ✓ | 0.93 | 1.07 | 3.53 | 10.32 |
| MC-TSE-SSE-V1 (CausalTFGridNet + FreqEmb) | DNNenh&emb | ✓ | 0.12 | 1.05 | 0.38 | – |
| MC-TSE-SSE-V1 (CausalTFGridNet + FreqGating) | DNNtse | ✓ | 0.11 | 0.94 | 0.42 | 1.18 |
| LookOnceToHear-V2 | DNNenh&emb | ✗ | 4.02 | 21.79 | 15.33 | – |
| LookOnceToHear-V2 | DNNtse | ✓ | 3.15 | 6.68 | 12.03 | 27.22 |
| MC-TSE-SSE-V2 (CausalTFGridNet + FreqEmb) | DNNenh&emb | ✓ | 0.52 | 6.48 | 1.97 | – |
| MC-TSE-SSE-V2 (CausalTFGridNet + FreqGating) | DNNtse | ✓ | 0.55 | 6.31 | 2.10 | 3.65 |

表中 MC-TSE-SSE-V1 注册分支为 0.12 M 参数与 1.05 GMACs／s ，模型内存为 0.38 MB ，提取分支为 0.11 M 参数与 0.94 GMACs／s ，模型内存为 0.42 MB ，流式张量内存为 1.18 MB 。对照的 LookOnceToHear-V1 注册分支为 0.76 M 参数与 1.05 GMACs／s ，提取分支为 0.93 M 参数与 1.07 GMACs／s ，流式张量内存为 10.32 MB 。V2 量级下 MC-TSE-SSE-V2 提取分支为 0.55 M 参数与 6.31 GMACs／s ，而 LookOnceToHear-V2 提取分支为 3.15 M 参数与 6.68 GMACs／s ，注册分支差距更大，前者为 0.52 M 参数与 6.48 GMACs／s ，后者为 4.02 M 参数与 21.79 GMACs／s 。因果标记同样重要，新方法两分支均为因果，对照注册分支为非因果，这决定了后者必须看到完整注册段才能输出嵌入。

![原论文 Figure 4：MC-TSE system with seamless speaker enrollment.](/audio-research-portal/images/papers/2612.18019/figure-4-2e14afbb86f1ce4b.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 4）

*论文图 4：无缝注册与目标提取两阶段系统框图，左侧生成频率感知嵌入，右侧以嵌入调制连续提取（原论文 Figure 4）。*

上图对应两阶段数据去向。左半为无缝注册，底部波形随时间向右推进，增强与嵌入模型叠放在中间，向上输出条状频率感知嵌入。右半为目标提取，底部为后续混合波形，嵌入箭头从左侧横向送入提取模型，模型向上分出提取输出与个人语音活动检测两条支路，两者相乘得到估计目标语音。该图说明空间信息只用于左侧短暂阶段，右侧完全由身份嵌入驱动，这是摆脱方位绑定的结构前提。

### 频率感知嵌入与门控调制的因果实现

以 1 s 语音为例可走通张量形状。16 kHz 采样下 1 s 为 16,000 个样点，窗长 20 ms 对应 320 个样点，步长 10 ms 对应 160 个样点，频点数 \(F\) 为 161 个，帧数约为 99 帧至 101 帧，取整与补边方式会带来一帧左右浮动。8 通道频谱形状为 8 × \(T\) × 161 ，实部虚部加参考通道幅度拼接后通道数为 2×8＋1 ，即 17 × \(T\) × 161 。通道间幅度差与通道间相位差分别按预定传声器对计算，前者堆叠为幅度差张量，后者取余弦与正弦堆叠为相位差张量，3 路经不同二维卷积编码后融合成统一时频表示。

频率感知嵌入保留频率维是关键改动。估计目标幅度先经因果二维卷积编码与长短时记忆网络得到每帧 \(F\) × \(H\) 表示，再经两层轻量网络计算非归一化注意力权重。因果注意力统计池化把权重、一阶加权和与二阶加权和分别递归累积，只用当前帧与过去帧更新均值与标准差，最终拼接为 \(F\) × \(2H\) 嵌入。V1 每频点维度为 32 ，V2 为 128 。与压缩整句为一个向量的方法不同，该嵌入每个频点都有独立的均值与标准差，可与提取网络的频率维直接对齐。

![原论文 Figure 6：Architecture of CausalTFGridNet for TSE. For SSE, both FreqEmb and FreqGating are omitted.](/audio-research-portal/images/papers/2612.18019/figure-6-54553aae3350bf11.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 6）

*论文图 6：面向提取的因果时频网格网络结构，底部融合三路特征，中部经门控与谱时建模输出双分支（原论文 Figure 6）。*

上图为提取所用的因果时频网格网络。底部 3 路编码器分别处理通道间相位差、实部加幅度与通道间幅度差，汇总后进入 \(B\) 个因果网格块。每块先经频率门控注入嵌入，再经帧内谱模块与子带时序模块建模。左侧虚线展开为子带时序支路，采用层归一化加单向门控循环加线性层，输出只依赖当前帧与过去帧。右侧虚线展开为帧内谱支路，采用层归一化加双向门控循环加线性层，循环只在同一帧的频率维内双向流动，不跨时间向未来偷看。顶部左侧为提取分支，右侧为检测分支，分别经卷积与 Sigmoid 后与参考通道频谱相乘。注册阶段去掉门控与嵌入输入，其余因果结构保持一致。

门控的作用是让嵌入按频率调制混合表示。嵌入经线性加 reshape 得到查询 \([D,1,F]\) ，混合表示经二维卷积得到键与值 \([D,T_{mix},F]\) 。查询与键逐元素相乘后再经 Sigmoid 得到门，再与值逐元素相乘得到输出。全部操作逐帧独立， \(D\) 为特征维， \(T_{mix}\) 为提取段帧数， \(F\) 为 161 个频点。该设计只用轻量卷积与逐元素乘法，避免了跨帧自注意力，计算量与内存随时间线性增长，适合助听设备的流式约束。

### 联合损失、目标缺席构造与两阶段数据策略

训练同时优化注册与提取。注册损失包含幅度重建项与检测项，幅度项对估计幅度与目标幅度做 0.3 次幂压缩后求一阶距离，检测项为帧级二分类交叉熵，标签来自 Silero 工具得到的 0 或 1 活动标注。提取损失包含幅度一阶距离、加权信噪比损失与检测损失三项，总体损失再以 0.5 与 1.0 加权注册与提取两部分。幅度压缩保留弱能量细节，加权信噪比侧重波形级保真，检测分支促使网络在目标不活动帧输出接近零。

为提升目标缺席时的可靠性，训练显式构造目标缺席样本，即注册的说话人不出席后续混合，期望输出为全零信号。同时采用困难负样本挖掘，优先选择与注册目标嵌入相似度高的干扰说话人，迫使网络在音色相近时仍能区分目标与干扰。消融中去掉检测分支或困难负样本挖掘后，目标缺席抑制下降最为明显，说明这两项主要服务于拒绝能力，而空间特征与谱损失更直接影响目标存在时的提取质量。

数据分两阶段组织。仿真干净语音来自 LibriSpeech ，训练用训练集，验证用开发集，测试用测试集，COMSOL 仿真 50,000 个房间并结合头部相关传输函数建模遮挡，目标与干扰经房间冲激响应卷积生成混响多通道信号，直达声作为训练目标。每样本干扰说话人数取自 1 个至 2 个，背景噪声源数取自 0 个至 1 个，信噪比范围为 -5 dB 至 10 dB 。实录约 8 小时，10 名佩戴者分 2 个阶段采集，每名佩戴者对应其余 4 人在 8 个方位录制，前后左右两个距离为 0.5 m 与 1.75 m ，每种说话人位置组合约 90 s ，环境噪声采自餐厅与咖啡馆。第一阶段实录用于与仿真按 1 比 1 联合训练，第二阶段实录保留为测试。每个评测集合含 300 个 8 通道混合，每个长 6 s ，注册与提取各 6 个条件，覆盖正面目标加不同数量干扰与噪声，以及目标缺席情形。

优化与信号表示细节进一步支撑复现。短时傅里叶变换窗长为 20 ms ，跳长为 10 ms ，分析窗采用平方根汉恩窗，采样率为 16 kHz ，对应 161 个频点。训练采用 ADAM 优化器，每轮动态生成 20,000 个混合，验证集固定为 3,000 个混合，初始学习率为 5 × 10-4 ，验证损失连续 3 轮无改善则减半。联合训练收敛后再以 1 比 1 混合仿真与实录样本进行联合学习，并将学习率降至 10-4 ，以适应真实声学条件并保留仿真学到的知识。

### 仿真与实录条件下的目标存在提取与缺席抑制

评测协议先讲清公平性与执行分工。V1 对比把两方法的计算量都限制在约 1.0 GMACs／s 量级，输入特征与训练数据相同，注册分支记为 DNNenh 与 emb ，提取分支记为 DNNtse 。注册阶段利用多通道空间线索增强位于正面 ±30° 范围内的目标语音，同时以因果流式方式累积频率相关的说话人嵌入，注册完成后不再要求目标停留在正面区域，提取阶段以该嵌入调制混合表征并持续跟踪目标。目标存在条件用信号失真比、尺度不变信号失真比、语音质量感知评估、可懂度客观分与深度噪声抑制平均意见分衡量，数值越大越好。目标缺席条件期望输出全零信号，用能量抑制比衡量，定义为参考通道混合能量与输出能量之比取对数，数值越大表示残留越小。

#### 仿真集合上的注册增强与目标提取

下表为仿真 V1 结果，左侧为注册增强 EE0 至 EE4 ，右侧为目标提取 TSE0 至 TSE4 ，指标单位见表头，信号失真比与尺度不变信号失真比单位为 dB 。仿真混合由干净语音与房间脉冲响应卷积生成，干扰人数与噪声有无逐级变化，混合信噪比覆盖较宽范围，注册目标位于正面区域而干扰位于区域之外，因而能够检验空间先验与身份调制的衔接效果。

| System | EE Test Set | EE SDR | EE SI-SDR | EE PESQ | EE STOI | EE DNSMOS (OVRL) | TSE Test Set | TSE SDR | TSE SI-SDR | TSE PESQ | TSE STOI | TSE DNSMOS (OVRL) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mixture |  | 1.7 | −0.8 | 1.13 | 0.710 | 2.28 |  | 2.0 | −0.9 | 1.22 | 0.745 | 2.29 |
| LookOnceToHear-V1 | EE0 | 9.3 | 7.7 | 1.61 | 0.875 | 2.51 | TSE0 | 7.7 | 5.2 | 1.65 | 0.858 | 2.40 |
| MC-TSE-SSE-V1 |  | 10.1 | 8.0 | 1.64 | 0.891 | 2.62 |  | 10.7 | 9.5 | 2.12 | 0.917 | 2.63 |
| Mixture |  | 3.9 | 0.8 | 1.22 | 0.759 | 2.37 |  | 2.0 | −0.9 | 1.26 | 0.747 | 2.25 |
| LookOnceToHear-V1 | EE1 | 11.1 | 8.3 | 1.78 | 0.829 | 2.60 | TSE1 | 8.0 | 6.6 | 1.94 | 0.854 | 2.41 |
| MC-TSE-SSE-V1 |  | 12.1 | 8.7 | 1.83 | 0.868 | 2.76 |  | 10.2 | 10.4 | 2.18 | 0.905 | 2.61 |
| Mixture |  | 1.8 | −0.6 | 1.13 | 0.717 | 2.28 |  | 2.0 | −0.8 | 1.20 | 0.752 | 2.26 |
| LookOnceToHear-V1 | EE2 | 9.2 | 7.4 | 1.67 | 0.863 | 2.56 | TSE2 | 10.4 | 7.6 | 2.05 | 0.875 | 2.56 |
| MC-TSE-SSE-V1 |  | 11.3 | 8.2 | 1.68 | 0.885 | 2.72 |  | 12.2 | 10.7 | 2.26 | 0.931 | 2.75 |
| Mixture |  | 3.9 | 1.0 | 1.23 | 0.767 | 2.36 |  | 7.9 | 3.3 | 1.55 | 0.844 | 2.38 |
| LookOnceToHear-V1 | EE3 | 10.9 | 8.2 | 1.84 | 0.892 | 2.53 | TSE3 | 12.7 | 10.2 | 2.43 | 0.916 | 2.69 |
| MC-TSE-SSE-V1 |  | 11.3 | 8.9 | 1.87 | 0.913 | 2.64 |  | 14.1 | 13.5 | 2.79 | 0.942 | 2.89 |
| Mixture |  | 2.1 | −0.7 | 1.13 | 0.715 | 2.27 |  | 2.0 | −0.6 | 1.21 | 0.726 | 2.26 |
| LookOnceToHear-V1 | EE4 | 9.1 | 7.3 | 1.57 | 0.866 | 2.42 | TSE4 | 8.0 | 6.6 | 1.84 | 0.855 | 2.38 |
| MC-TSE-SSE-V1 |  | 10.2 | 7.8 | 1.67 | 0.886 | 2.61 |  | 10.7 | 9.8 | 2.09 | 0.908 | 2.57 |

仿真目标存在部分注册增强呈现一致增益。EE0 条件下 MC-TSE-SSE-V1 信号失真比为 10.1 dB ，对照 LookOnceToHear-V1 为 9.3 dB ，尺度不变信号失真比分别为 8.0 dB 与 7.7 dB 。EE2 增益最大，前者信号失真比为 11.3 dB ，后者为 9.2 dB ，尺度不变信号失真比分别为 8.2 dB 与 7.4 dB 。仅含目标语音的 EE3 增益最小，前者为 11.3 dB ，后者为 10.9 dB ，说明无干扰时两方法都已接近较好增强，空间增强的余量自然收窄。

提取阶段差距进一步拉大，说明频率嵌入与门控调制在身份区分中作用更直接。TSE0 尺度不变信号失真比分别为 9.5 dB 与 5.2 dB ，TSE1 分别为 10.4 dB 与 6.6 dB ，TSE2 分别为 10.7 dB 与 7.6 dB ，TSE3 分别为 13.5 dB 与 10.2 dB ，含两个干扰加噪声的 TSE4 分别为 9.8 dB 与 6.6 dB 。感知指标同向提升但幅度小于波形指标，例如 TSE0 语音质量感知评估分别为 2.12 与 1.65 ，可懂度客观分分别为 0.917 与 0.858 ，表明波形重建改善大于感知代理分的改善。

#### 实录迁移与目标缺席时的抑制行为

下表为实录 V1 结果，划分与指标与仿真表相同，可直接对比仿真到实录的迁移。实录数据来自样机在食堂与咖啡厅等真实环境中的采集，包含多名佩戴者与多个方位的单人录音，测试时动态混合为多通道混合，因而混响与头部遮挡效应更贴近实际佩戴条件，适合检验协同训练后的泛化能力。

| System | EE Test Set | EE SDR | EE SI-SDR | EE PESQ | EE STOI | EE DNSMOS (OVRL) | TSE Test Set | TSE SDR | TSE SI-SDR | TSE PESQ | TSE STOI | TSE DNSMOS (OVRL) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mixture |  | 0.8 | 0.7 | 1.18 | 0.748 | 2.36 |  | 1.3 | 1.2 | 1.29 | 0.798 | 1.99 |
| LookOnceToHear-V1 | EE0 | 7.7 | 6.4 | 1.56 | 0.825 | 2.49 | TSE0 | 8.2 | 7.9 | 1.89 | 0.841 | 2.61 |
| MC-TSE-SSE-V1 |  | 9.4 | 8.9 | 1.72 | 0.876 | 2.56 |  | 11.2 | 10.6 | 2.05 | 0.886 | 2.78 |
| Mixture |  | 0.7 | 0.7 | 1.18 | 0.753 | 2.34 |  | 0.6 | 0.6 | 1.29 | 0.767 | 2.03 |
| LookOnceToHear-V1 | EE1 | 7.5 | 6.2 | 1.45 | 0.813 | 2.44 | TSE1 | 6.4 | 6.1 | 1.95 | 0.847 | 2.44 |
| MC-TSE-SSE-V1 |  | 9.2 | 8.7 | 1.61 | 0.871 | 2.51 |  | 10.4 | 9.9 | 2.12 | 0.883 | 2.66 |
| Mixture |  | 0.1 | 0.0 | 1.17 | 0.727 | 2.36 |  | 0.9 | 0.8 | 1.25 | 0.815 | 2.06 |
| LookOnceToHear-V1 | EE2 | 6.9 | 5.7 | 1.41 | 0.790 | 2.42 | TSE2 | 11.1 | 10.7 | 2.03 | 0.861 | 2.79 |
| MC-TSE-SSE-V1 |  | 8.9 | 8.4 | 1.60 | 0.837 | 2.47 |  | 13.4 | 12.8 | 2.30 | 0.890 | 2.93 |
| Mixture |  | 0.4 | 0.3 | 1.19 | 0.730 | 2.33 |  | 7.3 | 7.2 | 2.04 | 0.933 | 2.21 |
| LookOnceToHear-V1 | EE3 | 8.1 | 7.7 | 1.54 | 0.835 | 2.57 | TSE3 | 12.5 | 11.7 | 2.76 | 0.939 | 2.90 |
| MC-TSE-SSE-V1 |  | 8.9 | 8.4 | 1.61 | 0.859 | 2.64 |  | 14.0 | 12.5 | 2.78 | 0.942 | 2.94 |
| Mixture |  | 0.2 | 0.1 | 1.16 | 0.724 | 2.37 |  | 0.6 | 0.5 | 1.29 | 0.771 | 1.96 |
| LookOnceToHear-V1 | EE4 | 6.9 | 6.5 | 1.49 | 0.817 | 2.46 | TSE4 | 8.1 | 7.7 | 2.00 | 0.842 | 2.55 |
| MC-TSE-SSE-V1 |  | 7.6 | 7.3 | 1.55 | 0.849 | 2.47 |  | 10.9 | 10.3 | 2.11 | 0.865 | 2.66 |

实录目标存在部分同样全部优于对照。EE0 信号失真比分别为 9.4 dB 与 7.7 dB ，尺度不变信号失真比分别为 8.9 dB 与 6.4 dB 。EE2 分别为 8.9 dB 与 6.9 dB ，尺度不变信号失真比分别为 8.4 dB 与 5.7 dB 。TSE1 尺度不变信号失真比分别为 9.9 dB 与 6.1 dB ，为实录提取中差距最大的条件之一。即使在最难的 TSE4 ，信号失真比分别为 10.9 dB 与 8.1 dB ，尺度不变信号失真比分别为 10.3 dB 与 7.7 dB 。仅含目标语音的 TSE3 差距最小，尺度不变信号失真比分别为 12.5 dB 与 11.7 dB ，语音质量感知评估分别为 2.78 与 2.76 ，几乎持平，说明身份调制在有干扰时价值更大，无干扰时主要体现为去混响。

目标缺席抑制与频率分析进一步支撑结论。原文报告 V1 在仿真与实录的目标缺席集合上能量抑制比均高于对照，实录提取缺席条件下 MC-TSE-SSE-V1 达到 42.2 dB ，对照为 33.3 dB ，表明检测分支与频率门控在目标不出席时能更彻底地置零。消融中去掉检测分支后缺席抑制急剧下降，去掉困难负样本挖掘后高抑制样本占比明显下降，去掉频率嵌入或门控后提取与抑制同时下降。检测分支逐帧判断目标活动并抑制残留非目标帧，困难负样本挖掘在训练中偏向挑选与目标嵌入相似的干扰说话人，促使模型在声学相似条件下仍能拒绝错误提取。
#### 频率维度保留的曲线证据与适用边界

![原论文 Figure 8：Frequency-wise cosine similarity of FreqEmb extracted from different noisy-reverberant enrollment…](/audio-research-portal/images/papers/2612.18019/figure-7-a3175791942ec69b.png)

*论文图 7：三组性别组合下频率分 bin 余弦相似度曲线，比较同一说话人与不同说话人嵌入的区分度（原论文 Figure 8）。*

上图解释频率维为何值得保留。三个子图分别为男性对比男性、女性对比女性、男性对比女性，横轴为频率 0 kHz 至 8 kHz ，纵轴为余弦相似度 0.60 至 1.00 ，橙色为同一说话人不同语音段的相似度，蓝色为不同说话人的相似度。原文指出同一说话人曲线整体高于不同说话人曲线，差异在低中频更明显，不同说话人对的区分频段并不完全相同，高频段两条曲线都趋近于 1.00 。细看曲线可见子图丙蓝色曲线在 0 kHz 附近与 4 kHz 至 5 kHz 区间下探最深，子图甲蓝色曲线在 3 kHz 至 5 kHz 出现多处凹谷，而橙色曲线在全频段保持平坦高位。该形态说明说话人区分信息集中于低中频且随频率变化，把整句压缩为单一向量会抹掉这种结构，因而保留频率维更利于后续门控逐频调制。

还需点出未胜出与未覆盖之处。EE3 与 TSE3 这类仅含目标语音的条件增益最小，说明在无干扰时两方法差距收窄。原文另以曲线报告注册时长与干扰相似度的影响，1 s 以内延长注册带来最陡峭的提升，超过 1 s 后新方法仍能继续获益而对照提升趋缓，高相似干扰下对照下降更快而新方法相对平稳，但这些曲线未纳入本精简表，不作为最优性判据。全部客观指标均为信号级与神经代理分，原文未报告人工平均意见分与听众数，实际听感仍需以受控试听验证。

### 假设边界、部署条件与复现前提

方法的有效边界首先是注册期的空间假设。目标在注册期位于正面 ±30° 内，干扰位于区域外，注册完成后目标可自由移动，提取不再依赖方位。若注册期目标不在正面，或正面同时混入强干扰，注册嵌入将不可靠，后续提取无从谈起。原文未验证佩戴者头部转动、目标在注册中途进出正面、以及极短于 0.5 s 注册的情形，这些是实际佩戴中最易失效的环节。

部署层面已给出可运行的原型证据。8 传声器阵列每侧耳罩 4 个，0 号与 4 号为两侧中心参考传声器，周围传声器按 2.8 cm 半径与 120° 间隔布置，通道间相位差取 7 对跨侧组合，通道间幅度差再增加 6 对同侧组合。原型在 Raspberry Pi 5 上实时运行注册与提取，经外接声卡输出至耳机，并提供网页界面配置注册时长与增益、启停检测分支与提取。该演示证明因果低内存设计可在边缘设备上闭环运行，但原文未披露端到端延迟、前视长度与实时率，功耗与发热同样未见测量。

复现需区分三件事。数据方面仿真与实录划分、信噪比范围与混合规则已交代清楚，可按相同规则动态混合。模型方面 V1 与 V2 的特征维、块数与隐状态维度已给出，损失权重与两阶段训练策略完整，但温度等缺值不应按惯例补充，原文未披露的优化细节与随机种子不宜自行假设。公开物方面原文未提供代码仓库与权重下载，仅提及演示网页且资源清单标为第三方收录，因此应视为算法可复现但工程需自行实现，附录要点以所见正文为准，所给材料未见附录。

注册时长直接影响嵌入的信息量。原文在模拟集上比较不同注册时长，从 0.5 s 增至 1 s 时提升最为明显，说明极短注册难以建立稳定身份表示。超过 1 s 后所提方法仍能从新增语音中获益，而对比方法增益趋缓。在相近计算量下，所提方法仅用 1 s 注册即超过对比方法 6 s 注册的效果，表明按频率保留身份线索能更充分利用有限观测。若实际佩戴中注册被打断或目标提前离开正面，嵌入将偏向不完整观测，后续提取仍需依靠已建立的频率相关表示进行跟踪。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，窗长 20 ms，步长 10 ms，平方根汉恩窗，频点数 161 个，8 通道输入，参考通道为 0 号传声器
- **训练与评测数据**：仿真采用 LibriSpeech 训练集与验证集，COMSOL 仿真 50,000 个房间并结合头部相关传输函数，干扰说话人数取自 1 个至 2 个，噪声源数取自 0 个至 1 个，信噪比范围为 -5 dB 至 10 dB，实录约 8 小时，10 名佩戴者分 2 个阶段采集，目标缺席样本同步构造
- **算力与训练耗时**：原文未披露训练所用加速器型号与数量，部署验证采用 Raspberry Pi 5 经通用串行总线连接 8 传声器阵列并以外接声卡输出至耳机
- **核心超参数与配置**：优化器为 ADAM，初始学习率 5×10-4，验证损失 3 轮不下降则减半，最多 100 轮，每轮动态生成 20,000 个混合样本，验证集固定 3,000 个，增强损失权重与提取损失权重分别为 0.5 与 1.0，V1 每频点嵌入维度为 32
- **推理速度与部署开销**：MC-TSE-SSE-V1 注册分支约 0.12 M 参数与 1.05 GMACs／s，提取分支约 0.11 M 参数与 0.94 GMACs／s，流式张量内存 1.18 MB，V2 提取分支约 0.55 M 参数与 6.31 GMACs／s
- **开源产物与协议状态**：原文未给出代码仓库与权重下载说明，仅在正文提及演示网页链接，本轮资源清单将其标为第三方收录且可访问，不等同于作者代码已公开，是否可直接运行仍需以原文后续发布为准
- **附录与补充材料要点**：所给材料未见附录，超参数细节、阵列几何与测试划分均来自正文第 4 节与表格标题行

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18019v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：约 1.0GMACs/s 下模拟 TSE0 的 SI-SDR 从 5.2 dB 升至 9.5 dB、实录 TSE1 从 6.1 dB 升至 9.9 dB 且 V2 的 TSE4 模拟 12.1 dB 高于基线 11.7 dB，但同表 EE4 模拟 10.3 dB 低于基线 11.0 dB 并非全面领先。

- 核心优势：因果注意力统计池化递归累积一阶二阶统计量保留频率维嵌入并经频率门控逐频调制，去掉嵌入后 SI-SDR 从 9.8 dB 降至 9.2 dB 支撑必要性。

- 核心优势：注册仅 0.12M 参数 1.05GMACs/s、提取仅 0.11M 参数 0.94GMACs/s 且流式内存 1.18 MB 远低于基线提取 10.32 MB，V2 注册 6.48GMACs/s 远低于基线 21.79GMACs/s。

- 主要短板：宣称实时流式低延迟却未给出实测 RTF、算法前瞻、帧延迟与延迟毫秒数，仅以 GMACs 与内存佐证，属主张与验证脱节。

- 主要短板：听感结论仅靠 PESQ、STOI 与 DNSMOS 等客观代理指标而无真人 MOS 盲测，且消融中与 SI-SDR 和 ESR 背离，不能支撑人类感知更优。

- 主要短板：实录 TSE3 表内差值 0.8 dB 与正文 0.7 dB 文字不一致，且 pVAD 二值化阈值与等于阈值处理未说明，构成表文与符号交代缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
