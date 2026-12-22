---
title: "Mind the Gap: Unraveling Cross-Modal Interference and Evidence Attribution in Omni Models"
date: 2026-12-22
draft: false
tags: [音视频问答, 基准设计, 基准测试, 模型评估, 全模态模型]
categories: [论文速递]
description: "OEABench 用最小充分证据集和十种有向任务检验全模态模型能否按题目联合使用视觉、语音语义、非语音声音与副语言证据，结果显示总体宏平均领先的模型仍在方向反转、缺失证据与冲突文本下暴露明显依赖与干扰代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.19105"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多模态模型能否真正联合使用所需证据"
paper_digest_original_title: "Mind the Gap: Unraveling Cross-Modal Interference and Evidence Attribution in Omni Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.19105v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.19105v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.19105v1.pdf"
paper_digest_version_manifest_sha256: "299374c7fc794d1b42f8d5d34c05737a6cdf75fb6db95318d916535adefd5b77"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"model_family","id":"model_family.omni-multimodal","label":"全模态模型"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "OEABench 用最小充分证据集和十种有向任务检验全模态模型能否按题目联合使用视觉、语音语义、非语音声音与副语言证据，结果显示总体宏平均领先的模型仍在方向反转、缺失证据与冲突文本下暴露明显依赖与干扰代价。"
paper_digest_reader_sections: [{"heading":"联合理解不等于各模态都能单独答对","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"最小充分证据集把定位线索与答案证据分开","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三段式视听组合如何压低单模态捷径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"十种任务上的准确率差异与方向不对称","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"错误选项来源揭示关联错误与内容混淆","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"删去证据与加入冲突文本后的失准","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据依赖、评测规模与复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meituan","Zhejiang University"],"name":"Wenxu Jia"},{"affiliations":["Meituan","Zhejiang University"],"name":"Zihan Zhang"},{"affiliations":["Meituan","Zhejiang University"],"name":"Yongbo He"},{"affiliations":["Zhejiang University"],"name":"Yihang Zhang"},{"affiliations":["Meituan"],"name":"Linjun Li"},{"affiliations":["Meituan"],"name":"Wenshi Chen"},{"affiliations":["Zhejiang University"],"name":"Tao Jin"}]
paper_digest_abstract_sha256: "d32d35078ad17150b073b090a58ff35b0e031c05606cebf6e9643a6e890612c7"
paper_digest_sidecars: {"citation.bib":{"sha256":"71bc2a19671282658a67914a699d30790aea378d1f488ec3417f07be9b64db57","url":"/audio-research-portal/client/papers/2026-12-22/2612-19105/citation.bib"},"citation.json":{"sha256":"c5b07991e7645a9ed0949935a71d451690dcfaeba37c5f8482c66d81816f88d6","url":"/audio-research-portal/client/papers/2026-12-22/2612-19105/citation.json"},"citation.ris":{"sha256":"62de1580a3fff45289e8ce9f8269463a27db953db9b57834fa63ca9233f36f2f","url":"/audio-research-portal/client/papers/2026-12-22/2612-19105/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f65244afbfdea01e22d6e9bd2f90268cb18c470e82f49a6acc0fccbff357b7b2","url":"/audio-research-portal/client/papers/2026-12-22/2612-19105/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "3b514bd69ee1036652284057212dcf7e1c6071110963e51c1cecf00b7cd750cc"
paper_digest_api_reader_plan_sha256: "318f83e0787cd61881a4bb49a315ee4f5bf1743eae2842c20fff600bbf5f2101"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "dceb8afc1a0fa07efbe7c7126d5c4c5ddc729aa32c5a66ec51ed533f8c7d6730"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c823a54d7b4326c3c6d6ca20c9117a2b63198d8358fb18b1df6ee7ef6dac28b7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "78939b517d5f8955de54679663b2ce2b545ccc30f3ee9f99916db3797187aee0"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "524e8dd2cc03c902ff990ec71b589506db02da5f48424c096bb159dd9a697403"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多模态模型能否真正联合使用所需证据

> 英文题目：*[Mind the Gap: Unraveling Cross-Modal Interference and Evidence Attribution in Omni Models](https://arxiv.org/abs/2612.19105v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal) → [全模态模型](/audio-research-portal/papers/?concept=model_family.omni-multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.7/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Wenxu Jia：Meituan；Zhejiang University
- Zihan Zhang：Meituan；Zhejiang University
- Yongbo He：Meituan；Zhejiang University
- Yihang Zhang：Zhejiang University
- Linjun Li：Meituan
- Wenshi Chen：Meituan
- Tao Jin：Zhejiang University

## 📌 核心摘要

**问题与瓶颈：** 全模态模型同时接收文本、图像或视频与音频，但“能分别感知”不等于“会按问题要求把不同证据关联起来”。自然音视频中，视觉动作、说话内容和非语音声常彼此提示同一答案，模型即使忽略指定证据也可能答对，现有按整体准确率报告的结果会掩盖这种捷径和跨模态干扰。OEABench 针对的正是这一点：它用视觉内容 V、语音语义 S、非语音声音 N 与副语言属性 P（情绪、语速、响度、声音性别）构造有向问题，并要求一个证据类型定位相关片段、另一个类型给出答案。

**核心思路与方法架构：** 论文以最小充分证据集（Minimal Sufficient Evidence Set，MSES）界定每题所需的互补证据，再将 V、S、N、P 的 5 种组合双向拆成 10 个有向任务，共 5,154 题。构造时把三个短视频段的原声替换为对齐的语音与非语音混合，视觉事件和可听事件有意解耦，并记录每个干扰项来源；推理时模型只收到完整音视频、问题和普通选项，输出单选匹配或多选精确集合匹配，参考证据与来源标签不进入提示。该工作不训练新模型，也没有检索模块或相似度阈值。

**关键实验与核心代价：** 评测采用冻结模型的前向推理；构造代价体现在三段音视频拼接与多阶段校验，抽样 200 个视频描述和 400 个问答的人工评估描述准确率约为 98%、问答准确率为 100%，用 Whisper Turbo 比较合成语音与源文本得到的词错误率（WER，↓）为 1.74%。原文未提出新方法，故不设方法对最强基线的比较；主结果用表 2 的宏平均 Full accuracy（完整输入准确率，%）汇总 10 个有向任务，在摘录中可逐行核对的完整开放权重行中，VideoLLaMA 2.1-AV 为 25.8%，高于 Baichuan-Omni 1.5 的 21.6%，其余行摘录不完整，不能据此判定全表最优。方向不对称直接可见：同一 Qwen2.5-Omni 的 N→S 为 82.6%、S→N 为 22.1%，均为 Full accuracy。表 4 跨 10 个开放权重模型的平均显示，目标证据移除后仅选弃权项 U 的比例（%）在副语言目标为 72.9%、在非语音目标为 8.2%，说明模型识别缺失非语音答案更弱，但该比较按不同目标分别统计。固定音视频、问题、选项和参考答案的 1,858 个配对问题上，Gemini 3.6 Flash 的准确率从完整输入的 69.9% 在一致文本下升至 92.1%，冲突文本下总体下降，四个模型原有正确回答的反转率为 56.5%–91.7%。

**适用边界与深读导览：** 结论成立在受控三段拼接、指定素材与所列模型版本的条件下，不能直接外推到自然长视频、未说明的其他语言或实时交互部署；人工质检仅覆盖抽样，表 4 的拒答实验只含 10 个开放权重模型，文本干预只含 4 个模型和 1,858 个配对问题。深读时应重点核查 MSES 是否真正阻断单模态捷径、干扰项来源与真实错误是否一致，以及缺失证据拒答和冲突文本反转是否由同一套模型覆盖范围支撑。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 联合理解不等于各模态都能单独答对

多模态模型能够同时接收视频画面、语音波形、非语音环境声和文字，评测重点在于它能否按题目要求把不同证据联合起来。许多问题先用一种证据定位相关片段，再由另一种证据给出答案：例如先看穿红衣服的人或某个可见动作，确定问的是哪一段，再听该段实际出现的声音；或者先用一句语音锁定场景，再看画面中的物体属性。分别测语音、环境声或画面识别，覆盖各自的感知能力；跨来源关联则需题目规定证据组合。

自然场景中的线索常彼此相关，模型可能借助共现捷径答对，实际使用的证据与题目要求存在偏差。竞争线索更值得关注：画面动作、语音内容或文字描述可能共同指向目标证据之外的另一答案。已有分析指出，模型可能偏重某一模态；内部表征所含的信息与最终回答之间也可能存在落差。因此需要记录每道题的必要证据、干扰项来源和答案角色，分数之外还看这些来源信息。选项来源标注把错误分成片段关联错误、模态内幻觉和跨模态幻觉：前者把真实内容配到错误片段，中者在目标模态内改动关键细节，后者由另一模态暗示目标证据之外的内容。这样，同一道答错题可以区分定位偏差、细节误读和竞争模态越权。

音频内部还需要拆开看。同一段波形既承载说了什么，也承载情绪、语速、响度和说话人性别等副语言属性，同时还混有与语音无关的环境声。OEABench 因此区分视觉内容 V、语音语义 S、非语音声音 N 和副语言属性 P，并用有向任务 X→Y 表示 X 负责定位、Y 负责回答。这里的箭头表示题目中的证据分工；训练时的前向或反向梯度、采样顺序属于另一层面的概念，反向任务则表示同一对证据交换角色。论文的评测对象是现成模型在受控证据组合上的表现，方法范围限于基准构建与评测分析。

### 最小充分证据集把定位线索与答案证据分开

最小充分证据集（MSES）是全文的约束核心。对一道题和固定候选答案，完整证据集使兼容答案只剩一个；删去其中任一必要证据后，兼容答案会超过一个。这里的证据单元同时记录模态、来源、时间跨度和具体内容。一个视觉动作、一句语音或一段环境声需要与其他证据配合，才能唯一确定答案；题目由此具备检验联合理解的资格。

作者把证据分为 V、S、N、P 四类，并采用 V-S、V-N、S-N、V-P、N-P 5 种组合，每种交换线索与答案角色，得到 10 种有向任务。例如 V→N 用可见活动定位片段，由同期非语音声音回答；N→S 用某个声音锁定片段，再问该段实际说了什么；P→N 则由副语言属性定位，再判断非语音声音。反过来，同一对证据可以形成 N→V、S→N 或 N→P。角色交换改变了模型需要定位的上下文和需要读取的内容，任务含义也随之变化。

论文的构造流程把材料采集、3 段组合和题目生成串起来。下面的流程图概括了三类来源、受控混合以及按 MSES 生成问题、干扰项和质量校验的顺序，颜色对应 V、S、N、P 四类证据；图示范围覆盖基准构建步骤，评测模型内部编码器结构属于另一层面。

![原论文 Figure 3：OEABench construction pipeline.](/audio-research-portal/images/papers/2612.19105/figure-2-407ca675a46adda4.png)

*论文图 2：三段式材料采集、受控视听组合与问题校验流程（原论文 Figure 3）。*

流程从左到右分为三部分：先收集视频片段、IEMOCAP 或合成语音以及 ESC-50 非语音录音；再把每个样本的 3 段画面分别配上语音和非语音并做时间对齐与混音；最后指定线索和答案角色，生成问题、选项与带来源标注的干扰项，再经跨模型核验、自动语音识别核验和抽样问答审查。图中 S→N 例子把“Suppose I hear bells ringing?” 作为定位线索，把实际狗叫作为答案证据。

评测阶段所有模型保持参数固定，按统一输入协议直接推理。被测模型接收完整视听输入、问题和选项，参考答案、证据标注与干扰项来源在评测时隐藏。单答案题按选项匹配计分，多答案题按预测集合与参考集合的精确匹配计分，正确选项数量由隐藏的答案结构决定。训练方向、检索和融合作为独立变量；所有比较均在冻结模型与统一输入协议上完成。

### 三段式视听组合如何压低单模态捷径

#### 材料与 3 段对齐

材料池包含 2,129 个筛选后的 Panda-70M 短视频片段，要求画面有单一、清楚且自成一体的动作或事件；语音来自 IEMOCAP 录音与 Qwen3-TTS 合成，覆盖情绪、语速、响度和说话人性别；非语音录音来自 ESC-50 的 40 多个声音事件类别。视频、语音和非语音先经过技术质量、可懂度和组合适配筛选，并保留来源与标签供后续核验。

每个受控样本把 3 段短视频与各自配对的语音、非语音录音拼接并时间对齐，替换原视频音轨。对每段画面先列出 5 个与场景相容的候选非语音，这些声音需与画面主体正在进行的动作保持直接发声上的分离，以便既保持场景合理，又切断“看见什么就必然听到什么” 的捷径。合成语音可故意与画面或环境声冲突；语速和响度通过相对基准录音的控制生成，语速按去除首尾静音、保留内部停顿后的词数与时长计算，性别标签来自说话人元数据或合成语音属性。

#### 干扰项、校验与任务分布

选项除正确答案外，还按来源分为其他片段的真实内容、保留上下文但改动关键细节的近内容干扰项，以及由另一模态暗示的跨模态幻觉干扰项；同一题中，各非目标模态抽取的干扰项数量相等。质量校验抽样检查 200 个视频描述和 400 个问答对，覆盖 10 种任务，报告约 98% 的描述准确率和 100% 的问答准确率；合成语音由 Whisper Turbo 与源文本比对，词错误率（WER）为 1.74%，情绪与非语音事件还需多个模型判断一致并经人工复核。这些指标衡量数据质量与可懂度，与听众主观评分属于不同口径。

原文报告 OEABench 共含 5,154 个问题，分布于 10 种有向任务。环形图内环表示目标模态，外环表示具体任务及其题数；各任务题数存在差异，后续宏平均与按样本合并需要分别理解，各任务百分比与总体逐题准确率属于不同汇总口径。这里先看数据构成，具体模型结果留到后文。

![原论文 Figure 2：Benchmark questions by target modality (inner ring) and task (outer ring).](/audio-research-portal/images/papers/2612.19105/figure-1-c56d102696498686.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 1：按目标模态和十种有向任务汇总的问题数量环形图（原论文 Figure 2）。*

图中可完整辨认的外环任务包括 S→N 504 题、V→S 543 题、N→S 680 题和 P→V 700 题，内环可见目标模态 S 的扇区。这些可见计数显示任务规模存在差异；完整十任务分布见原文图 2。后续宏平均与按样本合并需要分别理解。外环与内环分别对应任务和目标模态两个层级，两者含义独立。

### 十种任务上的准确率差异与方向不对称

#### 评测口径与总体差距

实验评测 10 个开放权重模型和 7 个专有全模态模型，输入均为完整视听流、问题与选项，参考答案及选项来源在评测时隐藏。原文表 2 报告各任务完整准确率，最后一列宏平均先对每道题计分，再让 10 种任务各占相同权重；这一口径以任务等权汇总，把 5,154 道题按样本数合并加权属于另一口径。视觉目标题要求精确集合匹配，单答案题按选项匹配，多答案题同样要求精确集合匹配，正确选项数量保持未知。Qwen3-Omni 的评测版本为 Qwen3-Omni-Instruct。

在展示的 17 个模型中，Gemini 3.6 Flash 的十任务宏平均最高，为 61.0%；Doubao Seed 2.1 Lite 为 51.2%，Qwen3.8-Omni-Flash 为 47.2%，开放权重模型中 Qwen3-Omni 的 37.8% 最高。总体高分与各任务均衡程度分别观察：Gemini 3.6 Flash 的 P→N 为 32.7%，V→S 达到 92.6%。这些总体与局部数值都应与宏平均口径一起理解。

#### 关键对照与代价

下面从正文报告的关键比较中抽取同一评测协议下的数值，重点看同一模型在不同目标、不同证据角色下的差距。该表提供便于入门的摘要，原文表 2 的完整 17 个模型逐任务结果仍是主表；表中各题精确集合匹配与单答案匹配的计分口径保持不变。表中所有准确率均为百分比。

| 模型 | 任务或比较条件 | 准确率 |
| --- | --- | --- |
| MiniCPM-o 4.5 | 视觉线索→非语音声音（V→N） | 38.5% |
| MiniCPM-o 4.5 | 视觉线索→副语言属性（V→P） | 47.7% |
| Qwen2.5-Omni | 非语音→语音（N→S） | 82.6% |
| Qwen2.5-Omni | 语音→非语音（S→N，原文称反向） | 22.1% |
| VideoLLaMA 2.1-AV | 非语音→语音（N→S） | 0.1% |
| VideoLLaMA 2.1-AV | 语音→非语音（S→N，原文称反向） | 13.3% |
| Qwen3-Omni | 语音→非语音（S→N） | 52.4% |
| Qwen3-Omni | 视觉→非语音（V→N） | 31.8% |
| Qwen3-Omni | 副语言→非语音（P→N） | 10.0% |
| MiniCPM-o 4.5 | 语音→非语音（S→N） | 42.2% |
| MiniCPM-o 4.5 | 副语言→非语音（P→N） | 18.6% |

这组比较显示，非语音线索→语音语义（N→S）的高分（如 Qwen2.5-Omni 的 82.6%）与模型在非语音或副语言目标上的表现存在明显差距；同一对证据交换角色也会造成显著不对称，例如 Qwen2.5-Omni 在 N→S 为 82.6%，到 S→N 为 22.1%。当答案同为非语音时，Qwen3-Omni 从 S→N 的 52.4% 降到 P→N 的 10.0%，MiniCPM-o 4.5 也从 S→N 的 42.2% 降到 P→N 的 18.6%，说明弱项落在特定证据关联上，笼统归为“听觉差” 会掩盖差异。

### 错误选项来源揭示关联错误与内容混淆

#### 错误选项的分母与两类混淆

错误分析转向模型选错的选项，与只统计答对题的总体准确率形成互补。原文表 3 将各任务错误选项按目标模态汇总，分为其他片段的真实内容、目标模态内改动细节的近内容干扰项，以及由另一模态暗示的跨模态干扰项。百分比的分母是错误选项选择次数；题目数或参考词数是另一类分母。同一道多答案题若选错多个选项，每个错误选项各计一次。因此该表描述“错的时候偏向什么来源”，总体错误率则回答另一问题。

片段关联错误与内容混淆是两类问题。原文报告，在 N→S 任务上，Qwen3.8-Omni-Flash 和 Gemini 3.6 Flash 分别达到 79.5% 和 52.4% 准确率，但在各自错误选项中，其他片段的真实语音分别占 87.1% 和 90.1%；模型保住了“说了什么”，却把它挂到错误片段。另一方面，Gemini 3.6 Flash 在 S→V 达到 77.5%，其他片段选项占其错误选项的 0.6%，近内容视觉干扰项却占 34.9%，显示上下文定位正确后，属性或动作细节仍可能出错。

跨模态干扰还表现出模型特有的来源偏好。对 S→N 与 P→N 任务，Gemini 3.6 Flash 的错误选项里由视觉暗示的声音分别占 83.0% 和 61.7%；Baichuan-Omni 1.5 在 S→N 的错误选项里由语音暗示的声音占 89.8%。这些比例以错误选项为分母，表明竞争模态会具体改写模型给出的声音内容，其作用延伸到背景干扰之外。

#### 单题示例中的来源替换

下面的单题示例属于 S→V。题目用语音“Her earrings are tiny studs” 定位片段，随后要求回答该片段的视觉描述；目标画面实际显示女性佩戴圈形耳环，而语音本身和风声分别能诱发不同的视觉干扰项，把“该看什么” 和“被哪一来源带偏” 放在同一道题里。题目要求选出该片段的视觉描述，并按精确集合匹配计分。

![原论文 Figure S4：Figure S4. Errors in S →V .](/audio-research-portal/images/papers/2612.19105/figure-3-65ba0e407e7d91dd.png)

*论文图 3：语音线索下模型以耳钉或树枝描述覆盖真实圈形耳环的视觉错误示例（原论文 Figure S4）。*

图中参考选项 E 正确描述圈形耳环；Qwen3-Omni 与图中标作 Ming 的 Ming-Flash-Omni 2.0 选择了 A 的“小耳钉” 描述，这是由语音内容引发的 S→V 幻觉；MiniCPM-o 4.5 与 Gemma 4 选择了 C 的树枝摇摆，这是由目标片段风声引发的 N→V 幻觉。正确答案和两类干扰项都与画面片段有关，错误差别在于模型把哪一非目标模态来源当成了视觉事实。

另一道 N→S 题用鸟鸣类非语音锁定片段，再问该片段实际说了什么。目标录音中的非语音是乌鸦叫声，而语音内容只有很短的应答；这能检验模型会复述真正语音，还是把声音类别直接翻译成一句台词，同时观察画面来源的干扰项。题目仍给出全部选项并要求精确集合匹配，与耳环题一起构成方向对照。

![原论文 Figure S7：Figure S7. Errors in N →S.](/audio-research-portal/images/papers/2612.19105/figure-6-13200d30b1683209.png)

*论文图 6：乌鸦叫声线索下模型把声音含义写成台词而非实际语音的错误示例（原论文 Figure S7）。*

图中目标段实际语音是“Umm. Yeah.”，对应参考选项 J；Qwen3-Omni 与 Ming-Flash-Omni 2.0 却选择了 H 的“I can hear a bird cawing.”，即把非语音乌鸦叫声写成说话内容，属于 N→S 幻觉。该例与耳环题方向相反：前者由声音改写语音，后者由语音或风声改写视觉，说明跨模态干扰可以沿题目指定的任意方向发生。

### 删去证据与加入冲突文本后的失准

#### 证据缺失时的弃答

证据删除实验在题目中加入“无法根据所给证据确定” 这一弃答选项，再分别删除或中和线索证据与答案证据。副语言干预保留所说内容而替换为中性语音；语音语义干预则删除整条语音轨，连副语言信息一起移除。原文表 4 先按目标模态对同一目标下的任务级弃答百分比取平均；分母是所有可评分回答，单独选择弃答选项的回答计入弃答，同时选择弃答与普通选项的回答另作处理。

结果显示，模型对证据不足的识别随条件变化。副语言属性被中和后，目标为副语言属性的平均弃答率为 72.9%，而删除非语音答案证据后，目标为非语音声音的平均弃答率为 8.2%。在十个模型中，有九个在非语音目标上删除答案证据后的弃答率低于删除线索证据后的弃答率；Qwen3-Omni 对应 5.2% 与 32.2%。视觉目标中，VideoLLaMA 2.1-AV 在删除线索和删除答案后分别为 0.7% 与 36.8%，属于方向相反的例子；Qwen3-Omni 的 36.3% 与 16.5% 仍是删除答案后低于删除线索的同向对照。

#### 冲突文本如何改写选择

文本干预固定 1,858 道题，要求四个模型在 3 种条件下都能给出可评分回答：只给原视听输入、加入与媒体一致的一段描述、加入支持某个预设错误选项的冲突描述。媒体、问题、选项、选项顺序和参考答案均保持不变，指令要求模型只返回选项标签。原文用固定配对子集比较条件差异，一致与冲突条件下相对完整输入的宏平均任务准确率变化以百分点计；这一指标与绝对准确率、逐题合并后的百分比属于不同口径。

下面列出正文给出的总体分数，用来看一致描述能否帮助、冲突描述造成多大损失。这四个数值来自同一固定配对协议，属于汇总结果；逐任务结果与错误选项来源分析提供更细的层次，完整 5,154 题上的宏平均属于另一评测范围。表中数值均为准确率百分比。

| 模型 | 完整视听输入 | 一致描述 | 冲突描述 |
| --- | --- | --- | --- |
| Gemini 3.6 Flash | 69.9% | 92.1% | 32.8% |
| Qwen3-Omni | 35.4% | 85.4% | 3.8% |

一致描述让四个模型的总体准确率都上升，冲突描述则让它们都下降；Gemini 3.6 Flash 从 69.9% 升到 92.1% 后又降到 32.8%，Qwen3-Omni 从 35.4% 升到 85.4% 后只剩 3.8%。更关键的是错误内容跟着冲突文本走：跨模型看，文本支持的干扰项占全部冲突错误选项的 85.5% 至 97.9%，占“原本答对、冲突后答错” 转变的 89.7% 至 99.5%；副语言目标上，新近答错的回答有 99.2% 至 100% 选择了文本支持的干扰项。二者分别以全部冲突错误和完整输入正确到冲突错误的变化为分母；总体错误率采用另一口径。

这些冲突描述针对某个预设错误选项定制；自然场景中的随机噪声属于另一类干扰。结果证明模型容易被文本引导，换算成日常使用中的错误率时需另设条件。副语言目标上新近错误几乎都追随文本，尤其说明原本对声音属性的正确判断可能很脆弱。部署时若同时提供文字摘要或外部说明，需要检查文字对实际音频证据的覆盖风险，评测范围也应覆盖带文字输入的条件。

### 证据依赖、评测规模与复现边界

#### 效度检查与统计边界

最小充分证据集的效度在附录中另做了检查：每个任务抽 200 题，比较完整输入、删除线索和删除答案。删除答案后，36 个模型与目标组合的原始答案匹配率全部低于对应均匀选项参考，视觉目标为 0.4% 至 9.9%，语音目标为 0.5% 至 3.0%，非语音目标为 0.8% 至 10.8%；删除线索后多数低于 3 分之一片段猜测参考，剩余三个接近该参考。这说明缺失答案条件下其他模态的替代作用有限；该检查每任务抽取 200 题并使用固定匹配样本，全量置信区间需要更大规模重复运行。

这项验证使用固定匹配子集，要求完整输入、删除线索、删除答案以及仅问题对照都能得到可评分回答，因此比较对象是同一批题在保留其他模态时的原始答案匹配率；完整基准上的总体准确率属于另一指标。删除答案时的均匀选项参考按每题选项数取倒数后平均；删除线索时的三分之一片段猜测参考假设 3 段真实内容都能被识别，并赋予每段相同概率。它衡量缺失证据条件下保留模态对目标证据的替代能力；模型感知能力需要单独测量。

实验结果的统计边界也需要保留。主表、错误来源、弃答和文本干预均以点估计或宏平均报告，重复运行方差、置信区间或显著性检验尚缺；人工核查覆盖抽样的 200 个视频描述和 400 个问答对，合成语音质量主要依据自动词错误率与模型一致性。受控三段式组合、多项选择与精确集合匹配与开放场景的长音频、连续对话或多说话人重叠存在条件差异。因此这些结论用于定位证据使用失败；真实部署错误率需要另行测量。

#### 复现信息与工程判断

复现与部署信息在若干项目上保持未报告状态。原文未报告统一采样率、帧率或步长、码率、前瞻延迟、RTF、吞吐、显存、推理硬件和温度等采样参数；本概述按已报告内容记录。论文采用现成模型评测，范围限于特定模型版本或接口；运行耗时信息尚缺。所给材料对作者资源链接的支持不足，OEABench 数据、代码或权重的公开状态缺乏来源绑定；部分构造提示只给出示例，完整提示模板与解析细节仍需核对。

就工程选型而言，单个宏平均可作为一项依据；应同时查看题目所需证据组合、线索与答案方向、缺失证据时的弃答表现，以及加入冲突文字后对视听证据的坚持程度。OEABench 的价值在于把这些失败拆到证据角色、错误选项来源和干预条件下；内部机制与消除干扰的训练方法留待后续研究，由错误相关性推断模型因果回路需要额外证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露统一采样率、帧率或步长、码率、前瞻延迟与 RTF；评测音频由三段视频各自配对的语音和非语音录音混合对齐，合成语音经 Whisper Turbo 检查的词错误率（WER）为 1.74%。
- **训练与评测数据**：基准由 2,129 个筛选后的 Panda-70M 视频片段、IEMOCAP 语音、Qwen3-TTS 合成语音和 ESC-50 非语音录音构成三段式样本，共 5,154 个问题、十种有向任务；论文不训练模型，17 个开放权重或专有全模态模型均在固定输入上接受评测。
- **算力与训练耗时**：无模型训练阶段；原文未披露评测所用 GPU、CPU 或 TPU 的型号、数量、推理时长与能耗。
- **核心超参数与配置**：无模型训练超参数；评测采用完整视听输入、问题与选项，单答案题按选项匹配，多答案题要求精确集合匹配；温度、采样步数及解码参数原文未披露，不能按常见设置补写。
- **推理速度与部署开销**：原文未披露推理时延、TTFA、RTF、吞吐、显存或参数量开销；仅报告准确率、弃答率、错误选项来源及文本干预变化。
- **开源产物与协议状态**：论文未给出可确认的作者开源链接，也未说明 OEABench 数据、代码或模型权重已经公开；评测中的开放权重与专有模型不等于基准资源已开放。
- **附录与补充材料要点**：附录包含最小充分证据集的多模型验证（每任务 200 题）、按任务拆分的错误来源、1,858 题配对文本干预、构造与评测细节，以及跨模态错误示例；还说明候选数、均匀猜测参考和弃答口径。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.19105v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：用 MSES 形式化线索与答案证据的互补条件，并构造 V、S、N、P 的 10 个有向任务和三段解耦拼接流程。

- 核心优势：评测 17 个模型并报告方向不对称、错误来源及配对删除和文本干预，例如 Qwen2.5-Omni 的 N→S 为 82.6%、S→N 为 22.1%。

- 核心优势：合成语音以 Whisper Turbo 核对得到 1.74% WER，并记录干扰项来源和开展 200 条描述、400 个问答的抽样人工校验。

- 主要短板：OEABench 的数据集、代码与组合素材未提供获取链接且无开放承诺，外部团队无法逐题核查或复现实验。

- 主要短板：人工质检仅覆盖抽样且未报告复核人数与一致性，MSES 删除验证缺副语言目标，也未分析被评模型的预训练泄漏风险。

- 主要短板：主结果无置信区间、显著性检验或机会水平校正，拒答仅覆盖 10 个开放权重模型，文本干预仅覆盖 4 个模型和 1,858 题。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
