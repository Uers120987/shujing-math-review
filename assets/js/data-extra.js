/* 学习计划与方法论 · 原创整理 */
window.STUDY_PLAN = [
  {
    id: 'phase-1',
    name: '第一阶段 · 基础重建',
    range: '第 1–2 周',
    goal: '把教材章节顺序走一遍，每个知识点至少配 3 道基础题，先求“会”，再求“快”。',
    tasks: [
      { id: 'p1-1', title: '函数与极限：定义域 + 七种未定式', desc: '读 5 个知识点，完成本章章节测试，重点练等价无穷小和 1^∞。', chapter: 'calc-1', kind: '高数' },
      { id: 'p1-2', title: '导数与微分：把求导练成肌肉记忆', desc: '基本公式默写一遍；隐函数、参数方程各做 2 题。', chapter: 'calc-2', kind: '高数' },
      { id: 'p1-3', title: '中值定理：先背条件，再学构造', desc: '罗尔/拉格朗日/柯西各配 1 道证明；洛必达与泰勒各 3 题。', chapter: 'calc-3', kind: '高数' },
      { id: 'p1-4', title: '不定积分：四类方法排队', desc: '基本积分表默写；凑微分 4 题、分部积分 4 题。', chapter: 'calc-4', kind: '高数' },
      { id: 'p1-5', title: '定积分：换元必换限', desc: '牛莱公式、变限积分、对称区间、反常积分各练 2 题。', chapter: 'calc-5', kind: '高数' },
      { id: 'p1-6', title: '定积分应用：画图 → 微元 → 积分', desc: '面积、旋转体体积各 3 题，物理应用选做 2 题。', chapter: 'calc-6', kind: '高数' },
      { id: 'p1-7', title: '微分方程：认类型再套公式', desc: '可分离、一阶线性、二阶常系数各 2 题，整理特征根三种情况。', chapter: 'calc-7', kind: '高数' },
      { id: 'p1-8', title: '线代起步：行列式 + 矩阵', desc: '行列式性质与展开；矩阵乘法、逆、伴随各 2 题。', chapter: 'lin-1', kind: '线代' },
      { id: 'p1-9', title: '机械制图：幅面、比例与尺寸标注', desc: '读制图基础 3 个知识点，完成 3 道章节题；把尺寸四要素和各图线用途默写一遍。', chapter: 'draw-1', kind: '制图' },
      { id: 'p1-10', title: '机械制图：三视图与点线面投影', desc: '读投影法 3 个知识点，完成章节题；重点练“长对正、高平齐、宽相等”和补第三投影。', chapter: 'draw-2', kind: '制图' }
    ]
  },
  {
    id: 'phase-2',
    name: '第二阶段 · 题型强化',
    range: '第 3–4 周',
    goal: '按题型而不是按页码刷题。每类题整理“识别标志 → 第一步 → 易错点”，形成自己的题型卡片。',
    tasks: [
      { id: 'p2-1', title: '矩阵与逆：穿脱原则专项', desc: '把 (AB)^T、(AB)^{-1}、A* 的关系整理成一页；完成矩阵章节测试。', chapter: 'lin-2', kind: '线代' },
      { id: 'p2-2', title: '初等变换：行阶梯形流水线', desc: '每天 3 个矩阵化行最简形；完成方程组解的判定专项。', chapter: 'lin-3', kind: '线代' },
      { id: 'p2-3', title: '向量组：相关性判定专项', desc: '秩判据、极大无关组、解结构各 2 题；总结“相关/无关”判定树。', chapter: 'lin-4', kind: '线代' },
      { id: 'p2-4', title: '特征值与二次型：综合大题', desc: '特征值、对角化、正定性各 2 题；实对称矩阵单独整理。', chapter: 'lin-5', kind: '线代' },
      { id: 'p2-5', title: '高数二轮：极限与中值定理', desc: '回做前两章错题；限时 25 分钟完成两章混合小题。', chapter: 'calc-1', kind: '高数' },
      { id: 'p2-6', title: '高数二轮：积分与微分方程', desc: '积分方法混合练 10 题；完成微分方程认类型专项。', chapter: 'calc-5', kind: '高数' },
      { id: 'p2-7', title: '选学：线性空间与线性变换', desc: '若学校考，读 3 个知识点并完成 4 题；不考可跳过。', chapter: 'lin-6', kind: '线代' },
      { id: 'p2-8', title: '机械制图：组合体与表达方法', desc: '读组合体、剖视图、断面图 6 个知识点；完成相关章节题，重点区分剖视图与断面图。', chapter: 'draw-6', kind: '制图' },
      { id: 'p2-9', title: '第一次综合测试', desc: '计时 45 分钟完成 20 题，记录错题并归因（概念/计算/审题）。', kind: '测试' }
    ]
  },
  {
    id: 'phase-3',
    name: '第三阶段 · 冲刺与查漏',
    range: '第 5–6 周',
    goal: '不再追求新题，专注错题、公式和限时手感。目标是“会做的全对”。',
    tasks: [
      { id: 'p3-1', title: '错题三遍法：第一遍重做', desc: '遮住答案重做全部错题，仍错的标记为“高危”。', kind: '错题' },
      { id: 'p3-2', title: '公式闪卡：每天 10 分钟', desc: '用公式手册的“遮盖回忆”模式，重点过积分表、泰勒展开、特征根。', kind: '公式' },
      { id: 'p3-3', title: '错题三遍法：第二遍讲出来', desc: '对每道高危题，用 1 分钟说出“考什么、第一步、易错点”。', kind: '错题' },
      { id: 'p3-4', title: '第二次综合测试', desc: '换一套随机题，计时 45 分钟，目标正确率 ≥ 80%。', kind: '测试' },
      { id: 'p3-5', title: '高频题型清单过一遍', desc: '对照每章“题型地图”，确认没有完全陌生的题型。', kind: '复盘' },
      { id: 'p3-6', title: '机械制图：零件图与装配图读图', desc: '读零件图、公差配合、装配图 3 个知识点；练 H7/g6、Ra 和读装配图顺序。', chapter: 'draw-8', kind: '制图' },
      { id: 'p3-7', title: '考前最后一遍：只看错题本', desc: '不再开新题；把错题本清到 0，或确认每道都能独立讲清。', kind: '错题' }
    ]
  }
];

window.STUDY_TIPS = [
  {
    title: '先搭框架，再填细节',
    text: '每章先看“知识地图”，知道这一章在解决什么问题，再逐个知识点深入。孤立背公式，考场上很难调用。',
    tag: '框架'
  },
  {
    title: '按题型刷，而不是按页数刷',
    text: '把题目按“识别标志 + 固定第一步”归类。例如看到根式先想三角代换，看到 1^∞ 先取对数。题型熟了，计算只是执行。',
    tag: '题型'
  },
  {
    title: '错题三遍法',
    text: '第一遍重做，第二遍讲清思路，第三遍限时独立完成。能讲出来，才是真的会；只看答案，容易产生“我懂了”的错觉。',
    tag: '错题'
  }
];

/* 课程地图：页码来自 B 站官方课程选集（2026-11 核对）。
   高数使用 2.0 版 BV1CAxaeHEeH，上册对应 P1–P69；
   线代使用 2.0 版 BV1h7pteyEww，同济版对应 P49–P94。
   2.0 版未单独收录线性空间，lin-6 继续使用 2024 完整版 P58–P59 选学补课。 */
window.COURSE_SOURCES = {
  high: {
    id: 'high',
    title: '《高等数学》2.0版',
    edition: '2026 · 2.0版 · 同济第七版',
    teacher: '宋浩老师',
    bvid: 'BV1CAxaeHEeH',
    episodes: 149,
    hours: '约 108 小时',
    startPage: 1,
    url: 'https://www.bilibili.com/video/BV1CAxaeHEeH/',
    desc: '2.0版共 149P：P1–P69 对应上册七章，P70–P103 为下册，P104 起为黑板版。本站大一上使用上册 P1–P69。',
    mark: '∫'
  },
  linear: {
    id: 'linear',
    title: '《线性代数》2.0版',
    edition: '2026 · 2.0版（含同济版）',
    teacher: '宋浩老师',
    bvid: 'BV1h7pteyEww',
    episodes: 94,
    hours: '约 58 小时',
    startPage: 49,
    url: 'https://www.bilibili.com/video/BV1h7pteyEww/',
    desc: 'P2–P47 为 2.0 主线（向量组放在方程组之前）；P49–P94 为同济版对应视频。本站按同济版 P49–P94 映射，和教材第 1–5 章顺序一致。',
    mark: 'A'
  },
  linearLegacy: {
    id: 'linearLegacy',
    title: '《线性代数》2024 完整版',
    edition: '选学补课 · 线性空间',
    teacher: '宋浩老师',
    bvid: 'BV1aW411Q7x1',
    episodes: 59,
    hours: '约 41 小时',
    startPage: 58,
    url: 'https://www.bilibili.com/video/BV1aW411Q7x1/',
    desc: '2.0版未单独收录线性空间与线性变换；第 6 章选学内容继续使用 2024 完整版 P58–P59 补课。',
    mark: 'A'
  }
};

window.COURSE_MAP = [
  {
    chapter: 'calc-1', course: 'high', range: 'P1–P16', start: 1,
    note: '1.1–1.10：P1 映射、P3 函数、P4 初等函数、P5 数列极限、P7 函数极限、P11 两个重要极限、P13 连续、P16 闭区间性质。'
  },
  {
    chapter: 'calc-2', course: 'high', range: 'P17–P28', start: 17,
    note: '2.1–2.5：P17 导数定义、P20 求导公式、P22 复合求导、P24 高阶导数、P25 隐函数、P26 参数方程、P27 微分。'
  },
  {
    chapter: 'calc-3', course: 'high', range: 'P29–P37', start: 29,
    note: '3.1–3.7：P29 中值定理、P30 洛必达、P31 泰勒、P32 单调性、P33 凹凸性、P34 极值、P37 曲率。'
  },
  {
    chapter: 'calc-4', course: 'high', range: 'P38–P44', start: 38,
    note: '4.1–4.4：P38 定义、P40 第一类换元、P41 第二类换元、P42 分部积分、P43–44 有理函数。'
  },
  {
    chapter: 'calc-5', course: 'high', range: 'P45–P53', start: 45,
    note: '5.1–5.4：P45 定义、P46 性质、P47 变上限、P48 牛莱公式、P49–50 换元、P51 分部、P52–53 反常积分。'
  },
  {
    chapter: 'calc-6', course: 'high', range: 'P54–P60', start: 54,
    note: '6.1–6.3：P54 求面积、P55 微元法、P56 极坐标面积、P57–58 旋转体、P59 非旋转体、P60 弧长。'
  },
  {
    chapter: 'calc-7', course: 'high', range: 'P61–P69', start: 61,
    note: '7.1–7.8：P61 概念、P62 可分离、P63 齐次、P64 一阶线性、P65 伯努利、P66 可降阶、P67–68 二阶齐次、P69 非齐次。'
  },
  {
    chapter: 'lin-1', course: 'linear', range: 'P49–P55', start: 49,
    note: '行列式（同济版）：P49 二阶、P50 三阶、P51 全排列、P52 n阶、P53–54 性质、P55 按行列展开。'
  },
  {
    chapter: 'lin-2', course: 'linear', range: 'P56–P67', start: 56,
    note: '矩阵（同济版）：P56–57 概念、P58–60 运算、P61 转置、P62–63 行列式与伴随、P64–65 逆矩阵、P66 克拉默、P67 分块。'
  },
  {
    chapter: 'lin-3', course: 'linear', range: 'P68–P77', start: 68,
    note: '初等变换与方程组（同济版）：P68–69 初等变换与等价、P70–71 行阶梯形、P72–74 初等矩阵、P75–76 秩、P77 方程组解。'
  },
  {
    chapter: 'lin-4', course: 'linear', range: 'P78–P85', start: 78,
    note: '向量组（同济版）：P78 线性组合、P79–80 相关性、P81 秩、P82–83 向量空间、P84 齐次解、P85 非齐次解。'
  },
  {
    chapter: 'lin-5', course: 'linear', range: 'P86–P94', start: 86,
    note: '特征值与二次型（同济版）：P86–87 内积、P88 特征值、P89 相似、P90 对称对角化、P91–94 二次型与正定。'
  },
  {
    chapter: 'lin-6', course: 'linearLegacy', range: 'P58–P59', start: 58,
    note: '线性空间（2.0 未收录，选学补课）：P58 定义与性质、P59 维数、基与坐标；部分学校不考，可按需选看。'
  }
];

window.COURSE_STEPS = [
  {
    title: '先看目录，不急着播放',
    text: '用站内“知识地图”花 3 分钟扫一遍本章概念，带着问题去听课，比被动跟播效率高。'
  },
  {
    title: '1.25–1.5 倍速，遇到例题就暂停',
    text: '例题暂停后先自己写，再继续播放对照。看懂了不等于会写，手必须动一次。'
  },
  {
    title: '回到站内，用章节题收口',
    text: '看完视频当天做本章测试；有余力再刷课后易错题。错题进错题本，第二天重做并讲清“为什么错”。'
  }
];

/* 可选：按实际视频补充精确秒数，例如 'calc-1': { t: 125 }；默认从分集开头进入。 */
window.COURSE_TIMES = {};

window.SITE_META = {
  name: '大一电信学习网',
  subtitle: '高数 × 线代 × 机械制图',
  edition: '同济《高等数学》第七版上册 · 同济《线性代数》第六版 · 机械制图',
  note: '站内题目与解析均为原创，题型设计参考常见期末考法与“基础—强化—易错”的训练思路，不复制任何教材、课程或题集原文。'
};
