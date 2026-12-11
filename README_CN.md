# Marlene Wang 职业主页维护说明

网站由 Astro 静态生成。[正式网站](https://marlenewang.github.io/)使用 GitHub Actions 发布到 GitHub Pages。提交到 `main` 的内容以及公开仓库中的草稿源文件都可以被浏览。

## 本地预览与发布

使用 Node.js 22.12 或更新版本。在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开终端显示的地址。发布前运行：

```sh
npm run build
npm run check
npm run preview
```

若本机限制 Astro 写入用户配置目录，可在 Astro 命令前加 `ASTRO_TELEMETRY_DISABLED=1`。验证 GitHub 项目子路径时，用相同的 `SITE_BASE` 运行构建和检查，例如 `SITE_BASE=/repo-name npm run build` 及 `SITE_BASE=/repo-name npm run check`。

建议在分支上编辑，验证后将分支合入 `main`。仓库 **Settings → Pages** 的发布源为 **GitHub Actions**。现有工作流 `.github/workflows/pages.yml` 会安装锁定依赖、构建并检查 `dist`，随后发布静态文件和 `.nojekyll`。打开 GitHub 仓库 **Actions → Deploy personal website** 可以查看发布状态。需要回滚时，用 GitHub 的 Revert 或 `git revert` 创建反向提交，随后通过相同工作流发布。

## 页面、视觉与导航

| 内容 | 文件或目录 | 编辑方法 |
| --- | --- | --- |
| 全站配色与尺寸 | `src/styles/tokens.css` | 修改 `--paper`（页面底色）、`--panel`（内容底色）和 `--reading-surface`（文章阅读区）。`--accent` 管理紫色重点，`--link` 管理链接色。每个 `light-dark()` 先写浅色值，再写深色值。同文件的 `--profile-column`、`--content-padding` 和字号变量控制布局密度。 |
| 全站中英文字体 | `src/styles/tokens.css` | 修改 `--sans` 和 `--mono`。当前使用系统字体。添加自托管字体时，请核对字体许可证并优先使用 WOFF2。 |
| 页面布局 | `src/styles/site.css` | 首页网格、文章排版、手机断点、键盘焦点和动效设置。 |
| 姓名、简介、兴趣与发展方向 | `src/data/profile.json` | 编辑 `name`、`role`、`intro`、`about`、`interests`、`learning`、`directions`。将学习中的方向放入 `learning`。 |
| 头像、封面、社交分享图 | `src/data/profile.json`、`public/images/` | 分别填写 `photo`、`heroImage`、`socialImage` 和对应的替代文本。分享图建议使用 1200 × 630 像素，请同步填写尺寸。`photo` 留空时首页不生成头像区域。使用可公开的工程照片时，填写 `heroImage`，将 `showIntroImage` 设为 `true`，并更新或清空 `heroImageVariants`。照片与技术图按原色呈现。用 `heroCaption` 与 `heroImageCredit` 标注画面和来源。 |
| MW 标识与 Favicon | `src/components/Mark.astro`、`public/images/mark.svg` | 分别用于导航与浏览器标签页。 |
| 工作经历、学历、技能、证书、兴趣 | `src/data/records.json` | 编辑对应数组，按希望展示的顺序排列。 |
| 首页精选内容 | `src/pages/index.astro`、`src/content/projects/` | 首页左侧读取个人资料，右侧汇总履历、项目、研究方向和近期文章。用项目的 `featured: true` 设置精选。 |
| 项目及文章 | `src/content/projects/`、`src/content/articles/` | 每个 Markdown 文件独立成页，文件名决定网址。 |
| 在线 CV、联系方式 | `src/pages/cv.astro`、`src/data/profile.json` | CV 复用公开资料和教育记录。填写 `email`、`linkedin` 或 `github` 后，相应入口才会显示。 |
| 主导航与页脚 | `src/data/navigation.json`、`src/layouts/Base.astro` | 新主导航项示例 `{"label":"Resources","zh":"资源","path":"resources/"}`。次要栏目放在页脚。 |
| 中文概览 | `src/pages/zh/index.astro` | 中文概览与英文首页互相链接。英文详情目前通过中文概览访问。只有对应的翻译页才标注 `hreflang`。 |
| SEO | `src/layouts/Base.astro`、`src/pages/sitemap.xml.ts`、`src/pages/robots.txt.ts` | 布局生成 Title、摘要、canonical、社交卡片和首页人物结构化数据。站点地图自动收录已发布的内容。 |

新增独立页面时，复制 `src/content/pages/example-page.md`，改名为如 `resources.md`，填写标题、摘要和内容，移除草稿标记，再添加导航入口（可选）。已有内容的文件名尽量保持稳定，以便外部链接继续有效。

## 职业档案

- 工作经历在 `experience` 中录入。用 `title` 填岗位、`organization` 填组织、`period` 填起止时间、`location` 填地点。`responsibilities`、`practice`、`contributions` 分别接受字符串数组。`focus` 可填写技术方向数组。可选的 `photo` 对象支持 `path`、`alt`、`caption`，用于公开的工作照片。`projects` 引用已发布项目的文件名。例如 `["cuttings-transport"]`。
- 学历在 `education` 中录入。除 `title`、`organization` 和 `period` 外，可以填写 `location`、`status`、`description` 和 `details`。
- 技能在 `expertise[].skills` 中录入，可以使用短文本，也可以使用对象。例如 `{"name":"CFD–DEM Coupling","projects":["cuttings-transport"]}`。还可以填写 `articles` 和 `credentials`。可选的 `status` 用于区分 `Professional focus`、`Currently learning`、`Future direction`。
- 证书在 `certifications` 中录入。用 `id` 填稳定页面锚点，`title` 填证书名称，`organization` 填签发机构，`issueDate` 和 `expiryDate` 使用 `YYYY-MM-DD`，`url` 填公开验证链接，`skills` 填相关技能名称。只有 `showCredentialId: true` 时才在网页显示 `credentialId`。如果编号不适合公开，请直接留空。
- 简历 PDF 放到 `public/downloads/`（初次使用可新建目录），并将 `profile.json` 的 `resume` 设为如 `downloads/resume.pdf`。清空该字段即可隐藏下载入口。
- 个人兴趣在 `interests` 中维护，可填写 `description`、`image`、`alt`。用 `gallery` 添加包含 `image`、`alt`、`caption` 的图片对象。用 `page` 链接独立页面，例如 `photography/`。

## 项目、文章与图片

项目可复制 `src/content/projects/case-study-template.md`。案例章节用 Markdown 标题维护，包括背景、问题、目标、方法、工具、职责、结果、技术图和参考文献。类别可选 Engineering Projects、Research Projects、Computational Simulation、Independent Projects。`featured` 控制首页精选，`topics` 用于显示技术主题。用 `relatedProjects`、`relatedArticles` 关联实际已发布的项目与文章。用 `attachments` 关联公开 PDF，例如 `[{label: "Public technical note (PDF)", path: "downloads/note.pdf"}]`。正式公开成果移除 `example: true`，草稿使用 `draft: true`。只在确认后填入个人贡献、工程数据与结果。

文章填写 `title`、`summary`、`category` 和 `date`，可选 `updated`（不早于发布日期）。预设分类包括 Drilling Engineering、Well Construction、Well Integrity、Fluid Mechanics、Computational Simulation、Engineering Technology 和 Professional Development。标签使用 `tags: [Fluid mechanics, Cuttings transport]`，目录从二级和三级标题生成，阅读时间按正文估算。文章之间会根据共享标签、分类和 `relatedArticles` 推荐，也可通过 `relatedProjects` 指定相关项目。

正文支持 GFM 表格、代码块、行内 `$...$` 与块级 `$$...$$` 公式。流程图和图表可导出成优化的 SVG 或 WebP，像普通图片一样插入，并提供清楚的替代文本。公开图片放到 `public/images/`，尽量使用 WebP，标注其性质与来源。项目封面使用 `image: images/example.webp` 和 `imageAlt`。列表专用缩略图可用 `thumbnail: {path: images/diagram.svg, alt: "结构示意图", caption: "图注"}`，详情页中的图表继续在 Markdown 正文管理。正文使用公开目录图片时，从页面最终地址计算相对路径，例如 `/projects/my-project/` 中可使用 `<img src="../../images/example.webp" alt="…" width="1200" height="800" loading="lazy">`。

## 隐私

只提交可以公开的图片、履历和资料。公开仓库中的 JSON、草稿 Markdown、未挂链接的 PDF 和隐藏显示的证书字段仍可被下载。企业内部报告、井场敏感信息、非公开工程数据和个人敏感信息应保留在仓库之外。

## 职业档案与图片落地

- **头像**通过 `src/data/profile.json` 的 `photo`、`photoAlt`、`photoWidth` 和 `photoHeight` 更新。首页和 About 复用同一文件。当前使用 `public/images/travel-lakeside.webp`，九寨沟旅行记录也引用这个文件。原证件照仍为 `public/images/marlene-wang.webp`。
- **工作经历**在 `src/data/records.json` 的 `experience` 更新。核准后填写 `title`（岗位英文名称）、`organization`（公司）、`department`（部门英文名称）、`period`（任职时间）。将确认过的实际职责写入 `responsibilities`，现场实践写入 `practice`，技术方向写入 `focus`，贡献写入 `contributions`。用 `projects` 和 `articles` 引用相关文件名。首页与 CV 读取同一份经历。
- **技术学习与价值观**在 `src/data/profile.json` 更新。技术学习使用 `learning`，未来方向使用 `directions`。About 与 Beyond Engineering 读取 `values.en`。中文概览读取 `values.zh`。未来社区服务方向使用 `communityInterest.en` 和 `communityInterest.zh`。英文与中文的其他正文分别在相关页面和 `src/pages/zh/index.astro` 维护。
- **旅行与摄影**在 `src/data/records.json` 的 `interests` 下编辑 Travel 或 Photography 的 `gallery`。填写 `image`、`alt`、`caption`，并建议填写 `width` 和 `height` 以减少加载跳动。新照片可以放在 `public/images/travel/`，现有图片可以继续以原路径引用。
- **公益与救援**在同文件的 `community` 中维护，可填写 `title`、`category`（参照 `communityCategories`）、`organization`、`period`、`role`、`credentials`、`contribution`、`image` 和 `alt`。确认可公开的实际活动设置 `status: "completed"` 和 `public: true`。计划可作为理念或兴趣维护。未获同意公开的活动素材应留在仓库外。

### 工程现场实践档案

工程现场记录的配置集中在 `src/data/field-records.json`。分类提供英文及中文名称。页面只渲染有公开内容的记录，分类字段将随记录显示。单图可复用在 Experience、项目详情和技术文章中，对应资源和说明在此处维护一次。

1. 新增记录时，填写唯一的短横线 ID、`title`、`category` 和 `images`。每张图片填写 `path` 和 `alt`，可填写 `caption`、`captionZh`、`width` 和 `height`。日期、地名仅在确认可公开时填写 `date` 和 `location`。
2. 有足够资料时，填写 `operationStage` 和 `context`。用 `involvement` 数组区分 `Site observation`（现场观察）、`Technical learning`（技术学习）、`Engineering supervision`（工程监督）、`Technical analysis`（技术分析）或 `Project contribution`（项目贡献）。
3. 用 `relatedProjects`、`relatedArticles` 分别填写项目或文章的文件名，例如 `cuttings-transport`、`annular-velocity`。相关详情页自动引用该记录中的图片和说明。设置 `order` 控制顺序，`featured: true` 顶部显示第一张照片。
4. 有完整案例时填入 `details` 段落数组，设 `detailPage: true` 启用 `/experience/field/记录ID/`。点击缩略图可查看完整画面，按 Escape 或关闭按钮退出。可选 `thumbnail` 或 `variants`（例如 `[{"path":"images/engineering/example-480.webp","width":480}]`）提供小图或响应式版本。保持照片原色与比例。
5. 默认保留 `public: false` 与 `approval: "pending"`。确认企业公开权限及 HSE 后，导出去除 EXIF/GPS 的公开副本，放到 `public/images/engineering/`，并同时设置 `public: true` 和 `approval: "approved"`。被拒绝的记录可用 `approval: "withheld"`。原图、未批准的副本和敏感描述放在仓库外。公开仓库里的静态文件本身可被下载，页面开关只控制显示；构建检查会拒绝发布目录里没有对应审批记录的工程图片。
6. 审批时核对画面中可能出现的井号、地理位置、铭牌编号、屏幕、文件、参数、第三方肖像及 HSE 要求。工程图片的审核副本可在与发布目录隔离的本地环境预览。正式发布沿用本说明开头的 GitHub Pages 流程。

### 科研图表

科研图、仿真云图和设备结构图可放在 `public/images/research/`，通过 Markdown 插入。尽量使用原比例和完整画面，保留图例、坐标、标注和关键数据。线图可保留 SVG，云图使用清晰的有损压缩副本或 PNG，具体视数据表达需要而定。项目说明与发布许可确认后，再填写真实模拟参数、结果、个人贡献和发表信息。
