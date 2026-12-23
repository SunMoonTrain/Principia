---
id: math.topology.euler-characteristic
title: |
  欧拉示性数
goal: |
  会由剖分算出曲面的欧拉示性数，并用它和可定向性区分球面、环面、射影平面和克莱因瓶。
prerequisites: [math.topology.orientability]
minutes: 60
summary: |
  闭曲面的$V-E+F$与剖分无关，它和可定向性分开了四种曲面。
status: reviewed
proofPolicy: sketch
---

## 这一节要回答的问题

立方体有 8 个顶点、12 条棱、6 个面，${8-12+6=2}$。正四面体是${4-6+4=2}$，换成别的凸多面体（convex polyhedron），算出来总是$2$。可一个相框形状的多面体，面都是凸多边形，算出来却不是$2$。这个数到底在数什么？

[可定向性与剪开再粘](lesson:math.topology.orientability)还留下一个问题。正方形的 12 种粘法只粘出 4 种:term[闭曲面]{id="math.topology.closed-surface"}（closed surface），它们真的互不:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）吗？

## 讲解

### 多面体的欧拉公式

中学里说，多面体每个面所在的平面都让整个多面体落在同一侧，就叫凸多面体。立方体、正四面体都是，开头的相框不是。

::anchor{id="thm-euler-polyhedron"}
**定理（欧拉多面体公式，Euler's polyhedron formula）**　设凸多面体有$V$个顶点、$E$条棱、$F$个面，则${V-E+F=2}$。

:::proof
**证明**：把多面体稍微斜着放，使任两个顶点高低不同。这总做得到：高度取成${h(x)=c_1x_1+c_2x_2+c_3x_3}$，两个顶点等高，只在$c$和它们的差垂直时发生。这样的$c$落在有限个过原点的平面上，避开就行。

一条棱从高的一端看是向下的。把每条棱记在高的一端，每个面记在它最高的顶点上。记$v$处向下的棱有$d(v)$条。记在$v$上的面有$t(v)$个，于是

$$
V-E+F=\sum_{v}\bigl(1-d(v)+t(v)\bigr),
$$

右边对所有顶点求和。

下面用到两条立体几何的事实，这里不证。第一，一个面落在它在每个顶点处的那个角里。第二，$v$处的棱绕$v$排成一圈，相邻两条夹着一个面。除了最高、最低的两个顶点，向下、向上的棱都有，向下的挨着排成一段。

由第一条，面在$v$处的两条边都向下时，整个面除了$v$都更低，它就记在$v$上。反过来，记在$v$上的面，这两条边都向下。

设$v$处有$k$条棱。最低的顶点没有向下的棱，也没有记在它上面的面，贡献$1$。最高的顶点$k$条棱、$k$个面都记在它上面，贡献${1-k+k=1}$。其余的顶点向下的$d$条挨着，夹在中间的面有${d-1}$个，贡献${1-d+(d-1)=0}$。

加起来是$2$。
:::

读法：凸多面体不论有多少个面，顶点数减棱数加面数总是$2$。

欧拉（Leonhard Euler）1750 年在给哥德巴赫（Christian Goldbach）的信里写下了这个关系。

例 1 的相框上下两面切成了梯形，面都是凸多边形，第一条事实照样成立。毛病出在第二条事实的后一半，那里要用多面体是凸的。照证明斜放相框，会有顶点向下的棱分成两段，夹在中间的面只有${d-2}$个，贡献是$-1$。

### 剖分与欧拉示性数

凸多面体的表面与球面:term[同胚]{id="math.topology.homeomorphism"}（下面会说），相框的表面却与:term[环面]{id="math.topology.torus"}（torus）同胚（例 1）。也许$V-E+F$数的是表面是哪一种:term[闭曲面]{id="math.topology.closed-surface"}。

::anchor{id="def-subdivision"}
设$X$是闭曲面。取平面上有限块互不相交（disjoint）的多边形，每块是凸多边形，或者是一个平移过的闭圆盘，圆周照[曲面与多边形粘合](lesson:math.topology.surfaces#def-polygonal-presentation)那样分成两段弧。把所有的边两两配对，照:term[多边形表示]{id="math.topology.polygonal-presentation"}（polygonal presentation）那样标字母、画箭头、:term[粘合]{id="math.topology.gluing"}（gluing），粘出的空间与$X$同胚时，这套粘法叫作$X$的一个:term[剖分]{id="math.topology.subdivision"}（subdivision）。粘好以后，顶点粘成的点、一对对的边、一块块多边形，分别叫作它的顶点、边、面。

读法：剖分把闭曲面切成有限块多边形，再记下怎样拼回去。

为什么这样定义：块都是多边形，点、边、块才数得清。要是允许环面整块当一个面，算出来是$1$，和下面由字算出的数对不上。

::anchor{id="def-triangulation"}
每块都是三角形的剖分，如果每个三角形的三个顶点粘成三个不同的点，任两个不同的三角形粘好以后至多共一条边或一个顶点，就叫作:term[三角剖分]{id="math.topology.triangulation"}（triangulation）。

读法：三角形不和自己粘，两个三角形也不在几处粘在一起。

为什么多这两条：两个不同的三角形顶点不会全同，剖分只记顶点就写得下来。反例：环面的正方形沿对角线切成两个三角形，四个角粘成一点，它是剖分，不是三角剖分。

::anchor{id="def-euler-characteristic"}
设一个剖分有$V$个顶点、$E$条边、$F$个面，${\chi=V-E+F}$叫作这个剖分的:term[欧拉示性数]{id="math.topology.euler-characteristic"}（Euler characteristic）。

读法：点数减边数加块数。

为什么取这个组合：在下面的两种加细（refinement）下都不变的${\alpha V+\beta E+\gamma F}$，只有${V-E+F}$的倍数。边界情况：多边形表示是只有一个面的剖分，${\chi=V-E+1}$。

::anchor{id="thm-chi-invariant"}
**定理**　同一个闭曲面的任两个剖分，欧拉示性数相同。

:::proof
**证明思路**：有两种加细。一种把一对边各从中点分成两段，$V$、$E$各多$1$。另一种在一个面里连一条线段，两端是这个面的顶点，其余的点都在面的内部。它把面切成两块，切口两侧配成新的一对边，$E$、$F$各多$1$。

两种都不改变$\chi$。分出的块不一定是定义里的形状，比如三角形的一条边上多了一个顶点。把每块同胚地变成凸多边形或两段弧的圆盘，边对边按比例，由[同胚搬粘法的定理](lesson:math.topology.surfaces#thm-carry-gluing)，粘出的空间不变。

两个剖分的边叠画在一起，再补几刀，就得到一个新剖分，两边各经加细都到得了它。这一步只给思路，难的是下面三处，都不证。

一是两套边可以交无穷多次，要先把一套稍稍挪开。二是叠出的块不一定是圆盘，一个剖分的边整个落在另一个的一个面里时，叠出的是圆环，要再切几刀。三是切完的每块确实是圆盘，另一个剖分的边也能拉直成线段。这一处要用若尔当曲线定理（Jordan curve theorem）一类的结论。
:::

读法：$\chi$只看闭曲面，不看怎样切。

::anchor{id="thm-rado"}
**定理（拉多定理，Radó's theorem）**　每个闭曲面都有三角剖分。

读法：闭曲面总切得成有限块三角形。这是定理，拉多（Tibor Radó）1925 年证明，这里不证。

::anchor{id="def-surface-chi"}
设$X$是闭曲面。$X$的任一个剖分的欧拉示性数，叫作$X$的欧拉示性数，记作$\chi(X)$。

读法：闭曲面的$\chi$，就是随便切一种、数出来的$V-E+F$。

为什么定得下来：由拉多定理剖分总有，由$\chi$与剖分无关，取哪一个都一样。边界情况：由字给出的闭曲面用不着拉多定理，多边形表示本身就是剖分。

$X$的剖分粘出的空间与$X$同胚，也就与同胚于它的闭曲面同胚。所以同胚的闭曲面$\chi$相同。

凸多面体的表面与球面$S^2$同胚。取内部一点作原点，把表面上的$x$送到$\frac{x}{|x|}$，原点不在表面上，这个映射连续。每条从原点出发的射线恰好穿过表面一次，这是立体几何的事实，所以它是双射（bijection）。表面有界、是:term[闭集]{id="math.topology.closed-set"}（closed set），由:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}（Heine–Borel theorem）:term[紧致]{id="math.topology.compact"}（compact）。

$S^2$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space），由[紧致空间到豪斯多夫空间的定理](lesson:math.topology.quotient-topology#thm-compact-hausdorff)，这个连续的双射是同胚。

凸多面体的每条棱恰在两个面上。把各个面用平移、旋转挪到平面上，都是凸多边形。照共用的棱把边配对，箭头照这条棱的同一个方向画，再粘合。由第二条事实的前一半，绕一个顶点的各个面一个挨一个共棱，它们在这一点的角正好粘成一点。

再由[诱导出同胚的定理](lesson:math.topology.quotient-topology#thm-gluing-homeomorphism)，粘出的空间与表面同胚，细节这里不写。所以凸多面体的顶点、棱、面组成球面的一个剖分。欧拉多面体公式是$\chi$与剖分无关的一个特例。

不凸的多面体，表面是闭曲面时，只要下面三条成立，同样的粘法也给出表面的一个剖分：

- 各面都是凸多边形
- 每条棱恰在两个面上
- 绕每个顶点的各个面一个挨一个共棱，接成一圈

### 四种曲面

照[曲面与多边形粘合](lesson:math.topology.surfaces)里的字，四种:term[曲面]{id="math.topology.surface"}（surface）各有一个只有一个面的:term[剖分]{id="math.topology.subdivision"}：

| 曲面 | 字 | $V$ | $E$ | $F$ | $\chi$ |
| --- | --- | --- | --- | --- | --- |
| 球面 | $aa^{-1}$ | 2 | 1 | 1 | 2 |
| :term[射影平面]{id="math.topology.projective-plane"}（projective plane） | $aa$ | 1 | 1 | 1 | 1 |
| :term[环面]{id="math.topology.torus"} | $aba^{-1}b^{-1}$ | 1 | 2 | 1 | 0 |
| :term[克莱因瓶]{id="math.topology.klein-bottle"}（Klein bottle） | $abab^{-1}$ | 1 | 2 | 1 | 0 |

球面$aa^{-1}$的两个箭头指向同一端，两个端点各成一点。另外三种的顶点都粘成一点，环面的见[商拓扑与粘合](lesson:math.topology.quotient-topology)例 1。

::anchor{id="thm-surface-chi"}
**定理**　球面、射影平面、环面、克莱因瓶的:term[欧拉示性数]{id="math.topology.euler-characteristic"}依次是$2$、$1$、$0$、$0$。

:::proof
**证明思路**：上表每一行都是这个曲面的一个剖分，最后一列就是数出的$\chi$。由$\chi$与剖分无关，别的剖分数出的也一样。
:::

读法：不论怎样切，这四种曲面数出来就是这四个数。

[可定向性与剪开再粘](lesson:math.topology.orientability)说，正方形的 12 种粘法只粘出这四种:term[闭曲面]{id="math.topology.closed-surface"}。它们互不:term[同胚]{id="math.topology.homeomorphism"}是定理，那里不证。球面、射影平面的$\chi$与别的都不同，由$\chi$与剖分无关，它们与别的都不同胚。

环面和克莱因瓶的$\chi$都是$0$，要靠:term[可定向]{id="math.topology.orientable"}（orientable）分开。可定向是:term[拓扑性质]{id="math.topology.topological-property"}（topological property），克莱因瓶不可定向，环面可定向。这里用了两条没证全的定理：$\chi$与剖分无关只有思路，环面可定向是那一节不证的那一条。所以四种互不同胚，到这里也只有证明思路。

以后:term[高斯-博内定理]{id="math.differential-geometry.gauss-bonnet-theorem"}（Gauss–Bonnet theorem）会说，$\chi$还管着光滑的闭曲面[整体弯了多少](lesson:math.differential-geometry.gauss-bonnet#thm-gauss-bonnet)。闭曲面除了这四种还有哪些，怎样用$\chi$和可定向性认出来，见[连通和与曲面分类](lesson:math.topology.surface-classification)。

## 几何图像

![两个透明的线框多面体并排，前后的棱都画出来，每个顶点有一个圆点。左边是立方体，下面写着 V = 8，E = 12，F = 6，再下面写着 8 − 12 + 6 = 2。右边是相框形的多面体：外圈是正方形，中间挖去一个小正方形，有一定厚度，上下两层各有外圈 4 条、内圈 4 条棱，各有 4 条强调色的线段把外圈的角连到内圈的角，上下两层之间有 8 条竖直的棱；下面写着 V = 16，E = 32，F = 16，再下面写着 16 − 32 + 16 = 0](polyhedra.svg)

左边是立方体，右边是例 1 的相框，都画成透明的线框，看得见和看不见的棱都画了出来。相框上下两面各被四条强调色的线段切成四个梯形。两边各数一遍顶点、棱、面，和下面写的数对一对。

## 例题

### 例 1　相框形的多面体

一个相框形状的多面体：外圈是边长 4 的正方形，中间挖去边长 2 的正方形，中心对齐，厚 1。上下两面各沿连接内外角的四条线段分成四个梯形，外侧、内侧各是四个长方形。数出顶点、棱、面，算$V-E+F$，并说明它的表面与:term[环面]{id="math.topology.torus"}:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：分层数最不容易漏。认表面时，相框是一圈方框，处处的截面都是长方形。

**推导**：上下两层各有外角 4 个、内角 4 个，${V=16}$。每层有外圈 4 条、内圈 4 条、连接内外角的 4 条棱，两层共 24 条，再加 8 条竖着的棱，${E=32}$。面是上下各 4 个梯形，外侧、内侧各 4 个长方形，${F=16}$。所以${V-E+F=0}$。

各面都是凸多边形，为什么要切见例 2。讲解里给不凸的多面体列的另两条也成立，所以这些面组成表面的一个:term[剖分]{id="math.topology.subdivision"}。

相框取成${1\le\|(x,y)\|_\infty\le2}$、${0\le z\le1}$的部分，$\|\cdot\|_\infty$照[曲面与多边形粘合](lesson:math.topology.surfaces)例 1。记长方形$[1,2]\times[0,1]$的边界为$C$，令

$$
\Phi(x,y,z)=\Bigl(\frac{(x,y)}{|(x,y)|},\ \bigl(\|(x,y)\|_\infty,\ z\bigr)\Bigr).
$$

表面上的点，正是$(\|(x,y)\|_\infty,z)$落在$C$上的那些。所以$\Phi$把表面映满${S^1\times C}$，给定方向和$C$上的一点，原来的点就定了，它是双射。

$\Phi$的各分量连续，它就连续（[积拓扑](lesson:math.topology.product-topology#thm-product-maps)）。${S^1\times C}$在$\R^4$里，是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}。照讲解里凸多面体那一段的论证，表面:term[紧致]{id="math.topology.compact"}，由同一条[定理](lesson:math.topology.quotient-topology#thm-compact-hausdorff)，$\Phi$是同胚。

把$C$平移、放大成$[-1,1]^2$的边界，再照那里的例 1 沿半径拉到圆周上，它就与$S^1$同胚。所以表面与${S^1\times S^1}$同胚，就是环面。

相框的表面是环面，算出的就不是$2$。由$\chi$与剖分无关，这个$0$就是环面的$\chi$，和环面的字算出的一样。开头的问题有了回答。

### 例 2　顶上叠一块的立方体

棱长 2 的立方体顶面正中，叠上一个棱长 1 的立方体，两块连成一个实心体，像两层的方蛋糕。大立方体的顶面露在外面的部分是一个方环。

把方环当成一个面，数出顶点、棱、面，算$V-E+F$。结果为什么不是$2$？怎样数才对？

**为什么想到这么做**：它不凸，欧拉多面体公式的证明管不到它。可它的表面也与球面:term[同胚]{id="math.topology.homeomorphism"}：照讲解里凸多面体那一段，取大立方体的中心作原点就行。每条射线也恰好穿过表面一次，这里不细说。所以数对了，就该是$2$。

**推导**：顶点是两个立方体各 8 个，${V=16}$。棱也是各 12 条，小立方体底面的四条边是方环的内圈，${E=24}$。面是大立方体的底面、四个侧面和方环，加上小立方体的四个侧面和顶面，${F=11}$。所以${V-E+F=3}$。

毛病出在方环上：它中间有洞，不是多边形，这样数的不是:term[剖分]{id="math.topology.subdivision"}，$\chi$与剖分无关就管不到它。沿连接内外角的四条线段，把方环切成四个梯形。棱多了 4 条，面多了 3 个，${V-E+F=16-28+14=2}$。

切成梯形以后，讲解里给不凸的多面体列的三条都成立，各面组成表面的一个剖分。数出的就是球面的$\chi$。例 1 的相框要是不切，上下两个方环各多出 1，算出的$2$只是凑巧，表面仍是:term[环面]{id="math.topology.torus"}。

## 常见误区

- 「两个:term[闭曲面]{id="math.topology.closed-surface"}的:term[欧拉示性数]{id="math.topology.euler-characteristic"}相同，它们就:term[同胚]{id="math.topology.homeomorphism"}。」不对：:term[环面]{id="math.topology.torus"}和:term[克莱因瓶]{id="math.topology.klein-bottle"}的$\chi$相同，一个:term[可定向]{id="math.topology.orientable"}，一个不可定向。
