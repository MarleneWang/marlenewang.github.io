---
title: Cuttings transport in an inclined annulus
summary: A CFD–DEM study outline for examining fluid–particle interactions and cuttings bed formation in deviated wells.
category: Computational Simulation
example: true
featured: true
thumbnail:
  path: images/annulus-schematic.svg
  alt: Diagram of the flow region between the inner pipe and outer wall
  caption: Concentric annulus cross-section
topics: [CFD–DEM Coupling, Cuttings Transport, Deviated Wells, Multiphase Flow]
relatedArticles: [annular-velocity]
---

## Project overview

This illustrative case outlines a possible CFD–DEM study for an inclined wellbore annulus. Project scope, personal responsibilities, and results are pending confirmation.

## Background and engineering problem

In deviated wells, cuttings can settle along the low side of the annulus. Bulk circulation velocity provides a useful reference, while local flow, particle properties, and well inclination also influence the formation and movement of a bed.

## Objectives

- Examine how annular velocity and inclination could influence the distribution of cuttings.
- Identify suitable indicators for comparing bed formation and transport across modeled conditions.

## Methodology

A prospective model could pair a CFD representation of the drilling fluid with a discrete element model of the cuttings. Candidate inputs and outputs are outlined below.

| Model input | How it could be represented |
| --- | --- |
| Annular geometry | Inner and outer boundaries, inclination, and eccentricity |
| Particle size | A distribution based on documented study assumptions |
| Fluid properties | Density and an appropriate rheology model |
| Output measures | Bed height, solids concentration, and pressure drop |

For a concentric annulus, flow rate $Q$ and diameters $D_o$ and $D_i$ give a bulk reference velocity.

$$
U = \frac{4Q}{\pi(D_o^2-D_i^2)}
$$

## Tools and technologies

- **ANSYS Fluent** for the fluid phase.
- **Altair EDEM** for particle contacts and motion.
- **CFD–DEM coupling** to study fluid–particle interaction in multiphase flow.

## Technical figure

<figure class="technical-figure">
  <img src="../../images/annulus-schematic.svg" alt="Concentric annulus cross-section showing the outer wall, the inner wall, and the flow region between them" width="640" height="380" loading="lazy" decoding="async">
  <figcaption>Concentric geometry schematic. Dimensions and operating conditions are omitted.</figcaption>
</figure>

## References

- [ANSYS Fluent](https://www.ansys.com/products/fluids/ansys-fluent)
- [Altair EDEM](https://altair.com/edem)
