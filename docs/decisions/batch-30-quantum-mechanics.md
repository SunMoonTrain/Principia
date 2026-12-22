# 批次 30 · 量子力学第二批（从波函数到氢原子、测量）：决定稿

2026-12-22 起草、由另一个会话核过（第 9 节），当天用户批准。范围是用户 2026-12-22 定的 19 节。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-22 用户批了：第 6 节各条照推荐，都取甲（建 `bound-states`、`scattering-states`；「定态」的 `definedIn` 挪到 `stationary-states`，由写那一节的会话改；前置照第 2.3 节全改；不做新的动画组件）。第 3 条照核稿的意见放宽：这一批 68 分钟以内写足就留着，不再问；超过 68 分钟，或者新概念有三个以上，照实报，由写代码的会话去问用户。60 分钟这条线本身没有改，`npm run check` 照旧会报，写进审查报告就行。
- **`bound-states` 现在就再拆一节**（用户同一天批的，第 9.2 节第 1 条）：新建 `physics.quantum-mechanics.parity-and-nodes`「宇称与节点」，goal「会用宇称和节点数，不解方程就说出一维束缚态的样子和先后次序。」，挂 `bound-states`。这一批量子力学变成 22 节，还是 9 波（`parity-and-nodes` 在第 7 波）。第 3.8 节的安排这样分：
  - `bound-states`（goal 改成「会用衔接条件和能量的下界判断一维束缚态的样子，并说明能级为什么分立、为什么不简并。」）：第 1 到 5 步，例 1（照第 9.2 节第 10 条用实验的高度反推能量），再新写一道例题；题目草案第 1、4、5 题，第 2 题的 B、C、D、E 改成一道选择题；要新写 4 道。术语进表「束缚态」「散射态」。图画不对称势阱那一半。开头另想一个不靠宇称的问题。
  - `parity-and-nodes`：第 6、7 步，开头用氨分子，例 2（照第 9.2 节第 3 条，翻转时间放进第 7 题当已知），再新写一道例题；题目草案第 3、6、7、8 题；要新写 4 道。术语进表「宇称」「节点」。图画双谷势那一半。
  - 锚点归属：`def-bound-state`、`def-scattering-state`、`thm-matching`、`thm-energy-above-minimum`、`thm-nondegenerate` 在前一节；`def-parity`、`thm-parity`、`thm-nodes` 在后一节。正文别处写 `bound-states#thm-parity` 的，照改。
  - 前置跟着改：`finite-well`、`oscillator-series`、`hydrogen-energy-levels` 加挂 `parity-and-nodes`（层级都不变）。`delta-potential`、`oscillator-ladder`、`central-potentials` 仍只挂 `bound-states`，宇称和节点不在它们的链上：`delta-potential` 第 3 步不用宇称，两边各取衰减的解、在原点接上，自动是偶函数；`central-potentials` 不引节点数。
- **篇幅上限 2026-12-22 再放宽到 120 分钟（6240 字）**，用户当天定的，原话：「长度到120分钟前 你觉得不拆好那就不拆 不用问我 超过了再说」。下面写 80、75、68 分钟的都以这里为准，「新概念有三个以上就问」也不再单独问。120 分钟以内由写代码的会话判断，觉得不拆好就留着；觉得该拆的仍要先问，因为新建的小节 id 撤不回。照旧不注水。
- **篇幅上限 2026-12-22 放宽到 80 分钟（4160 字）**，用户当天定的（先放到 75，第二波写完再放到 80），上面一条里的 68 分钟以这里为准：80 分钟以内写足就留着，不再问；再长才由写代码的会话去问拆不拆。原因是第 1 波实写比估的长：`wavefunction` 估 46、写成 74，`microstates` 估 52、写成 68，`brownian-motion` 估 58、写成 70（修订后、复核前的数）；第 2、3 波 `schrodinger-equation` 估 48、写成 77，`stirling-approximation` 估 58、写成 70，`statistical-entropy` 估 60、写成 78。审查以后的修订会让一节再长 2 到 7 分钟，初稿写到 73 分钟上下就要留意。后面各节的估计也按偏低看待。
- 大纲已落盘（全站 718 节）。
- 第 9.2 节第 2 到 14 条全部采纳：写那一节的会话照着换题、换图的范围、换选项，换成什么自己定，在汇报里写明。第 11 条的体积元全领域写 $\dd^3r$。第 8 条点名的 `wavefunction`、`hilbert-space`、`central-potentials`、`delta-potential`、`oscillator-series` 五节，有情境的题要补够 4 道。
- `oscillator-ladder` 例 1 要用「一次只升一级」这条很后面才讲的选择定则：当已知写进题面，注明「这是定理，这里不证」。
- 写下来以后查出的稿子的毛病和前面各节留下的提醒，接着记在这里（全文在各节审查报告「给后面的节的提醒」）：
  - 第 4.3 节第 1 条「给定初始波函数以后的$\psi$唯一，不证」：`schrodinger-equation` 已经在写明的条件下证了（`#thm-initial-state`），后面直接引；存在性仍不证。
  - `schrodinger-equation` 的守恒定理管到$V$有有限跳跃、有无限高的墙的情形，管不到$\delta$势。`delta-potential` 要自己补一句：$\pdv\psi x$的跳跃是实数乘$\psi$，$j$仍连续。
  - `bound-states` 的 `thm-matching` 只证定态的方程；用到一般的$\psi(x,t)$时要加「$\pdv\psi t$有界」。
  - `momentum-operator` 推$\dv{\expval x}t$时边界项是$xj$，`schrodinger-equation` 那里的$g(x)\to0$管不住它，要另写条件；例 2 的三角形有尖角，只能当某一刻的状态。
  - `stationary-states`：归一化的一维定态$j$处处是 0；第 5 题由总概率守恒证$\Gamma=0$引 `#thm-total-probability`，$\Gamma$是同一个记号。叠加到无穷多项时另说收敛。`wavefunction`、`schrodinger-equation` 里「第三项」都叫「干涉项」，不叫「交叉项」。
  - 第 3.2 节例 2 的$-0.65\,\mathrm{meV}$是理论值，实验量的是能级之差（约$126\,\mathrm{GHz}$）。
  - `momentum-operator` 审查（2026-12-22）查出第 3.3 节的错：第 1 题草案的$\psi$在一端有跳跃（写稿时已换掉）；$\expval p$的定义没有写$\psi$要连续；第 5、6 题说「$\hat x\hat p$的期望值一般不是实数」，其实虚部总是$\hbar/2$，从来不是实数。
  - 「够好的波函数」由 `momentum-operator#def-well-behaved` 定义（归一化、连续、$\pdv\psi x$分段连续、远处不超过$C/x^2$），后面各节引它，不另造说法；`free-particle` 写全领域的统一说法时和它对上。
  - `infinite-well`：第 3.6 节漏了一句，要写上「两端为 0 的一切形状里，基态的动能最低」，`momentum-operator` 例 2 的话指着它：最低的只比三角形小不到两成（17.8%）；反过来说，三角形比最低的高 21.6%（$\frac{12}{\pi^2}$），两个百分数别混。突然加长以后的状态有尖角，不满足 `#thm-mean-velocity` 的条件，别对它引那条定理。
  - `uncertainty-wave-packets`：有尖角时$\expval{p^2}=\hbar^2\int\lvert\psi'\rvert^2\dd x$已由 `#def-kinetic-with-corners` 规定；第 6 题的三角形直接引 `momentum-operator` 例 2（$\frac{12\hbar^2}{a^2}$），矩形有跳跃，不能用这个式子。
  - `free-particle` 第 6 题：$\dv{}t\expval{x^2}$在 `momentum-operator` 第 6 题（3）证过，从那里接着做。`bound-states`：$\expval K>0$引 `#thm-real-wave-momentum`（3）（$\psi'$连续），$\delta$势有尖角，引 `#def-kinetic-with-corners`。
  - `measurement` 要讲「测过以后状态变成什么样」（`momentum-operator` 第 7 题许诺的）。
  - `free-particle` 要讲清「开头在一段以外都是 0 的$\psi$，为什么会铺到远处」，第 3.7 节的「为什么散开」可以接上（`momentum-operator` 平均速度定理后面有链接指过去）。
  - **平面波代替波包的条件**（`free-particle` 审查，2026-12-22）：要的是波数的散布够小，不是「波包够长」。散开了很久的波包很长，波数却散得很开，没有哪一列平面波能代替它；反过来，波数散布小，波包一定长。第 3.7 节第 1 步、第 8 题和第 4.3 节第 1 条没有写这一点。`scattering-states`、`tunneling` 引 `free-particle#def-plane-wave-idealization` 时，条件写成「波数散布小到$T(k)$在这一段里几乎不变」；共振透射$T$变得快，单独说。
  - `infinite-well` 给后面的（复核，2026-12-22）：`bound-states` 要自己证能量下界、不简并、$V$有有限跳跃时$\psi'$连续，衔接条件把无限高的墙除外（墙上$\psi'$可以跳）。`three-dimensional-box` 可直接用一维的$E_n$、$\psi_n$和展开；正弦的乘积能展开三维的形状，那里没有证。`hilbert-space` 引 `infinite-well#thm-well-expansion` 要带条件（连续、分段光滑、两端为 0），有跳跃时只有平方平均收敛；第 3 题的常数波函数正是有跳跃的，要引它后面的边界情况；无穷多项的和不一定严格满足薛定谔方程，$\sum\lvert c_n\rvert^2E_n$也可能发散。
  - `free-particle` 给后面的：`hilbert-space`、`observables` 用「这里照物理的办法用……」那句话时，自己说明管的是「函数空间的完备」「厄米和自伴」，那一节的清单里没有列这两件。`measurement` 可用第 5 题（3）：很久以后局部波数约是$\frac{mx}{\hbar t}$，让粒子自由飞很久、看它飞到哪里，就是测动量。`oscillator-ladder` 可回指第 7 题（3）的「谐振子里任何波包过一个周期都复原」，不必重问。
  - `free-particle` 复核留的（2026-12-22）：`scattering-states` 引 `#def-plane-wave-idealization` 时，理由可以接着写成式子，波包过去的比例是$\int T(k)|\tilde\psi|^2\,\dd k$，$T$在用到的那一段里几乎不变，就约是$T(k_0)$；两边速度不同时，用流的比值正好把速度算进去。`tunneling`：共振附近，波数的散布要远小于共振的宽度；$T$极小（如$10^{-17}$）时，波包里很弱的高能成分有可能盖过主要的成分，写明是能量足够单一的理想情形。情境「飞行时间法」用在它的第 3 题了。
  - `bound-states` 审查留的（2026-12-22），引它的定理时条件照抄：
    - 第 3.8 节第 5 步「墙处两个解都是 0，朗斯基行列式是 0」不够，还要$V$在墙边有界。反例：区间$(0,1)$两头是墙，$V=-\frac1{x^2}-\frac1{(1-x)^2}$（取$\frac{\hbar^2}{2m}=1$），任何$E$都有两个独立的束缚态。
    - `parity-and-nodes`：宇称的证明引 `#thm-nondegenerate`（1）；中间有无限高的墙的偶势不满足条件，那里可以有既不偶也不奇的束缚态。`bound-states` 例 1 由正交说明第二个状态要变号，例 2 用了「基态是一个拱」当看图的结论，都指到这一节，要接上。
    - `delta-potential`：`#thm-matching`、`#thm-nondegenerate`、`#thm-energy-above-minimum` 都管不到$\delta$势。不简并自己补：两个解的$\psi^\prime$的跳跃和各自的$\psi(0)$成同一个比例，朗斯基行列式过 0 不变。$E<0$才是束缚态可以引 `#thm-bound-below-far`，它只看远处。
    - `oscillator-ladder`：两头$V\to+\infty$，引 `#thm-far-decay`、`#thm-nondegenerate`、`#thm-energy-above-minimum`（$V_{\min}=0$），条件都满足；对$\hat a_-\psi$再用一次时，先说它能归一化。
    - `central-potentials`：径向方程在$r=0$处像一堵墙，可那里$V$可以趋于无穷大，不能从墙那一头证；从$r\to\infty$那一头引 `#thm-nondegenerate`，条件就满足。`#thm-energy-above-minimum` 只在有效势有下界时能用，$l=0$的库仑势没有。
    - `finite-well`：引 `#thm-matching`（1）、`#thm-bound-below-far`，两段的有效质量要一样。`scattering-states`：$E$夹在两边中间也算散射态；收得住的那一头朗斯基行列式是 0，所以全反射时只有一个状态。`hydrogen-energy-levels`：库仑势远处不是常数，不能引 `#thm-bound-below-far`，$E<0$引 `#thm-far-decay`，$E\ge0$没有束缚态要另说。
  - `bound-states` 复核留的（2026-12-22），和上面审查留的一起看：
    - `#def-scattering-state`：$V$至少在一头趋于一个有限的数，$E$高于它，又不能归一化。$E$等于较低的一头、匀强电场、周期势不叫散射态。
    - `#thm-bound-below-far`：两边远处$V$是常数，中间没有无限高的墙；是墙或$V\to+\infty$的一头不查。`delta-potential` 引它要补一句：过$\delta$处，解仍由一点上的值和导数定死。
    - 「够好的波函数」：两头都满足 `#thm-far-decay` 的条件（$V-E\ge c>0$）时，能归一化的$\psi$就是；有墙时，$V$在每堵墙边都要有界。径向方程在$r=0$处方括号没有界，不能照引，要用正交得自己查$r\to0$的端点项。
    - `#thm-energy-above-minimum`：墙边$V$可以趋于$+\infty$，`central-potentials` 在有效势有下界时能直接引。电子泡是无限深的球，没有$r\to\infty$那一头，不简并改看$r=a$的墙，那里有效势有界。
    - 苯环也是一维的，能级却简并；「一维不简并」都要说清是直线上。
  - `three-dimensional-box` 审查留的（2026-12-22）：三维的定态不包括不能归一化的，比一维的定义窄；三维定态可以有绕圈的概率流，一维的结论不能直接搬。`central-potentials` 第 6 题讲为什么丢掉$\frac Cr$，要和 `#def-stationary-3d` 的条件对上。`hydrogen-energy-levels` 的「偶然简并」和势箱的不同，不是数字碰巧，换哪个$n$都有，别直接链 `#def-accidental-degeneracy`。氯化钠的晶格常数改用 0.564 nm。
  - `three-dimensional-box` 复核留的（2026-12-22），引它的定义、定理时条件照抄：
    - `#def-stationary-3d`：能归一化；三种例外以外二阶偏导数连续、满足方程；跳跃的面上$\psi$、$\nabla\psi$连续；$|V|$趋于无穷大的点（个数有限）附近$\psi$有界；无限高的墙上$\psi=0$、处处连续、墙边偏导数有界。丢掉$\frac Cr$有两个不同的理由：$V$在原点连续时，是方程在原点不成立；$V$在原点趋于无穷大时，是「有界」这一条。第 3.13 节第 6 题写「在原点有界」，要改成「连续」。
    - `#thm-stationary-3d`：能量不同；有界的区域被墙围住、边界分片光滑，或者没有墙、$\psi$和梯度在远处不超过$\frac C{r^2}$；跳跃的面分片光滑；$|V|$趋于无穷大的点附近$s^2|\nabla\psi|\to0$。能量相同、$l$或$m$不同的状态，正交要引球谐函数，不能引它。
    - `#def-degeneracy`：数的是线性无关的个数，「至少$2l+1$」要用不同的$m$线性无关。`hydrogen-energy-levels` 第 6 题的$b>0$不能去掉，$l=0$的梯度在原点无界，不能说「梯度有界」。
  - `hilbert-space` 复核留的（2026-12-22）：可引 `#def-ket-bra`、`#def-quantum-state`、`#def-orthonormal-basis`、`#thm-orthonormal-expansion`、`#def-completeness-relation`、`#thm-basis-change`、`#def-two-level-system`。`observables`：「任何状态里期望值是实数」要加「算得出来时」。`measurement`：$|c_n|^2$加起来是 1 要先归一化，$\sum|c_n|^2E_n$可能是无穷大。
  - `hilbert-space` 审查留的（2026-12-22）：
    - `measurement` 要补两条，第 3.19 节没有排：不成倍数的两个状态，原则上总有一种测量能显出差别（取「是不是$\ket\psi$」这个测量就行）；正交的状态一次就分得清。$\lvert\braket{e_n}\psi\rvert^2$的物理意义留在那一节讲。能量期望值无穷大的矢量也算状态，写期望值的公式要带条件。第 5 题讲了互相无偏的基，可以回指。
    - `observables`：正交规范基只管有限个或排成一列的，动量的本征函数不在内；无穷和按长度收敛，算符不能由它搬进去，要另说；换基时分量用$U$、基矢用$U^*$，算符的矩阵怎样变（$UAU^{-1}$）那里没有讲。
    - 量子力学的术语表加了宏`\C`（同线性代数），后面各节写复数集用它。
  - **「定态」的定义**（`stationary-states`，2026-12-22）：满足$\hat H\psi=E\psi$、$E$是实数，而且$\psi$能归一化、或在整条直线上有界。$V=0$的$e^{\kappa x}$、谐振势里$E=0.49\hbar\omega$在远处飞涨的解都不算；`free-particle`、`scattering-states`、`oscillator-series` 用词和它对上。「有界的解$E$自动是实数」不成立（复核独立算过反例），别写。唯一性、两条定理都只证了$V$至多有有限跳跃、有墙的一维情形。
  - 「展开系数」进了术语表（`#def-expansion-coefficient`，我定的），$\lvert c_n\rvert^2$是概率仍留给 `measurement`。「能级」的简介收尾时换成第 4.4 节备好的那一句。
  - `infinite-well`：无穷多项时，求和式和$\sum\lvert c_n\rvert^2E_n$都要另说收敛，`#thm-general-solution` 只管有限项。基态的$\sigma_x\sigma_p\approx0.568\hbar$，三角形是$0.548\hbar$：三角形动能更高，乘积却更小，别写成「基态的乘积最小」。
  - `free-particle`：用$\lvert\tilde\psi\rvert^2$的三条结论只对够好的$\psi$证过；$\sigma$是$\lvert\psi\rvert^2$的标准差，${w=2\sigma_0}$，`schrodinger-equation` 第 2 题的${d=\sqrt2\,\sigma_0}$。`delta-potential`：$\psi'$的跳跃是实数乘$\psi$，自己补一句，`stationary-states` 的定理管不到它。`hydrogen-energy-levels`：引 `#thm-stationary` 要说一句三维照样；例 1 估出$-13.6\,\mathrm{eV}$是系数取得巧。
  - **第七波审查、复核留的**（2026-12-22），按用的那一节排，引它们的定理时条件照抄：
    - `finite-well`：偶、奇引 `parity-and-nodes#thm-parity`（一整段区间、对${x=0}$对称、$V$分段连续、远处有下界），阱在 0 到$a$时对称中心是$\frac a2$，见 `#def-parity` 后面的边界情况。交替引 `#thm-parity-alternation`，只管能量低于阱外$V_0$的。窄阱的极限回指 `delta-potential#thm-derivative-jump` 和它证明后面的两段（形状不限，$E$可以跟着$w$变）；那一节只说了相对误差约$\frac23\kappa w$、没有证，这里可以由方程推出。「量子阱」在 `delta-potential` 第 6 题括注过英文，没有锚点。
    - `scattering-states`：引 `delta-potential#def-delta-equation`、`#thm-delta-cancel`（1）（$U$实、分段连续，$\delta$个数有限、不在墙上，粒子能到的地方是一整段区间；$\alpha$可正可负）。正交、不简并两条不管散射态；$\sigma_H$和 `stationary-states#thm-general-solution` 在有$\delta$时没有补，要用自己说一句。
    - `oscillator-series`：引 `oscillator-ladder#def-oscillator-length`、`#thm-oscillator-levels`、`#thm-ladder-coefficients`，归一化的完整证明在那里第 5 题（2），$\psi_n$最高次项系数为正，和$H_n$的约定一致。那一节许诺了「$E$取别的值时直接解方程看」，要兑现。节点引 `parity-and-nodes#thm-nodes`（${V_\infty=+\infty}$，全管），编号从 0 起，编号$n$的有$n$个节点，不是$n-1$个。谐振势里电偶极矩有二次项也能升两级，第 8 题的泛频别说成只来自势能不是抛物线。
    - `hydrogen-energy-levels`：引 `central-potentials#def-radial-equation`、`#thm-near-origin`、`#thm-radial-equation`、`#thm-central-complete`、`#thm-m-degeneracy`。前两条定理的条件是$V$在${r>0}$处分段连续、$rV$在原点附近是收敛的幂级数，库仑势满足；${u\to0}$是定态定义里「有界」给的，丢掉${l=0}$的另一个解的理由在那里第 6 题，不重讲。`#thm-central-complete` 要足够远处${V\ge E}$，只管${E<0}$，${E\ge0}$没有束缚态要另说。那里的$n$是取定$l$以后从 1 编的，不是主量子数；简并度只说「至少$2l+1$」。节点引 `parity-and-nodes#thm-nodes`，用在取定的$l$、$u(r)$上：${l\ge1}$时墙边有下界，${l=0}$时${|V|\le\frac Cs}$，${V_\infty=0}$；${r=0}$不算节点；那里第 5 题的证明要墙边$V$有界，不能照引。库仑势没有最低处，不能说它的「零点能」。
    - `measurement`：「结果只能是某个本征值」已是 `observables#def-measured-values`（有一组本征态组成正交规范基时），直接引，只补概率和测后状态。期望值引 `#def-observable`（归一化、在定义域里），$A^2$的算符和平均已写进那张卡片；${\sum a_n|c_n|^2}$和它相等是要证的定理。重复的本征值里选正交的引 `#thm-hermitian-eigen`（3）。原子的能量有连续的一段，不满足 `#def-measured-values` 的条件。别说「由平均和标准差一定推不出任何读数」（${\hat A^2=1}$的就推得出）。`delta-potential` 第 3 题说$\frac89$「以后会看到」是概率，要接上。`parity-and-nodes` 第 8 题（4）已把$|c_n|^2$是概率当已知用过，也问了叠加和「只是不知道在哪边」的分别，可以回指。
    - `tunneling`：`parity-and-nodes` 许诺在那里讲「能级差随垒厚大致按指数变小」，差的式子引 `#thm-doublet`（$V$对称、最低两级低于$V_\infty$）。很高很薄的墙可引 `delta-potential#thm-derivative-jump`，$\alpha$取负。${\psi_1\pm\psi_2}$哪个在左，看$\psi_2$的正负怎样取，要写明。
    - `hydrogen-wavefunctions`：$|u|^2$是距离的概率密度，`central-potentials` 讲过，没有锚点。「不简并就圆」「放满就圆」「缺一个是扁是长」在它第 7 题、核有大小在第 6 题问过，别重问。
    - 再往后：`generalized-uncertainty` 可引 `oscillator-ladder#thm-oscillator-minimum`、`observables#def-observable-deviation`、`#thm-determinate-state`，圆环上$\hat x$作用以后不满足首尾相接，${\sigma_x\sigma_p\ge\frac\hbar2}$不能照搬；`momentum-space` 接 `observables`「直线上的$\hat x$、$\hat p$没有本征态，换成积分展开」；`radiative-transitions` 的选择定则条件是三个（见上），「机会正比于$|\int\psi_m d\,\psi_n\,\dd x|^2$」在 `oscillator-ladder` 第 5 题当已知用过，要讲；`perturbation-theory` 可回指 `delta-potential` 第 6 题（${\Delta E\approx\beta|\psi_n|^2}$，薄层在别的位置那里没有证）；变分法那一节的条件照 `parity-and-nodes` 第 6 题的题干抄；`band-structure` 有无穷多个$\delta$，`#thm-delta-cancel` 只管有限个；`angular-momentum`：${L^2=l(l+1)\hbar^2}$还没有写，`central-potentials` 只说「以后会看到」；`cross-sections`：没有墙、$E$比远处$V$高的情形，`central-potentials` 指到那一节。「有效势」「离心项」第二节当名词用时进表，和力学的 `effective-potential` 分开。
    - `central-potentials` 复核又补的：`#thm-m-degeneracy` 的卡片现在自己写了对$V$的条件，库仑势直接满足，不用绕到 `#thm-radial-equation`。第 5 题（4）写明了氢原子加均匀电场以后严格说没有能归一化的定态，能级移动是弱场下的近似，讲斯塔克效应的那一节要接上。电子泡的墙换成 1 eV、泡的大小重新定过以后，差只低约 5%，别再说「无限高的墙偏大两成」。
  - **第八波审查、复核留的**（2026-12-22），按用的那一节排，条件照抄：
    - `tunneling`：入射的状态、反射和透射的定义、${R+T=1}$引 `scattering-states#def-incident-state`、`#def-reflection-transmission`、`#thm-flux-conservation`，不用重证。条件是$V$取实数值、不随时间变，两边远处各是常数，中间分段连续，可以有有限个$\delta$势，没有无限高的墙，$E$高于两边远处的$V$。薄墙的极限接 `#thm-delta-scattering`，那里${V=-\alpha\delta}$，墙的$\alpha$是负数，和${V_0a}$的符号要说清。「极高又极薄的墙」和「无限高的墙」是两种说法。从左、从右射来$T$相等，第 5 题（2）证过。共振透射要求波包比来回多走的路长得多，第 6 题（3）是反面的例子，可以回指。别写「一个也进不去」。
    - `tunneling`：伸进墙里多深引 `finite-well#def-penetration-depth`（那一段$V$是常数）、`#def-forbidden-region`（先取定$E$）。`finite-well` 许诺在这里讲「墙厚有限时$e^{\kappa x}$那一项不一定是 0」和「墙外面还有势能低的地方」；`scattering-states` 只问了「真实的墙总有厚度，有厚度时还能不能过去」。
    - `hydrogen-wavefunctions`：引 `hydrogen-energy-levels#thm-hydrogen-levels`、`#def-principal-quantum-number`、`#thm-hydrogen-degeneracy`、`#def-spectroscopic-letters`。那里的长度是$a_\mu$（计约化质量），核不动时才是$a_0$；${\rho=\frac r{na_\mu}}$，和拉盖尔多项式常用的${\frac{2r}{na}}$差一倍，要说一句。归一化常数那里没有写。1s 的尖角、4p 的节点、离核 0.05 nm 以内的概率（3d 是$4.5\times10^{-6}$）用过；「2p 的${m=0}$转到沿$x$轴，成了${m=\pm1}$的组合」「转动换不了$l$」也说过，可以回指，别当新结论再问。
    - 再往后：引 `finite-well#thm-finite-well-levels` 时两边的墙一样高、里外质量相同，一头是墙或两边不一样高时「至少一个」不成立（第 5 题）；`#thm-shallow-well` 分两半，${s\le\frac{\pi^2}2}$时恰有一个束缚态，${s\to0}$只管能量；`band-structure` 要讲有效质量为什么能并进一个数，那里不能引${R+T=1}$的定理（周期势）；`cross-sections`：散射态那一节只管一维。微扰、跃迁各节引 `oscillator-series#thm-oscillator-wavefunctions`（$n$从 0 起，最高次项为正）；`perturbation-theory` 可回指它第 8 题（3），`wkb-approximation` 可以给第 8 题（2）补理由。自旋、纠缠引 `measurement#def-measurement-rule`、`#def-collapse`（理想的测量、没有被吸收、${P(a)>0}$），只测两个粒子中的一个时本征值必有重复，用投影的写法；`measurement` 许诺了：更周到的「本来就有确定的值」在 `entanglement`，动量的概率密度在 `momentum-space`，哪两个量可以换着测在 `generalized-uncertainty`。「本征空间」只有锚点，再有一节当名词用时进表。`radiative-transitions`：自发跃迁有多快、哪些会发生，`hydrogen-energy-levels` 许诺在那里讲。
  - **第九波审查、复核留的**（2026-12-23），给以后各批，条件照抄：
    - `wkb-approximation`：引 `tunneling#thm-thick-barrier`，条件是方势垒、里外质量一样、${0<E<V_0}$，误差至多约$2e^{-2\kappa a}$，前面的系数只对方势垒成立。切薄片加指数的估计已讲，许诺在那里讲「势能变得够缓」的条件。三角形垒的指数在第 7 题（3）算过，可以回指；垒顶压低多少只写在读者看不到的参考解答里。「每撞一次墙约有$T$的机会漏出去」只当估计，要用它算寿命得在那里交代。第 4 题当结论用了「斜的垒顶量到的约是两边逸出功的平均」，沿途积$\kappa$可以补上。$\alpha$衰变没有提。
    - `band-structure`：共振透射引 `tunneling#def-resonant-transmission`，只管单独一道方势垒或方阱、$E$比中间和两边都高。两道垒低于垒顶也能${T=1}$，那里只提了一句，没有证。
    - `cross-sections`：冉绍尔效应在 `tunneling` 第 3 题用一维方阱比方过，写了要到三维散射才算得出来，要接上。引隧穿用 `#def-tunneling`，它要求垒两边各有势能低于$E$的地方。
    - 微扰、斯塔克效应、跃迁：引 `hydrogen-wavefunctions#thm-hydrogen-radial-functions`，长度是$a_\mu$，点电荷，不计自旋和相对论；$\psi_{2,1,\pm1}$带$\mp$号，$R_{20}$在原点取正、节面外为负。节面定理（`#thm-nodal-surfaces`）只管乘$Y_l^m$实部、虚部的状态。讲斯塔克效应时：第 8 题提示说了沿两个坐标变号的次数加$|m|$等于$n-1$，只说不证。
    - `fine-structure`：${\expval{\frac1r}=\frac1{n^2a_\mu}}$在 `hydrogen-wavefunctions` 第 6 题（2）证过，是难题，引时写明出处；$\expval{\frac1{r^2}}$、$\expval{\frac1{r^3}}$没有。`variational-method`：1s 的${\expval V=2E_1}$、${\expval K=-E_1}$在第 6 题（1）。
    - `atoms`：别说「$l$小的离得近，所以能量低」。氢里同一个$n$，$l$小的平均更远；钠里 3s 近，是能量低的结果，平均距离约 0.2、0.3、0.55 nm，例 2 已写。
    - `radiative-transitions`、`angular-momentum`：1s 和 2p、${m=\pm1}$等量叠加，云绕$z$轴转、方向相反、一圈约 0.4 飞秒，第 8 题（2）已写，别再问同一件事。自旋、超精细：21 厘米线在第 1 题当已知用过，没有讲磁矩。

约定：

- plan.md 的行号是今天的（工作树 `b30-research`，提交 3254efa）。TODO.md 里引的行号是旧的，按原话找到现在的位置。
- 层级照 plan.md 的口径：根节点第 0 层，层级 = 1 + 前置的最大层级。试算脚本、算数脚本在临时目录 `C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\research-b30-qm`（`t2.mjs` 试算层级，`nums.mjs`、`n2.mjs` 算数），常量用 CODATA 2022。
- 「链上」都是按**改完前置以后**的图查的（第 2 节的改动没批以前不成立）。
- 「我替你定的」：小事，按推荐直接写进正文，不进第 6 节。
- 题目草案后面写「情境」的，是照严口径算数的；没写的不算。
- 正文里标「（暂找不到来源）」的，写稿时原样在那一句末尾括注。

---

## 0. 一页摘要

- 用户定的 19 节，稿子建议写成 **21 节**：新建两个 id（**撤不回**），`bound-states`「束缚态的一般性质」和 `scattering-states`「散射态：反射与透射」。理由是一维定态的五条一般结论（衔接条件、能量下界、不简并、宇称、节点）全塞进 `stationary-states` 会超过 80 分钟；`delta-potential` 又讲束缚态又讲散射态，估 67 分钟。
- 按前置分 9 波：1 `wavefunction`；2 `schrodinger-equation`；3 `momentum-operator`；4 `stationary-states`、`uncertainty-wave-packets`；5 `infinite-well`、`free-particle`；6 `bound-states`、`three-dimensional-box`、`hilbert-space`；7 `delta-potential`、`oscillator-ladder`、`central-potentials`、`observables`；8 `finite-well`、`scattering-states`、`oscillator-series`、`hydrogen-energy-levels`、`measurement`；9 `tunneling`、`hydrogen-wavefunctions`。每一节开写时它的前置都已经写完。
- 前置改 10 节（第 2.3 节），多余前置 0→0；层级变 53 节、新建 2 节，其中已写的只有光学 `lasers`（36→37，只是层数，内容不动）。最要紧的一条是 `stationary-states` 改挂 `momentum-operator`：「定态的能量是确定的」要用期望值和标准差才说得清。热学 `density-of-states` 由 29 变 30，不影响热学这一批的分波。
- 估的篇幅合计约 1114 分钟，每节 44 到 60 分钟。最险的四节是 `oscillator-ladder`、`hydrogen-energy-levels`（各 60）、`bound-states`、`central-potentials`（各 58）。
- 全领域的主线：$|\psi|^2$是概率密度（概率论的连续型分布）→ 薛定谔方程保持总概率 → 动量是算符 → 定态是能量确定的态、一般的解是定态的叠加 → 一维各种势 → 三维和氢原子；最后三节把前面反复出现的「展开、正交、期望值」收成一套说法。
- 严格程度全领域一个说法（第 4.3 节第 1 条）：讲物理的办法，用到时明说「这里照物理的办法用，严格的说法要泛函分析，这里不讲」，不冒充证明。
- 动画：没有能画波函数时间演化的专用组件，全部用 `function-plot` 或 SVG，**不要新组件**。
- 进表 51 条，改已有简介 4 条（「定态」连同 `definedIn` 一起挪）。收尾要退回再审的已写小节 2 节（`matter-waves`、`bohr-model`，都只是补标）。

---

## 1. 这一批写哪几节

`proofPolicy` 都是领域的 `sketch`：讲解写证明思路，短的写完，完整证明放难题。分钟数照批次 29 写足的小节比着估：两三个定义、三到五条定理、两道例题的节实际写出来是 47 到 60 分钟；物理还要数开头的问题、图注和误区，约多一成半。

| 波 | id | 标题 | 直接前置（改后；不带领域名的是量子力学） | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `wavefunction` | 波函数与概率诠释 | `matter-waves`、概率论 `continuous-distributions` | 24 | 46 | 波函数（玻恩规则）、归一化 |
| 2 | `schrodinger-equation` | 薛定谔方程 | `wavefunction` | 25 | 48 | 薛定谔方程、概率流 |
| 3 | `momentum-operator` | 期望值与动量算符 | `schrodinger-equation`、单变量微积分 `integration-by-parts`（加） | 26 | 55 | 期望值、动量算符（对易子顺带） |
| 4 | `stationary-states` | 定态 | `momentum-operator`（换掉 `schrodinger-equation`）、偏微分方程 `separation-of-variables` | 27 | 54 | 定态、哈密顿算符 |
| 4 | `uncertainty-wave-packets` | 波包与不确定关系 | `momentum-operator`、振动与波 `group-velocity`、概率论 `normal-distribution`（加） | 27 | 56 | 波包、不确定关系 |
| 5 | `infinite-well` | 无限深方势阱 | `stationary-states`、数学分析 `parseval`（加） | 28 | 54 | 无限深方势阱（按定态展开） |
| 5 | `free-particle` | 自由粒子 | `stationary-states`、`uncertainty-wave-packets` | 28 | 48 | 无新名词，两条定理 |
| 6 | `bound-states`（新建） | 束缚态的一般性质 | `infinite-well` | 29 | 58 | 束缚态、宇称（节点顺带） |
| 6 | `three-dimensional-box` | 三维势箱与简并 | `infinite-well` | 29 | 46 | 三维的薛定谔方程、简并 |
| 6 | `hilbert-space` | 希尔伯特空间与狄拉克符号 | `infinite-well`、线性代数 `hermitian-unitary` | 29 | 57 | 希尔伯特空间、狄拉克符号 |
| 7 | `delta-potential` | δ 势阱 | `bound-states`、单变量微积分 `dirac-delta` | 30 | 44 | δ 势阱（导数的跳变） |
| 7 | `oscillator-ladder` | 量子谐振子：升降算符 | `bound-states`、概率论 `normal-distribution`（加） | 30 | 60 | 升降算符、零点能 |
| 7 | `central-potentials` | 中心势与径向方程（改） | `bound-states`、`three-dimensional-box`、偏微分方程 `spherical-harmonics`、常微分方程 `frobenius` | 30 | 58 | 径向方程、角量子数和磁量子数 |
| 7 | `observables` | 可观测量与厄米算符 | `hilbert-space`（去掉 `momentum-operator`） | 30 | 56 | 可观测量、厄米算符（本征值顺带） |
| 8 | `finite-well` | 有限深方势阱 | `delta-potential` | 31 | 52 | 经典禁区 |
| 8 | `scattering-states`（新建） | 散射态：反射与透射 | `delta-potential`、`free-particle` | 31 | 52 | 反射系数、透射系数 |
| 8 | `oscillator-series` | 量子谐振子：级数解法 | `oscillator-ladder`（换掉 `stationary-states`）、常微分方程 `series-solutions` | 31 | 50 | 厄米多项式 |
| 8 | `hydrogen-energy-levels` | 氢原子的能级 | `central-potentials` | 31 | 60 | 主量子数 |
| 8 | `measurement` | 测量与统计诠释 | `observables` | 31 | 52 | 测量的概率规则、波函数的坍缩 |
| 9 | `tunneling` | 势垒与隧穿 | `finite-well`、`scattering-states`（换掉 `free-particle`）、单变量微积分 `hyperbolic-functions` | 32 | 52 | 隧穿效应 |
| 9 | `hydrogen-wavefunctions` | 氢原子的波函数 | `hydrogen-energy-levels` | 32 | 56 | 径向概率密度、电子云 |

- 合计约 1114 分钟。最长的链有 9 节（`wavefunction` 到 `tunneling`、到 `hydrogen-wavefunctions`），所以至少 9 波。前三波各只有一节，和热学那边的波合在一起发，不会空等。
- 同一波里的节互不为前置，稿里也不互相引。第 7 波里 `oscillator-ladder` 和 `central-potentials`、第 8 波里 `finite-well` 和 `scattering-states` 尤其留意，后者只能当旁白链过去。
- 跨领域前置都已 `reviewed`，不用等。
- 要是用户不批新建 id，表怎样变见第 6 节第 1、2 条。

---

## 2. 大纲改动清单

一次落盘，单独一个提交。改完跑 `npm run content`，看没有多余前置的警告，再核层级和这里列的一致。

### 2.1 新建的节（撤不回）

1. `physics.quantum-mechanics.bound-states`，标题「束缚态的一般性质」，goal「会用衔接条件、宇称和节点数，不解方程就判断一维束缚态的能量和波函数的样子。」，前置 `[physics.quantum-mechanics.infinite-well]`，`status: outline`。
2. `physics.quantum-mechanics.scattering-states`，标题「散射态：反射与透射」，goal「会由概率流定义反射系数和透射系数，并求势阶和$\delta$势的反射与透射。」，前置 `[physics.quantum-mechanics.delta-potential, physics.quantum-mechanics.free-particle]`，`status: outline`。

`progress/` 里没有量子力学这几节的记录（查过），不用迁移脚本。

### 2.2 标题、goal 改动

| 节 | 改什么 | 改成 | 理由 |
| --- | --- | --- | --- |
| `delta-potential` | goal | 会求$\delta$势阱的束缚态，并说明波函数的导数在$\delta$势处怎样跳变。 | 散射态归新节 |
| `central-potentials` | 标题 | 中心势与径向方程 | 三维的薛定谔方程先在 `three-dimensional-box` 出现（它也要用），这一节不再从头讲。goal 不变 |

其余各节的标题、goal 逐条对过，和要讲的对得上。`oscillator-ladder` 的 goal 写「用对易子」，对易子在 `momentum-operator` 起名，这一节用它，不改。`tunneling` 的 goal 写「透射系数」，这个词由 `scattering-states` 起名，也不改。

### 2.3 前置改动：本领域

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `momentum-operator` | `schrodinger-equation` | 加单变量微积分 `integration-by-parts` | 推$\dv{\expval x}{t}$要分部积分，现在链上没有 |
| `stationary-states` | `schrodinger-equation`、`separation-of-variables` | `momentum-operator`、`separation-of-variables` | 「定态的能量确定」是说能量的标准差为 0；$\expval H$、「所有物理量的期望值不变」都要用期望值和算符。现在链上没有 |
| `infinite-well` | `stationary-states` | 加数学分析 `parseval` | $\sum_n\lvert c_n\rvert^2=1$就是帕塞瓦尔等式，`separation-of-variables` 的链上没有它 |
| `uncertainty-wave-packets` | `momentum-operator`、`group-velocity` | 加概率论 `normal-distribution` | 高斯波包的$\lvert\psi\rvert^2$就是正态分布，期望、标准差、$3\sigma$直接引 |
| `delta-potential` | `stationary-states`、`dirac-delta` | `bound-states`、`dirac-delta` | 束缚态、宇称、衔接条件在新节 |
| `oscillator-ladder` | `stationary-states`、`momentum-operator` | `bound-states`、概率论 `normal-distribution` | 「别的能量都不行」要用束缚态不简并；基态的$\lvert\psi_0\rvert^2$是正态分布 |
| `oscillator-series` | `stationary-states`、`series-solutions` | `oscillator-ladder`、`series-solutions` | 零点能、长度单位$\sqrt{\hbar/(m\omega)}$、归一化不重讲；两种办法对照才有意思。只让自己多一层，不多一波 |
| `central-potentials` | `stationary-states`、`spherical-harmonics` | `bound-states`、`three-dimensional-box`、`spherical-harmonics`、常微分方程 `frobenius` | 三维方程和「简并」在势箱那节；径向方程是半直线上的一维束缚态问题；原点附近$r^l$、$r^{-l-1}$两种行为就是正则奇点的两个指标 |
| `observables` | `hilbert-space`、`momentum-operator` | `hilbert-space` | 后者经 `infinite-well`、`stationary-states` 已在链上，留着就多余 |
| `tunneling` | `free-particle`、`finite-well`、`hyperbolic-functions` | `finite-well`、`scattering-states`、`hyperbolic-functions` | 反射、透射系数在新节；`free-particle` 经它在链上 |

`free-particle`、`three-dimensional-box`、`hilbert-space`、`finite-well`、`hydrogen-energy-levels`、`hydrogen-wavefunctions`、`measurement`、`wavefunction`、`schrodinger-equation` 不改。

### 2.4 前置改动：别的领域、本领域后面的节指向这里的

都不改。以下几条留给以后写到时定：

- `cross-sections` ← `tunneling`、`central-potentials`：它真正要的是概率流和反射透射，可以改挂 `scattering-states`（试算：3 节各降一层，多余 0→0）。写 `cross-sections` 那一批定。
- 热学 `density-of-states` ← `three-dimensional-box`：不动，层级 29→30。它要的「盒子里粒子的能级」是 `three-dimensional-box#thm-box-levels`，「简并度」是同一节的 `#def-degeneracy`。
- `variational-method`、`perturbation-theory`、`generalized-uncertainty`、`momentum-space`、`band-structure`：前置照旧成立。

### 2.5 讨论过、不改的前置

- `stationary-states` 仍挂 `schrodinger-equation`、不挂 `momentum-operator`：全链少一层、少一波，比现在的大纲只变 13 节的层级（都是大纲，不动已写的）。代价是定态那一节只能说「能量是$E$」，说不出「能量确定」是什么意思，后面 `oscillator-ladder`、`observables` 还要各自补挂。不取。
- `wavefunction` 加 `normal-distribution`：层级不变，可这一节还没有期望值，用不上，不加。例题避开高斯函数。
- `schrodinger-equation` 加 `integration-by-parts`：不加。守恒用局部的形式$\pdv\rho t=-\pdv jx$讲，只要乘积求导和微积分基本定理。
- `bound-states` 加偏微分方程 `sturm-liouville`：不加。它只管有限区间上的正则问题，管不到整条直线，挂了会让人以为节点定理证过了；只当旁白链过去。
- `infinite-well` 加 `sturm-liouville`：不加，$\sin\frac{n\pi x}a$的完备性由傅里叶级数就有。
- `free-particle` 加偏微分方程 `heat-kernel`：不加。自由粒子的方程像「扩散系数是虚数的热方程」，这句只当旁白。
- `hilbert-space` 加泛函分析一类的节：本站没有，见第 4.3 节第 1 条。
- `tunneling` 加电磁学 `fresnel-equations`：不加，受抑全反射只在思考题里带链接用。

### 2.6 试算

`node t2.mjs`（改完全部的图）：层级变 53 节，另有新建 2 节，已写的只有 `physics.optics.lasers`（36→37）；多余前置 0→0。量子力学这一批的层级见第 1 节的表。后面的节：`generalized-uncertainty` 31→32、`momentum-space` 31→32、`time-evolution` 32→33、`angular-momentum` 32→33、`cross-sections` 30→33、`variational-method` 31→33、`wkb-approximation` 30→33、`identical-particles` 35→36、`band-structure` 36→37，其余多为加一层。热学 `density-of-states` 29→30、`blackbody-radiation` 30→31、`debye-model` 31→32、`quantum-statistics` 36→37、`fermi-gas` 37→38、`bose-einstein-condensation` 37→38；群表示论 `su2-representations` 33→34 等 5 节加一层。

单条的代价：去掉 `bound-states` 这一层，10 节的层级会降；不建 `scattering-states`、把它并回 `delta-potential`，层级一节不变。

---

## 3. 每节的内容安排

### 3.0 各节共用

**情境归属。** 归别的节的不用，包括拿来当一句话的例子。已写 5 节用过、这一批不再当主情境的：光电管、X 射线、戴维孙-革末、约恩松的电子双缝、热中子波长、盒子里的电子和尘埃、氢的谱线、氘、$\mathrm{He^+}$、电子偶素、$\mu$子氢、弗兰克-赫兹、太阳光谱、电子显微镜。

| 节 | 主情境（开头、例题） | 题目里的情境 |
| --- | --- | --- |
| `wavefunction` | 1989 年外村彰一个一个电子的双缝；氦二聚体 | 关一条缝、玻色-爱因斯坦凝聚的线密度、标记走哪条缝、「上帝掷骰子」 |
| `schrodinger-equation` | 薛定谔 1926；中子镜；液氦表面的电子 | 电子束、电子干涉仪两臂的电势差、会衰变的粒子、相对论方程的失败、电荷云的读法 |
| `momentum-operator` | 超快电子脉冲；原子核里的核子 | 原子干涉仪（铷）、凝聚体的动能、系综、玻恩墓碑上的式子 |
| `stationary-states` | 铯钟；耦合量子阱放出太赫兹波 | 钠的 2.10 eV 和它的寿命、喷泉钟、玻尔-克拉默斯-斯莱特 |
| `uncertainty-wave-packets` | 氢原子为什么有这么大；液氦为什么不结冰 | 电子脉冲的动量散布、核里没有电子、单缝衍射、海森伯显微镜 |
| `infinite-well` | 丁二烯和胡萝卜素的颜色；盒形光阱突然加长 | 金原子链、塔尔博特效应、胡萝卜素变红的极限、墙受的力 |
| `free-particle` | 电子和 $\mathrm{C_{60}}$ 的展宽；放开的铯原子 | 电子枪、铷原子团、洛伦兹 1926 年的信、54 V 电子束有多长 |
| `bound-states` | 中子在重力场里；半导体纳米线 | 电子云的条纹、苯环、$J/\psi$、能量高于势能的束缚态 |
| `parity-and-nodes` | 氨分子的两个最低能级 | 原子链上的亮斑、手性分子、相距一米的两个质子 |
| `three-dimensional-box` | 晒黑的食盐（色心）；拉长的纳米晶体 | 金属小颗粒、$\mathrm{KBr}$ 的色心、加压变色、单轴压力下的谱线 |
| `hilbert-space` | 双量子点里的一个电子；按定态展开 | 盒形光阱、图片压缩、矩阵力学和波动力学是一回事 |
| `delta-potential` | 两个质子共用一个电子；$\mathrm{H^-}$ 离子 | 砷化铟单层、$\mathrm{H_2^+}$ 的激发态和平衡距离 |
| `oscillator-ladder` | 一氧化碳的振动；2011 年冷到基态的铝膜 | 氮分子、$\mathrm{H_2}$ 和 $\mathrm{D_2}$、马利肯 1924 |
| `central-potentials` | 液氦里的电子泡 | 氮原子和硼原子、钠原子团的幻数 |
| `observables` | 圆环上的电子；乙烯的$\pi$键 | 甲醛、环丙烯正离子、无线电的复数读数、海森伯 1925 |
| `finite-well` | 砷化镓量子阱；氘核 | 红外探测器的阱宽、量子点的颜色 |
| `scattering-states` | 中子在镍镜上反射；电子掉进金属 | 超冷中子、杂质、镀层、中子瓶、悬崖上的车 |
| `oscillator-series` | 离子阱里的铍离子；打靶法 | 中间立一道光墙的光阱、有限的计算格子、氯化氢的泛频 |
| `hydrogen-energy-levels` | 砷化镓里的施主；钠和氢对照 | 阿罗什的里德伯原子、$\mu$子素、不闭合的椭圆、星际空间的大原子 |
| `measurement` | 三片偏振片；中微子 | 方解石、量子芝诺、不可克隆和 BB84、$\mathrm{C_{70}}$ 的退相干 |
| `tunneling` | 扫描隧道显微镜；闪存和栅氧化层 | 冉绍尔效应、测逸出功、场发射、受抑全反射 |
| `hydrogen-wavefunctions` | 氢的 1s；2s 和 2p | 21 厘米谱线、质子里的电子、铍-7 的半衰期、2013 年拍到的氢 |

氦在四节里出现，各是各的事：`wavefunction` 是两个氦原子的距离，`schrodinger-equation` 是液面外的电子，`uncertainty-wave-packets` 是液氦不结冰，`central-potentials` 是泡里的电子。

**一般结论归哪一节**（别处只引，不重证）：

| 结论 | 归哪一节 |
| --- | --- |
| 总概率守恒、概率流、两列平面波的概率流 | `schrodinger-equation` |
| 实的波函数$\expval p=0$；$\expval K=\frac{\hbar^2}{2m}\int\lvert\psi'\rvert^2\dd x$ | `momentum-operator` |
| 能量实、能量确定、定态的概率密度不变、不同能量的定态正交、一般解的叠加 | `stationary-states` |
| 衔接条件、$E>V_{\min}$、不简并、可取实函数、宇称、节点数 | `bound-states` |
| $\delta$势处导数的跳变 | `delta-potential` |
| 平面波不能归一化；散射态是波包的理想化 | `free-particle`（`scattering-states` 回指） |
| 厄米算符的本征值、正交、完备（一般的说法） | `observables` |
| $\lvert c_n\rvert^2$是测得$E_n$的概率 | `measurement`。在它以前只叫展开系数，写「以后会看到它是概率」 |

**选择题的字母。** 每节的第 2 题是多选题，正确选项如下，21 节合起来 A、B、C、D、E 各 10 次；已写 5 节合起来各 2 次，全领域正好各 12 次。

| 节 | 正确 | 节 | 正确 | 节 | 正确 |
| --- | --- | --- | --- | --- | --- |
| `wavefunction` | B、D | `free-particle` | A、D | `central-potentials` | A、E |
| `schrodinger-equation` | A、C、E | `delta-potential` | C、E | `hydrogen-energy-levels` | A、C、D |
| `momentum-operator` | B、E | `scattering-states` | A、B、D | `hydrogen-wavefunctions` | B、C |
| `stationary-states` | A、D | `finite-well` | C、D | `hilbert-space` | A、D、E |
| `infinite-well` | C、D、E | `oscillator-ladder` | B、E | `observables` | B、C |
| `bound-states` | A、B | `oscillator-series` | A、C | `measurement` | D、E |
| `uncertainty-wave-packets` | B、C、E | `three-dimensional-box` | B、D、E | `tunneling` | A、B、C |

**题目的共同要求。** 数值题没写位数的都是「保留三位有效数字」，配 `tolerance: { rel: 5.0e-3 }`；整数题配 `exact: true`。答案用的$\frac{\hbar^2}{2m_{\mathrm e}}\approx0.038\,100\,\mathrm{eV\cdot nm^2}$可以写进题干当已知，省得读者换单位。

---

### 3.1 `wavefunction` 波函数与概率诠释

- 这一节要回答的问题（建议）：1989 年，外村彰（Akira Tonomura）让电子一个一个地穿过双棱镜装置，每个电子只在屏上留下一个亮点。亮点看上去东一个西一个，攒到几万个，却排成了明暗相间的条纹。每次只有一个电子，它和谁干涉？
- 讲解主线：
  1. 例子先行：一个亮点说明电子是整个到达的；条纹说明亮点落在哪里有规律。能预言的不是「这一个落在哪里」，是「落在各处的概率」。接住 `matter-waves:53` 的「强度按合振幅的平方算，为什么能这样算」和它的误区 1「物质波描述的是什么」。
  2. 定义（`def-wave-function`）：一维里一个粒子在时刻$t$的状态由取复数值的函数$\psi(x,t)$描述，叫波函数。为什么取复数值：叠加时要有相位（链上 `phasors#thm-phasor-sum`），为什么非复数不可留给 `schrodinger-equation`。
  3. 定义（`def-born-rule`，玻恩规则，1926 年）：测量位置，粒子落在$a\le x\le b$里的概率是$\int_a^b\lvert\psi(x,t)\rvert^2\dd x$，$\lvert\psi\rvert^2$是概率论里的概率密度（`continuous-distributions#def-continuous-random-variable`）。读法；边界情况：落在一个点上的概率是 0（同节 `#thm-density` (2)），$\lvert\psi\rvert^2$可以大于 1。旁白：玻恩（Max Born）论文正文写的是正比于振幅，校样时加的脚注才改成平方。
  4. 定义（`def-normalization`，归一化）：$\int_{-\infty}^{+\infty}\lvert\psi\rvert^2\dd x=1$，对应`#thm-density` (1)。乘常数能归一化的叫可归一化的（平方可积，square-integrable）。反例：常数函数、$e^{ikx}$不行，它们怎么用留给 `free-particle`。
  5. 常数相位：$e^{i\alpha}\psi$和$\psi$给出同样的概率，是同一个状态；两项叠加时的相对相位却改变概率。写出$\lvert\psi_1+\psi_2\rvert^2=\lvert\psi_1\rvert^2+\lvert\psi_2\rvert^2+2\Re(\psi_1^*\psi_2)$，第三项就是条纹。
  6. 单位：一维的$\psi$以$\mathrm m^{-1/2}$为单位。
- 例题：
  - 例 1（电子双缝）：屏中央附近两条缝来的波一样强，$\lvert\psi\rvert^2\propto1+\cos\delta$，$\delta$是相位差。求电子落在亮纹「半高以上」那一半宽度（$\lvert\delta\rvert\le\frac\pi2$）里的概率。答案$\frac12+\frac1\pi\approx0.818$。白话：一半的宽度收走了八成多的电子。条纹间距引 `two-beam-interference#thm-young`。
  - 例 2（氦二聚体）：两个氦原子结合得极松，它们之间的距离$r$的波函数近似是$Ae^{-r/L}$（$r\ge0$），$L\approx10.4\,\mathrm{nm}$。归一化，再求相距超过$0.7\,\mathrm{nm}$（这里的吸引已经只有最强处的约百分之一）的概率。$A=\sqrt{2/L}\approx0.439\,\mathrm{nm^{-1/2}}$，概率$e^{-1.4/10.4}\approx0.874$。写明这是只看远处的近似，三维里「距离的波函数」要怎样折算见以后的中心势一节。不说「经典上到不了」，那是 `finite-well` 的话。
- 几何图像：`function-plot`，$\lvert\psi_1+\psi_2\rvert^2$随位置变化，滑块是两缝强弱之比和相对相位；另配一张 SVG，四格画 10、200、几千、几万个亮点怎样积成条纹（点用固定的随机数生成，图注写明是模拟的示意，不是照片）。
- 术语：进表 `wave-function`、`born-rule`、`normalization`。「平方可积」只加锚点放在`def-normalization`那一段；`hilbert-space` 再用，起名处就在这里，两节都用所以进表：`square-integrable`。
- 题目草案：
  1. 易：$\psi=Cx$（$0\le x\le2\,\mathrm{nm}$，别处 0），求$C$，以$\mathrm{nm^{-3/2}}$为单位。$\sqrt{3/8}\approx0.612$。
  2. 易，多选，选 B、D：A「$\lvert\psi(x)\rvert^2$是粒子在$x$处的概率，所以不超过 1」；B「$\psi$换成$e^{i\pi/3}\psi$，落在任何区间里的概率都不变」；C「$\psi$归一化时，处处$\lvert\psi\rvert\le1$（以$\mathrm{nm^{-1/2}}$为单位）」；D「在某一点$\psi_1=-\psi_2$，状态正比于$\psi_1+\psi_2$时，这一点的概率密度是 0」；E「$\lvert\psi\rvert^2$铺开 1 mm，所以一个电子在屏上的亮点也有 1 mm 大」。
  3. 中（情境）：双缝实验，只开甲缝，屏上某处每秒到 100 个电子，只开乙缝到 64 个。两缝都开时，附近各处每秒最多、最少各到几个？$[324,4]$，`exact`。解答点出：相加只有 164。
  4. 中（情境）：拉长的钠原子凝聚体，沿长轴的原子线密度正比于$\bigl(1-\frac{x^2}{b^2}\bigr)^2$（$\lvert x\rvert\le b$，托马斯-费米近似）。任取一个原子，落在中间一半（$\lvert x\rvert\le\frac b2$）的概率。$\frac{203}{256}\approx0.793$。
  5. 难：$\psi_1$、$\psi_2$的相对相位$\alpha$每次随机、均匀取值，证明多次重复以后的分布是$\lvert\psi_1\rvert^2+\lvert\psi_2\rvert^2$；再证明相位固定时，条纹把概率挪了位置，一个条纹间距里的总量不变。
  6. 难：$\psi=A(x^2+b^2)^{-s/2}$。证明当且仅当$s>\frac12$时可归一化；$s$多大时$\int\lvert x\rvert\lvert\psi\rvert^2\dd x$也收敛（$s>1$）？说明「能归一化」和「平均位置存在」是两回事。
  7. 思考（情境）：在缝边放一个能记下电子走哪条缝的东西，条纹就消失，哪怕没有人去看记录。为什么「能分辨」以后该把概率相加、不是把波函数相加？电子和气体分子碰一下算不算记录？
  8. 思考（情境）：爱因斯坦不喜欢「上帝掷骰子」。设想每个电子其实都老老实实走其中一条缝，概率只是因为我们不知道是哪一条。这个想法预言两缝都开时屏上是什么样？实验里「多开一条缝，有的地方到的电子反而变少」排除了什么、没有排除什么？
- 误区候选：「很多电子同时在，互相干涉才有条纹」（一个一个来也有）；「$\psi$是电子的形状」。
- 留给后面：为什么随时间保持归一化（`schrodinger-equation`）；平均位置、动量（`momentum-operator`）；测到以后波函数怎样变（`measurement`），这一节不说「坍缩」。
- 篇幅风险：低。

### 3.2 `schrodinger-equation` 薛定谔方程

- 这一节要回答的问题（建议）：弦上的波有波动方程，电子的波遵守什么方程？方程里为什么非出现$i$不可？波函数一直在变，粒子「在某处」的总概率却必须一直是 1，谁来保证？
- 讲解主线：
  1. 找方程：由德布罗意关系（`matter-waves#def-de-broglie`）$E=\hbar\omega$、$p=\hbar k$，自由粒子要$\hbar\omega=\frac{\hbar^2k^2}{2m}$。$\cos(kx-\omega t)$一次求时间导数变成正弦，凑不平；$e^{i(kx-\omega t)}$可以。这里交代相位的约定：振动与波写$e^{i(\omega t-kx)}$（`harmonic-waves#thm-complex-wave`），量子力学照通行的写法差一个共轭；在那里取实部，这里不取，$\psi$本身就是复的。
  2. 定义（`def-schrodinger-equation`）：$i\hbar\pdv\psi t=-\frac{\hbar^2}{2m}\pdv{^2\psi}{x^2}+V(x,t)\psi$，$V$是势能，取实数值（前面的领域写$U$）。写明：这是量子力学的基本假设，凑出来、由实验检验，不是推导出来的。
  3. 线性（`thm-schrodinger-linear`）：解的复系数线性组合还是解；所以双缝能相加。对时间只有一阶导数，给定$\psi(x,0)$以后的$\psi$就定了（「这里不证」），这和经典力学要给位置和速度不同。
  4. 定义（`def-probability-current`）：$j=\frac\hbar{2mi}\bigl(\psi^*\pdv\psi x-\psi\pdv{\psi^*}x\bigr)=\frac\hbar m\Im\bigl(\psi^*\pdv\psi x\bigr)$，叫概率流；读法：每秒向右流过$x$处的概率。
  5. 定理（`thm-probability-conservation`）：$\rho=\lvert\psi\rvert^2$时$\pdv\rho t+\pdv jx=0$；于是$[a,b]$里的概率的变化率是$j(a,t)-j(b,t)$；$\psi$和$\pdv\psi x$在无穷远处趋于 0 够快时，总概率不变。证明写完：乘积求导、代方程，两个$V\psi$的项因为$V$是实的正好抵消。对区间积分时求导进积分号，链 `parameter-integrals#thm-leibniz-rule`（写明条件：$\pdv\rho t$在闭矩形上连续）。旁白：电磁学里电荷守恒是同一个式子（规矩 C 标电磁学 `continuity-equation`）。
  6. 定理（`thm-two-wave-current`）：$\psi=Ae^{i(kx-\omega t)}+Be^{i(-kx-\omega t)}$的$j=\frac{\hbar k}m\bigl(\lvert A\rvert^2-\lvert B\rvert^2\bigr)$，交叉项没有。单独一列时$j=\rho\frac{\hbar k}m$，像「密度乘速度」。`scattering-states` 全靠它。
  7. 边界情况：$\psi$是实函数时$j$处处是 0。
- 例题：
  - 例 1（中子镜）：中子束垂直射到镜面上，反射波的振幅是入射波的 0.995 倍，每次反射损失多少中子？$1-0.995^2\approx0.997\%$，约$1.0\%$。白话：振幅只差千分之五，损失就有百分之一。
  - 例 2（液氦表面的电子）：液氦表面外$x>0$处一个电子的波函数是$Axe^{-x/b}e^{-iEt/\hbar}$，$b\approx7.6\,\mathrm{nm}$，液面处$\psi=0$。势能$V$在远处趋于 0，求$V$和$E$。代方程得$V=-\frac{\hbar^2}{m_{\mathrm e}bx}$，$E=-\frac{\hbar^2}{2m_{\mathrm e}b^2}\approx-0.66\,\mathrm{meV}$。白话：这是电子和自己在液氦里的「镜像」相吸，吸得很弱。实测能级约$-0.65\,\mathrm{meV}$（写稿时核）。
- 几何图像：`function-plot`，画$\Re\psi$、$\Im\psi$、$\lvert\psi\rvert$三条曲线，$\psi=e^{i(kx-\omega t)}+be^{i(-kx-\omega t)}$，滑块$t$、$b$：实部虚部在动，$\lvert\psi\rvert$在$b=0$时一动不动。
- 术语：进表 `schrodinger-equation`、`probability-current`。
- 题目草案：
  1. 易（情境）：动能 100 eV 的电子束，每毫米平均有 2.0 个电子。每秒有多少个电子通过一个截面？以$10^{10}\,\mathrm{s^{-1}}$为单位。1.19。
  2. 易，多选，选 A、C、E：A「$\psi_1$、$\psi_2$是同一个方程的解，$3\psi_1-2i\psi_2$也是」；B「$\psi$是解，它的实部也是解」；C「$V$取实数值，$\psi$在$t=0$时归一化，以后也归一化」；D「某处的概率流是 0，这一处的概率密度就是 0」；E「某时刻$j(a)>j(b)$（$a<b$），$[a,b]$里的概率这时在增加」。B 的解答写清：$V$实时，实部是解当且仅当它不随时间变、并满足$-\frac{\hbar^2}{2m}\psi''+V\psi=0$。题干注明 B 指「不恒为零的$\psi$、一般情形」。
  3. 中（情境）：电子干涉仪一条臂上的电势比另一条高$1.0\,\mu\mathrm V$，电子在里面待$1.0\,\mathrm{ns}$，别的都一样。两臂的波函数的相位差多少弧度？1.52。用到：$V$加常数$V_0$，$\psi$多一个因子$e^{-iV_0t/\hbar}$（题里先证或验证这一句）。
  4. 中：动能 100 eV 和 121 eV 的两列同向平面波一样强地叠加，$\lvert\psi\rvert^2$的花样以多大的速度前进？以$10^6\,\mathrm{m/s}$为单位。6.23，正是两个速度的平均。
  5. 难（情境）：不稳定的粒子会衰变。在方程里把势能换成$V-\frac{i\Gamma}2$（$\Gamma>0$是常数），证明总概率按$e^{-\Gamma t/\hbar}$减少，求平均寿命。原来的证明哪一步不成立了？
  6. 难：$\psi(x,t)$满足自由粒子的方程，证明$\psi(x-vt,t)\,e^{i(mvx-\frac12mv^2t)/\hbar}$也满足。为什么换参考系时波函数要多出一个相位，光换位置不行？
  7. 思考（情境）：薛定谔 1925 年底先写的是合相对论的方程，对时间求两次导数，用到氢原子和实验的精细结构对不上，搁下了。设方程是$\psi_{tt}=c^2\psi_{xx}-\frac{m^2c^4}{\hbar^2}\psi$，$\int\lvert\psi\rvert^2\dd x$还守恒吗？只给$\psi(x,0)$够不够定下以后？
  8. 思考（情境）：薛定谔起初把$e\lvert\psi\rvert^2$读成真的铺开的电荷。什么现象和这种读法对不上？概率守恒的式子在两种读法里各说什么？
- 误区候选：「薛定谔方程是由德布罗意关系推导出来的」；「$V$加一个常数，物理就变了」。
- 篇幅风险：低。开头的历史（德拜说「有波就该有波动方程」）是布洛赫多年后的回忆，写就写明是回忆。

### 3.3 `momentum-operator` 期望值与动量算符

- 这一节要回答的问题（建议）：波函数里只有位置的概率，没有轨道，也就没有「每一刻的速度」。那电子跑多快、动量多大，从哪里读出来？
- 讲解主线：
  1. 定义（`def-expectation-value`）：$\expval x=\int x\lvert\psi\rvert^2\dd x$，就是概率论的期望（`continuous-distributions#def-continuous-expectation`），条件是$\int\lvert x\rvert\lvert\psi\rvert^2\dd x$收敛。读法：备好许多个同样状态的粒子，各测一次，取平均；不是对同一个粒子反复测。$\expval{f(x)}=\int f\lvert\psi\rvert^2\dd x$同一处有。
  2. 定理（`thm-mean-velocity`）：$\dv{\expval x}t=\frac1m\int\psi^*\bigl(-i\hbar\pdv{}x\bigr)\psi\,\dd x$。证明：由 `schrodinger-equation#thm-probability-conservation`，$\int x\pdv\rho t\dd x=-\int x\pdv jx\dd x=\int j\,\dd x$（分部积分 `integration-by-parts#thm-parts-definite`），再把$j$里的一半分部积分一次。边界项为零的条件写明。
  3. 定义（`def-operator`，算符：把函数变成函数的线性的操作）；定义（`def-momentum-operator`）：$\hat p=-i\hbar\pdv{}x$，$\expval p=\int\psi^*\hat p\psi\,\dd x$。为什么这样定义：一是要$\expval p=m\dv{\expval x}t$，二是平面波$\hat pe^{ikx}=\hbar ke^{ikx}$，就是德布罗意关系$p=\frac h\lambda$。
  4. 约定（`def-quantization-rule`）：经典的$Q(x,p)$换成$\hat Q=Q(\hat x,\hat p)$，$\expval Q=\int\psi^*\hat Q\psi\,\dd x$。动能$\hat K=-\frac{\hbar^2}{2m}\pdv{^2}{x^2}$。本领域动能写$K$（和前五节一致），$T$留给透射系数。
  5. 定理（`thm-real-wave-momentum`）：$\expval p$是实数；$\psi$取实数值时$\expval p=0$；$\expval K=\frac{\hbar^2}{2m}\int\lvert\psi'\rvert^2\dd x>0$。
  6. 定义（`def-commutator`）：$\comm{\hat A}{\hat B}=\hat A\hat B-\hat B\hat A$；$\comm{\hat x}{\hat p}=i\hbar$，验算两行。边界情况：和自己对易；$x^2p^2$这类换法不唯一，要另作规定。旁白：和泊松括号的关系（规矩 C，分析力学 `poisson-brackets` 第 7 题）。
- 例题：
  - 例 1（超快电子脉冲）：动能约 100 eV 的电子脉冲，$\psi=f(x)e^{ik_0x}$，$f$是实的包络，长 100 nm，$f=\sqrt{\frac2a}\sin\frac{\pi x}a$。求$\expval p$、$\expval K$。$\expval p=\hbar k_0\approx5.40\times10^{-24}\,\mathrm{kg\cdot m/s}$；$\expval K=\frac{\hbar^2k_0^2}{2m_{\mathrm e}}+\frac{\hbar^2\pi^2}{2m_{\mathrm e}a^2}$，后一项只有$3.8\times10^{-5}\,\mathrm{eV}$。白话：包络只给动能添了一点点。
  - 例 2（核里的核子）：把质量约$1.67\times10^{-27}\,\mathrm{kg}$的核子关在宽 10 fm 的一维范围里，用三角形的$\psi$（中点最高、两端为 0）估动能。$\expval K=\frac{6\hbar^2}{ma^2}\approx2.5\,\mathrm{MeV}$（$\frac{\hbar^2}m\approx41.5\,\mathrm{MeV\,fm^2}$）。白话：核里的动能天然是 MeV 的量级。要点：用$\int\lvert\psi'\rvert^2$算，不能用$-\int\psi\psi''$逐段算，那样会漏掉尖角，得 0。
- 几何图像：`function-plot`，两条曲线$f(x)\cos k_0x$和包络$f$，滑块$k_0$；SVG 一张：$\hat x$、$\hat p$先后次序不同，作用在$xe^{-x^2}$一类函数上得到两条不同的曲线。只画一张也行，优先前者。
- 术语：进表 `expectation-value`、`operator`、`momentum-operator`、`commutator`、`de-broglie-relations`（`definedIn` `matter-waves#def-de-broglie`，见第 4.4 节）。
- 题目草案：
  1. 易：$\psi=\sqrt{\frac3{a^3}}(a-x)$（$0\le x\le a$），$a=2.0\,\mathrm{nm}$，求$\expval x$（nm）。0.500。
  2. 易，多选，选 B、E：A「$\expval x$是最容易找到粒子的位置」；B「可归一化的$\psi$取实数值时$\expval p=0$」；C「$\expval p=0$，所以$\expval K=0$」；D「$\hat x\hat p\psi$和$\hat p\hat x\psi$总相等」；E「$\psi$换成$e^{ik_0x}\psi$，$\expval x$不变，$\expval p$增加$\hbar k_0$」。
  3. 中（情境）：原子干涉仪用激光把铷原子（87 号同位素，$86.9\,\mathrm u$）变成动量为 0 和$2\hbar k$的两部分的叠加，$k$是波长 780.2 nm 的光的波数，两部分的$\int\lvert\psi\rvert^2$各是 0.70、0.30，两部分的交叉项积分为 0。求原子的平均速度，以 mm/s 为单位。3.53。
  4. 中（情境）：凝聚体里一个铷原子的$\psi\propto1-\frac{x^2}{b^2}$，$b=20\,\mu\mathrm m$，求$\expval K$折合多少纳开（除以$\kB$）。$\expval K=\frac{5\hbar^2}{4mb^2}$，0.0174 nK。
  5. 难：证明$\expval p$是实数；证明$\expval{p^2}\ge0$；证明$\psi$乘$e^{ik_0x}$，$\expval{p^2}$增加$2\hbar k_0\expval p+\hbar^2k_0^2$。
  6. 难：证明$\comm{f(\hat x)}{\hat p}=i\hbar f'(\hat x)$、$\comm{\hat x}{\hat p^2}=2i\hbar\hat p$；由此说明$\hat x\hat p$的「期望值」一般不是实数，$\frac12(\hat x\hat p+\hat p\hat x)$的是。
  7. 思考（情境）：离子阱里只有一个离子，相机却拍出一团光斑。光斑是曝光时几千次散射攒出来的。这和「$\expval x$是对许多个同样状态的粒子取平均」矛盾吗？每次散射以后状态还是原来的吗？（不用「坍缩」这个词，只要求说清要重新准备状态。）
  8. 思考（情境）：玻恩的墓碑上刻着$pq-qp=\frac h{2\pi i}$，这是 1925 年他从海森伯的表格里认出的。有没有两个$n$阶矩阵满足它？（取迹，左边是 0。）这说明位置和动量的「矩阵」必须怎样？
- 误区候选：「$\hat p\psi$就是测了一次动量」；「动量的期望值是质点此刻的动量」。
- 篇幅风险：中（55）。退路：第 4 步的次序问题只留一句。

### 3.4 `stationary-states` 定态

- 这一节要回答的问题（建议）：玻尔只好假定「处在定态的原子不辐射」。可一个状态如果什么都不变，它的波函数是不是也不动？薛定谔方程里又怎样冒出一个个分立的能量？
- 讲解主线：
  1. 分离变量（接 `separation-of-variables:58`、`:105`）：$V$不随时间变时设$\Psi=\psi(x)f(t)$，$i\hbar\frac{f'}f=\frac{-\frac{\hbar^2}{2m}\psi''+V\psi}\psi$，两边等于常数$E$，$f=e^{-iEt/\hbar}$。对照热方程：那里是$e^{-D\lambda t}$，衰减；这里是转圈，不衰减。这一节起含时的写$\Psi(x,t)$，只含$x$的写$\psi(x)$。
  2. 定义（`def-hamiltonian-operator`）：$\hat H=\frac{\hat p^2}{2m}+V=-\frac{\hbar^2}{2m}\dv{^2}{x^2}+V$，对应总能量。定义（`def-stationary-schrodinger`）：$\hat H\psi=E\psi$，定态薛定谔方程。定义（`def-stationary-state`）：$\Psi=\psi(x)e^{-iEt/\hbar}$的状态叫定态。为什么沿用玻尔的名字：能量确定、什么都不随时间变；边界情况：$\Psi$本身在转相位，变的只是不影响概率的那个因子。
  3. 定理（`thm-stationary`）：归一化的定态，(1)$E$是实数，$\expval H=E$，能量的标准差是 0；(2)$\lvert\Psi\rvert^2$和一切不含时间的$\hat Q$的期望值都不随时间变；(3)$\expval p=0$（由$m\dv{\expval x}t$）。证明短，写完。标准差$\sigma_H=\sqrt{\expval{H^2}-\expval H^2}$，说一句它是期望值意义上的（`variance#thm-variance-formula` 的样子），「测出来一定是$E$」由 `observables`、`measurement` 说清。
  4. 定理（`thm-stationary-orthogonal`）：$E_m\ne E_n$的两个归一化定态，$\int\psi_m^*\psi_n\dd x=0$。证明：分部积分两次，边界项为零。
  5. 定理（`thm-general-solution`）：$\Psi(x,0)=\sum_nc_n\psi_n$时，$\Psi(x,t)=\sum_nc_n\psi_ne^{-iE_nt/\hbar}$；$c_n=\int\psi_n^*\Psi(x,0)\dd x$，$\sum\lvert c_n\rvert^2=1$，$\expval H=\sum\lvert c_n\rvert^2E_n$，不随时间变。哪些初始状态能这样展开：有限个是对的；无穷多个要逐个问题说，`infinite-well` 由傅里叶级数保证，一般情形「这里不证」；连续谱的见 `free-particle`。
  6. 两个定态的叠加：$\lvert\Psi\rvert^2$里的交叉项以角频率$\frac{\lvert E_2-E_1\rvert}\hbar$振荡，频率正是频率条件里的$\frac{E_2-E_1}h$。定态不变，跃迁的频率从叠加里来。为什么真原子会跃迁，见 `hydrogen-energy-levels`。
- 例题：
  - 例 1（铯钟）：1967 年起，秒的定义是铯原子两个能级之间跃迁的辐射的 9 192 631 770 个周期。两个能级差多少 eV？叠加态的相对相位一秒转多少圈？$3.80\times10^{-5}\,\mathrm{eV}$；9 192 631 770 圈。白话：钟的「摆」就是相对相位。
  - 例 2（耦合量子阱）：两个紧挨着的薄层里，一个电子的两个最低定态是$\frac{\psi_L+\psi_R}{\sqrt2}$、$\frac{\psi_L-\psi_R}{\sqrt2}$，$\psi_L$、$\psi_R$是实函数，各自归一化、几乎不重叠，能量差 6.2 meV。开始时电子在左边，多久以后跑到右边，来回的频率多大？$\Psi(0)=\psi_L$，$P_L=\cos^2\frac{\Delta Et}{2\hbar}$；0.33 ps，1.50 THz。1992 年真的测到了这样来回振荡的电荷放出的太赫兹波。
- 几何图像：`function-plot`，$\lvert\Psi\rvert^2$，$\Psi$是两端为零的两个正弦（`separation-of-variables` 的特征函数）的叠加，滑块$t$和混合比例；混合比例到头就是定态，拖时间曲线不动。写明用的是无限深势阱的定态，来历见那一节。
- 术语：进表 `hamiltonian-operator`、`time-independent-schrodinger-equation`；`stationary-state` 挪 `definedIn`（第 6 节第 4 条）；「频率条件」进表（`definedIn` `bohr-model#def-transition`）。
- 题目草案：
  1. 易（情境）：钠原子两个能级差 2.10 eV，处在这两个定态的叠加里，$\lvert\Psi\rvert^2$振荡一次要多少飞秒？1.97。
  2. 易，多选，选 A、D：A「定态的$\lvert\Psi\rvert^2$不随时间变」；B「定态的$\Psi$不随时间变」；C「两个能量不同的定态之和还是定态」；D「$V$处处加上$V_0$，各定态的$E$都加$V_0$，概率密度都不变」；E「两个定态的叠加里$\expval H$随时间振荡」。
  3. 中：$\Psi(x,0)=\frac35\psi_1+\frac{4i}5\psi_2$，$E_1=1.00\,\mathrm{eV}$，$E_2=2.50\,\mathrm{eV}$，求$\expval H$和$\sigma_H$（eV）。$[1.96,0.720]$。
  4. 中（情境）：喷泉式铯钟把原子往上抛，原子一上一下两次穿过微波腔，相隔 0.50 s，这段时间里它处在两个能级的叠加态。杂散磁场使能级差多了$2.0\times10^{-15}\,\mathrm{eV}$，第二次穿过时相对相位比没有磁场时多转多少圈？0.242。白话：$10^{-15}\,\mathrm{eV}$也看得出来，隔得越久越灵敏。
  5. 难（情境）：不预先假定$E$是实数，设$E=E_0-\frac{i\Gamma}2$（$E_0$、$\Gamma$是实数，$\Gamma$的意思和 `schrodinger-equation` 第 5 题一样），由总概率守恒证明$\Gamma=0$。钠原子的 2.10 eV 激发态平均只活 16.2 ns，$\lvert\Psi\rvert^2$里「还没衰变」的部分按指数变小，它严格说是这一节的定态吗？拿$\frac\hbar{\tau}\approx4\times10^{-8}\,\mathrm{eV}$和 2.10 eV 比，说明为什么平时照样把它当定态。
  6. 难：证明定态的概率流$j$和$x$、$t$都无关；归一化的定态$j$处处是 0；由此证明，$\psi$没有零点时它的相位是常数。
  7. 思考（情境）：1924 年，玻尔、克拉默斯、斯莱特提出单个原子跃迁时能量不守恒、只有平均守恒，1925 年博特和盖革的实验否定了它。叠加态里$\expval H$不随时间变，能不能推出「每一次测能量，结果都一样」？能量守恒在这里说的到底是什么？
  8. 思考：弦的简正模和定态都写成「形状乘时间因子」，弦的能量在动能、势能之间来回倒，定态却什么都不变。差别出在时间因子的哪里？要是规定$\Psi$必须是实数，会怎样？
- 误区候选：「定态就是电子静止不动」（`bohr-model#def-stationary-state` 说过「定」的是能量，这里换成：$\expval K>0$）。
- 篇幅风险：中（54）。五条一般性质已经挪给 `bound-states`；写稿时别往回搬。

### 3.5 `uncertainty-wave-packets` 波包与不确定关系

- 这一节要回答的问题（建议）：电子被质子吸引，为什么不干脆落到质子上、让能量低到底？氢原子为什么是$0.05\,\mathrm{nm}$这么大？
- 讲解主线：
  1. 叠加平面波（`def-wave-packet`）：$\psi(x)=\frac1{\sqrt{2\pi}}\int\tilde\psi(k)e^{ikx}\dd k$，$\tilde\psi=\frac{\hat\psi}{\sqrt{2\pi}}$，$\hat\psi$是傅里叶变换（`fourier-transform#def-fourier-transform`、`fourier-inversion#thm-inversion`）。只在有限范围里明显不为零的波函数，量子力学里都叫波包；振动与波的「波包」还要求有快速的振荡（`group-velocity#def-wave-packet`），这里不要求，$k_0=0$的静止波包也算。自己进表。
  2. $\lvert\tilde\psi\rvert^2$是什么：由普朗歇尔定理（`fourier-inversion#thm-plancherel`）它的积分是 1，$\expval{p^2}=\hbar^2\int k^2\lvert\tilde\psi\rvert^2\dd k$（对$\psi'$用普朗歇尔定理，$\psi'$的变换见 `fourier-transform#thm-fourier-derivative`），$\expval p=\hbar\int k\lvert\tilde\psi\rvert^2\dd k$（对$\psi+it\psi'$用，$t$取实数，比较$t$的一次项；系数取实数时一次项两边都是 0，什么也得不到）。所以$\lvert\tilde\psi\rvert^2$像波数的概率密度；「确实是」见以后的动量表象一节，这里只用这两条。
  3. 高斯波包：$\lvert\psi\rvert^2$是$N(x_0,\sigma^2)$（`normal-distribution#def-normal-distribution`），$\tilde\psi$还是高斯函数（`fourier-inversion#thm-gaussian-transform`），$\lvert\tilde\psi\rvert^2$的标准差是$\frac1{2\sigma}$，$\sigma_x\sigma_k=\frac12$。换算一句：`group-velocity`、`fourier-inversion` 量的是$\psi$自己降到$\frac1e$的半宽$w=2\sigma$，乘积是 2；换成$\lvert\psi\rvert^2$的标准差就是$\frac12$。
  4. 定义：$\sigma_x$、$\sigma_p$是标准差。定理（`thm-uncertainty`）：$\sigma_x\sigma_p\ge\frac\hbar2$，等号只在高斯波包（乘$e^{ik_0x}$）取到。证明思路：平移到$\expval x=0$、$\expval p=0$，对每个实数$s$，$\int\lvert x\psi+s\psi'\rvert^2\dd x=\expval{x^2}-s+\frac{s^2}{\hbar^2}\expval{p^2}\ge0$，判别式不大于 0。完整的在第 5 题。两个标准差有一个不存在（无穷大）时算自然成立。
  5. 读法：说的是一个状态里两个分布的宽窄，不是仪器粗，也不是同一个粒子先测位置再测动量的误差。一般两个可观测量的见以后的「一般的不确定关系」。
  6. 估算的用法：$\expval{p^2}\ge\frac{\hbar^2}{4\sigma_x^2}$；数量级上取$p\sim\frac\hbar r$。
- 例题：
  - 例 1（氢原子的大小）：取$p\sim\frac\hbar r$，$E(r)=\frac{\hbar^2}{2m_{\mathrm e}r^2}-\frac{e^2}{4\pi\varepsilon_0r}$，极小在$r=a_0$、$E=-13.6\,\mathrm{eV}$。写明正好对上是因为$p\sim\frac\hbar r$的系数取得巧，能信的是量级。白话：再缩小，动能涨得比势能降得快。
  - 例 2（液氦不结冰）：常压下氦降到绝对零度附近也是液体。设每个原子被邻居挤在各方向标准差$0.05\,\mathrm{nm}$的范围里，动能至少$\frac{3\hbar^2}{8m\sigma^2}$，折合 18 K。液氦里每个原子分到的吸引能约 21 K，减去液体里本来就有的约 14 K 动能，净剩约 7 K 的结合能（拉出一个原子要给的就是它）。关进固体的格子，吸引能差不多，动能至少 18 K，净剩不到 3 K，还不如留在液体里。注意别拿 18 K 直接和 7 K 比：7 K 是已经扣过动能的净值。对照：氖的质量是它的 5 倍，同样的范围只要 3.6 K，吸引又强得多，能结冰。白话：挤紧要多付的动能，吸引补不上。（21 K、14 K 凭记忆，写稿时核。）（范围取$0.05\,\mathrm{nm}$的理由：原子间距约 0.36 nm，硬芯约 0.26 nm。）
- 几何图像：`function-plot`，$\psi$的实部和$\lvert\tilde\psi(k)\rvert^2$画在一起，滑块$\sigma$、$k_0$，一个变窄另一个变宽。
- 术语：进表 `wave-packet`、`uncertainty-principle`。
- 题目草案：
  1. 易：电子的$\sigma_x=0.100\,\mathrm{nm}$，速度的标准差至少多大？以$10^5\,\mathrm{m/s}$为单位。5.79。
  2. 易，多选，选 B、C、E：A「仪器足够好，就能备出$\sigma_x$、$\sigma_p$都任意小的状态」；B「$\sigma_x=0.1\,\mathrm{nm}$的状态，$\sigma_p$可以任意大」；C「可归一化的状态，$\sigma_x$不会是 0」；D「高斯波包乘上$e^{ik_0x}$，$\sigma_x\sigma_p$变大」；E「$\lvert\psi\rvert^2$完全一样的两个状态，$\sigma_p$可以不同」。
  3. 中（情境）：超快电子衍射用的电子脉冲，动能 100 eV，波包是高斯的，$\sigma_x=20\,\mathrm{nm}$。动量的相对散布$\frac{\sigma_p}{p}$，以$10^{-4}$为单位。4.88。
  4. 中（情境）：1932 年以前有人以为原子核里有电子。把电子关在$\sigma_x=3.0\,\mathrm{fm}$里，$c\sigma_p$至少多少 MeV？32.9。$\beta$衰变放出的电子只有几 MeV。
  5. 难：完整证明不等式和取等条件（边界项为零的条件写明；取等时解$\psi'=-\frac xs\psi$，`linear-first-order`）。
  6. 难（情境）：(1) 三角形的$\psi$算$\sigma_x\sigma_p$，得$\sqrt{0.3}\,\hbar\approx0.548\hbar$；(2) 电子刚穿过宽$d$的缝，横向的$\psi$是矩形，$\tilde\psi$像$\frac{\sin(kd/2)}k$，证明$\sigma_p$是无穷大；(3) 实验上缝越窄，屏上的中央亮斑越宽。$\sigma_p$既然是无穷大，这条规律该用什么来量才说得清？
  7. 思考（情境）：1927 年海森伯用伽马射线显微镜讲不确定关系：看清位置就要用短波长的光，光子把电子踢一脚。同一年肯纳德证明了这一节的定理。两种说法说的是同一件事吗？没有人去看的电子，$\sigma_x\sigma_p\ge\frac\hbar2$还成立吗？
  8. 思考：例 1 的论证换成吸引势能$-\frac C{r^2}$、$-\frac C{r^3}$，还能撑住不塌吗？$\frac1r$、$\frac1{r^2}$、$\frac1{r^3}$的分界在哪里？
- 误区候选：「不确定关系是测量把粒子碰歪了」；「$\sigma_x\sigma_p=\frac\hbar2$总成立」。
- 篇幅风险：中（56）。不写时间和能量的不确定关系（留给以后的时间演化、含时微扰），也不讲群速度的推导（`free-particle` 讲）。matter-waves 第 7 题（4）指过来的群速度，在第 1 步链 `group-velocity#def-group-velocity`，写一句「波包前进的速度在自由粒子一节算」。

### 3.6 `infinite-well` 无限深方势阱

- 这一节要回答的问题（建议）：胡萝卜为什么是橙色的？它的色素分子是一条长链，链越长颜色越偏红。一条链的长短，怎么会决定吸收什么颜色的光？
- 讲解主线：
  1. 定义（`def-infinite-well`）：$0<x<a$里$V=0$，外面$V=+\infty$。外面$\psi=0$，$\psi$连续，所以$\psi(0)=\psi(a)=0$；在墙处$\psi'$可以跳。为什么能这样规定：它是很高的墙的极限，见以后的有限深方势阱。`matter-waves` 第 6 题的盒子长写$\ell$，这里写$a$，说一句。
  2. 定理（`thm-infinite-well`）：$E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}$，$\psi_n=\sqrt{\frac2a}\sin\frac{n\pi x}a$，$n=1,2,\dots$，没有别的。解法就是 `separation-of-variables#def-eigen` 前面那三种情形，只回指；归一化算一行。接 `matter-waves` 第 6 题「能量和这里的一样」。
  3. 读结果：$E_1\ne0$（$n=0$恒为零，不算），链 `uncertainty-wave-packets` 只能当旁白（不在链上）；用$\expval K>0$（`momentum-operator#thm-real-wave-momentum`）说；间隔越往上越大；$n$很大时$\lvert\psi_n\rvert^2$起伏很密，平均起来是均匀的（第 5 题）。
  4. 正交（`fourier-series#thm-orthogonality`，周期换成$2a$，奇延拓）和展开。定理（`thm-well-expansion`）：$\Psi(x,0)$在$[0,a]$上连续、分段光滑，两端为 0，$c_n=\sqrt{\frac2a}\int_0^a\sin\frac{n\pi x}a\,\Psi(x,0)\dd x$，则$\Psi(x,t)=\sum c_n\psi_ne^{-iE_nt/\hbar}$，$\sum\lvert c_n\rvert^2=1$。出处：`fourier-convergence#thm-fourier-uniform`、`parseval#thm-parseval-continuous`，实部虚部分别用。边界情况：$\Psi(x,0)$有跳跃时等式照样成立（`parseval` 那一节说过对每个可积函数都成立）；级数能不能逐项求导不管，照第 4.3 节第 1 条说一句。
- 例题：
  - 例 1（丁二烯）：丁二烯分子$\mathrm{C_4H_6}$有 4 个能沿整条碳链跑动的电子，把链当作长$0.578\,\mathrm{nm}$的势阱。每个能级至多放两个电子（泡利不相容原理，见以后的全同粒子一节，这里当已知），它吸收的最长波长是多少？$E_3-E_2=5E_1$，$\lambda=\frac{8m_{\mathrm e}ca^2}{5h}\approx220\,\mathrm{nm}$，实测约 217 nm。白话：对得这么准有运气，能信的是「链长了，波长就长」。
  - 例 2（盒形光阱突然加长）：原子处在长$a$的阱的基态，右墙突然挪到$2a$，波函数来不及变。求新阱里$c_1$、$c_2$的模平方。$\frac{32}{9\pi^2}\approx0.360$、$\frac12$；其余共约 0.140。白话：最大的一份不在新基态上。
- 几何图像：SVG 画前四个定态，抬到各自的能量高度上，左边标$\psi$，右边标$\lvert\psi\rvert^2$；`function-plot` 画例 2 或等量叠加的$\lvert\Psi\rvert^2$，滑块$t$。
- 术语：进表 `infinite-square-well`。
- 题目草案：
  1. 易（情境）：2002 年有人用显微镜的针尖把二十来个金原子在镍铝合金表面排成一列，电子沿着原子链跑，像关在一维势阱里。取链长 5.8 nm，电子的有效质量$0.50m_{\mathrm e}$，$E_2-E_1$是多少 meV？67.1。
  2. 易，多选，选 C、D、E：A「阱宽加倍，各能级之差都变成一半」；B「$n=2$的状态里，在正中间找到粒子最容易」；C「相邻能级之差里最小的是$E_2-E_1$」；D「同一个阱里，电子换成质子，每个能级都按质量之比缩小」；E「$n=3$的状态，粒子在中间三分之一里的概率正好是$\frac13$」。
  3. 中：基态的粒子在中间三分之一里的概率。$\frac13+\frac{\sqrt3}{2\pi}\approx0.609$。
  4. 中：$\Psi(x,0)=Ax(a-x)$，求$\frac{\expval H}{E_1}$，保留四位有效数字。$\frac{10}{\pi^2}\approx1.013$，`rel: 5e-4`。解答顺带说$\lvert c_1\rvert^2=\frac{960}{\pi^6}\approx0.9986$。
  5. 难：求$\psi_n$的$\expval x$、$\sigma_x$，证明$n\to\infty$时趋于均匀分布的$\frac a{\sqrt{12}}$（`continuous-distributions#thm-uniform-moments`）；经典的粒子在盒子里匀速来回，任一时刻去看，也是均匀分布。
  6. 难（情境）：证明任何状态过$\tau=\frac{4ma^2}{\pi\hbar}$都回到原样，过$\frac\tau2$变成左右翻转的样子（差一个负号）。1836 年塔尔博特发现，光照光栅，后面隔一定的距离会重新出现光栅的像。那里各级光多出的相位正比于级次的平方，和这里的哪个量一样？
  7. 思考（情境）：$\beta$-胡萝卜素有 22 个这样的电子，照例 1 的模型，$\lambda$大致正比于链长。可实际上链越长，吸收波长增加得越慢，最后趋于一个极限。模型漏了什么？（单键、双键长短不一，势不是平的。）
  8. 思考（情境）：墙慢慢往里推，能级都升高，说明粒子在推墙。由$F=-\dv{E_n}a$求墙受的力，和经典的粒子来回撞墙的平均力比一比。温度为零的一团粒子，也会有压强吗？
- 误区候选：「$\psi_n$的零点处永远没有粒子，粒子怎么从这一边到那一边？」（没有轨道可言）。
- 留给后面：$\lvert c_n\rvert^2$的概率意义；墙不是无限高时（`finite-well`）；三维（`three-dimensional-box`）。
- 篇幅风险：中。

### 3.7 `free-particle` 自由粒子

- 这一节要回答的问题（建议）：太空里一个电子，不受任何力。把它放在 1 nm 的范围里，松手，一纳秒以后它散开到几十微米。没有力推它，它为什么自己散开？同样从 1 nm 的范围松手，一粒 1 毫克的沙子过一百年也几乎不散，为什么？（$\frac{2m\sigma_0^2}\hbar\approx600$年，一百年只宽 1.4%。不能写「尘埃」：$10^{-15}\,\mathrm{kg}$的尘埃$\sigma_0=1\,\mathrm{nm}$时 19 秒就宽了四成。）
- 讲解主线：
  1. $V=0$的定态：$\psi_k=Ae^{ikx}$，$E=\frac{\hbar^2k^2}{2m}$，$k$可正可负，取一切实数。它不能归一化：自由粒子没有能量完全确定的状态。平面波怎么用：一是叠加成波包，二是当作很长的波包的近似（束流）。全领域的统一说法写在这里（第 4.3 节第 1 条）。
  2. 定理（`thm-free-solution`）：$\Psi(x,t)=\frac1{\sqrt{2\pi}}\int\tilde\psi(k)e^{i(kx-\hbar k^2t/2m)}\dd k$，$\tilde\psi$由$\Psi(x,0)$的傅里叶变换得到。和`stationary-states#thm-general-solution`对照：求和换成积分，$c_n$换成$\tilde\psi(k)$。积分号下求导的条件链 `parameter-integrals#thm-leibniz-improper`。
  3. 两个速度：$\omega=\frac{\hbar k^2}{2m}$，相速度$\frac{\hbar k}{2m}$，群速度$\frac{\hbar k}m$（`group-velocity#def-group-velocity`），后者才是经典的速度$\frac pm$；matter-waves 第 7 题问过，只回指。这里相位写$e^{i(kx-\omega t)}$，和那一节差一个共轭，群速度的式子一样。
  4. 定理（`thm-gaussian-spreading`）：高斯波包的$\lvert\Psi\rvert^2$始终是正态分布，中心$x_0+\frac{\hbar k_0}mt$，标准差$\sigma(t)=\sigma_0\sqrt{1+\bigl(\frac{\hbar t}{2m\sigma_0^2}\bigr)^2}$。证明思路：指数里配方，和 `group-velocity` 第 5 题一样，把$w=2\sigma_0$、$\omega''=\frac\hbar m$代进那里的$w(t)$就是；完整的在第 5 题。
  5. 为什么散开：$\lvert\tilde\psi\rvert^2$不随时间变，动量的散布$\sigma_p=\frac\hbar{2\sigma_0}$一直在；时间长了$\sigma(t)\approx\frac{\sigma_p}mt$，就是「快的跑前面，慢的落后面」。挤得越窄，散得越快。$\expval K$不变，没有力做功。
  6. 边界情况：散开不等于粒子变大，每次测到的仍是整个粒子；有的波包先变窄再变宽（第 6 题）。
- 例题：
  - 例 1（电子和$\mathrm{C_{60}}$）：$\sigma_0=1\,\mathrm{nm}$。电子的展宽时间$\frac{2m\sigma_0^2}\hbar\approx1.7\times10^{-14}\,\mathrm s$，1 ns 后$\sigma\approx58\,\mu\mathrm m$；$\mathrm{C_{60}}$（720 u）是$2.3\times10^{-8}\,\mathrm s$，1 ns 后几乎没变。1999 年维也纳的实验正是靠$\mathrm{C_{60}}$在飞行中展宽到盖过好几条光栅缝，才看到干涉。
  - 例 2（放开的铯原子）：铯原子（132.9 u）的高斯波包$\sigma_0=1.0\,\mu\mathrm m$，关掉囚禁它的光，100 ms 后多宽？速度散布$0.24\,\mathrm{mm/s}$，$\sigma\approx23.9\,\mu\mathrm m$。白话：想让它散得慢，得先让它散得宽一些再放。
- 几何图像：`function-plot`，$\Re\Psi$和$\lvert\Psi\rvert$，滑块$t$（无量纲单位$\hbar=m=\sigma_0=1$，用实部公式写成实函数）；说明里指出前面的波纹密、后面的疏。
- 术语：不进表。「平面波」用振动与波的（链上 `waves-in-3d#def-wavefront`），只括注英文。
- 题目草案：
  1. 易：电子的$\sigma_0=0.100\,\mathrm{nm}$，标准差加倍要多少飞秒？0.299。
  2. 易，多选，选 A、D：A「自由粒子的$\lvert\tilde\psi(k)\rvert^2$不随时间变」；B「$e^{ikx}$前面取$\frac1{\sqrt{2\pi}}$，它就归一化了」；C「波包展宽，是因为粒子各部分互相排斥」；D「同一种粒子的两个高斯波包，开始时窄的那个，时间足够长以后反而宽」；E「$\sigma_0$相同时，质量大的展宽得快」。
  3. 中（情境）：电子枪放出动能 100 eV 的电子，波包$\sigma_0=5.0\,\mathrm{nm}$，沿飞行方向走 1.0 cm 以后标准差多少$\mu\mathrm m$？19.5。
  4. 中（情境）：铷原子（86.9 u）放开 20 ms 后，拍到的分布标准差是$12.0\,\mu\mathrm m$，远大于开始时。把每个原子看成高斯波包，求$\sigma_0$（$\mu\mathrm m$），用$t$很大的近似。0.609。解答写明是设想的理想情形：原子团的热运动也会让它散开。
  5. 难：完整推出$\sigma(t)$（复数的高斯积分：`group-velocity` 第 5 题（2）当已知）。
  6. 难：不限高斯。由薛定谔方程证明$\dv{^2}{t^2}\sigma_x^2=\frac{2\sigma_p^2}{m^2}$，所以$\sigma_x^2$是$t$的二次函数。由此说明：任何波包最后都变宽；高斯型的初始状态以外，有的先变窄。
  7. 思考（情境）：1926 年薛定谔想把电子就看成一个小波包，洛伦兹写信指出波包会散开。用例 1 的数替洛伦兹算一算。谐振子里有不散开的波包（薛定谔当时找到的），这救得了他的想法吗？
  8. 思考（情境）：$54\,\mathrm V$加速的电子束常写成一列平面波，可平面波铺满全空间。要让衍射图样看得清，波包至少要多长？「动量确定的电子束」到底是什么意思？
- 误区候选：「波包散开以后，电子变大了」；「群速度、相速度哪个大于光速就违反相对论」不写（matter-waves 第 7 题讲过）。
- 篇幅风险：低。

### 3.8 `bound-states` 束缚态的一般性质（新建）

- 这一节要回答的问题（建议）：氨分子里，氮原子可以在三个氢原子的这一侧，也可以在那一侧，两侧完全一样。它最低的两个能级挤在一起，只差$10^{-4}\,\mathrm{eV}$，一个状态左右对称，一个左右反对称。不解方程，能不能先看出事情非这样不可？
- 讲解主线（只讲一维，$V$分段连续；开头说明势阱、谐振子各节都引这里，不再证）：
  1. 定义（`def-bound-state`）：可归一化的定态叫束缚态；$V$在两边趋于有限值而$E$高于其中之一、不能归一化的叫散射态（`def-scattering-state`，只起名，讲在 `scattering-states`）。读法；边界情况：无限深势阱里全是束缚态，自由粒子没有束缚态（平面波不能归一化，这句当旁白，`free-particle` 不在链上）。
  2. 定理（`thm-matching`，衔接条件）：$\psi$连续；$V$只有有限的跳跃时$\psi'$也连续；无限高的墙处只要$\psi=0$，$\psi'$可以跳。证明：把方程在$[x_0-\varepsilon,x_0+\varepsilon]$上积分。$\delta$势见 `delta-potential`。
  3. 看图：$\psi''=\frac{2m}{\hbar^2}(V-E)\psi$，$E>V$处曲线弯向横轴（起伏），$E<V$处弯离横轴。要两头都趋于 0，只有特别的$E$才凑得上，这就是分立的能量的来历。
  4. 定理（`thm-energy-above-minimum`）：$V\ge V_{\min}$时，束缚态$E>V_{\min}$。证明：$E=\expval K+\expval V$，$\expval K>0$。边界情况：$V$没有下界时这条什么也没说。
  5. 定理（`thm-nondegenerate`）：一维束缚态，同一个$E$的解只差常数倍；所以$\psi$可以取实函数。证明思路：两个解的朗斯基行列式（`second-order-linear#def-wronskian`、`#thm-abel`）是常数，在无穷远处趋于 0，所以恒为 0。$V$有跳跃时逐段用，衔接处$\psi$、$\psi'$连续。条件：$V$在粒子能到的整个区间里分段连续、处处有限；中间有无限高的墙隔开就不对（两边各有一个一样的势阱，同一个能量就有两个状态；第 8 题是墙很厚、不是无限高的情形）。只有一头是无限高的墙时照样成立：墙处两个解都是 0，朗斯基行列式是 0。取实函数：$\psi^*$也是解。
  6. 定义（`def-parity`，宇称）和定理（`thm-parity`）：$V$是偶函数时，每个束缚态要么是偶函数（偶宇称），要么是奇函数（奇宇称）。证明：$\psi(-x)$也是解，只差常数$c$，$c^2=1$。
  7. 定理（`thm-nodes`，节点定理）：把束缚态按能量从低到高排，第$n$个在定义域内部恰有$n-1$个零点，叫节点（node）。这是定理，这里不证；有限区间上是斯图姆-刘维尔理论的定理（旁白链 `sturm-liouville#thm-spectrum`），无穷区间上见第 6 题证的一半。推论：偶势里宇称偶、奇、偶、奇交替，基态是偶的。对照 `infinite-well#thm-infinite-well`。
- 例题：
  - 例 1（重力场里的中子）：2002 年，格勒诺布尔的一组人让极慢的中子在水平的镜面上方落下、弹起，看到高度低于十几微米的缝漏不过中子。$V=mgz$（$z>0$），$z=0$是墙。不解方程，说出最低两个状态的样子；由最低状态能到的高度约$13.7\,\mu\mathrm m$估$E_1$。节点 0 个、1 个；$z<\frac E{mg}$处起伏，以上弯离横轴、衰减；$E_1\approx mgz_1\approx1.4\,\mathrm{peV}$。写明高度指$\frac{E_1}{mg}$，实验测得$12.2\,\mu\mathrm m$左右（写稿时核）。
  - 例 2（氨分子）：把氮原子相对于氢原子平面的位置记作$x$，$V$是左右对称的双谷。最低两个状态$\psi_1$偶、$\psi_2$奇，在每个谷里几乎一样，只差一侧的符号，所以能量很接近。能级差对应 23.87 GHz，求差多少 eV；开始时氮在左边，多久到右边？$9.87\times10^{-5}\,\mathrm{eV}$，21 ps。用 `stationary-states` 例 2 的式子，只引结果。1954 年第一台微波激射器用的就是它。
- 几何图像：SVG 一张，一个不对称的有限势阱，三条能量线上各画出状态，标出弯向和弯离的地方、节点；下面双谷势，$\psi_1$、$\psi_2$。双谷画成示意，图注写明。
- 术语：进表 `bound-state`、`scattering-state`、`parity`、`node`（量子力学自己的；驻波的「波节」英文也是 node，说一句）。
- 题目草案：
  1. 易：$x=0$处$V$有有限的跳跃，左边$\psi=3e^{2x}$，右边$\psi=B\cos4x+C\sin4x$，求$B$、$C$。$[3,1.5]$。
  2. 易，多选，选 A、B：A「$V$是偶函数，能量从低到高第 4 个束缚态在$x=0$处的值是 0」；B「$V$连续、有最小值，束缚态的$E$都高于这个最小值」；C「束缚态的$E$处处高于$V(x)$」；D「$V$不是偶函数时，同一个$E$可以有两个互不成比例的束缚态」；E「$V$有有限的跳跃，$\psi'$在那里也跳」。
  3. 中（情境）：显微镜沿一条左右对称的原子链扫过，看到某个束缚态的$\lvert\psi\rvert^2$有 8 个亮斑，相邻两个亮斑之间都有一处完全是暗的（$\psi=0$），两端衰减到 0。（这句不能省：8 个原子的链，没有节点的基态也有 8 个亮斑，中间只是变暗、不到 0。）它从低到高是第几个束缚态？最左边的亮斑中心处$\psi=+0.30\,\mathrm{nm^{-1/2}}$，最右边的亮斑中心处$\psi$是多少？$[8,-0.30]$。
  4. 中：电子的一个束缚态是$\psi=Ae^{-x^4/(4b^4)}$，$b=0.500\,\mathrm{nm}$。$E$比$V$的最小值高多少 eV？由$\frac{\psi''}\psi=\frac{x^6}{b^8}-\frac{3x^2}{b^4}$，最小在$x^2=b^2$，差$\frac{\hbar^2}{m_{\mathrm e}b^2}\approx0.305$。这是第几个束缚态？（没有节点，基态；题面只问前一问。）
  5. 难（情境）：完整证明不简并（$V$在有限个点有有限跳跃，$\lvert x\rvert$很大时$V-E$大于一个正的常数）。苯分子的六个碳围成一圈，电子沿圈跑，能级除了最低的都成对出现。把圆周当作一维，说明证明在哪一步用不上，举出两个能量相同的状态。
  6. 难：$E_m>E_n$，证明$\psi_n$的相邻两个节点之间，$\psi_m$至少有一个节点。（用$\bigl(\psi_n\psi_m'-\psi_n'\psi_m\bigr)'$的符号。）
  7. 思考（情境）：1927 年洪德问：既然双谷势的定态都左右对称，为什么乳酸、糖这样的手性分子可以长年只是「左手」的？用例 2 的翻转时间讨论：能级差从$10^{-4}\,\mathrm{eV}$变小十几个数量级会怎样？「定态才是真实的状态」这句话哪里不对？
  8. 思考（情境）：两个质子相距 1 米，只有一个电子。照宇称的定理，最低的定态左右对称，电子「一半在这里一半在一米以外」。可谁都会说电子就在其中一个质子旁边。哪种说法对？两个最低能级差多少时，「不简并」就成了一句没有实际内容的话？和氨分子对照。
- 误区候选：「$E<V$的地方$\psi$必须是 0」只点一句，展开在 `finite-well`；「宇称只能对束缚态说」不写。
- 篇幅风险：**高（58）**。七步里三条定理要证。退路：第 3 步的看图写短；例 1 不求$E_1$，只画形状。别删节点定理的边界说明。

### 3.9 `three-dimensional-box` 三维势箱与简并

- 这一节要回答的问题（建议）：把一块无色的食盐晶体放在射线下照一照，它会变成黄褐色；换成氯化钾，照出来是紫色。同样是照一照，颜色为什么由晶体里格子的大小决定？
- 讲解主线：
  1. 推广到三维（`def-schrodinger-3d`）：$\psi(\vb r,t)$，$\lvert\psi\rvert^2\dd V$是落在小体积里的概率，$i\hbar\pdv\psi t=-\frac{\hbar^2}{2m}\lap\psi+V\psi$，$\hat{\vb p}=-i\hbar\nabla$。归一化是三重积分（`triple-integrals`）。单位$\mathrm m^{-3/2}$。拉普拉斯算子 `vector-identities#def-laplacian`。概率守恒的三维形式在第 5 题。
  2. 分离：长方体盒子$a\times b\times c$，设$\psi=X(x)Y(y)Z(z)$，三个一维势阱。定理（`thm-box-levels`）：$E=\frac{\pi^2\hbar^2}{2m}\Bigl(\frac{n_x^2}{a^2}+\frac{n_y^2}{b^2}+\frac{n_z^2}{c^2}\Bigr)$，$\psi=\sqrt{\frac8{abc}}\sin\sin\sin$。没有漏掉别的（正弦的乘积完备，「这里不证」）。
  3. 定义（`def-degeneracy`）：同一个能级有$g$个线性无关的定态，叫它简并，$g$叫简并度。为什么数线性无关的：同一个能级的定态线性组合还是定态，单个状态数不清。边界情况：$g=1$叫不简并。振动与波 `membrane-modes#def-degenerate` 说的「频率简并」是同一件事，只当旁白（不在链上）。
  4. 立方体：$E=(n_x^2+n_y^2+n_z^2)E_0$，$E_0=\frac{\pi^2\hbar^2}{2ma^2}$，列表 3、6、9、11、12、14，简并度 1、3、3、3、1、6。来历：三条边可以互换，是对称性；27 时$(3,3,3)$和$(1,1,5)$撞在一起，不是互换来的，叫偶然简并（只加锚点）。
  5. 拉长一条边，简并部分解开。
  6. 旁白：能级越往上越密，数状态见热学 `density-of-states`。
- 例题：
  - 例 1（色心）：射线把食盐里一个氯离子打掉，空位里关进一个电子，这叫色心（F-center）。把空位看成边长$a$的立方盒子，取$a$为晶格常数：$\mathrm{NaCl}$ 0.563 nm，$\mathrm{KCl}$ 0.629 nm。求从最低能级到下一个能级吸收的光子能量，两种晶体之比。$3E_0$：3.56 eV、2.85 eV，比值 1.25；实测约 2.7 eV、2.2 eV（室温，写稿时核），比值约 1.2。白话：绝对的数偏大（空位比盒子大、墙也不是无限高），大小之比对得上；盐变黄褐、氯化钾变紫就是这么来的。
  - 例 2（拉长的纳米晶体）：立方体的一条边长$5\%$，第二个能级裂成几个，各是多少$E_0$，简并度各多少？$(1,1,2)$：$2+\frac4{1.05^2}\approx5.63$，简并度 1；$(2,1,1)$、$(1,2,1)$：$5+\frac1{1.05^2}\approx5.91$，简并度 2。
- 几何图像：SVG，左边立方体的能级图（标简并度），右边随拉长的比例怎样分开；或 `function-plot` 画各能级随边长比的曲线，滑块不用。
- 术语：进表 `degeneracy`（「简并」「简并度」同一条）。
- 题目草案：
  1. 易（情境）：把一小粒立方体的金属当作装自由电子的盒子，电子从最低的能级填起，每个状态放两个（泡利不相容原理，当已知）。填满到$14E_0$这个能级为止，一共多少个电子？34，`exact`：状态数$1+3+3+3+1+6=17$。
  2. 易，多选，选 B、D、E：A「立方盒子的基态简并度是 3」；B「立方盒子从下往上第二个能级，简并度是 3」；C「立方体拉长一条边，所有的简并都消失」；D「$\psi_{211}$、$\psi_{121}$的线性组合（归一化以后）还是立方盒子的定态」；E「三维里$\lvert\psi\rvert^2$的单位是$\mathrm m^{-3}$」。
  3. 中：$a\times a\times2a$的盒子，能量是$6\cdot\frac{\pi^2\hbar^2}{2ma^2}$的能级简并度是多少？3，`exact`：$(1,1,4)$、$(1,2,2)$、$(2,1,2)$。
  4. 中（情境）：$\mathrm{NaCl}$的色心吸收 458 nm 的光。只用「盒子边长正比于晶格常数」，预言$\mathrm{KBr}$（0.660 nm）的吸收波长（nm）。629。解答：实测约 630 nm（写稿时核）。
  5. 难：由三维的薛定谔方程推出$\pdv\rho t+\divg\vb j=0$，写出$\vb j$；用散度定理（`divergence-theorem#thm-divergence`）说明一个封闭区域里的概率怎样变。
  6. 难：$\frac1{a^2}$、$\frac1{b^2}$、$\frac1{c^2}$的有理系数线性组合只有系数全为 0 时才是 0，证明这时没有简并；举一个「边长互不相等仍有简并」的例子；说明立方盒子里$27E_0$以下没有偶然简并。
  7. 思考（情境）：给有色心的晶体加压，颜色往哪边变？四面八方一样压和只压一条轴，吸收峰的变化有什么不同？
  8. 思考（情境）：光谱学家沿一条轴压晶体，看到一条谱线裂成两条，就说原来的能级有简并、来自晶体的对称性。这个推理可靠吗？看到简并，能不能断定有对称性？有对称性，是不是每个能级都简并？用立方盒子的$3E_0$、$27E_0$讨论。
- 误区候选：「$n_x$、$n_y$、$n_z$不同就是能量不同」。
- 篇幅风险：低。

### 3.10 `hilbert-space` 希尔伯特空间与狄拉克符号

- 这一节要回答的问题（建议）：同一个状态，可以写成一条曲线$\psi(x)$，也可以写成一串数$c_1,c_2,c_3,\dots$，还可以只说「一半在左边一半在右边」。哪一个才是状态本身？
- 讲解主线：
  1. 对照：平面上的箭头换一组坐标轴，坐标全变，箭头没变。状态也一样，$\psi(x)$、$c_n$都是坐标。
  2. 定理（`thm-square-integrable-space`）：平方可积的函数对加法、数乘封闭，$\langle f|g\rangle=\int f^*g\,\dd x$有意义，满足复内积的三条（`hermitian-unitary#def-complex-inner-product`，第二个变量线性，约定一致）。用到$2\lvert fg\rvert\le\lvert f\rvert^2+\lvert g\rvert^2$。边界情况：$\langle f|f\rangle=0$只推出「几乎处处」是 0，差在个别点上的函数算同一个。
  3. 定义（`def-hilbert-space`）：完备的复内积空间叫希尔伯特空间；「完备」是说该收敛的列都有极限（和实数的完备性一个意思，链 `completeness`）。平方可积函数按黎曼积分还不完备，要用勒贝格积分补全，这里不讲；$\C^n$是最简单的例子。公设：一个物理系统的状态是某个希尔伯特空间里的非零矢量，差一个非零常数倍的是同一个状态。
  4. 定义（`def-ket-bra`）：右矢$\ket\psi$、左矢$\bra\phi$，$\braket\phi\psi$是内积；左矢是「拿去和别人作内积」的线性函数，$c\ket\psi$对应$c^*\bra\psi$。
  5. 定理（`thm-orthonormal-expansion`）：$\{\ket{e_n}\}$正交规范、能展开每个状态时，$\ket\psi=\sum\ket{e_n}\braket{e_n}\psi$，$\braket\phi\psi=\sum\braket\phi{e_n}\braket{e_n}\psi$，$\sum\lvert\braket{e_n}\psi\rvert^2=\braket\psi\psi$；写成$\sum_n\ket{e_n}\bra{e_n}=1$，叫完备性关系（`def-completeness-relation`）。无限深势阱的情形就是 `infinite-well#thm-well-expansion`。
  6. 有限维：只要两个状态就能描述的系统（两能级系统），$\ket\psi\leftrightarrow\begin{pmatrix}c_1\\c_2\end{pmatrix}$，$\bra\psi$是共轭转置的一行。换基就是乘酉矩阵（`hermitian-unitary#def-unitary`）。自旋是以后最重要的例子，只提一句。
- 例题：
  - 例 1：无限深势阱里$\ket\psi=\frac1{\sqrt2}\bigl(\ket1+i\ket2\bigr)$，$\ket\phi$是$\frac1{\sqrt2}\bigl(\ket1-i\ket2\bigr)$。用分量算$\braket\phi\psi$，再用积分验算一次。0（$\frac12(1+i\cdot i)$）。白话：两条曲线到处不为零，却正交。
  - 例 2（双量子点）：一个电子在两个挨着的量子点里，$\ket L$、$\ket R$正交规范。最低两个定态$\ket\pm=\frac{\ket L\pm\ket R}{\sqrt2}$。写出换基的矩阵，验证它是酉矩阵；把$\ket\psi=\frac{\ket L+i\ket R}{\sqrt2}$用$\ket\pm$写。$\frac{1+i}2\ket++\frac{1-i}2\ket-$。这是电荷量子比特用的那一对状态。
- 几何图像：SVG，平面上一个单位矢量，两组转了$45^\circ$的坐标轴（$L$、$R$和$+$、$-$），标出投影；图注写明复数的相位画不出来。
- 术语：进表 `hilbert-space`、`dirac-notation`、`ket`、`bra`、`completeness-relation`、`two-level-system`。矢量空间写「矢量」不写「向量」（goal 用的是「矢量」）。
- 题目草案：
  1. 易：$\ket u=\ket1+\ket2$，$\ket v=3\ket1+4i\ket2$，$\ket1$、$\ket2$正交规范。$\braket uv=a+bi$，填$a$、$b$。$[3,4]$。
  2. 易，多选，选 A、D、E：A「$\braket uv$和$\braket vu$互为共轭」；B「$\ket\psi$和$2\ket\psi$代表两个不同的状态」；C「$c\ket u$对应的左矢是$c\bra u$」；D「换一组正交规范基，分量变了，内积不变」；E「$\ket e$归一化时，$\ket e\bra e$作用两次和作用一次一样」。
  3. 中（情境）：长$a$的盒形光阱里，原子的波函数是常数$\frac1{\sqrt a}$（两端骤降到 0）。它在$\ket1,\ket2,\ket3$张成的子空间上的投影，长度的平方是多少？$\frac8{\pi^2}\bigl(1+\frac19\bigr)\approx0.901$。
  4. 中（情境）：例 2 的双量子点里，$\ket+$、$\ket-$的能量差$20\,\mu\mathrm{eV}$。电子开始在左边，$\ket L=\frac{\ket++\ket-}{\sqrt2}$；50 ps 以后，$\ket\psi=\frac{\ket++e^{-i\Delta Et/\hbar}\ket-}{\sqrt2}$（公共的相位去掉了）。$\braket L\psi=a+bi$，填$a$、$b$。$[0.526,-0.499]$。
  5. 难：对平方可积函数证明柯西-施瓦茨不等式$\lvert\braket fg\rvert^2\le\braket ff\braket gg$，由此证明和仍平方可积；等号什么时候成立？
  6. 难（情境）：压缩图片时，把一行 8 个像素写成$\C^8$里的矢量，换到另一组正交规范基，只留下几个大的分量，其余当作 0。证明：误差的长度的平方等于丢掉的各分量模的平方之和，所以留最大的几个最好；基要是不正交，这句话还对吗？把结论写成对任何希尔伯特空间都成立的样子。
  7. 思考：平方可积是不是就说明$x\to\infty$时$\psi\to0$？构造一个反例（越来越窄、一样高的尖峰）。前面几节说「在无穷远处趋于 0 够快」，是定理还是另加的条件？
  8. 思考（情境）：1926 年以前，海森伯的理论里只有一张张数的表，薛定谔的理论里只有波。薛定谔、狄拉克、冯·诺伊曼说它们是一回事。用这一节的话说：表和波各是什么的坐标？「平方可加的数列」和「平方可积的函数」怎样一一对应？
- 误区候选：「$\ket\psi$就是$\psi(x)$」（后者是前者的一种坐标）；「$\bra\psi$是$\ket\psi$的一半，没有意义」不写。
- 篇幅风险：中（57）。$\braket x\psi=\psi(x)$只写一句「可以这样记，$\ket x$不能归一化，见以后的动量表象一节」，不展开。

### 3.11 `delta-potential` δ 势阱

- 这一节要回答的问题（建议）：两个质子互相排斥，加进一个电子，就结成了氢分子离子$\mathrm{H_2^+}$。一个电子怎么把两个质子拉在一起？把每个质子的吸引简化成「只在一点上有、但极强」的阱，就能算出来。
- 讲解主线：
  1. 定义（`def-delta-well`）：$V=-\alpha\delta(x)$，$\alpha>0$，单位是能量乘长度（`dirac-delta#def-dirac-delta`）。它是宽$w\to0$、深$V_0\to\infty$、$V_0w=\alpha$不变的方阱的极限，代替「作用范围比波函数的尺度小得多」的吸引。$\alpha$和精细结构常数无关，说一句。
  2. 定理（`thm-derivative-jump`）：$\psi$连续，$\psi'(0^+)-\psi'(0^-)=-\frac{2m\alpha}{\hbar^2}\psi(0)$。证明：把方程在$[-\varepsilon,\varepsilon]$上积分，用筛选性质（`dirac-delta#thm-sifting`）。`bound-states#thm-matching` 管不到这里，因为$V$的跳跃不是有限的。
  3. 定理（`thm-delta-bound`）：恰有一个束缚态，$\kappa=\frac{m\alpha}{\hbar^2}$，$\psi=\sqrt\kappa\,e^{-\kappa\lvert x\rvert}$，$E=-\frac{m\alpha^2}{2\hbar^2}$。先说$E<0$（$E\ge0$时远处不衰减），宇称只能是偶的（奇的在 0 处是 0，不跳）。`bound-states#thm-parity`、`#thm-nondegenerate` 的条件是$V$分段连续、处处有限，管不到$\delta$势，要补一句为什么照样成立：两个解的$\psi'$在 0 处的跳跃和各自的$\psi(0)$成同一个比例，$\psi_1\psi_2'-\psi_1'\psi_2$过 0 不变，原来的证明照走。例 1、第 5 题的双$\delta$阱、第 6 题也靠这一句。
  4. 读结果：多弱都有一个，多强也只有一个；$\alpha$越大，波函数越窄。不确定关系的旁白不写（不在链上）。
  5. 近似用在哪里：方阱满足$\kappa w\ll1$时，能量只看面积$V_0w$（第 4 题）。
- 例题：
  - 例 1（$\mathrm{H_2^+}$的玩具）：$V=-\alpha\bigl[\delta(x+\frac d2)+\delta(x-\frac d2)\bigr]$。偶的束缚态满足$\frac{\kappa\hbar^2}{m\alpha}=1+e^{-\kappa d}$。取$\kappa_0=\frac{m\alpha}{\hbar^2}$、$\kappa_0d=2$，数值解$\kappa\approx1.109\kappa_0$，能量是单个阱的 1.23 倍（更低）。白话：两个阱越靠近，电子的能量越低，这个势头就把两个阱往一起拉（能量随距离的变化率是力，能量本身不是）。双曲函数不在链上，中间那段写成$e^{\kappa x}+e^{-\kappa x}$。
  - 例 2（$\mathrm{H^-}$）：氢原子能再抓住一个电子，结合能 0.754 eV。把中性原子对它的吸引看成$\delta$势阱，求$\kappa$、$\alpha$，和电子离开中心超过$0.10\,\mathrm{nm}$的概率。$\kappa\approx4.45\,\mathrm{nm^{-1}}$，$\alpha\approx0.339\,\mathrm{eV\cdot nm}$，$e^{-2\kappa\times0.10}\approx0.41$。写明是一维的模型。
- 几何图像：`function-plot`，$\sqrt\kappa e^{-\kappa\lvert x\rvert}$，滑块$\kappa$；第二张画双$\delta$的偶态，滑块$d$（$\kappa$随$d$变没有封闭形式，用固定点迭代写成嵌套式子，或改成 SVG 画三个$d$）。
- 术语：进表 `delta-potential-well`。
- 题目草案：
  1. 易：$\frac{m\alpha}{\hbar^2}=3.0\,\mathrm{nm^{-1}}$，某个状态$\psi(0)=0.50\,\mathrm{nm^{-1/2}}$，求$\psi'(0^+)-\psi'(0^-)$，以$\mathrm{nm^{-3/2}}$为单位。$-3.0$。
  2. 易，多选，选 C、E：A「$\alpha$太小时没有束缚态」；B「$\alpha$加倍，束缚态的$\lvert E\rvert$加倍」；C「$\alpha$加倍，波函数降到$\frac1e$的距离减半」；D「$\psi$在$x=0$处有跳跃」；E「斜率在$x=0$处的跳跃和$\psi(0)$成正比」。
  3. 中（情境）：照例 2 的模型，$\mathrm{H^-}$多出来的电子有 90% 的概率在$\lvert x\rvert\le b$里，$b$是多少纳米？取$\kappa=4.45\,\mathrm{nm^{-1}}$。0.259，是玻尔半径的近 5 倍。
  4. 中（情境）：砷化镓晶体里夹一层砷化铟，只有一个原子层，厚 0.30 nm，对电子像一个深约 0.40 eV 的阱，有效质量$0.067m_{\mathrm e}$。用$\delta$势近似求束缚能的大小（meV）。6.33（$\frac{(V_0w)^2}{4\hbar^2/(2m)}$）。解答：照方阱精确解是 6.20，差$2\%$。
  5. 难（情境）：双$\delta$阱的奇束缚态：推出$\frac{\kappa\hbar^2}{m\alpha}=1-e^{-\kappa d}$，证明只在$d>\frac{\hbar^2}{m\alpha}$时有；说明为什么把$\mathrm{H_2^+}$的电子激发到这个状态，两个质子就飞散。
  6. 难：宽$a$的无限深势阱正中加一个$\alpha\delta\bigl(x-\frac a2\bigr)$（排斥）。证明偶数号的能级不变，推出奇数号能级满足的方程；$\alpha\to\infty$时趋于什么？
  7. 思考（情境）：例 1 里两个阱越近，电子的能量越低，那$\mathrm{H_2^+}$为什么不塌到一起，而有约$0.106\,\mathrm{nm}$的平衡距离？写出缺的那一项，定性画出总能量随$d$的曲线。$\delta$势在$d\to0$时给出什么，这合理吗？
  8. 思考：只用$\hbar$、$m$、$\alpha$能凑出几个能量？无限深势阱（$\hbar$、$m$、$a$）、氢原子（$\hbar$、$m$、$\frac{e^2}{4\pi\varepsilon_0}$）呢？量纲能告诉你什么、不能告诉你什么？
- 误区候选：「$V$在一点上是$-\infty$，能量就没有下限」。
- 篇幅风险：低（44）。散射全部留给 `scattering-states`，讲解里只说一句。

### 3.12 `oscillator-ladder` 量子谐振子：升降算符

- 这一节要回答的问题（建议）：一氧化碳分子像两个球连着一根弹簧。红外光照上去，它只吸收波长约$4.7\,\mu\mathrm m$的那一种；冷到绝对零度，它还在振动，怎么也停不下来。为什么？
- 讲解主线：
  1. 为什么到处是谐振子：势能的谷底附近近似是抛物线（`energy-diagrams#thm-stability` 的意思）。$\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2$。长度尺度$\ell=\sqrt{\frac\hbar{m\omega}}$（`def-oscillator-length`）。
  2. 定义（`def-ladder-operators`）：$\hat a_\pm=\frac1{\sqrt{2\hbar m\omega}}\bigl(\mp i\hat p+m\omega\hat x\bigr)$，叫升、降算符。动机：$u^2+v^2=(u+iv)(u-iv)$，可$\hat x$、$\hat p$不对易，乘出来多一个$\frac12$：$\hat a_-\hat a_+=\frac{\hat H}{\hbar\omega}+\frac12$，$\comm{\hat a_-}{\hat a_+}=1$（用 `momentum-operator#def-commutator`）。
  3. 定理（`thm-ladder`）：$\hat H\psi=E\psi$，则$\hat H(\hat a_\pm\psi)=(E\pm\hbar\omega)\hat a_\pm\psi$。证明三行。
  4. 梯子有底：$E>0$（`bound-states#thm-energy-above-minimum`），往下走迟早$\hat a_-\psi=0$，解一阶方程得$\psi_0=\bigl(\frac{m\omega}{\pi\hbar}\bigr)^{1/4}e^{-x^2/(2\ell^2)}$，$E_0=\frac12\hbar\omega$。定理（`thm-oscillator-levels`）：$E_n=\bigl(n+\frac12\bigr)\hbar\omega$，$n=0,1,2,\dots$，没有别的：任何一个束缚态往下降都要落到$\psi_0$，而$\psi_0$只有一个。注意编号从 0 起，和势阱从 1 起不同，第$n$个有$n$个节点。
  5. 归一化：$\hat a_+\psi_n=\sqrt{n+1}\,\psi_{n+1}$，$\hat a_-\psi_n=\sqrt n\,\psi_{n-1}$（证明在第 5 题）。$\psi_1$写出来。
  6. 零点能（`def-zero-point-energy`）：最低能量$\frac12\hbar\omega$。从哪里来：就是对易子$i\hbar$留下的那个$\frac12$；$\hat x$、$\hat p$要是可以对易，最低就是 0。$\lvert\psi_0\rvert^2$是$N\bigl(0,\frac{\ell^2}2\bigr)$（`normal-distribution#def-normal-distribution`），再低，动能和势能就不能同时小。不确定关系的名字当旁白（不在链上）。
- 例题：
  - 例 1（一氧化碳）：吸收的波数是$2143\,\mathrm{cm^{-1}}$。求$\hbar\omega$、「弹簧」的劲度系数$k$、零点能、基态的$\sigma_x$。约化质量$\mu=1.1385\times10^{-26}\,\mathrm{kg}$；0.266 eV、$1.86\times10^3\,\mathrm{N/m}$、0.133 eV、3.4 pm。白话：能级等间隔，光又一次只让它升一级（选择定则，见以后的辐射跃迁一节，这里当已知），所以只吸收一种波长。室温的$\kB T$只有 0.026 eV，几乎所有分子都待在$n=0$，冷下去也还剩零点能。不能写「都待在$n=0$，所以只吸收一种波长」：只凭这一条推不出，从$n=0$也可以想象升两级。真实的谱线因为分子转动还分成一排，说一句。
  - 例 2（冷到基态的铝膜）：2011 年，一片重 48 pg、频率 10.56 MHz 的小铝膜被冷到接近基态。用升降算符求$\psi_n$的$\expval{x^2}$，证明$\expval V=\expval K=\frac{E_n}2$，算膜在基态的$\sigma_x$。$\expval{x^2}=\bigl(n+\frac12\bigr)\ell^2$；4.07 fm。白话：约一万亿个原子一起抖，幅度只有几个质子大。
- 几何图像：SVG，抛物线里画$n=0$到$3$的能级和波函数，旁边画梯子的上下箭头；`function-plot` 画$\lvert\psi_n\rvert^2$归 `oscillator-series`。
- 术语：进表 `ladder-operators`、`zero-point-energy`、`quantum-harmonic-oscillator`。「约化质量」用牛顿力学的（链上）。
- 题目草案：
  1. 易（情境）：氮分子的振动频率是$7.07\times10^{13}\,\mathrm{Hz}$，零点能多少 eV？0.146。
  2. 易，多选，选 B、E：A「处在基态的振子静止在平衡位置」；B「相邻能级之差都一样」；C「$\hat a_+\psi_n$总是归一化的」；D「弹簧变硬、频率加倍，零点能不变」；E「每个定态的平均动能等于平均势能」。
  3. 中（情境）：把$\mathrm{H_2}$从基态拆开要 4.478 eV，它的零点能是 0.270 eV。$\mathrm{D_2}$的势能曲线完全一样，原子核重一倍。拆开$\mathrm{D_2}$要多少 eV？保留四位有效数字。4.557（实测 4.556）。`rel: 5e-4`。
  4. 中：基态的振子，处在经典转折点以外（$\lvert x\rvert>\ell$）的概率。已知$\Phi(1.414)=0.9213$。0.157。
  5. 难：证明$\int(\hat a_\pm f)^*g\,\dd x=\int f^*(\hat a_\mp g)\dd x$，由此求归一化系数，证明各$\psi_n$两两正交。
  6. 难：$\Psi(x,0)=\frac{\psi_0+\psi_1}{\sqrt2}$，用升降算符求$\expval x(t)$、$\expval p(t)$，说明它们照经典的规律来回；处在单个定态时呢？
  7. 思考（情境）：1924 年，马利肯比较两种硼同位素的氧化硼光谱，发现只有承认$\frac12\hbar\omega$才对得上，那时量子力学还没有建立。为什么只看一种分子的光谱看不出零点能，两种同位素一比就看得出？
  8. 思考（情境）：旧量子论规定作用量$\oint p\,\dd x=nh$，得$E=n\hbar\omega$（见分析力学[作用量-角变量](lesson:physics.analytical-mechanics.action-angle-variables)第 7 题）。它在$n=0$时说振子怎样？错在哪里？为什么能级差还是对的？
- 误区候选：「零点能是热运动的残余」；「$\hat a_+$是在加热振子」。
- 篇幅风险：**高（60）**。退路依次：$\psi_1$的式子放进例 2；第 5 步只给结果。对易子不要重讲。备用的拆法见第 6 节第 3 条。

### 3.13 `central-potentials` 中心势与径向方程

- 这一节要回答的问题（建议）：把一个电子射进液氦，它会给自己推出一个直径约 4 nm 的空泡，住在里面。泡是圆的，可电子的状态有的圆、有的像两瓣的花生。圆的势里，怎么会有不圆的状态？状态又为什么要用三个数编号？
- 讲解主线：
  1. 定义（`def-central-potential`）：$V=V(r)$。粒子质量在这三节写$\mu$，$m$留给磁量子数；两个粒子的问题化成相对运动，$\mu$就是约化质量（`two-body-problem#def-reduced-mass`，量子的化法在第 5 题）。
  2. 球坐标（`cylindrical-spherical#def-spherical`）里$\lap$拆成径向和角向（`associated-legendre#def-spherical-laplacian`），设$\psi=R(r)Y(\theta,\varphi)$，分离常数是$l(l+1)$。角向的解在哪里都有界、绕一圈接得上的，只有球谐函数$Y_l^m$（`associated-legendre#thm-associated-solution`、`spherical-harmonics#def-spherical-harmonic`、`#thm-sh-eigen`）。
  3. 定义（`def-angular-quantum-numbers`）：$l=0,1,2,\dots$叫角量子数，$m=-l,\dots,l$叫磁量子数。来历：$m$是整数因为绕一圈要接上，$l$是整数因为在两极不能发散。物理意义说到这里为止：$l$管角向起伏的多少，$m$管绕$z$轴一圈相位转几圈，$z$轴可以随便取；「$L^2=l(l+1)\hbar^2$、$L_z=m\hbar$」在角动量算符一节才证，这里只说「以后会看到」。
  4. 定理（`thm-radial-equation`）：令$u=rR$，$-\frac{\hbar^2}{2\mu}u''+\Bigl[V+\frac{\hbar^2l(l+1)}{2\mu r^2}\Bigr]u=Eu$，$\int_0^\infty\lvert u\rvert^2\dd r=1$，$u(0)=0$。它就是半直线上的一维定态方程。`bound-states` 的结论不能直接搬：那里要$V$处处有限，这里方括号在$r=0$处可以是无穷大。不简并照样成立，补一句：$u$在原点像$r^{l+1}$（第 5 步），两个解的朗斯基行列式在$r\to0$时趋于 0。节点数当定理引用（「这里不证」）。$E$高于最小值只在有效势有最小值时能用，$l=0$的库仑势没有下界，这条什么也没说。方括号里叫有效势，和经典的$V+\frac{L^2}{2\mu r^2}$（`central-forces#def-effective-potential`）对照，$l(l+1)\hbar^2$站在$L^2$的位置上。
  5. 原点附近：设$rV$在原点附近能写成收敛的幂级数（库仑势、方阱、谐振子都是），$r=0$就是正则奇点，指标是$l+1$和$-l$（`frobenius#def-regular-singular-point`、`#def-frobenius`；那里的定义要$r^2V$是幂级数，只说「比$\frac1{r^2}$缓」不够引它），$u\sim r^{l+1}$。$-l$的那个为什么不要：$l\ge1$不能归一化；$l=0$见第 6 题。所以$l\ge1$的状态在原点为 0。
  6. 能量和$m$无关，每个能级至少$2l+1$重简并（`three-dimensional-box#def-degeneracy`）。
- 例题：
  - 例 1（电子泡，$l=0$）：把泡看成半径$a=1.9\,\mathrm{nm}$的无限深球形势阱。$u=\sin\frac{n\pi r}a$，$E=\frac{n^2\pi^2\hbar^2}{2m_{\mathrm e}a^2}$，最低 0.104 eV。白话：和长$a$的一维势阱一模一样，多出来的是$\frac1r$。
  - 例 2（电子泡，$l=1$）：验证$u=\frac{\sin kr}{kr}-\cos kr$是$l=1$、$V=0$的解；边界$\tan ka=ka$，最小的$ka\approx4.493$。从最低的$l=0$到最低的$l=1$要多少能量？0.109 eV，约$11\,\mu\mathrm m$的红外光（和测到的相近，写稿时核）。这个状态的角向是$\cos\theta$，两瓣。
- 几何图像：`function-plot`，有效势，$V=-\frac1r$或 0，滑块$l$（连着看离心项把原点附近抬高）；SVG 一张球谐函数的$\lvert Y\rvert^2$，或者直接链 `spherical-harmonics` 的图、只画$l=0,1$。
- 术语：进表 `central-potential`、`radial-equation`、`azimuthal-quantum-number`、`magnetic-quantum-number`。
- 题目草案：
  1. 易：电子的$l=2$，在$r=0.200\,\mathrm{nm}$处，离心项$\frac{\hbar^2l(l+1)}{2\mu r^2}$是多少 eV？5.71。
  2. 易，多选，选 A、E：A「径向方程里没有$m$，所以能量和$m$无关」；B「$l=0$的状态，$\lvert\psi\rvert^2$和方向有关」；C「只要$R$能归一化，$u(0)$可以不是 0」；D「$l$越大，离心项让粒子越容易靠近原点」；E「换一个$V(r)$，角向的函数还是同一套球谐函数」。
  3. 中（情境）：半径 1.9 nm 的电子泡里，最低状态的电子离泡心不到 0.50 nm 的概率。$\frac ra-\frac1{2\pi}\sin\frac{2\pi r}a\approx0.105$。对照体积只占不到$2\%$。
  4. 中（情境）：电子泡吸收光以后，电子到了角向是$Y_1^0$的状态，泡随后被它撑成花生的样子。电子的方向和$z$轴（正或负）夹角不超过$45^\circ$的概率是多少？$1-\cos^345^\circ\approx0.646$。均匀分布是 0.293。
  5. 难：两个粒子的薛定谔方程，势能只看相对位置。换成质心和相对坐标，分离变量，证明相对运动就是质量为$\mu$的粒子的方程（多元链式法则）。
  6. 难：$V$在原点有界、$l=0$时，$u(0)=C\ne0$的「解」$\psi\sim\frac Cr$能归一化，为什么仍要丢掉？（算穿过小球面的$\nabla\psi$的通量，说明它在原点不满足方程，相当于多了一个点源。）
  7. 思考（情境）：「原子是球形的吗？」氮原子最外面有三个$l=1$的电子，$m=-1,0,1$各一个，氮原子却是圆的；硼原子只有一个$l=1$的电子。用$\sum_m\lvert Y_l^m\rvert^2=\frac{2l+1}{4\pi}$（见[球谐函数](lesson:math.pde.spherical-harmonics)第 8 题，当已知）说明。势是圆的，为什么单个状态可以不圆？
  8. 思考（情境）：1984 年奈特等人让钠蒸气结成小团，发现含 8、20、40 个原子的特别多。把每个原子交出的一个电子放进公共的球形势阱，能级从低到高是$l=0,1,2,0,3,1$（对应的$ka$是 3.14、4.49、5.76、6.28、6.99、7.73），每个状态放两个电子。数一数哪些数目刚好填满，和实验比；为什么有的「填满」不明显？
- 误区候选：「$l=0$就是电子不动」；「$\psi$的形状带方向，说明势不对称」。
- 篇幅风险：**高（58）**。退路：第 5 步只给结论，论证放第 6 题。不写$\hat L$，不写「角动量的量子化」。

### 3.14 `observables` 可观测量与厄米算符

- 这一节要回答的问题（建议）：波函数是复数，算符里带着$i$，测出来的位置、动量、能量却永远是实数。是什么保证了这一点？是不是随便写一个算符，都对应一个能测的量？
- 讲解主线：
  1. 定义（`def-hermitian-operator`）：对一切够好的$f$、$g$，$\langle f|\hat Ag\rangle=\langle\hat Af|g\rangle$的算符叫厄米算符。有限维时就是厄米矩阵（`hermitian-unitary#def-hermitian`）。数学上「厄米」和「自伴」还差一个定义域，写明这里不分，见第 4.3 节第 1 条和第 6 题。
  2. 验算：$\hat x$、$\hat p$（分部积分，边界项为零，那个$i$正好补回负号）、$\hat H$是；$\dv{}x$不是，$\hat x\hat p$不是。
  3. 公设（`def-observable`）：可观测量对应厄米算符。为什么：定理（`thm-hermitian-expectation`）任何状态里$\expval A$是实数。
  4. 定义（`def-eigenstate`）：$\hat A\ket a=a\ket a$，$a$叫本征值，$\ket a$叫本征态（本征函数）；数学里叫特征值、特征向量，是一回事。定理（`thm-determinate-state`）：$\sigma_A=0$当且仅当是$\hat A$的本征态。证明：$\sigma_A^2=\lVert(\hat A-\expval A)\psi\rVert^2$。所以「测出来一定是某个值」的状态，测出来的就是本征值；定态就是能量的本征态，回指 `stationary-states#thm-stationary`。
  5. 定理（`thm-hermitian-eigen`）：本征值是实数，不同本征值的本征态正交；重复的本征值里可以选正交的（施密特）。证明照 `hermitian-unitary#thm-hermitian-real` 一字不改。
  6. 完备：有限维是谱定理（`hermitian-unitary#thm-hermitian-spectral`）；无穷维当作公设：可观测量的本征态够展开每个状态。连续谱：$\hat p$的本征函数$e^{ipx/\hbar}$不能归一化，不在希尔伯特空间里；怎样照样用，见以后的动量表象。
  7. 矩阵元$A_{mn}=\mel m{\hat A}n$。
- 例题：
  - 例 1（圆环上的电子）：电子在周长$C$的细环上，$\psi(x+C)=\psi(x)$。证明$\hat p$是厄米的，求本征值和归一化的本征函数。$p_n=\frac{nh}C$，$\psi_n=\frac1{\sqrt C}e^{2\pi inx/C}$，$n$取一切整数。白话：绕一圈要接上，动量就分立了，和德布罗意给玻尔的那幅图一样。不说「角动量」。
  - 例 2（乙烯的$\pi$键）：两个碳原子上各有一个轨道$\ket1$、$\ket2$，能量的矩阵是$\begin{pmatrix}E_0&-A\\-A&E_0\end{pmatrix}$，$A>0$。求本征值、本征态。$E_0\mp A$，$\frac{\ket1\pm\ket2}{\sqrt2}$。两个电子都放进低的那个，总能量降低$2A$，这就是键（休克尔的近似，1931 年）。
- 几何图像：SVG，圆环上$n=0,1,2$的实部；或实数二维厄米矩阵把单位圆变成椭圆、两条轴是本征方向（线性代数已有类似的图，优先前者）。
- 术语：进表 `observable`、`hermitian-operator`、`eigenvalue`、`eigenstate`、`matrix-element`。
- 题目草案：
  1. 易：两能级系统里$\hat A\leftrightarrow\begin{pmatrix}0&-i\\i&0\end{pmatrix}$，状态$\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$里$\expval A$是多少？1。解答：它正是本征态。
  2. 易，多选，选 B、C：A「$\dv{}x$是厄米算符」；B「$\hat x^2$是厄米算符」；C「厄米算符在任何归一化状态里的期望值都是实数」；D「两个厄米算符的乘积总是厄米的」；E「$\sigma_A=0$只说明多次测量的平均是$a$，单次可以不同」。
  3. 中（情境）：甲醛的碳氧键：电子在碳上、氧上的能量不同，以 eV 为单位、按碳氧的次序，能量矩阵取$\begin{pmatrix}0&-2\\-2&-3\end{pmatrix}$（数是为了好算取的）。较低的本征值是多少？对应的本征态里，氧的分量是碳的分量的几倍？$[-4,2]$。白话：成键的电子偏向氧，所以氧带负电。
  4. 中（情境）：环丙烯正离子的三个碳原子围成三角形，能量矩阵（以$A$为单位、以$E_0$为零点）对角元是 0，其余都是$-1$。求三个本征值（重复的重复写）。$\{-2,1,1\}$。解答：两个电子都放进$-2$，所以它特别稳定。
  5. 难：$\hat A$、$\hat B$厄米。证明$\hat A\hat B$厄米当且仅当两者对易；$\frac12(\hat A\hat B+\hat B\hat A)$和$i\comm{\hat A}{\hat B}$总是厄米的。
  6. 难：粒子只能在$x\ge0$，$\psi(0)=0$。证明$\hat p$在这些$\psi$上满足厄米的条件，却没有一个本征函数在里面；$e^{-x/b}$形式上满足$\hat p\psi=\frac{i\hbar}b\psi$，本征值不是实数，和定理矛盾吗？
  7. 思考（情境）：无线电工程师把同时量到的两路信号合成一个复数$I+iQ$，读数是复数也没什么不方便。量子力学为什么不许可观测量的本征值是复数？用$\hat A+i\hat B$代表「同时测$\hat A$、$\hat B$」，什么时候说得通，$\hat x+i\hat p$行不行？
  8. 思考（情境）：1925 年海森伯在黑尔戈兰岛上决定只谈能观测到的量，把位置换成一张表，表里第$m$行第$n$列对应从$n$到$m$的跃迁。用这一节的话，他的表是什么？为什么$x_{mn}$和$x_{nm}$必须互为共轭？
- 误区候选：「对态作用一次$\hat A$，就是测了一次$A$」；「本征值要由实验调出来」不写。
- 篇幅风险：中（56）。

### 3.15 `finite-well` 有限深方势阱

- 这一节要回答的问题（建议）：把几纳米厚的砷化镓夹在两层铝镓砷中间，里面的电子就只有两三个分立的能级，拿来做红外探测器。墙只有零点几电子伏高，能量不够翻墙的电子，会不会伸到墙里去？伸多深？
- 讲解主线：
  1. 设定：宽$a$，$\lvert x\rvert<\frac a2$时$V=0$，外面$V=V_0>0$，看$0<E<V_0$的束缚态。这样写和无限深势阱的能量零点一致；$\delta$势阱把外面取 0，差一个常数$V_0$，说一句。$k=\frac{\sqrt{2mE}}\hbar$，$\kappa=\frac{\sqrt{2m(V_0-E)}}\hbar$。
  2. $V$是偶函数，由 `bound-states#thm-parity` 只看偶、奇两种，只在$x=\frac a2$衔接（`#thm-matching`）。定理（`thm-finite-well`）：令$z=\frac{ka}2$，$z_0=\frac a2\frac{\sqrt{2mV_0}}\hbar$，偶态$z\tan z=\sqrt{z_0^2-z^2}$，奇态$-z\cot z=\sqrt{z_0^2-z^2}$。
  3. 图解：两族曲线和一段圆弧的交点。束缚态的个数是不小于$\frac{2z_0}\pi$的最小整数，至少一个。
  4. 定义（`def-forbidden-region`，经典禁区）：$V>E$的地方，经典的质点到不了；波函数在那里按$e^{-\kappa\lvert x\rvert}$衰减，$\frac1\kappa$叫穿透深度。总能量是动能、势能的期望值之和，「在禁区里动能是负的」这句话没有意义，见第 8 题。
  5. 两个极限：$V_0\to\infty$，$\frac1\kappa\to0$，$\psi$在墙处趋于 0，这就补上了无限深势阱「外面$\psi=0$」的理由；又浅又窄，$E-V_0\approx-\frac{m(V_0a)^2}{2\hbar^2}$，和 `delta-potential#thm-delta-bound` 一样，只看面积。
- 例题：
  - 例 1（砷化镓量子阱）：宽 10 nm，墙高 0.20 eV，电子在晶体里的有效质量取$0.067m_{\mathrm e}$（里外一样；为什么能这样看，见以后的能带一节）。图解得几个束缚态、能量多少？$z_0\approx2.97$，两个；$z\approx1.17$、2.27，$E\approx31$、117 meV（无限深给 56、224 meV）。两能级之差约 86 meV，对应$14\,\mu\mathrm m$的红外。低的那个约 4%、高的约 20% 在墙里。
  - 例 2（氘核）：中子和质子的相对运动，$l=0$时$u(r)$在$r=0$为 0，$r<2.1\,\mathrm{fm}$处势能是$-V_0$，结合能 2.22 MeV。求$V_0$。半个势阱，只有奇态那一族：$\cot kR=-\frac\kappa k$，$kR\approx1.83$，$V_0\approx34\,\mathrm{MeV}$（$\frac{\hbar^2}{2\mu}\approx41.5\,\mathrm{MeV\,fm^2}$）。两个核子相距超过 2.1 fm 的概率约 63%；最浅要 23 MeV 才束缚得住一个，要有第二个（$kR>\frac{3\pi}2$）得深过 209 MeV，34 MeV 远远不够，所以$l=0$的束缚态只有这一个。$u(r)$的来历见 `central-potentials`（同在后面，不在链上：题面直接规定「距离的波函数在 0 处为零」）。
- 几何图像：`function-plot`，$z\tan z$、$-z\cot z$和圆弧，滑块$z_0$；第二幅画波函数和墙。
- 术语：进表 `classically-forbidden-region`。「有限深方势阱」「穿透深度」「有效质量」只加锚点。
- 题目草案：
  1. 易（情境）：砷化镓量子阱宽 15 nm，墙高 0.20 eV，有效质量$0.067m_{\mathrm e}$，有几个束缚态？3，`exact`（$z_0\approx4.45$，$\frac{2z_0}\pi\approx2.83$）。
  2. 易，多选，选 C、D：A「阱足够浅时没有束缚态」；B「把阱加深，新的能级从阱底冒出来」；C「从阱底量起，它的最低能级低于同宽的无限深势阱的」；D「能级越靠近阱口，波函数伸进墙里越远」；E「束缚态的个数只由$V_0$决定」。
  3. 中（情境）：红外探测器要的是阱里第二个束缚态刚好浮到墙顶，电子吸收一个光子就能出去。墙高 0.20 eV，有效质量$0.067m_{\mathrm e}$，阱宽该做成多少纳米？5.30。
  4. 中（情境）：砷化镓薄层里有效质量$0.067m_{\mathrm e}$的电子，能量低于墙顶 0.250 eV，穿透深度多少纳米？1.51。
  5. 难：证明不论$V_0$多小都至少有一个束缚态；$z_0\ll1$时推出$V_0-E\approx\frac{mV_0^2a^2}{2\hbar^2}$，和$\delta$势阱比。
  6. 难：证明每个能级都低于同宽无限深势阱的对应能级；$z_0\gg1$时最低几个能级近似等于宽为$a+\frac2\kappa$的无限深势阱的。
  7. 思考（情境）：电视里的量子点是几纳米的硒化镉等晶粒，同一种材料，小的发蓝光，大的发红光（2023 年诺贝尔化学奖）。用这一节的模型解释；为什么按无限深势阱估出来的能量偏高？
  8. 思考：在墙里找到了电子，它的动能岂不是$E-V_0<0$？设法确认它就在墙里、误差不超过$\frac1\kappa$，它的动量至少散布多大？对应的动能够不够补上$V_0-E$？（题干给出$\sigma_x\sigma_p\ge\frac\hbar2$和出处链接。）
- 误区候选：「能量不够，波函数在墙里就是 0」。
- 篇幅风险：中（52）。隧穿、散射一个字不讲。

### 3.16 `scattering-states` 散射态：反射与透射（新建）

- 这一节要回答的问题（建议）：一辆车开到悬崖边，当然是掉下去。可一个电子从高处冲向「悬崖」，也就是势能突然降低的地方，有相当的机会被弹回来，下面什么也没有挡着它。怎么会？
- 讲解主线：
  1. 散射态怎么用：$E$高于远处的$V$时，解在远处是平面波，不能归一化（`free-particle` 的说法）。一列很长的波包打过来，时间长了，一部分往回走、一部分往前走；用入射、反射、透射三列平面波代替它，算比例。
  2. 定义（`def-reflection-transmission`）：$T=\frac{j_{\text{透}}}{j_{\text{入}}}$，$R=\frac{\lvert j_{\text{反}}\rvert}{j_{\text{入}}}$，叫透射系数、反射系数，用 `schrodinger-equation#thm-two-wave-current` 算。为什么用流：两边速度不同，密度之比不等于到达的比例。和振动与波的区别：那里的$r$、$\tau$（`reflection-transmission#def-coefficients`）是位移之比，这里是概率之比，对应它们的模平方再乘速度比。
  3. 势阶：$x<0$时$V=0$，$x>0$时$V=V_0$。定理（`thm-potential-step`）：$E>V_0$时$R=\Bigl(\frac{k_1-k_2}{k_1+k_2}\Bigr)^2$，$T=\frac{4k_1k_2}{(k_1+k_2)^2}$，$V_0$可正可负。和弦的$r=\frac{Z_1-Z_2}{Z_1+Z_2}$一个样子（`reflection-transmission#thm-reflection`）。$E<V_0$时$R=1$，$x>0$处仍有按$e^{-\kappa x}$衰减的一截。
  4. $\delta$势：定理（`thm-delta-scattering`）：$V=-\alpha\delta(x)$，$T=\frac1{1+\frac{m\alpha^2}{2\hbar^2E}}$。$\alpha$换成$-\alpha$，$T$不变：一堵无限高、无限薄的墙也能过去。旁白链 `tunneling`。
  5. 定理（`thm-flux-conservation`）：$R+T=1$，因为定态的$j$处处一样（`stationary-states` 第 6 题，这里用两行再证一次）。
- 例题：
  - 例 1（中子在镍镜上）：镍对慢中子相当于高约 252 neV 的势阶。300 neV 的中子垂直射来，反射多少？能量低于 252 neV 呢？$\frac{k_2}{k_1}=0.40$，$R\approx0.184$；全反射。对应的速度约 6.9 m/s。白话：慢到这种程度的中子能像水一样装在瓶子里。
  - 例 2（掉进金属）：动能 1.0 eV 的电子垂直射到金属表面，里面的势能低约 10 eV。按陡的势阶算，被弹回多少？$\frac{k_2}{k_1}=\sqrt{11}$，$R\approx0.288$。白话：往下掉，照样弹回近三成。写明真实的表面不是陡的，实际小一些。
- 几何图像：`function-plot`，$R$、$T$随$\frac E{V_0}$变；另一条画$\delta$势的$T$，滑块$\alpha$。
- 术语：进表 `reflection-coefficient`、`transmission-coefficient`。「势阶」只加锚点。
- 题目草案：
  1. 易：$E=2V_0$，$V_0>0$的势阶，$R$是多少？0.0294。
  2. 易，多选，选 A、B、D：A「定态的入射流等于反射流和透射流之和」；B「$E>V_0>0$时，透射波的振幅可以比入射波的大」；C「任何情形下$T$都等于透射波和入射波振幅之比的平方」；D「$\delta$势的$\alpha$变号，$T$不变」；E「$E<V_0$时，$x>0$处找不到粒子」。
  3. 中（情境）：把晶体里一个杂质看成$\delta$势阱，它能束缚住电子，束缚能 0.10 eV。能量 0.30 eV 的电子打过来，$T$是多少？$\frac1{1+\frac{0.10}{0.30}}=0.750$。要自己看出$\frac{m\alpha^2}{2\hbar^2}$就是束缚能。
  4. 中（情境）：100 neV 的超冷中子射到镍上，波函数伸进镍里多深（$\frac1\kappa$，nm）？中子的$\frac{\hbar^2}{2m}\approx2.07\times10^4\,\mathrm{neV\cdot nm^2}$。11.7。
  5. 难：两边远处的势能不同、中间任意（实的）。用同一个$E$的两个解的朗斯基行列式，证明从左射来和从右射来的$T$相等。
  6. 难（情境）：两级势阶$0\to V_2\to V_3$，中间一层宽$d$。证明$k_2=\sqrt{k_1k_3}$、$k_2d=\frac\pi2$时$R=0$。这和镜头上的增透膜是一个道理（光学 `thin-film-interference` 不在链上，带链接当旁白，推导自己从衔接条件做）。
  7. 思考（情境）：1959 年泽尔多维奇提出可以把极慢的中子装在瓶子里，现在中子的寿命就是这样量的。为什么室温的中子装不住，把它掠着表面射过去却又能被全反射（中子导管）？起作用的是哪一部分动能？
  8. 思考：势阶的$R$里没有$\hbar$，也没有质量，那为什么汽车从来不会在悬崖边被弹回来？「陡」要和什么长度比？
- 误区候选：「$E>V$就一定过得去」。
- 篇幅风险：中（52）。势垒、隧穿、共振透射全部留给 `tunneling`。

### 3.17 `oscillator-series` 量子谐振子：级数解法

- 这一节要回答的问题（建议）：谐振子的定态方程，$E$取$0.49\hbar\omega$、$0.51\hbar\omega$都解得出来，画出来却一个往上翘、一个往下栽。偏偏$0.50\hbar\omega$两边都收得住。能量为什么非取这几个值不可，是方程的要求，还是别的要求？
- 讲解主线：
  1. 去掉单位：$\xi=\frac x\ell$，$\varepsilon=\frac{2E}{\hbar\omega}$（$\ell$见 `oscillator-ladder#def-oscillator-length`），$\psi''=(\xi^2-\varepsilon)\psi$。
  2. 看远处：$\psi\approx e^{\pm\xi^2/2}$，只能要减号；剥掉它，$\psi=h(\xi)e^{-\xi^2/2}$，$h''-2\xi h'+(\varepsilon-1)h=0$（`def-hermite-equation`）。为什么剥：不剥，递推是三项的，看不出什么时候停。
  3. $\xi=0$是常点（`series-solutions#def-ordinary-point`、`#thm-series-solution`），递推$a_{j+2}=\frac{2j+1-\varepsilon}{(j+1)(j+2)}a_j$。
  4. 定理（`thm-hermite-termination`）：可归一化当且仅当级数截断，$\varepsilon=2n+1$，即$E_n=\bigl(n+\frac12\bigr)\hbar\omega$，和升降算符得到的一样。证明思路：不截断时$j$很大$\frac{a_{j+2}}{a_j}\approx\frac2j$，和$e^{\xi^2}$的系数一样，$\psi\sim e^{+\xi^2/2}$；完整的在第 5 题。
  5. 定义（`def-hermite-polynomial`）：截断得到的$n$次多项式，规定最高次项是$2^n\xi^n$，记作$H_n$；列$H_0$到$H_4$。$\psi_n=\frac1{\sqrt{2^nn!\sqrt\pi\,\ell}}H_n(\xi)e^{-\xi^2/2}$（归一化系数由 `oscillator-ladder` 的$\hat a_+$得到，这里不另证）。概率论里还有一种少了$2^n$的约定，说一句。
  6. 量子化从哪里来：方程对每个$E$都有解，挑出$E_n$的是「在远处收得住」。$n$大时$\lvert\psi_n\rvert^2$的平均靠近经典的$\frac1{\pi\sqrt{A^2-x^2}}$，两头多、中间少。
- 例题：
  - 例 1（离子阱）：铍离子（9.012 u）在频率 11.2 MHz 的阱里，$\ell\approx10.0\,\mathrm{nm}$。用递推求$n=2$的波函数，节点在哪里？$H_2=4\xi^2-2$，$\xi=\pm\frac1{\sqrt2}$，$x\approx\pm7.1\,\mathrm{nm}$。1996 年有人真把离子放到这样的状态里、量出了它。
  - 例 2（打靶法）：$\varepsilon=0.98$、1.02，从$\xi=0$、$\psi=1$、$\psi'=0$往右数值积分，$\xi=3$、4 处各是多少？$E=0.49\hbar\omega$：0.30、6.9；$0.51\hbar\omega$：$-0.27$、$-6.7$。白话：$E$从偏小调到偏大，尾巴从朝上翻到朝下，中间必有一个值正好收住；数值上就这样找能级。
- 几何图像：`function-plot`，(1) 用级数部分和画$\psi$，滑块$\varepsilon$，看尾巴翻转（部分和取 60 项，画到$\lvert\xi\rvert\le4$）；(2)$\lvert\psi_n\rvert^2$和经典分布，滑块$n$（$H_n$用$\sum_{k}$的显式公式写）。
- 术语：「厄米多项式」「厄米方程」只加锚点、括注英文；`oscillator-ladder` 只当旁白提。要是第二节当名词用再进表。
- 题目草案：
  1. 易：$\varepsilon=9$，$a_0=1$，求$a_2$、$a_4$。$[-4,\frac43]$。
  2. 易，多选，选 A、C：A「$H_5$只含奇次幂」；B「$E\ne\bigl(n+\frac12\bigr)\hbar\omega$时，定态方程没有解」；C「$\psi_4$有 4 个节点」；D「不截断的级数要丢掉，是因为它不收敛」；E「$H_n(\xi)$本身就是归一化的波函数」。
  3. 中（情境）：例 1 的离子处在$n=2$，$\ell$取 10.0 nm，$x=0$处的概率密度（$\mathrm{nm^{-1}}$）。$\frac1{2\sqrt\pi\,\ell}\approx0.0282$。
  4. 中（情境）：困住原子的光阱是谐振子势，在正中间再打一道很强的蓝光，像立起一堵穿不过去的墙，原子只能待在$x>0$。从下往上第 3 个能级是多少$\hbar\omega$？5.5。
  5. 难：严格证明不截断的级数给出不可归一化的$\psi$（比较$\frac{a_{j+2}}{a_j}$和$e^{\beta\xi^2}$的系数，$\frac12<\beta<1$）。
  6. 难：令$G_n=(-1)^ne^{\xi^2}\dv{^n}{\xi^n}e^{-\xi^2}$。证明它是最高次项为$2^n\xi^n$的$n$次多项式，满足厄米方程，所以就是$H_n$；分部积分证明$\int H_mH_ne^{-\xi^2}\dd\xi=0$（$m\ne n$）。
  7. 思考（情境）：计算机里的格子有限，只能规定$\lvert x\rvert=L$处$\psi=0$，在盒子里解谐振子。算出来的最低几个能级和真的差多少，取决于什么？要第 50 个能级，$L$该怎样加大？这对「量子化来自边界条件」这句话说明什么？
  8. 思考（情境）：氯化氢吸收的红外波数约是 2886、5668、$8347\,\mathrm{cm^{-1}}$，大致是一、二、三倍，又差一点。谐振子预言什么？差的那一点说明真实的势能曲线在谷底两边怎样？能级会不会一直有下去？
- 误区候选：「升降算符和级数得到的是两套不同的状态」。
- 篇幅风险：中（50）。

### 3.18 `hydrogen-energy-levels` 氢原子的能级

- 这一节要回答的问题（建议）：玻尔的图像是错的，电子并不绕圈，可他算出的$-\frac{13.6\,\mathrm{eV}}{n^2}$偏偏对。正确的方程怎样得到同一个公式？还多出了什么是玻尔没有的？
- 讲解主线：
  1. 方程：$V=-\frac{e^2}{4\pi\varepsilon_0r}$，$E<0$，$\kappa=\frac{\sqrt{-2\mu E}}\hbar$，$\rho=\kappa r$，$u''=\Bigl[1-\frac{\rho_0}\rho+\frac{l(l+1)}{\rho^2}\Bigr]u$，$\rho_0=\frac{\mu e^2}{2\pi\varepsilon_0\hbar^2\kappa}$（`central-potentials#thm-radial-equation`）。
  2. 两头：远处$e^{-\rho}$，近处$\rho^{l+1}$（`central-potentials` 第 5 步），剥掉：$u=\rho^{l+1}e^{-\rho}v(\rho)$。
  3. 递推：$c_{j+1}=\frac{2(j+l+1)-\rho_0}{(j+1)(j+2l+2)}c_j$。$\rho=0$是正则奇点，级数解由 `frobenius#thm-frobenius` 保证。
  4. 不截断时$v\sim e^{2\rho}$，不能归一化；截断要$\rho_0=2n$，$n=j_{\max}+l+1$。定理（`thm-hydrogen-levels`）：$E_n=-\frac{\mu e^4}{2(4\pi\varepsilon_0)^2\hbar^2n^2}$，和 `bohr-model#thm-bohr-levels` 一样（那里原子核不动时$\mu=m_{\mathrm e}$）。
  5. 定义（`def-principal-quantum-number`，主量子数）：$n=1,2,3,\dots$；$l=0,\dots,n-1$；$m=-l,\dots,l$。定理（`thm-hydrogen-degeneracy`）：能级$E_n$的简并度是$n^2$（$\sum(2l+1)$）。记法 1s、2s、2p、3d（s、p、d、f 对应$l=0,1,2,3$）。连同自旋是$2n^2$，见以后，这里只说一句。
  6. 对照玻尔：能级一样；玻尔基态的角动量是$\hbar$，这里基态$l=0$；玻尔每个$n$只有一个状态。$l$不同能量却相同，靠的是势正好是$\frac1r$，稍微一改就分开（第 6 题），多电子原子里就不同了（例 2）。不写「$\frac1r$特有的」：各向同性的三维谐振子也有$l$不同能量相同的状态。
  7. 定态为什么不辐射（接 `bohr-model:80`）：定态的概率密度不随时间变（`stationary-states#thm-stationary`），没有来回晃的电荷；基态下面没有更低的能级，塌缩无处可去。那激发态为什么还会自己跃迁：要把电磁场也量子化才讲得清，见以后的辐射跃迁一节，这里不证。
- 例题：
  - 例 1（砷化镓里的施主）：砷化镓晶体里一个镓原子换成硅，多出一个电子，被多出的一个正电荷拉着。晶体把吸引力减为$\frac1{12.9}$，电子的有效质量是$0.067m_{\mathrm e}$。求电离能和「玻尔半径」。$13.6\times\frac{0.067}{12.9^2}\approx5.5\,\mathrm{meV}$，$\frac{12.9}{0.067}a_0\approx10\,\mathrm{nm}$。实测约 6 meV（写稿时核）。「有效质量」在 `finite-well` 起名，那一节不在这里的链上，这里当已知、自己说一句。白话：一个巨大的氢原子，以 10 nm 为半径的球里有约二十万个晶格原子，室温就足够把它电离，这就是掺杂能导电的原因。
  - 例 2（钠和氢）：钠最外层电子的能级：3s$-5.14$、3p$-3.04$、3d$-1.52$ eV；氢的$n=3$都是$-1.51$ eV。为什么钠按$l$分开，3d 几乎不分？3p 到 3s 放什么光？$l$小的状态能钻到内层电子里面，感到更强的吸引（近处$\rho^{l+1}$）；590 nm 的黄光，路灯的颜色。
- 几何图像：SVG，氢的能级图按$l$分列（每列写$2l+1$），旁边并排钠的。
- 术语：进表 `principal-quantum-number`；「电离能」进表（`definedIn` `bohr-model#def-ionization-energy`）。s、p、d、f 只加锚点。
- 题目草案：
  1. 易（情境）：2012 年的诺贝尔物理学奖工作里，阿罗什用$n=50$、$l$取最大值的原子（最外层电子像氢里的电子）。这样的$l$，$m$有几种取法？$n=50$的氢能级不计自旋的简并度是多少？$[99,2500]$，`exact`。
  2. 易，多选，选 A、C、D：A「$n=3$时$l$可以取 0、1、2」；B「有$n=2$、$l=2$的状态」；C「不计自旋，$n=4$的能级简并度是 16」；D「$\mathrm{He^+}$里，2s 和 2p 的能量按这一节的方程相同」；E「任何中心势里，$n$相同、$l$不同的状态能量都相同」。
  3. 中：$n=3$、$l=0$，$c_0=1$，求$c_1$、$c_2$。$[-2,\frac23]$。
  4. 中（情境）：$\mu$子素由一个正$\mu$子（质量是电子的 206.77 倍）和一个电子组成。按这一节的公式求 1s 到 2s 的能量差对应的频率，以$10^{15}\,\mathrm{Hz}$为单位，保留四位有效数字。2.456（实测 2.4555）。`rel: 5e-4`。取$cR_\infty=3.28984\times10^{15}\,\mathrm{Hz}$。
  5. 难：证明不截断的$v$增长得比$e^{(2-\delta)\rho}$快（任取$0<\delta<1$），所以$u$不能归一化。
  6. 难：势能多一小项$\frac{\hbar^2b}{2\mu r^2}$（$b>0$）。证明能级变成$-\frac{\text{常数}}{(n_r+l'+1)^2}$，$l'(l'+1)=l(l+1)+b$，$n_r$是节点数；于是同一个$n$、不同$l$的能级分开，$l$小的升得多。
  7. 思考（情境）：1926 年初，泡利赶在薛定谔之前，用矩阵力学解出了氢原子，靠的是经典力学里一个多出来的守恒量：开普勒椭圆的长轴方向不变。经典里什么势能让椭圆不闭合、长轴转动（第 6 题那一项呢）？这和「$l$不同能量相同」有什么关系？
  8. 思考（情境）：射电望远镜在星际空间看到过$n$大到几百的氢原子。这样的原子有多大（大小约$n^2a_0$）？相邻能级差多少？为什么地面上的气体里找不到？
- 误区候选：「$n$越大，$l$就越大」；「量子力学证明了玻尔是对的」。
- 篇幅风险：**高（60）**。退路：第 5 步 s、p、d、f 的来历不讲；例 2 的光谱一句带过。

### 3.19 `measurement` 测量与统计诠释

- 这一节要回答的问题（建议）：两片互相垂直的偏振片中间斜插一片，原来透不过的光又透过来了，光学里用光强算过这件事（光学 `polarization` 例 1，不在链上，读者多半读过）。现在把光调弱，一次只来一个光子。光子不能透过一半，它要么整个过去，要么整个不过去。中间那片到底对它做了什么？
- 讲解主线：
  1. 公设（`def-measurement-rule`）：$\hat A$的本征态$\ket{a_n}$正交规范、能展开每个状态，状态$\ket\psi$（归一化）里测$A$，结果只能是某个$a_n$，概率是$\lvert\braket{a_n}\psi\rvert^2$；同一个本征值有几个本征态时，把它们的加起来。到这里$c_n$才有了概率的意思，回头看`stationary-states#thm-general-solution`、`infinite-well`。
  2. 定理（`thm-measurement-average`）：概率之和是 1，$\sum_na_n\lvert c_n\rvert^2=\langle\psi|\hat A|\psi\rangle$，和 `momentum-operator` 的期望值是一回事（离散型的期望 `expectation#def-expectation`）。
  3. 公设（`def-collapse`，波函数的坍缩）：测得$a_n$以后，状态变成$\ket\psi$在$a_n$的本征空间上的投影，再归一化。为什么非这样不可：马上再测一次，结果总和刚才一样。边界情况：把粒子吸收掉的测量（照相底片）不留下状态，这一条管不到。
  4. 连续的情形：玻恩规则（`wavefunction#def-born-rule`）是测位置的特例；测动量的概率密度见以后的动量表象。
  5. 统计诠释：概率说的是许多个同样准备的系统。对一个系统只测一次，得不到$\ket\psi$（第 7 题）。
  6. 先测$A$再测$B$再测$A$，第二次的$A$可以和第一次不同。
  7. 两套规则：不测量时照薛定谔方程连续、确定地变，测量时突变、随机。为什么有两套、什么算测量，有多种诠释，各种诠释给出的概率都一样，这里不讲。
- 例题：
  - 例 1（三片偏振片）：光子的偏振是两能级系统，$\ket\theta=\cos\theta\ket x+\sin\theta\ket y$，偏振片测的是「沿不沿$\theta$」。沿$x$的光子过$45^\circ$的片，再过沿$y$的片，通过的概率？$\frac12\cdot\frac12=\frac14$；自然光过三片是$\frac18$。没有中间那片是 0。白话：中间那片不是拦，是把状态换掉。和光学 `polarization#thm-malus` 一类的说法对得上（旁白）：那里算的是光强，这里算的是一个光子的概率，别再按光强推一遍。
  - 例 2（中微子）：反应堆放出的是$\ket{\nu_e}=\cos\theta\ket1+\sin\theta\ket2$，$\ket1$、$\ket2$是能量略有不同的定态，$E_2-E_1\approx\frac{\Delta m^2c^4}{2E}$（当已知）。求走了$L$以后仍被测成$\nu_e$的概率，$L=180\,\mathrm{km}$、$E=4.0\,\mathrm{MeV}$、$\sin^22\theta=0.85$、$\Delta m^2c^4=7.5\times10^{-5}\,\mathrm{eV^2}$。$P=1-\sin^22\theta\,\sin^2\frac{\Delta m^2c^3L}{4\hbar E}$，相位约 4.28，$P\approx0.30$。白话：少掉的七成没有消失，变成了测不到的另一种。日本 KamLAND 在平均约 180 km 处看到的正是这样的减少（实验里能量有一个范围，平均下来约六成留下）。
- 几何图像：SVG，平面上的状态矢量，依次投影到$45^\circ$、$90^\circ$的轴上，标出每一步的长度；和直接投影到$90^\circ$得 0 对照。
- 术语：进表 `wave-function-collapse`。「统计诠释」只加锚点；「本征空间」用线性代数的特征空间，括注。
- 题目草案：
  1. 易：$\ket\psi=\frac13\ket1+\frac{2i}3\ket2-\frac23\ket3$，$\ket n$的能量是$n^2E_1$。测得能量高于$E_1$的概率。$\frac89\approx0.889$。
  2. 易，多选，选 D、E：A「测得$a_1$，说明测量以前就处在$\ket{a_1}$」；B「测量以后等一会儿，状态会自己变回测量以前的样子」；C「测一次，读数就是$\expval A$」；D「测得$a_n$（没有简并）以后立刻再测，还得$a_n$」；E「单次测量的结果总是$\hat A$的一个本征值」。
  3. 中：无限深势阱里$t=0$时$\ket\psi=\frac{\ket1+\ket2}{\sqrt2}$，在左半边找到粒子的概率。$\frac12+\frac4{3\pi}\approx0.924$。
  4. 中（情境）：方解石晶体把一束光按两个互相垂直的偏振方向分成两束。沿$x$偏振的光子射到方解石上，晶体的两个方向是$30^\circ$、$120^\circ$；两束出来以后各自再测「沿不沿$x$」。不管走的是哪一束，最后测得沿$x$的概率一共是多少？$\cos^430^\circ+\sin^430^\circ=0.625$。解答点出：要是两束没有被分辨、又原样合起来，概率是 1。
  5. 难（情境）：沿$x$的光子依次过$N$片偏振片，每片比前一片多转$\frac{90^\circ}N$。求通过的概率，证明$N\to\infty$时趋于 1。1990 年有人对离子做了类似的实验：看得越勤，状态越不变（量子芝诺效应）。$N=10$时约 0.78。
  6. 难：$\hat A$的一个本征值有两重。证明测得它以后的状态和在这个二维空间里选哪组正交规范基无关；要是换成能把两个状态分开的更细的测量，前后两次粗的测量结果还一样吗？
  7. 思考（情境）：只有一份未知的$\ket\psi$，能不能测出它是什么？能不能先复制很多份再测？1984 年的 BB84 密码怎样利用「测了就会改变」让窃听者露馅？
  8. 思考（情境）：$\mathrm{C_{70}}$分子的干涉条纹，加进一点气体就变淡。气体分子没有「意识」，也没有人看，算不算测量？这对「观察者的意识使波函数坍缩」的说法说明什么？
- 误区候选：「测量前粒子其实有确定的值，只是我们不知道」（写明：这句话不能只凭这一节驳倒，两能级的例子只说明它不能这么简单；详细的见以后的纠缠一节）；「坍缩要花时间传过去」不写。
- 篇幅风险：中（52）。

### 3.20 `tunneling` 势垒与隧穿

- 这一节要回答的问题（建议）：扫描隧道显微镜的针尖离样品不到 1 nm，中间是真空，电子的能量不够跳过去，却有电流。针尖再靠近 0.1 nm，还不到半个原子的距离，电流就大了将近十倍。电子是怎么过去的，为什么对距离这样敏感？
- 讲解主线：
  1. 设定：$0<x<a$处$V=V_0$，两边为 0（`def-potential-barrier`，势垒）。$0<E<V_0$时垒里是$e^{\pm\kappa x}$两项都要（垒有尽头）。
  2. 定理（`thm-barrier-transmission`）：$T=\Bigl[1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}\Bigr]^{-1}$，$\kappa=\frac{\sqrt{2m(V_0-E)}}\hbar$。两处衔接，四个方程，思路写出来，完整的在第 5 题。双曲函数 `hyperbolic-functions#def-hyperbolic`。
  3. 定义（`def-tunneling`，隧穿效应）：$E<V_0$时仍有$T>0$。边界情况：$T$总小于 1；$a\to\infty$时趋于 0，回到势阶。
  4. 厚的垒：$\kappa a\gg1$时$T\approx\frac{16E(V_0-E)}{V_0^2}e^{-2\kappa a}$。指数最要紧：质量、垒高在根号里，宽度直接在指数上。不是方的垒，切成薄片，把$\kappa$沿途累加，见以后的 WKB 近似（$\alpha$衰变在那里讲，这里一句也不提）。
  5. $E>V_0$：$\kappa=ik_2$，$\sinh^2$变成$-\sin^2$，$T=\Bigl[1+\frac{V_0^2\sin^2k_2a}{4E(E-V_0)}\Bigr]^{-1}$。$k_2a=n\pi$时$T=1$，叫共振透射（只加锚点）。$V_0$换成负的，就是方阱上方的散射。
  6. 不是什么：粒子出来时能量和进去时一样，没有「借能量」；「在垒里花了多少时间」没有公认的答案，这里不讲。
- 例题：
  - 例 1（扫描隧道显微镜）：逸出功约 4.5 eV，电子的能量就在垒顶下面这么多。间隙加大 0.10 nm，电流变成原来的几分之一？$2\kappa\approx21.7\,\mathrm{nm^{-1}}$，$e^{-2.17}\approx\frac1{8.8}$。白话：表面高低差百分之几纳米，电流就看得出，所以能「看见」原子。1981 年宾尼希和罗雷尔。
  - 例 2（氧化层能多薄）：晶体管的栅极和硅之间隔着二氧化硅，垒高约 3.1 eV，氧化层里电子的有效质量取$0.5m_{\mathrm e}$。厚 3.0 nm 和 1.5 nm，$e^{-2\kappa a}$各多大？$\kappa\approx6.4\,\mathrm{nm^{-1}}$；$2\times10^{-17}$、$5\times10^{-9}$。白话：减薄一半，漏过去的机会涨到约两亿倍；2007 年前后厂家换用能做厚的材料，就是为了这个。闪存反过来利用它：隧道氧化层厚约 8 nm，存进去的电荷能留十年。
- 几何图像：`function-plot`，(1)$\lg T$或$T$随$\frac E{V_0}$，滑块$\kappa_0a$，看指数和共振；(2) SVG 画穿过势垒的波：入射侧起伏大、垒里衰减、出来以后起伏小而波长不变。
- 术语：进表 `quantum-tunneling`。「势垒」「共振透射」只加锚点。
- 题目草案：
  1. 易：$E=3.0\,\mathrm{eV}$的电子射向高 5.0 eV、宽 0.500 nm 的势垒，用厚垒的近似求$T$，以$10^{-3}$为单位。2.74（精确 2.736）。
  2. 易，多选，选 A、B、C：A「隧穿出来的粒子，能量和原来一样」；B「$\kappa a\gg1$时，垒的宽度加倍，$e^{-2\kappa a}$变成原来的平方」；C「$E>V_0$时，也可能有一部分被反射」；D「能量、势垒都相同，质子比电子容易隧穿」；E「$E<V_0$时，在垒里找不到粒子」。
  3. 中（情境）：1921 年冉绍尔发现，某个能量附近的慢电子穿过氩气几乎不被挡住。把一个原子看成深 10.0 eV、宽 0.500 nm 的方阱，求使$T=1$的最低能量（eV）。$n=3$：$9\times1.504-10.0\approx3.54$。解答写明一维方阱只是个比方，真实的在 1 eV 以下。
  4. 中（情境）：针尖每退后 0.10 nm，$\ln I$减小 2.20。按例 1 的模型，样品的逸出功是多少 eV？4.61。
  5. 难：写出四个衔接条件，推出$T$。
  6. 难：(1)$E\to V_0$时$T\to\Bigl(1+\frac{mV_0a^2}{2\hbar^2}\Bigr)^{-1}$；(2)$a\to0$、$V_0a=\alpha$不变时，$T$趋于 `scattering-states#thm-delta-scattering` 的结果。
  7. 思考（情境）：1928 年福勒和诺德海姆解释了为什么冷的金属在强电场里也会放出电子。电场把势垒从「台阶」变成三角形，厚度约$\frac{W_0}{eF}$（$F$是场强）。要让厚度降到 1 nm，$F$要多大？为什么实际用的是极尖的针？电流随$F$大致怎样变？
  8. 思考（情境）：两块玻璃棱镜斜面贴近到几百纳米，本该全反射的光有一部分穿了过去，叫受抑全反射。空气里的场按$e^{-\kappa z}$衰减、$\kappa=\frac{2\pi}{\lambda_0}\sqrt{n_1^2\sin^2\theta_{\mathrm I}-1}$，见电磁学[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)第 6 题，题干写成已知。和电子隧穿逐项对应：什么对应$V_0-E$，什么对应$a$？哪一点不能对应？
- 误区候选：「隧穿的粒子向真空借了能量，出来再还」；「$T$很小就等于 0」。
- 篇幅风险：中（52）。

### 3.21 `hydrogen-wavefunctions` 氢原子的波函数

- 这一节要回答的问题（建议）：玻尔说基态的电子在离核$0.053\,\mathrm{nm}$的圆上。量子力学算出来，$\lvert\psi\rvert^2$最大的地方却正是原子核所在的那一点。电子到底最常在哪里？
- 讲解主线：
  1. 波函数：$\psi_{nlm}=R_{nl}(r)Y_l^m(\theta,\varphi)$，由递推写出$R_{10}$、$R_{20}$、$R_{21}$，列表（$a_0$是原子核不动时的玻尔半径；计入核的运动要乘$\frac{m_{\mathrm e}}\mu$，说一句）。拉盖尔多项式只起名。
  2. 定义（`def-radial-probability-density`）：$D(r)=r^2\lvert R_{nl}\rvert^2=\lvert u\rvert^2$，$D(r)\dd r$是电子在$r$到$r+\dd r$的球壳里的概率。为什么乘$r^2$：球壳的体积是$4\pi r^2\dd r$（`cylindrical-spherical#thm-spherical`）。
  3. 定理（`thm-ground-state-radius`）：基态$D=\frac{4r^2}{a_0^3}e^{-2r/a_0}$，在$r=a_0$处最大（最概然半径），$\expval r=\frac32a_0$。回答开头：每单位体积，核那里最密；每单位半径，$a_0$处最多。两句都对。
  4. 对应玻尔：$l=n-1$的状态，$D$只有一个峰，在$n^2a_0$，$n$越大越窄（第 5 题）。接 `matter-waves:71` 的「电子并不沿轨道走」。
  5. 形状：定义（`def-electron-cloud`，电子云：用疏密画$\lvert\psi\rvert^2$的图；它是概率的图，不是电子的碎片）和（`def-atomic-orbital`，原子轨道：单个电子的定态波函数，和圆周轨道无关）。节面：径向的球面$n-l-1$个，角向的$l$个。$p_x$、$p_y$是$Y_1^{\pm1}$的组合（`spherical-harmonics` 的表）。
  6. 原子核里：$l=0$的状态在$r=0$不为 0，$\lvert\psi_{100}(0)\rvert^2=\frac1{\pi a_0^3}$；电子在半径$b\ll a_0$的核里的概率约$\frac43\bigl(\frac b{a_0}\bigr)^3$，和$a_0$的立方成反比，兑现 `bohr-model` 第 6 题（3）。
- 例题：
  - 例 1（1s）：基态的电子离核超过$2a_0$的概率？$13e^{-4}\approx0.238$。白话：能量$-13.6\,\mathrm{eV}$的经典电子最远只能到$2a_0$，可有近四分之一的机会在外面。
  - 例 2（2s 和 2p）：2s 的$D$在哪里最大？在$r<a_0$里的概率，2s、2p 各多少？2s 的两个峰在$(3\mp\sqrt5)a_0\approx0.76a_0$、$5.24a_0$，外面的高；0.034、0.0037。白话：2s 有一个小的内峰，钻得进内层，所以多电子原子里 2s 比 2p 低，接 `hydrogen-energy-levels` 例 2。
- 几何图像：`function-plot` 画$D(r)$，三条曲线 1s、2s、2p（或滑块选$n$、$l$）；SVG 画 1s、2s、2p、3d 的截面，用几档疏密的点或同心色阶（点用固定随机数按$\lvert\psi\rvert^2$撒，图注说明）。
- 术语：进表 `radial-probability-density`、`electron-cloud`、`atomic-orbital`。「最概然半径」只加锚点。
- 题目草案：
  1. 易（情境）：氢的 21 厘米谱线（1420.4 MHz；写 1420 时答案正好是 177.5，三位怎样取舍有两可）来自电子和质子的磁矩在同一点上的作用，频率正比于$\lvert\psi(0)\rvert^2$。处在 2s 的氢原子，这条线应在多少 MHz？178（$\frac18$；实测 177.6）。
  2. 易，多选，选 B、C：A「1s 的$\lvert\psi\rvert^2$在$r=a_0$处最大」；B「2s 有一个球面，电子在上面的概率密度处处是 0」；C「2p 的$\lvert\psi\rvert^2$在原子核处是 0」；D「1s 的$\expval r$是$a_0$」；E「$2p$的三个状态，电子云都是球形」。
  3. 中：1s 的电子在$r<a_0$里的概率。$1-5e^{-2}\approx0.323$。
  4. 中（情境）：质子的半径约 0.84 fm，1s 的电子在质子里面的概率，以$10^{-15}$为单位。5.33。
  5. 难：$l=n-1$时$R\propto r^{n-1}e^{-r/(na_0)}$。求$D$的峰、$\expval r$、$\frac{\sigma_r}{\expval r}=\frac1{\sqrt{2n+1}}$，说明$n$很大时像一条窄的圆环带，回到玻尔。
  6. 难：对 1s 算$\expval{\frac1r}$，证明$\expval V=2E$、$\expval K=-E$，和玻尔圆轨道的关系一样。
  7. 思考（情境）：铍-7 靠原子核抓走一个电子来衰变，它的半衰期会随化合物变，差到约 1%。别的放射性几乎不随化学环境变，为什么它可以？主要抓走的是哪种$l$的电子？
  8. 思考（情境）：2013 年有人用放大的办法拍到了氢原子波函数的环。相机上每次只有一个亮点，图是攒了很多个原子得到的。这张照片拍到的是「一个电子的样子」吗？它和 1989 年双缝的条纹有什么相同？
- 误区候选：「电子云是电子被打散成的雾」；「节面处概率是 0，电子就过不去」。
- 篇幅风险：中（56）。不讲角动量、磁矩、选择定则、自旋。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

锚点都用脚本在文件里查过存在，条件读过原文。写稿时再核一遍。

| 引的 | 锚点 | 用在哪 | 条件要留意 |
| --- | --- | --- | --- |
| 概率密度、期望 | 概率论 `continuous-distributions#def-continuous-random-variable`、`#thm-density`、`#def-continuous-expectation` | `wavefunction`、`momentum-operator` | 密度除有限个点外连续、这些点处左右极限存在；$\lvert\psi\rvert^2$都满足。$\E(g(X))$的公式写在定义段后面，要$\int\lvert g\rvert f$收敛 |
| 离散型期望、方差公式 | `expectation#def-expectation`、`variance#thm-variance-formula` | `measurement`、`stationary-states` | 离散型；连续型的在 `continuous-distributions` 正文里说「照样成立」 |
| 正态分布、$3\sigma$ | `normal-distribution#def-normal-distribution`、`#thm-normal-moments`、`#thm-bell-area`、`#thm-three-sigma` | `uncertainty-wave-packets`、`free-particle`、`oscillator-ladder` | 那里的密度记$\varphi$，和方位角撞，这里不用这个字母 |
| 分离变量 | 偏微分方程 `separation-of-variables#def-separation-constant`、`#def-eigen`、`#thm-heat-series` | `stationary-states`、`infinite-well` | 那里$-X''=\lambda X$，$\lambda=\frac{2mE}{\hbar^2}$ |
| 傅里叶变换和反演 | `fourier-transform#def-fourier-transform`、`#thm-fourier-properties`、`#thm-fourier-derivative`，`fourier-inversion#thm-gaussian-transform`、`#thm-inversion`、`#thm-plancherel` | `uncertainty-wave-packets`、`free-particle` | 要绝对可积；普朗歇尔定理那里「不证」。那里正变换没有$\frac1{\sqrt{2\pi}}$ |
| 帕塞瓦尔 | 数学分析 `parseval#thm-parseval-continuous`；傅里叶级数 `fourier-series#thm-orthogonality`、`fourier-convergence#thm-fourier-uniform` | `infinite-well` | 实函数、周期$2\pi$；这里分实部虚部、换周期$2a$、奇延拓后连续 |
| 球谐函数 | `spherical-harmonics#def-spherical-harmonic`、`#thm-sh-eigen`、`#thm-sh-orthonormal`，`associated-legendre#def-spherical-laplacian`、`#thm-associated-solution` | `central-potentials`、`hydrogen-wavefunctions` | $Y_l^m$带$(-1)^m$，$P_l^m$不带；共轭写$Y^*$ |
| 复内积、厄米矩阵、谱定理 | 线性代数 `hermitian-unitary#def-complex-inner-product`、`#def-hermitian`、`#thm-hermitian-real`、`#def-unitary`、`#thm-hermitian-spectral` | `hilbert-space`、`observables` | 第二个变量线性，约定一致；共轭转置那里写$A\HT$，物理写$\hat A^\dagger$，这一批用不到$\dagger$ |
| 二阶线性方程 | 常微分方程 `second-order-linear#thm-solution-space`、`#def-wronskian`、`#thm-abel` | `bound-states`、`scattering-states` | 系数连续；$V$有跳跃时逐段用 |
| 级数解、正则奇点 | `series-solutions#def-ordinary-point`、`#thm-series-solution`，`frobenius#def-regular-singular-point`、`#def-frobenius`、`#thm-frobenius` | `oscillator-series`、`central-potentials`、`hydrogen-energy-levels` | 指标差是整数时第二个解可能带对数，丢掉的正是它 |
| δ 函数 | 单变量微积分 `dirac-delta#def-dirac-delta`、`#thm-sifting` | `delta-potential` | $f$在那一点附近连续；$\psi$连续，满足 |
| 分部积分 | `integration-by-parts#thm-parts-definite` | 各节 | 有限区间上导数连续；无穷区间取极限，边界项趋于 0 要写出来 |
| 积分号下求导 | 数学分析 `parameter-integrals#thm-leibniz-rule`、`#thm-leibniz-improper` | `schrodinger-equation`、`free-particle` | 后者要控制函数 |
| 群速度、波包 | 振动与波 `group-velocity#def-wave-packet`、`#def-group-velocity`、`#thm-envelope-velocity` | `uncertainty-wave-packets`、`free-particle` | $\omega(k)$取实数；相位差一个共轭；宽度按$\frac1e$量 |
| 弦的反射 | `reflection-transmission#def-coefficients`、`#thm-reflection` | `scattering-states` | 是位移之比 |
| 有效势、转折点、约化质量 | 牛顿力学 `central-forces#def-effective-potential`、`energy-diagrams#def-turning-point`、`two-body-problem#def-reduced-mass` | `central-potentials`、`finite-well`、`oscillator-ladder` | 那里势能写$U$ |
| 德布罗意关系、玻尔能级 | `matter-waves#def-de-broglie`、`bohr-model#thm-bohr-levels`、`#def-transition`、`#def-ionization-energy`、`#def-bohr-radius` | 各节 | 玻尔能级那条的条件是原子核不动 |

这一批自己给后面的节备好的（写稿时锚点照这里起，改名要报）：`thm-probability-conservation`、`thm-two-wave-current`、`def-commutator`、`thm-stationary`、`thm-stationary-orthogonal`、`thm-general-solution`、`thm-uncertainty`、`thm-gaussian-spreading`、`thm-matching`、`thm-nondegenerate`、`thm-parity`、`thm-nodes`、`thm-box-levels`、`def-degeneracy`、`thm-derivative-jump`、`def-ladder-operators`、`thm-oscillator-levels`、`thm-radial-equation`、`def-hermitian-operator`、`thm-hermitian-eigen`、`thm-orthonormal-expansion`、`def-reflection-transmission`、`thm-barrier-transmission`、`thm-hydrogen-levels`、`thm-hydrogen-degeneracy`、`def-measurement-rule`、`def-collapse`。

### 4.2 已写小节里指向这一批的各处

| 哪里 | 说了什么 | 落在 |
| --- | --- | --- |
| `matter-waves:53` | 强度按合振幅平方算的理由，见波函数 | `wavefunction` 第 1、3、5 步 |
| `matter-waves:71` | 电子并不沿轨道走，见氢原子的波函数 | `hydrogen-wavefunctions` 第 4 步 |
| `matter-waves:112`（误区 1） | 物质波描述的是什么 | `wavefunction` 第 2、3 步 |
| `matter-waves` 第 6 题 | 正式解法见无限深方势阱，能量一样 | `infinite-well` 第 2 步 |
| `matter-waves` 第 7 题（4） | 波包、群速度，见波包与不确定关系 | `uncertainty-wave-packets` 第 1 步起头，算在 `free-particle` 第 3 步 |
| `bohr-model:80` | 定态为什么不辐射，到氢原子的能级以后才有解释 | `hydrogen-energy-levels` 第 7 步 |
| `bohr-model` 第 6 题（3） | 电子出现在质子内部的机会和距离的立方成反比 | `hydrogen-wavefunctions` 第 6 步 |
| 线性代数 `hermitian-unitary:25`、`:57` | $\langle u\vert v\rangle$的约定；用厄米矩阵描述可观测量 | `hilbert-space`、`observables`。那句链的是 `hilbert-space`，而可观测量在 `observables` 讲；说「两条结论在那里都要用到」，谱定理在 `hilbert-space` 没用。收尾改链接（第 5 节） |
| 概率论 `expectation:142`（误区 3） | 期望值就是测量值的期望 | `momentum-operator` 第 1 步，说法一致 |
| 概率论 `classical-probability` 第 8 题 | 分得清、分不清的粒子 | 留给 `identical-particles`，这一批不碰 |
| 电磁学 `fresnel-equations` 第 6 题的参考解答（`problems.yaml:132`，网页上不显示） | 受抑全反射和粒子穿过势垒是一回事 | `tunneling` 第 8 题，换角度问「哪一点不能对应」。读者看不到参考解答，受抑全反射是什么要在题干里说 |
| 电磁学 `larmor-formula:42` | 经典的原子会塌缩，真实的原子为什么稳定 | `hydrogen-energy-levels` 第 7 步 |
| 分析力学 `hamilton-jacobi` 第 7 题、`action-angle-variables` 第 7 题、`poisson-brackets` 第 7 题、`charged-particle-lagrangian:64`、`:138` | 提到薛定谔方程、群速度、量子化规则、对易子、动量算符 | 各节当旁白接；这几题问过的不再原样问 |
| 分析力学 `small-oscillations` 第 8 题 | 能级的简并来自对称性 | `three-dimensional-box` 第 8 题问「反过来对不对」，不重复 |
| 偏微分方程 `spherical-harmonics:27` | 量子力学共轭写成$Y^*$ | 照写 |
| 振动与波 `group-velocity`、批次 27 决定第 4 条 | 波包的定义、两种宽度的换算 | `uncertainty-wave-packets` 第 1、3 步 |

### 4.3 记号和约定

1. **严格程度，全领域一个说法**（写进 `free-particle` 的讲解，别的节用一句话回指或照抄）：「这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。」只用在下面几件事上，各节不自造说法：
   - 「够好的波函数」：连续、分段光滑，$\psi$、$\psi'$、$x\psi$在无穷远处趋于 0 够快，使分部积分的边界项是 0。写成「设……」，当条件，不当结论（平方可积推不出它，`hilbert-space` 第 7 题）。
   - 平面波不能归一化：只用来叠加成波包，或算流的比值。$\delta$函数归一化不用，留给 `momentum-space`。
   - 无穷求和、积分和求导换次序：说明按物理的习惯做，能给条件的给条件。
   - 平方可积函数空间的完备：说一句要勒贝格积分。
   - 厄米和自伴：说一句差在定义域，不分；`observables` 第 6 题给一个分得出的例子。
   - 可观测量的本征态完备：有限维是定理，无穷维当公设。
   - 是定理而不证的，写「这是定理，这里不证」：给定初始波函数以后的$\psi$唯一、节点定理等。
2. 相位写$e^{i(kx-\omega t)}$，定态的时间因子$e^{-iEt/\hbar}$；和振动与波差一个共轭，`schrodinger-equation` 说一次。
3. 共轭写$\psi^*$。含时的波函数 `wavefunction`、`schrodinger-equation`、`momentum-operator` 写$\psi(x,t)$；从 `stationary-states` 起含时的写$\Psi(x,t)$，定态的空间部分写$\psi(x)$。
4. 算符戴帽：$\hat x$、$\hat p$、$\hat H$、$\hat K$、$\hat a_\pm$。期望值$\expval x$、$\expval p$不戴帽。傅里叶变换在数学那边也戴帽，所以波数空间的写$\tilde\psi(k)=\frac{\hat\psi(k)}{\sqrt{2\pi}}$，`uncertainty-wave-packets` 说一次。
5. 势能写$V$（前面的领域写$U$），电势仍写$\varphi$、不在这一批出现。能量$E$，动能$K$，$T$只表示透射系数，$R$只表示反射系数；氢原子里$R_{nl}(r)$是径向波函数，两处不在同一节。周期写$\tau$或用文字。
6. 质量写$m$；`central-potentials`、`hydrogen-energy-levels`、`hydrogen-wavefunctions` 里写$\mu$，$m$是磁量子数，电子质量$m_{\mathrm e}$。
7. $a$是阱宽、垒宽、盒子边长；$a_0$只是玻尔半径。$\ell$是谐振子的长度，$l$是角量子数，两个字母不在同一节。$\kappa$是衰减常数，$k$是波数。$\alpha$是$\delta$势的强度。
8. 概率写$P(\cdots)$或用文字，概率密度写$\lvert\psi\rvert^2$或$\rho$；氢原子的无量纲半径$\rho=\kappa r$只在 `hydrogen-energy-levels` 里，那一节的概率密度写$\lvert\psi\rvert^2$。概率流$j$，三维$\vb j$。标准差$\sigma_x$。概率论的$\E(X)$、$\Var(X)$只在说「就是概率论里的」时出现一次。
9. $n$从 1 起编号，谐振子从 0 起，每次说清。氢原子的节点数写$n_r$。
10. 用词：量子力学里说「本征值、本征态、本征函数」，数学里是「特征值、特征向量、特征函数」，`observables` 说一次是一回事；在它以前只说「定态、能级」。「矢量」不写「向量」。「算符」不写「算子」，拉普拉斯算子除外。「节点」是波函数的零点，驻波的叫「波节」。
11. 和热学那边：那边的$\kB T$、配分函数$Z$、温度$T$，这一批只在例题里用$\kB T$一次（室温 0.026 eV）。

### 4.4 术语表

新进表 51 条，`id` 前缀都是 `physics.quantum-mechanics.`：

| 节 | id（中文，英文） |
| --- | --- |
| `matter-waves`（已写，`def-de-broglie`） | `de-broglie-relations` 德布罗意关系 de Broglie relations |
| `bohr-model`（已写） | `frequency-condition` 频率条件 frequency condition（`def-transition`）；`ionization-energy` 电离能 ionization energy（`def-ionization-energy`） |
| `wavefunction` | `wave-function` 波函数；`born-rule` 玻恩规则 Born rule；`normalization` 归一化；`square-integrable` 平方可积 |
| `schrodinger-equation` | `schrodinger-equation` 薛定谔方程；`probability-current` 概率流 |
| `momentum-operator` | `expectation-value` 期望值；`operator` 算符；`momentum-operator` 动量算符；`commutator` 对易子 |
| `stationary-states` | `hamiltonian-operator` 哈密顿算符；`time-independent-schrodinger-equation` 定态薛定谔方程 |
| `uncertainty-wave-packets` | `wave-packet` 波包；`uncertainty-principle` 不确定关系 |
| `infinite-well` | `infinite-square-well` 无限深方势阱 |
| `bound-states` | `bound-state` 束缚态；`scattering-state` 散射态；`parity` 宇称；`node` 节点 |
| `three-dimensional-box` | `degeneracy` 简并 |
| `hilbert-space` | `hilbert-space` 希尔伯特空间；`dirac-notation` 狄拉克符号；`ket` 右矢；`bra` 左矢；`completeness-relation` 完备性关系；`two-level-system` 两能级系统 |
| `delta-potential` | `delta-potential-well` δ 势阱 |
| `oscillator-ladder` | `quantum-harmonic-oscillator` 量子谐振子；`ladder-operators` 升降算符；`zero-point-energy` 零点能 |
| `central-potentials` | `central-potential` 中心势；`radial-equation` 径向方程；`azimuthal-quantum-number` 角量子数；`magnetic-quantum-number` 磁量子数 |
| `observables` | `observable` 可观测量；`hermitian-operator` 厄米算符；`eigenvalue` 本征值；`eigenstate` 本征态；`matrix-element` 矩阵元 |
| `finite-well` | `classically-forbidden-region` 经典禁区 |
| `scattering-states` | `reflection-coefficient` 反射系数；`transmission-coefficient` 透射系数 |
| `tunneling` | `quantum-tunneling` 隧穿效应 |
| `hydrogen-energy-levels` | `principal-quantum-number` 主量子数 |
| `hydrogen-wavefunctions` | `radial-probability-density` 径向概率密度；`electron-cloud` 电子云；`atomic-orbital` 原子轨道 |
| `measurement` | `wave-function-collapse` 波函数的坍缩 |

只加锚点、括注英文：谐振子的长度、厄米方程、厄米多项式、有限深方势阱、势阶、势垒、穿透深度、有效质量、偶然简并、共振透射、最概然半径、统计诠释、s/p/d/f、拉盖尔多项式、量子化规则。写完数一遍，第二节当名词用到的再进表（「势垒」「有效质量」最可能，以后的 `wkb-approximation`、`band-structure` 要用）。

同名而各标各的：「波包」（振动与波 `physics.oscillations-waves.wave-packet` 要求有快速的振荡）、「反射系数」「透射系数」（那边是位移之比）、「叠加原理」（用偏微分方程或电磁学的，链上，不标）；「简并」「简并度」和「两能级系统」，热学那份稿子也各进自己的表（`boltzmann-distribution`、`microstates`），两边互不在链上（`density-of-states` 除外）。光学 `lasers:22` 的「简并度」在链上，不标。

已有条目要改的简介（全文写在这里，改 `_domain.yaml`，不退回小节）：

- `stationary-state`：`definedIn` 改 `physics.quantum-mechanics.stationary-states`，`anchor` 仍是 `def-stationary-state`；简介改「能量确定的状态，概率密度和各物理量的期望值都不随时间变；玻尔最早提出时，指电子在特定的圆轨道上运动而不辐射。」
- `energy-level`：改「定态的能量，被束缚的粒子只能取一些分立的值；氢原子的能级是$E_n\approx-\frac{13.6\,\mathrm{eV}}{n^2}$。」
- `quantum-number`：改「给定态编号的数。玻尔模型里只有一个正整数$n$；氢原子按薛定谔方程要用$n$、$l$、$m$三个。」
- `matter-wave`：「德布罗意波」一句不动，末尾加「它的意义由波函数的玻恩规则给出。」（数字数，超 60 就不加。）

扫补标时的排除：「算符」（数学 `projection-operators` 的投影算符是另一个领域的，不标）；「归一化」（光学 `jones-calculus` 的是琼斯矢量，概率论 `normal-distribution:6` 的是钟形曲线，不标）；「自由粒子」（经典的，不标）；「势垒」（分析力学 `hamiltonian-chaos:34` 是比方，不标）；「节点」（星图、计算机的）；「期望值」（概率论 `expectation:142` 标，见第 5 节）。

---

## 5. 收尾要动的已写小节

1. `content/physics/quantum-mechanics/_domain.yaml`：末尾加第 4.4 节的 51 条，改 4 条旧简介。宏不用加（`\ket`、`\bra`、`\braket`、`\mel`、`\expval`、`\comm`、`\lap`、`\Re`、`\Im`、`\kB` 都有）。`\divg` 本领域表里没有，全站通用，写稿时先编译试一次；不行就由写代码的会话加进来，和别的领域同义。
2. 本领域补标，两节退回 `written`、随这一批复核：
   - `matter-waves:25`「德布罗意关系」标 `de-broglie-relations`；题目文字可标可不标。
   - `bohr-model`：`:45` 起名处「频率条件」、「里德伯常量的由来」和例 1 两块第一次出现处标 `frequency-condition`；「电离能」起名处标 `ionization-energy`。
   - 汉字都不变，`minutes` 不变。`photons`、`compton-scattering`、`hydrogen-spectrum` 没有新词，不动。
3. 跨领域按规矩 C 补标（`status` 不动，用 Edit 改）：
   - 分析力学 `charged-particle-lagrangian:64`「薛定谔方程」、`:138`「动量算符」；
   - 常微分方程 `matrix-exponential:47`：「时间演化算符」不在这一批，不标，也不只标其中的「算符」；
   - 概率论 `expectation:142`「期望值」；
   - 线性代数 `hermitian-unitary:57`「可观测量」；
   - 电磁学「电子云」：`dipole-radiation:22`、`dispersion:53`、`polarization:22`、`waves-in-media:51`（每块第一次；`dipole-radiation:52`、`polarization:32`、`waves-in-media:100` 看是不是另一块）。
   - 收尾再扫一遍全站，连别名一起。
4. 线性代数 `hermitian-unitary:57`：链接改成先「厄米矩阵描述可观测量，见[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)」。这一节是 `reviewed`，改的是链接目标和一句话，不是补标，要退回 `written` 复核；要是嫌为一句退回不值，就不改，`hilbert-space` 里提一句「厄米矩阵在可观测量一节用上」也接得住。**我替你定的：不改正文，只补标**，`hilbert-space` 第 6 步加这一句。
5. 不用动的（核过）：`matter-waves`、`bohr-model` 里指向这一批的链接都是整节链接，标题没有改动的问题（`central-potentials` 改标题，已写小节里没有链到它的）。

---

## 6. 要用户定的事

撤不回的排前面。

**第 1 条　要不要新建 `bound-states`「束缚态的一般性质」（新 id，写成以后撤不回）**

- 甲（推荐）：建。`stationary-states` 只讲分离变量、能量确定、叠加（54 分钟）；衔接条件、能量下界、不简并、宇称、节点数归新节（58 分钟），挂在 `infinite-well` 后面，$\delta$势阱、有限深势阱、谐振子、中心势都引它。理由：五条结论后面每一节都用，塞在 `stationary-states` 会超过 80 分钟；放在 `infinite-well` 后面，有现成的例子对照。
- 乙：不建，全放进 `stationary-states`，证明都推进难题，讲解只列结论。约 75 到 80 分钟，超过 60，而且讲的时候一个势阱都还没见过。
- 丙：不建，衔接条件归 `delta-potential`、宇称归 `finite-well`，用到哪条讲哪条。谐振子和中心势链上没有这两节，要重讲，正是你想避开的。
- 撤回：没写以前能撤，写成 `written` 以后撤不回。

**第 2 条　要不要把 `delta-potential` 的散射部分拆成 `scattering-states`「散射态：反射与透射」（新 id，写成以后撤不回）**

- 甲（推荐）：拆。`delta-potential` 留束缚态（44 分钟），新节用势阶引出反射、透射系数，再做$\delta$势（52 分钟）。理由：不拆估 67 分钟、三个新概念；而且原来的大纲里势阶没有地方讲，隧穿一上来就要解四个方程。
- 乙：不拆，不讲势阶，反射、透射系数直接在$\delta$势上定义，约 67 分钟，可能要按上一批中心极限定理的先例批准超时。
- 撤回：同第 1 条。

**第 3 条　写出来超过 60 分钟怎么办（能撤）**

最险的是 `oscillator-ladder`、`hydrogen-energy-levels`（估 60）、`bound-states`、`central-potentials`（估 58）。

- 甲（推荐）：先写足，超到 65 分钟以内就留着（照 `central-limit-theorem` 的先例），再多才拆。备好的拆法：`oscillator-ladder` 拆出 `oscillator-expectation-values`「用升降算符算期望值」（goal「会用升降算符求谐振子定态里$x^2$、$p^2$的期望值，并说明零点能从哪里来。」），归一化系数和例 2 归它。氢原子那节不拆。理由：这几节的内容互相用得上，拆开的一半单薄。
- 乙：一超 60 就拆。
- 丙：现在就拆谐振子。
- 撤回：甲、乙能撤；拆出来的新 id 写成以后撤不回。

**第 4 条　「定态」在哪一节下定义（能撤）**

- 甲（推荐）：`definedIn` 挪到 `stationary-states`，简介改成两种说法都管得到（全文见第 4.4 节）。`bohr-model` 正文不动。理由：以后几十节说的都是薛定谔方程的定态，浮窗应当指到那里。
- 乙：留在 `bohr-model`，只改简介。后面每一节的浮窗都会把读者带回玻尔的圆轨道。
- 撤回：能撤，只改 `_domain.yaml`。

**第 5 条　前置照第 2.3 节全改（能撤）**

- 甲（推荐）：10 节的前置全改，随大纲一次落盘。
- 乙：`stationary-states` 不挂 `momentum-operator`，其余照改。少一波，层级只变 13 节、都是大纲；代价见第 2.5 节第 1 条。
- 撤回：能撤。

**第 6 条　要不要做一个能播放波函数时间演化的动画组件（能撤）**

- 甲（推荐）：不做。这一批全部用 `function-plot` 加时间滑块：两个定态的叠加、高斯波包的展宽都有显式公式，拖滑块就够看。
- 乙：做一个 `wave-function`：给定$V(x)$和初始波包，数值解一维薛定谔方程，画$\lvert\Psi\rvert^2$（颜色表示相位）、$V$、播放控制，能看波包撞势阶、势垒，分成两半。用得上的是 `free-particle`、`scattering-states`、`tunneling` 三节，以后 `time-evolution`、`band-structure` 也能用。大小和已有的 `phase-portrait` 差不多：一个组件文件、一个解方程的模块（克兰克-尼科尔森法）、参数格式、测试、附录，写代码的会话一个台阶的活，要在第 7 波以前做完。
- 撤回：能撤；以后随时能补，补了再给三节换图。

我替你定的（写在正文里，不用回）：`central-potentials` 改标题；`oscillator-series` 挂在 `oscillator-ladder` 后面；对易子在 `momentum-operator` 起名；波数空间的波函数写$\tilde\psi(k)$；中心势三节质量写$\mu$；动能写$K$、$T$只给透射系数；第$n$次出现的「$\lvert c_n\rvert^2$是概率」留到 `measurement`；有限维只给两能级的例子（双量子点、偏振、中微子、乙烯），不提前讲自旋；测量写到投影和归一，各种诠释只说一句；时间和能量的不确定关系这一批不讲；`hermitian-unitary:57` 不改正文。

---

## 7. 和线索的对照

| 线索（TODO.md 或 plan.md） | 落在哪 | 照做还是改了 |
| --- | --- | --- |
| `stationary-states` 接 `separation-of-variables:58`、`:105`，`infinite-well` 经它接上（TODO 218，plan 2317、2405） | 3.4 第 1、5 步，3.6 第 2 步 | 照做 |
| `wavefunction`：概率诠释、电子一个个积成条纹、按合振幅平方算的理由，接 `matter-waves:53` 和误区 1（TODO 219） | 3.1 | 照做 |
| `hydrogen-wavefunctions` 接 `matter-waves:71` 和 `bohr-model` 指向它的题（TODO 220） | 3.21 第 4、6 步 | 照做 |
| `uncertainty-wave-packets`、`free-particle` 接 `hamilton-jacobi` 第 7 题的群速度；自己定义波包；$\frac1e$半宽和标准差的换算（TODO 221，plan 2703、2867） | 3.5 第 1、3 步，3.7 第 3、4 步 | 照做，波包进自己的表。那两句有反例的话是「有色散，波峰就在包络里滑动」和「有色散、波数散得很开，各部分的群速度就不同」（plan.md:2851），稿里没写，写稿时也别写；自由粒子的$\omega=\frac{\hbar k^2}{2m}$里两句碰巧都成立，可以只就它说 |
| `infinite-well` 接 `matter-waves` 第 6 题（TODO 222） | 3.6 第 2 步 | 照做 |
| `hydrogen-energy-levels` 起名「主量子数」，回答定态为什么不辐射（TODO 223） | 3.18 第 5、7 步 | 照做；自发辐射的理由写明「这里不证」 |
| `momentum-operator`、`free-particle` 用$p=\hbar k$时「德布罗意关系」进表、补标 `matter-waves:25`（TODO 225） | 4.4、第 5 节第 2 条 | 照做 |
| `radiative-transitions`、`hydrogen-energy-levels` 用到「频率条件」「电离能」时进表（TODO 227） | 同上 | 照做，「频率条件」提前到 `stationary-states` 就用 |
| `central-potentials` ← `spherical-harmonics` 要哪几条（TODO 230，plan 2865） | 3.13 第 2、3 步，4.1 | 照做 |
| `delta-potential` 以 `taylor-series`、`dirac-delta` 为前置，记号照批次 21（TODO 191，plan 1527） | 2.3 | 只直接挂 `dirac-delta`；`taylor-series` 经概率论早在链上，挂了就多余 |
| 概率论的$p$、$f$、$\mu$、$F$、$P$和量子力学撞，由那一批在节首说明（TODO 192） | 4.3 第 6、8 条 | 照做：$\mu$在中心势三节是质量，$P$只作概率，概率密度写$\lvert\psi\rvert^2$ |
| 「定态」的 `definedIn` 要不要挪（TODO 289，plan 2333、2420） | 第 6 节第 4 条 | 推荐挪 |
| 势能写$V(x)$，复数写$e^{i(kx-\omega t)}$（plan 2336） | 4.3 第 2、5 条 | 照做 |
| plan 2336「本领域$k$只当波数」「能级$E_n$从 1 起」 | 4.3 第 7、9 条 | 谐振子从 0 起，是通行的写法，当场说明 |
| `angular-momentum`：「角动量的量子化」不当玻尔量子化条件的别名（TODO 228） | 3.13 | 这一批不写那一节；`central-potentials` 不用这个说法 |
| `fine-structure` 起名精细结构常数（TODO 224）；散射角进表（TODO 226）；`radiative-transitions`、`spin-precession`、`heisenberg-picture`、`aharonov-bohm`、`born-approximation` 各条 | 不属于这 19 节 | 不动，留在 TODO。`delta-potential` 说一句$\alpha$不是精细结构常数，`fine-structure` 写$\alpha$时不会让人混 |
| 玻尔磁子进表（TODO 231） | 不属于 | 不动 |
| 电磁学 `larmor-formula:42`：说清定态不辐射是假设，解释在 `hydrogen-energy-levels` 以后（plan 2308；核稿补） | 3.18 第 7 步，4.2 | 照做 |
| 热学 `einstein-solid` 挂 `photons` 还是 `bohr-model`（TODO 290；核稿补） | 第 8 节第 8 条 | 归热学那份稿子定 |
| 概率论决定稿第 4.5 节给物理列的锚点 | 4.1 | 现在用到的只有连续型、正态分布、离散型期望方差几条，都在原来的节里，没有因为拆节换家 |
| `classical-probability` 第 8 题已链「全同粒子」 | 4.2 | 不重复 |
| 你在交代里定的：三个势阱、两个谐振子、自由粒子、隧穿先分好情境；`tunneling` 不讲$\alpha$衰变 | 3.0 的表 | 照做。氨分子从隧穿挪到 `bound-states`（它最能说明宇称），场发射放 `tunneling` 第 7 题 |
| 你在交代里定的：定态的一般性结论讲一次就够 | 3.8 | 单立一节，见第 6 节第 1 条 |

---

## 8. 没查到、拿不准的地方

1. 实验数值凭记忆写的，写稿时能核就核，不能核就在那一句末尾括注「（暂找不到来源）」：液氦表面电子的基态约$-0.65\,\mathrm{meV}$；中子重力态测得的高度约$12.2\,\mu\mathrm m$；色心的吸收（$\mathrm{NaCl}$ 458 nm、$\mathrm{KCl}$约 560 nm、$\mathrm{KBr}$约 630 nm，都是室温）；电子泡 1s 到 1p 约 0.11 eV；砷化镓里硅施主的电离能约 6 meV；镍对中子的势约 252 neV；铍-7 的半衰期随化合物变约 1%。
2. 史实较有把握，仍请写稿时留意：玻恩的脚注；1984 年奈特的钠原子团；1924 年马利肯的氧化硼；1996 年铍离子的数态；1990 年量子芝诺的离子实验；1959 年泽尔多维奇的中子瓶设想；2007 年前后栅介质换材料。拿不准的有两处：德拜对薛定谔说的那句话（布洛赫的回忆）；外村彰实验里每幅图的电子数，稿里只写「几万个」。
3. 篇幅是比着批次 29 的数估的，物理没有同样写足的新节可比（振动与波 `membrane-modes` 55 分钟是唯一一节），误差可能有一成半。第 1 波写完以后先对一次数，再调后面的。
4. `hydrogen-energy-levels` 第 4 题的$cR_\infty$给到六位，写稿时用 CODATA 再算一次；精确的实测值含相对论修正，只能说「差在第五位」。
5. `infinite-well` 第 1 题的金原子链（链长、有效质量）、`delta-potential` 第 4 题的砷化铟单层（阱深）取的是量级上合理的数，写稿时注明是模型。`finite-well` 例 2 的氘核用一维的写法，要写明「距离的波函数在 0 处为零」是规定（来历在 `central-potentials`，同一阶段的另一支，不在链上）。`wavefunction` 例 2 的氦二聚体同样。
6. `schrodinger-equation` 第 2 题选项 B 的例外情形、`tunneling` 第 2 题选项 B 的说法，写稿时照字面再过一遍，看有没有第二种读法。
7. `oscillator-series` 的图用 60 项部分和画到$\lvert\xi\rvert\le4$，没有在页面上试过。核稿算过：$\xi=4$处取 60 项和数值积分差在第七位以后，30 项差万分之四，精度够；系数用 `prod` 写。
8. 热学那边同时在起草，看不到。接口只有 `density-of-states` ← `three-dimensional-box`（层级 29→30），和 `einstein-solid` 要不要改挂 `oscillator-ladder`：后者会把它从热学的波次里推到量子力学第 7 波以后，要是那边只需要「能量取$\hbar\omega$的整数倍」，挂 `bohr-model` 或 `photons` 就够。

---

## 9. 核稿记录

2026-12-22，另一个会话核的，没有参与起草，没有用起草时的脚本。脚本在临时目录 `C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\check-b30-qm`：`g1.mjs`、`g2.mjs`、`g3.mjs`、`alt.mjs`、`yi.mjs` 查前置，`num.mjs`、`num2.mjs` 算数，`anch.mjs` 读锚点，`len.mjs` 数篇幅，`letters.mjs` 数字母。

### 9.1 直接改了的（都已改进正文）

物理和逻辑：

1. **`free-particle` 开头**：原来说同样松手，尘埃「一万年也不散」。用$\frac{2m\sigma_0^2}\hbar$算，$10^{-15}\,\mathrm{kg}$的尘埃从 1 nm 起只要 19 秒就宽四成。换成 1 毫克的沙子、一百年，宽 1.4%。
2. **`uncertainty-wave-packets` 例 2**：原来拿固体里的动能 18 K 和 7 K 比，说动能超过了吸引。7 K 是扣过动能的结合能，两边不是一回事。改成吸引约 21 K、液体动能约 14 K、净剩约 7 K，固体净剩不到 3 K；21 K、14 K 标了写稿时核。
3. **`uncertainty-wave-packets` 第 2 步**：原来说对$\psi+s\psi'$用普朗歇尔定理得$\expval p$。$s$取实数时一次项两边都是 0，得不出；要取纯虚数，改成$\psi+it\psi'$。
4. **`oscillator-ladder` 例 1**：原来的理由是分子都在$n=0$，「所以」只吸收一种波长。推不出，要靠等间隔加上一次只升一级（选择定则，当已知）。
5. **`bound-states` 第 3 题有第二种读法**：8 个原子的链，没有节点的基态也有 8 个亮斑。题面加上「相邻两个亮斑之间有一处$\psi=0$」。
6. **`delta-potential` 第 3 步**：引的宇称、不简并两条定理要求$V$分段连续、处处有限，管不到$\delta$势。补了一句为什么照样成立（两个解的朗斯基行列式过 0 不变）。
7. **`central-potentials` 第 4 步**：原来说 `bound-states` 的结论都能用。离心项在原点是无穷大，$l=0$的库仑势没有下界。不简并补了理由，节点数当定理引用，能量下界写明条件。
8. **`central-potentials` 第 5 步**：原来的条件是$r^2V\to0$，而 `frobenius#def-regular-singular-point` 要$r^2V$是收敛的幂级数。条件改成$rV$在原点附近是幂级数。
9. **`bound-states` 第 5 步**：中间有无限高的墙时不成立，原来指到第 8 题，可第 8 题的墙不是无限高的。改清楚了，并补上一头是墙的情形（中子、谐振子的半边、径向方程要用）。
10. **`finite-well` 例 2**：原来由「最浅要 23 MeV」推出氘核没有激发态。真正的理由是第二个要深过 209 MeV。
11. **`hydrogen-energy-levels` 第 6 步**：原来说$l$不同能量相同是$\frac1r$「特有的」。三维各向同性谐振子也有，改掉。
12. **`delta-potential` 例 1**：原来说「降低的能量就是……力」，能量不是力，改成能量随距离的变化率。
13. **`infinite-well` 第 7 题**：原来说链加到二三十个碳以后吸收波长几乎不变。二十多个碳时还在变长，改成「增加得越慢，最后趋于一个极限」。
14. **`wavefunction` 例 2**：0.7 nm 处两个氦原子「几乎不再相吸」。那里的吸引是最深处的约 1.2%，比二聚体的结合能还大得多，改成写比例。
15. **`stationary-states` 第 5 题**：$\Gamma$的记法和 `schrodinger-equation` 第 5 题差一个$-\frac12$，两题在同一条链上，统一成$E_0-\frac{i\Gamma}2$。
16. **`free-particle` 第 2 题 D** 没说两个波包是同一种粒子，质量不同时不成立，补上。

数：

17. `hydrogen-energy-levels` 例 1：半径 10.2 nm 的球里有约 19.6 万个晶格原子，原来写「十几万」，改「约二十万」。
18. `oscillator-ladder` 例 2：48 pg 的铝是$1.07\times10^{12}$个原子，「上万亿」改「约一万亿」。
19. `hydrogen-wavefunctions` 第 1 题：$1420\div8$正好 177.5，取三位有两可，题面改给 1420.4。
20. 术语表逐条数是 51 条，三处「52」改了。
21. 层级「变 55 节」把新建的 2 节也数进去了，写成变 53 节、新建 2 节。第 6 节第 5 条乙：和现在的大纲比是 13 节变，都是大纲，补上数。

引用和前置链：

22. **`fresnel-equations` 第 7 题不对**：那一题讲湖面和窗玻璃。受抑全反射在第 6 题，而且写在网页不显示的参考解答里。第 4.2 节、`tunneling` 第 8 题都改了，题干自己说清，链接标题照文件改成「界面上的反射与折射：菲涅耳公式」。
23. `scattering-states` 第 6 题的增透膜（`thin-film-interference`）、`hydrogen-energy-levels` 例 1 的「有效质量」（起名在 `finite-well`）都不在链上，注明当旁白、当已知。
24. 线索漏接两条，补进第 7 节：`larmor-formula:42`（plan 2308）；`einstein-solid` 的前置（TODO 290，归热学那份）。第 4.2 节也补了 `larmor-formula:42`。
25. 第 4.4 节「同名各标各的」补上「简并」「两能级系统」：热学那份稿子也把它们进了自己的表。

### 9.2 设计上的意见（没有改，由写代码的会话定）

1. **`bound-states` 最可能超时**，我估 65 到 70 分钟：四个名词、五条定理，三条要写证明。同意新建；第 6 节第 3 条只给 `oscillator-ladder` 备了拆法，建议给它也备一个：拆出「宇称与节点」（第 6、7 步和例 2），前面留衔接条件、看图、能量下界、不简并和例 1。两半各有例题，goal 也分得开。
2. **`free-particle` 第 5 题重问了链上的难题**：`group-velocity` 第 5 题（1）（3）就是推$w(t)$，这里只差换字母。建议把$\sigma(t)$当已知，改问相位：证明$t$时刻$x$处的局部波数随$x$线性增加，说明前面的波纹密、后面的疏，正好和这一节的图对上。
3. **两能级来回的同一个算式用了三次**：`stationary-states` 例 2、`bound-states` 例 2 的后半、`hilbert-space` 第 4 题，后两节的链上都有第一节。建议 `bound-states` 例 2 只问能级差和两个状态的样子，翻转时间放进第 7 题当已知；`hilbert-space` 第 4 题换一个（比如算两个状态的内积，再问哪些相对相位使它们正交）。
4. **`measurement` 和光学 `polarization` 撞两处**：例 1 就是那里的例 1（稿子已经留意），第 5 题的连乘就是那里的第 3 题（6 片、每片多转$15^\circ$）。它不在链上，不算违规，可读者多半做过。建议第 5 题换成离子的量子芝诺：两能级系统照薛定谔方程由$\ket1$转到$\ket2$，中途测$N$次，求最后还在$\ket1$的概率。
5. **一步代入的中等题**：`finite-well` 第 4 题和 `scattering-states` 第 4 题都是代$\frac1\kappa$，又在同一波，难度只够简单题。`scattering-states` 第 4 题可以改成能量高于镍的势、但斜着射来的中子，问离开表面多大的角还会全反射（第 7 题随之只留「为什么」）；`finite-well` 第 4 题可以改成反推墙高。
6. **图会画出题目要算的数**（rules.md 2.5）：`scattering-states` 的$R$、$T$曲线经过$E=2V_0$（第 1 题）；`finite-well` 的滑块$z_0$能拖到 4.45（第 1 题）；`three-dimensional-box` 的边长比不要到 2（第 3 题）；`tunneling` 的滑块$\kappa_0a$能拖到 5.73（第 1 题）。画的范围避开，或者换题里的数。
7. **选项照搬讲解**：`oscillator-ladder` 第 2 题 E 就是例 2 证的结论，`stationary-states` 第 2 题 A 就是定理的原话。各换一个，正确选项的字母不变。
8. **情境没有余量**：除 `schrodinger-equation` 有 5 道外，其余 20 节照稿子标的都正好 4 道。照严口径，`wavefunction` 第 4 题、`hilbert-space` 第 3 题、`central-potentials` 第 3 题、`delta-potential` 第 3 题、`oscillator-series` 第 3 题去掉故事照样能算，这五节可能只剩 3 道。写稿交代里点名，让写稿会话各补一道或把情境用进推理。思考题接真问题的那一条，每节都满足。
9. **`central-potentials` 第 7 题**和 `spherical-harmonics` 第 8 题（3）大半重复，「单个有方向、加起来没有」那里已经答过。氮的一半当已知，只问硼：势是圆的，孤零零一个硼原子的「两瓣」朝哪边，由什么定？
10. **`bound-states` 例 1 的估算是绕圈的**：$13.7\,\mu\mathrm m$本来就是理论的$\frac{E_1}{mg}$，再乘$mg$得$E_1$没有估出什么。改用实验的高度约$12.2\,\mu\mathrm m$反推能量（约 1.25 peV），再说理论值是 1.41 peV。
11. **三维的体积元**写$\dd V$和势能$V$撞，建议全领域写$\dd^3r$，记进第 4.3 节第 5 条。
12. **「有效质量」最早出现在 `infinite-well` 第 1 题**，比 `finite-well` 早三波，`delta-potential` 第 4 题也用。题干各说半句「晶体里的电子像换了一个质量」。
13. **热学那份稿子的数要跟着改**：它写 `density-of-states` 第 29 层、`three-dimensional-box` 是第 5 环，照这份改完前置是第 30 层、第 6 波，`blackbody-radiation`、`debye-model` 各加一层。那边有没有多余前置我没有查。
14. 第 8 节第 1 条「凭记忆」的单子还可以加：氦二聚体的$L\approx10.4\,\mathrm{nm}$、金原子链的 5.8 nm 和$0.50m_{\mathrm e}$、液氦的 21 K 和 14 K、电子泡的半径 1.9 nm。

### 9.3 第 6 节各条

- 第 1 条：同意甲。五条结论后面七节都要用，放在 `infinite-well` 后面有现成的例子。试算一致：少了它，10 节各降一层。
- 第 2 条：同意甲。并回去以后 `delta-potential` 有束缚态、散射态、反射透射三件事，势阶也没有地方讲。试算一致：层级一节不变。
- 第 3 条：同意甲，加上 9.2 第 1 条给 `bound-states` 备的拆法。
- 第 4 条：同意甲。四条新简介数过，都不超过 60 字。
- 第 5 条：同意甲。新前置没有环，没有多余，层级和分波跟第 1 节的表一致。乙的代价属实：`oscillator-ladder`、`observables` 的链上就没有 `momentum-operator` 了。
- 第 6 条：同意甲。三节都有显式公式或静态图可用。
- 别的节不用再拆，也没有该并的。`momentum-operator`（期望值、算符、动量算符、对易子）名词偏多，都是一条线上的，不拆。

### 9.4 篇幅

照 rules.md 的算法数了已写的节：`membrane-modes` 全节约 2820 个汉字、55 分钟（2 个定义、1 条定理、2 道例题）；光学 `thin-film-interference` 约 2940 字、55 分钟；热学各节是旧口径，都压在 30 分钟以内，不能比。这一批多数节有两三个定义、三到五条定理，稿子的数总体偏低约 5%，合计更像 1150 到 1200 分钟。

| 节 | 稿子 | 我估 |
| --- | --- | --- |
| `bound-states` | 58 | 65–70 |
| `hydrogen-energy-levels` | 60 | 62–66 |
| `oscillator-ladder` | 60 | 60–65 |
| `central-potentials` | 58 | 60–65（改完第 4、5 步又多两句） |
| `stationary-states` | 54 | 58–62 |
| `observables`、`hilbert-space`、`momentum-operator` | 55–57 | 56–60 |
| 其余 | 44–56 | 和稿子差不多 |

### 9.5 核过没有问题的

- **数**：21 节 84 道简单题、中等题和全部例题的数，除 9.1 列的以外都对，位数、容差填得进去。有限深势阱、氘核、球形阱的$l=0$到 4、中子的重力态、$x^4$指数的束缚态、打靶法、方势垒的$T$，都是直接数值解方程得到的，没有套稿子的公式。
- **锚点**：第 3、4 节引的已写小节的锚点都存在，第 4.1 节的表逐个读了原文，除 9.1 第 6、7、8 条以外条件对得上。稿子自己起的锚点前后一致。
- **前置链**：每一节反引号里提到的小节逐个查过，不在链上的除 9.1 第 22、23 条以外都写明了是旁白或留给后面。同一波没有互相引着推理的。
- **选择题**：21 节的字母表和各节题目一致，A 到 E 各 10 次；已写 5 节各 2 次。
- **物理**：概率守恒、升降算符「降到底」的论证（用了$E>0$，没有默认最低态存在）、级数截断、$n^2$的数法、概率流的比、厄米和自伴、简并时的投影，都站得住。同一波的情境没有撞。
- **史实**：没有看出有把握是错的。

### 9.6 还拿不准的

- 液氦的 21 K 和 14 K、电子泡的吸收、色心的吸收峰，只核了量级。
- `oscillator-ladder` 例 1 要用选择定则当已知，它在很后面才讲。不想用，可以改问「能级差」，不说吸收几种波长；那样开头的问题也要跟着改。
- 我估的分钟数也是按定义、定理、例题的个数推的，第 1、2 波写完要对一次。
