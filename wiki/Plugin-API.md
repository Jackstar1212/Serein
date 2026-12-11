[澄雨使用手册](Home.md) · [插件制作与安装](Plugins.md)

# 插件 API 入门

插件通过清单向澄雨声明入口和权限，通过 JavaScript 模块注册命令或界面，再通过宿主提供的上下文访问当前文档。本页介绍 1.0.0 Alpha 的常用扩展接口。下面先从空目录编写一个命令，再介绍面板和其他接口。

## 从零编写“插入复核项”命令

这个插件在当前光标处插入一个 Markdown 待办项。制作过程只需要文本编辑器和已安装的澄雨。打开“偏好设置 → 插件 → 打开插件文件夹”，建立如下目录。所有文件使用 UTF-8 编码。

```text
review_item/
  serein-plugin.json
  main.js
  locales/
    zh-cn.lang
```

**第一步，填写清单。** 将以下内容保存为 `serein-plugin.json`。`id` 是插件的稳定标识，后续更新沿用该值。`main` 指定入口文件；这条命令需要向当前文档写入文字，因此声明 `document.write`。

```json
{
  "id": "review_item",
  "name": "复核清单",
  "version": "1.0.0",
  "manifestVersion": 1,
  "apiVersion": 1,
  "engines": { "serein": ">=1.0.0" },
  "main": "main.js",
  "permissions": ["document.write"]
}
```

**第二步，编写入口。** 将以下内容保存为 `main.js`。注册时传入一个函数；用户从命令面板运行命令时，澄雨才会执行它。

```js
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
```

**第三步，命名命令。** 将以下内容保存为 `locales/zh-cn.lang`。命令 ID 末尾的 `insert` 对应译文键 `command.insert`；显示名称可以修改。

```text
@name = "简体中文"
name = "复核清单"
command.insert = "插入复核项"
```

**第四步，运行并核对。** 在插件页点击“刷新”，打开“复核清单”的开关，确认文档写入权限。回到中文界面的文档窗口，切到“源码”，把光标放在一个空行的行首。按 `Ctrl+Shift+P`（macOS 为 `⌘+Shift+P`），搜索“插入复核项”并执行。源码中应出现 `- [ ] 复核正文`；切换到“实时”，即可勾选这一项。

**第五步，打包分享。** 选中清单、入口和 `locales` 文件夹，将它们压缩成 ZIP，把扩展名改为 `.sereinpkg`。打开压缩包，应能在第一层看到 `serein-plugin.json`。接收者在“偏好设置 → 插件 → 导入插件…”中选择该包，然后确认启用。[插件制作与安装](Plugins.md)介绍如何更新已有插件和检查安装问题。

## 清单与生命周期

| 文件或方法 | 作用与示例 |
| --- | --- |
| `serein-plugin.json` | 声明插件 ID、入口文件、版本和权限。`manifestVersion` 是清单格式，`apiVersion` 是接口版本（示例均为 1），`engines.serein` 是兼容的宿主版本范围。 |
| `register(registry)` | 注册命令。时间戳的命令 ID 是 `plugin:stamp.now`；自己的命令使用 `plugin:<自己的 ID>.<命令名>`。 |
| `activate(ctx)` | 插件在文档窗口启用时取得宿主提供的上下文。示例保存它，供稍后执行命令时使用。 |
| `deactivate()` | 停用时释放引用和插件自行持有的资源。 |
| `locales/zh-cn.lang` | 用 `command.now` 给命令起中文名；插件可用 `ctx.i18n.t('toast.ready')` 取得自己的启用提示。 |

## 侧栏面板与浮动面板

插件可以在文档窗口内显示自己的界面。例如，文档统计适合放在左侧栏，需要在编辑时随时查看的工具可以放在浮动面板。两者都通过 `registry.registerChromePanel` 注册，由澄雨创建容器并管理面板的挂载和卸载。当前公开 API 没有创建独立原生窗口的接口。

| 显示位置 | 注册时的 `slot` | 清单权限 |
| --- | --- | --- |
| 左侧栏，大纲或文件列表下方 | `sidebar` | `ui.sidebar` |
| 当前文档窗口内的浮动层 | `float` | `ui.float` |

[《编写文档概况面板》](Plugin-Panels.md)提供完整清单、JavaScript 入口和可直接安装的示例包。示例从浮动面板读取文档标题和字符数，在编辑时刷新，并演示如何将同一面板改放在侧栏。

面板的 `mount(host, target)` 接收两个对象。`target.root` 决定界面画在哪里；`host` 提供当前窗口的文档信息、选区和事件。面板需要跟随文档变化时，保存 `host.onDocumentChange(callback)` 返回的订阅，并在 `unmount()` 中调用它的 `dispose()`。

## 编辑视图扩展

通过 `registry.registerSurface` 注册视图扩展。描述对象包含 `kind: 'view'`、视图名 `view`、位置 `slot`、唯一的 `id` 和创建实例的 `create` 函数。清单中的权限与显示位置对应。

| 用途 | `view` / `slot` | 清单权限 |
| --- | --- | --- |
| 自定义源码编辑器，如提供 Vim 模式 | `source` / `editor` | `view.source.surface` |
| 在阅读视图标注正文 | `reading` / `decoration` | `view.reading.decorate` |

接口中还定义了源码视图的 `gutter`、`status` 和实时视图的 `overlay`。当前 Alpha 的桌面界面已接入上表两种视图位置；制作需要直接显示的辅助工具时，可使用侧栏或浮动面板。

源码编辑器一次使用一个。用户启用插件、授予替换编辑器的权限并选用该控件后，源码视图与分栏左侧都会使用它。自定义控件通过宿主的 `replace`、`setSelection`、`undo`、`redo` 修改内容和选择范围，这样撤销与重做仍沿用文档的编辑历史。

## 文档、提示与存储接口

| 想做的事 | 接口 | 清单权限 |
| --- | --- | --- |
| 读当前文档的 Markdown | `ctx.core.getDocumentContent()` | `document.read` |
| 在光标处添加文字 | `ctx.core.insertText(text)` | `document.write` |
| 弹出简短提示 | `ctx.ui.toast(message)` | 无需另行声明 |
| 在状态栏显示一段文字 | `ctx.ui.statusBar.set(text)` | 无需另行声明 |
| 保存插件自己的选项或记录 | `ctx.storage.get`、`ctx.storage.set` | 无需另行声明 |

读取选区时，先调用 `ctx.core.getSelectionSnapshot()` 取得 `{ from, to }`，再将两个位置传入 `ctx.core.getRangeText(from, to)`。偏移量按 Markdown 原文计算，适合在源码视图或分栏左侧使用。没有活动的源码选区时，快照可能返回两个零。

```js
const { from, to } = ctx.core.getSelectionSnapshot();
const selected = ctx.core.getRangeText(from, to);
ctx.ui.toast(selected || '请先在源码中选择一段文字');
```

`ctx.storage` 按插件 ID 独立保存 JSON 值，读写都是异步操作。例如 `await ctx.storage.set('lastFormat', 'date')` 可保存上次选择的格式，下次启用时用 `await ctx.storage.get('lastFormat')` 读取；初次读取尚未设置的键会得到 `null`。只需在本次启用期间使用的状态可以保存在插件实例中。

## 命令、提示和权限

时间戳命令和上面的待办命令都只在光标处插入文字，清单只需声明 `document.write`。执行该命令时，澄雨会在当前光标位置插入时间。命令注册在 `register` 中；获取当前文档、弹出提示等操作使用对应窗口的 `ctx`。

命令的中文名称来自插件自己的 `locales/zh-cn.lang`。例如 `plugin:stamp.now` 对应 `command.now`。启用提示等文字可用 `ctx.i18n.t(key)` 读取。界面需要持续显示信息时，使用 `ctx.ui.statusBar.set(text)`；操作完成的简短反馈适合用 `ctx.ui.toast(text)`。

普通权限随启用确认生效。涉及文件、剪贴板、网络、启动外部程序或替换源码编辑控件的权限，由用户在插件设置中单独授权。某项可选操作需要授权时，应在调用处处理 `PermissionDeniedError`，向用户说明具体功能需要的权限。例如，一个统计文档字符数的面板可以在没有文件系统读取权限时继续显示当前文档的信息。

## 文档事件与界面更新

插件可在 `activate(ctx)` 中监听 `document:changed`（正文变化）、`tab:switched`（切换标签）和 `locale:changed`（界面语言变化）。例如，下面的代码放入 `activate` 后会显示当前 Markdown 原文的字符数，切换标签时更新。清单须声明 `document.read`。

```js
function refreshCount() {
  const length = ctx.core.getDocumentContent().length;
  ctx.ui.statusBar.set(length + ' 字符');
}
refreshCount();
ctx.events.on('document:changed', refreshCount, ctx.subscriberId);
ctx.events.on('tab:switched', refreshCount, ctx.subscriberId);
```

## 渲染器、导出器与字体

| 扩展 | 注册方式 | 作者需要提供的内容 |
| --- | --- | --- |
| 代码块渲染器 | 在 `register` 中调用 `registry.registerRenderer(language, definition)` | 语言标识、适用范围 `context`（`edit`、`export` 或 `both`）和异步 `render(code, options)`。渲染函数返回含 `type` 和 `content` 的结果；可按 `options.purpose` 区分预览和导出。Mermaid 使用这一机制。 |
| 导出器 | 在 `register` 中调用 `registry.registerExporter(exporter)` | 格式标识 `format`、显示名 `label`、扩展名 `extension` 和异步 `generate(doc, options, context)`。返回值含 `filename` 和 `data`（字符串或 Blob）。 |
| 字体包 | 在 `activate` 中调用 `ctx.fonts.register(font)` | 提供字体族名 `family`、类别 `category` 和 `faces`。每个字重通过 `src` 引用包内字体文件，如 `fonts/Regular.woff2`。启用后可在外观设置中选择。 |

相关教程：[插件制作与安装](Plugins.md) · [编写文档概况面板](Plugin-Panels.md)
