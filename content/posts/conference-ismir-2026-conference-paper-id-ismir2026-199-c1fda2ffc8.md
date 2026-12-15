---
title: "Full-page Recognition of Handwritten Jeongganbo music scores: Dataset and Approach"
date: 2026-12-15
draft: false
description: "针对手写井间谱格子时值与三路纵列的识别难题，工作给出五册 403 页数据集与先检测后转写的两阶段流程，解耦切分与卷积循环网络在留一册跨域下取得 5.4% 解耦符号错误率，代价是定位误差传播与未见类别幻觉仍需人工过滤。"
tags: ["数据集", "CNN", "RNN", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "手写井间谱整页识别：俗乐源谱数据集与两阶段转写"
paper_digest_original_title: "Full-page Recognition of Handwritten Jeongganbo music scores: Dataset and Approach"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-199"
paper_digest_workbench_source_sha256: "cf07911a8907b6e76cce48c04e3ad54acaa8a03a00fcc5e85d1c2506dc888735"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_199.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1ba_wcpNLLImDCc8OUuAK2fsQD4IwM_Mz&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对手写井间谱格子时值与三路纵列的识别难题，工作给出五册 403 页数据集与先检测后转写的两阶段流程，解耦切分与卷积循环网络在留一册跨域下取得 5.4% 解耦符号错误率，代价是定位误差传播与未见类别幻觉仍需人工过滤。"
paper_digest_reader_sections: [{"heading":"手写井间谱的格子时值与三路纵列为何难转写","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段整页识别流程与标注层级如何衔接","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"耦合与解耦词汇表及映射如何改变序列长度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"留一册跨域划分、图像尺寸与优化配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内外误差、定位精度与整页串联退化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、部署代价与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Spain"],"name":"Carlos Penarrubia"},{"affiliations":["Graduate School of Culture Technology, KAIST, Republic of Korea"],"name":"Danbinaerin Han"},{"affiliations":["Music & Arts Learning (MALer) Lab, Sogang University, Republic of Korea"],"name":"Dasaem Jeong"},{"affiliations":["Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Spain"],"name":"Jose J Valero-Mas"}]
paper_digest_abstract_sha256: "0a0bc378bbaf84ae8befe3f24154baea7f1edb04a2c1baaca47f08231f6c6c98"
paper_digest_sidecars: {"citation.bib":{"sha256":"d8c68d7a51f6b21243fb276b220be09c13700deeea512b8d05c7a58a2dd5e024","url":"/audio-research-portal/client/papers/2026-12-15/conference-c1fda2ffc8594f7f3a01eff8/citation.bib"},"citation.json":{"sha256":"fb0b560dcdd031f3c6abe23db3b8d03e77fc6b157914e5a02cdc81066b6d987b","url":"/audio-research-portal/client/papers/2026-12-15/conference-c1fda2ffc8594f7f3a01eff8/citation.json"},"citation.ris":{"sha256":"4e3593a66f3004cef0bb22be01dc75f24c85d98687b6ecd1fe186b7eac533bd9","url":"/audio-research-portal/client/papers/2026-12-15/conference-c1fda2ffc8594f7f3a01eff8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d506b4210f3273eb816f30d69acc83ce3ac5c275284a46fa0ee1afa481cd1f0a","url":"/audio-research-portal/client/papers/2026-12-15/conference-c1fda2ffc8594f7f3a01eff8/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-199"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_199.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1ba_wcpNLLImDCc8OUuAK2fsQD4IwM_Mz&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "af94f4147c1e957e15c1ca54caf2c703fb0bb826a6b1f6f561d4223dfa010d01"
paper_digest_api_reader_plan_sha256: "99f3cd3570c90042cfa223107e70d4d05dd3b751de6e4a19fe93279a9ca1218e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6b5c1b21b1c2d095636da2e0f9901c75f4a18c9547087d6f5dc85cdf42115695"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c54a41b9d424bd2bf23568a2cbbafbad83181ddfbcfb1f55acd5dd027654011f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e1621a929c4ad789c84841387805b847ce939af105c2011b7d8fff9a08e77b3b"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b14f76b5d309dc9978fe792009c9a555abf5b440eb018f9a886412de428db652"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "RNN"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 手写井间谱整页识别：俗乐源谱数据集与两阶段转写

> 英文题目：*Full-page Recognition of Handwritten Jeongganbo music scores: Dataset and Approach*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-199`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_199.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ba_wcpNLLImDCc8OUuAK2fsQD4IwM_Mz&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 5.8/10 | 工程/实践 7.0/10

固定评分档：7.5–8.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Carlos Penarrubia：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Spain
- Danbinaerin Han：Graduate School of Culture Technology, KAIST, Republic of Korea
- Dasaem Jeong：Music & Arts Learning (MALer) Lab, Sogang University, Republic of Korea
- Jose J Valero-Mas：Pattern Recognition and Artiﬁcial Intelligence Group, University of Alicante, Spain

## 📌 核心摘要

**问题与瓶颈：** 正间谱是以方格矩阵同时编码音高与节奏的韩国传统记谱，本文对象为手写扫描页，输入为整页 RGB 图像，输出为可机读的音高与时值序列。格称为正间，每格对应一拍，一列正间构成一刻，多刻再由粗横线划分为大綱，时值由当前符号后连续空格数决定而非符形变化。既有研究只用软件渲染谱，靠规则切分即可处理整齐网格，无法应对手写笔迹粗细变化、格线手绘歪斜与跨书版式差异，因而在真实档案上难以部署。

**核心思路与方法架构：** 与最接近的合成谱基线相比，实质增量是用目标检测替代规则切分并在真实手写五册谱上建立跨书评测，同时把音高字符与时值竖线拆为独立词元以建立直接视觉对应，保留了两阶段先定位后识别的总体链路。单条刻图像进入流程后，先由 YOLOv8 small 检测绝对音高刻、相对音高刻与伴奏刻三类区域，再把裁出的灰度刻图送入端到端识别器输出符号序列。耦合词元把每个音符记为不可分的 \(\langle \sigma_p : \sigma_d \rangle\)，解耦词元则经映射 \(\phi\) 把同一音符展开为音高字符加若干条竖线，字母表为 \(\Sigma_{Dec}=\Sigma_p ∪ \{|\}\)，评测前再经 \(\phi\) 或 \(\phi^{-1}\) 映射到目标域后计算误差。识别器对比了四层卷积加两块双向长短期记忆网络的卷积循环网络与三层 Transformer 解码器结构，前者在数据稀缺跨域下更稳健。

**关键实验与核心代价：** 在留一书为测试、其余四书训练并各取 10% 页面做验证的跨域划分下，同一耦合符号错误率指标下，Book2 测试折中 CRNN-Dec 的 SERCou 为 4.7%，低于同折 CRNN-Cou 的 27.4%。同一 Book4 测试折同一 SERCou 指标下，TR-Cou 为 77.3%，高于 CRNN-Cou 的 12.3%，解耦后 TR-Dec 仍为 71.8%，高于 CRNN-Dec 的 5.0%，说明小规模手写数据下 Transformer 泛化代价显著。整页流水线按解耦符号错误率考核时，Book5 合计为 113.3%，经人工过滤掉该书本不存在的相对音高与伴奏类误检后 Book5 降为 8.3%，全局均值从 26.4% 变为 5.4%，定位错误向识别的传导是主导代价。检测侧绝对音高刻在 \(\tau=0.5\) 下多书达 99.5%，而 Book3 伴奏刻仅为 34.0%，与该书伴奏列出现在第四列而非第三列的版式偏移对应。

**适用边界与深读导览：** 结论成立前提是手写方格基本可检出且测试书的符号表与训练集大体重叠，一旦出现 Book1 伴奏独有类别或 Book5 缺类版式，系统仍需人工过滤或校对，未覆盖严重破损、拍照透视与多页连续曲式部署场景。论文未提供可核对的人工主观听测，均为符号与定位客观指标，可结合公开代码仓库复核切分与解耦细节。下文值得重点核查解耦为何在跨域下收益放大、检测阈值与交并比如何决定整页误差，以及独有类别为何只抬高耦合误差而解耦误差保持低位。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/carlospm12/handwritten-jeongganbo.git> → <https://github.com/carlospm12/handwritten-jeongganbo> — 链接可访问（HTTP 200）；许可证：MIT

- 数据相关资源：<https://github.com/carlospm12/handwritten-jeongganbo.git> → <https://github.com/carlospm12/handwritten-jeongganbo> — 链接可访问（HTTP 200）；许可证：MIT

- 论文所列链接：<https://github.com/jaidedai/easyocr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 手写井间谱的格子时值与三路纵列为何难转写

井间谱把一首乐曲排成自上而下、自右而左的矩阵，每一小方格称为井间，对应一个节拍，整列方格构成刻，粗横线围出的大綱限定乐句边界。时值不由符头形状决定，符号落在哪一拍便从该拍响起并延续，直至下一非空符号出现，因此长音表现为连续空格的长度。俗乐源谱是朝鲜后期掌乐院编纂的宫廷声乐总集，以仁义礼智信命名五册，保存了不规则节奏向现代一拍一音格局演化的证据，多数内容仅存纸面扫描。

该语料每刻内并排 3 条纵向声部，定音高列沿用律字谱，以不同汉字表示传统八度内 12 律，中音域出现 8 字，高八度 6 字在字形上增加水偏旁，另有反复记号。相对音高列沿用五音略谱，以宫为中心用上一下加序号记录五声音阶偏移。伴奏列记录杖鼓节奏型，语料出现 6 种符号，其中两形指代同一鼓点。与现代井间谱不同，俗乐源谱从不在一格内细分位置，每格至多一符号，时值完全由后续空格数决定，这使编码可把时值写成竖线串。

下表汇总五册的页数、标题段数与刻数，标题段仅作乐曲分段边界，刻承载音乐内容。册间规模差异显著，Book1 与 Book4 刻数均超过 400，Book2 仅 110 个刻，Book5 仅含定音高刻，这种不均衡与类别缺失是后文留一册跨域评估中误差波动的直接来源，也决定了检测类别先验不可跨册照搬。

|  | Book1 | Book2 | Book3 | Book4 | Book5 | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Pages | 143 | 36 | 66 | 108 | 50 | 403 |
| Title | 27 | 15 | 2 | 4 | 35 | 83 |
| Gak | 438 | 110 | 210 | 428 | 159 | 1,345 |

表中 Book1 以 143 页与 438 个刻居首，全部 403 页共计 1,345 个刻与 83 个标题段。Book5 有 50 页与 159 个刻却无相对与伴奏列，检测器在未见该册时易把背景误判为缺失类别。全部页面均为手写手画格，同一册内书风相近但笔画粗细与字形仍有漂移，偶发抄写错位。合成谱依靠规则直线即可切分，在此类墨迹下失效，这解释了原文放弃规则切分而训练目标检测器的动机。

### 两阶段整页识别流程与标注层级如何衔接

原文采用先检索后转写的两阶段流程，与单声部光学乐谱识别主流做法一致。第一阶段在整页图像上检出每个刻的位置与类别，第二阶段把每个刻条带独立送入端到端识别模型，输出音高与时值序列。两阶段串联而非特征融合，定位误差会直接传播到转写，因此评估先用标准框隔离识别能力，再用预测框衡量整页串联退化。

理解流程先要看清标注层级，左侧树规定了从册到方格的包含关系，每页保存页图、大列、刻与方格的边界框，边界框统一为左上右下四元组，大列以类型字段区分标题与刻组，刻以类型字段区分定音高、相对与伴奏，方格以内容字段记录汉字或空位标记，全部按传统阅读顺序从左到右、自上而下排列。

[![原论文 Figure 2：Proposed annotation hierarchy.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a06743f27315/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a06743f27315/figure-1.png)

*论文图 1：标注层级与实例对照：左侧树状结构说明页与大列刻格关系，右侧彩框标出标题与三类刻（原论文 Figure 2）。*

右侧实例把树节点落到彩色框，绿色大框为标题列，紫色大框为刻组，红色窄条为定音高刻，蓝色窄条为相对音高刻，黄色窄条为伴奏刻，粉色横框为大綱，橙色横框为行，棕色小框为空拍方格。行与刻的空间交集自动生成方格框，无需逐格手标，标题列不参与音符转写。单格在 MusicXML 转换中统一视作四分音符时值，空格数则展开为延续长度。

下图展示从整页到符号序列的执行路径，左侧为原始扫描页，经目标检测模块后输出带红蓝黄框的定位图，中间按框切出纵长条带，右侧紫色块为端到端模型，示例真值为潢、南、林等汉字后接不同数量竖线，耦合切分把整音符作一个记号，解耦切分把音高字符与每根竖线拆开。

[![原论文 Figure 3：Scheme of the neural recognition framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a06743f27315/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a06743f27315/figure-2.png)

*论文图 2：两阶段识别示意：整页经目标检测切出三类刻条带，再由端到端模型输出耦合与解耦序列（原论文 Figure 3）。*

该路径中检测框的类别决定后续词汇表，条带切出后转灰度并把宽固定为 64 像素，高按宽高比自适应，保证纵向时序不被压扁。耦合目标如潢加三根竖线作整体预测，解耦目标则先预测潢再逐根预测竖线，预测序列经映射可相互转换后再按统一口径算误差。条带按从上到下顺序生成序列，训练时按此方向输入，推理时自回归逐个输出。

### 耦合与解耦词汇表及映射如何改变序列长度

设整页图像为 \(i\)，取值于三通道高 \(H\) 宽 \(W\) 的图像空间，检测集合 \(D\) 含 \(N\) 个对象，每个对象为边界框 \(b_n\) 与类别 \(c_n\) 二元组，边界框为四元坐标，类别取自定音高、相对音高与伴奏集合。检测目标是估计近似标准集的预测集。对检出的每个框 \(b_n\)，从原页切出灰度条带 \(i'_n\)，其高为 \(H'\) 宽为 \(W'\)，内含符号序列 \(s\)，词汇表 \(\Sigma\) 为音高集 \(\Sigma_p\) 与时值集 \(\Sigma_d\) 的笛卡尔积。

#### 定位切分、灰度条带与转录的分工

对象检测负责找回三类刻的位置与类别，灰度条带负责保留纵向空格与笔触对比，端到端识别负责把条带译为音符序列。三者搭配的原因在于手写格线弯曲与墨色不均使规则切分失效，学习式定位更稳健，而灰度化去除色彩干扰后字形与空格更突出。新增作用是定位提供可独立评估的切块，转录专注序列建模，两者串联而非融合，优化须先保定位精度。训练目标是从条带预测目标序列 \(z\)，推理方向固定从前向后自回归生成，检索指找回位置，转录指输出符号，两者含义不同。

词汇层面音高 \(\sigma_p\) 以汉字字符存储，时值 \(\sigma_d\) 以竖线串存储，每根竖线代表一个空格或含音高符号的方格，最终音符写作以冒号分隔的形式。一组术语组合为音高字符、竖线串与冒号分隔，前者区分字形类别，中者计数持续空格，后者划定音高与时值的边界。三者搭配使图像块与可计数的持续体直接对应，新增作用是把格数转换为可学习的序列长度，一步运算是把一格含音高加后续空格数改写为一个冒号连接的整体。

#### 耦合记号、解耦记号与双向映射的对照

耦合切分把整音符 \(s_j\) 视作一个记号 \(z_j\)，词汇量随音高与长度组合膨胀。解耦切分定义细粒度字母表 \(\Sigma_{Dec}\) 为音高字符与单竖线的并集，并以映射 \(\phi\) 把耦合符号展开为音高加多根竖线的子序列，目标序列 \(z\) 为各子序列首尾相接。以潢接三根竖线为例，耦合记号为一个整体，南接两根竖线为另一整体，解耦则把潢、南与每根竖线拆成独立记号，序列变长但单步视觉对应更直接。评估与训练切分无关，耦合预测经 \(\phi\) 展开后按解耦口径算误差，解耦预测经逆映射 \(\phi^{-1}\) 重组后按耦合口径算误差。

这种拆分隔离了未知音高的代价，若某伴奏音高在训练册从未出现，耦合会判整音符错误，解耦仅错音高字符而竖线仍对，逐点误差更贴近人工校对量。时值竖线在三类刻中形态一致，跨册共享程度高于汉字字形，这是解耦在跨域下增益更显著的直觉。另一组术语组合为定音高刻、相对音高刻与伴奏刻，前两者分别记录固定律字与相对宫的级数，后者记录鼓点，3 流并行构成完整演奏信息，新增作用是保留列语义以便分列评估。温度等采样超参原文未披露，此处不作补充。

### 留一册跨域划分、图像尺寸与优化配置

评估采用留一册跨域协议，每折用四册训练并留一整册作测试，验证集取自各训练册 10% 页面按比例抽取。这种划分刻意放大书写风格与版式差异，验证集为域内表现，测试集为域外表现。Book5 仅含定音高刻，Book3 伴奏列出现在第四列而非第三列，这类版式偏移在训练册中罕见，留一册时必然暴露。

#### 彩色缩放、灰度条带与宽高比保持的分工

图像预处理分两路，检索阶段用彩色图缩放到 640×640 像素，以适配预训练检测器要求，识别阶段把切出条带转灰度并把宽固定为 64 像素，高按宽高比动态调整，避免纵向压缩改变空格计数。一组术语组合为彩色缩放、灰度条带与宽高比保持，前者保留墨色与格线色彩线索以利定位，中者去除色彩干扰以突出字形与空格，后者维持纵向格数与横向笔触比例。三者搭配使定位与识别各得其所，新增作用是隔离尺度变形对时值计数的影响，一步运算是按原宽高比由固定宽反推目标高。

检测用 YOLOv8 小型结构约 11M 参数量，以 COCO 预训练权重初始化，最多训练 500 轮并以验证集为据在 25 轮无提升时早停，默认优化配置并辅以色彩抖动、平移与水平翻转增强。原文仅说明以 COCO 预训练权重初始化，未披露冻结范围与训练耗时，单页推理耗时与显存占用亦未披露，复现需实测，不可把整批训练耗时当作单页时延。

识别对比卷积循环网络与变换器两类结构，前者为四层卷积加最大池化下采样后接两块双向长短期记忆层，激活用斜率为 0.2 的泄漏修正线性单元。后者共享同款卷积，解码器为三层变换器，嵌入维度为 256，八个注意力头，隐层尺寸为 512，丢弃率为 0.1。两者均最多训练 500 轮并以验证集为据在 30 轮无提升时早停，优化器均为 Adam，学习率分别为 \(3 \times 10^{-4}\) 与 \(1 \times 10^{-4}\)，变换器另以 20% 概率使用带噪声教师强制并叠加几何、形态、对比度与模糊噪声增强。

#### 平均精度、符号错误率与阈值动作的对照

指标分两组，检测用交并比阈值 \(\tau = 0.5\) 下的平均精度与在 \(\tau \in [0.50, 0.95]\) 以 0.05 步长共十档阈值上先按类平均再跨类平均的均值。交并比等于阈值时计为命中，高于阈值同样计为命中，仅低于阈值计为未命中，十档结果平均后得到均值。识别用符号错误率，即预测序列与真值序列的最小插入删除替换数除以真值长度，耦合口径在整体音符域计算，解耦口径在音高加单竖线域计算，后者更接近校对工作量。

预测与真值先经映射统一到同一评价域再算误差，耦合训练的预测经映射展开后可按解耦口径评估，解耦训练的预测经逆映射重组后按耦合口径评估，保证训练切分不同仍可比。训练时解码方向固定从前向后，推理时自回归生成，不存在反向采样，检索指找回刻位置，转录指输出符号序列，两者串联而非融合。所给材料未见附录，附录细节无法核对。

### 域内外误差、定位精度与整页串联退化

评测公平性建立在三点之上，识别阶段先用标准框隔离转写能力，检索阶段独立报告定位精度，整页阶段再用预测框串联衡量传播。验证集反映域内上限，测试集反映未见整册的域外能力。符号错误率按真值长度归一化，检测均值先在 10 档交并比阈值上平均再跨类平均，跨书均值与过滤后均值分开报告，避免幻觉框拉高总数。

#### 识别架构与切分策略的跨域对比

下表提炼标准框下最具区分度的四个数值，覆盖架构差异与切分差异，数值与单位同格书写以便直接核对校对量，表头不单独设单位列以免替代同格单位。

| 条件 | SERCou |
| --- | --- |
| CRNN 在 Book4 测试集 | 12.3% |
| TR 在 Book4 测试集 | 77.3% |
| CRNN 在 Book2 耦合切分 | 27.4% |
| CRNN 在 Book2 解耦切分 | 4.7% |

表中 Book4 测试集上变换器达到 77.3%，而卷积循环网络仅为 12.3%，差距超过 60 个百分点。Book2 上同一卷积循环网络仅切换切分便从 27.4% 降至 4.7%，说明把音高字符与竖线拆开可建立更直接的视觉对应。变换器在验证集尚具竞争力，域外全面落后，符合小数据下变换器难于泛化的判断，教学例子是 Book4 的极端分化。

下图按切分与架构展开耦合口径误差的箱线分布，每个箱体汇总全部五册并按刻类型拆分，纵轴为耦合口径符号错误率，横轴为耦合与解耦两种切分，红色为卷积循环网络，绿色为变换器，可直观比较中位、箱体高度与须线范围。

[![原论文 Figure 4：Comparison between CRNN and TR under Cou and Dec tokenizations.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a06743f27315/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a06743f27315/figure-3.png)

*论文图 3：耦合与解耦切分下两种架构的符号错误率箱线分布，箱体按刻类型在全部五册上展开（原论文 Figure 4）。*

图中左侧耦合切分下红色箱体中位与箱高均明显低于绿色，右侧解耦切分下红色箱体进一步下移并收窄，绿色箱体仍高且分散。红色在解耦侧约 40% 处出现空心离群点，对应正文所述 Book1 伴奏 40.2% 的未见音高情形，该点耦合口径虽高但解耦口径仅为 5.9%，证实误差被隔离在音高字符而不破坏竖线。不同峰位的曲线须分开看，不可称全面高于。

#### 检索精度与整页串联的瓶颈

下表为目标检测在各测试册上的定位精度，平均精度阈值为 0.5，均值在 0.50 至 0.95 共 10 档上平均，缺失类别以横线表示而不计零，避免后列左移。

|  | Book1 | Book2 | Book3 | Book4 | Book5 | Avg |
| --- | --- | --- | --- | --- | --- | --- |
| AP50,Abs | 99.5 | 99.5 | 99.5 | 99.5 | 92.3 | 98.1 |
| AP50,Rel | 99.5 | 99.5 | 99.5 | 99.5 | - | 99.5 |
| AP50,Acc | 88.1 | 99.4 | 34.0 | 99.5 | - | 80.3 |
| mAP50:95 | 89.0 | 94.5 | 73.7 | 93.2 | 83.2 | 86.7 |

表中定音高与相对刻在多数册上达到 99.5，伴奏刻波动剧烈，Book3 仅为 34.0，因该册伴奏列独处第四列而非第三列，位置先验失效导致大量漏检。均值从 99.5 量级跌至 86.7%，反映手写格线难以输出像素级完美边界，但 94.5% 的 Book2 峰值与主体落于 0.9 至 1.0 区间的 2,992 个样本说明裁剪已足够支撑转写。

下表提炼整页串联后解耦口径的关键数值，覆盖未过滤与过滤缺失类别两种统计，数值与百分号同格以保留完整单位。

| 条件 | SERDec |
| --- | --- |
| Book5 未过滤合计 | 113.3% |
| 未过滤全局均值 | 26.4% |
| Book5 过滤后 | 8.3% |
| 过滤后全局均值 | 5.4% |

表中 Book5 未过滤合计高达 113.3%，因该册本无相对与伴奏列而检测器仍输出幻觉框，插入错误使分子超过分母，未过滤全局均值被拉高至 26.4%。以最小人工监督过滤掉该册不存在的类别后，Book5 误差降至 8.3%，全局均值降至 5.4%。Book1 与 Book3 伴奏整页误差分别高达 28.1% 与 12.7%，与上表定位最差两处一一对应，证实检测为关键瓶颈。

### 假设边界、部署代价与复现前提

方法隐含三项假设，每格至多一符号且无格内细分，单格在转换中统一视作四分音符，方格框由行与刻交集自动生成。若格线严重弯曲、墨迹粘连或抄写错位，交集框将偏移，竖线计数易错。检测类别仅三类且默认每册三类并存，Book5 缺两类时仍输出多余框，必须引入册级先验过滤，这是 113.3% 降至 8.3% 的前提。层级标注按自上而下与自右向左的读谱顺序组织，标题与刻组先分大列再逐级细分，该顺序决定转录序列的排列依据。

#### 版式偏移、未见符号与定位瓶颈的对照

跨域例外须逐组辨认，Book3 伴奏列出现在第四列而非第三列，定位平均精度跌至 34.0%，而其余各册伴奏列多在 88.1% 至 99.5% 之间，同一指标下差异显著。卷积循环网络解耦模型在 Book1 伴奏列上耦合口径为 40.2%，解耦口径为 5.9%，同一划分下两者对照显示竖线仍对，仅音高字符出错。定位不准会向后传播，Book1 与 Book3 伴奏整页误差偏高与定位偏低直接对应，不可把多因素同变归于单项，须先保定位。

同一划分同一指标下的成对数值更能说明选型，Book4 上耦合口径下变换器为 77.3%，卷积循环网络为 12.3%，两者差距显著且条件一致。Book2 上卷积循环网络由耦合切分切换至解耦切分后，耦合口径由 27.4% 降至 4.7%，同一模型同一测试册仅改变切分方式，改进可归于切分。上述两组均在留一册测试下取得，验证集表现均明显优于域外测试，不可将验证集最优直接视为整页可用。

整页流程中 Book5 因缺相对音高与伴奏两类而出现多余检出，整页解耦口径误差为 113.3%，以人工过滤剔除本册不存在的类别后降至 8.3%，全局均值由 26.4% 降至 5.4%，分母变化会改变均值方向，须分清过滤前后口径。定位噪声的敏感性在交并比超过 80% 后衰减可忽略，而绝大多数检出集中于 0.9 至 1.0 区间，样本数为 2992，少量低交并比区间样本数仅为个位数至数十，整体稳健性仍由高交并比主导。

#### 资源状态、复现划分与选型建议的分工

未验证条件包括重度污损、缺页与跨馆藏风格，变换器在小数据下域外退化显著，卷积循环网络更稳健但仍在 Book1 伴奏未见音高处暴露短板。延迟、实时率与显存原文未披露，两阶段串行与逐刻自回归解码的吞吐未量化，640×640 像素输入与 64 像素宽条带的计算代价需复现实测，不可把整批训练耗时当作单页时延。训练目标与推理方向须区分，前者学习映射，后者自回归生成，检索与融合须区分，此处仅为检索后转录。

工程上解耦切分在各册各指标一致优于耦合且能隔离未知符号，宜作默认，检测与识别串联而非融合，优化须先保定位。一组术语组合为解耦切分、定位精度与人工过滤，前者隔离未知音高而保留竖线，中者保证切块质量以免误差传播，后者剔除本册不存在类别的框，三者搭配使整页误差可控，新增作用是以少量先验换取全局均值大幅下降。

代码与数据集作者仓库当前可用，第三方识别工具仅证明论文提及。权重是否提供下载与系统是否可直接运行原文未明确，复现需按留一册划分重训并以 10% 页面作验证，不可直接复用单册权重跨馆应用。所给材料未见附录，选型应以符号错误率对应的校对量为准，解耦口径更贴近人工订正负担。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与声学帧率，研究对象为乐谱图像，检索输入为 640×640 像素彩色图，识别输入为灰度条带且宽固定为 64 像素，高按宽高比自适应，单格在转换中视作四分音符时值
- **训练与评测数据**：俗乐源谱五册共 403 页，Book1 为 143 页，Book2 为 36 页，Book3 为 66 页，Book4 为 108 页，Book5 为 50 页，共 1,345 个刻与 83 个标题段，留一册交叉验证，每折用四册训练并取各训练册 10% 页面作验证，测试为未见整册
- **算力与训练耗时**：原文未披露 GPU 型号与数量，YOLOv8 小型结构约 11M 参数量并以 COCO 预训练权重初始化，两类模型均最多训练 500 轮，检测早停耐心为 25 轮，识别早停耐心为 30 轮
- **核心超参数与配置**：卷积循环网络为四层卷积加两块双向长短期记忆并以斜率 0.2 泄漏修正线性单元激活，学习率为 3e-4，变换器解码器为 3 层嵌入维度 256 与 8 注意力头隐层 512 丢弃率 0.1，学习率为 1e-4，带噪声教师强制概率为 20%，检测阈值为 τ 等于 0.5，平均精度在 0.50 至 0.95 以 0.05 步长共 10 档平均
- **推理速度与部署开销**：原文未披露延迟与实时率及显存占用，推理为先检测后逐刻转写串行执行，交并比超过 80% 后符号错误率退化可忽略，主体检测落于 0.9 至 1.0 区间共 2,992 个样本
- **开源产物与协议状态**：作者仓库当前可用，已公开代码与数据集，地址为 <https://github.com/carlospm12/handwritten-jeongganbo.git>，第三方文字识别工具链接仅证明论文提及，不证明作者开源
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一 Book2 测试折同一 SERCou 下 CRNN-Dec 为 4.7% 显著低于 CRNN-Cou 的 27.4%，解耦收益跨书一致。

- 核心优势：首个手写正间谱五册 403 页层级标注数据集，含包围盒逐格音高与 MusicXML 转换并已公开发布。

- 核心优势：绝对与相对刻 AP50 多书达 99.5%，过滤后整页 SERDec 全局均值 5.4%，金框与预测框 IoU 超 80% 后退化可忽略。

- 主要短板：Book3 伴奏因第四列版式偏移 AP50 仅 34.0% 并传导为整页 12.7%，Book5 缺类误检致合计 113.3% 暴露版式先验与类别封闭假设失效。

- 主要短板：损失函数类型批量大小训练硬件时长与超参搜索范围均未披露，限制独立复现完整性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
