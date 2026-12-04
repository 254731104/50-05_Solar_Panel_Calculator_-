/* SolarCalc interactions: savings calculator, state incentives, product comparison. */
(function () {
  'use strict';
  var D = window.SOLAR_DATA;
  if (!D) return;
  function money(n) { return '$' + Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 }); }
  function val(sel, fb) { var n = document.querySelector(sel); return n ? n.value : fb; }
  function fillStates(sel, selected) {
    if (!sel) return;
    sel.innerHTML = '';
    D.STATES.forEach(function (s) {
      var o = document.createElement('option'); o.value = s.code; o.textContent = s.name + ' (' + s.code + ')';
      if (s.code === selected) o.selected = true;
      sel.appendChild(o);
    });
  }
  function download(name, rows, headers) {
    var lines = [headers.join(',')].concat(rows.map(function (r) {
      return r.map(function (v) { var s = String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(',');
    }));
    var blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function initCalc() {
    var form = document.querySelector('[data-solar-form]');
    if (!form) return;
    var out = form.parentNode.querySelector('[data-solar-result]') || document.querySelector('[data-solar-result]');
    fillStates(form.querySelector('[data-state]'), 'CA');
    var current = null;
    function render() {
      var bill = Number(val('[data-bill]', '200'));
      if (!(bill > 0)) { current = null; out.textContent = 'Enter a monthly electricity bill greater than zero.'; return; }
      var p = { bill: bill, state: val('[data-state]', 'CA'), orientation: val('[data-orientation]', 'south'),
        tilt: val('[data-tilt]', '25'), rate: val('[data-rate]', ''), kw: val('[data-kw]', ''),
        costPerWatt: val('[data-cost]', '2.80'), battery: !!(form.querySelector('[data-battery]') && form.querySelector('[data-battery]').checked) };
      current = D.calculate(p);
      var r = current;
      out.innerHTML = '';
      var grid = document.createElement('div');
      grid.className = 'grid sm:grid-cols-2 lg:grid-cols-4 gap-3';
      [
        ['System size', r.kw + ' kW'], ['Gross cost', money(r.gross)],
        ['After incentives', money(r.net)], ['Monthly savings', money(r.monthlySavings)],
        ['Annual savings', money(r.annualSavings)], ['25-year savings', money(r.savings25)],
        ['Simple payback', r.payback === null ? 'N/A' : r.payback + ' years'], ['CO2 avoided', r.co2Tons + ' t / year']
      ].forEach(function (it) {
        var card = document.createElement('div'); card.className = 'rounded-xl bg-slate-50 dark:bg-slate-700/60 p-4 text-center';
        var a = document.createElement('div'); a.className = 'text-xs uppercase text-slate-500'; a.textContent = it[0];
        var b = document.createElement('div'); b.className = 'text-xl font-bold text-brand'; b.textContent = it[1];
        card.appendChild(a); card.appendChild(b); grid.appendChild(card);
      });
      out.appendChild(grid);
      var note = document.createElement('p'); note.className = 'text-xs text-slate-500 mt-4';
      note.textContent = r.state.name + ' · ' + '$' + r.rate.toFixed(2) + '/kWh · federal 30% (' + money(r.federal) + ') · state incentive (' + money(r.stateIncentive) + ') · ' + r.co2Tons + ' t CO2 ≈ ' + r.trees + ' trees/year · net metering ' + (r.state.netMetering ? 'available' : 'limited');
      out.appendChild(note);
    }
    form.addEventListener('input', render);
    form.addEventListener('change', render);
    form.addEventListener('submit', function (e) { e.preventDefault(); render(); });
    var csv = document.querySelector('[data-solar-csv]');
    if (csv) csv.addEventListener('click', function () {
      if (!current) return;
      download('solar-savings.csv', [[current.state.name, current.kw, current.gross, current.net, current.annualSavings, current.payback, current.co2Tons]],
        ['State', 'System kW', 'Gross', 'Net', 'Annual savings', 'Payback years', 'CO2 tons']);
    });
    render();
  }
  function initStatesTable() {
    var wrap = document.querySelector('[data-states-table]');
    if (!wrap) return;
    var body = wrap.querySelector('[data-states-body]');
    var search = wrap.querySelector('[data-search]');
    var sort = wrap.querySelector('[data-sort]');
    var count = wrap.querySelector('[data-count]');
    function render() {
      var rows = D.STATES.slice();
      if (search && search.value.trim()) {
        var q = search.value.trim().toLowerCase();
        rows = rows.filter(function (s) { return s.name.toLowerCase().indexOf(q) >= 0 || s.code.toLowerCase() === q; });
      }
      if (sort && sort.value === 'sun') rows.sort(function (a, b) { return b.sun - a.sun; });
      else if (sort && sort.value === 'rate') rows.sort(function (a, b) { return b.rate - a.rate; });
      else rows.sort(function (a, b) { return a.name.localeCompare(b.name); });
      body.innerHTML = '';
      rows.forEach(function (s) {
        var tr = document.createElement('tr'); tr.className = 'border-b border-slate-100 dark:border-slate-700';
        tr.innerHTML = '<td class="py-2.5 px-2 font-bold">' + s.code + '</td>' +
          '<td class="py-2.5 px-2"><a class="text-brand hover:underline" href="states/' + s.code.toLowerCase() + '.html">' + s.name + '</a></td>' +
          '<td class="py-2.5 px-2 text-right">$' + s.rate.toFixed(2) + '</td>' +
          '<td class="py-2.5 px-2 text-right">' + s.sun.toFixed(1) + '</td>' +
          '<td class="py-2.5 px-2 text-right">' + Math.round(s.incentive * 100) + '%</td>' +
          '<td class="py-2.5 px-2">' + (s.netMetering ? 'Available' : 'Limited') + '</td>' +
          '<td class="py-2.5 px-2 text-right"><a class="text-brand hover:underline" target="_blank" rel="noopener nofollow" href="' + s.source + '">Verify ↗</a></td>';
        body.appendChild(tr);
      });
      if (count) count.textContent = rows.length + ' jurisdictions · reviewed 2026-01';
    }
    if (search) search.addEventListener('input', render);
    if (sort) sort.addEventListener('change', render);
    render();
  }
  function initProducts() {
    var wrap = document.querySelector('[data-products]');
    if (!wrap) return;
    var body = wrap.querySelector('[data-products-body]');
    var group = wrap.querySelector('[data-product-group]');
    var data = {
      panel: [
        ['SunPower Maxeon', '22.8%', '400 W', '25 years', '$3.20/W'],
        ['LG Neon 2', '21.4%', '370 W', '25 years', '$2.90/W'],
        ['Panasonic EverVolt', '21.2%', '370 W', '25 years', '$2.85/W'],
        ['Canadian Solar HiKu', '20.5%', '400 W', '12 years', '$2.20/W'],
        ['Jinko Tiger Neo', '21.0%', '440 W', '15 years', '$2.15/W']
      ],
      inverter: [
        ['String inverter', 'Central', '96–98%', '10–12 years', '$0.20/W'],
        ['Microinverters', 'Per panel', '96–97%', '25 years', '$0.45/W'],
        ['Power optimizers', 'Per panel', '98–99%', '25 years', '$0.35/W']
      ],
      battery: [
        ['Tesla Powerwall', '13.5 kWh', '90%', '10 years', '$8,500'],
        ['Enphase IQ 5P', '5 kWh', '89%', '10 years', '$4,200'],
        ['Sonnen eco', '10 kWh', '90%', '10 years', '$7,600'],
        ['LG RESU Prime', '9.8 kWh', '95%', '10 years', '$7,000']
      ]
    };
    function render() {
      var rows = data[group.value] || data.panel;
      body.innerHTML = '';
      rows.forEach(function (r) {
        var tr = document.createElement('tr'); tr.className = 'border-b border-slate-100 dark:border-slate-700';
        tr.innerHTML = '<td class="py-3 px-2 font-semibold">' + r[0] + '</td><td class="py-3 px-2">' + r[1] + '</td><td class="py-3 px-2">' + r[2] + '</td><td class="py-3 px-2">' + r[3] + '</td><td class="py-3 px-2 text-right">' + r[4] + '</td>';
        body.appendChild(tr);
      });
    }
    group.addEventListener('change', render); render();
  }
  function init() { initCalc(); initStatesTable(); initProducts(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
