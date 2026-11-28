# cnblogs-theme

我的博客 [halcyon666.top](https://halcyon666.top/)（博客园镜像：[whalefall541](https://www.cnblogs.com/whalefall541/)）当前在用的 **Silence** 主题配置。

四个文件一一对应博客园后台「设置」里的四个输入框：

| 文件 | 后台位置 |
|---|---|
| `index.css` | 页面定制 CSS 代码（勾选「禁用模板默认 CSS」） |
| `sidebar.js` | 博客侧边栏公告 |
| `header.html` | 页首 HTML 代码 |
| `footer.html` | 页脚 HTML 代码 |

`post-update.md` 是同步发布的[配置说明文章](https://www.cnblogs.com/whalefall541/p/13416785.html)源稿，由 `_build_post.py` 读取上面四个文件生成，把四段代码折叠展示，方便复制。改完任一配置文件后，重跑 `_build_post.py` 再发布文章即可保持一致。

`preview.html` / `projects.html` 是本地预览文件，`.custom-only.css` 是从 `index.css` 拆出的纯自定义规则，供参考，不直接部署。

## 主题说明

- 基于 Silence 主题，桌面/移动端分别适配；顶栏固定居中 960px，横幅、GitHub 项目卡片与文章列表对齐。
- 「随笔分类」用顶栏二级下拉，兼容 Silence 旧构建的 `chilren` 字段笔误；移动端补了 tap 展开/收起，不再只依赖 hover。横幅里原先重复的分类胶囊已删除，分类入口只保留顶栏下拉。
- 移动端汉堡菜单改成贴边全宽的不透明面板，二级菜单跟随父项展开，不再压住横幅；展开区里的绿线也归位到当前项。
- PC 端日历：Silence 的 JS 会给 `#sideBar` 写内联 `display:block`，而基座里 `#mainContent` 是 `float:right` 的浮层，会把侧栏日历盖住导致月份/日期链接点不动。这里用 `@media (min-width:991px){#sideBar{position:relative;z-index:1}}` 把侧栏提升到浮层之上，不影响正文（正文从 x415 起、侧栏止于 x401，不重叠）。
- 日历里不属于当月的日期（带 `CalOtherMonthDay` 类）用 `opacity:.38` 置灰，和本月日期区分开；用 opacity 而非写死灰色，能同时适配浅色/深色模式。
- 卡片阴影使用自带的 `--wf-shadow`，不引用基座未定义的变量。
- 「查看更多项目」和 `github-corner` 指向 `halcyon666`；项目卡仍指向仓库真实归属 `halcyon6669/dsh-db-mcp`（`halcyon666` 名下没有该仓库，改了会 404）。
- 横幅加了「我的独立博客」入口，指向 <https://halcyon666.top/>（本博客园站为镜像）。

## 维护

改动任一配置文件后的同步顺序：

1. 把文件贴到博客园后台对应输入框并保存（后台 CSS 编辑器里可直接回读校验）。
2. `python _build_post.py` 重新生成 `post-update.md`。
3. 用 `cnblogs-publish` 技能发布文章：`python scripts/cnblogs.py update 13416785 post-update.md --publish --no-ai-generated --json`（先设 `$env:PYTHONIOENCODING='utf-8'`，否则 Windows 下中文会报 GBK 编码错误）。
4. `git add <改动文件> && git commit && git push`（用显式路径，别用 `git add -A`）。
