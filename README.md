# Portfolio 3.0 · 余诺

在线地址：<https://www.continueyn.site>

个人作品集与博客。纯静态单页应用，无后端，托管在 GitHub Pages 上——push 到 main 即自动构建发布。

Vue 3 · TypeScript · Vite · GSAP ScrollTrigger · three.js · WebGL2 · Liquid Glass · AOS

## 站点构成

- **首页**：滚动叙事驱动的个人主页——Hero 欢迎语与头像碎裂过渡；About 扑克牌式能力卡牌；Skills 帷幕拉开后三颗风格星球融合为 WebGL2 实时黑洞，随后展开可交互的技能终端；Projects 为 GSAP ScrollTrigger 钉住视口的横向项目长廊，卡片与展开面板接入实时液态玻璃；Contact 竖排 CONTACT 标题在玻璃卡上镂空并注入实时液体；页脚驻留自建 GLB 的 Q 版 3D 角色，呼吸、眨眼、动作全程序化驱动，点击可展开动作转盘，支持拖拽旋转。深浅双主题实时切换
- **博客**：分类筛选、文章目录随滚动高亮、上下篇导航，文章数据在 `src/data/blogPosts.json`
- **联系**：Web3Forms 直达邮箱，含 honeypot 反垃圾——静态部署下不需要自建任何后端

## 工程上值得一看的地方

- **纯静态架构的补链路**：砍掉后端后，用 CSP（meta 标签方案，GitHub Pages 设不了响应头）+ 表单托管服务 + GitHub Actions 组合出完整的安全与部署链路
- **实时图形与降级**：黑洞、液态玻璃与液面均用 WebGL2 着色器实时渲染，按设备性能分档，在减弱动效、移动端或不支持 WebGL2 时回退到 CSS / Canvas2D 外观
- **3D 资源调度**：角色模型（自建 GLB，非 VRM）在页面加载时以低优先级并行预取（fetch 不参与 load 事件，不拖长首屏），滚到页脚时直接消费缓存；WebGL 场景按视口懒初始化，卸载时完整释放上下文、几何体与事件监听
- **性能卫生**：路由级代码分割；rAF 循环、事件监听、Observer、GSAP tween 在组件卸载时全量销毁；液态玻璃按钮等重资源按需异步加载
- **部署**：`.github/workflows/deploy.yml`，push 到 main → 构建 → 发布 gh-pages 分支

## 快速开始

Node.js ≥ 20.19（或 ≥ 22.12）：

```bash
npm install
npm run dev     # 开发服务器
npm run build   # 产物输出到 dist/
```

`scripts/optimize-images.js` 为图片压缩脚本，需要时手动运行。

## 关于

[余诺](https://github.com/ContinueYN)，AI 应用全栈开发者。本仓库为个人作品，页面内容版权归作者所有。
