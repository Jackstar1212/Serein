[澄雨使用手册](Home.md) · [插件 API 入门](Plugin-API.md)

# 编写文档概况面板

这个插件在当前文档窗口内显示文件名和字符数。编辑正文时，字符数随之更新。可以先[下载文档概况插件](examples/docpanel.sereinpkg)，在“偏好设置 → 插件”中导入并启用，再对照下面两个文件了解实现。也可以直接按本页制作，使用纯文本编辑器即可。

## 插件清单

建立名为 `docpanel` 的文件夹，将以下内容保存为其中的 `serein-plugin.json`。清单中的 `main` 指向下一节的入口，`ui.float` 声明面板使用文档窗口的浮动层。

```json
{
  "id": "docpanel",
  "name": "文档概况",
  "version": "1.0.0",
  "manifestVersion": 1,
  "apiVersion": 1,
  "engines": { "serein": ">=1.0.0 <2.0.0" },
  "main": "main.js",
  "permissions": ["ui.float"]
}
```

## 面板入口

在同一文件夹建立 `main.js`，完整内容如下。

```js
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
```

澄雨为每个挂载位置调用 `createPanel()`，因此每个面板都有独立的元素和订阅。挂载时，`target.root` 是宿主为面板分配的容器。`refresh()` 先显示当前文档，再由 `onDocumentChange` 在内容变化时调用。`charCount` 按 Markdown 原文的字符串长度计算，包含空格、换行和格式标记。

`setFromHost(next)` 是接收宿主更新的入口。此例通过订阅刷新，因此保留空实现。面板关闭或重挂载时，`unmount()` 解除订阅并移除元素。

## 安装与核对

1. 打开“偏好设置 → 插件 → 打开插件文件夹”。将整个 `docpanel` 文件夹复制进去。打开它应直接看到清单和入口两个文件。
2. 回到插件设置，点击“刷新”，启用“文档概况”。返回文档窗口，打开一篇已保存的文档。面板应显示文件名和字符数。
3. 在文末输入一个普通汉字，面板的计数应增加一。关闭插件开关，面板随之移除。
4. 分享时，将清单和入口两个文件压缩为 ZIP，把扩展名改为 `.sereinpkg`。接收者可直接在插件页导入。完整安装与更新步骤见[插件制作与安装](Plugins.md)。

## 将面板放入左侧栏

在工作副本中将入口的 `slot` 改为 `'sidebar'`，将清单的权限改为 `["ui.sidebar"]`。将清单和入口中的插件版本一同更新后重新打包导入，确认新权限并启用。打开左侧的“大纲”或“文件”，即可在下方查看文档概况。
