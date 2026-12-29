---
id: physics.condensed-matter.pn-junction
title: |
  掺杂、pn 结与晶体管
goal: |
  会由费米能级求载流子的多少和 pn 结两边的电势差，推出二极管的电流公式，并说明场效应晶体管和发光二极管怎样工作。
prerequisites: [physics.quantum-mechanics.bloch-electrons, physics.thermal-physics.quantum-statistics, physics.thermal-physics.density-of-states, physics.thermal-physics.brownian-motion, physics.electromagnetism.gauss-differential]
minutes: 119
summary: |
  电压改坡的高低，坡每低$\kB T\ln10$，翻过去的电子多十倍。
status: reviewed
---

## 这一节要回答的问题

一只绿色的发光二极管（light-emitting diode，LED），什么电源也不接，两脚只连着一只电压表。代尔夫特理工大学有一个课堂演示：拿白光照着它，表上读出 1.38 伏。换成红色的激光，一点读数也没有。

它本来是花电发光的。怎么倒过来，拿光发起电来了？又为什么还挑颜色？

## 讲解

### 五万亿个原子里一个

管子要发电，里面得有能跑的电荷。纯净的硅里，能跑的电子少得出奇，平均五万亿个原子里才有一个。这个数从哪里来？

先看一块纯净的硅。电子正好填满一批能带（energy band），上面隔着$1.12\,\mathrm{eV}$的能隙（band gap），再上面的能带是空的。

::anchor{id="def-conduction-valence"}
半导体（semiconductor）里，绝对零度时填满的能带中最高的一批，叫作价带（valence band），带顶的能量记作$E_{\mathrm v}$。隔着能隙、上面空着的一批，叫作导带（conduction band），带底的能量记作$E_{\mathrm c}$。能隙的宽度是${E_{\mathrm g}=E_{\mathrm c}-E_{\mathrm v}}$。

读法：能跑的有两种，导带里的电子，和价带里的[空穴](lesson:physics.quantum-mechanics.bloch-electrons#def-hole)（hole）。

为什么只看这两批：更深的能带离得远，热运动动不了它们。边界情况：带底、带顶可以不在同一个标号$k$处。硅就不在，这一点后面要紧。

热运动会把少数电子送过能隙。每立方厘米的硅有$5\times10^{22}$个原子，送上去几个？

电子是费米子（fermion）。一个状态占不占得上，由它的能量和化学势（chemical potential）差多少来定。

::anchor{id="def-fermi-level"}
处在平衡态的半导体里，电子的化学势叫作:term[费米能级]{id="physics.condensed-matter.fermi-level"}（Fermi level），记作$E_{\mathrm F}$，和$E_{\mathrm c}$、$E_{\mathrm v}$从同一个零点算起。

读法：能量正好是$E_{\mathrm F}$的状态，占着的机会是一半，见[费米-狄拉克分布](lesson:physics.thermal-physics.quantum-statistics#thm-fermi-dirac)（Fermi–Dirac distribution）。

为什么另起一个名字：电子带电，两处的电势（electric potential）可以不同。把静电的势能也算进$E_{\mathrm c}$、$E_{\mathrm v}$，两处的$E_{\mathrm F}$才能直接比高低。

边界情况：它不必是哪个状态的能量。纯净的硅里，它落在能隙中间附近，那里一个状态也没有。

导带里的状态，离$E_{\mathrm F}$都有好几个$\kB T$。室温下$\kB T$是$0.0259\,\mathrm{eV}$，硅的能隙有它的四十多倍宽。所以每个状态占着的机会都很小，可以照[经典极限](lesson:physics.thermal-physics.quantum-statistics#thm-classical-limit)来算。

::anchor{id="thm-carrier-density"}
**定理（电子和空穴的多少）**　设半导体处在平衡态，温度是$T$，${T>0}$，电子互不影响，$E_{\mathrm F}$在能隙里，离$E_{\mathrm c}$、$E_{\mathrm v}$都有好几个$\kB T$。那么每单位体积里，导带的电子有${n=N_{\mathrm c}e^{-(E_{\mathrm c}-E_{\mathrm F})/\kB T}}$个，价带的空穴有${p=N_{\mathrm v}e^{-(E_{\mathrm F}-E_{\mathrm v})/\kB T}}$个。$N_{\mathrm c}$、$N_{\mathrm v}$只由能带的样子和温度定。于是${np=N_{\mathrm c}N_{\mathrm v}e^{-E_{\mathrm g}/\kB T}}$，里面没有$E_{\mathrm F}$。

:::proof
**证明**：先数电子。能量是$E$的状态，占着的机会约是$e^{-(E-E_{\mathrm F})/\kB T}$。写成两个因子，

$$
e^{-(E-E_{\mathrm F})/\kB T}=e^{-(E_{\mathrm c}-E_{\mathrm F})/\kB T}\cdot e^{-(E-E_{\mathrm c})/\kB T} .
$$

前一个和状态无关，提到外面。后一个对导带的全部状态相加，再除以体积，记作$N_{\mathrm c}$。

再数空穴。能量是$E$的状态空着的机会是

$$
1-\frac1{e^{(E-E_{\mathrm F})/\kB T}+1}=\frac1{e^{(E_{\mathrm F}-E)/\kB T}+1}\approx e^{-(E_{\mathrm F}-E)/\kB T} .
$$

它和电子的式子只是上下颠倒。同样拆开，对价带的状态相加，得到$N_{\mathrm v}$。两式相乘，$E_{\mathrm F}$正好消掉。
:::

读法：$E_{\mathrm F}$往上挪，电子多了，空穴就少了，两者的乘积不动。

$N_{\mathrm c}$有多大？设带底附近是抛物线，有效质量（effective mass）是$m^*$。求和要的只是带底上面几个$\kB T$，这正是[态密度](lesson:physics.thermal-physics.density-of-states)（density of states）里算过的自由粒子的求和。电子的自旋（spin）有两个取向，所以

$$
N_{\mathrm c}=2\Bigl(\frac{2\pi m^*\kB T}{h^2}\Bigr)^{3/2} .
$$

$m^*$取电子自己的质量，室温下约是每立方厘米$2.5\times10^{19}$个。硅的带底不止一处，弯得也不一样，合起来量得的$N_{\mathrm c}$、$N_{\mathrm v}$都约是$3\times10^{19}$。

::anchor{id="def-intrinsic-density"}
纯净的半导体处在平衡态时，每单位体积里电子和空穴一样多，这个数叫作本征载流子浓度（intrinsic carrier density），记作$n_{\mathrm i}$。由上面的定理，${n_{\mathrm i}^2=N_{\mathrm c}N_{\mathrm v}e^{-E_{\mathrm g}/\kB T}}$。

读法：它是热运动在这种材料、这个温度下，自己送得上去的个数。为什么一样多：每送上去一个电子，下面正好留下一个空位。

代进硅的数，算出每立方厘米$1.2\times10^{10}$个，实测约$1.0\times10^{10}$个。差的两成，来自几个数都取了整。能隙在指数里，单是它差百分之一就够了。下面都用$1.0\times10^{10}$。

$5\times10^{22}$个原子里只有这么多，五万亿里的一个就是这样来的。换作铜，每个原子都给一个。所以纯净的硅几乎不导电。

这也说明硅有多怕脏：随便混进一点别的东西，就把这一个比下去了。

### 五百万个里换一个

干脆故意把它弄脏。硅有四个外层电子，磷有五个，硼有三个。

::anchor{id="def-doping"}
往半导体里掺进少量别的原子，来改变电子和空穴的多少，叫作:term[掺杂]{id="physics.condensed-matter.doping"}（doping）。能把一个电子送进导带、自己变成正离子的杂质，叫作:term[施主]{id="physics.condensed-matter.donor"}（donor）。能从价带收下一个电子、留下一个空穴，自己变成负离子的杂质，叫作:term[受主]{id="physics.condensed-matter.acceptor"}（acceptor）。施主占上风的叫 n 型，受主占上风的叫 p 型。

读法：施主给，受主收。硅里的磷是施主，硼是受主。

磷多出的那个电子，为什么留不住？它绕着磷离子，像一个放大了的氢原子，见[能带中的电子与有效质量](lesson:physics.quantum-mechanics.bloch-electrons)第 6 题。硅把吸引削弱到约$\frac1{12}$，实测只要$0.045\,\mathrm{eV}$就拆得开。室温下，电子几乎全跑进了导带。

边界情况：冷到几十开，电子会回到磷原子身边。这笔账算过，见[费米-狄拉克分布与玻色-爱因斯坦分布](lesson:physics.thermal-physics.quantum-statistics)第 3 题。换进来的原子和硅的外层电子一样多时，例如锗，既不给也不收。

设每立方厘米有$N_{\mathrm D}$个施主、$N_{\mathrm A}$个受主，全都电离了。整块硅仍旧不带电，正的和负的一样多：

$$
p+N_{\mathrm D}=n+N_{\mathrm A},\qquad np=n_{\mathrm i}^2 .
$$

两个方程，定出两个未知数。

只掺磷，每立方厘米$10^{16}$个，也就是五百万个硅原子里换掉一个。空穴少得可以不计，所以${n\approx10^{16}}$，${p\approx\frac{10^{20}}{10^{16}}=10^4}$。

五百万分之一的改动，电子变成原来的一百万倍，空穴只剩原来的一百万分之一。没有人去碰空穴，它们是被多出来的电子填掉的。

::anchor{id="def-majority-minority"}
n 型里的电子、p 型里的空穴，叫作多数载流子（majority carrier）。n 型里的空穴、p 型里的电子，叫作少数载流子（minority carrier）。

读法：上面那块硅里，多数和少数差一万亿倍。为什么还给少数的起名字：下面会看到，二极管的电流全由它们说了算。

边界情况：纯净的硅里两者一样多，没有多数少数之分。

:term[费米能级]{id="physics.condensed-matter.fermi-level"}也跟着挪了。由${n=N_{\mathrm c}e^{-(E_{\mathrm c}-E_{\mathrm F})/\kB T}}$，它升到离导带底只有$0.21\,\mathrm{eV}$。换成硼，它就降到离价带顶这么近。

### 接起来，电子为什么停下

一块硅，左半边掺硼，右半边掺磷。右边的电子多，左边的几乎没有，电子往左扩散（diffusion）。空穴往右扩散。这样下去，两边会混匀吗？

不会。电子过去了，磷离子留在原地，右边就带了正电。左边留下硼离子，带负电。中间生出一个电场（electric field），从右指向左，把后来的电子推回去。

::anchor{id="def-pn-junction"}
同一块半导体里，p 型和 n 型相接的地方，叫作:term[pn 结]{id="physics.condensed-matter.pn-junction"}（p–n junction）。交界处两侧各有一薄层，能跑的电子和空穴几乎都走光了，只剩下带电的:term[施主]{id="physics.condensed-matter.donor"}和:term[受主]{id="physics.condensed-matter.acceptor"}，叫作:term[耗尽层]{id="physics.condensed-matter.depletion-region"}（depletion region）。没有外加电压、处在平衡态时，n 型一边的电势比 p 型一边高出的数，叫作内建电势差（built-in potential），记作$V_{\mathrm{bi}}$。

读法：两边谁也不肯让的那一段，就是耗尽层。为什么要「同一块」：两块硅随便压在一起，中间隔着氧化层和排错的原子，电子过不去。

平衡在哪里？电子[从化学势高的一边流向低的一边](lesson:physics.thermal-physics.chemical-potential#thm-mu-flow)。流到两边的$E_{\mathrm F}$一样高，就停了。

::anchor{id="thm-built-in-potential"}
**定理（内建电势差）**　设 pn 结处在平衡态，温度是$T$，没有外加电压。离交界远处，p 型一边每单位体积有$N_{\mathrm A}$个受主，n 型一边有$N_{\mathrm D}$个施主，全都电离，都比$n_{\mathrm i}$多得多，又没有多到使$E_{\mathrm F}$靠近带边几个$\kB T$以内。那么${V_{\mathrm{bi}}=\frac{\kB T}e\ln\frac{N_{\mathrm A}N_{\mathrm D}}{n_{\mathrm i}^2}}$。

:::proof
**证明**：n 型一边的电势高出$V_{\mathrm{bi}}$，电子的能量就低$eV_{\mathrm{bi}}$。所以 p 型一边的$E_{\mathrm c}$，比 n 型一边的高$eV_{\mathrm{bi}}$。

两边的$E_{\mathrm F}$相同。照电子个数的式子，两边之比只看$E_{\mathrm c}$差多少：

$$
\frac{n\text{（n 型一边）}}{n\text{（p 型一边）}}=e^{eV_{\mathrm{bi}}/\kB T} .
$$

n 型一边的电子是$N_{\mathrm D}$个，p 型一边的是$\frac{n_{\mathrm i}^2}{N_{\mathrm A}}$个。代进去，取对数。
:::

读法：要挡住多大的浓度差，就要多高的坡。浓度差十倍，坡高$60\,\mathrm{mV}$。

两边各$10^{16}$时，电子的浓度差一万亿倍，${V_{\mathrm{bi}}\approx0.71\,\mathrm V}$。

可是拿电压表接在两头，量不到这$0.71$伏，读数是 0。电压表量的是两头:term[费米能级]{id="physics.condensed-matter.fermi-level"}之差，平衡时它们一样高。要表上有读数，得把两边的费米能级错开，例如接上电池，或者拿光照。

耗尽层有多厚？[高斯定律的微分形式](lesson:physics.electromagnetism.gauss-differential)例 2 里的两层电荷，正是它。那里的电场是一个三角形，最高处记作$E_0$，两层各厚$w$，面积$E_0w$就是电势差。

那道例题是在真空里算的。硅里的电荷会偏开一点，把电场削弱到$\frac1{11.7}$，这里当已知。所以${E_0=\frac{eN_{\mathrm D}w}{11.7\,\varepsilon_0}}$，和${E_0w=V_{\mathrm{bi}}}$联立，

$$
w=\sqrt{\frac{11.7\,\varepsilon_0V_{\mathrm{bi}}}{eN_{\mathrm D}}}\approx0.21\,\mathrm{\mu m} .
$$

最强处的电场约$3\times10^6\,\mathrm{V/m}$。没有电源，也没有火花，不到半微米厚的一层里，电场已经和空气打火花时一样强。

这里把耗尽层当作边界分明、里面一个电子也没有。真的边上有一小段过渡，厚零点零几微米。

### 多数的爬坡，少数的下滑

平衡时坡上并不安静。看电子，有两队人在走。

- n 型一边的电子极多，可是要爬$0.71\,\mathrm{eV}$的坡，绝大多数爬不上去。
- p 型一边的电子极少，可是走到坡边就滑下去，一个也不拦。

两队每秒过去的一样多，所以没有电流。

现在接上电池，正极接 p，负极接 n，电压是$V$。坡低了$eV$。爬坡的一队，人数照[玻尔兹曼因子](lesson:physics.thermal-physics.boltzmann-distribution#def-boltzmann-factor)（Boltzmann factor）变成$e^{eV/\kB T}$倍。下滑的一队，本来就没有东西拦着，坡高坡低都一样，还是 1 倍。

拿$300\,\mathrm K$数一数。只数过去以后不再回来的，把下滑的一队当作 1：

| 电压 | 爬坡 | 下滑 | 净剩 |
| --- | --- | --- | --- |
| 反接$0.12\,\mathrm V$ | 0.01 | 1 | $-0.99$ |
| 反接$0.06\,\mathrm V$ | 0.1 | 1 | $-0.9$ |
| 0 | 1 | 1 | 0 |
| 正接$0.06\,\mathrm V$ | 10 | 1 | 9 |
| 正接$0.12\,\mathrm V$ | 104 | 1 | 103 |
| 正接$0.30\,\mathrm V$ | 11 万 | 1 | 11 万 |

净的电流正比于${e^{eV/\kB T}-1}$。电池反接，爬坡的一队很快就没有了，只剩那一点下滑的。照这样数，电池加得再狠也不增加。

这就是单向导电。还差一个数：下滑的一队每秒有几个？这要看少数载流子能从多远的地方走来。

p 型里多出的电子活不久，它会遇上空穴，落进空位，这叫复合（recombination）。设每个多出的电子，平均过$\tau$这么久就复合掉。这段时间里它一直在扩散。

::anchor{id="def-diffusion-length"}
少数载流子的扩散系数（diffusion coefficient）是$D$，多出来的平均过$\tau$这么久就复合掉。${L=\sqrt{D\tau}}$叫作扩散长度（diffusion length）。

读法：它大约是少数载流子复合以前走开的距离。[布朗运动与扩散](lesson:physics.thermal-physics.brownian-motion)里，均方根距离是$\sqrt{2Dt}$，两者只差一个数字。

为什么这样定义：下面的方程里，恰好是这个组合。边界情况：样品比$L$还短时，电子没来得及复合就走到了头，要另算。

硅里电子的$D$约是$30\,\mathrm{cm^2/s}$。设平均活$10\,\mathrm{\mu s}$，扩散长度就约是$0.17\,\mathrm{mm}$。上面那个:term[耗尽层]{id="physics.condensed-matter.depletion-region"}，一侧才$0.21\,\mathrm{\mu m}$，差了八百倍。所以离坡边近两百微米的少数载流子，也有机会走到坡边。

::anchor{id="thm-diode-equation"}
**定理（二极管的电流）**　设 pn 结两边的:term[掺杂]{id="physics.condensed-matter.doping"}合内建电势差那条定理的条件，加了电压$V$，p 型一边接正极时$V$为正，${V<V_{\mathrm{bi}}}$，各处温度都是$T$，电流稳定，只沿一个方向变。又设少数载流子在各处仍比多数的少得多，耗尽层里不产生也不复合，两边都比扩散长度长得多，电压全落在耗尽层上。那么电流是${I=I_0\bigl(e^{eV/\kB T}-1\bigr)}$。每单位面积的$I_0$是${en_{\mathrm i}^2\Bigl(\frac{D_{\mathrm n}}{L_{\mathrm n}N_{\mathrm A}}+\frac{D_{\mathrm p}}{L_{\mathrm p}N_{\mathrm D}}\Bigr)}$，下标 n 说的是 p 型里的电子，下标 p 说的是 n 型里的空穴。

:::proof
**证明**：先看电子。取 p 型一边，$x$从耗尽层的边上量起，往 p 型里面为正。

第一步，边上有多少电子。坡上来回穿行的电子极多。爬上坡顶的，大多还没有往里走远，又滑了回去。上面的表没有数这些人，只数一去不回的。

来回的人数都比净流过去的多得多，所以坡上差不多仍是平衡，照玻尔兹曼因子分布。坡高是$e(V_{\mathrm{bi}}-V)$，坡底有$N_{\mathrm D}$个，坡顶就有

$$
n(0)=N_{\mathrm D}\,e^{-e(V_{\mathrm{bi}}-V)/\kB T}=\frac{n_{\mathrm i}^2}{N_{\mathrm A}}\,e^{eV/\kB T} .
$$

平衡时那里是${n_0=\frac{n_{\mathrm i}^2}{N_{\mathrm A}}}$。加上电压，变成$e^{eV/\kB T}$倍。

第二步，往里走怎样变少。p 型里几乎没有电场，电子只靠扩散。照菲克定律（Fick's law），每秒每单位面积穿过$x$处的电子是$-D\dv nx$。

取$x$到${x+\dd x}$的一薄层。流进来的减去流出去的，等于这一层里复合掉的：

$$
D\,\dv{^2n}{x^2}=\frac{n-n_0}\tau .
$$

多出来的电子${n-n_0}$，求两次导变成自己的$\frac1{L^2}$倍。解是$e^{-x/L}$和$e^{x/L}$的叠加，后一个往里无限变大，去掉：

$$
n-n_0=\bigl(n(0)-n_0\bigr)e^{-x/L}=n_0\bigl(e^{eV/\kB T}-1\bigr)e^{-x/L} .
$$

第三步，求电流。在${x=0}$处，每秒穿过的电子是${\frac DL\,n_0\bigl(e^{eV/\kB T}-1\bigr)}$。乘上$e$，代进$n_0$，就是电子的一份。

空穴照样算，只把两边对调。耗尽层里不产生也不复合，两份电流穿过它都不变，可以在那里相加。
:::

读法：正着加，过了一百来毫伏，每再加$60\,\mathrm{mV}$，电流变成十倍。照这条公式，反着加时，电流停在$-I_0$。1949 年，肖克利（William Shockley）写下了这条公式。

看$n_{\mathrm i}^2$在哪里：它在前面的系数里，整条曲线都由少数载流子的多少来定。照上面的数算，电子一份每平方厘米约$3\times10^{-12}\,\mathrm A$。空穴的一份差不多大，合起来$I_0$约$5\times10^{-12}\,\mathrm A$，小得几乎量不出。正着加到$0.6\,\mathrm V$，电流就有约$60\,\mathrm{mA}$。

和真的比：好的硅管在中间一段电流上，每十倍确实是$60\,\mathrm{mV}$上下。两头不对：

- 电流很小、或者反着加时，硅的耗尽层里自己会产生、复合。量到的反向电流常是上式的成百上千倍，也不真的停住。
- 电流很大时，少数的不再少，两边的硅和导线也要分去电压。

反着加到几十、几百伏，还会突然打通，这里不讲。

### 倒着用：光和电互换

开头那只二极管，现在说得清了。

光子（photon）的能量超过能隙，在:term[pn 结]{id="physics.condensed-matter.pn-junction"}附近被吸收。价带的一个电子跳进导带，就多出一对电子和空穴。离坡边不到一个扩散长度的，多半走得到坡边。电子滑向 n 型一边，空穴滑向 p 型一边。

这和下滑的那一队同一个方向，所以光照只是给它添了人。设添的电流是$I_{\mathrm L}$，

$$
I=I_0\bigl(e^{eV/\kB T}-1\bigr)-I_{\mathrm L} .
$$

两脚什么也不接，电荷没有路可走，堆在两边。坡被越压越低，压到爬坡的正好补上滑下来的，${I=0}$，

$$
V_{\mathrm{oc}}=\frac{\kB T}e\ln\Bigl(1+\frac{I_{\mathrm L}}{I_0}\Bigr) .
$$

::anchor{id="def-open-circuit-voltage"}
光照着 pn 结，两脚不接东西时两脚之间的电压，叫作开路电压（open-circuit voltage），记作$V_{\mathrm{oc}}$。

读法：它是光能把坡压低多少。太阳能电池（solar cell）就是一片很大的 pn 结。边界情况：接上电器，电流流走一部分，坡压不了这么低，电压比$V_{\mathrm{oc}}$小。

那只绿管子，发的是绿光，能隙约有绿光光子的能量那么宽，两$\mathrm{eV}$多。白光里的蓝光、一部分绿光够得着。红光的光子只有$1.9\,\mathrm{eV}$左右，电子接不住它，光穿过去就算了。所以它挑颜色。

再正过来用。电池把坡压低，电子涌进 p 型，空穴涌进 n 型，在坡边相遇、复合。能量放出来，每份约等于能隙。

它要是变成光子，这就是发光二极管。换材料就换了能隙，也就换了颜色。

硅也有 pn 结，为什么不发光？硅的导带底和价带顶不在同一个标号$k$处。

光子带不走标号的差，要晶格的振动，也就是:term[声子]{id="physics.condensed-matter.phonon"}（phonon）来凑，见[周期势与能带](lesson:physics.quantum-mechanics.band-structure)第 7 题。这种机会太少，电子多半先把能量变成了热。所以发光二极管用砷化镓（gallium arsenide）、氮化镓（gallium nitride）这类带底和带顶对得上的材料。

### 用电压拧的开关

二极管的坡，靠两脚上的电压来改。能不能让第三只脚来管，自己又几乎不出电流？

1920 年代，利林费尔德（Julius Lilienfeld）就申请了这样的专利。他想用外面的电场，管住一片薄膜里的电流。没有证据说他做成过。过了三十多年，它才在硅上做成。

::anchor{id="def-field-effect-transistor"}
在一块 p 型半导体的表面做两处 n 型，一处叫源（source），一处叫漏（drain）。两处之间的表面盖一层绝缘层，上面放一块金属，叫栅（gate）。用栅上的电压控制源、漏之间电流的器件，叫作:term[场效应晶体管]{id="physics.condensed-matter.field-effect-transistor"}（field-effect transistor，FET）。p 型和 n 型对调也算。

读法：源和漏是两个电子的池子，中间的 p 型是一道坝，栅电压管坝有多高。

为什么要中间那道坝：两头和中间都是 n 型，不加栅电压时电流就通。要关断，得在栅上一直加着负电压，中间一层还要薄到能把电子赶光。有了 p 型的坝，栅电压是 0 就已经关着。

边界情况：绝缘层太薄，电子会直接穿过去，那是[隧穿](lesson:physics.quantum-mechanics.tunneling)（tunneling）。场效应晶体管也不止这一种，这里只讲栅和半导体之间隔着绝缘层的。

先看开着的时候。栅上加正电压，表面的电势升高，$E_{\mathrm c}$在那里弯下来，电子就往表面聚。弯得够多，表面的电子比原来的空穴还密，坝就通了。

::anchor{id="def-inversion-layer"}
p 型半导体的表面，被外加的电场拉弯能带，电子聚成薄薄一层，比深处的空穴还密，这一层叫作:term[反型层]{id="physics.condensed-matter.inversion-layer"}（inversion layer）。n 型的表面聚起空穴，也这样叫。

读法：没有添一粒杂质，只凭电压，表面几纳米就换了型。为什么同深处比：深处还是原来的 p 型，电子密到超过那里的空穴，才算整个翻了过来。

为什么起名：它把源和漏接通，开着的电流大多从这里走。开足时，每平方厘米约有$10^{12}$到$10^{13}$个电子。

再看关着的时候。坝很高，电流却不是 0，源里总有几个电子能量够高，翻得过去。一只开关关得利落不利落，就看栅电压降一点，翻过去的少几成。

::anchor{id="thm-subthreshold-limit"}
**定理（关断的极限）**　设场效应晶体管源里的电子处在平衡态，温度是$T$，坝顶比源的:term[费米能级]{id="physics.condensed-matter.fermi-level"}高好几个$\kB T$。源、漏之间的电流只来自翻过坝顶的电子，没有隧穿。栅电压每改变一点，坝顶的电势至多改变这么多。那么电流每变成$\frac1{10}$，栅电压至少要降${\frac{\kB T}e\ln10}$，${300\,\mathrm K}$时约是$60\,\mathrm{mV}$。

:::proof
**证明**：能量是$E$的状态，占着的机会约是$e^{-(E-E_{\mathrm F})/\kB T}$。坝升高$\Delta$，翻得过去的状态整个往上挪$\Delta$，每一个占着的机会都乘上$e^{-\Delta/\kB T}$。所以电流也乘上$e^{-\Delta/\kB T}$。

要它等于$\frac1{10}$，$\Delta$得是$\kB T\ln10$。栅电压降$\Delta V$，坝至多升$e\,\Delta V$，所以${\Delta V\ge\frac{\kB T}e\ln10}$。
:::

读法：这个数里没有材料，没有尺寸，没有手艺，只有温度。

栅电压有一部分落在绝缘层上，坝只跟着动一部分，所以真的管子比$60\,\mathrm{mV}$多一点。如今芯片里的约在$65$到$100\,\mathrm{mV}$之间（暂找不到来源）。室温下靠电子翻坝的管子，合上面的条件，就不会比$60\,\mathrm{mV}$更少。

边界情况：让电子隧穿过坝，定理就管不到，实验里确有低于$60\,\mathrm{mV}$的。那样的管子开着时电流往往太小，还没有接班。

反型层还有一个用处。电子被压在表面几纳米里，垂直方向像关在一个窄势阱里，能级分得很开。冷到几开，电子全在最低的一级，只剩沿着表面的两个方向可以动。这是一层真正二维的电子，[整数量子霍尔效应](lesson:physics.condensed-matter.integer-quantum-hall)就是在这样的一层里发现的。

还有一类晶体管（transistor），比它更早做成，叫双极的（bipolar）。它从一头注入少数载流子，由另一头收走。它们中间走的是哪条路，当年的人看法不一，见第 8 题。

## 几何图像

![左右两幅能带图，纵轴是电子的能量，横轴是位置，左边是 p 型，右边是 n 型。每幅有两条平行的曲线，上面是导带底，下面是价带顶，都是左边高、右边低，中间一段弯下来，那一段写着耗尽层。左幅写着不加电压：一条水平虚线是费米能级，两边一样高，坡高标着 0.71 eV，坡上方有两个一样细的箭头，朝左的写着爬坡，朝右的写着下滑。右幅写着 p 接正极，V = 0.40 V：坡高只剩 0.31 eV，耗尽层变窄，虚线分成两截，左边的低了 0.40 eV。朝左的爬坡箭头很粗，朝右的下滑箭头和左幅一样细。两幅的右边都有许多电子圆点，越高越少，左边只有一个](bands.svg)

纵向照${N_{\mathrm A}=N_{\mathrm D}=10^{16}\,\mathrm{cm^{-3}}}$的硅按比例画，点和箭头是示意。横向是示意，两幅:term[耗尽层]{id="physics.condensed-matter.depletion-region"}宽窄之比是照算的。

左边，$E_{\mathrm F}$拉平，两队抵消。右边，坡低了，爬坡的变多，下滑的不变。加了电压就不是平衡态，两边各有各的$E_{\mathrm F}$，错开的正是$eV$。

:::anim{component="function-plot"}
range: { x: [-5, 3], y: [-9, 14] }
functions:
  - expr: "exp(x) - 1"
    label: |
      没有光
  - expr: "exp(x) - 1 - g"
    label: |
      有光照着
sliders:
  - name: g
    min: 0
    max: 7
    step: 1
    default: 5
    label: |
      光添的电流$\frac{I_{\mathrm L}}{I_0}$（图上写作 g）
:::

横轴（图上写作 x）是$\frac{eV}{\kB T}$，纵轴（图上写作 y）是$\frac I{I_0}$。先看没有光的一条。左半边是反接，曲线贴着$-1$几乎不动。右半边直冲上去。

拖动滑块，有光的一条整个往下挪。右下角那一块，电压是正的，电流是负的：管子不花电，反而往外送电。曲线和横轴的交点就是开路电压。真的太阳能电池里$\frac{I_{\mathrm L}}{I_0}$有千亿倍，这里只画了零头。

![左边是场效应晶体管的剖面：一大块写着 p 型硅，左上角和右上角各嵌着一小块，写着源 n 和漏 n，两块之间的表面盖着一薄层氧化层，再上面是栅。氧化层下面有一条蓝线，写着反型层。右边是从源到漏电子的能量：左边一段是源，中间一段是坝，右边一段是漏，漏比源低。实线的坝很高，写着关。虚线的坝很低，写着开。源的上方有几个圆点，越高越少](mosfet.svg)

左边是剖面，厚薄不按比例，真的氧化层比画的薄得多。右边是沿着表面从源走到漏，电子要翻的坝。开和关差的只是坝的高低，这和二极管的坡是同一件事，不同的是坝由第三只脚来管。

## 例题

### 例 1　夜里会不会倒流

太阳能草坪灯白天给电池充电。夜里没有光，那片太阳能板成了一只普通的二极管，电池会不会经它倒放？常见的办法是串一只二极管，只许往电池里流。

设这是一只硅管，室温$300\,\mathrm K$，p 型一边每立方厘米$10^{18}$个:term[受主]{id="physics.condensed-matter.acceptor"}，n 型一边只有$10^{15}$个:term[施主]{id="physics.condensed-matter.donor"}。

（1）$V_{\mathrm{bi}}$是多少？（2）:term[耗尽层]{id="physics.condensed-matter.depletion-region"}主要在哪一边？（3）白天它正着加$0.50\,\mathrm V$，夜里反着加$0.50\,\mathrm V$，两个电流差多少倍？

**为什么想到这么做**：$V_{\mathrm{bi}}$只看两边掺了多少。耗尽层两侧合起来不带电，厚薄由电荷相等来定。电流之比里，$I_0$会消掉。

**推导**：（1）${\frac{\kB T}e=0.02585\,\mathrm V}$，

$$
V_{\mathrm{bi}}=0.02585\,\ln\frac{10^{18}\times10^{15}}{10^{20}}\,\mathrm V\approx0.77\,\mathrm V .
$$

（2）耗尽层里，p 型一侧全是负离子，n 型一侧全是正离子，总量相等。n 型的每立方厘米只有千分之一那么多，就要厚一千倍。所以耗尽层几乎全在掺得少的 n 型一边。

（3）正着加时，指数是${\frac{0.50}{0.02585}\approx19.3}$，电流是$I_0$的$2.5\times10^8$倍。反着加时，指数那一项几乎是 0，电流的大小就是$I_0$。两者差两亿五千万倍。

真的硅管反向漏得比公式多，差的倍数要小几个数量级。拿来挡夜里的倒流，还是绰绰有余。

电池自己没有变，变的只是坡的高低。夜里它推不动电流，不是遇到了多大的阻力，是对面几乎没有电子可以派过来。

### 例 2　屋顶的板子为什么要串 60 片

一片硅太阳能电池，太阳直射时每平方厘米添的$I_{\mathrm L}$约是$40\,\mathrm{mA}$。每平方厘米的$I_0$取$10^{-13}\,\mathrm A$，温度取$300\,\mathrm K$。

（1）开路电压是多少？（2）嫌电压低，把这一片做大一百倍，行不行？（3）屋顶上的板子常把 60 片串起来，开路电压约多少？

**为什么想到这么做**：开路时，光添的电流和爬坡的电流正好相抵，直接用$V_{\mathrm{oc}}$的式子。面积加大，要看$I_{\mathrm L}$、$I_0$各怎样变。

**推导**：（1）${\frac{I_{\mathrm L}}{I_0}=\frac{0.040}{10^{-13}}=4\times10^{11}}$，

$$
V_{\mathrm{oc}}=0.02585\,\ln(4\times10^{11})\,\mathrm V\approx0.69\,\mathrm V .
$$

（2）不行。$I_{\mathrm L}$、$I_0$都和面积成正比，比值不变，电压一点也不变。面积换来的是电流。

（3）串起来，电压相加，${60\times0.69\,\mathrm V\approx41\,\mathrm V}$。市面上 60 片的板子，标的开路电压常在 38 到 41 伏（暂找不到来源）。

（2）里换个办法，拿镜子聚光，$I_{\mathrm L}$添到一百倍，$I_0$不变。电压也只多${0.02585\ln100\approx0.12\,\mathrm V}$。对数把什么都压扁了。同是硅片，要高电压，就得一片一片地串。

## 常见误区

- 「掺了磷的硅多出电子，所以带负电。」

  磷原子自己不带电，它给出一个电子，就留下一个正离子。整块硅仍旧是中性的。接成 pn 结以后，:term[耗尽层]{id="physics.condensed-matter.depletion-region"}里的离子没有电子来抵消，才露出电荷。
- 「反着接不通，是因为坡太高，把电子挡住了。」

  坡只挡 n 型一边的电子。p 型一边的电子见了坡是往下滑，坡再高也不挡它们。反向的电流小，是因为它们本来就没有几个。掺得少一些，或者加热一下，少数载流子多了，反向电流就跟着变大。
- 「硅二极管有一个 0.7 伏的门槛，不到就不通，到了就全通。」

  $e^{eV/\kB T}$在哪里都是一样地长，没有门槛。用毫安的刻度看，曲线像在$0.6$伏忽然拐上去。换成微安的刻度，同一条曲线在低$0.18$伏的地方拐。门槛是刻度给的。
