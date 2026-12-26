---
last_modified_at: 2026-12-25
layout: post
date: 2026-12-20
title: Superlattices & gels
field: DNA-functionalized nanoparticles
order: 3
frame: 3
art: dna
cover: dna
image: /assets/figures/dna.webp
legend: DNA-coated nanoparticles
alt: Gold and blue DNA strands extending from the surfaces of two nanoparticles
description: I study how chains on a nanoparticle’s surface determine whether particles assemble into an ordered crystal or a stretchable network.
credit: Soft Matter (first author) · PNAS
movies:
  - [streching, "A nanoparticle network stretches at constant volume."]
  - [shear, "Functionalized particles rearrange under shear."]
  - [colloid_explicit, "Assembly in two dimensions with explicit surface chains."]
  - [colloid_implicit, "Particle assembly with the chains represented by effective interactions."]
  - [mpcd, "A flowing solvent drives colloids in a multiparticle collision dynamics simulation."]
---

<section class="chapter" id="surface-chains">
  <header><span class="meta">01</span><h2>Surface chains</h2></header>
  <div markdown="1">

The DNA sequence sets which particles can bind. Temperature changes how strongly they attract. In my **coarse-grained molecular dynamics** simulations, the two particles carry complementary seven-base tips on four-thymine spacers.

<figure class="strands" aria-label="Complementary DNA tips read from each particle toward the gap">
  <div class="sequence"><i>A</i><code>TTTT</code><strong>GTCTACC</strong></div>
  <div class="sequence reverse"><strong>CAGATGG</strong><code>TTTT</code><i>B</i></div>
  <figcaption>The two tips align in opposite directions. Each sequence is read from the particle outward.</figcaption>
</figure>

{% include loop.html id="brushes" alt="Surface DNA strands on two neighboring nanoparticles" caption="Coarse-grained molecular dynamics. The camera follows the same two DNA-coated particles as their separation changes. Gold highlights cytosine and guanine sites." %}

In a separate calculation, I used **replica exchange** to estimate the **potential of mean force** at several temperatures. Warming the system makes the minimum shallower and shifts the preferred separation outward.

{% include detail.html name="pair" format="svg" alt="Pair free energies at three reduced temperatures" caption="Replica exchange and weighted histograms. From T* = 0.245 to 0.264 the sampled minimum shifts from 27.5 to 31.5 σ. Each curve uses its five farthest plotted points as the reference." %}


  </div>
</section>

<section class="chapter" id="forward-design">
  <header><span class="meta">02</span><h2>Forward design</h2></header>
  <div markdown="1">

The same four complementary bases can bind at different distances depending on where they sit along a strand. In [our DNA design study](https://doi.org/10.1073/pnas.2302037120), we moved those bases toward the particle. The attraction shifted inward while the range of brush repulsion stayed nearly constant.

{% include dna-design.html %}

The balance between these two distances changes how many neighbors can fit around a particle. As the repulsive range grew relative to the attractive range, our simulations produced progressively more open crystals.

  </div>
</section>

<section class="chapter" id="inverse-design">
  <header><span class="meta">03</span><h2>Inverse design</h2></header>
  <div markdown="1">

For [inverse design](https://doi.org/10.1039/d5me00129c), we start from a target lattice and optimize four interaction parameters. For like and unlike pairs, we adjust the interaction length σ and the attraction strength λ.

{% include detail.html name="inverse" alt="Target lattices, trial and target radial distributions, and iterative optimization of interaction length and attraction strength" caption="Relative entropy optimization, shown schematically. The example radial distribution functions compare a square lattice with a stretched trial lattice. The curves at right show how changing σ and λ moves and deepens the potential well." %}

Each simulation gives us a **radial distribution function (RDF)** for each pair type. In **relative entropy optimization**, differences between the simulated and target RDFs determine how we update the parameters. We then simulate the new potential and check how closely the structure matches the target.

  </div>
</section>

<section class="chapter" id="colloidal-gels">
  <header><span class="meta">04</span><h2>Colloidal gels</h2></header>
  <div markdown="1">

Particles can form a network that stretches and breaks. In my [Soft Matter study](https://doi.org/10.1039/d4sm01301h), I compared chains grafted to particles with free linkers that can bridge them. At matched interaction strength and particle volume fraction, the linked gels failed at smaller strains even though the two networks sustained similar peak stresses.

{% include loop.html id="tension" alt="A stretched nanoparticle gel and a schematic stress response that advances with the simulation" caption="The gel and extension ratio come from a constant-volume simulation. The marker follows the box length in each frame. The stress curve is schematic and has no measured stress values." %}

  </div>
</section>
