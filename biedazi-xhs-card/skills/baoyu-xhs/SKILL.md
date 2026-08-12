---
name: baoyu-xhs
description: 小红书图文包装方法论合集（改编自 baoyu-skills 的 xhs-images / cover-image / article-illustrator）。提供 12 视觉风格 × 8 布局 × 3 配色、5 维封面、Type×Style×Palette 插画框架、A/B/C 大纲策略。本版关键改造：文字密集的封面/卡片走 guizang 的 HTML/CSS 真排版渲染（中文零错字），只有手绘插画类才用 ImageGen 出栅格图；多平台发布（公众号/X）标为需 Chrome 的可选能力。当用户要做小红书图文卡片、信息图、封面，或问"用什么风格/布局"时使用。
version: 1.0.0-workbuddy
adapted_from: github.com/JimLiu/baoyu-skills (baoyu-xhs-images, baoyu-cover-image, baoyu-article-illustrator)
---

# baoyu-xhs · 小红书图文包装方法论（WorkBuddy 适配版）

> 改编自 JimLiu/baoyu-skills 的三个小红书相关子技能。原版用外部图像后端（Codex imagegen / baoyu-image-gen / Cursor GenerateImage）**栅格生图**，且明令禁止用 HTML/CSS 替代——但这正是中文错字+塑料感的来源，与用户已采用的 guizang HTML/CSS 真排版路线冲突。
>
> **本版改造原则**：保留 baoyu 的全部「设计词汇与方法论」，但**渲染路由改写**——
> - 封面 / 信息图卡片 / 大字报（文字密集）→ 用 `guizang-social-card-skill` 的 HTML/CSS 真排版 + Playwright 渲染（中文零错字、矢量级清晰）。
> - 手绘插画 / 氛围图（文字少）→ 用 WorkBuddy `ImageGen` 出栅格图（参考 `ian-xiaohei-illustrations` 的小黑风或本 skill 的渲染维度）。
> - 多平台发布 → 标为可选高级能力（需本地 Chrome + 对应账号，原版用 Chrome CDP，本环境不直接执行其脚本）。

## 一、小红书图片卡片（xhs-images 方法论）

把内容拆成 1-10 张图文卡片。三个独立旋钮自由组合：

### 风格（12）
| Style | 描述 |
|---|---|
| `cute`(默认) | 甜美可爱少女风 |
| `fresh` | 清爽自然 |
| `warm` | 温馨亲和 |
| `bold` | 高冲击吸睛 |
| `minimal` | 极简高级 |
| `retro` | 复古怀旧 |
| `pop` | 活力撞色 |
| `notion` | 极简手绘线稿、知性 |
| `chalkboard` | 黑板粉笔画、教学 |
| `study-notes` | 蓝笔+红批+黄荧光真实手写 |
| `screen-print` | 海报风、半调网点、限定色 |
| `sketch-notes` | 手绘知识卡、奶油底+马卡龙色 |

### 布局（8）
`sparse`(1-2点) · `balanced`(3-4点) · `dense`(5-8点) · `list`(清单/排行) · `comparison`(对比) · `flow`(流程/时间线) · `mindmap`(中心放射) · `quadrant`(四象限)

### 配色（可选覆盖，替换风格默认色）
| Palette | 背景 | 强调 | 感觉 |
|---|---|---|---|
| `macaron` | 暖奶油 #F5F0E8 | 珊瑚 #E8655A | 柔和教学 |
| `warm` | 蜜桃 #FFECD2 | 赭石 #A0522D | 大地暖调 |
| `neon` | 深紫 #1A1025 | 荧光黄 #FFFF00 | 高能未来 |

### 预设（风格+布局快捷组合）
- **知识学习**：`knowledge-card`(notion+dense)、`checklist`(notion+list)、`concept-map`(notion+mindmap)、`tutorial`(chalkboard+flow)、`study-guide`(study-notes+dense)
- **生活分享**：`cute-share`(cute+balanced)、`cozy-story`(warm+balanced)、`product-review`(fresh+comparison)
- **观点冲击**：`warning`(bold+list)、`versus`(bold+comparison)、`clean-quote`(minimal+sparse)、`poster`(screen-print+sparse)

### 自动匹配（信号→组合）
beauty/fashion/cute→cute；health/nature→fresh；life/story/emotion→warm；warning/important→bold；professional/business→minimal；classic/vintage→retro；fun/wow→pop；knowledge/productivity→notion；education/tutorial→chalkboard；notes/study→study-notes；movie/opinion→screen-print；hand-drawn/图解→sketch-notes。无匹配回退 `cute-share`。

### 大纲策略（三选一，结构不同）
- **A 故事驱动**：个人经历为线，情感共鸣优先（Hook→问题→发现→体验→结论）。适合测评/分享/转变。
- **B 信息密集**：价值优先，高效交付（核心结论→信息卡→利弊→推荐）。适合教程/对比/清单。
- **C 视觉优先**：视觉冲击为核心，文字最少（主图→细节→生活场景→CTA）。适合高审美产品/生活方式。

### 卡片位置逻辑
| 位置 | 作用 | 典型布局 |
|---|---|---|
| 封面(图1) | 钩子+视觉冲击 | sparse |
| 内容(中部) | 每张一个核心价值 | balanced/dense/list/comparison/flow |
| 结尾(末张) | CTA/总结 | sparse/balanced |

## 二、封面图（cover-image 方法论）

5 维定制：
| 维度 | 取值 | 默认 |
|---|---|---|
| Type | hero, conceptual, typography, metaphor, scene, minimal | auto |
| Palette | warm, elegant, cool, dark, earth, vivid, pastel, mono, retro, duotone, macaron | auto |
| Rendering | flat-vector, hand-drawn, painterly, digital, pixel, chalk, screen-print | auto |
| Text | none, title-only, title-subtitle, text-rich | title-only |
| Mood | subtle, balanced, bold | balanced |
| Font | clean, handwritten, serif, display | clean |

比例：`16:9`(默认) / `2.35:1` / `4:3` / `3:2` / `1:1` / `3:4`。**标题必须用用户给的精确标题，绝不杜撰。**

## 三、文章插画（article-illustrator 方法论）

Type×Style×Palette 三维：
- **Type**：infographic / scene / flowchart / comparison / framework / timeline
- **Style**：notion, warm, minimal, blueprint, watercolor, elegant …
- **Palette**：macaron / warm / neon（覆盖风格默认色）
- **原则**：隐喻要可视化底层概念，不是字面图；密度 minimal(1-2)/balanced(3-5)/per-section(推荐)/rich(6+)。

## 四、渲染路由（本版核心）

| 产物 | 渲染方式 | 工具 |
|---|---|---|
| 封面（字为主） | HTML/CSS 真排版 → Playwright PNG | `guizang-social-card-skill`（`gen_cover.py`/`render_png.cjs`） |
| 信息图卡片（字多） | HTML/CSS 真排版 → Playwright PNG | `guizang-social-card-skill` 或 `xiaohongshu-full-workflow` |
| 手绘插画（字少） | 栅格生图 | `ImageGen`（参考 `ian-xiaohei-illustrations` 小黑风） |
| 氛围/概念图 | 栅格生图 | `ImageGen` |

**绝不**用代码去覆盖修补栅格图里的错字——错字就重生成或改少文字。

## 五、发布（可选高级能力，本环境不直接执行）
- 公众号：`baoyu-post-to-wechat`（需本地 Chrome + 微信扫码，首次登录态保存）。
- X：`baoyu-post-to-x`（需 Chrome + X 账号）。
- 原版用 Chrome CDP 绕过反自动化；本环境未安装其可执行脚本，需用户自备 Chrome 并手动发布，或后续接入发布连接器。

## 六、工作流
1. 分析内容 → 定策略(A/B/C)+风格+布局+配色+张数（用上面的自动匹配表）。
2. 出 outline（封面+内容+结尾）。
3. 文字密集卡 → 走 guizang HTML/CSS 渲染；插画 → ImageGen。
4. 完成报告：主题/策略/风格/布局/张数/路径。

## 参考
- 原版完整参考库（palettes/styles/presets 细分）在 staging：`C:/Users/rubinren/WorkBuddy/1/.skill-staging/baoyu-skills/skills/baoyu-xhs-images/references/`
- 渲染引擎：`guizang-social-card-skill`（已装）
- 编排总入口：`xiaohongshu-full-workflow`
