# Portfolio 3.0 · 余诺

在线地址：<https://www.continueyn.site>

个人作品集与博客。纯静态单页应用，无后端，托管在 GitHub Pages 上——push 到 main 即自动构建发布。

Vue 3 · TypeScript · Vite · GSAP · three.js · WebGL2 · Liquid Glass · AOS

## 站点构成

- **首页**采用原生纵向滚动。桌面端从 Hero 头像碎裂、About 扑克牌翻面、Skills 星球融合与技能终端，过渡到 Projects 横向长廊。项目卡片汇成四颗水珠，依次落位后，玻璃表单展开包裹水珠。继续下滚时，Contact 卡片倾斜，水流与液化的标题汇入页脚。整段动画支持反向滚动。页脚的 3D 角色支持拖拽旋转和动作切换。
- **博客**：分类筛选、文章目录随滚动高亮、上下篇导航，文章数据在 `src/data/blogPosts.json`
- **联系**：Web3Forms 直达邮箱，含 honeypot 反垃圾——静态部署下不需要自建任何后端

## 工程上值得一看的地方

- **纯静态架构的补链路**：砍掉后端后，用 CSP（meta 标签方案，GitHub Pages 设不了响应头）+ 表单托管服务 + GitHub Actions 组合出完整的安全与部署链路
- **实时图形与降级**：黑洞、液态玻璃与液面均用 WebGL2 着色器实时渲染，按设备性能分档，在减弱动效、移动端或不支持 WebGL2 时回退到 CSS / Canvas2D 外观
- **3D 资源调度**：角色模型（自建 GLB，非 VRM）由构建脚本做严格无损的字节平面重排 + gzip 压缩，压缩包约 8.3 MB（原始 GLB 约 14.3 MB，此前线上 gzip 约 9.9 MB），构建时逐字节还原校验；浏览器在模块 Worker 中解压、还原并校验 SHA-256，通过后写入按内容哈希分键的 Cache Storage。首屏加载只等待首屏资源，开场放行后在空闲时低优先级预取，直达或滚动到联系区时提升优先级；模型下载缓慢或失败时保留 Q 版插画占位与重试入口，WebGL 场景仍按视口懒初始化，卸载时完整释放上下文、几何体与事件监听；移动端继续使用插画，不下载模型
- **性能卫生**：路由级代码分割；rAF 循环、事件监听、Observer、GSAP tween 在组件卸载时全量销毁；液态玻璃按钮等重资源按需异步加载
- **部署**：`.github/workflows/deploy.yml`，push 到 main → 构建 → 发布 gh-pages 分支

## 快速开始

Node.js ≥ 20.19（或 ≥ 22.12）：

```bash
npm install
npm run dev     # 开发服务器
npm run build   # 产物输出到 dist/
```

`scripts/optimize-images.js` 为图片压缩脚本，需要时手动运行；`scripts/modelPack.ts` 由 Vite 在开发与构建时自动调用，原始 `src/assets/3D/loli_web.glb` 保持不变。

## 关于

[余诺](https://github.com/ContinueYN)，AI 应用全栈开发者。本仓库为个人作品，页面内容版权归作者所有。
