# dsh-answered-questions · 问答回看

[English](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/README.md) | 简体中文

npm 包：[@ryuu-64/dsh-answered-questions](https://www.npmjs.com/package/@ryuu-64/dsh-answered-questions) · 由 [Ryuu-64](https://github.com/Ryuu-64) 维护 · [效果预览](https://www.ryuu64.top/dsh/dsh-answered-questions/)

让 **DeepSeek Harness（DSH）** 在你回答后，仍把问题、全部选项和你的答案留在聊天里。过一会儿再看，也能知道当时选了什么、还有哪些选项。

## 安装

在[安装区](https://www.ryuu64.top/dsh/dsh-answered-questions/#install)展开「手动安装」，复制带版本号的包名。打开 DSH 的「插件 → 添加插件」，粘贴并启用。也可以在同一页复制安装提示词或桌面版、Web 版命令。

DSH 会检查所选版本的兼容声明。手动指定其他版本时，使用 `@ryuu-64/dsh-answered-questions@版本号`。[查看 npm 最新发布包声明](https://registry.npmjs.org/@ryuu-64%2Fdsh-answered-questions/latest)

试用源码时，请先查看[main 分支的 `peerDependencies`](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/package.json)，按[开发步骤](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/development.md)装好依赖。在仓库运行 `npm pack`，再用生成的 `.tgz` 文件绝对路径替换安装命令中带版本号的包名。

## 第一次使用

在聊天中请助手用原生提问工具给你一道多选题，例如：

> 请用 ask_user_question 问我这次想带哪些水果，允许多选，并让我补充其他要带的东西。

1. 在 DSH 提问面板勾选两项，填写补充文字，然后提交。
2. 回到聊天，查看保留下来的完整卡片：两项已勾选，其他选项仍可读，补充文字保持原样。
3. 刷新页面或重新打开这段聊天，仍可回看答案；较早的内容需要先加载历史。一次有多道题时，用卡片底部的箭头翻页。

兼容 [dsh-choice](https://github.com/machine202502/dsh-choice)。

## 常用操作与限制

| 提问方式 | 回看时能看到什么 |
| --- | --- |
| 原生单选 | 问题、全部选项及选中项，或填写的答案 |
| 原生多选 | 问题、全部选项、勾选状态及补充文字 |
| 自由填写或跳过 | 填写原文，或明确的“未作答”状态 |
| `dsh-choice` 选择卡 | 文字、图片或音频选项，以及选中项或“都不选” |

启用后自动工作，不需要额外配置。图片可打开查看，音频可手动播放。

- **已有原生问答可以回看**，前提是 DSH 保存了完整题目和结果。缺失记录不会被补写成看似真实的答案。
- **旧选择卡的答案无法自动补认**：没有题目关联的旧文字不会被猜成一次选择。重新选择会发送新答案。
- **“已提交，等待处理”还不是“已回答”**。答案进入聊天记录后才显示已回答；从队列移除尚未处理的答案后，可以重新选择。
- **只读取当前 DSH 连接内的记录**，不调用外部模型处理答案。远程图片或音频失效后，选择记录仍保留，媒体本身可能无法打开。

## 反馈与详细说明

遇到问题请到 [GitHub Issues](https://github.com/Ryuu-64/dsh-answered-questions/issues) 反馈，附上 DSH 版本、提问方式和复现步骤。请勿公开密钥或私密对话。

QQ 交流群：**1129212995**。

- [作者与致谢](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/NOTICE.md) · [MIT 许可证](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/LICENSE)
