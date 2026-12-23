---
id: physics.newtonian-mechanics.collisions
title: |
  碰撞
goal: |
  会用动量守恒和能量关系分析一维的弹性碰撞和非弹性碰撞，求出碰后的速度和损失的动能。
prerequisites: [physics.newtonian-mechanics.momentum-conservation, physics.newtonian-mechanics.work-energy]
minutes: 33
summary: |
  碰撞前后总动量守恒；弹性碰撞动能也守恒，相对速度反向。
status: reviewed
---

## 这一节要回答的问题

台球桌上，母球滑过去，正面撞上一个静止的、同样的球。母球自己停下，被撞的球以原来的:term[速度]{id="physics.newtonian-mechanics.velocity"}（velocity）走开。换成两团同样的橡皮泥，一团静止，另一团撞上去。它们粘在一起往前走，速度只剩原来的一半。

两次碰撞的前后，总:term[动量]{id="physics.newtonian-mechanics.momentum"}（momentum）都守恒，结果为什么不同？橡皮泥少了的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}（kinetic energy），到哪里去了？

## 讲解

### 碰撞和它的分类

::anchor{id="def-collision"}
两个物体在很短的时间里相互作用、:term[速度]{id="physics.newtonian-mechanics.velocity"}发生明显改变的过程叫作碰撞（collision）。碰撞前后系统的总:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}不变的，叫作:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}（elastic collision）。总动能减少的，叫作:term[非弹性碰撞]{id="physics.newtonian-mechanics.inelastic-collision"}（inelastic collision）。碰后两个物体粘在一起、以相同的速度运动的，叫作:term[完全非弹性碰撞]{id="physics.newtonian-mechanics.perfectly-inelastic-collision"}（perfectly inelastic collision）。

读法：撞完以后，把两个物体的动能加起来，看比撞之前少了没有。粘在一起是非弹性碰撞里最极端的一种。

为什么这样定义：碰撞的时间很短，物体之间的:term[内力]{id="physics.newtonian-mechanics.internal-force"}（internal force）很大。只要:term[外力]{id="physics.newtonian-mechanics.external-force"}（external force）没有同样猛烈，外力的:term[冲量]{id="physics.newtonian-mechanics.impulse"}（impulse）就可以忽略。所以碰撞前后，总:term[动量]{id="physics.newtonian-mechanics.momentum"}守恒。

一维碰撞有两个未知的末速度，:term[动量守恒]{id="physics.newtonian-mechanics.conservation-of-momentum"}（conservation of momentum）却只给出一个方程。所以光看动量，定不出结果。台球和橡皮泥的差别，就在缺的那个条件上：

- 弹性碰撞，总动能不变。
- 完全非弹性碰撞，两个末速度相同。
- 介于两者之间的，还要另外知道一个量，见第 6 题。

钢球、台球的碰撞接近弹性碰撞。它们被压扁一点点，马上又弹回原样。橡皮泥压扁以后不再复原，少了的动能变成了内能（internal energy），橡皮泥会热一点点。碰撞时听到的声音，也带走一小部分动能。

边界情况：

- 外力也很猛烈时，不能再用动量守恒。例如被撞的球背后紧靠着墙，墙也在使劲顶它。
- 两辆小车之间夹着压缩的弹簧，碰上时弹簧被放开。总动能可以反而变大，那就不属于上面三类。

### 一维弹性碰撞

::anchor{id="thm-elastic-1d"}
定理：:term[质量]{id="physics.newtonian-mechanics.mass"}（mass）为$m_1$、$m_2$的两个物体沿同一直线做:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}，碰后仍在这条直线上运动，:term[外力]{id="physics.newtonian-mechanics.external-force"}的:term[冲量]{id="physics.newtonian-mechanics.impulse"}可以忽略。碰前的:term[速度]{id="physics.newtonian-mechanics.velocity"}是$v_1$、$v_2$，碰后的速度$v_1'$、$v_2'$满足${v_2'-v_1'=-(v_2-v_1)}$，即相对速度大小不变、方向相反。解出来是${v_1'=\frac{(m_1-m_2)v_1+2m_2v_2}{m_1+m_2}}$，${v_2'=\frac{(m_2-m_1)v_2+2m_1v_1}{m_1+m_2}}$。

读法：碰前以多快的速度接近，碰后就以多快的速度分开。

:::proof
**证明思路**：把同一个物体的量移到同一边。:term[动量守恒]{id="physics.newtonian-mechanics.conservation-of-momentum"}写成

$$
m_1(v_1-v_1')=m_2(v_2'-v_2) ,
$$

:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}守恒写成

$$
m_1(v_1^2-v_1'^2)=m_2(v_2'^2-v_2^2) .
$$

速度有改变时，后式除以前式，得${v_1+v_1'=v_2+v_2'}$，这就是相对速度反向。它和动量守恒联立，解出两个末速度。
:::

证明里为什么要先说「速度有改变时」，见第 8 题。

下面几个特例里，第二个物体原来静止，${v_2=0}$：

- 两者质量相等：撞上去的停下，被撞的以$v_1$走开。台球就是这样。第二个物体原来也在动时，两者交换速度。
- 静止的物体很重，${m_2\gg m_1}$：撞上去的物体几乎以原来的:term[速率]{id="physics.newtonian-mechanics.speed"}（speed）弹回。
- 静止的物体很轻，${m_2\ll m_1}$：它被撞出去的速度接近$2v_1$。

真实的母球常常是滚着过去的。碰完以后，它还会靠转动再往前滚一段，这里没有算进去。

### 完全非弹性碰撞损失的动能

::anchor{id="thm-perfectly-inelastic"}
定理：两个物体沿同一直线做:term[完全非弹性碰撞]{id="physics.newtonian-mechanics.perfectly-inelastic-collision"}，:term[外力]{id="physics.newtonian-mechanics.external-force"}的:term[冲量]{id="physics.newtonian-mechanics.impulse"}可以忽略。碰后的共同:term[速度]{id="physics.newtonian-mechanics.velocity"}是${v'=\frac{m_1v_1+m_2v_2}{m_1+m_2}}$，损失的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}是${\Delta K=\frac{m_1m_2}{2(m_1+m_2)}(v_1-v_2)^2}$。

读法：共同速度是两个速度按:term[质量]{id="physics.newtonian-mechanics.mass"}加权的平均，谁重就靠近谁。

:::proof
**证明思路**：共同速度由:term[动量守恒]{id="physics.newtonian-mechanics.conservation-of-momentum"}得出。损失的动能是碰前减去碰后：

$$
\Delta K=\frac12m_1v_1^2+\frac12m_2v_2^2-\frac12(m_1+m_2)v'^2 .
$$

代入$v'$，通分，分母是$2(m_1+m_2)$，分子正好是$m_1m_2(v_1-v_2)^2$。
:::

损失的动能只和两个质量、碰前的相对速度有关。换一个以速度$u$运动的:term[惯性系]{id="physics.newtonian-mechanics.inertial-frame"}（inertial frame），每个速度都减去$u$，动量守恒照样成立。相对速度不变，损失的动能也就不变。

质量和相对速度一定时，完全非弹性碰撞损失的动能最多。道理见[质心系](lesson:physics.newtonian-mechanics.center-of-mass-frame)。

## 几何图像

![三种一维碰撞前后的速度，箭头的长短按同一比例画。第一行，两个质量相等的球做弹性碰撞：碰前左球以速度 v 向右运动、右球静止；碰后左球静止，右球以速度 v 向右运动。第二行，两个质量相等的球做完全非弹性碰撞：碰后粘在一起，以速度 v/2 向右运动。第三行，质量为 m 的小球以速度 v 撞上静止的、质量为 3m 的大球，做弹性碰撞：碰后小球以 v/2 向左弹回，大球以 v/2 向右运动](collisions.svg)

三行碰撞的前后，总:term[动量]{id="physics.newtonian-mechanics.momentum"}都守恒。第一行就是开头的台球，第二行就是开头的橡皮泥。

第一行和第三行是:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}，碰前碰后的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}相同。第三行碰后的动能是

$$
\frac12m\Bigl(\frac v2\Bigr)^2+\frac12(3m)\Bigl(\frac v2\Bigr)^2=\frac12mv^2 .
$$

第二行是:term[完全非弹性碰撞]{id="physics.newtonian-mechanics.perfectly-inelastic-collision"}，碰后的动能只剩$\frac12(2m)\bigl(\frac v2\bigr)^2$，也就是$\frac14mv^2$，正好损失了一半。

## 例题

### 例 1　中子撞碳核

裂变放出的中子跑得太快，大多数反应堆要先让它慢下来。1942 年建成的第一座反应堆，用的是石墨，也就是碳。

中子以:term[速度]{id="physics.newtonian-mechanics.velocity"}$v$正面撞上静止的碳原子核。碳核的:term[质量]{id="physics.newtonian-mechanics.mass"}约是中子的$12$倍，碰撞是:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}。中子的:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}有百分之几交给了碳核？

**为什么想到这么做**：这是一维弹性碰撞，直接用定理里的末速度公式，其中${v_2=0}$。

**推导**：取${m_1=m}$，${m_2=12m}$。碳核的末速度是

$$
v_2'=\frac{2m}{13m}v=\frac2{13}v .
$$

它的动能是

$$
\frac12\cdot12m\cdot\frac4{169}v^2=\frac{48}{169}\cdot\frac12mv^2 ,
$$

约是中子原来动能的$28\%$。

中子还留下$72\%$，要撞很多次才能慢下来。真实的碰撞大多不是正碰，平均交出去的还要少。

换成质量和中子几乎相等的氢原子核，一次正面碰撞就能交出几乎全部动能。所以水也是常用的减速剂（moderator）。

### 例 2　追尾

一辆汽车的:term[质量]{id="physics.newtonian-mechanics.mass"}是$1000\,\mathrm{kg}$，以$20\,\mathrm{m/s}$追尾前面的汽车。前车的质量是$1500\,\mathrm{kg}$，:term[速度]{id="physics.newtonian-mechanics.velocity"}是$10\,\mathrm{m/s}$。两车卡在一起。

碰后的速度多大？损失了多少:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}，占原来总动能的百分之几？

**为什么想到这么做**：碰撞时间很短，路面对车的水平作用的:term[冲量]{id="physics.newtonian-mechanics.impulse"}可以忽略。两车卡在一起，是:term[完全非弹性碰撞]{id="physics.newtonian-mechanics.perfectly-inelastic-collision"}，用上面的定理。

**推导**：共同速度是

$$
v'=\frac{1000\times20+1500\times10}{2500}\,\mathrm{m/s}=14\,\mathrm{m/s} .
$$

损失的动能是

$$
\Delta K=\frac{1000\times1500}{2\times2500}\times(20-10)^2\,\mathrm J=3.0\times10^4\,\mathrm J .
$$

原来的总动能是

$$
2.0\times10^5\,\mathrm J+7.5\times10^4\,\mathrm J=2.75\times10^5\,\mathrm J ,
$$

所以只损失了约$11\%$。

两车同向行驶，相对速度只有$10\,\mathrm{m/s}$，所以损失不多。换一个:term[参考系]{id="physics.newtonian-mechanics.reference-frame"}（reference frame），跟着前车原来的速度走。在它里面算，损失的也是$3.0\times10^4\,\mathrm J$。

## 常见误区

- 「碰撞中:term[动量]{id="physics.newtonian-mechanics.momentum"}守恒，:term[动能]{id="physics.newtonian-mechanics.kinetic-energy"}也就守恒。」只有:term[弹性碰撞]{id="physics.newtonian-mechanics.elastic-collision"}的动能才守恒。两团橡皮泥粘在一起时，:term[动量守恒]{id="physics.newtonian-mechanics.conservation-of-momentum"}，动能却少了。
- 「弹性碰撞中，两个物体各自的动能都不变。」不变的是总动能。台球正碰以后，一个球的动能全部交给了另一个。
- 「被撞的物体，:term[速度]{id="physics.newtonian-mechanics.velocity"}不会超过撞它的物体原来的速度。」很轻的物体被弹性碰撞撞出去，速度接近$2v_1$，见讲解里的特例。
