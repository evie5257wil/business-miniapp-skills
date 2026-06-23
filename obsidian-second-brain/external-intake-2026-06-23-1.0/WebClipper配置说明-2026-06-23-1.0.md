---
date: 2026-06-23
version: 1.0
status: active
classification: public/sanitized
sanitized: true
obsidian_synced: true
github_published: false
---
# Web Clipper 配置说明

## 定位

Obsidian Web Clipper 只作为“网页进入 Obsidian 的入口”。核心清洗、归类、验证、同步仍由 Codex 文件级直连完成。

## 当前状态

- 本轮未安装浏览器扩展。
- 本轮未修改浏览器权限。
- 本轮只生成配置模板和使用说明。

## 推荐模板

| 模板 | 保存位置 |
| --- | --- |
| 普通网页资料 | `08_素材收集/01_网页与X收件箱/01_Downloaded` |
| X/社媒资料 | `08_素材收集/01_网页与X收件箱/02_X链接` |
| 教程网页 | `08_素材收集/01_网页与X收件箱/03_教程网页` |
| Prompt素材 | `08_素材收集/01_网页与X收件箱/04_Prompt素材` |

## 安装前确认点

安装或启用前必须单独确认：

1. 使用哪个浏览器：Chrome、Safari、Firefox、Edge 或其他。
2. 是否允许安装官方 Obsidian Web Clipper。
3. 是否允许浏览器扩展写入当前 Obsidian Vault。
4. 是否只测试 3 个公开页面，不碰业务网页、账号页、登录态页面。

## 验收标准

- 真实浏览器保存普通网页、X 链接、教程网页各 1 条。
- 文件进入正确收件箱，不进入 Vault 根目录。
- 标题、来源链接、作者或来源说明、抓取时间存在。
- Codex 能后续清洗并挂到主题 Hub。

## 禁止项

- 未确认前不安装。
- 不读取浏览器 Cookie、私信、通知、主页流或账号设置。
- 不把 Web Clipper 当成自动化修复层。
- 不通过插件执行删除、上传、发布、提交或自动化调度。
