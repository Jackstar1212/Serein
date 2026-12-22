<p align="center">
  <img src="docs/assets/readme/serein-icon.png" width="96" height="96" alt="澄雨的蓝色羽毛笔图标">
</p>

<h1 align="center">澄雨 Serein</h1>

<p align="center">澄雨是一款本地 Markdown 编辑器，可以边写边看排版效果。<br>笔记和文章都保存在自己的文件夹里，写完可以导出 PDF。</p>

<p align="center"><strong>1.0.1 · Alpha</strong>　｜　Windows Universal · macOS Universal · Linux x64 / ARM64</p>

<p align="center">
  <a href="#功能特色">功能特色</a> ·
  <a href="#常用功能">常用功能</a> ·
  <a href="#安装">安装包</a> ·
  <a href="wiki/Home.md">中文使用手册</a> ·
  <a href="CHANGELOG.md">更新日志</a> ·
  <a href="https://github.com/Jackstar1212/Serein/issues">反馈问题</a>
</p>

![现代界面的 Welcome.md：左侧是文档大纲，右侧是中文欢迎页和可以照着输入的 Markdown 示例](docs/assets/readme/modern-welcome.png)

## 功能特色

**一份 Markdown，两种编辑体验。**<br>
CodeMirror 的精确，ProseMirror 的直观。在澄雨里，兼而有之。

CodeMirror 擅长文本与源码编辑，ProseMirror 擅长结构化文档与富文本编辑。澄雨将两者结合，让用户可以根据当前的写作需求选择编辑方式，同时共用一份 Markdown 文档。

### 一份文档，四种视图

| 视图 | 适合什么时候用 |
| --- | --- |
| **实时** | 写正文时直接看到标题、列表和表格的排版，也能就地改字、勾选任务。 |
| **源码** | 直接编辑 Markdown 原文，检查链接地址、列表缩进或 HTML 标记。 |
| **分栏** | 左边改源码，右边同步看排版，方便核对一段嵌套列表或一张表格。 |
| **阅读** | 写完从头通读，把注意力放回文章内容。 |

![经典界面分栏编辑《晨间手冲咖啡指南》：左边是带行号的 Markdown 源码，右边是对应的排版](docs/assets/readme/classic-split.png)

*经典界面 · 分栏视图。左边是 Markdown 源码，右边可以直接看到器具清单、冲煮步骤和分段注水的勾选框。*

### 文字配色、高亮与表格

咖啡豆用量用咖啡色标出，水温用淡黄色高亮。文字颜色和高亮底色可以分别自定义，常用配色也能存成色块。

![咖啡指南实拍：豆量用咖啡色标出，水温以黄色高亮。点进冲煮参数表后，浮动工具栏显示对齐、底色、边框、列宽和行高控件。](docs/assets/readme/coffee-formatting.png)

点进单元格，就能用图中的浮动工具栏调整对齐、底色、边框、列宽和行高。上方浅绿色的表头横跨三列，用来标注整张冲煮参数表的粉水比。Markdown 和 HTML 表格都可以在正文里直接编辑、增删行列。合并 Markdown 表格的单元格时，澄雨会自动转换为 HTML 表格。

### 外部图片由你决定是否加载

打开带网络图片的文档时，澄雨默认拦截外部请求。下图中，指南引用的滤杯示意图来自 `coffee.example`，状态为“尚未授权”。你可以只允许这一次，也可以选定规则范围，保存允许或拒绝的决定。

![图片权限界面实拍：一项尚未授权的图片请求已选中，可查看来源、选择规则范围，并决定本次或始终允许、拒绝](docs/assets/readme/image-permissions.png)

## 常用功能

| 功能 | 在澄雨里可以做什么 |
| --- | --- |
| 文档编辑 | 插入标题、引用、链接、表格和任务列表；直接粘贴图片，或插入已有的本地图片。 |
| 长文写作 | 用大纲跳转章节，用打字机模式让当前行保持在视线附近；重新打开文档时可以回到上次读写的位置。 |
| 文件与标签 | 在文件树中浏览文件夹，同时打开多篇文档；需要对照两篇文章时，可以把标签拖到独立窗口。 |
| 查找与替换 | 在当前文档里查找和替换文字，或搜索整个文件夹的正文。记得一句原文，就能找回它所在的文件。 |
| 草稿与统计 | 暂存还没起文件名的草稿，写作时从状态栏查看字数和文档统计。 |
| 公式与图表 | 用 LaTeX 写公式，用 Mermaid 画流程图，让公式、图表和说明文字保存在同一份 Markdown 文件里。 |
| 导出与打印 | 导出 PDF、HTML 或 PNG，也可以直接打印。需要 Word 文档时，可通过 Pandoc 插件导出 DOCX。 |
| 快捷键与插件 | 用命令面板查找操作，按习惯调整快捷键；Alpha 版支持手动安装 `.sereinpkg` 插件。 |

## 三种外观

**现代**把当前标签和正文连在一起，**经典**用紧凑的工具栏给文章留出更多空间。下面的**液态玻璃**把常用工具放进浮动按钮组，侧栏随主题着色。界面布局和配色可以分别选择。

![液态玻璃界面编辑《晨间手冲咖啡指南》：顶部为浮动工具组，左侧大纲列出指南标题、器具清单和冲煮步骤](docs/assets/readme/glass-editor.png)

## 安装

在 [GitHub Releases](https://github.com/Jackstar1212/Serein/releases/latest) 下载适合自己系统的安装包。Windows 和 macOS 的通用包支持两种架构，Linux 请按处理器架构选择。

| 平台 | 1.0.1 · Alpha 安装包 |
| --- | --- |
| Windows x64 / ARM64 | [通用 EXE](https://github.com/Jackstar1212/Serein/releases/download/v1.0.1/Serein_1.0.1_universal-setup.exe) 自动选择架构。需要 Microsoft Edge WebView2 Runtime。 |
| macOS 14 及以上 · Apple 芯片与 Intel | 打开 [DMG](https://github.com/Jackstar1212/Serein/releases/download/v1.0.1/Serein_1.0.1_universal.dmg) 后将澄雨拖入“应用程序”，或使用 [PKG](https://github.com/Jackstar1212/Serein/releases/download/v1.0.1/Serein_1.0.1_universal.pkg) 按向导安装。 |
| Linux x64 | [DEB 安装包](https://github.com/Jackstar1212/Serein/releases/download/v1.0.1/Serein_1.0.1_amd64.deb) · [AppImage 便携版](https://github.com/Jackstar1212/Serein/releases/download/v1.0.1/Serein_1.0.1_amd64.AppImage) |
| Linux ARM64 | [DEB 安装包](https://github.com/Jackstar1212/Serein/releases/download/v1.0.1/Serein_1.0.1_arm64.deb) · [AppImage 便携版](https://github.com/Jackstar1212/Serein/releases/download/v1.0.1/Serein_1.0.1_aarch64.AppImage) |

Linux 版以 Ubuntu 22.04 为构建基线。使用 AppImage 前，请在文件属性里允许作为程序执行。ARM64 实机验证仍在进行，欢迎反馈设备型号和系统版本。

Windows 安装包暂未签名，macOS 版尚未通过 Apple 公证，系统可能提示无法验证发布者。可用发布页中的 `SHA256SUMS.txt` 核对文件。

从 1.0.0 升级请手动下载安装包。从 1.0.1 起，可在“帮助”菜单里检查更新，也可在偏好设置中开启每日自动检查。

## 关于澄雨

Serein 是法语里“黄昏细雨”的意思。**Write quietly. Think deeply.**

作者：[Jackstar1212](https://github.com/Jackstar1212) 和 [Kroytz](https://github.com/Kroytz)。

澄雨目前采用专有许可。公开仓库用于发布说明、精选文档和问题反馈；第三方组件的许可证与致谢收录在“帮助 → 关于 Serein”中。

[项目宣言](MANIFESTO.md) · [设计愿景](docs/vision.md) · [问题反馈说明](ISSUE_TEMPLATE.md)
