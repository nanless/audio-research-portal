---
title: "Beyond Binary Selection: Fuzzy Granular Routing for Audio-Visual Test-Time Adaptation"
date: 2026-12-18
draft: false
tags: [音视频理解, 测试时自适应, 多模态学习, 鲁棒性, 参数高效微调]
categories: [论文速递]
description: "FGR 用弱强视图一致性把无标签音视频样本软分为高信任、中信任和不确定粒度，分别施加证据式对齐、温和锐化与批多样性正则，并由逆风险控制器和信任保底回滚约束漂移；它在无源注意力融合下改善多种腐蚀，但收益受批大小、轻度腐蚀、错误一致和额外反向传播成本限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28781"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "模糊粒度路由如何缓解音视频测试时适应中的可靠性偏差"
paper_digest_original_title: "Beyond Binary Selection: Fuzzy Granular Routing for Audio-Visual Test-Time Adaptation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28781v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28781v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28781v1.pdf"
paper_digest_version_manifest_sha256: "635a7a42a80b7b33ba20cb45061bc8b3156aede8e5c935d283fe7238dbed0e0a"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.test-time-adaptation","label":"测试时自适应"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"method","id":"method.peft","label":"参数高效微调"}]
paper_digest_primary_method: "测试时自适应"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "FGR 用弱强视图一致性把无标签音视频样本软分为高信任、中信任和不确定粒度，分别施加证据式对齐、温和锐化与批多样性正则，并由逆风险控制器和信任保底回滚约束漂移；它在无源注意力融合下改善多种腐蚀，但收益受批大小、轻度腐蚀、错误一致和额外反向传播成本限制。"
paper_digest_reader_sections: [{"heading":"可靠性偏差让高置信预测也可能由损坏模态主导","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"只更新首个融合块的查询、键、值投影并保留完整推理图","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一致性、复杂度与批量风险共同决定三类样本的监督方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"在线循环依靠双视图、指数滑动平均与信任保底约束漂移","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨基准主结果与双模态复合腐蚀的准确率证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"结构变量、累积组件与小批量信任保底的分项检验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"收益边界、失效情形与复现所需前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Key Laboratory of High Confidence Software Technologies (Peking University), Ministry of Education","School of Computer Science, Peking University, Beijing 100871, China"],"name":"Yuanpeng He"},{"affiliations":["Department of Computer and Information Science, University of Macau, Macau, China"],"name":"Lijian Li"},{"affiliations":["Key Laboratory of High Confidence Software Technologies (Peking University), Ministry of Education","School of Computer Science, Peking University, Beijing 100871, China"],"name":"Chung-ju Huang"},{"affiliations":["Key Laboratory of High Confidence Software Technologies (Peking University), Ministry of Education","School of Computer Science, Peking University, Beijing 100871, China"],"name":"Wenpin Jiao"}]
paper_digest_abstract_sha256: "0b4aa4774962f2baee0a81930390b89fb468fe609c87275990a0aa3505abee4d"
paper_digest_sidecars: {"citation.bib":{"sha256":"808175fe538006dad0f3488baf30ffbfaa3214989e3a0ba215d8828449b4ed9a","url":"/audio-research-portal/client/papers/2026-12-18/2612-28781/citation.bib"},"citation.json":{"sha256":"32fcec965c590398d883ad8e272cff2ad25a5e36d6c1fb28fcd83b4336e43b85","url":"/audio-research-portal/client/papers/2026-12-18/2612-28781/citation.json"},"citation.ris":{"sha256":"7cd03c0d6ceed7b473b1d9d318078b0b4991278391f20cf1e9b538dc3a3c42d1","url":"/audio-research-portal/client/papers/2026-12-18/2612-28781/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b628a4aec007199793921b59bcb298f3b408cf29982221ec63f45d1b37f90bd9","url":"/audio-research-portal/client/papers/2026-12-18/2612-28781/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5c24c3e16d140bccbddfb14e1e2a2d4a43ff1449633c0e8635a3b5f3e2222dd4"
paper_digest_api_reader_plan_sha256: "2c6e7351f7ffdb2db27f5961b4569e9b8b59449fdfa3f0b3fcd9157be974073f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f0a701db8e99f1029fe3cab0dbd4d0979f458e57445ff4f2695567960ad2e573"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f0875a8fcb7a5725056ae1819d6e10e56b4f631ef90edb393620bd01d6b0ef33"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8cea025d508b3a1b1d8f843698d38f8552a1ad2e216691fdddb35cd010307fe3"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1acd56dd8f27d1321bbbc36a7e12bc0216874f1cc0c4dd2d264d5680f4620f97"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 模糊粒度路由如何缓解音视频测试时适应中的可靠性偏差

> 英文题目：*[Beyond Binary Selection: Fuzzy Granular Routing for Audio-Visual Test-Time Adaptation](https://arxiv.org/abs/2612.28781v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation) → [测试时自适应](/audio-research-portal/papers/?concept=method.test-time-adaptation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 7.1/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.3/10


## 👥 作者与机构

- Yuanpeng He：Key Laboratory of High Confidence Software Technologies (Peking University), Ministry of Education；School of Computer Science, Peking University, Beijing 100871, China
- Lijian Li：Department of Computer and Information Science, University of Macau, Macau, China
- Chung-ju Huang：Key Laboratory of High Confidence Software Technologies (Peking University), Ministry of Education；School of Computer Science, Peking University, Beijing 100871, China
- Wenpin Jiao：Key Laboratory of High Confidence Software Technologies (Peking University), Ministry of Education；School of Computer Science, Peking University, Beijing 100871, China

## 📌 核心摘要

**问题与瓶颈：** 在音视频分类的无标签目标流中，模型需综合音频与视频证据输出类别。真实腐蚀常只破坏一路，而源模型的预训练先验仍把受损模态当作有信息，形成可靠性偏差；直接最小化预测熵会锐化由受损模态驱动的高置信错误，原文在 VGGSound-C 音频腐蚀上报告 Tent 仅 4.3%，模糊粒度路由（Fuzzy Granular Routing，FGR）为 30.1%。在 Kinetics50-C snow 的受控对照中，只用受损视频为 31.98%、只用干净音频为 46.98%，均低于 FGR 自适应融合的 64.60%。一律丢弃不确定样本又会浪费批次类别分布信息；硬阈值与固定标量权重不足以刻画连续可靠性。

**核心思路与方法架构：** FGR 保持冻结的 CAV-MAE 骨干与推理图不变，只更新第一个音视频融合块的查询、键、值投影及偏置，约 1.77M 参数，占约 166M 骨干的 1.1%。主前向之外，再以阻断梯度方式构造弱、强增广视图，用两视图预测的 Jensen–Shannon 散度得到一致可信度、用平均预测的归一化熵得到复杂度，并以 \(\theta_h=0.9\)、\(\theta_\ell=0.5\)、\(\tau_g=0.05\) 的 sigmoid 软隶属度分入高、中、不确定粒组。高粒组做 Dirichlet 证据对齐、三元组焦点项与 KL 散度正则，中粒组温和锐化预测熵，不确定粒组最大化批平均类别分布熵；各组损失按本组总隶属度归一，再由风险指数移动平均的逆风险权重合成，并叠加权重 4 的原始项。若最近 10 批中至少有 5 批高信任风险为零，信任下限恢复源参数与教师并冻结余下更新；若熵＋物理一致性风险升高，则回滚参数和优化器状态并将学习率减半。

**关键实验与核心代价：** 在 CAV-MAE、腐蚀强度 5、注意力融合的设置下，Kinetics50-C 视频平均 top-1 准确率 FGR 为 65.6%，高于 ABPEM 的 65.0%、READ 的 62.5% 和冻结源的 59.9%；VGGSound-C 为 58.3%，对应 57.5%、56.9% 和 56.0%。六种音频腐蚀平均上，FGR 在两基准为 72.9% 与 36.3%，但在 Kinetics50-C 雷声单项为 73.4%，低于 ABPEM 的 73.8%。12 种双模态复合腐蚀的平均准确率由冻结源 11.8% 升至 READ 的 19.1% 和 FGR 的 20.3%；VGGSound-C 音频、批大小 16 时，信任下限使 FGR 由 17.8% 提高到 22.6%。RTX 4090 上缓存输入后的自适应耗时为 1594 ms，冻结源为 93 ms，说明不新增模块并不等于低推理成本。

**适用边界与深读导览：** 结论主要限于 CAV-MAE、5 级既定腐蚀和注意力融合；作者承认轻度腐蚀收益较小、Kinetics50-C snow 的 50 类中有 5 类回退，且信任下限只能中止后续更新，不能修正此前错误。结构消融混用批大小 64 与 32，只有匹配批大小 32 的结果支持路由相对 Scalar 的小幅增益；理论 \(O(1/\sqrt{T})\) 界针对固定且阻断梯度的代理，不覆盖每批重算权重与风险的完整在线过程。深读应重点核查教师置信门控等未给阈值、自复现基线及缺少的流式与长时漂移验证。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 可靠性偏差让高置信预测也可能由损坏模态主导

音视频模型在部署时同时接收一段音频和一段视频，再通过融合模块与分类器输出类别概率。训练分布与测试分布不一致之外，真实场景常出现单路受损：例如画面被运动模糊或低照度破坏而声音仍清楚，或者麦克风被风雨、交通声淹没而画面正常。模型内部的模态权重若仍按源域先验偏向受损流，就会把高置信度给到错误证据；论文把这种实际可靠度与模型自认权重之间的错配称为可靠性偏差。

普通测试时适应以最小化预测熵为动力。融合预测由受损模态主导时，继续压低熵会锐化错误预测；另一方面，丢弃所有不确定样本会浪费真正能帮助定位类别边界的中等置信样本，并掩盖一个批内各类预测的分布。原文的受控对照说明这一矛盾确实存在，具体数值放在结果部分统一展开；机制层面，可靠性偏差使置信度与证据可靠度分离。

已有跨模态测试时适应多依赖按模态不确定性重新加权、用干净流引导受损流，或设置硬阈值做二选一。这类做法把连续可靠度压成硬选择，也容易忽略中等置信区间。FGR 改为软划分三个模糊粒度，并让隶属度决定采用哪一种监督损失，其作用超出夹一个标量权重；因此同一个预测在不同可靠性下会进入高信任证据对齐、中信任温和锐化或不确定组批内多样性正则，后文的公式直觉围绕这一分工展开。

设源模型为 \(F_{\Theta_{\mathrm{s}}}\)，其中包括音频编码器、视频编码器、融合模块与分类器，\(\Theta_{\mathrm{s}}\) 是在有标签源训练对上学到的参数。部署时只看到无标签目标对，且目标分布可以同时发生协变量偏移、语义偏移与单模态腐蚀。适应只被允许更新 \(\Theta_{\mathrm{s}}\) 的一个小子集，其余参数冻结；这既缩小优化器状态，也限制模型偏离源解。论文定义每路真实可靠度与模型实际融合权重之间的差为可靠性偏差，并要求测试时损失能够按可靠性改变监督方式，超越把融合输出当作同等可信的做法。

### 只更新首个融合块的查询、键、值投影并保留完整推理图

#### 受限参数子集与源模型保留

FGR 把首个音视频融合块作为唯一可适应位置，更新查询、键、值三个线性投影及其偏置：\(W_q\)、\(W_k\)、\(W_v\) 与 \(b_q\)、\(b_k\)、\(b_v\)。可训练参数约 1.77M，源主干约 166M，前者约为后者的 1.1%。查询与键决定跨模态注意力分配给哪些令牌，值决定融合时携带的内容。两路单模态编码器、后续融合层和分类器保持冻结。改动局限于该融合块的投影矩阵，类别头和网络拓扑沿用源模型。

#### 一个测试批的端到端路径

采样率、音频帧长、分帧步长、特征维度与令牌数在原文中属于证据空白。可确认的流程是：目标批的音视频片段分别经冻结编码器形成模态表示，首个融合块依据当前查询、键、值投影计算注意力并融合两路令牌，结果再经冻结的后续模块和分类器得到类别概率。主实验批大小为 64，双模态复合腐蚀与小批量恢复实验的批大小为 16；类别数在两个基准上分别为 50 和 309。

#### 前向风险、反向梯度与批间更新

主预测评估适应风险并给投影提供梯度；弱、强增强视图只估计样本可靠度，隶属度在停止梯度处截断。一次梯度步更新投影，新的查询、键、值随即影响下一批的注意力分配；教师模型以指数滑动平均跟随。最近 10 个批次中高信任锚缺失的批次数达到 5 时，控制器恢复初始投影与教师，并冻结后续适应；其余情形继续按隶属度与风险路由损失。

#### 设计前提与证据边界

这一选择基于融合注意力是两路证据首次竞争的位置，少量参数即可改变贡献比例，同时保留单模态编码器。适应能力因此集中在跨模态路由；错误根因位于编码器内部或标签语义时，该投影更新的作用有限。张量形状、音频信号规格或逐模块显存在原文中属于证据空白，复现时应按文中已列批大小、参数规模与更新规则标注。

### 一致性、复杂度与批量风险共同决定三类样本的监督方式

#### 双视图软划分

弱增强视图与强增强视图分别给出预测分布 \(p^{(w)}\) 与 \(p^{(s)}\)，二者的平均分布再计算复杂度。跨视图可信度定义为 \(\mathrm{cred}=\exp(-\mathrm{JS}(p^{(w)}\parallel p^{(s)}))\)，取值在 0 到 1 之间，视图越一致越接近 1，其中 JS 为 Jensen–Shannon 散度；复杂度定义为 \(\mathrm{comp}=H(\bar p)/\log K\)，预测越尖锐越接近 0。把可信度与复杂度分别和阈值 \(\theta_{\mathrm{h}}=0.9\)、\(\theta_{\ell}=0.5\) 比较，并用温度 \(\tau_{\mathrm{g}}=0.05\) 的 S 形函数柔化，可得到高信任、不确定与中信任三个隶属度。温度趋近 0 时软划分退化为硬划分。

具体直觉是，高信任隶属度要求两视图一致且预测足够果断；复杂度高时不确定隶属度增大；三者的剩余量归入中信任并截断负值，因此三项之和为 1。低熵但两视图互相否定的样本由中信任组接收，这正是软划分相较硬门控保留的信息。隶属度从计算图中分离后作为固定系数；每个粒度的加权和还要除以其总隶属度，避免大组仅凭人数主导整个适应目标。

#### 三类监督目标

高信任组使用证据式对齐。对每个类别，原文在 log 证据上加独立高斯扰动，令各类证据之和为 \(S\)，再把 \(E[\log S-\log \alpha_k]\) 在目标类分布上平均作为对齐项；另外用停止梯度的三元组焦点因子突出伪标签与两个最难负类，并用 KL 项把 log 证据的高斯分布拉向标准正态先验。中信任组最小化 \(H(E[p_j])\)，让模糊预测在无硬伪标签的情况下更果断。不确定组最小化负的批平均预测熵，即 \(-H(\bar p_B)\)，使整批预测分散到各类；即使每个个体都尖锐，这一项仍约束批次类别直方图。

#### 逆风险控制与组合

控制器为高、中、不确定与物理一致性四项风险维护指数滑动平均，系数为 0.9。物理项把能量残差与对物理扰动视图的预测相对教师模型的 KL 散度结合，权重为 0.2。对每个风险均值 \(\bar R_g\)，权重取 \(\exp(1/(\bar R_g+\epsilon))\) 在所有粒度风险上的归一化值；它省去拟合的混合系数与额外温度参数，均值越低所得权重越大。最终适应目标为 \(\sum_g w_g R_g+w_o L_{\mathrm{ori}}\)，其中高信任风险包含证据对齐与 KL 项，\(w_o=4\) 的批正则项沿用 READ 的平衡与风险感知形式。

这套控制器把当前批哪些监督值得做和每个样本属于哪种监督分开：权重跨批共享，隶属度逐样本保留。单一粒度激活且辅助项缺位时，路由损失退化为加权对齐损失；多个粒度同时存在时，不确定组的批熵项还能区分个体熵相同但类别直方图不同的情况，这是固定逐样本标量加权所遗漏的情形。原文实验图表明在雷声腐蚀流中，较低运行风险会把权重移向高信任与中信任目标；该图属于训练动态证据，留出集上的统计置信区间由其他实验承担。

### 在线循环依靠双视图、指数滑动平均与信任保底约束漂移

#### 双视图与逐步更新

每个测试片段构造弱、强两个增强视图。音频弱视图加标准差 0.02 的高斯噪声，强视图标准差为 0.20；弱视图随机遮蔽两段长度 10 的时域区间，强视图遮蔽 4 段长度 20 的区间，两者各遮蔽两个宽度为 5 的频带。视频在弱、强视图中做水平或垂直翻转的概率分别为 0.25 与 0.50，旋转范围由 \(\pm 15^\circ\) 扩大到 \(\pm 45^\circ\)，强视图还把颜色抖动加倍。隶属度在停止梯度支路上计算，主前向评估各项风险后只更新首个融合块的查询、键、值投影，再用指数滑动平均更新教师。

优化采用一次在线 Adam 遍历，学习率为 \(10^{-4}\)，主实验批大小 64；优化器动量、权重衰减与教师更新率的数值在原文中属于证据空白，复现时按证据边界标注。每批之后若熵与物理一致性组合风险上升，就把参数与优化器状态恢复到上一版本并把学习率减半。所有阈值和损失权重跨数据集、跨腐蚀固定，控制器本身省去可调混合系数；额外的两个视图和反向传播构成适应过程的主要计算开销，源模型推理图虽未改写，计算开销仍需计入。

#### 信任保底与冻结规则

当教师置信度门槛筛出的样本数为零时，原文把高信任风险置零，并记录该批为锚点饥饿。若在最近 \(W=10\) 个批中至少出现 \(\tau_{\mathrm{f}}=5\) 次饥饿，就把可训练投影恢复到初始 \(\Theta_0\)，教师恢复到教师初值，并在余下流上冻结两者。其直觉是：反复失去高可信监督时，继续锐化自产伪标签会放大漂移；回滚以初始快照作为锚点。该规则触发后进入冻结状态，作为安全停止机制，其设计超出周期性重启的自愈循环。

#### 固定代理上的界与动态现实

论文给出的收敛讨论假设路由权重固定且已停止梯度，代理目标有下界，梯度满足 \(L\)-Lipschitz 连续，随机梯度无偏且方差不超过 \(\zeta^2\)。在步长不大于 \(1/L\) 时，一步平滑性不等式把下降量、梯度平方范数与梯度方差联系起来；对 \(T\) 步求和并令步长与 \(1/\sqrt{T}\) 成正比，可得到平均梯度平方的 \(O(1/\sqrt{T})\) 界。这里必须保留前提：实际算法每来一批都会重算隶属度和风险，固定代理的界说明给定路由下优化的稳定性；动态控制器在非平稳流上的收敛或错误回滚需要另行验证。

为观察上述更新是否真的改变模态竞争，原文追踪了 VGGSound-C 交通声流上首个融合块的逐批、按头平均注意力路由，横轴覆盖 878 个适应批步。下面的热图把每个查询分配到音频键或视频键的比例分开列出，并与冻结源模型并排；它展示的是实际批轨迹，超出拟合曲线。

![原论文 Figure 5：Fusion attention re-routes over the adaptation stream.](/audio-research-portal/images/papers/2612.28781/figure-5-cf9c08d4fb6b48f0.png)

*论文图 5：首个融合注意力在适应流中的路由轨迹：可训练模型把音频查询更多送往音频键，冻结源模型保持静止（原论文 Figure 5）。*

从上半幅轨迹看，音频查询路由到音频键的比例由约 0.52 升到 0.99，说明可训练投影随信任积累减少了受损视频流对音频查询的干扰；下半幅冻结源模型在同一时间轴上保持恒定。图中的颜色只表示路由权重，准确率由其他面板给出；不同随机种子的带宽在图中为空白。因此这幅图解释的是机制上注意力确实被重路由，收益大小或统计显著性由其他实验承担。

适应后的部署仍按批进行：新批次先走含更新投影的主前向得到预测，再决定是否更新；保底规则触发后，后续批次固定使用回滚后的参数。单样本流式推理、前瞻窗口、缓存状态或单条音频延迟在原文中属于证据空白，批处理结果与实时服务延迟的换算需要另行测量。可确定的是网络沿用源模块，推理图与源模型相同；可训练参数之外的全部参数冻结，使参数存储和优化器状态比全模型适应小，辅助视图与反向传播只在有更新的阶段出现。

### 跨基准主结果与双模态复合腐蚀的准确率证据

#### 评测协议与统计口径

实验在 Kinetics50-C 与 VGGSound-C 上报告 Top-1 分类准确率（%），类别数分别为 50 与 309；单模态视频与音频腐蚀取严重度 5，双模态复合也取严重度 5。Kinetics50-C 含 2,466 个测试片段，VGGSound-C 含 14,046 个；视频侧各 15 种腐蚀，音频侧各 6 种。计算口径是先对每种腐蚀求准确率，再对腐蚀等权平均，属于按腐蚀等权的宏平均，区别于把所有片段汇总的微平均。主结果使用批大小 64 与单次在线 Adam 更新，双模态组合使用批大小 16。比较名单限定于无源方法：TTTA* 带 Oracle 信息，BriMPR 携带源统计，二者作为组外参考单列。

在完整基准比较前，原文用 2 幅受控柱状图说明两路证据的共同贡献，以及纯熵最小化在音频受损时的崩坏。左图对应 Kinetics50-C 雪腐蚀下只留损坏视频、只留干净音频与自适应融合的强制信任对照；右图对应 VGGSound-C 音频腐蚀下的源模型、Tent 与 FGR。两图来自不同测试集，适合分别说明机制，排名比较在各自图内进行。

![原论文 Figure 1：Both streams contribute under video corruption.](/audio-research-portal/images/papers/2612.28781/figure-1-dfb27746f732abaf.png)

*论文图 1：受控柱状对照：两路单模态证据都低于自适应融合，音频腐蚀下 Tent 把预测锐化到塌缩（原论文 Figure 1）。*

按图注原值，左图中只保留受损视频为 31.98%，只保留干净音频为 46.98%，两者都低于 FGR 自适应融合的 64.60%，柱顶四舍五入标为 32.0、47.0 与 64.6；右图中 Tent 从源模型的 23.5% 降至 4.3%，FGR 维持 30.1%。这说明丢弃一路会损失互补信息，而只压熵会把受损模态主导的错误继续锐化。柱形图省略置信区间，属于机制性对照；多腐蚀均值证据由后续实验承担。

#### 单模态视频与音频结果

在注意力融合且只腐蚀一路的主设置下，FGR 在两个基准的视频平均上达到 65.6% 与 58.3%。Kinetics50-C 视频的同一无源注意力融合组内，ABPEM 为 65.0%，READ 为 62.5%，冻结源为 59.9%，FGR 的平均值最高；TTTA* 与 BriMPR 保持组外参考身份。跨 15 种视频腐蚀，FGR 相对 READ 都有提升，雾天差值为 66.3% 对 57.4%；相对 ABPEM 的逐类增益范围为 0.0 到 1.2 个百分点，并在缩放模糊上打平。

音频单模态腐蚀的注意力融合平均为 Kinetics50-C 72.9%、VGGSound-C 36.3%，位于原文所示无源注意力融合组前列。单项上存在局部例外：Kinetics50-C 雷声为 ABPEM 73.8% 对 FGR 73.4%。下面的组合图把 2 个基准的 6 种音频腐蚀、Kinetics50-C 的 15 种视频腐蚀雷达对比，以及 FGR 相对 READ 和 ABPEM 的逐类差值放在同一处；白线区分 Oracle、晚期融合与注意力融合设置。

![原论文 Figure 7：FGR leads on both audio averages under attention fusion.](/audio-research-portal/images/papers/2612.28781/figure-7-1bd5c798e8e3ed16.png)

*论文图 7：两种基准的音频腐蚀准确率、Kinetics50-C 视频十五类雷达对比及相对 READ 与 ABPEM 的逐类增益（原论文 Figure 7）。*

从热图可见，平均列达到 72.9% 与 36.3% 的同时，Kinetics50-C 雷声为 ABPEM 的 73.8% 对 FGR 的 73.4%，平均领先与单项领先按不同口径理解。雷达图给出 15 种视频腐蚀的轮廓，右侧条形图按类展开相对差值；原文说明 FGR 对 READ 的增益为正，对 ABPEM 在缩放模糊上打平。图面给出点估计与差值色阶，误差棒或显著性编码在图中为空白，色深用于读取差值大小与方向。

#### 双模态复合腐蚀

音频与视频同时受损时，融合需要同时处理两路噪声证据。原文在 Kinetics50-C 上把 3 类严重视频噪声与 4 类真实录制音频事件两两配成 12 个组合，腐蚀强度均为 5，批大小降为 16；下面的差值热图显示相对基线的准确率差，各组合的绝对准确率另见正文统计。

![原论文 Figure 6：Dual-modality (compound) corruption on Kinetics50-C: 3 severe video noises × 4 real recorded…](/audio-research-portal/images/papers/2612.28781/figure-6-438a59ad0a2580ec.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 6）

*论文图 6：双模态复合腐蚀的差值热图：FGR 相对 READ 的十二格均为正，相对冻结源的增益也全部为正（原论文 Figure 6）。*

这 12 个组合的平均准确率从冻结源的 11.8% 升到 READ 的 19.1% 和 FGR 的 20.3%，相对源模型约 72% 或 8.5 个百分点。例如散粒噪声叠加雷声时，冻结源、READ 与 FGR 分别为 15.2%、22.8% 与 24.8%。两幅差值图中，FGR 相对 READ 的 12 格全为正，范围约 +0.4 到 +2.1 个百分点；相对冻结源为 +6.6 到 +10.2 个百分点。两面板色标量程不同，跨图比较应读取单元格数值；该证据对应批大小 16，后续批大小 64 的结果由其他实验报告。

### 结构变量、累积组件与小批量信任保底的分项检验

#### 结构替换对照

第一组消融保持可训练投影位置不变，只替换损失构造。硬门控（Hard gate）用阈值硬切取代分级隶属度，证据头关闭（HE-off）用交叉熵替掉证据式头，信任关闭（Trust-off）给各目标相同权重，标量（Scalar）则去掉粒度路由而用单一置信加权对齐。下表列出这些变体与完整 FGR 的 Kinetics50-C 视频均值及 6 种音频腐蚀准确率；读表时必须先记一个协议差异：完整 FGR 行用批大小 64，而其余变体受单块 24 GB GPU 显存限制只能用批大小 32。

| Variant | KS50-C video | Kinetics50-C audio (per corruption) Gau. | Kinetics50-C audio (per corruption) Traf. | Kinetics50-C audio (per corruption) Crowd | Kinetics50-C audio (per corruption) Rain | Kinetics50-C audio (per corruption) Thun. | Kinetics50-C audio (per corruption) Wind |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Full FGR | 65.6 | 75.5 | 71.8 | 71.8 | 73.1 | 73.4 | 71.8 |
| Hard gate | 64.6 | 73.2 | 70.7 | 70.6 | 71.7 | 71.7 | 70.6 |
| Trust-off | 63.7 | 72.2 | 69.4 | 68.5 | 71.8 | 70.5 | 71.3 |
| HE-off | 61.6 | 74.2 | 70.3 | 70.7 | 71.5 | 72.9 | 70.6 |
| Scalar (no granules) | 64.4 | 74.8 | 69.7 | 70.1 | 71.0 | 71.5 | 70.8 |

在本表所列五行中，完整 FGR 的七列数值都高于其余四行，完整行与变体行批大小不同，差距包含协议因素。原文用批大小 32 的 3 随机种子重测完整 FGR，得到视频均值 64.59%、音频均值 72.02%；与同批大小的 Scalar 相比，路由在视频上高 0.2 个百分点、音频上高 0.7 个百分点，并称收益出现在 15 种视频腐蚀中的 12 种与全部 6 种音频腐蚀。这个匹配对照比表中跨协议的 1.2 个百分点差距更能隔离粒度路由本身，3 随机种子的离散度在表中逐项空白。

#### 累积组件与参数敏感性

下一张表把组件按顺序累积到 VGGSound-C 离焦模糊这一单一腐蚀上：从鲁棒增强基线开始，依次加入证据式对齐、焦点风险和信任控制融合。它回答固定顺序下每一步的增益，区别于任意删去一个组件的对称消融；读增量列时结合累计顺序。

| Configuration | RMA | HEO | TFR | TAL | Acc. | ∆ |
| --- | --- | --- | --- | --- | --- | --- |
| Robust aug. (base) | ✓ |  |  |  | 57.8 | — |
| + evidential | ✓ | ✓ |  |  | 59.0 | +1.2 |
| + focal risk | ✓ | ✓ | ✓ |  | 59.3 | +0.3 |
| + trust fusion | ✓ | ✓ | ✓ | ✓ | 59.7 | +0.4 |

表内准确率由 57.8% 依次升到 59.0%、59.3% 和 59.7%，新增贡献分别为 1.2、0.3 与 0.4 个百分点，累计增益 1.9 个百分点。表头列出的 RMA、HEO、TFR、TAL 的全称在原文正文中属于空白，因此这里按行名和勾号解释，并保留缩写原样；另外该结果只有一种腐蚀，置信区间或不同组件顺序在表中属于空白，跨数据集的组件重要性排序由其他实验承担。

原文另做了三项稳定性检查。Kinetics50-C 雪腐蚀的 3 种数据洗牌都得到 64.60%；把蒙特卡洛预算从 1 提到 5、10、20 时，高斯噪声上的 52.38% 与亮度腐蚀上的 76.25% 在小数点后 2 位保持；因此部署只用一次抽样。VGGSound-C 雪上把批正则权重从 1 扫到 10 时，对应 1、2、4、6、8、10 的准确率依次为 57.2%、58.0%、58.3%、58.1%、57.6% 与 57.7%，默认权重 4 在此网格最好；曲线随权重变化。

#### 小批量与恢复、运行代价

小批量会让模型获得更多更新步，却减少每批可信样本。VGGSound-C 音频批大小 16 时，信任保底在 6 种腐蚀上全部触发，平均准确率由 17.8% 提到 22.6%。没有恢复时，人群声与高斯噪声中锚点风险消失的批占比分别为 64.2% 与 38.4%，触发点在第 277 与第 532 批；交通声在第 348 批回滚后准确率由 15.6% 升到 19.5%。当批大小增至 32 和 64，交通声无锚点的批占比从 56% 降到 12% 再到 0，批大小 64 时 6 条音频流均不再触发保底；主结果保持不变，同时小批量恢复仍有独立作用。

运行代价方面，原文在 RTX 4090、Kinetics50-C 高斯噪声、批大小 16 下报告缓存关闭时完整 FGR 与冻结源每批耗时分别为 1662 ms 与 1745 ms；这个总时长受输入缓存条件影响，适应相对冻结的成本需结合缓存条件判断。启用缓存后，FGR 为 1594 ms、冻结源为 93 ms，显露出辅助视图与反向传播的主要成本。结构变体只能在单块 24 GB GPU 上用批大小 32，说明显存也是复现实验的约束；RTF、单样本延迟或总显存峰值在原文中属于证据空白。

### 收益边界、失效情形与复现所需前提

#### 收益与失效边界

结论的边界首先来自腐蚀强度和类别行为。原文明确指出轻度腐蚀下收益变小，而且 Kinetics50-C 雪腐蚀的 50 个类别中有 5 个发生退步；平均提升因此掩盖了类别层面的损失。另一个机制性风险是，如果模型持续犯同一类错误，弱、强视图仍可能给出相同预测，于是高信任粒度继续有样本，依赖锚点稀缺触发的保底规则缺少启动条件。保底的作用限于应对可信样本断供；有害更新的逐次修正与触发前预测的追溯修改在原文机制之外。

粒度收益在不同样本组间分布。原文在 Kinetics50-C 雪上统计，冻结源对 505 个高信任样本与 1,961 个不确定样本分别已有 84.8% 与 59.2% 的准确率；适应后在不确定组纠正 124 个错误并引入 36 个错误，在高信任组只纠正 5 个并引入 1 个。多数净提升来自个体最不可靠的样本，即净增正确数 92 中的 88 来自不确定组，这支持批内多样性目标的作用，也显示高信任组在这些数据中贡献较小；该诊断只有单一腐蚀与一次流统计，外推到所有数据集需另行验证。

实验范围仍有限：单模态结果以 15 种视频与 6 种音频、严重度 5 为主，双模态组合只在 Kinetics50-C 的 3 类视频噪声乘 4 类音频事件上评估，且用批大小 16；小批量恢复则主要在 VGGSound-C 音频上显示作用。主结果的置信区间或误差棒在文中为空白；有限的洗牌、蒙特卡洛预算和权重扫描作为辅助稳定性检查，多基准方差评估由后续工作承担。带 Oracle 的 TTTA* 与携带源统计的 BriMPR 位于无源比较之外，所以无源组领先适用于无源设置，面向所有设置的全方位最优仍待验证。

#### 复现与公开状态

复现还需要保留未披露项的空白。原文的音频采样率、帧长或步长、码率、特征维度、令牌数、教师指数滑动平均系数，以及单样本流式延迟、前瞻窗口或实时因子（RTF）属于证据空白；因此严格的 1 秒音频张量链重建需要另行确认，批耗时换算实时部署时延也需额外测量。主实验虽说明在单块 24 GB GPU 上限制结构变体批大小并在 RTX 4090 测效率，全部主实验的硬件数量与随机种子管理在原文中属于空白，相关数字应按原文条件理解。

原文只提到 BriMPR 使用其官方代码并位于无源方法之外；对 FGR 本身，论文是否公开代码、模型权重、数据或演示链接，以及是否提供可直接运行的系统，目前尚无法确认。因而可以复述方法与结果；对这些资源是否公开可用、权重能否下载或实验能否一键复现，均不能据现有材料作肯定判断。真正复现还需自行准备 CAV-MAE 干净训练与腐蚀流程，并接受部分超参数和信号规格的空白；所给材料中的附录可补充字段同样为空白。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧长或步长、码率、特征维度、前瞻延迟与 RTF。仅给出双视图增强：音频高斯噪声标准差 0.02 与 0.20、时域掩码长度与两个宽度为 5 的频带，以及批处理耗时；因此不能可靠还原 1 秒音频张量形状。
- **训练与评测数据**：源主干为 CAV-MAE，并在干净划分上微调；原文未给干净训练集样本数或时长。测试使用 Kinetics50-C（50 类，2,466 个测试片段）与 VGGSound-C（309 类，14,046 个测试片段），含 15 种视频与 6 种音频腐蚀；主实验批大小 64，双模态复合腐蚀批大小 16。
- **算力与训练耗时**：结构变体受单块 24 GB GPU 可承受的批大小限制；效率测量在 RTX 4090 上完成。原文未说明全部主实验的 GPU 型号与数量，也未给总更新步数或总耗时；测试时按目标流在线遍历，每批一次更新。
- **核心超参数与配置**：Adam，学习率 1e-4；主实验批大小 64、结构变体批大小 32、复合腐蚀与小批量实验批大小 16。高信任阈值 0.9、中信任阈值 0.5，粒度温度 0.05；风险滑动平均系数 0.9，物理项权重 0.2，批正则权重 4；信任保底窗口 10、触发次数 5。
- **推理速度与部署开销**：模型约 166M 参数，仅约 1.77M（约 1.1%）的融合注意力查询、键、值投影可更新；推理保留源前向图，适应额外构造双视图并反向传播。批大小 16、Kinetics50-C 高斯噪声下，未缓存输入每批 1662 ms（FGR）与 1745 ms（冻结源），缓存后为 1594 ms 与 93 ms；原文未给 RTF、单样本延迟或首次可听延迟。
- **开源产物与协议状态**：论文未给出 FGR 的代码、权重或数据下载地址，也未提供可确认归属的公开仓库说明；仅提到 BriMPR 使用其官方代码，因此无法据此确认 FGR 是否开放以及能否直接运行。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.28781v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 CAV-MAE、强度 5、注意力融合协议下，FGR 的 Kinetics50-C 与 VGGSound-C 视频平均分别为 65.6% 和 58.3%，高于 ABPEM 的 65.0% 与 57.5% 及 READ 的 62.5% 与 56.9%，并报告双模态平均 20.3% 对冻结源 11.8%。

- 核心优势：六种音频腐蚀平均上，FGR 在两基准为 72.9% 与 36.3%，略高于 ABPEM 的 72.5% 与 36.1%；批大小 16 时，信任下限使 VGGSound-C 六腐蚀均值由 17.8% 提高到 22.6%。

- 核心优势：只更新第一个融合块的查询、键、值投影及偏置约 1.77M、约 1.1% 参数量，保持骨干冻结和推理图不变，并给出 RTX 4090 缓存输入后 1594 ms 对冻结源 93 ms 的实测耗时。

- 主要短板：Kinetics50-C 雷声单项 FGR 为 73.4%，低于 ABPEM 的 73.8%；结构消融中 Full FGR 使用批大小 64 而其余变体使用 32，不能把全部差异单独归因于目标函数。

- 主要短板：理论平稳界只覆盖固定且阻断梯度的路由权重，教师置信门控阈值、epsilon、教师 EMA 衰减及若干内部损失权重未说明，完整在线动态的收敛与独立复现证据不足。

- 主要短板：评测固定于强度 5 和 CAV-MAE 的既定设置，未给真实流式、长时漂移或端侧部署验证；缓存输入后的自适应耗时 1594 ms 对冻结源 93 ms，实践成本较高。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
