# 澄雨使用手册

澄雨是一款本地 Markdown 编辑器。文档保存在本地文件夹中，可以直接编辑排版后的正文，也可以查看和修改 Markdown 源码。

首次使用可阅读[《快速开始》](Quick-Start.md)，了解如何打开文档、切换视图和保存修改。

| 章节 | 主要内容 |
| --- | --- |
| [日常写作](Writing.md) | 设置文字颜色与高亮、编辑表格、管理外部图片权限，以及选择合适的编辑视图。 |
| [导出、保存与恢复](Files-and-Export.md) | 导出 PDF、保存文档副本，以及从草稿中恢复未保存的修改。 |
| [插件制作与安装](Plugins.md) | 手动安装和启用插件，修改示例命令并打包。 |
| [插件 API 入门](Plugin-API.md) | 从空目录写出“插入复核项”命令，再查阅文档读写、面板、事件和渲染接口。 |
| [编写文档概况面板](Plugin-Panels.md) | 从两个文件制作浮动面板，订阅文档变化，再将面板移至侧栏。 |
| [语言包制作与导入](Language-Packs.md) | 修改界面译文，使用完整词条模板制作并导入语言包。 |

## 示例下载

[咖啡指南（Markdown）](../docs/assets/readme/晨间手冲咖啡指南.md)用于练习正文编辑。[时间戳插件](examples/stamp.sereinpkg)演示在光标处插入文字，[文档概况插件](examples/docpanel.sereinpkg)演示显示面板。两个安装包均含完整示例代码，可作为 ZIP 打开。也可直接浏览[复核清单](../examples/plugins/review_item/)、[时间戳](../examples/plugins/stamp/)和[文档概况面板](../examples/plugins/docpanel/)的完整样板。

翻译界面可先试用[简短语言包](examples/coffee-zh.lang)，再从[完整中文词条模板](examples/zh-cn-1.0.0.lang)开始翻译。

## 安装澄雨

本手册适用于 **1.0.0 · Alpha**。Windows x64 用户运行安装程序后按向导完成安装；macOS 用户可打开 Universal DMG，将澄雨拖入“应用程序”，也可以选择 PKG 安装。启动后，从[快速开始](Quick-Start.md)打开第一篇文档。
