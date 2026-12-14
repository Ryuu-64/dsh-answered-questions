// Of the supported hosts, only 0.2.0-rc.2 predates both userText and chat
// groupTree. It folds all custom turn/step nodes into the completed process.
export function cardDefinition(conversation, definition) {
  if (conversation.userText) return definition;
  return {
    ...definition,
    buildViewNode(context) {
      const node = definition.buildViewNode(context);
      if (!node) return node;
      // Keep the event anchor, so a session-level card stays at its original
      // position even when the turn's process is collapsed on history replay.
      return { ...node, location: { kind: 'session' } };
    },
  };
}
