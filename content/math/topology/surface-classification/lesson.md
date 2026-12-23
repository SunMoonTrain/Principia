---
id: math.topology.surface-classification
title: |
  连通和与曲面分类
goal: |
  会用连通和拼出新的闭曲面，并用欧拉示性数和可定向性认出一个闭曲面是哪一种。
prerequisites: [math.topology.euler-characteristic]
minutes: 39
summary: |
  连通和使$\chi$相加再减$2$；闭曲面由可定向性和$\chi$定下。
proofPolicy: sketch
status: reviewed
---

## 这一节要回答的问题

[欧拉示性数](lesson:math.topology.euler-characteristic)一节分开了四种:term[闭曲面]{id="math.topology.closed-surface"}（closed surface）：球面、:term[射影平面]{id="math.topology.projective-plane"}（projective plane）、:term[环面]{id="math.topology.torus"}（torus）、:term[克莱因瓶]{id="math.topology.klein-bottle"}（Klein bottle）。靠的是:term[欧拉示性数]{id="math.topology.euler-characteristic"}（Euler characteristic）$\chi$和:term[可定向]{id="math.topology.orientable"}（orientable）与否。可闭曲面不止这四种。

两个环面各开一个口，沿口缝起来，又是一个闭曲面。这样接下去，闭曲面一共有多少种？一个环面接一个射影平面，和三个射影平面接在一起，是不是同一个？手里有一个闭曲面，又怎样认出它是哪一种？

## 讲解

### 连通和

两个:term[闭曲面]{id="math.topology.closed-surface"}各开一个圆形的口，沿口缝起来，就接成了一个（几何图像）。

::anchor{id="def-connected-sum"}
设$M$、$N$是闭曲面。在两者里各取一个:term[子空间]{id="math.topology.subspace"}（subspace），与闭圆盘$D^2$:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism），并且这两个同胚把开圆盘分别送成$M$、$N$的:term[开集]{id="math.topology.open-set"}（open set）。去掉这两个开集，把剩下的两部分看成互不相交（disjoint）的两块，合成一个空间：一个子集和每一块的交都是那一块的开集时，算作开集。再取从$M$这一圈边界到$N$这一圈边界的一个同胚$h$，把每个$x$和$h(x)$:term[粘合]{id="math.topology.gluing"}（gluing），得到的空间叫作$M$与$N$的:term[连通和]{id="math.topology.connected-sum"}（connected sum），记作$M\#N$。

读法：各挖去一块圆盘，沿口缝起来。$M$、$N$可以是同一个闭曲面，这时取它的两个副本。两个:term[环面]{id="math.topology.torus"}这样接起来，是有两个洞的面。

为什么挖圆盘：接缝两边像平面上沿一条线拼起来的两块，缝好的仍是闭曲面。这是定理，这里不证。

圆盘取在哪里、按哪个同胚$h$粘，粘出的:term[曲面]{id="math.topology.surface"}（surface）都同胚。把$M$、$N$换成与它们同胚的曲面，粘出的也同胚。这两条也是定理，这里不证。下面合称连通和与取法无关。

边界情况：球面挖去一块圆盘，剩下的还是一块圆盘，缝上去等于把$M$的口补上。所以$M\#S^2$与$M$同胚，这是定理，这里不证。

::anchor{id="thm-connected-sum-chi"}
**定理**　设$M$、$N$是闭曲面，则${\chi(M\#N)=\chi(M)+\chi(N)-2}$。

:::proof
**证明思路**：两者各取一个:term[三角剖分]{id="math.topology.triangulation"}（triangulation）。每个闭曲面都有，这是拉多（Tibor Radó）的定理，[欧拉示性数](lesson:math.topology.euler-characteristic#thm-rado)一节引过，不证。任取其中一个三角形面，照定义，它的三个顶点、三条边各不相同。由连通和与取法无关，可以挖去这个面，把两圈边界顶点对顶点、边对边地粘。

剩下的面里，原来和挖去的面配对的三条边成了口上的边。两个口上的边照粘法配成三对，别的边照原来的配对，就是$M\#N$的一个:term[剖分]{id="math.topology.subdivision"}（subdivision）。和原来的两个剖分比，挖去两个三角形，$F$少$2$。两圈边界粘起来，三对顶点、三对边各合成一个，$V$、$E$各少$3$。

所以$\chi$的变化是${-3+3-2=-2}$。由[$\chi$与剖分无关](lesson:math.topology.euler-characteristic#thm-chi-invariant)，这样算出的就是$M\#N$的$\chi$。
:::

读法：每接一次，两个$\chi$相加再减$2$。拿边界情况核对，${\chi(M)+2-2=\chi(M)}$。

### 亏格

::anchor{id="def-genus"}
设$g$是正整数。把$g$个:term[环面]{id="math.topology.torus"}一个接一个作:term[连通和]{id="math.topology.connected-sum"}，先作前两个，再和第三个作，以此类推，${g=1}$时就是环面本身。得到的:term[闭曲面]{id="math.topology.closed-surface"}叫作:term[亏格]{id="math.topology.genus"}（genus）为$g$的闭曲面，球面的亏格算作$0$。

读法：亏格是接上的环面的个数。为什么起名：下面的分类定理说，:term[可定向]{id="math.topology.orientable"}的闭曲面除了球面，都和这样接出来的一个:term[同胚]{id="math.topology.homeomorphism"}。一个亏格就定下是哪一个。

$k$个:term[射影平面]{id="math.topology.projective-plane"}也一样依次作连通和，${k=1}$时就是射影平面。球面、环面、射影平面的$\chi$依次是 2、0、1（[四种曲面的欧拉示性数](lesson:math.topology.euler-characteristic#thm-surface-chi)）。由连通和的定理和归纳法（mathematical induction），亏格为$g$的闭曲面${\chi=2-2g}$，${g=0}$时也对。$k$个射影平面的连通和${\chi=2-k}$。

这两种:term[曲面]{id="math.topology.surface"}分别由字（word）$a_1b_1a_1^{-1}b_1^{-1}\cdots a_gb_ga_g^{-1}b_g^{-1}$和$a_1a_1\cdots a_ka_k$表示，这是定理，这里不证。前一个每个字母两次出现的指数都相反，由[可定向性与剪开再粘](lesson:math.topology.orientability)里不证的那一条，可定向。后一个有指数相同的一对，由[有一对指数相同就不可定向的定理](lesson:math.topology.orientability#thm-same-direction)，不可定向。

$M$、$N$里有一个不可定向，$M\#N$就不可定向。设不可定向的是$M$，照定义它有一个与:term[莫比乌斯带]{id="math.topology.mobius-strip"}（Möbius strip）同胚的:term[子空间]{id="math.topology.subspace"}$A$。由连通和与取法无关，挖去的圆盘可以取在$A$外面，这样的圆盘取得到，这里不细说。$A$不碰挖去的圆盘，也就不碰接缝，在$M\#N$里还是一条莫比乌斯带，细节这里不写。

以后:term[高斯-博内定理]{id="math.differential-geometry.gauss-bonnet-theorem"}（Gauss–Bonnet theorem）会说，亏格为$g$的光滑闭曲面，:term[总曲率]{id="math.differential-geometry.total-curvature"}（total curvature）是$4\pi(1-g)$。每多一个洞，总曲率就少$4\pi$，[不管它怎样弯](lesson:math.differential-geometry.gauss-bonnet#thm-gauss-bonnet)。

### 曲面分类定理

::anchor{id="thm-classification"}
**定理（:term[曲面分类定理]{id="math.topology.classification-theorem"}，classification theorem of surfaces）**　每个:term[闭曲面]{id="math.topology.closed-surface"}都恰好与下面的一个:term[同胚]{id="math.topology.homeomorphism"}：球面；:term[亏格]{id="math.topology.genus"}为$g$的闭曲面（${g\ge1}$）；$k$个:term[射影平面]{id="math.topology.projective-plane"}的:term[连通和]{id="math.topology.connected-sum"}（${k\ge1}$）。两个闭曲面同胚，当且仅当它们的:term[可定向]{id="math.topology.orientable"}性相同、:term[欧拉示性数]{id="math.topology.euler-characteristic"}相同。

读法：闭曲面只由两件事定下来，可不可定向，$\chi$是多少。

:::proof
**证明思路**：先取一个:term[三角剖分]{id="math.topology.triangulation"}，这是[拉多的定理](lesson:math.topology.euler-characteristic#thm-rado)，这里不证。闭曲面:term[连通]{id="math.topology.connected"}（connected），在顶点附近又像圆盘。所以没拼上的三角形里，总有一个和拼好的那块共一对边，沿它拼上，这一步这里不细说。几块之间怎样拼，[剪开再粘的定理](lesson:math.topology.orientability#thm-cut-paste)后面的一段讲过，拼完是一个:term[多边形表示]{id="math.topology.polygonal-presentation"}（polygonal presentation）。

再用:term[拉拉链]{id="math.topology.zipping"}（zipping）和:term[剪开再粘]{id="math.topology.cut-and-paste"}（cut and paste）把字改成$aa^{-1}$或上面两种字之一，步子这里不写。拉拉链只有证明思路。剪开再粘以后要把多边形同胚地变成正多边形，这一步[可定向性与剪开再粘](lesson:math.topology.orientability)没有证，这里也不证。

后一半：同胚的闭曲面，可定向性相同，因为可定向是:term[拓扑性质]{id="math.topology.topological-property"}（topological property）。由$\chi$与:term[剖分]{id="math.topology.subdivision"}无关，$\chi$也相同，见[闭曲面的欧拉示性数](lesson:math.topology.euler-characteristic#def-surface-chi)后面的一段。反过来，三类:term[曲面]{id="math.topology.surface"}的这两样两两不全相同：

- 球面：可定向，${\chi=2}$
- 亏格为$g$的闭曲面：可定向，${\chi=2-2g}$
- $k$个射影平面的连通和：不可定向，${\chi=2-k}$

所以两样都相同的两个闭曲面，同胚于其中同一个，彼此同胚。
:::

后一半也靠几条没证全的。$\chi$与剖分无关、连通和的$\chi$公式，都只有证明思路。下面几条是定理，这里不证：

- 每个闭曲面都有三角剖分（拉多）
- 连通和粘出的是闭曲面，并且与取法无关
- 两种字表示这两种曲面
- 每个字母两次出现的指数都相反就可定向，亏格为$g$的闭曲面可定向靠它

所以分类定理在这里只有证明思路。

## 几何图像

![上下两行。上面一行是两个并排的环面，画成甜甜圈的样子：一个横放的椭圆，中间一道向下弯的弧和一道向上弯的短弧画出中间的洞。左边环面的右侧、右边环面的左侧，各有一个强调色的小椭圆，是挖去的圆盘。两个小椭圆之间有两个相对的箭头，上面写着缝起来；两个环面下面各写着环面挖去一块圆盘。中间一个朝下的箭头。下面一行是一个有两个洞的面：两个椭圆形的部分在中间由一段较细的颈连起来，左右各有一个洞，颈上画着一个强调色的竖着的小椭圆，右边写着接缝。最下面写着亏格为 2 的闭曲面，χ = 0 + 0 − 2 = −2](connected-sum.svg)

上面两个:term[环面]{id="math.topology.torus"}各挖去一块圆盘，强调色的圈是挖出的口。沿两个口缝起来，得到下面:term[亏格]{id="math.topology.genus"}为 2 的:term[闭曲面]{id="math.topology.closed-surface"}，两个口合成了中间那一圈接缝。由:term[连通和]{id="math.topology.connected-sum"}的定理，它的$\chi$是${0+0-2=-2}$。

## 例题

### 例 1　环面接上射影平面

:term[环面]{id="math.topology.torus"}与:term[射影平面]{id="math.topology.projective-plane"}的:term[连通和]{id="math.topology.connected-sum"}，与:term[曲面分类定理]{id="math.topology.classification-theorem"}里的哪一个:term[同胚]{id="math.topology.homeomorphism"}？

**为什么想到这么做**：分类定理说，只要算出两样：$\chi$是多少，是不是:term[可定向]{id="math.topology.orientable"}。

**推导**：由连通和的定理，${\chi=0+1-2=-1}$。

射影平面不可定向。由讲解里的「$M$、$N$里有一个不可定向，$M\#N$就不可定向」，这个连通和也不可定向。

不可定向、${\chi=-1}$，由${2-k=-1}$得${k=3}$。所以它与 3 个射影平面的连通和同胚。

开头的第二个问题有了回答：环面接射影平面，和三个射影平面接在一起，是同一个:term[曲面]{id="math.topology.surface"}。这是戴克（Walther von Dyck）1888 年指出的。

### 例 2　八边形粘出的曲面

正八边形的顶点逆时针记作$v_0$到$v_7$。第$i$条边从$v_i$连到下一个顶点。按字$abcda^{-1}b^{-1}d^{-1}c^{-1}$:term[粘合]{id="math.topology.gluing"}，粘出的:term[闭曲面]{id="math.topology.closed-surface"}与:term[曲面分类定理]{id="math.topology.classification-theorem"}里的哪一个:term[同胚]{id="math.topology.homeomorphism"}？

**为什么想到这么做**：用:term[剪开再粘]{id="math.topology.cut-and-paste"}一步步改字，要试好几步。分类定理只要两样：$\chi$是多少，是不是:term[可定向]{id="math.topology.orientable"}。:term[多边形表示]{id="math.topology.polygonal-presentation"}是只有一个面的:term[剖分]{id="math.topology.subdivision"}，$\chi$只要数八个顶点粘成几个点。

**推导**：一对边粘合时，箭尾粘箭尾，箭头粘箭头。四对边粘在一起的顶点是：

- $a$：$v_0,v_5$粘在一起，$v_1,v_4$粘在一起
- $b$：$v_1,v_6$粘在一起，$v_2,v_5$粘在一起
- $c$：$v_2,v_0$粘在一起，$v_3,v_7$粘在一起
- $d$：$v_3,v_7$粘在一起，$v_4,v_6$粘在一起

所以顶点粘成三个点：${\{v_0,v_2,v_5\}}$、${\{v_1,v_4,v_6\}}$、${\{v_3,v_7\}}$。一个面、四条边，${\chi=3-4+1=0}$。

每个字母两次出现的指数都相反，由[可定向性与剪开再粘](lesson:math.topology.orientability)里不证的那一条，它可定向。由分类定理，可定向、${\chi=0}$的，是${2-2g=0}$即${g=1}$的:term[环面]{id="math.topology.torus"}。

八条边、四对指数都相反，粘出的却只是环面。:term[亏格]{id="math.topology.genus"}为 2 的那个字也是八条边，所以边数定不下是哪一个，要看顶点粘成几个点。这里用了不证的那一条和只有思路的分类定理。

## 常见误区

- 「两个:term[闭曲面]{id="math.topology.closed-surface"}作:term[连通和]{id="math.topology.connected-sum"}，:term[欧拉示性数]{id="math.topology.euler-characteristic"}是两个相加。」不对：还要减$2$，挖去的两块圆盘各带走一个面。球面与球面的连通和还是球面，$\chi$是$2$，不是$4$。
- 「不:term[可定向]{id="math.topology.orientable"}的闭曲面，欧拉示性数都是奇数。」不对：:term[克莱因瓶]{id="math.topology.klein-bottle"}不可定向，$\chi$是偶数。$k$个:term[射影平面]{id="math.topology.projective-plane"}的连通和，$\chi$是${2-k}$，奇数、偶数都有。
