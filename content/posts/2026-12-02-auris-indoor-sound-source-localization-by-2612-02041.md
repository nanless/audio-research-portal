---
title: "Auris: Indoor Sound Source Localization by Learning What the Floor Plan Leaves Out"
date: 2026-12-02
draft: false
tags: [声源定位, 信号处理, 麦克风阵列]
categories: [论文速递]
description: "针对室内混响与小孔径导致常规阵列定位失效的问题，Auris 把可微波动模拟放进感知循环并为每个声源假设补学缺失几何，在 75 个可达仿真户型上以中位第 5 站进入 1 m 内并在真实眼镜行走中把终点误差从 10.4 m 降到 1.0 m，代价是新建筑虽免训练但当前计算为离线运行且一次只假设单个周期信标。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02041"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "平面图缺家具时如何用波动模拟与高斯基元定位室内声源"
paper_digest_original_title: "Auris: Indoor Sound Source Localization by Learning What the Floor Plan Leaves Out"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02041v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02041v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02041v1.pdf"
paper_digest_primary_task: "声源定位"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"setting","id":"setting.microphone-array","label":"麦克风阵列"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对室内混响与小孔径导致常规阵列定位失效的问题，Auris 把可微波动模拟放进感知循环并为每个声源假设补学缺失几何，在 75 个可达仿真户型上以中位第 5 站进入 1 m 内并在真实眼镜行走中把终点误差从 10.4 m 降到 1.0 m，代价是新建筑虽免训练但当前计算为离线运行且一次只假设单个周期信标。"
paper_digest_reader_sections: [{"heading":"小孔径与强混响下到达时差为何同时失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"九次接收端模拟评分全部候选的两阶段感知循环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"互易预测与不依赖波形的频域损失","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"高斯基元补家具与按面积计价的排序","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"仿真户型上更早进入 1 m 内的系统对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"眼镜真机三条行走的平均误差与终点位置","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"价格、频带 schedule 与基元增殖是否必要","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单源与只增不减假设下的复现边界与选型建议","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Maryland, Department of Computer Science, College Park, Maryland, USA"],"name":"Danyil Butkovskyi"},{"affiliations":["University of Maryland, Department of Computer Science, College Park, Maryland, USA"],"name":"Harshvardhan Takawale"},{"affiliations":["University of Maryland, Department of Computer Science, College Park, Maryland, USA"],"name":"Nirupam Roy"}]
paper_digest_abstract_sha256: "f5eb65ff4677faec25b11cc5f485fe60e55839b75f79d37eb7491f35749de39f"
paper_digest_sidecars: {"citation.bib":{"sha256":"92b9125cc539a1e0bc264425d5073c0b9ced5521f0a606d1c93cddb89e178430","url":"/audio-research-portal/client/papers/2026-12-02/2612-02041/citation.bib"},"citation.json":{"sha256":"0eb541dd6776dfb67a94fe99ee7560a71c4dc31aaae24b9831ed2d1700090fb2","url":"/audio-research-portal/client/papers/2026-12-02/2612-02041/citation.json"},"citation.ris":{"sha256":"ffd48dfe28ae49b06017e2aa8b7e1e862021636bea40221c443323ed47a8d555","url":"/audio-research-portal/client/papers/2026-12-02/2612-02041/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a6380ad04d62e0186de8a75a7bdb8ad0a0e295a2705f562d7d6c5a6e4820c211","url":"/audio-research-portal/client/papers/2026-12-02/2612-02041/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "82f504f04d33cd7bed7cee18a234954524087bcc317f7f21eceb56db6bd0b4b4"
paper_digest_api_reader_plan_sha256: "9ad7baa7c64525ede3d39accd79e34c3876e233cbc4c1afd30e38635fc377447"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6bb2c04418ff688f3f7fc6140d7f16d476f3801d18b51b574f292ed2a07d5363"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "149e4b4d57bbaf9114e9716dc863ade94afddcc3af30c26074ba270c7bcd7b19"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bf514bdea93eb2a47c5babb8e78af96f7a87f9e2cf0c3f41bb0129ed3bcda6e4"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9c91546cd3a986cbc272c5b232f750ea630ac0661d824df09f461c4b4ad4c299"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 平面图缺家具时如何用波动模拟与高斯基元定位室内声源

> 英文题目：*[Auris: Indoor Sound Source Localization by Learning What the Floor Plan Leaves Out](https://arxiv.org/abs/2612.02041v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel) → [麦克风阵列](/audio-research-portal/papers/?concept=setting.microphone-array)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 6.7/10 | 清晰度 6.6/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Danyil Butkovskyi：University of Maryland, Department of Computer Science, College Park, Maryland, USA
- Harshvardhan Takawale：University of Maryland, Department of Computer Science, College Park, Maryland, USA
- Nirupam Roy：University of Maryland, Department of Computer Science, College Park, Maryland, USA

## 📌 核心摘要

**问题与瓶颈：** 输入为沿步行多个停止采集的多通道记录、已配准到米制坐标的平面图占据网格、每个停止的阵列姿态与实测阵列传递函数，输出为楼层平面上的声源位置。室内自由场假设同时失效，混响与多径使反射能量可比于直达，临界距离外混响场主导，而机器人与可穿戴阵列孔径仅数厘米至约 20 cm，对应波长为数十厘米至 2 m 以上。学习式定位需要同环境标注数据，平面图虽给出墙与门却省略家具、隔断与材料，使按图仿真在整段步行中系统性偏向同一错误位置而非随机误差。

**核心思路与方法架构：** 与最接近的平面图单独基线相比，增量是把平面图当先验而非真值，对少数最可能假设分别拟合缺失几何并对发明材料收费，再选残差加材料代价最低者。实测为 48 kHz 采样 7 通道记录，仿真采样率摘录未单独说明，记录窗按建筑尺寸取约 100 ms 至 133 ms 并限定在 150 Hz 至 1400 Hz，在 10 cm 网格上以 20 cm 间隔划出候选，每个停止由接收端发起 9 次仿真一次性预测全部候选的多通道谱，损失允许每个频点一个复增益吸收未知声源谱而只比较跨麦克风与跨停止差异。对保留的 3 个假设各用 Adam 经可微求解器拟合高斯基元，频带由 150 Hz 至 350 Hz 逐步放宽到全带，λ 为 0.1 每 m2 的材料代价同时约束优化与排序，系统离线逐停止更新且新建筑只需平面图而无需训练数据。

**关键实验与核心代价：** 在 75 个平面图单独常错但三最低极小之一在 3 个以上停止距源 0.5 m 内因而可达的仿真楼层上，以 12 个停止平均定位误差衡量，Auris 为 2.38 m，低于平面图单独的 2.82 m，原文仅报告两阵列基线平均误差区间为 4.08 m–4.57 m 而未在摘录中明确对应关系，中位首次进入 1 m 为第 5 个停止而平面图单独为第 8 个停止，75 楼层进入 1 m 为 75 个对 68 个。在有完整步行的 197 个楼层上，进入 1 m 为 179 个对 155 个，SRP-PHAT 为 115 个而 I-ASM 为 95 个，平面图单独末停止到达约 139 个对 135 个而基本相当。同一实测楼层穿越房间与走廊的第 2 段步行末端误差为 1.0 m，而平面图单独为 10.4 m。关键代价是 16 个楼层消融中去掉材料代价后末停止新增面积中位由 0.67 m2 增至 9.72 m2 而定位差异不显著，单停止耗时与总耗时摘录未披露而仅说明离线运行。

**适用边界与深读导览：** 结论成立依赖米制配准平面图、已知阵列姿态与水平面传递函数、周期信标发射时刻至每个步行一个公共偏置已知、单声源与二维单墙体材料加均匀阻尼假设，未覆盖大幅改建需删除材料、非周期语音、多声源与真实环境噪声及实时搜索。深究互易预测与损失闭式解可看第 3.3 节，拟合移动与按损失加材料排序可看第 3.4 节，主仿真对比与消融代价可看第 4.4 节至第 4.6 节表格，摘录范围内未发现字面算术矛盾。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 小孔径与强混响下到达时差为何同时失效

救援场景把矛盾说得很直白。浓烟与黑暗让视觉失效，被困者的声音却能绕过拐角并穿过门口，在很远处就可听见。救援者通常手里有建筑平面图，却不知道房间里家具的材质与摆放。本文要回答的是，能否只靠平面图加 wearable 麦克风，在从未进入的房间里找到声源。

常规做法把声源到接收的通道看成未知，只从录音估计位置。自由场中点源只产生一个 expanding 球面波，到达时间随距离增长，幅度按距离倒数衰减，麦克风对之间的时延把声源限定在双曲面上。到达角与相干叠加都依赖一个前提，即阵列听到的是一个干净的直达波前。

下面这张应用示意把输入与期望输出放在同一张俯视图里，适合先建立直觉再进入技术细节。左侧标注被困者、烟雾与救援者，右侧小图给出位置估计，中间用虚线行走轨迹与声波圆环连接两者。请注意声波是穿墙与绕门到达的，这正是直达波假设不成立的视觉隐喻。

[![原论文 Figure 1.：A representative application of Auris: First responder trying to locate survivor’s sound in…](https://arxiv.org/html/2612.02041v1/figure1v2.png)](https://arxiv.org/html/2612.02041v1/figure1v2.png)

*论文图 1：浓烟公寓搜救示意：救援者用眼镜麦克风与平面图估计未进入房间内的被困者声源位置（原论文 Figure 1）。*

像素中可以看到，被困者坐在右上小房间内，同心圆环向外扩散并穿过墙体开口，救援者站在左下大房间沿虚线行走，右下眼镜图标用箭头指向右上小图，小图深色声场中心有一个星标。室内把 3 个前提同时打破，墙与家具让反射能量与直达相当，混响抬高检测基底，机器人与眼镜只有几厘米到约 20 cm 的孔径，而声波长从几十厘米到 2 m 以上。学习式定位放宽传播假设，却要求在同一环境采集带标签录音，部署前难以满足。有平面图本可模拟每个候选声源的通道，但平面图只画墙与门，不画家具与后加隔断，缺的恰是与波长同量级的遮挡物。用画错的几何去比对，会在整条行走上稳定地偏向同一个错误位置。

### 九次接收端模拟评分全部候选的两阶段感知循环

与最近的阵列处理思路相比，改动集中在三处。第一，不再估计方位或时延，而是对每个候选位置做物理假设检验。第二，模拟器放在推理时运行，新建筑只需平面图，不需要建筑专属训练数据。第三，平面图只作先验，缺失几何用可微高斯基元补上，并对补的材料收费。信号规格是统一的，分析频带为 150 Hz 至 1400 Hz，墙体取声速 3 倍空气与密度 20 倍空气，体阻尼为 18.5 s−1。

下表为原文完整设置表的全部行列，覆盖网格、频带、材料、对齐、假设管理、基元数量与优化 schedule，真机与仿真共用同一套取值。阅读时先看网格与候选间隔，再看记录窗如何随楼边长变化，最后看假设数与材料价格，这是复现时最容易错的边界。

| Setting | Value |
| --- | --- |
| Grid / candidate spacing | 10 cm / 20 cm |
| Analysis band | 150 Hz to 1400 Hz |
| Wall material | cw=3c0, ρw=20ρ0 (R2≈93.6 % per interface) |
| Volumetric damping | 18.5 s−1, in the model and in the synthesized records |
| Record window T | max(80,80L/12 m) ms: 100 / 133 ms on the 15×10 / 20×14 m floors |
| Record alignment | emission times known up to one offset per walk; residual ±5 ms |
| Hypotheses Nh / kept / grace margin δ | 3 / 2 / 0.10 |
| Hypothesis separation / retry | 1 m / 3 stops |
| Best cell of the localization map | always a hypothesis or within 1 m of one |
| First geometry fit | stop 1 |
| Material price λ | 0.1 per m2, in the fit and in the ranking |
| Primitives at start / cap | 450 / 1536 (15×10 m), 840 / 3072 (20×14 m) |
| Fit, new / kept hypothesis | 600 / 200 Adam iterations; learning rates: positions 8×10−4→8×10−6 times 0.6L, scales 0.025, rotations 0.005, opacities 0.125 |
| Band (upper edge) | 350 → 700 → 1400 Hz from iteration 0 / 350 / 450 (new) or 0 / 100 / 140 (kept); lower edge 150 Hz |
| Densify (clone, split, prune) | every 4 iterations, 20–344 (new) or 4–96 (kept); threshold: top 5 % of mean positional gradients at the first densification |
| Relocation and opacity reset | iterations 100, 200, 300 (new) and 50 (kept) |
| Random start | one per floor |

上表说明仿真网格为 10 cm，候选为 20 cm，记录窗在 15×10 m 户型取 100 ms，在 20×14 m 户型取 133 ms，真机楼取 115 ms。假设数为 3 个，保留 2 个，间距 1 m。材料价格为每平方米 0.1。上面流程图把一次行走的执行路径画成上下两排，上排黑箭头从输入经头部相关响应与互易采样到可微声学模拟，再经最小二乘优化给出声源估计，下排红箭头从声场重建损失经梯度优化与高斯斑点回到更新后的平面图。请沿黑箭头看主路径，再看红箭头如何把更新后的平面图送回下一站的输入。

[![原论文 Figure 2.：System pipeline. At each stop along the walk, a single set of nine simulations launched from the…](https://arxiv.org/html/2612.02041v1/auris_overview.png)](https://arxiv.org/html/2612.02041v1/auris_overview.png)

*论文图 2：两阶段循环示意：上路固定平面图推断声源，下路固定声源拟合高斯基元更新平面图（原论文 Figure 2）。*

像素中上排从左到右依次是眼镜与定位点与平面图输入、头部网格、带多候选点的户型声场、三维声场体、下排从右到左是声场重建损失、二维参数域、高斯斑点与更新后平面图，左下还有 t1 至 t2 的行走小人。一个贯穿的 1 秒样本有助于看清张量流。真机 7 个麦克风以 48 kHz 采样时，1 秒对应每通道 48,000 个采样点，共 7 通道。系统在每一站截取一扇记录窗，变换到频域后得到每频率一个 7 维复向量。求解器在 10 cm 网格上运行二维波动方程，接收端 9 次模拟同时给出全部空闲候选的预测，再经实测阵列传递函数渲染为 7 通道。原文未披露频点数与帧率细节，此处不补算。候选为平面图空闲格按 20 cm 抽稀，真机楼共 2,507 个。

\[\nabla\!\cdot\!\left(\frac{1}{\rho(\mathbf{x})}\nabla p\right)\;-\;\frac{1}{\rho(\mathbf{x})\,c(\mathbf{x})^{2}}\frac{\partial^{2}p}{\partial t^{2}}\;=\;-\,s(\mathbf{x},t),\]

该式计算目标是在非均匀介质中求解声压，符号中 \(p\) 为声压标量，\(\mathbf{x}\) 为空间位置，\(\rho(\mathbf{x})\) 与 \(c(\mathbf{x})\) 分别为密度与声速场，\(s\) 为声源项。直觉是房间只通过这两个介质场进入方程，墙与空气的阻抗差决定反射，平面图 occupancy 一旦填入墙与空气属性，正向模型即确定。极端取值上，若全域取空气，方程退化为均匀波动方程，只有直达与几何扩散，若墙阻抗差极大，则界面接近全反射，混响拖尾更长。下游上，该方程由可微 k 空间伪谱求解器执行，既产生每个候选的预测记录，也把损失对材料图的梯度回传给高斯基元，这是后文补几何的梯度来源。

### 互易预测与不依赖波形的频域损失

正向模型的材料取法很具体。空气格取空气声速与密度，墙格取 3 倍声速与 20 倍密度，法向入射功率反射约为 93.6%。域边界用完全匹配层吸收，体阻尼代替地板与天花损失。源发射宽带脉冲，比较只在 150 Hz 至 1400 Hz 内进行。二维场按柱面扩散，幅度乘以距离负二分之一次方并在 0.3 m 截断，远场二维与三维差一个正比于频率负二分之一次方的公共因子，被每频率增益吸收。

记录与对齐处理保留方向信息。发射时刻只要求每条行走已知到一个公共偏置，系统为每个候选设置该偏置，使最早记录 onset 恰落在直线到达时刻上。拟合缺失几何时每条记录再允许至多 5 ms 残余平移，通道间相对时序从不改动。预测端用互易降低 cost，接收端把实测阵列传递函数展开为 9 个圆谐波，阶数 4，每站 9 次模拟同时预测全部候选的 7 通道。在 1400 Hz 水平环上未解释能量仅 0.16%。几何拟合时则从假设声源做一次正向模拟并在阵列周围采样，同一材料图下两种形式在假设点数值一致。

下式是定位图的核心，它比较预测谱与记录谱在全部已累积站点上的差异，候选与材料图共同决定得分。式中 \(\mathbf{y}_{i}\) 为第 \(i\) 站记录谱，\(\hat{\mathbf{y}}_{i}\) 为预测谱，\(a(f)\) 为每频率公共复增益，\(\pi_{f}\) 为记录功率占比。每条记录先归一到单位能量，预测乘以相同因子，使响亮站点不主导结果。

\[\mathcal{L}(c;w)\;=\;1\;-\;\sum_{f}\pi_{f}\,\frac{\bigl|\sum_{i}\hat{\mathbf{y}}_{i}(f;c,w)^{\mathsf{H}}\,\mathbf{y}_{i}(f)\bigr|^{2}}{\sum_{i}\|\hat{\mathbf{y}}_{i}(f;c,w)\|^{2}\;\sum_{i}\|\mathbf{y}_{i}(f)\|^{2}},\]

直觉是该损失只问跨麦克风与跨站点的相对差异，不问声源频谱与绝对到达时间。每频率的最优增益有闭式解，剩余残差即最佳匹配也解释不了的能量占比，0 表示完全复现，1 表示完全无关。极端上，若预测与记录只差一个每频率公共复数，损失为 0，若预测与记录正交，分子为 0 而损失为 1。下游上，该损失在裸平面图下对全部候选求值即定位图，每站重建一次，代价只与站点数有关而与候选数无关，后文假设选择与排序都建立在它之上。

### 高斯基元补家具与按面积计价的排序

缺失物体的误差是结构性的。靠近传播路径的家具会平移到达时间并投下声影，每站以同样方式扭曲预测，多站平均不能抵消，定位图最小值会整条行走停在同一个错误格。直接加材料又有新风险，足够多的材料放在错误假设周围也能反射并重定向声场，让错误假设同样拟合记录。系统因此只给少数假设补材料，并对补的每平方米收费。

基元如何变成介质由下式规定，式中 \(w_{0}\) 为裸平面图材料图，\(w\) 为补后材料图，\(\boldsymbol{\mu}_{k}\)、\(\mathbf{\Sigma}_{k}\) 与 \(\alpha_{k}\) 分别为基元中心、协方差与不透明度，\(G_{k}\) 为高斯 footprint。每个 footprint 上限 0.99，低于 2×10−4 舍去，协方差展宽 0.3 倍格子平方以保证至少约半格宽度。止点 0.5 m 内与假设声源 0.3 m 内强制为空气。

\[\begin{split}w(\mathbf{x})&=w_{0}(\mathbf{x})\;+\;\bigl(1-w_{0}(\mathbf{x})\bigr)\Bigl(1-\prod_{k}\bigl(1-\alpha_{k}\,G_{k}(\mathbf{x})\bigr)\Bigr),\\ G_{k}(\mathbf{x})&=e^{-\frac{1}{2}(\mathbf{x}-\boldsymbol{\mu}_{k})^{\!\top}\boldsymbol{\Sigma}_{k}^{-1}(\mathbf{x}-\boldsymbol{\mu}_{k})},\end{split}\]

直觉是基元只在需要处放实体，任一不透明基元覆盖即变实，不需要的基元可直接剪除，比稠密网格更稀疏局域。极端上，全透明时乘积为 1 而 \(w=w_{0}\)，回到裸平面图，拟合初期反而因微弱基元使损失中位上升 0.09。某基元完全不透明且覆盖时，该格直接取墙属性。下游上，该式经介质映射进入波动方程，损失对 \(w\) 的梯度指明何处加材料降低误差，链式法则再推动基元移动、生长与消退。新假设从均匀低不透明度出发经 600 步 Adam 更新，保留假设带旧基元经 200 步短拟合，频带由 150 Hz 至 350 Hz 经 700 Hz 展宽到全带。假设管理上保留上站最优 2 个，新假设宽限 0.10，候选极小值间距至少 1 m，且 3 站内拟合过的格一般不重试，但定位图最优格总能进入假设集。

\[\begin{split}S(h)&=\mathcal{L}(h;w_{h})\;+\;\lambda\,A(w_{h}),\\ A(w_{h})&=\sum_{\mathbf{x}}\bigl(w_{h}(\mathbf{x})-w_{0}(\mathbf{x})\bigr)\,\Delta x^{2},\end{split}\]

直觉是得分等于剩余声学失配加发明面积乘以单价，面积越大越贵，真源只需小块材料补上被遮挡处，错误假设要么解释不了，要么靠大面积散布材料硬拟合。极端上，价格为 0 时拟合中位面积达 9.72 m2 而最终配置仅 0.67 m2，错误假设也能反超，价格过大则所有假设都不敢加材料而退化为仅平面图。下游上，每站得分最低的假设即当年估计，竞争假设把基元带到下一站继续拟合。在基准行走的 7,188 次拟合中，加罚后中位面积 0.65 m2，最大 1.53 m2，真源附近拟合有中位 41% 材料落在隐藏物体上，远离者仅 16%，这正是排序能区分真伪的物质基础。

### 仿真户型上更早进入 1 m 内的系统对照

评测公平性先说清。仿真共 200 个户型分 5 组，平面图缺 2 至 12 个大物体，覆盖 4.5 m2 至 28.8 m2。每户型一条 12 站行走，所有系统用同一记录、位姿与候选。记录由同一求解器在含隐藏物体的真世界合成，只加峰值下 80 dB 带限噪声基底，因此只隔离缺失几何的影响，不检验 2 维、单墙材料与均匀阻尼等模型近似。筛选按仅平面图预走划分，57 个简单户型、75 个可达户型、68 个不可达户型。可达指仅平面图常错但定位图前三极小值在 3 站以上含真源，是检验补几何的主战场。

下表为可达组主结果，含仅平面图、已知隐藏物体的上限与两种阵列处理基线，指标方向为平均误差越低越好，进入 1 m 的户型数与站数越多越好，首达站越小越好。请先看平均误差列的排序，再看首达站的中位差异，最后看第 12 站的例外。

|  | Mean error (m) | Within 1 m of the source Floors | Within 1 m of the source First stop | Within 1 m of the source Stops (of 12) | Within 1 m of the source At stop 12 |
| --- | --- | --- | --- | --- | --- |
| Auris | 2.38 | 75 | 5 | 4.5 | 62 |
| Floor plan alone | 2.82 | 68 | 8 | 3.7 | 64 |
| SRP-PHAT | 4.57 | 41 | 11 | 1.2 | 35 |
| I-ASM | 4.08 | 32 | 8 | 1.2 | 24 |
| Objects known | 0.00 | 75 | 1 | 12.0 | 75 |

该表显示 4 个可比系统中本文方法平均误差 2.38 m 最低，低于仅平面图的 2.82 m，更低于 SRP-PHAT 的 4.57 m 与 I-ASM 的 4.08 m。75 个户型全部在某站进入 1 m 内，而仅平面图为 68 个，中位首达站为第 5 站而非第 8 站。配对比较中更早到达发生在 43 个户型，同站 25 个，更晚 7 个，符号检验 p=2×10−7。平均误差的配对秩检验 p=2×10−4。已知物体上限平均误差 0.00 m 且首站即中，仅作参照，不参与 4 个系统的最优排名。未胜出项在最后一列，第 12 站时仅平面图有 64 个户型在 1 m 内，本文方法为 62 个，说明终点附近优势不在本文方法。

下图把上述首达差异画成随站点累积的比例曲线，横轴为第 1 至第 12 站，纵轴为已进入 1 m 内的户型比例。导读时请先确认图例颜色与纵轴方向，再比较两条阶梯曲线在第 6 站与第 9 站附近的垂直差距，最后看第 12 站的终点取值。

[![原论文 Figure 8.：Share of the 75 reachable floors on which the estimate has come within 1\\,m of the source by…](https://arxiv.org/html/2612.02041v1/fig8_found_by_stop.svg)](https://arxiv.org/html/2612.02041v1/fig8_found_by_stop.svg)

*论文图 8：75 个可达户型上随站点累积进入 1 m 内的户型比例，蓝色为本文方法，橙色为仅平面图（原论文 Figure 8）。*

像素中蓝色曲线始终在橙色之上，第 6 站约为 64% 对 33%，第 9 站约为 84% 对 57%，第 12 站为 100% 对 91%，浅色带为 95% 自助区间且两带在中段分离明显。分户型看 4 个组中本文方法平均误差更低，仅大公寓组更高，为 3.01 m 对 2.79 m。在全部 197 条完整行走上，本文方法更早到达发生在 83 个户型，更晚 19 个，对应配对比较 p=10−10，找到户型 179 对 155，平均误差 2.31 m 对 2.45 m 未达显著，p=0.055。简单组上补几何反而有害，平均误差 1.18 m 对 0.58 m。不可达组上本文方法进入 1 m 内 49 对 32，平均误差 3.15 m 对 3.57 m。材料量上可达组终点优胜假设中位 0.73 m2，其中位 46% 落在隐藏物体上。

### 眼镜真机三条行走的平均误差与终点位置

真机检验模型近似。设备为 Meta Aria 第一代眼镜的 7 个麦克风，以 48 kHz 采样，位姿来自多会话同步定位与建图，阵列响应为水平环实测传递函数。环境为约 17×11 m 的两室加走廊，平面图手工描墙与门，家具未描，候选共 2,507 个。声源为扬声器信标，每秒一次 5 ms 由 80 Hz 至 2500 Hz 的指数扫频，系统并不知道该波形，发射时刻由每播拟合周期得到并只保留每条行走一个公共偏置。3 条行走分别在对面房间、跨房间进走廊往返、以及从 13.7 m 到 1.6 m 接近柜内声源。

下表给出每条行走在全部站点上的平均误差，本文方法跑两次随机初始化以考察基元起点的影响。请先看站点数列确认行走长度，再比较本文方法两次取值与仅平面图列，最后看两种阵列基线是否曾进入 1 m 内。

| Walk | Stops | Auris | Plan alone | SRP-PHAT | I-ASM |
| --- | --- | --- | --- | --- | --- |
| Walk 1 | 14 | 2.45, 2.18 | 4.11 | 4.97 | 4.85 |
| Walk 2 | 15 | 3.85, 3.11 | 7.07 | 5.95 | 5.47 |
| Walk 3 | 14 | 2.17, 2.51 | 2.40 | 7.74 | 4.32 |

该表显示第 1 条行走本文方法两次为 2.45 m 与 2.18 m，平均 2.32 m，低于仅平面图的 4.11 m，终点为 3.2 m 与 1.8 m 对 5.7 m。第 2 条行走两次为 3.85 m 与 3.11 m，平均 3.48 m，低于仅平面图的 7.07 m，前 9 站两者多同格，从第 10 站进入走廊后仅平面图答在距声源 10.4 m 至 11.3 m 的走廊处，而本文方法在一轮全部后 6 站答在 1.0 m 处，另一轮其中 4 站答在 1.0 m 处，两轮终点均为 1.0 m 处。第 3 条行走两次为 2.17 m 与 2.51 m，平均 2.34 m，与仅平面图的 2.40 m 基本持平，但首达 1 m 内为第 6 站与第 9 站早于仅平面图的第 10 站。SRP-PHAT 与 I-ASM 在 3 条行走上平均为 4.32 m 至 7.74 m，且从未进入 1 m 内。听测方面原文未报告人工 MOS 与 ABX，主观结论只依赖上述距离误差，不作听感外推。

作者只说明当前计算为离线运行，未披露单步分钟级耗时，因此部署代价只能从设置推断。每站需 9 次接收端模拟建定位图，再对至多 3 个假设各做一次长短不一的拟合，每次迭代含一次正向模拟与其梯度。新建筑的代价是提供米制配准平面图与阵列传递函数表，无需重训。阵列几何本身不需要已知，更换平台只换响应表，这正是眼镜这种被头部散射影响的不规则阵列仍可运行的原因。

### 价格、频带 schedule 与基元增殖是否必要

消融在 16 个可达户型上每次去掉一部分，每组 3 至 4 个户型，行走、记录与随机起点与最终配置一致。无价格指拟合与排序中单价取 0，全频带指从第一次迭代即用全带而非由 350 Hz 展宽，无增殖指只移动、变形与衰减初始基元而不克隆、分裂、剪除、重定位与重置不透明度。比较只在变体走到第 12 站的 11 或 12 个户型上配对进行。

下表每格为变体斜杠最终配置的并列取值，含平均误差、配对秩检验 p 值、进入户型数、中位首达站、变体更早或更晚的户型数，以及终点优胜假设的中位发明面积。请先看面积列的数量级差异，再看 p 值是否越过 0.05，最后看首达站的中位与配对计数是否一致。

|  | Compared | Mean error (m) | p | Floors | First stop | Sooner / later | Material (m2) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| No price | 11 | 2.45 / 2.23 | 0.12 | 11 / 11 | 8 / 5 | 2 / 3 | 9.72 / 0.67 |
| Full band | 12 | 1.88 / 2.34 | 0.11 | 11 / 12 | 1 / 4.5 | 4 / 3 | 0.43 / 0.73 |
| No densification | 11 | 1.89 / 2.37 | 0.08 | 11 / 11 | 2 / 4 | 4 / 1 | 0.81 / 0.71 |

该表显示无价格时终点面积中位为 9.72 m2 对 0.67 m2，达约 15 倍，且落在隐藏物体上的比例为 17% 对 32%，但定位差异不显著，平均误差 2.45 m 对 2.23 m，p=0.12，更早 2 个更晚 3 个。全频带平均误差 1.88 m 对 2.34 m，p=0.11，中位首达 1 对 4.5，更早 4 个更晚 3 个。无增殖平均误差 1.89 m 对 2.37 m，p=0.08，中位首达 2 对 4，更早 4 个更晚 1 个。3 个变体的 p 值均未达到显著，且首达中位更早并未在配对计数上显著，因此原文保留频带 schedule 与自适应控制更多是沿用高斯泼溅配方，而非这些户型上定位必需。缺失的消融是完全去掉基元，即仅平面图本身，其结果见主结果表，不再重复。

单假设变体未报告，原因是定位图最优格总在假设集内或其 1 m 内，单假设将始终停在仅平面图答案附近，无法检验。早期配置与最终配置的差别在于是否保证最优格进入假设集以及是否从第 1 站即拟合，在同走的 71 个户型上中位首达均为 6，更早 19 个更晚 20 个，平均误差 2.73 m 对 2.77 m，p=0.79，同样不显著。这说明假设选择规则的改动不是收益来源，收益来自为每个假设补几何并按面积计价。

### 单源与只增不减假设下的复现边界与选型建议

假设边界先说清。损失每频率共享一个跨站点复增益，要求声源带 150 Hz 以上能量且发射时刻每条行走只差一个公共偏置，实验用周期信标满足，非周期源需按 onset 切窗，遮挡下会切错。基元只加材料不删材料，大改建筑需要先用相机或雷达更新平面图。损失假设单声源，评价加了噪声基底但未加真实建筑环境声，原文提出多源可联合打分而环境声可作漫射场，但均未验证。

仿真与真机的证据强度不同。仿真记录与模型共用同一求解器、网格、墙材料、阻尼、阵列模型与脉冲，只差隐藏物体，因此能证明缺失几何是仅平面图误差的全部来源，真机才检验 2 维、单墙材料、均匀阻尼与波形失配。筛选出的可达组是主结论的适用前提，简单组上补几何反而把平均误差拉高，不可达组上源常不在假设集中，选型时需先判断平面图定位图是否已含真源候选。

复现需区分三件事。代码、权重与数据的公开下载信息原文未披露，本次也未确认可用，不作已公开表述。平面图可以是建筑图、疏散图扫描或手工描图，但须米制配准到位姿坐标系。计算方面作者只说明当前计算为离线运行，未披露单步分钟级耗时、RTF 与显存，离线重放 3 条真机行走是唯一已验证路径。若需在线搜救，还要另测每站 9 次模拟加多假设拟合的延迟与功耗。

工程上，若已有平面图且声源为低频可达的周期信标，优先用本文的两阶段循环，先看定位图是否多峰，再对少数假设补小面积材料并按面积计价。若平面图已很准或终点本就在视距内，补几何可能无益甚至有害。若建筑变化大或存在多源与强环境声，原文的三项未来工作分别对应语音先验、第二传感器先更新大偏差、以及多源联合打分，此时不宜直接套用单源周期假设。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：分析频带 150 Hz 至 1400 Hz，仿真网格 10 cm，候选间隔 20 cm，记录窗按楼边长取 100 ms 至 133 ms，真机窗 115 ms，圆谐波阶数 4 对应每站 9 次仿真，作者只说明当前计算为离线运行，未披露单步分钟级耗时
- **训练与评测数据**：200 个程序化多房间户型分 5 组每组 40 个，平面图缺 2 至 12 个大物体，仿真每户型一条 12 站行走，真机为约 17.3 m 走廊加两 furnished 房间的 3 条行走
- **算力与训练耗时**：原文未披露仿真训练用硬件型号与数量，成本以离线运行说明，未披露单步分钟级耗时，评价提到单卡并行拟合但未给出可复现的完整硬件清单
- **核心超参数与配置**：假设数 3 个保留 2 个宽限 0.10，间距 1 m，重试间隔 3 站，材料价格每平方米 0.1，新假设 600 步保留假设 200 步 Adam 更新，频带由 350 Hz 经 700 Hz 展宽至 1400 Hz
- **推理速度与部署开销**：作者只说明当前计算为离线运行，未披露单步分钟级耗时、RTF 与显存占用，新建筑只需平面图而无需建筑专属训练数据
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示页的公开下载信息，本次亦未确认可直接运行的作者资源，不作已公开表述
- **附录与补充材料要点**：附录给出每条行走的完整设置表，仿真与真机共用同一套设置，失效分析指出简单户型上补几何可能把估计拉偏，真机部分说明信标周期漂移与切窗方式

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.02041v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以9次接收端互易仿真一次性为全部候选打分，并以每频点复增益闭式吸收未知声源谱，机理完整可核验。

- 核心优势：在75可达楼层中位第5停止进入1米优于平面图单独第8停止，197楼层179对155且实测末端1.0米对10.4米。

- 主要短板：仿真记录与定位模型共享同一波求解器构成逆犯罪，只能检验缺失几何而非前向建模误差泛化能力。

- 主要短板：实测仅限一个楼层段手描平面图且16楼层消融三项配对p为0.12、0.11、0.08均不显著，公开泛化不足。

- 主要短板：计算仅说明离线运行而未披露单步分钟级耗时，无实测RTF、延迟与硬件规格，工程实测完全缺失。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
