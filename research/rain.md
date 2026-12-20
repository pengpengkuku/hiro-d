# 雨後

[看原畫](../assets/after-rain.png)　·　[打開《內潤的藍》](../assets/light.html)　·　[對照第一份樣本](../assets/index.html)

雨停了。橋下的燈還亮著。

> 水晶下部分的那一抹藍色。那種內潤的藍光

**PM-CONFIRMED**　這是你從畫裡挑出來的感覺。把目光移到水晶下端，會看見深藍包著一小束很亮的藍。沿著它往下看，晶體在水面前收成一個尖角。再往下一點，光才在漣漪裡散開。

## 把藍留在哪裡

我在原畫上讀了五個像素。座標從左上角 (0, 0) 起算。在試樣裡選擇任一色塊，白圈會指向原來的位置。

| 原畫位置 | 色值 | 畫裡的角色 |
| --- | --- | --- |
| 1070, 650 | `#001968` | 透光處旁邊的暗面 |
| 1120, 590 | `#012EA5` | 立體切面裡的濃藍 |
| 1120, 550 | `#014EF9` | 藍色開始變亮的地方 |
| 1080, 630 | `#0395FF` | 晶體下段透出的明藍 |
| 1090, 650 | `#7AE6FE` | 一小段冰藍色的反光 |

這裡有個巧合。第一份 FBA 樣本的操作色是 `#002FA7`，水晶裡那塊濃藍是 `#012EA5`。紅、綠、藍三個通道各只差 1、1、2。喜歡的藍原來很早就在作品裡了。這一次，我們找到光該如何穿過它。

## 下一次一起調光

**PROVISIONAL**　《內潤的藍》是這次試樣的題名。預設光位 +22°、入光強度 74%。先左右拖動水晶，停在喜歡的切面，再慢慢調入光強度。按「記下這束光」可複製這一組設定。重新開啟檔案會回到預設值。

選「應用」回到白底。先看每盒費用，再點「看原包裝」。如果那點藍光讓人更快找到下一步，又沒有遮住白字，就值得留下。若它讓人第一眼先看按鈕，光就太多了。

原畫由內建圖像生成工具 `image_gen` 創作，PNG 尺寸 1672 × 941。取色以存下來的原圖為準。調光頁的晶體是獨立建立的多面體，程式計算切面的光路，再以簡化的材質和環境光呈現。按鈕用 CSS 模擬，整份試樣以一般螢幕為目標，沒有做 HDR 亮度校準。

## 原畫生成提示詞

以下保留當時的完整英文提示詞，方便日後延伸同一個世界。原圖 SHA-256 為 `7CFC159573ABE5A3344C3CEAF6F059DB25B8442FAEF88380322B44D5AFBC0638`。

```text
Use case: stylized-concept
Asset type: original fine-art widescreen cinematic key visual for our own product design language. A single edge-to-edge image in wide landscape, 16:9. No text, no typography.
Scene: the morning after rain, inside the haunting flooded ruins of an immense abandoned futuristic transit hall. Vast weathered warm silvery concrete ribs, chipped and broken through to luminous pearl morning sky, a distant drowned urban skyline visible between them. A thin saturated electric blue neon strip still works along a fragment of the old structure. The bottom quarter is shallow dark mirror water with exquisite real reflections broken by tiny ripples.
Subject: One exceptionally beautiful, large, asymmetrically faceted spear of clear sapphire optical crystal, its longer axis almost vertical and slightly tilted. It hovers just a breath above that water, suspended at the right-hand third. A sculptural precision-cut monolith with broad polished planes and razor-thin bevels, streaks of daylight split into ice blue, ultramarine and near-black within it, intricate physically credible internal reflections, a tiny dazzling needle of white spectral light at one edge and electric blue caustics cast onto the water. It should feel like an extraordinary art object photographed in a real place. Monumental silence, advanced technology still alive in the ruin.
Composition: low camera near water, a clearly outlined single crystal takes about half the image height, suspended against sky at x=64 percent. The left third is a quiet large area of shadowed architectural mass. Powerful graphic silhouette and poetic restraint, purposeful negative space, disciplined architectural lines. Extremely high-end cinematic photorealism, premium industrial design campaign, fine surface texture and crisp edges, sharp focus, luminous bright cool daylight with deep shadows. Keep blue light localized, a single signature color in a largely neutral world. No night, no misty blur, no flat overall blue wash, no purple or pink, no rainbow palette, no extra floating shards, no scattered sparkles, no fantasy magic, no people, no logos, no signs or writing, no HUD, no border or watermark.
```
