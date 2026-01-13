<script setup>
import { User, Lock } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { userRegister, userLogin } from '@/api/user'
import { useUserStore } from '@/stores/index'
import { useRouter } from 'vue-router'

const isRegister = ref(false)
const form = ref()

// 注册
const formModel = ref({
  username: '',
  password: '',
  repassword: '',
})
// 整个表单的校验规则
// 1 非空校验 required: true message 提示消息 trigger 触发时机，有blur和change两种
// 2 长度校验 min: 2 max: 10
// 3 正则校验 pattern: 正则校验
// 4 自定义校验规则 自己写校验规则和校验函数
/**
 * 自定义校验规则
 * validator: (rule,value,callback)
 * rule 当前校验规则的信息
 * value 所校验表单目前的表单值
 * callback 回调函数，用于返回校验结果 无论验证成功或者失败都要调用callback
 *     - callback() 校验成功
 *     - callback(new Error('错误信息')) 校验失败
 */
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 2, max: 10, message: '用户名长度必须在5-10之间', trigger: ['blur', 'change'] },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^\S{6,15}$/, message: '密码必须是6-15位非空字符串', trigger: ['blur', 'change'] },
  ],
  repassword: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^\S{6,15}$/, message: '密码必须是6-15位非空字符串', trigger: ['blur', 'change'] },
    {
      validator: (rule, value, callback) => {
        // 判断当前的value与form中的password是否一致
        if (value !== formModel.value.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback() // 就算成功也需要进行调用
        }
      },
    },
    { trigger: 'blur' },
  ],
}

// 注册
const register = async () => {
  await form.value.validate() // 校验表单
  // 校验成功后，发送请求
  await userRegister(formModel.value)
  // 注册成功后，提示用户
  ElMessage.success('注册成功')
  // 注册成功后，切换到登录页
  isRegister.value = true
}

// 切换按钮
const switchRegister = () => {
  isRegister.value = !isRegister.value
  // 切换到登录页后，清空表单数据
  formModel.value = {
    username: '',
    password: '',
    repassword: '',
  }
}

const userStore = useUserStore()
const router = useRouter()
// 登录
const login = async () => {
  await form.value.validate() // 校验表单
  // 校验成功后，发送请求
  const { data } = await userLogin(formModel.value)
  userStore.setToken(data.token)
  // 登录成功后，提示用户
  ElMessage.success('登录成功')
  // 登录成功后，跳转到首页
  router.push('/')
}
</script>

<template>
  <!-- 
    el-row 表示一行，一行24份
        el-col 表示一列，一列12份
            :span="12" 表示占用12份
            :span="6" 表示占用6份
            :offset="3" 表示偏移3份，来达到居中的目的
    el-form 表示表单
        el-form-item 表示表单的一行(一个表单域)
        el-input 表单元素
    -->
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 注册 -->
      <el-form
        :model="formModel"
        :rules="rules"
        ref="form"
        size="large"
        autocomplete="off"
        v-if="isRegister"
      >
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input
            v-model="formModel.username"
            :prefix-icon="User"
            placeholder="请输入用户名"
          ></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="formModel.password"
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
          ></el-input>
        </el-form-item>
        <el-form-item prop="repassword">
          <el-input
            v-model="formModel.repassword"
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入再次密码"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="register" class="button" type="primary" auto-insert-space>
            注册
          </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="switchRegister"> ← 返回 </el-link>
        </el-form-item>
      </el-form>
      <!-- 登录 -->
      <el-form :model="formModel" :rules="rules" ref="form" size="large" autocomplete="off" v-else>
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input
            v-model="formModel.username"
            :prefix-icon="User"
            placeholder="请输入用户名"
          ></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="formModel.password"
            name="password"
            :prefix-icon="Lock"
            type="password"
            placeholder="请输入密码"
          ></el-input>
        </el-form-item>
        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox>记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码？</el-link>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="login">登录</el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="switchRegister"> 注册 → </el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;
  .bg {
    background:
      url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }
  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;
    .title {
      margin: 0 auto;
    }
    .button {
      width: 100%;
    }
    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
