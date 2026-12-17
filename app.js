(function () {
  'use strict';
  var C = window.CompatCore, $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function opts(sel, obj, fmt, def) { $(sel).innerHTML = Object.keys(obj).map(function (k) { return '<option value="' + k + '"' + (k === def ? ' selected' : '') + '>' + esc(fmt(obj[k])) + '</option>'; }).join(''); }
  var SPEEDS = { '0.48': 'USB 2.0（480 Mbit/s）', '5': '5 Gbit/s', '10': '10 Gbit/s', '20': '20 Gbit/s', '40': '40 Gbit/s（USB4 / 雷电 3·4）', '80': '80 Gbit/s（USB4 v2 / 雷电 5）' };
  ['#d-host', '#d-peer'].forEach(function (s, i) { $(s).innerHTML = Object.keys(SPEEDS).map(function (k) { return '<option value="' + k + '"' + (k === (i ? '10' : '10') ? ' selected' : '') + '>' + SPEEDS[k] + '</option>'; }).join(''); });
  opts('#d-cable', C.CABLE_DATA, function (x) { return x.cn; }, 'u2');
  opts('#v-mode', C.MODES, function (x) { return x.cn; }, '4k60');
  opts('#v-hcable', C.HDMI_CABLE, function (x) { return x.cn; }, 'hs');
  opts('#v-ccable', C.CABLE_DATA, function (x) { return x.cn; }, 'g10');
  opts('#w-phone', C.QI, function (x) { return x.cn + (x.w ? '（' + x.w + 'W）' : ''); }, 'qi2');
  opts('#w-pad', C.QI, function (x) { return x.cn + (x.w ? '（' + x.w + 'W）' : ''); }, 'epp');
  $('#w-pad').querySelector('option[value=none]').remove();
  function ruleLinks(ids) { return '<p class="rl">依据：' + ids.map(function (id) { return '<a href="#rule-' + id + '">' + id + '</a>'; }).join(' ') + '</p>'; }
  function mark(ok) { return ok ? '<span class="ok" aria-label="可以">✓</span>' : '<span class="no" aria-label="不行">✗</span>'; }
  function notes(n) { return n.length ? '<ul>' + n.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
  function fmtG(g) { return g < 1 ? Math.round(g * 1000) + ' Mbit/s' : g + ' Gbit/s'; }
  function runP() { var dev = +$('#p-dev').value; var r = C.power({ chargerW: $('#p-ch').value, deviceW: dev, cable: $('#p-cable').value, chargerEPR: $('#p-chEPR').checked, deviceEPR: $('#p-devEPR').checked });
    $('#p-out').innerHTML = '<p class="big-r">' + mark(r.w >= dev) + ' 最多约 <b>' + r.w + 'W</b></p><p>瓶颈：' + esc(r.bottleneck) + '</p>' + notes(r.notes) + ruleLinks(r.rules); }
  function runD() { var r = C.data({ hostG: $('#d-host').value, peerG: $('#d-peer').value, cable: $('#d-cable').value }); var want = Math.min(+$('#d-host').value, +$('#d-peer').value);
    $('#d-out').innerHTML = '<p class="big-r">' + mark(r.g >= want) + ' 最多 <b>' + fmtG(r.g) + '</b></p><p>瓶颈：' + esc(r.bottleneck) + '（标称速率，实际更低）</p>' + notes(r.notes) + ruleLinks(r.rules); }
  function runV() { var path = $('#v-path').value; document.querySelectorAll('.v-hdmi').forEach(function (e) { e.hidden = path !== 'hdmi'; }); document.querySelectorAll('.v-usbc').forEach(function (e) { e.hidden = path !== 'usbc'; });
    var r = C.video({ path: path, mode: $('#v-mode').value, hdmiCable: $('#v-hcable').value, hostAlt: $('#v-alt').checked, cable: $('#v-ccable').value });
    $('#v-out').innerHTML = '<p class="big-r">' + mark(r.ok) + ' ' + esc(r.mode) + (r.ok ? ' 链路可行' : ' 不行') + '</p>' + (path === 'hdmi' && !r.notes.some(function (n) { return n.indexOf('Gbit/s') >= 0; }) ? '<p>按 8 bit 色深推算 TMDS 约 ' + r.tmdsG + ' Gbit/s（推断）</p>' : '') + notes(r.notes) + ruleLinks(r.rules); }
  function runW() { var r = C.wireless({ phone: $('#w-phone').value, pad: $('#w-pad').value });
    $('#w-out').innerHTML = '<p class="big-r">' + mark(r.w > 0) + ' 最多 <b>' + r.w + 'W</b></p>' + notes(r.notes) + ruleLinks(r.rules); }
  [['#p-form', runP], ['#d-form', runD], ['#v-form', runV], ['#w-form', runW]].forEach(function (x) { $(x[0]).addEventListener('input', x[1]); $(x[0]).addEventListener('change', x[1]); x[1](); });
  // EDID
  function runE() { var r = C.edid($('#e-in').value);
    if (!r.ok) { $('#e-out').innerHTML = '<p class="big-r">' + mark(false) + ' ' + esc(r.error) + '</p>'; return; }
    var rows = [['厂商代码', r.mfg + (r.mfg === 'DEL' ? '（Dell）' : '') + '，产品代码 ' + r.product], ['型号名', r.name || '—'], ['生产', r.year + ' 年第 ' + r.week + ' 周'], ['EDID 版本', r.version], ['接口', r.digital ? (r.iface || '数字') + (r.bitDepth ? '，' + r.bitDepth + ' bit 色深' : '') : '模拟'], ['屏幕尺寸', r.widthCm + ' × ' + r.heightCm + ' cm' + (r.diagInch ? '（约 ' + r.diagInch + ' 英寸）' : '')],
      ['首选模式', r.preferred ? r.preferred.w + ' × ' + r.preferred.h + ' @ ' + r.preferred.hz + 'Hz（像素时钟 ' + r.preferred.clockMHz + ' MHz）' : '—'], ['刷新范围', r.range ? r.range.vMin + '–' + r.range.vMax + ' Hz，最大像素时钟 ' + r.range.maxClockMHz + ' MHz' : '—'], ['序列号', r.serial || '—（已打码）'], ['扩展块', r.extensions + ' 个'], ['校验和', r.checksumOk ? '正确' : '不对，数据可能被截断或改过']];
    $('#e-out').innerHTML = '<table class="kv">' + rows.map(function (x) { return '<tr><th>' + x[0] + '</th><td>' + esc(x[1]) + '</td></tr>'; }).join('') + '</table>'; }
  $('#e-go').addEventListener('click', runE);
  $('#e-demo').addEventListener('click', function () { $('#e-in').value = window.EDID_DEMO; runE(); });
  // 规则库
  function runR() { var q = $('#r-q').value.trim().toLowerCase();
    $('#rules tbody').innerHTML = C.RULES.filter(function (r) { return !q || (r.id + r.text).toLowerCase().indexOf(q) >= 0; }).map(function (r) {
      return '<tr id="rule-' + r.id + '"><td class="mono">' + r.id + '</td><td>' + esc(r.text) + '</td><td><a href="' + C.SRC[r.src] + '" rel="noopener noreferrer">' + esc(C.SRC[r.src].replace('https://en.wikipedia.org/wiki/', 'Wikipedia: ')) + '</a></td></tr>'; }).join(''); }
  $('#r-q').addEventListener('input', runR); runR();
  // 我的清单
  var KEY = 'chat18-mine-v1', mine = []; try { mine = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  var PRIV = /(^|\D)1[3-9]\d{9}(\D|$)|(微信|vx|wx|qq)\s*[:：]?\s*[A-Za-z0-9_-]{5,}/i;
  function saveM() { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch (e) {} }
  function drawM() { $('#mine tbody').innerHTML = mine.length ? mine.map(function (m, i) { return '<tr><td>' + esc(m.name) + '</td><td>' + esc(m.type) + '</td><td>' + esc(m.spec) + '</td><td>' + esc(m.src) + '</td><td><button type="button" class="del" data-i="' + i + '" aria-label="删除 ' + esc(m.name) + '">删</button></td></tr>'; }).join('') : '<tr><td colspan="5" class="tiny">还没有记录。</td></tr>'; }
  $('#m-add').addEventListener('click', function () { var m = { name: $('#m-name').value.trim(), type: $('#m-type').value, spec: $('#m-spec').value.trim(), src: $('#m-src').value };
    if (!m.name) { $('#m-msg').textContent = '名称不能空'; return; } if (PRIV.test(m.name + ' ' + m.spec)) { $('#m-msg').textContent = '看起来有联系方式，没保存'; return; }
    mine.push(m); saveM(); drawM(); $('#m-name').value = ''; $('#m-spec').value = ''; $('#m-msg').textContent = '记下了：' + m.name; });
  $('#mine').addEventListener('click', function (e) { var b = e.target.closest('.del'); if (!b) return; mine.splice(+b.dataset.i, 1); saveM(); drawM(); });
  $('#m-json').addEventListener('click', function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), items: mine }, null, 2)], { type: 'application/json' })); a.download = 'my-accessories.json'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 300); });
  $('#m-clear').addEventListener('click', function () { if (!mine.length || confirm('清空 ' + mine.length + ' 条？')) { mine = []; saveM(); drawM(); } });
  drawM();
})();
