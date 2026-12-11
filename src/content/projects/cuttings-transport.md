---
title: Cuttings transport in an inclined annulus
summary: An illustrative CFD–DEM study outline for examining fluid–particle interactions and cuttings bed formation.
category: Computational Simulation
example: true
---

This example outlines a possible simulation study. It records no completed project, field measurements, or simulation results.

## Study question

How could annular velocity and well inclination influence the distribution of cuttings in an inclined annulus?

<img src="../../images/drilling-rig.webp" alt="Illustrative land drilling rig" width="1200" height="800" loading="lazy">

## Model inputs

| Input | How it could be represented |
| --- | --- |
| Annular geometry | Inner and outer boundaries with specified dimensions |
| Particle size | Distribution based on the study assumptions |
| Fluid properties | Density and an appropriate rheology model |
| Output measures | Bed height, solids concentration, and pressure drop |

For concentric annular flow, the bulk velocity is the volumetric flow rate divided by the cross-sectional area.

$$
U = \frac{4Q}{\pi(D_o^2-D_i^2)}
$$

## Further reading

- [ANSYS Fluent](https://www.ansys.com/products/fluids/ansys-fluent)
- [Altair EDEM](https://altair.com/edem)
