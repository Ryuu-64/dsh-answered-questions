# dsh-answered-questions · Answered Questions for DeepSeek Harness

English | [简体中文](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/README.zh-CN.md)

npm: [@ryuu-64/dsh-answered-questions](https://www.npmjs.com/package/@ryuu-64/dsh-answered-questions) · Maintained by [Ryuu-64](https://github.com/Ryuu-64). · [Plugin page](https://www.ryuu64.top/dsh/en/dsh-answered-questions/)

Keep the question, every option, and your answer visible in **DeepSeek Harness (DSH)** after you reply. Return to a conversation later and see what you chose, along with the alternatives.

## See it in action

After you answer a multiple-choice question, the card keeps your selections, the unselected options, and any extra text you entered. It uses DSH's native styling.

![Full DSH chat showing an answered multiple-choice question with selected and unselected options and an additional written answer](https://raw.githubusercontent.com/Ryuu-64/dsh-answered-questions/main/docs/screenshots/answered-multi-select-desktop.png)

*The full conversation view, shown in Simplified Chinese.*

## Install

**Desktop**

```sh
dsh plugin --profile desktop add @ryuu-64/dsh-answered-questions
```

**Web**

```sh
dsh plugin --profile web add @ryuu-64/dsh-answered-questions
```

Plugin `0.1.8` supports DSH `0.2.0-rc.2`, `0.2.1-rc.3`, `0.2.2-rc.3`, `0.2.2-rc.5`, `0.3.0-rc.1`, and `0.3.0-rc.2`. No version exemption is needed. For DSH `0.2.0-rc.2`, use plugin `0.1.8` or a later version that lists this host.

If npm still offers an older build, [pack the checkout](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/development.md) and replace the package name above with the absolute path to the resulting `.tgz`. See the [compatibility notes](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/compatibility.md) for tested hosts and limits.

## Try it

Ask the assistant to use the native question tool, for example:

> Use ask_user_question to ask which fruits I want to bring. Let me select more than one and add anything else I want to bring.

1. Select two options in DSH's question panel, add a written answer, and submit.
2. Return to the chat. The complete card keeps both selections, the other options, and your text.
3. Refresh or reopen the conversation to review your answer again. Load earlier history if the question is not yet visible. When a request contains several questions, use the arrows at the bottom of the card to move between them.

Compatible with [dsh-choice](https://github.com/machine202502/dsh-choice).

![Full DSH chat showing a choice card with all routes preserved and the selected riverside route highlighted](https://raw.githubusercontent.com/Ryuu-64/dsh-answered-questions/main/docs/screenshots/answered-choice-desktop.png)

*Shown with the interface in Simplified Chinese.*

## What stays visible

| Question type | What you can review |
| --- | --- |
| Native single choice | The question, all options, and the selected option or written answer |
| Native multiple choice | The question, all options, checked selections, and extra text |
| Free text or skipped question | The original text or an explicit unanswered state |
| `dsh-choice` card | Text, image, or audio options, plus the selected option or “none of these” |

The plugin works automatically when enabled and needs no extra configuration. Open images to view them, or play audio manually.

- **Existing native questions can be reviewed** if DSH saved the complete question and result. Missing records are not filled with invented answers.
- **Old choice-card answers cannot be recovered automatically.** Earlier text without a link to its question is not treated as a recorded selection. Choosing again sends a new answer.
- **Submitted and queued does not mean answered.** The card shows an answer only after it enters the conversation history. If you remove a pending answer from the queue, you can choose again.
- **The plugin reads records from the current DSH connection** and does not send answers to an external model for processing. If a remote image or audio file becomes unavailable, the choice record remains, but the media may no longer open.

## Feedback and further reading

Report problems in [GitHub Issues](https://github.com/Ryuu-64/dsh-answered-questions/issues), including your DSH version, question type, and steps to reproduce. Leave out secrets and private conversations.

QQ group: **1129212995**.

- [Compatibility and history limits (Chinese)](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/compatibility.md)
- [Acknowledgments](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/NOTICE.md) · [MIT license](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/LICENSE)
