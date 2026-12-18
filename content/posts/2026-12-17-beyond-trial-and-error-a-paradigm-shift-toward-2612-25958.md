---
title: "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation"
date: 2026-12-17
draft: false
tags: [音视频生成, 生成模型, 注意力机制, 混合专家模型, 基准测试]
categories: [论文速递]
description: "PixVerse-Omni 用单一共享主干、双分支稀疏注意力和词元级混合专家把多模态参考与联合音视频生成放进同一流程，在公开偏好榜、V-Pitfalls 三评审汇总和 RBench 总体分上取得领先报告，但并列、样本覆盖、缺少独立音频指标和部署时延数据限制了结论外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.25958"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一全模态视频生成如何组织音画、稀疏计算与评测边界"
paper_digest_original_title: "Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.25958v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.25958v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.25958v1.pdf"
paper_digest_version_manifest_sha256: "d0b6ee098bc5dad9e2190e2eba0595535509b6574df14af6dc72c118eebb8c5d"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.generative","label":"生成模型"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "生成模型"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "PixVerse-Omni 用单一共享主干、双分支稀疏注意力和词元级混合专家把多模态参考与联合音视频生成放进同一流程，在公开偏好榜、V-Pitfalls 三评审汇总和 RBench 总体分上取得领先报告，但并列、样本覆盖、缺少独立音频指标和部署时延数据限制了结论外推。"
paper_digest_reader_sections: [{"heading":"长时多模态生成中，参考约束、音画一致与因果连续难以同时维持","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单一共享主干把文本、图像、视频与音频参考接入同一生成流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频参考如何经统一编码、稀疏主干与独立音频解码器走到输出","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四阶段训练如何从多模态先验转向参考控制与整段偏好","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"稀疏内核、受保护精度与通信重叠如何降低服务计算成本","index":5,"kind":"component","roleLabel":"核心机制"},{"heading":"4 条公开偏好赛道的领先伴随并列、区间重叠与快照边界","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"物理与因果 6 个维度的三评审汇总领先，但模型评审不等于人工听测","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"机器人任务的总体高分不覆盖操作、视觉推理与各类机器人形态","index":8,"kind":"result","roleLabel":"主实验验证"},{"heading":"从演示到可靠复现仍需补齐音画评测、长时一致性与部署证据","index":9,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Lionel Deng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Muyuan Lin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jason Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Muyao Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiran Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yinuo Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jingyi Chi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xinyue Deng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuanshu Hu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Henry Huang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuchen Jia"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zeyu Jiang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Power Law"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Nan Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Wenxi Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaoyu Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jack Lin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chengyu Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ethan Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jingyi Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaoran Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yiran Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuanxi Luo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jensen Ma"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhixia Pan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zimo Qu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuchen Ren"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Limpid Si"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jasper Tian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ruoxi Tian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chenyu Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuanchen Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yiran Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chenxi Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zimo Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yiran Ye"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kevin Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ryan Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zixuan Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jingran Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Snow Yuri"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Daquan Zhou"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Changhu Wang"}]
paper_digest_abstract_sha256: "53e59f4eb3cd5bf41dba9930255e6dbb122b2850fa7b2d85082bfafdb49a4e4f"
paper_digest_sidecars: {"citation.bib":{"sha256":"a1e29f5093297cbd580b48ee6d7c6b0255d45c4a248d87c160ad653773c76239","url":"/audio-research-portal/client/papers/2026-12-17/2612-25958/citation.bib"},"citation.json":{"sha256":"ed3cc7cb0de7f2ddde6d122d2c7a9ffca8f7c0aa0a2c0ba230847c3e4f6ec991","url":"/audio-research-portal/client/papers/2026-12-17/2612-25958/citation.json"},"citation.ris":{"sha256":"1dd1d81122e9a69031c0da296f660d0603cb3df8adb620e1cb20328d6c26313c","url":"/audio-research-portal/client/papers/2026-12-17/2612-25958/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8c53d4c8c93aafe9824b126688df83aad8027027cdcc78bb403edd50666b8b1c","url":"/audio-research-portal/client/papers/2026-12-17/2612-25958/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "92f81e3f841ab9bc7f5898db4476944927ccc4962d52599be2d5b87298ab3ee3"
paper_digest_api_reader_plan_sha256: "d9c7ed4ecb4c725a090a8a0d83b337267e0063b0a8f16eb3fe59642a66034255"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "47ab6e977ae81183c2b1e4b2d55c985b66f8236eb875c258e1651e0d2a190494"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f3a7dd7fa9a6274084328a2144509b73b4ffdb321554a92a16bcc0c248a7109a"
paper_digest_api_reader_author_count: 43
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "87ecf97890a0599e68b66e4b1638645013a6d5e1ba74cc364c28116208fcc7fc"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 统一全模态视频生成如何组织音画、稀疏计算与评测边界

> 英文题目：*[Beyond Trial and Error: A Paradigm Shift toward Reliable Omni-Modal Video Generation](https://arxiv.org/abs/2612.25958v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 6.4/10 | 清晰度 6.9/10 | 影响力 7.7/10 | 开源 0.0/10 | 可复现 4.0/10 | 工程/实践 5.1/10


## 👥 作者与机构

- Lionel Deng：机构信息未能从 arXiv PDF 文本可靠映射
- Muyuan Lin：机构信息未能从 arXiv PDF 文本可靠映射
- Jason Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Muyao Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Xiran Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Yinuo Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Jingyi Chi：机构信息未能从 arXiv PDF 文本可靠映射
- Xinyue Deng：机构信息未能从 arXiv PDF 文本可靠映射
- Yuanshu Hu：机构信息未能从 arXiv PDF 文本可靠映射
- Henry Huang：机构信息未能从 arXiv PDF 文本可靠映射
- Yuchen Jia：机构信息未能从 arXiv PDF 文本可靠映射
- Zeyu Jiang：机构信息未能从 arXiv PDF 文本可靠映射
- Power Law：机构信息未能从 arXiv PDF 文本可靠映射
- Nan Li：机构信息未能从 arXiv PDF 文本可靠映射
- Wenxi Li：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaoyu Li：机构信息未能从 arXiv PDF 文本可靠映射
- Jack Lin：机构信息未能从 arXiv PDF 文本可靠映射
- Chengyu Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Ethan Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Jingyi Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaoran Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Yiran Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuanxi Luo：机构信息未能从 arXiv PDF 文本可靠映射
- Jensen Ma：机构信息未能从 arXiv PDF 文本可靠映射
- Zhixia Pan：机构信息未能从 arXiv PDF 文本可靠映射
- Zimo Qu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuchen Ren：机构信息未能从 arXiv PDF 文本可靠映射
- Limpid Si：机构信息未能从 arXiv PDF 文本可靠映射
- Jasper Tian：机构信息未能从 arXiv PDF 文本可靠映射
- Ruoxi Tian：机构信息未能从 arXiv PDF 文本可靠映射
- Chenyu Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Xuanchen Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Yiran Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Chenxi Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Zimo Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Yiran Ye：机构信息未能从 arXiv PDF 文本可靠映射
- Kevin Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Ryan Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Zixuan Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Jingran Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Snow Yuri：机构信息未能从 arXiv PDF 文本可靠映射
- Daquan Zhou：机构信息未能从 arXiv PDF 文本可靠映射
- Changhu Wang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 视频生成正从短片段转向带丰富参考、长时叙事和声音协同的创作，难点同时来自身份与场景持续性、精确时间控制以及长上下文计算。PixVerse-Omni 试图用单一共享骨干统一文本、图像、视频和音频参考驱动的生成与编辑，也支持图像和音频生成。接口写明原生视频最长 90 秒、分辨率 480P–2K、最多 40 个镜头和亚秒级事件指令，最多接收 30 张图像、5 段视频与 5 段音频参考，参考视频最长 60 秒。上下文可超过 100 万个词元，局部时空交互、全局场景信息和条件专家计算因此必须协同分配。

**核心思路与方法架构：** PixVerse Omni-One 将文本编码器、视频编码器和音频分词器 AudioVAE 的输出映射到同一词元序列，由 OmniCore 承载生成。流自适应稀疏注意力采用双分支三维块稀疏结构：细分支处理被选中的局部和跨帧块，压缩全局分支维持场景级信息，并随生成流时间在早期构图与后期细化之间改变注意力预算；作者报告视频注意力稀疏度最高可达 99%。Pix-MoE 为视觉词元选择部分路由专家并与共享专家路径组合，使总容量与每词元计算分离。视频精修阶段负责原生 2K 输出，独立音频解码器重建音轨。训练按预训练、继续训练、监督微调和强化学习推进，分别强调多模态先验、组合控制、感知细化与偏好对齐；所给摘录没有展开各阶段的损失和优化设置。

**关键实验与核心代价：** 论文报告 2026 年 12 月 15 日 Artificial Analysis AA-Video v2.1 快照中，PixVerse-Omni 以 PixVerse V7 名称在带声与无声文生视频两条轨道显示第一，在两条图生视频轨道显示第二，四轨 Elo 依次为 1209、1196、1186、1175，显示排名区间均为 1–2。T2V 无声的 1196 和 I2V 带声的 1186 都与另一前列条目同分，作者明确说明同分和 95% 区间重叠不构成统计显著领先。V-Pitfalls 用 300 个案例、15 类各 20 例考察物理合理性和因果事件推进；后文图 9 列出逐维分值，可核对三评委汇总下六维均最高；原文未给出显著性检验或置信区间。RBench 方面，摘要和论文图 7（原论文 Figure 10）给出总体分 0.811，高于 Top-2a、Top-2b 的 0.788 和 Top-4 的 0.784，取得所报总体最高分；后文图 11 给出任务级分项与样本覆盖说明，Top-2a 由 650 条请求中 644 条可用结果计算、其他行沿用来源样本覆盖且未重算共同样本交集，但原文未给出分项置信区间或总体分内部权重。推理栈方面，作者报告核心核函数有效 roofline（吞吐上限模型）利用率超过 90%，相对全精度基线节省约 60% 服务计算成本，并声明该数字不是端到端时延降幅。

**适用边界与深读导览：** 结果受不同快照和配置限制：2026 年 12 月 7 日的分类档案是另一份报告，不能当作 12 月 15 日总榜的类别拆解；V-Pitfalls 中本模型使用 PE v2.3，Top-3 使用原始提示，297 个共同提示只覆盖三裁判均有完整六维分数的样本。尽管接口支持 90 秒，论文注明受推理资源限制该能力尚未在在线平台开放；可见的后续定性例子包括 15 秒、30 秒、35 秒和 45 秒序列。所给摘录未见音频客观指标或人工听测结果，也没有足以把收益归因于单一模块的受控消融，因此应把公开偏好、物理因果和具身生成证据与音视频质量、可复现性分别判断。深读重点应是稀疏注意力、Pix-MoE 与低精度执行能否在同等输入和画质下带来可复核的服务成本收益，以及参考编辑和音画同步是否有连续片段级证据。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/DAGroup-PKU/PixVerse-Omni> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）；仓库仅见文档框架（未检出代码/权重文件），许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长时多模态生成中，参考约束、音画一致与因果连续难以同时维持

创作输入从文字扩展为人物照片、动作示范视频和指定声音的音频后，模型需要在保持应有身份、动作或风格的同时完成用户要求的改动。单个吸引人的开场画面只是起点，后续镜头还要保持人物可辨认、物体持续存在，并让交互沿合理因果走向结局。跨镜头创作进一步要求新视角、场景变化和事件顺序持续指向相同主体与环境。

声音让这一要求更紧密：对白、环境声和可见动作对应相同事件，接触、运动与状态变化符合物理常识；创作者还要说明动作发生时间、场景转场方式和贯穿全片的元素。于是论文把长时性、多模态参考、精细控制与联合音视频表达放入共同生成问题，声音参与共同建模。

上下文规模构成直接计算瓶颈。丰富参考与长输出可使时空上下文超过 1,000,000 个词元。三维视频拉平为一维序列后，空间边界与时间邻域容易变得模糊；过度剪枝注意力连接又会丢失分散在背景中的信息并扰动场景外观。专家总容量与每个词元实际调用的计算量需要分开管理，使容量扩展与逐词元成本脱钩。

评价也需覆盖单帧画面之外的维度：吸引人的画面可能偏离动作要求、参考保持或时间连续性；带音频轨道的整体偏好分对应的是整体判断。后续评测因此分别审视整体偏好、物理与因果、任务分项和样本覆盖。

### 单一共享主干把文本、图像、视频与音频参考接入同一生成流程

PixVerse-Omni 以 PixVerse Omni-One 为模型架构，以 OmniCore 为计算引擎。流程分成 5 段：输入接收文本、图像、视频与音频；编码阶段由文本编码器、视频编码器和音频词元化器 AudioVAE 把不同模态送入共享词元序列；生成阶段由 OmniCore 在共享主干中处理，流自适应稀疏注意力决定哪些时空词元交换信息，Pix-MoE 为视觉词元选择专家；细化阶段由视频细化器形成高分辨率画面，音频由独立音频解码器重建；输出端提供带音频或不带音频的视频，也支持图像或独立音频。

接口支持最多 30 张图像、5 段视频和 5 段音频作为参考，参考视频时长最多 60 秒。视频创作可由文本、首帧、首尾帧或多参考引导，输出原生时长最高 90 秒、最多 40 个镜头，并支持亚秒级的事件与转场指令；分辨率范围是 480P–2K，可直接生成 2K 画面。原文注明，受当前推理资源限制，90 秒生成尚未在线上平台开放，将在后续版本启用。各展示样例保留自己的时长与分辨率设置，例如低于 90 秒的样片对应其自身设置。

论文强调的实质变化在于一套模型与参考条件接口同时承载生成、编辑、图像生成与音频生成，任务与模态由同一主干统一处理；长时上下文由稀疏注意力和词元级专家共同承载；训练与推理执行协同设计。音频参考、语音、环境声和画面在同一主干中接受条件约束，音频参与联合建模。

已知信号规格包括视频时长、分辨率、参考数量和镜头时间控制。音频采样率、声道数、帧长或步长、码率、音频词元维度、码本数量、每秒音频词元数，以及视觉编码器和文本向量的通道维度，原文均未给出，因此 1 秒音频对应的采样点数和词元数需按原文缺失处理，避免以常见配置补写。

### 音频参考如何经统一编码、稀疏主干与独立音频解码器走到输出

统一主干处理经过编码的条件，文本规定意图，图像与视频参考约束外观、场景和运动，音频参考补充声音、表演或语音线索；各条件映射到同一词元序列后共同影响生成结果。

#### 1 秒音频参考如何经过共享主干

取一段时长 1 秒的音频作为参考，再配一段文字指令和一张人物图。文字进入文本编码器，人物图进入视频编码器，1 秒音频进入音频词元化器 AudioVAE，3 路分别得到模态特定的表示并进入共享词元序列。能够确定的是音频参考时长；音频采样点数、词元长度、3 路拼接顺序、各段长度比例和总上下文长度在原文中缺失，因此只能追踪“波形经 AudioVAE 变为音频词元并成为条件” 的对象变化，精确张量形状需留待原文补充。

这些参考先编码成条件词元，再在共享主干内与待生成序列融合；原文描述的是这一编码—融合路径，检索库、召回器和候选重排器均未出现。共享主干生成后，视觉表示送入视频细化器以形成高分辨率视频，音频表示送入独立音频解码器重建声音。1 秒是输入参考的时长，输出视频时长和音频长度由请求设置决定。

#### 双分支注意力与词元级专家怎样分工

三维视频若只保留稀疏局部块，细节更新可能充分，却丢失场景级背景；只保留压缩全局路径，又难以保持局部运动与接触细节。流自适应稀疏注意力使用两条互补路径：细粒度分支计算被选中的三维时空块，压缩全局分支保留较广上下文，两者汇合后驱动后续生成。生成轨迹早期噪声高，需要较多上下文建立构图、主体关系和镜头运动；越到后期，预算越偏向局部细化。该预算由端到端音视频敏感性引导，并随序列长度调整，以保护较短输入，避免绝对保留块过少损害快速运动或语音质量。

![原论文 Figure 5：Adaptive sparsity and calibrated precision.](/audio-research-portal/images/papers/2612.25958/figure-4-1ae41afb88a23bb5.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 5）

*论文图 4：自适应稀疏与校准精度：局部与全局双分支，以及离线校准后原生 NVFP4 执行（原论文 Figure 5）。*

在生成轨迹上，细分支与压缩全局路径共同决定保留哪些交互，示意中的早期到后期块数变化只作定性说明，属于示意性变化。右侧的群体锚点统计、块尺度与门控补偿描述专家权重如何在离线阶段准备，以便后续直接执行原生 NVFP4；这些几何与流程同样采用定性示意。

注意力决定哪些词元交换信息，Pix-MoE 决定哪些专家变换作用于视觉词元。它采用词元选择的细粒度路由，每个视觉词元调用一部分被路由专家，同时经过共享专家路径。模型保存的总专家容量可以扩大，每个词元的计算量则由所选专家数量控制；被路由专家和共享专家都是同一主干内的计算部件，任务由统一模型承担。专家总数、每次激活数量、路由温度或共享路径维度在原文中缺失，需按缺失处理。

### 四阶段训练如何从多模态先验转向参考控制与整段偏好

训练数据先按用途整理。数据池包含图像、视频、音频与参考条件；视频进一步区分单镜头片段、多镜头叙事和长时间连续拍摄。单镜头去除转场帧污染，多镜头保留有效镜头边界并标注镜头顺序、事件时间和运动描述；长视频候选强调持续动作、反复出现的主体与跨时段关系。音频侧覆盖语音、音乐与音效，并筛查音频与文本不一致、静音或削波、噪声、可懂度下降以及事件不匹配。参考数据检查身份与属性一致性、外观漂移和不匹配配对。各类数据的样本量、总时长和语种比例在原文中缺失。

预训练阶段建立通用先验。它在潜空间使用流匹配：把干净的视觉与音频潜变量同噪声插值，让模型学习对应的速度场；视觉、视频与音频损失先按各自目标词元归一，再以模态权重合并。训练方向是向带噪状态回归速度目标；推理时沿生成方向反向求解速度场。求解器、反向采样步数和随机性控制在原文中缺失，因此“早期构图、后期细化” 的定性示意对应轨迹阶段，去噪步编号需依原文缺失处理。

继续训练阶段把重点从认识单个概念转向组合控制。参考条件词元仍可供模型读取，同时从目标重建损失中排除；随机丢弃部分条件让模型适应不同强度的引导。训练样本包含更复杂的交互与更长的时间结构，使同一身份在动作和视角变化后仍可辨认，多个条件也能在同一场景中协调。条件丢弃概率、分辨率和长度上限在原文中缺失；文本编码器、视频编码器、AudioVAE、视频细化器与音频解码器在各阶段的冻结或解冻安排同样未披露。

监督微调集中在筛选后的高质量演示上，强调细节、构图、光照、材质、自然运动与连贯音视频呈现，同时保留指令遵循和参考忠实度；数据筛选包含专门的高质量音频子集，各来源采样权重数值未披露。强化学习阶段用完整创作要求评价候选结果，把外观吸引力与任务完成、参考保持、时间连贯和物理合理性放在一起。论文说明这些评价维度，奖励模型结构、偏好数据规模、优化器和训练步数则未披露；它明确指出，画面漂亮但偏离创作要求的输出仍应视为失败。

### 稀疏内核、受保护精度与通信重叠如何降低服务计算成本

在超过 1,000,000 个词元的请求上，推理同时受算术、内存与分布式通信约束。只减少注意力乘加时，通信和数据搬运仍可能成为主成本；只使用低精度时，路由和敏感边界又可能被破坏。论文因此把稀疏连接、精度分配与计算通信重叠组织成一套执行方案。

#### 稀疏模式、低精度与内核执行

稀疏运行时把被选中的局部和跨帧交互组织成连续三维块，使其对齐密集 Tensor Core 计算块，减少不规则布局造成的半空工作。紧凑位图记录块选择，隐式稀疏索引与分块片上复用降低遍历开销。序列长度自适应预算用于保护短输入上的快速动作和语音质量。

![原论文 Figure 4：Efficient inference by co-design.](/audio-research-portal/images/papers/2612.25958/figure-3-e6623c754e7bd4ce.png)

*论文图 3：推理协同设计示意：稀疏连接、受保护精度执行与重叠序列并行分别处理不同成本（原论文 Figure 4）。*

左侧说明细块与全局路径如何同时保留局部和场景信息，中间把路由保护、离线校准与误差补偿接到原生 NVFP4 执行，右侧让计算与传输在多波次中交错。底部 3 个数字的范围不同：99% 是视频注意力稀疏度上限，>90% 是核心内核的有效性能上限利用率，约 60% 是相对全精度基线的服务计算成本降幅；三者分别对应不同口径。

精度分配按数值敏感性安排。路由决策、门控与敏感边界操作保留较高精度，被路由专家的前馈计算使用原生 NVFP4，并在运行时做激活量化与融合分组矩阵乘。离线校准先用群体锚点稳定稀疏观察到的专家，再选微块尺度，并通过门控非线性计算做顺序误差补偿；所有权重保持原生执行布局，运行时采用校准后的权重。激活量化和打包还能减少分布式执行中需要传输的数据量。

#### 序列并行与成本口径

分布式序列并行把通信与有效计算放在多波次流程中重叠；形状参数化内核减少支持路径上的重复编译，异步暂存和序列自适应权重驻留减少暴露出的传输停顿。这些措施补足单纯稀疏化和低精度化留下的搬运成本。

论文报告该集成方案相对全精度基线降低约 60% 的服务计算成本，同时保持音视频质量；该数字的定义是聚合服务成本，与端到端时延分属不同口径。原文还提到自回归逐块生成与整段一次生成的选择、前瞻窗口、缓存策略、反向采样步数、首词时延、实时因子、单条时延和显存占用等规格均未披露；90 秒生成也尚未在线上平台开放。现有证据确认的是计算与通信设计方向及成本口径，实时交互能力需依赖上述规格的进一步披露。

### 4 条公开偏好赛道的领先伴随并列、区间重叠与快照边界

公开评测取自 2026 年 12 月 15 日的 AA-Video v2.1 榜单，覆盖文本生成视频、图像生成视频各自带音频与无声的 4 条赛道，模型在榜上名为 PixVerse V7。其 Elo 分数依次为 1209、1196、1186 和 1175，对应样本数依次为 5,755、5,978、6,137 和 6,036。模型在两条文本生成视频赛道显示居首，在两条图像生成视频赛道显示排名第 2；4 条赛道的显示排名区间均为 1–2。这里的样本数是榜单统计样本数，与独立听众人数分属不同口径。

并列结果需按同分处理。文本生成视频无声赛道中，PixVerse-Omni 与 Top-2 同为 1196；图像生成视频带音频赛道中，它与标为 Top-1 的条目同为 1186。原文说明分数经四舍五入后可能相同，公开榜单图示的 95% 区间也可能重叠，因此这些结果按并列和区间重叠解读。无声赛道对应无声生成，带音频赛道的整体偏好分同时汇总画面与音频贡献。

原文还回顾了 2026 年 12 月 7 日的分类报告，并明确它与 12 月 15 日总榜是两次独立快照，用于分别报告两个时点。在该报告的能力分项中，PixVerse-Omni 领先数分别为：文本生成视频带音频 10 项中的 8 项、文本生成视频无声 8 项中的 6 项、图像生成视频带音频 10 项中的 7 项、图像生成视频无声 8 项中的 7 项；用例评测对应为 10 项中的 8、6、7、7 项。这些是领先类别的计数，分母是各赛道列出的类别总数。

分项结果也显示短板。带音频赛道的对白与口型同步落后于该报告中的类别领先模型；图像条件下的类人解剖结构与镜头控制仍有改进空间。图像生成视频无声赛道在 8 项能力中领先 7 项，时空一致性仍低于类别领先者。总体偏好高与特定能力领先分别对应不同问题；对音频方向而言，现有证据说明带音频生成受到整体偏好检验，语音、音乐或声学事件质量则需单独测量。

### 物理与因果 6 个维度的三评审汇总领先，但模型评审不等于人工听测

V-Pitfalls 含 300 个案例，覆盖 15 类、每类 20 个，用来检验物体数量、容器与液面连续、静止与启动、停止后的运动、轨迹、撞击、破碎、人体转动、手物接触与交接、镜头尺度、遮挡、机械约束与形变恢复。4 模型比较使用其中 297 条共同提示，并要求 3 个评审模型都给出完整的 6 个维度分数。评审模型为 Gemini 4 Neon High、gpt-6.2-sol 和 Qwen3-VL-32B-Instruct；评测对象是生成视频，与独立人类观众实验分属不同设置。PixVerse-Omni 使用 PE v2.3，Top-3 使用原始提示，原文保留各系统自己的评测提示配置。

每个维度的分数先对 3 个评审模型各自报告的均值做等权平均，再保留 2 位小数；基线名称 Top-2、Top-3、Top-4 按它们在 6 个维度汇总后的均值排序，单项排名可以不同。这个口径是在 3 个评审均值上再作等权汇总，分母是三维评审均值，与把所有单条评分混成一个样本池后重算不同。原文只作最高均值标注，显著性检验或置信区间未给出。

下方柱状比较按 0–5 的完整纵轴展示同一批 297 条提示上的 4 模型汇总分，依次给出物理合理性、因果顺序、视觉真实性、时间一致性、指令遵循与关键缺陷控制。

![原论文 Figure 9：Physical and causal evaluation across four models.](/audio-research-portal/images/papers/2612.25958/figure-6-3c9f65b2c3ef0355.png)

> **图片来源：** 原论文 PDF 第 12 页（含图 9）

*论文图 6：物理与因果 6 个维度比较：4 个模型在共同 297 条提示上的三评审等权均值（原论文 Figure 9）。*

在 3 评审汇总下，PixVerse-Omni 在 6 个面板都取得同组最高均值：物理合理性为 4.18，高于 Top-4 的 3.90、Top-2 的 3.89 和 Top-3 的 3.87；因果顺序为 4.54，对 Top-2 的 4.20、Top-3 的 4.04 和 Top-4 的 3.98；指令遵循为 4.31，对 Top-3 的 3.66、Top-2 的 3.63 和 Top-4 的 3.36；关键缺陷维度为 4.11，对 Top-3 的 3.54、Top-2 的 3.48 和 Top-4 的 3.14。视觉真实性与时间一致性更接近，分别为 4.67 和 4.59，而 Top-4 为 4.61 和 4.54，Top-2 为 4.58 和 4.50。

评审模型之间排序不同。原文指出 GPT 评审给 Top-3 最高的视觉真实性，给 Top-4 最高的时间一致性，而 3 评审汇总在这两项偏向 PixVerse-Omni。评测对象是视频中物理与因果事件的生成质量，音频轨道、听感、语音清晰度或音乐质量均另属其他测量；因此这些分数支持物理事件执行的比较，其外推范围限于该实验。

### 机器人任务的总体高分不覆盖操作、视觉推理与各类机器人形态

RBench 使用 Qwen 评审路径检验面向具身交互的图像生成视频任务，包括 5 类任务和单臂、双臂、四足、人形 4 类机器人形态。原文把 2026 年 12 月 9 日公开榜单快照与本报告提供的 PixVerse-Omni、Top-5 和 Top-2a 结果合并；其中 3 个补充结果属于作者提供结果，公开榜单快照为另一来源。Top-2a 的总体分由 650 条请求中 644 条可用结果计算，剩余 6 条按缺失处理。其他行保留各自来源的样本覆盖，各组分母分别沿用来源报告，合并比较未重算到共同样本交集，因此下面是来源报告值。

总体比较包含 22 个模型。PixVerse-Omni 的报告总体分为 0.811，是这组比较中的最高报告值；Top-2a 与 Top-2b 同为 0.788，随后是 Top-4 的 0.784、Top-5 的 0.781 和 Top-6 的 0.775。由于补充结果与公开快照的核验状态、样本覆盖均不同，0.811 的适用范围限于这组来源报告值，严格同条件比较需依赖共同样本交集。

下方 9 个面板只比较总体排名前 6 的模型，横轴均从 0 开始，分别列出 5 类任务和 4 类机器人形态。

![原论文 Figure 11：RBench category scores.](/audio-research-portal/images/papers/2612.25958/figure-8-af246bc2ad7157d1.png)

> **图片来源：** 原论文 PDF 第 13 页（含图 11）

*论文图 8：机器人任务 9 个分项得分：5 类任务与 4 类机器人形态在 6 个总体靠前模型间比较（原论文 Figure 11）。*

分项结果呈现局部差异。在空间关系面板，PixVerse-Omni 的 0.948 高于图中其余 5 个模型；多实体协作为 0.978，长时规划为 0.881，也位于这 6 个模型之首。共同操作面板中，它的 0.862 低于 Top-2a 的 0.864、Top-2b 的 0.868 和 Top-4 的 0.897；视觉推理面板中，它的 0.855 略低于 Top-2a 的 0.858。机器人形态方面，人形面板的 0.685 低于图中其余 5 个模型，单臂面板的 0.697 也低于 Top-4 的 0.742 等条目；双臂 0.685 与四足 0.706 同样位于分项领先者之后。

这些结果说明，总体分由多个任务与形态按来源口径汇总，局部弱项需按任务、机器人形态和样本覆盖分别检查。原文未给出 RBench 分项置信区间或显著性检验，也未揭示总体分内部各分项权重，因此统一平均值或逐项领先的判断需依赖这些补充信息。

### 从演示到可靠复现仍需补齐音画评测、长时一致性与部署证据

论文自述的剩余问题集中在几处：复杂参考组合可能互相冲突，超长序列会累积主体身份、场景结构或物体状态偏差；细小文字、小产品细节、拥挤交互与精确音画同步仍然困难；参考引导编辑必须同时完成所要求的改变与保留周围内容。现有定性样例说明系统能够组织多镜头和多种参考，但完整序列是否始终符合创作要求，仍需沿整段视频和源输出配对检查，不能只看抽帧。

对语音、音乐和音频方向的读者，证据缺口尤其需要明确。原文没有给出音频采样率、声道、帧率或步长、码率、词元码本和音频编解码带宽，也没有报告独立于整体视频偏好的语音自然度、音乐质量、声音事件准确性、词错误率或客观音频保真指标；没有给出谁在何时说话的说话人分离标注或评测。带音频赛道的偏好分能证明声音参与了整体比较，却不能说明是对白、环境声还是音乐带来了分数，更不能替代受控人工听测。

复现条件也要分开核对。作者团队代码仓库当前可访问，仓库说明文件覆盖不完整，显示已有推理相关能力；但原文没有说明预训练权重是否可下载、训练代码是否完整，也没有披露优化器、数据规模、算术精度之外的完整训练配置。因而“代码仓库可访问”“权重可取得”“完整系统可直接运行” 是三件不同的事，目前只能确认第一项和仓库中部分推理说明。线上平台也明确暂不开放 90 秒生成。

部署证据同样有限。长上下文、最高 99% 的视频注意力稀疏度、>90% 的核心内核有效利用率与约 60% 的服务计算成本降幅，描述的是不同层次；原文没有给实时因子、首词时延、单条时延、显存或流式缓存方案，也没有披露反向采样步数与调度方式。若要做音频工作流选型，应在相同提示、参考音频、输出时长和分辨率下，对照基线的带音频人工听测并单独审查语音、音效、同步与长时漂移；论文列出的演示入口只适合作为待验证样片来源，不能据此预判实际听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、声道、帧长或步长、码率、音频词元维度与码本大小；支持文本生成音频及联合音视频输出，音频参考最多 5 段，参考视频时长最多 60 秒，原生视频输出最高 90 秒、分辨率为 480P–2K；前瞻、首词时延与实时因子未披露。
- **训练与评测数据**：原文未披露具体数据集名称、样本量、总时长、语种配比与训练或评测划分；只说明数据池包含图像、视频、音频和参考条件，并按语义对齐、美学与画面质量、运动与描述一致性、镜头或转场、音频质量及参考一致性筛选。
- **算力与训练耗时**：训练硬件型号、GPU 或 TPU 数量、训练步数与耗时未披露；推理提及原生 NVFP4 Tensor Core 与分布式序列并行，未给出具体 GPU 型号、数量或显存。
- **核心超参数与配置**：训练含预训练、继续训练、监督微调和强化学习 4 个阶段；视觉、视频与音频损失按目标词元归一后以模态权重合并，继续训练对参考条件做随机丢弃并把参考区域排除在重建损失外。优化器、学习率、批大小、训练步数、模态权重、丢弃概率、模型维度、专家数量、注意力块大小、反向采样步数与温度均未披露。
- **推理速度与部署开销**：长上下文可超过 100 万个词元；视频注意力稀疏度最高达 99%；核心内核有效性能上限利用率&gt;90%；服务计算成本较全精度基线降低约 60%，原文明确这不等于端到端时延降低 60%。实时因子、首词时延、单条时延、显存与吞吐未披露；90 秒在线生成尚未开放。
- **开源产物与协议状态**：作者团队代码仓库 <https://github.com/DAGroup-PKU/PixVerse-Omni> 当前可访问，仓库说明文件覆盖不完整，显示具备推理相关能力；是否提供可下载模型权重与训练代码未说明，不能据此认定整套系统可直接运行。原文另列项目网站与试用入口，但未确认其资源状态；90 秒生成尚不在线上平台开放。
- **附录与补充材料要点**：所给附录 A 是物理合理性与因果事件的定性对照，展示对象数量守恒、支撑移除、珠子碰撞、桥梁失稳、部分倒液、泡棉回弹、手递环与遮挡连续性等样例；原文说明汇总分数在前文，附录没有新增统计显著性结论。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.25958v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 2026 年 12 月 15 日 AA-Video v2.1 四条轨道均列显示前二，带声文生视频 Elo 为 1209 对 1197，各轨样本数达 5,755 至 6,137，公开偏好证据规模扎实。

- 核心优势：以单一共享骨干统一文本、图像、视频与音频参考，并组合双分支三维块稀疏注意力、词元级 Pix-MoE 和稀疏低精度执行，系统整合较完整。

- 核心优势：V-Pitfalls 在 300 例中的 297 个三裁判完整样本上给出六维可核对分值，PixVerse-Omni 六项均为最高，如因果顺序 4.54、指令遵循 4.31。

- 主要短板：图生视频无声轨道 1175 低于对照 1183，另两轨同分；归档能力中对白唇形同步、人体解剖和时空一致性仍落后，不能宣称全面领先。

- 主要短板：当前证据没有模块级受控消融，最高 99% 稀疏度、核心核函数>90% roofline 利用率及约 60% 成本降幅不能归因于单一组件，且缺端到端时延、吞吐和硬件规格。

- 主要短板：V-Pitfalls 六维分值已给出，但缺评委一致性与显著性、Top-3 提示配置不同；RBench 缺置信区间、总体权重和共同样本重算，且缺音频客观指标与人工听测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
