<script setup>
import { ref, nextTick } from 'vue'
import ChannelSelect from './ChannelSelect.vue'
import { Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { artPublishService, artGetDetailService, artEditService } from '@/api/article'
import { baseURL } from '@/utils/request'
import axios from 'axios'

// 抽屉
const visibleDrawer = ref(false)
// 默认数据
const defaultData = {
  title: '',
  cate_id: '',
  cover_img: '',
  content: '',
  state: '',
}
// 准备数据
const formModel = ref({
  ...defaultData,
})
// 图片上传相关逻辑
const imgUrl = ref('')
const onSelectFile = (file) => {
  // console.log(file)
  imgUrl.value = URL.createObjectURL(file.raw)
  formModel.value.cover_img = file.raw
}

// 发布文章
const emit = defineEmits(['success'])
const onPublish = async (state) => {
  // 将已发布还是草稿状态，存入 state
  formModel.value.state = state
  // 转换 formData 数据
  const fd = new FormData()
  for (let key in formModel.value) {
    fd.append(key, formModel.value[key])
  }
  if (formModel.value.id) {
    await artEditService(fd)
    ElMessage.success('更新成功')
    visibleDrawer.value = false
    emit('success', 'edit')
  } else {
    // 添加请求
    await artPublishService(fd)
    ElMessage.success('添加成功')
    visibleDrawer.value = false
    emit('success', 'add')
  }
}

// 网络图片转File对象函数
const imageUrlToFile = async (imageUrl, fileName = 'image.jpg') => {
  try {
    const response = await axios.get(imageUrl, { responseType: 'blob' })
    const blob = new Blob([response.data], {
      type: response.headers['content-type'] || 'image/jpeg',
    })
    return new File([blob], fileName, { type: blob.type })
  } catch (error) {
    console.error('图片转换失败:', error)
    throw error
  }
}

// 向外暴露的open方法
const editorRef = ref(null)
const open = async (row) => {
  visibleDrawer.value = true
  if (row.id) {
    // 编辑，通过id获取详细数据
    const res = await artGetDetailService(row.id)
    // 数据回显
    formModel.value = res.data.data
    // 处理图片路径
    imgUrl.value = baseURL + formModel.value.cover_img
    // 提交给后台，需要的是 file 格式的，将网络图片，转成 file 格式
    formModel.value.cover_img = await imageUrlToFile(imgUrl.value)
  } else {
    // 添加,清空数据
    formModel.value = {
      title: '',
      cate_id: '',
      cover_img: '',
      content: '',
      state: '',
    }
    imgUrl.value = ''
    await nextTick()
    if (editorRef.value) {
      editorRef.value.setHTML('')
    }
  }
}

defineExpose({
  open,
})
</script>
<template>
  <el-drawer
    v-model="visibleDrawer"
    :title="formModel.id ? '编辑文章' : '添加文章'"
    direction="rtl"
    size="50%"
  >
    <!-- 发表文章表单 -->
    <el-form :model="formModel" ref="formRef" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <channel-select v-model="formModel.cate_id" width="100%"></channel-select>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img">
        <!--
        此处需要关闭upload的自动上传，不需要配置action等参数
        只需要做前端的预览不需要在提交前进行图片上传
        -->
        <el-upload
          class="avatar-uploader"
          :show-file-list="false"
          auto-upload="false"
          :on-change="onSelectFile"
        >
          <img v-if="imgUrl" :src="imgUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <!-- 富文本编辑器 -->
          <quill-editor
            ref="editorRef"
            theme="snow"
            v-model:content="formModel.content"
            contentType="html"
          ></quill-editor>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onPublish('已发布')">发布</el-button>
        <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>
<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}

.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
</style>
