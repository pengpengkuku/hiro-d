# Markdown 阅读样式

[试读 HIRO D](../../gallery/reading.html) · [带走 markdown.css](markdown.css) · [原文](../../README.md)

**PM-CONFIRMED · Markdown 阅读样式**　以工作室 README 试读页的标题层级、段落间距、引文、表格、目录与 Auto 明暗切换为准。正文最大宽度 750 px，行高 1.65，浅色正文纯黑。切换明暗时保持阅读位置。适用范围限于 Markdown 阅读场景。

设计参考为[《数学建模指南》的 SVM 阅读页](https://ashuigordon.github.io/Mathematical-Modeling-Guide/chapter05/svm-classification.html)。试读内容为仓库 README 的一次静态渲染，更新原文后需要同步试样。

复制一份 CSS，在应用原有的基础样式之后引入。将类名加到已渲染的正文容器上。

```html
<link rel="stylesheet" href="./markdown.css">
<article class="hd-markdown">
  <h1>HIRO D</h1>
  <p>我们研究美，理解感知，雕琢体验。</p>
</article>
```

- 默认跟随系统。应用有自己的主题选择器时，在容器或其父级设置 `--hd-reading-scheme: light` 或 `--hd-reading-scheme: dark`。移除该配置即回到 Auto。需要支持 CSS `light-dark()` 的浏览器。
- 默认最大行宽 750 px，用 `--hd-reading-width` 覆盖。外层负责屏幕边距。固定工具栏下的锚点避让距离可用 `--hd-reading-offset` 指定。
- CSS 只处理正文。目录、下载和选择器在试读页内，集成时可直接沿用应用的导航。Markdown 解析、内容安全、代码高亮和公式仍由应用处理。试读页无需安装工具、联网或启动服务。

复核时跳到「我们希望积累什么」，切换浅色、深色和 Auto。标题应在同一位置，表格能完整阅读。窄屏打开目录再选一节，目录应收起，标题在工具栏下可见。
