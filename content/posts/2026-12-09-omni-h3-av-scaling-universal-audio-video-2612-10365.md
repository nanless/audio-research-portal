---
title: "Omni-H3-AV: Scaling Universal Audio-Video Restoration to Infinite Horizons"
date: 2026-12-09
draft: false
tags: [音频修复, 语音增强, 扩散模型, LoRA, 流匹配]
categories: [论文速递]
description: "针对现代多退化与百年档案在接缝闪烁与音乐误伤上的冲突，Omni-H3-AV 以日光守卫视觉轨与语义物理双路音频轨配合 51 帧锁相实现恒定显存长片修复，在 6,513 帧档案上将接缝色跳降至十三分之一并保留音乐包络，代价是更高单块延迟与轻微黑白保真损失。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10365"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一音视频修复如何兼顾现代退化与百年档案长片"
paper_digest_original_title: "Omni-H3-AV: Scaling Universal Audio-Video Restoration to Infinite Horizons"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10365v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10365v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10365v1.pdf"
paper_digest_primary_task: "音频修复"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-restoration","label":"音频修复"},{"facet":"task","id":"task.speech-enhancement","label":"语音增强"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.flow-matching","label":"流匹配"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对现代多退化与百年档案在接缝闪烁与音乐误伤上的冲突，Omni-H3-AV 以日光守卫视觉轨与语义物理双路音频轨配合 51 帧锁相实现恒定显存长片修复，在 6,513 帧档案上将接缝色跳降至十三分之一并保留音乐包络，代价是更高单块延迟与轻微黑白保真损失。"
paper_digest_reader_sections: [{"heading":"现代多退化与百年档案胶片为何在同一模型中冲突","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"解耦双轨与免训练锁相构成的统一修复流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"日光白平衡守卫与有界三维细节增强","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"语义物理双路门控与跨块相位锁定长时条件","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"多域基准上的感知增益与恒定显存长片验证","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界与部署代价及复现核对清单","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Artificial Intelligence, Shanghai Jiao Tong University"],"name":"Zihao He"},{"affiliations":["School of Artificial Intelligence, Shanghai Jiao Tong University"],"name":"Songhua Liu"}]
paper_digest_abstract_sha256: "3eaca6ddeef1e3e82af0e267af54454ea48cdbb560ff821fa10ddddf25d60629"
paper_digest_sidecars: {"citation.bib":{"sha256":"6bbac640306de06cacea9d7dd10345d5970e8a085796604b077f7ca0d9519d54","url":"/audio-research-portal/client/papers/2026-12-09/2612-10365/citation.bib"},"citation.json":{"sha256":"041c4111b719943d948ae0367c636fba2afb8734a0b24779f6fe2007629aef57","url":"/audio-research-portal/client/papers/2026-12-09/2612-10365/citation.json"},"citation.ris":{"sha256":"279b0cb3e7d0da1dcdc29bbd6d10d4ee3190ea2648b6d0251486f24ae110e554","url":"/audio-research-portal/client/papers/2026-12-09/2612-10365/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"926e64898c96be492906b4a055c47f8f2cc3edc6da5e686532aac821eda937d9","url":"/audio-research-portal/client/papers/2026-12-09/2612-10365/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "372d96c34ef52e66d5b626afef0df8465f31e8f3301206d90ee5e5d57df4136a"
paper_digest_api_reader_plan_sha256: "8db9efda279e76d56cc126b83a4274590d822653fc09e129a55af532b2b80181"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1c2354c3457396efc7fced11cc00446adcede278ec3b2a761df4dcc56f8c950b"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "4a0820a3e4f4b2faae5fd48fcba03b829a70294b2c8d29fbb8a7cbd58beccb74"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9aada17e0d1b4da9e66471e18284f8bdb9593d77a7a42833c72a09b528cfaf85"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a7a36da5ed446f34ec616d59d5d7056fc23872ef89c6d002a778ad2019ada4ce"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 统一音视频修复如何兼顾现代退化与百年档案长片

> 英文题目：*[Omni-H3-AV: Scaling Universal Audio-Video Restoration to Infinite Horizons](https://arxiv.org/abs/2612.10365v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)；[语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 1.5/10 | 可复现 8.4/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Zihao He：School of Artificial Intelligence, Shanghai Jiao Tong University
- Songhua Liu：School of Artificial Intelligence, Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 统一音视频修复需同时处理现代雨雾、高感噪声、运动模糊、盲下采样与压缩失真，以及 1894 年至有声片初期的硝酸盐划痕、褪色、闪烁、双语烧录字幕、光学交流哼声、爆点与歌唱伴奏。已有级联专网逐级放大误差，联合扩散基线则暴露四类失效：独立分块在接缝处重置上色选择导致车辆与肤色跳变，强文本分类器无关引导漂移把中性白染暖并向水印洇品红，语音增强器把小提琴与戏曲当作结构化噪声抹除，全序列双向注意力在 200 帧前耗尽 64 GB 至 80 GB 加速器显存。

**核心思路与方法架构：** 本文保留 Open-H3 多模态扩散主干，增量在于日光守卫视觉支路与语义否决双路声学支路加训练免相位锁定长程条件。退化视频与同步 32 kHz 声轨分别进入因果三维视频变分自编码器与 40 Hz 音频变分自编码器，视频侧由秩 128 视频扩散适配器在单位引导下修复并叠加白平衡、抗杂波与笔画三项像素守卫，可选 0.47 M 有界三维后精炼器做感知锐化，音频侧先经 24.7 M 频带分割网络锚定相位，再按物理量与冻结语义模型否决决定进入语音扩散或音乐守卫，最后经带感受野余量的声码器拼接。视觉以 3×17 即 51 帧为步长滑动 73 帧窗口并复用 7 个令牌尾部，配合逐行掩码斜坡、共享噪声及 5 帧羽化实现恒定显存的离线分块修复。

**关键实验与核心代价：** 在 Normal-VSR-64 总平均上，本文 Stage-1 以 28.21 dB 与 0.1105 感知距离高于 PromptIR 的 27.80 dB 与 0.2650，严格不交叠 40 片子集上为 28.45 dB 与 0.1132 高于 27.25 dB 与 0.2990。在 7 部档案片 6513 帧上，本文无参考质量分高于公开 OmniVR，接缝色度比以 0.87 低于 11.81。声学示例中语音客观质量分从 1.66 升至 3.01，去爆点后包络相关达 0.997，爆点从 25 降至 2，而原始包络 0.885 高于 OmniVR 的 0.523。代价是 28 步视频在单卡 Ascend 910B3 上约 0.19 fps，慢于 A100 上基线 2.15 fps，且硬件不同不可直接等同效率结论。

**适用边界与深读导览：** 结论成立于离线有界分块修复与 180 秒验证的恒定显存，不等同特征长片语义不变性与帧因果直播流，单通道对白叠音乐仍需专用分离，近景口型同步与无提示单色转彩色的准确色相存在固有模糊。深读时可对照原生接缝与公共并集接缝两套口径核查相位锁定相对二值前缀与 39 帧长重叠基线的增益，并对照强制语音分支与全自动双路路由核查转录保真与听感自然度的取舍。

## 🔗 开源与复现资源

- 演示资源：<https://redroman.github.io/Omni-H3-AV/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/RedRoman/Omni-H3-AV> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 现代多退化与百年档案胶片为何在同一模型中冲突

现代消费与广播画面常同时带有雨雾与高感噪声与方向运动模糊与盲下采样与压缩损伤，并伴随受损对白。另一极端是 1894 年至有声片早期的档案有声电影，硝酸盐划痕与单色反差衰退与亮度闪烁与脆弱的双语烧录字幕与光学交流哼声与蜡筒爆音交织，还穿插歌唱或器乐伴奏。传统做法串接超分与胶片修复与着色与语音增强等独立网络跨阶段误差累积，难以用同一检查点兼顾两类退化。

联合扩散在分钟级长片上暴露四个耦合失效。第一独立滑动窗口在每个 121 帧接缝处重置随机着色选择，相邻帧出现车辆由绿变蓝或肤色由暖褐变冷白，像素域交叉淡化引入重影未对齐隐变量传递则因步进三维视频编码器卷积相位失配产生周期性闪烁。第二强文本引导与无约束对抗损失把中性白染成暖黄或紫调在水印上洇出品红在平滑皮肤上蚀刻虚假纹理并破坏字幕笔画。

第三语音训练的增强器把歌唱与小提琴与二胡当作结构化噪声抑制侵蚀音乐包络并引入拼接瞬态。第四全序列双向注意力随片长超线性增长在 200 帧之前即耗尽 64 GB 至 80 GB 加速器显存。已有帧级卷积与一步扩散缺乏时序建模单色视频修复不着色也不恢复声轨级联着色在帧间产生严重闪烁视频基础修复器不处理档案色彩与声音。

联合模型 OmniVR 在 22B 规模上首次验证短片音视频联合修复但公开多步权重缺乏跨窗口锚定与语音音乐门控在 121 帧接缝处出现大幅色相跳变并在音乐段落造成侵蚀。本文公平性声明明确将结论限定于已评测的公开权重未发布的闪速权重与自动跨窗口锚定不在断言范围内。Omni-H3-AV 基于 Open-H3 构建解耦视觉与声学轨迹长时侧以 51 帧步长锁相实现免训练离线分块条件在 180 秒内保持加速器显存恒定。

### 解耦双轨与免训练锁相构成的统一修复流程

与最近联合基线相比改动集中在三处。视觉保留 Open-H3 因果三维视频编码器与视频扩散变换器主体仅增加秩为 128 的低秩适配器每个模态约 596.4 M 可训练参数推理时引导强度固定为 1.0 以减半双通道计算并避免过饱和。声学新增 24.7 M 频带分裂网格前端与同规模音频扩散适配器替代无约束生成去噪。长时彻底放弃重训长序列注意力改用步长锁定与原生掩码实现零新增参数的条件延续。

要一次看清退化视频与退化音频如何分轨进入同一骨干又在输出端汇合可先对照总览图中顶部视觉环路与底部音频门控的模块顺序与条件注入位置。图中顶部从退化视频经编码器到拼接隐变量再到变换器与锁相循环底部从哼声高通经前端到门控再到语音与音乐两路虚线区分训练期守卫与推理期通路。

[![原论文 Figure 2：Unified architecture of Omni-H3-AV across visual and acoustic modalities.](https://arxiv.org/html/2612.10365v1/fig2_overview_v8.png)](https://arxiv.org/html/2612.10365v1/fig2_overview_v8.png)

*论文图 2：跨视觉与声学双轨的统一架构示意，顶部为视频修复环路，底部为音频双路门控与声码器衔接（原论文 Figure 2）。*

顶部视觉通路将退化视频送入因果三维编码器得到退化隐变量与噪声目标隐变量按通道拼接后进入视频扩散变换器与低秩分支逐行自适应掩码注入锁相延续状态解码后经有界三维增强与线性羽化输出修复视频。底部声学通路先经条件交流哼声高通与频带分裂网格得到第一阶段波形再经模态门控分流语音走原生掩码音频扩散与感受野补偿声码器音乐走双尺度去爆音与音调陷波谐波维纳滤波。

取 1 秒同步样本为例视频为连续若干帧的序列音频为 32,000 个采样点。第一步视频经三维编码器压缩为时间与空间下采样隐量时间维度遵循特定几何 73 帧对应 22 个令牌。音频经短时傅里叶变换得到 513 个频点并划分为 24 个心理声学子带。第二步退化隐变量与噪声隐变量拼接后进入 28 步流匹配欧拉求解。第三步跨块仅传递 7 个视觉令牌与 25 个音频令牌其余激活丢弃。第四步解码后在重叠区做 5 帧余弦羽化并提交 51 帧音频对承诺段两侧各补 16 个令牌上下文再经声码器修剪拼接。

训练冻结边界清晰问答视觉编码器与三维编解码器及音频谱变换器保持冻结仅更新视觉与音频低秩适配器与前端网格与可选后增强器。推理为离线分块双向注意力每块 73 帧经 28 步求解不追求帧因果实时串流。加速器显存随片长保持恒定 180 秒实测波动仅 0.037 GB 但单块延迟仍以秒每帧计这是统一质量换取的直接代价。

### 日光白平衡守卫与有界三维细节增强

标准流匹配速度均方误差加感知与对抗损失常把中性白染成暖褐或紫调在档案水印上洇色在平滑皮肤与纯色背景上伪造颗粒并在双语字幕上糊化笔画。根因在于生成先验偏好鲜艳色彩而亮白区域缺乏强监督。为此训练期引入三个像素域守卫分别约束干净白与抑制多余梯度与强化笔画核心推理时零成本。守卫系数与数据配比在附录中完整披露正文仅追踪其力学直觉与消融归因。

总目标在速度损失与感知损失与对抗损失之外叠加三项其中亮白集合记为中性白区域预测色度与干净参考的绝对差在该集合上平均平滑集合上的梯度超出量经单侧铰链惩罚笔画损失在膨胀二值掩码上加权像素与梯度保真覆盖中英双语字幕。阈值过大则守卫失效过小则抑制合理对比消融显示去掉白平衡项后白偏近乎翻倍。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{vis}} \displaystyle=\mathcal{L}_{\mathrm{vel}}+\lambda_{\mathrm{perc}}\mathcal{L}_{\mathrm{LPIPS}}+\lambda_{\mathrm{adv}}\mathcal{L}_{\mathrm{GAN}} \\ \displaystyle\quad+\lambda_{\mathrm{cw}}\mathcal{L}_{\mathrm{white}}+\lambda_{\mathrm{ac}}\mathcal{L}_{\mathrm{clutter}}+\lambda_{\mathrm{sub}}\mathcal{L}_{\mathrm{text}}, \\ \displaystyle\mathcal{L}_{\mathrm{white}} \displaystyle=\frac{1}{|\Omega_{w}|}\sum_{p\in\Omega_{w}}\bigl(|\hat{C}_{b,p}-C_{b,p}^{*}|+|\hat{C}_{r,p}-C_{r,p}^{*}|\bigr), \\ \displaystyle\mathcal{L}_{\mathrm{clutter}} \displaystyle=\mathbb{E}_{\Omega_{s}}\bigl[\mathrm{ReLU}(\|\nabla\hat{P}\|_{2}-\|\nabla T\|_{2}-\tau_{g})\bigr]. \end{aligned}\]

物理直觉上干净白项以非对称抗钨丝色偏与蓝缺损惩罚拉回暖漂与品红洇色去杂项为单侧铰链仅当预测梯度超出参考加阈值时才惩罚避免磨平真实纹理笔画项放大 8 倍笔画核心权重使细小横竖撇捺获得更大梯度。若阈值过大则守卫失效若过小则抑制合理对比。梯度经反向传播仅更新低秩适配器解码器与编码器保持冻结输出经解码器映射回像素并接受后续有界增强。

为理解守卫如何只在训练期作用而增强器如何在解码后做有界锐化可对照局部机制图中左侧像素守卫与中部后增强器的输入拼接与钳位位置。左侧 3 条回传路径均止于低秩适配器右侧门控与声码器裕量的对应关系也可在同一图中建立联系再回到文字核对残差均值与人脸语义保持数据。

[![原论文 Figure 3：Core visual and acoustic mechanisms zoomed from Fig.](https://arxiv.org/html/2612.10365v1/fig3_av_mechanisms_v8.png)](https://arxiv.org/html/2612.10365v1/fig3_av_mechanisms_v8.png)

*论文图 3：像素守卫与有界增强及语义物理门控与音乐保护滤波的局部机制放大（原论文 Figure 3）。*

左侧显示干净白与单侧去杂与双语笔画核的损失回传路径训练结束即丢弃。中部显示后增强器拼接解码帧与高频残差与上采样隐变量经 6 个分解三维残差块与零初始化时间卷积后输出钳位在较小范围的残差并以 0.35 加权叠加。右侧显示语义物理门控与声学两路的频带划分与陷波位置语音侧保留 16 令牌声码器裕量与高频空气感音乐侧采用双尺度去爆音与谐波维纳。该图同时锚定了下一节的音频门限与锁相掩码形态。

### 语义物理双路门控与跨块相位锁定长时条件

声学两难在于同一声轨可能混入光学哼声与爆音与音乐伴奏语音分支越强越易误伤音乐。长时两难在于因果卷积编码器对步长相位敏感任意滑动引入负 3 帧或正 5 帧偏移即造成边界闪烁。本节先讲判别前端与双路门限再讲步长锁定与掩码流动的耦合机理两部分阈值与掩码均在开发集冻结后才用于保持集。

共享前端先检查 60 Hz 至 300 Hz 光学哼声能量以决定是否启用零相位 95 Hz 高通。第一阶段频带分裂网格在短时傅里叶域去宽带嘶声并锁定低频相位训练目标包含多分辨率谱损失与频带平衡与起振斜率与静音底与语音特征匹配损失。第二阶段音频扩散将第一阶段波形编码至 40 Hz 隐空间以严重度自适应的部分噪声起点初始化欧拉求解保留语音内容而非从纯噪声重生。是否进入语音扩散由物理与语义联合判定物理侧比较包络相关与能量保持与第一阶段质量分门限分别为 0.45 与 0.45 与 2.20。

长时几何源于官方视频编码器的时间压缩规则 73 帧对应 22 个令牌。逐行掩码共 22 行前 5 行固定中间 2 行形成斜坡后 15 行为新帧。块初始化隐量由上一块尾部干净隐量与噪声加权而成前 7 个令牌复用上一块缓存的高斯噪声。音频侧以 110 令牌窗口与 85 令牌步长复用同一思想固定 17 个令牌加 8 个斜坡令牌实现 28 块连续零漂移。

\[\begin{aligned} \displaystyle m_{t} \displaystyle=\begin{cases}0.0,&t\in\{0,\dots,4\}\;(\text{pinned}),\\ 0.35,\;0.70,&t=5,\;6\;(\text{ramp}),\\ 1.0,&t\in\{7,\dots,21\}\;(\text{fresh }51\,\text{f}),\end{cases} \\ \displaystyle x_{t}(\sigma_{0}) \displaystyle=(1{-}m_{t}\sigma_{0})\,z_{k-1,t+15}+m_{t}\sigma_{0}\,\varepsilon_{t}, \end{aligned}\]

当掩码为零时欧拉增量严格为零固定 5 行实现数值零漂移。当掩码为 0.35 与 0.70 时形成 2 阶斜坡避免二进制硬跳在非因果视频解码器边界处泄漏不连续。共享边界噪声保证相邻块在重叠带看到同一随机起点 5 帧羽化吸收解码器耦合带来的微小均对绝对误差。若步长取 48 帧或 56 帧则引入相位偏移接缝比值升至 1.05 倍至 7.47 倍。声码器两侧各补 0.40 秒上下文消除膨胀卷积能量凹陷。

为看清未对齐步长如何造成核相位失配而锁相步长如何实现一对一尾首衔接可对照锁相示意图上半部分块错位标注与下半部分逐行掩码驱动的时间步缩放与门控更新路径。图中同时给出硬切重置与平滑流轨迹同重绘钳位的对比有助于理解为何后处理混合无法替代掩码斜坡。

[![原论文 Figure 4：Training-free phase-locked conditioning (Sec.](https://arxiv.org/html/2612.10365v1/fig4_phaselock_v8.png)](https://arxiv.org/html/2612.10365v1/fig4_phaselock_v8.png)

*论文图 4：以 51 帧步长对齐编码器周期并以逐行掩码与共享噪声实现平滑延续的锁相示意（原论文 Figure 4）。*

上半部分显示 48 帧步长导致编码器核相位错开 3 帧而 51 帧步长恰为 3 倍 17 帧周期上一块干净尾部与下一块前缀逐令牌对齐仅传递 7 个视觉令牌即维持恒定显存切场处重置掩码为全 1。下半部分显示逐行掩码缩放时间步与欧拉更新固定行锁定前缀新行在平滑流常微分方程下生成重绘式钳位被证明会扰动轨迹。线性羽化在三维解码后缝合重叠避免像素域混合的重影与模糊。

### 多域基准上的感知增益与恒定显存长片验证

#### 评测协议与公平性前提

三套基准覆盖不同监督形态。现代视频超分在 8 个真实来源上合成 8 种退化共 64 个全参考片段。配对视听基准共 71 个受控退化场景分为调参开发集 14 个与严格冻结保持集 57 个附带干净彩色与 32 kHz 真值。档案集为 7 部无参考真实历史有声电影共 6,513 帧含 4 部 14 秒短片与 3 部 60 秒长卷。视觉以峰值信噪比与感知距离为主无参考侧以 5 个零 CLIP 指标防耦合声学以 DNSMOS 与多维 NISQA 及对齐后信干比与包络相关为主。

下表汇总三套基准的规模与监督形态与主要指标现代集为全彩色监督配对集为彩色加音频监督档案集为无参考评价指标方向需先确认再比较优劣。

| Benchmark | Scale | Supervision | Primary Metrics |
| --- | --- | --- | --- |
| Normal-VSR-64 | 64 (8 reg.) | Full RGB | PSNR, LPIPS |
| OmniVRBench-71 | 14+57 AV | RGB + 32 kHz | LPIPS, OCR CER, LSE |
| Archival-7 (1894–1937) | 7 (6,513 f) | Real No-Ref | IQA, Seam, Atten. |

公平性核查限定结论适用范围。视觉对比 8 种外部基线声学对比 4 种外部基线均在官方权重与相同输入下运行。视频基线在 A100 80 GB 上执行本方法在昇腾 910B3 上执行硬件差异在附录运行时账本中披露。配对评测对照官方配对轨检查点档案评测对照官方真实轨多步检查点未发布的闪速权重不在断言内。分辨率审计发现 3 倍下采样可虚增 MUSIQ 达 10.23 本文统一在 1 倍裁剪下对比。

#### 现代多退化与配对视听

现代 8 退化矩阵检验同一检查点能否兼顾天气与高感与盲超分与复合退化与档案合成与运动模糊。下表为精简子集仅示天气与传感器噪声与总体均值原文完整 Table 4 还包含盲超分与运动模糊与档案合成等其余退化列完整 8 列以附录矩阵为准精简表未列出的列不参与此处极值判断。

| Method (PSNR ↑ / LPIPS ↓) | Weather/Rain PSNR / LPIPS | Sensor Noise PSNR / LPIPS | Overall Mean (64 Clips) PSNR ↑ | Overall Mean (64 Clips) LPIPS ↓ |
| --- | --- | --- | --- | --- |
| Input Degraded LQ | 15.13 / 0.5763 | 24.58 / 0.5789 | 26.79 | 0.3398 |
| PromptIR [49] | 18.03 / 0.4080 | 31.28 / 0.2810 | 27.80 | 0.2650 |
| InfVSR [82] | 14.65 / 0.5222 | 26.28 / 0.1497 | 24.89 | 0.2034 |
| Omni-H3-AV-S1 (LoRA Only) | 22.54 / 0.1478 | 27.79 / 0.1072 | 28.21 | 0.1105 |
| Omni-H3-AV (S1+S2, α=0.35) | 22.23 / 0.1601 | 27.03 / 0.1187 | 27.54 | 0.1202 |

精简子集显示统一检查点在感知距离上横扫 7 个真实退化总体 0.1105 对 0.2650 的 PromptIR 降幅达 58.3%。峰值信噪比总体 28.21 dB 对 27.80 dB 的优势主要来自雨雾天气 22.54 dB 对 18.03 dB 其余任务基本持平。近干净压缩输入本身高达 36.59 dB 编码器重建上限为 33.46 dB 不引入感知伪影。原文完整 Table 16 进一步给出严格不重叠 5 来源 40 片段对照排除来源重叠偏倚。配对 14 片段上视觉感知距离 0.3429 对 0.3821，11 个片段胜过公开联合基线。

#### 档案长片稳定性与音乐安全

为总览 6,513 帧上的时间稳定性与逐片质量与语音音乐权衡可先看多基线汇总图中左侧对数不稳定性与中部逐片柱状与右侧双状态散点的相对位置与坐标方向。左侧纵轴为越低越好并取对数中部纵轴为越高越好右侧横轴为语音质量纵轴为音乐包络箭头方向需先确认再比较优劣。

[![原论文 Figure 9：Quantitative multi-baseline summary across all seven archival sound movies (6,513 frames).](https://arxiv.org/html/2612.10365v1/fig8_quant_sota_v3.svg)](https://arxiv.org/html/2612.10365v1/fig8_quant_sota_v3.svg)

*论文图 9：七部档案影片上的时间稳定性与逐片质量及语音音乐双状态权衡汇总（原论文 Figure 9）。*

左侧对数纵轴显示本方法在 3 个不稳定性指标上均最低接缝色度跳变仅为公开联合基线的十三分之一闪烁仅为级联着色的八分之一。中部逐片指标显示对公开联合基线与 SeedVR2-7B 与级联着色实现 7 片全胜但未全胜单色视频基线其中 Dickson 与 Mumbai 与 Street Angel 三组单色 InfVSR 柱更高。右侧散点横轴为语音总分越高越好纵轴为音乐包络越高越好语音专用降噪器聚在底部偏右音乐损毁区横轴约 2.6 至 2.7 高于联合基线原始音频本方法位于右上兼顾区语音总分 2.904 且去爆音包络 0.998。

七部档案影片同时考核感知质量与长时边界黑白基线不着色级联着色易闪烁联合基线在接缝处闪烁。下表精简展示感知质量与接缝色度及最大色偏原文完整 Table 7 还包含语义一致性与无参考 NIQE 与漂移等其余列精简表未列出的列不参与此处极值判断。

| Method | Perceptual Quality (7-Film Mean) IQA ↑ | Perceptual Quality (7-Film Mean) Sharp ↑ | Long-Horizon Boundary & Chromatic Stability Seam ΔCbCr | Long-Horizon Boundary & Chromatic Stability Max ΔC ↓ |
| --- | --- | --- | --- | --- |
| Input LQ | 0.3196 | 0.2819 | 1.000 | 0.0012 |
| InfVSR [82] | 0.5697 | 0.6606 | 0.771 | 0.0062 |
| SeedVR2+DDColor [25] | 0.2854 | 0.1399 | 0.963 | 0.1214 |
| OmniVR (22B) [40] | 0.3309 | 0.2653 | 11.813 | 0.0577 |
| Omni-H3-AV (Ours) | 0.5667 | 0.6354 | 0.867 | 0.0144 |

本方法感知质量均值 0.5667 较公开联合基线 0.3309 提升 71.3%，7 片全胜。接缝色度比 0.867 对 11.813 降至十三分之一最大色偏 0.0144 对 0.0577。代价是无参考 NIQE 为 11.88 略逊于黑白基线的 10.53 至 11.44 语义一致性 0.8624 低于黑白输入的 1.0000 着色必然引入分布偏移。单色流式模型在纯黑白指标上仍有优势说明统一着色以轻微黑白保真为代价换取彩色可用性。

接缝比的定义决定数值含义需先明确集合划分。接缝集合为非切场接缝起始帧对内部集合为内部帧帧间差为平均绝对差色度跳变为亮度色度通道均值跳变锐度为拉普拉斯方差极小量防除零。三式均为接缝均值除以内部均值等于 1.0 表示与常态无异大于 1.0 表示接缝跳变强于自然运动。

\[\begin{aligned} \displaystyle\mathrm{Seam}\,\Delta F \displaystyle=\frac{\mathrm{mean}_{t\in\mathcal{B}}\,\Delta F_{t}}{\mathrm{mean}_{t\in\mathcal{I}}\,\Delta F_{t}+\epsilon}, \\ \displaystyle\mathrm{Seam}\,\Delta C_{b}C_{r} \displaystyle=\frac{\mathrm{mean}_{t\in\mathcal{B}}\,\Delta C_{t}}{\mathrm{mean}_{t\in\mathcal{I}}\,\Delta C_{t}+\epsilon}, \\ \displaystyle\mathrm{Seam\,Shp.} \displaystyle=\frac{\mathrm{mean}_{t\in\mathcal{B}}\,\mathrm{Lap}(\hat{I}_{t})}{\mathrm{mean}_{t\in\mathcal{I}}\,\mathrm{Lap}(\hat{I}_{t})+\epsilon}, \end{aligned}\]

直觉上三式均为接缝均值除以内部均值等于 1.0 表示与常态无异大于 1.0 表示接缝跳变强于自然运动。若内部运动剧烈则比值被稀释因此附录同时核验 334 个过渡的绝对跳变与自助置信区间。输出直接驱动长时消融的胜负判定锁相在原生接缝与公共并集上分别降低 13.6 倍与 4.4 倍而中位数在稀疏并集上会稀释孤立闪光故均值更敏感。

非直通信号处理必须同时考核去噪量与音乐保留。下表精简展示音乐 3 轨均值的包络相关与爆音数与嘶声衰减与总分原文完整 Table 23 还包含流行衰减与哼声衰减等其余分量列精简表未列出的列不参与此处极值判断。

| Acoustic System (Music-3 Mean) | Env. Corr. (Raw / DePop) ↑ | Pops ↓ | Hiss Atten. (dB) ↑ | DNSMOS OVRL |
| --- | --- | --- | --- | --- |
| Input LQ (Passthrough Baseline) | 1.0000 / 0.9679 | 10.7 | 0.00 | 1.088 |
| VoiceFixer [36] | 0.0886 / 0.0823 | 11.7 | −15.27 | 1.431 |
| OmniVR +HP200 [40] | 0.6541 / 0.6322 | 43.3 | +4.47 | 1.463 |
| Omni-H3-AV (Music Guard) | 0.9596 / 0.9983 | 1.0 | +7.99 | 1.072 |

音乐保护在原始包络 0.9596 与去爆音包络 0.9983 上接近直通仅爆音由 10.7 降至 1.0 同时提供 7.99 dB 高频嘶声衰减。语音专用降噪器包络塌至 0.08 至 0.16 爆音反增至 20.3 至 157.0。代价是音乐总分 1.072 略低于直通 1.088 保护以轻微总分换取无爆音与谐波完整。分布外 56 轨上双路路由仍提升汇总结构信噪比并挽救个别误路由曲目但残留 3 个异常与密集人声音乐重叠待分离。

### 适用边界与部署代价及复现核对清单

本方法的恒定显存指离线分块条件的加速器显存恒定已在 60 秒与 180 秒长卷上验证为 51.1 GB 至 55.0 GB 与 54.99 GB 波动仅 0.037 GB 接缝连续性在 180 秒内成立。每个块内部仍是 73 帧双向注意力经 28 步求解单块延迟达数分钟量级不支持帧因果实时相机串流。更长故事片的语义身份一致性与重入外观保持仅靠短时查找表部分缓解重入色差可降 3.64 倍但引入小幅切场台阶特征级长程记忆仍开放。

质量与保真存在三组可调权衡。视觉侧第一阶段已领先感知距离与零 CLIP 指标第二阶段以 0.67 dB 峰值信噪比为代价换取锐化默认推荐保真优先时只用第一阶段。音频侧第一阶段保逐字保真默认预设保自然度 Max-Clean 预设总分最高但转录错误率与幻觉风险上升。路由侧全自动双路在保持集上能保护 7 个困难语音片段并提升分布外音乐结构信噪比但 56 首分布外音乐中仍有 3 首异常密集对白叠加音乐因单通道无法分离而残留。

复现核对需区分三件事。训练与评测语料多为公开集合且已做零重叠审计阈值冻结流程在附录中有账本。代码与权重方面论文给出了演示页与代码仓库链接模型权重是否已公开尚无法确认系统不能视为开箱即运行。硬件方面基线在 A100 80 GB 上测得本方法在昇腾 910B3 上测得吞吐与显存不可直接跨硬件换算。

工程选型建议按目标取舍。若字幕可读与中性白优先部署视觉第一阶段并关闭后增强。若转录准确优先选用音频第一阶段并启用全自动双路保护音乐。若长片连续性优先在连续镜头内只用锁相跨大段切场叙事再启用镜头记忆。试听试看时可对照论文展示的雨雾人像与档案划痕擦除与接缝人脸与小提琴谐波四组现象重点观察接缝是否闪烁与白墙是否偏暖与音乐高频是否完整并以此判断当前检查点是否满足部署需求。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：32 kHz 波形输入，40 Hz 音频隐变量每跳 800 采样点，视频 73 帧窗口配 51 帧步长与 5 帧羽化，声码器两侧各补 0.40 秒上下文
- **训练与评测数据**：视觉训练混合日常日光字幕与通用超分及档案修复池，音频训练 29,686 条中英西语音配噪声与混响，评测为 Normal-VSR-64 共 64 片段与 OmniVRBench-71 共 71 场景与 Archival-7 共 6,513 帧
- **算力与训练耗时**：视觉低秩适配在 8 卡昇腾 910B3 训练 200 步，后增强器 280 步，音频前端与扩散适配在 4 卡训练 1,500 步与 600 步，基线在 A100 80 GB 运行，推理在单卡昇腾 910B3 离线分块执行
- **核心超参数与配置**：视觉与音频低秩秩 128 缩放 128，视频 28 步音频 24 步且引导强度均为 1.0，像素守卫权重 2.60 与 3.40 与 7.50，音频起点在 0.40 至 0.75 自适应，门限为 0.45 与 0.45 与 2.20
- **推理速度与部署开销**：视频每 51 帧需 182 秒至 270 秒约 0.28 帧每秒至 0.19 帧每秒，60 秒音频需 242.4 秒，峰值显存 51.1 GB 至 55.0 GB 随片长保持平坦，180 秒波动仅 0.037 GB
- **开源产物与协议状态**：论文给出了项目演示页与代码仓库链接，模型权重与训练脚本是否已公开尚无法确认，复现需以官方发布为准
- **附录与补充材料要点**：附录给出参数账本与 8 退化完整矩阵与 5 个零 CLIP 指标与人脸语义安全核验与分辨率审计与 6 场景受控色彩验证与 180 秒重入验证与分片声学账本与计算账本与 6 点局限

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10365v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Normal-VSR-64 总平均 Stage-1 以 28.21 dB 与 0.1105 感知距离超越 PromptIR 的 27.80 dB 与 0.2650，严格不交叠 40 片子集仍以 28.45 dB 保持领先。

- 核心优势：档案 7 片 6513 帧无参考质量分从 62.03 升至 68.95，原生接缝色度比从 11.81 降至 0.87，长程相位锁定降至 0.80 倍与 0.52 倍。

- 主要短板：Dev-14 上 PSNR 以 14.49 低于 OmniVR 的 15.23，字幕 CER 以 0.2050 高于 0.1507，盲听自然度 3.81 与 4.10 无统计差异且语音 Default 的 CER 高于输入。

- 主要短板：仅验证至 180 秒离线有界分块而不等同因果流式，跨硬件时延口径不对等，单通道对白叠音乐仍需专用分离且残留 3 条离群误路由。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
