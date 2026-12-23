---
id: math.calculus.physical-applications
title: |
  定积分的物理应用
goal: |
  会用微元法求变力做的功、液体的压力和细杆的质心。
prerequisites: [math.calculus.area-between-curves]
minutes: 26
summary: |
  功的微元$F(x)\,\dd x$，压力的微元$\rho gh\,w(h)\,\dd h$，质心$x_{\mathrm C}=\frac{\int x\lambda\,\dd x}{\int\lambda\,\dd x}$。
status: reviewed
---

## 这一节要回答的问题

一口圆筒形的水窖装满了水，水泵把水从上到下一层层抽到窖口。设水泵做的功全用来提升水。抽掉一半水的时候，活干完一半了吗？

中学物理里，恒力沿直线做的功是${W=Fs}$。可是上面的水离窖口近，下面的水离窖口远，这个式子没法直接用。弹簧越拉越费力，水坝越往下受的压强越大，杆的粗细不均匀，也有同样的麻烦。这时功、压力、平衡点怎么求？

三件事有一个共同点：在很小的一段上，变化的量几乎不变。

## 讲解

### 变力做功

::anchor{id="def-variable-force-work"}
物体沿$x$轴从$a$移动到$b$，受到沿$x$轴方向的力$F(x)$，$F$:term[连续]{id="math.calculus.continuous"}（continuous）。规定这个力做的功是$W=\int_a^bF(x)\,\dd x$。

读法：把路程切成许多小段。在每一小段上用力乘路程，再加起来。

为什么这样规定：用:term[微元法]{id="math.calculus.element-method"}（method of differential elements）。在$[x,x+\dd x]$上力几乎不变，做的功约为$F(x)\,\dd x$。这就是功的:term[微元]{id="math.calculus.differential-element"}（differential element）。$F$是常数时，积分就是中学的${W=Fs}$。

比如慢慢拉一根弹簧，伸长$x$时拉力是$kx$。从原长拉长$l$，做的功是${\int_0^lkx\,\dd x=\frac12kl^2}$。伸长加倍，功变为原来的 4 倍。

边界情况：力的方向和运动方向成角$\alpha$时，只有沿运动方向的分力做功。$F(x)$表示力的大小，:term[被积函数]{id="math.calculus.integrand"}（integrand）就要换成$F(x)\cos\alpha$。

功的微元不一定按路程来分。把容器里的水抽到容器口，每一层水被提升的高度不同，按深度来分更方便。

设离容器口深$y$处的截面面积是$A(y)$。那里厚$\dd y$的一层水，体积约为$A(y)\,\dd y$，重$\rho gA(y)\,\dd y$。它被提升$y$，所以

$$
\dd W=\rho gA(y)\,y\,\dd y ,
$$

再对$y$积分。这里只算提升水的功，水的动能和各种摩擦都不计。

现在回答开头的问题。圆筒的截面面积处处一样，记作$A$，水深$H$。把最上面深$h$的水抽到窖口，做的功是

$$
\int_0^h\rho gAy\,\dd y=\frac12\rho gAh^2 .
$$

它和$h^2$成正比。抽掉一半水时${h=\frac H2}$，功只做了全部的$\frac14$。剩下的一半水都在深处，还要花三倍的功。

### 液体的压力

静止的液体里，深$h$处的压强是$\rho gh$，各个方向都一样。压力垂直于受压的面。这里只算液体本身产生的，不算液面上的大气压。闸门的另一侧是空气时，两侧的大气压正好抵消。

竖直放进液体的平板，不同深度的压强不同，不能直接用压强乘面积。在深$h$处取一条水平的窄带，宽$w(h)$，高$\dd h$。带上的压强几乎都是$\rho gh$，受的压力约为$\rho gh\,w(h)\,\dd h$。

板的一面上，这些压力都垂直于平板，方向相同，可以直接相加。平板从深$h_1$伸到深$h_2$时，

$$
F=\int_{h_1}^{h_2}\rho gh\,w(h)\,\dd h.
$$

读法：每条窄带用自己那里的压强乘自己的面积，再从上到下加起来。

比如宽$L$、深$H$的矩形闸门，上边和水面齐平。它受的压力是${F=\rho gL\int_0^Hh\,\dd h=\frac12\rho gLH^2}$，等于平均压强$\frac12\rho gH$乘面积$LH$。闸门做成两倍深，水面仍和上边齐平，压力就变为原来的 4 倍。闸门后面的水面有多宽阔，式子里没有，所以不影响。

边界情况：平板斜着放时，窄带沿板面的宽度比$\dd h$大，面积要按那个宽度算。在曲面上，各处压力的方向不同，大小不能直接相加，要按方向分开算。

### 细杆的质心

::anchor{id="def-linear-density"}
细杆放在$x$轴上的$[a,b]$处，$[x,x+\dd x]$那一小段的质量约为$\lambda(x)\,\dd x$，误差和$\dd x$相比趋于$0$，$\lambda$:term[连续]{id="math.calculus.continuous"}。$\lambda(x)$叫作杆在$x$处的线密度（linear density），单位是$\mathrm{kg/m}$。杆的质量是$m=\int_a^b\lambda(x)\,\dd x$。

读法：假如整根杆都像$x$处那样粗、用那里的材料，一米长的质量就是$\lambda(x)$。

为什么这样定义：均匀的杆，线密度就是质量除以长度。粗细不均匀、材料不同的杆，各处一米长的质量可以不一样，只能一小段一小段地说。

边界情况：杆的某一点上焊着一颗很小的铁珠时，质量在那一点突然跳一下，写不成$\lambda(x)\,\dd x$。铁珠要单独加上。道理见[微元法与平面图形的面积](lesson:math.calculus.area-between-curves#def-element-method)。

::anchor{id="def-center-of-mass-rod"}
$x_{\mathrm C}=\frac1m\int_a^bx\lambda(x)\,\dd x$叫作细杆的质心（center of mass）的坐标，把杆水平放置，在$x_{\mathrm C}$处支起来正好平衡。

读法：质心的坐标，是杆上各处坐标的平均数，质量大的地方在平均里占的份额也大。

为什么这样定义：设几个质点$m_i$在$x_i$处，支点在$x_{\mathrm C}$。由杠杆原理，平衡时${\sum m_i(x_i-x_{\mathrm C})=0}$。换成细杆，每一小段的「质量乘力臂」是$(x-x_{\mathrm C})\lambda(x)\,\dd x$。平衡要求

$$
\int_a^b(x-x_{\mathrm C})\lambda(x)\,\dd x=0 ,
$$

解出的正是上面的式子。

比如$[0,L]$上线密度是${\lambda=\lambda_0\bigl(1+\frac xL\bigr)}$的杆，右端的线密度是左端的两倍。算出

$$
m=\int_0^L\lambda\,\dd x=\frac32\lambda_0L,\qquad\int_0^Lx\lambda\,\dd x=\frac56\lambda_0L^2 ,
$$

所以${x_{\mathrm C}=\frac59L}$，比中点偏右，偏向重的一端。

边界情况：$\lambda$是常数时${x_{\mathrm C}=\frac{a+b}2}$，质心在中点。反过来不成立：两头粗、中间细，左右对称的杆并不均匀，质心也在中点。质心总在$[a,b]$里，因为它是$x$按质量加权的平均。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.1, 1.1], y: [-1.5, 5.5] }
functions:
  - expr: "1 + c*x + 0*sqrt(x*(1 - x))"
    label: |
      线密度$\lambda(x)=1+cx$
  - expr: "(1/2 + c/3) - x*(1 + c/2) + 0*sqrt(x*(1 - x))"
    label: |
      支点在$x$处时的$\int_0^1(s-x)\lambda(s)\,\dd s$
points:
  - { x: "(1/2 + c/3)/(1 + c/2)", y: "0" }
sliders:
  - name: c
    min: -0.9
    max: 4
    step: 0.1
    default: 2
    label: |
      线密度的斜率$c$
:::

杆放在$[0,1]$上，蓝色直线是线密度${\lambda(x)=1+cx}$。橙色直线在$x$处的高度，是支点放在$x$时，右边比左边多出的「质量乘力臂」$\int_0^1(s-x)\lambda(s)\,\dd s$。它是正的，杆向右倒。它是负的，杆向左倒。

支点往右移，橙色直线一路下降，在圆点处变成$0$。杆在那里平衡，圆点就是质心$x_{\mathrm C}$。拖动$c$，看圆点往哪边走：

- ${c=0}$时杆是均匀的，质心在中点$\frac12$。
- ${c>0}$时右边重，质心在中点右边。
- ${c<0}$时左边重，质心在中点左边。

## 例题

### 例 1　把锥形容器里的水抽干

圆锥形容器顶点朝下，口的半径$R$，深$H$，装满了水。把水全部从容器口抽出，要做多少功？水的密度是$\rho$。

**为什么想到这么做**：各层水被提升的高度不同，按深度分层。离口深$y$的一层，离顶点$H-y$。由相似三角形，它的半径是$\frac RH(H-y)$。它被提升$y$。

**推导**：${\dd W=\rho g\pi\frac{R^2}{H^2}(H-y)^2\,y\,\dd y}$，所以

$$
W=\frac{\rho g\pi R^2}{H^2}\int_0^Hy(H-y)^2\,\dd y=\frac{\rho g\pi R^2}{H^2}\cdot\frac{H^4}{12}=\frac{\rho g\pi R^2H^2}{12}.
$$

水的总重是$\frac13\rho g\pi R^2H$，做的功等于总重乘$\frac H4$。锥形容器里的水多半集中在上面，平均只要提升$\frac H4$。

### 例 2　三角形闸门受的压力

一块等腰三角形的闸门竖直放在水里，底边长$2b$，和水面齐平，顶点朝下，深$H$。求水对它的压力。

**为什么想到这么做**：不同深度的压强不同，按深度切成水平的窄带。窄带的宽度由相似三角形得到，在深$h$处是${w(h)=2b\bigl(1-\frac hH\bigr)}$。

**推导**：

$$
F=\int_0^H\rho gh\cdot2b\Bigl(1-\frac hH\Bigr)\dd h=2\rho gb\Bigl(\frac{H^2}2-\frac{H^2}3\Bigr)=\frac13\rho gbH^2.
$$

闸门的面积是$bH$，平均压强只有$\frac13\rho gH$，比同样深的矩形闸门小。三角形越往下越窄，压强大的深处面积小。

## 常见误区

- 「把一筒水从筒口抽干，做的功是水的重力乘筒深。」各层水提升的高度，从$0$到筒深都有。拿圆柱形的筒来说，每层截面一样，平均提升半个筒深。功是重力乘筒深的一半。
- 「竖直平板受的压力，是最深处的压强乘面积。」压强随深度变化，要积分。讲解里的矩形闸门照这样算，得到$\rho gLH^2$，是实际的 2 倍。
- 「细杆不均匀，质心就不在中点。」左右对称的杆，质心就在中点，不管它均匀不均匀。不对称的杆才要算，比如讲解里线密度是$\lambda_0\bigl(1+\frac xL\bigr)$的杆，质心在$\frac59L$处。
