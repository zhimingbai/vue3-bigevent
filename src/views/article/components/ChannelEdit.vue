<script setup>
import { editArticleChannel, addArticleChannel } from '@/api/article'
import { ref } from 'vue'

// dialog的显示状态
const dialogVisible = ref(false)
// 表单数据
const formModel = ref({
  cate_name: '',
  cate_alias: '',
})
// 表单校验规则
const rules = {
  cate_name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    {
      pattern: /^\S{1,10}$/,
      message: '分类名必须是1-10位的非空字符',
      trigger: 'blur',
    },
  ],
  cate_alias: [
    { required: true, message: '请输入分类别名', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9]{1,15}$/,
      message: '分类别名必须是1-15位的字母数字',
      trigger: 'blur',
    },
  ],
}
// 表单引用
const formRef = ref(null)

/**
 * 组件对外暴露一个方法 open,  基于 open 的参数，初始化表单数据，并判断区分是添加 还是 编辑
 * 1. open({ })                   =>  添加操作，添加表单初始化无数据
 * 2. open({ id: xx,  ...  })  =>  编辑操作，编辑表单初始化需回显
 */
// open方法
const open = (row) => {
  dialogVisible.value = true
  formModel.value = { ...row }
}

// 向外暴露 open 方法
defineExpose({
  open,
})

const emit = defineEmits(['success'])
// 处理确认提交
const onSubmit = async () => {
  await formRef.value.validate()
  const isEdit = formModel.value.id
  if (isEdit) {
    await editArticleChannel(formModel.value)
    ElMessage.success('编辑分类成功')
  } else {
    await addArticleChannel(formModel.value)
    ElMessage.success('添加分类成功')
  }
  // 提交成功后，关闭弹窗
  dialogVisible.value = false
  // 提交成功后，触发 submit 事件
  emit('success')
}

</script>

<template>
  <el-dialog v-model="dialogVisible" :title="formModel.id ? '编辑分类' : '添加分类'" width="30%">
    <el-form :model="formModel" :rules="rules" ref="formRef">
      <el-form-item
        label="分类名称"
        style="padding-left: 40px; padding-right: 40px"
        prop="cate_name"
      >
        <el-input
          v-model="formModel.cate_name"
          placeholder="请输入分类名称"
          style="margin-left: 20px"
        ></el-input>
      </el-form-item>
      <el-form-item
        label="分类别名"
        style="padding-left: 40px; padding-right: 40px"
        prop="cate_alias"
      >
        <el-input
          v-model="formModel.cate_alias"
          placeholder="请输入分类别名"
          style="margin-left: 20px"
        ></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onSubmit"> 确认 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss"></style>
