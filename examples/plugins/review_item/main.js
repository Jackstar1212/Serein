let context;

export default {
  id: 'review_item',
  name: '复核清单',
  version: '1.0.0',
  register(registry) {
    registry.registerCommand('plugin:review_item.insert', () => {
      context.core.insertText('- [ ] 复核正文');
    });
  },
  async activate(ctx) {
    context = ctx;
  },
  async deactivate() {
    context = undefined;
  },
};
