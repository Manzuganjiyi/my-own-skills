# 笔搭子 · 小红书更新笔记卡片工作流（forest-ink 编辑风）

一套用纯 HTML/CSS 真排版、Playwright 渲染成 PNG 的小红书更新笔记生成器。
当前内容：笔搭子 v12→1.10e 更新笔记（6 页：封面 / 手机端 / 视觉稿纸 / 引擎重构 / 向量读懂作品 / 作家库 76→135）。

## 目录结构

```
guizang-v12/
├── index.html            # 6 张卡片（自包含 HTML+CSS，仅字体走 Google Fonts CDN）
├── render.cjs            # 渲染 6 页 → output/xhs-01..06.png
├── overflow-check.cjs    # 检测每页是否溢出/裁切（JSON 报告）
├── measure.cjs           # 测量标题像素宽度（防止孤儿换行）
├── montage.html          # 6 合一总览拼版
├── montage-render.cjs    # 渲染总览 → output/_montage.png
├── assets/               # 5 张插画(illust-02..06.png) + magazine-bg-webgl.js
├── xhs-copy.md           # 配套小红书发布文案（用户的发布语气）
├── skills/               # 本工作流用到的全部技能（已打包，见下方"技能"）
│   ├── guizang-social-card-skill/   # 卡片模板（forest-ink）
│   ├── ian-xiaohei-illustrations/  # 小黑插画
│   ├── baoyu-xhs/  dbskill/  humanizer-zh/   # 文案三件套
│   └── biedazi-xhs-card-workflow/   # ⭐ 编排工作流 skill（自动调用顺序 + 5 段插画 brief）
└── output/               # 渲染产物（已被 .gitignore 排除，可重新生成）
```

> 5 张插画已提交进 `assets/`，换设备无需重新生成。
> 保底基线（无插画干净版）在同级 `guizang-v12-baseline/`，未纳入本仓库，需要时另行复制。

## 技能（已打包在 skills/）

本仓库把工作流依赖的技能一并提交了，`skills/` 含 5 个组件技能 + 1 个编排技能：

- **组件技能**：`guizang-social-card-skill`（卡片模板）、`ian-xiaohei-illustrations`（小黑插画）、`baoyu-xhs` / `dbskill` / `humanizer-zh`（文案）。
- **编排技能 `biedazi-xhs-card-workflow`**：固化了「排版 → 同色系插画 → 渲染校验 → 文案」的完整自动调用顺序，并内嵌 5 段可直接复用的森林墨插画 brief 与渲染命令。换设备后让 AI 加载它即可跑全套。

**新设备启用技能（只需一次）：**
```bash
cp -r skills/* ~/.workbuddy/skills/          # 用户级（跨项目可用）
# 或 cp -r skills/* <项目>/.workbuddy/skills/  # 项目级
```
复制后重启 WorkBuddy，技能即可被加载；之后对 AI 说"用 biedazi-xhs-card-workflow 工作流"即触发。

> ⚠️ 许可证：技能（尤其 `guizang-social-card-skill` 含 COMMERCIAL_LICENSING / LICENSE）多为作者保留权利，**本仓库建议保持 PRIVATE**，仅你自己多设备复用；若要公开分发请先核对各 skill 目录内的 LICENSE。

## 环境要求

- Node 18+（含 npm）。用 WorkBuddy 托管的 Node 亦可。
- 联网（首屏字体从 Google Fonts 加载；如需纯离线，见下方"离线字体"）。
- 渲染用 Playwright（Chromium）。
- 重画插画 / 重写字案需要 AI 侧技能 + ImageGen（即上面的 skills/ + WorkBuddy 内置工具）。

## 快速开始

```bash
# 1. 安装渲染依赖（只需一次）
npm install playwright
npx playwright install chromium

# 2. 渲染 6 张卡片 → output/xhs-01..06.png
node render.cjs

# 3. 校验是否有文字溢出/裁切（返回每页 bad:false 即合格）
node overflow-check.cjs

# 4. 生成 6 合一总览图 → output/_montage.png
node montage-render.cjs
```

脚本均用相对路径（`__dirname`），**复制到其他设备/任意目录都能直接跑**，无需改路径。

## 改内容

- 直接编辑 `index.html` 里的文案（每个 `<section class="poster xhs" id="xhs-0X">` 是一页）。
- 改完跑 `node render.cjs` 重新出图；若担心溢出，先跑 `node overflow-check.cjs`。
- 发布文案在 `xhs-copy.md`，按用户本人的分享语气写成。

## 重新生成插画（可选）

插画由 AI 侧技能（ian-xiaohei-illustrations + guizang-social-card-skill）经 ImageGen 生成，**不在本仓库内**。
如需重画某页：在 WorkBuddy 中加载这两个 skill，按 forest-ink 同色系（奶油纸 #f5f1e8 / 墨 #16251b / 柠檬绿 #00B953）出图，覆盖 `assets/illust-0X.png` 即可。

## 离线字体（可选）

`index.html` 第 7–9 行引用 Google Fonts。纯离线环境把字体下载到 `assets/fonts/` 并改 `<link>` 为本地路径即可。
