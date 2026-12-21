---
id: math.topology.covering-spaces
title: |
  覆叠空间与道路提升
goal: |
  会识别覆叠映射，并用道路提升性质在覆叠空间里跟踪道路。
prerequisites: [math.topology.sequential-compactness, math.topology.path-connectedness]
minutes: 55
summary: |
  覆叠映射局部像一叠复印件；道路从起点上方每一点各有唯一提升。
status: reviewed
---

## 这一节要回答的问题

射电望远镜绕竖直的轴转动，它的朝向只看方位，可以看成圆周上的一点。连着它的电缆却会一圈圈缠起来。同样朝着正东，电缆可能一圈也没缠，也可能已经缠了一圈。

只知道朝向在圆周上是怎样连续地变的，能不能算出电缆缠了几圈？算出来的会不会不止一种？

## 讲解

### 把直线绕到圆周上

记${S^1=\{(x,y)\in\R^2:x^2+y^2=1\}}$，当作$\R^2$的:term[子空间]{id="math.topology.subspace"}（subspace）。令

$$
p:\R\to S^1,\qquad p(t)=(\cos2\pi t,\ \sin2\pi t).
$$

$t$每增加$1$，$p(t)$就沿圆周逆时针走一整圈。[连续映射与同胚](lesson:math.topology.continuous-maps)一节讲同胚的反例时证过，这个式子给出的是:term[连续映射]{id="math.topology.continuous-map"}（continuous map）。把$t$读成望远镜从正东起逆时针累计转过的圈数，$p(t)$就是它的朝向，正东是$(1,0)$。

去掉一点，记${U=S^1\setminus\{(-1,0)\}}$。:term[度量空间]{id="math.topology.metric-space"}（metric space）里单点集是:term[闭集]{id="math.topology.closed-set"}（closed set，见[开集与闭集](lesson:math.topology.open-closed-sets#thm-point-closed)），所以$U$是$S^1$的:term[开集]{id="math.topology.open-set"}（open set）。${p(t)=(-1,0)}$当且仅当$t$是$\frac12$加一个整数，所以

$$
p^{-1}(U)=\bigcup_{k\in\Z}\Bigl(k-\frac12,\ k+\frac12\Bigr).
$$

这些开区间互不相交（disjoint）。下面看$p$在每一个上面都能连续地倒回去。对整数$k$和$U$里的点$(x,y)$，令

$$
g_k(x,y)=k+\frac1\pi\arctan\frac y{1+x}.
$$

$U$里的点都满足${x>-1}$，分母不为$0$。反正切的值的绝对值小于$\frac\pi2$，所以$g_k$的值在${(k-\frac12,k+\frac12)}$里。

先验证$g_k$确实把$p$倒回去。设${(x,y)\in U}$，记${u=\frac y{1+x}}$，${\varphi=\arctan u}$。由${x^2+y^2=1}$得${(1+x)^2+y^2=2(1+x)}$，于是

$$
\cos2\varphi=\frac{1-u^2}{1+u^2}=\frac{(1+x)^2-y^2}{(1+x)^2+y^2}=x,\qquad \sin2\varphi=\frac{2u}{1+u^2}=\frac{2y(1+x)}{(1+x)^2+y^2}=y.
$$

所以

$$
p(g_k(x,y))=\bigl(\cos(2\pi k+2\varphi),\ \sin(2\pi k+2\varphi)\bigr)=(x,y).
$$

反过来，设${t\in(k-\frac12,k+\frac12)}$，记${\theta=\pi t-\pi k}$。它在${(-\frac\pi2,\frac\pi2)}$里，${\cos\theta>0}$。由${2\pi t=2\theta+2\pi k}$，${p(t)=(\cos2\theta,\sin2\theta)}$，并且

$$
\frac{\sin2\theta}{1+\cos2\theta}=\frac{2\sin\theta\cos\theta}{2\cos^2\theta}=\tan\theta .
$$

因为$\theta$在${(-\frac\pi2,\frac\pi2)}$里，${\arctan(\tan\theta)=\theta}$。于是${g_k(p(t))=k+\frac\theta\pi=t}$。

再看$g_k$连续。设$U$里的点列$(x_m,y_m)$:term[收敛]{id="math.topology.convergent-sequence"}（converge）于$(a,b)$。由[按坐标收敛的定理](lesson:math.topology.metric-convergence#thm-coordinatewise)，${x_m\to a,\ y_m\to b}$。由[极限的四则运算](lesson:math.analysis.limit-arithmetic#thm-limit-arithmetic)，${\frac{y_m}{1+x_m}\to\frac b{1+a}}$，这里${1+a>0}$。

$\arctan$在$\R$上连续（见[连续与间断](lesson:math.calculus.continuity#thm-elementary-continuous)），由[连续函数的数列刻画](lesson:math.analysis.continuity#thm-sequential-continuity)，${g_k(x_m,y_m)\to g_k(a,b)}$。[连续映射与同胚](lesson:math.topology.continuous-maps)一节说过，度量空间之间的映射可以这样用点列判断连续，所以$g_k$连续。于是$p$在这个开区间上的限制（restriction），作为到$U$的映射，是:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism），逆映射是$g_k$。

别的点也一样：记${U'=S^1\setminus\{(1,0)\}}$，它的原像（preimage）是开区间$(k,k+1)$（${k\in\Z}$）的并。因为${p(t+\frac12)=-p(t)}$，$p$在每个这样的开区间上的限制也是到$U'$的同胚。逆映射是${(x,y)\mapsto\frac12+g_k(-x,-y)}$。$U$、$U'$合起来盖住$S^1$。

由此还看出，$p$把$\R$的开集送成$S^1$的开集。设$W$是$\R$的开集。它和上面每个开区间的交都是开集，同胚把这个交送成$U$或$U'$的开集，也就是$S^1$的开集。$p(W)$是这些像的并。

### 覆叠映射

$p^{-1}(U)$拆成一叠互不相交的开区间，每一块都被$p$原样送到$U$上。

::anchor{id="def-covering-map"}
设$E$、$B$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space），${p:E\to B}$是:term[连续]{id="math.topology.continuous-map"}的满射（surjection）。$B$的:term[开集]{id="math.topology.open-set"}$U$叫作:term[被均匀覆叠]{id="math.topology.evenly-covered"}的（evenly covered），是指$p^{-1}(U)$是$E$的一些互不相交的开集的并，并且$p$在其中每一个上的限制，作为到$U$的映射，都是:term[同胚]{id="math.topology.homeomorphism"}；这些开集叫作$U$上方的叶（sheet）。如果$B$的每一点都含在某个被均匀覆叠的开集里，就说$p$是:term[覆叠映射]{id="math.topology.covering-map"}（covering map），$E$叫作:term[覆叠空间]{id="math.topology.covering-space"}（covering space）。

读法：在$B$的每一点附近，$E$像一叠一模一样的复印件摞在上方，$p$把每一张都原样压下去。由前面的验证，${p:\R\to S^1}$是覆叠映射。$U$、$U'$都被均匀覆叠，上方的叶各有无穷多片。

为什么这样定义：在每一叶上，$p$能连续地倒回去，后面就靠它把$B$里的:term[道路]{id="math.topology.path"}（path）一段段地抬到$E$里。每一叶都整个盖住$U$，不论从哪一叶出发，$U$里的路都接得住。叶互不相交、都是开集，抬上去的道路就不会悄悄换到另一叶上。起点定了，抬法就只有一种。

不要求满射的话，原像为空的开集是零个开集的并，照字面也算被均匀覆叠。可它里面的道路一条也提不上去。

边界情况：整个$S^1$不被$p$均匀覆叠。假如${\R=p^{-1}(S^1)}$分成互不相交的一些开集，每一块的补集是其余各块的并，也是开集。$\R$:term[连通]{id="math.topology.connected"}（connected），由[连通性](lesson:math.topology.connectedness#thm-clopen)，非空的那一块只能是$\R$本身。$p$在$\R$上却不是单射（injective），不是同胚。

反例：每一点附近都能倒回去，还不够。把$p$限制到$(0,\frac32)$上，记作$p_0$。它仍是连续的满射，$(0,1]$就已经映满了圆周。

每个${t\in(0,\frac32)}$都在$U$或$U'$上方的某一叶里。这一叶和$(0,\frac32)$的交是含$t$的开集，$p_0$把它同胚地送到圆周的一个开集上。

可$p_0$不是覆叠映射，毛病出在$(1,0)$。假如含$(1,0)$的开集$W$被$p_0$均匀覆叠。这时每一叶都映满$W$，都含$(1,0)$的原像。可$(1,0)$在$p_0$下的原像只有$1$。

叶互不相交，所以只有一叶，就是$p_0^{-1}(W)$，$p_0$在它上面是单射。这个开集含$1$，也就含某个$(1-\eta,1+\eta)$。$p^{-1}(W)$又是含$0$的开集，含某个$(-\eta',\eta')$。

取${0<s<\min\{\eta,\eta'\}}$。$s$和$1+s$都在$p_0^{-1}(W)$里，像却相同，矛盾。

读法：原像里靠近$0$的那一段只盖住$(1,0)$附近的半边，不是一张完整的复印件。

### 圆周绕自己$n$圈

设$n$是正整数。圆周上的点写成$(\cos\theta,\sin\theta)$，令

$$
q_n(\cos\theta,\sin\theta)=(\cos n\theta,\ \sin n\theta),
$$

也就是${q_n(p(t))=p(nt)}$。角差一个整周时，乘上$n$以后仍差若干个整周，所以$q_n$定义得好。它是满射，也:term[连续]{id="math.topology.continuous-map"}。

设$W$是$S^1$的:term[开集]{id="math.topology.open-set"}。${\{t:p(nt)\in W\}}$是开集，$q_n^{-1}(W)$就是它在$p$下的像。$p$把开集送成开集，所以$q_n^{-1}(W)$是开集。

$q_n$也是:term[覆叠映射]{id="math.topology.covering-map"}。${q_n(p(t))\in U}$当且仅当$nt$不是$\frac12$加整数。$p$在长为$1$的$\bigl[-\frac1{2n},1-\frac1{2n}\bigr)$上是单射。所以$q_n^{-1}(U)$由$n$段互不相交的开弧组成：

$$
V_k=p\Bigl(\Bigl(\frac{k-1/2}n,\ \frac{k+1/2}n\Bigr)\Bigr),\qquad k=0,1,\dots,n-1.
$$

它们都是开集。$q_n$在$V_k$上的限制是到$U$的:term[同胚]{id="math.topology.homeomorphism"}。逆映射是${(x,y)\mapsto p\bigl(\frac{k+g_0(x,y)}n\bigr)}$，验证照$g_k$那样做。把$U$换成$U'$，同理。

::anchor{id="def-n-sheeted"}
设${p:E\to B}$是覆叠映射，$n$是正整数。如果$B$的每一点的原像都恰有$n$个点，就说$p$是$n$叶覆叠（$n$-sheeted covering）；${n=2}$时叫作二重覆叠（double covering）。

读法：每一点上方都摞着$n$张复印件。$q_n$是$n$叶覆叠，上面那几段开弧就是$U$上方的各叶。

为什么起名：叶的张数是一个覆叠映射最先要数的东西，各点的张数什么时候一样，见第 5 题。边界情况：${p:\R\to S^1}$不是任何一个$n$的$n$叶覆叠，每一点的原像都有无穷多个。

### 提升

电缆的圈数要跟着朝向连续地变，不能突然多出或少掉一圈。

::anchor{id="def-lift"}
设${p:E\to B}$是:term[覆叠映射]{id="math.topology.covering-map"}，$Z$是:term[拓扑空间]{id="math.topology.topological-space"}，${f:Z\to B}$:term[连续]{id="math.topology.continuous-map"}。如果连续映射${\tilde f:Z\to E}$满足${p\circ\tilde f=f}$，就说$\tilde f$是$f$的一个:term[提升]{id="math.topology.lift"}（lift）。

读法：$\tilde f$在$f$的每个值上方取一点，取得连续。

为什么要求连续：只要求${p\circ\tilde f=f}$，在原像里随便取点就行，取法太多，也对不上真实的电缆。比如对${\omega_1(s)=p(s)}$，在每个原像里取落在$[0,1)$里的那一点。这样得到的映射在${s<1}$时就是$s$，在终点却跳回$0$，好比电缆突然松开了一整圈。${s\mapsto s}$连续，是$\omega_1$的一个提升。

::anchor{id="thm-lift-unique"}
**定理**　设${p:E\to B}$是覆叠映射，$Z$是:term[连通]{id="math.topology.connected"}的拓扑空间，${f:Z\to B}$连续。如果$f$的两个提升$\tilde f$、$\tilde g$在某一点相等，那么它们处处相等。

:::proof
**证明**：记$A$为使${\tilde f(z)=\tilde g(z)}$的点$z$组成的集合，它不空。任取${z\in Z}$，取一个含$f(z)$的:term[被均匀覆叠]{id="math.topology.evenly-covered"}的:term[开集]{id="math.topology.open-set"}$U$。

两个提升在$z$处的值都在$p^{-1}(U)$里，各落在一叶里。把这两叶记作$V$、$V'$。${N=\tilde f^{-1}(V)\cap\tilde g^{-1}(V')}$是含$z$的开集。

设${z\in A}$。这时$V$、$V'$含同一点，而叶互不相交，所以${V=V'}$。$N$里每一点的两个像都在$V$里，在$p$下又是同一点。$p$在$V$上是单射，所以这两个像相等，${N\subseteq A}$。

设${z\notin A}$。假如${V=V'}$，同样的道理给出${\tilde f(z)=\tilde g(z)}$，矛盾。所以$V$、$V'$不相交。$N$里每一点的两个像分别在这两叶里，不相等，所以${N\subseteq Z\setminus A}$。

于是$A$里每一点都有一个含于$A$的开集。把这些开集全部并起来正是$A$，所以它是开集。${Z\setminus A}$同理也是开集。$A$既开又闭、不空，$Z$连通，由[连通性](lesson:math.topology.connectedness#thm-clopen)，${A=Z}$。
:::

读法：两个提升在一点分到不同的叶上，附近就一直分着。在一点合在一起，附近就一直合着。连通的$Z$分不成「合」「分」两块，所以只能处处合着。

边界情况：$Z$不连通时，结论不对。取${Z=\{0,1\}}$，当作$\R$的:term[子空间]{id="math.topology.subspace"}，它的每个子集都是开集，到哪里的映射都连续。

令$f$把两点都送到$(1,0)$。取$\tilde f$为常值$0$，${\tilde g(s)=s}$。两者都是$f$的提升，只在$0$处相等。

### 道路提升

::anchor{id="thm-path-lifting"}
**定理（:term[道路提升]{id="math.topology.path-lifting"}，path lifting）**　设${p:E\to B}$是:term[覆叠映射]{id="math.topology.covering-map"}，${\gamma:[0,1]\to B}$是:term[道路]{id="math.topology.path"}，${e_0\in E}$，${p(e_0)=\gamma(0)}$。那么$\gamma$恰有一个从$e_0$出发的:term[提升]{id="math.topology.lift"}，即满足${\tilde\gamma(0)=e_0}$的提升$\tilde\gamma$恰有一个。

:::proof
**证明**：先证唯一。$[0,1]$:term[连通]{id="math.topology.connected"}（见[区间连通](lesson:math.topology.connectedness#thm-interval-connected)），两个从$e_0$出发的提升在$0$处相等。由[提升在一点相等就处处相等](lesson:math.topology.covering-spaces#thm-lift-unique)的定理，它们处处相等。

再证存在，先把$[0,1]$切成小段。$B$的每一点都含在某个:term[被均匀覆叠]{id="math.topology.evenly-covered"}的:term[开集]{id="math.topology.open-set"}里。把所有被均匀覆叠的开集$U$都取来。原像$\gamma^{-1}(U)$都是$[0,1]$的开集，合起来组成$[0,1]$的一个:term[开覆盖]{id="math.topology.open-cover"}（open cover）。

$[0,1]$是$\R$里:term[有界]{id="math.topology.bounded-set"}（bounded）的:term[闭集]{id="math.topology.closed-set"}，由:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}（Heine–Borel theorem），它:term[紧致]{id="math.topology.compact"}（compact）。由[紧致推出列紧](lesson:math.topology.sequential-compactness#thm-compact-sequential)的定理，它:term[列紧]{id="math.topology.sequentially-compact"}（sequentially compact）。由:term[勒贝格数引理]{id="math.topology.lebesgue-number-lemma"}（Lebesgue number lemma），上面的开覆盖有:term[勒贝格数]{id="math.topology.lebesgue-number"}（Lebesgue number）$\delta$。

取正整数${m>\frac1\delta}$，记${s_i=\frac im}$（${i=0,1,\dots,m}$）。每一段$[s_{i-1},s_i]$都比$\delta$短，含于:term[开球]{id="math.topology.open-ball"}（open ball）$B(s_{i-1},\delta)$。所以它含于某个$\gamma^{-1}(U)$。

对每一段取定一个这样的被均匀覆叠的开集，记作$U_i$，再取定把$p^{-1}(U_i)$分成叶的一种分法。一共只有$m$段，这些是有限次的取法。

再一段段地提，对$i$归纳。设$\tilde\gamma$已在$[0,s_{i-1}]$上定好，并且${p\circ\tilde\gamma=\gamma}$。${i=1}$时这个区间只有一点，令${\tilde\gamma(0)=e_0}$。

记${e=\tilde\gamma(s_{i-1})}$，则${p(e)=\gamma(s_{i-1})\in U_i}$。所以$e$落在$U_i$上方的某一叶里。叶互不相交，含$e$的叶只有一片，记作$V_i$：它由$e$定下来，叶有无穷多片时也不用挑选。

$p$在这一叶上的限制是到$U_i$的:term[同胚]{id="math.topology.homeomorphism"}，记它的逆映射为${\varphi_i:U_i\to V_i}$。在$[s_{i-1},s_i]$上令${\tilde\gamma(s)=\varphi_i(\gamma(s))}$，这里${\gamma(s)\in U_i}$。在$s_{i-1}$处，${\varphi_i(\gamma(s_{i-1}))=\varphi_i(p(e))=e}$，和已定的值一致。在这一段上${p\circ\tilde\gamma=\gamma}$，$\tilde\gamma$是:term[连续映射]{id="math.topology.continuous-map"}的复合，所以连续。

做完最后一步，$\tilde\gamma$在整个$[0,1]$上定好，满足${p\circ\tilde\gamma=\gamma}$。它在每个闭集$[s_{i-1},s_i]$上的限制都连续，由[有限块闭集的粘接](lesson:math.topology.path-connectedness#thm-pasting-finite)，$\tilde\gamma$连续。
:::

读法：先把道路切得足够碎，每一段都落进一个被均匀覆叠的开集。再从$e_0$起，一段接一段地在含上一段终点的那一叶上倒回去。

回到开头，望远镜的朝向随时间的变化是$S^1$里的一条道路$\gamma$，电缆缠的圈数是随时间变化的一个实数。电缆不会跳，这个数又总对得上朝向，所以它是$\gamma$在$p$下的一个提升。由道路提升，开始的读数一定，以后的读数就都定了。电缆净缠的圈数是${\tilde\gamma(1)-\tilde\gamma(0)}$。

## 几何图像

![上面是一条绕着竖直轴转了三圈的螺旋线，标着 R；下面是一个扁椭圆，表示从斜上方看的圆周，标着 S 和上标 1；右边一个竖直向下的箭头，标着 p。螺旋线和椭圆靠后的半边画得浅一些。椭圆靠前的下边有一段强调色的弧，两端是空心圈，标着 W；螺旋线每一圈靠前、正对着它的地方都有一段同色的弧，两端也是空心圈，三段都标着叶。另一种颜色在椭圆上画了一段道路，从右边偏前的圆点出发，逆时针经过靠后的半边，到最左边，末端是箭头，标着道路。螺旋线上同色的一段是它的提升，从第一圈右边偏前的圆点出发，沿螺旋线升上去，到第二圈的最左边，末端是箭头，标着提升](helix.svg)

螺旋线是$\R$，每往上绕一圈，$t$增加$1$。椭圆是从斜上方看的圆周$S^1$，$p$把螺旋线上的每一点竖直地压到圆周上。

强调色的是圆周上的一段开弧$W$，两端的空心圈表示不取。螺旋线上同色的三段是它的原像里的三叶，原像还有无穷多叶，在画出的范围以外。另一种颜色的是圆周上的一条:term[道路]{id="math.topology.path"}和它从第一圈出发的:term[提升]{id="math.topology.lift"}。道路走了半圈多，提升沿螺旋线升了同样多，从第一圈走到第二圈。

## 例题

### 例 1　望远镜转两圈

设想望远镜从正东出发，在一段观测里按${\gamma(s)=(\cos4\pi s,\sin4\pi s)}$（${0\le s\le1}$）转动，逆时针转了两圈。开始时电缆没有缠，读数是$0$。求$\gamma$在$p$下从$0$出发的:term[提升]{id="math.topology.lift"}，并说明电缆最后缠了几圈。

**为什么想到这么做**：$\gamma(s)$就是$p(2s)$，可以猜一个提升是$2s$。再用:term[道路提升]{id="math.topology.path-lifting"}里的「恰有一个」，说明它就是要找的那一个。

**推导**：令${\tilde\gamma(s)=2s}$。它:term[连续]{id="math.topology.continuous-map"}，${\tilde\gamma(0)=0}$，${p(\tilde\gamma(s))=p(2s)=\gamma(s)}$，是从$0$出发的提升。由道路提升，从$0$出发的提升只有这一个，终点是${\tilde\gamma(1)=2}$。

再看朝着正东、一动不动的望远镜。它的朝向是:term[常值道路]{id="math.topology.path"}（constant path）$c_{(1,0)}$，从$0$出发的提升是常值$0$。两条道路的起点、终点都是$(1,0)$，提升的终点却一个是$2$、一个是$0$。

白话：望远镜回到了原来的朝向，电缆却逆时针缠了两圈。

### 例 2　圆周上取不出连续的半角

证明：没有:term[连续映射]{id="math.topology.continuous-map"}${r:S^1\to S^1}$，使每个${x\in S^1}$都满足${q_2(r(x))=x}$。也就是说，没法在整个圆周上，给每一点连续地取一个「半角」的点。

**为什么想到这么做**：$r$要是存在，和绕一圈的:term[道路]{id="math.topology.path"}${\omega_1(s)=p(s)}$复合，就得到$q_2$下的一个:term[提升]{id="math.topology.lift"}。:term[二重覆叠]{id="math.topology.covering-map"}$q_2$下的提升能直接写出来，看它回不回到起点。

**推导**：假设这样的$r$存在，则$r\circ\omega_1$连续，并且${q_2\circ(r\circ\omega_1)=\omega_1}$。所以它是$\omega_1$在$q_2$下的提升，从$r(1,0)$出发。$(1,0)$在$q_2$下的原像只有$(\pm1,0)$两点。$r(1,0)$是其中之一。

另一方面，${s\mapsto p(\frac s2)}$和${s\mapsto p(\frac s2+\frac12)}$都连续。${q_2(p(\frac s2))=p(s)}$，${q_2(p(\frac s2+\frac12))=p(s+1)=p(s)}$。所以它们分别是从$(1,0)$、$(-1,0)$出发的提升。由:term[道路提升]{id="math.topology.path-lifting"}，$r\circ\omega_1$是其中和它起点相同的那一个。

这两个提升的终点都和起点不同：前一个从$(1,0)$走到$(-1,0)$，后一个反过来。可${\omega_1(1)=\omega_1(0)}$，所以${r(\omega_1(1))=r(\omega_1(0))}$，$r\circ\omega_1$的终点和起点相同，矛盾。

白话：在圆周上绕一圈，半角只转了半圈，回不到原来的点。

## 常见误区

- 「:term[覆叠空间]{id="math.topology.covering-space"}就是把$B$复印几份摞起来：$E$分成互不相交的几块:term[开集]{id="math.topology.open-set"}，每块都和$B$:term[同胚]{id="math.topology.homeomorphism"}。」不对，叶只在:term[被均匀覆叠]{id="math.topology.evenly-covered"}的开集上方才有。$\R$:term[连通]{id="math.topology.connected"}，分不成两块非空的开集。它也不和$S^1$同胚：$S^1$是:term[有界]{id="math.topology.bounded-set"}:term[闭集]{id="math.topology.closed-set"}，:term[紧致]{id="math.topology.compact"}，$\R$却不紧致。
- 「两条:term[道路]{id="math.topology.path"}的起点相同、终点也相同，从同一点出发的:term[提升]{id="math.topology.lift"}终点就相同。」不对，例 1 就是反例。转两圈的望远镜和不动的望远镜，朝向的起点、终点都是正东，提升的终点却是$2$和$0$。提升记下的是道路一路怎样走，不只是两头在哪里。
- 「被均匀覆叠的开集，就是:term[开覆盖]{id="math.topology.open-cover"}里的开集。」不对，「覆叠」不是开覆盖的「覆盖」。开覆盖是一族并起来盖住空间的开集。被均匀覆叠说的是一个开集的原像怎样分成叶，和别的开集无关。
