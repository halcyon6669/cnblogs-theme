# cnblogs-theme

我的博客 [halcyon666.top](https://halcyon666.top/)（博客园镜像：[whalefall541](https://www.cnblogs.com/whalefall541/)）当前在用的 **Silence** 主题配置。

四个文件一一对应博客园后台「设置」里的四个输入框：

| 文件 | 后台位置 |
|---|---|
| `index.css` | 页面定制 CSS 代码（勾选「禁用模板默认 CSS」） |
| `sidebar.js` | 博客侧边栏公告 |
| `header.html` | 页首 HTML 代码 |
| `footer.html` | 页脚 HTML 代码 |

`post-update.md` 是同步发布的[配置说明文章](https://www.cnblogs.com/whalefall541/p/13416785.html)源稿，里面把上面四个文件折叠展示，方便复制。

`preview.html` / `projects.html` 是本地预览文件，`.custom-only.css` 是从 `index.css` 拆出的纯自定义规则，供参考，不直接部署。

## 说明

- 基于 Silence 主题，桌面/移动端分别适配；顶栏固定居中 960px，横幅、GitHub 项目卡片与文章列表对齐。
- 「随笔分类」为顶栏二级下拉，兼容 Silence 旧构建的 `chilren` 字段笔误；移动端补了 tap 展开/收起。
- 卡片阴影使用自带的 `--wf-shadow`，不引用基座未定义的变量。
- 「查看更多项目」指向 `halcyon666`；项目卡指向仓库真实归属 `halcyon6669/dsh-db-mcp`。
