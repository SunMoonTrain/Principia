---
id: physics.optics.total-internal-reflection
title: |
  全反射与光纤
goal: |
  会求全反射的临界角，并解释光纤怎样把光约束在里面传播。
prerequisites: [physics.optics.reflection-refraction]
minutes: 59
summary: |
  光从折射率大的一侧射到界面，入射角超过临界角就全部反射。
status: reviewed
---

## 这一节要回答的问题

一面好的银镜，每照一次也要吃掉大约$2\%$的光。来回照上两百次，剩下的就不到$2\%$了。

光纤是一根和头发差不多细的玻璃丝，外面没有镀银。光在里面走一千米，可以在侧壁上反射上百万次，到了另一头却还剩下大半。这是一面什么样的镜子？

## 讲解

### 临界角

光从水、玻璃射向空气时，${n_1>n_2}$。由:term[折射定律]{id="physics.optics.law-of-refraction"}（law of refraction）${n_1\sin\theta_1=n_2\sin\theta_2}$，折射角比入射角大。入射角增大时，折射角先到达$90^\circ$，折射光线贴着界面射出。

::anchor{id="def-critical-angle"}
光从:term[折射率]{id="physics.optics.refractive-index"}（refractive index）较大的介质射向折射率较小的介质（${n_1>n_2}$），折射角等于$90^\circ$时的入射角$\theta_{\mathrm c}$叫作:term[临界角]{id="physics.optics.critical-angle"}（critical angle），${\sin\theta_{\mathrm c}=\frac{n_2}{n_1}}$。

读法：入射角到了这么大，折射光就只能贴着界面走。

为什么这样定义：入射角超过$\theta_{\mathrm c}$时，折射定律要求${\sin\theta_2>1}$，没有哪个折射角满足。所以$\theta_{\mathrm c}$是有没有折射光的分界。

外面是空气时，折射率$1.50$的玻璃，临界角约是$41.8^\circ$。钻石的折射率约是$2.42$，临界角只有约$24.4^\circ$。水的临界角，第 3 题要用到。

边界情况：光从折射率较小的一侧射来，或者两边折射率相同，就没有临界角。不管入射角多大，总有折射光。

### 全反射

::anchor{id="def-tir"}
光从:term[折射率]{id="physics.optics.refractive-index"}较大的介质射向折射率较小的介质，后一种介质透明、又足够厚。入射角大于:term[临界角]{id="physics.optics.critical-angle"}时，光在界面上全部反射、没有折射光，这种现象叫作:term[全反射]{id="physics.optics.total-internal-reflection"}（total internal reflection）。

读法：超过临界角，界面就成了一面不吃光的镜子。

为什么这样定义：一般的反射只反射一部分光。入射角快到临界角时，折射光很快变弱。到了临界角就一点不剩，反射光带走入射光的全部能量。英文名里的 internal 是说，光要从折射率较大的「里面」射向较小的「外面」。

边界情况：这时光其实并非一点也不进入第二种介质。界面另一侧有一层很薄的场，沿界面传播，平均下来不把能量带走，离开界面越远越弱。入射角比临界角大出不少时，这一层的厚度和波长差不多。越靠近临界角，它伸得越深。

把另一块玻璃移到离界面这么近的地方，一部分光就会穿过去。所以上面要求后一种介质足够厚。这些结论怎样算出来，见[界面上的反射与折射：菲涅耳公式](lesson:physics.electromagnetism.fresnel-equations)。

金属镜面总要吸收一部分光，全反射却不吸收。所以潜望镜、望远镜里常用直角棱镜代替平面镜。光从一个直角边垂直射入，射到斜边上全部反射，方向转过$90^\circ$（例 1）。

常见的一种双筒望远镜，两块物镜（objective）隔得比两只眼睛还宽，镜筒中间拐了一道弯。弯里藏着两块直角棱镜，这是波罗（Ignazio Porro）1854 年的专利。物镜成的像上下、左右都颠倒，要靠它们翻正（见[透镜组与光学仪器](lesson:physics.optics.optical-instruments)）。

这一回，光从斜边垂直射入，在两个直角边上各反射一次，掉头射出来。光转弯的平面竖着，就只对调上下，不动左右。所以第二块要转过$90^\circ$，让光再掉一次头，专管对调左右。两块要是朝同一个方向放，上下对调两次，等于没动。

光射到直角边上，入射角都是$45^\circ$，超过了玻璃的临界角，所以四次都是全反射，用不着镀银。

水面也能当这样的镜子。由:term[光路可逆]{id="physics.optics.reversibility"}（principle of reversibility），天空射进水里的光，和法线的夹角都不超过临界角。所以从水下仰望，整个天空都挤在一个圆锥里，圆锥的半顶角就是临界角。头顶因此有一个明亮的圆圈（第 3 题）。

圆锥以外，射进眼睛的是水下物体发出的光。它们射到水面上的入射角超过临界角，全部反射，水面就像镜子一样映出水下的景物。

### 光纤

1842 年，瑞士的科拉东（Jean-Daniel Colladon）发表了一个实验。他让光从水箱侧面射进流出的水柱。光在水柱的表面上一次次:term[全反射]{id="physics.optics.total-internal-reflection"}，跟着弯曲的水柱一路走，水流落到哪里，哪里就亮。

光纤（optical fiber）用的是同一个道理，只是把水柱换成了玻璃丝。

::anchor{id="def-core-cladding"}
光纤中心传光的部分叫作:term[纤芯]{id="physics.optics.fiber-core"}（core），外面包着的一层:term[折射率]{id="physics.optics.refractive-index"}稍小的玻璃叫作:term[包层]{id="physics.optics.cladding"}（cladding）。

读法：光走在纤芯里，包层把它拦住。

为什么这样定义：光要在纤芯和包层的界面上全反射，包层的折射率就必须比纤芯小。纤芯外面直接是空气，也能全反射。那为什么还要多包一层玻璃，见第 8 题。

边界情况：两者的折射率通常只差百分之一左右，:term[临界角]{id="physics.optics.critical-angle"}有八十多度。所以只有和光纤的轴夹角很小的光，才能传下去。

开头问的那面镜子，就是纤芯和包层的界面。设纤芯的直径是$50\,\mu\mathrm m$，光线和轴成$5^\circ$。它每往前走约$0.57\,\mathrm{mm}$就反射一次，走一千米要反射一百七十多万次。

界面光滑时，每次都是全反射，能量一点不少，反射多少次都一样。光走远了仍会变弱，那主要是玻璃本身的吸收和散射造成的，不是反射造成的。

::anchor{id="def-numerical-aperture"}
光从空气射到一根直的光纤的端面上，光线在过轴的平面里。能在纤芯里靠全反射一直传下去的最大入射角$\theta_{\max}$，叫作光纤的接收角（acceptance angle），$\sin\theta_{\max}$叫作光纤的:term[数值孔径]{id="physics.optics.numerical-aperture"}（numerical aperture，NA）。

读法：端面前有一个半顶角为$\theta_{\max}$的圆锥，从圆锥里射到端面中心的光才收得进来。

为什么这样定义：数值孔径越大，圆锥越宽，光纤从光源收集的光越多。

边界情况：不在过轴平面里的光线，绕着轴一圈圈往前走，条件要另算，这里不讨论。

::anchor{id="thm-numerical-aperture"}
定理（光纤的数值孔径）：纤芯和包层的折射率分别为$n_1$、$n_2$（${n_1>n_2}$），端面外是空气，${\sqrt{n_1^2-n_2^2}\le1}$，那么${\mathrm{NA}=\sin\theta_{\max}=\sqrt{n_1^2-n_2^2}}$。

:::proof
**证明思路**：光在端面上折射一次，进到纤芯里，再射到纤芯和包层的界面上。收得进来的最斜的那条光线，在界面上的入射角恰好等于临界角。

端面上用一次:term[折射定律]{id="physics.optics.law-of-refraction"}，界面上用一次临界角的式子，再消去纤芯里的角度，就得到结论。完整的推导见第 5 题，那里端面外还可以不是空气。
:::

读法：数值孔径只由两种折射率决定，和光纤的粗细无关。

边界情况：算出的$\sqrt{n_1^2-n_2^2}$也可以大于$1$，正弦却取不到这样的数。这意味着什么，见第 5 题。

光纤可以弯，但不能弯得太急（第 8 题）。不同角度的光线，在纤芯里走的路程不同。同时射进去的光，到达另一端的时间就有先有后（第 6 题）。

更细致地看，光是波。纤芯里只有某些特定的场的分布能稳定地传下去，每一种这样的分布是一个模（mode）。电磁学里，金属管中也有这样的模（见[波导](lesson:physics.electromagnetism.waveguides)）。

::anchor{id="def-single-mode-fiber"}
纤芯细到只有几个波长、两种折射率又相差很小时，光纤里只剩一个模能传播。这样的光纤叫作单模光纤（single-mode fiber），能传许多个模的叫作多模光纤（multimode fiber）。

读法：多模光纤里，光有许多种走法。单模光纤里，只有一种。

为什么这样定义：光线一条条反射的画面，在多模光纤里大致还能用。纤芯只有几个波长粗时，就得把光当成波来算。

边界情况：同一根光纤，对波长较长的光是单模的，对波长短得多的光又可以是多模的。

康宁公司的 SMF-28 是一种单模光纤。它的纤芯直径是$8.2\,\mu\mathrm m$，包层直径是$125\,\mu\mathrm m$，数值孔径是$0.14$。

光纤能走多远，要看玻璃有多透明。1966 年，高锟（Charles Kao）和霍克汉姆（George Hockham）指出，当时玻璃里的损耗主要来自杂质。提纯以后，可以降到每千米$20$分贝（decibel，dB）以下，足够用来通信。

衰减$X\,\mathrm{dB}$，是说光的功率降到原来的$10^{-X/10}$。$20\,\mathrm{dB}$就是只剩$1\%$。

1970 年，美国康宁公司做出了损耗约$17\,\mathrm{dB/km}$的石英光纤。现在长途通信用的光纤，对波长$1550\,\mathrm{nm}$的光，损耗约为$0.2\,\mathrm{dB/km}$。光走$100\,\mathrm{km}$，还剩$1\%$。高锟因为这项工作获得了 2009 年的诺贝尔物理学奖。

## 几何图像

![左：水下一点 S 发出的光射到水面上，入射角小于临界角的光折射到空气里，等于临界角的贴着水面射出，大于临界角的全部反射回水里；右：光纤的纤芯外面包着折射率较小的包层，从端面射入、在接收角以内的光，在纤芯和包层的界面上一次次全反射，沿光纤传下去](tir-fiber.svg)

左图的点光源$S$在水下，它发出的光有三种去处。竖直向上和斜得不太厉害的几条，折射到空气里，越斜折射得越厉害。沿:term[临界角]{id="physics.optics.critical-angle"}射出的那条，贴着水面走。更斜的发生:term[全反射]{id="physics.optics.total-internal-reflection"}，回到水里。

右图的光纤为了看清，画得夸大了。:term[纤芯]{id="physics.optics.fiber-core"}、:term[包层]{id="physics.optics.cladding"}的:term[折射率]{id="physics.optics.refractive-index"}按$1.50$和$1.30$画，光线和轴的夹角也偏大。真实光纤里的光线，几乎平行于轴。

:::anim{component="function-plot"}
range: { x: [1.30, 1.70], y: [0, 90] }
functions:
  - expr: "asin(min(1, sqrt(c^2 - x^2)))*180/pi"
    label: |
      接收角$\theta_{\max}$（度）
sliders:
  - name: c
    min: 1.40
    max: 1.70
    step: 0.005
    default: 1.48
    label: |
      纤芯的折射率$n_1$
:::

横轴是包层的折射率$n_2$（图上写作 x），纵轴是光纤的接收角（图上写作 y）。包层的折射率越接近纤芯，接收角越小。$n_2$等于$n_1$时，接收角降到零。$n_2$再大，就不能靠全反射导光，曲线在那里断开。

纤芯的折射率调得很大、包层的取得很小时，$\sqrt{n_1^2-n_2^2}$会超过$1$，图上一律画在$90^\circ$处。

## 例题

### 例 1　潜望镜里的棱镜

有的潜望镜用等腰直角棱镜代替平面镜。设棱镜玻璃的:term[折射率]{id="physics.optics.refractive-index"}是$1.50$，光垂直于一个直角边射入。

（1）光射到斜边上会怎样？

（2）潜望镜漏了水，棱镜泡在水里，水的折射率取$1.33$。结果有什么不同？

**为什么想到这么做**：光垂直射入时不偏折，射到斜边上的入射角由几何关系得出。再和:term[临界角]{id="physics.optics.critical-angle"}比较。

**推导**：（1）光垂直于直角边射入，方向不变。斜边和直角边成$45^\circ$，所以光射到斜边上的入射角是$45^\circ$。玻璃和空气之间的临界角是

$$
\arcsin\frac1{1.50}\approx41.8^\circ .
$$

$45^\circ$大于它，发生:term[全反射]{id="physics.optics.total-internal-reflection"}。光转过$90^\circ$，从另一个直角边垂直射出。

（2）玻璃和水之间的临界角是

$$
\arcsin\frac{1.33}{1.50}\approx62.5^\circ .
$$

$45^\circ$小于它，大部分光折射到水里，棱镜不再像镜子。同一块玻璃，泡进水里就不灵了。全反射看的是两边折射率之比，不只是玻璃本身。

### 例 2　光纤能收下多大一束光

一种光纤的:term[纤芯]{id="physics.optics.fiber-core"}:term[折射率]{id="physics.optics.refractive-index"}是$1.48$，:term[包层]{id="physics.optics.cladding"}折射率是$1.46$。要用透镜把激光会聚到它的端面上，得先知道光束最宽能张多大的角。求它的:term[数值孔径]{id="physics.optics.numerical-aperture"}和接收角。

**为什么想到这么做**：直接用${\mathrm{NA}=\sqrt{n_1^2-n_2^2}}$，再取反正弦。

**推导**：先算数值孔径，再求角度。

$$
\mathrm{NA}=\sqrt{1.48^2-1.46^2}=\sqrt{0.0588}\approx0.242,\qquad \theta_{\max}=\arcsin0.242\approx14.0^\circ .
$$

光要从端面前一个半顶角$14^\circ$的圆锥里射来，才能被光纤收下。会聚得太急的光束，外圈的光进了端面，也会从纤芯的侧面漏到包层里。

两种折射率只差约$1.4\%$，数值孔径却有$0.24$。这是因为要开平方，$0.0588$开方以后，比原来大得多。

## 常见误区

- 「光从空气射向水，入射角足够大时也会:term[全反射]{id="physics.optics.total-internal-reflection"}。」光从:term[折射率]{id="physics.optics.refractive-index"}较大的介质射向折射率较小的介质，才可能发生全反射。从空气射向水，总有折射光。
- 「全反射时光一点也不进入第二种介质。」界面另一侧有一层很薄的场，只是不把能量带走。另一块玻璃靠得足够近时，光能穿过去。
- 「光纤外面要镀银，光才能被管壁反射着传过去。」光纤靠的是:term[纤芯]{id="physics.optics.fiber-core"}和:term[包层]{id="physics.optics.cladding"}界面上的全反射，不用金属。金属每反射一次都要吸收一点光，反而传不远。
- 「纤芯和包层的折射率差越大越好。」差大了，:term[数值孔径]{id="physics.optics.numerical-aperture"}大，收光多。可是光线能走得更斜，各条光线的路程也差得更多（第 6 题）。
