# Awake · 唤醒按键

[体验与调光](../../gallery/awake.html) · [设计取舍](../../standards/06.md) · [验收](../../verification/awake.md)

**PM-CONFIRMED**　用于浅色工作面上需要用户主动操作的主按钮。保留黑字、银白键面、整面柔和亮起与退光。把它放在用户刚读完的内容附近。表格内每行都有操作时，优先用安静的文本按钮，避免路过时接连亮起。

## 离线 HTML

把 [awake.js](awake.js) 放到页面旁，加载一次。也可直接用相对路径指向本仓库的文件。无需构建、字体或联网。

```html
<script defer src="./awake.js"></script>
<hd-awake><button type="button" id="review">核对</button></hd-awake>
```

一个容器只放一个直接子按钮。事件、焦点、表单属性、disabled 和无障碍名称都交给里面的原生 button。提交表单显式写 type="submit"。脚本无法加载时保留原生操作。框架应复用同一个节点，直接更新文字，避免焦点丢失。长文案允许换行增高，相邻状态尽量保持相同行数。父容器可收窄，留出焦点环和光晕，不要裁剪溢出。

## React + TypeScript

将 [AwakeButton.tsx](AwakeButton.tsx) 和 awake.js 放在同一目录，保留客户端对 JS 的导入。项目提供 React。ref 指向原生按钮，默认 type="button"。

```tsx
import { AwakeButton } from "./AwakeButton";

export function Review({ onReview }: { onReview: () => void }) {
  return <AwakeButton onClick={onReview}>核对</AwakeButton>;
}
```

## 如何判断接对了

1. 用鼠标靠近，移入后迅速移出再折返。蓝光应从当前亮度续上。光带在底部水平截断，文字、轮廓、点击范围都不移动。
2. 用 Tab 看到独立焦点环，按空格或回车只执行一次。光效不延迟操作。等待时按业务需要禁用，并在按钮外说明结果或错误。不要以蓝光表示任务完成。
3. 试着把容器收窄到 132 px 并换成长标题。观察文字与底光是否仍完整。触屏点按后会短暂留光。系统减少动态时取消位移和按压过渡，保留原地明暗。强制颜色模式使用系统色。

参数以 awake.js 中的 defaults 为准。展厅的 configure 和 preview 只用于比较，产品正常接入无需调用。参数实验不改变定稿。
