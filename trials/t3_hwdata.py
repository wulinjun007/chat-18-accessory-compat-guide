# t3 试跑 vcrhonek/hwdata：解析 usb.ids 和 pnp.ids，统计厂商 / 设备条目，并做几次查表。
# 用法：git clone --depth 1 https://github.com/vcrhonek/hwdata.git hwdata && python3 t3_hwdata.py
import json, re, subprocess
vend, dev, cur = {}, 0, None
for ln in open('hwdata/usb.ids', encoding='utf-8', errors='replace'):
    if ln.startswith('#') or not ln.strip(): continue
    if ln.startswith('C ') : break  # 设备类等其它表从这里开始
    m = re.match(r'^([0-9a-f]{4})\s+(.+)$', ln)
    if m: cur = m.group(1); vend[cur] = m.group(2).strip(); continue
    if re.match(r'^\t[0-9a-f]{4}\s', ln): dev += 1
pnp = {}
for ln in open('hwdata/pnp.ids', encoding='utf-8', errors='replace'):
    p = ln.rstrip('\n').split('\t', 1)
    if len(p) == 2 and len(p[0]) == 3: pnp[p[0]] = p[1].strip()
head = subprocess.run(['git', '-C', 'hwdata', 'log', '-1', '--format=%h %cI'], capture_output=True, text=True).stdout.strip()
ver = next((l.strip() for l in open('hwdata/usb.ids', encoding='utf-8', errors='replace') if l.startswith('# Version')), '')
out = {'commit': head, 'usbIdsVersion': ver, 'usbVendors': len(vend), 'usbDevices': dev, 'pnpIds': len(pnp),
       'lookup': {'usb:05ac': vend.get('05ac'), 'usb:0bda': vend.get('0bda'), 'usb:2109': vend.get('2109'), 'pnp:DEL': pnp.get('DEL'), 'pnp:SAM': pnp.get('SAM'), 'pnp:GSM': pnp.get('GSM')}}
json.dump(out, open('t3_hwdata_result.json', 'w'), ensure_ascii=False, indent=1)
print(json.dumps(out, ensure_ascii=False))
