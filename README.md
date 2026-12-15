# dsh-answered-questions · Answered Questions for DeepSeek Harness

English | [简体中文](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/README.zh-CN.md)

npm: [@ryuu-64/dsh-answered-questions](https://www.npmjs.com/package/@ryuu-64/dsh-answered-questions) · Maintained by [Ryuu-64](https://github.com/Ryuu-64) · [Screenshots and overview](https://www.ryuu64.top/dsh/en/dsh-answered-questions/)

Keep the question, every option, and your answer visible in **DeepSeek Harness (DSH)** after you reply. Return to a conversation later and see what you chose, along with the alternatives.

## Install

Open [installation options](https://www.ryuu64.top/dsh/en/dsh-answered-questions/#install) and copy the versioned package name under **Install manually**. In DSH, open **Plugins → Add plugin**, paste the name and enable it. The same page offers an install prompt and terminal commands for Desktop and Web.

DSH checks the selected release’s requirements. To choose another release, use `@ryuu-64/dsh-answered-questions@VERSION` with its exact version. [Latest npm manifest](https://registry.npmjs.org/@ryuu-64%2Fdsh-answered-questions/latest)

To try a checkout, check [`peerDependencies` on main](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/package.json) and [install the development dependencies](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/docs/development.md). Run `npm pack` in the repository and replace the versioned package name in the terminal command with the absolute path to the resulting `.tgz` file.

## Try it

Ask the assistant to use the native question tool, for example:

> Use ask_user_question to ask which fruits I want to bring. Let me select more than one and add anything else I want to bring.

1. Select two options in DSH's question panel, add a written answer, and submit.
2. Return to the chat. The complete card keeps both selections, the other options, and your text.
3. Refresh or reopen the conversation to review your answer again. Load earlier history if the question is not yet visible. When a request contains several questions, use the arrows at the bottom of the card to move between them.

Compatible with [dsh-choice](https://github.com/machine202502/dsh-choice).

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

- [Acknowledgments](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/NOTICE.md) · [MIT license](https://github.com/Ryuu-64/dsh-answered-questions/blob/main/LICENSE)
