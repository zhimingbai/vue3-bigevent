import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      component: () => import('@/views/login/login-page.vue'),
    }, // 登录页
    {
      path: '/',
      component: () => import('@/views/layout/layout-container.vue'),
      redirect: '/article/manage',
      children: [
        {
          path: '/article/manage',
          component: () => import('@/views/article/article-manage.vue'),
        },
        {
          path: '/article/channel',
          component: () => import('@/views/article/article-channel.vue'),
        },
        {
          path: '/user/profile',
          component: () => import('@/views/user/user-profile.vue'),
        },
        {
          path: '/user/avatar',
          component: () => import('@/views/user/user-avatar.vue'),
        },
        {
          path: '/user/password',
          component: () => import('@/views/user/user-password.vue'),
        },
      ],
    },
  ],
})

export default router
