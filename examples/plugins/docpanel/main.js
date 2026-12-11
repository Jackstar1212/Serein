function createPanel() {
  let line;
  let subscription;

  return {
    mount(host, target) {
      line = target.root.ownerDocument.createElement('p');
      target.root.appendChild(line);

      function refresh() {
        const info = host.getDocumentInfo();
        line.textContent = info.title + ' · ' + info.charCount + ' 字符';
      }
      refresh();
      subscription = host.onDocumentChange(refresh);
    },
    setFromHost() {},
    unmount() {
      subscription?.dispose();
      line?.remove();
    },
  };
}

export default {
  id: 'docpanel',
  name: '文档概况',
  version: '1.0.0',
  register(registry) {
    registry.registerChromePanel({
      kind: 'chrome',
      slot: 'float',
      id: 'plugin:docpanel.summary',
      label: '文档概况',
      create: createPanel,
    });
  },
  async activate() {},
  async deactivate() {},
};
