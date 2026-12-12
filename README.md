<div align="center">

# HeatNet

### Cycling networks under heat stress

**Low-traffic-stress cycling networks · 23 European cities · 2024 weather**

[Project overview](https://scholarhaozheng.github.io/HeatNet/) · [Research framework](docs/assets/heatnet-framework.svg) · [Hao Zheng](https://github.com/scholarhaozheng)

</div>

HeatNet investigates how heat stress affects cycling-network connectivity and access to destinations, and where limited cooling resources could protect those connections. The research design connects local thermal conditions with road-level exposure, network service and feasible adaptation measures.

## Research question

If roads with excessive heat stress become unavailable, how much connectivity and destination access is lost, and where should limited cooling resources be invested?

The Universal Thermal Climate Index (UTCI) combines air temperature, humidity, wind and radiation. Local mean radiant temperature (MRT) captures sun–shade differences and provides a link between urban form, cooling interventions and thermal conditions.

## Study design

<a href="docs/assets/heatnet-framework.svg"><img src="docs/assets/heatnet-framework.svg" alt="HeatNet research framework: local thermal conditions become road exposure and threshold networks, then connectivity, access and routes are evaluated. Fixed cooling locations update urban form before the thermal and network calculations are repeated." width="100%"></a>

*Research schematic.*

| Stage | Inputs and analysis | Output |
| --- | --- | --- |
| **Screen dates** | Hourly ERA5-HEAT background UTCI. Select candidate local dates whose daily maximum exceeds 26°C, with limited checks on non-selected dates. | Study dates |
| **Model local heat** | Weather, buildings, terrain, canopy and surface properties on a 2 m grid. Resolve shading and radiation, calculate MRT and apply the standard UTCI function. | Grid UTCI by study time |
| **Grid to road** | Divide roads into segments no longer than 10 m and sample UTCI at each midpoint. Calculate a length-weighted mean over valid samples and record coverage. | Road–time UTCI table |
| **Build networks** | Apply 26, 32, 38 and 46°C thresholds to the same road–time values, each starting from the intact cycling network. | Four networks per study time |
| **Evaluate service** | Compare connectivity, destination accessibility, route availability and detour with the intact network. | Changes in network service |

### Road exposure and threshold scenarios

Road UTCI is the length-weighted mean over valid sample segments. Coverage is the valid represented length divided by the original road length. Both accompany each road–time record.

A valid road is constrained when its mean UTCI is **strictly greater than** the selected threshold. All four scenarios use the same thermal-model output. Each starts from the intact network at that time, with no accumulation of exclusions across dates.

| UTCI threshold | Heat-stress scenario |
| --- | --- |
| >26°C | Moderate or greater |
| >32°C | Strong or greater |
| >38°C | Very strong or greater |
| >46°C | Extreme |

These scenarios use reference-person heat-stress classes. Their thresholds do not represent measured cyclist decisions or safety limits.

## Network-service analysis

- **Connectivity:** largest connected component or region, relative losses, full degradation curves, 80% / 50% / 20% points, largest one-step drop, initial and dynamic unique links, marginal effects and overlap.
- **Destination access:** weighted destinations within 10-, 15- and 20-minute budgets and population-weighted accessibility, compared using consistent budgets.
- **Route opportunities:** modelled origin–destination route loss and availability; detour is evaluated among routes that remain available, with explicit denominators.
- **Matched references:** 500 count-matched and 500 approximately length-matched random exclusion sets.
- **Comparison and robustness:** city differences and enrichment, sensitivity to dates, grids, road aggregation and thermal assumptions, and comparison with earlier heat indicators.

Fixed-threshold scenarios and full degradation curves address separate comparisons. Origin–destination inputs describe modelled opportunities.

## Cooling-plan evaluation

Cooling scenarios prioritize canopy interventions and also consider feasible shade and material changes. Tree locations, spacing, width and heights are specified while retaining existing buildings and trees. Candidate plans use a common feasible set with **1% and 2% road-length limits**.

For each feasible plan, hold intervention locations fixed across study dates. The comparison holds weather, dates, study times and UTCI thresholds constant, then recalculates stages 2–5 for the original and modified urban form.

<a href="docs/assets/heatnet-cooling.svg"><img src="docs/assets/heatnet-cooling.svg" alt="Paired schematic street sections: the existing street and a canopy intervention share the same buildings and solar direction. Changed shade and radiation are recalculated before MRT, UTCI and network service are evaluated." width="100%"></a>

*Canopy intervention schematic; thermal and network effects require recalculation.*

Evaluation measures include UTCI change, access and route recovery, and benefit per unit of construction. Road length is a construction constraint rather than a monetary cost estimate.

## Study status

Research design with planned scenario analyses. Road values in the threshold example are illustrative.

## Background references

- [SOLWEIG: Mean radiant temperature](https://umep-dev.github.io/solweig/physics/tmrt/)
- [Copernicus: ESOTC 2024 data and methods](https://climate.copernicus.eu/esotc/2024/about-data)
- [Bröde et al.: Deriving the operational procedure for UTCI](https://doi.org/10.1007/s00484-011-0454-1)
- [USGS: Landsat Collection 2 surface temperature](https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature)

## Researcher

**Hao Zheng** · [Research profile](https://github.com/scholarhaozheng)

© 2026 Hao Zheng. All rights reserved. See [Rights](RIGHTS.md).
