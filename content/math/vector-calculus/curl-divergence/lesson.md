---
id: math.vector-calculus.curl-divergence
title: |
  散度与旋度
goal: |
  会计算向量场的散度和旋度，并把它们解释成「源的强度」和「旋转的强度」。
prerequisites: [math.vector-calculus.vector-fields, math.linear-algebra.cross-product]
minutes: 30
summary: |
  散度量一点处往外冒的强度，旋度量一点处打转的强度。
status: reviewed
---

## 这一节要回答的问题

两个圆水池，水都很浅，深度处处一样，水漫过池边流走。一个池子只在正中有一个泉眼。另一个的整个池底都在均匀地往上渗水。

两个池子里，水都从中间笔直地往四周流。箭头图画出来，都是往外散开的样子。不看池底，只凭水面各处的流速，分得清哪一个是哪一个吗？

水也可能在打转。只有流速的公式，怎样算出每一点附近的一小块水自己转得多快？

## 讲解

### 散度

先看三个平面上的:term[向量场]{id="math.vector-calculus.vector-field"}（vector field），把它们都当成水的速度场（velocity field）：

- $(x,y)$处处背离原点，像每一点都在往外冒水。
- $(-y,x)$绕原点转，哪里都不冒也不漏。
- $(y,0)$一层层水平地流，越往上，向右的速度越大。

怎样用一个数量出「往外冒」？看随水流动的一小块水，面积怎样变。往外冒的地方，这块水被撑大。

::anchor{id="def-divergence"}
向量场$\vb F=(P,Q,R)$的各分量有:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative）时，${\divg\vb F=\pdv Px+\pdv Qy+\pdv Rz}$叫作$\vb F$的:term[散度]{id="math.vector-calculus.divergence"}（divergence）；平面上${\vb F=(P,Q)}$时，${\divg\vb F=P_x+Q_y}$。记号$\divg$把$\nabla=\bigl(\pdv{}x,\pdv{}y,\pdv{}z\bigr)$当成一个向量，和$\vb F$形式上作点积（dot product）。

读法：每个分量只对自己那个方向求导，三个数加起来。得到的是一个数，每一点有一个。

为什么这样定义：设偏导数:term[连续]{id="math.vector-calculus.continuous"}（continuous）。取速度场里一个很小的矩形，四个顶点都随当地的流速移动。看经过很短的时间$\Delta t$以后，它变成什么样。

- 沿$x$方向的边，两端速度的$x$分量相差约$P_x\Delta x$。这条边在$x$方向上的长度，变成约$\Delta x(1+P_x\Delta t)$。
- 沿$y$方向的边，同样变成约$\Delta y(1+Q_y\Delta t)$。

矩形还会歪成平行四边形。可是面积到$\Delta t$的一次项，只由这两项决定（第 5 题）。所以面积的相对变化率$\frac1A\dv At$正是$P_x+Q_y$。

空间里，一小块体积的相对变化率同样是$\divg\vb F$。所以散度是「源（source）的强度」：正的地方往外冒，负的地方往里吸。例如$(x,y)$的散度处处是$2$。另外两个场$(-y,x)$、$(y,0)$，散度处处是$0$。

现在可以分清开头的两个水池了。水很浅，设每一处从水面到池底流得一样快，水深也一直不变。以池心为圆心画一个半径$r$的圆，看每秒穿过它的水有多少。

- 只有一个泉眼时，穿过每个圆的水一样多。圆周长和$r$成正比，流速就和$r$成反比，速度场是$\frac{(x,y)}{x^2+y^2}$乘一个正的常数。它的散度在原点以外处处为零（第 6 题）。
- 整个池底渗水时，圆里渗出的水和面积成正比，也就是和$r^2$成正比。圆周长和$r$成正比，所以流速也和$r$成正比。速度场是$(x,y)$乘一个正的常数，散度处处是同一个正数。

所以只凭流速就分得清：算一算散度，或者在池心以外撒一小片粉末，看它盖住的面积变不变。这也是边界情况：箭头散开，散度不一定为正。第一个池子里，一小块水沿圆周方向被撑宽，沿半径方向却缩短了，两样正好抵消。

::anchor{id="def-divergence-free"}
散度处处为零的向量场叫作:term[无散场]{id="math.vector-calculus.divergence-free-field"}（divergence-free field）。

读法：当成速度场看，随流动的每一小块体积都不变，平面上是面积不变。流体既不被压缩，也不膨胀，例如转动的场$(-y,x)$。水几乎压不动，所以水流在空间里的速度场，在没有泉眼的地方几乎就是无散场。

### 旋度

::anchor{id="def-curl"}
:term[向量场]{id="math.vector-calculus.vector-field"}$\vb F=(P,Q,R)$的:term[旋度]{id="math.vector-calculus.curl"}（curl）是向量$\curl\vb F=\bigl(\pdv Ry-\pdv Qz,\ \pdv Pz-\pdv Rx,\ \pdv Qx-\pdv Py\bigr)$，形式上是$\nabla$和$\vb F$的叉积（cross product）。平面上${\vb F=(P,Q,0)}$、$P$和$Q$不含$z$时，${\curl\vb F=(0,0,Q_x-P_y)}$，只用看一个数$Q_x-P_y$，它叫作平面旋度（scalar curl）。

读法：旋度是一个向量，指着小块水的转轴，方向按右手定则（right-hand rule）定。平面旋度为正，就是从上往下看时逆时针转。

为什么这样定义：在水里放一个小十字，一根沿$x$方向、一根沿$y$方向，中心随水移动。

- 沿$x$方向的那根，两端速度的$y$分量相差约$Q_x\Delta x$。照这个快慢，它以角速度（angular velocity）$Q_x$逆时针转。
- 沿$y$方向的那根，两端速度的$x$分量相差约$P_y\Delta y$。上端要是往右走得快，它就往右倒，所以它逆时针转的角速度是$-P_y$。

两根的平均角速度是$\frac12(Q_x-P_y)$。所以平面旋度是当地小块转动角速度的两倍，量的正是「打转的强度」。

边界情况：从:term[流线]{id="math.vector-calculus.flow-line"}（flow line）弯不弯，看不出旋度是不是零。$(y,0)$的流线是水平直线，旋度却是$(0,0,-1)$：上层比下层快，小十字被搓着转。反过来，流线是弯的，旋度也可以处处为零，第 6 题的$\vb G$就是一个例子。

::anchor{id="def-irrotational"}
旋度处处为零的向量场叫作:term[无旋场]{id="math.vector-calculus.irrotational-field"}（irrotational field）。

读法：放在哪里，小十字平均起来都不转。它会被带着走，两根也可以变长、变短，或者一根逆时针、一根顺时针地歪过去，正好抵消。例如$(x,y)$：箭头背离原点，小十字的两根都被拉长，哪一根也不转。

$f$的二阶:term[偏导数]{id="math.vector-calculus.partial-derivative"}（second-order partial derivative）都存在并且:term[连续]{id="math.vector-calculus.continuous"}时，:term[梯度场]{id="math.vector-calculus.gradient-field"}（gradient field）$\nabla f$是无旋场。证明见[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities#thm-two-zeros)。

## 几何图像

:::anim{component="vector-field-2d"}
field: { x: "a*x + (c - b)*y", y: "(b + c)*x + a*y" }
range: { x: [-3, 3], y: [-2, 2] }
dt: 0.02
particles: 500
sliders:
  - name: a
    min: -0.5
    max: 0.5
    step: 0.1
    default: 0.2
    label: |
      $a$：散度是$2a$
  - name: b
    min: -1
    max: 1
    step: 0.25
    default: 0.5
    label: |
      $b$：旋度是$2b$
  - name: c
    min: -1
    max: 1
    step: 0.25
    default: 0
    label: |
      $c$：斜着拉长、压扁，不改变散度和旋度
:::

动画画的是${\vb F=\bigl(ax+(c-b)y,\ (b+c)x+ay\bigr)}$。它的:term[散度]{id="math.vector-calculus.divergence"}处处是$2a$，:term[旋度]{id="math.vector-calculus.curl"}的$z$分量处处是$2b$。先把别的滑块拉到零，一次只拉一个：

- 只拉$a$，点沿射线往外跑或往里收。
- 只拉$b$，点绕原点转。
- 只拉$c$，:term[流线]{id="math.vector-calculus.flow-line"}变成双曲线，散度、旋度都是零。

再取${b=-0.5}$、${c=0.5}$，$a$仍是零。这时的场正是$(y,0)$。它看着没有转动，其实是一份顺时针的转动，加上一份斜着的拉长和压扁。

![三幅小图并排，每幅画一个向量场的箭头和一个小方块随流动的变化：实线方块是开始时的位置，虚线是过一小段时间后的样子。左图是 F = (x, y)：方块被撑大，面积变大，不转。中图是 F = (−y, x)：方块绕原点转了一个角，大小、形状都不变。右图是 F = (y, 0)：方块被搓成平行四边形，面积不变，可两条边一条不转、一条倒向右边。三幅图下面分别写着：往外冒：散度 2，旋度 0；转动：散度 0，旋度 2；剪切：散度 0，旋度 −1。](squares.svg)

三种场里的小方块，面积变化看散度，转动看旋度。右图叫作:term[剪切]{id="math.linear-algebra.shear"}（shear），流线是直的，旋度却不是零。

## 例题

### 例 1　逐个求偏导数

求${\vb F=(x^2y,\ -xy^2,\ z)}$的:term[散度]{id="math.vector-calculus.divergence"}和:term[旋度]{id="math.vector-calculus.curl"}，并说明这个场哪里往外冒、哪里打转。

**为什么想到这么做**：按定义逐个求:term[偏导数]{id="math.vector-calculus.partial-derivative"}。旋度的三个分量可以轮换着记：每个字母换成后一位，末位换回首位。第一个分量是$R_y-Q_z$，换一次就得到下一个分量$P_z-R_x$。

**推导**：先算散度。${\divg\vb F=P_x+Q_y+R_z=2xy-2xy+1=1}$。处处以同样的强度往外冒。

再算旋度。前两个分量$R_y-Q_z$、$P_z-R_x$都是零，第三个分量是${Q_x-P_y=-y^2-x^2}$。所以

$$
\curl\vb F=\bigl(0,\ 0,\ -(x^2+y^2)\bigr).
$$

从上往下看，$z$轴以外的每一小块水，自己都在顺时针转，离轴越远转得越快。轴上的不转。

这不是说水绕着$z$轴走。沿:term[流线]{id="math.vector-calculus.flow-line"}看$xy$怎样变：

$$
\dv{}{t}(xy)=x'y+xy'=x^2y\cdot y-x\cdot xy^2=0 .
$$

$xy$一直不变。所以从上往下看，水沿双曲线${xy=c}$流过去，并不绕圈。只有${xy=0}$的地方，水平方向上不流动。旋度说的是小块自己转不转，不是水往哪里走。

### 例 2　刚体转动的速度场

:term[刚体]{id="physics.newtonian-mechanics.rigid-body"}（rigid body）绕过原点的轴转动，:term[角速度向量]{id="physics.newtonian-mechanics.angular-velocity-vector"}（angular velocity vector）是${\boldsymbol\omega=(\omega_1,\omega_2,\omega_3)}$，点${\vb r=(x,y,z)}$的速度是${\vb v=\boldsymbol\omega\times\vb r}$。求$\divg\vb v$和$\curl\vb v$。

**为什么想到这么做**：先把叉积按分量写出来，再套定义。结果应当和讲解里「小十字的平均角速度」对得上。

**推导**：按分量写出叉积，

$$
\vb v=(\omega_2z-\omega_3y,\ \omega_3x-\omega_1z,\ \omega_1y-\omega_2x).
$$

第一个分量不含$x$，第二个不含$y$，第三个不含$z$。所以${\divg\vb v=0}$：刚体转动时，每一小块的体积不变。

:term[旋度]{id="math.vector-calculus.curl"}的第一个分量是

$$
\pdv{}y(\omega_1y-\omega_2x)-\pdv{}z(\omega_3x-\omega_1z)=2\omega_1 .
$$

轮换得${\curl\vb v=2\boldsymbol\omega}$。旋度正好是角速度的两倍，处处一样：刚体上的每一小块，都以同一个角速度$\boldsymbol\omega$转。

## 常见误区

- 「:term[流线]{id="math.vector-calculus.flow-line"}是弯的就有:term[旋度]{id="math.vector-calculus.curl"}，直的就没有。」两句都不对，反例见讲解里旋度的边界情况。旋度看的是一点附近的小块转不转，不看流线的形状。
- 「箭头散开的地方，:term[散度]{id="math.vector-calculus.divergence"}一定为正。」散度还要算上箭头长短的变化。只有一个泉眼的水池，泉眼以外的速度场就是:term[无散场]{id="math.vector-calculus.divergence-free-field"}。
- 「平面场的旋度是一个数。」旋度是向量$(0,0,Q_x-P_y)$，只是前两个分量为零。平面旋度指的是它的$z$分量，正号表示逆时针转。
