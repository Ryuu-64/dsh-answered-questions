# dsh-answered-questions · 问答回看

[English](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/README.md) | 简体中文

npm 包：[@ryuu-64/dsh-answered-questions](https://www.npmjs.com/package/@ryuu-64/dsh-answered-questions) · 由 [Ryuu-64](https://github.com/Ryuu-64) 维护。 · [插件页面](https://www.ryuu64.top/dsh/dsh-answered-questions/)

让 **DeepSeek Harness（DSH）** 在你回答后，仍把问题、全部选项和你的答案留在聊天里。过一会儿再看，也能知道当时选了什么、还有哪些选项。

## 看看效果

多选题回答后，选中项保留勾选，未选项和补充文字也一起留下。卡片沿用 DSH 的原生样式。

![完整 DSH 聊天界面中的多选回看：保留勾选项、未选项和补充文字](https://raw.githubusercontent.com/Ryuu-64/dsh-answered-questions/main/docs/screenshots/answered-multi-select-desktop.png)

*完整对话界面中的多选回看。*

## 安装

**桌面版**

```sh
dsh plugin --profile desktop add @ryuu-64/dsh-answered-questions
```

**Web 版**

```sh
dsh plugin --profile web add @ryuu-64/dsh-answered-questions
```

插件 `0.1.8` 支持 DSH `0.2.0-rc.2`、`0.2.1-rc.3`、`0.2.2-rc.3`、`0.2.2-rc.5`、`0.3.0-rc.1` 和 `0.3.0-rc.2`，无需设置版本例外。使用 `0.2.0-rc.2` 时，请选择从 `0.1.8` 开始明确支持该宿主的插件版本。

如果 npm 仍提供旧版，请先[从仓库打包](development.md)，再把上面命令里的包名换成生成的 `.tgz` 文件绝对路径。实测环境和限制见[兼容说明](compatibility.md)。

## 第一次使用

在聊天中请助手用原生提问工具给你一道多选题，例如：

> 请用 ask_user_question 问我这次想带哪些水果，允许多选，并让我补充其他要带的东西。

1. 在 DSH 提问面板勾选两项，填写补充文字，然后提交。
2. 回到聊天，查看保留下来的完整卡片：两项已勾选，其他选项仍可读，补充文字保持原样。
3. 刷新页面或重新打开这段聊天，仍可回看答案；较早的内容需要先加载历史。一次有多道题时，用卡片底部的箭头翻页。

兼容 [dsh-choice](https://github.com/machine202502/dsh-choice)。

![完整 DSH 聊天界面中的选择卡回看：全部路线保留，选中的路线突出显示](https://raw.githubusercontent.com/Ryuu-64/dsh-answered-questions/main/docs/screenshots/answered-choice-desktop.png)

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

- [兼容范围与历史记录边界](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/compatibility.md)
- [作者与致谢](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/NOTICE.md) · [MIT 许可证](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/LICENSE)
