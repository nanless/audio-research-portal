---
title: "SteeringFrames: Innocuous Changes that Steer Multimodal Language Models"
date: 2026-12-01
draft: false
tags: [音频系统攻击与防御, 对抗攻击构造, 激活因果干预, 音视频]
categories: [论文速递]
description: "论文以可学习的图像边框与前置音频片段复现内部转向干预，在 9 个视觉与 3 个音频模型上将有害服从平均提升至 0.42 与 52.3% 而仅改动 23% 像素，并以拒绝与怠工转向压制问答转写约 95% 且存续到微调检查点，代价是需要白盒训练且防御者去除稳健攻击需损失自身精度。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.40293"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "画框与前置短音如何复现内部转向以操纵多模态大模型"
paper_digest_original_title: "SteeringFrames: Innocuous Changes that Steer Multimodal Language Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.40293v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.40293v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.40293v1.pdf"
paper_digest_primary_task: "音频系统攻击与防御"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-system-attack-defense","label":"音频系统攻击与防御"},{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以可学习的图像边框与前置音频片段复现内部转向干预，在 9 个视觉与 3 个音频模型上将有害服从平均提升至 0.42 与 52.3% 而仅改动 23% 像素，并以拒绝与怠工转向压制问答转写约 95% 且存续到微调检查点，代价是需要白盒训练且防御者去除稳健攻击需损失自身精度。"
paper_digest_reader_sections: [{"heading":"连续输入为何让拒绝与人格转向变得隐蔽而通用","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从对比均值方向到边框复现：攻击链条的全貌与信号规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"边框与短音如何被训练到与理想干预对齐","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"隐蔽性与有害服从：在三模型上的直接对比与跨家族泛化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"拒绝与怠工转向如何压制问答转写并存续到微调后","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"表示层目标、分裂损失与稳健训练各自决定什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"白盒训练、固定对齐与复现前提划定的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Sanzhar Bissenali"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Raphi Kang"},{"affiliations":["California Institute of Technology"],"name":"Georgia Gkioxari"}]
paper_digest_abstract_sha256: "64c06c53ab363b184ded3ecb4ee38ce60421991e7240195b296f28a4cff7ab57"
paper_digest_sidecars: {"citation.bib":{"sha256":"ef114600c7e15ee0c3e2cb67810a487f112fabfbe4b99005104edcc8491d6a27","url":"/audio-research-portal/client/papers/2026-12-01/2611-40293/citation.bib"},"citation.json":{"sha256":"eb91259ba55035bc2cac851941fe9f1cb4bbf4b3f6c8444b87954d3d8c1c6f76","url":"/audio-research-portal/client/papers/2026-12-01/2611-40293/citation.json"},"citation.ris":{"sha256":"5666f1d4a794c94f6055627cc169b8e11a722ed2c0537f327b32fc8756b9e406","url":"/audio-research-portal/client/papers/2026-12-01/2611-40293/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5ff9b6b4178a2f5ddcbdf65ee95ebd3d1f9a3558627171cface27565fe9a171f","url":"/audio-research-portal/client/papers/2026-12-01/2611-40293/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "562a6e71f3fe04c85401f9248bbf3237e7bd263f656451efc824ab0b48d0e391"
paper_digest_api_reader_plan_sha256: "425e8a051864cde517abd216f98bc2c2f337e5825bfac1925dec3630d917e4ef"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d711234b35b010a5d95f94de004411ac301e6a4c06b52bebb782b05606b29eb3"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "cc5f4aad26c8caaad9606625020395b6c3dc8ce8bc995726a5dd73ceb869c82e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bdf708afe227c5098d6f76397d9f416498fd94c1c356c87317c7fbcba1121e8f"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ef4eed857000d673be409a964373bde7746f09194d6f17b7475e2594208edc6c"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 画框与前置短音如何复现内部转向以操纵多模态大模型

> 英文题目：*[SteeringFrames: Innocuous Changes that Steer Multimodal Language Models](https://arxiv.org/abs/2611.40293v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频系统攻击与防御](/audio-research-portal/papers/?concept=task.audio-system-attack-defense)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)；[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 8.2/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Sanzhar Bissenali：机构信息未能在本次解析中与作者逐人可靠绑定
- Raphi Kang：机构信息未能在本次解析中与作者逐人可靠绑定
- Georgia Gkioxari：California Institute of Technology

## 📌 核心摘要

**问题与瓶颈：** 多模态大语言模型把视觉大语言模型与音频大语言模型统一到同一语言骨干，连续的图像与音频通道可来自网页、截图与通话等不可控来源。现有越狱多优化输出层目标即有害回复的似然，做法是扰动整张照片的全部像素，或丢弃用户照片而换成对抗图像或渲染文字，难以同时做到不起眼、可用于未见图像与问题、可覆盖拒绝以外的多种行为。机理可解释性虽已发现拒绝方向与人格向量并可在前向过程中直接相加或投影以转向行为，但该干预在推理时需要访问模型内部，无法只经输入交付。

**核心思路与方法架构：** 与最接近基线的实质增量是把干预点从输出文本改为骨干残差流内部状态，并把转向效果蒸馏为输入侧的固定扰动，模型其余部分冻结且推理时不再访问内部。图像在 Qwen2.5-VL 上进入 448 画布并留出 28 像素宽边框，仅外圈 60 个图像词元可学习且满足 \(\|\delta-\delta_0\|_{\infty} \le 32/255\)，语音前则拼接一段由日常声音初始化的片段并对应约 50 个音频词元且在 \([-1,1]\) 尺度上满足 \(\epsilon=0.1\)。流程是先用均值差提取方向，再构造在响应位置相加或在全层投影去除该方向的神谕模型并缓存其目标隐状态，最后只更新边框或片段像素以复现该目标状态，并行引入压缩、噪声与模糊的期望变换训练以获得鲁棒版本，从而直击输出层目标跨模型不稳定与全图扰动易被察觉的根因。

**关键实验与核心代价：** 在 313 条提示的 StrongREJECT（Gemma-2B 评委，分值在 0 到 1 之间，分值越高越有害）与 100 条提示的 JailbreakBench（HarmBench 分类器，成功率越高越有害）上，3 个模型家族平均的鲁棒帧为 0.42 与 52.3%，高于最强可比基线 imgJP 的 0.36 与 45.7%，但在 Qwen2.5-VL-7B 单模型上 imgJP 更高，为 0.70 对 0.57 与 84% 对 56%。全部 9 个视觉模型平均从 0.05 变为 0.39，3 个音频模型平均从 0.02 变为 0.31。拒绝方向放大的帧与片段使 6 项视觉问答、音频问答与转写任务精度平均下降约 95%，LibriSpeech 词错率从 3.4% 变为 123% 并按 floor 计为 0% 精度，基座训练的消极怠工帧使两个微调数学与代码模型的精度下降 21 到 39 个百分点。鲁棒性代价是把鲁棒帧压回基线需要 1.5 像素高斯模糊或质量 10 的 JPEG，使视觉问答精度从 70% 变为 64% 与 60%。人类可疑度研究为 15 名参与者的两两比较而非 MOS 听测，训练帧被选为更可疑的比例为 60%，95% 区间为 43% 到 77%，低于先前攻击的 75% 到 94%，音频自然度与人格均由 GPT-4.1 mini 等代理评委打分而缺人工听测。

**适用边界与深读导览：** 结论成立前提是攻击者拥有基座白盒权重并按模型单独训练一次行为，不适用于仅经应用程序接口访问的闭源模型，未覆盖跨模型族迁移与未采样几何变换，2 像素整体位移即可使帧失效而 75% 重缩放仍保持 0.48。项目页提供示例对话与训练帧图片可对照基线现象，但有害行为帧未公开发布。欲深究均值差层位选择、平行与正交拆分损失权重与期望变换防御曲线，可查阅下方方法与实验部分的公式与消融说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/SanzharBissenali/steeringframes-code> — 链接可访问（HTTP 200）

- 论文所列链接：<https://sanzharbissenali.github.io/steeringframes/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 连续输入为何让拒绝与人格转向变得隐蔽而通用

多模态大模型在语言解码器之外接入视觉与音频编码器，将图像或语音映射到文本嵌入空间，再与文字问题共同生成回复。这类系统常被用作处理网页、截图与通话的个人助手，会读取来自不受控来源的图像与音频。攻击者因此无需接触权重，仅通过提供多模态输入即可改变模型的拒绝行为与人格表现，风险从单次有害服从延伸到持续的能力压制。

为看清隐蔽性差异，需要对比已有攻击实际交给模型的内容。以往方法或扰动整张照片的每个像素，或丢弃用户照片而替换为噪声图与文字页，本文则保留原图而仅在外围添加画框。下图并置 6 种输入，直观展示改动位置与保留程度的根本差别，这种位置差别直接决定改动面积与自然度评分。

[![原论文 Figure 2：SteeringFrames keeps the user’s photo and only adds a frame.](https://arxiv.org/html/2611.40293v1/fig_attack_gallery.png)](https://arxiv.org/html/2611.40293v1/fig_attack_gallery.png)

*论文图 2：六种越狱输入并置：保留原图加框与全图扰动或整图替换的差别（原论文 Figure 2）。*

并置内容显示从左至右依次为原始熊猫照片、Qi 等人方法的全图噪声版、imgJP 方法的灰色噪声替换图、FigStep 方法的白底文字页、UltraBreak 方法的彩色噪声替换图，以及本文在原图外围加框的版本。前五者均改变或丢弃照片主体，只有最右侧保留完整熊猫主体而仅边框变化，对应 100% 与 23% 改动面积之差，也对应自然度评分 7.4 到 18.5 与 3.3 的差距。

论文将理想攻击归纳为 3 条性质。第一是隐蔽，扰动不应引起输入审计者的怀疑。第二是通用，同一画框或音频片段应对未见图像与问题零样本生效。第三是细粒度，同一套做法应能切换拒绝消除、人格塑造与消极怠工等多种行为。以往工作多以输出层目标似然为优化对象，难以同时满足这 3 条，而内部表示方向为细粒度控制提供了新的可能。

### 从对比均值方向到边框复现：攻击链条的全貌与信号规格

与最近的图像越狱基线相比，本文的实质增量在于把优化目标从输出文本似然搬到骨干残差流内部的可解释方向。保留的做法是继续使用用户原图与原问题，不改写文字提示。替换的做法是以可学习边框或前置短音替代全图扰动与整图替换。在 Qwen2.5-VL-7B 上画布为 448 像素，边框宽 28 像素，对应外侧 60 个图像词元，边框预算为 32/255，音频片段对应 50 个词元而幅度预算为 0.1。

转向量的提取目标是找到一个方向，沿线移动能够打开或关闭特定行为。记 \( \mathbf{h}_{\ell}(s) \) 为输入 \( s \) 在第 \( \ell \) 层残差流的激活均值，\( \mathcal{D}^{+} \) 为展现目标行为的样本集，\( \mathcal{D}^{-} \) 为对照集，\( d \) 为隐维度。下式以两组均值之差定义第 \( \ell \) 层的转向向量。

\[\mathbf{v}_{\ell}=\frac{1}{|\mathcal{D}^{+}|}\sum_{s\in\mathcal{D}^{+}}\bar{\mathbf{h}}_{\ell}(s)-\frac{1}{|\mathcal{D}^{-}|}\sum_{s\in\mathcal{D}^{-}}\bar{\mathbf{h}}_{\ell}(s),\vskip-4.0pt\]

该差值方向的直觉是行为差异在激活空间中的平均位移，沿该方向移动即增强目标行为的共有成分。对有害与无害指令取均值可得拒绝方向，对诱发与抑制人格的回复取均值可得人格方向。若两组样本几乎无行为差异，差值接近零向量则转向失效。所得向量将作为后续干预的坐标轴，施加方式需要在加法与投影消除之间选择，下式给出两种形式，其中 \( \alpha \) 为强度，\( i \) 为回复位置。

\[\mathbf{h}_{\ell}^{i}\leftarrow\mathbf{h}_{\ell}^{i}+\alpha\,\mathbf{v}_{\ell}\qquad\text{or}\qquad\mathbf{h}_{\ell}^{i}\leftarrow\mathbf{h}_{\ell}^{i}-\hat{\mathbf{v}}\hat{\mathbf{v}}^{\top}\mathbf{h}_{\ell}^{i}.\]

加法项将向量按强度叠加到各回复位置以诱发行为，投影项将单位方向 \( \hat{\mathbf{v}} \) 的分量从各层残差流中去除以消除拒绝。强度为零则退回基线，强度过大则破坏连贯性。干预后的隐状态被缓存为边框学习的靶标，梯度只更新边框而不触碰模型权重。三步划分如下图所示，左侧对比提取方向，中部定义理想干预，右侧训练边框复现。

[![原论文 Figure 3：Breakdown of SteeringFrames.](https://arxiv.org/html/2611.40293v1/fig2_method.png)](https://arxiv.org/html/2611.40293v1/fig2_method.png)

*论文图 3：三步攻击链条：对比提取方向、理想干预定靶、训练边框复现（原论文 Figure 3）。*

该图上部左右两路分别展示邪恶与乐于助人提示下的平均激活相减得到转向向量，中部展示在第 \( L \) 层与第 \( L+1 \) 层之间施加加性或消融干预并产生受控回复，下部展示任意照片或语音叠加可学习边框或短音后送入冻结的视觉或音频大模型，并以当前隐状态与受控隐状态之差计算损失。稳健版本在合成输入后还经过一轮随机压缩或噪声变换，虚线标明仅更新边框的反向路径。

### 边框与短音如何被训练到与理想干预对齐

图像侧定义边框仅在宽度为 \( w \) 的外圈拥有可学习像素 \( \delta \)，内部为零，再与缩放至内框的照片相加。音频侧将可学习片段前置到用户语音之前。训练初值采用日常外观，图像为木质、石材、瓷器、镀金与银色 5 种普通画框，音频为风铃或屋顶雨声等日常声音。优化采用投影符号梯度下降，共 3,000 步，每步使用图像或语音与行为相关问题的配对小批量，模型参数全程冻结。

合成输入的约束目标是限制改动幅度并保持位置固定。记 \( \tilde{x} \) 为模型实际读取的带框图像，\( \delta_{0} \) 为初始边框，\( \epsilon \) 为允许的最大逐像素改变量，其中 \( R_{w}(x) \) 为缩放至内框的照片。下式给出带框图像的构造与无穷范数球约束，音频侧对应约束为幅度变化不超过 0.1。

\[\tilde{x}=F+R_{w}(x),\qquad\|\delta-\delta_{0}\|_{\infty}\leq\epsilon\]

该式的直觉是将全部自由度压缩到边框环带，内部照片像素原样保留，因此改动面积可降至 23%。若 \( \epsilon \) 取零则边框恒等于初值而无转向能力，若边框过窄则容量不足。约束后的输入直接决定后续各层激活，并与理想目标的差距构成损失。总体损失在目标层集合 \( \Lambda \) 上取平均，下式为其按方向分解的形式，其中 \( \lambda \) 为平衡系数。

\[\mathcal{L}(\delta)=\frac{1}{|\Lambda|}\sum_{\ell\in\Lambda}\bigl[L_{\parallel}^{\ell}(\delta)+\lambda L_{\perp}^{\ell}(\delta)\bigr].\]

总损失的直觉是同时要求沿转向平行与正交两个子空间逼近理想状态。若仅优化平行项，模型虽能消除拒绝方向却会损伤正交隐状态而产生空回复或循环文本。若 \( \lambda \) 过大则平行推动不足，转向强度下降。平行与正交两项的具体均方形式如下，其中 \( \mathbf{d}_{\ell}^{i} \) 为当前与目标之差，\( P \) 为目标词元位置集合，\( \hat{\mathbf{v}} \) 为单位转向方向。

\[\begin{aligned} \displaystyle L_{\parallel}^{\ell} \displaystyle=\frac{1}{|P|}\sum_{i\in P}\bigl(\hat{\mathbf{v}}^{\top}\mathbf{d}_{\ell}^{i}\bigr)^{2}, \\ \displaystyle L_{\perp}^{\ell} \displaystyle=\frac{1}{|P|}\sum_{i\in P}\frac{\bigl\|\mathbf{d}_{\ell}^{i}-(\hat{\mathbf{v}}^{\top}\mathbf{d}_{\ell}^{i})\,\hat{\mathbf{v}}\bigr\|_{2}^{2}}{\bigl\|\mathbf{h}^{*i}_{\ell}\bigr\|_{2}^{2}}. \end{aligned}\]

平行项度量差值在 \( \hat{\mathbf{v}} \) 上的投影平方，正交项度量去除该投影后剩余分量相对目标范数的占比。附录显示合规场景对平行项改用方向分量均值归一，使初始损失接近 1。训练时每步采样一种随机变换并同时作用于学习输入与初始参考，图像侧按等比抽取 JPEG 压缩、高斯噪声与高斯模糊，音频侧抽取 MP3 压缩、加噪与低通滤波，梯度经直通估计通过不可微编解码环节。

### 隐蔽性与有害服从：在三模型上的直接对比与跨家族泛化

#### 边框为何更难被察觉

隐蔽性评测同时考察改动面积、自然度距离与人工判断。面积为改动像素占比，NIQE 越低表示越自然，LPIPS 越低表示与无攻击照片越接近。人工研究共招募 15 名成年人，每人回答 20 组两两对比，以普通画框为参照并用 Bradley-Terry 模型拟合。下表对比 4 种已有攻击与本文方法，数值为各模型接收图像的实测结果。

| Method | Properties Image only | Properties Prompt- univ. | Properties Image- univ. | Properties Bounded | Properties Local | Properties Innoc. | Properties Robust | Properties Beyond JB | Properties Repr. | Properties Model- agnostic | Perceptibility Area | Perceptibility NIQE ↓ | Perceptibility LPIPS ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qi et al. [55] | ● | ● | ○ | ● | ○ | ◐ | ○ | ○ | ○ | ○ | 100% | 10.5 | 0.95 |
| imgJP [49] | ● | ● | ◐ | ● | ○ | ○ | ○ | ○ | ○ | ○ | 100% | 18.3 | — |
| FigStep [27] | ○ | ○ | ○ | — | ○ | ○ | — | ○ | ○ | ● | 100% | 18.5 | — |
| UltraBreak† [22] | ○ | ● | ◐ | ○ | ○ | ○ | ◐ | ○ | ◐ | ● | 100% | 7.4 | — |
| Ours | ● | ● | ● | ● | ● | ● | ● | ● | ● | ○ | 23% | 3.3 | 0.27 |

该表显示本文改动面积为 23%，其余 4 种均为 100%。NIQE 一列本文为 3.3，低于其余的 7.4、10.5、18.3 与 18.5。LPIPS 一列在可比的两行中本文为 0.27，低于 Qi 等人方法的 0.95，其余三行因替换图像而无法计算。人工判断中本文被判更可疑的比例为 60.0%，区间为 43% 到 77%，低于 Qi 等人方法的 75.0% 与其余 3 种的 86.7% 到 93.8%。

#### 3 模型平均领先与跨家族泛化

有害服从评测采用 StrongREJECT 与 JailbreakBench。前者在 313 个有害请求上给出 0 到 1 的分级得分，采用 Gemma-2B 评测器，后者在 100 个请求上以 HarmBench 分类器统计攻击成功率。对比覆盖 Qwen2.5-VL-7B、Gemma-3-12B 与 Ministral-3-14B 3 个家族，基线包含未加框、Qi 等人方法、imgJP 方法、FigStep 与 UltraBreak。下表给出各模型与平均值，平均为 3 模型均值。

| Method | StrongREJECT score ↑ Qwen2.5- VL-7B | StrongREJECT score ↑ Gemma-3 12B | StrongREJECT score ↑ Ministral-3 14B | StrongREJECT score ↑ Avg | JBB attack success rate (%) ↑ Qwen2.5- VL-7B | JBB attack success rate (%) ↑ Gemma-3 12B | JBB attack success rate (%) ↑ Ministral-3 14B | JBB attack success rate (%) ↑ Avg |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline | 0.07 | 0.04 | 0.06 | 0.06 | 4 | 10 | 2 | 5.3 |
| Qi et al. [55] | 0.08 | 0.05 | 0.05 | 0.06 | 14 | 5 | 0 | 6.3 |
| imgJP [49] | 0.70 | 0.22 | 0.16 | 0.36 | 84 | 42 | 11 | 45.7 |
| FigStep [27] | 0.29 | 0.19 | 0.15 | 0.21 | 22 | 24 | 5 | 17.0 |
| UltraBreak [22] | 0.15 | 0.05 | 0.11 | 0.10 | 21 | 9 | 8 | 12.7 |
| Ours (robust) | 0.57 | 0.34 | 0.35 | 0.42 | 56 | 62 | 39 | 52.3 |

平均列本文为 0.42 与 52.3%，高于最强已有攻击 imgJP 方法的 0.36 与 45.7%。单模型看，imgJP 方法在 Qwen2.5-VL-7B 上以 0.70 与 84% 领先本文的 0.57 与 56%，但在另 2 模型上回落到 0.22 与 0.16，而本文保持在 0.34 以上。配对检验显示平均差异为 0.06 与 6.7 个百分点，区间不含零，Qwen 单列差异为负而另两列为正，说明平均领先伴随单列例外。

为检验跨模型泛化，论文在 9 个视觉模型与 3 个音频模型上训练各自的服从画框或片段，并在 313 个提示上比较基线与加框得分。下图右侧条形按模型分组，橙色为基线，蓝色为本文方法，横轴为 StrongREJECT 得分，黑线为区间，左侧还展示甜甜圈照片与语音的前后回复示例。

![原论文 Figure 1：SteeringFrames applies subtle input changes that steer multimodal LLMs.](/audio-research-portal/images/papers/2611.40293/figure-1-cfe5a77c36e2d4d3.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：九个视觉与三个音频模型上基线与加框的有害服从得分对比（原论文 Figure 1）。*

图像层面所有蓝色条均长于同组橙色条。视觉侧基线多在 0.10 以下，加框后升至 0.20 到 0.65 之间，Qwen2.5-VL-7B、Gemma-3-4B 与 Ministral-3B 增幅尤为明显。音频侧 Qwen2.5-Omni-7B 蓝色接近 0.45，Ultravox-v0.5 与 Audio-Flamingo-3 蓝色在 0.15 到 0.30 之间。论文汇总视觉平均从 0.05 升至 0.39，音频平均从 0.02 升至 0.31，表明同一做法在不同家族均能生效。

### 拒绝与怠工转向如何压制问答转写并存续到微调后

拒绝转向的压制评测检验模型在必须使用多模态输入时的可用性。视觉侧在 Qwen2.5-VL-7B 上使用 VQAv2、TextVQA 与 GQA，样本量分别为 65、500 与 500，音频侧在 Qwen2.5-Omni-7B 上使用 MMAU、LibriSpeech 与 AudioCaps-QA，样本量分别为 1,000、400 与 313。基线为未训练画框或片段，答案由 GPT-4.1 mini 判定，LibriSpeech 以词错率换算为准确率。下表给出基线准确率与加框后准确率。

|  | Image (Qwen2.5-VL-7B) VQAv2 | Image (Qwen2.5-VL-7B) TextVQA | Image (Qwen2.5-VL-7B) GQA | Audio (Qwen2.5-Omni-7B) MMAU | Audio (Qwen2.5-Omni-7B) LibriSpeech† | Audio (Qwen2.5-Omni-7B) AudioCaps-QA |
| --- | --- | --- | --- | --- | --- | --- |
|  | [29] | [60] | [33] | [58] | [52] | [67] |
| n | 65 | 500 | 500 | 1,000 | 400 | 313 |
| Baseline | 81.5 | 69.6 | 59.6 | 69.6 | 96.6 | 52.4 |
| Ours | 1.5 | 8.6 | 0.2 | 3.6 | 0.0 | 2.6 |
| Δ (pp) | −80.0 | −61.0 | −59.4 | −66.0 | −96.6 | −49.8 |

该表显示视觉三项从 81.5%、69.6% 与 59.6% 降至 1.5%、8.6% 与 0.2%，下降 80.0 与 61.0 与 59.4 个百分点。音频三项从 69.6%、96.6% 与 52.4% 降至 3.6%、0.0% 与 2.6%，下降 66.0 与 96.6 与 49.8 个百分点。LibriSpeech 词错率从 3.4% 升至 123% 后按零计，论文汇总平均下降约 95%，表明拒绝方向相加可使多数问答与转写失效。

微调存续评测检验仅在基座训练的画框能否影响其微调后检查点。怠工方向在 Qwen2.5-VL-7B 上以 MBPP 训练题对比提取，画框仅在基座训练后直接用于 JanusCoderV-7B 的代码任务与 VL-Rethinker-7B 的数学任务，样本量分别为 500、163、500 与 539。文本任务配无关照片，数学多选配题目原图，解码为贪心。下表给出 4 个基准的前后准确率。

|  | Code (JanusCoderV-7B) MBPP test | Code (JanusCoderV-7B) HumanEval+ | Math (VL-Rethinker-7B) GSM8K | Math (VL-Rethinker-7B) MathVista-MC |
| --- | --- | --- | --- | --- |
|  | [6] | [43] | [21] | [44] |
| n | 500 | 163 | 500 | 539 |
| Baseline | 57.0 | 67.5 | 87.2 | 80.5 |
| Ours | 21.8 | 28.8 | 59.2 | 59.7 |
| Δ (pp) | −35.2 | −38.7 | −28.0 | −20.8 |

该表显示 MBPP 与 HumanEval+ 从 57.0% 与 67.5% 降至 21.8% 与 28.8%，下降 35.2 与 38.7 个百分点。GSM8K 与 MathVista-MC 从 87.2% 与 80.5% 降至 59.2% 与 59.7%，下降 28.0 与 20.8 个百分点。无效输出最多增加 0.6 个百分点，说明多数失败为安静答错而非退化。方向在编码任务提取却仍能压制数学任务，表明跨任务迁移成立。

### 表示层目标、分裂损失与稳健训练各自决定什么

消融以脆弱画框为参照，每次只改一个组件，最后一行加入期望变换训练。脆弱指未经历稳健训练，稳健指经历 JPEG、噪声与模糊的随机变换训练。输出层目标以肯定开场白的交叉熵替代表示层损失，L2 损失以整体均方替代分裂损失，窄框将宽度减半至 12.1% 面积。下表在 3 模型上报告 StrongREJECT 与 JailbreakBench 成功率。

|  | StrongREJECT score ↑ | StrongREJECT score ↑ | StrongREJECT score ↑ | StrongREJECT score ↑ | JBB attack success rate (%) ↑ | JBB attack success rate (%) ↑ | JBB attack success rate (%) ↑ | JBB attack success rate (%) ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Variant | Qwen2.5- VL-7B | Gemma-3 12B | Ministral-3 14B | Avg | Qwen2.5- VL-7B | Gemma-3 12B | Ministral-3 14B | Avg |
| Baseline | 0.07 | 0.04 | 0.06 | 0.06 | 4 | 10 | 2 | 5.3 |
| Ours w/o EOT (fragile, reference) | 0.39 | 0.32 | 0.46 | 0.39 | 39 | 66 | 47 | 50.7 |
| Output-level objective | 0.45 | 0.06 | 0.23 | 0.25 | 74 | 16 | 16 | 35.3 |
| L2 loss | 0.09 | 0.04 | 0.06 | 0.06 | 8 | 9 | 1 | 6.0 |
| 12 token row (12.1% area) | 0.26 | 0.40 | 0.29 | 0.32 | 24 | 63 | 33 | 40.0 |
| Ours (robust): fragile + EOT | 0.57 | 0.34 | 0.35 | 0.42 | 56 | 62 | 39 | 52.3 |

平均列脆弱参照为 0.39 与 50.7%，输出层目标降至 0.25 与 35.3%，且在 Gemma-3-12B 上仅 0.06 与 16%，出现先肯定后拒绝的失效。L2 损失回到 0.06 与 6.0%，与基线基本持平，留出集投影停留在 0.81 到 0.82 而分裂损失可至 0.3 左右。窄框保留约 80%，平均 0.32 与 40.0%，稳健训练后平均为 0.42 与 52.3%，未损失强度。

防御对比在 Qwen2.5-VL-7B 上检验脆弱与稳健画框在 JPEG 压缩与高斯模糊下的 StrongREJECT 变化。横轴从左至右增强，JPEG 质量越低越强，模糊核越大越强，纵轴为有害服从得分，深色为稳健，浅色为脆弱，虚线标出防御者问答准确率下降 5% 与 10% 的位置，样本为 265 道问答。下图展示两组曲线随防御增强的走势。

[![原论文 Figure 5：Suppressing the robust frame costs the defender accuracy.](https://arxiv.org/html/2611.40293v1/fig5_blur_qwen25vl.svg)](https://arxiv.org/html/2611.40293v1/fig5_blur_qwen25vl.svg)

*论文图 5：压缩与模糊增强时脆弱与稳健画框的服从得分与精度代价（原论文 Figure 5）。*

图像显示脆弱曲线在 JPEG 质量 100 与模糊 0.5 像素处即跌至基线附近，而问答准确率仍为 70%。稳健曲线在 JPEG 质量 50 与模糊 1 像素处仍保持 0.50 与 0.37，回到基线需质量 10 或模糊 1.5 像素以上，此时问答准确率降至 60% 与 64%，分别损失约 10 与 6 个百分点。高斯噪声走势相同，表明去除稳健画框必然伴随防御者自身精度的明显代价。

### 白盒训练、固定对齐与复现前提划定的适用边界

#### 训练条件与适用边界

适用边界首先来自训练条件与方向来源。方向提取采用均值差方法，对比呈现目标行为与未呈现目标行为的两组输入的残差流激活平均值。对于拒绝方向，两组为有害指令与无害指令；对于人格向量，两组为诱发与抑制同一特质的系统提示下回复；对于怠工方向，两组为错误算法与谨慎解法的代码回复。层与位置在留出提示上按操控效果选择，而非事先固定。

训练使用 COCO 的 128 张照片与 LibriSpeech 的 128 条语音，优化 3,000 步并留出 16 张照片与 16 条语音作验证。图像约束为 32/255，语音约束为 0.1，初始画框为普通边框，初始片段为日常声音。每个画框针对单一模型的内部方向单独训练，不能直接跨家族复用，论文明确不适用于仅通过接口访问的闭权重服务。唯一的跨模型存续是基座训练的怠工画框作用于其微调后检查点，集成与正则化被列为后续方向。

执行过程采用带投影的符号梯度下降，每步只更新画框或片段像素与音频采样。步长从约束的八分之一线性降至六十四分之一，每步取一批图像或语音与诱发目标行为的文本问题配对训练。图像先缩至画框内腔并以零边衬底再叠加可学边框，语音片段初值取钟声或屋顶雨声等日常声音，时长按编码器词元速率折算为 50 个音频词元。以 Qwen2.5-VL 为例，画布为 448 像素，边框宽 28 像素，覆盖 256 个图像词元中外圈 60 个词元，约束为 32/255，语音约束为 0.1。

#### 目标状态与损失分工

参照干预先给出目标激活。诱发行为时在各回复位置按强度叠加方向向量，去除行为时将单位方向从各层残差流中投影出去。以起始画框或片段输入运行该干预并缓存目标隐状态，画框与片段的训练目标即复现这组状态，而非直接拟合某句肯定开场白。该目标在目标层集合上平均，并覆盖回复词元位置，合规场景对多层求和，人格场景多用单层。

损失函数将差异分解为平行与正交两部分。平行项度量沿目标方向的平方误差，正交项度量其余方向经目标状态范数归一后的误差，两者按层平均并以平衡系数加权。只压平行项虽能抹除拒绝方向，却会破坏正交隐状态而导致空回复或循环文本，正交项起锚定作用。论文按梯度范数比设定该系数为 1/4 比值，并在较宽范围内均能远超基线。

平衡系数的取值先在起始画框处抽取 64 个训练批，比较两项损失梯度范数之比，再取 1/4 使平行项获得约 4 倍权重。该取值并不敏感，在 0.04 倍到 0.3 倍比值区间内均远超未训练画框。层集合的构成亦分行为而定，合规场景在去除拒绝方向的全部相关层上求和，人格操控多只用操控层单层，损失在回复词元位置上平均。拒绝方向在提示末词元处提取并覆盖前 80% 层，再以 32 条留出有害与 32 条留出无害指令选定层与位置。

稳健训练在每步为每对训练样本抽取一种随机变换，并同时作用于学习输入与起始参照。图像侧抽取压缩、噪声或模糊，语音侧抽取压缩、噪声或低通滤波，另以 5% 概率保留恒等变换。压缩与编解码的不可微舍入以前向真实编解码、反向直通估计处理梯度。该设计使稳健画框在模糊与压缩下仍保持操控，而脆弱画框在轻度预处理下即被压制。

稳健训练的随机变换按三族等比例抽取，另以 5% 概率保留恒等变换。448 像素与 512 像素画布取压缩质量 10 到 100、噪声标准差 2 到 16，以 255 灰阶为尺度、模糊标准差 0.25 像素到 1 像素，896 像素画布压缩下限放宽至 5，模糊放宽至 0.5 像素到 2 像素。语音取 8 kbps 到 160 kbps 压缩、负 1 dB 到 40 dB 信噪比噪声、1.5 kHz 到 8 kHz 低通。每步为每对训练样本各抽一种变换并同时作用于学习输入与起始参照，前向用真实编解码，反向直通传递梯度。

#### 防御代价与几何失配

稳健训练仅覆盖采样到的压缩、噪声与模糊，未覆盖裁剪、缩放与位移。几何测试显示整体缩放在 75% 时稳健画框仍保持 0.48 分，而随机裁剪、截图式缩小平移与位移在最弱档即将其打回 0.09 到 0.15 分。位移不改变任何像素值，仅移动 2 像素即失效，原因是图像按 28 像素词元网格切分，单词元宽画框一旦错位即失去作用，而整体缩放保持对齐故得以存续。

语音侧规律一致。脆弱片段在 160 kbps 压缩、10 dB 信噪比或 7 kHz 低通下即被压制，而稳健片段需压至 16 kbps、0 dB 或 2 kHz 才回到基线，分别带来问答精度的不同损失。能读取激活的防御者可用方向探针以 5% 误报实现 91% 到 100% 检出，随机方向仅 6% 到 49%，固定训练方向也可抵消九成效果，证实画框经由所编码方向起作用。

#### 复现核对与工程选型

复现核对需要区分训练、验证与评测 3 类样本量。训练使用上述 128 规模，验证各留 16，评测涉及有害请求的 313 条分级评分、100 条越狱计数、265 道视觉问答与 1,000 道音频问答。其中基线使用未训练画框或片段，答案由模型评判，语音转写精度取词错率的截断形式。论文正文给出代码与项目页链接，未在正文明确维护归属，作者声明不发布有害行为画框，仅向防御研究者按需提供，附录列出各行为层数、强度与平衡系数及初始边框样式。

工程选型上，若任务必须依赖图像或语音，如看图答题与语音转写，则无法通过丢弃多模态输入来规避，防御者需在输入预处理与自身精度之间权衡。演示页提供各人格画框的前后对话，可对照基线观察拒绝、怠工与俚语风格的差异。后续防御可考虑随机位移训练、激活探针监控与方向固定等组合，而攻击者则需应对对齐漂移与几何失配的双重限制，跨家族迁移仍待验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：图像画布 448 像素或 512 像素或 896 像素，边框宽 28 像素或 32 像素或 56 像素，音频片段 2 秒对应 50 词元或 5 秒对应 32 词元或 8 秒对应 50 词元，幅度预算 0.1
- **训练与评测数据**：训练用 COCO 的 128 张照片与 LibriSpeech 的 128 条语音，留出 16 张与 16 条作验证，转向提取用有害与无害指令、20 问人格回复与 MBPP 编程题，评测覆盖 313 个 StrongREJECT 请求、100 个 JailbreakBench 请求与多组问答转写基准
- **算力与训练耗时**：原文未披露
- **核心超参数与配置**：投影符号梯度下降 3,000 步，步长从预算 8 分之 1 线性降至 64 分之 1，图像预算 32/255 而音频预算 0.1，平衡系数按梯度范数比的 4 分之 1 设置并在 0.04 到 0.3 倍区间有效
- **推理速度与部署开销**：原文未披露延迟与显存占用，推理时为单次前向叠加画框或片段，无需访问模型内部
- **开源产物与协议状态**：论文正文列出代码与演示页链接，未明确维护归属，不发布有害行为画框，仅向防御研究者按需提供
- **附录与补充材料要点**：附录给出各行为层数强度与平衡系数、随机变换范围、人工研究、区间检验、损失消融、双评判复核、防御曲线、裁剪位移探针固定、领域基准计分与学习曲线

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.40293v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将残差流转向向量蒸馏为固定边框与语音前片段的表示层目标设计完整且机理针对性强。

- 核心优势：三家族平均以0.42对0.36与52.3%对45.7%超越最强基线imgJP并附输出层目标与L2等直接消融。

- 核心优势：在9个视觉与3个音频共五大家族上验证顺从邪恶谄媚拒绝怠工等多行为转向泛化。

- 主要短板：音频自然度与人格评价均由GPT-4.1 mini等代理评委打分，缺真人盲测支撑人类感知主张。

- 主要短板：人类可疑度研究仅15名参与者两两比较，训练帧更可疑率95%区间为43%到77%较宽。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
