/* SolarCalc dataset — editorial estimates reviewed 2026-01. Not a utility quote or tax advice. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SOLAR_DATA = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var STATES = [
  {"code":"AL","name":"Alabama","rate":0.13,"sun":4.3,"incentive":0.02,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"AK","name":"Alaska","rate":0.22,"sun":3.2,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"AZ","name":"Arizona","rate":0.12,"sun":5.6,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"AR","name":"Arkansas","rate":0.11,"sun":4.6,"incentive":0.15,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"CA","name":"California","rate":0.27,"sun":5.0,"incentive":0.0,"netMetering":false,"source":"https://www.dsireusa.org/"},
  {"code":"CO","name":"Colorado","rate":0.14,"sun":5.0,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"CT","name":"Connecticut","rate":0.24,"sun":4.2,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"DE","name":"Delaware","rate":0.15,"sun":4.3,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"DC","name":"Washington DC","rate":0.17,"sun":4.2,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"FL","name":"Florida","rate":0.13,"sun":4.9,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"GA","name":"Georgia","rate":0.12,"sun":4.6,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"HI","name":"Hawaii","rate":0.35,"sun":4.8,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"ID","name":"Idaho","rate":0.11,"sun":4.6,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"IL","name":"Illinois","rate":0.15,"sun":4.2,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"IN","name":"Indiana","rate":0.14,"sun":4.3,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"IA","name":"Iowa","rate":0.13,"sun":4.5,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"KS","name":"Kansas","rate":0.12,"sun":4.8,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"KY","name":"Kentucky","rate":0.11,"sun":4.4,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"LA","name":"Louisiana","rate":0.11,"sun":4.7,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"ME","name":"Maine","rate":0.21,"sun":4.1,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"MD","name":"Maryland","rate":0.17,"sun":4.3,"incentive":0.08,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"MA","name":"Massachusetts","rate":0.23,"sun":4.2,"incentive":0.12,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"MI","name":"Michigan","rate":0.17,"sun":4.2,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"MN","name":"Minnesota","rate":0.15,"sun":4.3,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"MS","name":"Mississippi","rate":0.11,"sun":4.7,"incentive":0.0,"netMetering":false,"source":"https://www.dsireusa.org/"},
  {"code":"MO","name":"Missouri","rate":0.12,"sun":4.5,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"MT","name":"Montana","rate":0.11,"sun":4.6,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"NE","name":"Nebraska","rate":0.12,"sun":4.8,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"NV","name":"Nevada","rate":0.15,"sun":5.4,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"NH","name":"New Hampshire","rate":0.2,"sun":4.1,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"NJ","name":"New Jersey","rate":0.18,"sun":4.3,"incentive":0.12,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"NM","name":"New Mexico","rate":0.14,"sun":5.8,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"NY","name":"New York","rate":0.22,"sun":4.2,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"NC","name":"North Carolina","rate":0.13,"sun":4.6,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"ND","name":"North Dakota","rate":0.11,"sun":4.7,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"OH","name":"Ohio","rate":0.14,"sun":4.3,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"OK","name":"Oklahoma","rate":0.11,"sun":4.9,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"OR","name":"Oregon","rate":0.14,"sun":4.2,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"PA","name":"Pennsylvania","rate":0.15,"sun":4.3,"incentive":0.08,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"RI","name":"Rhode Island","rate":0.2,"sun":4.2,"incentive":0.15,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"SC","name":"South Carolina","rate":0.13,"sun":4.7,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"SD","name":"South Dakota","rate":0.12,"sun":4.8,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"TN","name":"Tennessee","rate":0.11,"sun":4.5,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"TX","name":"Texas","rate":0.14,"sun":5.2,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"UT","name":"Utah","rate":0.11,"sun":5.0,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"VT","name":"Vermont","rate":0.19,"sun":4.0,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"VA","name":"Virginia","rate":0.14,"sun":4.5,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"WA","name":"Washington","rate":0.13,"sun":4.1,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"WV","name":"West Virginia","rate":0.13,"sun":4.2,"incentive":0.05,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"WI","name":"Wisconsin","rate":0.15,"sun":4.1,"incentive":0.1,"netMetering":true,"source":"https://www.dsireusa.org/"},
  {"code":"WY","name":"Wyoming","rate":0.11,"sun":5.3,"incentive":0.0,"netMetering":true,"source":"https://www.dsireusa.org/"}
  ];
  var ORIENT = { south:1.00, east:0.88, west:0.85, north:0.72, flat:0.92 };
  var FEDERAL_CREDIT = 0.30;
  var PERF_RATIO = 0.85;
  var CO2_KG_PER_KWH = 0.40;
  var KG_PER_TREE = 21;
  function getState(code) { return STATES.find(function (s) { return s.code === code; }) || STATES[4]; }
  function tiltFactor(tilt) {
    var t = Math.max(0, Math.min(90, Number(tilt) || 20));
    return 0.94 + 0.06 * (1 - Math.abs(t - 25) / 65);
  }
  function calculate(p) {
    var s = getState(p.state || 'CA');
    var bill = Math.max(0, Number(p.bill) || 0);
    var rate = Number(p.rate) > 0 ? Number(p.rate) : s.rate;
    var orient = ORIENT[p.orientation] || 1;
    var tilt = tiltFactor(p.tilt);
    var kw = Number(p.kw);
    if (!kw || kw <= 0) {
      kw = Math.max(3, Math.min(20, bill * 12 * 0.80 / (s.sun * 365 * rate * PERF_RATIO * orient * tilt)));
      kw = Math.round(kw * 10) / 10;
    }
    var annualKwh = Math.round(kw * s.sun * 365 * PERF_RATIO * orient * tilt);
    var costPerWatt = Math.max(1, Number(p.costPerWatt) || 2.80);
    var gross = Math.round(kw * 1000 * costPerWatt);
    var battery = p.battery ? 8000 : 0;
    gross += battery;
    var federal = Math.round(gross * FEDERAL_CREDIT);
    var stateIncentive = Math.round((gross - federal) * s.incentive);
    var net = gross - federal - stateIncentive;
    var credit = s.netMetering ? 0.95 : 0.65;
    var annualSavings = Math.round(Math.min(annualKwh * rate * credit, bill * 12));
    var payback = annualSavings > 0 ? Math.round(net / annualSavings * 10) / 10 : null;
    var savings25 = Math.round(annualSavings * 25 * 0.975);
    var co2Tons = Math.round(annualKwh * CO2_KG_PER_KWH / 1000 * 10) / 10;
    var trees = Math.round(annualKwh * CO2_KG_PER_KWH / KG_PER_TREE);
    return { state:s, rate:rate, kw:kw, annualKwh:annualKwh, gross:gross, federal:federal,
             stateIncentive:stateIncentive, net:net, monthlySavings:Math.round(annualSavings/12),
             annualSavings:annualSavings, savings25:savings25, payback:payback,
             co2Tons:co2Tons, trees:trees, battery:battery };
  }
  return { STATES:STATES, ORIENT:ORIENT, getState:getState, calculate:calculate };
});
