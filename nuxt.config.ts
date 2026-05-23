export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  css: ['~/assets/main.css'],
  app: {
    head: {
      title: 'DevLuo 的信号基站',
      meta: [
        {
          name: 'description',
          content: '记录项目、方法与思考，在持续迭代中建立稳定连接。',
        },
      ],
    },
  },
})
