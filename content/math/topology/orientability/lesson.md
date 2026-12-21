---
id: math.topology.orientability
title: |
  可定向性与剪开再粘
goal: |
  会判断多边形粘出的曲面是否可定向，并用剪开再粘认出不同的粘法粘出的是同一个曲面。
prerequisites: [math.topology.surfaces]
minutes: 60
summary: |
  字里有一对边指数相同，曲面就不可定向；剪开再粘不改变曲面。
proofPolicy: sketch
status: reviewed
---

## 这一节要回答的问题

一个正方形的四条边两两配成两对，照箭头粘起来。哪两条配成一对，有 3 种配法。每一对再选粘的方向，各有 2 种。一共 12 种粘法，粘出来的:term[曲面]{id="math.topology.surface"}（surface）里，有几种是不同的？

## 讲解

### 可定向

[商拓扑与粘合](lesson:math.topology.quotient-topology)的:term[莫比乌斯带]{id="math.topology.mobius-strip"}（Möbius strip），把正方形的每个$(0,y)$和$(1,1-y)$:term[粘合]{id="math.topology.gluing"}（gluing）。在中线上画一个朝上的小箭头，让它沿中线往右走。到了右边，中线上方的${(1,\frac12+u)}$粘的是下方的${(0,\frac12-u)}$，朝上的方向回到左边成了朝下。绕一圈回来，箭头的朝向反了，带子上的顺时针、左右都没法处处一致地定下来。

::anchor{id="def-orientable"}
设$X$是:term[曲面]{id="math.topology.surface"}。$X$没有与莫比乌斯带:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）的:term[子空间]{id="math.topology.subspace"}（subspace）时，叫作:term[可定向]{id="math.topology.orientable"}的（orientable）；有这样的子空间时，叫作不可定向的（non-orientable）。

读法：曲面上找不到一条莫比乌斯带，就可定向，找得到就不可定向。

为什么这样定义：朝向只用点和:term[开集]{id="math.topology.open-set"}（open set）不好直接说。莫比乌斯带却是说得清的空间，拿有没有它当标准，也不必把曲面放进别的空间去看。

可定向是:term[拓扑性质]{id="math.topology.topological-property"}（topological property）。设${h:X\to Y}$是同胚，子空间${A\subseteq Y}$与莫比乌斯带同胚。由[连通性](lesson:math.topology.connectedness)例 1 的一般情形，$h^{-1}(A)$与$A$同胚，所以$X$里也有。反过来用$h^{-1}$也一样。

边界情况：莫比乌斯带带着边，不是曲面，定义管不到它。这是[曲面与多边形粘合](lesson:math.topology.surfaces)里不证的定理。去掉上下两条边，剩下的开的莫比乌斯带是曲面（这里不证）。它里面有窄一点的莫比乌斯带，不可定向。

### 有一对指数相同的边

:term[多边形表示]{id="math.topology.polygonal-presentation"}（polygonal presentation）的字（word）照[曲面与多边形粘合](lesson:math.topology.surfaces)的约定读。:term[莫比乌斯带]{id="math.topology.mobius-strip"}的左右两条边，是一对指数相同的边。右边的箭头朝上，左边的朝下，都和读的方向相同。

::anchor{id="thm-same-direction"}
**定理**　一个多边形表示的字里，如果有一个字母两次出现的指数相同，它粘出来的:term[闭曲面]{id="math.topology.closed-surface"}（closed surface）就不:term[可定向]{id="math.topology.orientable"}。

:::proof
**证明**：设这个字母是$a$，多边形是$P$。:term[自然映射]{id="math.topology.natural-map"}（natural map）记作$q$，粘出的空间记作${S=q(P)}$。两条$a$的箭头一起反过来，粘法不变，所以不妨设两个箭头都沿逆时针。两条边上从箭尾量起比例为$\tau$的点记作$\alpha(\tau)$、$\beta(\tau)$，它们粘在一起。

取${0<\delta<1}$，在$[0,1]^2$上令

$$
\Phi(s,t)=(1-s)\,\alpha(\tau)+s\,\beta(1-\tau),\qquad \tau=\tfrac12+\delta\bigl(t-\tfrac12\bigr).
$$

固定$t$，$\Phi$走过一条线段。它从$\alpha(\tau)$连到$\beta(1-\tau)$。$\tau$在${[\frac{1-\delta}2,\frac{1+\delta}2]}$里，两端都不是顶点。

正多边形在每条边所在直线的一侧，也包含任两点所连的线段。线段的内点若落在边$e$上，整条就落在$e$所在的直线上，两端都在$e$上。可两端在两条不同的边上、不是顶点，所以线段除两端外都在内部，闭圆盘里的弦也一样。

设${t_1<t_2}$，即${\tau_1<\tau_2}$。从$\alpha(\tau_1)$沿边界逆时针走，先经过$\alpha(\tau_2)$。到第二条$a$上，顺着箭头先过$\beta(1-\tau_2)$，再过$\beta(1-\tau_1)$。所以第二条线段的两端，都落在第一条两端之间的同一段边界上。

这段边界除两端外，在第一条所在直线的同一侧，这是平面几何的事实。第二条的两端在这一侧，整条也在这一侧，碰不到第一条，于是$\Phi$是单射（injective）。

由[查粘合各类的定理](lesson:math.topology.quotient-topology#thm-gluing-classes)，内部的点自成一类。边上不是顶点的点，只和配对边上比例相同的点是一类。

${0<s<1}$时$\Phi(s,t)$在内部。$\Phi(0,t)$是$\alpha(\tau)$，和它粘的是$\beta(\tau)$。由$\Phi$的式子，这正是$\Phi(1,1-t)$。所以$q\circ\Phi$在两点的值相同，当且仅当两点相同，或者是$(0,t)$和$(1,1-t)$，这正是莫比乌斯带的粘法。

$[0,1]^2$照莫比乌斯带的粘法:term[粘合]{id="math.topology.gluing"}，自然映射记作$r$。$\Phi$、$q$都:term[连续]{id="math.topology.continuous-map"}（continuous），由[诱导映射的定理](lesson:math.topology.quotient-spaces#thm-induced-map)，它们的复合诱导出连续的双射$f$。它从莫比乌斯带映满${N=q(\Phi([0,1]^2))}$，看成到$N$的映射仍连续（[限制的定理](lesson:math.topology.product-topology#thm-restriction)的 (2)）。下面证$f$把:term[闭集]{id="math.topology.closed-set"}（closed set）送成闭集。

设$F$是莫比乌斯带的闭集。$r^{-1}(F)$是正方形的闭集，:term[紧致]{id="math.topology.compact"}（compact），它在$\Phi$下的像$K$也紧致。$P$在$\R^2$里，是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space）。由[豪斯多夫空间里紧致集是闭集](lesson:math.topology.heine-borel#thm-compact-closed)，$K$是它的闭集。

$K$落在这两条边上的部分$L_1$、$L_2$也紧致。把$\alpha(\tau)$送到$\beta(\tau)$的映射$g$连续，逆映射也连续。所以$g(L_1)$、$g^{-1}(L_2)$紧致，是闭集。$K$里只有这两部分的点和别的点粘在一起，所以

$$
q^{-1}\bigl(q(K)\bigr)=K\cup g(L_1)\cup g^{-1}(L_2).
$$

$q(K)$的补集，原像是右边这个闭集的补集，是:term[开集]{id="math.topology.open-set"}。由:term[商拓扑]{id="math.topology.quotient-topology"}（quotient topology）的定义，$q(K)$是$S$的闭集，它正是$f(F)$。所以$f$把闭集送成$N$的闭集，由[闭集刻画连续的定理](lesson:math.topology.continuous-maps#thm-closed-preimage)，$f$的逆映射连续。$f$是:term[同胚]{id="math.topology.homeomorphism"}，$S$有与莫比乌斯带同胚的:term[子空间]{id="math.topology.subspace"}$N$，不可定向。
:::

读法：在指数相同的一对边之间横拉一条窄带，就是一条莫比乌斯带（第一张图）。

反过来，每个字母两次出现的指数都相反时，粘出的闭曲面可定向。这是定理，这里不证，道理见第 8 题。

所以:term[射影平面]{id="math.topology.projective-plane"}（projective plane）$aa$、:term[克莱因瓶]{id="math.topology.klein-bottle"}（Klein bottle）$abab^{-1}$不可定向。球面$aa^{-1}$、:term[环面]{id="math.topology.torus"}（torus）$aba^{-1}b^{-1}$可定向，要用不证的那一条。

### 剪开再粘

$aabb$和:term[克莱因瓶]{id="math.topology.klein-bottle"}的$abab^{-1}$都有指数相同的边，都不:term[可定向]{id="math.topology.orientable"}。两个字看上去不一样，粘出来是不是同一个:term[曲面]{id="math.topology.surface"}？下面的办法改写字，不改变粘出的空间。

::anchor{id="thm-cut-paste"}
**定理（:term[剪开再粘]{id="math.topology.cut-and-paste"}，cut and paste）**　设$P$是一个:term[多边形表示]{id="math.topology.polygonal-presentation"}的多边形，沿连接两个不相邻顶点的线段剪成两块$P_1$、$P_2$，两条剪口标同一个新字母$c$，两个箭头指向剪口的同一端。设字母$a$的两条边分在两块上，用平移、旋转，需要时加一次翻折，把$P_2$移成$\varphi(P_2)$，使它与$P_1$分在重合的那条$a$两侧、箭头对上。记${P'=P_1\cup\varphi(P_2)}$，照原来的配对和新的一对$c$:term[粘合]{id="math.topology.gluing"}。则$P'$粘出的空间与$P$粘出的:term[同胚]{id="math.topology.homeomorphism"}。

读法：剪开，挪一块，沿另一对边拼回去，粘出来的还是同一个空间。

:::proof
**证明**：两个:term[自然映射]{id="math.topology.natural-map"}记作$q$、$q'$。$\varphi$由平移、旋转、翻折复合而成，:term[连续]{id="math.topology.continuous-map"}，逆映射也连续，把每条边按比例送到像上。

在$P_1$上令${F=q}$，在另一块上令${F=q\circ\varphi^{-1}}$。两块分在重合的$a$所在直线两侧，和它都只交在这条边上，所以只在这里重叠。那里的一点在$P$里对应两条$a$上比例相同的两点。它们粘在一起，所以$F$良定义（well-defined）。

:term[闭集]{id="math.topology.closed-set"}的原像是两块上的原像之并，各在那一块里是闭集，块又是闭集。由[闭集刻画连续的定理](lesson:math.topology.continuous-maps#thm-closed-preimage)，$F$连续。

除了$c$，$P'$的每一对边都是原来的一对，原样粘着。两条$c$上比例相同的两点，在$P$里是剪口上的同一点。所以$F$在粘在一起的每对点上值相同，一串点对连起来的整类上也相同。由[诱导映射的定理](lesson:math.topology.quotient-spaces#thm-induced-map)，诱导出连续的$\bar F$。

反过来，在$P_1$上令${G=q'}$，在另一块上令${G=q'\circ\varphi}$，它在剪口上良定义。照同样的理由，它诱导出连续的$\bar G$。逐点看，$\bar F$、$\bar G$互为逆映射，两个空间同胚。
:::

$P'$一般不是正多边形。把它同胚地变成正多边形、边对边按比例，这一步这里不证。例 1 用一个一次式做到了。做到以后，由[同胚搬粘法的定理](lesson:math.topology.surfaces#thm-carry-gluing)，$P'$的字表示同一个空间。

拼好后，两块的逆时针方向在拼缝上反着走，所以不翻时一块读$a$、另一块读$a^{-1}$。一块从箭尾起读写成$aX$，另一块从箭头起读写成$a^{-1}Y$，拼好的字就是$XY$。两块都读$a$时，先把一块翻过来，它的字倒过来、每个指数改号。

证明没用到两块原来连在一起。几个多边形一起粘合时，有一对边分在两块上，也能沿它拼成一块，粘出的空间不变。每拼一次，先把它变成正多边形再拼。

### 拉拉链

::anchor{id="thm-zip"}
**定理（:term[拉拉链]{id="math.topology.zipping"}，zipping）**　设一个:term[多边形表示]{id="math.topology.polygonal-presentation"}的字是$xx^{-1}Y$，$Y$不是空的。则字$Y$表示的空间与它:term[同胚]{id="math.topology.homeomorphism"}。

读的时候，$x$顺着箭头走到共有的顶点，$x^{-1}$从它出发逆着箭头走。所以两个箭头都指向这个顶点。粘在一起的是离它一样远的两点，像从这个角起拉上拉链。

:::proof
**证明思路**：把这个角对折合上，两条边缝成一道线。它从那个顶点连到两个箭尾粘成的点，除了后一点都落进内部，边界上只剩$Y$的各边。把合上的图形同胚地变成$Y$的正多边形，这一步这里不证。
:::

读法：字里挨着的$xx^{-1}$整对删掉，只要删完还剩字母，粘出的空间就不变。

挨着的$x^{-1}x$，把$x$的两个箭头一起反过来就成了$xx^{-1}$，也能拉上。$Y$不能是空的：$aa^{-1}$是球面的两边形，删了就什么也不剩。

### 正方形的 12 种粘法

开头的 12 种粘法，按配对和指数分成下表：

| 配对 | 两对的指数都相反 | 一对相同、一对相反 | 两对的指数都相同 |
| --- | --- | --- | --- |
| 相对的边配对，如$abab$ | :term[环面]{id="math.topology.torus"}（1 种） | :term[克莱因瓶]{id="math.topology.klein-bottle"}（2 种） | :term[射影平面]{id="math.topology.projective-plane"}（1 种） |
| 相邻的边配对，如$aabb$，有 2 种配法 | 球面（2 种） | 射影平面（4 种） | 克莱因瓶（2 种） |

第一行：$abab$是射影平面（[曲面与多边形粘合](lesson:math.topology.surfaces)例 1）。$aba^{-1}b$从第二个顶点起读是$ba^{-1}ba$，改名、把一对箭头反过来，就是克莱因瓶的$abab^{-1}$。

第二行的两类配法是$aabb$、$abba$。都相反时，$aa^{-1}bb^{-1}$是球面（[曲面与多边形粘合](lesson:math.topology.surfaces)例 2），$abb^{-1}a^{-1}$拉上$bb^{-1}$也成了球面。一对相同、一对相反时，拉上相反的那一对，剩下$aa$或$bb$。两对都相同的$aabb$见例 1，$abba$从第四个顶点起读就是$aabb$。

所以 12 种粘法只粘出 4 种:term[闭曲面]{id="math.topology.closed-surface"}。它们互不:term[同胚]{id="math.topology.homeomorphism"}，这是定理，这里不证。:term[可定向]{id="math.topology.orientable"}把球面、环面和射影平面、克莱因瓶分开，用到不证的那一条。同一组里的两个，以后在[欧拉示性数](lesson:math.topology.euler-characteristic)里用一个数分开，那一节也只给证明思路。

## 几何图像

![两幅正六边形并排，顶点从最下面一个起逆时针标 v₀ 到 v₅，v₀ 处有一个圆点。六条边从 v₀ 起依次标 a、b、a、c、b、c：右下边 a 的箭头从 v₀ 指向 v₁，右边 b 朝上，右上边 a 的箭头从 v₃ 指向 v₂，左上边 c 从 v₃ 指向 v₄，左边 b 朝下，左下边 c 从 v₀ 指向 v₅。a 画单箭头，b 画双箭头，c 画三重箭头。左幅在左右两条 b 之间涂了一条横带，上下沿是两条横线，中间写着莫比乌斯带；右边那条 b 上，横带的上沿处标 1、下沿处标 2，左边那条 b 上，横带的下沿处标 1、上沿处标 2；下面写着两条 b 之间的带子。右幅画了一条从 v₁ 连到 v₄ 的细线，标 d，箭头朝左上，下面写着例 2 沿 d 剪开](band.svg)

第一张图是例 2 的正六边形，从$v_0$起逆时针读，字是$aba^{-1}cbc^{-1}$。左幅两条$b$的指数相同。涂色的横条就是有一对指数相同就不:term[可定向]{id="math.topology.orientable"}那条定理里的带子，弦取成了横线。

标同一个数字的两点粘在一起：横条右端的上沿接到左端的下沿，带子扭了半圈。右幅是例 2 剪开的地方。

![三幅图从左到右排开。第一幅是一个正方形，顶点从左下角起逆时针标 P₀、P₁、P₂、P₃，左下角有一个圆点；底边 a 朝右，右边 a 朝上，上边 b 朝左，左边 b 朝下；一条对角线从右下角 P₁ 连到左上角 P₃，标 c，箭头朝左上，下面写着沿对角线剪开。第二幅上下两个三角形：上面是正方形左下的那一块，底边 a 朝右，左边 b 朝下，斜边 c 朝左上；下面是右上的那一块翻过来，上边 a 朝右，右边 b 朝下，斜边 c 朝右下，下面写着把右上的一块翻过来。第三幅是两块沿 a 拼成的平行四边形，左边 b 朝下，右边 b 朝下，上面一条斜边 c 朝左上，下面一条斜边 c 朝右下，中间一条细的横线标 a，它的左端标 P₀，左上角标 P₃，右边中间的顶点标 P₁、画着圆点，下面写着沿 a 拼回去](cut-paste.svg)

第二张图是例 1 的三步，正方形的边长表示$1$。② 里上面是左下的一块，下面是翻过来的右上一块，两块都把$a$画在中间。③ 里中间的细线是拼好的$a$，左边从下往上是$P_0$、$P_3$。从$P_1$起逆时针读，字是$cbcb^{-1}$。

## 例题

### 例 1　剪开再粘出克莱因瓶

证明字$aabb$表示的:term[闭曲面]{id="math.topology.closed-surface"}与:term[克莱因瓶]{id="math.topology.klein-bottle"}:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：克莱因瓶的字$abab^{-1}$里两个字母交错，$aabb$的两个$a$却挨着。沿对角线剪开，两个$a$分到两块上，再沿$a$拼回去，字母的排法就变了。

**推导**：正方形的顶点从左下角起逆时针记作$P_0,P_1,P_2,P_3$（第二张图），四个指数都是$1$。沿对角线$P_1P_3$剪开，剪口标$c$，箭头指向$P_3$。左下一块从$P_0$起读是$acb$。右上一块从$P_1$起读是$abc^{-1}$。

两块都读$a$，先把右上一块翻过来，它的字成了$cb^{-1}a^{-1}$。两块从$a$起读是$acb$和$a^{-1}cb^{-1}$。照:term[剪开再粘]{id="math.topology.cut-and-paste"}的读法，拼成的平行四边形从$P_1$起读，字是$cbcb^{-1}$。

以$P_0$为原点、边长为单位。平行四边形另外三个顶点是$P_1$、$P_3$和$(1,-1)$。令${\ell(x,y)=(x,\,x+y)}$，它是一次式的双射（bijection），逆映射也是一次式。它把平行四边形边对边、按比例地送成$[0,1]^2$，$P_1$送到右上角。

由[同胚搬粘法的定理](lesson:math.topology.surfaces#thm-carry-gluing)，粘出的空间不变。把$c$改名为$a$，再把正方形绕中心转半圈，从左下角起读就是克莱因瓶的$abab^{-1}$。由剪开再粘的定理，$aabb$也表示克莱因瓶。

两个字看上去不一样，粘出来却是同一种:term[曲面]{id="math.topology.surface"}。这里非翻不可：两块里的$a$指数相同，不翻，箭头对不上。

### 例 2　六边形粘出的曲面

正六边形的顶点逆时针记作$v_0$到$v_5$，按字$aba^{-1}cbc^{-1}$:term[粘合]{id="math.topology.gluing"}（第一张图）。粘出的:term[闭曲面]{id="math.topology.closed-surface"}:term[可定向]{id="math.topology.orientable"}吗？它与球面、:term[环面]{id="math.topology.torus"}、:term[射影平面]{id="math.topology.projective-plane"}、:term[克莱因瓶]{id="math.topology.klein-bottle"}里的哪一个:term[同胚]{id="math.topology.homeomorphism"}？

**为什么想到这么做**：要认出是哪一种，得把六条边减成四条，可字里没有挨着的$xx^{-1}$可拉。两条$a$箭尾对箭尾地粘，$c$从箭尾$v_3$出发。$c^{-1}$走到另一个箭尾$v_0$。沿$a$拼起来，这两点合成一个顶点，$c$和$c^{-1}$就挨上了。

**推导**：两条$b$的指数相同，由有一对指数相同就不可定向的定理，它不可定向。第一张图左幅的横条，就是其中的:term[莫比乌斯带]{id="math.topology.mobius-strip"}。

沿$v_1v_4$剪开，剪口标$d$，箭头指向$v_4$。右上一块从$v_1$起读是$ba^{-1}cd^{-1}$。左下一块从$v_4$起读是$bc^{-1}ad$。一块读$a$、一块读$a^{-1}$，不用翻。

两块从$a$起读，是$adbc^{-1}$和$a^{-1}cd^{-1}b$。照:term[剪开再粘]{id="math.topology.cut-and-paste"}的读法，拼好的字是$dbc^{-1}cd^{-1}b$。

中间挨着的$c^{-1}c$可以拉上，剩下$dbd^{-1}b$。把$d$改名为$a$，就是$aba^{-1}b$，由表后的说明，它表示克莱因瓶。这里用了剪开再粘里不证的那一步，和只给了思路的:term[拉拉链]{id="math.topology.zipping"}。

六条边的字也粘出克莱因瓶。指数说明它不可定向，剪开再粘和拉拉链认出了它是哪一种。

## 常见误区

- 「字不同，粘出来的:term[曲面]{id="math.topology.surface"}就不同。」不对：开头正方形的 12 种粘法，字各不相同，只粘出 4 种:term[闭曲面]{id="math.topology.closed-surface"}（见 12 种粘法那张表）。
- 「一对边的指数相反，曲面就:term[可定向]{id="math.topology.orientable"}。」不对：要每一对都相反。:term[克莱因瓶]{id="math.topology.klein-bottle"}$abab^{-1}$的$b$两次出现指数相反，$a$却相同，所以它不可定向。
