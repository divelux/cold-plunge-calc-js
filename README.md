# cold-plunge-calc

Tiny JavaScript helpers (no dependencies, CommonJS + TypeScript types) for the numbers you need when you run a cold plunge at home:

- `iceNeeded()` — pounds or kilograms of ice (and bags) to cool the water from tap temperature to a target, from an energy balance with the heat of fusion of ice.
- `tubVolume()` — round, rectangular or oval tub: volume to the brim, how much water to pour so it reaches your shoulders once you sit in it, water weight and floor load.
- `chillerCost()` — electricity cost of a chiller per month and year, with U.S. EIA residential prices for all 50 states and DC bundled.

These are the formulas behind the free [cold plunge volume calculator](https://diveluxwellness.com/tools/cold-plunge-volume-calculator/) and its sibling tools by DIVELUX Wellness. The test suite cross-checks every function against the Python package [`coldplunge-calc`](https://github.com/divelux/coldplunge-calc) on 6,000 random inputs.

```js
const { iceNeeded, tubVolume, chillerCost } = require('cold-plunge-calc');

iceNeeded(100, 65, 50, { bag: 10, pricePerBag: 3 });
// { ice: 91.0, iceUnit: 'lb', bags: 10, cost: 30, waterRise: 10.9, ... }

tubVolume('rect', 28, 24, { length: 60, width: 26, bodyWeight: 180 });
// { fill: ..., fillDepth: ..., floorLoad: ..., volumeUnit: 'gal', ... }

chillerCost(600, 8, { state: 'Texas' });
// { kwhDay: 4.8, costMonth: 23.22, costYear: 278.74, centsPerKwh: 15.91 }
```

Pass `{ units: 'metric' }` for liters, °C, kg and cm.

## Assumptions

Water 4.18 kJ/kg·°C, ice 2.05 kJ/kg·°C, melting 333.55 kJ/kg; bagged ice at 25 °F unless you give `iceTemp`; 20 % extra heat for the tub, air and your body unless you give `loss`. A body displaces about 0.9 × its weight in water. Ice alone can't get water much below about 33 °F (`belowIceLimit`). Electricity: EIA Electric Power Monthly, Table 5.6.A, residential, September 2026 (preliminary) — your own bill beats a state average, pass `centsPerKwh`.

## Safety

For general education only, not medical advice. Talk to your doctor before cold or heat exposure, especially if you have a heart condition, high blood pressure, are pregnant, or have Raynaud's. Short sessions first, head above water, not alone and not after alcohol. Chillers: follow the manual, GFCI outlet, no extension cords.

MIT © DIVELUX Inc., Irvine, California
