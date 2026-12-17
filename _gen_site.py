# -*- coding: utf-8 -*-
import sys, json, os, re
sys.path.insert(0, '/workspace/chat-sites/_shared1718')
from common import *
NOLIC = '无 LICENSE 文件（默认保留所有权利）'
LIC_NOTE.update({'alvarop/usb_c_cable_tester': NOLIC, 'petl/USB-C-cable-tester-C2C-caberQU': NOLIC, 'dojoe/Twonkie': NOLIC,
 'wagiminator/CH32X035-USB-PD-Tester': 'CC BY-SA 3.0（读 LICENSE 原文）', 'smaroukis/usb-sleuth': '仓库 LICENSE + STM32Cube 部分各自条款',
 'linuxhw/hw-probe': 'LGPL-2.1-or-later 或 BSD-4-Clause（双许可）', 'vcrhonek/hwdata': 'GPL-2.0（读 COPYING 原文）', 'gregkh/usbutils': 'LICENSES/ 目录多许可（未逐个核验）'})
ROOT = '/workspace/chat-sites/18-accessory-compat-guide'
REPOS = [
 ('linuxhw/EDID', 34, 24, 14, 8, '实测通过', '按真实设备存原始 EDID，任何人可重新解码', 't3：取 1 台 Dell 显示器的 EDID，用本站解码器解出型号和首选模式'),
 ('vcrhonek/hwdata', 30, 26, 14, 8, '实测通过', 'usb.ids / pnp.ids 等硬件 ID 表', 't3：3,427 个 USB 厂商、20,540 个设备、2,557 个显示器厂商代码'),
 ('alvarop/usb_c_cable_tester', 34, 20, 12, 4, '实测受限', 'USB-C 线逐芯通断测试板', '需要实体硬件；无 LICENSE 文件'),
 ('linuxhw/hw-probe', 26, 22, 12, 8, '源码或文档可见', '采集整机硬件信息上传到公开库', '采集涉及设备信息，需用户自己决定'),
 ('wagiminator/CH32X035-USB-PD-Tester', 30, 18, 12, 6, '源码或文档可见', 'USB PD 诱骗 / 测试器，读充电器电压档', '实测充电器 PDO 的低成本方案'),
 ('gregdavill/PD-sniffer', 28, 18, 12, 6, '源码或文档可见', '抓 USB PD 协商报文', '可得到「原始协商记录」'),
 ('dojoe/Twonkie', 28, 18, 12, 4, '源码或文档可见', '开源 USB PD 抓包器', '无 LICENSE 文件'),
 ('manuelbl/zy12pdn-oss', 24, 18, 12, 8, '源码或文档可见', 'PD 诱骗板开源固件', ''),
 ('gregkh/usbutils', 22, 20, 12, 8, '源码或文档可见', 'lsusb：读设备描述符和速率', '用户自查「实际跑在多少速率」'),
 ('petl/USB-C-cable-tester-C2C-caberQU', 30, 16, 10, 3, '源码或文档可见', 'C-C 线测试板', '最近提交 2023-01；无 LICENSE 文件'),
 ('fwupd/fwupd', 16, 20, 14, 9, '源码或文档可见', 'Linux 固件更新（含扩展坞、雷电控制器）', '固件版本影响兼容性'),
 ('ReclaimerLabs/USB-C-Explorer', 24, 16, 10, 5, '源码或文档可见', 'USB-C 开发板，读 CC 与 PD', '最近提交 2020-11'),
 ('libusb/libusb', 14, 20, 12, 9, '源码或文档可见', '跨平台 USB 访问库', ''),
 ('smaroukis/usb-sleuth', 22, 16, 10, 4, '源码或文档可见', 'USB-C 线识别小工具', '最近提交 2024-04'),
 ('hathach/tinyusb', 12, 18, 12, 10, '源码或文档可见', '嵌入式 USB 协议栈', ''),
 ('Ralim/IronOS', 12, 16, 10, 8, '源码或文档可见', '烙铁固件里的 PD 协商实现', '看 PD 协商代码的实际例子'),
]
P = dict(bg='#ffffff', ink='#111111', ink2='#444444', accent='#c62828', soft='#e6e6e6', soft2='#555555', ok='#1a7f37', warn='#8a6a00', font='PingFang SC, Noto Sans CJK SC, sans-serif', stroke=3)
rs = rows(REPOS)
os.makedirs(ROOT + '/media/repos', exist_ok=True)
for x in rs: open(ROOT + '/media/repos/%02d.svg' % x['rank'], 'w').write(repo_svg(x, P))
open(ROOT + '/media/branches.svg', 'w').write(branches_svg('一次兼容性判断的三条分支', dict(start='用户填入一条链路的参数',
  normal=['规则算出上限和瓶颈', '用户按建议换线 / 换口', '实际表现符合', '记进配件清单'],
  timeout=['参数查不到', '按最保守档计算', '提示去看外壳印字', '标「参数来源：不确定」'],
  back=['实际表现和判断不符', '记录真实情况', '退回规则库复核', '改规则并补测试']), P))
json.dump(rs, open(ROOT + '/samples/ranked-repos.json', 'w'), ensure_ascii=False, indent=1)
json.dump({k: RAW[k] for k in [r[0] for r in REPOS]}, open(ROOT + '/samples/raw-info.json', 'w'), ensure_ascii=False, indent=1)
def J(p):
    try: return json.load(open(ROOT + '/trials/' + p))
    except Exception: return None
hw = J('t3_hwdata_result.json'); ed = J('t3_edid_result.json')
t1 = J('t1_result.json'); t1l = J('t1_live_result.json'); t5 = J('t5_result.json'); t5l = J('t5_live_result.json')
top3 = []
if ed:
    d = ed['decoded']
    top3.append('1. **linuxhw/EDID — 实测通过**。仓库太大不整体克隆：用 GitHub 接口（flock 锁内）列目录 Digital/Dell/DELA0EC，取第一个文件，再跑 node trials/t3_edid.mjs。解出：厂商 %s（pnp.ids 查得 %s）、型号名 %s、%d 年第 %d 周生产、EDID %s、%s 接口 %s bit、%d × %d cm（约 %s 英寸）、首选 %d × %d @ %sHz（像素时钟 %s MHz）、校验和%s。示例里的序列号已改写为 0 并重算校验和。' % (d['mfg'], ed['vendorName'], d['name'], d['year'], d['week'], d['version'], d['iface'], d['bitDepth'], d['widthCm'], d['heightCm'], d['diagInch'], d['preferred']['w'], d['preferred']['h'], d['preferred']['hz'], d['preferred']['clockMHz'], '正确' if d['checksumOk'] else '错误'))
if hw:
    top3.append('2. **vcrhonek/hwdata — 实测通过**。命令：git clone --depth 1 https://github.com/vcrhonek/hwdata.git trials/hwdata && cd trials && python3 t3_hwdata.py。提交 %s，usb.ids %s：%d 个厂商、%d 个设备条目；pnp.ids %d 个代码。查表：05ac → %s，0bda → %s，2109 → %s；DEL → %s，SAM → %s，GSM → %s。' % (hw['commit'].split()[0], hw['usbIdsVersion'].replace('# Version: ', '版本 '), hw['usbVendors'], hw['usbDevices'], hw['pnpIds'], hw['lookup']['usb:05ac'], hw['lookup']['usb:0bda'], hw['lookup']['usb:2109'], hw['lookup']['pnp:DEL'], hw['lookup']['pnp:SAM'], hw['lookup']['pnp:GSM']))
top3.append('3. **alvarop/usb_c_cable_tester — 实测受限**。原因：这是一块实体测试板的硬件设计，要做出电路板才能测线，这台机器没有硬件。可复制命令：git clone --depth 1 https://github.com/alvarop/usb_c_cable_tester.git && ls usb_c_cable_tester；按仓库 README 用 KiCad 打开硬件设计、打样并焊接后使用。仓库没有 LICENSE 文件，默认保留所有权利，只借「逐芯测通断」的思路，不复制设计。')
md = open(ROOT + '/_content.md').read()
rounds = ''
if os.path.exists(ROOT + '/iterations/ROUND_LOG.md'):
    rl = open(ROOT + '/iterations/ROUND_LOG.md').read()
    rounds = '\n'.join('- ' + m.group(1) + '：' + m.group(2) for m in re.finditer(r'## (R\d)｜[^\n]*\n\n- 问题：([^\n]+)', rl))
V = ['| 检查 | 结果 | 记录 |', '|---|---|---|']
if t1: V.append('| t1 核心单元 + 页面端到端（本地 Chromium） | %d/%d | trials/t1_result.json |' % (t1['passed'], t1['total']))
if t1l: V.append('| t1 页面端到端（线上 GitHub Pages） | %d/%d | trials/t1_live_result.json |' % (t1l['passed'], t1l['total']))
V.append('| t3 Top 3 实测 | EDID 实测通过 / hwdata 实测通过 / usb_c_cable_tester 实测受限 | trials/t3_edid_result.json、trials/t3_hwdata_result.json |')
for nm, t in (('本地', t5), ('线上', t5l)):
    if t: V.append('| t5 页面检查（%s）：axe WCAG 2.1 AA 违规 %s；390px 横向溢出 %s；脚本错误 %s；对外请求 %s | %s | trials/t5_%sresult.json |' % (nm, t['axeViolations'], t['overflow'], t['pageErrors'], t['external'], '通过' if t['pass'] else '未通过', 'live_' if nm == '线上' else ''))
if os.path.exists(ROOT + '/trials/head_check.txt'):
    hc = [l for l in open(ROOT + '/trials/head_check.txt').read().split('\n') if l.strip()]
    V.append('| curl HEAD 全部文件 | %d/%d 返回 200 | trials/head_check.txt |' % (sum(1 for l in hc if l.startswith('200 ')), len(hc)))
md = md.replace('{{REPOS_TABLE}}', table_md(rs)).replace('{{TOP3}}', '\n'.join(top3)).replace('{{ROUNDS}}', rounds or '（进行中）').replace('{{VERIFY}}', '\n'.join(V))
open(ROOT + '/report.md', 'w').write(md)
body = md2html(md.split('\n', 2)[2])
body = re.sub(r'<h2>10 验证 ?</h2>', '<h2 id="verify" data-n="10">验证</h2>', body)
body = re.sub(r'<h2>(\d\d) ', lambda m: '<h2 id="s%s" data-n="%s">' % (m.group(1), m.group(1)), body)
body = body.replace('<img alt="三分支图" src="media/branches.svg" />', '<figure class="fig"><img alt="三分支图：正常、超时、人工退回" src="media/branches.svg" width="680" height="470" loading="lazy"><figcaption>一次兼容性判断的三条分支（SVG 示意图）</figcaption></figure>')
figs = ''.join('<figure><img src="media/repos/%02d.svg" alt="%s 评分卡" width="560" height="260" loading="lazy"></figure>' % (x['rank'], esc(x['name'])) for x in rs)
body = body.replace('<h3>Top 3 实测</h3>', '<details class="rcards"><summary>展开 %d 张仓库评分卡（SVG）</summary><div class="rgrid">%s</div></details><h3>Top 3 实测</h3>' % (len(rs), figs))
doc = open(ROOT + '/_shell.html').read().replace('{{TOOL}}', open(ROOT + '/_tool.html').read()).replace('{{BODY}}', body)
open(ROOT + '/index.html', 'w').write(doc)
print('ok', len(doc), [(x['name'], x['score']) for x in rs[:4]])
