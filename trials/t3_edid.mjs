// t3 试跑 linuxhw/EDID：取库里一个真实显示器的 EDID 文本（Digital/Dell/DELA0EC 下第一个文件），用本站 lib/compat-core.js 的解码器解析，并用 hwdata 的 pnp.ids 查厂商名。
// 用法：node t3_edid.mjs（../data/edid-demo.txt 由 GitHub 接口在 flock 锁内取回，序列号已改写）
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const C = require('../lib/compat-core.js');
const txt = fs.readFileSync(new URL('./../data/edid-demo.txt', import.meta.url), 'utf8');
const r = C.edid(txt);
const pnp = {}; for (const ln of fs.readFileSync(new URL('./hwdata/pnp.ids', import.meta.url), 'utf8').split('\n')) { const p = ln.split('\t'); if (p.length >= 2 && p[0].length === 3) pnp[p[0]] = p[1].trim(); }
const out = { source: 'https://github.com/linuxhw/EDID/blob/master/Digital/Dell/DELA0EC/009CCBA6C37D（CC-BY-4.0，取于 2026-12-17 上海时间；序列号已改写）', decoded: r, vendorName: pnp[r.mfg] || null };
fs.writeFileSync(new URL('./t3_edid_result.json', import.meta.url), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out));
