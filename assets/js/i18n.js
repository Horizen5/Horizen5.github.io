(() => {
  'use strict';

  const LANG_KEY = 'horizen5-lang';

  const TEXT_EN = {
    // 顶部导航 & Mega Menu & 移动端菜单
    '首页': 'Home',
    '软件与工具': 'Software & Tools',
    '模拟版图': 'Analog Layout',
    '版图文档 ↗': 'Layout Docs ↗',
    '格点吸附 & DBU 检查器': 'Off-Grid & DBU Checker',
    '执行只读格点检测': 'Run Read-Only Grid Check',
    'IC618 快捷键速查 & .cdsinit 生成器': 'IC618 Bindkeys Studio',
    '推荐勾选': 'Select Recommended',
    '复制 .cdsinit 片段': 'Copy .cdsinit Snippet',
    '冲突预警': 'Conflicts',
    '⚠ 冲突预警': '⚠ Conflicts',
    '电阻匹配 SVG 阵列、金属通流估算、DBU 格点检查与 IC618 Bindkey 生成器。': 'Resistor matching SVG array, via current sizing, DBU off-grid check & IC618 bindkey generator.',
    '金属走线 IR Drop & EM 估算': 'Metal IR Drop & EM Estimator',
    'Via 通流、IR Drop/EM、电阻匹配 SVG 阵列、DBU 格点检查与 Bindkey 生成器。': 'Via current, IR drop/EM, resistor matching SVG array, DBU off-grid check & bindkey generator.',
    '13 大专题目录、IC618 官方手册提炼、实战案例库与中英文术语表。': '13 modules, IC618 official doc digests, debug cases, and bilingual glossary.',
    '模拟版图文档': 'Analog Layout Docs',
    '模拟版图文档 ↗': 'Analog Layout Docs ↗',
    '13 个专题目录 · 94 篇笔记与案例': '13 modules · 94 notes & cases',
    '13 大专题目录、Virtuoso/Calibre 实践、实战案例库与中英文术语表。': '13 modules, Virtuoso/Calibre guides, debug cases, and bilingual glossary.',
    '打开版图文档 ↗': 'Open Layout Docs ↗',
    '模拟版图文档（全部） ↗': 'All Layout Docs ↗',
    'Layout Sign-off 自查清单': 'Layout Sign-off Checklist',
    '差分输入对 ABBA 共质心 + 源漏交叉连接；密勒电容跨级紧凑布线，控制串联寄生电阻。': 'ABBA common-centroid diff pair with cross-coupled S/D; compact Miller Cc routing to control series resistance.',
    '快速跳转': 'Quick jump',
    '首屏概览': 'Hero overview',
    '模拟版图专栏': 'Analog Layout Column',
    '能力与联系': 'Skills & contact',
    '切换浅色 / 深色': 'Toggle light / dark theme',
    'Horizen5 首页': 'Horizen5 Home',
    '主导航': 'Primary navigation',
    '打开菜单': 'Open menu',
    '抽象模拟版图视觉': 'Abstract analog layout visual',
    '向下切换至软件与工具屏': 'Scroll to Software & Tools',
    '软件与工具分类': 'Software & tools categories',
    '版图专题与工具直达': 'Layout topics & tool shortcuts',
    '返回顶部': 'Back to top',
    '关闭': 'Close',
    '专刊封面': 'Column cover',
    '模块矩阵': 'Module matrix',
    '验证与效应': 'Verification & effects',
    'EDA 与探索': 'EDA & resources',
    '返回主页': 'Back to home',
    '专刊章节导航': 'Column chapters navigation',
    '向下切换至模块矩阵': 'Scroll to module matrix',
    'ABBA 共质心阵列交互示意图：A 组与 B 组器件绕中心对称分布，外围为 dummy 器件': 'Interactive ABBA common-centroid array: Group A and B mirrored around center with perimeter dummies',
    '器件 A1，A 组': 'Device A1, Group A',
    '器件 B1，B 组': 'Device B1, Group B',
    '器件 B2，B 组': 'Device B2, Group B',
    '器件 A2，A 组': 'Device A2, Group A',
    '验证与效应切换': 'Verification & effects switch',
    '版图作品集': 'Layout portfolio',
    '笔记顶部': 'Top of notes',
    'Sign-off 清单': 'Sign-off checklist',
    '技术笔记': 'Engineering notes',
    '工具箱': 'Toolkit',
    '总电流，单位毫安': 'Total current in mA',
    '单个通孔通流上限，单位毫安': 'Single via current limit in mA',
    '降额系数': 'Derating factor',
    '关于与联系': 'About & Contact',
    '模拟版图专刊': 'Layout Column',
    '版图技术笔记': 'Layout Notes',
    '版图工具箱': 'Layout Tools',
    '在线工具中心': 'Web Tools Hub',
    '小米云便签提取与格式转换': 'Mi Notes cloud export & format converter',
    '小米运动健康离线数据看板': 'Mi Fitness offline analytics dashboard',
    'Windows 11 一站式效率工具箱': 'All-in-one Windows 11 system utility',
    '3DGS 空间重建桌面端工具': '3DGS spatial reconstruction desktop app',
    '睡眠时间计算器': 'Sleep Cycle Calculator',
    '科学睡眠周期计算': '90-min sleep cycle planner',
    '2FA 验证器': '2FA Authenticator',
    '本地 TOTP，不留存数据': 'Local TOTP, zero server upload',
    '资产复利模拟器': 'Compound Return Simulator',
    '纳指/组合/标普长期复利推演': 'NDX / Portfolio / S&P projection',
    '全部工具中心': 'All Web Tools',
    '浏览完整在线小工具清单': 'Browse full local web utility catalog',
    '资源聚合导航': 'Resource Directory',
    '开发文档、效率软件与常用站点': 'Docs, utilities & curated bookmarks',
    '进入模拟版图专刊': 'Open Layout Column',
    '5 屏全屏沉浸式工程专栏': '5-screen full-viewport engineering column',
    '专刊封面概览': 'Column Overview',
    '5 屏全屏工程结构导览': '5-screen engineering structure tour',
    '模拟版图专刊首页': 'Layout Column Home',
    '5 屏全屏沉浸式工程结构': '5-screen immersive engineering layout',
    '典型模块矩阵': 'Module Matrix',
    'Bandgap / 两级运放 / 电荷泵与 VCO': 'Bandgap / Two-Stage OTA / CP & VCO',
    'ABBA 物理匹配演示': 'ABBA Matching Demo',
    '共质心阵列交互示意图': 'Interactive common-centroid array',
    'Debug 复盘与二级效应': 'Debug & 2nd-Order Effects',
    'DRC/LVS 排错 · LOD/WPE/EM': 'DRC/LVS debug · LOD/WPE/EM',
    'EDA 工具链': 'EDA Toolchain',
    'Virtuoso · Calibre · SKILL 自动化': 'Virtuoso · Calibre · SKILL scripting',
    '版图技术笔记 · 5 篇': 'Layout Engineering Notes · 5',
    '梯度公式 · 屏蔽走线 · Sign-off 清单': 'Gradient math · Shielding · Sign-off',
    '当前阅读 · 梯度公式与清单': 'Reading · Gradient math & checklist',
    '版图辅助工具箱': 'Layout Calculators',
    '电阻匹配计算 · 金属通流估算': 'Resistor match · Via current sizing',
    '当前页面 · 电阻匹配与通流估算': 'Current · Resistor match & via sizing',
    '软件与桌面开发栈': 'Desktop & Web Stack',
    'Go/Wails、C# WPF、Python、Web Crypto': 'Go/Wails, C# WPF, Python, Web Crypto',
    '模拟 IC 版图实践': 'Analog IC Layout',
    'Virtuoso、物理匹配、Calibre DRC/LVS': 'Virtuoso, Matching, Calibre DRC/LVS',
    '交流与联系': 'Connect',
    '查看社交主页与协作入口': 'GitHub & social contact links',
    'GitHub 主页 ↗': 'GitHub Profile ↗',
    '所有开源仓库与 Releases': 'All repositories & releases',

    // index.html 主体
    '平时写点自己用得上的开源软件和纯本地网页小工具，另一边放些模拟 IC 版图笔记和计算器。': 'Building open-source desktop software and local-first web utilities, alongside Analog IC layout notes and engineering calculators.',
    '看项目和工具 ↓': 'Explore Software ↓',
    '模拟版图专栏 →': 'Analog Layout →',
    '4 个 GitHub 项目': '4 GitHub Repos',
    '纯本地网页小工具': 'Local Web Tools',
    '项目与小工具。': 'Projects & Utilities.',
    '桌面软件全部离线运行，网页工具纯前端计算，不上传任何数据。': 'Desktop apps run offline; web tools compute purely in your browser with zero data upload.',
    '主力开源项目': 'Open Source Projects',
    '纯本地在线工具': 'Local Web Tools',
    '工具中心 ↗': 'All Tools ↗',
    '导出小米云便签图文数据，转成 Markdown / JSON / HTML 保存到本地。': 'Export Mi Cloud notes and attachments locally as clean Markdown, JSON, or HTML.',
    '读取小米运动健康导出的本地数据包，离线查看心率、睡眠和运动记录。': 'Read exported Mi Fitness data locally to inspect heart rate, sleep, and workout trends.',
    'Windows 11 常用系统设置、运行环境检查和右键菜单管理工具。': 'Manage Windows 11 tweaks, runtime checks, and context-menu entries in one tool.',
    '3D Gaussian Splatting 桌面端工具，方便管理重建流程和预览模型。': 'Desktop app for managing 3D Gaussian Splatting workflows and scene previews.',
    '按 90 分钟睡眠周期，算一下什么时候睡、几点起更合适。': 'Plan optimal bedtime and wake-up windows around 90-minute sleep cycles.',
    '基于 Web Crypto API 在浏览器本地算 TOTP 验证码，密钥不联网。': 'Compute TOTP 2FA codes locally via Web Crypto API—secrets never leave your browser.',
    '平时常用的技术文档、效率软件和网站书签整理。': 'Curated engineering docs, productivity apps, and everyday technical bookmarks.',
    '全部工具': 'All Tools',
    '查看完整在线工具列表、复利模拟器和版图计算器。': 'Open the complete web utility hub, portfolio simulator, and layout calculators.',
    '模拟版图记录。': 'Analog Layout Notes.',
    '收录 Bandgap、OTA、Charge Pump 几个常见模块的布局笔记、排错复盘和计算工具。': 'Layout floorplans, matching walkthroughs, debug postmortems, and calculators for Bandgap, OTA, and Charge Pump blocks.',
    '进入版图专栏 ↗': 'Layout Column ↗',
    '带隙基准源': 'Bandgap Reference',
    'Brokaw 结构 BGR + 启动电路。BJT 8:1 采用 3×3 共质心阵列，电阻链同向串联并补 dummy。': 'Brokaw BGR with startup circuit. 8:1 BJT in a 3×3 common-centroid array; matched unit resistor chain with dummies.',
    '查看工程细节 →': 'Inspect Layout →',
    '两级运算放大器': 'Two-Stage OTA',
    '差分输入对 ABBA 共质心 + 源漏交叉连接；密勒补偿电容跨级紧凑布线，控制串联寄生电阻。': 'ABBA common-centroid diff pair with cross-coupled S/D; compact Miller Cc routing to minimize series parasitic resistance.',
    '电荷泵与环形 VCO': 'Charge Pump & Ring-VCO',
    'UP/DN 电流镜共质心匹配，Vctrl 三明治地线屏蔽；数模域深阱隔离与双重保护环。': 'Common-centroid UP/DN mirrors, sandwich GND-shielded Vctrl, and deep N-well + dual guard rings for analog/digital isolation.',
    '物理匹配交互演示': 'Matching Array Demo',
    'DRC / LVS 验证复盘': 'DRC / LVS Postmortems',
    'LOD · WPE · 二级效应': 'LOD · WPE · 2nd-Order Effects',
    'Virtuoso & SKILL 工具链': 'Virtuoso & SKILL Toolchain',
    '版图工程技术笔记': 'Layout Engineering Notes',
    '电阻匹配 & 通流计算器': 'Resistor Match & Via Calc',
    '联系我。': 'Get in Touch.',
    '代码都放在 GitHub，有想法或发现 Bug 直接提 Issue 或发消息就行。': 'Code lives on GitHub—open an issue or reach out anytime for feedback or bug reports.',
    '在线工具': 'Web Tools',
    '模拟版图项目': 'Analog Layout Module',
    '电路 / 模块': 'Circuit / Block',
    '工艺节点': 'Process Node',
    '核心面积': 'Core Area',
    '版图范围': 'Scope',

    // layout.html
    '记录 Bandgap、OTA、Charge Pump 几个常用模块的布局做法，以及 ABBA 共质心演示、DRC/LVS 排错复盘和几个算参数的小工具。': 'Floorplans for Bandgap, OTA, and Charge Pump blocks, plus an interactive ABBA matching demo, DRC/LVS debug logs, and sizing tools.',
    '浏览模块矩阵 ↓': 'Browse Modules ↓',
    '共质心交互演示': 'Matching Demo',
    '技术笔记 ↗': 'Notes ↗',
    '版图工具箱 ↗': 'Calculators ↗',
    '典型模块设计矩阵': 'Core Module Matrix',
    'Bandgap / Two-Stage OTA / Charge Pump + VCO 示意弹窗': 'Bandgap / Two-Stage OTA / Charge Pump + VCO floorplans',
    'ABBA 共质心物理匹配': 'ABBA Common-Centroid Matching',
    '可交互对称阵列与一阶/二阶梯度消除原理': 'Interactive symmetric array & 1st/2nd-order gradient cancellation',
    '天线效应、端口短路与衬底浮空排错记录': 'Antenna ratio, port short & floating substrate fixes',
    '二级效应与可靠性速查': '2nd-Order & Reliability Guide',
    'LOD · WPE · Latch-up · 电迁移对策': 'LOD · WPE · Latch-up · Electromigration mitigations',
    'EDA 工具链、笔记与计算器': 'EDA Toolchain, Notes & Tools',
    'Virtuoso / Calibre / SKILL 与配套工具跳转': 'Virtuoso / Calibre / SKILL & companion tools',
    '常见模拟模块布局。': 'Core Analog Modules.',
    '点开卡片查看对应的 Floorplan 示意图、匹配思路和 DRC/LVS 记录。': 'Open any card to inspect its floorplan diagram, matching strategy, and DRC/LVS notes.',
    'Brokaw 结构 BGR + 启动电路。BJT 8:1 比例采用 3×3 共质心阵列，电阻链以 unit 电阻同向串联并两端补 dummy，环路节点低噪声布线。': 'Brokaw BGR + startup circuit. 8:1 BJT in a 3×3 common-centroid array; unit resistor chain in one orientation with dummies and low-noise loop routing.',
    '差分输入对 ABBA 共质心 + 源漏交叉连接；密勒补偿电容跨接两级之间，走线短而宽以控寄生电阻，负载电流镜紧凑排布并远离输入对。': 'ABBA common-centroid diff pair + cross-coupled S/D; short, wide Miller Cc routing across stages; compact load mirror placed away from thermal zones.',
    'UP/DN 电流镜像管共质心匹配，dummy 开关补偿电荷注入；Vctrl 节点三明治地线屏蔽；数模域深阱隔离 + 双重保护环。': 'Common-centroid UP/DN mirrors with dummy switches; sandwich GND-shielded Vctrl; deep N-well + dual guard rings for analog/digital isolation.',
    '物理匹配与共质心演示。': 'Physical Matching & Common-Centroid.',
    '鼠标悬停或聚焦右侧器件，观察同组器件如何绕对称中心镜像分布以消除工艺梯度。': 'Hover or focus devices on the right to see how matched groups mirror around a shared centroid.',
    '共质心（Common-Centroid）消除一阶梯度': 'Common-Centroid Cancels 1st-Order Gradients',
    'Dummy 器件锁住刻蚀环境': 'Dummy Devices Lock Etch Environment',
    '差分对交叉连接（Cross-Coupling）': 'Cross-Coupled Differential Pair',
    '验证复盘与二级效应。': 'Verification & 2nd-Order Effects.',
    '验证 Debug 复盘': 'Debug Postmortems',
    '二级效应速查': '2nd-Order Effects',
    '天线效应违例': 'Antenna Rule Violation',
    '根因': 'Root Cause',
    '等离子刻蚀累积电荷无泄放': 'Trapped plasma charge during metal etch',
    '连到栅极的 M3 长走线在刻蚀阶段持续积累电荷，栅氧承受过压，天线比超限。': 'Long M3 net tied to gate accumulated charge during plasma etch, exceeding antenna ratio limit.',
    '修复': 'Fix',
    '跳线断路 + 栅侧保护二极管': 'Upper-layer jumper + antenna diode near gate',
    '该网络改走 M3→M5 jumper 切断刻蚀路径；不可跳线节点补 N+ 天线二极管，复跑 clean。': 'Broke long M3 net with an M3→M5 jumper near the gate; added N+ antenna diode where jumpers were restricted.',
    '端口对短路': 'Port-to-Port Short',
    '通孔打偏形成浮空金属岛': 'Misaligned via created bridging metal island',
    'RVE 高亮定位到 M4 汇流处：两个输出网络的通孔共用同一残留金属岛，属通道规划过密。': 'Calibre RVE highlighted M4 junction where dense routing forced adjacent vias onto a shared metal island.',
    '重排 bus 通道 + 间距断言': 'Re-routed bus channel + spacing assertion',
    '输出对走线间距放宽至 3× min spacing，并把 spacing 检查脚本挂进提交前自动流程，防止复发。': 'Widened differential bus spacing to 3× min spacing and added an automated pre-sign-off check.',
    '衬底电位浮空': 'Floating Substrate Island',
    '新增隔离岛漏补衬底接触': 'Missing P+ tie on newly split isolation island',
    '深阱隔离岛新增后未同步补 P+ contact，衬底电位未知，直接构成闩锁与噪声风险。': 'New deep-well isolation island lacked P+ substrate contacts, leaving local bulk potential floating.',
    '补 P+ 接触阵列 + 复核规则': 'Added P+ contact array + rule check',
    '每 ≤20µm 补 P+ contact 阵列并接深阱偏置；把“每个隔离岛必须有衬底 DC 路径”写入自查清单。': 'Placed P+ contact arrays every ≤20µm tied to bias, and codified DC substrate path checks into sign-off.',
    'LOD 扩散区长度效应': 'LOD (Length of Diffusion)',
    'STI 填充的压应力改变沟道迁移率，栅越靠近 OD 边缘，Vth 漂移越明显——匹配对因此失配。': 'STI compressive stress alters carrier mobility; gates closer to OD edges drift in Vth, degrading matching.',
    '版图对策': 'Layout Mitigation',
    '关键管两侧加 dummy 扩散区，全阵列统一 OD 到栅的间距，杜绝“边缘管”。': 'Add dummy active diffusion on both flanks and enforce uniform SA/SB spacing across matched arrays.',
    'WPE 阱邻近效应': 'WPE (Well Proximity Effect)',
    '阱注入的高能剂量在阱边缘散射，靠近阱边的器件 Vth 系统性偏移，且不可后校准。': 'Implant scattering at well boundaries shifts Vth near well edges systematically without post-trim recovery.',
    '关键匹配器件离阱边 ≥ 2µm；无法远离时让整阵列等距排布，把偏移变成共模量。': 'Keep critical matched devices ≥ 2µm from well edges, or maintain equal well distance as common-mode.',
    'Latch-up 闩锁': 'Latch-up Immunity',
    '寄生 PNPN 结构被噪声或上电次序触发，电源对地低阻导通，大电流烧毁芯片。': 'Parasitic PNPN thyristor triggered by noise or power sequencing can latch VDD to GND destructively.',
    'P+ / N+ 双重保护环完整闭合，衬底与阱的接触密度拉满，切断寄生可控硅的维持条件。': 'Enclose blocks with continuous dual P+/N+ guard rings and dense well/substrate taps to break latch gain.',
    'EM 电迁移与 IR Drop': 'EM & IR Drop',
    '大电流路径金属长期电迁移变细直至断路；电源网格电阻压降逐级吃掉电压裕量。': 'High current density drives metal migration/voids while resistive grid drop eats voltage headroom.',
    'via 阵列数量按 N ≥ I / Imax 计算并降额；电源总线加宽、网格化多路供电。': 'Size via arrays using N ≥ I×k / Imax derating; widen power trunks and stitch multi-layer grids.',
    'EDA 工具与配套页面。': 'EDA Flow & Companion Pages.',
    '平时用的快捷键、Calibre RVE 查错流程和 SKILL 小脚本，下面是单独的笔记和计算工具。': 'Daily bindkeys, Calibre RVE debug flow, and SKILL automation scripts, plus standalone notes and calculators.',
    'bindkeys 工作流把 move / stretch / copy 练成肌肉记忆；层次化模块复用 + pipo 层管理。': 'Bindkey-driven move/stretch/copy flow, hierarchical cell reuse, and clean GDSII PIPO layer mapping.',
    'Interactive 面板一键跑 DRC/LVS，SVDB 在 RVE 中高亮跳转出错坐标，Waiver 留档可追溯。': 'One-click Interactive DRC/LVS runs, SVDB coordinate cross-probing in RVE, and traceable waivers.',
    'SKILL 脚本自动化': 'SKILL Automation',
    '批量补 dummy、坐标提取、阵列改名全部脚本化，让“改 100 个器件”同“改 1 个”一样快。': 'Scripted dummy insertion, coordinate extraction, and bulk renaming—edit 100 devices as fast as 1.',
    '共质心梯度公式、差分屏蔽走线、多指管折中与 Sign-off 自查清单。': 'Common-centroid gradient equations, shielded diff pairs, multi-finger trade-offs, and sign-off checklist.',
    '多电阻匹配（unit 阵列拆解）与金属通流 via 数量估算，本地运行。': 'Unit resistor array decomposition and via current sizing—runs 100% locally in browser.',
    '返回 Horizen5 主页': 'Back to Horizen5 Home',
    '查看近期主力开源项目、在线小工具集与工程联系入口。': 'View open-source desktop software, local web utilities, and contact links.',
    '← 返回 Horizen5 主页': '← Back to Horizen5 Home',

    // notes.html
    '此页内容': 'ON THIS PAGE',
    '🧮 共质心阵列的梯度消除原理': '🧮 Common-Centroid Gradient Math',
    '🔀 差分走线：屏蔽、等长与 45° 拐角': '🔀 Differential Routing & 45° Bends',
    '🧩 多指管的折中：栅电阻 vs 寄生结电容': '🧩 Multi-Finger Rg vs. Junction Cap',
    '🏭 工艺演进：成熟节点 vs 先进节点': '🏭 Mature vs. Advanced Nodes',
    '✅ Layout Sign-off 自查清单': '✅ Layout Sign-off Checklist',
    '共质心阵列的梯度消除原理': 'Common-Centroid Gradient Math',
    '差分走线：屏蔽与等长': 'Diff Routing & Shielding',
    '多指管的折中': 'Multi-Finger Trade-offs',
    '工艺演进对比': 'Node Evolution',
    'Sign-off 自查清单': 'Sign-off Checklist',
    '物理匹配': 'MATCHING',
    '约 620 字 · 3 分钟': '~3 min read',
    'TIP · 交互演示': 'TIP · INTERACTIVE DEMO',
    '走线策略': 'ROUTING',
    '约 560 字 · 3 分钟': '~3 min read',
    '差分走线：屏蔽、等长与 45° 拐角': 'Differential Routing: Shielding, Matching & 45° Bends',
    '屏蔽（Shielding）': 'Shielding',
    '：敏感差分对两侧夹地线，上下层加接地金属，把邻近 aggressor 网络的耦合电容变成对地电容——对称的共模耦合可以被后级抑制。': ': Flank sensitive diff pairs with side GND shields and adjacent-layer ground planes to convert aggressor coupling into symmetric common-mode capacitance.',
    '等长与对称': 'Length & Symmetry',
    '：两根走线并行、同层、同宽度，拐角次数一致；过孔数量一致（每个 via 都有电阻和电容）。寄生的不对称直接转化为时序和增益的失配。': ': Route pairs on identical metal layers, widths, bend counts, and via counts—every parasitic imbalance converts directly into timing skew and offset.',
    '45° 拐角': '45° Bends',
    '：直角拐角处走线宽度等效突增（对角线长度 ≈ 1.414× 宽），特性阻抗局部下降并辐射；高频路径一律 45° 或圆弧拐角，拐角前后保持有效宽度恒定。': ': 90° corners widen effective trace width (~1.414× diagonal), dipping local impedance; enforce 45° or curved bends on high-frequency paths.',
    'WARNING · 直角拐角': 'WARNING · 90° CORNERS',
    '直角拐角不仅有阻抗突变问题，尖角处的电荷集中还会放大天线效应风险——高频与时钟路径上请直接在工具里开 45° 约束，不要靠手工修。': '90° corners create both impedance discontinuities and field crowding near sharp tips—enable 45° routing constraints directly in the tool for RF/clock nets.',
    '器件结构': 'DEVICE',
    '约 480 字 · 3 分钟': '~3 min read',
    '多指管的折中：栅电阻 vs 寄生结电容': 'Multi-Finger Trade-offs: Gate Resistance vs. Junction Cap',
    '大宽长比管子必须拆成多指（multi-finger）：指宽越大，栅极串联电阻的 RC 延迟越大（栅信号沿沟道衰减，高频增益掉）；指宽越小，指数量增加，源漏结电容和共享边界变多，版图也更碎。': 'Large W/L transistors require multi-finger splitting: wider fingers raise poly gate RC delay (degrading RF gain), while narrower fingers add finger count and S/D perimeter junction capacitance.',
    '指宽 (µm)': 'Finger W (µm)',
    '栅电阻': 'Gate Rg',
    '结电容': 'Junction Cj',
    '适用': 'Best For',
    '低': 'Low',
    '偏高': 'Higher',
    '高频、RF 通路径': 'RF & high-speed paths',
    '中': 'Medium',
    '通用模拟': 'General analog',
    '高': 'High',
    '直流 / 低速功率': 'DC bias & low-speed power',
    'TIP · 经验起点': 'TIP · RULE OF THUMB',
    '模拟管取 2–5µm 指宽；栅极两侧出 contact（双端接栅）可以再压一半栅阻。': 'Start around 2–5 µm per finger for general analog; double-sided gate contacts cut effective poly gate resistance in half.',
    '工艺理解': 'PROCESS',
    '约 540 字 · 3 分钟': '~3 min read',
    '工艺演进：成熟节点 vs 先进节点': 'Process Scaling: Mature vs. Advanced Nodes',
    '从成熟平面工艺走向先进节点，版图工作的重心在漂移：规则数量爆炸、物理效应权重上升。': 'Moving from mature planar nodes to advanced processes shifts layout focus toward dense DFM rules and layout-dependent effects:',
    '维度': 'Dimension',
    '先进节点': 'Advanced Nodes',
    '匹配主导项': 'Matching Drivers',
    '随机失配 + 梯度': 'Random mismatch + gradients',
    '+ LOD / WPE / 应力': '+ LOD / WPE / STI stress',
    'DRC 规则': 'DRC Rules',
    '数百条': 'Hundreds',
    '数千条 + DFM 加分项': 'Thousands + DFM rules',
    '金属层数': 'Metal Stack',
    '10+，堆叠 via 约束多': '10+ with stacked-via constraints',
    '简单密度': 'Basic density',
    '应力感知填充，影响匹配': 'Stress-aware fill affecting matching',
    'NOTE · 体会最深的一点': 'NOTE · KEY TAKEAWAY',
    '12 项 · 可交互': '12 items · Interactive',
    '所有 Pin 已定义 input / output / power 属性与方向': 'All pins tagged with input / output / power type and direction',
    '无浮空金属（floating metal）；无法删除的标注 no_connect': 'Zero floating metal islands; intentional stubs marked no_connect',
    '衬底 / 阱每个隔离岛均有 DC 偏置路径': 'Every substrate / well isolation island has a clean DC tie path',
    '关键匹配对：共质心 + dummy 环 + 交叉连接到位': 'Critical pairs: common-centroid + dummy ring + cross-coupling verified',
    '双保护环闭合，电源域间间距满足闩锁规则': 'Dual guard rings closed; inter-domain spacing passes latch-up rules',
    'ESD 器件间距与路径满足 latch-up / ESD 规则': 'ESD clamps and bus spacing meet ESD / latch-up constraints',
    '天线规则全过（jumper / diode 覆盖所有栅网络）': 'Antenna checks clean (jumpers / diodes cover all gate nets)',
    '金属密度各层达标，dummy fill 不压匹配区': 'Metal density passes across layers; dummy fill excluded from matched blocks',
    '电源网格通流降额 1.5×，via 阵列数量复核': 'Power grid sized with 1.5× derating; via array counts verified',
    '敏感节点（Vctrl / Vbe / 反馈）屏蔽与远离时钟': 'Sensitive nets (Vctrl / Vbe / FB) shielded and isolated from clocks',
    'Label / 网络名齐全，PR boundary 已放置': 'All net labels complete and PR boundary properly defined',
    'DRC / LVS / ERC clean，Waiver 留档可追溯': 'DRC / LVS / ERC clean with documented, traceable waivers',
    'TIP · 勾选自动保存': 'TIP · AUTO-SAVED',
    '典型模块矩阵、ABBA 共质心演示、验证 Debug 复盘与 EDA 工具链。': 'Module matrix, interactive ABBA demo, verification debug logs, and EDA toolchain.',
    '电阻匹配计算器与金属通流 via 估算，即开即用。': 'Resistor array matching and via current calculator—ready locally.',
    '近期主力开源项目、纯本地在线小工具集与交流入口。': 'Open-source desktop apps, local web tools, and contact channels.',
    '← 返回模拟版图专刊': '← Back to Layout Column',

    // layout-tools.html
    '版图': 'Layout ',
    '工具箱。': 'Tools.',
    '两个即开即用的计算工具：多电阻匹配的 unit 阵列拆解，与电源路径 via 阵列的通流估算。全部在浏览器本地计算，不上传任何数据。': 'Two ready-to-use calculators: unit-array resistor matching decomposition and power via-array current sizing. 100% local computation.',
    '金属通流估算': 'Via Current Sizing',
    '总电流 I (mA)': 'Total Current I (mA)',
    '单 VIA 上限 (mA)': 'Single Via Limit (mA)',
    '降额系数 k': 'Derating Factor k',
    '不同金属层 / 通孔层的单孔上限不同，以所用工艺 Design Rule Manual 的限值为准；阵列排布尽量接近方形，避免单一方向长链造成的热集中。': 'Per-via current limits vary by metal/via layer—check your PDK Design Rule Manual. Prefer square arrays over long single-row chains to avoid thermal crowding.',
    '电阻匹配计算器': 'Resistor Matching Calculator',
    '共用线宽 W (μm)': 'Shared Width W (μm)',
    '匹配电阻路数': 'Resistors to Match',
    '2 个电阻匹配': 'Match 2 Resistors',
    '3 个电阻匹配': 'Match 3 Resistors',
    '4 个电阻匹配': 'Match 4 Resistors',
    '5 个电阻匹配': 'Match 5 Resistors',
    '6 个电阻匹配': 'Match 6 Resistors',
    '电阻 R1': 'Resistor R1',
    '电阻 R2': 'Resistor R2',
    '电阻 R3': 'Resistor R3',
    '电阻 R4': 'Resistor R4',
    '电阻 R5': 'Resistor R5',
    '电阻 R6': 'Resistor R6',
    '阻值 (kΩ)': 'Target R (kΩ)',
    '原 L (μm)': 'Base L (μm)',
    '原 Segments': 'Base Segments',
    '计算最佳匹配尺寸与排布': 'Compute Unit Size & Array Order',
    '计算匹配方案': 'Calculate Matching',
    '一维共质心排布参考 (含两端 Dummy):': '1D Common-Centroid Sequence (with End Dummies):',
    '模拟版图作品集': 'Analog Layout Column',
    '实战项目矩阵、物理匹配专题、验证 Debug 复盘与 EDA 工具链。': 'Core module matrix, physical matching demo, debug postmortems, and EDA flow.',
    '梯度公式、屏蔽走线与 Sign-off 自查清单。': 'Gradient math, shielded routing, and sign-off checklist.',
    '返回 H5 Studio': 'Back to H5 Studio',
    '软件项目、AI 应用与版图作品集的统一入口。': 'Unified home for open-source apps, web tools, and Analog IC layout.'
  };

  // Rich inline HTML blocks (for mixed tags inside a sentence)
  const RICH_HTML = {
    'layout-cc': {
      zh: 'ABBA 排布使 A 组与 B 组的 <b>平均位置重合</b>：沿梯度方向，工艺参数线性漂移对两组的影响一致，失配电压中梯度项相互抵消。悬停器件即可看到两组镜像对称关系。',
      en: 'ABBA placement aligns the <b>mean centroid of Group A and Group B</b>: linear parameter drift across the wafer impacts both groups equally, canceling 1st-order gradient mismatch. Hover any device to inspect symmetry.'
    },
    'layout-dummy': {
      zh: '最外圈 dummy 让每个有源器件的 <b>相邻图形环境完全一致</b>，消除边缘刻蚀负载差异（刻蚀速率随图形密度变化）。dummy 的栅接固定电位，源漏与阵列保持同层同间距。',
      en: 'Perimeter dummies lock an <b>identical neighbor environment</b> around every active finger to eliminate etch-loading variation. Tie dummy gates to a fixed supply and match pitch across the array.'
    },
    'layout-xcouple': {
      zh: 'A1 与 A2 的输出走线交叉互换后并联，二阶梯度与旋转对称残差进一步对消；输入走线并行等长，寄生电容对称，<code>Cout+</code> 与 <code>Cout−</code> 保持一致。',
      en: 'Cross-coupling A1/A2 outputs suppresses 2nd-order and rotational residuals; equal-length parallel routing keeps parasitic capacitance matched between <code>Cout+</code> and <code>Cout−</code>.'
    },
    'layout-debug-sub': {
      zh: '几个常见 DRC/LVS 报错的排查过程（<b>报错 → 根因 → 修复</b>），以及布局阶段要提前躲开的物理效应。',
      en: 'Real DRC/LVS debug walkthroughs (<b>Error → Root Cause → Fix</b>) alongside physical effects to avoid early in floorplanning.'
    },
    'notes-n1-p1': {
      zh: '沿晶圆任一方向，工艺参数（氧化层厚度、掺杂浓度）近似线性漂移。设梯度为 <code>g</code>，两个名义相同的器件间距 <code>d</code>，则失配贡献正比于 <code>g·d</code>。',
      en: 'Across any wafer axis, oxide thickness and doping drift roughly linearly. Given gradient <code>g</code> and device spacing <code>d</code>, gradient mismatch scales with <code>g·d</code>.'
    },
    'notes-n1-p2': {
      zh: '把 A、B 两组器件绕同一中心点镜像对称摆放，两组的 <b>平均坐标重合</b>，一阶梯度项在差分路径中相消。二维场景用 <code>ABBA / BAAB</code> 的 2×2 阵列同时消 x、y 两个方向；交叉耦合并联再压掉二阶残差。实际极限由匹配的本征随机项 <code>AVth ∝ 1/√(WL)</code> 决定——所以共质心之后还要回到“增大面积”这条基本盘。',
      en: 'Mirroring Group A and B around a common centroid gives <b>identical mean coordinates</b>, canceling 1st-order gradients. Use a 2×2 <code>ABBA / BAAB</code> matrix for 2D cancellation plus cross-coupling for 2nd-order terms—leaving random Pelgrom mismatch <code>AVth ∝ 1/√(WL)</code> as the fundamental limit.'
    },
    'notes-n1-tip': {
      zh: '共质心阵列的悬停交互演示见 <a href="./layout.html#match" style="color:var(--accent);text-decoration:underline">作品集 · 物理匹配专题</a>：悬停器件即可观察两组绕中心的镜像对称关系。',
      en: 'Try the hover-interactive common-centroid matrix in <a href="./layout.html#match" style="color:var(--accent);text-decoration:underline">Analog Layout · Physical Matching</a> to inspect mirror symmetry.'
    },
    'notes-n4-note': {
      zh: '成熟节点“按规则画完就能用”，先进节点必须把 <b>应力与填充对器件的影响</b> 当作设计变量，在 Floorplan 阶段就与电路工程师对齐。',
      en: 'At mature nodes DRC compliance suffices; at advanced nodes, <b>STI stress and fill proximity</b> become active design variables that must align with circuit designers during floorplanning.'
    },
    'notes-n5-tip': {
      zh: '勾选状态自动保存在本地（localStorage），下次打开继续。via 数量复核可直接用 <a href="./layout-tools.html#via" style="color:var(--accent);text-decoration:underline">版图工具箱 · 金属通流估算</a>。',
      en: 'Progress auto-saves locally in <code>localStorage</code>. Verify power via counts with the <a href="./layout-tools.html#via" style="color:var(--accent);text-decoration:underline">Via Current Calculator</a>.'
    },
    'tools-via-desc': {
      zh: '电源 / 大电流路径的 via 阵列数量：<code>N = ⌈ I × k ÷ Imax ⌉</code>。k 为降额系数（默认 1.5），为电迁移与工艺波动预留裕量。',
      en: 'Minimum via array count for power / high-current paths: <code>N = ⌈ I × k ÷ Imax ⌉</code>, where <code>k</code> is the derating factor (default 1.5) for EM and process margin.'
    },
    'tools-res-desc': {
      zh: '把多路电阻拆解为 <b>统一尺寸的 unit 电阻阵列</b>：由前两个电阻的 (L, R/L) 拟合方阻与端头截距，再在 1–6 分段中搜索总误差最小的拆分方案，并给出一维共质心排布序列。',
      en: 'Decompose multiple resistors into a <b>uniform unit-resistor array</b>: fit sheet resistance and end-cap intercept from R1/R2, optimize segment counts (1–6), and output a 1D common-centroid order.'
    },
    'tools-res-note': {
      zh: '排布含义：每路电阻拆成左右对称两段绕中心分布、两端补 dummy，消除一阶工艺梯度——原理见 <a href="./notes.html#n1" style="color:var(--accent);text-decoration:underline">技术笔记 N.01</a>。公式参数来自前两个电阻的实测拟合，替换为你的工艺数据即可复用。',
      en: 'Each resistor splits symmetrically around the center with end dummies to cancel 1st-order gradients (see <a href="./notes.html#n1" style="color:var(--accent);text-decoration:underline">Note N.01</a>). Replace R1/R2 baseline values with your PDK data anytime.'
    }
  };

  const TITLES = {
    'Horizen5 · Software Tools × Analog IC': 'Horizen5 · Software Tools × Analog IC',
    '模拟版图专栏 · Analog Layout · Horizen5': 'Analog Layout Column · Horizen5',
    '版图技术笔记 · Engineering Notes · Horizen5': 'Layout Engineering Notes · Horizen5',
    '版图工具箱 · Layout Tools · Horizen5': 'Layout Tools · Horizen5'
  };

  const textRecords = [];
  const richRecords = [];
  const attrRecords = [];
  let originalTitle = '';

  function normalizeText(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  function matchRichKey(el) {
    const html = el.innerHTML;
    if (html.includes('平均位置重合') && html.includes('ABBA 排布使')) return 'layout-cc';
    if (html.includes('相邻图形环境完全一致')) return 'layout-dummy';
    if (html.includes('Cout+') && html.includes('交叉互换')) return 'layout-xcouple';
    if (html.includes('报错 → 根因 → 修复')) return 'layout-debug-sub';
    if (html.includes('g·d') && html.includes('氧化层厚度')) return 'notes-n1-p1';
    if (html.includes('AVth') && html.includes('平均坐标重合')) return 'notes-n1-p2';
    if (html.includes('作品集 · 物理匹配专题')) return 'notes-n1-tip';
    if (html.includes('应力与填充对器件的影响')) return 'notes-n4-note';
    if (html.includes('版图工具箱 · 金属通流估算')) return 'notes-n5-tip';
    if (html.includes('I × k ÷ Imax')) return 'tools-via-desc';
    if (html.includes('统一尺寸的 unit 电阻阵列')) return 'tools-res-desc';
    if (html.includes('技术笔记 N.01') && html.includes('每路电阻拆成')) return 'tools-res-note';
    return null;
  }

  function collectDom() {
    if (textRecords.length || richRecords.length) return;
    originalTitle = document.title;

    // 1. 先标记富文本段落
    document.querySelectorAll('p').forEach(p => {
      if (p.closest('[data-vg-host]')) return;
      const key = matchRichKey(p);
      if (key) {
        p.dataset.i18nRich = key;
        richRecords.push({ el: p, key });
      }
    });

    // 2. 收集其余文本节点
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('script, style, svg, [data-vg-host], [data-i18n-rich], #langToggle')) {
          return NodeFilter.FILTER_REJECT;
        }
        const norm = normalizeText(node.nodeValue);
        if (!norm || !TEXT_EN[norm]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = walker.nextNode())) {
      const raw = n.nodeValue;
      const norm = normalizeText(raw);
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      textRecords.push({ node: n, zh: norm, en: TEXT_EN[norm], lead, trail });
    }

    // 3. 收集常用 aria-label / title / placeholder 属性
    document.querySelectorAll('[aria-label], [placeholder], [title]').forEach(el => {
      if (el.closest('[data-vg-host], #langToggle')) return;
      ['aria-label', 'placeholder', 'title'].forEach(attr => {
        const v = el.getAttribute(attr);
        if (v && TEXT_EN[v]) {
          attrRecords.push({ el, attr, zh: v, en: TEXT_EN[v] });
        }
      });
    });
  }

  function getLang() {
    try {
      return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'zh';
    } catch {
      return 'zh';
    }
  }

  function updateToggleButtons(lang) {
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.dataset.lang = lang;
      btn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    });
  }

  function applyLang(lang) {
    collectDom();
    const target = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = target === 'en' ? 'en' : 'zh-CN';
    document.documentElement.dataset.lang = target;

    if (TITLES[originalTitle]) {
      document.title = target === 'en' ? TITLES[originalTitle] : originalTitle;
    }

    richRecords.forEach(({ el, key }) => {
      const pack = RICH_HTML[key];
      if (pack && pack[target]) el.innerHTML = pack[target];
    });

    textRecords.forEach(rec => {
      rec.node.nodeValue = `${rec.lead}${target === 'en' ? rec.en : rec.zh}${rec.trail}`;
    });

    attrRecords.forEach(rec => {
      rec.el.setAttribute(rec.attr, target === 'en' ? rec.en : rec.zh);
    });

    updateToggleButtons(target);
    // 联动更新指向 AnalogLayout-OS 文档站的链接：英文模式下直达 /AnalogLayout-OS/en/
    document.querySelectorAll('a[href^="/AnalogLayout-OS/"]').forEach(a => {
      const cur = a.getAttribute('href') || '/AnalogLayout-OS/';
      if (target === 'en') {
        if (cur === '/AnalogLayout-OS/' || !cur.startsWith('/AnalogLayout-OS/en')) {
          a.setAttribute('href', cur.replace(/^\/AnalogLayout-OS\//, '/AnalogLayout-OS/en/'));
        }
      } else {
        a.setAttribute('href', cur.replace(/^\/AnalogLayout-OS\/en\/?/, '/AnalogLayout-OS/'));
      }
    });
    try { localStorage.setItem(LANG_KEY, target); } catch {}
    window.dispatchEvent(new CustomEvent('horizen5:langchange', { detail: { lang: target } }));
    window.dispatchEvent(new Event('resize'));
  }

  function init() {
    collectDom();
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = getLang() === 'en' ? 'zh' : 'en';
        applyLang(next);
      });
    });
    const saved = getLang();
    if (saved === 'en') {
      applyLang('en');
    } else {
      updateToggleButtons('zh');
    }
  }

  const PROJECTS_EN = [
    {
      title: 'Bandgap Reference (BGR)',
      copy: 'Brokaw BGR targeting 1.2V accuracy through 8:1 BJT common-centroid matching and matched unit resistor ratios within tight noise budgets.',
      scope: 'Full-Custom Layout Owner',
      points: [
        '<b>8:1 BJT Common-Centroid</b>: 3×3 array with Q2 centered inside Q1 perimeter to cancel 1st-order temperature and process gradients on ΔVbe.',
        '<b>Low-Noise Resistor Chain</b>: R2/R1 built from identically oriented unit segments with end dummies; divider nets kept far from digital clocks.',
        '<b>Balanced Trim Pads</b>: Fuse trim pads distributed symmetrically across four corners to prevent post-trim directional gradient shift.'
      ],
      fpCap: 'FLOORPLAN DIAGRAM · NOT TO SCALE'
    },
    {
      title: 'Two-Stage Operational Amplifier',
      copy: 'Every parasitic asymmetry along the gain path maps directly to input offset and PSRR. Goal: cancel 1st/2nd-order input gradients and control Miller compensation parasitics.',
      scope: 'Full-Custom Layout Owner',
      points: [
        '<b>ABBA Diff Pair + Cross-Coupling</b>: A1/A2 and B1/B2 rotated 180° around center with cross-coupled S/D wiring and length-matched inputs.',
        '<b>Compact Miller Cc Routing</b>: Bridge Cc directly across stages with short, wide metal to suppress RHP zero degradation on phase margin.',
        '<b>Compact Load Mirror</b>: Mirror devices placed adjacent to input pair sharing well/dummy context, isolated from output-stage thermal hotspots.'
      ],
      fpCap: 'FLOORPLAN DIAGRAM · NOT TO SCALE'
    },
    {
      title: 'Charge Pump & Ring-VCO',
      copy: 'PLL spur performance depends equally on CP current matching and Vctrl signal integrity. Key principles: centroid matching, coaxial shielding, and well isolation.',
      scope: 'Full-Custom Layout Owner',
      points: [
        '<b>Matched UP/DN Mirrors</b>: ABBA centroid current mirrors with dummy switches canceling charge injection and clock feedthrough mismatch.',
        '<b>Sandwich GND-Shielded Vctrl</b>: Flanked on side and sandwiched vertically with clean GND metals; kept clear of switching digital clocks.',
        '<b>Deep N-Well Isolation</b>: Separate deep N-wells and dual P+/N+ guard rings around VCO and divider blocks with dedicated ESD clamp routing.'
      ],
      fpCap: 'FLOORPLAN DIAGRAM · NOT TO SCALE'
    }
  ];

  function translateProject(idx, p) {
    if (getLang() !== 'en' || !PROJECTS_EN[idx]) {
      return { ...p, fpCap: 'FLOORPLAN 示意 · 等比例非实际尺寸' };
    }
    return { ...p, ...PROJECTS_EN[idx] };
  }

  window.Horizen5I18n = { getLang, setLang: applyLang, translateProject };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
