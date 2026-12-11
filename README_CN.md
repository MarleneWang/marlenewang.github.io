# Marlene Wang 职业主页维护说明

本站使用 Astro 5 静态生成、Markdown 内容集合和 KaTeX。GitHub Actions 在每次推送到 `main` 后部署到 GitHub Pages。内容文件中的示例有明确标记。空字段用于等待真实资料。

## 本地预览

使用 Node.js 22.12 或更高版本。在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开终端显示的 URL。发布前可以检查生产构建：

```sh
npm run build
npm run check
npm run preview
```

如果运行环境限制写入用户配置目录，可在 Astro 命令前添加 `ASTRO_TELEMETRY_DISABLED=1`。

## 模块与文件路径

| 模块 | 文件 | 更新方法 |
| --- | --- | --- |
| 首页、个人简介、照片、社交链接、联系方式 | `src/data/profile.json` | 更新 `headline`、`intro`、`about`、`directions` 等字段。上传照片后填入 `photo` 与 `photoAlt`。 |
| 首页布局与工程配图 | `src/pages/index.astro`、`public/images/drilling-rig.webp` | 调整模块顺序，或更新配图、图片说明及替代文本。当前配图是生成的示意图。 |
| 工作经历 | `src/data/records.json` 的 `experience` | 追加记录，按希望显示的顺序排列。 |
| 本科、硕士及后续学历 | 同文件的 `education` | 填写学校和时间，或追加记录。 |
| 技能和专业分组 | 同文件的 `expertise` | 每组使用 `title`、`description` 和 `skills`。未来可在 `src/components/Expertise.astro` 添加技能层级或证书关联。 |
| 项目 | `src/content/projects/` | 每个 Markdown 文件生成独立详情页。 |
| 专业资质 | `src/data/records.json` 的 `certifications` | 追加证书记录，`url` 可填写公开验证网址。上传附件后使用相对链接，例如从资质页使用 `../downloads/public-certificate.pdf`。 |
| 技术文章 | `src/content/articles/` | 每篇文章一个 Markdown 文件。搜索、分类和标签自动读取已发布内容。 |
| 摄影和旅行 | `src/data/records.json` 的 `interests` | 添加标题、说明和可选 `image`、`alt`。 |
| 简历 | `public/downloads/` 与 `src/data/profile.json` | 上传公开版 PDF，将 `resume` 设置为 `downloads/resume.pdf`。 |
| 导航 | `src/data/navigation.json` | 追加例如 `{"label":"Resources","path":"resources/"}`。页脚链接位于 `src/layouts/Base.astro`。 |
| 中文概览 | `src/pages/zh/index.astro` | 修改中文简介。完整双语内容可在 `src/pages/zh/` 按相同路由扩展。 |
| 颜色与布局 | `src/styles/site.css` | 修改浅色和深色的 CSS 变量、网格及响应式断点。 |

工作、教育和资质记录支持 `title`、`organization`、`period`、`description`、`details`（职责或补充说明数组）及可选 `url`。没有可发布的真实经历时保留空数组。

## 发布项目、文章和独立页面

复制现有的 Markdown 示例并改名，文件名决定页面路径。项目需要 `title`、`summary` 和 `category`，分类可选 Engineering Projects、Research Projects、Computational Simulation、Independent Projects。项目图片可通过 `image: images/example.webp` 与 `imageAlt` 添加。文章需要标题、摘要、分类及 `date: YYYY-MM-DD`，标签使用 `tags: [Fluid mechanics, Drilling]`。正式内容可移除 `example: true`。使用 `draft: true` 可以保留草稿并排除对应网页。

Markdown 正文支持标题、链接、图片和表格。行内公式用 `$...$`，独立公式用 `$$...$$`。使用 `public/images/` 中的图片时，可使用 HTML 图片标签（`<img src="…" alt="…">`），其中路径从最终页面出发，例如项目 `/projects/my-project/` 使用 `../../images/my-photo.webp`。应保持已发布文件名稳定，以便旧链接继续有效。

新增独立页面时，将 `src/content/pages/example-page.md` 复制为如 `resources.md`，更新标题、摘要与正文，移除草稿标记，再按需配置导航。

## GitHub Pages

在仓库的 **Settings → Pages** 中选择 **GitHub Actions**。工作流在 `.github/workflows/pages.yml`，用 Node.js 22 安装锁定依赖，构建并检查 `dist`，再上传和发布静态产物。根站点使用空路径，项目站点的路径从 Pages 配置自动读取。本地可使用 `SITE_BASE=/repo-name npm run build` 模拟项目子路径，并用相同变量运行 `npm run check`。

如果仓库来自 Fork，在 **Actions** 页面确认工作流已启用，并检查 **Settings → Actions → General** 是否允许工作流中的 Actions。故障出现时打开失败的运行记录，定位第一个失败步骤。构建失败时检查 Node 版本、锁文件与 Markdown 元数据。部署失败时检查 Pages 发布源，以及部署作业的 `pages: write`、`id-token: write` 和 `github-pages` 环境。仓库用 Astro 构建，产物带有 `.nojekyll`。

## 发布前核对

GitHub Pages 会公开发布纳入构建的内容，公开仓库中的草稿源文件也可被访问。只提交允许公开的照片、证书、简历和项目描述。内部报告、工程数据及公司资料应留在仓库之外。
