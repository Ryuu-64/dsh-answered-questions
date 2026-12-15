# 开发与验证

在仓库根目录运行 `npm ci --ignore-scripts --legacy-peer-deps` 安装开发依赖，然后运行 `npm run build` 和 `npm run check`。构建产物 `lib/client.js` 是插件发布所需的文件，必须与源码一起提交。

## 浏览器回归

准备包含 `@deepseek-ai/dsh` 的官方运行目录、Playwright、Chromium 和 PATH 中可用的 pnpm。用 Node.js `24.22.3` 分别在 `0.2.1-rc.2`、`0.2.2-rc.1` 上检查，并在 `0.2.0-rc.2`、`0.2.2-rc.5`、`0.3.0-rc.1` 和 `0.3.0-rc.2` 上做回归。先验证单独安装问答回看插件的场景。切换宿主版本时只更换 `--runtime` 路径，复用同一个 `.tgz`。

```text
npm pack --pack-destination <已创建的外部目录>
node scripts/e2e.mjs --runtime <包含node_modules的DSH目录> --playwright <playwright/index.mjs> --chrome <Chromium可执行文件> --package <生成的tgz文件> --mode native --restart true
```

传入 `--package` 时，脚本使用真实的 `dsh plugin --profile web add` 初始化空配置档并安装打包文件，检查插件已在配置档启用且没有版本例外文件。测试使用本地确定性模型。日志、配置档、截图与报告保存在系统临时目录下的 `dsh-answered-questions-qa`，命令结束时输出实际路径，不写入仓库。

- 将 `--mode native` 换成 `--choice <dsh-choice@0.1.2目录>` 可同时检查原生问答和选择卡。省略 `--package` 时沿用复制源码的开发模式，需要准备 `dsh-choice`，无法验证安装流程。
- `--mode parity` 检查原生字段转换、文本显示、长答案、长题目和翻页行为。
- `--restart true` 关闭浏览器上下文并重启隔离宿主，从新上下文的侧栏重新打开同一条会话，检查原生单选、多选、补充文字和启用的选择卡。
- `AQ-recommendations` 使用两个推荐项。检查 `0.2.1-rc.2` 只预选西瓜，`0.2.2-rc.1` 同时预选西瓜和苹果。脚本取消预选的苹果、勾选芒果并输入补充文字。提交、刷新和重启后均检查两个推荐标记与实际勾选项，确认没有重复的原生答案气泡。
- 复核各次 `report.json` 的 `tarballSha256` 相同，且 `AQ-install` 和 `AQ-native-reopen` 均通过。`multi-reopened.png` 应显示西瓜和芒果已勾选、苹果未勾选、补充文字“再带一点草莓”。联用选择卡时还需检查 `AQ-choice` 与 `AQ-host-restart`。
- `--base-port <端口>` 指定连续三个环回端口，便于分别运行不同版本。
- 单元测试可通过 `DSH_NATIVE_CONTRACT_RUNTIMES` 接收现有 DSH 安装根目录的 JSON 数组，额外检查官方提问工具的参数转换和宿主的插件兼容性判断。

这些检查不等同于完整桌面外壳或无障碍审计。兼容范围与边界见[兼容说明](compatibility.md)。

## 打包

先创建仓库外的输出目录，再运行 `npm pack --pack-destination <外部目录>`。过程报告与诊断文件不随 npm 包发布；正式功能截图位于 `docs/screenshots/`。
