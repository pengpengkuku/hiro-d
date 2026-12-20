# SapphireButton · 水晶按钮

[直接打开画廊](../../gallery/index.html)　·　[光照规范](../../standards/03.md)　·　[原画与取色](../../standards/02.md)

适合明确、重要、反复点按的主操作，例如核对包装或确认选择。让人先看到结果，再找到动作。批量列表的每一行、普通导航、商品色样、永久状态指示不需要这束光。

## HTML

将本目录的 [sapphire.css](sapphire.css) 与页面放在一起，或调整下面的相对路径。无需运行脚本就有光照与按压反馈。业务动作由页面负责。

```html
<link rel="stylesheet" href="./sapphire.css">
<button type="button" class="hd-sapphire">确认选择</button>
```

## React

在支持导入 CSS 和 TSX 的 React 项目中，把 [SapphireButton.tsx](SapphireButton.tsx) 和 [sapphire.css](sapphire.css) 一起放到同一目录。组件使用具名导出，默认 type="button"，保留原生属性、事件、className 和 ref。表单提交显式使用 type="submit"。

```tsx
import { SapphireButton } from "./SapphireButton";

export function Compare({ original, toggle }: { original: boolean; toggle: () => void }) {
  return (
    <SapphireButton aria-pressed={original} onClick={toggle}>
      对照原包装
    </SapphireButton>
  );
}
```

这是本地源码交付。无需安装设计库或调光脚本。不要混入历史版 .sapphire、其他主按钮皮肤或全局按压缩放。沿用宿主字体，建议使用简短动词。加入图标时保留可读标签，装饰图标设置 aria-hidden。只放图标时提供 aria-label。禁用用原生 disabled。给焦点外圈留出至少 7px，避免父容器裁切。

## 标签长短不同，手要留在原处

把两个状态放在同一格，让宽高容得下较长的一项。只改按钮的 aria-pressed，两个标签不需要脚本测量或填充空格。无障碍名称保持不变，按下状态单独传达。React 可用同样的子结构与布尔属性。

```html
<button type="button" class="hd-sapphire" aria-label="收藏报告" aria-pressed="false">
  <span class="hd-labels"><span>收藏报告</span><span>已收藏</span></span>
</button>
```

如果文案本身不变，直接使用普通文本。更长的内容请优先精简，避免挤占相邻动作。

## 参数与判断

CSS 顶部的自定义属性是实现的唯一数值来源。主蓝、下缘光心和入光强度分别由 `--hd-blue`、`--hd-beam`、`--hd-flux` 定义。日常沿用默认值。调光实验可以在按钮自身覆盖，避免更改整个产品。

**PM-CONFIRMED**　右上主光，日常样本的 +22° 映射为 50% + 22 × 0.71% = 65.62%，强度 74%。下缘透光偏右，文字与命中区保持原位。按住收窄收暗，松开原地恢复。静止时没有扫光。这里用 CSS 在普通屏幕模拟，不代表物理测得的光照角度。

**PROVISIONAL**　当前高光宽度、明暗差、圆角与反馈时长属于此候选实现。以手感判断，不推广成全局动效参数。亮面只在内部图层变化。减少动态时仅改明暗，提高对比或减少透明度时保留实色反馈。强制颜色使用系统配色。

[独立复用页](../../verification/consumer.html)　·　[实测记录与边界](../../verification/sapphire.md)

## 一次验收

打开画廊，盯着金额连续切换。按住不放，看下缘的光是否收住，拖出按钮后松开应取消。Tab 聚焦后用空格与 Enter 操作，确认结果、焦点与目标位置。尝试窄窗口、放大文字、禁用和减少动态。反例是历史试样在按下时放大亮斑并缩小整个点击目标。新页面复用时从自己的真实动作再走一遍。
