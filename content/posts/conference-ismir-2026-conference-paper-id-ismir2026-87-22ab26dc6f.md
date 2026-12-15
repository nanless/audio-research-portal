---
title: "Improved Robustness in AI-Generated Music Detection"
date: 2026-12-15
draft: false
description: "变速移动伪影峰位导致检测崩溃，本文用对数频率加单滤波器互相关实现结构不变，在干净音频上追平对照并在变速下保持高分，代价是仅覆盖单类攻击与三种生成器。"
tags: ["信号处理", "鲁棒性", "音乐", "音频深度伪造检测"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "对数频率平移不变的生成音乐检测"
paper_digest_original_title: "Improved Robustness in AI-Generated Music Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-87"
paper_digest_workbench_source_sha256: "5aebd4a3c93c1409cee16124bef4c1d0899726aae936410b8a0c075e83f5113b"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_87.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1EF1TlpTvgHxVZYe4lJJGa0rUYWdQEqY5&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "变速移动伪影峰位导致检测崩溃，本文用对数频率加单滤波器互相关实现结构不变，在干净音频上追平对照并在变速下保持高分，代价是仅覆盖单类攻击与三种生成器。"
paper_digest_reader_sections: [{"heading":"变速攻击为何让伪影检测失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"对数频率平移与最大池化构成的不变检测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"伪指纹提取、互相关滤波与双输出判读","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合损失、稠密梯度与变速区间训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"抗变速攻击的主结果、阈值外推与变调局限","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"单类攻击假设、生成器覆盖与部署复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science, Ecole Centrale de Lyon, France"],"name":"Emile Dugelay"},{"affiliations":["Department of Computer Science, Ecole Centrale de Lyon, France"],"name":"Thomas Barand"},{"affiliations":["Department of Computer Science, Ecole Centrale de Lyon, France"],"name":"Aurélien Laouar"},{"affiliations":["Department of Computer Science, Ecole Centrale de Lyon, France"],"name":"Baptiste Campeas"},{"affiliations":["Deezer Research, Paris, France"],"name":"Darius Afchar"},{"affiliations":["Deezer Research, Paris, France"],"name":"Romain Hennequin"}]
paper_digest_abstract_sha256: "f4678d6bfd2ab3a26dbe72fe6bf56edc2a677f78a841c70934907786b6c7ca7d"
paper_digest_sidecars: {"citation.bib":{"sha256":"bdfff30f9e1981550e741370aa455ead14bc73896b1926eb7f0704c9a7defd2c","url":"/audio-research-portal/client/papers/2026-12-15/conference-22ab26dc6f21b86ed4824b40/citation.bib"},"citation.json":{"sha256":"a635a95ab489223b78322ea5120fe6e8ad3be708daf846d75b6f2bc3a30fc563","url":"/audio-research-portal/client/papers/2026-12-15/conference-22ab26dc6f21b86ed4824b40/citation.json"},"citation.ris":{"sha256":"6168a0273bda08a50fbd60fcea000ca5c9dde9f623ff3434e37c2c3603cb0b43","url":"/audio-research-portal/client/papers/2026-12-15/conference-22ab26dc6f21b86ed4824b40/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d48c73d63e26aad18e6ee1b75f5e1c9c6c20ba394e0be2fbc78634d385a606db","url":"/audio-research-portal/client/papers/2026-12-15/conference-22ab26dc6f21b86ed4824b40/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-87"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_87.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1EF1TlpTvgHxVZYe4lJJGa0rUYWdQEqY5&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6c0295a5284bdcd399ca7fd377555b19dd248ae081ef8041bd9055ed81e71dbd"
paper_digest_api_reader_plan_sha256: "0338538e270735473f603ece8236241d165e7bf5569e6806c53bca761dc00913"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ff0f12dffe59e196094384d8c6a14a0c7636b5257ca8bdd7fd15cc2e96dbf864"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4f0ca4aca27e11d60c60809641acc8f576d71fa2f34d419982d2e6af718b6823"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "73be5e9a0cbb3ef2bc8943adc9759e88683223b683bac6ee953df333b0f7678f"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4a98be98fb2c44f65e301684ed4844bef83a9969ed0e6b4f9d7163377059726b"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "信号处理"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 对数频率平移不变的生成音乐检测

> 英文题目：*Improved Robustness in AI-Generated Music Detection*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-87`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_87.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1EF1TlpTvgHxVZYe4lJJGa0rUYWdQEqY5&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.0/10 | 技术严谨 7.0/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Emile Dugelay：Department of Computer Science, Ecole Centrale de Lyon, France
- Thomas Barand：Department of Computer Science, Ecole Centrale de Lyon, France
- Aurélien Laouar：Department of Computer Science, Ecole Centrale de Lyon, France
- Baptiste Campeas：Department of Computer Science, Ecole Centrale de Lyon, France
- Darius Afchar：Deezer Research, Paris, France
- Romain Hennequin：Deezer Research, Paris, France

## 📌 核心摘要

**问题与瓶颈：** 输入为音乐波形，输出为是否 AI 生成的二分类判决，本文还要求估计所受速度变换因子。现有路线利用生成器转置卷积上采样混叠留下的窄带谱能量峰，其位置仅由网络步长与隐层采样率决定，与训练数据无关。基于内容的学习表示与线性频率指纹在干净音频上接近满分，但速度修改建模为 \(T_{\alpha}: s(t) \mapsto s(\alpha t)\) 并将全部频率乘以 \(1/\alpha\)，峰位置整体漂移，线性轴模板失配导致判决翻转。此类变换在 nightcore 与短视频配乐改速中常见且易于实施，轻量可解释的鲁棒检测成为瓶颈。

**核心思路与方法架构：** 与最接近的 Afchar 线性频率基线相比，本文保留时均谱与下包络去基线思想，增量是将频率轴改为对数轴并用单滤波器互相关加最大池化实现平移不变，再以二分类与峰定位联合损失训练。伪影提取器对信号做短时傅里叶变换 (Short-Time Fourier Transform, STFT)，帧长为 \(N_{fft} = 2^{14}\)，经时间平均压缩为一维谱，在 SONICS 上裁至 1 kHz 至 7 kHz、在 Suno v5 上裁至 5 kHz 至 16 kHz，再按每倍频程 1920 个箱线性插值到对数轴，减去分段线性下包络并截断负值得到伪指纹向量。检测器先钳位并批归一化为 \(x\)，再与可学习滤波器 \(w\) 做一维卷积得到互相关向量 \(z\)，分类头输出为对最大值加偏置取 Sigmoid，峰位置直接换算为速度因子估计，从而将乘性漂移转为对数轴刚性平移后消除。

**关键实验与核心代价：** 在 Suno v5 攻击训练攻击测试下，曲线下面积 (Area Under Curve, AUC，越高越好 ↑) 上本文方法为 0.997，正文总结的 Afchar 等基线在受攻击评测下约为 0.81，前者高于后者。同一条件下 F1 值 (越高越好 ↑) 上本文方法为 0.986，基线约为 0.67，前者高于后者。在同为攻击测试的辅助损失消融中，AUC 上 \(\lambda\) 为 0.00 时为 0.996，\(\lambda\) 为 0.05 时为 0.997，后者高于前者。F1 上 \(\lambda\) 为 0.00 时为 0.963，\(\lambda\) 为 0.05 时为 0.986，后者高于前者。速度因子估计在 Suno v5 上平均绝对误差 (Mean Absolute Error, MAE，越低越好 ↓) 为 \(4 \times 10^{-4}\)，正文称干净训练攻击测试时三数据集 AUC 均保持在 0.93 以上。代价是音高变换下判别力虽保持高 AUC 但 F1 明显回落，需重调阈值或增补训练，该改善未实测。

**适用边界与深读导览：** 结论仅在约 \(\times 0.7\) 至 \(\times 1.4\) 的速度缩放内实测成立，未覆盖均衡、动态压缩与编解码压缩，时间拉伸与非均匀频带翘曲不在等变范围内，音高变换仅部分鲁棒。训练仅见三种生成器指纹，跨架构需重训，轻量设计使重训成本低。本文为检测任务，无人工主观试听与神经代理指标对比，也无公开试听页。值得深读的是对数轴刚性平移如何承接不变分类、稠密峰定位梯度如何修复边界权重，以及峰位置如何同时给出取证因子。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/thomas0barand/robust-deepfake-detector> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 变速攻击为何让伪影检测失效

#### 伪影来源与攻击动机

流媒体平台上面向提示词的歌曲生成工具让创作门槛大幅降低，但 Suno 与 Udio 等系统的大量生成曲目也被用于灌水与套取版税，在元数据不可靠时只能依靠音频本身判别是否由人工智能生成。已有工作发现神经音频解码器中的转置卷积上采样会在频谱中留下可预测的能量峰，其位置仅由步长与隐层采样频率决定，与训练数据和学习权重无关，在原始生成曲目上据此检测可接近满分，标签方、分销方与平台都依赖这类信号做内容治理。

这类峰形线索在变速面前极为脆弱，直接变速可写成 \(T_{\alpha}\) 作用于 \(s(t)\) 得到 \(s(\alpha t)\)，时间轴按 \(\alpha\) 伸缩而频率轴按 \(1 / \alpha\) 伸缩，\(\alpha\) 大于 0。夜核风格加速与短视频适配音乐时经常使用变速，免费软件即可完成，攻击者借此移动全部伪影峰位就能翻转线性频率检测器的判定，重采样到 22.05 kHz 已足以让大比例人工智能样本改变预测标签，变调中的重采样阶段同样会带来类似位移。

#### 线性表示的脆弱与重述

已有检测可分为两类，一类基于音乐内容表征，例如在长音频频谱上同时切分时间与频率的变换器 SpecTTTra，以及在 CLAP 音频嵌入上训练支持向量机与随机森林等浅层分类器，另一类显式建模伪影，例如对幅度谱做时间平均并减去分段线性基线，仅保留 5–16 kHz 内高于平滑背景的峰，再用逻辑回归判定。两类方法在干净音频上都很强，但一旦在推理时遇到频率缩放，线性频率模板对不齐，内容嵌入也依赖 0–12 kHz 内易位移的窄带线索，准确率会跌至个位数百分比，商用系统同样未能幸免。

本文把问题重述为对数频率等变与平移不变，若伪影提取器 \(A\) 满足 \(A\) 与 \(T_{\alpha}\) 复合后等于将特征沿对数频率轴平移，则整套流程 \(D\) 与 \(A\) 复合的稳健性就归结为分类器 \(D\) 对平移不敏感。训练时扩增只能覆盖离散的攻击参数集合，遇到新变换仍需重新遍历，因此作者追求结构上内建不变性，同时保持仅数千可训练参数的轻量与可解释双输出，即二值判定与变速因子估计。

从部署角度看，大规模扫描要求单曲推理足够快且阈值可解释，误判人类作品会带来经济与名誉损失，因此轻量与可解释不是点缀，而是决定能否在流媒体平台落地的关键约束。增强训练用变速样本只能覆盖离散参数，换一种变换就要重来，而结构不变性把保证前移到设计阶段，测试时无需知道攻击参数即可保持判定稳定，这正是本文与扩增路线的根本分歧。

### 对数频率平移与最大池化构成的不变检测流程

#### 流程总览与设计目标

下图把两阶段流程放在一张示意中，左侧蓝色为伪影提取，右侧粉色为检测器，从波形到二值判定与双损失回路都已画出，先对照颜色与箭头建立整体印象，再细看每个张量的去向，有助于理解平移不变为何成立。图中依次出现 STFT 短时傅里叶变换、时间平均、对数插值、归一化、一维卷积、最大值与柔性最大值分支，以及可训练偏置，虚线表示训练损失如何同时约束分类峰值与位置峰值。

[![原论文 Figure 1：Overview of the proposed detection pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b9d14b611d16/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b9d14b611d16/figure-1.png)

*论文图 1：双阶段检测流程示意，左侧提取伪指纹，右侧互相关判定并双损失训练（原论文 Figure 1）。*

流程从 \(s(t)\) 出发经短时傅里叶变换得到线性频率谱图，时间平均压缩为一维谱后经对数插值映射为 \(A(s)\)，再经限幅与批量归一化得到 \(x\)。\(x\) 与单个学习滤波器 \(w\) 做一维卷积得到互相关 \(z\)，上路对 \(z\) 取最大值并加上偏置 \(b\) 后经 S 形函数得到 \(\hat{y}\)，下路对 \(z\) 做柔性最大值并与真实变速因子计算 CE 位置损失，两路损失按权重 \(\lambda\) 相加后更新 \(w\) 与 \(b\)。最大池化使判定只看峰高不看峰位，位置分支则保留峰位用于取证。

#### 1 秒样本的张量走向

此处为教学估算，以 1 秒 Suno v5 片段为例，原生采样率为 44,100 Hz，共 44,100 个采样点，傅里叶帧长为 16,384 点，原文未披露跳长与窗函数，故时间帧数无法推算。时间平均后的一维谱先裁剪至 5–16 kHz，再按每倍频程 1,920 个频点线性插值到对数轴，约 1.68 倍频程对应约 3,200 个对数频点，总数 \(F\) 原文未直接给出。SONICS 数据同理在 16 kHz 下裁剪至 1–7 kHz，每倍频程密度相同，总频点数随频带变化，提取过程离线缓存以加速训练。

检测器输入为归一化后的 \(x\)，其长度与 \(A(s)\) 一致记为 \(F\)，学习滤波器 \(w\) 同样为 \(F\) 维向量，二者互相关得到等长向量 \(z\)，其中第 \(k\) 项可理解为 \(x\) 平移 \(k\) 后与 \(w\) 的内积。若 \(x\) 整体平移 \(\Delta\) 个频点，则 \(z\) 循环平移相同量，最大值不变，分类结果不变，而最大值位置 \(k^{*}\) 指示最佳对齐滞后，可换算回变速因子 \(\alpha\) 的估计值，实现判定与取证的双输出。

推理时只需一次前向，无需自回归或分块前瞻，归一化统计来自当前批次，互相关经一次一维卷积完成，最大池化取峰即得分数，峰位查表即得变速估计。原文未披露延迟、RTF 与显存占用，也未给出跳长与总帧数，因此无法推算每秒浮点运算量，复现时应以原生采样率与离线缓存伪指纹为前提，按 30 秒截断与 10% 验证划分对齐。

### 伪指纹提取、互相关滤波与双输出判读

#### 基线相减与权重含义

下图用同一首生成曲目及其经 \(\alpha\) 为 0.84 变速后的版本直观展示不变性，上中下三排分别为伪指纹、卷积权重与互相关曲线，横轴分别为对数频率与变速因子，先注意蓝色未变速与橙色变速曲线的峰位移动方式，再看权重如何记住原始峰形，有助于把平移不变从抽象转为具体峰位对应。

[![原论文 Figure 2：Illustration of the learned detector on a generated track and the same track after a speed…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b9d14b611d16/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b9d14b611d16/figure-2.png)

*论文图 2：同一曲目变速前后的伪指纹平移、学习权重与互相关峰位对照（原论文 Figure 2）。*

上排显示两条伪指纹整体形状相似但沿对数轴刚性左移，黑色箭头标出多组峰从 8 kHz 与 11.2 kHz 附近向低频方向的对应移动，中排黑色权重 \(w\) 在未变速峰位处起伏明显，下排互相关在平坦背景上各有一个尖峰，蓝色尖峰位于 1.0 处，橙色尖峰位于 0.84 处并有垂直虚线标示，峰高驱动二值分数，峰位直接读出变速因子，这正是可解释性的来源。

#### 限幅归一与阈值控制

提取器分三步，先做短时傅里叶变换得到线性谱，再沿时间平均并线性插值到几何间隔频点，目标分辨率记为 \(B'\)，最后减去分段线性下包络并截断负值，只保留高于平滑背景的窄峰。理想频率缩放下整个伪指纹沿 \(\xi\) 平移 \(\log \alpha\)，结构不散，这一步把变速稳健重述为平移不变问题，无需在训练时穷举所有变速。

检测前先对 \(A(s)\) 限幅以防个别异常频点主导，再做批量归一化统一批次分布，得到 \(x\)。分类头对 \(z\) 取最大值加偏置 \(b\) 后送入 S 形函数，\(b\) 独立控制全局判定阈值而不改变 \(w\) 形状，训练时 BCE 二值交叉熵只经由获胜滞后 \(k^{*}\) 的切片更新 \(w\)，CE 位置交叉熵则经由全部滞后提供稠密梯度，使边界权重不塌缩至零。

这种双输出使取证成为可能，峰位序号减去中心偏移后除以每倍频程频点数，再以 2 为底取幂即可还原变速因子，在 Suno v5 上 MAE 平均绝对误差为 \(4 \times 10^{-4}\)，几乎可忽略。分类只看峰高，取证只看峰位，二者共享同一组 \(w\)，既避免为回归另训模型，也让误判时可回看互相关曲线判断是峰形不匹配还是阈值设置不当，而非面对黑盒分数无从申诉。

### 混合损失、稠密梯度与变速区间训练配置

#### 损失构成与变量类型

训练目标为二值交叉熵与位置交叉熵之和，权重为 \(\lambda\)，前者监督人工智能与人类标签 \(y\) 与预测 \(\hat{y}\)，后者监督互相关 \(z\) 中峰位是否落在真实变速对应的序号上，序号为 \(F / 2\) 加 \(\log_{2}(\alpha)\) 乘 \(B'\) 后取整。位置损失仅在人工智能样本上计算，人类样本无滞后真值，训练时两项联合优化，推理时仅用最大值加偏置经激活得到分数并由峰位反推变速因子，位置分支不再参与判定。

梯度分析揭示两项分工，二值项梯度正比于 \(\hat{y} - y\) 乘以获胜位置附近的输入切片，仅触及与 \(k^{*}\) 对齐的权重，若该切片落在零填充区则梯度近零，边界权重长期得不到更新。位置项梯度对全部滞后求和，系数为柔性最大值概率与独热目标之差，每个权重分量都经由全部频点获得信号，起到正则作用，保持全频带均衡而不只记住中间频段。

一步运算可概括为归一化伪指纹 \(x\) 与单核 \(w\) 做一维卷积得到 \(z\)，取最大值加标量偏置 \(b\) 再经激活得到检测分数，同时取最大值位置 \(k^{*}\) 对应滞后反推变速因子估计。这种训练联合监督而推理分离读出的设计，使分类阈值由 \(b\) 独立控制而不改变核形状，峰位读出则提供可解释的取证信息而不干扰判定分数。

#### 数据划分与特征配置

数据层面共 10,000 条音轨并各取前 30 秒，5,000 条 Suno v5 生成与 5,000 条 FMA-small 真实构成均衡集合，另有 Suno v3.5 与 Udio v120 各 5,000 条取自 SONICS 数据集。干净子集保留原始音频，攻击子集在训练时从负 990 至正 990 个频点的离散整数位移中均匀采样，对应变速约 ×0.7 至 ×1.4，离散对齐保证位置真值无歧义，测试时则在相同区间内连续均匀采样以模拟真实非对齐变速。

特征提取保持原生采样率以避免重采样伪影，SONICS 数据集为 16 kHz，Suno v5 录音为 44,100 Hz，傅里叶帧长取 \(N_{\mathrm{fft}} = 2^{14}\)，频带按采样率裁剪为 1 至 7 kHz 与 5 至 16 kHz，对数轴插值为每倍频程 1920 个频点。下包络相减仅保留高于平滑基线的峰，钳位与批量归一化抑制离群频点，使伪指纹在理想变速下沿对数轴刚性平移。

对数轴选择是搭配关键，线性频谱上的乘性缩放经对数映射变为加性平移，提取器满足对数频率等变，检测器对平移不变，两者组合即得变速不变。这种按构造保证的不变性不同于训练时增广覆盖离散攻击参数，前者在未见位移上仍成立，后者需为每种新变换重新采样，因而在干净训练而攻击测试的零样本条件下仍能保持可分性。

#### 优化配置与冻结边界

优化采用 Adam，初始学习率为 0.001，权重衰减为 \(10^{-5}\)，批大小为 64，最多训练 50 轮，验证划分为 10%。得益于伪指纹离线缓存与仅数千可训练参数，全程在消费级 GPU 上不足 5 分钟完成，原文未披露具体型号与显存占用。这种轻量使针对新生成器重新训练代价很低，但每种架构的伪影都需单独学习，不能跨生成器直接复用。

参数边界清晰，短时傅里叶变换、时间平均、对数插值与下包络相减均无可学习参数，归一化无仿射，可训练的仅为长度为 \(F\) 的卷积核 \(w\) 与标量偏置 \(b\)，总量为数千量级。互相关经一维卷积实现，最大值池化保证平移不变，偏置独立控制全局判定阈值而不改变核形状。训练时梯度只流经这两处，推理时提取器固定执行，因而位置损失能直接塑造全频带形状而不被内容表征干扰。

已学核 \(w\) 可视为参考伪指纹，编码目标架构在对数频率上的期望伪影模式，互相关 \(z\) 逐滞后度量输入与该模式的相似度。最大值决定二值分数，最大值位置决定变速估计，二者同源而分工不同，既保留轻量可解释的判定路径，也为变速取证提供直接依据而不引入额外内容表征分支。

### 抗变速攻击的主结果、阈值外推与变调局限

#### 评测协议与公平性前提

评测分干净与攻击两种条件组合，干净指未改动原始音频，攻击指施加变速，训练用离散对齐位移以保证位置真值，测试用连续非对齐变速以贴近真实篡改。数据覆盖 Suno v5 自录与取自 SONICS 数据集的 Suno v3.5 及 Udio v120，对照方法为复现的 Afchar 等人线性频率方法与按发布状态直接评测的 SpecTTTra-α，后者在 Suno v5 上未训练，公平性前提是同划分同指标比较，方向均为越高越好，变速因子估计另用 MAE 平均绝对误差衡量，阈值比较保留大于与等于时的动作。

下表展示辅助位置损失权重 \(\lambda\) 在受攻击 Suno v5 上的调参结果，对应攻击训练并在攻击测试下评测，三列分别为 AUC、F1 分数与 Prec. 精确率，三行对应 \(\lambda\) 为 0.00 与 0.05 及 0.10。阅读时可先看 F1 列随 \(\lambda\) 的变化幅度，再看 Prec. 与 AUC 是否同步起伏，以判断位置监督是否以牺牲分类为代价。

| λ | AUC | F1 | Prec. |
| --- | --- | --- | --- |
| 0.00 | 0.996 | 0.963 | 0.991 |
| 0.05 | 0.997 | 0.986 | 0.989 |
| 0.10 | 0.997 | 0.979 | 0.991 |

\(\lambda\) 为 0.00 时仅用 BCE 已达 AUC 0.996 与 F1 分数 0.963，说明对数频率设计本身提供主要不变性，但此时边界权重向零塌缩。加入 CE 位置损失后 \(\lambda\) 为 0.05 取得 F1 分数 0.986 与 AUC 0.997，Prec. 为 0.989，\(\lambda\) 为 0.10 时 F1 分数回落至 0.979，AUC 保持 0.997，Prec. 为 0.991，表明增益对取值不敏感而过大权重会压制主分类目标，后文统一取 0.05。

#### 变速外推曲线的细读

下图横轴为变速因子 \(\alpha\) 从 0.5 至 2.0，纵轴为 F1 分数从 0.0 至 1.0，浅绿底为训练变速区间 0.7 至 1.4，4 条曲线分别为本方法攻击训练的深蓝粗实线、本方法干净训练的浅蓝虚线、Afchar 等人攻击训练的橙色实线与干净训练的浅橙虚线，先整体把握峰形与拖尾，再对比左右两端的高低关系。

[![原论文 Figure 3：F1-Score vs Speed Factor (α).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b9d14b611d16/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/b9d14b611d16/figure-3.png)

*论文图 3：不同训练条件下 F1 分数随变速因子的变化与训练区间对照（原论文 Figure 3）。*

深蓝粗实线在绿区内接近 1.0 并在 1.5 处仍高于 0.8，之后随 \(\alpha\) 增大快速下滑，在 1.8 处跌至约 0.17，在 1.9 至 2.0 处接近于零。橙色实线在 1.0 处约 0.87，在绿区内始终低于深蓝线，但在左端 0.5 处约 0.62 高于深蓝线的约 0.51，在右端 1.8 至 2.0 处维持约 0.56 亦明显高于已归零的深蓝线，并非全程低于。浅蓝虚线仅在 1.0 附近接近 0.98，偏离后迅速下降，浅橙虚线除 1.0 处尖峰外全程很低，左端约 0.20 而非归零，右端接近于零，说明干净训练的对照方法几乎无外推能力。

干净训练干净测试下本方法几乎追平对照方法，参数仅数千量级仍足以刻画伪影，SpecTTTra-α 在 Suno v5 上表现差主因是未在该数据上训练。受攻击测试下本方法 AUC 0.997 与 F1 分数 0.986，明显高于线性频率对照方法的 AUC 约 0.81 与 F1 分数约 0.67，仅用干净训练而直接遭遇攻击时 AUC 仍在全部数据集上高于 0.93，变速因子估计 MAE 为 \(4 \times 10^{-4}\)。变调实验用 Rubber Band 库生成高质量样本，时间拉伸不改变峰位但削弱强度，重采样移动峰位，本方法保留较高 Prec. 与可分性但分数整体下降，可通过重调阈值或补训改善。

### 单类攻击假设、生成器覆盖与部署复现前提

#### 未验证的变换与覆盖边界

当前不变性只针对单一攻击类型，即直接变速引起的均匀频率缩放，其他常见处理仍未验证，例如均衡、动态范围压缩与编解码压缩。变调结合了时间拉伸与重采样，其中时间拉伸改变伪影强度但不移动位置，重采样则整体搬移伪影，本方法按设计补偿第二阶段的频率效应。时间拉伸在该表示下不等变，非均匀扭曲对不同频带施加不同缩放，同样不在保证范围内，结构保证不能替代对新变换的实测。

训练仅覆盖 3 种生成器，即 Suno v5、Suno v3.5 与 Udio v120，每种架构留下不同的谱峰指纹，模型学到的是特定伪指纹模板，换生成器需重新训练。Afchar 等人的方法与 SpecTTTra-α 同样呈现跨架构依赖，并非本方法独有。轻量使重训不足 5 分钟即可完成，但广覆盖仍需逐系统收集数据，未见跨生成器泛化证据，部署时应明确标示所支持的生成器名单与变速区间 ×0.7 至 ×1.4。

论文把训练时增强与结构不变性做了明确取舍，增强只能覆盖离散采样的攻击参数，遇到新变换就要重新补数据，而本管线把均匀缩放转为对数频率轴上的平移，再用最大值池化实现平移不变，因此保证由构造持有。论文报告仅用未改动音频训练的模型在变速攻击下仍达到 AUC 0.986，这种零样本表现被用作结构保证的实证，而非经验拟合的结果。

#### 误判风险与复现清单

伦理层面误判人类作品会带来不对称的经济与名誉损害，分数只能作为人工复核流程中的辅助信号，不能作为自动处罚的唯一依据。人类与人工智能协作的混合作品使二分类本身存在模糊地带，论文强调需向创作者与听众说明模型究竟标记何种形式的人工智能参与，以保证透明并避免对合法混合作品的不公平惩罚。

复现层面论文给出了代码仓库链接，读者可按原文链接查阅实现细节，权重与可直接运行状态以仓库页面为准。特征提取与训练超参已披露，包括原生采样率、频带裁剪、每倍频程 1920 个频点、批量大小与学习率，延迟与吞吐等部署指标原文未披露。所给材料未见附录，补充细节需以仓库与原文为准，对照时应在相同变速条件下比较。

变调实验已暴露边界，判别力虽保持高可分性但检测分数整体下移，报告时应同时给出精确率与 AUC 的变化，避免用单一分数掩盖整体下移。阈值重调或补充变调样本重训可能改善操作点，但需单独报告条件与代价。部署时若直接沿用原阈值，变调样本的检出数会系统性偏低，此时应先在相同变调条件下重测指标，再决定是否调整阈值，不把阈值调整与新增训练混为单一归因。复现时建议先按原生采样率与频带对齐特征，再用离散对齐变速做位置监督，最后用连续非对齐变速检验真实性，未披露细节如实记为未知。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率保留原生，SONICS 数据为 16 kHz，Suno v5 录音为 44,100 Hz，傅里叶帧长为 16,384 点，分析频带分别为 1–7 kHz 与 5–16 kHz，对数映射为每倍频程 1,920 个频点，训练变速约为 ×0.7 至 ×1.4，推理 RTF 与延迟原文未披露
- **训练与评测数据**：共 10,000 条音轨并截取各自前 30 秒，5,000 条 Suno v5 生成与 5,000 条 FMA-small 真实均衡组成，另有 Suno v3.5 与 Udio v120 各 5,000 条取自 SONICS 数据集，训练分干净与变速攻击两种子集，测试变速在 ×0.7 至 ×1.4 内连续均匀采样
- **算力与训练耗时**：离线缓存伪指纹后紧凑结构在消费级 GPU 上不足 5 分钟完成训练，验证划分 10%，最多 50 轮，具体 GPU 型号与显存原文未披露
- **核心超参数与配置**：Adam 优化器初始学习率 0.001，权重衰减 0.00001，批大小 64，混合损失权重 λ 取 0.05，对数分辨率每倍频程 1,920 个频点，训练位移区间为负 990 至正 990 个频点
- **推理速度与部署开销**：可训练参数仅数千量级，变速因子估计 MAE 为 0.0004，阈值外 F1 分数在 1.5 处仍高于 0.8，延迟吞吐与显存原文未披露
- **开源产物与协议状态**：论文正文给出代码仓库链接，第三方检查显示该地址本次可访问，权重下载与可直接运行状态以仓库页面为准，附录要点以所见材料为准
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：攻击训练攻击测试下 Suno v5 上 AUC 为 0.997、F1 为 0.986，大幅高于 Afchar 基线约 0.81 与约 0.67，验证平移不变设计的有效性。

- 核心优势：λ 单因素消融中 λ0.05 的 F1 为 0.986 高于 λ0.00 的 0.963 且 AUC 为 0.997 高于 0.996，干净训练攻击测试三数据集 AUC 均保持 0.93 以上，速度因子 MAE 达 4×10^-4。

- 主要短板：λ 为 0.05 时精确率为 0.989，低于 λ 为 0.00 与 0.10 时的 0.991，存在以精确率微降 0.002 换取 F1 提升的权衡，未实现全指标最优。

- 主要短板：音高变换下保持高 AUC 但 F1 明显回落且阈值重调改善未实测，结论仅在约×0.7 至×1.4 内成立，未覆盖均衡压缩与编解码压缩。

- 主要短板：Table 2 输入文本列错位无法逐格验证干净条件满分主张，SpecTTTra-α 未重训存在训练数据不一致，速度 MAE 仅报告 Suno v5 子集。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
