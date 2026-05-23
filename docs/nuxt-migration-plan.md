# devluo_vue3 -> Nuxt 迁移评估与计划

## 当前项目现状

- 现状架构：`Vite + Vue 3 + TypeScript + Pinia + Vue Router`
- 页面规模：5 个页面，路由结构简单，主要是静态内容和视觉交互
- 数据复杂度：没有看到真实接口层，也没有复杂状态同步逻辑
- UI 特征：首页有较重动画和随机粒子逻辑，其它页面偏静态展示

## 难度评估

- 总体难度：中低
- 迁移实施难度：中等偏低
- 主要原因：
  - 页面数量少，业务逻辑轻，适合直接迁入 Nuxt 的 `app/pages`
  - 没有复杂 API、权限、表单工作流，不需要先补一层 BFF 或服务端数据流
  - 但 Nuxt 默认带 SSR，当前首页存在浏览器 API 和随机数逻辑，必须先处理 SSR / hydration 风险

## 主要风险点

- `performance.now()`、`requestAnimationFrame()` 这类浏览器 API 不能在服务端顶层执行
- 顶层 `Math.random()` 会导致 SSR 首屏和客户端 hydration 不一致
- 原项目依赖手写 `vue-router`，迁移后要切到 Nuxt 文件路由
- 原 Vite 入口、构建脚本、类型配置需要整体切换到 Nuxt

## 迁移策略

- 策略：先搭 Nuxt 骨架，再平移页面，最后清理旧 Vite 结构
- 原因：
  - 当前项目体量小，先把 Nuxt 运行起来比先做大规模重构更稳
  - 保留旧 `src/` 一段时间可以方便逐页核对行为，降低一次性改坏的风险

## 分阶段计划

### Phase 1：基础迁移

- 切换 `package.json` 脚本到 Nuxt
- 增加 `nuxt.config.ts`
- 建立 `app/app.vue`、`app/pages`、`app/assets`、`app/stores`
- 接入 `@pinia/nuxt`

### Phase 2：页面平移

- 将 `/`、`/projects`、`/logs`、`/method`、`/contact` 迁入 Nuxt 文件路由
- 将 `RouterLink` 替换为 `NuxtLink`
- 保留现有视觉结构和样式，不在这一阶段重做设计

### Phase 3：SSR 安全化

- 处理首页动画中的浏览器 API 调用时机
- 处理随机数导致的 hydration mismatch
- 补一轮构建验证，确认能正常 `dev` / `build`

### Phase 4：迁移收尾

- 清理不再使用的 `src/main.ts`、`src/router`、Vite 专用配置
- 视部署方式决定保留 SSR、切静态生成，或对首页做 prerender
- 如果目标是纯静态托管，建议把 `?node=` 形式的内容分支改成路径参数路由，例如 `/projects/luminous`
- 再补 README、SEO、错误页、可选布局抽取

## 本次已开始的迁移内容

- 已切换到 Nuxt 的依赖与脚本
- 已建立 Nuxt `app/` 目录骨架
- 已把原有页面复制到 Nuxt `pages`
- 已修复首页 SSR / hydration 风险
- 已通过 `npm run type-check`
- 已通过 `npm run build`
- 已通过 `npm run generate`

## 当前遗留事项

- 旧 `src/`、`vite.config.ts`、`index.html` 仍保留，当前阶段用于对照，下一阶段可以清理
- 当前 `projects`、`logs`、`method`、`contact` 页面仍使用查询参数切换内容
- 在 Node SSR 部署下这没有问题；如果切到纯静态托管，建议改成参数化路径，避免查询参数内容只在 hydration 后切换
