---
title: "Measure for Measure: Reliable Evaluation and a New State of the Art for Full-Page Optical Music Recognition"
date: 2026-12-15
draft: false
description: "整页复调难在主干分裂让既有分数失真 ， MCR 以小节对齐加逐音计费实现跨格式可比 ， 184M 参数模型在 SMB 与 OpenScore 上大幅领先而代价集中于合成设计与编码器选择 。"
tags: ["数据集构建", "评测协议", "Transformer", "光学乐谱识别"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "量小节而论订正 整页乐谱识别的评测与新纪录"
paper_digest_original_title: "Measure for Measure: Reliable Evaluation and a New State of the Art for Full-Page Optical Music Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-520"
paper_digest_workbench_source_sha256: "4733462ae4c7d5eb17a7d07645ec0295013465719cd7145cf46403105212d137"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_520.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1NZIS87bB-KJqSc9eQjds-qbb0BV_59IE&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "光学乐谱识别"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "整页复调难在主干分裂让既有分数失真 ， MCR 以小节对齐加逐音计费实现跨格式可比 ， 184M 参数模型在 SMB 与 OpenScore 上大幅领先而代价集中于合成设计与编码器选择 。"
paper_digest_reader_sections: [{"heading":"整页复调转录为何同时卡在模型与评测","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MCR 四阶段与跨格式典范事件","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"184M 编解码与均衡渲染的数据流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"OpenScore 与 SMB 的跨格式主对照","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"编码器 、 输出格式与合成预训练的分离","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界 、 未验证条件与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hasso Plattner Institute, University of Potsdam, Germany"],"name":"Tobias Hornbogen"},{"affiliations":["Hasso Plattner Institute, University of Potsdam, Germany"],"name":"Josef Valentin"}]
paper_digest_abstract_sha256: "7d462054516ac7092c60fd0e2ae01a7c832ea79ecb69c25e227b0295d1a6f96e"
paper_digest_sidecars: {"citation.bib":{"sha256":"a512724a96fd09bc281ca240928a80d7b1b759524e26579cdef66908d6df7e22","url":"/audio-research-portal/client/papers/2026-12-15/conference-ff2dac24e8501937443d91af/citation.bib"},"citation.json":{"sha256":"54088819a78ec5b5dd8b5b14031fabaf2f5b187710596d0347dd3d692858a27b","url":"/audio-research-portal/client/papers/2026-12-15/conference-ff2dac24e8501937443d91af/citation.json"},"citation.ris":{"sha256":"a49ddd855aa86543ae94fcfe9f2697a14120d5152d51d74e69a577ed17c12f4d","url":"/audio-research-portal/client/papers/2026-12-15/conference-ff2dac24e8501937443d91af/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"480ff9f345aeac80dee1ba95716fcae49470840d85fd7c264c364955f73ee5d9","url":"/audio-research-portal/client/papers/2026-12-15/conference-ff2dac24e8501937443d91af/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-520"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_520.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1NZIS87bB-KJqSc9eQjds-qbb0BV_59IE&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "91360a05f980dd3d4a5c454ec21f020e0698a2cfcdcfc62d425910f16b587a00"
paper_digest_api_reader_plan_sha256: "1c844cf181f1d8886a2cd8f88c6071606a6aa12ed6ffbe980f935a2507921676"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bed23a011623fa0658a02da3810b28381d4f19121b14f5b0567e59b0f4cd9dc0"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "91df1b162251b9a6bd53274df89f156ab5f278b555a844a2f4843c6bbf9b140a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1a116496242dd05659b0c25795d90b07ed340826f0c4d914a379d0f3bb391e9d"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "71cf2aac08f493759f5085fae77584cf2818aeb8248b4bb98b6a63d901f66413"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.optical-music-recognition","label":"光学乐谱识别"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 量小节而论订正整页乐谱识别的评测与新纪录

> 英文题目：*Measure for Measure: Reliable Evaluation and a New State of the Art for Full-Page Optical Music Recognition*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-520`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_520.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1NZIS87bB-KJqSc9eQjds-qbb0BV_59IE&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [光学乐谱识别](/audio-research-portal/papers/?concept=task.optical-music-recognition)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.3/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Tobias Hornbogen：Hasso Plattner Institute, University of Potsdam, Germany
- Josef Valentin：Hasso Plattner Institute, University of Potsdam, Germany

## 📌 核心摘要

**问题与瓶颈：** 光学乐谱识别指把乐谱图像转为符号谱，当前前沿是整页多声部扫描钢琴谱与合奏谱的转录，输入为扫描页图像而输出为 \*\*kern、ABC 或 MusicXML 等符号编码。既有符号错误率只算词元编辑距离而对等价重排与声部劈裂敏感，OMR-NED 经 musicdiff 按音高与位置硬配对而单个属性误读会引发连锁错配，TEDn 依赖 music21 转 MusicXML 而在大量复调页上不可算，且跨 \*\*kern 与 ABC 必须经有损转换而不可比。乐谱基准 SMB 提供 685 页扫描页，含单声部 115 页、钢琴谱 469 页、四重奏 79 页与其他 22 页，但其复调主体恰使上述失效集中暴露。

**核心思路与方法架构：** 与最接近的 LEGATO 路线相比，本文增量是保留页级端到端转录而替换评测与训练数据设计，并用更小的编码器实现更低的修正代价。单页样本以 518×728 纵向分辨率经长宽比保持的补边与 ImageNet 归一化进入 86M 参数的 DINOv2-base 编码器，该编码器在 OMR 训练中端到端微调，再由 12 层 98M 参数变换器解码器经第 3、7、11 层交叉注意力生成 BPE 子词，全模型 184M 参数约为 LEGATO 943M 参数的五分之一，推理采用贪心解码。MCR 把预测与参考直接解析为共享典范事件，经小节级动态规划对齐后在小节内按出现顺序配对并用加法代价计分，从而把结构对应与属性描述分离。训练语料来自约 458K 页的 PDMX MuseScore 导出，按声部数七桶、页面密度三档与 Verovio 与 MuseScore 约 80:20 混排重加权，并在约 35 个渲染轴上随机化后叠加 Augraphy 采集退化，以覆盖稀有质地而不特化单一刻谱风格。

**关键实验与核心代价：** 在 683 页扫描 SMB 上，本文 184M 预训练模型零样本 MCR 为 6.38%，低于 LEGATO（943M）的 35.92%，同一设置下 OMR-NED 为 18.14%，低于 LEGATO 的 43.50%，原文报告对应约 5.6 倍与约 2.4 倍差距。在 252 页 OpenScore 四重奏相机页上，本模型 MCR 为 9.91%，低于 LEGATO 的 56.23%，原文另报告渲染页约 7.7 倍与相机页约 5.7 倍差距。SMB 上经 50:50 混合微调后 5 折均值降至 4.54%，标准差为 0.48%，仍为同表最低。在 46 个可评分样本上，MCR 与音乐家修正工作量均分的相关为 Spearman ρ = 0.64，高于 OMR-NED 的 0.36 与 SER 的 0.30。代价侧 ABC 输出在零样本下比 \*\*kern 高 0.9 至 2.2 个百分点，而 SMB 上无预训练微调为 48.03%，高于预训练零样本的 6.38%，冻结 Llama-3.2-Vision 编码器在 SMB 上为 38.20% 亦明显更差。

**适用边界与深读导览：** 结论成立前提是音符内容正确性而非完整刻谱保真，调号、拍号与谱号仅作辅助诊断，符杠、符干、力度与歌词等不计分，异名同音不计错，跨格式本底约 1.6% 使该量级差异不可解释，且结构保持假设会低估纯位置错乱的修正量。相机艺术歌曲 9 页存在声乐谱表掩膜不一致，Lieder 已发表数字在原流水线下不可复现，人工验证几乎全为钢琴谱自家输出，推理成本与端侧部署条件也未覆盖。值得深读的线索是小节结构配对如何把属性误读与乐段缺失的定价反转，以及合成多样性与编码器选择为何联合决定了大部分增益而规模本身并非主因。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 整页复调转录为何同时卡在模型与评测

当前前沿是整页转录多声部扫描钢琴谱与合奏谱 ， 模型必须一次读完整个版面并输出可演奏的符号序列 。 Sheet Music Benchmark 即 SMB 提供了 685 页扫描图像与 \*\*kern 真值 ， 覆盖单声部 115 页 、 钢琴谱 469 页 、 四重奏 79 页与其他质地 22 页 ， 并采用按乐曲分层的 5 折交叉验证 。 定义前沿的两个系统是约 30M 参数的 SMT++ 与 943M 参数的 LEGATO ， 分别输出 \*\*kern 与 ABC ， 各自仅在自选扫描集上评测 。 本文指出前沿进展既受模型限制 ， 更受评测限制 ， 复调结构变化会让既有分数失真 。

困难集中在 \*\*kern 特有的声部主干编码上 ， 声部分叉用分裂记号与合并记号书写 ， 其位置与数量可在不改变鸣响音乐的前提下自由变化 ， 且不存在可归一的标准形 。 符号错误率即 SER 在原始词元上算编辑距离 ， 对音乐等价重排并不宽容 ， 和弦内音符顺序或等价主干布局都会被记为替换 ， 跨 \*\*kern 与 ABC 的分数也无法直接比较 。 OMR-NED 经转换器与 musicdiff 按声部 、 小节与音符分层对齐 ， 仅当音高与位置完全一致才配对 ， 读错一个音高便按删除加插入双倍计费 ， 读错时值还会错位同小节后续全部起始位置 ， 导致正确音符被连带重罚 ， 不同转换器可让结果漂移数个百分点 ， 部分页面甚至被解析器直接拒绝 。

树编辑距离即 TEDn 先经 music21 把 \*\*kern 转为 MusicXML ， 再运行 Zhang-Shasha 树编辑 ， 在 SMB 大量子集上根本无法完成转换 ， 可算时 \*\*kern 层面的微小差异也会放大为元素数量的巨大分歧 ， 个别样本出现编辑代价大于金标准代价而冲破 \([0,1]\) 归一化 。 ABC 用显式声部指令避免了主干分裂 ， 但扫描基准仍以 \*\*kern 分发 ， 任何基于 ABC 的比较都依赖有损的 \*\*kern 与 ABC 互转 ， 无法从根本上解决评测问题 。 可靠分数必须同时满足可计算 、 与严重程度成比例并对编码选择不变 ， 而既有指标恰在整页复调上三者皆失 ， 这正是新指标的出发点 。

MCR 的关键想法是把检出与描述分离 ， 先用小节与谱表结构估计预测与参考的对应 ， 再对属性逐项计费 ， 这既贴合模型按序读谱的生成方式 ， 也贴合订正者先认音再改错的工作流程 。 数据侧的瓶颈同样清楚 ， 公开的 PDMX 多为简短单声部小品 ， 与复杂整页多声部相去甚远 ， 若不做均衡与强随机化渲染 ， 模型会专精于单一制版风格而无法泛化到真实扫描 。

### MCR 四阶段与跨格式典范事件

要理解格式原生如何避开主干分裂 ， 可先看仅一小节的最小例子 ， 它把两种编码的表面差异压缩到同一组事件上 ， 下一段的图示即为该例子 。 读图时请对照左侧谱面与右侧六行事件的起始位置 、 时值 、 音高与谱表 ， 注意显式变音记号与调号推导在事件层已统一 ， 这正是后续对齐只依赖结构而不依赖词元顺序的原因 ， 也是区分训练时前向生成与评测时结构对齐的关键 。

[![原论文 Figure 1：One measure encoded in \*\*kern and ABC, yielding the same six canonical events (t, d in quarter…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/74069b1031bb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/74069b1031bb/figure-1.png)

*论文图 1：单小节双编码统一为六个典范事件的示意左为谱面右为事件表（原论文 Figure 1）。*

该小节在 \*\*kern 与 ABC 下得到完全相同的 6 个典范事件 ， 以四分音符为单位记录起始位置 \(t\) 与时值 \(d\) ， 以 MIDI 数值记录音高 \(p\) ， 另记小节序号 \(m\) 、 谱表 \(s\) 与记号向量 \(n\) 。 其中降 B 的第 4 组八度音在 \*\*kern 靠显式变音记号得到 ， 在 ABC 靠调号域推导得到 ， 跳音在 \*\*kern 记为上撇而在 ABC 记为圆点 ， 但事件层已一致 。 因此该小节的 MCR 恰为 0 ， 而整页跨格式仍残留平均 1.6% 的下限 ， 量级相当的差异不宜解读为优劣 。

有了事件表示 ， 小节先经动态规划对齐 ， 小节间配对代价即为节内配对代价 ， 同时允许插入与删除小节 ， 使错位的小节线只在局部处理 。 每个对齐的小节对内 ， 两侧事件按起始位置 \(t\) 、 谱表 \(s\) 、 倚音标志与音高 \(p\) 排序 ， 再用 Needleman-Wunsch 做保序对齐 ， 两事件替换代价为音高 、 时值 、 倚音与谱表四项中不相等的个数加记号差异数 ， 跨谱表匹配另加 1 分 ， 保证同谱表零代价严格占优 。 起始位置仅用于排序而不直接计费 ， 这为后续容忍属性误读埋下伏笔 。

计费时已配对按上述代价累加 ， 未配对的预测事件记 1 分 ， 未配对的参考事件记 2 分 ， 分母为清空全部预测再从空白重建参考的总代价 ， 即预测总数加 2 倍参考总数 ， 分数落在 \(MCR \in [0,1]\) 之间 ， 0 为完美转录 。 以下为教学例子 ， 数值仅为说明算式去向 ， 若某页预测与参考各有 100 个事件 ， 其中 90 对成功配对且 5 对各错 1 个属性 ， 另有 5 个预测多余与 5 个参考缺失 ， 则分子为 5 加 5 加 10 等于 20 ， 分母为 100 加 200 等于 300 ， MCR 约为 6.67% 。 调号 、 拍号与谱号仅作辅助诊断而不计入 ， 连音线 、 力度与歌词等不在评测范围内 ， 同音异名按 MIDI 等同不收费 ， 配对结果直接驱动分数而不再回传改变对应关系 。

### 184M 编解码与均衡渲染的数据流

编码器为 86M 参数的 DINOv2-base ， 属 ViT-B/14 结构 ， 在自然图像上自监督预训练后在 OMR 训练中全程微调 。 解码器为从零训练的 12 层变换器 ， 共 98M 参数 ， 隐层 768 维与 12 个注意力头 ， 仅在第 3 层 、 第 7 层与第 11 层做跨注意力 ， 标签平滑为 0.1 ， 输出用 BPE 切分 。 \*\*kern 与 ABC 各用 4,000 词表 ， 上下文分别取 3,072 与 2,048 词元以容纳典型整页 ， 整机约 184M 参数 ， 介于约 30M 参数的 SMT++ 家族与 943M 参数的 LEGATO 之间 。 图像统一为 518×728 竖版分辨率 ， 保持宽高比做信箱式补边并做 ImageNet 归一化 ， 推理用贪心解码且不加重复惩罚 。

取一页竖版扫描谱作为贯穿样本 ， 经补边归一化后进入 ViT 编码器得到图像特征序列 ， 再由解码器自回归逐词元生成 ， 最长至 3,072 或 2,048 步 ， 跨注意力只在 3 处指定层读取视觉特征 ， 最终字符串为一整页的 \*\*kern 或 ABC 。 该字符串随即被 MCR 解析器转为典范事件参与评测 ， 而训练时则直接与真值词元算损失并回传梯度 。 原文未披露切块数 、 特征序列长度与补边后精确尺寸等中间维度 ， 此处仅能追踪分辨率 、 词表与上下文长度 3 处已披露规格 ， 其余维度如实记为未披露 。

预训练语料源自公开的 PDMX ， 即大量 MuseScore 导出页 ， 原生以简单短小单声部为主 ， 可用约 458,000 页 。 原文沿三个轴同时分片 ， 按声部数分 7 桶并另设连音与指法两类 ， 按页面密度分短 、 中与满三档 ， 按制版系统将 Verovio 与 MuseScore 按约 80 比 20 混合 ， 声部权重介于均匀采样与自然分布之间 ， 兼顾稀有质地覆盖与小群体过拟合风险 ， 并按作曲家加标题过滤全部评测曲目以保证不相交 。 每个样本在约 35 个轴上独立抽取渲染参数 ， 覆盖 SMuFL 字体 、 谱表尺寸 、 音符间距 、 页面几何与线宽等 ， 渲染后再经 Augraphy 施加墨迹 、 纸色 、 噪声 、 光照渐变 、 轻微几何形变与 JPEG 压缩 ， 作为预训练阶段唯一真实扫描噪声来源 。

预训练跑 50,000 步 ， 每设备批 32 并累积 4 步 ， SMB 微调从预训练检查点续训 12,000 步 ， 每设备批 16 并累积 2 步且重置优化器状态 。 优化器均为 AdamW ， 权重衰减为 0.01 ， 余弦调度峰值学习率分别为 \(1\times10^{-4}\) 与 \(2\times10^{-5}\) ， 预热分别为 2,000 步与 500 步 ， 精度为 bf16 并按范数 1.0 裁剪梯度 。 检查点选择与早停只看词元级验证误差 ， 从不用 MCR 选型 、 重排或调参 ， 人类听评结果亦未参与指标调优 。 LEGATO 对照则用作者发布模型与固定环境以束宽 10 、 重复惩罚 1.1 与 fp32 推理 ， 以保证同物对照 ， 区分了贪心解码与束搜索两条推理执行路径 。

### OpenScore 与 SMB 的跨格式主对照

评测先讲公平性前提 ， 预训练模型即为零样本评估点 ， 微调模型在 SMB 与延续预训练各半混合上按 SMB 的 5 折逐折续训 ， 折按乐曲身份分层 ， 两模型再不经目标库微调直测 OpenScore 四重奏 、 艺术歌曲与波兰数字谱 。 LEGATO 的预测均用其作者发布模型与固定环境生成 ， 经复算其四重奏 OMR-NED 在 0.25 个百分点内复现已发表值 ， SMB 上无已发表值则从其输出直接计算 ， 艺术歌曲已发表值在其自有流程下亦无法复现故按同物对照报告 ， SMT++ 在波兰集上按其发表流程运行 ， MCR 仅作事后计分而不参与任何选型 。 人类校验抽取 52 个零样本预测 ， 几乎全为钢琴谱 ， 每页由 3 位有经验乐手按 1 至 10 分估计订正工作量 ， 以 Spearman 相关与 Krippendorff 一致性与自动分数对照 ， 5 折均值与按样本合并在此严格区分 ， 前者为折均值加标准差而非全库混池 。

#### 跨库对照与例外页

下表列出 OpenScore 四重奏各 252 页与艺术歌曲各 64 页在渲染与相机两种视图下的 MCR 与 OMR-NED ， 上半为 MCR ， 下半为 OMR-NED ， 微调行均为 5 折均值 ， 右末列 † 为剔除声乐谱表遮罩不一致 9 页后保留的 55 页 ， ‡ 为发布模型在自有流程下的同页复算 ， 读数时须按行组与列组分别对照 ， 不可拿上半数值给下半判优劣 。

| numbers are 5 fold means. Model | numbers are 5 fold means. Q rend. | numbers are 5 fold means. Q cam. | L rend. | L cam. | L cam.† |
| --- | --- | --- | --- | --- | --- |
| MCR |  |  |  |  |  |
| LEGATO | 31.18 | 56.23 | 26.01 | 42.62 | 37.58 |
| Ours, pretrain | 4.05 | 9.91 | 10.70 | 25.99 | 19.16 |
| Ours, +SMB ft | 3.80 | 7.68 | 10.07 | 21.60 | 14.07 |
| OMR-NED |  |  |  |  |  |
| LEGATO (paper) | 32.9 | 58.2 | 39.5 | 44.9 | 49.4‡ |
| Ours, pretrain | 16.69 | 29.62 | 37.45 | 53.56 | 46.27 |
| Ours, +SMB ft | 16.41 | 23.52 | 35.69 | 49.12 | 41.05 |

MCR 上半显示本文预训练模型全面低于 LEGATO ， 渲染四重奏为 4.05% 对 31.18% ， 相机四重奏为 9.91% 对 56.23% ， 渲染艺术歌曲为 10.70% 对 26.01% ， 相机艺术歌曲为 25.99% 对 42.62% ， 一致页为 19.16% 对 37.58% ， 微调后进一步降至 3.80% 、 7.68% 、 10.07% 、 21.60% 与 14.07% 。 SMB 正文报告预训练零样本 MCR 为 6.38% 对 35.92% ， 约 5.6 倍 ， OMR-NED 为 18.14% 对 43.50% ， 约 2.4 倍 ， 微调后域内 MCR 为 4.54 ± 0.48% ， 波兰集零样本约 3.8 倍且不含波兰数据 ， 跨库微调向相机页迁移 2.24 个百分点而渲染页仅 0.25 个百分点 。

OMR-NED 下半差距明显更小 ， 预训练在渲染四重奏为 16.69% 对 32.9% ， 相机四重奏为 29.62% 对 58.2% ， 渲染艺术歌曲为 37.45% 对 39.5% ， 相机艺术歌曲为 53.56% 对 44.9% 反而更高 ， 一致页为 46.27% 对 49.4% 才回落 ， 微调后为 16.41% 、 23.52% 、 35.69% 、 49.12% 与 41.05% 。 9 页相机艺术歌曲因声乐谱表遮罩与真值不一致而两侧同报近 70% ， 属参考错误而非模型失败 ， 在 55 页一致子集上微调后 OMR-NED 为 41.05% ， 低于同页 LEGATO 的 49.4% 与全 64 页已发表的 44.9% ， 已发表艺术歌曲数在自有流程下亦无法复现 。 渲染四重奏微调对照在 MCR 下约 8.2 倍而在 OMR-NED 下仅约 2.0 倍 ， 与 SMB 的约 5.6 倍与约 2.4 倍分属不同对照 ， 不可混为一谈 。

#### 两处错位如何放大小错

要看清 OMR-NED 为何对小错过度收费 ， 可聚焦 SMB 第 80 页莫扎特作品 457 的第 58 至 61 小节 ， 上方为扫描谱 ， 下方为本文预测的重渲染 ， 红圈标出仅有的两个音高误读 ， 灰底三格分别给出第 58 小节 、 第 59 至 60 小节与第 61 小节的双指标对照 ， 下一段图示即为该四小节窗口 ， 读图时请先定位红圈再看灰底数字的反差 。

[![原论文 Figure 2：SMB page 80 (Mozart K. 457), bars 58–61: the scan (top) and our prediction rendered (bottom).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/74069b1031bb/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/74069b1031bb/figure-2.png)

*论文图 2：莫扎特作品四小节扫描与预测对照红圈误读与灰底双指标反差（原论文 Figure 2）。*

该窗口的两个误读在 MCR 下各记 1 分 ， 在 OMR-NED 下分别记 3 分与 4 分 ， 而周围本已正确的音符又被连带记 65 分 ， 四小节合计 72 分 ， 其中第 58 小节幻影记 33 分而 MCR 为 0 ， 第 59 至 60 小节两侧均为 0 ， 第 61 小节幻影记 32 分而 MCR 为 0 。 全库统计延续同一模式 ， SMB 上本文代价的 57% 来自音符属性误读而 LEGATO 仅 28% ， 缺失音乐占 LEGATO 代价的 59% 而本文仅 22% ， musicdiff 的全部编辑中本文 40% 落在音高本已正确的音符上另 21% 为误读音高按删除加插入双倍计费 ， LEGATO 则分别为 18% 与 36% 缺失 ， 这正是 MCR 差距大于 OMR-NED 差距的来源 。

### 编码器 、 输出格式与合成预训练的分离

#### 编码器对照、配方一致与结果差异

对照在同一配方下固定结构、数据与优化进行，比较端到端 DINOv2-base、端到端 ConvNeXt-base 与冻结的 Llama-3.2-Vision 塔 3 种编码器设置，其中冻结塔按 LEGATO 编码器配置接入自家解码器。DINOv2-base 为 86M 参数的 ViT-B/14，在自然图像上自监督预训练后在光学乐谱识别训练中端到端微调，解码器为 98M 参数的 12 层变换器，隐层 768 维，12 个注意力头，交叉注意力仅限第 3 层、第 7 层与第 11 层，平滑系数为 0.1。

DINOv2 在全部四个基准与两种输出格式上均低于 ConvNeXt，差距为 3.2 至 9.4 个百分点。冻结的 Llama-3.2-Vision 塔在 SMB 上达到约 38% 的 MCR，处处差于 ConvNeXt，尽管其编码器参数约为 836M 对 88M，量级约为 10 倍。原文强调该行同时混杂冻结对微调与分块平铺对竖版整页两种差异，端到端微调在预算内不可行而低秩适配留作未来工作，因此该行仅检验 LEGATO 编码配置在本配方下的表现，不构成对编码器规模的剥离。

#### 输出格式、零样本与微调配对

输出格式对照同样固定结构、数据与优化，ABC 在零样本下落后 \*\*kern 0.9 至 2.2 个百分点。在同一划分、同一指标下，DINOv2 配 \*\*kern 与配 ABC 的零样本 MCR 分别为 SMB 上 6.38% 对 7.76%，渲染四重奏上 4.05% 对 6.24%，相机四重奏上 9.91% 对 11.57%，波兰集上 18.20% 对 19.05%，方向一致且逐组可比。

在匹配微调下落后 1.2 至 2.4 个百分点，在每个基准的两种机制下方向一致。微调后的 ABC 在 SMB、渲染四重奏、相机四重奏与波兰集上分别为 5.88%、6.16%、8.85% 与 14.65% 的 MCR，仍高于同配方 \*\*kern，说明保留 \*\*kern 为主配置更稳。跨格式下限量级的差异不宜解读，多因素同变时不作单项归因。

#### 合成预训练、增益来源与人类校验

预训练语料由 PDMX 的约 458K 可用页面按三轴同时分片再加权采样构成，按声部数分为七个桶，按页面密度分为短、中、满三档，按制谱系统将 Verovio 与 MuseScore 按约 80 比 20 混合，声部权重介于桶间均匀与自然分布之间。语料按作曲家加标题过滤与全部评测基准保持不相交，每样本沿约 35 个轴独立抽取渲染参数，退化仅用 Augraphy 文档退化管线模拟采集噪声。

合成预训练的必要性由无预训练对照回答，仅在 SMB 上从随机解码器起训的模型在留出 SMB 上为 48.03 ± 4.81% 的 MCR，约为预训练零样本 6.38% 的 7.5 倍，约为预训练加微调 4.54% 的 10 倍。绝对增益的大头来自合成语料的体量、渲染多样性与分布控制及其按构造正确的标签，而扫描数据暴露带来的域适应增益较小但可跨扫描库迁移，两者与能利用多样性的编码器选择相互绑定。

人类校验基于 52 个随机抽取的本模型 SMB 零样本预测，几乎全为钢琴谱，每样本由 3 位熟练乐手按 1 至 10 分估计订正工作量。剔除 6 个至少一位评分者判为不可评的样本后剩 46 个，评分者间 Krippendorff 系数为 0.40，两两 Spearman 为 0.30、0.50 与 0.59，属中等一致。MCR 与平均分的相关为 Spearman 0.64 且显著性小于 \(10^{-5}\)，高于 OMR-NED 的 0.36 与 SER 的 0.30，对应显著性分别为 0.013 与 0.040，但校验仅覆盖本模型输出的钢琴谱。

### 假设边界 、 未验证条件与复现前提

#### 音符内容、匹配假设与未评部分

作为音符内容指标，MCR 只评音高、时值、倚音状态、谱表归属、连音线端点与装饰记号类型集，调号、拍号与谱号仅作辅助诊断，符杠、符干、力度、歌词与其他文本一律不评。音高按 MIDI 比较故同音异名不收费，起始位置仅用于排序故漏休止符错位后续节拍的节律错可能漏记，整体低估装版级订正总量。

匹配假设预测保留乐曲结构而仅属性出错，若错误以位置错乱为主则分数会相对订正工作量偏低。单位代价为建模而非实测且按可加计，连串幻觉音符一次删除的批量操作亦按逐音累加。小节对齐在小节序列上动态规划并允许增删，配对代价取小节内配对代价，音符匹配在排序后按保留顺序对齐，属性误读主导时仍能保持对应。

典型事件记为 \(e = (m, t, d, p, s, n)\)，依次表示小节序号、小节内起始位置、时值、MIDI 音高、谱表与记号特征，3 种格式都直接解析为该表示而不经过格式间转换。小节内先按起始位置、谱表、倚音状态与音高排序再做保留顺序的配对，跨谱表配对额外加 1 分使同谱表零代价配对严格占优，分母为清空预测并从空白重建参考的代价，\(MCR \in [0, 1]\)，零分为完美转写。

#### 跨格式下限、调号连带与代价排序

跨格式仅在单格式内严格不变，不同格式对不可表达记号互不惩罚。原参考转写为 ABC 再与原 \*\*kern 编码对照平均为 1.6% 的 MCR，下限量级的差异不宜解读。ABC 按调号域推导未标记变音记号故错调号会逐音连带，而 \*\*kern 与 MusicXML 显式编码则不受影响，跨格式类型匹配时排除单方无法表达的记号。

代价排序把误读记 1 分而缺失记 2 分，与 OMR-NED 的反向排序相反。作者主张前者更贴合就地改错与重新读谱录入的实际分野，人类校验支持该排序，但校验仅覆盖自家输出的钢琴页，对属性误读主导分布的容忍是否普适仍待检验。不过两种代价都把本文模型排在前面，分歧只在差距倍数而不在名次。

人类校验用 52 个钢琴页零样本预测，每页由 3 位熟练乐手按订正工作量给出 1 分到 10 分的评分，6 个被至少一位评为不可评的样本被剔除后剩余 46 个。评委间一致性为中等，\(\alpha = 0.40\)，两两秩相关分别为 0.30、0.50 与 0.59。MCR 与平均分的秩相关为 0.64，OMR-NED 为 0.36，SER 为 0.30，该验证只覆盖自家输出的钢琴页，换分布是否成立仍待检验。

#### 混杂边界、复现区分与附录说明

编码器与合成阶段的结论亦有边界，冻结塔同时引入冻结对微调与分块平铺对竖版整页两种混杂，未做端到端微调，规模效应不可剥离。艺术歌曲已发表数在其自有模型与流程下亦无法复现，声乐谱表遮罩不一致的九个页面属参考错误，在相机艺术歌曲中两系统均接近 70% 的 MCR，相机与渲染的迁移模式在新采集设备与纸张老化下是否成立仍未验证。

复现须区分三件事，原文列出指标与训练流程的两个代码库地址及权重与渲染语料地址，其公开与可达状态原文未披露，不可断言已公开可用或可直接运行。训练侧已披露数据划分、过滤规则、渲染轴数、退化手段、步数、批大小、优化器与学习率调度，未披露计算硬件型号与数量及整批耗时。推理侧已披露分辨率、补边归一化与贪心解码，未披露单页时延与显存，附录方面所给材料未见附录，复现时应以原文规格为准而不按惯例补全缺值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文为整页图像输入而非音频已披露 518×728 竖版分辨率与保持宽高比的信箱式补边及 ImageNet 归一化未披露音频采样率帧率码率前瞻延迟与 RTF 单页时延与显存原文未披露
- **训练与评测数据**：预训练用公开 PDMX 的约 458,000 页 MuseScore 导出按声部数分 7 桶并另设连音与指法两类按密度分 3 档按 Verovio 与 MuseScore 约 80 比 20 混合经约 35 轴随机渲染与 Augraphy 退化按作曲家加标题过滤全部评测集评测用 SMB 的 685 页扫描页与 OpenScore 四重奏各 252 页艺术歌曲各 64 页及波兰数字谱 117 页微调用 SMB 与延续预训练各半混合并按乐曲分层做 5 折
- **算力与训练耗时**：计算硬件型号与数量原文未披露预训练跑 50,000 步每设备批 32 累积 4 步微调续训 12,000 步每设备批 16 累积 2 步精度为 bf16 整批耗时与单页时延原文未披露
- **核心超参数与配置**：优化器为 AdamW 权重衰减为 0.01 余弦调度峰值学习率分别为 \(1\times10^{-4}\) 与 \(2\times10^{-5}\) 预热分别为 2,000 步与 500 步梯度裁剪范数为 1.0 编码器为 DINOv2-base 解码器为 12 层 768 维 12 头跨注意力仅在第 3 层第 7 层与第 11 层标签平滑为 0.1 词表均为 4,000 上下文分别为 3,072 与 2,048 温度等缺值原文未披露
- **推理速度与部署开销**：整机约 184M 参数介于约 30M 参数的 SMT++ 与 943M 参数的 LEGATO 之间推理用贪心解码且不加重复惩罚 LEGATO 对照用束宽 10 重复惩罚 1.1 与 fp32 RTF 时延吞吐与显存原文未披露
- **开源产物与协议状态**：原文列出指标与训练流程的两个代码库地址及权重与渲染语料地址其公开与可达状态原文未披露不可断言已公开可用或可直接运行 README 覆盖原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SMB 零样本 MCR 6.38% 显著低于 LEGATO 35.92% 约 5.6 倍且 OMR-NED 18.14% 低于 43.50% 约 2.4 倍，Polish 与四重奏相机页同步领先。

- 核心优势：合成预训练带来 SMB 上 48.03% 到 6.38% 约 7.5 倍增益且同 recipe 下 DINOv2 比 ConvNeXt 低 3.2 至 9.4 个百分点，编码器与输出格式消融受控可核对。

- 核心优势：46 样本人效验证 MCR 与修正工作量均分 Spearman ρ=0.64 高于 OMR-NED 0.36 与 SER 0.30，并用误差构成解释指标幅度分歧机制。

- 主要短板：Lieder 相机全 64 页 OMR-NED 下本文预训练 53.56% 高于 LEGATO 已发表 44.9%，为全表唯一落后单元格且已发表数在原流水线下不可复现。

- 主要短板：人工验证仅 46 个几乎全为钢琴谱的样本且评分离散一致性 Krippendorff α 仅 0.40，两两 ρ 低至 0.30，协议强度与跨质地泛化受限。

- 主要短板：训练硬件型号数量与时长未披露且 MCR 仅计音符内容不评符杠符干力度歌词等，跨格式本底约 1.6% 使该量级差异不可解释。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
