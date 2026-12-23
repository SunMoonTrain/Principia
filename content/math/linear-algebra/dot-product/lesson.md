---
id: math.linear-algebra.dot-product
title: |
  点积、长度与夹角
goal: |
  会用点积求向量的长度和夹角，并判断两个向量是否垂直。
prerequisites: [math.linear-algebra.vectors]
minutes: 32
summary: |
  点积是对应分量乘积之和，$\vb u\cdot\vb v=|\vb u||\vb v|\cos\theta$。
status: reviewed
---

## 这一节要回答的问题

拿一个正方体纸盒，认准一个顶点。在相邻的两个面上，各画一条从这个顶点出发的对角线。这两条线的:term[夹角]{id="math.linear-algebra.angle"}（angle）是多少度？

两个面互相垂直，很容易猜 90 度。可是猜错了。不用量角器，只知道两条对角线终点的坐标，怎样把夹角算出来？坐标是几个数，角度藏在哪里？

## 讲解

### 点积

先看垂直这种最特别的情形。把平面上的向量$(2,1)$转 90 度，得到$(-1,2)$。把对应的:term[分量]{id="math.linear-algebra.component"}（component）相乘再相加，${2\times(-1)+1\times2=0}$。

再试$(3,5)$和它转 90 度得到的$(-5,3)$，算出来又是 0。这不是巧合：下面会看到，:term[长度]{id="math.linear-algebra.length"}（length）和:term[夹角]{id="math.linear-algebra.angle"}都藏在这样算出的数里。

::anchor{id="def-dot-product"}
$\R^n$中两个向量$\vb u=(u_1,\dots,u_n)$、$\vb v=(v_1,\dots,v_n)$的:term[点积]{id="math.linear-algebra.dot-product"}（dot product）是数$\vb u\cdot\vb v=u_1v_1+u_2v_2+\dots+u_nv_n$，也叫数量积（scalar product）。

读法：对应的分量相乘，再全部加起来。结果是一个数，不是向量。

为什么这样定义：下面的定理「点积与夹角」说，两个向量各有多长、方向有多一致，都反映在这个数里。物理里也直接用到它：物体在恒力$\vb F$作用下发生位移$\vb d$，这个力做的:term[功]{id="physics.newtonian-mechanics.work"}（work）就是$\vb F\cdot\vb d$。

边界情况：${\vb v\cdot\vb 0=0}$。和:term[标准基向量]{id="math.linear-algebra.standard-basis-vector"}（standard basis vector）作点积，就取出一个分量：${\vb e_i\cdot\vb v=v_i}$。

::anchor{id="thm-dot-laws"}
**点积的运算律**　对$\R^n$中的向量$\vb u$、$\vb v$、$\vb w$和数$c$：(1) $\vb u\cdot\vb v=\vb v\cdot\vb u$；(2) $\vb u\cdot(\vb v+\vb w)=\vb u\cdot\vb v+\vb u\cdot\vb w$；(3) $(c\vb u)\cdot\vb v=c(\vb u\cdot\vb v)$；(4) $\vb v\cdot\vb v\ge0$，等号只在$\vb v=\vb 0$时成立。

读法：两个和式作点积，可以像多项式相乘那样逐项展开。一个向量和自己的点积不会是负数，只有:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）和自己的点积是 0。

:::proof
**证明思路**：前三条按分量写开，都是数的运算律。例如 (2) 的第$i$项是${u_i(v_i+w_i)=u_iv_i+u_iw_i}$。

(4) 里${\vb v\cdot\vb v=v_1^2+\dots+v_n^2}$。平方和不是负数，并且只有每一项都是零时才等于零。
:::

### 长度

::anchor{id="def-length"}
向量$\vb v$的:term[长度]{id="math.linear-algebra.length"}（length，也叫模，magnitude）是$|\vb v|=\sqrt{\vb v\cdot\vb v}=\sqrt{v_1^2+\dots+v_n^2}$。长度为$1$的向量叫作:term[单位向量]{id="math.linear-algebra.unit-vector"}（unit vector）。$\vb v\ne\vb 0$时，$\uv v=\frac{\vb v}{|\vb v|}$是和$\vb v$同方向的单位向量。

读法：长度就是自己和自己的:term[点积]{id="math.linear-algebra.dot-product"}再开平方。向量除以自己的长度，就只剩下方向。

为什么这样定义：平面上，由勾股定理，$(v_1,v_2)$的箭头长$\sqrt{v_1^2+v_2^2}$。空间里用两次勾股定理，得$\sqrt{v_1^2+v_2^2+v_3^2}$。${n\ge4}$时没有图，就拿这个式子当长度的定义。由运算律 (4)，它只在${\vb v=\vb 0}$时为零。

边界情况：向量乘以数$c$，长度变成$|c|$倍，

$$
|c\vb v|=\sqrt{c^2\,\vb v\cdot\vb v}=|c||\vb v| ,
$$

所以$\uv v$的长度确实是 1。两点$A$、$B$之间的距离就是$|\overrightarrow{AB}|$。

### 夹角

::anchor{id="thm-dot-angle"}
**:term[点积]{id="math.linear-algebra.dot-product"}与:term[夹角]{id="math.linear-algebra.angle"}**　平面或空间里的两个非零向量$\vb u$、$\vb v$从同一点出发，夹角为$\theta$（$0\le\theta\le\pi$），则$\vb u\cdot\vb v=|\vb u||\vb v|\cos\theta$。

读法：两个:term[长度]{id="math.linear-algebra.length"}取定时，点积只由夹角决定。同向时最大，垂直时是 0，反向时最小。

:::proof
**证明思路**：两个向量和它们的差$\vb u-\vb v$围成三角形，$\vb u-\vb v$所对的角是$\theta$。由余弦定理（law of cosines），

$$
|\vb u-\vb v|^2=|\vb u|^2+|\vb v|^2-2|\vb u||\vb v|\cos\theta .
$$

另一方面，由点积的运算律展开，

$$
|\vb u-\vb v|^2=(\vb u-\vb v)\cdot(\vb u-\vb v)=|\vb u|^2-2\,\vb u\cdot\vb v+|\vb v|^2 .
$$

两式一比就得到结论。两个向量同向或反向时，三角形压扁了。这时一个是另一个的倍数，直接代入，结论也成立。
:::

${n\ge4}$时没有图，只能反过来，用$\frac{\vb u\cdot\vb v}{|\vb u||\vb v|}$定义夹角的余弦。这要先知道这个数在$-1$和 1 之间。

::anchor{id="thm-cauchy-schwarz"}
**:term[柯西-施瓦茨不等式]{id="math.linear-algebra.cauchy-schwarz-inequality"}（Cauchy-Schwarz inequality）**　对$\R^n$中任意两个向量，$|\vb u\cdot\vb v|\le|\vb u||\vb v|$，等号当且仅当$\vb u$与$\vb v$:term[平行]{id="math.linear-algebra.parallel"}（parallel）时成立。

读法：点积的绝对值不会超过两个长度之积，只有两个向量平行时才达到。

:::proof
**证明思路**：${\vb v=\vb 0}$时两边都是 0，两个向量也平行。下面设${\vb v\ne\vb 0}$。对每个实数$t$，

$$
0\le|\vb u-t\vb v|^2=|\vb v|^2t^2-2(\vb u\cdot\vb v)t+|\vb u|^2 .
$$

右边是$t$的二次函数，它不取负值，所以判别式${4(\vb u\cdot\vb v)^2-4|\vb u|^2|\vb v|^2\le0}$，这就是要证的不等式。

等号成立时，这个二次函数有零点$t_0$，这时${|\vb u-t_0\vb v|=0}$，也就是${\vb u=t_0\vb v}$。反过来，两者平行时直接代入，等号成立。
:::

::anchor{id="def-angle"}
$\R^n$中两个非零向量$\vb u$、$\vb v$的夹角（angle）是由$\cos\theta=\frac{\vb u\cdot\vb v}{|\vb u||\vb v|}$确定的$\theta\in[0,\pi]$。

读法：用点积除以两个长度，得到的是夹角的余弦。

为什么这样定义：在平面和空间里，这正是上面的定理「点积与夹角」。由柯西-施瓦茨不等式，右边总在$[-1,1]$里，所以不管$n$是多少都能这样定义。

两个非零向量的点积，符号反映夹角的大小：

- 点积为正，${\theta<\frac\pi2}$，是锐角，或者两个向量同向。
- 点积为零，${\theta=\frac\pi2}$。
- 点积为负，${\theta>\frac\pi2}$，是钝角，或者两个向量反向。

边界情况：:term[零向量]{id="math.linear-algebra.zero-vector"}没有确定的方向，和它谈不上夹角。

### 正交

::anchor{id="def-orthogonal"}
如果$\vb u\cdot\vb v=0$，就说$\vb u$与$\vb v$:term[正交]{id="math.linear-algebra.orthogonal"}（orthogonal）。两个非零向量正交，就是它们的:term[夹角]{id="math.linear-algebra.angle"}是$\frac\pi2$，即互相垂直（perpendicular）。

读法：判断两个非零向量垂不垂直，不用画图，也不用量角，只看:term[点积]{id="math.linear-algebra.dot-product"}是不是 0。

为什么这样定义：${0\le\theta\le\pi}$时，${\cos\theta=0}$恰好是${\theta=\frac\pi2}$。前面试的两对向量都算出 0，就是这个道理。

边界情况：按这个定义，:term[零向量]{id="math.linear-algebra.zero-vector"}和任何向量都正交。以后说「和每个向量都正交」时，就不用另提例外。两个非零向量的点积可以是零，例如${(1,1)\cdot(1,-1)=0}$，这和数的乘法不同。

### 投影

斜着拉一个箱子，绳子朝斜上方，箱子水平向前走。拉力里只有沿前进方向的那一部分在带它向前。要算出这一部分，就得把拉力拆成两份：一份沿前进方向，一份和它垂直。

::anchor{id="def-projection"}
设$\vb v\ne\vb 0$，向量$\operatorname{proj}_{\vb v}\vb u=\frac{\vb u\cdot\vb v}{\vb v\cdot\vb v}\vb v$叫作$\vb u$在$\vb v$上的:term[投影]{id="math.linear-algebra.projection"}（projection）。$\vb u-\operatorname{proj}_{\vb v}\vb u$与$\vb v$:term[正交]{id="math.linear-algebra.orthogonal"}，于是$\vb u$分解成与$\vb v$:term[平行]{id="math.linear-algebra.parallel"}和与$\vb v$正交的两部分之和。

读法：投影是$\vb u$里沿$\vb v$方向的那一部分，减去它，剩下的就和$\vb v$正交。

为什么这样定义：与$\vb v$平行的部分要写成$c\vb v$。剩下的$\vb u-c\vb v$要与$\vb v$正交，就要${\vb u\cdot\vb v-c\,\vb v\cdot\vb v=0}$，所以

$$
c=\frac{\vb u\cdot\vb v}{\vb v\cdot\vb v}.
$$

$c$只有这一个取法，所以这样的分解只有一种。

几何上，让两个向量从同一点出发。从$\vb u$的终点向$\vb v$所在的直线作垂线，投影就指到垂足。${\vb u\ne\vb 0}$时，它带符号的:term[长度]{id="math.linear-algebra.length"}是

$$
|\vb u|\cos\theta=\frac{\vb u\cdot\vb v}{|\vb v|}.
$$

${\theta>\frac\pi2}$时它是负数，这时投影和$\vb v$反向。

边界情况：两者正交时，投影是$\vb 0$。两者平行时，投影就是$\vb u$本身。

## 几何图像

![两幅图。左：从原点出发的向量 u = (2, 3) 和 v = (4, 1)，从 u 的终点向 v 所在的直线作垂线，从原点到垂足的粗箭头是 u 在 v 上的投影，垂线段是 u 减去投影的部分，u 和 v 之间标出夹角 θ。右：v 水平不动，u 与 v 的夹角分别是锐角、直角、钝角，旁边写着点积大于零、等于零、小于零](dot-projection.svg)

左图里${\vb u=(2,3)}$，${\vb v=(4,1)}$。从$\vb u$的终点向$\vb v$所在的直线作垂线，垂足给出:term[投影]{id="math.linear-algebra.projection"}${\operatorname{proj}_{\vb v}\vb u=\frac{11}{17}\vb v}$。虚线段是剩下的$\vb u-\operatorname{proj}_{\vb v}\vb u$，它与$\vb v$垂直。

右图里$\vb v$不动，$\vb u$转到锐角、直角、钝角。:term[点积]{id="math.linear-algebra.dot-product"}依次为正、零、负。

## 例题

### 例 1　正方体面对角线的夹角

边长为 1 的正方体，一个顶点放在原点，三条棱沿坐标轴的正方向。求从原点出发的两条面对角线${\vb u=(1,1,0)}$、${\vb v=(0,1,1)}$的:term[夹角]{id="math.linear-algebra.angle"}。

**为什么想到这么做**：已知:term[分量]{id="math.linear-algebra.component"}，就能算:term[点积]{id="math.linear-algebra.dot-product"}和:term[长度]{id="math.linear-algebra.length"}。点积除以两个长度之积，就是$\cos\theta$。

**推导**：${\vb u\cdot\vb v=0+1+0=1}$，两个长度都是$\sqrt2$，所以

$$
\cos\theta=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12,\qquad\theta=\frac\pi3 .
$$

这就是开头那两条对角线：夹角是 60 度，不是 90 度。

换个办法验算：两条对角线的终点相距$\sqrt2$，它们到原点的距离也都是$\sqrt2$。这三点围成等边三角形，原点处的角正是 60 度。

### 例 2　分解成平行和垂直的两部分

把${\vb u=(1,3)}$分解成与${\vb v=(1,1)}$:term[平行]{id="math.linear-algebra.parallel"}的部分和与$\vb v$:term[正交]{id="math.linear-algebra.orthogonal"}的部分。

**为什么想到这么做**：平行的部分就是:term[投影]{id="math.linear-algebra.projection"}$\frac{\vb u\cdot\vb v}{\vb v\cdot\vb v}\vb v$，剩下的部分自动与$\vb v$正交。

**推导**：${\vb u\cdot\vb v=1+3=4}$，${\vb v\cdot\vb v=2}$，所以投影是${2\vb v=(2,2)}$。剩下的是${(1,3)-(2,2)=(-1,1)}$。

验算：${(-1,1)\cdot(1,1)=0}$。所以${\vb u=(2,2)+(-1,1)}$就是要求的分解。

这就是说，从原点走到$(1,3)$，可以先斜着走到$(2,2)$，再拐一个直角走$(-1,1)$。

## 常见误区

- 「:term[点积]{id="math.linear-algebra.dot-product"}是一个向量。」点积是数。结果是向量的是:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication）$c\vb v$，那是一个数乘一个向量。
- 「${\vb u\cdot\vb v=0}$，就有${\vb u=\vb 0}$或${\vb v=\vb 0}$。」两个非零向量:term[正交]{id="math.linear-algebra.orthogonal"}时，点积也是零。
- 「${(\vb u\cdot\vb v)\vb w=\vb u(\vb v\cdot\vb w)}$。」左边是$\vb w$的倍数，右边是$\vb u$的倍数，一般不相等。
- 「${\vb u\cdot\vb v=\vb u\cdot\vb w}$，就能消去$\vb u$得${\vb v=\vb w}$。」只能推出${\vb u\cdot(\vb v-\vb w)=0}$，也就是$\vb u$与$\vb v-\vb w$正交。
