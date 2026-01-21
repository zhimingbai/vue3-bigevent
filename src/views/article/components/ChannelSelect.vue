<script setup>
import { getArticleChannels } from '@/api/article'
import { ref, onMounted } from 'vue'

// 文章分类数据
const channelList = ref({})

// 获取文章分类数据
const articleChannels = async () => {
  const { data } = await getArticleChannels()
  channelList.value = data.data
}
onMounted(() => {
  articleChannels()
})

const cate_id = defineModel('cate_id', {
  required: true,
  type: [String, Number],
})
const width = defineModel('width', {
  type: String,
})
</script>
<template>
  <el-select v-model="cate_id" placeholder="请选择文章分类" clearable :style="{ width }">
    <el-option
      v-for="item in channelList"
      :key="item.id"
      :label="item.cate_name"
      :value="item.id"
    ></el-option>
  </el-select>
</template>
