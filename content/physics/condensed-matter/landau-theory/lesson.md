---
id: physics.condensed-matter.landau-theory
title: |
  序参量与朗道理论
goal: |
  会用序参量和对称性写出相变附近的自由能，判断相变是连续的还是跳变的，并求出关联长度。
prerequisites: [physics.thermal-physics.ising-model, physics.thermal-physics.fluctuations, math.pde.greens-functions, math.pde.fourier-transform, math.calculus-of-variations.multivariable-functionals]
minutes: 126
summary: |
  照朗道理论，自由能有三次项，相变就跳；没有，才可能连续。
status: reviewed
---

## 这一节要回答的问题

1888 年，植物学家莱尼策尔（Friedrich Reinitzer）加热一种胆固醇的化合物。到$145.5\,^\circ\mathrm C$，白色的晶体化成一摊浑的液体。到$178.5\,^\circ\mathrm C$，它忽然变清。

一种纯净的东西怎么会有两个熔点？中间浑的那一种是什么？变清的时候，是一点一点变的，还是一下子变的？

## 讲解

### 浑的那一种是什么

莱尼策尔写信请教莱曼（Otto Lehmann），莱曼有一台能加热的显微镜。他看了以后断定，浑的不是没化干净的晶体，而是物质的一种新的样子。它像水一样流动，朝不同方向看，性质却不一样。后来大家叫它液晶（liquid crystal）。

这种分子像一根短棒。晶体里，棒的位置和朝向都排好了。到了第一个熔点，位置乱了，所以能流动，朝向却还大致一致。到了第二个熔点，朝向也乱了。

莱尼策尔的那一种，朝向还会沿着一个方向慢慢地扭过去，这里不管这一点。

看上去浑，多半是因为各小片的朝向不同，光在里面到处被散开。变清以后，处处都一样，光就直着穿过去。

怎样用一个数说「大致一致」？取一条轴，一根棒和它的夹角是$\theta$。棒的两头不分，$\cos\theta$一半是正、一半是负，平均是 0，看不出什么。$\cos^2\theta$就看得出。

朝向全乱时，平均的$\cos^2\theta$是$\frac13$。取三条互相垂直的轴，一根棒和它们的三个$\cos^2$加起来总是 1。全乱时哪条轴也不特别，各占三分之一。所以取

$$
s=\frac{3\langle\cos^2\theta\rangle-1}2 .
$$

$\langle\ \rangle$是对许多分子求平均。拿三种样子试一试：

- 朝向全乱，${s=0}$。变清以后就是这样。
- 全都沿着轴，${s=1}$。
- 全都躺在和轴垂直的平面里，${\cos\theta=0}$，${s=-\frac12}$。

### 冷下来，多出一个量

铁有同样的事。温度高于临界温度（critical temperature）$T_{\mathrm c}$，[伊辛模型](lesson:physics.thermal-physics.ising-model)（Ising model）里朝上、朝下的一样多，平均值$m$是 0。低于它，$m$不是 0。

两个例子有一个共同点。热的一边更对称：:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）朝上、朝下一样多，把它们全翻过来，还是原样。棒朝哪里的都有，把整瓶液体转一转，也还是原样。冷的一边，翻一翻、转一转就看得出来。

::anchor{id="def-order-parameter"}
设相变（phase transition）的一侧更对称：有一种变换（翻转、转动、平移、对调等），这一侧的平衡态（equilibrium state）经过它不变，另一侧的平衡态经过它会变。如果一个宏观的量在这种变换下跟着变，在更对称的一侧平衡时是 0，在另一侧平衡时不是 0，就把它叫作这个相变的:term[序参量]{id="physics.condensed-matter.order-parameter"}（order parameter）。它可以是一个数，也可以是矢量、复数或者几个数。

读法：序参量量的是，次序有多少。铁用平均自旋$m$。

棒状分子的液晶，取定一条轴，就有一个$s$。把整瓶液体转一转，这个$s$会跟着变，热的一侧又是 0，所以合定义。只看一条轴还说不全：轴取得不巧，冷的一侧$s$也会碰巧是 0。要把各条轴的$s$合在一起，才说得全。

轴正好取在大多数棒朝着的方向时，$s$最能说明排得多齐。后面说液晶的$s$，轴都这样取。

为什么在更对称的一侧正好是 0，不是「很小」？因为状态经过变换不变，而量要变。全翻过来，$m$变成$-m$，状态又没有变，所以${m=-m}$，只能是 0。$s$也一样：哪条轴都不特别，每条轴的$s$都是 0。

边界情况：液体和气体不能这样分。它们之间没有一种变换，一边经过它变、另一边不变，差的只是密度。所以能[绕过临界点](lesson:physics.thermal-physics.phase-transitions#def-critical-point)（critical point），由水走到水蒸气，一路上说不出哪一步变了。

人们也把「密度减去临界点的密度」叫作序参量，那是借用。紧靠临界点时，密的一边和稀的一边差不多对称，借用的结果才管用。例 2 就这样借用。

### 规律没变，状态挑了一边

铁冷下来，自旋多半朝上。可是能量的式子里，朝上和朝下完全一样。偏向是从哪里来的？

::anchor{id="def-spontaneous-symmetry-breaking"}
设系统的能量在某种变换下不变，外面也没有加偏向一边的作用。系统很大，平衡时却长时间停在一个状态附近，而这个状态经过这种变换会变成另一个状态。这叫作这种对称性的:term[自发对称破缺]{id="physics.condensed-matter.spontaneous-symmetry-breaking"}（spontaneous symmetry breaking）。

读法：规律一视同仁，结果却挑了一个。没挑中的那些状态，能量和挑中的一样低，只是没有轮到。

为什么要说「外面没有加偏向」？给铁加上朝上的磁场，$m$也不是 0，可那是被逼的。规律自己就已经偏向一边，不叫自发。

为什么要说「系统很大」？只有几十个自旋时，它在朝上、朝下之间来回跳，看久了平均还是 0。自旋越多，跳过去越难，见[自发磁化](lesson:physics.thermal-physics.ising-model#def-spontaneous-magnetization)（spontaneous magnetization）。挑中哪一边，由冷下来时的一点偶然决定。

边界情况：可挑的不一定只有两个。棒可以朝着空间里的任何方向，每个方向能量一样，挑一个就破坏了转动的对称。这时把所有的棒一起慢慢转，几乎不花能量。

这件事的后果，要到[自发对称破缺和希格斯机制](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking)去讲。

### 只凭对称性写自由能

先看一个算得出来的。伊辛模型用平均场近似（mean-field approximation），[自由能](lesson:physics.thermal-physics.ising-model#thm-mean-field-free-energy)（free energy）是

$$
\frac FN=-\frac12\kB T_{\mathrm c}m^2-\kB T\,h\Bigl(\frac{1+m}2\Bigr) ,
$$

$N$是自旋的个数。$m$很小时，把两个对数展开，${h=\ln2-\frac{m^2}2-\frac{m^4}{12}-\cdots}$。代进去，

$$
\frac FN=-\kB T\ln2+\frac12\kB(T-T_{\mathrm c})\,m^2+\frac1{12}\kB T\,m^4+\cdots .
$$

一开始的模型里有邻居数$z$、有耦合$J$。到了这里，它们全缩进了一个$T_{\mathrm c}$。样子也很简单：只有偶次项，$m^2$前面的系数在$T_{\mathrm c}$处变号。

顺便说一句正负号。伊辛模型的能量写成$-J\sum s_is_j$，${J>0}$是拉齐。本领域讲:term[海森伯模型]{id="physics.condensed-matter.heisenberg-model"}（Heisenberg model）时，$J$前面是正号，${J>0}$反而要相邻的反着排。看到$J$，先看它前面的正负号。

1937 年，朗道（Lev Landau）把这件事倒过来问。不知道邻居有几个，也不知道力从哪里来，能不能直接把这个式子写出来？他说能，只要两条：自由能随次序光滑地变，自由能守对称性。

$m$和$-m$只差一次翻转，能量、熵（entropy）都一样，所以自由能也一样。奇次项翻转后变号，一个也不许有。剩下的就是偶次项。

::anchor{id="def-landau-free-energy"}
把:term[序参量]{id="physics.condensed-matter.order-parameter"}均匀地维持在$m$，单位体积的自由能记作$f(T,m)$。假定它在${m=0}$附近能按$m$的幂展开，对称性不许可的项一律没有，只留最低的几次，使$f$在$|m|$大的地方往上走。这样写出的$f$叫作:term[朗道自由能]{id="physics.condensed-matter.landau-free-energy"}（Landau free energy）。翻转对称时，它是${f=f_0(T)+\frac a2(T-T_{\mathrm c})m^2+\frac c4m^4}$，$a$、$c$是正的常数。

读法：$f_0$和次序无关。$m^2$项说，稍稍排齐一点是亏是赚。$m^4$项说，排得太齐总要亏。

为什么$m^2$的系数取$a(T-T_{\mathrm c})$？${T>T_{\mathrm c}}$时，0 处要是谷底，系数得是正的。${T<T_{\mathrm c}}$时，0 处要是坡顶，系数得是负的。它光滑地穿过 0，靠近那里就是一条直线。

伊辛模型是它的特例。$n$是单位体积里的自旋数，那么${a=n\kB}$，${c=\frac13n\kB T_{\mathrm c}}$。

边界情况：它只在$m$很小时可信，也就是靠近相变时。离得远了，高次项都要算上。

::anchor{id="thm-landau-continuous"}
**定理**　设朗道自由能是${f=f_0(T)+\frac a2(T-T_{\mathrm c})m^2+\frac c4m^4}$，$a$、$c$是正的常数，序参量处处均匀，平衡时$f$最小，起伏不计。（1）没有外场，${T\ge T_{\mathrm c}}$时${m=0}$，${T<T_{\mathrm c}}$时${m=\pm\sqrt{\frac{a(T_{\mathrm c}-T)}c}}$。（2）${T>T_{\mathrm c}}$，加上很弱的外场$h$，$f$添上$-hm$，那么${\frac mh\to\frac1{a(T-T_{\mathrm c})}}$。（3）没有外场，温度升过$T_{\mathrm c}$时，单位体积的热容（heat capacity）跳掉${\Delta C=\frac{a^2T_{\mathrm c}}{2c}}$。

:::proof
**证明**：（1）对$m$求导，

$$
\pdv fm=m\bigl[a(T-T_{\mathrm c})+cm^2\bigr] .
$$

${T\ge T_{\mathrm c}}$时，方括号里在${m\ne0}$处是正的，$f$从 0 往两边都上升，最低处在 0。${T<T_{\mathrm c}}$时，$f$从 0 往右先降后升，转折处的方括号是 0，解出来就是$m$。左边照样。

（2）加上外场，最低处满足${a(T-T_{\mathrm c})m+cm^3=h}$。外场趋于 0，$m$也趋于 0，三次的一项比前一项小得多。略去它，相除就是结论。

（3）把（1）的$m$代回去，${T<T_{\mathrm c}}$时

$$
f=f_0(T)-\frac{a^2(T_{\mathrm c}-T)^2}{4c} .
$$

单位体积的熵是$-\dv fT$，热容是$-T\dv{^2f}{T^2}$。后一项给热容添上$\frac{a^2T}{2c}$。${T>T_{\mathrm c}}$时没有这一份，所以升过$T_{\mathrm c}$时少掉$\frac{a^2T_{\mathrm c}}{2c}$。
:::

读法：次序是连续地长出来的，像温度差的平方根。越靠近$T_{\mathrm c}$，越容易被外场拉动。热容却只跳一下。

代进伊辛模型的系数，（1）给出${\sqrt{3\bigl(1-\frac T{T_{\mathrm c}}\bigr)}}$，（3）给出每个自旋$\frac32\kB$。这正是[平均场近似](lesson:physics.thermal-physics.ising-model#thm-order-parameter)算过的。现在一次也没有数邻居。

$\frac12$次方和$a$、$c$是多少无关。所以照朗道理论，凡是能这样写$f$的相变，都按同样的次方变。这句话有多准，后面要和实验对。

冷的一侧，外场拉得动多少？第 1 题用这个办法，去认一页没有写明冷热的记录。

### 三次项逼出跳变

现在给液晶写$f$。头一步仍是问对称性：$s$和$-s$是一回事吗？

不是。$s$是正的，说明棒多半沿着轴。$s$是负的，说明棒多半躺在和轴垂直的平面里。一束筷子和撒在桌面上的筷子，怎么转也转不成一样。

没有哪种变换把$s$变成$-s$，三次项就没有理由去掉。

一次项呢？清的液体在一整段温度里都是${s=0}$，那里得是谷底，斜率是 0。所以一次项没有。写成

$$
f=f_0+\frac a2(T-T^*)s^2-\frac b3s^3+\frac c4s^4 .
$$

$T^*$是二次项变号的温度。$b$取正的，这就是说，沿着轴排比躺在平面里省。

::anchor{id="thm-cubic-jump"}
**定理**　设:term[朗道自由能]{id="physics.condensed-matter.landau-free-energy"}展开到四次为止是${f=f_0(T)+\frac a2(T-T^*)s^2-\frac b3s^3+\frac c4s^4}$，$a$、$b$、$c$是正的常数，:term[序参量]{id="physics.condensed-matter.order-parameter"}处处均匀，平衡时$f$最小，起伏不计。那么相变发生在${T_{\mathrm t}=T^*+\frac{2b^2}{9ac}}$，它高于$T^*$。${T>T_{\mathrm t}}$时${s=0}$。冷过$T_{\mathrm t}$时，$s$由 0 一下子跳到${s_{\mathrm t}=\frac{2b}{3c}}$。

:::proof
**证明**：提出$s^2$，括号里对$s$配方，

$$
f-f_0=s^2\Bigl[\frac c4\Bigl(s-\frac{2b}{3c}\Bigr)^2+\frac a2(T-T_{\mathrm t})\Bigr] .
$$

展开核对：$s$的一次项是$-\frac b3$，常数项是${\frac{b^2}{9c}+\frac a2(T-T_{\mathrm t})=\frac a2(T-T^*)}$，都对得上。

${T>T_{\mathrm t}}$时，方括号总是正的，最低处只有${s=0}$。${T=T_{\mathrm t}}$时，方括号在${s=\frac{2b}{3c}}$处是 0，那里和${s=0}$一样低。${T<T_{\mathrm t}}$时，${s=\frac{2b}{3c}}$处已经低于$f_0$，最低处不再是 0。

最低处的$s$也不会比$\frac{2b}{3c}$小。${0<s<\frac{2b}{3c}}$时，方括号没有那里低，$s^2$也没有那里大，乘出来就没有那里低。$s$是负的时，方括号比在$|s|$处大，更不会最低。

所以刚冷过$T_{\mathrm t}$，最低处就已经在$\frac{2b}{3c}$或更远。${T\to T_{\mathrm t}}$时它趋于$\frac{2b}{3c}$，因为到了$T_{\mathrm t}$，最低处只剩 0 和这一点。
:::

读法：0 旁边还是一个谷的时候，远处的谷已经沉得和它一样低了。所以等不到 0 变成坡顶，状态就先跳过去。

这是一级相变（first-order phase transition）。$s$跳了，熵也跟着跳，所以有潜热（latent heat）。莱尼策尔看到的「忽然变清」，不是他眼睛不够细。照朗道理论，那是对称性逼的。

回头看，这里没有问分子有多长，也没有问它们怎样吸引。只问$s$和$-s$一不一样，就断定了变清时要跳。

边界情况：

- ${b=0}$时，跳的一步缩成 0，回到连续的情形。对称性没有禁止三次项，它的系数也可能碰巧是 0，那要特意去调。
- 反过来不成立。没有三次项，也可能跳变。钛酸钡（barium titanate）的电极化（polarization）向上、向下是等价的，可它在约$120\,^\circ\mathrm C$处跳变。1953 年默茨（Walter Merz）量出，它的四次项是负的，式子要留到六次才有下界。
- 跳得大时，$s$已经不小，略去的五次、六次项说不定和留下的一样大。这时$s_{\mathrm t}$、$T_{\mathrm t}$的式子就只是个大概。
- 「一定跳」却照样能信。到了$T^*$，0 处的二次项是 0，三次项使$f$往$s$为正的一边下降。0 已经不是最低处，更高次的项改不了这一点。
- 可是这条论证也有失手的时候，见第 8 题。

### 不一样齐，要花钱

到这里，:term[序参量]{id="physics.condensed-matter.order-parameter"}处处一样。真的材料里，这里齐一点、那里乱一点。拉齐的力只管邻居，所以相邻两处差得越多，花的能量越多。

写成式子也只要问对称性。$m$随位置变得很慢，自由能就要添上含$\nabla m$的项。单独一个$\nabla m$是矢量，把整块材料转一转它就变了，不能进自由能。最低的一项是它的平方。

::anchor{id="def-gradient-energy"}
序参量$m(\vb r)$随位置慢慢变时，给单位体积的自由能添上$\frac g2|\nabla m|^2$，$g$是正的常数，这一项叫作:term[梯度项]{id="physics.condensed-matter.gradient-term"}（gradient term）。总的自由能是泛函（functional）${F[m]=\int\bigl[f(T,m)+\frac g2|\nabla m|^2\bigr]\dd V}$。这里材料各个方向的性质当作一样。

读法：序参量的坡越陡，花的能量越多。

为什么$g$是正的？要是负的，起伏越密越省，均匀的状态就站不住了。伊辛模型里看得更清楚：${s_i^2=1}$，所以${-Js_is_j=\frac J2(s_i-s_j)^2-J}$，差得越多越贵。

边界情况：「慢慢变」是说，在相邻原子的距离上几乎不变。要是隔一个原子就变一次，$\nabla m$本身就没有意义。

### 推一下，传多远

流体靠近临界点，本来透明的一管会变得一片乳白，这叫临界乳光（critical opalescence）。光被散开，是因为密的、疏的地方一团一团。[涨落](lesson:physics.thermal-physics.fluctuations)那一节说，团大到能和光的波长相比就白了。团为什么会越长越大，那里只当作已知。

一团能有多大？换一个好算的问法：在一点上推一下:term[序参量]{id="physics.condensed-matter.order-parameter"}，旁边跟着动，传得到多远？先看${T>T_{\mathrm c}}$，$m$很小，四次项不计。

外场$h(\vb r)$随位置变，自由能添上$-\int hm\,\dd V$。要让总和最小，用[欧拉-拉格朗日方程](lesson:math.calculus-of-variations.multivariable-functionals#thm-el-2d)（Euler–Lagrange equation）。那里是两个自变量，三个时照样每个各出一项：

$$
-g\nabla^2m+a(T-T_{\mathrm c})\,m=h .
$$

两边除以$g$。$m$前面的系数是长度平方的倒数，把这个长度记作

$$
\xi=\sqrt{\frac g{a(T-T_{\mathrm c})}} ,\qquad -\nabla^2m+\frac m{\xi^2}=\frac hg .
$$

在原点上推一下，就是${h=H\delta^3(\vb r)}$。没有$\frac m{\xi^2}$这一项时，答案是[基本解](lesson:math.pde.greens-functions#def-fundamental-solution)（fundamental solution）$\frac1{4\pi r}$。有了它，试试$\frac{e^{-r/\xi}}{4\pi r}$，记作$u$。

核对只要两行，办法和[格林函数](lesson:math.pde.greens-functions)第 8 题一样。离开原点，${\nabla^2u=\frac1r\dv{^2(ru)}{r^2}}$。${ru=\frac1{4\pi}e^{-r/\xi}}$求两次导，正好是$\frac{ru}{\xi^2}$。再看半径为$\varepsilon$的小球面，穿出去的总量是

$$
-4\pi\varepsilon^2u'(\varepsilon)=\Bigl(1+\frac\varepsilon\xi\Bigr)e^{-\varepsilon/\xi}\to1 .
$$

所以${-\nabla^2u+\frac u{\xi^2}=\delta^3(\vb r)}$。推一下的后果是${m=\frac Hg\cdot\frac{e^{-r/\xi}}{4\pi r}}$。

推一下传到大约$\xi$那么远，再远就几乎没有了。

没有人去推，热运动自己也在推。一处偶然偏高，旁边跟着偏高多少？这是涨落（fluctuation）的问题，答案却是同一个函数。

::anchor{id="thm-correlation-function"}
**定理**　设材料无限大，和温度为$T$的热库（heat reservoir）接触，${T>T_{\mathrm c}}$，没有外场。自由能是${\int\bigl[\frac a2(T-T_{\mathrm c})m^2+\frac g2|\nabla m|^2\bigr]\dd V}$，四次项不计，$a$、$g$是正的常数。那么相距$r$的两处，$r$比原子间距大得多时，${\langle m(\vb 0)m(\vb r)\rangle=\frac{\kB T}{4\pi g}\cdot\frac{e^{-r/\xi}}r}$，其中${\xi=\sqrt{\frac g{a(T-T_{\mathrm c})}}}$。

:::proof
**证明**：每一种分布$m(\vb r)$的自由能记作$F$，它已经把同一种分布里的许多微观态合在一起。所以这种分布出现的份量是$e^{-F/\kB T}$，[伊辛模型](lesson:physics.thermal-physics.ising-model#def-spontaneous-magnetization)那一节说$m$出现的机会时用过。

在原点推一下，自由能添上$-Hm(\vb 0)$，份量变成${w=e^{-(F-Hm(\vb 0))/\kB T}}$。所以

$$
\langle m(\vb r)\rangle=\frac{\sum w\,m(\vb r)}{\sum w} .
$$

$\sum$是对各种分布求和。对$H$求导，每求一次，$w$带下一个$\frac{m(\vb 0)}{\kB T}$。照[能量涨落](lesson:physics.thermal-physics.fluctuations#thm-energy-fluctuation)那条定理的算法，在${H=0}$处

$$
\kB T\,\dv{\langle m(\vb r)\rangle}H=\langle m(\vb 0)m(\vb r)\rangle-\langle m(\vb 0)\rangle\langle m(\vb r)\rangle .
$$

没有外场时，$m$和$-m$的份量一样，平均值是 0，后一项没有了。

左边就是「推一下，那里动多少」。自由能只有二次项，$w$围着最低处对称地分布，平均值就是最低处的$m$。上面已经算出，它是$H$乘$\frac{e^{-r/\xi}}{4\pi gr}$。
:::

读法：一处偏高，离它不到$\xi$的地方多半也偏高。离得比$\xi$远得多，两处就各晃各的。

把它对整个空间加起来，得到${\frac{\kB T}g\,\xi^2=\frac{\kB T}{a(T-T_{\mathrm c})}}$，正好是$\kB T$乘上[弱外场的结论](lesson:physics.condensed-matter.landau-theory#thm-landau-continuous)里的$\frac mh$。越容易推动，晃得越厉害，[涨落](lesson:physics.thermal-physics.fluctuations)第 6 题对体积说过同样的话。

::anchor{id="def-correlation-length"}
序参量在$\vb r$处偏离平均值$\delta m(\vb r)$。如果$r$很大时，相距$r$的两处的平均值$\langle\delta m(\vb 0)\,\delta m(\vb r)\rangle$大致按$e^{-r/\xi}$变小（前面可以带$r$的幂），就把$\xi$叫作:term[关联长度]{id="physics.condensed-matter.correlation-length"}（correlation length）。

读法：起伏时，大约$\xi$那么大的一团一起偏高、一起偏低。

为什么用偏离$\delta m$，不用$m$自己？冷透了的磁铁全朝上，隔多远都一致，可那是次序，不是起伏。减掉平均值，剩下的才是「谁跟着谁晃」。

边界情况：在$T_{\mathrm c}$上，照朗道理论$\xi$是无穷大，这时起伏只像$\frac1r$那样变小，没有一个长度管得住它。离开$T_{\mathrm c}$，只有朝上、朝下两种可挑的磁铁，不论往热走还是往冷走，$\xi$都变短。

可以朝任何方向、各个方向能量又一样的，冷的一侧不同。慢慢转一个方向几乎不花能量，方向的起伏就传得很远。离$T_{\mathrm c}$再远，它也大致像$\frac1r$那样变小，没有一个有限的$\xi$。

照朗道理论，大小的起伏另有一个有限的$\xi$。所以说这类材料冷的一侧的$\xi$，先要说清是哪一种起伏。这里只叙述，不推。

### 乳白色从哪里来

密的、疏的团为什么越长越大，现在说得出道理了。一团大约有$\xi$那么大。越靠近临界点，$\xi$的分母越小，团就越大。

先补上怎样量$\xi$。把$m$的起伏拆成一道道波，波长是$\frac{2\pi}q$的那一种有多强，就是$\langle m(\vb 0)m(\vb r)\rangle$的[傅里叶变换](lesson:math.pde.fourier-transform#def-fourier-transform)（Fourier transform）。那一节只有一个自变量，它的频率变量碰巧也写成$\xi$，和这里的:term[关联长度]{id="physics.condensed-matter.correlation-length"}是两回事。

三维时对整个空间积分，指数上换成$-i\vb q\cdot\vb r$。用球坐标（spherical coordinates），极轴取在$\vb q$的方向，${\vb q\cdot\vb r=qr\cos\theta}$。先对角度积分，

$$
\int_0^\pi e^{-iqr\cos\theta}\,2\pi\sin\theta\,\dd\theta=4\pi\,\frac{\sin qr}{qr} .
$$

再乘上关联函数和$r^2\,\dd r$，记积分的结果是$S(q)$，

$$
S(q)=\frac{\kB T}g\int_0^\infty e^{-r/\xi}\,\frac{\sin qr}q\,\dd r .
$$

$\sin qr$是$e^{iqr}$的虚部。两个指数合在一起，积分得$\frac1{\xi^{-1}-iq}$，它的虚部是$\frac q{q^2+\xi^{-2}}$。所以

$$
S(q)=\frac{\kB T}g\cdot\frac1{q^2+\xi^{-2}} .
$$

光、中子射进去，偏转多大的角度，就对应多大的$q$。角度越大，$q$越大。散射（scattering）的强弱和$S(q)$成正比，这里当作已知。

所以在几个角度上量光强，把倒数对$q^2$画出来，应当是一条直线。它和纵轴的交点，除以它的斜率，就是$\xi^{-2}$。光强用什么单位量都不要紧，相除时约掉了。

1914 年，奥恩斯坦（Leonard Ornstein）和泽尼克（Frits Zernike）算临界点的散射，把各处之间的关联算了进去。上面这个式子就用他们的名字。画直线的做法是后来的事。

流体里，$m$换成密度和临界点的密度之差，$T$从高处靠近$T_{\mathrm c}$。$\xi$越长，$q$小的光越强，最多和$\xi^2$成正比。取${\xi=\xi_0\bigl(\frac{T_{\mathrm c}}{T-T_{\mathrm c}}\bigr)^\nu}$，$\xi_0$和分子的大小同一个量级，这里取$0.15\,\mathrm{nm}$。朗道理论的$\nu$是$\frac12$。

1971 年，卢纳切克（Joseph Lunacek）和坎内尔（David Cannell）用光散射量二氧化碳，${\nu=0.633}$，误差约$0.01$。它的临界温度是$304\,\mathrm K$。照这个数算：

- 高出$1\,\mathrm K$，$\xi$约$5.6\,\mathrm{nm}$。这是$\xi_0$的三十几倍，朝前散射的光就是$\xi$只有$\xi_0$那么长时的一千多倍。
- 高出$0.03\,\mathrm K$，$\xi$约$50\,\mathrm{nm}$。可见光的波长除以$2\pi$，约是六十到一百二十纳米，已经是同一个量级。
- 照$\frac12$次方，要近到$0.003\,\mathrm K$才有$50\,\mathrm{nm}$。

强了一千多倍，是不是就白了？还差得远。原来散掉的只是极小的一份。

粗算一下（这里不推）。高出$1\,\mathrm K$时，一厘米厚的管子只散掉百分之几的光，看着仍然透明。高出$0.03\,\mathrm K$时，散掉的已经过半。再近一些，光出来以前要在里面散射许多次，管子才成了乳白。

卢纳切克和坎内尔还看到，紧靠临界点时，光强并不完全合那条直线。偏得很小，第 3 题不计。

所以不是里面多了什么东西。同样的分子，离临界点越近，牵着手一起晃的一团越大，光也就越难直着穿过去。朗道理论说对了为什么，长得多快却说慢了。

### 什么时候不能信它

朗道理论把:term[序参量]{id="physics.condensed-matter.order-parameter"}当成一个平稳的数，起伏不计。$\nu$差了，$m$的$\frac12$次方也差了：[实测和数值计算](lesson:physics.thermal-physics.ising-model)给出约 0.33。毛病出在哪里？

比一比两样东西。一样是冷的一侧，次序自己的大小${m_0^2=\frac{a\delta}c}$，$\delta$是离$T_{\mathrm c}$的温度差。另一样是热的一侧，同样差$\delta$时，边长为$\xi$的一块里$m$晃多少。

一块里大家一起晃，当作均匀的。它的自由能是$\frac a2\delta m^2$乘体积$\xi^3$。照能量均分（equipartition），平均是$\frac12\kB T$，所以

$$
\langle m^2\rangle\approx\frac{\kB T_{\mathrm c}}{a\delta\,\xi^3} .
$$

朗道理论要可信，它就得比$m_0^2$小得多。两者之比是

$$
\frac{\langle m^2\rangle}{m_0^2}\approx\frac{\kB T_{\mathrm c}\,c}{a^2\delta^2\xi^3} .
$$

靠近$T_{\mathrm c}$，分母里的$\delta^2$变小，$\xi^3$变大。后者只按$\delta^{-3/2}$长，抵不过前者。所以越靠近，比值越大，起伏总有一天盖过次序自己。

$a$、$c$不好量，换成量得到的。热容的跳跃是${\Delta C=\frac{a^2T_{\mathrm c}}{2c}}$，所以${\frac c{a^2}=\frac{T_{\mathrm c}}{2\Delta C}}$。再写${\xi=\xi_0\sqrt{\frac{T_{\mathrm c}}\delta}}$，${\xi^3=\xi_0^3\bigl(\frac{T_{\mathrm c}}\delta\bigr)^{3/2}}$。代进去，

$$
\frac{\langle m^2\rangle}{m_0^2}\approx\frac{\kB}{2\Delta C\,\xi_0^3}\sqrt{\frac{T_{\mathrm c}}\delta} .
$$

要它远小于 1，把根号移到另一边，两边平方，就得到一条能拿实验数据去代的判据。

::anchor{id="thm-ginzburg-criterion"}
**金兹堡判据（Ginzburg criterion）**　三维材料，:term[朗道自由能]{id="physics.condensed-matter.landau-free-energy"}里没有三次项，${c>0}$，${\xi=\xi_0\sqrt{T_{\mathrm c}/\delta}}$，$\delta$是离$T_{\mathrm c}$的温度差，$\Delta C$是朗道理论里单位体积热容的跳跃。那么粗略地说，${\frac\delta{T_{\mathrm c}}\gg\Bigl(\frac{\kB}{2\Delta C\,\xi_0^3}\Bigr)^2}$时，起伏才可以不计。这是量级的估计，前面的数字因子靠不住。

读法：看边长为$\xi_0$的一小块里，热容一共跳了几个$\kB$。份数越多，起伏越能互相抵掉，朗道理论能用到离$T_{\mathrm c}$越近的地方。这样的估计，列瓦纽克（Arkady Levanyuk）1959 年、金兹堡（Vitaly Ginzburg）1960 年先后给出。

边界情况：空间是$d$维时，体积换成$\xi^d$，比值按$\delta^{\frac d2-2}$变。维数大于 4，越靠近比值越小，朗道理论越准。

维数小于 4 就反过来，二维又比三维涨得快。真的材料至多三维，所以靠近连续相变点，迟早要换别的办法。

换什么办法，要讲[临界点与重整化群](lesson:physics.condensed-matter.real-space-renormalization)。

## 几何图像

![左右两幅曲线图，横轴是序参量，纵轴是自由能减去序参量为 0 时的值。左幅没有三次项，三条曲线都左右对称：最上面一条只有中间一个谷；中间一条谷底很平；最下面一条有左右两个一样深的谷，中间是坡顶。右幅有三次项，四条曲线不对称：最上面一条只在 0 处有谷；第二条在 0 和右边各有一个谷，两个谷底一样低，都落在横轴上；第三条右边的谷更低，0 处仍是一个浅谷；第四条在 0 处已经不是谷，曲线从左上方往右下方穿过原点](two-kinds-of-valleys.svg)

两幅图都由上往下冷下去。左边，谷底从中间连续地滑向两旁。右边，中间的谷还在，右边的谷就先沉到了一样低，状态只好跳过去。右幅最下面一条是${T=T^*}$，中间那个谷到这时才消失。

:::anim{component="function-plot"}
range: { x: [-1.5, 1.8], y: [-0.6, 0.6] }
functions:
  - expr: "k*x^2/2 - b*x^3/3 + x^4/2"
    label: |
      $f-f_0$
sliders:
  - name: k
    min: -1
    max: 1.5
    step: 0.05
    default: 1.3
    label: |
      二次项的系数$a(T-T^*)$
  - name: b
    min: 0
    max: 3
    step: 0.1
    default: 3
    label: |
      三次项的系数$b$
:::

横轴（图上写作 x）是:term[序参量]{id="physics.condensed-matter.order-parameter"}，四次项的系数取定，${c=2}$。先让$b$停在 3，把二次项的系数从 1.3 往下拖。拖到 1 时，右边的谷底正好碰到横轴，这就是相变。

再把$b$拖到 0，重来一遍。这回没有突然冒出来的谷，两边的谷从中间慢慢分开。把$b$调小，跳的那一步也变小。

## 例题

### 例 1　第二个熔点为什么只要那么一点热

MBBA 是一种室温附近的棒状液晶分子。有人仔细量过它的两个熔点（数据是真实的）：

- $295.7\,\mathrm K$，晶体变成浑的液体，每摩尔吸热$12.9\,\mathrm{kJ}$。
- $320.1\,\mathrm K$，浑的变清，每摩尔吸热$0.284\,\mathrm{kJ}$，只有前者的四十五分之一。

变清以前，$s$约是 0.3。这么小的一份潜热，是真的在跳，还是杂质造成的？由$s$估一估，该有多少。

**为什么想到这么做**：讲解已经说了，对称性放行三次项，该跳。剩下的问题是跳的那一步值多少热。潜热等于温度乘熵的跳跃，而变清时乱掉的只是朝向。所以要算的是：让许多根棒的平均是$s$，熵要少多少。

**推导**：先看一根朝向随便的棒，记${P=\frac{3\cos^2\theta-1}2}$。朝向均匀时，$\cos\theta$在$-1$到 1 之间均匀分布，记作$u$。$P$的平均是 0，方差（variance）是

$$
\langle P^2\rangle=\frac12\int_{-1}^1\Bigl(\frac{3u^2-1}2\Bigr)^2\dd u=\frac15 .
$$

$N$根棒各自随便朝，平均值$s$的方差就是$\frac1{5N}$。由[中心极限定理](lesson:math.probability.central-limit-theorem)（central limit theorem），$s$近似服从正态分布（normal distribution），概率密度和$e^{-\frac52Ns^2}$成正比。

概率之比就是朝法多少之比，取对数乘$\kB$是熵差。所以平均是$s$时，每根棒的熵少了约$\frac52\kB s^2$。那条定理只管$s$很小的时候，$s$大了就是借用。这一步只留到$s^2$，${s=0.3}$时误差不到一成。

变清时，这份熵还回来。每摩尔的潜热约是

$$
L\approx\frac52RTs^2=\frac52\times8.31\times320\times0.3^2\,\mathrm{J/mol}\approx0.60\,\mathrm{kJ/mol} .
$$

量到的是$0.284\,\mathrm{kJ/mol}$，同一个量级，差了约两倍。

我们把清的液体里的棒当作各朝各的。其实靠近相变时，挨着的几根已经大致同向，熵没有那么多可还，所以估大了。

跳是真的，只是跳得小。第一个熔点上，位置的次序整个散掉，要一大份热。第二个熔点上，三成左右的朝向次序散掉，只要一点。两个熔点，是两种次序各散各的。

### 例 2　液面是怎样消失的

玻璃管里封着二氧化碳，下面是液，上面是气，平均密度正好是临界密度。慢慢加热到$31\,^\circ\mathrm C$，液面没有升到顶，也没有降到底，它就在原处变淡，不见了。

把密度减去临界点的密度当作:term[序参量]{id="physics.condensed-matter.order-parameter"}$m$，照${f=f_0-\frac a2\delta m^2+\frac c4m^4}$加上:term[梯度项]{id="physics.condensed-matter.gradient-term"}来算，${\delta=T_{\mathrm c}-T}$。液面有多厚？:term[表面张力]{id="physics.continuum-mechanics.surface-tension"}（surface tension）怎样随$\delta$变？由低$10\,\mathrm K$加热到只低$0.1\,\mathrm K$，张力降到几分之一？

**为什么想到这么做**：液体里${m=m_0}$，气体里${m=-m_0}$，${m_0=\sqrt{\frac{a\delta}c}}$，两边一样低。当中总得有一层从$-m_0$变到$m_0$。

变得急，梯度项贵。变得慢，$m$在两谷之间停得久，也贵。最省的厚度，由两样折中定出来。

**推导**：$m$只随高度$x$变，从气体指向液体。欧拉-拉格朗日方程是

$$
gm''=-a\delta m+cm^3 .
$$

两边乘$m'$，积一次分。远处${m=\pm m_0}$、${m'=0}$，定下常数，

$$
\frac g2m'^2=\frac c4\bigl(m_0^2-m^2\bigr)^2 .
$$

记${\xi'=\sqrt{\frac g{a\delta}}}$，它和热的一侧$\xi$的式子相同。开方，分离变量，解是

$$
m=m_0\tanh\frac x{\sqrt2\,\xi'} .
$$

代回去核对：$\tanh$的导数是${1-\tanh^2}$，所以${m'=\frac{m_0^2-m^2}{\sqrt2\,\xi'm_0}}$。而${\sqrt2\,\xi'm_0=\sqrt{\frac{2g}c}}$，两边平方，正好是上面的等式。

所以液面不是一张没有厚度的皮，它大约有几个$\xi'$厚，按$\delta^{-1/2}$变厚。

单位面积多出的自由能就是表面张力$\sigma$。由上面的等式，两项相等，合起来是$gm'^2$。把$m'\,\dd x$换成$\dd m$，

$$
\sigma=\int_{-\infty}^\infty gm'^2\,\dd x=\sqrt{\frac{gc}2}\int_{-m_0}^{m_0}\bigl(m_0^2-m^2\bigr)\dd m=\frac43\sqrt{\frac{gc}2}\,m_0^3 .
$$

$m_0^3$和$\delta^{3/2}$成正比。$\delta$变成百分之一，张力就变成千分之一，厚度变成 10 倍。所以液面是变厚、变软，最后淡掉的。

1893 年，范德瓦耳斯（Johannes van der Waals）用同样的想法算出了$\frac32$次方。他自己就注意到，毛细管的数据不肯照$\frac32$走。

1969 年，布夏（M. A. Bouchiat）和默尼耶（J. Meunier）由液面散射的光量二氧化碳。他们从低$30\,\mathrm K$一直量到只低$0.035\,\mathrm K$，得到$1.253$次方。照它算，张力只降到约三百二十分之一。

想法是对的，次方是错的，和前面$\xi$的情形一样。

## 常见误区

- 「对称破缺，就是规律不再对称了。」规律没有变。把冷下来的铁整个翻过来，得到的状态一样稳当。破掉的是那一个状态的对称，不是能量式子的对称。
- 「没有三次项，相变就一定连续。」没有三次项，只是少了一个非跳不可的理由。四次项的系数是负的，照样会跳，钛酸钡就是这样。
- 「:term[关联长度]{id="physics.condensed-matter.correlation-length"}就是排齐的一片有多大。」只能朝上、朝下的磁铁冷透了，整块排齐，关联长度却很短。一处偶然翻了，邻居马上把它拉回来，牵连不到远处。它说的是起伏一起晃多远，不是次序铺多远。
