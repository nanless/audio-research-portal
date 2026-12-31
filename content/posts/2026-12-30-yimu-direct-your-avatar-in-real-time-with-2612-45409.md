---
title: "YiMu: Direct Your Avatar in Real Time with Versatile Control"
date: 2026-12-30
draft: false
tags: [音视频生成, 一致性模型与少步蒸馏, 自回归模型, 实时处理, 音视频]
categories: [论文速递]
description: "YiMu v1 通过把双向 MiniMax-H3 骨干改成块内双向、块间因果的联合音视频生成，并以教师强制、4 步端点蒸馏和长程投影分布匹配训练，在 50 个分钟级脚本场景中取得展示表内多项最高自动分数和较高总体人评，但代价是 900 ms 首块时延、部分时间定位落后、编辑会回退及硬件与音频参数披露不足。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.45409"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "实时数字人如何联合生成语音与视频：YiMu v1 的因果化、蒸馏与长时一致性"
paper_digest_original_title: "YiMu: Direct Your Avatar in Real Time with Versatile Control"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.45409v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.45409v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.45409v1.pdf"
paper_digest_version_manifest_sha256: "eeb83999a2d7de1289ec26a56a3b270cfb42940572bf872223666a8dd7ae9dbe"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "一致性模型与少步蒸馏"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "YiMu v1 通过把双向 MiniMax-H3 骨干改成块内双向、块间因果的联合音视频生成，并以教师强制、4 步端点蒸馏和长程投影分布匹配训练，在 50 个分钟级脚本场景中取得展示表内多项最高自动分数和较高总体人评，但代价是 900 ms 首块时延、部分时间定位落后、编辑会回退及硬件与音频参数披露不足。"
paper_digest_reader_sections: [{"heading":"分块实时数字人为何不能只做逐帧口型驱动","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"整体增量：块内双向、块间因果的联合音视频生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"跨块语音上下文、固定音色与流式缓存","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练：教师强制、端点蒸馏与长程投影分布匹配","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"50 个分钟级场景：自动指标领先与人评差距","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"语音内容保真消融：4 步蒸馏与视觉提示细化的证据边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署与复现边界：实时可行性与尚未验证的条件","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yanghao Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hongrui Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Dong Liang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yiling Kuang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Bowen Dong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Rongjin Guo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Leung Ka Chun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yunqiao Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiale Yuan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Huankang Guan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuyang He"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xinyu Fu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yang Bo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyu Huang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kien T. Pham"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chenyang Lei"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Suiyun Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuhao Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Rui Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Long Chen"}]
paper_digest_abstract_sha256: "6366fa6ca7fcb77c686c2e55de290705b7a605c748902e56df63a7d3651bbc8a"
paper_digest_sidecars: {"citation.bib":{"sha256":"317d2af1d7c423bbaffb3f611a8f737745e40274d226dc16f7439e13b80611ac","url":"/audio-research-portal/client/papers/2026-12-30/2612-45409/citation.bib"},"citation.json":{"sha256":"7e70a5e0b9d728da585a4943b4b688b3c3893292e1d2778ad57ba3432c3754c0","url":"/audio-research-portal/client/papers/2026-12-30/2612-45409/citation.json"},"citation.ris":{"sha256":"b77205707cc9e3a2deec9ef62508b31f8d3bca2bb6021ec10b5475561d8e434a","url":"/audio-research-portal/client/papers/2026-12-30/2612-45409/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9e138bcfeda2bb359fe6585ebfc35f65c7afd9b9b0da07b8a13c75b6cdab4167","url":"/audio-research-portal/client/papers/2026-12-30/2612-45409/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4244bd72d43172cac4028fea585741f9da3387dca20c1c8fb971bb4f16daf589"
paper_digest_api_reader_plan_sha256: "a87ca48c52fbe92139b5717e3ea202e3e62010bf99fd6a67aba7732ee4958e9c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d82d24e70dce16b13feb2924a7eee2d9ca6cbaab82065c0a021f01469c39b09a"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "97dde9b59fdb2e65fffc4b875b423ec03bb727f53a348b0909b4f42bfb891327"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9257b8920fce7c8ab546d4ebdd5e18e9643f83523cadf3d003025ceba7b696ba"
paper_digest_api_reader_author_count: 20
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9b0ba790e2be2be527d46d93d65ea787f0afec2d5927d5744221ebe3903381d2"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 实时数字人如何联合生成语音与视频：YiMu v1 的因果化、蒸馏与长时一致性

> 英文题目：*[YiMu: Direct Your Avatar in Real Time with Versatile Control](https://arxiv.org/abs/2612.45409v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 6.5/10 | 清晰度 5.7/10 | 影响力 7.2/10 | 开源 8.0/10 | 可复现 5.4/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Yanghao Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Hongrui Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Dong Liang：机构信息未能从 arXiv PDF 文本可靠映射
- Yiling Kuang：机构信息未能从 arXiv PDF 文本可靠映射
- Bowen Dong：机构信息未能从 arXiv PDF 文本可靠映射
- Rongjin Guo：机构信息未能从 arXiv PDF 文本可靠映射
- Leung Ka Chun：机构信息未能从 arXiv PDF 文本可靠映射
- Yunqiao Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Jiale Yuan：机构信息未能从 arXiv PDF 文本可靠映射
- Huankang Guan：机构信息未能从 arXiv PDF 文本可靠映射
- Yuyang He：机构信息未能从 arXiv PDF 文本可靠映射
- Xinyu Fu：机构信息未能从 arXiv PDF 文本可靠映射
- Yang Bo：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyu Huang：机构信息未能从 arXiv PDF 文本可靠映射
- Kien T. Pham：机构信息未能从 arXiv PDF 文本可靠映射
- Chenyang Lei：机构信息未能从 arXiv PDF 文本可靠映射
- Suiyun Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Yuhao Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Rui Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Long Chen：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 交互式数字人需要在连续会话中接收参考图、音色参考和逐块到达的文本指令，同时生成同步语音与视频，并维持人物身份、声纹和场景状态。双向视频模型通常要联合去噪整个片段，首帧等待较长，也难以在生成途中接收新指令；改成因果逐块生成后，训练时依赖干净真历史，推理时却依赖自生成历史，误差会沿长轨迹累积。语音跨块自然衔接、身体动作、物体操作和生成中编辑还须保持一致。

**核心思路与方法架构：** YiMu v1 把双向 MiniMax-H3 改造为因果联合生成器。参考图和音色参考在会话中固定，每块为 17 帧、24 fps，对应 5 个视频潜变量帧和 28 或 29 个音频潜变量。块内音频与视频可以双向注意，块间只能读取历史；两阶段教师强迫（teacher forcing）先在通用视频上建立自回归生成，再在带语音、动作和编辑时间标注的数字人数据上训练。语音使用由历史词、当前目标词和下一子句前瞻词组成的滑动文本窗口，音色参考只编码一次并供各块复用键值。随后以因果常微分方程（ODE）轨迹蒸馏得到 4 步学生，再在学生自生成的长轨迹上用投影分布匹配蒸馏（PDMD）、冻结教师和可训练价值评估模型纠正跨窗口偏差。

**关键实验与核心代价：** 在 50 个约 60 秒时间戳脚本场景（28 个中文、22 个英文）上，与同为 1344 × 768、24 fps 且使用参考图、文本和音色参考的 MiniMax-H3 Ref2VA 相比，YiMu v1 的指令遵循（Instruction Following）为 78.98 对 76.56，长时程保持（Long-Horizon Preservation）为 94.87 对 86.39。其美学分数（Aesthetic Score）为 0.5363 对 0.5172，唇音同步（LipSync）为 4.9944 对 4.8953。代价是动作时机（Temporal Grounding）为 46.17，低于 MiniMax-H3 的 60.49。消融显示，最终 4 步模型的语音内容保真度（Fidelity）为 99.39%，高于去掉视觉提示精修（visual prompt refinement）的 98.78% 和 50 步教师强迫模型的 98.62%。

**适用边界与深读导览：** 上述结论主要成立于固定参考图与音色、约 60 秒时间戳脚本、1344 × 768 和 24 fps 的评测设置，且评分依赖自动评分器；实时性报告集中在并行执行与低精度推理下 17 帧分块的流式输出与约 900 ms 首块时延（TTFT），未给出真实连续对话、用户打断或完整大语言模型、语音合成与渲染链路的端到端时延。现有评测也未覆盖更长时长、不同分辨率或真实多轮交互，原文另观察到视觉编辑后的物体或属性偶尔回退到原状态。深读时可重点核查自生成历史误差与 PDMD 窗口的独立消融、各基线在分辨率、采样步数和输入条件上的差异，以及视觉提示精修与语音保真度的联系。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/YiMu-VidGen/YiMu> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/YiMu-VidGen/YiMu-v1> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

- 第三方资源：<https://huggingface.co/MiniMaxAI/MiniMax-H3> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 分块实时数字人为何不能只做逐帧口型驱动

目标场景是实时交互式数字人：会话开始时给定一张参考图 \(I\) 与一段音色参考音频，二者在整个会话固定；文本指令可以每约 708 ms 随新视频块到达。模型同时输出 17 帧、1344 × 768、24 fps 的视频和与这 17 帧对应的语音，并让嘴唇、表情、手势、身体动作、物体交互与场景编辑随时间轴变化。音色参考提供说话人音色，当前说出的文字由分块文本指令决定；参考图负责外观，后续动作同样由指令驱动。

这类系统需要 3 条时间轴同时成立。视频按帧和块到达，语音按每秒 40 个音频潜变量生成，文本中的词与停顿又要落在块边界内；全片段双向注意力要等整段完成才输出首帧，中途插入新指令也受限。块间因果化带来流式运行能力，同时带来音频块 28 或 29 个潜变量与视频 17 帧之间的非整数对应、跨块短语切分，以及音色随历史滑出缓存而漂移等问题。

随后是训练与推理的分布差。教师强制始终提供干净历史，推理则把模型刚生成的音视频块送入后续条件；前一个块的小误差会进入下一个块的输入，并在分钟级生成中累积。实时要求又把采样压到 4 步，步数减少会影响细节和同步。因此方法需要同时处理跨块因果性、语音韵律与音色、少步生成质量和自生成历史误差；扩散模型加速只是其中一环。

外部语音驱动数字人是另一条路线。LiveAvatar 等基线在评测中接收事先合成的驱动语音；YiMu v1 把语音作为与视频一起生成的输出，需要同时保证台词内容、音色和口型同步。本文评测范围限于分钟级脚本场景与定性编辑示例，无脚本开放对话和任意长时交互留待后续评测。

### 整体增量：块内双向、块间因果的联合音视频生成

#### 从双向基准模型到分块因果增量

保留自 MiniMax-H3 的部分包括参考图、文本与音色参考的多模态条件、1344 × 768、24 fps 输出格式，以及音视频联合去噪骨干；改动集中在把双向注意力改成块间因果生成。每个块含 17 帧视频和对应音频，视频侧对应 5 个潜变量帧，音频侧以每秒 40 个潜变量表示。原文将第 \(i\) 个音频边界放在 \(b_i=\mathrm{round}(40\cdot17i/24)\)，再把索引区间 \([b_{i-1},b_i)\) 分给第 \(i\) 个块，因此每块得到 28 或 29 个音频潜变量，逐块舍入误差由此消除。新增条件还包括每个块可变的文本指令和共享音色潜变量，使语音、动作和编辑可以随块更新，而外观与音色保持固定。

#### 一个 1 秒算例

取 0 秒到 1 秒的输出切片。按 24 fps 计算，这 1 秒含 24 帧，因每块 17 帧，切片跨第一个完整块和第二个块的前 7 帧。按原文边界规则，\(b_1=\mathrm{round}(28.333)=28\)，\(b_2=\mathrm{round}(56.667)=57\)；所以 1 秒内的 40 个音频潜变量位置中，前 28 个属于第一个块，余下 12 个落入完整含有 29 个位置的第二个块。以上均由原文公式直接算得。

跟踪张量时，参考图先形成固定词元集合 \(I\)，音色参考经音频变分自编码器得到固定潜变量 \(R\)，当前块文本为 \(T_i\)。训练窗口把若干指令、\(I\)、\(R\)、干净块 \(C_{1:n}\) 和加噪副本 \(N_{1:n}\) 拼在一起。推理时，当前块的 5 个视频潜变量帧与 28 或 29 个音频位置从高斯噪声起步，以 \(I\)、\(R\)、\(T_i\) 和过去块的缓存为条件做 4 步去噪，得到 \(C_i=(a_i,v_i)\)，再分别解码为视频帧和音频波形并写入缓存。原文给出了块与潜变量的时间对应；音频采样率、潜变量通道数、视频潜变量空间网格和文本词元长度等细节留待作者材料补充。

#### 训练掩码与时间方向

训练中的一个窗口含干净块 \(C_i\) 和加噪副本 \(N_i\)。对干净块查询，可见条件包括当前指令、\(I\)、\(R\) 以及不晚于自己的干净块；对加噪块查询，可见自身噪声副本和更早的干净块，自己的干净目标保持隐藏。参考只注意自身，指令只注意自身和 \(R\)，由此未来指令对先前块的影响被阻断；同一块内部的音频与视频词元可以自由互看。这样一次前向就能监督窗口内所有加噪块。

这里涉及两条时间方向。块序轴上，教师强制掩蔽未来块并并行处理窗口中所有块；推理则按块序号向后逐块生成。去噪轴上，无论教师轨迹还是学生采样，都从高斯噪声朝干净端点反推。少步蒸馏处理去噪轴的步数，长程展开处理块序轴的误差传递。

### 跨块语音上下文、固定音色与流式缓存

#### 文本窗口与共享音色条件

为稳定跨块韵律，当前块需要更宽的语言上下文。原文把词按时间戳分块，并用标点识别子句边界；对当前块目标词 \(S_i\)，构造滑动文本窗 \(W_i=L_i\Vert S_i\Vert F_i\)。其中 \(L_i\) 是当前词所在子句的近期历史，\(F_i\) 是下一块到第一个子句边界为止的前瞻，下一块静音时为空。模型看到完整窗口，并被明确要求只朗读 \(S_i\)。下方示意同时给出文本滑窗和跨块共享的音色条件。

![原论文 Figure 5：Text and voice conditioning for streaming speech generation.](/audio-research-portal/images/papers/2612.45409/figure-4-7ccbb328352a7974.png)

*论文图 4：滑动文本窗与共享音色条件：当前块只朗读目标词，音色潜变量跨块复用（原论文 Figure 5）。*

示意图左侧表明，当前块目标词与历史、前瞻分开标出；前瞻在逗号处结束，进入下一子句后历史从逗号之后开始，这样既能提前规划停顿与语调，朗读范围也限定在目标词。右侧表明，音色参考先经音频变分自编码器编码为 \(R\)，随后由多个内容不同的块共同读取；\(R\) 专用于提供音色条件，并保持固定。

这种设计把“语言上前后看多少” 和“当前实际说哪些词” 拆开。历史避免句首突兀，前瞻帮助安排跨块语调，而目标词限定保证播放时刻可控。它依赖文本在进入当前块时已经能提供下一块到标点为止的文字，因此形成带一块文本前瞻的流式条件。

#### 流式缓存与音色隔离

长序列中，较早生成的语音会逐渐移出模型的滑动注意窗口，单靠历史难以稳定音色。由于每个块都能读取同一个 \(R\)，而 \(R\) 只注意自身，模型可以复用 \(R\) 的缓存键和值，并让参考表示独立于已生成的语音历史。与此同时，未来指令和当前干净目标保持隔离，并行教师强制仍然有效。

这一组合界定了推理条件：每个新块需要参考图、固定音色潜变量、滑窗文本、当前目标词和过去音视频块的键值缓存；输出完成后，当前块追加到历史并参与后续条件。滑动缓存保留多少块在原文中只有定性描述，精确数值留待作者材料补充。

### 三阶段训练：教师强制、端点蒸馏与长程投影分布匹配

#### 数据筛选与 4 路时间标注

训练源池覆盖通用场景、日常活动、面部细节、音视频语音和双人对话，并加入合成的说话人片段；涉及视觉编辑时保留变化前后的素材。原始材料先按可见主体、连续镜头和清晰画面筛选，有语音的片段还检查说话人在画面内且唇动与音频吻合。下方流程图给出保留与剔除分支。

![原论文 Figure 2：Filtering clips with visual edits. Gray branches indicate discarded clips.](/audio-research-portal/images/papers/2612.45409/figure-2-b85cf99384b778c9.png)

*论文图 2：视频片段筛选分支：无语音样本绕过唇音检查并保留非言语动作（原论文 Figure 2）。*

该流程把无语音片段单独处理：检测到语音为空时绕过唇动同步和说话人检查，以保留倾听、静默手势等非言语动作；有语音则继续核对文本、人脸和说话人，乱码文本、额外人脸或额外说话人会使片段进入剔除分支。灰色分支均属于剔除项。

通过筛选的片段使用 4 路时间标注：描述记录首帧场景与背景声；状态由画面和自动语音识别时序划分，例如倾听、说话；动作只看画面；编辑也只看画面。状态、动作和编辑的区间边界相互独立并可重叠，例如说话人挥手时帽子颜色逐渐变化。这些时间对齐标注再转成每个块可读的指令，同时保留纯倾听或无声动作。

#### 两阶段教师强制与流匹配

因果适配分两步：先在通用视频上训练逐块自回归生成，再在带语音、动作和编辑时间标注的数字人数据上继续训练。两阶段沿用同一块表示、掩码和目标。对模态 \(m\in\{v,a\}\)，窗口共享一个噪声水平变量 \(u\sim U(0,1)\)，再以模态各自的偏移参数 \(s_m\) 计算 \(\sigma_m=s_mu/(1+(s_m-1)u)\)；\(u=0\) 与 \(u=1\) 分别给出 \(\sigma_m=0\) 与 1，而 \(s_m\) 改变中间噪声水平分布。随后形成 \(N_m=(1-\sigma_m)C_m+\sigma_m\epsilon_m\)，两个模态使用独立高斯噪声，模型回归目标速度 \(C_m-\epsilon_m\)。损失先在每个模态的所有加噪位置取均方误差，再把视频与音频损失相加；共享 \(u\) 使同一窗口中的声画噪声水平相关，而各自偏移保留不同的噪声调度。\(s_v\)、\(s_a\) 的具体值留待外部材料补充。

#### 少步端点蒸馏与冻结边界

端点蒸馏先用真实数据中的干净历史 \(C_1,\ldots,C_{i-1}\) 条件化教师，从高斯噪声出发求解教师的概率流常微分方程，并保存学生在少步时间点上的联合音画轨迹。学生在某个时间点看到含噪状态，学习直接预测同一教师轨迹的干净端点 \(x_0\)；窗口损失按模态把所有潜变量元素的平方误差相加后，再除以该模态潜变量元素总数 \(D_m\)。这一目标直接监督干净端点。

为减少少步采样的视觉细节损失，原文先把 Pika H3 Flex 的少步权重并入学生基础模型，再用教师强制阶段学到的适配器初始化，并在保持骨干冻结的条件下优化上述端点目标。该 4 步学生随后作为长程细化的起点。教师强制阶段基础骨干的完整冻结范围在原文中只有简略说明，蒸馏阶段的“骨干冻结、适配器更新” 则有明确描述。

#### 长程自生成与投影分布匹配

端点蒸馏仍以真实历史为条件，因此原文继续让学生生成连续音视频轨迹，再对不重叠的监督窗口计算损失。每个窗口的冻结教师和可训练辅助分数模型都拿到总结该窗口的文本、同一参考图和同一音色参考；窗口边界保留参考并断开近期块缓存的反向传播，使误差能沿生成历史传播，梯度只需覆盖当前窗口。每个窗口从 4 步调度中抽一个退出步并在块间共享；退出步之前的步骤用新噪声加噪预测的干净块，只对退出预测反传。辅助分数模型则在断梯度后的学生样本上按流匹配训练，学生更新时随机选择窗口。

设学生干净输出为 \(x\)，教师和辅助分数模型的干净估计分别为 \(x_T\) 与 \(x_C\)，令 \(d=x_C-x_T\)、\(r=x-x_C\)。原文先把 \(d\) 中沿 \(r\) 的分量除去：\(d_\perp=d-\frac{\langle d,r\rangle}{\langle r,r\rangle+10^{-8}}r\)，再按教师与学生的典型差缩放得到 \(g=d_\perp/\max(\mathrm{mean}(|x-x_T|),10^{-5})\)。学生被回归到停止梯度的 \(x-g\)。每个内积在一个窗口的单一模态上计算，音频包含两个立体声声道；投影和损失限定于生成内容，参考保持固定。两种模态分别裁剪均方误差后加权求和；裁剪阈值、模态权重和辅助分数模型学习率的具体数值留待作者材料补充。

### 50 个分钟级场景：自动指标领先与人评差距

评测使用 50 个约 60 秒的场景，其中 28 个中文脚本、22 个英文脚本；每个场景配一张 1344 × 768 参考图、一段音色参考和时间戳脚本，6 种方法各生成一个视频，共 300 个视频。脚本含 9 至 13 个片段；557 个片段中，185 个要求说话、143 个倾听、191 个身体动作、38 个同时说话和动作；全部脚本都有说话、倾听和动作，25 个场景还要求边说边做动作。各基线均按可用输入改编并对照原时间线评测；MiniMax-H3 与 YiMu v1 的输入、分辨率和帧率最接近，OmniForcing 与 TaoMate 只有文本输入，Duo v1 的条件限于参考图、场景描述与说话和等待提示，逐块动作描述和音色参考在该配置之外，LiveAvatar 则接收另行合成的驱动语音。由于结构、分辨率和每次采样输出帧数不同，端到端加速需另行测量，去噪步数本身只能作为配置项。

#### 自动指标及代理含义

美学得分从首个 60 秒均匀采 16 帧，用 LAION 美学预测器求均值再除以 10；LipSync 是 SyncNet 在 8、28、48 秒起的 4 秒有效窗口上给出的平均置信度；Desync 是 Synchformer 在开头和结尾附近估计的绝对音画偏移均值，越小越好；Align 与 Express 由 Qwen2.5-Omni-7B 在五点量表上打分。这些指标均为神经模型代理；人工主观评测见后文用户研究。

指令遵循由 gpt-6.2-sol 从脚本和参考图建立检查表，再用采样帧与带时间戳的转写结果评测全部 6 种方法；片段完成看每段结束前是否完成指定行为与状态。动作后稳定性检查动作窗口结束后最多 3 秒内的视觉伪影和非预期状态变化；长时保持比较视频最前 6 秒与后 60% 区间中的身份、布局和既有动作效果。

下表保留原文 50 场景定量比较的全部 6 行和 9 个指标；除 Desync 越低越好外，其余箭头向上表示越高越好。

| Method | Aesthetic Score ↑ | LipSync ↑ | Desync ↓ | Align ↑ | Express ↑ | Post-Action Stability ↑ | Long-Horizon Preservation ↑ | Segment Completion ↑ | Instruction Following ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OmniForcing | 0.4411 | 0.8431 | 0.976 | 2.62 | 3.80 | 36.25 | 26.60 | 33.76 | 26.38 |
| TaoMate | 0.5309 | 3.9306 | 0.106 | 4.96 | 4.00 | 60.00 | 93.89 | 55.30 | 50.65 |
| Duo v1 | 0.4637 | 3.7874 | 0.142 | 4.20 | 3.98 | 70.08 | 57.89 | 43.25 | 54.26 |
| LiveAvatar | 0.5200 | 3.3380 | 0.324 | 4.92 | 4.00 | 80.81 | 94.21 | 56.64 | 69.64 |
| MiniMax-H3 Ref2VA | 0.5172 | 4.8953 | 0.062 | 5.00 | 4.00 | 92.97 | 86.39 | 64.70 | 76.56 |
| YiMu v1 (Ours) | 0.5363 | 4.9944 | 0.014 | 5.00 | 4.00 | 94.67 | 94.87 | 65.54 | 78.98 |

在展示的 6 行中，YiMu v1 的美学得分 0.5363、LipSync 4.9944、Desync 0.014、动作后稳定性 94.67、长时保持 94.87、片段完成 65.54 和指令遵循 78.98 均处于同列最有利一侧；Align 为 5.00，与 MiniMax 并列，Express 为 4.00，与 TaoMate、LiveAvatar 和 MiniMax 并列，因此部分列由多行共同居首。与最直接可比的 MiniMax-H3 相比，指令遵循提高 2.42 分，片段完成 65.54 对 64.70，动作后稳定性 94.67 对 92.97，长时保持 94.87 对 86.39；LiveAvatar 的 94.21 是该列最接近的基线。

长时保持随场景而异：原文给出 YiMu v1 在 24 个场景胜、20 个平、6 个负。正文还报告 YiMu 的音频对齐为 93.63，高于 78.23，而 MiniMax-H3 的动作时间定位为 60.49，高于 46.17，说明台词遵循与动作起始时刻存在取舍。原文把 YiMu 与 MiniMax 的绝对音画偏移分别写成 14 ms 和 62 ms，表内同一行对应 0.014 与 0.062；表头只对 Desync 列给出聚合数值，其他行保持原值，正文仅对原文明确给出毫秒数的 YiMu 与 MiniMax 两行作单位解读。

#### 编辑示例与人工偏好

除脚本指标外，原文用定性示例展示添加深绿色围巾、移除折叠的黄色围巾、把上衣改成石板蓝、把玻璃球改成蓝色以及把夹克替换为黄色雨披。每个示例覆盖参考指令、完整画面及编辑前、过渡、结果和之后时刻，风格横跨写实与绘画等场景。

![原论文 Figure 14：Text-guided editing with YiMu v1 across visual styles.](/audio-research-portal/images/papers/2612.45409/figure-13-fa05bae8d805570c.png)

*论文图 13：写实与风格化场景中的加物、移除、改色和替换编辑示例（原论文 Figure 14）。*

这些选帧说明模型能在被要求的时间内改变对象存在性、颜色或类别，并在之后时刻保留部分编辑效果；这些画面属于挑选的示例，尚无编辑成功率、失败率或跨场景误差条。结论部分也承认，编辑过的对象或属性偶尔会恢复原状，因此长期编辑状态仍需另行量化。

人工评测沿用 50 个场景，分别与 5 个基线做两两比较。观看者同时看到参考图、带时间戳脚本和两段同步视频，界面高亮当前片段、隐藏模型名并随机分配左右；两段起始静音，但可分别打开声音。观看者按身份一致性、动作依从、运动自然度、画质和时稳定性选择更好的一段，也可判平局或跳过；每个组合的每次判断计一次。

![原论文 Figure 15：Pairwise preferences across 50 scenarios.](/audio-research-portal/images/papers/2612.45409/figure-14-ad688ed6bc24a05c.png)

*论文图 14：五种基线对比的总体偏好饼图：领先比例、平局与基线偏好（原论文 Figure 15）。*

相对 OmniForcing、TaoMate、Duo v1 和 LiveAvatar，YiMu 的偏好比例依次为 97.8%、95.8%、90.2% 和 80.4%；MiniMax-H3 最接近，YiMu 为 44.7%，MiniMax 为 27.7%，平局为 27.7%。图中 OmniForcing 与 TaoMate 只有偏好扇区数值标注，Duo v1 与 LiveAvatar 分别显示 2.4% 与 4.3% 的平局，图注说明四舍五入会使扇区合计略有出入。这些结果属于总体偏好，观看者人数、总判断次数、置信区间和标注者一致性尚无报告；44.7% 对 27.7% 的差异尚待显著性检验。

### 语音内容保真消融：4 步蒸馏与视觉提示细化的证据边界

语音内容评测使用 Qwen3-1.7B 生成的 100 条目标话语，覆盖教育、商务、旅行、产品问询、情绪交流等 10 个领域。生成语音先由 SenseVoice 转写，再与目标话语逐字对齐；同发音且同声调的字视为匹配。保真度定义为字符错误率的补数：\(F=100\left(1-\frac{N_{\mathrm{sub}}+N_{\mathrm{del}}+N_{\mathrm{ins}}}{N_{\mathrm{ref}}}\right)\)。其中三个计数分别是替换、删除、插入的字符数，\(N_{\mathrm{ref}}\) 是目标话语的总字符数，因此分母是参考字符总数，而不是片段数或错误总数。下表比较教师强制、4 步蒸馏并去掉视觉提示细化的版本，以及最终 YiMu v1；错误列按百分数给出，保真度也是百分数。

| Method | Denoising Steps | Substitution ↓ | Character Error Rates (%) Deletion ↓ | Insertion ↓ | Fidelity ↑ |
| --- | --- | --- | --- | --- | --- |
| Teacher forcing model | 50 | 0.73 | 0.28 | 0.37 | 98.62 |
| YiMu v1 w/o visual prompt refinement | 4 | 0.28 | 0.93 | 0.00 | 98.78 |
| YiMu v1 (Ours) | 4 | 0.16 | 0.37 | 0.08 | 99.39 |

表中教师强制模型用 50 步，保真度为 98.62%；去掉视觉提示细化的 4 步版本为 98.78%；最终 4 步 YiMu v1 为 99.39%。最终模型相对教师强制把替换从 0.73% 降到 0.16%、插入从 0.37% 降到 0.08%，删除从 0.28% 升到 0.37%，可见保真度提高来自替换与插入下降，同时删除略有上升。去掉视觉提示细化的版本删除率最高，为 0.93%，插入率为 0.00%；加入该细化后保真度从 98.78% 升到 99.39%，提高 0.61 个百分点，插入率从 0.00% 升到 0.08%。

对照边界方面，教师强制到最终模型同时改变了去噪步数、蒸馏目标、长程细化与视觉提示细化，因此两者差异属于整条训练流程的联合结果。最终模型与去掉视觉提示细化的版本同在 4 步下，可观察视觉提示细化开关带来的联合差异；原文只报告总体结果，视觉提示细化的具体模块、逐领域结果、方差或置信区间留待补充。评测样本为 100 条合成目标话语，文末关于更丰富语速和音色训练数据可改善多样说话人保真度的说法属于推测性解释，尚待消融验证。

### 部署与复现边界：实时可行性与尚未验证的条件

#### 实时部署怎样组织声画时序

实时会话中，用户先选参考图和音色参考；大语言模型根据输入问题与对话历史生成回复，Kokoro 在 CPU 上对每个完整回复运行一次，估计词时间并把词和停顿分配到连续的 17 帧块。YiMu v1 联合生成所选音色的语音及对应面部、身体动作；手势与编辑在块边界排程，可在说话时发生也可在静默时发生，实际说话区间播放音频。回合之间限制空闲动作的提前生成距离，使下一次回复能从上一已生成姿态开始。

每个 24 fps 块约 708 ms，块内做 4 步去噪，采样过程省略分类器无引导。扩散变换器使用 8 路 Ulysses 序列并行，文本编码器使用张量并行；查询、键、值投影融合，线性投影与设备间通信用 8 位浮点，注意力用 BF16 的 FlashAttention-3。视频帧跨设备并行解码，再与同一时间区间的音频样本配对；论文报告输出 1344 × 768、24 fps，首次输出时延记作 900 ms。RTF、吞吐、显存和硬件型号在原文中尚无报告，任意硬件上的实时表现需另行测量。

#### 结果边界与后续验证

作者指出，编辑过的物体或属性偶尔会回到原状态，并把跨连续编辑的一致性列为后续改进方向。现有定量实验覆盖 50 个约 60 秒的脚本场景，YiMu v1 固定随机种子 42，每个场景只生成一个视频；方差、置信区间与显著性检验留待后续。自动分数依赖 SyncNet、Synchformer、Qwen、LAION、gpt-6.2-sol 和 gemini 转写等外部模型，指标偏差会进入结论；人工研究只报告总体偏好比例，受众规模与一致性尚无报告。

音频侧还需补充独立的主观听测、音色相似度或说话人相似度结果；当前语音内容由 100 条合成目标话语的转写保真度衡量，音画同步由模型代理和偏好率间接支持。参考图与音色参考在推理池中按估计的年龄组和性别配对，该配对及参考条件本身的影响留待单独分析。镜头控制和动作条件世界模型列为未来工作，属于后续能力。

#### 代码、权重与可复现缺口

作者代码仓库和 YiMu-v1 模型权重当前可访问，可见 README 覆盖安装与推理，完整性标为部分；代码、权重公开与任意环境下直接运行完整系统属于不同层面的验证。现有材料可以检查安装与推理路径；训练代码、数据、完整部署流程和实时指标所需硬件条件的公开范围，仍待进一步核实。

复现所需信息还包括：GPU 或其他加速卡型号与数量、训练步数和时长、学生与辅助分数模型的学习率、两模态时间偏移参数、损失权重与裁剪阈值、滑动缓存长度、音频波形采样率与潜变量维度，以及用户研究的人数和统计不确定性。补齐这些信息后，才便于从论文结果推演任意硬件上的速度、音频保真与长期编辑一致性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频潜变量速率为 40 个/秒，每个 17 帧视频块对应 28 或 29 个音频潜变量；视频为 1344 × 768、24 fps，块长约 708 ms。音频 VAE 与波形的采样率、码率和潜变量通道数原文未披露；投影公式明确纳入两个立体声声道。4 步去噪，不做分类器无引导，TTFT 为 900 ms，RTF 原文未报告。
- **训练与评测数据**：使用通用视频和数字人视频，来源包括 SMD、UltraVideo、VidGen-1M、OpenHumanVid、HDTF、VFHQ、AVSpeech、TalkVid、RealTalk、Seamless Interaction，并补充合成的说话人数码片段；每段含描述、状态、动作、编辑四类时间标注。总小时数、片段数和划分原文未披露；评测为 50 个约 60 秒场景，含 28 个中文和 22 个英文脚本。
- **算力与训练耗时**：训练使用 BF16 与 8 路序列并行，具体 GPU/TPU 型号、数量、训练步数与耗时原文未披露。推理使用 8 路 Ulysses 序列并行、文本编码器张量并行、8 位浮点（FP8）线性投影与设备间通信以及 BF16 的 FlashAttention-3；具体硬件型号与显存未披露。
- **核心超参数与配置**：使用 AdamW，一阶、二阶动量系数为 0 和 0.9；学生与辅助分数模型分别设置固定学习率，但数值未披露。二者的 LoRA 秩与缩放系数均为 384，作用于注意力查询、键、值、输出投影以及逐位置前馈的输入、输出投影。教师强制先训练通用视频、再训练数字人两阶段；每块 17 帧、1344 × 768、24 fps；推理为 4 步，时间偏移参数、损失权重和裁剪阈值未披露；评测随机种子为 42，不使用 EMA。
- **推理速度与部署开销**：每个约 708 ms 的视频块执行 4 步随机去噪，不做分类器无引导；输出 1344 × 768、24 fps，TTFT 为 900 ms，每段 50 秒级评测脚本生成 85 块、共 1,445 帧。RTF、吞吐、参数量与单块显存原文未披露。
- **开源产物与协议状态**：作者代码仓库 <https://github.com/YiMu-VidGen/YiMu> 与模型权重 <https://huggingface.co/YiMu-VidGen/YiMu-v1> 当前可访问；可见文档覆盖安装与推理，完整性标为部分。训练代码、训练数据和完整部署说明是否公开原文未明确。MiniMax-H3 链接属于第三方骨干模型，不代表 YiMu 作者资源。
- **附录与补充材料要点**：所给材料未见附录；正文实现细节给出优化器、LoRA、并行与推理配置，未给硬件规模、学习率数值、音频采样率和训练时长。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.45409v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在同一 50 场景、1344×768 与 24 fps 设置下，YiMu v1 的美学 0.5363、LipSync 4.9944、Desync 0.014、长时程保持 94.87 和 Instruction Following 78.98 均为表内最优或相对 MiniMax-H3 更优。

- 核心优势：给出严格历史注意力掩码、28 或 29 个音频潜变量的取整边界、两阶段教师强迫、ODE 蒸馏与长轨迹 PDMD 的完整联动机制，避免当前块泄漏且设计自洽。

- 核心优势：GitHub 仓库检出 123 个代码与数据文件并含 Apache-2.0 许可，Hugging Face 检出.safetensors 权重，核心代码和模型产物均实际可达。

- 主要短板：Temporal Grounding 为 YiMu v1 的 46.17 而 MiniMax-H3 为 60.49，该项明确落后；虽多项主指标胜出，仍不得宣称全指标领先。

- 主要短板：流式实时声明仅给出 17 帧分块、约 900 ms 首块时延和并行低精度配置，未报告测试硬件型号与数量、持续吞吐或完整语言模型—Kokoro—渲染链路时延，只能按 claim_only 处理。

- 主要短板：ODE、PDMD 及因果架构对视觉质量、动作稳定性和编辑持久性的独立贡献未逐项消融，基线输入、分辨率与步数差异显著，且评测无置信区间、评分器校准或用户研究样本量。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
