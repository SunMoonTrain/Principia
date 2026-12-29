---
id: physics.quantum-mechanics.band-structure
title: |
  周期势与能带
goal: |
  会用布洛赫定理和克勒尼希-彭尼模型说明晶体中能带和能隙的形成，并区分导体和绝缘体。
prerequisites: [physics.quantum-mechanics.identical-particles, physics.quantum-mechanics.delta-potential, physics.quantum-mechanics.symmetries]
minutes: 130
summary: |
  独立电子在周期势里成带，每带每格放两个；满带隔着能隙就绝缘。
status: reviewed
---

## 这一节要回答的问题

铜和金刚石，都是原子挤得满满的晶体，每个原子都带着好些电子。铜导电极好，金刚石几乎一点也不导，两者差二十个上下的数量级。电子明明都有，差别在哪里？

铜自己也很怪。电子平均要穿过一百多层离子才碰撞一次，见[平均自由程](lesson:physics.thermal-physics.mean-free-path)第 7 题。排得满满的离子，怎么好像不存在？

## 讲解

### 一格一格重复的势能

晶体（crystal）里的离子排得整整齐齐。沿一个方向走，每隔一段距离，四周就和原来一模一样。电子受的力，也就跟着重复。

先做两步简化。第一步，把别的电子对它的排斥平均成一份固定的势能，并进$V$里。这样每个电子各管各的，叫作独立电子近似（independent electron approximation）。第二步，把离子钉住不动。

这两步什么时候靠不住，最后一段再说。只看一个方向，也就是一维。

::anchor{id="def-periodic-potential"}
设${a>0}$。势能$V(x)$取实数值，处处有${V(x+a)=V(x)}$，就叫作周期势（periodic potential）。有最短的重复距离时，$a$就取它，长$a$的一段叫作一个原胞（primitive cell），也说「一格」。

读法：挪一格，势能处处和原来重合。

为什么这样定义：离子长什么样、一格里有几个，都没有说，只留下「重复」这一条。这一节的一半结论，单靠这一条就推得出来。

边界情况：一格不等于一个原子。食盐里，一格至少有一个钠、一个氯。金刚石里的原子全是碳，可是相邻两个碳的四周朝向不同，一格里有两个。

真的晶体有尽头，到了表面，重复就断了。先不管表面。

::anchor{id="def-periodic-boundary"}
设晶体有$N$格，每格长$a$。把它首尾接成一圈，$x$和${x+Na}$当作同一点，叫作:term[周期性边界条件]{id="physics.quantum-mechanics.periodic-boundary-condition"}（periodic boundary condition）。

读法：走出一头，就从另一头接着进来。它就是[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)例 1 的圆环，只是环里现在有起伏的势能。

1 厘米长的晶体，$N$有几千万，表面只占极小的一份。只问里面的性质，接成一圈不要紧，见[态密度](lesson:physics.thermal-physics.density-of-states)第 8 题。只在表面上才有的事，留到第 6 题。

### 挪一格，只多一个相位

先看只有两格的圈。挪一格，两格对调。再挪一格，就复原了。

所以任何:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）都能拆成两份，${\psi(x)=\frac12\bigl[\psi(x)+\psi(x+a)\bigr]+\frac12\bigl[\psi(x)-\psi(x+a)\bigr]}$。挪一格，前一份不变，后一份变号。[宇称算符](lesson:physics.quantum-mechanics.symmetries#thm-parity-operator)拆出偶、奇两份，用的是同一个办法。

$N$格的圈，要挪$N$次才复原。先把「挪一格」写成:term[算符]{id="physics.quantum-mechanics.operator"}（operator），规定${(\hat\tau\psi)(x)=\psi(x+a)}$。:term[平移算符]{id="physics.quantum-mechanics.translation-operator"}（translation operator）$\hat T(a)$把状态往右挪$a$，得到的是$\psi(x-a)$。所以${\hat\tau=\hat T(-a)}$，它把状态往左挪一格。

动能在平移下不变，$V$挪一格也不变。所以$\hat\tau$是系统的一种:term[对称性]{id="physics.quantum-mechanics.quantum-symmetry"}（symmetry），和:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）$\hat H$:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）。由此能推出什么？

::anchor{id="thm-bloch"}
**定理（:term[布洛赫定理]{id="physics.quantum-mechanics.bloch-theorem"}，Bloch's theorem）**　设一个粒子在一圈$N$格的周期势里，每格长$a$。每格里，$V$分段连续，还可以有有限个强度有限的$\delta$。那么能量是$E$的每个:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），都是至多$N$个能量仍为$E$的定态之和，其中每一个都满足${\psi(x+a)=e^{ika}\psi(x)}$，$k$是实数，$ka$是$\frac{2\pi}N$的整数倍。凡是满足这个式子的$\psi$，都写得成${\psi(x)=e^{ikx}u(x)}$，$u$以$a$为周期。

:::proof
**证明**：设$\psi$是能量为$E$的定态。势能每格相同，$\delta$处的接头也每格相同。所以$\hat\tau\psi$满足同一个方程，能量还是$E$，再挪几次也一样。挪满$N$次走完一圈，${\hat\tau^N\psi=\psi}$。

对${j=0,1,\dots,N-1}$，记${\omega_j=e^{2\pi ij/N}}$，取

$$
\psi_j=\frac1N\sum_{n=0}^{N-1}\omega_j^{-n}\,\hat\tau^n\psi .
$$

它是能量为$E$的解的组合，所以它也是能量为$E$的解，或者处处是 0。把它挪一格，每一项的$n$都变成${n+1}$。${\omega_j^N=1}$，${\hat\tau^N\psi=\psi}$，最后一项正好补上第一项的位置。所以

$$
\hat\tau\psi_j=\frac1N\sum_{n=0}^{N-1}\omega_j^{-n}\,\hat\tau^{n+1}\psi=\omega_j\,\psi_j .
$$

$\omega_j$就是$e^{ika}$，${ka=\frac{2\pi j}N}$。

把$N$份加起来。每个$\hat\tau^n\psi$前面的系数，是等比数列的和${\frac1N\sum_j\omega_j^{-n}}$。${n=0}$时它是 1，别的时候是 0。所以${\sum_j\psi_j=\psi}$。

最后取${u(x)=e^{-ikx}\psi(x)}$。${u(x+a)=e^{-ikx}e^{-ika}\cdot e^{ika}\psi(x)=u(x)}$，它以$a$为周期。
:::

读法：能量确定的状态，总可以换成这样的来用：走过一格，波函数只多一个相位。这个相位看不出来，所以$|\psi|^2$格格相同。

1928 年，布洛赫（Felix Bloch）在莱比锡做博士论文，得到了这个结果。电子没有停在哪个离子旁边，它在每一格里出现的机会都一样。

边界情况有三个：

- 定理说「是这样的状态之和」，没有说每个定态自己就是。$\psi_k$和它的共轭能量相同，标号是$k$和$-k$。两者相加，挪一格一般得不到自己的倍数，$|\psi|^2$也不再格格相同。
- 它没有说$u$长什么样，也没有说能量是多少。这两样要看$V$。
- 两个状态的$k$相差不是$\frac{2\pi}a$的整数倍时，互相正交。$\hat\tau$是:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}（unitary operator），内积不变，所以${\braket{\psi_k}{\psi_{k'}}=e^{i(k'-k)a}\braket{\psi_k}{\psi_{k'}}}$。相位不是 1，内积就只能是 0。

现在回答开头的后一问。能量确定的状态是定态，电子处在里面，就一直处在里面，:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）也一直不变。离子的作用已经全在$u$里了，没有剩下什么来弹开它。

所以离子排得整齐，就挡不住电子。真正弹开电子的，是不整齐的地方：离子的热振动、混进来的杂质、排错的位置。冷下来，振动弱了，铜的电阻就变小。

### $k$是什么，不是什么

::anchor{id="def-bloch-state"}
在周期势里，$k$是实数，满足${\psi(x+a)=e^{ika}\psi(x)}$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}叫作:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}（Bloch state），记作$\psi_k$。$k$叫作它的标号。

读法：每过一格，相位多转$ka$。

为什么单独起名：由:term[布洛赫定理]{id="physics.quantum-mechanics.bloch-theorem"}，能量确定的状态都由它们拼成。以后数状态、填电子，用的就是它们。

边界情况：晶体无限长时，它在每一格里一样大，不能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。所以它不是:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）。$V$真有起伏时，它在远处不趋于哪个数。所以这时布洛赫态也不是:term[散射态]{id="physics.quantum-mechanics.scattering-state"}（scattering state），[两个名字都不用](lesson:physics.quantum-mechanics.bound-states#def-scattering-state)。

接成一圈时它能归一化，照字面就成了束缚态。可是接成一圈只是数状态用的办法，这里不这样叫。圈越大，每一格里分到的概率越小，电子并没有被收在哪一处。

::anchor{id="def-crystal-momentum"}
$\psi_k$是布洛赫态时，$\hbar k$叫作它的:term[晶体动量]{id="physics.quantum-mechanics.crystal-momentum"}（crystal momentum）。$k$加上$\frac{2\pi}a$的整数倍，$e^{ika}$不变，说的是同一个状态。所以晶体动量只确定到差$\frac ha$的整数倍。

读法：它说的是每过一格转多少相位，用动量的单位写出来。

为什么用动量来起名：处处${V=0}$时，$e^{ikx}$就是一个布洛赫态，动量正好是$\hbar k$。有了起伏，这个对应就断了。把$u$展开成[傅里叶级数](lesson:math.analysis.fourier-series#def-fourier-series-2l)（Fourier series），

$$
\psi_k(x)=\sum_nc_n\,e^{i(k+2\pi n/a)x} .
$$

去测动量，读数是${\hbar k+\frac{nh}a}$这一串里的一个。所以真的动量一般没有确定的值，平均起来一般也不是$\hbar k$。

边界情况：没有起伏，或者只在${x=na}$处有$\delta$时，$\sin\frac{\pi x}a$是布洛赫态。它挪一格变号，标号是${k=\frac\pi a}$，晶体动量是$\frac h{2a}$。它是实函数，动量的平均却是 0。

一个布洛赫态是定态，动量读到各个值的概率都不随时间变。$V$有起伏时，把几个标号同是$k$、能量不同的布洛赫态:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来。这时动量的平均一般会随时间变，离子在推电子。

挪一格多出的相位却一直是$e^{ika}$，因为$\hat\tau$和$\hat H$:term[对易]{id="physics.quantum-mechanics.commutator"}。

这不是动量守恒。挪一格不变，推不出[挪多少都不变](lesson:physics.quantum-mechanics.symmetries)，动量在这里不是:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}（conserved quantity）。${N>2}$时$\hat\tau$也不是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），自己不对应一个能测的量，不把它叫作守恒量。

::anchor{id="def-brillouin-zone"}
一维晶体的原胞长$a$时，${-\frac\pi a<k\le\frac\pi a}$这一段叫作第一:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}（Brillouin zone），下面就叫布里渊区。

读法：每一种$e^{ika}$，在里面恰好有一个$k$。

为什么取这一段：两个标号相差$\frac{2\pi}a$的整数倍，说的是同一批状态。只在这一段里取，就不会重复，也不会漏掉。

边界情况：$-\frac\pi a$和$\frac\pi a$是同一个标号，只留右边一头。

一圈有$N$格时，$k$是$\frac{2\pi}{Na}$的整数倍。布里渊区长$\frac{2\pi}a$，所以里面恰好有$N$个$k$。$N$很大时它们排得极密，可以当作能连续地取。

### 一排薄墙

要知道能量，得给出$V$。真的$V$在离子处是坑，两个离子之间鼓起来。1931 年，克勒尼希（Ralph Kronig）和彭尼（William Penney）把它换成一排方的坑和墙，准确地解了出来。

这里再省一步。墙缩成[$\delta$](lesson:physics.quantum-mechanics.delta-potential#def-delta-well)，坑底铺平，取作 0。离子就坐在两堵薄墙的正中间。

::anchor{id="thm-kronig-penney"}
**定理（克勒尼希-彭尼模型，Kronig–Penney model）**　设质量为$m$的粒子，势能是${V(x)=\beta\sum_n\delta(x-na)}$，$\beta$是实数，记${P=\frac{m\beta a}{\hbar^2}}$。那么${E>0}$时，记${q=\frac{\sqrt{2mE}}\hbar}$，能量是$E$、标号是$k$的:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}存在，当且仅当${\cos ka=\cos qa+P\frac{\sin qa}{qa}}$。${E<0}$时记${\kappa=\frac{\sqrt{-2mE}}\hbar}$，条件换成${\cos ka=\cosh\kappa a+P\frac{\sinh\kappa a}{\kappa a}}$。${E=0}$时是${\cos ka=1+P}$。

:::proof
**证明**：先看${E>0}$。在${0<x<a}$里${V=0}$。记${A=\psi(0)}$，$B$是$\psi'$从右边趋近 0 时的值，

$$
\psi(x)=A\cos qx+\frac Bq\sin qx .
$$

$\delta$处的接法照[定态薛定谔方程的规定](lesson:physics.quantum-mechanics.delta-potential#def-delta-equation)，那里的$\alpha$是这里的$-\beta$。它逐个接头地要求，接头再多也照用。到了右头的接头，$\psi$连续，$\psi'$跳${\frac{2m\beta}{\hbar^2}\psi(a)=\frac{2P}a\psi(a)}$。

布洛赫态要求${\psi(a)=e^{ika}A}$，跳过以后的$\psi'$是$e^{ika}B$。记${c=\cos qa}$，${s=\sin qa}$，两条要求整理成

$$
\frac sqB=(e^{ika}-c)A,\qquad (e^{ika}-c)B=\Bigl(\frac{2P}ae^{ika}-qs\Bigr)A .
$$

一格做到了，别的格由$e^{ika}$推出来，每个接头也就都对。

设${s\ne0}$。这时$A$不能是 0，不然$B$也是 0。由前一式解出$B$，代入后一式，得${(e^{ika}-c)^2=\frac sq\bigl(\frac{2P}ae^{ika}-qs\bigr)}$。展开，用${c^2+s^2=1}$，两边除以$2e^{ika}$：

$$
\frac{e^{ika}+e^{-ika}}2=c+P\frac s{qa} .
$$

左边就是$\cos ka$。每步都能倒推，取${A=1}$就得到一个解。

设${s=0}$，这时$c$是 1 或$-1$。$A$不是 0 时用前一式，$A$是 0 时用后一式，都得到${e^{ika}=c}$。它就是${\cos ka=c}$。反过来，${A=0}$、${B=1}$满足两条要求。

别的能量，步子不变，只换一格里的解：

$$
E<0:\ \ A\cosh\kappa x+\frac B\kappa\sinh\kappa x,\qquad E=0:\ \ A+Bx .
$$
:::

读法：右边由能量定，左边由标号定。给一个能量，算出右边，就知道标号是几。

边界情况有三个：

- ${P=0}$时没有墙，${\cos ka=\cos qa}$。$k$就是$q$，或者差一个正负号和$\frac{2\pi}a$的整数倍。
- ${P>0}$是墙。${E\le0}$时右边大于 1，没有这样的状态，能量全是正的。
- ${P<0}$是坑，每格一个[$\delta$势阱](lesson:physics.quantum-mechanics.delta-potential#thm-delta-bound)。这时${E<0}$也有状态，第 5 题就算它。

### 允许的一段，不许的一段

取${P=2}$，让$qa$从 0 往上走，看几何图像里的曲线。右边从 3 往下降，${qa\approx1.72}$时到 1。从这里起，左边才跟得上，才有实数的$k$。

它一直降到$-1$，这时${qa=\pi}$。再往上，它比$-1$还低，又没有$k$了。到${qa\approx4.06}$它才回到$-1$，又有了$k$。能量就这样分成一段允许、一段不许。

::anchor{id="def-energy-band"}
对:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}里的每个$k$，把标号是$k$的:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}按能量从低到高排，能量相同的有几个就排几次，第$n$个的能量记作$E_n(k)$。$k$走遍布里渊区，这些排在第$n$的状态合起来，叫作第$n$个:term[能带]{id="physics.quantum-mechanics.energy-band"}（energy band）。

读法：每个$k$都出一个状态，排在同一位的凑成一带。$N$很大时，它们的能量密密地占满一段。

为什么不说「能带就是一段允许的能量」：在一维里，两种说法差不多。到了三维，两个能带的能量可以有一截重合，单看能量就分不清一个状态属于哪一带。按$k$来排，除了同一个$k$处能量也相同的，都分得清。

边界情况：${V=0}$时照样排得出第 1 个、第 2 个能带，只是首尾相接，中间没有空当。

::anchor{id="def-band-gap"}
设$N$很大，$k$当作能连续地取。能量轴上有一段，里面没有任何布洛赫态的能量，下面和上面都有能带。取尽这样的一段，叫作:term[能隙]{id="physics.quantum-mechanics.band-gap"}（band gap）。它的宽度也叫能隙，记作$E_{\mathrm g}$。

读法：下面的带顶到上面的带底，中间空着的那一截。

边界情况：最低的能带以下也没有状态，那一段不叫能隙，因为下面没有能带。两个能带的能量有重合，或者正好碰上，中间就没有能隙。

$N$有限时，同一个带里相邻的两个能量之间，也空着极小的一截。$N$变大，它就缩到 0，所以不算能隙。

能量落在能隙里，方程不是没有解。从${x=0}$起，随便给定$\psi$和$\psi'$，都能一格一格地解下去。毛病在远处。

把证明里的$e^{ika}$换成任意的数$\lambda$，要求${\psi(x+a)=\lambda\psi(x)}$，同样推得

$$
\frac12\Bigl(\lambda+\frac1\lambda\Bigr)=\cos qa+P\frac{\sin qa}{qa} .
$$

右边超出$[-1,1]$时，$\lambda$有两个实数解，互为倒数，一个的大小超过 1，一个不到 1。前一个解往右飞涨，后一个往左飞涨。别的解由这两个拼成，至少在一头飞涨。

一圈的晶体里，它走一圈接不上。无限长的晶体里，它没有界，不是:term[定态]{id="physics.quantum-mechanics.stationary-state"}。晶体要是有尽头，就得另想，见第 6 题。

::anchor{id="thm-band-edges"}
**定理（薄墙的能带）**　设势能是${V=\beta\sum_n\delta(x-na)}$，${P=\frac{m\beta a}{\hbar^2}>0}$，$N$很大，$k$当作能连续地取。那么对${n=1,2,3,\dots}$，（1）第$n$个能带里，$qa$从${(n-1)\pi}$和$n\pi$之间的某处起，到$n\pi$为止，最高的能量正好是$\frac{n^2\pi^2\hbar^2}{2ma^2}$。（2）$k$从 0 走到$\frac\pi a$，$n$是奇数时$E_n(k)$一直升高，是偶数时一直降低，又有${E_n(-k)=E_n(k)}$。（3）第$n$个和第${n+1}$个能带之间总有能隙，$a$取定，${P\to0}$时它的宽趋于 0，${P\to\infty}$时第$n$个能带缩到$\frac{n^2\pi^2\hbar^2}{2ma^2}$一处。

:::proof
**证明**：记${z=qa}$，${F(z)=\cos z+P\frac{\sin z}z}$。用半角公式，

$$
F-1=2\sin\frac z2\Bigl(\frac Pz\cos\frac z2-\sin\frac z2\Bigr),\qquad
F+1=2\cos\frac z2\Bigl(\cos\frac z2+\frac Pz\sin\frac z2\Bigr) .
$$

先取$n$是奇数，看${(n-1)\pi}$和$n\pi$之间的一段。这时$\tan\frac z2$从 0 升到$+\infty$，$\frac Pz$是正数，一直降。所以${\tan\frac z2=\frac Pz}$恰有一个解，记作$z_n$。

$F-1$只在$z_n$处是 0，$F+1$处处大于 0。于是在$z_n$以前${F>1}$，以后${-1<F<1}$。到了$n\pi$，它等于$-1$。

$n$是偶数时，这一段里$F-1$处处小于 0。$\tan\frac z2$从$-\infty$升到 0。${\tan\frac z2=-\frac zP}$恰有一个解，也记作$z_n$。在它以前${F<-1}$，以后${-1<F<1}$，到$n\pi$时等于 1。

再证$F$在带里只朝一个方向走。带的内部${\sin z\ne0}$。假如那里有一处${F'(z)=0}$，解出$P$，代回$F$，得

$$
F=\frac{z-\sin z\cos z}{z\cos z-\sin z} .
$$

分子的平方减去分母的平方，等于${\sin^2z\,(z^2-\sin^2z)>0}$，所以${|F|>1}$，这一处不在带里。可见在带的内部，$F'$不为 0。

于是在每一段里，1 到$-1$之间的每个数，$F$恰好取到一次。每个$k$在每一段里就恰有一个能量，第$n$段正是第$n$个能带。能量升高时，奇数的带里$\cos ka$由 1 降到$-1$，偶数的由$-1$升到 1，这就是（2）的前一半。$k$和$-k$的余弦相同，所以能量也相同。

第$n$段止于$n\pi$，下一段从$z_{n+1}$起，中间就是能隙。${P\to0}$时，$z_{n+1}$的方程给出${z_{n+1}\to n\pi}$。${P\to\infty}$时，给出${z_n\to n\pi}$。
:::

读法：墙一立起来，每隔一截就开出一道缝。缝的下沿钉在$qa=n\pi$，墙越高，上沿越往上。

为什么下沿不动：那里的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是$\sin qx$，半波长的整数倍正好装满一格。每堵墙都落在它是 0 的地方，墙多高都碰不到它。

墙极高时，每一格成了一个宽$a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）。能带也就缩成了势阱的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。

边界情况：换成坑，${P<0}$，能隙仍在，只是${qa=n\pi}$成了上面一带的底。换成一般的周期势，也有能带，带边却不在这样整齐的地方。个别的能隙还可以是 0（这里不证）。

势能起伏很弱时，还有另一条路。没有起伏时，$e^{i\pi x/a}$和$e^{-i\pi x/a}$能量相同，弱的起伏把它们拆开，这是[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation#def-near-degenerate)的办法。

### 一个能带装几个电子

::anchor{id="thm-band-capacity"}
**定理**　设一圈晶体有$N$个原胞，每个$k$的:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}都排得出第$n$个，电子互不影响，能量和:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）无关。那么每个:term[能带]{id="physics.quantum-mechanics.energy-band"}恰有$N$个互相正交的空间状态。自旋算在状态之内，每个能带至多放$2N$个电子。

:::proof
**证明**：:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}里恰有$N$个$k$。每个$k$在一个能带里出一个状态，$k$不同的互相正交，所以恰好$N$个。

电子有自旋朝上、朝下两种，一个空间状态就配成两个单粒子状态。由:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}（Pauli exclusion principle），[每个至多放一个](lesson:physics.quantum-mechanics.identical-particles#thm-pauli)。
:::

读法：每个原胞、每个能带，给两个电子留了位置。

它和能带有多宽没有关系。晶体加长一倍，能带不变宽，里面的状态多了一倍，也就密了一倍。一排薄墙时，「排得出第$n$个」已经证了，一般的周期势也成立（这是定理，这里不证）。

边界情况：数的是原胞，不是原子。三维也一样，$N$个原胞就有$N$个$k$。那时$k$是一个矢量，布里渊区是一块立体。

### 填满了，就动不了

一个:term[能带]{id="physics.quantum-mechanics.energy-band"}，每格放得下两个电子，位置是有数的。电子给得够多，就会把一个带整个占满。

::anchor{id="def-filled-band"}
每个状态都占着电子的能带，叫作:term[满带]{id="physics.quantum-mechanics.filled-band"}（filled band）。:term[自旋]{id="physics.quantum-mechanics.spin"}算在状态之内。

读法：$N$格的晶体，这个带里坐着$2N$个电子，一个空位也没有。

为什么单独起名：它里面电子虽多，合起来却没有电流。条件写在下面的定理里。

边界情况：差一个电子就不算。和上面一带碰上了，照样可以是满带，满不满只看它自己。

::anchor{id="thm-filled-band"}
**定理（满带不载流）**　设电子互不影响，$V$取实数值，有几个能带（也可以只有一个）都是满带，在每个$k$处，它们的能量都和其余能带的不同。那么这几个带里的电子，:term[概率流]{id="physics.quantum-mechanics.probability-current"}合起来是 0。

:::proof
**证明**：$V$是实数。标号是$k$的:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}取共轭，标号就成了$-k$，能量不变，互相正交的仍旧正交。再取一次又回来，所以$k$和$-k$处的能量逐个相同，${E_n(-k)=E_n(k)}$。

这几个满带里，把标号是$k$的状态选成一组正交规范基（orthonormal basis）。其余能带在$k$处的能量都不同。所以能量和其中之一相同、标号也是$k$的状态，都由这组基拼成。

$-k$处也一样。这组基取共轭，标号是$-k$，能量逐个对得上，个数又相同。所以它正好是这几个带在$-k$处的一组正交规范基。

一批状态都占满时，换一组正交规范基来算，总的概率流不变。设${\phi_j=\sum_iU_{ji}\psi_i}$是另一组，$U$是酉矩阵（unitary matrix）。${\sum_jU_{ji}^*U_{jl}}$在${i=l}$时是 1，别的时候是 0，所以

$$
\sum_j\phi_j^*\phi_j'=\sum_i\psi_i^*\psi_i' .
$$

概率流由它的虚部定，也就相同。取了共轭，虚部变号，所以$k$和$-k$两批相消。

标号是 0 或$\frac\pi a$时，$k$和$-k$是同一个标号。这一批的总和等于自己的相反数，只能是 0。
:::

读法：往右跑的每个状态，都有一个往左跑的，占得一样满。

为什么几个带一起说：金刚石、硅占满的带里，有几个在${k=0}$处能量相同。单拿一个，说不清那里的哪个状态归它。合起来，在每个$k$处都和空着的带能量不同，定理就管得到。三维也照这样证。

接上电池会怎样？要有净的电流，就得让往一边跑的多、往另一边跑的少。带里每个状态都占着，电子没有空位可去。上面的能带里才有空位，中间隔着:term[能隙]{id="physics.quantum-mechanics.band-gap"}。

平常的电场给不起这份能量。拿${10^6\,\mathrm{V/m}}$、每格$0.3\,\mathrm{nm}$来说，电子挪一格只得到$3\times10^{-4}\,\mathrm{eV}$。能隙常有零点几到几个$\mathrm{eV}$，是它的上千倍。所以满带照样没有电流，电场要强得多，这句话才失效。

带没有填满，就不一样。紧挨着填到的地方就是空位，一点点电场就能使两边占得不一样多。电子在电场里到底怎样走，见[能带中的电子与有效质量](lesson:physics.quantum-mechanics.bloch-electrons)。

::anchor{id="def-metal-insulator"}
设电子互不影响，$N$很大，$k$当作能连续地取，整块晶体处在能量最低的状态，电子从低往高填。填到的最高能量上面，紧接着就有空状态的，叫作金属（metal）。上面隔着能隙的，叫作绝缘体（insulator）。绝缘体的能隙不大，室温的:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）能把少量电子送过去的，又叫作半导体（semiconductor）。

读法：看填到的地方，停在能带当中，还是停在能隙的下沿。

为什么这样定义：弱电场只推得动旁边有空位的电子。有多少电子并不要紧，要紧的是有没有空位。

电磁学里的导体和绝缘体，是照[电荷能不能自由移动](lesson:physics.electromagnetism.conductors#def-conductor)来分的。这里说的是，晶体里为什么能、为什么不能。

边界情况：半导体和绝缘体只差能隙的大小，没有截然的界线。冷到接近零开，纯净的半导体也不导电。$N$有限时，填到的地方上面也常隔着极小的一截，它同样不算能隙。

两个能带正好碰上时没有能隙。下面填满、上面空着，照定义仍算金属，书上常把它单独叫作半金属（semimetal）。

现在回答开头的前一问。铜的一格有一个原子，29 个电子，是奇数。每个能带每格放两个，每个带不是满就是空的话，每格的电子一定是偶数。所以铜一定有不满的带，是金属。

金刚石的一格有两个碳原子，一共 12 个电子，是偶数，可以正好填满几个带。真的算出来、量出来，也正是这样，上面隔着$5.5\,\mathrm{eV}$的能隙。两者的电子都不少，差在有没有空位。

### 模型在哪里靠不住

「奇数个电子就是金属」，用的只是数数，三维也成立。反过来就不行。

- **每格偶数个电子，不一定绝缘。** 三维里，这个方向上带顶高，那个方向上带底低，两个:term[能带]{id="physics.quantum-mechanics.energy-band"}的能量可以有一截重合。镁的一格有 24 个电子，本可以填满。下面的带还没填完，电子就先流进了上面的带，结果两个都不满，镁是金属。
- **电子互相排斥得厉害时，模型自己会错。** 氧化钴（cobalt oxide）的每个化学式有${27+8=35}$个电子，一格一个化学式，照数数该是金属。它却是[很好的绝缘体](lesson:physics.condensed-matter.mott-insulators)。

  电子要在钴离子之间搬动，就得有两个挤到同一个离子上，排斥能太大，它们就各待各的。「平均成一份固定的势能」，漏掉的正是这一点。1937 年，德布尔（Jan de Boer）和费尔韦（Evert Verwey）指出了这类氧化物的毛病。

  氧化钴冷到约$290\,\mathrm K$以下，相邻的磁矩一正一反地排好，一格会变大，数数的话要重说。可是更热、没有排好的时候，它照样绝缘。
- **离子并没有钉住。** 热振动使电子一次次改变标号$k$，这就是电阻的来历，见[金属的电阻与准粒子](lesson:physics.condensed-matter.electrical-resistivity)。能带的图像还在，只是电子不能永远留在一个:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}里。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 13], y: [-2.4, 4] }
functions:
  - expr: "cos(x) + p*sum(j, 0, 23, cos(x*(j + 0.5)/24))/24"
    label: |
      $\cos qa+P\frac{\sin qa}{qa}$
  - expr: "1"
    label: |
      $1$
  - expr: "-1"
    label: |
      $-1$
  - expr: "-2 + 0*sqrt(1 - (cos(x) + p*sum(j, 0, 23, cos(x*(j + 0.5)/24))/24)^2)"
    label: |
      有布洛赫态的地方
sliders:
  - name: p
    min: 0
    max: 6
    step: 0.5
    default: 2
    label: |
      墙的强弱$P$（图上写作 p）
:::

横轴（图上写作 x）是$qa$，能量正比于它的平方。蓝线是克勒尼希-彭尼模型里等于$\cos ka$的那一边，它夹在两条横线之间，才有:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}。这些地方在图的下面用横条标了出来，每一截是一个:term[能带]{id="physics.quantum-mechanics.energy-band"}，两截之间是:term[能隙]{id="physics.quantum-mechanics.band-gap"}。

把$P$拖到 0，横条连成一片。把$P$拖大，每一截的右端不动，左端往右收，横条就越来越短。$P$不是 0 时，越往右的能带越宽，能量高的电子不大在乎墙。

![上下两栏，每栏都有九格，格子之间是竖的细线，代表薄墙。上栏写着能带里，E = 3.0 eV，每格的大小一样。蓝线是波函数的实部，在每堵墙处折一个角，来回起伏，各格的样子不同，却没有变大或变小。它下面涂色的是概率密度，九格完全相同。下栏写着能隙里，E = 5.0 eV，每过一格乘 −0.61。蓝线一格一格地变号、变小，下面的概率密度也越来越矮，到右边几乎看不见](waves.svg)

${P=2}$、${a=0.30\,\mathrm{nm}}$时的两个解。上面是布洛赫态，画的是$\psi$的实部。每格的样子不同，是因为相位在转，$|\psi|^2$格格相同。

下面的能量在能隙里。往右看它越来越小，往左看它就是飞涨。

![左半边是能量和标号 k 的图，横轴从 −π/a 到 π/a，纵轴从 0 到将近 40 eV。三条蓝线是第 1、2、3 个能带，第 1 带中间低两头高，第 2 带中间高两头低，第 3 带又是中间低两头高。每个带的能量范围涂成浅色的横条，相邻两条之间空着。灰色虚线是没有墙的情形，三段首尾相接，没有空当，每段都在相应的蓝线下面，只在每个带的最高处和它碰上。右半边是三栏示意图。金属：下面的带涂满，上面的带只涂了下半截。绝缘体：下面的带涂满，上面的带空着，中间的能隙很宽。半导体：和绝缘体一样，只是能隙窄，上面的带底有三个蓝点，下面的带顶有三个空圈](bands.svg)

左边还是${P=2}$、${a=0.30\,\mathrm{nm}}$，照比例画。虚线是没有墙时的$\frac{\hbar^2q^2}{2m_{\mathrm e}}$，把$q$挪进:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}，就折成了几段。墙把别的状态都抬高，带顶的不动，接头处就裂开了。

右边是三种填法，能量不按比例。涂色的地方占满了电子。蓝点是:term[热运动]{id="physics.thermal-physics.thermal-motion"}送上去的电子，空圈是它们留下的空位。

## 例题

### 例 1　一列锂离子

锂的晶体里，最近的两个离子相距约$0.30\,\mathrm{nm}$，每个原子拿出一个能移动的电子。设想一列这样的离子，用一排薄墙代替两个离子之间的鼓起，设${P=2}$。取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

（1）第一、第二个:term[能带]{id="physics.quantum-mechanics.energy-band"}各从多少$\mathrm{eV}$到多少$\mathrm{eV}$？中间的:term[能隙]{id="physics.quantum-mechanics.band-gap"}多宽？

（2）每个离子给一个电子时，填到多高？是金属还是绝缘体？

（3）要是每个离子给两个呢？

**为什么想到这么做**：带边处$\cos ka$是 1 或$-1$，方程最简单。带边一定，数一数每个带放几个电子，就知道填到哪里。

**推导**：能量是${\frac{0.0381}{0.30^2}(qa)^2\,\mathrm{eV}\approx0.4233\,(qa)^2\,\mathrm{eV}}$。

（1）第一带的底在 0 和$\pi$之间，满足${\tan\frac{qa}2=\frac2{qa}}$，数值解出${qa\approx1.721}$。顶在${qa=\pi}$。

第二带的底在$\pi$和$2\pi$之间，满足${\tan\frac{qa}2=-\frac{qa}2}$。解出${qa\approx4.058}$，顶在${qa=2\pi}$。换成能量：

| | 底 | 顶 |
| --- | --- | --- |
| 第一个能带 | $1.25\,\mathrm{eV}$ | $4.18\,\mathrm{eV}$ |
| 第二个能带 | $6.97\,\mathrm{eV}$ | $16.7\,\mathrm{eV}$ |

能隙是${6.97-4.18=2.79}$，以$\mathrm{eV}$为单位。

（2）$N$格有$N$个电子，占$\frac N2$个空间状态，正好是第一带的一半。这个带里，$|k|$越小能量越低，所以填满了${|k|\le\frac\pi{2a}}$的那些。填到的最高处${\cos ka=0}$，

$$
\cos qa+2\,\frac{\sin qa}{qa}=0,\qquad qa\approx2.289,\qquad E\approx2.22\,\mathrm{eV} .
$$

它停在能带当中，紧接着就有空状态，所以是金属。

（3）$2N$个电子正好填满第一带，上面隔着$2.79\,\mathrm{eV}$的能隙，所以是绝缘体。

同样的离子、同样的墙，只多给一个电子，反而不导电了。多出来的那一个，把最后的空位也占了。

真的情形要小心。铍（beryllium）的每个原子有两个外层电子，它却是金属。那是三维，能带的能量重合了一截，一维的模型看不到这一点。

### 例 2　锗为什么让位给硅

1947 年，贝尔实验室做出第一个晶体管（transistor），用的是锗（germanium）。后来的芯片几乎都改用硅（silicon），一个理由是锗怕热。

室温取$300\,\mathrm K$。锗的:term[能隙]{id="physics.quantum-mechanics.band-gap"}是$0.67\,\mathrm{eV}$，硅是$1.12\,\mathrm{eV}$，金刚石是$5.5\,\mathrm{eV}$。纯净的晶体里，靠:term[热运动]{id="physics.thermal-physics.thermal-motion"}送过能隙的电子，个数主要按$e^{-E_{\mathrm g}/2\kB T}$变，这里当已知。它来自[玻尔兹曼分布](lesson:physics.thermal-physics.boltzmann-distribution#def-boltzmann-factor)里的:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor）。

只看这个因子，锗里送上去的电子是硅的几倍？金刚石里呢？

**为什么想到这么做**：能隙进到指数里。$\kB T$只有百分之几$\mathrm{eV}$，能隙差一点，个数就差很多。

**推导**：${\kB T\approx0.0259\,\mathrm{eV}}$。锗和硅的比是

$$
e^{(1.12-0.67)/(2\times0.02585)}\approx e^{8.70}\approx6\times10^3 .
$$

锗里约是硅里的六千倍。实测约是两千倍上下，因为指数前面的系数也因材料而异。只看指数，数量级已经对了。

金刚石的因子是${e^{-106}\approx10^{-46}}$。指数前面的系数，室温下约是每立方厘米$10^{19}$的量级，乘起来，一立方米里也摊不上一个。真的金刚石里那一点点导电，来自杂质。

指数里为什么是一半：每送上去一个电子，下面就留下一个空位，两样总是成对出现。平衡时，定下来的是两者个数的乘积，它按$e^{-E_{\mathrm g}/\kB T}$变。两者相等，各占一份，就是它的平方根。

锗的能隙只比硅小四成，送上去的电子却是硅的上千倍。温度再高一些，这些不请自来的电子就盖过了掺杂质放进去的，晶体管就不听使唤。

## 常见误区

- 「:term[能隙]{id="physics.quantum-mechanics.band-gap"}里没有状态，是因为电子的能量不够，被墙挡住了。」

  看例 1 那排薄墙，取$5\,\mathrm{eV}$，它在能隙里。除了墙那几点，处处${V=0}$，电子的能量比势能高得多。能量更低的$3\,\mathrm{eV}$反而走得通。

  能隙不是哪一堵墙拦出来的。许多堵墙等间隔地排着，每过一格，波又乘上同一个倍数，积累起来，一头就飞涨了。
- 「绝缘体不导电，是因为电子都被各自的原子抓牢了。」

  在这一节的模型里，:term[满带]{id="physics.quantum-mechanics.filled-band"}的电子也处在:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}里，铺在整块晶体上，往左往右跑的都有。不导电，是因为两边一样多，又没有空位可换。

  氧化钴那一类，才更像是电子各守一处。
