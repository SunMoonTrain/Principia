---
id: math.linear-algebra.solution-sets
title: |
  解集的结构
goal: |
  会用自由变量写出方程组的通解，并说明非齐次方程组的通解等于一个特解加上对应齐次方程组的通解。
prerequisites: [math.linear-algebra.linear-systems]
minutes: 30
summary: |
  解集是一个特解加上齐次方程组的全部解；自由变量各给一个方向。
status: reviewed
---

## 这一节要回答的问题

一千五百多年前的《张邱建算经》末尾有一道百鸡题。公鸡一只五文钱，母鸡一只三文钱，小鸡三只一文钱。一百文钱要正好买一百只鸡，各买几只？

书里给出三个答案：公鸡 4 只、母鸡 18 只、小鸡 78 只，或者 8、11、81，或者 12、4、84。每次都是公鸡多 4 只、母鸡少 7 只、小鸡多 3 只。

这个「加 4、减 7、加 3」是从哪里来的？一个方程组有许多解时，能不能用几个参数一次把解写全？

## 讲解

### 自由变量与通解

::anchor{id="def-free-variable"}
把:term[线性方程组]{id="math.linear-algebra.linear-system"}（system of linear equations）的:term[增广矩阵]{id="math.linear-algebra.augmented-matrix"}（augmented matrix）化成:term[行阶梯形]{id="math.linear-algebra.row-echelon-form"}（row echelon form）以后，系数部分有:term[主元]{id="math.linear-algebra.pivot"}（pivot）的列对应的未知数叫作主变量（pivot variable），没有主元的列对应的未知数叫作:term[自由变量]{id="math.linear-algebra.free-variable"}（free variable）。

读法：方程组有解时，自由变量可以任意取值，主变量跟着它们走。

为什么这样定义：回代时，自由变量没有方程限制它，可以取任何值。它们一旦取定，主变量就由回代唯一确定。所以方程组有解时，写一个解有几处可以自己做主，就看有几个自由变量。

边界情况：有解而没有自由变量，就是有唯一解。主变量的个数等于系数部分主元的个数，其余的未知数都是自由变量。

化成:term[简化行阶梯形]{id="math.linear-algebra.reduced-row-echelon-form"}（reduced row echelon form）最方便。这时每个主变量只出现在一个方程里，移项就能用自由变量把它表示出来。例如

$$
\left(\begin{array}{cccc|c}1&2&0&-1&3\\0&0&1&2&1\end{array}\right)
$$

说的是${x_1=3-2x_2+x_4}$、${x_3=1-2x_4}$。自由变量是$x_2$、$x_4$。

::anchor{id="def-general-solution"}
有解的线性方程组，把主变量用自由变量表示，再令各个自由变量分别等于参数$t_1,\dots,t_k$，把解写成$\vb x=\vb p+t_1\vb v_1+\dots+t_k\vb v_k$（$t_1,\dots,t_k$取遍全体实数），这个式子叫作方程组的:term[通解]{id="math.linear-algebra.general-solution"}（general solution）；方程组的任何一个具体的解叫作:term[特解]{id="math.linear-algebra.particular-solution"}（particular solution）。

读法：从$\vb p$出发，沿$\vb v_1,\dots,\vb v_k$这几个方向随便走，正着走、倒着走都行。走到的全是解，每个解也都走得到。

上面的例子令${x_2=s}$、${x_4=t}$，通解是

$$
\vb x=(3,0,1,0)+s(-2,1,0,0)+t(1,0,-2,1).
$$

其中${\vb p=(3,0,1,0)}$是参数全取$0$得到的特解。

为什么这样定义：一个式子就列出了全部的解。每一组参数给出一个解，不同的参数给出不同的解（第 6 题）。

边界情况：没有自由变量时，通解就是唯一的那个解$\vb p$。方程组无解时，没有特解，也谈不上通解。

### 齐次方程组的解

把每个方程的左边$a_1x_1+\dots+a_nx_n$记作$L(\vb x)$。它对向量的加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication）有两条性质：

$$
L(\vb u+\vb v)=L(\vb u)+L(\vb v),\qquad L(c\vb u)=cL(\vb u).
$$

按:term[分量]{id="math.linear-algebra.component"}（component）写开，就是数的分配律。

::anchor{id="thm-homogeneous-combinations"}
**齐次解相加、数乘仍是解**　如果$\vb u$、$\vb v$是:term[齐次线性方程组]{id="math.linear-algebra.homogeneous-system"}（homogeneous linear system）的解，$c$是数，那么$\vb u+\vb v$和$c\vb u$也是它的解；所以齐次方程组的解的任何:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）都是它的解。

:::proof
**证明思路**：对每个方程，

$$
\begin{aligned}
L(\vb u+\vb v)&=L(\vb u)+L(\vb v)=0+0=0,\\
L(c\vb u)&=cL(\vb u)=0 .
\end{aligned}
$$

齐次方程组的:term[通解]{id="math.linear-algebra.general-solution"}是${t_1\vb v_1+\dots+t_k\vb v_k}$，里面没有$\vb p$。这是因为常数项都是$0$，参数全取$0$得到的就是零解（trivial solution）。所以齐次方程组的全部解，正是$\vb v_1,\dots,\vb v_k$的全部线性组合。
:::

读法：常数项全是零时，解和解随便加、随便放大缩小，得到的还是解。以后[列空间与零空间](lesson:math.linear-algebra.column-null-space)里讲的:term[零空间]{id="math.linear-algebra.null-space"}（null space），就是齐次方程组的全部解组成的集合。

边界情况：没有:term[自由变量]{id="math.linear-algebra.free-variable"}时，一个$\vb v_j$也没有，齐次方程组只有零解。

### 非齐次方程组的解集

::anchor{id="thm-structure"}
**:term[解集]{id="math.linear-algebra.solution-set"}（solution set）的结构**　常数项不全为零的:term[线性方程组]{id="math.linear-algebra.linear-system"}叫作非齐次线性方程组（nonhomogeneous linear system）。设$\vb p$是一个线性方程组的:term[特解]{id="math.linear-algebra.particular-solution"}，那么$\vb x$是它的解，当且仅当$\vb x-\vb p$是对应的:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}的解；也就是说，全部的解恰好是$\vb p+\vb h$，$\vb h$取遍对应齐次方程组的全部解。

:::proof
**证明思路**：对每个方程${L(\vb x)=b}$，有${L(\vb x)-L(\vb p)=L(\vb x-\vb p)}$。因为${L(\vb p)=b}$，所以${L(\vb x)=b}$当且仅当${L(\vb x-\vb p)=0}$。所有方程同时看，就是定理的结论。
:::

读法：任何两个解只差一个齐次方程组的解。所以只要找到一个特解，再解出对应的齐次方程组，两者相加就是全部的解。

现在回答百鸡题。设公鸡、母鸡、小鸡各$x$、$y$、$z$只。方程组是${x+y+z=100}$、${5x+3y+\frac z3=100}$。两个答案之差满足对应的齐次方程组

$$
x+y+z=0,\qquad 5x+3y+\frac z3=0 .
$$

第二个方程乘$3$，减去第一个，得${14x+8y=0}$，即${y=-\frac74x}$。再由第一个方程，${z=\frac34x}$。令${x=4t}$，齐次方程组的全部解就是$t(4,-7,3)$。

「加 4、减 7、加 3」就是从这里来的。总数和总钱数都不变，鸡数只能沿着这一个方向变。它和一百文、一百只这两个常数项无关。换成别的钱数、别的只数，两个答案之差还是$(4,-7,3)$的倍数。

$(0,25,75)$是一个特解，所以原方程组的全部解是

$$
(x,y,z)=(0,25,75)+t(4,-7,3).
$$

鸡数要是不小于零的整数，$t$就只能取 0、1、2、3。后三个正是书里的答案。${t=0}$时不买公鸡，书里没有列。

几何上，把齐次方程组的解集整个平移，让原点搬到$\vb p$，就得到原来的解集。系数相同、常数项不同的方程组，只要有解，解集都是同一个齐次解集平移来的。

边界情况：换一个特解$\vb p'$，得到的还是同一个解集，因为$\vb p'-\vb p$本身就是齐次方程组的解。无解的方程组没有特解，定理对它什么也没说。

由这条定理，有解的方程组有几个解，就看对应的齐次方程组有几个解，因为不同的$\vb h$给出不同的$\vb p+\vb h$。所以它有唯一解，当且仅当对应的齐次方程组只有零解。同样的结构，在[一阶线性方程与积分因子](lesson:math.ode.linear-first-order#thm-linear-structure)里还会碰到。那里的未知量不是几个数，而是一个函数。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-9, 9], y: [-5.4, 5.4] }
functions:
  - expr: "(4 - x)/2"
    label: |
      $x+2y=4$的解集
  - expr: "-x/2"
    label: |
      $x+2y=0$的解集
points:
  - { x: "2", y: "1" }
  - { x: "2 - 2*k", y: "1 + k" }
  - { x: "-2*k", y: "k" }
sliders:
  - name: k
    min: -3
    max: 3
    step: 0.5
    default: 1
    label: |
      参数$t$
:::

这个方程组只有一个方程${x+2y=4}$，两个未知数$x$、$y$就是图上的横轴、纵轴。取:term[特解]{id="math.linear-algebra.particular-solution"}${\vb p=(2,1)}$，它是固定的那个点。对应的齐次方程${x+2y=0}$的解是$t(-2,1)$。

拖动$t$，下面直线上的点是齐次解$t(-2,1)$，上面直线上的点是${\vb p+t(-2,1)}$。两点之差始终是$\vb p$，所以上面那条直线就是下面那条平移了$\vb p$。

## 例题

### 例 1　写出通解

解方程组${x_1+2x_2-x_3=3}$、${2x_1+4x_2+x_3=3}$。

**为什么想到这么做**：方程比未知数少，有解的话就一定有:term[自由变量]{id="math.linear-algebra.free-variable"}。先消元，再把主变量用自由变量表示，写成:term[通解]{id="math.linear-algebra.general-solution"}。

**推导**：做$R_2-2R_1$，第二行变成$(0\ \ 0\ \ 3\mid-3)$，即${x_3=-1}$。代回第一个方程，${x_1=3-2x_2+x_3=2-2x_2}$。:term[主元]{id="math.linear-algebra.pivot"}在第一、三列，$x_2$是自由变量。令${x_2=t}$，通解是

$$
\vb x=(2,0,-1)+t(-2,1,0).
$$

验算：${(2-2t)+2t+1=3}$，${2(2-2t)+4t-1=3}$，不管$t$是多少都对。

两个方程限制三个未知数，还剩一个参数可以随意取。:term[解集]{id="math.linear-algebra.solution-set"}是空间里的一条直线，过$(2,0,-1)$，沿着$(-2,1,0)$的方向。

### 例 2　特解加齐次解

求方程${x_1-x_2+x_3=1}$的:term[通解]{id="math.linear-algebra.general-solution"}，并说明它的几何意义。

**为什么想到这么做**：用:term[解集]{id="math.linear-algebra.solution-set"}的结构，先找一个:term[特解]{id="math.linear-algebra.particular-solution"}，再解对应的齐次方程${x_1-x_2+x_3=0}$。

**推导**：${\vb p=(1,0,0)}$是特解。齐次方程里$x_2$、$x_3$是:term[自由变量]{id="math.linear-algebra.free-variable"}，${x_1=x_2-x_3}$。令${x_2=s}$、${x_3=t}$，齐次解是$s(1,1,0)+t(-1,0,1)$。所以通解是

$$
\vb x=(1,0,0)+s(1,1,0)+t(-1,0,1).
$$

几何上，齐次方程的解组成过原点的一个平面，$(1,1,0)$和$(-1,0,1)$是平面里两个不:term[平行]{id="math.linear-algebra.parallel"}（parallel）的方向。原方程的解，是把这个平面平移到经过$(1,0,0)$的位置。

## 常见误区

- 「:term[通解]{id="math.linear-algebra.general-solution"}的写法是唯一的。」换一个:term[特解]{id="math.linear-algebra.particular-solution"}、换一组方向，写出的式子不同，表示的:term[解集]{id="math.linear-algebra.solution-set"}却可以相同。例如例 1 的通解也可以写成$(0,1,-1)+s(2,-1,0)$。
- 「两个解相加还是解。」只对:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}成立。例如$(2,1)$和$(0,2)$都满足${x+2y=4}$。加起来是$(2,3)$，代进去得 8，不是 4。
- 「齐次方程组可能无解。」它总有零解，问题只在于有没有非零解。
- 「非齐次方程组的解集也经过原点。」:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）代进去，每个方程的左边都是零。常数项只要有一个不是零，它就不是解。
