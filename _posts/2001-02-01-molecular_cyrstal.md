---
last_modified_at: 2026-12-25
layout: post
date: 2026-12-20
title: Molecular crystallization
field: Crystal engineering
order: 1
frame: 2
art: crystal
scene: step
cover: step
image: /assets/figures/step.webp
legend: Theophylline at a crystal step
alt: A single theophylline molecule in gold at the edge of a stepped blue crystal
description: How can the same molecule speed up crystal growth in one solution and slow it down in another? I follow molecules from the liquid into the lattice.
credit: JACS Au (first author) · JACS
movies:
  - [assembly, "Urate ions assemble around riboflavin in solution."]
  - [adsoprtion, "Metadynamics samples the approach of one molecule to a crystal face."]
  - [assembly2, "Solute molecules and modifiers assemble at a crystal surface."]
  - [growth, "Enhanced sampling follows the growth of an ordered layer."]
  - [cmumd, "Constant chemical potential MD controls the solute concentration near the interface."]
---

<section class="chapter" id="molecules">
  <header><span class="meta">01</span><h2>Molecules</h2></header>
  <div markdown="1">

Moving a single proton can change how a molecule fits into a crystal. I study these naturally occurring variants alongside impurities and additives we design to change how crystals grow.

<figure class="loop">
  <a href="/assets/loops/forms.webp"><img src="/assets/loops/forms.webp" alt="Two aligned forms of urate with a proton on different nitrogen atoms" width="1410" height="566"></a>
  <figcaption>Urate tautomers aligned on their heavy atoms. The proton in gold occupies a different nitrogen site in each form.</figcaption>
</figure>

  </div>
</section>

<section class="chapter" id="in-solution">
  <header><span class="meta">02</span><h2>In solution</h2></header>
  <div markdown="1">

Why does a little riboflavin speed up urate crystallization while a larger dose slows it down? In **molecular dynamics (MD)** simulations, I saw urate ions stack against both faces of riboflavin in an arrangement that resembles the crystal.

{% include loop.html id="rib" alt="A simulation box of urate ions and a close-up of urate near riboflavin" caption="Two views of the same solution trajectory. The box shows self-assembly. The close-up follows riboflavin (orange) and nearby urate ions (blue) on either side of its rings." %}

Changing the side chain helped us [design more effective growth promoters](https://doi.org/10.1021/jacsau.6c00140). Experiments confirmed the ranking I predicted. At higher concentrations, binding in solution and interference with moving steps help explain [the switch to inhibition](https://doi.org/10.1021/jacs.4c14629).

  </div>
</section>

<section class="chapter" id="at-the-interface">
  <header><span class="meta">03</span><h2>At the interface</h2></header>
  <div markdown="1">

Can an ion bind tightly and still get in the way of growth? In [our urate study](https://doi.org/10.1021/acs.jpcc.5c05418), the minor tautomer often adsorbed in an orientation that did not fit the next crystal layer.

{% include detail.html name="interface" alt="Blue and green urate ions on the (010) face with enlarged aligned and misaligned examples below" caption="The side view and the (010) face show the same frame with both tautomers present. The OVITO close-ups below come from separate simulations. The major tautomer (blue) aligns with the lattice, while the minor tautomer (green) sits at an angle in this example." %}

We next explored how the geometry of an interface affects growth. In [theophylline monohydrate](https://doi.org/10.1021/jacs.6c16320), we asked how a defect at a step can interrupt growth and allow it to restart.

  </div>
</section>

<section class="chapter" id="inside-the-solid">
  <header><span class="meta">04</span><h2>Inside the solid</h2></header>
  <div markdown="1">

What happens when an impurity takes the place of a host molecule? At MIT, I study how the surrounding lattice accommodates that substitution and what determines whether the impurity stays in the solid. Here I use the [crystal structure of salicylic acid](https://doi.org/10.1107/S0365110X53000752) as the host.

{% include detail.html name="impurity" alt="A salicylic acid crystal with one anthranilic acid molecule highlighted in orange and blue" caption="One anthranilic acid molecule replaces a salicylic acid molecule in a 24-site supercell. Orange marks the guest’s carbon atoms and blue marks its nitrogen. OVITO rendering of a proposed substitution before relaxation." %}

I use **periodic density functional theory (DFT)** to compare crystal packings and **phonon calculations** to study lattice vibrations. **Ab initio molecular dynamics (AIMD)** gives me a view of thermal motion. **Machine-learned potentials (MLPs)** let me follow larger systems over longer times.

  </div>
</section>
