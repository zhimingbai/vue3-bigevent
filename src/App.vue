<script setup>
import { useRoute, useRouter } from 'vue-router'
import TestDemo from './components/test-demo.vue'
import { useUserStore } from './stores/modules/user'

const route = useRoute()
const router = useRouter()

const goList = () => {
  router.push('/list')
  console.log(route, router)
}

const userStore = useUserStore()
</script>

<template>
  <div>
    <router-view></router-view>

    <hr />

    我是APP
    <TestDemo></TestDemo>
    <!-- <button >跳首页</button>
    <button @click="goList">跳列表页</button> -->
    <el-button @click="$router.push('/')">跳首页</el-button>
    <el-button @click="goList">跳列表页</el-button>

    <div class="button-example">
      <div class="button-row">
        <el-button>Default</el-button>
        <el-button type="primary">Primary</el-button>
        <el-button type="success">Success</el-button>
        <el-button type="info">Info</el-button>
        <el-button type="warning">Warning</el-button>
        <el-button type="danger">Danger</el-button>
      </div>
    </div>
    <p>
      {{ userStore.token }}
    </p>
    <ElButton @click="userStore.setToken('123')">登录</ElButton>
    <ElButton @click="userStore.removeToken">退出</ElButton>
  </div>
</template>

<style scoped>
.button-example {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.button-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

.button-row > * {
  margin: 0;
}
</style>
