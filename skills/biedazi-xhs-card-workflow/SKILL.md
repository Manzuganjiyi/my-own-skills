---
name: 笔搭子小红书卡片工作流
description: 为「笔搭子」等文评/产品更新类内容生成 forest-ink 编辑风小红书更新笔记卡片的一站式工作流。覆盖「排版 → 同色系插画 → 渲染校验 → 配套文案」四段，含可直接复用的 5 段插画 brief 与渲染命令。当用户要制作这类小红书图文卡片、或在本仓库基础上改内容重出图时使用。
---

# 笔搭子小红书卡片工作流（forest-ink 编辑风）

仓库根目录已含 `index.html`（6 页卡片，自包含 HTML+CSS）+ 渲染脚本 + `assets/`（5 张插画与 WebGL 背景）。本 skill 负责把"改内容 / 重出图 / 写文案"这条链路固化下来，换设备加载即可自动跑。

## 前置：安装依赖与技能

1. **渲染依赖**（只需一次，`output/` 可重生成）：
   ```bash
   npm install playwright && npx playwright install chromium
   ```
2. **技能**（本仓库 `skills/` 已附带，复制到 WorkBuddy 技能目录即可被加载）：
   ```bash
   # 把 skills/ 下 5 个组件技能 + 本编排技能，拷到用户级或项目级技能目录
   cp -r skills/* ~/.workbuddy/skills/        # 用户级（推荐，跨项目可用）
   # 或 cp -r skills/* <项目>/.workbuddy/skills/   # 项目级
   ```
   组件技能：`guizang-social-card-skill`（卡片模板）、`ian-xiaohei-illustrations`（小黑插画）、`baoyu-xhs` / `dbskill` / `humanizer-zh`（文案）。

## 配色规范（forest-ink 同色系，全链路统一）

- 纸底 `#f5f1e8`（奶油纸）、墨 `#16251b`、柠檬绿 `#00B953`（唯一强调色）。
- **插画铁律**：奶油纸底 + 墨线 + 仅柠檬绿点缀；**禁红橙蓝、禁纯白底**。小黑本就是墨色小人，放纸底天然契合。
- **融合铁律**：插画 `figure` 用透明底 + `object-fit:contain`（整图不裁切）+ 墨色轻投影，绝不用 `#fff` 白卡浮在暖纸上。

## 自动化调用顺序

### ① 卡片排版（guizang-social-card-skill）
- 加载 `guizang-social-card-skill`，用其 `template-editorial-card.html` 的 forest-ink 模板。
- 在 `index.html` 里直接改各 `<section class="poster xhs" id="xhs-0X">` 的文案。6 页结构：01 封面钩子 / 02 手机端 / 03 视觉稿纸 / 04 引擎重构（四步演进：提示词→DNA蒸馏→层次网络标签→向量化）/ 05 向量读懂作品（语义坐标+作者卡片·两段流水线·边缘签名降级·7维文化对齐）/ 06 作家库 76→135+做稳。
- 改完先跑溢出校验再渲染（见 ③）。

### ② 插画生成（ian-xiaohei-illustrations，forest-ink 同色系）
- **必须串行生成**（5 张并行会被 ImageGen 去重只落 2 张）。
- 每张 1536×1024、`background:opaque`、3:2 横版；中文批注压到 2–3 个短词、仅柠檬绿。
- 复用以下 5 段 brief（按页面顺序逐一生成，存 `assets/illust-02..06.png`）：

  **illust-02 · 手机端分享**
  小黑坐大手机里流畅写字；右手柠檬绿箭头从手机指向右方带图分享卡飞出；左手拎旧手机标"回退下载"兜底。标签：分享 / 回退下载。

  **illust-03 · 冷玻璃换稿纸**
  左冷玻璃面板（小黑掀一角，墨线勾边、内几道斜墨线暗示反光，不填蓝）；右暖奶油稿纸，墨点晕开；柠檬绿箭头左→右示"换成"。标签：玻璃 / 稿纸。

  **illust-04 · 相似作者语义近邻（最重大更新）**
  小黑捧"你的文字"纸放进作家 DNA 卡片星簇；"冷/沉郁"相近者之间柠檬绿连线发光；远处只含相同字面标签的卡暗淡无连线。标签：冷 / 沉郁 / 近邻。

  **illust-05 · 从数标签到读语义**
  左"旧:数标签"暗框（仅几个对勾）；右"2560维语义云"浮出最像作家，柠檬绿相似连线+分值；柠檬绿箭头左→右示升级。标签：数标签 / 读语义 / 相似。
  > 注：若无核实的向量维度数字，改用"语义空间坐标 / 语义向量"等原话，不硬塞具体维数。

  **illust-06 · 池子做大台子做稳**
  上：小黑把作家卡从标"76"小池搬进标"135"大池，柠檬绿扩容箭头；下：小黑蹲台子基座拧螺丝，旁柠檬绿对勾+立"稳"牌。标签：76 / 135 / 稳。

### ③ 渲染与校验（本仓库脚本，纯相对路径）
```bash
node render.cjs            # 出 output/xhs-01..06.png
node overflow-check.cjs    # 每页 bad:false 即合格（无溢出/裁切）
node montage-render.cjs    # 出 output/_montage.png 六合一总览
```
- 溢出时优先压缩 `.content` gap / `.lead` / `.step-desc` 字号与间距，少用删字（删字常不减行数）。
- 封面标题勿孤儿换行：用 `measure.cjs` 实测标题像素宽度须 < 内容区 904px。

### ④ 配套文案（baoyu-xhs / dbskill / humanizer-zh）
- 加载三技能：用 `dbskill` 的"认知劫持"做钩子、`baoyu-xhs` 定结构、`humanizer-zh` 去 AI 味。
- **用户语气铁律**（见 `~/.workbuddy/MEMORY.md`）：朋友圈式分享语气——每段 emoji 情绪标记（🎶💦💛💙💜💚🌟）、开头情绪钩子非卖点、保留口语原词（"然而效果也就那样""终于好多了"）、结尾星星+双叹号、标签用社区话题（#vibecoding #文评 #howto用AI手搓APP #文字复兴单元）**而非品牌词**。
- AI 只学用户语气、照搬用户给的事实逻辑，**不替用户重写逻辑或升级措辞**。

## 已知坑（避免重复踩）
- ImageGen 5 张并行去重 → 串行。
- 插画 3:2 被 `cover` 裁上下 55% → 用 `contain`。
- `render.cjs` 必须用相对路径（`__dirname`），否则换设备/路径即报找不到文件。
- 文案"相似作者"真实路径是"提示词→DNA蒸馏→层次网络标签→向量化"，层次网络是**失败尝试**不是赢家；勿把"冷/沉郁"写成最终方案。

## 交付
- 单页 `output/xhs-0X.png` + 总览 `output/_montage.png`。
- 文案 `xhs-copy.md`（用户语气）。
- 保底基线在同目录 `guizang-v12-baseline/`（无插画干净版，未随仓库，需时另行复制）。
