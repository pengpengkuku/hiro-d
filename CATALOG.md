# HIRO D · 产物目录

先按要做的事查找。对照 [生产流程](PRODUCTION.md) 判断成熟度。这里列的是仓库内可用入口和实际缺口，规划中的产品线不代表已经有成品。

## 规则重叠时

同一对象、同一状态以最近确认的决定为准。先识别用户在做什么，再使用对应章节。章节编号、试样日期和暂定参数本身不构成替代关系。

| 容易混淆的场景 | 当前采用 |
| --- | --- |
| 回答、原件与自定义交互 | 21 按读者需要选择表达方式。12 管数据含义，16 管图表，19 管正文。查看已有原表无需生成额外视图。 |
| 对话列表、工作进展、最终答案 | 11 管收藏与已读，20 管进展和等待，19 管答案。完成可以未读，等待决定不能标成完成。05 全程保护阅读位置。 |
| 文章、图说与留白 | 19 管两种正文密度，09 的 10 / 26 / 10 只用于那组图说。08 管对齐，07 的构图按内容取舍。 |
| 平级切换、父子导航和侧栏 | 10 管平级等宽切换，17 管上下两级，14 管窄导航。11 的收藏书签取代该行竖标，筛选可重叠。 |
| 分析、图表和工作区 | 12 管数据含义，13 管三个决策视图，16 管按加入顺序分轨。15 管全屏双出口，18 的常驻分区只用于反复核对。 |
| 动效、材质和颜色 | 01 的比较动作沿用，读数按 05 原位更新。02 的材料研究受 03 的按压修订约束，06 的唤醒键光心居中。04 的色样按规格名取色。 |

## 我想直接使用

| 任务 | 最短入口 | 使用边界 |
| --- | --- | --- |
| 使用视觉总监技能 | [visual-director](SKILL.md) · [使用说明](README.md#使用视觉总监技能) | 下载完整仓库，保留目录结构 |
| 判断何时用一句话、比较表或自定义交互 | [21 回答的形式](standards/21.md) · [拼版试算](lab/north-proof.html) · [十三档原表](lab/north-options.csv) · [Pi 短指引](packages/pi/README.md) | PM-CONFIRMED · 常用操作复用现有能力。具体宿主的比较语法与离线试样为复用候选 |
| 看懂任务进展、异常恢复与何时需要决定 | [20 对话进展](standards/20.md) · [离线试样](lab/conversation-progress.html) · [动态预览](assets/conversation-progress.gif) | PM-CONFIRMED · 逐行追加、原位更新、延后整理、完成收束。答案沿用第 19 章。回放时长与合成数据仅供试验 |
| 排中文长文、混排英数、校准标题和换字 | [19 精密排版](standards/19.md) · [交互试样](lab/precision.html) · [并排比较](assets/precision-reading.png) · [共用 CSS](packages/markdown/precision.css) · [用法](references/markdown.md#precision-typography) | PM-CONFIRMED · 中文长文。两种阅读器默认沉浸，快速查阅切换紧凑。光学校准和换字位移须现场复测 |
| 边阅读结论边核对研究程序和记录 | [18 桌面研究工作台](standards/18.md) · [离线试样](lab/research-desk.html) · [单程序](assets/research-single.png) · [多机器人](assets/research-multi.png) | PM-CONFIRMED · 仅用于频繁核对证据的桌面工作。单程序直读，多项按目的独立展开。尺寸和窄窗处理为试样值 |
| 区分一级主题与二级视图 | [17 两级导览](standards/17.md) · [图录加印试样](lab/navigation.html) · [窄窗](assets/navigation-777.png) · [宽窗](assets/navigation-1366.png) | PM-CONFIRMED · 一级文字下划线，二级等宽竖标。切回时保留视图、试算与阅读位置。尺寸为试样值 |
| 选择图表，联动日期与逐日明细 | [16 图表与逐日读数](standards/16.md) · [首印去向](packages/charts/index.html) · [构件说明](packages/charts/README.md) | PM-CONFIRMED · 按加入顺序一项一轨，日期与读数相随，跨页保持选定日。合成案例、布局参数和构件接口为复用候选 |
| 设计窄栏导航 | [14 图文导航](standards/14.md) · [图录工作区](lab/workspace.html) | PM-CONFIRMED · 竖标覆盖图文，焦点和当前位置各自可辨。窄栏尺寸为试样值 |
| 从清单进入全屏明细再返回 | [15 全屏明细](standards/15.md) · [打开首条图录](lab/workspace.html) | PM-CONFIRMED · 图形入口与双出口回到原记录。市场、日期与指标的收合方式为 PROVISIONAL |
| 比较模型、试算并确认个人计划 | [13 决策视图](standards/13.md) · [图录加印试算](lab/decision-views.html) | PM-CONFIRMED · 排行榜、月度误差、历史预测与实销各占一个平级视图。合成试样只在当前页面演示确认与恢复 |
| 编排密集数据、微型图与分析图表 | [12 数据美学](standards/12.md) · [展览图录发行表](lab/data-reading.html) | PM-CONFIRMED · 视觉方向。合成试样展示比较轴、缺值及可核对的分组汇总。具体尺寸与交互待验证 |
| 从对话列表找回收藏与未读结果 | [11 圣光金与收藏](standards/11.md) · [对话侧栏](lab/conversation-status.html) | PM-CONFIRMED · 收藏、当前项与工作状态分别呈现。浅色试样使用合成内容 |
| 切换同组视图 | [10 等宽竖标按钮](standards/10.md) · [白瓷展导览](lab/marker-tabs.html) | PM-CONFIRMED · 每项保留竖标，灰蓝原地切换，整组等宽。仅用于互斥视图 |
| 从列表选择记录 | [10 多行竖标](standards/10.md) · [白瓷展作品目录](lab/marker-list.html) | PM-CONFIRMED · 整行可点，竖标随整组文字伸展，当前项白底蓝标，悬停保留选择 |
| 检查分组与垂直节奏 | [09 判断与反例](standards/09.md) · [可调书页](lab/space-book.html) | PM-CONFIRMED · 10、26、10 px 仅适用于这两组图说 |
| 理解 HIRO D 审美初版 | [《白瓷展》原图](assets/white-porcelain.png) · [07 作品与判断](standards/07.md) | PM-CONFIRMED · 认可整幅作品的优雅与分寸。具体构图、配色和比例随任务判断 |
| 检查空间平衡与光学对齐 | [08 判断与验收](standards/08.md) · [同一条顶线](lab/space-light.html) · [同一排工具栏](lab/space-ui.html) | PM-CONFIRMED · 同行同列、光学对齐与两项反例。具体尺寸和光带参数仅供试样使用 |
| 使用唤醒按键 Awake | [体验与调光](gallery/awake.html) · [HTML / React 接入](packages/awake/README.md) | [06 定稿](standards/06.md) · [跨场景已验证](verification/awake.md) · [装箱单](verification/awake-consumer.html) |
| 使用水晶按钮 | [打开画廊](gallery/index.html) · [调用与验收](packages/sapphire/README.md) | [跨场景已验证](verification/sapphire.md) · [收藏报告](verification/consumer.html)。原生 HTML / React，视觉细节待评看 |
| 让结果可比较、操作顺手 | [01 动线](standards/01.md) · [费用样册](assets/index.html) | 已确认的比较方式。读数变化遵循 05 |
| 提取蓝色与材质 | [02 内润的蓝](standards/02.md) · [原画](assets/after-rain.png) · [调光](assets/light.html#studio) · [切面反光](lab/crystal.html) | 主视觉与试样。历史按钮按压会缩小、增亮，别拿它当生产实现 |
| 判断光照与按压 | [03 光照一致性](standards/03.md) | 日常按钮在原位收暗，取代 02 样本的按压行为 |
| 表示商品规格颜色 | [04 商品色样](standards/04.md) | 保留色名，色样与品牌材质分开。尚无独立组件 |
| 保持视线、焦点和阅读进度 | [05 视觉连续性](standards/05.md) · [手感实验](lab/motion.html) | 原则已确认，统一毫秒数未确定。实验暂停，供回看 |
| 阅读 Markdown | [试读工作室 README](gallery/reading.html) · [基础 CSS](packages/markdown/markdown.css) · [精密排版 CSS](packages/markdown/precision.css) · [用法](packages/markdown/README.md) | PM-CONFIRMED · 阅读样式已定稿，沿用接入方的渲染器 |
| 体验 Streamdown 整页阅读 | [打开设计指南](gallery/streamdown.html) · [串流回放](gallery/streamdown.html?play) · [复验说明](packages/streamdown/README.md) | 第 19 章正文已定稿。整书导航与回放为 PROVISIONAL |
| 比较三种阅读顺序 | [字号与间距](research/typography.md) · [三版试排](lab/typography.html) | PROVISIONAL。看过「逐项核对」不等于整套参数定稿 |

## 研究与来源

- [一只碗的距离](research/space.md) · [展厅](lab/space.html) · [固定总量的书页](lab/space.html#book) · [工作台](lab/space.html#work)。展厅结论见 08，书页局部定稿见 09，工作台分栏仍在研究。

- [蓝的分寸 · 色彩层级](research/color.md) · [光隙、书页、选择和同色对照](lab/color.html)。PROVISIONAL。研究艺术作品如何影响界面用色，附已有定稿取值和明暗对比。多选为本地演示。

- [设计审美选读](research/reading.md) · [Apple 研读](research/apple.md) · [交互练习](lab/apple.html) · [《雨后》创作记录](research/rain.md)。外部作品是参考，进入规范的取舍见 01–05。
- 01–05 和 assets 取自共创时的 visual-director 资料，保留相对链接和旧样本。后续修订以对应规范的确认范围为准。《雨后》原图 SHA-256 以 7CFC159573AB 开头。
- FBA《動線版》是 01 的原项目定稿，原件指纹 D91426F05D8C。这里保留离线样册与取舍，完整业务应用、旧草稿、录屏与重复压缩包留在原项目。
- 先前 HIRO 合成数据评审曾观察到切换对话丢草稿、工作台返回错位、窄屏标题消失、预览挤动阅读区。这些是复验线索，尚未在当前线上版本核实。
- 历史十轮五级评分没有选出稳定胜者。当前手感试样支持 Good / Bad 与重播，两版结果不能混为同一份数据。

## 产品地图

| 产品线 | 已有基础与下一处缺口 |
| --- | --- |
| 基础设计 | 01、05、19 与三版排版试样。长文已定稿，密集界面另行判断 |
| 材质 | 02、03 与原画取色。真实 HDR 未测 |
| 动效 | 05、手感实验与 06 唤醒按键。亮灭时间只适用于这颗按键 |
| 交互 | 01、03 的命中与反馈。磁吸仍是研究题 |
| 元件 | 唤醒按键与水晶按钮各有入口。按使用场景选择 |
| 交互模式 | 费用对照与恢复。跨对话返回待验证 |
| 空间布局 | 08 光学对齐与 FBA 宽窄屏样本。明细展开的位移已有独立试样，实际产品仍待验证 |
| 数据可视化 | [图表构件](packages/charts/README.md)含横条、折线与分轨、饼图与环形图、两阶段桑基图及跨页日期定位。离线试样已验证，尚待第二个产品场景检验 |
| AI 体验 | [20 对话进展](standards/20.md)覆盖自行恢复、等待决定与完成收束。[21 回答的形式](standards/21.md)区分原件的默认操作与需要创作的交互。长会话与真实负载仍待产品实测 |
| 艺术指导 | 《雨后》与选读。未指定唯一视觉风格 |
| 声音 | 尚无产物 |
| 品质验证 | 随各作品记录实际验证与反例。用户评价单独记录 |
