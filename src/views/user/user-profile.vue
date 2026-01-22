<script setup>
import pageContainer from '@/components/page-container.vue'
import { ref } from 'vue'
import { useUserStore } from '@/stores'
import { userUpdateInfoService } from '@/api/user'

// 表单信息
const form = ref({
  id: 0,
  username: '',
  nickname: '',
  email: '',
})

// 通过userStore获取用户信息
const {
  user: { id, username, nickname, email },
  getUser,
} = useUserStore()
form.value = { id, username, nickname, email }

const formRef = ref(null)

// 表单验证规则
const rules = {
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { pattern: /^\S{2,10}$/, message: '昵称长度在 2 到 10 个非空字符', trigger: 'blur' },
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
  ],
}

// 提交表单
const submitForm = async () => {
  const valid = await formRef.value.validate()
  if (valid) {
    await userUpdateInfoService(form.value)
    // 刷新用户信息
    await getUser()
    ElMessage.success('修改成功')
  }
}
</script>
<template>
  <page-container title="基本资料">
    <template #default>
      <el-form :model="form" :rules="rules" label-width="120px" ref="formRef">
        <el-form-item label="登录名称" prop="username">
          <el-input v-model="form.username" disabled />
        </el-form-item>
        <el-form-item label="用户昵称" prop="nickname">
          <el-input v-model="form.nickname" />
        </el-form-item>
        <el-form-item label="用户邮箱" prop="email">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">提交修改</el-button>
        </el-form-item>
      </el-form>
    </template>
  </page-container>
</template>
<style lang="scss" scoped>
.el-form {
  margin-top: 20px;
}
.el-input {
  width: 300px;
}
</style>
