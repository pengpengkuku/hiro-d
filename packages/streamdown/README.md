# Streamdown 整页阅读试样

[打开设计指南](../../gallery/streamdown.html) · [直接回放](../../gallery/streamdown.html?play) · [首篇原稿](intro.md)

中文阅读默认使用[第 19 章精密排版](../../standards/19.md)。按[接入示例](../../references/markdown.md#precision-typography)在当前样式之后加载[共用 CSS](../markdown/precision.css)，默认沉浸，快速查阅时在同一元素上加 `data-density="compact"`，保留 `hd-precision` 类名。

**PM-CONFIRMED · 正文**　两种密度与章节间距沿用第 19 章。对话中的[工作进展](../../standards/20.md)独立排版，最终答案进入正文层。

**PROVISIONAL · 整书外壳与回放**　按[数学建模指南](https://ashuigordon.github.io/Mathematical-Modeling-Guide/chapter01/intro.html)的整页格式制作。以 HIRO D 自有文本呈现，保留原有的 [Markdown 阅读定稿](../markdown/README.md)。直接打开本地 HTML，保留 JS 和字体。依次加载共用 markdown.css、书架 reader.css 和共用 precision.css。试样仅在本地运行。

## 读一遍，再打断它

- 默认读完整文章。左栏同时显示全书章节和本页小节，点标题可定位，方向键左右翻页。拖动目录边缘调宽，双击复原。小窗口点菜单打开，选中后收起。
- 画笔切换 Auto、Light、Rust、Coal、Navy 和 Ayu。Auto 随系统在 Light 与 Navy 之间切换。书名回到页首。按 / 或 S 在本地搜「唤醒」，上下选择、回车定位，Esc 退出。右上角打印整份指南。
- 按 R 开始回放，P 暂停或继续，F 切换速度，End 直接看完。按 ? 查看快捷键。切到别章时应停止当前回放。回放将本地 Markdown 逐段送给 Streamdown，不连接模型。
- 观察同一篇文章的第一条引文、三个层级的标题、加粗列表、勾选框和结尾。收起目录后再次翻页，检查侧栏与正文是否指向同一章节。切换主题时确认文字没有位移。

## 设计依据

在原页实际操作并查阅其公开的布局和交互脚本。源站的阅读器基于 [mdBook](https://github.com/rust-lang/mdBook/tree/v0.5.2)。本试样自行实现界面，不依赖 mdBook。以下尺寸采用 CSS 像素。

| 部位 | 原页行为与试样取舍 |
| --- | --- |
| 空间 | 默认目录宽 300，拖动区宽 8，工具列高 50 加 1 条底线。正文居中，默认沉浸最大宽 680，紧凑最大宽 750。 |
| 排版 | 沉浸正文 17、段距 12，紧凑正文 16、段距 10。两版行高均为 1.65。常规宽度下 24 的二级标题前留 30、后留 9。窄窗按共用 CSS 收紧。 |
| 导航 | 目录开着时大于 1380 才显示两侧翻页区，收起时大于 1080 即显示。其余尺寸将翻页放在文末。小于 620 时目录推开正文。 |
| 阅读位置 | 当前页目录按标题层级缩进。向下读以约 150 为切换线，向上回看逐步放宽至 300，靠近页尾时照顾末段。点击目录优先定位目标。 |
| 功能差异 | 源站实测输入「建模」无匹配。本试样用中文子串搜索。图标重新绘制，内容与目录长度不同，宽度变化时会自然换行。串流回放是本地增加的功能。 |

## 初版对照记录

以下坐标与篇数来自采用第 19 章之前的试验。当前按两种密度、同段定位和章节间距验收，不再以复现参考站的纵坐标为目标。

- 在 1280 × 720 的窗口中，原页与《设计语言简介》的 19 个标题从页首到页尾的纵坐标一致（取到 0.1 CSS 像素）。另按文档顺序核对标题、引文、段落、清单项和分隔线，共 69 个元素的类型和取整后的纵坐标一致。这项对照针对首篇，其他文章保留各自的篇幅。
- 初版逐一从目录打开 19 篇，每篇的二至四级标题数和对应目录项数相符，页面均无横向溢出。实测目录拖宽至 355 后双击回到 300，切换 Navy 后恢复 Auto，中文搜索并回车定位。另检查 390 × 844 的折叠目录和 1440 × 900 的两侧翻页。
- 在首篇回放到 6 个小节时暂停，滚到 557，点「显示全文」。页面高度从 1277 增至 3455，目录补齐为 18 个小节，滚动位置仍为 557，当前小节为「让操作顺手」。

## 复用范围

[BookMarkdown.jsx](BookMarkdown.jsx) 处理文章与标题锚点。[reader.jsx](reader.jsx) 处理导航、阅读状态、搜索、打印和回放。[reader.css](reader.css) 包含整页样式和全局选择器，只在独立阅读页使用。只需正文时使用共用 markdown.css 和 precision.css。章节沿用 hd-markdown，外层使用 hd-precision。应用保留自己的安全处理和自定义组件。

[build.mjs](build.mjs) 按清单读取仓库内 01–20 章与辅助文章并生成离线脚本与授权清单。源稿改变后需重建。构建时分别传入已有模块目录与 esbuild 目录，无需在仓库安装依赖。

```sh
node packages/streamdown/build.mjs <node_modules目录> <esbuild目录>
```

验证环境使用 React 19.2.8、Streamdown 2.6.0 和 esbuild 0.28.2。只用于本地可信文档试读。未接入应用的附件、权限、公式、图表或会话。源站的数学插件与代码运行环境不在本次页面格式复现范围内。

## 来源

[Open Sans](https://github.com/rust-lang/mdBook/tree/v0.5.2/crates/mdbook-html/front-end/fonts) 使用原字体文件，保留[字体授权](fonts/OPEN-SANS-LICENSE.txt)。离线脚本包含的第三方软件见[版本和许可](THIRD-PARTY.txt)。
