---
title: Cuttings transport in an inclined annulus
summary: Master’s research in fluid mechanics on cuttings transport and bed formation in deviated wells using coupled CFD and discrete element modeling.
category: Computational Simulation
featured: true
thumbnail:
  path: images/annulus-schematic.svg
  alt: Diagram of the flow region between the inner pipe and outer wall
  caption: Concentric annulus cross-section
topics: [CFD–DEM Coupling, Cuttings Transport, Deviated Wells, Solid–Fluid Two-Phase Flow]
relatedArticles: [annular-velocity]
---

## Research background

This project grew out of my master’s research in fluid mechanics. In deviated wells, cuttings can accumulate along the low side of the annulus. The interaction between the circulating fluid and the particles helps explain how beds form and move.

## Research objectives

The research focuses on understanding cuttings transport and cuttings bed formation in inclined wellbores, with particular attention to the interaction between the fluid and solid phases.

## Methodology

The computational approach couples **ANSYS Fluent** for the fluid phase with **Altair EDEM** for the particles. CFD–DEM allows the flow field and particle motion to interact in the same model.

## Numerical model

A reference quantity for concentric annular flow is its cross-sectional average velocity. For volumetric flow rate $Q$ and outer and inner diameters $D_o$ and $D_i$, respectively,

$$
U = \frac{4Q}{\pi(D_o^2-D_i^2)}.
$$

| Model component | Role in the analysis |
| --- | --- |
| Annular geometry | Defines the flow passage and the orientation of the wellbore |
| Fluid phase | Represents the flow carrying the cuttings |
| Solid phase | Represents individual particles and their contacts |
| Coupling | Accounts for interaction between the phases |

<!-- Add the confirmed Simulation Setup, Results and Discussion, and My Contributions sections here. Publish numerical values and figures after confirming what may be shared. -->

## Technical figure

<figure class="technical-figure">
  <img src="../../images/annulus-schematic.svg" alt="Concentric annulus cross-section showing the outer boundary, the inner boundary, and the flow region between them" width="640" height="380" loading="lazy" decoding="async">
  <figcaption>Reference geometry schematic. Dimensions and operating conditions are omitted.</figcaption>
</figure>

## References

- [ANSYS Fluent](https://www.ansys.com/products/fluids/ansys-fluent)
- [Altair EDEM](https://altair.com/edem)
