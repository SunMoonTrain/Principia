---
id: math.linear-algebra.vector-spaces
title: |
  抽象向量空间
goal: |
  会验证多项式、函数等组成的集合是向量空间，并在其中使用基、维数和坐标。
prerequisites: [math.linear-algebra.basis-dimension]
minutes: 38
summary: |
  能相加、能乘以数，并满足八条运算律的集合都是向量空间。
status: reviewed
---

## 这一节要回答的问题

发电厂送出的是:term[三相交流电]{id="physics.electromagnetism.alternating-current"}（three-phase alternating current）。理想情形下，三根火线上的电压都是正弦波，高低、周期一样，依次错开三分之一个周期。把三个电压加起来，每时每刻都是零。

这是错开得正好，才碰巧抵消的吗？设想把三条波各自任意错开，高低也任意改，只是周期仍然一样。能不能总配出三个不全为零的系数，使它们乘上系数再相加，处处是零？要在无穷多个时刻同时为零，听上去太苛刻了。

[向量与线性运算](lesson:math.linear-algebra.vectors)第 8 题里，函数也能像向量那样相加、乘以数。那么:term[子空间]{id="math.linear-algebra.subspace"}（subspace）、:term[线性无关]{id="math.linear-algebra.linearly-independent"}（linearly independent）、:term[基]{id="math.linear-algebra.basis"}（basis）与:term[维数]{id="math.linear-algebra.dimension"}（dimension）的结论，能不能原样搬到函数上？

## 讲解

### 向量空间

两条波可以逐点相加，一条波可以乘以一个数，得到的仍是函数。多项式（polynomial）也能相加、能乘以数。它们的运算和$\R^n$里的运算守同样的规矩，把这些规矩单独拿出来，就是下面的定义。

::anchor{id="def-vector-space"}
设$V$是一个集合，其中任意两个元素可以相加，任意一个元素可以乘以实数，结果都还在$V$里。如果对$V$里任意的$\vb u$、$\vb v$、$\vb w$和实数$c$、$d$，[运算律](lesson:math.linear-algebra.vectors#thm-laws)的八条都成立：${\vb u+\vb v=\vb v+\vb u}$，${(\vb u+\vb v)+\vb w=\vb u+(\vb v+\vb w)}$，有一个元素$\vb 0$使${\vb v+\vb 0=\vb v}$，每个$\vb v$有$-\vb v$使${\vb v+(-\vb v)=\vb 0}$，${c(\vb u+\vb v)=c\vb u+c\vb v}$，${(c+d)\vb v=c\vb v+d\vb v}$，${(cd)\vb v=c(d\vb v)}$，${1\vb v=\vb v}$，就说$V$是一个:term[向量空间]{id="math.linear-algebra.vector-space"}（vector space），它的元素叫作向量。

读法：元素能相加，能乘以数，结果不会跑出去，算起来和$\R^n$里守同样的八条规矩。

为什么这样定义：这八条正是$\R^n$的运算律。凡是只用这八条推出的结论，在每个向量空间里都成立，不必一个一个重新证明。这里的「向量」不一定是箭头，也不一定有:term[分量]{id="math.linear-algebra.component"}（component）。

边界情况：

- 只含一个元素的$\{\vb 0\}$也是向量空间。
- 把定义里的实数换成复数，别的一字不改，就得到复向量空间（complex vector space）。
- 复数全体只许乘以实数时，是实数上的向量空间。每个复数都能写成${a\cdot1+b\,i}$，实数$a$、$b$只有一种取法。所以$1$、$i$是一组:term[基]{id="math.linear-algebra.basis"}，它是二维的。以后在[域扩张与代数元](lesson:math.abstract-algebra.field-extensions)里，还会这样看待别的数系。

常见的例子有三类：

- $\R^n$。
- 次数不超过$n$的实系数多项式全体，零多项式也算在内，记作$P_n$。运算是通常的加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}（scalar multiplication）。
- 区间$I$上的全体实函数，运算逐点进行：${(f+g)(x)=f(x)+g(x)}$，${(cf)(x)=cf(x)}$。:term[零向量]{id="math.linear-algebra.zero-vector"}（zero vector）是处处为零的函数。八条运算律在每个点上都是数的运算律。

也有不是向量空间的例子：

- 次数恰好是$2$的多项式全体。${(x^2+x)+(-x^2)=x}$，相加以后跑了出去，零多项式也不在里面。
- $\R^2$里的第一象限，连同坐标轴。$(1,1)$在里面，$-(1,1)$却不在。

### 子空间、基与维数

[生成与子空间](lesson:math.linear-algebra.span-subspaces)、[线性无关](lesson:math.linear-algebra.linear-independence)、[基与维数](lesson:math.linear-algebra.basis-dimension)里的定义，只用到加法和:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，原样适用于任何:term[向量空间]{id="math.linear-algebra.vector-space"}。含$\vb 0$、对加法和数乘封闭的子集，仍叫作:term[子空间]{id="math.linear-algebra.subspace"}。照旧的还有:term[线性组合]{id="math.linear-algebra.linear-combination"}（linear combination）、:term[生成]{id="math.linear-algebra.span"}（span）、:term[线性无关]{id="math.linear-algebra.linearly-independent"}、:term[基]{id="math.linear-algebra.basis"}和:term[坐标向量]{id="math.linear-algebra.coordinate-vector"}（coordinate vector）。

子空间自己也是向量空间。运算律在整个$V$里成立，在它里面当然也成立。$-\vb v$就是$(-1)\vb v$（第 5 题），数乘不会跑出去，所以$-\vb v$也在里面。

下面三条定理也照旧成立。它们的证明除了八条运算律，只用到关于系数的:term[线性方程组]{id="math.linear-algebra.linear-system"}（system of linear equations）：

- [写法唯一](lesson:math.linear-algebra.linear-independence#thm-unique-coefficients)
- [个数的上限](lesson:math.linear-algebra.basis-dimension#thm-exchange)
- [个数对了，只需查一条](lesson:math.linear-algebra.basis-dimension#thm-basis-criteria)

「基总是存在」却不能照搬。那里的证明用到，$\R^n$里多于$n$个向量一定:term[线性相关]{id="math.linear-algebra.linearly-dependent"}（linearly dependent）。一般的向量空间不一定有这样的上限，要分两种情形。

::anchor{id="def-finite-dimensional"}
向量空间$V$如果能由有限个向量生成，就说它是:term[有限维]{id="math.linear-algebra.finite-dimensional"}（finite-dimensional）的，它的:term[维数]{id="math.linear-algebra.dimension"}$\dim V$是它的任意一组基所含向量的个数。否则说它是无限维（infinite-dimensional）的。

读法：挑得出有限个向量，配上各种系数就能得到$V$里的每个向量，是有限维。怎样挑有限个都不够，是无限维。

为什么这样定义：$V$能由有限个向量生成时，逐个去掉能用别的向量表示的。去不动时，剩下的就是一组基。由「个数的上限」，任意两组基一样多，维数才有意义。

拿$P_n$作例子。$1,x,\dots,x^n$生成$P_n$，它们也线性无关。设$c_0+c_1x+\dots+c_nx^n$对每个$x$都等于$0$，这个多项式就有无穷多个根。

可是不为零的多项式，根的个数不超过它的次数，所以系数全是$0$。于是它们是一组基，${\dim P_n=n+1}$。

边界情况：$\{\vb 0\}$是有限维的，维数是$0$。$\R$上全体实函数组成的空间是无限维的，理由见第 8 题。

::anchor{id="thm-coordinates-iso"}
**坐标把$V$变成$\R^n$**　设${\mathcal B=(\vb b_1,\dots,\vb b_n)}$是$V$的一组基。${\vb v\mapsto[\vb v]_{\mathcal B}}$是$V$和$\R^n$之间的一一对应，并且${[\vb u+\vb v]_{\mathcal B}=[\vb u]_{\mathcal B}+[\vb v]_{\mathcal B}}$，${[c\vb u]_{\mathcal B}=c[\vb u]_{\mathcal B}}$。这样保持加法和数乘的一一对应叫作:term[同构]{id="math.linear-algebra.isomorphism"}（isomorphism）。

读法：选定一组基，$V$里的每个向量就对应一列$n$个数。向量怎样加、怎样乘以数，这列数就怎样加、怎样乘以数。

:::proof
**证明思路**：每个向量的坐标是唯一的。反过来，$\R^n$里每个数组$(c_1,\dots,c_n)$恰好对应一个向量，就是$c_1\vb b_1+\dots+c_n\vb b_n$。所以这是一一对应。

两个线性组合相加，系数对应相加。线性组合乘以数，系数也都乘以这个数。这和[基与维数](lesson:math.linear-algebra.basis-dimension)第 7 题的做法一样。
:::

所以在$n$维的$V$里判断线性无关、求维数、解方程，都可以先换成坐标，再到$\R^n$里用消元来做（例 1）。

### 函数的线性无关

函数$f_1,\dots,f_k$:term[线性无关]{id="math.linear-algebra.linearly-independent"}，是说$c_1f_1+\dots+c_kf_k$在整个区间上处处为零时，只能各${c_i=0}$。只在几个点上为零不算。

反过来，这给出一个判断的办法。在区间里挑几个点，把「组合在这些点上为零」写成关于$c_1,\dots,c_k$的:term[齐次方程组]{id="math.linear-algebra.homogeneous-system"}（homogeneous linear system）。如果它只有零解，函数就线性无关。

例如设$c_1\sin x+c_2\cos x$处处为零。取${x=0}$，得${c_2=0}$。取${x=\frac\pi2}$，得${c_1=0}$。所以$\sin x$、$\cos x$线性无关。

方程组有非零解时，却不能就此断定函数:term[线性相关]{id="math.linear-algebra.linearly-dependent"}，也许只是点没挑好。上面要是只挑$0$和$\pi$两个点，正弦在两处都是零。这时$c_1$取什么都行，方程组就有非零解。

现在回答开头的问题。选好时间的单位，使周期是$2\pi$。一条任意错开、任意改了高低的波，可以写成$A\sin(x+\varphi)$。由和角公式，

$$
A\sin(x+\varphi)=(A\cos\varphi)\sin x+(A\sin\varphi)\cos x .
$$

这样的波，不论高低、错开多少，都在$\sin x$、$\cos x$:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}里。由「个数的上限」，两个向量生成的空间里，任何三个向量都线性相关。所以总配得出三个不全为零的系数，使三条波乘上系数以后处处抵消。

无穷多个时刻的要求，其实只要满足两个方程：合起来以后，$\sin x$的系数是零，$\cos x$的系数也是零。未知的系数却有三个，所以总有非零解。三相电高低一样，错开得又正好，好处是三个系数可以都取$1$。

以后[二阶线性方程的解的结构](lesson:math.ode.second-order-linear)会证明，${y''+y=0}$的全部解组成一个二维的:term[向量空间]{id="math.linear-algebra.vector-space"}。$\sin x$、$\cos x$就是它的一组:term[基]{id="math.linear-algebra.basis"}。那里判断两个解是否线性无关，用的正是这一节的定义。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-6.3, 6.3], y: [-3.78, 3.78] }
functions:
  - expr: "sin(x)"
    label: |
      $\sin x$
  - expr: "cos(x)"
    label: |
      $\cos x$
  - expr: "a*sin(x) + b*cos(x)"
    label: |
      $a\sin x+b\cos x$
sliders:
  - name: a
    min: -2
    max: 2
    step: 0.5
    default: 1.5
    label: |
      $a$
  - name: b
    min: -2
    max: 2
    step: 0.5
    default: 1
    label: |
      $b$
:::

图里把函数画成曲线，每条曲线是:term[向量空间]{id="math.linear-algebra.vector-space"}里的一个「向量」。拖动$a$、$b$，$a\sin x+b\cos x$跟着变。它始终在$\sin x$、$\cos x$:term[生成]{id="math.linear-algebra.span"}的二维:term[子空间]{id="math.linear-algebra.subspace"}里。

$a$、$b$不全为零时，得到的总是周期相同的正弦波，只是高低和左右位置不同。两个都是零时，曲线和横轴重合，这是:term[零向量]{id="math.linear-algebra.zero-vector"}。

系数$(a,b)$就是这条曲线在:term[基]{id="math.linear-algebra.basis"}$(\sin x,\cos x)$下的坐标。两个系数确定一条曲线，不多也不少。

## 例题

### 例 1　借助坐标判断多项式

$P_2$里有三个多项式：

$$
p_1=1+x,\qquad p_2=x+x^2,\qquad p_3=1+2x+x^2 .
$$

判断它们是否:term[线性无关]{id="math.linear-algebra.linearly-independent"}，并求它们:term[生成]{id="math.linear-algebra.span"}的:term[子空间]{id="math.linear-algebra.subspace"}的:term[维数]{id="math.linear-algebra.dimension"}。

**为什么想到这么做**：在:term[基]{id="math.linear-algebra.basis"}$1,x,x^2$下取坐标，问题就变成$\R^3$里三个向量是否线性无关，可以用消元判断。

**推导**：坐标依次是$(1,1,0)$、$(0,1,1)$、$(1,2,1)$。以它们为各列，先做$R_2-R_1$，再做$R_3-R_2$：

$$
\begin{pmatrix}1&0&1\\1&1&2\\0&1&1\end{pmatrix}
\to
\begin{pmatrix}1&0&1\\0&1&1\\0&1&1\end{pmatrix}
\to
\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}.
$$

第三列没有:term[主元]{id="math.linear-algebra.pivot"}（pivot），所以三个多项式:term[线性相关]{id="math.linear-algebra.linearly-dependent"}，而且${p_3=p_1+p_2}$。前两列有主元，$p_1$、$p_2$线性无关，生成的子空间的维数是$2$。

三个多项式各不相同，真正独立的却只有两个。$p_3$能拼出来的，用$p_1$、$p_2$就已经拼得出来。

### 例 2　指数函数线性无关

把$e^x$、$e^{2x}$、$e^{3x}$看成全体实数上的函数，证明它们:term[线性无关]{id="math.linear-algebra.linearly-independent"}。

**为什么想到这么做**：设组合处处为零，换元${t=e^x}$，就把它变成多项式的问题。

**推导**：设${c_1e^x+c_2e^{2x}+c_3e^{3x}=0}$对每个实数$x$成立。令${t=e^x}$，$x$取遍实数时，$t$取遍全体正数。于是对每个${t>0}$都有

$$
c_1t+c_2t^2+c_3t^3=0 .
$$

这个多项式有无穷多个根，系数只能全为零，即${c_1=c_2=c_3=0}$。所以三个函数线性无关。

和同周期的正弦波不一样：只要系数不全为零，这三条指数曲线就不可能处处抵消。

## 常见误区

- 「向量就是带方向的箭头。」在一般的:term[向量空间]{id="math.linear-algebra.vector-space"}里，多项式、函数都是向量。要的只是能相加、能:term[数乘]{id="math.linear-algebra.scalar-multiplication"}，并满足八条运算律。
- 「次数恰好是$2$的多项式组成向量空间。」两个这样的多项式相加，次数可能下降，零多项式也不在里面。
- 「两个函数在某一点都等于零，就:term[线性相关]{id="math.linear-algebra.linearly-dependent"}。」线性相关要组合处处为零。$x$、$x^2$在原点都是$0$，却:term[线性无关]{id="math.linear-algebra.linearly-independent"}。
- 「每个向量空间都有一组有限的:term[基]{id="math.linear-algebra.basis"}。」无限维的空间没有，$\R$上全体实函数组成的空间就是这样。
