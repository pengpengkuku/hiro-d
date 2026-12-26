# Markdown 阅读样式

[试读 HIRO D](../../gallery/reading.html) · [带走 markdown.css](markdown.css) · [原文](../../README.md)

中文阅读默认使用[第 19 章精密排版](../../standards/19.md)。按[接入示例](../../references/markdown.md#precision-typography)在当前样式之后加载[共用 CSS](../markdown/precision.css)，默认沉浸，快速查阅时在同一元素上加 `data-density="compact"`，保留 `hd-precision` 类名。

**PM-CONFIRMED · Markdown 阅读样式**　以工作室 README 试读页的标题层级、段落间距、引文、表格、目录与 Auto 明暗切换为准。沉浸版正文最大宽度 680 px，紧凑版 750 px，行高均为 1.65，浅色正文纯黑。切换明暗时保持阅读位置。适用范围限于 Markdown 阅读场景。

设计参考为[《数学建模指南》的 SVM 阅读页](https://ashuigordon.github.io/Mathematical-Modeling-Guide/chapter05/svm-classification.html)。试读内容为仓库 README 的一次静态渲染，更新原文后需要同步试样。

复制基础和精密排版两份 CSS，在应用原有的基础样式之后引入。将类名加到已渲染的正文容器上。

```html
<link rel="stylesheet" href="./markdown.css">
<link rel="stylesheet" href="./precision.css">
<article class="hd-markdown hd-precision">
  <h1>HIRO D</h1>
  <p>我们研究美，理解感知，雕琢体验。</p>
</article>
```

- 默认跟随系统。应用有自己的主题选择器时，在容器或其父级设置 `--hd-reading-scheme: light` 或 `--hd-reading-scheme: dark`。移除该配置即回到 Auto。需要支持 CSS `light-dark()` 的浏览器。
- 单独使用基础样式时最大行宽 750 px，用 `--hd-reading-width` 覆盖。外层负责屏幕边距。固定工具栏下的锚点避让距离可用 `--hd-reading-offset` 指定。
- CSS 只处理正文。目录、下载和选择器在试读页内，集成时可直接沿用应用的导航。Markdown 解析、内容安全、代码高亮和公式仍由应用处理。试读页无需安装工具、联网或启动服务。

复核时跳到「我们希望积累什么」，切换浅色、深色和 Auto。标题应在同一位置，表格能完整阅读。窄屏打开目录再选一节，目录应收起，标题在工具栏下可见。

## 精密的优雅 · 文稿纸白

**PM-CONFIRMED · HIRO Paper White**　[展览手记](../../lab/manuscript.html)的浅色阅读模式默认使用 `#FBFAF6`。在试页中选择米白，浓度调到 27%，即可重现这张纸。接入时在 `markdown.css` 之后载入 [reading-mask.css](reading-mask.css)，给正文的外层加上 `hd-reader`。普通 Markdown 页面沿用原有的 Auto 明暗设置。

纸色铺到字下，正文保持纯黑。图说用 `#46474B`，靠近图片，给下一节标题留出更多空间。换纸色时，碗口那道白线仍在原处，插图保留原色。读者可以随时选回纯白。

打开[灰阶试读](../../lab/manuscript.html#gray)，在《桥下的蓝》读到一半时切换原色与灰阶。文字和倒影应停在原处。打开设置，勾号标明选中的纸色，外框标明键盘焦点。改动纸色后点“恢复默认”，确认回到米白 27%，保留当前预览模式。
