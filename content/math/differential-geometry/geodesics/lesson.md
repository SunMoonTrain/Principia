---
id: math.differential-geometry.geodesics
title: |
  测地线
goal: |
  会用克里斯托费尔符号写出曲面上的测地线方程，用测地曲率判断曲线是不是测地线，并说明它和变分法里的测地线是一回事。
prerequisites: [math.differential-geometry.covariant-derivative, math.calculus-of-variations.holonomic-constraints]
minutes: 30
summary: |
  速度沿曲线平行的曲线是测地线，按弧长走时即测地曲率处处为零。
status: reviewed
---

## 这一节要回答的问题

温哥华和巴黎都在北纬$49^\circ$附近，经度差约$125^\circ$。从温哥华起飞，一路朝正东飞，看上去最直接。设想不计风，沿大圆（great circle）飞，起飞时却要朝北偏东约$35^\circ$，航程还短约$1200$千米。

沿大圆飞，按真北量的航向一路在变，飞机在地面上却没有左右拐。沿纬线飞，航向一直是正东，反倒要一直往左拐。在球面上，怎样才算不拐弯？

## 讲解

### 方向盘回正的车

设想在很大的球形场地上开车，车速不变，方向盘一直回正。照[曲线的曲率](lesson:math.differential-geometry.curvature)一节的理想模型，轮子只沿自己的朝向滚，车在地面上就不左右拐。

地面是弯的，速度在空间里照样在变，可变的部分垂直于地面。所以速度的:term[协变导数]{id="math.differential-geometry.covariant-derivative"}（covariant derivative）是$\vb 0$。[协变导数与平行移动](lesson:math.differential-geometry.covariant-derivative)一节算过，沿大圆匀速走正是这样。

[约束在曲面上的变分问题](lesson:math.calculus-of-variations.holonomic-constraints#def-geodesic)一节把以弧长为参数、$\mathbf r''$沿曲面法向的曲线叫作:term[测地线]{id="math.differential-geometry.geodesic"}（geodesic）。那一节还说了，它不一定最短。

### 测地线

::anchor{id="def-geodesic"}
设$\vb r(t)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}（regular surface）$S$上的曲线，二阶导数连续，速度处处不为$\vb 0$。若速度沿曲线平行，即处处${\frac{D\vb r'}{\dd t}=\vb 0}$，就说$\vb r(t)$是$S$的:term[测地线]{id="math.differential-geometry.geodesic"}。

读法：在曲面上看，它既不加速，也不左右拐。名字来自测地学（geodesy），即测量大地形状的学问。

为什么这样定义：:term[协变导数]{id="math.differential-geometry.covariant-derivative"}只用到:term[第一基本形式]{id="math.differential-geometry.first-fundamental-form"}（first fundamental form），测地线也只由它决定。:term[局部等距]{id="math.differential-geometry.local-isometry"}（local isometry）把测地线变成测地线，见协变导数那一节[最后那条定理](lesson:math.differential-geometry.covariant-derivative#thm-isometry-parallel)。圆柱面、圆锥面摊平以后，测地线就是匀速走的直线。

边界情况：平面上的测地线是匀速走的直线，忽快忽慢就不是。

::anchor{id="thm-geodesic-speed"}
**定理**　(1) 正则曲面上测地线的速率$|\vb r'(t)|$不变。(2) 设正则曲面$S$是${f(x,y,z)=c}$，$\nabla f$在$S$上处处不为$\vb 0$。以弧长为参数、二阶导数连续的曲线$\vb r(s)$是测地线，当且仅当有函数$\lambda(s)$使${\vb r''=\lambda\nabla f}$，这就是[变分法的定义](lesson:math.calculus-of-variations.holonomic-constraints#def-geodesic)。

读法：速度不拐，就是加速度全垂直于曲面。

:::proof
**证明思路**：(1) :term[平行移动]{id="math.differential-geometry.parallel-transport"}（parallel transport）保持点积，见[这条定理](lesson:math.differential-geometry.covariant-derivative#thm-parallel-transport)的 (2)。所以$\vb r'\cdot\vb r'$不随$t$变。

(2) 协变导数是$\vb r''$在切平面（tangent plane）上的投影。它为$\vb 0$，就是$\vb r''$全在法向上，而$\nabla f$正沿法向。完整的证明见第 5 题。
:::

### 测地线方程

::anchor{id="thm-geodesic-equation"}
**定理**　设$\vb r(u^1,u^2)$是:term[局部参数化]{id="math.differential-geometry.local-parametrization"}（local parametrization），曲线$\vb r\bigl(u^1(t),u^2(t)\bigr)$的$u^1$、$u^2$二阶导数连续，速度处处不为$\vb 0$。它是:term[测地线]{id="math.differential-geometry.geodesic"}，当且仅当${(u^k)''+\sum_{i,j}\Gamma^k_{ij}(u^i)'(u^j)'=0}$（${k=1,2}$），$\Gamma^k_{ij}$是:term[克里斯托费尔符号]{id="math.differential-geometry.christoffel-symbols"}（Christoffel symbols）。

读法：曲面上的「直线」，由两个二阶方程定出。

:::proof
**证明思路**：速度是${\vb r'=\sum_j(u^j)'\vb r_j}$，分量是$(u^j)'$。代进:term[协变导数]{id="math.differential-geometry.covariant-derivative"}的[坐标公式](lesson:math.differential-geometry.covariant-derivative#thm-covariant-formula)，就是方程的左边。
:::

::anchor{id="thm-geodesic-existence"}
**定理**　设$p$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}$S$上一点，$\vb v$是$T_pS$里的非零向量。那么有${\varepsilon>0}$和测地线${\vb r:(-\varepsilon,\varepsilon)\to S}$，满足${\vb r(0)=p}$、${\vb r'(0)=\vb v}$。两条这样的测地线，在两者都有定义的区间上处处相同。

读法：给定起点和初速度，测地线恰有一条，至少能走一小段。

:::proof
**证明思路**：令${v^k=(u^k)'}$，方程化成四个未知函数的一阶方程组。右边的偏导数连续，在每一点附近满足:term[利普希茨条件]{id="math.ode.lipschitz-condition"}（Lipschitz condition）。再用[解的存在唯一性](lesson:math.ode.existence-uniqueness#thm-systems)一节方程组的情形。
:::

边界情况：去掉原点的平面上，朝原点走的直线走到那里就断了。用直角坐标，方程仍是${x''=y''=0}$，断是因为曲面缺了一点：测地线能走多远，要看曲面本身。:term[平行移动]{id="math.differential-geometry.parallel-transport"}沿的是事先给定、整段都在曲面上的曲线，方程又是线性的，整段都有解。

### 测地曲率

::anchor{id="def-geodesic-curvature"}
设$\vb r(s)$是:term[正则曲面]{id="math.differential-geometry.regular-surface"}上以弧长为参数的曲线，二阶导数连续，${\vb T=\vb r'}$，$\vb n$是:term[局部参数化]{id="math.differential-geometry.local-parametrization"}自带的单位法向量。$\frac{D\vb T}{\dd s}$垂直于$\vb T$（见第 5 题），所以能写成${\frac{D\vb T}{\dd s}=\kappa_g\,\vb n\times\vb T}$，数$\kappa_g$叫作这条曲线的:term[测地曲率]{id="math.differential-geometry.geodesic-curvature"}（geodesic curvature）。

读法：头朝$\vb n$站着、面朝$\vb T$，$\vb n\times\vb T$指向左手边。${\kappa_g>0}$就是往左拐，左右都相对$\vb n$那一侧说。

为什么要它：:term[法曲率]{id="math.differential-geometry.normal-curvature"}（normal curvature）$\kappa_n$量曲面逼曲线弯的部分，$\kappa_g$量曲线自己拐的部分。

边界情况：平面上取${\vb n=(0,0,1)}$，$\vb n\times\vb T$就是把$\vb T$逆时针转一个直角。所以$\kappa_g$就是[有向曲率](lesson:math.differential-geometry.curvature#def-signed-curvature)（signed curvature）。$\vb n$换成反方向，$\kappa_g$变号。

::anchor{id="thm-curvature-split"}
**定理**　设曲线同上，$\kappa$是它的:term[曲率]{id="math.differential-geometry.curvature"}（curvature），$\kappa_n$是按同一个$\vb n$算的法曲率。那么${\vb r''=\kappa_n\vb n+\kappa_g\,\vb n\times\vb T}$，${\kappa^2=\kappa_n^2+\kappa_g^2}$。曲线是:term[测地线]{id="math.differential-geometry.geodesic"}，当且仅当处处${\kappa_g=0}$。

读法：曲面逼的弯和自己拐的弯，是直角三角形的两条直角边。

:::proof
**证明思路**：$\vb r''$的法向部分是$\kappa_n\vb n$，切向部分是$\frac{D\vb T}{\dd s}$。$\vb n$、$\vb T$、$\vb n\times\vb T$两两垂直，取长度的平方就是第二个式子。完整的证明见第 5 题。
:::

## 几何图像

![两幅并排的图。左图是从斜上方看的地球，球内靠上的圆点是北极，球的上方标着「北极」；赤道只画朝向我们的一半，北纬 49° 的纬线画从斜上方看得见的那一段，赤道下方标着「赤道」。北纬 49° 的纬线上有两个圆点，左边的下方标着「温哥华」，右边的下方标着「巴黎」。两点之间，沿纬线的一段画成粗线，下方标着「沿北纬 49°」；强调色的粗线是大圆航线，从温哥华往上拱起、再落到巴黎，一条引线把它连到右上方的「大圆航线」几个字。两城处各画两支箭头：沿纬线的一支都指向正东；强调色的一支在温哥华指向东北，在巴黎指向东南。右图是地球过地轴的剖面：一个圆，圆心的圆点标着「球心」，竖直的虚线标着「地轴」，水平的虚线是赤道。从球心到圆的右上方画一条半径，和水平虚线成 49°，夹角处标着 49°；半径的端点是一个圈里画叉的记号，旁边标着粗体 T。过那一点、水平穿过地轴、两端都在圆上的一条细虚线，是北纬 49° 的纬线圈的侧影。那一点上画着四支箭头：沿半径朝外的短箭头标着粗体 n；水平朝左、较长的一支标着粗体 r 加两撇；强调色的一支朝球心，标着 κ 下标 n 乘粗体 n；另一支强调色的沿圆的切线朝左上方，标着 κ 下标 g 乘粗体 n 叉乘粗体 T。两支强调色的箭头和朝左的那支，用虚线补成一个长方形。两幅图下方依次写着：两条航线，北纬 49° 处的加速度。](routes.svg)

左图是开头的两条航线。沿纬线飞，航向一直是正东。沿大圆飞，航向从东北慢慢转到东南，飞机在地面上却没有拐弯。

右图从剖面看北纬$49^\circ$的一点，圈里的叉表示$\vb T$朝纸面里，也就是正东。沿纬线以弧长为参数走，$\vb r''$水平指向地轴。它拆成朝球心的$\kappa_n\vb n$和朝北的$\kappa_g\,\vb n\times\vb T$，这三支箭头长短按同一比例画。

## 例题

### 例 1　沿北纬 49° 飞要拐多少

飞机沿北纬$49^\circ$的纬线从温哥华往东飞。把地球看成半径为$a$的球，用余纬（colatitude）$\theta$和经度$\varphi$作参数。求这条纬线的:term[测地曲率]{id="math.differential-geometry.geodesic-curvature"}，再求一路共拐了多少。

**为什么想到这么做**：用:term[协变导数]{id="math.differential-geometry.covariant-derivative"}的坐标公式。$\Gamma^k_{ij}$在[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)例 2 里算过。

**推导**：纬线是${\theta=\theta_0}$，这里${\theta_0=41^\circ}$。以弧长为参数，${\varphi'=\frac1{a\sin\theta_0}}$，$\vb T$的分量是$(0,\varphi')$。坐标公式里只剩一项：

$$
\frac{D\vb T}{\dd s}=\Gamma^\theta_{\varphi\varphi}\,\varphi'^2\,\vb r_\theta=-\frac{\cot\theta_0}{a^2}\,\vb r_\theta.
$$

$\vb r_\theta$朝南、长$a$。自带的$\vb n$朝外，$\vb n\times\vb T$朝北。所以${\kappa_g=\frac{\cot\theta_0}a}$，往北也就是往左拐。

北纬$49^\circ$处它约是$\frac{1.15}a$。取${a=6371\,\mathrm{km}}$，每飞$100$千米，要往左拐约$1^\circ$。飞到巴黎共拐了${\int\kappa_g\,\dd s=\cos\theta_0\cdot125^\circ\approx94^\circ}$。按真北量的航向却不变，因为正东方向自己也在往北偏。

纬线的:term[曲率]{id="math.differential-geometry.curvature"}是$\frac1{a\sin\theta_0}$。按朝外的$\vb n$，:term[法曲率]{id="math.differential-geometry.normal-curvature"}是$-\frac1a$，三者满足${\kappa^2=\kappa_n^2+\kappa_g^2}$。赤道上${\kappa_g=0}$，纬线里只有它是:term[测地线]{id="math.differential-geometry.geodesic"}。

克里斯托费尔符号那一节例 2 的「往左拐」，量的就是$\kappa_g$。[第二基本形式与法曲率](lesson:math.differential-geometry.second-fundamental-form)第 2 题切平面里那部分的长，就是$|\kappa_g|$。

### 例 2　起飞时朝哪个方向

沿大圆从温哥华飞巴黎，起飞时朝哪个方向？

**为什么想到这么做**：航向$\psi$是速度和正北的夹角，要从方程里找出它满足的关系。

**推导**：由[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)例 2，:term[测地线]{id="math.differential-geometry.geodesic"}方程是

$$
\theta''-\sin\theta\cos\theta\,\varphi'^2=0,\qquad\varphi''+2\cot\theta\,\theta'\varphi'=0.
$$

第二式乘上$\sin^2\theta$，就是${(\sin^2\theta\,\varphi')'=0}$。

以弧长为参数时，速度朝正东的分量${a\sin\theta\,\varphi'}$就是$\sin\psi$。于是$\sin\theta\sin\psi$不变，这正是[变分法那一节](lesson:math.calculus-of-variations.holonomic-constraints)第 5 题的克莱罗关系（Clairaut's relation）。

由对称，最北点在两城经度正中，设在北纬$\lambda_v$。大圆所在的平面过球心，又含最北点的正东方向。以最北点的经线为$x$轴正向，它就是${z=x\tan\lambda_v}$。两城离它的经度都差$62.5^\circ$，代进去得

$$
\tan49^\circ=\tan\lambda_v\cos62.5^\circ,\qquad\lambda_v\approx68.1^\circ.
$$

最北处比两城还靠北约$19^\circ$。最北点航向正东，$\theta$和纬度互余，所以${\cos49^\circ\sin\psi_0=\cos\lambda_v}$，${\psi_0\approx35^\circ}$。起飞时朝北偏东约$35^\circ$，到最北点转成正东，到巴黎时朝南偏东约$35^\circ$。

## 常见误区

- 「:term[测地线]{id="math.differential-geometry.geodesic"}不弯，:term[曲率]{id="math.differential-geometry.curvature"}是$0$。」半径为$a$的大圆是测地线，曲率却是$\frac1a$。测地线只是:term[测地曲率]{id="math.differential-geometry.geodesic-curvature"}为$0$，曲面逼它弯的$\kappa_n$照样在。
- 「测地线在坐标里总是${(u^k)''=0}$，坐标随参数均匀地变。」平面用极坐标时，不过原点的直线匀速走，两个坐标都不随$t$均匀地变。方程里还有$\Gamma^k_{ij}$那一项，[曲面上的克里斯托费尔符号](lesson:math.differential-geometry.christoffel-symbols)第 8 题（1）的冰球就是这样走的。要每条测地线都满足${(u^k)''=0}$，得$\Gamma^k_{ij}$处处为$0$。
- 「航向不变，就是没拐弯。」按真北量的航向不变，说的是和经线的夹角不变，走的是:term[恒向线]{id="math.differential-geometry.rhumb-line"}（rhumb line）。例 1 的纬线航向一直是正东，测地曲率却不是$0$。
