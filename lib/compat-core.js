/* compat-core.js — 数码配件兼容性规则引擎（零依赖）。每条规则都标了来源；「推算」类结果标「推断」。 */
(function (root) {
  'use strict';
  var SRC = {
    usbc: 'https://en.wikipedia.org/wiki/USB-C',
    usbhw: 'https://en.wikipedia.org/wiki/USB_hardware',
    usb4: 'https://en.wikipedia.org/wiki/USB4',
    hdmi: 'https://en.wikipedia.org/wiki/HDMI',
    qi: 'https://en.wikipedia.org/wiki/Qi_(standard)',
    tb: 'https://en.wikipedia.org/wiki/Thunderbolt_(interface)'
  };
  // 规则库：id、结论、来源
  var RULES = [
    { id: 'R01', text: 'USB-C 接口外形不代表支持任何特定协议：充电功率、数据速率、视频输出都要单独看', src: 'usbc' },
    { id: 'R02', text: '普通 3A 的 USB-C 线在 20V 下最多 60W', src: 'usbc' },
    { id: 'R03', text: '5A 线（带 eMarker 芯片）在 20V 下最多 100W', src: 'usbc' },
    { id: 'R04', text: 'USB PD 3.1 扩展功率（EPR）固定电压 28V / 36V / 48V，对应 140W / 180W / 240W；需要充电器、线、设备三方都支持 EPR', src: 'usbc' },
    { id: 'R05', text: '标准功率（SPR）固定电压档：5V、9V（27W）、15V（45W）、20V（3A 时 60W，5A 时 100W）', src: 'usbc' },
    { id: 'R06', text: 'PPS 可编程电源在 3.3–21V 之间以 20mV 步进调压', src: 'usbc' },
    { id: 'R07', text: '除「只支持 USB 2.0 且 ≤ 60W」的基础线外，USB-C 线都需要 eMarker', src: 'usbc' },
    { id: 'R08', text: 'USB4 速率有 20 / 40 / 80 Gbit/s，USB4 v2 可非对称 120 / 40 Gbit/s', src: 'usb4' },
    { id: 'R09', text: '雷电 3 / 4 为 40 Gbit/s，雷电 5 为 80 Gbit/s（基于 USB4 v2）', src: 'tb' },
    { id: 'R10', text: 'HDMI 线认证等级：High Speed 10.2 Gbit/s、Premium High Speed 18.0 Gbit/s、Ultra High Speed 48.0 Gbit/s', src: 'hdmi' },
    { id: 'R11', text: 'HDMI 2.0 最大 18.0 Gbit/s（TMDS 最高 600 MHz）；4K 120Hz 这类模式需要 HDMI 2.1 的 FRL 和 Ultra High Speed 线', src: 'hdmi' },
    { id: 'R12', text: 'Qi 基础功率规范 BPP 5W，扩展功率 EPP 15W；Qi2 加入磁吸定位（MPP），Qi 2.2 起最高 25W', src: 'qi' },
    { id: 'R13', text: 'USB 2.0 的 C-C 线（俗称充电线）芯线很少，只能跑 USB 1/2 和 PD；全功能线才把线芯接全，一般才支持替代模式（如 DisplayPort）', src: 'usbc' }
  ];
  var CABLE_POWER = { c3a: { cn: 'USB-C 普通 3A 线', w: 60, rule: 'R02' }, c5a: { cn: 'USB-C 5A 线（eMarker）', w: 100, rule: 'R03' }, c240: { cn: 'USB-C 240W EPR 线（5A，eMarker）', w: 240, rule: 'R04' } };
  var CABLE_DATA = { u2: { cn: 'USB 2.0（480 Mbit/s）', g: 0.48, video: false }, g5: { cn: 'USB 5 Gbit/s', g: 5, video: true }, g10: { cn: 'USB 10 Gbit/s', g: 10, video: true }, g20: { cn: 'USB 20 Gbit/s', g: 20, video: true }, g40: { cn: 'USB4 / 雷电 40 Gbit/s', g: 40, video: true }, g80: { cn: 'USB4 v2 / 雷电 5 80 Gbit/s', g: 80, video: true } };
  var QI = { none: { cn: '不支持无线充', w: 0 }, bpp: { cn: 'Qi BPP', w: 5 }, epp: { cn: 'Qi EPP', w: 15 }, qi2: { cn: 'Qi2（磁吸 MPP）', w: 15 }, qi225: { cn: 'Qi2 25W（Qi 2.2）', w: 25 } };
  // 常见显示模式的 CTA-861 像素时钟（MHz）；TMDS 数据率 = 像素时钟 × 3 通道 × 10 bit（8 bit 色深）
  var MODES = { '1080p60': { cn: '1080p 60Hz', clk: 148.5 }, '4k30': { cn: '4K 30Hz', clk: 297 }, '4k60': { cn: '4K 60Hz', clk: 594 }, '4k120': { cn: '4K 120Hz', clk: 1188 } };
  var HDMI_CABLE = { hs: { cn: 'High Speed（10.2 Gbit/s）', g: 10.2 }, phs: { cn: 'Premium High Speed（18.0 Gbit/s）', g: 18.0 }, uhs: { cn: 'Ultra High Speed（48.0 Gbit/s）', g: 48.0 } };
  function num(v, d) { var n = parseFloat(v); return isFinite(n) ? n : d; }
  /** 有线充电：返回协商功率上限和瓶颈 */
  function power(o) {
    var ch = num(o.chargerW, 0), dev = num(o.deviceW, 0), cab = CABLE_POWER[o.cable] || CABLE_POWER.c3a;
    var epr = !!o.chargerEPR && !!o.deviceEPR && o.cable === 'c240';
    var cap = [{ who: '充电器', w: ch }, { who: '设备', w: dev }, { who: '线缆', w: cab.w }];
    var spr = epr ? null : { who: '未形成 EPR（三方都要支持）', w: 100 };
    if (spr && (ch > 100 || dev > 100 || cab.w > 100)) cap.push(spr);
    var min = cap.reduce(function (a, b) { return b.w < a.w ? b : a; });
    var notes = [], rules = [cab.rule];
    if (dev > 100 && !epr) { notes.push('设备要 ' + dev + 'W，超过 100W 需要 EPR：充电器、线、设备都要支持，现在缺 ' + [!o.chargerEPR && '充电器', o.cable !== 'c240' && '线', !o.deviceEPR && '设备'].filter(Boolean).join('、')); rules.push('R04'); }
    if (o.cable === 'c3a' && dev > 60) { notes.push('普通 3A 线把功率卡在 60W，换 5A（eMarker）线'); }
    if (ch < dev) notes.push('充电器功率小于设备需求，能充但会慢，重负载时可能掉电');
    notes.push('实际功率还取决于充电器提供哪些电压档（PDO），结果是上限估算（推断）'); rules.push('R05');
    return { w: min.w, bottleneck: min.who, epr: epr, notes: notes, rules: uniq(rules) };
  }
  /** 数据传输：取最慢一环 */
  function data(o) {
    var hostG = num(o.hostG, 0.48), peerG = num(o.peerG, 0.48), cab = CABLE_DATA[o.cable] || CABLE_DATA.u2;
    var arr = [{ who: '电脑端口', g: hostG }, { who: '线缆', g: cab.g }, { who: '对端设备', g: peerG }];
    var min = arr.reduce(function (a, b) { return b.g < a.g ? b : a; });
    var notes = []; if (o.cable === 'u2') notes.push('很多随充电器附送的 C-C 线只有 USB 2.0 速率，传大文件会很慢');
    return { g: min.g, bottleneck: min.who, notes: notes, rules: ['R01', 'R08', 'R09'] };
  }
  /** 视频：USB-C 转显示器 或 HDMI 线 */
  function video(o) {
    var m = MODES[o.mode] || MODES['4k60'], tmds = m.clk * 30 / 1000; // Gbit/s
    var out = { mode: m.cn, tmdsG: Math.round(tmds * 100) / 100, ok: true, notes: [], rules: [] };
    if (o.path === 'usbc') {
      out.rules.push('R13', 'R01');
      if (!o.hostAlt) { out.ok = false; out.notes.push('电脑这个 USB-C 口不支持视频输出（DP Alt Mode / 雷电），换口或查说明书'); }
      if ((CABLE_DATA[o.cable] || {}).video === false) { out.ok = false; out.notes.push('USB 2.0 的 C-C 线没有高速线对，不能传视频'); }
    } else {
      var c = HDMI_CABLE[o.hdmiCable] || HDMI_CABLE.hs; out.rules.push('R10', 'R11');
      if (m.clk > 600) { if (o.hdmiCable !== 'uhs') { out.ok = false; out.notes.push(m.cn + ' 超出 TMDS 600 MHz，需要 HDMI 2.1 FRL + Ultra High Speed 线'); } else out.notes.push('还需要两端接口都是 HDMI 2.1 且支持该模式'); }
      else if (tmds > c.g) { out.ok = false; out.notes.push('按 8 bit 色深推算需要约 ' + out.tmdsG + ' Gbit/s，超过这根线的 ' + c.g + ' Gbit/s（推断）'); }
    }
    if (out.ok && !out.notes.length) out.notes.push('链路上看可以；还要看显示器和电脑是否支持这个模式（可用下方 EDID 解码查看显示器首选模式）');
    return out;
  }
  function wireless(o) { var a = QI[o.phone] || QI.none, b = QI[o.pad] || QI.none; var w = Math.min(a.w, b.w); var notes = [];
    if (!a.w) notes.push('手机不支持 Qi 无线充'); else if (b.w > a.w) notes.push('充电板比手机能力强，按手机 ' + a.w + 'W 算');
    if ((o.phone === 'qi2' || o.phone === 'qi225') && (o.pad === 'bpp' || o.pad === 'epp')) notes.push('普通 Qi 板没有磁吸对位，位置偏了会更慢或不充');
    return { w: w, notes: notes, rules: ['R12'] }; }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  /** EDID 解码（基础块 128 字节） */
  // 只取「整行都是十六进制字节」的行，避免把网址、日期里的数字当成字节
  function parseHex(t) { var out = []; String(t).split(/\r?\n/).forEach(function (ln) { ln = ln.trim(); var h = null;
      if (/^([0-9a-fA-F]{2}[\s:,-]+)*[0-9a-fA-F]{2}$/.test(ln)) h = ln.split(/[\s:,-]+/);
      else if (/^([0-9a-fA-F]{2})+$/.test(ln) && ln.length >= 32) h = ln.match(/../g);
      if (h) h.forEach(function (x) { out.push(parseInt(x, 16)); }); }); return out; }
  function edid(text) {
    var b = parseHex(text); if (b.length < 128) return { ok: false, error: '不足 128 字节' };
    var hdr = [0, 255, 255, 255, 255, 255, 255, 0]; for (var i = 0; i < 8; i++) if (b[i] !== hdr[i]) return { ok: false, error: '开头不是 EDID 头 00 FF FF FF FF FF FF 00' };
    var sum = 0; for (i = 0; i < 128; i++) sum += b[i];
    var mw = (b[8] << 8) | b[9], mfg = String.fromCharCode(((mw >> 10) & 31) + 64, ((mw >> 5) & 31) + 64, (mw & 31) + 64);
    var r = { ok: true, checksumOk: sum % 256 === 0, mfg: mfg, product: ((b[11] << 8) | b[10]).toString(16).toUpperCase().padStart(4, '0'), year: b[17] + 1990, week: b[16], version: b[18] + '.' + b[19], digital: !!(b[20] & 128), widthCm: b[21], heightCm: b[22], extensions: b[126] };
    if (r.digital && b[19] >= 4) { var depth = [null, 6, 8, 10, 12, 14, 16, null][(b[20] >> 4) & 7], ifc = ['未定义', 'DVI', 'HDMI-a', 'HDMI-b', 'MDDI', 'DisplayPort'][b[20] & 15] || '未定义'; r.bitDepth = depth; r.iface = ifc; }
    if (r.widthCm && r.heightCm) r.diagInch = Math.round(Math.sqrt(r.widthCm * r.widthCm + r.heightCm * r.heightCm) / 2.54 * 10) / 10;
    var d = 54, clk = ((b[d + 1] << 8) | b[d]) * 10; // kHz
    if (clk) { var ha = b[d + 2] + ((b[d + 4] & 240) << 4), hb = b[d + 3] + ((b[d + 4] & 15) << 8), va = b[d + 5] + ((b[d + 7] & 240) << 4), vb = b[d + 6] + ((b[d + 7] & 15) << 8);
      r.preferred = { w: ha, h: va, clockMHz: clk / 1000, hz: Math.round(clk * 1000 / ((ha + hb) * (va + vb)) * 100) / 100 }; }
    for (var k = 0; k < 4; k++) { var o = 54 + k * 18; if (b[o] || b[o + 1]) continue; var tag = b[o + 3], txt = String.fromCharCode.apply(null, b.slice(o + 5, o + 18)).replace(/\n[\s\S]*$/, '').trim();
      if (tag === 0xFC) r.name = txt; if (tag === 0xFF) r.serial = txt ? txt.slice(0, 2) + '****' : ''; if (tag === 0xFD) r.range = { vMin: b[o + 5], vMax: b[o + 6], hMinK: b[o + 7], hMaxK: b[o + 8], maxClockMHz: b[o + 9] * 10 }; }
    return r;
  }
  var api = { SRC: SRC, RULES: RULES, CABLE_POWER: CABLE_POWER, CABLE_DATA: CABLE_DATA, QI: QI, MODES: MODES, HDMI_CABLE: HDMI_CABLE, power: power, data: data, video: video, wireless: wireless, edid: edid, parseHex: parseHex };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CompatCore = api;
})(this);
