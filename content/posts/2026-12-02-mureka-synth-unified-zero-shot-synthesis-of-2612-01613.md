---
title: "Mureka-Synth: Unified Zero-Shot Synthesis of Singing Voices and Instruments"
date: 2026-12-02
draft: false
tags: [歌唱生成, 流匹配, 知识蒸馏]
categories: [论文速递]
description: "Mureka-Synth 用同一 1B 参数双模式模型统一歌声与单音乐器零样本合成，以四槽位身份集合、变分自编码器与生成器联合微调及残差正交两步蒸馏，在 92 首双语歌曲与 60 个未见乐器片段盲听中超越开源专家与商用声库，并以约 11.9 倍加速保持客观质量，但音高、部分语种与起音仍存在明确代价与未验证边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01613"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一零样本歌声与乐器合成：双模式主干与三阶段训练"
paper_digest_original_title: "Mureka-Synth: Unified Zero-Shot Synthesis of Singing Voices and Instruments"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01613v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01613v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01613v1.pdf"
paper_digest_primary_task: "歌唱生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.singing","label":"歌唱生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "Mureka-Synth 用同一 1B 参数双模式模型统一歌声与单音乐器零样本合成，以四槽位身份集合、变分自编码器与生成器联合微调及残差正交两步蒸馏，在 92 首双语歌曲与 60 个未见乐器片段盲听中超越开源专家与商用声库，并以约 11.9 倍加速保持客观质量，但音高、部分语种与起音仍存在明确代价与未验证边界。"
paper_digest_reader_sections: [{"heading":"歌声与乐器为何难以共用一个零样本合成器","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一主干如何切换两种音高控制并走完一秒信号流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四槽位集合为何比单向量更能保留跨音区身份","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段如何练出高保真与两步速度","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双语长歌与未见乐器盲听给出何种主证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"客观指标诊断与两步蒸馏的速度质量权衡","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证边界与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yijin Xing"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jianyi Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Changhao Jiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Heyang Xue"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fuqiang Jiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hangyu Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yi Peng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Bo Zhu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jiuxin Lin"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Weiya You"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tianfan Xu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yixiao Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haolin Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dehu Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yu Han"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Weilin Zhou"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jing Dai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yu-Hua Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hanyu Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tong Feng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xi Cheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qi Cui"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yinliang Qiu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jianyu Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jiahao Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chao Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhenyuan Guo"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Liuwei Wei"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shuai Yuan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chien-Hung Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Max W. Y. Lam"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guibin Chen"},{"affiliations":["Mureka AI"],"name":"Yahui Zhou"}]
paper_digest_abstract_sha256: "dfa836bc9b7a4d038e2f17395e266a80f539a6897ff73c0bb7dbfd189db82393"
paper_digest_sidecars: {"citation.bib":{"sha256":"a8984a2331132abf57f9ad149e433e5cbfb9a89b1f1e75fe110eb7ea00cf430a","url":"/audio-research-portal/client/papers/2026-12-02/2612-01613/citation.bib"},"citation.json":{"sha256":"6c919dfcc2ad64340708283475c41f00ffb18f13a1bdb93a85dce293a8b7057b","url":"/audio-research-portal/client/papers/2026-12-02/2612-01613/citation.json"},"citation.ris":{"sha256":"afb655728ffb236310d8036c625852d90481f2134504eae22091b0a700921d85","url":"/audio-research-portal/client/papers/2026-12-02/2612-01613/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"542263c16bb0dbfdf3693fa170b5c6f7daf5f9e77c3dc6731199dfdac2cde935","url":"/audio-research-portal/client/papers/2026-12-02/2612-01613/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "fe08ee077cf6c6d5ffba135d7c20ab510e798b7731e506b225f4dd7da5a32f54"
paper_digest_api_reader_plan_sha256: "6015a1d8010500f5603f3d117a86a9d294b63a60210ae3716688a900748bce35"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "53056ccf5fa01b2602eb457ed28ac4c634bc22d2b360afd62de90fdfdfccd043"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "1743d47e4dfbbb87d9f0b1b4fd93ae49364742e0f329ebd17b272d52f13a3fee"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8f6640e1abc0ad757366ef2f6a0c8ad84018042923451c9361eeeb60859def92"
paper_digest_api_reader_author_count: 33
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3ac01c629bc842a72841c8594f1555feee4030271aa78d4fce47ed8f27a4c8c7"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 统一零样本歌声与乐器合成：双模式主干与三阶段训练

> 英文题目：*[Mureka-Synth: Unified Zero-Shot Synthesis of Singing Voices and Instruments](https://arxiv.org/abs/2612.01613v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [歌唱生成](/audio-research-portal/papers/?concept=task.singing)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 8.1/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Yijin Xing：机构信息未能在本次解析中与作者逐人可靠绑定
- Jianyi Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Changhao Jiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Heyang Xue：机构信息未能在本次解析中与作者逐人可靠绑定
- Fuqiang Jiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Hangyu Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yi Peng：机构信息未能在本次解析中与作者逐人可靠绑定
- Bo Zhu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jiuxin Lin：机构信息未能在本次解析中与作者逐人可靠绑定
- Weiya You：机构信息未能在本次解析中与作者逐人可靠绑定
- Tianfan Xu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yixiao Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Haolin Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Dehu Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Yu Han：机构信息未能在本次解析中与作者逐人可靠绑定
- Weilin Zhou：机构信息未能在本次解析中与作者逐人可靠绑定
- Jing Dai：机构信息未能在本次解析中与作者逐人可靠绑定
- Yu-Hua Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Hanyu Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Tong Feng：机构信息未能在本次解析中与作者逐人可靠绑定
- Xi Cheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Qi Cui：机构信息未能在本次解析中与作者逐人可靠绑定
- Yinliang Qiu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jianyu Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Jiahao Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Chao Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhenyuan Guo：机构信息未能在本次解析中与作者逐人可靠绑定
- Liuwei Wei：机构信息未能在本次解析中与作者逐人可靠绑定
- Shuai Yuan：机构信息未能在本次解析中与作者逐人可靠绑定
- Chien-Hung Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Max W. Y. Lam：机构信息未能在本次解析中与作者逐人可靠绑定
- Guibin Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Yahui Zhou：Mureka AI

## 📌 核心摘要

**问题与瓶颈：** 输入为离散 MIDI 音符或连续基频轮廓加歌词音素序列与短参考音频，输出为 44.1 kHz 单声道单轨波形，要求既严格跟随乐谱音高与时值，又从跨音区短提示中克隆音色与表现力。现有路线按歌声与独奏乐器分建单域零样本管线，混合数据反而损伤自然度；单向量说话人嵌入对胸声、混声与头声取平均，在目标音超出参考音域时身份线索丢失；重建优化的变分自编码器潜空间曲率高，冻结编解码器只调生成器会迫使轨迹补偿先验失配，损伤音高跟踪与可懂度；20 步至 32 步采样配合无分类器引导需 40 次至 64 次主干评估，朴素少步蒸馏则因样本残差漂移模糊高频谐波与拨弦瞬态。

**核心思路与方法架构：** 与最接近的单域零样本基线相比，增量在于同一 1B 参数扩散变换器与复数短时傅里叶变换变分自编码器共享声学潜空间与基频接口，并可在 MIDI 与连续基频两种音高模式间直接切换。以 1 秒 44.1 kHz 输入为例，内容前端将音高与音素编码为 384 维内容张量，参考音频经编码器形成 64 通道潜前缀，冻结的 SingerDINO 编码器输出 K = 4 个 192 维无序单位槽向量并投影至主干维度，主干在 43.0664 帧 / 秒潜帧率下积分条件流并输出 64 通道声学潜变量，再经解码器重建波形，MIDI 模式还联立预测相对标称音高的连续音高残差。两遍表演迁移复用同一权重，先由表演参考预测任意乐谱的基频轮廓，再由音色参考在连续基频模式下渲染；乐器时音素置零并屏蔽声槽。训练分三阶段推进，推理为离线整句生成，蒸馏学生仅需 2 次条件评估。

**关键实验与核心代价：** 在 92 首中英双语完整歌曲盲听中，Mureka-Synth 以 4.05 分音色相似平均意见分、4.21 分音频质量与 4.14 分总体听感高于 SoulX-Singer 的 3.17 分、3.54 分与 3.45 分，音频质量与总体听感亦高于 ACE Studio 的 4.02 分与 3.97 分，本文英语词错率 5.51 % 与普通话音节错率 1.74 %；在 60 个未见单声部乐器片段盲听中以 4.39 分、4.35 分与 4.29 分高于 TokenSynth 的 3.23 分、3.52 分与 3.47 分及 LiveSynth 的 2.99 分、3.23 分与 3.29 分，音色一致 100.0 %，481 首 NSynth 旋律目标相似度 0.8569。两步蒸馏学生在 2 065 个配对人声片段上将单卡汇聚实时率 MIDI 从 0.3344 变为 0.0282，连续基频模式从 0.3339 变为 0.0275，在 30 秒片段上达 0.0097，同时预测歌唱质量从 4.2431 变为 4.3152，连续基频控制平均绝对误差从 29.28 音分变为 23.86 音分，常规 MIDI 日语 kana 字符错率从 21.71 % 变为 13.65 %，跨模态语音转歌声经音高量化与整数移调后普通话音节错率从 38.80 % 变为 4.81 %。主导收益来自联合潜微调与残差正交投影，附录对照多为单次点估计，延长蒸馏与降低潜梯度系数会改善部分谱误差却损伤音高与说话人相似度，吉他独奏起音与部分英语可懂度仍落后于教师或 AnyFlow 对照；蒸馏、日语与跨模态迁移未设人工盲听，仅以自动指标评估。

**适用边界与深读导览：** 结论成立前提为单声部 MIDI 或基频加音素输入、短参考零样本克隆与离线整句渲染，未覆盖复音、多轨混音、实时流式首包时延与长音频依赖，训练与评测划分及语料规模为私有，仅 NSynth、Slakh2100、GuitarSet 等公开器乐与重标注评测可直接复现。演示页提供 194 个跨 14 项任务的试样例，可对照乐器转歌声与哼唱转乐器现象理解共享基频接口的作用边界。欲究流匹配先验与熵项等权证明可查第 3.3 节命题，欲复核槽数选择与蒸馏对照可查第 5.2 节、第 5.4 节与第 15 节附录。

## 🔗 开源与复现资源

- 论文所列链接：<https://mureka-synth.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 歌声与乐器为何难以共用一个零样本合成器

面向制作的音轨合成与开放式提示词生成存在不同目标。前者要求演唱与独奏严格跟随指定乐谱的音高与时值，同时复刻指定演唱者或乐器的音色与表现，后者只给出文本或歌词等粗略提示。实际工作流程很少完全依赖钢琴卷帘手工输入，音乐人更希望直接弹奏一段单音旋律得到歌声，或哼唱一段动机得到乐器音轨，并在同一模型内完成语音到歌声与音色转换。已有方案把歌声与乐器拆成互不兼容的单域结构，难以支撑这类跨域工作流。

论文把单条音乐音轨的生成形式化为给定乐谱、歌词与参考音频时的条件波形分布。目标波形为 44.1 kHz 单声道信号，长度为 Lwav 个采样点。乐谱为离散 MIDI 音符或连续 F0 轮廓，歌词为音素序列，非声乐乐器时记为空集。参考音频为短时目标身份录音，参数向量区分潜在流生成器与波形解码器。零样本定义为参考身份未参与训练且推理时不更新参数，歌声还要求歌曲与录音均未见且参考与目标来自不同录音，乐器则要求乐器实例与 MIDI 乐谱均未见。

\[\mathbf{x}\sim p_{\bm{\theta},\bm{\psi}}(\mathbf{x}\mid\mathbf{s},\mathbf{l},\mathbf{r}),\]

该分布的统计直觉是把可控的乐谱内容与待克隆的身份解耦。乐谱与歌词决定唱什么与何时唱，参考音频决定听起来像谁，模型需在同一声学潜空间内同时保留两者。当参考长度趋于零或身份在训练中出现时，问题退化为无提示或闭集重建，不再考验零样本泛化。当歌词为空集时，音素分支关闭，模型必须仅靠音高时值与音色完成乐器渲染。分布的采样结果直接驱动潜变量流积分与复数频谱解码，音高偏离或歌词错误会在此后所有客观指标中显现。

统一两域需要同时解决 4 个耦合难题。歌声与乐器共享音高时值结构但发音机制不同，单一主干易出现跨域干扰，且演唱方式与音色身份需要解耦。歌手的频谱包络随胸声、混声与头声等音区显著漂移，把变长参考压缩为单个池化向量会在目标超出参考音域时丢失身份。标准流程冻结重建训练的变分自编码器，只微调生成器会使轨迹过度特化，损害音高跟踪与歌词可懂度。20 步至 32 步采样配合无分类器引导需要 40 次至 64 次主干评估，朴素少步蒸馏则因逐样本残差漂移而模糊高频谐波与拨弦瞬态。

### 同一主干如何切换两种音高控制并走完一秒信号流

Mureka-Synth 用一套参数同时渲染歌声与单音乐器，核心是 1B 参数 DiT 生成器与复数短时傅里叶变换变分自编码器共享同一声学潜空间与 F0 接口。内容前端把音高时值与音素映射为 384 维内容张量，参考音频经编码器形成上下文潜前缀，K = 4 个 SingerDINO 声乐槽位提供与顺序无关的身份表示，乐器时屏蔽关闭。MIDI 模式输入离散音符加音素并联合预测标称音高附近的连续残差，F0 模式输入连续轮廓加音素，直接决定演唱或演奏的细粒度走向。

为看清张量如何流动，取 1 秒 44.1 kHz 单声道输入为例。按 1,024 点跳长计算，帧率约为 43.07 帧每秒，1 秒对应约 43 帧目标潜变量。每帧含 64 个声学通道与 64 个辅助音高残差通道，F0 模式下后者置零。下图展示了条件、共享模块、输出与 4 种工作流的完整装配，阅读时可先沿箭头确认主路径，再看双分支汇合与两遍传输虚线。

[![原论文 Figure 1：Mureka-Synth: one 1B DiT, two switchable pitch modes, and unified cross-domain synthesis workflows.](https://arxiv.org/html/2612.01613v1/overview.svg)](https://arxiv.org/html/2612.01613v1/overview.svg)

*论文图 1：统一双模式主干与四种工作流示意，条件经共享模块生成潜变量与波形（原论文 Figure 1）。*

图中上方从左至右依次为条件区、一个 DiT 两种模式区与输出区。左侧条件区列出 MIDI 音符加音素或 F0 轮廓加音素的内容输入，以及区分音色与表现的参考音频。中间共享 DiT 模块标注共享参数，内含条件流匹配输入、训练期条件丢弃与多层 DiT 模块，并分出流匹配头输出声学潜变量与仅 MIDI 模式的 F0 残差头。右侧输出区经变分自编码器解码器得到单音轨波形与 F0 轮廓。下方 4 种工作流并列为歌声克隆、表现迁移、乐器克隆与跨域 F0，虚线注明第一遍 F0 轮廓即第二遍内容。

两遍表现迁移先在 MIDI 模式下用表现参考预测 F0 轮廓，再在 F0 模式下用该轮廓与另一音色参考渲染同一权重下的最终波形，只传递音高、颤音、滑音与过渡，不传递气息与力度。共享 F0 接口使乐器到歌声、歌声或哼唱到乐器、乐器音色转换、语音到歌声、歌声到语音与语音转换在同一模型内实现。44.1 kHz 下 65,536 点对应约 1.49 秒解码裁剪，推理采用 20 步均匀欧拉积分与无分类器引导，蒸馏后压缩为 2 步条件评估。

### 四槽位集合为何比单向量更能保留跨音区身份

SingerDINO 把变长声乐音频映射为无序集合而非单个池化向量。80 通道对数梅尔滤波器组经说话人卷积网络、线性投影加正弦位置编码与多层变换器，再经竞争性槽注意力在 K 个可学习槽位间分配帧权重，输出单位向量槽矩阵与归一化均值。训练采用跨录音全局视图维持每位歌手的共享锚点，匈牙利分配对齐教师槽集与锚点，学生全局与局部视图同时匹配锚点并对齐原型分布，另加集合角间隔、难挖掘集合三元组、槽多样性与分配正则等目标。

集合相似度的计算目标是在排列不变意义下比较两组槽向量。记两组各含 K 个单位向量的槽集为待比对象，置换群中的排列决定配对方式，内积表示槽间余弦相似。最优排列使配对内积和最大，集合分数为最优配对下的平均内积。该设计避免把胸声与头声等不同音区平均为单一均值，保留多寄存器结构。

\[\pi^{*}=\pi^{*}(\mathbf{U},\mathbf{V})=\argmax_{\pi\in\mathfrak{S}_{K}}\sum_{k=1}^{K}\mathbf{u}_{k}^{\top}\mathbf{v}_{\pi(k)},\qquad s(\mathbf{U},\mathbf{V})=\frac{1}{K}\sum_{k=1}^{K}\mathbf{u}_{k}^{\top}\mathbf{v}_{\pi^{*}(k)}.\]

其物理直觉是允许不同槽位分别承载不同音区或发声方式的包络特征，评分时按最相似配对求平均而非强制对齐固定顺序。当 K = 1 时退化为单向量池化，跨音区目标超出参考音域时误差显著增大。当 K 增大至 16 时，已见歌手记忆继续提升而未见歌手检索回落，表明容量过大转向记忆。集合分数直接驱动等错误率与召回率评估，并作为条件与声学前缀共同影响目标录音相似度与严格跨音区相似度。

在 200 个未见身份与 2,000 条查询的部分片段条件下，K = 4 集合匹配把等错误率从池化读出的 3.50% 降至 3.25%，召回率从 58.25% 升至 60.30%，全录音条件下达 74.15%。扩大至 K = 16 时未见部分配对召回回落至 58.25%，而 K = 8 因增益扰动与早期快照难以直接比较。合成侧在冻结声乐模型上，叠加槽位使严格跨音区目标相似度从 0.468 升至 0.489，3 秒短提示下从 0.450 升至 0.470。短提示与 120 秒循环提示的相似度差异小于 0.0012，推理无需刻意补长。

### 三阶段如何练出高保真与两步速度

#### 预训练分工与联合微调目标

第零阶段训练复数频谱变分自编码器，共 23,662,146 个参数，其中编码器 6,818,816 个参数，解码器 16,843,330 个参数，处理 44.1 kHz 单声道音频，跳长 1,024 点，帧率约为 43.07 帧每秒，潜变量为 64 个声学通道。损失含七尺度人耳 A 计权多分辨率频谱重建、对角高斯相对熵正则与五尺度最小二乘生成对抗鉴别。第一阶段冻结该变分自编码器与声乐槽位编码器，在歌声、语音与独奏组成的多域语料上从零训练 1B 参数 DiT，歌声与乐器各按 50% 概率在两种模式间切换，语音只用 F0 模式，同歌手不同录音在 120 秒窗口内配对以分离身份与乐句。

三阶段流程图把预训练、联合微调与蒸馏的输入输出与冻结边界画在同一张图上。阅读时先看左侧多域语料与冻结编码器，再看中间直通缩放与等权重项，最后看右侧两步学生与双重价值评估结构。下图为官方三阶段示意，箭头表示参数继承与数据复用关系。

[![原论文 Figure 2：Three-stage training pipeline of Mureka-Synth.](https://arxiv.org/html/2612.01613v1/training.svg)](https://arxiv.org/html/2612.01613v1/training.svg)

*论文图 2：三阶段训练流程：预训练、联合微调与两步蒸馏的参数继承关系（原论文 Figure 2）。*

图中左侧第一阶段在冻结复数频谱变分自编码器与 K = 4 声乐槽位上预训练双模式 DiT，输出预训练主干与第零阶段变分自编码器。中间第二阶段用 γ = 0.3 的直通缩放共适应变分自编码器与主干，强调声学流匹配与后验熵梯度等权重，最终得到 20 步统一模型。右侧第三阶段把 20 步教师压缩为 2 步学生，含在线引导桥与潜变量及波形双重价值评估。为控制编码器更新，目标潜变量经直通梯度乘子输入流动损失，前向保持恒等，反向按 γ 缩放，参考前缀则停止梯度。

\[\tilde{\mathbf{z}}_{\gamma}=\gamma\,\mathbf{z}+(1-\gamma)\operatorname{sg}(\mathbf{z}),\]

#### 残差正交投影与双重监督

该缩放的统计直觉是让解码器仍能获得未衰减的光谱与对抗梯度，同时避免编码器为迎合流匹配而把后验方差压至零。当 γ = 1 时全量梯度直达编码器，易导致方差坍缩与训练不稳。当 γ 趋于零时编码器几乎冻结，退化为冻结变分自编码器微调。在固定参数的瞬时梯度下，直接对主干的偏导不受 γ 影响，但编码器演化会改变潜分布从而间接影响轨迹。联合目标进一步把声学流匹配、音高残差、后验熵与弱高斯锚定及波形监督组合为统一先验与生成器损失，模式权重按 MIDI 与 F0 切换。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{prior}}(\bm{\theta},\bm{\phi}) \displaystyle=\frac{1}{N_{\mathrm{tgt}}}\sum_{f\in\mathcal{T}_{\mathrm{tgt}}}\left[\frac{\ell_{z}(f)+\rho\,\ell_{F_{0}}(f)-\gamma\,\bar{h}_{\bm{\phi}}(f)}{1+\rho}+\beta_{\mathrm{KL}}\,\bar{d}_{\mathrm{KL}}(f)\right], \\ \displaystyle\mathcal{L}_{\mathrm{JLFT}}(\bm{\theta},\bm{\phi},\bm{\psi}) \displaystyle=\mathcal{L}_{\mathrm{prior}}(\bm{\theta},\bm{\phi})+\lambda_{\mathrm{STFT}}\mathcal{L}_{\mathrm{MRSTFT}}(\bm{\phi},\bm{\psi})+\lambda_{\mathrm{adv}}\mathcal{L}_{\mathrm{adv}}(\bm{\phi},\bm{\psi})+\lambda_{\mathrm{fm}}\mathcal{L}_{\mathrm{feat}}(\bm{\phi},\bm{\psi}). \end{aligned}\]

先验项按 1 + ρ 归一化，使 MIDI 模式 ρ = 0.5 与 F0 模式 ρ = 0 时声学流匹配与负后验熵在编码器梯度中保持 1 比 1 显式权重，弱相对熵锚定系数为 4.096 × 10 - 3，波形侧权重分别为 5.0、0.5 与 0.2。当 ρ = 0 时音高分支关闭，连续 F0 完全由外部轮廓决定。当熵项缺失时潜变量趋于确定性，条件流曲率升高。第三阶段在此基础上用投影分布匹配把教师与价值评估差异投影至逐样本残差正交方向，配合在线引导桥与潜变量及复数频谱波形双重价值评估，将 20 步 40 次调用压缩为 2 步 2 次调用。

### 双语长歌与未见乐器盲听给出何种主证据

#### 评测协议与公平性前提

评测用盲听作为主要感知证据，配以音高、音色、频谱、起音与语音识别等客观指标。歌声侧为 92 首完整双语歌曲，含 25 首普通话、59 首英语与 8 首中英混合，共 736 组配对评分，由 24 位训练有素的听众按 5 分制评价音色相似度、音频质量与整体听感，每位听众独立评价全部系统。乐器侧为 60 个未见单音片段，来自 NSynth 旋律与 Slakh2100 及 GuitarSet 真实乐句，共 360 组配对评分，由 13 位听众评价。客观侧统一在 44.1 kHz 单声道下提取基频，以 WavLM 与 ERes2NetV2 度量音色余弦，以 CLAP、MERT 与 PANNs 度量乐器相似度。人类未覆盖的日语、语音到歌声、两遍控制与蒸馏模型只用神经代理预测，不与盲听等同。

#### 双语歌声与未见乐器的盲听

下表为 92 首零样本双语歌声的盲听平均意见分，比较对象含开源零样本专家 SoulX-Singer 与 YingMusic-Singer，以及需 30 分钟至 100 分钟专用录音的商用非零样本 ACE Studio。表中 New A 表示基于声库的 ACE Studio 不适用参考克隆类指标。阅读时注意音色、质量与整体三列方向均为越高越好，重点看统一模型是否同时超越开源专家与商用声库。

| System | Timbre Sim. MOS ↑ | Audio Quality MOS ↑ | Overall Listening MOS ↑ |
| --- | --- | --- | --- |
| ACE Studio [1] (non-zero-shot) | New A | 4.02 | 3.97 |
| YingMusic-Singer [76] | 2.12 | 3.03 | 2.95 |
| SoulX-Singer [48] | 3.17 | 3.54 | 3.45 |
| Mureka-Synth | 4.05 | 4.21 | 4.14 |

表中 Mureka-Synth 以 4.05 分音色相似度、4.21 分音频质量与 4.14 分整体听感领先，SoulX-Singer 为 3.17 分、3.54 分与 3.45 分，YingMusic-Singer 为 2.12 分、3.03 分与 2.95 分，ACE Studio 音频质量 4.02 分与整体 3.97 分仍低于统一模型。分类占比进一步显示 79.3% 歌曲自然度达标，89.1% 音色一致性达标，51.1% 严格 MIDI 贴合。下表转向未见乐器的盲听，基线为自回归编解码 TokenSynth 与流式 LiveSynth，同样按三维平均意见分比较。

| System | Timbre Sim. MOS ↑ | Audio Quality MOS ↑ | Overall Listening MOS ↑ |
| --- | --- | --- | --- |
| TokenSynth [25] | 3.23 | 3.52 | 3.47 |
| LiveSynth [26] | 2.99 | 3.23 | 3.29 |
| Mureka-Synth | 4.39 | 4.35 | 4.29 |

乐器盲听中 Mureka-Synth 以 4.39 分、4.35 分与 4.29 分全面高于 TokenSynth 的 3.23 分、3.52 分与 3.47 分，以及 LiveSynth 的 2.99 分、3.23 分与 3.29 分。70.0% 片段音色好评率、81.7% 演奏自然度与 100.0% 音色一致性同样领先。下图为 92 首歌声的分类占比柱状图，横轴为 4 个评价维度，纵轴为听众占比，颜色区分 4 个系统，可对照上表数值理解分布形态。

[![原论文 Figure 4：Categorical human listening rating shares on the 92-song bilingual SVS benchmark (24 listeners).](https://arxiv.org/html/2612.01613v1/svs_subjective.svg)](https://arxiv.org/html/2612.01613v1/svs_subjective.svg)

*论文图 4：92 首双语歌声分类占比柱状图，四系统在自然度与一致性上排序分明（原论文 Figure 4）。*

像素中蓝色柱代表 Mureka-Synth，在歌声自然度、音色一致性与严格 MIDI 贴合 3 组最高，分别为 79.3%、89.1% 与 51.1%，对应 ACE Studio 为 58.7%、73.9% 与 46.7%。第四组完整准确歌词中黄色柱 ACE Studio 以 88.0% 高于蓝色柱 83.7%，构成唯一例外，不可表述为全面最高。全部听测为单人评价全部系统，无多人同题重叠以估计评分者间方差，且除检索外均为单次运行点估计。乐器侧 60 个片段的分类占比同样显示统一模型在好评率、自然度、一致性、MIDI 贴合与节奏完整性上领先。

### 客观指标诊断与两步蒸馏的速度质量权衡

下表为同一 92 首歌声在 MIDI 乐谱模式下的客观说话人相似度、音高贴合与歌词可懂度。WavLM 与 ERes2NetV2 余弦越高越好，50 音分内原始音高准确率越高越好，音符中心平均绝对误差、普通话音节错误率与英语词错误率越低越好。ACE Studio 的参考克隆类单元格记为 New A，YingMusic-Singer 音高大幅偏离可作为失效案例对照。

| System | WavLM ↑ | ERes2 ↑ | RPA50 (%) ↑ | Note MAE (c) ↓ | Zh SER (%) ↓ | En WER (%) ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| ACE Studio [1] | New A | New A | 73.30 | 12.47 | 2.53 | 8.80 |
| YingMusic-Singer [76] | 0.8602 | 0.5098 | 3.43 | 565.04 | 8.72 | 22.01 |
| SoulX-Singer [48] | 0.9276 | 0.7827 | 65.72 | 18.40 | 1.98 | 7.36 |
| Mureka-Synth | 0.9332 | 0.8118 | 65.93 | 25.35 | 1.74 | 5.51 |

表中 Mureka-Synth 的 WavLM 为 0.9332，ERes2 为 0.8118，普通话音节错误率为 1.74%，英语词错误率为 5.51%，四项均为参评模型中最优。音高侧 ACE Studio 以 73.30% 原始准确率与 12.47 音分音符误差领先，Mureka-Synth 为 65.93% 与 25.35 音分，SoulX-Singer 为 65.72% 与 18.40 音分，表明统一模型用轻微音高代价换取音色与可懂度优势。下表为 3 组未见乐器的客观均值，含作为参考上界的真实录音行，MSS 距离越低越好，CLAP、MERT、PANNs 余弦与起音 F1 越高越好。

| Benchmark | System | CLAP ↑ | MERT ↑ | PANNs ↑ | MSS ↓ | Onset F1 ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| NSynth Melodies [13] (n=481) | Ground truth | 1.0000 | 1.0000 | 0.8688 | 0.0000 | 0.5864 |
| NSynth Melodies [13] (n=481) | TokenSynth [25] | 0.7266 | 0.6046 | 0.7938 | 14.6506 | 0.3872 |
| NSynth Melodies [13] (n=481) | LiveSynth [26] | 0.5636 | 0.4743 | 0.7585 | 16.7280 | 0.1673 |
| NSynth Melodies [13] (n=481) | Mureka-Synth (20 steps) | 0.8569 | 0.7367 | 0.8473 | 9.0664 | 0.5650 |
| NSynth Melodies [13] (n=481) | Mureka-Synth (Distilled) (2 steps) | 0.8513 | 0.7326 | 0.8420 | 9.1171 | 0.5718 |
| Slakh2100 [44] + GuitarSet [62] (n=265) | Ground truth | 1.0000 | 1.0000 | 0.8856 | 0.0000 | 0.8309 |
| Slakh2100 [44] + GuitarSet [62] (n=265) | TokenSynth | 0.5895 | 0.5715 | 0.7600 | 18.2848 | 0.4952 |
| Slakh2100 [44] + GuitarSet [62] (n=265) | LiveSynth | 0.7101 | 0.6141 | 0.8059 | 8.9676 | 0.3967 |
| Slakh2100 [44] + GuitarSet [62] (n=265) | Mureka-Synth (20 steps) | 0.8388 | 0.6671 | 0.8841 | 8.3270 | 0.7614 |
| Slakh2100 [44] + GuitarSet [62] (n=265) | Mureka-Synth (Distilled) (2 steps) | 0.8345 | 0.6876 | 0.8838 | 8.0249 | 0.7713 |
| GuitarSet Solo (n=90) | Ground truth | 1.0000 | 1.0000 | 0.9544 | 0.0000 | 0.7853 |
| GuitarSet Solo (n=90) | TokenSynth | 0.4406 | 0.4432 | 0.6361 | 20.3956 | 0.5529 |
| GuitarSet Solo (n=90) | LiveSynth | 0.7357 | 0.4317 | 0.7886 | 12.4162 | 0.0462 |
| GuitarSet Solo (n=90) | Mureka-Synth (20 steps) | 0.8820 | 0.5438 | 0.9416 | 9.8815 | 0.7465 |
| GuitarSet Solo (n=90) | Mureka-Synth (Distilled) (2 steps) | 0.8515 | 0.5633 | 0.9319 | 9.0325 | 0.6860 |

NSynth 旋律上 Mureka-Synth 20 步的 CLAP 目标相似度从 TokenSynth 的 0.7266 与 LiveSynth 的 0.5636 提升至 0.8569，MSS 距离从 14.6506 降至 9.0664。Slakh2100 茎干与 GuitarSet 独奏上同样领先，独奏吉他 CLAP 达 0.8820，起音 F1 为 0.7465，而 LiveSynth 在独奏拨弦起音上仅 0.0462，TokenSynth 在独奏音色上仅 0.4406。两步蒸馏学生基本保持上述水平，茎干 MERT、MSS 与起音 F1 甚至略超教师。下图为 2,065 个配对人声片段上的速度质量前沿与收敛动态，横轴为端到端实时率对数轴越左越快，纵轴为 SingMOS 越高越好。

[![原论文 Figure 6：Speed-quality frontier and convergence dynamics of two-step distillation on the 2,065-clip paired…](https://arxiv.org/html/2612.01613v1/distillation_pareto.svg)](https://arxiv.org/html/2612.01613v1/distillation_pareto.svg)

*论文图 6：两步蒸馏速度质量前沿与收敛动态，选中点双轴超越教师（原论文 Figure 6）。*

像素中左侧前沿显示蒸馏后以 0.0282 与 0.0275 的汇聚实时率较教师 0.3344 与 0.3339 加速约 11.9 倍，30 秒片段孤立计时达 0.0097，峰值显存为 8.35 GiB，略高于教师 7.75 GiB。右侧收敛曲线显示验证选中点 SingMOS 达 4.3152，较教师 4.2431 提升 0.072，连续 F0 控制误差从 29.28 音分降至 23.86 音分。代价同样明确，延长蒸馏使日语假名误差回升至 18.92%，常规 F0 英语词错误率升至 10.98%，吉他独奏起音 0.6860 低于教师 0.7733，而 AnyFlow 在该项达 0.8367 但连续 F0 误差更高。

### 结论成立的前提、未验证边界与复现核对

#### 听测覆盖与估计边界

盲听证据的适用范围需要首先明确。人类评价仅覆盖单遍普通话与英语完整歌声共 92 首，以及未见单音乐器共 60 个片段，日语歌声、跨模态语音到歌声、两遍表现控制与蒸馏后模型只用自动预测与客观指标评价。听测采用每位听众评价全部系统但每题仅一位听众评分的设计，没有多人同题重叠以估计评分者间方差。除检索多随机种子外，基准分数均为单次运行点估计，跨次波动原文未报告。扩展跨域工作流以 194 个样本跨 14 项任务定性展示，未进入盲听统计。

客观指标与听测分工明确。音高贴合以 50 音分内准确率与音分平均误差度量，音色相似以参考余弦度量，歌词可懂度以普通话音节错误率、英语词错误率与日语假名错误率度量。预测歌声质量只在未安排听测的消融与蒸馏比较中使用，不替代 92 首与 60 片的人工排序。公开的乐器与歌声基准可直接复现，专有语料划分则未公开，复现时须区分两者。

#### 方法执行与蒸馏权衡

方法边界同样具体。两遍表现迁移只传递连续 \(F0\) 轮廓中的音高、颤音、滑音与过渡，气息、发声方式、力度与咬字仍由音色参考与歌词决定。跨模态语音到歌声需要两半音量化与速度匹配的整数半音移调，中值对齐单遍可把普通话音节错误率从 38.80% 降至 4.81%，但 9 位说话人提示与训练身份重叠且仅含 3 对日语。内部训练与评测划分专有，公开基准可直接复现。与 ACE Studio 的比较存在数据预算差异，多分钟声库对照短时零样本提示，且商用产品持续演进。K = 8 合成消融用较小 200M 参数冻结模型，8 秒与 30 秒孤立计时用早期冻结两步学生但保持相同 1B 维度。

蒸馏在提速的同时引入可测量的权衡。蒸馏后预测歌声质量、常规 MIDI 假名误差与茎干起音 F1 优于教师，但延长蒸馏使假名误差回升，常规 \(F0\) 英语词错误率高于教师，独奏吉他起音低于教师。优化尺度比较中批量与学习率同时增大，批量效应与步长效应未单独分离。模型为离线整曲生成，不作流式首包音频延迟声明，区别于报告 10 毫秒延迟与 0.88 实时率的流式基线。上述代价决定了交互式谱面试听与离线棚录应选用不同解码配置。

复现核对需区分三件事。训练与评测所用大规模语料与精选后期混合集为专有，划分未公开，代码与权重是否公开原文未披露。演示页在论文中给出链接，本次资源归属为第三方引用，不证明作者已开源，试听时可对照同一模型生成的乐谱驱动歌声、\(F0\) 驱动控制、MIDI 乐器与双向声器转换等目录，重点分辨音色一致性、MIDI 贴合与歌词完整性是否与盲听排序一致。工程选型上，追求最高感知质量与严格乐谱控制时选用 20 步统一模型，追求快速试听时选用 2 步蒸馏模型并留意日语与吉他起音的回退。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：44.1 kHz 单声道，跳长 1,024 点对应约 43.07 帧每秒，64 个声学通道加 64 个辅助音高通道，65,536 点解码裁剪约 1.49 秒，20 步教师共 40 次调用与 2 步蒸馏学生共 2 次调用，汇聚实时率约 0.3344 对 0.0282，30 秒孤立计时约 0.0097，内容前端跳长 512 汇聚至 1,024，辅助残差裁剪至负 12 至 12 半音
- **训练与评测数据**：多域专有语料覆盖歌声语音与独奏乐器，第一阶段与第三阶段用全量多域语料并按约 50% 在 MIDI 与连续 F0 间切换且语音按 F0 条件，第二阶段与冻结基线共用同一精选后期混合集且仅复用解码器是否联合适配不同，评测含 92 首双语歌曲 60 个乐器片段 481 条 NSynth 旋律 265 条分离茎干 90 条独奏吉他等，训练分区专有而公开基准可复现，诊断切片与 9 发言人迁移集与训练发言人重叠故单列报告
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，推理侧报告单卡批量为 1 时端到端实时率与峰值显存 7.75 GiB 对 8.35 GiB，孤立模块计时排除模型加载与文件读写并经多次预热后取平均，训练侧优化器与平滑策略见附录而硬件配置缺失故不推断
- **核心超参数与配置**：DiT 共 32 层宽度 1,280 共 16 头，内容 512 维嵌入经 4 块卷积到 384 维，槽位经 192 到 1,280 无偏置投影，直通系数 0.3 与 0.03 对比且选中 0.3，相对熵锚定 4.096 × 10 负 3 次方，波形权重 5.0 与 0.5 与 0.2，教师引导 3.0 学生引导 1.0，辅助与学生更新比为 3 比 1，桥接权重按阶段衰减至 0
- **推理速度与部署开销**：20 步 40 次调用压缩为 2 步 2 次调用，汇聚实时率加速约 11.9 倍至 12.1 倍并降至约 0.0282 与约 0.0275，平均实时率从约 0.4434 与约 0.4402 降至约 0.0334 与约 0.0329，30 秒片段约 290.1 毫秒对应约 0.0097，峰值显存由 7.75 GiB 略升至 8.35 GiB，蒸馏后主观质量与音高跟踪多项未下降
- **开源产物与协议状态**：原文未披露代码权重数据是否公开与许可条件，论文给出演示页链接但本次资源归属为第三方引用且可用性仅说明链接可达，不证明作者已开源，复现需以公开基准与自备语料为准，不将演示样本视为可训练权重发布
- **附录与补充材料要点**：附录给出连续复数频谱隐变量对梅尔谱目标消融，原生复数频谱解码器对源滤波器解码器消融及固定中性质量标记消融，槽数与跨音区及提示长度不变性，两遍噪声是否复用控制，联合微调验证排序与第一阶段及第二阶段轨迹，少步蒸馏全量配对评估与延迟拆分，以及 194 个样本跨 14 项任务的演示目录

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.01613v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：92首中英双语完整歌曲盲听三项MOS同时超越开源零样本与商用非零样本，60个器乐片段音色一致达100.0%。

- 核心优势：两步蒸馏汇聚RTF从0.3344降至0.0282约11.9倍加速，SingMOS从4.2431升至4.3152且有多蒸馏族直接对照。

- 核心优势：NSynth、Slakh2100与GuitarSet三项公开器乐基准CLAP、MSS与Onset全面超越TokenSynth与LiveSynth。

- 主要短板：两步蒸馏、日语歌唱与跨模态语音转歌声均未设人工盲听，仅以SingMOS等自动代理指标评估感知质量。

- 主要短板：训练评测划分私有且附录多为单次点估计，单条目单评分人无重叠难以估计评分人间方差与统计显著性。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
