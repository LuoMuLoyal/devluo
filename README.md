# devluo_vue3

基于 Nuxt 4 的个人内容站，保留了原项目的信号基站视觉风格，并将内容页切换为 Nuxt 文件路由与可静态生成的路径结构。

## 技术栈

- Nuxt 4
- Vue 3
- Pinia
- TypeScript

## 目录结构

- `app/app.vue`：全局视口与页面过渡容器
- `app/pages/index.vue`：首页信号网络
- `app/pages/projects/[node].vue`：项目档案节点页
- `app/pages/logs/[node].vue`：漫游记录节点页
- `app/pages/method/[node].vue`：方法档案节点页
- `app/pages/contact/[node].vue`：频率共鸣节点页
- `docs/nuxt-migration-plan.md`：迁移评估与阶段计划

## 开发

```sh
npm install
npm run dev
```

默认开发地址通常为 `http://localhost:3000`。

## 校验与构建

```sh
npm run type-check
npm run build
npm run generate
```

- `npm run build`：生成 Node SSR 构建产物
- `npm run generate`：生成可部署到静态托管的 `.output/public`

## 路由说明

首页节点现在指向路径参数路由，例如：

- `/projects/luminous`
- `/logs/timeline`
- `/method/fortress`
- `/contact/manual`

旧的 `?node=` 形式入口仍会重定向到新路径，便于兼容已有链接。
