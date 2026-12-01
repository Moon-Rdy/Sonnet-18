# Sonnet 18 — pattern + thermal receipt

## 启动

1. 用 USB 接好 DELI DL-5801PW，打开电源、按 DL-5801P/PW/YW 装纸说明装好 57 × 30 mm 小票纸。
2. 在本文件夹打开终端，执行 `npm ci`，然后 `npm start`。
3. 打开 http://localhost:3000 。展览建议使用这一页面并全屏；本地页面与打印服务同源，不依赖在线 p5 预览的本地网络访问权限。
4. 读诗 → 空格进入 → 悬停 core word 0.5 秒自动长出小词 → 点击任意多个词 → 空格结束。
5. PCA 动画和解释出现后自动发送一次打印。最终页只能 R 重新开始，没有第二个游戏。

在线 p5 项目也已接入 http://localhost:3000/print，但打印时仍必须在连接打印机的电脑上运行此服务。浏览器如询问本地网络权限，需要允许才能从在线页面发送；也可以直接使用上面的本地页面。

## 文件

- `public/sketch.js`：作品交互、排版和打印调用；不再包含打印 class 定义。
- `public/PatternPrinter.js`：独立打印 class；index.html 在 sketch.js 之前加载此文件。
- `server.js`：本地 USB 打印服务；采用原代码的 escpos-usb，包含 usb 2.x 事件兼容修复。
- `test.js`：ESC/POS 数据和重复提交保护测试。运行 `npm test`。

## USB 与纸张

默认沿用你提供的设备 ID：VID `0x0483`、PID `0x5720`。如连接的是示例里另一台设备，执行：

```bash
PRINTER_VID=0x09c5 PRINTER_PID=0x0668 npm start
```

收据输出为 384 点宽的黑白栅格，包含选词连线、解释和作品标题。默认只走纸，手动撕下；确认设备有切刀后才使用 `PRINTER_CUT=1 npm start`。

原示例注明新设备的图片可能不工作；这份程序使用 ESC/POS GS v 0 栅格，必须在实际设备上测试兼容性。当前未连接 USB 打印机，尚未验证实体出纸。USB 发送成功表示数据已传送，并不代表检测到了纸张实际输出。

如 npm 提示 usb 的安装脚本需要批准，可以运行 `npm approve-scripts usb` 后再安装。需要 Node.js 20+（推荐当前 LTS）。

## 一轮一次与错误

浏览器在每轮生成一个 job ID，先锁定再发送；服务端在 `print-jobs/` 保留处理记录，同 ID 不再次打印，即使请求重复或服务重启。网络或设备错误不会自动重试，防止重复出纸。看到未确认提示时先检查设备，随后重新开始新一轮。

无纸测试：`PRINTER_DRY_RUN=1 npm start` 将黑白收据保存成 `print-jobs/*.pbm`，不访问 USB，也不向界面声称已打印。

纸宽更正：型号装纸说明写 57 × 30 mm，并非之前笼统写的 58 mm。参考：https://www.mhtclouding.com/MHT/MHTFile/download/manual/DL-5801P%26PW%26YW_ReceiptPrinter.pdf 。384 点是当前代码的栅格宽度，实际可打印宽度仍须实体测试确认。
