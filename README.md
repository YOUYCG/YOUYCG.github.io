# YOUYCG · 项目与随笔

![夜色里的湖边小屋](./assets/night.svg)

[阅读第一篇博客](./content/post/blog.md) · [个人主页](https://github.com/YOUYCG) · [文章归档](./content/post/)

## 精选项目

- [YOUAI · AI 对话](https://github.com/YOUYCG/YOUAI)
- [YouTV · 视频聚合](https://github.com/YOUYCG/YouTV)
- [YouycgTv · 直播播放](https://github.com/YOUYCG/YouycgTv)
- [YCG-Weather · 天气小程序](https://github.com/YOUYCG/YCG-Weather)
- [eat · 吃啥好呢](https://github.com/YOUYCG/eat)
- [Steel_RUL · 钢材疲劳强度预测](https://github.com/YOUYCG/Steel_RUL)

## 维护首页

首页直接使用仓库根目录的 `index.html`、`assets/notes.css` 和 `assets/notes.js`。无脚本时仍能浏览全部项目和文章。分类筛选与主题切换在浏览器内完成。

在仓库根目录运行 `python3 -m http.server 8080 --bind 127.0.0.1`，打开 [本地首页](http://127.0.0.1:8080/)。访问 `/post/blog/` 检查旧文章，访问 `/#projects` 检查项目入口。

仓库同时保留早期 Hugo 配置、文章源文件与静态归档。重新生成 Hugo 站点时请先输出到独立目录，避免覆盖手工维护的首页。自定义域名见 [CNAME](./CNAME)。

## 历史子模块

以下两个 Git 指针在旧版本中没有配套的 `.gitmodules` 地址，且当前静态页面不依赖它们。保留原始引用供归档查询。

- `YOUYCG.github.io` · `4045065b8217529504314480844b2d024c31fdff`
- `themes/hugo-future-imperfect-slim` · `e1abfe88d1ae56da37977936c0994085486be8e6`
