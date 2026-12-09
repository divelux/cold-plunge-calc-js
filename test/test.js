// Cross-check with the Python package coldplunge-calc (same author) on random inputs, plus a few fixed examples.
const assert = require('assert'); const { execFileSync } = require('child_process'); const path = require('path');
const c = require('..');
const r = c.iceNeeded(100, 65, 50, { bag: 10, pricePerBag: 3 });
assert(Math.abs(r.ice - 91.0038) < 1e-3 && r.bags === 10 && r.cost === 30);
assert.strictEqual(c.chillerCost(500, 10, { state: 'California' }).centsPerKwh, 30.86);
assert.strictEqual(Object.keys(c.stateRates().states).length, 51);
assert.throws(() => c.chillerCost(600, 30));
const py = process.env.PY_SRC;
if (py) {
  let seed = 11; const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; };
  const cases = [];
  for (let i = 0; i < 2000; i++) {
    const us = i % 2 === 0, t1 = us ? rnd(55, 85) : rnd(12, 30);
    cases.push(['ice', us, rnd(20, 300), t1, us ? rnd(33, t1 - 1) : rnd(0.6, t1 - 0.5), us ? rnd(-5, 31) : rnd(-20, 0), rnd(0, 0.5)]);
    cases.push(['vol', us, ['round', 'rect', 'oval'][i % 3], us ? 30 : 80, us ? 24 : 64, rnd(30, 60), rnd(40, 80), rnd(20, 40), rnd(0, 25)]);
    cases.push(['ch', rnd(200, 2000), rnd(0, 24), rnd(10, 50)]);
  }
  const code = `import json,sys\nsys.path.insert(0,sys.argv[1])\nimport coldplunge_calc as c\nout=[]\nfor k in json.load(sys.stdin):\n  if k[0]=='ice':\n    r=c.ice_needed(k[2],k[3],k[4],ice_temp=k[5],loss=k[6],units='us' if k[1] else 'metric');out.append([r['ice'],r['heat_kj'],r['water_rise']])\n  elif k[0]=='vol':\n    r=c.tub_volume(k[2],k[3],k[4],diameter=k[5],length=k[6],width=k[7],body_weight=k[8],units='us' if k[1] else 'metric');out.append([r['brim'],r['fill'],r['fill_depth'],r['floor_load']])\n  else:\n    r=c.chiller_cost(k[1],k[2],cents_per_kwh=k[3]);out.append([r['cost_month'],r['cost_year']])\nprint(json.dumps(out))`;
  const ref = JSON.parse(execFileSync('python3', ['-c', code, py], { input: JSON.stringify(cases) }));
  cases.forEach((k, i) => {
    let js;
    if (k[0] === 'ice') { const x = c.iceNeeded(k[2], k[3], k[4], { iceTemp: k[5], loss: k[6], units: k[1] ? 'us' : 'metric' }); js = [x.ice, x.heatKJ, x.waterRise]; }
    else if (k[0] === 'vol') { const x = c.tubVolume(k[2], k[3], k[4], { diameter: k[5], length: k[6], width: k[7], bodyWeight: k[8], units: k[1] ? 'us' : 'metric' }); js = [x.brim, x.fill, x.fillDepth, x.floorLoad]; }
    else { const x = c.chillerCost(k[1], k[2], { centsPerKwh: k[3] }); js = [x.costMonth, x.costYear]; }
    js.forEach((v, j) => assert(Math.abs(v - ref[i][j]) <= 1e-9 * Math.max(1, Math.abs(v)), JSON.stringify([k, js, ref[i]])));
  });
  console.log('cross-check with Python:', cases.length, 'cases ok');
}
console.log('ok');
