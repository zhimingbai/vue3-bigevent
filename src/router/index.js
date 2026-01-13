import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/index'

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

/**
 * 登录访问拦截
 * 根据返回值决定，是放行还是拦截
 * 返回值：
 *  1 undefined/true 放行
 *  2 false 拦回from的地址页面
 *  3 具体路径或者路径对象 拦截到对应的地址
 */
// 登录访问拦截 - 默认是直接放行的
router.beforeEach((to) => {
  const userStore = useUserStore()
  if (!userStore.token && to.pathname !== '/login') {
    return '/login'
  }
})

export default router
