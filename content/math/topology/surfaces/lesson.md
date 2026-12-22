---
id: math.topology.surfaces
title: |
  曲面与多边形粘合
goal: |
  会用多边形各边的粘合方式描述球面、环面、射影平面和克莱因瓶。
prerequisites: [math.topology.quotient-topology, math.topology.connectedness]
minutes: 59
summary: |
  多边形的边两两配对、照箭头粘合，粘出来的都是闭曲面。
proofPolicy: sketch
status: reviewed
---

## 这一节要回答的问题

[商拓扑与粘合](lesson:math.topology.quotient-topology)把正方形的左右、上下各粘成一对，得到:term[环面]{id="math.topology.torus"}（torus）。换一种粘法：把正方形边上的每一点，和它关于中心对称的那一点粘在一起。粘出来的东西，每一点附近还像一小块平面吗？它是哪一种:term[曲面]{id="math.topology.surface"}（surface）？

## 讲解

### 曲面

[商拓扑与粘合](lesson:math.topology.quotient-topology)把正方形粘成了:term[环面]{id="math.topology.torus"}。粘好以后接缝看不出来了。环面上每一点附近，连四个角粘成的那一点，都像平面上的一小块圆盘。把这一条写成要求，再补两条，就是下面的定义。

::anchor{id="def-surface"}
设$X$是非空的:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space）。如果$X$的每一点都在某个:term[开集]{id="math.topology.open-set"}（open set）$U$里，$U$作为:term[子空间]{id="math.topology.subspace"}（subspace）与开圆盘${B=\{z\in\R^2:|z|<1\}}$:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism），就说$X$是:term[曲面]{id="math.topology.surface"}。:term[紧致]{id="math.topology.compact"}（compact）、:term[连通]{id="math.topology.connected"}（connected）的曲面叫作:term[闭曲面]{id="math.topology.closed-surface"}（closed surface）。

读法：曲面处处像平面的一小块，任意两点又隔得开。闭曲面还要整个有限、连成一片。

为什么这样定义：每一点附近都像开圆盘，是曲面这个名字本来要的，可只有这一条还不够。把[豪斯多夫空间](lesson:math.topology.hausdorff)例 2 的直线换成平面、原点换成两个，每一点附近仍像开圆盘，两个原点却隔不开。所以豪斯多夫要另外写上。要求非空，是不让空集照字面也算闭曲面。

「闭」不是:term[闭集]{id="math.topology.closed-set"}（closed set）的闭，:term[拓扑空间]{id="math.topology.topological-space"}（topological space）在自己里面总是闭集。紧致说的是整个有限，连通说的是连成一片。

边界情况：平面$\R^2$和开圆盘$B$不紧致，是曲面而不是闭曲面。两个不相交的球面合起来紧致，却不连通。圆柱面$S^1\times[0,1]$和:term[莫比乌斯带]{id="math.topology.mobius-strip"}（Möbius strip）带着边，不是曲面。边上的点不在与开圆盘同胚的开集里，这是定理，这里不证。

### 多边形表示

几何图像里最左边的正方形是:term[环面]{id="math.topology.torus"}：上下两条边标$a$，左右两条标$b$，每条边画一个箭头。从左下角起逆时针走一圈，箭头和走的方向相同就记字母本身，相反就在右上角加$-1$。上边的箭头朝右，走上边却朝左，记成$a^{-1}$。从底边起，四条边连起来是$aba^{-1}b^{-1}$。

::anchor{id="def-polygonal-presentation"}
设$n$是正整数，取一个$2n$边形：${n\ge2}$时是正$2n$边形，${n=1}$时是闭圆盘${D^2=\{z\in\R^2:|z|\le1\}}$，圆周被$(1,0)$、$(-1,0)$分成的上下两段弧算两条边。把边两两配成$n$对，每对标同一个字母、不同的对标不同的字母，每条边画一个箭头，再把每对边照箭头:term[粘合]{id="math.topology.gluing"}（gluing）：两条边都从箭尾到箭头按长度的比例对应，比例相同的两点粘在一起。这样的一套配对和箭头叫作一个:term[多边形表示]{id="math.topology.polygonal-presentation"}（polygonal presentation）。从一个顶点起逆时针读一圈，箭头与读的方向相同的边记字母本身，相反的记成右上角加$-1$，得到的一串字母叫作它的字（word），也说粘出来的空间由这个字表示。

读法：字母说哪两条边粘，右上角的指数说两个箭头怎样对上。

为什么这样定义：:term[闭曲面]{id="math.topology.closed-surface"}不好直接画，就先画一块多边形，再交代边怎样粘。字把这张图压成一行，从另一个顶点起读，只差一个轮换。顶点也跟着粘：一对边粘合时，箭尾粘箭尾，箭头粘箭头。环面的四个顶点就粘成了一点（[商拓扑与粘合](lesson:math.topology.quotient-topology)例 1）。

反例：每个字母要恰好标两条边。正方形只配左右两条、上下两条不配，粘出来是圆柱面，带着两圈边，不是:term[曲面]{id="math.topology.surface"}。

::anchor{id="thm-polygon-surface"}
**定理**　每个多边形表示粘出来的空间都是闭曲面。

:::proof
**证明思路**：记多边形为$P$，$q$是:term[自然映射]{id="math.topology.natural-map"}（natural map），粘出来的空间为${S=q(P)}$。$P$有界、是:term[闭集]{id="math.topology.closed-set"}，由:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}（Heine–Borel theorem）:term[紧致]{id="math.topology.compact"}，所以$S$紧致（[连续像紧致](lesson:math.topology.compactness#thm-compact-image)）。

从中心出发的线段是区间的连续像，:term[连通]{id="math.topology.connected"}。$P$若有:term[分离]{id="math.topology.separation"}（separation），由[连通集落在分离一边的定理](lesson:math.topology.connectedness#thm-connected-one-side)，线段都在含中心的那一边，另一边就空了。所以$P$连通，$S$也连通（[连续像连通](lesson:math.topology.connectedness#thm-connected-image)）。

内部的点取一个不碰边的开圆盘$U$，$U$里每一点自成一类。其中的:term[开集]{id="math.topology.open-set"}$V$满足${q^{-1}(q(V))=V}$，所以像$q(V)$是开集。于是$q$限制在$U$上，是到开集$q(U)$的:term[同胚]{id="math.topology.homeomorphism"}。这一步是完整的。

边上的点：设$x$在一条边上、不是顶点，和它粘在一起的是配对那条边上的$x'$。以两点为中心各取一个小开圆盘，半径相同，小到碰不到别的边、两个圆盘也不相交，和$P$交出两个半圆盘$H$、$H'$。两条边一样长、按比例粘，所以$H$、$H'$的直径上的点恰好两两粘在一起，其余各点自成一类。${W=H\cup H'}$是$P$的开集，又由整类组成，所以$q(W)$是开集。

把$H$平移、旋转到$\R^2$的上半边，直径落在横轴上。再把$H'$平移、旋转，需要时翻折，放到下半边，使粘在一起的两点落到同一处。这样得到$W$到一个开圆盘的映射$\varphi$。它在$H$、$H'$上各连续，值相同的只有粘在一起的点对，所以诱导出$q(W)$到这个开圆盘的双射。

$q(W)$是开集，所以它的开集正是这样的像：$W$里由整类组成的开集，在$q$下的像。开圆盘里的开集，在$\varphi$下的原像是$W$里由整类组成的开集，所以这个双射连续。

反过来，$W$里由整类组成的开集送过去，在上下两半各是开集。横轴上的点在上下两半各有半个小圆盘，合起来是整个小圆盘。所以这个双射把开集送成开集，是同胚。边是弧（${n=1}$）时道理一样。

下面两步只说思路。顶点：每个角夹着两条边的端点。每个端点又和配对那条边的端点粘在一起，那个端点属于另一个角，或者同一个角。从一个角出发顺着粘合走，每个角恰好有两条路，所以会回到出发的角，围成一圈。

一个顶点类正是这样走得到的那些角，所以恰是一圈。把这些角的张角按比例缩放，使合起来正好一整圈，就拼成一个圆盘。

豪斯多夫：$S$的两个不同点各取上面这样的小圆盘，取得够小就不相交。
:::

读法：边不论怎样两两配对、箭头怎样画，粘出来的都是闭曲面。

::anchor{id="thm-carry-gluing"}
**定理**　设${\varphi:X\to Y}$是同胚，${\sim}$、${\approx}$分别是$X$、$Y$上的等价关系（equivalence relation），${x\sim x'}$当且仅当${\varphi(x)\approx\varphi(x')}$。则$X/{\sim}$与$Y/{\approx}$同胚。

:::proof
**证明**：$X$的自然映射记作$q$。$Y$的自然映射记作$r$，$r\circ\varphi$是两个:term[连续映射]{id="math.topology.continuous-map"}（continuous map）的复合，连续。${x\sim x'}$时，由题设${\varphi(x)\approx\varphi(x')}$，$r\circ\varphi$在这两点的值相同。由[诱导映射的定理](lesson:math.topology.quotient-spaces#thm-induced-map)，它诱导出连续的${\psi([x])=[\varphi(x)]}$。

反过来用题设的另一半：${y\approx y'}$时${\varphi^{-1}(y)\sim\varphi^{-1}(y')}$。所以$q\circ\varphi^{-1}$诱导出连续的${\eta([y])=[\varphi^{-1}(y)]}$。$\psi$、$\eta$互为逆映射，所以$\psi$是同胚。
:::

读法：同胚原样搬过去的粘法，粘出同胚的空间。所以下面几种改写不改变粘出的空间：

- 字轮换：从另一个顶点起读，多边形转一个角度。
- 字母改名，或一对边的箭头一起反过来，即这个字母的两个指数一起改号。
- 整个字倒过来、每个指数改号：多边形沿对称轴翻过来。

### 几种曲面

字$aba^{-1}b^{-1}$表示:term[环面]{id="math.topology.torus"}（[商拓扑与粘合](lesson:math.topology.quotient-topology)例 1）。两边形$aa^{-1}$的两段弧，箭头都从$(1,0)$指向$(-1,0)$。粘在一起的是$(x,y)$和$(x,-y)$，像拉上圆形钱包的拉链。

::anchor{id="thm-sphere-word"}
**定理**　字$aa^{-1}$表示的空间与球面${S^2=\{w\in\R^3:|w|=1\}}$:term[同胚]{id="math.topology.homeomorphism"}。

:::proof
**证明**：圆周上每个$(x,y)$和$(x,-y)$是一类，其余各点自成一类（[查粘合各类的定理](lesson:math.topology.quotient-topology#thm-gluing-classes)）。记${\rho(x)=\sqrt{1-x^2}}$，在${|x|<1}$处令

$$
h(x,y)=\Bigl(x,\ \rho(x)\cos\frac{\pi y}{\rho(x)},\ \rho(x)\sin\frac{\pi y}{\rho(x)}\Bigr),
$$

再令${h(\pm1,0)=(\pm1,0,0)}$。

$h$的后两个分量组成的点在半径为$\rho(x)$的圆周上。所以${|h|^2=x^2+\rho(x)^2=1}$，$h$落在$S^2$上。

固定${|x|<1}$。$y$在这条竖弦上走一遍，角$\frac{\pi y}{\rho(x)}$就走遍$[-\pi,\pi]$，正好一圈。两端都送到$(x,-\rho(x),0)$，中间一对一，所以$h$映满$S^2$，并且值相同当且仅当两点同属一类。

${|x|<1}$处${\rho(x)>0}$，$h$由连续函数相乘、相除、复合得到，连续。在$(\pm1,0)$附近，${|h(x,y)-h(\pm1,0)|\le|x\mp1|+\rho(x)}$，它趋于$0$。所以$h$连续。$D^2$:term[紧致]{id="math.topology.compact"}，$\R^3$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}，由[诱导出同胚的定理](lesson:math.topology.quotient-topology#thm-gluing-homeomorphism)，粘出来的空间与$S^2$同胚。
:::

读法：竖着的每一条弦，被绕成$S^2$上绕$x$轴的一圈，弦的两端粘到一处。由多边形粘出:term[闭曲面]{id="math.topology.closed-surface"}的定理，球面是闭曲面。

::anchor{id="def-projective-plane"}
闭圆盘$D^2$把圆周上每个$z$和$-z$:term[粘合]{id="math.topology.gluing"}得到的空间，叫作:term[射影平面]{id="math.topology.projective-plane"}（projective plane）。

读法：圆盘边上相对的两点粘成一点。它由字$aa$表示：两段弧的箭头都沿逆时针，上弧角$\theta$处对上下弧角$\theta+\pi$处。

为什么起名：射影几何（projective geometry）的平面就是它。它也可以看成过原点的直线全体，见第 4 题。反例：圆周整个粘成一点是另一种粘法，粘出与球面同胚的口袋（[商拓扑与粘合](lesson:math.topology.quotient-topology)第 6 题）。

::anchor{id="def-klein-bottle"}
正方形$[0,1]^2$按字$abab^{-1}$粘合得到的空间，叫作:term[克莱因瓶]{id="math.topology.klein-bottle"}（Klein bottle）。

具体是：每个$(0,y)$和$(1,y)$粘合，左右两边平移着对上。每个$(x,0)$和$(1-x,1)$粘合，上下两边对上时左右翻了过来。

读法：左右先接成一个圆柱面，再把它的两圈边反着方向接起来（第 5 题）。反例：上边的箭头改成朝右，字就成了$aba^{-1}b^{-1}$，两圈边顺着接，是环面。

为什么起名：[商拓扑与粘合](lesson:math.topology.quotient-topology)第 7 题改过规则的游戏就叫克莱因瓶。把那里的正方形转$90^\circ$，就是这里的粘法。

球面、环面、射影平面、克莱因瓶互不同胚，这是定理，这里不证。[可定向性与剪开再粘](lesson:math.topology.orientability)会讲它们之间的一个区别，:term[可定向]{id="math.topology.orientable"}（orientable），也会讲怎样认出两个不同的字粘出同一种:term[曲面]{id="math.topology.surface"}。

## 几何图像

![四个正方形排成一行，每个左下角有一个圆点。每个正方形的四条边中，两条画单箭头、标 a，两条画双箭头、标 b。第一个是环面：上下两条 a 都朝右，左右两条 b 都朝上，下面写着 aba⁻¹b⁻¹。第二个是克莱因瓶：底边 a 朝右，上边 a 朝左，左右两条 b 都朝上，下面写着 abab⁻¹。第三个是射影平面：底边 a 朝右，上边 a 朝左，右边 b 朝上，左边 b 朝下，下面写着 abab。第四个是球面：底边 a 朝右，右边 a 朝下，上边 b 朝左，左边 b 朝上，下面写着 aa⁻¹bb⁻¹](presentations.svg)

四个正方形从左到右是:term[环面]{id="math.topology.torus"}、:term[克莱因瓶]{id="math.topology.klein-bottle"}、:term[射影平面]{id="math.topology.projective-plane"}、球面，都从左下角的圆点起逆时针读。同一个字母的两条边照箭头:term[粘合]{id="math.topology.gluing"}，箭尾对箭尾、箭头对箭头。射影平面那一格见例 1，球面那一格见例 2。

## 例题

### 例 1　正方形上的射影平面

证明字$abab$表示的:term[闭曲面]{id="math.topology.closed-surface"}与:term[射影平面]{id="math.topology.projective-plane"}:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：射影平面是圆盘边上的$z$和$-z$粘在一起。正方形的中心放在原点，$abab$若也是这样粘的，沿半径拉成圆盘就行。

**推导**：取${Q=[-1,1]^2}$，从左下角起读$abab$。上下两条$a$一条朝右、一条朝左，$(x,-1)$和$(-x,1)$粘在一起。左右两条$b$一条朝下、一条朝上，$(-1,y)$和$(1,-y)$粘在一起。两种都是边上的$z$和$-z$粘在一起。

令${\|z\|_\infty=\max(|z_1|,|z_2|)}$，它连续，因为${\max(u,v)=\frac{u+v+|u-v|}2}$。再令${r(0)=0}$，${z\ne0}$时

$$
r(z)=\frac{\|z\|_\infty}{|z|}\,z .
$$

$r$不改方向，只把长度改成$\|z\|_\infty$，所以是到$D^2$的双射。它把正方形的边送到圆周上，并且${r(-z)=-r(z)}$。${z\ne0}$处它由连续函数相乘、相除得到。在$0$处${|r(z)|\le|z|}$，也连续。

$Q$:term[紧致]{id="math.topology.compact"}，$D^2$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}，由[紧致空间到豪斯多夫空间的定理](lesson:math.topology.quotient-topology#thm-compact-hausdorff)，$r$是同胚。它把边上$z$与$-z$的:term[粘合]{id="math.topology.gluing"}原样搬到圆周上，由[同胚搬粘法的定理](lesson:math.topology.surfaces#thm-carry-gluing)，$abab$表示射影平面。

开头那种粘法正是$abab$。正方形边上关于中心对称的点粘在一起，和圆盘边上相对的点粘在一起，粘出的是同一个:term[曲面]{id="math.topology.surface"}。

### 例 2　正方形上的球面

证明正方形$[0,1]^2$按字$aa^{-1}bb^{-1}$:term[粘合]{id="math.topology.gluing"}得到的空间与球面:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：$aa^{-1}$的两段弧关于横轴对称地粘在一起。$aa^{-1}bb^{-1}$里，底边和右边在$(1,0)$处像对折一样粘，上边和左边在$(0,1)$处也是。也许整个粘法就是关于对角线的对称，那么把这条对角线转成横轴，再照例 1 拉成圆盘。

**推导**：从左下角起读，底边、右边标$a$，上边、左边标$b$。底边和右边这一对，两个箭头都指向$(1,0)$，比例相同的是$(t,0)$和$(1,1-t)$。上边和左边这一对，两个箭头都指向$(0,1)$，比例相同的是$(1-t,1)$和$(0,t)$。两种都是关于直线${x+y=1}$对称的两点。

记${u=z-(\frac12,\frac12)}$，令${\ell(z)=(u_1-u_2,\ u_1+u_2)}$。它是一次式的双射，连续，逆映射也是一次式。由${|u_1-u_2|+|u_1+u_2|=2\max(|u_1|,|u_2|)}$，$\ell$把正方形送成菱形${\{w:|w_1|+|w_2|\le1\}}$，边送到边。

关于${x+y=1}$的对称是${u\mapsto(-u_2,-u_1)}$。在$\ell$下，它成了${(w_1,w_2)\mapsto(w_1,-w_2)}$，也就是关于横轴的对称。

再令${s(0)=0}$，${w\ne0}$时${s(w)=\frac{|w_1|+|w_2|}{|w|}w}$。照例 1 的理由，$s$是菱形到$D^2$的同胚，把边送到圆周上，只是原点处的估计换成${|s(w)|=|w_1|+|w_2|\le2|w|}$。它还和${(w_1,w_2)\mapsto(w_1,-w_2)}$交换。所以$s\circ\ell$是正方形到$D^2$的同胚，把边上关于${x+y=1}$对称的两点，送成圆周上关于横轴对称的两点。

这正是$aa^{-1}$的粘法。由[同胚搬粘法的定理](lesson:math.topology.surfaces#thm-carry-gluing)和[球面那条定理](lesson:math.topology.surfaces#thm-sphere-word)，粘出来的空间与球面同胚。

沿对角线把正方形对折，把对上的边缝起来，得到的就是一个球。

## 常见误区

- 「:term[闭曲面]{id="math.topology.closed-surface"}就是包住一块空间的曲面。」不对：那是多变量微积分的:term[闭曲面]{id="math.vector-calculus.closed-surface"}，说的是放在$\R^3$里的曲面。这里的闭曲面是:term[紧致]{id="math.topology.compact"}、:term[连通]{id="math.topology.connected"}的:term[曲面]{id="math.topology.surface"}，:term[射影平面]{id="math.topology.projective-plane"}就不包住什么空间。
- 「:term[粘合]{id="math.topology.gluing"}以后，多边形的顶点还各是各的点。」不对：一对边粘合时，箭尾粘箭尾、箭头粘箭头，顶点跟着粘在一起。:term[环面]{id="math.topology.torus"}的四个顶点粘成了一点（[商拓扑与粘合](lesson:math.topology.quotient-topology)例 1）。
- 「玻璃吹的克莱因瓶穿过了自己（[正则曲面与切平面](lesson:math.differential-geometry.regular-surfaces)），所以:term[克莱因瓶]{id="math.topology.klein-bottle"}不算曲面。」不对：曲面的定义只问每一点附近是什么样子、两点能不能隔开，不要求放进哪个空间。粘出来的克莱因瓶不在哪个空间里，谈不上穿过自己，由多边形粘出闭曲面的定理，它是闭曲面。
