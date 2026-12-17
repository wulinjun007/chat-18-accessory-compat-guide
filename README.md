# chat-18-accessory-compat-guide · 数码配件兼容性检查

线上：https://wulinjun007.github.io/chat-18-accessory-compat-guide/

来自用户 Grok 对话「资产50｜数码配件兼容性数据库与选购指南」。**该对话的原始需求已丢失**（Grok 里只剩一条很短的回复），本站只按标题来做，不收录任何具体商品的型号、价格或销量。

- A 链路检查：有线充电 / 数据传输 / 接显示器 / 无线充电，找出瓶颈并链接到依据的规则
- B EDID 解码：粘贴显示器 EDID 十六进制，本机解析，序列号打码
- C 规则库：13 条，每条带来源（Wikipedia 存档见 samples/src-*.md）
- D 我的配件清单：本机保存，写明参数来源

代码：index.html + app.js + lib/compat-core.js（零依赖）。报告 report.md；去 AI 味记录 iterations/ROUND_LOG.md；测试 trials/。
EDID 示例来自 linuxhw/EDID（CC-BY-4.0），序列号已改写。代码 MIT 许可。
